#!/usr/bin/env node
/* =====================================================================
   Batch 35 (2026-12-22): one hundred crypto answers — crypto regulation, MiCA and compliance.
   Slugs use prefixes crypto-mica- and crypto-reg-, disjoint from the
   live 1,600 answers and the sibling staged batches.
   Schema matches tools/qa-pages.batch34_crypto_tax_portfolio.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-mica-casp-authorisation-scope",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Which crypto services need a MiCA CASP authorisation in the EU?",
    "shortQ": "A MiCA crypto-asset service provider (CASP) authorisation is needed for any of the ten services listed in Article 3(1)(16) of MiCA: custody and administration, operation of a trading platform, exchanging crypto for funds, exchanging crypto for other crypto, executing orders, placing, receiving and transmitting orders, advice, portfolio management and transfer services. A firm that offers even one of these services to EU clients needs authorisation from a national competent authority before it starts.",
    "title": "MiCA CASP Authorisation: Which Services Need It | AutoCat",
    "desc": "A MiCA crypto-asset service provider (CASP) authorisation is needed for any of the ten services listed in Article 3(1)(16) of MiCA: custody and administration, operation of a trading platform…",
    "keywords": "crypto mica casp authorisation scope, regulation mica, crypto services need",
    "lede": "MiCA replaced twenty-seven national crypto regimes with one EU-wide licence. The scope is defined by the list of ten crypto-asset services rather than by the name of the business, so a wallet, a brokerage, an adviser and an order desk can all be CASPs.",
    "short": [
      {
        "b": "Ten listed services.",
        "t": "Authorisation is needed for each service a firm offers to EU clients."
      },
      {
        "b": "Activity, not branding.",
        "t": "Calling a product a wallet or a dashboard does not move it outside the CASP list."
      },
      {
        "b": "One licence, EU passport.",
        "t": "A national authorisation can be notified to every other member state."
      }
    ],
    "blocks": [
      {
        "h": "The ten services in the CASP scope",
        "p": [
          "Article 3(1)(16) lists ten crypto-asset services. A firm may apply for a subset or all of them, but the application is assessed service by service: the regulator looks at what the firm actually does, including whether it holds client keys, matches orders or moves assets on a client's instruction."
        ],
        "table": {
          "head": [
            "MiCA service",
            "Typical example"
          ],
          "rows": [
            [
              "Custody and administration",
              "An exchange or custodian holding keys for clients"
            ],
            [
              "Operation of a trading platform",
              "A crypto exchange matching client orders"
            ],
            [
              "Exchange of crypto for funds",
              "A brokerage app selling crypto for euros"
            ],
            [
              "Exchange of crypto for crypto",
              "A swap desk or aggregator executing the trade"
            ],
            [
              "Execution of orders",
              "A broker that executes a client order"
            ],
            [
              "Placing of crypto-assets",
              "A placing agent that distributes a new token"
            ],
            [
              "Reception and transmission of orders",
              "An order-routing service"
            ],
            [
              "Advice on crypto-assets",
              "A personalised recommendation service"
            ],
            [
              "Portfolio management",
              "A managed crypto account"
            ],
            [
              "Transfer services",
              "Moving crypto on a client's behalf"
            ]
          ]
        }
      },
      {
        "h": "What usually stays outside MiCA's CASP list",
        "p": [
          "Software that never touches client keys or client orders is usually outside the list. A self-custody wallet, a block explorer and a public price dashboard are examples. However, arranging a sale for a token issuer, routing an order into a pool or holding a recovery key for a customer can bring the operator into scope."
        ],
        "ul": [
          "A self-custody wallet where the user keeps the seed phrase.",
          "An explorer or price dashboard that only reads public chain data.",
          "A firm that only writes software for an authorised CASP."
        ]
      },
      {
        "h": "When a firm needs a European authorisation",
        "p": [
          "A firm outside the EU can serve EU clients only in narrow cases. Under MiCA's reverse-solicitation rule a service may be provided at the client's own initiative without authorisation, but marketing that reaches EU users, an EU representative or an EU-facing domain is treated as soliciting business."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which crypto services need a MiCA CASP authorisation in the EU?",
        "a": "A MiCA crypto-asset service provider (CASP) authorisation is needed for any of the ten services listed in Article 3(1)(16) of MiCA: custody and administration, operation of a trading platform, exchanging crypto for funds, exchanging crypto for other crypto, executing orders, placing, receiving and transmitting orders, advice, portfolio management and transfer services. A firm that offers even one of these services to EU clients needs authorisation from a national competent authority before it starts."
      },
      {
        "q": "Can a firm apply for only one of the ten services?",
        "a": "Yes. The application can cover a subset of the ten services. The authorisation lists the services granted, and adding another service later requires extending the authorisation first."
      },
      {
        "q": "Does a crypto wallet app need a MiCA licence?",
        "a": "Only if it acts for users: holding keys, routing orders or transferring assets on their behalf. A self-custody wallet whose keys never leave the user's device is generally not a CASP service."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-application-documents",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What documents does a MiCA CASP authorisation application require?",
    "shortQ": "A MiCA CASP application package includes the identity and suitability documents for managers and qualifying owners, a programme of operations, a governance and internal control description, an ICT and security policy, a conflicts-of-interest policy, a complaints procedure, a client-asset safeguarding description, a business continuity plan and evidence of the minimum own funds. The national competent authority may request more and must decide within forty working days once the file is complete.",
    "title": "MiCA CASP Application: Documents the Regulator Wants | AutoCat",
    "desc": "A MiCA CASP application package includes the identity and suitability documents for managers and qualifying owners, a programme of operations, a governance and internal control description, an ICT…",
    "keywords": "crypto mica casp application documents, regulation mica, documents mica casp",
    "lede": "MiCA harmonises the application file across the EU. Most of the work is done before filing: a gap in the governance file or in the safeguarding description is the usual reason an application is stopped at day one.",
    "short": [
      {
        "b": "Suitability file first.",
        "t": "Managers and qualifying shareholders need documented fit-and-proper evidence."
      },
      {
        "b": "Operations and controls.",
        "t": "The regulator reads the programme of operations, policies and security plan together."
      },
      {
        "b": "Own funds proof.",
        "t": "Bank confirmation or audited accounts show the required minimum capital is in place."
      }
    ],
    "blocks": [
      {
        "h": "Core documents in a CASP file",
        "p": [
          "The application goes to the competent authority of the member state where the applicant has its registered office or, for a branch, where the branch is located. MiCA Annexes set the content, and national regulators publish their own submission portals and checklists, so the same firm may need extra local forms on top of the EU core package."
        ],
        "table": {
          "head": [
            "Application item",
            "What the regulator checks"
          ],
          "rows": [
            [
              "Identity and ownership",
              "All qualifying holdings and the group structure"
            ],
            [
              "Fit and proper managers",
              "Experience, integrity and no relevant convictions"
            ],
            [
              "Programme of operations",
              "Services offered, target clients, distribution channels"
            ],
            [
              "Governance and controls",
              "Board structure, risk, compliance and internal audit"
            ],
            [
              "ICT and security",
              "Systems, resilience, outsourcing and incident response"
            ],
            [
              "Client asset safeguarding",
              "Segregation, wallets, keys and reconciliation"
            ],
            [
              "Own funds evidence",
              "Minimum capital for the classes applied for"
            ],
            [
              "Complaints policy",
              "How client complaints are logged and answered"
            ]
          ]
        }
      },
      {
        "h": "Governance and control policies",
        "p": [
          "Governance documents must show who controls the firm, how managers are fit and proper, how conflicts are identified and how the firm keeps client assets separate and complete. A firm that plans to hold client crypto must describe wallet architecture, key management, reconciliation and the treatment of forks, staking and private keys."
        ]
      },
      {
        "h": "After filing: questions and the forty-day clock",
        "p": [
          "If the file is incomplete, the regulator can ask for missing documents and the assessment clock restarts once it receives them. The legal deadline is forty working days from a complete application, but the authority may consult other supervisors and refuse the application with reasons."
        ]
      }
    ],
    "faq": [
      {
        "q": "What documents does a MiCA CASP authorisation application require?",
        "a": "A MiCA CASP application package includes the identity and suitability documents for managers and qualifying owners, a programme of operations, a governance and internal control description, an ICT and security policy, a conflicts-of-interest policy, a complaints procedure, a client-asset safeguarding description, a business continuity plan and evidence of the minimum own funds. The national competent authority may request more and must decide within forty working days once the file is complete."
      },
      {
        "q": "How long does a MiCA CASP authorisation take?",
        "a": "Once the application is complete, the national competent authority has around forty working days to assess it and decide. Additional information requests can extend the practical time."
      },
      {
        "q": "Which regulator receives a MiCA application?",
        "a": "The national competent authority of the member state where the applicant has its registered office or where it intends to operate a branch. MiCA does not use a single EU-wide filing unless the regulator offers one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "How do I read an exchange's proof of reserves and Merkle tree report?",
        "d": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many…"
      },
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-passporting-notification",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How does a MiCA CASP passport into another EU member state?",
    "shortQ": "A CASP authorised in one EU member state can provide the authorised services in other member states by notifying its home competent authority. It submits a file naming the services and the host state, and the home authority shares it with the host authority and ESMA. The firm then becomes authorised to operate in the host state through a branch or directly, without a separate full licence there.",
    "title": "MiCA CASP Passporting and Branch Notification | AutoCat",
    "desc": "A CASP authorised in one EU member state can provide the authorised services in other member states by notifying its home competent authority.",
    "keywords": "crypto mica casp passporting notification, regulation mica, mica casp passport",
    "lede": "Passporting is one of MiCA's central promises: one authorisation, thirty EU and EEA markets. The process is a notification rather than a second licence, but it starts only after the home authorisation is granted.",
    "short": [
      {
        "b": "Notify before you operate.",
        "t": "The home regulator must forward the passport file before the host-state activity begins."
      },
      {
        "b": "Services and states are listed.",
        "t": "The notice says which of the authorised services will be offered and in which member state."
      },
      {
        "b": "Host authority joins.",
        "t": "The host regulator can supervise conduct and can take measures in its own market."
      }
    ],
    "blocks": [
      {
        "h": "What the passport notification contains",
        "p": [
          "Article 65 sets the procedure. The CASP tells its home competent authority which member state it wants to operate in, which services it will provide and whether it will use a branch or an agent. The home authority checks the file, forwards it to the host authority and ESMA, and the firm can start after the statutory information procedure runs."
        ],
        "table": {
          "head": [
            "Passport element",
            "Why it matters"
          ],
          "rows": [
            [
              "Target member state",
              "The host authority must know where the service will be offered"
            ],
            [
              "Services list",
              "Only authorised services can be passported"
            ],
            [
              "Branch details",
              "Address, local management and contact point"
            ],
            [
              "Operating model",
              "Direct cross-border service or branch/agent"
            ],
            [
              "Records and reporting",
              "Host regulator needs to reach the compliance contact"
            ]
          ]
        }
      },
      {
        "h": "Branch or cross-border service",
        "p": [
          "For a branch, the notice also includes the branch address, the staff responsible for the branch and a description of the services to be provided there. For cross-border services without a branch, the details are lighter but the firm remains bound by the host state's conduct and marketing rules."
        ]
      },
      {
        "h": "What happens if the host state objects",
        "p": [
          "The host authority cannot demand a second full CASP authorisation. It may ask questions and can take proportionate measures if the firm breaks local rules or if there is a serious risk to customers. The home authority remains the supervisor of authorisation and prudential matters."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a MiCA CASP passport into another EU member state?",
        "a": "A CASP authorised in one EU member state can provide the authorised services in other member states by notifying its home competent authority. It submits a file naming the services and the host state, and the home authority shares it with the host authority and ESMA. The firm then becomes authorised to operate in the host state through a branch or directly, without a separate full licence there."
      },
      {
        "q": "Can a MiCA CASP open a branch in another EU state without a new licence?",
        "a": "Yes. Once the passport notification is processed, the CASP can provide its authorised services through a branch in the host member state. The host authority supervises the branch's conduct rules."
      },
      {
        "q": "Can a CASP passport a service it was not authorised for?",
        "a": "No. Passporting only covers the services listed in the home authorisation. The firm should apply to add a service at home before notifying other states of it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      }
    ]
  },
  {
    "slug": "crypto-mica-grandfathering-transitional-period",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Can a crypto firm still operate under MiCA grandfathering after December 2025?",
    "shortQ": "MiCA let member states allow existing crypto firms to continue operating under national law until 1 July 2026 at the latest, provided they applied for a CASP authorisation in time. That transitional window has now closed, so a firm that has not received MiCA authorisation should not be offering regulated services to EU clients. Only national rules that were already in force and the limited reverse-solicitation exemption remain.",
    "title": "MiCA Grandfathering and the End of Transition | AutoCat",
    "desc": "MiCA let member states allow existing crypto firms to continue operating under national law until 1 July 2026 at the latest, provided they applied for a CASP authorisation in time.",
    "keywords": "crypto mica grandfathering transitional period, regulation mica, crypto firm still",
    "lede": "The transitional clause in Article 143 gave national regulators up to eighteen months to move legacy operators into the MiCA regime. It was a bridge for existing firms, not a permanent exemption, and the bridge ended by mid-2026.",
    "short": [
      {
        "b": "The window ended by 1 July 2026.",
        "t": "No member state could extend the transitional run beyond that date."
      },
      {
        "b": "It was only for existing firms.",
        "t": "New entrants never had grandfathering; they needed authorisation from day one."
      },
      {
        "b": "Filing was not approval.",
        "t": "An application in the queue did not protect a firm that failed to get a licence."
      }
    ],
    "blocks": [
      {
        "h": "How Article 143 worked",
        "p": [
          "Article 143 allowed each member state to give crypto-asset service providers that were already operating under its national law a temporary period to keep operating while they applied for authorisation. The maximum period ran until 1 July 2026, and regulators had to publish which firms used it."
        ],
        "table": {
          "head": [
            "Date",
            "What changed"
          ],
          "rows": [
            [
              "30 June 2024",
              "MiCA stablecoin titles apply"
            ],
            [
              "30 December 2024",
              "CASP regime starts; transitional window may begin"
            ],
            [
              "30 December 2025",
              "Latest date to have applied for grandfathering in states that used it"
            ],
            [
              "1 July 2026",
              "Maximum end of the Article 143 transitional period"
            ]
          ]
        }
      },
      {
        "h": "What a firm should check after the cut-off",
        "p": [
          "A licence application did not automatically extend grandfathering in every state. Where the transitional permission was conditional on a complete application or local registration, the firm needed to satisfy those conditions. By the end of June 2026 the regulator had to have granted the authorisation or the firm had to stop the regulated activity."
        ]
      },
      {
        "h": "What happens to clients of an unauthorised firm",
        "p": [
          "A firm that continued offering regulated services without authorisation after the cut-off risks enforcement, fines, orders to stop and public warnings. Customers can also check the national register or ESMA's public register to see whether a firm and the specific service it offers are actually authorised."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a crypto firm still operate under MiCA grandfathering after December 2025?",
        "a": "MiCA let member states allow existing crypto firms to continue operating under national law until 1 July 2026 at the latest, provided they applied for a CASP authorisation in time. That transitional window has now closed, so a firm that has not received MiCA authorisation should not be offering regulated services to EU clients. Only national rules that were already in force and the limited reverse-solicitation exemption remain."
      },
      {
        "q": "Does MiCA grandfathering apply to new crypto businesses?",
        "a": "No. The transitional clause was only for providers that were already operating under national law before the MiCA application date. New businesses needed authorisation before starting."
      },
      {
        "q": "How do I check whether a firm is still allowed to serve EU clients?",
        "a": "Check the firm's name and exact service on the home-state regulator's public CASP register or ESMA's register. A license for custody does not cover trading or transfer services."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      }
    ]
  },
  {
    "slug": "crypto-mica-white-paper-notification",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When must a crypto-asset white paper be notified under MiCA?",
    "shortQ": "Any person offering crypto-assets to the public in the EU, other than asset-referenced or e-money tokens, must publish a white paper and notify it to the home-state competent authority before the offer starts. The same applies to admitting a crypto-asset to a trading platform. A white paper is required for most initial sales and exchange listings, while pure airdrops and certain exempt offers do not need one.",
    "title": "MiCA White Paper: When It Must Be Notified | AutoCat",
    "desc": "Any person offering crypto-assets to the public in the EU, other than asset-referenced or e-money tokens, must publish a white paper and notify it to the home-state competent authority before the…",
    "keywords": "crypto mica white paper notification, regulation mica, crypto asset white",
    "lede": "The white paper is MiCA's disclosure layer for ordinary crypto-assets. It is not approved by the regulator, but the offer cannot lawfully start until the notified document and its marketing are available to buyers.",
    "short": [
      {
        "b": "Notify before the offer.",
        "t": "The draft white paper goes to the competent authority at least twenty working days before the intended date."
      },
      {
        "b": "Publish a summary.",
        "t": "A short summary must be easy to read and must warn that the tokens can lose value."
      },
      {
        "b": "One white paper per asset.",
        "t": "The issuer uses one passportable document for offers across the EU."
      }
    ],
    "blocks": [
      {
        "h": "When a white paper is triggered",
        "p": [
          "Article 4 of MiCA applies to a public offer of crypto-assets or to their admission to trading on a MiCA-regulated trading platform. The white paper must include the identity of the offeror, the project, the legal characteristics of the asset, the risks and the environmental impact information where relevant. The offeror notifies the authority where it is established and publishes the paper on its website."
        ],
        "table": {
          "head": [
            "Situation",
            "MiCA white-paper duty"
          ],
          "rows": [
            [
              "Public sale of a utility token",
              "Notify and publish before the offer"
            ],
            [
              "Listing on an EU trading platform",
              "The platform's admission requires a white paper"
            ],
            [
              "Free airdrop",
              "Generally exempt from the white paper rule"
            ],
            [
              "Offer to fewer than 150 persons",
              "Exempt in many cases"
            ],
            [
              "ART or EMT stablecoin",
              "Separate authorisation and disclosure rules"
            ]
          ]
        }
      },
      {
        "h": "What the notice and publication require",
        "p": [
          "The regulator may ask for changes or object if the document is incomplete or misleading, but a white paper is not a regulator approval. The white paper and any marketing must be fair, clear and not misleading, and the offeror must give investors a right of withdrawal in certain events."
        ]
      },
      {
        "h": "Offers that are exempt or outside the rule",
        "p": [
          "MiCA exempts some offers, such as free distributions and offers limited to qualified investors or fewer than 150 persons per member state. Even when a white paper is not required, general consumer-protection and anti-fraud rules still apply, and the marketing cannot promise returns or hide the risks."
        ]
      }
    ],
    "faq": [
      {
        "q": "When must a crypto-asset white paper be notified under MiCA?",
        "a": "Any person offering crypto-assets to the public in the EU, other than asset-referenced or e-money tokens, must publish a white paper and notify it to the home-state competent authority before the offer starts. The same applies to admitting a crypto-asset to a trading platform. A white paper is required for most initial sales and exchange listings, while pure airdrops and certain exempt offers do not need one."
      },
      {
        "q": "Does the regulator approve a MiCA white paper?",
        "a": "No. The national authority is notified and may comment, but approval is not the model. The offeror is responsible for the accuracy of the document."
      },
      {
        "q": "Can a white paper be reused across the EU?",
        "a": "Yes. Once correctly notified and published, the white paper can be used for offers in other member states through the home-state notification system."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-sec-exchange-new-device-login-alert.html",
        "t": "I got a 'new device login' alert from my exchange — is it me or an attacker?",
        "d": "Open the exchange app and read the login history for the exact time, location and device: if it matches your own login or a VPN changing…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      }
    ]
  },
  {
    "slug": "crypto-mica-white-paper-content-requirements",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What must a MiCA crypto-asset white paper contain?",
    "shortQ": "A MiCA crypto-asset white paper starts with a readable summary, then gives the offeror's and the project team's identity, the asset's technical and legal characteristics, the risks, the total and circulating supply, the subscription details, the use of proceeds and the environmental impact. It must be fair, clear and not misleading, and the summary must carry the required warning that the asset may lose its value.",
    "title": "MiCA White Paper Contents: Required Sections | AutoCat",
    "desc": "A MiCA crypto-asset white paper starts with a readable summary, then gives the offeror's and the project team's identity, the asset's technical and legal characteristics, the risks, the total and…",
    "keywords": "crypto mica white paper content requirements, regulation mica, mica crypto asset",
    "lede": "MiCA Annex I sets the sections for an ordinary crypto-asset white paper. The test is whether a retail reader can understand what is being sold, what the token does and what happens if the project fails.",
    "short": [
      {
        "b": "Summary with a warning.",
        "t": "The summary is short, plain-language and states that the token can lose all its value."
      },
      {
        "b": "Asset and project facts.",
        "t": "Technology, supply, rights attached to the token and the issuer's identity are mandatory."
      },
      {
        "b": "Risks and proceeds.",
        "t": "The paper must explain the main risks and how the money raised will be used."
      }
    ],
    "blocks": [
      {
        "h": "The mandatory sections",
        "p": [
          "Annex I lists the content: the offeror's details, the project's description, the crypto-asset's characteristics including the consensus mechanism and the rights granted, the risks for purchasers, the subscription terms and the use of funds. If the asset is not backed by anything, the paper must say so rather than imply safety from volatility."
        ],
        "table": {
          "head": [
            "Annex I section",
            "Content"
          ],
          "rows": [
            [
              "Summary",
              "Short, plain-language overview and risk warning"
            ],
            [
              "Part A",
              "Offeror, project, asset characteristics and risks"
            ],
            [
              "Part B",
              "Offer terms, subscription, use of proceeds and costs"
            ],
            [
              "Part C",
              "Technology, consensus and environmental indicators"
            ],
            [
              "Part D",
              "Rights, obligations and dispute resolution"
            ],
            [
              "Part E",
              "Main risks and mitigation"
            ]
          ]
        }
      },
      {
        "h": "What makes a white paper misleading",
        "p": [
          "The document must not make promises of profit unless they are factual and justified, and it must not suggest that a regulator has approved the offer. Contradictions between the white paper, the website and social posts are a common enforcement issue because the marketing is read together with the paper."
        ]
      },
      {
        "h": "Environmental and technical disclosures",
        "p": [
          "For Proof-of-Stake or other energy-relevant designs the offeror must describe the environmental impact using the required indicators. The summary should help a non-expert decide whether to read on, but it cannot hide a material risk that appears later in the document."
        ]
      }
    ],
    "faq": [
      {
        "q": "What must a MiCA crypto-asset white paper contain?",
        "a": "A MiCA crypto-asset white paper starts with a readable summary, then gives the offeror's and the project team's identity, the asset's technical and legal characteristics, the risks, the total and circulating supply, the subscription details, the use of proceeds and the environmental impact. It must be fair, clear and not misleading, and the summary must carry the required warning that the asset may lose its value."
      },
      {
        "q": "Does a white paper need a lawyer's sign-off?",
        "a": "MiCA does not prescribe one form of review, but the issuer is liable for the statements. Many teams use external counsel because a misleading white paper can lead to liability and regulatory orders."
      },
      {
        "q": "Can the white paper be changed after publication?",
        "a": "Material changes require an updated white paper and a new notification, and buyers should be told. The offeror cannot quietly edit an offer document after sales begin."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      }
    ]
  },
  {
    "slug": "crypto-mica-marketing-communications-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What marketing rules apply to crypto promotions under MiCA?",
    "shortQ": "Marketing material under MiCA must be fair, clear and not misleading, consistent with the white paper, and must not promise returns or imply that regulation guarantees safety. It has to identify the offeror, name the risks and be clearly labelled as a promotion. For an authorised CASP the marketing is also controlled by the trading and conduct rules of the home member state.",
    "title": "MiCA Crypto Marketing Rules and Fair Promotions | AutoCat",
    "desc": "Marketing material under MiCA must be fair, clear and not misleading, consistent with the white paper, and must not promise returns or imply that regulation guarantees safety.",
    "keywords": "crypto mica marketing communications rules, regulation mica, marketing rules apply",
    "lede": "MiCA brought crypto advertising under the same fairness principle as financial promotions in the EU. The practical test is whether a reader sees who is selling, what the token is and the risk, not only the upside.",
    "short": [
      {
        "b": "Consistent with the white paper.",
        "t": "A promo cannot claim something the offeror has not disclosed in the paper."
      },
      {
        "b": "No guaranteed returns.",
        "t": "Promises of fixed profit or risk-free staking are a red flag for enforcers."
      },
      {
        "b": "Identify the promoter.",
        "t": "Paid influencer posts must clearly show who is behind the promotion."
      }
    ],
    "blocks": [
      {
        "h": "The fairness principle",
        "p": [
          "Article 7 of MiCA requires all marketing communications about a crypto-asset offer to be fair, clear and not misleading. They must be consistent with the white paper, state that a white paper is available and show where to get it. Statements about the benefits must be balanced with the main risks."
        ],
        "table": {
          "head": [
            "Marketing claim",
            "MiCA problem"
          ],
          "rows": [
            [
              "Guaranteed 20% staking APR",
              "Implies a return that is not guaranteed"
            ],
            [
              "Regulated in the EU",
              "Suggests an asset-specific approval that MiCA does not give"
            ],
            [
              "Limited time only, price will rise",
              "Creates a false sense of urgency without a factual basis"
            ],
            [
              "As seen on [celebrity]",
              "Misleads unless the endorsement is real and disclosed"
            ],
            [
              "Free airdrop, just connect",
              "May hide a wallet-draining signature request"
            ]
          ]
        }
      },
      {
        "h": "Paid influencers and affiliate posts",
        "p": [
          "Influencers and affiliates are caught when they promote on behalf of an issuer or a CASP. The regulator looks at whether the payment was disclosed, whether the post makes an investment guarantee and whether it includes the required warning. Deleting a post quickly is not a defence if the regulator already has the capture."
        ]
      },
      {
        "h": "Penalties and stop orders",
        "p": [
          "'Airdrop' campaigns, follow-and-repost drives and referral rewards should not promise an economic benefit that depends on recruiting others. A scheme that depends mainly on new members paying earlier ones is a pyramid rather than a giveaway, regardless of what the post calls it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What marketing rules apply to crypto promotions under MiCA?",
        "a": "Marketing material under MiCA must be fair, clear and not misleading, consistent with the white paper, and must not promise returns or imply that regulation guarantees safety. It has to identify the offeror, name the risks and be clearly labelled as a promotion. For an authorised CASP the marketing is also controlled by the trading and conduct rules of the home member state."
      },
      {
        "q": "Does a MiCA white paper need to be shown in an ad?",
        "a": "No full paper has to fit in an ad, but the marketing must point to where the white paper is available and must not contradict it. The summary and the risks cannot be omitted from the offer communication."
      },
      {
        "q": "Are influencer crypto posts regulated under MiCA?",
        "a": "Yes when they promote a crypto-asset offer or a CASP on the issuer's behalf. Paid promotions must disclose the payment and comply with the same fair, clear and not misleading standard."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      }
    ]
  },
  {
    "slug": "crypto-mica-stablecoin-emt-authorisation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Who can issue an e-money token (EMT) under MiCA?",
    "shortQ": "An e-money token under MiCA can be issued only by a credit institution or an electronic money institution authorised in the EU, or by a person that obtains an EMI authorisation through the MiCA route. The issuer must notify the competent authority and maintain a one-to-one reserve of funds for each token in circulation. It must allow holders to redeem at par at any time and may not pay interest.",
    "title": "MiCA E-Money Token Issuers: Who Can Issue EMTs | AutoCat",
    "desc": "An e-money token under MiCA can be issued only by a credit institution or an electronic money institution authorised in the EU, or by a person that obtains an EMI authorisation through the MiCA route.",
    "keywords": "crypto mica stablecoin emt authorisation, regulation mica, issue money token",
    "lede": "MiCA treats an EMT as a digital form of electronic money. The issuer is not a generic crypto company: the licence, the reserve and the redemption promise come from the e-money framework, extended to tokens on distributed ledgers.",
    "short": [
      {
        "b": "Credit or e-money institution.",
        "t": "Only an authorised credit institution or EMI can issue an EMT."
      },
      {
        "b": "One-to-one reserve.",
        "t": "Funds equal to every token in issue must be held safely and separately."
      },
      {
        "b": "Redeem at par.",
        "t": "Holders can redeem at any time, and the issuer cannot pay interest."
      }
    ],
    "blocks": [
      {
        "h": "What counts as an EMT",
        "p": [
          "Article 48 of MiCA defines an e-money token as a crypto-asset that purports to maintain a stable value by referencing one official currency. The token must be issued by a credit institution or an e-money institution that has notified its national competent authority, and the issuer has to keep the reserve in cash, central-bank deposits or other highly liquid assets."
        ],
        "table": {
          "head": [
            "EMT rule",
            "Requirement"
          ],
          "rows": [
            [
              "Issuer type",
              "Credit institution or authorised e-money institution"
            ],
            [
              "Reserve",
              "1:1 in funds, segregated and liquid"
            ],
            [
              "Redemption",
              "At par at any time, with a fair fee policy"
            ],
            [
              "Interest",
              "Prohibited on the token itself"
            ],
            [
              "Disclosure",
              "White paper and regular reserve reporting"
            ],
            [
              "Wind-down",
              "Recovery and orderly redemption plan"
            ]
          ]
        }
      },
      {
        "h": "Reserve and redemption rules",
        "p": [
          "The issuer must publish a white paper, a reserve policy and periodic reports on the reserve. The tokens must be redeemable at par at the holder's request, including when the issuer is in stress. The issuer must set up a recovery and orderly wind-down plan."
        ]
      },
      {
        "h": "Limits on activities",
        "p": [
          "An EMT issuer may not grant interest or other benefits tied to the length of time a holder keeps the token. MiCA is also wary of the token being used as a deposit product: any other product built on top of it, such as a yield wrapper, has to fit the wider financial rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can issue an e-money token (EMT) under MiCA?",
        "a": "An e-money token under MiCA can be issued only by a credit institution or an electronic money institution authorised in the EU, or by a person that obtains an EMI authorisation through the MiCA route. The issuer must notify the competent authority and maintain a one-to-one reserve of funds for each token in circulation. It must allow holders to redeem at par at any time and may not pay interest."
      },
      {
        "q": "Can a tech company issue a euro stablecoin without a bank licence?",
        "a": "Not as an EMT. It has to be an authorised e-money institution or partner with one that is authorised. MiCA does not create a light standalone licence for a stablecoin startup."
      },
      {
        "q": "Is an e-money token covered by deposit insurance?",
        "a": "No. The funds backing an EMT are safeguarded under the e-money regime, not insured as bank deposits, so the issuer's segregation and custody arrangements are what protect holders."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      },
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      }
    ]
  },
  {
    "slug": "crypto-mica-asset-referenced-token-art",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What is an asset-referenced token (ART) under MiCA and when is authorisation needed?",
    "shortQ": "An asset-referenced token is a crypto-asset that maintains value by referencing anything other than a single official currency, such as a basket of currencies, a commodity or a bundle of assets. An ART issuer needs prior authorisation from a national competent authority, a white paper approved through the ART procedure and a reserve of assets that matches the token's claim. Most ART issuers must be established in the EU.",
    "title": "MiCA Asset-Referenced Tokens (ART): Rules | AutoCat",
    "desc": "An asset-referenced token is a crypto-asset that maintains value by referencing anything other than a single official currency, such as a basket of currencies, a commodity or a bundle of assets.",
    "keywords": "crypto mica asset referenced token art, regulation mica, asset referenced token",
    "lede": "ARTs are the heavier of MiCA's two stablecoin categories. A euro or dollar EMT can lean on the e-money licence; a token backed by several currencies, gold or a basket needs a full MiCA authorisation.",
    "short": [
      {
        "b": "Not tied to one currency.",
        "t": "An ART references a basket, commodity or other asset, not just one official currency."
      },
      {
        "b": "Prior authorisation.",
        "t": "The issuer applies to its national regulator before issuing or offering the token."
      },
      {
        "b": "Backed by a reserve.",
        "t": "Assets must match the claim and be segregated from the issuer's own assets."
      }
    ],
    "blocks": [
      {
        "h": "ART versus EMT",
        "p": [
          "Article 16 of MiCA says an ART is a crypto-asset that references, directly or indirectly, other values or rights, including one or more official currencies, but is not an e-money token. The distinction is practical: a US dollar-pegged token is an EMT; a token backed by a 50/50 dollar-euro basket or by gold is an ART."
        ],
        "table": {
          "head": [
            "Feature",
            "ART",
            "EMT"
          ],
          "rows": [
            [
              "Reference asset",
              "Basket, commodity or several values",
              "One official currency"
            ],
            [
              "Issuer licence",
              "MiCA authorisation, EU established",
              "E-money institution or credit institution"
            ],
            [
              "White paper",
              "Assessed by the regulator",
              "Notified"
            ],
            [
              "Reserve",
              "Assets matching the reference basket",
              "1:1 funds for the single currency"
            ],
            [
              "Interest",
              "Restricted",
              "Prohibited"
            ]
          ]
        }
      },
      {
        "h": "Authorisation and the white paper",
        "p": [
          "An ART issuer must be an EU-established legal entity (with limited exceptions), apply to the national competent authority with a programme of operations, governance information, the white paper and a reserve custody plan, and obtain authorisation before any offer or admission to trading. The white paper is assessed by the regulator rather than merely notified."
        ]
      },
      {
        "h": "Reserve and governance obligations",
        "p": [
          "The reserve assets must cover the tokens in issue at all times and be held separately from the issuer's estate. Significant ARTs face tighter limits on activities and a stronger supervisory role for the EBA. The issuer must also have a credible recovery and wind-down plan so redemptions can continue if the business fails."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an asset-referenced token (ART) under MiCA and when is authorisation needed?",
        "a": "An asset-referenced token is a crypto-asset that maintains value by referencing anything other than a single official currency, such as a basket of currencies, a commodity or a bundle of assets. An ART issuer needs prior authorisation from a national competent authority, a white paper approved through the ART procedure and a reserve of assets that matches the token's claim. Most ART issuers must be established in the EU."
      },
      {
        "q": "Is a token backed by gold an ART?",
        "a": "Yes. A gold-backed token references a commodity rather than a single official currency, so it normally falls under the ART regime, with a reserve of the actual assets."
      },
      {
        "q": "Can an ART issuer be based outside the EU?",
        "a": "MiCA allows only limited exceptions. The general rule is that the issuer must be a legal entity established in the EU, so offshore issuers often use an EU subsidiary."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      }
    ]
  },
  {
    "slug": "crypto-mica-emt-reserve-requirements",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What reserve assets must back an e-money token under MiCA?",
    "shortQ": "An EMT reserve must equal at least 100 percent of the tokens in circulation and be made up of funds in cash, deposits with credit institutions, money-market instruments or central-bank deposits that can be redeemed quickly. The reserve must be held separately from the issuer's own money and protected against claims of the issuer's creditors. The issuer must publish a reserve composition report regularly.",
    "title": "MiCA EMT Reserves: What Must Back the Token | AutoCat",
    "desc": "An EMT reserve must equal at least 100 percent of the tokens in circulation and be made up of funds in cash, deposits with credit institutions, money-market instruments or central-bank deposits that…",
    "keywords": "crypto mica emt reserve requirements, regulation mica, reserve assets back",
    "lede": "The one-to-one rule is the core of the EMT promise. It matters less where the euros sit than whether they can actually be returned when holders redeem, including under stress.",
    "short": [
      {
        "b": "100 percent backing.",
        "t": "For every token in issue there must be a euro of safe, liquid assets."
      },
      {
        "b": "Segregated and protected.",
        "t": "The reserve is held for token holders, not as part of the issuer's own estate."
      },
      {
        "b": "Frequent disclosure.",
        "t": "The issuer publishes how the reserve is invested and audited."
      }
    ],
    "blocks": [
      {
        "h": "Which assets qualify",
        "p": [
          "Article 54 of MiCA requires the issuer to hold assets equal in value to the monetary value of the EMT, in a segregated reserve. Permitted assets include cash, bank deposits and central-bank deposits. The issuer has to invest the reserve so that it can meet redemptions without delay and with minimal loss."
        ],
        "table": {
          "head": [
            "Reserve point",
            "MiCA rule"
          ],
          "rows": [
            [
              "Coverage",
              "At least 100% of tokens outstanding"
            ],
            [
              "Eligible assets",
              "Cash, bank deposits, central bank deposits, secure liquid instruments"
            ],
            [
              "Segregation",
              "Held apart from the issuer's own funds"
            ],
            [
              "Valuation",
              "Conservative and reviewed frequently"
            ],
            [
              "Reporting",
              "Periodic public reserve reports and audit"
            ],
            [
              "Liquidity",
              "Ability to meet redemptions at par on demand"
            ]
          ]
        }
      },
      {
        "h": "Custody and safeguarding",
        "p": [
          "The reserve has to be insulated from the issuer's creditors. If the issuer holds the money with a bank, it still has to keep the account separate and document that the funds belong to token holders. A deficit is not something the issuer can fill later with its own equity without notifying the regulator."
        ]
      },
      {
        "h": "Reporting and stress testing",
        "p": [
          "The issuer publishes the reserve composition and has an audit of the reserve. It also runs liquidity stress scenarios to check that it can redeem a run of holders without selling assets at a loss."
        ]
      }
    ],
    "faq": [
      {
        "q": "What reserve assets must back an e-money token under MiCA?",
        "a": "An EMT reserve must equal at least 100 percent of the tokens in circulation and be made up of funds in cash, deposits with credit institutions, money-market instruments or central-bank deposits that can be redeemed quickly. The reserve must be held separately from the issuer's own money and protected against claims of the issuer's creditors. The issuer must publish a reserve composition report regularly."
      },
      {
        "q": "Can an EMT reserve be invested in government bonds?",
        "a": "The eligible asset list under MiCA is limited to highly liquid, low-risk instruments, and the issuer has to show it can redeem quickly. A bond-heavy reserve that cannot be sold at par on demand would not meet the promise."
      },
      {
        "q": "What happens if the reserve falls below 100 percent?",
        "a": "The issuer must restore full backing without delay and inform the regulator. Continued shortfall is an enforcement matter and can lead to restrictions or withdrawal of the licence."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      },
      {
        "h": "/qa/crypto-stable-algorithmic-ust-collapse.html",
        "t": "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
        "d": "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When…"
      },
      {
        "h": "/qa/crypto-stable-eip-3009-transfer-with-authorization.html",
        "t": "How does USDC's transferWithAuthorization (EIP-3009) move tokens without the sender paying gas?",
        "d": "EIP-3009 lets the token holder sign an off-chain authorization — from, to, value, validAfter, validBefore, a random nonce — under the…"
      }
    ]
  },
  {
    "slug": "crypto-mica-significant-emt-thresholds",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When does a stablecoin become significant under MiCA?",
    "shortQ": "A stablecoin becomes significant when it meets MiCA's thresholds for size and reach, such as a large market value, a very large number of holders or a high daily volume of transactions. A significant EMT or ART faces stricter requirements on reserves, liquidity, capital and supervision, and the EBA, ESMA and the European Central Bank are involved. The issuer must notify its regulator when it passes a threshold.",
    "title": "MiCA Significant EMT and ART Thresholds | AutoCat",
    "desc": "A stablecoin becomes significant when it meets MiCA's thresholds for size and reach, such as a large market value, a very large number of holders or a high daily volume of transactions.",
    "keywords": "crypto mica significant emt thresholds, regulation mica, stablecoin become significant",
    "lede": "Significance is MiCA's way of recognising that a stablecoin can become systemically important. The label adds rules and supervisors rather than removing any.",
    "short": [
      {
        "b": "Size, users or volume.",
        "t": "MiCA uses thresholds across market value, client numbers and transaction volume."
      },
      {
        "b": "More supervisors.",
        "t": "The EBA, ESMA and ECB join the national regulator for significant tokens."
      },
      {
        "b": "Extra duties.",
        "t": "Higher own funds, stronger liquidity and more frequent disclosure apply."
      }
    ],
    "blocks": [
      {
        "h": "The thresholds",
        "p": [
          "MiCA defines significance in Article 56 for ARTs and Article 57 for EMTs. The criteria include the number of holders, the value of the token or its market capitalisation and the scale of daily transactions. The Commission adopted technical standards that put numbers on the criteria, so issuers should check the current EBA and ESMA RTS rather than old commentary."
        ],
        "table": {
          "head": [
            "Factor",
            "What regulators look at"
          ],
          "rows": [
            [
              "Holders",
              "Number and profile of token holders"
            ],
            [
              "Market value",
              "Size of the token in issue"
            ],
            [
              "Transactions",
              "Daily number and value of transactions"
            ],
            [
              "Cross-border use",
              "Use across member states and in payments"
            ],
            [
              "Interconnectedness",
              "Connections to banks, funds and other crypto firms"
            ],
            [
              "Reserve quality",
              "Liquidity and composition of the backing assets"
            ]
          ]
        }
      },
      {
        "h": "What changes once a token is significant",
        "p": [
          "A significant token has to meet stricter requirements on reserve quality, liquidity and own funds. It may also face limits on its use as collateral or for other activities that could amplify a run. Supervisors publish the list of significant tokens and their issuers."
        ]
      },
      {
        "h": "Notification and ongoing monitoring",
        "p": [
          "If an issuer reaches a threshold it must notify the regulator, which informs the EBA and ESMA. Falling back below the threshold does not automatically remove the status; the regulators decide when the classification ends."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does a stablecoin become significant under MiCA?",
        "a": "A stablecoin becomes significant when it meets MiCA's thresholds for size and reach, such as a large market value, a very large number of holders or a high daily volume of transactions. A significant EMT or ART faces stricter requirements on reserves, liquidity, capital and supervision, and the EBA, ESMA and the European Central Bank are involved. The issuer must notify its regulator when it passes a threshold."
      },
      {
        "q": "Does a significant EMT need a higher reserve?",
        "a": "Significance brings stricter liquidity and reserve composition requirements and more frequent supervision, on top of the one-to-one backing that applies to all EMTs."
      },
      {
        "q": "Who decides if my token is significant?",
        "a": "The issuer must monitor the thresholds and notify its competent authority. The EBA, ESMA and the national regulator assess the classification using the MiCA criteria and technical standards."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      }
    ]
  },
  {
    "slug": "crypto-mica-interest-on-stablecoins-ban",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Does MiCA allow interest or rewards on e-money tokens?",
    "shortQ": "MiCA prohibits an EMT issuer from granting interest or any other benefit related to the length of time a holder keeps the token. The ban is aimed at preventing stablecoins from being marketed like deposits. A separate platform that pays yield for lending or staking is still subject to other laws, but the issuer itself cannot promise a return merely for holding the token.",
    "title": "MiCA: No Interest or Rewards on E-Money Tokens | AutoCat",
    "desc": "MiCA prohibits an EMT issuer from granting interest or any other benefit related to the length of time a holder keeps the token.",
    "keywords": "crypto mica interest on stablecoins ban, regulation mica, mica allow interest",
    "lede": "The ban closes a loophole: an EMT is money, not a deposit account. Paying holders to keep money there would blur that line and create a bank run risk.",
    "short": [
      {
        "b": "No interest on the token.",
        "t": "Issuers cannot pay interest or time-based rewards to EMT holders."
      },
      {
        "b": "No disguised yield.",
        "t": "A bonus tied to holding time or balance is treated like interest."
      },
      {
        "b": "Third-party products are separate.",
        "t": "A DeFi or lending product built on the token must obey its own rules."
      }
    ],
    "blocks": [
      {
        "h": "What the ban covers",
        "p": [
          "Article 48 of MiCA states that an EMT issuer shall not grant interest or any other benefit related to the length of time a holder keeps the token. The prohibition is not limited to an explicit interest rate: a loyalty bonus, a holding reward or a rebate that grows with time could be caught."
        ],
        "table": {
          "head": [
            "Arrangement",
            "Likely MiCA view"
          ],
          "rows": [
            [
              "Issuer pays 5% to EMT holders",
              "Prohibited"
            ],
            [
              "Issuer gives a bonus for holding 12 months",
              "Prohibited if tied to holding time"
            ],
            [
              "A lending platform pays interest to lenders",
              "Separate product, not an issuer payment"
            ],
            [
              "Merchant cashback in EMT",
              "Needs review; not a time-based reward"
            ],
            [
              "Staking rewards on an ETH liquid staking token",
              "Different asset and product, separate rules"
            ]
          ]
        }
      },
      {
        "h": "Why MiCA bans it",
        "p": [
          "The reason is financial stability. A payment stablecoin is meant to move quickly, not to operate as an uninsured deposit. If an issuer paid yield, holders would have a reason to leave money in the token, and a loss of confidence would turn into a sudden run with no deposit insurance behind it."
        ]
      },
      {
        "h": "How platforms and DeFi products fit",
        "p": [
          "The ban is on the issuer. A lending market, an exchange or a DeFi protocol that offers a separate yield product on top of an EMT is acting under its own licence and risk rules. Those products cannot use the issuer's name to imply that the yield comes from the reserve."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does MiCA allow interest or rewards on e-money tokens?",
        "a": "MiCA prohibits an EMT issuer from granting interest or any other benefit related to the length of time a holder keeps the token. The ban is aimed at preventing stablecoins from being marketed like deposits. A separate platform that pays yield for lending or staking is still subject to other laws, but the issuer itself cannot promise a return merely for holding the token."
      },
      {
        "q": "Can a stablecoin issuer pay staking rewards?",
        "a": "Not on an EMT as a reward for time held. The issuer cannot pay interest or a comparable benefit tied to holding the token."
      },
      {
        "q": "Are exchange earn products on stablecoins banned by MiCA?",
        "a": "MiCA's ban targets the EMT issuer. An exchange or lending platform offering a yield product is regulated under its own rules, and it must disclose that the return is not paid or guaranteed by the issuer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-algorithmic-ust-collapse.html",
        "t": "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
        "d": "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When…"
      },
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      }
    ]
  },
  {
    "slug": "crypto-mica-custody-segregation-assets",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How must a MiCA CASP segregate client crypto assets from its own?",
    "shortQ": "A MiCA CASP providing custody must keep client crypto assets separate from its own assets and from other clients' assets where required, hold them in clearly identified wallets or accounts, reconcile them regularly and keep records that trace each client's entitlement. It cannot use client assets for its own account or lend them out freely. The arrangement must survive the firm's insolvency.",
    "title": "MiCA Client Crypto Segregation and Safeguarding | AutoCat",
    "desc": "A MiCA CASP providing custody must keep client crypto assets separate from its own assets and from other clients' assets where required, hold them in clearly identified wallets or accounts…",
    "keywords": "crypto mica custody segregation assets, regulation mica, mica casp segregate",
    "lede": "MiCA's custody rules are built around the idea that a client's coins are not the firm's inventory. Segregation, reconciliation and records are the three things a supervisor tests first.",
    "short": [
      {
        "b": "Separate from the firm.",
        "t": "Client assets sit outside the CASP's own balance sheet and wallets."
      },
      {
        "b": "Traceable to each client.",
        "t": "Records must show which assets belong to which client at any time."
      },
      {
        "b": "No free use of client assets.",
        "t": "The firm cannot trade, lend or pledge client crypto as its own."
      }
    ],
    "blocks": [
      {
        "h": "The segregation standard",
        "p": [
          "Article 75 of MiCA requires a custody CASP to hold client crypto-assets in segregated addresses and to keep a record of the client's rights. It must take reasonable steps to protect the assets against the firm's own creditors and must not use them for its own account."
        ],
        "table": {
          "head": [
            "Control",
            "Expected evidence"
          ],
          "rows": [
            [
              "Segregated wallets",
              "No client assets in the firm's operating wallets"
            ],
            [
              "Client ledger",
              "Per-client entitlement recorded daily"
            ],
            [
              "Reconciliation",
              "On-chain balance versus internal record"
            ],
            [
              "No own-account use",
              "Policy and system block on lending or pledging"
            ],
            [
              "Asset events",
              "Forks, airdrops and staking treatment documented"
            ],
            [
              "Insolvency plan",
              "Clear return process for client assets"
            ]
          ]
        }
      },
      {
        "h": "Records and reconciliation",
        "p": [
          "Reconciliation is continuous rather than annual: the firm compares on-chain balances with its internal ledger and investigates differences. The policy must cover forks, airdrops, staking, token migrations and any fees taken from client assets."
        ]
      },
      {
        "h": "What happens on insolvency",
        "p": [
          "If the firm becomes insolvent, client assets held in custody should be excluded from the firm's estate and returned to clients. That protection depends on the assets actually being segregated and documented, which is why regulators examine wallet control and ledger quality."
        ]
      }
    ],
    "faq": [
      {
        "q": "How must a MiCA CASP segregate client crypto assets from its own?",
        "a": "A MiCA CASP providing custody must keep client crypto assets separate from its own assets and from other clients' assets where required, hold them in clearly identified wallets or accounts, reconcile them regularly and keep records that trace each client's entitlement. It cannot use client assets for its own account or lend them out freely. The arrangement must survive the firm's insolvency."
      },
      {
        "q": "Can a MiCA custodian use client crypto for staking?",
        "a": "Staking client assets is not freely allowed. Any use requires a clear legal basis, client consent where applicable and disclosure; the firm must never treat the assets as its own."
      },
      {
        "q": "Are client crypto assets covered by a MiCA compensation scheme?",
        "a": "MiCA relies on segregation and return of the actual assets rather than an investor compensation fund. If assets were lost through the firm's failure, the firm's liability and any insurance apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-tax-form-w8ben-crs.html",
        "t": "Why is the exchange asking me to fill in a W-8BEN or CRS tax form?",
        "d": "Exchanges collect tax self-certifications by law: a W-8BEN (W-9 for US persons) tells a US-facing venue you are a foreign person and…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-liability-custody-loss",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Is a MiCA custody provider liable if client crypto assets are lost?",
    "shortQ": "Yes. A MiCA CASP providing custody is liable to its clients for the loss of crypto-assets or the loss of access to them, including loss caused by a technical failure or a hack that the firm should have prevented. The firm can be discharged only in narrow cases such as a fault of the client or an event outside its control that it could not have avoided, and the burden is on the firm to prove that.",
    "title": "MiCA Custody Liability for Lost Client Crypto | AutoCat",
    "desc": "Yes. A MiCA CASP providing custody is liable to its clients for the loss of crypto-assets or the loss of access to them, including loss caused by a technical failure or a hack that the firm should…",
    "keywords": "crypto mica casp liability custody loss, regulation mica, mica custody provider",
    "lede": "MiCA makes custody a liability business. A loss of keys is not just an IT incident; it is a claim against the CASP's own capital.",
    "short": [
      {
        "b": "Liable for loss.",
        "t": "The custodian owes clients the return of their assets or compensation."
      },
      {
        "b": "Burden on the firm.",
        "t": "The CASP must show the loss came from a client fault or unavoidable event."
      },
      {
        "b": "Insurance is practical.",
        "t": "Professional liability cover is one way to back the exposure."
      }
    ],
    "blocks": [
      {
        "h": "The liability rule",
        "p": [
          "Article 75(8) of MiCA makes a CASP liable for the loss of crypto-assets held on behalf of clients or for the loss of access to them. The liability covers the market value of the loss and can be invoked when the firm cannot restore the assets to the client."
        ],
        "table": {
          "head": [
            "Event",
            "Who bears the loss"
          ],
          "rows": [
            [
              "Employee steals keys",
              "Custodian, subject to recovery"
            ],
            [
              "Hack of the firm's hot wallet",
              "Custodian if controls were inadequate"
            ],
            [
              "Client gives the wrong address",
              "Client, subject to the firm's warnings"
            ],
            [
              "Force majeure that could not be prevented",
              "Possible exception, firm must prove it"
            ],
            [
              "Lost access due to failed backup",
              "Custodian"
            ]
          ]
        }
      },
      {
        "h": "When a custodian can escape liability",
        "p": [
          "The firm is not liable where the loss results from an event beyond its reasonable control that it could not have prevented, or from the client's own act. A custodian that wants to rely on those exceptions has to show what happened and why its controls could not stop it; a generic claim of 'market conditions' will not do."
        ]
      },
      {
        "h": "Capital and insurance consequences",
        "p": [
          "Because the exposure sits on the CASP, MiCA pairs the rule with own funds and, for some service classes, professional liability insurance. A firm holding large client balances should size its cover and reserves to the value at risk rather than to a nominal minimum."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a MiCA custody provider liable if client crypto assets are lost?",
        "a": "Yes. A MiCA CASP providing custody is liable to its clients for the loss of crypto-assets or the loss of access to them, including loss caused by a technical failure or a hack that the firm should have prevented. The firm can be discharged only in narrow cases such as a fault of the client or an event outside its control that it could not have avoided, and the burden is on the firm to prove that."
      },
      {
        "q": "Is a MiCA custodian strictly liable for every hack?",
        "a": "Not strictly for events outside its control, but the exception is narrow. The firm must show it took reasonable measures and could not have prevented the loss."
      },
      {
        "q": "Does MiCA require custody insurance?",
        "a": "MiCA allows professional liability insurance as part of the safeguards for certain service classes and expects firms to cover their risk. It is not a universal substitute for own funds and segregation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      }
    ]
  },
  {
    "slug": "crypto-mica-complaints-handling-deadlines",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How must a MiCA CASP handle client complaints and what are the deadlines?",
    "shortQ": "A MiCA CASP must have a written complaints policy, give clients a free channel to complain, acknowledge the complaint, investigate it fairly and answer within the timeframe set out in the policy. MiCA requires the procedure to be clear, accessible and in an official language of the client's member state. The firm must keep a record of complaints and report them to its supervisor on request.",
    "title": "MiCA Complaints Handling: Process and Timelines | AutoCat",
    "desc": "A MiCA CASP must have a written complaints policy, give clients a free channel to complain, acknowledge the complaint, investigate it fairly and answer within the timeframe set out in the policy.",
    "keywords": "crypto mica complaints handling deadlines, regulation mica, mica casp handle",
    "lede": "Complaints are a supervisory window into a crypto firm. A messy inbox is a conduct risk, and MiCA expects a documented process with named owners and timestamps.",
    "short": [
      {
        "b": "Free and accessible.",
        "t": "Clients need an easy way to complain without paying or jumping through hoops."
      },
      {
        "b": "Answer in writing.",
        "t": "The CASP must explain the outcome and the reasons in a recorded reply."
      },
      {
        "b": "Log and report.",
        "t": "Complaint records are kept and provided to the regulator when asked."
      }
    ],
    "blocks": [
      {
        "h": "What the complaints policy needs",
        "p": [
          "MiCA's conduct rules require a CASP to establish and maintain an effective and transparent complaints-handling procedure for the prompt, fair and consistent handling of complaints. The policy should set out how to submit a complaint, what information to provide, how long each stage takes and how to escalate to an ombudsman or the regulator."
        ],
        "table": {
          "head": [
            "Stage",
            "What the client should expect"
          ],
          "rows": [
            [
              "Submit",
              "A free channel, email or in-app form, with no account closure pressure"
            ],
            [
              "Acknowledge",
              "Written confirmation that the complaint is logged"
            ],
            [
              "Investigate",
              "A reasonable period to review records and respond"
            ],
            [
              "Decision",
              "A written outcome with reasons and remedy"
            ],
            [
              "Escalate",
              "Ombudsman, national regulator or court as available"
            ]
          ]
        }
      },
      {
        "h": "Timelines and escalation",
        "p": [
          "The firm must acknowledge receipt, investigate and reply in writing. Where the matter is complex, the client should be told why more time is needed and when an answer will come. A complaint that is upheld should include the remedy and how it will be applied."
        ]
      },
      {
        "h": "Records and supervisory use",
        "p": [
          "The CASP keeps a register of complaints and their outcomes. The home-state supervisor can ask for that register during an inspection, and patterns of complaints about segregation, withdrawals or fees can trigger a broader review. A rejection email is not a substitute for reasons."
        ]
      }
    ],
    "faq": [
      {
        "q": "How must a MiCA CASP handle client complaints and what are the deadlines?",
        "a": "A MiCA CASP must have a written complaints policy, give clients a free channel to complain, acknowledge the complaint, investigate it fairly and answer within the timeframe set out in the policy. MiCA requires the procedure to be clear, accessible and in an official language of the client's member state. The firm must keep a record of complaints and report them to its supervisor on request."
      },
      {
        "q": "Does MiCA set a fixed number of days for a complaint answer?",
        "a": "MiCA requires a prompt, fair procedure and the policy must state its timelines. National regulators may add detailed expectations, and the firm should tell the client if a complex case takes longer."
      },
      {
        "q": "Can a CASP refuse to accept a complaint by email?",
        "a": "The procedure must be accessible and transparent. A firm can offer an in-app route, but it cannot make complaining practically impossible or charge for it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-available-vs-frozen-balance.html",
        "t": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
        "d": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      }
    ]
  },
  {
    "slug": "crypto-mica-conflicts-of-interest-policy",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What conflicts-of-interest rules bind a MiCA CASP?",
    "shortQ": "A MiCA CASP must identify, prevent, manage and disclose conflicts of interest between itself, its owners, its staff and its clients. The policy must cover trading on own account, order handling, market making and any link between the firm and a token issuer. Where a conflict cannot be managed, the firm must disclose it clearly before the service is provided.",
    "title": "MiCA Conflicts of Interest Policy for CASPs | AutoCat",
    "desc": "A MiCA CASP must identify, prevent, manage and disclose conflicts of interest between itself, its owners, its staff and its clients.",
    "keywords": "crypto mica conflicts of interest policy, regulation mica, conflicts interest rules",
    "lede": "A crypto firm that trades against its own clients, or lists a token it also owns, has the kind of conflict MiCA wants named on paper rather than left to culture.",
    "short": [
      {
        "b": "Identify and map.",
        "t": "The firm has to list real and potential conflicts across its services."
      },
      {
        "b": "Manage before disclose.",
        "t": "Disclosure is a last step, not a substitute for controls."
      },
      {
        "b": "Disclose clearly.",
        "t": "Clients must know the conflict before they decide."
      }
    ],
    "blocks": [
      {
        "h": "Where conflicts usually appear",
        "p": [
          "Article 72 of MiCA requires a CASP to maintain and operate effective organisational and administrative arrangements to identify, prevent, manage and disclose conflicts of interest. The policy must cover the firm's own trading, client order flow, remuneration, group relationships and any link to issuers whose tokens are offered or listed."
        ],
        "table": {
          "head": [
            "Conflict",
            "Typical control"
          ],
          "rows": [
            [
              "Firm trades on own account while executing client orders",
              "Information barriers, order handling rules or separate desks"
            ],
            [
              "Firm owns or advises the token it lists",
              "Disclosure of the relationship and admission controls"
            ],
            [
              "Sales incentives paid on volume",
              "Remuneration policy and quality-based metrics"
            ],
            [
              "Group company provides custody and brokerage",
              "Independent oversight and separate risk limits"
            ]
          ]
        }
      },
      {
        "h": "What a policy must contain",
        "p": [
          "The policy should set out how the firm separates functions, who approves exceptions, how remuneration removes incentives to favour one client over another and how employees report outside interests. Market-making or proprietary trading alongside client execution needs stricter controls or a separate structure."
        ]
      },
      {
        "h": "Disclosure and supervisory review",
        "p": [
          "Where the arrangements cannot manage a conflict, the firm must tell the client the nature and source of the conflict before it provides the service. The regulator reviews the policy as part of the authorisation file and through ongoing supervision."
        ]
      }
    ],
    "faq": [
      {
        "q": "What conflicts-of-interest rules bind a MiCA CASP?",
        "a": "A MiCA CASP must identify, prevent, manage and disclose conflicts of interest between itself, its owners, its staff and its clients. The policy must cover trading on own account, order handling, market making and any link between the firm and a token issuer. Where a conflict cannot be managed, the firm must disclose it clearly before the service is provided."
      },
      {
        "q": "Is disclosing a conflict enough under MiCA?",
        "a": "No. MiCA requires the firm first to identify, prevent or manage the conflict and only where it cannot be managed to disclose it to the client."
      },
      {
        "q": "Does the policy need to cover staff personal crypto trading?",
        "a": "Personal account dealing is a common conflict area. The firm should set rules on employee trading, gifts and outside interests as part of the policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-capital-requirements",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What minimum capital does a MiCA CASP need by service class?",
    "shortQ": "MiCA divides CASPs into three classes for own funds. The lower class covers advice, order reception and transmission, execution and portfolio management with a minimum around 50,000 euros. Custody, exchange and transfer services fall in a middle class with a higher minimum around 125,000 euros, and operating a trading platform or placing crypto-assets falls in the top class around 150,000 euros. A firm must also meet a fixed-overheads test.",
    "title": "MiCA CASP Minimum Capital: Class 1-3 Own Funds | AutoCat",
    "desc": "MiCA divides CASPs into three classes for own funds. The lower class covers advice, order reception and transmission, execution and portfolio management with a minimum around 50,000 euros.",
    "keywords": "crypto mica casp capital requirements, regulation mica, minimum capital mica",
    "lede": "The capital rule is a floor tied to the services applied for and to the firm's fixed overheads. The higher number of the two applies, so a small firm with expensive systems can need more than the table minimum.",
    "short": [
      {
        "b": "Service class sets the floor.",
        "t": "The minimum rises with the type and risk of services authorised."
      },
      {
        "b": "Fixed overheads test.",
        "t": "Own funds must also cover at least a quarter of last year's fixed overheads."
      },
      {
        "b": "Recalculated as you grow.",
        "t": "Adding services or costs raises the capital requirement."
      }
    ],
    "blocks": [
      {
        "h": "The three classes",
        "p": [
          "MiCA Annex IV groups services into three classes. The lowest class includes reception and transmission of orders, execution of orders, advice and portfolio management. The middle class covers custody and administration, exchange services and transfer services. The highest class covers the operation of a trading platform and placing of crypto-assets, where market and conduct risk are greater."
        ],
        "table": {
          "head": [
            "Class",
            "Services",
            "Indicative minimum"
          ],
          "rows": [
            [
              "Class 1",
              "Reception and transmission, execution, advice, portfolio management",
              "Around EUR 50,000"
            ],
            [
              "Class 2",
              "Custody, exchange of crypto for funds or crypto, transfer services",
              "Around EUR 125,000"
            ],
            [
              "Class 3",
              "Operation of a trading platform, placing of crypto-assets",
              "Around EUR 150,000"
            ]
          ]
        }
      },
      {
        "h": "How the overheads test works",
        "p": [
          "The own funds requirement is the higher of the class minimum and one quarter of the firm's annual fixed overheads from the previous year. A firm with heavy technology, compliance or staff costs therefore needs more than the table amount even if it has applied only for a lower-risk service."
        ]
      },
      {
        "h": "Capital quality and timing",
        "p": [
          "Own funds must be permanent and available to cover losses. Equity, retained earnings and certain capital instruments are acceptable, while goodwill and intangible assets are not. If the firm falls below the requirement it must notify the regulator and submit a restoration plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "What minimum capital does a MiCA CASP need by service class?",
        "a": "MiCA divides CASPs into three classes for own funds. The lower class covers advice, order reception and transmission, execution and portfolio management with a minimum around 50,000 euros. Custody, exchange and transfer services fall in a middle class with a higher minimum around 125,000 euros, and operating a trading platform or placing crypto-assets falls in the top class around 150,000 euros. A firm must also meet a fixed-overheads test."
      },
      {
        "q": "Do the MiCA capital numbers include the overheads test?",
        "a": "No. The class minimum is a floor. The firm also has to hold own funds equal to at least a quarter of its annual fixed overheads, and the higher figure applies."
      },
      {
        "q": "Can a CASP raise capital after authorisation?",
        "a": "Yes, but it must tell the regulator if it falls below the requirement and restore compliance. Own funds are tested continuously, not only at application."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-own-funds-class-1",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How do fixed overheads change a MiCA CASP's own funds requirement?",
    "shortQ": "Even a CASP in MiCA's lowest capital class must hold own funds equal to at least one quarter of its annual fixed overheads. The regulator takes the previous year's audited overheads, removes variable costs such as trading fees and adds back items that behave like fixed costs. The result can be several times the class minimum for a firm with a large compliance and technology payroll.",
    "title": "MiCA Own Funds: The 25% Fixed Overheads Test | AutoCat",
    "desc": "Even a CASP in MiCA's lowest capital class must hold own funds equal to at least one quarter of its annual fixed overheads.",
    "keywords": "crypto mica casp own funds class 1, regulation mica, fixed overheads change",
    "lede": "The overheads test is where a lean licence application can still turn into a six-figure capital requirement. It measures the cost of winding the business down or fixing it, not the firm's trading risk.",
    "short": [
      {
        "b": "One quarter of fixed costs.",
        "t": "Own funds must cover at least 25 percent of annual fixed overheads."
      },
      {
        "b": "Use the prior year.",
        "t": "The figure comes from audited accounts, adjusted for one-off items."
      },
      {
        "b": "Higher figure wins.",
        "t": "The firm holds whichever is larger: the class minimum or the overheads figure."
      }
    ],
    "blocks": [
      {
        "h": "What counts as fixed overheads",
        "p": [
          "The fixed overheads calculation follows the approach used in MiFID investment firms: take the annual fixed overheads from the most recent audited accounts, exclude bonuses tied to revenue and other variable costs, and add back costs that will continue after a wind-down. Salaries for compliance, engineering and support are usually included."
        ],
        "table": {
          "head": [
            "Cost item",
            "Included in fixed overheads?"
          ],
          "rows": [
            [
              "Permanent compliance and engineering staff",
              "Yes"
            ],
            [
              "Sales commission that varies with revenue",
              "Usually excluded"
            ],
            [
              "Office rent and software subscriptions",
              "Yes"
            ],
            [
              "Trading losses on own account",
              "Not a fixed overhead"
            ],
            [
              "One-off restructuring charge",
              "Adjusted out"
            ],
            [
              "Planned wind-down legal costs",
              "Yes, for a defined period"
            ]
          ]
        }
      },
      {
        "h": "How the quarter is calculated",
        "p": [
          "A firm with four million euros of qualifying annual fixed overheads needs one million euros of own funds even if it only offers advice. As the firm hires or buys infrastructure, the requirement rises at the next calculation. Regulators can ask for a revised figure within the year if there is a material change."
        ]
      },
      {
        "h": "What to do when the figure rises",
        "p": [
          "If the firm falls short, it must inform the competent authority and provide a plan to restore the minimum within a set period. A persistent shortfall can lead to restrictions on business or withdrawal of authorisation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do fixed overheads change a MiCA CASP's own funds requirement?",
        "a": "Even a CASP in MiCA's lowest capital class must hold own funds equal to at least one quarter of its annual fixed overheads. The regulator takes the previous year's audited overheads, removes variable costs such as trading fees and adds back items that behave like fixed costs. The result can be several times the class minimum for a firm with a large compliance and technology payroll."
      },
      {
        "q": "Does the 25 percent rule apply to a trading platform CASP too?",
        "a": "Yes. Every CASP tests its own funds against the fixed-overheads floor as well as its service-class minimum."
      },
      {
        "q": "Are outsourced compliance costs included?",
        "a": "If the cost is fixed and continues regardless of revenue, it is normally included in the overheads calculation even when paid to a third party."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "When must US taxpayers file FBAR for an overseas crypto exchange?",
        "d": "US persons must file FinCEN Form 114 (FBAR) if the aggregate value of their foreign financial accounts exceeds $10,000 at any time during…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-liability-insurance",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Does a MiCA CASP need professional liability insurance?",
    "shortQ": "MiCA treats professional liability insurance as one of the safeguards for certain CASP services, especially custody, rather than a single blanket requirement for every licence. The firm can choose a combination of own funds, insurance and similar guarantees, but the overall package must be adequate for the liability it carries. The national regulator decides whether the chosen cover is sufficient.",
    "title": "MiCA CASP Insurance and Own Funds Safeguards | AutoCat",
    "desc": "MiCA treats professional liability insurance as one of the safeguards for certain CASP services, especially custody, rather than a single blanket requirement for every licence.",
    "keywords": "crypto mica casp liability insurance, regulation mica, mica casp need",
    "lede": "Insurance is part of how MiCA answers the question of who pays if client assets are lost. It is a capital-quality choice, not a substitute for holding client assets separately.",
    "short": [
      {
        "b": "Risk-based safeguard.",
        "t": "Insurance or extra own funds back the liability attached to custody and similar services."
      },
      {
        "b": "Regulator decides adequacy.",
        "t": "The national authority tests whether the cover matches the risk."
      },
      {
        "b": "Not a substitute for segregation.",
        "t": "Insurance does not allow client assets to be mixed with the firm's."
      }
    ],
    "blocks": [
      {
        "h": "Where insurance fits in MiCA",
        "p": [
          "MiCA's custody liability rule is backed by a requirement that the firm hold adequate financial resources. For certain services, including custody, the firm may use professional liability insurance or an equivalent guarantee as part of that requirement. It is not the only option: higher own funds can satisfy the same aim."
        ],
        "table": {
          "head": [
            "Safeguard",
            "What it does"
          ],
          "rows": [
            [
              "Segregated custody",
              "Keeps client assets out of the firm's estate"
            ],
            [
              "Own funds",
              "Absorbs losses and supports wind-down"
            ],
            [
              "Professional liability insurance",
              "Pays a claim if the firm is liable for loss"
            ],
            [
              "Client consent and disclosure",
              "Aligns the service with the client's instructions"
            ],
            [
              "Business continuity plan",
              "Restores access after an outage"
            ]
          ]
        }
      },
      {
        "h": "How much cover is enough",
        "p": [
          "The national competent authority assesses whether the cover is adequate given the value and type of client assets held. A policy with exclusions for hacks, insider theft or regulatory fines is worth little for the risk it is meant to cover, so the regulator looks at the scope, not just the limit."
        ]
      },
      {
        "h": "What happens if the insurer fails",
        "p": [
          "If the insurer is downgraded or the policy is cancelled, the CASP must restore adequate cover or add own funds. The firm's obligation to return client assets does not depend on the insurer paying, which is why segregation is still the first line of defence."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a MiCA CASP need professional liability insurance?",
        "a": "MiCA treats professional liability insurance as one of the safeguards for certain CASP services, especially custody, rather than a single blanket requirement for every licence. The firm can choose a combination of own funds, insurance and similar guarantees, but the overall package must be adequate for the liability it carries. The national regulator decides whether the chosen cover is sufficient."
      },
      {
        "q": "Is insurance compulsory for every MiCA CASP?",
        "a": "Not as a single universal condition. MiCA requires adequate safeguards for the liability in the custody service, and insurance is one way to meet it alongside own funds."
      },
      {
        "q": "Can a CASP rely on an insurance policy instead of segregating client assets?",
        "a": "No. Segregation of client assets is a separate rule. Insurance covers a liability claim after a loss but does not remove the duty to hold client assets apart."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      },
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
        "d": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and…"
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-trading-platform-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What operating rules apply to a MiCA crypto trading platform?",
    "shortQ": "A MiCA trading platform must operate under non-discretionary, transparent rules that match orders fairly, publish pre-trade and post-trade data, keep records of every order, prevent market abuse and avoid trading against its own clients without disclosure. It must have clear admission rules for tokens, a market surveillance system and a procedure for halting trading. The platform's operator needs the trading-platform service in its CASP authorisation.",
    "title": "MiCA Trading Platform Rules for Crypto Exchanges | AutoCat",
    "desc": "A MiCA trading platform must operate under non-discretionary, transparent rules that match orders fairly, publish pre-trade and post-trade data, keep records of every order, prevent market abuse and…",
    "keywords": "crypto mica casp trading platform rules, regulation mica, operating rules apply",
    "lede": "MiCA treats a crypto exchange as a regulated market, not a matching engine with a logo. The rulebook, the surveillance and the conflict controls are inspected before authorisation and afterwards.",
    "short": [
      {
        "b": "Non-discretionary rulebook.",
        "t": "Orders match under published rules, not at the operator's discretion."
      },
      {
        "b": "Transparency.",
        "t": "Pre-trade and post-trade information must be published and accurate."
      },
      {
        "b": "Surveillance and halt.",
        "t": "The platform monitors manipulation and can halt a market."
      }
    ],
    "blocks": [
      {
        "h": "Operating rules and order handling",
        "p": [
          "Article 82 of MiCA requires a trading-platform CASP to operate an organised market with non-discretionary rules, transparent order execution and clear operating hours. The platform must set objective admission rules for crypto-assets, publish them with the fee schedule and apply them consistently to every issuer."
        ],
        "table": {
          "head": [
            "Rule area",
            "What the MiCA platform must do"
          ],
          "rows": [
            [
              "Admission",
              "Publish objective criteria and due diligence for each crypto-asset"
            ],
            [
              "Matching",
              "Non-discretionary, fair and orderly execution with priority rules"
            ],
            [
              "Pre-trade",
              "Display firm quotes and order-book information"
            ],
            [
              "Post-trade",
              "Publish trades promptly and accurately"
            ],
            [
              "Surveillance",
              "Monitor abusive patterns and maintain logs"
            ],
            [
              "Halts",
              "Cancel orders and suspend a market in a disorderly market"
            ],
            [
              "Fees",
              "Transparent fee schedule with no hidden charges"
            ]
          ]
        }
      },
      {
        "h": "Transparency and record-keeping",
        "p": [
          "Orders and trades are logged with timestamps and identifiers, and the platform publishes price, volume and order-book data. Trading venues must have systems that detect disorderly trading and market abuse, with the ability to cancel orders, halt a market and inform the regulator when needed."
        ]
      },
      {
        "h": "Conflict and market-abuse controls",
        "p": [
          "Where the operator also trades on its own account, it must keep that activity separate and manage the conflict. The platform must not front-run client orders or give one participant preferential access to information or execution that is not available to others on the same terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "What operating rules apply to a MiCA crypto trading platform?",
        "a": "A MiCA trading platform must operate under non-discretionary, transparent rules that match orders fairly, publish pre-trade and post-trade data, keep records of every order, prevent market abuse and avoid trading against its own clients without disclosure. It must have clear admission rules for tokens, a market surveillance system and a procedure for halting trading. The platform's operator needs the trading-platform service in its CASP authorisation."
      },
      {
        "q": "Does a crypto exchange need a stock-market-style licence?",
        "a": "It needs the operation of a trading platform service in its MiCA CASP authorisation. That is a licence for a crypto trading venue, not a MiFID regulated market, but the operating and surveillance standards are similar."
      },
      {
        "q": "Can a MiCA platform halt trading in a token?",
        "a": "Yes. It can cancel orders and halt trading when the market is disorderly or rules are breached, and it should inform its regulator. It must tell the market and clients clearly when trading resumes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      },
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-order-execution-best-execution",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Does MiCA require best execution for crypto orders?",
    "shortQ": "Yes. When a MiCA CASP executes orders on behalf of clients it must take all reasonable steps to obtain the best result for the client, taking into account price, costs, speed, likelihood of execution and settlement and the trading venue. It must publish an execution policy, tell clients where orders are routed and be able to show that its venue choices were justified.",
    "title": "MiCA Best Execution for Crypto Order Execution | AutoCat",
    "desc": "Yes. When a MiCA CASP executes orders on behalf of clients it must take all reasonable steps to obtain the best result for the client, taking into account price, costs, speed, likelihood of…",
    "keywords": "crypto mica casp order execution best execution, regulation mica, mica require best",
    "lede": "MiCA imported the best-execution idea from investment firms. The test is whether the firm's routing and fee decisions serve the client rather than the venue that pays the highest rebate.",
    "short": [
      {
        "b": "Best result, not only best price.",
        "t": "Price, cost, speed and settlement all count in the execution choice."
      },
      {
        "b": "Written execution policy.",
        "t": "Clients must be able to see how orders are routed and prioritised."
      },
      {
        "b": "Evidence of venue choice.",
        "t": "The firm has to show why it chose a specific exchange or pool."
      }
    ],
    "blocks": [
      {
        "h": "What best execution means in crypto",
        "p": [
          "Article 79 of MiCA requires a CASP executing client orders to take all reasonable steps to obtain the best possible result for the client. The firm looks at the characteristics of the client and the order, including the market and the venue where the order can be executed, and compares price, cost, speed and likelihood of settlement."
        ],
        "table": {
          "head": [
            "Execution factor",
            "What the CASP compares"
          ],
          "rows": [
            [
              "Price",
              "Quoted price and expected slippage"
            ],
            [
              "Costs",
              "Fees, spread and network charges"
            ],
            [
              "Speed",
              "Latency and likelihood of fill"
            ],
            [
              "Settlement",
              "Reliability of settlement and risk of a failed transaction"
            ],
            [
              "Venue quality",
              "Depth and liquidity of each exchange or pool"
            ],
            [
              "Client instruction",
              "Specific instructions override the general policy"
            ]
          ]
        }
      },
      {
        "h": "The execution policy",
        "p": [
          "The CASP has a written order execution policy that names the venues it uses and explains how it chooses among them. A client who asks must be told where the order was sent and why. The policy is reviewed when markets or routing arrangements change."
        ]
      },
      {
        "h": "Conflicts and venue incentives",
        "p": [
          "Rebates, volume discounts or ownership links between the CASP and a trading venue are conflicts that must be managed. The firm cannot route client orders to a worse venue just because the venue pays the firm a fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does MiCA require best execution for crypto orders?",
        "a": "Yes. When a MiCA CASP executes orders on behalf of clients it must take all reasonable steps to obtain the best result for the client, taking into account price, costs, speed, likelihood of execution and settlement and the trading venue. It must publish an execution policy, tell clients where orders are routed and be able to show that its venue choices were justified."
      },
      {
        "q": "Is best execution the same as getting the lowest fee?",
        "a": "No. Fee is one part. A cheaper venue with shallow liquidity can give a worse outcome than a deeper pool with a higher fee."
      },
      {
        "q": "Must a CASP follow a client's specific venue instruction?",
        "a": "Yes, subject to the terms in its policy. When the client specifies a route, the firm handles the order that way, but it should warn the client if the choice conflicts with the policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-appropriateness-test",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When must a MiCA CASP test a client's knowledge and risk tolerance?",
    "shortQ": "A MiCA CASP must assess whether a client has sufficient knowledge and experience to understand the risk before providing advice or portfolio management, and it must warn a client who is not appropriate. For other services, it has to ask the client about knowledge and experience where the product or service is complex or risky. The firm cannot rely on a tick-box questionnaire that every client passes.",
    "title": "MiCA Appropriateness and Suitability Tests | AutoCat",
    "desc": "A MiCA CASP must assess whether a client has sufficient knowledge and experience to understand the risk before providing advice or portfolio management, and it must warn a client who is not…",
    "keywords": "crypto mica casp appropriateness test, regulation mica, mica casp test",
    "lede": "MiCA's suitability and appropriateness rules are the counterweight to unadvised crypto sales. The firm is expected to know who is on the other side of the trade.",
    "short": [
      {
        "b": "Advice needs a check.",
        "t": "Advice and portfolio management require knowledge, experience and risk-tolerance assessment."
      },
      {
        "b": "Warn, don't rubber-stamp.",
        "t": "If the client is not appropriate, the firm must give a clear warning."
      },
      {
        "b": "Reassess when needed.",
        "t": "An old questionnaire cannot cover a new, riskier service."
      }
    ],
    "blocks": [
      {
        "h": "Suitability for advice and portfolio management",
        "p": [
          "Article 78 of MiCA requires a CASP that provides advice or portfolio management to obtain the information necessary to assess the client's knowledge and experience, financial situation, risk tolerance and capacity to bear losses, and to recommend only services and assets that are suitable."
        ],
        "table": {
          "head": [
            "Service",
            "Assessment"
          ],
          "rows": [
            [
              "Advice on crypto-assets",
              "Suitability: knowledge, financial situation, risk appetite"
            ],
            [
              "Portfolio management",
              "Suitability, updated periodically"
            ],
            [
              "Trading platform and exchange",
              "Appropriateness where risk or complexity requires it"
            ],
            [
              "Custody only",
              "Limited onboarding and client identity checks"
            ],
            [
              "Warning outcome",
              "Recorded and sent to the client before the service"
            ]
          ]
        }
      },
      {
        "h": "Appropriateness for other services",
        "p": [
          "For services other than advice and portfolio management, a CASP must assess whether the client understands the risks of the crypto-asset or service, especially where the product has complex features such as leverage, staking, liquidity provision or a transfer fee. Where a client is not appropriate, the firm must send a clear warning."
        ]
      },
      {
        "h": "Records and warnings",
        "p": [
          "The firm keeps records of the assessment and of any warning given. A client can proceed after a warning in non-advised services, but the CASP cannot hide behind a waived warning if its own questionnaire was misleading or its staff pushed the product."
        ]
      }
    ],
    "faq": [
      {
        "q": "When must a MiCA CASP test a client's knowledge and risk tolerance?",
        "a": "A MiCA CASP must assess whether a client has sufficient knowledge and experience to understand the risk before providing advice or portfolio management, and it must warn a client who is not appropriate. For other services, it has to ask the client about knowledge and experience where the product or service is complex or risky. The firm cannot rely on a tick-box questionnaire that every client passes."
      },
      {
        "q": "Can a client skip the MiCA appropriateness questionnaire?",
        "a": "For non-advised services a client may proceed after receiving a clear warning. For advice and portfolio management the firm cannot recommend an unsuitable product even if the client insists."
      },
      {
        "q": "How long must the CASP keep the assessment?",
        "a": "For at least the record-retention period set by MiCA, generally five years, so the firm can show what it based the recommendation or warning on."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "How do I read an exchange's proof of reserves and Merkle tree report?",
        "d": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-client-agreement-terms",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What must a MiCA CASP client agreement contain?",
    "shortQ": "A MiCA CASP must agree its terms with each client in writing before providing the service. The agreement should describe the service, the fees, the client's rights and obligations, how orders are handled, how client assets are held and returned, the risks, the complaints route and the law and court that apply. The terms must not shift the CASP's MiCA liability onto the client.",
    "title": "MiCA Client Agreement: Required Terms for CASPs | AutoCat",
    "desc": "A MiCA CASP must agree its terms with each client in writing before providing the service.",
    "keywords": "crypto mica casp client agreement terms, regulation mica, mica casp client",
    "lede": "The client agreement is where MiCA's conduct rules become a contract. Regulators read it as evidence of whether the firm's words and actual behaviour match.",
    "short": [
      {
        "b": "In writing before service.",
        "t": "The client should have the terms before the first order or deposit."
      },
      {
        "b": "Fees and risks spelled out.",
        "t": "All charges, the custody model and the main risks belong in the agreement."
      },
      {
        "b": "No liability dumping.",
        "t": "Terms that waive the CASP's statutory duties are not enforceable."
      }
    ],
    "blocks": [
      {
        "h": "What the agreement must cover",
        "p": [
          "MiCA requires CASPs to conclude a written agreement with each client setting out the respective rights and obligations. The agreement should identify the service, the fee schedule, the order-handling terms, the asset custody arrangements, the steps on a service interruption and the complaint and dispute-resolution procedure."
        ],
        "table": {
          "head": [
            "Agreement section",
            "What to check"
          ],
          "rows": [
            [
              "Service description",
              "Which authorised services are provided"
            ],
            [
              "Fees",
              "All spreads, commissions, network and custody charges"
            ],
            [
              "Order handling",
              "Execution venue and instruction rules"
            ],
            [
              "Client assets",
              "Segregation, custody, return and insolvency treatment"
            ],
            [
              "Risk disclosure",
              "Loss of value, volatility, technology and counterparty risks"
            ],
            [
              "Complaints",
              "Route, timeframes and escalation"
            ],
            [
              "Termination",
              "Notice, withdrawal and transfer of assets"
            ]
          ]
        }
      },
      {
        "h": "Terms that should not appear",
        "p": [
          "The contract may not strip away rights that MiCA gives the client. A clause saying the firm is not responsible for any loss, or that the client alone carries the risk of a custody hack, conflicts with the custody liability rule and is unlikely to survive a regulator's review or a court."
        ]
      },
      {
        "h": "Changes and termination",
        "p": [
          "When the firm changes fees or terms it must give reasonable notice and let the client leave without penalty where the change is material. If the client stops using the service, the firm must return the assets in accordance with the withdrawal procedure."
        ]
      }
    ],
    "faq": [
      {
        "q": "What must a MiCA CASP client agreement contain?",
        "a": "A MiCA CASP must agree its terms with each client in writing before providing the service. The agreement should describe the service, the fees, the client's rights and obligations, how orders are handled, how client assets are held and returned, the risks, the complaints route and the law and court that apply. The terms must not shift the CASP's MiCA liability onto the client."
      },
      {
        "q": "Can a CASP change its terms overnight?",
        "a": "Material changes need reasonable advance notice so the client can decide whether to continue. A hidden fee change is a conduct issue even if the contract formally permits it."
      },
      {
        "q": "Does the client agreement need to be in the client's language?",
        "a": "The document and the service should be understandable to the client, and MiCA requires clear, fair communication. National regulators often expect the client-facing documents in an official language of the member state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-record-retention-five-years",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How long must a MiCA CASP keep records?",
    "shortQ": "A MiCA CASP must keep records of its business and client transactions for at least five years. The records must be complete enough to reconstruct orders, client instructions, asset movements, complaints and communications with the regulator. A national authority can require a longer period in specific cases, and data-protection rules still limit what can be kept about individuals.",
    "title": "MiCA Record Retention: Five-Year Rule for CASPs | AutoCat",
    "desc": "A MiCA CASP must keep records of its business and client transactions for at least five years.",
    "keywords": "crypto mica casp record retention five years, regulation mica, long mica casp",
    "lede": "Five years is the default memory of the MiCA regime. A firm that cannot reproduce who instructed what and when will struggle in a supervisory review or a dispute.",
    "short": [
      {
        "b": "At least five years.",
        "t": "The baseline retention period for records and communications."
      },
      {
        "b": "Reconstruct the trade.",
        "t": "Records must show the order, execution, fee and asset movement together."
      },
      {
        "b": "Privacy still applies.",
        "t": "Keep what is needed, secure it and delete what is not required."
      }
    ],
    "blocks": [
      {
        "h": "What counts as a record",
        "p": [
          "MiCA's record-keeping rule requires a CASP to retain records of its activities, orders, transactions, client agreements and internal policies for at least five years. The records must be sufficient to allow a supervisor to reconstruct a client instruction from the first contact through to settlement."
        ],
        "table": {
          "head": [
            "Record type",
            "Typical content"
          ],
          "rows": [
            [
              "Client onboarding",
              "Identity, assessment, agreement and warnings"
            ],
            [
              "Orders",
              "Instruction, timestamp, venue and execution details"
            ],
            [
              "Asset custody",
              "Wallet addresses, balances and reconciliation"
            ],
            [
              "Complaints",
              "Complaint, investigation and outcome"
            ],
            [
              "Policies",
              "Conflicts, execution, continuity and security documents"
            ],
            [
              "Communications",
              "Client chats and regulator correspondence"
            ]
          ]
        }
      },
      {
        "h": "Format and retrieval",
        "p": [
          "Records must be stored in a way that can be retrieved promptly, for example in a structured archive rather than a support inbox. Chat messages and emails that conduct a transaction are part of the record. If the firm uses a CRM or ticketing system, it should show who recorded what and when."
        ]
      },
      {
        "h": "Data protection and longer holds",
        "p": [
          "The five-year floor does not override privacy law: personal data should be kept only as long as necessary and secured against access. A supervisor can demand a longer retention in a specific investigation, so the firm should be able to place a legal hold instead of deleting everything."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long must a MiCA CASP keep records?",
        "a": "A MiCA CASP must keep records of its business and client transactions for at least five years. The records must be complete enough to reconstruct orders, client instructions, asset movements, complaints and communications with the regulator. A national authority can require a longer period in specific cases, and data-protection rules still limit what can be kept about individuals."
      },
      {
        "q": "Do email and chat messages need to be kept?",
        "a": "Yes if they relate to orders, advice or client instructions. A firm should keep business communications in a retrievable archive rather than leaving them in individual inboxes."
      },
      {
        "q": "Can a CASP delete records after five years?",
        "a": "It may delete when no other law requires longer retention, but it must have a process for legal holds and investigations. Deleting records under inquiry can itself be a breach."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-outsourcing-requirements",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What rules apply when a MiCA CASP outsources operations?",
    "shortQ": "A MiCA CASP can outsource tasks to a third party, but it remains responsible for the service and must keep effective control. It must assess the provider, put a written contract in place with service levels, audit rights and exit terms, avoid sending core management responsibilities outside the firm and notify its regulator for critical or important outsourcing. The regulator can inspect the outsourced function.",
    "title": "MiCA Outsourcing Rules for Crypto Service Providers | AutoCat",
    "desc": "A MiCA CASP can outsource tasks to a third party, but it remains responsible for the service and must keep effective control.",
    "keywords": "crypto mica casp outsourcing requirements, regulation mica, rules apply mica",
    "lede": "Cloud, KYC vendors and trading engines are routinely outsourced. MiCA does not ban that; it says the licence and the liability stay with the CASP.",
    "short": [
      {
        "b": "Responsibility stays home.",
        "t": "The CASP remains answerable for every outsourced task, and the regulator can inspect the provider."
      },
      {
        "b": "Written contract and audit rights.",
        "t": "Service levels, security, termination and regulator access must be agreed."
      },
      {
        "b": "Notify for critical functions.",
        "t": "The home regulator must know about important outsourcing."
      }
    ],
    "blocks": [
      {
        "h": "What can be outsourced",
        "p": [
          "MiCA allows a CASP to outsource operational functions, but not the responsibility for them. The management body and senior staff cannot outsource their oversight duties, and the firm must keep enough expertise to supervise the provider and step in if the provider fails."
        ],
        "table": {
          "head": [
            "Outsourcing example",
            "MiCA treatment"
          ],
          "rows": [
            [
              "Cloud hosting of the matching engine",
              "Critical; contract, register and regulator notice needed"
            ],
            [
              "Third-party KYC screening",
              "Can be outsourced; the CASP remains liable for gaps"
            ],
            [
              "Market-data feed",
              "Important; service levels and continuity terms"
            ],
            [
              "Customer-support call centre",
              "Outsourceable with security and privacy controls"
            ],
            [
              "Management of own funds",
              "Cannot be delegated in a way that removes responsibility"
            ],
            [
              "Internal audit function",
              "Possible with independence and oversight conditions"
            ]
          ]
        }
      },
      {
        "h": "Contract and oversight requirements",
        "p": [
          "The written agreement should cover the service, data protection, security standards, service levels, subcontracting, business continuity, regulator access rights and an orderly exit. The firm must monitor performance and keep an up-to-date register of providers."
        ]
      },
      {
        "h": "DORA and regulator access",
        "p": [
          "Where the outsourced function is critical or important, the CASP must tell its national competent authority. Critical IT outsourcing also falls under DORA, which brings its own register of information and incident-reporting duties. The supervisor may ask to inspect the provider's premises or records."
        ]
      }
    ],
    "faq": [
      {
        "q": "What rules apply when a MiCA CASP outsources operations?",
        "a": "A MiCA CASP can outsource tasks to a third party, but it remains responsible for the service and must keep effective control. It must assess the provider, put a written contract in place with service levels, audit rights and exit terms, avoid sending core management responsibilities outside the firm and notify its regulator for critical or important outsourcing. The regulator can inspect the outsourced function."
      },
      {
        "q": "Can a MiCA CASP outsource its compliance officer role?",
        "a": "It can use external expertise for parts of the function, but it must keep an accountable person and effective compliance oversight in the firm. The licence cannot be run entirely from a contractor."
      },
      {
        "q": "Does MiCA require regulator approval for cloud providers?",
        "a": "It requires notification for critical outsourcing and regulator access. DORA adds a register of information and contractual requirements, but the CASP remains responsible for the provider's compliance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/crypto-cex-tax-form-w8ben-crs.html",
        "t": "Why is the exchange asking me to fill in a W-8BEN or CRS tax form?",
        "d": "Exchanges collect tax self-certifications by law: a W-8BEN (W-9 for US persons) tells a US-facing venue you are a foreign person and…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-dora-ict-overlap",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How do MiCA and DORA overlap for crypto service providers?",
    "shortQ": "DORA applies to MiCA-authorised CASPs as financial entities from January 2025, so they must meet DORA's ICT risk management, incident reporting, resilience testing and third-party risk rules. MiCA adds crypto-specific organisational and security duties. The firm manages both together: one ICT risk framework, one incident process and one register of providers, with crypto-specific controls added.",
    "title": "MiCA and DORA: ICT Rules for Crypto Firms | AutoCat",
    "desc": "DORA applies to MiCA-authorised CASPs as financial entities from January 2025, so they must meet DORA's ICT risk management, incident reporting, resilience testing and third-party risk rules.",
    "keywords": "crypto mica casp dora ict overlap, regulation mica, mica dora overlap",
    "lede": "MiCA is the licence and conduct rulebook; DORA is the digital operational resilience rulebook. A MiCA firm is in DORA's perimeter, so the two sets of duties run side by side.",
    "short": [
      {
        "b": "DORA is the IT rulebook.",
        "t": "ICT risk, incident reporting, testing and third parties come from DORA."
      },
      {
        "b": "MiCA adds crypto controls.",
        "t": "Key custody, wallet security and transaction monitoring sit on top."
      },
      {
        "b": "One framework, two supervisors.",
        "t": "The firm maps each control to both sets of obligations."
      }
    ],
    "blocks": [
      {
        "h": "Who is covered by DORA",
        "p": [
          "DORA (Regulation (EU) 2022/2554) applies from 17 January 2025 to a long list of financial entities that includes crypto-asset service providers authorised under MiCA. That means a CASP is subject to DORA's rules on ICT risk management, incident reporting, resilience testing and the management of ICT third-party risk."
        ],
        "table": {
          "head": [
            "DORA pillar",
            "Practical CASP action"
          ],
          "rows": [
            [
              "ICT risk management",
              "Board-approved strategy, asset inventory and risk register"
            ],
            [
              "Incident reporting",
              "Classify and report major incidents within DORA deadlines"
            ],
            [
              "Resilience testing",
              "Scenario tests, recovery drills, threat-led tests where required"
            ],
            [
              "Third-party risk",
              "Register of providers, contract clauses and exit plans"
            ],
            [
              "Information sharing",
              "Optional cyber-threat intelligence arrangements with safeguards"
            ]
          ]
        }
      },
      {
        "h": "DORA's four pillars for a CASP",
        "p": [
          "DORA's requirements are framework-based: the firm needs a documented ICT risk strategy, clear responsibilities, logging, business continuity and a tested incident response. Major incidents must be reported to the competent authority within the prescribed deadlines. Significant providers have to be recorded in a register of information and covered by contract terms that allow exit and regulatory access."
        ]
      },
      {
        "h": "Building one combined control set",
        "p": [
          "MiCA's organisational rules add crypto-specific controls such as secure key management, wallet segregation, transaction monitoring and the safeguards in the custody service. The firm should map each control once and show how it satisfies both sets of duties rather than maintaining two incompatible risk programmes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do MiCA and DORA overlap for crypto service providers?",
        "a": "DORA applies to MiCA-authorised CASPs as financial entities from January 2025, so they must meet DORA's ICT risk management, incident reporting, resilience testing and third-party risk rules. MiCA adds crypto-specific organisational and security duties. The firm manages both together: one ICT risk framework, one incident process and one register of providers, with crypto-specific controls added."
      },
      {
        "q": "Is a small CASP exempt from DORA?",
        "a": "DORA applies to most MiCA CASPs, though the proportionality principle lets a small firm implement simpler controls. It does not remove the core risk-management and incident-reporting duties."
      },
      {
        "q": "Does DORA replace MiCA security requirements?",
        "a": "No. MiCA keeps its crypto-specific organisational and custody security rules. The firm must meet both, and the practical answer is a single control framework mapped to both texts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      },
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      }
    ]
  },
  {
    "slug": "crypto-mica-reverse-solicitation-non-eu-firm",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Can a non-EU crypto firm serve EU clients by reverse solicitation?",
    "shortQ": "MiCA allows a third-country crypto firm to provide a service to an EU client only where the client has approached the firm at the client's own initiative. The firm cannot rely on that exemption for general marketing, an EU representative or a systematic client base. The burden is on the firm to show the approach was genuinely unsolicited, and repeat business that turns into an ongoing relationship can lose the exemption.",
    "title": "MiCA Reverse Solicitation: When a Third-Country Firm Can Serve | AutoCat",
    "desc": "MiCA allows a third-country crypto firm to provide a service to an EU client only where the client has approached the firm at the client's own initiative.",
    "keywords": "crypto mica reverse solicitation non eu firm, regulation mica, crypto firm serve",
    "lede": "Reverse solicitation is a narrow door, not a distribution strategy. EU regulators read it strictly, and the evidence has to be created before the contact.",
    "short": [
      {
        "b": "Client must start it.",
        "t": "The EU client must approach the firm on its own initiative, with no marketing from the firm."
      },
      {
        "b": "No marketing into the EU.",
        "t": "Ads, events, an EU representative or a sales team defeat the exemption."
      },
      {
        "b": "Keep the proof.",
        "t": "The firm must document who contacted whom first."
      }
    ],
    "blocks": [
      {
        "h": "What the exemption covers",
        "p": [
          "Article 61 of MiCA deals with services provided by a third-country firm at the client's own initiative. In that narrow case the firm may provide the crypto-asset service without a MiCA authorisation. It does not allow a firm to set up a website aimed at EU residents or send sales staff to EU conferences to find clients."
        ],
        "table": {
          "head": [
            "Fact",
            "Supports reverse solicitation?"
          ],
          "rows": [
            [
              "Client finds the firm and emails first",
              "Yes, if documented"
            ],
            [
              "Firm runs EU-targeted ads",
              "No"
            ],
            [
              "Firm has an EU sales representative",
              "No"
            ],
            [
              "Firm cold-calls an EU prospect",
              "No"
            ],
            [
              "Client returns months later for a new service",
              "Uncertain; keep evidence of the original approach"
            ],
            [
              "Firm's website lists EU clients or directs at EU users",
              "Weakens the claim"
            ]
          ]
        }
      },
      {
        "h": "What breaks it",
        "p": [
          "The exemption is assessed on the facts of each client relationship. If the firm markets itself to EU users, uses an EU-based agent, targets EU-language advertising or treats the first approach as the start of a systematic service, the regulator can conclude the business is being solicited from the EU."
        ]
      },
      {
        "h": "A workable compliance process",
        "p": [
          "A firm relying on the exemption should keep a dated record of the client's unsolicited request and confirm in writing that the firm did not solicit the business. Ongoing support and repeat transactions can turn a one-off request into a regular service, so advice from EU counsel is worthwhile before scaling."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a non-EU crypto firm serve EU clients by reverse solicitation?",
        "a": "MiCA allows a third-country crypto firm to provide a service to an EU client only where the client has approached the firm at the client's own initiative. The firm cannot rely on that exemption for general marketing, an EU representative or a systematic client base. The burden is on the firm to show the approach was genuinely unsolicited, and repeat business that turns into an ongoing relationship can lose the exemption."
      },
      {
        "q": "Does an EU client signing up through the firm's website count as reverse solicitation?",
        "a": "Not by itself. If the website is available and marketed in the EU, the regulator may see the firm's outreach as the cause. The firm needs proof of the client's independent approach."
      },
      {
        "q": "Can a third-country firm use reverse solicitation to serve retail clients?",
        "a": "The rule is not limited to professional clients, but it is interpreted narrowly. Serving a stream of retail EU clients under the label usually shows a solicited business."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "Should I use a separate email address for my crypto exchange accounts?",
        "d": "Yes: your email is the reset path for every exchange login, so using a dedicated address — or a per-service alias for each exchange —…"
      },
      {
        "h": "/qa/crypto-sec-public-wifi-exchange-login.html",
        "t": "Is it safe to log in to my crypto exchange on public Wi-Fi?",
        "d": "Modern HTTPS makes passive eavesdropping on public Wi-Fi much harder than old warnings suggest, but a rogue hotspot, fake login portal…"
      }
    ]
  },
  {
    "slug": "crypto-mica-third-country-equivalence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Is there a MiCA equivalence regime for non-EU crypto firms?",
    "shortQ": "MiCA does not create a general equivalence or passport for third-country crypto-asset service providers. A non-EU firm that wants to serve EU clients must either be authorised in an EU member state, work through an authorised EU firm or rely on the narrow reverse-solicitation exemption. There is no single EU decision that lets a US or Asian exchange passport into the union.",
    "title": "MiCA Third-Country Equivalence for CASPs | AutoCat",
    "desc": "MiCA does not create a general equivalence or passport for third-country crypto-asset service providers.",
    "keywords": "crypto mica third country equivalence, regulation mica, there mica equivalence",
    "lede": "Unlike some EU financial-services regimes, MiCA kept the gate closed for third-country CASPs. The practical route into the EU is a subsidiary with a MiCA licence or a local partner.",
    "short": [
      {
        "b": "No general equivalence.",
        "t": "MiCA has not adopted a third-country passport for CASPs, so EU authorisation or a local partner is needed."
      },
      {
        "b": "Authorise an EU entity.",
        "t": "Most non-EU firms set up an EU subsidiary and apply under MiCA."
      },
      {
        "b": "Or use a partner.",
        "t": "Certain activities can be offered through an already authorised CASP."
      }
    ],
    "blocks": [
      {
        "h": "What MiCA says about third-country firms",
        "p": [
          "MiCA regulates crypto-asset service providers authorised in a member state. The provisions for third-country firms are limited: the reverse-solicitation exemption and the rules on cooperation with non-EU supervisors. There is no article that grants a market-wide equivalence passport to a firm authorised only in a third country."
        ],
        "table": {
          "head": [
            "Entry route",
            "Best for",
            "Main limit"
          ],
          "rows": [
            [
              "EU subsidiary with CASP licence",
              "Long-term direct service and passporting",
              "Full application and local governance"
            ],
            [
              "Authorised EU partner",
              "Testing the market or limited services",
              "Partner must be the real provider"
            ],
            [
              "Reverse solicitation",
              "Isolated unsolicited clients",
              "Narrow and heavily evidenced"
            ],
            [
              "No EU presence",
              "Users only read public data",
              "No direct regulated service"
            ]
          ]
        }
      },
      {
        "h": "How firms enter the EU market",
        "p": [
          "A non-EU exchange that wants to serve EU clients directly therefore usually incorporates an EU legal entity, applies for a CASP authorisation with the necessary outsourcing and governance arrangements, and then passports to other member states. Alternatively it can act through an authorised EU partner for specific services."
        ]
      },
      {
        "h": "Limits of a local partnership",
        "p": [
          "A partnership does not let the non-EU firm escape the rules. If the offshore firm controls the client relationship or the marketing, the regulator may treat it as the provider of the service. The EU partner's licence only covers what the partner actually does."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is there a MiCA equivalence regime for non-EU crypto firms?",
        "a": "MiCA does not create a general equivalence or passport for third-country crypto-asset service providers. A non-EU firm that wants to serve EU clients must either be authorised in an EU member state, work through an authorised EU firm or rely on the narrow reverse-solicitation exemption. There is no single EU decision that lets a US or Asian exchange passport into the union."
      },
      {
        "q": "Does a US crypto licence let a firm operate in the EU?",
        "a": "No. A US or other non-EU licence does not authorise services in the EU. The firm must have a MiCA licence or use the limited reverse-solicitation route."
      },
      {
        "q": "Could MiCA equivalence come later?",
        "a": "MiCA does not currently provide for it. Any change would require EU legislation or a specific agreement, so firms should plan around an EU entity or partner."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      }
    ]
  },
  {
    "slug": "crypto-mica-nft-fungibility-exemption",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Are NFTs exempt from MiCA?",
    "shortQ": "MiCA generally does not apply to crypto-assets that are unique and not fungible with other crypto-assets, such as a one-off NFT that can be transferred but not exchanged one-for-one with another identical asset. The exemption is based on the nature of the asset rather than the label. A token sold in many identical units, or a fractionated collection, can fall back inside MiCA.",
    "title": "MiCA NFT Exemption: Unique Assets Outside the Law | AutoCat",
    "desc": "MiCA generally does not apply to crypto-assets that are unique and not fungible with other crypto-assets, such as a one-off NFT that can be transferred but not exchanged one-for-one with another…",
    "keywords": "crypto mica nft fungibility exemption, regulation mica, nfts exempt mica",
    "lede": "MiCA deals with fungible crypto-assets. The NFT carve-out is real, but it depends on uniqueness, not on a marketplace tag.",
    "short": [
      {
        "b": "Unique means non-fungible.",
        "t": "A truly one-off asset that cannot be swapped for an identical token sits outside MiCA's scope."
      },
      {
        "b": "Labels do not decide.",
        "t": "Calling a token an NFT does not exempt a fungible series."
      },
      {
        "b": "Fractional pieces change status.",
        "t": "Selling identical fractions can turn an NFT into a MiCA asset."
      }
    ],
    "blocks": [
      {
        "h": "The uniqueness test",
        "p": [
          "Recital 10 and the definition in Article 3 of MiCA exclude crypto-assets that are unique and not fungible from the main rulebook. A token that represents one specific artwork, item or membership and cannot be swapped one-for-one with an identical token is the classic example."
        ],
        "table": {
          "head": [
            "Token",
            "MiCA view"
          ],
          "rows": [
            [
              "One-off artwork NFT",
              "Generally outside MiCA"
            ],
            [
              "Membership NFT with one unit",
              "Outside if genuinely unique"
            ],
            [
              "10,000 identical utility NFTs",
              "Likely a fungible crypto-asset"
            ],
            [
              "Fractionalised artwork shares",
              "Likely in scope as fungible fractions"
            ],
            [
              "Sports collectible with serial numbers",
              "Depends on whether units are interchangeable"
            ]
          ]
        }
      },
      {
        "h": "When a collection is still in scope",
        "p": [
          "Uniqueness is a factual question. A collection of ten thousand tokens with the same rules, rights and expected value may be treated as fungible even if each has a different picture. A token that is redeemable for the same underlying good as many other tokens is fungible in substance."
        ]
      },
      {
        "h": "What remains regulated even for NFTs",
        "p": [
          "NFTs remain subject to general rules: anti-money-laundering duties for platforms, consumer protection, market-abuse rules where they are traded on a platform, and the tax treatment of the sale. A marketplace that handles NFTs also checks whether the collection is really unique before treating it as outside MiCA."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are NFTs exempt from MiCA?",
        "a": "MiCA generally does not apply to crypto-assets that are unique and not fungible with other crypto-assets, such as a one-off NFT that can be transferred but not exchanged one-for-one with another identical asset. The exemption is based on the nature of the asset rather than the label. A token sold in many identical units, or a fractionated collection, can fall back inside MiCA."
      },
      {
        "q": "Does an NFT marketplace need a MiCA licence?",
        "a": "Not solely because it lists unique NFTs. If the platform offers fungible crypto services such as custody for clients, exchange or order execution, those services can need a CASP authorisation."
      },
      {
        "q": "What happens if an NFT project sells fractions of its artworks?",
        "a": "Once the fractions are identical and tradeable one-for-one, the asset can become a fungible crypto-asset and MiCA's rules, including the white-paper duty, may apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      }
    ]
  },
  {
    "slug": "crypto-mica-fractional-nft-classification",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When do fractional NFTs become crypto-assets under MiCA?",
    "shortQ": "A fractional NFT is treated as a crypto-asset under MiCA when its units are fungible with one another and can be traded like any other token. Once one artwork or item is split into many identical tokens, the buyer is no longer acquiring a unique asset. The issuer then needs to consider the MiCA white-paper, marketing and platform rules.",
    "title": "Fractional NFT Under MiCA: Fungible or Not? | AutoCat",
    "desc": "A fractional NFT is treated as a crypto-asset under MiCA when its units are fungible with one another and can be traded like any other token.",
    "keywords": "crypto mica fractional nft classification, regulation mica, fractional nfts become",
    "lede": "Fractional ownership is where the NFT carve-out usually collides with MiCA. The label NFT survives in the marketing, but the economics look like a regular token sale.",
    "short": [
      {
        "b": "Identical units = fungible.",
        "t": "If every share is the same, MiCA's uniqueness exemption is lost."
      },
      {
        "b": "White paper may be needed.",
        "t": "An offer of fungible fractions to the EU public can trigger the disclosure rules."
      },
      {
        "b": "Platform duties follow.",
        "t": "A trading venue listing the fractions may be inside the CASP regime."
      }
    ],
    "blocks": [
      {
        "h": "The tests regulators apply",
        "p": [
          "MiCA defines a crypto-asset as a digital representation of value that can be transferred and stored electronically. Its exclusion applies only where the asset is unique and not fungible. When a project mints identical fractions of an NFT, each fraction is interchangeable with every other fraction of the same series, which removes the factual basis for the exemption."
        ],
        "table": {
          "head": [
            "Structure",
            "Likely MiCA classification"
          ],
          "rows": [
            [
              "One ERC-721 token for one artwork",
              "Unique, outside MiCA"
            ],
            [
              "10,000 identical shares of one painting",
              "Fungible crypto-asset"
            ],
            [
              "Fractions that can be redeemed for a pro-rata payout",
              "Likely a security or crypto-asset; check local law"
            ],
            [
              "A membership pass with different tier numbers",
              "Depends on interchangeability of the rights"
            ]
          ]
        }
      },
      {
        "h": "White paper and marketing consequences",
        "p": [
          "If the fractions are offered to the public in the EU, the offeror should assess whether a white paper must be notified before the sale. Marketing that calls the product an NFT to avoid the rules does not help if the substance is a fungible token, and the same test applies to admission to a MiCA trading platform."
        ]
      },
      {
        "h": "How to structure a compliant sale",
        "p": [
          "Some projects sell a unique token that confers a right to a share of a vault, without minting identical fractions. Whether that stays outside MiCA depends on the rights and transferability of the token, so legal analysis before launch is cheaper than a regulatory demand afterwards."
        ]
      }
    ],
    "faq": [
      {
        "q": "When do fractional NFTs become crypto-assets under MiCA?",
        "a": "A fractional NFT is treated as a crypto-asset under MiCA when its units are fungible with one another and can be traded like any other token. Once one artwork or item is split into many identical tokens, the buyer is no longer acquiring a unique asset. The issuer then needs to consider the MiCA white-paper, marketing and platform rules."
      },
      {
        "q": "Can fractional NFT shares be sold as a security in the EU?",
        "a": "Possibly. If the fraction gives a financial return or a share in income, securities law may apply in addition to MiCA. The project needs both analyses before selling."
      },
      {
        "q": "Do secondary trades of fractional NFTs trigger MiCA?",
        "a": "A MiCA trading platform listing the fractions must comply with its platform rules, and the issuer's public-offer analysis still matters for the initial distribution."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      }
    ]
  },
  {
    "slug": "crypto-mica-airdrop-free-distribution-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Do free token airdrops need a MiCA white paper?",
    "shortQ": "A distribution of crypto-assets for free, such as an airdrop, is generally not an offer to the public that requires a MiCA white paper. The exemption does not cover a sale, a token that the recipient has to buy to participate, or a marketing campaign that promises returns. Free distributions still need to be fair and must not hide a wallet-draining signature or a securities offering.",
    "title": "MiCA and Free Airdrops: White Paper Rules | AutoCat",
    "desc": "A distribution of crypto-assets for free, such as an airdrop, is generally not an offer to the public that requires a MiCA white paper.",
    "keywords": "crypto mica airdrop free distribution rules, regulation mica, free token airdrops",
    "lede": "Airdrops were one of the questions MiCA had to answer. The rule is generous for genuinely free tokens and much less generous for 'free' tokens that come with a purchase or a promise.",
    "short": [
      {
        "b": "Free means free.",
        "t": "No payment or required purchase, or it is a public offer that needs a white paper."
      },
      {
        "b": "Marketing still applies.",
        "t": "A free drop cannot make false promises or hide the token's risks."
      },
      {
        "b": "Securities law is separate.",
        "t": "A free token that pays a return may still be an investment product."
      }
    ],
    "blocks": [
      {
        "h": "Why a free drop is outside the white-paper rule",
        "p": [
          "MiCA's definition of an offer to the public is about placing crypto-assets at the disposal of the public in exchange for a contribution. A genuinely free distribution, where no payment is required, does not fit that description and therefore generally does not trigger the white-paper notification."
        ],
        "table": {
          "head": [
            "Airdrop design",
            "White-paper duty"
          ],
          "rows": [
            [
              "Free tokens to existing wallet holders",
              "Generally no"
            ],
            [
              "Airdrop for buying a pack or holding minimum balance",
              "Closer to an offer; review before launch"
            ],
            [
              "Paid presale with bonus tokens",
              "Paid offer, white paper needed"
            ],
            [
              "Free token that pays a share of revenue",
              "Securities analysis required"
            ],
            [
              "Quest campaign that requires a wallet signature",
              "Free, but marketing and data rules apply"
            ]
          ]
        }
      },
      {
        "h": "When a drop turns into an offer",
        "p": [
          "The exemption can be lost if the airdrop is tied to buying another token, holding a certain amount for a reward, or paying gas to a project wallet. Promoting the token's future value or a guaranteed return can also bring in securities law or marketing enforcement even where MiCA's white paper is not needed."
        ]
      },
      {
        "h": "Safe design for a project campaign",
        "p": [
          "A project should keep the campaign terms clear: who is eligible, whether any purchase is required, what the recipient signs and how the token is claimed. Airdrop phishing sites use the excitement around free tokens, so the official claim page should be published on a domain the project already controls."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do free token airdrops need a MiCA white paper?",
        "a": "A distribution of crypto-assets for free, such as an airdrop, is generally not an offer to the public that requires a MiCA white paper. The exemption does not cover a sale, a token that the recipient has to buy to participate, or a marketing campaign that promises returns. Free distributions still need to be fair and must not hide a wallet-draining signature or a securities offering."
      },
      {
        "q": "Does an airdrop need KYC?",
        "a": "MiCA does not impose KYC on a free distribution. If the token is a security or the platform carries out regulated services, AML rules may still apply to the issuer or the exchange."
      },
      {
        "q": "Can a project advertise an airdrop as an investment?",
        "a": "It should not promise a return from a free token. Such a claim can bring the distribution into financial-promotion and securities rules even if no purchase is required."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      }
    ]
  },
  {
    "slug": "crypto-mica-benchmark-administrator-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Does MiCA regulate crypto price benchmarks?",
    "shortQ": "MiCA does not create its own authorisation regime for crypto price benchmarks. Where an index or reference price is used by a financial instrument or contract, the EU Benchmarks Regulation may apply to the administrator, and MiCA's trading platforms must publish accurate market data. Market abuse rules also catch manipulation of a token's price or volume whether or not a benchmark is involved.",
    "title": "MiCA and Crypto Benchmarks: Who Regulates Them | AutoCat",
    "desc": "MiCA does not create its own authorisation regime for crypto price benchmarks. Where an index or reference price is used by a financial instrument or contract, the EU Benchmarks Regulation may apply…",
    "keywords": "crypto mica benchmark administrator rules, regulation mica, mica regulate crypto",
    "lede": "A token index is not a MiCA licence product. The rules that bite depend on who uses the benchmark and for what financial product.",
    "short": [
      {
        "b": "MiCA is silent on benchmarks.",
        "t": "There is no MiCA benchmark authorisation, and the Benchmarks Regulation covers some uses."
      },
      {
        "b": "BMR may apply.",
        "t": "Indices used in derivatives and funds can fall under the Benchmarks Regulation."
      },
      {
        "b": "Abuse rules still reach.",
        "t": "Manipulating the price that feeds an index is market abuse."
      }
    ],
    "blocks": [
      {
        "h": "Why benchmarks sit outside MiCA",
        "p": [
          "MiCA covers crypto-asset offers and services, not the administration of indices. A provider that publishes an index of token prices does not become a CASP merely by publishing the number, and it does not need a MiCA white paper for the index."
        ],
        "table": {
          "head": [
            "Use of the index",
            "Main rule set"
          ],
          "rows": [
            [
              "Display price on a website",
              "Generally no authorisation"
            ],
            [
              "Index used in a listed derivative",
              "EU Benchmarks Regulation may apply"
            ],
            [
              "Index used by a regulated fund",
              "BMR and fund rules"
            ],
            [
              "Index used by a MiCA trading platform",
              "MiCA market integrity and data quality"
            ],
            [
              "Index built from manipulated trades",
              "Market abuse rules"
            ]
          ]
        }
      },
      {
        "h": "When the EU Benchmarks Regulation applies",
        "p": [
          "If the index is used as a reference for a derivative, a fund or another financial instrument, the Benchmarks Regulation may classify the administrator as a benchmark administrator and require authorisation or registration. A token that merely tracks a price without being used by a regulated product is usually outside the BMR."
        ]
      },
      {
        "h": "Data quality and market abuse",
        "p": [
          "MiCA's market abuse rules still catch manipulation of the market from which the index is calculated. Wash trading, spoofing or reporting false trades to a price feed can be a manipulation even if the benchmark itself is not regulated."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does MiCA regulate crypto price benchmarks?",
        "a": "MiCA does not create its own authorisation regime for crypto price benchmarks. Where an index or reference price is used by a financial instrument or contract, the EU Benchmarks Regulation may apply to the administrator, and MiCA's trading platforms must publish accurate market data. Market abuse rules also catch manipulation of a token's price or volume whether or not a benchmark is involved."
      },
      {
        "q": "Does a crypto index need an EU licence?",
        "a": "Only if its use brings it under the Benchmarks Regulation or another financial regime. A public price feed by itself is not a MiCA activity."
      },
      {
        "q": "Who is liable if a benchmark is manipulated?",
        "a": "The manipulator can face market abuse enforcement. The index administrator should have controls to exclude wash trades and outlier venues from its calculation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      }
    ]
  },
  {
    "slug": "crypto-mica-trading-platform-own-account-segregation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Must a MiCA trading platform separate its own trading from client orders?",
    "shortQ": "Yes. A MiCA trading platform must prevent conflicts between the operator's own trading and its clients' orders. Proprietary trading on the same venue must be separated from client order flow and must not use information about client orders in advance. The platform's ownership, market-making arrangements and any rebates or privileges have to be disclosed.",
    "title": "MiCA Trading Platform Own-Account Conflicts | AutoCat",
    "desc": "Yes. A MiCA trading platform must prevent conflicts between the operator's own trading and its clients' orders.",
    "keywords": "crypto mica trading platform own account segregation, regulation mica, mica trading platform",
    "lede": "When the exchange is also a trader, its clients need to know whose order came first. MiCA's answer is separation, disclosure and surveillance rather than a blanket ban on proprietary activity.",
    "short": [
      {
        "b": "Separate the desks.",
        "t": "Own-account trading cannot see client orders before they execute."
      },
      {
        "b": "Disclose the role.",
        "t": "Who acts as market maker or liquidity provider must be visible."
      },
      {
        "b": "No preferential access.",
        "t": "Privileges must be available to all on the same terms."
      }
    ],
    "blocks": [
      {
        "h": "What the conflict rule covers",
        "p": [
          "Under MiCA's trading-platform rules, an operator that also deals on its own account has to manage the conflict between those activities and its duty to provide a fair, orderly market. Client orders and confidential information cannot be used to benefit the firm's own book before clients' orders are executed."
        ],
        "table": {
          "head": [
            "Conflict",
            "Required control"
          ],
          "rows": [
            [
              "Own-account desk sees client order flow",
              "Information barrier and system separation"
            ],
            [
              "Firm is a market maker on its venue",
              "Disclosure, eligibility criteria and access controls"
            ],
            [
              "Volume rebate paid to related entity",
              "Terms published and open to other members"
            ],
            [
              "Use of client data for own trading",
              "Prohibited; data separation controls"
            ],
            [
              "Priority connection for own orders",
              "Not allowed without same terms for all"
            ]
          ]
        }
      },
      {
        "h": "Market making and liquidity provision",
        "p": [
          "Market making on a platform can provide useful liquidity, but the operator should identify the arrangements to the regulator and make the role transparent. Any fee or rebate that favours a related party has to be disclosed and justified on the same terms as other members."
        ]
      },
      {
        "h": "Detecting and preventing front-running",
        "p": [
          "The platform's surveillance should flag patterns such as last-look trading, rapid order cancellation around client fills and using the firm's knowledge of pending orders. Where the conflict cannot be managed, the firm may have to stop the proprietary activity or move it to a separate regulated entity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Must a MiCA trading platform separate its own trading from client orders?",
        "a": "Yes. A MiCA trading platform must prevent conflicts between the operator's own trading and its clients' orders. Proprietary trading on the same venue must be separated from client order flow and must not use information about client orders in advance. The platform's ownership, market-making arrangements and any rebates or privileges have to be disclosed."
      },
      {
        "q": "Can a MiCA platform trade on its own account at all?",
        "a": "Yes, if the conflicts are managed and disclosed and the activity fits its authorisation. The rule targets unfair advantage, not the mere existence of proprietary trading."
      },
      {
        "q": "Does market making on the platform need a separate licence?",
        "a": "The CASP authorisation covers the platform service, but trading on own account is a separate activity. MiCA requires the operator to have the organisation and controls for it, and other EU rules may apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-available-vs-frozen-balance.html",
        "t": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
        "d": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      }
    ]
  },
  {
    "slug": "crypto-mica-market-abuse-prohibitions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Which market abuse rules apply to crypto trading under MiCA?",
    "shortQ": "MiCA's market abuse title prohibits insider dealing, unlawful disclosure of inside information and market manipulation for crypto-assets that are admitted to trading on a MiCA trading platform or offered in the EU. It applies to issuers, employees, platform operators and anyone who obtains inside information. Regulators can order disclosure, freeze activity and impose fines.",
    "title": "MiCA Market Abuse: Insider Trading and Manipulation | AutoCat",
    "desc": "MiCA's market abuse title prohibits insider dealing, unlawful disclosure of inside information and market manipulation for crypto-assets that are admitted to trading on a MiCA trading platform or…",
    "keywords": "crypto mica market abuse prohibitions, regulation mica, market abuse rules",
    "lede": "MiCA copied the shape of the stock-market abuse regime into crypto. Once a token sits on a regulated EU venue, trading on information the public does not have is a regulatory offence.",
    "short": [
      {
        "b": "Inside dealing is prohibited.",
        "t": "Trading or tipping on material non-public information is banned."
      },
      {
        "b": "Manipulation is prohibited.",
        "t": "Wash trades, spoofing and false signals can all be market abuse."
      },
      {
        "b": "Disclosure is required.",
        "t": "Issuers must publish inside information promptly."
      }
    ],
    "blocks": [
      {
        "h": "The three prohibitions",
        "p": [
          "Title VI of MiCA sets out three core prohibitions: insider dealing, unlawful disclosure of inside information and market manipulation. The rules apply to crypto-assets that are admitted to trading on a MiCA trading platform, to offers in the EU, and to transactions involving them on other venues."
        ],
        "table": {
          "head": [
            "Conduct",
            "MiCA category"
          ],
          "rows": [
            [
              "Buying before a listing announcement",
              "Insider dealing"
            ],
            [
              "Telling a colleague about a pending token sale",
              "Unlawful disclosure"
            ],
            [
              "Trading with yourself to create volume",
              "Wash trading / manipulation"
            ],
            [
              "Placing orders then cancelling before execution",
              "Spoofing / layering"
            ],
            [
              "Spreading false news to move price",
              "Manipulative conduct"
            ],
            [
              "Disclosing a negative fact only to a large holder",
              "Unlawful disclosure"
            ]
          ]
        }
      },
      {
        "h": "Who must comply",
        "p": [
          "The net is wide. Issuers, their directors, employees who know of a token listing, platform staff who see orders and advisers who learn a material fact all owe the duty. A friend who trades on a tip is caught as well as the person who passed it on."
        ]
      },
      {
        "h": "Enforcement and reporting",
        "p": [
          "Trading platforms and CASPs must have surveillance and report suspicious activity to the regulator. A firm that sees patterns of wash trading or spoofing should report rather than just cancel the orders. National regulators can impose fines, orders and suspensions, and criminal law may also apply."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which market abuse rules apply to crypto trading under MiCA?",
        "a": "MiCA's market abuse title prohibits insider dealing, unlawful disclosure of inside information and market manipulation for crypto-assets that are admitted to trading on a MiCA trading platform or offered in the EU. It applies to issuers, employees, platform operators and anyone who obtains inside information. Regulators can order disclosure, freeze activity and impose fines."
      },
      {
        "q": "Does MiCA market abuse apply to tokens not on an EU platform?",
        "a": "The rules focus on assets admitted to trading on a MiCA platform or offered in the EU, but other conduct can still be fraud or manipulation under national law."
      },
      {
        "q": "What should a platform do if it sees wash trading?",
        "a": "It should use its surveillance system, cancel orders or halt the market where needed and report the activity to its regulator. Simply ignoring volume it does not trust can itself be a supervision failure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      }
    ]
  },
  {
    "slug": "crypto-mica-inside-information-disclosure",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When must a MiCA crypto issuer disclose inside information?",
    "shortQ": "An issuer that has inside information about a crypto-asset admitted to trading on a MiCA platform must disclose it to the public as soon as possible in a fair, complete and clear way. The issuer may delay disclosure only in limited cases, such as ongoing negotiations or where disclosure would seriously harm its legitimate interests, provided confidentiality is protected and the regulator is informed. Selective disclosure to some investors is not allowed.",
    "title": "MiCA Inside Information Disclosure Rules | AutoCat",
    "desc": "An issuer that has inside information about a crypto-asset admitted to trading on a MiCA platform must disclose it to the public as soon as possible in a fair, complete and clear way.",
    "keywords": "crypto mica inside information disclosure, regulation mica, mica crypto issuer",
    "lede": "The disclosure duty turns the issuer into a continuous reporter. Investors should be able to trade on widely available facts rather than on a leak to a favored fund.",
    "short": [
      {
        "b": "Disclose promptly.",
        "t": "Material information must be published as soon as possible for everyone."
      },
      {
        "b": "Delay is narrow.",
        "t": "Only limited situations justify waiting, with confidentiality and regulator notice."
      },
      {
        "b": "No selective briefings.",
        "t": "Giving a big holder the news first can be unlawful disclosure."
      }
    ],
    "blocks": [
      {
        "h": "What is inside information",
        "p": [
          "MiCA defines inside information as precise information not yet public that, if disclosed, would be likely to have a significant effect on the price of a crypto-asset. That can include a listing decision, a major partnership, a hack, a regulatory action or a change in token supply."
        ],
        "table": {
          "head": [
            "Event",
            "Inside information?"
          ],
          "rows": [
            [
              "Major exchange listing signed",
              "Usually yes until announced"
            ],
            [
              "Routine social-media post",
              "Not inside information once published"
            ],
            [
              "Security breach affecting users",
              "Likely yes; disclose promptly"
            ],
            [
              "Draft marketing campaign",
              "Usually no until concrete and material"
            ],
            [
              "Delay during a live negotiation",
              "Possible, with record and regulator notice"
            ],
            [
              "Leak to one large holder",
              "Unlawful disclosure risk"
            ]
          ]
        }
      },
      {
        "h": "The disclosure rule and delay",
        "p": [
          "The issuer must publish the information on its website and in a manner that gives the public fast, free and simultaneous access, consistent with MiCA's fair display rules. Where it delays, it must keep a record of how the confidentiality was protected and explain the delay to the regulator on request."
        ]
      },
      {
        "h": "Selective disclosure and leaks",
        "p": [
          "Giving the information to a bank, auditor or adviser is allowed only where needed for the business and bound by confidentiality. A call to a friendly fund before the public release is selective disclosure and may also be insider dealing for the person who trades on it."
        ]
      }
    ],
    "faq": [
      {
        "q": "When must a MiCA crypto issuer disclose inside information?",
        "a": "An issuer that has inside information about a crypto-asset admitted to trading on a MiCA platform must disclose it to the public as soon as possible in a fair, complete and clear way. The issuer may delay disclosure only in limited cases, such as ongoing negotiations or where disclosure would seriously harm its legitimate interests, provided confidentiality is protected and the regulator is informed. Selective disclosure to some investors is not allowed."
      },
      {
        "q": "Can an issuer wait for the token price to settle before disclosing bad news?",
        "a": "No. The duty is to disclose material facts promptly. Delaying negative news until the market is calmer is exactly the conduct the rule is designed to prevent."
      },
      {
        "q": "Do platform operators also have a disclosure duty?",
        "a": "Platforms have their own duties on market transparency and suspicious activity. The issuer's inside-information duty is separate and continues alongside them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      }
    ]
  },
  {
    "slug": "crypto-mica-market-manipulation-examples",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What counts as market manipulation for crypto assets under MiCA?",
    "shortQ": "MiCA treats market manipulation as false or misleading signals about the supply, demand or price of a crypto-asset, trades or orders that secure an abnormal price, and conduct that uses fictitious devices or deception. Common examples are wash trading, spoofing, layering, ramping the price before selling and spreading false news. It applies even when the trades happen across several venues or wallets.",
    "title": "MiCA Crypto Market Manipulation: Examples | AutoCat",
    "desc": "MiCA treats market manipulation as false or misleading signals about the supply, demand or price of a crypto-asset, trades or orders that secure an abnormal price, and conduct that uses fictitious…",
    "keywords": "crypto mica market manipulation examples, regulation mica, counts market manipulation",
    "lede": "Crypto markets are easier to distort than order-book markets. MiCA's manipulation definition looks at the effect and the intent, not at whether the trades happened on a regulated exchange.",
    "short": [
      {
        "b": "False or misleading signals.",
        "t": "Wash trades and spoof orders can create a fake impression of demand."
      },
      {
        "b": "Abnormal price or volume.",
        "t": "Layering and ramping can force a price that the market would not set."
      },
      {
        "b": "Cross-venue conduct counts.",
        "t": "Using several exchanges or wallets does not break the link."
      }
    ],
    "blocks": [
      {
        "h": "The statutory categories",
        "p": [
          "Article 91 of MiCA describes market manipulation in three broad categories: entering into a transaction or sending an order that gives or is likely to give false or misleading signals about supply, demand or price; conduct that fixes an abnormal or artificial price; and using a fictitious device or any form of deception to manipulate a crypto-asset."
        ],
        "table": {
          "head": [
            "Behaviour",
            "Why it is manipulative"
          ],
          "rows": [
            [
              "Same entity trades both sides to create volume",
              "Wash trading gives a false signal of demand"
            ],
            [
              "Large orders placed and cancelled before execution",
              "Spoofing misleads others about supply"
            ],
            [
              "Buying before a paid influencer post then selling",
              "Ramping the price to dump on followers"
            ],
            [
              "Spreading a false partnership rumour",
              "Deception to move the price"
            ],
            [
              "Colluding wallets buy at the same second",
              "Coordinated price support misleads the market"
            ]
          ]
        }
      },
      {
        "h": "Patterns enforcers look for",
        "p": [
          "Typical patterns include trading between wallets you control to create volume, placing large orders that are never meant to execute to push other participants, and buying before a paid promotion and selling into the rush. The anonymity of wallets does not defeat analysis: on-chain data links the addresses and the timing."
        ]
      },
      {
        "h": "Reporting your own market",
        "p": [
          "A market maker or project treasury should document its legitimate policies and keep them separate from promotional buying. If the team tests a listing, it should use marked accounts and comply with inside-information rules rather than trade on the news."
        ]
      }
    ],
    "faq": [
      {
        "q": "What counts as market manipulation for crypto assets under MiCA?",
        "a": "MiCA treats market manipulation as false or misleading signals about the supply, demand or price of a crypto-asset, trades or orders that secure an abnormal price, and conduct that uses fictitious devices or deception. Common examples are wash trading, spoofing, layering, ramping the price before selling and spreading false news. It applies even when the trades happen across several venues or wallets."
      },
      {
        "q": "Is a project allowed to buy its own token?",
        "a": "Buying is not automatically manipulation, but doing so to support a price or while holding undisclosed material news can be. Legitimate treasury buying should be disclosed in advance and separated from confidential information."
      },
      {
        "q": "Does MiCA apply to manipulation on a DEX?",
        "a": "MiCA's market abuse rules target crypto-assets traded on MiCA platforms and offered in the EU, and the conduct can span multiple venues. National fraud and market laws may also reach DEX manipulation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      }
    ]
  },
  {
    "slug": "crypto-mica-stablecoin-fallback-measures",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What fallback measures must a MiCA stablecoin issuer have?",
    "shortQ": "A MiCA e-money token or asset-referenced token issuer must have a recovery plan and an orderly wind-down plan, robust liquidity and a reserve that can meet redemptions. Significant issuers face stronger requirements on liquidity, capital and fallback arrangements. The issuer must show it can keep redemptions running if a bank, custodian or system fails.",
    "title": "MiCA Stablecoin Recovery and Wind-Down Plans | AutoCat",
    "desc": "A MiCA e-money token or asset-referenced token issuer must have a recovery plan and an orderly wind-down plan, robust liquidity and a reserve that can meet redemptions.",
    "keywords": "crypto mica stablecoin fallback measures, regulation mica, fallback measures mica",
    "lede": "A stablecoin is only as good as its redemption path in a bad day. MiCA asks issuers to plan for that day rather than improvise.",
    "short": [
      {
        "b": "Recovery plan.",
        "t": "The issuer must plan how it restores compliance and liquidity after a shock."
      },
      {
        "b": "Wind-down plan.",
        "t": "How holders are paid if the issuer stops issuing."
      },
      {
        "b": "Fallback liquidity.",
        "t": "More than one way to meet redemptions when a provider fails."
      }
    ],
    "blocks": [
      {
        "h": "Recovery plan versus wind-down plan",
        "p": [
          "MiCA requires an EMT or ART issuer to have a recovery plan and an orderly wind-down plan. The recovery plan sets out what the issuer does if the reserve falls short, a service provider fails or a sudden run starts; the wind-down plan sets out how remaining holders are repaid if the issuer decides or is forced to stop."
        ],
        "table": {
          "head": [
            "Scenario",
            "Plan the issuer should have"
          ],
          "rows": [
            [
              "Airbank freezes the reserve account",
              "Backup bank and alternative redemption channel"
            ],
            [
              "Large holder redeems 20% in a day",
              "Liquidity stress model and contingency line"
            ],
            [
              "Custodian service fails",
              "Backup custody and recovery of keys"
            ],
            [
              "Reserve falls below 100%",
              "Recovery plan, notice to regulator and top-up"
            ],
            [
              "Issuer decides to wind down",
              "Orderly repayment schedule and communication"
            ]
          ]
        }
      },
      {
        "h": "Fallback arrangements for key providers",
        "p": [
          "The issuer also needs resilience against the failure of an individual bank, custodian or technology provider. That means multiple redemption channels, access to central-bank or high-quality liquidity where possible, and tested procedures for converting reserve assets quickly into the currency the token promises."
        ]
      },
      {
        "h": "What the supervisor tests",
        "p": [
          "The regulator reviews the plans and may ask the issuer to change them. Significant issuers face stricter supervision and capital requirements. After an incident, the regulator wants to see what actually happened, whether the plan worked and what changed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What fallback measures must a MiCA stablecoin issuer have?",
        "a": "A MiCA e-money token or asset-referenced token issuer must have a recovery plan and an orderly wind-down plan, robust liquidity and a reserve that can meet redemptions. Significant issuers face stronger requirements on liquidity, capital and fallback arrangements. The issuer must show it can keep redemptions running if a bank, custodian or system fails."
      },
      {
        "q": "Does every MiCA stablecoin issuer need a wind-down plan?",
        "a": "Yes. Both EMT and ART issuers must have a recovery plan and an orderly wind-down plan, with the contents scaled to the size and complexity of the issuer."
      },
      {
        "q": "What makes an issuer significant for these rules?",
        "a": "The MiCA significance criteria look at holders, market value and transaction volume, among other factors. Significant issuers then face tougher capital, liquidity and supervisory requirements."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-stable-algorithmic-ust-collapse.html",
        "t": "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
        "d": "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When…"
      },
      {
        "h": "/qa/crypto-stable-eip-3009-transfer-with-authorization.html",
        "t": "How does USDC's transferWithAuthorization (EIP-3009) move tokens without the sender paying gas?",
        "d": "EIP-3009 lets the token holder sign an off-chain authorization — from, to, value, validAfter, validBefore, a random nonce — under the…"
      }
    ]
  },
  {
    "slug": "crypto-mica-stablecoin-redemption-right",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Do MiCA EMT and ART holders have a right to redeem at par?",
    "shortQ": "Yes. An e-money token holder can redeem at any time at par value by returning the token to the issuer, and the issuer must pay in the referenced official currency. An asset-referenced token holder has a right to redeem in the assets referenced by the token or in cash, subject to the conditions in the white paper. A fee may apply only where it is fair, transparent and proportionate.",
    "title": "MiCA Redemption Rights for EMT and ART Holders | AutoCat",
    "desc": "Yes. An e-money token holder can redeem at any time at par value by returning the token to the issuer, and the issuer must pay in the referenced official currency.",
    "keywords": "crypto mica stablecoin redemption right, regulation mica, mica holders have",
    "lede": "Redemption is the promise that makes a stablecoin stable. MiCA puts it in the law rather than leaving it to the issuer's app settings.",
    "short": [
      {
        "b": "EMT: par on demand.",
        "t": "Return the token and receive the face value in the currency it references."
      },
      {
        "b": "ART: in the reference asset.",
        "t": "Holders can redeem for the basket or cash as set out in the rules."
      },
      {
        "b": "Fees must be fair.",
        "t": "A redemption fee cannot be used to block a run."
      }
    ],
    "blocks": [
      {
        "h": "EMT redemption",
        "p": [
          "Article 49 of MiCA gives everyone who holds an e-money token a claim on the issuer and a right to redeem the tokens at any time at par value. The issuer must pay in the official currency referenced by the EMT, or in another lawful currency if agreed, without unnecessary delay."
        ],
        "table": {
          "head": [
            "Question",
            "EMT",
            "ART"
          ],
          "rows": [
            [
              "Timing",
              "At any time",
              "Under the terms in the white paper"
            ],
            [
              "Payment currency",
              "The referenced official currency",
              "Referenced assets or cash"
            ],
            [
              "Par value",
              "Yes",
              "Value of the referenced basket"
            ],
            [
              "Fee",
              "Allowed if fair and disclosed",
              "Allowed if disclosed"
            ],
            [
              "Issuer default",
              "Reserve is separate from the estate",
              "Reserve is separate from the estate"
            ]
          ]
        }
      },
      {
        "h": "ART redemption",
        "p": [
          "For an asset-referenced token, Article 39 gives holders a right to redeem in the assets referenced by the token, or in cash, under the conditions in the white paper. The issuer may be able to redeem a very large request in several instalments where the white paper allows it, but the process must be fair and predictable."
        ]
      },
      {
        "h": "Fees, limits and enforcement",
        "p": [
          "The issuer may charge a fee only if it is stated, fair and proportionate, and it cannot impose a time lock or a gate that defeats the redemption right. A refusal or a long delay in redemptions is a supervisory trigger and can lead to restrictions on the issuer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do MiCA EMT and ART holders have a right to redeem at par?",
        "a": "Yes. An e-money token holder can redeem at any time at par value by returning the token to the issuer, and the issuer must pay in the referenced official currency. An asset-referenced token holder has a right to redeem in the assets referenced by the token or in cash, subject to the conditions in the white paper. A fee may apply only where it is fair, transparent and proportionate."
      },
      {
        "q": "Can an issuer suspend redemptions because markets are volatile?",
        "a": "No. The redemption right is a core obligation. Temporary operational limits do not allow the issuer to refuse redemption for a long period or convert holders into an illiquid asset."
      },
      {
        "q": "What happens if the issuer does not pay on redemption?",
        "a": "The holder can complain to the issuer and the regulator. Persistent failure can lead to supervisory measures, fines or withdrawal of the authorisation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-withdraw-authorisation-conditions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When can a regulator withdraw a MiCA CASP authorisation?",
    "shortQ": "A national competent authority can withdraw a CASP authorisation where the firm has not used it within twelve months, has stopped providing the authorised services for six months, obtained it through false information, no longer meets the requirements or has seriously or repeatedly breached MiCA. The firm has a right to be heard, and withdrawal triggers a plan to return client assets and wind down safely.",
    "title": "MiCA CASP Authorisation Withdrawal Conditions | AutoCat",
    "desc": "A national competent authority can withdraw a CASP authorisation where the firm has not used it within twelve months, has stopped providing the authorised services for six months, obtained it…",
    "keywords": "crypto mica casp withdraw authorisation conditions, regulation mica, regulator withdraw mica",
    "lede": "Withdrawal is the end of the licence, not the end of the firm's duties. Client assets still have to go back in an orderly way.",
    "short": [
      {
        "b": "Failure to use it.",
        "t": "A licence left unused for twelve months or after six months without service can be withdrawn."
      },
      {
        "b": "Serious or repeated breach.",
        "t": "Governance, capital or conduct failures can end the authorisation."
      },
      {
        "b": "Client assets come first.",
        "t": "The firm must return assets and keep records through the wind-down."
      }
    ],
    "blocks": [
      {
        "h": "The grounds for withdrawal",
        "p": [
          "Article 94 of MiCA lists the grounds on which the home competent authority can withdraw a CASP authorisation. They include failing to use the authorisation within twelve months, not providing services for six months, giving false or misleading information in the application, no longer meeting the conditions, or serious and systematic breaches of the rules."
        ],
        "table": {
          "head": [
            "Ground",
            "Typical facts"
          ],
          "rows": [
            [
              "Not used within 12 months",
              "Licence granted but no activity"
            ],
            [
              "Services stopped for 6 months",
              "Dormant firm without notice"
            ],
            [
              "False application information",
              "Misstated ownership or capital"
            ],
            [
              "Requirement no longer met",
              "Own funds or governance below the line"
            ],
            [
              "Serious or repeated breach",
              "Client-asset failings, market abuse failures"
            ],
            [
              "Failure to cooperate",
              "Ignoring regulator requests"
            ]
          ]
        }
      },
      {
        "h": "The procedure and appeal",
        "p": [
          "The regulator must give the firm notice and an opportunity to respond before a final decision. National law sets the appeal route to a court or a review body. In urgent cases a regulator can take protective measures, such as suspending a service, before the withdrawal is final."
        ]
      },
      {
        "h": "What happens to clients and assets",
        "p": [
          "Withdrawal does not extinguish client claims. The firm must stop new business, continue to safeguard client assets, settle outstanding orders and return the assets under the agreed process. The regulator may appoint a supervisor or ask for a wind-down plan, and the firm's records must remain available."
        ]
      }
    ],
    "faq": [
      {
        "q": "When can a regulator withdraw a MiCA CASP authorisation?",
        "a": "A national competent authority can withdraw a CASP authorisation where the firm has not used it within twelve months, has stopped providing the authorised services for six months, obtained it through false information, no longer meets the requirements or has seriously or repeatedly breached MiCA. The firm has a right to be heard, and withdrawal triggers a plan to return client assets and wind down safely."
      },
      {
        "q": "Can a CASP give back its licence voluntarily?",
        "a": "Yes. A firm can ask the regulator to withdraw the authorisation, but it must still return client assets and settle commitments in an orderly way before it stops."
      },
      {
        "q": "Can a firm reapply after withdrawal?",
        "a": "It can apply again if it meets the requirements, but the regulator will look closely at why the earlier licence ended and whether the failings have been fixed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "When must US taxpayers file FBAR for an overseas crypto exchange?",
        "d": "US persons must file FinCEN Form 114 (FBAR) if the aggregate value of their foreign financial accounts exceeds $10,000 at any time during…"
      }
    ]
  },
  {
    "slug": "crypto-mica-supervisors-esma-eba-eiopa",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Who supervises crypto firms under MiCA: ESMA, EBA or the national regulators?",
    "shortQ": "Day-to-day supervision is carried out by the national competent authority of the member state where the CASP is authorised. ESMA coordinates the CASP regime and maintains public registers, the EBA takes the lead on asset-referenced and e-money tokens that become significant, and EIOPA is involved where insurance undertakings or pension funds use crypto. The ECB and national central banks are consulted on stablecoin matters.",
    "title": "MiCA Supervision: ESMA, EBA, EIOPA and NCAs | AutoCat",
    "desc": "Day-to-day supervision is carried out by the national competent authority of the member state where the CASP is authorised.",
    "keywords": "crypto mica supervisors esma eba eiopa, regulation mica, supervises crypto firms",
    "lede": "MiCA is an EU regulation, but it is enforced by national agencies with EU bodies coordinating. Knowing which supervisor sits where helps a firm route a question or a filing correctly.",
    "short": [
      {
        "b": "National regulator authorises.",
        "t": "The CASP licence comes from the home-state competent authority."
      },
      {
        "b": "ESMA coordinates.",
        "t": "Registers, standards and cross-border cooperation sit with ESMA."
      },
      {
        "b": "EBA takes significant stablecoins.",
        "t": "Significant EMT and ART supervision is centralised at EU level."
      }
    ],
    "blocks": [
      {
        "h": "National competent authorities",
        "p": [
          "Each member state designates the national competent authority that authorises and supervises CASPs established in its territory. That authority handles the application, inspections, complaints and enforcement, and is the first contact for a licensed firm."
        ],
        "table": {
          "head": [
            "Body",
            "Main role under MiCA"
          ],
          "rows": [
            [
              "National competent authority",
              "Authorise CASPs, inspect and enforce in its state"
            ],
            [
              "ESMA",
              "CASP register, standards, coordination and convergence"
            ],
            [
              "EBA",
              "Significant ART and EMT supervision and standards"
            ],
            [
              "EIOPA",
              "Insurance and pension sector input"
            ],
            [
              "ECB and central banks",
              "Monetary and payment-system advice on stablecoins"
            ],
            [
              "European Commission",
              "Legislative and equivalence decisions"
            ]
          ]
        }
      },
      {
        "h": "The EU bodies and their roles",
        "p": [
          "ESMA builds a register of authorised CASPs and publishes the list of significant tokens, coordinates supervisory convergence and works with the EBA and EIOPA on technical standards. The EBA is the main EU supervisor for significant asset-referenced and e-money token issuers, with the ECB or a national central bank consulted on monetary and payment-system issues."
        ]
      },
      {
        "h": "Who to call for a specific problem",
        "p": [
          "If a firm operates through a passport in another member state, the host authority supervises conduct in its market while the home authority remains responsible for the licence. A client can complain to the firm's supervisor in the home state or to the host state authority where the local rule was breached."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who supervises crypto firms under MiCA: ESMA, EBA or the national regulators?",
        "a": "Day-to-day supervision is carried out by the national competent authority of the member state where the CASP is authorised. ESMA coordinates the CASP regime and maintains public registers, the EBA takes the lead on asset-referenced and e-money tokens that become significant, and EIOPA is involved where insurance undertakings or pension funds use crypto. The ECB and national central banks are consulted on stablecoin matters."
      },
      {
        "q": "Which regulator should an EU crypto user complain to?",
        "a": "Start with the firm's home-state competent authority. If the firm is passported into your member state and the problem is about local conduct, the host authority can also take it up."
      },
      {
        "q": "Does ESMA issue MiCA licences?",
        "a": "No. Authorisation is granted by the national competent authority of the member state where the firm is established. ESMA maintains the register and coordinates the system."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?",
        "d": "Exchanges and stablecoin issuers screen on-chain funds for links to hacks, scams, sanctions or darknet markets, and a deposit that touches…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-authorisation-40-working-days",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How long does a MiCA CASP authorisation review take?",
    "shortQ": "A national competent authority has forty working days from receipt of a complete MiCA CASP application to assess it and decide. If the file is incomplete the authority asks for missing information and the assessment clock runs again once it is complete. The regulator can also consult other supervisors and must notify the applicant of its decision within a short period after the deadline.",
    "title": "MiCA CASP Authorisation: 40 Working Days | AutoCat",
    "desc": "A national competent authority has forty working days from receipt of a complete MiCA CASP application to assess it and decide.",
    "keywords": "crypto mica casp authorisation 40 working days, regulation mica, long mica casp",
    "lede": "Forty working days is roughly two months of regulator time, but the calendar starts only when the file is complete. Preparation before filing is where most of the delay is created.",
    "short": [
      {
        "b": "Forty working days.",
        "t": "The statutory review period runs from a complete application."
      },
      {
        "b": "Incomplete resets the clock.",
        "t": "Questions from the regulator restart the assessment once answered."
      },
      {
        "b": "Decision with reasons.",
        "t": "A refusal comes with reasons and can be challenged."
      }
    ],
    "blocks": [
      {
        "h": "When the clock starts",
        "p": [
          "Article 63 of MiCA gives the national competent authority around forty working days to assess a CASP application. The period begins when the regulator receives a complete file. If the application is missing documents, the authority notifies the applicant of the list and the assessment period applies from the date the missing items arrive."
        ],
        "table": {
          "head": [
            "Stage",
            "Indicative time"
          ],
          "rows": [
            [
              "Filing and completeness check",
              "Days to weeks; clock starts when complete"
            ],
            [
              "Assessment",
              "Around 40 working days"
            ],
            [
              "Consultation with other authorities",
              "Within the assessment period"
            ],
            [
              "Decision notification",
              "Immediately after the assessment"
            ],
            [
              "Passport notification",
              "After the authorisation is granted"
            ]
          ]
        }
      },
      {
        "h": "What can slow the review",
        "p": [
          "Cross-border applications and planned branches can be reviewed with the regulators of the host states. The authority may also request further information from the applicant or from other supervisors. In practice a complex file with a large ownership group, a new IT platform or heavy outsourcing takes longer than the legal minimum."
        ]
      },
      {
        "h": "What a firm can do while waiting",
        "p": [
          "The CASP must not provide the service before the authorisation is granted. Once granted, the authority notifies the decision to ESMA and the firm can prepare a passport notification. If the application is refused, the applicant receives the grounds and can use the review or court route under national law."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long does a MiCA CASP authorisation review take?",
        "a": "A national competent authority has forty working days from receipt of a complete MiCA CASP application to assess it and decide. If the file is incomplete the authority asks for missing information and the assessment clock runs again once it is complete. The regulator can also consult other supervisors and must notify the applicant of its decision within a short period after the deadline."
      },
      {
        "q": "Can a firm start operating while its MiCA application is pending?",
        "a": "Not on the basis of the pending application alone. Only firms covered by a valid transitional provision before July 2026 could continue during the application period."
      },
      {
        "q": "Does the 40 days include questions from the regulator?",
        "a": "The clock runs from a complete file. If the regulator asks for missing information, the assessment restarts from the date the complete file is provided."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-cease-service-client-assets",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What must a MiCA CASP do with client assets when it stops a service?",
    "shortQ": "When a MiCA CASP ceases to provide a service, it must return client crypto-assets or funds without undue delay, in the form the client agrees to, and give the client clear instructions for withdrawal or transfer to another authorised provider. It must keep records of the process, reconcile the balances and inform its regulator. The firm cannot use the wind-down as an excuse to keep assets or hold them hostage to a fee dispute.",
    "title": "MiCA: Returning Client Assets When a Service Ends | AutoCat",
    "desc": "When a MiCA CASP ceases to provide a service, it must return client crypto-assets or funds without undue delay, in the form the client agrees to, and give the client clear instructions for…",
    "keywords": "crypto mica casp cease service client assets, regulation mica, mica casp client",
    "lede": "Stopping a service is still a regulated step. The client owns the assets and MiCA requires a clean hand-back rather than a quiet lock on the account.",
    "short": [
      {
        "b": "Return without undue delay.",
        "t": "Client assets go back as soon as the process allows. Stopping a service is still a regulated step."
      },
      {
        "b": "Give a withdrawal route.",
        "t": "Clients must be told how to move assets to another provider."
      },
      {
        "b": "Reconcile and report.",
        "t": "Balances are matched to the ledger and the regulator is informed."
      }
    ],
    "blocks": [
      {
        "h": "What a clean wind-down requires",
        "p": [
          "MiCA's conduct rules require a CASP that ceases to provide a service to return client assets to the client or transfer them as instructed. The firm should give notice, explain the timetable and give clients a route to withdraw or move balances to another authorised provider before access is closed."
        ],
        "table": {
          "head": [
            "Step",
            "Expected action"
          ],
          "rows": [
            [
              "Notice",
              "Tell clients the service is ending and the key dates"
            ],
            [
              "Withdrawal",
              "Open the withdrawal or transfer process without new deposits"
            ],
            [
              "Reconciliation",
              "Match client ledger to wallet and bank balances"
            ],
            [
              "Transfer out",
              "Send assets to the client or another authorised CASP"
            ],
            [
              "Records",
              "Keep proof and report the closure to the regulator"
            ],
            [
              "Unclaimed assets",
              "Use the contractual and statutory escheat process"
            ]
          ]
        }
      },
      {
        "h": "Fees and unclaimed balances",
        "p": [
          "The CASP must reconcile each client's holdings with the on-chain or bank balance and deal with differences, including dust and unclaimed balances. A fee that the firm claims is owed can be deducted under the contract, but it cannot simply freeze the entire account or demand an excessive lump sum."
        ]
      },
      {
        "h": "Transfer to another provider",
        "p": [
          "If a client cannot be reached, the firm should follow the unclaimed-asset process in its terms and local law rather than keep the assets indefinitely. Where the firm is also winding down, the regulator will expect a documented plan for the return of assets and evidence that the client communication was clear."
        ]
      }
    ],
    "faq": [
      {
        "q": "What must a MiCA CASP do with client assets when it stops a service?",
        "a": "When a MiCA CASP ceases to provide a service, it must return client crypto-assets or funds without undue delay, in the form the client agrees to, and give the client clear instructions for withdrawal or transfer to another authorised provider. It must keep records of the process, reconcile the balances and inform its regulator. The firm cannot use the wind-down as an excuse to keep assets or hold them hostage to a fee dispute."
      },
      {
        "q": "Can a CASP stop withdrawals because a KYC review is pending?",
        "a": "The firm still applies its AML duties, but it cannot use a routine review to block all clients indefinitely. It should tell the client what is needed and finish the return as soon as the checks allow."
      },
      {
        "q": "Who pays the network fee when client assets are returned?",
        "a": "The contract and fee schedule should say. MiCA requires fair and transparent charges, so the firm cannot invent a new exit fee during the wind-down."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "How do I read an exchange's proof of reserves and Merkle tree report?",
        "d": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-staking-client-assets",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Can a MiCA CASP stake client crypto assets?",
    "shortQ": "MiCA does not list staking as a separate crypto-asset service, but a custody CASP can offer staking as part of the custody service only with clear terms, client consent, disclosure of the risks and a policy for rewards, slashing and lock-ups. The client's assets stay segregated, the firm cannot treat them as its own, and it must tell the client who operates the validator and how rewards are shared.",
    "title": "MiCA Staking of Client Crypto: Rules for CASPs | AutoCat",
    "desc": "MiCA does not list staking as a separate crypto-asset service, but a custody CASP can offer staking as part of the custody service only with clear terms, client consent, disclosure of the risks and…",
    "keywords": "crypto mica casp staking client assets, regulation mica, mica casp stake",
    "lede": "Staking sits between custody and an investment product. MiCA does not ban it, but the custody duties and the client's ownership of the staked coins continue.",
    "short": [
      {
        "b": "Consent and disclosure.",
        "t": "The client must agree to staking and understand the lock-up and slashing risk."
      },
      {
        "b": "Assets stay the client's.",
        "t": "Staked crypto must remain segregated and traceable."
      },
      {
        "b": "Reward split explained.",
        "t": "The firm must disclose its commission and how rewards are paid."
      }
    ],
    "blocks": [
      {
        "h": "How staking fits the MiCA service list",
        "p": [
          "Staking is not one of the ten crypto-asset services in MiCA, so a firm cannot rely on a standalone staking licence. Where staking is offered alongside custody, the custody rules apply: the staked assets remain the client's property, must be segregated from the firm's own stake and must be returned when the client exits, subject to the network's unbonding period."
        ],
        "table": {
          "head": [
            "Issue",
            "What a custody CASP should state"
          ],
          "rows": [
            [
              "Opt-in",
              "How the client turns staking on and off"
            ],
            [
              "Validator",
              "Who runs it and how it is chosen"
            ],
            [
              "Fee",
              "Commission taken from rewards"
            ],
            [
              "Lock-up",
              "Unbonding period and exit queue"
            ],
            [
              "Slashing",
              "Who bears a slashing loss"
            ],
            [
              "Rewards",
              "Accrual, payout timing and record"
            ],
            [
              "Voting",
              "Whether the firm votes and whose interest it follows"
            ]
          ]
        }
      },
      {
        "h": "Client consent and risk warnings",
        "p": [
          "The CASP should document which validator or staking-as-a-service provider is used, the commission taken and how slashing losses and missed rewards are treated. A client who cannot withdraw for an unbonding period needs to be warned before opting in, especially in a stressed market."
        ]
      },
      {
        "h": "Slashing, lock-ups and reward accounting",
        "p": [
          "Rewards are usually passed through to the client minus the disclosed fee. The firm cannot use staked client assets to vote in governance in its own interest without a clear policy, and it must keep the records needed to show each client's reward accrual and any deductions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a MiCA CASP stake client crypto assets?",
        "a": "MiCA does not list staking as a separate crypto-asset service, but a custody CASP can offer staking as part of the custody service only with clear terms, client consent, disclosure of the risks and a policy for rewards, slashing and lock-ups. The client's assets stay segregated, the firm cannot treat them as its own, and it must tell the client who operates the validator and how rewards are shared."
      },
      {
        "q": "Is staking a regulated MiCA service on its own?",
        "a": "No. MiCA does not list staking as a separate service, but providing it through custody brings the custody, client-asset and disclosure rules into play."
      },
      {
        "q": "Can a CASP keep the staking rewards?",
        "a": "Only the disclosed fee. The rewards belong to the client unless the client agreed to a different arrangement in advance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-lending-client-assets",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Can a MiCA CASP lend out client crypto assets?",
    "shortQ": "MiCA does not authorise crypto-asset lending as one of the ten CASP services and forbids a custody provider from using client crypto-assets for its own account. A CASP therefore cannot take client coins and lend them to a third party as part of the custody service without a separate legal basis, clear consent and compliance with the rules that apply to that lending activity. A yield promise does not convert it into a MiCA service.",
    "title": "MiCA Client Crypto Lending: What a CASP May Not Do | AutoCat",
    "desc": "MiCA does not authorise crypto-asset lending as one of the ten CASP services and forbids a custody provider from using client crypto-assets for its own account.",
    "keywords": "crypto mica casp lending client assets, regulation mica, mica casp lend",
    "lede": "Lending out customer coins is how several crypto lenders failed. MiCA pulls the custody service away from that model: client assets are kept for the client, not for the firm's book.",
    "short": [
      {
        "b": "No own-account use.",
        "t": "A custody CASP cannot use client crypto as its own. Lending out customer coins is how several crypto lenders failed."
      },
      {
        "b": "Lending is not a MiCA service.",
        "t": "The ten-service list does not include crypto lending."
      },
      {
        "b": "Separate basis needed.",
        "t": "Any lending product needs its own legal and regulatory review."
      }
    ],
    "blocks": [
      {
        "h": "Why custody and lending collide",
        "p": [
          "Article 75 of MiCA requires a CASP providing custody to hold client crypto separately and not to use it for its own account. Lending client coins to a borrower, even to a related entity, is a use for the firm's account and is not part of the custody service."
        ],
        "table": {
          "head": [
            "Arrangement",
            "MiCA view"
          ],
          "rows": [
            [
              "Custody only, coins held in client wallet",
              "Permitted CASP service"
            ],
            [
              "Custody plus lending the same coins to a borrower",
              "Not covered by custody; separate lending rules apply"
            ],
            [
              "Firm uses client coins in its own trading",
              "Prohibited"
            ],
            [
              "Staking with client consent and disclosure",
              "Possible within custody terms"
            ],
            [
              "A separate lending agreement with disclosed counterparty",
              "Outside MiCA's custody service; check other law"
            ]
          ]
        }
      },
      {
        "h": "What a lending product would require",
        "p": [
          "Crypto lending is not one of the ten services in MiCA's CASP list. A firm that wants to run a lending business would have to check whether the activity is a different regulated product under national law or securities rules, hold the necessary permissions and make a separate agreement with the client that identifies the counterparty risk."
        ]
      },
      {
        "h": "What clients should check",
        "p": [
          "A client should ask where the yield comes from and who bears the risk of the borrower defaulting. If the exchange says the coins stay in the client's custody account while also paying a lending yield, the two claims are in tension: either the assets are available to the client or they are lent out and at risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a MiCA CASP lend out client crypto assets?",
        "a": "MiCA does not authorise crypto-asset lending as one of the ten CASP services and forbids a custody provider from using client crypto-assets for its own account. A CASP therefore cannot take client coins and lend them to a third party as part of the custody service without a separate legal basis, clear consent and compliance with the rules that apply to that lending activity. A yield promise does not convert it into a MiCA service."
      },
      {
        "q": "Does MiCA regulate crypto lending at all?",
        "a": "MiCA does not list crypto lending as a CASP service. If the lending product is a security or a collective investment, other EU or national rules may apply, so the firm needs separate legal analysis."
      },
      {
        "q": "Can an exchange lend deposits and call the reward staking?",
        "a": "Not honestly. If the coins are lent to a borrower, the yield is borrower risk, not staking. The client should see the difference and the counterparty."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/crypto-cex-tax-form-w8ben-crs.html",
        "t": "Why is the exchange asking me to fill in a W-8BEN or CRS tax form?",
        "d": "Exchanges collect tax self-certifications by law: a W-8BEN (W-9 for US persons) tells a US-facing venue you are a foreign person and…"
      },
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      }
    ]
  },
  {
    "slug": "crypto-mica-art-reserve-segregation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How are asset-referenced token reserves held and segregated?",
    "shortQ": "An asset-referenced token issuer must hold a reserve of assets that covers the token's claims at all times, kept separately from the issuer's own assets and from the reserves of other tokens. The reserve must be held in custody with a MiCA CASP, a credit institution or another permitted custodian, and it must not be encumbered or sold to fund the issuer's operations. The issuer publishes the composition and an independent audit.",
    "title": "MiCA ART Reserves: Segregation and Custody | AutoCat",
    "desc": "An asset-referenced token issuer must hold a reserve of assets that covers the token's claims at all times, kept separately from the issuer's own assets and from the reserves of other tokens.",
    "keywords": "crypto mica art reserve segregation, regulation mica, asset referenced token",
    "lede": "ART reserves are the collateral behind the token. MiCA wants them ring-fenced, valued conservatively and visible to the market.",
    "short": [
      {
        "b": "Full coverage at all times.",
        "t": "Reserve value must match the token's claim on every reporting day."
      },
      {
        "b": "Ring-fenced.",
        "t": "Reserve assets sit outside the issuer's estate and cannot be pledged."
      },
      {
        "b": "Independent custody.",
        "t": "A permitted custodian holds the reserve and audits its composition."
      }
    ],
    "blocks": [
      {
        "h": "What the reserve must cover",
        "p": [
          "Article 36 of MiCA requires an ART issuer to maintain a reserve of assets that covers the claims of token holders at all times. The reserve may be made up of the referenced assets, highly liquid investments with low risk, deposits with credit institutions or other assets allowed by the rules for the specific token."
        ],
        "table": {
          "head": [
            "Reserve rule",
            "Requirement"
          ],
          "rows": [
            [
              "Coverage",
              "At least the value of tokens in issue"
            ],
            [
              "Segregation",
              "Separate from issuer assets and other tokens"
            ],
            [
              "Custodian",
              "Authorised CASP, credit institution or permitted firm"
            ],
            [
              "Encumbrance",
              "No pledge, loan or own-account use"
            ],
            [
              "Valuation",
              "Conservative and consistent methodology"
            ],
            [
              "Audit",
              "Independent audit and public composition report"
            ]
          ]
        }
      },
      {
        "h": "Custody and segregation",
        "p": [
          "The reserve must be kept separate from the issuer's own assets and from the reserve of any other token. It is held with an authorised custodian and cannot be used by the issuer for its own account or pledged to a lender. The issuer must have a custody policy and a recovery plan if the custodian fails."
        ]
      },
      {
        "h": "Valuation and disclosure",
        "p": [
          "The issuer values the reserve conservatively and publishes its composition regularly, backed by an independent audit. If the reserve falls below the coverage requirement, the issuer must restore it without delay and notify the regulator. Persistent shortfalls can lead to restrictions on the token."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are asset-referenced token reserves held and segregated?",
        "a": "An asset-referenced token issuer must hold a reserve of assets that covers the token's claims at all times, kept separately from the issuer's own assets and from the reserves of other tokens. The reserve must be held in custody with a MiCA CASP, a credit institution or another permitted custodian, and it must not be encumbered or sold to fund the issuer's operations. The issuer publishes the composition and an independent audit."
      },
      {
        "q": "Can an ART issuer invest the reserve in its own business?",
        "a": "No. The reserve is held for token holders and cannot be used by the issuer or pledged to a lender. The permitted assets are limited."
      },
      {
        "q": "What happens if the reserve value falls after a market move?",
        "a": "The issuer must restore full coverage and inform the regulator. A shortfall is a supervisory event even before any holder tries to redeem."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      }
    ]
  },
  {
    "slug": "crypto-mica-significant-art-eba-supervision",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How does EBA supervision work for a significant asset-referenced token?",
    "shortQ": "When an asset-referenced token is classified as significant, the European Banking Authority takes a lead role with the issuer's national regulator. The EBA can require higher own funds, tighter reserve and liquidity standards, an improved recovery plan and more frequent reporting. The issuer still deals with its home regulator day to day, but EBA can issue recommendations and directions and coordinate supervisory colleges.",
    "title": "MiCA Significant ART: EBA Supervision Explained | AutoCat",
    "desc": "When an asset-referenced token is classified as significant, the European Banking Authority takes a lead role with the issuer's national regulator.",
    "keywords": "crypto mica significant art eba supervision, regulation mica, supervision work significant",
    "lede": "Significance moves the centre of gravity from the national regulator to the EBA. For an issuer of a large multi-currency stablecoin, that means EU-level scrutiny of the reserve and the business model.",
    "short": [
      {
        "b": "EBA leads for significant ARTs.",
        "t": "The EU authority works with the national regulator. Significance moves the centre of gravity from the national regulator to the EBA."
      },
      {
        "b": "Higher standards.",
        "t": "Capital, liquidity and recovery requirements can be raised."
      },
      {
        "b": "More reporting.",
        "t": "The EBA can require more frequent data and stress tests."
      }
    ],
    "blocks": [
      {
        "h": "When ART becomes significant",
        "p": [
          "MiCA sets criteria for significance that look at the number of holders, the market value of the token, the volume of transactions and the reach across the EU. The Commission and the EBA adopt technical standards that turn those criteria into thresholds. When an ART crosses them, the EBA, ESMA, EIOPA and the ECB are involved in the assessment."
        ],
        "table": {
          "head": [
            "EBA power",
            "Effect on the issuer"
          ],
          "rows": [
            [
              "Higher own funds",
              "Additional capital buffer for the reserve risk"
            ],
            [
              "Liquidity requirements",
              "Shorter, stronger redemption stress scenarios"
            ],
            [
              "Reserve limits",
              "Restrictions on lower-quality reserve assets"
            ],
            [
              "Recovery plan",
              "EBA may require changes and testing"
            ],
            [
              "Reporting",
              "More frequent composition and transaction data"
            ],
            [
              "Supervisory college",
              "Coordination with multiple national authorities"
            ]
          ]
        }
      },
      {
        "h": "EBA's powers",
        "p": [
          "For a significant ART the EBA has a leading supervisory role alongside the national authority. It can require the issuer to hold higher own funds, strengthen its liquidity and reserve composition, improve its recovery plan and report more frequently. It can also coordinate a supervisory college of authorities from the member states where the token is used."
        ]
      },
      {
        "h": "The supervisory college",
        "p": [
          "The issuer should build its reporting and stress-testing to EBA standards before it crosses the threshold rather than after. A token that becomes significant without the capacity to meet the added requirements may be restricted from growing further until the firm complies."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does EBA supervision work for a significant asset-referenced token?",
        "a": "When an asset-referenced token is classified as significant, the European Banking Authority takes a lead role with the issuer's national regulator. The EBA can require higher own funds, tighter reserve and liquidity standards, an improved recovery plan and more frequent reporting. The issuer still deals with its home regulator day to day, but EBA can issue recommendations and directions and coordinate supervisory colleges."
      },
      {
        "q": "Does EBA supervise significant ARTs alone?",
        "a": "The EBA takes the lead on prudential matters with the national authority, and ESMA and the ECB are consulted. The home regulator remains the day-to-day contact for the issuer."
      },
      {
        "q": "What happens if an ART crosses the significance threshold?",
        "a": "The issuer must notify the regulator and enter the enhanced regime. The authorities confirm the classification and impose the stricter capital, liquidity and reporting requirements."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      },
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-business-continuity-plan",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "What business continuity plan does a MiCA CASP need?",
    "shortQ": "A MiCA CASP must have a business continuity policy and plan that covers system failures, cyber incidents, key-staff absence, provider outages and loss of access to wallets. The plan must identify critical functions, set recovery objectives, describe backups and alternates, and be tested regularly. It must also show how client assets stay safe and how the firm communicates with clients during an outage.",
    "title": "MiCA Business Continuity Plan Requirements | AutoCat",
    "desc": "A MiCA CASP must have a business continuity policy and plan that covers system failures, cyber incidents, key-staff absence, provider outages and loss of access to wallets.",
    "keywords": "crypto mica casp business continuity plan, regulation mica, business continuity plan",
    "lede": "A continuity plan is a map of how the firm survives its worst afternoon. MiCA expects it to be written, tested and tied to the client money and wallet controls.",
    "short": [
      {
        "b": "Name critical functions.",
        "t": "Trading, withdrawals, custody and client records are usual priorities."
      },
      {
        "b": "Recovery objectives.",
        "t": "How quickly and how completely each function must return."
      },
      {
        "b": "Tested, not shelved.",
        "t": "Regular exercises and updates after any real incident."
      }
    ],
    "blocks": [
      {
        "h": "What the plan must cover",
        "p": [
          "MiCA's organisational requirements require a CASP to have sound business continuity arrangements. The plan should identify the functions whose failure would harm clients or the market, set recovery time and recovery point objectives for each, and list the people, systems and alternate providers needed to restore them."
        ],
        "table": {
          "head": [
            "Failure scenario",
            "Continuity measure"
          ],
          "rows": [
            [
              "Cloud region outage",
              "Second region and tested failover"
            ],
            [
              "Lost signing key",
              "Backup key or multisig recovery"
            ],
            [
              "Core engineer absent",
              "Documented runbook and cross-trained staff"
            ],
            [
              "Payment rail failure",
              "Alternate bank or on-ramp channel"
            ],
            [
              "Cyber breach",
              "Incident response, isolation and client notice"
            ],
            [
              "Data corruption",
              "Point-in-time backups and restoration test"
            ]
          ]
        }
      },
      {
        "h": "Recovery objectives and backups",
        "p": [
          "For a custody or exchange service, the plan includes key backups, wallet recovery, alternate connectivity, a second data centre or cloud region and a manual procedure for withdrawals if the API is down. A single custodian or a single engineer with the keys is a continuity gap."
        ]
      },
      {
        "h": "Testing and communication",
        "p": [
          "The firm should test the plan at least annually and after major changes, and record what failed. During an incident the CASP should tell clients what is affected, when service will return and where their assets are. A regulator may ask for the incident report and the lessons learned."
        ]
      }
    ],
    "faq": [
      {
        "q": "What business continuity plan does a MiCA CASP need?",
        "a": "A MiCA CASP must have a business continuity policy and plan that covers system failures, cyber incidents, key-staff absence, provider outages and loss of access to wallets. The plan must identify critical functions, set recovery objectives, describe backups and alternates, and be tested regularly. It must also show how client assets stay safe and how the firm communicates with clients during an outage."
      },
      {
        "q": "How often must a MiCA CASP test its continuity plan?",
        "a": "MiCA does not fix a single calendar but requires the plan to be maintained and tested. Annual testing plus tests after major changes is the usual supervisory expectation."
      },
      {
        "q": "Does a continuity plan need to cover client communications?",
        "a": "Yes. The firm should have a way to tell clients what has happened, what is safe and when service will resume, without waiting for a press release."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      },
      {
        "h": "/qa/crypto-cex-available-vs-frozen-balance.html",
        "t": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
        "d": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-qualifying-holdings-assessment",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "How are qualifying shareholders assessed in a MiCA CASP authorisation?",
    "shortQ": "A MiCA CASP must identify everyone who directly or indirectly holds a qualifying stake, usually ten percent or more of the capital or voting rights, or who can exercise significant influence. The applicant provides their identity, ownership chain, source of funds, criminal record and financial standing. The national competent authority assesses whether they are suitable and can object to a change of control.",
    "title": "MiCA Qualifying Holdings and Fit-and-Proper Owners | AutoCat",
    "desc": "A MiCA CASP must identify everyone who directly or indirectly holds a qualifying stake, usually ten percent or more of the capital or voting rights, or who can exercise significant influence.",
    "keywords": "crypto mica casp qualifying holdings assessment, regulation mica, qualifying shareholders assessed",
    "lede": "The regulator wants to know who really stands behind the licence. Shell chains, opaque funds and undisclosed political exposure are what the ownership review is designed to expose.",
    "short": [
      {
        "b": "Ten percent is the trigger.",
        "t": "Direct and indirect holdings above the threshold must be disclosed."
      },
      {
        "b": "Source of funds matters.",
        "t": "The regulator asks where the acquisition money came from."
      },
      {
        "b": "Change of control needs approval.",
        "t": "A new qualifying holder cannot simply buy in later."
      }
    ],
    "blocks": [
      {
        "h": "Who counts as a qualifying holder",
        "p": [
          "MiCA applies the EU notion of a qualifying holding to CASP authorisations. A qualifying holding is generally ten percent or more of the capital or voting rights, or a stake that allows significant influence over management. The applicant must list all such holders, including the natural persons standing behind corporate entities."
        ],
        "table": {
          "head": [
            "Holding level",
            "What must be notified"
          ],
          "rows": [
            [
              "Below 10%",
              "Usually no qualifying-holding review"
            ],
            [
              "10% or more",
              "Identify holder and assess suitability"
            ],
            [
              "20% or 33%",
              "Thresholds for increased scrutiny"
            ],
            [
              "50% or controlling influence",
              "Full change of control review"
            ],
            [
              "Indirect chain",
              "Look through entities to natural persons"
            ],
            [
              "Acting in concert",
              "Grouped when parties coordinate"
            ]
          ]
        }
      },
      {
        "h": "What the applicant must submit",
        "p": [
          "The file for each holder covers identity and ownership structure, the source of the acquisition funds, financial standing, criminal record for financial crimes and any regulatory history. The competent authority may object if it doubts the holder's suitability or if the structure prevents supervision."
        ]
      },
      {
        "h": "Change of control after authorisation",
        "p": [
          "After authorisation, a person who wants to acquire a qualifying holding, increase one to cross a threshold or become a parent undertaking must notify the authority and wait for its assessment. Completing a change of control without approval can lead to measures including suspension of voting rights or withdrawal of the licence."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are qualifying shareholders assessed in a MiCA CASP authorisation?",
        "a": "A MiCA CASP must identify everyone who directly or indirectly holds a qualifying stake, usually ten percent or more of the capital or voting rights, or who can exercise significant influence. The applicant provides their identity, ownership chain, source of funds, criminal record and financial standing. The national competent authority assesses whether they are suitable and can object to a change of control."
      },
      {
        "q": "Does a small angel investor need approval?",
        "a": "A direct stake under ten percent without significant influence is generally below the qualifying-holding threshold. The CASP still applies its own due diligence and AML checks."
      },
      {
        "q": "Can a CASP be bought without the regulator's involvement?",
        "a": "No. A change of control of a MiCA CASP requires the acquirer to notify the competent authority and obtain its assessment before completing the deal."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      },
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      }
    ]
  },
  {
    "slug": "crypto-mica-casp-agents-tied-agents",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "Can a MiCA CASP use agents or tied agents to sell its services?",
    "shortQ": "MiCA does not create a MiFID-style tied-agent passport for crypto services. A CASP can use employees, outsourced functions and introducing arrangements, but a third party cannot itself provide regulated crypto-asset services in the CASP's name unless it is covered by the firm's authorisation and supervision. The CASP remains responsible for what the agent does and must disclose the arrangement to its regulator.",
    "title": "MiCA CASP Agents, Introducers and Tied Agents | AutoCat",
    "desc": "MiCA does not create a MiFID-style tied-agent passport for crypto services. A CASP can use employees, outsourced functions and introducing arrangements, but a third party cannot itself provide…",
    "keywords": "crypto mica casp agents tied agents, regulation mica, mica casp agents",
    "lede": "Crypto firms like to sell through affiliates and introducers. MiCA draws a line between marketing that supports a licensed firm and a partner that is really providing the service.",
    "short": [
      {
        "b": "Introducers can introduce.",
        "t": "A partner may market a licensed CASP within its rules. Crypto firms like to sell through affiliates and introducers."
      },
      {
        "b": "Agents cannot be unlicensed CASPs.",
        "t": "Providing regulated services needs authorisation."
      },
      {
        "b": "The CASP stays answerable.",
        "t": "Contracts, training and oversight remain the firm's job."
      }
    ],
    "blocks": [
      {
        "h": "Introducer versus agent",
        "p": [
          "MiCA defines crypto-asset services by activity. A person who arranges an order, receives client funds or provides advice in its own name is providing a regulated service, not merely introducing. Such a person needs its own CASP authorisation unless it is acting within the perimeter of an authorised firm under the arrangements the regulator permits."
        ],
        "table": {
          "head": [
            "Activity of partner",
            "Likely treatment"
          ],
          "rows": [
            [
              "Publishes an affiliate link to the licensed app",
              "Marketing, subject to promotion rules"
            ],
            [
              "Calls clients and recommends tokens for a fee",
              "Possibly advice; needs authorisation"
            ],
            [
              "Holds client funds before transferring to the CASP",
              "Payment or custody activity; check licence"
            ],
            [
              "Opens accounts and executes trades in its own name",
              "CASP activity; needs authorisation"
            ],
            [
              "Operates a white-label trading app",
              "The operator and the branded partner both face review"
            ]
          ]
        }
      },
      {
        "h": "What the CASP must control",
        "p": [
          "A CASP that uses affiliates, sales agents or white-label partners should have a written agreement that defines the role, the approved scripts and the limits of what the partner can do. The partner cannot hold client keys or promise returns the firm has not disclosed."
        ]
      },
      {
        "h": "Local rules and cross-border sales",
        "p": [
          "The regulator will look at the substance: who the client contracts with, who holds the money, who gives the advice and who controls the sales page. A network of offshore partners that each call themselves independent introducers while doing the work of a CASP is likely to be recharacterised."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a MiCA CASP use agents or tied agents to sell its services?",
        "a": "MiCA does not create a MiFID-style tied-agent passport for crypto services. A CASP can use employees, outsourced functions and introducing arrangements, but a third party cannot itself provide regulated crypto-asset services in the CASP's name unless it is covered by the firm's authorisation and supervision. The CASP remains responsible for what the agent does and must disclose the arrangement to its regulator."
      },
      {
        "q": "Can a CASP pay per-referral commissions?",
        "a": "Yes, if the referral arrangement is disclosed and does not turn the referrer into an unlicensed adviser. A commission that rewards selling a specific risky product raises conflict issues."
      },
      {
        "q": "Does a CASP need regulatory approval for each agent?",
        "a": "MiCA does not provide a harmonised tied-agent register for CASPs. The CASP should tell its regulator about material outsourcing or agent networks and keep effective control over them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      }
    ]
  },
  {
    "slug": "crypto-mica-mifid-financial-instrument-boundary",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · MiCA",
    "question": "When is a crypto-asset a MiCA token or a MiFID financial instrument?",
    "shortQ": "MiCA applies to crypto-assets that are not already financial instruments, deposits or other regulated products. If a token represents a share, a bond, a derivative, a fund unit or another transferable security, MiFID II and the wider EU financial law apply instead of MiCA. The same technology can be one or the other: the rights attached to the token decide.",
    "title": "MiCA vs MiFID: Token or Financial Instrument? | AutoCat",
    "desc": "MiCA applies to crypto-assets that are not already financial instruments, deposits or other regulated products.",
    "keywords": "crypto mica mifid financial instrument boundary, regulation mica, crypto asset mica",
    "lede": "The label 'crypto' does not decide which rulebook applies. A tokenised share is a share, and a tokenised fund unit is a fund unit.",
    "short": [
      {
        "b": "Rights decide the category.",
        "t": "Shares, debt, derivatives and fund units stay under financial law."
      },
      {
        "b": "MiCA fills the gap.",
        "t": "Tokens that are not financial instruments fall under MiCA."
      },
      {
        "b": "Hybrids need counsel.",
        "t": "A token with a yield or profit right needs careful classification."
      }
    ],
    "blocks": [
      {
        "h": "The exclusion in MiCA",
        "p": [
          "MiCA Article 2 excludes crypto-assets that qualify as financial instruments within the meaning of MiFID II, as well as deposits, structured deposits and securitisations. A token that gives the holder an ownership stake, a right to income, a debt claim or a derivative exposure is assessed under the financial-instrument rules first."
        ],
        "table": {
          "head": [
            "Token feature",
            "Likely rulebook"
          ],
          "rows": [
            [
              "Pure utility or payment token",
              "MiCA"
            ],
            [
              "Share of company profit or voting rights",
              "MiFID financial instrument"
            ],
            [
              "Tokenised bond or fund unit",
              "MiFID and fund/prospectus rules"
            ],
            [
              "Stablecoin tied to one currency",
              "MiCA EMT"
            ],
            [
              "Basket or commodity stablecoin",
              "MiCA ART"
            ],
            [
              "Derivative on a crypto price",
              "MiFID or another derivatives regime"
            ]
          ]
        }
      },
      {
        "h": "Where MiFID II takes over",
        "p": [
          "If the token is a financial instrument, the issuer and the trading venue are governed by MiFID II, the Prospectus Regulation, CSDR and other EU law. A CASP authorised only under MiCA cannot list or trade that token as a crypto-asset without the relevant financial authorisations."
        ]
      },
      {
        "h": "Hybrid and wrapped tokens",
        "p": [
          "Wrapping a security inside a crypto token does not change its substance. A stablecoin backed by a money-market fund is still an e-money or asset-referenced token, while a token that pays a share of a company's profits can be a security. Projects should obtain a written classification analysis before launch."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is a crypto-asset a MiCA token or a MiFID financial instrument?",
        "a": "MiCA applies to crypto-assets that are not already financial instruments, deposits or other regulated products. If a token represents a share, a bond, a derivative, a fund unit or another transferable security, MiFID II and the wider EU financial law apply instead of MiCA. The same technology can be one or the other: the rights attached to the token decide."
      },
      {
        "q": "Can a token be both a MiCA token and a financial instrument?",
        "a": "No. MiCA excludes financial instruments, so the classification picks one main rulebook. The same project may issue different tokens that fall on different sides."
      },
      {
        "q": "Who decides if my token is a financial instrument?",
        "a": "The issuer, with legal advice, and ultimately the courts and the national financial regulator. A written legal opinion and clear disclosure reduce the risk of a later reclassification."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      }
    ]
  },
  {
    "slug": "crypto-reg-travel-rule-what-data-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Travel Rule",
    "question": "What information must accompany a crypto transfer under the Travel Rule?",
    "shortQ": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the beneficiary's name and address or account, together with the transfer itself. The receiving provider must check that the information is present and make it available to the authorities on request. Missing or incomplete data should trigger a hold, a request for more information or a rejection of the transfer.",
    "title": "Travel Rule: Data Required on Crypto Transfers | AutoCat",
    "desc": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the beneficiary's name and address or account, together with the…",
    "keywords": "crypto reg travel rule what data exchange, regulation travel rule, information accompany crypto",
    "lede": "The Travel Rule makes a crypto transfer look more like a bank wire: the identity data travels with the money. An exchange that receives a deposit without the data cannot pretend it is anonymous.",
    "short": [
      {
        "b": "Name and wallet address.",
        "t": "The sender's identity travels with the transfer. The Travel Rule makes a crypto transfer look more like a bank wire: the identity data travels with the money."
      },
      {
        "b": "Beneficiary details too.",
        "t": "The receiving provider must know who the money is going to."
      },
      {
        "b": "Check before credit.",
        "t": "Receiving firms screen missing or mismatched data."
      }
    ],
    "blocks": [
      {
        "h": "The data fields",
        "p": [
          "The FATF Travel Rule, implemented in the EU through the Transfer of Funds Regulation and in national rules elsewhere, requires a virtual asset service provider to obtain and hold originator and beneficiary information when it sends a transfer. The data is transmitted to the receiving provider either directly or through an allowed messaging channel."
        ],
        "table": {
          "head": [
            "Field",
            "Originator",
            "Beneficiary"
          ],
          "rows": [
            [
              "Name",
              "Required",
              "Required"
            ],
            [
              "Account or wallet",
              "Address used for the transfer",
              "Destination address"
            ],
            [
              "Address",
              "Where required by local rule",
              "Where required"
            ],
            [
              "ID number or date of birth",
              "Where the jurisdiction mandates",
              "Usually not required"
            ],
            [
              "Transfer amount and asset",
              "Required",
              "Required"
            ]
          ]
        }
      },
      {
        "h": "How the rule applies to crypto",
        "p": [
          "The originator fields usually include the name, the wallet address or account identifier and, where required, a national ID number, address or date of birth. The beneficiary side includes the name and the wallet address. For transfers between unhosted wallets, the provider may need to obtain additional information about the ownership of the wallet."
        ]
      },
      {
        "h": "What happens when data is missing",
        "p": [
          "The receiving provider should verify that the required data is present before crediting the deposit. If it is missing, the firm can hold the transfer, ask the sending provider to resend the data or return the funds. A recurring pattern of missing data is an AML red flag and can lead to a restricted relationship."
        ]
      }
    ],
    "faq": [
      {
        "q": "What information must accompany a crypto transfer under the Travel Rule?",
        "a": "The Travel Rule requires the originating crypto provider to send the originator's name, the account or wallet address used, and the beneficiary's name and address or account, together with the transfer itself. The receiving provider must check that the information is present and make it available to the authorities on request. Missing or incomplete data should trigger a hold, a request for more information or a rejection of the transfer."
      },
      {
        "q": "Does the Travel Rule apply to every crypto transfer?",
        "a": "In the EU it applies to all transfers of crypto-assets handled by a regulated provider, without a minimum amount. Other countries set their own thresholds, so a local check is needed."
      },
      {
        "q": "What should I do if an exchange asks for the sender's information?",
        "a": "Provide the sending exchange name and the transaction details. A screenshot alone is usually not enough if the firm must verify the sender against a regulated provider."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      }
    ]
  },
  {
    "slug": "crypto-reg-eu-transfer-of-funds-regulation-scope",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · EU TFR",
    "question": "Which crypto transfers are covered by the EU Transfer of Funds Regulation?",
    "shortQ": "The EU Transfer of Funds Regulation (2023/1113) applies from 30 December 2024 to all transfers of crypto-assets carried out by or through a crypto-asset service provider, with no de minimis threshold. It requires originator and beneficiary data to accompany the transfer, includes rules for transfers involving self-hosted wallets and gives authorities access to the data. Pure wallet-to-wallet transfers without a regulated provider are outside the TFR itself.",
    "title": "EU Transfer of Funds Regulation: Crypto Scope | AutoCat",
    "desc": "The EU Transfer of Funds Regulation (2023/1113) applies from 30 December 2024 to all transfers of crypto-assets carried out by or through a crypto-asset service provider, with no de minimis threshold.",
    "keywords": "crypto reg eu transfer of funds regulation scope, regulation eu tfr, crypto transfers covered",
    "lede": "The EU replaced its old wire-transfer rule with one text that covers crypto as well. From the end of 2024, the data requirement follows the transfer through every CASP in the chain.",
    "short": [
      {
        "b": "All crypto transfers by a CASP.",
        "t": "No small-amount exemption applies to crypto. The EU replaced its old wire-transfer rule with one text that covers crypto as well."
      },
      {
        "b": "Data travels with the transfer.",
        "t": "Originator and beneficiary details must reach the next provider."
      },
      {
        "b": "Self-hosted wallets covered.",
        "t": "Extra checks apply above the statutory threshold."
      }
    ],
    "blocks": [
      {
        "h": "What the TFR covers",
        "p": [
          "Regulation (EU) 2023/1113 recasts the Transfer of Funds Regulation to include crypto-assets. It applies from 30 December 2024. A crypto-asset service provider that transfers crypto on behalf of a client must collect and transmit the originator and beneficiary information and keep it available for the authorities."
        ],
        "table": {
          "head": [
            "Transfer",
            "TFR duty"
          ],
          "rows": [
            [
              "CASP to CASP",
              "Full originator and beneficiary data"
            ],
            [
              "CASP to self-hosted wallet",
              "Client's data plus verification of wallet control above 1,000 EUR"
            ],
            [
              "Self-hosted wallet to CASP",
              "Data from the client and verification above threshold"
            ],
            [
              "Self-hosted to self-hosted with no CASP",
              "Not covered by the TFR"
            ],
            [
              "Transfer missing data",
              "Hold, request or reject"
            ]
          ]
        }
      },
      {
        "h": "The data and verification duties",
        "p": [
          "The receiving CASP must verify that the required information is present and complete before crediting the transfer. Where the transfer is above 1,000 euros and the beneficiary or originator is an unhosted address, the provider must take steps to verify that the client controls that address, using a signature, a small test transfer or another reliable method."
        ]
      },
      {
        "h": "Self-hosted wallets and thresholds",
        "p": [
          "Transfers to a self-hosted wallet can be refused if the provider cannot verify ownership. Personal data must be transmitted securely and retained only as long as needed. The TFR leaves purely peer-to-peer transfers with no provider involved outside its scope, although other AML rules may still apply."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which crypto transfers are covered by the EU Transfer of Funds Regulation?",
        "a": "The EU Transfer of Funds Regulation (2023/1113) applies from 30 December 2024 to all transfers of crypto-assets carried out by or through a crypto-asset service provider, with no de minimis threshold. It requires originator and beneficiary data to accompany the transfer, includes rules for transfers involving self-hosted wallets and gives authorities access to the data. Pure wallet-to-wallet transfers without a regulated provider are outside the TFR itself."
      },
      {
        "q": "Does the TFR apply to a transfer of 10 euros?",
        "a": "For crypto-assets there is no minimum threshold: the data requirement applies to all transfers handled by a CASP. The 1,000 euro figure is the threshold for additional verification of self-hosted wallets."
      },
      {
        "q": "Is a peer-to-peer transfer between two private wallets covered?",
        "a": "Not by the TFR itself, because no CASP is involved. A platform that handles the transfer or an exchange that receives the result still has its own AML and travel-rule duties."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-eip-3009-transfer-with-authorization.html",
        "t": "How does USDC's transferWithAuthorization (EIP-3009) move tokens without the sender paying gas?",
        "d": "EIP-3009 lets the token holder sign an off-chain authorization — from, to, value, validAfter, validBefore, a random nonce — under the…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      },
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      }
    ]
  },
  {
    "slug": "crypto-reg-self-hosted-wallet-transfer-verification",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · EU TFR",
    "question": "How do EU rules treat transfers to or from self-hosted wallets?",
    "shortQ": "Under the EU Transfer of Funds Regulation, a CASP that handles a transfer to or from a self-hosted wallet must obtain the client's information and, for transfers above 1,000 euros, take measures to verify that the client controls the external address. Acceptable evidence can include a signed message, a test transfer or another reliable authentication method. The provider can refuse a transfer if it cannot verify control.",
    "title": "Self-Hosted Wallet Transfers Under EU Rules | AutoCat",
    "desc": "Under the EU Transfer of Funds Regulation, a CASP that handles a transfer to or from a self-hosted wallet must obtain the client's information and, for transfers above 1,000 euros, take measures to…",
    "keywords": "crypto reg self hosted wallet transfer verification, regulation eu tfr, rules treat transfers",
    "lede": "Self-custody is legal and common. The rule does not ban sending to your own wallet; it makes the exchange check that the wallet is really yours before moving more than 1,000 euros.",
    "short": [
      {
        "b": "Client data first.",
        "t": "The CASP records who is sending to or receiving from the external wallet."
      },
      {
        "b": "Verify control above 1,000 EUR.",
        "t": "A signature or test transfer proves the address belongs to the client."
      },
      {
        "b": "Refusal is allowed.",
        "t": "The firm can say no when ownership cannot be shown."
      }
    ],
    "blocks": [
      {
        "h": "What the rule requires",
        "p": [
          "The Transfer of Funds Regulation requires a CASP dealing with an unhosted wallet to collect the client's data as originator or beneficiary and, above 1,000 euros, to verify that the client has control of the address. The rule applies both when the client sends from an exchange to a personal wallet and when the client moves funds from a personal wallet into an exchange."
        ],
        "table": {
          "head": [
            "Transfer",
            "Client proves control by"
          ],
          "rows": [
            [
              "Send from exchange to own wallet above 1,000 EUR",
              "Message signature or test transfer"
            ],
            [
              "Send from exchange to own wallet below 1,000 EUR",
              "Client data and risk checks"
            ],
            [
              "Receive from own wallet into exchange",
              "Signature or small test transfer"
            ],
            [
              "Receive from a third-party wallet",
              "Originator data; control is harder to prove"
            ],
            [
              "Large transfer to a new address",
              "Stronger verification and enhanced review"
            ]
          ]
        }
      },
      {
        "h": "How exchanges verify control",
        "p": [
          "Verification methods vary. Many exchanges ask the client to sign a message with the private key of the external address and paste the signature, or to send a small test amount from the wallet to the account. An on-chain signature is the cleanest proof because it links the wallet to the client's session. Screenshots are weak evidence and usually not accepted."
        ]
      },
      {
        "h": "When a transfer can be refused",
        "p": [
          "If the client cannot verify control or the address appears in a risk database, the exchange can hold or reject the transfer. The firm should tell the client how to provide acceptable proof. A block here is not a finding of crime, just an incomplete verification."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do EU rules treat transfers to or from self-hosted wallets?",
        "a": "Under the EU Transfer of Funds Regulation, a CASP that handles a transfer to or from a self-hosted wallet must obtain the client's information and, for transfers above 1,000 euros, take measures to verify that the client controls the external address. Acceptable evidence can include a signed message, a test transfer or another reliable authentication method. The provider can refuse a transfer if it cannot verify control."
      },
      {
        "q": "Does this mean I cannot withdraw to my own cold wallet?",
        "a": "You can withdraw to a self-hosted wallet. The exchange may ask you to prove you control the address, for example by signing a message or making a small test transfer."
      },
      {
        "q": "Is a screenshot of the wallet enough to verify control?",
        "a": "Usually not. A screenshot is easy to fake. A signed message or an on-chain test transaction from the wallet is stronger evidence."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "Should I use a separate email address for my crypto exchange accounts?",
        "d": "Yes: your email is the reset path for every exchange login, so using a dedicated address — or a per-service alias for each exchange —…"
      },
      {
        "h": "/qa/crypto-sec-public-wifi-exchange-login.html",
        "t": "Is it safe to log in to my crypto exchange on public Wi-Fi?",
        "d": "Modern HTTPS makes passive eavesdropping on public Wi-Fi much harder than old warnings suggest, but a rogue hotspot, fake login portal…"
      }
    ]
  },
  {
    "slug": "crypto-reg-fatf-recommendation-16-vasp",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · FATF",
    "question": "What does FATF Recommendation 16 require of crypto VASPs?",
    "shortQ": "FATF Recommendation 16, the Travel Rule, requires countries to require virtual asset service providers to obtain and transmit accurate originator and beneficiary information with each transfer and to keep the data for at least five years. Providers must check that the receiving institution can receive the data, screen for sanctions and refuse transfers that lack the required information. Countries may set a de minimis threshold for small transfers, but most major jurisdictions have removed it.",
    "title": "FATF Recommendation 16 for Virtual Asset Providers | AutoCat",
    "desc": "FATF Recommendation 16, the Travel Rule, requires countries to require virtual asset service providers to obtain and transmit accurate originator and beneficiary information with each transfer and…",
    "keywords": "crypto reg fatf recommendation 16 vasp, regulation fatf, fatf recommendation require",
    "lede": "Recommendation 16 is a bank-wire rule that the FATF extended to crypto. Every regulated VASP is expected to run it, including for transfers to wallets at a different provider.",
    "short": [
      {
        "b": "Accurate data on every transfer.",
        "t": "Name, address and account of both parties travel with the funds."
      },
      {
        "b": "Screen and check.",
        "t": "Providers look for missing data and sanctions hits."
      },
      {
        "b": "Five-year record.",
        "t": "The data must be kept and made available to authorities."
      }
    ],
    "blocks": [
      {
        "h": "What Recommendation 16 says",
        "p": [
          "FATF Recommendation 16 requires countries to ensure that wire-transfer providers include required originator and beneficiary information on transfers and keep it with the transfer. In 2019 the FATF applied the same rule to virtual asset service providers (VASPs) under its interpretive note to Recommendation 15."
        ],
        "table": {
          "head": [
            "Recommendation 16 point",
            "VASP obligation"
          ],
          "rows": [
            [
              "Originator data",
              "Name, account and address"
            ],
            [
              "Beneficiary data",
              "Name and account or wallet"
            ],
            [
              "Transmission",
              "Send with the transfer or through a messaging channel"
            ],
            [
              "Record keeping",
              "At least five years"
            ],
            [
              "Screening",
              "Sanctions and suspicious activity checks"
            ],
            [
              "Incomplete data",
              "Refuse, hold or request more information"
            ]
          ]
        }
      },
      {
        "h": "How the FATF interprets it for crypto",
        "p": [
          "A VASP must collect the data from its customer, send it to the next VASP or financial institution, and check that the counterparty can receive it. It must screen both parties against sanctions lists and monitor for suspicious activity. Records must be kept for at least five years."
        ]
      },
      {
        "h": "National variations and thresholds",
        "p": [
          "The FATF allows a threshold for small transfers, but it urges countries to adopt the lowest practical level. The EU has no de minimis for crypto. A VASP in a jurisdiction with a threshold should still be able to handle full data when sending to a place that requires it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does FATF Recommendation 16 require of crypto VASPs?",
        "a": "FATF Recommendation 16, the Travel Rule, requires countries to require virtual asset service providers to obtain and transmit accurate originator and beneficiary information with each transfer and to keep the data for at least five years. Providers must check that the receiving institution can receive the data, screen for sanctions and refuse transfers that lack the required information. Countries may set a de minimis threshold for small transfers, but most major jurisdictions have removed it."
      },
      {
        "q": "Does Recommendation 16 apply to a DEX?",
        "a": "The FATF standard applies to virtual asset service providers as defined by national law. A decentralised exchange with no operator may fall outside, but the front-end operator, liquidity provider or interface can be caught by national rules."
      },
      {
        "q": "What if the receiving provider cannot accept travel-rule data?",
        "a": "The sending VASP should not proceed with the transfer if the receiving institution cannot receive the required data, unless it has a documented alternative and is satisfied the risk is acceptable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-stable-algorithmic-ust-collapse.html",
        "t": "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
        "d": "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When…"
      },
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?",
        "d": "Exchanges and stablecoin issuers screen on-chain funds for links to hacks, scams, sanctions or darknet markets, and a deposit that touches…"
      }
    ]
  },
  {
    "slug": "crypto-reg-fatf-recommendation-15-licensing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · FATF",
    "question": "What does FATF Recommendation 15 require countries to license for crypto?",
    "shortQ": "FATF Recommendation 15 requires countries to identify virtual asset service providers and require them to be licensed or registered where they are created, and to identify and assess money-laundering and terrorist-financing risks from virtual assets. It lists the covered activities: exchange between virtual assets and fiat, exchange between virtual assets, transfer, safekeeping, and participation in and provision of financial services related to an issuer's offer or sale.",
    "title": "FATF Recommendation 15: Licensing VASPs | AutoCat",
    "desc": "FATF Recommendation 15 requires countries to identify virtual asset service providers and require them to be licensed or registered where they are created, and to identify and assess…",
    "keywords": "crypto reg fatf recommendation 15 licensing, regulation fatf, fatf recommendation require",
    "lede": "Recommendation 15 is the anchor of the global crypto AML regime. It tells every member country to put VASPs on a register and supervise them for money-laundering risk.",
    "short": [
      {
        "b": "Licence or registration.",
        "t": "Countries must require VASPs to be authorised, not just monitored."
      },
      {
        "b": "Covered activities are defined.",
        "t": "Exchange, transfer, custody and issuer services sit in scope."
      },
      {
        "b": "Risk-based supervision.",
        "t": "Countries must assess the risk and supervise VASPs accordingly."
      }
    ],
    "blocks": [
      {
        "h": "The covered VASP activities",
        "p": [
          "FATF Recommendation 15 was updated in 2019 to cover virtual assets. It says countries should require virtual asset service providers to be licensed or registered and to be supervised for AML and counter-terrorist-financing compliance. The interpretative note lists the activities: exchanging virtual assets for fiat or other virtual assets, transferring virtual assets, safekeeping or administering them, and participating in or providing financial services related to an issuer's offer or sale."
        ],
        "table": {
          "head": [
            "VASP activity",
            "FATF definition"
          ],
          "rows": [
            [
              "Exchange virtual asset to fiat",
              "Covered"
            ],
            [
              "Exchange one virtual asset for another",
              "Covered"
            ],
            [
              "Transfer virtual assets for a client",
              "Covered, triggers Travel Rule"
            ],
            [
              "Safekeeping or administering virtual assets",
              "Covered custody"
            ],
            [
              "Issuer services or participation in an offer",
              "Covered where financial services are provided"
            ],
            [
              "Only publishing price data",
              "Not a VASP activity"
            ]
          ]
        }
      },
      {
        "h": "What countries must do",
        "p": [
          "Each country has to do a national risk assessment, decide whether it bans or permits certain activities and put VASPs under the competent authority. It also applies the Travel Rule, record-keeping and suspicious-transaction reporting rules to VASPs. The FATF reviews member countries through mutual evaluations."
        ]
      },
      {
        "h": "Why your jurisdiction's rule follows FATF",
        "p": [
          "The national licence requirements and scope flow directly from the FATF definition, which is why most countries list exchange, transfer and custody services. A project offering these services without a local registration is operating outside the global AML standard."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does FATF Recommendation 15 require countries to license for crypto?",
        "a": "FATF Recommendation 15 requires countries to identify virtual asset service providers and require them to be licensed or registered where they are created, and to identify and assess money-laundering and terrorist-financing risks from virtual assets. It lists the covered activities: exchange between virtual assets and fiat, exchange between virtual assets, transfer, safekeeping, and participation in and provision of financial services related to an issuer's offer or sale."
      },
      {
        "q": "Are NFT marketplaces automatically VASPs under Recommendation 15?",
        "a": "Only if they conduct one of the listed activities. A marketplace that merely lists unique NFTs may fall outside the definition, but it should check national law and AML duties."
      },
      {
        "q": "What is the difference between a registration and a licence?",
        "a": "FATF accepts either, depending on the country. A registration may be a lighter filing; a licence involves a fuller authorisation and supervision. Both put the firm under AML supervision."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "When must US taxpayers file FBAR for an overseas crypto exchange?",
        "d": "US persons must file FinCEN Form 114 (FBAR) if the aggregate value of their foreign financial accounts exceeds $10,000 at any time during…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such…"
      },
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      }
    ]
  },
  {
    "slug": "crypto-reg-ofac-sanctioned-address-screening",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Sanctions",
    "question": "How should a crypto business screen for OFAC sanctions?",
    "shortQ": "A crypto business should screen clients and wallet addresses against the OFAC Specially Designated Nationals list and its crypto-address designations before onboarding and on each transaction. The screening should cover the customer's identity, beneficial owners, counterparties and the blockchain addresses involved, and match results should be escalated to a compliance officer. US persons must block the assets of a designated person and report the block to OFAC.",
    "title": "OFAC Crypto Sanctions Screening for Exchanges | AutoCat",
    "desc": "A crypto business should screen clients and wallet addresses against the OFAC Specially Designated Nationals list and its crypto-address designations before onboarding and on each transaction.",
    "keywords": "crypto reg ofac sanctioned address screening, regulation sanctions, crypto business screen",
    "lede": "A wallet address is a sanctions risk like a bank account number. Screening is a control that looks at who is behind the transfer before the service is provided.",
    "short": [
      {
        "b": "Screen people and addresses.",
        "t": "KYC covers the client; blockchain screening covers the wallet."
      },
      {
        "b": "Block, don't just note.",
        "t": "A confirmed match means freezing the asset and reporting it."
      },
      {
        "b": "Document the decision.",
        "t": "False positives need a recorded reason for release."
      }
    ],
    "blocks": [
      {
        "h": "What OFAC asks of crypto firms",
        "p": [
          "The US Treasury's Office of Foreign Assets Control (OFAC) administers sanctions that apply to US persons and to property in the US. For a crypto business, the practical duty is not to provide services to a designated person and to block and report property in which a designated person has an interest. OFAC publishes designated crypto addresses with the SDN list."
        ],
        "table": {
          "head": [
            "Check",
            "When"
          ],
          "rows": [
            [
              "Customer identity and beneficial owner",
              "Onboarding and periodic review"
            ],
            [
              "Wallet address against SDN",
              "Deposit, withdrawal and transaction monitoring"
            ],
            [
              "Counterparty exchange or wallet",
              "At transfer and on counterparty risk"
            ],
            [
              "Chain exposure to mixers",
              "Before accepting large deposits"
            ],
            [
              "Hit review",
              "Same day, by compliance officer"
            ],
            [
              "Blocked asset report",
              "Promptly to OFAC with details"
            ]
          ]
        }
      },
      {
        "h": "How address screening works",
        "p": [
          "Screening happens at onboarding, at each deposit or withdrawal, and on the counterparties to a transfer. The software matches the address and the client identity against the SDN and other lists and scores the risk. A wallet that is one hop from a mixer or a designated address needs review before the funds are accepted."
        ]
      },
      {
        "h": "Sanctions hit escalation",
        "p": [
          "A confirmed hit should be frozen and escalated to the compliance officer, who decides whether to block and report. The firm must not tip off the customer. False positives should be documented and released with a reason, and the screening rules should be tuned to reduce repeat false hits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should a crypto business screen for OFAC sanctions?",
        "a": "A crypto business should screen clients and wallet addresses against the OFAC Specially Designated Nationals list and its crypto-address designations before onboarding and on each transaction. The screening should cover the customer's identity, beneficial owners, counterparties and the blockchain addresses involved, and match results should be escalated to a compliance officer. US persons must block the assets of a designated person and report the block to OFAC."
      },
      {
        "q": "Does OFAC screening apply to a non-US crypto company?",
        "a": "OFAC reaches US persons and US-connected transactions. Non-US firms with US clients, US dollar settlement or US-listed partners should screen as a matter of practical risk and often because their banking or exchange partners require it."
      },
      {
        "q": "What should I do if a deposit matches the SDN list?",
        "a": "Freeze the funds, do not tip off the customer, refer to the compliance officer and make the required report. Unfreezing without a clearance is itself a sanctions risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      }
    ]
  },
  {
    "slug": "crypto-reg-tornado-cash-sanctions-status",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Sanctions",
    "question": "What is the current US sanctions status of Tornado Cash?",
    "shortQ": "OFAC added Tornado Cash to its SDN list in August 2022, then removed it in March 2025 after a federal court found that certain immutable smart contracts could not be designated as property. The removal does not make the mixer risk-free: US persons and regulated firms still screen mixer exposure, FinCEN has flagged the service for money-laundering risk, and criminal cases have been brought against its developers. Check OFAC's current SDN list before relying on any old status.",
    "title": "Tornado Cash Sanctions Status and Compliance | AutoCat",
    "desc": "OFAC added Tornado Cash to its SDN list in August 2022, then removed it in March 2025 after a federal court found that certain immutable smart contracts could not be designated as property.",
    "keywords": "crypto reg tornado cash sanctions status, regulation sanctions, current sanctions status",
    "lede": "Tornado Cash shows how fast sanctions status can move. A compliance policy has to read the current list, not a screenshot from 2022 or 2025.",
    "short": [
      {
        "b": "Removed from the SDN list.",
        "t": "OFAC delisted Tornado Cash in March 2025 after a court ruling."
      },
      {
        "b": "Risk remains.",
        "t": "Regulated exchanges still flag and often refuse mixer-linked funds."
      },
      {
        "b": "Check the current list.",
        "t": "Designations change; old posts are not legal advice."
      }
    ],
    "blocks": [
      {
        "h": "Aug 2022 to Mar 2025",
        "p": [
          "In August 2022 OFAC designated Tornado Cash as a sanctioned entity because it was used to launder funds. In 2024 a US federal court held that OFAC had exceeded its authority over immutable smart contracts that were not owned by any person. In March 2025 OFAC removed Tornado Cash from the SDN list and removed related address listings."
        ],
        "table": {
          "head": [
            "Date",
            "Development"
          ],
          "rows": [
            [
              "August 2022",
              "OFAC adds Tornado Cash addresses to the SDN list"
            ],
            [
              "November 2024",
              "Federal court rules certain immutable contracts are not property subject to OFAC"
            ],
            [
              "March 2025",
              "OFAC removes Tornado Cash from the SDN list"
            ],
            [
              "Ongoing",
              "FinCEN alert and criminal cases against developers continue"
            ],
            [
              "Now",
              "Check the live SDN list and screen mixer exposure"
            ]
          ]
        }
      },
      {
        "h": "What delisting did and did not change",
        "p": [
          "The court ruling was about the status of immutable smart contracts, not a declaration that using a mixer is safe or lawful for criminal purposes. OFAC can still designate a specific address, a person or an altered contract. FinCEN has separately identified Tornado Cash as a primary money-laundering concern, and the US Department of Justice has charged developers."
        ]
      },
      {
        "h": "What a regulated firm should do",
        "p": [
          "A regulated exchange should keep screening for mixer exposure and set risk thresholds for deposits that came from Tornado Cash or similar services even after delisting. Refusing or holding such deposits may still be justified by the exchange's risk policy and other AML rules, even where OFAC's SDN entry is gone."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the current US sanctions status of Tornado Cash?",
        "a": "OFAC added Tornado Cash to its SDN list in August 2022, then removed it in March 2025 after a federal court found that certain immutable smart contracts could not be designated as property. The removal does not make the mixer risk-free: US persons and regulated firms still screen mixer exposure, FinCEN has flagged the service for money-laundering risk, and criminal cases have been brought against its developers. Check OFAC's current SDN list before relying on any old status."
      },
      {
        "q": "Can I use Tornado Cash without violating US sanctions?",
        "a": "Delisting removed the SDN prohibition, but using it to conceal criminal proceeds or evade sanctions can still be a crime. A regulated exchange may also refuse or restrict mixer-linked funds under its own AML policy."
      },
      {
        "q": "Should an exchange still flag Tornado Cash deposits?",
        "a": "Most exchanges keep mixer exposure in their risk rules. A deposit with a direct or close link to a mixer can trigger a source-of-funds request or rejection."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
        "d": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and…"
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      }
    ]
  },
  {
    "slug": "crypto-reg-korea-vasp-fiu-registration",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "How does a Korean crypto exchange register with the FIU?",
    "shortQ": "A virtual asset service provider in Korea must report to the Korea Financial Intelligence Unit through the FSS system before it starts operating. The report includes the business plan, the AML and customer-verification system, the representative and managers, the real-name bank account requirement for KRW exchanges, ISMS certification and the safety measures for user assets. Unregistered operation is a criminal offence and the exchange can be shut down.",
    "title": "Korea VASP FIU Registration Requirements | AutoCat",
    "desc": "A virtual asset service provider in Korea must report to the Korea Financial Intelligence Unit through the FSS system before it starts operating.",
    "keywords": "crypto reg korea vasp fiu registration, regulation korea, korean crypto exchange",
    "lede": "Korea controls crypto through the FIU registration gate. It is a full pre-launch filing, not an after-the-fact notification.",
    "short": [
      {
        "b": "File before operating.",
        "t": "No exchange may trade before the FIU report is accepted. Korea controls crypto through the FIU registration gate."
      },
      {
        "b": "ISMS and AML system.",
        "t": "Security certification and a working AML programme are mandatory."
      },
      {
        "b": "Real-name bank account.",
        "t": "A KRW exchange needs a bank partnership with real-name verification."
      }
    ],
    "blocks": [
      {
        "h": "Who must report",
        "p": [
          "Under the Act on Reporting and Use of Certain Financial Transaction Information (the Specific Financial Information Act), any business that exchanges or transfers virtual assets or keeps them for clients must file a VASP report with the Korea Financial Intelligence Unit (KoFIU), administered by the Financial Services Commission through the FSS."
        ],
        "table": {
          "head": [
            "Requirement",
            "Details"
          ],
          "rows": [
            [
              "VASP report",
              "To KoFIU through the FSS online portal"
            ],
            [
              "Real-name account",
              "Bank contract to verify each customer"
            ],
            [
              "ISMS certification",
              "Korea Internet and Security Agency certification"
            ],
            [
              "AML system",
              "KYC, monitoring and STR reporting"
            ],
            [
              "Managers and owners",
              "Fit and proper assessment"
            ],
            [
              "User asset protection",
              "Segregation, cold storage and insurance/reserve"
            ]
          ]
        }
      },
      {
        "h": "Documents and prerequisites",
        "p": [
          "A KRW-trading exchange also needs a contract with a domestic bank that verifies customer identity through real-name accounts and monitors the flows. The filing includes proof of ISMS certification, the AML and CFT procedures, a description of the system, the names and fit-and-proper evidence for managers and shareholders and a business continuity and asset-protection plan."
        ]
      },
      {
        "h": "What happens after registration",
        "p": [
          "After registration the FIU inspects the exchange, and the exchange must report changes, renew ISMS and submit suspicious-transaction reports. A registered exchange is publicly listed. Unregistered trading is subject to criminal penalties, so a global exchange that wants Korean service must register or restrict Korean users."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Korean crypto exchange register with the FIU?",
        "a": "A virtual asset service provider in Korea must report to the Korea Financial Intelligence Unit through the FSS system before it starts operating. The report includes the business plan, the AML and customer-verification system, the representative and managers, the real-name bank account requirement for KRW exchanges, ISMS certification and the safety measures for user assets. Unregistered operation is a criminal offence and the exchange can be shut down."
      },
      {
        "q": "Can a foreign crypto exchange serve Korean users without FIU registration?",
        "a": "No. Providing virtual asset exchange or transfer services to Korean users without the report is an offence, and Korean authorities can block the service and pursue the operator."
      },
      {
        "q": "Does every NFT or wallet service need FIU registration?",
        "a": "Registration applies to virtual asset exchange, transfer and custody businesses as defined by the Act. A simple self-custody wallet or NFT display service should check the definition, but activities that move assets for users usually fall in scope."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      }
    ]
  },
  {
    "slug": "crypto-reg-korea-user-protection-act-2024",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "What does Korea's Virtual Asset User Protection Act require?",
    "shortQ": "Korea's Virtual Asset User Protection Act, in force since 19 July 2024, requires virtual asset service providers to keep at least 80 percent of user virtual assets in cold wallets, hold user funds separated at banks, maintain an insurance or reserve fund, and disclose conflicts of interest. It bans unfair trading such as wash trading and price manipulation and gives regulators power to inspect, freeze and fine.",
    "title": "Korea Virtual Asset User Protection Act Duties | AutoCat",
    "desc": "Korea's Virtual Asset User Protection Act, in force since 19 July 2024, requires virtual asset service providers to keep at least 80 percent of user virtual assets in cold wallets, hold user funds…",
    "keywords": "crypto reg korea user protection act 2024, regulation korea, korea virtual asset",
    "lede": "Korea's User Protection Act is the country's first full conduct rulebook for virtual asset exchanges. It covers custody, customer money, market conduct and disclosure in one statute.",
    "short": [
      {
        "b": "80 percent in cold storage.",
        "t": "Most user coins must sit offline, and hot-wallet holdings are capped."
      },
      {
        "b": "Customer money kept separate.",
        "t": "Fiat deposits are held at a bank and not in the exchange's account."
      },
      {
        "b": "Unfair trading banned.",
        "t": "Wash trading, spoofing and price manipulation are punishable."
      }
    ],
    "blocks": [
      {
        "h": "Asset custody rules",
        "p": [
          "The Act protects virtual asset users by imposing duties on VASPs. Providers must hold at least 80 percent of the value of user virtual assets in cold wallets and keep the remainder in a way that protects users, with the hot-wallet share reported to the regulator. They must maintain records that match each user's assets to the exchange's holdings."
        ],
        "table": {
          "head": [
            "Duty",
            "Requirement"
          ],
          "rows": [
            [
              "Cold wallet",
              "At least 80% of user virtual assets"
            ],
            [
              "Bank separation",
              "Fiat deposits held at a bank, not the exchange"
            ],
            [
              "Insurance or reserve",
              "Cover for hack and operational losses"
            ],
            [
              "Conflicts disclosure",
              "Market-making, issuer and affiliate relationships"
            ],
            [
              "Unfair trading ban",
              "Wash trading, spoofing and price manipulation"
            ],
            [
              "Regulator powers",
              "Inspection, corrective orders, fines and referrals"
            ]
          ]
        }
      },
      {
        "h": "Customer money and insurance",
        "p": [
          "User funds deposited in cash must be entrusted to a bank separately from the exchange's own money. The exchange must hold insurance or a reserve fund to cover hacks and other losses, and it must disclose conflicts of interest, including when the exchange or its affiliate is a market maker or issuer of a listed token."
        ]
      },
      {
        "h": "Market conduct and enforcement",
        "p": [
          "The Act prohibits unfair trading practices such as wash sales, collusion, spoofing and market manipulation, and gives the FSC the power to order corrections, suspend trading, investigate and impose fines. Severe cases can lead to criminal punishment and disgorgement of gains."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Korea's Virtual Asset User Protection Act require?",
        "a": "Korea's Virtual Asset User Protection Act, in force since 19 July 2024, requires virtual asset service providers to keep at least 80 percent of user virtual assets in cold wallets, hold user funds separated at banks, maintain an insurance or reserve fund, and disclose conflicts of interest. It bans unfair trading such as wash trading and price manipulation and gives regulators power to inspect, freeze and fine."
      },
      {
        "q": "Does the User Protection Act cover foreign exchanges?",
        "a": "It applies to VASPs operating in Korea, which requires registration with the FIU. A global exchange serving Korean users without registration still risks enforcement and blocking."
      },
      {
        "q": "What is the penalty for wash trading under the Act?",
        "a": "The regulator can order sanctions, impose fines and refer serious cases for criminal prosecution, including disgorgement of the gains. The exact penalty depends on national law and the scale of the conduct."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "Is SMS 2FA safe for a crypto exchange account?",
        "d": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays…"
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      }
    ]
  },
  {
    "slug": "crypto-reg-korea-real-name-account-rule",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "Why must Korean exchange customers use a real-name bank account?",
    "shortQ": "Korean law requires a virtual asset exchange to verify each customer through a real-name bank account at a domestic bank before the customer can deposit or withdraw Korean won. The account is linked one-to-one to the customer's identity at the exchange, which prevents anonymous cash flows and makes the exchange subject to anti-money-laundering supervision. Without the bank agreement an exchange cannot offer KRW trading.",
    "title": "Korea Real-Name Bank Account Rule for Exchanges | AutoCat",
    "desc": "Korean law requires a virtual asset exchange to verify each customer through a real-name bank account at a domestic bank before the customer can deposit or withdraw Korean won.",
    "keywords": "crypto reg korea real name account rule, regulation korea, korean exchange customers",
    "lede": "Korea's real-name rule is the gate between won and crypto. It turns the bank into an identity check for every won deposit and withdrawal.",
    "short": [
      {
        "b": "One person, one bank account.",
        "t": "The bank checks the customer's name against the exchange account."
      },
      {
        "b": "No anonymous KRW rails.",
        "t": "An exchange without a bank partner cannot offer won trading."
      },
      {
        "b": "AML reporting follows.",
        "t": "Suspicious deposits can be blocked or reported."
      }
    ],
    "blocks": [
      {
        "h": "How the real-name mechanism works",
        "p": [
          "Under the Specific Financial Information Act, a Korean exchange that offers Korean won trading must have an agreement with a domestic bank for real-name accounts. The customer opens an account in their own name at the partner bank and links it to the same identity verified at the exchange. Deposits and withdrawals between that bank account and the exchange's wallet are matched to that customer."
        ],
        "table": {
          "head": [
            "Step",
            "What is checked"
          ],
          "rows": [
            [
              "Exchange KYC",
              "Name, ID and identity verification"
            ],
            [
              "Bank account opening",
              "Bank verifies the same name"
            ],
            [
              "Account link",
              "Exchange matches the bank account to the user"
            ],
            [
              "Deposit",
              "Only same-name transfer accepted"
            ],
            [
              "Withdrawal",
              "Sent to the registered named account"
            ],
            [
              "Flagged activity",
              "Bank and exchange review and report"
            ]
          ]
        }
      },
      {
        "h": "Why the rule exists",
        "p": [
          "The system grew out of the 2018 AML concerns about unknown customers buying crypto with cash. By linking each won transfer to a verified name, the bank and the exchange can report suspicious transactions, apply deposit limits and stop an account that is being used for a scam."
        ]
      },
      {
        "h": "What customers experience",
        "p": [
          "For a customer, the practical steps are to verify identity at the exchange and open or register the matching bank account. A transfer from an account in another person's name is refused or returned. Foreign residents may face a separate process or be limited to certain exchanges."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why must Korean exchange customers use a real-name bank account?",
        "a": "Korean law requires a virtual asset exchange to verify each customer through a real-name bank account at a domestic bank before the customer can deposit or withdraw Korean won. The account is linked one-to-one to the customer's identity at the exchange, which prevents anonymous cash flows and makes the exchange subject to anti-money-laundering supervision. Without the bank agreement an exchange cannot offer KRW trading."
      },
      {
        "q": "Can I send Korean won to an exchange from my parent's or friend's bank account?",
        "a": "No. The rule requires the bank account holder's name to match the exchange customer. A payment from another person is usually returned or frozen."
      },
      {
        "q": "Is a real-name account required for global USDT trading on a Korean exchange?",
        "a": "KRW deposit and withdrawal require the linked real-name account. A foreign-currency or crypto-only service may have different requirements, so check the exchange's policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-reg-korea-daxa-coin-review",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "What is DAXA's role in Korean crypto exchange listings?",
    "shortQ": "DAXA is the Digital Asset eXchange Association, a joint body of Korea's major crypto exchanges. Its members use DAXA's common listing and maintenance guidelines, share due diligence on tokens and can issue a caution or delisting warning when a token fails the review. DAXA does not grant a licence and its decision does not replace each exchange's own listing contract, but in practice its standards guide which tokens remain tradable in Korea.",
    "title": "DAXA Coin Review and Korean Exchange Listings | AutoCat",
    "desc": "DAXA is the Digital Asset eXchange Association, a joint body of Korea's major crypto exchanges.",
    "keywords": "crypto reg korea daxa coin review, regulation korea, daxa role korean",
    "lede": "Korea's exchanges created DAXA to speak with one voice on token listings after the 2022 LUNA and FTX shocks. It is a self-regulatory body, a gatekeeper in practice rather than a statutory regulator.",
    "short": [
      {
        "b": "Self-regulatory body.",
        "t": "DAXA sets common guidelines for its exchange members. Korea's exchanges created DAXA to speak with one voice on token listings after the 2022 LUNA and FTX shocks."
      },
      {
        "b": "Shared due diligence.",
        "t": "Members review a token's team, tokenomics, liquidity and risks."
      },
      {
        "b": "Caution and delisting.",
        "t": "A token that fails the review can be flagged or removed."
      }
    ],
    "blocks": [
      {
        "h": "What DAXA is and is not",
        "p": [
          "DAXA (Digital Asset eXchange Association) is a consultative association formed by the major Korean virtual asset exchanges. Its members apply common guidelines to token admission and periodic maintenance, and they share information on issuers, market-making and disclosed suspicions. When a token shows serious risk, DAXA can designate it as a caution item and eventually announce a trading halt or delisting."
        ],
        "table": {
          "head": [
            "DAXA step",
            "What happens"
          ],
          "rows": [
            [
              "Review",
              "Members examine issuer, tokenomics, liquidity and disclosures"
            ],
            [
              "Caution warning",
              "Notice issued to investors; due diligence renewed"
            ],
            [
              "Careful watch",
              "Trading may resume with warnings and stricter checks"
            ],
            [
              "Delisting",
              "Trading halted and a withdrawal window opened"
            ],
            [
              "Disclosure",
              "The decision and reasons are posted to the exchange"
            ]
          ]
        }
      },
      {
        "h": "How a token gets reviewed",
        "p": [
          "DAXA is not the licensing regulator. The FIU registers exchanges and the FSC supervises user protection, while DAXA's rules are contractual and self-regulatory. Still, an exchange that ignores DAXA's process may lose credibility with the others, and a token that DAXA flags is effectively unavailable on major Korean platforms."
        ]
      },
      {
        "h": "What a project should prepare",
        "p": [
          "A project seeking Korean listing should prepare the evidence exchanges want: the legal structure of the issuer, tokenomics and unlock schedule, source of the initial liquidity, audits and the transparency of the team. A token with an unverifiable team, unclear ownership or a sudden supply change is likely to fail the review."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is DAXA's role in Korean crypto exchange listings?",
        "a": "DAXA is the Digital Asset eXchange Association, a joint body of Korea's major crypto exchanges. Its members use DAXA's common listing and maintenance guidelines, share due diligence on tokens and can issue a caution or delisting warning when a token fails the review. DAXA does not grant a licence and its decision does not replace each exchange's own listing contract, but in practice its standards guide which tokens remain tradable in Korea."
      },
      {
        "q": "Is DAXA a government agency?",
        "a": "No. DAXA is an association of Korean exchanges. Government supervision comes from the FSC and FIU; DAXA's power is contractual and reputational."
      },
      {
        "q": "Does DAXA review every token listed in Korea?",
        "a": "Its member exchanges apply DAXA's common standards when reviewing listings and maintenance, though each exchange signs its own listing agreement and keeps responsibility for the decision."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      }
    ]
  },
  {
    "slug": "crypto-reg-korea-coin-market-reporting-fiu",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "Does a Korean exchange report its coin markets to the FIU?",
    "shortQ": "Registered Korean virtual asset service providers are subject to FIU and FSC reporting duties. They file suspicious transaction reports, provide market and transaction data to the regulators when requested, and report changes in their business and listing decisions under the User Protection Act. The exchange must also supply information to the authorities for investigations, including user and transaction records, within the required time.",
    "title": "Korea Exchange Market Reporting to the FIU | AutoCat",
    "desc": "Registered Korean virtual asset service providers are subject to FIU and FSC reporting duties.",
    "keywords": "crypto reg korea coin market reporting fiu, regulation korea, korean exchange report",
    "lede": "Registration is not a one-time event. Korean exchanges file ongoing reports on transactions, suspicious activity and market changes, which makes the FIU a day-to-day watcher of the market.",
    "short": [
      {
        "b": "Suspicious transaction reports.",
        "t": "Each flagged case goes to the FIU without tipping off the customer."
      },
      {
        "b": "Market and user data.",
        "t": "The regulator can demand trading and account records."
      },
      {
        "b": "Change reporting.",
        "t": "Business, ownership and listing changes must be filed."
      }
    ],
    "blocks": [
      {
        "h": "Routine reporting to the FIU",
        "p": [
          "Under the Specific Financial Information Act and the User Protection Act, Korean virtual asset service providers must report suspicious transactions to the FIU and keep records available for inspection. The FIU can request user, transaction and market data for its analysis and share it with law enforcement."
        ],
        "table": {
          "head": [
            "Data",
            "Who receives it"
          ],
          "rows": [
            [
              "Suspicious transaction reports",
              "Korea FIU"
            ],
            [
              "User transaction records",
              "FIU, FSC, prosecutors on request"
            ],
            [
              "Market and listing data",
              "FSC and FIU"
            ],
            [
              "Unfair trading evidence",
              "FSC investigation team"
            ],
            [
              "Changes in ownership or management",
              "FSS/KoFIU registration update"
            ]
          ]
        }
      },
      {
        "h": "Data requests from the FSC and prosecutors",
        "p": [
          "The User Protection Act gives the FSC powers to require exchanges to submit information on listed coins, trading volumes, market-making arrangements and unfair-trading investigations. An exchange has to report changes to its business, its major shareholders and its management, and it must file quarterly or event-driven reports as the regulator specifies."
        ]
      },
      {
        "h": "What a foreign token project should know",
        "p": [
          "For a token project, this means the exchange holds detailed data on holders and trades and can hand it to the authorities. A project that runs hidden market making or coordinated trading in Korea should assume the exchange's reports and the FIU's data analysis will surface it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a Korean exchange report its coin markets to the FIU?",
        "a": "Registered Korean virtual asset service providers are subject to FIU and FSC reporting duties. They file suspicious transaction reports, provide market and transaction data to the regulators when requested, and report changes in their business and listing decisions under the User Protection Act. The exchange must also supply information to the authorities for investigations, including user and transaction records, within the required time."
      },
      {
        "q": "Are exchange suspicious transaction reports confidential?",
        "a": "The exchange may not tell the customer that a report was filed. The FIU and law enforcement decide what happens next."
      },
      {
        "q": "Can Korean authorities seize exchange records for a foreign case?",
        "a": "They can use mutual legal assistance and their domestic powers over the exchange. The exchange must follow Korean law when responding."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      }
    ]
  },
  {
    "slug": "crypto-reg-korea-crypto-cross-border-reporting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "Who must report cross-border crypto transfers in Korea?",
    "shortQ": "Korean virtual asset service providers must report cross-border virtual asset transfers to the authorities under the foreign-exchange and AML rules, and the FIU collects information on overseas transfers to detect capital flight and undeclared trading. A resident who moves large amounts through overseas exchanges may also face reporting duties under the Foreign Exchange Transactions Act. The exact threshold and form depend on the current regulations, so confirm before a large cross-border move.",
    "title": "Korea Cross-Border Crypto Transfer Reporting | AutoCat",
    "desc": "Korean virtual asset service providers must report cross-border virtual asset transfers to the authorities under the foreign-exchange and AML rules, and the FIU collects information on overseas…",
    "keywords": "crypto reg korea crypto cross border reporting, regulation korea, report cross border",
    "lede": "Turning crypto into an offshore account is a capital movement as well as a trade. Korea tracks it with both exchange-reporting and foreign-exchange rules.",
    "short": [
      {
        "b": "VASPs report transfers.",
        "t": "Korean exchanges report cross-border virtual asset flows. Turning crypto into an offshore account is a capital movement as well as a trade."
      },
      {
        "b": "Residents have duties too.",
        "t": "Large overseas transfers may need foreign-exchange reporting."
      },
      {
        "b": "Tax reporting follows.",
        "t": "Overseas exchange accounts are separately reportable."
      }
    ],
    "blocks": [
      {
        "h": "What a Korean VASP must report",
        "p": [
          "Korean exchange and custody providers report cross-border virtual asset transactions to the regulators as part of their AML and foreign-exchange obligations. The FIU uses the data to trace transfers to overseas exchanges and wallets and to detect common schemes such as the crypto kimchi premium and unregistered foreign platforms."
        ],
        "table": {
          "head": [
            "Person",
            "Reporting duty"
          ],
          "rows": [
            [
              "Korean exchange",
              "Cross-border virtual asset transfer reporting and STRs"
            ],
            [
              "Korean resident sending large amount overseas",
              "Foreign-exchange reporting if the threshold is met"
            ],
            [
              "Korean resident with overseas exchange account",
              "Overseas financial account reporting where applicable"
            ],
            [
              "Foreign exchange receiving from Korea",
              "May need its own local reporting"
            ]
          ]
        }
      },
      {
        "h": "The Foreign Exchange Transactions Act layer",
        "p": [
          "The Foreign Exchange Transactions Act governs cross-border capital flows in Korea and is also being applied to virtual assets. A resident who sends or receives a significant amount of crypto across the border may need to report the transaction or explain the source and use of funds when the bank or exchange asks. The threshold and procedure should be checked against the Bank of Korea and FSC guidance in force."
        ]
      },
      {
        "h": "What an individual should check",
        "p": [
          "For tax, overseas crypto holdings and income are separately reportable under the rules that apply to foreign assets. Moving coins between your own wallets is not a taxable disposal in many cases, but the reporting of the overseas account is a separate question from the tax on a sale."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who must report cross-border crypto transfers in Korea?",
        "a": "Korean virtual asset service providers must report cross-border virtual asset transfers to the authorities under the foreign-exchange and AML rules, and the FIU collects information on overseas transfers to detect capital flight and undeclared trading. A resident who moves large amounts through overseas exchanges may also face reporting duties under the Foreign Exchange Transactions Act. The exact threshold and form depend on the current regulations, so confirm before a large cross-border move."
      },
      {
        "q": "Is sending my own coins from a Korean exchange to my overseas wallet reportable?",
        "a": "The exchange reports cross-border flows as part of its duties. Whether you personally have a filing duty depends on the amount and the foreign-exchange rule in force, so check before a large transfer."
      },
      {
        "q": "Can I avoid reporting by using a small exchange?",
        "a": "No. The duty follows the transaction and the resident, not the exchange's size, and using an unregistered offshore operator can add its own legal risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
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
    "slug": "crypto-reg-korea-exchange-insurance-reserve-fund",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Korea",
    "question": "What insurance or reserve fund must a Korean exchange hold?",
    "shortQ": "Korea's Virtual Asset User Protection Act requires a registered exchange to hold insurance or a reserve fund to cover user losses from hacks, system failures and similar incidents. The minimum is a percentage of the value of user assets, set in the enforcement rules, and the exchange must disclose the cover to users. The fund is in addition to keeping at least 80 percent of user virtual assets in cold wallets.",
    "title": "Korea Exchange Insurance and Reserve Fund Rules | AutoCat",
    "desc": "Korea's Virtual Asset User Protection Act requires a registered exchange to hold insurance or a reserve fund to cover user losses from hacks, system failures and similar incidents.",
    "keywords": "crypto reg korea exchange insurance reserve fund, regulation korea, insurance reserve fund",
    "lede": "Korea's answer to exchange hacks is two layers: most coins offline and a dedicated pool of money for when something still goes wrong.",
    "short": [
      {
        "b": "Insurance or reserve.",
        "t": "A dedicated fund covers user losses from hacks and outages. Korea's answer to exchange hacks is two layers: most coins offline and a dedicated pool of money for when something still goes wrong."
      },
      {
        "b": "Calculated from user assets.",
        "t": "The required amount is tied to the value held for customers."
      },
      {
        "b": "Disclosed to users.",
        "t": "Customers should be able to see the cover and how to claim."
      }
    ],
    "blocks": [
      {
        "h": "The statutory requirement",
        "p": [
          "The User Protection Act requires VASPs to maintain insurance or a reserve fund to compensate users for losses caused by hacking, computer failures or other incidents. The requirement is set out in the enforcement decree and supervisory rules, which specify the minimum percentage of user assets that must be covered and the acceptable forms of the fund."
        ],
        "table": {
          "head": [
            "Protection",
            "Requirement"
          ],
          "rows": [
            [
              "Cold wallet",
              "At least 80% of user virtual assets"
            ],
            [
              "Insurance or reserve",
              "Percentage of user assets held for loss compensation"
            ],
            [
              "Bank separation",
              "Cash deposits held at a bank, not the exchange"
            ],
            [
              "Disclosure",
              "Cover amount and claim route published to users"
            ],
            [
              "Supervision",
              "FSC can inspect and order corrective action"
            ]
          ]
        }
      },
      {
        "h": "How the amount is set",
        "p": [
          "The fund is not a substitute for custody protections. The same law requires at least 80 percent of the value of user virtual assets to be kept in cold wallets and the rest under tight controls. Exchanges must publish the insurance or reserve amount, the insurer or trust arrangement and the claim procedure."
        ]
      },
      {
        "h": "What a user can claim",
        "p": [
          "A user who suffers a loss should document the incident, notify the exchange and ask for the claim process. The exchange must investigate and pay under its policy, but a dispute about whether the exchange's controls were adequate may end up before the FSC or a court."
        ]
      }
    ],
    "faq": [
      {
        "q": "What insurance or reserve fund must a Korean exchange hold?",
        "a": "Korea's Virtual Asset User Protection Act requires a registered exchange to hold insurance or a reserve fund to cover user losses from hacks, system failures and similar incidents. The minimum is a percentage of the value of user assets, set in the enforcement rules, and the exchange must disclose the cover to users. The fund is in addition to keeping at least 80 percent of user virtual assets in cold wallets."
      },
      {
        "q": "Is the Korean exchange insurance like FDIC deposit insurance?",
        "a": "No. It is a private insurance or reserve arrangement required by the VASP law, not a government guarantee. The contract terms and exclusions matter."
      },
      {
        "q": "What happens if the loss exceeds the fund?",
        "a": "The fund may not cover everything. Users also have claims against the exchange and the remaining assets of the business, and the FSC may order recovery measures."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-sec-crypto-asset-securities-framework",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US SEC",
    "question": "How does the US SEC decide whether a token is a security?",
    "shortQ": "The SEC applies the Howey investment-contract test to crypto assets: an investment of money in a common enterprise with an expectation of profit from the efforts of others. A token itself can be a commodity or utility while the way it is sold, promoted and managed makes it an investment contract. The SEC looks at the facts, including the project's promises and marketing, not only the token's code, and no binding EU-style token licence exists in the US.",
    "title": "US SEC Crypto Asset Securities: The Framework | AutoCat",
    "desc": "The SEC applies the Howey investment-contract test to crypto assets: an investment of money in a common enterprise with an expectation of profit from the efforts of others.",
    "keywords": "crypto reg us sec crypto asset securities framework, regulation us sec, decide whether token",
    "lede": "US crypto regulation is enforcement-led rather than licence-led. The question 'is this a security?' depends on the expectation the project creates in buyers.",
    "short": [
      {
        "b": "Howey test applies.",
        "t": "Money invested with an expectation of profit from others' efforts."
      },
      {
        "b": "Facts over labels.",
        "t": "Marketing and promises can make a token an investment contract."
      },
      {
        "b": "No single US licence.",
        "t": "Securities, commodities and money-transmission rules can overlap."
      }
    ],
    "blocks": [
      {
        "h": "The Howey framework",
        "p": [
          "The SEC has said that whether a crypto-asset is a security depends on the particular transaction and the facts. The classic Howey test asks whether there is an investment of money in a common enterprise with a reasonable expectation of profits derived from the efforts of others. The SEC has brought enforcement cases where projects sold tokens with promises of returns, a management team and a roadmap funded by buyers."
        ],
        "table": {
          "head": [
            "Fact",
            "How the SEC views it"
          ],
          "rows": [
            [
              "Promise of profit from a team's work",
              "Points to an investment contract"
            ],
            [
              "Revenue share or dividend",
              "Security-like"
            ],
            [
              "Working product with genuine use",
              "Helps, but not decisive alone"
            ],
            [
              "Decentralised governance with no promoter",
              "Weaker securities claim"
            ],
            [
              "Public marketing about price upside",
              "Strengthens the securities argument"
            ],
            [
              "No US marketing or US purchasers",
              "Reduces US jurisdiction exposure, not other rules"
            ]
          ]
        }
      },
      {
        "h": "What pushes a token toward security status",
        "p": [
          "A token that is genuinely used to access a working network, with no promise of profit from a promoter's efforts, has a stronger argument for not being a security. But an issuer that sells early with a narrative of price appreciation, uses the proceeds to build the product and retains control of supply creates the classic investment-contract facts. Secondary-market sales can raise separate questions."
        ]
      },
      {
        "h": "How a project reduces the risk",
        "p": [
          "The SEC's market-structure landscape has shifted through enforcement, court rulings and congressional proposals. A US project should obtain specialist securities advice, keep the token's utility genuine and avoid profit promises or revenue shares in its marketing. Registering an offering or using an exemption is expensive, so many projects restrict US sales."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the US SEC decide whether a token is a security?",
        "a": "The SEC applies the Howey investment-contract test to crypto assets: an investment of money in a common enterprise with an expectation of profit from the efforts of others. A token itself can be a commodity or utility while the way it is sold, promoted and managed makes it an investment contract. The SEC looks at the facts, including the project's promises and marketing, not only the token's code, and no binding EU-style token licence exists in the US."
      },
      {
        "q": "Is Bitcoin a security under US law?",
        "a": "SEC officials have treated Bitcoin as not a security, and the CFTC treats it as a commodity. That does not settle every other token."
      },
      {
        "q": "Can a token start as a security and later become a non-security?",
        "a": "The SEC has discussed that a token sold as part of an investment contract might later function as a commodity, but there is no automatic path. The promises and the issuer's role matter at each stage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "Should I use a separate email address for my crypto exchange accounts?",
        "d": "Yes: your email is the reset path for every exchange login, so using a dedicated address — or a per-service alias for each exchange —…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-cftc-crypto-derivatives-jurisdiction",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US CFTC",
    "question": "When does the CFTC regulate a crypto product instead of the SEC?",
    "shortQ": "The CFTC regulates commodities and derivatives, including futures and swaps. Bitcoin and Ether are treated as commodities by the agency, so a futures contract on them, or a leveraged retail commodity transaction, falls under the CFTC's rules. The SEC regulates securities and security-based derivatives. A product that looks like an investment in a token's profit is usually securities; a product that references a commodity price and is a derivative is usually CFTC territory.",
    "title": "CFTC vs SEC: Which Regulates a Crypto Product? | AutoCat",
    "desc": "The CFTC regulates commodities and derivatives, including futures and swaps. Bitcoin and Ether are treated as commodities by the agency, so a futures contract on them, or a leveraged retail…",
    "keywords": "crypto reg us cftc crypto derivatives jurisdiction, regulation us cftc, cftc regulate crypto",
    "lede": "The US split runs through the product. Spot crypto is covered by a patchwork, but once leverage, a future or a swap is involved the derivative regulator steps in.",
    "short": [
      {
        "b": "Commodity derivatives.",
        "t": "Futures and swaps on BTC and ETH are CFTC products. The US split runs through the product."
      },
      {
        "b": "Securities scope.",
        "t": "Profit-sharing tokens and security derivatives sit with the SEC."
      },
      {
        "b": "Product structure decides.",
        "t": "The same coin can sit under different regulators depending on the wrapper."
      }
    ],
    "blocks": [
      {
        "h": "The CFTC's perimeter",
        "p": [
          "The Commodity Futures Trading Commission regulates derivatives on commodities. Since Bitcoin and Ether are treated as commodities, a listed Bitcoin futures contract, an Ether option or a swap referencing their price is a CFTC-regulated product. The agency enforces fraud and manipulation in the underlying spot markets for commodities as well."
        ],
        "table": {
          "head": [
            "Product",
            "Main US regulator"
          ],
          "rows": [
            [
              "Spot BTC sold on an exchange",
              "CFTC anti-fraud/anti-manipulation reach; state and FinCEN rules"
            ],
            [
              "BTC futures on a DCM",
              "CFTC"
            ],
            [
              "Leveraged retail crypto commodity contract",
              "CFTC unless an exemption applies"
            ],
            [
              "Token promising profit from a team",
              "SEC securities analysis"
            ],
            [
              "Swap on a token that is a security",
              "SEC security-based swap"
            ],
            [
              "Decentralised prediction market",
              "CFTC if it is a swap or event contract"
            ]
          ]
        }
      },
      {
        "h": "Retail leverage and the commodity rule",
        "p": [
          "A retail leveraged transaction in a commodity may fall under the CFTC's leverage rule unless it is offered by an eligible contract participant or on a designated contract market. That is why offshore leveraged crypto brokers have faced CFTC actions. An exchange offering margin or perpetual-like contracts in the US must have the right CFTC registration or operate under an exemption."
        ]
      },
      {
        "h": "When a token is a commodity",
        "p": [
          "Whether a token is a commodity is not a formal licence. The SEC's securities analysis and the CFTC's commodity view can overlap in theory. The CFTC has said Ether is a commodity and has looked at other tokens case by case, while a court ruling in a CFTC case discussed how a token's secondary-market trades might relate to securities law."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does the CFTC regulate a crypto product instead of the SEC?",
        "a": "The CFTC regulates commodities and derivatives, including futures and swaps. Bitcoin and Ether are treated as commodities by the agency, so a futures contract on them, or a leveraged retail commodity transaction, falls under the CFTC's rules. The SEC regulates securities and security-based derivatives. A product that looks like an investment in a token's profit is usually securities; a product that references a commodity price and is a derivative is usually CFTC territory."
      },
      {
        "q": "Does a US exchange need separate SEC and CFTC registrations?",
        "a": "If it offers securities and commodity derivatives, it needs to fit both sets of rules, typically through separate legal entities and licences. Many US venues list only one category."
      },
      {
        "q": "Is Ether definitely a commodity in the US?",
        "a": "The CFTC has treated Ether as a commodity and the SEC has not brought a securities case against Ether itself. Other tokens need their own analysis."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "How do I read an exchange's proof of reserves and Merkle tree report?",
        "d": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many…"
      },
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-genius-act-stablecoin-issuers",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US",
    "question": "What does the US GENIUS Act require of payment stablecoin issuers?",
    "shortQ": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers. An issuer can choose a federal route or a qualifying state regime, must hold reserves at least equal to the tokens in circulation in cash, short-dated Treasuries or similar liquid assets, must redeem at par and may not pay interest to holders. It also bars misleading claims about deposit insurance and restricts unlicensed issuance.",
    "title": "GENIUS Act: US Payment Stablecoin Rules | AutoCat",
    "desc": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers.",
    "keywords": "crypto reg us genius act stablecoin issuers, regulation us, genius require payment",
    "lede": "After years of enforcement-only stablecoin policy, the US put a licence-and-reserve framework in place. The details are being filled in by the federal regulators.",
    "short": [
      {
        "b": "Federal or state route.",
        "t": "Issuers choose an OCC federal licence or a state-approved regime."
      },
      {
        "b": "One-to-one liquid reserve.",
        "t": "Cash and short Treasuries must match the tokens in circulation."
      },
      {
        "b": "Redeem and no yield.",
        "t": "Holders redeem at par; the issuer cannot pay interest."
      }
    ],
    "blocks": [
      {
        "h": "Who can issue a payment stablecoin",
        "p": [
          "The GENIUS Act (Guiding and Establishing National Innovation for US Stablecoins) was signed into law in July 2025. It defines a permitted payment stablecoin as a digital asset issued for payment or settlement, redeemable at face value in a US dollar or other permitted currency, and backed by reserves of the issuer."
        ],
        "table": {
          "head": [
            "GENIUS Act rule",
            "Requirement"
          ],
          "rows": [
            [
              "Licence",
              "OCC federal issuer licence or qualifying state regime"
            ],
            [
              "Eligible issuer",
              "Bank subsidiary, approved non-bank or state-chartered issuer"
            ],
            [
              "Reserve",
              "1:1 in cash, short-term Treasuries or similar permitted assets"
            ],
            [
              "Redemption",
              "At par within a reasonable time"
            ],
            [
              "Yield",
              "Prohibited to token holders"
            ],
            [
              "Marketing",
              "No false claim of FDIC insurance"
            ],
            [
              "Foreign issuer",
              "Must meet federal recognition criteria"
            ]
          ]
        }
      },
      {
        "h": "Reserve and redemption rules",
        "p": [
          "An issuer must obtain a federal licence from the OCC as a non-bank payment stablecoin issuer or comply with a state regime certified as substantially equivalent. Reserves must be at least 100 percent of the outstanding tokens and held in cash, demand deposits, Treasury bills under a short maturity or other permitted assets. The issuer must publish the reserve composition and allow redemption at par."
        ]
      },
      {
        "h": "What issuers and partners must check",
        "p": [
          "The Act prohibits paying interest or yield to holders and bans advertising the coins as FDIC-insured or government-guaranteed. Foreign stablecoin issuers that want to serve US users must meet federal recognition requirements. The implementing regulations are still being issued, so a firm should check the current OCC and Treasury rules before launching."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the US GENIUS Act require of payment stablecoin issuers?",
        "a": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers. An issuer can choose a federal route or a qualifying state regime, must hold reserves at least equal to the tokens in circulation in cash, short-dated Treasuries or similar liquid assets, must redeem at par and may not pay interest to holders. It also bars misleading claims about deposit insurance and restricts unlicensed issuance."
      },
      {
        "q": "Is a USD stablecoin issued before the GENIUS Act legal now?",
        "a": "The Act and its implementing rules set a compliance path and transition period for existing issuers. An issuer that wants US distribution should confirm it meets the federal or state regime before continuing."
      },
      {
        "q": "Can a GENIUS Act issuer pay interest through a partner?",
        "a": "The issuer itself cannot pay yield on the stablecoin. A separate regulated bank account or fund product might pay a return, but the marketing must make clear it is not a feature of the stablecoin."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      },
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-bitlicense-state-license",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US",
    "question": "When does a US crypto business need state money transmitter licences?",
    "shortQ": "A US business that transmits cryptocurrency or money on behalf of customers generally needs a money transmitter licence in each state where it has customers, a 49-state patchwork on top of FinCEN registration. Exceptions include some custody-only services, software providers that never control customer funds, and entities with a bank or trust charter. A firm can use a multi-state licensing agreement to speed the process, but each state still decides.",
    "title": "US Crypto Money Transmitter Licences: State Rules | AutoCat",
    "desc": "A US business that transmits cryptocurrency or money on behalf of customers generally needs a money transmitter licence in each state where it has customers, a 49-state patchwork on top of FinCEN…",
    "keywords": "crypto reg us bitlicense state license, regulation us, crypto business need",
    "lede": "Federal AML registration does not replace state licences. A crypto exchange serving customers in forty states can spend years and millions on the state-by-state filing.",
    "short": [
      {
        "b": "State by state.",
        "t": "A customer-facing money transmitter licence is usually needed everywhere it operates."
      },
      {
        "b": "FinCEN is separate.",
        "t": "Federal MSB registration does not give state permission."
      },
      {
        "b": "Exceptions are narrow.",
        "t": "Pure software or custody with no transmission may be outside."
      }
    ],
    "blocks": [
      {
        "h": "The state licensing landscape",
        "p": [
          "US states regulate money transmission under their own banking laws. A business that accepts crypto from a customer and transmits it to a third party, exchanges it for fiat, or holds funds for transmission is typically a money transmitter. Each state has a definition, surety bond, net-worth requirement and background checks for principals."
        ],
        "table": {
          "head": [
            "Activity",
            "State licence likely?"
          ],
          "rows": [
            [
              "Exchange crypto for fiat or transmit to a third party",
              "Yes, in most states"
            ],
            [
              "Self-custody wallet software with no fund access",
              "Usually no"
            ],
            [
              "Custody-only with no transmission",
              "Depends on state; bank or trust charter may help"
            ],
            [
              "Operating an ATM selling crypto for cash",
              "Yes, plus cash-transmitter rules"
            ],
            [
              "Payment stablecoin issuance",
              "Subject to the GENIUS Act and state stablecoin regime"
            ]
          ]
        }
      },
      {
        "h": "Common exemptions",
        "p": [
          "There are gaps and exemptions. A software provider that never takes custody of or control over customer funds may not be a transmitter. A licensed bank or trust company may be able to offer some crypto custody without a separate money transmitter licence. New York has its own BitLicense and Wyoming and a few others offer special-purpose crypto charters."
        ]
      },
      {
        "h": "The multi-state process",
        "p": [
          "Most startups use the Money Transmission Modernization Act model or a multi-state licensing service to file in the states they need. The process can take six to eighteen months and requires audited financials, AML compliance programmes, surety bonds and IT security reviews."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does a US crypto business need state money transmitter licences?",
        "a": "A US business that transmits cryptocurrency or money on behalf of customers generally needs a money transmitter licence in each state where it has customers, a 49-state patchwork on top of FinCEN registration. Exceptions include some custody-only services, software providers that never control customer funds, and entities with a bank or trust charter. A firm can use a multi-state licensing agreement to speed the process, but each state still decides."
      },
      {
        "q": "Can a federal FinCEN registration replace state licences?",
        "a": "No. FinCEN registers money services businesses for federal AML purposes. States separately require their own licences for transmitting money or crypto."
      },
      {
        "q": "Does a crypto exchange need a licence in states where it has no office?",
        "a": "If it serves customers in the state, the state's law can apply even with no local office. Many firms restrict users by state until they are licensed there."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-ny-bitlicense-capital-requirements",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US New York",
    "question": "What does a New York BitLicense require of crypto firms?",
    "shortQ": "A New York BitLicense, created by the Department of Financial Services, lets a firm conduct virtual currency business involving New York residents. The applicant needs a compliance programme with AML and cybersecurity, a customer-protection and asset-custody plan, a business continuity plan, audited financials and a capital requirement set by the state. New York also offers a limited-purpose trust charter for custody.",
    "title": "New York BitLicense: Requirements and Capital | AutoCat",
    "desc": "A New York BitLicense, created by the Department of Financial Services, lets a firm conduct virtual currency business involving New York residents.",
    "keywords": "crypto reg us ny bitlicense capital requirements, regulation us new york, york bitlicense require",
    "lede": "New York runs the strictest US state crypto licence. Its review is detailed, its capital requirements are case-by-case, and its cybersecurity rules are enforced in public orders.",
    "short": [
      {
        "b": "DFS licence.",
        "t": "Any virtual currency business with New York residents needs approval."
      },
      {
        "b": "Capital set by DFS.",
        "t": "The department decides how much capital the firm must hold."
      },
      {
        "b": "AML and cyber controls.",
        "t": "Written programmes and annual reporting are inspected."
      }
    ],
    "blocks": [
      {
        "h": "What activities the BitLicense covers",
        "p": [
          "New York's BitLicense framework comes from 23 NYCRR Part 200. It covers businesses that receive, transmit, store, exchange or issue virtual currency for New York residents, with limited exemptions for merchants and consumers. The firm must file an application with NYDFS, pay a fee and submit detailed documents."
        ],
        "table": {
          "head": [
            "Requirement",
            "What NYDFS expects"
          ],
          "rows": [
            [
              "Licence",
              "BitLicense or trust charter"
            ],
            [
              "AML",
              "Written programme, KYC and SAR filing"
            ],
            [
              "Cybersecurity",
              "Annual assessment and incident reporting"
            ],
            [
              "Asset custody",
              "Segregation and customer-asset protection plan"
            ],
            [
              "Capital",
              "Case-by-case amount based on risk"
            ],
            [
              "Reports",
              "Audited financials and periodic filings"
            ],
            [
              "Coin approval",
              "Approved coin list for licensed platforms"
            ]
          ]
        }
      },
      {
        "h": "The application and capital review",
        "p": [
          "The application requires a written AML programme, customer identification and record-keeping, a cybersecurity programme, a compliance officer and an asset-custody plan with segregation, a capital plan and a business continuity plan. NYDFS sets the required capital after reviewing the business model and liabilities and can require additional capital as the firm grows."
        ]
      },
      {
        "h": "The limited-purpose trust route",
        "p": [
          "NYDFS also grants a limited-purpose trust charter to custody firms that do not take deposits or make loans. A trust charter carries fiduciary duties and a higher capital floor but can be faster than a full BitLicense for pure custody. NYDFS publishes a list of approved coins for licensed firms."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a New York BitLicense require of crypto firms?",
        "a": "A New York BitLicense, created by the Department of Financial Services, lets a firm conduct virtual currency business involving New York residents. The applicant needs a compliance programme with AML and cybersecurity, a customer-protection and asset-custody plan, a business continuity plan, audited financials and a capital requirement set by the state. New York also offers a limited-purpose trust charter for custody."
      },
      {
        "q": "Does a New York BitLicense cover other states?",
        "a": "No. It covers New York business. A firm can use the compliance programme as a base for other state licences, but each state still requires its own approval."
      },
      {
        "q": "What is the difference between a BitLicense and a trust charter?",
        "a": "A trust charter is a limited-purpose bank-like licence focused on custody and fiduciary duties, with restrictions on lending and deposits. A BitLicense covers the broader virtual currency business."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      }
    ]
  },
  {
    "slug": "crypto-reg-singapore-mas-psa-licence-scope",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Singapore",
    "question": "Which crypto services need a Singapore MAS licence?",
    "shortQ": "In Singapore, a firm that provides digital payment token services such as buying, selling, exchanging, transmitting, safeguarding or administering digital payment tokens for customers needs a licence under the Payment Services Act. The licence type depends on the services, with a standard payment institution licence or a major payment institution licence, and additional rules apply to retail and cross-border services. MAS approves the licence after a full review of the applicant's risk management and technology.",
    "title": "Singapore MAS Crypto Licence: Payment Services Act | AutoCat",
    "desc": "In Singapore, a firm that provides digital payment token services such as buying, selling, exchanging, transmitting, safeguarding or administering digital payment tokens for customers needs a…",
    "keywords": "crypto reg singapore mas psa licence scope, regulation singapore, crypto services need",
    "lede": "Singapore regulates crypto through its payment law, not a separate crypto statute. The MAS licence is the gateway to serving Singapore customers with token services.",
    "short": [
      {
        "b": "DPT services need a licence.",
        "t": "Exchange, transfer and custody of digital payment tokens are regulated."
      },
      {
        "b": "Standard or major licence.",
        "t": "Thresholds and service scope decide the class of licence."
      },
      {
        "b": "MAS reviews the firm.",
        "t": "AML, technology and risk controls are tested before approval."
      }
    ],
    "blocks": [
      {
        "h": "Services covered by the PSA",
        "p": [
          "The Payment Services Act (PSA) regulates digital payment token (DPT) services. A firm that provides an exchange of digital payment tokens for money or other tokens, a transfer service, an e-money issuance, or operates a platform for those services in Singapore needs an MAS licence unless an exemption applies. Safeguarding or administering tokens is also covered in the latest framework."
        ],
        "table": {
          "head": [
            "Service",
            "PSA licence coverage"
          ],
          "rows": [
            [
              "Buying and selling DPT for money",
              "DPT service"
            ],
            [
              "Exchanging one token for another",
              "DPT service"
            ],
            [
              "Transferring DPT for customers",
              "DPT service"
            ],
            [
              "Safeguarding or administering tokens",
              "DPT service under expanded rules"
            ],
            [
              "Operating a token trading platform",
              "DPT service plus platform rules"
            ],
            [
              "Issuing a stablecoin",
              "MAS stablecoin framework and licence"
            ]
          ]
        }
      },
      {
        "h": "Licence classes and thresholds",
        "p": [
          "The PSA splits licensees into standard payment institutions and major payment institutions, with monthly transaction thresholds determining the category. A major licence comes with more prudential rules, safeguarding of customer money and a higher capital base. MAS also imposes conduct rules, restrictions on lending and borrowing against tokens, and limits on promoting crypto to retail investors."
        ]
      },
      {
        "h": "The application and constraints",
        "p": [
          "MAS has granted a limited number of crypto licences. The application takes months and tests the firm's AML controls, board and management experience, technology risk and outsourcing. A licence for one activity does not cover every crypto activity; a firm adds services only after MAS approves the change."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which crypto services need a Singapore MAS licence?",
        "a": "In Singapore, a firm that provides digital payment token services such as buying, selling, exchanging, transmitting, safeguarding or administering digital payment tokens for customers needs a licence under the Payment Services Act. The licence type depends on the services, with a standard payment institution licence or a major payment institution licence, and additional rules apply to retail and cross-border services. MAS approves the licence after a full review of the applicant's risk management and technology."
      },
      {
        "q": "Can a Singapore firm offer crypto derivatives to retail clients?",
        "a": "Retail access to crypto derivatives is restricted in Singapore. MAS allows only accredited or institutional investors for many derivative products, so the licence scope matters."
      },
      {
        "q": "Does a Singapore licence allow serving customers abroad?",
        "a": "A Singapore entity can serve foreign clients subject to the rules of the client's country. Its marketing and cross-border activity still face the destination country's law."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      },
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      }
    ]
  },
  {
    "slug": "crypto-reg-singapore-dtsp-regime",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Singapore",
    "question": "What is Singapore's DTSP regime and who must be licensed?",
    "shortQ": "Singapore's Digital Token Service Provider regime under the Financial Services and Markets Act took effect in 2025. It requires an offshore crypto firm that is incorporated or has its principal place of business outside Singapore but serves Singapore customers to be licensed in Singapore. The rule stops firms from using a foreign subsidiary to avoid the PSA licence while actively marketing crypto services into Singapore.",
    "title": "Singapore DTSP Regime for Offshore Crypto Firms | AutoCat",
    "desc": "Singapore's Digital Token Service Provider regime under the Financial Services and Markets Act took effect in 2025.",
    "keywords": "crypto reg singapore dtsp regime, regulation singapore, singapore dtsp regime",
    "lede": "The DTSP regime closed a common loophole: a Singapore-facing sales office in a company that was technically licensed nowhere near its customers.",
    "short": [
      {
        "b": "Covers foreign-incorporated providers.",
        "t": "Firms with overseas home base but Singapore customers need a Singapore licence."
      },
      {
        "b": "Anti-solicitation base.",
        "t": "It relies on the business having a Singapore significant presence."
      },
      {
        "b": "Same conduct standards.",
        "t": "MAS AML and technology rules apply from the start."
      }
    ],
    "blocks": [
      {
        "h": "Why Singapore created it",
        "p": [
          "The Financial Services and Markets Act (FSMA) was used to build the DTSP regime after MAS found offshore firms offering digital token services to Singapore residents through local sales staff or agents. The regime commenced in 2025 and requires a licence from MAS for a person that carries on a digital token service business in Singapore while being incorporated or having its principal place of business outside Singapore."
        ],
        "table": {
          "head": [
            "Firm profile",
            "Singapore licence"
          ],
          "rows": [
            [
              "Singapore-incorporated DPT provider",
              "PSA licence"
            ],
            [
              "Offshore provider serving Singapore clients",
              "DTSP licence under FSMA"
            ],
            [
              "Offshore provider with no Singapore customers",
              "May fall outside; local marketing still risky"
            ],
            [
              "Local affiliate as agent",
              "May bring the offshore parent into scope"
            ],
            [
              "Token exchange only for foreign clients",
              "Check whether local presence triggers rules"
            ]
          ]
        }
      },
      {
        "h": "What triggers the DTSP licence",
        "p": [
          "The definition covers exchanging digital tokens, providing security token services, custody and transfer. MAS has a base capital and conduct requirements, and it expects the applicant to show how it will comply with AML, technology risk, business continuity and dispute resolution rules. There are exemptions for firms already licensed under the PSA."
        ]
      },
      {
        "h": "What a Singapore firm must do",
        "p": [
          "Singapore-incorporated firms were already under the PSA. The DTSP regime mainly reaches offshore entities that serve Singapore clients, including those that use a local entity or introducer. Firms should not assume that a foreign licence or an offshore incorporation removes the duty to get a Singapore licence."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Singapore's DTSP regime and who must be licensed?",
        "a": "Singapore's Digital Token Service Provider regime under the Financial Services and Markets Act took effect in 2025. It requires an offshore crypto firm that is incorporated or has its principal place of business outside Singapore but serves Singapore customers to be licensed in Singapore. The rule stops firms from using a foreign subsidiary to avoid the PSA licence while actively marketing crypto services into Singapore."
      },
      {
        "q": "Does the DTSP regime apply only to firms with an office in Singapore?",
        "a": "It looks at where the firm is incorporated or has its principal place of business and at its Singapore activity. An offshore firm with Singapore customers can be caught even without a full local business."
      },
      {
        "q": "Is a DTSP licence the same as a PSA licence?",
        "a": "It is a separate licence under the FSMA but is calibrated with the PSA regime. MAS has said the regulatory expectations for conduct and AML are aligned."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      },
      {
        "h": "/qa/crypto-cex-available-vs-frozen-balance.html",
        "t": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
        "d": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending…"
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      }
    ]
  },
  {
    "slug": "crypto-reg-hongkong-sfc-vatp-licence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Hong Kong",
    "question": "Which platforms need a Hong Kong SFC VATP licence?",
    "shortQ": "A Hong Kong securities and futures licensing regime under the Securities and Futures Ordinance requires platforms that provide virtual asset trading services to be licensed as virtual asset trading platforms. The SFC has extended its licensing to retail access on compliant platforms, with due diligence on tokens, segregation of client assets, cold-storage requirements and AML controls. Operating an unlicensed platform in Hong Kong is a criminal offence.",
    "title": "Hong Kong SFC VATP Licence: Who Needs It | AutoCat",
    "desc": "A Hong Kong securities and futures licensing regime under the Securities and Futures Ordinance requires platforms that provide virtual asset trading services to be licensed as virtual asset trading…",
    "keywords": "crypto reg hongkong sfc vatp licence, regulation hong kong, platforms need hong",
    "lede": "Hong Kong opened the door to retail crypto trading through licensed platforms only. The SFC decides which platforms are allowed and which tokens they may list for retail investors.",
    "short": [
      {
        "b": "VATP licence from the SFC.",
        "t": "Platforms serving Hong Kong users need the licence. Hong Kong opened the door to retail crypto trading through licensed platforms only."
      },
      {
        "b": "Retail access is possible.",
        "t": "Licensed platforms can serve retail with eligibility and token checks."
      },
      {
        "b": "Strict custody rules.",
        "t": "Most client assets must be kept in cold storage."
      }
    ],
    "blocks": [
      {
        "h": "What the VATP licence covers",
        "p": [
          "Hong Kong's Securities and Futures Commission (SFC) regulates virtual asset trading platforms under the Securities and Futures Ordinance. A platform that carries on a business of providing virtual asset trading services in Hong Kong, or markets such services to Hong Kong investors, needs a VATP licence unless an exemption applies."
        ],
        "table": {
          "head": [
            "VATP requirement",
            "SFC expectation"
          ],
          "rows": [
            [
              "Licence",
              "SFC VATP licence before marketing or operating"
            ],
            [
              "Token due diligence",
              "Eligibility, audits and legal review for each listed token"
            ],
            [
              "Client assets",
              "Segregation with a high cold-storage ratio and insurance"
            ],
            [
              "Investor suitability",
              "Retail access limits and knowledge tests"
            ],
            [
              "AML",
              "KYC, wallet screening and suspicious filings"
            ],
            [
              "Market surveillance",
              "Detect wash trades and manipulative activity"
            ]
          ]
        }
      },
      {
        "h": "Retail access conditions",
        "p": [
          "The SFC initially allowed only professional investors, then opened retail trading on licensed platforms in 2023. A licensed platform must perform due diligence on each token, only list tokens that meet the eligibility criteria and provide investor education. It must segregate client assets, hold a very high share in cold storage, maintain insurance and have AML, KYC and market-surveillance systems."
        ]
      },
      {
        "h": "Penalties for unlicensed platforms",
        "p": [
          "The SFC publishes the list of licensed platforms and warns users about unlicensed operators. Operating an unlicensed platform or falsely presenting a licence can be a criminal offence and the SFC can freeze or block websites. A platform that wants to serve Hong Kong users should plan for a lengthy licensing process."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which platforms need a Hong Kong SFC VATP licence?",
        "a": "A Hong Kong securities and futures licensing regime under the Securities and Futures Ordinance requires platforms that provide virtual asset trading services to be licensed as virtual asset trading platforms. The SFC has extended its licensing to retail access on compliant platforms, with due diligence on tokens, segregation of client assets, cold-storage requirements and AML controls. Operating an unlicensed platform in Hong Kong is a criminal offence."
      },
      {
        "q": "Can a Hong Kong VATP serve retail customers?",
        "a": "Yes, licensed platforms can offer retail access if the token meets the SFC's criteria and the platform applies investor protection measures. Many tokens are limited to professional investors."
      },
      {
        "q": "What happens to an unlicensed Hong Kong platform?",
        "a": "The SFC can take enforcement action, seek injunctions and freeze assets, and unlicensed activity is a criminal matter. Users are warned to check the SFC's licensed platform list."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "When must US taxpayers file FBAR for an overseas crypto exchange?",
        "d": "US persons must file FinCEN Form 114 (FBAR) if the aggregate value of their foreign financial accounts exceeds $10,000 at any time during…"
      }
    ]
  },
  {
    "slug": "crypto-reg-hongkong-stablecoin-ordinance",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Hong Kong",
    "question": "What does Hong Kong's Stablecoins Ordinance require of issuers?",
    "shortQ": "Hong Kong's Stablecoins Ordinance, which took effect in 2025, requires a licence from the Hong Kong Monetary Authority for anyone issuing a fiat-referenced stablecoin in Hong Kong or marketing one to Hong Kong users. The issuer must hold reserves at least equal to the tokens in circulation, redeem at par, maintain governance and risk controls, and follow AML and disclosure rules. Only licensed platforms may offer the tokens to the public.",
    "title": "Hong Kong Stablecoins Ordinance: Issuer Duties | AutoCat",
    "desc": "Hong Kong's Stablecoins Ordinance, which took effect in 2025, requires a licence from the Hong Kong Monetary Authority for anyone issuing a fiat-referenced stablecoin in Hong Kong or marketing one…",
    "keywords": "crypto reg hongkong stablecoin ordinance, regulation hong kong, hong kong stablecoins",
    "lede": "Hong Kong made a deliberate choice: stablecoin issuance is a licensed, bank-supervised activity. The HKMA is the gatekeeper, not the securities regulator.",
    "short": [
      {
        "b": "HKMA licence.",
        "t": "Fiat-referenced stablecoin issuance needs approval. Hong Kong made a deliberate choice: stablecoin issuance is a licensed, bank-supervised activity."
      },
      {
        "b": "Fully backed.",
        "t": "Reserves must match outstanding tokens in high-quality assets."
      },
      {
        "b": "Redeem at par.",
        "t": "Holders can redeem with the issuer at face value."
      }
    ],
    "blocks": [
      {
        "h": "What the Ordinance covers",
        "p": [
          "The Stablecoins Ordinance, enacted in 2025, gives the Hong Kong Monetary Authority a licensing regime for fiat-referenced stablecoin issuers. A person who issues a stablecoin in Hong Kong, or who actively markets a stablecoin to the Hong Kong public, must be licensed unless an exemption applies, such as certain banks."
        ],
        "table": {
          "head": [
            "Stablecoin Ordinance rule",
            "Requirement"
          ],
          "rows": [
            [
              "Licence",
              "HKMA licence for fiat-referenced stablecoin issuance"
            ],
            [
              "Reserve",
              "Full backing in high-quality liquid assets"
            ],
            [
              "Segregation",
              "Reserve kept separate from issuer's own funds"
            ],
            [
              "Redemption",
              "At par at the holder's request"
            ],
            [
              "Governance",
              "Fit and proper management, risk and audit"
            ],
            [
              "AML",
              "Customer and transaction screening"
            ],
            [
              "Distribution",
              "Only licensed or permitted platforms may offer"
            ]
          ]
        }
      },
      {
        "h": "Reserve and redemption rules",
        "p": [
          "A licensed issuer must ensure the stablecoin is fully backed by reserve assets of high quality and that the reserve is segregated and managed to meet redemptions. It must have robust governance, risk management and AML controls, and it must publish information about the issuer, the reserve and the rights of holders. Holders are entitled to redeem at par."
        ]
      },
      {
        "h": "What a distribution partner must check",
        "p": [
          "Exchanges and other distributors should check that the stablecoin they offer is issued by a licensed issuer or otherwise permitted, and they must follow their own SFC or HKMA rules. Marketing an unlicensed stablecoin to Hong Kong retail users can be an offence."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Hong Kong's Stablecoins Ordinance require of issuers?",
        "a": "Hong Kong's Stablecoins Ordinance, which took effect in 2025, requires a licence from the Hong Kong Monetary Authority for anyone issuing a fiat-referenced stablecoin in Hong Kong or marketing one to Hong Kong users. The issuer must hold reserves at least equal to the tokens in circulation, redeem at par, maintain governance and risk controls, and follow AML and disclosure rules. Only licensed platforms may offer the tokens to the public."
      },
      {
        "q": "Can a Hong Kong exchange list an unlicensed USD stablecoin?",
        "a": "The SFC and HKMA expect platforms to deal only with licensed or permitted stablecoins for retail users. Listing an unlicensed one can put the platform's own licence at risk."
      },
      {
        "q": "Does the ordinance apply to an offshore issuer with Hong Kong users?",
        "a": "It reaches active marketing to the Hong Kong public. An offshore issuer that targets Hong Kong users without a licence can be subject to enforcement and platform restrictions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      }
    ]
  },
  {
    "slug": "crypto-reg-uae-vara-virtual-asset-licence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · UAE",
    "question": "What activities need a Dubai VARA licence?",
    "shortQ": "Dubai's Virtual Assets Regulatory Authority licenses virtual asset activities in the Emirate of Dubai outside the DIFC. The licence covers activities such as exchange, brokerage, custody, transfer, lending and borrowing, and operating a virtual asset platform. A firm must apply for the specific activity category it intends to carry on and meet VARA's rulebooks on capital, conduct, AML and technology.",
    "title": "Dubai VARA Virtual Asset Licence: Activities | AutoCat",
    "desc": "Dubai's Virtual Assets Regulatory Authority licenses virtual asset activities in the Emirate of Dubai outside the DIFC.",
    "keywords": "crypto reg uae vara virtual asset licence, regulation uae, activities need dubai",
    "lede": "VARA is Dubai's dedicated crypto regulator. It licenses by activity, so the permission a broker holds is not the same as the permission a custodian or a lending platform needs.",
    "short": [
      {
        "b": "Activity-specific licences.",
        "t": "VARA approves the exact categories a firm may carry on. VARA is Dubai's dedicated crypto regulator."
      },
      {
        "b": "Dubai mainland scope.",
        "t": "DIFC firms are supervised by the DFSA instead."
      },
      {
        "b": "Rulebooks by activity.",
        "t": "Capital, AML and conduct standards depend on the licence."
      }
    ],
    "blocks": [
      {
        "h": "VARA's scope in Dubai",
        "p": [
          "The Virtual Assets Regulatory Authority (VARA) was created in Dubai in 2022 to regulate virtual asset activities across the Emirate outside the Dubai International Financial Centre. Law No. 4 of 2022 gives VARA the power to licence, supervise and enforce across the crypto sector, and its rulebooks set out activity-specific requirements."
        ],
        "table": {
          "head": [
            "VARA activity category",
            "Typical business"
          ],
          "rows": [
            [
              "Advisory",
              "Crypto investment advice"
            ],
            [
              "Brokerage",
              "Order execution for clients"
            ],
            [
              "Custody",
              "Holding client keys and assets"
            ],
            [
              "Exchange",
              "Operating a trading venue"
            ],
            [
              "Lending and borrowing",
              "Crypto credit products"
            ],
            [
              "Payments and remittance",
              "Crypto payment services"
            ],
            [
              "Platform operations",
              "Running a virtual asset platform"
            ]
          ]
        }
      },
      {
        "h": "Main activity categories",
        "p": [
          "VARA's categories include advisory, brokerage, custody, exchange, lending and borrowing, payments and remittance, and platform operations. A firm applies for the categories that match its business model and must show sufficient capital, qualified management, an AML programme, technology controls and a client-asset protection plan. A provisional or temporary licence can be issued while the firm builds its systems."
        ]
      },
      {
        "h": "The licensing process",
        "p": [
          "VARA has taken enforcement action against firms that operated without a licence and has required some applicants to modify their marketing and token listings. Firms in the DIFC are licensed by the Dubai Financial Services Authority instead, and firms in Abu Dhabi by the FSRA. The location and the client base decide which regulator applies."
        ]
      }
    ],
    "faq": [
      {
        "q": "What activities need a Dubai VARA licence?",
        "a": "Dubai's Virtual Assets Regulatory Authority licenses virtual asset activities in the Emirate of Dubai outside the DIFC. The licence covers activities such as exchange, brokerage, custody, transfer, lending and borrowing, and operating a virtual asset platform. A firm must apply for the specific activity category it intends to carry on and meet VARA's rulebooks on capital, conduct, AML and technology."
      },
      {
        "q": "Is a VARA licence valid across the UAE?",
        "a": "VARA licenses activity in Dubai outside DIFC. Other emirates and free zones have their own regulators, and Abu Dhabi's FSRA or ADGM has separate permissions."
      },
      {
        "q": "Can a company hold a VARA licence for more than one activity?",
        "a": "It can apply for several categories, but each activity has its own requirements and VARA may grant only the ones the firm shows it can operate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such…"
      },
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      }
    ]
  },
  {
    "slug": "crypto-reg-adgm-fsra-crypto-permission",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · UAE",
    "question": "How does Abu Dhabi's ADGM regulate crypto firms?",
    "shortQ": "The Financial Services Regulatory Authority of Abu Dhabi Global Market licenses virtual asset activities in ADGM. Firms can apply for permissions to deal in, operate a market for, provide custody of or advise on virtual assets, and they must meet capital, risk, AML and technology standards. ADGM has its own crypto rulebook and a public register, and a firm can use the ADGM entity to serve clients across the UAE and internationally.",
    "title": "ADGM FSRA Crypto Permissions Explained | AutoCat",
    "desc": "The Financial Services Regulatory Authority of Abu Dhabi Global Market licenses virtual asset activities in ADGM.",
    "keywords": "crypto reg adgm fsra crypto permission, regulation uae, dhabi adgm regulate",
    "lede": "ADGM is Abu Dhabi's international financial centre with its own English-law regulator. Crypto firms use it to gain a recognised licence in a common-law jurisdiction.",
    "short": [
      {
        "b": "FSRA permissions by activity.",
        "t": "Dealing, custody, advice and market operation are separate. ADGM is Abu Dhabi's international financial centre with its own English-law regulator."
      },
      {
        "b": "ADGM rulebook.",
        "t": "Capital, AML and technology standards apply."
      },
      {
        "b": "Public register.",
        "t": "Clients can check the firm's permissions."
      }
    ],
    "blocks": [
      {
        "h": "What the FSRA authorises",
        "p": [
          "The Abu Dhabi Global Market is a financial free zone with its own civil and commercial law and the FSRA as its regulator. Under the FSRA's virtual asset framework, a firm can be authorised for activities such as receiving and transmitting orders, dealing in virtual assets, providing custody, operating a multilateral trading facility, and advising or managing investments in virtual assets."
        ],
        "table": {
          "head": [
            "FSRA permission",
            "What it allows"
          ],
          "rows": [
            [
              "Dealing in virtual assets",
              "Buying and selling as principal or agent"
            ],
            [
              "Arranging deals",
              "Receiving and transmitting client orders"
            ],
            [
              "Providing custody",
              "Holding virtual assets for clients"
            ],
            [
              "Operating an MTF",
              "Running a virtual asset trading venue"
            ],
            [
              "Advising and managing",
              "Investment advice and discretionary management"
            ],
            [
              "Money services",
              "Payment and currency services tied to virtual assets"
            ]
          ]
        }
      },
      {
        "h": "The application and capital rules",
        "p": [
          "The applicant needs a commercial licence from ADGM, a detailed regulatory business plan, a capital base sized to the activity, fit-and-proper directors and a compliance and AML framework. The FSRA reviews technology and client-asset arrangements and applies its rules on marketing, custody and conduct. The regulator maintains a public register of authorised firms."
        ]
      },
      {
        "h": "How ADGM differs from VARA",
        "p": [
          "ADGM is a common-law jurisdiction with a well-developed financial court. It is attractive for institutional and custody businesses that want an English-law framework. Its permissions do not automatically cover Dubai mainland or the DIFC, and a firm that wants to serve UAE retail clients across emirates should check the other regulators' rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Abu Dhabi's ADGM regulate crypto firms?",
        "a": "The Financial Services Regulatory Authority of Abu Dhabi Global Market licenses virtual asset activities in ADGM. Firms can apply for permissions to deal in, operate a market for, provide custody of or advise on virtual assets, and they must meet capital, risk, AML and technology standards. ADGM has its own crypto rulebook and a public register, and a firm can use the ADGM entity to serve clients across the UAE and internationally."
      },
      {
        "q": "Can an ADGM firm passport into the rest of the UAE?",
        "a": "ADGM is a free zone with its own regime; passporting into the UAE mainland or other emirates is not automatic. The firm should check VARA, the Central Bank or SCA rules for its client base."
      },
      {
        "q": "Does the FSRA allow retail crypto trading?",
        "a": "The framework allows a range of clients, but the firm must meet the applicable conduct, appropriateness and marketing rules. Retail access depends on the permissions and products."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-stable-algorithmic-ust-collapse.html",
        "t": "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
        "d": "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When…"
      },
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?",
        "d": "Exchanges and stablecoin issuers screen on-chain funds for links to hacks, scams, sanctions or darknet markets, and a deposit that touches…"
      }
    ]
  },
  {
    "slug": "crypto-reg-uk-fca-cryptoasset-regime",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · UK",
    "question": "How does the UK FCA regulate cryptoasset businesses?",
    "shortQ": "UK cryptoasset businesses must be registered with the Financial Conduct Authority for anti-money-laundering purposes, and they must comply with the financial-promotion rules for crypto ads. The UK has been building a wider licensing regime for crypto asset services under the Financial Services and Markets Act, so a firm should check whether its activity now needs authorisation beyond the AML registration. Unregistered firms cannot lawfully carry on the regulated crypto business in the UK.",
    "title": "UK FCA Cryptoasset Regulation and Registration | AutoCat",
    "desc": "UK cryptoasset businesses must be registered with the Financial Conduct Authority for anti-money-laundering purposes, and they must comply with the financial-promotion rules for crypto ads.",
    "keywords": "crypto reg uk fca cryptoasset regime, regulation uk, regulate cryptoasset businesses",
    "lede": "The UK came to crypto through the AML gate first, then added financial-promotion rules. A full conduct regime under FSMA is the next step.",
    "short": [
      {
        "b": "AML registration first.",
        "t": "Cryptoasset firms must register with the FCA before trading. The UK came to crypto through the AML gate first, then added financial-promotion rules."
      },
      {
        "b": "Financial promotions apply.",
        "t": "Crypto ads need warnings, cooling-off and fair presentation."
      },
      {
        "b": "A broader FSMA regime is coming.",
        "t": "Check whether the activity needs full authorisation."
      }
    ],
    "blocks": [
      {
        "h": "The AML registration regime",
        "p": [
          "Since 2020 the FCA has required cryptoasset businesses in the UK to register under the Money Laundering Regulations. The registration covers the firm's AML controls, its owners and its senior management, and the FCA rejects firms that do not show adequate money-laundering controls. A registered firm remains subject to the FCA's supervision and can be removed from the register for breaches."
        ],
        "table": {
          "head": [
            "UK requirement",
            "Current status"
          ],
          "rows": [
            [
              "AML registration",
              "Required for cryptoasset businesses"
            ],
            [
              "Financial promotions",
              "Crypto ads must follow FCA rules"
            ],
            [
              "Consumer duty",
              "Applies to authorised firms; extends with the new regime"
            ],
            [
              "Wider crypto licence",
              "Being introduced under FSMA"
            ],
            [
              "Stablecoin regulation",
              "Part of the new regime, with Bank of England involvement"
            ]
          ]
        }
      },
      {
        "h": "Financial promotion rules",
        "p": [
          "In October 2023 the FCA extended its financial-promotion rules to cryptoassets. A promotion must be made or approved by an authorised person, include a clear risk warning, be fair, clear and not misleading, and give first-time investors a 24-hour cooling-off period. Illegal promotions can lead to enforcement and the FCA publishes warnings about unauthorised firms."
        ]
      },
      {
        "h": "The move to a full crypto regime",
        "p": [
          "The UK government has been legislating a wider crypto asset regime under the Financial Services and Markets Act to cover trading, custody and stablecoins. The FCA has published consultation papers on the future regime. A firm should map its activities against both the current AML registration and the incoming authorisation requirements before launch."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the UK FCA regulate cryptoasset businesses?",
        "a": "UK cryptoasset businesses must be registered with the Financial Conduct Authority for anti-money-laundering purposes, and they must comply with the financial-promotion rules for crypto ads. The UK has been building a wider licensing regime for crypto asset services under the Financial Services and Markets Act, so a firm should check whether its activity now needs authorisation beyond the AML registration. Unregistered firms cannot lawfully carry on the regulated crypto business in the UK."
      },
      {
        "q": "Is FCA AML registration the same as a crypto licence?",
        "a": "Not a full conduct licence. It is an anti-money-laundering registration that allows the firm to carry on its business. The wider FSMA authorisation regime adds conduct and prudential standards."
      },
      {
        "q": "Can a UK crypto firm approve its own ads?",
        "a": "A firm authorised by the FCA can communicate its own financial promotions. An unregistered crypto firm generally needs an authorised person to approve the promotion, subject to the rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
        "d": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and…"
      },
      {
        "h": "/qa/crypto-sec-public-wifi-exchange-login.html",
        "t": "Is it safe to log in to my crypto exchange on public Wi-Fi?",
        "d": "Modern HTTPS makes passive eavesdropping on public Wi-Fi much harder than old warnings suggest, but a rogue hotspot, fake login portal…"
      },
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "Is SMS 2FA safe for a crypto exchange account?",
        "d": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays…"
      }
    ]
  },
  {
    "slug": "crypto-reg-uk-financial-promotion-crypto-ads",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · UK",
    "question": "What must UK crypto ads include to comply with FCA rules?",
    "shortQ": "A crypto ad aimed at UK consumers must be fair, clear and not misleading, include the prescribed risk warning, state that crypto is unregulated and can lose value, and not offer incentives such as refer-a-friend bonuses or a new-joiner bonus. A first-time investor must have a cooling-off period before completing a purchase. The promotion must be communicated or approved by an FCA-authorised person.",
    "title": "UK FCA Crypto Ad Rules: Risk Warning and Cooling-Off | AutoCat",
    "desc": "A crypto ad aimed at UK consumers must be fair, clear and not misleading, include the prescribed risk warning, state that crypto is unregulated and can lose value, and not offer incentives such as…",
    "keywords": "crypto reg uk financial promotion crypto ads, regulation uk, crypto include comply",
    "lede": "The UK treats a crypto ad like a risky investment promotion. The warning, the cooling-off period and the ban on incentives are the three things the FCA checks first.",
    "short": [
      {
        "b": "Risk warning required.",
        "t": "The ad must say crypto is high risk and unregulated. The UK treats a crypto ad like a risky investment promotion."
      },
      {
        "b": "No incentives.",
        "t": "Referral and join bonuses are banned in promotions."
      },
      {
        "b": "Cooling-off period.",
        "t": "First-time buyers wait 24 hours before investing."
      }
    ],
    "blocks": [
      {
        "h": "The promotion rules",
        "p": [
          "The FCA's financial-promotion rules for cryptoassets took effect on 8 October 2023. A promotion must be fair, clear and not misleading, and must carry the prescribed risk warning. The firm must show the warning prominently and not bury it in small print. It must also tell consumers that cryptoassets are unregulated in the UK and that the value can fall."
        ],
        "table": {
          "head": [
            "Rule",
            "What the ad must do"
          ],
          "rows": [
            [
              "Risk warning",
              "Prescribed wording, prominent and legible"
            ],
            [
              "Fair and clear",
              "No misleading past-performance claims or guarantees"
            ],
            [
              "Regulation statement",
              "State that crypto is unregulated in the UK"
            ],
            [
              "Incentives",
              "No referral, bonus or discount offers"
            ],
            [
              "Cooling-off",
              "24-hour pause for first-time investors"
            ],
            [
              "Approval",
              "Made or approved by an authorised person"
            ],
            [
              "Record keeping",
              "Keep evidence of approval and the ad content"
            ]
          ]
        }
      },
      {
        "h": "What is banned",
        "p": [
          "The rules ban incentives to invest, including refer-a-friend bonuses, cashback and time-limited discounts. A firm must give first-time investors a 24-hour cooling-off period before they can complete an investment after receiving a promotion. The firm also has to carry out appropriateness checks for certain products."
        ]
      },
      {
        "h": "Who can approve an ad",
        "p": [
          "Only an FCA-authorised firm can communicate a financial promotion, or an unauthorised firm can have its promotion approved by an authorised firm. The FCA has warned about illegal crypto ads on social media and has published lists of non-compliant firms. Influencers and affiliates must follow the same rules when promoting on a UK firm's behalf."
        ]
      }
    ],
    "faq": [
      {
        "q": "What must UK crypto ads include to comply with FCA rules?",
        "a": "A crypto ad aimed at UK consumers must be fair, clear and not misleading, include the prescribed risk warning, state that crypto is unregulated and can lose value, and not offer incentives such as refer-a-friend bonuses or a new-joiner bonus. A first-time investor must have a cooling-off period before completing a purchase. The promotion must be communicated or approved by an FCA-authorised person."
      },
      {
        "q": "Can a UK crypto influencer post an ad for a token without disclosure?",
        "a": "No. The promotion rules apply to social media and influencer content. A paid post must be clearly marked and comply with the same warnings and incentives ban."
      },
      {
        "q": "Does the 24-hour cooling-off apply to every trade?",
        "a": "It applies to first-time investors after receiving a direct offer promotion. A firm must not let a new customer bypass the pause by re-registering or using another account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-sec-exchange-new-device-login-alert.html",
        "t": "I got a 'new device login' alert from my exchange — is it me or an attacker?",
        "d": "Open the exchange app and read the login history for the exact time, location and device: if it matches your own login or a VPN changing…"
      },
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      }
    ]
  },
  {
    "slug": "crypto-reg-japan-psa-crypto-exchange-licence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Japan",
    "question": "What licence does a Japanese crypto exchange need?",
    "shortQ": "A Japanese crypto exchange must register as a crypto-asset exchange service provider with the Financial Services Agency under the Payment Services Act. Registration requires a domestic entity, a sound management structure, a risk-management system, user-asset protection with cold storage of most assets, AML and user-protection measures. The firm must also join a certified self-regulatory body and follow its listing and conduct rules.",
    "title": "Japan Crypto Exchange Licence: Payment Services Act | AutoCat",
    "desc": "A Japanese crypto exchange must register as a crypto-asset exchange service provider with the Financial Services Agency under the Payment Services Act.",
    "keywords": "crypto reg japan psa crypto exchange licence, regulation japan, licence japanese crypto",
    "lede": "Japan introduced a registration system for crypto exchanges in 2017 after the Mt Gox and Coincheck losses. The FSA's register is the gate for serving Japanese residents.",
    "short": [
      {
        "b": "FSA registration.",
        "t": "A crypto-asset exchange service provider must be registered. Japan introduced a registration system for crypto exchanges in 2017 after the Mt Gox and Coincheck losses."
      },
      {
        "b": "Domestic entity and controls.",
        "t": "Management, risk and asset-protection systems are reviewed."
      },
      {
        "b": "Self-regulatory organisation.",
        "t": "The firm must join an authorised industry body."
      }
    ],
    "blocks": [
      {
        "h": "What registration requires",
        "p": [
          "Japan's Payment Services Act treats a business that buys and sells crypto-assets or acts as an intermediary as a crypto-asset exchange service provider. The provider must register with the Financial Services Agency through the local finance bureau. Operating without registration is a criminal offence and unregistered foreign platforms are blocked."
        ],
        "table": {
          "head": [
            "Japanese rule",
            "Requirement"
          ],
          "rows": [
            [
              "Registration",
              "FSA crypto-asset exchange service provider"
            ],
            [
              "Entity",
              "Domestic corporation with local management"
            ],
            [
              "Cold storage",
              "At least 95% of customer crypto offline"
            ],
            [
              "Segregation",
              "Customer assets managed separately from the firm's"
            ],
            [
              "AML",
              "KYC, suspicious transaction reports and travel-rule data"
            ],
            [
              "Self-regulatory",
              "Membership in a certified association"
            ],
            [
              "Listing",
              "Token review under exchange and association rules"
            ]
          ]
        }
      },
      {
        "h": "Asset protection rules",
        "p": [
          "The registration review covers the firm's governance, its AML and KYC programme, the segregation of customer assets, the maintenance of at least 95 percent of customer crypto in cold storage, an exchange's internal rules and its business continuity. The firm must also belong to a certified crypto-asset association and comply with its self-regulatory rules on token review and market conduct."
        ]
      },
      {
        "h": "Self-regulatory and listing rules",
        "p": [
          "A listed token must pass the exchange's own review and the association's guidelines. The exchange has to disclose fees, spreads and risks and respond to complaints. The FSA can inspect the exchange and order improvements, and repeated breaches can lead to suspension or revocation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What licence does a Japanese crypto exchange need?",
        "a": "A Japanese crypto exchange must register as a crypto-asset exchange service provider with the Financial Services Agency under the Payment Services Act. Registration requires a domestic entity, a sound management structure, a risk-management system, user-asset protection with cold storage of most assets, AML and user-protection measures. The firm must also join a certified self-regulatory body and follow its listing and conduct rules."
      },
      {
        "q": "Can a foreign exchange serve Japanese residents without FSA registration?",
        "a": "No. Providing crypto exchange services to Japanese residents without registration is unlawful, and the FSA can request blocks and issue warnings about unregistered sites."
      },
      {
        "q": "Does Japan have a separate tax rule for crypto?",
        "a": "Tax is separate from the FSA licence. Japanese tax treatment has been moving toward a separate 20 percent rate in recent reforms, but the licensing regime is set by the Payment Services Act."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
        "d": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and…"
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to…"
      }
    ]
  },
  {
    "slug": "crypto-reg-japan-fiea-token-securities",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Japan",
    "question": "When is a Japanese token treated as a security under FIEA?",
    "shortQ": "Japan's Financial Instruments and Exchange Act (FIEA) applies when a token gives the holder an investment right, such as a share of profits, a claim on a fund or a bond-like payout. A pure payment or utility token registered under the Payment Services Act sits outside FIEA, but a security-type token needs FIEA disclosure and a licensed intermediary. Japan has been moving more crypto products toward the FIEA framework, so classification should be checked before a sale to Japanese investors.",
    "title": "Japan FIEA: When a Token Is a Security | AutoCat",
    "desc": "Japan's Financial Instruments and Exchange Act (FIEA) applies when a token gives the holder an investment right, such as a share of profits, a claim on a fund or a bond-like payout.",
    "keywords": "crypto reg japan fiea token securities, regulation japan, japanese token treated",
    "lede": "Japan has two crypto gates: the Payment Services Act for exchange business, and the FIEA for investment products. A token with a profit right crosses into the securities side.",
    "short": [
      {
        "b": "Investment rights go to FIEA.",
        "t": "Profit shares, fund interests and bond-like tokens are securities."
      },
      {
        "b": "Payment tokens stay under PSA.",
        "t": "Exchange registration governs ordinary crypto-asset trading."
      },
      {
        "b": "The line is moving.",
        "t": "Reforms have brought more crypto products into the financial-instruments regime."
      }
    ],
    "blocks": [
      {
        "h": "The FIEA test for a token",
        "p": [
          "Japan's FIEA regulates securities and financial instruments. A token that represents an interest in a fund, a share of a business's profits, a bond or a derivative is assessed as a security. Selling it to Japanese investors requires the right registration and a disclosure document, and the intermediary needs a financial instruments business licence."
        ],
        "table": {
          "head": [
            "Token right",
            "Main Japanese regime"
          ],
          "rows": [
            [
              "Purely a payment or utility token",
              "Payment Services Act exchange registration"
            ],
            [
              "Share of profits or revenue",
              "FIEA security"
            ],
            [
              "Interest in an investment fund",
              "FIEA fund rules"
            ],
            [
              "Bond-like payout",
              "FIEA"
            ],
            [
              "Derivative referencing a crypto price",
              "FIEA derivatives rules"
            ],
            [
              "Tokenised deposit or electronic money",
              "Banking or funds-transfer rules"
            ]
          ]
        }
      },
      {
        "h": "Where the Payment Services Act stops",
        "p": [
          "A crypto-asset that functions as a payment or utility token and is traded on a registered crypto exchange is regulated under the Payment Services Act instead. That route covers spot exchange and custody but not investment promises. A project that markets its token as an investment can pull the token into the securities regime even if the code is the same."
        ]
      },
      {
        "h": "The reform direction",
        "p": [
          "Japan's financial authorities have debated and advanced reforms to bring crypto-assets into the FIEA framework, with changes to disclosure, insider-trading rules and taxation. The detail and timing depend on the legislation in force, so a Japanese launch should be reviewed with local counsel against the current FIEA and PSA texts."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is a Japanese token treated as a security under FIEA?",
        "a": "Japan's Financial Instruments and Exchange Act (FIEA) applies when a token gives the holder an investment right, such as a share of profits, a claim on a fund or a bond-like payout. A pure payment or utility token registered under the Payment Services Act sits outside FIEA, but a security-type token needs FIEA disclosure and a licensed intermediary. Japan has been moving more crypto products toward the FIEA framework, so classification should be checked before a sale to Japanese investors."
      },
      {
        "q": "Does a Japanese crypto exchange licence cover selling security tokens?",
        "a": "No. The Payment Services Act registration covers crypto-asset exchange services. Selling a security token requires the financial instruments licence and the applicable disclosure."
      },
      {
        "q": "Is Japan changing crypto tax to 20 percent?",
        "a": "Japan has moved toward a separate 20 percent tax rate on crypto gains in recent reform plans. Tax is separate from whether the token is a security or a payment token."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
        "d": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "Should I use a separate email address for my crypto exchange accounts?",
        "d": "Yes: your email is the reset path for every exchange login, so using a dedicated address — or a per-service alias for each exchange —…"
      }
    ]
  },
  {
    "slug": "crypto-reg-japan-travel-rule-self-hosted",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Japan",
    "question": "How does Japan's Travel Rule handle transfers to self-hosted wallets?",
    "shortQ": "Japan requires a registered crypto-asset exchange to send originator and beneficiary information with transfers to another exchange and to verify the information it receives. For a transfer to or from a self-hosted wallet, the exchange must confirm the identity and ownership of the wallet, for example through a signed message, a test transfer or a reliable third-party check. If it cannot confirm ownership, it may refuse the transfer.",
    "title": "Japan Travel Rule and Self-Hosted Wallets | AutoCat",
    "desc": "Japan requires a registered crypto-asset exchange to send originator and beneficiary information with transfers to another exchange and to verify the information it receives.",
    "keywords": "crypto reg japan travel rule self hosted, regulation japan, japan travel rule",
    "lede": "Japan's crypto exchanges apply the Travel Rule through their industry association, including for personal wallets. The rule asks who owns the external address before a large transfer goes out.",
    "short": [
      {
        "b": "Exchange-to-exchange data.",
        "t": "Sender and receiver information travels with the transfer. Japan's crypto exchanges apply the Travel Rule through their industry association, including for personal wallets."
      },
      {
        "b": "Self-hosted wallets verified.",
        "t": "The exchange confirms the client owns the external address."
      },
      {
        "b": "Refusal permitted.",
        "t": "An unverified transfer can be declined."
      }
    ],
    "blocks": [
      {
        "h": "Japan's Travel Rule framework",
        "p": [
          "Japan implemented the FATF Travel Rule for crypto-assets through the Payment Services Act and the guidelines of the JVCEA, the certified self-regulatory association. A registered crypto-asset exchange service provider must confirm the originator and beneficiary information on transfers and share it with the counterpart exchange, with a threshold for small transfers where the rules allow."
        ],
        "table": {
          "head": [
            "Transfer",
            "Exchange check"
          ],
          "rows": [
            [
              "Exchange to exchange",
              "Originator and beneficiary data sent and verified"
            ],
            [
              "Exchange to own self-hosted wallet",
              "Ownership proof or test transfer"
            ],
            [
              "Self-hosted wallet to exchange",
              "Originator identity and wallet control check"
            ],
            [
              "Third-party wallet",
              "Additional source-of-funds review"
            ],
            [
              "Unknown external wallet",
              "Refused or heavily limited"
            ]
          ]
        }
      },
      {
        "h": "Verifying self-hosted wallets",
        "p": [
          "For transfers involving a self-hosted wallet, the exchange cannot rely on another regulated provider's data. It must take reasonable steps to confirm that the customer controls the address or that the recipient is known. Common methods include a signed message from the wallet, a small test transfer, a screenshot of the wallet balance combined with other evidence, or an ownership attestation."
        ]
      },
      {
        "h": "What a customer should prepare",
        "p": [
          "Exchanges publish which method they accept and may limit the amount that can move to an unverified address. A customer who regularly moves between an exchange and their own hardware wallet should keep the wallet able to sign messages and keep records of the ownership proof."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Japan's Travel Rule handle transfers to self-hosted wallets?",
        "a": "Japan requires a registered crypto-asset exchange to send originator and beneficiary information with transfers to another exchange and to verify the information it receives. For a transfer to or from a self-hosted wallet, the exchange must confirm the identity and ownership of the wallet, for example through a signed message, a test transfer or a reliable third-party check. If it cannot confirm ownership, it may refuse the transfer."
      },
      {
        "q": "Does Japan ban transfers to personal wallets?",
        "a": "No. Self-custody is permitted, but an exchange must verify that the customer controls the address. Without reasonable verification the exchange can refuse the transfer."
      },
      {
        "q": "What evidence is accepted as wallet ownership proof?",
        "a": "A signed message from the address, a small test transfer or another reliable method. Each exchange publishes its accepted method, so check before sending."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      }
    ]
  },
  {
    "slug": "crypto-reg-switzerland-finma-vasp-licence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Switzerland",
    "question": "When does a Swiss crypto business need FINMA authorisation?",
    "shortQ": "A Swiss business that provides crypto services to clients may need authorisation from FINMA. Persons who act as a financial institution and accept or hold virtual assets for clients must be authorised as a VASP under the Anti-Money Laundering Act. Trading, custody, a crypto exchange or a collective investment may also require a FINMA banking, securities firm or fund licence. A purely technical service provider is outside the perimeter.",
    "title": "Switzerland FINMA Crypto Licence and VASP Rules | AutoCat",
    "desc": "A Swiss business that provides crypto services to clients may need authorisation from FINMA.",
    "keywords": "crypto reg switzerland finma vasp licence, regulation switzerland, swiss crypto business",
    "lede": "Switzerland regulates crypto through existing financial-institution licences rather than a standalone crypto law. The question is whether the business is a financial intermediary under supervison.",
    "short": [
      {
        "b": "VASP authorisation.",
        "t": "Holding or transferring virtual assets for clients requires a FINMA licence."
      },
      {
        "b": "Activity-based categories.",
        "t": "Trading, custody and fund products sit under different licences."
      },
      {
        "b": "Bank or securities firm.",
        "t": "Large-scale trading or deposits may need a fuller banking licence."
      }
    ],
    "blocks": [
      {
        "h": "The VASP category",
        "p": [
          "Switzerland's Anti-Money Laundering Act was amended in 2020 to cover virtual asset service providers. A person that provides virtual asset services in Switzerland and acts as a financial intermediary must obtain a FINMA authorisation as a VASP. The licence is a financial-institution authorisation with AML, governance and capital requirements."
        ],
        "table": {
          "head": [
            "Swiss activity",
            "Typical licence"
          ],
          "rows": [
            [
              "Custody or transfer of virtual assets for clients",
              "VASP authorisation under AMLA"
            ],
            [
              "Operating an exchange with fiat deposits",
              "Bank or securities firm licence or VASP depending on model"
            ],
            [
              "Token issuance and distribution",
              "Financial market law analysis; prospectus rules"
            ],
            [
              "Crypto fund or collective investment",
              "Fund manager authorisation"
            ],
            [
              "Pure software provider with no client assets",
              "May fall outside FINMA licensing"
            ]
          ]
        }
      },
      {
        "h": "Other FINMA licence types",
        "p": [
          "Depending on the activity a firm may need a banking licence, a securities firm licence or a collective investment scheme authorisation. A crypto exchange that holds client cash alongside crypto may need a bank or securities firm licence; a pure custody provider may fit the VASP category. Token issuance and fund products are assessed under Swiss securities and financial-market law."
        ]
      },
      {
        "h": "What a Swiss application needs",
        "p": [
          "The application covers the business plan, ownership, directors' fitness, AML and KYC processes, the custody and asset-segregation model, outsourcing and IT risk. FINMA's review takes several months to over a year, and the firm must be ready for an audit of its AML and client-asset controls."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does a Swiss crypto business need FINMA authorisation?",
        "a": "A Swiss business that provides crypto services to clients may need authorisation from FINMA. Persons who act as a financial institution and accept or hold virtual assets for clients must be authorised as a VASP under the Anti-Money Laundering Act. Trading, custody, a crypto exchange or a collective investment may also require a FINMA banking, securities firm or fund licence. A purely technical service provider is outside the perimeter."
      },
      {
        "q": "Is a Swiss VASP licence the same as a crypto exchange licence?",
        "a": "The VASP authorisation covers financial intermediation in virtual assets. An exchange with a broader banking or deposit model may need a bank or securities firm licence as well."
      },
      {
        "q": "Can a Swiss firm passport its VASP licence to the EU?",
        "a": "No. Switzerland is outside the EU single market. A Swiss firm serving EU clients needs a MiCA authorisation or the narrow reverse-solicitation route."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      }
    ]
  },
  {
    "slug": "crypto-reg-switzerland-dlt-act-licence",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Switzerland",
    "question": "What does Switzerland's DLT Act change for crypto trading venues and custody?",
    "shortQ": "Switzerland's DLT Act, in force since 1 August 2021, created ledger-based securities, a new DLT trading facility licence for token trading venues and explicit rules that let crypto assets held in custody be segregated from the intermediary's bankruptcy estate. A DLT trading facility can trade tokenised securities and crypto with the appropriate FINMA licence and rules on settlement and investor protection.",
    "title": "Swiss DLT Act: DLT Trading Facility and Segregation | AutoCat",
    "desc": "Switzerland's DLT Act, in force since 1 August 2021, created ledger-based securities, a new DLT trading facility licence for token trading venues and explicit rules that let crypto assets held in…",
    "keywords": "crypto reg switzerland dlt act licence, regulation switzerland, switzerland change crypto",
    "lede": "The DLT Act is Switzerland's legal foundation for tokenised securities and regulated crypto venues. Its most important practical effect is making client crypto recoverable in an insolvency.",
    "short": [
      {
        "b": "Ledger-based securities.",
        "t": "Tokenised rights can be issued and transferred on-chain under Swiss law."
      },
      {
        "b": "DLT trading facility licence.",
        "t": "A new FINMA licence for token trading venues."
      },
      {
        "b": "Bankruptcy segregation.",
        "t": "Client crypto held by a licensed custodian can sit outside the estate."
      }
    ],
    "blocks": [
      {
        "h": "What the DLT Act created",
        "p": [
          "The DLT Act amended Swiss law to recognise ledger-based securities and to create a DLT trading facility licence. A DLT trading facility is a regulated venue where tokenised securities and crypto can be traded, settled and cleared under FINMA supervision. The facility can admit participants and set its own rules, with FINMA approving the licensing conditions."
        ],
        "table": {
          "head": [
            "DLT Act element",
            "Practical effect"
          ],
          "rows": [
            [
              "Ledger-based securities",
              "Tokenised bond or equity can be issued on-chain"
            ],
            [
              "DLT trading facility",
              "Separate FINMA licence for a token trading venue"
            ],
            [
              "Bankruptcy segregation",
              "Client crypto excluded from the firm's estate"
            ],
            [
              "Licensed custodian",
              "Segregation recognised for authorised institutions"
            ],
            [
              "Unlicensed custody",
              "No automatic insolvency protection"
            ]
          ]
        }
      },
      {
        "h": "The DLT trading facility",
        "p": [
          "Issuers can use ledger-based securities to represent bonds, shares and other rights on a distributed ledger with the same legal effect as a traditional security. The law also addresses the transfer of tokenised claims and the protection of holders in insolvency."
        ]
      },
      {
        "h": "Bankruptcy protection for custodied crypto",
        "p": [
          "For custody, the DLT Act clarified that a licensed intermediary holding crypto on behalf of clients can segregate those assets from its own bankruptcy estate. The change is important because it lets Swiss custodians offer client-asset protection comparable to securities custody."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Switzerland's DLT Act change for crypto trading venues and custody?",
        "a": "Switzerland's DLT Act, in force since 1 August 2021, created ledger-based securities, a new DLT trading facility licence for token trading venues and explicit rules that let crypto assets held in custody be segregated from the intermediary's bankruptcy estate. A DLT trading facility can trade tokenised securities and crypto with the appropriate FINMA licence and rules on settlement and investor protection."
      },
      {
        "q": "Is a DLT trading facility the same as a crypto exchange?",
        "a": "A DLT trading facility is a FINMA-licensed venue that can trade tokenised securities and crypto. A simpler crypto exchange may be licensed as a securities firm or VASP instead."
      },
      {
        "q": "Does the DLT Act protect my crypto if I use an unlicensed Swiss custodian?",
        "a": "No. The bankruptcy segregation protection is tied to licensed intermediaries. An unlicensed holder can leave clients as unsecured creditors."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "How do I read an exchange's proof of reserves and Merkle tree report?",
        "d": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many…"
      }
    ]
  },
  {
    "slug": "crypto-reg-australia-asic-crypto-asset-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Australia",
    "question": "What licence does an Australian crypto exchange need?",
    "shortQ": "An Australian business that offers crypto products to clients may need an Australian Financial Services licence from ASIC if the product is a financial product, and must be registered with AUSTRAC as a digital currency exchange if it provides exchange services. ASIC applies the existing financial-services law to crypto assets and has issued a guidance framework for platforms, custodians and brokers. Australia has been introducing a dedicated crypto platform regime, so check the current law.",
    "title": "Australia ASIC Crypto Rules and AUSTRAC Registration | AutoCat",
    "desc": "An Australian business that offers crypto products to clients may need an Australian Financial Services licence from ASIC if the product is a financial product, and must be registered with AUSTRAC…",
    "keywords": "crypto reg australia asic crypto asset rules, regulation australia, licence australian crypto",
    "lede": "Australia uses its financial-services and AML laws rather than a single crypto statute. An exchange can need both an AFSL and an AUSTRAC registration.",
    "short": [
      {
        "b": "AFSL for financial products.",
        "t": "Crypto products that are financial products need ASIC licensing."
      },
      {
        "b": "AUSTRAC registration.",
        "t": "Digital currency exchange providers must register."
      },
      {
        "b": "A new platform regime.",
        "t": "Australia has been legislating a dedicated crypto platform framework."
      }
    ],
    "blocks": [
      {
        "h": "The AFSL question",
        "p": [
          "The Australian Securities and Investments Commission (ASIC) regulates financial products and services under the Corporations Act. Its guidance says crypto assets can be financial products depending on the rights they give, such as a share, a managed investment or a derivative. A business that deals, advises on or operates a market in those products needs an AFSL."
        ],
        "table": {
          "head": [
            "Australian activity",
            "Requirement"
          ],
          "rows": [
            [
              "Exchange crypto for fiat",
              "AUSTRAC digital currency exchange registration"
            ],
            [
              "Offer shares or managed crypto funds",
              "AFSL and disclosure"
            ],
            [
              "Crypto derivatives",
              "AFSL and derivatives rules"
            ],
            [
              "Custody for clients",
              "ASIC guidance plus AUSTRAC; incoming platform rules"
            ],
            [
              "Pure wallet software",
              "May be outside licensing if no client funds controlled"
            ]
          ]
        }
      },
      {
        "h": "AUSTRAC registration",
        "p": [
          "Separately, AUSTRAC registers digital currency exchange providers under the Anti-Money Laundering and Counter-Terrorism Financing Act. An Australian exchange must register before offering exchange services, appoint an AML compliance officer and meet customer verification and reporting obligations."
        ]
      },
      {
        "h": "The incoming crypto platform rules",
        "p": [
          "The Australian government has been building a dedicated regime for crypto asset platforms, including custody and platform obligations, to sit alongside the existing AFSL and AUSTRAC rules. The timing of the new law and its interaction with ASIC guidance should be checked with local counsel before a launch."
        ]
      }
    ],
    "faq": [
      {
        "q": "What licence does an Australian crypto exchange need?",
        "a": "An Australian business that offers crypto products to clients may need an Australian Financial Services licence from ASIC if the product is a financial product, and must be registered with AUSTRAC as a digital currency exchange if it provides exchange services. ASIC applies the existing financial-services law to crypto assets and has issued a guidance framework for platforms, custodians and brokers. Australia has been introducing a dedicated crypto platform regime, so check the current law."
      },
      {
        "q": "Is AUSTRAC registration enough to run an Australian exchange?",
        "a": "It covers AML, not securities or financial-product law. If the exchange offers a financial product or operates a market, an AFSL may also be required."
      },
      {
        "q": "Does ASIC treat Bitcoin as a financial product?",
        "a": "Bitcoin alone is generally not a financial product, but a product that references Bitcoin, such as a derivative or a managed fund, can be."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      },
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      }
    ]
  },
  {
    "slug": "crypto-reg-canada-fintrac-vasp-registration",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Canada",
    "question": "What does FINTRAC require of a Canadian crypto firm?",
    "shortQ": "A Canadian virtual currency dealer or money services business must be registered with FINTRAC, including a foreign firm that directs services at persons in Canada. The firm must have a compliance programme, verify clients, keep records, report suspicious and large-cash transactions and submit travel-rule information for transfers. Operating an unregistered business is a criminal offence.",
    "title": "Canada FINTRAC VASP Registration and Travel Rule | AutoCat",
    "desc": "A Canadian virtual currency dealer or money services business must be registered with FINTRAC, including a foreign firm that directs services at persons in Canada.",
    "keywords": "crypto reg canada fintrac vasp registration, regulation canada, fintrac require canadian",
    "lede": "Canada's FINTRAC registration is the mandatory gate for anyone dealing in virtual currency for the public, whether located in Canada or abroad with Canadian customers.",
    "short": [
      {
        "b": "Register with FINTRAC.",
        "t": "Dealers and foreign VASPs serving Canadians must register. Canada's FINTRAC registration is the mandatory gate for anyone dealing in virtual currency for the public, whether located in Canada or abroad with Canadian customers."
      },
      {
        "b": "Compliance programme.",
        "t": "KYC, records, reporting and a named compliance officer."
      },
      {
        "b": "Travel Rule.",
        "t": "Originator and beneficiary data travel with crypto transfers."
      }
    ],
    "blocks": [
      {
        "h": "Who must register",
        "p": [
          "Under Canada's Proceeds of Crime (Money Laundering) and Terrorist Financing Act, a person who deals in virtual currency, transfers it or acts as an intermediary must register with FINTRAC as a money services business. The registration also catches a foreign virtual currency dealer that has a place of business in Canada or directs services at persons in Canada."
        ],
        "table": {
          "head": [
            "FINTRAC duty",
            "Requirement"
          ],
          "rows": [
            [
              "Registration",
              "Registered MSB/VASP, including foreign firms serving Canadians"
            ],
            [
              "Compliance officer",
              "A named person responsible for the programme"
            ],
            [
              "KYC",
              "Identity verification for clients"
            ],
            [
              "Reporting",
              "Suspicious, terrorist property and large cash transactions"
            ],
            [
              "Record keeping",
              "At least five years"
            ],
            [
              "Travel Rule",
              "Originator and beneficiary information on transfers"
            ]
          ]
        }
      },
      {
        "h": "Compliance duties",
        "p": [
          "A registered firm must appoint a compliance officer, write a risk-based compliance programme, verify the identity of clients, keep records for at least five years and report suspicious transactions, terrorist-property transactions and large cash transactions. The agency inspects and can revoke registration for serious non-compliance."
        ]
      },
      {
        "h": "Travel Rule and reporting",
        "p": [
          "Since 2020 the Travel Rule applies to virtual currency transfers. The sending firm must obtain and record the originator's information and the beneficiary's information, and must send it to the receiving entity. FINTRAC published detailed expectations for what information is required and how it should be transmitted."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does FINTRAC require of a Canadian crypto firm?",
        "a": "A Canadian virtual currency dealer or money services business must be registered with FINTRAC, including a foreign firm that directs services at persons in Canada. The firm must have a compliance programme, verify clients, keep records, report suspicious and large-cash transactions and submit travel-rule information for transfers. Operating an unregistered business is a criminal offence."
      },
      {
        "q": "Does a foreign crypto exchange with Canadian customers need FINTRAC registration?",
        "a": "Yes, if it directs services at persons in Canada. The registration is foreign-facing and can be refused if the firm does not show a Canadian compliance programme."
      },
      {
        "q": "What is the penalty for unregistered operation?",
        "a": "Operating an unregistered money services business is a criminal offence with fines and imprisonment. FINTRAC can also impose administrative penalties on registered firms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      }
    ]
  },
  {
    "slug": "crypto-reg-india-fiu-vasp-reporting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · India",
    "question": "What does India require of crypto exchanges under FIU-IND?",
    "shortQ": "India treats virtual digital asset service providers as reporting entities under the Prevention of Money Laundering Act. A crypto exchange or broker serving Indian users must register with the Financial Intelligence Unit-India, appoint a designated director, perform customer due diligence, keep records and file suspicious transaction reports. The income-tax and tax-deducted-at-source rules on virtual digital assets apply separately.",
    "title": "India FIU-IND Registration for Crypto Exchanges | AutoCat",
    "desc": "India treats virtual digital asset service providers as reporting entities under the Prevention of Money Laundering Act.",
    "keywords": "crypto reg india fiu vasp reporting, regulation india, india require crypto",
    "lede": "India chose to bring crypto platforms into the existing anti-money-laundering regime. The FIU-IND registration is what separates a compliant Indian platform from an offshore one.",
    "short": [
      {
        "b": "FIU-IND reporting entity.",
        "t": "VDA service providers must register and report. India chose to bring crypto platforms into the existing anti-money-laundering regime."
      },
      {
        "b": "AML programme.",
        "t": "Customer identification, records and suspicious-transaction reports."
      },
      {
        "b": "Separate tax rules.",
        "t": "A 30 percent tax and 1 percent TDS apply to VDA transfers."
      }
    ],
    "blocks": [
      {
        "h": "The PMLA amendment",
        "p": [
          "In March 2023 India's Finance Ministry notified virtual digital asset service providers as reporting entities under the Prevention of Money Laundering Act. A business that exchanges virtual digital assets for fiat, exchanges one virtual asset for another, transfers, safekeeps or administers them, or participates in issuing them, must register with FIU-IND."
        ],
        "table": {
          "head": [
            "Indian duty",
            "Requirement"
          ],
          "rows": [
            [
              "Registration",
              "FIU-IND reporting entity"
            ],
            [
              "Officer",
              "Designated director for AML compliance"
            ],
            [
              "KYC",
              "Client due diligence and beneficial ownership"
            ],
            [
              "Reporting",
              "Suspicious and cross-border transaction reports"
            ],
            [
              "Record keeping",
              "Five years"
            ],
            [
              "Tax",
              "30 percent on VDA gains and 1 percent TDS"
            ]
          ]
        }
      },
      {
        "h": "Registration and reporting duties",
        "p": [
          "A registered provider must appoint a designated director, adopt a client due-diligence programme, verify customers, keep records for five years and report suspicious and cross-border transactions. FIU-IND has issued show-cause notices to offshore exchanges serving Indian users without registration and blocked their websites."
        ]
      },
      {
        "h": "How offshore exchanges are treated",
        "p": [
          "A VDA service provider should also check the income-tax rules: gains from transferring virtual digital assets are taxed at 30 percent with limited deductions, and a 1 percent tax is deducted at source on transfers. The tax and AML regimes are separate, so a platform can be compliant with one and still face action under the other."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does India require of crypto exchanges under FIU-IND?",
        "a": "India treats virtual digital asset service providers as reporting entities under the Prevention of Money Laundering Act. A crypto exchange or broker serving Indian users must register with the Financial Intelligence Unit-India, appoint a designated director, perform customer due diligence, keep records and file suspicious transaction reports. The income-tax and tax-deducted-at-source rules on virtual digital assets apply separately."
      },
      {
        "q": "Can an offshore exchange avoid FIU-IND registration if it has no Indian office?",
        "a": "No. FIU-IND has taken the position that serving Indian users makes the provider a reporting entity, and it has blocked non-compliant offshore platforms."
      },
      {
        "q": "Does India ban crypto trading?",
        "a": "India taxes and regulates virtual digital assets rather than banning them outright. Trading through a registered provider is permitted, subject to AML and tax compliance."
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
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      }
    ]
  },
  {
    "slug": "crypto-reg-brazil-banxico-vasp-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Brazil",
    "question": "How does Brazil regulate crypto exchanges and custodians?",
    "shortQ": "Brazil's Law 14.478 of 2022 set the legal framework for virtual asset services, and the Banco Central do Brasil has been issuing the operating rules and authorisation process for virtual asset service providers. A firm that exchanges, transfers or custodies virtual assets for Brazilians must be authorised by the central bank and comply with AML, customer-asset segregation and governance rules. Securities tokens remain with the CVM.",
    "title": "Brazil Crypto Exchange Rules: Banco Central Licensing | AutoCat",
    "desc": "478 of 2022 set the legal framework for virtual asset services, and the Banco Central do Brasil has been issuing the operating rules and authorisation process for virtual asset service providers.",
    "keywords": "crypto reg brazil banxico vasp rules, regulation brazil, brazil regulate crypto",
    "lede": "Brazil moved from a patchwork of circulars to a central-bank licensing model for crypto services. The central bank now supervises the exchanges that were previously only AML-reporting.",
    "short": [
      {
        "b": "Banco Central licence.",
        "t": "Virtual asset service providers must be authorised. Brazil moved from a patchwork of circulars to a central-bank licensing model for crypto services."
      },
      {
        "b": "Segregation and AML.",
        "t": "Customer assets and anti-money-laundering controls are supervised."
      },
      {
        "b": "CVM for securities.",
        "t": "Tokens that are securities stay under the securities regulator."
      }
    ],
    "blocks": [
      {
        "h": "The 2022 law and central-bank rules",
        "p": [
          "Brazil's Law 14.478/2022 defined virtual asset services and directed the executive branch to choose a regulator. The Banco Central do Brasil (BCB) was given the role for virtual asset service providers that are not securities intermediaries, and it has published resolutions setting out authorisation, governance, customer-asset segregation and AML requirements."
        ],
        "table": {
          "head": [
            "Brazilian activity",
            "Regulator"
          ],
          "rows": [
            [
              "Exchanging crypto for reais",
              "Banco Central do Brasil"
            ],
            [
              "Transfer or custody of virtual assets",
              "Banco Central do Brasil"
            ],
            [
              "Tokenised shares or fund units",
              "CVM securities rules"
            ],
            [
              "Stablecoin issuance",
              "Banco Central do Brasil"
            ],
            [
              "Cross-border crypto transfer",
              "BCB plus foreign-exchange and tax reporting"
            ]
          ]
        }
      },
      {
        "h": "Who needs authorisation",
        "p": [
          "A firm that exchanges virtual assets for fiat or other assets, transfers them on behalf of clients or keeps them in custody for Brazilians must obtain the BCB authorisation and comply with the rules. The provider must demonstrate a compliance programme, cybersecurity and a clear segregation of client assets from its own."
        ]
      },
      {
        "h": "Securities tokens and the CVM",
        "p": [
          "Tokens that qualify as securities, such as tokenised shares or fund units, fall under the Comissão de Valores Mobiliários (CVM). A platform that lists both payment tokens and securities needs to check whether its BCB authorisation covers them or whether a CVM licence is also required."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Brazil regulate crypto exchanges and custodians?",
        "a": "Brazil's Law 14.478 of 2022 set the legal framework for virtual asset services, and the Banco Central do Brasil has been issuing the operating rules and authorisation process for virtual asset service providers. A firm that exchanges, transfers or custodies virtual assets for Brazilians must be authorised by the central bank and comply with AML, customer-asset segregation and governance rules. Securities tokens remain with the CVM."
      },
      {
        "q": "Is crypto legal in Brazil?",
        "a": "Yes, with regulation. Brazil has not banned crypto; it requires providers to be authorised and supervised and taxes gains under its rules."
      },
      {
        "q": "Do I need a Brazilian entity to be authorised by the BCB?",
        "a": "The BCB rules set governance and local presence requirements for applicants. A foreign platform serving Brazilians should check whether it needs a local entity before offering services."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      },
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      },
      {
        "h": "/qa/crypto-cex-available-vs-frozen-balance.html",
        "t": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
        "d": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending…"
      }
    ]
  },
  {
    "slug": "crypto-reg-turkey-cmb-crypto-service-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Turkey",
    "question": "What rules does Turkey's CMB apply to crypto service providers?",
    "shortQ": "Turkey's Law No. 7518 of 2024 brought crypto-asset service providers under the Capital Markets Board (SPK/CMB). A provider must obtain a licence from the CMB before offering crypto services, meet capital, governance, custody and AML standards, and comply with the board's communiqués on operating rules. Unlicensed activity is prohibited and the CMB can block access.",
    "title": "Turkey Crypto Rules: CMB Licensing for VASPs | AutoCat",
    "desc": "Turkey's Law No. 7518 of 2024 brought crypto-asset service providers under the Capital Markets Board (SPK/CMB).",
    "keywords": "crypto reg turkey cmb crypto service rules, regulation turkey, rules turkey apply",
    "lede": "Turkey replaced a laissez-faire crypto market with a licensing regime run by its capital-markets regulator. The CMB now decides who can run an exchange and how customer assets are held.",
    "short": [
      {
        "b": "CMB licence.",
        "t": "Crypto-asset service providers must be authorised. Turkey replaced a laissez-faire crypto market with a licensing regime run by its capital-markets regulator."
      },
      {
        "b": "Capital and custody rules.",
        "t": "The board sets minimum capital and segregation standards."
      },
      {
        "b": "AML and conduct.",
        "t": "KYC, travel-rule style data and marketing limits apply."
      }
    ],
    "blocks": [
      {
        "h": "The 2024 legal framework",
        "p": [
          "Law No. 7518, adopted in 2024, amended Turkey's capital markets law to define crypto-asset service providers and give the Capital Markets Board (SPK, often called CMB) the power to license and supervise them. The law requires providers to be established in Turkey, meet minimum capital, protect client assets and adopt an AML programme."
        ],
        "table": {
          "head": [
            "Turkish requirement",
            "Rule"
          ],
          "rows": [
            [
              "Licence",
              "CMB crypto-asset service provider authorisation"
            ],
            [
              "Entity",
              "Established in Turkey with local management"
            ],
            [
              "Capital",
              "Minimum capital set by the board"
            ],
            [
              "Client assets",
              "Segregated custody and no unauthorised use"
            ],
            [
              "Listing rules",
              "CMB criteria for admitting and delisting tokens"
            ],
            [
              "AML",
              "MASAK customer verification and suspicious reporting"
            ]
          ]
        }
      },
      {
        "h": "Licensing and operating rules",
        "p": [
          "The CMB's communiqués set out the licence categories, the application file, the custody arrangements, the rules on listing and delisting and the conduct standards for platforms. A provider must keep client assets separate from its own and cannot lend or pledge them without a clear legal basis. The regulator can suspend a platform or revoke its licence."
        ]
      },
      {
        "h": "AML and taxation overlap",
        "p": [
          "Turkey's tax rules and the Financial Crimes Investigation Board (MASAK) AML duties apply alongside the CMB licence. A provider must report suspicious transactions, verify customers and follow the transfer-information rules. A foreign platform serving Turkish users without a licence faces access blocks and enforcement."
        ]
      }
    ],
    "faq": [
      {
        "q": "What rules does Turkey's CMB apply to crypto service providers?",
        "a": "Turkey's Law No. 7518 of 2024 brought crypto-asset service providers under the Capital Markets Board (SPK/CMB). A provider must obtain a licence from the CMB before offering crypto services, meet capital, governance, custody and AML standards, and comply with the board's communiqués on operating rules. Unlicensed activity is prohibited and the CMB can block access."
      },
      {
        "q": "Can a Turkish user trade on an unlicensed foreign exchange?",
        "a": "The CMB warns against unlicensed platforms and can block their websites. The user also loses the protections of the Turkish regime, so the risk is on both sides."
      },
      {
        "q": "Are crypto gains taxed in Turkey?",
        "a": "Tax rules for crypto have been evolving. The CMB licence is separate from income tax, and users should check current tax guidance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      }
    ]
  },
  {
    "slug": "crypto-reg-nigeria-sec-crypto-listing-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Nigeria",
    "question": "What does Nigeria's SEC require of crypto platforms?",
    "shortQ": "Nigeria's Securities and Exchange Commission regulates digital assets and virtual asset service providers through its rules on digital asset issuance, offering platforms, exchanges and custody. A platform must be registered or licensed with the SEC, with a fit-and-proper management team, capital requirements, an AML programme and investor-protection measures. The Central Bank has separate rules for payment and remittance services involving crypto.",
    "title": "Nigeria SEC Digital Asset Rules for Platforms | AutoCat",
    "desc": "Nigeria's Securities and Exchange Commission regulates digital assets and virtual asset service providers through its rules on digital asset issuance, offering platforms, exchanges and custody.",
    "keywords": "crypto reg nigeria sec crypto listing rules, regulation nigeria, nigeria require crypto",
    "lede": "Nigeria has one of the largest crypto markets in Africa, and its SEC moved early to bring exchanges and token offerings into the securities framework.",
    "short": [
      {
        "b": "SEC registration.",
        "t": "Digital asset exchanges and custody providers need approval. Nigeria has one of the largest crypto markets in Africa, and its SEC moved early to bring exchanges and token offerings into the securities framework."
      },
      {
        "b": "Investor protection.",
        "t": "Disclosure, custody and AML safeguards are required."
      },
      {
        "b": "Central Bank overlay.",
        "t": "Payment and remittance rules apply alongside."
      }
    ],
    "blocks": [
      {
        "h": "The SEC rules",
        "p": [
          "The Nigerian SEC issued regulations for digital asset issuance, offering platforms, exchanges and custody in 2022 and has continued to update its framework for virtual asset service providers. A firm that operates an exchange, an offering platform or a custody service for Nigerian investors must be registered with the SEC, with the required capital, governance and risk controls."
        ],
        "table": {
          "head": [
            "Nigerian requirement",
            "Regulator"
          ],
          "rows": [
            [
              "Digital asset exchange",
              "SEC registration"
            ],
            [
              "Token public offering",
              "SEC approval of offering"
            ],
            [
              "Custody service",
              "SEC registration and custody rules"
            ],
            [
              "Naira deposits and payments",
              "Central Bank of Nigeria rules and bank partner"
            ],
            [
              "AML",
              "SEC and Nigeria Financial Intelligence Unit duties"
            ]
          ]
        }
      },
      {
        "h": "Who needs to register",
        "p": [
          "The rules set expectations for disclosure, investor complaints, cybersecurity, AML and KYC. A token issuer planning a public sale needs an approved offering document or a recognised exemption. A platform must screen tokens and not list assets that break the rules."
        ]
      },
      {
        "h": "Banking and the naira",
        "p": [
          "The Central Bank of Nigeria has its own rules on naira payments and the banking sector's exposure to crypto. A platform that takes naira deposits, uses bank accounts or offers remittance must coordinate its SEC licence with the central bank's payment rules and its bank's policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Nigeria's SEC require of crypto platforms?",
        "a": "Nigeria's Securities and Exchange Commission regulates digital assets and virtual asset service providers through its rules on digital asset issuance, offering platforms, exchanges and custody. A platform must be registered or licensed with the SEC, with a fit-and-proper management team, capital requirements, an AML programme and investor-protection measures. The Central Bank has separate rules for payment and remittance services involving crypto."
      },
      {
        "q": "Is crypto banned in Nigeria?",
        "a": "Nigeria has not banned holding or trading crypto, though banks were restricted from serving crypto firms at times. The SEC licensing regime is active and the Central Bank has its own rules on payment services."
      },
      {
        "q": "Can a Nigerian startup sell tokens without SEC approval?",
        "a": "A public token offering to Nigerian investors generally needs SEC approval or a recognised exemption. Selling on an offshore exchange does not remove the duty to comply with Nigerian securities law."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      },
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      }
    ]
  },
  {
    "slug": "crypto-reg-south-africa-fsca-cryptoasset-provider",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · South Africa",
    "question": "Who must apply as a South African FSCA crypto asset service provider?",
    "shortQ": "South Africa's Financial Sector Conduct Authority licenses crypto asset service providers under the FAIS Act after crypto assets were declared financial products in 2022. A firm that exchanges, transfers, safekeeps or advises on crypto assets for clients needs a CASP licence and must meet fit-and-proper, capital, custody and record-keeping rules. Financial Intelligence Centre AML duties also apply.",
    "title": "South Africa FSCA CASP Licence Explained | AutoCat",
    "desc": "South Africa's Financial Sector Conduct Authority licenses crypto asset service providers under the FAIS Act after crypto assets were declared financial products in 2022.",
    "keywords": "crypto reg south africa fsca cryptoasset provider, regulation south africa, apply south african",
    "lede": "South Africa added crypto assets to its financial-product definition and then created a licence for firms that provide crypto services. The FSCA register is the public check.",
    "short": [
      {
        "b": "CASP licence.",
        "t": "Exchange, custody, transfer and advice need FSCA authorisation."
      },
      {
        "b": "Financial product status.",
        "t": "Crypto assets are treated as financial products under FAIS."
      },
      {
        "b": "AML duties.",
        "t": "FIC Act customer verification and reporting apply."
      }
    ],
    "blocks": [
      {
        "h": "What the CASP licence covers",
        "p": [
          "In October 2022 South Africa's Financial Sector Conduct Authority (FSCA) declared crypto assets to be financial products under the Financial Advisory and Intermediary Services (FAIS) Act. It then created a crypto asset service provider (CASP) licence category for businesses that provide advice, intermediary services, custody or exchange services."
        ],
        "table": {
          "head": [
            "South African requirement",
            "Rule"
          ],
          "rows": [
            [
              "CASP licence",
              "FSCA authorization for exchange, custody, advice and transfer"
            ],
            [
              "Fit and proper",
              "Directors and key persons assessed"
            ],
            [
              "Capital and custody",
              "Minimum capital and segregated client assets"
            ],
            [
              "AML",
              "FIC Act registration, KYC and reporting"
            ],
            [
              "Complaints",
              "Internal dispute process and FAIS ombuds"
            ],
            [
              "Record keeping",
              "Five years in line with FAIS"
            ]
          ]
        }
      },
      {
        "h": "Licensing requirements",
        "p": [
          "A CASP applicant must show a fit-and-proper management team, a minimum capital and liquidity position, an independent custody model with client assets segregated, a risk-management framework and a dispute-resolution process. The FSCA can inspect the firm and suspend or withdraw the licence for breaches."
        ]
      },
      {
        "h": "AML and the FIC",
        "p": [
          "The Financial Intelligence Centre Act applies as a separate AML regime. The CASP must register as an accountable institution, verify customer identity, keep records and report suspicious transactions. A firm that serves South African clients without a licence can face enforcement and its bank partners may close accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who must apply as a South African FSCA crypto asset service provider?",
        "a": "South Africa's Financial Sector Conduct Authority licenses crypto asset service providers under the FAIS Act after crypto assets were declared financial products in 2022. A firm that exchanges, transfers, safekeeps or advises on crypto assets for clients needs a CASP licence and must meet fit-and-proper, capital, custody and record-keeping rules. Financial Intelligence Centre AML duties also apply."
      },
      {
        "q": "Does a South African crypto exchange need both a CASP licence and FIC registration?",
        "a": "Yes, in practice. The CASP licence is a conduct licence from the FSCA, while the FIC Act imposes separate AML registration and reporting duties."
      },
      {
        "q": "Is a foreign crypto platform allowed to serve South African users without a CASP licence?",
        "a": "It may be limited. The FSCA can act against unlicensed intermediaries, and South African banks and payment providers are expected to avoid unlicensed crypto businesses."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "What CGT rate and annual allowance apply to UK crypto gains?",
        "d": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      },
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      }
    ]
  },
  {
    "slug": "crypto-reg-eu-aml-regulation-2027-crypto-casp",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · EU AML",
    "question": "How does the EU AML Regulation change crypto firm duties from 2027?",
    "shortQ": "Regulation (EU) 2024/1624, the new EU AML Regulation, applies from 10 July 2027 and makes crypto-asset service providers obliged entities with direct, uniform obligations across member states. CASPs must apply customer due diligence, identify beneficial owners, conduct enhanced due diligence for higher-risk cases including crypto transfers above 1,000 euros, screen against sanctions and report suspicious activity. The Travel Rule sits separately in the Transfer of Funds Regulation.",
    "title": "EU AML Regulation 2027: Duties for Crypto CASPs | AutoCat",
    "desc": "Regulation (EU) 2024/1624, the new EU AML Regulation, applies from 10 July 2027 and makes crypto-asset service providers obliged entities with direct, uniform obligations across member states.",
    "keywords": "crypto reg eu aml regulation 2027 crypto casp, regulation eu aml, regulation change crypto",
    "lede": "The EU is replacing the local AML directives with a single regulation. A crypto firm licensed in one member state will face the same AML text across the union.",
    "short": [
      {
        "b": "Uniform EU rulebook.",
        "t": "AML duties come from one regulation, not twenty-seven national laws."
      },
      {
        "b": "CASP as obliged entity.",
        "t": "Customer due diligence and reporting are mandatory."
      },
      {
        "b": "Higher-risk checks.",
        "t": "Enhanced due diligence applies to certain crypto transfers over 1,000 euros."
      }
    ],
    "blocks": [
      {
        "h": "What the AMLR changes",
        "p": [
          "Regulation (EU) 2024/1624 on the prevention of the use of the financial system for money laundering or terrorist financing was adopted in 2024 and applies mainly from 10 July 2027. It replaces the core provisions of the older AMLD directives with a directly applicable regulation, reducing national differences."
        ],
        "table": {
          "head": [
            "AMLR duty",
            "What changes for a CASP"
          ],
          "rows": [
            [
              "Obliged entity status",
              "Uniform CDD and reporting duties across the EU"
            ],
            [
              "Beneficial ownership",
              "Verify the ownership of corporate and trust clients"
            ],
            [
              "Enhanced due diligence",
              "Higher-risk customers and crypto transfers above 1,000 EUR"
            ],
            [
              "Sanctions screening",
              "Freeze and report targeted financial sanctions"
            ],
            [
              "Record keeping",
              "Electronic, retrievable and time-limited records"
            ],
            [
              "Supervision",
              "AMLA direct oversight for selected high-risk CASPs"
            ]
          ]
        }
      },
      {
        "h": "Crypto-specific duties",
        "p": [
          "Crypto-asset service providers are obliged entities under the regulation. They must perform customer due diligence, verify beneficial owners, carry out enhanced due diligence where risk is higher, screen against targeted financial sanctions, keep records and report suspicious transactions. For crypto transfers, the AMLR sets enhanced due diligence for transactions above 1,000 euros, while the Travel Rule data requirements remain in the Transfer of Funds Regulation."
        ]
      },
      {
        "h": "Timeline and preparation",
        "p": [
          "The AML Authority will supervise a selected group of high-risk CASPs directly. Firms should use the time before July 2027 to update their risk assessments, customer files, screening systems and policies. National supervisors will inspect against the new text from the application date."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the EU AML Regulation change crypto firm duties from 2027?",
        "a": "Regulation (EU) 2024/1624, the new EU AML Regulation, applies from 10 July 2027 and makes crypto-asset service providers obliged entities with direct, uniform obligations across member states. CASPs must apply customer due diligence, identify beneficial owners, conduct enhanced due diligence for higher-risk cases including crypto transfers above 1,000 euros, screen against sanctions and report suspicious activity. The Travel Rule sits separately in the Transfer of Funds Regulation."
      },
      {
        "q": "Does the AMLR replace the Travel Rule?",
        "a": "No. The AMLR is the AML conduct framework. The originator and beneficiary data requirements for transfers come from the Transfer of Funds Regulation and the two apply together."
      },
      {
        "q": "When exactly does the new AMLR apply?",
        "a": "The main provisions apply from 10 July 2027. Some provisions, such as the rules for football clubs and agents, apply later, so check the article-specific dates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Must I report overseas crypto exchange accounts to Korea?",
        "d": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report…"
      },
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      }
    ]
  },
  {
    "slug": "crypto-reg-eu-aml-authority-crypto-supervision",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · EU AML",
    "question": "What does the EU Anti-Money Laundering Authority do for crypto firms?",
    "shortQ": "The EU Anti-Money Laundering Authority (AMLA) was established as a new agency in Frankfurt under Regulation (EU) 2024/1620. It issues the EU AML rulebook standards, coordinates national supervisors and will directly supervise a selected list of high-risk obliged entities, including eligible crypto-asset service providers, from around 2028. A CASP selected for direct supervision will answer to AMLA rather than only to its national AML supervisor.",
    "title": "EU AMLA Direct Supervision of Crypto Firms | AutoCat",
    "desc": "The EU Anti-Money Laundering Authority (AMLA) was established as a new agency in Frankfurt under Regulation (EU) 2024/1620.",
    "keywords": "crypto reg eu aml authority crypto supervision, regulation eu aml, anti money laundering",
    "lede": "AMLA is the first EU-level money-laundering supervisor. Only a handful of the riskiest crypto firms will be under its direct watch, but its standards will reach every CASP.",
    "short": [
      {
        "b": "New EU authority.",
        "t": "AMLA was set up under the 2024 regulation in Frankfurt. AMLA is the first EU-level money-laundering supervisor."
      },
      {
        "b": "Direct supervision.",
        "t": "Selected high-risk CASPs can be supervised by AMLA."
      },
      {
        "b": "Standards and coordination.",
        "t": "Rules and coordination cover all EU member states."
      }
    ],
    "blocks": [
      {
        "h": "What AMLA is",
        "p": [
          "The Anti-Money Laundering Authority (AMLA) was created by Regulation (EU) 2024/1620 to strengthen the EU's fight against money laundering and terrorist financing. It was established as an agency headquartered in Frankfurt. Its functions include drafting technical standards, supporting the work of national financial intelligence units and supervising selected obliged entities directly."
        ],
        "table": {
          "head": [
            "AMLA function",
            "Effect"
          ],
          "rows": [
            [
              "Rulemaking",
              "Technical standards and EU AML rulebook"
            ],
            [
              "Coordination",
              "Support for national supervisors and FIUs"
            ],
            [
              "Direct supervision",
              "Selected high-risk EU CASPs and other entities"
            ],
            [
              "Enforcement",
              "Orders, fines and remedial measures for supervised firms"
            ],
            [
              "Risk analysis",
              "EU-wide threat assessments and monitoring"
            ]
          ]
        }
      },
      {
        "h": "How it selects crypto firms",
        "p": [
          "Direct supervision applies to cross-border obliged entities with a high risk profile. AMLA selects them from a list of cross-border EU entities, including crypto-asset service providers, using criteria such as size, customer base and risk. The first direct supervision cycle is expected to cover a limited group of around forty entities and to start from 2028."
        ]
      },
      {
        "h": "What direct supervision means",
        "p": [
          "If a CASP is selected, AMLA takes over direct AML supervision from its national authority, which remains involved through joint teams. The CASP must be ready for deeper inspections, faster information requests and EU-level enforcement. Even firms not selected will feel AMLA through its standards and supervisory convergence work."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the EU Anti-Money Laundering Authority do for crypto firms?",
        "a": "The EU Anti-Money Laundering Authority (AMLA) was established as a new agency in Frankfurt under Regulation (EU) 2024/1620. It issues the EU AML rulebook standards, coordinates national supervisors and will directly supervise a selected list of high-risk obliged entities, including eligible crypto-asset service providers, from around 2028. A CASP selected for direct supervision will answer to AMLA rather than only to its national AML supervisor."
      },
      {
        "q": "Will every European crypto exchange be supervised by AMLA?",
        "a": "No. AMLA directly supervises only a selected group of high-risk cross-border entities. The rest are supervised by their national authorities under AMLA's standards."
      },
      {
        "q": "When does AMLA start supervising crypto firms?",
        "a": "The authority was established by the 2024 regulation. Direct supervision of the first selected entities is planned from around 2028, after the new AML Regulation applies in 2027."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-anti-phishing-code-email.html",
        "t": "What is an exchange anti-phishing code, and should I set one?",
        "d": "An anti-phishing code is a word or phrase you choose in the exchange's security settings: every genuine email from the venue then includes…"
      },
      {
        "h": "/qa/crypto-cex-api-key-permission-trading-disabled.html",
        "t": "Why does my exchange API key read balances but fail to place an order?",
        "d": "New exchange API keys are read-only until trading permission is switched on: the key has to be given the separate Spot/Margin or Futures…"
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "When does crypto tax actually start in Korea after the 2026 deferral?",
        "d": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-bsa-msb-crypto-registration",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US",
    "question": "When must a US crypto exchange register as a money services business with FinCEN?",
    "shortQ": "A US crypto exchange that accepts and transmits currency or convertible virtual currency is generally a money services business and must register with FinCEN, implement an anti-money-laundering programme, file suspicious activity reports and keep records, and it is subject to the Bank Secrecy Act. Registration with FinCEN is federal and separate from the state money transmitter licences a crypto firm also usually needs.",
    "title": "FinCEN MSB Registration for Crypto Exchanges | AutoCat",
    "desc": "A US crypto exchange that accepts and transmits currency or convertible virtual currency is generally a money services business and must register with FinCEN, implement an anti-money-laundering…",
    "keywords": "crypto reg us bsa msb crypto registration, regulation us, crypto exchange register",
    "lede": "FinCEN registration is the federal AML entry point for crypto exchanges. It is a filing and programme requirement, not a full securities or banking licence.",
    "short": [
      {
        "b": "MSB registration.",
        "t": "Crypto exchanges that accept and transmit value must register."
      },
      {
        "b": "AML programme.",
        "t": "A named compliance officer, policies and SAR filing."
      },
      {
        "b": "State licences still needed.",
        "t": "FinCEN registration does not replace state permissions."
      }
    ],
    "blocks": [
      {
        "h": "Who is an MSB",
        "p": [
          "The Bank Secrecy Act applies to money services businesses, including money transmitters and dealers in convertible virtual currency. FinCEN has said that a crypto exchange that accepts and transmits convertible virtual currency, or buys and sells it for customers, is generally an MSB. It must register with FinCEN and comply with record-keeping, reporting and travel-rule rules."
        ],
        "table": {
          "head": [
            "FinCEN duty",
            "Requirement"
          ],
          "rows": [
            [
              "Registration",
              "MSB registration with FinCEN, renewed every two years"
            ],
            [
              "AML programme",
              "Written policy, compliance officer, training and review"
            ],
            [
              "Record keeping",
              "Records of transactions and customer identity"
            ],
            [
              "Reporting",
              "Suspicious activity reports and large cash reports"
            ],
            [
              "Travel Rule",
              "Transmit originator and beneficiary information"
            ],
            [
              "State licences",
              "Separate money transmitter approvals"
            ]
          ]
        }
      },
      {
        "h": "What registration requires",
        "p": [
          "An MSB must have a written anti-money-laundering programme with a designated compliance officer, training and independent review, file suspicious activity reports, and register and renew its registration every two years. Large cash transactions and certain currency reports also apply. Foreign-located MSBs with US customers may also have registration and reporting duties."
        ]
      },
      {
        "h": "How FinCEN and states interact",
        "p": [
          "FinCEN registration does not substitute for the state money transmitter licence most crypto exchanges also need. A firm that plans to serve customers across states should plan both processes in parallel and coordinate its AML programme with its state applications."
        ]
      }
    ],
    "faq": [
      {
        "q": "When must a US crypto exchange register as a money services business with FinCEN?",
        "a": "A US crypto exchange that accepts and transmits currency or convertible virtual currency is generally a money services business and must register with FinCEN, implement an anti-money-laundering programme, file suspicious activity reports and keep records, and it is subject to the Bank Secrecy Act. Registration with FinCEN is federal and separate from the state money transmitter licences a crypto firm also usually needs."
      },
      {
        "q": "Does a crypto wallet with no exchange activity need to register with FinCEN?",
        "a": "FinCEN has generally excluded self-custody wallet providers that do not accept or transmit value for customers. If the provider operates a hosted wallet that moves customer funds, it likely becomes an MSB."
      },
      {
        "q": "Do foreign crypto exchanges need FinCEN registration?",
        "a": "A foreign MSB that has a US agent or US customers may have registration and reporting duties. Many offshore firms restrict US users to avoid that exposure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "When must US taxpayers file FBAR for an overseas crypto exchange?",
        "d": "US persons must file FinCEN Form 114 (FBAR) if the aggregate value of their foreign financial accounts exceeds $10,000 at any time during…"
      },
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-ofac-crypto-facilitation-liability",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US Sanctions",
    "question": "What liability does an exchange face for facilitating sanctioned crypto?",
    "shortQ": "US sanctions administered by OFAC are strict in practice: a US person may not deal with a designated person or blocked property, and an exchange can face civil penalties for processing a transfer for a sanctioned party even without intent. OFAC can also act against non-US firms that cause a US person to violate sanctions, for example by routing a transaction through a US bank or dollar clearing. Screening, blocking and reporting are the practical defences.",
    "title": "OFAC Liability for Crypto Exchanges and Facilitators | AutoCat",
    "desc": "US sanctions administered by OFAC are strict in practice: a US person may not deal with a designated person or blocked property, and an exchange can face civil penalties for processing a transfer…",
    "keywords": "crypto reg us ofac crypto facilitation liability, regulation us sanctions, liability exchange face",
    "lede": "A sanctions violation can happen on a single deposit. OFAC does not require the exchange to have known who the customer was; it requires the exchange to have controls.",
    "short": [
      {
        "b": "Strict liability in practice.",
        "t": "An exchange can be penalised even without actual knowledge. A sanctions violation can happen on a single deposit."
      },
      {
        "b": "Facilitation reach.",
        "t": "Causing a US person to violate sanctions is itself a violation."
      },
      {
        "b": "Screen and block.",
        "t": "Address screening, freezing and reporting are the controls."
      }
    ],
    "blocks": [
      {
        "h": "The core prohibition",
        "p": [
          "OFAC's sanctions prohibit US persons, including US-incorporated exchanges and their foreign branches, from dealing with specially designated nationals or blocked property. The prohibitions are strict: a firm can be penalised for a prohibited transaction even if it did not know the counterparty's identity, although OFAC's penalty guidance considers whether a compliance programme was in place."
        ],
        "table": {
          "head": [
            "OFAC factor",
            "Weight in enforcement"
          ],
          "rows": [
            [
              "Apparent violation size",
              "Larger value means a higher base penalty"
            ],
            [
              "Awareness",
              "Knowledge or reckless disregard is aggravating"
            ],
            [
              "Compliance programme",
              "A strong programme reduces culpability"
            ],
            [
              "Voluntary disclosure",
              "Can reduce penalties significantly"
            ],
            [
              "Remedial action",
              "Freezing, reporting and fixing controls help"
            ],
            [
              "Repeat conduct",
              "Escalates penalties and may bring criminal referral"
            ]
          ]
        }
      },
      {
        "h": "Facilitation and non-US firms",
        "p": [
          "OFAC's facilitation rule can reach a non-US firm that causes a US person to violate sanctions. Processing a payment through a US dollar correspondent or a US-based bank is the classic link. For crypto, routing through a US-hosted wallet or platform can create the same connection."
        ]
      },
      {
        "h": "Enforcement and penalty factors",
        "p": [
          "OFAC penalties are assessed using a matrix that looks at the apparent violation, awareness, harm and remedial steps. Voluntary self-disclosure can reduce the penalty. A serious case can include a settlement of millions of dollars plus compliance monitors. The practical response is to screen wallet addresses and customers, block confirmed hits and report them to OFAC."
        ]
      }
    ],
    "faq": [
      {
        "q": "What liability does an exchange face for facilitating sanctioned crypto?",
        "a": "US sanctions administered by OFAC are strict in practice: a US person may not deal with a designated person or blocked property, and an exchange can face civil penalties for processing a transfer for a sanctioned party even without intent. OFAC can also act against non-US firms that cause a US person to violate sanctions, for example by routing a transaction through a US bank or dollar clearing. Screening, blocking and reporting are the practical defences."
      },
      {
        "q": "Can a US exchange ignore a sanctioned address if it already credited the deposit?",
        "a": "No. Once it knows a deposit is blocked property, it must freeze it and report to OFAC. Letting the customer withdraw it makes the violation worse."
      },
      {
        "q": "Does using a non-US exchange avoid OFAC completely?",
        "a": "Not if the transaction passes through the US financial system or a US person. Non-US firms should also consider US secondary sanctions and their banking partners' rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-liveness-video-fail.html",
        "t": "Why does my KYC liveness selfie or video keep failing?",
        "d": "A liveness check compares a short selfie video with the face on your ID while asking you to turn or blink: it fails for simple reasons —…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such…"
      },
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-qualified-custodian-crypto",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US",
    "question": "What makes a crypto custodian 'qualified' under US rules?",
    "shortQ": "Under the US Investment Advisers Act, a qualified custodian is generally a bank, a registered broker-dealer, a registered futures commission merchant or a trust company, holding client assets in a way that protects them for the adviser's clients. SEC staff guidance and amendments have addressed crypto custody by non-bank custodians, but the firm must meet significant segregation, qualified verification, key management and insurance requirements. Being a 'crypto custodian' by brand is not the same as being qualified.",
    "title": "US Qualified Custodian for Crypto Assets | AutoCat",
    "desc": "Under the US Investment Advisers Act, a qualified custodian is generally a bank, a registered broker-dealer, a registered futures commission merchant or a trust company, holding client assets in a…",
    "keywords": "crypto reg us qualified custodian crypto, regulation us, makes crypto custodian",
    "lede": "US investment advisers who use a custodian must use one that falls inside a narrow regulatory definition. Crypto custody only qualifies if the firm meets those specific requirements.",
    "short": [
      {
        "b": "Narrow legal definition.",
        "t": "Banks, broker-dealers, FCMs and trust companies are typical qualified custodians."
      },
      {
        "b": "Crypto-specific conditions.",
        "t": "Segregation, independent verification and key controls are required."
      },
      {
        "b": "Adviser due diligence.",
        "t": "The adviser must confirm the custodian's status and controls."
      }
    ],
    "blocks": [
      {
        "h": "The legal definition",
        "p": [
          "Rule 206(4)-2 under the Investment Advisers Act is the US qualified custodian rule. A qualified custodian must be a bank, a savings association, a registered broker-dealer, a registered futures commission merchant or a trust company. The rule requires it to hold client assets in a separate account and to send account statements to clients so an adviser cannot conceal a fraud."
        ],
        "table": {
          "head": [
            "Qualified custodian test",
            "What it means"
          ],
          "rows": [
            [
              "Regulatory status",
              "Bank, broker-dealer, FCM or qualifying trust company"
            ],
            [
              "Segregation",
              "Client crypto held separately from the firm's own"
            ],
            [
              "Verification",
              "Independent accountant verifies client assets"
            ],
            [
              "Agreement",
              "Written custody agreement with the adviser or fund"
            ],
            [
              "Insurance and capital",
              "Cover adequate for the assets held"
            ],
            [
              "Statements",
              "Clients receive periodic account statements"
            ]
          ]
        }
      },
      {
        "h": "The crypto custody amendments",
        "p": [
          "For crypto assets, SEC staff and rule amendments have addressed how the definition applies. The SEC has adopted amendments or guidance allowing certain state-chartered trust companies and other entities to qualify when they meet enhanced requirements, including segregation of client assets, independent public accounting verification of client assets, written custody agreements and insurance or capital. The exact conditions depend on the current rule text."
        ]
      },
      {
        "h": "What an adviser must verify",
        "p": [
          "An investment adviser that recommends crypto or manages a fund must check that its custodian meets the definition and can provide the required verification. A firm that merely markets itself as a 'qualified crypto custodian' without the regulatory status is a red flag."
        ]
      }
    ],
    "faq": [
      {
        "q": "What makes a crypto custodian 'qualified' under US rules?",
        "a": "Under the US Investment Advisers Act, a qualified custodian is generally a bank, a registered broker-dealer, a registered futures commission merchant or a trust company, holding client assets in a way that protects them for the adviser's clients. SEC staff guidance and amendments have addressed crypto custody by non-bank custodians, but the firm must meet significant segregation, qualified verification, key management and insurance requirements. Being a 'crypto custodian' by brand is not the same as being qualified."
      },
      {
        "q": "Can a US investment adviser hold crypto directly for clients?",
        "a": "Not as a qualified custodian. The adviser generally must use a qualified custodian for client assets or meet a specific exception."
      },
      {
        "q": "Is a 'qualified crypto custodian' a formal SEC title?",
        "a": "Not by itself. 'Qualified custodian' is defined by the Advisers Act rule and the amended conditions. A firm must satisfy that definition, not just use the label."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      }
    ]
  },
  {
    "slug": "crypto-reg-us-bank-crypto-custody-occ",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · US Banking",
    "question": "Can US national banks hold crypto for clients?",
    "shortQ": "Yes. The Office of the Comptroller of the Currency has allowed national banks and federal savings associations to provide crypto-asset custody and related services, such as safekeeping and holding digital keys for customers, subject to safe-and-sound risk management. The bank needs robust key controls, AML, accounting and audit arrangements. National banks may also use approved stablecoins and blockchain systems, but the permissions are not a free-standing crypto exchange licence.",
    "title": "OCC Crypto Custody for National Banks | AutoCat",
    "desc": "Yes. The Office of the Comptroller of the Currency has allowed national banks and federal savings associations to provide crypto-asset custody and related services, such as safekeeping and holding…",
    "keywords": "crypto reg us bank crypto custody occ, regulation us banking, national banks hold",
    "lede": "US banks entered crypto custody through interpretive letters rather than a new law. The OCC treats it as an extension of traditional custody activity.",
    "short": [
      {
        "b": "Custody is permitted.",
        "t": "National banks can hold crypto keys and provide safekeeping for clients."
      },
      {
        "b": "Risk management applies.",
        "t": "Key controls, audit, AML and capital must be sound."
      },
      {
        "b": "Not an exchange licence.",
        "t": "The bank still needs separate authority for trading or other services."
      }
    ],
    "blocks": [
      {
        "h": "What the OCC has allowed",
        "p": [
          "The OCC has issued interpretive letters confirming that national banks are permitted to provide crypto custody, hold digital keys, and engage in certain stablecoin and blockchain-related activities. The agency later rescinded some of its more restrictive crypto letters and said banks may do what is safe and sound and permitted by law."
        ],
        "table": {
          "head": [
            "OCC position",
            "What it allows"
          ],
          "rows": [
            [
              "Crypto custody",
              "Hold keys and safekeep client crypto"
            ],
            [
              "Stablecoin use",
              "Use approved payment stablecoins for payments"
            ],
            [
              "Blockchain node",
              "Operate validators or nodes on a limited basis"
            ],
            [
              "Crypto lending",
              "Permitted only with legal authority and safety conditions"
            ],
            [
              "Exchange operations",
              "Not covered by custody letters; needs separate approval"
            ]
          ]
        }
      },
      {
        "h": "What a bank needs before offering custody",
        "p": [
          "The custody permission is narrow. It covers safekeeping the customer's keys and crypto assets, not trading on the bank's own account or operating an unlicensed exchange. The bank must have a risk-management framework for key management, segregation, reconciliation, insurance, AML and business continuity, and it should consult the OCC before launching a new activity."
        ]
      },
      {
        "h": "What the OCC has not approved",
        "p": [
          "EXAMINER expectations follow the standard custody duties: client assets held separately, clear customer agreements, accounting that reflects the custodied assets, and no commingling with the bank's own funds. A bank that fails on those points faces supervisory action."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can US national banks hold crypto for clients?",
        "a": "Yes. The Office of the Comptroller of the Currency has allowed national banks and federal savings associations to provide crypto-asset custody and related services, such as safekeeping and holding digital keys for customers, subject to safe-and-sound risk management. The bank needs robust key controls, AML, accounting and audit arrangements. National banks may also use approved stablecoins and blockchain systems, but the permissions are not a free-standing crypto exchange licence."
      },
      {
        "q": "Do US national banks need a BitLicense to custody crypto?",
        "a": "A national bank uses its federal charter and supervision. It may still need state regulatory input if it is acting as a trust company or in a state with specific rules, so it coordinates with both regulators."
      },
      {
        "q": "Can my crypto exchange become a national bank?",
        "a": "A national bank charter requires meeting banking, capital and management requirements; it is not a quick crypto licence. Few crypto firms have used the route."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      },
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
        "d": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and…"
      },
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      }
    ]
  },
  {
    "slug": "crypto-reg-stablecoin-issuer-licensing-global",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Global",
    "question": "Which countries require a licence to issue a stablecoin?",
    "shortQ": "Stablecoin issuance is now licensed in several major markets. The EU requires an e-money institution licence for a single-currency EMT and a MiCA authorisation for an asset-referenced token; the US has the GENIUS Act federal or state route; Hong Kong has the HKMA Stablecoins Ordinance licence; Singapore has a single-currency stablecoin framework; Japan and the UAE have their own regimes. A project needs a licence in the market where it issues or markets the coin, and these licences do not automatically travel across borders.",
    "title": "Stablecoin Issuer Licensing by Jurisdiction | AutoCat",
    "desc": "Stablecoin issuance is now licensed in several major markets. The EU requires an e-money institution licence for a single-currency EMT and a MiCA authorisation for an asset-referenced token; the US…",
    "keywords": "crypto reg stablecoin issuer licensing global, regulation global, countries require licence",
    "lede": "Stablecoin rules went from guidance to statutes in a few years. The licence depends on the currency, reserve and market, so a global issuer often needs several.",
    "short": [
      {
        "b": "Licence by market.",
        "t": "The EU, US, Hong Kong, Singapore, Japan and the UAE all have issuer rules."
      },
      {
        "b": "EMT vs ART matters.",
        "t": "A single-currency coin is treated differently from a basket-backed token."
      },
      {
        "b": "No global passport.",
        "t": "A licence in one country does not automatically allow issuance elsewhere."
      }
    ],
    "blocks": [
      {
        "h": "The main regimes at a glance",
        "p": [
          "Stablecoin regulation is now a patchwork of national regimes. In the EU, a single-currency e-money token needs an authorized electronic money institution or credit institution issuer, while an asset-referenced token needs MiCA authorisation and a reserve. In the US, the GENIUS Act creates an OCC federal licence and qualifying state options. Hong Kong requires an HKMA licence under its Stablecoins Ordinance, and Singapore's MAS framework licenses single-currency stablecoin issuers."
        ],
        "table": {
          "head": [
            "Jurisdiction",
            "Single-currency stablecoin",
            "Basket or other token"
          ],
          "rows": [
            [
              "European Union",
              "EMT via an e-money institution licence",
              "ART via a MiCA authorisation"
            ],
            [
              "United States",
              "GENIUS Act federal or state payment stablecoin licence",
              "Other stablecoin products under securities or CFTC rules"
            ],
            [
              "Hong Kong",
              "HKMA Stablecoins Ordinance licence",
              "Check SFC and HKMA rules"
            ],
            [
              "Singapore",
              "MAS single-currency stablecoin framework",
              "MAS DPT licence and other rules"
            ],
            [
              "Japan",
              "Funds transfer service rules",
              "Electronic payment instruments and FIEA analysis"
            ],
            [
              "UAE",
              "VARA or FSRA stablecoin permission",
              "VARA or FSRA digital asset rules"
            ]
          ]
        }
      },
      {
        "h": "What determines the licence",
        "p": [
          "Japan regulates stablecoins through its fund-transfer and electronic-payment rules, and the UAE has VARA and FSRA regimes for digital assets and stablecoin products. The UK is building its own regime. Several jurisdictions require the issuer to be locally established, hold reserves with a local custodian and publish reserve reports."
        ]
      },
      {
        "h": "How a project should plan",
        "p": [
          "A team planning a global stablecoin should choose its anchor market first, incorporate an issuer there, then decide whether to seek recognition or partners in other markets. Marketing to users in a country before the local licence is in place is a common trigger for enforcement and platform de-listings."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which countries require a licence to issue a stablecoin?",
        "a": "Stablecoin issuance is now licensed in several major markets. The EU requires an e-money institution licence for a single-currency EMT and a MiCA authorisation for an asset-referenced token; the US has the GENIUS Act federal or state route; Hong Kong has the HKMA Stablecoins Ordinance licence; Singapore has a single-currency stablecoin framework; Japan and the UAE have their own regimes. A project needs a licence in the market where it issues or markets the coin, and these licences do not automatically travel across borders."
      },
      {
        "q": "Does a MiCA EMT licence allow a stablecoin to be issued in the US?",
        "a": "No. Each jurisdiction has its own issuer licence. A MiCA EMT can be offered to EU users, but US distribution needs a GENIUS Act or state route."
      },
      {
        "q": "Is a USD stablecoin issued offshore outside all rules?",
        "a": "Not if it markets to the EU, the US, Hong Kong or Singapore. Those regimes reach active marketing to their residents, and licensed exchanges will not list an unlicensed stablecoin for retail users."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      },
      {
        "h": "/qa/crypto-stable-algorithmic-ust-collapse.html",
        "t": "Why did UST and LUNA collapse, and are algorithmic stablecoins safe?",
        "d": "UST was an algorithmic stablecoin backed by its sister token LUNA: redeeming 1 UST minted $1 of LUNA and burning LUNA minted UST. When…"
      }
    ]
  },
  {
    "slug": "crypto-reg-crypto-aml-risk-assessment-steps",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · AML",
    "question": "How does a crypto business build an AML risk assessment?",
    "shortQ": "A crypto business risk assessment identifies the money-laundering and terrorist-financing risks the firm faces and maps controls to them. It looks at customer types, countries, products and channels, rates each as low, medium or high and explains why. The assessment is reviewed at least annually and when a new product, country or payment channel is added, and the board or senior management signs it off.",
    "title": "Crypto AML Risk Assessment: Steps and Factors | AutoCat",
    "desc": "A crypto business risk assessment identifies the money-laundering and terrorist-financing risks the firm faces and maps controls to them.",
    "keywords": "crypto reg crypto aml risk assessment steps, regulation aml, crypto business build",
    "lede": "The risk assessment is the document a supervisor opens first. It should explain what the firm's risks actually are, not copy a generic template.",
    "short": [
      {
        "b": "Four risk lenses.",
        "t": "Customer, geography, product and channel risks are assessed. The risk assessment is the document a supervisor opens first."
      },
      {
        "b": "Rate and justify.",
        "t": "Each risk gets a level and a written reason."
      },
      {
        "b": "Owned by management.",
        "t": "Approved by the board and updated when the business changes."
      }
    ],
    "blocks": [
      {
        "h": "The factors to assess",
        "p": [
          "An AML business risk assessment starts with the firm's actual model: who the customers are, where they are, which products and services are offered and how the services are delivered. Each dimension is rated for inherent risk and the rating is explained, not just given a colour."
        ],
        "table": {
          "head": [
            "Risk factor",
            "Questions to answer"
          ],
          "rows": [
            [
              "Customers",
              "Retail, corporate, PEPs, high-risk professions?"
            ],
            [
              "Geography",
              "Which countries and which are high-risk or sanctioned?"
            ],
            [
              "Product",
              "Custody, exchange, transfers, lending, mixer exposure?"
            ],
            [
              "Channel",
              "App, branch, agent, referral or online only?"
            ],
            [
              "Volume",
              "Values, transaction counts and cash intensity"
            ],
            [
              "Controls",
              "Which checks reduce each risk and how strong are they?"
            ]
          ]
        }
      },
      {
        "h": "Scoring and controls",
        "p": [
          "The assessment then maps the firm's controls to each risk: KYC and customer due diligence, transaction monitoring, sanctions screening, enhanced due diligence, staff training, record-keeping and reporting. Residual risk is the inherent risk after the controls. Where the residual risk is high, the firm should add measures or reduce the activity."
        ]
      },
      {
        "h": "Review cycle and evidence",
        "p": [
          "The document should be approved by the board or the senior manager responsible for AML, dated and kept. It is reviewed at least annually and whenever a new product, market, payment channel or customer segment is launched. Supervisors ask to see the assessment and compare it with the firm's actual transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a crypto business build an AML risk assessment?",
        "a": "A crypto business risk assessment identifies the money-laundering and terrorist-financing risks the firm faces and maps controls to them. It looks at customer types, countries, products and channels, rates each as low, medium or high and explains why. The assessment is reviewed at least annually and when a new product, country or payment channel is added, and the board or senior management signs it off."
      },
      {
        "q": "How often should the risk assessment be reviewed?",
        "a": "At least once a year, and sooner when the firm adds a product, enters a country or changes its delivery channel. A change in the threat environment can also trigger a review."
      },
      {
        "q": "What is residual risk?",
        "a": "The risk that remains after the firm's controls are applied. If residual risk is still high, the firm needs stronger controls or a decision to limit the activity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-reg-crypto-kyt-blockchain-analytics",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · AML",
    "question": "What does KYT blockchain analytics check on crypto transfers?",
    "shortQ": "Know-Your-Transaction analytics trace the source and destination of crypto funds across the blockchain and score the exposure against known risky addresses. The tool looks for links to sanctioned addresses, mixers, darknet markets, scams, hacks and other high-risk services, and it can attribute wallets to exchanges or entities. A score is a risk signal, not proof of crime, so the firm reviews the facts before blocking a customer.",
    "title": "KYT Blockchain Analytics: What It Can See | AutoCat",
    "desc": "Know-Your-Transaction analytics trace the source and destination of crypto funds across the blockchain and score the exposure against known risky addresses.",
    "keywords": "crypto reg crypto kyt blockchain analytics, regulation aml, blockchain analytics check",
    "lede": "KYT is the crypto equivalent of transaction monitoring. It does not put a name on a wallet, but it shows where the coins have been and how risky those places are.",
    "short": [
      {
        "b": "Trace the funds.",
        "t": "Follows coins backwards and forwards across hops. KYT is the crypto equivalent of transaction monitoring."
      },
      {
        "b": "Score the exposure.",
        "t": "Flags links to sanctions, mixers, scams and high-risk services."
      },
      {
        "b": "Review, don't auto-block.",
        "t": "A risk score needs a compliance review and a recorded reason."
      }
    ],
    "blocks": [
      {
        "h": "What analytics providers can see",
        "p": [
          "A blockchain analytics provider maintains a database of addresses and clusters that it has attributed to entities such as exchanges, mixers, sanctioned actors, ransomware, darknet markets, gambling sites and scam campaigns. When a customer deposits or withdraws, the firm sends the address to the provider and receives a risk score and the exposure categories linked to the funds."
        ],
        "table": {
          "head": [
            "Analytics signal",
            "Typical response"
          ],
          "rows": [
            [
              "Direct sanctioned address match",
              "Freeze and report"
            ],
            [
              "Known scam or ransomware proceeds",
              "Hold, request source of funds, report if confirmed"
            ],
            [
              "Mixer or darknet exposure",
              "Enhanced due diligence and source-of-funds request"
            ],
            [
              "High-risk exchange or gambling",
              "Risk note; may accept with monitoring"
            ],
            [
              "Indirect exposure several hops away",
              "Review the size and context; may accept"
            ],
            [
              "No adverse signal",
              "Normal processing with routine monitoring"
            ]
          ]
        }
      },
      {
        "h": "How scoring works",
        "p": [
          "The tool can follow transactions through multiple hops and bridges. It looks both at where the funds came from and where they go at a withdrawal. A direct link to a sanctioned address or a sanctioned activity is a high-risk or blocking signal. A link to a mixer or a high-risk exchange may trigger a source-of-funds request rather than an immediate refusal."
        ]
      },
      {
        "h": "Limits and false positives",
        "p": [
          "Analytics has limits. Cluster attribution can be wrong, a bridge or a shared wallet can create false links, and the absence of a flag does not prove funds are clean. A regulated firm should use the score as one input, ask the customer about unusual exposure and document the decision to allow, hold or reject the transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does KYT blockchain analytics check on crypto transfers?",
        "a": "Know-Your-Transaction analytics trace the source and destination of crypto funds across the blockchain and score the exposure against known risky addresses. The tool looks for links to sanctioned addresses, mixers, darknet markets, scams, hacks and other high-risk services, and it can attribute wallets to exchanges or entities. A score is a risk signal, not proof of crime, so the firm reviews the facts before blocking a customer."
      },
      {
        "q": "Does a clean KYT score mean my funds are safe to accept?",
        "a": "No. It means the provider has no flagged connection. The customer may still be using undisclosed cash or the funds may become tainted later, so normal monitoring continues."
      },
      {
        "q": "Can a KYT provider change its attribution after the fact?",
        "a": "Yes. Attribution and scoring models change, so a transaction accepted last month may look riskier today. Retaining the reports helps show what the firm knew at the time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tainted-usdt-exchange-freeze.html",
        "t": "Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?",
        "d": "Exchanges and stablecoin issuers screen on-chain funds for links to hacks, scams, sanctions or darknet markets, and a deposit that touches…"
      },
      {
        "h": "/qa/crypto-sec-unique-email-exchange-account.html",
        "t": "Should I use a separate email address for my crypto exchange accounts?",
        "d": "Yes: your email is the reset path for every exchange login, so using a dedicated address — or a per-service alias for each exchange —…"
      },
      {
        "h": "/qa/crypto-sec-public-wifi-exchange-login.html",
        "t": "Is it safe to log in to my crypto exchange on public Wi-Fi?",
        "d": "Modern HTTPS makes passive eavesdropping on public Wi-Fi much harder than old warnings suggest, but a rogue hotspot, fake login portal…"
      }
    ]
  },
  {
    "slug": "crypto-reg-crypto-source-of-funds-request",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · AML",
    "question": "Why does a crypto exchange ask for source of funds, and what proof works?",
    "shortQ": "An exchange asks for source of funds when a deposit or trade is larger than usual for the account, when the customer is in a higher-risk category or when the blockchain analysis shows a risky link. Accepted evidence usually includes bank statements, payslips, tax returns, sale contracts, loan agreements and records from another regulated exchange. The documents must show the money is lawfully the customer's; a screenshot of a balance is not enough.",
    "title": "Crypto Source of Funds Requests: Documents Accepted | AutoCat",
    "desc": "An exchange asks for source of funds when a deposit or trade is larger than usual for the account, when the customer is in a higher-risk category or when the blockchain analysis shows a risky link.",
    "keywords": "crypto reg crypto source of funds request, regulation aml, crypto exchange source",
    "lede": "When an exchange asks where the money came from, it is applying a regulation, not accusing the customer. A clear document trail resolves most requests quickly.",
    "short": [
      {
        "b": "Triggered by risk.",
        "t": "Large or unusual deposits and risky links prompt the request."
      },
      {
        "b": "Documents from a regulated source.",
        "t": "Bank, payroll, tax, sale and exchange records work best."
      },
      {
        "b": "Match the amount.",
        "t": "The evidence should cover the funds in question, not a generic balance."
      }
    ],
    "blocks": [
      {
        "h": "When a request is triggered",
        "p": [
          "A crypto exchange must understand where its customer's money comes from, especially for large first deposits, sudden increases in volume, accounts in high-risk jurisdictions and deposits with adverse blockchain exposure. This is part of customer due diligence and enhanced due diligence under AML rules."
        ],
        "table": {
          "head": [
            "Source",
            "Good evidence"
          ],
          "rows": [
            [
              "Salary",
              "Payslips, tax return and bank statement"
            ],
            [
              "Business income",
              "Financial statements, dividends and tax filing"
            ],
            [
              "Sale of property",
              "Sale contract and bank receipt"
            ],
            [
              "Crypto profits",
              "Exchange statements and proof of withdrawal"
            ],
            [
              "Loan or gift",
              "Written agreement and receiving bank record"
            ],
            [
              "Inheritance",
              "Estate documents and bank transfer"
            ],
            [
              "Cash savings",
              "Bank statements over time and a written explanation"
            ]
          ]
        }
      },
      {
        "h": "What documents are accepted",
        "p": [
          "Useful evidence depends on the source. Employment income can be shown with payslips, tax returns and bank statements. A business sale needs the contract and the bank receipt. A crypto profit needs statements from a regulated exchange and the withdrawal to the bank. Family support or a loan needs a written agreement and evidence of the transfer."
        ]
      },
      {
        "h": "What slows down or fails a review",
        "p": [
          "A review stalls when the documents are unrelated to the amount, cover a different account or are screenshots with no statement pages. A customer should send original PDF statements from the bank or exchange through the official secure portal. Never share passwords or sign in through a link an employee sends in a chat."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a crypto exchange ask for source of funds, and what proof works?",
        "a": "An exchange asks for source of funds when a deposit or trade is larger than usual for the account, when the customer is in a higher-risk category or when the blockchain analysis shows a risky link. Accepted evidence usually includes bank statements, payslips, tax returns, sale contracts, loan agreements and records from another regulated exchange. The documents must show the money is lawfully the customer's; a screenshot of a balance is not enough."
      },
      {
        "q": "Can the exchange freeze my account if I do not answer?",
        "a": "Yes. Until the source of funds is understood, the firm can restrict deposits, withdrawals or trading to meet its AML duties. Most exchanges lift the restriction once the documents are reviewed."
      },
      {
        "q": "Is it safe to send bank statements through an exchange support chat?",
        "a": "Use the exchange's official secure upload, not a chat link or an email reply. Never share online banking passwords or a verification code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-cex-travel-rule-destination-exchange-name.html",
        "t": "Why does my exchange ask for the name of the exchange I'm sending to?",
        "d": "The Travel Rule requires virtual-asset providers to pass the sender's and recipient's names and account information along with a transfer…"
      }
    ]
  },
  {
    "slug": "crypto-reg-pig-butchering-victim-vasp-freeze",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Regulation · Fraud",
    "question": "What should a crypto exchange do when a customer looks like a scam victim?",
    "shortQ": "Employees of a crypto exchange should watch for signs of a romance or investment scam: a customer who is coached by someone online, receives a large incoming transfer then sends it out quickly, or is told to deposit to unlock a withdrawal. The firm should pause the transaction, ask the customer about the person giving instructions, report a suspicious transaction to the FIU and contact the bank or police, while avoiding tipping off the suspected scammer.",
    "title": "Crypto Exchange Response to a Scam Victim | AutoCat",
    "desc": "Employees of a crypto exchange should watch for signs of a romance or investment scam: a customer who is coached by someone online, receives a large incoming transfer then sends it out quickly, or…",
    "keywords": "crypto reg pig butchering victim vasp freeze, regulation fraud, crypto exchange customer",
    "lede": "Pig-butchering scams use exchanges as the last hop. The counter clerk who asks one more question is often the last chance to stop the loss.",
    "short": [
      {
        "b": "Spot the pattern.",
        "t": "Coached transfers and unlock fees are classic scam signs. Pig-butchering scams use exchanges as the last hop."
      },
      {
        "b": "Slow the transaction.",
        "t": "Pause withdrawals, ask questions and document the answers."
      },
      {
        "b": "Report, don't confront.",
        "t": "Tell the FIU and the bank or police; never warn the suspect."
      }
    ],
    "blocks": [
      {
        "h": "Warning signs at the counter or chat",
        "p": [
          "Pig-butchering and fake-investment scams often involve a victim who is guided by a person they met online to deposit money into a crypto platform, sometimes a genuine exchange under a false narrative. The victim may be told the money is for a trading signal, a guaranteed return or a tax payment to release a withdrawal. Red flags include a customer who is reading instructions from a phone, does not know the recipient or is sending funds straight after receiving money from a new bank transfer."
        ],
        "table": {
          "head": [
            "Sign",
            "Risk"
          ],
          "rows": [
            [
              "Customer reads instructions from an online contact",
              "Coached scam"
            ],
            [
              "Large deposit then immediate withdrawal",
              "Money mule or victim funnel"
            ],
            [
              "Told to pay 'tax' or 'fee' to release withdrawal",
              "Advance-fee scam"
            ],
            [
              "Platform app not on official app stores",
              "Fake trading app"
            ],
            [
              "Claims guaranteed high daily returns",
              "Investment fraud"
            ],
            [
              "Customer is reluctant to explain the recipient",
              "Possible coercion or embarrassment"
            ]
          ]
        }
      },
      {
        "h": "What the exchange should do",
        "p": [
          "The exchange should slow the transaction and ask open questions about the recipient and the reason for the transfer. It can hold the withdrawal while the review runs, file a suspicious transaction report with the FIU and contact the victim's bank or the police. It must not tell the customer that the person advising them may be a scammer, because a tip-off can make the victim defend the scammer or let the criminal move the funds."
        ]
      },
      {
        "h": "What the customer should do",
        "p": [
          "A scam victim should stop sending money, gather all the records — chat messages, wallet addresses, transfer screenshots and the other side's phone numbers — and report to the local police and the relevant financial intelligence unit. Speed matters: if the funds are still at an exchange, an early freeze request can preserve part of the loss."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should a crypto exchange do when a customer looks like a scam victim?",
        "a": "Employees of a crypto exchange should watch for signs of a romance or investment scam: a customer who is coached by someone online, receives a large incoming transfer then sends it out quickly, or is told to deposit to unlock a withdrawal. The firm should pause the transaction, ask the customer about the person giving instructions, report a suspicious transaction to the FIU and contact the bank or police, while avoiding tipping off the suspected scammer."
      },
      {
        "q": "Can the exchange return stolen funds to the victim?",
        "a": "Only through the lawful procedure, often after a police order or a fraud investigation. The exchange cannot simply take one customer's balance and pay another without legal authority."
      },
      {
        "q": "Should I tell my family member to stop if I think they are being scammed?",
        "a": "Yes, calmly, and help them contact the police and the exchange's fraud team. Do not accuse them or the scammer in a way that lets the suspect know a report was made."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-p2p-bank-account-frozen.html",
        "t": "My bank account was frozen after a P2P crypto trade — why, and what now?",
        "d": "In a P2P trade you accept a bank transfer from a stranger and release crypto from escrow: if that person's money came from a fraud victim…"
      },
      {
        "h": "/qa/crypto-cex-proof-of-reserves-merkle.html",
        "t": "How do I read an exchange's proof of reserves and Merkle tree report?",
        "d": "A proof-of-reserves report shows two things: the on-chain addresses the exchange controls and a snapshot of customer liabilities; many…"
      },
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      }
    ]
  }
];
