#!/usr/bin/env node
/* =====================================================================
   Batch 38 (2026-12-22): one hundred crypto answers — real-world assets, tokenization, NFTs and on-chain gaming.
   Slugs use prefixes crypto-rwa- and crypto-nft-, disjoint from the
   live 1,600 answers and the sibling staged batches.
   Schema matches tools/qa-pages.batch34_crypto_tax_portfolio.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-rwa-what-is-tokenized-treasury",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Tokenization",
    "question": "What is a tokenized US Treasury product?",
    "shortQ": "A tokenized Treasury product is a blockchain token that represents a share of a fund or a direct holding of short-term US government debt, such as Treasury bills. The issuer holds the bills with a custodian or a fund manager and the token gives the holder a claim on the fund's value. The token can be transferred 24/7 and may be usable as collateral in DeFi, while the underlying yield comes from the Treasury interest minus fees.",
    "title": "Tokenized US Treasury Products Explained | AutoCat",
    "desc": "A tokenized Treasury product is a blockchain token that represents a share of a fund or a direct holding of short-term US government debt, such as Treasury bills.",
    "keywords": "crypto rwa what is tokenized treasury, rwa tokenization, tokenized treasury product",
    "lede": "A tokenized Treasury wraps a real fund of short-term US government debt in a token. The yield is the interest on the debt, not a magic crypto yield.",
    "short": [
      {
        "b": "Backed by Treasuries.",
        "t": "The issuer holds T-bills or a money market fund. A tokenized Treasury wraps a real fund of short-term US government debt in a token."
      },
      {
        "b": "Token is a claim.",
        "t": "Holders have a right to the fund's value."
      },
      {
        "b": "Yield is Treasury interest.",
        "t": "Minus the issuer's fee and the manager's costs."
      }
    ],
    "blocks": [
      {
        "h": "How the structure works",
        "p": [
          "The issuer sets up a fund or a trust that holds short-term US Treasury bills or a government money market fund. It issues a token that represents a share or a claim on the fund. A transfer agent records the ownership and the token contract handles transfers, often with a permissioned allowlist."
        ],
        "table": {
          "head": [
            "Layer",
            "What to verify"
          ],
          "rows": [
            [
              "Issuer",
              "Legal entity, registration and track record"
            ],
            [
              "Underlying",
              "Treasury bills or a money market fund"
            ],
            [
              "Custodian",
              "Where the securities are held"
            ],
            [
              "Fund documents",
              "Rights, fees and redemption terms"
            ],
            [
              "Token contract",
              "Transfer restrictions and freeze power"
            ],
            [
              "Reserve report",
              "Regular attestation or audit"
            ]
          ]
        }
      },
      {
        "h": "Where the yield comes from",
        "p": [
          "The yield comes from the interest the Treasury pays on the bills. The fund manager and the token issuer take fees, and the holder receives the rest, usually through a rising token price or a rebasing balance. A 'yield' above the Treasury rate would signal extra risk or a subsidy."
        ]
      },
      {
        "h": "The risks to check",
        "p": [
          "Check the issuer, the custodian, the fund documents, the reserve report and the redemption route. A token that can be frozen may limit who can redeem. A permissioned token may not be available to every wallet. If the token trades at a discount to net asset value, the market price can differ from the underlying."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a tokenized US Treasury product?",
        "a": "A tokenized Treasury product is a blockchain token that represents a share of a fund or a direct holding of short-term US government debt, such as Treasury bills. The issuer holds the bills with a custodian or a fund manager and the token gives the holder a claim on the fund's value. The token can be transferred 24/7 and may be usable as collateral in DeFi, while the underlying yield comes from the Treasury interest minus fees."
      },
      {
        "q": "Is a tokenized Treasury the same as a stablecoin?",
        "a": "No. A stablecoin targets a fixed dollar value. A tokenized Treasury's value grows with interest and can trade at a small premium or discount to its net asset value."
      },
      {
        "q": "Can I lose money in a tokenized Treasury?",
        "a": "The Treasury default risk is very low, but you can lose through fees, a depeg in the market price, an issuer or custodian failure or a contract bug."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-squads-create-multisig-treasury.html",
        "t": "How do I create a multisig wallet on Squads for a team treasury?",
        "d": "In Squads Protocol's app choose Create Multisig, add the member wallets, set the threshold (for example 2 of 3) and sign the creation…"
      },
      {
        "h": "/qa/solana-raydium-amm-v4-constant-product.html",
        "t": "How does a Raydium AMM v4 pool price a token with x × y = k?",
        "d": "A Raydium AMM v4 pool is a constant-product market maker: it keeps the product of its two token reserves constant, so buying one token…"
      },
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tbill-funds-buidl-ousg",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Treasury",
    "question": "How do tokenized Treasury funds like BUIDL or OUSG work?",
    "shortQ": "Tokenized Treasury funds such as BlackRock's BUIDL and Ondo's OUSG hold short-term US Treasury bills and repo, and issue a token representing a share of the fund. The funds are offered through a qualified or accredited investor route, with a transfer agent and a permissioned token. The holder earns the Treasury yield minus the fund fees. BUIDL is designed for institutional investors and OUSG for qualified buyers, so access depends on the jurisdiction.",
    "title": "Tokenized Treasury Funds: BUIDL and OUSG Explained | AutoCat",
    "desc": "Tokenized Treasury funds such as BlackRock's BUIDL and Ondo's OUSG hold short-term US Treasury bills and repo, and issue a token representing a share of the fund.",
    "keywords": "crypto rwa tbill funds buidl ousg, rwa treasury, tokenized treasury funds",
    "lede": "These funds are real Treasury portfolios wrapped in a token. The differences are who can buy, the fee, the redemption terms and the transfer restrictions.",
    "short": [
      {
        "b": "Treasury portfolio.",
        "t": "T-bills, repo and cash held by a custodian. These funds are real Treasury portfolios wrapped in a token."
      },
      {
        "b": "Permissioned token.",
        "t": "Investors must be qualified or accredited."
      },
      {
        "b": "NAV and yield.",
        "t": "The token tracks the fund's net asset value."
      }
    ],
    "blocks": [
      {
        "h": "What the funds hold",
        "p": [
          "BUIDL is a BlackRock fund tokenized through a transfer agent and offered to qualified investors. It invests in short-term Treasury bills, cash and repo. OUSG is an Ondo product that provides exposure to short-term US Treasuries and is available to qualified or accredited investors. Both aim to pay the Treasury yield minus fees."
        ],
        "table": {
          "head": [
            "Feature",
            "Typical setup"
          ],
          "rows": [
            [
              "Underlying",
              "Short-term US Treasuries and repo"
            ],
            [
              "Access",
              "Qualified or accredited investors, KYC"
            ],
            [
              "Token",
              "Permissioned ERC-20 or similar"
            ],
            [
              "Yield",
              "Treasury yield minus fees"
            ],
            [
              "Redemption",
              "Issuer or partner at NAV"
            ],
            [
              "Reporting",
              "Regular fund and reserve reports"
            ]
          ]
        }
      },
      {
        "h": "Who can invest",
        "p": [
          "The tokens use allowlists and KYC because they represent securities or fund units. A buyer must pass the issuer's or the platform's onboarding. The funds usually require a minimum investment and may be restricted to specific jurisdictions."
        ]
      },
      {
        "h": "How redemption works",
        "p": [
          "Redemption happens through the issuer or an authorised platform at the fund's net asset value, often with a settlement delay. Some versions have a 24/7 redemption through a partner. The token can also trade on a secondary venue but may trade at a premium or discount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do tokenized Treasury funds like BUIDL or OUSG work?",
        "a": "Tokenized Treasury funds such as BlackRock's BUIDL and Ondo's OUSG hold short-term US Treasury bills and repo, and issue a token representing a share of the fund. The funds are offered through a qualified or accredited investor route, with a transfer agent and a permissioned token. The holder earns the Treasury yield minus the fund fees. BUIDL is designed for institutional investors and OUSG for qualified buyers, so access depends on the jurisdiction."
      },
      {
        "q": "Can a retail investor buy BUIDL or OUSG directly?",
        "a": "Usually not. These products target qualified or accredited investors and require onboarding. Retail access may come through a partner or a tokenized wrapper with its own terms."
      },
      {
        "q": "Is the token price always exactly one dollar?",
        "a": "No. The fund's net asset value rises with yield, and a secondary market price can trade above or below that value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
        "d": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold…"
      },
      {
        "h": "/qa/solana-squads-create-multisig-treasury.html",
        "t": "How do I create a multisig wallet on Squads for a team treasury?",
        "d": "In Squads Protocol's app choose Create Multisig, add the member wallets, set the threshold (for example 2 of 3) and sign the creation…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-money-market-fund-yield",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Yield",
    "question": "Where does the yield on a tokenized money market fund come from?",
    "shortQ": "A tokenized money market fund holds short-term, low-risk debt such as Treasury bills, commercial paper and repo. The yield is the interest on those instruments minus the fund's management fee and the token platform's fee. The rate changes with short-term interest rates. A yield significantly higher than the Treasury bill rate usually comes from a different asset mix, leverage or a fee subsidy.",
    "title": "Tokenized Money Market Fund Yield Sources | AutoCat",
    "desc": "A tokenized money market fund holds short-term, low-risk debt such as Treasury bills, commercial paper and repo.",
    "keywords": "crypto rwa tokenized money market fund yield, rwa yield, yield tokenized money",
    "lede": "The yield is the interest on the fund's short-term debt. It is not a fixed rate and it changes when central bank rates change.",
    "short": [
      {
        "b": "Short-term debt.",
        "t": "T-bills, repo and commercial paper. The yield is the interest on the fund's short-term debt."
      },
      {
        "b": "Net of fees.",
        "t": "Management and platform fees reduce the yield."
      },
      {
        "b": "Rate-linked.",
        "t": "The yield moves with short-term interest rates."
      }
    ],
    "blocks": [
      {
        "h": "What a money market fund holds",
        "p": [
          "A government money market fund holds short-dated US Treasury bills, agency paper and repurchase agreements. A broader fund may also hold high-grade commercial paper. The fund earns interest on those assets and distributes it to holders after expenses."
        ],
        "table": {
          "head": [
            "Asset",
            "Share of a typical government MMF"
          ],
          "rows": [
            [
              "US Treasury bills",
              "Majority"
            ],
            [
              "Treasury repo",
              "A portion"
            ],
            [
              "Agency paper",
              "Some funds"
            ],
            [
              "Cash",
              "Small reserve"
            ],
            [
              "Commercial paper",
              "In broader funds only"
            ],
            [
              "Duration",
              "Very short; often days"
            ]
          ]
        }
      },
      {
        "h": "How the yield reaches the token",
        "p": [
          "The token issuer passes the fund's return to token holders, either by increasing the token's net asset value or by rebasing the balance. The yield quoted on a dashboard is usually annualised and can change daily. The fund's fee and the platform's fee are deducted before the holder sees the return."
        ]
      },
      {
        "h": "How to compare the rates",
        "p": [
          "Compare the token's yield with the current Treasury bill rate and the fund's expense ratio. A large premium may mean a different asset mix, a promotional subsidy or a longer duration. Read the fund's holdings and its duration before choosing it for cash management."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the yield on a tokenized money market fund come from?",
        "a": "A tokenized money market fund holds short-term, low-risk debt such as Treasury bills, commercial paper and repo. The yield is the interest on those instruments minus the fund's management fee and the token platform's fee. The rate changes with short-term interest rates. A yield significantly higher than the Treasury bill rate usually comes from a different asset mix, leverage or a fee subsidy."
      },
      {
        "q": "Is the yield guaranteed?",
        "a": "No. The fund's yield changes with short-term interest rates and the portfolio. The principal is not insured like a bank deposit."
      },
      {
        "q": "Why is a tokenized fund yield lower than a DeFi lending rate?",
        "a": "DeFi yields can include token incentives and higher borrower risk. A Treasury fund holds low-risk government debt, so its yield is closer to the policy rate minus fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-blast-eth-yield-claim-gas.html",
        "t": "Why can't I claim my Blast ETH yield or gas revenue, and what gas does it need?",
        "d": "Blast pays native ETH yield from staked L1 ETH to bridged ETH/WETH balances and shares gas revenue with contracts; claiming is a…"
      },
      {
        "h": "/qa/solana-usdc-lending-yield-where.html",
        "t": "Where can I earn yield on USDC on Solana, and which option is safest?",
        "d": "On Solana USDC yield comes from lending it in money markets (Kamino, MarginFi, Save/Solend), providing liquidity in stable pairs, or…"
      },
      {
        "h": "/qa/crypto-staking-avs-restaking-rewards.html",
        "t": "What is an AVS in EigenLayer restaking, and where do restaking rewards come from?",
        "d": "An Actively Validated Service (AVS) is a protocol that uses EigenLayer's delegated stake to secure its operations; rewards come from the…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-stocks-xstocks",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Equities",
    "question": "How do tokenized stocks like xStocks work?",
    "shortQ": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share. The token is usually issued by a special purpose vehicle or a broker that holds the share or a derivative, and it can be traded 24/7 on-chain. Holders may get dividends or corporate actions through the issuer. A tokenized stock is not a direct shareholder record and can carry issuer, counterparty and regulatory risk.",
    "title": "Tokenized Stocks (xStocks): How They Work | AutoCat",
    "desc": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share.",
    "keywords": "crypto rwa tokenized stocks xstocks, rwa equities, tokenized stocks like",
    "lede": "A tokenized stock gives price exposure to a real share through an issuer. It is not the same as holding the share in a brokerage account.",
    "short": [
      {
        "b": "Price exposure, not the share.",
        "t": "The token tracks the stock price through an issuer. A tokenized stock gives price exposure to a real share through an issuer."
      },
      {
        "b": "Issuer holds the share.",
        "t": "The underlying is held by a broker or SPV."
      },
      {
        "b": "Trading 24/7, settlement T+0.",
        "t": "The token trades on-chain."
      }
    ],
    "blocks": [
      {
        "h": "The structure behind a tokenized stock",
        "p": [
          "The issuer, such as a broker-dealer or a special purpose vehicle, buys the underlying shares or a total-return swap. It issues tokens on a blockchain on a one-to-one or a proportional basis. The token can trade on approved venues or DEXs against stablecoins."
        ],
        "table": {
          "head": [
            "Topic",
            "What to check"
          ],
          "rows": [
            [
              "Issuer",
              "Broker or SPV and its regulation"
            ],
            [
              "Underlying",
              "Real share or total-return swap"
            ],
            [
              "Redemption",
              "Can it be redeemed for the share or cash"
            ],
            [
              "Dividends",
              "How and when they are passed on"
            ],
            [
              "Voting rights",
              "Holder rights, if any"
            ],
            [
              "Trading hours",
              "24/7 price vs the stock exchange"
            ]
          ]
        }
      },
      {
        "h": "Dividends and corporate actions",
        "p": [
          "Dividends and splits are reflected by the issuer through a distribution, a token adjustment or a reinvestment. A token holder is not automatically on the company's shareholder register, so voting rights may be limited or absent. The issuer's terms set out the entitlements."
        ]
      },
      {
        "h": "The risks to check",
        "p": [
          "Check who holds the underlying, whether the token is backed by real shares or a derivative, the redemption route and the jurisdictions where it can be sold. A tokenized stock can trade at a premium or discount when the market is closed or when redemptions are limited. Regulatory status varies by country."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do tokenized stocks like xStocks work?",
        "a": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share. The token is usually issued by a special purpose vehicle or a broker that holds the share or a derivative, and it can be traded 24/7 on-chain. Holders may get dividends or corporate actions through the issuer. A tokenized stock is not a direct shareholder record and can carry issuer, counterparty and regulatory risk."
      },
      {
        "q": "Can I redeem a tokenized stock for the actual share?",
        "a": "Some issuers allow redemption for the underlying share or cash through a broker, others do not. Check the terms and the eligible jurisdictions."
      },
      {
        "q": "Why does the token price move when the stock market is closed?",
        "a": "The token trades 24/7, so its price can move on news or crypto market flows while the underlying market is shut. It may not match the next opening price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
        "d": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build…"
      },
      {
        "h": "/qa/windows-fullwidth-halfwidth-hangul-wake.html",
        "t": "Why is my Korean keyboard typing full-width letters like ｗａｋｅ?",
        "d": "Full-width letters like ｗａｋｅ: the IME width switch"
      },
      {
        "h": "/qa/crypto-l2-custom-gas-token-opbnb.html",
        "t": "Why do some L2s like opBNB use a different token for gas, and how does a custom gas token work?",
        "d": "Some L2s set their native gas token to something other than ETH — opBNB uses BNB, Mantle uses MNT and Celo uses CELO — so fees are paid in…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-stock-24h-trading",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Equities",
    "question": "Why does a tokenized stock trade at night or at a premium?",
    "shortQ": "A tokenized stock trades on-chain around the clock while the stock exchange is only open for part of the day. At night the token price is set by crypto market supply and demand, so it can differ from the stock's closing price. A premium or discount can also come from limited redemption, thin liquidity or a view on the company's news. The gap usually narrows when the underlying market opens and the issuer can create or redeem tokens.",
    "title": "Tokenized Stock 24/7 Trading and Price Gaps | AutoCat",
    "desc": "A tokenized stock trades on-chain around the clock while the stock exchange is only open for part of the day.",
    "keywords": "crypto rwa tokenized stock 24h trading, rwa equities, tokenized stock trade",
    "lede": "A token can trade when the stock cannot. The price at night is a crypto market guess at the next open, not the exchange price.",
    "short": [
      {
        "b": "24/7 trading.",
        "t": "The token market is open while the stock exchange is closed. A token can trade when the stock cannot."
      },
      {
        "b": "Price gap.",
        "t": "An overnight move can be a premium or discount."
      },
      {
        "b": "Arbitrage closes it.",
        "t": "Creators and redeemers narrow the gap when markets open."
      }
    ],
    "blocks": [
      {
        "h": "Why the price can diverge",
        "p": [
          "The token price is set by buyers and sellers on-chain. During US market hours the issuer or market makers can create and redeem the token against the underlying and keep the price close to the share price. After the close, the underlying cannot be traded, so the token price reflects expectations about the next open and crypto liquidity."
        ],
        "table": {
          "head": [
            "Condition",
            "Likely price behaviour"
          ],
          "rows": [
            [
              "Market hours, deep liquidity",
              "Price close to the share"
            ],
            [
              "After hours, strong news",
              "Premium or discount to the close"
            ],
            [
              "Weekend, thin volume",
              "Wider swings"
            ],
            [
              "Redemption paused",
              "Larger gap and speculative price"
            ],
            [
              "Issuer adds liquidity",
              "Gap narrows"
            ]
          ]
        }
      },
      {
        "h": "How market makers close the gap",
        "p": [
          "If the token trades at a premium, a market maker who can create tokens can sell them and redeem for the share when the market opens, capturing the difference. That arbitrage depends on the creation and redemption window, the fees and the liquidity of the token."
        ]
      },
      {
        "h": "The risks of overnight trading",
        "p": [
          "For a trader, the overnight price can be a leading signal or a trap. Thin liquidity can make the price move sharply on small trades. Check the premium or discount, the redemption terms and whether the issuer operates on weekends and holidays."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a tokenized stock trade at night or at a premium?",
        "a": "A tokenized stock trades on-chain around the clock while the stock exchange is only open for part of the day. At night the token price is set by crypto market supply and demand, so it can differ from the stock's closing price. A premium or discount can also come from limited redemption, thin liquidity or a view on the company's news. The gap usually narrows when the underlying market opens and the issuer can create or redeem tokens."
      },
      {
        "q": "Is a tokenized stock a good way to trade pre-market?",
        "a": "It can give early price discovery, but the liquidity and gap risk are real. Treat it as a separate market, not a guarantee of the opening price."
      },
      {
        "q": "Can the token price go above the share price?",
        "a": "Yes, especially when the underlying market is closed or redemptions are limited. A premium can persist if new tokens cannot be created quickly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      },
      {
        "h": "/qa/crypto-crypto-com-withdrawal-whitelist-24h.html",
        "t": "Why can't I withdraw from Crypto.com to a new address for 24 hours?",
        "d": "Crypto.com puts a newly registered withdrawal address on a 24-hour hold before it can be used, and every withdrawal also needs email and…"
      },
      {
        "h": "/qa/crypto-okx-2fa-reset-withdrawal-24h.html",
        "t": "Why is my OKX withdrawal suspended for 24 hours after I changed security settings?",
        "d": "OKX places a 24-hour withdrawal suspension after sensitive security changes such as resetting the password or 2FA, changing the linked…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-gold-paxg-xaut",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Commodities",
    "question": "How do tokenized gold products like PAXG or XAUT work?",
    "shortQ": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually one troy ounce or a fraction. The issuer publishes a reserve report and allows redemption for physical gold or cash under its terms. The token trades 24/7 on crypto venues, so its price can differ from the London gold price and the redemption fee can be significant.",
    "title": "Tokenized Gold (PAXG, XAUT): How It Works | AutoCat",
    "desc": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually one troy ounce or a fraction.",
    "keywords": "crypto rwa tokenized gold paxg xaut, rwa commodities, tokenized gold products",
    "lede": "A tokenized gold token is a claim on gold in a vault. The price tracks gold, but the custody, fees and redemption rules belong to the issuer.",
    "short": [
      {
        "b": "Gold in a vault.",
        "t": "The issuer holds physical bars with a custodian. A tokenized gold token is a claim on gold in a vault."
      },
      {
        "b": "One token, a set weight.",
        "t": "Each token represents a fixed amount of fine gold."
      },
      {
        "b": "Redeem under terms.",
        "t": "Physical redemption usually has a minimum and a fee."
      }
    ],
    "blocks": [
      {
        "h": "How the backing works",
        "p": [
          "PAXG and XAUT are issued against gold bars held in an allocated or pooled vault. The issuer publishes a reserve report and the vault's list of bars. The token is an ERC-20 on Ethereum and can trade on exchanges or be used in DeFi."
        ],
        "table": {
          "head": [
            "Check",
            "Question to ask"
          ],
          "rows": [
            [
              "Vault custodian",
              "Who stores the gold and where"
            ],
            [
              "Reserve report",
              "Audited bar list and frequency"
            ],
            [
              "Token representation",
              "Gold weight per token"
            ],
            [
              "Redemption",
              "Minimum, fee and physical or cash"
            ],
            [
              "Contract admin",
              "Can the issuer freeze or pause transfers"
            ],
            [
              "Market price",
              "Premium or discount to spot gold"
            ]
          ]
        }
      },
      {
        "h": "Price and redemption",
        "p": [
          "The token price follows the gold price but the crypto market can push it to a premium or discount. Redemption for physical gold usually requires a minimum amount (for example, a full bar or a large weight) and a fee. A cash redemption may be available through a dealer."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Check the custodian, the vault audit report, the redemption terms and the issuer's regulatory status. Tokenized gold can be frozen or paused by the issuer if the contract allows it. It is not the same as holding an allocated gold bar in your own vault."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do tokenized gold products like PAXG or XAUT work?",
        "a": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually one troy ounce or a fraction. The issuer publishes a reserve report and allows redemption for physical gold or cash under its terms. The token trades 24/7 on crypto venues, so its price can differ from the London gold price and the redemption fee can be significant."
      },
      {
        "q": "Is tokenized gold the same as owning a gold ETF?",
        "a": "No. An ETF holds gold or gold-related assets in a fund structure. A token is a direct claim issued by a token provider, with its own custodian and redemption terms."
      },
      {
        "q": "Can I get physical gold for my PAXG or XAUT?",
        "a": "Usually only for a large minimum amount and after KYC and fees. Most retail holders sell the token on a market instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-scam-task-like-subscribe-deposit.html",
        "t": "Is a job paying me to like videos or complete tasks and then asking for a crypto deposit a scam?",
        "d": "Yes — this is a task scam (also called click-farming): the platform pays small commissions for likes, reviews or 'order boosting' to build…"
      },
      {
        "h": "/qa/solana-backpack-mad-lads-staking.html",
        "t": "Why can't I stake or unstake my Mad Lads in Backpack, or where are my staking rewards?",
        "d": "Mad Lads staking is an xNFT app that runs inside Backpack; the Mad Lad stays in your wallet while a soulbound coin balance accrues to that…"
      },
      {
        "h": "/qa/crypto-l2-zk-rollup-withdrawal-finality-time.html",
        "t": "How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?",
        "d": "A ZK rollup withdrawal waits for the batch containing it to be proven and the proof verified on Ethereum, which is typically hours rather…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-real-estate-fractional",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Real Estate",
    "question": "How does fractional real estate tokenization work?",
    "shortQ": "In a fractional real estate tokenization, a property is held by a special purpose vehicle or a fund and the token represents a fraction of the ownership or of a beneficial interest. Investors buy tokens for a share of the rent and any capital gain. The property is managed by a professional manager, and redemptions and transfers may be restricted because real estate is illiquid. The legal structure and the jurisdiction determine the rights of the token holder.",
    "title": "Fractional Real Estate Tokenization Explained | AutoCat",
    "desc": "In a fractional real estate tokenization, a property is held by a special purpose vehicle or a fund and the token represents a fraction of the ownership or of a beneficial interest.",
    "keywords": "crypto rwa tokenized real estate fractional, rwa real estate, fractional real estate",
    "lede": "A tokenized property splits a building into tokens. The holder gets a share of the rent and the value, but the building cannot be sold as fast as a coin.",
    "short": [
      {
        "b": "SPV holds the property.",
        "t": "The token is a share or a beneficial interest. A tokenized property splits a building into tokens."
      },
      {
        "b": "Rent and gains flow.",
        "t": "Distributions depend on the lease and the manager."
      },
      {
        "b": "Illiquid by nature.",
        "t": "Redemptions take time or need a buyer."
      }
    ],
    "blocks": [
      {
        "h": "The legal structure",
        "p": [
          "A property is transferred to a special purpose vehicle (SPV) or a real estate fund. The SPV issues shares or tokens that represent a fraction of the equity or a beneficial interest. The token holder's rights come from the SPV documents and the local property law, not from the token alone."
        ],
        "table": {
          "head": [
            "Layer",
            "What to check"
          ],
          "rows": [
            [
              "Property",
              "Title, location, valuation and occupancy"
            ],
            [
              "SPV",
              "Legal form, ownership and debt"
            ],
            [
              "Token rights",
              "Equity, debt or revenue share"
            ],
            [
              "Manager",
              "Experience and fees"
            ],
            [
              "Distribution",
              "Schedule and reserves"
            ],
            [
              "Exit",
              "Secondary market or manager redemption"
            ]
          ]
        }
      },
      {
        "h": "How returns are paid",
        "p": [
          "The SPV collects rent and pays property costs, the manager's fee and any debt service. The net income is distributed to token holders as set out in the documents. A sale of the property or a refinancing may produce a capital gain."
        ]
      },
      {
        "h": "Risks and exit routes",
        "p": [
          "Real estate is illiquid. A tokenized property may have a secondary market with a wide spread or a redemption window controlled by the manager. There may be leverage and a liquidation risk. Read the SPV documents, the manager's track record and the property's valuation and occupancy."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does fractional real estate tokenization work?",
        "a": "In a fractional real estate tokenization, a property is held by a special purpose vehicle or a fund and the token represents a fraction of the ownership or of a beneficial interest. Investors buy tokens for a share of the rent and any capital gain. The property is managed by a professional manager, and redemptions and transfers may be restricted because real estate is illiquid. The legal structure and the jurisdiction determine the rights of the token holder."
      },
      {
        "q": "Do token holders own the building directly?",
        "a": "Usually through an SPV or a fund, not by a direct deed. The legal rights depend on the SPV structure and the jurisdiction."
      },
      {
        "q": "Can I sell my real estate tokens quickly?",
        "a": "Not usually. Real estate tokens are illiquid and a secondary sale may take time or face a wide spread."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-dns-hijack-defi-frontend.html",
        "t": "Can a DNS hijack make a real DeFi website load a drainer?",
        "d": "Yes: if an attacker takes control of a domain's DNS records — via the registrar, DNS provider or the owner's email — visitors typing the…"
      },
      {
        "h": "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        "t": "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
        "d": "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-private-credit-fund",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Credit",
    "question": "What is a tokenized private credit fund?",
    "shortQ": "A tokenized private credit fund pools investor money to lend to companies or projects that may not access a bank or a bond market. The fund holds the loans, and a token represents a share in the fund's net asset value. The yield comes from the interest on the loans minus fees and defaults. The assets are less liquid than Treasury bills, and the valuation is based on the loans' carrying value rather than a daily market price.",
    "title": "Tokenized Private Credit Funds Explained | AutoCat",
    "desc": "A tokenized private credit fund pools investor money to lend to companies or projects that may not access a bank or a bond market.",
    "keywords": "crypto rwa tokenized private credit fund, rwa credit, tokenized private credit",
    "lede": "A tokenized private credit fund wraps a portfolio of loans in a token. The yield is borrower interest, and the main risk is default and valuation.",
    "short": [
      {
        "b": "Loans to borrowers.",
        "t": "Companies, fintech lenders or real-world projects. A tokenized private credit fund wraps a portfolio of loans in a token."
      },
      {
        "b": "Yield is interest.",
        "t": "Minus fees, losses and cash reserves."
      },
      {
        "b": "Not a daily market.",
        "t": "The token value comes from the loan marks."
      }
    ],
    "blocks": [
      {
        "h": "How the fund earns yield",
        "p": [
          "The fund lends money to borrowers through senior or mezzanine loans, invoice financing or consumer credit. The loans pay interest and principal. The fund pays its manager and the token issuer, and passes the net interest to token holders through a changing net asset value or a distribution."
        ],
        "table": {
          "head": [
            "Risk",
            "What to look at"
          ],
          "rows": [
            [
              "Credit risk",
              "Borrower quality and default history"
            ],
            [
              "Concentration",
              "Largest loans as a share of the fund"
            ],
            [
              "Liquidity",
              "Redemption terms and gates"
            ],
            [
              "Valuation",
              "Independent marks and audit"
            ],
            [
              "Structure",
              "Seniority, collateral and covenants"
            ],
            [
              "Fees",
              "Management and performance fees"
            ]
          ]
        }
      },
      {
        "h": "Why it is riskier than Treasuries",
        "p": [
          "Private credit has credit risk, illiquidity and valuation risk. A default or a delay in repayment reduces the fund's value. The loans are not traded daily, so the net asset value depends on the manager's valuation and the borrower's performance. A high yield often reflects a higher-risk borrower or a lower liquidity."
        ]
      },
      {
        "h": "How to assess the fund",
        "p": [
          "Check the manager's track record, the borrower concentration, the loan terms, the default history and the valuation policy. Is there an independent auditor or trustee? Can redemptions be gated? A tokenized private credit fund is not a money market fund."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a tokenized private credit fund?",
        "a": "A tokenized private credit fund pools investor money to lend to companies or projects that may not access a bank or a bond market. The fund holds the loans, and a token represents a share in the fund's net asset value. The yield comes from the interest on the loans minus fees and defaults. The assets are less liquid than Treasury bills, and the valuation is based on the loans' carrying value rather than a daily market price."
      },
      {
        "q": "Is tokenized private credit as safe as T-bills?",
        "a": "No. Treasury bills are government debt; private credit is lending to companies with default risk and less liquidity."
      },
      {
        "q": "Why is the yield higher than a Treasury fund?",
        "a": "Investors are paid for the extra credit risk, illiquidity and complexity. The higher yield is not free."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-your-connection-is-not-private.html",
        "t": "How do I fix Your connection is not private in Chrome?",
        "d": "Your connection is not private: which certificate error you have"
      },
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the…"
      },
      {
        "h": "/qa/solana-trading-bot-private-key-security.html",
        "t": "How do I keep my Solana trading bot's private key safe if I run it myself?",
        "d": "Give the bot a dedicated hot wallet holding only the trading float, keep its key in an environment variable or an encrypted file readable…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-erc3643-permissioned-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Standards",
    "question": "What is ERC-3643 and how does a permissioned token work?",
    "shortQ": "ERC-3643 is a token standard for permissioned real-world asset tokens. Its transfer function checks that both the sender and the recipient are whitelisted and that the transfer complies with the token's rules before moving tokens. An on-chain identity registry links wallets to verified identities, and an agent or compliance role can freeze, recover or force a transfer when the law requires. The standard is used for security tokens and regulated assets.",
    "title": "ERC-3643 Permissioned Security Token Standard | AutoCat",
    "desc": "ERC-3643 is a token standard for permissioned real-world asset tokens. Its transfer function checks that both the sender and the recipient are whitelisted and that the transfer complies with the…",
    "keywords": "crypto rwa erc3643 permissioned token, rwa standards, 3643 permissioned token",
    "lede": "ERC-3643 is a security-token standard with KYC built into the transfer. Unverified wallets cannot receive the token.",
    "short": [
      {
        "b": "Whitelist checks.",
        "t": "The contract checks both wallets against a registry. ERC-3643 is a security-token standard with KYC built into the transfer."
      },
      {
        "b": "Rules before transfer.",
        "t": "Jurisdiction, lockup and transfer limits are enforced."
      },
      {
        "b": "Admin controls.",
        "t": "Freeze, recovery and forced transfers for compliance."
      }
    ],
    "blocks": [
      {
        "h": "How the standard works",
        "p": [
          "ERC-3643 uses a token contract that calls a compliance contract and an identity registry on every transfer. The identity registry maps each wallet to an on-chain identity that has passed KYC. If the sender or the recipient is not verified, or the transfer breaks a rule, the token blocks it."
        ],
        "table": {
          "head": [
            "Component",
            "Function"
          ],
          "rows": [
            [
              "Token",
              "The ERC-3643 token contract"
            ],
            [
              "Identity registry",
              "Verified wallet-to-identity mapping"
            ],
            [
              "Compliance",
              "Transfer rules and limits"
            ],
            [
              "Agent roles",
              "Mint, burn, freeze and recovery"
            ],
            [
              "Investor registry",
              "KYC status and country"
            ],
            [
              "Transfer",
              "Checked against the registry and rules"
            ]
          ]
        }
      },
      {
        "h": "The roles in the contract",
        "p": [
          "The contract has roles such as the token agent, the compliance officer and the identity registry manager. These roles can add or remove verified wallets, freeze an address, recover tokens from a lost wallet or force a transfer under a court order."
        ]
      },
      {
        "h": "Why it suits regulated assets",
        "p": [
          "Regulated securities need know-your-customer, transfer restrictions, lockups and recovery. ERC-3643 gives the issuer and the transfer agent controls that match those obligations. The trade-off is less composability: a DeFi protocol cannot accept the token unless it is also whitelisted."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-3643 and how does a permissioned token work?",
        "a": "ERC-3643 is a token standard for permissioned real-world asset tokens. Its transfer function checks that both the sender and the recipient are whitelisted and that the transfer complies with the token's rules before moving tokens. An on-chain identity registry links wallets to verified identities, and an agent or compliance role can freeze, recover or force a transfer when the law requires. The standard is used for security tokens and regulated assets."
      },
      {
        "q": "Can anyone hold an ERC-3643 token?",
        "a": "Only wallets verified in the identity registry, usually after KYC. A transfer to an unverified wallet will fail."
      },
      {
        "q": "Can the issuer freeze my tokens?",
        "a": "Yes, if the agent role is used under the token's terms. That control is part of the compliance design, not a bug."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
        "d": "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart…"
      },
      {
        "h": "/qa/crypto-erc4626-vault-share-price-donation-attack.html",
        "t": "Why does an ERC-4626 vault share price jump after a donation, and how does the inflation attack work?",
        "d": "ERC-4626 vaults price shares as assets divided by supply, so if the vault values its assets by its token balance, an attacker can deposit…"
      },
      {
        "h": "/qa/crypto-eth-erc1967-proxy-storage-slot.html",
        "t": "How do ERC-1967 proxy contracts store the implementation address, and how do I read it?",
        "d": "ERC-1967 stores the implementation address at a fixed storage slot, keccak256('eip1967.proxy.implementation') minus 1, so the proxy's own…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-erc1400-security-token-standard",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Standards",
    "question": "What is ERC-1400 and how does it differ from ERC-3643?",
    "shortQ": "ERC-1400 is a security-token standard built from ERC-20 and ERC-777 components with partitions for different share classes, transfer restrictions and document management. ERC-3643 is a newer permissioned token standard with an on-chain identity registry and a compliance contract. Both enforce transfer rules; ERC-1400 focuses on partitioned security tokens, while ERC-3643 focuses on identity-bound compliance and recovery.",
    "title": "ERC-1400 vs ERC-3643 Security Token Standards | AutoCat",
    "desc": "ERC-1400 is a security-token standard built from ERC-20 and ERC-777 components with partitions for different share classes, transfer restrictions and document management.",
    "keywords": "crypto rwa erc1400 security token standard, rwa standards, 1400 differ 3643",
    "lede": "Both are security-token standards, but ERC-1400 is a partition-based suite and ERC-3643 is an identity-and-compliance token.",
    "short": [
      {
        "b": "Partitions.",
        "t": "ERC-1400 keeps separate classes of tokens. Both are security-token standards, but ERC-1400 is a partition-based suite and ERC-3643 is an identity-and-compliance token."
      },
      {
        "b": "Identity registry.",
        "t": "ERC-3643 ties each wallet to a verified identity."
      },
      {
        "b": "Different tools.",
        "t": "Each has its own ecosystem of issuers and agents."
      }
    ],
    "blocks": [
      {
        "h": "How ERC-1400 works",
        "p": [
          "ERC-1400 is a suite of interfaces that support tokenised securities. It uses partitions to separate categories such as locked tokens, shareholder classes or different rights. It adds transfer verification, controller functions and document references to the security."
        ],
        "table": {
          "head": [
            "Feature",
            "ERC-1400",
            "ERC-3643"
          ],
          "rows": [
            [
              "Partitions",
              "Yes",
              "No"
            ],
            [
              "Identity registry",
              "Partial",
              "Built in"
            ],
            [
              "Compliance contract",
              "Yes",
              "Yes"
            ],
            [
              "Recovery",
              "Controller functions",
              "Agent recovery"
            ],
            [
              "Ecosystem",
              "Security token platforms",
              "Transfer agents and regulated issuers"
            ]
          ]
        }
      },
      {
        "h": "Where ERC-3643 differs",
        "p": [
          "ERC-3643, formerly the T-REX protocol, uses an identity registry and a compliance contract. A wallet is bound to a verified identity, and every transfer is checked against the rules. It includes roles for an agent to freeze, recover or force a transfer."
        ]
      },
      {
        "h": "Choosing a standard",
        "p": [
          "The choice depends on the issuer and the venue. ERC-1400 has a longer history in security token offerings; ERC-3643 has gained adoption with transfer agents and regulated platforms. A project should choose the standard its transfer agent, exchange and legal advisers support, because the ecosystem matters as much as the contract."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-1400 and how does it differ from ERC-3643?",
        "a": "ERC-1400 is a security-token standard built from ERC-20 and ERC-777 components with partitions for different share classes, transfer restrictions and document management. ERC-3643 is a newer permissioned token standard with an on-chain identity registry and a compliance contract. Both enforce transfer rules; ERC-1400 focuses on partitioned security tokens, while ERC-3643 focuses on identity-bound compliance and recovery."
      },
      {
        "q": "Can a security token be transferred to any wallet?",
        "a": "No. Both standards check the recipient and the rules. A wallet that is not approved cannot receive the token."
      },
      {
        "q": "Which standard should a new issuer use?",
        "a": "Ask the transfer agent, the listing venue and counsel. The legal and operational fit matters more than the code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-erc721-vs-erc1155.html",
        "t": "What is the difference between ERC-721 and ERC-1155 NFTs?",
        "d": "ERC-721 gives every token a unique ID with its own owner and one token per contract ID, while ERC-1155 is a multi-token standard where a…"
      },
      {
        "h": "/qa/jwt-decode-vs-verify-security.html",
        "t": "Is decoding a JWT in the browser safe, and why is decode not verify?",
        "d": "JWT: why decoding is not verifying"
      },
      {
        "h": "/qa/crypto-bridge-layerzero-oft-dvn-verification.html",
        "t": "What is a LayerZero OFT, and how do DVNs verify a cross-chain message?",
        "d": "An Omnichain Fungible Token is a LayerZero standard where each chain runs a token contract and the LayerZero Endpoint carries a…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-summary-of-terms-rights",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Legal",
    "question": "What should a tokenized asset's terms and rights document include?",
    "shortQ": "The terms of a tokenized real-world asset should state what the token represents, the issuer and the legal structure, the underlying asset and the custodian, the holder's rights to income and redemption, the fees, the lockups, the voting rights and the risk factors. It should explain what happens on a default, a loss or an insolvency and how disputes are resolved. The token contract is only one part of the terms.",
    "title": "Tokenized Asset Terms: What Holders Should Read | AutoCat",
    "desc": "The terms of a tokenized real-world asset should state what the token represents, the issuer and the legal structure, the underlying asset and the custodian, the holder's rights to income and…",
    "keywords": "crypto rwa summary of terms rights, rwa legal, tokenized asset terms",
    "lede": "The token is a wrapper. The rights come from the legal document behind it, so read the document before the chart.",
    "short": [
      {
        "b": "What the token is.",
        "t": "A share, a debt claim or a beneficial interest. The token is a wrapper."
      },
      {
        "b": "How you get paid.",
        "t": "Income, redemption and fees."
      },
      {
        "b": "What happens on failure.",
        "t": "Default, insolvency and dispute terms."
      }
    ],
    "blocks": [
      {
        "h": "The core sections",
        "p": [
          "The terms should identify the issuer and the legal entity that holds the asset, the custodian or trustee, the token's legal nature and the rights attached. They should set out how income is calculated and paid, the fees, the redemption method and timing, and any lockup or transfer restriction."
        ],
        "table": {
          "head": [
            "Section",
            "What to confirm"
          ],
          "rows": [
            [
              "Issuer and structure",
              "Entity, SPV, trustee or fund"
            ],
            [
              "Underlying asset",
              "What is held and by whom"
            ],
            [
              "Rights",
              "Income, redemption, voting and information"
            ],
            [
              "Fees",
              "Management, custody, performance and exit"
            ],
            [
              "Restrictions",
              "Lockup and transfer limits"
            ],
            [
              "Risk and insolvency",
              "Ranking and recovery in a failure"
            ]
          ]
        }
      },
      {
        "h": "The rights that are easy to miss",
        "p": [
          "Read the fine print on voting rights, dilution, the issuer's ability to freeze or recover tokens and any change-of-control or termination clauses. A token that gives a 'share' but no vote or a 'yield' that can be suspended is not the same as a security with those rights."
        ]
      },
      {
        "h": "Questions to ask the issuer",
        "p": [
          "Ask what happens if the custodian fails, who has a claim on the asset in an insolvency, what law and court govern the terms and how disputes are resolved. Compare the terms with the marketing. If the marketing promises more than the document, the document controls."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should a tokenized asset's terms and rights document include?",
        "a": "The terms of a tokenized real-world asset should state what the token represents, the issuer and the legal structure, the underlying asset and the custodian, the holder's rights to income and redemption, the fees, the lockups, the voting rights and the risk factors. It should explain what happens on a default, a loss or an insolvency and how disputes are resolved. The token contract is only one part of the terms."
      },
      {
        "q": "Does the token contract define my rights?",
        "a": "Usually only the transfer mechanics. The legal rights come from the offering document, the fund documents and the law of the issuer's jurisdiction."
      },
      {
        "q": "Can the issuer change the terms?",
        "a": "It depends on the documents and the voting rights. Look for a clause that allows the issuer to amend the terms or suspend redemptions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/git-stash-untracked-files.html",
        "t": "Why does git stash leave my new files behind?",
        "d": "A plain stash saves tracked changes only, unless you pass -u"
      },
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
        "d": "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-transfer-agent-role",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Operations",
    "question": "What does a transfer agent do for a tokenized asset?",
    "shortQ": "A transfer agent keeps the official record of who owns a tokenized security or fund unit, processes transfers, verifies that buyers and sellers meet the KYC and eligibility rules and handles corporate actions such as dividends, splits and redemptions. In a tokenized structure the agent connects the blockchain record with the legal register. The issuer can use an on-chain token while the transfer agent remains the authoritative record for legal ownership.",
    "title": "Transfer Agent Role in Tokenized Assets | AutoCat",
    "desc": "A transfer agent keeps the official record of who owns a tokenized security or fund unit, processes transfers, verifies that buyers and sellers meet the KYC and eligibility rules and handles…",
    "keywords": "crypto rwa transfer agent role, rwa operations, transfer agent tokenized",
    "lede": "The transfer agent is the official registry. The blockchain records the tokens, and the agent reconciles that record with the legal owner list.",
    "short": [
      {
        "b": "Official owner record.",
        "t": "The register of holders for legal purposes. The transfer agent is the official registry."
      },
      {
        "b": "Transfer approval.",
        "t": "Checks KYC and eligibility before a transfer."
      },
      {
        "b": "Corporate actions.",
        "t": "Dividends, splits, redemptions and voting."
      }
    ],
    "blocks": [
      {
        "h": "What the transfer agent does",
        "p": [
          "A transfer agent maintains the issuer's shareholder or unit holder register, records ownership changes, issues new certificates or statements and handles communications with holders. In a tokenized structure, it may also manage the wallet allowlist, the on-chain identity registry and the bridge between the blockchain and the legal register."
        ],
        "table": {
          "head": [
            "Duty",
            "On-chain activity"
          ],
          "rows": [
            [
              "Holder register",
              "Maps wallets to legal owners"
            ],
            [
              "Transfer review",
              "Whitelist and eligibility checks"
            ],
            [
              "Corporate actions",
              "Token adjustment or distribution"
            ],
            [
              "Redemption",
              "Token burn and payment"
            ],
            [
              "Reporting",
              "Statements and tax documents"
            ],
            [
              "Reconciliation",
              "Token supply vs legal register"
            ]
          ]
        }
      },
      {
        "h": "How it interacts with the token",
        "p": [
          "When a token changes hands on-chain, the transfer agent or its smart contract checks that the new holder is eligible. The agent records the legal transfer and, for a redemption, cancels the token and pays the holder. Corporate actions like a dividend or a split are implemented through the token or through a separate distribution."
        ]
      },
      {
        "h": "Why the role matters",
        "p": [
          "Without a transfer agent or an equivalent registry, a token may not be recognised as a legal ownership record. For a regulated security, the agent is part of the compliance chain. Ask who the agent is, whether it is registered and how it reconciles the on-chain balances."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a transfer agent do for a tokenized asset?",
        "a": "A transfer agent keeps the official record of who owns a tokenized security or fund unit, processes transfers, verifies that buyers and sellers meet the KYC and eligibility rules and handles corporate actions such as dividends, splits and redemptions. In a tokenized structure the agent connects the blockchain record with the legal register. The issuer can use an on-chain token while the transfer agent remains the authoritative record for legal ownership."
      },
      {
        "q": "Is the blockchain the legal register of owners?",
        "a": "Not usually. The transfer agent or the company's register is the legal record, and the blockchain is linked to it. The documents should say which one controls."
      },
      {
        "q": "Can I transfer a tokenized security to any wallet?",
        "a": "The transfer agent or the token contract must verify the recipient. A transfer to an unapproved wallet can be rejected or unwound."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/solana-system-transfer-12-byte-instruction-data.html",
        "t": "What are the 12 bytes in a SystemProgram transfer instruction?",
        "d": "The 12 bytes of a System transfer"
      },
      {
        "h": "/qa/http-content-length-vs-chunked-transfer.html",
        "t": "Why does a response have Transfer-Encoding and no Content-Length?",
        "d": "Why a streamed response has no Content-Length"
      }
    ]
  },
  {
    "slug": "crypto-rwa-nav-price-oracle",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Valuation",
    "question": "How is the price of a tokenized asset set from net asset value?",
    "shortQ": "The net asset value (NAV) is the value of the underlying assets minus liabilities, divided by the number of tokens. It is calculated by the fund manager or the issuer, often daily, and published on-chain through an oracle or a data feed. The market price can differ from the NAV because of liquidity, demand or limits on creation and redemption. A large premium or discount is a warning sign.",
    "title": "Tokenized Asset NAV and Price Oracles | AutoCat",
    "desc": "The net asset value (NAV) is the value of the underlying assets minus liabilities, divided by the number of tokens.",
    "keywords": "crypto rwa nav price oracle, rwa valuation, price tokenized asset",
    "lede": "NAV is the value of the assets behind the token. The token's market price can trade away from it when redemptions are slow.",
    "short": [
      {
        "b": "NAV equals assets minus liabilities.",
        "t": "Divided by tokens in issue. NAV is the value of the assets behind the token."
      },
      {
        "b": "Oracle publishes the value.",
        "t": "The on-chain price feed updates the NAV."
      },
      {
        "b": "Market price can differ.",
        "t": "A premium or discount signals friction."
      }
    ],
    "blocks": [
      {
        "h": "How NAV is calculated",
        "p": [
          "For a fund, NAV is the total value of the securities and cash minus fees and liabilities, divided by the tokens outstanding. A Treasury fund's assets are marked at market and accrued interest. A private credit fund's loans are valued by the manager, which makes the NAV more subjective."
        ],
        "table": {
          "head": [
            "Input",
            "Effect on NAV"
          ],
          "rows": [
            [
              "Asset market price",
              "Direct"
            ],
            [
              "Accrued interest",
              "Increases NAV daily"
            ],
            [
              "Management fee",
              "Deducted from NAV"
            ],
            [
              "Liability or debt",
              "Subtracts from NAV"
            ],
            [
              "Valuation method",
              "Marks for private assets"
            ],
            [
              "Oracle update",
              "On-chain NAV timing"
            ]
          ]
        }
      },
      {
        "h": "How the NAV gets on-chain",
        "p": [
          "The issuer or fund administrator publishes the NAV and an oracle or a smart contract records it on-chain for use in lending, collateral or a token price. The oracle must be trusted; a stale or manipulated NAV can misprice the token in DeFi."
        ]
      },
      {
        "h": "Why market price can diverge",
        "p": [
          "The market price of the token on a DEX or exchange can trade at a premium or discount to NAV if creation and redemption are restricted, if liquidity is thin or if the market expects a change. A persistent discount can signal doubts about the issuer or the redemption process."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the price of a tokenized asset set from net asset value?",
        "a": "The net asset value (NAV) is the value of the underlying assets minus liabilities, divided by the number of tokens. It is calculated by the fund manager or the issuer, often daily, and published on-chain through an oracle or a data feed. The market price can differ from the NAV because of liquidity, demand or limits on creation and redemption. A large premium or discount is a warning sign."
      },
      {
        "q": "Does the token always trade at NAV?",
        "a": "No. Creation and redemption should pull the price toward NAV, but the market can trade at a premium or discount."
      },
      {
        "q": "What if the NAV oracle is stale?",
        "a": "DeFi contracts using it may misprice the collateral. Look at the oracle's update time and the issuer's NAV frequency."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      },
      {
        "h": "/qa/shell-set-e-does-not-exit.html",
        "t": "Why does set -e not stop my script when a command fails?",
        "d": "Why set -e does not stop the script"
      },
      {
        "h": "/qa/bash-empty-array-set-u-quoting.html",
        "t": "Why does an empty array under set -u print one blank line and still fail on ${arr[0]}?",
        "d": "An empty array is not an error, but one element of it is"
      }
    ]
  },
  {
    "slug": "crypto-rwa-redemption-in-kind-vs-cash",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Redemption",
    "question": "What is the difference between in-kind and cash redemption?",
    "shortQ": "In-kind redemption gives the holder the underlying asset, such as a share, a Treasury bill or gold. Cash redemption sells the asset for the holder and pays the proceeds in money. In-kind is common for securities and commodities that can be delivered; cash redemption is more convenient for small holders. Both depend on the issuer's terms, the minimum size, the eligibility checks and the settlement time.",
    "title": "In-Kind vs Cash Redemption for Tokenized Assets | AutoCat",
    "desc": "In-kind redemption gives the holder the underlying asset, such as a share, a Treasury bill or gold.",
    "keywords": "crypto rwa redemption in kind vs cash, rwa redemption, difference kind cash",
    "lede": "In-kind pays you in the asset; cash pays you the money after a sale. The choice affects taxes, fees and who can redeem.",
    "short": [
      {
        "b": "In-kind: the asset itself.",
        "t": "Shares, bonds or physical gold are delivered. In-kind pays you in the asset; cash pays you the money after a sale."
      },
      {
        "b": "Cash: sell and pay.",
        "t": "The issuer sells and sends the proceeds."
      },
      {
        "b": "Terms decide.",
        "t": "Minimum size, fees and eligibility apply."
      }
    ],
    "blocks": [
      {
        "h": "How each redemption works",
        "p": [
          "In a cash redemption, the holder returns the token to the issuer or the transfer agent, the issuer sells the underlying asset and pays the cash value minus fees. This is usual for a retail holder of a fund or a Treasury token. Settlement may take several days because the underlying market settles on its own cycle."
        ],
        "table": {
          "head": [
            "Feature",
            "Cash redemption",
            "In-kind redemption"
          ],
          "rows": [
            [
              "What you get",
              "Cash",
              "The underlying asset"
            ],
            [
              "Typical user",
              "Retail or fund holder",
              "Institution or large holder"
            ],
            [
              "Minimum",
              "Often low",
              "Usually large"
            ],
            [
              "Settlement",
              "T+1 to days",
              "Depends on the asset"
            ],
            [
              "Fees",
              "Sale and redemption fee",
              "Transfer and delivery costs"
            ]
          ]
        }
      },
      {
        "h": "When each is used",
        "p": [
          "In an in-kind redemption, the holder receives the underlying shares, bonds, gold bars or other assets. It is common for institutional investors and for commodities where physical delivery is possible. There is usually a minimum size because the underlying is not divisible or because of transfer costs."
        ]
      },
      {
        "h": "The tax and settlement points",
        "p": [
          "The tax treatment of the two routes can differ. A cash redemption may be a taxable sale, while an in-kind redemption could be treated as a distribution of the asset or a tax-neutral exchange in some jurisdictions. Ask an accountant before choosing, and confirm who arranges the transfer and who pays the fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between in-kind and cash redemption?",
        "a": "In-kind redemption gives the holder the underlying asset, such as a share, a Treasury bill or gold. Cash redemption sells the asset for the holder and pays the proceeds in money. In-kind is common for securities and commodities that can be delivered; cash redemption is more convenient for small holders. Both depend on the issuer's terms, the minimum size, the eligibility checks and the settlement time."
      },
      {
        "q": "Can a retail investor redeem for physical gold?",
        "a": "Usually only above a large minimum and with KYC. Most retail holders sell the token on a market instead."
      },
      {
        "q": "Which redemption is better for tax?",
        "a": "It depends on your country. A cash sale is often a taxable disposal, while an in-kind redemption may be treated differently."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs…"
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
    "slug": "crypto-rwa-tokenized-bond-yield",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Bonds",
    "question": "How does a tokenized bond pay interest?",
    "shortQ": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates, and repays the principal at maturity. On-chain, the coupon may be distributed to token holders in a stablecoin or as a token balance increase. The legal claim comes from the bond documents, not from the token contract.",
    "title": "Tokenized Bonds: How Interest Is Paid | AutoCat",
    "desc": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates, and repays the principal at maturity.",
    "keywords": "crypto rwa tokenized bond yield, rwa bonds, tokenized bond interest",
    "lede": "A tokenized bond is a loan to the issuer. The holder receives interest on a schedule and the principal at maturity if the issuer pays.",
    "short": [
      {
        "b": "The token is a debt claim.",
        "t": "The issuer owes coupons and principal. A tokenized bond is a loan to the issuer."
      },
      {
        "b": "Coupon on a schedule.",
        "t": "Fixed or floating, paid in cash or a token."
      },
      {
        "b": "Default risk.",
        "t": "The issuer may not pay."
      }
    ],
    "blocks": [
      {
        "h": "How the coupon works",
        "p": [
          "The bond terms set the coupon rate, the payment dates and the maturity. A fixed-rate bond pays a set amount each period; a floating-rate bond pays a reference rate plus a spread. The issuer transfers the payment to the paying agent, which distributes it to the holders recorded on the payment date."
        ],
        "table": {
          "head": [
            "Bond term",
            "Example"
          ],
          "rows": [
            [
              "Issuer",
              "Company, government or SPV"
            ],
            [
              "Coupon",
              "Fixed 5% or SOFR plus a spread"
            ],
            [
              "Payment dates",
              "Quarterly, semiannual or at maturity"
            ],
            [
              "Maturity",
              "The date principal is repaid"
            ],
            [
              "Seniority",
              "Senior, subordinated or secured"
            ],
            [
              "Default",
              "What happens if the issuer misses a payment"
            ]
          ]
        }
      },
      {
        "h": "How the bond is represented on-chain",
        "p": [
          "On-chain, the token contract may distribute a stablecoin to holders, increase the token's value or rebase the balance to reflect the accrued interest. A permissioned token may require the holder to be on an allowlist. Some bond tokens are offered only to qualified investors."
        ]
      },
      {
        "h": "What to check before buying",
        "p": [
          "Check the issuer's credit, the security or collateral if any, the maturity and the coupon. Read the bond terms for seniority, covenants and default events. A high coupon often reflects a higher credit risk. A tokenized bond is not a bank deposit and may not be insured."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a tokenized bond pay interest?",
        "a": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates, and repays the principal at maturity. On-chain, the coupon may be distributed to token holders in a stablecoin or as a token balance increase. The legal claim comes from the bond documents, not from the token contract."
      },
      {
        "q": "Can a tokenized bond be traded before maturity?",
        "a": "Some tokens trade on a secondary market or a security token venue. Liquidity may be thin and the price may differ from the face value."
      },
      {
        "q": "Is a tokenized bond safer than a corporate bond?",
        "a": "The technology does not change the issuer's credit risk. Check the issuer and the bond terms as you would for any bond."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-defi-lending-interest-tax.html",
        "t": "Is DeFi lending interest taxable in the US?",
        "d": "Yes, interest and yield earned from lending crypto, including through DeFi protocols, is generally ordinary income when received or made…"
      },
      {
        "h": "/qa/solana-solana-pay-qr-expired-message.html",
        "t": "Why does my Solana Pay QR code say 'transaction expired' or fail to scan?",
        "d": "A Solana Pay QR is a URL, not a signed transaction: the wallet builds a fresh transaction when it scans, so 'expired' usually means the…"
      },
      {
        "h": "/qa/solana-token-2022-interest-bearing-explained.html",
        "t": "What is Token-2022's interest-bearing extension, and why does my token balance keep growing?",
        "d": "Token-2022 interest-bearing mints store an interest rate and a start timestamp; wallets that support the extension show a scaled uiAmount…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-etf-options",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Funds",
    "question": "Are tokenized ETFs and funds available on-chain?",
    "shortQ": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued by a fund or a platform that holds the underlying assets with a custodian or broker. The token may be restricted to qualified investors, and its price tracks the fund's net asset value. It is not the same as a listed ETF: the token's liquidity, fees and legal protections depend on the issuer.",
    "title": "Tokenized ETFs and Funds: Access and Risks | AutoCat",
    "desc": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks.",
    "keywords": "crypto rwa tokenized etf options, rwa funds, tokenized etfs funds",
    "lede": "A tokenized fund is a fund share on-chain. The issuer holds the portfolio, and the token is a claim on its net asset value.",
    "short": [
      {
        "b": "Fund share on-chain.",
        "t": "A claim on a portfolio held by the issuer. A tokenized fund is a fund share on-chain."
      },
      {
        "b": "NAV tracking.",
        "t": "The token price follows the fund's net asset value."
      },
      {
        "b": "Issuer risk.",
        "t": "The custodian, fees and access terms matter."
      }
    ],
    "blocks": [
      {
        "h": "How a tokenized fund is structured",
        "p": [
          "The issuer sets up a fund or a feeder fund that holds the portfolio, and issues a token representing a share. The fund's administrator calculates the NAV, and the token may be redeemable through the issuer or a partner. Some products accept stablecoins and invest in Treasury bills; others track a basket of equities."
        ],
        "table": {
          "head": [
            "Feature",
            "Tokenized fund",
            "Listed ETF"
          ],
          "rows": [
            [
              "Trading venue",
              "On-chain or private platform",
              "Stock exchange"
            ],
            [
              "Access",
              "Often qualified investors",
              "Brokerage account"
            ],
            [
              "Liquidity",
              "Depends on issuer and secondary market",
              "Market maker and exchange"
            ],
            [
              "Regulation",
              "Issuer and token regime",
              "Fund and listing rules"
            ],
            [
              "Redemption",
              "Issuer at NAV",
              "Authorised participants"
            ]
          ]
        }
      },
      {
        "h": "Access and restrictions",
        "p": [
          "Access is often restricted to accredited or qualified investors, and the token may be permissioned. The minimum investment can be high. The token's secondary market may be thin, so the NAV is the reference value rather than a guaranteed trading price."
        ]
      },
      {
        "h": "How it differs from a listed ETF",
        "p": [
          "A listed ETF trades on a stock exchange with a market maker, a prospectus and a regulated structure. A tokenized fund is a different wrapper with its own issuer, custody and legal terms. Compare the fee, the custody, the redemption terms and the regulatory protection before assuming they are equivalent."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are tokenized ETFs and funds available on-chain?",
        "a": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued by a fund or a platform that holds the underlying assets with a custodian or broker. The token may be restricted to qualified investors, and its price tracks the fund's net asset value. It is not the same as a listed ETF: the token's liquidity, fees and legal protections depend on the issuer."
      },
      {
        "q": "Can I buy a tokenized ETF from any wallet?",
        "a": "Usually not. The token is often permissioned and requires KYC and an eligible investor status."
      },
      {
        "q": "Does a tokenized fund have the same protections as an ETF?",
        "a": "Not necessarily. The regulatory regime, the custody and the investor protections depend on the issuer and the jurisdiction."
      }
    ],
    "links": [
      {
        "h": "/qa/cors-preflight-options-403-404-fix.html",
        "t": "Why does a CORS preflight come back 404 or 403?",
        "d": "Why the OPTIONS preflight returns 404 or 403"
      },
      {
        "h": "/qa/solana-phantom-no-quotes-available-swap.html",
        "t": "Why does Phantom say “No quotes available” when I swap?",
        "d": "No quote means no route at that size, or the token cannot be traded"
      },
      {
        "h": "/qa/crypto-cex-available-vs-frozen-balance.html",
        "t": "Why can't I withdraw my full balance when the exchange shows it — available vs frozen?",
        "d": "Exchanges split a balance into total, available and frozen (in order) amounts: open orders reserve their notional and fee, pending…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-treasury-defi-yield",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · DeFi",
    "question": "How are tokenized Treasuries used as collateral in DeFi?",
    "shortQ": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle to value the token, sets a loan-to-value ratio and liquidates the collateral if the price falls. The yield on the Treasury token may continue while it is pledged, and the borrower pays interest on the loan. The risks are the issuer, the oracle, the smart contract and the liquidity of the collateral.",
    "title": "Tokenized Treasuries as DeFi Collateral | AutoCat",
    "desc": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins.",
    "keywords": "crypto rwa tokenized treasury defi yield, rwa defi, tokenized treasuries used",
    "lede": "A tokenized Treasury can earn Treasury yield and borrow stablecoins at the same time. The protocol still needs a trusted price feed and a way to sell the collateral if the borrower defaults.",
    "short": [
      {
        "b": "Pledge the T-bill token.",
        "t": "Borrow stablecoins against it. A tokenized Treasury can earn Treasury yield and borrow stablecoins at the same time."
      },
      {
        "b": "Yield continues.",
        "t": "The Treasury token may keep earning."
      },
      {
        "b": "Liquidation risk.",
        "t": "A price fall or oracle error can sell it."
      }
    ],
    "blocks": [
      {
        "h": "How the lending market works",
        "p": [
          "A lending market accepts a tokenized Treasury as collateral, values it through an oracle at or near its net asset value, and lets a borrower take out a stablecoin loan up to a set loan-to-value ratio. If the value falls below the threshold, the protocol liquidates the collateral to repay the loan."
        ],
        "table": {
          "head": [
            "Risk",
            "Why it matters"
          ],
          "rows": [
            [
              "Issuer risk",
              "The Treasury token may be frozen or fail to redeem"
            ],
            [
              "Oracle risk",
              "A stale or wrong NAV misprices the collateral"
            ],
            [
              "Smart contract",
              "A bug in the lending market"
            ],
            [
              "Liquidity",
              "A liquidation may need to sell into a thin market"
            ],
            [
              "Liquidation",
              "A borrow-rate rise or a value drop can trigger a sale"
            ],
            [
              "Permissioned transfer",
              "The protocol may not be able to hold or transfer the token"
            ]
          ]
        }
      },
      {
        "h": "The yield and the borrow cost",
        "p": [
          "The token can continue to pay the Treasury yield while it is pledged, and the borrower pays the lending interest. The net carry is the Treasury yield minus the borrow rate, which can be positive or negative. Leverage can amplify the carry and the risk."
        ]
      },
      {
        "h": "The main risks",
        "p": [
          "Check the oracle's source and update frequency, the issuer's freeze and redemption terms, the liquidation haircut and the available liquidity. An oracle error or a redemption freeze can make the collateral hard to sell. A protocol that accepts a permissioned token must also handle the allowlist."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are tokenized Treasuries used as collateral in DeFi?",
        "a": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle to value the token, sets a loan-to-value ratio and liquidates the collateral if the price falls. The yield on the Treasury token may continue while it is pledged, and the borrower pays interest on the loan. The risks are the issuer, the oracle, the smart contract and the liquidity of the collateral."
      },
      {
        "q": "Is a leveraged Treasury trade risk-free?",
        "a": "No. The carry can turn negative if the borrow rate rises above the Treasury yield, and the collateral can be liquidated."
      },
      {
        "q": "What happens if the Treasury token is frozen?",
        "a": "The borrower may not be able to withdraw or sell it. The protocol and the issuer's terms decide how a frozen collateral is handled."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-defi-lending-interest-tax.html",
        "t": "Is DeFi lending interest taxable in the US?",
        "d": "Yes, interest and yield earned from lending crypto, including through DeFi protocols, is generally ordinary income when received or made…"
      },
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "How is the Aave health factor calculated, and when is a position liquidated?",
        "d": "Health factor is collateral value times the liquidation threshold divided by debt; below 1.0 the position can be liquidated"
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-depeg-curve",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Markets",
    "question": "Why does a tokenized asset trade below its net asset value?",
    "shortQ": "A tokenized asset can trade below its net asset value when holders want to exit faster than the issuer can redeem, when redemptions are restricted, when the market doubts a valuation or the custodian, or when the token has thin liquidity. A premium can appear when buyers cannot get enough supply. A persistent discount is a warning sign about the redemption process or the issuer.",
    "title": "Tokenized Asset Discount to NAV: Causes | AutoCat",
    "desc": "A tokenized asset can trade below its net asset value when holders want to exit faster than the issuer can redeem, when redemptions are restricted, when the market doubts a valuation or the…",
    "keywords": "crypto rwa rwa depeg curve, rwa markets, tokenized asset trade",
    "lede": "The token price is set by traders; the NAV is set by the fund. A gap means the market does not trust the redemption or the valuation.",
    "short": [
      {
        "b": "Exit pressure.",
        "t": "Sellers outnumber daily redemptions. The token price is set by traders; the NAV is set by the fund."
      },
      {
        "b": "Redemption limits.",
        "t": "A gate or a notice period slows the exit."
      },
      {
        "b": "Valuation doubt.",
        "t": "The market questions the NAV or the custodian."
      }
    ],
    "blocks": [
      {
        "h": "Why a discount forms",
        "p": [
          "If a fund's redemption is slow or limited, sellers who want out may sell the token on a secondary market at a discount. The buyer accepts a lower price because they can wait for the redemption or want the exposure. A closed redemption window makes the discount wider."
        ],
        "table": {
          "head": [
            "Gap",
            "Likely cause"
          ],
          "rows": [
            [
              "Small discount in a liquid fund",
              "Normal market noise"
            ],
            [
              "Wide discount after a market shock",
              "Exit pressure and slow redemption"
            ],
            [
              "Persistent discount",
              "Doubt about the issuer or the NAV"
            ],
            [
              "Premium on a scarce token",
              "Limited creation and strong demand"
            ],
            [
              "Discount disappears on redemption",
              "Arbitrage working"
            ]
          ]
        }
      },
      {
        "h": "Why a premium forms",
        "p": [
          "A premium appears when the token is the only liquid way to get exposure and creation is limited. Buyers pay more than the NAV to get the asset. A premium can collapse when a new supply or a redemption opens."
        ]
      },
      {
        "h": "What a persistent gap means",
        "p": [
          "A persistent discount can signal a problem with the issuer, the custodian or the assets. Check the redemption terms, the reserve report and the news around the issuer. A short-lived gap around a market close or a liquidity event is normal."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a tokenized asset trade below its net asset value?",
        "a": "A tokenized asset can trade below its net asset value when holders want to exit faster than the issuer can redeem, when redemptions are restricted, when the market doubts a valuation or the custodian, or when the token has thin liquidity. A premium can appear when buyers cannot get enough supply. A persistent discount is a warning sign about the redemption process or the issuer."
      },
      {
        "q": "Can I buy the discount and redeem at NAV?",
        "a": "Only if you are eligible and the redemption process is open. That is the arbitrage that should close the gap."
      },
      {
        "q": "Is a discount always a buying opportunity?",
        "a": "No. It can reflect a real doubt about the assets or the issuer. Read the reserve and the redemption terms first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-depeg-below-dollar-cause.html",
        "t": "Why does USDT sometimes trade below $1 on exchanges?",
        "d": "USDT is redeemable 1:1 with Tether only for customers with a Tether account and meeting minimums, so for most people its price is set by…"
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
    "slug": "crypto-rwa-tokenized-asset-proof-of-reserve",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Verification",
    "question": "How is the backing of a tokenized asset verified?",
    "shortQ": "The issuer of a tokenized asset should publish regular reserve reports from an independent auditor, trustee or custodian, listing the assets held, their value and where they are kept. The report should match the token supply and any liabilities. Some issuers publish on-chain proof of reserve or allow an auditor to confirm the holdings. A report without an independent signer and a clear reconciliation is weaker.",
    "title": "Proof of Reserves for Tokenized Assets | AutoCat",
    "desc": "The issuer of a tokenized asset should publish regular reserve reports from an independent auditor, trustee or custodian, listing the assets held, their value and where they are kept.",
    "keywords": "crypto rwa tokenized asset proof of reserve, rwa verification, backing tokenized asset",
    "lede": "A reserve report is the link between the token and the real asset. It should show what is held, by whom and whether it covers every token.",
    "short": [
      {
        "b": "Independent report.",
        "t": "Auditor, trustee or custodian confirms the assets. A reserve report is the link between the token and the real asset."
      },
      {
        "b": "Match the supply.",
        "t": "The backing covers all tokens in issue."
      },
      {
        "b": "Reconcile liabilities.",
        "t": "Loans and fees reduce the net backing."
      }
    ],
    "blocks": [
      {
        "h": "What a reserve report should show",
        "p": [
          "A reserve report lists the underlying assets: the Treasury bills, bank deposits, gold bars, loans or properties. It states the value and the custodian or account. The report should cover the tokens in issue and any liabilities of the issuer or fund."
        ],
        "table": {
          "head": [
            "Asset type",
            "Evidence"
          ],
          "rows": [
            [
              "Treasury fund",
              "Custodian statement and fund NAV report"
            ],
            [
              "Tokenized gold",
              "Vault bar list and independent audit"
            ],
            [
              "Private credit",
              "Loan schedule, borrower confirmations and audit"
            ],
            [
              "Real estate",
              "Title, valuation and SPV accounts"
            ],
            [
              "Cash reserve",
              "Bank statement and auditor confirmation"
            ],
            [
              "On-chain reserve",
              "Wallet proof plus signed message"
            ]
          ]
        }
      },
      {
        "h": "Who should verify it",
        "p": [
          "An independent auditor, a fund administrator or a trustee should verify the report. For a Treasury fund, the custodian's statement and the fund's NAV report are the evidence. For gold, the vault's bar list and an audit of the bars. For private credit, an audit of the loans and the borrower confirmations."
        ]
      },
      {
        "h": "Red flags to check",
        "p": [
          "Red flags include a self-published balance sheet with no auditor, a report that covers only part of the supply, a custodian that is a related party, or a reserve that is lent out or pledged. A proof of reserve does not prove the issuer's liabilities unless it lists them too."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the backing of a tokenized asset verified?",
        "a": "The issuer of a tokenized asset should publish regular reserve reports from an independent auditor, trustee or custodian, listing the assets held, their value and where they are kept. The report should match the token supply and any liabilities. Some issuers publish on-chain proof of reserve or allow an auditor to confirm the holdings. A report without an independent signer and a clear reconciliation is weaker."
      },
      {
        "q": "Is a proof-of-reserve report the same as an audit?",
        "a": "No. A proof of reserve shows the assets on one date. A full audit also checks liabilities, income and controls."
      },
      {
        "q": "What if the issuer publishes a reserve report without an auditor?",
        "a": "Treat it as a self-reported figure. Look for an independent signer and check the custodian's own statements where possible."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      },
      {
        "h": "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        "t": "Why did USDC depeg from the dollar in March 2023?",
        "d": "On 10–11 March 2023 Silicon Valley Bank was closed by US regulators, and Circle disclosed that about $3.3 billion of USDC's reserves —…"
      },
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-us-reg-d-506c-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · US Law",
    "question": "How is a tokenized security offered under US Reg D 506(c)?",
    "shortQ": "Rule 506(c) of Regulation D lets a US issuer advertise a private offering if every purchaser is an accredited investor and the issuer takes reasonable steps to verify that status. The token can be offered to a wider audience, but resales are restricted and the issuer files a Form D. The token contract and the platform must enforce the accredited-investor check and the resale limits.",
    "title": "Reg D 506(c) Tokenized Security Offerings | AutoCat",
    "desc": "Rule 506(c) of Regulation D lets a US issuer advertise a private offering if every purchaser is an accredited investor and the issuer takes reasonable steps to verify that status.",
    "keywords": "crypto rwa us reg d 506c token, rwa us law, tokenized security offered",
    "lede": "506(c) allows public marketing of a private offering, but every buyer must be a verified accredited investor and the tokens are restricted securities.",
    "short": [
      {
        "b": "Advertising allowed.",
        "t": "The general solicitation ban is lifted. 506(c) allows public marketing of a private offering, but every buyer must be a verified accredited investor and the tokens are restricted securities."
      },
      {
        "b": "All buyers accredited.",
        "t": "Reasonable steps to verify each investor."
      },
      {
        "b": "Restricted resale.",
        "t": "Rule 144 or registration for resales."
      }
    ],
    "blocks": [
      {
        "h": "What 506(c) allows",
        "p": [
          "Regulation D Rule 506(c) allows an issuer to use general solicitation and advertising for an offering if all purchasers are accredited investors and the issuer takes reasonable steps to verify their status. The issuer files a Form D with the SEC and the offering is still a private placement, not a registered public offering."
        ],
        "table": {
          "head": [
            "Reg D rule",
            "Solicitation",
            "Investors"
          ],
          "rows": [
            [
              "506(b)",
              "No general solicitation",
              "Up to 35 non-accredited plus unlimited accredited"
            ],
            [
              "506(c)",
              "General solicitation allowed",
              "All accredited, verified"
            ],
            [
              "Reg A+",
              "Public but limited",
              "Tier 1 and Tier 2 limits"
            ],
            [
              "Reg S",
              "Offshore offering",
              "Non-US persons"
            ],
            [
              "Registration",
              "Public offering",
              "Registered with the SEC"
            ]
          ]
        }
      },
      {
        "h": "The verification requirement",
        "p": [
          "Reasonable verification can include tax returns, bank or brokerage statements, a credit report or a written confirmation from a licensed professional. The issuer cannot rely only on a self-certification questionnaire. On-chain, the token is often sold through a permissioned contract that checks the investor's allowlist before a transfer."
        ]
      },
      {
        "h": "Resale restrictions on the token",
        "p": [
          "The tokens are restricted securities. Resale needs an exemption such as Rule 144 after a holding period or a registration. A platform that lists the token for US retail must be careful because secondary trading of restricted securities has its own rules. Non-US sales follow local law."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a tokenized security offered under US Reg D 506(c)?",
        "a": "Rule 506(c) of Regulation D lets a US issuer advertise a private offering if every purchaser is an accredited investor and the issuer takes reasonable steps to verify that status. The token can be offered to a wider audience, but resales are restricted and the issuer files a Form D. The token contract and the platform must enforce the accredited-investor check and the resale limits."
      },
      {
        "q": "Can a 506(c) token be sold to non-accredited investors?",
        "a": "No. Every purchaser must be an accredited investor and the issuer must take reasonable steps to verify that status."
      },
      {
        "q": "Can I resell my 506(c) tokens immediately?",
        "a": "No. They are restricted securities. A resale needs an exemption or registration, and the holding period depends on the rule you rely on."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Should I use a passkey or security key to log in to my crypto exchange?",
        "d": "Yes, where the exchange supports FIDO2/WebAuthn: a security key or passkey signs a challenge bound to the exchange's exact domain, so a…"
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?",
        "d": "Public devnet no longer serves RPC airdrops; the 410 is reported as a rate limit"
      }
    ]
  },
  {
    "slug": "crypto-rwa-us-reg-s-tokenized-securities",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · US Law",
    "question": "How does Regulation S apply to a token sold outside the US?",
    "shortQ": "Regulation S is a safe harbour for offers and sales of securities outside the United States to non-US persons. A token issuer relying on it must avoid directed selling efforts in the US and make sure the buyer is outside the US at the time of the sale. The token is a restricted security for a period under the US rules, and US persons cannot buy it during that time. Local law in the buyer's country still applies.",
    "title": "Regulation S Token Offerings: Offshore Sales | AutoCat",
    "desc": "Regulation S is a safe harbour for offers and sales of securities outside the United States to non-US persons.",
    "keywords": "crypto rwa us reg s tokenized securities, rwa us law, regulation apply token",
    "lede": "Regulation S covers offshore sales to non-US persons. It is not a global exemption, and US buyers are excluded.",
    "short": [
      {
        "b": "Offshore transaction.",
        "t": "The offer and sale are outside the US. Regulation S covers offshore sales to non-US persons."
      },
      {
        "b": "Non-US buyers.",
        "t": "The purchaser is not a US person."
      },
      {
        "b": "No US selling efforts.",
        "t": "No marketing directed at the US market."
      }
    ],
    "blocks": [
      {
        "h": "What Regulation S requires",
        "p": [
          "Regulation S provides that offers and sales of securities made outside the US to non-US persons are exempt from the Securities Act registration if the conditions are met. The issuer must have no directed selling efforts in the US and the transaction must be an offshore transaction. For some securities, a restricted period applies before the buyer can resell into the US."
        ],
        "table": {
          "head": [
            "Condition",
            "What it means"
          ],
          "rows": [
            [
              "Offshore transaction",
              "No offer or sale in the US"
            ],
            [
              "Non-US person",
              "Buyer is outside the US or a non-US entity"
            ],
            [
              "No directed selling efforts",
              "No US advertising or sales activity"
            ],
            [
              "Restricted period",
              "A holding period for resale into the US"
            ],
            [
              "Local law",
              "Also meets the buyer's home-country rules"
            ]
          ]
        }
      },
      {
        "h": "The restricted period",
        "p": [
          "A token issuer relying on Regulation S often restricts the sale to non-US persons, collects a certification of non-US status and blocks US IP addresses or wallets. The token may be a restricted security for a set period, and the contract can enforce a lockup or a transfer restriction."
        ]
      },
      {
        "h": "How a token sale uses it",
        "p": [
          "Local securities law in the buyer's country is separate. A token sold under Regulation S to a Korean or EU investor must still meet the local rules, such as MiCA or the Korean capital markets law. The US rule is only one layer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Regulation S apply to a token sold outside the US?",
        "a": "Regulation S is a safe harbour for offers and sales of securities outside the United States to non-US persons. A token issuer relying on it must avoid directed selling efforts in the US and make sure the buyer is outside the US at the time of the sale. The token is a restricted security for a period under the US rules, and US persons cannot buy it during that time. Local law in the buyer's country still applies."
      },
      {
        "q": "Can a US citizen buy a Regulation S token?",
        "a": "Not as a US person during the restricted period. US persons are excluded from an offshore offering relying on Regulation S."
      },
      {
        "q": "Is a Regulation S token free of US law forever?",
        "a": "No. Resales into the US can be restricted, and US anti-fraud and anti-money-laundering rules can still apply."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-dev-sold-all-warning.html",
        "t": "What does the “dev sold all” warning on pump.fun mean for a token?",
        "d": "It means the creator's wallet has sold its entire remaining allocation on the bonding curve; the supply on the market is now held only by…"
      },
      {
        "h": "/qa/solana-tensor-collection-bid-nft-not-sold.html",
        "t": "Why did my Tensor collection bid not buy the NFT I expected, or why am I stuck with one I did not want?",
        "d": "A Tensor collection bid is a standing offer that any qualifying NFT in the collection can fill, so you can receive a different token than…"
      },
      {
        "h": "/qa/solana-sniper-sold-or-still-holding.html",
        "t": "How do I tell a Solana sniper that already sold from one that is still holding?",
        "d": "Read each first-slot wallet's current token balance for the mint with getTokenAccountsByOwner: a zero balance means it sold, and its sell…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-us-reg-a-tokenized-security",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · US Law",
    "question": "What is Regulation A+ and can a token use it?",
    "shortQ": "Regulation A+ allows an issuer to raise up to a set annual limit from the public in the US with a simplified disclosure document, without a full SEC registration. Tier 1 is for smaller offerings with state review; Tier 2 has a higher limit, an ongoing reporting duty and preemption of state law. A token issuer can use Reg A+ if it meets the eligibility and disclosure requirements, but the token is still a security and the offering needs an SEC-qualified document.",
    "title": "Regulation A+ Tokenized Securities: Rules | AutoCat",
    "desc": "Regulation A+ allows an issuer to raise up to a set annual limit from the public in the US with a simplified disclosure document, without a full SEC registration.",
    "keywords": "crypto rwa us reg a tokenized security, rwa us law, regulation token",
    "lede": "Reg A+ is a mini-IPO route: a public offering with a shorter document and a cap on the amount, filed with the SEC and open to non-accredited buyers.",
    "short": [
      {
        "b": "Public offering.",
        "t": "The general public can buy, not only accredited investors. Reg A+ is a mini-IPO route: a public offering with a shorter document and a cap on the amount, filed with the SEC and open to non-accredited buyers."
      },
      {
        "b": "SEC qualification.",
        "t": "The offering circular is filed and qualified."
      },
      {
        "b": "Tier 1 vs Tier 2.",
        "t": "Different limits and reporting duties."
      }
    ],
    "blocks": [
      {
        "h": "How Reg A+ works",
        "p": [
          "Regulation A+ is an exemption under the Securities Act that lets a company sell securities to the public. The issuer files an offering statement with the SEC, which reviews and qualifies it. The offering can be advertised with a preliminary offering circular."
        ],
        "table": {
          "head": [
            "Feature",
            "Tier 1",
            "Tier 2"
          ],
          "rows": [
            [
              "Annual limit",
              "Lower",
              "Higher"
            ],
            [
              "State review",
              "Required",
              "Preempted"
            ],
            [
              "Ongoing reporting",
              "Lighter",
              "Annual and semiannual"
            ],
            [
              "Audit",
              "Reviewed or audited depending on size",
              "Audited"
            ],
            [
              "Investors",
              "Public",
              "Public"
            ]
          ]
        }
      },
      {
        "h": "The two tiers",
        "p": [
          "Tier 1 allows a smaller amount and requires state securities law review, but has lighter ongoing reporting. Tier 2 allows a larger amount, preempts state review and requires ongoing annual and semiannual reports. Both require audited or reviewed financial statements depending on the size."
        ]
      },
      {
        "h": "Using it for a token",
        "p": [
          "A token issuer can use Reg A+ if the token is a security and the issuer agrees to the disclosure and reporting. The token contract and the transfer agent must handle the investor records. Reg A+ is expensive and takes time, so it is used for larger consumer-facing offerings."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Regulation A+ and can a token use it?",
        "a": "Regulation A+ allows an issuer to raise up to a set annual limit from the public in the US with a simplified disclosure document, without a full SEC registration. Tier 1 is for smaller offerings with state review; Tier 2 has a higher limit, an ongoing reporting duty and preemption of state law. A token issuer can use Reg A+ if it meets the eligibility and disclosure requirements, but the token is still a security and the offering needs an SEC-qualified document."
      },
      {
        "q": "Can a token use Reg A+ without an SEC filing?",
        "a": "No. The issuer must file an offering statement and have it qualified before selling to the public."
      },
      {
        "q": "Is a Reg A+ token freely tradeable?",
        "a": "It is a public security, but the transfer is still subject to the issuer's documents, the transfer agent and any restrictions in the offering circular."
      }
    ],
    "links": [
      {
        "h": "/qa/jwt-decode-vs-verify-security.html",
        "t": "Is decoding a JWT in the browser safe, and why is decode not verify?",
        "d": "JWT: why decoding is not verifying"
      },
      {
        "h": "/qa/solana-trading-bot-private-key-security.html",
        "t": "How do I keep my Solana trading bot's private key safe if I run it myself?",
        "d": "Give the bot a dedicated hot wallet holding only the trading float, keep its key in an environment variable or an encrypted file readable…"
      },
      {
        "h": "/qa/crypto-sec-passkey-security-key-exchange.html",
        "t": "Should I use a passkey or security key to log in to my crypto exchange?",
        "d": "Yes, where the exchange supports FIDO2/WebAuthn: a security key or passkey signs a challenge bound to the exchange's exact domain, so a…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-security-lockup-rule-144",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · US Law",
    "question": "What is Rule 144 and how does it affect token resales?",
    "shortQ": "Rule 144 is a US SEC safe harbour that allows the resale of restricted or control securities after a holding period and, for affiliates, volume limits and filing conditions. For an issuer that reports to the SEC, the holding period is generally six months; for a non-reporting issuer, one year. A token sold in a private placement under Reg D is restricted and cannot be resold freely until Rule 144 or another exemption applies.",
    "title": "Rule 144 Token Resale Holding Periods | AutoCat",
    "desc": "Rule 144 is a US SEC safe harbour that allows the resale of restricted or control securities after a holding period and, for affiliates, volume limits and filing conditions.",
    "keywords": "crypto rwa tokenized security lockup rule 144, rwa us law, rule affect token",
    "lede": "Rule 144 is the exit door for restricted securities. The holding period and the issuer's reporting status decide when a buyer can resell.",
    "short": [
      {
        "b": "Restricted securities.",
        "t": "Tokens from a private sale are restricted. Rule 144 is the exit door for restricted securities."
      },
      {
        "b": "Holding period.",
        "t": "Six months for a reporting issuer, one year if not."
      },
      {
        "b": "Affiliates face more.",
        "t": "Volume limits and filing conditions."
      }
    ],
    "blocks": [
      {
        "h": "What Rule 144 allows",
        "p": [
          "Rule 144 lets a holder resell restricted securities without registration if the conditions are met. The key conditions are the holding period, the availability of adequate current public information about the issuer, and for affiliates, the volume limitation, the manner of sale and a Form 144 filing."
        ],
        "table": {
          "head": [
            "Issuer status",
            "Holding period",
            "Affiliate limits"
          ],
          "rows": [
            [
              "SEC reporting issuer",
              "6 months",
              "Volume, manner and Form 144"
            ],
            [
              "Non-reporting issuer",
              "1 year",
              "Volume, manner and Form 144"
            ],
            [
              "Non-affiliate, reporting",
              "6 months",
              "Selling conditions"
            ],
            [
              "Non-affiliate, non-reporting",
              "1 year",
              "Selling conditions"
            ]
          ]
        }
      },
      {
        "h": "The holding periods",
        "p": [
          "The holding period for a reporting issuer is generally six months, and for a non-reporting issuer one year. The period runs from the later of the acquisition date or the date the issuer receives full payment. An affiliate, such as a director or a large holder, has additional limits on how much can be sold in a period."
        ]
      },
      {
        "h": "Token-specific checks",
        "p": [
          "For a token, the holder must show when the tokens were acquired and that they are not newly minted by an affiliate. The issuer should provide a legal opinion and, where possible, the token contract or transfer agent should enforce the lockup. A market that ignores Rule 144 creates a compliance risk for the venue."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Rule 144 and how does it affect token resales?",
        "a": "Rule 144 is a US SEC safe harbour that allows the resale of restricted or control securities after a holding period and, for affiliates, volume limits and filing conditions. For an issuer that reports to the SEC, the holding period is generally six months; for a non-reporting issuer, one year. A token sold in a private placement under Reg D is restricted and cannot be resold freely until Rule 144 or another exemption applies."
      },
      {
        "q": "Does Rule 144 apply outside the US?",
        "a": "Rule 144 is a US exemption. A resale to a non-US buyer may rely on Regulation S or local law instead."
      },
      {
        "q": "Can a token market sell 506(c) tokens immediately?",
        "a": "Not to US buyers unless the tokens are no longer restricted. A venue should check the holding period and the resale exemption."
      }
    ],
    "links": [
      {
        "h": "/qa/cron-day-of-month-day-of-week-or-rule.html",
        "t": "Why does cron run when either day-of-month or day-of-week matches?",
        "d": "Cron: why day-of-month OR day-of-week"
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
    "slug": "crypto-rwa-security-token-exchange-ats",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Trading",
    "question": "What is an ATS and how does a tokenized security trade on one?",
    "shortQ": "An alternative trading system (ATS) is a US regulated trading venue registered with the SEC and a broker-dealer. It can match trades in securities, including tokenized securities, outside a national exchange. An ATS must follow the SEC's Regulation ATS, keep fair access and records and report trading data. Only registered broker-dealers or eligible investors can trade on it, and state and federal securities law applies.",
    "title": "Alternative Trading System (ATS) for Tokens | AutoCat",
    "desc": "An alternative trading system (ATS) is a US regulated trading venue registered with the SEC and a broker-dealer.",
    "keywords": "crypto rwa security token exchange ats, rwa trading, tokenized security trade",
    "lede": "An ATS is a private securities marketplace. It can trade tokenized securities in the US without being a stock exchange, but it is still regulated.",
    "short": [
      {
        "b": "SEC-registered venue.",
        "t": "A broker-dealer operates the ATS under Regulation ATS. An ATS is a private securities marketplace."
      },
      {
        "b": "Eligible users.",
        "t": "Access is limited and KYC-checked."
      },
      {
        "b": "Record and report.",
        "t": "Trades and orders are logged and reported."
      }
    ],
    "blocks": [
      {
        "h": "What an ATS does",
        "p": [
          "An alternative trading system is a system that brings together buyers and sellers of securities and is operated by a registered broker-dealer. Under Regulation ATS it must register with the SEC, implement fair access and order-handling rules and keep records. It is not a national securities exchange, but many ATSs trade private or tokenized securities."
        ],
        "table": {
          "head": [
            "Question",
            "What to check"
          ],
          "rows": [
            [
              "Venue registration",
              "SEC ATS and broker-dealer"
            ],
            [
              "Eligible securities",
              "Which exemptions apply"
            ],
            [
              "Investors",
              "Accredited, eligible or retail"
            ],
            [
              "Custody",
              "Wallet or transfer agent"
            ],
            [
              "Settlement",
              "On-chain or traditional"
            ],
            [
              "Reporting",
              "Trade data and record-keeping"
            ]
          ]
        }
      },
      {
        "h": "How tokenized securities trade there",
        "p": [
          "A tokenized security traded on an ATS must be a security that can be offered and sold under the applicable exemptions. The ATS verifies each user's identity and accreditation and applies the transfer restrictions. Settlement can be on-chain or through the traditional record kept by the transfer agent."
        ]
      },
      {
        "h": "What an issuer should check",
        "p": [
          "Check that the ATS is registered and what securities it permits, the investor eligibility, the custody and the transfer agent. The venue's fees and liquidity matter. An ATS is not a public exchange, so a token on it may have a small investor base and wide spreads."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an ATS and how does a tokenized security trade on one?",
        "a": "An alternative trading system (ATS) is a US regulated trading venue registered with the SEC and a broker-dealer. It can match trades in securities, including tokenized securities, outside a national exchange. An ATS must follow the SEC's Regulation ATS, keep fair access and records and report trading data. Only registered broker-dealers or eligible investors can trade on it, and state and federal securities law applies."
      },
      {
        "q": "Is an ATS the same as a crypto exchange?",
        "a": "No. A crypto exchange that trades commodities or securities is regulated under a different regime. An ATS is a securities venue operated by a broker-dealer."
      },
      {
        "q": "Can retail investors trade a tokenized security on an ATS?",
        "a": "Some ATSs allow retail with limits, but many focus on accredited or institutional investors. Check the venue's rulebook."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      },
      {
        "h": "/qa/crypto-portfolio-tax-tool-readonly-api-key.html",
        "t": "Is it safe to give a tax tool a read-only exchange API key?",
        "d": "It can be reasonably safe if you create a dedicated read-only API key with no trade or withdrawal permissions, enable IP restrictions if…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-rwa-security-token-kyc-accreditation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Compliance",
    "question": "Who can buy a tokenized security under US law?",
    "shortQ": "Who can buy a tokenized security depends on the offering exemption. Under Reg D 506(b) an issuer can sell to an unlimited number of accredited investors and only a limited number of non-accredited; under 506(c) all buyers must be accredited. A Reg A+ or registered offering can sell to the public. Reg S sales go to non-US persons. The token contract and the platform must enforce the eligible buyer list and verify accreditation.",
    "title": "Who Can Buy Tokenized Securities in the US | AutoCat",
    "desc": "Who can buy a tokenized security depends on the offering exemption. Under Reg D 506(b) an issuer can sell to an unlimited number of accredited investors and only a limited number of non-accredited…",
    "keywords": "crypto rwa security token kyc accreditation, rwa compliance, tokenized security",
    "lede": "The exemption decides the buyer. Private US placements are limited to accredited investors; public routes open the offer to everyone.",
    "short": [
      {
        "b": "Exemption decides.",
        "t": "Reg D, Reg A+, Reg S or registration. The exemption decides the buyer."
      },
      {
        "b": "Accredited status.",
        "t": "Verified for most private US offers."
      },
      {
        "b": "Platform checks.",
        "t": "KYC and accreditation before a wallet is allowed."
      }
    ],
    "blocks": [
      {
        "h": "The main buyer paths",
        "p": [
          "In the US, an offering of a security must be registered or fit an exemption. Reg D 506(b) allows an issuer to sell to accredited investors without general solicitation and to a limited number of non-accredited investors with extra disclosure. 506(c) requires all purchasers to be accredited. Reg A+ and registered offerings allow public investors."
        ],
        "table": {
          "head": [
            "Route",
            "Who can buy"
          ],
          "rows": [
            [
              "Reg D 506(b)",
              "Unlimited accredited; up to 35 non-accredited"
            ],
            [
              "Reg D 506(c)",
              "Accredited only, verified"
            ],
            [
              "Reg A+",
              "Public, subject to the circular"
            ],
            [
              "Registration",
              "Public"
            ],
            [
              "Reg S",
              "Non-US persons"
            ],
            [
              "Rule 144 resale",
              "After the holding period and conditions"
            ]
          ]
        }
      },
      {
        "h": "What accreditation means",
        "p": [
          "An accredited investor includes a person with income above a threshold in recent years, a net worth above a threshold excluding the primary home, or certain professional certifications and entities. The issuer must reasonably verify the status for 506(c). A self-certification is not enough for that route."
        ]
      },
      {
        "h": "How a token platform enforces it",
        "p": [
          "On a token platform, the onboarding collects the investor's identity, residence and accreditation evidence. The wallet is added to an allowlist and the token's transfer contract checks it. A transfer to an unapproved wallet fails. The platform must also screen for sanctions and restricted countries."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can buy a tokenized security under US law?",
        "a": "Who can buy a tokenized security depends on the offering exemption. Under Reg D 506(b) an issuer can sell to an unlimited number of accredited investors and only a limited number of non-accredited; under 506(c) all buyers must be accredited. A Reg A+ or registered offering can sell to the public. Reg S sales go to non-US persons. The token contract and the platform must enforce the eligible buyer list and verify accreditation."
      },
      {
        "q": "How do I know if I am an accredited investor?",
        "a": "The US definition includes income and net-worth tests and certain professional certifications. You may need to provide financial documents to verify it."
      },
      {
        "q": "Can I buy a Reg D token from a foreign platform?",
        "a": "If the offering relies on Reg D and you are in the US, the platform must treat you as a US investor and check the exemption. A non-US platform serving you may still be subject to US law."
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
    "slug": "crypto-rwa-tokenized-fund-transfer-restrictions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Compliance",
    "question": "Why do tokenized funds restrict transfers to approved wallets?",
    "shortQ": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in permitted jurisdictions. The issuer must know who owns each unit for KYC, tax and reporting. The token contract uses an allowlist or an identity registry and rejects transfers to wallets that have not been verified. This protects the issuer's exemption and the investor's legal rights.",
    "title": "Why Tokenized Funds Restrict Wallet Transfers | AutoCat",
    "desc": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in permitted jurisdictions.",
    "keywords": "crypto rwa tokenized fund transfer restrictions, rwa compliance, tokenized funds restrict",
    "lede": "A regulated fund cannot let its units pass to anyone. The wallet allowlist is how the issuer keeps the owner list legal.",
    "short": [
      {
        "b": "Eligible holders only.",
        "t": "The buyer must pass KYC and jurisdiction checks. A regulated fund cannot let its units pass to anyone."
      },
      {
        "b": "Issuer record.",
        "t": "The issuer must know every owner."
      },
      {
        "b": "Allowlist contract.",
        "t": "Unverified wallets cannot receive the token."
      }
    ],
    "blocks": [
      {
        "h": "Why the restrictions exist",
        "p": [
          "A fund unit sold under a private placement or a regulated fund regime can only be offered to eligible investors in permitted jurisdictions. The issuer must maintain the ownership record, report to the regulator and pay the right tax. If units could move freely to an unknown wallet, the issuer would lose control of the register."
        ],
        "table": {
          "head": [
            "Restriction",
            "Reason"
          ],
          "rows": [
            [
              "Wallet allowlist",
              "Owner must be a verified investor"
            ],
            [
              "Jurisdiction block",
              "Local law or sanctions"
            ],
            [
              "Lockup",
              "Offering or resale rules"
            ],
            [
              "Freeze and recovery",
              "Lost keys or court order"
            ],
            [
              "Transfer agent approval",
              "The legal register must match"
            ]
          ]
        }
      },
      {
        "h": "How the allowlist works",
        "p": [
          "The token contract checks the recipient wallet against an allowlist or an identity registry. In ERC-3643 or a similar standard, the transfer calls the compliance contract and fails if the recipient is not verified. The issuer's agent can freeze or recover tokens in a loss or a legal case."
        ]
      },
      {
        "h": "What an investor experiences",
        "p": [
          "An investor must complete onboarding and provide a wallet address before funding. A transfer to a new wallet requires adding that wallet to the allowlist. Selling may be limited to approved venues or to the issuer's redemption. The restrictions are a feature of the regulated product, not a temporary bug."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do tokenized funds restrict transfers to approved wallets?",
        "a": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in permitted jurisdictions. The issuer must know who owns each unit for KYC, tax and reporting. The token contract uses an allowlist or an identity registry and rejects transfers to wallets that have not been verified. This protects the issuer's exemption and the investor's legal rights."
      },
      {
        "q": "Can I send my fund tokens to my own hardware wallet?",
        "a": "Only if the new wallet is added to the allowlist. The issuer or transfer agent must verify the wallet belongs to you."
      },
      {
        "q": "What happens if I move the token to an unapproved wallet by mistake?",
        "a": "The transfer should fail at the contract level. If it does not, contact the issuer immediately to recover or correct the record."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
        "d": "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value…"
      },
      {
        "h": "/qa/crypto-cex-coinbase-exchange-vs-wallet-transfer.html",
        "t": "Why can't I see my Coinbase Wallet funds in my Coinbase exchange account?",
        "d": "Coinbase and Coinbase Wallet are two separate products: the exchange account is custodial and shows only what is held on Coinbase, while…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-authority-transfer-multisig.html",
        "t": "How do I move a Token-2022 mint authority to a multisig?",
        "d": "Create an SPL Token multisig account with spl-token create-multisig with M signers out of N members, then run spl-token authorize on the…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-collateral-lending",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · DeFi",
    "question": "Can tokenized real-world assets be used as collateral in DeFi lending?",
    "shortQ": "Some DeFi lending markets accept tokenized Treasuries, private credit or other RWA tokens as collateral for stablecoin loans. The market values the token through a price feed, sets a loan-to-value ratio and liquidates the collateral if its value falls. The token must be transferable and compatible with the lending contract. The risks are the issuer, the oracle, the liquidity of the collateral and the smart contract.",
    "title": "Tokenized RWA as DeFi Collateral | AutoCat",
    "desc": "Some DeFi lending markets accept tokenized Treasuries, private credit or other RWA tokens as collateral for stablecoin loans.",
    "keywords": "crypto rwa rwa collateral lending, rwa defi, tokenized real world",
    "lede": "An RWA token can back a loan if a DeFi market accepts it and can sell it in a liquidation. That requires a trusted price feed and a real market.",
    "short": [
      {
        "b": "Accepted as collateral.",
        "t": "The lending market lists the token. An RWA token can back a loan if a DeFi market accepts it and can sell it in a liquidation."
      },
      {
        "b": "Loan-to-value.",
        "t": "The borrower can draw a share of its value."
      },
      {
        "b": "Liquidation risk.",
        "t": "A price fall or oracle error can sell it."
      }
    ],
    "blocks": [
      {
        "h": "How the collateral works",
        "p": [
          "A borrower deposits the RWA token into a lending market and borrows a stablecoin or another asset against it. The market uses an oracle to value the collateral and requires the borrower to keep the loan below a loan-to-value ratio. If the value drops below the maintenance level, the market liquidates the collateral."
        ],
        "table": {
          "head": [
            "Collateral factor",
            "What to check"
          ],
          "rows": [
            [
              "Loan-to-value",
              "Borrow limit and maintenance level"
            ],
            [
              "Oracle",
              "NAV or market price and update time"
            ],
            [
              "Liquidity",
              "Can the collateral be sold in a liquidation"
            ],
            [
              "Issuer",
              "Freeze, redemption and transfer rules"
            ],
            [
              "Compatibility",
              "Lending contract vs permissioned token"
            ]
          ]
        }
      },
      {
        "h": "What the market needs",
        "p": [
          "The market needs the token to be transferable to the lending contract and sellable in a liquidation. A permissioned token may not be compatible if the market is not on the allowlist. The oracle may use the issuer's NAV, which is not a live market price and can be stale."
        ]
      },
      {
        "h": "The risks to the borrower",
        "p": [
          "The borrower should check the loan-to-value, the liquidation penalty, the oracle source and the issuer's freeze and redemption terms. A Treasury token can keep earning while it is placed as collateral, but a frozen token or an oracle error can trap the position."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can tokenized real-world assets be used as collateral in DeFi lending?",
        "a": "Some DeFi lending markets accept tokenized Treasuries, private credit or other RWA tokens as collateral for stablecoin loans. The market values the token through a price feed, sets a loan-to-value ratio and liquidates the collateral if its value falls. The token must be transferable and compatible with the lending contract. The risks are the issuer, the oracle, the liquidity of the collateral and the smart contract."
      },
      {
        "q": "Is borrowing against a Treasury token safe?",
        "a": "It is a leveraged position. If the borrow rate rises above the Treasury yield or the collateral falls, the trade loses money and can be liquidated."
      },
      {
        "q": "What if the RWA token is permissioned?",
        "a": "The lending protocol may not be allowed to hold or transfer it. Check whether the market is on the allowlist before depositing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-defi-lending-tax.html",
        "t": "How would DeFi lending and LP income be taxed in Korea?",
        "d": "Korea's rules for DeFi are still being developed in the enforcement decree. Likely, lending interest and liquidity pool rewards are…"
      },
      {
        "h": "/qa/crypto-sec-dns-hijack-defi-frontend.html",
        "t": "Can a DNS hijack make a real DeFi website load a drainer?",
        "d": "Yes: if an attacker takes control of a domain's DNS records — via the registrar, DNS provider or the owner's email — visitors typing the…"
      },
      {
        "h": "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        "t": "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
        "d": "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-commodity-market-hours",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Commodities",
    "question": "How do tokenized commodities trade outside exchange hours?",
    "shortQ": "Tokenized commodities such as gold, oil or metals trade on crypto venues 24/7 while the underlying futures or spot markets have limited hours. When the traditional market is closed, the token price can drift from the physical or futures price and the spread may widen. The issuer's redemption normally follows the underlying market's hours. A trade at night is a crypto price, not the official commodity price.",
    "title": "Tokenized Commodities vs Exchange Trading Hours | AutoCat",
    "desc": "Tokenized commodities such as gold, oil or metals trade on crypto venues 24/7 while the underlying futures or spot markets have limited hours.",
    "keywords": "crypto rwa tokenized commodity market hours, rwa commodities, tokenized commodities trade",
    "lede": "A tokenized commodity trades around the clock; the real market sleeps. Night prices can be a guess, and redemption waits for the open.",
    "short": [
      {
        "b": "24/7 token market.",
        "t": "Crypto venues trade all week. A tokenized commodity trades around the clock; the real market sleeps."
      },
      {
        "b": "Underlying hours.",
        "t": "The futures or spot market is only open part of the day."
      },
      {
        "b": "Night gaps.",
        "t": "The token price can drift and spreads widen."
      }
    ],
    "blocks": [
      {
        "h": "Why the prices diverge",
        "p": [
          "A tokenized gold or oil token can trade on a DEX or exchange at any hour. The underlying commodity market has sessions, breaks and holidays. When the underlying is closed, the token price reflects expectations about the next session and the crypto market's own supply and demand."
        ],
        "table": {
          "head": [
            "Time",
            "Token price"
          ],
          "rows": [
            [
              "Underlying market open",
              "Tracks the spot or futures price"
            ],
            [
              "After the close",
              "Reflects the last price plus expectations"
            ],
            [
              "Weekend or holiday",
              "Thin market; wider spreads"
            ],
            [
              "Major news after hours",
              "Sharp move and a possible gap at the open"
            ],
            [
              "Redemption",
              "During the issuer's settlement hours"
            ]
          ]
        }
      },
      {
        "h": "Redemption timing",
        "p": [
          "Redemption into the underlying or cash through the issuer usually happens during the underlying market's settlement hours. A holder who wants to exit at the official price may need to wait for the open. A market maker may still quote at night, but the spread is wider and the size smaller."
        ]
      },
      {
        "h": "The risks for a trader",
        "p": [
          "Overnight trading carries gap risk. News can move the token sharply and the underlying may open far away. Check the desk's market hours, the premium or discount to the last official price and the redemption terms before trading outside the session."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do tokenized commodities trade outside exchange hours?",
        "a": "Tokenized commodities such as gold, oil or metals trade on crypto venues 24/7 while the underlying futures or spot markets have limited hours. When the traditional market is closed, the token price can drift from the physical or futures price and the spread may widen. The issuer's redemption normally follows the underlying market's hours. A trade at night is a crypto price, not the official commodity price."
      },
      {
        "q": "Can I redeem tokenized gold at night?",
        "a": "Usually not until the issuer or custodian opens its settlement window. You can sell the token on a 24/7 venue, but at the market price."
      },
      {
        "q": "Why is the token price different from the spot price?",
        "a": "The underlying is closed, the crypto market may be thin or the redemption is paused. The difference is a premium or discount, not an error."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      },
      {
        "h": "/qa/crypto-cex-api-signature-timestamp-recvwindow.html",
        "t": "Why does my exchange API fail with timestamp outside recvWindow or invalid signature?",
        "d": "Signed exchange requests fail on time or signature before permissions are checked: the timestamp must be in milliseconds within the…"
      },
      {
        "h": "/qa/crypto-cex-email-change-withdrawal-frozen.html",
        "t": "I changed my email or password and now withdrawals are frozen — why?",
        "d": "Exchanges put a temporary hold on withdrawals after a security change — a new password, a new email address, a changed 2FA or a new device…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-carbon-credit",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Carbon",
    "question": "How do tokenized carbon credits work?",
    "shortQ": "A tokenized carbon credit represents a real offset credit from a registry, such as Verra or Gold Standard, or a project that issues credits. The issuer buys and retires or locks the credits and issues tokens that can be traded or burned to claim the offset. The quality of the underlying credit varies widely. Buyers should check the registry, the project's additionality and whether the token is a claim on a retired credit.",
    "title": "Tokenized Carbon Credits: How They Work | AutoCat",
    "desc": "A tokenized carbon credit represents a real offset credit from a registry, such as Verra or Gold Standard, or a project that issues credits.",
    "keywords": "crypto rwa tokenized carbon credit, rwa carbon, tokenized carbon credits",
    "lede": "A carbon credit token is a digital claim on a real offset. The token can be traded easily; the quality of the offset is the real question.",
    "short": [
      {
        "b": "Real registry credit.",
        "t": "Backed by a credit in a carbon registry. A carbon credit token is a digital claim on a real offset."
      },
      {
        "b": "Retire to claim.",
        "t": "Burning the token retires the credit."
      },
      {
        "b": "Quality varies.",
        "t": "Check the project, vintage and methodology."
      }
    ],
    "blocks": [
      {
        "h": "How the token is backed",
        "p": [
          "A project developer registers a carbon reduction or removal project with a registry such as Verra or Gold Standard and receives credits. A token issuer buys the credits, holds them in a registry account and issues tokens on a blockchain. Burning the token can trigger the retirement of the corresponding credit."
        ],
        "table": {
          "head": [
            "Check",
            "Question"
          ],
          "rows": [
            [
              "Registry",
              "Verra, Gold Standard or another recognised registry"
            ],
            [
              "Project type",
              "Renewable energy, forestry, removal"
            ],
            [
              "Vintage",
              "Year the credit was issued"
            ],
            [
              "Additionality",
              "Would the project exist without the credit"
            ],
            [
              "Retirement",
              "How the burn retires the credit"
            ],
            [
              "Double counting",
              "Host country rules and corresponding adjustments"
            ]
          ]
        }
      },
      {
        "h": "How retirement works",
        "p": [
          "The token holder who burns it can claim the offset and receive a retirement certificate. If the token is only traded and not retired, it is a financial exposure to the credit price, not an offset claim. Some tokens use a bridge and the link to the registry can be audited."
        ]
      },
      {
        "h": "The quality questions",
        "p": [
          "Quality is the main risk. A cheap credit may come from a project with weak additionality, a questionable baseline or a social or environmental harm. Check the registry entry, the project documents, the vintage and the methodology. The token does not improve the quality of the underlying credit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do tokenized carbon credits work?",
        "a": "A tokenized carbon credit represents a real offset credit from a registry, such as Verra or Gold Standard, or a project that issues credits. The issuer buys and retires or locks the credits and issues tokens that can be traded or burned to claim the offset. The quality of the underlying credit varies widely. Buyers should check the registry, the project's additionality and whether the token is a claim on a retired credit."
      },
      {
        "q": "Is a tokenized carbon credit always a real offset?",
        "a": "Not necessarily. The token is only as good as the registry credit behind it. Check the registry and the project documents."
      },
      {
        "q": "Can I claim an offset without burning the token?",
        "a": "Usually not. Retirement is what makes the environmental claim. Holding or trading the token is a financial position."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-vote-credits-epoch-explained.html",
        "t": "What are vote credits and epoch credits on a Solana vote account?",
        "d": "A vote credit is earned when a validator's vote transaction lands in a slot it is assigned to lead; up to one credit per slot, with timely…"
      },
      {
        "h": "/qa/crypto-exchops-nexo-card-credit-mode-collateral.html",
        "t": "How does the Nexo Card's credit mode borrow against crypto?",
        "d": "In credit mode the Nexo Card doesn't sell your crypto; it extends a credit line secured by your crypto collateral. Card purchases increase…"
      },
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-invoice-factoring",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Credit",
    "question": "How does tokenized invoice factoring work?",
    "shortQ": "Tokenized invoice factoring turns a business's unpaid invoices into on-chain tokens that investors can buy at a discount. The investor pays less than the face value and receives the full amount when the customer pays the invoice. The risk is that the customer does not pay or disputes the invoice. The platform must verify the invoice and the customer and hold the payment account.",
    "title": "Tokenized Invoice Factoring Explained | AutoCat",
    "desc": "Tokenized invoice factoring turns a business's unpaid invoices into on-chain tokens that investors can buy at a discount.",
    "keywords": "crypto rwa tokenized invoice factoring, rwa credit, tokenized invoice factoring",
    "lede": "Invoice factoring sells a receivable at a discount. On-chain, the receivable becomes a token bought by investors who wait for the customer to pay.",
    "short": [
      {
        "b": "Invoice becomes a token.",
        "t": "Investors fund the business before the customer pays. Invoice factoring sells a receivable at a discount."
      },
      {
        "b": "Discount to face value.",
        "t": "The investor earns the difference."
      },
      {
        "b": "Customer payment risk.",
        "t": "If the invoice is unpaid or disputed, the investor loses."
      }
    ],
    "blocks": [
      {
        "h": "How the factoring works",
        "p": [
          "A business sells goods or services to a customer and issues an invoice. The platform verifies the invoice and the customer, then creates a token representing the receivable. Investors buy the token at a discount to the face value. When the customer pays, the proceeds go to the investors."
        ],
        "table": {
          "head": [
            "Risk",
            "What to check"
          ],
          "rows": [
            [
              "Invoice fraud",
              "Customer confirmation and delivery proof"
            ],
            [
              "Credit risk",
              "Buyer's credit and payment history"
            ],
            [
              "Dispute risk",
              "Contract terms and quality of work"
            ],
            [
              "Legal assignment",
              "Enforceable transfer of the receivable"
            ],
            [
              "Platform",
              "Custody of collections and track record"
            ],
            [
              "Concentration",
              "Share of one buyer in the pool"
            ]
          ]
        }
      },
      {
        "h": "The risks for investors",
        "p": [
          "The main risks are invoice fraud, a customer dispute, a late or non-payment, and the platform's custody of the collection account. The buyer of the goods may not know about the assignment. The legal enforceability of the receivable depends on the jurisdiction and the documents."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Check whether the invoice is verified with the customer, whether the debtor is creditworthy, whether the platform holds a valid assignment and a segregated collection account, and what recourse the investor has if the buyer does not pay. A high discount rate reflects a high risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does tokenized invoice factoring work?",
        "a": "Tokenized invoice factoring turns a business's unpaid invoices into on-chain tokens that investors can buy at a discount. The investor pays less than the face value and receives the full amount when the customer pays the invoice. The risk is that the customer does not pay or disputes the invoice. The platform must verify the invoice and the customer and hold the payment account."
      },
      {
        "q": "What happens if the customer never pays?",
        "a": "The investor may lose the principal unless the platform has a recourse agreement or insurance. Read the terms before buying."
      },
      {
        "q": "Is tokenized invoice factoring a security?",
        "a": "In many jurisdictions a token representing a receivable with a financial return is a security or a regulated investment. Check the platform's licence and the terms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "My Lightning invoice expired before it was paid — what happens to the payment now?",
        "d": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was…"
      },
      {
        "h": "/qa/crypto-sec-address-poisoning-invoice-history.html",
        "t": "Why does a lookalike address appear in my transaction history, and could it redirect a payment?",
        "d": "Address poisoning sends a zero-value or tiny transfer from an address sharing the first and last characters with one of yours, so the fake…"
      },
      {
        "h": "/qa/crypto-exchops-bitpay-invoice-paid-vs-confirmed.html",
        "t": "Why does a BitPay invoice say paid but still unconfirmed?",
        "d": "BitPay marks an invoice paid when the customer's payment is detected on the blockchain, but it stays unconfirmed until the transaction…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-art-fractional",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Collectibles",
    "question": "How does fractional ownership of art work through tokens?",
    "shortQ": "Fractional art ownership puts a physical artwork into a special purpose company or a foundation, which issues tokens representing shares of the work. The art is insured and kept in a vault or museum, and the token can trade on a marketplace. The token holder owns a fraction of the company, not a piece of the canvas. The value depends on the art market, the valuation and the ability to sell the work.",
    "title": "Fractional Art Ownership Through Tokens | AutoCat",
    "desc": "Fractional art ownership puts a physical artwork into a special purpose company or a foundation, which issues tokens representing shares of the work.",
    "keywords": "crypto rwa tokenized art fractional, rwa collectibles, fractional ownership work",
    "lede": "A fractional art token is a share in the company that owns the painting. The painting is hard to sell, so the token's price can be far from its valuation.",
    "short": [
      {
        "b": "SPV owns the artwork.",
        "t": "The token represents a share in the company. A fractional art token is a share in the company that owns the painting."
      },
      {
        "b": "Art kept in custody.",
        "t": "Vault, insurance and condition reports."
      },
      {
        "b": "Illiquid underlying.",
        "t": "A sale needs a buyer and a valuation."
      }
    ],
    "blocks": [
      {
        "h": "The legal structure",
        "p": [
          "The platform buys a painting and places it in a special purpose vehicle or a foundation. The SPV issues shares or tokens to investors. The artwork is stored in a secured vault or displayed in a museum, insured and inspected. The token holder owns a share of the SPV, not a physical piece."
        ],
        "table": {
          "head": [
            "Layer",
            "What to verify"
          ],
          "rows": [
            [
              "Artwork",
              "Title, provenance and condition report"
            ],
            [
              "SPV",
              "Legal ownership and investor rights"
            ],
            [
              "Custody",
              "Vault or museum and insurance"
            ],
            [
              "Valuation",
              "Independent appraisal and date"
            ],
            [
              "Market",
              "Liquidity and bid-ask spread"
            ],
            [
              "Exit",
              "Sale process and fees"
            ]
          ]
        }
      },
      {
        "h": "How the token is valued",
        "p": [
          "The token trades at a price set by the market, while the artwork's valuation comes from an appraisal or a recent sale. The two can diverge. A sale of the artwork needs a buyer, and the proceeds are shared among the token holders after fees."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "Risks include valuation uncertainty, insurance and custody, the platform's fees, low liquidity and a lack of voting power over a sale. Check the SPV documents, the appraisal, the custodian and the exit rules. Fractional art is a high-risk collectible, not a cash-flow asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does fractional ownership of art work through tokens?",
        "a": "Fractional art ownership puts a physical artwork into a special purpose company or a foundation, which issues tokens representing shares of the work. The art is insured and kept in a vault or museum, and the token can trade on a marketplace. The token holder owns a fraction of the company, not a piece of the canvas. The value depends on the art market, the valuation and the ability to sell the work."
      },
      {
        "q": "Do I own part of the painting?",
        "a": "You own a share or a token in the company that owns the painting. The artwork itself belongs to the company."
      },
      {
        "q": "Can the platform sell the artwork without a vote?",
        "a": "It depends on the SPV documents. Some structures let the platform decide; others require a holder vote or a minimum period."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?",
        "d": "Public devnet no longer serves RPC airdrops; the 410 is reported as a rate limit"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-luxury-watch-grading",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Collectibles",
    "question": "How are tokenized luxury watches authenticated?",
    "shortQ": "A tokenized watch is a real luxury watch held in a vault by a custodian and linked to a token or a digital certificate. Authentication requires a specialist inspection of the movement, the serial number, the case, the dial and the papers, and a custody record that matches the watch to the token. The token holder can sell the token or redeem the watch. The risks are counterfeits, valuation and the custodian.",
    "title": "Tokenized Luxury Watches: Authentication and Custody | AutoCat",
    "desc": "A tokenized watch is a real luxury watch held in a vault by a custodian and linked to a token or a digital certificate.",
    "keywords": "crypto rwa tokenized luxury watch grading, rwa collectibles, tokenized luxury watches",
    "lede": "A watch token is a claim on a physical watch. The value depends on the watch being genuine, stored safely and insured.",
    "short": [
      {
        "b": "Authenticate the watch.",
        "t": "Movement, serial, papers and condition. A watch token is a claim on a physical watch."
      },
      {
        "b": "Vault custody.",
        "t": "The watch is held and insured."
      },
      {
        "b": "Token and redemption.",
        "t": "A digital record and a withdrawal route."
      }
    ],
    "blocks": [
      {
        "h": "What authentication checks",
        "p": [
          "Authenticating a luxury watch means checking the serial number against the maker's records, opening the case to verify the movement, examining the dial and hands and matching the box and papers. A counterfeit or a watch with swapped parts is the main risk. A specialist authenticator should sign off."
        ],
        "table": {
          "head": [
            "Check",
            "Evidence"
          ],
          "rows": [
            [
              "Authenticity",
              "Serial, movement, dial and papers"
            ],
            [
              "Condition",
              "Inspection and service history"
            ],
            [
              "Custody",
              "Vault, insurance and audit"
            ],
            [
              "Token link",
              "Contract and digital certificate"
            ],
            [
              "Redemption",
              "KYC, delivery and fees"
            ],
            [
              "Valuation",
              "Recent comparable sales"
            ]
          ]
        }
      },
      {
        "h": "How custody and the token work",
        "p": [
          "The watch is stored in an insured vault and linked to a token or a digital certificate. The holder can trade the token or, under the terms, redeem the watch after KYC and delivery arrangements. The custodian and the insurer must be disclosed."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The value of a watch is a collectible market, not a liquid quoted price. A token may trade at a discount to the appraised value, and a sale of the physical watch takes time. Check the authenticity report, the serial, the custody and the insurance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are tokenized luxury watches authenticated?",
        "a": "A tokenized watch is a real luxury watch held in a vault by a custodian and linked to a token or a digital certificate. Authentication requires a specialist inspection of the movement, the serial number, the case, the dial and the papers, and a custody record that matches the watch to the token. The token holder can sell the token or redeem the watch. The risks are counterfeits, valuation and the custodian."
      },
      {
        "q": "Can a counterfeit watch be tokenized?",
        "a": "A scam platform could tokenize a fake. The authentication report from a recognised expert and an independent custody check are essential."
      },
      {
        "q": "Can I get the physical watch delivered?",
        "a": "Some platforms allow redemption after KYC and payment of shipping and taxes. Others only support a sale of the token."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-watch-only-wallet-address.html",
        "t": "How do I watch a Solana wallet or track an address without holding its private key?",
        "d": "A Solana address is public, so you can add it read-only to a wallet, a portfolio tracker or an explorer — watching never gives signing…"
      },
      {
        "h": "/qa/solana-phantom-cant-send-or-sell-token.html",
        "t": "Why can't I send or sell a token in Phantom?",
        "d": "Invalid format, no fee, a frozen account or a blocked token stop a send"
      },
      {
        "h": "/qa/crypto-btc-psbt-partially-signed-explained.html",
        "t": "What is a PSBT in Bitcoin, and why does a transaction pass between wallets before it is signed?",
        "d": "A Partially Signed Bitcoin Transaction (BIP-174) is a standard file that carries the unsigned transaction plus the UTXO, script and…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-fine-art-custody",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Collectibles",
    "question": "Where is the art in a tokenized art investment kept?",
    "shortQ": "Tokenized art is kept by a specialist fine-art storage company, a museum, a freeport or a vault approved by the platform and covered by insurance. The custody records the condition, the storage conditions and the ownership. The token holder should be able to see the custodian, the insurance and the condition report. A platform that cannot name the custodian or show the insured value is a red flag.",
    "title": "Tokenized Art Custody and Insurance | AutoCat",
    "desc": "Tokenized art is kept by a specialist fine-art storage company, a museum, a freeport or a vault approved by the platform and covered by insurance.",
    "keywords": "crypto rwa tokenized fine art custody, rwa collectibles, tokenized investment kept",
    "lede": "The art is real and cannot live on-chain. It sits in a vault or a museum, and the token is only as safe as that custodian.",
    "short": [
      {
        "b": "Specialist custodian.",
        "t": "Vault, museum or freeport with climate control. The art is real and cannot live on-chain."
      },
      {
        "b": "Insurance.",
        "t": "Cover for fire, theft and damage."
      },
      {
        "b": "Condition and title.",
        "t": "Proof the artwork is genuine and owned."
      }
    ],
    "blocks": [
      {
        "h": "Where art is stored",
        "p": [
          "A tokenized art platform uses a specialist fine-art storage provider, a museum or a freeport. The artwork is held in a climate-controlled, secured space, with a condition report and periodic inspection. The custody agreement names who is responsible for loss or damage."
        ],
        "table": {
          "head": [
            "Document",
            "What to check"
          ],
          "rows": [
            [
              "Title and provenance",
              "Chain of ownership and authenticity"
            ],
            [
              "Custody agreement",
              "Who holds the art and under what terms"
            ],
            [
              "Insurance",
              "Insurer, cover and exclusions"
            ],
            [
              "Condition report",
              "Date, condition and any damage"
            ],
            [
              "Storage",
              "Location, climate and security"
            ],
            [
              "Exit",
              "How the art can be sold or delivered"
            ]
          ]
        }
      },
      {
        "h": "What the documents should show",
        "p": [
          "The platform should disclose the custodian, the insurance company, the insured value and the condition report. A buyer should see proof of title and provenance. Some platforms display the art in a museum or a gallery under an agreement with the owner."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks include damage, theft, a dispute over title and the custodian's failure. A freeport can offer tax deferral but the legal ownership rules are complex. Read the custody agreement and the insurance terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where is the art in a tokenized art investment kept?",
        "a": "Tokenized art is kept by a specialist fine-art storage company, a museum, a freeport or a vault approved by the platform and covered by insurance. The custody records the condition, the storage conditions and the ownership. The token holder should be able to see the custodian, the insurance and the condition report. A platform that cannot name the custodian or show the insured value is a red flag."
      },
      {
        "q": "Is a freeport storage safe?",
        "a": "Freeports are high-security storage, often at airports, used to hold art with deferred tax. The custody is strong but the legal and tax rules are specific."
      },
      {
        "q": "What if the art is damaged?",
        "a": "The insurance should cover it, subject to the policy's exclusions and the insured value. Check who is the beneficiary and how a claim is paid."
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
        "h": "/qa/solana-keypair-json-64-bytes-vs-32-seed.html",
        "t": "Why does my Solana keypair JSON have 64 numbers when the seed is 32 bytes?",
        "d": "A Solana keypair JSON is 64 bytes, not 32"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-token-legal-claim-bankruptcy",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Legal",
    "question": "What happens to a tokenized asset if the issuer goes bankrupt?",
    "shortQ": "If the issuer of a tokenized asset becomes insolvent, the holder's claim depends on the legal structure. If the underlying asset is held in a bankruptcy-remote SPV or a segregated account for the holders, it may be excluded from the issuer's estate. If the issuer owns the asset directly, the token holder is an unsecured creditor. The token contract and the offering documents determine the ranking.",
    "title": "Tokenized Asset Issuer Bankruptcy: Holder Claims | AutoCat",
    "desc": "If the issuer of a tokenized asset becomes insolvent, the holder's claim depends on the legal structure.",
    "keywords": "crypto rwa rwa token legal claim bankruptcy, rwa legal, happens tokenized asset",
    "lede": "A token is only as bankruptcy-proof as the entity holding the asset. A real SPV or trust can protect the holders; a direct issuer wallet may not.",
    "short": [
      {
        "b": "Check the legal structure.",
        "t": "SPV, trust or direct ownership. A token is only as bankruptcy-proof as the entity holding the asset."
      },
      {
        "b": "Segregation.",
        "t": "Assets held for holders, not the issuer's creditors."
      },
      {
        "b": "Ranking.",
        "t": "Token holder as owner or unsecured creditor."
      }
    ],
    "blocks": [
      {
        "h": "How a bankruptcy-remote structure works",
        "p": [
          "In a bankruptcy-remote structure, a special purpose vehicle or a trust owns the underlying asset and issues the token. The issuer's other creditors cannot reach the SPV's assets if the structure is respected. The token holders have a claim on the SPV and its assets, not on the issuer's general estate."
        ],
        "table": {
          "head": [
            "Structure",
            "Holder position"
          ],
          "rows": [
            [
              "Bankruptcy-remote SPV",
              "Claim on the SPV's assets"
            ],
            [
              "Trust",
              "Beneficial interest in the trust assets"
            ],
            [
              "Direct issuer holding",
              "Unsecured claim against the issuer"
            ],
            [
              "Fund",
              "Investor in the fund, subject to fund law"
            ],
            [
              "Custodian failure",
              "Separate claim; check segregation and insurance"
            ]
          ]
        }
      },
      {
        "h": "When the token is an unsecured claim",
        "p": [
          "If the issuer holds the asset on its own balance sheet, the token is a contract claim against the issuer. In an insolvency, the holder stands in line with other unsecured creditors. Recovery depends on the remaining assets and the local insolvency law."
        ]
      },
      {
        "h": "What to check before investing",
        "p": [
          "Review the offering documents for the legal owner of the asset, the role of the custodian and any guarantee or recourse. Check whether the token is a direct claim on the custodian or an interest in a fund. A custodian's insolvency is a separate risk, so look at its regulation and segregation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to a tokenized asset if the issuer goes bankrupt?",
        "a": "If the issuer of a tokenized asset becomes insolvent, the holder's claim depends on the legal structure. If the underlying asset is held in a bankruptcy-remote SPV or a segregated account for the holders, it may be excluded from the issuer's estate. If the issuer owns the asset directly, the token holder is an unsecured creditor. The token contract and the offering documents determine the ranking."
      },
      {
        "q": "Is a tokenized asset always bankruptcy-remote?",
        "a": "No. It depends on the legal documents and the entity holding the asset. Some tokens are direct claims on the issuer."
      },
      {
        "q": "What can I do if the issuer becomes insolvent?",
        "a": "File a claim in the insolvency, coordinate with other holders and use the custodian or trustee documents. Legal advice in the issuer's jurisdiction is essential."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        "t": "How does a Merkle-tree airdrop let me claim without a list on-chain?",
        "d": "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the…"
      },
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "What happens in Korea if my crypto acquisition cost cannot be proven?",
        "d": "If the acquisition cost of a virtual asset cannot be verified, Korea treats 50 percent of the transfer price as the acquisition cost. That…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-issuer-insolvency",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Legal",
    "question": "How do I check if a tokenized asset is bankruptcy-remote?",
    "shortQ": "To check whether a tokenized asset is bankruptcy-remote, read the offering documents for the legal owner of the underlying asset, whether it is a separate SPV or trust, whether the asset is held in a segregated account and who the custodian is. Look for a non-consolidation opinion, a security interest or a trust structure. Ask the issuer directly how the holders' claim is protected if the issuer fails.",
    "title": "Checking Bankruptcy-Remote Tokenized Assets | AutoCat",
    "desc": "To check whether a tokenized asset is bankruptcy-remote, read the offering documents for the legal owner of the underlying asset, whether it is a separate SPV or trust, whether the asset is held in…",
    "keywords": "crypto rwa rwa issuer insolvency, rwa legal, check tokenized asset",
    "lede": "A bankruptcy-remote structure is a legal firewall. It has to be in the documents and the entity, not just in the marketing.",
    "short": [
      {
        "b": "Separate legal entity.",
        "t": "An SPV or a trust owns the asset. A bankruptcy-remote structure is a legal firewall."
      },
      {
        "b": "Segregated custody.",
        "t": "The asset is held for holders, not the issuer."
      },
      {
        "b": "Legal opinions.",
        "t": "Non-consolidation and true-sale analysis."
      }
    ],
    "blocks": [
      {
        "h": "The documents to read",
        "p": [
          "Start with the offering memorandum or the fund documents. Identify the issuer, the entity that owns the asset and the custodian. A bankruptcy-remote structure usually has an SPV or a trust, a separate bank or securities account and an independent trustee or custodian."
        ],
        "table": {
          "head": [
            "Check",
            "Where to look"
          ],
          "rows": [
            [
              "Owner of the asset",
              "SPV, trust or issuer"
            ],
            [
              "Custodian",
              "Independent bank or specialist"
            ],
            [
              "Account separation",
              "Trust account or segregated custody"
            ],
            [
              "Legal opinion",
              "Non-consolidation or true sale"
            ],
            [
              "Lien or security",
              "Issuer debt documents"
            ],
            [
              "Insolvency clause",
              "Offering memorandum"
            ]
          ]
        }
      },
      {
        "h": "The questions to ask",
        "p": [
          "Ask for a non-consolidation opinion, a true-sale analysis or a trust deed that explains why the assets are not part of the issuer's estate. Check whether the issuer has granted a security interest or a lien over the assets. Read the insolvency section for the priority and the vote of the token holders."
        ]
      },
      {
        "h": "The warning signs",
        "p": [
          "Warning signs include the issuer owning the asset directly, a custodian that is a related company, no separate accounts or a document that says the token is only a contractual claim. A high yield can be a sign that the structure is riskier than the marketing suggests."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check if a tokenized asset is bankruptcy-remote?",
        "a": "To check whether a tokenized asset is bankruptcy-remote, read the offering documents for the legal owner of the underlying asset, whether it is a separate SPV or trust, whether the asset is held in a segregated account and who the custodian is. Look for a non-consolidation opinion, a security interest or a trust structure. Ask the issuer directly how the holders' claim is protected if the issuer fails."
      },
      {
        "q": "What is a non-consolidation opinion?",
        "a": "A legal opinion that a court would not merge the SPV with the bankrupt parent. It supports the bankruptcy-remote structure."
      },
      {
        "q": "Does a segregated account guarantee protection?",
        "a": "It helps, but the local law and the custodian's own insolvency matters too. Check the custodian's regulation and insurance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-coinone-kakao-bank-limit-krw.html",
        "t": "Why is there a KakaoBank KRW deposit or withdrawal limit on Coinone, and how do I lift it?",
        "d": "Coinone partners with KakaoBank for real-name KRW accounts, and a new or lightly verified account has a daily deposit and withdrawal cap…"
      },
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-treasury-money-market-liquidity",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Liquidity",
    "question": "How liquid is a tokenized Treasury or money market fund?",
    "shortQ": "A tokenized Treasury fund is liquid only if the issuer or a partner offers same-day or next-day redemption and the token has a secondary market. Many funds have a daily or a T+1 redemption, a minimum size and a cut-off time, and some allow instant 24/7 redemption up to a limit. The underlying Treasuries are liquid, but the token's access to them depends on the issuer's process and the market's depth.",
    "title": "Liquidity of Tokenized Treasury Funds | AutoCat",
    "desc": "A tokenized Treasury fund is liquid only if the issuer or a partner offers same-day or next-day redemption and the token has a secondary market.",
    "keywords": "crypto rwa tokenized treasury money market liquidity, rwa liquidity, liquid tokenized treasury",
    "lede": "The treasury bills can be sold quickly; the token can be redeemed only on the issuer's schedule. Read the redemption terms before treating it as cash.",
    "short": [
      {
        "b": "Issuer redemption.",
        "t": "Daily, T+1 or instant with limits. The treasury bills can be sold quickly; the token can be redeemed only on the issuer's schedule."
      },
      {
        "b": "Secondary market.",
        "t": "A DEX or venue may be thin."
      },
      {
        "b": "Cut-off and minimum.",
        "t": "Redemptions have times and sizes."
      }
    ],
    "blocks": [
      {
        "h": "The redemption routes",
        "p": [
          "A tokenized Treasury fund usually redeems at net asset value through the issuer or an authorised partner. The schedule can be daily with a cut-off, next-day, or instant for some institutional products. Redemptions above a threshold may need a larger notice or a gate."
        ],
        "table": {
          "head": [
            "Route",
            "Timing"
          ],
          "rows": [
            [
              "Issuer redemption",
              "Daily or T+1 at NAV"
            ],
            [
              "Instant redemption",
              "24/7 up to a limit"
            ],
            [
              "Secondary market",
              "Immediate but at the market price"
            ],
            [
              "Large redemption",
              "Notice or a gate above a threshold"
            ],
            [
              "Transfer restrictions",
              "May limit who can buy or sell"
            ]
          ]
        }
      },
      {
        "h": "What limits liquidity",
        "p": [
          "A secondary market can provide liquidity at a price, but the token's market may be thin. A large seller can move the DEX price below the NAV. Some funds only allow transfers to approved wallets, which limits the secondary market."
        ]
      },
      {
        "h": "How to judge the liquidity",
        "p": [
          "Read the fund's terms for the redemption cut-off, the minimum, the fees and any suspension right. Check the fund's size and the holder concentration. A large fund with a 24/7 redemption is closer to cash; a small permissioned fund with a daily cut-off is not."
        ]
      }
    ],
    "faq": [
      {
        "q": "How liquid is a tokenized Treasury or money market fund?",
        "a": "A tokenized Treasury fund is liquid only if the issuer or a partner offers same-day or next-day redemption and the token has a secondary market. Many funds have a daily or a T+1 redemption, a minimum size and a cut-off time, and some allow instant 24/7 redemption up to a limit. The underlying Treasuries are liquid, but the token's access to them depends on the issuer's process and the market's depth."
      },
      {
        "q": "Is a tokenized Treasury a cash equivalent?",
        "a": "Only if the redemption is reliable and fast. A daily cut-off or a gate makes it less liquid than a bank balance."
      },
      {
        "q": "Why does the token trade at a discount if the fund is liquid?",
        "a": "The secondary market may be thin or the redemption may be closed. The discount reflects the wait and the risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-liquid-staking-token-depeg.html",
        "t": "Why is stETH or another liquid staking token trading below ETH?",
        "d": "A liquid staking token can trade below ETH when its redemption queue is slow or its liquidity is thin: sellers accept a discount to exit…"
      },
      {
        "h": "/qa/raydium-lp-remove-liquidity-failed.html",
        "t": "Why does removing liquidity from a Raydium pool fail?",
        "d": "Most failures are the wrong LP amount, a price that moved, or a CLMM position that must be closed first"
      },
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-mortgage-real-estate-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Real Estate",
    "question": "How does a tokenized mortgage or real estate loan work?",
    "shortQ": "A tokenized mortgage or real estate loan pools residential or commercial loans and issues tokens representing a share of the interest and principal payments. Investors earn the mortgage interest minus servicing fees and losses. The risk is borrower default, interest rate changes, the property value and the servicer. The pool may be structured as a fund or an SPV with a trustee and a servicer.",
    "title": "Tokenized Mortgages and Real Estate Loans | AutoCat",
    "desc": "A tokenized mortgage or real estate loan pools residential or commercial loans and issues tokens representing a share of the interest and principal payments.",
    "keywords": "crypto rwa tokenized mortgage real estate token, rwa real estate, tokenized mortgage real",
    "lede": "A tokenized mortgage is a claim on a pool of property loans. The investor receives the mortgage payments and takes the default risk.",
    "short": [
      {
        "b": "Pooled loans.",
        "t": "Many mortgages or property loans in one structure. A tokenized mortgage is a claim on a pool of property loans."
      },
      {
        "b": "Interest and principal.",
        "t": "Paid to token holders after servicing fees."
      },
      {
        "b": "Default risk.",
        "t": "Borrower and property risk."
      }
    ],
    "blocks": [
      {
        "h": "How the structure works",
        "p": [
          "A mortgage originator or lender packages a pool of loans into an SPV or a fund. The SPV issues tokens to investors and uses the proceeds to fund the loans. A servicer collects the monthly payments, pays the costs and passes the net amount to the SPV and the token holders."
        ],
        "table": {
          "head": [
            "Pool factor",
            "What to check"
          ],
          "rows": [
            [
              "Loan-to-value",
              "Borrower equity and property value"
            ],
            [
              "Borrower credit",
              "FICO or score and income"
            ],
            [
              "Tranche",
              "Senior, mezzanine or equity"
            ],
            [
              "Servicer",
              "Track record and fees"
            ],
            [
              "Interest rate",
              "Fixed or floating"
            ],
            [
              "Collateral",
              "The property and its jurisdiction"
            ]
          ]
        }
      },
      {
        "h": "How returns are paid",
        "p": [
          "The yield is the mortgage interest minus servicing and management fees and any losses. A fixed-rate mortgage exposes the investor to interest-rate risk; a floating-rate loan resets with a reference rate. Prepayments can return principal early."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks include borrower default, a fall in property values, servicing errors and the ranking of the tranche. Check the loan-to-value, the borrower credit, the tranche seniority and the servicer. A high yield can mean a subordinated tranche or weak borrowers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a tokenized mortgage or real estate loan work?",
        "a": "A tokenized mortgage or real estate loan pools residential or commercial loans and issues tokens representing a share of the interest and principal payments. Investors earn the mortgage interest minus servicing fees and losses. The risk is borrower default, interest rate changes, the property value and the servicer. The pool may be structured as a fund or an SPV with a trustee and a servicer."
      },
      {
        "q": "Can the mortgage tokens be redeemed for a house?",
        "a": "No. The token represents a share of a loan pool. The underlying is the borrower's payments, not the property itself."
      },
      {
        "q": "What happens if many borrowers default?",
        "a": "The pool's income falls and the token value drops. The loss hits the most junior tranche first."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-copy-trade-follow-wallet-realtime.html",
        "t": "How do I follow or copy-trade a Solana wallet in real time?",
        "d": "Add the wallet address to a copy-trading feature in a bot or tracker, or watch its transactions with an explorer, a tracker or a…"
      },
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      },
      {
        "h": "/qa/crypto-scam-collateral-loan-insurance-deposit.html",
        "t": "A crypto loan platform says I must pay an insurance deposit first — is it a scam?",
        "d": "Yes: a legitimate crypto-backed lender takes your collateral into an audited contract or regulated venue and never asks for an upfront…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-real-estate-rent-payout-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Real Estate",
    "question": "How are rent payments distributed to tokenized property holders?",
    "shortQ": "Rent from a tokenized property goes to the SPV or fund that owns it. The manager collects the rent, pays the property expenses, the mortgage if any, and the management fee, and distributes the net income to token holders, usually monthly or quarterly. The distribution depends on occupancy and the lease terms, and a vacant unit produces no rent. The documents set the payout schedule and any reserve.",
    "title": "How Tokenized Real Estate Rent Is Paid | AutoCat",
    "desc": "Rent from a tokenized property goes to the SPV or fund that owns it. The manager collects the rent, pays the property expenses, the mortgage if any, and the management fee, and distributes the net…",
    "keywords": "crypto rwa real estate rent payout token, rwa real estate, rent payments distributed",
    "lede": "Rent is collected by the property manager, the costs are paid, and the remainder goes to the token holders on a schedule set by the documents.",
    "short": [
      {
        "b": "Rent to the SPV.",
        "t": "The property owner of record collects the income. Rent is collected by the property manager, the costs are paid, and the remainder goes to the token holders on a schedule set by the documents."
      },
      {
        "b": "Costs first.",
        "t": "Taxes, maintenance, management and debt."
      },
      {
        "b": "Net income to holders.",
        "t": "Monthly or quarterly distribution."
      }
    ],
    "blocks": [
      {
        "h": "The flow of rent",
        "p": [
          "The SPV or fund owns the property and receives the rent from the tenants. A property manager handles the leases, maintenance and collections. The manager pays property taxes, insurance, maintenance, any mortgage and its own fee before distributing the net income to the token holders."
        ],
        "table": {
          "head": [
            "Monthly income flow",
            "Typical deduction"
          ],
          "rows": [
            [
              "Gross rent",
              "Collected from tenants"
            ],
            [
              "Property tax and insurance",
              "Paid by the manager"
            ],
            [
              "Maintenance and repairs",
              "From operations or reserve"
            ],
            [
              "Management fee",
              "A percentage of rent or assets"
            ],
            [
              "Debt service",
              "If the property is mortgaged"
            ],
            [
              "Net distribution",
              "Paid to token holders"
            ]
          ]
        }
      },
      {
        "h": "What can reduce a payout",
        "p": [
          "A vacant unit, a large repair, a tax increase or a tenant default reduces the payout. A reserve account may smooth the payments. If the property is financed, the debt service is paid before the equity holders receive anything."
        ]
      },
      {
        "h": "What to check in the documents",
        "p": [
          "Check the lease terms, the occupancy, the reserve, the manager's fee and the distribution schedule. Read whether the token holder can vote on major decisions and what happens in a sale. A high advertised yield may be based on full occupancy and exclude one-off costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are rent payments distributed to tokenized property holders?",
        "a": "Rent from a tokenized property goes to the SPV or fund that owns it. The manager collects the rent, pays the property expenses, the mortgage if any, and the management fee, and distributes the net income to token holders, usually monthly or quarterly. The distribution depends on occupancy and the lease terms, and a vacant unit produces no rent. The documents set the payout schedule and any reserve."
      },
      {
        "q": "Is the rent payout guaranteed?",
        "a": "No. It depends on the tenant paying, the occupancy and the costs. A vacancy or a major repair can reduce or suspend it."
      },
      {
        "q": "Can the manager raise its fee?",
        "a": "Only if the documents allow it. Check the management agreement and the voting rights."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      },
      {
        "h": "/qa/solana-rent-2575-lamports-simd-0437.html",
        "t": "Why is a Solana token account's rent 754,475 lamports today when guides say 2,039,280?",
        "d": "Why token account rent is now 754,475 lamports"
      },
      {
        "h": "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html",
        "t": "Why can't I send my whole SOL balance from Phantom or another wallet?",
        "d": "Wallets hold back a rent-exempt minimum, not a fee"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-private-equity-secondary",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Private Markets",
    "question": "How does secondary trading of tokenized private equity work?",
    "shortQ": "Tokenized private equity represents a share or a fund interest in a private company held through an SPV or a feeder fund. A holder who wants to exit can sell the token on an approved secondary venue, but the sale must respect the company's transfer restrictions, the fund's consent and securities law. The market is thin, the price is negotiated and settlement may involve the transfer agent. A token does not remove the illiquidity of private equity.",
    "title": "Tokenized Private Equity Secondary Trading | AutoCat",
    "desc": "Tokenized private equity represents a share or a fund interest in a private company held through an SPV or a feeder fund.",
    "keywords": "crypto rwa tokenized private equity secondary, rwa private markets, secondary trading tokenized",
    "lede": "A token can make private equity easier to transfer, but the company and the fund still control who can buy and when.",
    "short": [
      {
        "b": "SPV or fund interest.",
        "t": "The token is a claim on private shares. A token can make private equity easier to transfer, but the company and the fund still control who can buy and when."
      },
      {
        "b": "Transfer consent.",
        "t": "The company or fund may need to approve."
      },
      {
        "b": "Thin secondary market.",
        "t": "Prices are negotiated and liquidity is limited."
      }
    ],
    "blocks": [
      {
        "h": "How the structure works",
        "p": [
          "A platform buys shares in a private company through an SPV or a feeder fund and issues tokens to investors. The SPV holds the shares and the token holders have an economic interest. The company's charter may restrict transfers and require a right of first refusal or board consent."
        ],
        "table": {
          "head": [
            "Step",
            "What happens"
          ],
          "rows": [
            [
              "Seller lists",
              "Token or interest offered on an approved venue"
            ],
            [
              "Consent",
              "Company or fund approves the transfer"
            ],
            [
              "Buyer checks",
              "Eligibility and securities law"
            ],
            [
              "Transfer",
              "SPV register and token transfer"
            ],
            [
              "Settlement",
              "Cash and token delivery"
            ],
            [
              "Record",
              "Transfer agent updates the register"
            ]
          ]
        }
      },
      {
        "h": "The secondary sale process",
        "p": [
          "A secondary sale on a token venue needs the company's and the fund's consent, a buyer who is eligible under securities law and a transfer agent to update the register. Settlement can take days or weeks. The price is negotiated and may be at a discount to the last valuation."
        ]
      },
      {
        "h": "The risks and limits",
        "p": [
          "The token does not remove the illiquidity. The private company's shares may not be sellable at any price, the valuation is an estimate and the information is limited. Check the transfer restrictions, the platform's role and the last audited valuation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does secondary trading of tokenized private equity work?",
        "a": "Tokenized private equity represents a share or a fund interest in a private company held through an SPV or a feeder fund. A holder who wants to exit can sell the token on an approved secondary venue, but the sale must respect the company's transfer restrictions, the fund's consent and securities law. The market is thin, the price is negotiated and settlement may involve the transfer agent. A token does not remove the illiquidity of private equity."
      },
      {
        "q": "Can anyone buy tokenized private equity?",
        "a": "Usually only accredited or qualified investors and only with the company's consent. The token is not a public stock."
      },
      {
        "q": "Is the token price the same as the company's valuation?",
        "a": "No. The last valuation is an estimate. The secondary price can be at a significant discount."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-your-connection-is-not-private.html",
        "t": "How do I fix Your connection is not private in Chrome?",
        "d": "Your connection is not private: which certificate error you have"
      },
      {
        "h": "/qa/solana-phantom-export-private-key-json.html",
        "t": "How do I export my private key from Phantom, and what is the JSON file it gives me?",
        "d": "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the…"
      },
      {
        "h": "/qa/crypto-sec-private-key-seed-keystore-difference.html",
        "t": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
        "d": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-venture-fund-access",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Private Markets",
    "question": "How can retail investors access a tokenized venture fund?",
    "shortQ": "A tokenized venture fund gives investors a token representing a limited partner interest or a feeder fund share in a venture capital portfolio. Access is usually limited to accredited or qualified investors because venture funds are private and illiquid. The token may be transferable only with the fund's consent and subject to a lockup. Fees include management and carry, and capital is drawn over several years.",
    "title": "Tokenized Venture Fund Access for Investors | AutoCat",
    "desc": "A tokenized venture fund gives investors a token representing a limited partner interest or a feeder fund share in a venture capital portfolio.",
    "keywords": "crypto rwa tokenized venture fund access, rwa private markets, retail investors access",
    "lede": "A tokenized venture fund wraps private fund units in a token. It is still a long-term, locked investment, not a liquid crypto asset.",
    "short": [
      {
        "b": "LP or feeder interest.",
        "t": "The token represents a fund share. A tokenized venture fund wraps private fund units in a token."
      },
      {
        "b": "Accredited investors.",
        "t": "Private fund rules limit who can invest."
      },
      {
        "b": "Capital calls and lockups.",
        "t": "The money is drawn and returned over years."
      }
    ],
    "blocks": [
      {
        "h": "How the fund structure works",
        "p": [
          "A venture fund raises capital from limited partners and invests in private startups. A tokenized version issues a token representing an LP interest or a share in a feeder fund. The fund manager makes the investments, and the investors have no day-to-day control."
        ],
        "table": {
          "head": [
            "Fund term",
            "What it means"
          ],
          "rows": [
            [
              "Commitment",
              "The amount the investor promises"
            ],
            [
              "Capital call",
              "The manager's request for money"
            ],
            [
              "Management fee",
              "Annual percentage of committed capital"
            ],
            [
              "Carry",
              "Share of profits paid to the manager"
            ],
            [
              "Lockup",
              "Years before a distribution or exit"
            ],
            [
              "Transfer",
              "Consent and eligibility for a sale"
            ]
          ]
        }
      },
      {
        "h": "Fees and capital calls",
        "p": [
          "The fund charges a management fee, often a percentage of committed capital, and a carried interest on profits. Capital is called as investments are made rather than all at once. The returns come from exits, which can take years, and a distribution may be in cash or in shares."
        ]
      },
      {
        "h": "The limits on liquidity",
        "p": [
          "Access is limited to eligible investors under the fund's jurisdiction. The token is usually transferable only with the manager's consent and may have a lockup. A secondary market, if any, is thin. Do not treat a tokenized venture fund as a liquid asset."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can retail investors access a tokenized venture fund?",
        "a": "A tokenized venture fund gives investors a token representing a limited partner interest or a feeder fund share in a venture capital portfolio. Access is usually limited to accredited or qualified investors because venture funds are private and illiquid. The token may be transferable only with the fund's consent and subject to a lockup. Fees include management and carry, and capital is drawn over several years."
      },
      {
        "q": "Can I sell my venture fund tokens anytime?",
        "a": "Usually not without the manager's consent and an eligible buyer. Venture funds are illiquid by design."
      },
      {
        "q": "What happens if I do not pay a capital call?",
        "a": "The fund documents may impose penalties, forfeit part of the interest or force a sale of the commitment. Read the terms."
      }
    ],
    "links": [
      {
        "h": "/qa/chrome-status-access-violation.html",
        "t": "How do I fix STATUS_ACCESS_VIOLATION in Chrome or Edge?",
        "d": "What STATUS_ACCESS_VIOLATION (0xC0000005) means in a browser"
      },
      {
        "h": "/qa/windows-0x80070005-access-is-denied.html",
        "t": "How do I fix Windows error 0x80070005 (Access is denied)?",
        "d": "0x80070005 Access is denied: what it is and how to fix it"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-max-supply-burn-issuance",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Supply",
    "question": "Can a tokenized asset increase its supply?",
    "shortQ": "The supply of a tokenized asset is set by the issuer's contract and the underlying asset. A token representing a fund or a commodity can be minted when new assets are deposited and burned when they are redeemed. A fixed-supply token cannot be minted beyond the cap unless the contract has an owner function. The supply should match the reserve, so a mint without new backing is a red flag.",
    "title": "Tokenized Asset Supply: Minting, Burns and Caps | AutoCat",
    "desc": "The supply of a tokenized asset is set by the issuer's contract and the underlying asset. A token representing a fund or a commodity can be minted when new assets are deposited and burned when they…",
    "keywords": "crypto rwa rwa max supply burn issuance, rwa supply, tokenized asset increase",
    "lede": "For a tokenized asset, supply follows the backing. New tokens should appear only when new assets arrive, and be burned on redemption.",
    "short": [
      {
        "b": "Mint when assets arrive.",
        "t": "New tokens match new deposits into the reserve. For a tokenized asset, supply follows the backing."
      },
      {
        "b": "Burn on redemption.",
        "t": "Tokens are destroyed as assets leave."
      },
      {
        "b": "Fixed cap vs flexible.",
        "t": "Read the contract for an owner mint function."
      }
    ],
    "blocks": [
      {
        "h": "How supply should move",
        "p": [
          "For a Treasury fund or a gold token, the issuer mints tokens when an investor deposits cash or gold and burns them when the investor redeems. The total supply should reflect the assets under management. An elastic supply is normal when it is tied to the reserve."
        ],
        "table": {
          "head": [
            "Event",
            "Expected supply change"
          ],
          "rows": [
            [
              "Investor deposits cash or gold",
              "Mint, supply rises"
            ],
            [
              "Investor redeems",
              "Burn, supply falls"
            ],
            [
              "Fee charged in tokens",
              "Burn or transfer to the issuer"
            ],
            [
              "Interest accrues",
              "No new supply if NAV rises"
            ],
            [
              "Admin mint without backing",
              "Red flag"
            ]
          ]
        }
      },
      {
        "h": "Reading the contract",
        "p": [
          "Open the token contract on the explorer. Check the total supply, the mint and burn functions and who can call them. An owner or admin with an unrestricted mint function can dilute holders; a burn function available to holders is part of the redemption process."
        ]
      },
      {
        "h": "What a supply mismatch means",
        "p": [
          "If the supply rises without a matching increase in the reserve, or falls without a redemption, ask the issuer for an explanation. A mismatch can signal a reporting error, a hack or a misappropriation. The reserve report should cover the supply at a clear date."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a tokenized asset increase its supply?",
        "a": "The supply of a tokenized asset is set by the issuer's contract and the underlying asset. A token representing a fund or a commodity can be minted when new assets are deposited and burned when they are redeemed. A fixed-supply token cannot be minted beyond the cap unless the contract has an owner function. The supply should match the reserve, so a mint without new backing is a red flag."
      },
      {
        "q": "Does the supply need to match the reserve one-for-one?",
        "a": "Not one token per dollar if the token has a NAV above one dollar, but the total value of the tokens must equal the reserve. The documents set the ratio."
      },
      {
        "q": "Who can mint a tokenized fund token?",
        "a": "The issuer or the transfer agent under the terms. The role should be permissioned and audited."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-increase-token-supply-mint-more.html",
        "t": "How do I mint more supply of my SPL token, and why does the mint fail?",
        "d": "The mint authority signs a MintTo instruction (spl-token mint) that increases supply and sends the new tokens to a token account; if you…"
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-max-supply-u64.html",
        "t": "What is the maximum supply an SPL token mint can hold?",
        "d": "The supply field in an SPL mint is a u64, so the maximum raw supply is 2^64 minus 1, about 18.4 quintillion raw units. In UI terms that is…"
      },
      {
        "h": "/qa/crypto-eth-base-fee-burn-vs-priority-tip.html",
        "t": "After EIP-1559, where does my Ethereum gas fee go — how much is burned and how much goes to the validator?",
        "d": "Since EIP-1559 a transaction fee splits into a base fee that is burned and a priority fee, or tip, that goes to the block's validator or…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-transfer-restrictions-sanctions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Compliance",
    "question": "How do sanctions and travel rules apply to tokenized securities?",
    "shortQ": "A tokenized security is subject to the same sanctions and AML rules as any other financial asset. The issuer, the transfer agent and the trading venue must screen investors and wallets against sanctions lists, block transfers to prohibited parties and keep records. Cross-border transfers may trigger travel-rule data requirements if a regulated intermediary is involved. The token contract's allowlist is one of the controls.",
    "title": "Sanctions and Travel Rules for Tokenized Securities | AutoCat",
    "desc": "A tokenized security is subject to the same sanctions and AML rules as any other financial asset.",
    "keywords": "crypto rwa rwa transfer restrictions sanctions, rwa compliance, sanctions travel rules",
    "lede": "A token does not escape sanctions. The issuer and the platform have to know who holds it and block a prohibited party.",
    "short": [
      {
        "b": "Screen investors.",
        "t": "Sanctions and PEP checks at onboarding and on transfers. A token does not escape sanctions."
      },
      {
        "b": "Block the prohibited.",
        "t": "Freeze or reject a transfer to a sanctioned party."
      },
      {
        "b": "Travel-rule data.",
        "t": "May apply to a transfer through a regulated intermediary."
      }
    ],
    "blocks": [
      {
        "h": "The sanctions duty",
        "p": [
          "US, EU, UK and other sanctions apply to persons and entities on their lists, regardless of the asset form. A tokenized security issuer, transfer agent or venue must screen the investor and the wallet and must not process a transfer for a designated person. A match should be frozen and reported."
        ],
        "table": {
          "head": [
            "Control",
            "What it does"
          ],
          "rows": [
            [
              "Onboarding",
              "KYC, sanctions and PEP screening"
            ],
            [
              "Wallet allowlist",
              "Only verified wallets can hold"
            ],
            [
              "On-chain monitoring",
              "Screen counterparties and exposure"
            ],
            [
              "Freeze",
              "Block a designated address"
            ],
            [
              "Travel-rule data",
              "Information on a cross-border transfer"
            ],
            [
              "Record keeping",
              "Keep screening and transfer records"
            ]
          ]
        }
      },
      {
        "h": "How the allowlist helps",
        "p": [
          "The allowlist or identity registry in the token contract lets the issuer block a wallet. It can also prevent a transfer to an unverified address entirely. For an ERC-3643 or similar token, the compliance contract checks the lists and can freeze an address."
        ]
      },
      {
        "h": "Cross-border transfers",
        "p": [
          "A transfer of a security across borders through a regulated intermediary may fall under the EU Transfer of Funds Regulation or local travel-rule rules. The issuer should collect the originator and beneficiary information and keep records. Legal advice is needed for each market."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do sanctions and travel rules apply to tokenized securities?",
        "a": "A tokenized security is subject to the same sanctions and AML rules as any other financial asset. The issuer, the transfer agent and the trading venue must screen investors and wallets against sanctions lists, block transfers to prohibited parties and keep records. Cross-border transfers may trigger travel-rule data requirements if a regulated intermediary is involved. The token contract's allowlist is one of the controls."
      },
      {
        "q": "Can I buy a tokenized security from a sanctioned country?",
        "a": "No. The issuer and the venue must screen the investor and block a sanctioned party or a prohibited jurisdiction."
      },
      {
        "q": "Is the token contract's allowlist enough for AML?",
        "a": "It is one control. The issuer still needs an AML programme, screening and reporting."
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
    "slug": "crypto-rwa-rwa-token-whitelist-kyt",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Compliance",
    "question": "How does wallet whitelisting work for a tokenized asset?",
    "shortQ": "Wallet whitelisting means adding a wallet address to an allowlist after the owner has passed KYC and eligibility checks. The token contract only allows transfers to an address on the list, and the issuer or transfer agent can add or remove it. A whitelist lets the issuer enforce investor limits, sanctions and lockups. The process includes proving control of the wallet, usually by signing a message.",
    "title": "Wallet Whitelisting for Tokenized Assets | AutoCat",
    "desc": "Wallet whitelisting means adding a wallet address to an allowlist after the owner has passed KYC and eligibility checks.",
    "keywords": "crypto rwa rwa token whitelist kyt, rwa compliance, wallet whitelisting work",
    "lede": "A whitelist ties a wallet to a verified investor. Only listed addresses can receive or hold the token.",
    "short": [
      {
        "b": "KYC first.",
        "t": "The investor's identity and eligibility are checked. A whitelist ties a wallet to a verified investor."
      },
      {
        "b": "Prove the wallet.",
        "t": "The owner signs a message to show control."
      },
      {
        "b": "List the wallet.",
        "t": "The contract allows transfers to and from it."
      }
    ],
    "blocks": [
      {
        "h": "How the process works",
        "p": [
          "An investor completes the platform's onboarding and provides a wallet address. The platform asks the investor to sign a message with the wallet's private key to prove control. The compliance team checks the identity, jurisdiction and accreditation and adds the address to the allowlist."
        ],
        "table": {
          "head": [
            "Step",
            "What happens"
          ],
          "rows": [
            [
              "KYC",
              "Identity, residence and accreditation"
            ],
            [
              "Wallet proof",
              "Signed message from the address"
            ],
            [
              "Allowlist",
              "The address is added to the contract"
            ],
            [
              "Transfer check",
              "Contract checks both wallets"
            ],
            [
              "Removal",
              "Eligibility ends or a risk appears"
            ],
            [
              "Recovery",
              "Agent or issuer action under the terms"
            ]
          ]
        }
      },
      {
        "h": "Adding and removing wallets",
        "p": [
          "The token contract checks the sender and the recipient against the allowlist on every transfer. The issuer or the transfer agent can remove an address if the investor sells all the tokens, becomes ineligible, is sanctioned or asks to close the account. The record of the verified owner is held off-chain by the agent."
        ]
      },
      {
        "h": "Common problems",
        "p": [
          "Common problems include the investor losing the wallet key, sending to an unlisted wallet, or a hardware wallet that cannot sign the verification message. A recovery procedure through the transfer agent can sometimes move the token or reissue it to a new wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does wallet whitelisting work for a tokenized asset?",
        "a": "Wallet whitelisting means adding a wallet address to an allowlist after the owner has passed KYC and eligibility checks. The token contract only allows transfers to an address on the list, and the issuer or transfer agent can add or remove it. A whitelist lets the issuer enforce investor limits, sanctions and lockups. The process includes proving control of the wallet, usually by signing a message."
      },
      {
        "q": "Why can't I send my tokens to a friend's wallet?",
        "a": "The friend is not a verified investor. The transfer would fail or violate the offering terms."
      },
      {
        "q": "What if I lose my wallet?",
        "a": "Contact the issuer or transfer agent. Some tokens allow a recovery or a forced transfer to a new whitelisted address."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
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
    "slug": "crypto-rwa-tokenization-vs-securitization",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Legal",
    "question": "How is tokenization different from traditional securitization?",
    "shortQ": "Securitization is the financial process of pooling assets and issuing securities backed by their cash flows. Tokenization is a technology layer that represents an asset or a security on a blockchain. A tokenized security can be a securitization, a fund share or a bond, or it can be a tokenization of an already existing share. Tokenization does not change the legal rights or the credit risk; it changes the record and transfer method.",
    "title": "Tokenization vs Securitization: The Difference | AutoCat",
    "desc": "Securitization is the financial process of pooling assets and issuing securities backed by their cash flows.",
    "keywords": "crypto rwa tokenization vs securitization, rwa legal, tokenization different traditional",
    "lede": "Securitization is about creating a claim on a pool of assets. Tokenization is about how that claim is recorded and transferred.",
    "short": [
      {
        "b": "Securitization: a new claim.",
        "t": "Pools assets and issues securities backed by them. Securitization is about creating a claim on a pool of assets."
      },
      {
        "b": "Tokenization: a new wrapper.",
        "t": "Represents an existing asset or security on-chain."
      },
      {
        "b": "Rights are legal, not technical.",
        "t": "The contract does not replace the documents."
      }
    ],
    "blocks": [
      {
        "h": "What securitization does",
        "p": [
          "In a securitization, an originator sells assets to an SPV, which issues securities to investors. The securities' cash flows come from the pooled assets. The structure can have tranches, credit enhancement and a trustee. The legal rights come from the securitization documents."
        ],
        "table": {
          "head": [
            "Question",
            "Securitization",
            "Tokenization"
          ],
          "rows": [
            [
              "New asset or wrapper?",
              "Creates a new claim on a pool",
              "Wraps an existing claim or asset"
            ],
            [
              "Record",
              "Trustee and register",
              "Token and transfer agent"
            ],
            [
              "Transfer",
              "Traditional settlement",
              "On-chain, subject to rules"
            ],
            [
              "Credit risk",
              "Underlying pool",
              "Same underlying risk"
            ],
            [
              "Legal documents",
              "Pooling and servicing agreement",
              "Offering and token terms"
            ]
          ]
        }
      },
      {
        "h": "What tokenization adds",
        "p": [
          "Tokenization puts a digital token in place of a paper certificate or a register entry. The token can represent a securitization tranche, a fund share or a direct asset. The blockchain makes the token easier to transfer and track, and can automate compliance through allowlists."
        ]
      },
      {
        "h": "Why the difference matters",
        "p": [
          "Tokenization does not turn a risky asset into a safe one, and it does not create a legal claim without a proper structure. Investors should look at the underlying pool, the tranching and the issuer's credit as they would in a traditional securitization."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is tokenization different from traditional securitization?",
        "a": "Securitization is the financial process of pooling assets and issuing securities backed by their cash flows. Tokenization is a technology layer that represents an asset or a security on a blockchain. A tokenized security can be a securitization, a fund share or a bond, or it can be a tokenization of an already existing share. Tokenization does not change the legal rights or the credit risk; it changes the record and transfer method."
      },
      {
        "q": "Does tokenization reduce the credit risk?",
        "a": "No. The risk is in the underlying assets. A tokenized subprime loan is still a subprime loan."
      },
      {
        "q": "Can I tokenize an existing security?",
        "a": "Yes, but the token must be matched to the legal holder record and may need the issuer's consent and a transfer agent."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-seed-phrase-restores-different-address.html",
        "t": "Why does my seed phrase restore a different address in another wallet?",
        "d": "The same phrase on another derivation path produces another valid address"
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-raydium-clmm-position-value-different-deposit.html",
        "t": "Why is my Raydium CLMM position worth less than what I deposited?",
        "d": "A CLMM position's value falls below your deposit when the price moves — impermanent loss is real in dollars, the position holds more of…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-token-loan-ltv",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Credit",
    "question": "How are tokenized RWA loans valued and loan-to-value set?",
    "shortQ": "A loan secured by a tokenized real-world asset uses a valuation of the underlying asset and a loan-to-value (LTV) ratio set by the lender. The LTV is the loan amount divided by the collateral value, and a maintenance threshold triggers a margin call or liquidation. For a fund or a bond, the value is the net asset value; for real estate or private credit, it is an appraisal or a discounted value. A conservative LTV and an independent valuation protect the lender.",
    "title": "Tokenized RWA Loans: LTV and Valuation | AutoCat",
    "desc": "A loan secured by a tokenized real-world asset uses a valuation of the underlying asset and a loan-to-value (LTV) ratio set by the lender.",
    "keywords": "crypto rwa rwa token loan ltv, rwa credit, tokenized loans valued",
    "lede": "The LTV decides how much a lender will advance against a tokenized asset. It reflects the asset's price, liquidity and risk.",
    "short": [
      {
        "b": "Collateral value.",
        "t": "NAV, appraisal or market price. The LTV decides how much a lender will advance against a tokenized asset."
      },
      {
        "b": "LTV ratio.",
        "t": "Loan amount as a share of the collateral."
      },
      {
        "b": "Margin call.",
        "t": "Add collateral or repay if the value falls."
      }
    ],
    "blocks": [
      {
        "h": "How the loan is sized",
        "p": [
          "The lender takes the value of the tokenized collateral and applies an LTV, for example 80 percent for a Treasury fund or 50 percent for a private credit pool. The borrower can draw up to the loan amount and must keep the LTV below the maintenance threshold."
        ],
        "table": {
          "head": [
            "Collateral type",
            "Typical LTV"
          ],
          "rows": [
            [
              "Tokenized Treasury fund",
              "High, around 80-90% of NAV"
            ],
            [
              "Tokenized gold",
              "Around 70-80% of the metal value"
            ],
            [
              "Private credit fund",
              "Lower, reflecting illiquidity"
            ],
            [
              "Real estate token",
              "Lower, appraisal and time to sell"
            ],
            [
              "Volatile token",
              "Much lower and dynamic"
            ]
          ]
        }
      },
      {
        "h": "Which valuation is used",
        "p": [
          "For a liquid fund, the value is the net asset value and a market price can be checked. For private credit or real estate, the value is an appraisal, which is less frequent and more subjective. A lender may use a discount to the net asset value to account for liquidity and price risk."
        ]
      },
      {
        "h": "When a loan is liquidated",
        "p": [
          "If the value falls, the borrower receives a margin call and must add collateral or repay part of the loan. If not, the lender or the protocol can liquidate the collateral. A thin market or a frozen token can make a liquidation difficult, so the lender should size the loan conservatively."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are tokenized RWA loans valued and loan-to-value set?",
        "a": "A loan secured by a tokenized real-world asset uses a valuation of the underlying asset and a loan-to-value (LTV) ratio set by the lender. The LTV is the loan amount divided by the collateral value, and a maintenance threshold triggers a margin call or liquidation. For a fund or a bond, the value is the net asset value; for real estate or private credit, it is an appraisal or a discounted value. A conservative LTV and an independent valuation protect the lender."
      },
      {
        "q": "What happens if the collateral value drops below the maintenance level?",
        "a": "The borrower gets a margin call and must add collateral or repay. Otherwise the lender can liquidate the collateral."
      },
      {
        "q": "Why is the LTV lower for private credit?",
        "a": "Private credit is less liquid and its valuation is less frequent, so the lender applies a bigger haircut."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      },
      {
        "h": "/qa/shell-set-e-does-not-exit.html",
        "t": "Why does set -e not stop my script when a command fails?",
        "d": "Why set -e does not stop the script"
      },
      {
        "h": "/qa/bash-empty-array-set-u-quoting.html",
        "t": "Why does an empty array under set -u print one blank line and still fail on ${arr[0]}?",
        "d": "An empty array is not an error, but one element of it is"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-tbill-tax-reporting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Tax",
    "question": "How is income from a tokenized Treasury taxed?",
    "shortQ": "Tax on a tokenized Treasury fund depends on the fund's structure and the investor's residence. In the US, a fund that invests in Treasury bills may distribute interest that is taxed as ordinary income, and state tax treatment can differ. A token that tracks the fund may be treated as a security or as an interest in the fund. Non-US investors face withholding and reporting rules. The issuer's tax documents and a tax adviser are the place to start.",
    "title": "Tax on Tokenized Treasury Fund Income | AutoCat",
    "desc": "Tax on a tokenized Treasury fund depends on the fund's structure and the investor's residence.",
    "keywords": "crypto rwa tokenized tbill tax reporting, rwa tax, income tokenized treasury",
    "lede": "The tax follows the legal wrapper, not the token. A fund distribution is usually interest income, not a capital gain.",
    "short": [
      {
        "b": "Tax follows the wrapper.",
        "t": "Fund, trust or token structure decides. The tax follows the legal wrapper, not the token."
      },
      {
        "b": "Interest is income.",
        "t": "Coupon or fund distribution is often ordinary income."
      },
      {
        "b": "Holdings records.",
        "t": "Keep statements for cost basis and reporting."
      }
    ],
    "blocks": [
      {
        "h": "What tax authorities look at",
        "p": [
          "The tax treatment depends on whether the token is an interest in a fund, a debt claim or a security. A fund's distribution of Treasury interest is usually taxed as ordinary income in the US and may be exempt from state tax. A price gain on a sale is a capital gain. A token that accrues value rather than paying a distribution may be taxed differently."
        ],
        "table": {
          "head": [
            "Event",
            "Likely US tax"
          ],
          "rows": [
            [
              "Fund interest distribution",
              "Ordinary income"
            ],
            [
              "Increase in token price",
              "Capital gain on sale"
            ],
            [
              "Token sale at a profit",
              "Capital gain"
            ],
            [
              "Treasury interest",
              "Ordinary income, state treatment may differ"
            ],
            [
              "US person receiving a distribution",
              "1099 form"
            ],
            [
              "Non-US investor",
              "US withholding and home-country tax"
            ]
          ]
        }
      },
      {
        "h": "US vs non-US investors",
        "p": [
          "A US investor receives a 1099 form from the fund or the platform. A non-US investor may face US withholding on US-source interest or dividends, subject to a treaty, and reporting in their home country. A tokenized fund held on-chain does not remove the US tax nexus if the underlying is US Treasury debt."
        ]
      },
      {
        "h": "What the issuer should provide",
        "p": [
          "The issuer should provide the fund documents, the tax classification and annual statements. Keep the monthly NAV, the distributions and the acquisition cost. Ask an accountant in your country before filing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is income from a tokenized Treasury taxed?",
        "a": "Tax on a tokenized Treasury fund depends on the fund's structure and the investor's residence. In the US, a fund that invests in Treasury bills may distribute interest that is taxed as ordinary income, and state tax treatment can differ. A token that tracks the fund may be treated as a security or as an interest in the fund. Non-US investors face withholding and reporting rules. The issuer's tax documents and a tax adviser are the place to start."
      },
      {
        "q": "Is Treasury interest exempt from state tax in the US?",
        "a": "US Treasury interest is generally exempt from state income tax, but the fund's distribution may include other income. Check the fund's tax reporting."
      },
      {
        "q": "Do I report every NAV change?",
        "a": "Not usually. Accrued interest or a fund distribution is reported when paid or made, and a sale is reported when the token is sold. Follow the fund's tax documents."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-tax-how-taxed.html",
        "t": "How are crypto airdrops taxed?",
        "d": "It depends on your country, but the common pattern is two steps: the airdrop tokens are treated as ordinary income at their fair market…"
      },
      {
        "h": "/qa/crypto-tax-us-mining-income-self-employment.html",
        "t": "How is mining income taxed in the US, including self-employment tax?",
        "d": "Mining cryptocurrency is generally treated as producing income at the fair market value of the coins when received, and that value becomes…"
      },
      {
        "h": "/qa/crypto-portfolio-lp-rewards-tax.html",
        "t": "How are LP trading fees taxed?",
        "d": "Trading fees earned by liquidity providers are generally ordinary income when earned, accrued or claimed, valued at fair market value at…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-bond-default-rights",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Bonds",
    "question": "What recourse do holders have if a tokenized bond defaults?",
    "shortQ": "If a tokenized bond defaults, the holders' rights come from the bond contract and the issuer's jurisdiction, not from the token. The trustee or noteholders' representative can declare an event of default, accelerate the debt and enforce any security or guarantee. The token holder's identity is recorded in the register or the transfer agent's records. Recovery depends on the issuer's assets and the bond's seniority.",
    "title": "Tokenized Bond Default: Holder Recourse | AutoCat",
    "desc": "If a tokenized bond defaults, the holders' rights come from the bond contract and the issuer's jurisdiction, not from the token.",
    "keywords": "crypto rwa tokenized bond default rights, rwa bonds, recourse holders have",
    "lede": "A default is a legal process. The token is the proof of the claim, not the remedy, and the bond documents decide who can enforce it.",
    "short": [
      {
        "b": "The bond documents rule.",
        "t": "Events of default, acceleration and security. A default is a legal process."
      },
      {
        "b": "The trustee enforces.",
        "t": "Noteholders act through the trustee or a vote."
      },
      {
        "b": "Recovery depends on assets.",
        "t": "Senior secured holders may recover more."
      }
    ],
    "blocks": [
      {
        "h": "What the bond documents set",
        "p": [
          "A tokenized bond is a debt contract. The documents define the issuer's payment obligations, the events of default, the acceleration right, the security or guarantee and the role of the trustee or paying agent. A missed coupon or a covenant breach can trigger a default."
        ],
        "table": {
          "head": [
            "Bond term",
            "What it does"
          ],
          "rows": [
            [
              "Coupon and maturity",
              "The payment obligations"
            ],
            [
              "Event of default",
              "When the issuer has breached"
            ],
            [
              "Acceleration",
              "Makes the debt due immediately"
            ],
            [
              "Security or guarantee",
              "The collateral or guarantor"
            ],
            [
              "Trustee",
              "Enforces the holders' rights"
            ],
            [
              "Noteholder vote",
              "Majority decision on enforcement"
            ]
          ]
        }
      },
      {
        "h": "How holders act together",
        "p": [
          "Individual holders usually cannot enforce alone. The trustee or a noteholders' meeting acts for the group, often by a specified majority vote. In some structures, a holder of a minority percentage can request the trustee to act. The token register and the transfer agent identify who is entitled."
        ]
      },
      {
        "h": "What a token holder should do",
        "p": [
          "A holder should keep the purchase records, the token balance and the bond documents. If a default occurs, follow the trustee's notices and join the holder vote. A claim in an insolvency may need to be filed in the issuer's jurisdiction, often with legal representation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What recourse do holders have if a tokenized bond defaults?",
        "a": "If a tokenized bond defaults, the holders' rights come from the bond contract and the issuer's jurisdiction, not from the token. The trustee or noteholders' representative can declare an event of default, accelerate the debt and enforce any security or guarantee. The token holder's identity is recorded in the register or the transfer agent's records. Recovery depends on the issuer's assets and the bond's seniority."
      },
      {
        "q": "Can I sue the issuer alone?",
        "a": "The bond documents may require holders to act through the trustee or a majority vote. Check the enforcement clause."
      },
      {
        "q": "What is the recovery in a default?",
        "a": "It depends on the issuer's remaining assets, the seniority and the security. It can be a fraction of the face value or zero."
      }
    ],
    "links": [
      {
        "h": "/qa/python-mutable-default-argument.html",
        "t": "Why does a Python default argument keep its value between calls?",
        "d": "A default is evaluated once, at def time"
      },
      {
        "h": "/qa/javascript-sort-default-string-order.html",
        "t": "Why does [10, 9, 100].sort() return [1, 10, 100, 9]?",
        "d": "Why sort() orders numbers as strings"
      },
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "What does a “Danger” top-holders percentage mean on RugCheck?",
        "d": "RugCheck compares the share held by the largest non-pool accounts with its concentration thresholds; “danger” means a few wallets can sell…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-issuer-credit-risk",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Risk",
    "question": "How do I assess the credit risk of a tokenized RWA issuer?",
    "shortQ": "Assess the issuer's credit like a bond issuer: its financial statements, its revenue, its debt and its track record. For a tokenized asset, also check the underlying asset's quality, the reserve report, the custodian and the legal structure. A high yield compared with a Treasury bill is the market's price for credit and liquidity risk. Read the offering documents and look for an auditor, a rating or a trustee.",
    "title": "Assessing Tokenized RWA Issuer Credit Risk | AutoCat",
    "desc": "Assess the issuer's credit like a bond issuer: its financial statements, its revenue, its debt and its track record.",
    "keywords": "crypto rwa rwa issuer credit risk, rwa risk, assess credit risk",
    "lede": "The token wrapper does not change the credit. Look at who owes the money, what backs it and who is watching the books.",
    "short": [
      {
        "b": "Issuer financials.",
        "t": "Revenue, debt and cash flow. The token wrapper does not change the credit."
      },
      {
        "b": "Underlying quality.",
        "t": "The loans, bonds or property behind the token."
      },
      {
        "b": "Third parties.",
        "t": "Auditor, trustee and custodian."
      }
    ],
    "blocks": [
      {
        "h": "The issuer questions",
        "p": [
          "Start with the legal issuer and its financial statements. Is it a company with real revenue, a fund with audited NAV, or a new SPV with no history? A token issued by a start-up with no balance sheet is a different risk from a fund managed by an established firm."
        ],
        "table": {
          "head": [
            "Question",
            "Where to find it"
          ],
          "rows": [
            [
              "Who is the issuer?",
              "Offering memorandum and company registry"
            ],
            [
              "What are the assets?",
              "Reserve or fund report"
            ],
            [
              "Who audits?",
              "Auditor's report"
            ],
            [
              "Who holds the assets?",
              "Custodian or trustee agreement"
            ],
            [
              "What is the yield?",
              "Fund facts and the risk explanation"
            ],
            [
              "What are the fees?",
              "Fee table and documents"
            ]
          ]
        }
      },
      {
        "h": "The asset questions",
        "p": [
          "Look at the underlying assets: Treasury bills, loans, real estate or commodities. The yield, the duration, the collateral and the default history tell you the risk. A private credit pool with one borrower is concentrated; a government fund is diversified."
        ]
      },
      {
        "h": "The red flags",
        "p": [
          "Check who audits the fund, who holds the custodian account and who is the trustee. Red flags include no audit, a related-party custodian, a yield far above the reference rate without an explanation and a marketing page that avoids the legal documents."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I assess the credit risk of a tokenized RWA issuer?",
        "a": "Assess the issuer's credit like a bond issuer: its financial statements, its revenue, its debt and its track record. For a tokenized asset, also check the underlying asset's quality, the reserve report, the custodian and the legal structure. A high yield compared with a Treasury bill is the market's price for credit and liquidity risk. Read the offering documents and look for an auditor, a rating or a trustee."
      },
      {
        "q": "Is a tokenized RWA as safe as a government bond?",
        "a": "Only if the underlying is government debt held properly. Many RWA tokens are private credit or real estate and carry credit risk."
      },
      {
        "q": "Why does the yield matter for credit risk?",
        "a": "A high yield usually reflects higher credit, liquidity or duration risk. Compare it with a Treasury bill and ask what extra risk justifies it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-freeze-authority-honeypot-risk.html",
        "t": "What happens when a Solana token keeps its freeze authority enabled?",
        "d": "A live freeze authority, and what it can do"
      },
      {
        "h": "/qa/solana-token-2022-permanent-delegate-risk.html",
        "t": "What is a Token-2022 permanent delegate, and why is it a risk?",
        "d": "The permanent delegate extension gives one address the power to transfer or burn any holder's tokens forever, and the extension cannot be…"
      },
      {
        "h": "/qa/crypto-bitget-withdrawal-risk-control.html",
        "t": "Why is my Bitget withdrawal frozen under risk control, and how do I release it?",
        "d": "Bitget's risk-control hold pauses a withdrawal when its system flags a new device, an unusual amount, a mismatched name or a Travel Rule…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-custodian-bankruptcy",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Legal",
    "question": "What happens to tokenized assets if the custodian fails?",
    "shortQ": "If the custodian of a tokenized asset fails, the holders' position depends on whether the asset is held in a segregated account for the fund or SPV, whether the custodian is regulated and how the local insolvency law treats client assets. In a proper custodial arrangement the securities or gold are held in nominee or trust accounts and should be excluded from the custodian's estate. Commingled assets may be at risk.",
    "title": "Crypto Custodian Failure and Tokenized Assets | AutoCat",
    "desc": "If the custodian of a tokenized asset fails, the holders' position depends on whether the asset is held in a segregated account for the fund or SPV, whether the custodian is regulated and how the…",
    "keywords": "crypto rwa rwa custodian bankruptcy, rwa legal, happens tokenized assets",
    "lede": "The custodian holds the real asset. If it fails, the question is whether the asset was in your fund's name or the custodian's own stock.",
    "short": [
      {
        "b": "Segregation matters.",
        "t": "Assets held in the fund's or client's name are safer. The custodian holds the real asset."
      },
      {
        "b": "Regulated custodian.",
        "t": "A bank or licensed custodian has its own rules."
      },
      {
        "b": "Local insolvency law.",
        "t": "Determines whether the asset is in the estate."
      }
    ],
    "blocks": [
      {
        "h": "How custody is structured",
        "p": [
          "A fund or SPV holds its securities, gold or cash with a custodian bank or a licensed vault. In a segregated custody arrangement, the account is designated for the fund and the custodian holds the assets as a fiduciary or in a nominee name. The assets are not on the custodian's balance sheet."
        ],
        "table": {
          "head": [
            "Custody term",
            "Why it matters"
          ],
          "rows": [
            [
              "Segregated account",
              "Assets are protected from the custodian's creditors"
            ],
            [
              "Nominee or trust",
              "Held for the fund, not the custodian"
            ],
            [
              "Rehypothecation",
              "Allows the custodian to lend or use the assets"
            ],
            [
              "Sub-custody",
              "The asset may be held by a third party"
            ],
            [
              "Regulation",
              "Capital and supervision of the custodian"
            ],
            [
              "Governing law",
              "Insolvency treatment of the account"
            ]
          ]
        }
      },
      {
        "h": "What protects the asset",
        "p": [
          "Regulated custodians have capital and record-keeping rules and are inspected. If the custodian fails, the regulator or an administrator should return client assets. A commingled account, a rehypothecation clause or a lending of the assets can erase that protection."
        ]
      },
      {
        "h": "What to check in the agreement",
        "p": [
          "Read the custody agreement for segregation, sub-custody, rehypothecation and the governing law. Check the custodian's regulation and its own financial strength. For a tokenized fund, the custodian is a separate credit exposure from the issuer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to tokenized assets if the custodian fails?",
        "a": "If the custodian of a tokenized asset fails, the holders' position depends on whether the asset is held in a segregated account for the fund or SPV, whether the custodian is regulated and how the local insolvency law treats client assets. In a proper custodial arrangement the securities or gold are held in nominee or trust accounts and should be excluded from the custodian's estate. Commingled assets may be at risk."
      },
      {
        "q": "Is my tokenized asset insured against a custodian failure?",
        "a": "Insurance may cover theft or damage, not insolvency. The main protection is segregation and the custodian's regulation."
      },
      {
        "q": "What if the custodian lends out the assets?",
        "a": "Rehypothecation can make the assets part of the custodian's estate or exposed to a borrower's default. Read the custody terms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-suspended-wallet-maintenance.html",
        "t": "The exchange says deposits are suspended for wallet maintenance — what happens to my deposit?",
        "d": "When an exchange puts a network into wallet maintenance it pauses deposits and withdrawals on that chain while it upgrades nodes or…"
      },
      {
        "h": "/qa/crypto-exchops-btcpay-server-lightning-node.html",
        "t": "How does BTCPay Server accept Bitcoin and Lightning without a custodian?",
        "d": "BTCPay Server is open-source and self-hosted. You run it on your own server or VPS, connect your own Bitcoin full node and optionally a…"
      },
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "What happens in Korea if my crypto acquisition cost cannot be proven?",
        "d": "If the acquisition cost of a virtual asset cannot be verified, Korea treats 50 percent of the transfer price as the acquisition cost. That…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-rwa-token-redemption-queue",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "RWA · Redemption",
    "question": "Why does a tokenized asset have a redemption queue?",
    "shortQ": "A redemption queue appears when holders ask to redeem more than the issuer can settle at once, because the underlying asset needs time to sell or settle or the fund keeps a cash buffer. The issuer processes redemptions in order and may charge a fee or a gate. A long queue can make the token trade at a discount to NAV. Read the redemption terms and the current queue size before investing.",
    "title": "Tokenized Asset Redemption Queues Explained | AutoCat",
    "desc": "A redemption queue appears when holders ask to redeem more than the issuer can settle at once, because the underlying asset needs time to sell or settle or the fund keeps a cash buffer.",
    "keywords": "crypto rwa rwa token redemption queue, rwa redemption, tokenized asset have",
    "lede": "A queue is the issuer's way to match redemptions to the time it takes to sell the real asset. A long queue is a liquidity warning.",
    "short": [
      {
        "b": "Asset settlement time.",
        "t": "The underlying may take days to sell. A queue is the issuer's way to match redemptions to the time it takes to sell the real asset."
      },
      {
        "b": "Cash buffer.",
        "t": "The issuer keeps a reserve for daily redemptions."
      },
      {
        "b": "Queue or gate.",
        "t": "Large or sudden redemptions may wait."
      }
    ],
    "blocks": [
      {
        "h": "Why a queue forms",
        "p": [
          "A tokenized Treasury fund settles quickly because the bills are liquid, but a real estate or private credit fund may need days or weeks to sell an asset. The issuer keeps a cash buffer for normal redemptions and queues larger requests. A sudden run can exhaust the buffer and create a waiting list."
        ],
        "table": {
          "head": [
            "Redemption term",
            "Effect"
          ],
          "rows": [
            [
              "Daily redemption",
              "Short queue for small amounts"
            ],
            [
              "Notice period",
              "Holder waits before the redemption date"
            ],
            [
              "Gate",
              "A cap on redemptions in a period"
            ],
            [
              "Suspension",
              "Redemptions paused; high liquidity risk"
            ],
            [
              "Exit fee",
              "Cost of early redemption"
            ],
            [
              "Cash buffer",
              "Covers normal redemptions"
            ]
          ]
        }
      },
      {
        "h": "What it means for the token price",
        "p": [
          "While a redemption is queued, the holder still owns the token. A secondary seller may accept a discount to exit sooner. The token price can trade below NAV if the queue is long or the issuer has limited the redemption window."
        ]
      },
      {
        "h": "How to read the redemption terms",
        "p": [
          "Read the fund's terms for the redemption frequency, the cut-off, the gate threshold and the fee. A fund that can suspend redemptions has a higher liquidity risk. Ask the issuer for the current queue and the cash buffer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a tokenized asset have a redemption queue?",
        "a": "A redemption queue appears when holders ask to redeem more than the issuer can settle at once, because the underlying asset needs time to sell or settle or the fund keeps a cash buffer. The issuer processes redemptions in order and may charge a fee or a gate. A long queue can make the token trade at a discount to NAV. Read the redemption terms and the current queue size before investing."
      },
      {
        "q": "Can the issuer refuse my redemption?",
        "a": "The terms may allow a gate or a suspension in stressed conditions. Read the documents to see the limits."
      },
      {
        "q": "Why is the token trading below NAV while a redemption is queued?",
        "a": "Sellers want cash now and accept a discount. The gap reflects the waiting time and the uncertainty."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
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
    "slug": "crypto-nft-what-is-erc721-difference-erc1155",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Standards",
    "question": "What is the difference between ERC-721 and ERC-1155?",
    "shortQ": "ERC-721 is a standard for unique tokens where each token ID has one owner, the usual model for one-of-one NFTs and most collections. ERC-1155 is a multi-token standard that can hold both fungible and non-fungible items in one contract and supports batch transfers, which makes it useful for game items and editions. ERC-721 is simpler for a single unique asset; ERC-1155 saves gas when many token types are managed together.",
    "title": "ERC-721 vs ERC-1155 NFT Standards Explained | AutoCat",
    "desc": "ERC-721 is a standard for unique tokens where each token ID has one owner, the usual model for one-of-one NFTs and most collections.",
    "keywords": "crypto nft what is erc721 difference erc1155, nft standards, difference 1155",
    "lede": "ERC-721 is a unique token per ID. ERC-1155 is a multi-token contract that can mix editions, game items and unique assets.",
    "short": [
      {
        "b": "ERC-721: one owner per ID.",
        "t": "Each token is unique and individually tracked. ERC-721 is a unique token per ID."
      },
      {
        "b": "ERC-1155: multi-token.",
        "t": "Several token types in one contract and batch transfers."
      },
      {
        "b": "Gas and use case.",
        "t": "1155 is cheaper for many game items."
      }
    ],
    "blocks": [
      {
        "h": "How ERC-721 works",
        "p": [
          "ERC-721 defines a non-fungible token with an ownerOf function and a unique token ID. Each token can have its own metadata. Transfers are one token at a time, and a collection is usually one contract with many IDs. Most profile-picture collections use ERC-721 or its efficient batch-mint variant ERC-721A."
        ],
        "table": {
          "head": [
            "Feature",
            "ERC-721",
            "ERC-1155"
          ],
          "rows": [
            [
              "Unique tokens",
              "Yes",
              "Can mix with editions"
            ],
            [
              "Fungible tokens",
              "No",
              "Yes, same ID balances"
            ],
            [
              "Batch transfer",
              "Limited (ERC-721A mint)",
              "Yes"
            ],
            [
              "Metadata",
              "Per token ID",
              "Per token ID"
            ],
            [
              "Typical use",
              "PFP collection, one-of-one art",
              "Game items, editions"
            ]
          ]
        }
      },
      {
        "h": "How ERC-1155 works",
        "p": [
          "ERC-1155 has a balanceOf per token ID and owner, so an address can hold many of the same ID or many different IDs in one contract. It supports batch transfers and batch minting. A game can put swords, gold and unique characters in one contract and move them in one transaction."
        ]
      },
      {
        "h": "Which to choose",
        "p": [
          "Choose ERC-721 for a single unique artwork or a standard collection. Choose ERC-1155 for editions, game items or a contract that needs several kinds of assets. The wallet and marketplace support matters too: most support both, but some tools handle one better."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between ERC-721 and ERC-1155?",
        "a": "ERC-721 is a standard for unique tokens where each token ID has one owner, the usual model for one-of-one NFTs and most collections. ERC-1155 is a multi-token standard that can hold both fungible and non-fungible items in one contract and supports batch transfers, which makes it useful for game items and editions. ERC-721 is simpler for a single unique asset; ERC-1155 saves gas when many token types are managed together."
      },
      {
        "q": "Can an ERC-1155 hold a one-of-one NFT?",
        "a": "Yes, a token ID with a supply of one. The contract can hold both unique and editioned items."
      },
      {
        "q": "Which standard is cheaper to mint a large collection?",
        "a": "ERC-721A and ERC-1155 batch minting reduce gas per item. The exact cost depends on the chain and the batch size."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-what-is-metaplex-core",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Solana",
    "question": "What is Metaplex Core on Solana?",
    "shortQ": "Metaplex Core is a Solana NFT standard that stores a single account per asset instead of separate mint and metadata accounts, which makes minting cheaper and simpler. It uses plugins for features such as royalties, freezes, burn authority and attributes. Core is the newer standard alongside Token Metadata, the older Metaplex program. Wallets and marketplaces that support Core show the asset like any other Solana NFT.",
    "title": "Metaplex Core: Solana NFT Standard Explained | AutoCat",
    "desc": "Metaplex Core is a Solana NFT standard that stores a single account per asset instead of separate mint and metadata accounts, which makes minting cheaper and simpler.",
    "keywords": "crypto nft what is metaplex core, nft solana, metaplex core solana",
    "lede": "Metaplex Core is a Solana NFT standard built around one account per asset and plugins for features. It is cheaper and cleaner than the older Token Metadata model.",
    "short": [
      {
        "b": "One account per asset.",
        "t": "Mint, owner and metadata in one account. Metaplex Core is a Solana NFT standard built around one account per asset and plugins for features."
      },
      {
        "b": "Plugins.",
        "t": "Royalties, freeze, burn and attributes."
      },
      {
        "b": "Alongside Token Metadata.",
        "t": "Older collections still use the original program."
      }
    ],
    "blocks": [
      {
        "h": "How Core differs from Token Metadata",
        "p": [
          "The older Metaplex Token Metadata standard uses a mint account, a token account and a metadata account for each NFT. Metaplex Core uses a single asset account with the owner and the collection, which reduces rent and the number of transactions. The mint is a Core asset address rather than a standard SPL mint."
        ],
        "table": {
          "head": [
            "Feature",
            "Metaplex Core",
            "Token Metadata"
          ],
          "rows": [
            [
              "Account model",
              "One asset account",
              "Mint, token and metadata accounts"
            ],
            [
              "Mint cost",
              "Lower rent and fewer accounts",
              "Higher"
            ],
            [
              "Extensions",
              "Plugins",
              "Metadata fields and edition"
            ],
            [
              "Collections",
              "Core collection asset",
              "Collection NFT"
            ],
            [
              "Ecosystem",
              "Newer, growing support",
              "The original standard"
            ]
          ]
        }
      },
      {
        "h": "The plugin model",
        "p": [
          "Core's plugins attach behaviour to an asset or a collection: royalties, a freeze delegate, a burn delegate, an update authority, attributes and a permanent delegate. A plugin can be added or removed according to the authority rules. A collection is a Core collection asset that groups the assets."
        ]
      },
      {
        "h": "What creators should know",
        "p": [
          "Creators should check that the marketplace and the wallet support Core. Most Solana marketplaces do, but some indexing tools and older apps may still rely on Token Metadata. The lower cost makes Core attractive for large collections and games."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Metaplex Core on Solana?",
        "a": "Metaplex Core is a Solana NFT standard that stores a single account per asset instead of separate mint and metadata accounts, which makes minting cheaper and simpler. It uses plugins for features such as royalties, freezes, burn authority and attributes. Core is the newer standard alongside Token Metadata, the older Metaplex program. Wallets and marketplaces that support Core show the asset like any other Solana NFT."
      },
      {
        "q": "Is Metaplex Core the same as Token Metadata?",
        "a": "No. They are separate Metaplex programs. Core is the newer, single-account model; Token Metadata is the original standard used by most older Solana NFTs."
      },
      {
        "q": "Can I migrate an old Token Metadata NFT to Core?",
        "a": "There are migration tools for some collections, but not every asset can be moved easily. Check the Metaplex guidance and the marketplace support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      }
    ]
  },
  {
    "slug": "crypto-nft-metadata-storage-arweave-ipfs",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Metadata",
    "question": "Where should NFT metadata and images be stored?",
    "shortQ": "An NFT's token contract usually stores a URI that points to a JSON metadata file, and the JSON points to the image. If that file is hosted on a private server and the server goes down, the NFT may display blank. IPFS stores the file by content hash and needs a pinning service or a node to keep it available. Arweave pays for permanent storage. Fully on-chain metadata stores the data in the contract, but it is expensive.",
    "title": "NFT Metadata Storage: IPFS, Arweave and On-Chain | AutoCat",
    "desc": "An NFT's token contract usually stores a URI that points to a JSON metadata file, and the JSON points to the image.",
    "keywords": "crypto nft metadata storage arweave ipfs, nft metadata, metadata images stored",
    "lede": "The blockchain holds the token record; the picture and metadata live somewhere else. If that somewhere disappears, the NFT shows an empty card.",
    "short": [
      {
        "b": "URI points to metadata.",
        "t": "The contract stores a link to a JSON file. The blockchain holds the token record; the picture and metadata live somewhere else."
      },
      {
        "b": "IPFS needs pinning.",
        "t": "A hash is not the same as guaranteed availability."
      },
      {
        "b": "Arweave pays ahead.",
        "t": "Permanent storage for a one-time fee."
      }
    ],
    "blocks": [
      {
        "h": "How the metadata chain works",
        "p": [
          "An ERC-721 token has a tokenURI function or a baseURI plus a token ID that points to a JSON metadata file. The JSON contains the name, description, attributes and image URL. On Solana, the mint's metadata account points to an off-chain JSON URI. If the URI is a normal website and the site closes, the file is gone."
        ],
        "table": {
          "head": [
            "Storage",
            "Permanence",
            "Cost"
          ],
          "rows": [
            [
              "Project website",
              "Low; disappears with the site",
              "Cheap"
            ],
            [
              "IPFS + pinning",
              "Medium; depends on a pinner",
              "Small recurring fee"
            ],
            [
              "Arweave",
              "High; permanent by design",
              "One-time fee"
            ],
            [
              "On-chain",
              "Highest; data in the contract or program",
              "Expensive per byte"
            ],
            [
              "Centralised CDN",
              "Low; controlled by the project",
              "Low"
            ]
          ]
        }
      },
      {
        "h": "The storage options compared",
        "p": [
          "IPFS addresses content by a hash. Anyone can fetch the file if a node has it, but the file stays online only while someone pins it. A pinning service like Pinata or a self-hosted node keeps it available. Arweave is designed for permanent storage with an upfront fee. Some projects store the metadata fully on-chain or in an inscription."
        ]
      },
      {
        "h": "What to check on a collection",
        "p": [
          "Check whether the metadata is immutable or can be changed by the update authority. A mutable URI can be pointed to a different image after the sale. Look for the storage type, the pinning, and whether the collection has a content hash or audit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where should NFT metadata and images be stored?",
        "a": "An NFT's token contract usually stores a URI that points to a JSON metadata file, and the JSON points to the image. If that file is hosted on a private server and the server goes down, the NFT may display blank. IPFS stores the file by content hash and needs a pinning service or a node to keep it available. Arweave pays for permanent storage. Fully on-chain metadata stores the data in the contract, but it is expensive."
      },
      {
        "q": "Does a blockchain NFT actually contain the image?",
        "a": "Usually not. The contract contains a link or a hash, and the image sits on a server or a storage network."
      },
      {
        "q": "What does 'immutable metadata' mean?",
        "a": "The token's metadata URI or content cannot be changed by the creator after mint. A mutable one can be redirected."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-seed-phrase-storage-offline.html",
        "t": "How should I store my crypto seed phrase offline safely?",
        "d": "Write the 12 or 24 words by hand on paper or stamp them into metal, store two copies in two separate secure places not next to the device…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-royalty-enforcement-erc2981",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Royalties",
    "question": "How does ERC-2981 enforce NFT royalties?",
    "shortQ": "ERC-2981 is an Ethereum standard that lets a contract signal a royalty percentage and a receiver for each sale. It does not force a marketplace to pay the royalty; the marketplace reads the information and decides whether to honour it. On-chain enforcement needs a transfer restriction or a marketplace that requires the payment. Many marketplaces now make royalties optional.",
    "title": "ERC-2981 NFT Royalties: How Enforcement Works | AutoCat",
    "desc": "ERC-2981 is an Ethereum standard that lets a contract signal a royalty percentage and a receiver for each sale.",
    "keywords": "crypto nft royalty enforcement erc2981, nft royalties, 2981 enforce royalties",
    "lede": "ERC-2981 is a receipt that says how much the creator wants. It is not a lock on the sale, and a venue can ignore it.",
    "short": [
      {
        "b": "A signal, not a rule.",
        "t": "The contract reports the royalty and the receiver. ERC-2981 is a receipt that says how much the creator wants."
      },
      {
        "b": "Marketplaces choose.",
        "t": "A venue can honour or ignore the signal."
      },
      {
        "b": "Enforcement needs a gate.",
        "t": "A transfer restriction or a required payment."
      }
    ],
    "blocks": [
      {
        "h": "What ERC-2981 does",
        "p": [
          "ERC-2981 defines a royaltyInfo function that returns the receiver and the royalty amount for a sale price. A marketplace can call it and pay the creator from the sale proceeds. The token contract itself does not know the sale price or take a cut."
        ],
        "table": {
          "head": [
            "Approach",
            "How it works",
            "Trade-off"
          ],
          "rows": [
            [
              "ERC-2981 signal",
              "Marketplace reads royaltyInfo",
              "Optional; can be ignored"
            ],
            [
              "Transfer allowlist",
              "Only approved contracts can move the token",
              "Less liquidity"
            ],
            [
              "Wrapper or staking",
              "Owner stakes the NFT and holds a receipt",
              "Complex; older marketplaces ignore"
            ],
            [
              "Marketplace policy",
              "Venue enforces a fee",
              "Sellers may move to another venue"
            ]
          ]
        }
      },
      {
        "h": "Why royalties are not guaranteed",
        "p": [
          "Because the transfer is a standard function, a marketplace can skip the royalty. When Blur and other venues made royalties optional, many sellers chose the lower fee. Creators can ask, but a market that does not enforce cannot be forced."
        ]
      },
      {
        "h": "Ways to enforce royalties",
        "p": [
          "Some projects enforce royalties by gating transfers to allowlisted marketplaces, using a transfer hook or a wrapper, or only selling through a venue that requires the fee. That reduces liquidity and can be bypassed unless the token is non-transferable outside the approved route."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does ERC-2981 enforce NFT royalties?",
        "a": "ERC-2981 is an Ethereum standard that lets a contract signal a royalty percentage and a receiver for each sale. It does not force a marketplace to pay the royalty; the marketplace reads the information and decides whether to honour it. On-chain enforcement needs a transfer restriction or a marketplace that requires the payment. Many marketplaces now make royalties optional."
      },
      {
        "q": "Is a 5% royalty guaranteed on every sale?",
        "a": "No. It is only as good as the marketplace's policy. A buyer can use a venue that ignores it."
      },
      {
        "q": "Can I make my NFT non-transferable except on one marketplace?",
        "a": "Some projects do that with a transfer hook or a gated contract, but it hurts liquidity and may be bypassed or challenged."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-marketplace-fee-blur-opensea",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Marketplaces",
    "question": "How do marketplace fees work on OpenSea and Blur?",
    "shortQ": "OpenSea and Blur charge a marketplace fee on a completed sale, usually a small percentage of the price, and the seller receives the rest after the creator royalty if the venue enforces it. The rates change with competition and promotions. Blur was known for optional royalties and a zero-fee period, while OpenSea moved to optional creator royalties and lower fees. Always check the current fee on the listing page before selling.",
    "title": "OpenSea vs Blur: Marketplace Fees and Royalties | AutoCat",
    "desc": "OpenSea and Blur charge a marketplace fee on a completed sale, usually a small percentage of the price, and the seller receives the rest after the creator royalty if the venue enforces it.",
    "keywords": "crypto nft marketplace fee blur opensea, nft marketplaces, marketplace fees work",
    "lede": "A marketplace takes a cut of each sale and decides whether to pay the creator royalty. The seller gets the rest.",
    "short": [
      {
        "b": "Platform fee.",
        "t": "A percentage deducted from the sale price. A marketplace takes a cut of each sale and decides whether to pay the creator royalty."
      },
      {
        "b": "Creator royalty.",
        "t": "A second cut if the venue enforces it."
      },
      {
        "b": "Rates change.",
        "t": "Promotions and competition move the fees."
      }
    ],
    "blocks": [
      {
        "h": "The fee structure",
        "p": [
          "When an NFT sells, the marketplace deducts its platform fee, usually a small percentage of the price. It may also pay a creator royalty if the collection sets one and the venue honours it. The seller receives the balance. Some venues also charge a fee for a collection-level bid or a buy-now listing."
        ],
        "table": {
          "head": [
            "Fee type",
            "Who pays"
          ],
          "rows": [
            [
              "Marketplace fee",
              "Seller, deducted on sale"
            ],
            [
              "Creator royalty",
              "Seller, paid to the creator if enforced"
            ],
            [
              "Buyer premium",
              "Buyer in some auctions"
            ],
            [
              "Gas",
              "The transaction sender"
            ],
            [
              "Listing or cancellation",
              "Gas only, unless a fee rule changes"
            ]
          ]
        }
      },
      {
        "h": "How royalties affect the seller",
        "p": [
          "On OpenSea and Blur, the fees and the royalty policy have changed several times as the two competed. Blur's optional royalty model let sellers choose a lower fee. OpenSea made creator royalties optional for new collections and adjusted its own fee. The current rate is displayed at checkout and in the listing terms."
        ]
      },
      {
        "h": "What to check before listing",
        "p": [
          "Check the fee on the specific chain and collection before listing. A lower fee marketplace may be less liquid or have fewer buyers. A buyer side premium or a collection offer fee can reduce the proceeds. Keep the listing screenshot and the sale breakdown."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do marketplace fees work on OpenSea and Blur?",
        "a": "OpenSea and Blur charge a marketplace fee on a completed sale, usually a small percentage of the price, and the seller receives the rest after the creator royalty if the venue enforces it. The rates change with competition and promotions. Blur was known for optional royalties and a zero-fee period, while OpenSea moved to optional creator royalties and lower fees. Always check the current fee on the listing page before selling."
      },
      {
        "q": "Can I list on both OpenSea and Blur at once?",
        "a": "Yes, but a sale on one venue can fill both listings. Cancel the other listing or risk a double sale. Many wallets manage multiple listings."
      },
      {
        "q": "Why did my sale proceeds drop after the fee change?",
        "a": "The venue may have changed its fee or applied a royalty. Check the sale receipt for the breakdown."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-airdrop-why-need-native-gas-to-claim.html",
        "t": "Why does an airdrop claim fail when I have no gas?",
        "d": "A claim is an on-chain transaction: the claim contract must be called and the token transfer recorded, which costs gas on that chain in…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-royalties-not-paid-solana",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Solana",
    "question": "Why do Solana NFT royalties sometimes not get paid?",
    "shortQ": "On Solana, a marketplace can choose whether to enforce creator royalties. Many venues pay them or make them optional, so a seller can use a zero-royalty venue. A collection can enforce royalties through the Metaplex royalty enforcement rule set, which limits transfers to approved programs, or through a transfer hook in Metaplex Core. If the collection was created without enforcement, the creator depends on the marketplace's policy.",
    "title": "Solana NFT Royalties: Why Creators Miss Payments | AutoCat",
    "desc": "On Solana, a marketplace can choose whether to enforce creator royalties. Many venues pay them or make them optional, so a seller can use a zero-royalty venue.",
    "keywords": "crypto nft royalties not paid solana, nft solana, solana royalties sometimes",
    "lede": "Solana royalties are a marketplace choice unless the collection enforces them at the program level. A free transfer cannot be taxed.",
    "short": [
      {
        "b": "Marketplace policy.",
        "t": "The venue decides whether to pay. Solana royalties are a marketplace choice unless the collection enforces them at the program level."
      },
      {
        "b": "Rule set.",
        "t": "Approved programs can enforce the royalty."
      },
      {
        "b": "Transfer hook.",
        "t": "Core or Token-2022 can check a fee."
      }
    ],
    "blocks": [
      {
        "h": "How royalties are normally paid",
        "p": [
          "On Solana, a secondary sale is a transaction between the seller and the buyer on a marketplace. The marketplace can add a royalty transfer to the creator as part of the sale. Many venues did this by default, but as competition grew, some made the payment optional."
        ],
        "table": {
          "head": [
            "Enforcement",
            "How it works"
          ],
          "rows": [
            [
              "Marketplace pays",
              "Voluntary; depends on the venue"
            ],
            [
              "Metaplex rule set",
              "Only approved programs can transfer"
            ],
            [
              "Core plugin",
              "Royalty plugin enforced by the program"
            ],
            [
              "Transfer hook",
              "Fee or check on transfer"
            ],
            [
              "No enforcement",
              "Any marketplace can skip"
            ]
          ]
        }
      },
      {
        "h": "The enforcement gap",
        "p": [
          "A standard Metaplex Token Metadata NFT can be transferred by any program. A rule set can restrict which programs are allowed to transfer the asset, so an unapproved marketplace cannot evade the royalty. Metaplex Core uses plugins or a transfer hook to enforce the fee. The enforcement must be set before or at mint and is hard to add later."
        ]
      },
      {
        "h": "How creators can enforce them",
        "p": [
          "Creators should decide at collection creation whether to enforce royalties and accept the liquidity trade-off. Check the collection's rule set or plugin on the explorer. A creator who relies on voluntary payments may receive less, especially when a zero-fee venue has the volume."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do Solana NFT royalties sometimes not get paid?",
        "a": "On Solana, a marketplace can choose whether to enforce creator royalties. Many venues pay them or make them optional, so a seller can use a zero-royalty venue. A collection can enforce royalties through the Metaplex royalty enforcement rule set, which limits transfers to approved programs, or through a transfer hook in Metaplex Core. If the collection was created without enforcement, the creator depends on the marketplace's policy."
      },
      {
        "q": "Can a creator add royalty enforcement after mint?",
        "a": "Some collections can add a rule set with the update authority if the mint is configured for it. Many cannot, which is why the decision is best made at launch."
      },
      {
        "q": "Does enforcing royalties hurt sales?",
        "a": "It can. Some marketplaces and traders avoid collections with enforced royalties, so the creator has to weigh the income against the liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-depeg-below-dollar-cause.html",
        "t": "Why does USDT sometimes trade below $1 on exchanges?",
        "d": "USDT is redeemable 1:1 with Tether only for customers with a Tether account and meeting minimums, so for most people its price is set by…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-mint-cost-solana-metaplex",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Costs",
    "question": "How much does it cost to mint an NFT on Solana?",
    "shortQ": "Minting an NFT on Solana costs the rent-exempt deposit for the accounts plus the network fee, which is usually a fraction of a dollar. The exact amount depends on the standard: Metaplex Core uses one account and is cheaper, while Token Metadata uses a mint, a token account and a metadata account. A large collection can be compressed into a Merkle tree with Metaplex Bubblegum to reduce the cost further.",
    "title": "Solana NFT Mint Cost: Metaplex Core vs Token Metadata | AutoCat",
    "desc": "Minting an NFT on Solana costs the rent-exempt deposit for the accounts plus the network fee, which is usually a fraction of a dollar.",
    "keywords": "crypto nft mint cost solana metaplex, nft costs, much cost mint",
    "lede": "Solana fees are tiny; the cost is the rent for the accounts. Core's single account makes it cheaper than the older Token Metadata.",
    "short": [
      {
        "b": "Rent, not gas.",
        "t": "Most of the cost is the account deposit. Solana fees are tiny; the cost is the rent for the accounts."
      },
      {
        "b": "Core is cheaper.",
        "t": "One account per NFT."
      },
      {
        "b": "Compression cuts it more.",
        "t": "A Merkle tree stores many NFTs in one root."
      }
    ],
    "blocks": [
      {
        "h": "What you pay for",
        "p": [
          "On Solana, a transaction fee is 5,000 lamports per signature plus a priority fee, and the main cost is the rent-exempt deposit for each account the NFT needs. A Token Metadata NFT needs a mint account, an associated token account and a metadata account. Metaplex Core uses a single asset account, so the deposit is lower."
        ],
        "table": {
          "head": [
            "Option",
            "Accounts and cost"
          ],
          "rows": [
            [
              "Metaplex Core",
              "One asset account; lowest simple mint"
            ],
            [
              "Token Metadata",
              "Mint + token account + metadata; higher"
            ],
            [
              "Compressed NFT",
              "One Merkle tree for many; lowest per item"
            ],
            [
              "Mint UI fee",
              "Platform fee on top"
            ],
            [
              "Priority fee",
              "Optional; can speed up a busy mint"
            ]
          ]
        }
      },
      {
        "h": "The standards compared",
        "p": [
          "SOL's price changes the dollar cost. A collection of ten thousand NFTs multiplies the per-asset rent, so the choice of standard matters. Metaplex Bubblegum uses a compressed NFT tree: thousands of assets live in one Merkle tree and only a few accounts are stored on-chain, with proofs stored off-chain."
        ]
      },
      {
        "h": "How to reduce the cost",
        "p": [
          "The creator pays the mint cost unless the platform uses a lazy mint or the buyer pays. Check the rent value on the explorer and the current SOL price. A collection mint tool may charge an additional fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does it cost to mint an NFT on Solana?",
        "a": "Minting an NFT on Solana costs the rent-exempt deposit for the accounts plus the network fee, which is usually a fraction of a dollar. The exact amount depends on the standard: Metaplex Core uses one account and is cheaper, while Token Metadata uses a mint, a token account and a metadata account. A large collection can be compressed into a Merkle tree with Metaplex Bubblegum to reduce the cost further."
      },
      {
        "q": "Why is my mint cost different from a friend's?",
        "a": "SOL price, the standard, the number of accounts and the priority fee all change the cost. A compressed NFT is much cheaper per item."
      },
      {
        "q": "Do I get the rent back if I burn the NFT?",
        "a": "On Solana, closing an account can reclaim its rent. A burn that closes the token account returns the deposit to the authority."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usde-mint-redeem-arbitrage-peg.html",
        "t": "How does Ethena keep USDe near $1 through mint and redeem arbitrage?",
        "d": "Ethena's protocol mints USDe 1:1 against approved collateral (stablecoins or crypto assets) for eligible users and redeems USDe back to…"
      },
      {
        "h": "/qa/crypto-portfolio-airdrop-cost-basis.html",
        "t": "What cost basis do airdropped tokens have when I sell them?",
        "d": "Under US rules, if you recognized an airdrop as ordinary income when you gained control of the tokens, your cost basis is the fair market…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-mint-cost-ethereum",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Costs",
    "question": "How much does it cost to mint an NFT on Ethereum?",
    "shortQ": "Minting an NFT on Ethereum costs gas to deploy the contract and to mint each token, priced in gwei and ETH. The total depends on the contract design, the gas price and the base fee, and can range from a few dollars on a Layer 2 to tens or hundreds on mainnet. ERC-721A or ERC-1155 batch minting lowers the cost per item. Lazy minting shifts the gas to the buyer.",
    "title": "Ethereum NFT Mint Gas Cost Explained | AutoCat",
    "desc": "Minting an NFT on Ethereum costs gas to deploy the contract and to mint each token, priced in gwei and ETH.",
    "keywords": "crypto nft mint cost ethereum, nft costs, much cost mint",
    "lede": "On Ethereum the cost is gas. The contract, the batch size and the gas price decide whether a mint costs cents or hundreds of dollars.",
    "short": [
      {
        "b": "Gas and ETH price.",
        "t": "The fee is gas used times the gas price. On Ethereum the cost is gas."
      },
      {
        "b": "Batch minting saves.",
        "t": "ERC-721A or ERC-1155 mint many in one transaction."
      },
      {
        "b": "Layer 2 is cheaper.",
        "t": "Base, Arbitrum and others cost far less."
      }
    ],
    "blocks": [
      {
        "h": "What determines the cost",
        "p": [
          "On mainnet, a mint transaction costs gas for the contract call and the storage of the ownership and metadata. The gas price has a base fee that fluctuates with demand plus a priority tip. When the network is busy, a mint can cost much more than during a quiet period."
        ],
        "table": {
          "head": [
            "Method",
            "Relative cost"
          ],
          "rows": [
            [
              "Single ERC-721 mint on mainnet",
              "Highest"
            ],
            [
              "ERC-721A batch mint",
              "Lower per item"
            ],
            [
              "ERC-1155 edition mint",
              "Low per edition"
            ],
            [
              "Layer 2 mint",
              "Low"
            ],
            [
              "Lazy mint",
              "Buyer pays gas"
            ],
            [
              "Compressed or off-chain",
              "Lowest"
            ]
          ]
        }
      },
      {
        "h": "How to lower it",
        "p": [
          "A standard ERC-721 mint writes a new owner slot and metadata. ERC-721A allows a batch mint to store the ownership of many tokens in one slot, cutting the per-item cost. ERC-1155 can mint editions in one transaction. Lazy minting lets the seller create a voucher and the buyer pays the gas on purchase."
        ]
      },
      {
        "h": "Where to mint",
        "p": [
          "Minting on a Layer 2 such as Base, Arbitrum or Optimism costs a fraction of mainnet gas, but the liquidity and the marketplace support may differ. Many collections now launch on a Layer 2 or use a compressed standard on Solana. Check the total cost of the collection before the mint."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does it cost to mint an NFT on Ethereum?",
        "a": "Minting an NFT on Ethereum costs gas to deploy the contract and to mint each token, priced in gwei and ETH. The total depends on the contract design, the gas price and the base fee, and can range from a few dollars on a Layer 2 to tens or hundreds on mainnet. ERC-721A or ERC-1155 batch minting lowers the cost per item. Lazy minting shifts the gas to the buyer."
      },
      {
        "q": "Why did my mint cost so much?",
        "a": "The gas price may have spiked during the mint. A large batch or a complex contract also uses more gas."
      },
      {
        "q": "Is minting on a Layer 2 safe?",
        "a": "The cost is lower, but check the marketplace support and the chain's security. A Layer 2 has its own bridges and sequencer risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "Why does USDT on Ethereum require resetting approval to 0 before changing it?",
        "d": "The original Tether USD contract reverts approve(spender, amount) when the existing allowance is not zero, a guard against the approve…"
      },
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-portfolio-airdrop-cost-basis.html",
        "t": "What cost basis do airdropped tokens have when I sell them?",
        "d": "Under US rules, if you recognized an airdrop as ordinary income when you gained control of the tokens, your cost basis is the fair market…"
      }
    ]
  },
  {
    "slug": "crypto-nft-lazy-minting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Minting",
    "question": "What is lazy minting for NFTs?",
    "shortQ": "Lazy minting lets a creator list an NFT without minting it on-chain first. The platform stores the metadata and signs a voucher with the token details. When a buyer purchases, the buyer's transaction mints the token and transfers it to them. The creator does not pay gas upfront, and the buyer pays the mint gas. The platform must keep the voucher secure and the contract must verify the signature.",
    "title": "Lazy Minting Explained: Mint on Purchase | AutoCat",
    "desc": "Lazy minting lets a creator list an NFT without minting it on-chain first. The platform stores the metadata and signs a voucher with the token details.",
    "keywords": "crypto nft lazy minting, nft minting, lazy minting nfts",
    "lede": "Lazy minting defers the token until someone buys it. The creator signs a voucher; the buyer pays the gas to mint.",
    "short": [
      {
        "b": "No upfront mint.",
        "t": "The token is created when the buyer pays. Lazy minting defers the token until someone buys it."
      },
      {
        "b": "Signed voucher.",
        "t": "The creator authorises the token details."
      },
      {
        "b": "Buyer pays gas.",
        "t": "The purchase transaction mints the token."
      }
    ],
    "blocks": [
      {
        "h": "How lazy minting works",
        "p": [
          "The creator uploads the artwork and metadata to the platform and signs a message that authorises the creation of a specific token to a buyer for a price. The platform lists the item. When a buyer pays, the marketplace's contract verifies the creator's signature, mints the token and transfers it to the buyer in one transaction."
        ],
        "table": {
          "head": [
            "Step",
            "Who acts"
          ],
          "rows": [
            [
              "Upload",
              "Creator provides the art and metadata"
            ],
            [
              "Sign",
              "Creator signs a mint voucher"
            ],
            [
              "List",
              "Marketplace shows the item"
            ],
            [
              "Buy",
              "Buyer pays and the contract mints"
            ],
            [
              "Transfer",
              "Token goes to the buyer's wallet"
            ]
          ]
        }
      },
      {
        "h": "Who pays the gas",
        "p": [
          "The creator pays no mint gas. The buyer pays the gas for the purchase and mint, which is often a little higher than a simple transfer. The marketplace may take a fee from the sale. The metadata is typically stored on IPFS or a similar service."
        ]
      },
      {
        "h": "The risks and limits",
        "p": [
          "The risk is the platform's custody of the voucher and the signature. A malicious or compromised platform could misuse a signed voucher if it is not limited to a specific price and buyer. Read the marketplace's contract to see what the signature authorises, and check that the metadata is pinned."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is lazy minting for NFTs?",
        "a": "Lazy minting lets a creator list an NFT without minting it on-chain first. The platform stores the metadata and signs a voucher with the token details. When a buyer purchases, the buyer's transaction mints the token and transfers it to them. The creator does not pay gas upfront, and the buyer pays the mint gas. The platform must keep the voucher secure and the contract must verify the signature."
      },
      {
        "q": "Can I cancel a lazy mint listing?",
        "a": "Usually the creator can delist the voucher on the platform. On-chain, the signature may still be valid unless the contract has an expiry or nonce."
      },
      {
        "q": "Who owns the token before it is minted?",
        "a": "No token exists yet. The creator controls the listing and the voucher until a buyer mints it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?",
        "d": "Public devnet no longer serves RPC airdrops; the 410 is reported as a rate limit"
      }
    ]
  },
  {
    "slug": "crypto-nft-collection-verification-opensea",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Marketplaces",
    "question": "How does OpenSea verify a collection?",
    "shortQ": "OpenSea verifies a collection when it confirms the creator's identity, the official social accounts and the contract, and gives the collection a verified badge. The creator usually applies through the platform, often with a minimum sales volume or a known profile, and OpenSea reviews the links. Verification helps buyers find the real collection and avoid copycats, but it is not an audit of the artwork or the project.",
    "title": "OpenSea Collection Verification: How It Works | AutoCat",
    "desc": "OpenSea verifies a collection when it confirms the creator's identity, the official social accounts and the contract, and gives the collection a verified badge.",
    "keywords": "crypto nft collection verification opensea, nft marketplaces, opensea verify collection",
    "lede": "A verified badge means OpenSea has checked the collection's creator and links. It is a trust signal against copycats, not a guarantee of value.",
    "short": [
      {
        "b": "Identity and socials.",
        "t": "The creator proves control of the official accounts. A verified badge means OpenSea has checked the collection's creator and links."
      },
      {
        "b": "Contract check.",
        "t": "The collection matches the official contract."
      },
      {
        "b": "Badge for buyers.",
        "t": "A signal to tell the real collection apart from copies."
      }
    ],
    "blocks": [
      {
        "h": "What verification checks",
        "p": [
          "OpenSea's verification review confirms the creator's identity and the collection's official links, such as the website and the social accounts. It checks the contract address and that the collection is controlled by the creator. Verified collections get a blue check and rank better in searches."
        ],
        "table": {
          "head": [
            "Check",
            "What OpenSea reviews"
          ],
          "rows": [
            [
              "Creator identity",
              "Profile and official account"
            ],
            [
              "Social links",
              "Website, X and Discord"
            ],
            [
              "Contract",
              "The official contract and owner"
            ],
            [
              "Volume and history",
              "Sales and activity"
            ],
            [
              "Collection details",
              "Name, logo and description"
            ]
          ]
        }
      },
      {
        "h": "The application route",
        "p": [
          "The creator can apply through the platform when the collection meets its criteria, which may include a verified profile, a certain trading volume or a presence on the official channels. OpenSea can also verify a collection directly. A collection can lose verification if it is sold or misused."
        ]
      },
      {
        "h": "What it does not guarantee",
        "p": [
          "Verification does not audit the smart contract, guarantee the value or promise the roadmap. A verified collection can still be abandoned or have a bug. Buyers should check the contract, the creator's wallet and the collection's provenance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does OpenSea verify a collection?",
        "a": "OpenSea verifies a collection when it confirms the creator's identity, the official social accounts and the contract, and gives the collection a verified badge. The creator usually applies through the platform, often with a minimum sales volume or a known profile, and OpenSea reviews the links. Verification helps buyers find the real collection and avoid copycats, but it is not an audit of the artwork or the project."
      },
      {
        "q": "Can a scammer copy a verified collection?",
        "a": "They can mint a token with the same name and image, but not the same contract address. Check the contract against the official link before buying."
      },
      {
        "q": "Does verification mean the NFTs are valuable?",
        "a": "No. It only means the collection is the official one. The market decides the value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-2fa-code-share-phishing.html",
        "t": "Someone asked me to read out my 2FA code to verify a transaction — should I?",
        "d": "No. A one-time code is the key to the transaction or login it was issued for, and support staff never need it: a caller claiming to be…"
      },
      {
        "h": "/qa/crypto-airdrop-proof-of-personhood-verification.html",
        "t": "What is proof of personhood, and how do airdrops use it to stop sybils?",
        "d": "Proof of personhood is a way to show that a wallet belongs to a unique human without revealing who they are. Examples include World ID's…"
      },
      {
        "h": "/qa/crypto-exchops-stablecoin-merchant-invoice-refund.html",
        "t": "How does a merchant invoice in USDC and handle refunds?",
        "d": "Invoice the customer with your USDC receiving address and a unique reference or payment link, then verify the transfer on the correct…"
      }
    ]
  },
  {
    "slug": "crypto-nft-reveal-delayed-mint",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Minting",
    "question": "How does a delayed reveal NFT drop work?",
    "shortQ": "In a delayed reveal, every minted NFT initially shows the same hidden image. After the mint finishes, the project assigns the real metadata to each token in a random or shuffled order. The randomness should come from a verifiable source such as a Chainlink VRF request or a commit-reveal scheme. A project that controls the randomness or changes the metadata after the reveal has more power than buyers may expect.",
    "title": "Delayed Reveal NFT Drops: How They Work | AutoCat",
    "desc": "In a delayed reveal, every minted NFT initially shows the same hidden image. After the mint finishes, the project assigns the real metadata to each token in a random or shuffled order.",
    "keywords": "crypto nft reveal delayed mint, nft minting, delayed reveal drop",
    "lede": "Delayed reveal hides the rarity until the mint ends. The question is how the project randomises the assignment and who can change it.",
    "short": [
      {
        "b": "Hidden metadata first.",
        "t": "All tokens point to the same unrevealed image. Delayed reveal hides the rarity until the mint ends."
      },
      {
        "b": "Random assignment later.",
        "t": "The metadata is mapped to token IDs after the mint."
      },
      {
        "b": "Verifiable randomness.",
        "t": "VRF or commit-reveal makes the result checkable."
      }
    ],
    "blocks": [
      {
        "h": "How the reveal works",
        "p": [
          "During the mint the contract's token URI returns a placeholder image for every token. When the mint or a set date is reached, the project runs a reveal transaction that updates the base URI or assigns each token a specific metadata file. On Solana, the metadata URI is updated to a per-asset JSON."
        ],
        "table": {
          "head": [
            "Reveal method",
            "Verifiability"
          ],
          "rows": [
            [
              "Project picks the mapping",
              "Not verifiable"
            ],
            [
              "Chainlink VRF",
              "Verifiable random request and proof"
            ],
            [
              "Commit-reveal",
              "Published hash before, seed after"
            ],
            [
              "Plain shuffle off-chain",
              "Depends on the project's records"
            ],
            [
              "Reveal date open-ended",
              "Uncertain timing"
            ]
          ]
        }
      },
      {
        "h": "Why randomness must be verifiable",
        "p": [
          "If the project chooses the mapping itself or can change it after the reveal, it could give rare traits to its own wallets. A verifiable random function or a commit-reveal scheme records the random seed before the reveal. Chainlink VRF is a common request-and-fulfil process on EVM chains. On Solana, a program can use a switchboard or a commit-reveal design."
        ]
      },
      {
        "h": "Risks for a buyer",
        "p": [
          "A buyer should check the reveal plan and the randomness source before the mint. After the reveal, look at the metadata and whether the update authority is renounced. A project that stays able to change metadata or reveal dates indefinitely is a risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a delayed reveal NFT drop work?",
        "a": "In a delayed reveal, every minted NFT initially shows the same hidden image. After the mint finishes, the project assigns the real metadata to each token in a random or shuffled order. The randomness should come from a verifiable source such as a Chainlink VRF request or a commit-reveal scheme. A project that controls the randomness or changes the metadata after the reveal has more power than buyers may expect."
      },
      {
        "q": "Can the team give itself rare NFTs before the reveal?",
        "a": "With an unverifiable mapping, yes. A VRF or commit-reveal with a pre-committed seed makes it much harder."
      },
      {
        "q": "What happens if the project never reveals?",
        "a": "The tokens stay on the hidden metadata. Check the reveal commitment and the update authority before buying."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-stable-usde-mint-redeem-arbitrage-peg.html",
        "t": "How does Ethena keep USDe near $1 through mint and redeem arbitrage?",
        "d": "Ethena's protocol mints USDe 1:1 against approved collateral (stablecoins or crypto assets) for eligible users and redeems USDe back to…"
      }
    ]
  },
  {
    "slug": "crypto-nft-whitelist-mint-allowlist",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Minting",
    "question": "How does an NFT whitelist mint work?",
    "shortQ": "A whitelist mint lets only approved wallets buy during an early phase, usually at a lower price or with a guaranteed allocation. The project stores a list of addresses in a Merkle tree and the contract checks a proof when the wallet mints, or the project signs a voucher with the allowed address and price. The list can be public or reported on Discord or a wallet-signature form. A whitelist spot itself is often traded, which carries scam risk.",
    "title": "NFT Whitelist Mint: Merkle Proof and Signed Allowlists | AutoCat",
    "desc": "A whitelist mint lets only approved wallets buy during an early phase, usually at a lower price or with a guaranteed allocation.",
    "keywords": "crypto nft whitelist mint allowlist, nft minting, whitelist mint work",
    "lede": "A whitelist is a permission slip for an early mint. It lives in a Merkle proof or a signed voucher, and it is checked on-chain.",
    "short": [
      {
        "b": "Early access.",
        "t": "Approved wallets mint before the public. A whitelist is a permission slip for an early mint."
      },
      {
        "b": "Merkle proof or signature.",
        "t": "The contract verifies the wallet is on the list."
      },
      {
        "b": "Spots can be sold.",
        "t": "A whitelist spot may be transferable and scam-prone."
      }
    ],
    "blocks": [
      {
        "h": "How the allowlist is enforced",
        "p": [
          "A Merkle whitelist stores the root of a tree of addresses in the contract. When a wallet mints, it submits its address and a proof; the contract hashes them and checks they match the root. A signed allowlist uses a signature from the project's signer that names the wallet, the price and the mint limit."
        ],
        "table": {
          "head": [
            "Method",
            "How the contract checks"
          ],
          "rows": [
            [
              "Merkle proof",
              "Address and proof against a root"
            ],
            [
              "Signed voucher",
              "Project signature over wallet and price"
            ],
            [
              "Token-gated",
              "Holds a specific token or NFT"
            ],
            [
              "Snapshot",
              "Address included in an on-chain or off-chain snapshot"
            ],
            [
              "Public mint",
              "No whitelist; open to all"
            ]
          ]
        }
      },
      {
        "h": "How projects collect wallets",
        "p": [
          "Projects collect addresses through a form, a Discord task, an allowlist marketplace or a snapshot of holders. A wallet must usually sign a message to prove ownership, which is safe if it only signs a plain message and not a transaction. The project publishes the phase times and the price."
        ]
      },
      {
        "h": "Risks in a whitelist market",
        "p": [
          "A whitelist spot can be sold or delegated. Scammers use fake forms and Discord DMs to steal wallets or fees. Never pay for a spot in a direct message, never share a seed phrase and check the official mint page. Some projects make the spot non-transferable, so a bought spot may not work."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an NFT whitelist mint work?",
        "a": "A whitelist mint lets only approved wallets buy during an early phase, usually at a lower price or with a guaranteed allocation. The project stores a list of addresses in a Merkle tree and the contract checks a proof when the wallet mints, or the project signs a voucher with the allowed address and price. The list can be public or reported on Discord or a wallet-signature form. A whitelist spot itself is often traded, which carries scam risk."
      },
      {
        "q": "Is signing a whitelist form safe?",
        "a": "A plain message signature that does not approve a transaction is generally safe. A request to approve a token or a contract is not a whitelist form."
      },
      {
        "q": "Can I sell my whitelist spot?",
        "a": "Only if the project designed the spot to be transferable. A Merkle spot tied to one address cannot be moved without the project's help."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-bid-escrow-marketplace",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Marketplaces",
    "question": "How does an NFT bid or offer hold funds in escrow?",
    "shortQ": "On an NFT marketplace, a buyer's offer usually locks funds in the marketplace's escrow contract or requires a token approval that the contract can draw on when the seller accepts. The offer specifies the NFT collection and token ID, the price and an expiry. The marketplace holds the funds or the approval until the deal completes or the offer is cancelled. An off-chain signature offer may not lock funds until acceptance.",
    "title": "NFT Bid Escrow: How Marketplace Offers Work | AutoCat",
    "desc": "On an NFT marketplace, a buyer's offer usually locks funds in the marketplace's escrow contract or requires a token approval that the contract can draw on when the seller accepts.",
    "keywords": "crypto nft bid escrow marketplace, nft marketplaces, offer hold funds",
    "lede": "An offer can lock WETH in a contract or just give the marketplace permission to take it. The difference matters to the buyer and the seller.",
    "short": [
      {
        "b": "Signed offer.",
        "t": "The buyer signs the price and the item details. An offer can lock WETH in a contract or just give the marketplace permission to take it."
      },
      {
        "b": "Funds escrow or approval.",
        "t": "WETH is held or approved for the marketplace."
      },
      {
        "b": "Expiry and cancel.",
        "t": "The offer ends at a time or when cancelled."
      }
    ],
    "blocks": [
      {
        "h": "On-chain escrow offers",
        "p": [
          "An on-chain bid on a marketplace contract transfers the buyer's WETH or ETH into the contract. The bid stays in escrow until the buyer cancels it, the offer expires or the seller accepts. When accepted, the contract sends the funds to the seller and the NFT to the buyer in one transaction."
        ],
        "table": {
          "head": [
            "Offer type",
            "Funds locked before acceptance"
          ],
          "rows": [
            [
              "On-chain bid",
              "Yes, in the marketplace escrow"
            ],
            [
              "Off-chain signed offer",
              "No; the buyer approves when accepting"
            ],
            [
              "Collection offer",
              "On-chain or signed; applies to any item in the collection"
            ],
            [
              "Trait offer",
              "Applies only to items matching the traits"
            ],
            [
              "Auction bid",
              "Usually on-chain escrow"
            ]
          ]
        }
      },
      {
        "h": "Off-chain signed offers",
        "p": [
          "An off-chain offer is a signed message with the collection, token ID, price, expiry and a nonce. The marketplace or the seller submits it on-chain to complete the trade. The funds are not locked until that transaction, so the buyer must still hold the funds and the offer can be cancelled by bumping the nonce."
        ]
      },
      {
        "h": "What sellers should check",
        "p": [
          "A seller should verify the offer comes from the official marketplace contract, check the price and the expiry and make sure the offer is for the right token ID. A collection offer can be accepted for any NFT in the collection; a trait offer only for matching traits. A fake offer in a DM or a phishing site is a common scam."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an NFT bid or offer hold funds in escrow?",
        "a": "On an NFT marketplace, a buyer's offer usually locks funds in the marketplace's escrow contract or requires a token approval that the contract can draw on when the seller accepts. The offer specifies the NFT collection and token ID, the price and an expiry. The marketplace holds the funds or the approval until the deal completes or the offer is cancelled. An off-chain signature offer may not lock funds until acceptance."
      },
      {
        "q": "Can a buyer cancel a bid after the seller accepts?",
        "a": "Once the seller accepts and the transaction completes, no. Before acceptance, the buyer can cancel an on-chain bid or let it expire."
      },
      {
        "q": "What is a collection offer?",
        "a": "An offer to buy any NFT in a collection at a set price. The seller can choose which item to sell at that price."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      }
    ]
  },
  {
    "slug": "crypto-nft-offer-offchain-signature",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Marketplaces",
    "question": "How can an off-chain NFT offer signature be abused?",
    "shortQ": "An off-chain offer is a signature over the sale terms: collection, token ID, price, expiry, nonce and the marketplace's domain. An attacker who gets the buyer to sign a malicious order can take the NFT at a low price or trick the buyer into approving a token. A seller should verify the offer through the official marketplace UI and read the signature request. A revoked or expired nonce should not be accepted by a well-designed contract.",
    "title": "Off-Chain NFT Offer Signatures: Risks | AutoCat",
    "desc": "An off-chain offer is a signature over the sale terms: collection, token ID, price, expiry, nonce and the marketplace's domain.",
    "keywords": "crypto nft offer offchain signature, nft marketplaces, chain offer signature",
    "lede": "An off-chain offer is a signed order. If the signature is over the wrong terms, the contract will honour it.",
    "short": [
      {
        "b": "The signature is the order.",
        "t": "It includes the price, the item and the expiry. An off-chain offer is a signed order."
      },
      {
        "b": "Wrong domain or terms.",
        "t": "A malicious site can use a different contract."
      },
      {
        "b": "Nonce and expiry.",
        "t": "Cancellation and deadlines limit the risk."
      }
    ],
    "blocks": [
      {
        "h": "What an offer signature contains",
        "p": [
          "An NFT marketplace uses typed-data signatures under EIP-712 or a similar scheme. The message includes the order type, the offerer, the collection and token ID, the price and currency, the expiry, a salt and a counter or nonce. The marketplace contract checks the signature and the current counter when the order is filled."
        ],
        "table": {
          "head": [
            "Field",
            "Why it matters"
          ],
          "rows": [
            [
              "Domain",
              "The correct marketplace contract"
            ],
            [
              "Offerer",
              "Your wallet"
            ],
            [
              "Token and ID",
              "The item being sold"
            ],
            [
              "Price and currency",
              "What you receive"
            ],
            [
              "Expiry",
              "When the offer ends"
            ],
            [
              "Nonce or counter",
              "Cancels old signatures"
            ]
          ]
        }
      },
      {
        "h": "How a malicious order works",
        "p": [
          "A phishing site can show a signature request that looks like a listing or a login but contains a different price, a different item or an approval. Once signed, an attacker can fill the order at the low price. A signature over a token approval can give a drainer control of your assets."
        ]
      },
      {
        "h": "How to protect yourself",
        "p": [
          "Read the signature request in your wallet, check the domain and the contract and use the official marketplace UI. Use a hardware wallet or clear-signing display. Revoke old listings and approvals. If you suspect a signature was abused, cancel the orders and revoke the approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an off-chain NFT offer signature be abused?",
        "a": "An off-chain offer is a signature over the sale terms: collection, token ID, price, expiry, nonce and the marketplace's domain. An attacker who gets the buyer to sign a malicious order can take the NFT at a low price or trick the buyer into approving a token. A seller should verify the offer through the official marketplace UI and read the signature request. A revoked or expired nonce should not be accepted by a well-designed contract."
      },
      {
        "q": "Does a signed offer take my NFT immediately?",
        "a": "No. It is an authorisation. The attacker must submit it to the contract, and you should cancel the order and the nonce if you suspect a problem."
      },
      {
        "q": "Can I cancel an off-chain offer?",
        "a": "On many marketplaces you can cancel by signing a cancellation or bumping the counter. Check the marketplace's cancel function."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-wash-trading-nft",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Markets",
    "question": "How can I tell if an NFT collection has wash trading?",
    "shortQ": "Wash trading in NFTs is a series of sales between wallets controlled by the same person to create fake volume, inflate the floor or farm rewards. Look for repeated trades between a small set of wallets, a pattern of buying and selling within minutes, prices that rise with no outside buyers, the same buyer and seller alternating and volume that comes from a few wallets. Marketplaces and analytics track suspicious trades.",
    "title": "Spotting Wash Trading in an NFT Collection | AutoCat",
    "desc": "Wash trading in NFTs is a series of sales between wallets controlled by the same person to create fake volume, inflate the floor or farm rewards.",
    "keywords": "crypto nft wash trading nft, nft markets, tell collection wash",
    "lede": "Wash trading is a trade where the buyer and seller are the same side. It makes a chart look busy but does not create real demand.",
    "short": [
      {
        "b": "Same wallets both sides.",
        "t": "The buyer and seller are controlled by one person. Wash trading is a trade where the buyer and seller are the same side."
      },
      {
        "b": "Repeat trades.",
        "t": "Sales back and forth to inflate volume."
      },
      {
        "b": "Fake floor.",
        "t": "A wash sale can set a high last price."
      }
    ],
    "blocks": [
      {
        "h": "The common patterns",
        "p": [
          "A wash trader uses two or more wallets. Wallet A sells an NFT to wallet B at a high price and then buys it back, repeating the cycle. The trades appear on the marketplace as real sales and raise the collection's volume and sometimes its reported floor price. The seller may also use wash trading to farm a points or airdrop programme."
        ],
        "table": {
          "head": [
            "Signal",
            "What it suggests"
          ],
          "rows": [
            [
              "Few wallets trading most of the volume",
              "Wash trading"
            ],
            [
              "Buy and sell within minutes",
              "Manufactured activity"
            ],
            [
              "Prices rising with no new buyers",
              "Fake floor"
            ],
            [
              "Wallets funded from the same source",
              "One owner"
            ],
            [
              "Volume spikes around a reward announcement",
              "Farming"
            ]
          ]
        }
      },
      {
        "h": "What it does to the data",
        "p": [
          "The patterns are repetitive: the same few wallets, sales within minutes, prices that rise in steps without external buyers, and the NFT returning to the original wallet. A sale to a wallet that was funded by the same source or that immediately relists at a higher price is a clue."
        ]
      },
      {
        "h": "How to verify volume",
        "p": [
          "Marketplace analytics and tools such as NFTGo or the marketplace's activity page can flag suspicious wallets. Look at the unique buyer count, not only the volume. A collection with high volume and few unique buyers is a warning sign."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can I tell if an NFT collection has wash trading?",
        "a": "Wash trading in NFTs is a series of sales between wallets controlled by the same person to create fake volume, inflate the floor or farm rewards. Look for repeated trades between a small set of wallets, a pattern of buying and selling within minutes, prices that rise with no outside buyers, the same buyer and seller alternating and volume that comes from a few wallets. Marketplaces and analytics track suspicious trades."
      },
      {
        "q": "Is wash trading illegal?",
        "a": "It is market manipulation or a fraudulent practice in many jurisdictions, and it can be a violation of the marketplace's rules. It also misleads buyers about demand."
      },
      {
        "q": "Does wash trading raise the real value of a collection?",
        "a": "No. It can make a chart look active, but when the wash trades stop, the price usually falls."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-wash-trading-volume-detection.html",
        "t": "How do projects spot wash trading in airdrop volume?",
        "d": "Wash trading is trading with yourself or a colluding cluster to inflate volume. Projects and analytics firms detect it by finding trades…"
      },
      {
        "h": "/qa/crypto-sec-phishing-email-display-name-spoof.html",
        "t": "The email says it's from my exchange — how can I tell it's fake if the sender name looks right?",
        "d": "The sender name in an email is just text the sender types: a phishing message can display 'Binance Support' while the actual address is…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-floor-price-manipulation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Markets",
    "question": "How can an NFT floor price be manipulated?",
    "shortQ": "An NFT floor price is the lowest listed price for a collection. It can be manipulated by buying the cheapest few listings, holding them and listing only at a higher price, by making a large collection bid that removes the low asks, or by wash trading at a high price while the rest of the collection stays unsold. A floor based on a thin listing can disappear when new sellers arrive.",
    "title": "NFT Floor Price Manipulation Explained | AutoCat",
    "desc": "An NFT floor price is the lowest listed price for a collection. It can be manipulated by buying the cheapest few listings, holding them and listing only at a higher price, by making a large…",
    "keywords": "crypto nft floor price manipulation, nft markets, floor price manipulated",
    "lede": "The floor is the cheapest ask, so one buy can move it. That does not mean the rest of the collection is worth the new level.",
    "short": [
      {
        "b": "Floor is the lowest ask.",
        "t": "Buying the cheap listings raises it. The floor is the cheapest ask, so one buy can move it."
      },
      {
        "b": "Thin listings move fast.",
        "t": "A few buys can reset the number."
      },
      {
        "b": "Not a real valuation.",
        "t": "Sales at the top do not price every NFT."
      }
    ],
    "blocks": [
      {
        "h": "How the floor is calculated",
        "p": [
          "A marketplace's floor price is usually the lowest active listing across the collection and the major marketplaces, or the lowest for a trait. It is not a traded average. It reflects only the cheapest seller who is currently willing to sell."
        ],
        "table": {
          "head": [
            "Indicator",
            "What it shows"
          ],
          "rows": [
            [
              "Floor price",
              "Lowest ask only"
            ],
            [
              "Depth at the floor",
              "How many items are listed at that level"
            ],
            [
              "Collection bids",
              "Real demand below the floor"
            ],
            [
              "Recent sales",
              "Prices actually paid"
            ],
            [
              "Listed supply",
              "Share of the collection for sale"
            ],
            [
              "Unique buyers",
              "Organic interest"
            ]
          ]
        }
      },
      {
        "h": "The usual manipulation methods",
        "p": [
          "A trader can sweep the cheapest listings and relist them higher, creating a higher floor. A large bid on a collection can make holders think the floor is supported. A wash sale at a high price can set a recent-sale number while most of the collection has no bids."
        ]
      },
      {
        "h": "How to read the floor",
        "p": [
          "Look at the depth of the asks and the bids, not just the floor. How many items are listed at the floor? What are the highest collection bids? A healthy collection has many bids and listings. A floor that depends on one seller can fall on the next listing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can an NFT floor price be manipulated?",
        "a": "An NFT floor price is the lowest listed price for a collection. It can be manipulated by buying the cheapest few listings, holding them and listing only at a higher price, by making a large collection bid that removes the low asks, or by wash trading at a high price while the rest of the collection stays unsold. A floor based on a thin listing can disappear when new sellers arrive."
      },
      {
        "q": "What is a sweep?",
        "a": "Buying many of the cheapest NFTs in a collection in a short period, often to push the floor up or to fill a bid."
      },
      {
        "q": "Is the floor the same as the collection value?",
        "a": "No. It is the cheapest ask. The collection's total value depends on the whole distribution and the demand for traits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "Why are NFTs taxed at 28% in the US?",
        "d": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28…"
      },
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "How is the sale of an NFT taxed?",
        "d": "An NFT sale is generally a capital transaction: gain or loss equals sale proceeds minus your cost basis (mint price, purchase price, gas…"
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "How do I get a cNFT proof from DAS and transfer it?",
        "d": "Call the DAS RPC method getAssetProof with the compressed asset ID. It returns the Merkle proof, root, leaf, nodeIndex and treeId. Pass…"
      }
    ]
  },
  {
    "slug": "crypto-nft-fractional-nft-platform",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Fractionalization",
    "question": "How does an NFT fractionalization platform work?",
    "shortQ": "A fractionalization platform puts an NFT into a vault contract and issues ERC-20 or ERC-1155 fraction tokens representing ownership of the vault. The fractions can trade in a pool, and a holder or group of holders may be able to buy out the whole NFT if they reach a threshold. The platform, the vault and the governance rules decide how a buyout works and what rights a fraction holder has.",
    "title": "Fractional NFT Platforms: How They Work | AutoCat",
    "desc": "A fractionalization platform puts an NFT into a vault contract and issues ERC-20 or ERC-1155 fraction tokens representing ownership of the vault.",
    "keywords": "crypto nft fractional nft platform, nft fractionalization, fractionalization platform work",
    "lede": "Fractionalization splits one NFT into many tradeable pieces held by a vault. The pieces can trade, but the real asset stays whole in the vault.",
    "short": [
      {
        "b": "NFT in a vault.",
        "t": "The vault holds the original token. Fractionalization splits one NFT into many tradeable pieces held by a vault."
      },
      {
        "b": "Fraction tokens.",
        "t": "ERC-20 shares of the vault."
      },
      {
        "b": "Buyout or redeem.",
        "t": "A threshold can buy out the whole NFT."
      }
    ],
    "blocks": [
      {
        "h": "How the vault works",
        "p": [
          "The original NFT is transferred to a vault contract. The vault mints a set supply of ERC-20 tokens and can also issue an LP or voting position. The fractions trade on a DEX or a platform market. The vault holds the NFT and the fraction holders own the claim on it."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "Vault",
              "Holds the original NFT"
            ],
            [
              "Fraction token",
              "ERC-20 claim on the vault"
            ],
            [
              "Buyout",
              "Threshold or auction to acquire the NFT"
            ],
            [
              "Curator",
              "Manages the asset or the sale"
            ],
            [
              "Market",
              "Where the fractions trade"
            ]
          ]
        }
      },
      {
        "h": "The buyout mechanism",
        "p": [
          "A buyout lets a bidder acquire all the fractions or reach a threshold to take the NFT. The could be a forced buyout at a floor or a governance vote. Some platforms use a curator or a 'fractional' owner who manages the sale."
        ]
      },
      {
        "h": "The risks of fractions",
        "p": [
          "The risks are low liquidity, a buyout at a price you did not choose, a platform shutdown and the legal nature of the fraction (it may be a security). Check the vault owner, the buyout rules and the fee. The fractions give a financial claim, not a use right to the artwork."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an NFT fractionalization platform work?",
        "a": "A fractionalization platform puts an NFT into a vault contract and issues ERC-20 or ERC-1155 fraction tokens representing ownership of the vault. The fractions can trade in a pool, and a holder or group of holders may be able to buy out the whole NFT if they reach a threshold. The platform, the vault and the governance rules decide how a buyout works and what rights a fraction holder has."
      },
      {
        "q": "Do I own part of the artwork?",
        "a": "You own fraction tokens that give a claim on the vault. The legal rights depend on the platform's terms and the vault structure."
      },
      {
        "q": "Can the NFT be sold without my consent?",
        "a": "Some platforms allow a buyout when a bidder reaches the threshold. Read the buyout rules before buying fractions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-quest-platform-galxe-zealy-value.html",
        "t": "Are quest-platform airdrops like Galxe and Zealy worth doing?",
        "d": "Usually they are low-value and heavily filtered: quests reward social tasks and on-chain actions with points or OATs, and projects know…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-lending-collateral",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Lending",
    "question": "How does lending against an NFT work?",
    "shortQ": "An NFT holder can borrow stablecoins or ETH against an NFT used as collateral. The borrower transfers the NFT to a lending contract or an escrow, the lender values it and sets a loan-to-value, and the borrower must repay by the due date or the NFT is liquidated. Peer-to-peer platforms match a borrower with a lender and negotiated terms; pooled platforms use a floor-price oracle and a fixed LTV. The NFT is illiquid, so the LTV is usually low.",
    "title": "NFT-Collateral Lending: How It Works | AutoCat",
    "desc": "An NFT holder can borrow stablecoins or ETH against an NFT used as collateral. The borrower transfers the NFT to a lending contract or an escrow, the lender values it and sets a loan-to-value, and…",
    "keywords": "crypto nft nft lending collateral, nft lending, lending against work",
    "lede": "A loan against an NFT uses the NFT as security. The borrower keeps the money, the lender keeps the NFT if the loan is not repaid.",
    "short": [
      {
        "b": "NFT goes into escrow.",
        "t": "The borrower locks the NFT in the loan contract. A loan against an NFT uses the NFT as security."
      },
      {
        "b": "Low LTV.",
        "t": "The loan is a fraction of the floor price."
      },
      {
        "b": "Repay or lose it.",
        "t": "Default leads to a liquidation auction."
      }
    ],
    "blocks": [
      {
        "h": "The two models",
        "p": [
          "In a peer-to-peer loan, the borrower lists an NFT as collateral and a lender offers a loan with a principal, an interest rate and a duration. When both agree, the NFT is transferred to a vault, the borrower receives the funds and the lender has a claim on the NFT if the loan is not repaid."
        ],
        "table": {
          "head": [
            "Loan term",
            "What to check"
          ],
          "rows": [
            [
              "Principal",
              "The loan amount in cash or stablecoin"
            ],
            [
              "Interest",
              "APR and the compounding"
            ],
            [
              "Duration",
              "When the loan must be repaid"
            ],
            [
              "LTV",
              "Share of the floor lent"
            ],
            [
              "Liquidation",
              "Auction rules, fee and grace period"
            ],
            [
              "Oracle",
              "The floor price source"
            ]
          ]
        }
      },
      {
        "h": "How the loan is valued",
        "p": [
          "In a pooled model, the borrower deposits the NFT into a lending pool and receives a loan based on a floor price oracle and an LTV, often 30 to 50 percent. The lender is the pool's depositor. If the NFT's value falls or the loan is not repaid, the NFT is liquidated through an auction."
        ]
      },
      {
        "h": "What a borrower should check",
        "p": [
          "Check the interest rate, the loan-to-value, the liquidation fee, the grace period and the oracle. A thin collection's floor can fall sharply, triggering a liquidation. The borrower should keep the cash ready to repay or add collateral."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does lending against an NFT work?",
        "a": "An NFT holder can borrow stablecoins or ETH against an NFT used as collateral. The borrower transfers the NFT to a lending contract or an escrow, the lender values it and sets a loan-to-value, and the borrower must repay by the due date or the NFT is liquidated. Peer-to-peer platforms match a borrower with a lender and negotiated terms; pooled platforms use a floor-price oracle and a fixed LTV. The NFT is illiquid, so the LTV is usually low."
      },
      {
        "q": "Can I keep using the NFT while it is collateral?",
        "a": "No. It sits in escrow until the loan is repaid. Some rentals or delegations may be possible with a lender's consent."
      },
      {
        "q": "What happens if the floor price falls?",
        "a": "The loan may be liquidated if the LTV is breached or the loan matures. The borrower may need to add collateral or repay early."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      },
      {
        "h": "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        "t": "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
        "d": "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-borrow-against-nft",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Lending",
    "question": "What is a typical LTV for a loan against an NFT?",
    "shortQ": "Loans against NFTs usually lend a low share of the collection's floor price, often around 20 to 50 percent, because NFTs are volatile and illiquid. Blue-chip collections can get a higher LTV than small or new ones. A peer-to-peer lender may lend more against a specific rare item or accept a lower rate. The borrower should compare the LTV with the collection's floor depth and the liquidation terms.",
    "title": "NFT Loan LTV: What Borrowers Should Expect | AutoCat",
    "desc": "Loans against NFTs usually lend a low share of the collection's floor price, often around 20 to 50 percent, because NFTs are volatile and illiquid.",
    "keywords": "crypto nft borrow against nft, nft lending, typical loan against",
    "lede": "An NFT loan is small relative to the floor because the lender must be able to sell the collateral if the borrower defaults.",
    "short": [
      {
        "b": "Lower LTV than tokens.",
        "t": "NFTs are illiquid and volatile. An NFT loan is small relative to the floor because the lender must be able to sell the collateral if the borrower defaults."
      },
      {
        "b": "Blue-chip vs small.",
        "t": "A deep collection can borrow more."
      },
      {
        "b": "Liquidation terms.",
        "t": "A low LTV protects the lender, not the borrower."
      }
    ],
    "blocks": [
      {
        "h": "Why the LTV is low",
        "p": [
          "An NFT can take time to sell and its floor price can move sharply. The lender sets a loan-to-value ratio well below the floor, often 20 to 50 percent, so that a fall in price still leaves a margin. The loan is also short in many cases, which adds refinancing risk for the borrower."
        ],
        "table": {
          "head": [
            "Collection type",
            "Typical LTV"
          ],
          "rows": [
            [
              "Blue-chip PFP collection",
              "30-50%"
            ],
            [
              "Mid-size collection",
              "20-35%"
            ],
            [
              "New or thin collection",
              "Low or no loan"
            ],
            [
              "Rare one-of-one",
              "Peer-to-peer, negotiated"
            ],
            [
              "Longer-term loan",
              "Lower LTV or higher rate"
            ]
          ]
        }
      },
      {
        "h": "What raises the LTV",
        "p": [
          "A blue-chip collection with deep liquidity and a stable floor can support a higher LTV. A rare trait or a one-of-one may get a higher valuation from a peer-to-peer lender who knows the item. A collection with thin listings gets a much lower LTV or no offer."
        ]
      },
      {
        "h": "How to compare offers",
        "p": [
          "Compare the LTV, the interest rate, the duration and the liquidation fee together. A high LTV with a high rate is not necessarily a better deal. Check the floor oracle and the collection's trading depth."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a typical LTV for a loan against an NFT?",
        "a": "Loans against NFTs usually lend a low share of the collection's floor price, often around 20 to 50 percent, because NFTs are volatile and illiquid. Blue-chip collections can get a higher LTV than small or new ones. A peer-to-peer lender may lend more against a specific rare item or accept a lower rate. The borrower should compare the LTV with the collection's floor depth and the liquidation terms."
      },
      {
        "q": "Why can't I borrow 80 percent of the floor price?",
        "a": "A floor can fall quickly and the lender needs a margin to sell the collateral. An 80 percent loan could be underwater after a small drop."
      },
      {
        "q": "Does a higher LTV mean a better platform?",
        "a": "Not necessarily. It can mean a higher risk of liquidation for the borrower. Compare the total cost and the liquidation rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        "t": "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
        "d": "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nftfi-benddao-liquidation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Lending",
    "question": "What happens when an NFT loan on NFTfi or BendDAO is liquidated?",
    "shortQ": "When an NFT-collateral loan defaults or the LTV is breached, the lender or protocol starts a liquidation. On NFTfi the lender can take the NFT or start a short auction. On BendDAO the health factor falls below one and the NFT goes to a liquidation auction with a grace period. The borrower can repay the loan plus interest and fees before the auction ends to get the NFT back.",
    "title": "NFT Loan Liquidation: NFTfi and BendDAO | AutoCat",
    "desc": "When an NFT-collateral loan defaults or the LTV is breached, the lender or protocol starts a liquidation.",
    "keywords": "crypto nft nftfi benddao liquidation, nft lending, happens loan nftfi",
    "lede": "A liquidation sells the NFT to repay the loan. The borrower usually has a short grace period to repay and save the item.",
    "short": [
      {
        "b": "Health factor or maturity.",
        "t": "The loan is in default or under-collateralised. A liquidation sells the NFT to repay the loan."
      },
      {
        "b": "Grace period.",
        "t": "A short window to repay and keep the NFT."
      },
      {
        "b": "Auction.",
        "t": "The NFT is sold to the highest bidder."
      }
    ],
    "blocks": [
      {
        "h": "How the liquidation starts",
        "p": [
          "On a pooled platform such as BendDAO, the health factor compares the loan value with the adjusted collateral floor. If it falls below one, the NFT is eligible for liquidation. A borrower can repay the debt or add collateral before the auction, and there is usually a grace period."
        ],
        "table": {
          "head": [
            "Platform type",
            "Liquidation trigger"
          ],
          "rows": [
            [
              "NFTfi (P2P)",
              "Loan due date reached"
            ],
            [
              "BendDAO (pool)",
              "Health factor below 1"
            ],
            [
              "Arcade or other P2P",
              "Default under the loan terms"
            ],
            [
              "Auction",
              "Bid period after the trigger"
            ],
            [
              "Grace period",
              "Repay window before the sale completes"
            ]
          ]
        }
      },
      {
        "h": "The auction and the grace period",
        "p": [
          "On a peer-to-peer platform such as NFTfi, the loan has a due date. If the borrower does not repay, the lender can claim the NFT. Some loans have a refinance or an auction option. The terms are in the loan agreement."
        ]
      },
      {
        "h": "What a borrower can do",
        "p": [
          "The liquidation auction often starts at the loan price or a discount to the floor and runs for a set period. If the proceeds exceed the loan and fees, the borrower may receive the surplus; if not, the lender may take a loss. The borrower should repay early or add margin before the grace period ends."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when an NFT loan on NFTfi or BendDAO is liquidated?",
        "a": "When an NFT-collateral loan defaults or the LTV is breached, the lender or protocol starts a liquidation. On NFTfi the lender can take the NFT or start a short auction. On BendDAO the health factor falls below one and the NFT goes to a liquidation auction with a grace period. The borrower can repay the loan plus interest and fees before the auction ends to get the NFT back."
      },
      {
        "q": "Can I get my NFT back after it is sold?",
        "a": "Once the auction completes and the NFT is transferred, no. Repay before the grace period ends."
      },
      {
        "q": "What is the health factor?",
        "a": "A ratio of the adjusted floor value to the debt. A value below one means the loan is under-collateralised."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      },
      {
        "h": "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        "t": "What happens if I miss an airdrop claim deadline?",
        "d": "In most airdrops the claim window is fixed — often 90 to 180 days after launch — and unclaimed tokens after the deadline are returned to…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-rental-utility",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Utility",
    "question": "How do you rent out an NFT for gaming or membership?",
    "shortQ": "In an NFT rental, the owner lends the NFT to another user for a set period, often through a rental marketplace or a standard such as ERC-4907. The renter can use the game item or the membership benefits during the term, while the owner keeps the underlying asset. The contract records a user role with an expiry, and the owner can still sell the NFT, though the rental may survive the sale.",
    "title": "NFT Rentals for Gaming and Membership Explained | AutoCat",
    "desc": "In an NFT rental, the owner lends the NFT to another user for a set period, often through a rental marketplace or a standard such as ERC-4907.",
    "keywords": "crypto nft nft rental utility, nft utility, rent gaming membership",
    "lede": "A rental separates use from ownership. The renter can play with the NFT or use its perks, and it returns to the owner when the term ends.",
    "short": [
      {
        "b": "Use without ownership.",
        "t": "The renter gets the utility during the term. A rental separates use from ownership."
      },
      {
        "b": "ERC-4907 user role.",
        "t": "The contract records a user and an expiry."
      },
      {
        "b": "Owner keeps title.",
        "t": "The owner can sell, subject to the rental."
      }
    ],
    "blocks": [
      {
        "h": "How a rental works",
        "p": [
          "An owner deposits the NFT into a rental contract for a period and a fee. The renter pays and receives the ability to use the asset in the game or the membership system. The renter cannot transfer the NFT. When the term ends, the rental expires and the NFT can be withdrawn by the owner."
        ],
        "table": {
          "head": [
            "Role",
            "Rights"
          ],
          "rows": [
            [
              "Owner",
              "Title, can sell or withdraw after the term"
            ],
            [
              "User or renter",
              "Uses the NFT during the term"
            ],
            [
              "Rental contract",
              "Escrows the NFT and enforces the term"
            ],
            [
              "Game or platform",
              "Checks the user role and expiry"
            ]
          ]
        }
      },
      {
        "h": "The ERC-4907 standard",
        "p": [
          "ERC-4907 adds a user role with an expires timestamp to an ERC-721. The owner remains the owner, and any contract can check the user and the expiry. This lets games and membership platforms grant access without moving the token. The standard does not itself hold the NFT; a rental marketplace locks it in escrow."
        ]
      },
      {
        "h": "Risks for owners and renters",
        "p": [
          "The risks are a game that does not respect the rental standard, a renter who uses the NFT for a harmful action, a rental that survives a sale and a platform that holds the NFT. Owners should read the rental terms and the game's rules. Renters should check the expiry and the collateral."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do you rent out an NFT for gaming or membership?",
        "a": "In an NFT rental, the owner lends the NFT to another user for a set period, often through a rental marketplace or a standard such as ERC-4907. The renter can use the game item or the membership benefits during the term, while the owner keeps the underlying asset. The contract records a user role with an expiry, and the owner can still sell the NFT, though the rental may survive the sale."
      },
      {
        "q": "Can the owner sell the NFT while it is rented?",
        "a": "The owner can often sell, but the rental may still be active. The buyer takes the NFT subject to the user's term."
      },
      {
        "q": "Is renting an NFT for a game safe?",
        "a": "It depends on the game supporting the rental and the platform holding the NFT. Read the rules and check the rental expiry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-why-need-native-gas-to-claim.html",
        "t": "Why does an airdrop claim fail when I have no gas?",
        "d": "A claim is an on-chain transaction: the claim contract must be called and the token transfer recorded, which costs gas on that chain in…"
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-community-membership",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Community",
    "question": "How does an NFT work as a community membership?",
    "shortQ": "An NFT can act as a membership pass: holding a token in the collection gives access to a Discord role, a website, an event or a vote. A token-gating tool checks the wallet balance on-chain and grants the role or the content. The membership can be transferable with the NFT or bound to the wallet if the token is soulbound. The value depends on the community and the benefits, not the picture.",
    "title": "NFT Community Membership: How Token Gating Works | AutoCat",
    "desc": "An NFT can act as a membership pass: holding a token in the collection gives access to a Discord role, a website, an event or a vote.",
    "keywords": "crypto nft nft community membership, nft community, work community membership",
    "lede": "A membership NFT is a key to a community. Whoever holds the token can enter, unless the pass is bound to one wallet.",
    "short": [
      {
        "b": "Token gating.",
        "t": "A wallet holding the NFT gets access. A membership NFT is a key to a community."
      },
      {
        "b": "Transferable or soulbound.",
        "t": "The pass can be sold or tied to one wallet."
      },
      {
        "b": "Benefits decide value.",
        "t": "The community and access matter more than the art."
      }
    ],
    "blocks": [
      {
        "h": "How token gating works",
        "p": [
          "A community platform uses a token-gating tool to read the wallet's balance of the collection. On Discord, a bot assigns a role; on a website, a wallet signature gates the content. The check can be on Ethereum, Solana or another chain."
        ],
        "table": {
          "head": [
            "Model",
            "Access"
          ],
          "rows": [
            [
              "Transferable NFT",
              "Moves with the token when sold"
            ],
            [
              "Soulbound NFT",
              "Stays with the wallet; non-transferable"
            ],
            [
              "Subscription",
              "Renewed each period"
            ],
            [
              "Tiered",
              "Different collections or roles for levels"
            ],
            [
              "Holding threshold",
              "A minimum number of tokens"
            ]
          ]
        }
      },
      {
        "h": "The two transfer models",
        "p": [
          "If the NFT is transferable, the membership moves with it. A seller can lose access after selling. A soulbound or non-transferable token stays with one wallet, which is better for identity but harder to recover if the wallet is lost. Some communities use a subscription or a locked token."
        ]
      },
      {
        "h": "What to check before buying",
        "p": [
          "Check the community activity, the benefits and the contract. A community that promises a roadmap with no delivery is a risk. Look at the holder concentration and whether the team holds a large share of the supply."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an NFT work as a community membership?",
        "a": "An NFT can act as a membership pass: holding a token in the collection gives access to a Discord role, a website, an event or a vote. A token-gating tool checks the wallet balance on-chain and grants the role or the content. The membership can be transferable with the NFT or bound to the wallet if the token is soulbound. The value depends on the community and the benefits, not the picture."
      },
      {
        "q": "If I sell my membership NFT, do I lose access?",
        "a": "With a transferable NFT, yes. The new holder gets the membership."
      },
      {
        "q": "Are membership NFTs a security?",
        "a": "If the membership generates a financial return from the team's efforts, it may be treated as a security. A pure access pass is less likely to be."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?",
        "d": "Public devnet no longer serves RPC airdrops; the 410 is reported as a rate limit"
      }
    ]
  },
  {
    "slug": "crypto-nft-erc6551-token-bound-account",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Standards",
    "question": "What is ERC-6551 and how does a token-bound account work?",
    "shortQ": "ERC-6551 lets an NFT have its own smart-contract account, called a token-bound account. The account address is derived from the NFT's contract, token ID and a salt, so it is deterministic. The NFT owner controls the account and can use it to hold other tokens, NFTs or assets. When the NFT is transferred, the account and everything in it move with it. It is an ERC-6551 registry and account implementation, not a change to ERC-721.",
    "title": "ERC-6551 Token-Bound Accounts Explained | AutoCat",
    "desc": "ERC-6551 lets an NFT have its own smart-contract account, called a token-bound account. The account address is derived from the NFT's contract, token ID and a salt, so it is deterministic.",
    "keywords": "crypto nft erc6551 token bound account, nft standards, 6551 token bound",
    "lede": "ERC-6551 gives each NFT its own wallet. Whatever the wallet holds travels with the NFT when it is sold.",
    "short": [
      {
        "b": "NFT owns an account.",
        "t": "A smart account derived from the token. ERC-6551 gives each NFT its own wallet."
      },
      {
        "b": "Bundle assets.",
        "t": "The account can hold other tokens and NFTs."
      },
      {
        "b": "Moves with the token.",
        "t": "The new owner controls the account after a sale."
      }
    ],
    "blocks": [
      {
        "h": "How the account is derived",
        "p": [
          "The ERC-6551 registry creates a token-bound account using the NFT's contract address, the token ID and a salt, and a standard account implementation. The same inputs always produce the same account address. The account's control is tied to the current owner of the NFT."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "Registry",
              "Creates the account at a deterministic address"
            ],
            [
              "Account implementation",
              "The smart account code"
            ],
            [
              "NFT",
              "The token that controls the account"
            ],
            [
              "Salt",
              "Differentiates accounts for the same NFT"
            ],
            [
              "Contents",
              "Tokens and assets held by the account"
            ]
          ]
        }
      },
      {
        "h": "What the account can hold",
        "p": [
          "The account can hold ERC-20 tokens, other NFTs, memberships and even another token-bound account. A game can put a character's inventory and currency in the account. A seller who transfers the NFT also transfers the account and its contents, which makes the bundle portable."
        ]
      },
      {
        "h": "Risks and cautions",
        "p": [
          "The risks: a buyer who does not know what is in the account may be surprised by a transfer, and a scam NFT may point to a malicious account implementation. The registry lets anyone create an account for an NFT, so check the implementation. The account does not make the NFT more valuable by itself."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-6551 and how does a token-bound account work?",
        "a": "ERC-6551 lets an NFT have its own smart-contract account, called a token-bound account. The account address is derived from the NFT's contract, token ID and a salt, so it is deterministic. The NFT owner controls the account and can use it to hold other tokens, NFTs or assets. When the NFT is transferred, the account and everything in it move with it. It is an ERC-6551 registry and account implementation, not a change to ERC-721."
      },
      {
        "q": "Does the account address change if the NFT is sold?",
        "a": "No. The account address is derived from the NFT's contract and token ID. The control moves to the new owner."
      },
      {
        "q": "Can an NFT have more than one account?",
        "a": "Yes, with different salts the registry can create more than one account for the same NFT."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "Why are NFTs taxed at 28% in the US?",
        "d": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28…"
      },
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "How is the sale of an NFT taxed?",
        "d": "An NFT sale is generally a capital transaction: gain or loss equals sale proceeds minus your cost basis (mint price, purchase price, gas…"
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "How do I get a cNFT proof from DAS and transfer it?",
        "d": "Call the DAS RPC method getAssetProof with the compressed asset ID. It returns the Merkle proof, root, leaf, nodeIndex and treeId. Pass…"
      }
    ]
  },
  {
    "slug": "crypto-nft-erc6551-use-cases",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Standards",
    "question": "What are real use cases for ERC-6551 token-bound accounts?",
    "shortQ": "ERC-6551 is used to bundle assets with an NFT, to give a game character an inventory and a wallet, to create an on-chain identity with history, and to attach memberships or credentials to a collectible. A character NFT can carry its equipment, currency and achievements, and they move with the character when it is sold. The pattern is still early, and the value depends on the apps that support the account.",
    "title": "ERC-6551 Use Cases: Games, Bundles, Identity | AutoCat",
    "desc": "ERC-6551 is used to bundle assets with an NFT, to give a game character an inventory and a wallet, to create an on-chain identity with history, and to attach memberships or credentials to a…",
    "keywords": "crypto nft erc6551 use cases, nft standards, real cases 6551",
    "lede": "A token-bound account turns an NFT into a container. Its value is in what the apps and games let that container hold and do.",
    "short": [
      {
        "b": "Game inventory.",
        "t": "A character carries its items in its account. A token-bound account turns an NFT into a container."
      },
      {
        "b": "Asset bundle.",
        "t": "The NFT and its assets sell together."
      },
      {
        "b": "On-chain history.",
        "t": "An identity with transactions and credentials."
      }
    ],
    "blocks": [
      {
        "h": "The main patterns",
        "p": [
          "In a game, a character NFT's token-bound account holds its weapons, skins and currency. A player can trade the whole character with its inventory, or a guild can transfer the character and its gear together. The game reads the account to load the inventory."
        ],
        "table": {
          "head": [
            "Use case",
            "What the account holds"
          ],
          "rows": [
            [
              "Game character",
              "Equipment, currency and achievements"
            ],
            [
              "Art bundle",
              "Related collectibles and memberships"
            ],
            [
              "Identity",
              "Credentials, history and attestations"
            ],
            [
              "Music or media",
              "The NFT plus bonus content"
            ],
            [
              "Organisation membership",
              "Token-gated access passes"
            ]
          ]
        }
      },
      {
        "h": "What makes them work",
        "p": [
          "For a bundle, an NFT art piece can hold related collectibles, a membership or a share of a project. A buyer gets the account and its contents in one transfer. For identity, the account can hold a history of transactions and credentials tied to the NFT."
        ]
      },
      {
        "h": "Limits to know",
        "p": [
          "The pattern works only if the apps recognise the account and the implementation. A marketplace may list the NFT but not show the contents. The account can hold valuable assets that a buyer may not expect. The legal status of the bundle and the custody of the account are still developing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are real use cases for ERC-6551 token-bound accounts?",
        "a": "ERC-6551 is used to bundle assets with an NFT, to give a game character an inventory and a wallet, to create an on-chain identity with history, and to attach memberships or credentials to a collectible. A character NFT can carry its equipment, currency and achievements, and they move with the character when it is sold. The pattern is still early, and the value depends on the apps that support the account."
      },
      {
        "q": "Does ERC-6551 make the NFT more valuable automatically?",
        "a": "No. It is a container. The value comes from what is inside and from the apps that use it."
      },
      {
        "q": "Can I lose the assets in the account?",
        "a": "If you lose the NFT or transfer it, you lose control of the account and its contents. Keep the NFT safe."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-one-account-per-bank-realname.html",
        "t": "Why does Upbit ask for a bank account in my own name, and can I use one account at two exchanges?",
        "d": "Korean exchange law requires a real-name verified KRW account (실명확인 입출금계좌) in the customer's own name at the exchange's partner bank: KRW…"
      },
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "Why are NFTs taxed at 28% in the US?",
        "d": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28…"
      },
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "How is the sale of an NFT taxed?",
        "d": "An NFT sale is generally a capital transaction: gain or loss equals sale proceeds minus your cost basis (mint price, purchase price, gas…"
      }
    ]
  },
  {
    "slug": "crypto-nft-erc4907-rental-standard",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Standards",
    "question": "What is ERC-4907 and how does it differ from a rental contract?",
    "shortQ": "ERC-4907 is an extension of ERC-721 that adds a user role with an expiry to each token. It lets a game or a platform grant someone the right to use an NFT for a period without transferring it. The owner remains the owner and can sell the NFT; the user role gives the renter use rights until the expires timestamp. A rental marketplace can use the standard while holding the NFT in escrow, or the owner can set the user directly.",
    "title": "ERC-4907 NFT Rental Standard Explained | AutoCat",
    "desc": "ERC-4907 is an extension of ERC-721 that adds a user role with an expiry to each token. It lets a game or a platform grant someone the right to use an NFT for a period without transferring it.",
    "keywords": "crypto nft erc4907 rental standard, nft standards, 4907 differ rental",
    "lede": "ERC-4907 adds a temporary user to an NFT. It is a use right, not ownership, and it expires on its own.",
    "short": [
      {
        "b": "User and expiry.",
        "t": "Each token can have a user role with a timestamp. ERC-4907 adds a temporary user to an NFT."
      },
      {
        "b": "Owner stays owner.",
        "t": "The NFT is not transferred."
      },
      {
        "b": "Expires automatically.",
        "t": "The user loses access at the expiry."
      }
    ],
    "blocks": [
      {
        "h": "How the standard works",
        "p": [
          "ERC-4907 extends ERC-721 with setUser, userOf and userExpires. The owner or an approved operator sets a user address and an expiry time. The user can use the NFT in a compatible game or membership, but cannot transfer it or set another user."
        ],
        "table": {
          "head": [
            "Function",
            "What it does"
          ],
          "rows": [
            [
              "setUser",
              "Owner sets a user and an expiry"
            ],
            [
              "userOf",
              "Returns the current user"
            ],
            [
              "userExpires",
              "Returns the expiry time"
            ],
            [
              "Transfer",
              "The owner can still transfer the NFT"
            ],
            [
              "Rental marketplace",
              "Holds the NFT and sets the user"
            ]
          ]
        }
      },
      {
        "h": "How a marketplace uses it",
        "p": [
          "A rental marketplace can lock the NFT in a contract and, at the same time, set the user role for the renter. Or, for a membership-only rental, the owner can set the user directly without an escrow. The game checks userOf and the expiry to grant access."
        ]
      },
      {
        "h": "What it does not solve",
        "p": [
          "The standard does not enforce the rent payment, the collateral or the game's compliance. It only records the user and the expiry. A game must respect the user role, and the NFT must support the extension. A sale of the NFT does not remove the user until the expiry, so a buyer should check the current user."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-4907 and how does it differ from a rental contract?",
        "a": "ERC-4907 is an extension of ERC-721 that adds a user role with an expiry to each token. It lets a game or a platform grant someone the right to use an NFT for a period without transferring it. The owner remains the owner and can sell the NFT; the user role gives the renter use rights until the expires timestamp. A rental marketplace can use the standard while holding the NFT in escrow, or the owner can set the user directly."
      },
      {
        "q": "Can the owner cancel a rental early?",
        "a": "If the owner or the rental contract can call setUser again, it may be able to change the user. The terms of the rental decide whether early cancellation is allowed."
      },
      {
        "q": "Does ERC-4907 work for ERC-1155?",
        "a": "No. It extends ERC-721. ERC-1155 rentals use a different design or a wrapper."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs…"
      },
      {
        "h": "/qa/crypto-airdrop-official-contract-check-fake-site.html",
        "t": "How do I verify that an airdrop claim site is the official one?",
        "d": "Reach the claim page only from the project's official documentation or verified social account, then verify the contract address and chain…"
      },
      {
        "h": "/qa/crypto-bridge-approve-and-bridge-two-transactions.html",
        "t": "Why does bridging a token require two transactions — an approve and then the bridge?",
        "d": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an…"
      }
    ]
  },
  {
    "slug": "crypto-nft-lootbox-gaming-legality",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Gaming",
    "question": "Are NFT lootboxes legal?",
    "shortQ": "NFT lootboxes can be illegal gambling if the player pays to get a random item with real monetary value and the odds amount to a game of chance. The rules vary by country: some treat it as gambling and require a licence, age checks and odds disclosure; others restrict it under consumer law. Apple and Google app store rules also limit loot boxes and require odds disclosure. An NFT lootbox should show the odds, restrict minors and avoid cash-out mechanics that make it a betting product.",
    "title": "NFT Lootbox Legality: Gambling and App Store Rules | AutoCat",
    "desc": "NFT lootboxes can be illegal gambling if the player pays to get a random item with real monetary value and the odds amount to a game of chance.",
    "keywords": "crypto nft lootbox gaming legality, nft gaming, lootboxes legal",
    "lede": "A lootbox is a paid random reward. Whether it is gambling depends on the value of the prize, the chance and the local law.",
    "short": [
      {
        "b": "Chance plus payment plus value.",
        "t": "Those three factors can make it gambling. A lootbox is a paid random reward."
      },
      {
        "b": "Odds disclosure.",
        "t": "App stores and some regulators require the odds."
      },
      {
        "b": "Cash-out risk.",
        "t": "A tradeable NFT can be cashed out, which looks like betting."
      }
    ],
    "blocks": [
      {
        "h": "When a lootbox is gambling",
        "p": [
          "A lootbox sells a random outcome for money. If the prize has a real market value and can be sold or traded, regulators in several countries see it as a game of chance or a lottery. The NFT's transferability can turn a cosmetic item into a cash prize, which increases the gambling risk."
        ],
        "table": {
          "head": [
            "Factor",
            "Gambling risk"
          ],
          "rows": [
            [
              "Player pays to open",
              "Consideration"
            ],
            [
              "Random item",
              "Chance"
            ],
            [
              "Item can be sold for money",
              "Prize with value"
            ],
            [
              "No odds disclosure",
              "Consumer and app store breach"
            ],
            [
              "Age gate missing",
              "Minor protection issue"
            ],
            [
              "Free box with no cash-out",
              "Lower risk"
            ]
          ]
        }
      },
      {
        "h": "The country differences",
        "p": [
          "Belgium and the Netherlands have taken a strict view of paid lootboxes in games. Other countries apply consumer protection, advertising and age rules. In the US, state gambling laws and the FTC's consumer rules can apply. Apple and Google require odds disclosure for lootboxes in apps and prohibit some gambling features for minors."
        ]
      },
      {
        "h": "How to design one more safely",
        "p": [
          "To reduce risk, disclose the odds, avoid cash-out or a market that converts the item into money, use age gates, and separate free reward boxes from paid ones. Get local legal advice before launching a paid NFT lootbox with a secondary market."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are NFT lootboxes legal?",
        "a": "NFT lootboxes can be illegal gambling if the player pays to get a random item with real monetary value and the odds amount to a game of chance. The rules vary by country: some treat it as gambling and require a licence, age checks and odds disclosure; others restrict it under consumer law. Apple and Google app store rules also limit loot boxes and require odds disclosure. An NFT lootbox should show the odds, restrict minors and avoid cash-out mechanics that make it a betting product."
      },
      {
        "q": "Is a free NFT lootbox legal?",
        "a": "A free box has no payment, which lowers the gambling risk, but the app stores and consumer rules may still apply."
      },
      {
        "q": "Can I sell the items I win from a lootbox?",
        "a": "If the items are tradeable for money, the lootbox is more likely to be treated as gambling. Check your local law."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-web3-game-item-ownership",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Gaming",
    "question": "Do I really own an NFT game item?",
    "shortQ": "Owning an NFT game item means you own a token on the blockchain, which may represent the item. The game itself decides whether the token can be used, transferred or sold in the game. If the game's servers close or change the rules, the NFT may stay in your wallet but lose its use. A true on-chain item with an open standard and a decentralised game can be more durable, but most games are still operated by a company.",
    "title": "NFT Game Items: Ownership vs License to Use | AutoCat",
    "desc": "Owning an NFT game item means you own a token on the blockchain, which may represent the item.",
    "keywords": "crypto nft web3 game item ownership, nft gaming, really game item",
    "lede": "You own the token. Whether it stays useful depends on the game that reads it and on the operator that can change or close it.",
    "short": [
      {
        "b": "The token is yours.",
        "t": "The blockchain record belongs to your key. You own the token."
      },
      {
        "b": "The game controls use.",
        "t": "It decides if the item works or is allowed."
      },
      {
        "b": "Server shutdown risk.",
        "t": "The token can outlive the game's usefulness."
      }
    ],
    "blocks": [
      {
        "h": "What ownership covers",
        "p": [
          "An NFT game item is a token that a game's contract or server treats as an item. The holder has the private key and can transfer the token. The game may also have a licence agreement that says the player does not own the copyright or the game service."
        ],
        "table": {
          "head": [
            "Layer",
            "Who controls it"
          ],
          "rows": [
            [
              "Token ownership",
              "Your wallet key"
            ],
            [
              "Game rules and stats",
              "The developer or DAO"
            ],
            [
              "Server or client",
              "The operator"
            ],
            [
              "Marketplace",
              "The venue"
            ],
            [
              "Copyright",
              "The creator or the game"
            ]
          ]
        }
      },
      {
        "h": "What the game controls",
        "p": [
          "The game controls the item's stats, availability and whether the asset is allowed. It can ban an account, change the item's stats or shut down the servers. A game that is fully on-chain with open-source contracts and no admin override is more durable but still depends on other players and infrastructure."
        ]
      },
      {
        "h": "How to judge the risk",
        "p": [
          "Check whether the game is on-chain or just uses tokens as receipts, who holds the admin keys, whether the contracts are upgradeable and what happens if the studio closes. Read the terms of service for the licence and the transfer restrictions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I really own an NFT game item?",
        "a": "Owning an NFT game item means you own a token on the blockchain, which may represent the item. The game itself decides whether the token can be used, transferred or sold in the game. If the game's servers close or change the rules, the NFT may stay in your wallet but lose its use. A true on-chain item with an open standard and a decentralised game can be more durable, but most games are still operated by a company."
      },
      {
        "q": "If the game shuts down, is my NFT worthless?",
        "a": "It may lose its utility in that game. It could have value in a community or a compatible app, but not guaranteed."
      },
      {
        "q": "Can the game take my NFT away?",
        "a": "It cannot move the token from your wallet, but it can stop recognizing it in the game or ban the account."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-nft-onchain-game-inventory",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Gaming",
    "question": "How does an on-chain game inventory work?",
    "shortQ": "An on-chain game inventory stores the player's items as tokens, usually ERC-1155 or ERC-721 on EVM chains or SPL/Metaplex Core on Solana. The item's stats may be in the token metadata, in the program or in a separate state account. A fully on-chain game keeps the rules and the state in contracts, while a hybrid game keeps the inventory on-chain but the gameplay on a server. The player can trade items outside the game only if the game supports the transfer.",
    "title": "On-Chain Game Inventory: NFTs and Game State | AutoCat",
    "desc": "An on-chain game inventory stores the player's items as tokens, usually ERC-1155 or ERC-721 on EVM chains or SPL/Metaplex Core on Solana.",
    "keywords": "crypto nft onchain game inventory, nft gaming, chain game inventory",
    "lede": "An on-chain inventory is a set of tokens in the player's wallet. Whether the game can read and update them depends on its design.",
    "short": [
      {
        "b": "Items are tokens.",
        "t": "ERC-1155, ERC-721 or SPL assets. An on-chain inventory is a set of tokens in the player's wallet."
      },
      {
        "b": "Stats on-chain or off.",
        "t": "Metadata, program state or a server."
      },
      {
        "b": "Trade only if allowed.",
        "t": "The game decides what happens outside."
      }
    ],
    "blocks": [
      {
        "h": "The design choices",
        "p": [
          "An inventory of ERC-1155 tokens can hold many copies of the same item in one contract with a balance per ID. A unique item is an ERC-721. On Solana, an item can be a Metaplex Core asset or a Token-2022 token. The contract or the program records the owner, and the game's client reads the wallet."
        ],
        "table": {
          "head": [
            "Design",
            "Where the item lives"
          ],
          "rows": [
            [
              "Fully on-chain",
              "Token and state in the program"
            ],
            [
              "Hybrid",
              "Token on-chain, gameplay on a server"
            ],
            [
              "Fungible resource",
              "ERC-20 or an SPL balance"
            ],
            [
              "Unique item",
              "ERC-721 or Core asset"
            ],
            [
              "Off-chain receipt",
              "Token points to a database entry"
            ]
          ]
        }
      },
      {
        "h": "How stats are stored",
        "p": [
          "The item's stats can be in the token metadata (read-only fields), in a gas-heavy state account, or off-chain in the game's server. If the stats are in the metadata, changing them needs the update authority; if the game is fully on-chain, the program computes the outcome from the item data."
        ]
      },
      {
        "h": "The trade and security implications",
        "p": [
          "Trading an item outside the game can move it to a wallet the game does not support, or the game may not allow a transfer to a contract. A player should check the game's supported wallets and the item's transfer rules. An item with a hidden admin freeze can be locked."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an on-chain game inventory work?",
        "a": "An on-chain game inventory stores the player's items as tokens, usually ERC-1155 or ERC-721 on EVM chains or SPL/Metaplex Core on Solana. The item's stats may be in the token metadata, in the program or in a separate state account. A fully on-chain game keeps the rules and the state in contracts, while a hybrid game keeps the inventory on-chain but the gameplay on a server. The player can trade items outside the game only if the game supports the transfer."
      },
      {
        "q": "Can I sell an on-chain item in another game?",
        "a": "Only if the other game supports the same item standard and collection. Most games do not interoperate."
      },
      {
        "q": "Are on-chain items safe from a game ban?",
        "a": "The token stays in your wallet, but the game can refuse to recognise it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-nft-gaming-guild-scholarship",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Gaming",
    "question": "How does a gaming guild or scholarship work?",
    "shortQ": "A gaming guild or scholarship lends game NFTs to players who cannot afford them. The owner gives the player a character or items to play with, and the player shares a percentage of the earnings with the owner. The guild manages many scholars, tracks their earnings and recovers the assets when the arrangement ends. The model depends on the game's transfers and on trust between the owner and the player.",
    "title": "Play-to-Earn Guilds and Scholarship Models | AutoCat",
    "desc": "A gaming guild or scholarship lends game NFTs to players who cannot afford them. The owner gives the player a character or items to play with, and the player shares a percentage of the earnings with…",
    "keywords": "crypto nft gaming guild scholarship, nft gaming, gaming guild scholarship",
    "lede": "A guild owns the NFTs and lends them to players. The player earns in the game and shares the income with the owner.",
    "short": [
      {
        "b": "Owner lends the NFTs.",
        "t": "The guild supplies characters and items. A guild owns the NFTs and lends them to players."
      },
      {
        "b": "Player earns and shares.",
        "t": "The scholar plays and splits the rewards."
      },
      {
        "b": "Guild tracks.",
        "t": "Earnings, quotas and asset return."
      }
    ],
    "blocks": [
      {
        "h": "How a scholarship works",
        "p": [
          "A guild buys characters and items and rents them to players. The player uses the asset to earn in the game. Earnings are split, for example 70 percent to the player and 30 percent to the owner, or another ratio. The owner may set a daily quota and track the account."
        ],
        "table": {
          "head": [
            "Term",
            "Typical arrangement"
          ],
          "rows": [
            [
              "Assets",
              "The guild owns the characters and items"
            ],
            [
              "Earnings split",
              "A share for the player and the guild"
            ],
            [
              "Quota",
              "Minimum daily or weekly play"
            ],
            [
              "Management",
              "Guild tools or a manager"
            ],
            [
              "Exit",
              "Return of the assets or a buyout"
            ]
          ]
        }
      },
      {
        "h": "The economics",
        "p": [
          "The model depends on a game with transferable NFTs and a liquid token reward. When the token price falls, the earnings drop and the scholarship becomes less attractive. A guild with many scholars needs management tools and a way to recover the NFTs from a player."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks are a player who stops playing or takes the assets, a game ban, a change in the game's rules and the token's price. A scholarship should use a rental contract or a trusted manager and a clear agreement on the split, the quota and the return of the assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a gaming guild or scholarship work?",
        "a": "A gaming guild or scholarship lends game NFTs to players who cannot afford them. The owner gives the player a character or items to play with, and the player shares a percentage of the earnings with the owner. The guild manages many scholars, tracks their earnings and recovers the assets when the arrangement ends. The model depends on the game's transfers and on trust between the owner and the player."
      },
      {
        "q": "Do I own the scholar's character?",
        "a": "If you are the scholar, no. The guild owns the NFT unless the agreement says otherwise. You own your share of the earnings."
      },
      {
        "q": "Is a scholarship a security or a job?",
        "a": "It can be a service or an investment depending on the arrangement. Local employment, tax and securities law can apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-solana-cli-airdrop-rate-limit.html",
        "t": "Why does solana airdrop fail with a rate limit on devnet, and how do I get test SOL?",
        "d": "The devnet faucet behind solana airdrop limits requests per IP and per amount, so repeated calls return 429 or a rate-limit error; ask for…"
      }
    ]
  },
  {
    "slug": "crypto-nft-play-to-earn-nft-rental",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Gaming",
    "question": "How do play-to-earn NFT rentals work?",
    "shortQ": "A play-to-earn rental lets a player use an NFT they do not own for a period or a revenue share. The owner lists the NFT on a rental marketplace or a guild, and the renter plays with it. The earning token goes to the renter, who shares a portion with the owner. The rental track is based on a revenue split, and the rental standard or a contract holds the NFT and records the user for the period.",
    "title": "Play-to-Earn NFT Rentals and Revenue Share | AutoCat",
    "desc": "A play-to-earn rental lets a player use an NFT they do not own for a period or a revenue share.",
    "keywords": "crypto nft play to earn nft rental, nft gaming, play earn rentals",
    "lede": "A play-to-earn rental turns an NFT's earning power into a service. The owner gets a share, the renter gets to play.",
    "short": [
      {
        "b": "Owner lists the NFT.",
        "t": "The asset earns in a game. A play-to-earn rental turns an NFT's earning power into a service."
      },
      {
        "b": "Renter plays.",
        "t": "They receive the token and share it."
      },
      {
        "b": "Revenue split.",
        "t": "The owner's share is paid from the earnings."
      }
    ],
    "blocks": [
      {
        "h": "How the rental is set up",
        "p": [
          "The owner places the NFT into a rental contract or a guild arrangement for a set term or an open-ended period. The renter gets access to the game with the asset and agrees to share the game rewards. The platform or the owner monitors the earnings and collects the share."
        ],
        "table": {
          "head": [
            "Model",
            "How it works"
          ],
          "rows": [
            [
              "Time rental",
              "The renter pays a fee for a period"
            ],
            [
              "Revenue share",
              "The owner takes a share of the earnings"
            ],
            [
              "Hybrid",
              "A fee plus a share"
            ],
            [
              "Guild scholarship",
              "The guild owns and manages the assets"
            ],
            [
              "Collateralised rental",
              "The renter posts a deposit"
            ]
          ]
        }
      },
      {
        "h": "The revenue share",
        "p": [
          "A common split is a percentage of the earned tokens to the owner and the rest to the player. The split can be fixed or tiered by the quota. Some rentals require a deposit or a collateral from the renter. The game's terms must allow the rental or the account may be banned."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks are a game that bans transferred or rented assets, a renter who does not pay the share, a token price fall, and a contract bug. Read the game's rules on wallets and transfers before renting. Use a rental contract or a trusted manager with a record of the earnings."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do play-to-earn NFT rentals work?",
        "a": "A play-to-earn rental lets a player use an NFT they do not own for a period or a revenue share. The owner lists the NFT on a rental marketplace or a guild, and the renter plays with it. The earning token goes to the renter, who shares a portion with the owner. The rental track is based on a revenue split, and the rental standard or a contract holds the NFT and records the user for the period."
      },
      {
        "q": "Can the game ban me for renting an NFT?",
        "a": "Some games prohibit transferred or rented accounts. Check the terms before paying for a rental."
      },
      {
        "q": "How do I know the owner will not take the NFT back?",
        "a": "The NFT is in a rental contract for the term. If the owner holds the asset directly and can withdraw it, the rental is only a promise."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-restaking-points-on-points-double-count.html",
        "t": "Why do restaking and LP positions earn points on top of points?",
        "d": "Points stack because several programs reward the same capital at different layers: depositing ETH into a liquid restaking token can earn…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-erc721a-batch-mint",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Standards",
    "question": "What is ERC-721A and how does batch minting save gas?",
    "shortQ": "ERC-721A is an ERC-721 implementation designed by Azuki that mints many tokens in one transaction at a lower gas cost. Instead of writing an owner slot for every token, it writes the owner once and tracks the token ownership in a compact form, updating the owner on transfer. The ownerOf function queries the packed ownership data. It is still ERC-721 compatible for wallets and marketplaces.",
    "title": "ERC-721A Batch Minting: How It Works | AutoCat",
    "desc": "ERC-721A is an ERC-721 implementation designed by Azuki that mints many tokens in one transaction at a lower gas cost.",
    "keywords": "crypto nft erc721a batch mint, nft standards, 721a batch minting",
    "lede": "ERC-721A cuts the cost of minting a large collection by writing ownership once instead of once per token.",
    "short": [
      {
        "b": "Batch mint.",
        "t": "Many tokens are created in one transaction. ERC-721A cuts the cost of minting a large collection by writing ownership once instead of once per token."
      },
      {
        "b": "Packed ownership.",
        "t": "The owner is stored once and transferred per token."
      },
      {
        "b": "ERC-721 compatible.",
        "t": "Wallets and marketplaces still treat it as ERC-721."
      }
    ],
    "blocks": [
      {
        "h": "How ERC-721A saves gas",
        "p": [
          "A naive ERC-721 mint writes a storage slot for each token, which costs gas per token. ERC-721A writes one owner slot for the whole batch and assumes the tokens in the range belong to the minter until they are transferred. On a transfer it writes the individual owner slot for the moved token."
        ],
        "table": {
          "head": [
            "Mint method",
            "Gas per token"
          ],
          "rows": [
            [
              "Standard ERC-721 one by one",
              "Higher"
            ],
            [
              "ERC-721A batch",
              "Lower per item"
            ],
            [
              "ERC-1155 edition",
              "Low per edition"
            ],
            [
              "Compressed or off-chain",
              "Lowest"
            ]
          ]
        }
      },
      {
        "h": "What changes in the contract",
        "p": [
          "The ownerOf and balanceOf functions infer the owner from the packed data. The standard supports a batch mint and the usual transfer and approval functions. The metadata for each token still needs to be stored or referenced through a URI."
        ]
      },
      {
        "h": "When to use it",
        "p": [
          "It is a good fit for a large PFP collection with a public mint or a batch airdrop. For a single unique artwork or a contract with custom ownership logic, a simple ERC-721 may be clearer. The contract's audit should cover the ERC-721A implementation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-721A and how does batch minting save gas?",
        "a": "ERC-721A is an ERC-721 implementation designed by Azuki that mints many tokens in one transaction at a lower gas cost. Instead of writing an owner slot for every token, it writes the owner once and tracks the token ownership in a compact form, updating the owner on transfer. The ownerOf function queries the packed ownership data. It is still ERC-721 compatible for wallets and marketplaces."
      },
      {
        "q": "Is ERC-721A safe to use?",
        "a": "The implementation is widely used, but it has had bugs found in the past. Use a recent audited version and test the ownership logic."
      },
      {
        "q": "Does ERC-721A change how I transfer an NFT?",
        "a": "No. The transfer functions are ERC-721 compatible. The owner slot is updated on transfer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/solana-airdrop-token-many-wallets-batch.html",
        "t": "How do I airdrop an SPL token to hundreds or thousands of Solana wallets?",
        "d": "Build one transaction per batch with many TransferChecked instructions (roughly 20–30 recipients per transaction to stay under the…"
      }
    ]
  },
  {
    "slug": "crypto-nft-erc1155-editions",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Standards",
    "question": "How do ERC-1155 editions work?",
    "shortQ": "An ERC-1155 edition is one token ID with a supply above one, so multiple buyers hold copies of the same piece. The contract tracks a balance per address and token ID and supports batch transfers. Creators use editions for open editions, limited drops and game items. The price and the supply can be set in the contract, and each copy has the same metadata unless the creator uses a different ID for a variant.",
    "title": "ERC-1155 Editions: Multiple Copies in One Contract | AutoCat",
    "desc": "An ERC-1155 edition is one token ID with a supply above one, so multiple buyers hold copies of the same piece.",
    "keywords": "crypto nft erc1155 editions, nft standards, 1155 editions work",
    "lede": "An edition is a token ID with many copies. ERC-1155 lets one contract hold several editions and game items together.",
    "short": [
      {
        "b": "One ID, many copies.",
        "t": "The contract tracks a balance per holder. An edition is a token ID with many copies."
      },
      {
        "b": "Batch transfers.",
        "t": "Several tokens move in one transaction."
      },
      {
        "b": "Several editions in one contract.",
        "t": "A creator can run a series."
      }
    ],
    "blocks": [
      {
        "h": "How the edition works",
        "p": [
          "In an ERC-1155 contract, each token ID has a total supply and a balance for each holder. An open edition mints copies while a window is open. A limited edition caps the supply at a set number. The creator can set a price, a mint limit per wallet and a time window."
        ],
        "table": {
          "head": [
            "Edition type",
            "Supply"
          ],
          "rows": [
            [
              "Open edition",
              "Unlimited during the window"
            ],
            [
              "Limited edition",
              "Capped at a set number"
            ],
            [
              "1-of-1",
              "One copy; a unique edition"
            ],
            [
              "Tiered edition",
              "Different IDs for levels"
            ],
            [
              "Game item",
              "Many copies, often 1155"
            ]
          ]
        }
      },
      {
        "h": "Metadata and rarity",
        "p": [
          "All copies of the same ID share the same metadata URI, so they look the same. A variant or a different trait needs a different token ID. Some creators use a batch of IDs for a series and let buyers choose. The contract can also allow a burn to redeem a physical or digital item."
        ]
      },
      {
        "h": "When to use editions",
        "p": [
          "Editions are useful for a large audience, a low price and a simple sale. They are less suitable for a unique artwork. Check the supply cap, the mint window, the per-wallet limit and the metadata storage."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do ERC-1155 editions work?",
        "a": "An ERC-1155 edition is one token ID with a supply above one, so multiple buyers hold copies of the same piece. The contract tracks a balance per address and token ID and supports batch transfers. Creators use editions for open editions, limited drops and game items. The price and the supply can be set in the contract, and each copy has the same metadata unless the creator uses a different ID for a variant."
      },
      {
        "q": "Can I tell which copy number I have?",
        "a": "The contract tracks the balance, not the copy number. A serial number may be in the metadata or in a separate token ID."
      },
      {
        "q": "Can the creator mint more copies later?",
        "a": "Only if the contract allows it. Check whether the supply is capped or the mint function is open to the owner."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-seaport-signature-phishing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Security",
    "question": "How can a Seaport signature be abused to steal an NFT?",
    "shortQ": "Seaport is an open-source marketplace contract used by OpenSea and other venues. To list or offer an NFT, a user signs an order with the terms: the offer, the consideration, the price, the expiry and a nonce. A phishing site can ask the user to sign a Seaport order that sells the NFT for almost nothing, or to approve a contract that then moves the asset. The signature is valid until it is cancelled or the nonce changes.",
    "title": "Seaport Signature Phishing: How to Stay Safe | AutoCat",
    "desc": "Seaport is an open-source marketplace contract used by OpenSea and other venues. To list or offer an NFT, a user signs an order with the terms: the offer, the consideration, the price, the expiry…",
    "keywords": "crypto nft seaport signature phishing, nft security, seaport signature abused",
    "lede": "A Seaport listing is a signed order. If the order says sell for a dollar, that is what the contract will do.",
    "short": [
      {
        "b": "Signed order, not a click.",
        "t": "The wallet shows the terms of the trade. A Seaport listing is a signed order."
      },
      {
        "b": "Phishing changes the terms.",
        "t": "A fake site asks for a low-price order."
      },
      {
        "b": "Cancel and revoke.",
        "t": "Cancel orders and approvals after a slip."
      }
    ],
    "blocks": [
      {
        "h": "What a Seaport order contains",
        "p": [
          "Seaport orders contain the offerer, the offered items (the NFT), the consideration (the payment and fees), the start and end time, a salt, a counter and a zone. The contract validates the signature and the counter, then executes the swap. A marketplace shows a human-readable summary of the order."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning"
          ],
          "rows": [
            [
              "Offerer",
              "The wallet selling the NFT"
            ],
            [
              "Offer",
              "The NFT and token ID"
            ],
            [
              "Consideration",
              "The price and the fees the seller receives"
            ],
            [
              "Start and end",
              "The order validity window"
            ],
            [
              "Salt",
              "A unique value for the order"
            ],
            [
              "Counter",
              "A per-user value that cancels old orders"
            ]
          ]
        }
      },
      {
        "h": "How the phishing works",
        "p": [
          "A phishing site can display a fake listing form but send a wallet request with a different price or a different token ID. The user sees a signature request and approves it. The attacker then fills the order and buys the NFT for almost nothing. A signature over an approval or a permit can give broader access."
        ]
      },
      {
        "h": "What to do if you signed",
        "p": [
          "If you suspect a malicious signature, cancel the order on the marketplace, bump the counter or revoke approvals for the NFT and the token. Use a hardware wallet with a clear display, check the site domain and read the order. Never sign a request you do not understand."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a Seaport signature be abused to steal an NFT?",
        "a": "Seaport is an open-source marketplace contract used by OpenSea and other venues. To list or offer an NFT, a user signs an order with the terms: the offer, the consideration, the price, the expiry and a nonce. A phishing site can ask the user to sign a Seaport order that sells the NFT for almost nothing, or to approve a contract that then moves the asset. The signature is valid until it is cancelled or the nonce changes."
      },
      {
        "q": "Does cancelling a listing on OpenSea cancel a Seaport order?",
        "a": "Some orders are cancelled on-chain through the counter or the order's cancel function. A signed order can be filled until it is cancelled or expires."
      },
      {
        "q": "Is approving a marketplace contract safe?",
        "a": "A well-known marketplace contract is normal. A phishing contract with the same name is not. Check the contract address and revoke old approvals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-permit2-signature-phishing.html",
        "t": "What is a malicious Permit2 signature, and how do I recognise one?",
        "d": "Permit2 is Uniswap's token-approval contract that lets an approval be granted by an off-chain signature instead of a gas transaction: a…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-scam-telegram-airdrop-connect-wallet-sign.html",
        "t": "Is a Telegram airdrop that asks me to connect my wallet and sign a message a scam?",
        "d": "Almost always: a real airdrop does not ask you to connect a wallet and sign from a Telegram link — the 'claim' page is a drainer that…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-marketplace-account-hijack",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Security",
    "question": "How do NFT marketplace accounts get hijacked?",
    "shortQ": "A marketplace account is usually controlled through a wallet signature or an email login. An attacker can hijack it with a phishing signature, a compromised email, a SIM swap or a fake support page. The attacker may list the victim's NFTs at a low price and buy them. Protect the account with a hardware wallet, a unique email, two-factor authentication and a check of the active sessions and listings.",
    "title": "NFT Marketplace Account Hijacking and Recovery | AutoCat",
    "desc": "A marketplace account is usually controlled through a wallet signature or an email login. An attacker can hijack it with a phishing signature, a compromised email, a SIM swap or a fake support page.",
    "keywords": "crypto nft nft marketplace account hijack, nft security, marketplace accounts hijacked",
    "lede": "An account hijack is a login or signature takeover. The attacker then acts as you in your own marketplace account.",
    "short": [
      {
        "b": "Phishing signature.",
        "t": "A fake login or approval drains the wallet. An account hijack is a login or signature takeover."
      },
      {
        "b": "Email or SIM takeover.",
        "t": "The account recovery is used against you."
      },
      {
        "b": "Low-price listing.",
        "t": "The attacker buys your NFTs cheaply."
      }
    ],
    "blocks": [
      {
        "h": "Common attack routes",
        "p": [
          "Marketplaces use a wallet signature for login and for approvals, and some also use an email or a social login. A phishing page can harvest the signature or the password. A SIM swap can receive the two-factor SMS. A fake support account can ask for a code or a wallet connection."
        ],
        "table": {
          "head": [
            "Attack",
            "Sign"
          ],
          "rows": [
            [
              "Phishing login",
              "Fake marketplace domain"
            ],
            [
              "SIM swap",
              "SMS two-factor stops working"
            ],
            [
              "Malicious approval",
              "A contract with unlimited transfer"
            ],
            [
              "Fake support",
              "A DM asking for a code"
            ],
            [
              "Email breach",
              "Password reset or new device"
            ]
          ]
        }
      },
      {
        "h": "What the attacker does",
        "p": [
          "Once inside, the attacker can transfer the NFTs, list them at a low price and buy them from another wallet, or set an offer that reveals the owner's address. The victim may see a sale notification for an item they did not intend to sell."
        ]
      },
      {
        "h": "Recovery and prevention",
        "p": [
          "Check the active sessions, connected apps and listed items. Use a hardware wallet and revoke approvals. Turn on two-factor authentication with an app rather than SMS. Use a separate email for crypto. If a marketplace account is compromised, contact the official support through the marketplace's site, not a message from a DM."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do NFT marketplace accounts get hijacked?",
        "a": "A marketplace account is usually controlled through a wallet signature or an email login. An attacker can hijack it with a phishing signature, a compromised email, a SIM swap or a fake support page. The attacker may list the victim's NFTs at a low price and buy them. Protect the account with a hardware wallet, a unique email, two-factor authentication and a check of the active sessions and listings."
      },
      {
        "q": "Can the marketplace reverse a sale?",
        "a": "A completed on-chain sale is final. The marketplace can freeze an account but cannot return the NFT."
      },
      {
        "q": "What should I do first after a hijack?",
        "a": "Revoke the approvals, transfer the remaining NFTs to a safe wallet, change the email password and tell the marketplace's official support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "How is the sale of an NFT taxed?",
        "d": "An NFT sale is generally a capital transaction: gain or loss equals sale proceeds minus your cost basis (mint price, purchase price, gas…"
      },
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "Why are NFTs taxed at 28% in the US?",
        "d": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28…"
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-proof-retrieve.html",
        "t": "How do I get a cNFT proof from DAS and transfer it?",
        "d": "Call the DAS RPC method getAssetProof with the compressed asset ID. It returns the Merkle proof, root, leaf, nodeIndex and treeId. Pass…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-escrow-smart-contract-risk",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Marketplaces",
    "question": "What are the risks of an NFT escrow or trade contract?",
    "shortQ": "An NFT escrow contract holds the NFT or the payment while two parties complete a trade. The risk is in the contract: a bug, an admin who can withdraw the asset, a price oracle error or a counterparty who never delivers. A peer-to-peer trade needs to approve the contract and trust its code. Use an audited escrow or a well-known marketplace, and check who can cancel or withdraw.",
    "title": "NFT Escrow and OTC Trade Contract Risks | AutoCat",
    "desc": "An NFT escrow contract holds the NFT or the payment while two parties complete a trade. The risk is in the contract: a bug, an admin who can withdraw the asset, a price oracle error or a…",
    "keywords": "crypto nft nft escrow smart contract risk, nft marketplaces, risks escrow trade",
    "lede": "An escrow holds one side of the trade. If the contract lets the other side or the owner take it, the escrow is not protection.",
    "short": [
      {
        "b": "Holds the asset or funds.",
        "t": "The contract keeps the item until the other side pays. An escrow holds one side of the trade."
      },
      {
        "b": "Code is the guarantee.",
        "t": "A bug or admin can break the trade."
      },
      {
        "b": "Use an audited contract.",
        "t": "Read who can withdraw or cancel."
      }
    ],
    "blocks": [
      {
        "h": "How an OTC trade escrow works",
        "p": [
          "In an over-the-counter NFT trade, one party deposits the NFT and the other deposits the payment into an escrow contract. When both sides are funded, the contract releases the NFT to the buyer and the money to the seller, or cancels and refunds if the terms are not met."
        ],
        "table": {
          "head": [
            "Risk",
            "What to check"
          ],
          "rows": [
            [
              "Admin withdraw",
              "Is there an owner function"
            ],
            [
              "Unlimited approval",
              "Can the contract move other assets"
            ],
            [
              "Cancellation",
              "Who can cancel and when"
            ],
            [
              "Price source",
              "How the payment amount is set"
            ],
            [
              "Audit",
              "A third-party audit of the contract"
            ],
            [
              "Domain",
              "The official website and contract address"
            ]
          ]
        }
      },
      {
        "h": "The main contract risks",
        "p": [
          "The risks are a contract bug, an owner or admin who can withdraw the funds, a price feed that is wrong, a trade that can be cancelled while the other side is committed, and an approval that gives the contract unlimited access. A fake escrow site can simply take the NFT."
        ]
      },
      {
        "h": "How to trade more safely",
        "p": [
          "Use a known audited escrow or a marketplace escrow, verify the contract address and read the functions. For a high-value trade, use a platform with a reputation and a dispute process. Do not send the NFT to a contract you found in a DM."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the risks of an NFT escrow or trade contract?",
        "a": "An NFT escrow contract holds the NFT or the payment while two parties complete a trade. The risk is in the contract: a bug, an admin who can withdraw the asset, a price oracle error or a counterparty who never delivers. A peer-to-peer trade needs to approve the contract and trust its code. Use an audited escrow or a well-known marketplace, and check who can cancel or withdraw."
      },
      {
        "q": "Is an escrow contract better than a direct transfer?",
        "a": "It can be safer for a peer-to-peer trade because neither side moves first. It is only as good as the code and the operator."
      },
      {
        "q": "Can a contract be upgraded after I deposit?",
        "a": "Check whether the escrow is upgradeable and who holds the admin. An upgradeable contract can change the rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-sms-2fa-exchange-risk.html",
        "t": "Is SMS 2FA safe for a crypto exchange account?",
        "d": "SMS codes are better than a password alone but the weakest second factor: a SIM swap, a message intercepted or a phishing page that relays…"
      },
      {
        "h": "/qa/crypto-airdrop-testnet-sybil-farming-risk.html",
        "t": "Can testnet activity get me an airdrop, and does sybil filtering apply there too?",
        "d": "Some projects reward testnet participants, but testnet activity is usually a small or capped part of an allocation and it is filtered for…"
      },
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      }
    ]
  },
  {
    "slug": "crypto-nft-stolen-nft-not-recoverable",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Security",
    "question": "Can a stolen NFT be recovered?",
    "shortQ": "A stolen NFT is usually not recoverable once it reaches a new wallet, because a blockchain transaction is final and the new holder can be a buyer who did not know it was stolen. Recovery depends on the attacker being identified, a marketplace blocking the asset, a court order or the attacker returning it. Report the theft, mark the NFT, warn marketplaces and keep the evidence, but do not expect a refund.",
    "title": "Can a Stolen NFT Be Recovered? | AutoCat",
    "desc": "A stolen NFT is usually not recoverable once it reaches a new wallet, because a blockchain transaction is final and the new holder can be a buyer who did not know it was stolen.",
    "keywords": "crypto nft stolen nft not recoverable, nft security, stolen recovered",
    "lede": "A transfer on-chain is final. Unless the thief, a marketplace or a court steps in, the token stays where it went.",
    "short": [
      {
        "b": "Transfers are final.",
        "t": "There is no chargeback on-chain. A transfer on-chain is final."
      },
      {
        "b": "Blocklists help.",
        "t": "Marketplaces can flag a stolen token."
      },
      {
        "b": "Evidence matters.",
        "t": "A police report and the wallet trail."
      }
    ],
    "blocks": [
      {
        "h": "Why recovery is rare",
        "p": [
          "An NFT transfer is a signed transaction on the blockchain. There is no central authority to reverse it. The recipient may be the thief or an innocent buyer who bought through a marketplace. To recover the token, you need the holder to send it back or a legal order against them."
        ],
        "table": {
          "head": [
            "Route",
            "Likely result"
          ],
          "rows": [
            [
              "Ask the holder",
              "Works only if the thief or buyer returns it"
            ],
            [
              "Marketplace flag",
              "Blocks trading; may not return the token"
            ],
            [
              "Exchange freeze",
              "If the NFT was deposited to an exchange"
            ],
            [
              "Police report",
              "Evidence for a trace and a freeze"
            ],
            [
              "Legal action",
              "Possible but slow and expensive"
            ],
            [
              "Recovery service",
              "High scam risk"
            ]
          ]
        }
      },
      {
        "h": "What you can do",
        "p": [
          "Report the theft to the police, the marketplace and the collection's team. Some marketplaces have a stolen-token flag that blocks trading in the item. Analytics can trace the wallet to an exchange, and a law enforcement request can freeze the account. A white-hat negotiator sometimes recovers part of a stolen asset for a fee, but the fee can be large and the promise is uncertain."
        ]
      },
      {
        "h": "What not to do",
        "p": [
          "Do not pay a 'recovery service' upfront or share your seed phrase. Be careful of a second scam that offers to recover the NFT. Preserve the transaction hashes, wallet addresses and screenshots."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a stolen NFT be recovered?",
        "a": "A stolen NFT is usually not recoverable once it reaches a new wallet, because a blockchain transaction is final and the new holder can be a buyer who did not know it was stolen. Recovery depends on the attacker being identified, a marketplace blocking the asset, a court order or the attacker returning it. Report the theft, mark the NFT, warn marketplaces and keep the evidence, but do not expect a refund."
      },
      {
        "q": "Can OpenSea or Magic Eden reverse a stolen NFT sale?",
        "a": "No. They can flag a token but cannot reverse an on-chain transfer. They may block a marketplace sale of a reported item."
      },
      {
        "q": "Is a stolen NFT worth anything?",
        "a": "It may be flagged and hard to sell on major marketplaces, but the token still exists and a buyer could ignore the flag. Treat it as low value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-sec-leaked-api-key-response.html",
        "t": "My exchange API key leaked — what do I do first, and can funds be stolen?",
        "d": "Delete the key in the exchange's API Management immediately — a leaked key is only the API key, so if withdrawals were never enabled and…"
      }
    ]
  },
  {
    "slug": "crypto-nft-stolen-nft-marketplace-blocklist",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Security",
    "question": "How do marketplaces block a stolen NFT?",
    "shortQ": "Marketplaces maintain a list of reported stolen NFTs and may block trading of those items in their interface. The list is based on a report from the owner with evidence such as the theft transaction, the police report and the wallet trail. A blocklist does not change the blockchain; it only stops the venue from displaying or settling a sale. A flagged NFT may still trade on a venue that does not use the list.",
    "title": "Stolen NFT Blocklists on Marketplaces | AutoCat",
    "desc": "Marketplaces maintain a list of reported stolen NFTs and may block trading of those items in their interface.",
    "keywords": "crypto nft stolen nft marketplace blocklist, nft security, marketplaces block stolen",
    "lede": "A stolen-token flag is a marketplace policy, not a blockchain rule. It stops a sale on that venue; it cannot move the token.",
    "short": [
      {
        "b": "Report with evidence.",
        "t": "The theft transaction and ownership proof. A stolen-token flag is a marketplace policy, not a blockchain rule."
      },
      {
        "b": "Venue flags the token.",
        "t": "Its interface blocks a sale."
      },
      {
        "b": "Other venues may differ.",
        "t": "The flag is not universal."
      }
    ],
    "blocks": [
      {
        "h": "How the flag works",
        "p": [
          "A marketplace can mark a token as stolen in its own database. Its listing page shows a warning and it may disable the buy button. The token's owner on-chain does not change. Some marketplaces share a blocklist or a signal with partners."
        ],
        "table": {
          "head": [
            "Step",
            "Where"
          ],
          "rows": [
            [
              "Report",
              "The marketplace's support or report form"
            ],
            [
              "Evidence",
              "Transaction hash, wallet, police report"
            ],
            [
              "Flag",
              "The venue's internal list"
            ],
            [
              "Effect",
              "Blocks the sale in that venue"
            ],
            [
              "Limit",
              "Does not change the token or other venues"
            ]
          ]
        }
      },
      {
        "h": "What a report needs",
        "p": [
          "The report should include the theft transaction, the wallet that held the NFT, the theft date, a police report if available and any evidence that the reporter is the owner. A false report can get the venue involved in a dispute."
        ]
      },
      {
        "h": "The limits",
        "p": [
          "A flagged token can still be transferred on-chain and sold on a venue that ignores the flag. The flag is a deterrent, not a reversal. A buyer should check the token's history and the marketplace warning before buying a cheap NFT."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do marketplaces block a stolen NFT?",
        "a": "Marketplaces maintain a list of reported stolen NFTs and may block trading of those items in their interface. The list is based on a report from the owner with evidence such as the theft transaction, the police report and the wallet trail. A blocklist does not change the blockchain; it only stops the venue from displaying or settling a sale. A flagged NFT may still trade on a venue that does not use the list."
      },
      {
        "q": "Will a flag recover my NFT?",
        "a": "No. It may make the NFT harder to sell and deter the thief, but the token stays with the holder."
      },
      {
        "q": "Can a buyer accidentally buy a flagged NFT?",
        "a": "Some venues allow it if the flag is not shared. A buyer should look at the price, the history and any warning."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-snapshot-block-timing-check.html",
        "t": "At which block is an airdrop snapshot taken, and how do I check if I was included?",
        "d": "A snapshot is taken at a specific block height (or timestamp) published by the project, and eligibility depends on what your wallet held…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-copyright-license-rights",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Legal",
    "question": "Do I own the copyright when I buy an NFT?",
    "shortQ": "Buying an NFT usually gives you ownership of the token, not the copyright in the artwork. The creator keeps the copyright unless the sale agreement transfers it. The token's terms or licence may give the holder a limited right to display or commercialise the image. Read the licence: some collections grant a broad commercial licence to the holder, while others only allow personal use.",
    "title": "NFT Copyright vs Ownership: What You Get | AutoCat",
    "desc": "Buying an NFT usually gives you ownership of the token, not the copyright in the artwork. The creator keeps the copyright unless the sale agreement transfers it.",
    "keywords": "crypto nft nft copyright license rights, nft legal, copyright",
    "lede": "The NFT is a token; the copyright is a separate legal right. A purchase usually licenses the art, it does not sell the copyright.",
    "short": [
      {
        "b": "Token ownership.",
        "t": "You own the NFT record on-chain. The NFT is a token; the copyright is a separate legal right."
      },
      {
        "b": "Copyright stays with the artist.",
        "t": "Unless the agreement assigns it."
      },
      {
        "b": "Licence terms.",
        "t": "What you may display or commercialise."
      }
    ],
    "blocks": [
      {
        "h": "What the law says",
        "p": [
          "Copyright is the right to reproduce, distribute and display a creative work. It is separate from the token. A sale of an NFT transfers the token; copyright remains with the artist or the company unless a written agreement assigns it. A licence can grant the holder specific rights."
        ],
        "table": {
          "head": [
            "Right",
            "Who has it"
          ],
          "rows": [
            [
              "The token",
              "The NFT holder"
            ],
            [
              "The artwork copyright",
              "The creator, unless assigned"
            ],
            [
              "Display licence",
              "As set by the collection's terms"
            ],
            [
              "Commercial use",
              "Only if the licence allows"
            ],
            [
              "Trademark",
              "The project or its owner"
            ],
            [
              "Physical artwork",
              "Only if included in the sale"
            ]
          ]
        }
      },
      {
        "h": "The licence terms to read",
        "p": [
          "Read the licence in the collection's terms or the contract's metadata. Some projects give a worldwide, royalty-free licence for personal use; some give a broad commercial right; others use a public licence such as CC0 or a custom brand licence. The licence may be revocable or limited to the holder at a particular time."
        ]
      },
      {
        "h": "Common disputes",
        "p": [
          "Disputes arise when a holder uses the art commercially beyond the licence, or when a project claims a trademark and tries to stop holders. A trademark and a copyright are separate. For a high-value brand use, get legal advice."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I own the copyright when I buy an NFT?",
        "a": "Buying an NFT usually gives you ownership of the token, not the copyright in the artwork. The creator keeps the copyright unless the sale agreement transfers it. The token's terms or licence may give the holder a limited right to display or commercialise the image. Read the licence: some collections grant a broad commercial licence to the holder, while others only allow personal use."
      },
      {
        "q": "Can I use my NFT as a brand or a company logo?",
        "a": "Only if the licence allows commercial use. Many collections limit commercial rights or tie them to a trademark."
      },
      {
        "q": "If the artist sells the copyright later, does my licence remain?",
        "a": "It depends on the licence. A non-exclusive licence usually continues; an exclusive assignment may affect it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "Why are NFTs taxed at 28% in the US?",
        "d": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28…"
      },
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "How is the sale of an NFT taxed?",
        "d": "An NFT sale is generally a capital transaction: gain or loss equals sale proceeds minus your cost basis (mint price, purchase price, gas…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      }
    ]
  },
  {
    "slug": "crypto-nft-pfp-ip-ownership",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Legal",
    "question": "What rights do I get when I buy a PFP (profile picture) NFT?",
    "shortQ": "A PFP NFT usually gives the holder the token and a licence to display the image and use it as a profile picture. Commercial rights depend on the collection's terms: some projects grant a full commercial licence for the holder's specific NFT, while others allow only personal use or a limited brand use. The artist or the company generally keeps the copyright, and the use right may end if the NFT is sold.",
    "title": "PFP NFT Rights: What Holders Can Do | AutoCat",
    "desc": "A PFP NFT usually gives the holder the token and a licence to display the image and use it as a profile picture.",
    "keywords": "crypto nft pfp ip ownership, nft legal, rights profile picture",
    "lede": "A PFP purchase is a licence to show that one image as you. Commercial rights depend on the small print.",
    "short": [
      {
        "b": "Display rights.",
        "t": "Use the image as a profile picture and online. A PFP purchase is a licence to show that one image as you."
      },
      {
        "b": "Commercial rights vary.",
        "t": "Check whether the licence allows a business."
      },
      {
        "b": "Rights may follow the token.",
        "t": "A sale may transfer the licence."
      }
    ],
    "blocks": [
      {
        "h": "The typical licence",
        "p": [
          "A PFP collection's terms often give the holder a limited licence to use the image for personal, non-commercial purposes. Some projects grant a broader commercial licence for the holder's individual NFT, letting them make merchandise or a brand. Others keep all commercial rights and allow only display."
        ],
        "table": {
          "head": [
            "Use",
            "Typical permission"
          ],
          "rows": [
            [
              "Profile picture and personal display",
              "Usually allowed"
            ],
            [
              "Merchandise or a business brand",
              "Only with a commercial licence"
            ],
            [
              "Using another holder's NFT",
              "Not allowed"
            ],
            [
              "Derivative art collection",
              "Usually infringes copyright"
            ],
            [
              "Trademark use",
              "Separate; check the project's terms"
            ],
            [
              "Reselling the NFT",
              "The licence moves with the token or ends"
            ]
          ]
        }
      },
      {
        "h": "What you can and cannot do",
        "p": [
          "You cannot usually use other people's NFTs from the collection, claim the collection's trademark or copy the artwork for a new collection. A derivative that is based on the art can infringe the copyright. The licence may terminate if you sell the NFT or if the project changes the terms."
        ]
      },
      {
        "h": "How to check",
        "p": [
          "Read the collection's licence page or the metadata. Look for the words 'commercial', 'exclusive', 'revocable' and 'worldwide'. If the project uses a CC0 public licence, the art can be used freely by anyone. A trademark is separate from the copyright licence."
        ]
      }
    ],
    "faq": [
      {
        "q": "What rights do I get when I buy a PFP (profile picture) NFT?",
        "a": "A PFP NFT usually gives the holder the token and a licence to display the image and use it as a profile picture. Commercial rights depend on the collection's terms: some projects grant a full commercial licence for the holder's specific NFT, while others allow only personal use or a limited brand use. The artist or the company generally keeps the copyright, and the use right may end if the NFT is sold."
      },
      {
        "q": "Can I sell merchandise with my PFP?",
        "a": "Only if the licence allows commercial use. Many collections grant it for the individual NFT; others do not."
      },
      {
        "q": "If the project uses CC0, can anyone use my NFT?",
        "a": "Yes. CC0 places the work in the public domain, so anyone can use the art, including commercially."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-issuer-bankruptcy-redemption-rights.html",
        "t": "What happens to my USDC or USDT if the issuer goes bankrupt or is shut down?",
        "d": "Your stablecoin is a claim on the issuer's reserves, so what happens depends on the legal structure: in a bankruptcy or resolution…"
      },
      {
        "h": "/qa/crypto-sec-malicious-usb-device-crypto.html",
        "t": "Someone gave me a USB drive or a hardware wallet — could it steal my crypto?",
        "d": "Yes: a USB device can act as a keyboard and type commands into your computer (BadUSB), install malware or pretend to be a wallet — 'free'…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-domain-ens",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Domains",
    "question": "How do ENS domain NFTs work?",
    "shortQ": "An ENS name is an NFT on Ethereum that represents a name such as yourname.eth. The holder can set it to point to a wallet address, a website or other records. The name is registered for a period and must be renewed; if it expires, anyone can register it again. The NFT can be transferred or sold, and the records move with the name.",
    "title": "ENS Domains as NFTs: Ownership and Renewal | AutoCat",
    "desc": "eth. The holder can set it to point to a wallet address, a website or other records. The name is registered for a period and must be renewed; if it expires, anyone can register it again.",
    "keywords": "crypto nft nft domain ens, nft domains, domain nfts work",
    "lede": "An ENS name is an NFT that resolves to an address. It is yours for the registration period and needs renewal.",
    "short": [
      {
        "b": "Name as an NFT.",
        "t": "ERC-721 token on Ethereum. An ENS name is an NFT that resolves to an address."
      },
      {
        "b": "Records point to your wallet.",
        "t": "Address, website and social links."
      },
      {
        "b": "Renew or lose it.",
        "t": "An expired name can be taken by anyone."
      }
    ],
    "blocks": [
      {
        "h": "How ENS works",
        "p": [
          "The Ethereum Name Service maps a name like alice.eth to a resolver contract that stores records: an ETH address, a Bitcoin address, a website, an avatar and text records. The name itself is an ERC-721 token. When a wallet or an app looks up the name, it reads the resolver and shows the address."
        ],
        "table": {
          "head": [
            "Record",
            "What it shows"
          ],
          "rows": [
            [
              "ETH address",
              "The main wallet"
            ],
            [
              "Other addresses",
              "BTC and others"
            ],
            [
              "Website and avatar",
              "Profile data"
            ],
            [
              "Text records",
              "Social handles and notes"
            ],
            [
              "Resolver",
              "The contract that stores records"
            ],
            [
              "Expiry",
              "Renewal date"
            ]
          ]
        }
      },
      {
        "h": "Registration and renewal",
        "p": [
          "A registration lasts for a period, priced by the length of the name and the number of years. The holder renews before the expiry. After a grace period, an expired name can be registered by someone else. Subdomains can be created under a name by the owner."
        ]
      },
      {
        "h": "Security and common mistakes",
        "p": [
          "The main risks are a phishing site asking for a name transfer, a resolver set to a malicious contract, and an expired name being bought by an attacker. Check the resolver and the address records on the ENS app. Use a hardware wallet for a valuable name and renew it early."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do ENS domain NFTs work?",
        "a": "An ENS name is an NFT on Ethereum that represents a name such as yourname.eth. The holder can set it to point to a wallet address, a website or other records. The name is registered for a period and must be renewed; if it expires, anyone can register it again. The NFT can be transferred or sold, and the records move with the name."
      },
      {
        "q": "What happens if my ENS name expires?",
        "a": "After a grace period, anyone can register it. Your records may be changed by the new owner, and people sending to the name could send to the wrong address."
      },
      {
        "q": "Can I sell my ENS name?",
        "a": "Yes. The name is an NFT and can be listed on a marketplace or transferred. The buyer gets the records and the name."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-punycode-homoglyph-domain-lookalike.html",
        "t": "How can I spot a fake crypto site with a lookalike or punycode domain?",
        "d": "Lookalike phishing sites copy a wallet or exchange brand with a domain that reads the same at a glance: swapped letters (rn for m, 0 for…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-ticketing-event",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Ticketing",
    "question": "How do NFT event tickets work?",
    "shortQ": "An NFT event ticket is a token that represents admission to an event. The organiser mints a ticket collection, buyers claim or buy a token and show the wallet or a QR code at the gate. The ticket can be transferable or tied to one wallet, and it may include perks or collectible content. The main risks are fake tickets, a sold-out event and a gate that cannot verify a wallet.",
    "title": "NFT Event Tickets: How They Work and Risks | AutoCat",
    "desc": "An NFT event ticket is a token that represents admission to an event. The organiser mints a ticket collection, buyers claim or buy a token and show the wallet or a QR code at the gate.",
    "keywords": "crypto nft nft ticketing event, nft ticketing, event tickets work",
    "lede": "An NFT ticket is a token the organiser checks at the door. It can be sold or transferred if the organiser allows it.",
    "short": [
      {
        "b": "Token as admission.",
        "t": "The organiser verifies the wallet or a QR. An NFT ticket is a token the organiser checks at the door."
      },
      {
        "b": "Transferable or bound.",
        "t": "The ticket can be resold or tied to one person."
      },
      {
        "b": "Perks and collectibles.",
        "t": "The token can carry extras."
      }
    ],
    "blocks": [
      {
        "h": "How the ticket works",
        "p": [
          "The organiser deploys a ticket contract and mints a token for each seat or a general admission. A buyer receives the token after paying, or claims it from a distribution. At the event, a scanner checks that the wallet holds the ticket or validates a dynamic QR code generated from the wallet signature."
        ],
        "table": {
          "head": [
            "Ticket design",
            "Feature"
          ],
          "rows": [
            [
              "Transferable",
              "Can be resold freely"
            ],
            [
              "Bound to wallet",
              "Cannot be transferred"
            ],
            [
              "Resale with fee",
              "Organiser takes a cut"
            ],
            [
              "Dynamic QR",
              "A changing code for admission"
            ],
            [
              "Proof of attendance",
              "A separate collectible after the event"
            ]
          ]
        }
      },
      {
        "h": "Why organisers use NFTs",
        "p": [
          "NFT tickets can be resold on a secondary market with the organiser's fee, restricted to a face-value resale, or used as a collectible after the event. Some include a proof of attendance token or a membership. The on-chain record also helps the organiser understand the audience."
        ]
      },
      {
        "h": "The risks for buyers",
        "p": [
          "A fake ticket contract with the same name can trick a buyer. A gate may have no wallet-checking tool, or a poor network can slow the scan. A transferable ticket can be sold to multiple buyers in a scam. Check the official contract, the resale rules and the gate process."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do NFT event tickets work?",
        "a": "An NFT event ticket is a token that represents admission to an event. The organiser mints a ticket collection, buyers claim or buy a token and show the wallet or a QR code at the gate. The ticket can be transferable or tied to one wallet, and it may include perks or collectible content. The main risks are fake tickets, a sold-out event and a gate that cannot verify a wallet."
      },
      {
        "q": "Are NFT tickets legally the same as a paper ticket?",
        "a": "Local consumer and event law still applies. The organiser's terms should set the admission, resale and refund rules."
      },
      {
        "q": "Can a scammer sell the same NFT ticket twice?",
        "a": "A transferable ticket can only be in one wallet at a time, but a seller could take payment and not transfer it. Use a marketplace with escrow or the official resale."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      }
    ]
  },
  {
    "slug": "crypto-nft-dynamic-membership-nft",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Membership",
    "question": "How does a dynamic membership NFT change over time?",
    "shortQ": "A dynamic membership NFT changes its metadata or its on-chain state over time. It might show a tier, a level, a validity date or a badge that updates when the holder renews or earns a status. The change can be done by the project updating the metadata or by a program that recalculates the tier. Holders should check who can change the metadata and whether the membership expires.",
    "title": "Dynamic Membership NFTs: Tiers and Renewals | AutoCat",
    "desc": "A dynamic membership NFT changes its metadata or its on-chain state over time. It might show a tier, a level, a validity date or a badge that updates when the holder renews or earns a status.",
    "keywords": "crypto nft dynamic membership nft, nft membership, dynamic membership change",
    "lede": "A dynamic NFT is a membership card that can level up or expire. The change comes from the project or the contract.",
    "short": [
      {
        "b": "Metadata can update.",
        "t": "The image and traits change with a tier. A dynamic NFT is a membership card that can level up or expire."
      },
      {
        "b": "On-chain state.",
        "t": "A program tracks the level or expiry."
      },
      {
        "b": "Who can change.",
        "t": "The project's authority or the contract."
      }
    ],
    "blocks": [
      {
        "h": "How a dynamic NFT works",
        "p": [
          "In a dynamic NFT, the token's metadata URI points to a JSON file or a program that returns different data based on the token's state. A membership could show 'Gold' for a holder who has staked, renewed or completed a task. The token ID stays the same while the displayed data changes."
        ],
        "table": {
          "head": [
            "Dynamic element",
            "Example"
          ],
          "rows": [
            [
              "Tier or level",
              "Bronze, Silver, Gold"
            ],
            [
              "Expiry date",
              "Access ends at a date"
            ],
            [
              "Activity badge",
              "A streak or achievement"
            ],
            [
              "Points",
              "Updated by the program"
            ],
            [
              "Image",
              "Changes with the tier"
            ]
          ]
        }
      },
      {
        "h": "What can change",
        "p": [
          "The change can be a project-side metadata update, an on-chain state update or a fully on-chain rendering based on the holder's activity. The terms should say when the tier changes and how long it lasts. Expiration can revoke access to a gated service."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "Check the update authority. A project that can change the metadata can change the membership without notice. A dynamic NFT may not show the same image in every wallet. If the membership grants access to a paid service, understand the renewal and revocation terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a dynamic membership NFT change over time?",
        "a": "A dynamic membership NFT changes its metadata or its on-chain state over time. It might show a tier, a level, a validity date or a badge that updates when the holder renews or earns a status. The change can be done by the project updating the metadata or by a program that recalculates the tier. Holders should check who can change the metadata and whether the membership expires."
      },
      {
        "q": "Is a dynamic NFT still an NFT?",
        "a": "Yes. The token and ownership are on-chain; the metadata or state changes over time."
      },
      {
        "q": "Can the project take away my tier?",
        "a": "If it holds the update authority, yes. Read the terms for revocation and appeal."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "Why does USDT on Ethereum require resetting approval to 0 before changing it?",
        "d": "The original Tether USD contract reverts approve(spender, amount) when the existing allowance is not zero, a guard against the approve…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-magic-eden-launchpad-mint",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Solana",
    "question": "How does a Magic Eden launchpad mint work?",
    "shortQ": "A Magic Eden launchpad is a hosted mint for a new Solana NFT collection. The project sets the supply, the price, the mint phases such as a guaranteed or a public phase, and the wallet limits. Buyers connect a Solana wallet and mint from the launchpad page. The collection may reveal its metadata after the mint. Buyers should check the official collection page and the mint contract address.",
    "title": "Magic Eden Launchpad Mint: How It Works | AutoCat",
    "desc": "A Magic Eden launchpad is a hosted mint for a new Solana NFT collection. The project sets the supply, the price, the mint phases such as a guaranteed or a public phase, and the wallet limits.",
    "keywords": "crypto nft magic eden launchpad mint, nft solana, magic eden launchpad",
    "lede": "A launchpad is the project's mint page. It supports phases, wallet limits and a collection reveal after the sale ends.",
    "short": [
      {
        "b": "Phase-based mint.",
        "t": "Guaranteed, allowlist or public phases. A launchpad is the project's mint page."
      },
      {
        "b": "Wallet limits.",
        "t": "A cap per wallet."
      },
      {
        "b": "Reveal after mint.",
        "t": "Metadata may be hidden until later."
      }
    ],
    "blocks": [
      {
        "h": "The mint phases",
        "p": [
          "A Magic Eden launchpad supports a series of mint phases. A guaranteed phase for allowlisted wallets, a public phase for anyone, or a free mint. Each phase has its own price, supply and wallet limit. The page shows the remaining supply and the countdown."
        ],
        "table": {
          "head": [
            "Phase",
            "Who can mint"
          ],
          "rows": [
            [
              "Guaranteed",
              "Allowlisted wallets, often at a set allocation"
            ],
            [
              "Public",
              "Anyone, until sold out"
            ],
            [
              "Free mint",
              "No price, limited per wallet"
            ],
            [
              "Raffle",
              "Selected wallets win a spot"
            ],
            [
              "Reveal",
              "Metadata shown after the mint"
            ]
          ]
        }
      },
      {
        "h": "How to buy safely",
        "p": [
          "A buyer connects a wallet such as Phantom or Solflare and signs the mint transaction. The launchpad contract verifies the allowlist and the payment. Check the URL and the official Magic Eden launchpad page, because a fake site with a similar name is a common scam."
        ]
      },
      {
        "h": "What happens after the mint",
        "p": [
          "After the mint the project may reveal the metadata, open the secondary market on Magic Eden and other venues, or use a delayed reveal. The buyer should see the asset in the wallet and in the collection page. If the collection has no liquidity, the item may be hard to sell."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Magic Eden launchpad mint work?",
        "a": "A Magic Eden launchpad is a hosted mint for a new Solana NFT collection. The project sets the supply, the price, the mint phases such as a guaranteed or a public phase, and the wallet limits. Buyers connect a Solana wallet and mint from the launchpad page. The collection may reveal its metadata after the mint. Buyers should check the official collection page and the mint contract address."
      },
      {
        "q": "Can I get a refund if I miss the mint?",
        "a": "No. A mint transaction is final. If the mint fails, the fee is usually small but the transaction cannot be reversed."
      },
      {
        "q": "Why is the NFT hidden after the mint?",
        "a": "The project may use a delayed reveal. Check the reveal date and the randomness source."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usde-mint-redeem-arbitrage-peg.html",
        "t": "How does Ethena keep USDe near $1 through mint and redeem arbitrage?",
        "d": "Ethena's protocol mints USDe 1:1 against approved collateral (stablecoins or crypto assets) for eligible users and redeems USDe back to…"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-tensor-listing-cancel",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Solana",
    "question": "How do I cancel a Tensor listing?",
    "shortQ": "A Tensor listing is a signed transaction or an escrowed listing on the Tensor marketplace. To cancel it, open the Tensor profile or the listing page, connect the same wallet and choose cancel. If the listing was made through a marketplace-wide listing service, the item may be listed on several venues at once. Cancelling on Tensor may not cancel a listing on another marketplace, so check your active listings.",
    "title": "How to Cancel a Tensor NFT Listing on Solana | AutoCat",
    "desc": "A Tensor listing is a signed transaction or an escrowed listing on the Tensor marketplace.",
    "keywords": "crypto nft tensor listing cancel, nft solana, cancel tensor listing",
    "lede": "A listing stays active until it is filled, expires or is cancelled. Cancel with the same wallet that created it.",
    "short": [
      {
        "b": "Same wallet.",
        "t": "Connect the wallet that signed the listing. A listing stays active until it is filled, expires or is cancelled."
      },
      {
        "b": "Cancel on the venue.",
        "t": "Use the active listings page."
      },
      {
        "b": "Multi-venue listings.",
        "t": "Cancel each venue separately."
      }
    ],
    "blocks": [
      {
        "h": "How to cancel on Tensor",
        "p": [
          "Open Tensor and connect your Solana wallet. Go to your profile or the NFT page and find the active listing. Choose cancel and sign the transaction. The listing is removed from the order book and the asset is free to sell elsewhere."
        ],
        "table": {
          "head": [
            "Item",
            "How to cancel"
          ],
          "rows": [
            [
              "Single NFT listing",
              "Cancel on the Tensor listing page"
            ],
            [
              "Collection offer",
              "Cancel the offer in the wallet or the venue"
            ],
            [
              "Bid",
              "Cancel the bid on the venue"
            ],
            [
              "Multi-venue listing",
              "Cancel on each marketplace"
            ],
            [
              "Expired listing",
              "Ends automatically at the expiry"
            ]
          ]
        }
      },
      {
        "h": "Why a listing might remain",
        "p": [
          "A listing may remain if it was created through a service that lists on multiple marketplaces, or if it is a collection offer or a bid rather than a listing. Cancelling the listing on one venue does not cancel an offer or a bid on another. Some listings have an expiry date and end automatically."
        ]
      },
      {
        "h": "Preventing an unwanted sale",
        "p": [
          "Check your active listings on all the marketplaces you use. Revoke any token approvals that a marketplace contract no longer needs. If you see a listing you did not create, the wallet might be compromised; move the asset to a safe wallet and revoke approvals."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I cancel a Tensor listing?",
        "a": "A Tensor listing is a signed transaction or an escrowed listing on the Tensor marketplace. To cancel it, open the Tensor profile or the listing page, connect the same wallet and choose cancel. If the listing was made through a marketplace-wide listing service, the item may be listed on several venues at once. Cancelling on Tensor may not cancel a listing on another marketplace, so check your active listings."
      },
      {
        "q": "Does cancelling cost SOL?",
        "a": "The transaction uses a small network fee. A signed listing cancellation may be free on some venues."
      },
      {
        "q": "What if the listing is filled before I cancel?",
        "a": "The sale is final. Check before you cancel and keep the cancellation transaction as proof of timing if there is a dispute."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/solana-devnet-airdrop-faucet-410.html",
        "t": "Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?",
        "d": "Public devnet no longer serves RPC airdrops; the 410 is reported as a rate limit"
      }
    ]
  },
  {
    "slug": "crypto-nft-compressed-nft-merkle-tree-cost",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Solana",
    "question": "How does a compressed NFT Merkle tree reduce cost?",
    "shortQ": "A compressed NFT stores thousands of assets in a single Merkle tree account on Solana instead of a separate account per NFT. Only the tree root and a small amount of data live on-chain; the metadata and the proofs are stored off-chain by an indexer. The cost per asset is very low, but minting needs a tree, a tree authority and a compatible indexer. The owner can still transfer the asset using the proof.",
    "title": "Compressed NFTs: Merkle Tree Cost and Design | AutoCat",
    "desc": "A compressed NFT stores thousands of assets in a single Merkle tree account on Solana instead of a separate account per NFT.",
    "keywords": "crypto nft compressed nft merkle tree cost, nft solana, compressed merkle tree",
    "lede": "Compressed NFTs pack many assets into one tree. The on-chain cost is a few accounts for the whole collection, not one per item.",
    "short": [
      {
        "b": "One tree, many assets.",
        "t": "The root holds all the leaves. Compressed NFTs pack many assets into one tree."
      },
      {
        "b": "Proof moves the asset.",
        "t": "A transfer proves the leaf and updates the root."
      },
      {
        "b": "Off-chain data.",
        "t": "An indexer stores the metadata."
      }
    ],
    "blocks": [
      {
        "h": "How the tree works",
        "p": [
          "A Merkle tree stores a hash of all the leaves in a single root account. Each compressed NFT is a leaf with the owner and the metadata hash. To transfer an asset, the owner or a delegate submits the leaf and a Merkle proof; the program verifies the proof and updates the root. Thousands of leaves share one root account."
        ],
        "table": {
          "head": [
            "Design",
            "Storage"
          ],
          "rows": [
            [
              "Standard NFT",
              "One account per asset"
            ],
            [
              "Compressed NFT",
              "One tree account for many leaves"
            ],
            [
              "Merkle proof",
              "Off-chain data submitted on transfer"
            ],
            [
              "Indexer",
              "Reads and shows the metadata"
            ],
            [
              "Tree depth",
              "Sets the maximum number of leaves"
            ]
          ]
        }
      },
      {
        "h": "The cost trade-off",
        "p": [
          "The setup cost is the tree account, which is paid once and can be large for many leaves. The per-asset mint cost is tiny compared with a standard account-per-NFT. The metadata is stored by an indexer such as DAS-compatible services, so a wallet or marketplace must read it through the indexer."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "The trade-off is complexity: the tree's depth limits the number of leaves, and the tree authority must be set securely. A marketplace or wallet that does not support compressed NFTs may not show the asset. Choose a provider with reliable indexing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a compressed NFT Merkle tree reduce cost?",
        "a": "A compressed NFT stores thousands of assets in a single Merkle tree account on Solana instead of a separate account per NFT. Only the tree root and a small amount of data live on-chain; the metadata and the proofs are stored off-chain by an indexer. The cost per asset is very low, but minting needs a tree, a tree authority and a compatible indexer. The owner can still transfer the asset using the proof."
      },
      {
        "q": "Can I lose a compressed NFT if the indexer goes down?",
        "a": "The tree on-chain still holds the root and the proof can be rebuilt from the leaf data. Without an indexer, a wallet may not display the asset until it is restored."
      },
      {
        "q": "Are compressed NFTs allowed on all marketplaces?",
        "a": "Many Solana marketplaces support them through the compressed NFT standard, but older tools may not. Check before choosing the format."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        "t": "How does a Merkle-tree airdrop let me claim without a list on-chain?",
        "d": "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the…"
      },
      {
        "h": "/qa/crypto-portfolio-airdrop-cost-basis.html",
        "t": "What cost basis do airdropped tokens have when I sell them?",
        "d": "Under US rules, if you recognized an airdrop as ordinary income when you gained control of the tokens, your cost basis is the fair market…"
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Is an airdrop taxable in Korea?",
        "d": "It depends on the facts and on final rules that are still being clarified. Free distributions without consideration can raise gift tax…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-metadata-update-authority",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Metadata",
    "question": "Who can change an NFT's metadata after it is minted?",
    "shortQ": "The update authority is the address allowed to change an NFT's name, image URL or attributes. On Ethereum, a contract may have an owner or a metadata function that can update the token URI. On Solana, the mint or the Core asset has an update authority that can sign a metadata update. If the update authority is renounced or burned, the metadata is fixed. Check who holds it before buying.",
    "title": "NFT Metadata Update Authority Explained | AutoCat",
    "desc": "The update authority is the address allowed to change an NFT's name, image URL or attributes.",
    "keywords": "crypto nft nft metadata update authority, nft metadata, change metadata minted",
    "lede": "The update authority is the key to the metadata. If it is still held, the image on your NFT can be changed.",
    "short": [
      {
        "b": "Update authority.",
        "t": "The address that can change metadata. The update authority is the key to the metadata."
      },
      {
        "b": "Renounced or burned.",
        "t": "The metadata becomes immutable."
      },
      {
        "b": "Check before buying.",
        "t": "Look at the explorer for the authority."
      }
    ],
    "blocks": [
      {
        "h": "Where the authority is stored",
        "p": [
          "On Solana, a Metaplex Token Metadata mint has an update authority field, and Metaplex Core assets have an update authority on the asset account. On Ethereum, an NFT contract may be upgradeable or have an ownerOnly update function. The token URI can point to a different JSON file or a dynamic server."
        ],
        "table": {
          "head": [
            "Chain",
            "Authority"
          ],
          "rows": [
            [
              "Solana Token Metadata",
              "Update authority on the mint"
            ],
            [
              "Solana Metaplex Core",
              "Update authority on the asset"
            ],
            [
              "Ethereum ERC-721",
              "Contract owner or a metadata function"
            ],
            [
              "Renounced or burned",
              "No one can change the metadata"
            ],
            [
              "Mutable server URI",
              "The server can change the file"
            ]
          ]
        }
      },
      {
        "h": "What it can change",
        "p": [
          "The authority can change the name, the image, the attributes or the collection. A project may update metadata for a reveal, a trait or a game item. It can also point the image at something else after the sale. A renounced authority means no one can change it, but the off-chain storage can still disappear if it is not pinned."
        ]
      },
      {
        "h": "Why it matters",
        "p": [
          "Check the authority on the explorer or a Solana tool such as Solscan or Metaplex. A verified collection with a renounced authority is more trustworthy for a permanent artwork. An active authority is not automatically bad for a dynamic item, but the project should explain it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who can change an NFT's metadata after it is minted?",
        "a": "The update authority is the address allowed to change an NFT's name, image URL or attributes. On Ethereum, a contract may have an owner or a metadata function that can update the token URI. On Solana, the mint or the Core asset has an update authority that can sign a metadata update. If the update authority is renounced or burned, the metadata is fixed. Check who holds it before buying."
      },
      {
        "q": "Is an NFT with an update authority unsafe?",
        "a": "Not necessarily. A dynamic or game collection may need updates. But the project can change the art, so read the plan."
      },
      {
        "q": "How do I check if the update authority is renounced?",
        "a": "Open the mint or asset on Solana Explorer or Solscan and look at the update authority. A system program or a burned address usually means renounced."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "Why does USDT on Ethereum require resetting approval to 0 before changing it?",
        "d": "The original Tether USD contract reverts approve(spender, amount) when the existing allowance is not zero, a guard against the approve…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-dynamic-metadata",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Metadata",
    "question": "How does dynamic NFT metadata work?",
    "shortQ": "Dynamic NFT metadata changes based on an on-chain or off-chain condition. The token URI can point to a server or a contract that returns different JSON depending on the time, the holder's actions or an oracle. The image and traits can level up, evolve or show a status. The change is only as reliable as the source and the contract that controls it.",
    "title": "Dynamic NFT Metadata: How Traits Change | AutoCat",
    "desc": "Dynamic NFT metadata changes based on an on-chain or off-chain condition. The token URI can point to a server or a contract that returns different JSON depending on the time, the holder's actions or…",
    "keywords": "crypto nft nft dynamic metadata, nft metadata, dynamic metadata work",
    "lede": "A dynamic NFT's metadata is not fixed. A server, an oracle or a contract updates the traits over time.",
    "short": [
      {
        "b": "Changeable metadata.",
        "t": "The URI returns different data. A dynamic NFT's metadata is not fixed."
      },
      {
        "b": "Trigger.",
        "t": "Time, activity, oracle or game state."
      },
      {
        "b": "Source matters.",
        "t": "The project or a contract controls it."
      }
    ],
    "blocks": [
      {
        "h": "How the metadata changes",
        "p": [
          "A dynamic NFT's token URI points to a metadata server or an on-chain renderer. A server reads the token's state and returns JSON with the current name, image and attributes. An on-chain renderer generates the image from the contract data. The token ID does not change; the metadata does."
        ],
        "table": {
          "head": [
            "Trigger",
            "Example"
          ],
          "rows": [
            [
              "Time",
              "Aging or seasonal art"
            ],
            [
              "Activity",
              "Level up after staking or playing"
            ],
            [
              "Oracle",
              "Weather, price or event data"
            ],
            [
              "Governance",
              "A vote changes a trait"
            ],
            [
              "Game state",
              "Equipment or stats"
            ]
          ]
        }
      },
      {
        "h": "What can trigger a change",
        "p": [
          "A trigger can be a date, a holder staking the NFT, a game achievement, an oracle value such as the weather or a price, or a governance vote. The project's update authority or the contract can change the metadata. Some dynamic NFTs use a soulbound or a staked wrapper to track the state."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risk is that the project or the server can change the metadata at any time, or go offline and leave the NFT with a blank image. Check the update authority and whether the metadata is on-chain or hosted. A dynamic NFT's value depends on the reliability of the trigger and the renderer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does dynamic NFT metadata work?",
        "a": "Dynamic NFT metadata changes based on an on-chain or off-chain condition. The token URI can point to a server or a contract that returns different JSON depending on the time, the holder's actions or an oracle. The image and traits can level up, evolve or show a status. The change is only as reliable as the source and the contract that controls it."
      },
      {
        "q": "Will a marketplace show the updated metadata?",
        "a": "It depends on how often the marketplace refreshes. A cached page may show the old image."
      },
      {
        "q": "Can the project freeze the metadata later?",
        "a": "Some contracts can freeze the metadata, making it immutable. Check the authority and any freeze function."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Should I revoke unlimited token approvals, and how do I do it?",
        "d": "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-oracle-update",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Metadata",
    "question": "Can an NFT change based on an oracle or real-world data?",
    "shortQ": "An NFT can change based on real-world data through an oracle that writes the data to a contract. The contract or the metadata renderer uses the oracle value to update the NFT's attributes or image. Examples include a weather-based artwork, a sports result or a price threshold. The NFT is only as good as the oracle's accuracy and the updater's authority.",
    "title": "NFTs with Oracles and Real-World Data | AutoCat",
    "desc": "An NFT can change based on real-world data through an oracle that writes the data to a contract.",
    "keywords": "crypto nft nft oracle update, nft metadata, change based oracle",
    "lede": "An oracle brings outside data into a contract. The NFT can respond to that data if the contract is built to change.",
    "short": [
      {
        "b": "Oracle feeds data.",
        "t": "Weather, price, scores and other inputs. An oracle brings outside data into a contract."
      },
      {
        "b": "Contract updates.",
        "t": "The NFT's state or metadata changes."
      },
      {
        "b": "Authority matters.",
        "t": "Who can push the update."
      }
    ],
    "blocks": [
      {
        "h": "How an oracle-driven NFT works",
        "p": [
          "An oracle is a service that reports external data on-chain. A smart contract reads the oracle value and changes the NFT's state or its metadata. The NFT's renderer shows the new trait, image or status. The change can happen automatically when the value crosses a threshold."
        ],
        "table": {
          "head": [
            "Oracle type",
            "Example"
          ],
          "rows": [
            [
              "Price feed",
              "A token price threshold"
            ],
            [
              "Weather",
              "Temperature or rainfall"
            ],
            [
              "Sports",
              "Match results or scores"
            ],
            [
              "Randomness",
              "A prize or trait assignment"
            ],
            [
              "Identity",
              "KYC or membership status"
            ]
          ]
        }
      },
      {
        "h": "Use cases",
        "p": [
          "Examples include a dynamic artwork that reacts to the weather in a city, a sports NFT that updates with match results, or a membership that changes tier based on a price or a usage metric. A game can use an oracle for randomness or in-game events."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks are oracle manipulation, a stale feed, an incorrect value and an updater who can override the data. Read the oracle source and the update rules. A low-liquidity oracle can be manipulated by a large trade. The project should disclose when and how the NFT will change."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can an NFT change based on an oracle or real-world data?",
        "a": "An NFT can change based on real-world data through an oracle that writes the data to a contract. The contract or the metadata renderer uses the oracle value to update the NFT's attributes or image. Examples include a weather-based artwork, a sports result or a price threshold. The NFT is only as good as the oracle's accuracy and the updater's authority."
      },
      {
        "q": "What if the oracle stops updating?",
        "a": "The NFT stays at the last value. A project should have a fallback or a plan for the oracle's failure."
      },
      {
        "q": "Can a user trigger the update?",
        "a": "Some contracts allow anyone to call the update function when the oracle value changes. Others restrict it to the team."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-oracle-hardcoded-1-dollar-risk.html",
        "t": "Why can a stablecoin depeg cause liquidations and bad debt in DeFi protocols?",
        "d": "Many DeFi protocols hardcode stablecoins at $1 or rely on lagging price feeds. When a stablecoin trades below $1, borrowers can use the…"
      },
      {
        "h": "/qa/crypto-sec-dns-hijack-defi-frontend.html",
        "t": "Can a DNS hijack make a real DeFi website load a drainer?",
        "d": "Yes: if an attacker takes control of a domain's DNS records — via the registrar, DNS provider or the owner's email — visitors typing the…"
      },
      {
        "h": "/qa/crypto-airdrop-tvl-loophole-borrow-deposit-loop.html",
        "t": "Why doesn't looping the same funds across protocols count as real TVL for airdrops?",
        "d": "Depositing collateral, borrowing against it, and redepositing the borrow into the same or another protocol inflates TVL and points on…"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-burn-to-claim",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Mechanics",
    "question": "What does it mean to burn an NFT to claim something?",
    "shortQ": "A burn-to-claim asks the holder to destroy an NFT to receive a new token, a physical item or access. The project's contract verifies the NFT and burns it in the same transaction, then mints the reward or records the claim. The burn is permanent, and the original artwork leaves the wallet. A scam can offer a burn for a valuable NFT and return nothing, so verify the contract.",
    "title": "NFT Burn to Claim: How It Works and Risks | AutoCat",
    "desc": "A burn-to-claim asks the holder to destroy an NFT to receive a new token, a physical item or access.",
    "keywords": "crypto nft nft burn to claim, nft mechanics, mean burn claim",
    "lede": "A burn-to-claim swaps a token for a reward by destroying it. The burn cannot be undone, so verify the contract first.",
    "short": [
      {
        "b": "Burn the original.",
        "t": "The NFT is destroyed on-chain. A burn-to-claim swaps a token for a reward by destroying it."
      },
      {
        "b": "Receive the reward.",
        "t": "A new token, a physical item or access."
      },
      {
        "b": "Verify before burning.",
        "t": "A fake claim can take the NFT."
      }
    ],
    "blocks": [
      {
        "h": "How a burn-to-claim works",
        "p": [
          "The claim contract checks that the wallet holds the required NFT, burns it and then mints a new token or records a claim for a physical item. The transaction is atomic, so either both steps happen or neither. Some projects use a claim window and a snapshot to let holders choose."
        ],
        "table": {
          "head": [
            "Claim type",
            "What the holder receives"
          ],
          "rows": [
            [
              "New collection",
              "A new NFT, often with the traits of the old"
            ],
            [
              "Physical item",
              "A print, merchandise or a card"
            ],
            [
              "Access",
              "A pass or a membership"
            ],
            [
              "Migration",
              "A new contract token"
            ],
            [
              "Staking reward",
              "A reward token after a lock"
            ]
          ]
        }
      },
      {
        "h": "Common uses",
        "p": [
          "Common uses include a migration to a new collection, a redemption for a physical print or a merchandise, an event access pass or a stake-to-redeem reward. A burn can also reduce the supply of an edition to increase scarcity."
        ]
      },
      {
        "h": "The risks",
        "p": [
          "The risks are a malicious contract that burns without giving the reward, a reward that is worth less than the burned NFT, and an irreversible mistake. Check the contract address, the reward and the terms. A burn for a physical item is a legal promise, not only a code operation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does it mean to burn an NFT to claim something?",
        "a": "A burn-to-claim asks the holder to destroy an NFT to receive a new token, a physical item or access. The project's contract verifies the NFT and burns it in the same transaction, then mints the reward or records the claim. The burn is permanent, and the original artwork leaves the wallet. A scam can offer a burn for a valuable NFT and return nothing, so verify the contract."
      },
      {
        "q": "Can I undo a burn?",
        "a": "No. The token is destroyed. Check the reward and the contract before you sign."
      },
      {
        "q": "Is burn-to-claim the same as a migration?",
        "a": "A migration can burn and re-mint in one step, but some migrations use a wrapper or a claim airdrop instead of a burn."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-claim-window-deadline-unclaimed.html",
        "t": "What happens if I miss an airdrop claim deadline?",
        "d": "In most airdrops the claim window is fixed — often 90 to 180 days after launch — and unclaimed tokens after the deadline are returned to…"
      },
      {
        "h": "/qa/solana-airdrop-claim-failed.html",
        "t": "Why did my Solana airdrop claim transaction fail?",
        "d": "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      }
    ]
  },
  {
    "slug": "crypto-nft-nft-soulbound-membership",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "NFT · Membership",
    "question": "Can a membership NFT be non-transferable (soulbound)?",
    "shortQ": "A membership NFT can be made non-transferable, or soulbound, so it stays with one wallet and cannot be sold. The contract blocks transfers or allows them only through a revoke and reissue process. This fits a credential, an identity badge or a community pass that should not be bought. The holder cannot move it to a new wallet unless the issuer can reissue, so key loss and recovery matter.",
    "title": "Soulbound Membership NFTs: Non-Transferable Passes | AutoCat",
    "desc": "A membership NFT can be made non-transferable, or soulbound, so it stays with one wallet and cannot be sold.",
    "keywords": "crypto nft nft soulbound membership, nft membership, membership transferable soulbound",
    "lede": "A soulbound membership stays with one wallet. Nobody can buy it, so the membership reflects the person's activity instead of their money.",
    "short": [
      {
        "b": "Non-transferable.",
        "t": "The token cannot be sold or sent. A soulbound membership stays with one wallet."
      },
      {
        "b": "Bound to a wallet.",
        "t": "The pass stays with one address."
      },
      {
        "b": "Recovery depends on the issuer.",
        "t": "A lost wallet needs a reissue."
      }
    ],
    "blocks": [
      {
        "h": "How it is enforced",
        "p": [
          "A soulbound membership is an NFT with the transfer functions disabled or restricted to the issuer. The token stays in the wallet that received it. The issuer can still revoke or reissue under its terms. Some standard proposals such as ERC-5192 define a locked flag for soulbound tokens."
        ],
        "table": {
          "head": [
            "Membership type",
            "Transferable",
            "Example"
          ],
          "rows": [
            [
              "Soulbound pass",
              "No",
              "Contributor or attendance badge"
            ],
            [
              "Expiring pass",
              "Sometimes",
              "Annual membership"
            ],
            [
              "Transferable NFT",
              "Yes",
              "Collectible membership"
            ],
            [
              "Staked pass",
              "Returns to the owner",
              "Staking for access"
            ]
          ]
        }
      },
      {
        "h": "Where it fits",
        "p": [
          "It fits a contributor credential, a community role, an attendance badge or a membership that should not be resold. Because it cannot be bought, it signals participation. The membership may expire or be revoked based on the holder's activity."
        ]
      },
      {
        "h": "The trade-offs",
        "p": [
          "The trade-off is that the holder cannot move the pass to a new wallet if the key is lost, and a secondary market is impossible. A membership that grants paid access may prefer a transferable or a renewable token. Check the issuer's recovery and revocation policy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a membership NFT be non-transferable (soulbound)?",
        "a": "A membership NFT can be made non-transferable, or soulbound, so it stays with one wallet and cannot be sold. The contract blocks transfers or allows them only through a revoke and reissue process. This fits a credential, an identity badge or a community pass that should not be bought. The holder cannot move it to a new wallet unless the issuer can reissue, so key loss and recovery matter."
      },
      {
        "q": "Can the issuer take back my soulbound membership?",
        "a": "If the contract has a revoke or burn function, yes. Check the issuer's terms and the admin keys."
      },
      {
        "q": "What if I lose the wallet with my soulbound pass?",
        "a": "You need the issuer to revoke the old one and reissue to a new wallet. The recovery policy is essential."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "How does setApprovalForAll drain a wallet, and how do I revoke an NFT approval?",
        "d": "setApprovalForAll gives an operator the right to transfer every NFT in a collection from your wallet; a drainer asks for it in a fake mint…"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  }
];
