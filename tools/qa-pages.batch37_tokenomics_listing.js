#!/usr/bin/env node
/* =====================================================================
   Batch 37 (2026-12-22): one hundred crypto answers — tokenomics, listings, market making, DAO and treasury operations.
   Slugs use prefixes crypto-tokenomics- and crypto-listing-, disjoint from the
   live 1,600 answers and the sibling staged batches.
   Schema matches tools/qa-pages.batch34_crypto_tax_portfolio.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-tokenomics-supply-allocation-design",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Design",
    "question": "How should a crypto token's total supply be allocated?",
    "shortQ": "A typical token allocation gives the largest share to the community and ecosystem, then to the treasury, team and investors, with the team and investor shares vesting over years. There is no single correct split, but the allocation should match who does the work and who takes the risk, and it should be published with a vesting chart before launch. A token that gives insiders too much and too early invites selling pressure and distrust.",
    "title": "Token Supply Allocation: How to Split It | AutoCat",
    "desc": "A typical token allocation gives the largest share to the community and ecosystem, then to the treasury, team and investors, with the team and investor shares vesting over years.",
    "keywords": "crypto tokenomics supply allocation design, tokenomics design, crypto token total",
    "lede": "Supply allocation is a statement of who the project serves. The numbers, the vesting and the disclosure matter more than a fashionable percentage.",
    "short": [
      {
        "b": "Community and ecosystem first.",
        "t": "The largest share usually funds users, incentives and growth."
      },
      {
        "b": "Team and investors vest.",
        "t": "Their tokens are locked and released over years."
      },
      {
        "b": "Publish the chart.",
        "t": "A clear allocation and unlock table builds trust."
      }
    ],
    "blocks": [
      {
        "h": "The common buckets",
        "p": [
          "A supply allocation normally has buckets for community rewards, ecosystem and partnerships, treasury, team and advisors, investors and liquidity. Each bucket needs a purpose and a release schedule. The sum must equal 100 percent of the fixed supply, and any future minting should be stated separately."
        ],
        "table": {
          "head": [
            "Bucket",
            "Typical share",
            "Vesting"
          ],
          "rows": [
            [
              "Community and ecosystem",
              "30-50%",
              "Incentives over years"
            ],
            [
              "Treasury / DAO",
              "10-25%",
              "Governance-controlled"
            ],
            [
              "Team and advisors",
              "10-20%",
              "3-5 years with a cliff"
            ],
            [
              "Early investors",
              "10-25%",
              "1-3 years with a cliff"
            ],
            [
              "Liquidity",
              "5-15%",
              "Locked at launch"
            ],
            [
              "Public sale / airdrop",
              "2-10%",
              "At or shortly after TGE"
            ]
          ]
        }
      },
      {
        "h": "What a reasonable share looks like",
        "p": [
          "There is no universal split. A network that needs validators and users may give most of the supply to community incentives, while a venture-backed product may have a larger investor share. The warning sign is an insider allocation that is large and unlocked at launch, because those holders can sell into every rally."
        ]
      },
      {
        "h": "How to disclose the allocation",
        "p": [
          "Publish a table with the amount, percentage, recipient and vesting for each bucket. A tokenomics page, a chart and a spreadsheet that matches the on-chain vesting wallets let investors check the claims. Update the table when a vesting contract or allocation changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should a crypto token's total supply be allocated?",
        "a": "A typical token allocation gives the largest share to the community and ecosystem, then to the treasury, team and investors, with the team and investor shares vesting over years. There is no single correct split, but the allocation should match who does the work and who takes the risk, and it should be published with a vesting chart before launch. A token that gives insiders too much and too early invites selling pressure and distrust."
      },
      {
        "q": "Should the team allocation be locked for a year or more?",
        "a": "A cliff of at least one year and a multi-year vest is common. A long lock shows the team is committed and reduces early selling pressure."
      },
      {
        "q": "Can a project change its allocation after launch?",
        "a": "It can only change what the treasury or team still controls. Tokens already vesting in a smart contract cannot be reallocated without the authority and the community's consent."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-total-supply-get.html",
        "t": "How do I read an SPL token's total supply and decimals with getTokenSupply?",
        "d": "Call getTokenSupply with the mint address. It returns the total supply as a raw integer string amount, the mint's decimals, and the UI…"
      },
      {
        "h": "/qa/solana-pumpfun-token-supply-1-billion.html",
        "t": "Why does a pump.fun token always show a total supply of 1 billion, and can it change?",
        "d": "A standard pump.fun coin is minted with a fixed 1,000,000,000 tokens at 6 decimals and its mint authority is revoked at creation, so the…"
      },
      {
        "h": "/qa/solana-locked-vested-supply-circulating.html",
        "t": "Should locked or vested tokens count in a Solana token's circulating supply?",
        "d": "No — circulating supply excludes tokens that cannot be sold now, such as those in a vesting or lock program or held by a burn address…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-fdv-vs-market-cap",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Metrics",
    "question": "What is the difference between FDV and market cap?",
    "shortQ": "Market capitalisation is the current price multiplied by the circulating supply: the tokens that are actually tradable now. Fully diluted valuation (FDV) is the price multiplied by the total supply, including tokens that will be unlocked later. FDV shows what the market is valuing the whole token economy at if every token existed today, so a project can have a small market cap and a very large FDV when most of its supply is still locked.",
    "title": "FDV vs Market Cap: What Each Number Means | AutoCat",
    "desc": "Market capitalisation is the current price multiplied by the circulating supply: the tokens that are actually tradable now.",
    "keywords": "crypto tokenomics fdv vs market cap, tokenomics metrics, difference market",
    "lede": "Market cap prices the coins in your hand. FDV prices every coin that will ever exist, including those still locked with the team and investors.",
    "short": [
      {
        "b": "Market cap uses circulating supply.",
        "t": "Only the tokens available to trade. Market cap prices the coins in your hand."
      },
      {
        "b": "FDV uses total supply.",
        "t": "Every token in existence, locked or not."
      },
      {
        "b": "The gap is the unlock overhang.",
        "t": "A large FDV vs market cap signals future supply."
      }
    ],
    "blocks": [
      {
        "h": "Formulas",
        "p": [
          "Market cap is price times circulating supply. Circulating supply usually excludes locked team and investor tokens, treasury reserves and coins reserved for future incentives, but the exact definition varies by data provider. FDV is price times total supply or, for a capped asset, maximum supply."
        ],
        "table": {
          "head": [
            "Metric",
            "Formula",
            "Use"
          ],
          "rows": [
            [
              "Market cap",
              "Price x circulating supply",
              "Size of the liquid market"
            ],
            [
              "FDV",
              "Price x total supply",
              "Value of the whole token economy"
            ],
            [
              "Float ratio",
              "Circulating / total supply",
              "How much supply is liquid"
            ],
            [
              "Unlock overhang",
              "Future supply x price",
              "Potential selling pressure"
            ],
            [
              "Max supply",
              "Hard cap if one exists",
              "Long-run dilution limit"
            ]
          ]
        }
      },
      {
        "h": "Why the gap matters",
        "p": [
          "A token with a 100 million market cap and a 2 billion FDV has only about five percent of its supply liquid. Every unlock adds tokens that can be sold. If demand does not grow, the price has to absorb that supply. Comparing FDV across projects that have very different unlock schedules can therefore mislead."
        ]
      },
      {
        "h": "Which number to compare",
        "p": [
          "Use market cap to see the current tradable size and FDV together with the unlock calendar to see the overhang. A low market cap alone does not make a token cheap if the FDV is high and the unlocks are near. Data providers may use different supply figures, so cite the source and the date."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between FDV and market cap?",
        "a": "Market capitalisation is the current price multiplied by the circulating supply: the tokens that are actually tradable now. Fully diluted valuation (FDV) is the price multiplied by the total supply, including tokens that will be unlocked later. FDV shows what the market is valuing the whole token economy at if every token existed today, so a project can have a small market cap and a very large FDV when most of its supply is still locked."
      },
      {
        "q": "Is a low FDV better than a low market cap?",
        "a": "Neither is automatically better. Compare both to revenue, users and the unlock schedule. A low FDV with a tiny float can be misleading if the price is set by thin liquidity."
      },
      {
        "q": "Does FDV include burned tokens?",
        "a": "Burned tokens are usually removed from total supply, so FDV falls if supply is truly burned. Verify the burn on-chain and check the data provider's supply figure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        "t": "Why is a token's FDV so much larger than its market cap after an airdrop?",
        "d": "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total…"
      },
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation…"
      },
      {
        "h": "/qa/solana-kamino-lend-borrow-capacity-exceeded.html",
        "t": "Why can't I borrow on Kamino Lend even with enough collateral?",
        "d": "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-self-reported-circulating-supply-risk",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Metrics",
    "question": "What are the risks of self-reported circulating supply?",
    "shortQ": "When a project reports its own circulating supply, the number can be inflated or understated to change the market cap rank and investor perception. Data sites often rely on the project's figure, so a large supply error can mislead buyers. Check the reported supply against the unlocked vesting contracts, the treasury wallets and the amount actually in circulation. A transparent vesting dashboard and regular reconciliation reduce the risk.",
    "title": "Self-Reported Circulating Supply: Risks and Checks | AutoCat",
    "desc": "When a project reports its own circulating supply, the number can be inflated or understated to change the market cap rank and investor perception.",
    "keywords": "crypto tokenomics self reported circulating supply risk, tokenomics metrics, risks self reported",
    "lede": "Market cap is only as honest as the supply number behind it. A project can shrink its apparent market cap by understating float, or push up its rank with a supply that is not really circulating.",
    "short": [
      {
        "b": "The project sets the number.",
        "t": "Data sites may take it without independent verification. Market cap is only as honest as the supply number behind it."
      },
      {
        "b": "Supply changes the market cap.",
        "t": "A small change in float moves the rank and price screens."
      },
      {
        "b": "Verify against the chain.",
        "t": "Vesting and treasury wallets show real unlocks."
      }
    ],
    "blocks": [
      {
        "h": "Why the number is hard to verify",
        "p": [
          "There is no universal definition of circulating supply. A project can argue that treasury tokens, staking rewards or a foundation reserve are not circulating, while a data provider or an investor may count them differently. Without a shared standard, the reported figure is partly a judgement call."
        ],
        "table": {
          "head": [
            "Supply claim",
            "On-chain check"
          ],
          "rows": [
            [
              "Team tokens locked",
              "Vesting contract holds the tokens"
            ],
            [
              "Treasury tokens excluded",
              "Treasury wallet balance and movement"
            ],
            [
              "Investor unlocks",
              "Cliff and linear release inside contract"
            ],
            [
              "Burned tokens",
              "Burn transaction and reduced total supply"
            ],
            [
              "Staked tokens excluded",
              "Staking contract balance and lock"
            ]
          ]
        }
      },
      {
        "h": "How a supply can be manipulated",
        "p": [
          "A project could understate the supply to make its market cap look smaller and its price look cheaper, or count unlocked tokens to raise its ranking. The difference shows up when the price falls on an unlock that the market did not expect or when a large wallet moves coins it said were locked."
        ]
      },
      {
        "h": "How to check a project's number",
        "p": [
          "Check the vesting contracts and the wallets labelled as team, investor and treasury on the explorer. Compare the locked amounts and the unlock dates with the reported figure. Read the supply methodology on the listing page and ask the project for its reconciliation. A project that publishes a live dashboard is easier to trust."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the risks of self-reported circulating supply?",
        "a": "When a project reports its own circulating supply, the number can be inflated or understated to change the market cap rank and investor perception. Data sites often rely on the project's figure, so a large supply error can mislead buyers. Check the reported supply against the unlocked vesting contracts, the treasury wallets and the amount actually in circulation. A transparent vesting dashboard and regular reconciliation reduce the risk."
      },
      {
        "q": "Which supply number should I trust?",
        "a": "Use the data provider's number but read its definition and check the on-chain vesting. Treat a large mismatch between the stated and on-chain supply as a warning sign."
      },
      {
        "q": "Does CoinMarketCap or CoinGecko verify supply?",
        "a": "They have verification processes for listed assets, and an unverified or self-reported supply is usually labelled. Verification still relies on documents and ongoing updates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getsupply-noncirculating-accounts.html",
        "t": "What do total, circulating and nonCirculating in Solana getSupply mean?",
        "d": "getSupply reports the total SOL supply in lamports, splits it into circulating and nonCirculating, and lists the accounts counted as…"
      },
      {
        "h": "/qa/solana-locked-vested-supply-circulating.html",
        "t": "Should locked or vested tokens count in a Solana token's circulating supply?",
        "d": "No — circulating supply excludes tokens that cannot be sold now, such as those in a vesting or lock program or held by a burn address…"
      },
      {
        "h": "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        "t": "Why is a token's FDV so much larger than its market cap after an airdrop?",
        "d": "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-unlock-schedule-cliff",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Vesting",
    "question": "How does a token unlock schedule with a cliff work?",
    "shortQ": "A cliff is a waiting period during which no tokens unlock; once it ends, a portion of the supply is released at once, often followed by a linear release over the remaining vesting period. For example, a one-year cliff followed by 36 monthly releases means the recipient receives nothing for a year and then one thirty-sixth each month. Cliffs align insiders with the project and create predictable unlock events for the market.",
    "title": "Token Unlock Cliff and Linear Vesting Explained | AutoCat",
    "desc": "A cliff is a waiting period during which no tokens unlock; once it ends, a portion of the supply is released at once, often followed by a linear release over the remaining vesting period.",
    "keywords": "crypto tokenomics unlock schedule cliff, tokenomics vesting, token unlock schedule",
    "lede": "A cliff is the lock before the tap opens. On the cliff date a block of tokens becomes liquid at once, which is why the date matters to the market.",
    "short": [
      {
        "b": "Nothing unlocks during the cliff.",
        "t": "The recipient cannot access tokens for the waiting period. A cliff is the lock before the tap opens."
      },
      {
        "b": "A batch releases at the end.",
        "t": "The first chunk can be large and is a known event."
      },
      {
        "b": "Linear release follows.",
        "t": "The rest vests over the remaining period."
      }
    ],
    "blocks": [
      {
        "h": "How a cliff and vesting schedule works",
        "p": [
          "In a standard vesting contract, the cliff is a timestamp before which no tokens can be claimed. When the cliff passes, the amount due for the elapsed period becomes claimable, and subsequent tokens accrue linearly until the end date. A one-year cliff with a four-year linear vest releases 25 percent at the first anniversary and then about 2.08 percent each month."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Cliff",
              "Date before which nothing unlocks"
            ],
            [
              "Unlock date",
              "Date tokens become claimable"
            ],
            [
              "Linear vesting",
              "Tokens accrue continuously after the cliff"
            ],
            [
              "Vesting end",
              "Date the final tokens are released"
            ],
            [
              "Unlock event",
              "A scheduled release of tokens"
            ]
          ]
        }
      },
      {
        "h": "Where cliffs appear in practice",
        "p": [
          "Cliffs appear mostly in team and investor allocations, staking lockups and employee grants. Some projects add a cliff to liquidity or to a treasury grant. The cliff and release rates are written in the vesting contract or in the tokenomics document, so the unlock calendar can be built from them."
        ]
      },
      {
        "h": "How the market reads an unlock",
        "p": [
          "The market watches the cliff date because it can release a large number of tokens on one day. If the recipients have no lock or a short linear tail, the supply can hit the order book quickly. Projects sometimes disclose an unlock plan or delay a cliff to avoid surprising the market."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a token unlock schedule with a cliff work?",
        "a": "A cliff is a waiting period during which no tokens unlock; once it ends, a portion of the supply is released at once, often followed by a linear release over the remaining vesting period. For example, a one-year cliff followed by 36 monthly releases means the recipient receives nothing for a year and then one thirty-sixth each month. Cliffs align insiders with the project and create predictable unlock events for the market."
      },
      {
        "q": "Is a cliff good for the token price?",
        "a": "It delays insider selling, which is usually positive for the early market. The cliff date itself can still bring selling pressure if the recipients sell at once."
      },
      {
        "q": "Can a project change a cliff after launch?",
        "a": "Only if the vesting contract allows the authority to change it. A properly configured immutable vesting contract cannot be changed without the private key of the contract authority."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-vesting-cliff-unlock-sell-pressure.html",
        "t": "What is an airdrop vesting cliff, and how does an unlock affect price?",
        "d": "A vesting cliff is a period during which a recipient's tokens are locked and release nothing; at the cliff date, a tranche unlocks and…"
      },
      {
        "h": "/qa/solana-streamflow-token-vesting-lock.html",
        "t": "How do I lock or stream team tokens with Streamflow on Solana?",
        "d": "Streamflow creates an on-chain vesting contract: you deposit SPL tokens into a stream with a start time, cliff, end time and recipient…"
      },
      {
        "h": "/qa/solana-getleaderschedule-432000-assignments.html",
        "t": "Why does getLeaderSchedule return 432,000 slot entries?",
        "d": "Why the leader schedule is 432,000 entries long"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-tge-float-percentage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · TGE",
    "question": "What percentage of supply should be liquid at TGE?",
    "shortQ": "There is no single right number, but a TGE float of roughly 10 to 25 percent is common for a liquid token with a public sale and airdrop. Too little float makes the price easy to move with thin liquidity and leaves most supply as a future overhang; too much float puts selling pressure on the first day. The right size depends on the raise, the market, the listing venues and the credibility of the project.",
    "title": "TGE Float Size: How Much Supply Should Be Liquid? | AutoCat",
    "desc": "There is no single right number, but a TGE float of roughly 10 to 25 percent is common for a liquid token with a public sale and airdrop.",
    "keywords": "crypto tokenomics tge float percentage, tokenomics tge, percentage supply liquid",
    "lede": "The TGE float is the first real price discovery. Too thin a float makes a fake rally; too rich a float can crush the launch.",
    "short": [
      {
        "b": "Float feeds price discovery.",
        "t": "Enough liquid tokens make the first market real. The TGE float is the first real price discovery."
      },
      {
        "b": "Too small a float is volatile.",
        "t": "A few buyers can move the price sharply."
      },
      {
        "b": "The rest is future supply.",
        "t": "Unlocked float vs total matters for FDV."
      }
    ],
    "blocks": [
      {
        "h": "Why the float matters",
        "p": [
          "At the token generation event (TGE), only the tokens allocated to liquidity, public sale, airdrop and any unlocked community rewards are liquid. Team, investor, treasury and ecosystem tokens are usually locked. The ratio of liquid supply to total supply is the initial float."
        ],
        "table": {
          "head": [
            "TGE float",
            "Typical effect"
          ],
          "rows": [
            [
              "Under 5%",
              "Very thin, volatile and easy to manipulate"
            ],
            [
              "5-10%",
              "Thin; depends on liquidity depth"
            ],
            [
              "10-25%",
              "Common range for a liquid launch"
            ],
            [
              "25-40%",
              "Deeper but heavier early selling"
            ],
            [
              "Above 40%",
              "Needs strong demand and a real product"
            ]
          ]
        }
      },
      {
        "h": "Typical ranges",
        "p": [
          "A float below about ten percent means the market is thin: the listed price is set by small trades and can drop or rise sharply. A float above 30-40 percent offers deeper liquidity but can create immediate selling pressure, especially if the public sale participants have a profit. Deeper projects with a real product can support a larger float."
        ]
      },
      {
        "h": "Deciding your number",
        "p": [
          "Plan the float with the listing price, the liquidity pool and the unlock calendar. If the raise was large, the public buyers may sell; if the float is tiny, the price may look high without real support. Publish the float figure and the vesting schedule so investors can see the difference between the TGE price and the FDV."
        ]
      }
    ],
    "faq": [
      {
        "q": "What percentage of supply should be liquid at TGE?",
        "a": "There is no single right number, but a TGE float of roughly 10 to 25 percent is common for a liquid token with a public sale and airdrop. Too little float makes the price easy to move with thin liquidity and leaves most supply as a future overhang; too much float puts selling pressure on the first day. The right size depends on the raise, the market, the listing venues and the credibility of the project."
      },
      {
        "q": "Does a low float make a token expensive?",
        "a": "It can. A small float with a high price produces a high FDV on a tiny amount of real trading. Compare FDV and float, not just the price."
      },
      {
        "q": "Should the team unlock tokens to raise the float?",
        "a": "Only under the published schedule. Unlocking early to add liquidity breaks the promise to investors and can count as a supply shock."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        "t": "Why is a token's FDV so much larger than its market cap after an airdrop?",
        "d": "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total…"
      },
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      },
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-vesting-linear-vs-cliff",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Vesting",
    "question": "Linear vesting vs cliff vesting: which is better for a crypto team?",
    "shortQ": "Cliff vesting releases nothing for a set period and then unlocks a chunk, while linear vesting accrues tokens continuously or in small periodic releases. Most team allocations combine both: a one-year cliff followed by linear vesting over several years. A cliff protects the project early; linear vesting avoids a single large unlock cliff that could pressure the price.",
    "title": "Linear vs Cliff Vesting for Crypto Team Tokens | AutoCat",
    "desc": "Cliff vesting releases nothing for a set period and then unlocks a chunk, while linear vesting accrues tokens continuously or in small periodic releases.",
    "keywords": "crypto tokenomics vesting linear vs cliff, tokenomics vesting, linear vesting cliff",
    "lede": "A cliff alone is a dam that breaks on one date. Linear vesting spreads the flow. Most projects use a cliff plus a linear tail.",
    "short": [
      {
        "b": "Cliff delays all selling.",
        "t": "Good for early commitment, but the cliff date is a shock. A cliff alone is a dam that breaks on one date."
      },
      {
        "b": "Linear spreads supply.",
        "t": "Smaller releases each month or day."
      },
      {
        "b": "Combine both.",
        "t": "One-year cliff, then monthly release for years."
      }
    ],
    "blocks": [
      {
        "h": "How each model works",
        "p": [
          "Cliff vesting gives the recipient nothing until the cliff date and then a large claim. It is simple and strongly aligns the recipient with surviving the cliff, but it concentrates supply into one event. Linear vesting gives a small amount each day, week or month, which spreads selling pressure."
        ],
        "table": {
          "head": [
            "Schedule",
            "Selling pressure",
            "Best use"
          ],
          "rows": [
            [
              "Pure cliff",
              "One large event",
              "Short lockups, small grants"
            ],
            [
              "Pure linear",
              "Spread evenly",
              "Investor and advisor tokens"
            ],
            [
              "Cliff + linear",
              "Delayed, then spread",
              "Team and long-term partners"
            ],
            [
              "Milestone-based",
              "Depends on delivery",
              "Ecosystem and grant programs"
            ]
          ]
        }
      },
      {
        "h": "What investors and employees prefer",
        "p": [
          "A team often wants a cliff on the first year to retain employees and investors, then a linear or monthly schedule over the remaining years. Investors may prefer linear vesting from day one for their own tokens. The combination is what most tokenomics charts show."
        ]
      },
      {
        "h": "Writing it into a contract",
        "p": [
          "The schedule should be in a vesting smart contract with a trusted beneficiary, a start timestamp, a cliff, a duration and a revocable flag if the project needs it. An immutable contract is stronger for investors; a revocable one gives the project control but weakens the promise. Publish the contract address."
        ]
      }
    ],
    "faq": [
      {
        "q": "Linear vesting vs cliff vesting: which is better for a crypto team?",
        "a": "Cliff vesting releases nothing for a set period and then unlocks a chunk, while linear vesting accrues tokens continuously or in small periodic releases. Most team allocations combine both: a one-year cliff followed by linear vesting over several years. A cliff protects the project early; linear vesting avoids a single large unlock cliff that could pressure the price."
      },
      {
        "q": "Is a revocable vesting contract safe for investors?",
        "a": "It depends on who holds the revoke authority. If the project can revoke a team member's tokens, that is normal. If it can revoke investor tokens, the promise is weaker."
      },
      {
        "q": "How do I verify a vesting contract?",
        "a": "Read the contract source, the beneficiary and the timestamps on the explorer. Compare the address with the one published by the project."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-vesting-cliff-unlock-sell-pressure.html",
        "t": "What is an airdrop vesting cliff, and how does an unlock affect price?",
        "d": "A vesting cliff is a period during which a recipient's tokens are locked and release nothing; at the cliff date, a tranche unlocks and…"
      },
      {
        "h": "/qa/solana-streamflow-token-vesting-lock.html",
        "t": "How do I lock or stream team tokens with Streamflow on Solana?",
        "d": "Streamflow creates an on-chain vesting contract: you deposit SPL tokens into a stream with a start time, cliff, end time and recipient…"
      },
      {
        "h": "/qa/solana-deployer-dev-wallet-team-wallet-difference.html",
        "t": "What is the difference between the deployer, the dev wallet and a team wallet on Solana?",
        "d": "On Solana the deployer is the wallet that signed the token's creation transaction, the dev wallet is the creator wallet that holds the…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-team-allocation-norm",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Allocation",
    "question": "What team allocation is normal in a crypto token?",
    "shortQ": "A team and advisor allocation of roughly 10 to 20 percent of the total supply is common in crypto, usually with a one-year cliff and a three to four year vest. Allocations above a quarter of the supply can worry investors if the vest is short. What matters is not only the percentage but the lockup, the discipline of the team and whether the team also holds treasury or investor tokens through related entities.",
    "title": "Team Token Allocation: What Is Normal? | AutoCat",
    "desc": "A team and advisor allocation of roughly 10 to 20 percent of the total supply is common in crypto, usually with a one-year cliff and a three to four year vest.",
    "keywords": "crypto tokenomics team allocation norm, tokenomics allocation, team allocation normal",
    "lede": "The team share is a measure of alignment. A fair share with a real vest is credible; a large share with a short lock is a warning.",
    "short": [
      {
        "b": "10-20 percent is common.",
        "t": "The range reflects typical team and advisor roles. The team share is a measure of alignment."
      },
      {
        "b": "Vesting matters as much.",
        "t": "A one-year cliff plus multi-year vest is standard."
      },
      {
        "b": "Watch related wallets.",
        "t": "Team tokens disguised as treasury or investor holdings are a risk."
      }
    ],
    "blocks": [
      {
        "h": "The typical range",
        "p": [
          "Token allocations vary by sector and by how the project is funded. A venture-backed infrastructure project may give the team 15-20 percent; a fair-launch community token may have a smaller team share. The number is less important than whether it is disclosed and what the team delivers for it."
        ],
        "table": {
          "head": [
            "Team share",
            "Investor view"
          ],
          "rows": [
            [
              "Under 10%",
              "Modest, especially if the treasury is shared"
            ],
            [
              "10-20%",
              "Normal range with a multi-year vest"
            ],
            [
              "20-25%",
              "High; needs a strong product and long vest"
            ],
            [
              "Above 25%",
              "Raises concentration concerns"
            ],
            [
              "No cliff",
              "Strong red flag"
            ],
            [
              "Undisclosed related wallets",
              "Serious governance concern"
            ]
          ]
        }
      },
      {
        "h": "Why vesting matters",
        "p": [
          "The vesting is the crux. A team allocation with a one-year cliff and a four-year linear tail shows the team cannot exit before the product is live. A team allocation with no cliff or a short lock is effectively a large unlocked position that can be sold as soon as the price rises."
        ]
      },
      {
        "h": "Red flags to check",
        "p": [
          "Look beyond the team bucket. Advisors, the foundation, the treasury and a venture fund owned by the founders may all be related. Read the wallet list and check whether the same multisig signers control several buckets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What team allocation is normal in a crypto token?",
        "a": "A team and advisor allocation of roughly 10 to 20 percent of the total supply is common in crypto, usually with a one-year cliff and a three to four year vest. Allocations above a quarter of the supply can worry investors if the vest is short. What matters is not only the percentage but the lockup, the discipline of the team and whether the team also holds treasury or investor tokens through related entities."
      },
      {
        "q": "Do advisors count in the team allocation?",
        "a": "In most tokenomics charts they do, or they have a small separate bucket. The total insider share is team plus advisors plus related funds."
      },
      {
        "q": "Can a team sell tokens for personal expenses after the cliff?",
        "a": "After their lock expires, yes, unless they voluntarily extend it. Many teams disclose a sell plan to avoid surprising the market."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-deployer-burn-dev-allocation-check.html",
        "t": "How do I verify that a token deployer actually burned their own allocation?",
        "d": "Read the deployer's token account history for a transfer or burn instruction to the incinerator address…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      },
      {
        "h": "/qa/solana-deployer-dev-wallet-team-wallet-difference.html",
        "t": "What is the difference between the deployer, the dev wallet and a team wallet on Solana?",
        "d": "On Solana the deployer is the wallet that signed the token's creation transaction, the dev wallet is the creator wallet that holds the…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-investor-rounds-valuation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Valuation",
    "question": "How do seed, private and public rounds set a token price?",
    "shortQ": "Each funding round has a token price or a valuation. To get the per-token price, divide the post-money valuation by the fully diluted token supply, or divide the round investment by the tokens allocated for that round. Seed rounds usually price at a discount to the public round and include a vesting cliff. A rising round price is normal, but a large gap between the seed price and the public price invites scrutiny.",
    "title": "Crypto Funding Rounds and Token Price Math | AutoCat",
    "desc": "Each funding round has a token price or a valuation. To get the per-token price, divide the post-money valuation by the fully diluted token supply, or divide the round investment by the tokens…",
    "keywords": "crypto tokenomics investor rounds valuation, tokenomics valuation, seed private public",
    "lede": "A round price is a valuation divided by supply. The discount between rounds is the reward for early risk.",
    "short": [
      {
        "b": "Valuation divided by supply.",
        "t": "The per-token price follows from the FDV and total tokens. A round price is a valuation divided by supply."
      },
      {
        "b": "Early rounds are cheaper.",
        "t": "Seed and private investors take more risk for a discount."
      },
      {
        "b": "Vesting attaches.",
        "t": "Investors usually accept a lockup in exchange for the price."
      }
    ],
    "blocks": [
      {
        "h": "How a round price is calculated",
        "p": [
          "If a project raises at a 50 million dollar post-money valuation with a total supply of one billion tokens, the implied token price is 0.05 dollars per token. If the round buys 100 million tokens for 5 million dollars, the price is also 0.05 dollars. The post-money valuation includes the new money; the pre-money does not."
        ],
        "table": {
          "head": [
            "Round",
            "Typical timing",
            "Vesting"
          ],
          "rows": [
            [
              "Seed",
              "Before product-market fit",
              "1-2 year cliff or 1 year + linear"
            ],
            [
              "Private / strategic",
              "Before or during testnet",
              "6-12 month cliff, 2-3 year vest"
            ],
            [
              "Public / IDO",
              "Near TGE",
              "Short lock or immediate"
            ],
            [
              "Airdrop",
              "At or after TGE",
              "Claim window, sometimes vested"
            ],
            [
              "Launchpool / crowdsale",
              "At TGE",
              "Immediate or short vest"
            ]
          ]
        }
      },
      {
        "h": "The discount between rounds",
        "p": [
          "Private round prices are usually lower than the public sale price because those investors take earlier risk and accept a vesting schedule. The size of the discount can be a red flag to public buyers if it is huge: an early investor may sell into the public market after the cliff. Projects sometimes publish the discount or a chart of the rounds."
        ]
      },
      {
        "h": "How to read a cap table",
        "p": [
          "The cap table shows who holds what and at what price. Check the fully diluted valuation, the number of tokens in each round and the vesting. A low pre-money valuation with a small raise is not necessarily cheap for later buyers if huge new supply is created in the same round."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do seed, private and public rounds set a token price?",
        "a": "Each funding round has a token price or a valuation. To get the per-token price, divide the post-money valuation by the fully diluted token supply, or divide the round investment by the tokens allocated for that round. Seed rounds usually price at a discount to the public round and include a vesting cliff. A rising round price is normal, but a large gap between the seed price and the public price invites scrutiny."
      },
      {
        "q": "What does post-money valuation mean?",
        "a": "It is the value of the company or token project after the new investment is added. Dividing it by the fully diluted supply gives the price per token."
      },
      {
        "q": "Is a high round valuation good for the token?",
        "a": "It can raise expectations and make later gains harder. If the token trades far below the last private valuation, investors may call it a down round or a broken markup."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sec-private-key-seed-keystore-difference.html",
        "t": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
        "d": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed…"
      },
      {
        "h": "/qa/solana-keypair-json-64-bytes-vs-32-seed.html",
        "t": "Why does my Solana keypair JSON have 64 numbers when the seed is 32 bytes?",
        "d": "A Solana keypair JSON is 64 bytes, not 32"
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-token-price-from-raise",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Valuation",
    "question": "How do I calculate a token price from a funding round?",
    "shortQ": "Divide the post-money valuation by the fully diluted token supply, or divide the amount raised in the round by the number of tokens sold in that round. For example, a 20 million dollar post-money valuation with a 1 billion token supply implies 0.02 dollars per token. Make sure the supply figure is the total or fully diluted supply, not the circulating supply, or the price will be wrong.",
    "title": "Token Price from a Raise: Formula and Examples | AutoCat",
    "desc": "Divide the post-money valuation by the fully diluted token supply, or divide the amount raised in the round by the number of tokens sold in that round.",
    "keywords": "crypto tokenomics token price from raise, tokenomics valuation, calculate token price",
    "lede": "The formula is simple. The mistake is using circulating supply instead of fully diluted supply, or confusing pre-money with post-money.",
    "short": [
      {
        "b": "Post-money divided by total supply.",
        "t": "Gives the implied price per token when you use the fully diluted supply."
      },
      {
        "b": "Round amount divided by round tokens.",
        "t": "Gives the price paid in that sale."
      },
      {
        "b": "Use fully diluted supply.",
        "t": "Circulating supply gives a misleadingly high price."
      }
    ],
    "blocks": [
      {
        "h": "The two formulas",
        "p": [
          "Formula one: token price equals post-money valuation divided by the fully diluted supply. If the round raises 5 million dollars at a 45 million dollar pre-money, the post-money is 50 million. With 1 billion tokens, the price is 0.05 dollars. The investors' 5 million buys 100 million tokens."
        ],
        "table": {
          "head": [
            "Input",
            "Example"
          ],
          "rows": [
            [
              "Pre-money valuation",
              "45,000,000 USD"
            ],
            [
              "Round size",
              "5,000,000 USD"
            ],
            [
              "Post-money",
              "50,000,000 USD"
            ],
            [
              "Total token supply",
              "1,000,000,000"
            ],
            [
              "Implied token price",
              "0.05 USD"
            ],
            [
              "Tokens in round",
              "100,000,000"
            ]
          ]
        }
      },
      {
        "h": "A worked example",
        "p": [
          "Formula two: token price equals the investment in the round divided by the tokens allocated to that round. If an investor puts in 2 million dollars and receives 50 million tokens, the price is 0.04 dollars. Both formulas should give the same result when the valuation and the token amount are consistent."
        ]
      },
      {
        "h": "Common errors",
        "p": [
          "Common errors include using circulating supply instead of fully diluted supply, treating pre-money as post-money, forgetting that a round may use a different token or a simple agreement for future tokens with a discount, and mixing a token price with an equity price. Always check the unit and the supply definition."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate a token price from a funding round?",
        "a": "Divide the post-money valuation by the fully diluted token supply, or divide the amount raised in the round by the number of tokens sold in that round. For example, a 20 million dollar post-money valuation with a 1 billion token supply implies 0.02 dollars per token. Make sure the supply figure is the total or fully diluted supply, not the circulating supply, or the price will be wrong."
      },
      {
        "q": "Does a Simple Agreement for Future Tokens (SAFT) change the price?",
        "a": "A SAFT sets the token price or a discount to a future round. The implied price still comes from the valuation and the fully diluted supply, but the token may have a vesting schedule and a network launch condition."
      },
      {
        "q": "Why do two news articles quote different token prices?",
        "a": "They may use different supply figures, pre-money vs post-money or different round prices. Check the source and the fully diluted supply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-hyperliquid-funding-hourly-formula.html",
        "t": "How does Hyperliquid calculate its hourly funding rate?",
        "d": "Hyperliquid computes an 8-hour-style funding rate from the average premium index — sampled every 5 seconds over the hour and measured…"
      },
      {
        "h": "/qa/javascript-tofixed-rounding-1-005.html",
        "t": "Why does (1.005).toFixed(2) return \"1.00\"?",
        "d": "Why toFixed rounds 1.005 down"
      },
      {
        "h": "/qa/python-round-half-even.html",
        "t": "Why does Python round(2.5) give 2 and not 3?",
        "d": "round(2.5) is 2: Python rounds half to even"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-emission-inflation-schedule",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Emissions",
    "question": "How do I design an annual token emission schedule?",
    "shortQ": "Start with the total supply and separate the allocation from the emission. Decide how many tokens enter circulation each year through staking rewards, liquidity mining or ecosystem grants, then model the annual inflation rate as new emissions divided by existing supply. A common design lowers the emission rate each year or halves it at interval milestones, so the inflation rate falls over time.",
    "title": "Designing a Token Emission and Inflation Schedule | AutoCat",
    "desc": "Start with the total supply and separate the allocation from the emission. Decide how many tokens enter circulation each year through staking rewards, liquidity mining or ecosystem grants, then…",
    "keywords": "crypto tokenomics emission inflation schedule, tokenomics emissions, design annual token",
    "lede": "An emission schedule is a promise about how fast new supply will arrive. It should be transparent, predictable and tied to real network activity.",
    "short": [
      {
        "b": "Emission is annual new supply.",
        "t": "It drives the inflation rate and sell pressure. An emission schedule is a promise about how fast new supply will arrive."
      },
      {
        "b": "Decay over time.",
        "t": "Lower the rate each year or via halving stages."
      },
      {
        "b": "Tie it to a budget.",
        "t": "Emissions pay rewards, not unlimited spending."
      }
    ],
    "blocks": [
      {
        "h": "The pieces of an emission schedule",
        "p": [
          "An emission schedule starts from the total supply and the share reserved for rewards. If one billion tokens exist and 300 million are kept for staking rewards over ten years, the schedule says how many of those 300 million enter circulation each year. The rest remain locked in the reward contract."
        ],
        "table": {
          "head": [
            "Year",
            "Emission (tokens)",
            "Inflation on 1B base"
          ],
          "rows": [
            [
              "1",
              "100,000,000",
              "10.0%"
            ],
            [
              "2",
              "80,000,000",
              "7.3%"
            ],
            [
              "3",
              "64,000,000",
              "5.4%"
            ],
            [
              "4",
              "51,200,000",
              "4.1%"
            ],
            [
              "5",
              "40,960,000",
              "3.1%"
            ]
          ]
        }
      },
      {
        "h": "How to calculate inflation",
        "p": [
          "Annual inflation is new emissions divided by the circulating supply at the start of the year. If 1 billion tokens are already circulating and 50 million new tokens are emitted that year, inflation is five percent on the circulating base. As the base grows, the same token emission is a lower percentage."
        ]
      },
      {
        "h": "Decay and halving designs",
        "p": [
          "A decay schedule reduces emissions over time, for example by 10-20 percent a year or by halving every four years. A fixed inflation rate that never falls is common for some networks but can be heavy for a small float. Model the supply, the reward owners and the selling pressure, not just the headline APY."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I design an annual token emission schedule?",
        "a": "Start with the total supply and separate the allocation from the emission. Decide how many tokens enter circulation each year through staking rewards, liquidity mining or ecosystem grants, then model the annual inflation rate as new emissions divided by existing supply. A common design lowers the emission rate each year or halves it at interval milestones, so the inflation rate falls over time."
      },
      {
        "q": "Should emissions be set by a fixed formula or by governance?",
        "a": "A formula is predictable for stakers. Governance can adjust for network needs but can also become a source of uncertainty. Many projects start with a formula and give governance a limited role."
      },
      {
        "q": "Can emission rewards be changed after launch?",
        "a": "If the staking contract and the reward schedule are controlled by governance, higher emissions can be voted through. Immutable schedules can only be changed by upgrading the code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldev-getinflationrate-initial-annual.html",
        "t": "How do I read Solana's current inflation rate from RPC?",
        "d": "Call getInflationRate to get the cluster's annual inflation rate for an epoch, split into total, validator and foundation shares. The…"
      },
      {
        "h": "/qa/crypto-soldefi-validator-warmup-epoch-schedule.html",
        "t": "Why does the first epoch of a new validator earn less?",
        "d": "New stake delegated to a new validator goes through warmup, so its effective stake is below the delegated amount during the first epoch. A…"
      },
      {
        "h": "/qa/crypto-mining-halving-subsidy-schedule-2028.html",
        "t": "When is the next Bitcoin halving and how does the block subsidy change?",
        "d": "Bitcoin's next halving occurs when block height reaches 1,050,000, expected around 2028, and cuts the block subsidy from 3.125 BTC to…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-staking-yield-source",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Staking",
    "question": "Where does staking yield actually come from?",
    "shortQ": "Staking yield comes from new token issuance (inflation), transaction fees and priority fees, and sometimes MEV or tips. A validator or staking pool shares those rewards with delegators after commission. If the yield is paid in the same token as the stake, the real yield is lower than the nominal rate when supply grows; a yield paid in another asset or from protocol revenue is real yield.",
    "title": "Where Staking Yield Comes From in Crypto | AutoCat",
    "desc": "Staking yield comes from new token issuance (inflation), transaction fees and priority fees, and sometimes MEV or tips.",
    "keywords": "crypto tokenomics staking yield source, tokenomics staking, staking yield actually",
    "lede": "A staking APY is not interest from a bank. It is paid in the same token from inflation, fees and tips, and it dilutes holders who do not stake.",
    "short": [
      {
        "b": "Inflation pays most of it.",
        "t": "New tokens are minted as staking rewards. A staking APY is not interest from a bank."
      },
      {
        "b": "Fees and MEV add to it.",
        "t": "Network activity and priority fees boost rewards."
      },
      {
        "b": "Token-denominated yield dilutes.",
        "t": "A high APY can still lose value if supply grows."
      }
    ],
    "blocks": [
      {
        "h": "The three reward sources",
        "p": [
          "Most proof-of-stake networks pay stakers new issuance and transaction fees. On Solana, staking rewards come from inflation, priority fees and Jito tips or MEV rebates depending on the validator's setup. A staking pool takes a commission and passes the rest to delegators. The APY you see is a projection from recent epochs."
        ],
        "table": {
          "head": [
            "Reward source",
            "Paid by",
            "Risk"
          ],
          "rows": [
            [
              "Inflation",
              "Protocol issuance",
              "Dilution; price may fall"
            ],
            [
              "Transaction fees",
              "Network users",
              "Lower when activity drops"
            ],
            [
              "Priority fees / tips",
              "Traders and bots",
              "Volatile and MEV-related"
            ],
            [
              "MEV rebates",
              "Validator or Jito",
              "Depends on the client setup"
            ],
            [
              "Protocol revenue in another asset",
              "Project treasury",
              "Real yield, but revenue can fall"
            ]
          ]
        }
      },
      {
        "h": "Nominal vs real yield",
        "p": [
          "If the reward is paid in the same asset, the nominal yield is partly offset by dilution. Suppose supply grows five percent and a staker earns eight percent in tokens: their share of the network grows only about three percent relative to the total. If the token falls in price, the dollar return can be negative."
        ]
      },
      {
        "h": "How to compare staking options",
        "p": [
          "Real yield is a return funded by fees or revenue in an asset that is not printed for the reward. A staking product paid in the same token should be compared with the inflation rate and the validator's performance. Check the commission, the validator's uptime and the lockup or unbonding period before delegating."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does staking yield actually come from?",
        "a": "Staking yield comes from new token issuance (inflation), transaction fees and priority fees, and sometimes MEV or tips. A validator or staking pool shares those rewards with delegators after commission. If the yield is paid in the same token as the stake, the real yield is lower than the nominal rate when supply grows; a yield paid in another asset or from protocol revenue is real yield."
      },
      {
        "q": "Is a higher staking APY always better?",
        "a": "No. A high APY paid in an inflationary token can dilute you. Compare the inflation rate, the validator's commission and the token's price risk."
      },
      {
        "q": "What is liquid staking yield?",
        "a": "The staking rewards minus the liquid staking protocol's fee. LSTs trade on the market, so you also take the LST's price and peg risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-avs-restaking-rewards.html",
        "t": "What is an AVS in EigenLayer restaking, and where do restaking rewards come from?",
        "d": "An Actively Validated Service (AVS) is a protocol that uses EigenLayer's delegated stake to secure its operations; rewards come from the…"
      },
      {
        "h": "/qa/solana-jitosol-mev-tip-yield-share.html",
        "t": "How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?",
        "d": "JitoSOL's yield has two parts — Solana's baseline staking inflation, which dominates, and a variable addition from Jito MEV tips routed to…"
      },
      {
        "h": "/qa/solana-lst-validator-commission-yield.html",
        "t": "How do validator commissions change an LST's yield and exchange rate?",
        "d": "Each validator in the stake pool's set takes a commission percentage from the rewards it produces before the pool receives them, so higher…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-real-yield-vs-inflation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Staking",
    "question": "What is the difference between real yield and token inflation yield?",
    "shortQ": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading fees paid in USDC. Inflation yield is paid in the protocol's own token through new supply, which dilutes all holders. A 20 percent inflating yield is not equivalent to a 10 percent real yield: the first depends on the token's price holding and on new buyers absorbing the supply.",
    "title": "Real Yield vs Token Inflation Yield | AutoCat",
    "desc": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading fees paid in USDC.",
    "keywords": "crypto tokenomics real yield vs inflation, tokenomics staking, difference real yield",
    "lede": "Real yield is money the protocol earned. Inflation yield is money the protocol printed. They look the same in an APY but behave differently.",
    "short": [
      {
        "b": "Real yield comes from fees.",
        "t": "Revenue from users, paid in a stable or major asset. Real yield is money the protocol earned."
      },
      {
        "b": "Inflation yield is printed.",
        "t": "New tokens dilute holders who do not stake."
      },
      {
        "b": "Compare the funding source.",
        "t": "Read where the reward is coming from."
      }
    ],
    "blocks": [
      {
        "h": "How to tell the two apart",
        "p": [
          "A protocol that earns trading fees can pay them to stakers or liquidity providers in USDC, ETH or another asset. That is real yield because the payment is funded by revenue. If activity falls, the yield falls, which is an honest signal."
        ],
        "table": {
          "head": [
            "Yield type",
            "Paid in",
            "Backed by"
          ],
          "rows": [
            [
              "Real yield",
              "Stable or major asset",
              "Fees and revenue"
            ],
            [
              "Inflation yield",
              "Protocol token",
              "New issuance"
            ],
            [
              "Mixed yield",
              "Both",
              "Fees plus emissions"
            ],
            [
              "MEV or priority fee yield",
              "Staked asset",
              "Network users"
            ],
            [
              "Points or token bribes",
              "Future token",
              "Treasury or ecosystem budget"
            ]
          ]
        }
      },
      {
        "h": "Why inflation yield can fail",
        "p": [
          "An inflation yield is paid in the protocol's token. It transfers value from holders who do not stake to stakers and depends on demand for the token. In a falling market, the token reward can be worth less than the stake itself; in a market where new supply is not absorbed, the price declines and the APY looks high only in token terms."
        ]
      },
      {
        "h": "How protocols move to real yield",
        "p": [
          "Mature protocols often split the yield: fees paid as real yield and token emissions as an incentive to bootstrap usage. The dashboard should show both numbers separately. When you see an APY, ask what asset pays it, what revenue backs it and how much supply is being issued to fund it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between real yield and token inflation yield?",
        "a": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading fees paid in USDC. Inflation yield is paid in the protocol's own token through new supply, which dilutes all holders. A 20 percent inflating yield is not equivalent to a 10 percent real yield: the first depends on the token's price holding and on new buyers absorbing the supply."
      },
      {
        "q": "Is an inflation yield always bad?",
        "a": "Not always. It can bootstrap a network and reward users early. It becomes a problem when it is the only yield and the supply cannot be absorbed."
      },
      {
        "q": "How do I check if a yield is real?",
        "a": "Look for a revenue dashboard, the reward token and the contract that pays it. If the reward is minted by the protocol and not funded by fees, it is inflation."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-multiple-pools-different-prices-real.html",
        "t": "A Solana token has several pools with different prices — which one is the real market?",
        "d": "The pool that carries the volume and the deepest liquidity is the real market: it is the one arbitrage keeps aligned with the others, the…"
      },
      {
        "h": "/qa/crypto-stable-usds-savings-rate-dai-difference.html",
        "t": "What is the difference between USDS and DAI, and where does the savings rate come from?",
        "d": "Sky (formerly MakerDAO) launched USDS as an upgraded stablecoin that can be converted 1:1 from DAI; DAI remains in circulation and…"
      },
      {
        "h": "/qa/solana-jitosol-mev-tip-yield-share.html",
        "t": "How much of JitoSOL's yield comes from Jito MEV tips rather than inflation?",
        "d": "JitoSOL's yield has two parts — Solana's baseline staking inflation, which dominates, and a variable addition from Jito MEV tips routed to…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-buyback-and-burn",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Supply",
    "question": "How does a token buyback and burn work?",
    "shortQ": "In a buyback and burn, the protocol uses revenue or treasury funds to buy its own token on the market and then sends the tokens to a burn address or a burn function, permanently removing them from supply. The aim is to reduce supply and signal confidence in the token's value. Its effect depends on real revenue, transparency about the wallet and whether the bought tokens are actually burned and not held in another treasury.",
    "title": "Token Buyback and Burn: Mechanics and Effects | AutoCat",
    "desc": "In a buyback and burn, the protocol uses revenue or treasury funds to buy its own token on the market and then sends the tokens to a burn address or a burn function, permanently removing them from…",
    "keywords": "crypto tokenomics buyback and burn, tokenomics supply, token buyback burn",
    "lede": "A buyback uses money to buy tokens and a burn removes them. If either half is hidden or funded by printing new tokens, the mechanism is mostly theatre.",
    "short": [
      {
        "b": "Buyback uses revenue.",
        "t": "The protocol buys its token from the market. A buyback uses money to buy tokens and a burn removes them."
      },
      {
        "b": "Burn removes supply.",
        "t": "Tokens go to an unspendable address or burn function."
      },
      {
        "b": "Verify on-chain.",
        "t": "Check the buy transactions and the burn address."
      }
    ],
    "blocks": [
      {
        "h": "The two halves",
        "p": [
          "A buyback and burn programme uses protocol revenue, fees or a treasury allocation to buy the token on a DEX or CEX and then destroys it. The burn reduces total supply, so each remaining token represents a larger share of the network. Some protocols do it automatically in a contract; others do it quarterly by a treasury decision."
        ],
        "table": {
          "head": [
            "Funding source",
            "Real buyback?"
          ],
          "rows": [
            [
              "Protocol fees and revenue",
              "Yes"
            ],
            [
              "Treasury cash in stablecoins",
              "Yes, if it is not printed"
            ],
            [
              "New token issuance to fund the buy",
              "No; dilutes then buys"
            ],
            [
              "Tokens sent to a team-held burn wallet",
              "Not a true burn"
            ],
            [
              "Tokens sent to a zero address or burn function",
              "Verifiable burn"
            ]
          ]
        }
      },
      {
        "h": "What makes it credible",
        "p": [
          "Credibility depends on the funding source and verification. Revenue-funded buybacks with on-chain proof of the buy and the burn can be checked. A treasury that sells tokens to buy back tokens is moving supply around rather than reducing it. A burn wallet that is controlled by the team is not a true burn unless the tokens are sent to a verifiable dead address or the supply is reduced in the contract."
        ]
      },
      {
        "h": "What to watch for",
        "p": [
          "Watch the total supply and the burn address. A 'burn' that sends tokens to a wallet the team still controls can be reversed. Read the disclosure: how much was bought, at what average price, who executed the buy and where the burn transaction is."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a token buyback and burn work?",
        "a": "In a buyback and burn, the protocol uses revenue or treasury funds to buy its own token on the market and then sends the tokens to a burn address or a burn function, permanently removing them from supply. The aim is to reduce supply and signal confidence in the token's value. Its effect depends on real revenue, transparency about the wallet and whether the bought tokens are actually burned and not held in another treasury."
      },
      {
        "q": "Does a buyback guarantee the price rises?",
        "a": "No. The amount can be small relative to daily volume. A buyback can slow selling but cannot create demand on its own."
      },
      {
        "q": "How do I verify a burn?",
        "a": "Look at the burn transaction and the token contract's total supply. The burn should reduce total supply or send tokens to an address with no private key."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "How do I burn an SPL token and close the token account to get its rent back?",
        "d": "Burn the exact base-unit balance, then close the empty account to reclaim its rent"
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Is a “burn this NFT to claim an airdrop” site a scam?",
        "d": "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer"
      },
      {
        "h": "/qa/solana-sol-incinerator-burn-scam-nft.html",
        "t": "Is the “burn this NFT with sol-incinerator” airdrop a scam?",
        "d": "Yes — an airdropped NFT that tells you to connect your wallet and burn it through a link is a phishing pattern; the real sol-incinerator…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-burn-from-supply",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Supply",
    "question": "Should burning tokens raise the token price?",
    "shortQ": "Burning reduces total supply, which raises the value of each remaining token only if demand stays the same. In practice the price effect is small unless the burn is large relative to supply and the market trusts the mechanism. A burn funded by new issuance or used as a substitute for revenue does not create value. Its real effect is a transparent supply reduction, not a guaranteed price increase.",
    "title": "Does Burning Tokens Raise the Price? | AutoCat",
    "desc": "Burning reduces total supply, which raises the value of each remaining token only if demand stays the same.",
    "keywords": "crypto tokenomics burn from supply, tokenomics supply, burning tokens raise",
    "lede": "A burn shrinks the pie; it does not make people hungrier. Price depends on demand and on whether the burn is real.",
    "short": [
      {
        "b": "Supply falls.",
        "t": "Each remaining token is a larger share of the network. A burn shrinks the pie; it does not make people hungrier."
      },
      {
        "b": "Demand must hold.",
        "t": "Without buyers, a smaller supply can still fall in price."
      },
      {
        "b": "Check the mechanism.",
        "t": "Real burns are on-chain and irreversible."
      }
    ],
    "blocks": [
      {
        "h": "The arithmetic of a burn",
        "p": [
          "If a token has one billion supply and burns 100 million, the remaining supply is 900 million. At the same market cap, the price per token would rise about 11 percent. If the burn is 0.1 percent of supply, the effect is negligible. Most announcement-driven burns are small compared with daily volume."
        ],
        "table": {
          "head": [
            "Burn size",
            "Price effect at constant market cap"
          ],
          "rows": [
            [
              "0.1% of supply",
              "About +0.1%"
            ],
            [
              "1% of supply",
              "About +1%"
            ],
            [
              "5% of supply",
              "About +5.3%"
            ],
            [
              "10% of supply",
              "About +11.1%"
            ],
            [
              "50% of supply",
              "About +100%"
            ],
            [
              "Burn funded by new issuance",
              "Neutral or negative"
            ]
          ]
        }
      },
      {
        "h": "Why price does not follow automatically",
        "p": [
          "Demand is not fixed. A burn event can attract buyers for a day, then fade. If the project has no revenue or utility, the smaller supply still has little reason to be held. If the burn is funded by selling other assets or by new token issuance, the net effect on holders can be neutral or negative."
        ]
      },
      {
        "h": "How to judge a burn programme",
        "p": [
          "Judge a burn programme by its source and size: is it funded from revenue, how often does it happen, what percentage of supply is burned and can you verify the transaction? A transparent automatic burn from fees is more credible than a one-off manual burn announced during a price drop."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should burning tokens raise the token price?",
        "a": "Burning reduces total supply, which raises the value of each remaining token only if demand stays the same. In practice the price effect is small unless the burn is large relative to supply and the market trusts the mechanism. A burn funded by new issuance or used as a substitute for revenue does not create value. Its real effect is a transparent supply reduction, not a guaranteed price increase."
      },
      {
        "q": "Is a burn the same as a buyback?",
        "a": "No. A buyback uses money to buy tokens from holders; a burn destroys supply. Many programmes combine both: buy then burn."
      },
      {
        "q": "Does burning reduce the FDV?",
        "a": "Yes, if total supply falls and the price is unchanged. It also lowers the future supply that could dilute holders."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-verify-lp-burned-incinerator.html",
        "t": "How do I verify that a Solana pool's LP tokens are burned at the incinerator address?",
        "d": "Find the pool's LP mint, read its total supply with getTokenSupply, then read the incinerator's…"
      },
      {
        "h": "/qa/solana-fake-burned-liquidity-second-pool.html",
        "t": "How do projects fake burned liquidity by burning a second, tiny pool?",
        "d": "A project can create a second pool for the same token, put a few dollars of liquidity in it and burn that pool's LP tokens, then point at…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-permissioned-burn.html",
        "t": "What is Token-2022 permissioned burn, and how does burning need approval?",
        "d": "Permissioned burn is a Token-2022 extension that makes burning require authorization from a designated burn authority instead of only the…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-ve-tokenomics-lock",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Governance",
    "question": "What is vote-escrow (ve) tokenomics?",
    "shortQ": "Vote-escrow (ve) tokenomics lets holders lock their tokens for a period to receive voting power and, often, a share of fees. The longer the lock, the more voting power the locked amount carries. Locked tokens cannot be sold, which reduces circulating supply and aligns the voter with the long term. Examples include veCRV, veAERO and other Curve-style designs.",
    "title": "Vote-Escrow (ve) Tokenomics Explained | AutoCat",
    "desc": "Vote-escrow (ve) tokenomics lets holders lock their tokens for a period to receive voting power and, often, a share of fees.",
    "keywords": "crypto tokenomics ve tokenomics lock, tokenomics governance, vote escrow tokenomics",
    "lede": "ve models turn a token into a long-term commitment: lock it for weeks or years to get votes and a share of revenue, and accept that you cannot sell while locked.",
    "short": [
      {
        "b": "Lock to vote.",
        "t": "The token is held in a contract for a chosen period. ve models turn a token into a long-term commitment: lock it for weeks or years to get votes and a share of revenue, and accept that you cannot sell while locked."
      },
      {
        "b": "Longer lock = more power.",
        "t": "Voting weight rises with the lock time."
      },
      {
        "b": "Less float.",
        "t": "Locked tokens leave the tradable supply."
      }
    ],
    "blocks": [
      {
        "h": "The basic mechanism",
        "p": [
          "In a vote-escrow system, a holder deposits tokens into a lock contract for a chosen period, often between one week and four years. The contract gives voting power, usually proportional to the amount and the remaining lock time, and may distribute a share of trading fees to the locker. Early exit is usually not possible without forfeiting."
        ],
        "table": {
          "head": [
            "Lock period",
            "Voting power (example)",
            "Liquidity"
          ],
          "rows": [
            [
              "1 week",
              "Lowest",
              "Locked until expiry"
            ],
            [
              "6 months",
              "Medium",
              "Locked"
            ],
            [
              "1 year",
              "High",
              "Locked"
            ],
            [
              "4 years",
              "Maximum",
              "Locked"
            ],
            [
              "No lock, just stake",
              "Governance or fee only",
              "Withdrawable"
            ]
          ]
        }
      },
      {
        "h": "Why projects use it",
        "p": [
          "Projects use ve designs to reduce selling pressure, give governance power to committed holders and align decisions with the long term. It also creates a market for voting power: other protocols may pay lockers to vote for their liquidity pool. That bribery or vote market is a design feature in some ecosystems and a governance risk in others."
        ]
      },
      {
        "h": "The risks for holders",
        "p": [
          "The risks include illiquidity, a lockup that outlasts your plans, and a token price that falls while you cannot sell. Some designs allow a permanent lock or a decaying lock. Read the lock terms and the fee share before deciding how long to lock."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is vote-escrow (ve) tokenomics?",
        "a": "Vote-escrow (ve) tokenomics lets holders lock their tokens for a period to receive voting power and, often, a share of fees. The longer the lock, the more voting power the locked amount carries. Locked tokens cannot be sold, which reduces circulating supply and aligns the voter with the long term. Examples include veCRV, veAERO and other Curve-style designs."
      },
      {
        "q": "Is locked ve-token supply counted in market cap?",
        "a": "Data providers differ. Locked tokens are usually not circulating, but they can be unlocked at expiry, so the FDV still includes them."
      },
      {
        "q": "Can someone buy my vote?",
        "a": "In some ve systems a third party can pay you to vote a certain way, and the protocol may allow it. Check the governance rules and whether vote buying is restricted."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-curve-gauge-crv-boost.html",
        "t": "How does Curve gauge voting work, and how does locking CRV boost LP rewards?",
        "d": "Liquidity providers stake their Curve LP tokens in a gauge to earn CRV; the gauge's emission rate is set by gauge weight votes, and users…"
      },
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      },
      {
        "h": "/qa/solana-spl-governance-realm-vote-weight.html",
        "t": "How is voting weight counted in an SPL Governance realm, and why didn't my vote count?",
        "d": "SPL Governance weighs a vote from the governing tokens deposited in your TokenOwnerRecord for that realm, capped by the realm's max vote…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-points-to-token-conversion",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Incentives",
    "question": "How should a points program convert into a token airdrop?",
    "shortQ": "A points program should publish the conversion rule, the snapshot dates and the eligibility criteria before users spend money or time. Common designs convert points to tokens at a fixed rate per million points, scale the allocation by a multiplier for early users, or use a tiered table. Caps and anti-sybil filters protect the pool. Detect the points pool by wallet and behaviour, and reserve part of the pool for future seasons.",
    "title": "Points to Token Conversion: Fair Airdrop Rules | AutoCat",
    "desc": "A points program should publish the conversion rule, the snapshot dates and the eligibility criteria before users spend money or time.",
    "keywords": "crypto tokenomics points to token conversion, tokenomics incentives, points program convert",
    "lede": "Points are a promise. The conversion rate, the snapshot and the filters determine whether users feel rewarded or cheated.",
    "short": [
      {
        "b": "Publish the rule early.",
        "t": "Users need to know how points become tokens. Points are a promise."
      },
      {
        "b": "Use snapshots and caps.",
        "t": "Dates and maximum allocations prevent surprises."
      },
      {
        "b": "Filter sybils.",
        "t": "Farming wallets should not take the community pool."
      }
    ],
    "blocks": [
      {
        "h": "Common conversion models",
        "p": [
          "The simplest model sets a fixed rate: one million points equals a set amount of tokens, subject to a cap per wallet. Tiered models give a multiplier to early seasons or to higher activity. Some programs convert points through a formula that balances the total pool and the total points after the snapshot, so the per-point value is only known at the end."
        ],
        "table": {
          "head": [
            "Model",
            "How conversion works"
          ],
          "rows": [
            [
              "Fixed rate",
              "Points x a published factor, capped"
            ],
            [
              "Pool proportional",
              "Total pool divided by total points at snapshot"
            ],
            [
              "Tiered",
              "Different rates by season or loyalty tier"
            ],
            [
              "Vested reward",
              "Tokens released with a cliff or linear vest"
            ],
            [
              "Mixed",
              "Part liquid, part vested"
            ]
          ]
        }
      },
      {
        "h": "What to disclose before launch",
        "p": [
          "Before users earn points, publish the program terms: what actions earn points, when snapshots occur, how the conversion will be set, whether points expire and which wallets are excluded. If the conversion rate depends on a future token price or a pool size, say so and give an example."
        ]
      },
      {
        "h": "Avoiding disputes",
        "p": [
          "Sybil filtering is part of the design. Clusters of wallets funded by one source or behaving in lockstep may be excluded. Publish the appeal route. Keep a reserve or a second season so the first conversion does not empty the reward pool."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should a points program convert into a token airdrop?",
        "a": "A points program should publish the conversion rule, the snapshot dates and the eligibility criteria before users spend money or time. Common designs convert points to tokens at a fixed rate per million points, scale the allocation by a multiplier for early users, or use a tiered table. Caps and anti-sybil filters protect the pool. Detect the points pool by wallet and behaviour, and reserve part of the pool for future seasons."
      },
      {
        "q": "Should the conversion rate be fixed or dynamic?",
        "a": "A fixed rate is easier to understand but can drain the pool if the points supply is not controlled. A proportional rate balances the pool but makes the reward uncertain until the snapshot."
      },
      {
        "q": "Can a project change the points rules after launch?",
        "a": "It can if the terms allow it, but sudden changes damage trust. Publish the change with a reason and give users time to react."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-points-program-how-works.html",
        "t": "How do crypto points programs work before a token launch?",
        "d": "A points program is an off-chain ledger that rewards wallet activity — trading volume, deposits, lending, referrals, quests — with points…"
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
    "slug": "crypto-tokenomics-x-to-earn-sustainability",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Incentives",
    "question": "Why do move-to-earn and play-to-earn models fail?",
    "shortQ": "Move-to-earn and play-to-earn models often fail when the reward is paid in a new token whose only buyer is another user hoping to earn. If the rewards exceed the revenue from new users or fees, the token supply grows faster than demand and the price falls. When the token falls, the reward is no longer worth the effort and the user base collapses. Sustainable models pay from fees or external revenue.",
    "title": "Why Move-to-Earn and Play-to-Earn Models Fail | AutoCat",
    "desc": "Move-to-earn and play-to-earn models often fail when the reward is paid in a new token whose only buyer is another user hoping to earn.",
    "keywords": "crypto tokenomics x to earn sustainability, tokenomics incentives, move earn play",
    "lede": "X-to-earn works while new users buy the token. When growth slows, the rewards become supply with no buyer, and the loop reverses.",
    "short": [
      {
        "b": "Rewards come from new buyers.",
        "t": "The token has no outside demand. X-to-earn works while new users buy the token."
      },
      {
        "b": "Supply outruns demand.",
        "t": "Emissions dilute the price."
      },
      {
        "b": "Fees must pay rewards.",
        "t": "Real revenue makes a model last."
      }
    ],
    "blocks": [
      {
        "h": "The pump-and-drain loop",
        "p": [
          "A typical play-to-earn project sells tokens or NFTs to new users, then pays a daily reward in the token to existing players. If the reward is high, players spend time and money to earn it. The token price holds only while new money enters faster than rewards are sold. Once growth slows, the selling overwhelms the buyers and the token collapses."
        ],
        "table": {
          "head": [
            "Reward source",
            "Likely lifespan"
          ],
          "rows": [
            [
              "New user deposits only",
              "Collapses when growth slows"
            ],
            [
              "Trading fees on the game market",
              "Can last if activity is real"
            ],
            [
              "Sponsor or advertising revenue",
              "Can subsidise rewards"
            ],
            [
              "Token emissions with no buyer",
              "Price falls with supply"
            ],
            [
              "Cosmetic or skill rewards",
              "Lower value but no dilution"
            ]
          ]
        }
      },
      {
        "h": "How to make it sustainable",
        "p": [
          "A sustainable model pays rewards from an external revenue source: fees on marketplace trades, entry fees from advertisers, or a service that users or sponsors pay for. The token can still exist, but the reward is not funded solely by new buyers. Some games make the reward cosmetic or tied to skill so it is not a yield."
        ]
      },
      {
        "h": "What to ask before joining",
        "p": [
          "Before joining, ask where the reward money comes from, what share of the token supply is emitted per day and who buys the token besides new players. If the answer is 'new users', the model is a cycle that needs endless growth."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do move-to-earn and play-to-earn models fail?",
        "a": "Move-to-earn and play-to-earn models often fail when the reward is paid in a new token whose only buyer is another user hoping to earn. If the rewards exceed the revenue from new users or fees, the token supply grows faster than demand and the price falls. When the token falls, the reward is no longer worth the effort and the user base collapses. Sustainable models pay from fees or external revenue."
      },
      {
        "q": "Can a play-to-earn game survive after the token falls?",
        "a": "It can if it has gameplay and revenue separate from the token. Most that depended on the reward do not."
      },
      {
        "q": "Is a high daily reward a red flag?",
        "a": "Yes when combined with a low entry price and no revenue. It is usually a sign that the reward will be paid in a falling token."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-vs-spl-token-swap-fails.html",
        "t": "Why does a Token-2022 token show a balance but fail to swap?",
        "d": "Why a Token-2022 balance shows but the swap fails"
      },
      {
        "h": "/qa/solana-failed-transaction-census.html",
        "t": "How many Solana transactions in a block actually fail?",
        "d": "238 of 523 failed: a block's failure census"
      },
      {
        "h": "/qa/curl-silent-vs-fail-flags.html",
        "t": "Why does curl -sf print nothing when the request fails?",
        "d": "-s hides, -S shows, -f fails"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-treasury-runway-calculation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Treasury",
    "question": "How do I calculate a DAO's treasury runway?",
    "shortQ": "Runway is the treasury value divided by the monthly net burn. Count only liquid or readily convertible assets, subtract the obligations due in the period and use a conservative price for volatile tokens. For example, a treasury with 3 million dollars of stablecoins and 2 million dollars of a volatile token might count only the stablecoins and a discounted value of the token. Runway tells the DAO how long it can fund its team and grants.",
    "title": "DAO Treasury Runway: How to Calculate It | AutoCat",
    "desc": "Runway is the treasury value divided by the monthly net burn. Count only liquid or readily convertible assets, subtract the obligations due in the period and use a conservative price for volatile…",
    "keywords": "crypto tokenomics treasury runway calculation, tokenomics treasury, calculate treasury runway",
    "lede": "Runway is a survival number. It starts with the liquid assets you can actually sell, not the headline treasury value.",
    "short": [
      {
        "b": "Liquid assets first.",
        "t": "Stablecoins and blue-chip tokens are real runway. Runway is a survival number."
      },
      {
        "b": "Net monthly burn.",
        "t": "Recurring costs minus recurring revenue."
      },
      {
        "b": "Stress the price.",
        "t": "Use a conservative value for the DAO's own token."
      }
    ],
    "blocks": [
      {
        "h": "The formula",
        "p": [
          "Runway in months equals liquid treasury value divided by the average monthly net burn. Net burn is monthly operating costs, grants and obligations minus recurring revenue. If the treasury holds 3 million in stablecoins and burns 150,000 a month, the runway is 20 months."
        ],
        "table": {
          "head": [
            "Asset",
            "Count in base runway?"
          ],
          "rows": [
            [
              "USDC, USDT, DAI",
              "Yes, at face value"
            ],
            [
              "ETH and BTC",
              "Yes, with a conservative discount"
            ],
            [
              "DAO's own token",
              "No or heavily discounted"
            ],
            [
              "Locked or staked tokens",
              "Only when and if liquid"
            ],
            [
              "Grants receivable",
              "Only if contractually committed"
            ],
            [
              "Pending vesting obligations",
              "Subtract from runway"
            ]
          ]
        }
      },
      {
        "h": "Which assets to count",
        "p": [
          "Count only assets the DAO can sell without moving the price against itself. A large amount of the DAO's own token is not equivalent to cash: selling it may crash the price. Apply a discount or exclude it from the base case, and show a separate scenario with the token. Include obligations such as vesting payouts, grants already committed and contract liabilities."
        ]
      },
      {
        "h": "What can change the number",
        "p": [
          "Runway changes with the market, the burn and the revenue. Update the dashboard monthly and publish the assumptions. A DAO that counts its own token at the market price and assumes it can sell at that price often discovers the runway is far shorter than shown."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I calculate a DAO's treasury runway?",
        "a": "Runway is the treasury value divided by the monthly net burn. Count only liquid or readily convertible assets, subtract the obligations due in the period and use a conservative price for volatile tokens. For example, a treasury with 3 million dollars of stablecoins and 2 million dollars of a volatile token might count only the stablecoins and a discounted value of the token. Runway tells the DAO how long it can fund its team and grants."
      },
      {
        "q": "How many months of runway should a DAO hold?",
        "a": "Many aim for 12-24 months of operating costs. The right number depends on revenue and on whether the DAO can raise or cut spending."
      },
      {
        "q": "Should runway include future token unlocks?",
        "a": "No. An unlocked token is not cash until it is sold, and selling it affects the price. Show it in a separate scenario."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wallet-pnl-cost-basis-calculation.html",
        "t": "How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?",
        "d": "Real PnL is what you put in minus what you took out, valued in a stable unit: track every SOL deposit and withdrawal, convert each trade…"
      },
      {
        "h": "/qa/solana-raydium-pool-apr-fees-calculation.html",
        "t": "How is a Raydium pool's APR calculated, and why is my LP earning much less?",
        "d": "Pool APR is the 24-hour trading fees times the fee rate, annualised and divided by the pool's TVL (plus any reward token emissions) — it…"
      },
      {
        "h": "/qa/solana-squads-create-multisig-treasury.html",
        "t": "How do I create a multisig wallet on Squads for a team treasury?",
        "d": "In Squads Protocol's app choose Create Multisig, add the member wallets, set the threshold (for example 2 of 3) and sign the creation…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-dao-treasury-diversification",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Treasury",
    "question": "How should a DAO diversify its treasury?",
    "shortQ": "A DAO diversifies by moving some of its own token into stablecoins, major crypto assets or real-world assets through sales, OTC deals or a treasury swap, while keeping enough tokens for its ecosystem. The goal is to fund several years of operations without selling the token into the market. Disclosure, a multi-sig and a clear policy stop diversification from looking like insiders selling.",
    "title": "DAO Treasury Diversification Strategies | AutoCat",
    "desc": "A DAO diversifies by moving some of its own token into stablecoins, major crypto assets or real-world assets through sales, OTC deals or a treasury swap, while keeping enough tokens for its ecosystem.",
    "keywords": "crypto tokenomics dao treasury diversification, tokenomics treasury, diversify treasury",
    "lede": "A treasury that is 100 percent the project's own token is a bet on its own price. Diversifying turns some of that paper value into runway.",
    "short": [
      {
        "b": "Convert some own-token exposure.",
        "t": "Sell or swap a portion for stablecoins. A treasury that is 100 percent the project's own token is a bet on its own price."
      },
      {
        "b": "Use OTC or structured sales.",
        "t": "Avoid dumping on the open market."
      },
      {
        "b": "Publish a policy.",
        "t": "The community should approve the target allocation."
      }
    ],
    "blocks": [
      {
        "h": "Why and how much to diversify",
        "p": [
          "A DAO treasury often starts as a large allocation of its own token. That money is only worth what the market pays when sold. Diversification sets a target mix, for example a share in stablecoins, a share in ETH or BTC, and a share in the DAO's own token for incentives and governance."
        ],
        "table": {
          "head": [
            "Method",
            "Pros",
            "Cons"
          ],
          "rows": [
            [
              "Open market sale",
              "Simple",
              "Price impact and selling signal"
            ],
            [
              "OTC sale at discount",
              "Large size, fewer market trades",
              "Discount and lockup"
            ],
            [
              "Treasury swap",
              "Aligned counterparty",
              "Complex valuation"
            ],
            [
              "Token-backed loan",
              "Keeps token exposure",
              "Liquidation risk"
            ],
            [
              "Invest in yield",
              "Generates income",
              "Counterparty and smart-contract risk"
            ]
          ]
        }
      },
      {
        "h": "Methods that avoid a price crash",
        "p": [
          "Large open-market sales can crush the price. Common alternatives are an OTC sale to a long-term investor at a discount, a treasury swap with another protocol, a structured loan backed by tokens, or a slow programme selling a small amount each week. Each option has terms the community should see."
        ]
      },
      {
        "h": "Governance and disclosure",
        "p": [
          "The DAO should pass a treasury policy by vote if its rules require it, disclose the counterparties and the prices, and hold the assets in a multisig with a signer policy. A monthly report showing the allocations and the runway keeps the community confident."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should a DAO diversify its treasury?",
        "a": "A DAO diversifies by moving some of its own token into stablecoins, major crypto assets or real-world assets through sales, OTC deals or a treasury swap, while keeping enough tokens for its ecosystem. The goal is to fund several years of operations without selling the token into the market. Disclosure, a multi-sig and a clear policy stop diversification from looking like insiders selling."
      },
      {
        "q": "How much of the treasury should stay in the DAO token?",
        "a": "Enough to fund incentives, grants and governance, but not so much that the runway depends on one price. Many DAOs target under half of the liquid treasury in own-token exposure."
      },
      {
        "q": "Does diversifying mean the team is exiting?",
        "a": "Not if it is done through a transparent, approved plan and the proceeds fund operations. Secret selling by insiders is the concern."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-governance-create-dao-proposal.html",
        "t": "How do I create a DAO and a proposal with SPL Governance?",
        "d": "SPL Governance needs a realm (named after the DAO), a community token mint with a deposit or governing-token configuration, and then a…"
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
    "slug": "crypto-tokenomics-fdv-mc-ratio-health",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Metrics",
    "question": "What is a healthy FDV-to-market-cap ratio?",
    "shortQ": "A lower FDV-to-market-cap ratio means more of the supply is already liquid, while a high ratio means many tokens are still locked and will arrive later. There is no universal healthy number: a ratio of two to three is common for mature tokens with most supply circulating, while a ratio above ten signals a heavy future unlock schedule. Compare the ratio with the unlock calendar and the float.",
    "title": "FDV to Market Cap Ratio: What Is Healthy? | AutoCat",
    "desc": "A lower FDV-to-market-cap ratio means more of the supply is already liquid, while a high ratio means many tokens are still locked and will arrive later.",
    "keywords": "crypto tokenomics fdv mc ratio health, tokenomics metrics, healthy market ratio",
    "lede": "The ratio is total supply divided by circulating supply. A high number is a promise of future selling unless demand grows just as fast.",
    "short": [
      {
        "b": "Ratio is total divided by float.",
        "t": "It tells you how much supply is still locked. The ratio is total supply divided by circulating supply."
      },
      {
        "b": "Low ratio means mature float.",
        "t": "More tokens are already tradable."
      },
      {
        "b": "High ratio means future supply.",
        "t": "Unlocks can cap the price for years."
      }
    ],
    "blocks": [
      {
        "h": "How the ratio is calculated",
        "p": [
          "FDV divided by market cap equals total supply divided by circulating supply. If a token has one billion total tokens and 200 million are circulating, the ratio is five. The price drops out of the calculation, so the ratio measures dilution only."
        ],
        "table": {
          "head": [
            "FDV / market cap",
            "Meaning"
          ],
          "rows": [
            [
              "1-2",
              "Most supply is already circulating"
            ],
            [
              "2-5",
              "Moderate future supply"
            ],
            [
              "5-10",
              "Heavy future supply"
            ],
            [
              "Above 10",
              "Very large unlock overhang"
            ],
            [
              "Falling over time",
              "Supply is maturing"
            ],
            [
              "Rising over time",
              "New issuance outpaces float"
            ]
          ]
        }
      },
      {
        "h": "How to read different ranges",
        "p": [
          "A ratio near one to two means most supply is already liquid, so future dilution is limited. A ratio of three to five is common for a token a few years old. Above ten, most of the supply is still locked and the unlock schedule can create heavy supply pressure if the project does not grow into it."
        ]
      },
      {
        "h": "The unlock calendar matters more than the ratio",
        "p": [
          "A single ratio hides timing. A ratio of six with all unlocks five years away is very different from a ratio of six with a large cliff next month. Read the unlock table and the cliff dates before deciding whether the ratio is a problem."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a healthy FDV-to-market-cap ratio?",
        "a": "A lower FDV-to-market-cap ratio means more of the supply is already liquid, while a high ratio means many tokens are still locked and will arrive later. There is no universal healthy number: a ratio of two to three is common for mature tokens with most supply circulating, while a ratio above ten signals a heavy future unlock schedule. Compare the ratio with the unlock calendar and the float."
      },
      {
        "q": "Is a ratio below one possible?",
        "a": "Not if the circulating supply is defined correctly; it would mean more tokens circulate than exist. A ratio below one suggests a supply data error or a pre-mine accounting issue."
      },
      {
        "q": "Does a high ratio always mean the price will fall?",
        "a": "No. It means the project must grow demand faster than the supply unlocks. Some high-ratio tokens rise if demand grows quickly."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/crypto-soldev-gethealth-getversion-node-check.html",
        "t": "What does a healthy Solana RPC answer to getHealth and getVersion?",
        "d": "getHealth returns the string \"ok\" when the node considers itself healthy, and a JSON-RPC error when it is behind or cannot serve…"
      },
      {
        "h": "/qa/solana-kamino-lend-borrow-capacity-exceeded.html",
        "t": "Why can't I borrow on Kamino Lend even with enough collateral?",
        "d": "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-liquidity-lock-percentage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Liquidity",
    "question": "How much of a token's supply should be in a liquidity pool?",
    "shortQ": "There is no fixed percentage, but a healthy launch usually puts a small single-digit share of total supply into the initial liquidity pool, enough to give depth relative to the expected trading volume. Too little liquidity makes the price easy to move and slippage high; too much ties up supply that could be used for the ecosystem. The key is to match the pool depth to the expected daily volume and to lock it.",
    "title": "How Much Supply Should Be in Liquidity? | AutoCat",
    "desc": "There is no fixed percentage, but a healthy launch usually puts a small single-digit share of total supply into the initial liquidity pool, enough to give depth relative to the expected trading…",
    "keywords": "crypto tokenomics liquidity lock percentage, tokenomics liquidity, much token supply",
    "lede": "Liquidity is the depth behind the price. A tiny pool means a small trade moves the token; a huge one locks supply that may be needed elsewhere.",
    "short": [
      {
        "b": "Match depth to volume.",
        "t": "The pool should absorb normal trades with low slippage. Liquidity is the depth behind the price."
      },
      {
        "b": "A few percent is common.",
        "t": "Single-digit supply is typical for a launch pool."
      },
      {
        "b": "Lock the LP.",
        "t": "Locked or burned liquidity can't be pulled by the team."
      }
    ],
    "blocks": [
      {
        "h": "What the liquidity share does",
        "p": [
          "A token's liquidity pool holds two assets, usually the token and SOL, ETH or a stablecoin. When a buyer swaps, the price moves along the pool's curve. The deeper the pool relative to the trade, the smaller the price impact. The share of supply in the pool is one input into that depth, along with the value of the paired asset."
        ],
        "table": {
          "head": [
            "Pool share of supply",
            "Typical use"
          ],
          "rows": [
            [
              "Under 1%",
              "Very thin; only for tiny launches"
            ],
            [
              "1-5%",
              "Common launch pool"
            ],
            [
              "5-10%",
              "Deeper market or high volume"
            ],
            [
              "Above 10%",
              "Large pool; consider unlocking schedule"
            ],
            [
              "Concentrated range",
              "Higher depth for a set price range"
            ]
          ]
        }
      },
      {
        "h": "How to size the pool",
        "p": [
          "A pool with 2-5 percent of a billion-token supply and 100,000 dollars of paired value can support modest volume. If the token's expected daily volume is millions, the pool needs more depth or trades will face large slippage. Projects sometimes add liquidity in several ranges or use a concentrated liquidity pool for a tighter price."
        ]
      },
      {
        "h": "Why the pool should be locked",
        "p": [
          "Locking the LP tokens or burning them removes the ability to withdraw the pool's assets. A team can still add liquidity later, but it cannot remove the initial pool. Publish the lock transaction and the unlock date. A pool that is not locked lets the deployer pull the SOL side at any time, which is a rug-pull risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much of a token's supply should be in a liquidity pool?",
        "a": "There is no fixed percentage, but a healthy launch usually puts a small single-digit share of total supply into the initial liquidity pool, enough to give depth relative to the expected trading volume. Too little liquidity makes the price easy to move and slippage high; too much ties up supply that could be used for the ecosystem. The key is to match the pool depth to the expected daily volume and to lock it."
      },
      {
        "q": "Is a bigger liquidity pool always better?",
        "a": "Not always. Large liquidity can use up tokens and paired capital that the project needs elsewhere, and it may not be used if volume is low."
      },
      {
        "q": "How can I check liquidity is locked?",
        "a": "Look at the LP token holder. If it is a locker contract or a burn address with an unlock date in the future, the liquidity is locked."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      },
      {
        "h": "/qa/solana-parcl-lp-30-day-lock.html",
        "t": "Why can't I withdraw my Parcl LP position before 30 days, and why is my USDC still pending?",
        "d": "Parcl liquidity providers commit USDC to the exchange's liquidity pool under a minimum 30-day lock-up, and after that every collateral…"
      },
      {
        "h": "/qa/solana-raydium-pool-apr-fees-calculation.html",
        "t": "How is a Raydium pool's APR calculated, and why is my LP earning much less?",
        "d": "Pool APR is the 24-hour trading fees times the fee rate, annualised and divided by the pool's TVL (plus any reward token emissions) — it…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-liquidity-lock-duration",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Liquidity",
    "question": "How long should a token's liquidity be locked?",
    "shortQ": "A liquidity lock of at least six to twelve months is common for a new token, and many projects lock for one to three years or burn the LP tokens permanently. The lock should cover the period when the team or early investors could be tempted to exit. Longer is safer for buyers, but the lock must be real, in a verified locker or burned, not just a promise on the website.",
    "title": "Token Liquidity Lock Duration: What to Check | AutoCat",
    "desc": "A liquidity lock of at least six to twelve months is common for a new token, and many projects lock for one to three years or burn the LP tokens permanently.",
    "keywords": "crypto tokenomics liquidity lock duration, tokenomics liquidity, long token liquidity",
    "lede": "A liquidity lock is a promise not to pull the pool. The longer it runs, the less exit risk the market sees, as long as the lock is real.",
    "short": [
      {
        "b": "Twelve months or more.",
        "t": "A common minimum for a new launch. A liquidity lock is a promise not to pull the pool."
      },
      {
        "b": "Burn is permanent.",
        "t": "Burned LP tokens cannot be withdrawn."
      },
      {
        "b": "Verify the lock.",
        "t": "Read the locker contract and the unlock date."
      }
    ],
    "blocks": [
      {
        "h": "Why lock duration matters",
        "p": [
          "Liquidity lockups prevent the deployer from withdrawing the pool before a date. For a new token, the riskiest period is the first months when there is little other liquidity and the team may have a large allocation. A six to twelve month lock gives buyers time to see whether the team delivers."
        ],
        "table": {
          "head": [
            "Lock arrangement",
            "Risk to buyers"
          ],
          "rows": [
            [
              "LP burned to dead address",
              "Lowest; permanent"
            ],
            [
              "Third-party locker 12+ months",
              "Low"
            ],
            [
              "Locker under 6 months",
              "Medium; exit risk remains"
            ],
            [
              "Team wallet holds LP",
              "High; can withdraw"
            ],
            [
              "Website claim only",
              "Unverified"
            ]
          ]
        }
      },
      {
        "h": "Typical periods",
        "p": [
          "Many projects lock LP tokens for one to three years or forever by sending them to a burn address. A long lock does not stop the team selling their own unlocked tokens, only the pool liquidity. Read the tokenomics and the unlock schedule separately."
        ]
      },
      {
        "h": "Fake locks and red flags",
        "p": [
          "A real lock is a transaction to a known locker contract with a public unlock date, or a burn to an address with no key. A website statement that the pool is 'locked for 2 years' is not verifiable. Check the LP token holder on the explorer and the locker contract's terms."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long should a token's liquidity be locked?",
        "a": "A liquidity lock of at least six to twelve months is common for a new token, and many projects lock for one to three years or burn the LP tokens permanently. The lock should cover the period when the team or early investors could be tempted to exit. Longer is safer for buyers, but the lock must be real, in a verified locker or burned, not just a promise on the website."
      },
      {
        "q": "Does a long lock guarantee the price will not fall?",
        "a": "No. The team can still sell unlocked tokens or the project can fail. The lock only protects the pool liquidity."
      },
      {
        "q": "Can a lock contract be changed after deposit?",
        "a": "A well-built locker is immutable. Read the contract; some projects use a custom contract their own admin can revoke."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-liquidity-locked-burn-check.html",
        "t": "Does locked or burned liquidity prove a Solana token is safe from a rug pull?",
        "d": "Burned or locked LP tokens mean the pool's liquidity cannot be withdrawn by the creator, but they do not stop a dev from selling their own…"
      },
      {
        "h": "/qa/crypto-scam-rug-pull-liquidity-locked-presale.html",
        "t": "A presale token says its liquidity is locked — how do rug pulls still happen?",
        "d": "A 'liquidity locked' badge is not a guarantee: locks can be fake, short or owned by the developer, and the dev can still dump a large…"
      },
      {
        "h": "/qa/solana-token-locked-liquidity-unlock.html",
        "t": "What happens to a Solana token when its locked liquidity unlocks?",
        "d": "The LP tokens held by the lock program become withdrawable by whoever the lock names — usually the team — so the liquidity can be pulled…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-bootstrap-liquidity-cost",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Liquidity",
    "question": "How much liquidity does a token need to launch on a DEX?",
    "shortQ": "The right launch liquidity depends on the price you want to set and the trade size you expect. Calculate the price impact for a 1,000 or 10,000 dollar trade and choose a pool depth that keeps it acceptable, often a few percent. On an AMM, the initial price is set by the ratio of the two assets you deposit, so the paired asset amount and the token amount together determine both the price and the depth.",
    "title": "How Much Liquidity a DEX Token Launch Needs | AutoCat",
    "desc": "The right launch liquidity depends on the price you want to set and the trade size you expect.",
    "keywords": "crypto tokenomics bootstrap liquidity cost, tokenomics liquidity, much liquidity token",
    "lede": "On an AMM, the pool's two sides set the starting price and the depth. You choose both by how much token and paired asset you deposit.",
    "short": [
      {
        "b": "Price comes from the ratio.",
        "t": "Token amount divided by paired asset amount. On an AMM, the pool's two sides set the starting price and the depth."
      },
      {
        "b": "Depth comes from the total.",
        "t": "More paired asset means less slippage."
      },
      {
        "b": "Calculate impact.",
        "t": "Check the slip on a typical trade before launch."
      }
    ],
    "blocks": [
      {
        "h": "Setting the initial price",
        "p": [
          "On a constant-product pool, the price at launch equals the paired asset amount divided by the token amount. If you deposit 100,000 USDC and 10 million tokens, the starting price is 0.01 dollars. If you deposit 100,000 USDC and 1 million tokens, the starting price is 0.10 dollars."
        ],
        "table": {
          "head": [
            "Paired pool value",
            "10k trade impact"
          ],
          "rows": [
            [
              "50,000 USD",
              "About 20%"
            ],
            [
              "100,000 USD",
              "About 10%"
            ],
            [
              "500,000 USD",
              "About 2%"
            ],
            [
              "1,000,000 USD",
              "About 1%"
            ],
            [
              "5,000,000 USD",
              "About 0.2%"
            ]
          ]
        }
      },
      {
        "h": "Calculating the trade impact",
        "p": [
          "Price impact for a trade is roughly trade size divided by the pool's paired asset side. A 10,000 USDC buy into a 100,000 USDC pool moves the price by about ten percent, which is high. A pool with one million USDC moves it about one percent. Use the AMM formula or a simulator for the exact number."
        ]
      },
      {
        "h": "Common launch mistakes",
        "p": [
          "Common mistakes are setting a price that does not match the tokenomics or the last funding round, launching with too little paired capital and seeing the price crash on a small sell, and adding liquidity without locking it. A second mistake is putting the entire token allocation into the pool and having no supply left for listings or incentives."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much liquidity does a token need to launch on a DEX?",
        "a": "The right launch liquidity depends on the price you want to set and the trade size you expect. Calculate the price impact for a 1,000 or 10,000 dollar trade and choose a pool depth that keeps it acceptable, often a few percent. On an AMM, the initial price is set by the ratio of the two assets you deposit, so the paired asset amount and the token amount together determine both the price and the depth."
      },
      {
        "q": "Should the liquidity be in SOL or USDC?",
        "a": "A major asset like SOL or USDC gives deep trading. A volatile pair can drop in value even if the token price holds. Many projects use a major asset and keep a portion in stablecoins."
      },
      {
        "q": "How do I avoid losing the pool's value?",
        "a": "Diversify the paired asset, lock the LP and do not launch with a pair amount you cannot afford to lose. Impermanent loss can reduce the pool's value if the token price moves."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sniper-activity-launch-cost-signal.html",
        "t": "How much does sniper activity cost a new Solana token, and is it a rug signal?",
        "d": "A sniper is a small tax on every permissionless launch — it buys in the first slots and sells into the first wave, and its exit is usually…"
      },
      {
        "h": "/qa/solana-pumpfun-create-token-cost-fees.html",
        "t": "How much does it cost to create a token on pump.fun, and what fees will I pay?",
        "d": "Creating a coin on pump.fun is free of any platform creation fee at the time of writing — you pay only Solana network fees and the account…"
      },
      {
        "h": "/qa/solana-moonshot-create-token-cost.html",
        "t": "How much does it cost to launch a token on Moonshot, and what happens after it graduates?",
        "d": "Creating a token on Moonshot has no platform creation fee at the time of writing — you pay Solana network fees and a small account rent —…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-airdrop-allocation-percentage",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Airdrop",
    "question": "What share of supply should go to an airdrop?",
    "shortQ": "Airdrop and community reward allocations commonly range from about 5 to 15 percent of total supply, sometimes larger for a fair-launch community token. A large airdrop builds awareness and distributes ownership, but it can also create immediate selling pressure if recipients receive liquid tokens. Vested airdrops or a claim plus a staking option can spread the impact.",
    "title": "Airdrop Allocation: How Much Token Supply? | AutoCat",
    "desc": "Airdrop and community reward allocations commonly range from about 5 to 15 percent of total supply, sometimes larger for a fair-launch community token.",
    "keywords": "crypto tokenomics airdrop allocation percentage, tokenomics airdrop, share supply airdrop",
    "lede": "An airdrop buys attention and ownership with supply. The more liquid the drop, the bigger the marketing reach and the bigger the day-one sell pressure.",
    "short": [
      {
        "b": "5-15% is a common range.",
        "t": "The share depends on the project's community goals. An airdrop buys attention and ownership with supply."
      },
      {
        "b": "Liquid drops sell.",
        "t": "Recipients who earned by farming may cash out."
      },
      {
        "b": "Vesting can soften it.",
        "t": "Claim-and-stake or a cliff spreads selling."
      }
    ],
    "blocks": [
      {
        "h": "The trade-off",
        "p": [
          "An airdrop distributes tokens to wallets based on past activity, points, NFT holdings or a snapshot. It expands the holder base and rewards early users, but many recipients are farmers who sell as soon as they can. A large liquid share can double the effective selling pressure around the event."
        ],
        "table": {
          "head": [
            "Airdrop design",
            "Effect"
          ],
          "rows": [
            [
              "Fully liquid claim",
              "Maximum selling pressure"
            ],
            [
              "Claim and stake for bonus",
              "Rewards holders, less immediate selling"
            ],
            [
              "Linear vest over 6-12 months",
              "Smooth selling; some users still sell vested tokens"
            ],
            [
              "Points-based allocation",
              "Targets active users; needs sybil filters"
            ],
            [
              "NFT or whitelist allocation",
              "Limited reach but loyal recipients"
            ]
          ]
        }
      },
      {
        "h": "Common allocation structures",
        "p": [
          "Projects often split the community share into a first claim and a second reward for staking or holding. Others use a vesting claim where the tokens can only be withdrawn over months, or a portion paid in liquid tokens and the rest locked. A separate allocation funds future seasons and rewards so the first claim does not empty the pool."
        ]
      },
      {
        "h": "How to keep recipients from dumping",
        "p": [
          "If the drop is based on points, publish the conversion before users act. Cap the allocation per wallet and exclude obvious sybil clusters. The goal is to reward real users, not to create a small number of large recipients who sell immediately."
        ]
      }
    ],
    "faq": [
      {
        "q": "What share of supply should go to an airdrop?",
        "a": "Airdrop and community reward allocations commonly range from about 5 to 15 percent of total supply, sometimes larger for a fair-launch community token. A large airdrop builds awareness and distributes ownership, but it can also create immediate selling pressure if recipients receive liquid tokens. Vested airdrops or a claim plus a staking option can spread the impact."
      },
      {
        "q": "Is a bigger airdrop always better for the token?",
        "a": "No. A large liquid drop can hurt the price and drain funds that could have gone to the treasury. The marketing benefit has to be weighed against the impact."
      },
      {
        "q": "Do airdrop recipients have to sell?",
        "a": "No, but many do. The market expects a share to be sold, so the token should have enough liquidity and demand to absorb it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        "t": "Why is a token's FDV so much larger than its market cap after an airdrop?",
        "d": "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total…"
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
    "slug": "crypto-tokenomics-community-treasury-allocation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Treasury",
    "question": "How much of the supply should go to a community treasury?",
    "shortQ": "A community treasury often receives 10 to 25 percent of total supply, controlled by the DAO and released over years for grants, security and growth. A large treasury supports a long programme, but a treasury with no spending plan is a large unlocked overhang. The treasury should publish a budget, a multisig policy and a vesting or unlock schedule for its tokens.",
    "title": "Community Treasury Allocation in Tokenomics | AutoCat",
    "desc": "A community treasury often receives 10 to 25 percent of total supply, controlled by the DAO and released over years for grants, security and growth.",
    "keywords": "crypto tokenomics community treasury allocation, tokenomics treasury, much supply community",
    "lede": "A community treasury is the project's long-term budget. The share should match a real spending plan, not just look generous in a chart.",
    "short": [
      {
        "b": "Common range is 10-25 percent.",
        "t": "It funds grants, audits and growth. A community treasury is the project's long-term budget."
      },
      {
        "b": "Spending plan matters.",
        "t": "A treasury with no budget is future selling supply."
      },
      {
        "b": "Multisig and reporting.",
        "t": "Community control needs real governance."
      }
    ],
    "blocks": [
      {
        "h": "What a treasury funds",
        "p": [
          "A community treasury pays for grants, security audits, developer bounties, liquidity, marketing and emergency reserves. The allocation is usually released by DAO vote or a multisig. A larger treasury gives a project years of runway without new token sales, but it also keeps a large supply in the market's view."
        ],
        "table": {
          "head": [
            "Treasury use",
            "Typical share of budget"
          ],
          "rows": [
            [
              "Grants and developers",
              "30-50%"
            ],
            [
              "Security and audits",
              "10-20%"
            ],
            [
              "Liquidity and market operations",
              "10-20%"
            ],
            [
              "Marketing and community",
              "10-20%"
            ],
            [
              "Reserve",
              "10-30%"
            ]
          ]
        }
      },
      {
        "h": "How much is enough",
        "p": [
          "The right amount depends on the scope. A small open-source protocol may need less than a large ecosystem fund. What matters is a spending plan: annual budgets, categories, grant limits and reporting. A treasury that is 100 percent in the project's own token is also exposed to its price; diversifying into stablecoins can fund operations in a bear market."
        ]
      },
      {
        "h": "Signs of a healthy treasury",
        "p": [
          "Check who controls the treasury. A multisig with independent signers, a published policy and on-chain transactions is healthier than a single team wallet described as a community fund. Ask for the addresses and the signer list."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much of the supply should go to a community treasury?",
        "a": "A community treasury often receives 10 to 25 percent of total supply, controlled by the DAO and released over years for grants, security and growth. A large treasury supports a long programme, but a treasury with no spending plan is a large unlocked overhang. The treasury should publish a budget, a multisig policy and a vesting or unlock schedule for its tokens."
      },
      {
        "q": "Is a treasury controlled by the team still a community treasury?",
        "a": "It can be, if the team is the elected steward. A treasury the team can spend without disclosure is best treated as a team allocation, not community-owned."
      },
      {
        "q": "Should the treasury sell tokens for stablecoins?",
        "a": "Some diversification is healthy so it can fund operations in a downturn. Large sales should follow a published plan to avoid surprising the market."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      },
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      },
      {
        "h": "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        "t": "Why is a token's FDV so much larger than its market cap after an airdrop?",
        "d": "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-token-vs-equity",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Structure",
    "question": "Should a crypto startup issue a token or equity?",
    "shortQ": "A token gives holders a role in the network, access to a product or governance; equity gives ownership of the company and the right to profits. A startup should issue a token only if the product needs one for its function or community, and it should do so with legal advice because a token that looks like an investment can be a security. Many teams use both: equity for the company and a token for the network.",
    "title": "Token vs Equity for a Crypto Startup | AutoCat",
    "desc": "A token gives holders a role in the network, access to a product or governance; equity gives ownership of the company and the right to profits.",
    "keywords": "crypto tokenomics token vs equity, tokenomics structure, crypto startup issue",
    "lede": "Equity is a claim on a company. A token is a claim on a network. Choosing the wrong instrument creates legal and governance problems.",
    "short": [
      {
        "b": "Equity fits the company.",
        "t": "Shareholders own the business and its profits. Equity is a claim on a company."
      },
      {
        "b": "A token needs a function.",
        "t": "If the token has no utility or governance role, ask why it exists."
      },
      {
        "b": "Tokens can be securities.",
        "t": "Profit promises bring securities law into play."
      }
    ],
    "blocks": [
      {
        "h": "What each instrument gives",
        "p": [
          "Equity is well understood by investors and law: shares carry ownership, voting rights and a claim on liquidation. A token is a new asset class. It can give access to a network, pay fees, represent governance rights or provide a reward mechanism. Its legal status depends on the rights and the way it is sold."
        ],
        "table": {
          "head": [
            "Question",
            "Equity",
            "Token"
          ],
          "rows": [
            [
              "Ownership of the company",
              "Yes",
              "No, unless the token is a security"
            ],
            [
              "Profit claim",
              "Yes, through dividends or sale",
              "Only if designed as a fee share"
            ],
            [
              "Voting",
              "Shareholder vote",
              "Token governance, weighted as designed"
            ],
            [
              "Regulatory analysis",
              "Corporate/securities law",
              "Securities, commodities, tax and AML"
            ],
            [
              "Liquidity",
              "Private markets or IPO",
              "Traded on crypto venues"
            ]
          ]
        }
      },
      {
        "h": "When a token makes sense",
        "p": [
          "A token makes sense when the protocol needs a native asset for security, fees or coordination and when a community will use it. A company that has a token only to raise money or make users 'investors' risks securities regulation, tax complexity and governance confusion. Many projects build the product first and add a token later."
        ]
      },
      {
        "h": "Hybrid structures and their risks",
        "p": [
          "Some teams use both: the company raises equity and the protocol issues a token through a foundation or DAO. The two must be clearly separated. Value can leak between them through a foundation grant, a token buyback or a license. Investors will ask how the risks and rewards are shared."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should a crypto startup issue a token or equity?",
        "a": "A token gives holders a role in the network, access to a product or governance; equity gives ownership of the company and the right to profits. A startup should issue a token only if the product needs one for its function or community, and it should do so with legal advice because a token that looks like an investment can be a security. Many teams use both: equity for the company and a token for the network."
      },
      {
        "q": "Can a token replace equity for employees?",
        "a": "Token grants can align employees with the network, but they are volatile and taxed differently. Many employees still expect equity or cash salary."
      },
      {
        "q": "Is a token always a security?",
        "a": "No. A token can be a utility or governance token that is not offered as an investment. The analysis depends on its rights and the way it is sold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-startup-snapshot.html",
        "t": "Why does a Solana validator start from a snapshot, and how do I pick one?",
        "d": "A Solana validator cannot replay the whole chain history from genesis, so it bootstraps from a recent full snapshot plus incremental…"
      },
      {
        "h": "/qa/windows-0x80070002-file-not-found.html",
        "t": "How do I fix Windows error 0x80070002 (The system cannot find the file specified)?",
        "d": "0x80070002: the system cannot find the file specified"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-governance-voting-power",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Governance",
    "question": "How should governance voting power be weighted?",
    "shortQ": "Voting power can be one token one vote, one person one vote, a quadratic vote or a vote-escrowed model weighted by lock time. Token-weighted voting is simple but lets whales control decisions; quadratic voting reduces whale influence at the cost of complexity; delegation lets holders assign their votes to people who will participate. The right design depends on the community and the assets the DAO controls.",
    "title": "DAO Governance Voting Power: Design Choices | AutoCat",
    "desc": "Voting power can be one token one vote, one person one vote, a quadratic vote or a vote-escrowed model weighted by lock time.",
    "keywords": "crypto tokenomics governance voting power, tokenomics governance, governance voting power",
    "lede": "Governance weight decides who the DAO listens to. Every weighting design trades one form of fairness for another.",
    "short": [
      {
        "b": "Token-weighted is simple.",
        "t": "Large holders carry more votes. Governance weight decides who the DAO listens to."
      },
      {
        "b": "Quadratic reduces whales.",
        "t": "The cost of votes grows with their number."
      },
      {
        "b": "Delegation helps turnout.",
        "t": "Holders pass votes to active delegates."
      }
    ],
    "blocks": [
      {
        "h": "The main models",
        "p": [
          "Token-weighted voting gives votes proportional to the tokens held. It is easy to implement and reflects economic stake, but a single fund or exchange wallet can hold a large share of the votes. Custodial exchange wallets usually cannot vote, which can leave decisions to the largest non-custodial holders."
        ],
        "table": {
          "head": [
            "Model",
            "Strength",
            "Weakness"
          ],
          "rows": [
            [
              "One token one vote",
              "Simple and reflects economic stake",
              "Whales dominate"
            ],
            [
              "Quadratic voting",
              "Reduces whale influence",
              "Complex; sybil risk"
            ],
            [
              "Vote-escrow",
              "Rewards long-term holders",
              "Illiquid; lockups"
            ],
            [
              "Delegation",
              "Higher participation",
              "Delegates may become centralised"
            ],
            [
              "Council or committee",
              "Expertise and speed",
              "Less direct community control"
            ]
          ]
        }
      },
      {
        "h": "Why weighting is hard",
        "p": [
          "One-person-one-vote requires proof of unique identity and does not reflect stake. Quadratic voting gives a voter a cost curve that makes many small votes cheaper than one large vote, reducing whale influence but adding complexity and the risk of sybil identities. Vote-escrow weight rewards long locks and adds time commitment to the vote."
        ]
      },
      {
        "h": "Practical governance choices",
        "p": [
          "Many DAOs combine approaches: token-weighted voting with delegation, a quorum, a cap on any single wallet's vote or an independent council with a veto over limited matters. Whatever the design, the rules should be in the governance contract and easy to read."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should governance voting power be weighted?",
        "a": "Voting power can be one token one vote, one person one vote, a quadratic vote or a vote-escrowed model weighted by lock time. Token-weighted voting is simple but lets whales control decisions; quadratic voting reduces whale influence at the cost of complexity; delegation lets holders assign their votes to people who will participate. The right design depends on the community and the assets the DAO controls."
      },
      {
        "q": "Can an exchange vote with my tokens?",
        "a": "Most major exchanges do not vote customers' tokens in governance, or they abstain. If you want your tokens to vote, withdraw them to a self-custody wallet."
      },
      {
        "q": "What is a vote cap?",
        "a": "It limits the maximum votes a single wallet can cast, regardless of token balance, to stop one holder controlling every decision."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-governance-realm-vote-weight.html",
        "t": "How is voting weight counted in an SPL Governance realm, and why didn't my vote count?",
        "d": "SPL Governance weighs a vote from the governing tokens deposited in your TokenOwnerRecord for that realm, capped by the realm's max vote…"
      },
      {
        "h": "/qa/solana-spl-governance-create-dao-proposal.html",
        "t": "How do I create a DAO and a proposal with SPL Governance?",
        "d": "SPL Governance needs a realm (named after the DAO), a community token mint with a deposit or governing-token configuration, and then a…"
      },
      {
        "h": "/qa/crypto-chain-algorand-governance-staking.html",
        "t": "How does Algorand governance staking work, and why are my ALGO locked?",
        "d": "In Algorand governance you commit ALGO to a governance period, vote on its measures and keep the committed balance in your wallet to stay…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-quorum-calculation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Governance",
    "question": "How do I set a DAO quorum?",
    "shortQ": "A quorum is the minimum amount of voting power that must vote for a proposal to be valid. Set it high enough that a small group cannot pass decisions alone, but low enough that the DAO can actually reach it. A common quorum is 5 to 20 percent of circulating voting supply, or a fixed number of votes. Combine it with a voting period and a timelock so token holders have time to see the proposal.",
    "title": "Setting DAO Quorum: How Much Participation Is Enough? | AutoCat",
    "desc": "A quorum is the minimum amount of voting power that must vote for a proposal to be valid. Set it high enough that a small group cannot pass decisions alone, but low enough that the DAO can actually…",
    "keywords": "crypto tokenomics quorum calculation, tokenomics governance, quorum",
    "lede": "Quorum is a balance between legitimacy and paralysis. Too low lets insiders pass proposals alone; too high blocks every decision.",
    "short": [
      {
        "b": "Minimum participation.",
        "t": "Proposals need enough votes to count. Quorum is a balance between legitimacy and paralysis."
      },
      {
        "b": "Too high blocks.",
        "t": "Abstention can stop everything."
      },
      {
        "b": "Combine with timelock.",
        "t": "Time to see proposals before execution."
      }
    ],
    "blocks": [
      {
        "h": "Counting quorum",
        "p": [
          "The quorum is usually expressed as a percentage of the circulating supply or a fixed token amount. It can count votes cast (for, against and abstain) or only votes in favour. Counting only votes in favour makes a proposal harder to pass, while counting all votes cast makes it easier to reach the quorum."
        ],
        "table": {
          "head": [
            "Quorum design",
            "Effect"
          ],
          "rows": [
            [
              "Percent of circulating supply",
              "Balances with supply changes"
            ],
            [
              "Fixed token amount",
              "Simple but ignores supply growth"
            ],
            [
              "Votes cast including abstain",
              "Easier to reach quorum"
            ],
            [
              "For votes only",
              "Harder to pass, lower turnout needed"
            ],
            [
              "Dynamic quorum",
              "Adjusts after failed votes"
            ],
            [
              "Guardian veto",
              "Safety net with centralisation risk"
            ]
          ]
        }
      },
      {
        "h": "Choosing a level",
        "p": [
          "A quorum of 5-20 percent works in many DAOs, but the right level depends on distribution. A concentrated token needs a higher quorum to prevent one holder deciding; a widely held token with low turnout may need delegation or a lower quorum. A dynamic quorum lowers the requirement over time or after repeated failures."
        ]
      },
      {
        "h": "Common governance design",
        "p": [
          "A voting period of several days and a timelock of hours to days after a vote give holders and the market time to react. A guardian or multisig may be able to cancel a malicious proposal in the timelock, with limited veto power."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I set a DAO quorum?",
        "a": "A quorum is the minimum amount of voting power that must vote for a proposal to be valid. Set it high enough that a small group cannot pass decisions alone, but low enough that the DAO can actually reach it. A common quorum is 5 to 20 percent of circulating voting supply, or a fixed number of votes. Combine it with a voting period and a timelock so token holders have time to see the proposal."
      },
      {
        "q": "What happens if a proposal does not reach quorum?",
        "a": "It fails or expires without execution. The proposer may submit it again after the cooling period."
      },
      {
        "q": "Can the DAO change its own quorum?",
        "a": "Usually through a governance proposal with the current rules. A change to quorum can itself be controversial, so it should follow a higher threshold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bridge-wormhole-guardian-vaa-quorum.html",
        "t": "How do Wormhole's Guardians sign a VAA, and how many signatures does a transfer need?",
        "d": "Wormhole has a set of 19 Guardian nodes that observe the source chain and each sign a Verified Action Approval; when 13 of the 19…"
      },
      {
        "h": "/qa/solana-setauthority-drainer-signature-check.html",
        "t": "How does one SetAuthority signature empty a Solana wallet?",
        "d": "How a SetAuthority signature drains a wallet"
      },
      {
        "h": "/qa/shell-set-e-does-not-exit.html",
        "t": "Why does set -e not stop my script when a command fails?",
        "d": "Why set -e does not stop the script"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-timelock-governance",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Governance",
    "question": "Why do DAOs use a timelock?",
    "shortQ": "A timelock delays the execution of a passed governance proposal for a set period, giving token holders time to review the change and exit or challenge it if it is malicious or harmful. It also protects against a flash-loan governance attack, because the attacker cannot execute the change in the same transaction. The trade-off is that urgent responses, such as pausing a hacked protocol, may need a fast-track path.",
    "title": "Why DAOs Use a Timelock | AutoCat",
    "desc": "A timelock delays the execution of a passed governance proposal for a set period, giving token holders time to review the change and exit or challenge it if it is malicious or harmful.",
    "keywords": "crypto tokenomics timelock governance, tokenomics governance, daos timelock",
    "lede": "A timelock puts a pause between the vote and the change. It gives the community a last chance to see what is about to happen.",
    "short": [
      {
        "b": "Delayed execution.",
        "t": "The proposal waits before it takes effect. A timelock puts a pause between the vote and the change."
      },
      {
        "b": "Time to react.",
        "t": "Holders can exit or challenge a bad proposal."
      },
      {
        "b": "Stops flash-loan takeovers.",
        "t": "Attacker cannot vote and execute in one transaction."
      }
    ],
    "blocks": [
      {
        "h": "How a timelock works",
        "p": [
          "A timelock is a contract that queues a governance decision and executes it only after a delay. The delay can range from a few hours for small actions to several days or a week for treasury or code changes. During the delay, participants can inspect the queued transaction and, if needed, vote to cancel it or exit the protocol."
        ],
        "table": {
          "head": [
            "Action",
            "Typical timelock delay"
          ],
          "rows": [
            [
              "Small parameter change",
              "6-24 hours"
            ],
            [
              "Treasury spending",
              "1-3 days"
            ],
            [
              "Protocol upgrade",
              "2-7 days"
            ],
            [
              "Emergency pause",
              "Minutes via guardian multisig"
            ],
            [
              "Emergency action without vote",
              "Guardian with disclosure"
            ]
          ]
        }
      },
      {
        "h": "What it protects against",
        "p": [
          "The timelock is a defence against governance attacks. If an attacker acquired enough votes through a flash loan to pass a proposal, they would need to hold the votes or wait through the delay, which breaks the single-transaction attack. It also gives users time to withdraw before a harmful change takes effect."
        ]
      },
      {
        "h": "The cost of delay",
        "p": [
          "The cost is speed. An emergency pause or an exploit fix may need to bypass the delay through an emergency multisig with limited powers, or a pre-approved fast-track. That emergency power becomes a centralisation risk, so its use should be narrow and logged."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do DAOs use a timelock?",
        "a": "A timelock delays the execution of a passed governance proposal for a set period, giving token holders time to review the change and exit or challenge it if it is malicious or harmful. It also protects against a flash-loan governance attack, because the attacker cannot execute the change in the same transaction. The trade-off is that urgent responses, such as pausing a hacked protocol, may need a fast-track path."
      },
      {
        "q": "Can a timelock be bypassed?",
        "a": "Only if the contract has an admin role that can skip it, or the guardian pauses the system. If the admin can bypass the queue without a vote, the timelock is not a real safeguard."
      },
      {
        "q": "What happens if a malicious proposal is queued?",
        "a": "Holders can vote to cancel it, the guardian can veto, or users can exit before execution. The delay is the time you need to use one of those paths."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-governance-proposal-execute-failed.html",
        "t": "Why did my SPL Governance proposal fail to execute after the vote passed?",
        "d": "An SPL Governance proposal executes only after the vote passes quorum and the voting period ends, during a later holding or cool-down…"
      },
      {
        "h": "/qa/solana-spl-governance-realm-vote-weight.html",
        "t": "How is voting weight counted in an SPL Governance realm, and why didn't my vote count?",
        "d": "SPL Governance weighs a vote from the governing tokens deposited in your TokenOwnerRecord for that realm, capped by the realm's max vote…"
      },
      {
        "h": "/qa/solana-spl-governance-create-dao-proposal.html",
        "t": "How do I create a DAO and a proposal with SPL Governance?",
        "d": "SPL Governance needs a realm (named after the DAO), a community token mint with a deposit or governing-token configuration, and then a…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-delegation-voting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Governance",
    "question": "How does token delegation work in a DAO?",
    "shortQ": "Delegation lets a token holder assign their voting power to another address, usually without transferring the tokens. The delegate votes on proposals, while the holder keeps ownership and can change or cancel the delegation at any time. Delegation improves participation because most holders do not read every proposal, but it can concentrate power in a few active delegates and needs clear accountability.",
    "title": "Token Delegation in DAO Governance Explained | AutoCat",
    "desc": "Delegation lets a token holder assign their voting power to another address, usually without transferring the tokens.",
    "keywords": "crypto tokenomics delegation voting, tokenomics governance, token delegation work",
    "lede": "Delegation separates ownership from voting. You keep the tokens; someone else votes with their weight until you change it.",
    "short": [
      {
        "b": "Tokens stay yours.",
        "t": "Delegation gives voting power, not ownership. Delegation separates ownership from voting."
      },
      {
        "b": "Delegate votes for you.",
        "t": "They vote on proposals with your token weight."
      },
      {
        "b": "You can revoke.",
        "t": "Change or cancel the delegation any time."
      }
    ],
    "blocks": [
      {
        "h": "How delegation works",
        "p": [
          "In token governance, delegation assigns the voting power of an address to a delegate address. The holder keeps the tokens in their wallet and can still transfer or sell them, which cancels or reduces the delegated power. The delegate does not receive the tokens and cannot move them."
        ],
        "table": {
          "head": [
            "Role",
            "Power"
          ],
          "rows": [
            [
              "Delegator (token holder)",
              "Keeps tokens; can revoke the delegation"
            ],
            [
              "Delegate",
              "Votes with the delegated weight; cannot move tokens"
            ],
            [
              "Sub-delegate",
              "Possible in some contracts if allowed"
            ],
            [
              "Voting contract",
              "Tracks delegated weight per proposal"
            ]
          ]
        }
      },
      {
        "h": "Why DAOs use it",
        "p": [
          "Most token holders do not vote on every proposal. Delegation lets them give their votes to people or groups who follow the proposals, which raises turnout and makes governance more professional. Some protocols reward delegates for participation or publish delegate statements."
        ]
      },
      {
        "h": "Risks and how to manage them",
        "p": [
          "Delegation can concentrate power in a few delegates, especially if the same group collects many small delegations. Holders should check the delegate's voting record, their conflicts of interest and whether they accept payments from other projects. A DAO can set a cap on delegated votes or require disclosure."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does token delegation work in a DAO?",
        "a": "Delegation lets a token holder assign their voting power to another address, usually without transferring the tokens. The delegate votes on proposals, while the holder keeps ownership and can change or cancel the delegation at any time. Delegation improves participation because most holders do not read every proposal, but it can concentrate power in a few active delegates and needs clear accountability."
      },
      {
        "q": "Can a delegate sell my tokens?",
        "a": "No. Delegation only gives voting power. The tokens stay in your wallet."
      },
      {
        "q": "What happens if I sell delegated tokens?",
        "a": "The voting power moves with the tokens and your delegation ends or shrinks. A snapshot may count the balance on a specific date."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-governance-create-dao-proposal.html",
        "t": "How do I create a DAO and a proposal with SPL Governance?",
        "d": "SPL Governance needs a realm (named after the DAO), a community token mint with a deposit or governing-token configuration, and then a…"
      },
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
        "d": "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-non-transferable-reputation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Identity",
    "question": "What is a non-transferable reputation token?",
    "shortQ": "A non-transferable reputation token is a token or credential that is permanently tied to one wallet and cannot be sold or transferred. It records participation, contributions, roles or trust in a DAO and is meant to be an identity signal rather than a tradeable asset. Examples include soulbound tokens, contributor credentials and non-transferable governance passes. Because it cannot be sold, it rewards real activity instead of capital.",
    "title": "Non-Transferable Reputation Tokens Explained | AutoCat",
    "desc": "A non-transferable reputation token is a token or credential that is permanently tied to one wallet and cannot be sold or transferred.",
    "keywords": "crypto tokenomics non transferable reputation, tokenomics identity, transferable reputation token",
    "lede": "A reputation token is a badge that stays with you. If it could be traded, anyone could buy the reputation.",
    "short": [
      {
        "b": "Tied to one wallet.",
        "t": "It can't be transferred to another person. A reputation token is a badge that stays with you."
      },
      {
        "b": "Records contribution.",
        "t": "Roles, attendance, skill or trust."
      },
      {
        "b": "Not a financial asset.",
        "t": "It has no market price to sell."
      }
    ],
    "blocks": [
      {
        "h": "How non-transferable tokens work",
        "p": [
          "A non-transferable token is a smart contract token with transfers disabled or limited to an issuer. It can be issued as a soulbound NFT, a non-transferable token account or a governance credential. Once issued to a wallet, it stays there, which ties the credential to the wallet's history."
        ],
        "table": {
          "head": [
            "Use case",
            "Why non-transferable"
          ],
          "rows": [
            [
              "Contributor credential",
              "Prevents buying a role"
            ],
            [
              "Voting pass",
              "One person, one vote or one reputation"
            ],
            [
              "Event attendance",
              "Proof of participation"
            ],
            [
              "Skill or certification",
              "Issuer-controlled and verifiable"
            ],
            [
              "Loyalty tier",
              "Rewards actual users not buyers"
            ]
          ]
        }
      },
      {
        "h": "Where they are used",
        "p": [
          "DAOs use them for contributor roles, voting eligibility, working groups, event attendance and skill verification. A non-transferable credential can let a contributor build a portable reputation across projects if a standard verifier can check it. Some protocols use them to weight votes or distribute rewards without letting a buyer acquire the status."
        ]
      },
      {
        "h": "The privacy and key-loss problem",
        "p": [
          "The limits are privacy and key loss. A public credential reveals activity on the wallet, and losing the wallet or key loses the credential. The issuer may offer a revoke-and-reissue procedure and a recovery path. Because the token has no sale value, the transfer restriction cannot be arbitraged."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a non-transferable reputation token?",
        "a": "A non-transferable reputation token is a token or credential that is permanently tied to one wallet and cannot be sold or transferred. It records participation, contributions, roles or trust in a DAO and is meant to be an identity signal rather than a tradeable asset. Examples include soulbound tokens, contributor credentials and non-transferable governance passes. Because it cannot be sold, it rewards real activity instead of capital."
      },
      {
        "q": "Can a non-transferable token be sold through a third-party escrow?",
        "a": "No on-chain transfer means no sale. The buyer would need the private key, which also loses the identity and history."
      },
      {
        "q": "What happens if I lose the wallet?",
        "a": "The credential may be lost unless the issuer can revoke it and reissue to a new wallet. Check who holds the issuer authority."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-non-transferable-soulbound.html",
        "t": "Why can't I send or sell a Token-2022 non-transferable token?",
        "d": "The Token-2022 non-transferable extension marks every token account of the mint as non-transferable, so transfers and DEX sales revert by…"
      },
      {
        "h": "/qa/crypto-soldefi-t22-non-transferable-create-cli.html",
        "t": "How do I create a non-transferable Token-2022 token (soulbound)?",
        "d": "Create the mint with the Token-2022 program and the NonTransferable extension enabled; with recent spl-token CLI versions that is the…"
      },
      {
        "h": "/qa/crypto-eth-calldata-gas-zero-vs-nonzero-byte.html",
        "t": "Why does calldata cost so much gas, and how much is a zero byte versus a non-zero byte since EIP-7623?",
        "d": "Transaction calldata has been priced per byte since EIP-2028 at 4 gas for a zero byte and 16 for a non-zero byte, and since EIP-7623 in…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-soulbound-token-design",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Identity",
    "question": "When does a soulbound token make sense?",
    "shortQ": "A soulbound token makes sense when the value is in the identity, history or eligibility of the holder rather than in resale: a credential, a proof of contribution, a membership record or an attendance badge. It does not make sense for something buyers expect to sell, such as an investment or a limited collectible, because the restriction defeats the market. A soulbound design also needs a way to handle lost keys and privacy.",
    "title": "When Does a Soulbound Token Make Sense? | AutoCat",
    "desc": "A soulbound token makes sense when the value is in the identity, history or eligibility of the holder rather than in resale: a credential, a proof of contribution, a membership record or an…",
    "keywords": "crypto tokenomics soulbound token design, tokenomics identity, soulbound token make",
    "lede": "Soulbound tokens work as records of who did what. If the point is trading, a normal NFT or token is the right tool.",
    "short": [
      {
        "b": "Identity, not resale.",
        "t": "Use it for credentials, roles and history. Soulbound tokens work as records of who did what."
      },
      {
        "b": "Can't be sold.",
        "t": "Transfer is disabled in the contract."
      },
      {
        "b": "Needs recovery.",
        "t": "Plan for lost wallets and privacy."
      }
    ],
    "blocks": [
      {
        "h": "Good uses",
        "p": [
          "Soulbound tokens are non-transferable NFTs or tokens that stay with one wallet. They fit credentials such as proof of attendance, course completion, contributor history, community membership or reputation. The value comes from the record attached to a specific account, and the inability to sell it protects the meaning of the credential."
        ],
        "table": {
          "head": [
            "Use case",
            "Soulbound fit"
          ],
          "rows": [
            [
              "Academic or training credential",
              "Good fit"
            ],
            [
              "DAO contributor record",
              "Good fit"
            ],
            [
              "Membership pass",
              "Good fit"
            ],
            [
              "Investment or security token",
              "Bad fit; needs transferability"
            ],
            [
              "Limited collectible",
              "Usually bad fit"
            ],
            [
              "Event POAP",
              "Good fit"
            ]
          ]
        }
      },
      {
        "h": "Bad uses",
        "p": [
          "They are a poor fit when the item's main purpose is investing or collecting for resale. A soulbound 'investment' cannot be traded, which conflicts with what buyers expect and can cause legal and liquidity problems. Limited artworks or trophy NFTs also lose their market if they cannot change hands."
        ]
      },
      {
        "h": "Design checklist",
        "p": [
          "The contract should define who can mint, whether the issuer can revoke or burn and how a lost wallet can be recovered. Privacy matters: a public credential reveals the wallet's history, so a verifier should be able to check the credential without exposing everything else on the address."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does a soulbound token make sense?",
        "a": "A soulbound token makes sense when the value is in the identity, history or eligibility of the holder rather than in resale: a credential, a proof of contribution, a membership record or an attendance badge. It does not make sense for something buyers expect to sell, such as an investment or a limited collectible, because the restriction defeats the market. A soulbound design also needs a way to handle lost keys and privacy."
      },
      {
        "q": "Can a soulbound token be transferred if the contract is upgraded?",
        "a": "If the issuer can change the transfer rules, the token is not truly soulbound. Read whether the contract is upgradeable and who holds the admin key."
      },
      {
        "q": "How do I recover a soulbound token after losing a wallet?",
        "a": "Ask the issuer to revoke the old one and reissue to a new wallet. That depends on the issuer having a recovery policy."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-non-transferable-soulbound.html",
        "t": "Why can't I send or sell a Token-2022 non-transferable token?",
        "d": "The Token-2022 non-transferable extension marks every token account of the mint as non-transferable, so transfers and DEX sales revert by…"
      },
      {
        "h": "/qa/solana-backpack-mad-lads-staking.html",
        "t": "Why can't I stake or unstake my Mad Lads in Backpack, or where are my staking rewards?",
        "d": "Mad Lads staking is an xNFT app that runs inside Backpack; the Mad Lad stays in your wallet while a soulbound coin balance accrues to that…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-dual-token-model",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Design",
    "question": "How does a dual-token model work?",
    "shortQ": "A dual-token model uses two tokens for different jobs: a governance or value token for voting and fee sharing, and a utility or reward token for paying for services, staking or in-game rewards. This separates long-term ownership from day-to-day activity, but it also creates two prices, two liquidity pools and more complexity. The two tokens must have a clear conversion or relationship, or users will be confused about which one holds the value.",
    "title": "Dual-Token Model: Governance and Utility Tokens | AutoCat",
    "desc": "A dual-token model uses two tokens for different jobs: a governance or value token for voting and fee sharing, and a utility or reward token for paying for services, staking or in-game rewards.",
    "keywords": "crypto tokenomics dual token model, tokenomics design, dual token model",
    "lede": "Two tokens let a project separate long-term ownership from the day-to-day utility, but it doubles the design and liquidity work.",
    "short": [
      {
        "b": "Each token has a job.",
        "t": "Governance versus utility or rewards. Two tokens let a project separate long-term ownership from the day-to-day utility, but it doubles the design and liquidity work."
      },
      {
        "b": "Two markets, two prices.",
        "t": "Liquidity and incentives are split."
      },
      {
        "b": "The link must be clear.",
        "t": "Explain how the two tokens interact."
      }
    ],
    "blocks": [
      {
        "h": "How the two tokens interact",
        "p": [
          "A common dual-token design has a limited-supply governance token that captures fees and votes, and a utility token that is spent on services or earned as a reward. In gaming, the value token might be scarce and the in-game currency inflationary. The utility token can be converted or used to buy the value token through a sink."
        ],
        "table": {
          "head": [
            "Token",
            "Typical role",
            "Supply"
          ],
          "rows": [
            [
              "Governance / value token",
              "Voting, fee share, ownership",
              "Fixed or low inflation"
            ],
            [
              "Utility / currency token",
              "Fees, rewards, payments, staking",
              "Often inflationary or uncapped"
            ],
            [
              "Stablecoin",
              "Medium of exchange for the service",
              "Stable value"
            ],
            [
              "Reputation or soulbound",
              "Identity and credits",
              "Non-transferable"
            ]
          ]
        }
      },
      {
        "h": "Examples in practice",
        "p": [
          "The design works when the two tokens do different things and each has a reason to exist. It fails when the second token is created only to absorb emissions or to raise more money. Two tokens also split liquidity and attention, and users may not know which one to hold."
        ]
      },
      {
        "h": "The risks of adding a second token",
        "p": [
          "Decide the supply cap, emissions and conversion rules for each token, and publish how fees flow between them. If the governance token can mint the utility token or vice versa, the relationship can dilute one side. Keep the contracts and the treasury reporting clear."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a dual-token model work?",
        "a": "A dual-token model uses two tokens for different jobs: a governance or value token for voting and fee sharing, and a utility or reward token for paying for services, staking or in-game rewards. This separates long-term ownership from day-to-day activity, but it also creates two prices, two liquidity pools and more complexity. The two tokens must have a clear conversion or relationship, or users will be confused about which one holds the value."
      },
      {
        "q": "Does a dual-token model protect the governance token from dilution?",
        "a": "Only if the utility token's inflation does not convert into governance tokens at a fixed rate. If it does, the governance supply is effectively diluted."
      },
      {
        "q": "Should a new project launch one token or two?",
        "a": "Start with one unless the product genuinely needs two. A second token doubles the complexity, the markets and the legal analysis."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-hw-trezor-shamir-backup-shares.html",
        "t": "What is a Trezor Shamir backup, and how do the share words work?",
        "d": "Trezor's Shamir Backup uses SLIP-39 to split the wallet seed into several share cards instead of one phrase: a single-share setup gives…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-gas-token-supply",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Supply",
    "question": "How do I model the supply of a gas or utility token?",
    "shortQ": "Start with the demand for the token's use: how much fee volume the network or product expects each year. Decide how much of a fee is burned, paid to stakers or kept by the treasury. Then design an emission schedule that funds security or rewards without outpacing that demand. A gas token whose supply grows faster than usage loses value; a fee-burn mechanism can offset part of the emission.",
    "title": "Modeling a Gas or Utility Token Supply | AutoCat",
    "desc": "Start with the demand for the token's use: how much fee volume the network or product expects each year.",
    "keywords": "crypto tokenomics gas token supply, tokenomics supply, model supply utility",
    "lede": "A utility token's value comes from demand to use it. The supply model has to answer what happens to the tokens that are paid each year.",
    "short": [
      {
        "b": "Demand from usage.",
        "t": "Fees, staking and payments drive it. A utility token's value comes from demand to use it."
      },
      {
        "b": "Supply from emission.",
        "t": "Rewards and team unlocks add tokens."
      },
      {
        "b": "Burns or staking absorb.",
        "t": "Fee burns or lockups remove supply from the market."
      }
    ],
    "blocks": [
      {
        "h": "The demand side",
        "p": [
          "Model the number of transactions, the average fee and how much of the fee is paid in the token. If the protocol charges fees in the token, users must acquire it, which is demand. If the fee is paid in a stablecoin but the token is for staking, stakers buy the token for the reward."
        ],
        "table": {
          "head": [
            "Year",
            "Emission",
            "Burn",
            "Net new supply"
          ],
          "rows": [
            [
              "1",
              "50m",
              "5m",
              "45m"
            ],
            [
              "2",
              "45m",
              "8m",
              "37m"
            ],
            [
              "3",
              "40m",
              "12m",
              "28m"
            ],
            [
              "4",
              "36m",
              "15m",
              "21m"
            ],
            [
              "5",
              "32m",
              "18m",
              "14m"
            ]
          ]
        }
      },
      {
        "h": "The supply side",
        "p": [
          "On the supply side list the total supply, the circulating supply at launch, the annual emissions for security or rewards, and the unlock schedule for the team and investors. Subtract any burn. Track the net new supply each year and compare it with the expected demand from fees or staking."
        ]
      },
      {
        "h": "A simple model",
        "p": [
          "One simple scenario: 1 billion total, 200 million circulating at launch, 50 million emitted each year, and 2 percent of the token supply burned from fees. Show the circulating supply, the burn and the inflation rate for five years. If the usage assumptions are weak, make a bear case and see whether the token is still useful."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I model the supply of a gas or utility token?",
        "a": "Start with the demand for the token's use: how much fee volume the network or product expects each year. Decide how much of a fee is burned, paid to stakers or kept by the treasury. Then design an emission schedule that funds security or rewards without outpacing that demand. A gas token whose supply grows faster than usage loses value; a fee-burn mechanism can offset part of the emission."
      },
      {
        "q": "Does a burn mean the token is deflationary?",
        "a": "Only if the burn is larger than the new supply in the same period. Otherwise supply still grows, just more slowly."
      },
      {
        "q": "Why do gas tokens need staking rewards?",
        "a": "Staking rewards pay the validators or nodes that secure the network. If the rewards are too high, inflation can outweigh the demand from fees."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getbalance-mint-lamports-not-supply.html",
        "t": "Why does getBalance() on a token mint return SOL instead of its supply?",
        "d": "Why a mint's balance is not its supply"
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "Why does MetaMask say “Gas estimation failed”?",
        "d": "The transaction simulation failed, so MetaMask cannot size the gas limit"
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why did my Ethereum transaction fail with “Out of Gas”?",
        "d": "The gas limit was too low; the EVM reverted and charged all of it"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-validator-incentive-design",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Staking",
    "question": "How do I design validator rewards for a new chain?",
    "shortQ": "Validator rewards usually combine new token issuance, transaction fees and priority fees. The protocol sets an inflation rate and a commission split between the validator and its delegators. To keep the network secure, the reward must cover the cost of a reliable validator and attract enough stake, but not so much that inflation outpaces demand. A minimum self-stake and slashing are common ways to align validators.",
    "title": "Designing Validator Rewards for a New Chain | AutoCat",
    "desc": "Validator rewards usually combine new token issuance, transaction fees and priority fees. The protocol sets an inflation rate and a commission split between the validator and its delegators.",
    "keywords": "crypto tokenomics validator incentive design, tokenomics staking, design validator rewards",
    "lede": "Validator rewards are the price of security. They have to be enough to keep honest nodes running and not so generous that the token is diluted to zero.",
    "short": [
      {
        "b": "Rewards pay for security.",
        "t": "Issuance plus fees fund the validators. Validator rewards are the price of security."
      },
      {
        "b": "Commission splits rewards.",
        "t": "Validators keep a share, delegators get the rest."
      },
      {
        "b": "Inflation has a cost.",
        "t": "High rewards dilute non-stakers."
      }
    ],
    "blocks": [
      {
        "h": "The reward sources",
        "p": [
          "A proof-of-stake chain pays validators for producing blocks and votes. Rewards come from new issuance, transaction fees and priority fees. The issuance rate, the commission that validators can keep and the delegation rules determine what a delegator earns and how much stake the network attracts."
        ],
        "table": {
          "head": [
            "Parameter",
            "Typical choice"
          ],
          "rows": [
            [
              "Inflation rate",
              "1-8%, often decaying"
            ],
            [
              "Commission",
              "0-10%, validator keeps a share"
            ],
            [
              "Minimum self-stake",
              "Set by protocol or 1-5% of stake"
            ],
            [
              "Slashing",
              "For double signing; jail for downtime"
            ],
            [
              "Delegation",
              "Open or whitelisted"
            ],
            [
              "MEV / priority fees",
              "Shared with delegators or validator"
            ]
          ]
        }
      },
      {
        "h": "Parameters to set",
        "p": [
          "Set an inflation schedule that falls over time, a minimum commission or a commission cap if you want to avoid race-to-the-bottom pricing, and a minimum self-stake so a validator has its own capital at risk. Slashing or jail conditions for downtime or double signing protect the network."
        ]
      },
      {
        "h": "The balance to strike",
        "p": [
          "If the rewards are too low, validators cannot cover server and bandwidth costs and the network becomes centralised or less reliable. If they are too high, the token inflates faster than the economy grows. Model the yield against the expected fee revenue and the cost of a quality validator."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I design validator rewards for a new chain?",
        "a": "Validator rewards usually combine new token issuance, transaction fees and priority fees. The protocol sets an inflation rate and a commission split between the validator and its delegators. To keep the network secure, the reward must cover the cost of a reliable validator and attract enough stake, but not so much that inflation outpaces demand. A minimum self-stake and slashing are common ways to align validators."
      },
      {
        "q": "What is a good staking APR for a new chain?",
        "a": "There is no universal number. It should cover validator costs and attract stake without creating excessive inflation. Compare it with the network's fee revenue."
      },
      {
        "q": "Should validators share priority fees with delegators?",
        "a": "Shared fees encourage delegation and align incentives. Some chains let the validator keep all priority fees; that can centralise stake in large validators."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-validator-rewards-attestation-weights.html",
        "t": "How are Ethereum validator rewards split between attestations, sync committees and blocks?",
        "d": "Ethereum validator rewards are weighted components of a base reward: attestations split into source (14/64), target (26/64) and head…"
      },
      {
        "h": "/qa/crypto-soldefi-validator-warmup-epoch-schedule.html",
        "t": "Why does the first epoch of a new validator earn less?",
        "d": "New stake delegated to a new validator goes through warmup, so its effective stake is below the delegated amount during the first epoch. A…"
      },
      {
        "h": "/qa/crypto-nodeops-solana-validator-downtime-rewards.html",
        "t": "How much rewards does a Solana validator lose while offline?",
        "d": "Solana validators earn vote credits for timely votes and additional rewards when they produce leader blocks. An offline validator misses…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-inflation-decay-formula",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Emissions",
    "question": "How do token emission decay formulas work?",
    "shortQ": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous emission by a factor such as 0.9 each year, while a halving design cuts it by half at fixed intervals. A continuous formula uses an exponential decay toward a floor or a target supply. The formula should be transparent and published so stakers and investors can model future inflation.",
    "title": "Token Emission Decay Formulas Explained | AutoCat",
    "desc": "An emission decay formula reduces the number of new tokens issued each period at a set rate.",
    "keywords": "crypto tokenomics inflation decay formula, tokenomics emissions, token emission decay",
    "lede": "Decay turns a large early emission into a smaller long-run one. The formula sets how fast the annual issuance falls and whether a permanent tail remains.",
    "short": [
      {
        "b": "Emission times a decay factor.",
        "t": "Each period is a percentage of the last. Decay turns a large early emission into a smaller long-run one."
      },
      {
        "b": "Halving cuts by half.",
        "t": "At fixed block heights or dates."
      },
      {
        "b": "Floor or tail.",
        "t": "Some models keep a small reward forever."
      }
    ],
    "blocks": [
      {
        "h": "The common formulas",
        "p": [
          "A geometric decay sets the year-two emission as the year-one amount multiplied by a factor below one. With a 0.9 factor, year two is 90 percent of year one and year three is 81 percent. A halving does the same at a fixed interval: 100, then 50, then 25. An exponential formula uses e raised to a negative rate times time."
        ],
        "table": {
          "head": [
            "Year",
            "Emission with 0.9 decay",
            "Emission with halving"
          ],
          "rows": [
            [
              "1",
              "100m",
              "100m"
            ],
            [
              "2",
              "90m",
              "50m"
            ],
            [
              "3",
              "81m",
              "25m"
            ],
            [
              "4",
              "72.9m",
              "12.5m"
            ],
            [
              "5",
              "65.6m",
              "6.25m"
            ]
          ]
        }
      },
      {
        "h": "How to calculate the schedule",
        "p": [
          "To build the schedule, start with the annual emission in year one, apply the factor each period and add a floor if the protocol wants a permanent tail. Compare the resulting annual inflation with the circulating supply: early emissions on a small float produce a high inflation rate even if the token amounts look small."
        ]
      },
      {
        "h": "What to watch in the data",
        "p": [
          "In the data, check whether the schedule has a tail, whether governance can change it and whether the staking contract can mint outside the schedule. A published schedule that the team can override with a multisig is weaker than an immutable one."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do token emission decay formulas work?",
        "a": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous emission by a factor such as 0.9 each year, while a halving design cuts it by half at fixed intervals. A continuous formula uses an exponential decay toward a floor or a target supply. The formula should be transparent and published so stakers and investors can model future inflation."
      },
      {
        "q": "What is a tail emission?",
        "a": "A small permanent emission that continues after the decay schedule reaches the end, used to pay validators forever. It reduces the token's scarcity but keeps security funded."
      },
      {
        "q": "Can a decay schedule cause a security problem?",
        "a": "If fees are too low at the end of the schedule, validator rewards may not cover costs. That is why many chains keep a tail or raise fees."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for…"
      },
      {
        "h": "/qa/solana-impermanent-loss-formula-50-50.html",
        "t": "How do I calculate impermanent loss for a 50/50 Solana liquidity pool?",
        "d": "For a 50/50 constant-product pool, impermanent loss is 2 times the square root of the price ratio divided by (1 plus the ratio) minus 1 —…"
      },
      {
        "h": "/qa/solana-pumpfun-bonding-curve-price-formula.html",
        "t": "How does a pump.fun bonding curve calculate a token's price from its virtual reserves?",
        "d": "A pump.fun bonding curve prices a token with the constant-product rule: price = virtual SOL reserves ÷ virtual token reserves, starting…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-supply-impact-price-formula",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Unlocks",
    "question": "How does a large token unlock affect the price?",
    "shortQ": "An unlock adds liquid supply, so if demand stays the same the price should fall by roughly the ratio of the new supply to the old supply. In practice the effect depends on how much of the unlock is sold, the daily trading volume and what the market already expected. A well-announced unlock is usually priced in before the date; a surprise unlock or a larger-than-expected one causes the sharpest drop.",
    "title": "How Large Token Unlocks Affect Price | AutoCat",
    "desc": "An unlock adds liquid supply, so if demand stays the same the price should fall by roughly the ratio of the new supply to the old supply.",
    "keywords": "crypto tokenomics supply impact price formula, tokenomics unlocks, large token unlock",
    "lede": "An unlock is new sellable supply. The price impact depends on how much gets sold and how much the market already knew.",
    "short": [
      {
        "b": "More supply, same demand.",
        "t": "Price falls if the new tokens are sold. An unlock is new sellable supply."
      },
      {
        "b": "Expectations price it in.",
        "t": "Announced unlocks are often anticipated."
      },
      {
        "b": "Volume absorbs supply.",
        "t": "Deep daily volume can absorb the unlock."
      }
    ],
    "blocks": [
      {
        "h": "The simple model",
        "p": [
          "Suppose a token has 100 million circulating at a one dollar price and 10 million tokens unlock this month. If the holders sell all ten million and demand does not change, the market has to absorb ten percent more supply. The price could fall roughly ten percent, though the exact move depends on the order book and market conditions."
        ],
        "table": {
          "head": [
            "Unlock vs daily volume",
            "Potential impact"
          ],
          "rows": [
            [
              "Under 0.5x daily volume",
              "Usually absorbed"
            ],
            [
              "0.5x-1x",
              "Moderate pressure"
            ],
            [
              "1x-3x",
              "Noticeable sell pressure"
            ],
            [
              "3x-10x",
              "Sharp drop if holders sell"
            ],
            [
              "Above 10x",
              "Severe if liquidity is thin"
            ]
          ]
        }
      },
      {
        "h": "What makes it worse or better",
        "p": [
          "The impact is smaller if holders do not sell, if daily volume is large compared with the unlock, or if the unlock was known and buyers prepared. It is larger if the unlock is larger than the market expected, if the recipients are short-term funds or if the token has thin liquidity."
        ]
      },
      {
        "h": "How to read the unlock calendar",
        "p": [
          "Use an unlock calendar to see the cliff dates and the amounts by recipient. For each event, compare the unlock size with the daily volume and the circulating supply. A locked schedule that is verifiable on-chain is more reliable than a project's spreadsheet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a large token unlock affect the price?",
        "a": "An unlock adds liquid supply, so if demand stays the same the price should fall by roughly the ratio of the new supply to the old supply. In practice the effect depends on how much of the unlock is sold, the daily trading volume and what the market already expected. A well-announced unlock is usually priced in before the date; a surprise unlock or a larger-than-expected one causes the sharpest drop."
      },
      {
        "q": "Do all unlocks cause the price to fall?",
        "a": "No. If the recipients do not sell and demand grows, the price can rise. The risk is the potential supply, not a guarantee."
      },
      {
        "q": "Why does the price sometimes rise before an unlock?",
        "a": "Traders may buy the rumour or shorts may cover. Some projects announce a buyback or a staking option for the unlocked tokens."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-sell-large-position-without-price-impact.html",
        "t": "How do I sell a large Solana token position without crashing the price?",
        "d": "Split the position into tranches that each stay under the pool's impact limit — one or two percent of the token-side reserve — and sell…"
      },
      {
        "h": "/qa/crypto-airdrop-vesting-cliff-unlock-sell-pressure.html",
        "t": "What is an airdrop vesting cliff, and how does an unlock affect price?",
        "d": "A vesting cliff is a period during which a recipient's tokens are locked and release nothing; at the cliff date, a tranche unlocks and…"
      },
      {
        "h": "/qa/solana-constant-product-price-impact-formula.html",
        "t": "How do I calculate the price impact of a swap on a constant-product pool?",
        "d": "On a constant-product pool with reserves x and y, selling an amount dx moves the price by dx divided by (x plus dx) — about 1% impact for…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-liquidity-mining-incentives",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Incentives",
    "question": "Are liquidity mining incentives sustainable?",
    "shortQ": "Liquidity mining is sustainable only when the fees the pool earns cover a meaningful part of the reward the pool pays. If the incentive is paid entirely in newly minted tokens and the pool's fee revenue is low, the yield is a subsidy funded by dilution. Farmers move on when the reward drops, leaving the pool with thin liquidity and a lower token price.",
    "title": "Liquidity Mining Incentives: Are They Sustainable? | AutoCat",
    "desc": "Liquidity mining is sustainable only when the fees the pool earns cover a meaningful part of the reward the pool pays.",
    "keywords": "crypto tokenomics liquidity mining incentives, tokenomics incentives, liquidity mining incentives",
    "lede": "Liquidity mining rents liquidity with tokens. It must eventually be paid by fees, or the liquidity leaves when the subsidy stops.",
    "short": [
      {
        "b": "Rewards rent liquidity.",
        "t": "Farmers move to the highest yield. Liquidity mining rents liquidity with tokens."
      },
      {
        "b": "Fees must cover it.",
        "t": "Real revenue makes it lasting."
      },
      {
        "b": "Token emissions dilute.",
        "t": "A high yield paid in new tokens is a subsidy."
      }
    ],
    "blocks": [
      {
        "h": "How liquidity mining works",
        "p": [
          "A protocol pays liquidity providers with tokens for depositing assets into a pool. The yield is a combination of trading fees and token rewards. If the reward is a large share of the yield, the pool's real fee revenue is small relative to the subsidy."
        ],
        "table": {
          "head": [
            "Fee yield vs token reward",
            "Assessment"
          ],
          "rows": [
            [
              "Fees above 50% of yield",
              "More sustainable"
            ],
            [
              "Fees 20-50%",
              "Mixed; depends on token demand"
            ],
            [
              "Fees under 10%",
              "Heavily subsidised"
            ],
            [
              "No fees; only token reward",
              "Depends entirely on new demand"
            ],
            [
              "Reward ends",
              "Liquidity likely to drop"
            ]
          ]
        }
      },
      {
        "h": "When it is sustainable",
        "p": [
          "It can be sustainable when the fees earned by the pool cover a good portion of the reward or when the emitted tokens have utility that brings users back. For example, a lending market with real borrower demand may keep liquidity even after rewards fall because the fee yield is attractive on its own."
        ]
      },
      {
        "h": "How to measure it",
        "p": [
          "Measure the ratio of fee revenue to token incentives. If the protocol pays ten dollars in tokens to earn one dollar of fees, the model depends on token demand from new buyers. Read the emissions schedule and how long the reward lasts. A short programme may be a marketing campaign rather than a business model."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are liquidity mining incentives sustainable?",
        "a": "Liquidity mining is sustainable only when the fees the pool earns cover a meaningful part of the reward the pool pays. If the incentive is paid entirely in newly minted tokens and the pool's fee revenue is low, the yield is a subsidy funded by dilution. Farmers move on when the reward drops, leaving the pool with thin liquidity and a lower token price."
      },
      {
        "q": "What happens when liquidity mining ends?",
        "a": "Liquidity usually falls, fees rise or stay low, and the protocol may reduce its spending. If the product has real users, some liquidity stays."
      },
      {
        "q": "Is liquidity mining a good use of a treasury?",
        "a": "It can bootstrap a market quickly, but the cost is high. Cap the programme and tie the rest of the rewards to real usage."
      }
    ],
    "links": [
      {
        "h": "/qa/raydium-lp-remove-liquidity-failed.html",
        "t": "Why does removing liquidity from a Raydium pool fail?",
        "d": "Most failures are the wrong LP amount, a price that moved, or a CLMM position that must be closed first"
      },
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal…"
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-boost-rewards-design",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Incentives",
    "question": "How do I design a token reward boost for liquidity?",
    "shortQ": "A reward boost gives certain liquidity providers a multiplier on their rewards in exchange for locking tokens, choosing a package or providing deeper liquidity. Common designs include vote-escrow locks, longer staking periods and concentration-range boosts. The boost must be funded by the budget and capped so the reward is not concentrated in a few whales. Publish the multiplier table and the programme end date.",
    "title": "Designing Liquidity Reward Boosts | AutoCat",
    "desc": "A reward boost gives certain liquidity providers a multiplier on their rewards in exchange for locking tokens, choosing a package or providing deeper liquidity.",
    "keywords": "crypto tokenomics boost rewards design, tokenomics incentives, design token reward",
    "lede": "A boost is a bargain: the protocol gives more tokens in return for more commitment. The multiplier has to be paid for by a real budget.",
    "short": [
      {
        "b": "More commitment, more reward.",
        "t": "Longer lock or deeper liquidity earns a multiplier. A boost is a bargain: the protocol gives more tokens in return for more commitment."
      },
      {
        "b": "Cap the boost.",
        "t": "Limit the share any wallet can earn."
      },
      {
        "b": "Publish the table.",
        "t": "Users need to know the conditions and end date."
      }
    ],
    "blocks": [
      {
        "h": "Common boost mechanisms",
        "p": [
          "A boost can require a user to lock the protocol token for weeks or months, to stake for a longer term or to provide liquidity in a concentrated range that reduces slippage for traders. In exchange, their reward share is multiplied by 1.5x, 2x or more."
        ],
        "table": {
          "head": [
            "Boost condition",
            "Typical multiplier"
          ],
          "rows": [
            [
              "Lock token 1 month",
              "1.25x"
            ],
            [
              "Lock token 6 months",
              "1.5x"
            ],
            [
              "Lock token 1 year",
              "2x"
            ],
            [
              "Concentrated liquidity range",
              "1.5-2x"
            ],
            [
              "Deeper liquidity threshold",
              "1.25x"
            ],
            [
              "Cap per wallet",
              "Share of total rewards"
            ]
          ]
        }
      },
      {
        "h": "How to set the multiplier",
        "p": [
          "Set the multiplier from the budget: if the programme has a fixed amount of tokens to distribute, a multiplier on some users means the base rate for everyone else is lower. Cap the share a single wallet can earn and the total boost pool so one whale cannot take most of the rewards."
        ]
      },
      {
        "h": "What to watch",
        "p": [
          "Watch whether the programme actually deepens liquidity or only locks tokens for farming. If boosted users borrow the token to lock or split into many wallets, the boost may not achieve its goal. Anti-sybil checks and a simple table help the programme work as intended."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I design a token reward boost for liquidity?",
        "a": "A reward boost gives certain liquidity providers a multiplier on their rewards in exchange for locking tokens, choosing a package or providing deeper liquidity. Common designs include vote-escrow locks, longer staking periods and concentration-range boosts. The boost must be funded by the budget and capped so the reward is not concentrated in a few whales. Publish the multiplier table and the programme end date."
      },
      {
        "q": "Are reward boosts worth it for users?",
        "a": "Only if the extra reward exceeds the risk of locking the token or holding a concentrated position in a volatile pool."
      },
      {
        "q": "Can a boost create unfair advantage?",
        "a": "It can if a single whale takes most of the rewards. Caps and a short programme limit the advantage."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-orca-whirlpool-harvest-rewards-fail.html",
        "t": "Why does Orca Whirlpool show no rewards to harvest, or fail when I collect fees?",
        "d": "Whirlpool fees accrue only while your position is in range, and rewards are paid in a separate token account; an out-of-range position…"
      },
      {
        "h": "/qa/solana-staking-apy-rewards-payout.html",
        "t": "How is Solana staking APY calculated, and when are rewards paid out?",
        "d": "Staking rewards come from Solana's inflation plus a share of transaction priority fees, earned once per epoch (about two days) and…"
      },
      {
        "h": "/qa/solana-marginfi-points-rewards-claim.html",
        "t": "How do I check and claim MarginFi points or rewards?",
        "d": "MarginFi (now Project 0) credits points and rewards to the wallet that supplied or borrowed in the app; check them on the official…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-treasury-multisig-signers",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Treasury",
    "question": "How many signers should a DAO treasury multisig have?",
    "shortQ": "A DAO treasury multisig should have at least three signers with a threshold that requires more than one, typically two of three or three of five. More signers can increase resilience but also make transactions slower. Signers should be independent people with hardware wallets, a documented key-recovery plan and a policy for rotating signers. For large treasuries, a higher threshold such as four of seven or a two-layer structure is common.",
    "title": "DAO Treasury Multisig Signers: Best Practice | AutoCat",
    "desc": "A DAO treasury multisig should have at least three signers with a threshold that requires more than one, typically two of three or three of five.",
    "keywords": "crypto tokenomics treasury multisig signers, tokenomics treasury, many signers treasury",
    "lede": "A treasury is only as safe as its signers. The threshold balances speed against the risk of one compromised key.",
    "short": [
      {
        "b": "Two of three is the minimum.",
        "t": "Three signers with a threshold of two. A treasury is only as safe as its signers."
      },
      {
        "b": "Hardware wallets for all.",
        "t": "Each signer should hold a separate key."
      },
      {
        "b": "Rotation and policy.",
        "t": "Plan for lost keys and signer changes."
      }
    ],
    "blocks": [
      {
        "h": "The common setups",
        "p": [
          "A small DAO treasury often uses a 2-of-3 multisig: three trusted people each hold a hardware-wallet key, and two must approve any transaction. Larger treasuries use 3-of-5 or 4-of-7 to avoid a single compromise or a lost key blocking access while still allowing the team to operate."
        ],
        "table": {
          "head": [
            "Setup",
            "Threshold",
            "Use case"
          ],
          "rows": [
            [
              "2-of-3",
              "2",
              "Small treasury or operations"
            ],
            [
              "3-of-5",
              "3",
              "Medium treasury"
            ],
            [
              "4-of-7",
              "4",
              "Large treasury"
            ],
            [
              "5-of-9",
              "5",
              "Institutional treasury"
            ],
            [
              "One key per person",
              "n/a",
              "Best practice"
            ]
          ]
        }
      },
      {
        "h": "Choosing signers",
        "p": [
          "Signers should be independent and technically capable. Having three signers in one company or one person holding several keys defeats the purpose. Each signer should use a hardware wallet, keep the seed offline and have a backup procedure. The signer set and the threshold should be documented and reviewed periodically."
        ]
      },
      {
        "h": "Operational rules",
        "p": [
          "Write an operating policy: who can propose transactions, the review process, the limits on rapid changes and the rotation schedule. Use a transaction queue with enough review time. Test recovery before you need it, and remove a signer who leaves the project."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many signers should a DAO treasury multisig have?",
        "a": "A DAO treasury multisig should have at least three signers with a threshold that requires more than one, typically two of three or three of five. More signers can increase resilience but also make transactions slower. Signers should be independent people with hardware wallets, a documented key-recovery plan and a policy for rotating signers. For large treasuries, a higher threshold such as four of seven or a two-layer structure is common."
      },
      {
        "q": "Can a multisig with one person holding multiple keys be safe?",
        "a": "No. If one person controls the threshold themselves, the multisig is no safer than a single key."
      },
      {
        "q": "What happens if a signer loses their key?",
        "a": "With the remaining threshold the other signers can remove the lost signer and add a new one. Losing more signers than the threshold allows can lock the treasury."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-squads-create-multisig-treasury.html",
        "t": "How do I create a multisig wallet on Squads for a team treasury?",
        "d": "In Squads Protocol's app choose Create Multisig, add the member wallets, set the threshold (for example 2 of 3) and sign the creation…"
      },
      {
        "h": "/qa/crypto-multisig-address-poisoning-zero-transfer.html",
        "t": "How does address poisoning target a multisig wallet, and how do signers spot a zero-value transfer?",
        "d": "An attacker generates a vanity address that shares the first and last characters of a multisig or treasury address and sends a zero-value…"
      },
      {
        "h": "/qa/chrome-err-too-many-redirects.html",
        "t": "How do I fix ERR_TOO_MANY_REDIRECTS in Chrome?",
        "d": "ERR_TOO_MANY_REDIRECTS: the loop and its fixes"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-grant-program-design",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Grants",
    "question": "How do I design a crypto grant program?",
    "shortQ": "A crypto grant program should define its focus areas, grant sizes, eligibility, application and review process, milestone payments and reporting. It needs a published budget, a clear committee or reviewer panel and a conflict-of-interest policy. Most programs start with small grants for builders and reserve larger grants for teams with a track record. Paying in milestones rather than upfront protects the treasury.",
    "title": "Designing a Crypto Grant Program: Key Rules | AutoCat",
    "desc": "A crypto grant program should define its focus areas, grant sizes, eligibility, application and review process, milestone payments and reporting.",
    "keywords": "crypto tokenomics grant program design, tokenomics grants, design crypto grant",
    "lede": "A grant program is a budget with a process. Clear focus, milestones and reporting turn it from a giveaway into a growth tool.",
    "short": [
      {
        "b": "Publish the focus and budget.",
        "t": "Eligible topics and the total amount available. A grant program is a budget with a process."
      },
      {
        "b": "Pay by milestones.",
        "t": "Release funds as deliverables are met."
      },
      {
        "b": "Report results.",
        "t": "Publicly show what the grants achieved."
      }
    ],
    "blocks": [
      {
        "h": "The application and review process",
        "p": [
          "Start with a short public page that states what the program funds, who can apply, the grant sizes and the deadlines. A small application form should ask for the team, the idea, the budget and the deliverables. Review by a small panel with a published rubric reduces favouritism and speeds decisions."
        ],
        "table": {
          "head": [
            "Grant element",
            "Recommended practice"
          ],
          "rows": [
            [
              "Scope",
              "Two or three clear focus areas"
            ],
            [
              "Size",
              "Small 1-5k, medium 5-25k, large by milestone"
            ],
            [
              "Milestones",
              "20/30/50 percent or similar"
            ],
            [
              "Review",
              "Published rubric and a small panel"
            ],
            [
              "Payment",
              "Token or stablecoin in a multisig"
            ],
            [
              "Reporting",
              "Code repo, demo and usage metrics"
            ]
          ]
        }
      },
      {
        "h": "Milestone-based payments",
        "p": [
          "Pay in milestones: a small first payment for a prototype, a larger one after a demo and a final payment after open-source delivery and a report. Hold the funds in a multisig or a vesting contract. A grantee who disappears after the first payment costs less than an upfront full grant."
        ]
      },
      {
        "h": "Reporting and evaluation",
        "p": [
          "Require a public report at the end: what was built, the code repository, usage metrics and what remains. A dashboard of active grants, completed milestones and total spent lets the community see the results. Review the program after a quarter and adjust the sizes and focus."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I design a crypto grant program?",
        "a": "A crypto grant program should define its focus areas, grant sizes, eligibility, application and review process, milestone payments and reporting. It needs a published budget, a clear committee or reviewer panel and a conflict-of-interest policy. Most programs start with small grants for builders and reserve larger grants for teams with a track record. Paying in milestones rather than upfront protects the treasury."
      },
      {
        "q": "How much should a DAO spend on grants?",
        "a": "A common budget is a fixed annual share of the treasury, with a cap as a percentage of liquid assets. Start small and expand after results."
      },
      {
        "q": "Should grants be paid in the project's token?",
        "a": "Stablecoins are better for grantees who need to pay costs. Token grants can align long-term contributors but add price risk."
      }
    ],
    "links": [
      {
        "h": "/qa/another-program-is-currently-using-this-file.html",
        "t": "How do I fix 'Another program is currently using this file' in Windows?",
        "d": "Another program is using this file: find the process holding it"
      },
      {
        "h": "/qa/solana-program-failed-to-complete-out-of-compute.html",
        "t": "What does “Program failed to complete: out of compute units” mean?",
        "d": "The program stopped because the compute budget ran out before it returned"
      },
      {
        "h": "/qa/solana-memo-program-invalid-utf8.html",
        "t": "Why does a Solana Memo program transaction fail with “Invalid UTF-8” or invalid instruction data?",
        "d": "The Memo program accepts only UTF-8 text, and an exchange memo may be an ASCII number or tag"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-bug-bounty-budget",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Security",
    "question": "How much should a crypto project budget for a bug bounty?",
    "shortQ": "A bug bounty budget should match the value at risk in the protocol. Many programs pay a critical-severity reward of around ten percent of the funds at risk, capped at a maximum, with smaller amounts for high, medium and low findings. Projects often set an annual budget from a few percent of the treasury or the total value locked. A clear scope and a fast payout process attract security researchers.",
    "title": "Bug Bounty Budget for Crypto Projects | AutoCat",
    "desc": "A bug bounty budget should match the value at risk in the protocol. Many programs pay a critical-severity reward of around ten percent of the funds at risk, capped at a maximum, with smaller amounts…",
    "keywords": "crypto tokenomics bug bounty budget, tokenomics security, much crypto project",
    "lede": "A bug bounty is insurance paid to friendly researchers. The right budget is a fraction of the funds a bug could put at risk.",
    "short": [
      {
        "b": "Rewards scale with severity.",
        "t": "Critical bugs pay the most, low issues the least. A bug bounty is insurance paid to friendly researchers."
      },
      {
        "b": "Budget by value at risk.",
        "t": "A cap as a share of funds locked."
      },
      {
        "b": "Fast payout attracts hunters.",
        "t": "Clear scope and a short decision time."
      }
    ],
    "blocks": [
      {
        "h": "How bounty rewards are sized",
        "p": [
          "A bounty program defines the scope of the contracts or systems covered, the severity categories and the reward range for each. A common critical reward is up to about ten percent of the funds at risk, capped at a maximum. High, medium and low findings pay smaller fixed amounts. The cap protects the treasury from a single huge claim."
        ],
        "table": {
          "head": [
            "Severity",
            "Typical reward"
          ],
          "rows": [
            [
              "Critical",
              "Around 10% of funds at risk, capped"
            ],
            [
              "High",
              "Fixed amount, often 10-50k USD"
            ],
            [
              "Medium",
              "2-10k USD"
            ],
            [
              "Low",
              "500-2k USD"
            ],
            [
              "Out of scope",
              "No reward, but thank you"
            ]
          ]
        }
      },
      {
        "h": "Building the budget",
        "p": [
          "Many projects set an annual security budget from their treasury. A portion goes to audits before launch, a portion to the ongoing bounty, and a reserve for incident response. A protocol with a hundred million dollars locked should not run a bounty with a ten thousand dollar maximum critical reward; researchers will not spend time on it."
        ]
      },
      {
        "h": "Where to host a program",
        "p": [
          "Host the program on a reputable platform or a public page with a clear scope, an email or form for reports and a response timeframe. State the prohibited actions, such as public disclosure before a fix, and the safe-harbour terms for good-faith research. Pay promptly when a report is confirmed, because researcher word of mouth is how the program attracts more eyes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much should a crypto project budget for a bug bounty?",
        "a": "A bug bounty budget should match the value at risk in the protocol. Many programs pay a critical-severity reward of around ten percent of the funds at risk, capped at a maximum, with smaller amounts for high, medium and low findings. Projects often set an annual budget from a few percent of the treasury or the total value locked. A clear scope and a fast payout process attract security researchers."
      },
      {
        "q": "Is an audit enough without a bounty?",
        "a": "No. An audit is a snapshot at one point in time. A bounty keeps watching after the code changes and after launch."
      },
      {
        "q": "What if the project cannot afford a large cap?",
        "a": "A lower cap means fewer researchers may look. At minimum, run a testnet or a contest platform bounty and set a safe-harbour statement for good-faith researchers."
      }
    ],
    "links": [
      {
        "h": "/qa/unix-timestamp-seconds-vs-milliseconds-bug.html",
        "t": "Why does Date.now() break an API that expects a 10-digit Unix timestamp?",
        "d": "Seconds vs milliseconds: the 13-digit bug"
      },
      {
        "h": "/qa/jwt-exp-nbf-timezone-utc-bug.html",
        "t": "Why does a JWT expire the instant it is issued?",
        "d": "Why a JWT expires the moment it is issued"
      },
      {
        "h": "/qa/solana-transaction-fee-how-much.html",
        "t": "How much does a Solana transaction cost in 2026?",
        "d": "Every Solana transaction pays a base fee of 5,000 lamports (0.000005 SOL) per signature plus an optional priority fee set in…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-burn-mechanism-accounting",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Supply",
    "question": "How is a token burn accounted for on-chain?",
    "shortQ": "A token burn sends tokens to an address with no private key or calls a burn function that reduces the contract's total supply. On Solana an SPL token burn reduces the circulating supply in the mint account; on Ethereum a burn function or a zero address transfer removes tokens from circulation. For the burn to count, the total supply shown on the explorer must fall or the tokens must be provably unreachable.",
    "title": "How Token Burns Work On-Chain | AutoCat",
    "desc": "A token burn sends tokens to an address with no private key or calls a burn function that reduces the contract's total supply.",
    "keywords": "crypto tokenomics burn mechanism accounting, tokenomics supply, token burn accounted",
    "lede": "A burn is only real if the supply number falls or the tokens go somewhere nobody can spend. A transfer to a team wallet labelled 'burn' is not a burn.",
    "short": [
      {
        "b": "Burn function.",
        "t": "The token contract reduces total supply. A burn is only real if the supply number falls or the tokens go somewhere nobody can spend."
      },
      {
        "b": "Dead address.",
        "t": "Tokens are sent where no key exists."
      },
      {
        "b": "Check total supply.",
        "t": "The explorer must show the lower supply."
      }
    ],
    "blocks": [
      {
        "h": "The two ways to burn",
        "p": [
          "Native coins such as ETH can be sent to a burn address or destroyed by a protocol rule. ERC-20 and SPL tokens usually call a burn function: the token program reduces the balance and the total supply. For tokens where the supply is fixed by the contract, a transfer to a zero or dead address removes the tokens from circulation but the total supply field may not change."
        ],
        "table": {
          "head": [
            "Burn method",
            "Total supply falls?"
          ],
          "rows": [
            [
              "Token burn function",
              "Yes"
            ],
            [
              "Transfer to zero address",
              "Often unchanged; tokens unreachable"
            ],
            [
              "Transfer to team 'burn' wallet",
              "No; can be reversed"
            ],
            [
              "Protocol fee burn",
              "Yes, if the contract burns"
            ],
            [
              "Native coin sent to burn address",
              "Yes, from the circulating supply"
            ]
          ]
        }
      },
      {
        "h": "How to verify a burn",
        "p": [
          "To verify a burn, look at the burn transaction and the token's supply on the explorer before and after. On Solana, the mint account's supply field should drop by the burned amount. On Ethereum, the total supply method should reflect the reduction if the contract supports it. A transaction to a dead address is verifiable as unreachable if the address really has no key, such as the all-zero address."
        ]
      },
      {
        "h": "The accounting on the explorer",
        "p": [
          "A treasury wallet called a 'burn wallet' that the team controls is not a burn; the tokens can be moved again. In a tokenomics table, distinguish burned supply from locked supply. A burn reduces total supply permanently; a lock releases the tokens on a schedule."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a token burn accounted for on-chain?",
        "a": "A token burn sends tokens to an address with no private key or calls a burn function that reduces the contract's total supply. On Solana an SPL token burn reduces the circulating supply in the mint account; on Ethereum a burn function or a zero address transfer removes tokens from circulation. For the burn to count, the total supply shown on the explorer must fall or the tokens must be provably unreachable."
      },
      {
        "q": "Does a Solana SPL burn close the account?",
        "a": "Burning the last tokens can allow the token account to be closed and its rent reclaimed. The burn itself reduces the mint supply."
      },
      {
        "q": "Can a burn be undone?",
        "a": "Not on-chain. A burn function permanently reduces supply; a transfer to a team wallet can be reversed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        "t": "How does a Merkle-tree airdrop let me claim without a list on-chain?",
        "d": "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the…"
      },
      {
        "h": "/qa/crypto-tax-korea-corporate-crypto-tax.html",
        "t": "How are crypto holdings and gains taxed for Korean companies?",
        "d": "For Korean corporations, virtual asset transactions are generally included in corporate taxable income under the Corporate Income Tax Act…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-reflection-fee-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Fees",
    "question": "Are reflection or fee-sharing tokens sustainable?",
    "shortQ": "Reflection tokens charge a fee on each transaction and redistribute part of it to holders, while fee-sharing tokens route revenue to stakers or a treasury. They can be sustainable if the fees come from real trading activity and the reward is funded by revenue. They become a problem when the tax makes trading expensive, the token relies on new buyers, or the fee is paid in the same inflationary token. A high sell tax can also make the token hard to exit.",
    "title": "Reflection and Fee-Sharing Tokens: Are They Sustainable? | AutoCat",
    "desc": "Reflection tokens charge a fee on each transaction and redistribute part of it to holders, while fee-sharing tokens route revenue to stakers or a treasury.",
    "keywords": "crypto tokenomics reflection fee token, tokenomics fees, reflection sharing tokens",
    "lede": "A reflection token pays holders from a tax on every transfer. That is real money only while people trade; when they stop, the yield stops.",
    "short": [
      {
        "b": "Fee on every transfer.",
        "t": "The contract takes a cut of buys, sells or both. A reflection token pays holders from a tax on every transfer."
      },
      {
        "b": "Reward from the fee.",
        "t": "Holders or stakers receive the fee."
      },
      {
        "b": "High fees hurt volume.",
        "t": "Trading becomes expensive and exits harder."
      }
    ],
    "blocks": [
      {
        "h": "How reflection and fee tokens work",
        "p": [
          "A fee-sharing token takes a percent of each transaction. A portion may go to holders (reflection), a treasury or liquidity, and another portion may be burned. On a busy token, the fee can pay real income. On a quiet token, the fee just makes every trade more expensive and the reward is small."
        ],
        "table": {
          "head": [
            "Fee design",
            "Effect"
          ],
          "rows": [
            [
              "1-3% total fee",
              "Workable for a trading token"
            ],
            [
              "5%+ high fee",
              "Hurt volume"
            ],
            [
              "Fee changed by owner",
              "Uncertain exit cost"
            ],
            [
              "Reflection paid in same token",
              "Dilution; weak real yield"
            ],
            [
              "Fee to treasury from revenue",
              "Sustainable if disclosed"
            ],
            [
              "Changing sell tax",
              "Red flag"
            ]
          ]
        }
      },
      {
        "h": "When the model works",
        "p": [
          "The model works when the fee is low (often one to five percent), the revenue funds something useful, and the token has a reason to be traded. If the fee is a large sell tax, traders cannot exit without losing a large share and buyers avoid the token."
        ]
      },
      {
        "h": "When it becomes a trap",
        "p": [
          "Red flags include a high sell tax that changes, a fee taken in the token and redistributed as more tokens, a team that can change the fee at any time and a 'reflection' wallet that pays only select holders. Read the contract's fee settings and check the actual sell tax on a small test."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are reflection or fee-sharing tokens sustainable?",
        "a": "Reflection tokens charge a fee on each transaction and redistribute part of it to holders, while fee-sharing tokens route revenue to stakers or a treasury. They can be sustainable if the fees come from real trading activity and the reward is funded by revenue. They become a problem when the tax makes trading expensive, the token relies on new buyers, or the fee is paid in the same inflationary token. A high sell tax can also make the token hard to exit."
      },
      {
        "q": "Is a reflection token a security?",
        "a": "If the fee is promoted as an investment return, securities regulators may view it that way. It is safer to describe the fee as a network or protocol charge."
      },
      {
        "q": "Can the owner raise the sell tax after I buy?",
        "a": "Some contracts allow it. A renounced owner or an immutable fee setting reduces that risk."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-creator-fee-not-showing.html",
        "t": "Why is my pump.fun creator fee not showing, or why can't I claim it?",
        "d": "pump.fun creator fees accrue to the wallet recorded as the coin's creator, not to whoever holds the token now; if you launched from a…"
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "How does a Token-2022 transfer fee take a cut out of every swap?",
        "d": "The Token-2022 transfer fee, priced"
      },
      {
        "h": "/qa/solana-priority-fee-cu-limit-explained.html",
        "t": "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
        "d": "How a Solana priority fee is calculated"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-rebase-token-mechanics",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Supply",
    "question": "How does a rebasing token work?",
    "shortQ": "A rebasing token changes the number of tokens in each holder's wallet to keep the token price near a target, usually one dollar. If the price is above the target the supply rebases upward and balances increase; if it is below, balances shrink. The holder's percentage of the network stays the same, but the number of tokens and the price change. Rebasing is not the same as staking yield and can create tax and integration issues.",
    "title": "Rebasing Tokens: How Supply Adjusts | AutoCat",
    "desc": "A rebasing token changes the number of tokens in each holder's wallet to keep the token price near a target, usually one dollar.",
    "keywords": "crypto tokenomics rebase token mechanics, tokenomics supply, rebasing token work",
    "lede": "A rebase changes your token count, not your share. The price is pushed toward a target by minting or burning in every wallet at once.",
    "short": [
      {
        "b": "Supply adjusts to the price.",
        "t": "Above target: mint; below: burn. A rebase changes your token count, not your share."
      },
      {
        "b": "Your share stays the same.",
        "t": "The token count changes, not your percentage."
      },
      {
        "b": "Integrations can break.",
        "t": "Exchanges and DeFi must support rebases."
      }
    ],
    "blocks": [
      {
        "h": "How a rebase works",
        "p": [
          "A rebasing token protocol sets a target price and measures the market price. When the price is above the target, the protocol increases the supply proportionally across all wallets so each holder receives more tokens. When it is below, the supply and balances shrink. The idea is that the price moves toward the target while each holder keeps the same ownership percentage."
        ],
        "table": {
          "head": [
            "Price vs target",
            "Rebase"
          ],
          "rows": [
            [
              "Above target",
              "Positive rebase: balances increase"
            ],
            [
              "Below target",
              "Negative rebase: balances decrease"
            ],
            [
              "At target",
              "No rebase"
            ],
            [
              "Wrapped version",
              "Does not rebase; price tracks the underlying"
            ],
            [
              "Staking reward",
              "Separate from the rebase, paid on top"
            ]
          ]
        }
      },
      {
        "h": "Why rebasing is hard on exchanges",
        "p": [
          "Exchanges must support the rebase or their customers' balances will be wrong. Some exchanges list rebasing tokens as a wrapped version that does not rebase, and DeFi protocols have to account for the changing balance. A rebase also creates a taxable event in some countries because the token count changes."
        ]
      },
      {
        "h": "Risks for holders",
        "p": [
          "A rebase does not guarantee the price. In a falling market, negative rebases reduce balances while the price keeps falling. Read whether the rebase applies to your wallet, whether you hold a wrapped version, and how the protocol keeps the target. Do not treat the positive rebase as income; the share is the same."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a rebasing token work?",
        "a": "A rebasing token changes the number of tokens in each holder's wallet to keep the token price near a target, usually one dollar. If the price is above the target the supply rebases upward and balances increase; if it is below, balances shrink. The holder's percentage of the network stays the same, but the number of tokens and the price change. Rebasing is not the same as staking yield and can create tax and integration issues."
      },
      {
        "q": "Is a rebase the same as a stock split?",
        "a": "Economically it is similar: the share stays the same and the price per unit adjusts. The difference is that a rebase happens automatically and often, and it can go down as well as up."
      },
      {
        "q": "Do I pay tax on a positive rebase?",
        "a": "It depends on your country. Some treat the increase in token count as income; others treat it as part of the same holding. Ask an accountant."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "What is the difference between stETH and wstETH, and why does one balance grow?",
        "d": "stETH is a rebasing token: its balance in your wallet increases daily when Lido reports rewards through shares, while wstETH is the…"
      },
      {
        "h": "/qa/crypto-portfolio-rebase-token-tax.html",
        "t": "How are rebasing tokens like stETH taxed?",
        "d": "Rebasing tokens like stETH change your token balance automatically to reflect staking rewards or adjustments. In the US, the daily or…"
      },
      {
        "h": "/qa/git-rebase-rewrites-commit-hashes.html",
        "t": "Why does git rebase change every commit hash?",
        "d": "Why rebase rewrites hashes and merge does not"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-lockdrop-mechanics",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Distribution",
    "question": "What is a lockdrop and how does it work?",
    "shortQ": "A lockdrop asks participants to lock ETH or another asset for a set period in return for a share of a new token. Unlike an airdrop, participants commit capital; unlike a sale, they usually get the token by locking rather than paying. The project gets liquidity or a committed community, while lockers take the price risk of the locked asset and the new token. The terms, lock period and allocation should be clear before the lock.",
    "title": "Lockdrop Mechanics: Lock to Earn a Token | AutoCat",
    "desc": "A lockdrop asks participants to lock ETH or another asset for a set period in return for a share of a new token.",
    "keywords": "crypto tokenomics lockdrop mechanics, tokenomics distribution, lockdrop work",
    "lede": "A lockdrop trades your capital lock for a share of a new token. It is a distribution method built on commitment rather than payment.",
    "short": [
      {
        "b": "Lock capital for tokens.",
        "t": "Participants lock an asset to receive the new token. A lockdrop trades your capital lock for a share of a new token."
      },
      {
        "b": "Terms matter.",
        "t": "Lock period, allocation and unlock rules."
      },
      {
        "b": "Risk is real.",
        "t": "The locked asset has price and smart-contract risk."
      }
    ],
    "blocks": [
      {
        "h": "How a lockdrop works",
        "p": [
          "In a lockdrop, participants send ETH or another asset to a contract and lock it for a period such as one, three or six months. At the end, or at the token launch, the locked assets are returned and the participant receives a share of the new token based on the amount and the duration locked. Some lockdrops also distribute tokens to wallet activity before a snapshot."
        ],
        "table": {
          "head": [
            "Lock period",
            "Typical allocation",
            "Return"
          ],
          "rows": [
            [
              "1 month",
              "Smaller share",
              "Asset returned after the lock"
            ],
            [
              "3 months",
              "Medium share",
              "Asset returned after the lock"
            ],
            [
              "6 months",
              "Larger share",
              "Asset returned after the lock"
            ],
            [
              "Wallet activity",
              "Bonus share for history",
              "No lock required"
            ],
            [
              "Early exit",
              "Penalty or no allocation",
              "Partial or no return"
            ]
          ]
        }
      },
      {
        "h": "Why projects use it",
        "p": [
          "Projects use lockdrops to reward long-term capital, spread the token to committed users and avoid a public sale that might face securities rules. The locked assets can show demand and give the project liquidity or a staking base."
        ]
      },
      {
        "h": "How to evaluate one",
        "p": [
          "Read the contract and the terms: the lock duration, the early-exit penalty, the token allocation, the vesting of the new token and the risk that the locked asset falls in price. Check the contract for an admin function that can move the locked funds. A lockdrop with an unverified contract or a short lock and huge allocation is a red flag."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a lockdrop and how does it work?",
        "a": "A lockdrop asks participants to lock ETH or another asset for a set period in return for a share of a new token. Unlike an airdrop, participants commit capital; unlike a sale, they usually get the token by locking rather than paying. The project gets liquidity or a committed community, while lockers take the price risk of the locked asset and the new token. The terms, lock period and allocation should be clear before the lock."
      },
      {
        "q": "Do I get my locked ETH back?",
        "a": "Yes. A lockdrop returns the locked asset at the end of the lock period. You take the price risk of that asset during the lock, plus the risk of the smart contract."
      },
      {
        "q": "Is a lockdrop a free airdrop?",
        "a": "No. You must lock capital, often for months. An airdrop usually requires only wallet activity or a snapshot."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-marginfi-liquidation-mechanics.html",
        "t": "How does MarginFi liquidation work, and what triggers it?",
        "d": "MarginFi groups a user's deposits and borrows in a marginfi account and computes health from the weighted value of assets against…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      },
      {
        "h": "/qa/why-json-parse-breaks-18-digit-ids.html",
        "t": "Why does JSON.parse() corrupt 18-digit IDs?",
        "d": "Why JSON.parse() corrupts 18-digit IDs"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-bonding-curve-treasury",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Treasury",
    "question": "How can a bonding curve fund a project treasury?",
    "shortQ": "A bonding curve is a smart contract that sells a token at a price that rises as supply is bought. Early buyers pay less and later buyers pay more, and the contract holds the money raised in its reserve. A project can use a bonding curve to bootstrap a token sale and a treasury without an order book or a market maker. The curve must be carefully designed so the price is not too steep and the reserve is safe.",
    "title": "Bonding Curve Treasury Funding Explained | AutoCat",
    "desc": "A bonding curve is a smart contract that sells a token at a price that rises as supply is bought.",
    "keywords": "crypto tokenomics bonding curve treasury, tokenomics treasury, bonding curve fund",
    "lede": "A bonding curve is a vending machine with a formula. Every token bought mints a new one at a price set by supply, and the money goes into the contract.",
    "short": [
      {
        "b": "Price rises with supply.",
        "t": "Each token costs more than the last. A bonding curve is a vending machine with a formula."
      },
      {
        "b": "The contract holds the reserve.",
        "t": "It buys back and redeems at the curve price."
      },
      {
        "b": "The curve shape decides the risk.",
        "t": "Steep curves spike; flat curves raise little."
      }
    ],
    "blocks": [
      {
        "h": "What a bonding curve does",
        "p": [
          "A bonding curve defines a price function, for example price equals k times supply or a square-root curve. A buyer sends funds to the contract and receives new tokens at the current price. The funds sit in the contract as a reserve. A seller can return tokens to the contract for the reserve value, which makes the market."
        ],
        "table": {
          "head": [
            "Curve shape",
            "Price behaviour"
          ],
          "rows": [
            [
              "Linear",
              "Price rises steadily with supply"
            ],
            [
              "Exponential",
              "Price rises very fast later"
            ],
            [
              "Square root",
              "Price rises but flattens"
            ],
            [
              "Sigmoid",
              "Slow start, steep middle, flat end"
            ],
            [
              "Constant",
              "Fixed price until sold out"
            ]
          ]
        }
      },
      {
        "h": "How the treasury is funded",
        "p": [
          "For the project, a bonding curve can raise money for a treasury without a listing or a market maker. The reserve is the collateral behind the token, and the project may take a portion of the sale proceeds. Some early launchpads, such as the classic bonding-curve launch model, used the mechanism to price a new token continuously."
        ]
      },
      {
        "h": "Design risks",
        "p": [
          "The design risks are steep price spikes that exhaust demand, a curve that raises too little, bots that snipe the first cheap tokens and a treasury that spends the reserve. If the contract allows the team to withdraw the reserve, the token loses its backing. Read the curve parameters and the reserve withdrawal rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can a bonding curve fund a project treasury?",
        "a": "A bonding curve is a smart contract that sells a token at a price that rises as supply is bought. Early buyers pay less and later buyers pay more, and the contract holds the money raised in its reserve. A project can use a bonding curve to bootstrap a token sale and a treasury without an order book or a market maker. The curve must be carefully designed so the price is not too steep and the reserve is safe."
      },
      {
        "q": "Is a bonding curve the same as an AMM pool?",
        "a": "No. A bonding curve is a single-sided sale and redemption contract; an AMM pool holds two assets. Some launchpads use a curve and then migrate the liquidity to an AMM after the curve completes."
      },
      {
        "q": "Can the project take the reserve?",
        "a": "If the contract allows a withdrawal, yes, but taking it removes the backing and may make the token worthless. Immutable curves and locked reserves prevent that."
      }
    ],
    "links": [
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "Why is a pump.fun token stuck on the bonding curve or its migration paused?",
        "d": "Migration is automatic; it can pause when the launchpad or its DEX is handling a backlog"
      },
      {
        "h": "/qa/solana-pumpfun-bonding-curve-price-formula.html",
        "t": "How does a pump.fun bonding curve calculate a token's price from its virtual reserves?",
        "d": "A pump.fun bonding curve prices a token with the constant-product rule: price = virtual SOL reserves ÷ virtual token reserves, starting…"
      },
      {
        "h": "/qa/solana-letsbonk-launchpad-bonding-curve.html",
        "t": "What is LetsBonk.fun (BONK.fun), and how does its launchpad bonding curve work?",
        "d": "LetsBonk.fun (also written BONK.fun) is a Solana launchpad built on Raydium's LaunchLab program: a standard SOL curve sells 793.1 million…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-lbp-liquidity-bootstrapping",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Distribution",
    "question": "What is a Liquidity Bootstrapping Pool (LBP) and how does it work?",
    "shortQ": "A Liquidity Bootstrapping Pool is a weighted pool that starts with a high weight on the project token and a low weight on the collateral, then shifts the weights over a set period. The price starts high and falls as the weights change, so buyers wait for the price they want. The pool raises funds for the project and discovers a price without a fixed sale price. Balancer popularised the design.",
    "title": "Liquidity Bootstrapping Pool (LBP) Explained | AutoCat",
    "desc": "A Liquidity Bootstrapping Pool is a weighted pool that starts with a high weight on the project token and a low weight on the collateral, then shifts the weights over a set period.",
    "keywords": "crypto tokenomics lbp liquidity bootstrapping, tokenomics distribution, liquidity bootstrapping pool",
    "lede": "An LBP starts the token price high and lets the weights slide, so the market finds the price over a day or two instead of a fixed sale.",
    "short": [
      {
        "b": "Weights change over time.",
        "t": "Token weight falls and collateral weight rises. An LBP starts the token price high and lets the weights slide, so the market finds the price over a day or two instead of a fixed sale."
      },
      {
        "b": "Price starts high and moves.",
        "t": "Buyers wait for the level they accept."
      },
      {
        "b": "No fixed sale price.",
        "t": "The pool discovers market demand."
      }
    ],
    "blocks": [
      {
        "h": "How an LBP works",
        "p": [
          "An LBP is a Balancer-style weighted pool with two assets: the project token and a paired asset such as USDC. At the start the token weight is high, for example 90 percent token and 10 percent collateral, and over a few days the weights shift to the opposite. The price is set by the weights and the pool balances."
        ],
        "table": {
          "head": [
            "LBP phase",
            "Weight",
            "Price effect"
          ],
          "rows": [
            [
              "Start",
              "High token weight",
              "High starting price"
            ],
            [
              "Middle",
              "Weights shift",
              "Price declines if no demand"
            ],
            [
              "Late",
              "High collateral weight",
              "Lower price, more tokens sold"
            ],
            [
              "End",
              "Weights settled",
              "Market pool left or liquidity migrated"
            ]
          ]
        }
      },
      {
        "h": "Why the price falls",
        "p": [
          "Because the token weight falls and more supply is available over time, the price normally declines if no one buys. Buyers wait and place bids at lower prices. If demand is strong, the price can hold or rise. The project raises the collateral deposited into the pool, and the community sees a market price."
        ]
      },
      {
        "h": "How projects and buyers use it",
        "p": [
          "A project should set the start price high enough, not so high that nobody buys, and the duration long enough for price discovery. A short LBP can be manipulated. The project also decides whether to seed the pool with a small amount of collateral and whether to allow liquidity to be added later. Read the pool parameters and the token vesting."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Liquidity Bootstrapping Pool (LBP) and how does it work?",
        "a": "A Liquidity Bootstrapping Pool is a weighted pool that starts with a high weight on the project token and a low weight on the collateral, then shifts the weights over a set period. The price starts high and falls as the weights change, so buyers wait for the price they want. The pool raises funds for the project and discovers a price without a fixed sale price. Balancer popularised the design."
      },
      {
        "q": "Can I lose money in an LBP?",
        "a": "Yes if you buy early and the price falls as the weights shift. Waiting and watching the price is common advice."
      },
      {
        "q": "How is an LBP different from an IDO?",
        "a": "An IDO often has a fixed price and a whitelist or lottery. An LBP is a live pool where the price changes continuously based on weights and trades."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pool-supply-percentage-liquidity-locked.html",
        "t": "Why does the share of a token's supply sitting in the liquidity pool matter?",
        "d": "The share of supply held in the pool sets the pool's depth against the token's total size: a large share means more tokens available to…"
      },
      {
        "h": "/qa/solana-fake-burned-liquidity-second-pool.html",
        "t": "How do projects fake burned liquidity by burning a second, tiny pool?",
        "d": "A project can create a second pool for the same token, put a few dollars of liquidity in it and burn that pool's LP tokens, then point at…"
      },
      {
        "h": "/qa/solana-top-holder-is-liquidity-pool.html",
        "t": "Why is the largest holder of a Solana token often the liquidity pool?",
        "d": "A holder list counts token accounts, and an AMM pool's vault is a token account that holds the pool's whole token reserve — its share is…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-ico-ido-ieo-difference",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Distribution",
    "question": "What is the difference between an ICO, IDO, IEO and IGO?",
    "shortQ": "An ICO is a public token sale run directly by the project, usually on its own website. An IDO is a sale on a decentralised exchange or launchpad with immediate liquidity. An IEO is a sale run by a centralised exchange, which vets the project and hosts the token sale. An IGO is a token sale through a gaming or initial game offering platform. Each differs in who hosts the sale, how the price is set and the regulatory risk.",
    "title": "ICO vs IDO vs IEO vs IGO Explained | AutoCat",
    "desc": "An ICO is a public token sale run directly by the project, usually on its own website. An IDO is a sale on a decentralised exchange or launchpad with immediate liquidity.",
    "keywords": "crypto tokenomics ico ido ieo difference, tokenomics distribution, difference",
    "lede": "The acronyms describe who runs the sale and where it happens. The underlying risks are still the token, the team and the paperwork.",
    "short": [
      {
        "b": "ICO: project-run.",
        "t": "Sale on the project's own site. The acronyms describe who runs the sale and where it happens."
      },
      {
        "b": "IDO: DEX launchpad.",
        "t": "Sale on-chain, often with instant trading."
      },
      {
        "b": "IEO: exchange-run.",
        "t": "A centralised exchange hosts and vets the sale."
      }
    ],
    "blocks": [
      {
        "h": "The four models",
        "p": [
          "An ICO (initial coin offering) is a token sale organised by the project directly, with payment sent to the project's address. An IDO (initial DEX offering) uses a decentralised exchange launchpad; the token is sold and liquidity is provided on-chain. An IEO (initial exchange offering) is hosted by a centralised exchange, which conducts due diligence and runs the sale for its users. An IGO (initial game offering) is a sale through a gaming or metaverse platform."
        ],
        "table": {
          "head": [
            "Model",
            "Who runs it",
            "Settlement"
          ],
          "rows": [
            [
              "ICO",
              "Project",
              "Wallet or website"
            ],
            [
              "IDO",
              "DEX launchpad",
              "On-chain pool, often instant"
            ],
            [
              "IEO",
              "Centralised exchange",
              "Exchange account"
            ],
            [
              "IGO",
              "Game platform",
              "Game or launchpad"
            ],
            [
              "Presale",
              "Project or launchpad",
              "Wallet or escrow"
            ]
          ]
        }
      },
      {
        "h": "Regulatory and practical differences",
        "p": [
          "The regulatory treatment varies. ICOs can be treated as securities offerings if the token is an investment. IDOs have fewer intermediaries but smart-contract and liquidity risks. IEOs have exchange oversight and KYC but the exchange's involvement is not a guarantee. IGOs mix the token sale with the game's economy."
        ]
      },
      {
        "h": "How to evaluate a sale",
        "p": [
          "Evaluate any sale on the token's utility, the team, the vesting, the price compared with private rounds and the liquidity after launch. An exchange listing or a launchpad brand does not remove the risk. Check the token contract and the lockup."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between an ICO, IDO, IEO and IGO?",
        "a": "An ICO is a public token sale run directly by the project, usually on its own website. An IDO is a sale on a decentralised exchange or launchpad with immediate liquidity. An IEO is a sale run by a centralised exchange, which vets the project and hosts the token sale. An IGO is a token sale through a gaming or initial game offering platform. Each differs in who hosts the sale, how the price is set and the regulatory risk."
      },
      {
        "q": "Are IEOs safer than ICOs?",
        "a": "An exchange does some vetting and holds the funds, but an IEO token can still fail or fall sharply. The exchange is not insuring your investment."
      },
      {
        "q": "Which model is most regulated?",
        "a": "IEOs involve KYC and exchange supervision, but the securities status of the token depends on its rights, not on the sale model."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-vs-token-account-address-difference.html",
        "t": "What is the difference between a token's mint address and my token account address?",
        "d": "The mint address identifies the token itself — supply, decimals, authorities — while a token account is the address that actually holds…"
      },
      {
        "h": "/qa/crypto-sec-private-key-seed-keystore-difference.html",
        "t": "What is the difference between a private key, a seed phrase and a keystore JSON file?",
        "d": "A private key is a single secret number that controls one address; a seed phrase is the 12 or 24 English words that encode the random seed…"
      },
      {
        "h": "/qa/solana-deployer-dev-wallet-team-wallet-difference.html",
        "t": "What is the difference between the deployer, the dev wallet and a team wallet on Solana?",
        "d": "On Solana the deployer is the wallet that signed the token's creation transaction, the dev wallet is the creator wallet that holds the…"
      }
    ]
  },
  {
    "slug": "crypto-tokenomics-fair-launch-mechanics",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Tokenomics · Distribution",
    "question": "What is a fair launch in crypto?",
    "shortQ": "A fair launch is a token distribution in which no team or investor allocation is sold before the public and everyone has the same access from the start. There is often no private sale, no pre-mine and no founder allocation, or the team tokens are locked for a long time. The aim is to avoid the advantage of insiders. In practice, bots, whitelists and tiny first blocks can still give some buyers an edge.",
    "title": "Fair Launch Token Distribution: How It Works | AutoCat",
    "desc": "A fair launch is a token distribution in which no team or investor allocation is sold before the public and everyone has the same access from the start.",
    "keywords": "crypto tokenomics fair launch mechanics, tokenomics distribution, fair launch crypto",
    "lede": "A fair launch means the public gets the first chance, with no cheap insider round. Whether it is truly fair depends on how the early access is distributed.",
    "short": [
      {
        "b": "No cheap insider round.",
        "t": "The public buys at the same price. A fair launch means the public gets the first chance, with no cheap insider round."
      },
      {
        "b": "No pre-mine or locked team.",
        "t": "Or a long team vest disclosed in advance."
      },
      {
        "b": "Early access matters.",
        "t": "Bots and whitelists can still skew it."
      }
    ],
    "blocks": [
      {
        "h": "What fair launch means",
        "p": [
          "A fair launch usually means the token is released to the public with no private sale at a lower price, no large pre-mine and no team allocation that can sell at launch. Everyone who wants the token buys in the same public event or from the same liquidity pool on day one."
        ],
        "table": {
          "head": [
            "Launch type",
            "Insider advantage",
            "Risk"
          ],
          "rows": [
            [
              "Fair launch, no pre-mine",
              "Low",
              "Bots and first-block buyers"
            ],
            [
              "Fair launch with team vest",
              "Low if locked",
              "Team lock must be verifiable"
            ],
            [
              "IDO with whitelist",
              "Medium",
              "Whitelist allocation can be skewed"
            ],
            [
              "Private sale then public",
              "High",
              "Private investors sell into public"
            ],
            [
              "Pre-mine",
              "High",
              "Founder controls supply"
            ]
          ]
        }
      },
      {
        "h": "How early access can be skewed",
        "p": [
          "Even a fair launch can be uneven. Bots can buy in the first block if the pool opens publicly, whitelists can favour friends and a small initial float can let a few wallets control the price. A fair launch needs a distribution method that resists first-block sniping, such as a launch auction, a delayed start or a fair-launch pool."
        ]
      },
      {
        "h": "How to check a launch",
        "p": [
          "Check the token contract and the wallet distribution. Look at the deployer's holdings, the top wallets and the first transactions. A launch that claims to be fair but has a hidden dev wallet or a cheap seed round is not fair. The community should see the wallet list and the vesting."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a fair launch in crypto?",
        "a": "A fair launch is a token distribution in which no team or investor allocation is sold before the public and everyone has the same access from the start. There is often no private sale, no pre-mine and no founder allocation, or the team tokens are locked for a long time. The aim is to avoid the advantage of insiders. In practice, bots, whitelists and tiny first blocks can still give some buyers an edge."
      },
      {
        "q": "Are fair launches always better?",
        "a": "Not necessarily. A team still needs funding to build. The question is whether the allocation and the lockup are fair and disclosed."
      },
      {
        "q": "How can a fair launch stop bots?",
        "a": "Some launches use a launch auction, a time-weighted pool or a per-wallet cap. No method stops all bots, but a clear distribution and caps reduce the advantage."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "How do I check how much of a new Solana token the deployer bought in the launch transaction?",
        "d": "Open the coin's creation transaction and read the token balance change of the deployer's wallet: the launch buy, if any, shows as tokens…"
      },
      {
        "h": "/qa/solana-jito-bundle-launch-buy-spot.html",
        "t": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
        "d": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a…"
      },
      {
        "h": "/qa/solana-bundle-supply-remaining-after-launch.html",
        "t": "How do I calculate how much supply a launch bundle still holds after the first hour?",
        "d": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up…"
      }
    ]
  },
  {
    "slug": "crypto-listing-cex-application-process",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How does a crypto exchange listing application work?",
    "shortQ": "A centralised exchange listing starts with a written application: the project, tokenomics, contract and audit, legal opinion, team, roadmap and market data. The exchange reviews the application, does due diligence on the team and the token, and may ask for a listing fee, a market-making commitment or a lockup. A large exchange can take months and reject most applicants, while smaller exchanges are faster. Never pay a listing agent who is not an official employee.",
    "title": "CEX Token Listing Application Process Explained | AutoCat",
    "desc": "A centralised exchange listing starts with a written application: the project, tokenomics, contract and audit, legal opinion, team, roadmap and market data.",
    "keywords": "crypto listing cex application process, listing exchange, crypto exchange listing",
    "lede": "A listing is a due diligence process, not a purchase. The exchange wants to know what the token is, who runs it and whether the market is real.",
    "short": [
      {
        "b": "Written application first.",
        "t": "Project, token, audit, team and legal documents. A listing is a due diligence process, not a purchase."
      },
      {
        "b": "Exchange due diligence.",
        "t": "Reviews the token, the team and the market."
      },
      {
        "b": "Terms and fees.",
        "t": "Some exchanges charge fees or require market making."
      }
    ],
    "blocks": [
      {
        "h": "The application package",
        "p": [
          "The application starts on the exchange's official listing page or with its listing team. Most require a questionnaire and a data room with the token contract, a smart-contract audit, the tokenomics and vesting table, the team's identity and background, legal advice on the token's status, the exchanges where it trades and the liquidity."
        ],
        "table": {
          "head": [
            "Listing step",
            "What the exchange asks"
          ],
          "rows": [
            [
              "Application",
              "Project, token, team and documentation"
            ],
            [
              "Due diligence",
              "Legal status, owners, background and audits"
            ],
            [
              "Market review",
              "Liquidity, holders and on-chain activity"
            ],
            [
              "Terms",
              "Listing fee, market-making or lockup"
            ],
            [
              "Integration",
              "Vaults, deposit confirmation and monitoring"
            ],
            [
              "Announcement",
              "Listing date and trading pairs"
            ]
          ]
        }
      },
      {
        "h": "The review process",
        "p": [
          "The exchange's listing committee checks whether the token fits its users and jurisdiction, whether the team is credible and whether there is a real market. It may ask for a video call, a legal opinion and on-chain proof of the supply. After approval the exchange coordinates wallets, deposits and an announcement date."
        ]
      },
      {
        "h": "Fees, agents and red flags",
        "p": [
          "Fees vary. Some large exchanges charge no listing fee but require market making or a listing deposit; others charge a substantial fee. A 'listing agent' or a Telegram account that offers a guaranteed listing for a payment is almost certainly a scam. Use only the official listing page and email domain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a crypto exchange listing application work?",
        "a": "A centralised exchange listing starts with a written application: the project, tokenomics, contract and audit, legal opinion, team, roadmap and market data. The exchange reviews the application, does due diligence on the team and the token, and may ask for a listing fee, a market-making commitment or a lockup. A large exchange can take months and reject most applicants, while smaller exchanges are faster. Never pay a listing agent who is not an official employee."
      },
      {
        "q": "How long does a CEX listing take?",
        "a": "A large exchange can take several months from application to listing. A smaller exchange may list within weeks. The timeline depends on the review and the completeness of the file."
      },
      {
        "q": "Do I need a lawyer for a listing?",
        "a": "Many exchanges ask for a legal opinion or a token classification memo. Even when they do not, a lawyer helps with securities and AML questions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
        "t": "Is a fresh wallet funded from an exchange withdrawal flagged as sybil?",
        "d": "Not by itself — millions of real users create a new wallet and withdraw from an exchange. It becomes a sybil signal when many fresh…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-listing-token-listing-fees",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "Do crypto exchanges charge listing fees?",
    "shortQ": "Some exchanges charge a listing fee, often quoted privately and sometimes running into millions of dollars for the largest venues; others say they do not charge a fee but may ask for a market-making commitment, a deposit or a listing fund. The terms depend on the exchange's business model and jurisdiction. A project should budget for the fee, legal work and liquidity. A fee never guarantees volume or a price.",
    "title": "Crypto Exchange Listing Fees: What to Expect | AutoCat",
    "desc": "Some exchanges charge a listing fee, often quoted privately and sometimes running into millions of dollars for the largest venues; others say they do not charge a fee but may ask for a market-making…",
    "keywords": "crypto listing token listing fees, listing exchange, crypto exchanges charge",
    "lede": "A listing fee buys the listing, not the market. Some exchanges charge in cash or tokens; others earn from market-making or trading volume.",
    "short": [
      {
        "b": "Fees vary widely.",
        "t": "From zero to millions depending on the venue. A listing fee buys the listing, not the market."
      },
      {
        "b": "There may be extra terms.",
        "t": "Market making, deposits or lockups."
      },
      {
        "b": "Fees do not buy volume.",
        "t": "Listing does not guarantee demand."
      }
    ],
    "blocks": [
      {
        "h": "What exchanges charge",
        "p": [
          "There is no single public price list. Large exchanges may say they do not charge a listing fee but require a market-making or liquidity commitment. Smaller or mid-tier exchanges may charge a fixed fee in USD, USDT, BTC or the project's token. The scope can include market making, marketing, a launchpool or a trading competition."
        ],
        "table": {
          "head": [
            "Exchange tier",
            "Typical cost structure"
          ],
          "rows": [
            [
              "Top tier",
              "No public fee; market-making or liquidity commitments"
            ],
            [
              "Mid tier",
              "Fixed fee or token lockup"
            ],
            [
              "Small exchange",
              "Lower fee or free listing"
            ],
            [
              "Launchpad",
              "Allocation or fee to the platform"
            ],
            [
              "Agent offer",
              "High risk; verify through the exchange"
            ]
          ]
        }
      },
      {
        "h": "How the fee is paid",
        "p": [
          "A fee can be paid in cash, stablecoins or the token with a lockup. A large token-denominated fee can be a selling pressure later if it unlocks. Get the terms in writing: the amount, the currency, the payment schedule, what it covers and what happens if the listing is delayed or removed."
        ]
      },
      {
        "h": "Checking a listing offer",
        "p": [
          "Do not pay a third-party 'listing agent' without verifying the person at the exchange through an official channel. A real exchange will send an invoice or contract on its official domain. A promise of listing on a top exchange for a small Telegram fee is a scam."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do crypto exchanges charge listing fees?",
        "a": "Some exchanges charge a listing fee, often quoted privately and sometimes running into millions of dollars for the largest venues; others say they do not charge a fee but may ask for a market-making commitment, a deposit or a listing fund. The terms depend on the exchange's business model and jurisdiction. A project should budget for the fee, legal work and liquidity. A fee never guarantees volume or a price."
      },
      {
        "q": "Should I pay a listing fee in the project's token?",
        "a": "It reduces cash spending but adds a future seller and may dilute holders. Disclose the lockup and the price basis."
      },
      {
        "q": "Do free listings exist?",
        "a": "Some exchanges list tokens without a fee after due diligence or when the token has a strong organic market. A free listing still takes time and documents."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-moonpay-card-purchase-fee.html",
        "t": "What fees does MoonPay charge for a card crypto purchase?",
        "d": "MoonPay's fee is not a single fixed rate: the quote before checkout includes a service fee or spread built into the exchange rate plus a…"
      },
      {
        "h": "/qa/crypto-tax-korea-vat-on-exchange-fees.html",
        "t": "Is VAT charged on Korean exchange trading fees?",
        "d": "Trading fees paid to Korean virtual asset exchanges are fees for services and are generally subject to VAT at 10 percent, while the sale…"
      },
      {
        "h": "/qa/crypto-cex-fee-tier-vip-maker-taker.html",
        "t": "What are maker and taker fees, and how does an exchange's VIP fee tier work?",
        "d": "A maker adds a limit order that rests in the book and pays a lower fee (sometimes a rebate); a taker fills against existing orders and…"
      }
    ]
  },
  {
    "slug": "crypto-listing-market-maker-agreement-terms",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Market Maker",
    "question": "What terms are normal in a crypto market-maker agreement?",
    "shortQ": "A crypto market-maker agreement usually defines the covered trading pairs and venues, the liquidity they must quote (spread and depth), the order types allowed, the tenure, the fee or revenue split, the loan of tokens for market making and the return terms. It should prohibit wash trading and manipulative orders, and it should state how the maker gets its tokens, when they unlock and how the loan is collateralised.",
    "title": "Crypto Market-Maker Agreement: Key Terms | AutoCat",
    "desc": "A crypto market-maker agreement usually defines the covered trading pairs and venues, the liquidity they must quote (spread and depth), the order types allowed, the tenure, the fee or revenue split…",
    "keywords": "crypto listing market maker agreement terms, listing market maker, terms normal crypto",
    "lede": "A market-maker deal is a loan of tokens plus a service agreement. The spread, the depth and the return of the loan are where the risk sits.",
    "short": [
      {
        "b": "Spread and depth targets.",
        "t": "The maker quotes both sides near the mid price. A market-maker deal is a loan of tokens plus a service agreement."
      },
      {
        "b": "Token loan and return.",
        "t": "The maker borrows tokens to quote with."
      },
      {
        "b": "No wash trading.",
        "t": "Volume created by self-dealing is a red flag."
      }
    ],
    "blocks": [
      {
        "h": "The service terms",
        "p": [
          "The agreement states which pairs and venues the market maker will cover and the minimum liquidity: the maximum spread and the minimum depth on the bid and ask. It sets the daily hours, the allowed order types and the uptime. The maker is paid through a fee or a share of the spread, or a spread markup on the token loan."
        ],
        "table": {
          "head": [
            "Clause",
            "What to check"
          ],
          "rows": [
            [
              "Pairs and venues",
              "Which exchanges and trading pairs"
            ],
            [
              "Spread and depth",
              "Tight spread and minimum order size"
            ],
            [
              "Token loan",
              "Size, vesting, return and call options"
            ],
            [
              "Fees",
              "Retainer, spread share or option"
            ],
            [
              "Compliance",
              "No wash trading or spoofing"
            ],
            [
              "Term and exit",
              "Notice period and return of tokens"
            ]
          ]
        }
      },
      {
        "h": "The token loan",
        "p": [
          "Many deals include a token loan from the project to the market maker, often at a discounted price or on a call option. The agreement should say how many tokens, the vesting, whether the maker can sell them and how the loan is returned. A three-year call option for a huge share of supply is a red flag because the maker can profit by shorting the token."
        ]
      },
      {
        "h": "Compliance and exit",
        "p": [
          "The agreement should prohibit wash trading and other manipulative orders and require that the maker's activity be legitimate liquidity. It should include a term, a termination right and an obligation to return or buy back the tokens on exit. The project should monitor the maker's wallets to see whether the tokens are being sold against the agreement."
        ]
      }
    ],
    "faq": [
      {
        "q": "What terms are normal in a crypto market-maker agreement?",
        "a": "A crypto market-maker agreement usually defines the covered trading pairs and venues, the liquidity they must quote (spread and depth), the order types allowed, the tenure, the fee or revenue split, the loan of tokens for market making and the return terms. It should prohibit wash trading and manipulative orders, and it should state how the maker gets its tokens, when they unlock and how the loan is collateralised."
      },
      {
        "q": "Is a market maker allowed to sell the borrowed tokens?",
        "a": "Only within the agreement. If they can sell the loan without restriction, the lending is a supply overhang, not liquidity support."
      },
      {
        "q": "How do I know the maker is not wash trading?",
        "a": "Look at the fill pattern and the counterparties. Round-trip trades between wallets controlled by the same party are a warning sign and can be market manipulation."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-magic-eden-listing-expired.html",
        "t": "Why did my Magic Eden NFT listing expire or not sell?",
        "d": "A Magic Eden Solana listing is a signed off-chain order with an expiry; once it expires, the NFT moves or the price changes, the order can…"
      },
      {
        "h": "/qa/solana-dexscreener-makers-buyers-sellers.html",
        "t": "What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?",
        "d": "Makers counts the distinct wallets that traded the pair in the window, buyers counts the wallets that bought and sellers the wallets that…"
      },
      {
        "h": "/qa/crypto-soldefi-spl-token-update-name-after-listing.html",
        "t": "Can I change my SPL token name after it is listed on exchanges?",
        "d": "Technically yes if the metadata is still mutable and you hold the update authority: update the name and symbol fields or the metadata URI…"
      }
    ]
  },
  {
    "slug": "crypto-listing-market-maker-spread-obligations",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Market Maker",
    "question": "How do market maker spread and depth obligations work?",
    "shortQ": "A market-maker obligation sets the maximum spread between the bid and the ask and a minimum quantity at the best bid and ask, usually as a percentage of normal daily volume. The maker must display quotes within those limits for a required share of the trading day. The project should be able to check the order book on the venue and have the right to terminate the agreement if the maker fails to meet the obligation.",
    "title": "Market Maker Spread and Depth Obligations Explained | AutoCat",
    "desc": "A market-maker obligation sets the maximum spread between the bid and the ask and a minimum quantity at the best bid and ask, usually as a percentage of normal daily volume.",
    "keywords": "crypto listing market maker spread obligations, listing market maker, market maker spread",
    "lede": "Spread and depth are measurable. The maker has to quote both sides close together and in enough size for a certain share of the day.",
    "short": [
      {
        "b": "Maximum spread.",
        "t": "The gap between bid and ask stays under the limit. Spread and depth are measurable."
      },
      {
        "b": "Minimum depth.",
        "t": "At least a set amount at the best bid and ask."
      },
      {
        "b": "Uptime.",
        "t": "Quotes stay live for a required share of the day."
      }
    ],
    "blocks": [
      {
        "h": "How the obligations are defined",
        "p": [
          "A maker will quote a bid and an ask with a spread no wider than a set number of basis points, and with an order size at least a set amount on each side. The obligation may be measured in the venue's native token or a dollar value, and it may apply only during a market session or a share of the day."
        ],
        "table": {
          "head": [
            "Metric",
            "Typical obligation"
          ],
          "rows": [
            [
              "Max spread",
              "20-100 basis points, depending on the tier"
            ],
            [
              "Min quote size at best bid",
              "Set USD value or % of daily volume"
            ],
            [
              "Min total depth",
              "Sum of levels within a spread band"
            ],
            [
              "Uptime",
              "80-95% of the trading day"
            ],
            [
              "Trading pairs",
              "Main pair plus one or two quote pairs"
            ]
          ]
        }
      },
      {
        "h": "How to measure them",
        "p": [
          "The project should sample the order book at random times and track the spread and the depth at the top levels. Some venues provide a market-making dashboard. A maker may miss the target during volatility or when the price is moving; the agreement should say how those periods count."
        ]
      },
      {
        "h": "What a weak market maker looks like",
        "p": [
          "A weak market maker quotes wide or thin orders when nobody is watching, turns its quotes off during volatility and earns from the token loan without adding real liquidity. Check the volume relative to the project's token value and whether the trades are real user trades or mostly between the maker's own wallets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do market maker spread and depth obligations work?",
        "a": "A market-maker obligation sets the maximum spread between the bid and the ask and a minimum quantity at the best bid and ask, usually as a percentage of normal daily volume. The maker must display quotes within those limits for a required share of the trading day. The project should be able to check the order book on the venue and have the right to terminate the agreement if the maker fails to meet the obligation."
      },
      {
        "q": "What happens if the market maker fails the obligation?",
        "a": "The agreement may allow a reduced fee, a penalty or termination. Track the evidence before a dispute."
      },
      {
        "q": "Is tight spread always good for the token?",
        "a": "It lowers trading costs, but a maker can also overquote to look active. The real test is whether there is genuine trading demand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-confirmations-reorg-depth.html",
        "t": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
        "d": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit…"
      },
      {
        "h": "/qa/solana-liquidity-depth-vs-market-cap.html",
        "t": "How much liquidity depth should a Solana token have relative to its market cap?",
        "d": "A rough threshold is DEX liquidity of at least 5–10% of the circulating market cap for a reasonable exit, with below 2–3% meaning your own…"
      },
      {
        "h": "/qa/crypto-soldefi-metaplex-bubblegum-tree-depth-cost.html",
        "t": "How much SOL does a Bubblegum tree cost at each depth and canopy?",
        "d": "A Bubblegum Merkle tree's rent depends mostly on max depth, which sets capacity at two to the power of depth. Approximate mainnet costs…"
      }
    ]
  },
  {
    "slug": "crypto-listing-exchange-tier-1-vs-tier-2",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "What is the difference between Tier 1 and Tier 2 crypto exchanges?",
    "shortQ": "Tier 1 exchanges are the largest, most liquid venues with the strictest listing review, such as Binance, Coinbase, OKX, Bybit and Upbit. Tier 2 exchanges are smaller with faster listings and lower fees, often a first step for a project. A listing on a larger venue can bring more liquidity and credibility, but the review, legal and compliance demands are heavier. The tier label is informal and not a guarantee of quality or volume.",
    "title": "Tier 1 vs Tier 2 Crypto Exchanges: Listing Value | AutoCat",
    "desc": "Tier 1 exchanges are the largest, most liquid venues with the strictest listing review, such as Binance, Coinbase, OKX, Bybit and Upbit.",
    "keywords": "crypto listing exchange tier 1 vs tier 2, listing exchange, difference tier tier",
    "lede": "The tier is a size and reputation label. A larger exchange brings more users and stricter rules; a smaller exchange brings speed and lower cost.",
    "short": [
      {
        "b": "Tier 1: reach and scrutiny.",
        "t": "Biggest volume and the hardest listing review. The tier is a size and reputation label."
      },
      {
        "b": "Tier 2: speed and cost.",
        "t": "Faster listing, lower fees, smaller user base."
      },
      {
        "b": "Not a guarantee.",
        "t": "A listing does not make the token valuable."
      }
    ],
    "blocks": [
      {
        "h": "The informal tiering",
        "p": [
          "The tiers are not official. Tier 1 usually means the global exchanges with the highest volume and the toughest compliance, and in Korea a major domestic exchange. Tier 2 covers mid-sized exchanges and regional platforms. Tier 3 covers small and newly launched venues."
        ],
        "table": {
          "head": [
            "Tier",
            "Examples",
            "Typical listing difficulty"
          ],
          "rows": [
            [
              "Tier 1",
              "Binance, Coinbase, OKX, Bybit, Upbit",
              "Very high"
            ],
            [
              "Tier 2",
              "Large regional or mid-size global venues",
              "Medium"
            ],
            [
              "Tier 3",
              "Small exchanges and new platforms",
              "Low"
            ],
            [
              "DEX",
              "Uniswap, Raydium, Jupiter, PancakeSwap",
              "Permissionless, liquidity needed"
            ]
          ]
        }
      },
      {
        "h": "What each tier gives a project",
        "p": [
          "A Tier 1 listing can improve discoverability, give access to a large user base and signal credibility. It also costs more in due diligence, legal opinions, market-making and compliance. A Tier 2 listing is easier to get and can provide the first liquid market while the project grows."
        ]
      },
      {
        "h": "How to choose where to list first",
        "p": [
          "Many projects start on a DEX and a Tier 2 exchange, build volume and holders, then apply to Tier 1. The order depends on the project's jurisdiction, budget and token. A listing on a poor-quality exchange can damage reputation if the venue has wash trading or withdrawal problems."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between Tier 1 and Tier 2 crypto exchanges?",
        "a": "Tier 1 exchanges are the largest, most liquid venues with the strictest listing review, such as Binance, Coinbase, OKX, Bybit and Upbit. Tier 2 exchanges are smaller with faster listings and lower fees, often a first step for a project. A listing on a larger venue can bring more liquidity and credibility, but the review, legal and compliance demands are heavier. The tier label is informal and not a guarantee of quality or volume."
      },
      {
        "q": "Should I list on every exchange that offers?",
        "a": "No. A token can have too many venues with thin liquidity in each. Fewer good markets are better than many shallow ones."
      },
      {
        "q": "Does a Tier 1 listing guarantee volume?",
        "a": "No. Trading volume depends on the token and the market. Many Tier 1 listings have low volume after the first week."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-fee-tier-vip-maker-taker.html",
        "t": "What are maker and taker fees, and how does an exchange's VIP fee tier work?",
        "d": "A maker adds a limit order that rests in the book and pays a lower fee (sometimes a rebate); a taker fills against existing orders and…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-10006-10018-rate-limit.html",
        "t": "What is the difference between Bybit rate limit codes 10006 and 10018?",
        "d": "Bybit 10006 is an IP-based rate limit: too many visits from your IP address in the interval. Bybit 10018 is an account or UID-based rate…"
      },
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      }
    ]
  },
  {
    "slug": "crypto-listing-due-diligence-questions-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "What due diligence does an exchange do on a listed token?",
    "shortQ": "An exchange's due diligence usually covers the token's legal status, the team and ownership, the tokenomics and vesting, the smart-contract audit, the on-chain distribution, the liquidity and the market history, and the AML and jurisdiction risks. The team may be asked for a legal opinion, background checks, source-of-funds and a cap table. A listing application should prepare these documents in advance.",
    "title": "Exchange Due Diligence Checklist for a Token | AutoCat",
    "desc": "An exchange's due diligence usually covers the token's legal status, the team and ownership, the tokenomics and vesting, the smart-contract audit, the on-chain distribution, the liquidity and the…",
    "keywords": "crypto listing due diligence questions exchange, listing exchange, diligence exchange listed",
    "lede": "An exchange is deciding whether the token will create compliance, fraud or reputational risk for it. The checklist follows those questions.",
    "short": [
      {
        "b": "Legal status and ownership.",
        "t": "Who is the issuer, where and what rights the token gives. An exchange is deciding whether the token will create compliance, fraud or reputational risk for it."
      },
      {
        "b": "Contract and supply.",
        "t": "Audit, contract owner, mint rights and vesting."
      },
      {
        "b": "Market and holders.",
        "t": "Liquidity, holder distribution and trading history."
      }
    ],
    "blocks": [
      {
        "h": "The due diligence categories",
        "p": [
          "Exchanges ask for the issuer's legal entity, its registration and ownership, the token's legal classification and a legal opinion if the jurisdiction requires one. They check the people behind the project for criminal, sanctions and regulatory history and may ask for proof of address."
        ],
        "table": {
          "head": [
            "Due diligence area",
            "Documents"
          ],
          "rows": [
            [
              "Corporate",
              "Registration, owners, director IDs"
            ],
            [
              "Legal",
              "Token classification memo or opinion"
            ],
            [
              "Smart contract",
              "Audit report and contract address"
            ],
            [
              "Tokenomics",
              "Vesting contract, cap table and allocation"
            ],
            [
              "Market",
              "Listings, liquidity and volume history"
            ],
            [
              "AML",
              "Source of funds, sanctions screening"
            ]
          ]
        }
      },
      {
        "h": "Documents to prepare",
        "p": [
          "On the token side they review the smart contract and its audit, the mint and freeze authorities, the vesting contracts and the top holder distribution. They check whether the token is a security, whether it is listed elsewhere and whether the market is organic. A token with one wallet holding most of the supply or a recent large price spike gets closer scrutiny."
        ]
      },
      {
        "h": "Common reasons for rejection",
        "p": [
          "The application is often rejected because the legal status is unclear, the team is anonymous with no track record, the supply is not verified, the token is not listed anywhere or the project's volume is mostly wash trading. A clear package with a legal memo, an audit and on-chain proof answers most of these questions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What due diligence does an exchange do on a listed token?",
        "a": "An exchange's due diligence usually covers the token's legal status, the team and ownership, the tokenomics and vesting, the smart-contract audit, the on-chain distribution, the liquidity and the market history, and the AML and jurisdiction risks. The team may be asked for a legal opinion, background checks, source-of-funds and a cap table. A listing application should prepare these documents in advance."
      },
      {
        "q": "Does an exchange verify the token's circulating supply?",
        "a": "Many ask for vesting proof and can check on-chain. Some may rely on the project's own figures, which is why the exchange listing and data site may differ."
      },
      {
        "q": "What if the project has an anonymous team?",
        "a": "Some exchanges list anonymous projects, but most large ones require KYC for the entity and the main beneficial owners. Anonymity reduces the chances."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-gift-tax-form-709.html",
        "t": "Do I need Form 709 to gift crypto in the US?",
        "d": "You must file Form 709 if you give crypto to another person and the gift's value exceeds the annual exclusion for that year, which has…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      }
    ]
  },
  {
    "slug": "crypto-listing-legal-opinion-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "Does an exchange require a legal opinion for a token listing?",
    "shortQ": "Many exchanges ask for a legal opinion or token classification memo when a token's status is unclear, especially for US, Korean and European listings. The memo usually covers whether the token is a security, whether the sale complied with local law, the issuer's corporate structure and the AML status. The opinion is written by a law firm qualified in the relevant jurisdiction and is not a guarantee against later enforcement.",
    "title": "Token Listing Legal Opinion: What Exchanges Want | AutoCat",
    "desc": "Many exchanges ask for a legal opinion or token classification memo when a token's status is unclear, especially for US, Korean and European listings.",
    "keywords": "crypto listing legal opinion token, listing exchange, exchange require legal",
    "lede": "A legal opinion tells the exchange and the project what the token is. It is written for the relevant jurisdiction and covers the sale, not just the contract.",
    "short": [
      {
        "b": "Classification memo.",
        "t": "Security, utility or commodity analysis. A legal opinion tells the exchange and the project what the token is."
      },
      {
        "b": "Jurisdiction-specific.",
        "t": "US, Korea and EU rules differ."
      },
      {
        "b": "Not a guarantee.",
        "t": "Regulators can still disagree later."
      }
    ],
    "blocks": [
      {
        "h": "What the memo covers",
        "p": [
          "A token classification memo analyses the token's rights, the way it is sold, the marketing and the involvement of the issuer under the securities and financial law of a jurisdiction. For example, a US memo applies the Howey test and the SEC's positions; an EU memo looks at MiCA and MiFID; a Korean memo reviews the Capital Markets Act and the virtual asset rules."
        ],
        "table": {
          "head": [
            "Jurisdiction",
            "Main law"
          ],
          "rows": [
            [
              "United States",
              "Securities Act, Howey test, state law"
            ],
            [
              "European Union",
              "MiCA and MiFID II"
            ],
            [
              "South Korea",
              "Capital Markets Act and virtual asset law"
            ],
            [
              "Japan",
              "Payment Services Act and FIEA"
            ],
            [
              "Singapore",
              "Securities and Futures Act"
            ],
            [
              "Hong Kong",
              "Securities and Futures Ordinance"
            ]
          ]
        }
      },
      {
        "h": "When it is needed",
        "p": [
          "Exchanges in regulated jurisdictions often require a legal opinion for a new listing, particularly if the token has a profit or yield feature or was sold in a token sale. The memo should be recent and cover the issuer and the distribution plan."
        ]
      },
      {
        "h": "How to prepare",
        "p": [
          "Hire a law firm with crypto experience in the target jurisdiction. Give them the token contract, the white paper, the marketing materials, the cap table and the sale agreements. A short, well-supported memo is better than a generic template. On-chain data and audit reports support the analysis."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does an exchange require a legal opinion for a token listing?",
        "a": "Many exchanges ask for a legal opinion or token classification memo when a token's status is unclear, especially for US, Korean and European listings. The memo usually covers whether the token is a security, whether the sale complied with local law, the issuer's corporate structure and the AML status. The opinion is written by a law firm qualified in the relevant jurisdiction and is not a guarantee against later enforcement."
      },
      {
        "q": "Will a legal opinion protect me from an enforcement action?",
        "a": "It can show good faith and may reduce liability, but a regulator is not bound by a private opinion. The facts and the law still apply."
      },
      {
        "q": "How much does a token legal opinion cost?",
        "a": "It varies widely with the jurisdiction and complexity, from a few thousand to tens of thousands of dollars. Shop for a firm with real token experience."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-kyc-name-mismatch.html",
        "t": "Why does my exchange KYC fail with a name mismatch, and how do I fix it?",
        "d": "Exchanges compare the legal name on your ID with the name you entered on the account and with your bank account: a middle name left out…"
      },
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "How does a RedotPay crypto card work, and why does it require KYC?",
        "d": "RedotPay issues Visa cards funded by crypto: you complete KYC with an ID and selfie, then top up the card with supported crypto such as…"
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Which cost-basis method does Korea require for crypto?",
        "d": "Korea uses the total average cost method for virtual assets: the acquisition cost of a transfer is the average cost of all units of that…"
      }
    ]
  },
  {
    "slug": "crypto-listing-token-lockup-listing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "Do exchanges require a token lockup for listing?",
    "shortQ": "Some exchanges ask the project to lock up team, investor or treasury tokens for a period as a condition of listing, and some require a market-making token loan that is also locked. The requirement is not universal and is usually negotiated rather than fixed. A lockup is enforced by a vesting contract or a lock on the wallets the project discloses. Always check that the lock is real and the unlock schedule is published.",
    "title": "Do Exchanges Require a Token Lockup? | AutoCat",
    "desc": "Some exchanges ask the project to lock up team, investor or treasury tokens for a period as a condition of listing, and some require a market-making token loan that is also locked.",
    "keywords": "crypto listing token lockup listing, listing exchange, exchanges require token",
    "lede": "A listing lockup is a promise that insiders will not sell into the new market. The exchange may ask, but only a verifiable lock counts.",
    "short": [
      {
        "b": "Not universal.",
        "t": "Depends on the exchange and the listing tier. A listing lockup is a promise that insiders will not sell into the new market."
      },
      {
        "b": "Enforced by contract.",
        "t": "A real lockup is in a vesting or time-lock contract."
      },
      {
        "b": "May include market-making loan.",
        "t": "A loan with a lockup is a common requirement."
      }
    ],
    "blocks": [
      {
        "h": "Why an exchange wants a lockup",
        "p": [
          "An exchange wants a listed token's price to be stable after launch. If the team or early investors hold a large share that can be sold on day one, the listing can be followed by a sharp decline. A lockup commits those tokens for a set period."
        ],
        "table": {
          "head": [
            "Lockup type",
            "How to verify"
          ],
          "rows": [
            [
              "Vesting contract",
              "Beneficiary, cliff and release schedule on-chain"
            ],
            [
              "Time-lock wallet",
              "Contract and unlock time"
            ],
            [
              "Exchange-held lock",
              "Written confirmation from the exchange"
            ],
            [
              "Market-maker loan lock",
              "Agreement and wallet flow"
            ],
            [
              "Website promise",
              "Not verifiable; weak"
            ]
          ]
        }
      },
      {
        "h": "How lockups are enforced",
        "p": [
          "A credible lockup is enforced on-chain: a vesting contract, a time-locked position or a multi-sig arrangement where the keys are held by someone independent. A promise in the listing agreement or on the website is not enforceable unless the exchange monitors the wallets."
        ]
      },
      {
        "h": "What to check in the agreement",
        "p": [
          "Read the listing terms for a lockup, a token loan and any deposit. Ask for the lockup addresses and the unlock dates. If the exchange requires a market maker loan, make sure the loan terms and the return are in writing and that the tokens are not sold into the market."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do exchanges require a token lockup for listing?",
        "a": "Some exchanges ask the project to lock up team, investor or treasury tokens for a period as a condition of listing, and some require a market-making token loan that is also locked. The requirement is not universal and is usually negotiated rather than fixed. A lockup is enforced by a vesting contract or a lock on the wallets the project discloses. Always check that the lock is real and the unlock schedule is published."
      },
      {
        "q": "Can a lockup be broken early?",
        "a": "Only if the contract owner or the exchange has an override. A properly configured vesting contract without a revoke authority cannot release tokens early."
      },
      {
        "q": "Does a lockup mean the price will rise?",
        "a": "No. It removes one source of selling pressure early but does not create demand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "How does a RedotPay crypto card work, and why does it require KYC?",
        "d": "RedotPay issues Visa cards funded by crypto: you complete KYC with an ID and selfie, then top up the card with supported crypto such as…"
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Which cost-basis method does Korea require for crypto?",
        "d": "Korea uses the total average cost method for virtual assets: the acquisition cost of a transfer is the average cost of all units of that…"
      },
      {
        "h": "/qa/crypto-htx-kyc-level-withdraw-limit.html",
        "t": "Why does HTX limit my withdrawal because of my KYC verification level?",
        "d": "HTX sets daily withdrawal caps by verification tier: a basic or unverified account can withdraw only a small daily amount in crypto, and…"
      }
    ]
  },
  {
    "slug": "crypto-listing-coinmarketcap-apply",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "How do I get my token listed on CoinMarketCap?",
    "shortQ": "Request a CoinMarketCap listing by submitting the project's details through its public request form: the token name, symbol, contract address, chains, website, whitepaper, social links and team information. CoinMarketCap reviews the submission for legitimacy and usually needs at least one live market on a supported exchange. A token that is only a presale or has no trading pair is unlikely to be listed.",
    "title": "How to List a Token on CoinMarketCap | AutoCat",
    "desc": "Request a CoinMarketCap listing by submitting the project's details through its public request form: the token name, symbol, contract address, chains, website, whitepaper, social links and team…",
    "keywords": "crypto listing coinmarketcap apply, listing data sites, token listed coinmarketcap",
    "lede": "CoinMarketCap is a data site, not a regulator. It lists a token once it can verify the asset and find a real market.",
    "short": [
      {
        "b": "Submit the official form.",
        "t": "Name, contract, website, socials and team. CoinMarketCap is a data site, not a regulator."
      },
      {
        "b": "Need a real market.",
        "t": "A live trading pair or pool."
      },
      {
        "b": "Review takes time.",
        "t": "The team checks legitimacy and supply."
      }
    ],
    "blocks": [
      {
        "h": "What to prepare",
        "p": [
          "Use the request form on CoinMarketCap's site and provide accurate token details: the name, symbol, contract address and chain, the supply, the website and the official social accounts. Add a whitepaper, an audit and any exchange listings. The more verifiable the information, the faster the review."
        ],
        "table": {
          "head": [
            "Required item",
            "Where"
          ],
          "rows": [
            [
              "Token details",
              "Official request form"
            ],
            [
              "Contract address",
              "On-chain explorer"
            ],
            [
              "Website and whitepaper",
              "Project site"
            ],
            [
              "Social accounts",
              "Official links"
            ],
            [
              "Market",
              "Live exchange pair or DEX pool"
            ],
            [
              "Supply proof",
              "Vesting and explorer"
            ]
          ]
        }
      },
      {
        "h": "The review criteria",
        "p": [
          "CoinMarketCap requires a token to have a real trading market, such as a listed pair on a supported exchange or a DEX pool it tracks. It also checks the project's legitimacy and may ask for clarification of the supply and the team. A generator token with no website or a token on a fake chain will be rejected."
        ]
      },
      {
        "h": "After the listing",
        "p": [
          "After listing, keep the page updated: the circulating supply and the logo can be submitted through the site's update forms. A listing does not endorse the token. Data errors can be reported with evidence."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get my token listed on CoinMarketCap?",
        "a": "Request a CoinMarketCap listing by submitting the project's details through its public request form: the token name, symbol, contract address, chains, website, whitepaper, social links and team information. CoinMarketCap reviews the submission for legitimacy and usually needs at least one live market on a supported exchange. A token that is only a presale or has no trading pair is unlikely to be listed."
      },
      {
        "q": "Does CoinMarketCap check the contract and supply?",
        "a": "It reviews the submission and the market, and it may verify the supply. Errors and low-quality tokens are removed or flagged."
      },
      {
        "q": "Can I pay for a CoinMarketCap listing?",
        "a": "No. The listing is free and paid agents who claim to guarantee a listing are scammers. There are optional paid services for ads, which are separate from the listing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-update-name-after-listing.html",
        "t": "Can I change my SPL token name after it is listed on exchanges?",
        "d": "Technically yes if the metadata is still mutable and you hold the update authority: update the name and symbol fields or the metadata URI…"
      },
      {
        "h": "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        "t": "Why does an airdrop say my wallet is not eligible when my address is on the list?",
        "d": "Being on the published list and passing the claim check are two different things: the front end may be reading a different snapshot or…"
      },
      {
        "h": "/qa/solana-magic-eden-listing-expired.html",
        "t": "Why did my Magic Eden NFT listing expire or not sell?",
        "d": "A Magic Eden Solana listing is a signed off-chain order with an expiry; once it expires, the NFT moves or the price changes, the order can…"
      }
    ]
  },
  {
    "slug": "crypto-listing-coingecko-apply",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "How do I add my token to CoinGecko?",
    "shortQ": "Submit your token through CoinGecko's request form with the name, symbol, contract address, chain, website, social links and a live market. CoinGecko reviews the project and the market data and needs the token to be trading on a supported exchange or DEX. It also checks the supply, the contract and the legitimacy of the project before listing. There is no fee for a basic listing.",
    "title": "How to Add a Token to CoinGecko: Requirements | AutoCat",
    "desc": "Submit your token through CoinGecko's request form with the name, symbol, contract address, chain, website, social links and a live market.",
    "keywords": "crypto listing coingecko apply, listing data sites, token coingecko",
    "lede": "CoinGecko lists a token after it can see the asset on a supported market and verify the project. The form is free and the review checks the data.",
    "short": [
      {
        "b": "Use the official form.",
        "t": "Name, contract, chain, website and socials. CoinGecko lists a token after it can see the asset on a supported market and verify the project."
      },
      {
        "b": "Needs a live market.",
        "t": "A supported exchange pair or a DEX pool."
      },
      {
        "b": "Free, but reviewed.",
        "t": "No fee; verification takes time."
      }
    ],
    "blocks": [
      {
        "h": "What to submit",
        "p": [
          "Use CoinGecko's request form and give the token's contract address and chain, the website and official social accounts, the supply and the market where it trades. A verified contract and a working website help the reviewer confirm the project."
        ],
        "table": {
          "head": [
            "Item",
            "Need"
          ],
          "rows": [
            [
              "Contract address",
              "On-chain explorer"
            ],
            [
              "Chain",
              "Correct network"
            ],
            [
              "Market",
              "Exchange or DEX pair tracked"
            ],
            [
              "Website and socials",
              "Official links"
            ],
            [
              "Supply",
              "Proof from vesting"
            ],
            [
              "Logo",
              "PNG, square and transparent"
            ]
          ]
        }
      },
      {
        "h": "The review and verification",
        "p": [
          "CoinGecko checks that the token has a market it tracks, that the contract matches the chain and that the project is not an obvious scam or copycat. It may ask for a clarification of the circulating supply or the team. Listings are free; paid services are separate."
        ]
      },
      {
        "h": "After your token is listed",
        "p": [
          "After listing, keep the supply and the logo updated through the update form. A token listed on CoinGecko may appear on wallets and data partners that use its API. A wrong contract or supply is best corrected with on-chain evidence."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I add my token to CoinGecko?",
        "a": "Submit your token through CoinGecko's request form with the name, symbol, contract address, chain, website, social links and a live market. CoinGecko reviews the project and the market data and needs the token to be trading on a supported exchange or DEX. It also checks the supply, the contract and the legitimacy of the project before listing. There is no fee for a basic listing."
      },
      {
        "q": "Does CoinGecko charge for a listing?",
        "a": "No. The basic listing is free. Paid promotions are separate and do not affect the listing review."
      },
      {
        "q": "Why is my token not on CoinGecko yet?",
        "a": "It may have no market that CoinGecko tracks, an unverified contract or incomplete information. Check the request status and resubmit with more evidence."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-quicknode-add-on-rate-limit.html",
        "t": "Why does QuickNode throttle my Solana RPC with “rate limit” or add-on errors?",
        "d": "QuickNode meters Solana RPC methods and each add-on separately; a per-method rate limit, a spent plan credit balance or an add-on over its…"
      },
      {
        "h": "/qa/solana-phantom-add-custom-rpc.html",
        "t": "How do I add a custom RPC endpoint in Phantom, and should I?",
        "d": "Phantom accepts a custom RPC under Settings → Developer Settings → Change Network → Add Custom RPC; use it only with a provider you trust…"
      },
      {
        "h": "/qa/solana-watch-only-wallet-address.html",
        "t": "How do I watch a Solana wallet or track an address without holding its private key?",
        "d": "A Solana address is public, so you can add it read-only to a wallet, a portfolio tracker or an explorer — watching never gives signing…"
      }
    ]
  },
  {
    "slug": "crypto-listing-coingecko-verification-requirements",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "What does CoinGecko's verification require?",
    "shortQ": "CoinGecko verifies a token or a project by confirming the contract address, the chain, the official website and social accounts and the market where it trades. For a verified or updated profile it may ask for proof of the supply, the team and the tokenomics. A blue verification badge or an updated entry is not an endorsement, and a project should apply through the official update form rather than a paid agent.",
    "title": "CoinGecko Verification and Update Requirements | AutoCat",
    "desc": "CoinGecko verifies a token or a project by confirming the contract address, the chain, the official website and social accounts and the market where it trades.",
    "keywords": "crypto listing coingecko verification requirements, listing data sites, coingecko verification require",
    "lede": "Verification is CoinGecko checking that the listing describes the real token. The main evidence is the contract, the site and the market.",
    "short": [
      {
        "b": "Contract and chain.",
        "t": "The address must match the token on the explorer. Verification is CoinGecko checking that the listing describes the real token."
      },
      {
        "b": "Official site and socials.",
        "t": "Links that prove the project controls the profile."
      },
      {
        "b": "Supply and market.",
        "t": "Proof of supply and a live trading market."
      }
    ],
    "blocks": [
      {
        "h": "What the review checks",
        "p": [
          "CoinGecko's verification looks for the token contract on a supported chain, a working website and official social accounts that link to each other. For a project with several tokens or chains, the addresses must be clearly matched to the right asset. The reviewer also checks the market where the token trades."
        ],
        "table": {
          "head": [
            "Request",
            "Evidence"
          ],
          "rows": [
            [
              "New listing",
              "Contract address, chain, website and market"
            ],
            [
              "Logo update",
              "Square PNG via the official form"
            ],
            [
              "Supply correction",
              "Vesting contract and explorer data"
            ],
            [
              "Social link",
              "Post from the official account"
            ],
            [
              "Name or symbol",
              "Contract and official confirmation"
            ]
          ]
        }
      },
      {
        "h": "How to submit updates",
        "p": [
          "Update requests go through the site's official form: a new logo, a corrected supply, a new contract address or a social link. Provide evidence with the request, such as an explorer link, a vesting contract or an official announcement. A clear, factual submission is processed faster than a message thread with no proof."
        ]
      },
      {
        "h": "What verification is not",
        "p": [
          "Verification does not mean the token is safe or approved. It means the data page is more accurate. CoinGecko can still flag suspicious assets, and a verified profile can be a valuable target for phishing, so the project should protect its official social accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does CoinGecko's verification require?",
        "a": "CoinGecko verifies a token or a project by confirming the contract address, the chain, the official website and social accounts and the market where it trades. For a verified or updated profile it may ask for proof of the supply, the team and the tokenomics. A blue verification badge or an updated entry is not an endorsement, and a project should apply through the official update form rather than a paid agent."
      },
      {
        "q": "Can I pay someone to verify my CoinGecko profile?",
        "a": "No. Verification is done through the official form and is free. Paid 'verification agents' are a scam."
      },
      {
        "q": "Does a verified profile stop the token from being delisted?",
        "a": "No. A token can be removed or flagged if the project is abandoned, the contract is a scam or the market disappears."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-proof-of-address-verification.html",
        "t": "What counts as proof of address for crypto exchange verification, and why is mine rejected?",
        "d": "Proof of address is a recent document — usually a bank statement, utility bill or government letter dated within the last three months —…"
      },
      {
        "h": "/qa/jwt-alg-none-verification-bypass.html",
        "t": "Why does a token with alg:none pass verification?",
        "d": "Why alg:none passes a naive verifier"
      },
      {
        "h": "/qa/node-require-cache-module-reload.html",
        "t": "Why does editing a required module change nothing until I restart Node?",
        "d": "require() reads a file once and hands out the same exports forever"
      }
    ]
  },
  {
    "slug": "crypto-listing-coinmarketcap-supply-discrepancy",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "Why does CoinMarketCap show a different supply from my token?",
    "shortQ": "CoinMarketCap often uses its own circulating supply estimate rather than the project's self-reported number. It may exclude tokens in locked vesting or treasury wallets and count only the liquid supply. A difference can also come from a stale update, a wrong contract address, a burn not reflected yet or a decimal error. Submit a correction with on-chain proof through the official form.",
    "title": "CoinMarketCap Supply Discrepancy Explained | AutoCat",
    "desc": "CoinMarketCap often uses its own circulating supply estimate rather than the project's self-reported number.",
    "keywords": "crypto listing coinmarketcap supply discrepancy, listing data sites, coinmarketcap show different",
    "lede": "The data site has a supply definition and the project has another. The gap is usually a locked wallet, a burn or an outdated figure.",
    "short": [
      {
        "b": "Different definitions.",
        "t": "The site excludes locked or treasury tokens. The data site has a supply definition and the project has another."
      },
      {
        "b": "Update lag.",
        "t": "The supply may not reflect the latest unlock or burn."
      },
      {
        "b": "Wrong contract or decimals.",
        "t": "A mismatch shows an impossible number."
      }
    ],
    "blocks": [
      {
        "h": "Why the numbers differ",
        "p": [
          "Data sites use a methodology that tries to show the liquid circulating supply. Tokens in team vesting, investor vesting, treasury and ecosystem reserves are often excluded. A project may count some of those as circulating or use a different estimate, which produces a gap."
        ],
        "table": {
          "head": [
            "Cause",
            "How to check"
          ],
          "rows": [
            [
              "Locked vesting excluded",
              "Vesting contract balance"
            ],
            [
              "Treasury excluded",
              "Treasury wallet balance"
            ],
            [
              "Stale supply",
              "Compare with the last unlock date"
            ],
            [
              "Burn not applied",
              "Burn transaction and total supply"
            ],
            [
              "Decimals error",
              "Token decimals on the explorer"
            ],
            [
              "Wrong contract",
              "Compare the address on the page"
            ]
          ]
        }
      },
      {
        "h": "What the site counts",
        "p": [
          "Other causes are a delayed update after a large unlock or burn, a wrong token contract or chain, a decimals error (ten to the power difference), or a data provider using an old total supply. An impossible market cap is usually a supply or price data error."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Submit the correct figure with evidence: the vesting contract, the treasury wallet list, the burn transactions and the explorer supply. Use CoinMarketCap's request or update form. Explain the definition you are using. A data site may keep its own methodology but will correct an error or a stale number."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does CoinMarketCap show a different supply from my token?",
        "a": "CoinMarketCap often uses its own circulating supply estimate rather than the project's self-reported number. It may exclude tokens in locked vesting or treasury wallets and count only the liquid supply. A difference can also come from a stale update, a wrong contract address, a burn not reflected yet or a decimal error. Submit a correction with on-chain proof through the official form."
      },
      {
        "q": "Can I force CoinMarketCap to use my number?",
        "a": "You can submit a correction with evidence, but the site may use its own circulating supply methodology. Disclose your definition on your website so investors can compare."
      },
      {
        "q": "Which supply is correct?",
        "a": "Neither is automatically correct; they measure different things. The on-chain total supply is the firm number, while circulating supply is a convention."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-pumpfun-token-supply-1-billion.html",
        "t": "Why does a pump.fun token always show a total supply of 1 billion, and can it change?",
        "d": "A standard pump.fun coin is minted with a fixed 1,000,000,000 tokens at 6 decimals and its mint authority is revoked at creation, so the…"
      },
      {
        "h": "/qa/solana-token-migration-liquidity-price-difference.html",
        "t": "Why does a freshly migrated token show a different price on the launchpad and the DEX?",
        "d": "The launchpad page can still be showing the last curve price or be a step behind the indexer, while the DEX price comes from the new…"
      }
    ]
  },
  {
    "slug": "crypto-listing-cmc-circulating-supply-report",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "How does CoinMarketCap verify circulating supply?",
    "shortQ": "CoinMarketCap asks projects for a supply breakdown and evidence: the unlock schedule, vesting and treasury wallets, the total supply and the amount locked. It can use data from the project, an auditor or analytics provider, or the chain. The site does not independently verify every token; some entries show a self-reported supply. The project should keep the evidence current after each unlock or burn.",
    "title": "How CoinMarketCap Verifies Circulating Supply | AutoCat",
    "desc": "CoinMarketCap asks projects for a supply breakdown and evidence: the unlock schedule, vesting and treasury wallets, the total supply and the amount locked.",
    "keywords": "crypto listing cmc circulating supply report, listing data sites, coinmarketcap verify circulating",
    "lede": "Verifying supply means mapping every token bucket to a wallet or contract. The site checks the documents and the on-chain balances where it can.",
    "short": [
      {
        "b": "Supply breakdown.",
        "t": "Circulating, locked, treasury and burned. Verifying supply means mapping every token bucket to a wallet or contract."
      },
      {
        "b": "On-chain evidence.",
        "t": "Wallet balances and vesting contracts."
      },
      {
        "b": "Self-reported labels.",
        "t": "Some entries rely on the project's figure."
      }
    ],
    "blocks": [
      {
        "h": "What the site asks for",
        "p": [
          "The site typically asks for a spreadsheet or a table with each bucket: circulating, team and advisor, investors, treasury, ecosystem, liquidity and burned. For each non-circulating bucket it wants the wallet address or the vesting contract and the unlock dates. Total supply should match the token contract."
        ],
        "table": {
          "head": [
            "Bucket",
            "Evidence expected"
          ],
          "rows": [
            [
              "Circulating",
              "Liquid wallets and market supply"
            ],
            [
              "Team and advisors",
              "Vesting contract and cliff"
            ],
            [
              "Investors",
              "Vesting contract by round"
            ],
            [
              "Treasury / DAO",
              "Multisig wallet and policy"
            ],
            [
              "Ecosystem",
              "Grant contract or vesting"
            ],
            [
              "Burned",
              "Burn transaction and reduced supply"
            ]
          ]
        }
      },
      {
        "h": "How the verification works",
        "p": [
          "The reviewer compares the table with the on-chain balances and the vesting contract. It may verify with a third-party provider or ask for a written confirmation from an auditor. Where it cannot verify, the listing is marked as self-reported or shows the estimated figure."
        ]
      },
      {
        "h": "Keeping the number current",
        "p": [
          "Supply changes with unlocks, burns, staking rewards and new minting. The project should update the numbers after a material event and keep the supporting wallet list accurate. A sudden large discrepancy can trigger a warning flag or a review of the listing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does CoinMarketCap verify circulating supply?",
        "a": "CoinMarketCap asks projects for a supply breakdown and evidence: the unlock schedule, vesting and treasury wallets, the total supply and the amount locked. It can use data from the project, an auditor or analytics provider, or the chain. The site does not independently verify every token; some entries show a self-reported supply. The project should keep the evidence current after each unlock or burn."
      },
      {
        "q": "Is a self-reported supply a red flag?",
        "a": "Not always, early projects may not be verified yet. A project that refuses to provide wallet addresses or keeps changing its definition is more concerning."
      },
      {
        "q": "How often should a project update its supply?",
        "a": "After any significant event: a major unlock, a burn, a mint or a new allocation. At minimum check the data monthly."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-locked-vested-supply-circulating.html",
        "t": "Should locked or vested tokens count in a Solana token's circulating supply?",
        "d": "No — circulating supply excludes tokens that cannot be sold now, such as those in a vesting or lock program or held by a burn address…"
      },
      {
        "h": "/qa/crypto-airdrop-tge-circulating-supply-fdv.html",
        "t": "Why is a token's FDV so much larger than its market cap after an airdrop?",
        "d": "Market cap is the price multiplied by the tokens currently circulating; FDV (fully diluted valuation) multiplies the price by the total…"
      },
      {
        "h": "/qa/crypto-soldev-getsupply-noncirculating-accounts.html",
        "t": "What do total, circulating and nonCirculating in Solana getSupply mean?",
        "d": "getSupply reports the total SOL supply in lamports, splits it into circulating and nonCirculating, and lists the accounts counted as…"
      }
    ]
  },
  {
    "slug": "crypto-listing-token-logo-missing-listings",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "Why is my token logo missing on CoinMarketCap and wallets?",
    "shortQ": "A missing logo is usually because the project has not submitted a logo to each data site, the file does not meet the format, or the listing is new and not yet verified. Many wallets and explorers pull the icon from CoinGecko, CoinMarketCap or the token's on-chain metadata. Submit a square PNG or SVG through each official update form and add a metadata image to the token if the standard supports it.",
    "title": "Why a Token Logo Is Missing on Listings | AutoCat",
    "desc": "A missing logo is usually because the project has not submitted a logo to each data site, the file does not meet the format, or the listing is new and not yet verified.",
    "keywords": "crypto listing token logo missing listings, listing data sites, token logo missing",
    "lede": "Each site and wallet uses a different source for the logo. A missing icon means that source does not have your file or cannot verify it.",
    "short": [
      {
        "b": "Submit to each site.",
        "t": "CoinGecko, CoinMarketCap and wallets have separate forms. Each site and wallet uses a different source for the logo."
      },
      {
        "b": "Correct file.",
        "t": "Square, transparent and within the size limit."
      },
      {
        "b": "On-chain metadata.",
        "t": "Token metadata can carry an image for wallets."
      }
    ],
    "blocks": [
      {
        "h": "Where wallets get the logo",
        "p": [
          "Wallets and explorers often read the token icon from a data aggregator or from the token's metadata. On Ethereum, the token list and metadata registries are common sources; on Solana, the Metaplex metadata or a Token-2022 metadata extension can carry an image. If the source has no icon, the wallet shows a generic token."
        ],
        "table": {
          "head": [
            "Platform",
            "How the logo is set"
          ],
          "rows": [
            [
              "CoinGecko",
              "Official logo update form"
            ],
            [
              "CoinMarketCap",
              "Request form with square PNG"
            ],
            [
              "Solana wallets",
              "Metaplex metadata or Token-2022 metadata"
            ],
            [
              "EVM wallets",
              "Token list registry or aggregator feed"
            ],
            [
              "Explorer",
              "Contract metadata or project page"
            ]
          ]
        }
      },
      {
        "h": "The submission checklist",
        "p": [
          "Prepare a square image with a transparent background, usually 200 by 200 or 256 by 256 pixels, and a file name that matches the token or the project. Submit through each platform's official form and include the contract address and chain. Some sites also accept an SVG for high-resolution display."
        ]
      },
      {
        "h": "Common rejection reasons",
        "p": [
          "Rejections happen when the logo includes text that is too small, it is not square, it uses another project's trademark or the contract on the form does not match the token. A copycat token with the same name can confuse the reviewer, so include a link to the official site and social account."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my token logo missing on CoinMarketCap and wallets?",
        "a": "A missing logo is usually because the project has not submitted a logo to each data site, the file does not meet the format, or the listing is new and not yet verified. Many wallets and explorers pull the icon from CoinGecko, CoinMarketCap or the token's on-chain metadata. Submit a square PNG or SVG through each official update form and add a metadata image to the token if the standard supports it."
      },
      {
        "q": "Can I reuse the same logo file everywhere?",
        "a": "Usually yes if it is square and high resolution. Each platform may have different size rules, so check its form."
      },
      {
        "q": "Why does my token show a logo on one wallet but not another?",
        "a": "Wallets use different data sources and cache intervals. Submit to the platform each wallet uses and wait for its update cycle."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
        "d": "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow…"
      },
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
        "d": "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC…"
      },
      {
        "h": "/qa/solana-coinbase-wallet-solana-network.html",
        "t": "Why is my SOL not showing in Coinbase Wallet or after a Coinbase withdrawal?",
        "d": "Coinbase Wallet only shows SOL when the Solana network is enabled and you are looking at the right account; a Coinbase exchange withdrawal…"
      }
    ]
  },
  {
    "slug": "crypto-listing-dexscreener-wrong-price",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "Why does DexScreener show a wrong price for my token?",
    "shortQ": "DexScreener shows the price from the liquidity pool it indexes. A wrong price usually means the pool is mispriced, the wrong pair or a copycat token is matched, the pool has very low liquidity, or a new pool has not been indexed yet. Check the pair address against your official pool, the token mint or contract and whether a second pool with the same ticker is being shown.",
    "title": "DexScreener Wrong Price: Common Causes | AutoCat",
    "desc": "DexScreener shows the price from the liquidity pool it indexes. A wrong price usually means the pool is mispriced, the wrong pair or a copycat token is matched, the pool has very low liquidity, or a…",
    "keywords": "crypto listing dexscreener wrong price, listing data sites, dexscreener show wrong",
    "lede": "DexScreener reads pools, not your hopes. If the displayed price is wrong, compare the pair address and the liquidity before blaming the site.",
    "short": [
      {
        "b": "It reads the pool.",
        "t": "The price comes from the indexed liquidity pair. DexScreener reads pools, not your hopes."
      },
      {
        "b": "Copycat or wrong pair.",
        "t": "Another pool with a similar ticker can be displayed."
      },
      {
        "b": "Thin liquidity.",
        "t": "A tiny pool produces an odd price."
      }
    ],
    "blocks": [
      {
        "h": "How DexScreener picks a price",
        "p": [
          "DexScreener indexes on-chain pools and shows the price from each pool. If your token has several pairs, it selects one as the primary pair using the liquidity and volume. A small pool with a strange price can show up if it has higher volume or a matching name."
        ],
        "table": {
          "head": [
            "Cause",
            "How to check"
          ],
          "rows": [
            [
              "Wrong pair",
              "Compare the pair address on the page"
            ],
            [
              "Copycat token",
              "Check the mint or contract"
            ],
            [
              "Multiple pools",
              "Look at the list of pairs and their liquidity"
            ],
            [
              "New pool not indexed",
              "Wait and search by the pair address"
            ],
            [
              "Thin liquidity",
              "Compare market cap with the pool value"
            ]
          ]
        }
      },
      {
        "h": "Common causes of a wrong display",
        "p": [
          "A copycat token with the same symbol or name, a pool paired with a different quote asset or a pool on another chain can be the one displayed. Check the pair address and the mint or contract on the page against your official addresses. If the token is newly launched, the indexer may take a few minutes or longer to pick it up."
        ]
      },
      {
        "h": "How to fix the listing",
        "p": [
          "DexScreener has a form to update the token information and to report a wrong pair. Provide the official contract, the official pool and the website and social accounts. If your pool has low liquidity, the price can be volatile regardless of the listing. Do not pay a 'listing service' that promises a DexScreener update; use the official form."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does DexScreener show a wrong price for my token?",
        "a": "DexScreener shows the price from the liquidity pool it indexes. A wrong price usually means the pool is mispriced, the wrong pair or a copycat token is matched, the pool has very low liquidity, or a new pool has not been indexed yet. Check the pair address against your official pool, the token mint or contract and whether a second pool with the same ticker is being shown."
      },
      {
        "q": "Can anyone create a pool with my token's ticker?",
        "a": "Yes. A copycat token with the same name and symbol can have its own pool. DexScreener may list it separately; users must check the contract address."
      },
      {
        "q": "Does DexScreener update the price in real time?",
        "a": "It updates from the pool trades with a short delay. A stale price during low activity can differ from the current quote."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      },
      {
        "h": "/qa/solana-solflare-staking-reward-not-showing.html",
        "t": "Why don't my Solflare staking rewards show up in the wallet?",
        "d": "Native Solana stake rewards are added to the stake account's lamports at each epoch boundary and are not a separate claimable token…"
      },
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Why does my portfolio tracker show the wrong PnL?",
        "d": "Wrong PnL in a portfolio tracker usually comes from missing cost basis, unlinked internal transfers, duplicate imports, wrong price…"
      }
    ]
  },
  {
    "slug": "crypto-listing-geckoterminal-listing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "How do I get my token listed on GeckoTerminal?",
    "shortQ": "GeckoTerminal automatically indexes DEX pools on supported chains, so a token with a real liquidity pool usually appears without an application. To have the project information and the token details corrected, use the official update form with the pool address, the token contract, the website and the socials. A token with no liquidity pool or on an unsupported network will not appear.",
    "title": "GeckoTerminal Token Listing: How It Works | AutoCat",
    "desc": "GeckoTerminal automatically indexes DEX pools on supported chains, so a token with a real liquidity pool usually appears without an application.",
    "keywords": "crypto listing geckoterminal listing, listing data sites, token listed geckoterminal",
    "lede": "GeckoTerminal maps pools automatically. The project usually only needs to claim or correct the token information.",
    "short": [
      {
        "b": "Pools are indexed.",
        "t": "A live DEX pool appears automatically. GeckoTerminal maps pools automatically."
      },
      {
        "b": "Update the details.",
        "t": "Use the official form for name, logo and socials."
      },
      {
        "b": "Unsupported chain means no listing.",
        "t": "Check the supported networks."
      }
    ],
    "blocks": [
      {
        "h": "How automatic indexing works",
        "p": [
          "GeckoTerminal tracks the major DEXs and lending markets on supported chains. When a pool is created, the indexer finds the pair and lists it with the pool's price and liquidity. The project does not need to apply for the pool to appear; it needs a real market."
        ],
        "table": {
          "head": [
            "Item",
            "What to provide"
          ],
          "rows": [
            [
              "Chain",
              "The network name"
            ],
            [
              "Token contract",
              "Mint or contract address"
            ],
            [
              "Main pool",
              "Pair address on the DEX"
            ],
            [
              "Website and socials",
              "Official links"
            ],
            [
              "Logo",
              "Square image via the form"
            ]
          ]
        }
      },
      {
        "h": "How to correct the token page",
        "p": [
          "The token page can be updated through the official form to add the logo, website and social accounts and to connect the token to the project. Include the chain and the token contract and the main pool address. Duplicate or copycat tokens are common, so the reviewer checks the official links."
        ]
      },
      {
        "h": "What to check before contacting support",
        "p": [
          "Before reporting a missing token, check the chain, the pool address and whether the DEX is supported. A token on a tiny custom fork of a DEX may not be indexed. The site can also merge duplicate token entries when the contract addresses are the same."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get my token listed on GeckoTerminal?",
        "a": "GeckoTerminal automatically indexes DEX pools on supported chains, so a token with a real liquidity pool usually appears without an application. To have the project information and the token details corrected, use the official update form with the pool address, the token contract, the website and the socials. A token with no liquidity pool or on an unsupported network will not appear."
      },
      {
        "q": "Does GeckoTerminal require a listing fee?",
        "a": "No. Pool indexing is automatic and the token information update is free. Paid services are separate."
      },
      {
        "q": "Why is my pool not showing?",
        "a": "The DEX or chain may not be supported, the pool may be too new or the token may have no active liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-update-name-after-listing.html",
        "t": "Can I change my SPL token name after it is listed on exchanges?",
        "d": "Technically yes if the metadata is still mutable and you hold the update authority: update the name and symbol fields or the metadata URI…"
      },
      {
        "h": "/qa/solana-magic-eden-listing-expired.html",
        "t": "Why did my Magic Eden NFT listing expire or not sell?",
        "d": "A Magic Eden Solana listing is a signed off-chain order with an expiry; once it expires, the NFT moves or the price changes, the order can…"
      },
      {
        "h": "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        "t": "Why does an airdrop say my wallet is not eligible when my address is on the list?",
        "d": "Being on the published list and passing the claim check are two different things: the front end may be reading a different snapshot or…"
      }
    ]
  },
  {
    "slug": "crypto-listing-birdeye-token-verification",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "How does Birdeye verify a token?",
    "shortQ": "Birdeye indexes DEX and CEX market data on several chains and offers a verification process for a token profile. The project submits the token address, the pool, the website, the socials and the team or company information. Verification may include a manual review and a fee or paid plan depending on the service. A verified page is a data quality check, not an investment endorsement.",
    "title": "Birdeye Token Verification: Steps and Evidence | AutoCat",
    "desc": "Birdeye indexes DEX and CEX market data on several chains and offers a verification process for a token profile.",
    "keywords": "crypto listing birdeye token verification, listing data sites, birdeye verify token",
    "lede": "Birdeye combines market data with a token profile. Verification connects the token to the official project information.",
    "short": [
      {
        "b": "Submit the contract.",
        "t": "Token address and the market pairs. Birdeye combines market data with a token profile."
      },
      {
        "b": "Official links.",
        "t": "Website, socials and team."
      },
      {
        "b": "Manual review.",
        "t": "The site checks the token and the profile."
      }
    ],
    "blocks": [
      {
        "h": "What Birdeye shows",
        "p": [
          "Birdeye provides price charts, trades, holder and wallet analytics across several chains. A token page can be updated with the official logo, description and social accounts. The site may offer a verification badge or a project profile after a manual review of the contract and the team."
        ],
        "table": {
          "head": [
            "Item",
            "What the site checks"
          ],
          "rows": [
            [
              "Contract address",
              "On-chain token"
            ],
            [
              "Liquidity pool",
              "Main pair and volume"
            ],
            [
              "Website and socials",
              "Official domain and accounts"
            ],
            [
              "Profile information",
              "Name, logo and description"
            ],
            [
              "Team or company",
              "Optional, for a verified profile"
            ]
          ]
        }
      },
      {
        "h": "How to claim or verify a token",
        "p": [
          "The submission asks for the token address, the chain, the main liquidity pool, the website and the official social accounts. Some services or badges have a fee; the basic token data is automatic. Check the site's official contact page, not a Telegram message from someone claiming to be Birdeye staff."
        ]
      },
      {
        "h": "What verification does not mean",
        "p": [
          "A verified profile does not mean the token is safe or that the project will succeed. Birdeye shows market data and labels, and users still need to check the contract, liquidity and team. A paid badge should not replace due diligence."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Birdeye verify a token?",
        "a": "Birdeye indexes DEX and CEX market data on several chains and offers a verification process for a token profile. The project submits the token address, the pool, the website, the socials and the team or company information. Verification may include a manual review and a fee or paid plan depending on the service. A verified page is a data quality check, not an investment endorsement."
      },
      {
        "q": "Is Birdeye verification free?",
        "a": "The basic token page is automatic. A verified project profile or a promoted listing may have a paid tier, so check the official site."
      },
      {
        "q": "Can I get a token page corrected if it shows a copycat?",
        "a": "Use the official contact form with the official contract and links. The site can merge or update the profile."
      }
    ],
    "links": [
      {
        "h": "/qa/jwt-decode-vs-verify-security.html",
        "t": "Is decoding a JWT in the browser safe, and why is decode not verify?",
        "d": "JWT: why decoding is not verifying"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Why does Etherscan say the bytecode does not match when I verify a contract?",
        "d": "Verification recompiles the source with the exact compiler version, optimizer runs, EVM version, viaIR setting and constructor arguments…"
      }
    ]
  },
  {
    "slug": "crypto-listing-exchange-delisting-criteria",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "What triggers a crypto exchange delisting?",
    "shortQ": "Exchanges delist a token when trading volume or liquidity falls below a threshold, the project is abandoned, the team or contract fails a review, the token is involved in fraud or a hack, the regulatory status changes, or the exchange's periodic maintenance review finds a problem. Exchanges usually issue a warning and a withdrawal deadline before removing the market. A token that loses its main use case or fails to update the exchange can be removed.",
    "title": "Crypto Exchange Delisting Triggers and Warning Signs | AutoCat",
    "desc": "Exchanges delist a token when trading volume or liquidity falls below a threshold, the project is abandoned, the team or contract fails a review, the token is involved in fraud or a hack, the…",
    "keywords": "crypto listing exchange delisting criteria, listing exchange, triggers crypto exchange",
    "lede": "A delisting is usually a maintenance decision, not a single event. Volume, liquidity, compliance and the project's activity are all reviewed.",
    "short": [
      {
        "b": "Low volume or liquidity.",
        "t": "The market no longer meets the threshold. A delisting is usually a maintenance decision, not a single event."
      },
      {
        "b": "Project or compliance failure.",
        "t": "Abandoned team, fraud or a regulatory change."
      },
      {
        "b": "Warning and deadline.",
        "t": "Exchanges give notice and a withdrawal window."
      }
    ],
    "blocks": [
      {
        "h": "The common triggers",
        "p": [
          "Exchanges periodically review listed tokens. The review looks at trading volume, liquidity, the number of holders, the project's activity and its communications, the token's contract and security, legal and regulatory risk, and any complaints or fraud reports. A token that falls below the exchange's threshold for a sustained period can be flagged."
        ],
        "table": {
          "head": [
            "Trigger",
            "What the exchange looks at"
          ],
          "rows": [
            [
              "Volume",
              "Sustained trading below threshold"
            ],
            [
              "Liquidity",
              "Order book depth and spread"
            ],
            [
              "Project activity",
              "Development, website and communication"
            ],
            [
              "Security",
              "Contract exploit or key risk"
            ],
            [
              "Regulation",
              "Legal status or jurisdiction change"
            ],
            [
              "Fraud reports",
              "Complaints or suspicious trading"
            ]
          ]
        }
      },
      {
        "h": "The warning process",
        "p": [
          "The process usually includes an investment warning or a monitoring tag, then a notice of delisting with the last trading date and a withdrawal window. The exchange may give the project a chance to respond or to fix an issue. The notice is posted on the exchange's announcement page."
        ]
      },
      {
        "h": "What a project should do",
        "p": [
          "A project should monitor its volume and holder activity, respond to exchange requests and keep the legal documents current. If a delisting is announced, tell the community, give the exact withdrawal deadline and help users move assets. A delisting does not remove the token from a DEX, but the loss of a major market can reduce liquidity sharply."
        ]
      }
    ],
    "faq": [
      {
        "q": "What triggers a crypto exchange delisting?",
        "a": "Exchanges delist a token when trading volume or liquidity falls below a threshold, the project is abandoned, the team or contract fails a review, the token is involved in fraud or a hack, the regulatory status changes, or the exchange's periodic maintenance review finds a problem. Exchanges usually issue a warning and a withdrawal deadline before removing the market. A token that loses its main use case or fails to update the exchange can be removed."
      },
      {
        "q": "Can a project appeal a delisting?",
        "a": "Some exchanges have an appeal or review period. The project should respond quickly with facts and a plan, but the exchange makes the final decision."
      },
      {
        "q": "What happens to my tokens if the market is delisted?",
        "a": "You can withdraw them during the withdrawal window. After the window closes, the exchange may no longer be able to return them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-delist-withdrawal-deadline.html",
        "t": "An exchange is delisting my token — do I lose my coins if I don't withdraw by the deadline?",
        "d": "A delisting announcement normally stops trading first, then stops deposits, and gives a withdrawal deadline after which the exchange…"
      },
      {
        "h": "/qa/crypto-exchops-binance-1015-too-many-orders.html",
        "t": "What triggers Binance -1015 TOO_MANY_ORDERS and how long is the block?",
        "d": "Binance -1015 TOO_MANY_ORDERS fires when your account sends more new orders than allowed in a short interval, or exceeds daily order…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-listing-delisting-review-response",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do I respond to an exchange delisting notice?",
    "shortQ": "Read the notice carefully for the deadline, the reason and the appeal route. Respond in writing through the official listing contact within the stated window, provide the facts and any evidence that corrects the issue and propose a concrete remediation plan. Announce the situation to your community and prepare the withdrawal instructions. Do not argue publicly before you understand the reason.",
    "title": "Responding to an Exchange Delisting Notice | AutoCat",
    "desc": "Read the notice carefully for the deadline, the reason and the appeal route. Respond in writing through the official listing contact within the stated window, provide the facts and any evidence that…",
    "keywords": "crypto listing delisting review response, listing exchange, respond exchange delisting",
    "lede": "A delisting notice is a deadline. The response should be factual, fast and through the official contact.",
    "short": [
      {
        "b": "Find the deadline.",
        "t": "Notice, last trading date and withdrawal window. A delisting notice is a deadline."
      },
      {
        "b": "Respond in writing.",
        "t": "Facts and a remediation plan, not emotion."
      },
      {
        "b": "Tell the community.",
        "t": "Clear withdrawal steps and dates."
      }
    ],
    "blocks": [
      {
        "h": "What the notice should tell you",
        "p": [
          "A delisting notice should state the affected pairs, the last trading date, the withdrawal deadline and the reason or the review category. Some exchanges attach a questionnaire or a list of deficiencies. Copy the reference number and the contact person."
        ],
        "table": {
          "head": [
            "Notice item",
            "Action"
          ],
          "rows": [
            [
              "Reason",
              "Address the specific issue with evidence"
            ],
            [
              "Last trading day",
              "Announce it to users"
            ],
            [
              "Withdrawal deadline",
              "Publish a guide and support links"
            ],
            [
              "Appeal path",
              "Contact the official listing team"
            ],
            [
              "Migration or swap",
              "Coordinate with the exchange if allowed"
            ]
          ]
        }
      },
      {
        "h": "Writing the response",
        "p": [
          "The response should address each deficiency with evidence: the updated website, the audit, the new legal opinion, the market-making report or the plan to restore liquidity. If the reason is low volume, a realistic plan with a market maker or a listing on a new venue may help; a vague promise will not. Keep the tone professional and meet the deadline."
        ]
      },
      {
        "h": "Protecting users",
        "p": [
          "Tell the community on the official channels with the dates and the steps to withdraw. If the exchange allows a migration to a new contract or a different chain, coordinate the swap. A delisting can damage trust; clear communication and a working withdrawal process are the best response."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I respond to an exchange delisting notice?",
        "a": "Read the notice carefully for the deadline, the reason and the appeal route. Respond in writing through the official listing contact within the stated window, provide the facts and any evidence that corrects the issue and propose a concrete remediation plan. Announce the situation to your community and prepare the withdrawal instructions. Do not argue publicly before you understand the reason."
      },
      {
        "q": "Should I hire a lawyer to respond?",
        "a": "For a regulatory reason or a large market, a lawyer can help draft the response. For a volume or reporting issue, a clear project response may be enough."
      },
      {
        "q": "Can a delisted token be relisted later?",
        "a": "Some exchanges allow a new listing application after a period if the issues are fixed. The history may count against the project."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-source-of-funds-request.html",
        "t": "Why is the exchange asking for proof of my source of funds, and how do I answer it?",
        "d": "Exchanges must know where large or unusual deposits came from under anti-money-laundering rules, so a compliance review asks for…"
      },
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "Why are NFTs taxed at 28% in the US?",
        "d": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28…"
      },
      {
        "h": "/qa/crypto-portfolio-awaken-tax-defi-import.html",
        "t": "How does Awaken Tax handle DeFi and NFT transactions?",
        "d": "Awaken Tax is a crypto tax tool focused on DeFi and NFTs, syncing on-chain wallet data across EVM chains and Solana to recognize liquidity…"
      }
    ]
  },
  {
    "slug": "crypto-listing-announcement-timing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "When should a crypto exchange listing be announced?",
    "shortQ": "The listing announcement should follow the exchange's rules and its embargo. Many exchanges announce the listing themselves shortly before trading opens, and the project coordinates its own post for the same time. Announcing too early can trigger a price run and a security risk; announcing too late leaves users unaware. Prepare the deposit and trading details, but publish only when the exchange allows it.",
    "title": "Listing Announcement Timing and Leaks | AutoCat",
    "desc": "The listing announcement should follow the exchange's rules and its embargo. Many exchanges announce the listing themselves shortly before trading opens, and the project coordinates its own post for…",
    "keywords": "crypto listing announcement timing, listing exchange, crypto exchange listing",
    "lede": "The exchange usually controls the timing of its own announcement. The project's job is to be ready and to follow the embargo.",
    "short": [
      {
        "b": "Follow the exchange's timing.",
        "t": "The venue decides when its listing is public. The exchange usually controls the timing of its own announcement."
      },
      {
        "b": "Coordinate the project post.",
        "t": "Same time, same facts, no extra promises."
      },
      {
        "b": "Prepare operations first.",
        "t": "Deposits, markets and support ready before trading."
      }
    ],
    "blocks": [
      {
        "h": "How exchanges announce a listing",
        "p": [
          "Many exchanges publish a listing announcement shortly before or when trading opens. Some require the project to sign an embargo and keep the listing quiet until the venue posts it. Others ask the project to submit a press release that the exchange will publish on its own schedule. Follow the venue's instruction, because an early leak can cause the exchange to delay or cancel the listing."
        ],
        "table": {
          "head": [
            "Time",
            "Action"
          ],
          "rows": [
            [
              "Before announcement",
              "Confirm terms, sign embargo, prepare details"
            ],
            [
              "Announcement",
              "Exchange post and project post at the same time"
            ],
            [
              "Deposits open",
              "Check wallet status and test deposit"
            ],
            [
              "Trading opens",
              "Monitor markets and support"
            ],
            [
              "After listing",
              "Confirm the pairs and the withdrawal rules"
            ]
          ]
        }
      },
      {
        "h": "Where the leaks come from",
        "p": [
          "Leaks come from a project employee, a market maker, an investor or a test deposit on the chain. A small test deposit can be spotted by on-chain watchers, so coordinate with the exchange before you send anything. Avoid discussing the listing in public chats until the announcement."
        ]
      },
      {
        "h": "A checklist for the announcement day",
        "p": [
          "On the day, make sure the token contract and deposit address match, the market pairs and the trading time are correct, and the support team has answers. The project's post should repeat the exchange's details without adding price predictions. After trading opens, monitor deposits and market operations for any issue."
        ]
      }
    ],
    "faq": [
      {
        "q": "When should a crypto exchange listing be announced?",
        "a": "The listing announcement should follow the exchange's rules and its embargo. Many exchanges announce the listing themselves shortly before trading opens, and the project coordinates its own post for the same time. Announcing too early can trigger a price run and a security risk; announcing too late leaves users unaware. Prepare the deposit and trading details, but publish only when the exchange allows it."
      },
      {
        "q": "Can I announce a listing before the exchange?",
        "a": "Only if the exchange explicitly permits it. An early leak can break the agreement and lead to a delay."
      },
      {
        "q": "Why do on-chain watchers detect listings early?",
        "a": "A small deposit test or a new wallet setup on the exchange appears on-chain. The exchange may run tests from an internal wallet, so not every new deposit means a listing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-delist-withdrawal-deadline.html",
        "t": "An exchange is delisting my token — do I lose my coins if I don't withdraw by the deadline?",
        "d": "A delisting announcement normally stops trading first, then stops deposits, and gives a withdrawal deadline after which the exchange…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      },
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      }
    ]
  },
  {
    "slug": "crypto-listing-market-cap-rank-impact",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Data Sites",
    "question": "How does market cap rank affect a token's visibility?",
    "shortQ": "Market cap rank places a token among all tracked assets by reported market capitalisation. A higher rank (a lower number) puts the token on more default lists, screeners and news stories, which can bring more trader attention. Rank depends on price and circulating supply, so a supply change or a price move can change it without any change in the project. Rank is a visibility measure, not a measure of quality.",
    "title": "Market Cap Rank: Why It Matters for Visibility | AutoCat",
    "desc": "Market cap rank places a token among all tracked assets by reported market capitalisation.",
    "keywords": "crypto listing market cap rank impact, listing data sites, market rank affect",
    "lede": "Rank is a sort order by market cap. It decides whether your token appears on a default list before a user scrolls.",
    "short": [
      {
        "b": "Rank follows market cap.",
        "t": "Price times reported supply. Rank is a sort order by market cap."
      },
      {
        "b": "Visibility brings flows.",
        "t": "Top lists attract traders and news coverage."
      },
      {
        "b": "Not a quality measure.",
        "t": "A high rank can still be a weak project."
      }
    ],
    "blocks": [
      {
        "h": "How rank is calculated",
        "p": [
          "Data sites sort tokens by market capitalisation: price multiplied by the reported circulating supply. The rank changes constantly with price and supply. A new listing with a small float and a high price can land at a high rank, while a large mature token with a low price may be lower."
        ],
        "table": {
          "head": [
            "Rank change driver",
            "Effect"
          ],
          "rows": [
            [
              "Price rise",
              "Rank improves"
            ],
            [
              "Circulating supply increase",
              "Rank can improve if the price holds"
            ],
            [
              "Unlock or inflation",
              "Rank may fall or dilute"
            ],
            [
              "Data correction",
              "A supply fix can move the rank sharply"
            ],
            [
              "New listing with a tiny float",
              "Can rank high with little liquidity"
            ]
          ]
        }
      },
      {
        "h": "Why projects care",
        "p": [
          "Many users and journalists look at the first page of a data site or a filter for the top hundred tokens. Being on those lists brings search traffic, exchange interest and potential buyers. A ranking upgrade can also make a token appear in wallet default watchlists."
        ]
      },
      {
        "h": "The risks of chasing rank",
        "p": [
          "Chasing rank by inflating the reported supply or the price hurts trust. A higher rank can attract scrutiny, and a drop after a large unlock can be a negative news story. Focus on liquidity, real volume and a verifiable supply rather than on a position in a list."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does market cap rank affect a token's visibility?",
        "a": "Market cap rank places a token among all tracked assets by reported market capitalisation. A higher rank (a lower number) puts the token on more default lists, screeners and news stories, which can bring more trader attention. Rank depends on price and circulating supply, so a supply change or a price move can change it without any change in the project. Rank is a visibility measure, not a measure of quality."
      },
      {
        "q": "Is a top 100 token safer?",
        "a": "No. Rank measures size by price and reported supply. Many top-ranked tokens are still volatile or poorly governed."
      },
      {
        "q": "Can a project lose rank in a day?",
        "a": "Yes, a large price move or a supply reclassification by a data site can move the rank sharply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-gmx-v2-borrowing-fee-price-impact.html",
        "t": "What is GMX's borrowing fee, and how does price impact affect a GMX perp position?",
        "d": "On GMX V2 the borrowing fee accrues per second on open positions, charged only to the side with the larger open interest and calculated…"
      },
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation…"
      },
      {
        "h": "/qa/solana-kamino-lend-borrow-capacity-exceeded.html",
        "t": "Why can't I borrow on Kamino Lend even with enough collateral?",
        "d": "Kamino Lend (KLend) limits a borrow by the collateral's loan-to-value, the reserve's borrow cap and available liquidity, and the…"
      }
    ]
  },
  {
    "slug": "crypto-listing-liquidity-criteria-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "What liquidity does an exchange require before listing a token?",
    "shortQ": "Exchanges want to see that the token already trades with real liquidity on another venue, usually a DEX or a smaller exchange. They look at the daily volume, the depth and the spread, the number of holders and whether the trades look organic. A token with no market or with volume only from wash trading is unlikely to pass. A market-making commitment on the new exchange may be part of the listing.",
    "title": "Exchange Listing: Liquidity Criteria and Proof | AutoCat",
    "desc": "Exchanges want to see that the token already trades with real liquidity on another venue, usually a DEX or a smaller exchange.",
    "keywords": "crypto listing liquidity criteria exchange, listing exchange, liquidity exchange require",
    "lede": "An exchange wants to know the token can trade without its own market making alone. Existing real liquidity is the best proof.",
    "short": [
      {
        "b": "Existing liquidity.",
        "t": "A live DEX or exchange market with depth. An exchange wants to know the token can trade without its own market making alone."
      },
      {
        "b": "Organic volume.",
        "t": "Trades from many users, not self-dealing."
      },
      {
        "b": "Holder and community.",
        "t": "A real user base supports the listing."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange measures",
        "p": [
          "An exchange's listing committee wants to see a market that works. It will look at the daily volume on the token's existing pairs, the liquidity in the main pool, the bid-ask spread, the number of holders and the growth of the community. A token that has been trading on a DEX for months with steady volume has a stronger case than one with no market."
        ],
        "table": {
          "head": [
            "Metric",
            "What the exchange wants"
          ],
          "rows": [
            [
              "Daily volume",
              "Consistent organic volume over weeks"
            ],
            [
              "Pool depth",
              "Enough liquidity for normal trades"
            ],
            [
              "Spread",
              "A reasonable bid-ask spread"
            ],
            [
              "Holders",
              "A growing number of real holders"
            ],
            [
              "Volume quality",
              "No wash trading or self-dealing"
            ],
            [
              "Market history",
              "Stable trading over time"
            ]
          ]
        }
      },
      {
        "h": "What evidence to submit",
        "p": [
          "Provide the pair addresses and the volume from a data site, the holder distribution and the top pools. A market-making report or an independent audit of the volume can help. If the token is new, a DEX launch with a locked pool is often the first step."
        ]
      },
      {
        "h": "Avoiding the wash-trade trap",
        "p": [
          "Volume from trades between wallets controlled by the team is wash trading and does not count as real liquidity. Exchanges and data sites can detect it from the counterparties and timing. Building genuine users and liquidity is slower but more credible."
        ]
      }
    ],
    "faq": [
      {
        "q": "What liquidity does an exchange require before listing a token?",
        "a": "Exchanges want to see that the token already trades with real liquidity on another venue, usually a DEX or a smaller exchange. They look at the daily volume, the depth and the spread, the number of holders and whether the trades look organic. A token with no market or with volume only from wash trading is unlikely to pass. A market-making commitment on the new exchange may be part of the listing."
      },
      {
        "q": "Can a token be listed with zero volume?",
        "a": "Some exchanges list new tokens after a launchpool or a primary market, but most want at least a live market. A DEX pair is usually the minimum."
      },
      {
        "q": "Does the exchange check on-chain trades?",
        "a": "Analytics can detect wash trading and self-trades. Exchanges increasingly review on-chain activity as part of due diligence."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-exchange-halted-withdrawals.html",
        "t": "An exchange has halted withdrawals — what should I do right now?",
        "d": "When an exchange stops withdrawals, confirm it on the official status page and read the scope — one network paused is routine maintenance…"
      },
      {
        "h": "/qa/crypto-exchops-redotpay-card-kyc-recharge.html",
        "t": "How does a RedotPay crypto card work, and why does it require KYC?",
        "d": "RedotPay issues Visa cards funded by crypto: you complete KYC with an ID and selfie, then top up the card with supported crypto such as…"
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Which cost-basis method does Korea require for crypto?",
        "d": "Korea uses the total average cost method for virtual assets: the acquisition cost of a transfer is the average cost of all units of that…"
      }
    ]
  },
  {
    "slug": "crypto-listing-exchange-custody-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How does an exchange store and list a token?",
    "shortQ": "When an exchange lists a token it sets up deposit and withdrawal addresses in its custody system, often a hot wallet and a cold vault, and integrates the token's contract, decimals and confirmation rules. Deposits are credited after the required confirmations and withdrawals are signed from the custody system. The exchange must monitor the chain for forks, upgrades and contract migrations and hold the keys securely.",
    "title": "How Exchanges Custody and Integrate a Listed Token | AutoCat",
    "desc": "When an exchange lists a token it sets up deposit and withdrawal addresses in its custody system, often a hot wallet and a cold vault, and integrates the token's contract, decimals and confirmation…",
    "keywords": "crypto listing exchange custody token, listing exchange, exchange store list",
    "lede": "Listing a token means integrating its chain into the exchange's custody system: addresses, confirmations, balances and cold storage.",
    "short": [
      {
        "b": "Deposit addresses.",
        "t": "Generated per customer or per account. Listing a token means integrating its chain into the exchange's custody system: addresses, confirmations, balances and cold storage."
      },
      {
        "b": "Confirmations.",
        "t": "Credited after the chain's block requirement."
      },
      {
        "b": "Cold storage and monitoring.",
        "t": "Most balances offline, with chain updates watched."
      }
    ],
    "blocks": [
      {
        "h": "The integration steps",
        "p": [
          "When an exchange lists an ERC-20 or SPL token, its engineering team adds the chain and the token contract to the custody system. It configures the deposit address generation, the decimals, the minimum deposit, the confirmation requirement and the fee. The exchange tests deposits and withdrawals before enabling trading."
        ],
        "table": {
          "head": [
            "Custody element",
            "What the exchange sets up"
          ],
          "rows": [
            [
              "Deposit address",
              "Per customer or shared address with a tag"
            ],
            [
              "Confirmations",
              "Chain-specific block count"
            ],
            [
              "Minimum deposit",
              "Avoids dust credits"
            ],
            [
              "Withdrawal fee",
              "Network fee plus exchange fee"
            ],
            [
              "Cold storage",
              "Majority of funds offline"
            ],
            [
              "Monitoring",
              "Node, balance reconciliation and alerts"
            ]
          ]
        }
      },
      {
        "h": "How deposits and withdrawals work",
        "p": [
          "Customer deposits go to an exchange address and are credited to the internal ledger after the configured confirmations. Most funds are then moved to cold storage. Withdrawals are signed by the exchange's custody signers and broadcast. The exchange must handle chain upgrades, forks and any token migration."
        ]
      },
      {
        "h": "What the project must support",
        "p": [
          "A project should give the exchange the correct contract, decimals and explorer, a technical contact and a migration plan. If a contract can change its fee or freeze balances, tell the exchange in advance. A surprise upgrade or a token swap can leave deposits stuck and users angry."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an exchange store and list a token?",
        "a": "When an exchange lists a token it sets up deposit and withdrawal addresses in its custody system, often a hot wallet and a cold vault, and integrates the token's contract, decimals and confirmation rules. Deposits are credited after the required confirmations and withdrawals are signed from the custody system. The exchange must monitor the chain for forks, upgrades and contract migrations and hold the keys securely."
      },
      {
        "q": "Why does the exchange require a memo for some tokens?",
        "a": "On chains with a shared address for many users, a memo or tag tells the exchange which account to credit. Omitting it can leave the deposit uncredited until support resolves it."
      },
      {
        "q": "What happens when the token contract is migrated?",
        "a": "The exchange must swap its custody to the new contract and may pause deposits and withdrawals. The project should coordinate the migration date."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        "t": "How does a Merkle-tree airdrop let me claim without a list on-chain?",
        "d": "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      },
      {
        "h": "/qa/crypto-htx-kyc-level-withdraw-limit.html",
        "t": "Why does HTX limit my withdrawal because of my KYC verification level?",
        "d": "HTX sets daily withdrawal caps by verification tier: a basic or unverified account can withdraw only a small daily amount in crypto, and…"
      }
    ]
  },
  {
    "slug": "crypto-listing-staking-integration-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do I get my token supported for staking on an exchange?",
    "shortQ": "To get a staking product on an exchange, the token must have a native staking or reward mechanism the exchange can operate, and the project must provide the validator or staking documentation, the reward calculation and the unbonding rules. The exchange's earn team then reviews the yield, the risk and the liquidity. An exchange may run its own validator or delegate to a partner, and it keeps a share of the rewards.",
    "title": "Token Staking Integration on Exchanges | AutoCat",
    "desc": "To get a staking product on an exchange, the token must have a native staking or reward mechanism the exchange can operate, and the project must provide the validator or staking documentation, the…",
    "keywords": "crypto listing staking integration exchange, listing exchange, token supported staking",
    "lede": "Staking integration is an earn product review. The exchange needs a clear reward source, a safe staking path and a customer-friendly yield.",
    "short": [
      {
        "b": "Native staking or rewards.",
        "t": "The chain or contract must support it. Staking integration is an earn product review."
      },
      {
        "b": "Clear reward and lockup.",
        "t": "How rewards accrue and how long funds are locked."
      },
      {
        "b": "Exchange share.",
        "t": "The venue keeps part of the yield."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange's earn team needs",
        "p": [
          "For a proof-of-stake chain, the exchange needs to know the validator setup, the warmup and cooldown periods, the slashing rules and the reward rate. It may run its own validator or delegate through a staking provider. The earn team also needs the contract or staking addresses and a test environment."
        ],
        "table": {
          "head": [
            "Earn product",
            "What the exchange needs"
          ],
          "rows": [
            [
              "Native staking",
              "Validator or staking provider, commission and unbonding"
            ],
            [
              "Liquid staking",
              "LST contract and liquidity"
            ],
            [
              "Lending or flexible earn",
              "Counterparty and liquidity"
            ],
            [
              "Fixed-term earn",
              "Lockup terms and reward source"
            ],
            [
              "Promotional yield",
              "Budget for the extra yield"
            ]
          ]
        }
      },
      {
        "h": "How the yield is split",
        "p": [
          "The exchange typically takes a commission or keeps a share of the staking rewards. It publishes an estimated APR and the redemption timing. Some exchanges offer flexible staking with instant redemption, while others lock the assets for the unbonding period."
        ]
      },
      {
        "h": "Risks the exchange reviews",
        "p": [
          "The review covers slashing risk, the validator's reliability, the token's liquidity and the regulatory status of the reward. A staking token with a high inflation or an illiquid token may be rejected. Provide an audit, a slashing history and a clear reward formula."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get my token supported for staking on an exchange?",
        "a": "To get a staking product on an exchange, the token must have a native staking or reward mechanism the exchange can operate, and the project must provide the validator or staking documentation, the reward calculation and the unbonding rules. The exchange's earn team then reviews the yield, the risk and the liquidity. An exchange may run its own validator or delegate to a partner, and it keeps a share of the rewards."
      },
      {
        "q": "Does staking on an exchange mean I can withdraw anytime?",
        "a": "Depends on the product. Flexible staking may allow withdrawal but with a lower yield; fixed or native staking may keep the funds locked for the unbonding period."
      },
      {
        "q": "Can a project pay an exchange to add a staking product?",
        "a": "Some exchanges accept a promotional budget or a reward share, but the product still needs a real yield source and a technical review."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-staking-reward-tax.html",
        "t": "How are staking rewards treated under Korea's crypto tax plan?",
        "d": "Korea's detailed rules for staking rewards are still being finalized as part of the virtual asset tax enforcement decree. Likely treatment…"
      },
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-coinone-kakao-bank-limit-krw.html",
        "t": "Why is there a KakaoBank KRW deposit or withdrawal limit on Coinone, and how do I lift it?",
        "d": "Coinone partners with KakaoBank for real-name KRW accounts, and a new or lightly verified account has a daily deposit and withdrawal cap…"
      }
    ]
  },
  {
    "slug": "crypto-listing-exchange-wallet-integration",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do exchanges integrate a new chain or token?",
    "shortQ": "An exchange integration requires a stable node or RPC provider, the chain's address format, the block explorer, the confirmation rules, the fee mechanics and the token contract or mint. The exchange tests deposits, withdrawals, confirmations and any chain-specific features like memos, token accounts or gas tokens. A new chain with little tooling or a recent code change takes longer and may be declined.",
    "title": "Integrating a New Chain or Token With Exchanges | AutoCat",
    "desc": "An exchange integration requires a stable node or RPC provider, the chain's address format, the block explorer, the confirmation rules, the fee mechanics and the token contract or mint.",
    "keywords": "crypto listing exchange wallet integration, listing exchange, exchanges integrate chain",
    "lede": "Integrating a token means the exchange's custody and settlement systems can see its chain reliably. The technical burden is on the chain and the project.",
    "short": [
      {
        "b": "Node and explorer.",
        "t": "The exchange needs reliable access to the chain. Integrating a token means the exchange's custody and settlement systems can see its chain reliably."
      },
      {
        "b": "Addresses, fees and confirmations.",
        "t": "Its systems must parse the chain correctly."
      },
      {
        "b": "Testing.",
        "t": "Deposits and withdrawals are tested before listing."
      }
    ],
    "blocks": [
      {
        "h": "The technical requirements",
        "p": [
          "The exchange runs or rents nodes for the chain, or uses a provider. It needs the address format, a block explorer to monitor, the confirmation requirement and the fee model. For tokens, it needs the contract address, the decimals and the standard used, such as ERC-20 or SPL."
        ],
        "table": {
          "head": [
            "Integration item",
            "What the exchange needs"
          ],
          "rows": [
            [
              "Node/RPC",
              "Stable endpoint and failover"
            ],
            [
              "Explorer",
              "Block and transaction lookup"
            ],
            [
              "Address format",
              "The chain's native format"
            ],
            [
              "Confirmations",
              "Blocks or slots to finality"
            ],
            [
              "Fee",
              "Native gas or a token fee"
            ],
            [
              "Token details",
              "Contract, decimals and standard"
            ]
          ]
        }
      },
      {
        "h": "Chain-specific complications",
        "p": [
          "Complications include chains that use a non-EVM virtual machine, tokens with a transfer fee, rebasing tokens, chains that require a memo, and smart-contract wallets. A chain that recently changed its code or has no stable API may be put on hold until the tooling is mature."
        ]
      },
      {
        "h": "What the project can do to speed it up",
        "p": [
          "The project can help by providing a technical contact, a node or RPC provider, a testnet and a clear integration guide. A token with an unusual feature should document how deposits and withdrawals behave, so the exchange can configure its system before launch."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do exchanges integrate a new chain or token?",
        "a": "An exchange integration requires a stable node or RPC provider, the chain's address format, the block explorer, the confirmation rules, the fee mechanics and the token contract or mint. The exchange tests deposits, withdrawals, confirmations and any chain-specific features like memos, token accounts or gas tokens. A new chain with little tooling or a recent code change takes longer and may be declined."
      },
      {
        "q": "Why does an exchange take so long to list a new chain?",
        "a": "The custody and wallet systems must be built and tested for address generation, deposits, withdrawals and fees. A new chain with less tooling takes longer."
      },
      {
        "q": "Does a token with a transfer fee make listing harder?",
        "a": "Yes. The exchange must credit the amount actually received and handle fees in withdrawals, so it needs extra configuration and testing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exchops-binance-2010-new-order-rejected.html",
        "t": "How do I read the real reason behind Binance -2010 NEW_ORDER_REJECTED?",
        "d": "Binance -2010 NEW_ORDER_REJECTED is a generic wrapper; the actual reason is in the response message field, such as 'Account has…"
      },
      {
        "h": "/qa/crypto-tax-us-state-tax-new-york.html",
        "t": "Do US states tax crypto separately, like New York?",
        "d": "Yes. Most states with income tax tax crypto gains as ordinary income or capital gains under state rules, and state rules differ widely…"
      },
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      }
    ]
  },
  {
    "slug": "crypto-listing-cex-api-market-data",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do exchanges add my token to their market data API?",
    "shortQ": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the lot size and the status. The project does not usually need to do anything beyond the listing, but it should confirm that the pair is active, the ticker is correct and the data feeds show it. If a data site is missing the market, report it with the exchange's API symbol.",
    "title": "Exchange API Market Data for a New Listing | AutoCat",
    "desc": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the lot size and the status.",
    "keywords": "crypto listing cex api market data, listing exchange, exchanges token market",
    "lede": "The exchange API exposes the market after listing. Data sites pick it up from the exchange's public feeds.",
    "short": [
      {
        "b": "Symbols API.",
        "t": "The pair appears with the tick, lot and status. The exchange API exposes the market after listing."
      },
      {
        "b": "Public feeds.",
        "t": "Price and order book streams show the market."
      },
      {
        "b": "Data sites follow.",
        "t": "They index the exchange API."
      }
    ],
    "blocks": [
      {
        "h": "What the exchange publishes",
        "p": [
          "An exchange's market data API lists every trading pair with fields such as the symbol, the base and quote asset, the tick size, the minimum order and the status. When a new pair is enabled, it appears in the symbols endpoint and the order book and trade streams."
        ],
        "table": {
          "head": [
            "API endpoint",
            "What it shows"
          ],
          "rows": [
            [
              "Exchange info / instruments",
              "Symbol, tick, lot and status"
            ],
            [
              "Ticker / price",
              "Last price and 24h stats"
            ],
            [
              "Order book",
              "Depth and spread"
            ],
            [
              "Trades",
              "Recent executions"
            ],
            [
              "Market status",
              "Online, paused or delisted"
            ]
          ]
        }
      },
      {
        "h": "What the project should check",
        "p": [
          "The project should check that the ticker is right, the pair is live, the price and volume are showing, and the exchange's public page is reachable. A data site that relies on the exchange API usually picks up the market within hours, but the listing page may need an update."
        ]
      },
      {
        "h": "When the market data is missing",
        "p": [
          "If the pair is missing on a data site, report it with the exchange name, the exact symbol, the exchange URL and a screenshot. A privacy coin or a renamed token may need a mapping. The exchange's listing team is the first point of contact for an API issue."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do exchanges add my token to their market data API?",
        "a": "Once trading starts, the exchange publishes the new market through its symbols or instruments API with the pair name, the tick size, the lot size and the status. The project does not usually need to do anything beyond the listing, but it should confirm that the pair is active, the ticker is correct and the data feeds show it. If a data site is missing the market, report it with the exchange's API symbol."
      },
      {
        "q": "Why is my new market missing on a data site?",
        "a": "The site may still be indexing or may use a different symbol mapping. Report the exchange and the exact API symbol."
      },
      {
        "q": "Can I change the trading pair after listing?",
        "a": "The exchange controls the pairs. A new quote currency is a new market and needs the exchange's agreement."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
        "t": "Is a fresh wallet funded from an exchange withdrawal flagged as sybil?",
        "d": "Not by itself — millions of real users create a new wallet and withdraw from an exchange. It becomes a sybil signal when many fresh…"
      },
      {
        "h": "/qa/crypto-exchops-okx-50101-apikey-environment-mismatch.html",
        "t": "What does OKX 50101 API key does not match environment mean?",
        "d": "OKX 50101 means the API key was created in a different environment than the one you are calling: for example a demo trading key used on…"
      }
    ]
  },
  {
    "slug": "crypto-listing-trading-competition-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "Are exchange trading competitions worth joining?",
    "shortQ": "A trading competition can bring volume and new users to a new listing, but the volume may be temporary and some of it can be wash trading by bots. The project pays a prize pool or a trading fee rebate in tokens. Before joining, check who funds the prizes, the rules against self-trading and whether the exchange will report the volume cleanly. Use a competition as marketing, not as proof of real demand.",
    "title": "Exchange Trading Competitions: Pros and Cons | AutoCat",
    "desc": "A trading competition can bring volume and new users to a new listing, but the volume may be temporary and some of it can be wash trading by bots.",
    "keywords": "crypto listing trading competition exchange, listing exchange, exchange trading competitions",
    "lede": "A trading competition buys activity for a short period. It can help visibility, but the volume may disappear when the prizes stop.",
    "short": [
      {
        "b": "Prizes bring traders.",
        "t": "The pool is funded by the project or the exchange. A trading competition buys activity for a short period."
      },
      {
        "b": "Volume can be temporary.",
        "t": "Traders leave when the reward ends."
      },
      {
        "b": "Watch for wash trading.",
        "t": "Bots may trade with the project's tokens."
      }
    ],
    "blocks": [
      {
        "h": "How a competition works",
        "p": [
          "An exchange trading competition ranks users by trading volume or profit for a set period and pays prizes from a pool. The project often funds the token prizes or a fee rebate. The exchange handles the rules and the leaderboard."
        ],
        "table": {
          "head": [
            "Competition term",
            "What to check"
          ],
          "rows": [
            [
              "Prize pool",
              "Who funds it and in which token"
            ],
            [
              "Eligibility",
              "KYC, minimum volume and countries"
            ],
            [
              "Anti-abuse",
              "Wash trading and self-trading rules"
            ],
            [
              "Duration",
              "Short event or a long campaign"
            ],
            [
              "Fee rebates",
              "Any extra cost to the project"
            ]
          ]
        }
      },
      {
        "h": "The costs and the benefits",
        "p": [
          "The benefit is visibility, a burst of volume and a reason for new users to try the token. The cost is the prize pool and the risk that the trading is self-dealing. Some exchanges exclude flagged wash trading, but the project should set clear rules."
        ]
      },
      {
        "h": "How to protect the project",
        "p": [
          "Check the prize budget, the eligibility and the anti-abuse rules. Do not count the competition volume as organic demand. Use the event to introduce the project's product and keep the community, not as the only reason to trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are exchange trading competitions worth joining?",
        "a": "A trading competition can bring volume and new users to a new listing, but the volume may be temporary and some of it can be wash trading by bots. The project pays a prize pool or a trading fee rebate in tokens. Before joining, check who funds the prizes, the rules against self-trading and whether the exchange will report the volume cleanly. Use a competition as marketing, not as proof of real demand."
      },
      {
        "q": "Can a trading competition be wash trading?",
        "a": "If users trade between their own accounts to win, yes. Exchanges include anti-abuse rules, but the project should review the leaderboard and the flow."
      },
      {
        "q": "Is a competition better than a listing campaign?",
        "a": "It depends on the goal. A competition drives volume; an airdrop or content campaign may build holders. Many projects use both in small amounts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-upbit-market-order-amount-limit.html",
        "t": "Why does Upbit reject an order for being below the minimum amount or off the tick size?",
        "d": "Upbit sets a minimum order value for each market, a tick size that changes with the price band, and limits on the amount allowed per…"
      },
      {
        "h": "/qa/crypto-upbit-krw-deposit-account-name-mismatch.html",
        "t": "Why can't I deposit or withdraw KRW on Upbit because of the bank account name?",
        "d": "Upbit's KRW deposits and withdrawals only work through the single virtual bank account issued to you in your verified legal name, so a…"
      }
    ]
  },
  {
    "slug": "crypto-listing-binance-launchpool-earn",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do projects join Binance Launchpool or a similar earn campaign?",
    "shortQ": "Binance Launchpool is a new-token farming campaign on Binance where users stake BNB or other assets to earn the project's token. To join, a project goes through Binance's listing or Launchpool application, provides the token and the allocation for rewards, and agrees to the campaign terms. Binance handles the pool, the schedule and the listing. Not every listing gets a Launchpool, and the terms are private.",
    "title": "Binance Launchpool and Exchange Earn Campaigns | AutoCat",
    "desc": "Binance Launchpool is a new-token farming campaign on Binance where users stake BNB or other assets to earn the project's token.",
    "keywords": "crypto listing binance launchpool earn, listing exchange, projects join binance",
    "lede": "A Launchpool is an exchange-run distribution campaign. The project gives tokens; the exchange gives its users a way to farm them.",
    "short": [
      {
        "b": "Project provides tokens.",
        "t": "Rewards are paid from a project allocation. A Launchpool is an exchange-run distribution campaign."
      },
      {
        "b": "Users stake BNB or stablecoins.",
        "t": "The exchange runs the farming pools."
      },
      {
        "b": "Listing usually follows.",
        "t": "The token is listed after or during the campaign."
      }
    ],
    "blocks": [
      {
        "h": "What a Launchpool provides",
        "p": [
          "In a Binance Launchpool, users stake BNB, FDUSD or another supported asset into a pool and farm the new token over a set period. The project allocates a share of its token supply to the pools. When the campaign ends, the token usually opens for trading with a listing announcement."
        ],
        "table": {
          "head": [
            "Exchange program",
            "Mechanism"
          ],
          "rows": [
            [
              "Binance Launchpool",
              "Stake BNB or stablecoins, farm the new token"
            ],
            [
              "Binance Megadrop",
              "Lock BNB, complete tasks, receive the token"
            ],
            [
              "Launchpad sale",
              "Buy the token at a set price in a subscription"
            ],
            [
              "Earn campaign",
              "Stake the listed token for rewards"
            ],
            [
              "Trading competition",
              "Trade volume to share a prize pool"
            ]
          ]
        }
      },
      {
        "h": "What the project gives up",
        "p": [
          "The project gives up a token allocation and accepts the campaign terms, including the schedule, the eligible assets and the countries. The benefit is a large distribution to Binance users and attention from a top exchange. A Launchpool is not guaranteed for every listing; it depends on the exchange's selection."
        ]
      },
      {
        "h": "Other earn campaigns",
        "p": [
          "Other exchanges run similar programs: Launchpools, Launchpad sales, Megadrop, HODLer airdrops or earn campaigns. Each has its own terms. Read the terms and the token allocation before signing; a large allocation can be a significant part of the float."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do projects join Binance Launchpool or a similar earn campaign?",
        "a": "Binance Launchpool is a new-token farming campaign on Binance where users stake BNB or other assets to earn the project's token. To join, a project goes through Binance's listing or Launchpool application, provides the token and the allocation for rewards, and agrees to the campaign terms. Binance handles the pool, the schedule and the listing. Not every listing gets a Launchpool, and the terms are private."
      },
      {
        "q": "Does a project pay Binance to join a Launchpool?",
        "a": "The terms are not public and vary. The project provides the token allocation and may have other obligations, but paying a third-party agent is not the route."
      },
      {
        "q": "Are Launchpool tokens sold at listing?",
        "a": "Farmers receive the token and may sell at listing. That is a source of selling pressure, so the campaign schedule matters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-earn-locked-staking-early-redeem.html",
        "t": "Why can I not redeem my Binance Earn locked staking early, and when does it unlock?",
        "d": "Binance Simple Earn 'Locked' products commit the asset for a fixed term and normally cannot be redeemed before maturity; only 'Flexible'…"
      },
      {
        "h": "/qa/crypto-airdrop-binance-launchpool-megadrop-rules.html",
        "t": "How do Binance Launchpool and Megadrop airdrops work?",
        "d": "Launchpool lets users stake designated assets — usually BNB, FDUSD or USDT — into a pool for a farming period and share the new token's…"
      },
      {
        "h": "/qa/sql-left-join-filter-where-becomes-inner.html",
        "t": "Why does a LEFT JOIN drop rows as soon as I filter in WHERE?",
        "d": "Why a WHERE filter turns a LEFT JOIN into an inner join"
      }
    ]
  },
  {
    "slug": "crypto-listing-token-symbol-change",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "Can I change my token's ticker after listing?",
    "shortQ": "A ticker change after listing is possible but disruptive. The token contract has no standard function to rename a symbol, so the project usually deploys a new contract or asks each exchange and data site to update its display. Exchanges may require the new contract and a migration for deposits and withdrawals. A ticker change needs a clear announcement, a mapping on the data sites and coordination with every venue.",
    "title": "Changing a Token Ticker After Listing | AutoCat",
    "desc": "A ticker change after listing is possible but disruptive. The token contract has no standard function to rename a symbol, so the project usually deploys a new contract or asks each exchange and data…",
    "keywords": "crypto listing token symbol change, listing exchange, change token ticker",
    "lede": "A ticker is display data on venues, not a switch in the token. Changing it touches every exchange, wallet, data site and user wallet.",
    "short": [
      {
        "b": "The contract doesn't rename itself.",
        "t": "A ticker is display metadata and venue config. A ticker is display data on venues, not a switch in the token."
      },
      {
        "b": "Each venue must update.",
        "t": "Exchanges and data sites change separately."
      },
      {
        "b": "Users may need a migration.",
        "t": "A new contract means a swap."
      }
    ],
    "blocks": [
      {
        "h": "Why a ticker change is hard",
        "p": [
          "An ERC-20 or SPL token's symbol is recorded in the contract or the metadata. Some contracts allow an update of the metadata, but most do not. Even if the contract can change, every exchange, wallet and data site keeps its own display name and will continue showing the old one until updated."
        ],
        "table": {
          "head": [
            "Route",
            "Effort",
            "Risk"
          ],
          "rows": [
            [
              "Display update only",
              "Contact venues and data sites",
              "Medium; old symbol may persist"
            ],
            [
              "New contract migration",
              "Swap, new listings, snapshot",
              "High; needs full coordination"
            ],
            [
              "Contract metadata update",
              "Some contracts support it",
              "Low if supported, but venues still need updates"
            ]
          ]
        }
      },
      {
        "h": "The two routes",
        "p": [
          "The project can keep the same contract and request display updates, or deploy a new contract and migrate holders. The second route is cleaner for the token's identity but needs a swap, a new listing on the exchanges and a snapshot of the holders. It is much more expensive and risky."
        ]
      },
      {
        "h": "The checklist",
        "p": [
          "For a display-only change, contact each exchange listing team and data provider with the new symbol, the old symbol, the contract and an official announcement. Keep a mapping on the website so users can follow the token. Do not create a second token with the old ticker unless the project intends to abandon it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I change my token's ticker after listing?",
        "a": "A ticker change after listing is possible but disruptive. The token contract has no standard function to rename a symbol, so the project usually deploys a new contract or asks each exchange and data site to update its display. Exchanges may require the new contract and a migration for deposits and withdrawals. A ticker change needs a clear announcement, a mapping on the data sites and coordination with every venue."
      },
      {
        "q": "Can a ticker be changed on the blockchain itself?",
        "a": "A contract can be upgraded or replaced to use a different symbol, but an immutable contract cannot. Even then, each venue displays its own symbol."
      },
      {
        "q": "Will users see the new ticker immediately?",
        "a": "No. Each platform updates on its own schedule. Expect a period with both tickers unless you coordinate the date."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-update-name-after-listing.html",
        "t": "Can I change my SPL token name after it is listed on exchanges?",
        "d": "Technically yes if the metadata is still mutable and you hold the update authority: update the name and symbol fields or the metadata URI…"
      },
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "Who can change my SPL token's name, symbol or logo, and how do I check the metadata update authority?",
        "d": "A token's name, symbol, logo URI and mutable flag live in its Metaplex Token Metadata account, and the update authority named there can…"
      },
      {
        "h": "/qa/solana-phantom-change-network-devnet.html",
        "t": "How do I switch Phantom between mainnet and devnet, and why do my balances disappear?",
        "d": "Settings → Developer Settings → Change Network switches Phantom to Solana devnet or testnet; those are separate chains, so the same wallet…"
      }
    ]
  },
  {
    "slug": "crypto-listing-wrapped-token-listing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How does a wrapped token get listed on an exchange?",
    "shortQ": "A wrapped token is a claim on an underlying asset held by a bridge or custodian, such as wETH, wBTC or a bridged USDC. An exchange can list the wrapped token as a separate market if its custody and chain support it, or it can support the bridge directly and accept the underlying. Exchanges check the wrap contract, the custodian, the redemption path and the proof of reserves before listing it.",
    "title": "Wrapped Token Exchange Listing: How It Works | AutoCat",
    "desc": "A wrapped token is a claim on an underlying asset held by a bridge or custodian, such as wETH, wBTC or a bridged USDC.",
    "keywords": "crypto listing wrapped token listing, listing exchange, wrapped token listed",
    "lede": "A wrapped token is a receipt for an asset held elsewhere. The exchange must trust the custodian and be able to burn or redeem the wrapper.",
    "short": [
      {
        "b": "Wrapped token is a claim.",
        "t": "One token represents an asset held by the custodian. A wrapped token is a receipt for an asset held elsewhere."
      },
      {
        "b": "Exchange checks the wrapper.",
        "t": "Contract, custodian and redemption path."
      },
      {
        "b": "Listing may be separate.",
        "t": "The wrapped token is its own market."
      }
    ],
    "blocks": [
      {
        "h": "What a wrapped token is",
        "p": [
          "A wrapped token such as wBTC or wstETH represents an underlying asset that is locked in a bridge, custodian or contract. The holder can unwrap it to get the underlying back if the custodian allows. The price usually tracks the underlying but can trade at a discount or premium."
        ],
        "table": {
          "head": [
            "Wrapped token",
            "Underlying custodian"
          ],
          "rows": [
            [
              "wBTC",
              "Custodian and merchant network"
            ],
            [
              "wstETH",
              "Lido staking contract"
            ],
            [
              "bridged USDC",
              "Circle CCTP or a bridge"
            ],
            [
              "Wrapped SOL",
              "Solana wrapped SOL program"
            ],
            [
              "Liquid staking token",
              "Staking protocol"
            ]
          ]
        }
      },
      {
        "h": "What the exchange reviews",
        "p": [
          "An exchange listing a wrapped token reviews the wrap contract, the custodian or bridge, the mint and burn authority, the reserve proof and the redemption process. It also checks whether the custodian is permissioned, whether redemptions can be paused and whether the wrapped token can be frozen."
        ]
      },
      {
        "h": "Risks users should know",
        "p": [
          "The risks are the custodian's solvency and security, a depeg if redemptions are blocked, and a smart-contract bug in the wrap. A depeg of a wrapped token can be larger than the underlying's move. Read who holds the collateral and what rights the token gives."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a wrapped token get listed on an exchange?",
        "a": "A wrapped token is a claim on an underlying asset held by a bridge or custodian, such as wETH, wBTC or a bridged USDC. An exchange can list the wrapped token as a separate market if its custody and chain support it, or it can support the bridge directly and accept the underlying. Exchanges check the wrap contract, the custodian, the redemption path and the proof of reserves before listing it."
      },
      {
        "q": "Is a wrapped token the same as the underlying?",
        "a": "No. It is a claim. Its value depends on the custodian's ability to redeem and the absence of a contract bug."
      },
      {
        "q": "Can a wrapped token be frozen?",
        "a": "If the contract has an admin with freeze power or the custodian can pause redemptions, yes. Read the contract and the custodian's terms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-wrapped-sol-tax.html",
        "t": "Is wrapping SOL into wSOL a taxable trade?",
        "d": "Wrapping SOL into wSOL is generally not a taxable trade in most tax frameworks, including US practice, because wSOL is a wrapped…"
      },
      {
        "h": "/qa/crypto-bridge-source-chain-confirmations.html",
        "t": "How many confirmations does a bridge wait for on the source chain before it releases funds?",
        "d": "Each bridge sets its own source-chain confirmation or finality rule: Wormhole Guardians wait for a consistency level that is usually…"
      },
      {
        "h": "/qa/crypto-cex-binance-kyc-reverification-required.html",
        "t": "Why is Binance asking me to verify my identity again?",
        "d": "Exchanges re-run identity checks when a document expires, when the account's name or details do not match the ID, after a risk review…"
      }
    ]
  },
  {
    "slug": "crypto-listing-contract-migration-exchange",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do I tell exchanges about a token contract migration?",
    "shortQ": "Before a contract migration, notify every exchange, wallet and data site in writing with the old and new contract addresses, the swap ratio, the snapshot date, the migration method and a technical contact. The exchange will pause deposits and withdrawals, update its wallet systems and usually execute the swap for its users. Announce the plan to the community and watch for scammers posting fake migration sites.",
    "title": "Telling Exchanges About a Token Contract Migration | AutoCat",
    "desc": "Before a contract migration, notify every exchange, wallet and data site in writing with the old and new contract addresses, the swap ratio, the snapshot date, the migration method and a technical…",
    "keywords": "crypto listing contract migration exchange, listing exchange, tell exchanges token",
    "lede": "A migration is a coordinated switch from one contract to another. Exchanges must pause deposits and map the old token to the new one on the snapshot.",
    "short": [
      {
        "b": "Notify in advance.",
        "t": "Every venue gets the addresses, ratio and dates. A migration is a coordinated switch from one contract to another."
      },
      {
        "b": "Exchanges pause and swap.",
        "t": "Deposits and withdrawals stop while the token is replaced."
      },
      {
        "b": "Beware fake migration sites.",
        "t": "Only the official announcement is safe."
      }
    ],
    "blocks": [
      {
        "h": "What the notice must include",
        "p": [
          "Send the exchange's listing team a written migration notice: the old contract, the new contract, the swap ratio, the snapshot date and block, the claim or airdrop method for self-custody holders, and the support contact. Include a link to the official announcement and a technical contact for the exchange's engineering team."
        ],
        "table": {
          "head": [
            "Notice field",
            "Example"
          ],
          "rows": [
            [
              "Old contract",
              "0x... old token"
            ],
            [
              "New contract",
              "0x... new token"
            ],
            [
              "Ratio",
              "1 old = 1 new, or 1:1000"
            ],
            [
              "Snapshot",
              "Block number and UTC time"
            ],
            [
              "Claim route",
              "Official site or automatic exchange swap"
            ],
            [
              "Deadline",
              "Old token support end date"
            ]
          ]
        }
      },
      {
        "h": "How exchanges handle it",
        "p": [
          "The exchange pauses deposits and withdrawals for the old token, takes a snapshot of user balances, swaps the old tokens for the new ones and re-enables the market. Some exchanges execute the migration for users automatically; others ask users to withdraw to self-custody and claim."
        ]
      },
      {
        "h": "Protecting users from scams",
        "p": [
          "Scammers target migrations with fake claim sites. The project should announce one official URL and verify any contract address. Do not send the exchange a last-minute change without a new notice. A rushed migration is the most common cause of stuck deposits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I tell exchanges about a token contract migration?",
        "a": "Before a contract migration, notify every exchange, wallet and data site in writing with the old and new contract addresses, the swap ratio, the snapshot date, the migration method and a technical contact. The exchange will pause deposits and withdrawals, update its wallet systems and usually execute the swap for its users. Announce the plan to the community and watch for scammers posting fake migration sites."
      },
      {
        "q": "Do exchanges automatically swap my tokens?",
        "a": "Most major exchanges do the swap for customer balances on their platform. Self-custody wallets need to use the official claim or swap site."
      },
      {
        "q": "How long should the migration notice be sent before the snapshot?",
        "a": "Give exchanges weeks, not days, to pause and test. A short notice can leave deposits stuck."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to…"
      },
      {
        "h": "/qa/crypto-portfolio-token-migration-tax.html",
        "t": "Is a token migration or swap like MATIC to POL taxable?",
        "d": "It depends on the migration and jurisdiction. A pure 1:1 redenomination that changes the ticker or contract without changing your economic…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers…"
      }
    ]
  },
  {
    "slug": "crypto-listing-exchange-token-swap-migration",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How does an exchange handle a token swap or migration?",
    "shortQ": "When a project migrates to a new contract, the exchange pauses the old deposit and withdrawal, takes a snapshot of the user's balance, credits the new token according to the published ratio and lists the new contract. Users usually do not need to do anything on the exchange, but they must withdraw or claim from self-custody before the old support ends. Watch for a fake swap page.",
    "title": "How Exchanges Handle a Token Swap | AutoCat",
    "desc": "When a project migrates to a new contract, the exchange pauses the old deposit and withdrawal, takes a snapshot of the user's balance, credits the new token according to the published ratio and…",
    "keywords": "crypto listing exchange token swap migration, listing exchange, exchange handle token",
    "lede": "On an exchange, a swap is mostly automatic. The user's job is to know the dates and to move self-custody tokens through the official route.",
    "short": [
      {
        "b": "Exchange handles its users.",
        "t": "It snapshots balances and credits the new token. On an exchange, a swap is mostly automatic."
      },
      {
        "b": "Self-custody users claim.",
        "t": "They use the official migration site or bridge."
      },
      {
        "b": "Dates and ratio matter.",
        "t": "The old token support ends on a deadline."
      }
    ],
    "blocks": [
      {
        "h": "The exchange's process",
        "p": [
          "The exchange announces the swap, pauses deposits and withdrawals of the old token, and takes a snapshot at a set time. It then credits the new token to each user's account at the published ratio. A new market may open for the new contract, or the trading symbol may be reused with the new contract."
        ],
        "table": {
          "head": [
            "Holder",
            "Action"
          ],
          "rows": [
            [
              "Exchange user",
              "Wait for the automatic credit; do not deposit old token after the pause"
            ],
            [
              "Self-custody wallet",
              "Use the official claim or swap tool"
            ],
            [
              "Old token on a Dex",
              "Swap or remove liquidity before support ends"
            ],
            [
              "Unclaimed airdrop",
              "Claim before the deadline"
            ]
          ]
        }
      },
      {
        "h": "What the user must do",
        "p": [
          "A user on the exchange usually does nothing except avoid depositing old tokens after the pause. A user who holds the token in a self-custody wallet needs to follow the project's official claim or swap instructions. The new token's contract should be verified on the explorer and linked from the project's official domain."
        ]
      },
      {
        "h": "Deadline and scam risks",
        "p": [
          "Track the deadline for old token support. A missed deadline on an exchange may mean the old deposit is not credited, and a missed claim window can leave the tokens unclaimed. Scammers often post a fake migration page in the replies; use only the official link."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an exchange handle a token swap or migration?",
        "a": "When a project migrates to a new contract, the exchange pauses the old deposit and withdrawal, takes a snapshot of the user's balance, credits the new token according to the published ratio and lists the new contract. Users usually do not need to do anything on the exchange, but they must withdraw or claim from self-custody before the old support ends. Watch for a fake swap page."
      },
      {
        "q": "Will my old token still be worth anything after a swap?",
        "a": "The old contract usually becomes worthless or unsupported. Its price may fall sharply; do not buy it hoping for a swap."
      },
      {
        "q": "What if the exchange does not announce the swap?",
        "a": "Contact the exchange's listing team with the migration notice. Until it announces a pause, avoid depositing old tokens there."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-token-migration-tax.html",
        "t": "Is a token migration or swap like MATIC to POL taxable?",
        "d": "It depends on the migration and jurisdiction. A pure 1:1 redenomination that changes the ticker or contract without changing your economic…"
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-trade-to-coin-swap.html",
        "t": "Is a coin-to-coin swap taxed in Korea?",
        "d": "Yes, once the virtual asset tax starts, exchanging one virtual asset for another is treated as a transfer and is taxable. The gain is…"
      },
      {
        "h": "/qa/crypto-exchops-okx-51001-instrument-not-found.html",
        "t": "What does OKX 51001 instrument ID does not exist mean?",
        "d": "OKX 51001 means the instId you sent is not a valid instrument on the endpoint or instrument type you called. OKX IDs are uppercase with…"
      }
    ]
  },
  {
    "slug": "crypto-listing-airdrop-exchange-distribution",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do I get an exchange to distribute an airdrop to its users?",
    "shortQ": "An exchange can distribute an airdrop to its users if the project reaches the exchange's listing or marketing team with the snapshot rule, the token allocation and the campaign terms. The exchange takes a snapshot of user balances at a set time, credits the airdrop and announces the event. Most exchanges do this only for listed tokens or as part of a listing or launch campaign, and they may charge a fee or take a share.",
    "title": "Exchange Airdrop Distribution for a Token | AutoCat",
    "desc": "An exchange can distribute an airdrop to its users if the project reaches the exchange's listing or marketing team with the snapshot rule, the token allocation and the campaign terms.",
    "keywords": "crypto listing airdrop exchange distribution, listing exchange, exchange distribute airdrop",
    "lede": "An exchange airdrop is a scheduled credit to its users. The exchange needs a snapshot rule, the tokens and a reason to announce it.",
    "short": [
      {
        "b": "Snapshot of users.",
        "t": "The exchange records balances at a set time. An exchange airdrop is a scheduled credit to its users."
      },
      {
        "b": "Project supplies the tokens.",
        "t": "The airdrop allocation is sent to the exchange."
      },
      {
        "b": "Usually tied to listing.",
        "t": "Often part of a launch or a marketing deal."
      }
    ],
    "blocks": [
      {
        "h": "How an exchange airdrop works",
        "p": [
          "The exchange announces an airdrop for holders of a token or for users who complete a task, takes a snapshot of the eligible balances at a certain block or time, and credits the new token to those accounts. The project sends the tokens to the exchange's distribution wallet before the credit date."
        ],
        "table": {
          "head": [
            "Item",
            "What the exchange needs"
          ],
          "rows": [
            [
              "Eligibility",
              "Holder balance or task rule"
            ],
            [
              "Snapshot",
              "Block or date and time"
            ],
            [
              "Allocation",
              "Total tokens and per-user formula"
            ],
            [
              "Funding",
              "Tokens sent before the credit"
            ],
            [
              "Announcement",
              "Dates and the claim process"
            ],
            [
              "Fee",
              "Any distribution or marketing charge"
            ]
          ]
        }
      },
      {
        "h": "What the project provides",
        "p": [
          "The project provides the snapshot rule, the eligibility criteria, the token contract, the total allocation and the marketing materials. The exchange handles the user side and may run a trading competition or a learn-and-earn campaign with it. Some exchanges charge a listing or distribution fee."
        ]
      },
      {
        "h": "Risks and alternatives",
        "p": [
          "An exchange distribution reaches many users but gives the exchange control over the timing and the eligible accounts. Users outside the exchange may need a self-custody claim. Publish the same snapshot rule for self-custody wallets so holders are not forced to move tokens to an exchange to qualify."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get an exchange to distribute an airdrop to its users?",
        "a": "An exchange can distribute an airdrop to its users if the project reaches the exchange's listing or marketing team with the snapshot rule, the token allocation and the campaign terms. The exchange takes a snapshot of user balances at a set time, credits the airdrop and announces the event. Most exchanges do this only for listed tokens or as part of a listing or launch campaign, and they may charge a fee or take a share."
      },
      {
        "q": "Do exchanges airdrop tokens that are not listed?",
        "a": "Some do during a listing or launch campaign. Most require the token to be listed or about to be listed."
      },
      {
        "q": "Do users pay tax on an exchange airdrop?",
        "a": "It depends on the country. Airdrop tokens may be income at the time of receipt or part of the cost basis. Users should record the date and value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-sybil-cluster-same-funding-source.html",
        "t": "Does funding many wallets from the same source flag them as sybil?",
        "d": "Yes. A shared funding source is the strongest clustering signal: if one address sends gas or tokens to dozens of wallets, or many wallets…"
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Is an airdrop taxable in Korea?",
        "d": "It depends on the facts and on final rules that are still being clarified. Free distributions without consideration can raise gift tax…"
      },
      {
        "h": "/qa/crypto-upbit-travel-rule-deposit-blocked.html",
        "t": "Why is my deposit to Upbit blocked by the Travel Rule?",
        "d": "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets"
      }
    ]
  },
  {
    "slug": "crypto-listing-exchange-decimals-wrong",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "Why does an exchange show the wrong number of decimals for my token?",
    "shortQ": "An exchange displays a token amount using the decimals it read from the contract or configured manually. If the decimals field is wrong, every balance and deposit appears off by a power of ten. On Ethereum, the decimals are a contract function or metadata field; on Solana, the mint account stores decimals. The exchange's listing team must correct its configuration and the data site must update its decimals field.",
    "title": "Exchange Decimals Wrong: Token Display Fix | AutoCat",
    "desc": "An exchange displays a token amount using the decimals it read from the contract or configured manually.",
    "keywords": "crypto listing exchange decimals wrong, listing exchange, exchange show wrong",
    "lede": "Decimals tell the system how to turn raw units into tokens. A wrong number multiplies every balance by ten or divides it.",
    "short": [
      {
        "b": "Decimals scale the amount.",
        "t": "Raw units divided by ten to the decimals. Decimals tell the system how to turn raw units into tokens."
      },
      {
        "b": "A wrong value is a power of ten.",
        "t": "Every balance and deposit looks wrong."
      },
      {
        "b": "Exchange config must be fixed.",
        "t": "The project should notify the listing team."
      }
    ],
    "blocks": [
      {
        "h": "Where decimals live",
        "p": [
          "ERC-20 tokens return decimals from a contract function, and most explorers read the value. Some tokens use 18 decimals, stablecoins often use 6, and other tokens vary. Solana mints store decimals in the mint account. Wallets and exchanges use this number to convert the raw balance to a human amount."
        ],
        "table": {
          "head": [
            "Chain",
            "Where decimals are stored"
          ],
          "rows": [
            [
              "Ethereum ERC-20",
              "decimals() function on the contract"
            ],
            [
              "Solana SPL",
              "Mint account decimals field"
            ],
            [
              "Token-2022",
              "Mint account decimals with extensions"
            ],
            [
              "Cosmos",
              "Denom metadata, often 6"
            ],
            [
              "Bitcoin",
              "8 decimals (satoshi)"
            ]
          ]
        }
      },
      {
        "h": "What a wrong setting looks like",
        "p": [
          "If an exchange sets the wrong value, a deposit of one token can appear as a million or as a tiny fraction. The exchange may credit the wrong amount or reject the deposit. Data sites can show a supply that is ten to the power wrong, which makes the market cap look impossible."
        ]
      },
      {
        "h": "How to fix it",
        "p": [
          "Send the exchange's listing team the contract address, the decimals value from the explorer and a test deposit and withdrawal. Ask it to correct the configuration and any pending credits. Check the data site listing and submit a correction with the explorer link."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does an exchange show the wrong number of decimals for my token?",
        "a": "An exchange displays a token amount using the decimals it read from the contract or configured manually. If the decimals field is wrong, every balance and deposit appears off by a power of ten. On Ethereum, the decimals are a contract function or metadata field; on Solana, the mint account stores decimals. The exchange's listing team must correct its configuration and the data site must update its decimals field."
      },
      {
        "q": "Can the decimals change after the token is deployed?",
        "a": "A standard token's decimals are fixed. Some upgradeable or admin contracts can change them, but doing so breaks integrations and should be announced."
      },
      {
        "q": "What happens to deposits made while the decimals are wrong?",
        "a": "The exchange may credit the wrong amount. Contact support with the transaction hash and the correct decimals; the exchange can adjust the internal balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-cex-withdrawal-address-invalid-contract.html",
        "t": "Why does the exchange say my withdrawal address is invalid for this token?",
        "d": "An exchange rejects a withdrawal address when it is the token's contract address instead of a wallet address, when the address belongs to…"
      },
      {
        "h": "/qa/crypto-exchops-bybit-card-available-balance-funding.html",
        "t": "Why does my Bybit card show less available balance than my account?",
        "d": "Bybit Card spends from your Funding Account (or the card's designated source balance), not from your Unified Trading Account or trading…"
      }
    ]
  },
  {
    "slug": "crypto-listing-deposit-address-generation",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How do exchanges generate deposit addresses for ERC-20 tokens?",
    "shortQ": "An exchange can generate a unique deposit address for each customer using its own key derivation (HD wallet) or use one shared address with a memo or tag. For ERC-20 tokens, the deposit address is the same Ethereum address as the customer's ETH address, and the exchange detects the token transfer to that address. Some exchanges share one token contract deposit address per customer and sweep the tokens to a hot wallet.",
    "title": "How Exchange Deposit Addresses Work for ERC-20 | AutoCat",
    "desc": "An exchange can generate a unique deposit address for each customer using its own key derivation (HD wallet) or use one shared address with a memo or tag.",
    "keywords": "crypto listing deposit address generation, listing exchange, exchanges generate deposit",
    "lede": "The deposit address is a wallet the exchange controls. For ERC-20 tokens it is the same address for ETH and all ERC-20 tokens on that network.",
    "short": [
      {
        "b": "Per-customer address.",
        "t": "Derived from the exchange's wallet seed. The deposit address is a wallet the exchange controls."
      },
      {
        "b": "Same address for ERC-20s.",
        "t": "The token contract differs, not the address."
      },
      {
        "b": "Sweeps to hot wallet.",
        "t": "Deposits are moved to an exchange hot wallet."
      }
    ],
    "blocks": [
      {
        "h": "Two address models",
        "p": [
          "Many exchanges use a hierarchical deterministic wallet to create a unique address for each customer. The private keys stay in custody, and the deposit address is controlled by the exchange. For ERC-20 tokens, the customer's ETH deposit address can also receive any ERC-20 token on Ethereum, and the exchange credits it after scanning the token's Transfer log."
        ],
        "table": {
          "head": [
            "Model",
            "How the deposit is matched"
          ],
          "rows": [
            [
              "Unique address per customer",
              "The address itself identifies the account"
            ],
            [
              "Shared address with memo/tag",
              "The memo or tag identifies the account"
            ],
            [
              "Smart-contract wallet exchange",
              "A contract address with internal accounting"
            ],
            [
              "Cross-chain token",
              "Only the specified network is supported"
            ]
          ]
        }
      },
      {
        "h": "Why sending the wrong network loses funds",
        "p": [
          "Other exchanges use one deposit address for all customers and a memo or tag to identify the account. This is common on chains such as Cosmos or for some exchanges' internal ledgers. A transfer without the tag may not be credited. The address model depends on the asset and the exchange."
        ]
      },
      {
        "h": "What the record shows",
        "p": [
          "A deposit address is only valid for the network it was generated for. Sending a token on a different chain with the same address format can lose the funds. The exchange explorer shows the customer's deposit address, the token contract and the sweep to the hot wallet."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do exchanges generate deposit addresses for ERC-20 tokens?",
        "a": "An exchange can generate a unique deposit address for each customer using its own key derivation (HD wallet) or use one shared address with a memo or tag. For ERC-20 tokens, the deposit address is the same Ethereum address as the customer's ETH address, and the exchange detects the token transfer to that address. Some exchanges share one token contract deposit address per customer and sweep the tokens to a hot wallet."
      },
      {
        "q": "Do I need a new deposit address for every token?",
        "a": "On Ethereum, one address can receive ETH and any ERC-20. On Solana, the wallet address is the same but the token account is different. Use the address the exchange shows for the asset and network."
      },
      {
        "q": "Why did an ERC-20 deposit not show up?",
        "a": "It may be below the minimum, waiting for confirmations, or sent on the wrong network. Check the transaction hash with the exchange support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-binance-deposit-address-changed.html",
        "t": "Why does Binance give me a new deposit address for the same coin?",
        "d": "On Binance a deposit address belongs to an asset and a network rather than being permanent for the account: some chains rotate addresses…"
      },
      {
        "h": "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html",
        "t": "Why can't I withdraw from Upbit right after my first deposit (24-hour limit)?",
        "d": "Upbit restricts KRW and crypto withdrawals for 24 hours after a first deposit or a change of bank account or device, as a fraud and…"
      },
      {
        "h": "/qa/crypto-scam-fake-kyc-deposit-unlock.html",
        "t": "A site says my account is frozen and I must deposit to complete KYC — is that real?",
        "d": "No: KYC identity verification is free on every legitimate exchange and is done inside the exchange's own app or website — a site or…"
      }
    ]
  },
  {
    "slug": "crypto-listing-minimum-confirmations",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How many confirmations do exchanges require before crediting a deposit?",
    "shortQ": "The number of confirmations depends on the chain and the exchange. Bitcoin usually needs two to six confirmations, Ethereum around 12 to 30 blocks, and Solana deposits are credited after the transaction is confirmed and the exchange's risk rules are met. The exchange sets the requirement to avoid a reorg or a double spend. A deposit is credited only after the confirmations and any internal review.",
    "title": "Exchange Deposit Confirmations: How Many Blocks? | AutoCat",
    "desc": "The number of confirmations depends on the chain and the exchange. Bitcoin usually needs two to six confirmations, Ethereum around 12 to 30 blocks, and Solana deposits are credited after the…",
    "keywords": "crypto listing minimum confirmations, listing exchange, many confirmations exchanges",
    "lede": "Confirmations are the exchange's protection against a chain reorganisation. The safer the chain's finality, the fewer blocks are typically needed.",
    "short": [
      {
        "b": "Chain-specific count.",
        "t": "Bitcoin, Ethereum and Solana have different risks. Confirmations are the exchange's protection against a chain reorganisation."
      },
      {
        "b": "Protects against a reorg.",
        "t": "A deposit can be reversed before finality."
      },
      {
        "b": "Credited after review.",
        "t": "Confirmations plus AML monitoring."
      }
    ],
    "blocks": [
      {
        "h": "What a confirmation is",
        "p": [
          "A confirmation is a block added on top of the block containing a transaction. The more blocks, the harder it is to rewrite the transaction. An exchange waits for a set number of blocks before crediting the deposit, because a chain reorganisation could reverse a transfer that is not yet final."
        ],
        "table": {
          "head": [
            "Chain",
            "Typical confirmations"
          ],
          "rows": [
            [
              "Bitcoin",
              "2-6 blocks"
            ],
            [
              "Ethereum",
              "12-30 blocks, around finality"
            ],
            [
              "Solana",
              "Confirmed and risk-checked"
            ],
            [
              "TRON",
              "Around 19-20 blocks"
            ],
            [
              "BNB Chain",
              "Around 15-20 blocks"
            ],
            [
              "Arbitrum / Base",
              "Fast; exchange-specific"
            ]
          ]
        }
      },
      {
        "h": "Typical requirements by chain",
        "p": [
          "Bitcoin exchanges typically require two to six confirmations, though some ask for more. Ethereum's proof-of-stake finality is about two epochs or about 13 minutes, and exchanges often wait for a number of blocks in that range. Solana transactions are confirmed in seconds but the exchange may apply its own risk and AML checks before a credit."
        ]
      },
      {
        "h": "Why a deposit stays pending",
        "p": [
          "A deposit stays pending because the confirmations are not complete, the exchange's node is syncing, the amount is below the minimum or the compliance team is reviewing it. Check the exchange's deposit page for the required confirmations and the transaction on the explorer. Contact support only after the required confirmations have passed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How many confirmations do exchanges require before crediting a deposit?",
        "a": "The number of confirmations depends on the chain and the exchange. Bitcoin usually needs two to six confirmations, Ethereum around 12 to 30 blocks, and Solana deposits are credited after the transaction is confirmed and the exchange's risk rules are met. The exchange sets the requirement to avoid a reorg or a double spend. A deposit is credited only after the confirmations and any internal review."
      },
      {
        "q": "Why does a Solana deposit show pending even though the transaction is confirmed?",
        "a": "The exchange still applies its internal crediting and AML checks. A confirmed transaction is not the same as an exchange balance update."
      },
      {
        "q": "Can a deposit be reversed after it is credited?",
        "a": "A deep reorg or a double-spend can reverse a transaction, but once the exchange credits it, it generally takes responsibility. That is why it waits for confirmations."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-deposit-confirmations-pending.html",
        "t": "Why is my crypto deposit still pending after the transaction is confirmed?",
        "d": "An exchange credits a deposit only after its own confirmation threshold is reached and its risk checks pass: the chain may show the…"
      },
      {
        "h": "/qa/crypto-bridge-source-chain-confirmations.html",
        "t": "How many confirmations does a bridge wait for on the source chain before it releases funds?",
        "d": "Each bridge sets its own source-chain confirmation or finality rule: Wormhole Guardians wait for a consistency level that is usually…"
      },
      {
        "h": "/qa/crypto-upbit-krw-deposit-account-name-mismatch.html",
        "t": "Why can't I deposit or withdraw KRW on Upbit because of the bank account name?",
        "d": "Upbit's KRW deposits and withdrawals only work through the single virtual bank account issued to you in your verified legal name, so a…"
      }
    ]
  },
  {
    "slug": "crypto-listing-coinbase-asset-listing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How does Coinbase's asset listing process work?",
    "shortQ": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal, compliance, security and market criteria. Coinbase publishes a roadmap of assets under review and lists tokens in phases across its retail and advanced platforms. A listing is not an endorsement and the review can take a long time. Projects should apply with a legal memo, an audit and clear tokenomics.",
    "title": "Coinbase Asset Listing Process: How Tokens Get Listed | AutoCat",
    "desc": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal, compliance, security and market criteria.",
    "keywords": "crypto listing coinbase asset listing, listing exchange, coinbase asset listing",
    "lede": "Coinbase runs a central asset review with a public application. It publishes a roadmap and lists in stages, starting with a few trading pairs.",
    "short": [
      {
        "b": "Public application.",
        "t": "Submit the token through Coinbase's listing portal. Coinbase runs a central asset review with a public application."
      },
      {
        "b": "Asset review.",
        "t": "Legal, compliance, security and market checks."
      },
      {
        "b": "Staged listing.",
        "t": "Roadmap, then phases of trading."
      }
    ],
    "blocks": [
      {
        "h": "The application and review",
        "p": [
          "Coinbase has a public listing page for teams to submit a token. The application includes the token details, the team, the legal structure, the market and the technical documentation. The Coinbase asset committee reviews whether the asset fits its standards and the legal requirements of the jurisdictions where it operates."
        ],
        "table": {
          "head": [
            "Stage",
            "What happens"
          ],
          "rows": [
            [
              "Application",
              "Project submits the token and documents"
            ],
            [
              "Review",
              "Coinbase's asset committee evaluates"
            ],
            [
              "Roadmap",
              "Asset listed publicly as under consideration"
            ],
            [
              "Trading phases",
              "Gradual rollout to users and platforms"
            ],
            [
              "Ongoing",
              "Monitoring and periodic review"
            ]
          ]
        }
      },
      {
        "h": "The roadmap and phases",
        "p": [
          "Coinbase may add an asset to a public roadmap before listing. Trading is usually enabled in phases for different user groups and platforms. A listing does not mean the token is safe, and Coinbase can suspend trading if a risk appears."
        ]
      },
      {
        "h": "What Coinbase looks at",
        "p": [
          "The review looks at the token's legal status, the team and the beneficial owners, the smart contract and its audit, the tokenomics and the distribution, the market and the liquidity. The project should prepare a legal opinion, a clear supply explanation and an audit. A token that is a security may not be listed on the spot market."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Coinbase's asset listing process work?",
        "a": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal, compliance, security and market criteria. Coinbase publishes a roadmap of assets under review and lists tokens in phases across its retail and advanced platforms. A listing is not an endorsement and the review can take a long time. Projects should apply with a legal memo, an audit and clear tokenomics."
      },
      {
        "q": "Does Coinbase list every token on the roadmap?",
        "a": "No. The roadmap shows assets under review; some are not listed or are delayed. A roadmap entry is not a guarantee."
      },
      {
        "q": "Can Coinbase list a token without the project's application?",
        "a": "Coinbase's review is proactive for some assets, but the public application is the standard route. An unsolicited listing is still assessed by the same criteria."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-coinbase-withdrawal-pending.html",
        "t": "Why is my Coinbase withdrawal still pending?",
        "d": "Pending means not yet confirmed, held, or not broadcast for a Coinbase-side reason"
      },
      {
        "h": "/qa/solana-magic-eden-listing-expired.html",
        "t": "Why did my Magic Eden NFT listing expire or not sell?",
        "d": "A Magic Eden Solana listing is a signed off-chain order with an expiry; once it expires, the NFT moves or the price changes, the order can…"
      },
      {
        "h": "/qa/solana-coinbase-wallet-solana-network.html",
        "t": "Why is my SOL not showing in Coinbase Wallet or after a Coinbase withdrawal?",
        "d": "Coinbase Wallet only shows SOL when the Solana network is enabled and you are looking at the right account; a Coinbase exchange withdrawal…"
      }
    ]
  },
  {
    "slug": "crypto-listing-binance-listing-process",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Exchange",
    "question": "How does Binance's token listing process work?",
    "shortQ": "Binance accepts listing applications through its official application form and reviews the project's legal status, team, tokenomics, contract, market and compliance. Binance also runs Launchpool, Megadrop, HODLer airdrops and other distribution programs for new tokens. A listing takes months and most applications are rejected. The project should use only the official listing page and never pay an outside agent for a guaranteed listing.",
    "title": "Binance Token Listing Process and Requirements | AutoCat",
    "desc": "Binance accepts listing applications through its official application form and reviews the project's legal status, team, tokenomics, contract, market and compliance.",
    "keywords": "crypto listing binance listing process, listing exchange, binance token listing",
    "lede": "Binance reviews a token for its own users and runs several distribution programmes alongside a listing. The process is selective and takes time.",
    "short": [
      {
        "b": "Official application.",
        "t": "The listing form on Binance's site. Binance reviews a token for its own users and runs several distribution programmes alongside a listing."
      },
      {
        "b": "Deep review.",
        "t": "Legal, team, token and market checks."
      },
      {
        "b": "Programs and phases.",
        "t": "Launchpool, airdrops and trading phases."
      }
    ],
    "blocks": [
      {
        "h": "How to apply",
        "p": [
          "Binance's official listing page has an application form for projects. The form asks for the project description, team, tokenomics, the contract, the audits, the legal opinion, the exchanges already listed and the community. Binance's listing team then contacts the project if it is interested in proceeding."
        ],
        "table": {
          "head": [
            "Step",
            "What happens"
          ],
          "rows": [
            [
              "Application",
              "Official form on the listing page"
            ],
            [
              "Review",
              "Legal, team, token and market due diligence"
            ],
            [
              "Terms",
              "Listing, allocation or marketing arrangements"
            ],
            [
              "Program",
              "Launchpool, airdrop or other campaign"
            ],
            [
              "Announcement",
              "Binance posts the listing and trading dates"
            ]
          ]
        }
      },
      {
        "h": "What Binance reviews",
        "p": [
          "The review covers the legal and regulatory status, the team and its background, the token's utility and supply, the smart contract security and the market demand. Binance is selective and may reject a token because of its jurisdiction, the legal status or the lack of a real market."
        ]
      },
      {
        "h": "Listing programmes and announcements",
        "p": [
          "A listing is often paired with a Launchpool, a Megadrop or a HODLer airdrop and announced shortly before trading. The project may allocate tokens to the campaign. Announcements from Binance take precedence over any third-party message. Beware of fake listing agents and fake Binance support accounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Binance's token listing process work?",
        "a": "Binance accepts listing applications through its official application form and reviews the project's legal status, team, tokenomics, contract, market and compliance. Binance also runs Launchpool, Megadrop, HODLer airdrops and other distribution programs for new tokens. A listing takes months and most applications are rejected. The project should use only the official listing page and never pay an outside agent for a guaranteed listing."
      },
      {
        "q": "Does Binance charge a listing fee?",
        "a": "The terms are private and depend on the project and the programme. There may be a token allocation for a Launchpool or other commitment. Paying an outside listing agent is not the official process."
      },
      {
        "q": "Can a project get listed quickly?",
        "a": "Some listings are fast with a strong product and a major backing, but most take weeks to months. A listing is not guaranteed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-binance-withdrawal-network-congestion.html",
        "t": "Why does Binance say network congestion and pause withdrawals?",
        "d": "Exchanges suspend a coin or network when the chain is busy, upgrading or short"
      },
      {
        "h": "/qa/crypto-cex-binance-api-key-inactive-deleted.html",
        "t": "Why did my Binance API key stop working or disappear?",
        "d": "Binance.com no longer strips trading permission just for a 90-day pause — that 2021 rule ended on 24 October 2023 — so a key that stops…"
      },
      {
        "h": "/qa/crypto-futures-auto-add-margin-binance-mode.html",
        "t": "Is there an auto-add margin feature on Binance futures, and how does it work?",
        "d": "Not for a position you open yourself: on Binance USDⓈ-M futures, automatic margin top-up exists only inside Futures Grid and Futures DCA…"
      }
    ]
  },
  {
    "slug": "crypto-listing-upbit-listing-process",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Korea",
    "question": "How does Upbit decide to list a token?",
    "shortQ": "Upbit's listing team reviews applications and market data, checks the token against its listing guidelines and conducts due diligence with the DAXA guidelines. A token must meet Korea's regulatory requirements, have a real use case and a credible team, and pass technical and security checks. Upbit often lists KRW and BTC markets separately and announces the listing shortly before trading. Careful: Upbit is a regulated Korean exchange with strict user-protection rules.",
    "title": "Upbit Token Listing Process in Korea | AutoCat",
    "desc": "Upbit's listing team reviews applications and market data, checks the token against its listing guidelines and conducts due diligence with the DAXA guidelines.",
    "keywords": "crypto listing upbit listing process, listing korea, upbit decide list",
    "lede": "Upbit is one of Korea's largest exchanges. Its listing review is strict, follows DAXA's guidelines and tests the token against Korean rules.",
    "short": [
      {
        "b": "DAXA guidelines.",
        "t": "Shared review standards with Korean exchanges. Upbit is one of Korea's largest exchanges."
      },
      {
        "b": "Regulatory fit.",
        "t": "Korean rules, real-name market and disclosure."
      },
      {
        "b": "Technical and security checks.",
        "t": "Contract, supply and wallet integration."
      }
    ],
    "blocks": [
      {
        "h": "The review criteria",
        "p": [
          "Upbit reviews tokens against its listing guidelines, which cover the team, the business model, the tokenomics, the market and the community, the technical robustness and the legal and regulatory status. As a member of DAXA, it also applies the shared Korean exchange standards and can issue a caution or delist a token that fails the review."
        ],
        "table": {
          "head": [
            "Upbit review area",
            "What it checks"
          ],
          "rows": [
            [
              "Team and business",
              "Track record, ownership and legal entity"
            ],
            [
              "Tokenomics",
              "Supply, vesting and lockups"
            ],
            [
              "Market",
              "Existing liquidity and trading"
            ],
            [
              "Technical",
              "Contract, audit and wallet integration"
            ],
            [
              "Regulatory",
              "Korean law and DAXA guidelines"
            ],
            [
              "Disclosure",
              "White paper and regular updates"
            ]
          ]
        }
      },
      {
        "h": "How the listing is announced",
        "p": [
          "Upbit's listing is often announced on its notice page shortly before trading opens. It may list a KRW market and a BTC market separately. The exchange also requires disclosure of the token's supply, the vesting and the lockups and may ask the project for regular updates after listing."
        ]
      },
      {
        "h": "Preparing an Upbit application",
        "p": [
          "An application should include the project's legal entity and ownership, the tokenomics and vesting, the audit, the use case, the team background, the community and any overseas exchange listings. A token with an uncertain legal status, a large undisclosed allocation or a history of manipulation is unlikely to pass."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Upbit decide to list a token?",
        "a": "Upbit's listing team reviews applications and market data, checks the token against its listing guidelines and conducts due diligence with the DAXA guidelines. A token must meet Korea's regulatory requirements, have a real use case and a credible team, and pass technical and security checks. Upbit often lists KRW and BTC markets separately and announces the listing shortly before trading. Careful: Upbit is a regulated Korean exchange with strict user-protection rules."
      },
      {
        "q": "Does Upbit list every token that applies?",
        "a": "No. Most applications are rejected. A token needs a strong project and a fit with the Korean market."
      },
      {
        "q": "Can Upbit delist a token after listing?",
        "a": "Yes. It can issue a caution warning or delist a token if the project fails the maintenance review or a regulatory issue arises."
      }
    ],
    "links": [
      {
        "h": "/qa/python-shallow-copy-nested-list.html",
        "t": "Why does a copied Python list of lists still change when I edit the copy?",
        "d": "a[:], list(a) and copy.copy all share the inner lists"
      },
      {
        "h": "/qa/crypto-upbit-market-order-amount-limit.html",
        "t": "Why does Upbit reject an order for being below the minimum amount or off the tick size?",
        "d": "Upbit sets a minimum order value for each market, a tick size that changes with the price band, and limits on the amount allowed per…"
      },
      {
        "h": "/qa/solana-token-holder-list-snapshot.html",
        "t": "How do I list the holders of an SPL token to take a snapshot or check distribution?",
        "d": "Every holder is a token account for the mint: pull them with getProgramAccounts filtered on the token program and mint (or a DAS/explorer…"
      }
    ]
  },
  {
    "slug": "crypto-listing-bithumb-listing-process",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Korea",
    "question": "How does Bithumb list a new token?",
    "shortQ": "Bithumb reviews listing applications against its listing guidelines and the DAXA standards, checking the team, the tokenomics, the market, the technical security and the regulatory status. It usually lists a KRW market and a BTC market and announces the listing on its notice page before trading starts. A token must also meet Korean real-name and user-protection rules. Projects should apply through the official channel and expect a long review.",
    "title": "Bithumb Token Listing Process and Review | AutoCat",
    "desc": "Bithumb reviews listing applications against its listing guidelines and the DAXA standards, checking the team, the tokenomics, the market, the technical security and the regulatory status.",
    "keywords": "crypto listing bithumb listing process, listing korea, bithumb list token",
    "lede": "Bithumb is a major Korean exchange with a listing review similar to Upbit's. A token needs a real market, a clear team and compliance with DAXA guidelines.",
    "short": [
      {
        "b": "Official application.",
        "t": "Submit through Bithumb's listing channel. Bithumb is a major Korean exchange with a listing review similar to Upbit's."
      },
      {
        "b": "DAXA review.",
        "t": "Shared Korean guidelines and due diligence."
      },
      {
        "b": "Market and technical checks.",
        "t": "Liquidity, contract and wallet integration."
      }
    ],
    "blocks": [
      {
        "h": "What Bithumb looks at",
        "p": [
          "Bithumb's listing review examines the project's team, business model, tokenomics, the token's use case, the community and the market. It also checks the smart contract and the technical integration and the legal and regulatory status. As a DAXA member, Bithumb follows the shared review standards and maintenance rules."
        ],
        "table": {
          "head": [
            "Bithumb review",
            "What it looks at"
          ],
          "rows": [
            [
              "Project",
              "Team, business model and track record"
            ],
            [
              "Tokenomics",
              "Supply, allocation and lockups"
            ],
            [
              "Market",
              "Existing listings and liquidity"
            ],
            [
              "Technology",
              "Smart contract and wallet integration"
            ],
            [
              "Regulation",
              "Korean law and DAXA standards"
            ],
            [
              "Community",
              "Users and communication"
            ]
          ]
        }
      },
      {
        "h": "The listing and announcements",
        "p": [
          "Bithumb may list a token in a KRW market and a BTC market. The listing is announced on the exchange notice page, usually with the deposit and trading start times. The project should be ready for a listing event and a possible price discovery period."
        ]
      },
      {
        "h": "What to prepare",
        "p": [
          "Prepare the legal entity documents, the tokenomics and vesting disclosure, the audit report, the team details, the community plan and any existing exchange listings. A token with a large undisclosed allocation or unclear legal status is usually rejected. Beware of listing agents who claim to have Bithumb connections."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Bithumb list a new token?",
        "a": "Bithumb reviews listing applications against its listing guidelines and the DAXA standards, checking the team, the tokenomics, the market, the technical security and the regulatory status. It usually lists a KRW market and a BTC market and announces the listing on its notice page before trading starts. A token must also meet Korean real-name and user-protection rules. Projects should apply through the official channel and expect a long review."
      },
      {
        "q": "Does Bithumb have a listing fee?",
        "a": "Some Korean exchanges charge a listing fee or require a market-making commitment. The terms are private and depend on the project."
      },
      {
        "q": "How long does a Bithumb listing take?",
        "a": "It varies. Preparation and the review can take months, and most applicants do not pass the first review."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dexscreener-new-pair-not-showing.html",
        "t": "How long does DexScreener take to list a new Solana pair, and why isn't my token showing?",
        "d": "DexScreener discovers Solana pairs automatically from the DEX factories it indexes, so there is no listing form; a new token shows up once…"
      },
      {
        "h": "/qa/crypto-exchops-bithumb-api-jwt-v2-migrate.html",
        "t": "How do I migrate to Bithumb's new API v2 authentication?",
        "d": "Bithumb's newer API moves to JWT-based authentication and updated endpoint paths, replacing the legacy API key plus signature headers…"
      },
      {
        "h": "/qa/git-cherry-pick-new-commit-hash.html",
        "t": "Does git cherry-pick keep the original commit hash?",
        "d": "cherry-pick copies the change into a new commit"
      }
    ]
  },
  {
    "slug": "crypto-listing-korbit-listing-process",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Korea",
    "question": "How does Korbit list a token?",
    "shortQ": "Korbit reviews token listing applications against its listing guidelines and the DAXA standards. The review covers the team, the token's use case, the tokenomics, the contract and security, the market and the legal and regulatory status in Korea. Korbit was one of the first Korean exchanges and is known for a conservative listing policy. A project should apply through the official channel and be ready for a thorough due diligence process.",
    "title": "Korbit Token Listing Process and Criteria | AutoCat",
    "desc": "Korbit reviews token listing applications against its listing guidelines and the DAXA standards.",
    "keywords": "crypto listing korbit listing process, listing korea, korbit list token",
    "lede": "Korbit is a smaller Korean exchange with a conservative listing review. It follows DAXA's guidelines and focuses on quality and compliance.",
    "short": [
      {
        "b": "Official application.",
        "t": "Apply through Korbit's listing channel. Korbit is a smaller Korean exchange with a conservative listing review."
      },
      {
        "b": "Conservative review.",
        "t": "Team, use case, legal status and tokenomics."
      },
      {
        "b": "DAXA standards.",
        "t": "Shared Korean exchange criteria."
      }
    ],
    "blocks": [
      {
        "h": "What Korbit reviews",
        "p": [
          "Korbit's listing review covers the project's team and ownership, the token's use case and technology, the tokenomics and supply, the market and community, and the legal and regulatory status. It also applies the DAXA guidelines, including the maintenance review for listed tokens."
        ],
        "table": {
          "head": [
            "Review area",
            "What Korbit checks"
          ],
          "rows": [
            [
              "Team",
              "Background and ownership"
            ],
            [
              "Use case",
              "Real utility and product"
            ],
            [
              "Tokenomics",
              "Supply, vesting and lockups"
            ],
            [
              "Security",
              "Contract audit and technical integration"
            ],
            [
              "Market",
              "Existing liquidity and community"
            ],
            [
              "Regulation",
              "Korean law and DAXA standards"
            ]
          ]
        }
      },
      {
        "h": "How the listing is announced",
        "p": [
          "Korbit's listings are announced on its notice page. The exchange may start with a BTC market and add a KRW market later. The trading start and deposit support are announced in the listing notice."
        ]
      },
      {
        "h": "What a project should prepare",
        "p": [
          "A project should prepare its corporate documents, the token contract and audit, the supply and vesting proof, the team backgrounds, the community information and any overseas listings. A clear use case and a conservative supply structure improve the chances. Expect a careful review and a small number of new listings per year."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Korbit list a token?",
        "a": "Korbit reviews token listing applications against its listing guidelines and the DAXA standards. The review covers the team, the token's use case, the tokenomics, the contract and security, the market and the legal and regulatory status in Korea. Korbit was one of the first Korean exchanges and is known for a conservative listing policy. A project should apply through the official channel and be ready for a thorough due diligence process."
      },
      {
        "q": "Is Korbit a good first Korean exchange?",
        "a": "It is smaller and conservative, so a listing can bring a Korean user base but not the volume of Upbit. Some projects list on Korbit or Bithumb before Upbit."
      },
      {
        "q": "Does Korbit delist inactive tokens?",
        "a": "It reviews listed tokens periodically and can delist a token that fails the maintenance rules or has low activity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-korbit-travel-rule-whitelist.html",
        "t": "Why can't I withdraw from Korbit to an external wallet without registering it first?",
        "d": "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist…"
      },
      {
        "h": "/qa/crypto-eth-access-list-eip-2930-gas.html",
        "t": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
        "d": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per…"
      },
      {
        "h": "/qa/solana-insider-wallet-holder-list-trace.html",
        "t": "What is an insider wallet on Solana, and how do I trace one in a token's holder list?",
        "d": "An insider wallet is one controlled by the people behind the token — the deployer, team or their associates — holding tokens bought…"
      }
    ]
  },
  {
    "slug": "crypto-listing-daxa-listing-review-korea",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Korea",
    "question": "How does DAXA review affect Korean listings?",
    "shortQ": "DAXA is the joint body of Korean crypto exchanges that sets common listing and maintenance guidelines. A token reviewed by one member exchange may be shared with others, and DAXA can issue a caution warning or a delisting decision when a project fails the review. The exchange still signs its own listing contract, but in practice DAXA's standards determine whether a token can stay on major Korean exchanges.",
    "title": "DAXA Listing Review for Korean Exchanges | AutoCat",
    "desc": "DAXA is the joint body of Korean crypto exchanges that sets common listing and maintenance guidelines.",
    "keywords": "crypto listing daxa listing review korea, listing korea, daxa review affect",
    "lede": "DAXA coordinates the Korean exchanges on listings. Its review is not a licence, but a failed DAXA review usually closes the Korean market.",
    "short": [
      {
        "b": "Common guidelines.",
        "t": "Shared listing and maintenance standards. DAXA coordinates the Korean exchanges on listings."
      },
      {
        "b": "Shared due diligence.",
        "t": "Members exchange information on a token."
      },
      {
        "b": "Caution and delist.",
        "t": "A failed review can stop trading across members."
      }
    ],
    "blocks": [
      {
        "h": "What DAXA reviews",
        "p": [
          "DAXA's listing guidelines cover the issuer and team, the token's utility, the tokenomics and supply, the market and liquidity, the community and disclosure, the technical security and the legal and regulatory status. Member exchanges apply the guidelines in their own listing decisions and share information."
        ],
        "table": {
          "head": [
            "DAXA criterion",
            "What matters"
          ],
          "rows": [
            [
              "Team and issuer",
              "Identity, track record and legal structure"
            ],
            [
              "Utility",
              "Real use case and product"
            ],
            [
              "Tokenomics",
              "Supply, vesting, lockups and disclosure"
            ],
            [
              "Market",
              "Liquidity, price stability and trading quality"
            ],
            [
              "Tech and security",
              "Audit and contract risks"
            ],
            [
              "Regulatory",
              "Korean law, user protection and disclosure"
            ]
          ]
        }
      },
      {
        "h": "The caution and delisting process",
        "p": [
          "When a token shows a risk, DAXA can designate it as a caution item and the exchanges may review it again, suspend trading or delist it. The process gives the project a chance to explain, but the exchange's decision is final. A delisting opens a withdrawal window for users."
        ]
      },
      {
        "h": "What a project should prepare",
        "p": [
          "A project should prepare a full disclosure package: the legal entity, the team, the tokenomics with wallet addresses and vesting, the audit, the use case, the market and the community. A clear explanation of the supply and the lockup is especially important, because Korean regulators focus on user protection and market transparency."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does DAXA review affect Korean listings?",
        "a": "DAXA is the joint body of Korean crypto exchanges that sets common listing and maintenance guidelines. A token reviewed by one member exchange may be shared with others, and DAXA can issue a caution warning or a delisting decision when a project fails the review. The exchange still signs its own listing contract, but in practice DAXA's standards determine whether a token can stay on major Korean exchanges."
      },
      {
        "q": "Is DAXA approval a legal licence?",
        "a": "No. DAXA is a self-regulatory association. The FIU registers exchanges; DAXA's guidelines are conditions its members apply in practice."
      },
      {
        "q": "Can a project appeal a DAXA decision?",
        "a": "It can submit explanations and evidence to the exchanges. The members decide whether to keep or resume the listing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "Is Korea's crypto tax rate 20% or 22%?",
        "d": "Both numbers describe the same rate. Korea taxes virtual asset income at 20 percent national income tax, and local income tax is 10…"
      },
      {
        "h": "/qa/crypto-bithumb-travel-rule-metamask-verify.html",
        "t": "Why does Bithumb ask me to verify my MetaMask wallet for the Travel Rule?",
        "d": "Korea's Travel Rule requires the sender and receiver of a crypto transfer to be identified, so Bithumb asks you to prove you control an…"
      },
      {
        "h": "/qa/crypto-coinone-kakao-bank-limit-krw.html",
        "t": "Why is there a KakaoBank KRW deposit or withdrawal limit on Coinone, and how do I lift it?",
        "d": "Coinone partners with KakaoBank for real-name KRW accounts, and a new or lightly verified account has a daily deposit and withdrawal cap…"
      }
    ]
  },
  {
    "slug": "crypto-listing-japan-jvcea-listing-rules",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Japan",
    "question": "What does Japan's JVCEA require for listing a token?",
    "shortQ": "The JVCEA, Japan's certified crypto-asset association, sets self-regulatory listing rules for its member exchanges. A token must pass the exchange's review and the JVCEA's guidelines, which cover the project's disclosure, the token's nature, the supply and the security. Certain tokens, such as anonymous privacy coins or tokens with unclear rights, are restricted. The Financial Services Agency also reviews listings under the Payment Services Act.",
    "title": "Japan JVCEA Token Listing Rules Explained | AutoCat",
    "desc": "The JVCEA, Japan's certified crypto-asset association, sets self-regulatory listing rules for its member exchanges.",
    "keywords": "crypto listing japan jvcea listing rules, listing japan, japan jvcea require",
    "lede": "Japan lists tokens through both the exchange's own review and the industry association's guidelines. The JVCEA's rules are the self-regulatory layer.",
    "short": [
      {
        "b": "Exchange review first.",
        "t": "Each exchange vets the token and the issuer. Japan lists tokens through both the exchange's own review and the industry association's guidelines."
      },
      {
        "b": "JVCEA guidelines.",
        "t": "Self-regulatory criteria for listing and maintenance."
      },
      {
        "b": "Regulatory limits.",
        "t": "Privacy coins and unclear assets are restricted."
      }
    ],
    "blocks": [
      {
        "h": "How the JVCEA's framework works",
        "p": [
          "In Japan, a crypto-asset exchange service provider must be registered with the Financial Services Agency and be a member of a certified self-regulatory organisation. The JVCEA issues listing and maintenance guidelines, and member exchanges apply them before listing a token and during periodic reviews."
        ],
        "table": {
          "head": [
            "Japanese listing layer",
            "Who applies it"
          ],
          "rows": [
            [
              "Exchange's own review",
              "Registered crypto-asset exchange"
            ],
            [
              "JVCEA guidelines",
              "Self-regulatory association"
            ],
            [
              "Payment Services Act",
              "FSA registration and conduct"
            ],
            [
              "FIEA (if a security)",
              "Financial instruments rules"
            ],
            [
              "Disclosure",
              "White paper and risk information"
            ]
          ]
        }
      },
      {
        "h": "What the review covers",
        "p": [
          "The review looks at the token's issuer, the rights attached, the supply and the lockups, the security of the contract, the market and liquidity, and the risk of money laundering or fraud. Tokens that hide the transaction history or have uncertain legal rights may be refused. The exchange also has to disclose the risks to users."
        ]
      },
      {
        "h": "What a project should prepare",
        "p": [
          "A project should provide the issuer's corporate information, the white paper, the token's use case, the tokenomics, the audit and the legal analysis. The Japanese market is conservative and the review takes time. A local partner or a licensed exchange can help navigate the requirements."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Japan's JVCEA require for listing a token?",
        "a": "The JVCEA, Japan's certified crypto-asset association, sets self-regulatory listing rules for its member exchanges. A token must pass the exchange's review and the JVCEA's guidelines, which cover the project's disclosure, the token's nature, the supply and the security. Certain tokens, such as anonymous privacy coins or tokens with unclear rights, are restricted. The Financial Services Agency also reviews listings under the Payment Services Act."
      },
      {
        "q": "Can a foreign token be listed in Japan?",
        "a": "Yes, many foreign tokens are listed, but the issuer must satisfy the exchange and the JVCEA rules. A local presence or a partner often helps."
      },
      {
        "q": "Are privacy coins banned in Japan?",
        "a": "The FSA and JVCEA have restricted tokens that hide transaction details. A token with privacy features needs a careful review before listing."
      }
    ],
    "links": [
      {
        "h": "/qa/node-require-cache-module-reload.html",
        "t": "Why does editing a required module change nothing until I restart Node?",
        "d": "require() reads a file once and hands out the same exports forever"
      },
      {
        "h": "/qa/solana-token-2022-required-memo-transfer.html",
        "t": "What is the Token-2022 required-memo extension, and why do transfers fail without a memo?",
        "d": "MemoTransfer is a Token-2022 account-level extension a token account owner can turn on: while it is enabled, every incoming transfer to…"
      },
      {
        "h": "/qa/crypto-airdrop-binance-launchpool-megadrop-rules.html",
        "t": "How do Binance Launchpool and Megadrop airdrops work?",
        "d": "Launchpool lets users stake designated assets — usually BNB, FDUSD or USDT — into a pool for a farming period and share the new token's…"
      }
    ]
  },
  {
    "slug": "crypto-listing-hongkong-sfc-token-eligibility",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Hong Kong",
    "question": "What makes a token eligible for a Hong Kong licensed platform?",
    "shortQ": "A token listed for retail on a Hong Kong SFC-licensed platform must meet the SFC's eligibility criteria: a high market value, a long track record, a compliant legal and regulatory status, a credible team and a security audit. The platform performs due diligence and must not list tokens with features that harm investor protection. Only a limited list of tokens is approved for retail; others are limited to professional investors.",
    "title": "Hong Kong SFC Token Eligibility for Licensed Platforms | AutoCat",
    "desc": "A token listed for retail on a Hong Kong SFC-licensed platform must meet the SFC's eligibility criteria: a high market value, a long track record, a compliant legal and regulatory status, a credible…",
    "keywords": "crypto listing hongkong sfc token eligibility, listing hong kong, makes token eligible",
    "lede": "Hong Kong allows retail token trading only on licensed platforms and only for tokens that pass the SFC's eligibility criteria. The platform does the due diligence.",
    "short": [
      {
        "b": "SFC criteria.",
        "t": "Market value, track record and legal status. Hong Kong allows retail token trading only on licensed platforms and only for tokens that pass the SFC's eligibility criteria."
      },
      {
        "b": "Platform due diligence.",
        "t": "The licensed platform reviews each token."
      },
      {
        "b": "Retail vs professional only.",
        "t": "Some tokens are limited to professional investors."
      }
    ],
    "blocks": [
      {
        "h": "The eligibility criteria",
        "p": [
          "The Securities and Futures Commission's guidelines for virtual asset trading platforms set criteria for token eligibility, especially for retail access. The factors include the token's market capitalisation and liquidity, its track record, the legal and regulatory status in the relevant jurisdictions, the team's experience and the security of the smart contract and the custody arrangements."
        ],
        "table": {
          "head": [
            "SFC factor",
            "What the platform reviews"
          ],
          "rows": [
            [
              "Market value and liquidity",
              "Market cap and trading volume"
            ],
            [
              "Track record",
              "Operating history and compliance"
            ],
            [
              "Legal status",
              "Whether the token is a security or otherwise"
            ],
            [
              "Team",
              "Experience and background"
            ],
            [
              "Security",
              "Audit, custody and smart contract risk"
            ],
            [
              "Investor protection",
              "Retail access limits and risk disclosure"
            ]
          ]
        }
      },
      {
        "h": "How the due diligence works",
        "p": [
          "A licensed platform must conduct due diligence on each token, obtain the issuer's information and ensure the token is not a security unless the platform has the appropriate permissions. It must publish the eligible token list and review it periodically. Retail access requires additional investor protection measures."
        ]
      },
      {
        "h": "What to prepare",
        "p": [
          "An issuer should provide legal advice on the token's status in Hong Kong, the audit, the tokenomics and the team information. A token with an uncertain legal status, a short history or concentrated ownership is unlikely to pass. The platform makes the final decision."
        ]
      }
    ],
    "faq": [
      {
        "q": "What makes a token eligible for a Hong Kong licensed platform?",
        "a": "A token listed for retail on a Hong Kong SFC-licensed platform must meet the SFC's eligibility criteria: a high market value, a long track record, a compliant legal and regulatory status, a credible team and a security audit. The platform performs due diligence and must not list tokens with features that harm investor protection. Only a limited list of tokens is approved for retail; others are limited to professional investors."
      },
      {
        "q": "Can any token be listed for Hong Kong retail investors?",
        "a": "No. The SFC's criteria are strict and only a limited number of tokens are eligible for retail. Most listed tokens are available to professional investors only."
      },
      {
        "q": "Do foreign exchanges serving Hong Kong need a licence?",
        "a": "Yes. A platform that markets to Hong Kong investors needs an SFC VATP licence, and unlicensed platforms are warned against and blocked."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-hongkong-no-capital-gains.html",
        "t": "Does Hong Kong tax crypto capital gains?",
        "d": "Hong Kong does not tax capital gains, so individuals' gains from buying and holding crypto as an investment are generally not subject to…"
      },
      {
        "h": "/qa/crypto-gateio-startup-kyc-restricted.html",
        "t": "Why does Gate.io say my account is KYC-restricted for Startup or withdrawals?",
        "d": "Gate.io ties Startup participation and fiat or crypto withdrawal limits to identity verification level and region; an unverified, pending…"
      },
      {
        "h": "/qa/crypto-airdrop-fresh-wallet-cex-withdrawal-sybil.html",
        "t": "Is a fresh wallet funded from an exchange withdrawal flagged as sybil?",
        "d": "Not by itself — millions of real users create a new wallet and withdraw from an exchange. It becomes a sybil signal when many fresh…"
      }
    ]
  },
  {
    "slug": "crypto-listing-singapore-mas-retail-token",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Singapore",
    "question": "What tokens can Singapore MAS-licensed platforms offer to retail?",
    "shortQ": "Singapore restricts crypto trading for retail investors. A MAS-licensed platform may offer retail access only to a limited set of tokens and must apply investor protection measures, including risk disclosure and appropriateness checks. MAS does not allow retail borrowing or leverage against crypto and restricts promotional giveaways. Some token services are limited to accredited or institutional investors.",
    "title": "Singapore MAS Retail Token Rules for Platforms | AutoCat",
    "desc": "Singapore restricts crypto trading for retail investors. A MAS-licensed platform may offer retail access only to a limited set of tokens and must apply investor protection measures, including risk…",
    "keywords": "crypto listing singapore mas retail token, listing singapore, tokens singapore licensed",
    "lede": "Singapore protects retail crypto investors with restrictions on leveraged products, promotions and the tokens platforms may offer. Licensed platforms must follow the conduct rules.",
    "short": [
      {
        "b": "Limited retail access.",
        "t": "Only certain tokens and services are allowed for retail. Singapore protects retail crypto investors with restrictions on leveraged products, promotions and the tokens platforms may offer."
      },
      {
        "b": "No leverage for retail.",
        "t": "Borrowing or leveraged crypto is restricted."
      },
      {
        "b": "Investor protection.",
        "t": "Risk warnings and appropriateness checks."
      }
    ],
    "blocks": [
      {
        "h": "The MAS conduct rules",
        "p": [
          "The Monetary Authority of Singapore's Payment Services Act regulates digital payment token services. MAS has imposed conduct requirements that limit retail access to crypto: no credit or leverage for retail customers, no incentives or giveaways to promote crypto trading, and suitability or knowledge checks for some services."
        ],
        "table": {
          "head": [
            "MAS measure",
            "Effect"
          ],
          "rows": [
            [
              "No retail leverage",
              "Retail cannot borrow to buy crypto"
            ],
            [
              "No incentives",
              "No signup or referral giveaways for retail"
            ],
            [
              "Risk disclosure",
              "Warnings before trading"
            ],
            [
              "Suitability checks",
              "Knowledge and experience assessment"
            ],
            [
              "Accredited-only products",
              "Derivatives and some funds restricted"
            ]
          ]
        }
      },
      {
        "h": "What retail users can access",
        "p": [
          "A licensed platform may list tokens that meet its internal listing criteria and MAS's expectations. It must disclose the risks and segregate customer assets. Some products, such as crypto derivatives, are available only to accredited investors. The platform's terms and the MAS guidelines set the boundaries."
        ]
      },
      {
        "h": "What a token issuer should know",
        "p": [
          "For a token issuer, the platform's listing review is the gate. Prepare the legal analysis, the audit, the tokenomics and the team. A token that is a security or offers a return may face additional rules. The Singapore market is small but the licence is a regional quality signal."
        ]
      }
    ],
    "faq": [
      {
        "q": "What tokens can Singapore MAS-licensed platforms offer to retail?",
        "a": "Singapore restricts crypto trading for retail investors. A MAS-licensed platform may offer retail access only to a limited set of tokens and must apply investor protection measures, including risk disclosure and appropriateness checks. MAS does not allow retail borrowing or leverage against crypto and restricts promotional giveaways. Some token services are limited to accredited or institutional investors."
      },
      {
        "q": "Can a Singapore platform offer leveraged crypto trading to retail?",
        "a": "No. MAS has restricted credit and leverage for retail customers. Licensed platforms must comply."
      },
      {
        "q": "Do tokens need approval from MAS to be listed?",
        "a": "MAS does not approve individual tokens; the licensed platform does its own due diligence and must meet MAS's conduct rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Does Singapore tax crypto capital gains?",
        "d": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      },
      {
        "h": "/qa/crypto-htx-kyc-level-withdraw-limit.html",
        "t": "Why does HTX limit my withdrawal because of my KYC verification level?",
        "d": "HTX sets daily withdrawal caps by verification tier: a basic or unverified account can withdraw only a small daily amount in crypto, and…"
      }
    ]
  },
  {
    "slug": "crypto-listing-dubai-vara-token-listing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · UAE",
    "question": "What does VARA require to list a token?",
    "shortQ": "Dubai's Virtual Assets Regulatory Authority requires a licensed virtual asset platform to follow its rulebooks on token listing, including due diligence on the issuer, the token's use case, the smart contract and the AML status. VARA has a token framework that can designate accepted, prohibited or restricted tokens, and the platform must publish the list and monitor the token after listing. Advertising a token in Dubai also faces VARA's rules.",
    "title": "Dubai VARA Token Listing Rules for Platforms | AutoCat",
    "desc": "Dubai's Virtual Assets Regulatory Authority requires a licensed virtual asset platform to follow its rulebooks on token listing, including due diligence on the issuer, the token's use case, the…",
    "keywords": "crypto listing dubai vara token listing, listing uae, vara require list",
    "lede": "VARA reviews the platform and the tokens it lists. It has a token framework and can restrict a token that fails the standards.",
    "short": [
      {
        "b": "Platform licence and token review.",
        "t": "A VARA-licensed platform reviews each token. VARA reviews the platform and the tokens it lists."
      },
      {
        "b": "Token framework.",
        "t": "Accepted, restricted or prohibited categories."
      },
      {
        "b": "Marketing rules.",
        "t": "Promotions in Dubai must follow VARA."
      }
    ],
    "blocks": [
      {
        "h": "The VARA token framework",
        "p": [
          "VARA's rulebooks set out the standards for a virtual asset platform and the tokens it can list. The platform must conduct due diligence on the token issuer, the token's utility, the technology and security, the market and the AML risk. VARA's token framework can classify tokens and restrict those that do not meet its standards."
        ],
        "table": {
          "head": [
            "VARA requirement",
            "What the platform does"
          ],
          "rows": [
            [
              "Due diligence",
              "Issuer, use case, security and AML"
            ],
            [
              "Token classification",
              "Accepted, restricted or prohibited"
            ],
            [
              "Published list",
              "The tokens available to users"
            ],
            [
              "Ongoing monitoring",
              "Periodic review and reporting"
            ],
            [
              "Marketing",
              "Promotions must follow VARA rules"
            ]
          ]
        }
      },
      {
        "h": "Platform due diligence",
        "p": [
          "The platform must maintain a published token list, monitor the token's ongoing compliance and report changes to VARA. A token that becomes a security or is linked to a sanctioned actor may be removed. The platform remains responsible for the listing even if the token is issued by a third party."
        ]
      },
      {
        "h": "Marketing and ongoing duties",
        "p": [
          "A project should provide the legal entity and ownership, the white paper, the audit, the tokenomics, the team and the marketing plan. VARA's approval of the platform does not mean every token it wants to list is approved; the token review is separate."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does VARA require to list a token?",
        "a": "Dubai's Virtual Assets Regulatory Authority requires a licensed virtual asset platform to follow its rulebooks on token listing, including due diligence on the issuer, the token's use case, the smart contract and the AML status. VARA has a token framework that can designate accepted, prohibited or restricted tokens, and the platform must publish the list and monitor the token after listing. Advertising a token in Dubai also faces VARA's rules."
      },
      {
        "q": "Can a token be sold in Dubai without a VARA-approved platform?",
        "a": "VARA regulates virtual asset activities in Dubai outside the DIFC. A public sale or promotion may require a VARA permission or a licensed platform."
      },
      {
        "q": "Does VARA approve every token individually?",
        "a": "VARA sets the framework and the platform does the listing review, with VARA oversight. It can also designate a token as restricted."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-rug-five-exits-checklist.html",
        "t": "What are the five ways a Solana token can rug, and how do I check each one?",
        "d": "Pulled liquidity, printed supply, frozen accounts, blocked sells and insider dumps — read the LP ownership, the mint and freeze…"
      },
      {
        "h": "/qa/solana-holder-list-whale-or-exchange-vault.html",
        "t": "Is the biggest wallet on a Solana token's holder list a whale or an exchange vault?",
        "d": "Check the owning address: an exchange vault is a token account owned by an exchange's custody wallet or program, labelled on explorers and…"
      },
      {
        "h": "/qa/crypto-airdrop-claim-says-not-eligible-but-listed.html",
        "t": "Why does an airdrop say my wallet is not eligible when my address is on the list?",
        "d": "Being on the published list and passing the claim check are two different things: the front end may be reading a different snapshot or…"
      }
    ]
  },
  {
    "slug": "crypto-listing-uk-fca-token-admission",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · UK",
    "question": "What does the UK FCA expect for token admission to a trading platform?",
    "shortQ": "The UK is replacing its AML-only crypto regime with a full authorisation framework. Under the developing rules, a crypto trading platform will need FCA authorisation and must apply admission criteria, due diligence and consumer protection standards to each token. Until the new regime applies, cryptoasset firms must be registered for AML and crypto promotions must follow the FCA's financial promotion rules. Check the current FCA rules before a launch.",
    "title": "UK Crypto Token Admission Rules Under the FCA | AutoCat",
    "desc": "The UK is replacing its AML-only crypto regime with a full authorisation framework. Under the developing rules, a crypto trading platform will need FCA authorisation and must apply admission…",
    "keywords": "crypto listing uk fca token admission, listing uk, expect token admission",
    "lede": "The UK is moving from AML registration to a full crypto regime. Token admission will be a platform duty under FCA rules rather than a free listing.",
    "short": [
      {
        "b": "New FSMA regime.",
        "t": "Crypto platforms will need full FCA authorisation. The UK is moving from AML registration to a full crypto regime."
      },
      {
        "b": "Admission criteria.",
        "t": "Due diligence and consumer protection for each token."
      },
      {
        "b": "Current rules apply.",
        "t": "AML registration and financial promotion rules are live now."
      }
    ],
    "blocks": [
      {
        "h": "The current UK requirements",
        "p": [
          "Today, a UK cryptoasset business must be registered with the FCA for anti-money-laundering purposes and must follow the financial-promotion rules for crypto ads. A token is not formally approved by the FCA, and a platform's listing decision is its own."
        ],
        "table": {
          "head": [
            "UK requirement",
            "Status"
          ],
          "rows": [
            [
              "AML registration",
              "Live for cryptoasset firms"
            ],
            [
              "Financial promotion rules",
              "Live for crypto ads"
            ],
            [
              "Full crypto authorisation",
              "Being introduced under FSMA"
            ],
            [
              "Stablecoin rules",
              "Part of the new regime"
            ],
            [
              "Token admission criteria",
              "Expected under the new platform rules"
            ]
          ]
        }
      },
      {
        "h": "The incoming crypto regime",
        "p": [
          "The government has been legislating a wider crypto asset regime under the Financial Services and Markets Act, with the FCA consulting on rules for trading platforms, custody, lending and stablecoins. Under the planned regime, an authorised platform will have to apply admission criteria and consumer protection rules to each token."
        ]
      },
      {
        "h": "What a project should do",
        "p": [
          "A project planning a UK market should watch the FCA's final rules and consult UK counsel. For now, ensure AML registration for any UK operations, comply with the promotion rules and keep the token's legal analysis and audit current. A platform may ask for these documents before listing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the UK FCA expect for token admission to a trading platform?",
        "a": "The UK is replacing its AML-only crypto regime with a full authorisation framework. Under the developing rules, a crypto trading platform will need FCA authorisation and must apply admission criteria, due diligence and consumer protection standards to each token. Until the new regime applies, cryptoasset firms must be registered for AML and crypto promotions must follow the FCA's financial promotion rules. Check the current FCA rules before a launch."
      },
      {
        "q": "Does the FCA approve tokens for listing?",
        "a": "The FCA does not approve individual tokens as safe. Under the new regime it will authorise platforms and set admission and conduct rules."
      },
      {
        "q": "Can a UK platform list any token today?",
        "a": "The platform must meet its AML and promotion duties and its own listing policy. The new regime will add formal admission and consumer protection criteria."
      }
    ],
    "links": [
      {
        "h": "/qa/http-expect-100-continue-delay.html",
        "t": "Why does a POST wait one second before its body is sent?",
        "d": "The client asked permission with Expect: 100-continue and got no answer"
      },
      {
        "h": "/qa/crypto-fake-staking-platform-withdrawal-fee.html",
        "t": "My staking platform says I must pay a fee or tax before withdrawing — is this a scam?",
        "d": "Yes. A real staking protocol pays yield from issuance or fees and never asks you to send more money to unlock your own balance; a platform…"
      },
      {
        "h": "/qa/crypto-airdrop-quest-platform-galxe-zealy-value.html",
        "t": "Are quest-platform airdrops like Galxe and Zealy worth doing?",
        "d": "Usually they are low-value and heavily filtered: quests reward social tasks and on-chain actions with points or OATs, and projects know…"
      }
    ]
  },
  {
    "slug": "crypto-listing-us-exchange-securities-listing",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · US",
    "question": "Can a US exchange list a utility token without SEC registration?",
    "shortQ": "A US exchange can list a token it views as a commodity or a non-security, but the SEC's securities analysis still applies to the token and its distribution. A token sold as an investment contract or traded as a security may need registration or an exemption. Exchanges use legal opinions and their own listing standards, and some tokens are listed only for trading in certain states or not at all. A utility label does not settle the question.",
    "title": "US Exchange Listing of Utility Tokens and SEC Rules | AutoCat",
    "desc": "A US exchange can list a token it views as a commodity or a non-security, but the SEC's securities analysis still applies to the token and its distribution.",
    "keywords": "crypto listing us exchange securities listing, listing us, exchange list utility",
    "lede": "A US exchange decides what to list, but the SEC decides whether the token was sold as a security. The two rules can meet in a lawsuit.",
    "short": [
      {
        "b": "Exchange listing standards.",
        "t": "Each venue reviews the token's legal status. A US exchange decides what to list, but the SEC decides whether the token was sold as a security."
      },
      {
        "b": "SEC analysis still applies.",
        "t": "The token's sale and marketing can make it a security."
      },
      {
        "b": "No registration, no listing.",
        "t": "A registered security goes through securities rules."
      }
    ],
    "blocks": [
      {
        "h": "How US exchanges list tokens",
        "p": [
          "US crypto exchanges have their own listing committees and legal teams. They review the token's marketing, the way it was sold, the rights it gives holders and the project's role. A token the exchange considers a commodity or a non-security can be listed on a spot market; a security would need to trade under securities rules."
        ],
        "table": {
          "head": [
            "Token feature",
            "US listing view"
          ],
          "rows": [
            [
              "Revenue share or profit promise",
              "Likely a security; needs registration"
            ],
            [
              "Working network utility token",
              "May be a non-security; legal opinion"
            ],
            [
              "Bitcoin or Ether",
              "Treated as commodities in practice"
            ],
            [
              "Security token",
              "Specialised trading venue and regime"
            ],
            [
              "Restricted to non-US buyers",
              "Avoids US offering, but not all rules"
            ]
          ]
        }
      },
      {
        "h": "The SEC's reach",
        "p": [
          "The SEC's enforcement position focuses on how the token was sold and what investors expected. A token's holders may not rely on a project team for profit, and a utility that genuinely exists can support a non-security analysis. A token with a revenue share or a buyback promise looks like a security."
        ]
      },
      {
        "h": "What a token issuer should do",
        "p": [
          "An issuer should get a US securities law opinion, document the token's utility and avoid profit promises in the offering. A listing on a US venue does not protect against a later enforcement action if the facts show a security. Some projects restrict US purchasers or wait for clearer legislation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can a US exchange list a utility token without SEC registration?",
        "a": "A US exchange can list a token it views as a commodity or a non-security, but the SEC's securities analysis still applies to the token and its distribution. A token sold as an investment contract or traded as a security may need registration or an exemption. Exchanges use legal opinions and their own listing standards, and some tokens are listed only for trading in certain states or not at all. A utility label does not settle the question."
      },
      {
        "q": "Is a US exchange listing a safe-harbour status?",
        "a": "No. An exchange listing is not an SEC ruling. The SEC can still allege that the token is a security."
      },
      {
        "q": "Can a US exchange list a token without any legal review?",
        "a": "Large US exchanges conduct a legal review. A smaller venue may rely on the project's representations, which increases the risk for both."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-upbit-foreigner-nonresident-account.html",
        "t": "Can a foreigner or non-resident open a KRW trading account on Upbit?",
        "d": "Upbit's KRW service is built on Korean real-name verification: a foreign national can sign up only with a Korean Alien Registration Card…"
      },
      {
        "h": "/qa/crypto-airdrop-merkle-tree-proof-mechanism.html",
        "t": "How does a Merkle-tree airdrop let me claim without a list on-chain?",
        "d": "The project builds a Merkle tree from leaves — usually index + wallet address + amount — and stores only the 32-byte Merkle root in the…"
      },
      {
        "h": "/qa/crypto-bithumb-external-wallet-whitelist.html",
        "t": "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
        "d": "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use"
      }
    ]
  },
  {
    "slug": "crypto-listing-otc-desk-liquidity-loan",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Market Making",
    "question": "How does an OTC desk provide liquidity for a token?",
    "shortQ": "An OTC desk buys and sells tokens off-exchange through private quotes and settles the trade directly to the seller or buyer's wallet or bank account. It can help a project sell a large token position or a treasury allocation without hitting the public order book. The desk takes a spread and may require KYC, a token loan or a lockup. It is not a market maker for retail quotes and does not guarantee a price.",
    "title": "OTC Desks and Token Liquidity: How It Works | AutoCat",
    "desc": "An OTC desk buys and sells tokens off-exchange through private quotes and settles the trade directly to the seller or buyer's wallet or bank account.",
    "keywords": "crypto listing otc desk liquidity loan, listing market making, desk provide liquidity",
    "lede": "An OTC desk handles large trades privately and settles directly. It can move a big block without showing it on the public market.",
    "short": [
      {
        "b": "Private quotes.",
        "t": "The desk quotes a price for a block size. An OTC desk handles large trades privately and settles directly."
      },
      {
        "b": "Direct settlement.",
        "t": "Tokens or cash move between the parties."
      },
      {
        "b": "Spread and KYC.",
        "t": "The desk earns a spread and checks the seller."
      }
    ],
    "blocks": [
      {
        "h": "How an OTC trade works",
        "p": [
          "An OTC desk buys a block of tokens from a seller or sells to a buyer at a negotiated price. The price includes a spread to the market price, often wider for an illiquid token. The trade is settled directly: the seller sends tokens to the desk's wallet and receives stablecoins or fiat, or the desk sends tokens to the buyer for payment."
        ],
        "table": {
          "head": [
            "OTC element",
            "What to agree"
          ],
          "rows": [
            [
              "Price and size",
              "Quote, spread and amount"
            ],
            [
              "Settlement",
              "Escrow, wallet or bank and timing"
            ],
            [
              "KYC",
              "Identity and source of funds"
            ],
            [
              "Lockup",
              "Resale restrictions if any"
            ],
            [
              "Fees",
              "Spread included in the price"
            ],
            [
              "Custody",
              "Who holds the assets before settlement"
            ]
          ]
        }
      },
      {
        "h": "How desks help a listing",
        "p": [
          "A project can use a desk to sell a treasury allocation or to bring a large buyer into the token without crashing the DEX price. The desk may provide liquidity around the listing if the public market is thin. The deal is private and can include a lockup or a slow-release schedule."
        ]
      },
      {
        "h": "Risks and due diligence",
        "p": [
          "Check the desk's reputation, its licences and its AML process. Use a written agreement with the price, settlement, custody and dispute terms. No OTC desk should ask for a fee before providing a quote, and no deal should require you to send tokens before a verified payment or escrow."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an OTC desk provide liquidity for a token?",
        "a": "An OTC desk buys and sells tokens off-exchange through private quotes and settles the trade directly to the seller or buyer's wallet or bank account. It can help a project sell a large token position or a treasury allocation without hitting the public order book. The desk takes a spread and may require KYC, a token loan or a lockup. It is not a market maker for retail quotes and does not guarantee a price."
      },
      {
        "q": "Can an OTC desk replace a market maker?",
        "a": "No. An OTC desk handles block trades; a market maker quotes continuous buy and sell prices on a venue. Some firms offer both services."
      },
      {
        "q": "Does an OTC sale count as a public offering?",
        "a": "It can be a private placement if the buyer is restricted and the sale is documented. The legal status depends on the buyer and the jurisdiction, so get advice."
      }
    ],
    "links": [
      {
        "h": "/qa/raydium-lp-remove-liquidity-failed.html",
        "t": "Why does removing liquidity from a Raydium pool fail?",
        "d": "Most failures are the wrong LP amount, a price that moved, or a CLMM position that must be closed first"
      },
      {
        "h": "/qa/solana-kamino-lend-withdraw-liquidity-error.html",
        "t": "Why does Kamino Lend say 'Withdraw exceeds available liquidity' or fail to withdraw my deposit?",
        "d": "Kamino Lend lends your deposited SOL or USDC out to borrowers, so the reserve only holds the part that is not borrowed; a withdrawal…"
      },
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for…"
      }
    ]
  },
  {
    "slug": "crypto-listing-market-making-legal-risks",
    "group": "crypto",
    "date": "2026-12-22",
    "tag": "Listing · Market Making",
    "question": "What are the legal risks of token market-making deals?",
    "shortQ": "Market-making deals can create legal risk if the maker trades to create a false price or volume, uses wash trading or spoofing or the project promises a floor price. Market manipulation rules apply to crypto in many jurisdictions, including MiCA and US law. A token loan or an option can be a security or a taxable event. The contract should prohibit manipulative activity, set clear liquidity obligations and disclose the arrangement where required.",
    "title": "Legal Risks of Token Market-Making Deals | AutoCat",
    "desc": "Market-making deals can create legal risk if the maker trades to create a false price or volume, uses wash trading or spoofing or the project promises a floor price.",
    "keywords": "crypto listing market making legal risks, listing market making, legal risks token",
    "lede": "A market maker supports a real market; a manipulator fakes one. The line between the two is where the legal risk sits.",
    "short": [
      {
        "b": "No false price or volume.",
        "t": "Wash trading and spoofing can be market abuse. A market maker supports a real market; a manipulator fakes one."
      },
      {
        "b": "Token loans can be securities.",
        "t": "Ownership and profit from a loan can be taxable."
      },
      {
        "b": "Contract terms matter.",
        "t": "Define the liquidity obligations and the prohibited conduct."
      }
    ],
    "blocks": [
      {
        "h": "The main legal risks",
        "p": [
          "The core legal risk is market manipulation. Trading between the project's own wallets to create volume, quoting orders that are never meant to execute, or promising a floor price can violate market abuse rules. MiCA prohibits manipulation for crypto-assets offered or traded in the EU, and the US SEC and CFTC enforce against wash trading and spoofing."
        ],
        "table": {
          "head": [
            "Risk",
            "Example"
          ],
          "rows": [
            [
              "Wash trading",
              "Trading between own wallets to look active"
            ],
            [
              "Spoofing",
              "Large orders cancelled before execution"
            ],
            [
              "Price floor promise",
              "Guaranteeing a buyback price"
            ],
            [
              "Token loan as a security",
              "A call option or discounted loan"
            ],
            [
              "Tax",
              "Treating the loan tokens as income or disposal"
            ],
            [
              "Disclosure",
              "Undisclosed maker arrangement in the project's treasury"
            ]
          ]
        }
      },
      {
        "h": "The contract clauses that help",
        "p": [
          "A token loan or an option to the market maker is a financial arrangement. It can be a security or a taxable event, and if the maker can sell the borrowed tokens at a discount the project has effectively given them an exit. The agreement should state the loan size, the vesting, the return and the restrictions on resale."
        ]
      },
      {
        "h": "What a project should monitor",
        "p": [
          "Clauses that help: a clear scope of legitimate liquidity, a ban on wash trading and spoofing, reporting and audit rights, termination for breach and a return obligation. The project should monitor the maker's wallets, the exchange order data and the volume quality. Ask a lawyer to review the contract in each relevant jurisdiction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the legal risks of token market-making deals?",
        "a": "Market-making deals can create legal risk if the maker trades to create a false price or volume, uses wash trading or spoofing or the project promises a floor price. Market manipulation rules apply to crypto in many jurisdictions, including MiCA and US law. A token loan or an option can be a security or a taxable event. The contract should prohibit manipulative activity, set clear liquidity obligations and disclose the arrangement where required."
      },
      {
        "q": "Is market making illegal in crypto?",
        "a": "No. Genuine liquidity provision is legitimate. It becomes a problem when it manipulates the price or volume or misleads investors."
      },
      {
        "q": "Should the market-maker arrangement be disclosed?",
        "a": "Check the jurisdiction and the listing rules. A material arrangement, especially a large token loan, can be something investors should know about."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-spl-token-update-name-after-listing.html",
        "t": "Can I change my SPL token name after it is listed on exchanges?",
        "d": "Technically yes if the metadata is still mutable and you hold the update authority: update the name and symbol fields or the metadata URI…"
      },
      {
        "h": "/qa/crypto-mining-asic-firmware-immersion-risks.html",
        "t": "Can I change my ASIC firmware, and what risks come with it?",
        "d": "Many Bitcoin ASICs can run third-party firmware such as Braiins OS+, VNish or LuxOS, which adds autotuning, undervolting or overclocking…"
      },
      {
        "h": "/qa/solana-magic-eden-listing-expired.html",
        "t": "Why did my Magic Eden NFT listing expire or not sell?",
        "d": "A Magic Eden Solana listing is a signed off-chain order with an expiry; once it expires, the NFT moves or the price changes, the order can…"
      }
    ]
  }
];
