#!/usr/bin/env node
/* =====================================================================
   Batch 57 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-yield-restaking-withdrawal-escrow-delay",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Why does withdrawing from a restaking protocol take several days?",
    "shortQ": "Restaked funds are still securing validator services (AVSs) and the operator has to exit them first, so a withdrawal goes through an escrow period that covers the AVS exit queue and any slashing window. Only after that period can you claim the underlying; liquid restaking tokens avoid the wait by trading the position on a DEX at the market price.",
    "title": "Restaking Withdrawal: Why It Takes Days | AutoCat",
    "desc": "Restaked funds are still securing validator services (AVSs) and the operator has to exit them first, so a withdrawal goes through an escrow period that covers the AVS exit queue and any slashing…",
    "keywords": "crypto yield restaking withdrawal escrow, defi · yield & restaking, why does withdrawing from a restaking protocol take several days",
    "lede": "The withdrawal delay protects the network's slashing security: funds must remain slashable for a period after exit is requested.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Restaked funds are still securing validator services (AVSs) and the operator has to exit them first, so a withdrawal goes through an escrow period that covers the AVS exit queue and any slashing window."
      },
      {
        "b": "Most common cause.",
        "t": "The user expected instant redemption and found their funds in escrow for days."
      },
      {
        "b": "The fix.",
        "t": "Check the protocol's escrow period before depositing."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The withdrawal delay protects the network's slashing security: funds must remain slashable for a period after exit is requested."
        ],
        "code": {
          "lines": [
            "request withdrawal -> escrow period (days)",
            "operator exit from AVSs during escrow",
            "then claim underlying",
            "// LRT: sell the token instead of waiting"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user expected instant redemption and found their funds in escrow for days.",
          "An AVS exit was still pending when the escrow ended and the claim was delayed.",
          "The withdrawal was requested while the operator was in a slashable event."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the protocol's escrow period before depositing.",
          "Use a liquid restaking token if you need liquidity sooner.",
          "Request the withdrawal early when you know you will need the funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does withdrawing from a restaking protocol take several days?",
        "a": "Restaked funds are still securing validator services (AVSs) and the operator has to exit them first, so a withdrawal goes through an escrow period that covers the AVS exit queue and any slashing window. Only after that period can you claim the underlying; liquid restaking tokens avoid the wait by trading the position on a DEX at the market price."
      },
      {
        "q": "Can I cancel a pending withdrawal?",
        "a": "Some protocols allow cancelling before the escrow completes, depending on implementation."
      },
      {
        "q": "Does the escrow keep earning?",
        "a": "Rewards usually stop or are reduced during the escrow period."
      },
      {
        "q": "Is the delay the same for all protocols?",
        "a": "No, each restaking protocol sets its own escrow and exit periods."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "What is the difference between stETH and wstETH, and why does one balance grow?",
        "d": "stETH is a rebasing token: its balance in your wallet increases daily when Lido reports rewards through shares, while wstETH is the…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-real-estate-fractional.html",
        "t": "How does fractional real estate tokenization work?",
        "d": "In a fractional real estate tokenization, a property is held by a special purpose vehicle or a fund and the token represents a fraction of…"
      }
    ]
  },
  {
    "slug": "crypto-yield-eigenlayer-operator-exit-queue",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How long does an EigenLayer operator exit take?",
    "shortQ": "An EigenLayer operator must complete a withdrawal delay before its delegated stake can be withdrawn, because the AVSs it secures need time to opt the operator out and process any slashing. The delay is set by the protocol and applied per AVS or as a global minimum, so a delegator's exit time depends on the operator's exits and the protocol's escrow.",
    "title": "EigenLayer Operator Exit Delay Explained | AutoCat",
    "desc": "An EigenLayer operator must complete a withdrawal delay before its delegated stake can be withdrawn, because the AVSs it secures need time to opt the operator out and process any slashing.",
    "keywords": "crypto yield eigenlayer operator exit, defi · yield & restaking, how long does an eigenlayer operator exit take",
    "lede": "Operator exit is gated by delays that give AVSs time to detect and punish misbehavior before funds leave.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An EigenLayer operator must complete a withdrawal delay before its delegated stake can be withdrawn, because the AVSs it secures need time to opt the operator out and process any slashing."
      },
      {
        "b": "Why it happens.",
        "t": "The delegator requested a withdrawal and the operator had not exited the AVS yet."
      },
      {
        "b": "What to do.",
        "t": "Ask your operator about its exit plans before relying on a quick exit."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Operator exit is gated by delays that give AVSs time to detect and punish misbehavior before funds leave."
        ],
        "code": {
          "lines": [
            "operator exit request -> withdrawal delay -> funds withdrawable",
            "// per AVS opt-out + protocol withdrawal delay",
            "// check: EigenLayer app -> pending withdrawals"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The delegator requested a withdrawal and the operator had not exited the AVS yet.",
          "The delay was measured from the request instead of after the AVS opt-out completed.",
          "The operator was slashed during the exit window and the withdrawal amount was reduced."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Ask your operator about its exit plans before relying on a quick exit.",
          "Track pending withdrawals in the EigenLayer app for the operator's status.",
          "Treat the withdrawal delay as a minimum with AVS exits possibly adding time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does an EigenLayer operator exit take?",
        "a": "An EigenLayer operator must complete a withdrawal delay before its delegated stake can be withdrawn, because the AVSs it secures need time to opt the operator out and process any slashing. The delay is set by the protocol and applied per AVS or as a global minimum, so a delegator's exit time depends on the operator's exits and the protocol's escrow."
      },
      {
        "q": "Can a delegator exit without the operator?",
        "a": "The delegator's withdrawal depends on the operator's exit from the AVSs."
      },
      {
        "q": "Is the delay the same for every AVS?",
        "a": "AVSs can set their own delays, and the protocol has a minimum."
      },
      {
        "q": "Do rewards continue during exit?",
        "a": "Rewards from the AVS generally stop once the operator exits it."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-franklin-benji-daily-accrual.html",
        "t": "How does Franklin Templeton's BENJI token accrue yield?",
        "d": "BENJI is Franklin Templeton's tokenized money market fund (FOBXX) share; the fund invests in US government securities and cash, and the…"
      },
      {
        "h": "/qa/crypto-staking-validator-rewards-attestation-weights.html",
        "t": "How are Ethereum validator rewards split between attestations, sync committees and blocks?",
        "d": "Ethereum validator rewards are weighted components of a base reward: attestations split into source (14/64), target (26/64) and head…"
      }
    ]
  },
  {
    "slug": "crypto-yield-restaking-slashing-avs",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "What happens to my restaked funds if an AVS slashes them?",
    "shortQ": "If an AVS slashes an operator for provable misbehavior, the protocol destroys or redistributes a portion of the delegated stake according to the AVS's slashing conditions, and that loss applies to delegators' funds as well as the operator's own stake. That is why choosing an operator with a strong track record and reading its AVS list matters more than yield alone.",
    "title": "AVS Slashing: What Happens to Restaked Funds | AutoCat",
    "desc": "If an AVS slashes an operator for provable misbehavior, the protocol destroys or redistributes a portion of the delegated stake according to the AVS's slashing conditions, and that loss applies to…",
    "keywords": "crypto yield restaking slashing avs, defi · yield & restaking, what happens to my restaked funds if an avs slashes them",
    "lede": "Slashing is the penalty mechanism that enforces an AVS's rules, and it reaches the stake delegated to the operator that broke them.",
    "short": [
      {
        "b": "In short.",
        "t": "If an AVS slashes an operator for provable misbehavior, the protocol destroys or redistributes a portion of the delegated stake according to the AVS's slashing conditions, and that loss applies to delegators' funds as well as the operator's own stake."
      },
      {
        "b": "Usual trigger.",
        "t": "The operator opted into an AVS with strict slashing and got slashed for downtime."
      },
      {
        "b": "How to resolve it.",
        "t": "Check which AVSs your operator secures and their slashing conditions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Slashing is the penalty mechanism that enforces an AVS's rules, and it reaches the stake delegated to the operator that broke them."
        ],
        "code": {
          "lines": [
            "AVS defines slashable conditions -> committee verifies evidence",
            "slash(operator) -> portion of delegated stake burned or redistributed",
            "// delegators share the loss pro rata"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The operator opted into an AVS with strict slashing and got slashed for downtime.",
          "The delegator only compared APY and was not aware of the slashing exposure.",
          "The AVS slashing condition was triggered by a bug in the operator software."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check which AVSs your operator secures and their slashing conditions.",
          "Prefer operators with a long track record and a conservative AVS list.",
          "Spread delegation across operators to reduce single-operator slashing loss."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to my restaked funds if an AVS slashes them?",
        "a": "If an AVS slashes an operator for provable misbehavior, the protocol destroys or redistributes a portion of the delegated stake according to the AVS's slashing conditions, and that loss applies to delegators' funds as well as the operator's own stake. That is why choosing an operator with a strong track record and reading its AVS list matters more than yield alone."
      },
      {
        "q": "Can slashing take more than my rewards?",
        "a": "Yes, slashing can reach the delegated principal, not just the rewards."
      },
      {
        "q": "Is slashing automatic?",
        "a": "It requires evidence and a slash call through the protocol governance or committee."
      },
      {
        "q": "Do all AVSs slash?",
        "a": "Some AVS designs are opt-in for slashing and others enforce it strictly."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-treasury-token-curve-depeg.html",
        "t": "Why would a tokenized Treasury token trade below its NAV?",
        "d": "A tokenized Treasury (e.g., BUIDL, OUSG) can trade at a discount to NAV on secondary markets when holders need liquidity faster than the…"
      },
      {
        "h": "/qa/crypto-staking-pool-vs-solo-validator.html",
        "t": "What is the difference between a staking pool and running a solo Ethereum validator?",
        "d": "A solo validator deposits 32 ETH, runs its own validator software and keeps all rewards but carries uptime, slashing and key-management…"
      }
    ]
  },
  {
    "slug": "crypto-yield-symbiotic-vs-eigenlayer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does Symbiotic restaking differ from EigenLayer?",
    "shortQ": "EigenLayer restakes ETH and its liquid staking tokens through operators and AVSs, while Symbiotic is a more permissionless restaking framework where anyone can create a vault with arbitrary collateral, including tokens other than ETH, and networks can define their own slashing rules. Symbiotic's vault model is more flexible but the collateral and network risk depends on the vault's own design.",
    "title": "Symbiotic vs EigenLayer Restaking | AutoCat",
    "desc": "EigenLayer restakes ETH and its liquid staking tokens through operators and AVSs, while Symbiotic is a more permissionless restaking framework where anyone can create a vault with arbitrary…",
    "keywords": "crypto yield symbiotic vs eigenlayer, defi · yield & restaking, how does symbiotic restaking differ from eigenlayer",
    "lede": "Both let collateral secure additional services, but Symbiotic's permissionless vaults accept many assets while EigenLayer focuses on ETH-based restaking.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "EigenLayer restakes ETH and its liquid staking tokens through operators and AVSs, while Symbiotic is a more permissionless restaking framework where anyone can create a vault with arbitrary collateral, including tokens other than ETH, and networks can define their own slashing rules."
      },
      {
        "b": "Common trigger.",
        "t": "A Symbiotic vault accepted a volatile token and the slashing loss was much larger than expected."
      },
      {
        "b": "What fixes it.",
        "t": "Read the vault's collateral, slashing rules and curator before depositing."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Both let collateral secure additional services, but Symbiotic's permissionless vaults accept many assets while EigenLayer focuses on ETH-based restaking."
        ],
        "table": {
          "head": [
            "Item",
            "EigenLayer",
            "Symbiotic"
          ],
          "rows": [
            [
              "Collateral",
              "ETH, LSTs",
              "Any ERC-20 via vaults"
            ],
            [
              "Operators",
              "Permissioned registration",
              "Permissionless vault + operator model"
            ],
            [
              "Slashing",
              "AVS-driven",
              "Vault-defined rules"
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
          "A Symbiotic vault accepted a volatile token and the slashing loss was much larger than expected.",
          "The user compared only the APYs and ignored the difference in collateral risk.",
          "An operator was not registered in a network because the vault's operator set was not accepted."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the vault's collateral, slashing rules and curator before depositing.",
          "Compare yield after accounting for collateral and slashing risk.",
          "Check which operators the vault works with and their reputation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Symbiotic restaking differ from EigenLayer?",
        "a": "EigenLayer restakes ETH and its liquid staking tokens through operators and AVSs, while Symbiotic is a more permissionless restaking framework where anyone can create a vault with arbitrary collateral, including tokens other than ETH, and networks can define their own slashing rules. Symbiotic's vault model is more flexible but the collateral and network risk depends on the vault's own design."
      },
      {
        "q": "Does Symbiotic restake ETH too?",
        "a": "Vaults can accept ETH-based collateral, but the model is not limited to it."
      },
      {
        "q": "Is Symbiotic audited?",
        "a": "Audit status depends on the contracts and vaults, so check each one."
      },
      {
        "q": "Which is more decentralized?",
        "a": "Symbiotic allows permissionless vault creation, which increases both flexibility and risk variety."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-staking-lrt-leverage-loop-liquidation.html",
        "t": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
        "d": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-money-market-liquidity-risk.html",
        "t": "Are tokenized money market funds risk-free and liquid?",
        "d": "Tokenized money market funds (BUIDL, BENJI, USTB, OUSG etc.) invest in short-term government securities/cash and aim to keep NAV at $1, so…"
      }
    ]
  },
  {
    "slug": "crypto-yield-karak-restaking-vault",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "What is Karak and how does its restaking work?",
    "shortQ": "Karak is a restaking protocol where users deposit assets into vaults and the protocol allocates them to secure services (called DSSes) for rewards, with a universal restaking layer that handles slashing across assets. It supports assets beyond ETH, so users should check the vault's asset, the services it secures and the slashing conditions before depositing.",
    "title": "Karak Restaking Explained | AutoCat",
    "desc": "Karak is a restaking protocol where users deposit assets into vaults and the protocol allocates them to secure services (called DSSes) for rewards, with a universal restaking layer that handles…",
    "keywords": "crypto yield karak restaking vault, defi · yield & restaking, what is karak and how does its restaking work",
    "lede": "Karak pools deposited assets in vaults and delegates them to services, with its own slashing framework for the collateral.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Karak is a restaking protocol where users deposit assets into vaults and the protocol allocates them to secure services (called DSSes) for rewards, with a universal restaking layer that handles slashing across assets."
      },
      {
        "b": "Most common cause.",
        "t": "The vault's asset was volatile and lost value faster than the rewards earned."
      },
      {
        "b": "The fix.",
        "t": "Check the vault's asset, DSS allocation and slashing conditions before depositing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Karak pools deposited assets in vaults and delegates them to services, with its own slashing framework for the collateral."
        ],
        "code": {
          "lines": [
            "deposit asset -> Karak vault -> allocated to DSS",
            "DSS rewards paid to depositors and operators",
            "// slashing: DSS-defined conditions"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The vault's asset was volatile and lost value faster than the rewards earned.",
          "The DSS slashing conditions were not clear to the depositor.",
          "The depositor expected instant withdrawal and found the unbonding period."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the vault's asset, DSS allocation and slashing conditions before depositing.",
          "Review the unbonding period for withdrawals.",
          "Start with a small deposit until you understand the reward and slashing mechanics."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Karak and how does its restaking work?",
        "a": "Karak is a restaking protocol where users deposit assets into vaults and the protocol allocates them to secure services (called DSSes) for rewards, with a universal restaking layer that handles slashing across assets. It supports assets beyond ETH, so users should check the vault's asset, the services it secures and the slashing conditions before depositing."
      },
      {
        "q": "What is a DSS?",
        "a": "A decentralized secure service that uses restaked assets for its security."
      },
      {
        "q": "Does Karak support non-ETH assets?",
        "a": "Yes, Karak supports multiple assets through its vault system, and each vault sets its own asset and risk."
      },
      {
        "q": "How are rewards distributed?",
        "a": "DSS rewards are split between depositors and operators per the service rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-eigenlayer-withdrawal-delay-escrow.html",
        "t": "How does the EigenLayer withdrawal delay work?",
        "d": "Withdrawing restaked assets from EigenLayer takes two steps: you queue a withdrawal (shares are moved into escrow and stop earning…"
      },
      {
        "h": "/qa/crypto-rwa-accredited-investor-verification.html",
        "t": "How do I get verified as an accredited or eligible investor for tokenized RWAs?",
        "d": "To hold permissioned tokenized securities (funds, T-bills, private credit) you complete an onboarding process with the issuer/platform:…"
      }
    ]
  },
  {
    "slug": "crypto-yield-restaking-points-airdrop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How do points programs work for restaking protocols?",
    "shortQ": "Points programs record deposits, duration and operator choice and later convert points into a token airdrop allocation, but the conversion rate, eligibility and size are decided at the airdrop and are not guaranteed when you deposit. Points are a marketing and incentive mechanism, so do not deposit more than you can afford to keep locked based on points alone.",
    "title": "Restaking Points Programs and Airdrops | AutoCat",
    "desc": "Points programs record deposits, duration and operator choice and later convert points into a token airdrop allocation, but the conversion rate, eligibility and size are decided at the airdrop and…",
    "keywords": "crypto yield restaking points airdrop, defi · yield & restaking, how do points programs work for restaking protocols",
    "lede": "Points are an off-chain ledger of your participation that may become tokens later, with no contractual guarantee of value.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Points programs record deposits, duration and operator choice and later convert points into a token airdrop allocation, but the conversion rate, eligibility and size are decided at the airdrop and are not guaranteed when you deposit."
      },
      {
        "b": "Why it happens.",
        "t": "The user chased points and accepted a long lock-up that hurt when they needed the funds."
      },
      {
        "b": "What to do.",
        "t": "Treat points as a bonus on top of the base yield, not the reason for the deposit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Points are an off-chain ledger of your participation that may become tokens later, with no contractual guarantee of value."
        ],
        "code": {
          "lines": [
            "points = deposit x duration x multiplier (per protocol formula)",
            "airdrop: points -> token allocation (conversion decided later)",
            "// not a guarantee; lock-up and slashing risk remain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user chased points and accepted a long lock-up that hurt when they needed the funds.",
          "The airdrop excluded deposits made after a snapshot the protocol did not announce.",
          "The points conversion ratio was much lower than the community expected."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat points as a bonus on top of the base yield, not the reason for the deposit.",
          "Read the program's snapshot and eligibility terms before a large deposit.",
          "Keep your position withdrawable if you might need the funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do points programs work for restaking protocols?",
        "a": "Points programs record deposits, duration and operator choice and later convert points into a token airdrop allocation, but the conversion rate, eligibility and size are decided at the airdrop and are not guaranteed when you deposit. Points are a marketing and incentive mechanism, so do not deposit more than you can afford to keep locked based on points alone."
      },
      {
        "q": "Are points guaranteed to become tokens?",
        "a": "No, the airdrop and conversion are at the protocol's discretion."
      },
      {
        "q": "Do points accrue on withdrawals?",
        "a": "Usually not, and pending withdrawals may stop earning points."
      },
      {
        "q": "Can points be transferred?",
        "a": "Points are typically tied to the depositing address and not transferable."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-rwa-erc1400-security-token-standard.html",
        "t": "What is ERC-1400 and how does it differ from ERC-3643?",
        "d": "ERC-1400 is a security-token standard built from ERC-20 and ERC-777 components with partitions for different share classes, transfer…"
      },
      {
        "h": "/qa/crypto-staking-lrt-leverage-loop-liquidation.html",
        "t": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
        "d": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position…"
      }
    ]
  },
  {
    "slug": "crypto-yield-lst-depeg-below-peg",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Why does a liquid staking token sometimes trade below its peg?",
    "shortQ": "A liquid staking token is redeemable for staked ETH but its market price can fall below that value when many holders sell at once, when redemptions are queued, or when confidence in the staking protocol or the broader market drops. The discount is a market price for liquidity and risk, and it can close when demand returns or when redemptions catch up.",
    "title": "Liquid Staking Token Depeg Explained | AutoCat",
    "desc": "A liquid staking token is redeemable for staked ETH but its market price can fall below that value when many holders sell at once, when redemptions are queued, or when confidence in the staking…",
    "keywords": "crypto yield lst depeg below, defi · yield & restaking, why does a liquid staking token sometimes trade below its peg",
    "lede": "The token's peg is its redemption value, but the secondary market price moves with supply and demand for immediate liquidity.",
    "short": [
      {
        "b": "In short.",
        "t": "A liquid staking token is redeemable for staked ETH but its market price can fall below that value when many holders sell at once, when redemptions are queued, or when confidence in the staking protocol or the broader market drops."
      },
      {
        "b": "Usual trigger.",
        "t": "A large holder sold into a thin market and the price dropped below the peg."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the redemption route and queue before buying a discounted LST."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The token's peg is its redemption value, but the secondary market price moves with supply and demand for immediate liquidity."
        ],
        "code": {
          "lines": [
            "peg value ~ stETH per token x ETH price",
            "market price < peg when sellers > buyers",
            "// discount closes via arbitrage/redemptions or fades"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A large holder sold into a thin market and the price dropped below the peg.",
          "Redemption queues were long and holders accepted a discount to exit now.",
          "A protocol exploit or governance event made holders doubt the redemption value."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the redemption route and queue before buying a discounted LST.",
          "Treat the discount as a liquidity and risk price, not free money.",
          "Holders should know the protocol's withdrawal period before needing liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a liquid staking token sometimes trade below its peg?",
        "a": "A liquid staking token is redeemable for staked ETH but its market price can fall below that value when many holders sell at once, when redemptions are queued, or when confidence in the staking protocol or the broader market drops. The discount is a market price for liquidity and risk, and it can close when demand returns or when redemptions catch up."
      },
      {
        "q": "Is the discount a loss for holders?",
        "a": "Only if they sell at the discount; holders who redeem at peg recover full value."
      },
      {
        "q": "How do arbitrageurs close the gap?",
        "a": "They buy below peg and redeem or stake to capture the difference, which pushes the price back."
      },
      {
        "q": "Does the LST still earn rewards?",
        "a": "Yes, the token continues to accrue staking rewards while trading below peg."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Should I stake ETH natively with 32 ETH or use a liquid staking token?",
        "d": "Native staking needs 32 ETH and a validator you run yourself, earns the full reward minus your own costs and carries slashing and uptime…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-real-estate-fractional.html",
        "t": "How does fractional real estate tokenization work?",
        "d": "In a fractional real estate tokenization, a property is held by a special purpose vehicle or a fund and the token represents a fraction of…"
      }
    ]
  },
  {
    "slug": "crypto-yield-lrt-nav-discount",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Why does a liquid restaking token trade below its net asset value?",
    "shortQ": "An LRT's NAV is the restaked assets it represents, but its market price can trade below that when redemption is delayed by the escrow period, when restaking risk rises, or when leveraged holders are forced to sell. Because redemption is slow, an arbitrage buyer must wait out the exit, so the discount can persist longer than for a liquid staking token.",
    "title": "LRT Discount to NAV: Causes | AutoCat",
    "desc": "An LRT's NAV is the restaked assets it represents, but its market price can trade below that when redemption is delayed by the escrow period, when restaking risk rises, or when leveraged holders are…",
    "keywords": "crypto yield lrt nav discount, defi · yield & restaking, why does a liquid restaking token trade below its net asset value",
    "lede": "The delayed redemption and additional slashing risk of restaking widen the discount an LRT trades at relative to its underlying assets.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An LRT's NAV is the restaked assets it represents, but its market price can trade below that when redemption is delayed by the escrow period, when restaking risk rises, or when leveraged holders are forced to sell."
      },
      {
        "b": "Common trigger.",
        "t": "A large leveraged LRT position was liquidated and sold into the market at a discount."
      },
      {
        "b": "What fixes it.",
        "t": "Check the NAV and the redemption process before buying an LRT discount."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The delayed redemption and additional slashing risk of restaking widen the discount an LRT trades at relative to its underlying assets."
        ],
        "code": {
          "lines": [
            "NAV = underlying restaked assets per LRT",
            "market price < NAV when exit delay or risk rises",
            "// arbitrage needs escrow wait -> discount persists"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A large leveraged LRT position was liquidated and sold into the market at a discount.",
          "An AVS slashing event raised doubt about the NAV.",
          "The exit escrow of days made the arbitrage slow and the discount stayed."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the NAV and the redemption process before buying an LRT discount.",
          "Account for the exit delay and slashing risk in the discount you accept.",
          "Avoid leveraged LRT loops that can force selling during a discount."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a liquid restaking token trade below its net asset value?",
        "a": "An LRT's NAV is the restaked assets it represents, but its market price can trade below that when redemption is delayed by the escrow period, when restaking risk rises, or when leveraged holders are forced to sell. Because redemption is slow, an arbitrage buyer must wait out the exit, so the discount can persist longer than for a liquid staking token."
      },
      {
        "q": "Can the discount be arbitraged away?",
        "a": "It closes when buyers are willing to wait out the escrow and redemption period."
      },
      {
        "q": "Is NAV always accurate?",
        "a": "NAV depends on the protocol's accounting and the value of the restaked assets."
      },
      {
        "q": "Do LRTs still earn rewards?",
        "a": "Yes, restaking rewards continue while the token trades below NAV."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-rwa-ondo-ousg-yield-mechanism.html",
        "t": "How does Ondo's OUSG generate yield and who can hold it?",
        "d": "OUSG (Ondo Short-Term US Government Bond Fund) is a tokenized fund holding US Treasuries/T-bill ETFs and cash; it is available to…"
      },
      {
        "h": "/qa/crypto-rwa-usdy-paypal-yield-distribution.html",
        "t": "How does PayPal's USDY / PYUSD yield work?",
        "d": "PayPal's PYUSD is a payment stablecoin (issued by Paxos) backed by cash/T-bills; in the US, PayPal offers PYUSD rewards/yield to eligible…"
      }
    ]
  },
  {
    "slug": "crypto-yield-gauge-bribes-curve-voting",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How do bribes work with Curve gauge votes?",
    "shortQ": "Projects that want liquidity in a particular Curve pool send bribes to veCRV voters who vote for that pool's gauge, and the voters claim the bribes after the vote epoch ends, in exchange for directing emissions. The bribe market prices the liquidity that the emissions attract, so a pool with high trading fees can attract more bribes than one with low activity.",
    "title": "Gauge Voting Bribes: How They Work | AutoCat",
    "desc": "Projects that want liquidity in a particular Curve pool send bribes to veCRV voters who vote for that pool's gauge, and the voters claim the bribes after the vote epoch ends, in exchange for…",
    "keywords": "crypto yield gauge bribes curve, defi · yield & restaking, how do bribes work with curve gauge votes",
    "lede": "A bribe is a payment to veCRV voters that vote for a specific gauge, bought to direct the protocol's liquidity emissions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Projects that want liquidity in a particular Curve pool send bribes to veCRV voters who vote for that pool's gauge, and the voters claim the bribes after the vote epoch ends, in exchange for directing emissions."
      },
      {
        "b": "Most common cause.",
        "t": "The voter changed the vote after the snapshot and received no bribe for that epoch."
      },
      {
        "b": "The fix.",
        "t": "Check the bribe's token, claim window and terms before casting a vote."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A bribe is a payment to veCRV voters that vote for a specific gauge, bought to direct the protocol's liquidity emissions."
        ],
        "code": {
          "lines": [
            "vote(gauges) on Curve gauge controller",
            "bribe: epoch rewards claimable by voters of that gauge",
            "// bribe per vote competes with others for emissions"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The voter changed the vote after the snapshot and received no bribe for that epoch.",
          "The bribe token had poor liquidity and its value was lower than advertised.",
          "The bribe was claimed after the claim window and the funds were not available."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the bribe's token, claim window and terms before casting a vote.",
          "Remember the vote must stay for the epoch for the bribe to be claimable.",
          "Compare the bribe value with the emissions the gauge would receive."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do bribes work with Curve gauge votes?",
        "a": "Projects that want liquidity in a particular Curve pool send bribes to veCRV voters who vote for that pool's gauge, and the voters claim the bribes after the vote epoch ends, in exchange for directing emissions. The bribe market prices the liquidity that the emissions attract, so a pool with high trading fees can attract more bribes than one with low activity."
      },
      {
        "q": "Who pays bribes?",
        "a": "Protocols, stablecoin issuers and teams that want liquidity for their pools."
      },
      {
        "q": "Are bribes guaranteed to be paid?",
        "a": "Platforms hold or escrow them, but the claim window and terms vary by platform."
      },
      {
        "q": "Do bribes replace fees?",
        "a": "No, veCRV voters also receive a share of the trading fees, bribes are extra."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-summary-of-terms-rights.html",
        "t": "What should a tokenized asset's terms and rights document include?",
        "d": "The terms of a tokenized real-world asset should state what the token represents, the issuer and the legal structure, the underlying asset…"
      },
      {
        "h": "/qa/crypto-rwa-permissioned-kyc-transfer.html",
        "t": "How does KYC/allowlisting work for permissioned RWA tokens?",
        "d": "Permissioned RWA tokens (ERC-3643/ERC-1400 styles) check every transfer against an on-chain identity/allowlist registry: only addresses…"
      }
    ]
  },
  {
    "slug": "crypto-yield-lst-exchange-rate-increase",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Why does a rebasing liquid staking token's balance grow over time?",
    "shortQ": "A rebasing liquid staking token like stETH increases each holder's token balance daily as staking rewards accrue, so the exchange rate stays one to one while balances grow. Wrapped versions like wstETH instead keep balances fixed and increase the token's exchange rate, so both represent the same yield in different forms.",
    "title": "Why stETH Balance Grows: Rebasing Explained | AutoCat",
    "desc": "A rebasing liquid staking token like stETH increases each holder's token balance daily as staking rewards accrue, so the exchange rate stays one to one while balances grow.",
    "keywords": "crypto yield lst exchange rate, defi · yield & restaking, why does a rebasing liquid staking token's balance grow over time",
    "lede": "Rebasing changes the balance number, wrapping changes the rate per token, and both track the staking rewards earned.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A rebasing liquid staking token like stETH increases each holder's token balance daily as staking rewards accrue, so the exchange rate stays one to one while balances grow."
      },
      {
        "b": "Why it happens.",
        "t": "The user saw a balance change and thought it was an error or a hack."
      },
      {
        "b": "What to do.",
        "t": "Expect a rebasing token balance to change daily from rewards."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Rebasing changes the balance number, wrapping changes the rate per token, and both track the staking rewards earned."
        ],
        "code": {
          "lines": [
            "stETH (rebasing): balance grows via oracle report",
            "wstETH (non-rebasing): balance fixed, rate = stETH per wstETH grows",
            "// convert: wrap/unwrap stETH <-> wstETH"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user saw a balance change and thought it was an error or a hack.",
          "A protocol could not handle rebasing tokens and the balance changed the accounting.",
          "The user compared stETH balance with wstETH balance and thought the yield differed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Expect a rebasing token balance to change daily from rewards.",
          "Use the wrapped version in protocols that do not support rebasing tokens.",
          "Compare yield by value, not by token count."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a rebasing liquid staking token's balance grow over time?",
        "a": "A rebasing liquid staking token like stETH increases each holder's token balance daily as staking rewards accrue, so the exchange rate stays one to one while balances grow. Wrapped versions like wstETH instead keep balances fixed and increase the token's exchange rate, so both represent the same yield in different forms."
      },
      {
        "q": "Does wrapping lose yield?",
        "a": "No, wstETH accrues the same staking rewards through its exchange rate."
      },
      {
        "q": "Can the stETH balance decrease?",
        "a": "Only if the validators are slashed for a consensus fault, which is rare on Ethereum."
      },
      {
        "q": "Which form is better for DeFi?",
        "a": "The wrapped version is more compatible with AMMs and lending protocols."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-us-reg-d-506c-token.html",
        "t": "How is a tokenized security offered under US Reg D 506(c)?",
        "d": "Rule 506(c) of Regulation D lets a US issuer advertise a private offering if every purchaser is an accredited investor and the issuer takes…"
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Should I stake ETH natively with 32 ETH or use a liquid staking token?",
        "d": "Native staking needs 32 ETH and a validator you run yourself, earns the full reward minus your own costs and carries slashing and uptime…"
      }
    ]
  },
  {
    "slug": "crypto-yield-lido-withdrawal-queue-nft",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does the Lido withdrawal queue work?",
    "shortQ": "Lido withdrawals go through a request and queue process: you request stETH to be withdrawn, receive an NFT representing the claim, and after the protocol finalizes the request with enough available ETH, you claim the ETH by burning the NFT. The wait depends on validator exits and the amount of ETH in the withdrawal buffer.",
    "title": "Lido Withdrawal Queue and NFT Claim | AutoCat",
    "desc": "Lido withdrawals go through a request and queue process: you request stETH to be withdrawn, receive an NFT representing the claim, and after the protocol finalizes the request with enough available…",
    "keywords": "crypto yield lido withdrawal queue, defi · yield & restaking, how does the lido withdrawal queue work",
    "lede": "The withdrawal queue tracks requests in order, mints a claim NFT to the requester and pays out when finalized.",
    "short": [
      {
        "b": "In short.",
        "t": "Lido withdrawals go through a request and queue process: you request stETH to be withdrawn, receive an NFT representing the claim, and after the protocol finalizes the request with enough available ETH, you claim the ETH by burning the NFT."
      },
      {
        "b": "Usual trigger.",
        "t": "The user burned the withdrawal NFT or transferred it and the claim went to someone else."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep the withdrawal request NFT safe; it is the right to claim the ETH."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The withdrawal queue tracks requests in order, mints a claim NFT to the requester and pays out when finalized."
        ],
        "code": {
          "lines": [
            "1. requestWithdrawals(amounts, owner) -> requestIds + NFT",
            "2. oracle finalizes requests when ETH is available",
            "3. claimWithdrawal(requestId) burns NFT -> ETH"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user burned the withdrawal NFT or transferred it and the claim went to someone else.",
          "The request was not finalized yet and the claim call reverted.",
          "The queue was long during a market stress and finalization took days."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep the withdrawal request NFT safe; it is the right to claim the ETH.",
          "Check whether the request is finalized before calling claim.",
          "Expect longer queues during high withdrawal demand."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Lido withdrawal queue work?",
        "a": "Lido withdrawals go through a request and queue process: you request stETH to be withdrawn, receive an NFT representing the claim, and after the protocol finalizes the request with enough available ETH, you claim the ETH by burning the NFT. The wait depends on validator exits and the amount of ETH in the withdrawal buffer."
      },
      {
        "q": "Can I cancel a withdrawal request?",
        "a": "Yes, before finalization you can cancel and get stETH back in some versions."
      },
      {
        "q": "Is the NFT transferable?",
        "a": "Yes, transferring the NFT transfers the right to claim the ETH."
      },
      {
        "q": "What determines the wait?",
        "a": "Validator exits and the buffer of ETH available for withdrawals."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-stable-usde-mint-redeem-arbitrage-peg.html",
        "t": "How does Ethena keep USDe near $1 through mint and redeem arbitrage?",
        "d": "Ethena's protocol mints USDe 1:1 against approved collateral (stablecoins or crypto assets) for eligible users and redeems USDe back to…"
      },
      {
        "h": "/qa/crypto-ethena-usde-cooldown-7-days.html",
        "t": "Why does Ethena USDe redemption take 7 days, and can I get out sooner?",
        "d": "Redeeming USDe directly with Ethena starts a cooldown of about seven days while the backing stables and hedge are unwound; until it…"
      }
    ]
  },
  {
    "slug": "crypto-yield-apr-vs-apy-compounding",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "What is the difference between APR and APY in DeFi?",
    "shortQ": "APR is the simple annual rate without compounding, while APY includes the effect of compounding frequency, so an 10 percent APR compounded daily is about 10.47 percent APY. Protocols often display whichever looks higher, so check whether a vault auto-compounds, how often, and whether the number includes token emissions.",
    "title": "APR vs APY in DeFi Explained | AutoCat",
    "desc": "APR is the simple annual rate without compounding, while APY includes the effect of compounding frequency, so an 10 percent APR compounded daily is about 10.47 percent APY.",
    "keywords": "crypto yield apr vs apy, defi · yield & restaking, what is the difference between apr and apy in defi",
    "lede": "APY adds compounding to APR, and the gap grows with the compounding frequency and the rate itself.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "APR is the simple annual rate without compounding, while APY includes the effect of compounding frequency, so an 10 percent APR compounded daily is about 10.47 percent APY."
      },
      {
        "b": "Common trigger.",
        "t": "Two farms showed 10 percent APR and 10.4 percent APY for the same underlying return."
      },
      {
        "b": "What fixes it.",
        "t": "Compare like with like: APR with APR or APY with APY."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "APY adds compounding to APR, and the gap grows with the compounding frequency and the rate itself."
        ],
        "code": {
          "lines": [
            "APY = (1 + APR/n)^n - 1",
            "APR 10%, daily -> APY ~ 10.47%",
            "// auto-compounding vault usually shows APY"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two farms showed 10 percent APR and 10.4 percent APY for the same underlying return.",
          "The user compared an auto-compounded APY with a manual APR and thought one was better.",
          "The APY included emissions and the base yield was much lower."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare like with like: APR with APR or APY with APY.",
          "Check whether the yield is auto-compounded and at what frequency.",
          "Separate emissions yield from base yield in your comparison."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between APR and APY in DeFi?",
        "a": "APR is the simple annual rate without compounding, while APY includes the effect of compounding frequency, so an 10 percent APR compounded daily is about 10.47 percent APY. Protocols often display whichever looks higher, so check whether a vault auto-compounds, how often, and whether the number includes token emissions."
      },
      {
        "q": "Does auto-compounding cost gas?",
        "a": "Yes, each compounding is a transaction and the cost can reduce the effective APY."
      },
      {
        "q": "Is APY guaranteed?",
        "a": "No, variable rates change and displayed APY is usually an estimate from recent data."
      },
      {
        "q": "Why is my realized yield lower than APY?",
        "a": "Rates move, compounding costs gas and prices of reward tokens change."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-what-is-tokenized-treasury.html",
        "t": "What is a tokenized US Treasury product?",
        "d": "A tokenized Treasury product is a blockchain token that represents a share of a fund or a direct holding of short-term US government debt,…"
      },
      {
        "h": "/qa/crypto-rwa-erc3643-permissioned-token.html",
        "t": "What is ERC-3643 and how does a permissioned token work?",
        "d": "ERC-3643 is a token standard for permissioned real-world asset tokens. Its transfer function checks that both the sender and the recipient…"
      }
    ]
  },
  {
    "slug": "crypto-yield-vault-autocompound-rewards",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does an auto-compounding vault work?",
    "shortQ": "An auto-compounding vault harvests the farm rewards, swaps them into the underlying assets and redeposits into the farm, usually through a keeper or a strategy contract that collects a small performance fee. The share price of the vault rises as the position compounds instead of paying rewards out, and the vault's contracts carry the strategy risk.",
    "title": "Auto-Compounding Vaults: How They Work | AutoCat",
    "desc": "An auto-compounding vault harvests the farm rewards, swaps them into the underlying assets and redeposits into the farm, usually through a keeper or a strategy contract that collects a small…",
    "keywords": "crypto yield vault autocompound rewards, defi · yield & restaking, how does an auto-compounding vault work",
    "lede": "The vault performs harvest, swap and redeposit automatically so rewards compound without user transactions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An auto-compounding vault harvests the farm rewards, swaps them into the underlying assets and redeposits into the farm, usually through a keeper or a strategy contract that collects a small performance fee."
      },
      {
        "b": "Most common cause.",
        "t": "The vault's strategy had a loss and the share price fell."
      },
      {
        "b": "The fix.",
        "t": "Read the vault's strategy, keeper and fee structure before depositing."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The vault performs harvest, swap and redeposit automatically so rewards compound without user transactions."
        ],
        "code": {
          "lines": [
            "keeper -> harvest() -> swap rewards -> add liquidity -> stake",
            "vault share price grows with compounded position",
            "// fees: performance fee on harvested profit"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The vault's strategy had a loss and the share price fell.",
          "Harvests stopped because the keeper was not running and the APY dropped.",
          "The performance fee reduced the realized return below a manual strategy."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the vault's strategy, keeper and fee structure before depositing.",
          "Check that the keeper has been harvesting recently.",
          "Compare the vault's net APY including fees with a manual approach."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an auto-compounding vault work?",
        "a": "An auto-compounding vault harvests the farm rewards, swaps them into the underlying assets and redeposits into the farm, usually through a keeper or a strategy contract that collects a small performance fee. The share price of the vault rises as the position compounds instead of paying rewards out, and the vault's contracts carry the strategy risk."
      },
      {
        "q": "Who runs the harvests?",
        "a": "A keeper or the strategy contract triggers harvests on a schedule or when profitable."
      },
      {
        "q": "What does the performance fee apply to?",
        "a": "Usually a percentage of the harvested profit, taken when compounding."
      },
      {
        "q": "Is the vault audited?",
        "a": "Audits depend on the vault; check the provider's audit reports and history."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-steth-eth-peg-arbitrage.html",
        "t": "Why does stETH trade slightly below or above ETH and who arbitrages it?",
        "d": "stETH is redeemable for ETH at the protocol rate (1:1 minus no fee via withdrawal queue, but with a wait), so its market price stays close…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-invoice-factoring.html",
        "t": "How does tokenized invoice factoring work?",
        "d": "Tokenized invoice factoring turns a business's unpaid invoices into on-chain tokens that investors can buy at a discount. The investor pays…"
      }
    ]
  },
  {
    "slug": "crypto-yield-vote-escrow-locking",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does vote escrow locking work for governance and boost?",
    "shortQ": "A vote escrow model locks a governance token for a chosen period, up to a maximum, and gives voting power and sometimes yield boosts proportional to the amount and remaining lock time, while the locked tokens cannot be sold until expiry. The longer the lock the more power per token, which rewards long-term holders but gives up liquidity and can be risky if the token price falls.",
    "title": "Vote Escrow (ve) Locking Explained | AutoCat",
    "desc": "A vote escrow model locks a governance token for a chosen period, up to a maximum, and gives voting power and sometimes yield boosts proportional to the amount and remaining lock time, while the…",
    "keywords": "crypto yield vote escrow locking, defi · yield & restaking, how does vote escrow locking work for governance and boost",
    "lede": "Locking converts a liquid token into time-weighted voting power, and the lock is the cost of the boost.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A vote escrow model locks a governance token for a chosen period, up to a maximum, and gives voting power and sometimes yield boosts proportional to the amount and remaining lock time, while the locked tokens cannot be sold until expiry."
      },
      {
        "b": "Why it happens.",
        "t": "The token price fell and the locked position could not exit until the unlock date."
      },
      {
        "b": "What to do.",
        "t": "Decide the lock period based on how long you can keep the tokens locked."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Locking converts a liquid token into time-weighted voting power, and the lock is the cost of the boost."
        ],
        "code": {
          "lines": [
            "lock(amount, unlockTime) -> veBalance",
            "veBalance ~ amount x remainingTime / maxLockTime",
            "// boost on LP rewards or gauge votes proportional to veBalance"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token price fell and the locked position could not exit until the unlock date.",
          "The user locked for the maximum period and the boost came with a long lock-up.",
          "The ve balance decayed over time and the voting power dropped without a warning."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decide the lock period based on how long you can keep the tokens locked.",
          "Check how the ve balance decays and how boosts are applied.",
          "Keep only a portion of governance tokens locked for votes and boosts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does vote escrow locking work for governance and boost?",
        "a": "A vote escrow model locks a governance token for a chosen period, up to a maximum, and gives voting power and sometimes yield boosts proportional to the amount and remaining lock time, while the locked tokens cannot be sold until expiry. The longer the lock the more power per token, which rewards long-term holders but gives up liquidity and can be risky if the token price falls."
      },
      {
        "q": "Can a lock be extended?",
        "a": "Many protocols allow extending the lock time or adding tokens to the existing lock."
      },
      {
        "q": "Does ve balance transfer?",
        "a": "No, the lock and voting power are tied to the locking address."
      },
      {
        "q": "Is the boost automatic?",
        "a": "Gauge boosts are applied when you vote or deposit depending on the protocol design."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-rwa-erc7540-async-redeem.html",
        "t": "What is ERC-7540 asynchronous redemption for tokenized funds?",
        "d": "ERC-7540 extends ERC-4626 for asynchronous vaults/funds: deposits and redemptions are requests that are processed later (e.g., daily NAV…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-stock-24h-trading.html",
        "t": "Why does a tokenized stock trade at night or at a premium?",
        "d": "A tokenized stock trades on-chain around the clock while the stock exchange is only open for part of the day. At night the token price is…"
      }
    ]
  },
  {
    "slug": "crypto-yield-real-yield-vs-emissions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How do I tell real yield from unsustainable emissions?",
    "shortQ": "Real yield comes from fees and activity that users pay for, while emissions yield is paid in a protocol token that dilutes over time and may fall in price. A high APY that is mostly emissions can collapse when the token price drops or the program ends, so check the fee revenue, the emission rate and whether the yield is paid in the same asset you deposited.",
    "title": "Real Yield vs Emissions: How to Tell | AutoCat",
    "desc": "Real yield comes from fees and activity that users pay for, while emissions yield is paid in a protocol token that dilutes over time and may fall in price.",
    "keywords": "crypto yield real yield vs, defi · yield & restaking, how do i tell real yield from unsustainable emissions",
    "lede": "The source of the payout decides sustainability: fees from real demand versus newly minted tokens.",
    "short": [
      {
        "b": "In short.",
        "t": "Real yield comes from fees and activity that users pay for, while emissions yield is paid in a protocol token that dilutes over time and may fall in price."
      },
      {
        "b": "Usual trigger.",
        "t": "A farm paid 100 percent APY in its own token and the token lost most of its value."
      },
      {
        "b": "How to resolve it.",
        "t": "Break the APY into base fees and emissions; value the emissions at the current price."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The source of the payout decides sustainability: fees from real demand versus newly minted tokens."
        ],
        "code": {
          "lines": [
            "real yield: fees (swap, borrow interest, restaking rewards)",
            "emissions: token inflation paid as rewards",
            "// check: fees/TVL, emission rate, reward token price"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A farm paid 100 percent APY in its own token and the token lost most of its value.",
          "The user's APY went to zero when the emissions program ended.",
          "The yield was advertised in dollar terms but paid in a volatile token."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Break the APY into base fees and emissions; value the emissions at the current price.",
          "Check whether the reward token has real demand and liquidity.",
          "Treat a high APY in a new token as a higher risk position."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I tell real yield from unsustainable emissions?",
        "a": "Real yield comes from fees and activity that users pay for, while emissions yield is paid in a protocol token that dilutes over time and may fall in price. A high APY that is mostly emissions can collapse when the token price drops or the program ends, so check the fee revenue, the emission rate and whether the yield is paid in the same asset you deposited."
      },
      {
        "q": "Is emissions yield always bad?",
        "a": "No, it can bootstrap a protocol, but it is not a permanent source of income."
      },
      {
        "q": "Where do I see fee revenue?",
        "a": "Many protocols publish fees and revenue dashboards, and you can check on-chain fee flows."
      },
      {
        "q": "Does a high token price hide low real yield?",
        "a": "Yes, valuing emissions at a high token price makes the APY look better than its real basis."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rocketpool-reth-mint-pool-full.html",
        "t": "Why does Rocket Pool say the deposit pool is full when I try to mint rETH?",
        "d": "Rocket Pool mints rETH from ETH sent to its deposit pool only while the pool is under its cap; when the pool is full the deposit reverts…"
      },
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Why does a Lido stETH withdrawal take days, and how do I claim my ETH?",
        "d": "Lido's withdrawal is a queue: you request a withdrawal, the request is finalized when Lido oracles report the next time, and you then claim…"
      }
    ]
  },
  {
    "slug": "crypto-yield-restaking-double-rewards",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Can the same ETH earn both staking and restaking rewards?",
    "shortQ": "Yes. Restaking builds on already staked ETH: deposits of native ETH or liquid staking tokens still earn base staking rewards and additionally earn rewards for the AVS services the operator secures, minus the operator and protocol fees. The extra yield comes with extra slashing risk from the AVSs.",
    "title": "Staking Plus Restaking: Double Rewards | AutoCat",
    "desc": "Yes. Restaking builds on already staked ETH: deposits of native ETH or liquid staking tokens still earn base staking rewards and additionally earn rewards for the AVS services the operator secures,…",
    "keywords": "crypto yield restaking double rewards, defi · yield & restaking, can the same eth earn both staking and restaking rewards",
    "lede": "Restaked ETH remains staked for consensus and takes on additional optional services, so it earns from both layers.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Yes. Restaking builds on already staked ETH: deposits of native ETH or liquid staking tokens still earn base staking rewards and additionally earn rewards for the AVS services the operator secures,…."
      },
      {
        "b": "Common trigger.",
        "t": "The user restaked native ETH and expected only the AVS rewards."
      },
      {
        "b": "What fixes it.",
        "t": "Compare the total yield after operator and protocol fees with the added slashing risk."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Restaked ETH remains staked for consensus and takes on additional optional services, so it earns from both layers."
        ],
        "code": {
          "lines": [
            "base staking rewards + AVS rewards - operator/protocol fees",
            "// risk: consensus slashing + AVS slashing"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user restaked native ETH and expected only the AVS rewards.",
          "The operator took a fee on the AVS rewards and the net extra yield was smaller.",
          "A slashing event cut both the staking and the restaking rewards."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the total yield after operator and protocol fees with the added slashing risk.",
          "Check whether your stake is already liquid-staked worth an LRT or native restaked.",
          "Spread across operators and AVSs to reduce slashing concentration."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can the same ETH earn both staking and restaking rewards?",
        "a": "Yes. Restaking builds on already staked ETH: deposits of native ETH or liquid staking tokens still earn base staking rewards and additionally earn rewards for the AVS services the operator secures, minus the operator and protocol fees. The extra yield comes with extra slashing risk from the AVSs."
      },
      {
        "q": "Is the base staking reward still paid?",
        "a": "Yes, restaking does not replace the consensus staking reward."
      },
      {
        "q": "Who takes a fee on the AVS rewards?",
        "a": "The operator and the restaking protocol take their configured fees."
      },
      {
        "q": "Does restaking change the validator?",
        "a": "For native restaking, the validator's withdrawal credentials are pointed at the restaking contract."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-lido-steth-submit-vs-swap.html",
        "t": "Should I stake ETH with Lido (submit) or buy stETH on a DEX?",
        "d": "Staking directly with Lido (submit) deposits ETH and mints stETH 1:1 after the deposit is buffered; there is no fee on submit other than…"
      },
      {
        "h": "/qa/crypto-rwa-nav-accounting-daily.html",
        "t": "How is the NAV of a tokenized RWA fund calculated and priced?",
        "d": "An RWA fund's token price is its net asset value (NAV) per share: total assets (T-bills, cash, accrued interest, minus liabilities/fees)…"
      }
    ]
  },
  {
    "slug": "crypto-yield-ethena-susde-backing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does Ethena's sUSDe earn yield?",
    "shortQ": "sUSDe earns from a delta-neutral strategy: USDe is backed by staked ETH or BTC and short perpetual futures positions, so the funding rates paid by long perp traders flow to the protocol along with staking rewards, and sUSDe accrues that value. When funding rates turn negative the yield can fall or become negative, and the strategy carries exchange and custody risk.",
    "title": "Ethena sUSDe: Where the Yield Comes From | AutoCat",
    "desc": "sUSDe earns from a delta-neutral strategy: USDe is backed by staked ETH or BTC and short perpetual futures positions, so the funding rates paid by long perp traders flow to the protocol along with…",
    "keywords": "crypto yield ethena susde backing, defi · yield & restaking, how does ethena's susde earn yield",
    "lede": "The yield comes from funding rate income and staking rewards on the backing assets, distributed to sUSDe holders as its value accrues.",
    "short": [
      {
        "b": "The short answer.",
        "t": "sUSDe earns from a delta-neutral strategy: USDe is backed by staked ETH or BTC and short perpetual futures positions, so the funding rates paid by long perp traders flow to the protocol along with staking rewards, and sUSDe accrues that value."
      },
      {
        "b": "Most common cause.",
        "t": "Funding rates turned negative and the sUSDe yield dropped below the previous months."
      },
      {
        "b": "The fix.",
        "t": "Check the current funding rate and the protocol's yield breakdown."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The yield comes from funding rate income and staking rewards on the backing assets, distributed to sUSDe holders as its value accrues."
        ],
        "code": {
          "lines": [
            "USDe backing: staked ETH/BTC + short perp positions",
            "yield = staking rewards + funding income",
            "sUSDe exchange rate grows as yield accrues",
            "// negative funding -> yield drops"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Funding rates turned negative and the sUSDe yield dropped below the previous months.",
          "The user compared sUSDe APY with a risk-free rate without considering exchange custody risk.",
          "USDe traded slightly below one dollar during a stress event."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the current funding rate and the protocol's yield breakdown.",
          "Diversify yield sources and size sUSDe by the strategy and custody risks.",
          "Read how sUSDe value accrues and its redemption and cooldown terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Ethena's sUSDe earn yield?",
        "a": "sUSDe earns from a delta-neutral strategy: USDe is backed by staked ETH or BTC and short perpetual futures positions, so the funding rates paid by long perp traders flow to the protocol along with staking rewards, and sUSDe accrues that value. When funding rates turn negative the yield can fall or become negative, and the strategy carries exchange and custody risk."
      },
      {
        "q": "Is the yield fixed?",
        "a": "No, the yield varies with funding rates and the staking rewards on the backing assets."
      },
      {
        "q": "Can sUSDe lose value?",
        "a": "The share value accrues yield but is exposed to the strategy's risks."
      },
      {
        "q": "What backs USDe?",
        "a": "Staked crypto assets held with custodians plus short perpetual positions."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-tokenized-gold-paxg-xaut.html",
        "t": "How do tokenized gold products like PAXG or XAUT work?",
        "d": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-security-lockup-rule-144.html",
        "t": "What is Rule 144 and how does it affect token resales?",
        "d": "Rule 144 is a US SEC safe harbour that allows the resale of restricted or control securities after a holding period and, for affiliates,…"
      }
    ]
  },
  {
    "slug": "crypto-yield-tokenized-tbill-yield-source",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Where does the yield on a tokenized T-bill come from?",
    "shortQ": "A tokenized money market fund holds US Treasury bills or similar short-term government debt, and its yield is the interest those instruments pay minus the issuer's management and custody fees, passed to token holders as a daily or periodic increase. The token is a claim on the fund, so the issuer's structure, custody and redemption rules matter as much as the rate.",
    "title": "Tokenized T-Bill Yield Source | AutoCat",
    "desc": "A tokenized money market fund holds US Treasury bills or similar short-term government debt, and its yield is the interest those instruments pay minus the issuer's management and custody fees, passed…",
    "keywords": "crypto yield tokenized tbill yield, defi · yield & restaking, where does the yield on a tokenized t-bill come from",
    "lede": "The yield is the underlying T-bill interest net of fees, and the token holder depends on the issuer to pass it through and redeem.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A tokenized money market fund holds US Treasury bills or similar short-term government debt, and its yield is the interest those instruments pay minus the issuer's management and custody fees, passed to token holders as a daily or periodic increase."
      },
      {
        "b": "Why it happens.",
        "t": "The token's APY dropped after the issuer increased its management fee."
      },
      {
        "b": "What to do.",
        "t": "Read the fund's fee structure, custodian and redemption terms."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The yield is the underlying T-bill interest net of fees, and the token holder depends on the issuer to pass it through and redeem."
        ],
        "code": {
          "lines": [
            "yield = T-bill yield - issuer fee",
            "token accrues via rebasing or growing exchange rate",
            "// check: issuer, custody, redemption terms, regulator"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token's APY dropped after the issuer increased its management fee.",
          "The user assumed the token was the same as holding T-bills directly and ignored issuer risk.",
          "Redemptions had a minimum size or a notice period the user had not read."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the fund's fee structure, custodian and redemption terms.",
          "Recognize that the token is a claim on a fund, not a government obligation held directly.",
          "Compare net yield after fees with other similar tokenized products."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the yield on a tokenized T-bill come from?",
        "a": "A tokenized money market fund holds US Treasury bills or similar short-term government debt, and its yield is the interest those instruments pay minus the issuer's management and custody fees, passed to token holders as a daily or periodic increase. The token is a claim on the fund, so the issuer's structure, custody and redemption rules matter as much as the rate."
      },
      {
        "q": "Is the token FDIC insured?",
        "a": "No, tokenized T-bill products are not bank deposits and carry issuer and market risk."
      },
      {
        "q": "Can I redeem anytime?",
        "a": "Redemption depends on the issuer's rules and sometimes has a minimum or notice period."
      },
      {
        "q": "Why does the APY change?",
        "a": "T-bill rates move with interest rates and the issuer's fee can change."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-rwa-tokenization-vs-securitization.html",
        "t": "How is tokenization different from traditional securitization?",
        "d": "Securitization is the financial process of pooling assets and issuing securities backed by their cash flows. Tokenization is a technology…"
      },
      {
        "h": "/qa/crypto-staking-rocketpool-minipool-8-eth.html",
        "t": "How does a Rocket Pool minipool work with 8 ETH from the node operator?",
        "d": "An 8-ETH bonded minipool pairs 8 ETH of the node operator's own ETH with 24 ETH from the Rocket Pool deposit pool to fund a 32 ETH…"
      }
    ]
  },
  {
    "slug": "crypto-yield-lending-leverage-loop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does looping a lending position increase yield and risk?",
    "shortQ": "A leverage loop supplies collateral, borrows a stablecoin at a lower rate, swaps it to more collateral and supplies again, so the net yield is the spread between the supply and borrow rates multiplied by the leverage. Because the position is more sensitive to price moves, a drop in collateral value or a rise in the borrow rate can trigger liquidation.",
    "title": "Lending Leverage Loops: Yield and Risk | AutoCat",
    "desc": "A leverage loop supplies collateral, borrows a stablecoin at a lower rate, swaps it to more collateral and supplies again, so the net yield is the spread between the supply and borrow rates…",
    "keywords": "crypto yield lending leverage loop, defi · yield & restaking, how does looping a lending position increase yield and risk",
    "lede": "Each loop adds debt and collateral together, increasing the spread earned and the sensitivity to price and rate changes.",
    "short": [
      {
        "b": "In short.",
        "t": "A leverage loop supplies collateral, borrows a stablecoin at a lower rate, swaps it to more collateral and supplies again, so the net yield is the spread between the supply and borrow rates multiplied by the leverage."
      },
      {
        "b": "Usual trigger.",
        "t": "Borrow rates rose above the supply rate and the loop's carry turned negative."
      },
      {
        "b": "How to resolve it.",
        "t": "Keep the leverage below the maximum and leave a health factor buffer."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Each loop adds debt and collateral together, increasing the spread earned and the sensitivity to price and rate changes."
        ],
        "code": {
          "lines": [
            "loop: supply -> borrow -> swap to collateral -> supply",
            "net APY ~ (supply APY x leverage) - (borrow APY x (leverage-1))",
            "leverage up to 1/(1-LTV)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Borrow rates rose above the supply rate and the loop's carry turned negative.",
          "The collateral price fell and the looped position was liquidated.",
          "The loop was built to maximum LTV and a small price move crossed the threshold."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep the leverage below the maximum and leave a health factor buffer.",
          "Watch the borrow rate against the supply rate so the carry stays positive.",
          "Use a stable collateral pair for a lower-volatility loop."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does looping a lending position increase yield and risk?",
        "a": "A leverage loop supplies collateral, borrows a stablecoin at a lower rate, swaps it to more collateral and supplies again, so the net yield is the spread between the supply and borrow rates multiplied by the leverage. Because the position is more sensitive to price moves, a drop in collateral value or a rise in the borrow rate can trigger liquidation."
      },
      {
        "q": "What is the maximum leverage?",
        "a": "It is set by the collateral's LTV, approaching one over one minus the LTV."
      },
      {
        "q": "Is a loop always profitable?",
        "a": "Only if the supply rate exceeds the borrow rate after costs and prices hold."
      },
      {
        "q": "How do I unwind?",
        "a": "Repay debt by selling collateral in reverse order until the debt is zero."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-gold-paxg-xaut.html",
        "t": "How do tokenized gold products like PAXG or XAUT work?",
        "d": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually…"
      }
    ]
  },
  {
    "slug": "crypto-yield-funding-rate-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How does funding rate arbitrage produce yield?",
    "shortQ": "A cash and carry trade buys spot ETH or BTC and shorts the perpetual future, so the position is delta neutral and earns the funding rate that long perp traders pay periodically. When funding turns negative the strategy pays instead of earning, and the trader also carries exchange counterparty, liquidation on the short leg and margin management risks.",
    "title": "Funding Rate Arbitrage Yield Explained | AutoCat",
    "desc": "A cash and carry trade buys spot ETH or BTC and shorts the perpetual future, so the position is delta neutral and earns the funding rate that long perp traders pay periodically.",
    "keywords": "crypto yield funding rate arbitrage, defi · yield & restaking, how does funding rate arbitrage produce yield",
    "lede": "The trade neutralizes price exposure and collects the funding payment, so the yield is the funding rate rather than a price bet.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A cash and carry trade buys spot ETH or BTC and shorts the perpetual future, so the position is delta neutral and earns the funding rate that long perp traders pay periodically."
      },
      {
        "b": "Common trigger.",
        "t": "Funding rates turned negative and the arb position paid instead of earning."
      },
      {
        "b": "What fixes it.",
        "t": "Check the current and historical funding rate before entering the trade."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The trade neutralizes price exposure and collects the funding payment, so the yield is the funding rate rather than a price bet."
        ],
        "code": {
          "lines": [
            "long spot + short perp = delta neutral",
            "yield = funding rate paid by longs - fees/borrow",
            "// negative funding -> cost; watch margin on the short leg"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funding rates turned negative and the arb position paid instead of earning.",
          "A sharp price jump liquidated the short leg because the margin was too thin.",
          "The exchange had withdrawal issues and the hedged position could not be closed."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the current and historical funding rate before entering the trade.",
          "Keep enough margin on the short leg to survive a price spike.",
          "Diversify across exchanges and use custody you trust."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does funding rate arbitrage produce yield?",
        "a": "A cash and carry trade buys spot ETH or BTC and shorts the perpetual future, so the position is delta neutral and earns the funding rate that long perp traders pay periodically. When funding turns negative the strategy pays instead of earning, and the trader also carries exchange counterparty, liquidation on the short leg and margin management risks."
      },
      {
        "q": "Is this the same as Ethena's strategy?",
        "a": "Ethena runs a similar delta-neutral strategy on a larger scale with custodians."
      },
      {
        "q": "Is the trade risk free?",
        "a": "No, it has funding, liquidation, exchange and execution risks."
      },
      {
        "q": "How often is funding paid?",
        "a": "Usually every eight hours on major venues, with some paying every hour."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-usdy-paypal-yield-distribution.html",
        "t": "How does PayPal's USDY / PYUSD yield work?",
        "d": "PayPal's PYUSD is a payment stablecoin (issued by Paxos) backed by cash/T-bills; in the US, PayPal offers PYUSD rewards/yield to eligible…"
      },
      {
        "h": "/qa/crypto-rocketpool-reth-exchange-rate.html",
        "t": "How does Rocket Pool's rETH exchange rate grow?",
        "d": "rETH is Rocket Pool's liquid staking token: its exchange rate to ETH increases as the protocol earns staking rewards (minus the node…"
      }
    ]
  },
  {
    "slug": "crypto-yield-pendle-pt-maturity-realized",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How is a Pendle PT's fixed yield realized at maturity?",
    "shortQ": "A Pendle principal token (PT) is bought at a discount and redeems for exactly one unit of the underlying asset at maturity, so the difference between the purchase price and one unit is the fixed yield. If you sell the PT before maturity you get the market price, which can be higher or lower than holding to maturity, so the fixed yield is only locked if you hold it to expiry.",
    "title": "Pendle PT: Realizing Fixed Yield | AutoCat",
    "desc": "A Pendle principal token (PT) is bought at a discount and redeems for exactly one unit of the underlying asset at maturity, so the difference between the purchase price and one unit is the fixed…",
    "keywords": "crypto yield pendle pt maturity, defi · yield & restaking, how is a pendle pt's fixed yield realized at maturity",
    "lede": "The PT's discount to face value is the yield, and it converts to one unit of the asset at maturity regardless of the floating rate.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Pendle principal token (PT) is bought at a discount and redeems for exactly one unit of the underlying asset at maturity, so the difference between the purchase price and one unit is the fixed yield."
      },
      {
        "b": "Most common cause.",
        "t": "The user sold the PT before maturity and the realized yield differed from the advertised fixed rate."
      },
      {
        "b": "The fix.",
        "t": "Hold the PT to maturity to lock the fixed yield."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The PT's discount to face value is the yield, and it converts to one unit of the asset at maturity regardless of the floating rate."
        ],
        "code": {
          "lines": [
            "buy PT at price p < 1 -> redeem 1 SY at maturity",
            "fixed yield = (1 / p) - 1 annualized",
            "// selling early: market price, not fixed"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sold the PT before maturity and the realized yield differed from the advertised fixed rate.",
          "The underlying asset's exchange rate changed and the PT's face value followed it.",
          "The maturity date was missed and the PT had to be redeemed after expiry."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Hold the PT to maturity to lock the fixed yield.",
          "Read the underlying index token's exchange rate, not just the asset's price.",
          "Redeem or roll the PT around the maturity date."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a Pendle PT's fixed yield realized at maturity?",
        "a": "A Pendle principal token (PT) is bought at a discount and redeems for exactly one unit of the underlying asset at maturity, so the difference between the purchase price and one unit is the fixed yield. If you sell the PT before maturity you get the market price, which can be higher or lower than holding to maturity, so the fixed yield is only locked if you hold it to expiry."
      },
      {
        "q": "Is the PT yield fixed in dollar terms?",
        "a": "It is fixed in the underlying asset's terms; the dollar value depends on the asset price."
      },
      {
        "q": "Can I exit before maturity?",
        "a": "Yes, by selling the PT in the Pendle market at its current price."
      },
      {
        "q": "What happens after maturity?",
        "a": "The PT can be redeemed for one unit of the underlying through the protocol."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-tokenized-private-equity-secondary.html",
        "t": "How does secondary trading of tokenized private equity work?",
        "d": "Tokenized private equity represents a share or a fund interest in a private company held through an SPV or a feeder fund. A holder who…"
      },
      {
        "h": "/qa/crypto-rwa-redemption-in-kind-vs-cash.html",
        "t": "What is the difference between in-kind and cash redemption?",
        "d": "In-kind redemption gives the holder the underlying asset, such as a share, a Treasury bill or gold. Cash redemption sells the asset for the…"
      }
    ]
  },
  {
    "slug": "crypto-yield-restaking-insurance-coverage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Is there insurance for restaked funds that get slashed?",
    "shortQ": "Coverage for restaking losses comes from optional insurance products that cover specific slashing conditions or smart contract exploits, and the restaking protocols' own slashing limits and operator vetting, not from a government or deposit insurance scheme. Such coverage is limited in scope and capacity, so it should be checked for exclusions before relying on it.",
    "title": "Insurance for Restaked Funds: What Exists | AutoCat",
    "desc": "Coverage for restaking losses comes from optional insurance products that cover specific slashing conditions or smart contract exploits, and the restaking protocols' own slashing limits and operator…",
    "keywords": "crypto yield restaking insurance coverage, defi · yield & restaking, is there insurance for restaked funds that get slashed",
    "lede": "Restaking risk is managed by protocol parameters, operator choice and optional insurance markets rather than a guarantee.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Coverage for restaking losses comes from optional insurance products that cover specific slashing conditions or smart contract exploits, and the restaking protocols' own slashing limits and operator vetting, not from a government or deposit insurance scheme."
      },
      {
        "b": "Why it happens.",
        "t": "The insurance policy excluded the specific slashing condition that occurred."
      },
      {
        "b": "What to do.",
        "t": "Read the insurance policy's slashing exclusions before paying for coverage."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Restaking risk is managed by protocol parameters, operator choice and optional insurance markets rather than a guarantee."
        ],
        "code": {
          "lines": [
            "// risk coverage options",
            "1. optional insurance product (limited scope/capacity)",
            "2. protocol slashing limits and veto",
            "3. operator diversification",
            "// no deposit insurance"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The insurance policy excluded the specific slashing condition that occurred.",
          "The coverage capacity was much smaller than the total restaked amount.",
          "The user assumed the protocol's slashing delay guaranteed no loss."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the insurance policy's slashing exclusions before paying for coverage.",
          "Manage risk primarily through operator selection and diversification.",
          "Do not assume any deposit insurance exists for restaked funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there insurance for restaked funds that get slashed?",
        "a": "Coverage for restaking losses comes from optional insurance products that cover specific slashing conditions or smart contract exploits, and the restaking protocols' own slashing limits and operator vetting, not from a government or deposit insurance scheme. Such coverage is limited in scope and capacity, so it should be checked for exclusions before relying on it."
      },
      {
        "q": "Do protocols cap slashing?",
        "a": "Some have slashing limits or veto committees, but these vary by protocol and AVS."
      },
      {
        "q": "Is DeFi insurance reliable?",
        "a": "It can cover some events but capacity and exclusions limit what it pays."
      },
      {
        "q": "Who reviews operators?",
        "a": "Restaking protocols and the community review operators, but delegators should do their own checks."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-rwa-tokenized-gold-liquidity-premium.html",
        "t": "Why do tokenized gold tokens trade at a premium or discount to spot gold?",
        "d": "Tokenized gold tokens like PAXG and XAUT represent a claim on vaulted gold (1 token = 1 fine troy ounce or similar); their price tracks…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-stock-24h-trading.html",
        "t": "Why does a tokenized stock trade at night or at a premium?",
        "d": "A tokenized stock trades on-chain around the clock while the stock exchange is only open for part of the day. At night the token price is…"
      }
    ]
  },
  {
    "slug": "crypto-yield-avs-rewards-split",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "How are AVS rewards split between operators and delegators?",
    "shortQ": "An AVS pays rewards for the security provided, and those rewards are split between the operator and the delegators according to the operator's commission and the protocol's fees, with delegators usually receiving the remainder. The split is set per operator and can change, so compare the net delegator APR after commission and protocol fees instead of the gross AVS reward.",
    "title": "AVS Rewards: Operator vs Delegator Split | AutoCat",
    "desc": "An AVS pays rewards for the security provided, and those rewards are split between the operator and the delegators according to the operator's commission and the protocol's fees, with delegators…",
    "keywords": "crypto yield avs rewards split, defi · yield & restaking, how are avs rewards split between operators and delegators",
    "lede": "Operators take a commission from the rewards they help earn, and delegators get the rest after protocol fees.",
    "short": [
      {
        "b": "In short.",
        "t": "An AVS pays rewards for the security provided, and those rewards are split between the operator and the delegators according to the operator's commission and the protocol's fees, with delegators usually receiving the remainder."
      },
      {
        "b": "Usual trigger.",
        "t": "The operator raised its commission and the delegator's net reward dropped."
      },
      {
        "b": "How to resolve it.",
        "t": "Compare operators by net delegator APR after commission and fees."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Operators take a commission from the rewards they help earn, and delegators get the rest after protocol fees."
        ],
        "code": {
          "lines": [
            "delegatorReward = AVS reward x (1 - operator commission) x (1 - protocol fee)",
            "// compare net APR per operator"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The operator raised its commission and the delegator's net reward dropped.",
          "The user compared a gross AVS reward with a net delegator APR.",
          "The AVS reward was paid in its own token with volatile value."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare operators by net delegator APR after commission and fees.",
          "Check the reward token's price and liquidity before valuing the yield.",
          "Read the operator's commission and whether it can change."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are AVS rewards split between operators and delegators?",
        "a": "An AVS pays rewards for the security provided, and those rewards are split between the operator and the delegators according to the operator's commission and the protocol's fees, with delegators usually receiving the remainder. The split is set per operator and can change, so compare the net delegator APR after commission and protocol fees instead of the gross AVS reward."
      },
      {
        "q": "Who sets the commission?",
        "a": "Each operator sets its commission within the protocol's rules."
      },
      {
        "q": "Are rewards paid in ETH or the AVS token?",
        "a": "It depends on the AVS; many pay rewards in their own token rather than ETH."
      },
      {
        "q": "Do delegators pay a protocol fee?",
        "a": "Many restaking protocols charge a fee on rewards before distribution."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked",
        "d": "What TVL counts and what it leaves out."
      },
      {
        "h": "/qa/crypto-rwa-tbill-funds-buidl-ousg.html",
        "t": "How do tokenized Treasury funds like BUIDL or OUSG work?",
        "d": "Tokenized Treasury funds such as BlackRock's BUIDL and Ondo's OUSG hold short-term US Treasury bills and repo, and issue a token…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-custodian-bankruptcy.html",
        "t": "What happens to tokenized assets if the custodian fails?",
        "d": "If the custodian of a tokenized asset fails, the holders' position depends on whether the asset is held in a segregated account for the…"
      }
    ]
  },
  {
    "slug": "crypto-yield-native-restaking-pre-stake",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Do I need to stake ETH before restaking it natively?",
    "shortQ": "Native restaking starts with a validator whose withdrawal credentials point to the restaking protocol's EigenPod, so the 32 ETH validator is already staked for consensus and the same stake is also restaked. If you already have a validator with old withdrawal credentials, you need to change them to the EigenPod address before the stake can be restaked.",
    "title": "Native Restaking: Stake Before Restake | AutoCat",
    "desc": "Native restaking starts with a validator whose withdrawal credentials point to the restaking protocol's EigenPod, so the 32 ETH validator is already staked for consensus and the same stake is also…",
    "keywords": "crypto yield native restaking pre, defi · yield & restaking, do i need to stake eth before restaking it natively",
    "lede": "Native restaking uses the validator's own 32 ETH stake and redirects its withdrawal credentials to the restaking contract.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Native restaking starts with a validator whose withdrawal credentials point to the restaking protocol's EigenPod, so the 32 ETH validator is already staked for consensus and the same stake is also restaked."
      },
      {
        "b": "Common trigger.",
        "t": "The validator had old withdrawal credentials and could not be restaked without changing them."
      },
      {
        "b": "What fixes it.",
        "t": "Set the withdrawal credentials to the EigenPod when creating the validator or change them first."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Native restaking uses the validator's own 32 ETH stake and redirects its withdrawal credentials to the restaking contract."
        ],
        "code": {
          "lines": [
            "validator 32 ETH, withdrawal credentials -> EigenPod",
            "// 0x01 credentials -> change to EigenPod address (0x01 with pod)",
            "// or create a new validator with the pod credentials"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The validator had old withdrawal credentials and could not be restaked without changing them.",
          "The user tried to restake a liquid staking token as native restaking and the flow was different.",
          "The EigenPod proof of validator was not submitted and the restaked balance did not appear."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set the withdrawal credentials to the EigenPod when creating the validator or change them first.",
          "Submit the validator proof to the EigenPod to register its balance.",
          "Use the liquid restaking route for amounts smaller than 32 ETH."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to stake ETH before restaking it natively?",
        "a": "Native restaking starts with a validator whose withdrawal credentials point to the restaking protocol's EigenPod, so the 32 ETH validator is already staked for consensus and the same stake is also restaked. If you already have a validator with old withdrawal credentials, you need to change them to the EigenPod address before the stake can be restaked."
      },
      {
        "q": "Can I restake less than 32 ETH natively?",
        "a": "No, native restaking needs a full 32 ETH validator; smaller amounts use liquid restaking tokens."
      },
      {
        "q": "Does the validator still earn staking rewards?",
        "a": "Yes, the validator earns consensus staking rewards plus the AVS rewards on top of that."
      },
      {
        "q": "Can I exit back to a normal validator?",
        "a": "Exiting restaking requires the protocol's withdrawal process and credentials change."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-lido-steth-submit-vs-swap.html",
        "t": "Should I stake ETH with Lido (submit) or buy stETH on a DEX?",
        "d": "Staking directly with Lido (submit) deposits ETH and mints stETH 1:1 after the deposit is buffered; there is no fee on submit other than…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "crypto-yield-savings-rate-source",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Yield & Restaking",
    "question": "Where does a protocol savings rate like the DAI Savings Rate come from?",
    "shortQ": "A protocol savings rate is set by the protocol's governance or a rate mechanism, and it is funded from the protocol's income on the backing assets, such as borrowing interest or treasury bond proceeds, plus any subsidy it chooses to pay. When income falls below the rate, the difference comes from reserves or is paid in the protocol's own token, so the source and sustainability vary.",
    "title": "Savings Rate Yield Source Explained | AutoCat",
    "desc": "A protocol savings rate is set by the protocol's governance or a rate mechanism, and it is funded from the protocol's income on the backing assets, such as borrowing interest or treasury bond…",
    "keywords": "crypto yield savings rate source, defi · yield & restaking, where does a protocol savings rate like the dai savings rate come from",
    "lede": "A savings rate is a policy rate on the protocol's stablecoin, backed by the income of the assets that hold its collateral.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A protocol savings rate is set by the protocol's governance or a rate mechanism, and it is funded from the protocol's income on the backing assets, such as borrowing interest or treasury bond proceeds, plus any subsidy it chooses to pay."
      },
      {
        "b": "Most common cause.",
        "t": "The savings rate stayed high while the protocol's income fell and the gap came from reserves."
      },
      {
        "b": "The fix.",
        "t": "Check the rate's source: protocol income, or subsidized by the token."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "A savings rate is a policy rate on the protocol's stablecoin, backed by the income of the assets that hold its collateral."
        ],
        "code": {
          "lines": [
            "DSR rate set by governance (rate mechanism in newer versions)",
            "income: lending interest, T-bill returns on reserves",
            "// subsidy from the protocol token if income < rate"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The savings rate stayed high while the protocol's income fell and the gap came from reserves.",
          "The rate changed with governance and the deposit's effective yield moved accordingly.",
          "The user assumed the rate was a risk-free return and ignored the protocol's exposure."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the rate's source: protocol income, or subsidized by the token.",
          "Read how the rate is updated and who sets it.",
          "Treat the rate as a DeFi yield with smart contract and collateral risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does a protocol savings rate like the DAI Savings Rate come from?",
        "a": "A protocol savings rate is set by the protocol's governance or a rate mechanism, and it is funded from the protocol's income on the backing assets, such as borrowing interest or treasury bond proceeds, plus any subsidy it chooses to pay. When income falls below the rate, the difference comes from reserves or is paid in the protocol's own token, so the source and sustainability vary."
      },
      {
        "q": "Is the savings rate fixed?",
        "a": "No, the savings rate is not fixed: governance or a rate mechanism updates it over time."
      },
      {
        "q": "Where is the savings deposit held?",
        "a": "It is held in a contract that wraps the stablecoin and accrues the savings rate over time."
      },
      {
        "q": "Can the rate go to zero?",
        "a": "Yes, it is a policy rate and governance can lower it or set it to zero at any time."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-rwa-rwa-token-redemption-queue.html",
        "t": "Why does a tokenized asset have a redemption queue?",
        "d": "A redemption queue appears when holders ask to redeem more than the issuer can settle at once, because the underlying asset needs time to…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-commodity-market-hours.html",
        "t": "How do tokenized commodities trade outside exchange hours?",
        "d": "Tokenized commodities such as gold, oil or metals trade on crypto venues 24/7 while the underlying futures or spot markets have limited…"
      }
    ]
  },
  {
    "slug": "crypto-perps-funding-rate-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How is the perpetual funding rate calculated?",
    "shortQ": "An order book perp usually bases funding on the premium between the mark price and the index price, plus a clamp on the interest rate component, averaged over the funding interval: funding rate = premium index + clamp(interest rate - premium index). When the perp trades above spot the rate is positive and longs pay shorts, and below spot it is negative and shorts pay longs.",
    "title": "Perpetual Funding Rate Formula | AutoCat",
    "desc": "An order book perp usually bases funding on the premium between the mark price and the index price, plus a clamp on the interest rate component, averaged over the funding interval: funding rate =…",
    "keywords": "crypto perps funding rate formula, defi · perps & derivatives, how is the perpetual funding rate calculated",
    "lede": "The funding rate pulls the perpetual price toward spot by charging the crowded side, so its formula is the premium plus an interest component.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An order book perp usually bases funding on the premium between the mark price and the index price, plus a clamp on the interest rate component, averaged over the funding interval: funding rate = premium index + clamp(interest rate - premium index)."
      },
      {
        "b": "Why it happens.",
        "t": "The funding rate was positive for days and the user did not account for the cost of a long position."
      },
      {
        "b": "What to do.",
        "t": "Include the funding rate in your expected holding cost for perp positions."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The funding rate pulls the perpetual price toward spot by charging the crowded side, so its formula is the premium plus an interest component."
        ],
        "code": {
          "lines": [
            "premiumIndex = (markPrice - indexPrice) / indexPrice",
            "fundingRate = premiumIndex + clamp(interestRate - premiumIndex, -0.05%, 0.05%)",
            "// positive: longs pay shorts; negative: shorts pay longs"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The funding rate was positive for days and the user did not account for the cost of a long position.",
          "The rate was negative and the short position paid the long side.",
          "The user compared funding on two venues with different interval and clamp rules."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include the funding rate in your expected holding cost for perp positions.",
          "Check the venue's formula and interval because they differ between exchanges.",
          "Use funding history to estimate the average cost over your holding period."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the perpetual funding rate calculated?",
        "a": "An order book perp usually bases funding on the premium between the mark price and the index price, plus a clamp on the interest rate component, averaged over the funding interval: funding rate = premium index + clamp(interest rate - premium index). When the perp trades above spot the rate is positive and longs pay shorts, and below spot it is negative and shorts pay longs."
      },
      {
        "q": "Why does the funding rate exist?",
        "a": "It keeps the perpetual price close to the spot index price by paying the side that is crowded."
      },
      {
        "q": "Is the funding rate the same on all exchanges?",
        "a": "No, the formula, funding interval and cap differ between venues, so rates are not comparable directly."
      },
      {
        "q": "Can the rate be very large?",
        "a": "Yes in extreme markets, though many venues cap it per interval."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-gmx-v2-chainlink-data-streams-gasless.html",
        "t": "How does GMX v2 use Chainlink Data Streams for prices?",
        "d": "GMX v2 uses Chainlink Data Streams (a pull-based oracle): the price is not stored continuously on-chain but fetched by the keeper at…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      }
    ]
  },
  {
    "slug": "crypto-perps-funding-payment-timing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "When are funding payments exchanged on perpetual futures?",
    "shortQ": "Most major central exchanges exchange funding every eight hours at fixed times, some venues use one or four hour intervals, and the payment goes to the position holder at each settlement snapshot rather than continuously. If you close before the snapshot you do not pay or receive that interval's funding, which is why funding arbitrageurs time entries around the times.",
    "title": "When Perp Funding Is Paid | AutoCat",
    "desc": "Most major central exchanges exchange funding every eight hours at fixed times, some venues use one or four hour intervals, and the payment goes to the position holder at each settlement snapshot…",
    "keywords": "crypto perps funding payment timing, defi · perps & derivatives, when are funding payments exchanged on perpetual futures",
    "lede": "Funding is settled periodically at the venue's interval, based on the position size at the snapshot rather than the whole period's average.",
    "short": [
      {
        "b": "In short.",
        "t": "Most major central exchanges exchange funding every eight hours at fixed times, some venues use one or four hour intervals, and the payment goes to the position holder at each settlement snapshot rather than continuously."
      },
      {
        "b": "Usual trigger.",
        "t": "The position was closed minutes before the funding snapshot and no funding was paid."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the venue's funding times and interval before a short-term trade."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Funding is settled periodically at the venue's interval, based on the position size at the snapshot rather than the whole period's average."
        ],
        "table": {
          "head": [
            "Venue type",
            "Typical interval"
          ],
          "rows": [
            [
              "Binance / Bybit / OKX perps",
              "Every 8 hours"
            ],
            [
              "Hyperliquid",
              "Every 1 hour"
            ],
            [
              "Some DEX perps",
              "Continuous or per block accrual"
            ]
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The position was closed minutes before the funding snapshot and no funding was paid.",
          "The position was opened just before the snapshot and paid the full interval's funding.",
          "The user compared hourly and eight-hourly rates without annualizing them."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the venue's funding times and interval before a short-term trade.",
          "Annualize the rates to compare venues fairly.",
          "Time entries and exits around the snapshots if funding cost matters."
        ]
      }
    ],
    "faq": [
      {
        "q": "When are funding payments exchanged on perpetual futures?",
        "a": "Most major central exchanges exchange funding every eight hours at fixed times, some venues use one or four hour intervals, and the payment goes to the position holder at each settlement snapshot rather than continuously. If you close before the snapshot you do not pay or receive that interval's funding, which is why funding arbitrageurs time entries around the times."
      },
      {
        "q": "Does funding accrue continuously?",
        "a": "On centralized order book venues it is settled at snapshots; some DEX venues accrue per block."
      },
      {
        "q": "Is the payment the rate times notional?",
        "a": "Yes, funding payment equals position notional times the funding rate, settled in the margin asset."
      },
      {
        "q": "What if I have no margin?",
        "a": "The funding payment is deducted from the margin balance on your account when it is negative."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-futures-margin-ratio-formula-binance.html",
        "t": "How is the futures margin ratio calculated on Binance?",
        "d": "On Binance USDⓈ-M futures the margin ratio is maintenance margin divided by margin balance, shown as a percentage. Margin balance is wallet…"
      },
      {
        "h": "/qa/crypto-futures-maintenance-margin-risk-limit-tier.html",
        "t": "What is maintenance margin, and how do risk limit tiers change it?",
        "d": "Maintenance margin is the minimum equity the exchange requires to keep a futures position open; when equity falls to that level the…"
      }
    ]
  },
  {
    "slug": "crypto-perps-mark-price-vs-index",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What is the difference between mark price and index price on a perp?",
    "shortQ": "The index price is the spot reference, usually a weighted average across several spot exchanges, while the mark price is the venue's fair price for the perp, derived from the index and the order book or a moving average. Liquidation and unrealized PnL often use the mark price to avoid manipulation of the last trade price.",
    "title": "Mark Price vs Index Price in Perps | AutoCat",
    "desc": "The index price is the spot reference, usually a weighted average across several spot exchanges, while the mark price is the venue's fair price for the perp, derived from the index and the order book…",
    "keywords": "crypto perps mark price vs, defi · perps & derivatives, what is the difference between mark price and index price on a perp",
    "lede": "Index price comes from spot markets and mark price is the venue's fair perp price, and the two serve different purposes.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The index price is the spot reference, usually a weighted average across several spot exchanges, while the mark price is the venue's fair price for the perp, derived from the index and the order book or a moving average."
      },
      {
        "b": "Common trigger.",
        "t": "A wick on one spot exchange did not trigger liquidation because the index averaged several exchanges."
      },
      {
        "b": "What fixes it.",
        "t": "Watch the mark price for liquidation distance and the index for spot reference."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Index price comes from spot markets and mark price is the venue's fair perp price, and the two serve different purposes."
        ],
        "code": {
          "lines": [
            "indexPrice = weighted spot price across exchanges",
            "markPrice = index + book/fair-price adjustment",
            "// liquidation & PnL use mark price to resist wick manipulation"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A wick on one spot exchange did not trigger liquidation because the index averaged several exchanges.",
          "The user watched the last trade price and was liquidated at a different mark price.",
          "The mark price was slightly above spot and the funding rate was positive."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Watch the mark price for liquidation distance and the index for spot reference.",
          "Understand that the index is averaged across exchanges and not one venue's price.",
          "Use the venue's liquidation calculator, which uses the mark price."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between mark price and index price on a perp?",
        "a": "The index price is the spot reference, usually a weighted average across several spot exchanges, while the mark price is the venue's fair price for the perp, derived from the index and the order book or a moving average. Liquidation and unrealized PnL often use the mark price to avoid manipulation of the last trade price."
      },
      {
        "q": "Which price is used for liquidation?",
        "a": "Most venues use the mark price for liquidation and unrealized PnL."
      },
      {
        "q": "Can mark price be manipulated?",
        "a": "It is designed to resist manipulation by using the index and fair price components."
      },
      {
        "q": "Why do mark and last price differ?",
        "a": "The last trade can be a single wick while mark price is derived from a broader fair value."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      },
      {
        "h": "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        "t": "What is the difference between coin-margined (inverse) and USDT-margined futures?",
        "d": "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined…"
      }
    ]
  },
  {
    "slug": "crypto-perps-isolated-vs-cross-liquidation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How do isolated and cross margin change the liquidation price?",
    "shortQ": "In isolated margin only the margin assigned to that position backs it, so the liquidation price is close to the position's own entry and margin, and other collateral is safe. In cross margin the whole account balance backs every position, which lowers the liquidation price but means a single losing position can threaten the entire account.",
    "title": "Isolated vs Cross Margin Liquidation | AutoCat",
    "desc": "In isolated margin only the margin assigned to that position backs it, so the liquidation price is close to the position's own entry and margin, and other collateral is safe.",
    "keywords": "crypto perps isolated vs cross, defi · perps & derivatives, how do isolated and cross margin change the liquidation price",
    "lede": "Isolated margin ring-fences risk per position, and cross margin pools collateral to support all positions at once.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In isolated margin only the margin assigned to that position backs it, so the liquidation price is close to the position's own entry and margin, and other collateral is safe."
      },
      {
        "b": "Most common cause.",
        "t": "The user used cross margin and one large losing position put the whole account at risk."
      },
      {
        "b": "The fix.",
        "t": "Use isolated margin for a single high-risk position."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Isolated margin ring-fences risk per position, and cross margin pools collateral to support all positions at once."
        ],
        "code": {
          "lines": [
            "isolated liquidation ~ entry x (1 - 1/leverage + mm)",
            "cross: margin = account equity across all positions",
            "// isolated limits loss to that position's margin"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user used cross margin and one large losing position put the whole account at risk.",
          "An isolated position was liquidated even though the account had other funds.",
          "The liquidation price differed from the calculator because the margin mode was different."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use isolated margin for a single high-risk position.",
          "Use cross margin only when you understand the account-wide risk.",
          "Check the position's margin mode before trusting a liquidation price estimate."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do isolated and cross margin change the liquidation price?",
        "a": "In isolated margin only the margin assigned to that position backs it, so the liquidation price is close to the position's own entry and margin, and other collateral is safe. In cross margin the whole account balance backs every position, which lowers the liquidation price but means a single losing position can threaten the entire account."
      },
      {
        "q": "Can I switch margin mode while a position is open?",
        "a": "Usually only when there is no open position in that market, because the margin mode applies to the whole position."
      },
      {
        "q": "Does isolated margin protect the account?",
        "a": "Yes, the loss is limited to the margin allocated to the isolated position."
      },
      {
        "q": "Is cross margin more efficient?",
        "a": "It uses capital more efficiently and lowers liquidation prices, at the cost of account risk."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-futures-okx-contract-face-value-pnl.html",
        "t": "How do OKX futures contract size and face value affect my order and PnL?",
        "d": "On OKX every futures or swap order is placed in contracts, not coins: each contract has a face value (for example 0.01 BTC for…"
      },
      {
        "h": "/qa/crypto-futures-last-price-protection-trigger.html",
        "t": "Why didn't my Binance futures stop order trigger when the price touched it?",
        "d": "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by…"
      }
    ]
  },
  {
    "slug": "crypto-perps-maintenance-margin-ratio",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What is the maintenance margin ratio on a perpetual position?",
    "shortQ": "The maintenance margin is the minimum fraction of a position's value that must remain as equity to keep it open, and when equity falls below it the position is liquidated. Higher leverage brackets have higher maintenance margin requirements, which is why the venue uses tiered margin tables.",
    "title": "Maintenance Margin Ratio Explained | AutoCat",
    "desc": "The maintenance margin is the minimum fraction of a position's value that must remain as equity to keep it open, and when equity falls below it the position is liquidated.",
    "keywords": "crypto perps maintenance margin ratio, defi · perps & derivatives, what is the maintenance margin ratio on a perpetual position",
    "lede": "Maintenance margin is the liquidation threshold, and it rises with position size in a tiered margin system.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The maintenance margin is the minimum fraction of a position's value that must remain as equity to keep it open, and when equity falls below it the position is liquidated."
      },
      {
        "b": "Why it happens.",
        "t": "The position was liquidated earlier than the user expected because the margin tier raised the mmr."
      },
      {
        "b": "What to do.",
        "t": "Read the venue's margin tier table for your position size."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Maintenance margin is the liquidation threshold, and it rises with position size in a tiered margin system."
        ],
        "code": {
          "lines": [
            "maintenanceMargin = positionNotional x mmr",
            "liquidation when equity < maintenanceMargin",
            "// bigger position -> higher tier -> higher mmr"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The position was liquidated earlier than the user expected because the margin tier raised the mmr.",
          "The user compared mmr across venues and they differed by bracket.",
          "The tier table was applied to the whole position size and not just the top bracket."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the venue's margin tier table for your position size.",
          "Leave extra equity above the maintenance margin to absorb volatility.",
          "Remember the liquidation price moves when the margin tier changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the maintenance margin ratio on a perpetual position?",
        "a": "The maintenance margin is the minimum fraction of a position's value that must remain as equity to keep it open, and when equity falls below it the position is liquidated. Higher leverage brackets have higher maintenance margin requirements, which is why the venue uses tiered margin tables."
      },
      {
        "q": "Is maintenance margin the same as initial margin?",
        "a": "No, initial margin is the amount required to open, maintenance margin is the threshold for liquidation."
      },
      {
        "q": "Does a higher tier raise the mmr?",
        "a": "Yes, larger positions usually fall into tiers with higher maintenance margin ratios."
      },
      {
        "q": "How are tiers applied?",
        "a": "Usually on a step basis where each tranche of the position size has its own rate."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      },
      {
        "h": "/qa/crypto-dydx-v4-short-term-vs-long-term-order.html",
        "t": "What is the difference between short-term and long-term orders on dYdX v4?",
        "d": "dYdX v4 has three order flags: short-term orders live in the proposer's in-memory order book and are not committed to chain state, giving…"
      }
    ]
  },
  {
    "slug": "crypto-perps-leverage-initial-margin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How does leverage relate to initial margin on a perp?",
    "shortQ": "Initial margin is the position notional divided by leverage, so a 10x position needs 10 percent of its notional as margin and a 50x position needs 2 percent. The leverage multiplies both gains and losses on the margin, which is why the liquidation price moves closer to the entry price as leverage rises.",
    "title": "Leverage and Initial Margin Relationship | AutoCat",
    "desc": "Initial margin is the position notional divided by leverage, so a 10x position needs 10 percent of its notional as margin and a 50x position needs 2 percent.",
    "keywords": "crypto perps leverage initial margin, defi · perps & derivatives, how does leverage relate to initial margin on a perp",
    "lede": "Leverage sets the initial margin fraction, and the closer liquidation distance is the direct consequence of using more of it.",
    "short": [
      {
        "b": "In short.",
        "t": "Initial margin is the position notional divided by leverage, so a 10x position needs 10 percent of its notional as margin and a 50x position needs 2 percent."
      },
      {
        "b": "Usual trigger.",
        "t": "The user set 50x and a 2 percent adverse move liquidated most of the margin."
      },
      {
        "b": "How to resolve it.",
        "t": "Calculate initial margin as notional divided by leverage and add fees and funding."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Leverage sets the initial margin fraction, and the closer liquidation distance is the direct consequence of using more of it."
        ],
        "code": {
          "lines": [
            "initialMargin = notional / leverage",
            "10x -> 10% margin; 50x -> 2% margin",
            "ROE = priceChange% x leverage"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user set 50x and a 2 percent adverse move liquidated most of the margin.",
          "The leverage was changed after the position opened and the margin requirement was different from the estimate.",
          "Fees and funding were not included in the margin and the position was smaller than planned."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Calculate initial margin as notional divided by leverage and add fees and funding.",
          "Choose leverage by the adverse move you can survive, not by the maximum allowed.",
          "Keep a buffer above the initial margin so small moves do not liquidate the position."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does leverage relate to initial margin on a perp?",
        "a": "Initial margin is the position notional divided by leverage, so a 10x position needs 10 percent of its notional as margin and a 50x position needs 2 percent. The leverage multiplies both gains and losses on the margin, which is why the liquidation price moves closer to the entry price as leverage rises."
      },
      {
        "q": "Is leverage a loan?",
        "a": "It is borrowing via the margin system, so the venue liquidates if the margin falls short."
      },
      {
        "q": "Does a higher leverage change the fee?",
        "a": "Fees are on notional, so higher leverage does not change them but increases the fee relative to margin."
      },
      {
        "q": "Can I lower leverage after opening?",
        "a": "You can add margin to reduce effective leverage in most venues."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-futures-post-only-ioc-fok-gtc-orders.html",
        "t": "What do Post Only, IOC, FOK and GTC mean in futures order types?",
        "d": "GTC (good till cancelled) rests in the order book until filled or cancelled; IOC (immediate or cancel) fills whatever it can right away and…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-perps-open-interest-long-short",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How does open interest relate to long and short positions in perps?",
    "shortQ": "Every open perpetual contract has one long and one short side, so total open interest counts one side of all open contracts, usually in base units or notional, and a long/short ratio compares the accounts on each side rather than the net exposure. A rising open interest with rising price suggests new money entering on the long side, while falling open interest suggests positions being closed.",
    "title": "Perp Open Interest: Long vs Short | AutoCat",
    "desc": "Every open perpetual contract has one long and one short side, so total open interest counts one side of all open contracts, usually in base units or notional, and a long/short ratio compares the…",
    "keywords": "crypto perps open interest long, defi · perps & derivatives, how does open interest relate to long and short positions in perps",
    "lede": "Open interest is the number of open contracts on one side, and it changes only when positions open or close, not when they trade hands.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Every open perpetual contract has one long and one short side, so total open interest counts one side of all open contracts, usually in base units or notional, and a long/short ratio compares the accounts on each side rather than the net exposure."
      },
      {
        "b": "Common trigger.",
        "t": "The user expected open interest to double count longs and shorts and misread the ratio."
      },
      {
        "b": "What fixes it.",
        "t": "Read open interest changes together with price to infer whether positions are opening or closing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Open interest is the number of open contracts on one side, and it changes only when positions open or close, not when they trade hands."
        ],
        "code": {
          "lines": [
            "openInterest (notional) = sum of open contracts x mark price",
            "long/short ratio = long account size / short account size",
            "// OI up with price up -> new longs; OI down with price up -> shorts covering"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expected open interest to double count longs and shorts and misread the ratio.",
          "Open interest fell while price rose and the move was from short covering.",
          "The long/short ratio looked extreme while the account sizes on both sides were small."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read open interest changes together with price to infer whether positions are opening or closing.",
          "Treat the long/short ratio as a crowd indicator, not a prediction.",
          "Compare open interest in notional terms across venues with different contract sizes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does open interest relate to long and short positions in perps?",
        "a": "Every open perpetual contract has one long and one short side, so total open interest counts one side of all open contracts, usually in base units or notional, and a long/short ratio compares the accounts on each side rather than the net exposure. A rising open interest with rising price suggests new money entering on the long side, while falling open interest suggests positions being closed."
      },
      {
        "q": "Does open interest count both sides?",
        "a": "No, it counts one side of each contract to avoid double counting."
      },
      {
        "q": "Can a trade change open interest if both sides are new?",
        "a": "Yes, when both sides open new positions the open interest rises by the size of the new contracts."
      },
      {
        "q": "Is high open interest bullish?",
        "a": "Not by itself; it shows leverage and exposure, which can move in either direction."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      },
      {
        "h": "/qa/crypto-futures-trailing-stop-how-triggers.html",
        "t": "How does a trailing stop order work in crypto futures?",
        "d": "A trailing stop keeps a stop price a fixed distance behind the market as it moves in your favour: for a long, the stop follows the highest…"
      }
    ]
  },
  {
    "slug": "crypto-perps-basis-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What is basis in futures and perpetuals?",
    "shortQ": "Basis is the difference between the futures or perp price and the spot price, often expressed as a percentage of spot, and a positive basis (contango) means the future trades above spot while a negative basis (backwardation) means it trades below. In perps the basis is kept small by funding payments, while dated futures basis reflects the interest and convenience yield until expiry.",
    "title": "Basis in Futures and Perps Explained | AutoCat",
    "desc": "Basis is the difference between the futures or perp price and the spot price, often expressed as a percentage of spot, and a positive basis (contango) means the future trades above spot while a…",
    "keywords": "crypto perps basis meaning, defi · perps & derivatives, what is basis in futures and perpetuals",
    "lede": "Basis measures how far the derivative trades from spot, and it is the source of the carry trade in futures and funding in perps.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Basis is the difference between the futures or perp price and the spot price, often expressed as a percentage of spot, and a positive basis (contango) means the future trades above spot while a negative basis (backwardation) means it trades below."
      },
      {
        "b": "Most common cause.",
        "t": "The futures basis narrowed toward zero as expiry approached and the carry trade realized its gain."
      },
      {
        "b": "The fix.",
        "t": "Use basis to gauge whether the market is paying longs or shorts for exposure."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Basis measures how far the derivative trades from spot, and it is the source of the carry trade in futures and funding in perps."
        ],
        "code": {
          "lines": [
            "basis = futuresPrice - spotPrice",
            "basis% = basis / spotPrice",
            "// carry trade: buy spot, short future -> earn basis as it converges"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The futures basis narrowed toward zero as expiry approached and the carry trade realized its gain.",
          "The perp basis was large and funding was high because the long side was crowded.",
          "The user computed basis in dollars between contracts of different sizes."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use basis to gauge whether the market is paying longs or shorts for exposure.",
          "Watch basis convergence for dated futures carry strategies.",
          "Compare basis in percentage terms across assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is basis in futures and perpetuals?",
        "a": "Basis is the difference between the futures or perp price and the spot price, often expressed as a percentage of spot, and a positive basis (contango) means the future trades above spot while a negative basis (backwardation) means it trades below. In perps the basis is kept small by funding payments, while dated futures basis reflects the interest and convenience yield until expiry."
      },
      {
        "q": "Does basis go to zero at expiry?",
        "a": "A dated future's basis converges to zero at expiry as the future equals spot."
      },
      {
        "q": "How is perp basis linked to funding?",
        "a": "Funding pushes the perp price toward spot, so the basis drives the funding rate."
      },
      {
        "q": "Can basis be negative?",
        "a": "Yes, backwardation occurs when futures trade below spot, often in tight or stressed markets."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-options-moneyness-itm-atm-otm.html",
        "t": "What do in-the-money, at-the-money and out-of-the-money mean for options?",
        "d": "Moneyness compares the underlying price (S) to the strike (K): for a call, ITM if S > K, ATM if S ≈ K, OTM if S < K; for a put, the…"
      },
      {
        "h": "/qa/crypto-options-implied-volatility-calculation.html",
        "t": "How is implied volatility calculated from an option price?",
        "d": "Implied volatility (IV) is the volatility input that makes the Black-Scholes price equal to the option's market price. It is found…"
      }
    ]
  },
  {
    "slug": "crypto-perps-liquidation-cascade",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How do liquidation cascades happen in perpetual markets?",
    "shortQ": "When a sharp price move forces liquidations, the liquidation engine closes positions with market orders, which pushes the price further in the same direction and triggers more liquidations in a feedback loop. Cascades are worse when leverage and open interest are high and the order book is thin, which is why traders watch funding and liquidation levels as volatility indicators.",
    "title": "Liquidation Cascades in Perps | AutoCat",
    "desc": "When a sharp price move forces liquidations, the liquidation engine closes positions with market orders, which pushes the price further in the same direction and triggers more liquidations in a…",
    "keywords": "crypto perps liquidation cascade, defi · perps & derivatives, how do liquidation cascades happen in perpetual markets",
    "lede": "Forced selling begets forced selling: liquidations move the price, and the move liquidates more positions.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When a sharp price move forces liquidations, the liquidation engine closes positions with market orders, which pushes the price further in the same direction and triggers more liquidations in a feedback loop."
      },
      {
        "b": "Why it happens.",
        "t": "A 5 percent drop turned into 15 percent when long liquidations snowballed."
      },
      {
        "b": "What to do.",
        "t": "Use lower leverage and keep margin buffers to survive cascades."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Forced selling begets forced selling: liquidations move the price, and the move liquidates more positions."
        ],
        "code": {
          "lines": [
            "price drop -> long liquidations -> market sells -> price drops more",
            "cascade until leverage is cleared or buyers step in",
            "// watch: OI, funding, liquidation heatmaps"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 5 percent drop turned into 15 percent when long liquidations snowballed.",
          "The user had a 25x long and was liquidated in the middle of the cascade.",
          "The insurance fund took over the liquidation and the user's margin was gone."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use lower leverage and keep margin buffers to survive cascades.",
          "Monitor open interest and funding for crowded positioning.",
          "Avoid placing stop-losses exactly at obvious liquidation levels."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do liquidation cascades happen in perpetual markets?",
        "a": "When a sharp price move forces liquidations, the liquidation engine closes positions with market orders, which pushes the price further in the same direction and triggers more liquidations in a feedback loop. Cascades are worse when leverage and open interest are high and the order book is thin, which is why traders watch funding and liquidation levels as volatility indicators."
      },
      {
        "q": "Can I lose more than my margin?",
        "a": "In isolated margin your loss is capped at that position's margin; cross margin exposes the whole account."
      },
      {
        "q": "Does a cascade always bounce?",
        "a": "No, cascades can continue until leveraged positions are cleared."
      },
      {
        "q": "What happens after a cascade?",
        "a": "Open interest and leverage drop and funding usually normalizes."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-dydx-v4-withdraw-ibc-noble-usdc.html",
        "t": "How do I withdraw USDC from dYdX v4 to another chain?",
        "d": "USDC on dYdX Chain is an IBC token issued by Noble: to withdraw, you send a withdraw action to an address on Noble (or another…"
      },
      {
        "h": "/qa/crypto-options-gamma-convexity-delta-change.html",
        "t": "What is gamma in options and why does it spike near expiry?",
        "d": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves. Long options have positive gamma (delta moves in…"
      }
    ]
  },
  {
    "slug": "crypto-perps-insurance-fund-role",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What does a perp exchange's insurance fund cover?",
    "shortQ": "An insurance fund absorbs losses when a liquidated position's remaining value after liquidation cannot cover the deficit, for example after a price gap through the bankruptcy price, so the venue's counterparties do not take the hit. It is funded by liquidation fees and other sources, and in extreme cases venues use auto-deleveraging before the fund is exhausted.",
    "title": "Exchange Insurance Fund: What It Covers | AutoCat",
    "desc": "An insurance fund absorbs losses when a liquidated position's remaining value after liquidation cannot cover the deficit, for example after a price gap through the bankruptcy price, so the venue's…",
    "keywords": "crypto perps insurance fund role, defi · perps & derivatives, what does a perp exchange's insurance fund cover",
    "lede": "The insurance fund is the venue's buffer against liquidation shortfalls, funded by fees and used before ADL.",
    "short": [
      {
        "b": "In short.",
        "t": "An insurance fund absorbs losses when a liquidated position's remaining value after liquidation cannot cover the deficit, for example after a price gap through the bankruptcy price, so the venue's counterparties do not take the hit."
      },
      {
        "b": "Usual trigger.",
        "t": "A gap move left a liquidation deficit and the insurance fund absorbed the loss."
      },
      {
        "b": "How to resolve it.",
        "t": "Watch the insurance fund balance as a stress indicator in volatile markets."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The insurance fund is the venue's buffer against liquidation shortfalls, funded by fees and used before ADL."
        ],
        "code": {
          "lines": [
            "liquidation: close position -> if loss > margin -> deficit",
            "deficit covered by insurance fund",
            "// extreme: ADL closes profitable positions to cover"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A gap move left a liquidation deficit and the insurance fund absorbed the loss.",
          "The fund's balance fell after a cascade and traders watched it as a risk measure.",
          "The venue used ADL on profitable positions when the fund could not cover the deficit."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Watch the insurance fund balance as a stress indicator in volatile markets.",
          "Use isolated margin and moderate leverage to reduce the chance of being ADLed.",
          "Understand that ADL can reduce your profitable positions in extreme events."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a perp exchange's insurance fund cover?",
        "a": "An insurance fund absorbs losses when a liquidated position's remaining value after liquidation cannot cover the deficit, for example after a price gap through the bankruptcy price, so the venue's counterparties do not take the hit. It is funded by liquidation fees and other sources, and in extreme cases venues use auto-deleveraging before the fund is exhausted."
      },
      {
        "q": "Is the insurance fund my money?",
        "a": "No, it belongs to the venue and is funded by fees to cover liquidation shortfalls."
      },
      {
        "q": "When is ADL used?",
        "a": "When the insurance fund cannot cover the deficit from a liquidation."
      },
      {
        "q": "Does the fund pay me if I am hacked?",
        "a": "No, the fund covers liquidation shortfalls, not losses from an exchange hack."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-dydx-v4-indexer-websocket-subaccounts.html",
        "t": "How do I get real-time fills and positions from the dYdX v4 WebSocket?",
        "d": "Subscribe on the dYdX indexer WebSocket with channel 'v4_subaccounts' and id '<address>/<subaccountNumber>' to get snapshots of the…"
      },
      {
        "h": "/qa/crypto-hyperliquid-funding-rate-hourly-formula.html",
        "t": "How is the hourly funding rate calculated on Hyperliquid?",
        "d": "Hyperliquid charges funding every hour: the funding rate is based on the premium between the mark price and the oracle (index) price:…"
      }
    ]
  },
  {
    "slug": "crypto-perps-funding-rate-cap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "Why is the funding rate capped on most perp venues?",
    "shortQ": "Venues cap the funding rate per interval, often at 0.75 percent to 2 percent per eight hours for major pairs, to prevent runaway payments that could bankrupt a side or create extreme incentives for manipulation. The cap means a very crowded market keeps paying the maximum rate until the price gap closes, which in strong trends can last for many intervals.",
    "title": "Why Funding Rates Are Capped | AutoCat",
    "desc": "Venues cap the funding rate per interval, often at 0.75 percent to 2 percent per eight hours for major pairs, to prevent runaway payments that could bankrupt a side or create extreme incentives for…",
    "keywords": "crypto perps funding rate cap, defi · perps & derivatives, why is the funding rate capped on most perp venues",
    "lede": "The cap bounds how much a crowded side can be charged per interval, protecting the venue and users from extreme transfers.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Venues cap the funding rate per interval, often at 0.75 percent to 2 percent per eight hours for major pairs, to prevent runaway payments that could bankrupt a side or create extreme incentives for manipulation."
      },
      {
        "b": "Common trigger.",
        "t": "Funding was capped for a week during a strong trend and the longs paid the maximum each interval."
      },
      {
        "b": "What fixes it.",
        "t": "Annualize the capped rate to see the true cost of holding the crowded side."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The cap bounds how much a crowded side can be charged per interval, protecting the venue and users from extreme transfers."
        ],
        "code": {
          "lines": [
            "// funding cap example",
            "|fundingRate| <= 0.75% per 8h (varies by venue and pair)",
            "// annualized max ~ 0.75% x 3 x 365 ~ 820%"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funding was capped for a week during a strong trend and the longs paid the maximum each interval.",
          "The user thought the cap limited total cost and did not annualize it.",
          "The venue's cap was lower and the basis took longer to close."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Annualize the capped rate to see the true cost of holding the crowded side.",
          "Expect the basis to persist when the rate is pinned at the cap.",
          "Compare caps between venues when choosing where to hold a position."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is the funding rate capped on most perp venues?",
        "a": "Venues cap the funding rate per interval, often at 0.75 percent to 2 percent per eight hours for major pairs, to prevent runaway payments that could bankrupt a side or create extreme incentives for manipulation. The cap means a very crowded market keeps paying the maximum rate until the price gap closes, which in strong trends can last for many intervals."
      },
      {
        "q": "Is the cap the same for all pairs?",
        "a": "No, major pairs often have lower caps than small altcoin pairs with higher volatility."
      },
      {
        "q": "Does the cap stop manipulation?",
        "a": "It limits the payout size but does not remove incentives entirely."
      },
      {
        "q": "Can the cap change?",
        "a": "Venues adjust their caps over time and in response to market conditions."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-hyperliquid-usdc-deposit-withdraw-arbitrum.html",
        "t": "How do I deposit USDC to and withdraw from Hyperliquid?",
        "d": "Hyperliquid's perp account uses USDC: deposits are made by sending USDC on Arbitrum to the Hyperliquid bridge contract (via the official…"
      }
    ]
  },
  {
    "slug": "crypto-perps-prediction-market-settlement",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How do prediction market outcome tokens settle?",
    "shortQ": "In a prediction market each outcome is a token, and a pair of outcome tokens (YES and NO) redeems for one unit of collateral after the event resolves, so the winning token redeems for one and the losing one for zero. Prices between zero and one reflect the market's probability, and the oracle or resolution team determines the outcome.",
    "title": "Prediction Market Settlement: Outcome Tokens | AutoCat",
    "desc": "In a prediction market each outcome is a token, and a pair of outcome tokens (YES and NO) redeems for one unit of collateral after the event resolves, so the winning token redeems for one and the…",
    "keywords": "crypto perps prediction market settlement, defi · perps & derivatives, how do prediction market outcome tokens settle",
    "lede": "The market mints YES and NO tokens that together equal one collateral unit, and settlement pays the winner and burns the loser.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a prediction market each outcome is a token, and a pair of outcome tokens (YES and NO) redeems for one unit of collateral after the event resolves, so the winning token redeems for one and the losing one for zero."
      },
      {
        "b": "Most common cause.",
        "t": "The market resolved after a disputed outcome and the user's token lost."
      },
      {
        "b": "The fix.",
        "t": "Read the market's resolution source and rules before trading."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The market mints YES and NO tokens that together equal one collateral unit, and settlement pays the winner and burns the loser."
        ],
        "code": {
          "lines": [
            "split 1 USDC -> 1 YES + 1 NO",
            "after resolution: winning token -> 1 USDC, losing -> 0",
            "// price of YES ~ probability of the event"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The market resolved after a disputed outcome and the user's token lost.",
          "The user bought YES at 0.6 and the event did not happen, so the token went to zero.",
          "The resolution used an oracle that was down and settlement was delayed."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the market's resolution source and rules before trading.",
          "Remember a YES token can be worth between zero and one, so gains and losses are bounded.",
          "Hold both sides only to redeem the collateral after settlement."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do prediction market outcome tokens settle?",
        "a": "In a prediction market each outcome is a token, and a pair of outcome tokens (YES and NO) redeems for one unit of collateral after the event resolves, so the winning token redeems for one and the losing one for zero. Prices between zero and one reflect the market's probability, and the oracle or resolution team determines the outcome."
      },
      {
        "q": "Can I redeem before resolution?",
        "a": "Typically no, unless you sell the token on the market to someone else."
      },
      {
        "q": "Who decides the outcome?",
        "a": "The outcome is set by the resolution source or oracle named in the market rules."
      },
      {
        "q": "Is a 0.6 YES price a 60 percent chance?",
        "a": "It is roughly the market-implied probability before fees and risk premium."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      },
      {
        "h": "/qa/crypto-gmx-v2-funding-fee-borrowing-fee.html",
        "t": "What are borrowing fees and funding fees on GMX v2?",
        "d": "GMX v2 positions pay two periodic fees: a borrowing fee (charged hourly as a percentage of the position size, based on the utilization of…"
      }
    ]
  },
  {
    "slug": "crypto-perps-prediction-market-dispute",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What happens when a prediction market outcome is disputed?",
    "shortQ": "When someone challenges the proposed resolution, the market enters a dispute period where bond holders or a decentralized oracle vote on the true outcome, and the final answer distributes the collateral. A wrong or disputed resolution can be overruled by the dispute layer, and the challenger or the original proposer can lose a bond depending on the outcome.",
    "title": "Prediction Market Disputes: Resolution | AutoCat",
    "desc": "When someone challenges the proposed resolution, the market enters a dispute period where bond holders or a decentralized oracle vote on the true outcome, and the final answer distributes the…",
    "keywords": "crypto perps prediction market dispute, defi · perps & derivatives, what happens when a prediction market outcome is disputed",
    "lede": "Disputes escalate the resolution question to a voting or oracle layer that decides the outcome and settles the bonds.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When someone challenges the proposed resolution, the market enters a dispute period where bond holders or a decentralized oracle vote on the true outcome, and the final answer distributes the collateral."
      },
      {
        "b": "Why it happens.",
        "t": "The market's proposed outcome was disputed and settlement waited for the vote."
      },
      {
        "b": "What to do.",
        "t": "Check the market's resolution rules and dispute mechanism before trading close to resolution."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Disputes escalate the resolution question to a voting or oracle layer that decides the outcome and settles the bonds."
        ],
        "code": {
          "lines": [
            "propose outcome -> dispute window opens",
            "dispute: bond posted -> vote / escalation game",
            "final outcome -> redeem winners, bonds settled"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The market's proposed outcome was disputed and settlement waited for the vote.",
          "The dispute bond was lost because the proposal was upheld.",
          "The resolution rules were ambiguous and the dispute went to a higher arbitration layer."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the market's resolution rules and dispute mechanism before trading close to resolution.",
          "Expect settlement to take longer when a dispute occurs.",
          "Read how bonds are staked and who can dispute."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when a prediction market outcome is disputed?",
        "a": "When someone challenges the proposed resolution, the market enters a dispute period where bond holders or a decentralized oracle vote on the true outcome, and the final answer distributes the collateral. A wrong or disputed resolution can be overruled by the dispute layer, and the challenger or the original proposer can lose a bond depending on the outcome."
      },
      {
        "q": "Can the outcome change after resolution?",
        "a": "A disputed resolution can be overturned by the dispute layer."
      },
      {
        "q": "Who pays the dispute cost?",
        "a": "The disputer or proposer can lose a bond depending on the final decision."
      },
      {
        "q": "Are disputes common?",
        "a": "Most markets resolve cleanly; disputes happen when rules are unclear or facts contested."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-dydx-v4-validator-staking-dydx.html",
        "t": "How do I stake DYDX on dYdX Chain and what rewards do I get?",
        "d": "DYDX on dYdX Chain is a Cosmos staking token: holders can delegate to validators, who secure the chain, and earn staking rewards (inflation…"
      },
      {
        "h": "/qa/crypto-options-gamma-convexity-delta-change.html",
        "t": "What is gamma in options and why does it spike near expiry?",
        "d": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves. Long options have positive gamma (delta moves in…"
      }
    ]
  },
  {
    "slug": "crypto-perps-options-delta-gamma",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What do delta and gamma mean for crypto options?",
    "shortQ": "Delta is how much the option price changes for a one-unit move in the underlying, and it also approximates the probability of finishing in the money, while gamma is how much delta changes as the underlying moves, which measures how convex the payoff is near the strike. Option sellers are short gamma and need to hedge more as the price moves, which is why dealer positioning can amplify moves around large strike levels.",
    "title": "Options Greeks: Delta and Gamma | AutoCat",
    "desc": "Delta is how much the option price changes for a one-unit move in the underlying, and it also approximates the probability of finishing in the money, while gamma is how much delta changes as the…",
    "keywords": "crypto perps options delta gamma, defi · perps & derivatives, what do delta and gamma mean for crypto options",
    "lede": "Delta measures price sensitivity and gamma measures how fast that sensitivity changes, together deciding how options respond to moves.",
    "short": [
      {
        "b": "In short.",
        "t": "Delta is how much the option price changes for a one-unit move in the underlying, and it also approximates the probability of finishing in the money, while gamma is how much delta changes as the underlying moves, which measures how convex the payoff is near the strike."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sold options for premium and did not understand the negative gamma risk near the strike."
      },
      {
        "b": "How to resolve it.",
        "t": "Use delta to size a hedge and gamma to see how much the hedge will need to change."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Delta measures price sensitivity and gamma measures how fast that sensitivity changes, together deciding how options respond to moves."
        ],
        "code": {
          "lines": [
            "delta = dOptionPrice / dUnderlying",
            "gamma = dDelta / dUnderlying",
            "// long options: positive gamma; short options: negative gamma"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sold options for premium and did not understand the negative gamma risk near the strike.",
          "Delta hedging left a large gamma exposure that grew as expiry approached.",
          "The option's delta moved much faster than expected because the position was near expiration."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use delta to size a hedge and gamma to see how much the hedge will need to change.",
          "Remember gamma risk rises sharply close to expiry for at-the-money options.",
          "Hedge dynamically or reduce size near large strike clusters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do delta and gamma mean for crypto options?",
        "a": "Delta is how much the option price changes for a one-unit move in the underlying, and it also approximates the probability of finishing in the money, while gamma is how much delta changes as the underlying moves, which measures how convex the payoff is near the strike. Option sellers are short gamma and need to hedge more as the price moves, which is why dealer positioning can amplify moves around large strike levels."
      },
      {
        "q": "Is delta the same as probability?",
        "a": "It approximates the risk-neutral probability of finishing in the money, not a guaranteed chance."
      },
      {
        "q": "Why does gamma matter at expiry?",
        "a": "At-the-money options have their largest gamma change in the final days."
      },
      {
        "q": "Are Greeks the same across venues?",
        "a": "They depend on the pricing model and implied volatility inputs used."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-futures-coin-margined-inverse-vs-usdt.html",
        "t": "What is the difference between coin-margined (inverse) and USDT-margined futures?",
        "d": "A USDT-margined (linear) futures contract is priced and settled in the stablecoin, so PnL is linear in the price move. A coin-margined…"
      },
      {
        "h": "/qa/crypto-gmx-v2-chainlink-data-streams-gasless.html",
        "t": "How does GMX v2 use Chainlink Data Streams for prices?",
        "d": "GMX v2 uses Chainlink Data Streams (a pull-based oracle): the price is not stored continuously on-chain but fetched by the keeper at…"
      }
    ]
  },
  {
    "slug": "crypto-perps-options-implied-volatility",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What is implied volatility and where does it come from in crypto options?",
    "shortQ": "Implied volatility is the volatility number that makes an option's pricing model match its market price, so it reflects the market's expectation of future price swings rather than past ones. Crypto options markets often show a volatility smile or skew across strikes and expiries, and events like halvings or big unlock dates lift implied volatility in the affected maturities.",
    "title": "Implied Volatility in Crypto Options | AutoCat",
    "desc": "Implied volatility is the volatility number that makes an option's pricing model match its market price, so it reflects the market's expectation of future price swings rather than past ones.",
    "keywords": "crypto perps options implied volatility, defi · perps & derivatives, what is implied volatility and where does it come from in crypto options",
    "lede": "Implied volatility is backed out of traded option prices and expresses how much movement the market expects.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Implied volatility is the volatility number that makes an option's pricing model match its market price, so it reflects the market's expectation of future price swings rather than past ones."
      },
      {
        "b": "Common trigger.",
        "t": "The option's price rose even though the underlying was flat, because implied volatility rose before an event."
      },
      {
        "b": "What fixes it.",
        "t": "Compare implied volatility with realized volatility to judge whether options look expensive."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Implied volatility is backed out of traded option prices and expresses how much movement the market expects."
        ],
        "code": {
          "lines": [
            "option price -> Black-Scholes or similar -> solve for sigma",
            "// IV smile: different IV per strike; term structure: per expiry",
            "// higher IV -> more expensive options"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The option's price rose even though the underlying was flat, because implied volatility rose before an event.",
          "The user compared implied volatility with realized volatility and found a premium.",
          "The skew made puts much more expensive than calls at the same distance."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare implied volatility with realized volatility to judge whether options look expensive.",
          "Check the term structure and skew before buying an option at an event.",
          "Use implied volatility rather than price to compare options across strikes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is implied volatility and where does it come from in crypto options?",
        "a": "Implied volatility is the volatility number that makes an option's pricing model match its market price, so it reflects the market's expectation of future price swings rather than past ones. Crypto options markets often show a volatility smile or skew across strikes and expiries, and events like halvings or big unlock dates lift implied volatility in the affected maturities."
      },
      {
        "q": "Is implied volatility a forecast?",
        "a": "It is the market's priced-in expectation, not a guaranteed forecast."
      },
      {
        "q": "Why is put IV higher than call IV?",
        "a": "Downside protection demand creates a skew that makes puts more expensive."
      },
      {
        "q": "What is a vol crush?",
        "a": "A sharp fall in implied volatility after an event, which hits long option positions."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-futures-last-price-protection-trigger.html",
        "t": "Why didn't my Binance futures stop order trigger when the price touched it?",
        "d": "On Binance USDⓈ-M futures the trigger price can be either the mark price or the last price; stop-market orders trigger on mark price by…"
      },
      {
        "h": "/qa/crypto-hyperliquid-hlp-vault-lockup-withdraw.html",
        "t": "How does the HLP vault work and what is its lockup period?",
        "d": "HLP is Hyperliquid's protocol vault: users deposit USDC and the vault acts as a market maker and liquidator on Hyperliquid, earning fees…"
      }
    ]
  },
  {
    "slug": "crypto-perps-options-theta-decay",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "Why do options lose value as time passes?",
    "shortQ": "An option's time value shrinks as expiry approaches because there is less time for the underlying to move into the money, which is theta. The decay accelerates in the last weeks for at-the-money options, so a buyer needs the price to move enough to overcome theta, while an option seller earns that decay over time in exchange for gamma risk.",
    "title": "Options Theta: Time Decay Explained | AutoCat",
    "desc": "An option's time value shrinks as expiry approaches because there is less time for the underlying to move into the money, which is theta.",
    "keywords": "crypto perps options theta decay, defi · perps & derivatives, why do options lose value as time passes",
    "lede": "Theta is the daily loss of time value in an option, and it grows faster as expiry gets closer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An option's time value shrinks as expiry approaches because there is less time for the underlying to move into the money, which is theta."
      },
      {
        "b": "Most common cause.",
        "t": "The user bought an option and the underlying was flat while the option lost value each day."
      },
      {
        "b": "The fix.",
        "t": "Account for theta when holding a long option, especially in the final week."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Theta is the daily loss of time value in an option, and it grows faster as expiry gets closer."
        ],
        "code": {
          "lines": [
            "theta = option value lost per day",
            "// accelerates near expiry for ATM options",
            "long option: pays theta; short option: earns theta"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user bought an option and the underlying was flat while the option lost value each day.",
          "A weekly option decayed faster than a monthly option at the same strike.",
          "The seller's position lost on a big move despite earning theta before that."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Account for theta when holding a long option, especially in the final week.",
          "Sell options only if you can manage the gamma risk of a big move.",
          "Compare the expected move with the option's cost and theta."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do options lose value as time passes?",
        "a": "An option's time value shrinks as expiry approaches because there is less time for the underlying to move into the money, which is theta. The decay accelerates in the last weeks for at-the-money options, so a buyer needs the price to move enough to overcome theta, while an option seller earns that decay over time in exchange for gamma risk."
      },
      {
        "q": "Do options always lose value?",
        "a": "Long options lose time value as time passes, but the price can still rise if the underlying moves enough."
      },
      {
        "q": "Is theta larger for farther expiries?",
        "a": "Total time value is larger for longer expiries, but daily decay accelerates near expiry."
      },
      {
        "q": "What is an option seller's risk?",
        "a": "Negative gamma: a large move can cost far more than the premium collected."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-hyperliquid-testnet-faucet.html",
        "t": "How do I get testnet USDC on Hyperliquid testnet?",
        "d": "Hyperliquid testnet is a separate environment (testnet API/UI) with its own USDC that has no value. You can get testnet USDC from the…"
      },
      {
        "h": "/qa/crypto-hyperliquid-tpsl-trigger-orders.html",
        "t": "How do take-profit and stop-loss trigger orders work on Hyperliquid?",
        "d": "A TP/SL order on Hyperliquid is a trigger order: it sits off the book until the mark price crosses triggerPx, then it is submitted as a…"
      }
    ]
  },
  {
    "slug": "crypto-perps-options-american-european",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "Are crypto options American or European style?",
    "shortQ": "Most major crypto options venues like Deribit list European-style options, which can only be exercised at expiry, while some token option protocols or OTC products offer American style. European options simplify settlement and pricing, and the difference matters because an American option can be exercised early to capture dividends or avoid decay.",
    "title": "Crypto Options: American vs European Style | AutoCat",
    "desc": "Most major crypto options venues like Deribit list European-style options, which can only be exercised at expiry, while some token option protocols or OTC products offer American style.",
    "keywords": "crypto perps options american european, defi · perps & derivatives, are crypto options american or european style",
    "lede": "European options settle only at expiry and most crypto exchange options use that style, unlike American equity options that allow early exercise.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Most major crypto options venues like Deribit list European-style options, which can only be exercised at expiry, while some token option protocols or OTC products offer American style."
      },
      {
        "b": "Why it happens.",
        "t": "The user tried to exercise a Deribit option before expiry and could only sell it back."
      },
      {
        "b": "What to do.",
        "t": "Check the venue's option style before planning an early exercise."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "European options settle only at expiry and most crypto exchange options use that style, unlike American equity options that allow early exercise."
        ],
        "code": {
          "lines": [
            "European: exercise at expiry only (most crypto exchange options)",
            "American: exercise any time before expiry",
            "// check the venue's option specs before trading"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to exercise a Deribit option before expiry and could only sell it back.",
          "An American-style option was compared with a European one using the same price.",
          "The option's early exercise feature was not priced in the comparison."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the venue's option style before planning an early exercise.",
          "To exit a European option before expiry, close it on the market instead.",
          "Compare options of different styles with their exercise features in mind."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are crypto options American or European style?",
        "a": "Most major crypto options venues like Deribit list European-style options, which can only be exercised at expiry, while some token option protocols or OTC products offer American style. European options simplify settlement and pricing, and the difference matters because an American option can be exercised early to capture dividends or avoid decay."
      },
      {
        "q": "Can I sell a European option before expiry?",
        "a": "Yes, you can close the position on the exchange's order book before expiry."
      },
      {
        "q": "Which is cheaper?",
        "a": "European options are usually simpler and cheaper to price and settle."
      },
      {
        "q": "Do American options exist in crypto?",
        "a": "Some protocols and OTC products offer them, but exchange-listed crypto options are usually European."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-gmx-v2-position-router-collateral.html",
        "t": "How do I manage collateral and leverage on a GMX v2 position?",
        "d": "A GMX v2 position has collateral (one of the pool's tokens, e.g. USDC or ETH) and a size (notional). You can add collateral or remove…"
      },
      {
        "h": "/qa/crypto-futures-hyperliquid-hlp-vault-how-it-works.html",
        "t": "What is the Hyperliquid HLP vault, and how does it earn or lose money?",
        "d": "HLP (Hyperliquidity Provider) is Hyperliquid's community-owned protocol vault: depositors supply USDC and the vault runs market-making…"
      }
    ]
  },
  {
    "slug": "crypto-perps-options-settlement-deribit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How are crypto options settled at expiration?",
    "shortQ": "Exchange-listed crypto options usually settle in the underlying's currency, such as BTC or USDC, based on the delivery price, which is often an index price averaged over a short window around expiry. In-the-money options are exercised automatically for most venues and the payoff is credited to your account, while out-of-the-money options expire worthless.",
    "title": "Crypto Options Settlement at Expiry | AutoCat",
    "desc": "Exchange-listed crypto options usually settle in the underlying's currency, such as BTC or USDC, based on the delivery price, which is often an index price averaged over a short window around expiry.",
    "keywords": "crypto perps options settlement deribit, defi · perps & derivatives, how are crypto options settled at expiration",
    "lede": "Settlement compares the delivery price with the strike, and the payoff is paid in the underlying or stablecoin per the venue's rules.",
    "short": [
      {
        "b": "In short.",
        "t": "Exchange-listed crypto options usually settle in the underlying's currency, such as BTC or USDC, based on the delivery price, which is often an index price averaged over a short window around expiry."
      },
      {
        "b": "Usual trigger.",
        "t": "The option was slightly in the money using the last trade price but expired worthless at the delivery price."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the delivery price method and expiry time of the venue."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Settlement compares the delivery price with the strike, and the payoff is paid in the underlying or stablecoin per the venue's rules."
        ],
        "code": {
          "lines": [
            "delivery price = index average around expiry time",
            "call payoff = max(0, deliveryPrice - strike), put payoff = max(0, strike - deliveryPrice)",
            "// auto-exercise for ITM on major venues"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The option was slightly in the money using the last trade price but expired worthless at the delivery price.",
          "The settlement was paid in the underlying and the user had not planned for the position.",
          "The option was manually exercised too late and the venue had already settled."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the delivery price method and expiry time of the venue.",
          "Plan for settlement in the underlying or quote currency.",
          "Be aware that settlement uses the index average, not the last traded option price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are crypto options settled at expiration?",
        "a": "Exchange-listed crypto options usually settle in the underlying's currency, such as BTC or USDC, based on the delivery price, which is often an index price averaged over a short window around expiry. In-the-money options are exercised automatically for most venues and the payoff is credited to your account, while out-of-the-money options expire worthless."
      },
      {
        "q": "Is settlement automatic?",
        "a": "On major venues in-the-money options are usually exercised automatically."
      },
      {
        "q": "Which price sets the payoff?",
        "a": "The venue's delivery price, typically an index average around expiry."
      },
      {
        "q": "Can settlement create a position?",
        "a": "If settled in the underlying, you receive the asset, which is a position you now hold."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-hyperliquid-l1-action-signature-error.html",
        "t": "Why does my Hyperliquid API request fail with a signing or nonce error?",
        "d": "Hyperliquid L1 actions (orders, cancels, transfers) are sent as an action JSON plus a signature: the hash is computed from the…"
      },
      {
        "h": "/qa/crypto-options-protective-put-collar.html",
        "t": "How does a protective put or collar hedge a crypto position?",
        "d": "A protective put buys a put on your underlying to cap losses below the strike while keeping upside; it costs the premium (like insurance).…"
      }
    ]
  },
  {
    "slug": "crypto-perps-vamm-vs-orderbook",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How do vAMM perpetuals like GMX differ from order book perps?",
    "shortQ": "A virtual AMM perp prices trades along a virtual curve without real liquidity, so an LP vault acts as the counterparty to traders, while an order book perp matches buyers and sellers and prices come from real limit orders. vAMM perps have no slippage-free depth issue but shift inventory risk to LPs, whereas order book perps need market makers and have funding to keep price near spot.",
    "title": "vAMM Perps vs Order Book Perps | AutoCat",
    "desc": "A virtual AMM perp prices trades along a virtual curve without real liquidity, so an LP vault acts as the counterparty to traders, while an order book perp matches buyers and sellers and prices come…",
    "keywords": "crypto perps vamm vs orderbook, defi · perps & derivatives, how do vamm perpetuals like gmx differ from order book perps",
    "lede": "In a vAMM the pool is the counterparty and no order book exists; in order book perps, traders trade against each other's orders.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A virtual AMM perp prices trades along a virtual curve without real liquidity, so an LP vault acts as the counterparty to traders, while an order book perp matches buyers and sellers and prices come from real limit orders."
      },
      {
        "b": "Common trigger.",
        "t": "The trader's profit came directly out of the LP vault and the vault's PnL turned negative."
      },
      {
        "b": "What fixes it.",
        "t": "Understand who is the counterparty before trading a vAMM perp."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "In a vAMM the pool is the counterparty and no order book exists; in order book perps, traders trade against each other's orders."
        ],
        "table": {
          "head": [
            "Item",
            "vAMM perp",
            "Order book perp"
          ],
          "rows": [
            [
              "Counterparty",
              "LP vault",
              "Other traders"
            ],
            [
              "Price source",
              "Oracle + virtual curve",
              "Limit orders, mark/funding"
            ],
            [
              "Risk holder",
              "LPs",
              "Traders/market makers"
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
          "The trader's profit came directly out of the LP vault and the vault's PnL turned negative.",
          "The vAMM perp used an oracle price and the execution differed from an order book venue.",
          "The order book perp needed market makers and the spread widened in thin markets."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Understand who is the counterparty before trading a vAMM perp.",
          "For vAMM perps check the oracle and the LP vault's risk parameters.",
          "For order book perps watch funding and depth for liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do vAMM perpetuals like GMX differ from order book perps?",
        "a": "A virtual AMM perp prices trades along a virtual curve without real liquidity, so an LP vault acts as the counterparty to traders, while an order book perp matches buyers and sellers and prices come from real limit orders. vAMM perps have no slippage-free depth issue but shift inventory risk to LPs, whereas order book perps need market makers and have funding to keep price near spot."
      },
      {
        "q": "Do vAMM perps have slippage?",
        "a": "Price follows a virtual curve plus oracle price impact, so there is price impact but no real order book fill."
      },
      {
        "q": "Who takes the loss when traders win?",
        "a": "In a vAMM perp the LP vault is the counterparty and pays the profit."
      },
      {
        "q": "Are vAMM perps on-chain only?",
        "a": "Many are, though some centralized venues also use vault-based models."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-hyperliquid-api-agent-wallet-setup.html",
        "t": "How do I set up an API wallet (agent) for trading on Hyperliquid?",
        "d": "For bots you create a separate API wallet (agent key pair) and approve it from your main wallet via a signed approveAgent action (through…"
      },
      {
        "h": "/qa/crypto-hyperliquid-open-interest-funding-impact.html",
        "t": "How do open interest and funding interact on Hyperliquid?",
        "d": "Open interest (OI) is the total notional value of open positions (sum of long sizes = sum of short sizes in a market). On Hyperliquid, when…"
      }
    ]
  },
  {
    "slug": "crypto-perps-gmx-lp-counterparty",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "Who is the counterparty to a GMX trader and how do LPs earn?",
    "shortQ": "On GMX the GM pool of liquidity providers is the counterparty to traders: trader profits are paid from the pool and trader losses and fees go into it. LPs earn swap and leverage fees but take the other side of trader PnL, so a period of many winning traders reduces the pool's value per token and LPs can lose money in USD terms.",
    "title": "GMX: LP Counterparty and Trader PnL | AutoCat",
    "desc": "On GMX the GM pool of liquidity providers is the counterparty to traders: trader profits are paid from the pool and trader losses and fees go into it.",
    "keywords": "crypto perps gmx lp counterparty, defi · perps & derivatives, who is the counterparty to a gmx trader and how do lps earn",
    "lede": "GMX's liquidity pool takes the opposite side of every trade, earning fees but bearing the risk of trader profits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "On GMX the GM pool of liquidity providers is the counterparty to traders: trader profits are paid from the pool and trader losses and fees go into it."
      },
      {
        "b": "Most common cause.",
        "t": "Traders were profitable for a month and the LP token's value per token fell."
      },
      {
        "b": "The fix.",
        "t": "Read the pool's PnL and fee history before providing liquidity."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "GMX's liquidity pool takes the opposite side of every trade, earning fees but bearing the risk of trader profits."
        ],
        "code": {
          "lines": [
            "trader PnL -> paid from GM pool",
            "fees -> paid to GM pool LPs",
            "LP value per token changes with trader PnL and fees"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Traders were profitable for a month and the LP token's value per token fell.",
          "An LP compared the APR with the pool's fee income and ignored trader PnL.",
          "A large trader's profit reduced the pool's available liquidity sharply."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the pool's PnL and fee history before providing liquidity.",
          "Remember LP yield is fees minus trader profits.",
          "Diversify across pools and monitor the pool's trader PnL."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who is the counterparty to a GMX trader and how do LPs earn?",
        "a": "On GMX the GM pool of liquidity providers is the counterparty to traders: trader profits are paid from the pool and trader losses and fees go into it. LPs earn swap and leverage fees but take the other side of trader PnL, so a period of many winning traders reduces the pool's value per token and LPs can lose money in USD terms."
      },
      {
        "q": "Are LPs guaranteed to earn?",
        "a": "No, LPs earn fees but can lose money when traders are profitable against the pool."
      },
      {
        "q": "Does the platform take a share of fees?",
        "a": "Yes, a share of the fees goes to the protocol treasury and the rest to LPs."
      },
      {
        "q": "Is there a cap on trader profit?",
        "a": "Some pools cap open interest or have risk parameters to limit exposure."
      }
    ],
    "links": [
      {
        "h": "/glossary/stop-loss.html",
        "t": "Stop loss",
        "d": "How a stop order triggers and what it does not guarantee."
      },
      {
        "h": "/qa/crypto-options-put-call-parity-arbitrage.html",
        "t": "What is put-call parity and how does it apply to crypto options?",
        "d": "For European options on the same strike and expiry, put-call parity says: call price − put price = (forward price − strike) discounted to…"
      },
      {
        "h": "/qa/crypto-options-moneyness-itm-atm-otm.html",
        "t": "What do in-the-money, at-the-money and out-of-the-money mean for options?",
        "d": "Moneyness compares the underlying price (S) to the strike (K): for a call, ITM if S > K, ATM if S ≈ K, OTM if S < K; for a put, the…"
      }
    ]
  },
  {
    "slug": "crypto-perps-dydx-orderbook-matching",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How does dYdX v4 match orders off chain and settle on chain?",
    "shortQ": "In dYdX v4, validators run an in-memory order book that matches orders and produces a consensus block of trades, while the trades settle on chain with subaccounts and margin checks enforced by the protocol. Because the book is off chain, traders get order book speed while positions and collateral remain on chain in the user's own subaccount.",
    "title": "dYdX v4: Off-Chain Matching, On-Chain Settlement | AutoCat",
    "desc": "In dYdX v4, validators run an in-memory order book that matches orders and produces a consensus block of trades, while the trades settle on chain with subaccounts and margin checks enforced by the…",
    "keywords": "crypto perps dydx orderbook matching, defi · perps & derivatives, how does dydx v4 match orders off chain and settle on chain",
    "lede": "The matching is done by validator nodes' order book module, and settlement and risk checks happen on the chain itself.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In dYdX v4, validators run an in-memory order book that matches orders and produces a consensus block of trades, while the trades settle on chain with subaccounts and margin checks enforced by the protocol."
      },
      {
        "b": "Why it happens.",
        "t": "The user looked for an off-chain exchange account and found their funds on chain in a subaccount."
      },
      {
        "b": "What to do.",
        "t": "Check the subaccount's margin mode before trading on dYdX v4."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The matching is done by validator nodes' order book module, and settlement and risk checks happen on the chain itself."
        ],
        "code": {
          "lines": [
            "order -> validator order book module -> match",
            "consensus block -> on-chain settlement -> subaccount state",
            "// collateral in USDC subaccounts"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user looked for an off-chain exchange account and found their funds on chain in a subaccount.",
          "The subaccount's isolated margin mode meant one subaccount's loss did not touch the other.",
          "The chain halted and the order book stopped matching during the halt."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the subaccount's margin mode before trading on dYdX v4.",
          "Understand that funds remain on chain and keys control the subaccount.",
          "Watch chain status for halts that stop matching."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does dYdX v4 match orders off chain and settle on chain?",
        "a": "In dYdX v4, validators run an in-memory order book that matches orders and produces a consensus block of trades, while the trades settle on chain with subaccounts and margin checks enforced by the protocol. Because the book is off chain, traders get order book speed while positions and collateral remain on chain in the user's own subaccount."
      },
      {
        "q": "Is dYdX v4 fully decentralized?",
        "a": "Matching and settlement run on a chain with validators, so there is no single off-chain exchange server."
      },
      {
        "q": "Can I use cross margin across subaccounts?",
        "a": "Subaccounts are separate; some modes allow cross-margin within one subaccount."
      },
      {
        "q": "Are orders visible before execution?",
        "a": "Orders sit on the order book and are matched by validators rather than a public mempool."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-gmx-v2-gm-pool-deposit-withdraw.html",
        "t": "How does depositing into a GM pool work on GMX v2?",
        "d": "GM tokens represent a share of a GMX v2 liquidity pool (e.g., the ETH/USD market's pool of ETH and USDC). You deposit one or more of the…"
      },
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      }
    ]
  },
  {
    "slug": "crypto-perps-hyperliquid-funding-hourly",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "How does Hyperliquid's funding rate work?",
    "shortQ": "Hyperliquid exchanges funding every hour, with a premium component that compares the perp price to the spot oracle price and an interest rate component, and a cap per hour that depends on the asset. The shorter interval makes funding respond faster to imbalance, so the cost of holding a crowded position compounds more quickly than on an eight-hour venue.",
    "title": "Hyperliquid Funding Rate: Hourly Mechanism | AutoCat",
    "desc": "Hyperliquid exchanges funding every hour, with a premium component that compares the perp price to the spot oracle price and an interest rate component, and a cap per hour that depends on the asset.",
    "keywords": "crypto perps hyperliquid funding hourly, defi · perps & derivatives, how does hyperliquid's funding rate work",
    "lede": "Hyperliquid settles funding hourly using a premium and interest rate formula, capped per hour per asset.",
    "short": [
      {
        "b": "In short.",
        "t": "Hyperliquid exchanges funding every hour, with a premium component that compares the perp price to the spot oracle price and an interest rate component, and a cap per hour that depends on the asset."
      },
      {
        "b": "Usual trigger.",
        "t": "The user compared Hyperliquid's hourly rate with an eight-hour venue without annualizing."
      },
      {
        "b": "How to resolve it.",
        "t": "Annualize hourly funding to compare with eight-hour venues."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Hyperliquid settles funding hourly using a premium and interest rate formula, capped per hour per asset."
        ],
        "code": {
          "lines": [
            "fundingRate = premiumComponent + interestComponent (per hour)",
            "capped per hour (varies by asset)",
            "// paid hourly at the funding timestamp"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compared Hyperliquid's hourly rate with an eight-hour venue without annualizing.",
          "A crowded altcoin pair had a high hourly cap and the long position paid a lot over a day.",
          "The funding snapshot was missed by opening a position right after the hour."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Annualize hourly funding to compare with eight-hour venues.",
          "Check the per-asset cap for altcoin pairs that can be high.",
          "Time entries around the hourly funding snapshot if funding cost matters."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Hyperliquid's funding rate work?",
        "a": "Hyperliquid exchanges funding every hour, with a premium component that compares the perp price to the spot oracle price and an interest rate component, and a cap per hour that depends on the asset. The shorter interval makes funding respond faster to imbalance, so the cost of holding a crowded position compounds more quickly than on an eight-hour venue."
      },
      {
        "q": "Is Hyperliquid funding paid hourly?",
        "a": "Yes, funding is exchanged every hour at the funding timestamp."
      },
      {
        "q": "What is the interest component?",
        "a": "A small fixed component that together with the premium sets the rate."
      },
      {
        "q": "Is there a cap?",
        "a": "Yes, the hourly funding rate is capped per asset, and the cap varies by asset."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-options-gamma-convexity-delta-change.html",
        "t": "What is gamma in options and why does it spike near expiry?",
        "d": "Gamma = ∂Delta/∂Underlying: it measures how fast delta changes as the underlying moves. Long options have positive gamma (delta moves in…"
      },
      {
        "h": "/qa/crypto-futures-contango-vs-backwardation.html",
        "t": "What do contango and backwardation mean in crypto futures markets?",
        "d": "Contango means the futures price trades above the spot price (positive basis), which is the normal state when leveraged demand is paying to…"
      }
    ]
  },
  {
    "slug": "crypto-perps-position-roe",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What does ROE mean on a leveraged perp position?",
    "shortQ": "ROE is return on equity: the position's unrealized profit or loss divided by the margin used, so a 10 percent price move at 5x leverage is about a 50 percent ROE before fees and funding. It is a different number from price percentage change, which is why a position can show a large ROE while the underlying moved little.",
    "title": "Perp Position ROE Explained | AutoCat",
    "desc": "ROE is return on equity: the position's unrealized profit or loss divided by the margin used, so a 10 percent price move at 5x leverage is about a 50 percent ROE before fees and funding.",
    "keywords": "crypto perps position roe, defi · perps & derivatives, what does roe mean on a leveraged perp position",
    "lede": "ROE measures the PnL relative to your margin, while the price move is measured against the notional position size.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "ROE is return on equity: the position's unrealized profit or loss divided by the margin used, so a 10 percent price move at 5x leverage is about a 50 percent ROE before fees and funding."
      },
      {
        "b": "Common trigger.",
        "t": "The user saw a 30 percent price fall and expected a 30 percent ROE, but leverage made it 150 percent."
      },
      {
        "b": "What fixes it.",
        "t": "Read ROE together with the price move and the leverage."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ROE measures the PnL relative to your margin, while the price move is measured against the notional position size."
        ],
        "code": {
          "lines": [
            "ROE = unrealizedPnl / marginUsed",
            "priceMove% x leverage ~ ROE (before fees/funding)",
            "// margin changes when you add or remove margin"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user saw a 30 percent price fall and expected a 30 percent ROE, but leverage made it 150 percent.",
          "Fees and funding were not included and the ROE was lower than the simple formula.",
          "Adding margin lowered the ROE percentage without changing the PnL."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read ROE together with the price move and the leverage.",
          "Include fees and funding in your break-even calculation.",
          "Remember adding margin changes the ROE denominator."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does ROE mean on a leveraged perp position?",
        "a": "ROE is return on equity: the position's unrealized profit or loss divided by the margin used, so a 10 percent price move at 5x leverage is about a 50 percent ROE before fees and funding. It is a different number from price percentage change, which is why a position can show a large ROE while the underlying moved little."
      },
      {
        "q": "Is ROE the same as the account return?",
        "a": "No, it is a per-position return on the margin allocated to it."
      },
      {
        "q": "Does ROE include funding?",
        "a": "Most displays include unrealized PnL which reflects funding paid or received."
      },
      {
        "q": "Can ROE be negative?",
        "a": "Yes, when the position is at a loss the ROE is negative and its size reflects the leverage."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-options-implied-volatility-calculation.html",
        "t": "How is implied volatility calculated from an option price?",
        "d": "Implied volatility (IV) is the volatility input that makes the Black-Scholes price equal to the option's market price. It is found…"
      },
      {
        "h": "/qa/crypto-futures-realized-vs-unrealized-pnl-average-cost.html",
        "t": "What is the difference between realized and unrealized PnL, and how is the average entry price set?",
        "d": "Unrealized PnL is the paper profit or loss on open positions measured against the mark price; realized PnL is locked in when a position is…"
      }
    ]
  },
  {
    "slug": "crypto-perps-liquidation-fees",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "What fees apply when a perp position is liquidated?",
    "shortQ": "A liquidated position usually pays a liquidation fee, a percentage of the position notional or the remaining margin, which goes to the venue or the liquidation engine, on top of trading fees and any funding owed. The fee and the closing at the bankruptcy price can consume most or all of the position's margin, which is why liquidation is expensive compared with closing manually.",
    "title": "Perp Liquidation Fees Explained | AutoCat",
    "desc": "A liquidated position usually pays a liquidation fee, a percentage of the position notional or the remaining margin, which goes to the venue or the liquidation engine, on top of trading fees and any…",
    "keywords": "crypto perps liquidation fees, defi · perps & derivatives, what fees apply when a perp position is liquidated",
    "lede": "Liquidation charges its own fee and closes the position at a worse price, so the remaining margin is reduced further.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A liquidated position usually pays a liquidation fee, a percentage of the position notional or the remaining margin, which goes to the venue or the liquidation engine, on top of trading fees and any funding owed."
      },
      {
        "b": "Most common cause.",
        "t": "The user's margin was almost fully consumed by the liquidation fee and the closing price."
      },
      {
        "b": "The fix.",
        "t": "Close or reduce a position manually before it gets close to liquidation."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Liquidation charges its own fee and closes the position at a worse price, so the remaining margin is reduced further."
        ],
        "code": {
          "lines": [
            "liquidationFee = positionNotional x feeRate (e.g. 0.5-1%)",
            "closed at bankruptcy price -> remaining margin may be 0",
            "// plus funding and trading fees already owed"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user's margin was almost fully consumed by the liquidation fee and the closing price.",
          "The liquidation fee was higher on a small altcoin pair than on BTC.",
          "The position was partially liquidated and still paid a fee on the liquidated part."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Close or reduce a position manually before it gets close to liquidation.",
          "Check the venue's liquidation fee per market before using high leverage.",
          "Keep a margin buffer so liquidation does not happen on a small wick."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fees apply when a perp position is liquidated?",
        "a": "A liquidated position usually pays a liquidation fee, a percentage of the position notional or the remaining margin, which goes to the venue or the liquidation engine, on top of trading fees and any funding owed. The fee and the closing at the bankruptcy price can consume most or all of the position's margin, which is why liquidation is expensive compared with closing manually."
      },
      {
        "q": "Do I get any margin back after liquidation?",
        "a": "Only what remains after the closing loss, fees and funding; often it is nothing."
      },
      {
        "q": "Is the liquidation fee always the same?",
        "a": "It varies by market and venue, and some venues charge a tiered fee."
      },
      {
        "q": "Can I dispute a liquidation?",
        "a": "Liquidations follow the venue's published rules; if you think there was an error, contact support with the trade id."
      }
    ],
    "links": [
      {
        "h": "/glossary/order-book-dex.html",
        "t": "Order book DEX",
        "d": "How an on-chain order book differs from an AMM."
      },
      {
        "h": "/qa/crypto-dydx-v4-funding-rate-hourly.html",
        "t": "How does dYdX v4 funding work and when is it paid?",
        "d": "dYdX v4 computes funding every hour for each perpetual market from the premium (difference between the perp oracle/mark and the index…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-perps-funding-skew-bull-market",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Perps & Derivatives",
    "question": "Why does funding skew positive in a bull market?",
    "shortQ": "In a strong uptrend more traders want long exposure, so the perp price trades above spot and the funding rate turns positive, charging longs and paying shorts until the premium closes. Persistent positive funding is a sign of crowded leverage and is watched as a contrarian risk indicator, because a drop can trigger liquidations of those longs.",
    "title": "Why Funding Skews Positive in Bull Markets | AutoCat",
    "desc": "In a strong uptrend more traders want long exposure, so the perp price trades above spot and the funding rate turns positive, charging longs and paying shorts until the premium closes.",
    "keywords": "crypto perps funding skew bull, defi · perps & derivatives, why does funding skew positive in a bull market",
    "lede": "Positive funding is the market's price for long leverage when demand for longs pushes the perp above spot.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In a strong uptrend more traders want long exposure, so the perp price trades above spot and the funding rate turns positive, charging longs and paying shorts until the premium closes."
      },
      {
        "b": "Why it happens.",
        "t": "Funding stayed positive for weeks and longs paid a large cumulative cost."
      },
      {
        "b": "What to do.",
        "t": "Treat persistently high positive funding as a sign of crowded long leverage."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Positive funding is the market's price for long leverage when demand for longs pushes the perp above spot."
        ],
        "code": {
          "lines": [
            "crowded longs -> perp > spot -> funding > 0",
            "// longs pay shorts; carry trade earns the funding",
            "// high positive funding + high OI = crowded"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Funding stayed positive for weeks and longs paid a large cumulative cost.",
          "A funding spike preceded a long squeeze when the price dipped.",
          "The user treated positive funding as a bullish signal and held a long through the squeeze."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Treat persistently high positive funding as a sign of crowded long leverage.",
          "Consider the carry trade or look for short opportunities when funding is extreme.",
          "Track funding and open interest together for squeeze risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does funding skew positive in a bull market?",
        "a": "In a strong uptrend more traders want long exposure, so the perp price trades above spot and the funding rate turns positive, charging longs and paying shorts until the premium closes. Persistent positive funding is a sign of crowded leverage and is watched as a contrarian risk indicator, because a drop can trigger liquidations of those longs."
      },
      {
        "q": "Does positive funding mean price will rise?",
        "a": "No, it shows crowded longs, which can be vulnerable to a squeeze."
      },
      {
        "q": "Who earns the funding?",
        "a": "The short side earns the funding when the rate is positive and the long side pays it."
      },
      {
        "q": "Can funding stay positive for long?",
        "a": "Yes, in sustained uptrends positive funding can persist for weeks until the premium closes."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-gmx-v2-position-router-collateral.html",
        "t": "How do I manage collateral and leverage on a GMX v2 position?",
        "d": "A GMX v2 position has collateral (one of the pool's tokens, e.g. USDC or ETH) and a size (notional). You can add collateral or remove…"
      },
      {
        "h": "/qa/crypto-futures-multi-assets-mode-collateral-haircut.html",
        "t": "What is multi-assets mode in Binance futures, and how does the collateral haircut work?",
        "d": "Multi-Assets Mode lets several assets in your USDⓈ-M futures wallet — USDT, USDC, BTC, ETH, BNB and others — count as shared collateral…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-memo-missing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "What happens if I forget the memo or tag on an exchange deposit?",
    "shortQ": "On chains that use a shared deposit address with a memo, tag or comment to identify the user, the exchange credits the deposit to whoever's memo matches and a deposit without a memo can be uncredited or miscredited. The funds arrive at the exchange's wallet but need support to find and credit them, which takes time and may cost a fee.",
    "title": "Deposit Without Memo or Tag: What Happens | AutoCat",
    "desc": "On chains that use a shared deposit address with a memo, tag or comment to identify the user, the exchange credits the deposit to whoever's memo matches and a deposit without a memo can be uncredited…",
    "keywords": "crypto cex deposit memo missing, cex · deposits & withdrawals, what happens if i forget the memo or tag on an exchange deposit",
    "lede": "The memo is the only identifier for the user on a shared address, so omitting it leaves the exchange unable to attribute the deposit.",
    "short": [
      {
        "b": "In short.",
        "t": "On chains that use a shared deposit address with a memo, tag or comment to identify the user, the exchange credits the deposit to whoever's memo matches and a deposit without a memo can be uncredited or miscredited."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent XRP without the destination tag and the deposit did not credit."
      },
      {
        "b": "How to resolve it.",
        "t": "Always include the memo, tag or comment shown for your deposit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The memo is the only identifier for the user on a shared address, so omitting it leaves the exchange unable to attribute the deposit."
        ],
        "code": {
          "lines": [
            "deposit address (shared) + memo/tag = your account",
            "// no memo -> unattributed deposit in the exchange wallet",
            "// contact support with tx hash, amount, memo you used"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent XRP without the destination tag and the deposit did not credit.",
          "The memo was wrong and the deposit was credited to another user's memo and needed recovery.",
          "The exchange charged a recovery fee to credit the missing-memo deposit."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Always include the memo, tag or comment shown for your deposit.",
          "If you forgot it, contact the exchange support with the transaction hash and details promptly.",
          "For recurring deposits, use an address book entry with the memo saved."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I forget the memo or tag on an exchange deposit?",
        "a": "On chains that use a shared deposit address with a memo, tag or comment to identify the user, the exchange credits the deposit to whoever's memo matches and a deposit without a memo can be uncredited or miscredited. The funds arrive at the exchange's wallet but need support to find and credit them, which takes time and may cost a fee."
      },
      {
        "q": "Can a missing memo deposit be recovered?",
        "a": "Usually yes, but it needs manual support handling and may take days or a fee."
      },
      {
        "q": "Do all coins need a memo?",
        "a": "Only chains and exchanges that use shared deposit addresses, such as XRP, TON, Cosmos chains and some others."
      },
      {
        "q": "Is the memo the same as a destination tag?",
        "a": "Different chains use different names: memo, tag, comment or destination tag all identify the user."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchops-ramp-network-bank-vs-card-limit.html",
        "t": "How do Ramp Network's limits and KYC work for a first purchase?",
        "d": "Ramp Network requires identity verification (KYC) for purchases, usually an ID document and selfie, and may take additional steps for…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-wrong-memo-recovery",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "How do I recover a deposit credited to the wrong memo?",
    "shortQ": "A deposit with a wrong memo is credited to the owner of that memo, so recovery requires the exchange to reverse or reallocate it, and many exchanges will not do so without the other user's consent or cannot do it at all. Contact support quickly with the transaction hash, the correct memo and the memo used, and expect a fee if it is recoverable.",
    "title": "Wrong Memo Deposit Recovery Steps | AutoCat",
    "desc": "A deposit with a wrong memo is credited to the owner of that memo, so recovery requires the exchange to reverse or reallocate it, and many exchanges will not do so without the other user's consent or…",
    "keywords": "crypto cex deposit wrong memo, cex · deposits & withdrawals, how do i recover a deposit credited to the wrong memo",
    "lede": "A wrong memo usually lands in another user's account, and the exchange's ability to recover it depends on its policy and that user's cooperation.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A deposit with a wrong memo is credited to the owner of that memo, so recovery requires the exchange to reverse or reallocate it, and many exchanges will not do so without the other user's consent or cannot do it at all."
      },
      {
        "b": "Common trigger.",
        "t": "The deposit was credited to another user's memo and the exchange said recovery depended on the user."
      },
      {
        "b": "What fixes it.",
        "t": "Open a support ticket immediately with the transaction hash and both memos."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "A wrong memo usually lands in another user's account, and the exchange's ability to recover it depends on its policy and that user's cooperation."
        ],
        "code": {
          "lines": [
            "// support ticket contents",
            "txHash, asset, amount, date, correctMemo, usedMemo",
            "// exchange decides: recover with fee, or not recoverable"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The deposit was credited to another user's memo and the exchange said recovery depended on the user.",
          "The ticket lacked the transaction hash and support could not locate the deposit.",
          "The recovery was done after several days with a percentage fee deducted."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open a support ticket immediately with the transaction hash and both memos.",
          "Check whether the exchange publishes a policy and fee for wrong-memo recovery.",
          "Use an address book entry with the memo for future deposits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I recover a deposit credited to the wrong memo?",
        "a": "A deposit with a wrong memo is credited to the owner of that memo, so recovery requires the exchange to reverse or reallocate it, and many exchanges will not do so without the other user's consent or cannot do it at all. Contact support quickly with the transaction hash, the correct memo and the memo used, and expect a fee if it is recoverable."
      },
      {
        "q": "Is a wrong memo always recoverable?",
        "a": "No, if the funds were credited to another user and spent, recovery may not be possible."
      },
      {
        "q": "Does recovery cost a fee?",
        "a": "Many exchanges charge a fee for manual recovery, which can be a flat or a percentage of the deposit."
      },
      {
        "q": "How long does it take?",
        "a": "It can take days to weeks depending on the exchange's process."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-binance-p2p-appeal-frozen-order.html",
        "t": "How do I appeal a Binance P2P order that is frozen or disputed?",
        "d": "A Binance P2P order freezes the seller's crypto in escrow while the buyer pays; if the parties disagree, either side opens an appeal and…"
      },
      {
        "h": "/qa/crypto-exchops-sepa-transfer-crypto-exchange-time.html",
        "t": "How long does a SEPA transfer take to reach a crypto exchange?",
        "d": "A SEPA credit transfer usually reaches a crypto exchange within the same or next business day, and SEPA Instant can arrive in minutes if…"
      }
    ]
  },
  {
    "slug": "crypto-cex-xrp-destination-tag",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does XRP need a destination tag on exchange deposits?",
    "shortQ": "An exchange uses one XRP wallet address for many users and relies on the destination tag in the payment to identify which user's account receives the deposit. Leaving the tag off credits no one, using a wrong tag credits someone else, and a deposit from a personal wallet should include the exact tag shown for your account.",
    "title": "Why XRP Deposits Need a Destination Tag | AutoCat",
    "desc": "An exchange uses one XRP wallet address for many users and relies on the destination tag in the payment to identify which user's account receives the deposit.",
    "keywords": "crypto cex xrp destination tag, cex · deposits & withdrawals, why does xrp need a destination tag on exchange deposits",
    "lede": "The destination tag is the user identifier on XRP's shared exchange address, so the exchange needs it to credit the deposit correctly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An exchange uses one XRP wallet address for many users and relies on the destination tag in the payment to identify which user's account receives the deposit."
      },
      {
        "b": "Most common cause.",
        "t": "The user sent XRP from a hardware wallet and did not enter the destination tag."
      },
      {
        "b": "The fix.",
        "t": "Enter the destination tag exactly as shown when sending XRP to an exchange."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The destination tag is the user identifier on XRP's shared exchange address, so the exchange needs it to credit the deposit correctly."
        ],
        "code": {
          "lines": [
            "XRP Payment: Destination = exchange address",
            "DestinationTag = your account's numeric tag",
            "// missing tag -> uncredited, needs support recovery"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent XRP from a hardware wallet and did not enter the destination tag.",
          "The tag was entered in the memo field instead of the destination tag field.",
          "The tag belonged to an old account the user no longer used."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Enter the destination tag exactly as shown when sending XRP to an exchange.",
          "Put the tag in the destination tag field, not a free text memo field.",
          "Use the exchange's XRP address book entry with the tag saved."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does XRP need a destination tag on exchange deposits?",
        "a": "An exchange uses one XRP wallet address for many users and relies on the destination tag in the payment to identify which user's account receives the deposit. Leaving the tag off credits no one, using a wrong tag credits someone else, and a deposit from a personal wallet should include the exact tag shown for your account."
      },
      {
        "q": "What if my wallet has no tag field?",
        "a": "The wallet should support XRP destination tags; choose a wallet that exposes the field."
      },
      {
        "q": "Is the tag required for deposits only?",
        "a": "It is mostly an exchange requirement; personal wallet-to-wallet transfers do not need one."
      },
      {
        "q": "Can I recover a deposit without a tag?",
        "a": "The exchange can sometimes credit it manually through support with the transaction hash."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110017-reduce-only-zero.html",
        "t": "Why does Bybit reject a reduce-only order with 110017?",
        "d": "Bybit 110017 means the order quantity would be truncated to zero after applying the symbol's quantity step or minimum order size. It…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "What is the difference between Bybit rate limit codes 10006 and 10018?",
        "d": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate…"
      }
    ]
  },
  {
    "slug": "crypto-cex-ton-comment-memo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does a TON deposit to an exchange need a comment?",
    "shortQ": "On The Open Network the exchange gives you a shared address and a numeric comment, and the comment in the transfer is what identifies your account, so a transfer without the comment is not credited automatically. TON wallets often have a separate comment field, and sending the comment as a plain text field in another form will not attach it.",
    "title": "TON Exchange Deposits: Why a Comment | AutoCat",
    "desc": "On The Open Network the exchange gives you a shared address and a numeric comment, and the comment in the transfer is what identifies your account, so a transfer without the comment is not credited…",
    "keywords": "crypto cex ton comment memo, cex · deposits & withdrawals, why does a ton deposit to an exchange need a comment",
    "lede": "TON uses the transaction comment as the user identifier on a shared deposit address, similar to XRP's destination tag.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "On The Open Network the exchange gives you a shared address and a numeric comment, and the comment in the transfer is what identifies your account, so a transfer without the comment is not credited automatically."
      },
      {
        "b": "Why it happens.",
        "t": "The user sent TON without a comment and the deposit did not credit."
      },
      {
        "b": "What to do.",
        "t": "Add the exact comment shown for your TON deposit."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "TON uses the transaction comment as the user identifier on a shared deposit address, similar to XRP's destination tag."
        ],
        "code": {
          "lines": [
            "TON transfer: to = exchange address",
            "comment = your numeric ID",
            "// no comment -> uncredited; wrong comment -> wrong account"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent TON without a comment and the deposit did not credit.",
          "The comment was a copy-paste with extra spaces and did not match the account.",
          "The user sent from a wallet that did not expose the comment field."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the exact comment shown for your TON deposit.",
          "Use a wallet that supports TON transaction comments.",
          "If missed, contact support with the transaction hash and amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a TON deposit to an exchange need a comment?",
        "a": "On The Open Network the exchange gives you a shared address and a numeric comment, and the comment in the transfer is what identifies your account, so a transfer without the comment is not credited automatically. TON wallets often have a separate comment field, and sending the comment as a plain text field in another form will not attach it."
      },
      {
        "q": "Is the TON comment case sensitive?",
        "a": "Numeric comments should match exactly, and text comments must match exactly as shown."
      },
      {
        "q": "Does the TON comment cost extra?",
        "a": "Attaching a comment adds a small transaction fee for the attached data."
      },
      {
        "q": "What if I used a wrong comment?",
        "a": "The deposit may be credited to the wrong account and recovery requires exchange support."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-internal-transfer-vs-onchain.html",
        "t": "What is an exchange internal transfer, and why is there no transaction hash?",
        "d": "An internal transfer moves funds between two accounts inside the same exchange — your own sub-accounts or another user on the same venue —…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "What does OKX 51001 instrument ID does not exist mean?",
        "d": "OKX 51001 means the instId you sent is not a valid instrument on the endpoint or instrument type you called. OKX IDs are uppercase with…"
      }
    ]
  },
  {
    "slug": "crypto-cex-cosmos-memo-required",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why do Cosmos chain deposits need a memo on exchanges?",
    "shortQ": "On Cosmos chains the exchange's deposit address is shared and the memo field is the account identifier, and for chains using the Cosmos SDK memo field it must be included in the IBC or bank transfer. If the memo is missing or mistyped the transaction still lands on chain but the exchange cannot credit it automatically, and IBC transfers can also fail with a wrong denom path or channel.",
    "title": "Cosmos Chain Exchange Deposits: Memo | AutoCat",
    "desc": "On Cosmos chains the exchange's deposit address is shared and the memo field is the account identifier, and for chains using the Cosmos SDK memo field it must be included in the IBC or bank transfer.",
    "keywords": "crypto cex cosmos memo required, cex · deposits & withdrawals, why do cosmos chain deposits need a memo on exchanges",
    "lede": "The memo is the exchange's user identifier in Cosmos deposits, and the transfer route (IBC channel) must also be correct.",
    "short": [
      {
        "b": "In short.",
        "t": "On Cosmos chains the exchange's deposit address is shared and the memo field is the account identifier, and for chains using the Cosmos SDK memo field it must be included in the IBC or bank transfer."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent ATOM on the wrong Cosmos network or channel and the deposit was not credited."
      },
      {
        "b": "How to resolve it.",
        "t": "Copy the memo exactly as the exchange shows and include it in the wallet's memo field."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The memo is the exchange's user identifier in Cosmos deposits, and the transfer route (IBC channel) must also be correct."
        ],
        "code": {
          "lines": [
            "deposit address (shared) + memo = your exchange account",
            "// IBC transfer: source channel, denom, memo",
            "// wrong channel -> funds arrive on another chain"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent ATOM on the wrong Cosmos network or channel and the deposit was not credited.",
          "The memo was omitted in a Cosmos SDK wallet and the exchange had to credit it manually.",
          "The denom path on the destination chain did not match the exchange's supported asset."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Copy the memo exactly as the exchange shows and include it in the wallet's memo field.",
          "Verify the network and IBC channel the exchange specifies.",
          "Use the exchange's address book entry with the memo saved."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do Cosmos chain deposits need a memo on exchanges?",
        "a": "On Cosmos chains the exchange's deposit address is shared and the memo field is the account identifier, and for chains using the Cosmos SDK memo field it must be included in the IBC or bank transfer. If the memo is missing or mistyped the transaction still lands on chain but the exchange cannot credit it automatically, and IBC transfers can also fail with a wrong denom path or channel."
      },
      {
        "q": "Do all Cosmos chains need a memo?",
        "a": "Exchanges usually require one on their shared addresses, while wallet-to-wallet transfers may not."
      },
      {
        "q": "What is an IBC channel?",
        "a": "It is the route between two Cosmos chains through which a transfer travels."
      },
      {
        "q": "What if the memo is missing?",
        "a": "The exchange can credit it manually through support with the transaction details."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchops-moonpay-transaction-failed-refund.html",
        "t": "Why did my MoonPay purchase fail or get cancelled, and how do refunds work?",
        "d": "MoonPay purchases fail or cancel because of a declined payment, failed 3DS authentication, incomplete KYC, limits, name mismatch on bank…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      }
    ]
  },
  {
    "slug": "crypto-cex-eos-memo-required",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does an EOS deposit need a memo?",
    "shortQ": "EOS accounts on an exchange share a deposit account name and the memo is how the exchange tells which user sent the transfer, so the transfer must include the memo shown for your account. A missing or wrong memo leaves the deposit uncredited until support matches the transaction to a user.",
    "title": "EOS Exchange Deposits: Memo Requirement | AutoCat",
    "desc": "EOS accounts on an exchange share a deposit account name and the memo is how the exchange tells which user sent the transfer, so the transfer must include the memo shown for your account.",
    "keywords": "crypto cex eos memo required, cex · deposits & withdrawals, why does an eos deposit need a memo",
    "lede": "EOS uses account names rather than addresses, and the memo on the transfer is the exchange's user identifier.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "EOS accounts on an exchange share a deposit account name and the memo is how the exchange tells which user sent the transfer, so the transfer must include the memo shown for your account."
      },
      {
        "b": "Common trigger.",
        "t": "The user sent EOS with the memo left blank and the deposit did not credit."
      },
      {
        "b": "What fixes it.",
        "t": "Enter the memo exactly and avoid extra spaces when pasting."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "EOS uses account names rather than addresses, and the memo on the transfer is the exchange's user identifier."
        ],
        "code": {
          "lines": [
            "EOS transfer: from your account -> to exchange account",
            "memo = your exchange deposit memo",
            "// no memo -> uncredited"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent EOS with the memo left blank and the deposit did not credit.",
          "The memo had a trailing space and the match failed.",
          "The EOS account name was typed wrong and the transfer went to an unintended account."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Enter the memo exactly and avoid extra spaces when pasting.",
          "Verify the EOS account name before sending.",
          "Contact support with the transaction id if the memo was missed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an EOS deposit need a memo?",
        "a": "EOS accounts on an exchange share a deposit account name and the memo is how the exchange tells which user sent the transfer, so the transfer must include the memo shown for your account. A missing or wrong memo leaves the deposit uncredited until support matches the transaction to a user."
      },
      {
        "q": "Is the EOS memo case sensitive?",
        "a": "Memos are matched exactly as recorded, so paste them as shown and remove extra spaces."
      },
      {
        "q": "Does EOS use addresses?",
        "a": "EOS uses account names, each account has its own permissions."
      },
      {
        "q": "Can a missed memo be recovered?",
        "a": "The exchange may credit it manually after verifying the transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-bybit-order-price-limit-exceeded.html",
        "t": "Why does Bybit say 'Order price is not within the price limit' or reject my limit order?",
        "d": "Bybit rejects a limit price that sits too far from the mark price, has the wrong tick size or breaks the instrument's quantity step, and…"
      },
      {
        "h": "/qa/crypto-exchops-upbit-remaining-volume-partial-fill.html",
        "t": "What does remaining_volume mean on an Upbit order?",
        "d": "In an Upbit order object, volume is the total quantity ordered, executed_volume is the amount filled so far, and remaining_volume is the…"
      }
    ]
  },
  {
    "slug": "crypto-cex-hbar-memo-required",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Does HBAR need a memo for exchange deposits?",
    "shortQ": "Hedera (HBAR) accounts have a numeric account id and an optional memo field, and exchanges that share a deposit account use the memo to identify the user, so the memo must be included exactly as shown. Sending HBAR without it lands in the exchange's account but is not credited automatically and needs support follow-up.",
    "title": "HBAR Exchange Deposits: Memo Field | AutoCat",
    "desc": "Hedera (HBAR) accounts have a numeric account id and an optional memo field, and exchanges that share a deposit account use the memo to identify the user, so the memo must be included exactly as…",
    "keywords": "crypto cex hbar memo required, cex · deposits & withdrawals, does hbar need a memo for exchange deposits",
    "lede": "The HBAR memo is the exchange's user identifier on its shared Hedera account, so it must be included in the transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hedera (HBAR) accounts have a numeric account id and an optional memo field, and exchanges that share a deposit account use the memo to identify the user, so the memo must be included exactly as shown."
      },
      {
        "b": "Most common cause.",
        "t": "The user sent HBAR without the memo and the deposit was not credited."
      },
      {
        "b": "The fix.",
        "t": "Include the memo exactly as shown and verify it in the wallet before sending."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The HBAR memo is the exchange's user identifier on its shared Hedera account, so it must be included in the transfer."
        ],
        "code": {
          "lines": [
            "HBAR transfer: to = exchange account id",
            "memo = your deposit memo",
            "// no memo -> uncredited"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent HBAR without the memo and the deposit was not credited.",
          "The memo was entered in a wallet field that did not map to the transaction memo.",
          "The user sent HBAR from a wallet that did not support memos."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include the memo exactly as shown and verify it in the wallet before sending.",
          "Use a Hedera wallet that supports transaction memos.",
          "Contact support with the transaction id if the memo was omitted."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does HBAR need a memo for exchange deposits?",
        "a": "Hedera (HBAR) accounts have a numeric account id and an optional memo field, and exchanges that share a deposit account use the memo to identify the user, so the memo must be included exactly as shown. Sending HBAR without it lands in the exchange's account but is not credited automatically and needs support follow-up."
      },
      {
        "q": "Is the Hedera account id the same as an address?",
        "a": "Hedera uses account ids like 0.0.12345, with an alias form for some addresses."
      },
      {
        "q": "Does the memo cost extra?",
        "a": "The memo is included in the transaction and adds a small amount to the fee."
      },
      {
        "q": "Can a missed memo be recovered?",
        "a": "Support can often credit it manually after matching the transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html",
        "t": "Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?",
        "d": "ACH deposits are reversible for several days, so Kraken holds the USD and withdrawal availability until the bank transfer clears — commonly…"
      },
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-below-minimum",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "What happens if I deposit less than the minimum amount?",
    "shortQ": "Many exchanges do not credit deposits below the minimum and may return them only on request or not at all, because the amount does not cover the processing cost. Check the minimum deposit amount for that asset and network before sending, and for small amounts consider accumulating before depositing.",
    "title": "Deposit Below Minimum: What Happens | AutoCat",
    "desc": "Many exchanges do not credit deposits below the minimum and may return them only on request or not at all, because the amount does not cover the processing cost.",
    "keywords": "crypto cex deposit below minimum, cex · deposits & withdrawals, what happens if i deposit less than the minimum amount",
    "lede": "The minimum deposit is the exchange's threshold for crediting an asset, and sub-minimum deposits can be stuck or returned on request.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Many exchanges do not credit deposits below the minimum and may return them only on request or not at all, because the amount does not cover the processing cost."
      },
      {
        "b": "Why it happens.",
        "t": "A small test deposit was below the minimum and did not credit the account."
      },
      {
        "b": "What to do.",
        "t": "Check the minimum deposit amount per asset and network in the exchange's deposit page."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The minimum deposit is the exchange's threshold for crediting an asset, and sub-minimum deposits can be stuck or returned on request."
        ],
        "code": {
          "lines": [
            "deposit < minDeposit -> not credited automatically",
            "// recovery: support request, fees may exceed the amount",
            "// check exchange deposit page for minimums"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A small test deposit was below the minimum and did not credit the account.",
          "The user's test deposit of a few dollars was not credited and support said it was below threshold.",
          "The deposit was in the right asset but on a network with a higher minimum than expected."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the minimum deposit amount per asset and network in the exchange's deposit page.",
          "For test transfers use a small but above-minimum amount.",
          "Accumulate small amounts before depositing if the minimum is higher than your balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I deposit less than the minimum amount?",
        "a": "Many exchanges do not credit deposits below the minimum and may return them only on request or not at all, because the amount does not cover the processing cost. Check the minimum deposit amount for that asset and network before sending, and for small amounts consider accumulating before depositing."
      },
      {
        "q": "Is a sub-minimum deposit lost?",
        "a": "It is held by the exchange; support may return it minus a fee."
      },
      {
        "q": "Does the minimum vary by network?",
        "a": "Yes, the minimum deposit amount depends on the asset and the network you select."
      },
      {
        "q": "Are deposit fees charged?",
        "a": "Most crypto deposits are free, but the minimum still applies."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
        "t": "Why does a BitPay invoice say paid but still unconfirmed?",
        "d": "BitPay marks an invoice paid when the customer's payment is detected on the blockchain, but it stays unconfirmed until the transaction…"
      },
      {
        "h": "/qa/crypto-exchops-crypto-payment-chargeback-reversal.html",
        "t": "Can a crypto payment be reversed by a chargeback?",
        "d": "On-chain crypto transfers have no card-network chargeback and are irreversible once confirmed; only a blockchain reorg or stablecoin issuer…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-confirmations-btc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "How many confirmations does a BTC deposit need on an exchange?",
    "shortQ": "Exchanges typically require two to six Bitcoin confirmations before crediting a deposit, and the exact number depends on the exchange and asset; some credit a pending balance after one confirmation but it is not withdrawable until more confirmations arrive. The time depends on block spacing and on the fee attached to the deposit transaction.",
    "title": "BTC Deposit Confirmations on Exchanges | AutoCat",
    "desc": "Exchanges typically require two to six Bitcoin confirmations before crediting a deposit, and the exact number depends on the exchange and asset; some credit a pending balance after one confirmation…",
    "keywords": "crypto cex deposit confirmations btc, cex · deposits & withdrawals, how many confirmations does a btc deposit need on an exchange",
    "lede": "Confirmation requirements are the exchange's policy, and the deposit is credited once the transaction reaches that many blocks.",
    "short": [
      {
        "b": "In short.",
        "t": "Exchanges typically require two to six Bitcoin confirmations before crediting a deposit, and the exact number depends on the exchange and asset; some credit a pending balance after one confirmation but it is not withdrawable until more confirmations arrive."
      },
      {
        "b": "Usual trigger.",
        "t": "The deposit showed pending after one confirmation and the user could not withdraw it."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the exchange's required confirmations for the asset."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Confirmation requirements are the exchange's policy, and the deposit is credited once the transaction reaches that many blocks."
        ],
        "code": {
          "lines": [
            "// typical",
            "1 conf -> pending balance, 2-6 confs -> credited and withdrawable",
            "// check the exchange's deposit page for the number"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The deposit showed pending after one confirmation and the user could not withdraw it.",
          "The Bitcoin mempool was congested and the deposit took hours to reach the confirmation count.",
          "The deposit fee was low and the transaction was stuck unconfirmed for a long time."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the exchange's required confirmations for the asset.",
          "Wait for the full confirmations before expecting the balance to be withdrawable.",
          "Do not send follow-up deposits with the same funds while a low-fee transaction is unconfirmed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many confirmations does a BTC deposit need on an exchange?",
        "a": "Exchanges typically require two to six Bitcoin confirmations before crediting a deposit, and the exact number depends on the exchange and asset; some credit a pending balance after one confirmation but it is not withdrawable until more confirmations arrive. The time depends on block spacing and on the fee attached to the deposit transaction."
      },
      {
        "q": "Why do exchanges need several confirmations?",
        "a": "Confirmations reduce the risk of a chain reorganization reversing the deposit."
      },
      {
        "q": "Can I speed up a low-fee deposit?",
        "a": "If it is unconfirmed, a CPFP child transaction can raise its effective fee."
      },
      {
        "q": "Does a pending balance count for trading?",
        "a": "Some exchanges let you trade with pending balances but not withdraw."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-advanced-trade-insufficient-fund.html",
        "t": "Why does Coinbase Advanced Trade reject an order with INSUFFICIENT_FUND?",
        "d": "Coinbase Advanced Trade returns INSUFFICIENT_FUND when the account lacks enough available balance of the currency the order needs: quote…"
      },
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Why does Binance say network congestion and pause withdrawals?",
        "d": "Exchanges suspend a coin or network when the chain is busy, upgrading or short"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-address-whitelist-delay",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why is there a delay after adding a new withdrawal address?",
    "shortQ": "Exchanges add a cool-down period, often 24 hours, after a new withdrawal address is whitelisted so an attacker who gained access to the account cannot immediately withdraw to their own address. The delay is a security feature, and during it you usually cannot withdraw to that address even with valid 2FA.",
    "title": "New Withdrawal Address Delay Explained | AutoCat",
    "desc": "Exchanges add a cool-down period, often 24 hours, after a new withdrawal address is whitelisted so an attacker who gained access to the account cannot immediately withdraw to their own address.",
    "keywords": "crypto cex withdrawal address whitelist, cex · deposits & withdrawals, why is there a delay after adding a new withdrawal address",
    "lede": "The whitelist delay gives the real owner time to notice an unauthorized address change before funds can leave.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Exchanges add a cool-down period, often 24 hours, after a new withdrawal address is whitelisted so an attacker who gained access to the account cannot immediately withdraw to their own address."
      },
      {
        "b": "Common trigger.",
        "t": "The user added a new address and tried to withdraw immediately and the withdrawal was blocked."
      },
      {
        "b": "What fixes it.",
        "t": "Add the withdrawal address in advance before you need to withdraw."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The whitelist delay gives the real owner time to notice an unauthorized address change before funds can leave."
        ],
        "code": {
          "lines": [
            "add address -> 24h hold (typical)",
            "withdraw to new address only after hold",
            "// anti-phishing and account takeover protection"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user added a new address and tried to withdraw immediately and the withdrawal was blocked.",
          "An attacker added an address and the delay gave the user time to notice and freeze the account.",
          "The delay was restarted after the user edited the address label."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add the withdrawal address in advance before you need to withdraw.",
          "Use the exchange's address book so recurring withdrawals need no new approval.",
          "Why is there a delay? It protects you if your account is compromised."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is there a delay after adding a new withdrawal address?",
        "a": "Exchanges add a cool-down period, often 24 hours, after a new withdrawal address is whitelisted so an attacker who gained access to the account cannot immediately withdraw to their own address. The delay is a security feature, and during it you usually cannot withdraw to that address even with valid 2FA."
      },
      {
        "q": "Can the delay be waived?",
        "a": "Usually not; it is a security control enforced by the exchange."
      },
      {
        "q": "Is the delay the same for all exchanges?",
        "a": "No, the delay varies by exchange and can be a few hours to 24 hours or more."
      },
      {
        "q": "Does the delay apply to saved addresses?",
        "a": "Only to newly added or changed addresses, not to already whitelisted ones."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-exchops-binance-1111-bad-precision.html",
        "t": "How do I fix Binance -1111 BAD_PRECISION on price or quantity?",
        "d": "Binance -1111 BAD_PRECISION means the price or quantity has more decimal places than the symbol allows, or does not align with tickSize or…"
      },
      {
        "h": "/qa/crypto-kucoin-trading-password-reset.html",
        "t": "How do I reset my KuCoin trading password if I forgot it?",
        "d": "KuCoin's trading password is separate from the login password; reset it from Security → Trading Password with identity verification, and…"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-email-confirmation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does a withdrawal need an email confirmation?",
    "shortQ": "The email confirmation is a second factor for withdrawals: after you submit the withdrawal, the exchange sends a link or code to your email and only processes it after you confirm. If an attacker has your password and 2FA code but not your email, the confirmation blocks the withdrawal.",
    "title": "Withdrawal Email Confirmation Explained | AutoCat",
    "desc": "The email confirmation is a second factor for withdrawals: after you submit the withdrawal, the exchange sends a link or code to your email and only processes it after you confirm.",
    "keywords": "crypto cex withdrawal email confirmation, cex · deposits & withdrawals, why does a withdrawal need an email confirmation",
    "lede": "The email step is an independent channel from the login credentials and authenticator, so it closes the gap if those are compromised.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The email confirmation is a second factor for withdrawals: after you submit the withdrawal, the exchange sends a link or code to your email and only processes it after you confirm."
      },
      {
        "b": "Most common cause.",
        "t": "The email confirmation link expired before the user clicked it and the withdrawal was cancelled."
      },
      {
        "b": "The fix.",
        "t": "Click the confirmation email promptly before the link expires."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The email step is an independent channel from the login credentials and authenticator, so it closes the gap if those are compromised."
        ],
        "code": {
          "lines": [
            "withdraw request -> email confirmation link/code -> exchange processes",
            "// combined with 2FA and withdrawal whitelist"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The email confirmation link expired before the user clicked it and the withdrawal was cancelled.",
          "The confirmation email went to spam and the withdrawal was never confirmed.",
          "The withdrawal was sent without clicking the email and stayed pending until it timed out."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Click the confirmation email promptly before the link expires.",
          "Check spam and use a secure email with 2FA of its own.",
          "If the email link is missing, request a new withdrawal rather than resending repeatedly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a withdrawal need an email confirmation?",
        "a": "The email confirmation is a second factor for withdrawals: after you submit the withdrawal, the exchange sends a link or code to your email and only processes it after you confirm. If an attacker has your password and 2FA code but not your email, the confirmation blocks the withdrawal."
      },
      {
        "q": "Does the confirmation protect my login?",
        "a": "It protects withdrawals, while login security comes from password and 2FA."
      },
      {
        "q": "Can I disable email confirmation?",
        "a": "Most exchanges require it for withdrawals and do not allow disabling it."
      },
      {
        "q": "What if my email is compromised?",
        "a": "Then the confirmation is not independent; secure your email account strongly."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-coinbase-ach-insufficient-funds-reversal.html",
        "t": "Why did Coinbase reverse my buy or say 'Insufficient funds' during an ACH purchase?",
        "d": "A Coinbase ACH buy is credited before the bank debit clears; if the linked bank returns the debit for insufficient funds, a closed account…"
      },
      {
        "h": "/qa/crypto-exchops-crypto-card-settlement-purchase.html",
        "t": "How does a crypto debit card settle a purchase against my balance?",
        "d": "At checkout the card network authorizes the fiat purchase amount, and the card issuer places a hold for that amount in your card account.…"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-risk-review",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why is my withdrawal under risk review?",
    "shortQ": "A withdrawal can be held for review when the exchange's risk system flags unusual behavior such as a new device, a change in withdrawal address, a deposit that has not settled for withdrawal eligibility, or a large amount compared with your history. The review usually resolves after automated checks or a support response, and the funds are not lost while it is pending.",
    "title": "Withdrawal Under Risk Review: Why | AutoCat",
    "desc": "A withdrawal can be held for review when the exchange's risk system flags unusual behavior such as a new device, a change in withdrawal address, a deposit that has not settled for withdrawal…",
    "keywords": "crypto cex withdrawal risk review, cex · deposits & withdrawals, why is my withdrawal under risk review",
    "lede": "The exchange's anti-fraud and anti-money-laundering checks can pause a withdrawal until the account and the destination are verified.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A withdrawal can be held for review when the exchange's risk system flags unusual behavior such as a new device, a change in withdrawal address, a deposit that has not settled for withdrawal eligibility, or a large amount compared with your history."
      },
      {
        "b": "Why it happens.",
        "t": "The withdrawal was made right after a deposit and the exchange had a deposit-settlement hold."
      },
      {
        "b": "What to do.",
        "t": "Wait for automated review and check your email for requests for information."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The exchange's anti-fraud and anti-money-laundering checks can pause a withdrawal until the account and the destination are verified."
        ],
        "code": {
          "lines": [
            "triggers: new device, address change, large amount, recent deposit",
            "hold -> review -> release or request documents",
            "// contact support with the withdrawal ID"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The withdrawal was made right after a deposit and the exchange had a deposit-settlement hold.",
          "The destination address was new and the risk system flagged it.",
          "A large withdrawal triggered a source of funds request."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for automated review and check your email for requests for information.",
          "Do not send duplicate withdrawal requests while one is in review.",
          "Keep supporting documents ready for large withdrawals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my withdrawal under risk review?",
        "a": "A withdrawal can be held for review when the exchange's risk system flags unusual behavior such as a new device, a change in withdrawal address, a deposit that has not settled for withdrawal eligibility, or a large amount compared with your history. The review usually resolves after automated checks or a support response, and the funds are not lost while it is pending."
      },
      {
        "q": "Are my funds lost?",
        "a": "No, the funds are held by the exchange while the review is in progress."
      },
      {
        "q": "How long does the review take?",
        "a": "Automated reviews resolve in hours; manual ones can take a day or more."
      },
      {
        "q": "Can I cancel the withdrawal?",
        "a": "Some exchanges let you cancel a pending withdrawal; check the withdrawal status page."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-kraken-withdrawal-limit-tier-verification.html",
        "t": "Why is my Kraken withdrawal limit lower than expected, and how do I raise it?",
        "d": "Kraken sets daily and monthly withdrawal limits by verification tier, asset and payment method, and a recent password or 2FA change, a new…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-cex-internal-transfer-vs-withdrawal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "What is the difference between an exchange internal transfer and a withdrawal?",
    "shortQ": "An internal transfer moves funds between accounts on the same exchange, such as from your funding to your trading account or to another user on the same platform, and it is usually instant and free because no blockchain transaction occurs. A withdrawal sends funds from the exchange to an external wallet and costs a network fee and confirmation time.",
    "title": "Internal Transfer vs Withdrawal | AutoCat",
    "desc": "An internal transfer moves funds between accounts on the same exchange, such as from your funding to your trading account or to another user on the same platform, and it is usually instant and free…",
    "keywords": "crypto cex internal transfer vs, cex · deposits & withdrawals, what is the difference between an exchange internal transfer and a withdrawal",
    "lede": "Internal transfers only change the exchange's internal ledger, while withdrawals leave the platform and settle on chain.",
    "short": [
      {
        "b": "In short.",
        "t": "An internal transfer moves funds between accounts on the same exchange, such as from your funding to your trading account or to another user on the same platform, and it is usually instant and free because no blockchain transaction occurs."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent an internal transfer when they meant to send to an external wallet and the funds went to another exchange user."
      },
      {
        "b": "How to resolve it.",
        "t": "Use internal transfer for moving between your own accounts or to a verified same-exchange recipient."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Internal transfers only change the exchange's internal ledger, while withdrawals leave the platform and settle on chain."
        ],
        "code": {
          "lines": [
            "internal transfer: funding <-> trading account (instant, free)",
            "withdrawal: exchange -> external address (network fee, confirmations)",
            "// wrong choice: internal for external recipient or vice versa"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent an internal transfer when they meant to send to an external wallet and the funds went to another exchange user.",
          "A withdrawal to an own address on the same exchange wasted a network fee.",
          "The internal transfer was between different accounts the user owned and needed no network fee."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use internal transfer for moving between your own accounts or to a verified same-exchange recipient.",
          "Use withdrawal when the destination is an external wallet.",
          "Confirm the recipient type before confirming to avoid sending to the wrong destination."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between an exchange internal transfer and a withdrawal?",
        "a": "An internal transfer moves funds between accounts on the same exchange, such as from your funding to your trading account or to another user on the same platform, and it is usually instant and free because no blockchain transaction occurs. A withdrawal sends funds from the exchange to an external wallet and costs a network fee and confirmation time."
      },
      {
        "q": "Is an internal transfer reversible?",
        "a": "Generally not, so confirm the account and user before sending."
      },
      {
        "q": "Does an internal transfer cost a fee?",
        "a": "It is usually free because no on-chain transaction is made for an internal transfer."
      },
      {
        "q": "How do I withdraw to my own wallet?",
        "a": "Choose withdrawal, enter the external address and network, and confirm."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-cex-negative-balance-margin.html",
        "t": "Why does my exchange account show a negative balance, and how do I clear it?",
        "d": "A negative balance is a debt: margin or futures trading borrowed funds or lost more than the collateral, interest accrued, or a…"
      },
      {
        "h": "/qa/crypto-bybit-order-price-limit-exceeded.html",
        "t": "Why does Bybit say 'Order price is not within the price limit' or reject my limit order?",
        "d": "Bybit rejects a limit price that sits too far from the mark price, has the wrong tick size or breaks the instrument's quantity step, and…"
      }
    ]
  },
  {
    "slug": "crypto-cex-same-address-different-networks",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does the exchange give a different deposit address for each network?",
    "shortQ": "The same asset can exist on several chains, such as USDT on Ethereum, Tron, Solana and BSC, and each network has its own address format and wallet, so the exchange gives a separate deposit address per network. Sending an asset on a different network to an address that belongs to another chain can result in the funds not arriving or becoming unrecoverable.",
    "title": "Why Deposit Addresses Differ by Network | AutoCat",
    "desc": "The same asset can exist on several chains, such as USDT on Ethereum, Tron, Solana and BSC, and each network has its own address format and wallet, so the exchange gives a separate deposit address…",
    "keywords": "crypto cex same address different, cex · deposits & withdrawals, why does the exchange give a different deposit address for each network",
    "lede": "Each blockchain has its own address and deposit contract, so the network you pick determines which address receives the funds.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "The same asset can exist on several chains, such as USDT on Ethereum, Tron, Solana and BSC, and each network has its own address format and wallet, so the exchange gives a separate deposit address per network."
      },
      {
        "b": "Common trigger.",
        "t": "The user copied the ERC-20 address but sent on the BSC network and the deposit was not credited."
      },
      {
        "b": "What fixes it.",
        "t": "Select the network in the withdrawal form first, then copy the matching deposit address."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Each blockchain has its own address and deposit contract, so the network you pick determines which address receives the funds."
        ],
        "code": {
          "lines": [
            "USDT-TRC20 address != USDT-ERC20 address != USDT-SPL address",
            "// send on the network you selected in the withdrawal form",
            "// mismatch -> wrong network risk"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user copied the ERC-20 address but sent on the BSC network and the deposit was not credited.",
          "The address looked similar but belonged to a different chain and the funds went to an unusable destination.",
          "The exchange listed several USDT networks and the user picked the wrong one."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Select the network in the withdrawal form first, then copy the matching deposit address.",
          "Send a small test amount on an unfamiliar network first.",
          "Check the address's chain with the wallet or explorer before sending a large amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the exchange give a different deposit address for each network?",
        "a": "The same asset can exist on several chains, such as USDT on Ethereum, Tron, Solana and BSC, and each network has its own address format and wallet, so the exchange gives a separate deposit address per network. Sending an asset on a different network to an address that belongs to another chain can result in the funds not arriving or becoming unrecoverable."
      },
      {
        "q": "Can a wrong network deposit be recovered?",
        "a": "Sometimes with support help if the exchange controls the receiving address, otherwise not."
      },
      {
        "q": "Why does the address format differ?",
        "a": "Different blockchains use different address encodings and account models."
      },
      {
        "q": "Is one network cheaper?",
        "a": "Fees differ, with L2s and Solana often cheaper than Ethereum."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchops-solana-pay-transfer-request-url.html",
        "t": "What is in a Solana Pay transfer request URL?",
        "d": "A Solana Pay transfer request is a URL like solana:RECIPIENT?amount=...&spl-token=...&reference=...&label=...&message=...&memo=... The…"
      },
      {
        "h": "/qa/crypto-exchops-coinbase-onramp-fiat-usdc-base.html",
        "t": "How does Coinbase Onramp move a user from fiat to USDC on Base?",
        "d": "Coinbase Onramp lets partner apps send users through Coinbase's fiat on-ramp flow: the user enters an amount, chooses a payment method such…"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-fee-changes",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does the withdrawal fee change from time to time?",
    "shortQ": "The withdrawal fee usually tracks the network's transaction fee plus the exchange's fixed margin, so it rises when the chain is congested and falls when it is quiet, and the exchange updates it from time to time. Some exchanges charge a flat fee that is above the network cost during quiet periods and absorb the difference during busy ones.",
    "title": "Why Withdrawal Fees Change | AutoCat",
    "desc": "The withdrawal fee usually tracks the network's transaction fee plus the exchange's fixed margin, so it rises when the chain is congested and falls when it is quiet, and the exchange updates it from…",
    "keywords": "crypto cex withdrawal fee changes, cex · deposits & withdrawals, why does the withdrawal fee change from time to time",
    "lede": "Withdrawal fees reflect network costs and the exchange's margin, so they change with congestion and the exchange's pricing policy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The withdrawal fee usually tracks the network's transaction fee plus the exchange's fixed margin, so it rises when the chain is congested and falls when it is quiet, and the exchange updates it from time to time."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal fee doubled during a busy period on Ethereum."
      },
      {
        "b": "The fix.",
        "t": "Check the withdrawal fee at the moment of withdrawal and compare it with the network's current cost."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Withdrawal fees reflect network costs and the exchange's margin, so they change with congestion and the exchange's pricing policy."
        ],
        "code": {
          "lines": [
            "withdrawalFee ~ networkFee + exchange margin",
            "// congested chain -> higher fee",
            "// compare fee with network cost before withdrawing small amounts"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdrawal fee doubled during a busy period on Ethereum.",
          "The user withdrew a small amount and the fee was a large percentage of it.",
          "The exchange lowered the fee after the network calmed down."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the withdrawal fee at the moment of withdrawal and compare it with the network's current cost.",
          "For small amounts, consider withdrawing a cheaper network or accumulating first.",
          "Compare withdrawal fees across exchanges for the same asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the withdrawal fee change from time to time?",
        "a": "The withdrawal fee usually tracks the network's transaction fee plus the exchange's fixed margin, so it rises when the chain is congested and falls when it is quiet, and the exchange updates it from time to time. Some exchanges charge a flat fee that is above the network cost during quiet periods and absorb the difference during busy ones."
      },
      {
        "q": "Is the fee the same for all assets?",
        "a": "No, each asset and network has its own fee, tied to its network cost."
      },
      {
        "q": "Can the fee be refunded?",
        "a": "No, the withdrawal fee is charged when the withdrawal is processed and is not refunded."
      },
      {
        "q": "Why is my withdrawal small but the fee high?",
        "a": "The withdrawal fee has a minimum per network regardless of the amount you withdraw."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchops-bybit-110043-leverage-not-modified.html",
        "t": "Why does Bybit return 110043 when setting leverage?",
        "d": "Bybit 110043 leverage not modified means the leverage value you sent is already the current leverage for that symbol, so nothing changed…"
      },
      {
        "h": "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html",
        "t": "Why does Kraken hold my USD deposit or withdrawal for 7 days after an ACH transfer?",
        "d": "ACH deposits are reversible for several days, so Kraken holds the USD and withdrawal availability until the bank transfer clears — commonly…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-address-rotates",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does my deposit address change for each deposit?",
    "shortQ": "Some exchanges, especially account-based custody providers, generate a fresh deposit address per user or per deposit for privacy and tracking, while older addresses usually stay valid for the same user. A rotated address still credits your account, and you should always copy the current one from the exchange rather than reusing an old screenshot.",
    "title": "Why Deposit Addresses Rotate | AutoCat",
    "desc": "Some exchanges, especially account-based custody providers, generate a fresh deposit address per user or per deposit for privacy and tracking, while older addresses usually stay valid for the same…",
    "keywords": "crypto cex deposit address rotates, cex · deposits & withdrawals, why does my deposit address change for each deposit",
    "lede": "Address rotation separates deposits by user or request, and old addresses may stay valid but the current displayed address is the safe one to use.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Some exchanges, especially account-based custody providers, generate a fresh deposit address per user or per deposit for privacy and tracking, while older addresses usually stay valid for the same user."
      },
      {
        "b": "Why it happens.",
        "t": "The user sent to an old address from a screenshot and the deposit still credited but was delayed."
      },
      {
        "b": "What to do.",
        "t": "Copy the address from the exchange's deposit page each time."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Address rotation separates deposits by user or request, and old addresses may stay valid but the current displayed address is the safe one to use."
        ],
        "code": {
          "lines": [
            "// deposit page shows a fresh address per request",
            "old address may still credit same account",
            "// always copy from the exchange page"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent to an old address from a screenshot and the deposit still credited but was delayed.",
          "The exchange had invalidated old addresses and the deposit sent to an old one did not credit.",
          "The new address was for a different network than the user expected."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Copy the address from the exchange's deposit page each time.",
          "Do not reuse addresses from old screenshots or docs.",
          "Check the network of the fresh address before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my deposit address change for each deposit?",
        "a": "Some exchanges, especially account-based custody providers, generate a fresh deposit address per user or per deposit for privacy and tracking, while older addresses usually stay valid for the same user. A rotated address still credits your account, and you should always copy the current one from the exchange rather than reusing an old screenshot."
      },
      {
        "q": "Do old addresses still work?",
        "a": "Often yes for the same account, but the exchange's terms may retire them after a period."
      },
      {
        "q": "Is the address tied to my account?",
        "a": "In shared-address systems the address plus memo identifies you; with unique addresses the address alone does."
      },
      {
        "q": "Why rotate addresses?",
        "a": "It improves privacy and lets the exchange track deposits per user more cleanly."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "What fees does MoonPay charge for a card crypto purchase?",
        "d": "MoonPay's fee is not a single fixed rate: the quote before checkout includes a service fee or spread built into the exchange rate plus a…"
      },
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to a…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-from-smart-contract",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why does an exchange reject a deposit sent from a smart contract?",
    "shortQ": "Many exchanges only credit deposits made by a regular wallet transaction and reject or need manual review for deposits sent from smart contracts, multisigs or contract wallets, because their monitoring cannot always attribute the sender. If you use a smart account or multisig, send to the exchange from a standard EOA through an intermediate wallet.",
    "title": "Smart Contract Deposit Rejected by Exchange | AutoCat",
    "desc": "Many exchanges only credit deposits made by a regular wallet transaction and reject or need manual review for deposits sent from smart contracts, multisigs or contract wallets, because their…",
    "keywords": "crypto cex deposit from smart, cex · deposits & withdrawals, why does an exchange reject a deposit sent from a smart contract",
    "lede": "Exchange deposit monitoring is built around standard wallet transactions, and contract-originated transfers can fall outside the automatic credit path.",
    "short": [
      {
        "b": "In short.",
        "t": "Many exchanges only credit deposits made by a regular wallet transaction and reject or need manual review for deposits sent from smart contracts, multisigs or contract wallets, because their monitoring cannot always attribute the sender."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent USDC from a Safe multisig to the exchange and the deposit was held for review."
      },
      {
        "b": "How to resolve it.",
        "t": "Send to exchanges from a standard externally owned wallet when possible."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Exchange deposit monitoring is built around standard wallet transactions, and contract-originated transfers can fall outside the automatic credit path."
        ],
        "code": {
          "lines": [
            "contract wallet / multisig -> exchange deposit -> manual review or rejection",
            "// use an EOA in between for exchange deposits"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent USDC from a Safe multisig to the exchange and the deposit was held for review.",
          "A smart account deposit was rejected and had to be returned manually.",
          "The exchange could not link the contract sender to the account and asked for proof."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Send to exchanges from a standard externally owned wallet when possible.",
          "If the deposit was held, contact support with the transaction hash and sender details.",
          "Check the exchange's deposit rules for contract wallets before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an exchange reject a deposit sent from a smart contract?",
        "a": "Many exchanges only credit deposits made by a regular wallet transaction and reject or need manual review for deposits sent from smart contracts, multisigs or contract wallets, because their monitoring cannot always attribute the sender. If you use a smart account or multisig, send to the exchange from a standard EOA through an intermediate wallet."
      },
      {
        "q": "Does every exchange reject contract deposits?",
        "a": "No, some exchanges accept contract deposits while others hold them for manual review."
      },
      {
        "q": "What about a smart account from an EIP-7702 delegation?",
        "a": "The account may appear as having contract code, so the same caution applies."
      },
      {
        "q": "Can the deposit be returned?",
        "a": "If the deposit is rejected, support usually returns the funds to the sender minus a fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchops-binance-1102-mandatory-param.html",
        "t": "Why does Binance return -1102 mandatory parameter missing or malformed?",
        "d": "Binance returns -1102 when a required parameter for the endpoint is missing, empty or malformed, or when a parameter name is wrong. The…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51010-account-mode-unsupported.html",
        "t": "Why does OKX return 51010 account mode does not support this operation?",
        "d": "OKX 51010 means your account mode does not allow the operation: for example an order type, instrument or endpoint is not available in…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-address-history",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "How do I find my old deposit addresses on an exchange?",
    "shortQ": "Exchange deposit pages usually have a history or a list of generated addresses, and the transaction history shows incoming deposits by asset and network with their addresses and memos. If an exchange rotated your address and you need the old one, the deposit history and the address list are where to look, and support can confirm whether an old address is still valid.",
    "title": "Find Old Deposit Addresses and History | AutoCat",
    "desc": "Exchange deposit pages usually have a history or a list of generated addresses, and the transaction history shows incoming deposits by asset and network with their addresses and memos.",
    "keywords": "crypto cex deposit address history, cex · deposits & withdrawals, how do i find my old deposit addresses on an exchange",
    "lede": "Deposit history and the address management page record addresses used previously so you can trace or reuse them correctly.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Exchange deposit pages usually have a history or a list of generated addresses, and the transaction history shows incoming deposits by asset and network with their addresses and memos."
      },
      {
        "b": "Common trigger.",
        "t": "The user needed the old memo and found it in the deposit history."
      },
      {
        "b": "What fixes it.",
        "t": "Check the deposit history and address list for previous addresses and memos."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Deposit history and the address management page record addresses used previously so you can trace or reuse them correctly."
        ],
        "code": {
          "lines": [
            "exchange -> deposit -> address history / manage addresses",
            "transaction history -> filter by asset/network",
            "// support can confirm whether an old address is still valid"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user needed the old memo and found it in the deposit history.",
          "The old address had been retired and support confirmed it was no longer valid.",
          "The transaction was on a network not shown in the filtered history."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the deposit history and address list for previous addresses and memos.",
          "Ask support whether an old address is still valid before using it.",
          "Save your addresses and memos in your own records for future deposits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find my old deposit addresses on an exchange?",
        "a": "Exchange deposit pages usually have a history or a list of generated addresses, and the transaction history shows incoming deposits by asset and network with their addresses and memos. If an exchange rotated your address and you need the old one, the deposit history and the address list are where to look, and support can confirm whether an old address is still valid."
      },
      {
        "q": "Are old addresses still valid?",
        "a": "It depends on the exchange and the chain; support can confirm."
      },
      {
        "q": "Can I see memos in the deposit history?",
        "a": "Yes, the history usually records the memo or tag used for each deposit."
      },
      {
        "q": "Does the history show deposits that were not credited?",
        "a": "Usually pending or uncredited deposits appear in the history or in support records."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-exchops-coinbase-advanced-trade-insufficient-fund.html",
        "t": "Why does Coinbase Advanced Trade reject an order with INSUFFICIENT_FUND?",
        "d": "Coinbase Advanced Trade returns INSUFFICIENT_FUND when the account lacks enough available balance of the currency the order needs: quote…"
      },
      {
        "h": "/qa/crypto-exchops-bank-card-declined-buying-crypto.html",
        "t": "Why was my debit card declined when buying crypto?",
        "d": "Cards often decline crypto purchases because the issuer blocks crypto merchants (category code 6051 or crypto MCC), 3DS or SCA…"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-cancel-pending",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Can I cancel a pending withdrawal on an exchange?",
    "shortQ": "A withdrawal that is still pending and has not been broadcast can sometimes be cancelled from the withdrawal status page, while one already sent to the blockchain cannot be reversed and must be recovered through the recipient or support. The window to cancel is short and depends on the exchange's processing.",
    "title": "Cancel a Pending Withdrawal: Options | AutoCat",
    "desc": "A withdrawal that is still pending and has not been broadcast can sometimes be cancelled from the withdrawal status page, while one already sent to the blockchain cannot be reversed and must be…",
    "keywords": "crypto cex withdrawal cancel pending, cex · deposits & withdrawals, can i cancel a pending withdrawal on an exchange",
    "lede": "Cancellation is only possible before the exchange broadcasts the transaction, after which the chain transaction is final from the exchange's side.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A withdrawal that is still pending and has not been broadcast can sometimes be cancelled from the withdrawal status page, while one already sent to the blockchain cannot be reversed and must be recovered through the recipient or support."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal was already broadcast and the cancel option was gone."
      },
      {
        "b": "The fix.",
        "t": "Check the withdrawal status page for a cancel option right after submitting."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Cancellation is only possible before the exchange broadcasts the transaction, after which the chain transaction is final from the exchange's side."
        ],
        "code": {
          "lines": [
            "pending (not broadcast) -> cancel button on status page",
            "broadcast/sent -> no cancel; contact recipient or support",
            "// email or 2FA confirmation may be needed to cancel"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdrawal was already broadcast and the cancel option was gone.",
          "The cancel was clicked after the processing timeout and the withdrawal went through.",
          "The exchange had no cancel option and support could not reverse it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the withdrawal status page for a cancel option right after submitting.",
          "If the transaction is already on chain, contact the destination or exchange support.",
          "Verify the address and network before confirming to avoid needing a cancel."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I cancel a pending withdrawal on an exchange?",
        "a": "A withdrawal that is still pending and has not been broadcast can sometimes be cancelled from the withdrawal status page, while one already sent to the blockchain cannot be reversed and must be recovered through the recipient or support. The window to cancel is short and depends on the exchange's processing."
      },
      {
        "q": "Is a broadcast withdrawal reversible?",
        "a": "No, an on-chain transaction cannot be reversed by the exchange."
      },
      {
        "q": "What if the withdrawal went to the wrong address?",
        "a": "It is unrecoverable unless the recipient or exchange support returns the funds to you."
      },
      {
        "q": "Does cancelling cost a fee?",
        "a": "Usually no fee is charged if the withdrawal was cancelled before it was processed."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "What does Kraken EOrder:Insufficient funds mean?",
        "d": "Kraken EOrder:Insufficient funds means the account does not have enough available balance of the required asset to place or modify the…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1103-unknown-param.html",
        "t": "Why does Binance reject a request with -1103 unknown parameter?",
        "d": "Binance -1103 UNKNOWN_PARAM means your request included a parameter that the endpoint does not recognize. Common causes are using a…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-pending-after-confirmations",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why is my deposit still pending after it has confirmations?",
    "shortQ": "A deposit can show pending after the required confirmations because the exchange's credit job runs periodically, because a memo or tag is missing, or because the deposit triggered a risk review. If the transaction is confirmed on chain and the exchange has the right memo, wait for the next credit cycle and contact support if it does not resolve.",
    "title": "Deposit Pending After Confirmations | AutoCat",
    "desc": "A deposit can show pending after the required confirmations because the exchange's credit job runs periodically, because a memo or tag is missing, or because the deposit triggered a risk review.",
    "keywords": "crypto cex deposit pending after, cex · deposits & withdrawals, why is my deposit still pending after it has confirmations",
    "lede": "Confirmations are a prerequisite, not the last step: the exchange must also match the deposit to a user and run its crediting process.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A deposit can show pending after the required confirmations because the exchange's credit job runs periodically, because a memo or tag is missing, or because the deposit triggered a risk review."
      },
      {
        "b": "Why it happens.",
        "t": "The deposit was confirmed on chain but the exchange's credit job ran on a schedule and credited it later."
      },
      {
        "b": "What to do.",
        "t": "Verify the transaction is confirmed on an explorer and that the memo was included."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Confirmations are a prerequisite, not the last step: the exchange must also match the deposit to a user and run its crediting process."
        ],
        "code": {
          "lines": [
            "on-chain confirmed -> exchange matching -> credit",
            "// pending causes: batch job, missing memo, risk review",
            "// check tx hash on explorer first"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The deposit was confirmed on chain but the exchange's credit job ran on a schedule and credited it later.",
          "The memo was missing and the deposit needed manual matching.",
          "The risk system held a large first-time deposit for review."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the transaction is confirmed on an explorer and that the memo was included.",
          "Wait for the exchange's credit cycle and check the deposit history.",
          "Contact support with the transaction hash if it stays pending."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my deposit still pending after it has confirmations?",
        "a": "A deposit can show pending after the required confirmations because the exchange's credit job runs periodically, because a memo or tag is missing, or because the deposit triggered a risk review. If the transaction is confirmed on chain and the exchange has the right memo, wait for the next credit cycle and contact support if it does not resolve."
      },
      {
        "q": "Is my deposit lost?",
        "a": "No, the deposit is on chain and the exchange can match and credit it."
      },
      {
        "q": "How long can manual review take?",
        "a": "Manual review usually takes hours to a day depending on the exchange's workload."
      },
      {
        "q": "What if the memo was missing?",
        "a": "Support can match the deposit manually, often with a recovery fee deducted."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer:…"
      },
      {
        "h": "/qa/crypto-exchops-kraken-eorder-insufficient-funds.html",
        "t": "What does Kraken EOrder:Insufficient funds mean?",
        "d": "Kraken EOrder:Insufficient funds means the account does not have enough available balance of the required asset to place or modify the…"
      }
    ]
  },
  {
    "slug": "crypto-cex-fiat-deposit-processing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why hasn't my fiat deposit been credited to the exchange yet?",
    "shortQ": "Fiat deposits go through banks and payment rails, so they depend on bank business hours, the depositor's name matching the account name, and the exchange's payment partner processing times. A bank transfer sent after cutoff or on a weekend can take until the next business day, and a name mismatch can return it.",
    "title": "Fiat Deposit Not Credited Yet: Why | AutoCat",
    "desc": "Fiat deposits go through banks and payment rails, so they depend on bank business hours, the depositor's name matching the account name, and the exchange's payment partner processing times.",
    "keywords": "crypto cex fiat deposit processing, cex · deposits & withdrawals, why hasn't my fiat deposit been credited to the exchange yet",
    "lede": "Fiat deposits are not instant on-chain transfers; they wait for banking rails and must match the account name.",
    "short": [
      {
        "b": "In short.",
        "t": "Fiat deposits go through banks and payment rails, so they depend on bank business hours, the depositor's name matching the account name, and the exchange's payment partner processing times."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent a bank transfer on a Friday evening and it credited on Monday."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the deposit reference or memo required by the exchange's fiat flow."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Fiat deposits are not instant on-chain transfers; they wait for banking rails and must match the account name."
        ],
        "code": {
          "lines": [
            "fiat transfer -> bank/partner processing -> exchange credit",
            "// delays: weekend, cutoff, name mismatch, bank hold",
            "// check the deposit reference/memo used"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent a bank transfer on a Friday evening and it credited on Monday.",
          "The sender name did not match the exchange account name and the transfer was returned.",
          "The deposit reference code was missing and the payment partner could not match it."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the deposit reference or memo required by the exchange's fiat flow.",
          "Make sure the bank account name matches the verified exchange account.",
          "Expect business-day processing for bank transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why hasn't my fiat deposit been credited to the exchange yet?",
        "a": "Fiat deposits go through banks and payment rails, so they depend on bank business hours, the depositor's name matching the account name, and the exchange's payment partner processing times. A bank transfer sent after cutoff or on a weekend can take until the next business day, and a name mismatch can return it."
      },
      {
        "q": "Are fiat deposits instant?",
        "a": "Some payment methods are, but bank transfers usually take business hours or days."
      },
      {
        "q": "What if the name does not match?",
        "a": "The transfer can be rejected or returned by the bank or the exchange."
      },
      {
        "q": "Who do I contact?",
        "a": "The exchange's fiat support and your bank if the transfer is delayed."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-okx-withdrawal-suspended-maintenance.html",
        "t": "Why is my OKX withdrawal suspended for maintenance or network congestion?",
        "d": "OKX disables withdrawals for a chain while its wallet or a node is being maintained, and no customer action speeds it up"
      },
      {
        "h": "/qa/crypto-cex-api-signature-timestamp-recvwindow.html",
        "t": "Why does my exchange API fail with timestamp outside recvWindow or invalid signature?",
        "d": "Signed exchange requests fail on time or signature before permissions are checked: the timestamp must be in milliseconds within the venue's…"
      }
    ]
  },
  {
    "slug": "crypto-cex-bank-name-match-withdrawal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why must the bank account name match the exchange account holder?",
    "shortQ": "Anti-money-laundering rules and banking partners require the bank account receiving a fiat withdrawal to be in the same name as the verified exchange account, so sending to a family member or a third party is rejected or frozen. A name mismatch can delay the withdrawal and trigger additional verification.",
    "title": "Bank Name Matching: Why It Matters | AutoCat",
    "desc": "Anti-money-laundering rules and banking partners require the bank account receiving a fiat withdrawal to be in the same name as the verified exchange account, so sending to a family member or a third…",
    "keywords": "crypto cex bank name match, cex · deposits & withdrawals, why must the bank account name match the exchange account holder",
    "lede": "Name matching ties the withdrawn fiat to the verified person and prevents the exchange from being used to move funds for others.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Anti-money-laundering rules and banking partners require the bank account receiving a fiat withdrawal to be in the same name as the verified exchange account, so sending to a family member or a third party is rejected or frozen."
      },
      {
        "b": "Common trigger.",
        "t": "The user tried to withdraw to their spouse's bank account and the withdrawal was rejected."
      },
      {
        "b": "What fixes it.",
        "t": "Use a bank account in the same legal name as the exchange account."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Name matching ties the withdrawn fiat to the verified person and prevents the exchange from being used to move funds for others."
        ],
        "code": {
          "lines": [
            "withdraw fiat -> bank account holder name == KYC name",
            "// mismatch -> rejected / held / returned",
            "// some exchanges allow a joint or family account after extra verification"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user tried to withdraw to their spouse's bank account and the withdrawal was rejected.",
          "A name mismatch triggered a source of funds request and a delay.",
          "The account nickname differed from the legal name and the bank rejected the transfer."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a bank account in the same legal name as the exchange account.",
          "Check whether the exchange allows third-party accounts under specific conditions.",
          "Avoid changing your legal name details without updating KYC first."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why must the bank account name match the exchange account holder?",
        "a": "Anti-money-laundering rules and banking partners require the bank account receiving a fiat withdrawal to be in the same name as the verified exchange account, so sending to a family member or a third party is rejected or frozen. A name mismatch can delay the withdrawal and trigger additional verification."
      },
      {
        "q": "Can I withdraw to a friend's account?",
        "a": "Usually no, third-party bank accounts are typically rejected."
      },
      {
        "q": "What if my name changed?",
        "a": "Update your KYC with the supporting documents before requesting the withdrawal."
      },
      {
        "q": "Are joint accounts allowed?",
        "a": "Some exchanges allow joint accounts after additional verification documents."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large exchange deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "How does a RedotPay crypto card work, and why does it require KYC?",
        "d": "RedotPay issues Visa cards funded by crypto: you complete KYC with an ID and selfie, then top up the card with supported crypto such as…"
      }
    ]
  },
  {
    "slug": "crypto-cex-deposit-fee-free",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Do exchanges charge a fee for crypto deposits?",
    "shortQ": "Most exchanges do not charge a fee for crypto deposits, though they pass along no network fee because the sender pays the network fee when sending the transaction. Some exchanges or certain assets may still have a minimum deposit or a conversion fee when the asset is converted, which is different from a deposit fee.",
    "title": "Crypto Deposit Fees on Exchanges | AutoCat",
    "desc": "Most exchanges do not charge a fee for crypto deposits, though they pass along no network fee because the sender pays the network fee when sending the transaction.",
    "keywords": "crypto cex deposit fee free, cex · deposits & withdrawals, do exchanges charge a fee for crypto deposits",
    "lede": "The sender pays the blockchain network fee, and exchanges usually credit deposits without an extra charge.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most exchanges do not charge a fee for crypto deposits, though they pass along no network fee because the sender pays the network fee when sending the transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The user compared the received amount with the sent amount and saw only the network fee."
      },
      {
        "b": "The fix.",
        "t": "Expect only the network fee when depositing crypto."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The sender pays the blockchain network fee, and exchanges usually credit deposits without an extra charge."
        ],
        "code": {
          "lines": [
            "deposit: network fee paid by sender, exchange fee usually 0",
            "// conversion/instant-buy fees are separate",
            "// check the exchange's fee page for specific assets"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user compared the received amount with the sent amount and saw only the network fee.",
          "An exchange converted the deposit to a different asset and charged a conversion fee.",
          "The deposit was below the minimum and not credited."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Expect only the network fee when depositing crypto.",
          "Check whether the deposit is auto-converted and if a conversion fee applies.",
          "Account for the sender-side network fee when sending small amounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do exchanges charge a fee for crypto deposits?",
        "a": "Most exchanges do not charge a fee for crypto deposits, though they pass along no network fee because the sender pays the network fee when sending the transaction. Some exchanges or certain assets may still have a minimum deposit or a conversion fee when the asset is converted, which is different from a deposit fee."
      },
      {
        "q": "Who pays the network fee?",
        "a": "The sender pays the blockchain network fee when sending the deposit transaction."
      },
      {
        "q": "Is there a deposit fee?",
        "a": "Most exchanges charge no deposit fee for crypto deposits themselves."
      },
      {
        "q": "What about buying crypto with a card?",
        "a": "Card purchases have separate processing fees, not deposit fees."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "How do I read the real reason behind Binance -2010 NEW_ORDER_REJECTED?",
        "d": "Binance -2010 NEW_ORDER_REJECTED is a generic wrapper; the actual reason is in the response message field, such as 'Account has…"
      },
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "What fees does MoonPay charge for a card crypto purchase?",
        "d": "MoonPay's fee is not a single fixed rate: the quote before checkout includes a service fee or spread built into the exchange rate plus a…"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-min-amount",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why is my withdrawal amount below the minimum?",
    "shortQ": "Each asset and network has a minimum withdrawal amount, often set so the withdrawal is larger than the fixed network fee, and the exchange rejects or rounds an amount below it. The minimum can differ per network, so checking the fee and minimum displayed for the selected network explains why a small balance cannot be withdrawn on the cheaper-looking option.",
    "title": "Withdrawal Below Minimum: Why | AutoCat",
    "desc": "Each asset and network has a minimum withdrawal amount, often set so the withdrawal is larger than the fixed network fee, and the exchange rejects or rounds an amount below it.",
    "keywords": "crypto cex withdrawal min amount, cex · deposits & withdrawals, why is my withdrawal amount below the minimum",
    "lede": "The minimum withdrawal is the exchange's floor for the asset and network, usually tied to the fee size.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Each asset and network has a minimum withdrawal amount, often set so the withdrawal is larger than the fixed network fee, and the exchange rejects or rounds an amount below it."
      },
      {
        "b": "Why it happens.",
        "t": "The user's balance was below the minimum withdrawal for Ethereum and could not be moved."
      },
      {
        "b": "What to do.",
        "t": "Check the minimum and fee for the selected network."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The minimum withdrawal is the exchange's floor for the asset and network, usually tied to the fee size."
        ],
        "code": {
          "lines": [
            "minWithdrawal per asset/network",
            "if amount < min -> reject or adjust",
            "// fee may be fixed, so small amounts lose a high %"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user's balance was below the minimum withdrawal for Ethereum and could not be moved.",
          "The amount was just above the minimum but after the fee the net was tiny.",
          "Another network for the same asset had a lower minimum."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the minimum and fee for the selected network.",
          "Compare networks for the asset, since minimums and fees differ.",
          "Accumulate or convert the small balance if withdrawal is not possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my withdrawal amount below the minimum?",
        "a": "Each asset and network has a minimum withdrawal amount, often set so the withdrawal is larger than the fixed network fee, and the exchange rejects or rounds an amount below it. The minimum can differ per network, so checking the fee and minimum displayed for the selected network explains why a small balance cannot be withdrawn on the cheaper-looking option."
      },
      {
        "q": "Is the minimum the same for all networks?",
        "a": "No, each network for an asset can have a different minimum and fee."
      },
      {
        "q": "Does the fee count toward the minimum?",
        "a": "The minimum usually applies to the gross withdrawal amount before the fee."
      },
      {
        "q": "What can I do with a dust balance?",
        "a": "Some exchanges offer a convert small balance feature that turns dust into another asset."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50120-api-permission.html",
        "t": "What does OKX 50120 API key permission insufficient mean?",
        "d": "OKX 50120 means your API key does not have the permission required for that endpoint or action, such as read, trade or withdraw. Check the…"
      }
    ]
  },
  {
    "slug": "crypto-cex-withdrawal-2fa-email-code-missing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Deposits & Withdrawals",
    "question": "Why isn't my withdrawal verification email or code arriving?",
    "shortQ": "A withdrawal verification email can be delayed or blocked by spam filters, an email forwarding rule, a full inbox, or an incorrect email address on the account, and some exchanges rate-limit how often a code can be resent. Check the spam folder, the email address on file, and wait between resends before contacting support.",
    "title": "Withdrawal Code Not Arriving: Causes | AutoCat",
    "desc": "A withdrawal verification email can be delayed or blocked by spam filters, an email forwarding rule, a full inbox, or an incorrect email address on the account, and some exchanges rate-limit how…",
    "keywords": "crypto cex withdrawal 2fa email, cex · deposits & withdrawals, why isn't my withdrawal verification email or code arriving",
    "lede": "The code goes to the email registered on the account, and mail delivery issues or resend limits can keep it from arriving.",
    "short": [
      {
        "b": "In short.",
        "t": "A withdrawal verification email can be delayed or blocked by spam filters, an email forwarding rule, a full inbox, or an incorrect email address on the account, and some exchanges rate-limit how often a code can be resent."
      },
      {
        "b": "Usual trigger.",
        "t": "The email was in the spam folder and the user missed the code."
      },
      {
        "b": "How to resolve it.",
        "t": "Check spam and the exact email address on file before resending."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The code goes to the email registered on the account, and mail delivery issues or resend limits can keep it from arriving."
        ],
        "code": {
          "lines": [
            "check: spam folder, email on file, resend cooldown",
            "// too many resends -> temporary block",
            "// support can verify the email on the account"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The email was in the spam folder and the user missed the code.",
          "The user clicked resend several times and the exchange blocked new codes temporarily.",
          "The email address on the account was an old one the user no longer accessed."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check spam and the exact email address on file before resending.",
          "Wait for the resend cooldown between attempts.",
          "Change the account email through the exchange's secure process if it is outdated."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why isn't my withdrawal verification email or code arriving?",
        "a": "A withdrawal verification email can be delayed or blocked by spam filters, an email forwarding rule, a full inbox, or an incorrect email address on the account, and some exchanges rate-limit how often a code can be resent. Check the spam folder, the email address on file, and wait between resends before contacting support."
      },
      {
        "q": "Can support send the code for me?",
        "a": "Support typically cannot read the code but can check the email on file."
      },
      {
        "q": "Is it the same as the 2FA code?",
        "a": "No, it is a separate email verification step sent for each withdrawal request."
      },
      {
        "q": "Why am I blocked from resending?",
        "a": "Repeated resend requests trigger rate limiting as a security measure by the exchange."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchops-binance-1003-too-many-requests.html",
        "t": "Why does Binance return -1003 TOO_MANY_REQUESTS and how is weight counted?",
        "d": "Binance -1003 means your IP or account exceeded the request weight or rate limit for the interval. Each endpoint has a weight listed in the…"
      },
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card in…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-usdt-tron-sent-to-erc20-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Can I recover USDT sent from Tron to an ERC-20 address?",
    "shortQ": "A Tron USDT transfer to an Ethereum address does not appear on Ethereum, because Tron and Ethereum are different chains with different account encodings; the funds are at a Tron address derived from the same hex form if one exists. Recovery is possible only if the destination is a wallet or exchange that can access the Tron key for that hex address, otherwise it requires contacting the recipient or the exchange support.",
    "title": "USDT Sent on Tron to an ERC-20 Address | AutoCat",
    "desc": "A Tron USDT transfer to an Ethereum address does not appear on Ethereum, because Tron and Ethereum are different chains with different account encodings; the funds are at a Tron address derived from…",
    "keywords": "crypto recovery usdt tron sent, cex · wrong network & recovery, can i recover usdt sent from tron to an erc-20 address",
    "lede": "Sending on the wrong chain means the funds exist on the source chain at an address whose key may or may not be controlled by the recipient.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A Tron USDT transfer to an Ethereum address does not appear on Ethereum, because Tron and Ethereum are different chains with different account encodings; the funds are at a Tron address derived from the same hex form if one exists."
      },
      {
        "b": "Common trigger.",
        "t": "The user selected ERC-20 on the exchange but withdrew to a Tron address and funds were lost in a wrong-route."
      },
      {
        "b": "What fixes it.",
        "t": "Check the network on the sending side matches the destination address chain."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Sending on the wrong chain means the funds exist on the source chain at an address whose key may or may not be controlled by the recipient."
        ],
        "code": {
          "lines": [
            "Tron address (T...) <-> Ethereum address (0x...) map by hex",
            "send on Tron to the 0x-recipient -> funds on Tron chain",
            "// recovery: access the Tron key of that address (exchange/own wallet)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user selected ERC-20 on the exchange but withdrew to a Tron address and funds were lost in a wrong-route.",
          "The deposit went to a Tron address that the destination exchange does not control.",
          "The recipient was a self-custody wallet without the matching Tron key."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the network on the sending side matches the destination address chain.",
          "If both chains are supported by the destination, ask its support about the wrong-network deposit.",
          "For self-custody, only you can recover if you hold the key for the address on the chain where the funds landed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I recover USDT sent from Tron to an ERC-20 address?",
        "a": "A Tron USDT transfer to an Ethereum address does not appear on Ethereum, because Tron and Ethereum are different chains with different account encodings; the funds are at a Tron address derived from the same hex form if one exists. Recovery is possible only if the destination is a wallet or exchange that can access the Tron key for that hex address, otherwise it requires contacting the recipient or the exchange support."
      },
      {
        "q": "Is the USDT on Tron and ERC-20 the same token?",
        "a": "No, they are separate contracts on different chains with their own balances."
      },
      {
        "q": "Can the exchange recover it?",
        "a": "Only if the funds landed in an address the exchange controls on the sending chain."
      },
      {
        "q": "Is this different from sending to a wrong address?",
        "a": "Yes, the address is the recipient's but the chain is wrong, so the key on that chain decides access."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-wrong-network-exchange-info",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "What information does an exchange need to recover a wrong-network deposit?",
    "shortQ": "To attempt a wrong-network recovery, the exchange typically asks for the transaction hash, the sending address, the asset and network actually used, the intended network, the amount and the date, plus the destination address on its platform. Having the transaction hash on the source chain and knowing which wallet or custody provider holds the private keys is essential for any recovery.",
    "title": "Wrong Network Deposit: Info Exchange Needs | AutoCat",
    "desc": "To attempt a wrong-network recovery, the exchange typically asks for the transaction hash, the sending address, the asset and network actually used, the intended network, the amount and the date,…",
    "keywords": "crypto recovery wrong network exchange, cex · wrong network & recovery, what information does an exchange need to recover a wrong-network deposit",
    "lede": "Support must locate the funds on the chain they actually landed on, match them to a user and decide whether they have the keys to move them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To attempt a wrong-network recovery, the exchange typically asks for the transaction hash, the sending address, the asset and network actually used, the intended network, the amount and the date, plus the destination address on its platform."
      },
      {
        "b": "Most common cause.",
        "t": "The ticket lacked the source-chain transaction hash and support could not locate the deposit."
      },
      {
        "b": "The fix.",
        "t": "Collect the transaction hash on the chain actually used and an explorer link."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Support must locate the funds on the chain they actually landed on, match them to a user and decide whether they have the keys to move them."
        ],
        "code": {
          "lines": [
            "ticket fields: txHash, asset, sentNetwork, intendedNetwork, amount, date, destination",
            "// attach explorer link on the chain actually used"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The ticket lacked the source-chain transaction hash and support could not locate the deposit.",
          "The asset was sent from a contract wallet and the sender was not verifiable.",
          "The exchange said the funds were on a chain it does not support and could not recover them."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Collect the transaction hash on the chain actually used and an explorer link.",
          "State the asset, the network used, the intended network and the amount precisely.",
          "Open the ticket as soon as you notice; exchanges have time limits for recovery requests."
        ]
      }
    ],
    "faq": [
      {
        "q": "What information does an exchange need to recover a wrong-network deposit?",
        "a": "To attempt a wrong-network recovery, the exchange typically asks for the transaction hash, the sending address, the asset and network actually used, the intended network, the amount and the date, plus the destination address on its platform. Having the transaction hash on the source chain and knowing which wallet or custody provider holds the private keys is essential for any recovery."
      },
      {
        "q": "Is recovery guaranteed?",
        "a": "No, it depends on whether the exchange controls the address on the chain the funds landed on."
      },
      {
        "q": "Does recovery cost a fee?",
        "a": "Many exchanges charge a manual recovery fee, sometimes a flat or a percentage."
      },
      {
        "q": "How long does it take?",
        "a": "It can take days to weeks; there is no guaranteed review time."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "I sent USDT on the wrong network — can I get it back?",
        "d": "Wrong-network USDT sits at your address on the chain you actually sent it"
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      }
    ]
  },
  {
    "slug": "crypto-recovery-bsc-usdt-to-erc20-exchange-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I sent USDT on BSC to an exchange's ERC-20 deposit address; can it be recovered?",
    "shortQ": "The funds are now on the BNB Smart Chain at the exchange's address, which is a different wallet from its Ethereum wallet, and if the exchange does not use the same key on BSC they may not control it. Many large exchanges can recover wrong-chain deposits to their own addresses when they control the chain, so submit a ticket with the BSC transaction hash and wait for their review.",
    "title": "USDT on BSC Sent to ERC-20 Deposit Address | AutoCat",
    "desc": "The funds are now on the BNB Smart Chain at the exchange's address, which is a different wallet from its Ethereum wallet, and if the exchange does not use the same key on BSC they may not control it.",
    "keywords": "crypto recovery bsc usdt to, cex · wrong network & recovery, i sent usdt on bsc to an exchange's erc-20 deposit address; can it be recovered",
    "lede": "Recovery depends on whether the exchange controls the BSC address that equals its ERC-20 address, which is not guaranteed.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The funds are now on the BNB Smart Chain at the exchange's address, which is a different wallet from its Ethereum wallet, and if the exchange does not use the same key on BSC they may not control it."
      },
      {
        "b": "Why it happens.",
        "t": "The exchange confirmed it does not control that address on BSC and could not recover the deposit."
      },
      {
        "b": "What to do.",
        "t": "Open a support ticket with the BSC transaction hash and the intended ERC-20 network."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Recovery depends on whether the exchange controls the BSC address that equals its ERC-20 address, which is not guaranteed."
        ],
        "code": {
          "lines": [
            "BSC tx -> exchange address (0x...) on BSC chain",
            "// exchange controls it only if it has a BSC wallet at that address",
            "// submit support ticket with txHash and network details"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The exchange confirmed it does not control that address on BSC and could not recover the deposit.",
          "The exchange recovered it after a fee and several days of review.",
          "The sending wallet contract made the deposit hard to attribute."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open a support ticket with the BSC transaction hash and the intended ERC-20 network.",
          "Ask the exchange whether it controls that address on the sending chain.",
          "Always select the network on the sending side to match the deposit address."
        ]
      }
    ],
    "faq": [
      {
        "q": "I sent USDT on BSC to an exchange's ERC-20 deposit address; can it be recovered?",
        "a": "The funds are now on the BNB Smart Chain at the exchange's address, which is a different wallet from its Ethereum wallet, and if the exchange does not use the same key on BSC they may not control it. Many large exchanges can recover wrong-chain deposits to their own addresses when they control the chain, so submit a ticket with the BSC transaction hash and wait for their review."
      },
      {
        "q": "Is the BSC USDT the same token?",
        "a": "No, it is a different contract on BSC even though it is called USDT."
      },
      {
        "q": "Can I recover it myself?",
        "a": "Only if you control the key of that address on BSC, which you do not for an exchange deposit address."
      },
      {
        "q": "Should I send a test first?",
        "a": "Yes, always send a small test on the exact network before a large deposit."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-tokens-to-contract-no-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Can tokens sent to a contract with no withdraw function be recovered?",
    "shortQ": "ERC-20 tokens sent to a contract that has no function to transfer them out are permanently locked, because only the contract itself can move them and its code cannot do so. If the contract has an upgradeable proxy or an owner rescue function, the owner or governance may recover them; otherwise the funds cannot be recovered by anyone.",
    "title": "Tokens Sent to a Contract With No Withdraw | AutoCat",
    "desc": "ERC-20 tokens sent to a contract that has no function to transfer them out are permanently locked, because only the contract itself can move them and its code cannot do so.",
    "keywords": "crypto recovery tokens to contract, cex · wrong network & recovery, can tokens sent to a contract with no withdraw function be recovered",
    "lede": "Token ownership sits in the contract's address, and without code that calls transfer, nobody can move those tokens out.",
    "short": [
      {
        "b": "In short.",
        "t": "ERC-20 tokens sent to a contract that has no function to transfer them out are permanently locked, because only the contract itself can move them and its code cannot do so."
      },
      {
        "b": "Usual trigger.",
        "t": "The user sent USDC to a token contract address instead of a wallet and the funds were stuck."
      },
      {
        "b": "How to resolve it.",
        "t": "Check whether the destination is a wallet or a contract before sending."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Token ownership sits in the contract's address, and without code that calls transfer, nobody can move those tokens out."
        ],
        "code": {
          "lines": [
            "contract balance has no private key",
            "// only the contract's code can call transfer()",
            "// rescue possible if contract has sweep/withdraw or can be upgraded"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user sent USDC to a token contract address instead of a wallet and the funds were stuck.",
          "The contract was immutable and had no rescue function so the token balance was locked.",
          "The contract owner recovered the tokens through a governance call."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check whether the destination is a wallet or a contract before sending.",
          "If you sent to an upgradeable contract, contact the project about a rescue.",
          "Do not send tokens to contract addresses unless the contract explicitly accepts them."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can tokens sent to a contract with no withdraw function be recovered?",
        "a": "ERC-20 tokens sent to a contract that has no function to transfer them out are permanently locked, because only the contract itself can move them and its code cannot do so. If the contract has an upgradeable proxy or an owner rescue function, the owner or governance may recover them; otherwise the funds cannot be recovered by anyone."
      },
      {
        "q": "Does the contract owner have access?",
        "a": "Only if the contract has an owner rescue function or can be upgraded."
      },
      {
        "q": "Are native coins also stuck?",
        "a": "ETH sent to a contract that cannot receive it can also be locked, though some paths exist."
      },
      {
        "q": "Is it recoverable by anyone?",
        "a": "No, without a code path in the contract to call transfer, the tokens cannot move at all."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Why is Binance's withdrawal fee different from the network fee?",
        "d": "An exchange withdrawal fee is a flat amount the venue sets per coin and network, not the live on-chain gas fee: it covers the network fee…"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      }
    ]
  },
  {
    "slug": "crypto-recovery-btc-sent-to-bch-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Can BTC sent to a Bitcoin Cash address be recovered?",
    "shortQ": "Bitcoin and Bitcoin Cash share some address formats and keys, so a BTC sent to a BCH address may be recoverable if the recipient controls the private key and can derive the same key on the Bitcoin network, depending on the address type and how the wallet handles it. Exchange addresses and custody services usually cannot access the BCH account on Bitcoin's chain without special support, so contact support with the transaction details.",
    "title": "BTC Sent to a BCH Address: Recovery | AutoCat",
    "desc": "Bitcoin and Bitcoin Cash share some address formats and keys, so a BTC sent to a BCH address may be recoverable if the recipient controls the private key and can derive the same key on the Bitcoin…",
    "keywords": "crypto recovery btc sent to, cex · wrong network & recovery, can btc sent to a bitcoin cash address be recovered",
    "lede": "Shared key formats make some cross-chain mistakes recoverable by the key holder, while custodial exchanges have to support the chain to help.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Bitcoin and Bitcoin Cash share some address formats and keys, so a BTC sent to a BCH address may be recoverable if the recipient controls the private key and can derive the same key on the Bitcoin network, depending on the address type and how the wallet handles it."
      },
      {
        "b": "Common trigger.",
        "t": "The user sent BTC to a legacy BCH address and recovery required importing the private key in a Bitcoin wallet."
      },
      {
        "b": "What fixes it.",
        "t": "If you hold the BCH private key, try importing it into a Bitcoin wallet to recover."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Shared key formats make some cross-chain mistakes recoverable by the key holder, while custodial exchanges have to support the chain to help."
        ],
        "code": {
          "lines": [
            "same key can derive a BTC and a BCH address (legacy formats)",
            "// recovery: import the BCH key in a BTC wallet",
            "// custodial: support must have the key on the BTC side"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent BTC to a legacy BCH address and recovery required importing the private key in a Bitcoin wallet.",
          "The destination was a Bech32 address and the sending wallet refused the transaction.",
          "The exchange could not recover because it does not hold that address on the Bitcoin chain."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "If you hold the BCH private key, try importing it into a Bitcoin wallet to recover.",
          "For exchange destinations, contact support with the BTC transaction id and the BCH address.",
          "Always check that the address format matches the network you are sending on."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can BTC sent to a Bitcoin Cash address be recovered?",
        "a": "Bitcoin and Bitcoin Cash share some address formats and keys, so a BTC sent to a BCH address may be recoverable if the recipient controls the private key and can derive the same key on the Bitcoin network, depending on the address type and how the wallet handles it. Exchange addresses and custody services usually cannot access the BCH account on Bitcoin's chain without special support, so contact support with the transaction details."
      },
      {
        "q": "Are SegWit addresses recoverable this way?",
        "a": "Bech32 addresses are specific to a chain and cannot be used across them."
      },
      {
        "q": "Is the transaction lost?",
        "a": "The coins exist on the Bitcoin chain at an address; access depends on the key."
      },
      {
        "q": "Can exchanges help?",
        "a": "Only if the exchange controls the corresponding key on the sending chain."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-bep20-erc20-binance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "How does Binance handle BEP-20 tokens sent to an ERC-20 address?",
    "shortQ": "If a BEP-20 token was sent to your Binance ERC-20 deposit address, the funds are on BNB Smart Chain at an address Binance uses, so Binance can usually recover them through its wrong-chain deposit process with a fee. You submit the deposit notification with the BSC transaction hash, and recovery takes some time and is subject to Binance's terms.",
    "title": "Binance BEP-20 to ERC-20 Deposit Recovery | AutoCat",
    "desc": "If a BEP-20 token was sent to your Binance ERC-20 deposit address, the funds are on BNB Smart Chain at an address Binance uses, so Binance can usually recover them through its wrong-chain deposit…",
    "keywords": "crypto recovery bep20 erc20 binance, cex · wrong network & recovery, how does binance handle bep-20 tokens sent to an erc-20 address",
    "lede": "Binance controls the corresponding address on many chains, which is why it can recover wrong-chain deposits to its own addresses in many cases.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If a BEP-20 token was sent to your Binance ERC-20 deposit address, the funds are on BNB Smart Chain at an address Binance uses, so Binance can usually recover them through its wrong-chain deposit process with a fee."
      },
      {
        "b": "Most common cause.",
        "t": "The deposit was on BSC to an ERC-20 address and Binance recovered it for a fee."
      },
      {
        "b": "The fix.",
        "t": "Open the exchange's wrong-network deposit form with the BSC transaction hash promptly."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Binance controls the corresponding address on many chains, which is why it can recover wrong-chain deposits to its own addresses in many cases."
        ],
        "code": {
          "lines": [
            "BSC tx -> Binance 0x deposit address",
            "// Binance support: wrong-network deposit recovery form",
            "// fee charged; not guaranteed for every asset/chain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The deposit was on BSC to an ERC-20 address and Binance recovered it for a fee.",
          "The token was not listed on Binance and the recovery result was different.",
          "The user did not submit the deposit notice in time and the recovery took longer."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the exchange's wrong-network deposit form with the BSC transaction hash promptly.",
          "Check whether the token and chain are supported for recovery.",
          "Expect a fee and a processing time; follow up with support if no response."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Binance handle BEP-20 tokens sent to an ERC-20 address?",
        "a": "If a BEP-20 token was sent to your Binance ERC-20 deposit address, the funds are on BNB Smart Chain at an address Binance uses, so Binance can usually recover them through its wrong-chain deposit process with a fee. You submit the deposit notification with the BSC transaction hash, and recovery takes some time and is subject to Binance's terms."
      },
      {
        "q": "Does Binance recover every wrong-network deposit?",
        "a": "No, it depends on whether it controls the address on that chain and supports the asset."
      },
      {
        "q": "Is there a fee?",
        "a": "Yes, manual recovery usually has a fee set by the exchange, sometimes a flat amount or a percentage."
      },
      {
        "q": "How long does it take?",
        "a": "It can take days to weeks depending on the exchange's review and the chain involved."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-usdc-solana-to-ethereum-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Can USDC sent on Solana be recovered if it went to an Ethereum address?",
    "shortQ": "Solana and Ethereum use different address encodings, so a USDC transfer on Solana needs a valid Solana address and cannot be sent to a 0x Ethereum address from a Solana wallet. If the destination exchange or wallet generated a Solana address for you, the funds exist on Solana and only a party controlling that Solana address can move them; a mix-up between chains is usually a selection error at the sending exchange.",
    "title": "USDC Solana to Ethereum Address Recovery | AutoCat",
    "desc": "Solana and Ethereum use different address encodings, so a USDC transfer on Solana needs a valid Solana address and cannot be sent to a 0x Ethereum address from a Solana wallet.",
    "keywords": "crypto recovery usdc solana to, cex · wrong network & recovery, can usdc sent on solana be recovered if it went to an ethereum address",
    "lede": "Address formats differ, so a Solana USDC transfer lands at a Solana account, and recovery depends on who controls that account's key.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Solana and Ethereum use different address encodings, so a USDC transfer on Solana needs a valid Solana address and cannot be sent to a 0x Ethereum address from a Solana wallet."
      },
      {
        "b": "Why it happens.",
        "t": "The user picked Solana network in the exchange but pasted an Ethereum address and the withdrawal form rejected it or the funds were sent to an option."
      },
      {
        "b": "What to do.",
        "t": "Check the address format matches the selected network before withdrawing."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "Address formats differ, so a Solana USDC transfer lands at a Solana account, and recovery depends on who controls that account's key."
        ],
        "code": {
          "lines": [
            "Solana address: base58, no 0x prefix",
            "Ethereum address: 0x hex",
            "// exchange withdrawal form: network must match the address",
            "// USDC mint on Solana != USDC contract on Ethereum"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user picked Solana network in the exchange but pasted an Ethereum address and the withdrawal form rejected it or the funds were sent to an option.",
          "The Solana address was a valid one but belonged to another user and the funds were not recoverable.",
          "The withdrawal went to an exchange's Solana address without the memo and needed support."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the address format matches the selected network before withdrawing.",
          "For exchange withdrawals on Solana, also check whether a memo is required.",
          "If sending to self-custody, verify the Solana wallet address in the wallet itself."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can USDC sent on Solana be recovered if it went to an Ethereum address?",
        "a": "Solana and Ethereum use different address encodings, so a USDC transfer on Solana needs a valid Solana address and cannot be sent to a 0x Ethereum address from a Solana wallet. If the destination exchange or wallet generated a Solana address for you, the funds exist on Solana and only a party controlling that Solana address can move them; a mix-up between chains is usually a selection error at the sending exchange."
      },
      {
        "q": "Is USDC on Solana the same as Ethereum USDC?",
        "a": "No, they are different tokens on different chains, though both are issued by Circle."
      },
      {
        "q": "Can a 0x address be used on Solana?",
        "a": "No, Solana and Ethereum address formats are incompatible, so the form or wallet rejects a mismatch."
      },
      {
        "q": "What if the exchange accepted it?",
        "a": "It may have sent to a default address; check the destination and contact support."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "What happens if my deposit is below the exchange minimum?",
        "d": "Deposits under the per-coin minimum are not credited, and usually cannot be refunded"
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      }
    ]
  },
  {
    "slug": "crypto-recovery-wrong-l2-bridge-deposit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I sent assets to the wrong L2 bridge or chain; how do I recover?",
    "shortQ": "If you used the bridge contract of a different L2, the transaction went to that chain's bridge and the funds are on the chain the bridge leads to, not necessarily the one you intended; you may still be able to claim them on that chain if you control the recipient address. If the funds went to a bridge contract you did not intend, check the bridge explorer with the transaction hash and contact the bridge team, because recovery depends on the contract's design.",
    "title": "Wrong L2 Bridge Deposit: Recovery | AutoCat",
    "desc": "If you used the bridge contract of a different L2, the transaction went to that chain's bridge and the funds are on the chain the bridge leads to, not necessarily the one you intended; you may still…",
    "keywords": "crypto recovery wrong l2 bridge, cex · wrong network & recovery, i sent assets to the wrong l2 bridge or chain; how do i recover",
    "lede": "A bridge deposit always moves funds to the chain its contract points at, so the wrong bridge means the funds are on the other chain rather than lost.",
    "short": [
      {
        "b": "In short.",
        "t": "If you used the bridge contract of a different L2, the transaction went to that chain's bridge and the funds are on the chain the bridge leads to, not necessarily the one you intended; you may still be able to claim them on that chain if you control the recipient address."
      },
      {
        "b": "Usual trigger.",
        "t": "The user deposited to the Optimism portal for a Base transfer and the funds landed on Optimism at their address."
      },
      {
        "b": "How to resolve it.",
        "t": "Look up the transaction hash in the bridge's explorer to find the actual destination chain."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "A bridge deposit always moves funds to the chain its contract points at, so the wrong bridge means the funds are on the other chain rather than lost."
        ],
        "code": {
          "lines": [
            "txHash -> bridge explorer -> destination chain and recipient",
            "// if recipient is your address on the other chain: claim there",
            "// if sent to a wrong contract: contact bridge support"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user deposited to the Optimism portal for a Base transfer and the funds landed on Optimism at their address.",
          "The bridge contract was wrong and the funds went to a contract without a claim path.",
          "The destination chain claim needed a proof and the user had not saved the transaction hash."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look up the transaction hash in the bridge's explorer to find the actual destination chain.",
          "If the recipient address on that chain is yours, claim the funds there.",
          "Contact the bridge team with the transaction hash if the funds are at a contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "I sent assets to the wrong L2 bridge or chain; how do I recover?",
        "a": "If you used the bridge contract of a different L2, the transaction went to that chain's bridge and the funds are on the chain the bridge leads to, not necessarily the one you intended; you may still be able to claim them on that chain if you control the recipient address. If the funds went to a bridge contract you did not intend, check the bridge explorer with the transaction hash and contact the bridge team, because recovery depends on the contract's design."
      },
      {
        "q": "Are the funds lost?",
        "a": "Usually they are on the chain the bridge leads to and claimable by the recipient."
      },
      {
        "q": "Does the wrong bridge have a refund?",
        "a": "Depends on the bridge contract; some have refund paths, others do not."
      },
      {
        "q": "Do I need to pay gas on the destination?",
        "a": "Yes, claiming or moving the funds on the destination chain needs gas on that chain."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-op-stack-bridge-wrong-chain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "What happens if I bridge to the wrong OP Stack chain?",
    "shortQ": "Each OP Stack chain has its own bridge contracts and portal on Ethereum, and a deposit sent to the wrong chain's contract credits the corresponding address on that chain rather than the one you wanted. The funds are still claimable by the same Ethereum address on the other chain, so you can move them from there using that chain's own bridge, paying gas on that chain.",
    "title": "Bridging to the Wrong OP Stack Chain | AutoCat",
    "desc": "Each OP Stack chain has its own bridge contracts and portal on Ethereum, and a deposit sent to the wrong chain's contract credits the corresponding address on that chain rather than the one you…",
    "keywords": "crypto recovery op stack bridge, cex · wrong network & recovery, what happens if i bridge to the wrong op stack chain",
    "lede": "The bridge pairs each L2 with its own L1 contracts, so the deposit arrives on the chain whose contract received it, at your same address.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Each OP Stack chain has its own bridge contracts and portal on Ethereum, and a deposit sent to the wrong chain's contract credits the corresponding address on that chain rather than the one you wanted."
      },
      {
        "b": "Common trigger.",
        "t": "The user bridged from Ethereum to Base using Optimism's contract and the funds arrived on Optimism."
      },
      {
        "b": "What fixes it.",
        "t": "Check which chain the bridge contract belongs to before depositing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The bridge pairs each L2 with its own L1 contracts, so the deposit arrives on the chain whose contract received it, at your same address."
        ],
        "code": {
          "lines": [
            "deposit to wrong L2's bridge -> funds on that L2 at your address",
            "// next step: bridge from that L2 to the intended chain",
            "// requires gas on the wrong L2"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user bridged from Ethereum to Base using Optimism's contract and the funds arrived on Optimism.",
          "The wrong-chain funds needed gas on that chain and the user had none.",
          "The deposit was to the right chain but a third-party bridge route landed the tokens wrapped."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check which chain the bridge contract belongs to before depositing.",
          "If the funds landed on the wrong chain at your address, bridge them from there to the intended chain.",
          "Keep a little gas on the L2 you landed on to move the funds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I bridge to the wrong OP Stack chain?",
        "a": "Each OP Stack chain has its own bridge contracts and portal on Ethereum, and a deposit sent to the wrong chain's contract credits the corresponding address on that chain rather than the one you wanted. The funds are still claimable by the same Ethereum address on the other chain, so you can move them from there using that chain's own bridge, paying gas on that chain."
      },
      {
        "q": "Are the funds still mine?",
        "a": "Yes, they are at your same Ethereum address on the other chain."
      },
      {
        "q": "Do I need to prove anything?",
        "a": "No for the deposit side; the funds are already minted on that L2."
      },
      {
        "q": "How do I get them to the right chain?",
        "a": "Use that chain's bridge to move them to your intended destination."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Why is Binance's withdrawal fee different from the network fee?",
        "d": "An exchange withdrawal fee is a flat amount the venue sets per coin and network, not the live on-chain gas fee: it covers the network fee…"
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-polygon-pos-bridge-stuck",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Why is my Polygon PoS bridge withdrawal stuck pending?",
    "shortQ": "A Polygon PoS withdrawal waits for checkpointing on Ethereum, which can take tens of minutes to a few hours depending on the network, and then requires an exit transaction with a proof on Ethereum that you or a service must submit. If the pending status persists, check whether the checkpoint for your block was posted, and use the bridge's claim/exit page with your burn transaction hash.",
    "title": "Polygon PoS Bridge Withdrawal Stuck | AutoCat",
    "desc": "A Polygon PoS withdrawal waits for checkpointing on Ethereum, which can take tens of minutes to a few hours depending on the network, and then requires an exit transaction with a proof on Ethereum…",
    "keywords": "crypto recovery polygon pos bridge, cex · wrong network & recovery, why is my polygon pos bridge withdrawal stuck pending",
    "lede": "The Polygon PoS bridge needs a checkpoint and a proof-based exit on Ethereum, so the pending stage can last until the checkpoint is finalized.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Polygon PoS withdrawal waits for checkpointing on Ethereum, which can take tens of minutes to a few hours depending on the network, and then requires an exit transaction with a proof on Ethereum that you or a service must submit."
      },
      {
        "b": "Most common cause.",
        "t": "The withdrawal waited for the checkpoint and the user thought it was stuck."
      },
      {
        "b": "The fix.",
        "t": "Check the Polygon PoS bridge explorer for the checkpoint status of your burn transaction."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The Polygon PoS bridge needs a checkpoint and a proof-based exit on Ethereum, so the pending stage can last until the checkpoint is finalized."
        ],
        "code": {
          "lines": [
            "Polygon burn tx -> wait for checkpoint on Ethereum",
            "-> exit: prove and claim on RootChainManager",
            "// bridge UI 'Claim' button builds the proof"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The withdrawal waited for the checkpoint and the user thought it was stuck.",
          "The exit transaction was not submitted and the funds stayed claimable for a long time.",
          "The checkpoint for the block had not yet been posted due to validator work."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the Polygon PoS bridge explorer for the checkpoint status of your burn transaction.",
          "Submit the claim/exit on Ethereum once the checkpoint is included.",
          "Keep the burn transaction hash to generate the proof later."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Polygon PoS bridge withdrawal stuck pending?",
        "a": "A Polygon PoS withdrawal waits for checkpointing on Ethereum, which can take tens of minutes to a few hours depending on the network, and then requires an exit transaction with a proof on Ethereum that you or a service must submit. If the pending status persists, check whether the checkpoint for your block was posted, and use the bridge's claim/exit page with your burn transaction hash."
      },
      {
        "q": "Can the claim expire?",
        "a": "The exit proof stays valid; there is usually no short expiry to claim."
      },
      {
        "q": "Can someone else claim for me?",
        "a": "The exit can be submitted with the proof and the recipient receives the funds."
      },
      {
        "q": "How long does it usually take?",
        "a": "Checkpoints happen periodically, often within tens of minutes to an hour, but can be slower."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "I forgot the memo or tag on an exchange deposit — is my crypto lost?",
        "d": "A missing memo leaves the funds at the exchange, uncredited — only support can match them"
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-exchange-wrong-chain-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "How does an exchange decide whether to recover wrong-chain funds?",
    "shortQ": "An exchange recovers wrong-chain funds only if it controls the address on the chain where the funds landed, the asset is supported enough to process, and its policy allows manual recovery, which usually comes with a fee and a review. If the address is not one it controls or the chain is unsupported, it cannot help no matter how clear the mistake.",
    "title": "Wrong-Chain Recovery: Exchange Decision | AutoCat",
    "desc": "An exchange recovers wrong-chain funds only if it controls the address on the chain where the funds landed, the asset is supported enough to process, and its policy allows manual recovery, which…",
    "keywords": "crypto recovery exchange wrong chain, cex · wrong network & recovery, how does an exchange decide whether to recover wrong-chain funds",
    "lede": "The deciding factor is control of the private key for the destination address on the chain the funds actually reached.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "An exchange recovers wrong-chain funds only if it controls the address on the chain where the funds landed, the asset is supported enough to process, and its policy allows manual recovery, which usually comes with a fee and a review."
      },
      {
        "b": "Why it happens.",
        "t": "The exchange did not control the address on the sending chain and could not recover."
      },
      {
        "b": "What to do.",
        "t": "Ask support specifically whether it controls the address on the sending chain."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The deciding factor is control of the private key for the destination address on the chain the funds actually reached."
        ],
        "code": {
          "lines": [
            "if exchange controls address on source chain -> possible recovery (fee, review)",
            "else -> cannot recover",
            "// ticket with tx hash on the chain actually used"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The exchange did not control the address on the sending chain and could not recover.",
          "The exchange recovered the funds after a fee and a multi-day review.",
          "The token was not supported and the exchange returned the base asset after conversion."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Ask support specifically whether it controls the address on the sending chain.",
          "Submit the transaction hash on the chain actually used.",
          "Expect a fee and a review period if recovery is possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an exchange decide whether to recover wrong-chain funds?",
        "a": "An exchange recovers wrong-chain funds only if it controls the address on the chain where the funds landed, the asset is supported enough to process, and its policy allows manual recovery, which usually comes with a fee and a review. If the address is not one it controls or the chain is unsupported, it cannot help no matter how clear the mistake."
      },
      {
        "q": "What if the funds are at an address the exchange owns on another chain?",
        "a": "The same key usually controls the same address across EVM chains, so control is likely if the exchange uses that address on the other EVM chain."
      },
      {
        "q": "Is recovery guaranteed?",
        "a": "No, it depends on the exchange's policy and whether it can sign for that address."
      },
      {
        "q": "How do I avoid this?",
        "a": "Match the withdrawal network to the deposit address and send a small test first."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "I sent USDT on the wrong network — can I get it back?",
        "d": "Wrong-network USDT sits at your address on the chain you actually sent it"
      }
    ]
  },
  {
    "slug": "crypto-recovery-bsc-balance-missing-metamask",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "My BSC balance doesn't show in MetaMask; what's wrong?",
    "shortQ": "MetaMask shows the balance of the currently selected network, so a BNB or BEP-20 token sent on BSC is invisible while the wallet is on Ethereum; switch the network to BNB Smart Chain and add the token contract if it is not listed. If the network is added but the balance is still missing, confirm the transaction hash on BscScan and check the token is on BSC, not another chain.",
    "title": "BSC Balance Not Showing in MetaMask | AutoCat",
    "desc": "MetaMask shows the balance of the currently selected network, so a BNB or BEP-20 token sent on BSC is invisible while the wallet is on Ethereum; switch the network to BNB Smart Chain and add the…",
    "keywords": "crypto recovery bsc balance missing, cex · wrong network & recovery, my bsc balance doesn't show in metamask; what's wrong",
    "lede": "A wallet is a key, and the same address shows different balances per chain depending on the network selected.",
    "short": [
      {
        "b": "In short.",
        "t": "MetaMask shows the balance of the currently selected network, so a BNB or BEP-20 token sent on BSC is invisible while the wallet is on Ethereum; switch the network to BNB Smart Chain and add the token contract if it is not listed."
      },
      {
        "b": "Usual trigger.",
        "t": "The wallet was on Ethereum and the BSC deposit was not visible until switching networks."
      },
      {
        "b": "How to resolve it.",
        "t": "Switch the network to the chain where the funds were sent."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A wallet is a key, and the same address shows different balances per chain depending on the network selected."
        ],
        "code": {
          "lines": [
            "MetaMask network selector -> BNB Smart Chain (chain id 56)",
            "add token: contract address from BscScan",
            "// check the tx on BscScan to confirm chain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The wallet was on Ethereum and the BSC deposit was not visible until switching networks.",
          "The BEP-20 token needed to be imported by contract address.",
          "The user sent to another chain and checked BscScan where there was no transaction."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Switch the network to the chain where the funds were sent.",
          "Import the token by its contract address on that chain.",
          "Verify the transaction on the matching chain's explorer."
        ]
      }
    ],
    "faq": [
      {
        "q": "My BSC balance doesn't show in MetaMask; what's wrong?",
        "a": "MetaMask shows the balance of the currently selected network, so a BNB or BEP-20 token sent on BSC is invisible while the wallet is on Ethereum; switch the network to BNB Smart Chain and add the token contract if it is not listed. If the network is added but the balance is still missing, confirm the transaction hash on BscScan and check the token is on BSC, not another chain."
      },
      {
        "q": "Why is my balance zero?",
        "a": "The wallet is showing another network; switch to the chain where the funds are."
      },
      {
        "q": "How do I add a custom network?",
        "a": "Use the chain's official network settings: RPC URL, chain id and explorer."
      },
      {
        "q": "Do I need to add the token?",
        "a": "Yes, ERC-20 or BEP-20 tokens need to be imported by contract address to show."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Why is Binance's withdrawal fee different from the network fee?",
        "d": "An exchange withdrawal fee is a flat amount the venue sets per coin and network, not the live on-chain gas fee: it covers the network fee…"
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-unlisted-token-exchange-deposit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "What happens if I deposit a token the exchange does not list?",
    "shortQ": "An exchange does not have a deposit address for an unlisted token, so sending it to a deposit address it uses for another asset usually means the token lands in a wallet the exchange controls only for the listed asset and needs manual handling. Support may be able to recover it but only if the token and chain are known and the exchange's policy allows, and it usually takes time and a fee.",
    "title": "Deposit of an Unlisted Token to an Exchange | AutoCat",
    "desc": "An exchange does not have a deposit address for an unlisted token, so sending it to a deposit address it uses for another asset usually means the token lands in a wallet the exchange controls only…",
    "keywords": "crypto recovery unlisted token exchange, cex · wrong network & recovery, what happens if i deposit a token the exchange does not list",
    "lede": "The deposit goes to an address the exchange uses for a different asset, so the credit system does not know the token and manual handling is needed.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An exchange does not have a deposit address for an unlisted token, so sending it to a deposit address it uses for another asset usually means the token lands in a wallet the exchange controls only for the listed asset and needs manual handling."
      },
      {
        "b": "Common trigger.",
        "t": "The user sent a new token to their USDT deposit address and it did not credit."
      },
      {
        "b": "What fixes it.",
        "t": "Only deposit assets the exchange lists, on the network it shows."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The deposit goes to an address the exchange uses for a different asset, so the credit system does not know the token and manual handling is needed."
        ],
        "code": {
          "lines": [
            "unlisted token -> exchange address of another asset",
            "// not credited automatically",
            "// support: check chain + token contract, manual recovery (fee)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent a new token to their USDT deposit address and it did not credit.",
          "The exchange said it could not recover the token because it does not support its chain.",
          "Support recovered the token after a fee once they verified the contract."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Only deposit assets the exchange lists, on the network it shows.",
          "Contact support with the transaction hash, token contract and chain.",
          "If the token is not listed, use a self-custody wallet instead."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if I deposit a token the exchange does not list?",
        "a": "An exchange does not have a deposit address for an unlisted token, so sending it to a deposit address it uses for another asset usually means the token lands in a wallet the exchange controls only for the listed asset and needs manual handling. Support may be able to recover it but only if the token and chain are known and the exchange's policy allows, and it usually takes time and a fee."
      },
      {
        "q": "Is this the same as a wrong network?",
        "a": "It is similar: the funds land at an exchange address but the exchange's credit system cannot match the asset."
      },
      {
        "q": "Can it be returned?",
        "a": "Sometimes support can return it to the sender after verification and a fee."
      },
      {
        "q": "How long does it take?",
        "a": "Manual recovery is typically slow and depends on the exchange team."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "I sent USDT on the wrong network — can I get it back?",
        "d": "Wrong-network USDT sits at your address on the chain you actually sent it"
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-deposit-not-in-history",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Why doesn't my deposit show up in the exchange history?",
    "shortQ": "A deposit does not appear in exchange history when it was sent on a different chain than the exchange address belongs to, when the receiving transaction is an internal transfer from a contract rather than a plain token transfer, or simply because the history is filtered by asset or network. Check the transaction on the explorer, confirm the chain, and filter the history for the right asset and network.",
    "title": "Deposit Missing from Exchange History | AutoCat",
    "desc": "A deposit does not appear in exchange history when it was sent on a different chain than the exchange address belongs to, when the receiving transaction is an internal transfer from a contract rather…",
    "keywords": "crypto recovery deposit not in, cex · wrong network & recovery, why doesn't my deposit show up in the exchange history",
    "lede": "Exchange history only lists transactions the exchange's indexer recognizes, so a different chain or an unindexed transfer type will not show.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A deposit does not appear in exchange history when it was sent on a different chain than the exchange address belongs to, when the receiving transaction is an internal transfer from a contract rather than a plain token transfer, or simply because the history is filtered by asset or network."
      },
      {
        "b": "Most common cause.",
        "t": "The deposit was on a different chain and the exchange history for that asset was empty."
      },
      {
        "b": "The fix.",
        "t": "Find the transaction on the explorer of the chain you actually used."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "Exchange history only lists transactions the exchange's indexer recognizes, so a different chain or an unindexed transfer type will not show."
        ],
        "code": {
          "lines": [
            "explorer: check chain, to address, token contract, status",
            "exchange history filter: asset + network",
            "// internal contract transfer? indexer may not show it"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The deposit was on a different chain and the exchange history for that asset was empty.",
          "The transfer was an internal transaction from a contract and the explorer tab was the wrong one.",
          "The history was filtered to a different network and the deposit was hidden."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Find the transaction on the explorer of the chain you actually used.",
          "Check the destination address matches the deposit address and the network.",
          "Filter the exchange history by the correct asset and network."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why doesn't my deposit show up in the exchange history?",
        "a": "A deposit does not appear in exchange history when it was sent on a different chain than the exchange address belongs to, when the receiving transaction is an internal transfer from a contract rather than a plain token transfer, or simply because the history is filtered by asset or network. Check the transaction on the explorer, confirm the chain, and filter the history for the right asset and network."
      },
      {
        "q": "Is the deposit lost because it is not in history?",
        "a": "Not necessarily; it may be on a different chain or not yet recognized by the exchange."
      },
      {
        "q": "What if it was an internal transfer?",
        "a": "The exchange may need to support internal transaction indexing for that deposit."
      },
      {
        "q": "Who can confirm?",
        "a": "Exchange support with the transaction hash can confirm whether it was received and how."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-eth-sent-contract-reject",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Why is my ETH stuck in a contract that rejects ETH?",
    "shortQ": "ETH sent to a contract whose receive or fallback rejects plain transfers reverts the transaction, so the funds stay with you; but ETH sent through selfdestruct or coinbase rewards can be forced into a contract without running its code, and such forced ETH is recoverable only if the contract has a way to move its balance. Check whether the contract has a sweep function or can be upgraded.",
    "title": "ETH Stuck in a Contract That Rejects ETH | AutoCat",
    "desc": "ETH sent to a contract whose receive or fallback rejects plain transfers reverts the transaction, so the funds stay with you; but ETH sent through selfdestruct or coinbase rewards can be forced into…",
    "keywords": "crypto recovery eth sent contract, cex · wrong network & recovery, why is my eth stuck in a contract that rejects eth",
    "lede": "Forced ETH enters a contract's balance without its code consenting, so recovering it depends on the contract's own transfer capability.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "ETH sent to a contract whose receive or fallback rejects plain transfers reverts the transaction, so the funds stay with you; but ETH sent through selfdestruct or coinbase rewards can be forced into a contract without running its code, and such forced ETH is recoverable only if the contract has a way to move its balance."
      },
      {
        "b": "Why it happens.",
        "t": "The user sent ETH to a contract that reverted and thought the funds were lost."
      },
      {
        "b": "What to do.",
        "t": "If the transaction reverted, the ETH was never sent and the fee is all you lost."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Forced ETH enters a contract's balance without its code consenting, so recovering it depends on the contract's own transfer capability."
        ],
        "code": {
          "lines": [
            "regular send to rejecting contract -> revert (funds not lost)",
            "selfdestruct / block reward -> forced ETH in balance",
            "// recovery only if the contract can transfer or be upgraded"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user sent ETH to a contract that reverted and thought the funds were lost.",
          "ETH forced in by selfdestruct was stuck because the contract had no way to transfer it.",
          "The contract owner recovered forced ETH through an upgrade and withdraw function."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "If the transaction reverted, the ETH was never sent and the fee is all you lost.",
          "For forced ETH, check whether the contract has a rescue or upgrade path.",
          "Contact the contract's team if the contract is owned by a project."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my ETH stuck in a contract that rejects ETH?",
        "a": "ETH sent to a contract whose receive or fallback rejects plain transfers reverts the transaction, so the funds stay with you; but ETH sent through selfdestruct or coinbase rewards can be forced into a contract without running its code, and such forced ETH is recoverable only if the contract has a way to move its balance. Check whether the contract has a sweep function or can be upgraded."
      },
      {
        "q": "Are reverted transfers charged gas?",
        "a": "Yes, the transaction fee for the failed call is charged even though the ETH was not sent."
      },
      {
        "q": "What is selfdestruct forcing?",
        "a": "A contract can send its balance to any address regardless of whether the recipient accepts ETH."
      },
      {
        "q": "Can anyone recover forced ETH?",
        "a": "Only the contract's own code or an admin path can move its balance."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      }
    ]
  },
  {
    "slug": "crypto-recovery-tron-address-typo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "What if I made a typo in a Tron address and it still was a valid address?",
    "shortQ": "Tron addresses include a checksum, so a one-character typo almost always fails validation, but if the mistyped address happens to be valid it is someone else's address and the funds cannot be recovered. Double-check the address before sending by comparing the first and last characters and using the built-in contact or saved address instead of typing it each time.",
    "title": "Tron Address Typo With a Valid Address | AutoCat",
    "desc": "Tron addresses include a checksum, so a one-character typo almost always fails validation, but if the mistyped address happens to be valid it is someone else's address and the funds cannot be…",
    "keywords": "crypto recovery tron address typo, cex · wrong network & recovery, what if i made a typo in a tron address and it still was a valid address",
    "lede": "A valid address is a valid destination, so a typo that passes the checksum sends funds to another owner and no reversal is possible.",
    "short": [
      {
        "b": "In short.",
        "t": "Tron addresses include a checksum, so a one-character typo almost always fails validation, but if the mistyped address happens to be valid it is someone else's address and the funds cannot be recovered."
      },
      {
        "b": "Usual trigger.",
        "t": "The mistyped Tron address was valid and the funds went to an unknown wallet."
      },
      {
        "b": "How to resolve it.",
        "t": "Verify the first and last few characters of the address before sending."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "A valid address is a valid destination, so a typo that passes the checksum sends funds to another owner and no reversal is possible."
        ],
        "code": {
          "lines": [
            "Tron address: base58 with checksum",
            "// checksum catches most typos, not all",
            "// verify first/last 4 chars before confirming"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The mistyped Tron address was valid and the funds went to an unknown wallet.",
          "The address was copied from clipboard malware and replaced with the attacker's address.",
          "The typo address failed the checksum and the wallet refused to send."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Verify the first and last few characters of the address before sending.",
          "Use saved addresses and scan QR codes from the recipient rather than typing.",
          "Check the address on an explorer after copying it from your own wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "What if I made a typo in a Tron address and it still was a valid address?",
        "a": "Tron addresses include a checksum, so a one-character typo almost always fails validation, but if the mistyped address happens to be valid it is someone else's address and the funds cannot be recovered. Double-check the address before sending by comparing the first and last characters and using the built-in contact or saved address instead of typing it each time."
      },
      {
        "q": "Do Tron transfers have a checksum?",
        "a": "Yes, Tron addresses use a checksum so most typos are rejected."
      },
      {
        "q": "Can I reverse a transfer to a valid wrong address?",
        "a": "No, the chain has no reversal; only the owner can send the funds back."
      },
      {
        "q": "What about clipboard malware?",
        "a": "It replaces a copied address with the attacker's; always compare after pasting."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "I sent USDT on the wrong network — can I get it back?",
        "d": "Wrong-network USDT sits at your address on the chain you actually sent it"
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-solana-spl-wrong-token-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I sent an SPL token to a Solana wallet that has no token account; can I recover it?",
    "shortQ": "SPL tokens are held in token accounts owned by the wallet, and a transfer to the wallet's associated token account creates that account automatically if the sender includes the creation instruction, so the funds are recoverable by the wallet owner who then sees the token in the ATA. If the funds were sent to a random or unfunded token account the sender created, the recipient wallet may not see it and the sender or the owner needs to locate the account and its address.",
    "title": "SPL Token Sent to a Wallet Without an ATA | AutoCat",
    "desc": "SPL tokens are held in token accounts owned by the wallet, and a transfer to the wallet's associated token account creates that account automatically if the sender includes the creation instruction,…",
    "keywords": "crypto recovery solana spl wrong, cex · wrong network & recovery, i sent an spl token to a solana wallet that has no token account; can i recover it",
    "lede": "SPL token ownership is by token account, and recovering requires finding which token account holds the tokens and who controls it.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "SPL tokens are held in token accounts owned by the wallet, and a transfer to the wallet's associated token account creates that account automatically if the sender includes the creation instruction, so the funds are recoverable by the wallet owner who then sees the token in the ATA."
      },
      {
        "b": "Common trigger.",
        "t": "The SPL token was sent to the wallet's ATA but the wallet did not show it until the token was imported."
      },
      {
        "b": "What fixes it.",
        "t": "Check the wallet's token accounts with getTokenAccountsByOwner for the mint."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "SPL token ownership is by token account, and recovering requires finding which token account holds the tokens and who controls it."
        ],
        "code": {
          "lines": [
            "SPL: owner wallet -> associated token account (ATA) -> token balance",
            "// transfer to ATA: create idempotent + transfer",
            "// find accounts: getTokenAccountsByOwner(owner, { mint })"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The SPL token was sent to the wallet's ATA but the wallet did not show it until the token was imported.",
          "The sender created a non-associated token account and the recipient could not see the balance.",
          "The token was sent to the wrong mint or a nearly identical fake mint."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the wallet's token accounts with getTokenAccountsByOwner for the mint.",
          "If you are the sender, confirm the destination token account's owner is the recipient.",
          "Use wallets that show all token accounts, not only the ATA."
        ]
      }
    ],
    "faq": [
      {
        "q": "I sent an SPL token to a Solana wallet that has no token account; can I recover it?",
        "a": "SPL tokens are held in token accounts owned by the wallet, and a transfer to the wallet's associated token account creates that account automatically if the sender includes the creation instruction, so the funds are recoverable by the wallet owner who then sees the token in the ATA. If the funds were sent to a random or unfunded token account the sender created, the recipient wallet may not see it and the sender or the owner needs to locate the account and its address."
      },
      {
        "q": "Does an ATA need to be created first?",
        "a": "A sender can create it with a create-idempotent instruction in the same transaction."
      },
      {
        "q": "Can the wallet owner recover tokens in a non-associated account?",
        "a": "If the account's authority is their wallet address, they can access it from a wallet that lists all token accounts."
      },
      {
        "q": "What if the authority is someone else?",
        "a": "Then only the wallet address that is the token account's authority can move those tokens."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "I forgot the memo or tag on an exchange deposit — is my crypto lost?",
        "d": "A missing memo leaves the funds at the exchange, uncredited — only support can match them"
      }
    ]
  },
  {
    "slug": "crypto-recovery-wsol-unwrap-mistake",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I received wSOL instead of SOL; how do I unwrap it?",
    "shortQ": "Wrapped SOL is an SPL token that represents one SOL each and can be unwrapped by closing the wSOL token account through the token program or a wallet's unwrap function, which returns the SOL to your wallet. Some DEX routers wrap SOL temporarily and return native SOL automatically, so check whether the wSOL is in your token account before unwrapping.",
    "title": "Unwrap wSOL to Native SOL | AutoCat",
    "desc": "Wrapped SOL is an SPL token that represents one SOL each and can be unwrapped by closing the wSOL token account through the token program or a wallet's unwrap function, which returns the SOL to your…",
    "keywords": "crypto recovery wsol unwrap mistake, cex · wrong network & recovery, i received wsol instead of sol; how do i unwrap it",
    "lede": "wSOL is an SPL token; unwrapping is a closeAccount instruction on the wSOL token account that returns the lamports to the owner.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Wrapped SOL is an SPL token that represents one SOL each and can be unwrapped by closing the wSOL token account through the token program or a wallet's unwrap function, which returns the SOL to your wallet."
      },
      {
        "b": "Most common cause.",
        "t": "The user received wSOL from a swap and needed native SOL for fees, so they unwrapped it."
      },
      {
        "b": "The fix.",
        "t": "Import the wSOL mint into your wallet to see the wrapped balance."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "wSOL is an SPL token; unwrapping is a closeAccount instruction on the wSOL token account that returns the lamports to the owner."
        ],
        "code": {
          "lines": [
            "wSOL mint: So11111111111111111111111111111111111111112",
            "// unwrap: closeAccount(wSolAccount, destination=owner, authority=owner)",
            "// or use the wallet's unwrap / Solend/Jupiter unwrap helper"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user received wSOL from a swap and needed native SOL for fees, so they unwrapped it.",
          "The wSOL account was not shown in the wallet and the balance looked missing.",
          "The amount of wSOL was less than expected because of the swap route's split."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Import the wSOL mint into your wallet to see the wrapped balance.",
          "Close the wSOL token account to unwrap it to native SOL.",
          "Keep a little native SOL for fees before unwrapping."
        ]
      }
    ],
    "faq": [
      {
        "q": "I received wSOL instead of SOL; how do I unwrap it?",
        "a": "Wrapped SOL is an SPL token that represents one SOL each and can be unwrapped by closing the wSOL token account through the token program or a wallet's unwrap function, which returns the SOL to your wallet. Some DEX routers wrap SOL temporarily and return native SOL automatically, so check whether the wSOL is in your token account before unwrapping."
      },
      {
        "q": "Is 1 wSOL always 1 SOL?",
        "a": "Yes, wSOL is redeemable one to one for native SOL through the unwrap instruction."
      },
      {
        "q": "Do I need SOL for the unwrap?",
        "a": "Yes, the close transaction needs a small fee in native SOL to unwrap the token account."
      },
      {
        "q": "Does wrapping cost a token account rent?",
        "a": "Yes, the wSOL token account needs rent-exempt lamports, returned when closed."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "I forgot the memo or tag on an exchange deposit — is my crypto lost?",
        "d": "A missing memo leaves the funds at the exchange, uncredited — only support can match them"
      },
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "Why did my TRC-20 USDT transfer fail with OUT_OF_ENERGY?",
        "d": "A Tron contract call needs energy; when it runs short, TRX is burned or it fails"
      }
    ]
  },
  {
    "slug": "crypto-recovery-solana-wrong-mint-fake-token",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I sent a token to my Solana wallet but the balance shows a different token; what happened?",
    "shortQ": "A wallet shows each SPL token by its mint address, and a token with the same name or symbol but a different mint is a different asset, often a copycat. Check the mint address you received against the official one and see whether the sender used the wrong mint; if the transfer went to the wrong mint there is no recovery unless the sender or a pool can reverse it.",
    "title": "Solana Wallet Shows Different Token: Wrong Mint | AutoCat",
    "desc": "A wallet shows each SPL token by its mint address, and a token with the same name or symbol but a different mint is a different asset, often a copycat.",
    "keywords": "crypto recovery solana wrong mint, cex · wrong network & recovery, i sent a token to my solana wallet but the balance shows a different token; what happened",
    "lede": "The mint address defines the token on Solana, so a similar name with another mint is a separate asset and the funds went to that asset.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A wallet shows each SPL token by its mint address, and a token with the same name or symbol but a different mint is a different asset, often a copycat."
      },
      {
        "b": "Why it happens.",
        "t": "The sender used a copycat token with the same symbol and a different mint address."
      },
      {
        "b": "What to do.",
        "t": "Check the mint address in the transaction against the official mint."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The mint address defines the token on Solana, so a similar name with another mint is a separate asset and the funds went to that asset."
        ],
        "code": {
          "lines": [
            "verify: token mint address from the sender's tx (getTransaction)",
            "compare with official mint from the project docs",
            "// wrong mint -> different token, no recovery"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The sender used a copycat token with the same symbol and a different mint address.",
          "The wallet displayed the token by symbol and the user did not check the mint.",
          "The transfer went to the correct mint but the wallet had not imported the token yet."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the mint address in the transaction against the official mint.",
          "Add the token by mint address in the wallet and look at the exact balance.",
          "Verify the mint in the project's official docs before accepting a token."
        ]
      }
    ],
    "faq": [
      {
        "q": "I sent a token to my Solana wallet but the balance shows a different token; what happened?",
        "a": "A wallet shows each SPL token by its mint address, and a token with the same name or symbol but a different mint is a different asset, often a copycat. Check the mint address you received against the official one and see whether the sender used the wrong mint; if the transfer went to the wrong mint there is no recovery unless the sender or a pool can reverse it."
      },
      {
        "q": "Can a wrong-mint transfer be reversed?",
        "a": "No, the transfer is final unless the recipient chooses to return the tokens."
      },
      {
        "q": "How do I spot a copycat token?",
        "a": "Compare the mint address with the official one and check liquidity on a DEX."
      },
      {
        "q": "Does the symbol prove anything?",
        "a": "No, anyone can create a token with the same symbol, so the symbol proves nothing about the asset."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-deleted-whitelist-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I deleted a whitelisted withdrawal address; did I lose the funds?",
    "shortQ": "Deleting an address from the exchange's whitelist only removes the permission to withdraw to it from the exchange; funds already sent are unaffected and you can withdraw to a new whitelist entry after the cool-down. If the withdrawal was pending at the moment you deleted the address, check its status because a pending withdrawal may be cancelled or go through before the change applies.",
    "title": "Deleted Whitelist Address: Funds Status | AutoCat",
    "desc": "Deleting an address from the exchange's whitelist only removes the permission to withdraw to it from the exchange; funds already sent are unaffected and you can withdraw to a new whitelist entry…",
    "keywords": "crypto recovery deleted whitelist address, cex · wrong network & recovery, i deleted a whitelisted withdrawal address; did i lose the funds",
    "lede": "The whitelist controls which addresses the exchange will send to; deleting one affects future withdrawals, not transactions already on chain.",
    "short": [
      {
        "b": "In short.",
        "t": "Deleting an address from the exchange's whitelist only removes the permission to withdraw to it from the exchange; funds already sent are unaffected and you can withdraw to a new whitelist entry after the cool-down."
      },
      {
        "b": "Usual trigger.",
        "t": "The user deleted the address and panicked about funds already received there."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the withdrawal history to see whether the withdrawal was already processed."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "The whitelist controls which addresses the exchange will send to; deleting one affects future withdrawals, not transactions already on chain."
        ],
        "code": {
          "lines": [
            "delete whitelisted address -> future withdrawals blocked",
            "already sent funds -> unaffected",
            "// pending withdrawal status -> check status page"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user deleted the address and panicked about funds already received there.",
          "The pending withdrawal was cancelled when the address was removed and the balance returned.",
          "The address was re-added and needed the cool-down again."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the withdrawal history to see whether the withdrawal was already processed.",
          "If it was pending, look at its status; it may have been cancelled and returned.",
          "Re-add the address and wait out the cool-down before the next withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "I deleted a whitelisted withdrawal address; did I lose the funds?",
        "a": "Deleting an address from the exchange's whitelist only removes the permission to withdraw to it from the exchange; funds already sent are unaffected and you can withdraw to a new whitelist entry after the cool-down. If the withdrawal was pending at the moment you deleted the address, check its status because a pending withdrawal may be cancelled or go through before the change applies."
      },
      {
        "q": "Does deleting the address recall sent funds?",
        "a": "No, transactions already broadcast to the chain cannot be recalled or reversed by the exchange."
      },
      {
        "q": "Does re-adding reset the delay?",
        "a": "Yes, a re-added address usually triggers the whitelist cool-down again."
      },
      {
        "q": "What if the withdrawal is pending?",
        "a": "It may be cancelled by the exchange or completed, so check the withdrawal status."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      }
    ]
  },
  {
    "slug": "crypto-recovery-address-poisoning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "What is address poisoning and how do I spot a poisoned address?",
    "shortQ": "Address poisoning sends tiny or zero-value transactions from an address whose first and last characters match one you transact with, hoping you copy the attacker's address from your history instead of the real one. Spot it by comparing the full address, not just the start and end, and by checking the sender and the timestamp of any transaction you did not initiate.",
    "title": "Address Poisoning: How to Spot It | AutoCat",
    "desc": "Address poisoning sends tiny or zero-value transactions from an address whose first and last characters match one you transact with, hoping you copy the attacker's address from your history instead…",
    "keywords": "crypto recovery address poisoning, cex · wrong network & recovery, what is address poisoning and how do i spot a poisoned address",
    "lede": "The attacker relies on you copying an address from your transaction history, so matching first and last characters is enough to fool a casual glance.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Address poisoning sends tiny or zero-value transactions from an address whose first and last characters match one you transact with, hoping you copy the attacker's address from your history instead of the real one."
      },
      {
        "b": "Common trigger.",
        "t": "The user copied the wrong address from history and sent funds to the attacker."
      },
      {
        "b": "What fixes it.",
        "t": "Compare the full address of a counterparty before copying it from history."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The attacker relies on you copying an address from your transaction history, so matching first and last characters is enough to fool a casual glance."
        ],
        "code": {
          "lines": [
            "real: 0x1234...abcd",
            "fake: 0x1234...abcd (different middle)",
            "// verify: full address, counterparty label, tx you initiated",
            "// use saved contacts or ENS where available"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user copied the wrong address from history and sent funds to the attacker.",
          "A zero-value transfer from the attacker appeared in the history first.",
          "The address matched the first and last characters but the middle differed and the user did not scroll."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the full address of a counterparty before copying it from history.",
          "Use saved addresses or ENS names for recurring recipients.",
          "Ignore zero-value transfers from unknown addresses in your history."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is address poisoning and how do I spot a poisoned address?",
        "a": "Address poisoning sends tiny or zero-value transactions from an address whose first and last characters match one you transact with, hoping you copy the attacker's address from your history instead of the real one. Spot it by comparing the full address, not just the start and end, and by checking the sender and the timestamp of any transaction you did not initiate."
      },
      {
        "q": "Is the poisoned address hackable?",
        "a": "No, it is a social trick; the transfer you sign is to the attacker's address."
      },
      {
        "q": "Can a zero-value transfer steal funds?",
        "a": "Not by itself: a zero-value transfer only places the attacker's address into your transaction history."
      },
      {
        "q": "What if I already sent to it?",
        "a": "The transfer is final; report to the exchange or explorer if applicable."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "I forgot the memo or tag on an exchange deposit — is my crypto lost?",
        "d": "A missing memo leaves the funds at the exchange, uncredited — only support can match them"
      },
      {
        "h": "/qa/crypto-cex-deposit-fee-less-arrived.html",
        "t": "Why did my crypto deposit arrive short of the amount I sent?",
        "d": "A deposit credits less than the sender typed when the sender's withdrawal fee came out of the amount, when the token charges a transfer fee…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-old-deposit-address-retired",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I deposited to an old exchange address after it was retired; what now?",
    "shortQ": "A retired deposit address may no longer be monitored by the exchange's credit system, so a deposit sent there can go uncredited even though the exchange may still control the address's key. Check the exchange's deposit history and support with the transaction hash, and expect recovery to depend on the exchange's policy and possibly a fee.",
    "title": "Deposit to a Retired Exchange Address | AutoCat",
    "desc": "A retired deposit address may no longer be monitored by the exchange's credit system, so a deposit sent there can go uncredited even though the exchange may still control the address's key.",
    "keywords": "crypto recovery old deposit address, cex · wrong network & recovery, i deposited to an old exchange address after it was retired; what now",
    "lede": "If the exchange stopped tracking an address, the funds are still in its wallet but the automatic credit process no longer watches it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A retired deposit address may no longer be monitored by the exchange's credit system, so a deposit sent there can go uncredited even though the exchange may still control the address's key."
      },
      {
        "b": "Most common cause.",
        "t": "The user used an address from an old email and the deposit was not automatically credited."
      },
      {
        "b": "The fix.",
        "t": "Always use the address currently shown on the exchange's deposit page."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "If the exchange stopped tracking an address, the funds are still in its wallet but the automatic credit process no longer watches it."
        ],
        "code": {
          "lines": [
            "old address -> exchange may still hold the key",
            "// support: txHash, address, date, asset, network",
            "// recovery: manual credit with fee (if policy allows)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user used an address from an old email and the deposit was not automatically credited.",
          "The retired address was for a different network from the one used.",
          "Support credited the deposit manually after several days."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Always use the address currently shown on the exchange's deposit page.",
          "Contact support with the transaction hash as soon as you notice.",
          "Keep notes of when addresses were retired."
        ]
      }
    ],
    "faq": [
      {
        "q": "I deposited to an old exchange address after it was retired; what now?",
        "a": "A retired deposit address may no longer be monitored by the exchange's credit system, so a deposit sent there can go uncredited even though the exchange may still control the address's key. Check the exchange's deposit history and support with the transaction hash, and expect recovery to depend on the exchange's policy and possibly a fee."
      },
      {
        "q": "Did the funds go to the exchange?",
        "a": "Likely yes if the address was genuinely the exchange's, but they may be uncredited."
      },
      {
        "q": "Can it be recovered?",
        "a": "Support can check whether the address's key is still controlled and process a manual credit."
      },
      {
        "q": "Is there a fee?",
        "a": "Manual recovery fees are common, and the exchange may also require proof of ownership."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "I sent crypto to the wrong address — can it be recovered?",
        "d": "It depends on who controls the address; a chain transaction itself cannot be reversed"
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-exchange-shutdown-withdrawal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "What should I do if an exchange is winding down and I haven't withdrawn?",
    "shortQ": "When an exchange announces it is closing, it sets a withdrawal deadline after which accounts are closed and assets may be frozen or handed to a bankruptcy process; withdraw all assets to self-custody before that date and confirm each withdrawal is processed. Watch for official announcements, complete KYC if required, and keep transaction records, because post-deadline claims can take years or be partial.",
    "title": "Exchange Shutdown: Withdraw Before Deadline | AutoCat",
    "desc": "When an exchange announces it is closing, it sets a withdrawal deadline after which accounts are closed and assets may be frozen or handed to a bankruptcy process; withdraw all assets to self-custody…",
    "keywords": "crypto recovery exchange shutdown withdrawal, cex · wrong network & recovery, what should i do if an exchange is winding down and i haven't withdrawn",
    "lede": "A shutdown notice gives a limited window to withdraw, and after it the exchange's remaining assets go to a claims or liquidation process.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When an exchange announces it is closing, it sets a withdrawal deadline after which accounts are closed and assets may be frozen or handed to a bankruptcy process; withdraw all assets to self-custody before that date and confirm each withdrawal is processed."
      },
      {
        "b": "Why it happens.",
        "t": "The user missed the withdrawal deadline and had to file a claim in the bankruptcy process."
      },
      {
        "b": "What to do.",
        "t": "Withdraw all assets to self-custody well before the deadline."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol or exchange checks",
        "p": [
          "A shutdown notice gives a limited window to withdraw, and after it the exchange's remaining assets go to a claims or liquidation process."
        ],
        "code": {
          "lines": [
            "announcement -> withdrawal deadline -> account closure",
            "// steps: complete KYC, withdraw all, confirm receipt on chain",
            "// save records: statements, tx hashes"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user missed the withdrawal deadline and had to file a claim in the bankruptcy process.",
          "The exchange required updated KYC before allowing withdrawals before the deadline.",
          "The withdrawal was processed but to an old address the user did not control."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Withdraw all assets to self-custody well before the deadline.",
          "Complete any KYC or verification the exchange requires to allow withdrawals.",
          "Keep statements and transaction records for any post-deadline claim."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do if an exchange is winding down and I haven't withdrawn?",
        "a": "When an exchange announces it is closing, it sets a withdrawal deadline after which accounts are closed and assets may be frozen or handed to a bankruptcy process; withdraw all assets to self-custody before that date and confirm each withdrawal is processed. Watch for official announcements, complete KYC if required, and keep transaction records, because post-deadline claims can take years or be partial."
      },
      {
        "q": "What happens after the deadline?",
        "a": "Accounts are usually closed and remaining assets handled in the wind-down or insolvency process."
      },
      {
        "q": "Are customer funds protected?",
        "a": "Depends on jurisdiction and the exchange's legal structure; recovery can be partial and slow."
      },
      {
        "q": "Can I withdraw to another exchange?",
        "a": "Yes, but self-custody avoids counterparty risk during the wind-down."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How a look-alike address gets into your transaction history."
      },
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-recovery-selfdestruct-forced-eth-exchange",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "Can ETH sent by selfdestruct to an exchange deposit address be credited?",
    "shortQ": "ETH forced into an address by selfdestruct arrives as a balance change without a normal transaction from the sender, so an exchange's deposit indexer may not recognize it and it may not be credited automatically. The exchange's wallet still holds the ETH, and support can credit it manually after verifying the forced transfer on chain, often with a fee.",
    "title": "Forced ETH Deposit via selfdestruct to Exchange | AutoCat",
    "desc": "ETH forced into an address by selfdestruct arrives as a balance change without a normal transaction from the sender, so an exchange's deposit indexer may not recognize it and it may not be credited…",
    "keywords": "crypto recovery selfdestruct forced eth, cex · wrong network & recovery, can eth sent by selfdestruct to an exchange deposit address be credited",
    "lede": "Forced ETH bypasses the normal transaction flow the exchange's indexer watches, so it lands in the wallet's balance without an automatic deposit record.",
    "short": [
      {
        "b": "In short.",
        "t": "ETH forced into an address by selfdestruct arrives as a balance change without a normal transaction from the sender, so an exchange's deposit indexer may not recognize it and it may not be credited automatically."
      },
      {
        "b": "Usual trigger.",
        "t": "ETH forced by selfdestruct did not show in the exchange deposit history."
      },
      {
        "b": "How to resolve it.",
        "t": "Contact support with the block number and the address that received the ETH."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Forced ETH bypasses the normal transaction flow the exchange's indexer watches, so it lands in the wallet's balance without an automatic deposit record."
        ],
        "code": {
          "lines": [
            "selfdestruct(address) -> balance increase, no normal transfer log",
            "// exchange indexer may miss it",
            "// support: verify on chain, manual credit (fee)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "ETH forced by selfdestruct did not show in the exchange deposit history.",
          "Support credited the forced ETH after verifying the block balance change.",
          "The amount was small enough that the recovery fee exceeded it."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Contact support with the block number and the address that received the ETH.",
          "Verify the balance change on an explorer before opening the ticket.",
          "Expect manual review and possibly a fee for forced deposits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can ETH sent by selfdestruct to an exchange deposit address be credited?",
        "a": "ETH forced into an address by selfdestruct arrives as a balance change without a normal transaction from the sender, so an exchange's deposit indexer may not recognize it and it may not be credited automatically. The exchange's wallet still holds the ETH, and support can credit it manually after verifying the forced transfer on chain, often with a fee."
      },
      {
        "q": "Is forced ETH traceable?",
        "a": "Yes, it appears as a balance change on chain, often with a selfdestruct opcode trace."
      },
      {
        "q": "Does the exchange owe the credit?",
        "a": "The funds arrive in its wallet, but crediting depends on its policy and manual review."
      },
      {
        "q": "Is this common?",
        "a": "It is uncommon because most users never send ETH through selfdestruct to an exchange."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge",
        "d": "How assets move between chains and what can go wrong."
      },
      {
        "h": "/qa/crypto-exchange-minimum-deposit-not-credited.html",
        "t": "What happens if my deposit is below the exchange minimum?",
        "d": "Deposits under the per-coin minimum are not credited, and usually cannot be refunded"
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      }
    ]
  },
  {
    "slug": "crypto-recovery-withdrawal-address-typo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "CEX · Wrong Network & Recovery",
    "question": "I typed the wrong address in my withdrawal; can the exchange cancel it?",
    "shortQ": "Once a withdrawal is broadcast on chain it cannot be cancelled, but if it is still pending and not yet sent, the exchange's status page or support may be able to cancel it in time. Check the withdrawal status immediately, and if it has already been sent, the only path is to contact the recipient address owner or the exchange support for the address you sent to.",
    "title": "Wrong Withdrawal Address: Can It Be Fixed | AutoCat",
    "desc": "Once a withdrawal is broadcast on chain it cannot be cancelled, but if it is still pending and not yet sent, the exchange's status page or support may be able to cancel it in time.",
    "keywords": "crypto recovery withdrawal address typo, cex · wrong network & recovery, i typed the wrong address in my withdrawal; can the exchange cancel it",
    "lede": "The window to fix a wrong address closes when the exchange broadcasts the withdrawal, so acting before it is processed matters.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Once a withdrawal is broadcast on chain it cannot be cancelled, but if it is still pending and not yet sent, the exchange's status page or support may be able to cancel it in time."
      },
      {
        "b": "Common trigger.",
        "t": "The withdrawal was already broadcast and the exchange could not cancel it."
      },
      {
        "b": "What fixes it.",
        "t": "Check the withdrawal status right after submitting and cancel if it is still pending."
      }
    ],
    "blocks": [
      {
        "h": "How the position or account works",
        "p": [
          "The window to fix a wrong address closes when the exchange broadcasts the withdrawal, so acting before it is processed matters."
        ],
        "code": {
          "lines": [
            "status: pending (not broadcast) -> cancel if available",
            "sent -> contact recipient / exchange support",
            "// always verify full address before confirming"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The withdrawal was already broadcast and the exchange could not cancel it.",
          "The withdrawal was still pending and the user cancelled it in time.",
          "The address belonged to another exchange user and support helped return the funds."
        ]
      },
      {
        "h": "How to handle it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the withdrawal status right after submitting and cancel if it is still pending.",
          "If it was sent, contact the destination exchange support with the transaction hash.",
          "Verify the full address and the network before confirming any withdrawal."
        ]
      }
    ],
    "faq": [
      {
        "q": "I typed the wrong address in my withdrawal; can the exchange cancel it?",
        "a": "Once a withdrawal is broadcast on chain it cannot be cancelled, but if it is still pending and not yet sent, the exchange's status page or support may be able to cancel it in time. Check the withdrawal status immediately, and if it has already been sent, the only path is to contact the recipient address owner or the exchange support for the address you sent to."
      },
      {
        "q": "Can an exchanged cancel a sent withdrawal?",
        "a": "No, a broadcast transaction cannot be reversed by the exchange."
      },
      {
        "q": "What if the address was a valid wallet?",
        "a": "Only the holder of that wallet's private key can send the funds back to you."
      },
      {
        "q": "What if the address belonged to an exchange user?",
        "a": "The exchange may contact that user and ask whether they will return the funds, but it cannot force them."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-exchange-deposit-memo-tag-missing.html",
        "t": "I forgot the memo or tag on an exchange deposit — is my crypto lost?",
        "d": "A missing memo leaves the funds at the exchange, uncredited — only support can match them"
      },
      {
        "h": "/qa/crypto-cex-binance-withdrawal-fee-vs-network-fee.html",
        "t": "Why is Binance's withdrawal fee different from the network fee?",
        "d": "An exchange withdrawal fee is a flat amount the venue sets per coin and network, not the live on-chain gas fee: it covers the network fee…"
      }
    ]
  }
];
