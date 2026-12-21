#!/usr/bin/env node
/* =====================================================================
   Batch 36 (2026-12-22): one hundred crypto answers — crypto forensics, incident response, audits and exploit classes.
   Slugs use prefixes crypto-forensic- and crypto-incident-, disjoint from the
   live 1,600 answers and the sibling staged batches.
   Schema matches tools/qa-pages.batch34_crypto_tax_portfolio.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-forensic-funds-tracing-start",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I start tracing stolen crypto funds on-chain?",
    "shortQ": "Start by writing down every wallet address involved, the transaction hashes, the asset and the exact time of the last legitimate activity. Then open the transactions in a block explorer, follow the outbound transfers from the stolen wallet and capture a screenshot of each hop before anything moves again. Report the incident to the exchanges, the police and the relevant chain's analytics or stablecoin issuer while the trail is fresh.",
    "title": "How to Start Tracing Stolen Crypto On-Chain | AutoCat",
    "desc": "Start by writing down every wallet address involved, the transaction hashes, the asset and the exact time of the last legitimate activity.",
    "keywords": "crypto forensic funds tracing start, security forensics, start tracing stolen",
    "lede": "Tracing begins with a clean timeline. Before you pay anyone or file a report, collect the addresses, hashes and timestamps that prove what was taken and where it went.",
    "short": [
      {
        "b": "Freeze the facts first.",
        "t": "Record addresses, hashes, asset amounts and times before more transactions move."
      },
      {
        "b": "Follow outbound transfers.",
        "t": "Look at what left the compromised wallet and where it landed next."
      },
      {
        "b": "Notify before chasing.",
        "t": "Exchanges and issuers can hold funds only if they hear early."
      }
    ],
    "blocks": [
      {
        "h": "The first hour checklist",
        "p": [
          "Begin with the compromised wallet's address and its transaction history. List the outgoing transfers after the point of compromise, the token or coin amount, the destination address and the timestamp. Save the transaction hash for each. Use a spreadsheet or a notes file with columns for hash, time, asset, amount, from, to and note."
        ],
        "table": {
          "head": [
            "Item",
            "Where to find it"
          ],
          "rows": [
            [
              "Compromised wallet",
              "Seed or app address page"
            ],
            [
              "Outbound transaction",
              "Explorer transaction hash"
            ],
            [
              "Token transfer",
              "Token transfer list or logs"
            ],
            [
              "Internal movement",
              "Internal transactions tab"
            ],
            [
              "Solana token transfer",
              "Inner instructions"
            ],
            [
              "Time of loss",
              "Timestamp of the first unauthorized signature"
            ],
            [
              "Screenshots",
              "Explorer page and wallet activity log"
            ]
          ]
        }
      },
      {
        "h": "What to collect for a tracing file",
        "p": [
          "Open each hash in the native explorer and in a multi-chain explorer if the asset bridged. Screenshot the transaction details and the address pages. For Ethereum tokens, check the internal-transactions tab as well, because a drainer often moves ETH and tokens through the same transaction. For Solana, expand the inner instructions to see token transfers that do not show in the top-level instruction."
        ]
      },
      {
        "h": "Who to contact and in what order",
        "p": [
          "Report early. A stolen deposit on an exchange can be frozen if the compliance team receives the hash and the address before the funds are withdrawn. File a police report the same day and keep the report number. Recovery firms and analytics vendors can then work from a documented file rather than a vague story."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I start tracing stolen crypto funds on-chain?",
        "a": "Start by writing down every wallet address involved, the transaction hashes, the asset and the exact time of the last legitimate activity. Then open the transactions in a block explorer, follow the outbound transfers from the stolen wallet and capture a screenshot of each hop before anything moves again. Report the incident to the exchanges, the police and the relevant chain's analytics or stablecoin issuer while the trail is fresh."
      },
      {
        "q": "Should I move the remaining funds before tracing?",
        "a": "Yes, if any funds remain in the compromised wallet, move them to a clean wallet first. Do not use the same seed phrase or the same browser profile for the new wallet."
      },
      {
        "q": "How long does tracing take before the money is gone?",
        "a": "Attackers often move funds within minutes to hours. That is why a police report and exchange notice on the same day matter more than a perfect analysis."
      }
    ],
    "links": [
      {
        "h": "/qa/windows-0xc000007b-application-unable-to-start.html",
        "t": "How do I fix 'The application was unable to start correctly (0xc000007b)'?",
        "d": "0xc000007b: invalid image format, usually a 32/64-bit DLL mix"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Why does a Solana validator start from a snapshot, and how do I pick one?",
        "d": "A Solana validator cannot replay the whole chain history from genesis, so it bootstraps from a recent full snapshot plus incremental…"
      },
      {
        "h": "/qa/windows-0xc0000142-dll-initialization-failed.html",
        "t": "How do I fix 'The application was unable to start correctly (0xc0000142)'?",
        "d": "0xc0000142: a DLL was found but failed to initialize"
      }
    ]
  },
  {
    "slug": "crypto-forensic-wallet-funding-source-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I find who funded a wallet on Solana or Ethereum?",
    "shortQ": "Open the wallet's earliest transactions and look for the first inbound transfer of SOL or ETH. That sender is the funding wallet. Follow its own history backward to see whether it was funded by an exchange withdrawal, a bridge or another wallet. Many scam wallets share a funding source with dozens of other wallets, which is the first clue to a cluster.",
    "title": "Trace a Wallet's Funding Source On-Chain | AutoCat",
    "desc": "Open the wallet's earliest transactions and look for the first inbound transfer of SOL or ETH.",
    "keywords": "crypto forensic wallet funding source trace, security forensics, find funded wallet",
    "lede": "A criminal wallet is rarely born with coins. The first deposit tells you where the money and the operator came from.",
    "short": [
      {
        "b": "Find the first inbound transfer.",
        "t": "Sort the address history from oldest to newest. A criminal wallet is rarely born with coins."
      },
      {
        "b": "Follow the funder backward.",
        "t": "Check what funded that wallet in turn."
      },
      {
        "b": "Look for shared funders.",
        "t": "Many wallets paid from one source signal a cluster."
      }
    ],
    "blocks": [
      {
        "h": "Step by step from the wallet",
        "p": [
          "On Etherscan, open the address, sort transactions ascending and find the first incoming ETH or token transfer. On Solana, use the Solscan or Solana Explorer address history and look at the earliest transactions, including the system transfers and token transfers inside them. If the first transfer came from a contract or a bridge, note the contract and follow the token movement."
        ],
        "table": {
          "head": [
            "Clue",
            "What it suggests"
          ],
          "rows": [
            [
              "First transfer from an exchange hot wallet",
              "Possible direct withdrawal by the operator"
            ],
            [
              "Shared funder paying many new wallets",
              "Wallet cluster or bundle"
            ],
            [
              "Funder came through a bridge",
              "Cross-chain origin; need the source-chain data"
            ],
            [
              "Round-number deposit followed by a sweep",
              "Controlled by the same operator"
            ],
            [
              "Funder's first activity shortly before the crime",
              "Freshly created wallet"
            ]
          ]
        }
      },
      {
        "h": "Reading exchange withdrawal patterns",
        "p": [
          "Exchange withdrawals often appear as a transfer from a hot-wallet address, with a fixed gas or fee pattern and sometimes a memo or tag. You cannot identify the customer from the chain alone, but the withdrawal transaction plus the timing can be put in an exchange freeze request so the exchange can look up the account."
        ]
      },
      {
        "h": "Turning the funder into a lead",
        "p": [
          "If the funding wallet was itself funded by a larger wallet that also paid hundreds of other new wallets, you have a likely cluster. Site rook, funding, OKX or swap-based funders are often used to seed fresh wallets. Record the shared funder, the number of wallets it paid and the dates."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find who funded a wallet on Solana or Ethereum?",
        "a": "Open the wallet's earliest transactions and look for the first inbound transfer of SOL or ETH. That sender is the funding wallet. Follow its own history backward to see whether it was funded by an exchange withdrawal, a bridge or another wallet. Many scam wallets share a funding source with dozens of other wallets, which is the first clue to a cluster."
      },
      {
        "q": "Can I find the real name of a wallet from the blockchain alone?",
        "a": "No. Addresses are pseudonymous. Exchanges, KYC and the police can connect an account to a person, which is why exchange requests matter."
      },
      {
        "q": "What if the wallet has no inbound history beside the stolen funds?",
        "a": "Then the wallet may be a newly created address or a token account. Look at the transaction's fee payer, the creator account and any associated token account owner, which often point back to the operator."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sniper-wallet-funder-trace.html",
        "t": "How do I trace which wallet funded a Solana sniper or early buyer?",
        "d": "Walk the sniper wallet back to its very first transaction with getSignaturesForAddress, then read the incoming SOL transfer or the fee…"
      },
      {
        "h": "/qa/solana-insider-wallet-holder-list-trace.html",
        "t": "What is an insider wallet on Solana, and how do I trace one in a token's holder list?",
        "d": "An insider wallet is one controlled by the people behind the token — the deployer, team or their associates — holding tokens bought…"
      },
      {
        "h": "/qa/solana-exchange-hot-wallet-funded-buyers.html",
        "t": "Early buyers were funded from an exchange hot wallet — does that prove a bundle?",
        "d": "No: an exchange hot wallet funds thousands of unrelated users, so a shared exchange funder by itself proves nothing — look at the amounts…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-hop-analysis-exchange-deposit",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do investigators follow stolen funds through exchange deposits?",
    "shortQ": "Investigators follow each hop from the victim's wallet to an intermediate address, then look for where that address sends funds. If the destination is a known exchange deposit address, the exchange can match the deposit to a customer account. The tracing report should include the hop path, the transaction hashes, the deposit address and the exact dates so the exchange can act quickly.",
    "title": "Tracing Stolen Funds Into an Exchange Deposit | AutoCat",
    "desc": "Investigators follow each hop from the victim's wallet to an intermediate address, then look for where that address sends funds.",
    "keywords": "crypto forensic hop analysis exchange deposit, security forensics, investigators follow stolen",
    "lede": "Exchange deposits are the point where on-chain clues meet a customer identity. That is why criminals rush through mixers before depositing and why speed matters for the victim.",
    "short": [
      {
        "b": "Follow each hop.",
        "t": "Record every transfer from the victim's wallet to the next address."
      },
      {
        "b": "Identify the deposit venue.",
        "t": "An exchange deposit address or a labelled wallet is the key link."
      },
      {
        "b": "Give the exchange exact hashes.",
        "t": "A clear package speeds up a freeze or account check."
      }
    ],
    "blocks": [
      {
        "h": "How a hop chain is built",
        "p": [
          "A hop analysis starts at the victim's wallet and follows each outgoing transfer to its destination. Some funds move as native coins, while tokens can travel inside contract calls. The analysis should record the amount that arrived at each hop, not just the amount sent, because fees and splits change the totals."
        ],
        "table": {
          "head": [
            "Step",
            "Evidence to record"
          ],
          "rows": [
            [
              "Victim wallet to first hop",
              "Transaction hash and amount"
            ],
            [
              "First hop to second hop",
              "Outgoing hashes and fees"
            ],
            [
              "Deposit to exchange",
              "Deposit address and consolidation hash"
            ],
            [
              "Exchange hot wallet",
              "Label or vendor attribution"
            ],
            [
              "Timing",
              "UTC timestamps of each transfer"
            ]
          ]
        }
      },
      {
        "h": "Spotting exchange deposit addresses",
        "p": [
          "Exchange deposit addresses are usually freshly generated for each customer and consolidate into hot wallets shortly after a deposit. A deposit address can often be recognised by a pattern of small inbound transfers followed by a sweep to a large labelled wallet. Etherscan, Solscan and analytics vendors label many exchange wallets. When the trail reaches a labelled deposit, the victim can ask the exchange to identify the account under law-enforcement request or its own compliance policy."
        ]
      },
      {
        "h": "What goes into the exchange request",
        "p": [
          "The exchange will need the hash, the deposit address, the asset, the date and time and the police report number. Including the victim's own wallet and the chain of transactions before the deposit lets the compliance analyst verify the link without guessing. A well-organised one-page table is more useful than a chat message full of addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do investigators follow stolen funds through exchange deposits?",
        "a": "Investigators follow each hop from the victim's wallet to an intermediate address, then look for where that address sends funds. If the destination is a known exchange deposit address, the exchange can match the deposit to a customer account. The tracing report should include the hop path, the transaction hashes, the deposit address and the exact dates so the exchange can act quickly."
      },
      {
        "q": "Will an exchange freeze funds just because I send a message?",
        "a": "Not always. The exchange usually needs a police request or legal process before it can freeze another customer's account. A clear tracing file makes that much faster."
      },
      {
        "q": "What if the funds passed through several exchanges?",
        "a": "Each exchange is a separate step. Start with the earliest one that can still hold or trace the funds and include the whole chain in your report."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-scam-fake-kyc-deposit-unlock.html",
        "t": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
        "d": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-mixer-exposure-analysis",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Can stolen crypto be traced after it passes through a mixer?",
    "shortQ": "Tracing after a mixer is harder but not impossible. Investigators combine on-chain deposits and withdrawals, amounts, timing, gas patterns and off-chain information to link inputs and outputs. Services such as Tornado Cash or CoinJoin break the direct link, so analysts use correlation techniques and statistics rather than a single transaction path. Recovery after a mixer is rare and slow, so an early freeze before mixing is far more valuable.",
    "title": "Tracing Stolen Funds Through Mixers: What Works | AutoCat",
    "desc": "Tracing after a mixer is harder but not impossible. Investigators combine on-chain deposits and withdrawals, amounts, timing, gas patterns and off-chain information to link inputs and outputs.",
    "keywords": "crypto forensic mixer exposure analysis, security forensics, stolen crypto traced",
    "lede": "A mixer is a wall, not a void. Timing, amounts, wallet behaviour and external records can still connect the two sides, though the evidence is weaker.",
    "short": [
      {
        "b": "The direct link is gone.",
        "t": "A mixer separates the deposit from the withdrawal. A mixer is a wall, not a void."
      },
      {
        "b": "Correlation replaces it.",
        "t": "Timing, amounts and gas patterns can still suggest links."
      },
      {
        "b": "Early action beats late tracing.",
        "t": "Prevention before mixing is worth more than proving a link after."
      }
    ],
    "blocks": [
      {
        "h": "How mixing breaks the trail",
        "p": [
          "Mixers pool deposits from many users and let them withdraw to new addresses. Tornado Cash on Ethereum used fixed-denomination pools and zero-knowledge proofs, while Bitcoin CoinJoin combines inputs into a shared transaction. In both cases the chain no longer shows a one-to-one path from a victim's funds to a specific withdrawal."
        ],
        "table": {
          "head": [
            "Technique",
            "What it looks at"
          ],
          "rows": [
            [
              "Deposit and withdrawal amounts",
              "Matching pool sizes and timing"
            ],
            [
              "Gas price and fee pattern",
              "Shared wallet software behaviour"
            ],
            [
              "Address reuse",
              "Same wallet on both sides by mistake"
            ],
            [
              "Exchange cooperation",
              "KYC at the deposit or withdrawal exchange"
            ],
            [
              "Chain analytics",
              "Heuristics and clustering by vendors"
            ]
          ]
        }
      },
      {
        "h": "What analysts use after a mixer",
        "p": [
          "Analysts still look at the amount deposited and withdrawn, the timing between deposit and withdrawal, the gas price the wallet paid, reuse of addresses on one side, and the later behaviour of the withdrawal wallet. Off-chain clues such as a seized server, a deposit address used by an exchange or a cooperating witness can then connect the two sides. The result is an intelligence assessment, not a guaranteed proof."
        ]
      },
      {
        "h": "What victims should realistically expect",
        "p": [
          "For a victim, the practical rule is to get the funds frozen at an exchange before they enter a mixer. Once funds are mixed and spread across new wallets, the chance of recovery drops sharply. Do not pay someone who promises they can reverse a mixer transaction for a fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can stolen crypto be traced after it passes through a mixer?",
        "a": "Tracing after a mixer is harder but not impossible. Investigators combine on-chain deposits and withdrawals, amounts, timing, gas patterns and off-chain information to link inputs and outputs. Services such as Tornado Cash or CoinJoin break the direct link, so analysts use correlation techniques and statistics rather than a single transaction path. Recovery after a mixer is rare and slow, so an early freeze before mixing is far more valuable."
      },
      {
        "q": "Does using a mixer make funds completely untraceable?",
        "a": "No, but it removes the direct link. Law enforcement can still combine chain data with exchange records and other evidence."
      },
      {
        "q": "Should I use a mixer to hide my own recovered funds?",
        "a": "No. Mixing stolen or disputed funds can itself look like money laundering and can make it harder for you to prove ownership."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Why does a simulation pass when the same transaction fails on-chain?",
        "d": "Why a simulation disagrees with the chain"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      },
      {
        "h": "/qa/solana-tensor-cnft-compressed-transfer.html",
        "t": "Why does my Tensor compressed NFT (cNFT) transfer fail, and why doesn't it show in my wallet?",
        "d": "A compressed NFT is a leaf in a Merkle tree, not a token account, so a transfer needs a fresh Merkle proof, the current tree root and the…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-bridge-cross-chain-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I trace stolen funds that crossed a bridge?",
    "shortQ": "Find the bridge deposit transaction on the source chain, then match it to the withdrawal on the destination chain using the bridge message ID or the transaction hash in the bridge explorer. Record both sides with timestamps and the new destination address. Bridges move locked or burned assets between chains, so tracing needs both explorers and the bridge's own transaction lookup.",
    "title": "Cross-Chain Bridge Tracing for Stolen Crypto | AutoCat",
    "desc": "Find the bridge deposit transaction on the source chain, then match it to the withdrawal on the destination chain using the bridge message ID or the transaction hash in the bridge explorer.",
    "keywords": "crypto forensic bridge cross chain trace, security forensics, trace stolen funds",
    "lede": "A bridge moves the coins to a new chain and a new address format. The link is the bridge message, and you have to record both sides of it.",
    "short": [
      {
        "b": "Source side first.",
        "t": "The bridge deposit contains the message ID or the destination address."
      },
      {
        "b": "Match the withdrawal.",
        "t": "Find the same message ID or transaction on the destination chain."
      },
      {
        "b": "Keep both explorers.",
        "t": "A one-sided trace will miss where the funds went next."
      }
    ],
    "blocks": [
      {
        "h": "Finding the source-chain deposit",
        "p": [
          "Start with the transaction that sent funds into the bridge contract on the source chain. The transaction details usually include an event with a message ID, a nonce or the destination address and chain. Copy the exact value. On the destination chain, look up the message ID in the bridge explorer or the transaction history of the bridge contract."
        ],
        "table": {
          "head": [
            "Bridge type",
            "What to match"
          ],
          "rows": [
            [
              "Lock and mint",
              "Source deposit and destination mint transaction"
            ],
            [
              "Burn and mint",
              "Source burn and destination release"
            ],
            [
              "CCTP USDC",
              "Attestation ID and nonce"
            ],
            [
              "Wormhole",
              "VAA ID and emitter chain"
            ],
            [
              "LayerZero",
              "Source and destination endpoint transaction"
            ]
          ]
        }
      },
      {
        "h": "Matching the destination withdrawal",
        "p": [
          "Lock-and-mint bridges keep the original asset locked and mint a wrapped token on the other side; burn-and-mint bridges destroy the source token and release the destination asset. In both cases there is a record on each chain. CCTP for USDC has its own attestation ID, and Wormhole has a VAA identifier. Record the bridge type so the next analyst knows what to look for."
        ]
      },
      {
        "h": "Common bridge types and quirks",
        "p": [
          "A bridge transaction can take time to confirm. Note the gap between the source deposit and the destination withdrawal because it affects the timeline. If the funds landed on the destination chain in a new token, convert amounts back to the original asset for the report."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace stolen funds that crossed a bridge?",
        "a": "Find the bridge deposit transaction on the source chain, then match it to the withdrawal on the destination chain using the bridge message ID or the transaction hash in the bridge explorer. Record both sides with timestamps and the new destination address. Bridges move locked or burned assets between chains, so tracing needs both explorers and the bridge's own transaction lookup."
      },
      {
        "q": "Do I need to trace every intermediate bridge hop?",
        "a": "Yes if the funds crossed more than one chain. Each bridge has its own message ID and the destination address may differ from the source."
      },
      {
        "q": "Can a bridge freeze funds after a hack?",
        "a": "A centralised bridge operator may pause and freeze, and some bridge validators can block. Decentralised bridges usually cannot reverse a completed transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "My cross-chain bridge transfer has not arrived — how do I trace it?",
        "d": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source…"
      },
      {
        "h": "/qa/crypto-metamask-portfolio-bridge-pending.html",
        "t": "Why is my MetaMask Portfolio bridge still pending, and what can I do?",
        "d": "MetaMask Portfolio's bridge is an aggregator quote over third-party bridges; a pending status means a step on the source chain has not…"
      },
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Why has my Optimism (OP Stack) deposit not shown up on L2 yet?",
        "d": "An L1-to-L2 deposit on an OP Stack chain is a cross-domain message that must be included in an L2 block after the L1 transaction is final…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-address-clustering-common-input",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What is address clustering and how does it work for crypto tracing?",
    "shortQ": "Address clustering groups blockchain addresses that are likely controlled by the same person or entity. The classic method is common-input ownership: when a Bitcoin transaction spends several inputs, all those addresses belong to the same wallet. On account chains such as Ethereum and Solana, analysts use funding sources, withdrawal patterns, smart-contract use and timing. Cluster labels are strong leads, not absolute proof.",
    "title": "Address Clustering in Crypto Investigations | AutoCat",
    "desc": "Address clustering groups blockchain addresses that are likely controlled by the same person or entity.",
    "keywords": "crypto forensic address clustering common input, security forensics, address clustering work",
    "lede": "Clustering is how a single address becomes an organisation. It works by finding behaviour that only one owner would control together.",
    "short": [
      {
        "b": "Common input is classic.",
        "t": "Bitcoin addresses spent together in one transaction share an owner."
      },
      {
        "b": "Account chains use patterns.",
        "t": "Funding sources and contract calls link wallets."
      },
      {
        "b": "Clusters are leads.",
        "t": "A label supports a hypothesis and needs corroboration."
      }
    ],
    "blocks": [
      {
        "h": "The main clustering heuristics",
        "p": [
          "On Bitcoin, the common-input-ownership heuristic says that if a transaction spends outputs from several addresses, the person who signed the transaction controls all of them. Change addresses and wallet coin selection can strengthen the link. The heuristic can fail when a custodian or exchange spends on behalf of several customers."
        ],
        "table": {
          "head": [
            "Chain",
            "Clustering signal"
          ],
          "rows": [
            [
              "Bitcoin",
              "Common-input spending and change addresses"
            ],
            [
              "Ethereum",
              "Shared funder, gas payer and contract approvals"
            ],
            [
              "Solana",
              "Shared fee payer, same-slot transactions and token account owners"
            ],
            [
              "Any chain",
              "Same bridge route or same creator contract"
            ],
            [
              "Behaviour",
              "Identical timing and amounts across wallets"
            ]
          ]
        }
      },
      {
        "h": "Why clusters can be wrong",
        "p": [
          "On Ethereum and Solana, there is no UTXO input structure, so analysts rely on other behaviour: a shared funding wallet, the same fee payer, identical gas patterns, use of the same bridge or contract, and repeated timing. A drainer cluster may have one operator that seeds hundreds of wallets from a single source before the theft."
        ]
      },
      {
        "h": "How to use a cluster in a report",
        "p": [
          "A report should state the basis for a cluster, the evidence that joins the addresses and the confidence level. A cluster in a vendor tool is a lead; the exchange or court will want the raw transactions behind it, especially if the cluster is used to attribute funds to a person."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is address clustering and how does it work for crypto tracing?",
        "a": "Address clustering groups blockchain addresses that are likely controlled by the same person or entity. The classic method is common-input ownership: when a Bitcoin transaction spends several inputs, all those addresses belong to the same wallet. On account chains such as Ethereum and Solana, analysts use funding sources, withdrawal patterns, smart-contract use and timing. Cluster labels are strong leads, not absolute proof."
      },
      {
        "q": "Can a cluster be used as proof in court?",
        "a": "It is evidence that supports an ownership hypothesis. Courts look at the underlying transactions and may need an expert to explain the heuristic and its limits."
      },
      {
        "q": "Why might a cluster mix several people?",
        "a": "Exchange wallets, custodial services and shared wallets spend on behalf of many users, which breaks common-input assumptions. A good analyst flags that uncertainty."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Why does a v0 transaction need an address lookup table to fit?",
        "d": "Why a v0 transaction needs an address lookup table"
      },
      {
        "h": "/qa/solana-usdc-usdt-official-mint-address.html",
        "t": "What is the official USDC or USDT mint address on Solana?",
        "d": "USDC is EPjFWdd5…TDt1v and USDT is Es9vMFrza…BenwNYB on Solana"
      },
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      }
    ]
  },
  {
    "slug": "crypto-forensic-chain-analytics-vendors",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What can Chainalysis, TRM or Elliptic data actually show?",
    "shortQ": "Chainalysis, TRM Labs and Elliptic provide labels, clustering and risk scores for blockchain addresses. They can show that an address is linked to an exchange, a mixer, a sanctioned entity or a known scam, and they can estimate indirect exposure. They cannot by themselves identify a person who never used an exchange, and their labels can be wrong or change over time, so the data supports an investigation rather than replacing it.",
    "title": "Chainalysis vs TRM vs Elliptic: What They Show | AutoCat",
    "desc": "Chainalysis, TRM Labs and Elliptic provide labels, clustering and risk scores for blockchain addresses.",
    "keywords": "crypto forensic chain analytics vendors, security forensics, chainalysis elliptic data",
    "lede": "Analytics vendors map the visible economy. They are strongest at attribution to entities and weakest at naming an anonymous individual without an exchange record.",
    "short": [
      {
        "b": "Labels and risk scores.",
        "t": "The tools attribute addresses and flag risky exposure. Analytics vendors map the visible economy."
      },
      {
        "b": "Indirect exposure.",
        "t": "They show links through several hops and bridges."
      },
      {
        "b": "Not a name lookup.",
        "t": "A person with no KYC link usually stays anonymous."
      }
    ],
    "blocks": [
      {
        "h": "What the tools provide",
        "p": [
          "The main vendors maintain databases of address labels: exchange deposit and hot wallets, mixers, sanctioned addresses, darknet markets, ransomware, scam campaigns and individual wallets of interest. They offer an API or a portal to query an address and return a risk score, exposure categories and the cluster attribution."
        ],
        "table": {
          "head": [
            "Question",
            "Analytics can help?"
          ],
          "rows": [
            [
              "Is this address an exchange deposit?",
              "Usually yes, with a label and confidence"
            ],
            [
              "Is this address tied to a sanctioned actor?",
              "Yes where the vendor has the sanctions mapping"
            ],
            [
              "Who is the person behind a fresh wallet?",
              "Rarely; needs exchange or police records"
            ],
            [
              "Was this wallet part of a hack?",
              "Often yes, if the hack is in the vendor database"
            ],
            [
              "Exact amount still recoverable?",
              "No; the tool does not see balances by owner"
            ]
          ]
        }
      },
      {
        "h": "How accurate the labels are",
        "p": [
          "The data is strongest when the address has interacted with a known entity or when a law-enforcement agency has seized records. It is weaker for fresh wallets with no history. Clusters can change as new evidence arrives, and a low score in one tool may be a high score in another because they use different heuristics and label sources."
        ]
      },
      {
        "h": "How to order or use the data",
        "p": [
          "For a victim or a law firm, the practical route is a written report from a licensed investigator or a law-enforcement request to the vendor. Some vendors have a victim reporting portal where a police report number and transaction hashes can be submitted. Treat a vendor score as one piece of evidence and keep the date and version of the report."
        ]
      }
    ],
    "faq": [
      {
        "q": "What can Chainalysis, TRM or Elliptic data actually show?",
        "a": "Chainalysis, TRM Labs and Elliptic provide labels, clustering and risk scores for blockchain addresses. They can show that an address is linked to an exchange, a mixer, a sanctioned entity or a known scam, and they can estimate indirect exposure. They cannot by themselves identify a person who never used an exchange, and their labels can be wrong or change over time, so the data supports an investigation rather than replacing it."
      },
      {
        "q": "Can I buy a Chainalysis report as an individual?",
        "a": "Vendors typically sell to institutions, exchanges and law enforcement. A private investigator or lawyer can often submit a tracing request on your behalf."
      },
      {
        "q": "Is a high-risk label proof of a crime?",
        "a": "No. Risk scores flag exposure. A high score could come from a legitimate service that the vendor classifies as risky, so a human review is needed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-solflare-staking-reward-not-showing.html",
        "t": "Why don't my Solflare staking rewards show up in the wallet?",
        "d": "Native Solana stake rewards are added to the stake account's lamports at each epoch boundary and are not a separate claimable token…"
      },
      {
        "h": "/qa/solana-staking-activation-epoch-not-showing.html",
        "t": "Why does my newly staked SOL show as inactive or not earning rewards yet?",
        "d": "A Solana stake delegated during an epoch does not become active until the next epoch boundary (an epoch is about 432,000 slots, roughly…"
      },
      {
        "h": "/qa/http-502-bad-gateway-vs-504-timeout.html",
        "t": "When a gateway returns 502 or 504, what actually failed?",
        "d": "502 vs 504: which side failed"
      }
    ]
  },
  {
    "slug": "crypto-forensic-report-content-police",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What should an on-chain tracing report for police include?",
    "shortQ": "A police tracing report should state the victim's identity and wallets, the incident time, the assets lost, every transaction hash and address hop, screenshots or exported transaction files and a plain-language summary of where the funds went. It should separate facts from analysis and attach the evidence in a numbered appendix. The officer can then send a lawful request to the exchange or the analytics vendor without redoing the investigation.",
    "title": "On-Chain Tracing Report: What Police Need | AutoCat",
    "desc": "A police tracing report should state the victim's identity and wallets, the incident time, the assets lost, every transaction hash and address hop, screenshots or exported transaction files and a…",
    "keywords": "crypto forensic report content police, security forensics, chain tracing report",
    "lede": "The police will act on a report they can verify quickly. Organise it like a case file, not a long story on a phone screenshot.",
    "short": [
      {
        "b": "Facts first, then analysis.",
        "t": "Separate what is on chain from what you infer from it. The police will act on a report they can verify quickly."
      },
      {
        "b": "Every hash and address.",
        "t": "Include the complete hop path with timestamps."
      },
      {
        "b": "Evidence appendix.",
        "t": "Attach screenshots and CSV exports with a file list."
      }
    ],
    "blocks": [
      {
        "h": "The report structure",
        "p": [
          "Begin with a one-page summary: who the victim is, the date and time of the loss, the affected wallets, the assets and the amount, and the main destination addresses. Then set out the timeline of the theft in numbered steps, each tied to a transaction hash. A chronological table is easier for an officer to use than prose."
        ],
        "table": {
          "head": [
            "Section",
            "Content"
          ],
          "rows": [
            [
              "Summary",
              "Victim, date, wallets, assets, amounts"
            ],
            [
              "Timeline",
              "Numbered events with UTC timestamps and hashes"
            ],
            [
              "Hop path",
              "From, to, amount and venue for each step"
            ],
            [
              "Analysis",
              "Clusters, labels and confidence, clearly marked"
            ],
            [
              "Requests",
              "Specific records or freezes wanted"
            ],
            [
              "Appendix",
              "Exhibits, screenshots, CSV and report IDs"
            ]
          ]
        }
      },
      {
        "h": "The evidence file",
        "p": [
          "The appendix should include the transaction printouts and screenshots, a CSV of the address history and any police or exchange reference numbers. Mark each exhibit. If a vendor report was purchased, attach it with the analyst's name and the date. Label any inference as inference, and explain any address cluster you rely on."
        ]
      },
      {
        "h": "Process and legal requests",
        "p": [
          "Finish with clear requests: preserve the exchange records for a specified deposit address, ask the exchange for the KYC record under legal process, check a bank account for a P2P transfer, or notify a stablecoin issuer. The report should give the investigator the exact question to put to the third party."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should an on-chain tracing report for police include?",
        "a": "A police tracing report should state the victim's identity and wallets, the incident time, the assets lost, every transaction hash and address hop, screenshots or exported transaction files and a plain-language summary of where the funds went. It should separate facts from analysis and attach the evidence in a numbered appendix. The officer can then send a lawful request to the exchange or the analytics vendor without redoing the investigation."
      },
      {
        "q": "Can I file the report without a lawyer?",
        "a": "Yes. A clear report with the evidence helps police open a case. A lawyer can help with follow-up requests and civil recovery but is not required to file."
      },
      {
        "q": "Should I include my seed phrase or private key in the report?",
        "a": "Never. The police never need your seed phrase. Give them the public addresses, transaction hashes and screenshots."
      }
    ],
    "links": [
      {
        "h": "/qa/http-content-length-vs-chunked-transfer.html",
        "t": "Why does a response have Transfer-Encoding and no Content-Length?",
        "d": "Why a streamed response has no Content-Length"
      },
      {
        "h": "/qa/http-206-content-range-vs-416.html",
        "t": "When should a server answer 206 and when 416?",
        "d": "206 carries Content-Range; 416 says the range was not satisfiable"
      },
      {
        "h": "/qa/crypto-staking-lido-oracle-quorum-reporting.html",
        "t": "How does Lido's oracle quorum report validator balances to the stETH contract?",
        "d": "Lido uses a committee of nine independent oracles that each report the consensus-layer balances of Lido's validators, execution-layer…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-police-report-evidence-export",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I export wallet and transaction evidence for a criminal report?",
    "shortQ": "Export the address history as CSV from a block explorer or a portfolio tool, save the screenshots showing the URL and timestamp, and keep the original files unedited. Put everything in one folder with a numbered index and a checksum list. Also export the wallet's internal transaction and token-transfer records, because the main list does not show everything. Store a second copy offline so the evidence cannot be altered later.",
    "title": "Exporting Crypto Evidence for a Police Report | AutoCat",
    "desc": "Export the address history as CSV from a block explorer or a portfolio tool, save the screenshots showing the URL and timestamp, and keep the original files unedited.",
    "keywords": "crypto forensic police report evidence export, security forensics, export wallet transaction",
    "lede": "Evidence is only as useful as it is organised. A single indexed folder beats screenshots scattered across a phone gallery.",
    "short": [
      {
        "b": "Keep the originals.",
        "t": "Do not edit or re-save the exported files. Evidence is only as useful as it is organised."
      },
      {
        "b": "Capture the URL and date.",
        "t": "A screenshot should show the source page and time."
      },
      {
        "b": "Export more than the main list.",
        "t": "Include token transfers and internal transactions."
      }
    ],
    "blocks": [
      {
        "h": "What to export",
        "p": [
          "From the block explorer open the address and use the export or download option to save the full transaction list as CSV. Some explorers limit the rows, so page through or use an API to get the full history. For Ethereum include the internal transactions and ERC-20 token transfers, and for Solana include parsed token transfers and inner instructions."
        ],
        "table": {
          "head": [
            "Evidence",
            "How to capture"
          ],
          "rows": [
            [
              "Address transaction history",
              "Explorer CSV export"
            ],
            [
              "Token transfers",
              "ERC-20 or SPL transfer page export"
            ],
            [
              "Internal transactions",
              "Explorer internal tab screenshots"
            ],
            [
              "Wallet activity log",
              "Wallet app export without secrets"
            ],
            [
              "Exchange statements",
              "Official PDF or CSV from the exchange"
            ],
            [
              "Chat or phishing page",
              "Screenshot with URL and timestamp"
            ]
          ]
        }
      },
      {
        "h": "How to organise the folder",
        "p": [
          "Create a folder named with the date and case reference. Number the files and write an index that says what each file shows. Take screenshots that include the browser address bar and the date and time, and keep a plain text checksum file so a later reader can confirm the files were not modified."
        ]
      },
      {
        "h": "What to keep out of the file",
        "p": [
          "Do not include seed phrases, private keys, passwords or verification codes anywhere in the evidence folder. If the wallet app shows the seed for any reason, do not screenshot that screen. The report is about public-chain data and account records, not the keys to your funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I export wallet and transaction evidence for a criminal report?",
        "a": "Export the address history as CSV from a block explorer or a portfolio tool, save the screenshots showing the URL and timestamp, and keep the original files unedited. Put everything in one folder with a numbered index and a checksum list. Also export the wallet's internal transaction and token-transfer records, because the main list does not show everything. Store a second copy offline so the evidence cannot be altered later."
      },
      {
        "q": "Are screenshots enough as evidence?",
        "a": "They support the case, but a CSV from the explorer and the transaction hashes are stronger because they can be independently verified. Screenshots are easiest for non-technical readers."
      },
      {
        "q": "Should I redact other people's data from exchange statements?",
        "a": "Show what relates to the case. A police report should focus on the victim's accounts and the transaction, not unrelated personal details."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wallet-export-transaction-history-csv.html",
        "t": "How do I export my Solana wallet's transaction history to CSV for taxes or records?",
        "d": "Wallets do not store your full history — they read it from the chain — so an export means paging every signature and transaction for the…"
      },
      {
        "h": "/qa/solana-versioned-transaction-legacy-wallet.html",
        "t": "Why does my wallet reject a versioned (v0) transaction?",
        "d": "A legacy-only wallet cannot parse the v0 message format, so it cannot sign it"
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-exchange-freeze-request-letter",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I write an exchange freeze request for stolen funds?",
    "shortQ": "An exchange freeze request should be short and factual: who you are, the date and time of the theft, the transaction hashes and the deposit address at the exchange, the amount stolen and a police report number. Ask the compliance team to preserve records and freeze the receiving account while it verifies the link. Attach the police report and a one-page tracing table, and send it through the exchange's official law-enforcement or support channel.",
    "title": "Writing an Exchange Freeze Request for Stolen Crypto | AutoCat",
    "desc": "An exchange freeze request should be short and factual: who you are, the date and time of the theft, the transaction hashes and the deposit address at the exchange, the amount stolen and a police…",
    "keywords": "crypto forensic exchange freeze request letter, security forensics, write exchange freeze",
    "lede": "The compliance team gets many messages. The ones that get action give them a hash, a deposit address and a police contact, not a long emotional story.",
    "short": [
      {
        "b": "Specific deposit address.",
        "t": "Name the address at the exchange that received the funds. The compliance team gets many messages."
      },
      {
        "b": "Hashes and police number.",
        "t": "Show the link and the official case reference."
      },
      {
        "b": "Ask for preservation.",
        "t": "Request that records and balances be held while verified."
      }
    ],
    "blocks": [
      {
        "h": "The letter's structure",
        "p": [
          "Open with the request in one sentence: 'Please preserve records and consider a freeze on the account that received the deposit below.' Then give the victim's name, the incident date in UTC, the losing wallet, the transaction hash, the intermediate hops and the deposit address on the exchange. State the asset and amount."
        ],
        "table": {
          "head": [
            "Letter section",
            "What to write"
          ],
          "rows": [
            [
              "Request",
              "Preserve and consider freezing a named deposit address"
            ],
            [
              "Victim",
              "Name and contact details"
            ],
            [
              "Incident",
              "UTC date, wallet and amounts"
            ],
            [
              "Blockchain evidence",
              "Hashes, deposit address and hop table"
            ],
            [
              "Official reference",
              "Police report or case number"
            ],
            [
              "Attachment list",
              "Screenshots, CSV and tracing report"
            ]
          ]
        }
      },
      {
        "h": "How to send it",
        "p": [
          "Attach the police report or the incident number, a one-page hop table and the exchange's own transaction page if available. Ask the exchange to preserve login, KYC, withdrawal and chat records for that deposit. Offer to provide anything else the compliance analyst needs and include a direct contact."
        ]
      },
      {
        "h": "What to expect back",
        "p": [
          "Send it through the exchange's law-enforcement request portal, compliance email or fraud support form, not a random social-media account. Expect the exchange to say it cannot share another customer's data. The useful outcome is a freeze or a hold while the police follow up through legal process."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I write an exchange freeze request for stolen funds?",
        "a": "An exchange freeze request should be short and factual: who you are, the date and time of the theft, the transaction hashes and the deposit address at the exchange, the amount stolen and a police report number. Ask the compliance team to preserve records and freeze the receiving account while it verifies the link. Attach the police report and a one-page tracing table, and send it through the exchange's official law-enforcement or support channel."
      },
      {
        "q": "Can an exchange freeze funds without a police report?",
        "a": "Some exchanges apply a temporary hold on a clear fraud report, but a longer freeze usually needs a police or judicial request. Filing the report first makes the request much stronger."
      },
      {
        "q": "Should I ask the exchange to identify the account holder?",
        "a": "The exchange will not give you another customer's identity. It can preserve and share the records with law enforcement."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10001-request-param-error.html",
        "t": "How do I debug Bybit V5 retCode 10001 request parameter error?",
        "d": "Bybit V5 retCode 10001 means one or more request parameters are missing, malformed or invalid for that endpoint. Check the required fields…"
      },
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-circle-usdc-freeze-request",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How can a theft victim ask Circle or Tether to freeze stolen stablecoins?",
    "shortQ": "USDC and USDT contracts give the issuer the power to blocklist an address. A victim can report stolen stablecoins to Circle or Tether with the transaction hashes, the receiving addresses, the amounts and a police report. The issuer will review the request and may freeze the addresses, but it cannot simply hand the funds to the victim without a legal process or a coordinated return through an exchange. The freeze can preserve the funds while the case continues.",
    "title": "Stablecoin Freeze Requests: USDC and USDT Theft | AutoCat",
    "desc": "USDC and USDT contracts give the issuer the power to blocklist an address. A victim can report stolen stablecoins to Circle or Tether with the transaction hashes, the receiving addresses, the…",
    "keywords": "crypto forensic circle usdc freeze request, security forensics, theft victim circle",
    "lede": "Stablecoin issuers have a switch that Bitcoin does not. If stolen USDC or USDT has not reached a decentralised mixer, a freeze request can stop it.",
    "short": [
      {
        "b": "Issuers can blocklist.",
        "t": "Circle and Tether can freeze tokens at a specific address. Stablecoin issuers have a switch that Bitcoin does not."
      },
      {
        "b": "Report with evidence.",
        "t": "Hashes, addresses, amounts and a police report."
      },
      {
        "b": "Return needs process.",
        "t": "A freeze preserves value; returning needs legal coordination."
      }
    ],
    "blocks": [
      {
        "h": "How the issuer freeze works",
        "p": [
          "USDC and USDT are contracts with an admin function that can add an address to a blocklist, preventing transfers from it. Circle's terms describe how it responds to lawful requests and investigations; Tether has frozen large balances in cases linked to crime. The freeze happens at the issuer's discretion based on its review."
        ],
        "table": {
          "head": [
            "Issuer",
            "Freeze power"
          ],
          "rows": [
            [
              "Circle (USDC)",
              "Blocklist addresses under its admin controls"
            ],
            [
              "Tether (USDT)",
              "Blocklist addresses, including on TRON and Ethereum"
            ],
            [
              "Other stablecoins",
              "Check the contract for freeze or blacklist functions"
            ],
            [
              "Wrapped assets",
              "Freeze power varies and is often weaker"
            ],
            [
              "Native BTC or SOL",
              "No issuer freeze exists"
            ]
          ]
        }
      },
      {
        "h": "What to send to the issuer",
        "p": [
          "Send a report through the issuer's official law-enforcement or compliance channel. Include the chain, transaction hashes, the amount, the receiving address and the current balance if it is visible. Attach the police report and a short timeline. A victim can also ask the exchange or analytics vendor to send a referral."
        ]
      },
      {
        "h": "What happens after a freeze",
        "p": [
          "After a freeze the tokens are stuck, not returned. Recovery then usually needs the police to contact the issuer, a court order or the issuer's own remediation policy working with the exchange that holds the accused account. Keep reporting to the police so the case has an official channel."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a theft victim ask Circle or Tether to freeze stolen stablecoins?",
        "a": "USDC and USDT contracts give the issuer the power to blocklist an address. A victim can report stolen stablecoins to Circle or Tether with the transaction hashes, the receiving addresses, the amounts and a police report. The issuer will review the request and may freeze the addresses, but it cannot simply hand the funds to the victim without a legal process or a coordinated return through an exchange. The freeze can preserve the funds while the case continues."
      },
      {
        "q": "Will Circle freeze USDC for a private theft report?",
        "a": "Circle responds to lawful requests and its own investigation policy. A police report and clear on-chain link help, but the issuer decides whether to freeze."
      },
      {
        "q": "What if the stolen USDC was swapped or bridged?",
        "a": "A freeze only works on the address holding the token now. Once the funds become ETH, BTC or another asset, the issuer's power ends and the tracing continues with exchanges."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/solana-stable-swap-pool-curve-saber.html",
        "t": "How does a stable swap pool on Solana keep a dollar pair close to $1?",
        "d": "A stable swap pool uses an amplified curve that behaves like a 1:1 balance when two stablecoins are near equal — so trades between USDC…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-stablecoin-issuer-freeze-legal",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Can a stablecoin issuer freeze stolen USDC without a court order?",
    "shortQ": "USDC and USDT contract administrators can blocklist an address under the smart contract and the issuer's terms, so a freeze does not always require a court order. Issuers usually act on a police or regulator request, a sanctions match or a clear fraud report, and they may refuse a private request without official process. A freeze protects the funds but a final return usually needs a court order, a settlement or cooperation between the exchanges involved.",
    "title": "Stablecoin Issuer Freeze: Legal Basis and Limits | AutoCat",
    "desc": "USDC and USDT contract administrators can blocklist an address under the smart contract and the issuer's terms, so a freeze does not always require a court order.",
    "keywords": "crypto forensic stablecoin issuer freeze legal, security forensics, stablecoin issuer freeze",
    "lede": "A freeze is a contract-level action, not a court judgment. That is why issuers can act fast, and why they stay careful about who they freeze for.",
    "short": [
      {
        "b": "Contract admin can block.",
        "t": "The issuer's address can be placed on a blocklist at any time."
      },
      {
        "b": "Policy and law guide it.",
        "t": "Issuers act on official requests, sanctions and verified fraud."
      },
      {
        "b": "Return is separate.",
        "t": "Unfreezing and paying out needs legal coordination."
      }
    ],
    "blocks": [
      {
        "h": "Why no court order is needed for a freeze",
        "p": [
          "The token contract gives the issuer an administrative role, and the terms of use explain that an address can be blocked to comply with law or protect the network. Because the blocklist lives in the contract, the issuer does not need a judge to stop a transfer. The legal basis is the contract, its terms and the issuer's regulatory obligations."
        ],
        "table": {
          "head": [
            "Action",
            "Who can do it"
          ],
          "rows": [
            [
              "Blocklist an address",
              "Issuer's contract administrator"
            ],
            [
              "Obtain the funds into a recovery account",
              "Court order or coordinated process"
            ],
            [
              "Return funds to the victim",
              "Issuer with police or court process"
            ],
            [
              "Subpoena account records",
              "Law enforcement or court"
            ],
            [
              "Privately 'unfreeze for a fee'",
              "Almost always a scam"
            ]
          ]
        }
      },
      {
        "h": "When issuers act",
        "p": [
          "Issuers generally freeze on a law-enforcement or regulatory request, a sanctions match, a subpoena or a clearly documented victim report. They also use blockchain analytics to confirm the funds. A private victim sending an email is one input, not an entitlement to a freeze."
        ]
      },
      {
        "h": "The limits of a freeze",
        "p": [
          "A blocklisted address cannot send the tokens, but the issuer is not automatically allowed to hand them to the victim. The return usually happens through a court order, a police-led restitution or an agreement with the exchange where the account is held. Victims should keep the case open with the police and be wary of anyone promising a paid 'unfreeze'."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a stablecoin issuer freeze stolen USDC without a court order?",
        "a": "USDC and USDT contract administrators can blocklist an address under the smart contract and the issuer's terms, so a freeze does not always require a court order. Issuers usually act on a police or regulator request, a sanctions match or a clear fraud report, and they may refuse a private request without official process. A freeze protects the funds but a final return usually needs a court order, a settlement or cooperation between the exchanges involved."
      },
      {
        "q": "Does a freeze mean I will get my money back?",
        "a": "A freeze protects the funds from moving, but recovery still needs the legal or police process to release them. It is the first step, not the last."
      },
      {
        "q": "Can someone promise to unfreeze my blocked USDC for a fee?",
        "a": "That is a common recovery scam. Only the issuer and the legal process can unfreeze an address, so never pay a third party for a promised unfreeze."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-exchops-stablecoin-merchant-invoice-refund.html",
        "t": "How does a merchant invoice in USDC and handle refunds?",
        "d": "Invoice the customer with your USDC receiving address and a unique reference or payment link, then verify the transfer on the correct…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-forensic-law-enforcement-mutual-legal-assistance",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How does a cross-border MLAT help recover stolen crypto?",
    "shortQ": "A Mutual Legal Assistance Treaty (MLAT) is the formal channel a country uses to ask another country for evidence or action in a criminal case. For crypto theft, police in the victim's country can request records from a foreign exchange, a stablecoin issuer or a cloud provider in the other jurisdiction through an MLAT or a faster police-to-police channel. It is thorough but slow, often months, and the case needs a police report and a clear preserving request first.",
    "title": "MLAT and International Crypto Theft Recovery | AutoCat",
    "desc": "A Mutual Legal Assistance Treaty (MLAT) is the formal channel a country uses to ask another country for evidence or action in a criminal case.",
    "keywords": "crypto forensic law enforcement mutual legal assistance, security forensics, cross border mlat",
    "lede": "When the suspect exchange sits in another country, the chain of evidence goes through official channels. An MLAT is that channel.",
    "short": [
      {
        "b": "Formal channel.",
        "t": "One country asks another for records, freezes or account data."
      },
      {
        "b": "Slow but enforceable.",
        "t": "Months rather than days, but a foreign exchange must respond."
      },
      {
        "b": "Start with preservation.",
        "t": "Ask the exchange to hold records while the legal request travels."
      }
    ],
    "blocks": [
      {
        "h": "What an MLAT can request",
        "p": [
          "An MLAT lets a prosecutor or court in one country request assistance from the competent authority in another. In a crypto case the request can ask for the KYC records of an exchange account, transaction history, IP logs, a freeze on an account or the seizure of a balance. It can also ask for records from a cloud host, a payment provider or a stablecoin issuer."
        ],
        "table": {
          "head": [
            "Request to a foreign provider",
            "MLAT or formal channel"
          ],
          "rows": [
            [
              "Exchange KYC and account records",
              "Mutual legal assistance or direct law-enforcement portal"
            ],
            [
              "Transaction and IP logs",
              "Preservation first, then formal request"
            ],
            [
              "Freeze an exchange account",
              "Local police request to the exchange compliance team"
            ],
            [
              "Seize a balance in another country",
              "Court order and foreign authority cooperation"
            ],
            [
              "Stablecoin issuer records",
              "Police-to-compliance channel plus legal process"
            ]
          ]
        }
      },
      {
        "h": "How the process works",
        "p": [
          "The process usually starts with the victim's police report. The investigating officer sends the request to the central authority in the victim's country, which forwards it to the foreign authority. The timescale depends on the countries and the urgency. Some states have a 24-hour contact network for cybercrime, and platforms have law-enforcement portals, so an officer can preserve data while the formal request moves."
        ]
      },
      {
        "h": "How to speed it up",
        "p": [
          "Victims should ask for a preservation request to the exchange on day one, because data retention is limited for IP logs and session records. Give the police a clean, translated tracing report and the exact foreign accounts to include. Follow up with the case officer and provide any additional hashes or addresses."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a cross-border MLAT help recover stolen crypto?",
        "a": "A Mutual Legal Assistance Treaty (MLAT) is the formal channel a country uses to ask another country for evidence or action in a criminal case. For crypto theft, police in the victim's country can request records from a foreign exchange, a stablecoin issuer or a cloud provider in the other jurisdiction through an MLAT or a faster police-to-police channel. It is thorough but slow, often months, and the case needs a police report and a clear preserving request first."
      },
      {
        "q": "Can I use an MLAT myself as a victim?",
        "a": "No. MLAT requests are made by the state through a competent authority. A victim supports the request by filing a police report and supplying evidence."
      },
      {
        "q": "How long does an MLAT take?",
        "a": "It varies widely by country but often takes several months. Urgent hacking cases may use an expedited cybercrime channel or a 24/7 network instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/crypto-bridge-wrong-chain-wrong-address-recovery.html",
        "t": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
        "d": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or…"
      },
      {
        "h": "/qa/git-detached-head-commit-recovery.html",
        "t": "I committed on a detached HEAD — where did the commit go?",
        "d": "Where a commit on a detached HEAD goes"
      }
    ]
  },
  {
    "slug": "crypto-forensic-civil-recovery-tracing-cost",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What does a private crypto tracing investigation cost?",
    "shortQ": "Private crypto tracing fees vary widely: an initial transaction analysis can cost a few hundred to a few thousand dollars, and a full tracing report with an expert declaration for a lawyer can run into five figures. Many reputable firms charge by the hour or by the case and do not take a percentage of recovered funds. Be cautious of anyone who demands an upfront recovery percentage or a large fee before showing you the analysis.",
    "title": "Cost of Private Crypto Tracing and Recovery | AutoCat",
    "desc": "Private crypto tracing fees vary widely: an initial transaction analysis can cost a few hundred to a few thousand dollars, and a full tracing report with an expert declaration for a lawyer can run…",
    "keywords": "crypto forensic civil recovery tracing cost, security forensics, private crypto tracing",
    "lede": "Tracing is a service, not a lottery. The honest pricing is for expertise and time, and the outcome is not guaranteed.",
    "short": [
      {
        "b": "Hourly or fixed fee.",
        "t": "Reputable firms quote time and deliverables, not a cut of recovery."
      },
      {
        "b": "Report supports police and lawyers.",
        "t": "You pay for a body of evidence that can be used."
      },
      {
        "b": "No guarantee.",
        "t": "Recovery depends on where the funds are and what others can freeze."
      }
    ],
    "blocks": [
      {
        "h": "Typical fee structures",
        "p": [
          "An initial analysis usually starts with a budget estimate based on the number of addresses and hops. A simple case with a few transactions can be reviewed in a few hours, while a cross-chain case with a mixer can take dozens of hours. Some firms also sell a written report that a court will accept, and that adds cost."
        ],
        "table": {
          "head": [
            "Service",
            "Typical pricing basis"
          ],
          "rows": [
            [
              "Initial address review",
              "Fixed small fee or hourly"
            ],
            [
              "Multi-hop tracing report",
              "Hourly or flat project fee"
            ],
            [
              "Court expert declaration",
              "Higher fee plus hourly follow-up"
            ],
            [
              "Lawyer subpoena support",
              "Included in legal fee"
            ],
            [
              "Percentage of recovered funds",
              "A red flag if paid up front"
            ],
            [
              "Upfront insurance or unlock fee",
              "Almost always a scam"
            ]
          ]
        }
      },
      {
        "h": "What a legitimate firm will do",
        "p": [
          "A legitimate firm explains its method, gives a sample report or a sample engagement letter, and is clear that it cannot guarantee recovery. It may work with your lawyer to send preservation or subpoena requests. It should not ask for a percentage of the total stolen before doing any work or ask you to pay through gift cards or crypto."
        ]
      },
      {
        "h": "Red flags in a recovery offer",
        "p": [
          "Be careful with firms that show a fake 'recovery' dashboard or demand an insurance or unlock deposit. The recovery industry is full of advance-fee scams that target victims a second time. Check the firm's registration and its references, and ask whether it is licensed as an investigator or works with counsel."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a private crypto tracing investigation cost?",
        "a": "Private crypto tracing fees vary widely: an initial transaction analysis can cost a few hundred to a few thousand dollars, and a full tracing report with an expert declaration for a lawyer can run into five figures. Many reputable firms charge by the hour or by the case and do not take a percentage of recovered funds. Be cautious of anyone who demands an upfront recovery percentage or a large fee before showing you the analysis."
      },
      {
        "q": "Why do some firms ask for a percentage of recovery?",
        "a": "A pure success fee is hard to verify because the firm cannot control the exchanges or the courts. A small contingency on top of disclosed hours is possible, but a large upfront payment before any work is a warning sign."
      },
      {
        "q": "Can I do the first tracing myself?",
        "a": "Yes. The first address history and hop table can be collected from a block explorer for free. A professional report is most useful when the case reaches an exchange, a lawyer or a court."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "I sent USDT on the wrong network — can I get it back?",
        "d": "Wrong-network USDT sits at your address on the chain you actually sent it"
      },
      {
        "h": "/qa/chrome-your-connection-is-not-private.html",
        "t": "How do I fix Your connection is not private in Chrome?",
        "d": "Your connection is not private: which certificate error you have"
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      }
    ]
  },
  {
    "slug": "crypto-forensic-time-zone-timestamp-correlation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do on-chain timestamps map to the time of a crypto theft?",
    "shortQ": "Every block has a timestamp, and every transaction in that block inherits it. Block times are set by validators and may differ a few seconds or minutes from a phone's clock and from the time a user saw a wallet notification. For a report, convert everything to UTC, note the block number and timestamp and compare it with the wallet's activity log and any exchange or security-alert email.",
    "title": "On-Chain Timestamps and Theft Time Correlation | AutoCat",
    "desc": "Every block has a timestamp, and every transaction in that block inherits it. Block times are set by validators and may differ a few seconds or minutes from a phone's clock and from the time a user…",
    "keywords": "crypto forensic time zone timestamp correlation, security forensics, chain timestamps time",
    "lede": "The first step in any timeline is agreeing on one clock. Phone time, Korean time and the block timestamp can all differ by minutes.",
    "short": [
      {
        "b": "Use UTC for the record.",
        "t": "Convert every time in the report to UTC with the local time in brackets."
      },
      {
        "b": "Block timestamp is the anchor.",
        "t": "Record the block number and timestamp for each transaction."
      },
      {
        "b": "Compare three sources.",
        "t": "Wallet log, exchange email and block time help locate the first unauthorized move."
      }
    ],
    "blocks": [
      {
        "h": "Where the timestamp comes from",
        "p": [
          "A blockchain transaction is included in a block with a timestamp set by the block producer. Ethereum blocks are proposed about every twelve seconds under proof of stake, Solana slots are around 400 milliseconds and Bitcoin blocks average about ten minutes. The block timestamp is a consensus value and can be off by a small amount from real time."
        ],
        "table": {
          "head": [
            "Source",
            "Time quality"
          ],
          "rows": [
            [
              "Block explorer timestamp",
              "Consensus time; good anchor"
            ],
            [
              "Wallet activity log",
              "Device time; may differ slightly"
            ],
            [
              "Exchange email alert",
              "Server time; good for exchange records"
            ],
            [
              "Phone or browser notification",
              "May be delayed"
            ],
            [
              "Korea local time",
              "Add 9 hours to get UTC"
            ]
          ]
        }
      },
      {
        "h": "Why times disagree",
        "p": [
          "Your wallet shows the time from your device, email alerts show the server's time and block explorers show a local value that depends on your computer's time zone. In a theft, the thief may act within seconds of the victim's signature, so a recording of the wallet activity and the first outbound hash should match within seconds to minutes."
        ]
      },
      {
        "h": "How to build a reliable timeline",
        "p": [
          "For a police or exchange report, list every event in UTC with the local time in brackets, the block number or slot and the transaction hash. Include the time of the last legitimate action, the time of the first unauthorized transfer and the time you noticed. Mention the source of each time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do on-chain timestamps map to the time of a crypto theft?",
        "a": "Every block has a timestamp, and every transaction in that block inherits it. Block times are set by validators and may differ a few seconds or minutes from a phone's clock and from the time a user saw a wallet notification. For a report, convert everything to UTC, note the block number and timestamp and compare it with the wallet's activity log and any exchange or security-alert email."
      },
      {
        "q": "Could a thief backdate a transaction?",
        "a": "No. Block producers set the block timestamp and it cannot be chosen freely by a user. Small clock drift is possible, but a wrong date for a whole theft is not."
      },
      {
        "q": "Should I report the time in Korean time or UTC?",
        "a": "Give UTC prominently and show the local time in brackets. Investigations and exchanges usually work in UTC."
      }
    ],
    "links": [
      {
        "h": "/qa/unix-timestamp-seconds-vs-milliseconds-bug.html",
        "t": "Why does Date.now() break an API that expects a 10-digit Unix timestamp?",
        "d": "Seconds vs milliseconds: the 13-digit bug"
      },
      {
        "h": "/qa/crypto-mexc-assessment-zone-delist.html",
        "t": "What does it mean when MEXC puts a token in the “assessment zone” or announces a delisting?",
        "d": "MEXC's assessment zone flags a listed token whose liquidity, activity or compliance is under review; if the review fails the pair is…"
      },
      {
        "h": "/qa/crypto-cex-api-signature-timestamp-recvwindow.html",
        "t": "Why does my exchange API fail with timestamp outside recvWindow or invalid signature?",
        "d": "Signed exchange requests fail on time or signature before permissions are checked: the timestamp must be in milliseconds within the…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-etherscan-read-internal-transactions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Why are Ethereum transfers missing from the main transaction list?",
    "shortQ": "Etherscan's main transaction list shows only transactions sent directly to the address. Many transfers happen when a smart contract pays an address internally, and those appear in the Internal Transactions tab or as token-transfer events. A drainer often takes ETH and tokens in one call, so a trace that checks only the main list will miss movements and conclude the wallet was empty.",
    "title": "Reading Internal Transactions on Ethereum | AutoCat",
    "desc": "Etherscan's main transaction list shows only transactions sent directly to the address. Many transfers happen when a smart contract pays an address internally, and those appear in the Internal…",
    "keywords": "crypto forensic etherscan read internal transactions, security forensics, ethereum transfers missing",
    "lede": "On Ethereum, a transaction can move value inside a contract call without a separate main-list entry. Investigators check the internal tab and the token logs as well.",
    "short": [
      {
        "b": "Main list is direct only.",
        "t": "Internal transfers are hidden in contract calls. On Ethereum, a transaction can move value inside a contract call without a separate main-list entry."
      },
      {
        "b": "Token transfers are logs.",
        "t": "ERC-20 movements appear in the token tab."
      },
      {
        "b": "Check the trace.",
        "t": "A block explorer is not the same as a call trace."
      }
    ],
    "blocks": [
      {
        "h": "Where the missing transfers hide",
        "p": [
          "The Transactions tab lists transactions where the account was the direct sender or recipient. If a contract calls another contract and that call sends ether to your address, it appears as an internal transaction under the original transaction. If a token is moved, the token transfer list shows it, even when the transaction was to a contract."
        ],
        "table": {
          "head": [
            "Movement",
            "Where it appears"
          ],
          "rows": [
            [
              "ETH sent directly",
              "Transactions tab"
            ],
            [
              "ETH sent by a contract",
              "Internal Transactions tab"
            ],
            [
              "ERC-20 transfer",
              "Token transfers tab or transfer logs"
            ],
            [
              "NFT transfer",
              "NFT transfer tab"
            ],
            [
              "Contract call to a drainer",
              "Transaction to contract; details in internal list"
            ],
            [
              "Full call path",
              "Debug trace from a node or tool"
            ]
          ]
        }
      },
      {
        "h": "How to read the tabs",
        "p": [
          "A drainer contract can execute several steps in a single transaction: transfer an ERC-20 token to the attacker, unwrap WETH, and sweep the ETH. The main transaction might show only a call to the drainer contract. Open the Internal Transactions tab and the token-transfer details to see the full flow."
        ]
      },
      {
        "h": "What to record",
        "p": [
          "For the report, record the parent transaction hash, the internal transfer index, the from, to and amount, and the token contract. A block explorer's internal list is not a full EVM trace. If you need the precise call path, a node with debug_traceTransaction or a forensic tool is required."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are Ethereum transfers missing from the main transaction list?",
        "a": "Etherscan's main transaction list shows only transactions sent directly to the address. Many transfers happen when a smart contract pays an address internally, and those appear in the Internal Transactions tab or as token-transfer events. A drainer often takes ETH and tokens in one call, so a trace that checks only the main list will miss movements and conclude the wallet was empty."
      },
      {
        "q": "Is the Internal Transactions tab the same as a debug trace?",
        "a": "No. It shows value transfers between internal calls. A debug trace shows every opcode and call, which may be needed to prove how a contract was exploited."
      },
      {
        "q": "Why is a token transfer not shown in the ETH balance change?",
        "a": "The token is a separate contract balance. Add the token transfer amount in tokens to your record, not as an ETH difference."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      },
      {
        "h": "/qa/crypto-koinly-api-sync-missing-tx.html",
        "t": "Why are transactions missing after Koinly's API sync, and how do I fix it?",
        "d": "Koinly's API sync reads only the rows the exchange or wallet connection exposes and up to the window the venue allows; an unlisted token…"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-solana-transaction-inner-instructions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I read Solana inner instructions during a theft investigation?",
    "shortQ": "A Solana transaction's top-level instructions can call a program that then calls other programs, and those nested calls are recorded as inner instructions. A token transfer or a System transfer made by a program appears in the inner instructions rather than the top level. Open the transaction on Solscan or Solana Explorer and expand the instruction tree to see the token accounts, amounts and authorities.",
    "title": "Solana Inner Instructions in Theft Tracing | AutoCat",
    "desc": "A Solana transaction's top-level instructions can call a program that then calls other programs, and those nested calls are recorded as inner instructions.",
    "keywords": "crypto forensic solana transaction inner instructions, security forensics, read solana inner",
    "lede": "On Solana most token movements happen as inner instructions inside a program call. If you only read the first-level list, the important transfer may not be there.",
    "short": [
      {
        "b": "Inner instructions show nested calls.",
        "t": "Programs calling programs create the transfer records. On Solana most token movements happen as inner instructions inside a program call."
      },
      {
        "b": "Token transfers use ATAs.",
        "t": "Read the token account, not only the wallet address."
      },
      {
        "b": "Expand the tree.",
        "t": "The top level may show only a system program call."
      }
    ],
    "blocks": [
      {
        "h": "Why the transfer is nested",
        "p": [
          "Solana transactions contain one or more top-level instructions. Each instruction can invoke a program, and that program can make cross-program invocations. The runtime records those inner instructions with their program IDs and accounts. A token swap or a drainer may call the SPL Token program from inside another program, so the transfer shows up at level two."
        ],
        "table": {
          "head": [
            "Field",
            "Why it matters"
          ],
          "rows": [
            [
              "Transaction signature",
              "Unique ID for the theft transaction"
            ],
            [
              "Signers",
              "Wallet that authorized the transaction"
            ],
            [
              "Fee payer",
              "Account that paid the network fee"
            ],
            [
              "Program ID",
              "Drainer or token program involved"
            ],
            [
              "Token accounts",
              "Source and destination accounts"
            ],
            [
              "Amount",
              "Raw units and decimals to convert"
            ]
          ]
        }
      },
      {
        "h": "How to read it on the explorer",
        "p": [
          "In Solscan or Solana Explorer, open the transaction and expand the instruction list. The inner instruction for a token transfer shows source and destination token accounts and the amount in raw units. To turn a token account into a person's wallet, check the account owner. The signer list shows which wallets authorized the transaction and who paid the fee."
        ]
      },
      {
        "h": "What to record for the report",
        "p": [
          "Record the transaction signature, the inner instruction index, the program ID, the source and destination token accounts and the amount. The fee payer and signers are key to showing which wallet was compromised. Note any compute budget instructions because they can hint at the drainer's tooling."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read Solana inner instructions during a theft investigation?",
        "a": "A Solana transaction's top-level instructions can call a program that then calls other programs, and those nested calls are recorded as inner instructions. A token transfer or a System transfer made by a program appears in the inner instructions rather than the top level. Open the transaction on Solscan or Solana Explorer and expand the instruction tree to see the token accounts, amounts and authorities."
      },
      {
        "q": "Why is the recipient a token account rather than the wallet?",
        "a": "Every SPL token holder has a separate token account for that mint. The token account owner is the wallet, so check the owner field to connect it."
      },
      {
        "q": "Does a failed transaction still move tokens?",
        "a": "No. A failed transaction rolls back, but it still consumes fees. Only successful transactions change balances."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-solscan-inner-instructions-read.html",
        "t": "How do I read inner instructions for a transaction on Solscan?",
        "d": "Open the transaction on Solscan and switch to the inner instructions or advanced view; Solscan groups calls made by programs into other…"
      },
      {
        "h": "/qa/crypto-btc-decoderawtransaction-fields.html",
        "t": "How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?",
        "d": "bitcoin-cli decoderawtransaction takes a raw transaction hex and prints its version, locktime, inputs with their prevout and sequence…"
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-memo-and-transfer-instruction",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I find a memo or transfer instruction in a Solana transaction?",
    "shortQ": "Open the transaction in Solscan or Solana Explorer and expand the instructions. A memo appears as an instruction from the Memo program, usually shown with its text. A System Program transfer shows the source, destination and lamports, while an SPL transfer shows the token accounts and amount. Record the memo text, the transfer amount and the program IDs as evidence.",
    "title": "Finding Solana Memos and Transfer Instructions | AutoCat",
    "desc": "Open the transaction in Solscan or Solana Explorer and expand the instructions. A memo appears as an instruction from the Memo program, usually shown with its text.",
    "keywords": "crypto forensic memo and transfer instruction, security forensics, find memo transfer",
    "lede": "Memos and transfer details explain why a payment happened. On Solana both are inside the instruction list, not in a separate receipt.",
    "short": [
      {
        "b": "Memo program instruction.",
        "t": "The text is attached to the transaction and shown on the explorer."
      },
      {
        "b": "System transfer.",
        "t": "Shows source, destination and lamports."
      },
      {
        "b": "SPL transfer.",
        "t": "Shows token accounts, amount and authority."
      }
    ],
    "blocks": [
      {
        "h": "Where to look in the transaction",
        "p": [
          "A Solana memo is an instruction to the Memo program with UTF-8 text. In a block explorer it appears as a separate instruction, tagged with the Memo program ID, and its content is the text. Some exchanges ask customers to include a memo so the deposit can be credited to the right account."
        ],
        "table": {
          "head": [
            "Instruction",
            "Fields to record"
          ],
          "rows": [
            [
              "Memo",
              "Memo text and invoking program"
            ],
            [
              "System transfer",
              "From wallet, to wallet, lamports"
            ],
            [
              "SPL transfer",
              "Source ATA, destination ATA, amount, authority"
            ],
            [
              "SPL transfer checked",
              "Mint, decimals, amount, authority"
            ],
            [
              "Compute budget",
              "Units and priority fee if present"
            ]
          ]
        }
      },
      {
        "h": "How to read the amounts",
        "p": [
          "A System Program transfer shows the source wallet, destination wallet and lamports. An SPL Token transfer shows the source token account, the destination token account, the amount in the mint's base units and the authority that signed. If the instruction is nested inside a program, it appears under the inner instructions."
        ]
      },
      {
        "h": "Using a memo as evidence",
        "p": [
          "For a report, include the memo text exactly, the program ID, the transfer amount converted with the token decimals and the account owner of the destination. A memo alone does not prove ownership, but it can link a payment to an exchange customer reference or a conversation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find a memo or transfer instruction in a Solana transaction?",
        "a": "Open the transaction in Solscan or Solana Explorer and expand the instructions. A memo appears as an instruction from the Memo program, usually shown with its text. A System Program transfer shows the source, destination and lamports, while an SPL transfer shows the token accounts and amount. Record the memo text, the transfer amount and the program IDs as evidence."
      },
      {
        "q": "Can anyone write a memo claiming a payment?",
        "a": "Yes. A memo is public text that a sender can write. It is evidence of what the sender said, not proof that a claim is true."
      },
      {
        "q": "Why did the memo show up as gibberish?",
        "a": "It may be encoded or the explorer displays raw bytes. Copy the text exactly and check the byte content before drawing a conclusion."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-required-memo-transfer.html",
        "t": "What is the Token-2022 required-memo extension, and why do transfers fail without a memo?",
        "d": "MemoTransfer is a Token-2022 account-level extension a token account owner can turn on: while it is enabled, every incoming transfer to…"
      },
      {
        "h": "/qa/solana-system-transfer-12-byte-instruction-data.html",
        "t": "What are the 12 bytes in a SystemProgram transfer instruction?",
        "d": "The 12 bytes of a System transfer"
      },
      {
        "h": "/qa/solana-memo-utf8-bytes-1232-limit.html",
        "t": "How many Korean characters fit in a Solana Memo instruction?",
        "d": "How many Korean characters fit in a memo"
      }
    ]
  },
  {
    "slug": "crypto-forensic-crypto-drainer-approval-transaction",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I find which token approval a crypto drainer used?",
    "shortQ": "Look at the compromised address's approval transactions and the token-transfer events after the drain. A drainer either uses an existing allowance to call transferFrom or gets the victim to sign an approval or permit. On Ethereum, check the Approval events on the token contract and the ApprovalForAll events on NFT contracts, then match the spender address to the drainer contract. On Solana, check the token account delegate approvals.",
    "title": "Finding the Token Approval Used by a Drainer | AutoCat",
    "desc": "Look at the compromised address's approval transactions and the token-transfer events after the drain.",
    "keywords": "crypto forensic crypto drainer approval transaction, security forensics, find token approval",
    "lede": "A drainer needs permission before it can move your tokens. The approval record is that permission and it names the spender contract.",
    "short": [
      {
        "b": "Approvals name the spender.",
        "t": "The Approval event shows who was allowed to move the tokens. A drainer needs permission before it can move your tokens."
      },
      {
        "b": "Match the spender to the drainer.",
        "t": "The contract that took the funds is usually the same address."
      },
      {
        "b": "Check NFT setApprovalForAll.",
        "t": "One signature can hand over every NFT in the collection."
      }
    ],
    "blocks": [
      {
        "h": "Ethereum approval events",
        "p": [
          "For an ERC-20 token, look on Etherscan at the token contract's events filtered by your address for the Approval event. The event includes the owner, the spender and the amount. If the spender is the drainer contract, the later transferFrom call will appear as a token transfer from your address to the drainer or a fresh wallet."
        ],
        "table": {
          "head": [
            "Chain",
            "Approval evidence"
          ],
          "rows": [
            [
              "Ethereum ERC-20",
              "Approval event: owner, spender, value"
            ],
            [
              "Ethereum NFT",
              "Approval or ApprovalForAll event"
            ],
            [
              "Permit2",
              "Permit event with signature nonce and spender"
            ],
            [
              "Solana SPL",
              "Token account delegate and delegated amount"
            ],
            [
              "Solana Token-2022",
              "Delegate approval or permanent delegate settings"
            ]
          ]
        }
      },
      {
        "h": "Solana delegate approvals",
        "p": [
          "For NFTs, check the ApprovalForAll event on the NFT contract and the Approval event for a specific token ID. A widespread drainer asks the victim to sign setApprovalForAll for a collection and then moves every NFT in the wallet. On Solana, check the token account's delegate and delegated amount, or a Transaction instruction setting a delegate."
        ]
      },
      {
        "h": "What to record and revoke",
        "p": [
          "Record the approval transaction hash, the spender address, the token contract, the allowance and the later transfer hash. Revoke any remaining allowances from a clean wallet and never connect the compromised wallet to a site again. The approval is also useful evidence for the police because it shows the malicious contract the victim interacted with."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find which token approval a crypto drainer used?",
        "a": "Look at the compromised address's approval transactions and the token-transfer events after the drain. A drainer either uses an existing allowance to call transferFrom or gets the victim to sign an approval or permit. On Ethereum, check the Approval events on the token contract and the ApprovalForAll events on NFT contracts, then match the spender address to the drainer contract. On Solana, check the token account delegate approvals."
      },
      {
        "q": "Does revoking an approval get my stolen tokens back?",
        "a": "No. Revoking stops any further movement from the compromised wallet. Recovery depends on tracing the funds and freezing them at an exchange or issuer."
      },
      {
        "q": "What is a permit signature and why is there no approval transaction?",
        "a": "EIP-2612 and Permit2 let the owner sign an off-chain message that a contract uses to take the tokens. The signature is not a transaction, so the approval appears only when the spender uses it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-pumpfun-migration-transaction-slot-find.html",
        "t": "How do I find the exact slot and transaction where a pump.fun token migrated?",
        "d": "Walk the coin's bonding curve or the created PumpSwap pool back to its earliest signatures with getSignaturesForAddress, or read the…"
      },
      {
        "h": "/qa/crypto-eth-debug-trace-transaction-revert.html",
        "t": "How do I trace a failed Ethereum transaction to find where and why it reverted?",
        "d": "Call debug_traceTransaction with the transaction hash on a node that enables the debug namespace, using the callTracer for a call tree or…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-address-poisoning-match-lookalike",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I identify an address-poisoning lookalike wallet?",
    "shortQ": "Address poisoning sends tiny transfers from an address whose first and last characters match one you have used before. Compare the full address character by character, not just the preview, and check the transaction history of the lookalike. A receiving address whose history contains only small incoming and outgoing transfers to many wallets is likely a poisoning account. Never copy an address from your transaction history without verifying every character.",
    "title": "Address Poisoning: Identifying a Lookalike Wallet | AutoCat",
    "desc": "Address poisoning sends tiny transfers from an address whose first and last characters match one you have used before.",
    "keywords": "crypto forensic address poisoning match lookalike, security forensics, identify address poisoning",
    "lede": "The attacker does not break your key. They make you copy the wrong address from a history that looks familiar.",
    "short": [
      {
        "b": "Match the ends, not the middle.",
        "t": "Poisoners share the first and last characters of a real address."
      },
      {
        "b": "Check the full string.",
        "t": "Compare every character against your saved address."
      },
      {
        "b": "Look at its history.",
        "t": "Many tiny transfers to many wallets suggest poisoning."
      }
    ],
    "blocks": [
      {
        "h": "How the poisoning works",
        "p": [
          "An address-poisoning attacker generates a wallet address with the same short prefix and suffix as an address you have transacted with. They send a zero-value or dust transfer from that lookalike to your wallet, so it appears in your transaction history next to the real one. When you later copy an address from the history, you may copy the fake one."
        ],
        "table": {
          "head": [
            "Check",
            "What to do"
          ],
          "rows": [
            [
              "First and last characters",
              "Necessary but not sufficient"
            ],
            [
              "Full address",
              "Compare every character"
            ],
            [
              "Checksum",
              "Ethereum mixed-case address should be valid"
            ],
            [
              "Source",
              "Use your own saved address book or QR, not history"
            ],
            [
              "Address history",
              "Look for dust transfers to many wallets"
            ],
            [
              "After a mistake",
              "Do not send again; report the hash"
            ]
          ]
        }
      },
      {
        "h": "How to verify the real address",
        "p": [
          "Always copy from your own address book or scan the QR code you saved, and compare the first several and last several characters plus the checksum the wallet shows. On Ethereum an address has a mixed-case checksum; a wrong case can be a sign of tampering. On Solana, compare the full base58 string because there is no checksum."
        ]
      },
      {
        "h": "What to do if you sent funds to the fake one",
        "p": [
          "If you sent funds to the fake address, the attacker controls it. Many poisoners are automated and sweep the funds quickly. Do not send a second transfer to try to recover it. Report the transaction and the fake address to your wallet provider, the explorer and the police."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I identify an address-poisoning lookalike wallet?",
        "a": "Address poisoning sends tiny transfers from an address whose first and last characters match one you have used before. Compare the full address character by character, not just the preview, and check the transaction history of the lookalike. A receiving address whose history contains only small incoming and outgoing transfers to many wallets is likely a poisoning account. Never copy an address from your transaction history without verifying every character."
      },
      {
        "q": "Can I stop address poisoning from happening to me?",
        "a": "Use only saved addresses and never copy from transaction history. The dust transfer is harmless by itself; the risk is copying the wrong address later."
      },
      {
        "q": "Is the dust transfer in my history dangerous to my existing funds?",
        "a": "No. The tiny transfer does not give the attacker access. Its only purpose is to place the lookalike address where you might copy it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
        "d": "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value…"
      },
      {
        "h": "/qa/solana-wallet-saved-address-address-poisoning.html",
        "t": "How do I save an address in Phantom or Solflare so I don't fall for address poisoning?",
        "d": "Save the real address as a contact or address-book entry and always pick it from that list instead of copying from transaction history…"
      },
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-dusting-attack-paper-trail",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What is a dusting attack and how can I trace it?",
    "shortQ": "A dusting attack sends tiny amounts of crypto to many addresses to link them or to make a lookalike address appear in your history. It does not steal anything by itself. To trace it, look at the sender address's fan-out to many wallets, the timing of the transfers and whether the dust came just before a larger transaction. Do not move the dust to another wallet you care about, because that connects them.",
    "title": "Dusting Attacks and How to Trace Them | AutoCat",
    "desc": "A dusting attack sends tiny amounts of crypto to many addresses to link them or to make a lookalike address appear in your history.",
    "keywords": "crypto forensic dusting attack paper trail, security forensics, dusting attack trace",
    "lede": "Dust is a probe, not a theft. The attacker learns who is connected to whom when the wallet owner reacts.",
    "short": [
      {
        "b": "Tiny transfers to many wallets.",
        "t": "The dust marks wallets for later tracing or poisoning. Dust is a probe, not a theft."
      },
      {
        "b": "No direct loss.",
        "t": "Dust alone does not move or spend your funds."
      },
      {
        "b": "Don't consolidate it.",
        "t": "Spending the dust links your wallets together."
      }
    ],
    "blocks": [
      {
        "h": "Why attackers send dust",
        "p": [
          "Dusting sends a very small amount to a large list of addresses, often generated from previous transactions. On Bitcoin, the attacker may hope the wallet later spends the dust together with other UTXOs, which would let them cluster all those addresses. On Ethereum and Solana, the dust is often the first step of address poisoning or a way to insert an address into the victim's history."
        ],
        "table": {
          "head": [
            "Signal",
            "What it suggests"
          ],
          "rows": [
            [
              "One sender to many recipients",
              "Dusting campaign"
            ],
            [
              "Recipients' first and last characters match a target",
              "Address poisoning"
            ],
            [
              "Dust arrives before a large transaction",
              "Pre-attack probing"
            ],
            [
              "Dust is an NFT or a token",
              "Airdrop phishing or spam token"
            ],
            [
              "Dust sits unspent in a UTXO wallet",
              "Consolidating it would cluster the wallet"
            ]
          ]
        }
      },
      {
        "h": "How to trace the sender",
        "p": [
          "To trace it, open the dust transaction and look at the sender address and its other outgoing transfers. If one address spread tiny amounts to hundreds of wallets in a short window, it is a dusting campaign. Check if any of the recipients are known to you and whether a lookalike address was included. Record the timestamps because campaigns often run in bursts before an attack."
        ]
      },
      {
        "h": "What to do with the dust",
        "p": [
          "Leave the dust alone or send it to a burn or spam address with a note, never to another wallet of yours. Spending it in a transaction with your other coins links the wallets. Report the sender to the explorer label system and the wallet provider if there are many transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a dusting attack and how can I trace it?",
        "a": "A dusting attack sends tiny amounts of crypto to many addresses to link them or to make a lookalike address appear in your history. It does not steal anything by itself. To trace it, look at the sender address's fan-out to many wallets, the timing of the transfers and whether the dust came just before a larger transaction. Do not move the dust to another wallet you care about, because that connects them."
      },
      {
        "q": "Will moving the dust to another one of my wallets hurt?",
        "a": "Yes. Spending the dust alongside your other funds can let an analyst link your wallets. Send dust to a burn address or leave it alone."
      },
      {
        "q": "Can a dusting attack drain my wallet by itself?",
        "a": "No. A pure dust transfer does not take funds. If the dust token also asks you to connect or signs a transaction, that is a phishing attempt, not a simple dusting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-dusting-attack-unknown-token-wallet.html",
        "t": "What is a dusting attack, and is an unknown token in my wallet dangerous?",
        "d": "Unsolicited tokens or tiny amounts are sent to many wallets to track them or lure an interaction; the balance itself cannot take your funds"
      },
      {
        "h": "/qa/crypto-erc4626-vault-share-price-donation-attack.html",
        "t": "Why does an ERC-4626 vault share price jump after a donation, and how does the inflation attack work?",
        "d": "ERC-4626 vaults price shares as assets divided by supply, so if the vault values its assets by its token balance, an attacker can deposit…"
      },
      {
        "h": "/qa/crypto-chain-cosmos-ibc-denom-trace.html",
        "t": "How do I find the right IBC denom for a token on Cosmos, and what is a denom trace?",
        "d": "An IBC denom is the receiving chain's identifier for a token that arrived over IBC, formed as ibc/ plus the SHA-256 of the path like…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-tornado-cash-deposit-withdrawal-link",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Can a Tornado Cash deposit be linked to a withdrawal?",
    "shortQ": "Tornado Cash pools break the direct link between a deposit and a withdrawal by pooling equal denominations. Analysts still try to correlate timing, the gas price of the deposit and withdrawal, the relayer used and the later behaviour of the withdrawal wallet. Correlations are probabilistic. If the withdrawal wallet later moves funds to an exchange, that deposit can give a direct lead.",
    "title": "Can Tornado Cash Deposits Be Linked? | AutoCat",
    "desc": "Tornado Cash pools break the direct link between a deposit and a withdrawal by pooling equal denominations.",
    "keywords": "crypto forensic tornado cash deposit withdrawal link, security forensics, tornado cash deposit",
    "lede": "Tornado hides the connection in normal operation. The evidence that remains is statistical, plus whatever the withdrawal wallet does next.",
    "short": [
      {
        "b": "Direct link is broken.",
        "t": "Equal pools and zero-knowledge proofs separate deposit from withdrawal."
      },
      {
        "b": "Correlation is probabilistic.",
        "t": "Timing, gas and relayers can suggest a pair."
      },
      {
        "b": "Post-withdrawal behaviour matters.",
        "t": "An exchange deposit or a shared wallet can give a concrete lead."
      }
    ],
    "blocks": [
      {
        "h": "How Tornado Cash works",
        "p": [
          "Tornado Cash on Ethereum pools deposits of fixed amounts (for example 0.1 ETH, 1 ETH, 10 ETH or 100 ETH) and lets the user later withdraw to a new address using a zero-knowledge proof. The contract does not record a link between the deposit and withdrawal, which is the privacy feature."
        ],
        "table": {
          "head": [
            "Evidence",
            "Weight"
          ],
          "rows": [
            [
              "Same denomination and close timing",
              "Suggestion, not proof"
            ],
            [
              "Same gas price or relayer",
              "Supporting link"
            ],
            [
              "Address reuse between deposit and withdrawal",
              "Error that weakens privacy"
            ],
            [
              "Withdrawal goes to an exchange deposit",
              "Strong concrete lead"
            ],
            [
              "Claim of decryption by a paid service",
              "Almost certainly a scam"
            ]
          ]
        }
      },
      {
        "h": "Correlation techniques",
        "p": [
          "Analysts look at the deposit and withdrawal time, the gas price paid by both transactions, whether a relayer paid the withdrawal, the denomination and whether an address was reused by mistake. If a withdrawal shortly after the victim's deposit went to a wallet that then bridged to another chain or deposited to an exchange, that is a lead even though it is not proof."
        ]
      },
      {
        "h": "Practical advice for a victim",
        "p": [
          "For a victim, waiting for the withdrawal and then following the destination is often the only route. Report the deposit transaction to the police, the analytics vendor and the exchange where the withdrawal lands. Do not pay a recovery firm that claims it can decrypt the zero-knowledge proof."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a Tornado Cash deposit be linked to a withdrawal?",
        "a": "Tornado Cash pools break the direct link between a deposit and a withdrawal by pooling equal denominations. Analysts still try to correlate timing, the gas price of the deposit and withdrawal, the relayer used and the later behaviour of the withdrawal wallet. Correlations are probabilistic. If the withdrawal wallet later moves funds to an exchange, that deposit can give a direct lead."
      },
      {
        "q": "Can law enforcement see a Tornado Cash withdrawal?",
        "a": "They can see every deposit and withdrawal transaction on chain, but not the zero-knowledge link. They combine timing, gas and exchange or relay records."
      },
      {
        "q": "Does Tornado Cash still work after sanctions changes?",
        "a": "Its immutable contracts remain on Ethereum, and OFAC removed its listing in March 2025. Using it to hide criminal proceeds is still illegal and regulated exchanges may block funds linked to it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Why does Binance say network congestion and pause withdrawals?",
        "d": "Exchanges suspend a coin or network when the chain is busy, upgrading or short"
      },
      {
        "h": "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html",
        "t": "Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?",
        "d": "ACH deposits are reversible for several days, so Kraken holds the USD and withdrawal availability until the bank transfer clears —…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-p2p-bank-account-fraud-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I trace a P2P crypto scam to a bank account?",
    "shortQ": "In a P2P scam the victim sends Korean won from a bank account to the scammer's account and receives no crypto, or receives a fake transfer screenshot. The bank account is the key: the victim should ask their bank and the police to freeze the receiving account and report the account number, account holder name and transfer time. Also submit the scammer's wallet address and any chat messages to the police and the exchange.",
    "title": "Tracing a P2P Crypto Fraud to a Bank Account | AutoCat",
    "desc": "In a P2P scam the victim sends Korean won from a bank account to the scammer's account and receives no crypto, or receives a fake transfer screenshot.",
    "keywords": "crypto forensic p2p bank account fraud trace, security forensics, trace crypto scam",
    "lede": "When fiat leaves a bank account for a scammer, the bank record is the strongest lead, not the blockchain. Move fast before the account is emptied.",
    "short": [
      {
        "b": "The bank account is the lead.",
        "t": "Record the receiving account number, name and bank. When fiat leaves a bank account for a scammer, the bank record is the strongest lead, not the blockchain."
      },
      {
        "b": "Freeze quickly.",
        "t": "Ask your bank to report the scam and contact the receiving bank."
      },
      {
        "b": "The wallet is extra.",
        "t": "Give the scammer's crypto address to police and exchanges."
      }
    ],
    "blocks": [
      {
        "h": "What P2P scams look like",
        "p": [
          "A common P2P scam starts on a chat platform or a fake exchange page. The scammer offers to buy or sell USDT at a good rate, asks the victim to send won to a bank account and then claims the crypto was sent using a fake screenshot or a fake transaction hash. Sometimes the victim does receive crypto, but it comes from stolen funds and the account is later frozen."
        ],
        "table": {
          "head": [
            "Evidence",
            "Where to send it"
          ],
          "rows": [
            [
              "Bank transfer record",
              "Your bank's fraud team first"
            ],
            [
              "Recipient account number and holder",
              "Bank and police report"
            ],
            [
              "Chat and fake screenshot",
              "Police report as an exhibit"
            ],
            [
              "Scammer wallet address",
              "Police and exchange compliance"
            ],
            [
              "Transaction hash of received crypto",
              "Exchange and police"
            ]
          ]
        }
      },
      {
        "h": "What to send to your bank",
        "p": [
          "Contact your bank immediately and report the transfer as fraud. Give the recipient bank, account number, account holder name, the amount and time. The receiving bank can freeze the account if the money has not been withdrawn. Then file a police report with the screenshot of the chat, the fake transfer proof and the wallet addresses."
        ]
      },
      {
        "h": "What police and the exchange need",
        "p": [
          "If the victim sent crypto rather than won, the exchange or analytics team can trace the receiving wallet. If the victim received crypto from a third party and then sent won, the victim could be caught in a money-mule investigation, so keep every chat and transfer record."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace a P2P crypto scam to a bank account?",
        "a": "In a P2P scam the victim sends Korean won from a bank account to the scammer's account and receives no crypto, or receives a fake transfer screenshot. The bank account is the key: the victim should ask their bank and the police to freeze the receiving account and report the account number, account holder name and transfer time. Also submit the scammer's wallet address and any chat messages to the police and the exchange."
      },
      {
        "q": "Can my bank reverse a P2P transfer after I sent it?",
        "a": "The bank can try to recall or freeze the receiving account if notified quickly, but once the money is withdrawn recovery is hard. Speed is the main factor."
      },
      {
        "q": "What if I received USDT from the scammer and sent won?",
        "a": "That may be a money-mule pattern. Keep the chat, do not move the USDT and contact the police so you are treated as a witness rather than a suspect."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      },
      {
        "h": "/qa/crypto-coinone-kakao-bank-limit-krw.html",
        "t": "Why is there a KakaoBank KRW deposit or withdrawal limit on Coinone, and how do I lift it?",
        "d": "Coinone partners with KakaoBank for real-name KRW accounts, and a new or lightly verified account has a daily deposit and withdrawal cap…"
      },
      {
        "h": "/qa/crypto-exchops-ramp-network-bank-vs-card-limit.html",
        "t": "How do Ramp Network's limits and KYC work for a first purchase?",
        "d": "Ramp Network requires identity verification (KYC) for purchases, usually an ID document and selfie, and may take additional steps for…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-romance-scam-wallet-cluster",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I spot a pig-butchering wallet cluster?",
    "shortQ": "A pig-butchering cluster often uses many fresh wallets funded from one source, deposits into a fake trading platform contract and sweeps victim funds to a small group of collection wallets. Look for many wallets funded by the same address, deposits into the same smart contract and rapid sweeps to a few hubs. The pattern is a lead for investigators; only exchange and police records can tie it to a person.",
    "title": "Pig-Butchering Wallet Clusters: On-Chain Signs | AutoCat",
    "desc": "A pig-butchering cluster often uses many fresh wallets funded from one source, deposits into a fake trading platform contract and sweeps victim funds to a small group of collection wallets.",
    "keywords": "crypto forensic romance scam wallet cluster, security forensics, spot butchering wallet",
    "lede": "The scam's victims see a polished trading platform. On-chain, the platform is a collection contract fed by many fresh wallets and controlled by a small hub.",
    "short": [
      {
        "b": "Fresh wallets from one source.",
        "t": "Many victims' wallets are funded from one seed wallet. The scam's victims see a polished trading platform."
      },
      {
        "b": "Same deposit contract.",
        "t": "Victims deposit into a small set of collection addresses."
      },
      {
        "b": "Hub wallets sweep funds.",
        "t": "A few addresses collect and move the money onward."
      }
    ],
    "blocks": [
      {
        "h": "The typical on-chain pattern",
        "p": [
          "A pig-butchering operation typically gives each victim a personal contact and a trading or mining platform. The victim's first deposit is often a small amount that shows a fake profit; then larger deposits follow. On-chain, the victim's wallet sends funds to a deposit address that is reused by the operation or to a contract controlled by it."
        ],
        "table": {
          "head": [
            "Pattern",
            "Interpretation"
          ],
          "rows": [
            [
              "Many victim wallets paid from one funder",
              "Possible scam wallet cluster"
            ],
            [
              "Deposits into one contract with no withdrawal",
              "Collection platform"
            ],
            [
              "Sweep to a few hub wallets",
              "Treasury of the operation"
            ],
            [
              "Hub bridges or deposits to an exchange",
              "Cash-out point"
            ],
            [
              "Exchange hot wallet paying many small wallets",
              "Could be legitimate exchange operations"
            ]
          ]
        }
      },
      {
        "h": "What a victim can do with it",
        "p": [
          "The operation's collection wallets are often seeded from a single funding wallet and pay for the gas of many smaller wallets. When victims deposit, the funds are swept to a hub, then bridged or sent to exchanges or OTC desks. Analysts look for the common funder, the shared contract and the timing of sweeps."
        ]
      },
      {
        "h": "What the pattern does not prove",
        "p": [
          "A cluster is not personal identification. Many legitimate exchanges and payment processors also have many wallets funded from one source. The value of the cluster is that it gives the police and exchanges a set of addresses to check against their records."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I spot a pig-butchering wallet cluster?",
        "a": "A pig-butchering cluster often uses many fresh wallets funded from one source, deposits into a fake trading platform contract and sweeps victim funds to a small group of collection wallets. Look for many wallets funded by the same address, deposits into the same smart contract and rapid sweeps to a few hubs. The pattern is a lead for investigators; only exchange and police records can tie it to a person."
      },
      {
        "q": "Can I identify the scammer from a wallet cluster?",
        "a": "Not from the chain alone. The cluster links the scam's wallets, and the exchange or police can connect an account to a person."
      },
      {
        "q": "Should I send the cluster report to the exchange myself?",
        "a": "Yes, as part of a police report and exchange fraud complaint. The exchange needs the deposit address that received the victim's money."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "How do I spot a fake or tampered hardware wallet seed before the first withdrawal?",
        "d": "A genuine hardware wallet generates its seed on the device and never ships with a pre-written recovery phrase; a box with a scratch-off…"
      },
      {
        "h": "/qa/crypto-android-apk-fake-wallet-clone.html",
        "t": "Is an APK download or side-loaded wallet app safe, and how do I spot a fake wallet clone?",
        "d": "A wallet installed from a link, a chat or an APK file bypasses the app store's identity checks and can be a cloned build that shows your…"
      },
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "I clicked a search ad for MetaMask or Ledger and landed on a fake site — how do I spot it?",
        "d": "Search ads and sponsored links can point to lookalike wallet websites with domains like metamask-wallet or ledger-live-download; the real…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-rugpull-liquidity-removal-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I trace a rug pull's liquidity removal?",
    "shortQ": "Find the liquidity pool or bonding-curve address and look at who held the LP tokens or the pool authority. The removal transaction burns or transfers the LP tokens and sends the pool's SOL, ETH or tokens to a wallet. Follow that wallet's funding and where the proceeds went. Screenshot the removal transaction and the token's mint authority state before the project deletes its site.",
    "title": "Tracing a Rug Pull's Liquidity Removal | AutoCat",
    "desc": "Find the liquidity pool or bonding-curve address and look at who held the LP tokens or the pool authority.",
    "keywords": "crypto forensic rugpull liquidity removal trace, security forensics, trace pull liquidity",
    "lede": "A rug pull leaves a transaction. The pool's LP tokens, the authority that can withdraw and the wallet that receives the assets tell the story.",
    "short": [
      {
        "b": "Find who controlled the pool.",
        "t": "LP token holder or pool authority is the key. A rug pull leaves a transaction."
      },
      {
        "b": "Capture the removal transaction.",
        "t": "It shows the assets leaving to the withdrawal wallet."
      },
      {
        "b": "Follow the proceeds.",
        "t": "Trace the wallet to an exchange or bridge."
      }
    ],
    "blocks": [
      {
        "h": "Where the liquidity sits",
        "p": [
          "On a Solana AMM such as Raydium, liquidity is held in the pool's vault accounts and represented by LP tokens. If the LP tokens were held in one wallet and not burned, that wallet can remove the liquidity. On pump.fun and other bonding curves, the curve program holds the reserves and an authority may withdraw once the conditions are met."
        ],
        "table": {
          "head": [
            "Item",
            "Where to find it"
          ],
          "rows": [
            [
              "Token mint",
              "Token page or pool"
            ],
            [
              "Pool address",
              "DEX pool listing"
            ],
            [
              "LP token holder",
              "LP token holders page or pool account"
            ],
            [
              "Removal transaction",
              "Pool or LP wallet history"
            ],
            [
              "Withdrawer wallet",
              "Transaction's receiving address"
            ],
            [
              "Deployer wallet",
              "Token creation transaction"
            ]
          ]
        }
      },
      {
        "h": "Reading the removal transaction",
        "p": [
          "The removal transaction shows the LP tokens being burned or sent to the pool program and the vault sending the tokens and SOL to the withdrawer. Open the transaction, expand the inner instructions for Solana or the token transfers for EVM, and record the withdrawer address. Then check the withdrawer's transaction history to see where the assets went next."
        ]
      },
      {
        "h": "Preserving the evidence",
        "p": [
          "Capture the token mint address, the pool address, the LP token or authority, the removal transaction hash and the withdrawer wallet. Also save the project's website, social accounts and any deployer wallet links before they disappear. A community that preserves these records is much more useful to police and exchanges."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace a rug pull's liquidity removal?",
        "a": "Find the liquidity pool or bonding-curve address and look at who held the LP tokens or the pool authority. The removal transaction burns or transfers the LP tokens and sends the pool's SOL, ETH or tokens to a wallet. Follow that wallet's funding and where the proceeds went. Screenshot the removal transaction and the token's mint authority state before the project deletes its site."
      },
      {
        "q": "Can liquidity be locked and still be removed?",
        "a": "A genuine lock in a third-party locker prevents the owner from withdrawing before the unlock date. A 'burned' LP token is permanent. A fake lock that is only a promise is not a lock."
      },
      {
        "q": "What if the liquidity was removed by a smart contract exploit rather than the owner?",
        "a": "The transaction will show a contract call and an unexpected transfer. That is a hack rather than a rug pull, but the tracing method is the same."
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
    "slug": "crypto-forensic-honeypot-token-deployer-wallet",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I find the deployer of a honeypot token?",
    "shortQ": "Open the token's creation transaction on the explorer to see the deployer address, then compare it with the mint authority, the freeze authority and the token account owner on Solana or the contract owner and creator on EVM. A honeypot usually has an active authority or a hidden transfer restriction set at deployment. Check whether the deployer funded other tokens or received the proceeds from victims.",
    "title": "Finding a Honeypot Token's Deployer Wallet | AutoCat",
    "desc": "Open the token's creation transaction on the explorer to see the deployer address, then compare it with the mint authority, the freeze authority and the token account owner on Solana or the contract…",
    "keywords": "crypto forensic honeypot token deployer wallet, security forensics, find deployer honeypot",
    "lede": "Every token has a birth certificate: the creation transaction. The wallet that signed it is the deployer, and its other tokens tell you whether this is a serial scam.",
    "short": [
      {
        "b": "Creation transaction names the deployer.",
        "t": "The signer who paid for the token's deployment. Every token has a birth certificate: the creation transaction."
      },
      {
        "b": "Authorities show control.",
        "t": "Mint, freeze or owner rights reveal who can block sells."
      },
      {
        "b": "Check the deployer's history.",
        "t": "Other tokens and funding link the operator."
      }
    ],
    "blocks": [
      {
        "h": "Reading the creation transaction",
        "p": [
          "On Solana, open the token's mint address and find the transaction that created the mint. The fee payer and signer are usually the deployer. Check the mint authority, freeze authority and whether the token has any Token-2022 extensions such as a transfer hook, a transfer fee or a permanent delegate. On EVM, the contract creation transaction shows the deployer address and the contract's owner and creator functions."
        ],
        "table": {
          "head": [
            "Clue",
            "What it reveals"
          ],
          "rows": [
            [
              "Creation transaction",
              "Deployer wallet"
            ],
            [
              "Mint authority",
              "Who can mint more supply"
            ],
            [
              "Freeze authority",
              "Who can freeze token accounts"
            ],
            [
              "Token-2022 extensions",
              "Transfer fee, hook or permanent delegate rules"
            ],
            [
              "Contract owner",
              "Who can change tax or blacklist settings"
            ],
            [
              "Deployer history",
              "Other tokens and revenue wallets"
            ]
          ]
        }
      },
      {
        "h": "The authorities and restrictions",
        "p": [
          "A honeypot typically lets you buy but blocks or taxes sells through a blacklist, a high sell tax or a transfer restriction. Read the token's code or use a simulator to sell a small amount. The authority that can change the tax or blacklist is the control lever, so its holder is the party that can release or block the trap."
        ]
      },
      {
        "h": "Linking the deployer to other scams",
        "p": [
          "Look at the deployer's other transactions. If the wallet created dozens of tokens and received funds from wallets that bought and got stuck, you have a serial pattern. Record the deployer, the authorities, the restricted wallets and any revenue wallet. Report to the explorer, the DEX and the police."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find the deployer of a honeypot token?",
        "a": "Open the token's creation transaction on the explorer to see the deployer address, then compare it with the mint authority, the freeze authority and the token account owner on Solana or the contract owner and creator on EVM. A honeypot usually has an active authority or a hidden transfer restriction set at deployment. Check whether the deployer funded other tokens or received the proceeds from victims."
      },
      {
        "q": "Does a revoked mint authority mean a token is safe?",
        "a": "No. A honeypot can block sells through a freeze authority, a transfer hook or contract logic even with the mint authority renounced."
      },
      {
        "q": "How can I test for a honeypot safely?",
        "a": "Simulate a small sell or use a honeypot checker, but be aware that some tokens behave differently for small and large sells. Never invest more than you can lose in a new token."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-deployer-dev-wallet-team-wallet-difference.html",
        "t": "What is the difference between the deployer, the dev wallet and a team wallet on Solana?",
        "d": "On Solana the deployer is the wallet that signed the token's creation transaction, the dev wallet is the creator wallet that holds the…"
      },
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      },
      {
        "h": "/qa/solana-insider-wallet-holder-list-trace.html",
        "t": "What is an insider wallet on Solana, and how do I trace one in a token's holder list?",
        "d": "An insider wallet is one controlled by the people behind the token — the deployer, team or their associates — holding tokens bought…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-private-key-compromise-fund-movement",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "After a private key compromise, how do I trace the first transfer out?",
    "shortQ": "The first unauthorized transaction from the compromised address is the anchor. Identify the exact time it was signed, the destination address, the asset and the fee payer. Compare it with your own activity log to find the last legitimate transaction and the likely moment the key leaked. Then move any remaining funds to a clean wallet and follow the destination address through its next hops.",
    "title": "Tracing the First Transfer After a Key Compromise | AutoCat",
    "desc": "The first unauthorized transaction from the compromised address is the anchor. Identify the exact time it was signed, the destination address, the asset and the fee payer.",
    "keywords": "crypto forensic private key compromise fund movement, security forensics, private compromise trace",
    "lede": "The first outbound transfer after a key leak often happens within seconds. The last legitimate transaction and the first unauthorized one mark the window.",
    "short": [
      {
        "b": "Find the last good transaction.",
        "t": "That is the point before the key was used by someone else. The first outbound transfer after a key leak often happens within seconds."
      },
      {
        "b": "Read the first unauthorized transfer.",
        "t": "Record its signer, destination and fee."
      },
      {
        "b": "Follow the destination.",
        "t": "Check where the thief moved the funds next."
      }
    ],
    "blocks": [
      {
        "h": "Locating the compromise window",
        "p": [
          "Sort the address history by time. The last transaction you recognize is the last legitimate one. The first transaction you did not sign is the unauthorized transfer. The gap between them is the window in which the key leaked or the access was gained, unless the attacker waited before using it."
        ],
        "table": {
          "head": [
            "Event",
            "Use in the case"
          ],
          "rows": [
            [
              "Last legitimate transaction",
              "Start of the compromise window"
            ],
            [
              "First unauthorized transfer",
              "The anchor transaction"
            ],
            [
              "Signer or from address",
              "Shows which key was used"
            ],
            [
              "Destination address",
              "First thief wallet"
            ],
            [
              "Fee payer",
              "Can reveal the script's funding"
            ],
            [
              "Next hop",
              "Where the funds went"
            ]
          ]
        }
      },
      {
        "h": "Reading the first unauthorized transaction",
        "p": [
          "Open the unauthorized transaction and record the hash, the block or slot, the signer or from address, the destination and the asset. If the key was imported into a wallet or a bot, the attacker may have used a script that swept the funds in one transaction. Note the fee payer, because it can be an address controlled by the attacker."
        ]
      },
      {
        "h": "After the trace: securing what is left",
        "p": [
          "Move any remaining assets to a clean wallet that was created on a different device with a new seed phrase. Do not use the compromised browser profile. Then give the hash and destination to the police, the exchange and the analytics team. If the funds sit at a centralised venue, a fast freeze request is the best chance."
        ]
      }
    ],
    "faq": [
      {
        "q": "After a private key compromise, how do I trace the first transfer out?",
        "a": "The first unauthorized transaction from the compromised address is the anchor. Identify the exact time it was signed, the destination address, the asset and the fee payer. Compare it with your own activity log to find the last legitimate transaction and the likely moment the key leaked. Then move any remaining funds to a clean wallet and follow the destination address through its next hops."
      },
      {
        "q": "What if the attacker made several small transfers instead of one?",
        "a": "Treat the first one as the anchor and list all of them in time order. Small transfers can be a test before a full sweep."
      },
      {
        "q": "Should I keep using the same address to receive funds?",
        "a": "No. Once a private key is compromised, the address is not safe even if it currently shows a zero balance. Use a new wallet with a new seed."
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
    "slug": "crypto-forensic-sim-swap-phone-theft-crypto-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How is a SIM-swap crypto theft traced through the exchange?",
    "shortQ": "In a SIM-swap theft the attacker takes over the victim's phone number, resets the exchange password or 2FA and withdraws crypto to an address the attacker controls. The exchange's records are the main evidence: login IPs, password reset times, withdrawal addresses and the 2FA change log. The victim should ask the carrier for the SIM-swap record and file a police report so the exchange can release the account data and freeze the receiving address.",
    "title": "Tracing a SIM-Swap Crypto Theft | AutoCat",
    "desc": "In a SIM-swap theft the attacker takes over the victim's phone number, resets the exchange password or 2FA and withdraws crypto to an address the attacker controls.",
    "keywords": "crypto forensic sim swap phone theft crypto trace, security forensics, swap crypto theft",
    "lede": "When the phone number is hijacked, the crypto moves through your exchange account. The trail is in the exchange's logs, not on the blockchain alone.",
    "short": [
      {
        "b": "Carrier record shows the swap.",
        "t": "When the number was ported and to which carrier. When the phone number is hijacked, the crypto moves through your exchange account."
      },
      {
        "b": "Exchange logs show the takeover.",
        "t": "New device, password reset and 2FA change times."
      },
      {
        "b": "Withdrawal address is the target.",
        "t": "Trace where the stolen coins were sent from the exchange."
      }
    ],
    "blocks": [
      {
        "h": "What the attacker does",
        "p": [
          "A SIM-swap attacker persuades or bribes a mobile carrier employee to port the victim's number to a new SIM. With the number they can receive SMS codes, reset the exchange password or register a new authenticator and withdraw the balance to a wallet they control."
        ],
        "table": {
          "head": [
            "Record",
            "Source"
          ],
          "rows": [
            [
              "SIM port date and receiving carrier",
              "Mobile carrier"
            ],
            [
              "New device login IP",
              "Exchange security log"
            ],
            [
              "Password and 2FA reset",
              "Exchange account log"
            ],
            [
              "Withdrawal hash and address",
              "Exchange transaction history"
            ],
            [
              "Destination hops",
              "Block explorer"
            ]
          ]
        }
      },
      {
        "h": "What records to request",
        "p": [
          "Ask the carrier for a written record of the port, including the date, time and the receiving carrier. File a police report and give it to the exchange so it can release the login IP logs, password-reset records and the withdrawal transaction. The exchange may also freeze the receiving address if the funds are still there."
        ]
      },
      {
        "h": "How to trace the withdrawal",
        "p": [
          "From the exchange withdrawal record, take the destination hash and address and follow it on the blockchain. It may have moved to another exchange or a swap. Record the times in UTC and match them with the exchange log. The exchange's records are the strongest evidence because they connect the attacker's IP and device to the victim's account."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a SIM-swap crypto theft traced through the exchange?",
        "a": "In a SIM-swap theft the attacker takes over the victim's phone number, resets the exchange password or 2FA and withdraws crypto to an address the attacker controls. The exchange's records are the main evidence: login IPs, password reset times, withdrawal addresses and the 2FA change log. The victim should ask the carrier for the SIM-swap record and file a police report so the exchange can release the account data and freeze the receiving address."
      },
      {
        "q": "Is SMS 2FA the reason SIM swaps work?",
        "a": "Yes. SMS codes depend on the phone number, which the attacker can take over. Use an app-based authenticator or a hardware security key instead."
      },
      {
        "q": "Can the carrier refund my stolen crypto?",
        "a": "No. The carrier may have liability for the port, but the crypto recovery runs through the exchange, the police and the blockchain trace."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-trade-to-coin-swap.html",
        "t": "Is a coin-to-coin swap taxed in Korea?",
        "d": "Yes, once the virtual asset tax starts, exchanging one virtual asset for another is treated as a transfer and is taxable. The gain is…"
      },
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "What does OKX 51001 instrument ID does not exist mean?",
        "d": "OKX 51001 means the instId you sent is not a valid instrument on the endpoint or instrument type you called. OKX IDs are uppercase with…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-otc-cash-out-mule-wallet",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do investigators follow stolen funds to an OTC cash-out?",
    "shortQ": "After the theft the funds often move to a broker or OTC desk that trades crypto for fiat with bank transfer or cash. Investigators look for a large balance consolidated in one wallet, a transfer to a known OTC wallet or a pattern of multiple smaller deposits to one account. The fiat payout is the weak point: the bank account behind the cash-out can be frozen or traced by police.",
    "title": "Following Stolen Funds to OTC Cash-Out Wallets | AutoCat",
    "desc": "After the theft the funds often move to a broker or OTC desk that trades crypto for fiat with bank transfer or cash.",
    "keywords": "crypto forensic otc cash out mule wallet, security forensics, investigators follow stolen",
    "lede": "Criminals need a way to turn coins into spendable money. That cash-out point, the OTC desk or the bank account, is where investigators focus.",
    "short": [
      {
        "b": "Consolidation is a clue.",
        "t": "Funds gather in one wallet before being sold. Criminals need a way to turn coins into spendable money."
      },
      {
        "b": "OTC wallets have patterns.",
        "t": "Large transfers to a broker and fiat payouts."
      },
      {
        "b": "The bank account is the target.",
        "t": "Police can freeze the fiat account behind the cash-out."
      }
    ],
    "blocks": [
      {
        "h": "What a cash-out looks like on-chain",
        "p": [
          "Stolen funds are often spread across intermediate wallets to avoid matching amounts, then gathered into a smaller number of consolidation wallets. From there the operator transfers a larger amount to an OTC desk, a high-volume exchange deposit or a payment processor. On-chain analysts look for the consolidation point and the counterparty wallet."
        ],
        "table": {
          "head": [
            "Stage",
            "On-chain clue"
          ],
          "rows": [
            [
              "Splitting",
              "Many small wallets"
            ],
            [
              "Consolidation",
              "Funds gather into a few wallets"
            ],
            [
              "OTC transfer",
              "Large amount to a labelled desk or exchange"
            ],
            [
              "Fiat payout",
              "Bank account behind the desk"
            ],
            [
              "Layering",
              "Bridge or cross-chain move before the cash-out"
            ]
          ]
        }
      },
      {
        "h": "The fiat leg",
        "p": [
          "The cash-out has a fiat leg: an OTC desk or a P2P trader pays out to a bank account. That account is the part police can identify with a court order. The blockchain record tells them which dates and amounts to look for; the bank tells them who holds the account."
        ]
      },
      {
        "h": "How a victim's report helps",
        "p": [
          "A victim's report should include the consolidation wallets, the transactions into them and the exchanges or OTC desks involved. If the victim learns the name of an OTC business from a public label, the police can send a preservation request. Do not contact the OTC desk yourself with accusations."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do investigators follow stolen funds to an OTC cash-out?",
        "a": "After the theft the funds often move to a broker or OTC desk that trades crypto for fiat with bank transfer or cash. Investigators look for a large balance consolidated in one wallet, a transfer to a known OTC wallet or a pattern of multiple smaller deposits to one account. The fiat payout is the weak point: the bank account behind the cash-out can be frozen or traced by police."
      },
      {
        "q": "Can I follow the fiat money after an OTC cash-out?",
        "a": "Not from the blockchain. The police can request the OTC firm's bank and transaction records with legal process."
      },
      {
        "q": "What if the OTC desk is outside my country?",
        "a": "The local police can use an MLAT or an international police channel. The practical first step is still a preservation request to the desk and an exchange complaint."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-copy-trade-follow-wallet-realtime.html",
        "t": "How do I follow or copy-trade a Solana wallet in real time?",
        "d": "Add the wallet address to a copy-trading feature in a bot or tracker, or watch its transactions with an explorer, a tracker or a…"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      },
      {
        "h": "/qa/solana-token-approve-delegate-revoke.html",
        "t": "How do I approve or revoke a delegate on an SPL token account?",
        "d": "An SPL token approval names a delegate and an amount that the delegate can transfer from your token account — spl-token approve sets it…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-garantex-no-kyc-exchange-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I trace funds sent to a no-KYC exchange?",
    "shortQ": "A no-KYC exchange does not ask for identity, so the deposit address alone will not give you a name. You can still record the deposit and the withdrawal transactions if the exchange's wallets are labelled or the deposit address is traceable. Investigators look for the exchange's hot wallet consolidations, any KYC it does require above a threshold and the next chain hop. Cooperation from such exchanges is limited, so the next hop matters more.",
    "title": "Tracing Stolen Funds Into a No-KYC Exchange | AutoCat",
    "desc": "A no-KYC exchange does not ask for identity, so the deposit address alone will not give you a name.",
    "keywords": "crypto forensic garantex no kyc exchange trace, security forensics, trace funds sent",
    "lede": "No-KYC platforms are the hardest place to stop a trace. What they cannot hide is where they send the funds when the user withdraws.",
    "short": [
      {
        "b": "No identity at deposit.",
        "t": "The exchange does not know the customer, so the account lead is weak."
      },
      {
        "b": "Watch the withdrawal.",
        "t": "The next hop is often where the trace resumes."
      },
      {
        "b": "Labels help.",
        "t": "Analytics vendors track known exchange wallet clusters."
      }
    ],
    "blocks": [
      {
        "h": "Why no-KYC exchanges are difficult",
        "p": [
          "A no-KYC exchange lets a user swap crypto for another coin or network without identity verification. The deposit address is often a shared or rotating wallet, and the platform may have no customer records to provide to police. If the operator is offshore and uncooperative, a formal request may go nowhere."
        ],
        "table": {
          "head": [
            "No-KYC issue",
            "Effect on the trace"
          ],
          "rows": [
            [
              "Shared deposit address",
              "Can't isolate one user's deposit"
            ],
            [
              "No KYC",
              "No account record to request"
            ],
            [
              "Offshore operator",
              "Legal request may be ignored"
            ],
            [
              "Withdrawal to another chain",
              "Trace can resume there"
            ],
            [
              "Platform hot wallet labelled",
              "Analyst can follow the consolidation"
            ]
          ]
        }
      },
      {
        "h": "What can still be traced",
        "p": [
          "The funds do not disappear. The platform eventually gathers deposits into hot wallets and sends withdrawals to customers. If the attacker withdraws to another chain or a KYC exchange, the trace resumes there. Analytics vendors label exchange wallets and may show the withdrawal side if the platform's wallet structure is known."
        ]
      },
      {
        "h": "How to report it",
        "p": [
          "For a report, record the deposit hash, the no-KYC exchange name, the deposit address and the amount. Ask the analytics vendor whether the exchange wallet is labelled and what deposits and withdrawals appear nearby. Do not expect the operator to freeze or cooperate unless a regulator forces it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace funds sent to a no-KYC exchange?",
        "a": "A no-KYC exchange does not ask for identity, so the deposit address alone will not give you a name. You can still record the deposit and the withdrawal transactions if the exchange's wallets are labelled or the deposit address is traceable. Investigators look for the exchange's hot wallet consolidations, any KYC it does require above a threshold and the next chain hop. Cooperation from such exchanges is limited, so the next hop matters more."
      },
      {
        "q": "Is it illegal to use a no-KYC exchange?",
        "a": "It depends on the jurisdiction and the user's obligations. Many regulated exchanges treat deposits from such platforms as high risk and may freeze or close an account."
      },
      {
        "q": "Can the police get records from a no-KYC exchange?",
        "a": "Sometimes, if the operator has a legal entity in a cooperative jurisdiction. Otherwise the investigation focuses on the next hop and the fiat payout."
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
    "slug": "crypto-forensic-bitcoin-utxo-coinjoin-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I trace Bitcoin UTXOs through a CoinJoin?",
    "shortQ": "A CoinJoin combines inputs from several users into one transaction and produces equal outputs, so a specific UTXO can no longer be followed one-to-one. Analysts trace the inputs and outputs separately, look for equal-value outputs, reuse of addresses on one side and timing patterns. Funds from a CoinJoin are not untraceable, but the link becomes probabilistic and the next hop to an exchange or a merchant is the useful lead.",
    "title": "Tracing Bitcoin UTXOs Through CoinJoin | AutoCat",
    "desc": "A CoinJoin combines inputs from several users into one transaction and produces equal outputs, so a specific UTXO can no longer be followed one-to-one.",
    "keywords": "crypto forensic bitcoin utxo coinjoin trace, security forensics, trace bitcoin utxos",
    "lede": "CoinJoin removes the direct path. What remains is a group of equal outputs and whatever the coins do next.",
    "short": [
      {
        "b": "UTXOs lose a direct link.",
        "t": "Equal outputs mix several users' coins in one transaction. CoinJoin removes the direct path."
      },
      {
        "b": "Inputs and outputs can be studied.",
        "t": "Amounts, timing and address reuse still leave clues."
      },
      {
        "b": "The next hop matters.",
        "t": "A deposit to an exchange or a merchant gives a concrete lead."
      }
    ],
    "blocks": [
      {
        "h": "What CoinJoin does to a UTXO",
        "p": [
          "Bitcoin uses unspent transaction outputs. A CoinJoin transaction takes inputs from multiple participants and creates outputs of the same amount for each, so an observer cannot tell which input paid which output. The original UTXO is consumed and replaced by equal outputs that belong to the participants."
        ],
        "table": {
          "head": [
            "UTXO concept",
            "Meaning"
          ],
          "rows": [
            [
              "Input",
              "An earlier UTXO being spent"
            ],
            [
              "Output",
              "A new UTXO created by the transaction"
            ],
            [
              "Outpoint",
              "Transaction ID plus output index"
            ],
            [
              "CoinJoin output",
              "An equal-value mixed output"
            ],
            [
              "Next hop",
              "Where the mixed UTXO is spent next"
            ]
          ]
        }
      },
      {
        "h": "Techniques that remain useful",
        "p": [
          "Analysts examine the input side for common ownership, the equal outputs, the mining fee, the timing of the spend and whether any participant reused an address. If a participant later combines a mixed output with an unmixed one, that breaks some of the privacy. Services that also use mixers may leave traces at the withdrawal or deposit boundaries."
        ]
      },
      {
        "h": "Why a Post-Mix wallet matters",
        "p": [
          "If a mixed UTXO later goes to an exchange, the exchange sees the deposit address and asks the depositor about the source. That is often where a CoinJoin chain is reconstructed. The victim's report should include the original UTXO outpoint and the last known address before the coin join."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace Bitcoin UTXOs through a CoinJoin?",
        "a": "A CoinJoin combines inputs from several users into one transaction and produces equal outputs, so a specific UTXO can no longer be followed one-to-one. Analysts trace the inputs and outputs separately, look for equal-value outputs, reuse of addresses on one side and timing patterns. Funds from a CoinJoin are not untraceable, but the link becomes probabilistic and the next hop to an exchange or a merchant is the useful lead."
      },
      {
        "q": "Are CoinJoin transactions illegal everywhere?",
        "a": "Use and provision are treated differently by country. Regulated exchanges often flag coinjoin-linked deposits as high risk even where it is legal."
      },
      {
        "q": "Can a CoinJoin output be matched by amount?",
        "a": "Equal outputs are designed to look alike. If the victim's amount was unique and the join did not equalise it, the analyst may still match by amount, so fixed-denomination mixing is stronger."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
        "d": "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change…"
      },
      {
        "h": "/qa/crypto-btc-utxo-consolidation-fee.html",
        "t": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
        "d": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small…"
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?",
        "d": "Bitcoin fees are set by the mempool and sized in sat/vB by the transaction's inputs and outputs; Exodus's fastest preset follows current…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-bitcoin-address-reuse-clue",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Why does Bitcoin address reuse help investigators?",
    "shortQ": "When a Bitcoin wallet reuses the same address for several payments, the address's entire history is visible together, and any input spent with that output can link coins to the same owner. Address reuse weakens privacy and gives an analyst a hub to connect payments, exchanges and counterparties. Modern wallets make a new change address every time, so reuse is often a sign of manual transfers or a careless operator.",
    "title": "Why Bitcoin Address Reuse Helps Investigations | AutoCat",
    "desc": "When a Bitcoin wallet reuses the same address for several payments, the address's entire history is visible together, and any input spent with that output can link coins to the same owner.",
    "keywords": "crypto forensic bitcoin address reuse clue, security forensics, bitcoin address reuse",
    "lede": "Bitcoin is public. If an address is used again, every payment that ever touched it appears in one place.",
    "short": [
      {
        "b": "Reuse collects history.",
        "t": "Several payments to one address reveal a relationship. Bitcoin is public."
      },
      {
        "b": "Spending links inputs.",
        "t": "Coins spent together are presumed to share an owner."
      },
      {
        "b": "Careless operators reuse.",
        "t": "Manual withdrawals and exchange mistakes leave hubs of evidence."
      }
    ],
    "blocks": [
      {
        "h": "What address reuse reveals",
        "p": [
          "A Bitcoin address is not a wallet, but if the same address receives multiple payments, an observer can see every payer, the timing and, once one payment is attributed to a person, the others may be too. That is why HD wallets generate a new receiving address for each payment."
        ],
        "table": {
          "head": [
            "Observation",
            "Value to an investigator"
          ],
          "rows": [
            [
              "Same address receives several payments",
              "Links payers and timeframe"
            ],
            [
              "Inputs spent together",
              "Common ownership presumption"
            ],
            [
              "Change address reused",
              "Links multiple transactions"
            ],
            [
              "Reused address at an exchange",
              "One account record covers several deposits"
            ]
          ]
        }
      },
      {
        "h": "How common-input builds on it",
        "p": [
          "When an address's UTXO is later spent together with other UTXOs in the same transaction, the common-input heuristic groups all of them as the same owner. Address reuse amplifies this because the reused address becomes a hub in the transaction graph."
        ]
      },
      {
        "h": "Why the rule still matters in tracing",
        "p": [
          "In a theft case, check whether the attacker reused a deposit address for multiple victims or mixed their funds with a personal withdrawal. A reused address can tie together several incidents and give the police one exchange record to request rather than many."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Bitcoin address reuse help investigators?",
        "a": "When a Bitcoin wallet reuses the same address for several payments, the address's entire history is visible together, and any input spent with that output can link coins to the same owner. Address reuse weakens privacy and gives an analyst a hub to connect payments, exchanges and counterparties. Modern wallets make a new change address every time, so reuse is often a sign of manual transfers or a careless operator."
      },
      {
        "q": "Does address reuse mean someone knows who I am?",
        "a": "Not by itself. It means all the activity on that address is visible together. If one payment is linked to a person, the other activity may be linked too."
      },
      {
        "q": "Should I always use a new Bitcoin address?",
        "a": "Yes. A fresh address per payment is standard in modern wallets and reduces the links an observer can make."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
        "d": "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as…"
      },
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
        "d": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script…"
      },
      {
        "h": "/qa/crypto-nodeops-bitcoin-core-tor-onion-node.html",
        "t": "How does a Bitcoin node run over Tor and advertise an onion address?",
        "d": "Run Tor locally, point Bitcoin Core at it with proxy settings such as -proxy=127.0.0.1:9050 and -listenonion=1 with Tor control access…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-ethereum-token-transfer-logs",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I read ERC-20 transfer logs for stolen tokens?",
    "shortQ": "Open the token contract on Etherscan and use the Events or Logs tab, filtering by the Transfer event and the victim or thief address. Each Transfer log includes the sender, the recipient and the amount in raw units. The transaction that executed it may be a contract call, so the log is often the only place the token movement appears. Convert the raw amount with the token's decimals before adding it to the report.",
    "title": "Reading ERC-20 Transfer Logs for Stolen Tokens | AutoCat",
    "desc": "Open the token contract on Etherscan and use the Events or Logs tab, filtering by the Transfer event and the victim or thief address.",
    "keywords": "crypto forensic ethereum token transfer logs, security forensics, read transfer logs",
    "lede": "An ERC-20 transfer is an event in a contract log, not a change to the ETH balance. Investigators read the log, not the top-line transaction value.",
    "short": [
      {
        "b": "Transfer event is the record.",
        "t": "Sender, recipient and raw amount sit in the log. An ERC-20 transfer is an event in a contract log, not a change to the ETH balance."
      },
      {
        "b": "The caller may be a contract.",
        "t": "The token movement can happen inside a contract call."
      },
      {
        "b": "Convert with decimals.",
        "t": "Raw units need the token's decimals to get the human amount."
      }
    ],
    "blocks": [
      {
        "h": "Where the Transfer event sits",
        "p": [
          "The ERC-20 standard defines a Transfer event with indexed sender and recipient fields and a non-indexed amount. The token contract emits this event whenever tokens move. On Etherscan the Events tab shows these logs under the token contract, and the transaction detail page lists the token transfers executed in that transaction."
        ],
        "table": {
          "head": [
            "Log field",
            "Meaning"
          ],
          "rows": [
            [
              "address",
              "Token contract that emitted the event"
            ],
            [
              "topic0",
              "Event signature hash for Transfer"
            ],
            [
              "topic1",
              "From address (indexed)"
            ],
            [
              "topic2",
              "To address (indexed)"
            ],
            [
              "data",
              "Raw amount of tokens"
            ],
            [
              "transactionHash",
              "Transaction that triggered the event"
            ]
          ]
        }
      },
      {
        "h": "How to filter the logs",
        "p": [
          "Use the address filter to show only logs involving the victim or the thief. Read the sender and recipient addresses, the amount and the transaction hash. Some contracts emit their own transfer events or move tokens through a proxy; the actual balance change is still an ERC-20 Transfer on the underlying token contract."
        ]
      },
      {
        "h": "Recording the evidence",
        "p": [
          "In the report, list the token contract address, the token symbol and decimals, the raw amount and the converted amount. A raw amount of 1000000 with six decimals is one USDC, not a million tokens. Getting the decimals wrong makes a report look unreliable."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read ERC-20 transfer logs for stolen tokens?",
        "a": "Open the token contract on Etherscan and use the Events or Logs tab, filtering by the Transfer event and the victim or thief address. Each Transfer log includes the sender, the recipient and the amount in raw units. The transaction that executed it may be a contract call, so the log is often the only place the token movement appears. Convert the raw amount with the token's decimals before adding it to the report."
      },
      {
        "q": "Is it enough to look at the transaction value in ETH?",
        "a": "No. A token transfer has zero ETH value in the transaction field. You have to read the token Transfer log or the token-transfer list."
      },
      {
        "q": "What if the token is a fee-on-transfer token?",
        "a": "The Transfer event shows the amount actually received by the recipient, which may be less than the amount sent. Use the log amount for the destination and note the fee."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-swap-simulation-failed-read-logs.html",
        "t": "How do I find out why a Solana swap failed from its simulation logs?",
        "d": "Call simulateTransaction with the signed or unsigned transaction and read value.logs and value.err — the logs name the failing program…"
      },
      {
        "h": "/qa/crypto-evmdev-erc20-transfer-amount-exceeds-balance.html",
        "t": "Why does an ERC-20 transfer revert with 'transfer amount exceeds balance'?",
        "d": "The token's transfer logic checked balanceOf(from) and found it smaller than the amount, so it reverted with 'ERC20: transfer amount…"
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      }
    ]
  },
  {
    "slug": "crypto-forensic-erc20-approval-logs-blockchain",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I find every approval granted to a drainer contract?",
    "shortQ": "On Etherscan filter the Approval event on each token contract by your address as the owner and by the suspect contract as the spender. An ERC-20 Approval log names the owner, the spender and the amount. For NFTs, check Approval and ApprovalForAll events. If the approval was a permit signature, the event may be the only record, so collect both the token contracts and the drainer address for the police report and for revocation.",
    "title": "Finding ERC-20 Approvals to a Drainer Contract | AutoCat",
    "desc": "On Etherscan filter the Approval event on each token contract by your address as the owner and by the suspect contract as the spender.",
    "keywords": "crypto forensic erc20 approval logs blockchain, security forensics, find every approval",
    "lede": "Every allowance starts with an approval log. Reading those logs shows the full list of tokens the drainer was allowed to touch, even if it moved only some of them.",
    "short": [
      {
        "b": "Approval logs list the permissions.",
        "t": "Owner, spender and amount are recorded per token. Every allowance starts with an approval log."
      },
      {
        "b": "Check every token you held.",
        "t": "A drainer may take one token and leave other approvals idle."
      },
      {
        "b": "Permits also emit events.",
        "t": "A signed permit shows up when the spender uses it."
      }
    ],
    "blocks": [
      {
        "h": "The Approval event fields",
        "p": [
          "The ERC-20 Approval event records the owner, the spender and the approved amount. Use a block explorer's event filter or an approval checker such as Revoke.cash to list every active allowance for your address. Cross-check the spender addresses against the drainer contract and any address linked to the theft."
        ],
        "table": {
          "head": [
            "Event",
            "Fields to record"
          ],
          "rows": [
            [
              "Approval",
              "Owner, spender, amount"
            ],
            [
              "ApprovalForAll",
              "Owner, operator, approved flag"
            ],
            [
              "Permit",
              "Owner, spender, value, nonce, deadline"
            ],
            [
              "Permit2 Permit",
              "Depositor, witness, nonce, signature hash"
            ],
            [
              "Revocation",
              "Approval with amount reset to zero"
            ]
          ]
        }
      },
      {
        "h": "Finding every token at risk",
        "p": [
          "A drainer may hold approvals on tokens it did not take because their value was low or liquidity was thin. Those allowances are still a risk if the token later becomes valuable. For NFTs look for setApprovalForAll events, which grant control over every token in a collection."
        ]
      },
      {
        "h": "What to do after mapping the approvals",
        "p": [
          "Record the token contract, the spender, the allowance and the approval transaction. Revoke every remaining allowance from a clean wallet or with the approval checker. Do not connect the compromised wallet to any site again. Give the list of spender contracts to the police so they can request the contract's deployment and hosting records."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find every approval granted to a drainer contract?",
        "a": "On Etherscan filter the Approval event on each token contract by your address as the owner and by the suspect contract as the spender. An ERC-20 Approval log names the owner, the spender and the amount. For NFTs, check Approval and ApprovalForAll events. If the approval was a permit signature, the event may be the only record, so collect both the token contracts and the drainer address for the police report and for revocation."
      },
      {
        "q": "Does an allowance expire by itself?",
        "a": "Only if the token or signature includes a deadline. A standard ERC-20 approval has no expiry, so an unlimited approval stays until it is revoked or the token contract is upgraded."
      },
      {
        "q": "Should I revoke approvals from the compromised wallet or a new one?",
        "a": "Revoke from a clean wallet or an approval checker that does not require the compromised key to sign to a malicious contract. The compromised wallet is no longer trusted for anything."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-forensic-phishing-site-registrar-whois",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I find who registered a phishing crypto website?",
    "shortQ": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide the name. Check the domain on a threat-intelligence or certificate-transparency service and report the site to its registrar, host and browser providers. The registrar's abuse channel and the hosting provider can take the site down even if the registrant is hidden. WHOIS alone rarely gives a name.",
    "title": "Phishing Site WHOIS and Registrar Lookup | AutoCat",
    "desc": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide the name.",
    "keywords": "crypto forensic phishing site registrar whois, security forensics, find registered phishing",
    "lede": "A phishing domain is a piece of evidence like any other. Its creation date, host and registrar tell you where to send a takedown and may hint at the operator.",
    "short": [
      {
        "b": "WHOIS and RDAP are the starting point.",
        "t": "Creation date, registrar, nameservers and possibly registrant data."
      },
      {
        "b": "Privacy hides the owner.",
        "t": "Most registrants use a redaction service."
      },
      {
        "b": "Registrar and host can take it down.",
        "t": "Bad-arrow reports are the fastest route."
      }
    ],
    "blocks": [
      {
        "h": "What a WHOIS/RDAP lookup shows",
        "p": [
          "WHOIS or its modern RDAP successor shows the registrar, creation and expiry dates, nameservers, registration country and, if not redacted, the registrant. Many privacy services redact the registrant but still show the registrar and the abuse contact."
        ],
        "table": {
          "head": [
            "Lookup",
            "What it may show"
          ],
          "rows": [
            [
              "WHOIS/RDAP",
              "Registrar, creation date, nameservers, abuse contact"
            ],
            [
              "Certificate transparency",
              "Issue date and related domains"
            ],
            [
              "DNS and passive DNS",
              "Hosting IP and historical servers"
            ],
            [
              "Hosting abuse",
              "Provider that can take the page down"
            ],
            [
              "Brand report",
              "The impersonated exchange's fraud team"
            ]
          ]
        }
      },
      {
        "h": "How to identify the hosting and infrastructure",
        "p": [
          "Use certificate-transparency search to see when the certificate was issued and whether the same certificate or hosting IP serves other lookalike domains. Passive DNS and threat-intel tools can show where the domain has hosted. A site created days before the phishing campaign is a common pattern."
        ]
      },
      {
        "h": "Where to report the site for takedown",
        "p": [
          "Report the URL to the registrar's abuse email, the hosting provider's abuse channel and the browser safe-browsing programmes. Cloudflare has a dedicated abuse report form if it fronts the domain. Also report to the exchange or wallet brand being impersonated. The site's takedown does not recover the funds, but it limits further victims."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find who registered a phishing crypto website?",
        "a": "Look up the domain in a WHOIS or RDAP tool to see the creation date, registrar and registrant details, though privacy services often hide the name. Check the domain on a threat-intelligence or certificate-transparency service and report the site to its registrar, host and browser providers. The registrar's abuse channel and the hosting provider can take the site down even if the registrant is hidden. WHOIS alone rarely gives a name."
      },
      {
        "q": "Can I get the phishing site owner's real name from WHOIS?",
        "a": "Usually not. Privacy redaction is common, and the registrar will give the name to law enforcement under legal process, not to a private victim."
      },
      {
        "q": "Does reporting the site help my case?",
        "a": "It stops more victims and creates a record of the campaign. It does not recover funds, so do it alongside the police report and the exchange freeze request."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      },
      {
        "h": "/qa/crypto-scam-fake-kyc-deposit-unlock.html",
        "t": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
        "d": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-forensic-active-drainer-c2-infrastructure",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What infrastructure clues point to a crypto drainer operator?",
    "shortQ": "Drainer kits use shared patterns: a landing page hosted on a bulletproof provider, a JavaScript bundle with a known kit signature, a command-and-control domain that receives wallet data, and drainer contracts approved by victims. Analysts compare the contract bytecode, the wallet that deployed it, the domain history and the withdrawal wallets. Similar contracts and shared servers can link many victims to one operation.",
    "title": "Drainer Infrastructure Clues and Attribution | AutoCat",
    "desc": "Drainer kits use shared patterns: a landing page hosted on a bulletproof provider, a JavaScript bundle with a known kit signature, a command-and-control domain that receives wallet data, and drainer…",
    "keywords": "crypto forensic active drainer c2 infrastructure, security forensics, infrastructure clues point",
    "lede": "The attacker's website and contracts leave fingerprints. The same kit and the same deployment process can connect one phishing site to hundreds of victims.",
    "short": [
      {
        "b": "Contract fingerprints.",
        "t": "Bytecode and deployment wallet link campaigns. The attacker's website and contracts leave fingerprints."
      },
      {
        "b": "Web infrastructure.",
        "t": "Hosting, domains and certificates repeat across sites."
      },
      {
        "b": "Cash-out wallets.",
        "t": "The same collection wallet appears across victims."
      }
    ],
    "blocks": [
      {
        "h": "The on-chain fingerprints",
        "p": [
          "A drainer kit is a JavaScript bundle that connects to a wallet and asks the victim to sign approvals or permits. The kit's contract is often deployed once and reused, so multiple victims' transactions point to the same contract or to a small set of approval target addresses. The deployment wallet and its funding source may link several kits to one operator."
        ],
        "table": {
          "head": [
            "IOC",
            "Where to find it"
          ],
          "rows": [
            [
              "Drainer contract address",
              "Approval spender in the victim's history"
            ],
            [
              "Deployment transaction",
              "Contract creation on the explorer"
            ],
            [
              "Deployment wallet funder",
              "First inbound transfers of the operator wallet"
            ],
            [
              "Phishing domain",
              "Victim's browser history or wallet log"
            ],
            [
              "Shared collection wallet",
              "Withdrawal destination across victims"
            ]
          ]
        }
      },
      {
        "h": "The web side",
        "p": [
          "On the web side, phishing domains often share hosting providers, nameserver pairs, certificate issuers or template code. Phishing pages that are clones of a brand may use the same image and text assets. Threat-intelligence platforms track these infrastructure overlaps and cluster sites."
        ]
      },
      {
        "h": "Limits of attribution",
        "p": [
          "Attribution has limits. A shared kit or host does not prove one person runs every site, because kits are sold and reused. The contracts and withdrawal wallets are stronger evidence. A report should state what is directly observed and what is inferred from shared infrastructure."
        ]
      }
    ],
    "faq": [
      {
        "q": "What infrastructure clues point to a crypto drainer operator?",
        "a": "Drainer kits use shared patterns: a landing page hosted on a bulletproof provider, a JavaScript bundle with a known kit signature, a command-and-control domain that receives wallet data, and drainer contracts approved by victims. Analysts compare the contract bytecode, the wallet that deployed it, the domain history and the withdrawal wallets. Similar contracts and shared servers can link many victims to one operation."
      },
      {
        "q": "Can a drainer kit's contract be identified by bytecode?",
        "a": "Yes. Analysts compare creation code and function selectors to known kits. That can identify the kit family even when the operator is unknown."
      },
      {
        "q": "Is a hosting IP enough to name the operator?",
        "a": "No. Hosting is rented and commonly shared. It can link campaigns, but naming a person needs legal records and corroborating evidence."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      },
      {
        "h": "/qa/crypto-gemini-active-trader-withdrawal-hold.html",
        "t": "Why is my Gemini withdrawal on hold, including on ActiveTrader, and how long does it last?",
        "d": "Gemini holds crypto withdrawals for several account-level reasons — a new device, a pending ACH deposit (4–5 business days), a debit card…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-seized-domain-cloudflare-abuse",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I report a crypto phishing site to Cloudflare or its host?",
    "shortQ": "Use the registrar's abuse email, the hosting provider's abuse form and Cloudflare's abuse report page if the domain is behind Cloudflare. Include the exact URL, a screenshot, the wallet address or contract the site drains and a note that it impersonates a wallet or exchange. Also submit the URL to Google Safe Browsing and the wallet provider. A takedown stops the current page but the attacker may relaunch under another domain.",
    "title": "Reporting a Crypto Phishing Site to Hosts and Cloudflare | AutoCat",
    "desc": "Use the registrar's abuse email, the hosting provider's abuse form and Cloudflare's abuse report page if the domain is behind Cloudflare.",
    "keywords": "crypto forensic seized domain cloudflare abuse, security forensics, report crypto phishing",
    "lede": "Cloudflare can forward an abuse complaint to the host even when it hides the origin. A precise report with the drainer address gets faster action than a generic complaint.",
    "short": [
      {
        "b": "Report to the host.",
        "t": "The hosting provider can suspend the phishing page. Cloudflare can forward an abuse complaint to the host even when it hides the origin."
      },
      {
        "b": "Cloudflare forwards complaints.",
        "t": "Use its abuse form with the URL and evidence."
      },
      {
        "b": "Warn the browsers.",
        "t": "Safe Browsing and wallet providers can block the site."
      }
    ],
    "blocks": [
      {
        "h": "Who to report the site to",
        "p": [
          "Start with the domain registrar's abuse contact and the hosting provider shown in the site's DNS or WHOIS. If the domain is behind Cloudflare, its abuse form handles reports of phishing and malware and forwards them to the actual host. If the site is a social-media post or an ad, report it to the platform's phishing channel."
        ],
        "table": {
          "head": [
            "Recipient",
            "Channel"
          ],
          "rows": [
            [
              "Registrar",
              "Abuse email or web form"
            ],
            [
              "Hosting provider",
              "Abuse form with URL and logs"
            ],
            [
              "Cloudflare",
              "Abuse report form for phishing sites"
            ],
            [
              "Google Safe Browsing",
              "Report a phishing page"
            ],
            [
              "Wallet or exchange brand",
              "Fraud and security team"
            ]
          ]
        }
      },
      {
        "h": "What to include in the report",
        "p": [
          "Include the full URL, the date and time you saw it, a screenshot of the page and the transaction or approval that led to the loss. Name the wallet or exchange it imitates. If you know the drainer contract or the wallet that received the funds, add those addresses so the provider can tie the report to a real theft."
        ]
      },
      {
        "h": "What happens after a takedown",
        "p": [
          "A takedown usually happens within hours to days. It does not recover funds, and the operator often clones the page on a new domain. Keep watching for lookalike domains, and report the new ones. For your own case, the takedown record can support the police report."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I report a crypto phishing site to Cloudflare or its host?",
        "a": "Use the registrar's abuse email, the hosting provider's abuse form and Cloudflare's abuse report page if the domain is behind Cloudflare. Include the exact URL, a screenshot, the wallet address or contract the site drains and a note that it impersonates a wallet or exchange. Also submit the URL to Google Safe Browsing and the wallet provider. A takedown stops the current page but the attacker may relaunch under another domain."
      },
      {
        "q": "Can Cloudflare take down a phishing site directly?",
        "a": "Cloudflare often forwards the complaint to the hosting provider and can withdraw its service for repeated abuse. The host or registrar usually makes the takedown decision."
      },
      {
        "q": "What if the site is on a free hosting service?",
        "a": "Free hosts have abuse forms and often act quickly. Include the page URL and a screenshot because the attacker may delete or change the page."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      },
      {
        "h": "/qa/crypto-sec-punycode-homoglyph-domain-lookalike.html",
        "t": "How can I spot a fake crypto site with a lookalike or punycode domain?",
        "d": "Lookalike phishing sites copy a wallet or exchange brand with a domain that reads the same at a glance: swapped letters (rn for m, 0 for…"
      },
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "I clicked a search ad for MetaMask or Ledger and landed on a fake site — how do I spot it?",
        "d": "Search ads and sponsored links can point to lookalike wallet websites with domains like metamask-wallet or ledger-live-download; the real…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-fbi-ic3-report-crypto",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I file a crypto crime report with the FBI's IC3?",
    "shortQ": "Go to ic3.gov and file a complaint with the Internet Crime Complaint Center. Give the dates, the wallet addresses, the transaction hashes, the amount lost, the phishing URL or platform and the suspect's contact details. Attach files or add a link to your evidence and keep the complaint number. IC3 feeds the complaint to the FBI and other agencies, but it does not itself freeze funds or guarantee recovery, so also contact the exchange and police.",
    "title": "Filing a Crypto Crime Report with FBI IC3 | AutoCat",
    "desc": "gov and file a complaint with the Internet Crime Complaint Center. Give the dates, the wallet addresses, the transaction hashes, the amount lost, the phishing URL or platform and the suspect's…",
    "keywords": "crypto forensic fbi ic3 report crypto, security forensics, file crypto crime",
    "lede": "IC3 is the US intake point for internet crime. It is a complaint and intelligence system, not a recovery service, so pair it with an exchange freeze request and a local police report.",
    "short": [
      {
        "b": "File at ic3.gov.",
        "t": "Give exact dates, hashes, addresses and amounts. IC3 is the US intake point for internet crime."
      },
      {
        "b": "Attach the evidence.",
        "t": "Screenshots, tracing table and the suspect's messages."
      },
      {
        "b": "Get the complaint number.",
        "t": "Use it in follow-up with the exchange and police."
      }
    ],
    "blocks": [
      {
        "h": "What IC3 asks for",
        "p": [
          "The IC3 complaint form asks for the victim's details, the nature of the crime, the dates, the financial loss and the suspect's information. For crypto add the wallet addresses, the transaction hashes, the chain, the token or coin, the amount and the platform or website involved. If you have a police report number or a case reference, include it."
        ],
        "table": {
          "head": [
            "IC3 field",
            "What to enter"
          ],
          "rows": [
            [
              "Crime type",
              "Online or internet crime, cryptocurrency"
            ],
            [
              "Dates",
              "Incident date and time in UTC"
            ],
            [
              "Loss",
              "Amount in token and fiat equivalent"
            ],
            [
              "Payment method",
              "Crypto chain and wallet addresses"
            ],
            [
              "Suspect details",
              "Site URL, usernames and phone numbers"
            ],
            [
              "Evidence",
              "Uploaded files or a link to the report"
            ]
          ]
        }
      },
      {
        "h": "What IC3 does with the report",
        "p": [
          "IC3 collects the report into a database that the FBI and partner agencies use to spot patterns and open cases. It also can refer to the relevant field office. It does not seize funds and cannot order an exchange to freeze an account; that requires law enforcement action."
        ]
      },
      {
        "h": "What to do alongside the report",
        "p": [
          "File the IC3 report the same day as your other notices. Send the complaint number to the exchange compliance team and to your local police. If the loss happened in Korea or the EU, file the local police report too, because the international request starts from the local authority."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I file a crypto crime report with the FBI's IC3?",
        "a": "Go to ic3.gov and file a complaint with the Internet Crime Complaint Center. Give the dates, the wallet addresses, the transaction hashes, the amount lost, the phishing URL or platform and the suspect's contact details. Attach files or add a link to your evidence and keep the complaint number. IC3 feeds the complaint to the FBI and other agencies, but it does not itself freeze funds or guarantee recovery, so also contact the exchange and police."
      },
      {
        "q": "Does an IC3 complaint mean the FBI will investigate?",
        "a": "No. IC3 is an intake and intelligence system. A complaint may feed an investigation, but most cases are not individually investigated."
      },
      {
        "q": "Should I file with IC3 if I am not in the US?",
        "a": "Yes if the fraud has a US link or the platform is US-based. Also file with your own country's police, since recovery requests to US exchanges usually come through law enforcement."
      }
    ],
    "links": [
      {
        "h": "/qa/node-readfile-vs-createreadstream.html",
        "t": "Why does fs.readFileSync run out of memory on a large file?",
        "d": "readFile takes the whole file, a stream does not"
      },
      {
        "h": "/qa/windows-0x80070002-file-not-found.html",
        "t": "How do I fix Windows error 0x80070002 (The system cannot find the file specified)?",
        "d": "0x80070002: the system cannot find the file specified"
      },
      {
        "h": "/qa/the-file-is-too-large-for-the-destination-file-system.html",
        "t": "How do I fix 'The file is too large for the destination file system'?",
        "d": "The file is too large for the destination file system: FAT32's 4 GB limit"
      }
    ]
  },
  {
    "slug": "crypto-forensic-korea-police-cyber-report-crypto",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I report crypto theft in Korea?",
    "shortQ": "In Korea, report the theft to the police through 112 or the local cyber investigation unit and file a written report with the transaction records. You can also use the nationwide cybercrime reporting system ECRM and contact the financial authorities on 1332 for consumer disputes. Bring wallet addresses, hashes, exchange records and a Korean summary. Ask for the case number and include it in your requests to the exchange and the bank.",
    "title": "Reporting Crypto Theft in Korea: Police and FIU | AutoCat",
    "desc": "In Korea, report the theft to the police through 112 or the local cyber investigation unit and file a written report with the transaction records.",
    "keywords": "crypto forensic korea police cyber report crypto, security forensics, report crypto theft",
    "lede": "Korean police and financial authorities have separate lanes. The police complaint starts the criminal case; the exchange and bank freeze requests need the report number.",
    "short": [
      {
        "b": "Police report first.",
        "t": "Call 112 or visit the cyber unit with the evidence. Korean police and financial authorities have separate lanes."
      },
      {
        "b": "ECRM online report.",
        "t": "A written complaint with attachments creates a case record."
      },
      {
        "b": "Exchange and bank notice.",
        "t": "Give the case number to compliance and fraud teams."
      }
    ],
    "blocks": [
      {
        "h": "Where to report",
        "p": [
          "Call 112 for the emergency report or visit the cyber investigation team at the local police station. You can also file a complaint through ECRM, the police cybercrime reporting system. Explain whether the loss came from a hacked wallet, a phishing site, a fake investment platform or a P2P bank transfer, because that changes the investigating unit."
        ],
        "table": {
          "head": [
            "Situation",
            "Where to report"
          ],
          "rows": [
            [
              "Wallet hack or phishing",
              "Police cyber unit and ECRM"
            ],
            [
              "Bank transfer to a scammer",
              "112, your bank fraud team and police"
            ],
            [
              "Korean exchange account takeover",
              "Exchange security team plus police report"
            ],
            [
              "Fake investment platform",
              "Police and the Financial Supervisory Service 1332"
            ],
            [
              "Cyber threat or malware",
              "KISA 118"
            ]
          ]
        }
      },
      {
        "h": "What documents to bring",
        "p": [
          "Bring printed copies of the wallet addresses, transaction hashes, explorer screenshots, exchange statements and chat messages. A simple Korean timeline helps the officer. If the money left through a Korean bank, include the transfer receipt and ask the bank fraud team to freeze the receiving account."
        ]
      },
      {
        "h": "What happens next",
        "p": [
          "The financial authorities' 1332 line can help with consumer disputes against a Korean financial company, and the KISA 118 line handles cyber threat reports. Exchange freeze requests should quote the police case number. Korean exchanges usually require the case number before they will preserve or share customer records."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I report crypto theft in Korea?",
        "a": "In Korea, report the theft to the police through 112 or the local cyber investigation unit and file a written report with the transaction records. You can also use the nationwide cybercrime reporting system ECRM and contact the financial authorities on 1332 for consumer disputes. Bring wallet addresses, hashes, exchange records and a Korean summary. Ask for the case number and include it in your requests to the exchange and the bank."
      },
      {
        "q": "Do I need a lawyer to file a police report in Korea?",
        "a": "No. You can file the complaint yourself. A lawyer can help later with civil claims or with translating and following up on the case."
      },
      {
        "q": "Will the Korean exchange freeze funds on my report alone?",
        "a": "The exchange needs a police request or case number for another customer's account. A report number and a clear hash make the request much easier for the compliance team to act on."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
      },
      {
        "h": "/qa/crypto-staking-lido-oracle-quorum-reporting.html",
        "t": "How does Lido's oracle quorum report validator balances to the stETH contract?",
        "d": "Lido uses a committee of nine independent oracles that each report the consensus-layer balances of Lido's validators, execution-layer…"
      },
      {
        "h": "/qa/crypto-scam-police-prosecutor-safety-account.html",
        "t": "Someone claiming to be police or a prosecutor says my account is linked to a crime and I must move my crypto to a 'safe account' — is it real?",
        "d": "No: police, prosecutors, courts and financial regulators never ask you to transfer your money or crypto to a 'safe account' or…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-chainalysis-react-submission",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What information do analytics vendors need from a theft victim?",
    "shortQ": "Analytics vendors and their victim portals need the incident date, the victim's wallet addresses, the transaction hashes of the theft, the assets and amounts, the destination addresses and a police report or case number. Include a short timeline and any phishing URL or drainer contract. If the request is submitted by a law firm or investigator, they will add their engagement details and ask for a formal report.",
    "title": "Analytics Vendor Victim Submission: What to Send | AutoCat",
    "desc": "Analytics vendors and their victim portals need the incident date, the victim's wallet addresses, the transaction hashes of the theft, the assets and amounts, the destination addresses and a police…",
    "keywords": "crypto forensic chainalysis react submission, security forensics, information analytics vendors",
    "lede": "A vendor cannot investigate a story. It needs hashes, addresses and a date, and it will usually want a police report before sharing labels or writing a report.",
    "short": [
      {
        "b": "Hashes and addresses.",
        "t": "The theft transaction, destination wallets and chain. A vendor cannot investigate a story."
      },
      {
        "b": "Date and assets.",
        "t": "Amounts and token contracts in the incident window."
      },
      {
        "b": "Official reference.",
        "t": "A police report or counsel's engagement makes the request stronger."
      }
    ],
    "blocks": [
      {
        "h": "What vendors ask for",
        "p": [
          "Vendors such as Chainalysis, TRM Labs and Elliptic receive victim reports through their web portals or through law enforcement and exchanges. The first form asks for the date and time, the victim's address, the transaction hash of the loss, the assets and the amount, the attacker's addresses and the platform involved."
        ],
        "table": {
          "head": [
            "Submission item",
            "Example"
          ],
          "rows": [
            [
              "Incident time",
              "UTC date and time of the first unauthorized transfer"
            ],
            [
              "Victim wallet",
              "Public address, never the seed"
            ],
            [
              "Theft hash",
              "Transaction ID of the loss"
            ],
            [
              "Attacker addresses",
              "First destination and collection wallets"
            ],
            [
              "Asset",
              "Token contract or native coin and amount"
            ],
            [
              "Reference",
              "Police report or counsel engagement"
            ]
          ]
        }
      },
      {
        "h": "How the submission works",
        "p": [
          "Attach the police report or the case number if you have one. A vendor will not identify a private individual from its data, but it can tell whether the attacker addresses are attributed to a known cluster, whether they have interacted with exchanges or mixers and whether another victim has reported the same cluster."
        ]
      },
      {
        "h": "What the vendor can return",
        "p": [
          "The output is usually a risk profile, a mapping of hops or a report for law enforcement. It is not a recovery guarantee. If you engage a private investigator or law firm, they can request a formal tracing report and a declaration that a court may accept."
        ]
      }
    ],
    "faq": [
      {
        "q": "What information do analytics vendors need from a theft victim?",
        "a": "Analytics vendors and their victim portals need the incident date, the victim's wallet addresses, the transaction hashes of the theft, the assets and amounts, the destination addresses and a police report or case number. Include a short timeline and any phishing URL or drainer contract. If the request is submitted by a law firm or investigator, they will add their engagement details and ask for a formal report."
      },
      {
        "q": "Will a vendor help a victim for free?",
        "a": "Some offer victim intake and will flag addresses for law enforcement, but a full report is usually paid or commissioned by law enforcement or a lawyer."
      },
      {
        "q": "Can the vendor freeze my funds?",
        "a": "No. Vendors provide data. Freezes happen at exchanges, stablecoin issuers or through court and police orders."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wallet-adapter-react-connect-phantom.html",
        "t": "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
        "d": "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter…"
      },
      {
        "h": "/qa/crypto-airdrop-why-need-native-gas-to-claim.html",
        "t": "Why does an airdrop claim fail when I have no gas?",
        "d": "A claim is an on-chain transaction: the claim contract must be called and the token transfer recorded, which costs gas on that chain in…"
      },
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-preservation-letter-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I ask an exchange to preserve records before a lawsuit?",
    "shortQ": "A preservation letter is a written request asking an exchange to keep account, IP and transaction records that may be relevant to a claim, before the records are deleted under normal retention. It should identify the account or deposit address, the transaction hashes, the relevant dates and the potential parties, and ask the exchange not to destroy the data. A lawyer usually sends it, and a court order or subpoena may be needed to obtain the records.",
    "title": "Preservation Letter to a Crypto Exchange | AutoCat",
    "desc": "A preservation letter is a written request asking an exchange to keep account, IP and transaction records that may be relevant to a claim, before the records are deleted under normal retention.",
    "keywords": "crypto forensic preservation letter exchange, security forensics, exchange preserve records",
    "lede": "Records get deleted on a schedule. A preservation letter freezes the data in place while the legal process moves forward.",
    "short": [
      {
        "b": "Ask before suing.",
        "t": "Tell the exchange which records relate to a dispute. Records get deleted on a schedule."
      },
      {
        "b": "Identify the data.",
        "t": "Deposit address, hashes, dates and account identifiers."
      },
      {
        "b": "Legal process follows.",
        "t": "A subpoena or court order gets the records released."
      }
    ],
    "blocks": [
      {
        "h": "What a preservation letter contains",
        "p": [
          "A preservation letter is not a court order, but it puts the recipient on notice that a dispute exists and that data must not be destroyed. For a crypto exchange, the letter should identify the deposit address or account, the transactions and dates at issue, the victim and the potential claim, and the records to preserve: account openings, KYC, IP logs, order and withdrawal history, and support chats."
        ],
        "table": {
          "head": [
            "Letter element",
            "Content"
          ],
          "rows": [
            [
              "Recipient",
              "Exchange legal or compliance department"
            ],
            [
              "Data",
              "Account, IP, KYC, orders, withdrawals, support chats"
            ],
            [
              "Identifiers",
              "Deposit address and transaction hashes"
            ],
            [
              "Dates",
              "Incident and relevant period"
            ],
            [
              "Claim",
              "Potential legal action and parties"
            ],
            [
              "Delivery",
              "Email and courier with proof of receipt"
            ]
          ]
        }
      },
      {
        "h": "Why it matters",
        "p": [
          "The letter should be sent through the exchange's legal department or law-enforcement portal, not a generic support ticket. If the exchange has a retention period for IP logs or session records, the letter should arrive before it expires. Keep proof of delivery."
        ]
      },
      {
        "h": "What to follow with",
        "p": [
          "Preservation alone does not give you the records. A subpoena in a lawsuit, a court order or a police request is needed to obtain them. In many jurisdictions a civil subpoena to a foreign exchange must go through a formal treaty channel, so the lawyer should plan for the timeline."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I ask an exchange to preserve records before a lawsuit?",
        "a": "A preservation letter is a written request asking an exchange to keep account, IP and transaction records that may be relevant to a claim, before the records are deleted under normal retention. It should identify the account or deposit address, the transaction hashes, the relevant dates and the potential parties, and ask the exchange not to destroy the data. A lawyer usually sends it, and a court order or subpoena may be needed to obtain the records."
      },
      {
        "q": "Is a preservation letter legally binding?",
        "a": "It is not a court order but it creates a duty to retain evidence once the recipient has notice. Courts can sanction a party that destroys evidence after receiving one."
      },
      {
        "q": "Can I send a preservation letter myself?",
        "a": "You can, but a letter from a lawyer is taken more seriously and can include a draft subpoena or legal basis. Keep a copy of everything you send."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/solana-stable-swap-pool-curve-saber.html",
        "t": "How does a stable swap pool on Solana keep a dollar pair close to $1?",
        "d": "A stable swap pool uses an amplified curve that behaves like a 1:1 balance when two stablecoins are near equal — so trades between USDC…"
      },
      {
        "h": "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        "t": "Why did USDC depeg from the dollar in March 2023?",
        "d": "On 10–11 March 2023 Silicon Valley Bank was closed by US regulators, and Circle disclosed that about $3.3 billion of USDC's reserves —…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-testimony-expert-witness-crypto",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "When is a blockchain forensic expert needed in court?",
    "shortQ": "A blockchain expert is useful when a court or an opposing party disputes how an address is linked to a person, whether a transaction caused a loss or whether a wallet belongs to a cluster. The expert explains the tracing, the heuristics and their limits and can produce a report with reproducible hashes. Many cases settle on exchange records and the victim's own evidence without an expert; complex cross-chain or mixer cases usually need one.",
    "title": "Blockchain Forensic Expert Witness in Crypto Cases | AutoCat",
    "desc": "A blockchain expert is useful when a court or an opposing party disputes how an address is linked to a person, whether a transaction caused a loss or whether a wallet belongs to a cluster.",
    "keywords": "crypto forensic testimony expert witness crypto, security forensics, blockchain forensic expert",
    "lede": "The blockchain record is public but reading it takes method and explanation. An expert turns hashes and hops into evidence a judge can follow.",
    "short": [
      {
        "b": "Explains the method.",
        "t": "Shows how addresses, amounts and hops were traced. The blockchain record is public but reading it takes method and explanation."
      },
      {
        "b": "Tests the link.",
        "t": "Explains clustering and its error rate honestly."
      },
      {
        "b": "Reproducible evidence.",
        "t": "A report another expert can check."
      }
    ],
    "blocks": [
      {
        "h": "When to instruct an expert",
        "p": [
          "You need an expert when the case turns on attribution: which wallet is the defendant's, whether the funds from the victim landed in an account, or what a smart contract did. A court may also need help with technical terms such as an approval, a bridge, a flash loan or a mixer."
        ],
        "table": {
          "head": [
            "Issue in dispute",
            "Expert can help with"
          ],
          "rows": [
            [
              "Who owns a wallet",
              "Clustering and funding analysis"
            ],
            [
              "Did funds reach an exchange",
              "Hop analysis and deposit trace"
            ],
            [
              "What a contract did",
              "Bytecode and transaction trace"
            ],
            [
              "Was it a hack or a rug",
              "Removal transaction and authority check"
            ],
            [
              "Did the victim sign",
              "Signature and approval analysis"
            ]
          ]
        }
      },
      {
        "h": "What the expert report includes",
        "p": [
          "An expert report sets out the expert's qualifications, the data and tools used, the steps taken and the conclusions with a confidence level. It should keep the on-chain facts separate from the interpretation. The other side can challenge the clustering or the vendor score, so the report should disclose those assumptions."
        ]
      },
      {
        "h": "How to choose one",
        "p": [
          "Choose someone who has testified before, can explain the process without jargon and will not overclaim. Check their prior court experience and whether they have published on the relevant chain. Ask for a budget and timeline before instructing them."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is a blockchain forensic expert needed in court?",
        "a": "A blockchain expert is useful when a court or an opposing party disputes how an address is linked to a person, whether a transaction caused a loss or whether a wallet belongs to a cluster. The expert explains the tracing, the heuristics and their limits and can produce a report with reproducible hashes. Many cases settle on exchange records and the victim's own evidence without an expert; complex cross-chain or mixer cases usually need one."
      },
      {
        "q": "Can a court rely on a Chainalysis or TRM report alone?",
        "a": "It can accept the report with the right foundation, but the other side may challenge the method and the data. An independent expert can help explain it."
      },
      {
        "q": "How much does an expert cost?",
        "a": "Rates vary but a written report and possible testimony is a significant cost. Use an expert when the dispute justifies it and start with a short scoping call."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-ata-already-exists-init-if-needed.html",
        "t": "Why does creating a token account fail with “account already in use”, and what does init_if_needed do?",
        "d": "An associated token account has one fixed address, so a second create collides with the first"
      },
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
        "d": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures…"
      },
      {
        "h": "/qa/crypto-soldev-anchor-init-if-needed-reinit-attack.html",
        "t": "Is init_if_needed safe against reinitialization?",
        "d": "Anchor warns that init_if_needed can expose a reinitialization risk because it skips initialization when an account already exists, which…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-coin-mixing-legal-risks-victim",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Can a scam victim use a mixer to recover funds?",
    "shortQ": "No. A victim cannot use a mixer to recover funds, and doing so can be a crime or an obstruction risk. Mixing stolen funds or tainted coins can look like money laundering, can destroy the evidence trail and can cause exchanges to freeze the victim's account when the coins are later deposited. The correct path is a police report, preservation requests to exchanges and stablecoin issuers, and legal recovery.",
    "title": "Mixers and Scam Victims: Legal Risks to Avoid | AutoCat",
    "desc": "No. A victim cannot use a mixer to recover funds, and doing so can be a crime or an obstruction risk.",
    "keywords": "crypto forensic coin mixing legal risks victim, security forensics, scam victim mixer",
    "lede": "A mixer cannot reverse a transaction. It hides the trail and can turn a victim into a suspect, so it is never a recovery tool.",
    "short": [
      {
        "b": "It cannot reverse anything.",
        "t": "A mixer does not unlock or return stolen funds. A mixer cannot reverse a transaction."
      },
      {
        "b": "It can look like laundering.",
        "t": "Mixing tainted coins risks a criminal or civil finding."
      },
      {
        "b": "It destroys the evidence.",
        "t": "The trail you need for recovery becomes harder to follow."
      }
    ],
    "blocks": [
      {
        "h": "Why mixing is not a recovery tool",
        "p": [
          "A mixer combines deposits and lets users withdraw different coins. It does not undo the theft or require the thief's cooperation. If a victim somehow controls the stolen funds, the law does not let them launder the proceeds to hide the source; the funds are still evidence in a criminal case."
        ],
        "table": {
          "head": [
            "Action",
            "Legal and practical result"
          ],
          "rows": [
            [
              "Report and preservation request",
              "Legitimate path to a freeze"
            ],
            [
              "Police or court order to issuer",
              "Can freeze and release funds"
            ],
            [
              "Using a mixer",
              "No recovery; laundering and evidence risk"
            ],
            [
              "Paying a recovery agent to mix",
              "Likely a scam; possible criminal exposure"
            ],
            [
              "Swapping coins repeatedly",
              "Breaks the trace and may look like layering"
            ]
          ]
        }
      },
      {
        "h": "The legal risks",
        "p": [
          "Exchanges and analytics vendors treat certain mixer exposure as high risk. If a victim deposits coins that have passed through a mixer, the exchange may freeze the account and ask for the source of funds, which is the very evidence the mixer was meant to hide. In some jurisdictions using a mixer to conceal proceeds can be prosecuted as money laundering."
        ]
      },
      {
        "h": "What to do instead",
        "p": [
          "The legitimate path is a police report, a preservation request to the exchange or stablecoin issuer holding the funds, a court order if needed and a lawyer who can coordinate international requests. Do not pay a recovery agent who offers to mix or 'unlock' your coins for a fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a scam victim use a mixer to recover funds?",
        "a": "No. A victim cannot use a mixer to recover funds, and doing so can be a crime or an obstruction risk. Mixing stolen funds or tainted coins can look like money laundering, can destroy the evidence trail and can cause exchanges to freeze the victim's account when the coins are later deposited. The correct path is a police report, preservation requests to exchanges and stablecoin issuers, and legal recovery."
      },
      {
        "q": "Can I just not report the theft and keep quiet?",
        "a": "You can, but then the funds stay with the thief. A report is the only route to a freeze and a future claim."
      },
      {
        "q": "Does a mixer make me a criminal if I am the victim?",
        "a": "Being a victim does not authorise laundering. If you conceal the source of funds or help the thief move them, you can face investigation in your own right."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/git-detached-head-commit-recovery.html",
        "t": "I committed on a detached HEAD — where did the commit go?",
        "d": "Where a commit on a detached HEAD goes"
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      }
    ]
  },
  {
    "slug": "crypto-forensic-anonymous-crypto-stolen-unrecoverable",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "Is stolen crypto ever truly unrecoverable?",
    "shortQ": "Much stolen crypto is never recovered, but 'unrecoverable' is a spectrum. Funds that stay on an exchange or at a stablecoin issuer can be frozen. Funds moved through a mixer or into privacy coins are much harder. Coins need to be cashed out eventually, and that point is a chance for law enforcement. The older and more mixed the trail, the lower the chance, so early action matters more than the total amount.",
    "title": "Is Stolen Crypto Ever Unrecoverable? | AutoCat",
    "desc": "Much stolen crypto is never recovered, but 'unrecoverable' is a spectrum. Funds that stay on an exchange or at a stablecoin issuer can be frozen.",
    "keywords": "crypto forensic anonymous crypto stolen unrecoverable, security forensics, stolen crypto ever",
    "lede": "Recovery depends less on the amount than on where the coins sit and how much time has passed. Every cash-out is a checkpoint.",
    "short": [
      {
        "b": "On an exchange or issuer.",
        "t": "Can be frozen quickly if reported early. Recovery depends less on the amount than on where the coins sit and how much time has passed."
      },
      {
        "b": "After a mixer or privacy chain.",
        "t": "Much harder, often only intelligence."
      },
      {
        "b": "The cash-out is a choke point.",
        "t": "Law enforcement can act where coins become fiat."
      }
    ],
    "blocks": [
      {
        "h": "The recovery spectrum",
        "p": [
          "At the fast end, stolen USDC or USDT still sitting in an address can be blocklisted by the issuer. A deposit to a regulated exchange can be frozen if the compliance team receives a police report and hashes before the customer withdraws. In both cases the freeze preserves funds rather than returning them; a legal process follows."
        ],
        "table": {
          "head": [
            "Where the funds are",
            "Likely outcome"
          ],
          "rows": [
            [
              "Still at a stablecoin issuer address",
              "Possible freeze"
            ],
            [
              "Deposited on a regulated exchange",
              "Freeze with police report"
            ],
            [
              "In a fresh unattended wallet",
              "Can be watched but not seized without legal process"
            ],
            [
              "After a mixer or privacy coin",
              "Low chance; depends on investigations"
            ],
            [
              "Cash-out to a bank account",
              "Police can trace the fiat side"
            ],
            [
              "Offshore no-KYC exchange",
              "Very low unless operator cooperates"
            ]
          ]
        }
      },
      {
        "h": "What changes the odds",
        "p": [
          "In the middle, funds that passed through bridges, swaps and several wallets may still be traceable to an exchange or an OTC desk. Time and cooperation matter. At the slow end, funds through a mixer, a privacy coin or an offshore no-KYC platform may only be recoverable if a server is seized or a suspect cooperates."
        ]
      },
      {
        "h": "Setting realistic expectations",
        "p": [
          "A victim should expect a long process with a low probability of full recovery unless funds are frozen early. Keep the case open, submit the evidence once and avoid paying upfront recovery fees. A realistic, well-documented report is still worth filing because many cases are solved months later when a cash-out is identified."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is stolen crypto ever truly unrecoverable?",
        "a": "Much stolen crypto is never recovered, but 'unrecoverable' is a spectrum. Funds that stay on an exchange or at a stablecoin issuer can be frozen. Funds moved through a mixer or into privacy coins are much harder. Coins need to be cashed out eventually, and that point is a chance for law enforcement. The older and more mixed the trail, the lower the chance, so early action matters more than the total amount."
      },
      {
        "q": "Is recovery easier on Solana than on Bitcoin?",
        "a": "Solana has stablecoin issuers and centralised exchanges, which can freeze a token or account. Native SOL and a purely decentralised path cannot be frozen. Chain speed helps tracing, not recovering."
      },
      {
        "q": "Should I wait before reporting to see if the thief returns it?",
        "a": "No. Waiting lets the funds move to a place that cannot be frozen. Report immediately and keep the conversation record."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-tensor-cnft-compressed-transfer.html",
        "t": "Why does my Tensor compressed NFT (cNFT) transfer fail, and why doesn't it show in my wallet?",
        "d": "A compressed NFT is a leaf in a Merkle tree, not a token account, so a transfer needs a fresh Merkle proof, the current tree root and the…"
      },
      {
        "h": "/qa/crypto-malicious-browser-extension-drain.html",
        "t": "How can a malicious browser extension drain a crypto wallet, and what do I do after it happens?",
        "d": "A browser extension can read pages, the clipboard and form input, and on a browser where a hot wallet is unlocked it can swap addresses or…"
      },
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "My exchange API key leaked — what do I do first, and can funds be stolen?",
        "d": "Delete the key in the exchange's API Management immediately — a leaked key is only the API key, so if withdrawals were never enabled and…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-15-percent-recovery-scammer",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do crypto recovery scammers use fake tracing reports?",
    "shortQ": "Recovery scammers send realistic-looking tracing reports, screenshots and dashboards claiming they found your funds and can recover them for a fee. They often demand an upfront payment, an 'insurance' or 'unlock' fee, or a percentage of the recovered amount before anything happens. They may already know your public transaction details from the blockchain, which makes their report look personal. Never pay in crypto or give remote access or seed phrases.",
    "title": "Crypto Recovery Scams and Fake Tracing Reports | AutoCat",
    "desc": "Recovery scammers send realistic-looking tracing reports, screenshots and dashboards claiming they found your funds and can recover them for a fee.",
    "keywords": "crypto forensic 15 percent recovery scammer, security forensics, crypto recovery scammers",
    "lede": "Victims are targeted twice. The second scam uses the public details of the first theft to look like inside knowledge.",
    "short": [
      {
        "b": "They use public data.",
        "t": "Your transaction hashes are visible to anyone, not private evidence."
      },
      {
        "b": "They ask for money first.",
        "t": "A fee to unlock or insure recovery is the scam."
      },
      {
        "b": "They ask for keys or access.",
        "t": "Never give a seed phrase or install remote-control software."
      }
    ],
    "blocks": [
      {
        "h": "How the fake report is made",
        "p": [
          "A scammer can copy your stolen transaction hashes from the explorer and put them in a professional-looking PDF or dashboard. It may show an 'analysis' with coloured arrows and a claim that the funds are in a recoverable wallet. None of that proves they can move the funds or return them to you."
        ],
        "table": {
          "head": [
            "Red flag",
            "Why it matters"
          ],
          "rows": [
            [
              "Upfront fee or insurance",
              "Legitimate investigators charge for their work, not to unlock recovery"
            ],
            [
              "Fake dashboard",
              "Data is public and easy to repackage"
            ],
            [
              "Request for seed or remote access",
              "They want your remaining funds"
            ],
            [
              "Payment by crypto or gift card",
              "Hard to reverse"
            ],
            [
              "Time pressure",
              "Designed to stop you checking"
            ],
            [
              "Guaranteed recovery",
              "No honest tracer guarantees an outcome"
            ]
          ]
        }
      },
      {
        "h": "The fee pattern",
        "p": [
          "The scam develops when the firm asks for an upfront fee, an insurance deposit, a tax payment or a 'gas fee' to release the recovered amount, or a percentage held in escrow. Some even ask you to sign a contract that gives them access to your wallet. Once you pay, they disappear or invent another hurdle."
        ]
      },
      {
        "h": "How to check a recovery offer",
        "p": [
          "Check whether the firm is a registered investigator or a law firm, whether it has an address and a track record and whether its report can be explained by a second independent expert. If it asks for payment in crypto or gift cards, shows a fake court or police agency and pressures you with a deadline, stop."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do crypto recovery scammers use fake tracing reports?",
        "a": "Recovery scammers send realistic-looking tracing reports, screenshots and dashboards claiming they found your funds and can recover them for a fee. They often demand an upfront payment, an 'insurance' or 'unlock' fee, or a percentage of the recovered amount before anything happens. They may already know your public transaction details from the blockchain, which makes their report look personal. Never pay in crypto or give remote access or seed phrases."
      },
      {
        "q": "Can a recovery firm ever help?",
        "a": "Some licensed investigators and lawyers do useful tracing work for a legitimate fee. The difference is that they do not promise recovery and they do not ask for unlock fees or your seed."
      },
      {
        "q": "What should I do if I already paid a recovery scammer?",
        "a": "Stop all contact, do not pay more, save the messages and wallet addresses and report the new fraud to your local police and the platform where you met them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "I sent USDT on the wrong network — can I get it back?",
        "d": "Wrong-network USDT sits at your address on the chain you actually sent it"
      }
    ]
  },
  {
    "slug": "crypto-forensic-fake-recovery-platform-signs",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "What red flags show a crypto recovery service is a scam?",
    "shortQ": "Treat any recovery offer as a scam if it contacts you first, claims to have traced funds from a public hash, demands an upfront fee or insurance, asks for your seed phrase or wallet access or guarantees a refund. Legitimate lawyers and investigators do not cold-call victims, do not request wallet keys and cannot promise a recovery. Check the firm's registration and speak to your local police before signing or paying anything.",
    "title": "Crypto Recovery Scam Red Flags | AutoCat",
    "desc": "Treat any recovery offer as a scam if it contacts you first, claims to have traced funds from a public hash, demands an upfront fee or insurance, asks for your seed phrase or wallet access or…",
    "keywords": "crypto forensic fake recovery platform signs, security forensics, flags show crypto",
    "lede": "Recovery scammers follow the same script. Knowing the five or six red flags lets you cut the conversation short.",
    "short": [
      {
        "b": "Cold contact.",
        "t": "Real investigators do not track victims from stolen hashes and call them."
      },
      {
        "b": "Fee before work.",
        "t": "An upfront unlock or insurance fee is the core of the scam."
      },
      {
        "b": "Seed or access request.",
        "t": "This is a second theft of what is left."
      }
    ],
    "blocks": [
      {
        "h": "The common script",
        "p": [
          "The scam usually begins on Telegram, WhatsApp or Instagram with someone claiming to be a hacking expert or a recovery agency that noticed your loss. They show a fake dashboard or a 'successful case' and offer to recover the funds for a small fee. They may impersonate an exchange support agent, a lawyer or a police officer."
        ],
        "table": {
          "head": [
            "Sign",
            "Scam or legitimate?"
          ],
          "rows": [
            [
              "Contacts you first on social media",
              "Scam"
            ],
            [
              "Guarantees recovery",
              "Scam"
            ],
            [
              "Asks for an unlock fee",
              "Scam"
            ],
            [
              "Requests seed or remote access",
              "Scam"
            ],
            [
              "Registered law firm with a written engagement",
              "Legitimate"
            ],
            [
              "Paid hourly with a report deliverable",
              "Legitimate"
            ]
          ]
        }
      },
      {
        "h": "Verification steps",
        "p": [
          "Verify the firm's legal name and registration in its home country, check whether it has a physical address and independently call its number. Search for the firm's name with the word 'scam'. Ask the local police or a consumer-protection agency whether the firm is known."
        ]
      },
      {
        "h": "What a legitimate service looks like",
        "p": [
          "A legitimate role is a licensed investigator or a lawyer working on a written engagement, paid for hours or a defined project, who explains the limits and does not ask for your seed. They may ask for the police report and public addresses, never for online banking passwords or remote access to your computer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What red flags show a crypto recovery service is a scam?",
        "a": "Treat any recovery offer as a scam if it contacts you first, claims to have traced funds from a public hash, demands an upfront fee or insurance, asks for your seed phrase or wallet access or guarantees a refund. Legitimate lawyers and investigators do not cold-call victims, do not request wallet keys and cannot promise a recovery. Check the firm's registration and speak to your local police before signing or paying anything."
      },
      {
        "q": "What if the scammer already has my public address?",
        "a": "That is normal; anyone can see it on the blockchain. It does not give them any power over your wallet."
      },
      {
        "q": "Should I pay the recovery firm a small test fee?",
        "a": "No. That small payment confirms you will pay, and the next request is larger. Stop at the first fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-pig-butchering-romance-investment-scam.html",
        "t": "What is a pig-butchering crypto scam, and what are the warning signs?",
        "d": "Pig butchering is a long-running investment scam: a stranger builds trust over dating apps, social media or a wrong-number text…"
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "My staking platform says I must pay a fee or tax before withdrawing — is this a scam?",
        "d": "Yes. A real staking protocol pays yield from issuance or fees and never asks you to send more money to unlock your own balance; a platform…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-chain-abstraction-wallet-transactions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do smart-account transactions look in a crypto trace?",
    "shortQ": "In a smart-account wallet, the address you see is a contract, not an externally owned account. A transaction can be a user operation sent to an EntryPoint contract and executed through a bundler. To trace a transfer, look at the UserOperation event, the EntryPoint transaction and the inner calls or token transfers. The signer may be a different key or a passkey, so the critical evidence is the approval and the owner or session key.",
    "title": "Tracing Smart Account and ERC-4337 Transactions | AutoCat",
    "desc": "In a smart-account wallet, the address you see is a contract, not an externally owned account.",
    "keywords": "crypto forensic chain abstraction wallet transactions, security forensics, smart account transactions",
    "lede": "A smart wallet's address is a contract. The transaction the user signs may be a user operation that a bundler later puts on-chain.",
    "short": [
      {
        "b": "The wallet is a contract.",
        "t": "Its address does not have a private key in the usual sense. A smart wallet's address is a contract."
      },
      {
        "b": "User operations go through an EntryPoint.",
        "t": "Look for the UserOperation event and the bundler transaction."
      },
      {
        "b": "Signers can be session keys.",
        "t": "Check the owner, passkey or session-key approval."
      }
    ],
    "blocks": [
      {
        "h": "Smart account basics",
        "p": [
          "An ERC-4337 smart account executes user operations through an EntryPoint contract. The user signs a user operation, a bundler includes it in an on-chain transaction and the EntryPoint calls the wallet's validation and execution functions. The transaction's sender may be the bundler, not the user's wallet."
        ],
        "table": {
          "head": [
            "Item",
            "Where to find it"
          ],
          "rows": [
            [
              "Smart account address",
              "Wallet address or contract creation"
            ],
            [
              "UserOperation event",
              "Transaction logs from the EntryPoint"
            ],
            [
              "Bundler transaction",
              "Explorer transaction sender"
            ],
            [
              "Inner execution",
              "Internal calls or token transfers"
            ],
            [
              "Owner or passkey",
              "Wallet settings or account events"
            ],
            [
              "Session key or module",
              "Module install and permission events"
            ]
          ]
        }
      },
      {
        "h": "Where to look in the transaction",
        "p": [
          "Open the transaction on the explorer and find the UserOperation event and the call from the EntryPoint to the smart account. Inside the wallet execution you will see the token transfer or swap. If a session key or a module was authorised, the approval or the module installation transaction is the key to how the attacker got control."
        ]
      },
      {
        "h": "What to record",
        "p": [
          "Record the smart account address, the EntryPoint transaction hash, the user operation hash, the bundler address and the inner token transfers. Check the smart account's owners, guardians, modules and session keys. Revoking a compromised session key or module is often the first recovery step."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do smart-account transactions look in a crypto trace?",
        "a": "In a smart-account wallet, the address you see is a contract, not an externally owned account. A transaction can be a user operation sent to an EntryPoint contract and executed through a bundler. To trace a transfer, look at the UserOperation event, the EntryPoint transaction and the inner calls or token transfers. The signer may be a different key or a passkey, so the critical evidence is the approval and the owner or session key."
      },
      {
        "q": "Is a smart account address more recoverable after a hack?",
        "a": "It can be, if the attacker used a session key or module that the owner can remove. If the owner key itself was compromised, recovery is as hard as for any wallet."
      },
      {
        "q": "Why is the transaction sender not my wallet?",
        "a": "A bundler pays to include your user operation. Your wallet is called by the EntryPoint, so it appears as a contract inside the transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-crypto-ira-prohibited.html",
        "t": "Can I hold crypto in an IRA, and which transactions are prohibited?",
        "d": "Yes, cryptocurrency can be held in a self-directed IRA through a qualified custodian, but the IRA must own it in custody and you cannot…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-forensic-cctp-bridge-attestation-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I trace stolen USDC across chains with CCTP?",
    "shortQ": "Circle's Cross-Chain Transfer Protocol burns USDC on the source chain and mints it on the destination chain after a Circle attestation. Find the source burn transaction, copy the burn message or nonce, and query Circle's attestation service or the CCTP explorer for the matching mint on the destination chain. Record both transactions and the destination address, then continue the trace from the new chain.",
    "title": "Tracing USDC Cross-Chain via CCTP Attestations | AutoCat",
    "desc": "Circle's Cross-Chain Transfer Protocol burns USDC on the source chain and mints it on the destination chain after a Circle attestation.",
    "keywords": "crypto forensic cctp bridge attestation trace, security forensics, trace stolen usdc",
    "lede": "CCTP does not lock and wrap USDC. It burns on one chain and mints the same amount on another, with Circle's attestation linking the two sides.",
    "short": [
      {
        "b": "Burn on the source chain.",
        "t": "The USDC is destroyed, with a message hash and nonce. CCTP does not lock and wrap USDC."
      },
      {
        "b": "Attestation from Circle.",
        "t": "Circle signs the message so the destination mints."
      },
      {
        "b": "Mint on the destination.",
        "t": "The same amount arrives at the recipient address."
      }
    ],
    "blocks": [
      {
        "h": "How CCTP works",
        "p": [
          "CCTP is native USDC bridging. The user sends USDC to the TokenMessenger contract on the source chain, which burns it and emits a message with a nonce and a hash. Circle's attestation service observes the burn and signs an attestation. The user or a relayer submits that attestation to the MessageTransmitter on the destination chain, which mints the same amount of USDC to the destination address."
        ],
        "table": {
          "head": [
            "CCTP field",
            "Meaning"
          ],
          "rows": [
            [
              "Source burn transaction",
              "USDC burned on the source chain"
            ],
            [
              "Nonce",
              "Unique ID for the message"
            ],
            [
              "Attestation",
              "Circle's signed proof of the burn"
            ],
            [
              "Destination mint transaction",
              "USDC minted on the destination"
            ],
            [
              "Recipient",
              "Destination wallet address"
            ]
          ]
        }
      },
      {
        "h": "Finding the attestation",
        "p": [
          "To trace a theft, open the source transaction and find the burn event with the nonce and message. Use Circle's attestation lookup or a CCTP explorer to find the corresponding attestation and mint transaction. The destination address may be the attacker's wallet on the new chain or a bridge recipient."
        ]
      },
      {
        "h": "What to record",
        "p": [
          "Record the source chain transaction hash, the burn nonce, the destination chain and mint transaction hash, the recipient address and the amount. Continue from the destination wallet. Because Circle is the issuer, a stolen USDC minted via CCTP may also be frozen on the destination chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I trace stolen USDC across chains with CCTP?",
        "a": "Circle's Cross-Chain Transfer Protocol burns USDC on the source chain and mints it on the destination chain after a Circle attestation. Find the source burn transaction, copy the burn message or nonce, and query Circle's attestation service or the CCTP explorer for the matching mint on the destination chain. Record both transactions and the destination address, then continue the trace from the new chain."
      },
      {
        "q": "Is USDC bridged through CCTP the same asset as native USDC?",
        "a": "Yes. CCTP mints native USDC on the destination, not a wrapped token. That is why it can be frozen by Circle on the destination chain."
      },
      {
        "q": "What if the attacker does not submit the attestation?",
        "a": "The USDC is burned on the source chain and does not exist until someone mints it. Without the attestation the funds are stuck, though the attacker can still obtain and use it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-cctp-v2-fast-transfer.html",
        "t": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
        "d": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast…"
      },
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
        "d": "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain…"
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-flashloan-attack-transaction-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I read a flash-loan exploit transaction?",
    "shortQ": "A flash-loan exploit happens inside one transaction: the attacker borrows a large amount, manipulates a price or oracle, drains a protocol, repays the loan and keeps the profit. Open the transaction's token transfers, internal calls and logs. The key facts are the loan amount and source, the victim protocol's loss, the repayment and the profit sent to the attacker's wallet.",
    "title": "Reading a Flash Loan Exploit Transaction | AutoCat",
    "desc": "A flash-loan exploit happens inside one transaction: the attacker borrows a large amount, manipulates a price or oracle, drains a protocol, repays the loan and keeps the profit.",
    "keywords": "crypto forensic flashloan attack transaction trace, security forensics, read flash loan",
    "lede": "A flash-loan attack borrows and repays within one transaction. The profit and the repayment in the same hash are the giveaway.",
    "short": [
      {
        "b": "One transaction, borrow and repay.",
        "t": "The loan is taken and returned inside the same hash. A flash-loan attack borrows and repays within one transaction."
      },
      {
        "b": "The protocol loses.",
        "t": "Tokens leave the pool or contract to the attacker."
      },
      {
        "b": "The profit lands somewhere.",
        "t": "Follow the remaining tokens to the attacker's wallet."
      }
    ],
    "blocks": [
      {
        "h": "The shape of a flash-loan transaction",
        "p": [
          "A flash-loan exploit starts with a loan from a lender such as Aave, Balancer or a Uniswap pool. Inside the same transaction the attacker swaps, deposits or manipulates a price so the target protocol releases more value than it should. Then the attacker repays the loan and keeps the remainder."
        ],
        "table": {
          "head": [
            "Step",
            "Evidence in the transaction"
          ],
          "rows": [
            [
              "Borrow",
              "Transfer from a lending pool to the attacker"
            ],
            [
              "Manipulate",
              "Swap, oracle or price update"
            ],
            [
              "Exploit",
              "Protocol sends tokens to the attacker"
            ],
            [
              "Repay",
              "Transfer back to the lender plus fee"
            ],
            [
              "Profit",
              "Remaining tokens sent to the attacker's wallet"
            ]
          ]
        }
      },
      {
        "h": "What to look for",
        "p": [
          "Look at the transaction's token transfers for the lender sending a large amount and receiving it back with a fee. Look at the internal calls for a call into the target protocol and a large token transfer out to the attacker. Logs show the deposit, swap, oracle update or liquidation that created the bad price."
        ]
      },
      {
        "h": "What the report should say",
        "p": [
          "A report should name the transaction, the lender and loan amount, the target protocol and its loss, the manipulation method in plain language and the attacker's wallet. The victim is usually the protocol, so the protocol team and its auditors will produce the detailed post-mortem; a user's report only needs to link their funds to it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a flash-loan exploit transaction?",
        "a": "A flash-loan exploit happens inside one transaction: the attacker borrows a large amount, manipulates a price or oracle, drains a protocol, repays the loan and keeps the profit. Open the transaction's token transfers, internal calls and logs. The key facts are the loan amount and source, the victim protocol's loss, the repayment and the profit sent to the attacker's wallet."
      },
      {
        "q": "Is a flash loan itself illegal?",
        "a": "No. Flash loans are a legitimate DeFi tool. The exploit is the combination with a price manipulation or faulty accounting that transfers someone else's funds."
      },
      {
        "q": "How can I tell an exploit from a normal liquidation?",
        "a": "A liquidation follows the protocol's rules and pays a liquidation bonus. An exploit breaks the intended economic assumptions and produces an abnormal loss for the protocol."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      },
      {
        "h": "/qa/crypto-eth-debug-trace-transaction-revert.html",
        "t": "How do I trace a failed Ethereum transaction to find where and why it reverted?",
        "d": "Call debug_traceTransaction with the transaction hash on a node that enables the debug namespace, using the callTracer for a call tree or…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      }
    ]
  },
  {
    "slug": "crypto-forensic-reentrancy-attack-call-trace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Forensics",
    "question": "How do I read a reentrancy exploit's internal call trace?",
    "shortQ": "A reentrancy exploit calls back into the vulnerable contract before it has updated its internal balance. In the transaction trace you see the contract send ETH or tokens to the attacker, the attacker's fallback function call the same withdraw function again and the contract pay out multiple times before the first balance update. Open the internal call tree or a debug trace and count the nested calls.",
    "title": "Reading a Reentrancy Exploit Call Trace | AutoCat",
    "desc": "A reentrancy exploit calls back into the vulnerable contract before it has updated its internal balance.",
    "keywords": "crypto forensic reentrancy attack call trace, security forensics, read reentrancy exploit",
    "lede": "Reentrancy shows up as loops in the call tree: the vulnerable contract pays, the receiver calls it again, and it pays again before settling.",
    "short": [
      {
        "b": "Look at the call order.",
        "t": "The payout happens before the balance is updated. Reentrancy shows up as loops in the call tree: the vulnerable contract pays, the receiver calls it again, and it pays again before settling."
      },
      {
        "b": "Find the nested calls.",
        "t": "The receiver calls back into the same function."
      },
      {
        "b": "Count the payouts.",
        "t": "Each loop removes more than the attacker deposited."
      }
    ],
    "blocks": [
      {
        "h": "What the call trace looks like",
        "p": [
          "In a reentrancy attack the vulnerable contract sends ETH to the attacker or calls a receiver contract before reducing the attacker's recorded balance. The receiving contract's receive or fallback function calls the withdraw function again. Because the balance has not yet been changed, the second call passes and pays out again. The loop repeats until the pool is empty."
        ],
        "table": {
          "head": [
            "Trace point",
            "Meaning"
          ],
          "rows": [
            [
              "First withdraw call",
              "Deposit from the attacker"
            ],
            [
              "Value transfer to attacker",
              "Payment before state update"
            ],
            [
              "Nested call from attacker",
              "Reentrancy"
            ],
            [
              "Repeated withdraw",
              "Balance still counted"
            ],
            [
              "Final token transfer",
              "Profit moved to attacker's wallet"
            ]
          ]
        }
      },
      {
        "h": "Where to find the trace",
        "p": [
          "On Etherscan, the Internal Transactions tab shows nested value transfers. For the full call sequence, use a trace tool such as Tenderly, a debug trace on an archive node or an explorer's call trace. Look for repeated calls to the same function selector from the same transaction and for ETH or token transfers that occur before the storage update event."
        ]
      },
      {
        "h": "What to record",
        "p": [
          "Record the transaction hash, the vulnerable contract, the attacker contract, the number of repeated calls and the total lost. The protocol's post-mortem and the attacker's profit transfer are the next evidence. If the attacker swapped the proceeds, trace the tokens from the attacker contract to the next wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a reentrancy exploit's internal call trace?",
        "a": "A reentrancy exploit calls back into the vulnerable contract before it has updated its internal balance. In the transaction trace you see the contract send ETH or tokens to the attacker, the attacker's fallback function call the same withdraw function again and the contract pay out multiple times before the first balance update. Open the internal call tree or a debug trace and count the nested calls."
      },
      {
        "q": "Why is reentrancy still possible after so many years?",
        "a": "New protocols and cross-chain or upgradeable contracts can introduce new versions of the pattern. Audits check for the checks-effects-interactions order and reentrancy guards."
      },
      {
        "q": "What can a depositor do after a reentrancy exploit?",
        "a": "Most funds are gone within one transaction. Report the loss, preserve the evidence and watch for any recovery or whitehat process announced by the protocol."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-reentrancy-guard-reentrant-call.html",
        "t": "What does 'ReentrancyGuard: reentrant call' mean?",
        "d": "A function protected by OpenZeppelin's nonReentrant modifier was called again while it was still executing, so the guard reverted with…"
      },
      {
        "h": "/qa/crypto-dusting-attack-unknown-token-wallet.html",
        "t": "What is a dusting attack, and is an unknown token in my wallet dangerous?",
        "d": "Unsolicited tokens or tiny amounts are sent to many wallets to track them or lure an interaction; the balance itself cannot take your funds"
      },
      {
        "h": "/qa/crypto-erc4626-vault-share-price-donation-attack.html",
        "t": "Why does an ERC-4626 vault share price jump after a donation, and how does the inflation attack work?",
        "d": "ERC-4626 vaults price shares as assets divided by supply, so if the vault values its assets by its token balance, an attacker can deposit…"
      }
    ]
  },
  {
    "slug": "crypto-incident-wallet-drained-first-steps",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My crypto wallet was drained — what should I do first?",
    "shortQ": "If your wallet was drained, stop using the compromised wallet and do not sign anything else with it. Move any remaining funds to a clean wallet on a different device, record the transaction hashes and destination addresses, revoke any remaining approvals from a new wallet and report the incident to the exchanges and your local police. The first hours decide whether any funds can still be frozen.",
    "title": "Wallet Drained: First Steps to Take Now | AutoCat",
    "desc": "If your wallet was drained, stop using the compromised wallet and do not sign anything else with it.",
    "keywords": "crypto incident wallet drained first steps, security incident, crypto wallet drained",
    "lede": "A drain is usually a few transactions. Your job is to stop the bleeding, preserve the trail and get the receiving venues to act before the money moves again.",
    "short": [
      {
        "b": "Stop using the wallet.",
        "t": "Do not sign, connect or import the seed anywhere else. A drain is usually a few transactions."
      },
      {
        "b": "Secure what is left.",
        "t": "Move remaining assets to a clean wallet with a new seed."
      },
      {
        "b": "Report the hashes.",
        "t": "Send the theft hashes and addresses to exchanges and police."
      }
    ],
    "blocks": [
      {
        "h": "The first ten minutes",
        "p": [
          "Disconnect the compromised wallet from any dApp and close the browser tab. Do not enter the seed phrase into a new site to fix it. If a hardware wallet is attached, disconnect it and check the recovery phrase is not stored digitally. If the compromised address is a smart account, pause or remove any session key or module that is still active."
        ],
        "table": {
          "head": [
            "Step",
            "Why now"
          ],
          "rows": [
            [
              "Disconnect and stop signing",
              "Prevents a second drain"
            ],
            [
              "New wallet on a new device",
              "The old device or seed may be compromised"
            ],
            [
              "Revoke approvals",
              "Stops a drainer from taking what remains"
            ],
            [
              "Screenshot and export",
              "Evidence can change as transactions settle"
            ],
            [
              "Police and exchange notice",
              "Chance of a freeze before the next move"
            ]
          ]
        }
      },
      {
        "h": "The first hour",
        "p": [
          "Create a fresh wallet on a different device with a new seed phrase and move any remaining assets there one at a time, checking the destination address. Then revoke approvals from a clean wallet where possible. Take screenshots of the unauthorized transactions, the approvals and the wallet activity log before anything else changes."
        ]
      },
      {
        "h": "The first day",
        "p": [
          "File a police report and send the theft hashes to any exchange or stablecoin issuer where the funds landed, with a freeze request. Check the destination addresses' later transactions for new hops. A professional tracer or your own block explorer review can compile a simple hop table for the report."
        ]
      }
    ],
    "faq": [
      {
        "q": "My crypto wallet was drained — what should I do first?",
        "a": "If your wallet was drained, stop using the compromised wallet and do not sign anything else with it. Move any remaining funds to a clean wallet on a different device, record the transaction hashes and destination addresses, revoke any remaining approvals from a new wallet and report the incident to the exchanges and your local police. The first hours decide whether any funds can still be frozen."
      },
      {
        "q": "Can I keep using the same wallet after changing the password?",
        "a": "No. A password change does not undo a leaked seed or a malicious approval. The wallet address should be abandoned and the seed treated as public."
      },
      {
        "q": "Should I move the remaining coins through a swap or bridge?",
        "a": "Only to a clean wallet you control. Keep the transfers simple and record them, because the attacker may still be watching the old address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "Why does USDT on Ethereum require resetting approval to 0 before changing it?",
        "d": "The original Tether USD contract reverts approve(spender, amount) when the existing allowance is not zero, a guard against the approve…"
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      }
    ]
  },
  {
    "slug": "crypto-incident-same-seed-other-wallets-risk",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Other wallets use the same seed phrase as my drained wallet. Are they at risk?",
    "shortQ": "Yes. If the seed phrase was exposed, every wallet derived from that seed phrase is at risk, including accounts at different derivation paths and chains such as Ethereum, Solana and Bitcoin. The attacker may take the visible funds first and come back for the rest. Create a new seed phrase on a clean device and move all remaining funds to the new wallets, starting with the largest balances.",
    "title": "Same Seed, Other Wallets: Are They at Risk? | AutoCat",
    "desc": "Yes. If the seed phrase was exposed, every wallet derived from that seed phrase is at risk, including accounts at different derivation paths and chains such as Ethereum, Solana and Bitcoin.",
    "keywords": "crypto incident same seed other wallets risk, security incident, other wallets same",
    "lede": "One seed phrase is one key ring. A leak opens every account derived from it, even if only one wallet app showed the theft.",
    "short": [
      {
        "b": "One seed, many accounts.",
        "t": "Every address derived from the phrase shares the same exposure."
      },
      {
        "b": "Attackers come back.",
        "t": "They may sweep the first wallet then wait for the next."
      },
      {
        "b": "Move to a new seed.",
        "t": "Create a new seed on a clean device and transfer the rest."
      }
    ],
    "blocks": [
      {
        "h": "Why other wallets are exposed",
        "p": [
          "A seed phrase is the master secret from which wallets derive private keys. The same words can create an Ethereum address, a Solana address, a Bitcoin account and separate accounts on each chain. A thief who has the phrase can import it into a wallet and see every account derived from it, even if your app only showed one."
        ],
        "table": {
          "head": [
            "Account derived from seed",
            "Risk"
          ],
          "rows": [
            [
              "Ethereum account 0",
              "High if the seed leaked"
            ],
            [
              "Solana account 0",
              "High; attacker can import the same words"
            ],
            [
              "Bitcoin account 0",
              "High"
            ],
            [
              "Extra account with a passphrase",
              "Separate if the passphrase is unknown to the attacker"
            ],
            [
              "Hardware wallet with the same seed",
              "Same seed is still exposed"
            ]
          ]
        }
      },
      {
        "h": "What to move first",
        "p": [
          "Move the largest and most liquid balances first, then the rest. Send them to a newly generated seed on a clean device, not to a new account inside the compromised wallet. Check whether the compromised wallet had any hardware signer or passphrase; those accounts may be separate, but do not assume they are safe until you understand what leaked."
        ]
      },
      {
        "h": "How to retire the compromised seed",
        "p": [
          "After moving the assets, stop using every address derived from the old seed. Update any recurring payment or deposit address that points to it. If the seed was only used with one app and you are not sure whether it leaked, assume the worst and migrate."
        ]
      }
    ],
    "faq": [
      {
        "q": "Other wallets use the same seed phrase as my drained wallet. Are they at risk?",
        "a": "Yes. If the seed phrase was exposed, every wallet derived from that seed phrase is at risk, including accounts at different derivation paths and chains such as Ethereum, Solana and Bitcoin. The attacker may take the visible funds first and come back for the rest. Create a new seed phrase on a clean device and move all remaining funds to the new wallets, starting with the largest balances."
      },
      {
        "q": "Is a passphrase-protected account safe after the seed leaks?",
        "a": "Only if the passphrase is strong and was not stored with the seed. The attacker without the passphrase cannot derive that account, but many people use no passphrase at all."
      },
      {
        "q": "Do I need to replace the hardware wallet too?",
        "a": "If the same seed was entered or generated in the hardware wallet and is now exposed, restore a new seed on the device. A device with a new seed is fine to keep."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bonkbot-import-wallet-seed-risk.html",
        "t": "BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?",
        "d": "No — a Telegram trading bot that asks for a seed phrase holds your full key, so any bug, hack or fake bot drains the whole wallet; if you…"
      },
      {
        "h": "/qa/crypto-hw-same-seed-two-hardware-wallets.html",
        "t": "Can I use the same seed phrase on two hardware wallets, and is that a backup?",
        "d": "Technically yes: a BIP-39 phrase or SLIP-39 shares restore the same wallet on a second compatible hardware wallet, and many keep a second…"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      }
    ]
  },
  {
    "slug": "crypto-incident-move-remaining-funds-fresh-wallet",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Where should I move remaining funds after a wallet compromise?",
    "shortQ": "Move the remaining funds to a new wallet created on a different, clean device with a new seed phrase that was never typed into a computer or shared online. Do not reuse the compromised browser profile, do not import the old seed and do not send to an address copied from the compromised wallet's history. Test with a small amount first, then move the rest.",
    "title": "Moving Funds to a Fresh Wallet After a Hack | AutoCat",
    "desc": "Move the remaining funds to a new wallet created on a different, clean device with a new seed phrase that was never typed into a computer or shared online.",
    "keywords": "crypto incident move remaining funds fresh wallet, security incident, move remaining funds",
    "lede": "The destination matters more than the speed. A clean wallet must be independent of anything the attacker could have seen.",
    "short": [
      {
        "b": "New seed on a clean device.",
        "t": "Never derive the new wallet from the compromised seed. The destination matters more than the speed."
      },
      {
        "b": "Do not reuse the old browser.",
        "t": "Malware or extensions may still watch the old profile."
      },
      {
        "b": "Send a test first.",
        "t": "Check the full address and confirm a small transfer arrives."
      }
    ],
    "blocks": [
      {
        "h": "How to create a clean wallet",
        "p": [
          "Use a device that the compromise did not touch, or a hardware wallet with a fresh seed generated on the device. Write the seed on paper or steel and keep it offline. If you have only one computer, start a new browser profile or a new user account after scanning for malware, but a hardware wallet is safer."
        ],
        "table": {
          "head": [
            "Destination",
            "Good choice?"
          ],
          "rows": [
            [
              "New seed on a hardware wallet",
              "Best"
            ],
            [
              "New seed in a fresh app on a clean device",
              "Good"
            ],
            [
              "New account in the same compromised wallet",
              "No"
            ],
            [
              "Address copied from the old history",
              "No; poisoning risk"
            ],
            [
              "Exchange account with 2FA",
              "Acceptable for short-term holding"
            ]
          ]
        }
      },
      {
        "h": "The order of transfers",
        "p": [
          "Send a small test transfer from the compromised wallet to the new address and confirm it arrives. Then move the remaining assets, starting with anything valuable or stablecoin-denominated. If the compromised wallet still has approvals, the attacker can move tokens between your transfers, so revoke approvals from a clean tool where possible."
        ]
      },
      {
        "h": "What to avoid",
        "p": [
          "Do not send funds to a new address that you copied from the compromised wallet's transaction history. Address poisoning and clipboard malware change addresses, so compare the full string on the new device before signing. After the move, stop depositing into the old wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where should I move remaining funds after a wallet compromise?",
        "a": "Move the remaining funds to a new wallet created on a different, clean device with a new seed phrase that was never typed into a computer or shared online. Do not reuse the compromised browser profile, do not import the old seed and do not send to an address copied from the compromised wallet's history. Test with a small amount first, then move the rest."
      },
      {
        "q": "Can I just move the funds to an exchange account?",
        "a": "It is safer than leaving them in a compromised wallet, but an exchange account can be frozen by the exchange. For a long-term hold, a new hardware wallet is better."
      },
      {
        "q": "How long can I wait before moving the funds?",
        "a": "No longer than necessary. Some drainers sweep only the first transaction, while others watch the address and take new deposits. Move the funds today."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-fresh-wallet-memecoin-buy-meaning.html",
        "t": "What is a fresh wallet on Solana, and why do fresh wallets buying a new token matter?",
        "d": "A fresh wallet is a Solana account with almost no history, usually funded minutes or hours before it buys a new token; wallets are free to…"
      },
      {
        "h": "/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
        "t": "Is a fresh wallet funded from an exchange withdrawal flagged as sybil?",
        "d": "Not by itself — millions of real users create a new wallet and withdraw from an exchange. It becomes a sybil signal when many fresh…"
      },
      {
        "h": "/qa/solana-account-does-not-exist-new-wallet.html",
        "t": "Why does Solana Explorer say “Account does not exist” for a new wallet?",
        "d": "An unfunded Solana wallet has no account on-chain yet"
      }
    ]
  },
  {
    "slug": "crypto-incident-create-fresh-wallet-securely",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I create a clean replacement wallet after a hack?",
    "shortQ": "Generate a brand-new seed phrase on a clean device or hardware wallet, never reuse the old words, and write the new seed offline. Update your wallet apps and browser, then install your wallet extension only from the official store. Verify the receiving address on the device screen before sending funds. Never store the new seed as a screenshot, in email, in cloud notes or in a password-manager item shared with the old device.",
    "title": "Creating a Clean Wallet After a Crypto Hack | AutoCat",
    "desc": "Generate a brand-new seed phrase on a clean device or hardware wallet, never reuse the old words, and write the new seed offline.",
    "keywords": "crypto incident create fresh wallet securely, security incident, create clean replacement",
    "lede": "A replacement wallet is only clean if its seed and its device are new. Copying the old setup brings the old exposure with it.",
    "short": [
      {
        "b": "New words only.",
        "t": "Never restore the compromised seed into the new setup. A replacement wallet is only clean if its seed and its device are new."
      },
      {
        "b": "Official software.",
        "t": "Install the wallet from the official store or hardware maker."
      },
      {
        "b": "Offline backup.",
        "t": "Write the new seed on paper or metal and keep it off the internet."
      }
    ],
    "blocks": [
      {
        "h": "Generating and backing up the seed",
        "p": [
          "Generate the seed on a hardware wallet or a device that was not involved in the compromise. Write the words by hand, check them twice and store them offline. If you use a metal backup, make it yourself and do not let a third party know the words. Do not photograph the seed or store it in a cloud note."
        ],
        "table": {
          "head": [
            "Step",
            "Safe practice"
          ],
          "rows": [
            [
              "Generate seed",
              "On device; not on a website"
            ],
            [
              "Back up",
              "Handwritten or metal, offline"
            ],
            [
              "Install app",
              "Official store or maker site"
            ],
            [
              "First receive",
              "Verify address on hardware screen"
            ],
            [
              "Test transfer",
              "Small amount before the full move"
            ],
            [
              "Old seed",
              "Retire it; never import again"
            ]
          ]
        }
      },
      {
        "h": "Installing the software safely",
        "p": [
          "Install the wallet software from the official website or app store after checking the URL. Do not use a search advertisement. A hardware wallet should be bought directly from the manufacturer and the packaging should be intact. Check the device's genuineness screen and create a new seed yourself, never use a pre-filled seed card."
        ]
      },
      {
        "h": "Verifying the address before use",
        "p": [
          "Before the first deposit, compare the receiving address on the computer with the address on the hardware screen. Send a small test amount first. Label the new wallet clearly in your records so you do not confuse it with the compromised one."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I create a clean replacement wallet after a hack?",
        "a": "Generate a brand-new seed phrase on a clean device or hardware wallet, never reuse the old words, and write the new seed offline. Update your wallet apps and browser, then install your wallet extension only from the official store. Verify the receiving address on the device screen before sending funds. Never store the new seed as a screenshot, in email, in cloud notes or in a password-manager item shared with the old device."
      },
      {
        "q": "Can I use a password manager for the new seed?",
        "a": "A local encrypted vault can be acceptable for some users, but many security teams advise keeping the seed offline and separate. Never put it in a shared or browser-synced note."
      },
      {
        "q": "Is a phone wallet safe as the new wallet?",
        "a": "It can be for small amounts. For larger balances use a hardware wallet with a new seed generated on the device."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-solflare-burner-wallet-create.html",
        "t": "How do I create and use a Solflare burner wallet, and why is it not showing up?",
        "d": "A Solflare burner wallet is an extra wallet created under your existing recovery phrase for connecting to sites you do not trust; it is…"
      },
      {
        "h": "/qa/solana-squads-create-multisig-treasury.html",
        "t": "How do I create a multisig wallet on Squads for a team treasury?",
        "d": "In Squads Protocol's app choose Create Multisig, add the member wallets, set the threshold (for example 2 of 3) and sign the creation…"
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-create-multisig.html",
        "t": "How do I create a spl-token multisig with spl-token create-multisig?",
        "d": "Run spl-token create-multisig followed by the threshold M and the N member public keys, for example spl-token create-multisig 2 &lt;A&gt…"
      }
    ]
  },
  {
    "slug": "crypto-incident-export-transaction-history-evidence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I export my transaction history after a crypto hack?",
    "shortQ": "Export the address history from the wallet app and from each block explorer as CSV, plus screenshots of the unauthorized transactions. Include the internal transaction and token-transfer pages on Ethereum and the inner-instruction view on Solana. Keep the original files in a dated folder with an index and never edit the originals. The export is useful for the police, the exchange and a tax record of the loss.",
    "title": "Exporting Transaction History After a Hack | AutoCat",
    "desc": "Export the address history from the wallet app and from each block explorer as CSV, plus screenshots of the unauthorized transactions.",
    "keywords": "crypto incident export transaction history evidence, security incident, export transaction history",
    "lede": "After a hack, the transaction record is evidence and an accounting document. Export it before the explorer or wallet app changes its view.",
    "short": [
      {
        "b": "Export from two sources.",
        "t": "Wallet app plus explorer CSV. After a hack, the transaction record is evidence and an accounting document."
      },
      {
        "b": "Include the hidden tabs.",
        "t": "Internal transactions and token transfers show the full movement."
      },
      {
        "b": "Keep originals untouched.",
        "t": "Store copies and an index; never overwrite the files."
      }
    ],
    "blocks": [
      {
        "h": "What to export",
        "p": [
          "In the wallet app, export the activity or transaction history if the feature exists. On Etherscan or Solscan, open the address and download the transaction list. For Ethereum, also capture the Internal Transactions and ERC-20 token transfers; for Solana, capture the parsed instructions and inner instructions for the theft transaction."
        ],
        "table": {
          "head": [
            "Export",
            "Source"
          ],
          "rows": [
            [
              "Address history CSV",
              "Etherscan, Solscan or wallet app"
            ],
            [
              "Token transfers",
              "Token tab or explorer export"
            ],
            [
              "Internal transactions",
              "Etherscan internal transaction page"
            ],
            [
              "Wallet activity log",
              "Wallet app settings or export"
            ],
            [
              "Exchange statement",
              "Exchange security or statements page"
            ],
            [
              "Phishing site capture",
              "Screenshot with URL and date"
            ]
          ]
        }
      },
      {
        "h": "How to organise it",
        "p": [
          "Create a folder named with the date and a case reference. Add a numbering sheet that maps each file or screenshot to an event in the timeline. Copy the files to a second drive or an offline backup. Do not open and re-save the originals after editing, because the metadata is part of the evidence."
        ]
      },
      {
        "h": "Why the tax record matters",
        "p": [
          "The export also supports your tax position: a theft loss may be deductible or reportable depending on your country. Keep the record of the asset, the amount and the date. Your accountant can use the same file for the tax treatment and the police report."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I export my transaction history after a crypto hack?",
        "a": "Export the address history from the wallet app and from each block explorer as CSV, plus screenshots of the unauthorized transactions. Include the internal transaction and token-transfer pages on Ethereum and the inner-instruction view on Solana. Keep the original files in a dated folder with an index and never edit the originals. The export is useful for the police, the exchange and a tax record of the loss."
      },
      {
        "q": "What if the wallet app has no export button?",
        "a": "Use the block explorer CSV for the same address and screenshot the wallet activity log. The on-chain data is the primary record."
      },
      {
        "q": "Should I redact my other transactions before sending the file?",
        "a": "Give the full relevant history to the police. For a public post or a third-party researcher, you can redact unrelated balances and addresses."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wallet-export-transaction-history-csv.html",
        "t": "How do I export my Solana wallet's transaction history to CSV for taxes or records?",
        "d": "Wallets do not store your full history — they read it from the chain — so an export means paging every signature and transaction for the…"
      },
      {
        "h": "/qa/crypto-portfolio-metamask-export-history.html",
        "t": "How do I export MetaMask transaction history?",
        "d": "MetaMask does not provide a complete built-in CSV export of all on-chain history in every version. You can view activity in MetaMask…"
      },
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      }
    ]
  },
  {
    "slug": "crypto-incident-screenshot-evidence-chain",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "What evidence should I capture before cleaning up after a hack?",
    "shortQ": "Before you reset a device, delete an app or clear browser data, capture the unauthorized transactions, the approval or signature request, the phishing page URL, the chat messages and the wallet activity log. Screenshot with the URL bar and the device date visible. Download the transaction CSV and save copies of emails and texts. Once cleanup removes the data, the evidence may be gone forever.",
    "title": "Evidence to Capture After a Crypto Hack | AutoCat",
    "desc": "Before you reset a device, delete an app or clear browser data, capture the unauthorized transactions, the approval or signature request, the phishing page URL, the chat messages and the wallet…",
    "keywords": "crypto incident screenshot evidence chain, security incident, evidence capture cleaning",
    "lede": "Cleanup erases evidence too. Capture the browser history, the malicious signature and the chat before you wipe anything.",
    "short": [
      {
        "b": "Capture before cleanup.",
        "t": "Reset and app removal delete the local evidence. Cleanup erases evidence too."
      },
      {
        "b": "Show the URL and date.",
        "t": "A screenshot without the address bar is weaker."
      },
      {
        "b": "Save requests and chats.",
        "t": "The malicious signature request is key proof."
      }
    ],
    "blocks": [
      {
        "h": "The evidence checklist",
        "p": [
          "Take screenshots of the wallet's activity page showing the unauthorized transfers, the transaction detail with its hash and the signature request if it is still visible. On a browser, capture the phishing page with the address bar, the page content and any pop-up that asked for a signature. On a phone, screenshot the chat where the person sent the link or instruction."
        ],
        "table": {
          "head": [
            "Evidence",
            "Detail to capture"
          ],
          "rows": [
            [
              "Unauthorized transaction",
              "Hash, chain, time, amount"
            ],
            [
              "Approval or signature",
              "Spender and request screen"
            ],
            [
              "Phishing site",
              "Full URL and screenshot"
            ],
            [
              "Chat conversation",
              "Sender handle, link and instructions"
            ],
            [
              "Wallet activity log",
              "In-app timestamps and device info"
            ],
            [
              "Emails and alerts",
              "Headers and times"
            ]
          ]
        }
      },
      {
        "h": "How to capture it properly",
        "p": [
          "Export the transaction history CSV from the explorer and the wallet if the app supports it. Save the emails from the exchange or wallet provider. Copy the browser history for the relevant time window if you know how. Put everything into a folder and do not edit the files."
        ]
      },
      {
        "h": "What not to do",
        "p": [
          "Do not factory-reset the phone, uninstall the browser, clear the wallet or delete the chat before the evidence is copied. If you already reset the device, the on-chain data still exists and the chat provider may have a copy, but the local phishing page and browser history may be lost."
        ]
      }
    ],
    "faq": [
      {
        "q": "What evidence should I capture before cleaning up after a hack?",
        "a": "Before you reset a device, delete an app or clear browser data, capture the unauthorized transactions, the approval or signature request, the phishing page URL, the chat messages and the wallet activity log. Screenshot with the URL bar and the device date visible. Download the transaction CSV and save copies of emails and texts. Once cleanup removes the data, the evidence may be gone forever."
      },
      {
        "q": "Is a screenshot enough proof of a transaction?",
        "a": "It is supporting evidence. The transaction hash on the blockchain is the primary proof, because anyone can verify it."
      },
      {
        "q": "Can I use the cloud backup of my phone to recover the chats after a reset?",
        "a": "Sometimes if the backup was taken before the hack. That is why you should not rely on a later backup after the attacker may have had access."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      },
      {
        "h": "/qa/crypto-scam-p2p-bank-transfer-screenshot.html",
        "t": "A P2P buyer sent a bank transfer screenshot — should I release the crypto?",
        "d": "No: a screenshot is not a payment — wait until the money appears in your own bank app with the amount and sender name matching the order…"
      },
      {
        "h": "/qa/crypto-malicious-browser-extension-drain.html",
        "t": "How can a malicious browser extension drain a crypto wallet, and what do I do after it happens?",
        "d": "A browser extension can read pages, the clipboard and form input, and on a browser where a hot wallet is unlocked it can swap addresses or…"
      }
    ]
  },
  {
    "slug": "crypto-incident-notify-exchange-stolen-deposit",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I tell an exchange that a deposit came from stolen funds?",
    "shortQ": "Contact the exchange's compliance or fraud team through its official form and give the deposit transaction hash, the receiving address, the amount, the date and your police report number. Explain that the funds were stolen from your wallet and ask the exchange to preserve records and consider a freeze. Attach a one-page timeline and screenshots. Do not expect the exchange to reveal the depositor or refund you immediately.",
    "title": "Telling an Exchange a Deposit Was Stolen | AutoCat",
    "desc": "Contact the exchange's compliance or fraud team through its official form and give the deposit transaction hash, the receiving address, the amount, the date and your police report number.",
    "keywords": "crypto incident notify exchange stolen deposit, security incident, tell exchange deposit",
    "lede": "An exchange can only act on a deposit if it can match the hash to a specific account. Give the compliance team the exact deposit details, not a general story.",
    "short": [
      {
        "b": "Exact deposit hash.",
        "t": "The transaction that sent your funds into the exchange. An exchange can only act on a deposit if it can match the hash to a specific account."
      },
      {
        "b": "Official channel.",
        "t": "Use the fraud or compliance form, not social media."
      },
      {
        "b": "Police reference.",
        "t": "The case number moves the request from a complaint to an investigation."
      }
    ],
    "blocks": [
      {
        "h": "What to send",
        "p": [
          "Find the exchange's fraud, compliance or law-enforcement request page on its official website. Do not use a Telegram or WhatsApp account that claims to be support. Complete the form with your name, the incident date, the theft transaction hash, the deposit address at the exchange and the amount."
        ],
        "table": {
          "head": [
            "Document",
            "Why the exchange needs it"
          ],
          "rows": [
            [
              "Deposit hash",
              "Links the deposit to an account"
            ],
            [
              "Deposit address and chain",
              "Identifies the receiving wallet"
            ],
            [
              "Amount and asset",
              "Matches the transaction"
            ],
            [
              "Theft transaction chain",
              "Shows the funds came from your wallet"
            ],
            [
              "Police report",
              "Official basis for a hold"
            ],
            [
              "Your contact details",
              "For follow-up"
            ]
          ]
        }
      },
      {
        "h": "How the exchange responds",
        "p": [
          "The compliance team will check whether the deposit exists and whether the recipient account still holds the funds. It usually cannot share the customer's identity with you, and it may take days to respond. If the funds have been withdrawn, the exchange can still preserve records for the police."
        ]
      },
      {
        "h": "Following up",
        "p": [
          "Follow up with the police report number and ask the officer to send a formal request through the exchange's law-enforcement portal. A request from the police carries more weight than a victim's email, especially for a freeze or account restriction."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I tell an exchange that a deposit came from stolen funds?",
        "a": "Contact the exchange's compliance or fraud team through its official form and give the deposit transaction hash, the receiving address, the amount, the date and your police report number. Explain that the funds were stolen from your wallet and ask the exchange to preserve records and consider a freeze. Attach a one-page timeline and screenshots. Do not expect the exchange to reveal the depositor or refund you immediately."
      },
      {
        "q": "Can the exchange tell me who received my funds?",
        "a": "Not directly. It can share the account records with law enforcement. A victim usually learns the outcome through the police or a lawyer."
      },
      {
        "q": "What if the exchange says the funds were already withdrawn?",
        "a": "Ask it to preserve the account, IP and withdrawal records and to note the next destination address. That information helps the police follow the money and may support a future claim."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      },
      {
        "h": "/qa/crypto-scam-fake-kyc-deposit-unlock.html",
        "t": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
        "d": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or…"
      }
    ]
  },
  {
    "slug": "crypto-incident-reset-passwords-2fa-after-hack",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Which passwords and 2FA should I reset after a crypto hack?",
    "shortQ": "Reset the passwords on your email, exchange accounts, wallet apps and any site that uses the same password, starting with the email account that controls password resets. Replace SMS 2FA with an authenticator app or a hardware security key, revoke active sessions and check for forwarding rules or new devices. Do the changes from a clean device after checking for malware, not from the device that was compromised.",
    "title": "Passwords and 2FA to Reset After a Crypto Hack | AutoCat",
    "desc": "Reset the passwords on your email, exchange accounts, wallet apps and any site that uses the same password, starting with the email account that controls password resets.",
    "keywords": "crypto incident reset passwords 2fa after hack, security incident, passwords reset crypto",
    "lede": "After a crypto hack, the email account is usually the master key. Changing exchange passwords from a still-infected laptop just hands the new password to the attacker.",
    "short": [
      {
        "b": "Start with email.",
        "t": "The email account can reset every other account. After a crypto hack, the email account is usually the master key."
      },
      {
        "b": "Replace SMS 2FA.",
        "t": "Use an app or hardware key; SMS is vulnerable to SIM swaps."
      },
      {
        "b": "Revoke sessions and rules.",
        "t": "Log out all devices and check mail forwards."
      }
    ],
    "blocks": [
      {
        "h": "The order to change",
        "p": [
          "Change the password of the email account first, then the exchange, then the wallet and any finance-related site. Use a password manager to generate unique passwords rather than reusing one. Sign out all active sessions and revoke app passwords and OAuth tokens. Check for hidden forwarding rules, filters or a recovery email that you do not recognise."
        ],
        "table": {
          "head": [
            "Account",
            "Action"
          ],
          "rows": [
            [
              "Email",
              "New password, app 2FA, remove forwarding rules"
            ],
            [
              "Exchange",
              "New password, withdraw whitelist review, new 2FA"
            ],
            [
              "Wallet app",
              "New seed/wallet if compromised, reinstall app"
            ],
            [
              "Cloud storage",
              "New password, check shared links and sessions"
            ],
            [
              "Phone carrier",
              "Port-out PIN or SIM lock"
            ],
            [
              "Browser",
              "Remove unknown extensions and clear sessions"
            ]
          ]
        }
      },
      {
        "h": "What to check beyond passwords",
        "p": [
          "Turn on app-based two-factor authentication or a hardware security key for email and exchanges. Remove or reset the authenticator method if the attacker had access to the old phone or seed. If you use SMS as a fallback, ask the carrier to add a port-out PIN or a number-lock."
        ]
      },
      {
        "h": "Clean device first",
        "p": [
          "Do all of this from a device you trust. If the compromised device had malware, changing passwords on it exposes the new ones. Scan the device or use another phone or computer. After cleaning, check the account's login history for anything you do not recognise."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which passwords and 2FA should I reset after a crypto hack?",
        "a": "Reset the passwords on your email, exchange accounts, wallet apps and any site that uses the same password, starting with the email account that controls password resets. Replace SMS 2FA with an authenticator app or a hardware security key, revoke active sessions and check for forwarding rules or new devices. Do the changes from a clean device after checking for malware, not from the device that was compromised."
      },
      {
        "q": "Is changing a password enough after a seed phrase leak?",
        "a": "No. A seed phrase is not a password. If the seed leaked, the wallet itself must be abandoned even if every login password is changed."
      },
      {
        "q": "Why check email forwarding rules?",
        "a": "An attacker with email access can add a forwarding rule that copies your messages to them and hide it from the inbox. Remove any rule you did not create."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bybit-2fa-lost-reset.html",
        "t": "How do I reset Bybit 2FA if I lost my authenticator or phone?",
        "d": "Bybit resets 2FA only through its official identity-verification recovery flow and freezes withdrawals during the review"
      },
      {
        "h": "/qa/crypto-okx-2fa-reset-withdrawal-24h.html",
        "t": "Why is my OKX withdrawal suspended for 24 hours after I changed security settings?",
        "d": "OKX places a 24-hour withdrawal suspension after sensitive security changes such as resetting the password or 2FA, changing the linked…"
      },
      {
        "h": "/qa/crypto-cex-2fa-backup-codes-lost.html",
        "t": "I lost my authenticator and the 2FA backup codes — can I recover my exchange account?",
        "d": "Yes, but only through the exchange's official 2FA reset process: you open a recovery request from inside the login page, verify identity…"
      }
    ]
  },
  {
    "slug": "crypto-incident-reinstall-browser-profile-malware",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Is reinstalling my browser or wallet extension enough after malware?",
    "shortQ": "Reinstalling the wallet extension without clearing the browser profile or checking the system for malware may leave the attacker in place. A malicious extension or clipboard hijacker can survive a wallet reinstall. Remove unknown extensions, reset the browser profile, scan the device with a reputable antivirus and change passwords from a clean device. If a seed phrase was exposed, create a new wallet rather than reinstalling the old one.",
    "title": "Reinstalling a Browser or Wallet After Malware | AutoCat",
    "desc": "Reinstalling the wallet extension without clearing the browser profile or checking the system for malware may leave the attacker in place.",
    "keywords": "crypto incident reinstall browser profile malware, security incident, reinstalling browser wallet",
    "lede": "A fresh extension on an infected browser is still an infected wallet. The malware is usually not inside the wallet, but behind it.",
    "short": [
      {
        "b": "Reinstall does not clean the device.",
        "t": "Malicious extensions or clipboard tools remain after a wallet reinstall."
      },
      {
        "b": "New seed is needed.",
        "t": "If the seed was exposed, restoring the same wallet brings the risk back."
      },
      {
        "b": "Use another device.",
        "t": "Change passwords and seed from a clean computer or phone."
      }
    ],
    "blocks": [
      {
        "h": "What to clean on the browser",
        "p": [
          "Open the browser's extension page and remove anything you do not recognise, especially extensions with permissions to read and change all website data. Reset the browser profile to a fresh one. Check the startup pages, search engine and proxy settings for changes you did not make."
        ],
        "table": {
          "head": [
            "Check",
            "What to do"
          ],
          "rows": [
            [
              "Extensions",
              "Remove unknown; check all-site permissions"
            ],
            [
              "Browser profile",
              "Reset or create a new one"
            ],
            [
              "Clipboard",
              "Copy a test address and compare"
            ],
            [
              "Remote access",
              "Remove AnyDesk or screen sharing you did not install"
            ],
            [
              "Antivirus",
              "Full scan and update"
            ],
            [
              "Seed",
              "Replace if it was ever exposed to the infected device"
            ]
          ]
        }
      },
      {
        "h": "What to check on the computer",
        "p": [
          "Run a full scan with a reputable security tool. Check for suspicious scheduled tasks, installed programs and remote-access tools such as screen-sharing software you did not install. A clipboard hijacker can be a small program, not an extension, so test by copying a known address and comparing it before sending anything."
        ]
      },
      {
        "h": "When to replace the wallet",
        "p": [
          "If the seed phrase was entered on a website, stored digitally or the device had malware for a while, assume it is compromised. Create a new wallet on a clean device. Reinstalling the extension and restoring the old seed is a common and dangerous mistake."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is reinstalling my browser or wallet extension enough after malware?",
        "a": "Reinstalling the wallet extension without clearing the browser profile or checking the system for malware may leave the attacker in place. A malicious extension or clipboard hijacker can survive a wallet reinstall. Remove unknown extensions, reset the browser profile, scan the device with a reputable antivirus and change passwords from a clean device. If a seed phrase was exposed, create a new wallet rather than reinstalling the old one."
      },
      {
        "q": "Does resetting the browser delete my wallet funds?",
        "a": "No. Wallet funds live on the blockchain, not in the browser. Resetting the browser deletes local data, so make sure you have the seed phrase before you wipe a wallet you still trust."
      },
      {
        "q": "How can I tell if my clipboard was hijacked?",
        "a": "Copy a known address into a text editor and compare it. A hijacker swaps the copied address for the attacker's when you paste a crypto address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-browser-cpu-cryptojacking.html",
        "t": "Why is my browser using 100% CPU on some websites — is it mining crypto?",
        "d": "In-browser cryptojacking runs a JavaScript miner in a page or an extension, usually to mine Monero with your CPU: the tab pegs one core…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-wallet-unsupported-extension.html",
        "t": "Why does my wallet or DEX refuse a Token-2022 token with extensions?",
        "d": "Wallets and DEXes must explicitly support the Token-2022 program and understand each extension. Older tools only query the classic Token…"
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or…"
      }
    ]
  },
  {
    "slug": "crypto-incident-revoke-walletconnect-sessions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I revoke WalletConnect sessions after a compromise?",
    "shortQ": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the time of the loss. A WalletConnect session lets a dApp request signatures from your wallet; it cannot move funds without a signature, but a malicious connection can keep asking. Also revoke token approvals and review any active sessions on the dApp side, and delete the session in the dApp if it still shows your address.",
    "title": "Revoking WalletConnect Sessions After a Hack | AutoCat",
    "desc": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the time of the loss.",
    "keywords": "crypto incident revoke walletconnect sessions, security incident, revoke walletconnect sessions",
    "lede": "WalletConnect is a remote control for signing requests. Cutting the session stops the dApp from asking, though existing approvals must still be revoked separately.",
    "short": [
      {
        "b": "Disconnect unknown sessions.",
        "t": "A live session can keep requesting signatures. WalletConnect is a remote control for signing requests."
      },
      {
        "b": "Revoke approvals separately.",
        "t": "Disconnecting does not cancel a token allowance already granted."
      },
      {
        "b": "Check the dApp side.",
        "t": "Remove the connected wallet from the app's settings too."
      }
    ],
    "blocks": [
      {
        "h": "What a WalletConnect session is",
        "p": [
          "WalletConnect pairs a wallet with a dApp through a session topic. The dApp can send transaction and signature requests to the wallet while the session is live. A session cannot move funds without your approval, but a compromised or malicious dApp can keep sending requests designed to look familiar."
        ],
        "table": {
          "head": [
            "Wallet",
            "Where to disconnect"
          ],
          "rows": [
            [
              "Phantom",
              "Settings, Connected apps"
            ],
            [
              "MetaMask",
              "Settings, Connected sites"
            ],
            [
              "Trust Wallet",
              "Settings, WalletConnect sessions"
            ],
            [
              "Rabby",
              "Connected sites"
            ],
            [
              "WalletConnect App",
              "Sessions list"
            ]
          ]
        }
      },
      {
        "h": "How to disconnect in each wallet",
        "p": [
          "In Phantom, open Settings and Connected Apps or the browser's connected sites list; in MetaMask, use the connected sites menu; in Trust Wallet and other mobile wallets, check WalletConnect sessions in settings. Disconnect every session you do not recognise and any session from the day of compromise. If the dApp has an account page, disconnect there as well."
        ]
      },
      {
        "h": "What to do after revoking",
        "p": [
          "After disconnecting, revoke any token approvals the dApp received. If a signature request is pending, reject it. Consider pairing again only after you have verified the dApp URL and the contract address. A hardware wallet with clear signing is safer for new dApps."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I revoke WalletConnect sessions after a compromise?",
        "a": "Open the wallet's WalletConnect or connected-apps list and disconnect every session you do not recognise, especially any opened around the time of the loss. A WalletConnect session lets a dApp request signatures from your wallet; it cannot move funds without a signature, but a malicious connection can keep asking. Also revoke token approvals and review any active sessions on the dApp side, and delete the session in the dApp if it still shows your address."
      },
      {
        "q": "Can a WalletConnect session alone drain my wallet?",
        "a": "No. It needs you to sign a transaction or an approval. That is why a drain from a connection still involved a signature."
      },
      {
        "q": "Does disconnecting revoke an approval I already gave?",
        "a": "No. Disconnecting ends the session, not the token allowance. Use an approval checker to revoke the allowance on-chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-walletconnect-unknown-dapp-request.html",
        "t": "Is a WalletConnect request from an unknown dApp safe to approve?",
        "d": "WalletConnect pairs a wallet with a dApp by QR code or deep link, and the wallet shows the dApp name, domain and icon before connecting…"
      },
      {
        "h": "/qa/solana-walletconnect-session-expired-qr.html",
        "t": "Why does WalletConnect say “session expired” or show a QR code that won't work?",
        "d": "A QR pairing lives 5 minutes and a session 7 days, by default"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-incident-seed-phrase-leaked-what-to-do",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My seed phrase is leaked — what should I do right now?",
    "shortQ": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it immediately, starting with the largest balances. Do not import the leaked seed anywhere or use any app that claims to recover or protect it. Revoke approvals where possible and watch the old address for unauthorized transfers. If funds are already gone, report to the police and the exchanges.",
    "title": "Seed Phrase Leaked: Immediate Recovery Steps | AutoCat",
    "desc": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it immediately, starting with the largest balances.",
    "keywords": "crypto incident seed phrase leaked what to do, security incident, seed phrase leaked",
    "lede": "A leaked seed is a copy of your keys. There is no way to invalidate it on most chains, so speed of moving to a new wallet is everything.",
    "short": [
      {
        "b": "Assume it is stolen already.",
        "t": "The attacker may not have used it yet, but they can. A leaked seed is a copy of your keys."
      },
      {
        "b": "New seed, clean device.",
        "t": "Create a fresh wallet and transfer all assets."
      },
      {
        "b": "Never reuse the words.",
        "t": "No password change protects a leaked seed."
      }
    ],
    "blocks": [
      {
        "h": "The first hour",
        "p": [
          "Create the new wallet on a different device or a hardware wallet. Transfer the assets from the compromised wallet one by one, starting with the most valuable. If the wallet holds tokens on several chains, move them all. For staking or locked positions, check the exit process; the attacker can claim rewards or unstake if they get there first."
        ],
        "table": {
          "head": [
            "Action",
            "Timing"
          ],
          "rows": [
            [
              "Create new wallet on clean device",
              "Immediately"
            ],
            [
              "Move liquid assets",
              "Immediately, largest first"
            ],
            [
              "Revoke approvals on old wallet",
              "As soon as a clean tool is available"
            ],
            [
              "Record the leaked address",
              "For monitoring and police report"
            ],
            [
              "If funds already moved",
              "Report and trace"
            ]
          ]
        }
      },
      {
        "h": "If funds have already moved",
        "p": [
          "If the assets are already gone, you are in a trace and report situation. Collect the transaction hashes and destination addresses and contact exchanges and stablecoin issuers. Do not send a second transfer to a wallet asking for a fee to help you recover."
        ]
      },
      {
        "h": "After the move",
        "p": [
          "After the move, stop using the leaked seed for anything. Do not keep it as a backup of the new wallet. If the seed was shared with a friend or family member, tell them to move their funds too, because they may have used the same words."
        ]
      }
    ],
    "faq": [
      {
        "q": "My seed phrase is leaked — what should I do right now?",
        "a": "Treat the wallet as already compromised. On a clean device, create a new wallet with a brand-new seed phrase and move every asset to it immediately, starting with the largest balances. Do not import the leaked seed anywhere or use any app that claims to recover or protect it. Revoke approvals where possible and watch the old address for unauthorized transfers. If funds are already gone, report to the police and the exchanges."
      },
      {
        "q": "Can I add a passphrase to the leaked seed to save it?",
        "a": "No. The passphrase only derives another wallet from the same leaked seed, and an attacker who knows the scheme may try common passphrases. Start a new wallet."
      },
      {
        "q": "What if the leaked seed also controls an ENS name or domain?",
        "a": "Move the name to a new address if the registrar allows it. The attacker could try to sell or change the records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      },
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      },
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      }
    ]
  },
  {
    "slug": "crypto-incident-hardware-wallet-reset-after-phishing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Should I reset my hardware wallet after a phishing approval?",
    "shortQ": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised; you need to revoke the approval and stop using the site. If you typed the seed phrase into a phishing page, a computer or a fake setup screen, or the device was bought used, reset it and generate a new seed on the device. A reset alone does not help if the seed has leaked.",
    "title": "Hardware Wallet Reset After a Phishing Approval | AutoCat",
    "desc": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised; you need to revoke the approval and stop using the site.",
    "keywords": "crypto incident hardware wallet reset after phishing, security incident, reset hardware wallet",
    "lede": "A hardware wallet protects the key, not your judgment. A bad approval needs revoking; a leaked seed needs a brand new wallet.",
    "short": [
      {
        "b": "Bad approval first.",
        "t": "A signed approval can be revoked; the device may still be fine."
      },
      {
        "b": "Leaked seed needs a new one.",
        "t": "Reset the device and generate a brand-new seed."
      },
      {
        "b": "Never type the seed.",
        "t": "A hardware wallet's words should stay on the device or paper."
      }
    ],
    "blocks": [
      {
        "h": "Was the seed exposed?",
        "p": [
          "Decide what the attacker actually got. If you signed a transaction or approval on the hardware screen and the device still asks you to confirm every transaction, the private keys remain inside the device. Revoke the approval with a clean wallet and avoid the dApp. Check the account for other approvals too."
        ],
        "table": {
          "head": [
            "Situation",
            "Device safe?"
          ],
          "rows": [
            [
              "Signed a bad token approval",
              "Yes; revoke approval"
            ],
            [
              "Typed seed on a website",
              "No; reset and new seed"
            ],
            [
              "Bought a used device",
              "Assume no; reset and new seed"
            ],
            [
              "Device shows a pre-filled seed card",
              "No; return or reset and new seed"
            ],
            [
              "Phishing asked for the seed on the device screen",
              "Usually safe if you never confirmed or typed the words"
            ]
          ]
        }
      },
      {
        "h": "What to do about a malicious approval",
        "p": [
          "If the seed phrase was entered into a computer, a phishing site or a fake wallet setup, or you wrote it into an app that asked for it, the device's secret is exposed. A reset and a new seed generated on the device is the only safe path. Do not restore the old seed."
        ]
      },
      {
        "h": "When a factory reset is justified",
        "p": [
          "A reset is also sensible if the device came from an unknown seller, the packaging was tampered with or the seed card was pre-filled. When resetting, verify the firmware is genuine through the official app and generate the new seed yourself."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I reset my hardware wallet after a phishing approval?",
        "a": "If you only signed a malicious token approval with the hardware wallet and the seed never left the device, the device is not compromised; you need to revoke the approval and stop using the site. If you typed the seed phrase into a phishing page, a computer or a fake setup screen, or the device was bought used, reset it and generate a new seed on the device. A reset alone does not help if the seed has leaked."
      },
      {
        "q": "Does resetting the Ledger or Trezor delete my coins?",
        "a": "No. Coins live on the blockchain. The reset erases the device's seed; if you have the recovery phrase you could restore it, but do that only when the phrase is safe."
      },
      {
        "q": "Can a malicious approval be revoked with the hardware wallet?",
        "a": "Yes, you can sign the revoke transaction on the device. Check that the device screen shows the token contract and the spender you intend to reset."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      },
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      },
      {
        "h": "/qa/solana-phantom-hardware-ledger-usb-hid.html",
        "t": "Why won't Phantom detect my Ledger over USB (HID) on Chrome or Firefox?",
        "d": "Phantom talks to a Ledger through the browser's WebHID API, so it needs a Chromium browser, the Solana app open on the device and…"
      }
    ]
  },
  {
    "slug": "crypto-incident-fake-ledger-live-app-cleanup",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "What do I do after installing a fake Ledger Live or Trezor app?",
    "shortQ": "Disconnect the device from the internet, do not enter the recovery phrase or confirm any transaction in the fake app, and check the app came from the official source. If you typed the seed phrase into the fake app, treat the wallet as compromised, reset the hardware wallet and generate a new seed on the genuine app. Report the fake download to the platform and the hardware maker, and preserve the installer as evidence.",
    "title": "After Installing a Fake Ledger Live or Trezor App | AutoCat",
    "desc": "Disconnect the device from the internet, do not enter the recovery phrase or confirm any transaction in the fake app, and check the app came from the official source.",
    "keywords": "crypto incident fake ledger live app cleanup, security incident, installing fake ledger",
    "lede": "A fake hardware-wallet app rarely breaks the device. It steals the seed when you type it into the fake setup screen.",
    "short": [
      {
        "b": "Never type the seed.",
        "t": "The real app never asks for the recovery phrase on the computer."
      },
      {
        "b": "Check the source.",
        "t": "Download only from the maker's official site or app store."
      },
      {
        "b": "Seed typed = new wallet.",
        "t": "Reset the device and generate a new seed."
      }
    ],
    "blocks": [
      {
        "h": "What the fake app does",
        "p": [
          "A fake Ledger Live or Trezor Suite app is usually a phishing download advertised through search ads or a fake website. It shows a familiar interface and asks you to 'restore' or 'verify' your wallet by typing the 24-word recovery phrase. The genuine Ledger Live and Trezor Suite never ask for the seed phrase on the computer to connect or update."
        ],
        "table": {
          "head": [
            "Situation",
            "Action"
          ],
          "rows": [
            [
              "Installed but no seed entered",
              "Uninstall, scan, verify device"
            ],
            [
              "Typed the seed phrase",
              "Reset device, new seed, move funds"
            ],
            [
              "Approved a transaction in the fake app",
              "Revoke and treat wallet as compromised"
            ],
            [
              "Fake app came from an app store",
              "Report the listing"
            ],
            [
              "Device shows genuine check screen",
              "Verify via the official app"
            ]
          ]
        }
      },
      {
        "h": "If you already entered the seed",
        "p": [
          "If you typed the phrase, the attacker has it. Create a new seed on the hardware wallet after a factory reset using the genuine app, move the funds to the new accounts and stop using the old accounts. If you only installed the app and never entered the seed, uninstall it, scan the computer and reset your device passwords."
        ]
      },
      {
        "h": "Cleaning up",
        "p": [
          "Check the official Ledger or Trezor website for how to verify a genuine app and a genuine device. Report the fake download to the browser or app store and the hardware vendor's security team. Keep a screenshot of the download page and the file name for the police report."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do I do after installing a fake Ledger Live or Trezor app?",
        "a": "Disconnect the device from the internet, do not enter the recovery phrase or confirm any transaction in the fake app, and check the app came from the official source. If you typed the seed phrase into the fake app, treat the wallet as compromised, reset the hardware wallet and generate a new seed on the genuine app. Report the fake download to the platform and the hardware maker, and preserve the installer as evidence."
      },
      {
        "q": "Can Ledger Live be used to restore a wallet by entering the seed?",
        "a": "Ledger Live does not ask for the recovery phrase to use the device. Restoring a phrase is only a recovery step done on the device when replacing a lost device, and you should still not type the phrase into a computer."
      },
      {
        "q": "If I only downloaded the fake app but did not open it, am I safe?",
        "a": "Delete it and run a scan. The risk is the seed entry, so if you never entered it and never approved a transaction, your seed is likely still safe."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      },
      {
        "h": "/qa/solana-ledger-solana-app-update-required.html",
        "t": "Why does Phantom or Solflare say the Ledger Solana app must be updated?",
        "d": "The Ledger device runs a separate Solana app whose version has to match what the wallet integration expects; an older app rejects the…"
      },
      {
        "h": "/qa/crypto-ledger-live-synchronization-error.html",
        "t": "How do I fix a Ledger Live synchronization error?",
        "d": "A sync error means Ledger Live cannot fetch your accounts from its blockchain explorers, not that your funds are gone"
      }
    ]
  },
  {
    "slug": "crypto-incident-remove-malicious-chrome-extension",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I find and remove a malicious browser extension?",
    "shortQ": "Open the browser's extensions page and review every extension, especially any with permission to read and change all data on websites, to access the clipboard or to run in the background. Remove anything you do not recognise or no longer use. Then change passwords and wallet access from a clean device, revoke approvals made while the extension was active and reset the browser profile. A wallet extension itself should be reinstalled only from the official store.",
    "title": "Remove a Malicious Crypto Browser Extension | AutoCat",
    "desc": "Open the browser's extensions page and review every extension, especially any with permission to read and change all data on websites, to access the clipboard or to run in the background.",
    "keywords": "crypto incident remove malicious chrome extension, security incident, find remove malicious",
    "lede": "A malicious extension sees every page and can alter an address or a wallet prompt. It is one of the easiest ways for a drainer to reach a browser wallet without a phishing site.",
    "short": [
      {
        "b": "Review all extensions.",
        "t": "Look for broad site access, clipboard and background permissions."
      },
      {
        "b": "Remove the unknown.",
        "t": "Uninstall and reset the browser profile."
      },
      {
        "b": "Change from another device.",
        "t": "Passwords and seed entries on the infected browser are exposed."
      }
    ],
    "blocks": [
      {
        "h": "How a malicious extension works",
        "p": [
          "Browser extensions run inside the pages you visit. One with permission to read and change data on all sites can read a web wallet, change the address you copied, or swap the destination address on a transaction request. It can be installed by the user from a fake store page or added by another program."
        ],
        "table": {
          "head": [
            "Extension permission",
            "Risk"
          ],
          "rows": [
            [
              "Read and change all site data",
              "Can see and alter wallet pages"
            ],
            [
              "Clipboard access",
              "Can replace copied addresses"
            ],
            [
              "Background service",
              "Can run when the page is closed"
            ],
            [
              "WebRequest",
              "Can redirect requests or inject scripts"
            ],
            [
              "Unknown developer",
              "Higher risk of a later malicious update"
            ]
          ]
        }
      },
      {
        "h": "How to audit your extensions",
        "p": [
          "Go to the extensions page in Chrome, Edge or Brave and list every item. Review the permissions and the install date. Remove extensions you do not recognise and those you no longer use. Look for anything installed around the time of the loss, and check the browser profile for additional users that you did not create."
        ]
      },
      {
        "h": "After removal",
        "p": [
          "After removing the extension, reset the browser profile. Change passwords and review approvals from a clean device. If the seed was stored in the browser's password manager or in a note, treat it as exposed. Report the extension to the browser's store abuse team and keep the extension ID as evidence."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find and remove a malicious browser extension?",
        "a": "Open the browser's extensions page and review every extension, especially any with permission to read and change all data on websites, to access the clipboard or to run in the background. Remove anything you do not recognise or no longer use. Then change passwords and wallet access from a clean device, revoke approvals made while the extension was active and reset the browser profile. A wallet extension itself should be reinstalled only from the official store."
      },
      {
        "q": "Can an extension drain a hardware wallet?",
        "a": "It can change the address or the transaction details shown in the browser, but the hardware screen shows the device's own reading. Always verify the address and contract on the hardware screen."
      },
      {
        "q": "How can I check whether an extension changed my address?",
        "a": "Copy an address and compare it in a text editor before confirming. If it changes after copying, the clipboard or extension is hijacking the address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-malicious-browser-extension-drain.html",
        "t": "How can a malicious browser extension drain a crypto wallet, and what do I do after it happens?",
        "d": "A browser extension can read pages, the clipboard and form input, and on a browser where a hot wallet is unlocked it can swap addresses or…"
      },
      {
        "h": "/qa/solana-phantom-browser-extension-freeze.html",
        "t": "Why does my Phantom browser extension freeze or make the whole browser unresponsive?",
        "d": "A Phantom tab frozen mid-connect is usually the extension's background worker stuck or waiting on a wallet request; a corrupted extension…"
      },
      {
        "h": "/qa/chrome-extension-corrupted-could-not-load-manifest.html",
        "t": "How do I fix a corrupted Chrome extension or 'Could not load manifest'?",
        "d": "Corrupted extension and manifest load errors in Chrome"
      }
    ]
  },
  {
    "slug": "crypto-incident-clipboard-hijacker-check",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I check my computer for a crypto clipboard hijacker?",
    "shortQ": "Copy a wallet address you know into a plain text editor and compare it character by character with the original. A clipboard hijacker replaces the copied address with the attacker's when it detects a crypto address pattern. Check the extension list, run a malware scan, review startup programs and remove unknown apps. Until the device is clean, confirm every receiving address on a hardware wallet screen or a second device.",
    "title": "Checking for a Crypto Clipboard Hijacker | AutoCat",
    "desc": "Copy a wallet address you know into a plain text editor and compare it character by character with the original.",
    "keywords": "crypto incident clipboard hijacker check, security incident, check computer crypto",
    "lede": "A clipboard hijacker only needs to change one address. It lives in the background and waits for your copy.",
    "short": [
      {
        "b": "Test with a known address.",
        "t": "Copy it, paste into a text editor and compare. A clipboard hijacker only needs to change one address."
      },
      {
        "b": "Check startup and extensions.",
        "t": "The hijacker is often a small program or an extension."
      },
      {
        "b": "Verify on the device.",
        "t": "A hardware screen or a second phone shows the real address."
      }
    ],
    "blocks": [
      {
        "h": "How the hijacker works",
        "p": [
          "Clipboard hijackers monitor the clipboard for strings that look like Bitcoin, Ethereum or Solana addresses. When you copy an address for a withdrawal, they replace it with one the attacker controls. They are often bundled with a fake utility or a 'free' program rather than spread as a standalone virus."
        ],
        "table": {
          "head": [
            "Check",
            "What to look for"
          ],
          "rows": [
            [
              "Clipboard test",
              "Copied address changes on paste"
            ],
            [
              "Browser extensions",
              "Unknown clipboard or all-site permissions"
            ],
            [
              "Startup programs",
              "New or unsigned entries"
            ],
            [
              "Installed apps",
              "Recently installed utilities"
            ],
            [
              "Antivirus scan",
              "Detection or quarantined item"
            ]
          ]
        }
      },
      {
        "h": "How to find it",
        "p": [
          "Copy a known wallet address from your own document into a text editor and compare it. Repeat for each chain you use. Open the extension list, the startup apps list and the installed programs, and remove anything you do not recognise. A full antivirus scan helps but is not guaranteed to catch a new sample."
        ]
      },
      {
        "h": "How to protect future transfers",
        "p": [
          "Until the machine is clean, verify every address on a separate device, a hardware wallet screen or the official wallet app. If you already sent a transfer to a pasted address, the funds are with the attacker's wallet and you need a tracing report and a police complaint."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check my computer for a crypto clipboard hijacker?",
        "a": "Copy a wallet address you know into a plain text editor and compare it character by character with the original. A clipboard hijacker replaces the copied address with the attacker's when it detects a crypto address pattern. Check the extension list, run a malware scan, review startup programs and remove unknown apps. Until the device is clean, confirm every receiving address on a hardware wallet screen or a second device."
      },
      {
        "q": "If the clipboard test passes, is the machine clean?",
        "a": "It may simply not have triggered yet. Check extensions and startup programs and be careful with large transfers."
      },
      {
        "q": "Can a clipboard hijacker affect a phone?",
        "a": "It can occur on phones through malicious apps or keyboard apps, though it is more common on desktop. Verify addresses on a second screen."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-clipboard-hijacker-malware-address.html",
        "t": "Why did my crypto go to a different address than the one I copied?",
        "d": "A clipboard hijacker is malware that watches the clipboard and swaps any crypto address for the attacker's; the replacement is a valid…"
      },
      {
        "h": "/qa/crypto-malicious-browser-extension-drain.html",
        "t": "How can a malicious browser extension drain a crypto wallet, and what do I do after it happens?",
        "d": "A browser extension can read pages, the clipboard and form input, and on a browser where a hot wallet is unlocked it can swap addresses or…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      }
    ]
  },
  {
    "slug": "crypto-incident-sim-swap-account-lockdown",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "After a SIM swap, how do I lock my crypto accounts?",
    "shortQ": "Contact your mobile carrier immediately to recover the number and ask for a port-out block, then secure your email account first because it controls password resets. Change the exchange password, remove SMS 2FA in favour of an authenticator app or hardware key, revoke sessions and check for new withdrawal addresses or API keys. File a police report and tell the exchange about any unauthorized withdrawal so it can freeze the destination.",
    "title": "SIM-Swap Lockdown: Securing Accounts After the Port | AutoCat",
    "desc": "Contact your mobile carrier immediately to recover the number and ask for a port-out block, then secure your email account first because it controls password resets.",
    "keywords": "crypto incident sim swap account lockdown, security incident, swap lock crypto",
    "lede": "Once the attacker owns your number, every SMS code is theirs. Lock the number, secure the email, then rebuild 2FA on the exchange.",
    "short": [
      {
        "b": "Call the carrier first.",
        "t": "Recover the number and add a port-out PIN. Once the attacker owns your number, every SMS code is theirs."
      },
      {
        "b": "Email before exchange.",
        "t": "The email account can reset every other login."
      },
      {
        "b": "Kill SMS 2FA.",
        "t": "Move to an authenticator app or hardware security key."
      }
    ],
    "blocks": [
      {
        "h": "The first calls",
        "p": [
          "Call your carrier from a number other than the stolen one and ask for the port to be reversed and a number lock or port-out PIN added. Ask for a written record of the swap: the date, the time and the receiving carrier. Change the password on your carrier account too."
        ],
        "table": {
          "head": [
            "Account",
            "Action"
          ],
          "rows": [
            [
              "Mobile carrier",
              "Reverse port, add port-out PIN"
            ],
            [
              "Email",
              "New password, app 2FA, remove forwards"
            ],
            [
              "Exchange",
              "New password, remove SMS, new authenticator"
            ],
            [
              "Withdrawals",
              "Review whitelist and recent withdrawals"
            ],
            [
              "API keys",
              "Revoke and recreate with limits"
            ],
            [
              "Police",
              "File report with the carrier record"
            ]
          ]
        }
      },
      {
        "h": "The account changes",
        "p": [
          "Then secure your email: new password, app-based 2FA, revoke sessions and check for forwarding rules or recovery addresses. On each exchange, reset the password, remove SMS 2FA, add an authenticator or hardware key, review the withdrawal address whitelist and revoke API keys you do not recognise."
        ]
      },
      {
        "h": "Checking what the attacker did",
        "p": [
          "Check the account's login history and transaction records for the period of the swap. If funds were withdrawn, give the hashes and destination addresses to the exchange's fraud team and file a police report. A fast freeze request at the receiving exchange is the best chance to hold the funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "After a SIM swap, how do I lock my crypto accounts?",
        "a": "Contact your mobile carrier immediately to recover the number and ask for a port-out block, then secure your email account first because it controls password resets. Change the exchange password, remove SMS 2FA in favour of an authenticator app or hardware key, revoke sessions and check for new withdrawal addresses or API keys. File a police report and tell the exchange about any unauthorized withdrawal so it can freeze the destination."
      },
      {
        "q": "Can the exchange undo an SMS-2FA withdrawal?",
        "a": "Some exchanges can freeze the destination or delay a withdrawal if alerted quickly, but a completed withdrawal to a self-hosted wallet cannot be reversed. Speed is essential."
      },
      {
        "q": "Why is an authenticator app safer than SMS?",
        "a": "The code is generated on your device and not sent through the mobile network. A SIM-swap attacker cannot receive it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-trade-to-coin-swap.html",
        "t": "Is a coin-to-coin swap taxed in Korea?",
        "d": "Yes, once the virtual asset tax starts, exchanging one virtual asset for another is treated as a transfer and is taxable. The gain is…"
      },
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      }
    ]
  },
  {
    "slug": "crypto-incident-email-hacked-exchange-account",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My email is hacked and linked to my exchange account — what now?",
    "shortQ": "Regain control of the email first from a clean device: change the password, revoke sessions, check forwarding rules and add app-based 2FA. Then log into each exchange account, change the password, remove SMS 2FA, review withdrawal addresses and API keys and disable withdrawals if you see anything unusual. An email account can reset exchange passwords, so do not change exchange settings while the mailbox is still controlled by someone else.",
    "title": "Email Hacked With Crypto Exchange Linked: Steps | AutoCat",
    "desc": "Regain control of the email first from a clean device: change the password, revoke sessions, check forwarding rules and add app-based 2FA.",
    "keywords": "crypto incident email hacked exchange account, security incident, email hacked linked",
    "lede": "The email is the root key. If the attacker still has it, any exchange password you change can be reset again.",
    "short": [
      {
        "b": "Email first, then exchange.",
        "t": "A mailbox that is still hijacked can reset your new passwords."
      },
      {
        "b": "Check rules and sessions.",
        "t": "Hidden forwards and active sessions keep the attacker in."
      },
      {
        "b": "Pause withdrawals.",
        "t": "Freeze or disable withdrawals while you review the account."
      }
    ],
    "blocks": [
      {
        "h": "Take back the mailbox",
        "p": [
          "From a clean device, reset the email password and sign out of all sessions. Review forwarding rules, filters and delegated access. Check the recovery phone and backup email address. Turn on app-based two-factor authentication and remove any app password or OAuth connection you do not use."
        ],
        "table": {
          "head": [
            "Email setting",
            "What to check"
          ],
          "rows": [
            [
              "Forwarding and filters",
              "Rules sending mail to another address"
            ],
            [
              "Recovery phone and email",
              "Changed to the attacker's details"
            ],
            [
              "Active sessions",
              "Sign out every device"
            ],
            [
              "App passwords and OAuth",
              "Revoke unknown connections"
            ],
            [
              "Exchange login history",
              "New IPs or devices"
            ],
            [
              "Withdrawal whitelist",
              "Added or changed addresses"
            ]
          ]
        }
      },
      {
        "h": "Secure the exchange accounts",
        "p": [
          "Then sign in to each exchange. If the email is back under your control, change the exchange password and 2FA. Review the withdrawal whitelist, API keys, login history and recent transactions. If the exchange lets you temporarily disable withdrawals, do so until the review is complete."
        ]
      },
      {
        "h": "Check what the attacker read or changed",
        "p": [
          "Email access can expose password-reset links, statements and private messages. Check sent items and trash for messages the attacker sent to the exchange. Notify your contacts not to trust messages from the account and report the compromise to the email provider."
        ]
      }
    ],
    "faq": [
      {
        "q": "My email is hacked and linked to my exchange account — what now?",
        "a": "Regain control of the email first from a clean device: change the password, revoke sessions, check forwarding rules and add app-based 2FA. Then log into each exchange account, change the password, remove SMS 2FA, review withdrawal addresses and API keys and disable withdrawals if you see anything unusual. An email account can reset exchange passwords, so do not change exchange settings while the mailbox is still controlled by someone else."
      },
      {
        "q": "Should I close the email account entirely?",
        "a": "If you cannot regain control, create a new email, move the exchange accounts to it and close the old one. Do not leave an exchange password reset tied to a mailbox you do not control."
      },
      {
        "q": "Can the attacker recover the email again after I change the password?",
        "a": "If a recovery address or phone number is still theirs or an app password remains, yes. Remove every recovery path and session."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-incident-freeze-exchange-account-during-attack",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I freeze my exchange account during an attack?",
    "shortQ": "Use the exchange's emergency security options: disable withdrawals, sign out all devices, change the password and contact support through the official in-app chat or help center. If the attacker is withdrawing now, call the exchange's security line if one is listed and ask for an emergency hold. Give the account email, transaction hashes and a police report number, and check whether the attacker added a withdrawal address or API key.",
    "title": "Freezing an Exchange Account During an Attack | AutoCat",
    "desc": "Use the exchange's emergency security options: disable withdrawals, sign out all devices, change the password and contact support through the official in-app chat or help center.",
    "keywords": "crypto incident freeze exchange account during attack, security incident, freeze exchange account",
    "lede": "Every second matters when the attacker is inside the account. Freeze the exit before you clean up the rest.",
    "short": [
      {
        "b": "Disable withdrawals first.",
        "t": "Stops funds from leaving while you change passwords. Every second matters when the attacker is inside the account."
      },
      {
        "b": "Sign out all sessions.",
        "t": "Ends the attacker's active login."
      },
      {
        "b": "Contact official support.",
        "t": "Use the in-app help, not a number from a search ad."
      }
    ],
    "blocks": [
      {
        "h": "The emergency actions",
        "p": [
          "In the exchange security settings, turn off withdrawals or set a withdrawal lock, sign out all sessions and change the password. Remove the attacker's authenticator if they added one, and re-enable your own 2FA. If the option exists, enable the anti-phishing code and the address whitelist."
        ],
        "table": {
          "head": [
            "Action",
            "Where to find it"
          ],
          "rows": [
            [
              "Disable withdrawals",
              "Security settings or account restrictions"
            ],
            [
              "Sign out sessions",
              "Security, devices"
            ],
            [
              "Reset password and 2FA",
              "Account security"
            ],
            [
              "Check API keys",
              "API management"
            ],
            [
              "Check withdrawal whitelist",
              "Withdrawal settings"
            ],
            [
              "Emergency support",
              "In-app help or official security line"
            ]
          ]
        }
      },
      {
        "h": "Getting an exchange hold",
        "p": [
          "Then contact support through the official in-app chat or help page. Explain that the account is under attack and give the email, the time, any unauthorized transaction hash and the destination address. If the exchange has a security hotline, call it. A police report number helps support escalate the case."
        ]
      },
      {
        "h": "What to check after",
        "p": [
          "After the hold, review the account for new API keys, withdrawal addresses, whitelist entries and open orders. Check the trade history for wash trades or conversions the attacker made. The exchange may keep restrictions on the account until it verifies you are the owner."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I freeze my exchange account during an attack?",
        "a": "Use the exchange's emergency security options: disable withdrawals, sign out all devices, change the password and contact support through the official in-app chat or help center. If the attacker is withdrawing now, call the exchange's security line if one is listed and ask for an emergency hold. Give the account email, transaction hashes and a police report number, and check whether the attacker added a withdrawal address or API key."
      },
      {
        "q": "What if the attacker changed my email on the exchange?",
        "a": "Contact support immediately with your identity documents and a police report. The exchange can freeze the account while it verifies ownership."
      },
      {
        "q": "Can I reopen the account after the freeze?",
        "a": "Yes, once the exchange completes its security review. You may need to verify your identity again and re-enable withdrawal protection."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      },
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      }
    ]
  },
  {
    "slug": "crypto-incident-reach-exchange-compliance-fraud-team",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I reach an exchange's compliance or fraud team?",
    "shortQ": "Use the exchange's official fraud or compliance contact published on its website, usually a security help page, an in-app chat or a law-enforcement request portal. Never use a phone number or Telegram handle from a search ad or a direct message. Include the transaction hashes, wallet addresses, dates, your account email and a police report. Keep a copy of every submission and reference number.",
    "title": "Contacting an Exchange Compliance or Fraud Team | AutoCat",
    "desc": "Use the exchange's official fraud or compliance contact published on its website, usually a security help page, an in-app chat or a law-enforcement request portal.",
    "keywords": "crypto incident reach exchange compliance fraud team, security incident, reach exchange compliance",
    "lede": "The right door gets action; the wrong door is a scammer's door. Find the exchange's published security or compliance channel yourself.",
    "short": [
      {
        "b": "Official channel only.",
        "t": "Website help page, in-app chat or law-enforcement portal. The right door gets action; the wrong door is a scammer's door."
      },
      {
        "b": "Structured facts.",
        "t": "Hashes, addresses, dates, amounts and account email."
      },
      {
        "b": "Keep a record.",
        "t": "Reference number and a copy of every message."
      }
    ],
    "blocks": [
      {
        "h": "Where the real channel is",
        "p": [
          "Go to the exchange's official website by typing the domain yourself. Look for Security, Support or Law Enforcement Requests in the footer or help center. Most large exchanges have a dedicated law-enforcement portal for police and a fraud form for customers. The in-app chat can escalate a fraud case if you ask for the security team."
        ],
        "table": {
          "head": [
            "Channel",
            "Good for"
          ],
          "rows": [
            [
              "In-app security chat",
              "Urgent account compromise"
            ],
            [
              "Website fraud report form",
              "Stolen incoming funds and freeze requests"
            ],
            [
              "Law-enforcement portal",
              "Police requests for records"
            ],
            [
              "Official security email",
              "Formal evidence submissions"
            ],
            [
              "Social media account",
              "Not for personal case details"
            ]
          ]
        }
      },
      {
        "h": "What the message should contain",
        "p": [
          "Write a short summary: your account email, the date and time in UTC, what happened, the transaction hashes and destination addresses, the amount and the police report number. Attach the hop table or screenshots. Ask specifically for preservation of records and a review of the receiving account."
        ]
      },
      {
        "h": "What not to send",
        "p": [
          "Never send the exchange your password, verification codes, seed phrase or a remote screen-share invitation. Staff never ask for those. A message from a 'support agent' on Telegram or WhatsApp is not the compliance team. Keep the support ticket reference for follow-up."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I reach an exchange's compliance or fraud team?",
        "a": "Use the exchange's official fraud or compliance contact published on its website, usually a security help page, an in-app chat or a law-enforcement request portal. Never use a phone number or Telegram handle from a search ad or a direct message. Include the transaction hashes, wallet addresses, dates, your account email and a police report. Keep a copy of every submission and reference number."
      },
      {
        "q": "How long does an exchange take to respond?",
        "a": "Urgent account freezes are usually same day; fraud investigations on another customer's account can take days or weeks and often require a police request."
      },
      {
        "q": "Should I send my police report as a PDF?",
        "a": "Yes, a clear PDF with the case number and the investigating officer's contact helps the compliance team verify and respond."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "How long does a SEPA transfer take to reach a crypto exchange?",
        "d": "A SEPA credit transfer usually reaches a crypto exchange within the same or next business day, and SEPA Instant can arrive in minutes if…"
      },
      {
        "h": "/qa/crypto-exchops-crypto-payment-chargeback-reversal.html",
        "t": "Can a crypto payment be reversed by a chargeback?",
        "d": "On-chain crypto transfers have no card-network chargeback and are irreversible once confirmed; only a blockchain reorg or stablecoin…"
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      }
    ]
  },
  {
    "slug": "crypto-incident-police-report-needed-crypto-loss",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Do I need a police report for a crypto loss?",
    "shortQ": "A police report is strongly recommended for any significant crypto theft or fraud. It creates an official record, gives the exchange and the stablecoin issuer a legal reference for a freeze, supports insurance and tax claims and opens the door to international requests. For a small dusting transaction or a failed swap you probably do not need one, but for stolen funds the report is usually the first step to any recovery.",
    "title": "Do I Need a Police Report for a Crypto Loss? | AutoCat",
    "desc": "A police report is strongly recommended for any significant crypto theft or fraud. It creates an official record, gives the exchange and the stablecoin issuer a legal reference for a freeze…",
    "keywords": "crypto incident police report needed crypto loss, security incident, need police report",
    "lede": "Without an official report, an exchange or issuer has little reason to freeze another customer's account. The report is the key that unlocks their process.",
    "short": [
      {
        "b": "Official record.",
        "t": "Creates a case number and a verified timeline. Without an official report, an exchange or issuer has little reason to freeze another customer's account."
      },
      {
        "b": "Unlocks freezes.",
        "t": "Exchanges and issuers need a legal basis to act."
      },
      {
        "b": "Supports claims.",
        "t": "Useful for insurance, tax and court."
      }
    ],
    "blocks": [
      {
        "h": "When a report helps",
        "p": [
          "For a theft, hack, scam or SIM swap, a police report gives the investigator a case number and the victim a documented record. The exchange's compliance team can use it to preserve records and to justify a hold. A stablecoin issuer or a court will expect it before returning or unfreezing funds."
        ],
        "table": {
          "head": [
            "Loss type",
            "Report needed?"
          ],
          "rows": [
            [
              "Wallet drain or hack",
              "Yes, for any meaningful amount"
            ],
            [
              "Phishing signature",
              "Yes"
            ],
            [
              "SIM swap exchange takeover",
              "Yes"
            ],
            [
              "P2P bank transfer scam",
              "Yes, quickly for a bank freeze"
            ],
            [
              "Pig-butchering investment",
              "Yes"
            ],
            [
              "Dusting or spam token",
              "Usually not"
            ]
          ]
        }
      },
      {
        "h": "What the report does not do",
        "p": [
          "The report itself does not recover funds or prove who the thief is. The police decide whether to open an investigation, and many small cases receive limited resources. A clear report with hashes and destination addresses makes it easier for the officer to act."
        ]
      },
      {
        "h": "What to bring",
        "p": [
          "Bring printed copies of the wallet addresses, transaction hashes, explorer screenshots, exchange statements, chat messages and any recovery request. Write a one-page timeline in UTC. Ask for the case number and the officer's contact details so you can share them with the exchange and your bank."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need a police report for a crypto loss?",
        "a": "A police report is strongly recommended for any significant crypto theft or fraud. It creates an official record, gives the exchange and the stablecoin issuer a legal reference for a freeze, supports insurance and tax claims and opens the door to international requests. For a small dusting transaction or a failed swap you probably do not need one, but for stolen funds the report is usually the first step to any recovery."
      },
      {
        "q": "Can I file a police report if the thief is in another country?",
        "a": "Yes. File in your own country first; the local police can send an international request to the other jurisdiction."
      },
      {
        "q": "How long do I have to file?",
        "a": "There is no crypto-specific deadline in most places, but the funds can move and the data can expire. File as soon as you discover the loss."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-lp-fees-beat-impermanent-loss.html",
        "t": "How much fee income does a Solana LP need to beat impermanent loss?",
        "d": "An LP needs to earn fees equal to the divergence from holding before the position beats simply holding both tokens — a 2× price move means…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/json-bigint-precision-loss-javascript.html",
        "t": "Why do token amounts and cents drift in JavaScript?",
        "d": "Why token amounts drift in JavaScript"
      }
    ]
  },
  {
    "slug": "crypto-incident-wallet-exchange-insurance-claim",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Does wallet or exchange insurance cover a stolen crypto loss?",
    "shortQ": "Most self-custody wallet losses are not covered by insurance. A hardware wallet maker does not insure the coins, and a software wallet's insurance, if any, is usually narrow. Centralised exchanges and custodians may carry insurance or a reserve fund for losses from their own custody, but claims are limited to failures on their side and exclude user negligence. Check the policy wording and report the loss before assuming cover.",
    "title": "Crypto Theft Insurance: What Actually Covers a Loss | AutoCat",
    "desc": "Most self-custody wallet losses are not covered by insurance. A hardware wallet maker does not insure the coins, and a software wallet's insurance, if any, is usually narrow.",
    "keywords": "crypto incident wallet exchange insurance claim, security incident, wallet exchange insurance",
    "lede": "Insurance follows custody and the policy's named insured, not the password or seed phrase in your pocket.",
    "short": [
      {
        "b": "Self-custody is usually uninsured.",
        "t": "The wallet maker protects the device, not your coins. Insurance follows custody and the policy's named insured, not the password or seed phrase in your pocket."
      },
      {
        "b": "Exchange cover is for its custody.",
        "t": "It protects assets held at the exchange, not your self-hosted wallet."
      },
      {
        "b": "Read the exclusions.",
        "t": "Phishing and sharing a seed are often excluded."
      }
    ],
    "blocks": [
      {
        "h": "What is usually covered",
        "p": [
          "Crypto insurance is sold mainly to businesses and custodians: exchanges, funds, custodial wallets and institutional service providers. A personal self-custody hardware or software wallet is generally not insured for the value of the assets. The manufacturer may offer a warranty on the device, not a financial guarantee for stolen coins."
        ],
        "table": {
          "head": [
            "Situation",
            "Likely cover"
          ],
          "rows": [
            [
              "Exchange hot wallet hacked",
              "May be covered by the exchange's insurance or reserve"
            ],
            [
              "Your self-custody wallet hacked",
              "Usually not covered"
            ],
            [
              "Phishing link signed by you",
              "Often excluded as user action"
            ],
            [
              "Exchange staff theft",
              "May be covered by the exchange's policy"
            ],
            [
              "Hardware device malfunction",
              "Device warranty, not asset insurance"
            ],
            [
              "Custodian insolvency",
              "Depends on segregation and reserve"
            ]
          ]
        }
      },
      {
        "h": "What is usually excluded",
        "p": [
          "A centralised exchange or custodian may hold a policy or a reserve fund for hot-wallet hacks or operational failure. Whether it covers a customer loss depends on the terms and the event. If you clicked a phishing link, signed a drainer approval or shared your seed phrase, the claim is often excluded as an action by the account holder. Some policies require reasonable security measures."
        ]
      },
      {
        "h": "How to file a claim",
        "p": [
          "If you have a possible claim, report to the exchange or custodian in writing on the day you notice the loss, keep the policy number and follow the claim procedure. Include the police report and transaction evidence. Do not wait for the investigation to finish before notifying the insurer, because notification deadlines apply."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does wallet or exchange insurance cover a stolen crypto loss?",
        "a": "Most self-custody wallet losses are not covered by insurance. A hardware wallet maker does not insure the coins, and a software wallet's insurance, if any, is usually narrow. Centralised exchanges and custodians may carry insurance or a reserve fund for losses from their own custody, but claims are limited to failures on their side and exclude user negligence. Check the policy wording and report the loss before assuming cover."
      },
      {
        "q": "Can I buy personal insurance for my crypto wallet?",
        "a": "Some specialist insurers offer digital-asset cover for large holdings, but it is expensive and has strict security conditions. Most retail wallets have no such cover."
      },
      {
        "q": "Does an exchange's insurance pay customers directly?",
        "a": "It may fund the exchange's own restitution process. Customers should ask the exchange how claims will be handled rather than assuming an automatic payout."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-incident-document-theft-insurance-tax",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I document a crypto theft for an insurance or tax claim?",
    "shortQ": "Document the theft with a police report, the transaction hashes, the wallet export, the value of each asset at the time of the loss and proof of ownership before the theft. For tax, keep the same file and ask an accountant whether the loss qualifies under your country's rules, because treatment varies and personal theft losses are often restricted. For an insurance claim, notify the insurer promptly and follow its proof-of-loss form and deadlines.",
    "title": "Documenting Crypto Theft for Insurance and Tax | AutoCat",
    "desc": "Document the theft with a police report, the transaction hashes, the wallet export, the value of each asset at the time of the loss and proof of ownership before the theft.",
    "keywords": "crypto incident document theft insurance tax, security incident, document crypto theft",
    "lede": "The same evidence file serves the police, the insurer and the tax authority. The difference is the proof of ownership and the valuation date.",
    "short": [
      {
        "b": "Prove you owned it.",
        "t": "Pre-theft screenshots, statements and wallet records. The same evidence file serves the police, the insurer and the tax authority."
      },
      {
        "b": "Value at the time.",
        "t": "Use a price source and record the timestamp."
      },
      {
        "b": "Notify promptly.",
        "t": "Insurers have notice deadlines; tax rules vary by country."
      }
    ],
    "blocks": [
      {
        "h": "Proof of ownership",
        "p": [
          "Prove ownership before the theft: the wallet address, the funding transactions, exchange withdrawal records and statements, and screenshots of the balance. For assets received in a swap or airdrop, keep the acquisition transaction. The police report number and the timeline support the claim."
        ],
        "table": {
          "head": [
            "Document",
            "Use"
          ],
          "rows": [
            [
              "Police report",
              "Official proof of the incident"
            ],
            [
              "Wallet export and hashes",
              "Proves the assets left"
            ],
            [
              "Pre-theft screenshots and statements",
              "Proves ownership"
            ],
            [
              "Price source screenshot",
              "Values the loss at the time"
            ],
            [
              "Insurance policy and notice",
              "Preserves the claim deadline"
            ],
            [
              "Accountant note",
              "Applies the correct tax rule"
            ]
          ]
        }
      },
      {
        "h": "Valuing the loss",
        "p": [
          "Value the loss at the time and in the currency the insurer or tax authority requires. Use a reputable price source on the date and hour of the transfer and record the source. If multiple assets were taken, value each one separately and attach the conversion. The value at the time of loss is usually the relevant figure, not a later peak."
        ]
      },
      {
        "h": "Tax treatment by country",
        "p": [
          "Tax treatment differs. In the US, personal casualty and theft losses have been limited to federally declared disasters for recent years, with changes possible in new legislation. In Korea and many other countries, crypto theft losses may not be deductible in the same way as investment losses. An accountant should review the file before a return is filed or an insurance proof of loss is signed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I document a crypto theft for an insurance or tax claim?",
        "a": "Document the theft with a police report, the transaction hashes, the wallet export, the value of each asset at the time of the loss and proof of ownership before the theft. For tax, keep the same file and ask an accountant whether the loss qualifies under your country's rules, because treatment varies and personal theft losses are often restricted. For an insurance claim, notify the insurer promptly and follow its proof-of-loss form and deadlines."
      },
      {
        "q": "Can I claim a theft deduction on my tax return?",
        "a": "It depends on your country and your situation. Ask an accountant before claiming, because personal theft losses are restricted in several systems."
      },
      {
        "q": "Should I value the loss at today's price or the price on the day of the theft?",
        "a": "Usually the value at the date of loss is the starting point for tax or insurance. Record both the date and the source so the calculation can be checked."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      }
    ]
  },
  {
    "slug": "crypto-incident-multisig-signer-compromised",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "One signer on a multisig is compromised — what should I do?",
    "shortQ": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer, rotate keys and add a new signer from a clean device. Check whether the multisig has modules, a guard, a fallback handler or spending limits the attacker could use, and review any queued transactions. If the compromised signer is one of only a few owners, you may need to migrate the treasury to a new multisig.",
    "title": "One Multisig Signer Compromised: Response Steps | AutoCat",
    "desc": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer, rotate keys and add a new signer from a clean device.",
    "keywords": "crypto incident multisig signer compromised, security incident, signer multisig compromised",
    "lede": "One bad signer is not a drain unless the attacker can also reach the threshold or use an admin function. Fix the ownership before they do.",
    "short": [
      {
        "b": "Remove the signer.",
        "t": "Use the remaining owners to swap them out from a clean device."
      },
      {
        "b": "Check the extras.",
        "t": "Modules, guards and spending limits are alternate doors."
      },
      {
        "b": "Review queued transactions.",
        "t": "Cancel anything you do not recognise."
      }
    ],
    "blocks": [
      {
        "h": "The immediate response",
        "p": [
          "If a signer's device or key is compromised, the honest owners should create a transaction to remove that owner and add a fresh signer. On Safe, an owner swap is an Exec Transaction; on Squads, a config transaction. Approve and execute it from clean hardware wallets. Change the threshold only if the structure needs it."
        ],
        "table": {
          "head": [
            "Check",
            "Safe / EVM",
            "Squads / Solana"
          ],
          "rows": [
            [
              "Owners",
              "Remove compromised and add new owner",
              "Remove member and add new member"
            ],
            [
              "Threshold",
              "Keep or adjust with honest signers",
              "Change configuration with honest signers"
            ],
            [
              "Modules",
              "Disable unknown modules",
              "Check extensions and spending limits"
            ],
            [
              "Guard",
              "Set a known guard or none",
              "Check program upgrade authority"
            ],
            [
              "Queued items",
              "Reject unfamiliar transactions",
              "Cancel pending proposals"
            ],
            [
              "Migration",
              "Deploy a new Safe if control lost",
              "Create a new multisig if control lost"
            ]
          ]
        }
      },
      {
        "h": "Check the modules and permissions",
        "p": [
          "Inspect the Safe's enabled modules, guard and fallback handler. A compromised owner may not have acted alone: if the attacker has another owner or can install a module, removing one signer will not help. Disable unknown modules, remove a malicious guard and change the fallback handler to a known one. On Solana, check Squads spending limits and program upgrade authority."
        ]
      },
      {
        "h": "When to migrate to a new multisig",
        "p": [
          "If you cannot reach a clean threshold with honest signers, or the attacker already has enough control, stop using the multisig and migrate the assets to a new one with a new set of signers. Communicate through a verified channel, because the attacker may also read the group chat."
        ]
      }
    ],
    "faq": [
      {
        "q": "One signer on a multisig is compromised — what should I do?",
        "a": "Do not wait for a threshold to be reached by the attacker. Immediately use the remaining honest signers to remove the compromised signer, rotate keys and add a new signer from a clean device. Check whether the multisig has modules, a guard, a fallback handler or spending limits the attacker could use, and review any queued transactions. If the compromised signer is one of only a few owners, you may need to migrate the treasury to a new multisig."
      },
      {
        "q": "Can the compromised signer alone steal the funds?",
        "a": "Not if the threshold is higher than one and the remaining signers are honest. The risk is the attacker using a module, a queued transaction or another compromised key to reach the threshold."
      },
      {
        "q": "Should I tell the other signers in the group chat?",
        "a": "Use a trusted channel or a call. The compromised device may still be reading the chat, so coordinate a new channel before discussing the fix."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
        "d": "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value…"
      },
      {
        "h": "/qa/crypto-soldev-multi-signer-partial-sign.html",
        "t": "How do I collect several signatures for one transaction?",
        "d": "Build the transaction with every required signer in the message, then have each signer sign the same serialized bytes. In @solana/web3.js…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-authority-transfer-multisig.html",
        "t": "How do I move a Token-2022 mint authority to a multisig?",
        "d": "Create an SPL Token multisig account with spl-token create-multisig with M signers out of N members, then run spl-token authorize on the…"
      }
    ]
  },
  {
    "slug": "crypto-incident-safe-module-guard-malicious",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "What do I do if a Safe module or guard is malicious?",
    "shortQ": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them. If an unknown module is enabled, use the honest owners to disable it immediately. If the guard is malicious, replace it with a known guard or zero. Check the fallback handler and the threshold. If the attacker already used the module to queue a transaction, reject it and check the approved hashes.",
    "title": "Malicious Safe Module or Guard: Removal Steps | AutoCat",
    "desc": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them.",
    "keywords": "crypto incident safe module guard malicious, security incident, safe module guard",
    "lede": "Safe modules are the back door. An attacker who adds one does not need your threshold, so review the enabled modules and guards before anything else.",
    "short": [
      {
        "b": "Look at modules.",
        "t": "Any enabled module can execute without normal signatures. Safe modules are the back door."
      },
      {
        "b": "Remove the unknown.",
        "t": "Disable the module and reset the guard from a clean signer."
      },
      {
        "b": "Check the fallback handler.",
        "t": "A malicious handler can hijack calls to the Safe."
      }
    ],
    "blocks": [
      {
        "h": "How modules bypass the threshold",
        "p": [
          "A Safe module is a contract that the Safe allows to execute transactions directly. Legitimate modules include spending limits and recovery modules. A malicious module can drain the Safe without the owner threshold, so the attacker only needs one owner's session or a previous malicious approval to enable it."
        ],
        "table": {
          "head": [
            "Safe setting",
            "What to review"
          ],
          "rows": [
            [
              "Enabled modules",
              "Remove any you did not install"
            ],
            [
              "Guard",
              "Set to a trusted guard or zero"
            ],
            [
              "Fallback handler",
              "Must be the standard or a trusted handler"
            ],
            [
              "Owners and threshold",
              "Replace any compromised signer"
            ],
            [
              "Transaction history",
              "Who enabled the module and when"
            ],
            [
              "Approvals",
              "Revoke allowances the Safe granted"
            ]
          ]
        }
      },
      {
        "h": "The removal sequence",
        "p": [
          "The honest owners should prepare a transaction that calls the module manager to disable the unknown module, resets the guard and sets a safe fallback handler. Check the transaction details on the hardware screen. Look at the Safe's transaction history for the transaction that enabled the module and the signer who approved it, then replace that signer."
        ]
      },
      {
        "h": "When to abandon the Safe",
        "p": [
          "If the malicious module already executed a transaction, or the attacker has enough control that you cannot pass a removal transaction, migrate the remaining assets to a new Safe with new owners. Revoke any token approvals that the Safe granted to external contracts. Report the incident to the Safe community and the police."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do I do if a Safe module or guard is malicious?",
        "a": "A Safe module can execute transactions without the normal owner signatures, and a guard can inspect or block them. If an unknown module is enabled, use the honest owners to disable it immediately. If the guard is malicious, replace it with a known guard or zero. Check the fallback handler and the threshold. If the attacker already used the module to queue a transaction, reject it and check the approved hashes."
      },
      {
        "q": "Can a guard drain my Safe?",
        "a": "A guard can block or revert transactions, and a malicious guard may alter or spy on them. It cannot normally move assets directly, but a malicious module can, so treat both seriously."
      },
      {
        "q": "How do I know which modules are legitimate?",
        "a": "Compare the module address with the Safe's official module list and the project you intended to use. An unexplained module is a red flag."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-malicious-usb-device-crypto.html",
        "t": "Someone gave me a USB drive or a hardware wallet — could it steal my crypto?",
        "d": "Yes: a USB device can act as a keyboard and type commands into your computer (BadUSB), install malware or pretend to be a wallet — 'free'…"
      },
      {
        "h": "/qa/node-require-cache-module-reload.html",
        "t": "Why does editing a required module change nothing until I restart Node?",
        "d": "require() reads a file once and hands out the same exports forever"
      },
      {
        "h": "/qa/crypto-safe-multisig-threshold-not-met.html",
        "t": "Why can't a Safe multisig transaction execute — what does “threshold not met” mean?",
        "d": "A Safe executes only with at least the threshold number of valid owner signatures over the exact transaction; fewer, duplicate or…"
      }
    ]
  },
  {
    "slug": "crypto-incident-squads-remove-compromised-signer",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I remove a compromised signer from a Squads multisig?",
    "shortQ": "Use Squads to create a config transaction that removes the compromised member and adds a new member from a fresh hardware wallet. Gather the honest signers to approve it, check that no pending proposals can be executed by the attacker and review any spending limits. If the attacker has enough control to block the config change, migrate the treasury to a new Squads multisig.",
    "title": "Removing a Compromised Squads Multisig Signer | AutoCat",
    "desc": "Use Squads to create a config transaction that removes the compromised member and adds a new member from a fresh hardware wallet.",
    "keywords": "crypto incident squads remove compromised signer, security incident, remove compromised signer",
    "lede": "Squads membership is changed by an owners' config transaction. You need the honest threshold to pass it, so move quickly while you still have it.",
    "short": [
      {
        "b": "Create a config change.",
        "t": "Remove the compromised member and add a fresh one. Squads membership is changed by an owners' config transaction."
      },
      {
        "b": "Check pending proposals.",
        "t": "Reject anything you did not authorise."
      },
      {
        "b": "Review spending limits.",
        "t": "A one-signer limit is a back door."
      }
    ],
    "blocks": [
      {
        "h": "The config transaction",
        "p": [
          "Squads V4 separates a settings config transaction from normal proposals. An owner with a compromised wallet should be removed using a new config transaction signed by the honest threshold. Add the replacement member's new address only after verifying it on the new hardware device."
        ],
        "table": {
          "head": [
            "Squads control",
            "Action"
          ],
          "rows": [
            [
              "Members",
              "Remove compromised, add fresh hardware signer"
            ],
            [
              "Threshold",
              "Keep or raise with honest signers"
            ],
            [
              "Pending proposals",
              "Cancel unfamiliar ones"
            ],
            [
              "Spending limits",
              "Review and remove risky limits"
            ],
            [
              "Proposal creators",
              "Check who can create and approve"
            ],
            [
              "Program upgrade authority",
              "Move to a clean multisig"
            ]
          ]
        }
      },
      {
        "h": "Other controls to check",
        "p": [
          "Check pending proposals for any transaction created by the compromised member or with an unfamiliar destination. Reject them. Look at the spending limits: an approval by the compromised member alone could move up to the limit. Reduce or remove any limit you do not trust."
        ]
      },
      {
        "h": "If the change is blocked",
        "p": [
          "If the compromised member can block the config transaction because the threshold is too high or the other signers are unavailable, do not keep funds in the multisig. Transfer what you can with the honest keys and create a new multisig. Also review the program upgrade authority if the multisig holds one."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I remove a compromised signer from a Squads multisig?",
        "a": "Use Squads to create a config transaction that removes the compromised member and adds a new member from a fresh hardware wallet. Gather the honest signers to approve it, check that no pending proposals can be executed by the attacker and review any spending limits. If the attacker has enough control to block the config change, migrate the treasury to a new Squads multisig."
      },
      {
        "q": "Can a compromised Squads member execute a proposal alone?",
        "a": "Only if the proposal already has enough approvals or a spending limit allows it. Check the pending proposals and limits before anything else."
      },
      {
        "q": "Do I need a new multisig if the signer is removed?",
        "a": "Not always. If the config change succeeds and the remaining signers are clean, the same multisig can be used. If there is any doubt about control, start a new one."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-squads-add-remove-member.html",
        "t": "How do I add or remove a member on a Squads multisig, and why does it need a proposal?",
        "d": "Changing the member list is itself a multisig transaction: a member creates a proposal in Squads that adds or removes a wallet (or changes…"
      },
      {
        "h": "/qa/crypto-soldefi-spl-cli-multisig-authority.html",
        "t": "How do I use the SPL Token off-chain multisig as a mint authority?",
        "d": "Create a multisig account with spl-token create-multisig M and the member keys, then set the mint's mint authority to that multisig…"
      },
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
        "d": "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value…"
      }
    ]
  },
  {
    "slug": "crypto-incident-protocol-pause-after-hack",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Can a DeFi protocol pause a token or contract after a hack?",
    "shortQ": "Some protocols can pause their contracts if the admin key or governance has a pause function; others are immutable and cannot. A pause usually stops deposits and withdrawals for everyone while the team investigates, so your funds may be frozen temporarily. Check the protocol's official status page or governance announcement and do not use a new 'rescue' site. A pause does not guarantee recovery and can be followed by a migration or a whitehat return.",
    "title": "Can a DeFi Protocol Pause After a Hack? | AutoCat",
    "desc": "Some protocols can pause their contracts if the admin key or governance has a pause function; others are immutable and cannot.",
    "keywords": "crypto incident protocol pause after hack, security incident, defi protocol pause",
    "lede": "A pause switch is a safety feature for the protocol and a lock on your money. Whether one exists depends on the contract's admin controls.",
    "short": [
      {
        "b": "Pausable or immutable.",
        "t": "Only contracts with a pause function can be stopped. A pause switch is a safety feature for the protocol and a lock on your money."
      },
      {
        "b": "Paused means stuck.",
        "t": "Deposits and withdrawals may be frozen during the investigation."
      },
      {
        "b": "Follow official updates.",
        "t": "Use the protocol's own channel, not a rescue link."
      }
    ],
    "blocks": [
      {
        "h": "How a pause works",
        "p": [
          "A pause function lets an admin or governance multisig stop the protocol's core functions. It is common in lending pools, bridges and upgradable contracts. An immutable contract with no pause cannot be stopped, so a hack continues until the funds are drained or exhausted."
        ],
        "table": {
          "head": [
            "Protocol status",
            "What users can do"
          ],
          "rows": [
            [
              "Paused by admin or governance",
              "Usually wait; watch official update"
            ],
            [
              "Immutable and exploited",
              "No pause; funds may be gone"
            ],
            [
              "Partial pause",
              "Withdraw unaffected assets if allowed"
            ],
            [
              "Migration announced",
              "Follow official migration portal"
            ],
            [
              "Unverified rescue link",
              "Do not connect"
            ]
          ]
        }
      },
      {
        "h": "What a paused protocol means for users",
        "p": [
          "A pause may block withdrawals as well as deposits, which worries users while the team investigates. The protocol should explain the reason and the next steps. Some protocols enable a partial withdrawal for unaffected assets while leaving the exploited market paused."
        ]
      },
      {
        "h": "Rescue links and impersonators",
        "p": [
          "In a hack, scammers often create a fake 'recovery' or 'rescue' page that claims to release paused funds. Only trust the protocol's official website and verified social account. Never approve a new contract to claim a rescue without verifying the address, and watch for impersonation accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a DeFi protocol pause a token or contract after a hack?",
        "a": "Some protocols can pause their contracts if the admin key or governance has a pause function; others are immutable and cannot. A pause usually stops deposits and withdrawals for everyone while the team investigates, so your funds may be frozen temporarily. Check the protocol's official status page or governance announcement and do not use a new 'rescue' site. A pause does not guarantee recovery and can be followed by a migration or a whitehat return."
      },
      {
        "q": "Can a pause freeze my funds permanently?",
        "a": "If the team abandons the protocol, a pause could leave funds stuck. Governance or a migration is usually needed to release them."
      },
      {
        "q": "Does a pause mean the protocol is safe?",
        "a": "No. A pause may be a response to an exploit already in progress. Wait for the official post-mortem."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-dns-hijack-defi-frontend.html",
        "t": "Can a DNS hijack make a real DeFi website load a drainer?",
        "d": "Yes: if an attacker takes control of a domain's DNS records — via the registrar, DNS provider or the owner's email — visitors typing the…"
      },
      {
        "h": "/qa/chrome-err-ssl-protocol-error.html",
        "t": "How do I fix ERR_SSL_PROTOCOL_ERROR in Chrome?",
        "d": "Why ERR_SSL_PROTOCOL_ERROR happens and how to fix it"
      },
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      }
    ]
  },
  {
    "slug": "crypto-incident-whitehat-bounty-return-funds",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do whitehat hackers return stolen crypto funds?",
    "shortQ": "A whitehat hacker who finds a bug or rescues funds usually contacts the protocol's team through an official channel or an on-chain message, proposes a bounty, and returns the funds to a wallet the team controls after a written agreement. The bounty is often around ten percent in DeFi and may be announced publicly. Do not pay an unsolicited 'whitehat' directly; verify through the protocol and its official channels.",
    "title": "Whitehat Bounty: How Rescued Funds Are Returned | AutoCat",
    "desc": "A whitehat hacker who finds a bug or rescues funds usually contacts the protocol's team through an official channel or an on-chain message, proposes a bounty, and returns the funds to a wallet the…",
    "keywords": "crypto incident whitehat bounty return funds, security incident, whitehat hackers return",
    "lede": "A whitehat rescue is a negotiation with a known protocol, often with a public message and a bounty. It is not a stranger offering to recover your personal wallet.",
    "short": [
      {
        "b": "Official contact first.",
        "t": "The protocol team verifies the whitehat and the offer. A whitehat rescue is a negotiation with a known protocol, often with a public message and a bounty."
      },
      {
        "b": "Bounty is negotiated.",
        "t": "Often around ten percent, in writing."
      },
      {
        "b": "Public confirmation.",
        "t": "The protocol and the whitehat usually announce the return."
      }
    ],
    "blocks": [
      {
        "h": "How a whitehat rescue works",
        "p": [
          "In a typical whitehat rescue, the hacker who finds an exploit moves the vulnerable funds to a safe address to prevent a real attacker from taking them. They then send a message to the protocol's team, often via an on-chain memo or the official security contact, offering to return the funds for a bounty. The team verifies the amount and negotiates a written agreement."
        ],
        "table": {
          "head": [
            "Contact",
            "Legitimate?"
          ],
          "rows": [
            [
              "Protocol security email or official bug bounty",
              "Yes, verify the domain"
            ],
            [
              "On-chain message to the protocol",
              "Possible; the team will confirm"
            ],
            [
              "Stranger in Telegram with a bounty offer",
              "Usually a scam"
            ],
            [
              "Social-media account with a recovery dashboard",
              "Do not trust"
            ],
            [
              "Court or police report of returned funds",
              "Good evidence"
            ]
          ]
        }
      },
      {
        "h": "What the victim protocol does",
        "p": [
          "The protocol usually publishes a post-mortem, announces the bounty and confirms the recovered funds. It may ask the whitehat to sign a message or verify the address before moving the funds. If the whitehat is honest, the funds are returned to the protocol's treasury or a recovery contract."
        ]
      },
      {
        "h": "For a personal wallet victim",
        "p": [
          "If you are a user of the protocol, your claim runs through the protocol's recovery plan, not through a private deal with the hacker. For a personal wallet drain, a stranger claiming to be a whitehat who can recover your funds is almost always a scammer, unless the protocol itself confirms the contact."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do whitehat hackers return stolen crypto funds?",
        "a": "A whitehat hacker who finds a bug or rescues funds usually contacts the protocol's team through an official channel or an on-chain message, proposes a bounty, and returns the funds to a wallet the team controls after a written agreement. The bounty is often around ten percent in DeFi and may be announced publicly. Do not pay an unsolicited 'whitehat' directly; verify through the protocol and its official channels."
      },
      {
        "q": "Is a whitehat bounty legal?",
        "a": "In many cases a negotiated reward for rescuing funds is accepted or at least not prosecuted. The outcome depends on the jurisdiction and on the agreement with the victim."
      },
      {
        "q": "Can I get a whitehat to recover my personal stolen funds?",
        "a": "Real whitehats respond to protocol bugs, not personal thefts. A random person offering to recover a drained wallet is likely trying to scam you again."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/crypto-scam-cloud-mining-daily-returns.html",
        "t": "Is a cloud mining contract that promises daily returns a scam?",
        "d": "Most offers advertising guaranteed daily cloud-mining income are scams or loss-making schemes: real mining revenue varies with hash price…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      }
    ]
  },
  {
    "slug": "crypto-incident-negotiate-with-attacker",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Should a crypto theft victim negotiate with the attacker?",
    "shortQ": "Negotiating directly with an attacker is risky and usually should be done only through legal counsel or law enforcement. Paying a ransom or a 'return fee' can fund more crime, may be illegal in some contexts and often leads to further demands. Some attackers do return a portion when the funds are not easily laundered, but there is no guarantee. The safer route is a police report, a freeze request and an insurer rather than a private payment.",
    "title": "Negotiating With a Crypto Attacker: Risks | AutoCat",
    "desc": "Negotiating directly with an attacker is risky and usually should be done only through legal counsel or law enforcement.",
    "keywords": "crypto incident negotiate with attacker, security incident, crypto theft victim",
    "lede": "The attacker's incentive is your money. Direct negotiation rarely changes that and can make you a target again.",
    "short": [
      {
        "b": "Legal and sanctions risk.",
        "t": "A payment may violate sanctions or anti-bribery rules. The attacker's incentive is your money."
      },
      {
        "b": "No guarantee.",
        "t": "A first payment often leads to a second demand."
      },
      {
        "b": "Use counsel and police.",
        "t": "Let them verify the offer and document it."
      }
    ],
    "blocks": [
      {
        "h": "What negotiation can and cannot achieve",
        "p": [
          "Some victims receive a message from an attacker offering to return funds for a fee. It can be genuine when the funds are watched and hard to cash out, but it is just as often a second scam. A private negotiation has no enforcement and can make the victim a repeat target."
        ],
        "table": {
          "head": [
            "Offer",
            "What to do"
          ],
          "rows": [
            [
              "Return for a fee, paid first",
              "Do not pay"
            ],
            [
              "Verifiable return after a written agreement",
              "Counsel and police review"
            ],
            [
              "Threat of releasing personal data",
              "Contact police and a lawyer"
            ],
            [
              "Attacker asks for your seed to 'help'",
              "Never send"
            ],
            [
              "Negotiation via a law firm",
              "Acceptable with verification"
            ]
          ]
        }
      },
      {
        "h": "The legal risks",
        "p": [
          "In some jurisdictions paying a ransom can raise sanctions or money-laundering issues, especially if the attacker is a sanctioned group. A payment to a private wallet with no agreement may also be hard to explain to your bank. Involve counsel or the police before responding."
        ]
      },
      {
        "h": "When a return actually happens",
        "p": [
          "When an attacker does return funds, it is often through a whitehat-like negotiation with a protocol, a public bounty or a deal arranged by law enforcement. For a personal wallet loss, treat an unsolicited offer with suspicion and never send an upfront fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should a crypto theft victim negotiate with the attacker?",
        "a": "Negotiating directly with an attacker is risky and usually should be done only through legal counsel or law enforcement. Paying a ransom or a 'return fee' can fund more crime, may be illegal in some contexts and often leads to further demands. Some attackers do return a portion when the funds are not easily laundered, but there is no guarantee. The safer route is a police report, a freeze request and an insurer rather than a private payment."
      },
      {
        "q": "What if the attacker returns a small amount to prove good faith?",
        "a": "Do not send any fee or seed in return. Document the transfer and report it; the returned funds may still be evidence."
      },
      {
        "q": "Can the police negotiate on my behalf?",
        "a": "Some cybercrime units do engage with attackers. They can also monitor the wallet and coordinate a freeze."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      },
      {
        "h": "/qa/crypto-sec-exchange-new-device-login-alert.html",
        "t": "I got a 'new device login' alert from my exchange — is it me or an attacker?",
        "d": "Open the exchange app and read the login history for the exact time, location and device: if it matches your own login or a VPN changing…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      }
    ]
  },
  {
    "slug": "crypto-incident-rescue-token-airdrop-scam",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Is a rescue token airdrop a recovery or a scam?",
    "shortQ": "A 'rescue token' or 'recovery' airdrop sent to a drained wallet is almost always a scam. The attacker sends a token or NFT that claims to let you recover your funds and then asks you to approve a contract or pay gas to claim. The approval or signature drains what you have left. Do not interact with unexpected tokens in a compromised wallet, and never connect the old wallet to a rescue site.",
    "title": "Rescue Token Airdrops: Almost Always a Scam | AutoCat",
    "desc": "A 'rescue token' or 'recovery' airdrop sent to a drained wallet is almost always a scam. The attacker sends a token or NFT that claims to let you recover your funds and then asks you to approve a…",
    "keywords": "crypto incident rescue token airdrop scam, security incident, rescue token airdrop",
    "lede": "After a drain, the attacker sends a second bait to the same address. The rescue token is a trap for whatever you still have.",
    "short": [
      {
        "b": "No official rescue.",
        "t": "A blockchain transaction cannot be undone by a token. After a drain, the attacker sends a second bait to the same address."
      },
      {
        "b": "It asks for a signature.",
        "t": "The 'claim' is the new drainer approval."
      },
      {
        "b": "Ignore unknown tokens.",
        "t": "Do not interact with a compromised wallet at all."
      }
    ],
    "blocks": [
      {
        "h": "How the rescue scam works",
        "p": [
          "The victim receives a token or NFT in the compromised address with a name like USDC Rescue, Refund or Recovery. A link in the token description says to visit a site and connect the wallet to claim the recovered funds. When the victim connects and signs, the site takes any remaining tokens or the next deposit."
        ],
        "table": {
          "head": [
            "Sign",
            "Meaning"
          ],
          "rows": [
            [
              "Token named Recovery or Rescue",
              "Scam bait"
            ],
            [
              "Claim asks to connect the old wallet",
              "Second drain"
            ],
            [
              "Website not on the official protocol domain",
              "Scam"
            ],
            [
              "Official protocol announcement of a refund",
              "Verify through its official channel"
            ],
            [
              "Police or court restitution",
              "Legitimate process"
            ]
          ]
        }
      },
      {
        "h": "What a real recovery looks like",
        "p": [
          "A real recovery is a legal or police process: a freeze at an exchange or stablecoin issuer, a whitehat announcement from the protocol or a court order. It never involves a new token asking you to approve a contract. The protocol's official website or the police will tell you about a real return."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Leave the token untouched. If the wallet is compromised, do not use it at all. Send a screenshot of the token and the website to the police and the analytics team. If you have a new clean wallet, do not import the spam token there to 'see' it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a rescue token airdrop a recovery or a scam?",
        "a": "A 'rescue token' or 'recovery' airdrop sent to a drained wallet is almost always a scam. The attacker sends a token or NFT that claims to let you recover your funds and then asks you to approve a contract or pay gas to claim. The approval or signature drains what you have left. Do not interact with unexpected tokens in a compromised wallet, and never connect the old wallet to a rescue site."
      },
      {
        "q": "If I don't touch the token, can it still drain my wallet?",
        "a": "No. A token sitting in the wallet does nothing. It is only dangerous if you interact with the claiming site or approve a contract."
      },
      {
        "q": "Will burning the token cost me anything?",
        "a": "It may cost gas, and burning it is usually unnecessary. Ignore it and let the wallet display it as spam."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?",
        "d": "Almost always: a real airdrop does not ask you to connect a wallet and sign from a Telegram link — the 'claim' page is a drainer that…"
      },
      {
        "h": "/qa/crypto-airdrop-official-contract-check-fake-site.html",
        "t": "How do I verify that an airdrop claim site is the official one?",
        "d": "Reach the claim page only from the project's official documentation or verified social account, then verify the contract address and chain…"
      }
    ]
  },
  {
    "slug": "crypto-incident-exchange-frozen-after-theft-report",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Why did my exchange freeze my account after I reported a theft?",
    "shortQ": "An exchange may restrict your account while it reviews a theft report, because transactions involving your account are now part of an investigation and the firm must preserve records. The freeze is usually a temporary security or AML measure, not an accusation. Contact support with your identity documents, police report and a clear explanation of which funds were stolen and which are yours, and ask what documents are needed to lift the restriction.",
    "title": "Exchange Froze My Account After a Theft Report | AutoCat",
    "desc": "An exchange may restrict your account while it reviews a theft report, because transactions involving your account are now part of an investigation and the firm must preserve records.",
    "keywords": "crypto incident exchange frozen after theft report, security incident, exchange freeze account",
    "lede": "A theft report can turn your own account into a record in an investigation. The exchange locks it to protect the evidence and manage its risk.",
    "short": [
      {
        "b": "Investigation hold.",
        "t": "The exchange must preserve records and check the flow of funds."
      },
      {
        "b": "Not a judgement.",
        "t": "A restriction is a review step, not a finding of guilt."
      },
      {
        "b": "Send documents.",
        "t": "ID, police report and a clear timeline speed the release."
      }
    ],
    "blocks": [
      {
        "h": "Why the freeze happens",
        "p": [
          "When you report stolen funds that passed through your account or a deposit you received, the exchange's compliance team may place a hold on your account. It needs time to verify your identity, check the source of the funds and make sure the account is not being used to move tainted money. The hold can limit deposits, withdrawals or both."
        ],
        "table": {
          "head": [
            "Request from the exchange",
            "What to send"
          ],
          "rows": [
            [
              "Identity verification",
              "Government ID and selfie"
            ],
            [
              "Police report",
              "Case number and officer contact"
            ],
            [
              "Transaction timeline",
              "Stolen hashes versus legitimate funds"
            ],
            [
              "Source of funds",
              "Bank, salary or exchange statements"
            ],
            [
              "Explanation letter",
              "Short factual account of the incident"
            ]
          ]
        }
      },
      {
        "h": "What the exchange needs from you",
        "p": [
          "Send a clear letter with the police report number, the list of stolen transactions and the transactions that are legitimately yours. Explain the source of your funds and provide the documents the AML team asks for. Keep the tone factual and show that you are cooperating."
        ]
      },
      {
        "h": "How long and how to follow up",
        "p": [
          "A review can take days to weeks, and the exchange may ask for more documents. If a withdrawal is urgent, ask whether a partial release of verified funds is possible. Escalate through the official complaint channel if the review stalls without an explanation. Do not open a second account to get around the stay."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my exchange freeze my account after I reported a theft?",
        "a": "An exchange may restrict your account while it reviews a theft report, because transactions involving your account are now part of an investigation and the firm must preserve records. The freeze is usually a temporary security or AML measure, not an accusation. Contact support with your identity documents, police report and a clear explanation of which funds were stolen and which are yours, and ask what documents are needed to lift the restriction."
      },
      {
        "q": "Can the exchange keep my account frozen forever?",
        "a": "Not indefinitely without legal basis. It may hold while the investigation is open, and legal limits depend on the jurisdiction. Ask for a written status and an expected timeframe."
      },
      {
        "q": "Should I post about the freeze on social media?",
        "a": "Avoid sharing personal details publicly. Use the official complaint and escalation channels first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such…"
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      },
      {
        "h": "/qa/crypto-scam-fake-kyc-deposit-unlock.html",
        "t": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
        "d": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or…"
      }
    ]
  },
  {
    "slug": "crypto-incident-stolen-usdt-tether-freeze",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How does Tether freeze and return stolen USDT?",
    "shortQ": "Tether can freeze USDT at an address by adding it to the contract's blocklist, on the chains where it controls the contract. A victim should report the stolen amount, transaction hash, destination addresses and a police report through Tether's official law-enforcement or compliance contact. Tether acts on law-enforcement and verified fraud requests. A freeze stops the tokens moving, but returning them needs a police or court process and cooperation with the exchange holding the account.",
    "title": "Tether Freezing Stolen USDT: How It Works | AutoCat",
    "desc": "Tether can freeze USDT at an address by adding it to the contract's blocklist, on the chains where it controls the contract.",
    "keywords": "crypto incident stolen usdt tether freeze, security incident, tether freeze return",
    "lede": "Tether's contract has an admin blocklist. If the stolen USDT is still in a Tether address, a freeze can preserve it, but the issuer will act through official channels.",
    "short": [
      {
        "b": "Blocklist freeze.",
        "t": "Tether can freeze USDT at an address on supported chains. Tether's contract has an admin blocklist."
      },
      {
        "b": "Official report.",
        "t": "Police report and transaction hashes are the entry point."
      },
      {
        "b": "Return needs process.",
        "t": "Tether coordinates with law enforcement to release funds."
      }
    ],
    "blocks": [
      {
        "h": "What Tether can freeze",
        "p": [
          "USDT is issued as a smart contract on several chains, including Ethereum and TRON. The contract has an administrator role that can add an address to a blocklist, which prevents transfers from that address. Tether has used this power in investigations and sanctions cases, and it publishes a list of frozen addresses."
        ],
        "table": {
          "head": [
            "Question",
            "Answer"
          ],
          "rows": [
            [
              "Can Tether freeze any USDT address?",
              "On contracts it administers, yes, through the blocklist"
            ],
            [
              "Does a freeze require a court order?",
              "Tether acts on law enforcement and verified fraud reports; a court order strengthens the request"
            ],
            [
              "Will the victim receive the frozen USDT?",
              "Through a police or court process, not directly from a private email"
            ],
            [
              "What if USDT was bridged or swapped?",
              "The freeze only applies to USDT on the address; the other asset is tracked separately"
            ]
          ]
        }
      },
      {
        "h": "How to submit a report",
        "p": [
          "Submit a report through Tether's official compliance or law-enforcement portal. Include the chain, the theft transaction hash, the receiving address, the amount and the police report. If an exchange holds the account, send the exchange's request too. Do not use a Telegram or email address that is not listed on Tether's official website."
        ]
      },
      {
        "h": "What happens after the freeze",
        "p": [
          "A freeze stops the tokens from moving but does not give them to you. Tether typically coordinates with law enforcement to verify ownership and release or return the funds. The asset may stay frozen for a long time while the police case is open. If the USDT was swapped to another asset, the freeze no longer applies to it."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Tether freeze and return stolen USDT?",
        "a": "Tether can freeze USDT at an address by adding it to the contract's blocklist, on the chains where it controls the contract. A victim should report the stolen amount, transaction hash, destination addresses and a police report through Tether's official law-enforcement or compliance contact. Tether acts on law-enforcement and verified fraud requests. A freeze stops the tokens moving, but returning them needs a police or court process and cooperation with the exchange holding the account."
      },
      {
        "q": "How do I check if my USDT is frozen?",
        "a": "Send a small transfer or look at the explorer; a blocklisted address shows a frozen balance. Tether's published list also shows frozen addresses."
      },
      {
        "q": "Can Tether unfreeze my USDT after I prove I am the victim?",
        "a": "Tether needs the coordinated legal or police process to verify ownership. A private request alone is rarely enough."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?",
        "d": "Exchanges and stablecoin issuers screen on-chain funds for links to hacks, scams, sanctions or darknet markets, and a deposit that touches…"
      },
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "Why does USDT on Ethereum require resetting approval to 0 before changing it?",
        "d": "The original Tether USD contract reverts approve(spender, amount) when the existing allowance is not zero, a guard against the approve…"
      }
    ]
  },
  {
    "slug": "crypto-incident-stolen-usdc-circle-freeze",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How does Circle freeze and return stolen USDC?",
    "shortQ": "Circle can blocklist a USDC address under its contract's admin controls. A theft victim can report the theft with transaction hashes, destination addresses, amounts and a police report to Circle's compliance team. Circle generally acts on law-enforcement or regulatory requests and its own investigation. A freeze preserves the USDC, while a final return is coordinated with police, the courts and the exchange where the account sits.",
    "title": "Circle USDC Freeze and Theft Recovery Process | AutoCat",
    "desc": "Circle can blocklist a USDC address under its contract's admin controls. A theft victim can report the theft with transaction hashes, destination addresses, amounts and a police report to Circle's…",
    "keywords": "crypto incident stolen usdc circle freeze, security incident, circle freeze return",
    "lede": "USDC has a blocklist controlled by Circle. The issuer can stop a frozen address moving, but getting the funds to the victim is a separate legal step.",
    "short": [
      {
        "b": "Circle controls the blocklist.",
        "t": "It can freeze USDC at an address. USDC has a blocklist controlled by Circle."
      },
      {
        "b": "Report with police evidence.",
        "t": "Hashes, addresses, amounts and a case number."
      },
      {
        "b": "Return is separate.",
        "t": "Police or court coordination releases the funds."
      }
    ],
    "blocks": [
      {
        "h": "The freeze power",
        "p": [
          "USDC contracts on Ethereum, Solana and other chains include a blocklist function. Circle can add an address to the list, which prevents the address from transferring USDC. Circle publishes its policy and, in some cases, its response to sanctions and fraud investigations."
        ],
        "table": {
          "head": [
            "Stage",
            "Who acts"
          ],
          "rows": [
            [
              "Identify stolen USDC address",
              "Victim and tracer"
            ],
            [
              "Notify Circle and police",
              "Victim, police and exchange"
            ],
            [
              "Blocklist address",
              "Circle"
            ],
            [
              "Verify account owner",
              "Exchange, police or court"
            ],
            [
              "Release or return funds",
              "Circle with police or court order"
            ]
          ]
        }
      },
      {
        "h": "Reporting a theft to Circle",
        "p": [
          "A victim can report through Circle's support or compliance channel, ideally with a police report and an exchange request. Include the transaction hash, the address holding the stolen USDC, the amount and the date. If the funds have moved to another chain through CCTP, the destination mint address is the relevant one for a freeze."
        ]
      },
      {
        "h": "The return process",
        "p": [
          "After a blocklist, the USDC is stuck at the address. Circle coordinates with law enforcement and the exchange that controls the account to identify the owner and arrange the return. This is not a quick process. Victims should keep the police case open and report the legal status to Circle as it changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Circle freeze and return stolen USDC?",
        "a": "Circle can blocklist a USDC address under its contract's admin controls. A theft victim can report the theft with transaction hashes, destination addresses, amounts and a police report to Circle's compliance team. Circle generally acts on law-enforcement or regulatory requests and its own investigation. A freeze preserves the USDC, while a final return is coordinated with police, the courts and the exchange where the account sits."
      },
      {
        "q": "Does Circle freeze USDC on Solana too?",
        "a": "Yes. USDC on Solana has a freeze authority controlled by Circle, and the same blocklist process applies to the Solana mint."
      },
      {
        "q": "What if the USDC was bridged through CCTP?",
        "a": "CCTP burns on the source and mints native USDC on the destination. Circle can blocklist the destination address, so include the attestation and destination transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      },
      {
        "h": "/qa/solana-token-account-frozen-usdc-blacklist.html",
        "t": "Why is my USDC token account frozen on Solana, and can it be unfrozen?",
        "d": "An SPL token account can be frozen by the mint's freeze authority, and for USDC on Solana that authority is Circle, which freezes…"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      }
    ]
  },
  {
    "slug": "crypto-incident-stolen-solana-sol-recovery",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Can stolen SOL be frozen or recovered on Solana?",
    "shortQ": "Native SOL cannot be frozen by an issuer. Unlike USDC or USDT, there is no central blocklist for SOL and no admin who can reverse a transfer. Recovery depends on the funds reaching a centralised exchange, a stablecoin issuer or a bridge with a freezing function, or on a police and validator-level investigation. File a police report, contact the exchanges that receive the SOL and trace the destination addresses quickly.",
    "title": "Can Stolen SOL Be Frozen or Recovered? | AutoCat",
    "desc": "Native SOL cannot be frozen by an issuer. Unlike USDC or USDT, there is no central blocklist for SOL and no admin who can reverse a transfer.",
    "keywords": "crypto incident stolen solana sol recovery, security incident, stolen frozen recovered",
    "lede": "Solana's native coin has no freeze switch. The chance of recovery is the chance that the coins hit a centralised checkpoint that can hold them.",
    "short": [
      {
        "b": "No issuer freeze for SOL.",
        "t": "Native SOL transfers are final and irreversible. Solana's native coin has no freeze switch."
      },
      {
        "b": "Checkpoints are exchanges.",
        "t": "A deposit to a centralised exchange can be frozen."
      },
      {
        "b": "Tokens differ.",
        "t": "A frozen USDC or a freeze-authority token can be stopped; SOL cannot."
      }
    ],
    "blocks": [
      {
        "h": "Why native SOL cannot be frozen",
        "p": [
          "Native SOL is the chain's gas and staking asset. It is held directly in accounts, and no admin key can freeze a balance or reverse a transfer. Once a transaction is finalized, the one who has the private key controls the SOL. The Solana community cannot recall it."
        ],
        "table": {
          "head": [
            "Asset",
            "Can it be frozen?"
          ],
          "rows": [
            [
              "Native SOL",
              "No"
            ],
            [
              "USDC on Solana",
              "Yes, Circle freeze authority"
            ],
            [
              "USDT on Solana",
              "Check issuer freeze authority"
            ],
            [
              "Token with freeze authority",
              "Possibly, if the authority is honest"
            ],
            [
              "SOL at a centralised exchange",
              "Yes, exchange can freeze the account"
            ],
            [
              "SOL in a DEX pool",
              "No direct freeze"
            ]
          ]
        }
      },
      {
        "h": "Where recovery becomes possible",
        "p": [
          "Recovery starts when the stolen SOL is swapped into a token with a freeze authority or deposited at a centralised exchange. A CEX can freeze the depositor's account on a police request. A stablecoin issuer can freeze the USDC or USDT that the SOL was swapped into. Bridges may be able to pause a transaction, though many decentralised bridges cannot."
        ]
      },
      {
        "h": "What a victim should do",
        "p": [
          "Send the theft hash and the first-hop addresses to the major exchanges' compliance teams and file a police report the same day. Use an analytics service to monitor the destination wallets. If the SOL went to a known exchange deposit address, ask the exchange to preserve the account and share records with the police."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can stolen SOL be frozen or recovered on Solana?",
        "a": "Native SOL cannot be frozen by an issuer. Unlike USDC or USDT, there is no central blocklist for SOL and no admin who can reverse a transfer. Recovery depends on the funds reaching a centralised exchange, a stablecoin issuer or a bridge with a freezing function, or on a police and validator-level investigation. File a police report, contact the exchanges that receive the SOL and trace the destination addresses quickly."
      },
      {
        "q": "Can validators freeze a Solana account?",
        "a": "No. Validators produce blocks but do not have an admin key over user accounts. Only the account's owner or a token's freeze authority can stop a token transfer."
      },
      {
        "q": "Does staking or a lockup make SOL recoverable?",
        "a": "If the SOL is delegated to a validator, the attacker can unstake and move it. A lockup or custodian may slow them, but not stop them if they hold the key."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sent-sol-wrong-address-recovery.html",
        "t": "I sent SOL to the wrong address — can I get it back?",
        "d": "A confirmed Solana transfer cannot be reversed; if the wrong address is a wallet you control, import that wallet and send it back, and if…"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      }
    ]
  },
  {
    "slug": "crypto-incident-stolen-bitcoin-recovery-chances",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "What are the realistic chances of recovering stolen Bitcoin?",
    "shortQ": "Recovery of stolen Bitcoin is usually low and depends on how fast and where the coins move. Bitcoin has no issuer or admin freeze. Funds that reach a regulated exchange deposit before they are withdrawn can be frozen with a police request, and law enforcement sometimes seizes servers or arrests the operator. After a mixer or a long period of dormancy, recovery becomes rare. Report early and keep the trail intact.",
    "title": "Stolen Bitcoin Recovery: Realistic Chances | AutoCat",
    "desc": "Recovery of stolen Bitcoin is usually low and depends on how fast and where the coins move.",
    "keywords": "crypto incident stolen bitcoin recovery chances, security incident, realistic chances recovering",
    "lede": "Bitcoin is designed so that nobody can reverse a transfer. The only realistic route is to catch the coins when they reach a centralised point.",
    "short": [
      {
        "b": "No Bitcoin freeze.",
        "t": "No issuer or admin can reverse a transfer. Bitcoin is designed so that nobody can reverse a transfer."
      },
      {
        "b": "Exchanges are the chokepoint.",
        "t": "A fast report can freeze a deposit."
      },
      {
        "b": "Time works against you.",
        "t": "Mixers and long dormancy make recovery unlikely."
      }
    ],
    "blocks": [
      {
        "h": "Why Bitcoin is hard to recover",
        "p": [
          "Bitcoin transactions are irreversible and the network has no issuer or administrator who can blocklist an address. A victim cannot call a support desk to freeze coins. Recovery relies on identifying where the coins are and having a court, a police force or a regulated exchange act on them."
        ],
        "table": {
          "head": [
            "Where the Bitcoin goes",
            "Recovery chance"
          ],
          "rows": [
            [
              "Exchange deposit with KYC",
              "Possible if reported fast"
            ],
            [
              "Fresh self-custody wallet",
              "Low without an arrest or seizure"
            ],
            [
              "Through a CoinJoin or mixer",
              "Low"
            ],
            [
              "To a sanctioned actor",
              "Very low"
            ],
            [
              "Seized server or arrest",
              "Possible later"
            ]
          ]
        }
      },
      {
        "h": "What raises the chance",
        "p": [
          "Chances rise when the thief is careless: an exchange deposit with KYC, a reused address, a known phishing campaign, or a server the police can seize. Early reporting can let an exchange freeze an account before the funds are withdrawn. Chain analytics that cluster the thief's wallets can also help law enforcement."
        ]
      },
      {
        "h": "What lowers or eliminates it",
        "p": [
          "Chances fall when the coins pass through a CoinJoin or a mixer, sit in a self-custody wallet controlled only by the thief, or move across borders. Older cases sometimes break open later when an exchange or police identify the operator, but most victims do not recover their coins."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the realistic chances of recovering stolen Bitcoin?",
        "a": "Recovery of stolen Bitcoin is usually low and depends on how fast and where the coins move. Bitcoin has no issuer or admin freeze. Funds that reach a regulated exchange deposit before they are withdrawn can be frozen with a police request, and law enforcement sometimes seizes servers or arrests the operator. After a mixer or a long period of dormancy, recovery becomes rare. Report early and keep the trail intact."
      },
      {
        "q": "Can Bitcoin miners or a foundation reverse a theft?",
        "a": "No. No miner, exchange or foundation has the power to reverse a confirmed Bitcoin transaction."
      },
      {
        "q": "Should I pay a recovery firm?",
        "a": "Only after verifying the firm and never with an upfront unlock fee. Most Bitcoin thefts are not recovered, so be wary of guarantees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
        "d": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device…"
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      },
      {
        "h": "/qa/crypto-fixer-recovery-agent-scam.html",
        "t": "Is a crypto 'recovery agent' or someone claiming they can return stolen USDT a scam?",
        "d": "Anyone who asks for an upfront fee, your seed phrase or remote access to recover stolen crypto is running a second scam; a confirmed…"
      }
    ]
  },
  {
    "slug": "crypto-incident-permit2-signature-drain-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My Permit2 signature was used to drain my wallet — what now?",
    "shortQ": "If a Permit2 signature was used to move tokens without a separate approval transaction, revoke your Permit2 allowance and any ERC-20 approvals for the spender from a clean wallet. Move remaining assets to a new wallet with a new seed, because the malicious site may still hold a valid signature for the rest of the period. Report the spender and the theft transaction to the police and an approval checker, and never reuse the old wallet.",
    "title": "Permit2 Signature Drain: What to Do Now | AutoCat",
    "desc": "If a Permit2 signature was used to move tokens without a separate approval transaction, revoke your Permit2 allowance and any ERC-20 approvals for the spender from a clean wallet.",
    "keywords": "crypto incident permit2 signature drain response, security incident, permit2 signature used",
    "lede": "Permit2 lets a signature authorise a token pull. A single signed message can move tokens, so revoking the allowance and abandoning the wallet are both required.",
    "short": [
      {
        "b": "Permit2 is an approval.",
        "t": "The signature authorises a spender to pull tokens. Permit2 lets a signature authorise a token pull."
      },
      {
        "b": "Revoke the allowance.",
        "t": "Reset it from a clean wallet and token approval tool."
      },
      {
        "b": "Move to a new wallet.",
        "t": "The signed permit may still be valid for more tokens."
      }
    ],
    "blocks": [
      {
        "h": "What a Permit2 signature does",
        "p": [
          "Permit2 is a universal token approval contract. A user signs an off-chain message permitting a spender to transfer tokens from their address. When the spender calls Permit2, the tokens move without a standard approval transaction. A phishing site can show a signature request that looks like a normal login or swap and use it to take everything."
        ],
        "table": {
          "head": [
            "Action",
            "Where"
          ],
          "rows": [
            [
              "Revoke Permit2 allowance",
              "Approval checker or Permit2 dashboard"
            ],
            [
              "Revoke ERC-20 allowance",
              "Token allowance page"
            ],
            [
              "Move assets",
              "New wallet with new seed"
            ],
            [
              "Report spender address",
              "Police and analytics"
            ],
            [
              "Check deadline and nonce",
              "Permit signature details if available"
            ]
          ]
        }
      },
      {
        "h": "How to revoke it",
        "p": [
          "If you still have a valid Permit2 allowance, use a tool such as Revoke.cash to revoke the token approval and the Permit2 allowance for the spender. Revoking the underlying ERC-20 approval is the strongest step. You may need the compromised wallet to sign the revocation, but the victim may no longer trust that wallet."
        ]
      },
      {
        "h": "Why the wallet should be abandoned",
        "p": [
          "A signature that was already signed can remain valid until its nonce is used or its deadline expires. Move all remaining assets to a new wallet with a new seed. Do not sign anything else with the old wallet. Report the spender contract and the drain transaction to the police and analytics team."
        ]
      }
    ],
    "faq": [
      {
        "q": "My Permit2 signature was used to drain my wallet — what now?",
        "a": "If a Permit2 signature was used to move tokens without a separate approval transaction, revoke your Permit2 allowance and any ERC-20 approvals for the spender from a clean wallet. Move remaining assets to a new wallet with a new seed, because the malicious site may still hold a valid signature for the rest of the period. Report the spender and the theft transaction to the police and an approval checker, and never reuse the old wallet."
      },
      {
        "q": "Does revoking Permit2 recover the stolen tokens?",
        "a": "No. It only stops further withdrawals. The stolen tokens are already moved and need a tracing and freeze process."
      },
      {
        "q": "Can the attacker use the signature again after I revoke?",
        "a": "Revoking the allowance should invalidate the permission. If the signature has a separate validity on the token side, moving to a new wallet is the safe step."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-incident-eip-7702-sweep-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "What is an EIP-7702 sweep and what do I do after one?",
    "shortQ": "EIP-7702 lets an ordinary Ethereum account set code that delegates to a smart contract. In a sweep attack, a malicious signature authorises a delegation that lets the attacker's contract move your funds. Move any remaining assets to a fresh wallet with a new seed immediately, stop signing requests from the compromised account and check whether the wallet offers a way to reset the delegation. Report the sweep transaction to police and analytics; the old address is no longer safe.",
    "title": "EIP-7702 Sweep Attack: Response Guide | AutoCat",
    "desc": "EIP-7702 lets an ordinary Ethereum account set code that delegates to a smart contract. In a sweep attack, a malicious signature authorises a delegation that lets the attacker's contract move your…",
    "keywords": "crypto incident eip 7702 sweep response, security incident, 7702 sweep",
    "lede": "Under EIP-7702 your account can act like a smart contract. If the delegation points to the attacker's code, they can sweep funds without your wallet confirming each transfer.",
    "short": [
      {
        "b": "A delegation changes the account.",
        "t": "The EOA code is set to an attacker's contract. Under EIP-7702 your account can act like a smart contract."
      },
      {
        "b": "Move remaining funds first.",
        "t": "A new wallet with a new seed is the priority."
      },
      {
        "b": "Reset the delegation.",
        "t": "If the wallet allows, remove the code delegation."
      }
    ],
    "blocks": [
      {
        "h": "How a 7702 sweep works",
        "p": [
          "EIP-7702 was added to Ethereum to let externally owned accounts delegate their code to a smart contract. The account owner signs an authorization that assigns the delegation. A common phishing pattern tricks the victim into signing an authorization that points to a contract controlled by the attacker, which then has the power to move tokens out."
        ],
        "table": {
          "head": [
            "Item",
            "Where to find it"
          ],
          "rows": [
            [
              "Authorization tuple",
              "Transaction data or explorer details"
            ],
            [
              "Delegate contract",
              "Code address set on the account"
            ],
            [
              "Sweep transaction",
              "Outbound transfer from the EOA"
            ],
            [
              "Remaining approvals",
              "Approval checker"
            ],
            [
              "New wallet",
              "Fresh seed on a clean device"
            ]
          ]
        }
      },
      {
        "h": "The immediate response",
        "p": [
          "Move any remaining assets to a new wallet with a new seed immediately. Do not sign further transactions with the compromised address. Some wallets can clear the delegation by signing a new authorization to the zero address or a safe implementation; use only a trusted wallet or a tool confirmed by the wallet provider. Check token approvals and revoke them if safe."
        ]
      },
      {
        "h": "What to tell the police",
        "p": [
          "Report the sweep transaction and the malicious delegation address to the police and blockchain analytics. The explorer may show the authorization tuple and the delegate address. Record that address for exchanges so they can monitor for deposits from the contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an EIP-7702 sweep and what do I do after one?",
        "a": "EIP-7702 lets an ordinary Ethereum account set code that delegates to a smart contract. In a sweep attack, a malicious signature authorises a delegation that lets the attacker's contract move your funds. Move any remaining assets to a fresh wallet with a new seed immediately, stop signing requests from the compromised account and check whether the wallet offers a way to reset the delegation. Report the sweep transaction to police and analytics; the old address is no longer safe."
      },
      {
        "q": "Can the attacker sweep again after I reset the delegation?",
        "a": "Once the delegation is removed and the assets are moved, the old account has nothing to take. Treat the old seed as compromised if it was ever exposed in the same phishing flow."
      },
      {
        "q": "Does this affect all Ethereum wallets?",
        "a": "Only accounts that sign an EIP-7702 authorization. A hardware wallet should show the authorization clearly; reject requests you do not understand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
        "d": "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee…"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      }
    ]
  },
  {
    "slug": "crypto-incident-seed-screenshot-cloud-exposed",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Is a seed phrase screenshot stored in the cloud compromised?",
    "shortQ": "Treat a seed phrase screenshot in iCloud, Google Photos, a chat backup or a cloud note as compromised. Cloud accounts get phished, synced to new devices and breached. Delete the image and the backup copies, check the cloud account for unknown devices and forwarding rules, and then move the funds to a new wallet with a new seed generated on a clean device. Do not rely on deleting a screenshot to make an exposed seed safe again.",
    "title": "Seed Phrase Screenshot in the Cloud: Assume Compromised | AutoCat",
    "desc": "Treat a seed phrase screenshot in iCloud, Google Photos, a chat backup or a cloud note as compromised.",
    "keywords": "crypto incident seed screenshot cloud exposed, security incident, seed phrase screenshot",
    "lede": "A seed phrase is a key. A screenshot copies it to every synced device and backup, any of which can leak it.",
    "short": [
      {
        "b": "Copies multiply.",
        "t": "Cloud sync and backups create many copies. A seed phrase is a key."
      },
      {
        "b": "Deleting is not enough.",
        "t": "Deletion does not prove no one saw the image."
      },
      {
        "b": "New seed and wallet.",
        "t": "Move the funds and retire the exposed words."
      }
    ],
    "blocks": [
      {
        "h": "Why a cloud screenshot is a risk",
        "p": [
          "A screenshot of a seed phrase is copied to cloud photo libraries, chat backups and device backups. A phishing link in the cloud account, a compromised family member's device or a data breach can expose it. Some photo apps scan the text in images, which adds another copy of your words inside the service's systems."
        ],
        "table": {
          "head": [
            "Risk",
            "Action"
          ],
          "rows": [
            [
              "Seed screenshot in Photos",
              "Delete, then assume exposed"
            ],
            [
              "Cloud backup of phone",
              "Check backup list and delete"
            ],
            [
              "Chat message to self",
              "Delete the message and media"
            ],
            [
              "Cloud account logged in on old device",
              "Sign out all sessions"
            ],
            [
              "Same seed used in other wallets",
              "Move all funds from that seed"
            ]
          ]
        }
      },
      {
        "h": "What to do with the account",
        "p": [
          "Check the cloud account's active sessions, recovery addresses and app connections. Turn on app-based two-factor authentication. Delete the screenshot and all its backups, including recently deleted folders, but assume that the words have already leaked."
        ]
      },
      {
        "h": "Move the funds",
        "p": [
          "Create a new wallet on a clean device or hardware wallet with a new seed. Move the funds, starting with the largest balances. Revoke old approvals and stop using the exposed seed. If the screenshot included a password or another secret, change that too."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a seed phrase screenshot stored in the cloud compromised?",
        "a": "Treat a seed phrase screenshot in iCloud, Google Photos, a chat backup or a cloud note as compromised. Cloud accounts get phished, synced to new devices and breached. Delete the image and the backup copies, check the cloud account for unknown devices and forwarding rules, and then move the funds to a new wallet with a new seed generated on a clean device. Do not rely on deleting a screenshot to make an exposed seed safe again."
      },
      {
        "q": "What if the screenshot was never synced to the cloud?",
        "a": "Even a local screenshot is exposed to the phone's backup, gallery and any app with photo access. A new seed is the safe choice for significant funds."
      },
      {
        "q": "Can I encrypt the screenshot instead?",
        "a": "Encryption reduces the risk only if the passphrase is strong and never stored with the file. A paper or steel backup is simpler for most users."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-screenshot-icloud.html",
        "t": "I took a screenshot of my seed phrase — is it still safe after I delete it?",
        "d": "No: a screenshot of a seed phrase is copied into the photo library, synced to iCloud or Google Photos, and a deleted photo stays in the…"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      },
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      }
    ]
  },
  {
    "slug": "crypto-incident-withdrawal-whitelist-changed",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "An attacker changed my exchange withdrawal whitelist — what now?",
    "shortQ": "Disable withdrawals immediately, sign out all sessions and reset your password and 2FA from a clean device. Then contact the exchange through its official security channel and ask it to review the whitelist change, any pending withdrawal and the account's API keys. Check your email for forwarding rules or a compromised mailbox. If a withdrawal has already left, send the hash and destination to the exchange fraud team and file a police report.",
    "title": "Exchange Withdrawal Whitelist Changed by an Attacker | AutoCat",
    "desc": "Disable withdrawals immediately, sign out all sessions and reset your password and 2FA from a clean device.",
    "keywords": "crypto incident withdrawal whitelist changed, security incident, attacker changed exchange",
    "lede": "A changed whitelist means someone has account access. Freeze the exit and rebuild the access from a clean device.",
    "short": [
      {
        "b": "Disable withdrawals.",
        "t": "Stop any pending transfer to the new address. A changed whitelist means someone has account access."
      },
      {
        "b": "Reset from a clean device.",
        "t": "Password, 2FA and sessions."
      },
      {
        "b": "Ask support to review.",
        "t": "Whitelist change, pending withdrawals and API keys."
      }
    ],
    "blocks": [
      {
        "h": "Immediate steps",
        "p": [
          "Turn off withdrawals or enable the withdrawal lock in the exchange security settings. Sign out all sessions and revoke API keys. Change the password and replace the authenticator from a clean device, and review the email account for forwarding rules, new recovery addresses and active sessions."
        ],
        "table": {
          "head": [
            "Check",
            "What to look for"
          ],
          "rows": [
            [
              "Whitelist settings",
              "New addresses and recent edits"
            ],
            [
              "Withdrawal history",
              "Pending or completed transfers"
            ],
            [
              "API keys",
              "Newly created keys or permissions"
            ],
            [
              "Login history",
              "Unfamiliar IP or device"
            ],
            [
              "Email",
              "Forwarding rules or mailbox access"
            ],
            [
              "2FA",
              "Changed authenticator or removed method"
            ]
          ]
        }
      },
      {
        "h": "What the exchange can see",
        "p": [
          "Contact the exchange's security or fraud team with the time of the whitelist change and any confirmation emails. Ask them to reverse the whitelist entry, freeze pending withdrawals and check the IP and device that made the change. The exchange can see the login logs and can restore your account controls."
        ]
      },
      {
        "h": "If funds have already left",
        "p": [
          "If a withdrawal already left the account, give the exchange the transaction hash and destination address. The exchange may be able to freeze the destination if it is an internal account. File a police report and include the whitelist change in the timeline."
        ]
      }
    ],
    "faq": [
      {
        "q": "An attacker changed my exchange withdrawal whitelist — what now?",
        "a": "Disable withdrawals immediately, sign out all sessions and reset your password and 2FA from a clean device. Then contact the exchange through its official security channel and ask it to review the whitelist change, any pending withdrawal and the account's API keys. Check your email for forwarding rules or a compromised mailbox. If a withdrawal has already left, send the hash and destination to the exchange fraud team and file a police report."
      },
      {
        "q": "How could the attacker change my whitelist if I have 2FA?",
        "a": "The attacker may have taken over your email, a session or the authenticator backup. Check every login path, not only the exchange."
      },
      {
        "q": "Can the exchange undo the whitelist change?",
        "a": "It can remove or lock the entry and hold pending withdrawals. It cannot reverse a completed on-chain transfer once it is sent."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      }
    ]
  },
  {
    "slug": "crypto-incident-2fa-disabled-attacker-recovery",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My 2FA was disabled by an attacker — can I recover the account?",
    "shortQ": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your email or phone, so secure those first. Contact the exchange's official support with your identity documents and a police report, ask for the account to be locked during the review, and check for API keys or withdrawal addresses the attacker added. If you cannot regain control, ask the exchange to freeze the account.",
    "title": "2FA Disabled by an Attacker: Account Recovery | AutoCat",
    "desc": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your email or phone, so secure those first.",
    "keywords": "crypto incident 2fa disabled attacker recovery, security incident, disabled attacker recover",
    "lede": "A disabled 2FA means the attacker had enough access to change the security settings. The recovery has to rebuild the email, phone and exchange together.",
    "short": [
      {
        "b": "Secure email and phone first.",
        "t": "They are how the attacker reset your 2FA. A disabled 2FA means the attacker had enough access to change the security settings."
      },
      {
        "b": "Ask the exchange to lock.",
        "t": "Request an urgent security hold during the review."
      },
      {
        "b": "Verify identity.",
        "t": "ID, selfie and police report speed the recovery."
      }
    ],
    "blocks": [
      {
        "h": "What the attacker did",
        "p": [
          "An attacker disables 2FA after taking over the email account or the phone number used for recovery, or after convincing support to reset it. Check your email account for forwarding rules, active sessions and a changed recovery phone, and check your mobile carrier for a SIM swap or port-out."
        ],
        "table": {
          "head": [
            "Recovery step",
            "Who performs it"
          ],
          "rows": [
            [
              "Lock the exchange account",
              "Support request"
            ],
            [
              "Secure email and phone",
              "You, with provider support"
            ],
            [
              "Identity verification",
              "You and exchange compliance"
            ],
            [
              "Reset 2FA and password",
              "You after the lock"
            ],
            [
              "Review API keys and withdrawals",
              "You and support"
            ],
            [
              "Police report",
              "You for the investigation"
            ]
          ]
        }
      },
      {
        "h": "The recovery process",
        "p": [
          "Contact the exchange's official security or support channel and ask for the account to be locked. Provide your ID, a selfie if required, the account email, the approximate time of the change and the police report number. The exchange will review the account history and reset the 2FA to a new device you control."
        ]
      },
      {
        "h": "What to check after access returns",
        "p": [
          "After you regain access, review API keys, withdrawal addresses, whitelist entries, open orders and login history. Re-enable a strong hardware-key or app-based 2FA. Do not use SMS if you can avoid it."
        ]
      }
    ],
    "faq": [
      {
        "q": "My 2FA was disabled by an attacker — can I recover the account?",
        "a": "Yes, you can usually recover the account through the exchange's identity verification process, but the attacker may have access to your email or phone, so secure those first. Contact the exchange's official support with your identity documents and a police report, ask for the account to be locked during the review, and check for API keys or withdrawal addresses the attacker added. If you cannot regain control, ask the exchange to freeze the account."
      },
      {
        "q": "Can an exchange reset my 2FA if I lost my phone and the attacker also has access?",
        "a": "It will first verify your identity and may require a waiting period. The police report and a clear history of the takeover help."
      },
      {
        "q": "Should I close the account after recovery?",
        "a": "If the exchange has been fully cleaned and you trust the device, you can keep it with new 2FA. If not, move the funds to a new wallet and a different exchange."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-2fa-backup-codes-lost.html",
        "t": "I lost my authenticator and the 2FA backup codes — can I recover my exchange account?",
        "d": "Yes, but only through the exchange's official 2FA reset process: you open a recovery request from inside the login page, verify identity…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      }
    ]
  },
  {
    "slug": "crypto-incident-prove-theft-to-tax-authority",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "How do I prove a crypto theft to a tax authority?",
    "shortQ": "To prove a crypto theft to a tax authority, provide the police report, the transaction hashes that show the assets leaving your wallet, your pre-theft ownership records and a value at the date of loss. Explain in a written statement what happened and attach the exchange statements. Tax authorities in many countries do not treat a personal crypto theft as an automatic deduction, so get the documentation right and have an accountant confirm the rule.",
    "title": "Proving a Crypto Theft to a Tax Authority | AutoCat",
    "desc": "To prove a crypto theft to a tax authority, provide the police report, the transaction hashes that show the assets leaving your wallet, your pre-theft ownership records and a value at the date of…",
    "keywords": "crypto incident prove theft to tax authority, security incident, prove crypto theft",
    "lede": "A tax authority wants three things: proof you owned the asset, proof it left without your consent and a defensible value. Build the file around those three points.",
    "short": [
      {
        "b": "Proof of ownership.",
        "t": "Wallet address, acquisition records and pre-theft balances. A tax authority wants three things: proof you owned the asset, proof it left without your consent and a defensible value."
      },
      {
        "b": "Proof of loss.",
        "t": "Transactions showing the unauthorized transfer."
      },
      {
        "b": "Valuation.",
        "t": "A price source at the date and time of the loss."
      }
    ],
    "blocks": [
      {
        "h": "The proof package",
        "p": [
          "Start with the police report and the case number. Then show ownership: your wallet address, the transactions that funded it and exchange withdrawal records. Show the unauthorized transfer out with the hash, date, asset and amount. Attach a price screenshot from a reputable source at the time of the loss and a calculation if several assets were taken."
        ],
        "table": {
          "head": [
            "Document",
            "Purpose"
          ],
          "rows": [
            [
              "Police report",
              "Proof the theft was reported"
            ],
            [
              "Wallet and acquisition records",
              "Proof of ownership"
            ],
            [
              "Theft transaction hash",
              "Proof the assets left"
            ],
            [
              "Price at date of loss",
              "Valuation"
            ],
            [
              "Signed statement",
              "Your account of the event"
            ],
            [
              "Accountant note",
              "Correct treatment under local law"
            ]
          ]
        }
      },
      {
        "h": "The written statement",
        "p": [
          "Write a short signed statement describing the theft, how you discovered it and the steps you took. Include the exchange or issuer freeze attempts and any recovery. The statement should be factual and consistent with the police report and the evidence files."
        ]
      },
      {
        "h": "Country differences",
        "p": [
          "Tax treatment differs. Some countries allow a theft loss deduction with strict conditions; others restrict personal casualty losses or treat stolen crypto as a capital asset loss. A tax authority may question whether an unreported theft is a loss at all until the police case is closed. Confirm the local rule with an accountant before you claim."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I prove a crypto theft to a tax authority?",
        "a": "To prove a crypto theft to a tax authority, provide the police report, the transaction hashes that show the assets leaving your wallet, your pre-theft ownership records and a value at the date of loss. Explain in a written statement what happened and attach the exchange statements. Tax authorities in many countries do not treat a personal crypto theft as an automatic deduction, so get the documentation right and have an accountant confirm the rule."
      },
      {
        "q": "Can I deduct a crypto theft in Korea?",
        "a": "Individual crypto losses are restricted under current Korean rules. Ask a Korean tax accountant before claiming, because the treatment depends on the holding and the loss."
      },
      {
        "q": "Do I need a court judgment to prove the loss?",
        "a": "Not usually. A police report and the blockchain evidence are the base, but an unrecovered loss may need to be documented as worthless before some tax systems accept it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      },
      {
        "h": "/qa/crypto-cex-tax-form-w8ben-crs.html",
        "t": "Why is the exchange asking me to fill in a W-8BEN or CRS tax form?",
        "d": "Exchanges collect tax self-certifications by law: a W-8BEN (W-9 for US persons) tells a US-facing venue you are a foreign person and…"
      },
      {
        "h": "/qa/crypto-airdrop-tax-how-taxed.html",
        "t": "How are crypto airdrops taxed?",
        "d": "It depends on your country, but the common pattern is two steps: the airdrop tokens are treated as ordinary income at their fair market…"
      }
    ]
  },
  {
    "slug": "crypto-incident-fake-support-remote-access",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "A fake support agent took remote control of my PC — what now?",
    "shortQ": "Disconnect the computer from the internet, unplug the remote-access session and do not reconnect until it is cleaned. From a different device, change the passwords on your email, exchanges and wallets, revoke sessions and check for clipboard or browser tampering. If the agent saw a seed phrase or password, treat the wallet as compromised and move the funds to a new wallet. Report the call or chat to the real exchange and the police.",
    "title": "Fake Crypto Support With Remote Access: Response | AutoCat",
    "desc": "Disconnect the computer from the internet, unplug the remote-access session and do not reconnect until it is cleaned.",
    "keywords": "crypto incident fake support remote access, security incident, fake support agent",
    "lede": "Once an attacker has your screen, they have everything you typed or opened. The response starts with cutting the connection, then rebuilding access from another device.",
    "short": [
      {
        "b": "Cut the remote session.",
        "t": "Disconnect the network and end the remote tool. Once an attacker has your screen, they have everything you typed or opened."
      },
      {
        "b": "Change from another device.",
        "t": "Email, exchange and wallet passwords may be exposed."
      },
      {
        "b": "Treat a seed view as leaked.",
        "t": "Move funds to a new wallet with a new seed."
      }
    ],
    "blocks": [
      {
        "h": "What the fake agent does",
        "p": [
          "A fake support agent contacts the victim through a pop-up, a phone call, a social-media DM or a search ad. They ask to connect with AnyDesk, TeamViewer or a browser remote tool to 'fix' a frozen withdrawal or verify the wallet. Once connected they open the exchange, a wallet or a text file and may copy the seed or make a withdrawal while the victim watches."
        ],
        "table": {
          "head": [
            "Exposure",
            "Action"
          ],
          "rows": [
            [
              "Agent viewed your wallet seed",
              "New wallet and move funds"
            ],
            [
              "You typed a password on the call",
              "Change it from another device"
            ],
            [
              "Agent made a withdrawal",
              "Send hash to exchange and police"
            ],
            [
              "Remote tool still installed",
              "Uninstall and scan"
            ],
            [
              "Agent saw your email",
              "Change password and check forwards"
            ]
          ]
        }
      },
      {
        "h": "Immediate response",
        "p": [
          "Disconnect the device from the network and close the remote session. From another device, change the passwords on your email and exchanges, revoke active sessions and 2FA methods, and check your wallets. Check the computer's extensions and clipboard for tampering before using it again."
        ]
      },
      {
        "h": "After the cleanup",
        "p": [
          "If the attacker saw the seed phrase or a private key, create a new wallet on a clean device and move the funds. Report the incident to the real exchange's official security team with the time, the number or account that called and the withdrawal hashes. Keep screenshots of the remote session and the caller details for the police report."
        ]
      }
    ],
    "faq": [
      {
        "q": "A fake support agent took remote control of my PC — what now?",
        "a": "Disconnect the computer from the internet, unplug the remote-access session and do not reconnect until it is cleaned. From a different device, change the passwords on your email, exchanges and wallets, revoke sessions and check for clipboard or browser tampering. If the agent saw a seed phrase or password, treat the wallet as compromised and move the funds to a new wallet. Report the call or chat to the real exchange and the police."
      },
      {
        "q": "Does an exchange support agent ever ask for remote access?",
        "a": "No legitimate exchange asks you to install a remote-access tool or to share a seed phrase or password. Treat any such request as a scam."
      },
      {
        "q": "Can I remove the remote tool after the session?",
        "a": "Yes, but do not trust the computer until it is scanned and passwords are changed from a clean device."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-remote-access-screen-share-security.html",
        "t": "A 'security team' asked me to install AnyDesk or share my screen to fix my exchange — is that a scam?",
        "d": "Yes: no exchange, bank or wallet support asks you to install remote-access software such as AnyDesk, TeamViewer or QuickSupport, or to…"
      },
      {
        "h": "/qa/crypto-fake-exchange-support-telegram-dm.html",
        "t": "Someone messaged me on Telegram claiming to be exchange support — what should I do?",
        "d": "Legitimate exchanges do not message you first on Telegram, Discord or WhatsApp, and their support never asks for a password, 2FA code…"
      },
      {
        "h": "/qa/crypto-evmdev-accesscontrol-missing-role.html",
        "t": "How do I fix 'AccessControl: account is missing role'?",
        "d": "The caller does not hold the bytes32 role required by the function's onlyRole modifier. Read the role constant (often…"
      }
    ]
  },
  {
    "slug": "crypto-incident-phone-stolen-wallet-app",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My phone with a crypto wallet app was stolen — what should I do?",
    "shortQ": "Use another device to secure the accounts that can reach your funds: sign in to your exchange and disable withdrawals or change the password, revoke your mobile carrier number and add a port-out lock, and change the email password. If the phone had a hot wallet whose seed was stored on the device, assume the thief can open it and move the funds to a new wallet. Report the theft to the carrier and the police, and wipe the device remotely if you can.",
    "title": "Phone Stolen With a Wallet App: What to Do | AutoCat",
    "desc": "Use another device to secure the accounts that can reach your funds: sign in to your exchange and disable withdrawals or change the password, revoke your mobile carrier number and add a port-out…",
    "keywords": "crypto incident phone stolen wallet app, security incident, phone crypto wallet",
    "lede": "A stolen phone may be locked, but a wallet app with a stored seed and a known passcode is an open wallet. Secure the accounts from another device first.",
    "short": [
      {
        "b": "Another device, immediately.",
        "t": "Change email and exchange passwords and sessions. A stolen phone may be locked, but a wallet app with a stored seed and a known passcode is an open wallet."
      },
      {
        "b": "Wallet seed on the phone.",
        "t": "Assume it is exposed and move to a new wallet."
      },
      {
        "b": "Carrier and police.",
        "t": "Block the number and the SIM; report the handset."
      }
    ],
    "blocks": [
      {
        "h": "The first actions from another device",
        "p": [
          "From a computer or a family phone, sign in to your email and exchange accounts. Change the password, revoke all sessions and remove the phone from the trusted devices list. If the exchange supports it, temporarily disable withdrawals. Check for an authenticator app that was only on the stolen phone and re-enroll it."
        ],
        "table": {
          "head": [
            "Asset",
            "Action"
          ],
          "rows": [
            [
              "Exchange account",
              "Change password, revoke sessions"
            ],
            [
              "Email account",
              "New password and 2FA"
            ],
            [
              "Hot wallet on phone",
              "Move to new wallet if seed was stored"
            ],
            [
              "SIM and number",
              "Suspend, block porting"
            ],
            [
              "Phone data",
              "Remote lock or erase if available"
            ],
            [
              "Physical phone",
              "Report stolen to carrier and police"
            ]
          ]
        }
      },
      {
        "h": "If the wallet was self-custody",
        "p": [
          "If the phone had a self-custody wallet and the seed phrase was stored on it, the thief can open the wallet if they know or guess the passcode. Create a new wallet on a clean device and move the assets. If the seed was not on the phone and the wallet only signs for small amounts, you may be able to recover with the seed on a new device, but check whether the thief made any transaction."
        ]
      },
      {
        "h": "Lock the phone and the number",
        "p": [
          "Call the carrier to suspend the SIM and block number porting. Report the phone as stolen with the IMEI and file a police report. Use the phone's find-my-device service to lock or erase it, but do that only after you have secured the accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "My phone with a crypto wallet app was stolen — what should I do?",
        "a": "Use another device to secure the accounts that can reach your funds: sign in to your exchange and disable withdrawals or change the password, revoke your mobile carrier number and add a port-out lock, and change the email password. If the phone had a hot wallet whose seed was stored on the device, assume the thief can open it and move the funds to a new wallet. Report the theft to the carrier and the police, and wipe the device remotely if you can."
      },
      {
        "q": "Does the wallet app password protect my funds if the phone is stolen?",
        "a": "It is only a screen lock. If the seed is stored on the phone, a thief with the device may extract it, especially if the passcode is weak or known."
      },
      {
        "q": "Should I wipe the phone remotely right away?",
        "a": "Secure the accounts first. A remote wipe may remove evidence, but if the phone has a wallet seed on it, erasing it can stop a thief from reading it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-wallet-ledger-metamask-open-app-error.html",
        "t": "Why does MetaMask say the Ledger app is closed or the device is locked?",
        "d": "MetaMask is connected to a Ledger hardware wallet, but the Ledger must be unlocked, the Ethereum app must be open on the device and…"
      },
      {
        "h": "/qa/crypto-hardware-wallet-contract-data-disabled.html",
        "t": "Why does my hardware wallet say contract data or blind signing is disabled?",
        "d": "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device"
      },
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      }
    ]
  },
  {
    "slug": "crypto-incident-laptop-stolen-wallet-extension",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My laptop with a wallet extension was stolen — what do I do?",
    "shortQ": "Change the passwords on your email and exchange accounts from another device, revoke all sessions and move any self-custody funds whose seed was stored in the laptop's browser wallet. A browser wallet is usually protected by a password, but the seed or extension data may be on disk, so assume the worst. Sign in to your wallet's connected apps and disconnect sessions, report the laptop stolen to the police if it held financial data and consider a hardware wallet for the new seed.",
    "title": "Stolen Laptop With a Browser Wallet: Response | AutoCat",
    "desc": "Change the passwords on your email and exchange accounts from another device, revoke all sessions and move any self-custody funds whose seed was stored in the laptop's browser wallet.",
    "keywords": "crypto incident laptop stolen wallet extension, security incident, laptop wallet extension",
    "lede": "A stolen laptop is both a physical loss and a key loss. If the browser wallet's seed is on the disk, the password is a speed bump, not a wall.",
    "short": [
      {
        "b": "Change passwords from another device.",
        "t": "The browser may have saved them. A stolen laptop is both a physical loss and a key loss."
      },
      {
        "b": "Browser wallet seed.",
        "t": "Assume exposed; move to a new wallet."
      },
      {
        "b": "Disconnect dApps.",
        "t": "Revoke sessions and approvals from a clean device."
      }
    ],
    "blocks": [
      {
        "h": "What a thief can get from a laptop",
        "p": [
          "A laptop can hold saved browser passwords, extension wallet data, seed phrase notes and active sessions. A strong device password and disk encryption help, but a stolen unlocked laptop or an offline disk attack may expose the wallet. Assume the browser wallet is compromised if the seed was stored there."
        ],
        "table": {
          "head": [
            "Data on laptop",
            "Risk if stolen"
          ],
          "rows": [
            [
              "Browser password manager",
              "High; change all saved passwords"
            ],
            [
              "Wallet extension",
              "High if seed is stored; assume compromised"
            ],
            [
              "Text file with seed",
              "Very high; move funds"
            ],
            [
              "Active sessions",
              "Check and revoke"
            ],
            [
              "Wallet approvals",
              "Review and revoke from new device"
            ]
          ]
        }
      },
      {
        "h": "What to secure first",
        "p": [
          "From another device, change your email password, sign out sessions and review forwarding rules. Change exchange passwords and revoke API keys. Move any self-custody funds whose seed was on the laptop to a new wallet generated on a clean device. Disconnect connected apps and revoke approvals from the old address."
        ]
      },
      {
        "h": "Prevention for the new setup",
        "p": [
          "For the future, generate and store the seed offline on a hardware wallet or paper, not in a browser note. Use full-disk encryption and a strong login password and enable find-my-device. Report the theft to the police and keep the serial number."
        ]
      }
    ],
    "faq": [
      {
        "q": "My laptop with a wallet extension was stolen — what do I do?",
        "a": "Change the passwords on your email and exchange accounts from another device, revoke all sessions and move any self-custody funds whose seed was stored in the laptop's browser wallet. A browser wallet is usually protected by a password, but the seed or extension data may be on disk, so assume the worst. Sign in to your wallet's connected apps and disconnect sessions, report the laptop stolen to the police if it held financial data and consider a hardware wallet for the new seed."
      },
      {
        "q": "Does disk encryption protect a stolen laptop?",
        "a": "It protects if the laptop is off or locked. If it was unlocked or the password is weak, it may not. Treat the wallet seed as exposed."
      },
      {
        "q": "Can a thief use my browser wallet without my computer password?",
        "a": "They would still need the wallet's password or an unlocked session. Without the password, the risk is lower, but you cannot rely on it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-t22-wallet-unsupported-extension.html",
        "t": "Why does my wallet or DEX refuse a Token-2022 token with extensions?",
        "d": "Wallets and DEXes must explicitly support the Token-2022 program and understand each extension. Older tools only query the classic Token…"
      },
      {
        "h": "/qa/crypto-google-search-ad-fake-wallet-site.html",
        "t": "I clicked a search ad for MetaMask or Ledger and landed on a fake site — how do I spot it?",
        "d": "Search ads and sponsored links can point to lookalike wallet websites with domains like metamask-wallet or ledger-live-download; the real…"
      },
      {
        "h": "/qa/crypto-sec-browser-cpu-cryptojacking.html",
        "t": "Why is my browser using 100% CPU on some websites — is it mining crypto?",
        "d": "In-browser cryptojacking runs a JavaScript miner in a page or an extension, usually to mine Monero with your CPU: the tab pegs one core…"
      }
    ]
  },
  {
    "slug": "crypto-incident-seed-entered-phishing-site-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "I entered my seed phrase on a phishing site — what next?",
    "shortQ": "Your seed phrase is now compromised, even if no funds have moved yet. Create a new wallet with a new seed on a clean device and move all assets to it immediately. Do not keep using the old wallet or wait to see if the attacker acts, because they often sweep the account shortly after receiving the phrase. Revoke approvals if possible, secure your email and other passwords and report the phishing site.",
    "title": "Entered Seed on a Phishing Site: Immediate Steps | AutoCat",
    "desc": "Your seed phrase is now compromised, even if no funds have moved yet. Create a new wallet with a new seed on a clean device and move all assets to it immediately.",
    "keywords": "crypto incident seed entered phishing site response, security incident, entered seed phrase",
    "lede": "A typed seed is a stolen key. The site can import it and empty the wallet at any moment, so moving the funds is the only effective response.",
    "short": [
      {
        "b": "Assume the wallet is stolen.",
        "t": "The attacker can import the seed immediately. A typed seed is a stolen key."
      },
      {
        "b": "New wallet, new seed.",
        "t": "Move funds before the sweep."
      },
      {
        "b": "Secure email and passwords.",
        "t": "The site may have captured more than the seed."
      }
    ],
    "blocks": [
      {
        "h": "The first 30 minutes",
        "p": [
          "Do not spend time changing the password of the old wallet; it does not help. On a clean device, create a new wallet with a brand-new seed phrase. Send the assets from the compromised wallet to the new one, largest balances first. If the wallet has staking or locked positions, check the exit route immediately."
        ],
        "table": {
          "head": [
            "Step",
            "Action"
          ],
          "rows": [
            [
              "Create new wallet",
              "Clean device, new seed"
            ],
            [
              "Move funds",
              "Largest balances first"
            ],
            [
              "Record the phishing URL",
              "Screenshot for the report"
            ],
            [
              "Check other data entered",
              "Change passwords if needed"
            ],
            [
              "Police and host report",
              "If funds moved or as prevention"
            ]
          ]
        }
      },
      {
        "h": "If funds have already moved",
        "p": [
          "If the funds are already gone, the attacker moved faster. Record the outgoing transactions, destination addresses and the phishing URL. Report to the police, the exchange or issuer where the funds land, and the hosting provider of the phishing site."
        ]
      },
      {
        "h": "Report the phishing site",
        "p": [
          "Check what else the phishing page asked for. Some fake wallet pages also collect an email, a password, a phone number or a verification code. Change the password on any account you entered and enable strong 2FA. Never use the old seed again for any wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "I entered my seed phrase on a phishing site — what next?",
        "a": "Your seed phrase is now compromised, even if no funds have moved yet. Create a new wallet with a new seed on a clean device and move all assets to it immediately. Do not keep using the old wallet or wait to see if the attacker acts, because they often sweep the account shortly after receiving the phrase. Revoke approvals if possible, secure your email and other passwords and report the phishing site."
      },
      {
        "q": "What if the phishing site showed an error and did not accept my phrase?",
        "a": "Assume it captured the words anyway. A site can submit the form even while showing an error. Move the funds."
      },
      {
        "q": "Can a wallet password stop an attacker who has my seed?",
        "a": "No. The seed regenerates the keys and bypasses the wallet password. Only a new seed protects the funds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-seed-phrase-phishing-typed-on-site.html",
        "t": "I typed my seed phrase into a website — what should I do right now?",
        "d": "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does"
      },
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      },
      {
        "h": "/qa/crypto-fake-ledger-live-popup-seed.html",
        "t": "Is a popup or email asking me to 'verify Ledger Live' or enter my recovery phrase a scam?",
        "d": "Ledger never asks for your 24-word recovery phrase and Ledger Live never shows a browser popup asking to verify your wallet; a fake Ledger…"
      }
    ]
  },
  {
    "slug": "crypto-incident-signed-unknown-transaction-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "I signed an unknown transaction — what can I do now?",
    "shortQ": "Open the transaction hash and read what it actually did: a token approval, a transfer or a contract call. If it granted an approval, revoke it from a clean wallet and check for infinite allowances. If it moved funds, treat it as a theft and trace the destination. Move any remaining assets to a new wallet, disconnect the site, and report the transaction and the site to the police and the analytics team.",
    "title": "Signed an Unknown Transaction: Damage Control | AutoCat",
    "desc": "Open the transaction hash and read what it actually did: a token approval, a transfer or a contract call.",
    "keywords": "crypto incident signed unknown transaction response, security incident, signed unknown transaction",
    "lede": "A signature is already executed. The response depends on the calldata: if it gave permission, revoke it; if it moved funds, trace them and protect the rest.",
    "short": [
      {
        "b": "Read the transaction.",
        "t": "Approval, transfer or contract call changes the response. A signature is already executed."
      },
      {
        "b": "Revoke what it granted.",
        "t": "An approval can still be cancelled."
      },
      {
        "b": "Secure the rest.",
        "t": "Move remaining assets to a new wallet."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction might have done",
        "p": [
          "Open the transaction hash in the explorer and look at the method, the logs and the token transfers. A transaction calling an approve or setApprovalForAll function grants a spender permission. A transfer moves assets. A call to an unfamiliar contract may have both moved funds and left an open approval."
        ],
        "table": {
          "head": [
            "Transaction type",
            "What to do"
          ],
          "rows": [
            [
              "ERC-20 approve",
              "Revoke the spender allowance"
            ],
            [
              "setApprovalForAll",
              "Revoke the NFT operator approval"
            ],
            [
              "Token transfer",
              "Treat as theft and trace"
            ],
            [
              "Contract call with unknown data",
              "Check logs; assume approval may remain"
            ],
            [
              "Permit signature",
              "Revoke the Permit2 or token allowance"
            ]
          ]
        }
      },
      {
        "h": "The response for each type",
        "p": [
          "For an approval, use an approval checker to revoke the spender and any other allowance from the same session. If a transfer already went out, record the destination and report it. In both cases, disconnect the wallet from the dApp and move any remaining assets to a new wallet with a new seed if the site could have seen it."
        ]
      },
      {
        "h": "How to prevent the next signature",
        "p": [
          "In the future, read the transaction details on the wallet screen, especially the spender address and the amount. Use a hardware wallet with clear signing or a simulation tool. Reject a signature request that asks for an unlimited approval or an unfamiliar contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "I signed an unknown transaction — what can I do now?",
        "a": "Open the transaction hash and read what it actually did: a token approval, a transfer or a contract call. If it granted an approval, revoke it from a clean wallet and check for infinite allowances. If it moved funds, treat it as a theft and trace the destination. Move any remaining assets to a new wallet, disconnect the site, and report the transaction and the site to the police and the analytics team."
      },
      {
        "q": "Can I undo a signed transaction?",
        "a": "No. Once a transaction is confirmed, it cannot be reversed. An approval can be revoked with a new transaction, but a transfer must be traced."
      },
      {
        "q": "What if the transaction is still pending?",
        "a": "You may be able to replace it with a zero-value transaction at the same nonce and a higher fee. Act quickly before it confirms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-psbt-partially-signed-explained.html",
        "t": "What is a PSBT in Bitcoin, and why does a transaction pass between wallets before it is signed?",
        "d": "A Partially Signed Bitcoin Transaction (BIP-174) is a standard file that carries the unsigned transaction plus the UTXO, script and…"
      },
      {
        "h": "/qa/solana-versioned-transaction-v0-address-lookup-table.html",
        "t": "Why does a v0 transaction need an address lookup table to fit?",
        "d": "Why a v0 transaction needs an address lookup table"
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Why does a simulation pass when the same transaction fails on-chain?",
        "d": "Why a simulation disagrees with the chain"
      }
    ]
  },
  {
    "slug": "crypto-incident-defi-protocol-exploited-user-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "A DeFi protocol was exploited and I have funds there — what now?",
    "shortQ": "Check the protocol's official channel for a pause, post-mortem and recovery plan before doing anything. If withdrawals are open and your position is not affected, you may be able to exit to a self-custody wallet. Do not use a new site or a link from a reply that claims to recover funds. Preserve your deposit records and transaction hashes, and follow the protocol's official claim or whitehat return process.",
    "title": "DeFi Protocol Exploited: What Users Should Do | AutoCat",
    "desc": "Check the protocol's official channel for a pause, post-mortem and recovery plan before doing anything.",
    "keywords": "crypto incident defi protocol exploited user response, security incident, defi protocol exploited",
    "lede": "When a DeFi protocol is hacked, your first move is to confirm the facts from the official channel. Second is to withdraw if the exit is safe; third is to document your position.",
    "short": [
      {
        "b": "Verify from the official channel.",
        "t": "Protocol status, pause and recovery notices. When a DeFi protocol is hacked, your first move is to confirm the facts from the official channel."
      },
      {
        "b": "Exit if withdrawals are open.",
        "t": "Move unaffected assets to a self-custody wallet."
      },
      {
        "b": "Document your position.",
        "t": "Deposit transactions and balances for a claim."
      }
    ],
    "blocks": [
      {
        "h": "The first checks",
        "p": [
          "Open the protocol's official website and verified social accounts. Check whether the protocol is paused, which pools are affected and whether a withdrawal window is open. Ignore direct messages, reply threads and new domains, because impersonators target users during an exploit."
        ],
        "table": {
          "head": [
            "Situation",
            "Action"
          ],
          "rows": [
            [
              "Protocol paused",
              "Wait for the official update; do not use rescue links"
            ],
            [
              "Unaffected pool open",
              "Withdraw to self-custody"
            ],
            [
              "Affected pool frozen",
              "Document position for claims"
            ],
            [
              "Migration announced",
              "Follow official portal"
            ],
            [
              "Whitehat return confirmed",
              "Wait for the announced claim process"
            ]
          ]
        }
      },
      {
        "h": "Withdrawing safely",
        "p": [
          "If the protocol lets you withdraw unaffected assets, do it to a hardware or clean wallet. If only part of the protocol is paused, check whether your pool is in the affected market. A withdrawal transaction should be simulated first; do not approve an unknown new contract."
        ]
      },
      {
        "h": "Claims and recovery",
        "p": [
          "Keep your deposit and withdrawal hashes, the pool address and a screenshot of your position. If the protocol announces a recovery, whitehat return or migration, follow only the official instructions. Users usually receive a proportional claim or a new token; there is no guarantee of full recovery."
        ]
      }
    ],
    "faq": [
      {
        "q": "A DeFi protocol was exploited and I have funds there — what now?",
        "a": "Check the protocol's official channel for a pause, post-mortem and recovery plan before doing anything. If withdrawals are open and your position is not affected, you may be able to exit to a self-custody wallet. Do not use a new site or a link from a reply that claims to recover funds. Preserve your deposit records and transaction hashes, and follow the protocol's official claim or whitehat return process."
      },
      {
        "q": "Should I buy the protocol's discounted tokens after a hack?",
        "a": "That is a high-risk speculation. The token price often collapses and a governance rescue may dilute holders. Do not treat it as recovery."
      },
      {
        "q": "Can the protocol freeze my withdrawal if I am unaffected?",
        "a": "A pause may block all withdrawals while the team contains the exploit. Check the official status and wait for the reopening plan."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-dns-hijack-defi-frontend.html",
        "t": "Can a DNS hijack make a real DeFi website load a drainer?",
        "d": "Yes: if an attacker takes control of a domain's DNS records — via the registrar, DNS provider or the owner's email — visitors typing the…"
      },
      {
        "h": "/qa/http-304-no-body-conditional-request.html",
        "t": "Why does a 304 response have no body?",
        "d": "Why a 304 carries no body"
      },
      {
        "h": "/qa/http-content-length-vs-chunked-transfer.html",
        "t": "Why does a response have Transfer-Encoding and no Content-Length?",
        "d": "Why a streamed response has no Content-Length"
      }
    ]
  },
  {
    "slug": "crypto-incident-bridge-hacked-funds-paused",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "The bridge holding my crypto was hacked — what should I do?",
    "shortQ": "Check the bridge's official status page and verified account for a pause, the affected chain and any recovery or reimbursement plan. If you have a pending transfer, save the transaction hash and the bridge explorer link. If the bridge is open on other chains, withdraw what you can to a self-custody wallet. Do not connect to a new 'recovery' site. Cross-chain transfers in flight may be delayed or lost, and claims usually follow the bridge's official announcement.",
    "title": "Crypto Bridge Hacked: What Depositors Should Do | AutoCat",
    "desc": "Check the bridge's official status page and verified account for a pause, the affected chain and any recovery or reimbursement plan.",
    "keywords": "crypto incident bridge hacked funds paused, security incident, bridge holding crypto",
    "lede": "Bridge hacks break the link between chains. Pending transfers and unclaimed wrappers need their own evidence and cannot be fixed by a panicked withdrawal.",
    "short": [
      {
        "b": "Confirm the scope.",
        "t": "Which chain, asset and contract was affected. Bridge hacks break the link between chains."
      },
      {
        "b": "Pending transfers first.",
        "t": "Record hashes, message IDs and the bridge explorer status."
      },
      {
        "b": "Exit remaining funds.",
        "t": "Withdraw only through the official app."
      }
    ],
    "blocks": [
      {
        "h": "Pending bridge transfers",
        "p": [
          "If a transfer is in flight, find its hash on the source chain and the message or attestation ID on the bridge explorer. Record both. The bridge may be paused with the transfer stuck; in that case the funds are either locked in the contract or already minted, depending on the direction and stage."
        ],
        "table": {
          "head": [
            "Position",
            "What to record"
          ],
          "rows": [
            [
              "Transfer stuck on source",
              "Source transaction hash"
            ],
            [
              "Attestation or message ID",
              "Bridge explorer reference"
            ],
            [
              "Minted on destination",
              "Destination transaction hash"
            ],
            [
              "Liquidity position",
              "Pool or vault address and shares"
            ],
            [
              "Official notices",
              "Screenshots of the status page"
            ]
          ]
        }
      },
      {
        "h": "Withdrawing from unaffected chains",
        "p": [
          "Check whether the bridge is still operational on other routes. If withdrawals are open and your funds are on an unaffected chain, move them to a self-custody wallet or a major exchange. Do not approve a new contract that claims to 'rescue' your stuck transfer unless the bridge itself publishes it."
        ]
      },
      {
        "h": "Claims and recovery",
        "p": [
          "Keep screenshots of the bridge position, the source and destination transactions and any official notice. Most bridge recoveries come from the operator's treasury, an insurance fund or a governance vote, and the claim window is announced publicly. Assume your funds may be lost and do not pay a third party in advance to recover them."
        ]
      }
    ],
    "faq": [
      {
        "q": "The bridge holding my crypto was hacked — what should I do?",
        "a": "Check the bridge's official status page and verified account for a pause, the affected chain and any recovery or reimbursement plan. If you have a pending transfer, save the transaction hash and the bridge explorer link. If the bridge is open on other chains, withdraw what you can to a self-custody wallet. Do not connect to a new 'recovery' site. Cross-chain transfers in flight may be delayed or lost, and claims usually follow the bridge's official announcement."
      },
      {
        "q": "Can a bridge reverse a transfer it already confirmed?",
        "a": "Usually not on the destination chain unless the operator controls the token. Many bridges use locked or minted wrapped assets and can pause new mints."
      },
      {
        "q": "What is the chance of reimbursement?",
        "a": "It depends on the bridge's treasury, insurance and governance. Some protocols have reimbursed users partially or fully; others have not."
      }
    ],
    "links": [
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "Why is a pump.fun token stuck on the bonding curve or its migration paused?",
        "d": "Migration is automatic; it can pause when the launchpad or its DEX is handling a backlog"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/solana-kamino-vault-withdraw-paused.html",
        "t": "Why is my Kamino vault withdrawal paused or delayed?",
        "d": "A Kamino vault can stop accepting withdrawals when its liquidity is lent out, during a cooldown, or while the vault is paused for an upgrade"
      }
    ]
  },
  {
    "slug": "crypto-incident-lending-bad-debt-user-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "My lending protocol has bad debt after a crash — what should I do?",
    "shortQ": "Check the protocol's official dashboard and governance forum for the bad-debt amount, which markets are affected and the proposed fix. If your market is liquid and withdrawals are open, you may withdraw your supplied assets before a haircut. If the pool is short, your withdrawal may be limited to the available liquidity. Read the governance proposal before voting and do not buy discounted claims or tokens from strangers.",
    "title": "DeFi Lending Bad Debt: What Depositors Should Do | AutoCat",
    "desc": "Check the protocol's official dashboard and governance forum for the bad-debt amount, which markets are affected and the proposed fix.",
    "keywords": "crypto incident lending bad debt user response, security incident, lending protocol debt",
    "lede": "Bad debt is a shortfall in a lending pool. Depositors may face a haircut or a slow recovery through governance, so the first question is whether your market still has enough liquid assets to exit.",
    "short": [
      {
        "b": "Check your market.",
        "t": "Isolation or a specific pool may limit the shortfall. Bad debt is a shortfall in a lending pool."
      },
      {
        "b": "Withdraw if liquidity allows.",
        "t": "A fully borrowed pool may cap withdrawals."
      },
      {
        "b": "Read the governance plan.",
        "t": "Haircut, reserve fund or recapitalisation."
      }
    ],
    "blocks": [
      {
        "h": "What bad debt means for depositors",
        "p": [
          "In a lending protocol, deposits are lent to borrowers. If a sharp price move or an exploit creates debt that is larger than the collateral, the protocol records bad debt and the pool's assets fall below the deposits. Depending on the design, depositors may share the loss through a lower exchange rate or a socialised haircut."
        ],
        "table": {
          "head": [
            "Signal",
            "Meaning"
          ],
          "rows": [
            [
              "Utilisation near 100%",
              "Missing cash; withdrawals may be capped"
            ],
            [
              "Reserve fund proposal",
              "Possible recovery source"
            ],
            [
              "Isolated market",
              "Loss may be limited to that market"
            ],
            [
              "Exchange rate drop",
              "Share value already reflects the loss"
            ],
            [
              "Governance vote",
              "Decides who bears the bad debt"
            ]
          ]
        }
      },
      {
        "h": "Exiting the market",
        "p": [
          "Look at the protocol dashboard for your asset's utilisation and available liquidity. If enough borrowers repay or liquidity is available, withdraw. If the pool is 100 percent borrowed, the withdrawal may be limited by the available cash, and you may need to wait for repayments or a governance measure."
        ]
      },
      {
        "h": "Governance and recovery",
        "p": [
          "Read the governance forum carefully. Proposals may use the protocol's reserve fund, treasury or a recapitalisation to cover the shortfall, or they may formalise a haircut. Keep records of your deposit transactions and balances for any claim. Do not transfer your position to a stranger or pay someone promising a priority withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "My lending protocol has bad debt after a crash — what should I do?",
        "a": "Check the protocol's official dashboard and governance forum for the bad-debt amount, which markets are affected and the proposed fix. If your market is liquid and withdrawals are open, you may withdraw your supplied assets before a haircut. If the pool is short, your withdrawal may be limited to the available liquidity. Read the governance proposal before voting and do not buy discounted claims or tokens from strangers."
      },
      {
        "q": "Can I withdraw my supplied asset after bad debt?",
        "a": "Only up to the available liquidity in the pool. If borrowers have taken the cash, you may have to wait for repayments or a governance fix."
      },
      {
        "q": "Is bad debt the same as a hack?",
        "a": "Not necessarily. It can come from price crashes and liquidations as well as an exploit. The effect on depositors can be similar."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-oracle-hardcoded-1-dollar-risk.html",
        "t": "Why can a stablecoin depeg cause liquidations and bad debt in DeFi protocols?",
        "d": "Many DeFi protocols hardcode stablecoins at $1 or rely on lagging price feeds. When a stablecoin trades below $1, borrowers can use the…"
      },
      {
        "h": "/qa/http-502-bad-gateway-vs-504-timeout.html",
        "t": "When a gateway returns 502 or 504, what actually failed?",
        "d": "502 vs 504: which side failed"
      },
      {
        "h": "/qa/crypto-evmdev-ethers-v6-bad-data-hex-decode.html",
        "t": "Why does ethers throw BAD_DATA when decoding a contract response?",
        "d": "BAD_DATA means the returned bytes did not match what the ABI expected to decode. Usual causes are calling an address with no contract…"
      }
    ]
  },
  {
    "slug": "crypto-incident-stablecoin-depeg-exit-steps",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "A stablecoin is depegging — what should I do?",
    "shortQ": "First find out why it is depegging: a temporary liquidity issue, a reserve concern, a redemption freeze or a market panic. If the issuer still redeems at par, the redemption route is usually the safest exit. If it does not, compare the DEX price and the CEX withdrawal with the cost and risk, and avoid borrowing against the depegged coin. Do not buy the dip with money you cannot lose, and check official issuer statements before acting.",
    "title": "Stablecoin Depeg: Order of Action for Holders | AutoCat",
    "desc": "First find out why it is depegging: a temporary liquidity issue, a reserve concern, a redemption freeze or a market panic.",
    "keywords": "crypto incident stablecoin depeg exit steps, security incident, stablecoin depegging",
    "lede": "A depeg is a run. The right exit depends on whether the issuer honours redemption and where the liquid market is.",
    "short": [
      {
        "b": "Find the cause.",
        "t": "Reserve issue, redemption freeze or a market panic. A depeg is a run."
      },
      {
        "b": "Check redemption.",
        "t": "An issuer that redeems at par is the safest exit."
      },
      {
        "b": "Do not borrow against it.",
        "t": "A failing peg can liquidate you quickly."
      }
    ],
    "blocks": [
      {
        "h": "Diagnosing the depeg",
        "p": [
          "Read the issuer's official statement and the reserve report. A small drop may come from a large seller on one DEX or a temporary liquidity crunch. A larger or persistent depeg can reflect concerns about reserves, a redemption pause or a collapse of an algorithmic mechanism."
        ],
        "table": {
          "head": [
            "Exit path",
            "Trade-off"
          ],
          "rows": [
            [
              "Issuer redemption",
              "Par value, but may have fees or limits"
            ],
            [
              "Sell on a deep DEX",
              "Market price, slippage and gas"
            ],
            [
              "Sell on an exchange",
              "Withdrawal or trading fee, KYC and availability"
            ],
            [
              "Wait for repeg",
              "High risk if the cause is a reserve problem"
            ],
            [
              "Borrow against it",
              "Dangerous; collateral can be liquidated"
            ]
          ]
        }
      },
      {
        "h": "Exit routes and their trade-offs",
        "p": [
          "If the issuer lets you redeem one-for-one at par, use that route and pay the disclosed fee. If you hold the coin on an exchange, compare the withdrawal time and fee with selling at the current market price. If the depeg is only on one venue, moving to another venue may recover most of the value, but bridge or network risk applies."
        ]
      },
      {
        "h": "What not to do",
        "p": [
          "Do not use the depegged coin as collateral for a loan or leverage; the collateral value can fall further and liquidate your other assets. Avoid buying the dip with essential funds and avoid fake 'recovery' pools. If you are in a lending position, repay or add safer collateral before the price feed moves."
        ]
      }
    ],
    "faq": [
      {
        "q": "A stablecoin is depegging — what should I do?",
        "a": "First find out why it is depegging: a temporary liquidity issue, a reserve concern, a redemption freeze or a market panic. If the issuer still redeems at par, the redemption route is usually the safest exit. If it does not, compare the DEX price and the CEX withdrawal with the cost and risk, and avoid borrowing against the depegged coin. Do not buy the dip with money you cannot lose, and check official issuer statements before acting."
      },
      {
        "q": "Is a depeg always a collapse?",
        "a": "No. Some stablecoins recover after a temporary panic or a whale sale. The cause and the issuer's redemption behaviour matter."
      },
      {
        "q": "What if the issuer suspends redemptions?",
        "a": "That is a serious sign. Sell in the liquid market if you can, reduce exposure and report any misleading statements to the regulator."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/solana-stable-swap-pool-curve-saber.html",
        "t": "How does a stable swap pool on Solana keep a dollar pair close to $1?",
        "d": "A stable swap pool uses an amplified curve that behaves like a 1:1 balance when two stablecoins are near equal — so trades between USDC…"
      },
      {
        "h": "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        "t": "Why did USDC depeg from the dollar in March 2023?",
        "d": "On 10–11 March 2023 Silicon Valley Bank was closed by US regulators, and Circle disclosed that about $3.3 billion of USDC's reserves —…"
      }
    ]
  },
  {
    "slug": "crypto-incident-report-crypto-scam-us",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Security · Incident",
    "question": "Where should I report a crypto scam in the United States?",
    "shortQ": "In the United States, report a crypto scam to the FBI's IC3 at ic3.gov, the FTC at ReportFraud.ftc.gov and the CFTC or SEC if an investment platform is involved. Your state attorney general and local police may also take a report. Give the wallet addresses, transaction hashes, dates, amounts and the scammer's contact details. Also tell your bank and the exchange where the funds landed, because those are the places a freeze can still happen.",
    "title": "Reporting a Crypto Scam in the US: Agencies | AutoCat",
    "desc": "gov and the CFTC or SEC if an investment platform is involved. Your state attorney general and local police may also take a report.",
    "keywords": "crypto incident report crypto scam us, security incident, report crypto scam",
    "lede": "US reporting goes to several agencies with different jobs. File with the ones that match the scam and give the same evidence file to each.",
    "short": [
      {
        "b": "IC3 for cybercrime.",
        "t": "FBI intake for internet and crypto fraud. US reporting goes to several agencies with different jobs."
      },
      {
        "b": "FTC for consumer fraud.",
        "t": "ReportFraud.ftc.gov tracks scam patterns."
      },
      {
        "b": "SEC or CFTC for investments.",
        "t": "Use when a platform or investment product is involved."
      }
    ],
    "blocks": [
      {
        "h": "Which agency for which scam",
        "p": [
          "The FBI's Internet Crime Complaint Center (IC3) takes reports of internet-facilitated crime, including crypto theft, phishing and investment fraud. The FTC's ReportFraud.ftc.gov collects consumer fraud reports and uses them for enforcement and alerts. A local police report may be needed for a formal investigation and for your bank or insurer."
        ],
        "table": {
          "head": [
            "Agency",
            "Use it for"
          ],
          "rows": [
            [
              "FBI IC3",
              "Internet crime, hacking, phishing, crypto theft"
            ],
            [
              "FTC",
              "Consumer fraud and scam reports"
            ],
            [
              "SEC",
              "Securities and investment fraud"
            ],
            [
              "CFTC",
              "Commodity and derivatives fraud"
            ],
            [
              "State attorney general",
              "State consumer and securities complaints"
            ],
            [
              "Local police",
              "Official police report and investigation"
            ]
          ]
        }
      },
      {
        "h": "What to include",
        "p": [
          "If the scam involves a platform offering investment returns, a token sale or a trading scheme, the SEC or CFTC may have jurisdiction depending on whether it is a security or a commodity derivative. State attorneys general and state securities regulators also take complaints. Give them the same timeline, addresses and hashes."
        ]
      },
      {
        "h": "The freeze route is separate",
        "p": [
          "A government report does not freeze funds. Contact the receiving exchange's fraud team and, if stablecoins are involved, the issuer. Send the police report or case number with your freeze request. Keep copies of every submission and reference number."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where should I report a crypto scam in the United States?",
        "a": "In the United States, report a crypto scam to the FBI's IC3 at ic3.gov, the FTC at ReportFraud.ftc.gov and the CFTC or SEC if an investment platform is involved. Your state attorney general and local police may also take a report. Give the wallet addresses, transaction hashes, dates, amounts and the scammer's contact details. Also tell your bank and the exchange where the funds landed, because those are the places a freeze can still happen."
      },
      {
        "q": "Do I need to file with all of them?",
        "a": "Not all, but filing with IC3 and the agency that matches the scam is a good baseline. A local police report is important if you want an investigation or an insurance claim."
      },
      {
        "q": "Can these agencies get my money back?",
        "a": "They do not freeze or return funds directly. Their reports can support an investigation or a referral, while exchanges and issuers handle freezes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/solana-sol-incinerator-burn-scam-nft.html",
        "t": "Is the “burn this NFT with sol-incinerator” airdrop a scam?",
        "d": "Yes — an airdropped NFT that tells you to connect your wallet and burn it through a link is a phishing pattern; the real sol-incinerator…"
      },
      {
        "h": "/qa/crypto-telegram-fake-safeguard-bot-scam.html",
        "t": "Is a Telegram “safeguard” or “security” bot asking me to verify my wallet a scam?",
        "d": "Yes — Telegram has no official bot that checks your wallet or freezes an account; a bot claiming to be a safeguard, support or validator…"
      }
    ]
  }
];
