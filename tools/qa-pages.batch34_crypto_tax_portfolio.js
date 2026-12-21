#!/usr/bin/env node
/* =====================================================================
   Batch 34 (2026-12-21): one hundred crypto answers — crypto tax,
   portfolio accounting and records: Korean 2027 taxation rules, US IRS and
   FBAR reporting, UK/Japan/EU rules, cost-basis methods, airdrop/staking/
   DeFi/mining tax treatment, inheritance and gift, and wallet/exchange
   history reconciliation.
   Wired into qa-pages.data.js (1500 -> 1600).

   Slugs use two prefixes crypto-tax-* and crypto-portfolio-*, disjoint from
   the main 1100 live answers and the sibling staged batches. Schema matches
   tools/qa-pages.batch21_crypto_2.js, batch23, batch24 and batch29.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-tax-korea-2029-deferral-schedule",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "When does crypto tax actually start in Korea after the 2026 deferral?",
    "shortQ": "Under the repeated deferrals of Korea's virtual asset income tax, taxation is scheduled to start on January 1, 2029, applying to virtual asset transfers made from that date, with income reported in May 2030. Korea's crypto tax had been delayed several times from an original 2022 start. Because the start date has changed repeatedly, confirm the current law and National Tax Service guidance before 2029.",
    "title": "Korea Crypto Tax 2029: Deferral and Timeline | AutoCat",
    "desc": "Korea's virtual asset income tax is scheduled to begin January 1, 2029 after repeated deferrals, with 2029 income filed in May 2030. Timeline of deferrals and what it means.",
    "keywords": "Korea crypto tax 2029, Korea virtual asset tax deferral, 한국 가상자산 과세 2029, Korea crypto tax start date, crypto tax deferral 2026",
    "lede": "Korea's plan to tax income from virtual assets has been postponed several times since it was first enacted in 2020. Each deferral moved both the start date and the scope of grandfathering rules. The current timeline, as reflected in the 2026 deferral, sets the tax start to January 1, 2029. Investors who have been trading for years should understand that pre-2029 holdings get special deemed cost rules and that record-keeping before the start date still matters.",
    "short": [
      {
        "b": "Tax starts January 1, 2029.",
        "t": "Virtual asset transfers from that date are subject to the new tax."
      },
      {
        "b": "Reported in May 2030.",
        "t": "2029 virtual asset income is filed with the 2029 comprehensive income tax return."
      },
      {
        "b": "Law has changed repeatedly.",
        "t": "Check current National Tax Service guidance near the start date."
      }
    ],
    "blocks": [
      {
        "h": "How the start date moved",
        "p": [
          "Korea legislated virtual asset income tax in 2020 with a start of October 2021, then delayed it to January 2022, 2024 and later dates, finally reaching 2029 through a deferral. Because each deferral also adjusted the cutoff for pre-start holdings and deemed acquisition cost, the most recent law matters more than older articles found online. Always cite the effective date in the current Income Tax Act and its enforcement decree."
        ],
        "table": {
          "head": [
            "Stage",
            "Start date"
          ],
          "rows": [
            [
              "As originally legislated in 2020",
              "October 2021"
            ],
            [
              "First deferral",
              "January 2022"
            ],
            [
              "Later deferrals",
              "January 2024, then January 2025 and later"
            ],
            [
              "2026 deferral timeline",
              "January 1, 2029"
            ],
            [
              "Related enforcement review",
              "First filing in May 2030"
            ]
          ]
        }
      },
      {
        "h": "What starts in 2029",
        "p": [
          "From January 1, 2029, income from transferring or exchanging virtual assets is classified as other income and separately taxed at 20 percent national tax plus local income tax after a basic deduction. Digital asset exchanges, wallet providers and others involved in transfers may have reporting or withholding duties. Non-residents and foreign companies have separate withholding rules. The deferral does not mean past transactions are taxed retroactively; it postpones the start of the tax."
        ]
      },
      {
        "h": "What to do before 2029",
        "p": [
          "Keep records of acquisition prices and dates for every asset, wallets and exchange statements, because pre-2029 holdings will get a deemed cost based on year-end price or actual cost and unverifiable cost gets a harsh rule. Review exchange reporting tools and whether your assets sit on Korean or overseas exchanges. Follow tax authority announcements and consult a Korean tax professional for personal planning, since laws and enforcement details may still change."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does virtual asset tax begin in Korea?",
        "a": "Under the current deferral reflected in 2026, taxation is scheduled to start on January 1, 2029, with first filing in May 2030."
      },
      {
        "q": "Was Korea's crypto tax supposed to start earlier?",
        "a": "Yes. It was legislated in 2020 to start in 2021 and deferred several times; the start date has moved repeatedly to January 2029."
      },
      {
        "q": "Are pre-2029 transactions taxed retroactively?",
        "a": "No. The deferral shifts the start date; only transfers on or after the effective date are within the new tax."
      },
      {
        "q": "Why should I keep records before 2029?",
        "a": "Pre-start holdings get special valuation rules like year-end price or actual cost, and unverifiable cost gets a 50 percent rule, so proof of purchase matters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "Korea 2.5 million won deduction",
        "d": "How the basic deduction works once tax begins."
      },
      {
        "h": "/qa/crypto-tax-korea-pre-2029-holdings-valuation.html",
        "t": "Pre-2029 holdings valuation",
        "d": "Deemed acquisition cost for assets held before the start date."
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Exchange reporting during deferral",
        "d": "What domestic exchanges must report even before tax starts."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-250-deduction-calculation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How does Korea's 2.5 million won crypto deduction work?",
    "shortQ": "Once the virtual asset tax begins, a resident can deduct 2.5 million won per year from virtual asset income when calculating taxable income. You sum gains and losses from virtual asset transfers for the year, subtract the 2.5 million won basic deduction, and tax only the remaining amount at 20 percent national tax plus 2 percent local income tax. Losses beyond the deduction generally do not carry over unless new rules allow it, and the deduction applies per person, not per account.",
    "title": "Korea Crypto Tax: The 2.5 Million Won Deduction | AutoCat",
    "desc": "Korea's virtual asset tax gives residents a 2.5 million won annual basic deduction on crypto income. Only taxable gain above it is taxed at 20% plus 2% local tax.",
    "keywords": "Korea crypto tax deduction, 2.5 million won crypto deduction, 가상자산 250만원 공제, Korea virtual asset basic deduction, crypto tax calculation Korea",
    "lede": "Korea's virtual asset tax design mirrors other separately taxed income: compute net income for the year, apply a basic deduction, and tax the balance at a fixed rate. The deduction is 2.5 million won per resident per year. It is not a tax credit and does not create a refund; if gains are below the deduction, no tax is due on them. Gains and losses across assets are netted before applying the deduction.",
    "short": [
      {
        "b": "2.5 million won per resident per year.",
        "t": "Deducted once from total annual virtual asset income, not per trade or exchange."
      },
      {
        "b": "Net gains first, then deduction.",
        "t": "Sum gains and losses, subtract expenses and the deduction, tax the remainder."
      },
      {
        "b": "Tax only above the threshold.",
        "t": "If net gain is 2.5 million won or less, taxable income is zero."
      }
    ],
    "blocks": [
      {
        "h": "Calculation order",
        "p": [
          "First calculate gain per transfer: transfer price minus acquisition cost and deductible expenses. Sum the gains and losses of all virtual assets for the year. Subtract the 2.5 million won basic deduction. Multiply the remaining taxable amount by 20 percent for national income tax, then add local income tax of 10 percent of the national tax, which is 2 percent of taxable income, for an effective 22 percent. Expenses include transaction fees and similar direct costs allowed by law."
        ],
        "code": {
          "lines": [
            "// simplified resident calculation",
            "// net = sum(transferValue - acquisitionCost - allowedExpenses)",
            "// taxable = max(0, net - 2,500,000)",
            "// nationalTax = taxable * 0.20",
            "// localTax = nationalTax * 0.10  // total effective 22%"
          ]
        },
        "table": {
          "head": [
            "Example",
            "Amount (won)"
          ],
          "rows": [
            [
              "Net gain for the year",
              "5,000,000"
            ],
            [
              "Basic deduction",
              "2,500,000"
            ],
            [
              "Taxable income",
              "2,500,000"
            ],
            [
              "National tax at 20 percent",
              "500,000"
            ],
            [
              "Local income tax at 10 percent of national tax",
              "50,000"
            ],
            [
              "Total tax",
              "550,000"
            ]
          ]
        }
      },
      {
        "h": "What the deduction does not do",
        "p": [
          "It does not apply per exchange, per coin or per transaction; it is one annual amount per resident. If you have a loss of 10 million won and a gain of 11 million won, your net is 1 million won, below the deduction, so no tax is due, but the remaining 1.5 million won of deduction is not refunded. Non-residents generally do not receive the basic deduction, and tax withheld at source may not reflect it."
        ]
      },
      {
        "h": "Record-keeping for the deduction",
        "p": [
          "The deduction is simple, but proving your net gain is the real work. Keep exchange trade histories, wallet records and fee statements. Unverifiable acquisition costs can lead to a deemed 50 percent acquisition cost, which may produce a much larger taxable gain than the deduction saves. Use consistent cost basis rules such as total average cost as required by Korean law."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much is the crypto tax deduction in Korea?",
        "a": "2.5 million won per resident per year from virtual asset income once the tax begins."
      },
      {
        "q": "Is the deduction applied per trade or per exchange?",
        "a": "No. It is a single annual basic deduction per resident, applied to total net virtual asset income for the year."
      },
      {
        "q": "If my gain is 2 million won, do I pay tax?",
        "a": "No. After the 2.5 million won deduction, taxable income is zero."
      },
      {
        "q": "Do non-residents get the 2.5 million won deduction?",
        "a": "Generally the basic deduction is for residents; non-residents are typically subject to withholding without it, subject to tax treaties."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "20 percent plus 2 percent local tax",
        "d": "How the tax rate combines national and local income tax."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Korea total average cost method",
        "d": "How acquisition cost is calculated for the gain."
      },
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "Unverifiable cost 50 percent rule",
        "d": "What happens when acquisition cost cannot be proven."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-20-percent-22-local",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Is Korea's crypto tax rate 20% or 22%?",
    "shortQ": "Both numbers describe the same rate. Korea taxes virtual asset income at 20 percent national income tax, and local income tax is 10 percent of the national tax, which equals 2 percent of the tax base. The combined effective rate is 22 percent on taxable virtual asset income. News reports often quote 20 percent as the headline rate and 22 percent as the total.",
    "title": "Korea Crypto Tax: 20% Plus 2% Local Income Tax | AutoCat",
    "desc": "Korea's crypto tax is 20% national income tax plus local income tax equal to 10% of national tax, making the combined effective rate 22% on taxable virtual asset income.",
    "keywords": "Korea crypto tax rate 22 percent, Korea crypto tax 20 percent, 가상자산 과세율 22%, Korean local income tax crypto, virtual asset tax rate Korea",
    "lede": "Korea's Income Tax Act imposes a separate 20 percent national tax on virtual asset income, classified as other income. Local governments also levy local income tax equal to 10 percent of the national income tax. Since 10 percent of 20 percent is two percentage points, the total burden is 22 percent of taxable income. Both figures appear in press coverage, and understanding the structure prevents calculation mistakes.",
    "short": [
      {
        "b": "National tax: 20 percent.",
        "t": "The 20% national rate plus 2% local income tax is applied to taxable virtual asset income after deductions."
      },
      {
        "b": "Local income tax: 10 percent of national tax.",
        "t": "Adds 2 percentage points of the taxable base."
      },
      {
        "b": "Combined effective rate: 22 percent.",
        "t": "20 percent plus 2 percent equals 22 percent of taxable income."
      }
    ],
    "blocks": [
      {
        "h": "How the rate is applied",
        "p": [
          "For taxable income of 1,000,000 won, national tax is 200,000 won and local income tax is 20,000 won, for a combined 220,000 won, which is 22 percent of taxable income. Virtual asset income is taxed separately from salary or business income, so it does not push your other income into higher progressive brackets and is not reduced by most personal deductions other than the 2.5 million won basic deduction."
        ],
        "table": {
          "head": [
            "Taxable income (won)",
            "National 20%",
            "Local 2% effective",
            "Total 22%"
          ],
          "rows": [
            [
              "1,000,000",
              "200,000",
              "20,000",
              "220,000"
            ],
            [
              "5,000,000",
              "1,000,000",
              "100,000",
              "1,100,000"
            ],
            [
              "10,000,000",
              "2,000,000",
              "200,000",
              "2,200,000"
            ]
          ]
        }
      },
      {
        "h": "What is excluded from the rate",
        "p": [
          "The rate applies to net gain after the basic deduction and allowed expenses, not gross sale proceeds. Fees paid to exchanges are generally deductible expenses where they qualify, reducing the tax base. The rate is not a withholding only: the taxpayer reports and pays through the comprehensive income tax return, while certain non-resident payments may be subject to withholding at source."
        ]
      },
      {
        "h": "Compare with other income",
        "p": [
          "Because it is separate taxation, the 20 plus 2 percent rate applies regardless of your salary bracket, though other income categories have different progressive rates and deductions. Some tax reforms could change the rate or add a higher bracket for large gains; as always, the current law at the time of filing governs, so confirm the rates for the 2029 tax year when rules are finalized."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Korea's crypto tax rate 20% or 22%?",
        "a": "It is 20 percent national tax plus local income tax equal to 10 percent of that national tax, making 22 percent in total on taxable income."
      },
      {
        "q": "Does crypto tax add to my salary tax bracket?",
        "a": "No. Virtual asset income is separately taxed as other income, so it does not change progressive rates on salary or business income."
      },
      {
        "q": "Is the 22% rate applied to total sale value?",
        "a": "No. It applies only to taxable net gain after acquisition cost, allowed expenses and the 2.5 million won deduction."
      },
      {
        "q": "Is the rate withheld automatically?",
        "a": "Residents generally report and pay via the comprehensive income tax return; certain non-resident payments may be subject to withholding."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "Korea 2.5 million won deduction",
        "d": "How the deduction reduces the taxable amount before the 22 percent rate."
      },
      {
        "h": "/qa/crypto-tax-korea-separate-other-income.html",
        "t": "Other income and separate taxation",
        "d": "The legal classification behind the rate."
      },
      {
        "h": "/qa/crypto-tax-korea-nonresident-withholding.html",
        "t": "Non-resident withholding",
        "d": "How the rate applies to Korean-source income of non-residents."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-separate-other-income",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How is crypto income classified in Korea (other income, separate taxation)?",
    "shortQ": "Under Korea's planned virtual asset tax, income from transferring or exchanging virtual assets is classified as other income under the Income Tax Act and separately taxed. That means the gain is not aggregated with salary or business income for progressive rates; instead it is taxed at a flat national rate of 20 percent plus 2 percent local income tax after the 2.5 million won basic deduction, and reported on the comprehensive income tax return the following May.",
    "title": "Korea Crypto Tax: Other Income, Separate Taxation | AutoCat",
    "desc": "Korean virtual asset transfer income is other income subject to separate taxation at a flat 20% national plus 2% local rate after the 2.5 million won deduction, not added to salary.",
    "keywords": "Korea crypto other income, separate taxation virtual asset Korea, 기타소득 분리과세 가상자산, Korean income tax crypto classification, crypto tax filing Korea",
    "lede": "Korea classifies income by category, each with its own rules. Virtual asset income from sales and exchanges was placed in the other income category and given separate taxation: the rate does not depend on total income. This differs from comprehensive taxation where all income is added and taxed at progressive rates. Separate taxation simplifies the rate but limits deductions and loss offsets compared with business income.",
    "short": [
      {
        "b": "Classified as other income.",
        "t": "Virtual asset transfer gains sit under other income in the Income Tax Act."
      },
      {
        "b": "Separately taxed at 22 percent.",
        "t": "Flat 20 percent national plus 2 percent local on taxable gain."
      },
      {
        "b": "No aggregation with salary.",
        "t": "Separate taxation means it does not change your salary bracket."
      }
    ],
    "blocks": [
      {
        "h": "What separate taxation means",
        "p": [
          "With comprehensive taxation, all income is summed and taxed at progressive rates, and many deductions and credits apply. Separate taxation computes tax on the virtual asset income alone at a fixed rate, then adds it to your total tax. Your salary is taxed separately and unaffected by crypto gains. This classification also determines which expenses are deductible and whether losses can offset other income, which they generally cannot."
        ],
        "table": {
          "head": [
            "Feature",
            "Separate taxation for virtual assets"
          ],
          "rows": [
            [
              "Tax base",
              "Virtual asset net income for the year"
            ],
            [
              "Basic deduction",
              "2.5 million won per resident"
            ],
            [
              "Rate",
              "20 percent national plus 2 percent local"
            ],
            [
              "Aggregation with salary",
              "None"
            ],
            [
              "Loss offset against salary",
              "Generally not allowed"
            ],
            [
              "Reporting",
              "Comprehensive income tax return in May of following year"
            ]
          ]
        }
      },
      {
        "h": "What counts as the taxable event",
        "p": [
          "Income arises when a virtual asset is transferred or exchanged for another virtual asset or for goods and services, with certain exceptions. Moving assets between your own wallets is not a taxable disposition. Staking rewards, airdrops, mining income and lending interest may be treated differently from simple purchase and sale gains under detailed rules, so separate records and advice are needed for those."
        ]
      },
      {
        "h": "Filing obligations",
        "p": [
          "Even with separate taxation, the income is reported on the comprehensive income tax return (종합소득세 신고) filed by May 31 of the following year, typically through Hometax. Taxpayers with only separate other income may still have filing obligations if tax is due. Keep exchange statements, computation sheets and evidence of acquisition cost, because the burden of proving cost falls on the taxpayer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Korean crypto income other income?",
        "a": "Yes. Virtual asset transfer income is classified as other income and subject to separate taxation."
      },
      {
        "q": "Does separate taxation mean I cannot deduct expenses?",
        "a": "Only expenses allowed by law for that income, such as qualifying fees, are deductible. It does not allow the broad deductions of business income."
      },
      {
        "q": "Do I still file a tax return if it is separate taxation?",
        "a": "Yes. It is reported on the annual comprehensive income tax return in May of the following year."
      },
      {
        "q": "Is moving crypto between my own wallets taxed?",
        "a": "No. Transfers between wallets you own are not dispositions, though fees still matter for cost basis records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "20 percent plus 2 percent local tax",
        "d": "The flat rate applied under separate taxation."
      },
      {
        "h": "/qa/crypto-tax-korea-filing-may-next-year.html",
        "t": "Filing in May of next year",
        "d": "How the comprehensive income return works."
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-trade-to-coin-swap.html",
        "t": "Coin-to-coin swaps in Korea",
        "d": "When exchanging one virtual asset for another is taxable."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-total-average-cost-method",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Which cost-basis method does Korea require for crypto?",
    "shortQ": "Korea uses the total average cost method for virtual assets: the acquisition cost of a transfer is the average cost of all units of that virtual asset held, calculated by dividing total acquisition value by total quantity using a moving average. Each acquisition updates the average, and sales or exchanges are measured against that average. Different virtual assets are tracked separately, and special rules apply to pre-start holdings and unverifiable cost.",
    "title": "Korea Crypto Cost Basis: Total Average Method | AutoCat",
    "desc": "Korea requires the total average cost method for virtual assets, a moving average of total acquisition value over quantity per asset. How to calculate it and common pitfalls.",
    "keywords": "Korea crypto cost basis, total average method virtual asset, 총평균법 가상자산, moving average crypto tax Korea, crypto acquisition cost Korea",
    "lede": "Korea's virtual asset tax uses the total average cost method, called 총평균법 in Korean. Unlike specific identification or FIFO, the cost of each unit is the moving average of everything acquired up to that point. This is similar to the average cost basis used in some mutual fund tax systems. It simplifies record-keeping in theory, but exchanges and wallets must produce complete acquisition histories to compute the average correctly.",
    "short": [
      {
        "b": "Moving average cost per asset.",
        "t": "Total acquisition value divided by total units held, updated with each buy or receipt."
      },
      {
        "b": "Per virtual asset, not portfolio-wide.",
        "t": "BTC average applies to BTC sales, ETH to ETH sales."
      },
      {
        "b": "Complete history matters.",
        "t": "Missing acquisitions distort the average and can lead to a 50 percent deemed cost penalty."
      }
    ],
    "blocks": [
      {
        "h": "How the moving average is computed",
        "p": [
          "Start with total units and total cost of an asset. On each acquisition, add the new units and cost, including purchase price and qualifying fees, then divide total cost by total units for the new average. On a sale or exchange, use the current average as the acquisition cost for the sold units, and reduce total units by the sold amount. Receipts like staking rewards or airdrops enter the average at their taxable value when included in income."
        ],
        "code": {
          "lines": [
            "// simplified average cost update",
            "// buy 1 BTC for 50,000,000 -> avg 50,000,000",
            "// buy 1 BTC for 70,000,000 -> totalQty 2, totalCost 120,000,000, avg 60,000,000",
            "// sell 1 BTC for 80,000,000 -> gain = 80,000,000 - 60,000,000 = 20,000,000",
            "// remaining qty 1, remaining cost basis 60,000,000"
          ]
        }
      },
      {
        "h": "Accounting for fees and rewards",
        "p": [
          "Direct transaction fees paid to acquire an asset can generally be included in its acquisition cost, while selling fees reduce proceeds; check the rules and whether a fee is also tallied against the unit's cost. Staking rewards and airdrops create income and also become part of your holding cost at their value when recognized. Consistency is critical: if you treat rewards one way for income, use the same basis when later selling them."
        ],
        "table": {
          "head": [
            "Event",
            "Effect on average cost"
          ],
          "rows": [
            [
              "Buy with quote currency",
              "Add units and total cost including qualifying fees"
            ],
            [
              "Coin-to-coin exchange",
              "Dispose of the sold asset at average cost; add received asset at fair value"
            ],
            [
              "Staking reward or airdrop",
              "Recognize income and add units at recognized value"
            ],
            [
              "Wallet transfer",
              "No change to average, but record fee if paid"
            ],
            [
              "Sell",
              "Dispose at current average cost, gain equals proceeds minus average cost"
            ]
          ]
        }
      },
      {
        "h": "Special rules and record-keeping",
        "p": [
          "For virtual assets acquired before the tax start date, a special deemed cost rule may use the larger of actual cost or year-end market value. If acquisition cost cannot be verified, a 50 percent deemed acquisition cost rule applies, which is usually much worse than the actual average. Keep exchange trade history, wallet exports and records of airdrops or transfers between exchanges so the average is complete."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Korea use FIFO or average cost for crypto?",
        "a": "Korea uses the total average cost method, a moving average per virtual asset, rather than FIFO or specific identification."
      },
      {
        "q": "Is the average cost calculated across all coins together?",
        "a": "No. The total average cost is calculated separately for each virtual asset, so BTC uses only BTC acquisitions and ETH uses only ETH acquisitions."
      },
      {
        "q": "Do fees count in acquisition cost?",
        "a": "Qualifying direct fees can generally be included in acquisition cost or offset proceeds depending on the rule; verify with current guidance."
      },
      {
        "q": "What happens if I lack purchase records?",
        "a": "Unverifiable acquisition cost can be treated as 50 percent of the transfer value, increasing taxable gain significantly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-pre-2029-holdings-valuation.html",
        "t": "Pre-2029 holdings valuation",
        "d": "Deemed cost rule for assets acquired before the tax start."
      },
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "Unverifiable cost 50 percent rule",
        "d": "Penalty for missing acquisition records."
      },
      {
        "h": "/qa/crypto-portfolio-average-cost-vs-fifo.html",
        "t": "Average cost versus FIFO",
        "d": "How basis methods differ across tax systems."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-pre-2029-holdings-valuation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How is acquisition cost set for crypto already held when Korea's tax starts?",
    "shortQ": "For virtual assets acquired before the tax start date, Korea provides a special deemed acquisition cost: the acquisition cost can be treated as the larger of the actual acquisition cost and the market value at the end of the prior year (December 31, 2028 for a 2029 start). This prevents taxing the entire pre-tax history of past gains when assets are sold after 2029. Confirm the exact valuation date and rules in the final enforcement decree.",
    "title": "Korea Deemed Cost: Year-End Price vs Actual Cost | AutoCat",
    "desc": "Korea gives pre-2029 crypto holdings a deemed acquisition cost equal to the higher of actual cost or year-end 2028 market value, avoiding retroactive taxation of past gains.",
    "keywords": "Korea crypto deemed acquisition cost, pre-2029 crypto valuation, 의제취득가액 가상자산, 2028 year-end price crypto Korea, crypto grandfathered cost Korea",
    "lede": "If tax applied to assets bought years before the start date using only their original cost, gains earned before the tax began would be taxed retroactively. Korea addressed this with a transitional deemed acquisition cost rule for pre-start holdings: taxpayers can use the larger of actual acquisition cost and the market value at the end of the year before the start date. For a January 1, 2029 start, that valuation date is expected to be December 31, 2028.",
    "short": [
      {
        "b": "Deemed cost for pre-start assets.",
        "t": "Use the higher of actual cost and year-end market value before 2029."
      },
      {
        "b": "Avoids retroactive tax.",
        "t": "Post-2029 gain is measured from the deemed cost rather than years-old prices."
      },
      {
        "b": "Check the final rules.",
        "t": "Valuation date, exchange price sources and unverifiable cost rules are in the enforcement decree."
      }
    ],
    "blocks": [
      {
        "h": "How the deemed cost is chosen",
        "p": [
          "For virtual assets acquired before January 1, 2029, the acquisition cost is the greater of the actual acquisition price and the market value as of December 31, 2028. If the asset is worth more at the end of 2028 than when bought, the year-end value is used, lowering future tax. If it fell in value, the actual higher cost is used. The taxpayer generally chooses the favorable option by documenting both."
        ],
        "table": {
          "head": [
            "Situation",
            "Deemed acquisition cost"
          ],
          "rows": [
            [
              "Bought at 10M won, worth 30M won on 2028-12-31",
              "30M won, the larger value"
            ],
            [
              "Bought at 30M won, worth 10M won on 2028-12-31",
              "30M won, the actual cost"
            ],
            [
              "Unverifiable acquisition cost",
              "50 percent of transfer price rule may apply"
            ],
            [
              "Assets acquired during 2029",
              "Regular cost basis applies, no deemed rule"
            ]
          ]
        }
      },
      {
        "h": "Value at year-end",
        "p": [
          "Market value is generally determined from prices on domestic and overseas virtual asset exchanges at the relevant time, averaged or selected by rules in the enforcement decree. The exact valuation date for the deemed cost is tied to the tax start; if the start date changes again, the year-end date changes with it. Keep year-end account screenshots, exchange price files and wallet snapshots as evidence."
        ]
      },
      {
        "h": "Interaction with total average cost",
        "p": [
          "For assets held before 2029, the deemed cost enters your cost basis record and subsequent acquisitions and sales use the total average method from that starting point. If you buy and sell the same asset after 2029, keep track of which units were pre-2029. Software may not handle the deemed cost automatically, so review calculations or use a tax tool that supports Korean rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the deemed acquisition cost for Korean crypto tax?",
        "a": "For assets held before the tax start, it is the larger of actual acquisition cost and the market value at the end of the year before the start, expected to be December 31, 2028 for a 2029 start."
      },
      {
        "q": "Why does Korea use a deemed cost for pre-2029 holdings?",
        "a": "To avoid taxing gains that accrued before the tax start date when pre-existing holdings are sold later."
      },
      {
        "q": "What if my acquisition cost is not verifiable?",
        "a": "A special rule treats 50 percent of the transfer price as acquisition cost, which is usually worse than using actual or year-end value."
      },
      {
        "q": "Does the deemed cost apply to coins bought in 2029?",
        "a": "No. Assets acquired on or after the start date use regular acquisition cost rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "Unverifiable cost 50 percent rule",
        "d": "What happens when there is no proof of acquisition cost."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "How the deemed cost combines with the average cost basis."
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "Korea crypto tax 2029 timeline",
        "d": "Why the valuation date follows the deferred start date."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-unverifiable-cost-50-percent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "What happens in Korea if my crypto acquisition cost cannot be proven?",
    "shortQ": "If the acquisition cost of a virtual asset cannot be verified, Korea treats 50 percent of the transfer price as the acquisition cost. That means your taxable gain is effectively half of the sale proceeds before deductions, which is usually much higher than the real gain and can lead to paying tax even on a loss. Keep exchange trade histories, bank transfer records and wallet records to prove cost, including for pre-2029 holdings.",
    "title": "Korea Crypto Tax: 50% Deemed Cost Rule | AutoCat",
    "desc": "If Korean tax authorities cannot verify your crypto acquisition cost, a deemed cost of 50% of the transfer price applies. Keeps records to avoid paying tax on half your sale value.",
    "keywords": "Korea crypto 50 percent deemed cost, unverifiable acquisition cost crypto Korea, 가상자산 의제취득가액 50%, crypto tax Korea missing records, cost basis proof Korea",
    "lede": "Korean tax law needs acquisition cost to compute gain, and many crypto investors traded on early exchanges that no longer exist or lost records. Where cost cannot be verified, the law falls back to a fixed deemed acquisition cost of 50 percent of the transfer value. This is a punitive backstop: it assumes half the sale proceeds are gain, regardless of actual cost. For assets purchased years ago and sold at a loss, this rule can produce a tax bill when there should be none.",
    "short": [
      {
        "b": "Deemed cost is 50 percent of sale proceeds.",
        "t": "When acquisition cost cannot be proven, half the transfer price is treated as cost."
      },
      {
        "b": "Can tax a real loss.",
        "t": "If you bought high and sold low, 50 percent cost still leaves a taxable amount."
      },
      {
        "b": "Records are the best defense.",
        "t": "Keep exchange statements, bank records and wallet history to document actual cost."
      }
    ],
    "blocks": [
      {
        "h": "Why records matter",
        "p": [
          "The 50 percent rule applies only when acquisition cost cannot be verified. Exchange trade history exports showing buys and the price paid, bank or fiat statements matching deposits, and on-chain records of received assets with dated valuations can all support actual cost. For coins from airdrops, mining or hard forks, value at receipt may be the basis, so record the date and price then."
        ],
        "table": {
          "head": [
            "Evidence",
            "Use"
          ],
          "rows": [
            [
              "Exchange trade statement",
              "Buy price, date, quantity and fees"
            ],
            [
              "Bank transfer or payment record",
              "Links fiat paid to crypto received"
            ],
            [
              "Wallet transaction history",
              "Transfers, receives and fee records"
            ],
            [
              "Year-end price files for 2028",
              "Support deemed cost for pre-2029 holdings"
            ],
            [
              "Airdrop or mining documentation",
              "Value at receipt for income and basis"
            ]
          ]
        }
      },
      {
        "h": "Difference from the pre-2029 deemed cost rule",
        "p": [
          "The pre-2029 rule lets you choose the larger of actual cost or year-end market value, which is generous. The 50 percent rule is different: it applies when cost cannot be verified and uses half of the transfer price, which could be far below the year-end value if the coin rose after 2028. Taxpayers should try to reconstruct cost records and use the regular or pre-start rule instead of falling into this backstop."
        ]
      },
      {
        "h": "Reconstructing old cost",
        "p": [
          "For lost exchange records, check email receipts, bank statements for fiat transfers, and exchange support requests for archived trade histories. On-chain receives can be valued using historical price data for that date. If the records are incomplete, a tax professional can help document the best available evidence and methods before filing."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the 50 percent rule in Korean crypto tax?",
        "a": "When acquisition cost cannot be verified, 50 percent of the transfer price is treated as acquisition cost, making half the sale proceeds taxable gain."
      },
      {
        "q": "Is that 50 percent a deduction or a deemed cost?",
        "a": "It is a deemed acquisition cost, not an additional deduction. It replaces your cost basis."
      },
      {
        "q": "How do I avoid the 50 percent rule?",
        "a": "Keep or reconstruct proof of acquisition cost such as exchange trade history, bank records and historical price records."
      },
      {
        "q": "Does the 50 percent rule apply to pre-2029 holdings too?",
        "a": "The special pre-2029 deemed cost rule may apply if eligible; the 50 percent rule applies where acquisition cost is unverifiable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-pre-2029-holdings-valuation.html",
        "t": "Pre-2029 holdings valuation",
        "d": "The more favorable deemed cost based on year-end value."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "How cost is normally calculated with complete records."
      },
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "Downloading Upbit statements",
        "d": "Getting exchange records for cost basis."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-loss-carryforward-proposal",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Can crypto losses be carried forward in Korea?",
    "shortQ": "Under the basic virtual asset tax design, losses from virtual asset transfers do not carry forward to future years; each year is calculated separately. A proposal was raised to allow carrying virtual asset losses forward for up to three years to offset future virtual asset gains, which would ease this. Whether it is enacted must be confirmed in the final law and enforcement decree before the 2029 start.",
    "title": "Korea Crypto Loss Carry-Forward: 3-Year Proposal | AutoCat",
    "desc": "Korean crypto tax as designed does not carry losses forward between years. A proposed 3-year loss carry-forward could allow offsetting future crypto gains if enacted; check final rules.",
    "keywords": "Korea crypto loss carryforward, 가상자산 이월결손금 3년, crypto tax loss offset Korea, Korea virtual asset loss deduction, loss carryforward proposal crypto",
    "lede": "Losses within a single year reduce gains from other virtual asset sales for that year. But if total losses exceed gains, the excess generally cannot offset future years' crypto gains or your salary under the separate taxation design. Taxpayer concerns led to a proposal allowing three-year loss carry-forward for virtual asset income, similar to business income rules. The status of this proposal depends on the final legislation.",
    "short": [
      {
        "b": "Baseline: no carry-forward.",
        "t": "Excess losses in one year generally cannot offset gains in another year."
      },
      {
        "b": "Same-year netting allowed.",
        "t": "Losses on one coin can reduce gains on another within the same tax year."
      },
      {
        "b": "3-year proposal pending.",
        "t": "A proposal would allow carrying losses forward up to three years if passed."
      }
    ],
    "blocks": [
      {
        "h": "Same-year netting versus carry-forward",
        "p": [
          "Within a year, all virtual asset gains and losses are combined. If you lost 5 million won on one asset and gained 8 million won on another, net gain is 3 million won before the basic deduction. If you lost 8 million won and gained 3 million won, net is a 5 million won loss; under baseline rules that loss is not usable against next year's gains or your other income. Loss carry-forward proposals aim to change the second case."
        ],
        "table": {
          "head": [
            "Situation",
            "Baseline",
            "If 3-year carry-forward enacted"
          ],
          "rows": [
            [
              "Loss 5M, gain 8M same year",
              "Net gain 3M",
              "Same netting"
            ],
            [
              "Loss 8M, gain 3M same year",
              "5M loss wasted",
              "Carry 5M loss forward up to 3 years"
            ],
            [
              "Next year gain 7M",
              "Tax on 7M minus 2.5M deduction",
              "Offset by carried loss first, subject to rules"
            ],
            [
              "Loss from other income",
              "Not usable",
              "Not usable"
            ]
          ]
        }
      },
      {
        "h": "Why carry-forward matters",
        "p": [
          "Crypto markets are volatile. Without carry-forward, a bad year creates an unrecoverable loss while a good year is taxed, producing tax on lifetime gains that exceed actual net profit. With a three-year carry option, investors can offset subsequent gains, but they must file and document the loss properly in the loss year and maintain records across years."
        ]
      },
      {
        "h": "What to track now",
        "p": [
          "Keep annual records of realized gains and losses with acquisition cost evidence, since even if carry-forward is not yet law, later rules might require a filed loss schedule. Track whether the proposed amendment is included in the final virtual asset tax bill before 2029. Ask a Korean tax professional how any carry-forward interacts with the deemed cost rules for pre-2029 holdings."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I deduct Korean crypto losses from next year's gains?",
        "a": "Under the base design, no. Excess virtual asset losses generally do not carry forward, though a 3-year carry-forward proposal has been discussed."
      },
      {
        "q": "Can crypto losses offset my salary income in Korea?",
        "a": "No. Virtual asset income is separately taxed and losses cannot offset other income categories under the basic design."
      },
      {
        "q": "Can I offset one coin's loss against another coin's gain in the same year?",
        "a": "Yes. Gains and losses from virtual asset transfers within the same tax year are netted before the basic deduction."
      },
      {
        "q": "Has Korea enacted 3-year crypto loss carry-forward?",
        "a": "A proposal exists, but its enactment depends on the final legislation; confirm the current law before the tax start in 2029."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-separate-other-income.html",
        "t": "Other income and separate taxation",
        "d": "Why losses do not offset other income categories."
      },
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "Korea 2.5 million won deduction",
        "d": "How net gains and losses are calculated before deduction."
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "Korea crypto tax timeline",
        "d": "Start date and pending changes to watch."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-filing-may-next-year",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "When and how do Korean residents file crypto tax?",
    "shortQ": "Korean residents report virtual asset income on the comprehensive income tax return (종합소득세 신고) filed from May 1 to May 31 of the following year, so 2029 virtual asset income is reported in May 2030. The return is filed through the National Tax Service Hometax system or by paper, with tax calculated and paid by the deadline; late filing or payment incurs penalties. Keep exchange and wallet records ready before filing season.",
    "title": "Korea Crypto Tax Filing: May Comprehensive Return | AutoCat",
    "desc": "Korean residents file 2029 crypto income in May 2030 on the comprehensive income tax return through Hometax, paying 20% national plus 2% local tax. Prepare records early.",
    "keywords": "Korea crypto tax filing deadline, 종합소득세 신고 가상자산, Korea virtual asset tax return May, Hometax crypto tax, Korean resident crypto filing 2030",
    "lede": "Virtual asset income is reported together with other income on the annual comprehensive income tax return, even though it is separately taxed. For residents, the filing period is May 1 to May 31 of the year after the income year. Since tax starts in January 2029, the first filing is expected in May 2030. Filing includes computing net gains, applying the 2.5 million won deduction and paying national and local income tax.",
    "short": [
      {
        "b": "File in May of the following year.",
        "t": "The filing window is May 1 to May 31, so 2029 income is filed in May 2030."
      },
      {
        "b": "Report on the comprehensive return.",
        "t": "Virtual asset income belongs on the 종합소득세 신고, usually through Hometax."
      },
      {
        "b": "Calculate and pay by deadline.",
        "t": "Tax is due with the return; late filing or underpayment adds penalties."
      }
    ],
    "blocks": [
      {
        "h": "Preparing the calculation",
        "p": [
          "Before filing, compile a full list of disposals for the year with acquisition cost per the total average method and fees. Net all gains and losses for virtual assets, subtract the 2.5 million won deduction, and compute 22 percent tax on the remainder. Employees with salary income file the same comprehensive return and may already have a salary filing, but virtual asset income must be included and tax paid separately."
        ],
        "table": {
          "head": [
            "Step",
            "Detail"
          ],
          "rows": [
            [
              "1. Gather records",
              "Exchange statements, wallet transfers, fee records, airdrop and staking income"
            ],
            [
              "2. Compute gains",
              "Transfer value minus average cost and allowed expenses per asset"
            ],
            [
              "3. Net and deduct",
              "Sum gains and losses, subtract 2,500,000 won"
            ],
            [
              "4. Calculate tax",
              "20 percent national plus 2 percent local on taxable balance"
            ],
            [
              "5. File and pay",
              "Submit return and pay by May 31 via Hometax or tax office"
            ]
          ]
        }
      },
      {
        "h": "Filing channels and help",
        "p": [
          "Hometax online filing is standard, and many resident taxpayers use a tax accountant or a tax software service that imports exchange data. The NTS may provide pre-filled data from domestic exchanges as reporting requirements expand, but taxpayers remain responsible for completeness and accuracy. If you have complex cases like staking, DeFi, airdrops or overseas exchanges, consult a professional."
        ]
      },
      {
        "h": "Late filing and penalties",
        "p": [
          "Missing the filing deadline or paying too little can lead to penalties such as a late filing penalty and late payment interest, plus unfiled tax penalties. Amended returns and corrections are possible if records change, but avoid waiting until the deadline. Keep the filed return, payment receipts and supporting records for the statutory retention period."
        ]
      }
    ],
    "faq": [
      {
        "q": "When do Koreans file crypto taxes?",
        "a": "From May 1 to May 31 of the following year on the comprehensive income tax return; 2029 income is expected to be filed in May 2030."
      },
      {
        "q": "Do I file crypto tax separately from salary income?",
        "a": "No. It goes on the same comprehensive income tax return, though it is taxed separately at the virtual asset rate."
      },
      {
        "q": "How do I file?",
        "a": "Through the National Tax Service Hometax system, by paper, or with a tax accountant or tax filing software."
      },
      {
        "q": "What happens if I file late?",
        "a": "Late filing and late payment penalties apply, so prepare records and file before May 31."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "Korean crypto tax rate",
        "d": "The 20 plus 2 percent rate applied on the return."
      },
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "Downloading Upbit statements",
        "d": "Getting domestic exchange data for the filing."
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Overseas exchange reporting",
        "d": "Additional reporting for assets held on foreign exchanges."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-nonresident-withholding",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How is a non-resident's Korean crypto gain withheld?",
    "shortQ": "For Korean-source virtual asset income paid to a non-resident, the Korean payer generally withholds income tax at source at 20 percent national plus 2 percent local, for 22 percent, without the resident basic deduction unless a tax treaty reduces it. The withholding agent files the withholding return and pays the tax. Check across borders: exchange procedures, treaty eligibility and refund claims require professional advice.",
    "title": "Korea Non-Resident Crypto Withholding Rules | AutoCat",
    "desc": "Korean-source virtual asset income paid to non-residents is generally subject to 22% withholding by the payer, without the resident deduction unless a treaty applies. How it works.",
    "keywords": "Korea nonresident crypto withholding, Korean withholding tax crypto, 비거주자 가상자산 원천징수, 22 percent withholding nonresident Korea, crypto tax treaty Korea",
    "lede": "Non-residents and foreign corporations can earn Korean-source income from virtual assets, for example from trading on a Korean exchange or receiving payment from a Korean resident. Korean tax rules generally require the person paying Korean-source income to withhold income tax and report it to the National Tax Service. For virtual asset income, the rate is typically 20 percent national plus 2 percent local, with treaty relief possible.",
    "short": [
      {
        "b": "Withholding by Korean payer.",
        "t": "The Korean payer deducts and remits tax at the applicable rate on payment."
      },
      {
        "b": "Typical rate 22 percent.",
        "t": "20 percent national plus 2 percent local without the resident basic deduction."
      },
      {
        "b": "Treaties may reduce it.",
        "t": "A tax treaty may limit Korean tax; refund or reduction procedures need documentation."
      }
    ],
    "blocks": [
      {
        "h": "How withholding works",
        "p": [
          "The withholding agent must withhold tax at payment, issue a withholding statement, and file and pay the tax within the statutory deadline. For non-residents, separate taxation typically uses the same 20 percent national rate plus local tax, but without the 2.5 million won resident basic deduction. Some payments and platforms may fall under special rules or practical gaps in whether an exchange acts as a withholding agent, so non-residents should not assume no tax is owed just because nothing was withheld."
        ],
        "table": {
          "head": [
            "Item",
            "Typical treatment"
          ],
          "rows": [
            [
              "Taxpayer",
              "Non-resident individual or foreign corporation"
            ],
            [
              "Tax base",
              "Korean-source virtual asset income"
            ],
            [
              "Rate",
              "20 percent national plus 2 percent local unless treaty reduces"
            ],
            [
              "Basic deduction",
              "Resident deduction generally not granted"
            ],
            [
              "Withholding agent",
              "Korean payer or platform, with reporting duties"
            ],
            [
              "Treaty relief",
              "May reduce rate; apply through NTS or withhold-later procedures"
            ]
          ]
        }
      },
      {
        "h": "Treaty and practical considerations",
        "p": [
          "Korea's tax treaties may reduce tax on other income or capital gains, but many treaties do not clearly address virtual assets, so the analysis depends on the treaty and facts. Claiming treaty benefits may require a residency certificate and tax forms filed with the payer. Refunds of over-withheld tax can be claimed from the NTS within the statutory period."
        ]
      },
      {
        "h": "What to prepare",
        "p": [
          "Non-residents should identify their Korean-source income, keep exchange statements and payment records, and confirm whether a Korean payer withheld tax. If moving between tax residencies, consider how timing of sales affects Korean-source treatment. Because cross-border virtual asset tax is complex and changing, consult Korean and home-country tax professionals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Korean withholding rate on non-resident crypto income?",
        "a": "Typically 20 percent national tax plus 2 percent local income tax, for 22 percent, unless a tax treaty provides a lower rate."
      },
      {
        "q": "Do non-residents get the 2.5 million won deduction?",
        "a": "The basic deduction is generally for residents; non-residents usually do not receive it."
      },
      {
        "q": "Who withholds tax for a non-resident?",
        "a": "The Korean payer of Korean-source income acts as withholding agent, with reporting and payment duties."
      },
      {
        "q": "Can a tax treaty reduce Korean crypto withholding?",
        "a": "Possibly, but many treaties are unclear on virtual assets; review the specific treaty and file required residency and treaty documentation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "Korean crypto tax rate",
        "d": "The same 20 plus 2 percent rate applied to residents."
      },
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "Resident basic deduction",
        "d": "The 2.5 million won deduction non-residents generally do not receive."
      },
      {
        "h": "/qa/crypto-tax-us-nonresident-alien-crypto.html",
        "t": "US non-resident alien crypto tax",
        "d": "Another country's treatment of non-resident crypto income."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-exchange-trade-to-coin-swap",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Is a coin-to-coin swap taxed in Korea?",
    "shortQ": "Yes, once the virtual asset tax starts, exchanging one virtual asset for another is treated as a transfer and is taxable. The gain is generally the value of the asset received at the time of exchange minus the acquisition cost of the asset given up, measured using the total average cost method. Before the 2029 start, the new virtual asset tax does not apply, but related reporting rules and exchange data submission still exist.",
    "title": "Korea Crypto-to-Crypto Swap Tax Treatment | AutoCat",
    "desc": "In Korea, coin-to-coin swaps are taxable transfers under the virtual asset tax from 2029, with gain measured as value received minus average cost of coin given up. Records are essential.",
    "keywords": "Korea coin to coin swap tax, crypto to crypto taxable Korea, 가상자산 교환 과세, Korea virtual asset exchange tax, coin swap cost basis Korea",
    "lede": "Many crypto investors only trade between coins and never cash out to won or dollars. Korean tax law does not wait for a cash-out: the taxable event is the transfer of a virtual asset, and an exchange for another virtual asset counts as a transfer. When you swap BTC for ETH, you dispose of BTC at its value and acquire ETH at that same value, realizing a gain or loss measured against BTC's cost basis.",
    "short": [
      {
        "b": "Coin swaps are taxable transfers.",
        "t": "Exchanging one virtual asset for another is a disposition when tax starts."
      },
      {
        "b": "Gain = value received minus cost.",
        "t": "Use the market value of the asset received minus the total average cost of the asset given."
      },
      {
        "b": "New acquisition cost for received coin.",
        "t": "The received asset enters your holdings at its exchange-time value."
      }
    ],
    "blocks": [
      {
        "h": "How a swap is computed",
        "p": [
          "Suppose you bought 1 BTC for 50 million won and swap it for ETH when BTC is worth 70 million won. You realize a 20 million won gain on BTC, and your ETH gets a 70 million won acquisition cost. If later ETH doubles and you sell, you pay tax again only on the new gain above 70 million won. Every swap resets the cost basis of the received asset to its value at the swap date."
        ],
        "table": {
          "head": [
            "Step",
            "Amount"
          ],
          "rows": [
            [
              "BTC average cost",
              "50,000,000 won"
            ],
            [
              "Market value at swap to ETH",
              "70,000,000 won"
            ],
            [
              "Realized gain on BTC",
              "20,000,000 won"
            ],
            [
              "ETH acquisition cost",
              "70,000,000 won"
            ]
          ]
        },
        "code": {
          "lines": [
            "// one swap example",
            "// dispose BTC: proceeds = value of ETH received at swap time",
            "// gain = ethValueReceived - btcAverageCost_BTCSold",
            "// add ETH to holdings with acquisition cost = ethValueReceived"
          ]
        }
      },
      {
        "h": "Practical tracking challenges",
        "p": [
          "Coin swaps often happen inside exchanges or DeFi protocols and may not appear as fiat transactions, so taxpayers forget them. Each swap creates a disposal and a new acquisition, and multiple swaps per day multiply record complexity. Using the total average cost method requires tracking every acquisition and disposal of each asset in order. Export exchange trade histories and DeFi transaction histories to reconstruct swaps."
        ]
      },
      {
        "h": "Pre-2029 trades and reporting",
        "p": [
          "The virtual asset tax starts in 2029, so swaps before then are not taxed under that new tax; pre-start holdings get a deemed cost at the end of 2028. Still, exchanges submit transaction data to tax authorities, so volumes are visible. If you swap after 2029, software or a tax adviser should calculate gains on the average-cost basis with all prior records."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a crypto-to-crypto swap taxable in Korea?",
        "a": "Yes, once the virtual asset tax begins. Exchanging one virtual asset for another counts as a transfer, with gain measured against the disposed asset's average cost."
      },
      {
        "q": "Do I only pay tax when I convert to Korean won?",
        "a": "No. The taxable event is transfer, including coin-to-coin swaps, not only cash-out to fiat."
      },
      {
        "q": "What is the acquisition cost of the coin I received in a swap?",
        "a": "Its market value at the time of the swap becomes your acquisition cost for later disposals."
      },
      {
        "q": "Are swaps before 2029 taxed?",
        "a": "No, the new virtual asset tax starts in 2029; pre-start holdings use deemed cost rules when sold later."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "How acquisition cost is measured on each swap disposal."
      },
      {
        "h": "/qa/crypto-tax-korea-pre-2029-holdings-valuation.html",
        "t": "Pre-2029 holdings valuation",
        "d": "Deemed cost for pre-start holdings when later swapped or sold."
      },
      {
        "h": "/qa/crypto-tax-us-crypto-to-crypto-swap.html",
        "t": "US crypto-to-crypto swap tax",
        "d": "How the United States treats coin swaps similarly as taxable dispositions."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-exchange-reporting-during-deferral",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Does Korea's exchange reporting identify my trades while tax is deferred?",
    "shortQ": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit and Bithumb to submit user transaction records to the National Tax Service on an annual basis. The data includes trades, deposits and withdrawals linked to real-name accounts. Tax authorities can therefore analyze historical trading activity when the tax starts and for other audits.",
    "title": "Korea Exchange Data Reporting During Deferral | AutoCat",
    "desc": "Domestic Korean crypto exchanges submit annual transaction data to the NTS even while crypto tax is deferred, linked to real-name accounts. Deferral is not invisibility.",
    "keywords": "Korea exchange transaction reporting NTS, 가상자산 사업자 거래내역 제출, Upbit Bithumb tax reporting, Korea crypto data submission, virtual asset deferral reporting",
    "lede": "Deferring the tax does not mean the activity is invisible. Amendments to the Income Tax Act require domestic virtual asset business operators to report users' transaction details to the tax authority. Combined with real-name verified bank accounts and anti-money-laundering reporting, this gives the National Tax Service a detailed picture of domestic trading even before the 2029 start date.",
    "short": [
      {
        "b": "Annual reporting to NTS.",
        "t": "Domestic exchanges submit user trade and transfer records each year."
      },
      {
        "b": "Real-name accounts link identity.",
        "t": "Korean exchange accounts are tied to verified bank accounts and resident identity."
      },
      {
        "b": "Deferral is not invisibility.",
        "t": "Historical data can be used for audits and future assessments."
      }
    ],
    "blocks": [
      {
        "h": "What gets reported",
        "p": [
          "Exchange reports cover transaction details such as trade dates, asset pairs, quantities and prices, along with deposit and withdrawal records for fiat and crypto. Real-name account rules require matching bank accounts for won deposits and withdrawals, linking exchange activity to a specific person. Reporting obligations apply to registered domestic operators, not foreign exchanges, though international information exchange expands the picture."
        ],
        "table": {
          "head": [
            "Data area",
            "Likely details"
          ],
          "rows": [
            [
              "Trade history",
              "Date, pair, side, quantity, price, fees"
            ],
            [
              "Fiat deposits and withdrawals",
              "Amount, date, linked real-name bank account"
            ],
            [
              "Crypto deposits and withdrawals",
              "Asset, amount, addresses where recorded"
            ],
            [
              "User identity",
              "Name, resident number or foreign identifier, account IDs"
            ],
            [
              "Purpose",
              "Tax administration, verification of compliance"
            ]
          ]
        }
      },
      {
        "h": "Why it matters before 2029",
        "p": [
          "Pre-2029 data helps establish holding periods, acquisition records and potentially other tax issues such as gift tax or business income if trading is substantial. Although the virtual asset tax itself is deferred, existing rules on income from business or gifts can still apply to crypto in certain cases. Discrepancies between reported exchange data and taxpayer filings can trigger questions."
        ]
      },
      {
        "h": "Records and reconciliation",
        "p": [
          "Download your Upbit or Bithumb statements each year and reconcile them with your own tracker while the data is fresh. Check that your exchange account is under the correct legal name and that transfers to foreign exchanges are documented. If you trade on overseas exchanges, keep those records too because reporting and CARF information exchange will grow."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do Korean exchanges report my trades to the tax office?",
        "a": "Yes. Domestic virtual asset business operators are required to submit user transaction records to the National Tax Service on an annual basis."
      },
      {
        "q": "If crypto tax is deferred to 2029, is my trading data ignored?",
        "a": "No. Data is collected during the deferral period and can be used for audits, future assessments or other tax rules."
      },
      {
        "q": "Do overseas exchanges report to Korea?",
        "a": "Foreign exchanges generally do not directly report to Korea, but international information exchange including CARF increases visibility from 2027."
      },
      {
        "q": "What records should I keep from domestic exchanges?",
        "a": "Annual trade and deposit withdrawal statements, fee records and tax statements downloadable from the exchange."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "Downloading Upbit statements",
        "d": "Getting your own trade data from Upbit."
      },
      {
        "h": "/qa/crypto-tax-korea-bithumb-statement-download.html",
        "t": "Downloading Bithumb statements",
        "d": "Getting your trade data from Bithumb."
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Overseas exchange reporting",
        "d": "Reporting foreign crypto accounts and CARF."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-upbit-statement-download",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How do I download my Upbit tax statement and transaction file?",
    "shortQ": "Log in to Upbit on the PC web, open the menu for transaction history or customer service and use the trade history download or inquiry feature to export your trades for a chosen period, usually as an Excel or CSV file. Download both trade history and deposit/withdrawal history, check the period covers the full tax year and reconcile the data with your tracker. Mobile app options may be more limited, so use the web.",
    "title": "Upbit Statement and CSV for Korean Tax Records | AutoCat",
    "desc": "Download Upbit trade and deposit/withdrawal history from the PC web transaction history menu as Excel or CSV for tax records, covering the full year and reconciling with your tracker.",
    "keywords": "Upbit statement download, Upbit transaction history Excel, Upbit 거래내역 다운로드, Upbit CSV tax, 업비트 거래내역 엑셀",
    "lede": "Upbit is Korea's largest virtual asset exchange, and its transaction history is the main source of cost basis and proceeds records for Korean taxpayers. Upbit lets users query and download trade and deposit withdrawal history for a selected period. Because tax rules will use total average cost and a deemed cost at end-2028, downloading complete annual files starting now saves enormous work later.",
    "short": [
      {
        "b": "Use the PC web history menu.",
        "t": "Download trade history and deposit withdrawal history for the period you need."
      },
      {
        "b": "Save Excel or CSV files.",
        "t": "Keep one file per year and back them up outside the exchange."
      },
      {
        "b": "Verify period and format.",
        "t": "Check dates, fees and pairs, and convert timestamps consistently."
      }
    ],
    "blocks": [
      {
        "h": "Downloading from Upbit",
        "p": [
          "Sign in at upbit.com on a desktop browser, go to the My Page or customer service menu and select transaction history inquiry or download. Choose trade history and the date range, then export to Excel or view and copy. Also download deposit and withdrawal history to document transfers between exchanges and wallets. Availability of menu names and export formats can change, so check the Upbit help center."
        ],
        "code": {
          "lines": [
            "// if you need programmatic records, Upbit API closed orders for a period",
            "// GET /v1/orders/closed?state=done&limit=...",
            "// paginate using uuid or from/to parameters, store raw responses securely"
          ]
        }
      },
      {
        "h": "What the columns contain",
        "p": [
          "Trade history typically includes date and time, market code such as KRW-BTC, side, price, volume, executed volume and fee. Deposit and withdrawal history includes dates, asset, amounts and status. For tax records you need the timezone and timestamp consistency, because a 9 a.m. KST trade belongs to the Korean tax year. Match trades with your own tracker for cost basis calculation."
        ],
        "table": {
          "head": [
            "Record",
            "Tax use"
          ],
          "rows": [
            [
              "Trade history",
              "Proceeds, acquisition cost, fees, disposal dates"
            ],
            [
              "Deposit history",
              "Proof of cost basis and funding source"
            ],
            [
              "Withdrawal history",
              "Transfers to other exchanges or wallets, not disposals"
            ],
            [
              "Annual tax statement",
              "Exchange-provided summary where available"
            ],
            [
              "Fee records",
              "Deductible expenses and cost adjustments"
            ]
          ]
        }
      },
      {
        "h": "Record retention and reconciliation",
        "p": [
          "Keep downloaded files backed up in cloud storage and offline for at least the statutory tax record retention period. Reconcile totals with your tax tool and note missing days. If you used Upbit's API or Korean won deposits, include bank transfer records to prove fiat funding. For pre-2029 assets, save the year-end 2028 holdings and price snapshot for the deemed cost rule."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I download trade history from Upbit for tax?",
        "a": "On the Upbit PC website, use the transaction history inquiry or download menu to export trades for the chosen date range as Excel or CSV."
      },
      {
        "q": "Can I get Upbit history through the API?",
        "a": "Yes. Upbit's API offers closed order history and deposit withdrawal endpoints; paginate for the full period and store the raw data."
      },
      {
        "q": "Should I download deposit and withdrawal history too?",
        "a": "Yes. It proves funding, documents transfers between exchanges and supports acquisition cost evidence."
      },
      {
        "q": "What date range should I download?",
        "a": "At least the full tax year, and from your earliest holdings if you need pre-2029 cost records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-bithumb-statement-download.html",
        "t": "Bithumb statement download",
        "d": "Getting trade records from Bithumb."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "Why full acquisition history from exchange files matters."
      },
      {
        "h": "/qa/crypto-exchops-upbit-jwt-hs256-authorization.html",
        "t": "Upbit JWT authorization",
        "d": "Using the Upbit API to pull order history programmatically."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-bithumb-statement-download",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How do I download a Bithumb transaction statement?",
    "shortQ": "Log in to Bithumb on the PC web, go to My Page or the transaction history section and choose trade history or deposit/withdrawal history for a date range, then download the Excel or CSV file. Download each year separately, check that the records include fees, markets and timestamps, and store them with your other exchange statements. Menu paths and export options can change, so check Bithumb's help center.",
    "title": "Bithumb Statement and Transaction CSV Download | AutoCat",
    "desc": "Download Bithumb trade and deposit/withdrawal history from the PC website as Excel or CSV for tax records, full-year periods with fees and timestamps, and keep backups.",
    "keywords": "Bithumb statement download, Bithumb transaction history Excel, 빗썸 거래내역 다운로드, Bithumb CSV tax records, 빗썸 입출금내역 엑셀",
    "lede": "Bithumb is one of Korea's major won-market exchanges. For Korean crypto tax planning, taxpayers need complete Bithumb trade records to calculate total average cost and gains, and deposit withdrawal records to prove funding and transfers. Bithumb provides transaction history lookup and export on its website, though mobile app features can be more limited than the desktop site.",
    "short": [
      {
        "b": "Export from the Bithumb website.",
        "t": "Use the trade history and deposit/withdrawal history menus on PC web."
      },
      {
        "b": "Download yearly files.",
        "t": "Set the date range to cover a full tax year and export Excel or CSV."
      },
      {
        "b": "Keep fees and timestamps.",
        "t": "Check market codes, fees and KST timestamps before storing backups."
      }
    ],
    "blocks": [
      {
        "h": "Where to find transaction history",
        "p": [
          "On the Bithumb desktop website, sign in and open My Page or the transaction history menu. Select trade history to query buys and sells with market, price, quantity and fee, and select deposit/withdrawal history for transfers. Choose the period and export the table if the export button is offered. Record the date and time in Korea Standard Time so tax-year boundaries are clear."
        ],
        "table": {
          "head": [
            "Item",
            "What to check"
          ],
          "rows": [
            [
              "Trade history",
              "Date, market code, side, price, volume, fee"
            ],
            [
              "Deposit/withdrawal history",
              "Asset, amount, date, status, address where shown"
            ],
            [
              "Period selection",
              "Full tax year or since first acquisition"
            ],
            [
              "File format",
              "Excel, CSV or screenshot plus structured file"
            ],
            [
              "Backup",
              "Keep copies outside the exchange account"
            ]
          ]
        }
      },
      {
        "h": "Reconstructing older records",
        "p": [
          "Web export periods may be limited. If you cannot download older than a certain date, contact Bithumb customer support for historical transaction records or check email notices and bank statements to fill gaps. For pre-2029 holdings, the year-end 2028 valuation matters, so save a snapshot of Bithumb year-end balances and prices when the time comes."
        ]
      },
      {
        "h": "Reconciling Bithumb with other exchanges",
        "p": [
          "If you moved coins between Bithumb and other exchanges or wallets, match withdrawals and deposits by amount and time, and do not count transfers between your own accounts as disposals. For tax calculation, merge Bithumb trades with other exchange files using a consistent asset identifier and timestamp conversion, then compute gains with the total average cost method."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I download my Bithumb trade history?",
        "a": "Use the Bithumb PC website's transaction history menu to query the period and export the trade history as Excel or CSV if available."
      },
      {
        "q": "Does Bithumb provide a tax statement?",
        "a": "Bithumb provides transaction history data; Korean tax filing uses this data to compute gains, and exchange-provided summaries may exist depending on current services."
      },
      {
        "q": "Can I get older Bithumb history?",
        "a": "If the website limits the period, request historical records from Bithumb support and supplement with bank and email records."
      },
      {
        "q": "Are transfers from Bithumb to my own wallet taxable?",
        "a": "No. Transfers between wallets you own are not disposals, but keep records and include fees where relevant."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "Upbit statement download",
        "d": "Getting Upbit trade and transfer records."
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Exchange reporting to NTS",
        "d": "How domestic exchanges report user trading data."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "Combining exchange records into average cost."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-staking-reward-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How are staking rewards treated under Korea's crypto tax plan?",
    "shortQ": "Korea's detailed rules for staking rewards are still being finalized as part of the virtual asset tax enforcement decree. Likely treatment is that staking rewards, whether coins or exchanged value, are recognized as income at receipt at market value, and that value becomes the acquisition cost for later disposal. Whether the receipt is other income, business income or something else, and the exact timing, depends on the final rules. Record reward dates and values.",
    "title": "Korea Staking Reward Tax: Rules Still Being Set | AutoCat",
    "desc": "How staking rewards will be taxed in Korea is still being detailed in enforcement rules. Likely income at receipt value plus cost basis, with record of dates, amounts and prices essential.",
    "keywords": "Korea staking reward tax, staking income Korea crypto tax, 가상자산 스테이킹 과세, virtual asset staking tax Korea, staking rewards cost basis Korea",
    "lede": "Staking and similar reward mechanisms add new questions to the virtual asset tax law: when is income recognized, at what value, and under which income category? The statute covers virtual asset income broadly, and the enforcement decree is expected to clarify staking, airdrops, mining and DeFi. Until rules are final, the practical approach is to record every reward with date, quantity and market value so you can report under whatever rule applies.",
    "short": [
      {
        "b": "Rules still being finalized.",
        "t": "Enforcement decree details for staking, airdrops and DeFi are pending."
      },
      {
        "b": "Likely income at receipt.",
        "t": "Rewards recognized at market value when received, becoming acquisition cost."
      },
      {
        "b": "Keep reward records.",
        "t": "Log dates, quantities and prices, because later disposal depends on them."
      }
    ],
    "blocks": [
      {
        "h": "Why staking rewards are tricky",
        "p": [
          "Some rewards arrive automatically as protocol issuance, some as exchange products, and some are compounded or converted. Unlike a trade, there may be no purchase price. Tax systems often treat new coins as income equal to market value at receipt and assign that value as acquisition cost for future sales. If rewards are received on an exchange or through a validator, the exchange's records will show them."
        ],
        "table": {
          "head": [
            "Event",
            "Possible treatment"
          ],
          "rows": [
            [
              "Coins received as staking reward",
              "Income at market value on receipt; cost basis at that value"
            ],
            [
              "Rewards auto-compounded into principal",
              "Record each reward event with value"
            ],
            [
              "Exchange staking product",
              "Exchange may report reward income and issue records"
            ],
            [
              "Validator rewards",
              "Document date, quantity and price at receipt"
            ],
            [
              "Later sale of reward coins",
              "Tax on proceeds minus the recorded receipt value"
            ]
          ]
        }
      },
      {
        "h": "What to track now",
        "p": [
          "Maintain a staking log with the asset, date and time, amount received, market price on that date, exchange or validator source and transaction reference. Screenshots or API exports of reward histories are useful. If you stake through a liquid staking token, the token's accrual and redemption mechanics may affect when and how income is counted, so separate records per product help."
        ]
      },
      {
        "h": "Watch the enforcement decree",
        "p": [
          "The Korean government issues an enforcement decree that gives detailed rules for the Income Tax Act, and the National Tax Service may publish interpretations or examples. Before 2029, review the final decree and NTS guidance with a Korean tax professional. If you have large staking positions, model the tax impact under plausible treatments and keep your records organized."
        ]
      }
    ],
    "faq": [
      {
        "q": "How will Korea tax staking rewards?",
        "a": "Final rules are still in the enforcement decree; likely treatment is income at receipt valued at market price, with that value as acquisition cost."
      },
      {
        "q": "Are staking rewards taxed when received even if not sold?",
        "a": "Under many approaches, yes, rewards can be income upon receipt; whether the Korean rules treat them this way and at what point depends on final guidance."
      },
      {
        "q": "What records do I need for staking rewards?",
        "a": "Date, quantity, market price at receipt, source and transaction reference for each reward."
      },
      {
        "q": "Does staking through an exchange change things?",
        "a": "The exchange will provide reward records and may be required to report; keep those statements and verify your own records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Korea airdrop taxation",
        "d": "Another reward-like income whose rules are still being clarified."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "How reward values feed into cost basis."
      },
      {
        "h": "/qa/crypto-portfolio-staking-reward-cost-basis.html",
        "t": "Staking reward cost basis in trackers",
        "d": "Recording staking rewards in portfolio software."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-airdrop-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Is an airdrop taxable in Korea?",
    "shortQ": "It depends on the facts and on final rules that are still being clarified. Free distributions without consideration can raise gift tax questions in Korea, while airdrops received as compensation for activities or part of business may be income. When the coins are later sold, gain is generally measured against the value recognized when received. Keep the airdrop announcement, date, quantity, market value and claiming records.",
    "title": "Korea Airdrop Tax: Gift Tax vs Other Income | AutoCat",
    "desc": "Korean airdrop tax depends on facts: free airdrops may raise gift tax issues, reward or activity airdrops may be income, and later sales face virtual asset tax. Record values.",
    "keywords": "Korea airdrop tax, gift tax crypto airdrop Korea, 가상자산 에어드랍 과세, airdrop taxable Korea, airdrop cost basis Korea",
    "lede": "Airdrops are free or reward distributions of tokens to users, ranging from random giveaways to rewards for holding, testing, staking or using a protocol. Korea's tax treatment has been debated: the gift tax law can apply to free property transfers from a third party, while the virtual asset tax covers income from transfers. The enforcement decree and National Tax Service guidance are expected to clarify how airdrops are treated, so documenting facts is essential.",
    "short": [
      {
        "b": "Treatment depends on facts.",
        "t": "Free airdrops raise gift tax questions; activity or business rewards may be income."
      },
      {
        "b": "Later sale is a disposal.",
        "t": "When you sell, the value recognized at receipt typically becomes your cost basis."
      },
      {
        "b": "Document the airdrop.",
        "t": "Keep announcement, date, quantity, value and wallet records."
      }
    ],
    "blocks": [
      {
        "h": "Gift tax versus income tax",
        "p": [
          "If a project gives tokens without requiring anything, tax authorities may view it as a gift from the provider, potentially subject to gift tax with gift deductions and applies if the donor and recipient rules fit. If the airdrop rewards a service, promotion or activity, it more closely resembles other or business income. Classification affects rates, reporting forms and who bears tax, so keep evidence of why you received it."
        ],
        "table": {
          "head": [
            "Airdrop type",
            "Possible treatment"
          ],
          "rows": [
            [
              "Random free giveaway",
              "Gift tax questions, depending on provider and facts"
            ],
            [
              "Reward for holding, staking or activity",
              "Income at receipt value likely"
            ],
            [
              "Protocol incentives or retroactive rewards",
              "Depends on final rules; document value and date"
            ],
            [
              "Later sale of airdropped coins",
              "Disposal under virtual asset tax with cost equal to recognized value"
            ]
          ]
        }
      },
      {
        "h": "Valuation and records",
        "p": [
          "Record the date of receipt, quantity, token contract and market price at receipt. For tokens that had no liquid market at the time, note the first available price and source. Claiming may require gas fees; keep those transaction records because fees are usually part of acquisition cost or reduce proceeds. Save the project's announcement and your wallet transaction hash."
        ]
      },
      {
        "h": "Filing cautions",
        "p": [
          "Gift tax has its own reporting deadlines and deductions and applies to gifts regardless of the virtual asset tax start date, so large airdrops may need advice before 2029. Income tax on business or other income can also apply earlier in some cases. Consult a Korean tax professional about significant airdrops and track final guidance as it is released."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are crypto airdrops taxable in Korea?",
        "a": "Possibly. Free airdrops may raise gift tax questions, while rewards for activity or business may be income; final rules are still being clarified."
      },
      {
        "q": "Is an airdrop taxed when I sell it?",
        "a": "When you sell airdropped coins after the tax begins, the disposal is subject to virtual asset tax, with cost typically the value recognized at receipt."
      },
      {
        "q": "How do I value an airdrop?",
        "a": "Use the market price on the receipt date and source; if no market existed, document the first available price and your reasoning."
      },
      {
        "q": "Do I need to report airdrops before 2029?",
        "a": "Gift tax rules can apply regardless of the virtual asset tax start, so large airdrops may need review with a tax professional."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-staking-reward-tax.html",
        "t": "Korea staking reward tax",
        "d": "Another receipt-based reward with pending rules."
      },
      {
        "h": "/qa/crypto-tax-korea-gift-to-family-tax.html",
        "t": "Gifting crypto to family in Korea",
        "d": "Gift tax rules that can also apply to airdrops."
      },
      {
        "h": "/qa/crypto-portfolio-airdrop-cost-basis.html",
        "t": "Airdrop cost basis in portfolio tools",
        "d": "Tracking airdrop value and basis."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-mining-income-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Is mining income taxable in Korea?",
    "shortQ": "Mining can be taxable even before the virtual asset tax starts, depending on your facts. Continuous or large-scale mining may be treated as business income subject to progressive tax, and possibly VAT obligations, while occasional hobby mining may be other income. Mining rewards are recognized at market value when received, and later sale can create additional virtual asset gain measured from that value. Keep mining records and get advice for large operations.",
    "title": "Korea Mining Income: Business or Other Income | AutoCat",
    "desc": "Korean crypto mining may be business income or other income depending on scale and continuity. Rewards are valued at receipt and later sales face virtual asset tax; keep full records.",
    "keywords": "Korea crypto mining tax, mining income business income Korea, 가상자산 채굴 과세, crypto mining VAT Korea, mining reward cost basis Korea",
    "lede": "Mining involves providing computational work and receiving coins as reward. Korean tax authorities look at whether it is a business: organization, continuity, scale and profit motive. If it is a business, business income rules and possible VAT obligations on services may apply; if it is occasional, it may fall under other income. When mining rewards are later sold, the virtual asset tax rules can also apply to gains above the value at receipt.",
    "short": [
      {
        "b": "Could be business income.",
        "t": "Continuous, large-scale mining may fall under business income and VAT rules."
      },
      {
        "b": "Value rewards at receipt.",
        "t": "Market value when received is income and becomes cost basis."
      },
      {
        "b": "Later sale may be taxed.",
        "t": "Selling mined coins can generate virtual asset gain above receipt value."
      }
    ],
    "blocks": [
      {
        "h": "Business income versus other income",
        "p": [
          "Korean business income applies to continuous and repeated economic activity conducted for profit. Running a mining farm with equipment, electricity contracts and regular sales looks like a business. Small hobby mining from one personal computer may be treated as other income or not pursued. Business income uses progressive rates and allows business expenses like electricity, hardware depreciation and rent, which can be significant for miners."
        ],
        "table": {
          "head": [
            "Factor",
            "Business-like",
            "Hobby-like"
          ],
          "rows": [
            [
              "Scale and equipment",
              "Multiple ASICs or farms",
              "Single device"
            ],
            [
              "Continuity",
              "Ongoing operations and sales",
              "Occasional"
            ],
            [
              "Records and organization",
              "Business bank accounts, invoices",
              "Personal wallet only"
            ],
            [
              "Tax treatment",
              "Business income and possible VAT",
              "Other income or minor"
            ]
          ]
        }
      },
      {
        "h": "VAT and invoice questions",
        "p": [
          "If mining is considered a business providing services, VAT obligations may arise for domestic supply of services. In practice, virtual asset mining VAT treatment in Korea has been debated and may be subject to National Tax Service rulings. Miners selling coins also should confirm whether exchange transactions have VAT implications. Large miners should seek a Korean tax advisor for VAT registration and invoicing."
        ]
      },
      {
        "h": "Records for miners",
        "p": [
          "Log each reward with date, block, amount and market value, plus electricity bills, hardware purchase invoices and pool statements. Allocate rewards to coin inventory at receipt value and track sales separately. If you sell mined coins after 2029, calculate virtual asset gain using the recorded receipt value as cost basis, subject to the total average cost method rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Bitcoin mining taxable in Korea?",
        "a": "Mining income can be taxable as business income or other income depending on scale and continuity, even before the virtual asset tax begins in 2029."
      },
      {
        "q": "How is mining income valued?",
        "a": "At the market value of the coins when received; that value becomes the acquisition cost for later disposals."
      },
      {
        "q": "Can miners deduct electricity and hardware?",
        "a": "If mining is treated as business income, business expenses such as electricity, depreciation and rent may be deductible; rules depend on the business classification."
      },
      {
        "q": "Is VAT due on mining?",
        "a": "If mining is viewed as a business service, VAT questions may arise; Korean rulings have been evolving, so large miners should consult a tax professional."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-staking-reward-tax.html",
        "t": "Korea staking reward tax",
        "d": "Another reward income with pending rules."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "How reward values feed into later disposal calculations."
      },
      {
        "h": "/qa/crypto-tax-us-mining-income-self-employment.html",
        "t": "US mining income and self-employment tax",
        "d": "How the United States treats mining income."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-defi-lending-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How would DeFi lending and LP income be taxed in Korea?",
    "shortQ": "Korea's rules for DeFi are still being developed in the enforcement decree. Likely, lending interest and liquidity pool rewards are treated as income when received or accrued, valued at market price, and swaps or liquidity transactions can count as virtual asset transfers when you exchange or dispose. Impermanent loss is generally not deductible until a disposal realizes it. Keep detailed on-chain records of every deposit, reward, swap, withdrawal and fee.",
    "title": "Korea DeFi Lending and LP Tax Outlook | AutoCat",
    "desc": "Korean DeFi tax rules are still pending. Lending interest and LP rewards likely count as income, swaps as taxable transfers, and impermanent loss only realized on disposal. Track on-chain data.",
    "keywords": "Korea DeFi tax, virtual asset lending tax Korea, 디파이 과세, liquidity pool tax Korea, DeFi interest income Korea, Korea DeFi tax rules 2029",
    "lede": "DeFi protocols let users lend, borrow, provide liquidity and earn rewards without a centralized exchange. Korea's virtual asset tax law covers transfers of virtual assets, but DeFi-specific questions such as receipt timing for interest, treatment of LP tokens and impermanent loss are left to detailed rules and interpretations. The government's enforcement decree and National Tax Service guidance will shape how these are reported after 2029.",
    "short": [
      {
        "b": "DeFi rules still pending.",
        "t": "Enforcement decree details for lending and LP rewards are not fully settled."
      },
      {
        "b": "Rewards likely income at receipt.",
        "t": "Interest and LP rewards valued when received or accrued, becoming cost basis."
      },
      {
        "b": "Track every transaction.",
        "t": "On-chain deposits, rewards, swaps, withdrawals and gas fees form the tax record."
      }
    ],
    "blocks": [
      {
        "h": "Likely treatment of common DeFi actions",
        "p": [
          "Lending crypto for interest may create interest income when received or accrued, and withdrawing may not itself be a disposal of the principal. Providing liquidity often involves depositing tokens and receiving LP tokens; if the deposit is treated as a transfer to the pool, it can be a taxable disposal, while earning trading fees may be income as fees accrue. Borrowing and collateral movements may not be disposals until liquidation occurs."
        ],
        "table": {
          "head": [
            "Action",
            "Possible tax event"
          ],
          "rows": [
            [
              "Lend stablecoins and receive interest",
              "Interest income when received or accrued"
            ],
            [
              "Provide liquidity to a pool",
              "Deposit may be a disposal; LP fees may be income"
            ],
            [
              "Swap tokens in DeFi",
              "Taxable transfer at exchange time"
            ],
            [
              "Withdraw liquidity",
              "Disposal of LP position, acquire underlying tokens"
            ],
            [
              "Borrow with collateral",
              "Generally no disposal until collateral is liquidated"
            ]
          ]
        }
      },
      {
        "h": "Impermanent loss and expenses",
        "p": [
          "Impermanent loss is an economic loss from price divergence between pooled assets. Tax systems generally do not allow subtracting it as an expense while the position is open; the loss shows up when you withdraw and calculate the disposal gain or loss. Gas fees paid on transactions may be treated as transaction costs, possibly reducing proceeds or adding to cost basis, subject to rules."
        ]
      },
      {
        "h": "Building a DeFi record",
        "p": [
          "Because Korean exchanges do not report DeFi activity, you must collect on-chain histories from wallets and block explorers or use a portfolio tracker that supports the chains and protocols you use. Record wallet addresses, transaction hashes, dates, token amounts, prices and gas. Label internal transfers and contract interactions so a tax tool or accountant can classify them correctly."
        ]
      }
    ],
    "faq": [
      {
        "q": "How will Korea tax DeFi income?",
        "a": "Final rules are pending in the enforcement decree; likely interest and LP rewards are income at receipt or accrual, and swaps or withdrawals may be taxable transfers."
      },
      {
        "q": "Is impermanent loss deductible in Korea?",
        "a": "Generally not while the position is open; the loss is realized and reflected when you withdraw or dispose of the LP position."
      },
      {
        "q": "Are DeFi gas fees deductible?",
        "a": "Gas fees may be treated as transaction costs affecting proceeds or basis, depending on the detailed rules."
      },
      {
        "q": "Who reports DeFi transactions to Korean tax authorities?",
        "a": "DeFi activity is not reported by domestic exchanges the same way, so the taxpayer must reconstruct records from wallet and on-chain data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lp-deposit-not-sale.html",
        "t": "LP deposit not a sale in portfolio tools",
        "d": "Tracking liquidity deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-tax-korea-staking-reward-tax.html",
        "t": "Korea staking reward tax",
        "d": "Reward income rules still being finalized."
      },
      {
        "h": "/qa/crypto-portfolio-lp-rewards-tax.html",
        "t": "LP rewards tax handling",
        "d": "Recording liquidity pool fee rewards."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-futures-derivatives-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How are crypto futures gains taxed in Korea?",
    "shortQ": "It depends on the product and platform. Korean tax law already has separate rules for derivatives gains in some markets, while crypto perpetual and futures contracts on virtual asset exchanges may be treated under virtual asset income rules after 2029 or under derivative income rules depending on how they are classified. The treatment and reporting method for offshore exchanges are not fully settled, so keep detailed records and consult a Korean tax professional.",
    "title": "Korea Crypto Futures Tax Treatment | AutoCat",
    "desc": "Korean crypto futures and perpetual gains may fall under derivatives rules or virtual asset income after 2029 depending on classification and platform. Treatment is unsettled; keep records.",
    "keywords": "Korea crypto futures tax, virtual asset derivatives tax Korea, 코인 선물 세금, crypto perpetual tax Korea, Korean derivatives income tax crypto",
    "lede": "Crypto derivatives include futures, perpetual swaps, options and leveraged tokens, traded on both domestic and offshore platforms. Korea taxes certain derivative gains under existing other income rules, while virtual assets have their own regime starting in 2029. How crypto perpetuals and offshore exchange contracts fit is not fully settled, and the answer may differ between a regulated derivatives account and an offshore crypto exchange.",
    "short": [
      {
        "b": "Product and platform matter.",
        "t": "Existing derivatives rules or virtual asset income rules may apply depending on classification."
      },
      {
        "b": "Offshore exchange treatment unsettled.",
        "t": "Crypto perpetuals on foreign platforms are a key uncertain area."
      },
      {
        "b": "Keep complete trade logs.",
        "t": "Record every funding fee, trade and settlement to support either treatment."
      }
    ],
    "blocks": [
      {
        "h": "Two possible legal paths",
        "p": [
          "Korean tax law has an existing category for derivatives income with its own rates and filing rules for qualified derivatives accounts. Virtual assets also have a separate other-income regime from 2029. A crypto futures contract might be classified as a virtual asset transfer or as derivative income depending on whether it is settled in crypto, cash-settled against a virtual asset index, traded on a regulated market or an offshore platform. Watch the final enforcement decree and NTS interpretations."
        ],
        "table": {
          "head": [
            "Contract type",
            "Likely tax questions"
          ],
          "rows": [
            [
              "Crypto perpetual on offshore exchange",
              "Virtual asset income or derivatives income; offshore reporting issues"
            ],
            [
              "Dated futures settled in crypto",
              "Could be virtual asset transfer at settlement"
            ],
            [
              "Cash-settled contract on regulated venue",
              "Possibly existing derivatives rules"
            ],
            [
              "Leveraged tokens",
              "Treated as virtual asset holdings in many cases"
            ]
          ]
        }
      },
      {
        "h": "Funding fees and liquidation",
        "p": [
          "Perpetual contracts involve periodic funding payments between longs and shorts. Tax treatment of funding fees, trading fees and liquidation losses may follow the classification of the derivative. Liquidations may be treated as a disposal at the liquidation price, generating gain or loss. Detailed records of funding, fees and mark prices are needed to calculate results."
        ]
      },
      {
        "h": "Practical preparation",
        "p": [
          "Download futures account statements from each platform, including realized profit and loss and fees. Offshore exchange activity also intersects with foreign account reporting. If you trade crypto derivatives at scale, consult a Korean tax adviser before 2029 to model both possible treatments and ensure filing under the right category."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are crypto futures gains taxable in Korea?",
        "a": "Likely yes, but the classification between derivatives income rules and virtual asset income after 2029 depends on the product and platform and is not fully settled."
      },
      {
        "q": "How are crypto perpetuals on offshore exchanges taxed?",
        "a": "Treatment is uncertain; they could be treated as virtual asset income or derivatives income, and offshore activity raises reporting questions."
      },
      {
        "q": "Are funding fees deductible?",
        "a": "Funding fees may affect gain calculation depending on classification; keep records so the correct treatment can be applied."
      },
      {
        "q": "Do I report crypto futures separately from spot trades?",
        "a": "It depends on final classification; both may be reported on the comprehensive income return, but in different income categories or schedules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-separate-other-income.html",
        "t": "Other income and separate taxation",
        "d": "The virtual asset income category that may apply."
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Overseas exchange reporting",
        "d": "Foreign account reporting obligations for offshore derivative platforms."
      },
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "US Section 1256 futures tax",
        "d": "How the United States treats futures contracts with mark-to-market rules."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-overseas-exchange-reporting",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Must I report overseas crypto exchange accounts to Korea?",
    "shortQ": "Korean residents with overseas financial accounts, including accounts at foreign virtual asset business operators, generally must report them if the aggregate year-end balance exceeds 500 million won. Reporting is due by June 30 of the following year through the National Tax Service or customs depending on the account type. From 2027, the OECD Crypto-Asset Reporting Framework (CARF) will also increase automatic exchange of crypto account information between countries.",
    "title": "Korea Overseas Exchange Reporting and CARF | AutoCat",
    "desc": "Korean residents must report overseas financial accounts including foreign crypto exchange accounts above the 500 million won threshold by June 30 next year. CARF starts in 2027.",
    "keywords": "Korea overseas crypto exchange reporting, 해외금융계좌 신고 가상자산, 500 million won overseas account Korea, CARF Korea 2027, foreign crypto account report Korea",
    "lede": "Korea requires residents to report foreign financial accounts with year-end balances above a threshold so tax authorities can check income and assets abroad. The rules were expanded to cover accounts with overseas virtual asset business operators, making this relevant for Koreans trading on Binance, OKX, Bybit or other foreign exchanges. Separately, the OECD's Crypto-Asset Reporting Framework will bring automatic country-to-country exchange of crypto account data.",
    "short": [
      {
        "b": "Report overseas accounts over threshold.",
        "t": "Aggregate year-end balance above 500 million won triggers reporting."
      },
      {
        "b": "Due by June 30 next year.",
        "t": "Report through NTS or customs depending on account category."
      },
      {
        "b": "CARF expands data exchange.",
        "t": "From 2027, countries including Korea will automatically exchange crypto account data."
      }
    ],
    "blocks": [
      {
        "h": "Overseas financial account reporting",
        "p": [
          "Residents must report foreign financial accounts whose aggregate balance at the end of each year exceeds 500 million won, including accounts at overseas virtual asset exchanges as covered by the rules. The report is filed by June 30 of the following year with the National Tax Service or Korea Customs Service depending on who collects the relevant tax. Failure to report can result in penalties based on the unreported balance."
        ],
        "table": {
          "head": [
            "Item",
            "Rule"
          ],
          "rows": [
            [
              "Who",
              "Korean residents and certain domestic corporations"
            ],
            [
              "Threshold",
              "Aggregate year-end balance over 500 million won"
            ],
            [
              "What",
              "Foreign accounts including overseas virtual asset business accounts"
            ],
            [
              "Deadline",
              "June 30 of the following year"
            ],
            [
              "Agency",
              "NTS or Korea Customs Service depending on tax type"
            ],
            [
              "Penalty",
              "Penalty proportional to unreported balance may apply"
            ]
          ]
        }
      },
      {
        "h": "CARF and automatic exchange",
        "p": [
          "The OECD Crypto-Asset Reporting Framework requires crypto service providers to collect taxpayer information and report crypto transactions and balances to their local tax authority, which exchanges data with partner jurisdictions. Korea has committed to start CARF exchanges around 2027, meaning foreign exchanges in participating countries will report Korean users' data to Korean authorities. This reduces the practical gap for offshore trading."
        ]
      },
      {
        "h": "What residents should do",
        "p": [
          "Keep records of foreign exchange accounts, year-end balances and trade histories. If your aggregate balance crosses the threshold, file the overseas account report by the deadline even if no tax is due yet. Verify whether the account qualifies under current rules and whether Safe Deposit Box or other foreign asset reporting overlaps. Consult a tax professional for thresholds and filing mechanics."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to report my Binance account to Korea?",
        "a": "If you are a Korean resident and your overseas accounts including virtual asset accounts exceed the aggregate threshold at year-end, reporting is required."
      },
      {
        "q": "What is the threshold for reporting overseas accounts in Korea?",
        "a": "The threshold is an aggregate balance exceeding 500 million won at the end of the calendar year across your reportable overseas accounts, including foreign virtual asset accounts."
      },
      {
        "q": "When is the overseas account report due?",
        "a": "The overseas account report is due by June 30 of the following year to the National Tax Service or Korea Customs Service depending on the tax type."
      },
      {
        "q": "What is CARF and when does it start?",
        "a": "The OECD Crypto-Asset Reporting Framework enables automatic exchange of crypto account data between countries, with Korea participating from around 2027."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Domestic exchange reporting",
        "d": "Data Korean exchanges submit to the NTS."
      },
      {
        "h": "/qa/crypto-tax-oecd-carf-korea-us-2027.html",
        "t": "OECD CARF Korea and US 2027",
        "d": "How CARF data exchange will work in practice."
      },
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "US FBAR for overseas exchanges",
        "d": "Foreign account reporting requirements in the United States."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-hard-fork-coin-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Are hard fork coins taxed in Korea when received?",
    "shortQ": "Korea has not clearly settled the tax treatment of coins received from a hard fork. Merely receiving forked coins without selling may not be an immediate taxable event under current rules, but some views treat free receipt as gift or income. When you later sell forked coins, the gain is subject to virtual asset tax from 2029 if the rules apply, and the key issue is cost basis: if no acquisition cost can be established, the 50 percent deemed cost rule may apply, so record the fork date, amount and value.",
    "title": "Korea Hard Fork Coin Tax Treatment | AutoCat",
    "desc": "Korean tax treatment of hard fork coins at receipt is unsettled. Later sales may be taxable virtual asset transfers with cost basis questions; record fork date, quantity and value.",
    "keywords": "Korea hard fork coin tax, 가상자산 하드포크 과세, forked coin tax Korea, airdrop hard fork tax treatment, hard fork cost basis Korea",
    "lede": "A hard fork can give holders of an original virtual asset a new coin, such as Bitcoin forks distributing new tokens to BTC holders. Tax systems debate whether the new coins are income or a gift at receipt or whether tax only applies when the coins are sold. Korea's virtual asset tax law and enforcement decree are still developing their approach to forked coins, and the absence of a purchase price makes cost basis a key problem for later sales.",
    "short": [
      {
        "b": "Receipt treatment unsettled.",
        "t": "It is unclear whether receiving forked coins is a taxable event in Korea."
      },
      {
        "b": "Sale is likely a transfer.",
        "t": "Selling forked coins after 2029 may be taxed under virtual asset rules."
      },
      {
        "b": "Cost basis is the issue.",
        "t": "Without a documented value, the 50 percent deemed cost rule could apply."
      }
    ],
    "blocks": [
      {
        "h": "Possible treatments",
        "p": [
          "One view is that forked coins are not received as consideration for anything, so no income arises at the moment of receipt and tax applies only when the coin is sold. Another is that free receipt resembles a gift or an airdrop, which could raise gift tax or other income questions. Korea's National Tax Service and enforcement decree are expected to provide guidance. Because holding original coins now can later lead to forked assets, document your holdings and fork events."
        ],
        "table": {
          "head": [
            "Event",
            "Possible Korean treatment"
          ],
          "rows": [
            [
              "Fork creates new coins for holders",
              "Not clearly taxable at receipt; possible gift or income views"
            ],
            [
              "Selling forked coins after 2029",
              "Likely virtual asset transfer taxed on gain"
            ],
            [
              "Cost basis of forked coins",
              "Unclear; allocation from original coin or value at receipt"
            ],
            [
              "No cost evidence",
              "Risk of 50 percent deemed acquisition cost rule"
            ]
          ]
        }
      },
      {
        "h": "Cost basis approaches",
        "p": [
          "Some jurisdictions allocate the original cost between the old and new coin based on relative fair market values at the fork date, while others treat the new coins as zero basis or value at receipt. Korean law's total average cost method and 50 percent rule for unverifiable cost create practical risk if no cost is recorded. Assign a documented value at receipt, even if only informational, and consult a tax professional on which approach is defensible."
        ]
      },
      {
        "h": "Records to keep",
        "p": [
          "Save fork announcements, snapshot dates, wallet transactions showing receipt, quantity of new coins and market price on the receipt date or first trading day. Keep original acquisition records for the old coin because cost allocation depends on them. If the fork coins arrive at an exchange, download the exchange's allocation records and statements."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are hard fork coins taxable in Korea when received?",
        "a": "The treatment is not clearly settled; some views treat free receipt as non-taxable until sale, while others consider gift or income tax questions."
      },
      {
        "q": "How will forked coins be taxed when sold?",
        "a": "Sales after 2029 are likely virtual asset transfers subject to the virtual asset tax, with gain measured against cost basis."
      },
      {
        "q": "What cost basis do forked coins have?",
        "a": "It is unclear whether to allocate original cost or use value at receipt; document the fork value and consult a tax adviser."
      },
      {
        "q": "What if I cannot prove a cost for forked coins?",
        "a": "The 50 percent deemed acquisition cost rule could apply, treating half the sale proceeds as cost and increasing taxable gain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Korea airdrop tax",
        "d": "Similar free-receipt issues for airdropped coins."
      },
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "Unverifiable cost 50 percent rule",
        "d": "Risk when no acquisition cost can be proven."
      },
      {
        "h": "/qa/crypto-tax-us-hard-fork-coin-tax.html",
        "t": "US hard fork coin tax",
        "d": "How the United States addresses forked coins after Rev. Rul. 2019-24."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-gift-to-family-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "If I send crypto to family in Korea, is it a gift subject to gift tax?",
    "shortQ": "Yes, transferring virtual assets to family, a spouse or others without receiving equivalent value in return is generally a gift under Korea's Inheritance and Gift Tax Act and can be subject to gift tax even before the 2029 crypto tax starts. Taxable value is the market value at the gift date, and the recipient must file a gift tax return within the statutory period. Deductions apply by relationship, such as spouse, child or other relatives, with 10-year aggregation rules.",
    "title": "Korea Crypto Gifts: Gift Tax Rules | AutoCat",
    "desc": "Sending crypto to family in Korea is a taxable gift valued at market price on the gift date. File gift tax within the deadline; deductions vary by relationship and 10-year aggregation.",
    "keywords": "Korea crypto gift tax, 가상자산 증여세, send crypto to family Korea tax, Korean gift tax virtual assets, crypto gift deduction Korea",
    "lede": "Korea taxes gifts of property, and virtual assets are property for gift tax purposes. When you transfer coins to a spouse, child, parent or other person without consideration, the market value is subject to gift tax. This applies independently of the deferred virtual asset income tax, so a large crypto gift to family can create a gift tax obligation now. Exchanges also report transfers, making gifts visible to tax authorities.",
    "short": [
      {
        "b": "Crypto gifts are taxable gifts.",
        "t": "Transferring coins to family for free counts as a gift under Korean law."
      },
      {
        "b": "Value at gift date.",
        "t": "Taxable value is the market price at the time of the gift."
      },
      {
        "b": "File and claim deductions.",
        "t": "Recipient files gift tax return within the deadline and may claim relationship deductions."
      }
    ],
    "blocks": [
      {
        "h": "How gift tax applies",
        "p": [
          "Gift tax is reported by the recipient (donee) on gifts from others, including virtual assets. The taxable value is the market value at the gift date, generally based on exchange prices. Korea aggregates gifts received from the same donor within a period, typically ten years, so prior gifts count toward the deduction limit. Rates are progressive, starting at 10 percent and rising to 50 percent for very large gifts, plus a local surtax depending on the rules."
        ],
        "table": {
          "head": [
            "Recipient relationship",
            "Typical deduction (10-year aggregation)"
          ],
          "rows": [
            [
              "Spouse",
              "600 million won"
            ],
            [
              "Adult child",
              "50 million won"
            ],
            [
              "Minor child",
              "20 million won"
            ],
            [
              "Parents or other relatives",
              "Reduced or limited deduction by relationship"
            ],
            [
              "Non-relative",
              "Generally no relationship deduction"
            ]
          ]
        },
        "note": "Deduction amounts and aggregation rules can change; verify current law before making a gift."
      },
      {
        "h": "Filing deadline and valuation",
        "p": [
          "The donee must file a gift tax return within three months of the gift date in the usual case, and pay tax due. For virtual assets, market value at the gift date is based on exchange prices; if the coin is thinly traded, valuation can be disputed, so record the price source. Transferring via a Korean exchange creates an audit trail, and foreign transfers are increasingly visible through reporting."
        ]
      },
      {
        "h": "Planning points",
        "p": [
          "Use small annual gifts within the deduction and keep records of gift dates and values. If the goal is to share access but retain control, legal advice is needed because retaining control may keep it as your property. When gifting coins with low basis, the recipient takes the donor's cost basis for future capital gains, so both gift tax and future crypto tax should be considered together."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I owe gift tax if I send crypto to my spouse in Korea?",
        "a": "Yes, it can be a taxable gift, but the spouse deduction can shelter substantial value within the 10-year aggregation rules."
      },
      {
        "q": "When must the recipient file gift tax?",
        "a": "Generally within three months of the gift date for ordinary gifts, with a return and payment of tax due."
      },
      {
        "q": "How is gifted crypto valued?",
        "a": "At market value on the gift date, generally based on exchange prices, with records of the price source for defensibility."
      },
      {
        "q": "Does the 2029 crypto tax deferral delay gift tax on crypto?",
        "a": "No. Gift tax under the Inheritance and Gift Tax Act applies now, independent of the deferred virtual asset income tax."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-inheritance-crypto-procedure.html",
        "t": "Korea crypto inheritance",
        "d": "Inheritance tax and exchange procedures after death."
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Korea airdrop tax",
        "d": "Free receipts that raise gift tax questions."
      },
      {
        "h": "/qa/crypto-tax-us-gift-tax-form-709.html",
        "t": "US gift tax Form 709",
        "d": "How the United States reports crypto gifts."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-inheritance-crypto-procedure",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How is crypto inherited in Korea, and what does the family need?",
    "shortQ": "Virtual assets are included in the deceased's estate for Korean inheritance tax at market value on the valuation date, and heirs must file an inheritance tax return within the statutory deadline, generally six months from death for residents. Practically, heirs need keys or exchange account records, death and heirship documents, and must follow each exchange's deceased-account procedure. Without access or records, recovering crypto and paying tax becomes difficult.",
    "title": "Korea Crypto Inheritance: Tax and Exchange Steps | AutoCat",
    "desc": "Inherited crypto in Korea is part of the estate taxed at market value, with inheritance tax return generally due within six months. Heirs need keys, exchange procedures and records.",
    "keywords": "Korea crypto inheritance, 가상자산 상속세, Korean inheritance tax crypto, deceased crypto exchange account Korea, crypto inheritance procedure Korea",
    "lede": "When a crypto holder dies, their virtual assets become part of the inheritance and are subject to Korean inheritance tax. The estate tax combines assets at market value, applies deductions and progressive rates, and requires a return within the statutory period. On the practical side, crypto differs from bank deposits because access depends on keys or exchange accounts, so heirs often face both legal and technical hurdles.",
    "short": [
      {
        "b": "Included in estate at market value.",
        "t": "Virtual assets are valued at the date of death and reported for inheritance tax by the heirs."
      },
      {
        "b": "File within the deadline.",
        "t": "Generally six months from the date of death for resident heirs."
      },
      {
        "b": "Access and exchange paperwork.",
        "t": "Heirs need keys or exchange records and follow the exchange's deceased-account process."
      }
    ],
    "blocks": [
      {
        "h": "Tax filing for inherited crypto",
        "p": [
          "The estate includes all property of the deceased, including virtual assets on exchanges and in self-custody wallets. Valuation generally uses market price at the valuation date set by inheritance tax rules. After deductions for spouse, children, debts and funeral costs, progressive inheritance tax rates apply with a local surtax depending on the rules. The heir or estate representative files an inheritance tax return generally within six months of death for residents, and pays the tax."
        ],
        "table": {
          "head": [
            "Item",
            "Detail"
          ],
          "rows": [
            [
              "Tax base",
              "Estate property including virtual assets at market value"
            ],
            [
              "Valuation date",
              "Date set by inheritance tax rules, often date of death or filing period"
            ],
            [
              "Deductions",
              "Spouse, children, debts, funeral and other statutory deductions"
            ],
            [
              "Filing deadline",
              "Generally six months from death for residents"
            ],
            [
              "Rates",
              "Progressive inheritance tax rates plus local surtax"
            ]
          ]
        }
      },
      {
        "h": "Exchange and wallet steps",
        "p": [
          "For crypto on a Korean exchange, heirs must contact the exchange's customer center with death certificate, family relation proof, inheritance division documents and identification to follow the deceased account procedure. Exchanges may require legal heir verification and may restrict trading until ownership is settled. For self-custody wallets, access requires seed phrases or hardware wallets; without them, assets may be unrecoverable even with legal rights."
        ]
      },
      {
        "h": "Planning ahead",
        "p": [
          "Holders can prepare by keeping an encrypted inventory of wallets and accounts, telling trusted family where to find it and how to access it legally, and planning with a tax adviser. But gift and inheritance transactions can themselves be taxable, so coordinate legal and tax advice before transferring assets. Record acquisition costs for the estate to establish basis for later sales."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is crypto subject to inheritance tax in Korea?",
        "a": "Yes. Virtual assets are part of the estate and valued at market price for inheritance tax."
      },
      {
        "q": "When must heirs file inheritance tax?",
        "a": "Generally within six months of death for residents, with possible extension or different deadlines for some cases."
      },
      {
        "q": "How do heirs access a deceased family member's exchange account?",
        "a": "Contact the exchange with death, heirship and identification documents to follow its deceased-account procedure, which verifies legal heirs."
      },
      {
        "q": "What if there are no keys or records?",
        "a": "Self-custody assets without seed phrases or devices may be unrecoverable, so records and access planning are critical."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-gift-to-family-tax.html",
        "t": "Korea crypto gift tax",
        "d": "Gift tax rules when transferring crypto to family while alive."
      },
      {
        "h": "/qa/crypto-tax-korea-unverifiable-cost-50-percent.html",
        "t": "Unverifiable cost 50 percent rule",
        "d": "Why heirs should recover acquisition records."
      },
      {
        "h": "/qa/crypto-portfolio-lost-wallet-funds.html",
        "t": "Lost wallet funds and records",
        "d": "Documenting wallets for access and recovery."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-corporate-crypto-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "How are crypto holdings and gains taxed for Korean companies?",
    "shortQ": "For Korean corporations, virtual asset transactions are generally included in corporate taxable income under the Corporate Income Tax Act, with valuation and accounting rules applied to holdings and gains; rates are the corporate tax brackets plus local surtax rather than the individual 22 percent rate. Bookkeeping, inventory or financial asset classification, disclosures for listed companies and possible VAT questions on service income all matter. Individuals face the 2029 separate tax; companies should follow corporate accounting and tax guidance with professional advice.",
    "title": "Korean Corporate Crypto Tax and Bookkeeping | AutoCat",
    "desc": "Korean companies include virtual asset gains in corporate taxable income under corporate tax rules, with accounting classification, valuation, disclosures and VAT considerations.",
    "keywords": "Korea corporate crypto tax, 법인 가상자산 과세, Korean company crypto accounting, corporate virtual asset gains Korea, K-IFRS crypto accounting Korea",
    "lede": "Korean companies holding or trading virtual assets follow corporate tax and accounting rules rather than the individual virtual asset income regime. Gains and losses enter corporate taxable income, and how crypto is booked on the balance sheet affects when income is recognized. Recent Korean accounting and disclosure guidance requires companies, especially listed ones, to document holdings and valuations. Tax rates are corporate brackets, and local surtax applies.",
    "short": [
      {
        "b": "Corporate taxable income.",
        "t": "Company gains from virtual assets are included in corporate income and taxed at corporate rates."
      },
      {
        "b": "Accounting classification matters.",
        "t": "Intangible asset, inventory or financial asset treatment affects timing and measurement."
      },
      {
        "b": "Disclosure and bookkeeping.",
        "t": "Listed companies have disclosure duties; keep custody, valuation and transaction records."
      }
    ],
    "blocks": [
      {
        "h": "Corporate tax and accounting",
        "p": [
          "Corporate income tax applies progressive brackets to a company's taxable income and adds a local surtax based on the local tax law. Virtual asset gains and losses from sales or valuation are recognized according to corporate tax and accounting rules. How the company classifies virtual assets (for example as intangible assets or inventory) affects measurement and impairment. Korea's accounting standards and financial authorities have issued guidance on virtual asset accounting and disclosures, especially for listed companies."
        ],
        "table": {
          "head": [
            "Area",
            "Corporate consideration"
          ],
          "rows": [
            [
              "Tax rate",
              "Corporate income tax brackets plus local surtax"
            ],
            [
              "Gains",
              "Included in corporate taxable income"
            ],
            [
              "Accounting",
              "Classification as intangible or inventory affects valuation"
            ],
            [
              "Disclosure",
              "Listed companies may need to disclose holdings and risk"
            ],
            [
              "VAT",
              "Service fees and business income may raise VAT questions"
            ],
            [
              "Records",
              "Wallet custody, valuation and transaction evidence required"
            ]
          ]
        }
      },
      {
        "h": "Custody and internal controls",
        "p": [
          "Companies need custody policies, multisig or separated key management, and dual control over wallets. Bookkeeping should track cost by asset using the required method, record staking or airdrop income when recognized, and document exchange statements. Auditors may ask for proof of existence and valuation, so keep wallet addresses, transaction records and exchange confirmations."
        ]
      },
      {
        "h": "Getting advice",
        "p": [
          "Because corporate virtual asset tax and accounting guidance is still evolving, Korean companies should work with tax accountants and auditors experienced in digital assets. Check whether special reporting applies to your industry, such as virtual asset business operators, and how the 2029 individual tax changes might affect employees' stock or token compensation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are crypto gains taxed for a Korean company?",
        "a": "They are included in corporate taxable income and taxed at corporate income tax rates plus local surtax, following corporate tax and accounting rules."
      },
      {
        "q": "Do Korean companies pay the 22 percent individual crypto rate?",
        "a": "No, that separate rate is for individuals. Corporations use the corporate income tax system."
      },
      {
        "q": "How should a company account for crypto holdings?",
        "a": "Classification as intangible asset or inventory depends on the business model and Korean accounting guidance; consult auditors on valuation and disclosure."
      },
      {
        "q": "Does VAT apply to corporate crypto activity?",
        "a": "Sales of virtual assets themselves are generally not VAT transactions, but service fees or business income may raise VAT questions depending on the activity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-vat-on-exchange-fees.html",
        "t": "VAT on Korean exchange fees",
        "d": "VAT treatment of service fees in crypto trading."
      },
      {
        "h": "/qa/crypto-tax-korea-separate-other-income.html",
        "t": "Individual other income taxation",
        "d": "How individual taxation differs from corporate rules."
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "Record retention periods",
        "d": "How long to keep corporate crypto records."
      }
    ]
  },
  {
    "slug": "crypto-tax-korea-vat-on-exchange-fees",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Korea",
    "question": "Is VAT charged on Korean exchange trading fees?",
    "shortQ": "Trading fees paid to Korean virtual asset exchanges are fees for services and are generally subject to VAT at 10 percent, while the sale or purchase of virtual assets itself is not a VAT-taxable supply in Korea. Exchanges include VAT in or alongside the fees they charge and may show it separately on statements or tax invoices. For traders, the fee including VAT is a transaction cost that can matter in gain calculations, subject to tax rules.",
    "title": "Korea Exchange Fees and VAT on Crypto Trading | AutoCat",
    "desc": "Korean exchanges' service fees for trading generally include 10 percent VAT, while virtual asset trades themselves are not subject to VAT. How fee VAT appears on statements.",
    "keywords": "Korea crypto exchange fee VAT, 한국 거래소 수수료 부가세, virtual asset VAT Korea, Upbit fee VAT, crypto trading fee VAT Korea",
    "lede": "In Korea, the supply of virtual assets is not treated as a taxable supply for VAT, but services provided by virtual asset exchanges are. Exchanges earn commission for matching trades and related services, and those fees fall under VAT rules. Investors see this as part of the trading fee deducted by the exchange, and tax reporting may ask for fee records, so understanding the split between service fee and VAT is useful.",
    "short": [
      {
        "b": "Exchange service fees carry VAT.",
        "t": "Trading commissions charged by Korean exchanges are generally subject to 10 percent VAT."
      },
      {
        "b": "Buying and selling crypto is not VAT.",
        "t": "Virtual asset transactions themselves are outside VAT as taxable supplies."
      },
      {
        "b": "Check statements for fee details.",
        "t": "Exchanges show fees and VAT separately or include VAT in the charged amount."
      }
    ],
    "blocks": [
      {
        "h": "How VAT applies",
        "p": [
          "VAT applies to the exchange's service fee, not to the value of the coin traded. If an exchange advertises a commission rate, the amount actually deducted may include VAT, or VAT may be shown separately in the fee breakdown. Corporate and business users may receive tax invoices for fees, while individuals can download fee statements. The exact invoicing method varies by exchange."
        ],
        "table": {
          "head": [
            "Item",
            "VAT treatment"
          ],
          "rows": [
            [
              "Purchase or sale of virtual asset",
              "Not a VAT-taxable supply"
            ],
            [
              "Exchange matching and trading commission",
              "Service fee, generally subject to 10 percent VAT"
            ],
            [
              "Deposit or withdrawal service fee",
              "May be subject to VAT depending on the service"
            ],
            [
              "Tax invoice",
              "Available for business members where provided"
            ]
          ]
        }
      },
      {
        "h": "Recording fees for tax",
        "p": [
          "When you sell coins after 2029, fees paid to acquire or dispose of them may affect acquisition cost or proceeds, subject to the rules. Keep transaction statements that show fee amounts and VAT. If you use tax software, import the fee column from exchange files and check whether the amount included VAT so you do not count it twice."
        ]
      },
      {
        "h": "Businesses and exchanges",
        "p": [
          "Corporate users and businesses should confirm tax invoice issuance and VAT input tax deduction for exchange fees where applicable. Virtual asset business operators in Korea also have their own VAT and reporting duties. Tax rules around fees and VAT can change, so verify with the exchange and a tax adviser for large volumes."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Korea charge VAT on crypto trading fees?",
        "a": "Yes. The trading service fees charged by Korean virtual asset exchanges are generally subject to 10 percent VAT."
      },
      {
        "q": "Is buying and selling crypto subject to VAT in Korea?",
        "a": "No. Virtual asset transactions themselves are not VAT-taxable supplies, though the exchange's service fee is."
      },
      {
        "q": "Is VAT included in the Upbit trading fee?",
        "a": "Many Korean exchanges include or separately show VAT on fees; check the fee breakdown in your transaction history or notice."
      },
      {
        "q": "Are exchange fee VAT amounts deductible?",
        "a": "Fee amounts including VAT may count as transaction costs for gain calculations, subject to rules; check statements and avoid double counting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-corporate-crypto-tax.html",
        "t": "Korean corporate crypto tax",
        "d": "VAT and accounting considerations for companies."
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Total average cost method",
        "d": "How fees may enter cost basis calculations."
      },
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "Upbit statement download",
        "d": "Finding fee and VAT details in exchange records."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-1099-da-what-is-reported",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "What does Form 1099-DA report for 2025 and 2026 sales?",
    "shortQ": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such as asset and sale date, and for covered assets also cost basis and acquisition date. Reporting starts with 2025 transactions filed in 2026, with basis reporting phasing in for 2026 transactions while 2025 reporting includes proceeds and limited basis information. Receipt of a 1099-DA does not mean the figures are complete or correct for your tax return.",
    "title": "IRS Form 1099-DA: Proceeds and Basis Reporting | AutoCat",
    "desc": "Form 1099-DA reports digital asset broker transaction proceeds and, for covered assets, cost basis. It starts with 2025 sales and phases in basis reporting in 2026.",
    "keywords": "Form 1099-DA, 1099-DA what is reported, 1099-DA 2025, 1099-DA cost basis, IRS digital asset reporting, broker 1099-DA",
    "lede": "The IRS created Form 1099-DA to receive digital asset transaction reports from brokers, including centralized exchanges and certain custodial platforms. Before it, crypto sales were not reported to the IRS on a dedicated form the way securities were. The form reports gross proceeds and transaction pieces, and the law phases in cost basis reporting so that brokers report basis only for covered assets where they have the data. A new form also means new confusion, so taxpayers must verify the data.",
    "short": [
      {
        "b": "Reports broker digital asset sales.",
        "t": "Form 1099-DA is sent by brokers for transactions in digital assets."
      },
      {
        "b": "Proceeds now, basis phased in.",
        "t": "Proceeds reporting starts with 2025 sales; basis reporting for covered assets phases in from 2026."
      },
      {
        "b": "Verify before filing.",
        "t": "Check coverage, basis and transfers because the form may not reflect all your activity."
      }
    ],
    "blocks": [
      {
        "h": "What appears on the form",
        "p": [
          "Typical fields include the broker's name and TIN, the recipient's name and TIN, transaction date, asset type and name, ticker or contract address, quantity, gross proceeds, cost basis (if applicable), date acquired (if applicable), gain or loss (if applicable), and whether the asset is a covered or noncovered asset. The form is filed with the IRS and any state, and sent to the taxpayer in early 2026 for 2025 transactions."
        ],
        "table": {
          "head": [
            "Field",
            "What it means"
          ],
          "rows": [
            [
              "Gross proceeds",
              "Money received from the sale, including cash or stablecoin value"
            ],
            [
              "Cost basis",
              "Broker-reported basis if the asset is covered and basis is known"
            ],
            [
              "Date acquired",
              "Acquisition date where broker knows it; may be blank"
            ],
            [
              "Covered or noncovered",
              "Whether basis reporting is required for that asset"
            ],
            [
              "Quantity and asset",
              "Units sold and the digital asset identifier"
            ],
            [
              "Transfers",
              "Some transfers between brokers may be reported with transfer statements"
            ]
          ]
        }
      },
      {
        "h": "What it does not solve",
        "p": [
          "Self-custody wallets are not brokers, so transfers between your own wallets and external wallets are not reported as sales but your basis can be missing. DeFi transactions may be reported by some brokers or not at all depending on who qualifies. Staking rewards and airdrops reported as income have different rules. A 1099-DA may show proceeds without basis, which can overstate gain if you use it directly."
        ]
      },
      {
        "h": "Using 1099-DA with your return",
        "p": [
          "Reconcile the forms with your own transaction history from all wallets and exchanges. You still report all disposals on Form 8949 and Schedule D, including those not reported on 1099-DA, and you can adjust reported basis for errors or noncovered assets using the appropriate codes. Keep records supporting your costs, dates and transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "When does Form 1099-DA start?",
        "a": "Brokers report transactions starting with 2025 sales on forms sent in 2026, with cost basis reporting for covered assets phasing in over subsequent years."
      },
      {
        "q": "Does 1099-DA include cost basis?",
        "a": "It includes cost basis only for covered assets where the broker has the information; many 2025 forms and noncovered transfers may show no basis."
      },
      {
        "q": "Do I need to report 1099-DA amount on my tax return?",
        "a": "Yes, but you report all digital asset disposals, not just those on 1099-DA, and you can adjust basis where reported data is missing or wrong."
      },
      {
        "q": "Are self-custody wallet transfers on 1099-DA?",
        "a": "No. Noncustodial wallets are not brokers, so self-custody activity is not reported on 1099-DA."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-basis-gaps.html",
        "t": "1099-DA basis gaps and fixes",
        "d": "What to do when basis is blank or wrong."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Where to report crypto sales on your return."
      },
      {
        "h": "/qa/crypto-portfolio-turbotax-1099-da-import.html",
        "t": "Importing 1099-DA into TurboTax",
        "d": "How tax software handles the new form."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-1099-da-basis-gaps",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Why is my 1099-DA basis blank or wrong, and what do I do?",
    "shortQ": "A blank or wrong 1099-DA basis usually means the asset was noncovered or the broker did not receive cost basis data: for example coins transferred in from another exchange, from a self-custody wallet, or acquired via staking or airdrop. You are still responsible for reporting the correct basis. Reconstruct acquisition costs from all sources and adjust the basis on Form 8949 using the appropriate adjustment code, keeping records to support your numbers.",
    "title": "1099-DA Basis Gaps: Noncovered Assets and Fixes | AutoCat",
    "desc": "Blank or wrong 1099-DA basis happens for noncovered or transferred assets and missing cost data. Reconstruct basis, adjust on Form 8949 with codes, and keep supporting records.",
    "keywords": "1099-DA basis blank, 1099-DA wrong cost basis, noncovered digital asset basis, 1099-DA basis adjustment, 8949 basis adjustment code crypto",
    "lede": "Brokers can only report the cost basis they have records for. If you bought crypto on exchange A and transferred it to exchange B, exchange B may not know your basis when you sell. If you bought from a self-custody wallet, DeFi protocol or received it as a reward, the broker has no purchase price. The form may show gross proceeds with blank or zero basis, which if used naively makes your gain look much larger than it is.",
    "short": [
      {
        "b": "Broker lacks basis data.",
        "t": "Transfers, self-custody, staking and airdrops leave basis unreported."
      },
      {
        "b": "You still owe correct tax.",
        "t": "Report actual basis from your records, not a blank or zero figure."
      },
      {
        "b": "Adjust on Form 8949.",
        "t": "Use basis adjustment codes and attach records if needed."
      }
    ],
    "blocks": [
      {
        "h": "Common reasons basis is missing or wrong",
        "p": [
          "Assets bought on another exchange and transferred to this one without cost basis transfer statements. Assets acquired in self-custody, DeFi or via NFT mint. Assets received as staking rewards, airdrops or mining income where basis equals value at receipt. Or the broker uses a default method like FIFO while you use a different permitted method, producing a different basis. Also errors from merged accounts or unsupported assets can produce wrong figures."
        ],
        "table": {
          "head": [
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Transfer from another broker",
              "Obtain historical records and transfer statements"
            ],
            [
              "Self-custody buy",
              "Use wallet and exchange records to get cost and date"
            ],
            [
              "Staking or airdrop rewards",
              "Basis equals fair market value when received"
            ],
            [
              "Default method mismatch",
              "Adjust on Form 8949 if you validly use another method"
            ],
            [
              "Broker error",
              "Keep records and report correct basis, with adjustment"
            ]
          ]
        }
      },
      {
        "h": "How to report the correction",
        "p": [
          "Report the sale on Form 8949, list the proceeds from the 1099-DA, enter your correct cost basis, and use the adjustment columns and codes where required by the form instructions for basis discrepancies. If the form shows basis reported but it is wrong, you may need to enter the reported basis and adjust on a separate line or attach an explanation depending on the form version. Attach supporting statements and keep records for audit."
        ],
        "code": {
          "lines": [
            "// Form 8949 example layout (verify current year instructions)",
            "// Description: 0.5 BTC",
            "// Date acquired: 2024-03-01  Date sold: 2025-06-15",
            "// Proceeds: 35,000  Cost basis: 30,000  Adjustment: ...  Gain: 5,000",
            "// If 1099-DA showed basis 0, report correct basis and adjustment code as instructed"
          ]
        }
      },
      {
        "h": "Preventing future gaps",
        "p": [
          "Keep a complete cost basis ledger across exchanges and wallets, including dates, amounts, prices and fees. Before moving assets between custodial brokers, consider whether transfer statements will carry basis; otherwise keep your own records. Use consistent method choices and document them, especially for assets with lots acquired at different times."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my 1099-DA showing zero cost basis?",
        "a": "The asset may be noncovered or the broker lacks purchase records, such as for transferred, staked or self-custody acquired coins."
      },
      {
        "q": "Do I have to pay tax on the full proceeds if basis is blank?",
        "a": "No. You must report the correct basis from your records and can adjust it on Form 8949, so you pay tax only on actual gain."
      },
      {
        "q": "How do I correct a wrong basis on 1099-DA?",
        "a": "Report the correct basis and adjustment on Form 8949 using the instructions for basis discrepancies and keep supporting records."
      },
      {
        "q": "What basis do staking rewards have on 1099-DA?",
        "a": "Their basis is generally the fair market value when received, which the broker may not report if the asset is noncovered or received from a different source."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What 1099-DA reports",
        "d": "Fields and coverage rules on the new form."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D reporting",
        "d": "Entering sales and basis adjustments on the return."
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV into tax tools",
        "d": "Bringing self-custody and exchange data together."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-form-8949-schedule-d",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Where do I report crypto sales on Form 8949 and Schedule D?",
    "shortQ": "Report each cryptocurrency sale or other capital disposition on Form 8949 with description, date acquired, date sold, proceeds, cost basis and gain or loss, then carry the totals to Schedule D. Sort lots into short-term (held one year or less) and long-term (held more than one year). You report all exits, including those not on a 1099-DA, and exchange for another coin or spending crypto also counts as a sale.",
    "title": "Reporting Crypto on Form 8949 and Schedule D | AutoCat",
    "desc": "Report each crypto capital disposition on Form 8949 with dates, proceeds and basis, then totals flow to Schedule D. Short-term boxes A/B/C, long-term D/E/F.",
    "keywords": "Form 8949 crypto, Schedule D crypto reporting, where to report crypto sales 1099-DA, crypto short term long term 8949, IRS crypto tax form",
    "lede": "The United States taxes crypto as capital property. When you sell, swap or spend crypto, you recognize gain or loss equal to proceeds minus basis and report it on Form 8949, which feeds Schedule D. A new Form 1099-DA adds broker reporting, but the return structure remains: list your disposals and classify them as short-term or long-term based on how long you held the asset.",
    "short": [
      {
        "b": "Form 8949 lists each sale.",
        "t": "Asset description, dates, proceeds, basis and gain or loss for each disposal."
      },
      {
        "b": "Schedule D totals the gains.",
        "t": "Totals from Form 8949 flow to Schedule D and then to Form 1040."
      },
      {
        "b": "Report every disposal.",
        "t": "Swaps, spending, and non-1099-DA sales still belong on Form 8949."
      }
    ],
    "blocks": [
      {
        "h": "Which section to use",
        "p": [
          "Form 8949 has parts for short-term and long-term transactions, and checkboxes indicating whether basis was reported to the IRS on a 1099-B or 1099-DA. With 1099-DA, the form instructions categorize transactions with and without basis reporting. Schedule D summarizes each part and calculates net capital gains. A disposal held more than one year is long-term and may be taxed at lower rates; one year or less is short-term taxed at ordinary rates."
        ],
        "table": {
          "head": [
            "Part",
            "Holding period",
            "Tax rate"
          ],
          "rows": [
            [
              "Short-term (Part I)",
              "One year or less",
              "Ordinary income rates"
            ],
            [
              "Long-term (Part II)",
              "More than one year",
              "Preferential capital gains rates"
            ],
            [
              "Reported basis",
              "Broker-reported basis on 1099",
              "Use checkbox as instructed"
            ],
            [
              "Not reported",
              "Basis missing or asset not covered",
              "List and enter your own basis"
            ],
            [
              "Collectibles",
              "NFTs that qualify as collectibles",
              "28 percent maximum rate"
            ]
          ]
        }
      },
      {
        "h": "What counts as a disposal",
        "p": [
          "Selling crypto for dollars, exchanging one coin for another, using crypto to pay for goods or services and spending with a crypto card are disposals. Receiving crypto as a gift does not trigger gain to the recipient but carries over the donor's basis and holding period rules. Moving crypto between your own wallets is not a disposal. Lost or stolen crypto may be addressed under theft or casualty rules, which changed after 2018."
        ]
      },
      {
        "h": "Simplified reporting methods",
        "p": [
          "Taxpayers with large volumes may use summary reporting on Form 8949 with attached statements or use software that generates the form. There are exceptions for certain multiple transactions and for specific identification methods, but the IRS requires recordkeeping of units. Keep exchange statements, wallet histories and the computation file. When using tax software, import both 1099-DA and your full transaction history so all sales are included."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where do crypto sales go on my US tax return?",
        "a": "Each sale goes on Form 8949, and the totals flow to Schedule D and then Form 1040."
      },
      {
        "q": "Do I report crypto that isn't on a 1099-DA?",
        "a": "Yes. All virtual currency capital transactions must be reported, including DeFi, self-custody and overseas trades, whether or not a form was issued."
      },
      {
        "q": "How is short-term versus long-term determined?",
        "a": "Hold the asset for more than one year for long-term treatment; one year or less is short-term."
      },
      {
        "q": "Is exchanging one crypto for another a sale on Form 8949?",
        "a": "Yes. Crypto-to-crypto swaps, spending and gifts of appreciated assets involve disposals or transfers that must be analyzed and generally reported."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "1099-DA fields explained",
        "d": "The broker form that feeds Form 8949 checkboxes."
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-basis-gaps.html",
        "t": "1099-DA basis gaps",
        "d": "Adjusting basis on Form 8949 when reports are incomplete."
      },
      {
        "h": "/qa/crypto-tax-us-crypto-to-crypto-swap.html",
        "t": "US crypto-to-crypto swap tax",
        "d": "Why swaps are reportable disposals."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-wash-sale-rule-crypto",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Does the wash-sale rule apply to crypto losses in the US?",
    "shortQ": "Under current US law as of 2026, the wash-sale rule in Section 1091 applies to stocks and securities, and the IRS does not treat general cryptocurrency as a stock or security for that purpose, so harvesting a crypto loss and rebuying the same coin within 30 days generally does not trigger the wash-sale rule. Proposed legislation could change this, and other rules like holding period or economic substance still matter, so confirm the law before relying on it.",
    "title": "Wash-Sale Rule and Crypto: Current Status | AutoCat",
    "desc": "The US wash-sale rule does not generally apply to cryptocurrency under current law because crypto is property, not stock or securities. Proposed changes could alter this; watch legislation.",
    "keywords": "wash sale rule crypto, Wash sale crypto 2026, Section 1091 cryptocurrency, crypto tax loss harvesting wash sale, IRS wash sale digital asset",
    "lede": "The wash-sale rule disallows a loss if you buy a substantially identical security within 30 days before or after selling it at a loss. It has long applied to stocks and securities. Crypto was treated as property and not a security, so tax-loss harvesting by selling a coin at a loss and buying it back shortly has generally been allowed without wash-sale disallowance. Congress and others have proposed extending wash-sale rules to digital assets, so the status can change.",
    "short": [
      {
        "b": "Not applied to crypto now.",
        "t": "Section 1091 covers stocks and securities; crypto is generally treated as property."
      },
      {
        "b": "Loss harvesting is common.",
        "t": "Selling at a loss and rebuying within 30 days generally does not disallow the loss under current rules."
      },
      {
        "b": "Watch for legislation.",
        "t": "Proposals could extend wash-sale rules to digital assets, so verify before filing."
      }
    ],
    "blocks": [
      {
        "h": "Why crypto is usually outside the rule",
        "p": [
          "Section 1091 disallows losses on sales of stock or securities when a substantially identical stock or security is acquired within 30 days before or after the sale. Crypto is not a stock or security, and the IRS treats it as property for tax purposes, so buying back the same token has not triggered wash-sale disallowance. Stablecoins, certain tokenized securities or regulated products could be analyzed differently if they are securities."
        ],
        "table": {
          "head": [
            "Asset or action",
            "Wash-sale treatment"
          ],
          "rows": [
            [
              "Bitcoin or Ether",
              "Generally not subject to wash-sale rule as property"
            ],
            [
              "Stock or ETF",
              "Wash-sale rule applies"
            ],
            [
              "Tokenized security",
              "Could be a security, analyze carefully"
            ],
            [
              "Crypto futures or options",
              "Different rules may apply under Section 1256 or straddle rules"
            ]
          ]
        }
      },
      {
        "h": "Other rules to keep in mind",
        "p": [
          "Wash-sale is not the only limitation on losses. You need a taxable disposition and proper basis to claim a loss; transfers between your own wallets are not dispositions. Constructive sale and straddle rules can apply to options or hedges. Short-term versus long-term matters: rebuying resets the holding period, so harvesting short-term losses while holding long-term positions can affect rate treatment."
        ]
      },
      {
        "h": "Legislative risk and planning",
        "p": [
          "Proposals in Congress have sought to apply wash-sale rules to digital assets, and tax reform bills could change this in future years. Tax-loss harvesting should be done with records of every sale and repurchase and awareness of the current law for the tax year. Consult a tax adviser for significant harvesting strategies, especially involving securities tokens or derivatives."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the wash-sale rule apply to crypto?",
        "a": "Under current law as of 2026, generally no. Crypto is treated as property rather than a stock or security, though proposals could change this."
      },
      {
        "q": "Can I sell Bitcoin at a loss and buy it back immediately to harvest the loss?",
        "a": "Under current rules, yes for most taxpayers, because Section 1091 does not cover property like Bitcoin; confirm the law for your tax year."
      },
      {
        "q": "Will wash-sale rules apply to crypto in the future?",
        "a": "Proposals could extend them to digital assets; watch legislation and IRS guidance before relying on current treatment."
      },
      {
        "q": "Do options or futures on crypto count for wash sales?",
        "a": "Derivatives have their own straddle, constructive sale and Section 1256 considerations; consult an adviser."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-crypto-to-crypto-swap.html",
        "t": "US crypto-to-crypto swap tax",
        "d": "What counts as a taxable disposal for harvesting."
      },
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "US futures and Section 1256",
        "d": "Different loss and gain rules for derivatives."
      },
      {
        "h": "/qa/crypto-tax-us-specific-id-cost-basis.html",
        "t": "Specific identification cost basis",
        "d": "Choosing which lots to sell when harvesting."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-fbar-overseas-exchange",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "When must US taxpayers file FBAR for an overseas crypto exchange?",
    "shortQ": "US persons must file FinCEN Form 114 (FBAR) if the aggregate value of their foreign financial accounts exceeds $10,000 at any time during the calendar year. Accounts at foreign virtual asset exchanges can count as foreign financial accounts, so if you hold crypto on Binance, OKX or other foreign exchanges, you may need to report the accounts. FBAR is due April 15 with automatic extension to October 15 and is filed separately from your tax return.",
    "title": "FBAR and Overseas Crypto Exchange Accounts | AutoCat",
    "desc": "US persons with foreign financial accounts over $10,000 at any time must file FBAR, and foreign crypto exchange accounts can count. Due April 15 with automatic extension to October 15.",
    "keywords": "FBAR crypto exchange, FinCEN Form 114 crypto, foreign crypto exchange account FBAR, $10,000 FBAR crypto, report overseas exchange FBAR",
    "lede": "FBAR is the Report of Foreign Bank and Financial Accounts filed with FinCEN. The threshold is the aggregate value of all foreign financial accounts exceeding $10,000 at any time in the calendar year, not just at year-end. FinCEN guidance has indicated that virtual currency accounts with foreign exchanges can be foreign financial accounts for FBAR purposes, while self-held wallets are not. Penalties for non-filing can be severe, so US persons using overseas exchanges should review this carefully.",
    "short": [
      {
        "b": "Threshold: over $10,000 any time.",
        "t": "Aggregate maximum value across all foreign financial accounts during the calendar year."
      },
      {
        "b": "Foreign exchange accounts can count.",
        "t": "Crypto held at a foreign exchange may be a foreign financial account."
      },
      {
        "b": "File by April 15, extension Oct 15.",
        "t": "FBAR is filed with FinCEN and has an automatic extension."
      }
    ],
    "blocks": [
      {
        "h": "Which accounts count",
        "p": [
          "FBAR covers bank, securities, brokerage and other foreign financial accounts. FinCEN guidance says virtual currency accounts at foreign exchanges are generally reportable if the threshold is met, based on whether the account is a financial account with a foreign financial institution. Self-custody hardware and software wallets are not foreign financial accounts. US exchanges are not foreign. Both personal and certain signature authority accounts may be reportable."
        ],
        "table": {
          "head": [
            "Location or custody",
            "FBAR likely?"
          ],
          "rows": [
            [
              "US exchange account",
              "Not a foreign account; no FBAR"
            ],
            [
              "Foreign exchange account with crypto",
              "May need to report if aggregate &gt; $10,000 at any time"
            ],
            [
              "Self-custody wallet",
              "Not a foreign financial account"
            ],
            [
              "Foreign bank account funding exchange",
              "Foreign financial account, report"
            ],
            [
              "Foreign custodial wallet service",
              "Depends on facts and FinCEN guidance"
            ]
          ]
        }
      },
      {
        "h": "Valuation and filing",
        "p": [
          "For FBAR you report the maximum value of each account during the year, in USD using exchange rates for the relevant date. Calculate the aggregate across all reportable accounts to see if the threshold is exceeded. FBAR is filed electronically through the FinCEN BSA E-Filing system, due April 15 with automatic extension to October 15. It is separate from your income tax return and from Form 8938."
        ]
      },
      {
        "h": "Consequences and other forms",
        "p": [
          "Non-willful failure to file FBAR carries inflation-adjusted penalties per violation, and willful violations can be much larger. Form 1040 Schedule B also asks about foreign accounts. Form 8938 under FATCA may apply separately with different thresholds. If you have unreported foreign exchange accounts, consult a tax adviser about correction options before filing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need an FBAR for crypto on Binance?",
        "a": "If Binance or the exchange is a foreign financial institution and the aggregate value of your foreign financial accounts exceeded $10,000 at any time in the year, FBAR reporting may be required."
      },
      {
        "q": "What is the FBAR threshold?",
        "a": "Aggregate value over $10,000 at any time during the calendar year across all foreign financial accounts."
      },
      {
        "q": "When is FBAR due?",
        "a": "April 15 of the following year with an automatic extension to October 15; it is filed with FinCEN, not the IRS."
      },
      {
        "q": "Do self-custody wallets trigger FBAR?",
        "a": "Self-custody wallets are generally not foreign financial accounts, though accounts at foreign custodial exchanges can be."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-form-8938-foreign-assets.html",
        "t": "Form 8938 foreign assets",
        "d": "FATCA reporting thresholds and differences from FBAR."
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Korea overseas exchange reporting",
        "d": "Korea's own foreign account reporting rules."
      },
      {
        "h": "/qa/crypto-tax-us-nonresident-alien-crypto.html",
        "t": "US non-resident alien crypto tax",
        "d": "How non-residents are taxed differently."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-form-8938-foreign-assets",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Does Form 8938 include crypto held at foreign exchanges?",
    "shortQ": "Form 8938 reports specified foreign financial assets for FATCA. Virtual currency held in an account at a foreign financial institution, such as a foreign crypto exchange that qualifies as a foreign financial account, can be reportable; self-custody wallets are generally not. Thresholds are much higher than FBAR and depend on filing status and where you live, such as $50,000 or $100,000 at year-end for taxpayers living in the US. Form 8938 is filed with your tax return alongside FBAR if needed.",
    "title": "Form 8938 and Foreign Crypto Accounts | AutoCat",
    "desc": "Form 8938 may include crypto held at foreign exchanges if they qualify as foreign financial accounts. Thresholds vary by filing status and residence; self-custody wallets are not reported.",
    "keywords": "Form 8938 crypto, FATCA foreign crypto exchange, Form 8938 thresholds, foreign financial assets crypto, Form 8938 vs FBAR crypto",
    "lede": "Form 8938 is the FATCA statement of specified foreign financial assets filed with the annual income tax return. It has its own threshold rules and asks about accounts and assets held abroad. Whether crypto at a foreign exchange is reportable depends on it being a foreign financial account or asset held in one; the form instructions and the nature of the exchange account determine the answer. FBAR is a separate filing with FinCEN and different thresholds.",
    "short": [
      {
        "b": "Foreign exchange accounts may count.",
        "t": "Crypto held in a qualifying foreign financial account can be reportable on Form 8938."
      },
      {
        "b": "Thresholds depend on status.",
        "t": "Living in the US single: $50,000 year-end or $75,000 any time; higher for married and abroad."
      },
      {
        "b": "Separate from FBAR.",
        "t": "Form 8938 is filed with the tax return, FBAR with FinCEN."
      }
    ],
    "blocks": [
      {
        "h": "Thresholds",
        "p": [
          "Specified individuals living in the US: unmarried $50,000 on the last day of the year or $75,000 at any time; married filing jointly $100,000 year-end or $150,000 any time. Married filing separately is $50,000 or $75,000. Living abroad thresholds are higher: $200,000/$300,000 for unmarried and $400,000/$600,000 for joint filers. Domestic entities have different rules. Values are fair market value in USD."
        ],
        "table": {
          "head": [
            "Filer",
            "Year-end value",
            "Any time during year"
          ],
          "rows": [
            [
              "Single, living in US",
              "$50,000",
              "$75,000"
            ],
            [
              "Married filing jointly, living in US",
              "$100,000",
              "$150,000"
            ],
            [
              "Single, living abroad",
              "$200,000",
              "$300,000"
            ],
            [
              "Married filing jointly, living abroad",
              "$400,000",
              "$600,000"
            ]
          ]
        }
      },
      {
        "h": "Crypto specifics",
        "p": [
          "The Form 8938 instructions discuss virtual currency: a specified person who holds virtual currency on a foreign exchange or in a foreign custodial account may have a foreign financial account to report. Directly held virtual currency in a self-custody wallet is not a foreign financial account. Valuation is in USD using year-end or maximum value rules, similar to FBAR but potentially different thresholds."
        ]
      },
      {
        "h": "Filing together with FBAR",
        "p": [
          "Both forms can apply to the same account. FBAR has a lower $10,000 threshold and is filed with FinCEN by April 15 with automatic extension to October 15, while Form 8938 is due with your tax return including extensions. Keep exchange valuations and account statements. Non-filing can carry penalties, so if you use foreign exchanges and exceed thresholds, consult a tax professional."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Form 8938 require reporting crypto at foreign exchanges?",
        "a": "It can, if the foreign exchange account qualifies as a foreign financial account and your total foreign assets exceed the threshold."
      },
      {
        "q": "What are the Form 8938 thresholds?",
        "a": "For a single person living in the US, $50,000 at year-end or $75,000 at any time; higher limits apply to joint filers and those living abroad."
      },
      {
        "q": "Is Form 8938 the same as FBAR?",
        "a": "No. Form 8938 is filed with the IRS tax return under FATCA, while FBAR is filed with FinCEN under the Bank Secrecy Act."
      },
      {
        "q": "Are self-custody wallets reported on Form 8938?",
        "a": "Generally no. Directly held virtual currency in your own wallet is not a foreign financial account; foreign custodial exchange accounts may be."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "FBAR for overseas crypto exchanges",
        "d": "The lower $10,000 threshold FinCEN filing."
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Korea overseas exchange reporting",
        "d": "A similar foreign account reporting rule in Korea."
      },
      {
        "h": "/qa/crypto-tax-us-nonresident-alien-crypto.html",
        "t": "US non-resident alien crypto tax",
        "d": "Different reporting obligations for non-residents."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-staking-revenue-ruling-2023-14",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "When is staking income taxable in the US under Rev. Rul. 2023-14?",
    "shortQ": "Under Rev. Rul. 2023-14, a cash-basis taxpayer who stakes crypto and receives additional tokens as rewards recognizes gross income when the taxpayer gains dominion and control over the rewards, generally when the rewards are received and become available to sell, exchange or transfer. The income amount is the fair market value of the tokens at that time, and that value becomes the cost basis for later sale.",
    "title": "US Staking Tax: Rev. Rul. 2023-14 Explained | AutoCat",
    "desc": "IRS Rev. Rul. 2023-14 says staking rewards are taxable as income when you gain dominion and control, at fair market value, which becomes your cost basis. Record dates and prices.",
    "keywords": "Rev. Rul. 2023-14, staking tax US, staking rewards income tax, IRS staking ruling, crypto staking cost basis, staking rewards taxable when received",
    "lede": "The IRS issued Rev. Rul. 2023-14 to answer when and how staking rewards are taxed. It held that a cash-method taxpayer who stakes virtual currency through validation and receives additional units of the same currency has gross income when the rewards are received and the taxpayer gains dominion and control, valued at fair market value. The holding resolved uncertainty about whether rewards counted as income only when sold or when earned over time.",
    "short": [
      {
        "b": "Taxed when you control the rewards.",
        "t": "Income arises when rewards are received and can be sold, exchanged or transferred."
      },
      {
        "b": "Amount is fair market value.",
        "t": "Value the rewards in USD at the date dominion and control is gained."
      },
      {
        "b": "That value becomes basis.",
        "t": "Later sale is taxed on proceeds minus the income value already recognized."
      }
    ],
    "blocks": [
      {
        "h": "What dominion and control means",
        "p": [
          "If rewards are credited to your account and available to withdraw or trade, you generally have dominion and control at that moment. If tokens are locked or cannot be accessed until a later unlocking or withdrawal, income may be recognized when the taxpayer can actually control them, depending on the facts. The ruling states the general principle; specific staking products with lockups should be analyzed for when availability begins."
        ],
        "table": {
          "head": [
            "Event",
            "Tax treatment"
          ],
          "rows": [
            [
              "Staking rewards credited and available",
              "Income at FMV on that date"
            ],
            [
              "Rewards locked until later unlock",
              "Analyze when dominion and control is obtained"
            ],
            [
              "Selling reward tokens later",
              "Capital gain or loss on proceeds minus income basis"
            ],
            [
              "Staking as a trade or business",
              "Income may also be subject to self-employment tax"
            ],
            [
              "Liquid staking token appreciation",
              "Separate analysis; income timing may differ"
            ]
          ]
        }
      },
      {
        "h": "Recordkeeping",
        "p": [
          "Keep a record of each reward event: date received, amount, fair market value in USD, source and transaction ID. Exchanges and validators often provide reward statements. If rewards are auto-compounded, record each compounding event. Use consistent valuation sources such as a major exchange closing price at the time."
        ],
        "code": {
          "lines": [
            "// reward log fields",
            "// dateReceived, token, amount, usdPriceAtReceipt, usdValue, source, txHash",
            "// costBasis += usdValue; income += usdValue",
            "// on later sale: gain = saleProceeds - costBasisOfSoldUnits"
          ]
        }
      },
      {
        "h": "Business staking and other issues",
        "p": [
          "If you stake as a trade or business, rewards may be subject to self-employment tax, and deductions for expenses may apply. Staking through a centralized platform may be reported on forms like 1099-MISC or 1099-INT in some cases, though reporting varies. Consult a tax adviser for large staking operations, lockups, slashing losses or liquid staking products."
        ]
      }
    ],
    "faq": [
      {
        "q": "When are staking rewards taxable under Rev. Rul. 2023-14?",
        "a": "When the staking taxpayer gains dominion and control over the rewards, generally when they are received and available to sell, exchange or transfer."
      },
      {
        "q": "How is staking income valued?",
        "a": "At fair market value on the date of receipt or when control is gained, measured in USD."
      },
      {
        "q": "Do I pay tax again when I sell staking rewards?",
        "a": "Only on the gain above the value already reported as income, which becomes your cost basis."
      },
      {
        "q": "Does the ruling cover all staking arrangements?",
        "a": "It states a general rule for validation staking rewards; lockups, liquid staking tokens and business staking may require separate analysis."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-mining-income-self-employment.html",
        "t": "US mining income and self-employment tax",
        "d": "How mining rewards are valued and taxed."
      },
      {
        "h": "/qa/crypto-portfolio-staking-reward-cost-basis.html",
        "t": "Staking reward cost basis in trackers",
        "d": "Recording reward events and basis."
      },
      {
        "h": "/qa/crypto-tax-korea-staking-reward-tax.html",
        "t": "Korea staking reward tax",
        "d": "Comparing Korea's still-pending approach."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-airdrop-revenue-ruling-2019-24",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "How are airdrops taxed in the US under Rev. Rul. 2019-24?",
    "shortQ": "Rev. Rul. 2019-24 sets two rules. A hard fork that does not come with an airdrop of new coins does not create income by itself. If the taxpayer receives new coins through an airdrop and has dominion and control over them, the airdrop is gross income at the coins' fair market value when received, and that value becomes the cost basis for later sale. If an airdrop is not taxable at receipt for some reason, zero basis may apply.",
    "title": "US Airdrop Tax: Rev. Rul. 2019-24 | AutoCat",
    "desc": "IRS Rev. Rul. 2019-24: airdropped coins are income at fair market value when received with dominion and control; a hard fork without an airdrop is not income. Basis equals that value.",
    "keywords": "Rev. Rul. 2019-24, airdrop tax US, IRS airdrop income, crypto airdrop cost basis, hard fork airdrop taxable, US airdrop taxable when received",
    "lede": "Airdrops distribute free tokens to wallets, often as marketing or protocol rewards. Before Rev. Rul. 2019-24, taxpayers debated whether airdrops were income at receipt or only when sold. The IRS ruling addressed hard forks and airdrops: receiving new coins with the ability to dispose of them creates ordinary income equal to their fair market value at receipt, while a fork that does not result in received coins is not income until disposition.",
    "short": [
      {
        "b": "Airdrops with control are income.",
        "t": "Coins received and available to spend are gross income at fair market value."
      },
      {
        "b": "Hard fork alone is not income.",
        "t": "A fork without an airdrop of accessible coins does not create income by itself."
      },
      {
        "b": "Basis equals income reported.",
        "t": "Later sale is taxed on proceeds minus the fair market value at receipt."
      }
    ],
    "blocks": [
      {
        "h": "Two situations in the ruling",
        "p": [
          "In the first situation, a hard fork occurred but the taxpayer did not receive any new coins through an airdrop, so the taxpayer had no income from the fork, and the old coins kept the same basis and holding period. In the second, the taxpayer received new coins via an airdrop after the fork and could immediately sell or transfer them, so the taxpayer had ordinary income equal to fair market value at receipt, and those new coins took a basis equal to that value."
        ],
        "table": {
          "head": [
            "Situation",
            "Income at receipt",
            "Cost basis"
          ],
          "rows": [
            [
              "Hard fork, no airdrop received",
              "No income",
              "Old coins keep original basis"
            ],
            [
              "Airdrop received with dominion and control",
              "Ordinary income at FMV",
              "Airdrop coins basis = FMV at receipt"
            ],
            [
              "Airdrop received but not accessible or not claimed",
              "Analyze when control arises",
              "Basis at recognized value"
            ],
            [
              "Airdrop without income treatment",
              "No income",
              "Possibly zero basis, so full sale is gain"
            ]
          ]
        }
      },
      {
        "h": "Valuation and timing questions",
        "p": [
          "If the airdrop tokens trade on an exchange at receipt, fair market value is straightforward. If they are illiquid or listed later, valuation can be disputed; the IRS expects a reasonable, well-documented valuation. Unclaimed airdrops may raise questions about whether dominion and control existed; claiming or transferring tokens can establish control. Record the claim transaction, date, quantity and price."
        ]
      },
      {
        "h": "Reporting airdrops",
        "p": [
          "Ordinary income from airdrops is reported as other income, potentially self-employment income if received in a trade or business. If you receive a 1099-MISC or 1099-NEC from a platform, include it. Keep records even for small airdrops and spam tokens, which may be ignored or treated as having zero value; do not sell scam tokens without reviewing tax and legal risks."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are airdrops taxable in the US when received?",
        "a": "If you receive coins and gain dominion and control over them, the airdrop is generally ordinary income at fair market value when received under Rev. Rul. 2019-24."
      },
      {
        "q": "Does a hard fork create taxable income by itself?",
        "a": "No, if you do not receive new coins or cannot control any, a hard fork alone is not income until you dispose of something."
      },
      {
        "q": "What is my cost basis for airdropped coins?",
        "a": "If you reported the airdrop as income, your basis is the fair market value reported at receipt."
      },
      {
        "q": "What if I never claimed or moved an airdrop?",
        "a": "Timing can depend on control; unclaimed tokens may not be recognized until claimed or accessible, so document the facts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-hard-fork-coin-tax.html",
        "t": "US hard fork coin tax",
        "d": "How forked coins are treated on receipt and sale."
      },
      {
        "h": "/qa/crypto-portfolio-airdrop-cost-basis.html",
        "t": "Airdrop cost basis in portfolio tools",
        "d": "Tracking airdrop income and basis."
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Korea airdrop tax",
        "d": "Korea's gift versus income debate."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-hard-fork-coin-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Is a hard fork coin taxable in the US when it is received?",
    "shortQ": "Under Rev. Rul. 2019-24, a hard fork by itself does not create income if you do not receive or control new coins. If the fork comes with an airdrop of new coins that you can access and dispose of, you recognize ordinary income equal to their fair market value when you gain dominion and control, which becomes the basis for later sale. Your original coins keep their existing basis and holding period.",
    "title": "US Hard Fork Tax: When Income Is Recognized | AutoCat",
    "desc": "US hard fork coins are not income by themselves unless an airdrop gives you control, in which case fair market value at receipt is income and becomes basis. Original coins keep basis.",
    "keywords": "US hard fork tax, hard fork coin income recognition, Rev. Rul. 2019-24 hard fork, forked coin cost basis, crypto fork taxable US",
    "lede": "Cryptocurrency hard forks can create a new chain and new coins for holders of the original coin. The IRS addressed this in Rev. Rul. 2019-24. The key distinction is whether the holder receives an airdrop of new coins and can control them. Without accessible new coins, no income arises. With accessible new coins, the fair market value is income at the time of receipt and sets the new coins' basis.",
    "short": [
      {
        "b": "Fork without airdrop: no income.",
        "t": "Original coins keep their basis and holding period, and the forked coins are income when received."
      },
      {
        "b": "Airdrop with control: income.",
        "t": "New coins are ordinary income at fair market value when received."
      },
      {
        "b": "New coins get that value as basis.",
        "t": "Later sale of forked coins is taxed on gain above the recognized value."
      }
    ],
    "blocks": [
      {
        "h": "When income arises",
        "p": [
          "If a fork occurs but the new chain never distributes coins to your address, or you cannot claim them, there is no income event. If new coins are sent to your wallet or credited on an exchange and you can sell, swap or move them, the fair market value on the date you gain dominion and control is ordinary income. If the coins are locked or unclaimable until a later date, income is generally recognized when they become accessible."
        ],
        "table": {
          "head": [
            "Fork event",
            "Tax"
          ],
          "rows": [
            [
              "Fork happens, no coins received",
              "No income; original coin basis unchanged"
            ],
            [
              "New coins airdropped to your address",
              "Income when you can control them, at FMV"
            ],
            [
              "New coins locked for a period",
              "Income when control is obtained, analyze timing"
            ],
            [
              "Sell forked coins later",
              "Capital gain on proceeds minus recognized FMV basis"
            ]
          ]
        }
      },
      {
        "h": "Valuation challenges",
        "p": [
          "Fork tokens often launch with thin or no market. If no price exists at receipt, document the first available market price, your reasoning and the claim date. Using an arbitrary or unsupported valuation can cause problems on audit. For tokens that were automatically delivered to an exchange account, the exchange may provide a record of the allocation and price."
        ]
      },
      {
        "h": "Records to keep",
        "p": [
          "Save the fork announcement, snapshot date and block height, wallet or exchange records showing receipt, claim transactions, and price data on the receipt date. Keep the original coins' purchase records because they retain their own cost basis. If you have significant fork holdings, consult a tax adviser about valuation and reporting."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are hard fork coins taxable when received in the US?",
        "a": "Not from the fork alone. If you receive an airdrop of the new coins and can control them, their fair market value is ordinary income when received."
      },
      {
        "q": "What basis do forked coins have?",
        "a": "The fair market value recognized as income at receipt becomes their cost basis."
      },
      {
        "q": "Do my original coins get a new basis after a fork?",
        "a": "No. Your original coins keep their existing cost basis and holding period."
      },
      {
        "q": "How do I value a new fork coin with no market?",
        "a": "Use the first reliable market price and document your method, claim date and any exchange records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-airdrop-revenue-ruling-2019-24.html",
        "t": "Rev. Rul. 2019-24 airdrops",
        "d": "The ruling that also governs hard fork coins."
      },
      {
        "h": "/qa/crypto-tax-korea-hard-fork-coin-tax.html",
        "t": "Korea hard fork coin tax",
        "d": "How Korea's unsettled approach compares."
      },
      {
        "h": "/qa/crypto-tax-us-wallet-transfer-not-taxable.html",
        "t": "Wallet transfers not taxable",
        "d": "Distinguishing transfers from dispositions."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-nft-collectible-28-percent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Why are NFTs taxed at 28% in the US?",
    "shortQ": "Certain NFTs qualify as collectibles under Section 408(m), and long-term capital gains on collectibles are taxed at a maximum rate of 28 percent rather than the usual 20 percent long-term capital gains rate. The 28 percent applies only to long-term gain; short-term NFT gains are taxed at ordinary rates. Not every NFT is automatically a collectible, but the IRS has treated NFTs as collectibles in guidance, so many NFT sales face this rate.",
    "title": "US NFT Collectibles Tax: The 28% Rate | AutoCat",
    "desc": "Long-term gains on NFTs treated as collectibles can be taxed at up to 28% instead of 20%. Short-term gains are ordinary income; minting, gas fees and losses need records.",
    "keywords": "NFT tax 28 percent, collectibles tax rate NFTs, Section 408(m) NFT, IRS notice 2023-27 NFT, long term capital gains NFT, collectible NFT tax US",
    "lede": "The US tax code gives collectibles, such as art, antiques, gems and certain other items, a special long-term capital gains rate capped at 28 percent. The IRS issued guidance treating NFTs as presumptively collectibles under Section 408(m) because each NFT is a unique piece of property linked to art or other media. Taxpayers can rebut the presumption in some cases, but many NFTs fall under the collectible rate.",
    "short": [
      {
        "b": "Collectibles cap at 28 percent.",
        "t": "Long-term capital gains on collectibles are taxed at a maximum 28 percent rate."
      },
      {
        "b": "Short-term is ordinary income.",
        "t": "Sell within one year and gain is taxed at ordinary income rates."
      },
      {
        "b": "Not every NFT qualifies.",
        "t": "The collectible presumption can be rebutted for certain NFT uses, so analyze facts."
      }
    ],
    "blocks": [
      {
        "h": "How the 28 percent rate works",
        "p": [
          "Collectibles long-term capital gain is taxed at the lesser of ordinary income rate or 28 percent, so high-income taxpayers pay up to 28 percent instead of the 20 percent standard long-term capital gains rate. Net investment income tax of 3.8 percent can apply on top for high earners. Short-term gains and ordinary income from NFTs follow ordinary brackets. Losses on collectibles can offset other capital gains and up to $3,000 of ordinary income each year, with carryforward."
        ],
        "table": {
          "head": [
            "Holding period",
            "Rate for NFT collectible"
          ],
          "rows": [
            [
              "One year or less",
              "Ordinary income rates"
            ],
            [
              "More than one year",
              "Up to 28 percent, or ordinary rate if lower"
            ],
            [
              "High-income surtax",
              "Net investment income tax may add 3.8 percent"
            ],
            [
              "Losses",
              "Capital loss rules with $3,000 annual ordinary offset"
            ]
          ]
        }
      },
      {
        "h": "Minting and fees",
        "p": [
          "Minting an NFT yourself is not a taxable sale, but the gas and platform fees you pay may be added to your basis in the NFT because they are costs of acquiring it. If you minted with crypto that appreciated in value, paying that crypto as gas or fees is a disposal of the crypto, creating a gain or loss on the crypto used. Selling an NFT is a capital transaction with gain equal to proceeds minus basis."
        ]
      },
      {
        "h": "Collectible or not",
        "p": [
          "The IRS notice treats NFTs as collectibles by presumption, but taxpayers may demonstrate that an NFT's specific use or characteristics mean it is not a collectible. For example, some utility or access NFTs may be analyzed differently. Creators selling NFTs may have ordinary income or self-employment considerations, not capital gain. Record the nature of the NFT and consult a tax adviser for substantial amounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why are NFTs taxed at 28 percent?",
        "a": "NFTs are presumed collectibles under IRS guidance, and long-term capital gains on collectibles are capped at a 28 percent tax rate."
      },
      {
        "q": "Does the 28% rate apply to short-term NFT gains?",
        "a": "No. Short-term gains held one year or less are taxed at ordinary income rates."
      },
      {
        "q": "Are all NFTs collectibles?",
        "a": "The IRS treats NFTs as presumptively collectibles, but certain NFTs may be rebutted as non-collectibles based on their specific use and facts."
      },
      {
        "q": "Are NFT minting fees deductible?",
        "a": "Fees to mint and acquire may be added to the NFT's basis; if paid in crypto, the crypto payment is itself a taxable disposition."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "NFT sale tax tracking",
        "d": "Recording NFT proceeds, basis and fees."
      },
      {
        "h": "/qa/crypto-portfolio-nft-mint-fee-basis.html",
        "t": "NFT mint fees and basis",
        "d": "Adding minting and gas costs to basis."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Reporting NFT sales as capital transactions."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-crypto-to-crypto-swap",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Is swapping one crypto for another a taxable event in the US?",
    "shortQ": "Yes. Swapping one cryptocurrency for another is a disposition of the coin you give up, and the IRS treats the exchange as a sale at fair market value. Your gain or loss is the fair market value of the asset received (or given, whichever is clearer) minus your cost basis in the asset disposed of. Since 2018, like-kind exchange rules under Section 1031 apply only to real property, not crypto.",
    "title": "US Crypto-to-Crypto Swaps Are Taxable Events | AutoCat",
    "desc": "Crypto-to-crypto swaps are taxable dispositions in the US. Gain equals fair market value received minus cost basis of the coin given up. Like-kind treatment is not available.",
    "keywords": "US crypto swap taxable, crypto-to-crypto swap tax, like-kind exchange crypto, swap tax 1031 crypto, taxable event swap crypto IRS",
    "lede": "A common misconception is that swapping BTC for ETH or USDC is not a sale because no dollars were received. The IRS treats virtual currency as property, and exchanging property for other property is a disposition. The swap triggers gain or loss measured against your basis in the coin you gave up, and the new coin gets a basis equal to its fair market value at the exchange. Tax applies even when the swap happens inside a wallet or DeFi app.",
    "short": [
      {
        "b": "Yes, it is taxable.",
        "t": "Exchanging one coin for another is a disposition of the coin given up."
      },
      {
        "b": "Like-kind treatment ended.",
        "t": "Section 1031 like-kind exchange no longer applies to crypto after the 2017 tax law."
      },
      {
        "b": "New coin gets new basis.",
        "t": "The received coin's basis is its fair market value at the swap."
      }
    ],
    "blocks": [
      {
        "h": "Calculating gain on a swap",
        "p": [
          "If you bought 1 ETH for $2,000 and swap it for USDC when ETH is worth $3,000, you have a $1,000 capital gain, and your USDC gets a $3,000 basis. If ETH fell to $1,500, you have a $500 loss, and USDC basis is $1,500. The holding period for gain classification is generally based on the coin you disposed of. Stablecoin swaps and wrapping tokens usually raise the same analysis, though wrapping may be treated as a non-disposition service depending on facts."
        ],
        "code": {
          "lines": [
            "// swap example",
            "// dispose: 1 ETH, basis 2000",
            "// receive: USDC worth 3000 at swap time",
            "// gain = 3000 - 2000 = 1000 capital gain",
            "// new USDC basis = 3000"
          ]
        }
      },
      {
        "h": "Why the old rule does not help",
        "p": [
          "Before the 2017 Tax Cuts and Jobs Act, Section 1031 allowed like-kind exchanges of property held for investment, including some crypto-for-crypto trades. The law narrowed Section 1031 to real property for exchanges after 2017, so crypto swaps no longer qualify for deferral. Some taxpayers argued for other nonrecognition rules, but the general treatment is taxable exchange."
        ]
      },
      {
        "h": "Practical tracking",
        "p": [
          "DeFi aggregators and wallets can execute dozens of swaps per day, creating many disposals. Use a tax tool that imports wallet and exchange data, tags internal transfers and contract interactions, and computes gains using a consistent permitted method. Keep the fair market value in USD for each swap, often taken from the exchange rate at the timestamp."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I owe tax when swapping BTC for ETH in the US?",
        "a": "Yes. A crypto-to-crypto swap is a taxable disposition of the coin you give up, with gain or loss measured against its cost basis."
      },
      {
        "q": "Can I use a 1031 like-kind exchange for crypto?",
        "a": "No. Since 2018 Section 1031 applies only to real property, so crypto swaps do not qualify."
      },
      {
        "q": "What is the basis of the coin I receive in a swap?",
        "a": "Its fair market value at the time of the exchange becomes your new cost basis."
      },
      {
        "q": "Are stablecoin swaps taxable?",
        "a": "Yes, if you dispose of appreciated crypto to get stablecoins, the disposition is generally taxable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-exchange-trade-to-coin-swap.html",
        "t": "Korea coin-to-coin swap tax",
        "d": "Korea's similar treatment once its tax begins in 2029."
      },
      {
        "h": "/qa/crypto-tax-us-wash-sale-rule-crypto.html",
        "t": "Wash-sale rule and crypto",
        "d": "Whether repurchasing after a loss triggers wash-sale limits."
      },
      {
        "h": "/qa/crypto-portfolio-wrapped-sol-tax.html",
        "t": "Wrapped SOL tax treatment",
        "d": "Whether wrapping tokens counts as a taxable swap."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-wallet-transfer-not-taxable",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Is moving crypto between my own wallets taxable in the US?",
    "shortQ": "No. Transferring cryptocurrency between wallets or accounts that you own and control is not a sale or disposition, so there is no gain or loss and your cost basis and holding period carry over. Keep records linking the sending and receiving addresses to prove ownership. Be careful with fees: paying a transfer fee in crypto can itself be a disposal of the fee tokens, and fees paid to move your own assets are generally not deductible.",
    "title": "US: Transfers Between Your Own Wallets | AutoCat",
    "desc": "Transfers between your own US crypto wallets are not taxable and basis carries over. Track addresses and watch gas fees paid in crypto, which can be separate disposals.",
    "keywords": "crypto wallet transfer taxable, moving crypto between wallets tax US, own wallet transfer basis, crypto transfer fee tax, IRS crypto wallet transfer",
    "lede": "Moving coins from an exchange to a hardware wallet or between your own accounts is not a taxable event. The IRS treats it as a continuation of ownership, like moving cash from one bank account to another. What matters is keeping proof that both sides belong to you and understanding that other transactions in the same move, like fees paid in crypto or swapping to a bridge token, can be separate tax events.",
    "short": [
      {
        "b": "Own-to-own transfers are not taxable.",
        "t": "No gain or loss when moving assets between wallets you control."
      },
      {
        "b": "Basis and holding period carry over.",
        "t": "The asset keeps its original cost basis and acquisition date."
      },
      {
        "b": "Watch fees and bridge swaps.",
        "t": "Crypto paid as fees is a disposal, and swap bridges can create taxable events."
      }
    ],
    "blocks": [
      {
        "h": "What counts as your own wallet",
        "p": [
          "A wallet qualifies as yours when you control the private keys or account credentials. Transfers between your exchange accounts, your hardware wallets and your software wallets are internal transfers. Sending to a friend, paying a merchant, donating or moving to an account you do not control is a disposition or gift. Using a bridge that converts to a different token can be a swap and taxable, even if the destination wallet is yours."
        ],
        "table": {
          "head": [
            "Action",
            "Taxable?"
          ],
          "rows": [
            [
              "Exchange to your hardware wallet",
              "No, internal transfer"
            ],
            [
              "Wallet to another of your wallets",
              "No, internal transfer"
            ],
            [
              "Wallet to someone else or a merchant",
              "Yes, disposition or gift"
            ],
            [
              "Bridging to a different token",
              "Often a swap; analyze the bridge mechanism"
            ],
            [
              "Paying gas in crypto to move",
              "The fee tokens are disposed of, potentially taxable"
            ]
          ]
        }
      },
      {
        "h": "Fees and basis records",
        "p": [
          "If you pay a network fee in a volatile token, you have disposed of that token and recognize gain or loss on the fee amount, usually small. Fees paid to transfer your own assets are generally not deductible, though fees incurred to buy or sell an asset can be added to basis or reduce proceeds. Keep records linking addresses and exchange statements so cost basis is not lost when moving to a new wallet."
        ]
      },
      {
        "h": "Why records matter",
        "p": [
          "When you later sell coins from the new wallet, your tax software or broker may not know the original purchase cost. If the coins moved from an exchange that had basis records, export the withdrawal history and match it to the deposit on another platform. Self-custody transfers need the same pairing. Without proof of transfer and original basis, you risk overpaying tax or facing unverifiable cost issues."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is moving crypto between my own wallets taxable in the US?",
        "a": "No. Transfers between wallets you own and control are not dispositions, so no gain or loss arises and basis carries over."
      },
      {
        "q": "Do I need to report wallet transfers to the IRS?",
        "a": "Not as sales, but you need records to support basis and prove the receiving wallet is yours if audited."
      },
      {
        "q": "Are gas fees for transferring crypto deductible?",
        "a": "Fees to move your own assets are generally not deductible, though fees directly tied to buying or selling may affect basis or proceeds."
      },
      {
        "q": "Is bridging crypto to another chain taxable?",
        "a": "If the bridge swaps your token for a different representation, it may be a taxable exchange; analyze the specific bridge mechanics."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-internal-transfer-false-gains.html",
        "t": "Internal transfers and false gains",
        "d": "Preventing tax tools from treating internal transfers as sales."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "Bridge transfer cost basis",
        "d": "Tracking basis across chain bridges."
      },
      {
        "h": "/qa/crypto-portfolio-gas-fee-cost-basis.html",
        "t": "Gas fees and cost basis",
        "d": "How transaction fees affect basis and disposals."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-mining-income-self-employment",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "How is mining income taxed in the US, including self-employment tax?",
    "shortQ": "Mining cryptocurrency is generally treated as producing income at the fair market value of the coins when received, and that value becomes the cost basis for any later sale. If mining is a trade or business, which it usually is for active miners, the net earnings are subject to self-employment tax of 15.3 percent up to the Social Security wage base plus Medicare above it, and expenses like electricity and equipment depreciation may be deductible. Hobby mining has different, limited deduction rules.",
    "title": "US Mining Tax: Income and Self-Employment Tax | AutoCat",
    "desc": "US crypto mining rewards are income at fair market value when received, with basis equal to that value. Active miners pay self-employment tax and can deduct business expenses.",
    "keywords": "US crypto mining tax, Bitcoin mining self employment tax, mining income IRS, crypto mining expenses deduction, mining reward basis US",
    "lede": "Miners receive coins for validating blocks or providing hashrate. For US tax, the fair market value of the coins when received is gross income, and selling them later can produce capital gain or loss above that basis. Whether mining rises to a trade or business determines self-employment tax and deductions: active miners with regular operations, equipment and profit motive usually report business income on Schedule C or partnership/corporation returns.",
    "short": [
      {
        "b": "Rewards are income at fair market value.",
        "t": "Report coin value when received and use it as basis for later sales."
      },
      {
        "b": "Self-employment tax may apply.",
        "t": "Business mining net earnings face 15.3 percent SE tax plus Medicare above the cap."
      },
      {
        "b": "Business expenses can be deducted.",
        "t": "Electricity, hardware depreciation, pool fees and hosting may be deducted if business."
      }
    ],
    "blocks": [
      {
        "h": "Income recognition and basis",
        "p": [
          "Mining rewards are income when the miner gains control of the coins, generally when credited to the wallet or pool account. Value them at fair market value in USD at that time. Record every payout with date, amount, price and source. When you later sell the mined coins, your gain is sale proceeds minus the value already reported as income. If you mine as a hobby, income is still reported but deductions are limited under post-2017 rules."
        ],
        "code": {
          "lines": [
            "// mining payout record",
            "// date, coin, amount, usdPrice, usdIncome = amount * usdPrice",
            "// cost basis per coin = usdPrice at receipt",
            "// on sale: capital gain = proceeds - basis"
          ]
        }
      },
      {
        "h": "Self-employment tax and deductions",
        "p": [
          "Self-employment tax is 15.3 percent on net earnings up to the Social Security wage base, plus 2.9 percent Medicare above that (with an additional 0.9 percent for high earners). Business expenses reduce net earnings and income tax: electricity, internet, hosting, pool fees, hardware depreciation under applicable rules, repairs and insurance. Keep receipts, meter readings and records of personal versus business use."
        ],
        "table": {
          "head": [
            "Item",
            "Treatment for business miner"
          ],
          "rows": [
            [
              "Coin rewards",
              "Gross income at FMV when received"
            ],
            [
              "Electricity and hosting",
              "Deductible business expense"
            ],
            [
              "ASIC hardware",
              "Depreciable asset or expense under applicable rules"
            ],
            [
              "Pool fees",
              "Deductible business expense"
            ],
            [
              "Self-employment tax",
              "15.3 percent plus Medicare on net earnings"
            ],
            [
              "Home office or space",
              "May apply if qualifying business use"
            ]
          ]
        }
      },
      {
        "h": "Structures and other taxes",
        "p": [
          "Miners may operate as sole proprietors, partnerships, LLCs or corporations, each with different tax and self-employment treatment. Sales tax on equipment and local taxes may apply. If you mine as a hobby, income is other income and expenses are generally not deductible. Consult a tax professional for large operations, depreciation elections and changing energy costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Bitcoin mining income taxable in the US?",
        "a": "Yes. The fair market value of mined coins when received is gross income, and if mining is a business, net earnings are subject to self-employment tax."
      },
      {
        "q": "Do I pay tax twice on mined coins?",
        "a": "No. You pay income tax on the value when received, and later capital gains tax only on the appreciation above that basis."
      },
      {
        "q": "Can I deduct mining electricity and equipment?",
        "a": "If mining is a trade or business, those are generally deductible business expenses or depreciable equipment; hobby mining deductions are limited."
      },
      {
        "q": "What is the self-employment tax rate for miners?",
        "a": "15.3 percent on net earnings up to the Social Security wage base, plus 2.9 percent Medicare above it and an additional 0.9 percent for high earners."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-staking-revenue-ruling-2023-14.html",
        "t": "Staking reward income under Rev. Rul. 2023-14",
        "d": "Similar income-at-receipt treatment for staking."
      },
      {
        "h": "/qa/crypto-tax-korea-mining-income-tax.html",
        "t": "Korea mining income tax",
        "d": "How Korea treats mining as business or other income."
      },
      {
        "h": "/qa/crypto-mining-hashprice-joules-per-th.html",
        "t": "Mining economics and hashprice",
        "d": "Revenue and cost records for mining taxes."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-defi-lending-interest-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Is DeFi lending interest taxable in the US?",
    "shortQ": "Yes, interest and yield earned from lending crypto, including through DeFi protocols, is generally ordinary income when received or made available to you, valued at fair market value at that time. That value becomes your basis in the interest tokens. Providing liquidity, borrowing and liquidations can also create taxable dispositions when tokens are swapped or collateral is sold. Keep detailed records of every deposit, withdrawal, interest accrual and reward claim.",
    "title": "US DeFi Interest and Yield Tax | AutoCat",
    "desc": "DeFi lending interest is ordinary income when received or available, valued at fair market value and added to basis. LP rewards, swaps and liquidations can be taxable events too.",
    "keywords": "US DeFi tax, DeFi lending interest taxable, crypto interest income tax US, liquidity pool rewards tax, DeFi tax reporting 2026, crypto yield tax",
    "lede": "DeFi lending protocols pay interest or rewards to depositors, and liquidity pools pay trading fees. The IRS has not issued comprehensive DeFi guidance, but general tax principles apply: interest and rewards are generally ordinary income when received, and swaps or collateral sales are dispositions. Because DeFi activity happens on chain rather than at a reported broker, the taxpayer must reconstruct records and value everything in USD.",
    "short": [
      {
        "b": "Interest is ordinary income.",
        "t": "Lending yield is taxed when received or made available, at fair market value."
      },
      {
        "b": "Basis equals income value.",
        "t": "Interest tokens take a cost basis equal to the value reported as income."
      },
      {
        "b": "Swaps and liquidations are dispositions.",
        "t": "LP actions, token swaps and collateral sales can trigger capital gains."
      }
    ],
    "blocks": [
      {
        "h": "Common DeFi tax events",
        "p": [
          "Depositing crypto into a lending protocol is generally not a taxable sale if you retain the right to withdraw the same asset and receive a receipt token. Interest accrues as ordinary income when received or credited, and receipt tokens may need tracking. Providing liquidity to an AMM may involve swapping or depositing assets and receiving LP tokens, which can be a disposition; fees earned are income. Borrowing is not income, but liquidating collateral is a taxable sale."
        ],
        "table": {
          "head": [
            "DeFi action",
            "Likely US tax treatment"
          ],
          "rows": [
            [
              "Lend crypto, receive interest",
              "Interest ordinary income at receipt or accrual"
            ],
            [
              "Provide liquidity to AMM",
              "Deposit or LP token exchange may be a disposition"
            ],
            [
              "Earn LP trading fees",
              "Income when earned or claimed"
            ],
            [
              "Borrow against collateral",
              "Generally not a taxable event at borrowing"
            ],
            [
              "Liquidation of collateral",
              "Taxable disposition with gain or loss"
            ],
            [
              "Token swap in DeFi",
              "Taxable exchange"
            ]
          ]
        }
      },
      {
        "h": "Valuing and tracking DeFi income",
        "p": [
          "Interest can accrue every block, making per-block tracking impractical. Taxpayers typically record income when claimed, withdrawn or when a reasonable periodic method applies, using USD values at that time. Keep records from wallets and protocols, including transaction hashes and balances. Some tax software imports on-chain data to compute income and gains automatically."
        ]
      },
      {
        "h": "Business activity and reporting",
        "p": [
          "If DeFi activity is continuous and substantial, income could be self-employment income with additional tax and deductions. Lending platforms may issue 1099 forms for interest or rewards in some cases. Even without forms, all income and gains must be reported. Consult a tax adviser for large lending positions, concentrated liquidity positions or cross-chain activity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is DeFi interest taxable in the US?",
        "a": "Yes. Interest and yield from lending crypto is generally ordinary income when received or made available, valued at fair market value."
      },
      {
        "q": "Do I get a 1099 for DeFi interest?",
        "a": "Not always. Some centralized platforms issue forms, but DeFi protocols usually do not, so you must report income yourself."
      },
      {
        "q": "Is providing liquidity taxable?",
        "a": "Depositing into a pool may be treated as a disposition and LP fees are income, so analyze the specific protocol mechanics with a tax adviser."
      },
      {
        "q": "What happens tax-wise when my collateral is liquidated?",
        "a": "The liquidation is a sale of the collateral at the liquidation price, producing capital gain or loss compared with your basis."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lp-deposit-not-sale.html",
        "t": "LP deposit not a sale in trackers",
        "d": "Tracking liquidity deposits and withdrawals."
      },
      {
        "h": "/qa/crypto-tax-korea-defi-lending-tax.html",
        "t": "Korea DeFi lending tax outlook",
        "d": "Korea's pending DeFi tax rules."
      },
      {
        "h": "/qa/crypto-portfolio-lending-interest-tax.html",
        "t": "Lending interest tax tracking",
        "d": "Recording interest income and cost basis."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-margin-futures-1256",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "How are crypto futures taxed under Section 1256 in the US?",
    "shortQ": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256 contracts. They are marked to market at year-end and taxed 60 percent long-term and 40 percent short-term regardless of holding period, with gains and losses reported on Form 6781. Offshore or unregulated crypto perpetual contracts may not qualify for Section 1256 treatment and can be taxed under ordinary capital gain rules.",
    "title": "US Crypto Futures: Section 1256 60/40 Rule | AutoCat",
    "desc": "Regulated crypto futures like CME Bitcoin futures are Section 1256 contracts taxed 60% long-term and 40% short-term with year-end mark-to-market on Form 6781.",
    "keywords": "Section 1256 crypto futures, Bitcoin futures tax 60/40, crypto futures mark to market, Form 6781 crypto, CME bitcoin futures tax US, crypto perpetual tax US",
    "lede": "Section 1256 contracts are futures and options traded on regulated exchanges, such as commodity futures. Profits get favorable 60/40 tax treatment: 60 percent treated as long-term capital gain and 40 percent as short-term, regardless of how long you held the contract. Contracts held at year-end are marked to market as if sold at fair market value. Whether a crypto future is a Section 1256 contract depends on how and where it is traded and regulated.",
    "short": [
      {
        "b": "Regulated futures get 60/40.",
        "t": "CME Bitcoin and Ether futures are generally Section 1256 contracts."
      },
      {
        "b": "Year-end mark-to-market.",
        "t": "Open positions are treated as sold at fair market value on December 31."
      },
      {
        "b": "Offshore perpetuals may differ.",
        "t": "Unregulated platforms may not qualify for 1256 treatment; analyze carefully."
      }
    ],
    "blocks": [
      {
        "h": "How Section 1256 treatment works",
        "p": [
          "Section 1256 contracts include regulated futures contracts, foreign currency contracts and non-equity options traded on a qualified board or exchange. They are marked to market at year-end, so unrealized gains and losses become realized for tax purposes, with basis adjusted. Gain or loss is split 60 percent long-term and 40 percent short-term. Losses are subject to capital loss limitations and straddle rules may apply if you have offsetting positions."
        ],
        "table": {
          "head": [
            "Contract",
            "Likely treatment"
          ],
          "rows": [
            [
              "CME Bitcoin or Ether futures",
              "Section 1256 contract, 60/40 and mark-to-market"
            ],
            [
              "Regulated futures options",
              "Section 1256 if qualifying"
            ],
            [
              "Offshore crypto perpetual swaps",
              "Often not Section 1256; ordinary capital treatment may apply"
            ],
            [
              "Spot crypto",
              "Property, normal short or long-term capital gain rules"
            ],
            [
              "DeFi perpetual protocols",
              "Uncertain, not a regulated exchange"
            ]
          ]
        }
      },
      {
        "h": "Reporting",
        "p": [
          "Report Section 1256 gains and losses on Form 6781 and flow to Schedule D. Brokers may issue Form 1099-B or 1099-DA showing gains, including year-end mark-to-market. If a broker does not report, compute yourself from statements. Foreign futures and options held by US taxpayers are also Section 1256 contracts in many cases."
        ]
      },
      {
        "h": "Perpetuals and offshore platforms",
        "p": [
          "Crypto perpetual futures on offshore exchanges are not traded on a US regulated board and may not be Section 1256 contracts. They may be treated as capital transactions with short-term or long-term classification based on holding period, or as other income, and gain may be ordinary. Some offshore platforms issue no forms. Consult a tax adviser if you trade both regulated futures and offshore perpetuals."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are Bitcoin futures taxed 60/40 in the US?",
        "a": "Yes, CME Bitcoin futures are generally Section 1256 contracts taxed 60 percent long-term and 40 percent short-term, with year-end mark-to-market."
      },
      {
        "q": "What is the 60/40 rule for Section 1256?",
        "a": "Sixty percent of gain or loss is taxed as long-term capital gain and 40 percent as short-term, regardless of holding period."
      },
      {
        "q": "Are crypto perpetuals on offshore exchanges Section 1256 contracts?",
        "a": "Usually not, because they are not traded on a regulated US board; their tax treatment may follow ordinary capital gain rules."
      },
      {
        "q": "Where do I report Section 1256 gains?",
        "a": "Report Section 1256 gains and losses on Form 6781, which flows to Schedule D and then to your Form 1040 capital gains."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Reporting capital gains including futures results."
      },
      {
        "h": "/qa/crypto-tax-us-wash-sale-rule-crypto.html",
        "t": "Wash-sale rule and crypto",
        "d": "How derivatives interact with loss rules."
      },
      {
        "h": "/qa/crypto-tax-korea-futures-derivatives-tax.html",
        "t": "Korea crypto futures tax",
        "d": "Korea's unsettled treatment of crypto futures."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-specific-id-cost-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Can I use specific identification for crypto cost basis in the US?",
    "shortQ": "Yes. Under Rev. Rul. 2024-21, taxpayers may use specific identification of units of cryptocurrency to determine basis and holding period when selling part of a holding, rather than defaulting to FIFO, provided they specifically identify the units sold and keep supporting records from the time of the sale. This lets you choose high-basis or long-term lots. With broker Form 1099-DA reporting, you may need to adjust reported basis on Form 8949 to reflect your permitted method.",
    "title": "US Crypto Cost Basis: Specific Identification | AutoCat",
    "desc": "IRS Rev. Rul. 2024-21 permits specific identification of crypto units for basis and holding period with sufficient records. Choose lots by high basis or long-term holding and adjust reports.",
    "keywords": "specific identification crypto US, Rev. Rul. 2024-21, crypto cost basis specific ID, crypto FIFO or specific ID, choose tax lots crypto, Form 8949 basis adjustment specific ID",
    "lede": "When you buy the same cryptocurrency at different times and prices, how you choose which units you sold determines your gain, loss and holding period. The default is often FIFO, but the IRS ruled in Rev. Rul. 2024-21 that taxpayers can specifically identify the units sold or transferred, including units held in wallets and exchanges, if they identify them and maintain adequate records. This gives flexibility for tax-loss harvesting and long-term rate optimization.",
    "short": [
      {
        "b": "Specific ID is allowed.",
        "t": "You can choose which units were sold if you identify them and keep records."
      },
      {
        "b": "Benefits: high basis or long-term lots.",
        "t": "Select lots to minimize gain or qualify for long-term rates."
      },
      {
        "b": "Document the identification.",
        "t": "Keep lot records, cost, dates and evidence of the identification."
      }
    ],
    "blocks": [
      {
        "h": "How specific identification works",
        "p": [
          "You record which specific units are being sold before or at the time of the sale, including the number of units, acquisition date and cost basis. For digital assets, records can identify units by wallet or account and lot details. On later sales, you use the identified lots' basis and holding period. Some platforms offer lot selection tools, but the taxpayer is responsible for records. Specific ID lets you harvest losses with high-basis lots while keeping low-basis lots for later."
        ],
        "table": {
          "head": [
            "Method",
            "How lots are chosen"
          ],
          "rows": [
            [
              "FIFO",
              "Oldest acquired units sold first"
            ],
            [
              "LIFO",
              "Newest units sold first (if permitted by method choice)"
            ],
            [
              "Specific identification",
              "Taxpayer identifies specific lots with records"
            ],
            [
              "Average cost",
              "Not available for crypto in the US as a default method like mutual funds"
            ]
          ]
        }
      },
      {
        "h": "Interaction with 1099-DA and Form 8949",
        "p": [
          "Brokers may report sales using their default method or report basis only when known. If your permitted specific identification produces a different basis or holding period than the 1099-DA, report the sale on Form 8949 with your correct basis and the appropriate adjustment, keeping documentation of your identification. Some brokers allow setting the disposal method in account settings; otherwise you may need to adjust."
        ]
      },
      {
        "h": "Records that support the method",
        "p": [
          "Keep a lot ledger with purchase date, quantity, price, fees and wallet location. When selling, log the identification of units and supports such as platform confirmations or contemporaneous notes. Inconsistent or after-the-fact identification can be challenged on audit. A tax adviser can help design a defensible specific identification process, especially for DeFi and self-custody activity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can US taxpayers use specific identification for crypto?",
        "a": "Yes. Rev. Rul. 2024-21 allows specific identification of crypto units with adequate records, rather than being forced to FIFO."
      },
      {
        "q": "How does specific ID help with taxes?",
        "a": "It lets you sell high-basis lots to reduce gain or losses, or long-term lots for lower rates, while retaining other lots."
      },
      {
        "q": "What records do I need for specific identification?",
        "a": "A lot ledger with dates, quantities, basis, wallet locations and evidence of which units were identified as sold."
      },
      {
        "q": "What if my exchange reports FIFO on 1099-DA?",
        "a": "You may be able to adjust basis and holding period on Form 8949 under your permitted specific identification, with supporting records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Reporting sales and adjusting basis under specific identification."
      },
      {
        "h": "/qa/crypto-tax-us-wash-sale-rule-crypto.html",
        "t": "Wash-sale rule and crypto",
        "d": "How loss harvesting interacts with lot choices."
      },
      {
        "h": "/qa/crypto-portfolio-average-cost-vs-fifo.html",
        "t": "Average cost versus FIFO",
        "d": "How cost basis methods differ across tools and countries."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-charitable-donation-crypto",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "What tax deduction do I get for donating crypto in the US?",
    "shortQ": "Donating appreciated cryptocurrency held more than one year to a qualified charity generally lets you deduct its fair market value at the time of donation, up to 30 percent of your adjusted gross income, without paying capital gains tax on the appreciation. If held one year or less, the deduction is usually limited to your cost basis. Get a contemporaneous written acknowledgment from the charity and file Form 8283 for donations over $500, with an appraisal for certain larger gifts.",
    "title": "Donating Crypto: US Charitable Deduction Rules | AutoCat",
    "desc": "Donating long-held appreciated crypto to charity can yield a fair market value deduction up to 30% of AGI and avoid capital gains tax. Short-term gifts deduct basis; keep acknowledgments.",
    "keywords": "donate crypto tax deduction, charitable donation bitcoin US, Form 8283 crypto, crypto charity appraisal, appreciated crypto deduction 30 percent AGI",
    "lede": "Charitable giving is one of the most tax-efficient ways to dispose of appreciated cryptocurrency. If you have held the coin for more than one year and donate it directly to a 501(c)(3) charity, you generally avoid capital gains tax on the built-in gain and can deduct the full fair market value, subject to the 30 percent AGI limit for appreciated capital gain property. Donating after selling would trigger gains and leave less to give.",
    "short": [
      {
        "b": "Long-term crypto: deduct fair market value.",
        "t": "Appreciated crypto held over one year generally deducts FMV up to 30 percent of AGI."
      },
      {
        "b": "Short-term crypto: deduct basis.",
        "t": "Coins held one year or less usually give a basis deduction only."
      },
      {
        "b": "Paperwork required.",
        "t": "Written acknowledgment over $250, Form 8283 over $500 and appraisal rules for larger gifts."
      }
    ],
    "blocks": [
      {
        "h": "Rules for appreciated crypto",
        "p": [
          "For capital gain property held more than one year, the deduction is the fair market value on the date of the gift, subject to the 30 percent AGI limit for gifts to public charities, with a five-year carryforward for excess. Donating directly to a charity or donor-advised fund avoids capital gain. If the charity sells immediately, that does not change your deduction. Collectibles like NFTs may have different rules, and fees and holding periods matter."
        ],
        "table": {
          "head": [
            "Holding period",
            "Deduction",
            "AGI limit"
          ],
          "rows": [
            [
              "More than one year (capital gain property)",
              "Fair market value",
              "30 percent of AGI for public charity"
            ],
            [
              "One year or less",
              "Cost basis",
              "50 percent of AGI"
            ],
            [
              "Excess contribution",
              "Carry forward up to five years",
              "Subject to limits"
            ],
            [
              "NFT collectible",
              "Special collectible rules may apply",
              "Check with adviser"
            ]
          ]
        }
      },
      {
        "h": "Substantiation requirements",
        "p": [
          "For gifts of $250 or more, obtain a contemporaneous written acknowledgment from the charity describing the crypto and stating whether goods or services were provided. For noncash contributions over $500, file Form 8283 Section A with your return. For donations over $5,000, a qualified appraisal is generally required unless the property is publicly traded securities. Crypto that is actively traded may qualify for the publicly traded exception, but rules are technical; confirm with the charity and a tax adviser."
        ]
      },
      {
        "h": "Valuation and process",
        "p": [
          "Use a reputable exchange price at the donation time and record the transfer transaction, wallet address and charity receipt. Some charities accept crypto through donation platforms that sell it and provide receipts. Never claim a deduction for donating a token with no market value or for a transfer to a nonqualified entity. Keep all records for at least three to seven years depending on the situation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I pay capital gains tax when donating crypto to charity?",
        "a": "Not if you donate appreciated crypto directly to a qualified charity rather than selling it first; the charity can sell without triggering your gain."
      },
      {
        "q": "How much can I deduct for donating Bitcoin?",
        "a": "If held more than one year, fair market value up to 30 percent of AGI with five-year carryforward; if held one year or less, usually cost basis."
      },
      {
        "q": "What form do I need for crypto donations?",
        "a": "A written acknowledgment for $250 or more, Form 8283 for over $500, and an appraisal for certain donations over $5,000."
      },
      {
        "q": "Do NFTs get the same deduction?",
        "a": "NFTs may be collectibles with different deduction limitations; consult a tax adviser before claiming fair market value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-gift-tax-form-709.html",
        "t": "US gift tax Form 709",
        "d": "Gifts to individuals versus charitable deductions."
      },
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "NFT collectibles 28 percent rate",
        "d": "Special rules for collectible property."
      },
      {
        "h": "/qa/crypto-portfolio-year-end-snapshot.html",
        "t": "Year-end portfolio snapshot",
        "d": "Valuing holdings for charitable gifts and taxes."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-gift-tax-form-709",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Do I need Form 709 to gift crypto in the US?",
    "shortQ": "You must file Form 709 if you give crypto to another person and the gift's value exceeds the annual exclusion for that year, which has been $19,000 per recipient in recent years, or if the gift involves future interests or gift splitting. You may owe no gift tax because of the large lifetime exemption, but the return is still required to report the gift and use lifetime exemption. Crypto gifts carry over your cost basis to the recipient.",
    "title": "Gifting Crypto in the US: Form 709 Rules | AutoCat",
    "desc": "Gifting crypto above the $19,000 annual exclusion per recipient requires Form 709, though the lifetime exemption may mean no tax. Recipients take carryover basis for future sales.",
    "keywords": "Form 709 crypto, gift tax crypto US, annual exclusion 19000 crypto, gifting Bitcoin tax, carryover basis gift crypto, Form 709 due date",
    "lede": "Giving cryptocurrency to family or friends is a gift of property for US gift tax purposes. The annual gift tax exclusion allows each donor to give up to a set amount per recipient each year without gift tax or reporting. Above that, Form 709 is required and the gift uses the donor's lifetime exemption, which is currently large enough that few taxpayers pay gift tax. The recipient's future tax depends on the donor's basis.",
    "short": [
      {
        "b": "File Form 709 above the annual exclusion.",
        "t": "Recent annual exclusion is $19,000 per recipient per year, indexed for inflation."
      },
      {
        "b": "Lifetime exemption may cover it.",
        "t": "Gifts above the exclusion use lifetime exemption but usually owe no tax now."
      },
      {
        "b": "Recipient inherits your basis.",
        "t": "The donee takes carryover cost basis for future capital gains."
      }
    ],
    "blocks": [
      {
        "h": "When Form 709 is required",
        "p": [
          "File Form 709 if the total gifts to any one recipient exceed the annual exclusion in the year, if the gift is a gift of a future interest that does not qualify for the exclusion, or if you and your spouse elect to split gifts. The annual exclusion is inflation-adjusted and has been $19,000 in recent years. For crypto, value the gift at fair market value at the date of transfer. The return is due April 15 of the following year, with possible extension."
        ],
        "table": {
          "head": [
            "Item",
            "Detail"
          ],
          "rows": [
            [
              "Annual exclusion",
              "$19,000 per recipient in recent years, indexed"
            ],
            [
              "Filing threshold",
              "Gifts above exclusion, future interests or gift splitting"
            ],
            [
              "Lifetime exemption",
              "Large exemption, reduced by reportable gifts"
            ],
            [
              "Form and deadline",
              "Form 709 due April 15 following the gift year"
            ],
            [
              "Recipient basis",
              "Carryover basis from the donor"
            ]
          ]
        }
      },
      {
        "h": "Crypto-specific points",
        "p": [
          "Transfers between spouses who are US citizens qualify for the unlimited marital deduction and are not taxable gifts, while transfers to non-citizen spouses have a lower annual exclusion. Moving crypto to a joint account or giving someone access may raise gift issues depending on control. Transfers to trusts need careful analysis. Crypto assets may be harder to value if illiquid; document the valuation and transaction."
        ]
      },
      {
        "h": "Recipient's future tax",
        "p": [
          "A gift recipient generally takes the donor's cost basis and holding period for the gifted property. When the recipient later sells, they pay capital gain tax on the appreciation that occurred while the donor held the coin. If the asset is worth less than the donor's basis at the time of gift, special loss basis rules limit losses. Record the donor's purchase history and gift value for the recipient."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I need to file Form 709 if I give crypto to my child?",
        "a": "If the gift's fair market value exceeds the annual exclusion for the year, generally yes; recent exclusion is $19,000 per child per year."
      },
      {
        "q": "Will I owe gift tax on crypto gifts?",
        "a": "Usually no immediate tax because of the large lifetime exemption, but Form 709 is still required above the annual exclusion."
      },
      {
        "q": "What is my recipient's cost basis for gifted crypto?",
        "a": "Generally your carryover basis and holding period, so the recipient pays tax on appreciation when selling."
      },
      {
        "q": "Are gifts to a spouse taxable?",
        "a": "Gifts to a US citizen spouse qualify for the marital deduction; gifts to a non-citizen spouse have different limits and may require Form 709."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-charitable-donation-crypto.html",
        "t": "Charitable donation of crypto",
        "d": "Different deduction rules for gifts to qualified charities."
      },
      {
        "h": "/qa/crypto-tax-korea-gift-to-family-tax.html",
        "t": "Korea crypto gift tax",
        "d": "Gift tax treatment in Korea for comparison."
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "Record retention periods",
        "d": "Keeping gift and basis records for years."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-theft-loss-deduction",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Can I deduct crypto lost to a scam or hack in the US?",
    "shortQ": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses in federally declared disasters, and that limitation has continued. For crypto held as an investment, a theft or scam loss may sometimes be claimed as a capital loss, and Ponzi scheme victims have special safe harbor options, but you need strong documentation and usually professional advice. Theft of personal-use crypto is generally not deductible.",
    "title": "US Crypto Theft Loss: Casualty Deduction Rules | AutoCat",
    "desc": "Personal casualty theft loss deductions are generally limited to federally declared disasters after the 2017 tax law. Investment crypto theft may be a capital loss; keep police reports and records.",
    "keywords": "crypto theft loss deduction US, stolen crypto tax deduction, crypto scam tax loss, casualty loss crypto disaster, Ponzi scheme crypto safe harbor, hacked crypto tax",
    "lede": "People whose crypto is stolen by hackers, scammers or collapsed platforms often ask whether they can deduct the loss. After the Tax Cuts and Jobs Act, individual personal casualty and theft losses are deductible only if attributable to a federally declared disaster. Some thefts of investment property might be treated as capital losses outside that rule, or fit special safe harbors for Ponzi schemes, but the rules are narrow and facts matter. Documentation and advice are important.",
    "short": [
      {
        "b": "Personal casualty loss is limited.",
        "t": "Theft or casualty deductions generally apply only to federally declared disasters."
      },
      {
        "b": "Investment theft may be capital.",
        "t": "If held for investment, the loss may be a capital loss with limitations."
      },
      {
        "b": "Document everything.",
        "t": "Police report, transaction evidence, date discovered and communications support any claim."
      }
    ],
    "blocks": [
      {
        "h": "Why the deduction is hard",
        "p": [
          "Section 165 historically allowed personal casualty and theft losses, but TCJA limited them to losses from federally declared disasters for individuals. The limitation has been extended. A hack or scam is generally not a disaster, so personal-use crypto losses usually give no deduction. Investment property losses are analyzed differently, and a theft of investment property may produce a capital loss under rules for theft of property held for profit, but claiming it requires proof of basis, ownership, date of theft and that the property is worth nothing."
        ],
        "table": {
          "head": [
            "Situation",
            "Possible treatment"
          ],
          "rows": [
            [
              "Personal crypto hacked",
              "No casualty deduction unless federally declared disaster"
            ],
            [
              "Investment crypto stolen",
              "Possible capital loss, subject to limits and proof"
            ],
            [
              "Ponzi scheme loss",
              "Special safe harbor may apply if criteria met"
            ],
            [
              "Fraudulent exchange collapse",
              "Analyze as investment loss or capital loss"
            ],
            [
              "Scam token purchase",
              "Loss realized when sold or worthless; not automatic"
            ]
          ]
        }
      },
      {
        "h": "Ponzi safe harbor and worthlessness",
        "p": [
          "Revenue Procedure 2009-20 provides a safe harbor for qualified investors in Ponzi schemes, allowing a theft loss deduction based on a percentage of net loss, with a criminal complaint requirement. Crypto Ponzi cases may fit if the requirements are met. For worthless assets, a capital loss may be claimed in the year the asset becomes completely worthless, which requires evidence. These areas are complex, so consult a tax adviser."
        ]
      },
      {
        "h": "Records to keep",
        "p": [
          "File a police report and gather transaction hashes, account statements, messages, platform notices and law enforcement contacts. Record the date you discovered the loss and the original acquisition cost and dates. If the loss is claimed as a capital loss, report it consistently and explain the nature. Do not claim a deduction for a drop in price of a crypto you still hold; unrealized losses are not deductible."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I deduct crypto stolen in a hack in the US?",
        "a": "Generally not as a personal casualty or theft loss after the 2017 restrictions, except for federally declared disasters; an investment loss might be claimed as a capital loss with advice."
      },
      {
        "q": "What is the Ponzi scheme safe harbor?",
        "a": "Revenue Procedure 2009-20 allows qualified Ponzi scheme investors to compute a theft loss deduction under specific conditions, including a criminal complaint."
      },
      {
        "q": "Is a scam token worthless?",
        "a": "Only if it becomes completely worthless; until then, losses are generally recognized on sale or a worthless security determination."
      },
      {
        "q": "What records do I need for a crypto theft claim?",
        "a": "Police report, transaction and wallet evidence, written communications and proof of original cost and date."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lost-wallet-funds.html",
        "t": "Lost wallet funds records",
        "d": "Documenting lost or inaccessible crypto."
      },
      {
        "h": "/qa/crypto-portfolio-scam-rug-loss-record.html",
        "t": "Recording scam and rug pull losses",
        "d": "Keeping evidence for potential claims."
      },
      {
        "h": "/qa/crypto-tax-us-estimated-tax-penalty.html",
        "t": "Estimated tax penalties",
        "d": "Adjusting tax planning after major gains or losses."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-estimated-tax-penalty",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Why do I owe an estimated tax penalty on crypto gains?",
    "shortQ": "The US tax system requires you to pay tax throughout the year through withholding or quarterly estimated payments, and if you pay too little you may owe an underpayment penalty on Form 2210. Large crypto sales late in the year or without withholding often cause this. You can avoid it by making estimated payments, increasing withholding, or using the annualized income method on Form 2210 if your income was concentrated in a later period. Safe harbors depend on prior-year tax and AGI.",
    "title": "Crypto Gains and US Estimated Tax Penalties | AutoCat",
    "desc": "Large crypto gains can trigger estimated tax underpayment penalties if quarterly payments or withholding are insufficient. Safe harbors and Form 2210 annualized income can reduce or avoid it.",
    "keywords": "crypto estimated tax penalty, Form 2210 crypto, underpayment penalty crypto gains, quarterly estimated tax bitcoin, safe harbor 110 percent prior year, annualized income installment method",
    "lede": "Unlike employees whose salary withholding covers tax automatically, crypto investors with large realized gains may have no withholding and owe tax months later. The IRS charges a penalty when required estimated payments are underpaid, effectively interest from the due date of each installment. Knowing the safe harbor and annualized income rules helps investors avoid unexpected penalties, especially when gains are lumpy.",
    "short": [
      {
        "b": "Pay tax through the year.",
        "t": "Quarterly estimates or withholding must cover enough tax or a penalty applies."
      },
      {
        "b": "Safe harbors exist.",
        "t": "Pay at least 90 percent of current-year tax or 100 percent of prior-year tax (110 percent for high AGI)."
      },
      {
        "b": "Lumpy income: use Form 2210.",
        "t": "Annualized income installment method can match payments to when gains occurred."
      }
    ],
    "blocks": [
      {
        "h": "Safe harbors and penalty computation",
        "p": [
          "You can avoid the underpayment penalty if your withholding plus timely estimated payments equal at least 90 percent of the tax shown on the current year return, or 100 percent of the prior year tax if your prior-year AGI was $150,000 or less, or 110 percent if higher. Payments are due quarterly on April 15, June 15, September 15 and January 15. The penalty is computed on Form 2210 as interest-like charges for each underpaid installment."
        ],
        "table": {
          "head": [
            "Safe harbor",
            "Requirement"
          ],
          "rows": [
            [
              "Current-year method",
              "Pay at least 90 percent of current-year tax"
            ],
            [
              "Prior-year method",
              "Pay 100 percent of prior-year tax"
            ],
            [
              "High-income prior-year",
              "Pay 110 percent of prior-year tax if prior AGI over $150,000"
            ],
            [
              "Withholding timing",
              "Withholding counts proportionally through the year"
            ],
            [
              "Annualized method",
              "Form 2210 Schedule AI matches income timing"
            ]
          ]
        }
      },
      {
        "h": "Handling late-year crypto gains",
        "p": [
          "If you sold crypto in December and had no withholding, the fourth-quarter installment due January 15 may still allow time to pay before the return. If you realized a large gain late and missed estimates, Form 2210 Schedule AI may reduce the penalty by annualizing income by quarter. Withholding from retirement distributions or additional salary withholding late in the year can also help because withholding is treated as paid ratably."
        ]
      },
      {
        "h": "Planning and pitfalls",
        "p": [
          "Monitor realized gains during the year, not just at filing, and set aside tax or make estimated payments. Remember state estimated taxes may also apply. If you have big gains in early 2026, paying by the quarterly deadline matters. Consult a tax adviser about safe harbor elections and year-end planning, including charitable donations and tax-loss harvesting."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I owe a penalty on crypto gains when I pay my tax bill in April?",
        "a": "The US requires tax payments throughout the year; if you underpay quarterly estimated tax or withholding, a Form 2210 underpayment penalty applies."
      },
      {
        "q": "What are the estimated tax safe harbors?",
        "a": "Pay at least 90 percent of current-year tax, or 100 percent of prior-year tax (110 percent if prior AGI was over $150,000)."
      },
      {
        "q": "Can I reduce the penalty for a big sale late in the year?",
        "a": "Yes, using Form 2210 Schedule AI annualized income if the gain occurred in a later quarter, and making timely fourth-quarter payment."
      },
      {
        "q": "Does withholding count even if it happens late?",
        "a": "Yes, withholding is treated as paid ratably throughout the year, which can help cover earlier underpayment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Reporting the gains that drive estimated tax."
      },
      {
        "h": "/qa/crypto-portfolio-realized-vs-unrealized-pnl.html",
        "t": "Realized versus unrealized PnL",
        "d": "Tracking realized gains during the year for tax payments."
      },
      {
        "h": "/qa/crypto-portfolio-year-end-snapshot.html",
        "t": "Year-end portfolio snapshot",
        "d": "Planning harvests and estimates before year-end."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-crypto-ira-prohibited",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Can I hold crypto in an IRA, and which transactions are prohibited?",
    "shortQ": "Yes, cryptocurrency can be held in a self-directed IRA through a qualified custodian, but the IRA must own it in custody and you cannot use it for personal benefit. Prohibited transactions include buying crypto from yourself or disqualified persons, selling IRA assets to family, using IRA crypto as collateral, paying personal expenses or taking direct control of the keys. A prohibited transaction can disqualify the IRA, making the account taxable and subject to penalties if you are under 59 and a half.",
    "title": "Crypto in a US IRA: Prohibited Transactions | AutoCat",
    "desc": "Crypto can be held in a self-directed IRA through a custodian, but prohibited transactions like self-dealing, borrowing, personal use or holding keys yourself can disqualify the IRA.",
    "keywords": "crypto IRA prohibited transactions, self-directed IRA bitcoin, crypto IRA custodian keys, IRA prohibited transaction penalty, bitcoin IRA rules US",
    "lede": "Self-directed IRAs allow alternative assets, and many custodians hold digital assets. The tax benefit is avoiding tax on gains inside the IRA until distribution, but strict rules apply. The IRA is a trust for your retirement benefit, not your personal wallet. The IRS prohibits transactions between you and the IRA, and the custodian must maintain control of the assets. Violations can trigger loss of tax-exempt status and penalties.",
    "short": [
      {
        "b": "Custodian must hold the crypto.",
        "t": "Self-custody keys in your own hands can be treated as a prohibited distribution."
      },
      {
        "b": "No self-dealing.",
        "t": "You cannot buy, sell or lend between your IRA and yourself or disqualified family."
      },
      {
        "b": "No personal use or collateral.",
        "t": "Pledging IRA crypto or using it for personal benefit is prohibited."
      }
    ],
    "blocks": [
      {
        "h": "Prohibited transactions",
        "p": [
          "Section 4975 prohibits direct and indirect transactions between an IRA and a disqualified person, including the account owner, family members and entities they control. Examples include selling personal crypto to the IRA, buying IRA crypto for yourself, borrowing from the IRA, pledging IRA assets as collateral, receiving unreasonable compensation and using IRA property for personal benefit. The IRS also expects the IRA custodian and trustee to control the assets, not the investor."
        ],
        "table": {
          "head": [
            "Action",
            "Status"
          ],
          "rows": [
            [
              "Buying crypto with IRA funds through a custodian",
              "Permitted"
            ],
            [
              "Selling personal coins to your IRA",
              "Prohibited self-dealing"
            ],
            [
              "Holding IRA seed phrase yourself",
              "Risk of prohibited transaction or distribution"
            ],
            [
              "Using IRA crypto as loan collateral",
              "Prohibited"
            ],
            [
              "Buying crypto for IRA from your child's business",
              "Prohibited disqualified person transaction"
            ],
            [
              "Trading regular assets inside an IRA account",
              "Permitted within custodian rules"
            ]
          ]
        }
      },
      {
        "h": "Consequences of a prohibited transaction",
        "p": [
          "A prohibited transaction generally disqualifies the IRA, causing the account to be treated as distributed, so the full value becomes taxable income and an additional 10 percent early distribution penalty may apply if you are under age 59 and a half. There may also be excise taxes on disqualified persons. These consequences are severe and hard to undo, so get advice before doing anything unusual with a crypto IRA."
        ]
      },
      {
        "h": "Practical setup",
        "p": [
          "Use a reputable self-directed IRA custodian that manages digital asset custody properly, with clear fee schedules and insurance or security policies. Remember distribution rules: funds remain taxable when withdrawn in retirement, and required minimum distributions apply. Some custodians offer in-kind distribution of crypto, which may have tax implications. Keep records of every contribution, purchase, sale and fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I hold Bitcoin in an IRA?",
        "a": "Yes, through a self-directed IRA with a qualified custodian that holds the digital assets."
      },
      {
        "q": "Can I hold my own keys for crypto in an IRA?",
        "a": "Generally no. The IRA custodian must maintain custody; taking personal control of keys can be a prohibited transaction or distribution."
      },
      {
        "q": "What happens if I do a prohibited transaction in a crypto IRA?",
        "a": "The IRA can lose tax-exempt status and be treated as distributed, creating taxable income and possible early distribution penalties."
      },
      {
        "q": "Can I use IRA crypto as collateral for a loan?",
        "a": "No. Pledging IRA assets as collateral is a prohibited transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Crypto theft loss deduction",
        "d": "Losses on assets held in or outside retirement accounts."
      },
      {
        "h": "/qa/crypto-tax-us-estimated-tax-penalty.html",
        "t": "Estimated tax and crypto gains",
        "d": "Tax planning around distributions and gains."
      },
      {
        "h": "/qa/crypto-tax-us-charitable-donation-crypto.html",
        "t": "Charitable donations of crypto",
        "d": "Qualified charitable distributions and IRA rules."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-state-tax-new-york",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "Do US states tax crypto separately, like New York?",
    "shortQ": "Yes. Most states with income tax tax crypto gains as ordinary income or capital gains under state rules, and state rules differ widely. New York taxes capital gains, including crypto, as ordinary income at state rates up to 10.9 percent plus New York City tax if applicable, and regulates virtual currency businesses with BitLicense. Some states have no income tax at all, while others like Washington impose a capital gains excise tax. Check the state where you are resident and any state where you do business.",
    "title": "US State Crypto Tax: New York and Others | AutoCat",
    "desc": "States tax crypto differently: New York taxes capital gains as ordinary income up to 10.9% plus NYC tax and requires BitLicense for businesses; some states have no income tax.",
    "keywords": "New York crypto tax, state crypto gains tax, NY capital gains rate crypto, BitLicense, US state virtual currency tax, Washington capital gains tax crypto",
    "lede": "Federal tax rules are only part of the US crypto tax picture. States set their own income, corporate and transaction rules, and residency determines which state taxes your gains. New York, for example, treats capital gains as ordinary income at its graduated rates, making the combined federal, state and New York City tax significant for high earners. Other states are more favorable or impose their own excise taxes.",
    "short": [
      {
        "b": "States set their own rules.",
        "t": "Resident states tax crypto gains, with different rates and whether capital gains get preferential treatment."
      },
      {
        "b": "New York taxes gains as ordinary income.",
        "t": "New York state rates reach 10.9 percent, plus New York City tax if you live there."
      },
      {
        "b": "Business and transaction taxes vary.",
        "t": "Some states regulate or tax crypto businesses with licenses or excise taxes."
      }
    ],
    "blocks": [
      {
        "h": "New York specifics",
        "p": [
          "New York does not have a separate capital gains tax rate, so crypto capital gains are included in state taxable income and taxed at ordinary rates. Sales inside New York City are covered by an additional city rate for NYC residents. New York also requires virtual currency business activity to hold a BitLicense, and imposes reporting on certain virtual currency businesses. State estimated tax payments may be needed separately from federal."
        ],
        "table": {
          "head": [
            "Jurisdiction",
            "Tax approach"
          ],
          "rows": [
            [
              "New York State",
              "Capital gains taxed as ordinary income, top rate about 10.9 percent"
            ],
            [
              "New York City",
              "Additional city income tax for residents"
            ],
            [
              "No-income-tax states",
              "No state tax on crypto gains (e.g. Texas, Florida, Nevada)"
            ],
            [
              "Washington",
              "Separate capital gains excise tax on certain long-term gains"
            ],
            [
              "Other states",
              "Most follow federal income starting point with adjustments"
            ]
          ]
        }
      },
      {
        "h": "State compliance and residency",
        "p": [
          "State residency rules determine who taxes your gains, and moves between states require allocation and part-year returns. Some states question the sourcing of crypto trades on remote exchanges. States also impose sales and use tax or licensing on certain crypto businesses, and some require reporting on annual returns asking about digital assets. Keep state-specific records and review the rules where you live and work."
        ]
      },
      {
        "h": "Planning and filing",
        "p": [
          "Include state tax in estimated payment calculations and consider state-specific treatment in year-end planning. High-tax cities and states combined with federal rates can take a large share of gains. A tax adviser can model federal, state and local liability and advise on residency and business structuring, especially for trading businesses or large holdings."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does New York tax crypto differently from stocks?",
        "a": "New York taxes crypto capital gains as ordinary income at state rates, without a separate preferential capital gains rate."
      },
      {
        "q": "What is the New York crypto tax rate?",
        "a": "New York State income tax rates reach about 10.9 percent for high earners, plus New York City tax for city residents."
      },
      {
        "q": "Do all US states tax crypto gains?",
        "a": "No. States with no income tax generally do not tax crypto gains, though some like Washington have a separate capital gains tax."
      },
      {
        "q": "What is a BitLicense?",
        "a": "A New York state license required to conduct virtual currency business activity involving New York residents."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "1099-DA federal reporting",
        "d": "The federal form that feeds state returns."
      },
      {
        "h": "/qa/crypto-tax-us-estimated-tax-penalty.html",
        "t": "Estimated tax penalties",
        "d": "Federal and state estimated payment rules."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Federal reporting starting point for state gains."
      }
    ]
  },
  {
    "slug": "crypto-tax-uk-cgt-rate-allowance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · UK",
    "question": "What CGT rate and annual allowance apply to UK crypto gains?",
    "shortQ": "HMRC treats crypto as a chargeable asset for capital gains tax. For 2025/26, the annual exempt amount is £3,000, and capital gains above that are taxed at 18 percent for basic-rate taxpayers and 24 percent for higher or additional-rate taxpayers on most assets including crypto. You need to report disposals on a Self Assessment return if total proceeds exceed £50,000 or gains exceed the annual exempt amount, even if no tax is due.",
    "title": "UK Crypto CGT: Rates and Annual Exempt Amount | AutoCat",
    "desc": "UK crypto gains above the £3,000 annual exempt amount are taxed at 18% basic or 24% higher rate CGT in 2025/26. Report if proceeds exceed £50,000 or gains exceed allowance.",
    "keywords": "UK crypto CGT, crypto capital gains tax rate UK, HMRC crypto annual allowance, 18 24 percent CGT crypto, UK crypto tax reporting threshold, CGT allowance 3000",
    "lede": "HMRC taxes profits from disposing of cryptocurrency as capital gains. A disposal includes selling crypto for pounds, exchanging one token for another, using crypto for goods or services and gifting, with limited exemptions. The UK has a relatively low annual exempt amount, so many crypto holders exceed it quickly. Rates depend on your income tax band because gains are added to income to determine the band.",
    "short": [
      {
        "b": "Annual exempt amount £3,000.",
        "t": "Gains below the annual exempt amount are tax-free; the allowance applies per individual."
      },
      {
        "b": "Rates: 18 or 24 percent.",
        "t": "Basic rate 18 percent, higher and additional rate 24 percent for crypto."
      },
      {
        "b": "Reporting thresholds.",
        "t": "Register and file if proceeds exceed £50,000 or gains exceed the annual allowance."
      }
    ],
    "blocks": [
      {
        "h": "Rates and how they apply",
        "p": [
          "Crypto is not treated as a collectible like stamp duty or some wine, and not as residential property, so it falls in the main capital gains rates: 18 percent to the extent gains fall within the basic rate band, and 24 percent above that. The rate band depends on taxable income plus gains. The annual exempt amount is £3,000 for 2025/26. Losses can be offset against gains in the same year, with excess carried forward if reported."
        ],
        "table": {
          "head": [
            "Item",
            "2025/26 rule"
          ],
          "rows": [
            [
              "Annual exempt amount",
              "£3,000"
            ],
            [
              "Basic rate CGT",
              "18 percent"
            ],
            [
              "Higher and additional rate CGT",
              "24 percent"
            ],
            [
              "Reporting threshold",
              "Proceeds over £50,000 or gains over £3,000"
            ],
            [
              "Losses",
              "Same-year offset, carry forward if claimed"
            ]
          ]
        }
      },
      {
        "h": "What counts as a disposal",
        "p": [
          "Selling crypto for currency, swapping one cryptocurrency for another, spending crypto on goods or services, and gifting crypto are disposals. Gifts to spouses or civil partners are generally treated as no gain no loss, and gifts to charity may be exempt. Moving crypto between your own wallets is not a disposal. Fees paid as part of buying and selling are allowable costs. Buying with crypto counts as a disposal of the crypto used."
        ]
      },
      {
        "h": "Reporting and payment",
        "p": [
          "If your total disposal proceeds exceed four times the annual exempt amount, currently £50,000, or your gains exceed the allowance, you must report and pay CGT through Self Assessment, even if no tax is due. Register by 5 October after the tax year if not already in Self Assessment. Payment is due by 31 January following the end of the tax year, with payments on account possible. Keep records of every transaction and valuation in pounds."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the UK CGT allowance for crypto in 2025/26?",
        "a": "The annual exempt amount is £3,000 for capital gains, including crypto."
      },
      {
        "q": "What CGT rate applies to crypto in the UK?",
        "a": "18 percent for basic-rate taxpayers and 24 percent for higher or additional-rate taxpayers on crypto gains above the allowance."
      },
      {
        "q": "When must I report crypto gains to HMRC?",
        "a": "If your total proceeds exceed £50,000 or gains exceed the annual exempt amount, report through Self Assessment."
      },
      {
        "q": "Is swapping one crypto for another a disposal in the UK?",
        "a": "Yes. Exchanging one cryptocurrency for another is a disposal for UK CGT purposes, just like selling for pounds, and requires a capital gains computation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "HMRC crypto pooling",
        "d": "How cost basis is calculated under UK rules."
      },
      {
        "h": "/qa/crypto-tax-uk-bed-and-breakfast-30-days.html",
        "t": "UK 30-day bed and breakfast rule",
        "d": "How repurchases within 30 days are matched for CGT."
      },
      {
        "h": "/qa/crypto-tax-uk-staking-rewards-income.html",
        "t": "UK staking rewards as income",
        "d": "How staking rewards are taxed on receipt before CGT."
      }
    ]
  },
  {
    "slug": "crypto-tax-uk-bed-and-breakfast-30-days",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · UK",
    "question": "How does the UK 30-day bed and breakfast rule affect crypto CGT?",
    "shortQ": "HMRC applies share matching rules to crypto. When you dispose of crypto, it first matches with any units acquired on the same day, then with units acquired in the next 30 days (the bed and breakfast rule), and only then with the main pool of holdings. So if you sell and buy back within 30 days, the disposal is matched to the repurchase cost, and gains or losses are calculated against that repurchase, not the pooled average cost.",
    "title": "UK Crypto 30-Day Share Matching Rule | AutoCat",
    "desc": "HMRC's 30-day bed and breakfast rule matches crypto disposals with acquisitions in the following 30 days before the main pool, preventing quick sell-and-rebuy basis manipulation.",
    "keywords": "UK 30 day bed and breakfast rule crypto, HMRC crypto share matching, bed and breakfasting crypto, UK crypto 30 day rule, same day 30 day pool order",
    "lede": "The UK applies the same share identification rules to crypto as to shares. The order of matching matters because it determines which cost is set against sale proceeds. Same-day acquisitions are matched first, then acquisitions within the next 30 days, and finally the Section 104 pool. The 30-day rule is designed to stop bed-and-breakfast transactions that crystallize gains or losses while keeping the underlying holding.",
    "short": [
      {
        "b": "Matching order matters.",
        "t": "HMRC matches same-day first, then the next 30 days, then the main pool for cost basis."
      },
      {
        "b": "Sell and rebuy within 30 days.",
        "t": "The sale is matched to the repurchase cost, not the pooled cost."
      },
      {
        "b": "Plan disposals carefully.",
        "t": "Waiting over 30 days before repurchasing restores pool matching."
      }
    ],
    "blocks": [
      {
        "h": "The three-step matching order",
        "p": [
          "For CGT, disposals of crypto are matched: first with acquisitions of the same token on the same day, then with acquisitions in the following 30 days, taking earlier acquisitions first, and then with the Section 104 holding pool. Any remaining acquisitions after matching go into the pool. If you sell BTC and buy it back the next day, the disposal is matched to that next-day purchase, so a loss harvest based on high pool cost may not work as expected."
        ],
        "table": {
          "head": [
            "Step",
            "Matched with"
          ],
          "rows": [
            [
              "1",
              "Acquisitions on the same day"
            ],
            [
              "2",
              "Acquisitions in the next 30 days"
            ],
            [
              "3",
              "The Section 104 pool of remaining holdings"
            ],
            [
              "Additional",
              "Unmatched acquisitions go into the pool"
            ]
          ]
        }
      },
      {
        "h": "Practical implications",
        "p": [
          "Bed and breakfasting to realize gains at a lower rate (for example before a rate increase) works only if the repurchase occurs after 30 days, otherwise the sale is matched to the repurchase. For loss harvesting, the same rule can prevent locking in a loss while retaining exposure through a quick rebuy. Investors may use different assets or wait out the 30-day period if they want pool matching, but should stay within their investment policy."
        ]
      },
      {
        "h": "Record-keeping",
        "p": [
          "Keep daily transaction records with dates, quantities and costs so you can apply the matching order. Many UK crypto tax tools automate the same-day and 30-day matching. If you have multiple wallets, transactions are aggregated by asset and day regardless of wallet. Review disposals around the tax year end and before any rate changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the UK 30-day bed and breakfast rule for crypto?",
        "a": "Disposals are matched with acquisitions of the same token in the next 30 days before matching against the main holding pool."
      },
      {
        "q": "Can I sell crypto and buy it back the next day to harvest a loss in the UK?",
        "a": "Under HMRC rules the sale is matched to the repurchase, so the loss may not be recognized as intended."
      },
      {
        "q": "Does the 30-day rule apply across different wallets?",
        "a": "Yes. Matching is by asset and date across your holdings, not per wallet."
      },
      {
        "q": "How do I avoid 30-day matching?",
        "a": "Wait more than 30 days before repurchasing the same asset, or use a different asset if suitable for your strategy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "HMRC crypto pooling",
        "d": "The Section 104 pool behind the matching order."
      },
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "UK CGT rates and allowance",
        "d": "Rates and reporting thresholds for crypto gains."
      },
      {
        "h": "/qa/crypto-tax-us-wash-sale-rule-crypto.html",
        "t": "US wash-sale rule and crypto",
        "d": "A similar concept in the US that currently does not apply to crypto."
      }
    ]
  },
  {
    "slug": "crypto-tax-uk-pooling-cost-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · UK",
    "question": "How does HMRC's pooled cost basis work for crypto?",
    "shortQ": "HMRC treats all units of the same cryptocurrency as a single Section 104 pool. Each acquisition adds its allowable cost to the pool, including fees, and each disposal removes a proportionate share of the pool cost based on units sold. Same-day and next-30-day matching rules take priority over the pool. The gain is sale proceeds minus the pool cost of the units disposed of, minus allowable selling costs.",
    "title": "HMRC Crypto Pooling: How Cost Basis Is Averaged | AutoCat",
    "desc": "HMRC pools all units of the same crypto in a Section 104 pool with average cost. Acquisitions add cost, disposals remove a proportionate share, after same-day and 30-day matching.",
    "keywords": "HMRC crypto pooling, Section 104 pool crypto, UK crypto cost basis average, crypto pooling calculation HMRC, allowable cost crypto UK",
    "lede": "The UK does not use specific identification of individual coins for individuals. Instead, all units of the same cryptocurrency are pooled. The total allowable cost is divided by total units to give an average cost, and each sale takes the average cost of the units sold. This simplifies record keeping but means you cannot cherry-pick high or low cost lots. Same-day and 30-day matching apply before the pool.",
    "short": [
      {
        "b": "One pool per cryptocurrency.",
        "t": "All units of the same token are pooled with total allowable cost."
      },
      {
        "b": "Average cost applies.",
        "t": "Each disposal uses a proportionate share of the pool's cost at that time."
      },
      {
        "b": "Matching rules come first.",
        "t": "Same-day and 30-day acquisitions are matched before the pool."
      }
    ],
    "blocks": [
      {
        "h": "Pool mechanics",
        "p": [
          "Start with the initial purchase cost plus allowable fees in the pool. When you buy more, add the cost and fees to the pool cost and units. When you sell, calculate the pool cost per unit and multiply by units sold for the allowable cost, then reduce both units and pool cost by that amount. The pool continues with remaining units and cost. If you later buy back after 30 days, the repurchase goes into the pool."
        ],
        "code": {
          "lines": [
            "// simplified Section 104 pool example",
            "// buy 1 BTC for 20,000 -> pool units 1, cost 20,000, avg 20,000",
            "// buy 1 BTC for 30,000 -> pool units 2, cost 50,000, avg 25,000",
            "// sell 1 BTC for 32,000 -> allowable cost 25,000, gain 7,000",
            "// remaining pool units 1, cost 25,000"
          ]
        }
      },
      {
        "h": "What is included in allowable cost",
        "p": [
          "Purchase price and directly related acquisition fees, including exchange commission and network fees, can be included in cost. Selling fees reduce proceeds. Costs that are not wholly and exclusively for the acquisition or disposal are not allowed. Keep accurate records of fees because they affect the pool and gains. Different crypto assets have separate pools even if both trade against GBP."
        ]
      },
      {
        "h": "Reporting and tools",
        "p": [
          "Compute gains in pounds using exchange rates at transaction dates. Use UK crypto tax software that implements HMRC matching and pooling. Report on Self Assessment if required, with totals from all disposals. Keep records for at least five years after the 31 January filing deadline."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the UK use FIFO for crypto?",
        "a": "No. Individuals use the Section 104 pool with average cost, subject first to same-day and 30-day matching rules."
      },
      {
        "q": "How do I calculate the pool cost on a crypto sale?",
        "a": "Divide the pool's total allowable cost by total units to get the average cost, then multiply by units sold."
      },
      {
        "q": "Can I choose which crypto units to sell in the UK?",
        "a": "No. Units of the same token are pooled, so specific identification of individual coins generally does not apply."
      },
      {
        "q": "Are exchange fees included in the pool?",
        "a": "Direct acquisition fees can be added to the pool cost and selling fees reduce proceeds, subject to HMRC rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-bed-and-breakfast-30-days.html",
        "t": "UK 30-day matching rule",
        "d": "How matching applies before the pool."
      },
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "UK crypto CGT rates and allowance",
        "d": "Tax rates and reporting thresholds."
      },
      {
        "h": "/qa/crypto-portfolio-average-cost-vs-fifo.html",
        "t": "Average cost versus FIFO",
        "d": "Comparing UK pooling with other methods."
      }
    ]
  },
  {
    "slug": "crypto-tax-japan-miscellaneous-income-rate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Japan",
    "question": "How is crypto taxed in Japan today, and why is it called miscellaneous income?",
    "shortQ": "Japan classifies crypto trading and disposal gains as miscellaneous income (雑所得), not capital gains. Profits are added to other income and taxed at progressive national rates from 5 to 45 percent plus a 2.1 percent reconstruction surtax and 10 percent local inhabitant tax, so the top combined rate is about 55 percent. Losses can offset other miscellaneous income in the same year but cannot be carried forward, and crypto-to-crypto swaps are taxable. A reform to 20 percent separate taxation is planned for 2028.",
    "title": "Japan Crypto Tax: Miscellaneous Income Rates | AutoCat",
    "desc": "Japan taxes crypto gains as miscellaneous income at progressive rates up to about 55% combined, with no loss carryforward. Crypto swaps are taxable; a 2028 reform plans 20% separate tax.",
    "keywords": "Japan crypto tax, 雑所得 暗号資産, Japan cryptocurrency tax rate, misc income crypto Japan, Japan crypto tax 2028 reform, crypto tax Japan progressive",
    "lede": "Japan's National Tax Agency treats gains from selling or exchanging crypto as miscellaneous income rather than capital gains. That means profits are aggregated with other miscellaneous income and taxed at progressive rates, with no preferential holding period. Because rates can reach about 55 percent including local taxes, many Japanese investors and the industry have pushed for separate taxation, and a 2028 reform is planned to move crypto to a 20 percent separate rate.",
    "short": [
      {
        "b": "Taxed as miscellaneous income.",
        "t": "Gains are added to other income and taxed at progressive rates."
      },
      {
        "b": "Top combined rate about 55 percent.",
        "t": "National 45 percent plus 2.1 percent surtax plus 10 percent local tax."
      },
      {
        "b": "Swaps are taxable.",
        "t": "Crypto-to-crypto exchanges and spending are disposals, with no loss carryforward."
      }
    ],
    "blocks": [
      {
        "h": "How the tax is computed",
        "p": [
          "Gain per transaction is proceeds minus acquisition cost and expenses. Cost basis may be computed by moving average or total average method, with a filing requirement to use the moving average method consistently. The total miscellaneous income is combined with salary and other income to determine the progressive rate: national tax 5 to 45 percent, plus 2.1 percent reconstruction special income tax on national tax, plus 10 percent local inhabitant tax. Effective top rate is around 55 percent."
        ],
        "table": {
          "head": [
            "Component",
            "Rate"
          ],
          "rows": [
            [
              "National income tax",
              "5 to 45 percent progressive"
            ],
            [
              "Reconstruction surtax",
              "2.1 percent of national tax"
            ],
            [
              "Local inhabitant tax",
              "10 percent"
            ],
            [
              "Combined top rate",
              "Around 55 percent"
            ],
            [
              "Planned 2028 regime",
              "20 percent separate taxation on crypto gains"
            ],
            [
              "Loss offset",
              "Only against other miscellaneous income; no carryforward"
            ]
          ]
        }
      },
      {
        "h": "Taxable events and basis",
        "p": [
          "Selling crypto for yen, exchanging one crypto for another, using crypto to pay for goods and services, and paying employees in crypto are taxable events. Mining, staking and airdrops are recognized as income when received at market value, which becomes cost basis. Losses can offset other miscellaneous income in the same year but cannot carry to later years. Records of all trades and valuations are required for accurate calculation."
        ]
      },
      {
        "h": "The 2028 reform",
        "p": [
          "Japan's tax reform plans to change crypto gains from miscellaneous income to separate taxation at 20 percent, with a 2 million yen annual exemption and 20 percent separate tax, aligned with other investment income, from transactions starting around 2028. Details of the regime and effective date depend on legislation. Until then, the progressive miscellaneous income rules apply, so taxpayers should record transactions carefully."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is Japanese crypto income taxable at up to 55%?",
        "a": "Crypto gains are classified as miscellaneous income and added to other income, so progressive rates up to 45 percent national plus 2.1 percent surtax plus 10 percent local tax apply."
      },
      {
        "q": "What is the crypto tax rate in Japan in 2026?",
        "a": "Progressive miscellaneous income rates apply, with a planned reform to 20 percent separate taxation around 2028."
      },
      {
        "q": "Are crypto-to-crypto swaps taxable in Japan?",
        "a": "Yes. Exchanging one crypto asset for another is a taxable event, valued at the spread or fair market value at the time."
      },
      {
        "q": "Can crypto losses be carried forward in Japan?",
        "a": "No. Losses can offset other miscellaneous income within the same year but cannot be carried forward to future years under current rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-japan-2028-reform-20-percent.html",
        "t": "Japan 2028 crypto tax reform",
        "d": "The planned move to 20 percent separate taxation."
      },
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "Korea crypto tax rate",
        "d": "Comparing Japan's progressive system with Korea's separate rate."
      },
      {
        "h": "/qa/crypto-tax-portugal-28-percent-holding.html",
        "t": "Portugal crypto tax",
        "d": "Another country's rate for crypto gains."
      }
    ]
  },
  {
    "slug": "crypto-tax-germany-one-year-holding-exemption",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Germany",
    "question": "Is crypto tax-free in Germany after one year?",
    "shortQ": "Yes, for pure price gains, generally. In Germany crypto is treated as private assets and gains from selling them are taxable as private sale transactions only if the holding period is one year or less; after one year the sale is tax-free. Short-term gains are taxed at personal income rates, with a small annual exemption (around 1,000 euros in recent years). Staking rewards, lending interest and mining income are taxable as income when received, regardless of holding period, and that value becomes basis.",
    "title": "Germany Crypto Tax: The One-Year Holding Rule | AutoCat",
    "desc": "Germany taxes crypto sales within one year at personal rates; after one year pure price gains are tax-free. Staking and lending income are taxed when received.",
    "keywords": "Germany crypto tax, one year holding rule crypto Germany, Spekulationsfrist Krypto, Germany crypto tax free after one year, private sale transaction crypto, Freigrenze crypto 1000",
    "lede": "Germany's tax law treats cryptocurrency as other private assets, so selling them falls under private sale transactions (Spekulationsgeschäfte). A key feature is the holding period: if you buy crypto and sell it after holding it for more than one year, the gain from price appreciation is exempt from German income tax. Within one year, the gain is taxed at your personal income tax rate. Income earned from staking, lending or mining is treated separately as income.",
    "short": [
      {
        "b": "One-year holding exempts price gains.",
        "t": "Selling crypto more than a year after acquisition is generally tax-free."
      },
      {
        "b": "Short-term gains are taxed at personal rate.",
        "t": "Sales within one year are private sale income, with a small annual exemption."
      },
      {
        "b": "Income rewards are taxable separately.",
        "t": "Staking and lending rewards are taxed when received, not exempt after a year."
      }
    ],
    "blocks": [
      {
        "h": "How the one-year rule works",
        "p": [
          "The holding period starts at acquisition and must exceed one year before the sale. For assets held in a pool, matching rules can follow first-in-first-out for identical assets; lost or stolen loss treatment can be limited. Gains from short-term sales are taxable at marginal income tax rate plus solidarity surcharge and church tax if applicable. Losses from private sale transactions can only be offset against profits from private sale transactions in the same or future years. The annual exemption threshold for private sale transactions has been around 1,000 euros in recent years, meaning small total gains may escape tax."
        ],
        "table": {
          "head": [
            "Holding or income",
            "German treatment"
          ],
          "rows": [
            [
              "Sale after more than one year",
              "Tax-free private sale gain"
            ],
            [
              "Sale within one year",
              "Taxed at personal income rate, small exemption"
            ],
            [
              "Staking rewards",
              "Income at receipt value; later sale has new holding period"
            ],
            [
              "Lending interest",
              "Income when received"
            ],
            [
              "Mining income",
              "Income, possibly business income if commercial"
            ],
            [
              "Losses",
              "Offset private sale gains; limited other offset"
            ]
          ]
        }
      },
      {
        "h": "Rewards and the holding period",
        "p": [
          "When you receive staking rewards, the market value at receipt is taxable income, and that value becomes the acquisition cost of the reward coins. A new one-year holding period generally begins for the reward coins. If you stake coins you already held, the staked coins keep their original holding period when returned to you, but the rewards are new. Lending interest and airdrops follow similar income at receipt principles."
        ]
      },
      {
        "h": "Documentation and filing",
        "p": [
          "Keep records of acquisition dates, costs and values in euros. Exchanges report to German authorities under DAC8 from 2026, and banks may ask for proof of crypto origin. Staking and lending income must be reported in the annual income tax return (Einkommensteuererklärung). If short-term gains exceed the exemption or you have other income, report them; consult a German tax adviser (Steuerberater) for large trades or classification issues."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is crypto tax-free in Germany after one year?",
        "a": "Yes for pure price gains. Selling crypto more than one year after acquisition is generally exempt from German income tax."
      },
      {
        "q": "What happens if I sell within one year in Germany?",
        "a": "Gains are taxed as private sale transactions at your personal income tax rate, subject to a small annual exemption."
      },
      {
        "q": "Are staking rewards tax-free after one year in Germany?",
        "a": "No. Staking rewards are taxable income when received; the one-year rule applies to later price gains on selling the coins."
      },
      {
        "q": "Do German crypto losses offset other income?",
        "a": "Losses from private sale transactions generally offset only profits from private sale transactions, with limited exceptions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-eu-dac8-carf-2026.html",
        "t": "EU DAC8 reporting from 2026",
        "d": "How German authorities receive crypto account data."
      },
      {
        "h": "/qa/crypto-tax-australia-cgt-discount.html",
        "t": "Australia CGT discount",
        "d": "Another holding-period-based tax benefit."
      },
      {
        "h": "/qa/crypto-tax-portugal-28-percent-holding.html",
        "t": "Portugal holding rules",
        "d": "Comparing holding-period exemptions in Europe."
      }
    ]
  },
  {
    "slug": "crypto-tax-australia-cgt-discount",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Australia",
    "question": "How does Australia tax crypto capital gains and the CGT discount?",
    "shortQ": "Australia's ATO treats crypto as a CGT asset. Selling, swapping, spending or gifting crypto is a CGT event, and gains are added to your taxable income. Individuals who hold a crypto asset for at least 12 months before disposal may claim the 50 percent CGT discount, so only half the gain is taxed at their marginal rate. Short-term gains are taxed in full, and capital losses can offset gains. Report on your annual tax return and keep records.",
    "title": "Australia Crypto CGT: Holding and Discount | AutoCat",
    "desc": "Australia taxes crypto disposals as CGT events. Individuals holding for 12 months or more get a 50% CGT discount; shorter gains are fully taxed at marginal rates.",
    "keywords": "Australia crypto tax, CGT discount crypto Australia, ATO crypto tax, 12 month holding crypto Australia, 50 percent CGT discount crypto, Australian crypto capital gains",
    "lede": "The Australian Taxation Office treats cryptocurrency as property subject to capital gains tax. A CGT event occurs when you sell, gift, trade or exchange crypto, or use it to pay for goods and services. Your gain is proceeds minus cost base. Australian resident individuals can qualify for a 50 percent CGT discount if they have held the asset for at least 12 months, which halves the taxable capital gain.",
    "short": [
      {
        "b": "Crypto is a CGT asset.",
        "t": "Selling, swapping, spending or gifting crypto can trigger a taxable CGT event."
      },
      {
        "b": "50% discount after 12 months.",
        "t": "Individuals holding at least 12 months include only half the gain in taxable income."
      },
      {
        "b": "Short-term gains fully taxed.",
        "t": "Gains on assets held under 12 months are taxed at full marginal rates."
      }
    ],
    "blocks": [
      {
        "h": "How the discount applies",
        "p": [
          "For assets acquired after 21 September 1999, individuals who hold for at least 12 months before the CGT event can discount the capital gain by 50 percent. Companies and trusts do not get the individual discount in the same way, with specific rules for superannuation funds and trusts. The discount applies to the gain after offsetting capital losses. Individuals may choose which parcels to sell if they keep records, or use FIFO; moving assets between exchanges does not reset the holding period."
        ],
        "table": {
          "head": [
            "Holding period or entity",
            "Discount"
          ],
          "rows": [
            [
              "Individual, held 12 months or more",
              "50 percent CGT discount"
            ],
            [
              "Individual, held less than 12 months",
              "No discount, full gain taxable"
            ],
            [
              "Complying superannuation fund, 12 months",
              "33 and one third percent discount"
            ],
            [
              "Company",
              "Usually no discount"
            ],
            [
              "Capital loss",
              "Offset against capital gains before discount"
            ]
          ]
        }
      },
      {
        "h": "Cost base and records",
        "p": [
          "The cost base includes purchase price, exchange fees, gas fees, brokerage and legal costs to acquire and sell. Each transfer, swap or spend is a separate CGT event requiring records. Personal use assets used mainly for personal consumption may be exempt if acquired for $10,000 or less, but the rules are narrow and crypto is not automatically a personal use asset. Keep records for at least five years after the relevant CGT event."
        ]
      },
      {
        "h": "Reporting",
        "p": [
          "Report crypto gains or losses in your annual income tax return. ATO pre-fills data from exchanges increasingly, and crypto tax software can import wallet and exchange histories. Overseas residents and temporary residents may have different rules on foreign residents' capital gains. ATO guidance is detailed, so check the current position on DeFi, staking and wrapping before filing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Australia have a 50% CGT discount for crypto?",
        "a": "Yes. Australian resident individuals who hold crypto for at least 12 months before disposing of it may discount the capital gain by 50 percent."
      },
      {
        "q": "When does the 12-month holding period start?",
        "a": "It runs from acquisition to the CGT event date and is not reset by transfers between your own wallets or exchanges."
      },
      {
        "q": "Are crypto losses deductible in Australia?",
        "a": "Capital losses can offset capital gains in the same or future years, but cannot be used against ordinary income like salary."
      },
      {
        "q": "Is swapping one crypto for another taxed in Australia?",
        "a": "Yes. Swapping, spending or gifting crypto is a CGT event and is treated as a disposal at market value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-average-cost-vs-fifo.html",
        "t": "Average cost versus FIFO",
        "d": "How parcel selection affects the gain and discount."
      },
      {
        "h": "/qa/crypto-tax-canada-50-percent-inclusion.html",
        "t": "Canada 50 percent inclusion",
        "d": "Another commonwealth tax with partial gain inclusion."
      },
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "UK crypto CGT",
        "d": "Holding rules and rates in the UK for comparison."
      }
    ]
  },
  {
    "slug": "crypto-tax-canada-50-percent-inclusion",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Canada",
    "question": "How are crypto capital gains taxed in Canada?",
    "shortQ": "Canada taxes crypto as capital property. A capital gain arises when you sell, exchange, spend or gift crypto, and currently 50 percent of the capital gain is included in your income and taxed at your marginal rate. The CRA also treats crypto trading as business income if you trade frequently or for profit; business income is 100 percent taxable. The proposed two-thirds inclusion rate for large gains was abandoned in 2025, so the inclusion rate remains 50 percent.",
    "title": "Canada Crypto Tax: 50% Capital Gains Inclusion | AutoCat",
    "desc": "Canada includes 50% of crypto capital gains in taxable income at marginal rates. Frequent trading can instead be business income, 100% taxable. The higher two-thirds inclusion was scrapped.",
    "keywords": "Canada crypto tax, 50 percent capital gains inclusion Canada, CRA crypto capital gains, crypto business income Canada, capital gain inclusion rate Canada 2026",
    "lede": "The Canada Revenue Agency treats cryptocurrency as a commodity for tax purposes. When held as an investment, proceeds from selling or exchanging crypto produce capital gains, and only half are included in income. However, the CRA looks at the facts: frequent trading, short holding periods and business-like activity can turn crypto income into business income that is fully taxable. Record-keeping and the distinction matter greatly.",
    "short": [
      {
        "b": "50 percent of gains included.",
        "t": "Half of capital gains are added to income and taxed at marginal rates."
      },
      {
        "b": "Trading can be business income.",
        "t": "Frequent or business-like trading can be 100 percent taxable as business income."
      },
      {
        "b": "Higher inclusion rate abandoned.",
        "t": "The proposed two-thirds inclusion for gains above $250,000 was dropped in 2025."
      }
    ],
    "blocks": [
      {
        "h": "Capital gains and inclusion",
        "p": [
          "A capital gain is proceeds minus adjusted cost base and outlays and expenses. Fifty percent of a net capital gain is taxable income for individuals. Capital losses can offset capital gains and carry back three years or forward indefinitely, but cannot offset other income. The 2024 proposal to raise the inclusion rate to two-thirds for large gains was cancelled, so the 50 percent inclusion remains for all capital gains. Crypto-to-crypto swaps, spending and gifts are dispositions."
        ],
        "table": {
          "head": [
            "Item",
            "Canadian rule"
          ],
          "rows": [
            [
              "Capital gain inclusion",
              "50 percent of net gain"
            ],
            [
              "Business income inclusion",
              "100 percent"
            ],
            [
              "Capital losses",
              "Offset capital gains, carry back three years or forward"
            ],
            [
              "Crypto-to-crypto swap",
              "Disposition at fair market value"
            ],
            [
              "Spending crypto",
              "Disposition; business may also charge GST HST"
            ],
            [
              "Reporting",
              "Schedule 3 and T1 return; business income on T2125"
            ]
          ]
        }
      },
      {
        "h": "Capital versus business income",
        "p": [
          "The CRA considers intention, frequency, holding period, knowledge and business organization. Active day trading, mining as a business, lending and staking programs with regular returns and extensive efforts may be business income. Business income is fully taxable and may require GST HST registration and collection. Classification can be challenged on audit, so document your intent and activity and get advice for high-volume trading."
        ]
      },
      {
        "h": "Records and reporting",
        "p": [
          "Keep records of every acquisition and disposition in Canadian dollars, including fees, dates and exchange statements. Reporting crypto on returns includes sales whether or not you received a tax slip; CRA has reporting measures and exchanges may issue slips. Foreign property reporting (T1135) may apply for foreign exchange assets above CAD 100,000. Consult a Canadian tax adviser for complex cases."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do Canadians pay tax on crypto gains?",
        "a": "Yes. Capital gains are taxed at 50 percent inclusion, and business income from frequent trading is fully taxable."
      },
      {
        "q": "What happened to Canada's two-thirds inclusion rate?",
        "a": "The proposed higher inclusion rate for large gains was cancelled in 2025, so the 50 percent inclusion rate remains."
      },
      {
        "q": "Is crypto-to-crypto swapping taxable in Canada?",
        "a": "Yes. Exchanging one crypto for another is a disposition at fair market value, creating a capital gain or loss or business income."
      },
      {
        "q": "What is the difference between capital gains and business income?",
        "a": "Only half of capital gains are included in income, while business income is fully included and may involve GST HST obligations."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-australia-cgt-discount.html",
        "t": "Australia CGT discount",
        "d": "Comparable but different treatment of holding period and percentage inclusion."
      },
      {
        "h": "/qa/crypto-tax-portugal-28-percent-holding.html",
        "t": "Portugal crypto tax",
        "d": "Another country that changed from low-tax treatment to taxing gains."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "US capital gains reporting",
        "d": "US return forms for crypto capital gains for comparison."
      }
    ]
  },
  {
    "slug": "crypto-tax-portugal-28-percent-holding",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Portugal",
    "question": "How does Portugal tax crypto gains after 2023?",
    "shortQ": "Portugal started taxing crypto capital gains for individuals in 2023 at 28 percent on gains from assets held less than 365 days, with an exemption for assets held more than 365 days under the original rules. Later budgets revised the holding-period exemption and rules for foreign platforms, so longer-held gains may not always be exempt; verify the current law for the tax year. Staking, mining and professional trading income can be taxed as business or other income at progressive rates.",
    "title": "Portugal Crypto Tax: 28% and Holding Rules | AutoCat",
    "desc": "Portugal taxes short-term crypto gains at 28% for holdings under 365 days, with holding-period exemption rules revised in later budgets. Staking and professional trading may be taxed as income.",
    "keywords": "Portugal crypto tax, 28 percent crypto tax Portugal, Portugal crypto holding 365 days, mais valias criptoativos, Portugal crypto tax exemption, IRS crypto Portugal",
    "lede": "Portugal was long seen as a crypto tax haven because individuals paid no capital gains tax on crypto. That ended in 2023 when the state budget introduced taxation of crypto gains at 28 percent for short-term holdings, plus rules for income from staking and professional activity. A 365-day holding exemption was included, but subsequent budget changes modified the regime, so investors must check the law for the specific year and whether their exchange is domestic or foreign.",
    "short": [
      {
        "b": "28 percent rate on short-term gains.",
        "t": "Gains on crypto held under 365 days are taxed at 28 percent under the 2023 framework."
      },
      {
        "b": "Holding exemption was revised.",
        "t": "The original 365-day exemption was altered by later budgets; check current rules."
      },
      {
        "b": "Staking and trading income.",
        "t": "Staking, mining and professional trading may face progressive income tax rates."
      }
    ],
    "blocks": [
      {
        "h": "The 2023 framework and later changes",
        "p": [
          "The 2023 State Budget added crypto gains to the IRS code: gains on crypto held less than 365 days taxed at the special rate of 28 percent, with longer holdings exempt under the original design, and holding period counted from acquisition. Later amendments changed rules for assets held on foreign exchanges and the holding exemption. In practice, classify each disposal by holding period and platform, and verify current law with a Portuguese tax adviser."
        ],
        "table": {
          "head": [
            "Item",
            "Portugal framework"
          ],
          "rows": [
            [
              "Short-term gains (under 365 days)",
              "28 percent special rate"
            ],
            [
              "Long-term holdings",
              "Exemption rules revised by later budgets; verify current law"
            ],
            [
              "Staking and mining income",
              "Taxable income; progressive rates may apply"
            ],
            [
              "Professional trading",
              "May be business income"
            ],
            [
              "Crypto-to-crypto swaps",
              "Generally not taxed until converted to fiat or goods"
            ],
            [
              "Reporting",
              "IRS annual return and annex for crypto"
            ]
          ]
        }
      },
      {
        "h": "Cost basis and currency",
        "p": [
          "Acquisition cost includes purchase price and fees, with gains calculated in euros at the transaction date. The tax code allows FIFO or specific identification for crypto units, with recording requirements. Losses can offset gains within the same category, and carrying forward depends on rules. Keep exchange statements, wallet records and euro valuations for every transaction."
        ]
      },
      {
        "h": "Residency and practical steps",
        "p": [
          "Tax residency determines whether Portugal taxes worldwide gains, and the non-habitual resident regime had favorable rules that were changed in recent years. Foreign exchange accounts add reporting obligations. Use a crypto tax tool that supports Portuguese rules or a local accountant, especially for frequent trading, staking or business activity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Portugal tax crypto gains?",
        "a": "Yes, since 2023. The framework taxes short-term gains at 28 percent, with holding-period rules and later amendments that investors should verify."
      },
      {
        "q": "Is crypto held over 365 days tax-free in Portugal?",
        "a": "The 2023 law included a 365-day exemption, but later budgets modified the regime, so confirm whether the exemption still applies to your case."
      },
      {
        "q": "How is staking income taxed in Portugal?",
        "a": "Staking or mining income can be taxable as income at progressive rates, depending on whether it is investment activity or business."
      },
      {
        "q": "Are crypto-to-crypto swaps taxed in Portugal?",
        "a": "Under the Portuguese framework, swaps between crypto assets are generally not taxed until realization into fiat or goods."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-germany-one-year-holding-exemption.html",
        "t": "Germany one-year exemption",
        "d": "Another European holding-period rule."
      },
      {
        "h": "/qa/crypto-tax-france-30-percent-pfu.html",
        "t": "France 30 percent PFU",
        "d": "A flat tax on crypto gains in France."
      },
      {
        "h": "/qa/crypto-tax-eu-dac8-carf-2026.html",
        "t": "EU DAC8 reporting",
        "d": "Portugal is also an EU member implementing DAC8."
      }
    ]
  },
  {
    "slug": "crypto-tax-france-30-percent-pfu",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · France",
    "question": "How is crypto taxed in France under the PFU flat tax?",
    "shortQ": "For French tax residents, capital gains from disposing of crypto for fiat, goods or services are generally taxed at the Prélèvement Forfaitaire Unique (PFU) rate of 30 percent, made up of 12.8 percent income tax and 17.2 percent social contributions. Crypto-to-crypto swaps are generally exempt from tax. Exemption also applies for small sales of crypto to goods or services up to 305 euros per year. Taxpayers may opt for the progressive barème in some situations.",
    "title": "France Crypto Tax: 30% PFU Flat Tax | AutoCat",
    "desc": "France taxes crypto capital gains on conversion to fiat or goods at the 30% PFU flat tax (12.8% income plus 17.2% social). Crypto-to-crypto swaps are generally exempt.",
    "keywords": "France crypto tax, PFU crypto 30 percent, French crypto tax residents, 12.8 17.2 crypto France, France crypto tax swap exempt, flat tax crypto France",
    "lede": "France taxes gains from selling crypto to euros, stablecoins or other fiat, and from using crypto to buy goods or services, as non-commercial profits or capital gains under a special regime. For individuals, the default is the PFU flat tax of 30 percent, including social levies. Exchanges between different crypto assets are generally not taxable events in France, which differs from the United States and the UK. Detailed loss offset and threshold rules apply.",
    "short": [
      {
        "b": "30 percent PFU.",
        "t": "12.8 percent income tax plus 17.2 percent social contributions on gains."
      },
      {
        "b": "Only fiat or goods sales taxed.",
        "t": "Crypto-to-crypto swaps are generally exempt."
      },
      {
        "b": "Small sales exemption.",
        "t": "Sales of crypto for goods or services up to 305 euros per year can be exempt."
      }
    ],
    "blocks": [
      {
        "h": "What triggers French tax",
        "p": [
          "Tax applies when crypto is converted to fiat, including foreign currency or euro stablecoins, or used to purchase goods or services. Selling crypto for another crypto generally does not trigger tax in France, and transfers between your own wallets are not disposals. Mining, staking and business activity are taxed separately as income. The PFU applies by default to individuals, with charges totaling 30 percent on the gain."
        ],
        "table": {
          "head": [
            "Action",
            "French treatment"
          ],
          "rows": [
            [
              "Sell crypto for euros or fiat",
              "Taxable gain at 30 percent PFU"
            ],
            [
              "Swap crypto for another crypto",
              "Generally not taxable"
            ],
            [
              "Pay for goods or services",
              "Taxable above small annual threshold"
            ],
            [
              "Sales up to 305 euros per year",
              "Exempt for goods and services"
            ],
            [
              "Staking or mining income",
              "Taxed separately as income"
            ],
            [
              "Losses",
              "Offset only gains of the same nature, with rules"
            ]
          ]
        }
      },
      {
        "h": "Calculation and records",
        "p": [
          "Capital gain is sale price minus acquisition cost, with fees included. For holdings acquired at different times, France uses a global weighted average or a specific method where records allow; the total acquisition cost is divided by the total quantity to get a unit cost. Keep French euro valuations, exchange statements and records of swaps and purchases. Losses can offset gains of the same category with a ten-year carryforward under current rules if reported."
        ]
      },
      {
        "h": "Filing and option for barème",
        "p": [
          "Gains are reported on the annual income tax return (Form 2042 and the crypto annex). Taxpayers may opt for the progressive income tax scale instead of the PFU in certain cases, which may benefit lower-rate taxpayers or those with losses. Social contributions remain due. With EU DAC8 reporting starting in 2026, French tax authorities will receive more exchange data, so accurate records are essential."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the crypto tax rate in France?",
        "a": "The default PFU flat tax is 30 percent, including 12.8 percent income tax and 17.2 percent social contributions on gains."
      },
      {
        "q": "Are crypto swaps taxed in France?",
        "a": "Generally no. Exchanging one crypto asset for another is not treated as a taxable disposal in France, unlike conversion to fiat."
      },
      {
        "q": "Do I pay tax if I buy goods with small amounts of crypto?",
        "a": "Sales of crypto for goods or services up to 305 euros per year can be exempt; above that, gains are reportable."
      },
      {
        "q": "Can I choose progressive tax instead of PFU in France?",
        "a": "Yes, in certain circumstances taxpayers may opt for the progressive income tax scale, which can be beneficial for some, while social contributions still apply."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-eu-dac8-carf-2026.html",
        "t": "EU DAC8 reporting",
        "d": "How France receives exchange data from 2026."
      },
      {
        "h": "/qa/crypto-tax-portugal-28-percent-holding.html",
        "t": "Portugal crypto tax",
        "d": "Another EU country's approach to crypto gains."
      },
      {
        "h": "/qa/crypto-tax-us-crypto-to-crypto-swap.html",
        "t": "US crypto-to-crypto swap tax",
        "d": "Contrast with France, where swaps are generally exempt."
      }
    ]
  },
  {
    "slug": "crypto-tax-eu-dac8-carf-2026",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · EU",
    "question": "What is DAC8, and how does EU crypto reporting start in 2026?",
    "shortQ": "DAC8 is an EU directive amending the directive on administrative cooperation in taxation to include crypto-asset reporting. It requires crypto-asset service providers and certain operators to collect customer identity and transaction data and report it to their national tax authority, which exchanges it automatically with other EU tax authorities and partner jurisdictions. The rules apply to reportable transactions from January 1, 2026, with the first reporting in 2027 for the 2026 calendar year.",
    "title": "EU DAC8: Crypto Reporting From 2026 | AutoCat",
    "desc": "DAC8 is the EU crypto reporting directive: crypto service providers report customer and transaction data to tax authorities for transactions from January 1, 2026, with first reports in 2027.",
    "keywords": "DAC8, EU crypto reporting directive, DAC8 2026, crypto tax reporting Europe, DAC8 CARF, EU crypto information exchange 2027",
    "lede": "DAC8 implements the OECD's Crypto-Asset Reporting Framework within the EU. It extends existing tax transparency rules, which covered bank accounts and financial assets, to crypto assets. Crypto exchanges, brokers and certain other providers must identify customers and report reportable transactions to tax authorities annually. National laws implementing DAC8 were due by the end of 2025, and the first reporting of 2026 transactions happens in 2027.",
    "short": [
      {
        "b": "EU crypto reporting starts 2026.",
        "t": "Reportable transactions from January 1, 2026 must be tracked by providers."
      },
      {
        "b": "First reports in 2027.",
        "t": "Crypto service providers report 2026 data to national tax authorities in 2027."
      },
      {
        "b": "Automatic exchange across EU.",
        "t": "Tax authorities share the data with each other and with partner countries."
      }
    ],
    "blocks": [
      {
        "h": "Who reports and what data",
        "p": [
          "DAC8 covers crypto-asset service providers and operators that effectuate exchanges, transfers, broker activity and certain payments. Reportable data includes customer identity, TIN, address, reportable transactions such as swaps, sales for fiat, transfers and payment transactions, and year-end values. Providers must collect self-certifications and perform due diligence to identify customers and report to their member state of residence."
        ],
        "table": {
          "head": [
            "Step",
            "Timeline"
          ],
          "rows": [
            [
              "Directive adoption",
              "DAC8 adopted in 2023"
            ],
            [
              "National implementation laws",
              "Due by 31 December 2025"
            ],
            [
              "Modification of taxable transactions scope",
              "Transactions from 1 January 2026"
            ],
            [
              "First reporting by providers",
              "2027 for 2026 data"
            ],
            [
              "Exchange between authorities",
              "Following the reporting deadlines"
            ]
          ]
        }
      },
      {
        "h": "What it means for investors",
        "p": [
          "If you use an EU crypto exchange or provider, your identity and transaction data will be reported to your country of tax residence automatically, even if you are in another EU state. This reduces the chance of unreported crypto gains and increases the importance of keeping accurate cost basis records and filing consistent returns. Investors in countries with no tax or favorable treatment are still affected if their tax residency is in the EU."
        ]
      },
      {
        "h": "Providers and compliance",
        "p": [
          "Crypto service providers must update KYC processes, collect TINs, validate self-certifications, build reporting systems and report annually. Penalties for non-compliance are set by member states. Providers should map DAC8 data fields to their customer and transaction records in advance of the 2027 reporting deadline."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is DAC8?",
        "a": "An EU tax cooperation directive that requires crypto asset service providers to report customer and transaction data to tax authorities for automatic exchange."
      },
      {
        "q": "When does DAC8 reporting start?",
        "a": "The rules apply to reportable transactions from January 1, 2026, with the first annual reports filed in 2027."
      },
      {
        "q": "Does DAC8 cover self-custody wallets?",
        "a": "Providers report transactions they facilitate for customers; purely self-custody activity without a reporting provider is generally not reported by a provider."
      },
      {
        "q": "Is DAC8 the same as CARF?",
        "a": "DAC8 implements the OECD Crypto-Asset Reporting Framework in EU law along with related amendments, so they closely overlap."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-oecd-carf-korea-us-2027.html",
        "t": "OECD CARF and country timelines",
        "d": "The global framework DAC8 is based on and countries' start dates."
      },
      {
        "h": "/qa/crypto-tax-germany-one-year-holding-exemption.html",
        "t": "Germany crypto tax",
        "d": "An EU member state applying DAC8."
      },
      {
        "h": "/qa/crypto-tax-france-30-percent-pfu.html",
        "t": "France PFU crypto tax",
        "d": "Another EU member state with DAC8 reporting."
      }
    ]
  },
  {
    "slug": "crypto-tax-oecd-carf-korea-us-2027",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · International",
    "question": "What is the OECD CARF, and when does Korea exchange crypto data?",
    "shortQ": "The OECD Crypto-Asset Reporting Framework (CARF) is a global standard for crypto service providers to collect customer and transaction data and report it to their tax authority for automatic exchange with other jurisdictions. More than 50 jurisdictions committed to start exchanges by 2027 for 2026 data, including Korea. The United States has announced a later start for receiving and exchanging CARF data, not before 2029, and implements domestic reporting first through Form 1099-DA.",
    "title": "OECD CARF: Korea 2027, US 2029 Exchanges | AutoCat",
    "desc": "The OECD CARF makes crypto service providers report customer and transaction data for automatic international exchange. Korea and many countries start 2027 exchanges; the US starts later.",
    "keywords": "OECD CARF, Crypto-Asset Reporting Framework, CARF Korea 2027, CARF US 2029, crypto information exchange 2027, CARF jurisdictions timeline",
    "lede": "Tax authorities worried that crypto assets escape reporting because banks and brokers report account data but crypto service providers did not. The OECD developed CARF to fix that. Participating jurisdictions require crypto service providers to collect customer details and report transactions, then exchange the data automatically. A large group committed to first exchanges in 2027 for 2026 data, while major markets like the United States have a different timeline.",
    "short": [
      {
        "b": "Global crypto reporting standard.",
        "t": "Crypto service providers report customer and transaction data to local tax authorities."
      },
      {
        "b": "Korea and many countries: 2027.",
        "t": "First exchanges of 2026 data are planned for 2027."
      },
      {
        "b": "US timeline is later.",
        "t": "The US announced CARF exchanges not before 2029 after building domestic 1099-DA reporting."
      }
    ],
    "blocks": [
      {
        "h": "How CARF works",
        "p": [
          "CARF requires reporting crypto-asset service providers to identify account holders and controlling persons, collect tax identification numbers and report reportable transactions: exchanges between crypto and fiat, between crypto assets, transfers and payment transactions. Jurisdictions exchange this data annually under the multilateral competent authority agreement. Reporting covers both residents and, in some cases, non-residents under due diligence rules."
        ],
        "table": {
          "head": [
            "Jurisdiction group",
            "Timeline"
          ],
          "rows": [
            [
              "Early adopters including Korea and many EU and other countries",
              "First exchanges by 2027 for 2026 data"
            ],
            [
              "DAC8 within the EU",
              "2026 transactions reported in 2027"
            ],
            [
              "United States",
              "Announced CARF exchanges not before 2029"
            ],
            [
              "United Kingdom and others",
              "2026/2027 reporting and exchange timelines"
            ],
            [
              "Non-committed jurisdictions",
              "May adopt later or have bilateral agreements"
            ]
          ]
        }
      },
      {
        "h": "What US taxpayers and offshore exchange users should expect",
        "p": [
          "The US has been building domestic reporting through Form 1099-DA and FATCA-like agreements before joining CARF exchanges. In the meantime, US taxpayers using offshore exchanges should not assume their data stays silent: equivalently, partner jurisdictions may exchange data with the US under other agreements. In Korea, residents using overseas exchanges increasingly face visibility from 2027 as partner countries exchange data."
        ]
      },
      {
        "h": "Compliance implications",
        "p": [
          "CARF reduces the gap between declared and actual crypto activity. Providers must build reporting systems and collect customer self-certifications, while individuals should keep accurate cost basis records and file complete returns. Errors and omissions become more likely to be detected through data matching. Check the current OECD list of activated exchange relationships and your jurisdiction's start date."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the OECD CARF?",
        "a": "A standard for crypto-asset service providers to report customer and transaction data to tax authorities, which then exchange it automatically internationally."
      },
      {
        "q": "When does Korea start CARF exchanges?",
        "a": "Korea committed to first exchanges by 2027 for 2026 data, as part of the early adopter group."
      },
      {
        "q": "When does the US exchange CARF data?",
        "a": "The United States announced that it will start CARF exchanges not before 2029, after implementing domestic 1099-DA reporting."
      },
      {
        "q": "Does CARF cover self-custody?",
        "a": "Reporting is required from crypto service providers; purely self-custody transactions without a reporting intermediary are generally not covered directly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-eu-dac8-carf-2026.html",
        "t": "EU DAC8 reporting from 2026",
        "d": "The EU implementation of the same framework."
      },
      {
        "h": "/qa/crypto-tax-korea-overseas-exchange-reporting.html",
        "t": "Korea overseas exchange reporting",
        "d": "Korea's domestic foreign account reporting rules."
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "US 1099-DA reporting",
        "d": "The US domestic reporting that precedes its CARF exchanges."
      }
    ]
  },
  {
    "slug": "crypto-tax-singapore-no-capital-gains",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Singapore",
    "question": "Does Singapore tax crypto capital gains?",
    "shortQ": "Singapore does not impose a general capital gains tax, and gains from buying and selling crypto as an individual investor are generally not taxed. However, if you trade crypto frequently or as a business, the profits can be treated as taxable income at progressive rates. Income from staking, lending, mining or airdrops may also be taxable, and businesses in crypto are subject to GST and corporate tax rules. Singapore's IRAS looks at facts and intention.",
    "title": "Singapore Crypto Tax: No Capital Gains Tax | AutoCat",
    "desc": "Singapore has no general capital gains tax, so personal crypto investing gains are generally untaxed. Frequent trading or business activity, staking and mining income can be taxable.",
    "keywords": "Singapore crypto tax, Singapore capital gains crypto, IRAS crypto tax, Singapore no capital gains tax, crypto trading income Singapore, Singapore GST crypto",
    "lede": "Singapore is a common base for crypto investors because it has no capital gains tax. Personal gains from disposing of crypto as an investment are generally not subject to Singapore income tax. The key distinction is between capital gains and income: the IRAS taxes income from trade or business, and a frequent trader or professional crypto business can have profits taxed as income. Other taxes and reporting requirements can also apply to companies and service providers.",
    "short": [
      {
        "b": "No capital gains tax on investments.",
        "t": "Individual investment gains from buying and selling crypto are generally not taxed."
      },
      {
        "b": "Trading as income can be taxed.",
        "t": "Frequent or business-like trading may be taxed as income at progressive rates."
      },
      {
        "b": "Rewards and business activity.",
        "t": "Staking, mining, lending income and business profits may be taxable."
      }
    ],
    "blocks": [
      {
        "h": "Capital gains versus income",
        "p": [
          "Singapore has no general capital gains tax. Whether crypto profits are taxable depends on whether the activity is an investment or a trade or business. IRAS considers frequency, holding period, reason for trading, financing, organization and expertise. An occasional investor buying and holding crypto is generally not taxed on gains; a trader using borrowed funds, trading frequently and running an operation may be taxed as business income at progressive rates, up to 24 percent for residents."
        ],
        "table": {
          "head": [
            "Activity",
            "Singapore treatment"
          ],
          "rows": [
            [
              "Long-term personal investing",
              "Generally no tax on capital gains"
            ],
            [
              "Frequent or leveraged trading",
              "May be taxed as trading income"
            ],
            [
              "Staking, lending, mining rewards",
              "May be taxable income when received"
            ],
            [
              "Crypto business",
              "Corporate tax and GST rules apply"
            ],
            [
              "Individual tax rates",
              "Progressive up to 24 percent for residents"
            ]
          ]
        }
      },
      {
        "h": "GST and business rules",
        "p": [
          "Digital payment tokens are exempt from GST, and the exchange of crypto for fiat or another token is generally exempt. However, service fees charged by exchanges and certain business activities can be subject to GST. Crypto businesses may need GST registration and must follow MAS licensing rules under the Payment Services Act. Corporate holders pay corporate income tax on gains treated as revenue under accounting and tax rules."
        ]
      },
      {
        "h": "Practical points",
        "p": [
          "Keep records to show that your crypto activity is investment rather than trading, especially if you trade often. For individuals with Singapore tax residency, foreign-sourced income rules can matter for some income, though crypto trading gains by a resident trader are taxed. Singapore is implementing CARF reporting from 2026 for exchanges, increasing data exchange. Consult a Singapore tax adviser for significant trading or business activity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Singapore tax crypto gains?",
        "a": "Singapore has no general capital gains tax, so individual investment gains from crypto are generally not taxed."
      },
      {
        "q": "When can Singapore tax crypto profits as income?",
        "a": "If crypto trading is frequent, financed, organized or conducted as a business, profits may be treated as taxable trading income."
      },
      {
        "q": "Are staking and lending rewards taxable in Singapore?",
        "a": "They may be taxable as income when received depending on the nature of the activity; consult an adviser."
      },
      {
        "q": "Does GST apply to crypto in Singapore?",
        "a": "Digital payment tokens are GST-exempt for exchange, though service fees and some business activities may be subject to GST."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uae-no-personal-income.html",
        "t": "UAE no personal income tax",
        "d": "Another crypto-friendly tax jurisdiction."
      },
      {
        "h": "/qa/crypto-tax-hongkong-no-capital-gains.html",
        "t": "Hong Kong no capital gains tax",
        "d": "Similar territorial approach in Hong Kong."
      },
      {
        "h": "/qa/crypto-tax-australia-cgt-discount.html",
        "t": "Australia CGT discount",
        "d": "A contrasting capital gains system in the region."
      }
    ]
  },
  {
    "slug": "crypto-tax-uae-no-personal-income",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · UAE",
    "question": "Does the UAE tax personal crypto gains?",
    "shortQ": "The UAE does not levy personal income tax, so individuals' gains from investing or trading crypto are generally not taxed personally. Corporate tax of 9 percent applies to business income above 375,000 dirhams, and crypto businesses, mining or professional dealing may fall under corporate tax and VAT rules. Digital assets are also exempt from VAT as transfers. Individuals with crypto businesses should review corporate tax and registration rules, while personal investment gains remain untaxed.",
    "title": "UAE Crypto Tax: No Personal Income Tax | AutoCat",
    "desc": "The UAE has no personal income tax, so individual crypto investment gains are generally untaxed. Corporate tax, VAT and business activity rules apply to crypto businesses.",
    "keywords": "UAE crypto tax, Dubai crypto tax, UAE no personal income tax, crypto corporate tax UAE, UAE VAT digital assets, Dubai crypto gains tax",
    "lede": "The United Arab Emirates has become a popular hub for crypto founders and investors because it levies no personal income tax. Individuals generally pay no tax on crypto investment gains. At the same time, the UAE introduced a federal corporate tax in 2023 at 9 percent on taxable income above 375,000 dirhams, and businesses handling virtual assets must consider corporate tax, VAT and licensing rules in free zones and onshore.",
    "short": [
      {
        "b": "No personal income tax.",
        "t": "Individual crypto investment gains are generally not subject to UAE personal income tax."
      },
      {
        "b": "Corporate tax applies to businesses.",
        "t": "9 percent corporate tax on business income above 375,000 dirhams."
      },
      {
        "b": "VAT and licensing.",
        "t": "Transfers of digital assets are VAT-exempt; crypto businesses need proper licensing."
      }
    ],
    "blocks": [
      {
        "h": "Personal versus business",
        "p": [
          "No UAE federal personal income tax applies to individuals' salaries, investment returns or capital gains, so personal crypto investing is generally untaxed. A person conducting a crypto business or professional activity may be subject to corporate tax if structured as a company or a taxable person. Free zone entities qualify for 0 percent corporate tax on qualifying income from certain activities and transactions with other free zone businesses, with conditions, while non-qualifying income is taxed at 9 percent."
        ],
        "table": {
          "head": [
            "Category",
            "UAE tax treatment"
          ],
          "rows": [
            [
              "Individual investment gains",
              "No personal income tax"
            ],
            [
              "Crypto company income over 375,000 AED",
              "9 percent corporate tax"
            ],
            [
              "Qualifying free zone income",
              "0 percent on qualifying income meeting conditions"
            ],
            [
              "VAT on crypto transfers",
              "Digital assets exempt from VAT"
            ],
            [
              "Crypto businesses",
              "Licensing by regulators such as VARA or ADGM and FSRA"
            ]
          ]
        }
      },
      {
        "h": "Corporate tax and accounting",
        "p": [
          "UAE corporate tax applies to accounting profits with adjustments. Crypto businesses must keep accounting records, value holdings under applicable standards and report taxable income. Crypto mining, trading businesses, brokers and wallet services may be subject to corporate tax and VAT registration where required. The UAE Ministry of Finance and Federal Tax Authority issue guidance on virtual assets, and free zone rules can be complex."
        ]
      },
      {
        "h": "Living and working in the UAE",
        "p": [
          "The UAE has no personal income tax, but residency status, place of work and days spent matter for other countries taxing worldwide income. Moving to the UAE does not automatically exit your previous country's tax net, and exit taxes or residency rules may apply. Despite no personal tax, the UAE participates in international reporting and has beneficial ownership and anti-money laundering rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the UAE tax personal crypto gains?",
        "a": "No. The UAE has no personal income tax, so individuals' investment gains from crypto are generally not taxed."
      },
      {
        "q": "Does corporate tax apply to crypto businesses in the UAE?",
        "a": "Yes. UAE corporate tax at 9 percent applies to taxable business income above 375,000 dirhams, with special free zone rules."
      },
      {
        "q": "Is crypto subject to VAT in the UAE?",
        "a": "Virtual asset transfers are VAT-exempt as digital assets, but certain service fees and other business activities may be subject to VAT."
      },
      {
        "q": "Do I need a license to do crypto business in the UAE?",
        "a": "Yes. Depending on the emirate or free zone, regulators such as VARA, ADGM FSRA or DFSA require licensing for crypto activities."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Singapore crypto tax",
        "d": "Another low-tax jurisdiction for crypto investors."
      },
      {
        "h": "/qa/crypto-tax-hongkong-no-capital-gains.html",
        "t": "Hong Kong no capital gains tax",
        "d": "Territorial tax approach in Hong Kong."
      },
      {
        "h": "/qa/crypto-tax-korea-corporate-crypto-tax.html",
        "t": "Korean corporate crypto tax",
        "d": "How corporate taxation of crypto works in another country."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-koinly-vs-cointracker-choose",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Tax Tools",
    "question": "How do Koinly and CoinTracker differ for crypto tax reports?",
    "shortQ": "Both are crypto tax and portfolio tools that import exchange and wallet data, classify transactions and generate tax reports, but they differ in integrations, country support, pricing and DeFi coverage. CoinTracker has strong US integrations and TurboTax partnerships plus portfolio tracking, while Koinly is known for broad international tax reports and flexible import formats. Choose based on your tax country, number of transactions and wallets, exchange support and whether the tool implements your country's rules such as Korea's total average cost.",
    "title": "Koinly vs CoinTracker: Choosing a Tax Tool | AutoCat",
    "desc": "Koinly and CoinTracker both import crypto transactions and generate tax reports. Compare US integrations, international tax support, DeFi coverage, pricing and transaction limits.",
    "keywords": "Koinly vs CoinTracker, best crypto tax software, crypto tax tool comparison, Koinly review, CoinTracker review, crypto tax software Korea",
    "lede": "Crypto tax software saves time by pulling exchange and wallet transactions, combining them into cost basis calculations and producing reports. Koinly and CoinTracker are two of the largest. Their core features look similar, but the right choice depends on where you pay tax and how complex your activity is. Not every tool supports every country's specific rules, so verify that the generated numbers match local law.",
    "short": [
      {
        "b": "CoinTracker: US-friendly.",
        "t": "Strong exchange integrations, TurboTax partnership and portfolio tracking."
      },
      {
        "b": "Koinly: broad international.",
        "t": "Many country tax reports and flexible CSV import options."
      },
      {
        "b": "Check your country and volume.",
        "t": "Confirm support for Korean total average cost or your local rules and pricing by transaction count."
      }
    ],
    "blocks": [
      {
        "h": "Feature comparison points",
        "p": [
          "Both tools import from exchanges via API or CSV, sync wallets and blockchains, match transfers, calculate gains and generate tax reports. Pricing usually depends on the number of transactions per year, with free plans for previews. DeFi and NFT support varies by chain and protocol. Differences include the number of supported exchanges and blockchains, tax report formats for countries, API reliability, user interface, support responsiveness and additional features like tax-loss harvesting."
        ],
        "table": {
          "head": [
            "Factor",
            "What to check"
          ],
          "rows": [
            [
              "Country tax support",
              "Does it implement your country's rules and forms?"
            ],
            [
              "Exchange integrations",
              "Are your Korean and overseas exchanges supported by API or CSV?"
            ],
            [
              "Transaction count pricing",
              "Cost of plans for your annual transaction volume"
            ],
            [
              "DeFi and NFT coverage",
              "Support for your chains, bridges and protocols"
            ],
            [
              "Cost basis methods",
              "FIFO, average cost, specific ID as your law requires"
            ],
            [
              "Portfolio tracking",
              "Live dashboards and performance reporting"
            ]
          ]
        }
      },
      {
        "h": "Korea and other country considerations",
        "p": [
          "Koinly and CoinTracker generate reports for several major countries, but Korean virtual asset tax with its total average method, 2.5 million won deduction and 50 percent deemed cost rule may not be fully supported. If you file in Korea, check whether the tool can calculate average cost and apply Korean rules, or use it for transaction records and compute the final numbers with a Korean tax adviser. For US filers, both can generate Form 8949 and handle 1099-DA data."
        ]
      },
      {
        "h": "Practical selection",
        "p": [
          "Try free previews with your actual data and compare totals on the same tax year. Look for missing basis warnings and internal transfer matches. Check whether the tool exports raw data so you are not locked in. Often the best setup is one primary tool for calculation and your own spreadsheet or accountant review for jurisdiction-specific adjustments."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which is better, Koinly or CoinTracker?",
        "a": "It depends on your country, exchanges and transaction volume. CoinTracker is strong for US filers, while Koinly offers broad international tax reports; test both with your data."
      },
      {
        "q": "Do Koinly and CoinTracker support Korean crypto tax rules?",
        "a": "Support for Korea's total average cost and deemed cost rules may be limited; verify and use a Korean tax adviser if needed."
      },
      {
        "q": "How is pricing determined for crypto tax tools?",
        "a": "Usually by the number of transactions in the tax year, with free previews and higher tiers for more transactions or features."
      },
      {
        "q": "Can I switch between tools later?",
        "a": "Yes, usually by exporting transaction and cost basis data or using carryover tools, though you should recheck calculations after migrating."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-coinledger-import-exchange.html",
        "t": "CoinLedger exchange import",
        "d": "Importing exchange history and carryover basis."
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV",
        "d": "Preparing wallet data for tax tools."
      },
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Fixing wrong PnL in trackers",
        "d": "Why tax tool numbers can differ from real gains."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-import-wallet-csv-tax-tool",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Tax Tools",
    "question": "How do I import a wallet's transactions into a tax tool with CSV?",
    "shortQ": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent, received, trade, reward), asset symbol or contract, amount, fees, transaction hash and counterparty address. Mark transfers between your own wallets as internal transfers and avoid importing the same transactions twice if you also add the exchange side. Review unmatched transfers and missing acquisition costs before generating reports.",
    "title": "Importing Wallet CSVs into Crypto Tax Tools | AutoCat",
    "desc": "Import wallet transactions into crypto tax tools by exporting full history, mapping date, type, asset, amount, fee and hash columns, and tagging internal transfers to avoid false gains.",
    "keywords": "import wallet CSV crypto tax, crypto tax tool CSV format, export wallet transactions tax, Koinly wallet import, CoinTracker CSV import, wallet history tax software",
    "lede": "Self-custody wallets do not provide tax forms, so the taxpayer must bring wallet data into tax software. Most tools let you connect a public wallet address for automatic sync or upload a CSV from an explorer or wallet app. CSV import gives more control when automatic sync misses chains, contracts or DeFi events, but column mapping and internal transfer tagging determine whether the results are correct.",
    "short": [
      {
        "b": "Export or sync full history.",
        "t": "Pull transactions from wallets, explorers or DeFi tools, covering every year with activity."
      },
      {
        "b": "Map columns correctly.",
        "t": "Date in UTC, type, asset, amount, fee, hash and addresses need consistent format."
      },
      {
        "b": "Tag internal transfers.",
        "t": "Prevent the tool from treating transfers between your own wallets as sales."
      }
    ],
    "blocks": [
      {
        "h": "Typical CSV fields",
        "p": [
          "Tax tools usually expect a date column with time zone (UTC recommended), a transaction type or description, asset received and asset sent for trades, amounts, transaction fee in native or asset units, transaction hash and optionally from and to addresses. Explorer exports may list token transfers separately from internal transactions and contract calls, so you may need to combine multiple files and deduplicate by hash and log index."
        ],
        "table": {
          "head": [
            "Field",
            "Notes"
          ],
          "rows": [
            [
              "Date",
              "Include time and timezone, preferably UTC"
            ],
            [
              "Type",
              "Send, receive, trade, fee, reward, airdrop, etc."
            ],
            [
              "Asset and amount",
              "Token symbol or contract address and raw unit amount"
            ],
            [
              "Fee",
              "Gas or network fee and currency paid"
            ],
            [
              "Transaction hash",
              "Prevents duplicates and links sends and receives"
            ],
            [
              "Addresses",
              "From and to, needed for transfer matching"
            ]
          ]
        }
      },
      {
        "h": "Avoiding common import errors",
        "p": [
          "Importing both the sender wallet CSV and the receiving wallet CSV of an internal transfer without marking them internal can create double counting. Unrecognized token contracts appear as unknown assets and may be treated as income when received. Gas fees in ETH or SOL must be recorded separately from the token swapped. Missing historical buys create gaps, so import early years first and check the earliest balance."
        ]
      },
      {
        "h": "Validating after import",
        "p": [
          "Compare the tool's wallet balances at a recent date with actual on-chain balances and check warnings for missing cost basis, negative balances or unmatched transfers. Ethereum automation sends, failed transactions and spam tokens should be reviewed and excluded or marked as zero value. Save the original CSV files and the import mapping for future audits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I import wallet transactions into a crypto tax tool?",
        "a": "Export or sync the wallet's history, map the columns to the tool's CSV template and upload, then review transfers and missing basis."
      },
      {
        "q": "Should dates be in UTC for crypto tax imports?",
        "a": "Yes. UTC avoids timezone inconsistencies across exchanges and wallets and makes matching transfers easier."
      },
      {
        "q": "Why does my tool show negative balances after import?",
        "a": "Missing acquisitions, duplicate transactions or incorrectly typed transfers can cause negative balances; find and fix the missing entries."
      },
      {
        "q": "Can I sync a wallet by address instead of CSV?",
        "a": "Many tools support public address sync, but CSV upload is useful for chains, protocols or formats the sync does not cover."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-metamask-export-history.html",
        "t": "Exporting MetaMask history",
        "d": "Getting EVM wallet transaction data."
      },
      {
        "h": "/qa/crypto-portfolio-solana-export-csv.html",
        "t": "Exporting Solana CSV",
        "d": "Getting Solana wallet transaction data."
      },
      {
        "h": "/qa/crypto-portfolio-internal-transfer-false-gains.html",
        "t": "Internal transfers and false gains",
        "d": "Fixing transfers between your own wallets."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-coinledger-import-exchange",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Tax Tools",
    "question": "How do I import exchange history into CoinLedger?",
    "shortQ": "In CoinLedger, connect your exchange with a read-only API key or upload a CSV exported from the exchange for each year you need. Review the imported transactions, add any missing cost basis or transfers, and use the carryover or cost basis import feature if you are switching from another tool. Check warnings for missing acquisition cost and set your tax country before generating reports.",
    "title": "CoinLedger Exchange Import and Carryover | AutoCat",
    "desc": "Import exchange history into CoinLedger via read-only API or CSV, review transfers and missing basis, use cost basis carryover when switching tools, and verify the report by country.",
    "keywords": "CoinLedger import exchange, CoinLedger CSV upload, CoinLedger cost basis carryover, CoinLedger tax report, crypto tax import API key, CoinLedger review",
    "lede": "CoinLedger builds tax reports by integrating with exchanges and wallets. Its workflow guides you through connecting accounts or uploading files, then flags issues such as missing cost basis on transfers and potential mistakes. Users often import from Korean or global exchanges by CSV when API access is restricted, so understanding the import and review steps is key to accurate reports.",
    "short": [
      {
        "b": "API or CSV import.",
        "t": "Connect exchanges with read-only keys or upload yearly CSV files."
      },
      {
        "b": "Review warnings.",
        "t": "Fix missing basis, unmatched transfers and unknown tokens before reporting."
      },
      {
        "b": "Carryover option.",
        "t": "Use cost basis carryover when moving from another tax tool."
      }
    ],
    "blocks": [
      {
        "h": "Import steps",
        "p": [
          "Add each exchange account, choosing API integration if supported or CSV upload. For each year, export the full trade history including fees, deposits and withdrawals. If an exchange is not supported directly, use a generic CSV template or a wallet address import. Set your tax residency and currency, then review the imported account summary and transaction counts against exchange statements."
        ],
        "table": {
          "head": [
            "Step",
            "Check"
          ],
          "rows": [
            [
              "Connect API",
              "Read-only permissions, no withdrawal access"
            ],
            [
              "Upload CSV",
              "Full year history with trades, fees, transfers"
            ],
            [
              "Review",
              "Missing basis, unmatched transfers, negative balances"
            ],
            [
              "Carryover",
              "Import prior year cost basis when switching tools"
            ],
            [
              "Generate report",
              "Select tax country, year and report format"
            ]
          ]
        }
      },
      {
        "h": "Handling missing basis and transfers",
        "p": [
          "Transfers from external wallets or old accounts can arrive without acquisition cost. Use historical CSV files or the cost basis import to add purchase history. Mark transfers between your own accounts as internal so the tool does not report a sale. For Korean exchanges like Upbit or Bithumb, download the annual CSV and map columns if no direct integration exists."
        ]
      },
      {
        "h": "Accuracy checks before filing",
        "p": [
          "Compare total proceeds and gains with your independent records or tax adviser's calculations. CoinLedger's reports are based on the cost basis method and data you supply; if your jurisdiction requires total average cost with a deemed 2028 value or specific Korean rules, verify whether supported or adjust separately. Keep all original CSVs and API imports documented."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I import exchange data into CoinLedger?",
        "a": "Connect the exchange with a read-only API key if supported, or upload a CSV of trades, fees and transfers for each year."
      },
      {
        "q": "Can I bring cost basis from my previous tax tool?",
        "a": "Yes, CoinLedger provides cost basis carryover or CSV import methods to transfer historical basis when switching tools."
      },
      {
        "q": "Does CoinLedger support Upbit and Bithumb?",
        "a": "Support varies by exchange and time; if direct integration is unavailable, upload CSV exports using the generic format."
      },
      {
        "q": "Why does CoinLedger warn about missing cost basis?",
        "a": "Assets transferred in from external wallets or older accounts lack purchase price, so you must add acquisition records for accurate gains."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-koinly-vs-cointracker-choose.html",
        "t": "Koinly vs CoinTracker",
        "d": "Comparing other crypto tax tools."
      },
      {
        "h": "/qa/crypto-portfolio-awaken-tax-defi-import.html",
        "t": "Awaken Tax for DeFi",
        "d": "DeFi-focused import and cost basis tracking."
      },
      {
        "h": "/qa/crypto-portfolio-exchange-history-csv-format.html",
        "t": "Exchange history CSV format",
        "d": "Normalizing exchange exports for import."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-awaken-tax-defi-import",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Tax Tools",
    "question": "How does Awaken Tax handle DeFi and NFT transactions?",
    "shortQ": "Awaken Tax is a crypto tax tool focused on DeFi and NFTs, syncing on-chain wallet data across EVM chains and Solana to recognize liquidity positions, lending, staking, bridges, swaps and NFT trades. It groups on-chain actions into tax events, tracks cost basis through DeFi positions and supports NFT basis, with reports mainly oriented to US tax filing. DeFi coverage varies by protocol, and it is best used with wallet imports and manual review.",
    "title": "Awaken Tax for DeFi and NFT Cost Basis | AutoCat",
    "desc": "Awaken Tax syncs wallets across EVM and Solana to classify DeFi lending, LPs, staking, bridges and NFT trades for cost basis and tax reports, mainly for US filers.",
    "keywords": "Awaken Tax DeFi, Awaken Tax NFT, Awaken crypto tax review, DeFi cost basis software, Solana DeFi tax tool, NFT tax software US",
    "lede": "DeFi activity creates complex on-chain transactions that generic tax tools may misclassify: multi-step swaps, liquidity deposits, reward claims and bridge transfers. Awaken Tax was built for this niche, syncing wallet addresses and mapping protocol interactions into tax treatments. NFT purchases, mints, sales and royalties also need special handling, especially for US collectibles rates, and Awaken offers NFT support alongside DeFi.",
    "short": [
      {
        "b": "DeFi-focused importer.",
        "t": "Syncs EVM and Solana wallets and categorizes LPs, lending, staking and swaps."
      },
      {
        "b": "NFT cost basis tracking.",
        "t": "Records NFT mint, buy, sell, royalties and Marketplace fees."
      },
      {
        "b": "Mostly US-oriented.",
        "t": "Reports target US tax forms; check support for your country before relying on it."
      }
    ],
    "blocks": [
      {
        "h": "What it handles",
        "p": [
          "The tool connects to public wallet addresses and pulls transaction history across supported chains. It tries to identify DeFi positions such as liquidity pool deposits and withdrawals, staking and claiming rewards, lending and borrowing, liquidations, bridges and NFT trades. It then assigns tax categories and computes basis. Because protocols vary, you should review flagged or unrecognized transactions and edit categories manually."
        ],
        "table": {
          "head": [
            "Activity",
            "Tax issue Awaken addresses"
          ],
          "rows": [
            [
              "Liquidity pool deposit and withdrawal",
              "Distinguishing transfers from swaps and fee income"
            ],
            [
              "Staking and rewards",
              "Income at receipt and new basis"
            ],
            [
              "Lending and borrowing",
              "Collateral movements and interest income"
            ],
            [
              "Bridge transfer",
              "Carrying basis across chains"
            ],
            [
              "NFT mint and sale",
              "Collectible treatment and basis including fees"
            ],
            [
              "Swaps",
              "Disposal of input token and basis of output"
            ]
          ]
        }
      },
      {
        "h": "Imports and review",
        "p": [
          "Add wallets and let the tool sync, or import CSVs for unsupported chains. Review each wallet's transaction list and fix items marked unknown or needs review. NFT marketplaces may not be fully indexed, so add missing purchases or sales from exchange records. Check that transfer matching works between your own wallets so it does not report false gains."
        ]
      },
      {
        "h": "Country support and limits",
        "p": [
          "Awaken's reports are primarily designed for US filing, including capital gains and collectibles handling. If you file in Korea, the UK or another country, check whether it supports your rules and forms, or use it for transaction organization and cost basis data while computing final taxes with local software or an accountant. Keep exports of all recorded transactions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Awaken Tax best for?",
        "a": "It is designed for DeFi and NFT-heavy wallets, syncing on-chain activity across EVM chains and Solana to classify transactions for tax."
      },
      {
        "q": "Does Awaken Tax support Solana?",
        "a": "It supports Solana wallets along with EVM chains, though coverage of specific protocols can vary."
      },
      {
        "q": "Can I use Awaken Tax outside the US?",
        "a": "Its reports are primarily US-oriented; check country support before relying on it for your local filing."
      },
      {
        "q": "Do I still need to review transactions in Awaken?",
        "a": "Yes. Complex DeFi and NFT transactions may be misclassified, so review flagged items and add missing data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lp-deposit-not-sale.html",
        "t": "LP deposit not a sale",
        "d": "How liquidity deposits should be categorized."
      },
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "NFT sale tax",
        "d": "Tracking NFT proceeds, basis and fees."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "Bridge transfer cost basis",
        "d": "Carrying basis across chains."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-turbotax-1099-da-import",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Tax Tools",
    "question": "Can I import 1099-DA or exchange reports into TurboTax?",
    "shortQ": "TurboTax supports importing crypto transactions through integrations with exchanges and partners like CoinTracker, and can import certain tax documents, but support for direct 1099-DA import varies by broker and product version. If an import is not available, enter the 1099-DA details manually or import a consolidated CSV. Always review imported proceeds, basis and dates against the actual forms and add transactions the form does not cover, such as self-custody trades.",
    "title": "TurboTax and Crypto 1099-DA Import | AutoCat",
    "desc": "TurboTax can import crypto data from supported exchanges and CoinTracker; direct 1099-DA import varies. Verify imported proceeds, basis and dates and add missing wallets manually.",
    "keywords": "TurboTax 1099-DA import, TurboTax crypto import, TurboTax CoinTracker, enter 1099-DA TurboTax, crypto tax software import 1099-DA, TurboTax crypto 2025",
    "lede": "The new Form 1099-DA means more crypto transactions will arrive as tax documents. TurboTax lets users import crypto data from supported exchanges or partners and enter forms directly. Because 1099-DA reporting is new and basis may be incomplete for noncovered assets, imported numbers should be checked carefully. Self-custody and DeFi transactions usually still need to be entered or imported from a wallet tracker.",
    "short": [
      {
        "b": "Import from supported partners.",
        "t": "TurboTax can pull data from certain exchanges and CoinTracker."
      },
      {
        "b": "1099-DA import varies.",
        "t": "Direct import depends on broker and software version; manual entry is always possible."
      },
      {
        "b": "Review and supplement.",
        "t": "Check basis and proceeds and add missing DeFi or self-custody disposals."
      }
    ],
    "blocks": [
      {
        "h": "Ways to get crypto data into TurboTax",
        "p": [
          "The standard approach is to connect an exchange account or a partner like CoinTracker so transactions flow into Form 8949. Alternatively, you can enter each 1099-DA or consolidated sale manually or import a CSV supported by your version. If basis is missing on a 1099-DA, enter your cost basis and use adjustment codes where needed. Each method should end with a review of the Form 8949 totals."
        ],
        "table": {
          "head": [
            "Method",
            "Best for"
          ],
          "rows": [
            [
              "Exchange partner import",
              "Transactions from supported US exchanges"
            ],
            [
              "CoinTracker import",
              "Multi-wallet and DeFi data synced via CoinTracker"
            ],
            [
              "Manual 1099-DA entry",
              "Small number of forms or direct broker data"
            ],
            [
              "CSV import",
              "When product supports and data is formatted correctly"
            ],
            [
              "Manual additions",
              "Self-custody, DeFi and foreign exchange activity"
            ]
          ]
        }
      },
      {
        "h": "Reviewing 1099-DA data",
        "p": [
          "Check gross proceeds, cost basis, date acquired, date sold and holding period against your records. Watch for blank basis on transferred assets and wrong holding periods if the broker did not know acquisition date. Sales reported without basis should be adjusted on Form 8949, and transactions not reported at all still must be included. Keep the forms and supporting statements."
        ]
      },
      {
        "h": "Common pitfalls",
        "p": [
          "Importing both exchange data and a separate CSV of the same trades causes double counting. Moving data to TurboTax late can leave no time to fix errors. If you use a partner like CoinTracker, ensure its reports match the final tax year and that you are importing the right year. Consult a tax preparer for complex situations."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I import 1099-DA into TurboTax?",
        "a": "Direct import depends on the broker and TurboTax version; many users enter the form manually or import through supported exchange partners or CoinTracker."
      },
      {
        "q": "Does TurboTax import crypto automatically?",
        "a": "It can import from supported exchanges and partners, but self-custody, DeFi and unsupported exchanges usually require manual entry or a CSV import."
      },
      {
        "q": "What if the 1099-DA basis is blank in TurboTax?",
        "a": "Enter your correct cost basis from your records and use the appropriate adjustment so gain is not computed on zero basis."
      },
      {
        "q": "Why is my TurboTax gain higher than expected?",
        "a": "Likely missing basis from noncovered or transferred assets; review each transaction and add acquisition cost and dates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What 1099-DA reports",
        "d": "Fields and coverage on the new form."
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-basis-gaps.html",
        "t": "1099-DA basis gaps",
        "d": "Handling blank or wrong basis."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Reporting crypto sales on the return."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-internal-transfer-false-gains",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Why does my tax tool show huge gains from transfers between my own wallets?",
    "shortQ": "Tax tools sometimes treat a withdrawal from one wallet or exchange and a deposit to another as a sale followed by a new acquisition, producing fake proceeds and gains. The fix is to match the outgoing and incoming transactions and mark them as an internal transfer between your own accounts. Check timestamps, amounts and fees match, tag your own wallet addresses, refresh the report and confirm the false gains disappear.",
    "title": "Internal Transfers: Fixing False Gains in Tax Tools | AutoCat",
    "desc": "Tax tools show false gains when transfers between your own wallets are treated as sales and re-acquisitions. Match send and receive, mark them internal transfers and verify the report.",
    "keywords": "crypto tax tool false gains, internal transfer crypto tax, tax software transfer between own wallets, unmatched transfer Koinly, mark transfer internal CoinTracker, crypto transfer false income",
    "lede": "When you withdraw crypto from an exchange and deposit it into a hardware wallet or another exchange, there is no sale. Tax software, however, may see a disposal on the outgoing side and a separate receipt on the incoming side. If it does not link them, it can report the full amount as proceeds and create taxable gain, or treat the deposit as income. Matching internal transfers is one of the most common fixes in crypto tax reports.",
    "short": [
      {
        "b": "Unmatched transfers look like sales.",
        "t": "The tool treats the outgoing side as a disposition and the incoming side as new income or an acquisition."
      },
      {
        "b": "Match and mark internal.",
        "t": "Link the withdrawal and deposit and label them as a transfer between your own accounts."
      },
      {
        "b": "Review all wallet pairs.",
        "t": "Tag own addresses, check chains and amounts, then regenerate the report."
      }
    ],
    "blocks": [
      {
        "h": "Visualizing the problem",
        "p": [
          "Suppose you bought 1 BTC for 30,000 dollars and moved it from Exchange A to Wallet B. The tool sees a send from A with proceeds 50,000 dollars (current value) and cost 30,000, creating a 20,000 gain, and a receive in B that may be treated as income or a 50,000-basis acquisition. The move was not a sale, and the true basis stays 30,000. Left unfixed, it inflates both income and basis."
        ],
        "table": {
          "head": [
            "Symptom",
            "Cause"
          ],
          "rows": [
            [
              "Huge proceeds with no real sale",
              "Outgoing transfer treated as sale"
            ],
            [
              "Deposit shown as income",
              "Incoming transfer not linked to a transfer"
            ],
            [
              "Duplicate cost basis",
              "Both sides recorded as acquisitions"
            ],
            [
              "Missing cost basis",
              "Outgoing side not linked to original buy"
            ],
            [
              "Fees creating small losses",
              "Network fees paid in crypto can be separate disposals"
            ]
          ]
        }
      },
      {
        "h": "How to fix it in the tool",
        "p": [
          "In most tools, you can edit the transaction type to transfer or internal transfer, or link a send and receive pair using a transfer matching feature. Tag all your wallet addresses and exchange accounts as your own so auto-matching works. Ensure the send and receive amounts match after fees; if the received amount is slightly less due to fees, record the fee separately rather than changing the transfer amount incorrectly."
        ],
        "code": {
          "lines": [
            "// typical fix steps",
            "// 1. find transaction marked as sale or income with no economic trade",
            "// 2. edit type to Transfer / Internal transfer",
            "// 3. link to matching deposit on the destination wallet",
            "// 4. confirm basis carries over and gains become zero",
            "// 5. regenerate tax report and compare totals"
          ]
        }
      },
      {
        "h": "Preventing future false gains",
        "p": [
          "Keep a list of all your addresses and accounts and import them under one tax profile. Avoid using new addresses without tagging them. When moving across chains via bridges, also review bridge matching because it can create similar issues. Reconcile balances after fixing transfers; the final report should show only genuine disposals such as trades, spending and gifts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my tax tool show gains from moving crypto between my wallets?",
        "a": "It is treating the outgoing withdrawal as a sale and the incoming deposit as a new acquisition because the two transactions are not matched as an internal transfer."
      },
      {
        "q": "How do I fix false gains from internal transfers?",
        "a": "Link the send and receive transactions and mark them as an internal transfer between your own accounts, then regenerate the report."
      },
      {
        "q": "Do transfers between exchanges count as sales?",
        "a": "No. Moving assets between accounts you own is not a disposition and your cost basis carries over."
      },
      {
        "q": "What if the amounts differ slightly due to fees?",
        "a": "Record the network fee separately; the transfer principal matches, with the fee treated as a disposal of the fee token where applicable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-wallet-transfer-not-taxable.html",
        "t": "Wallet transfers not taxable",
        "d": "Why own-wallet transfers do not create gain."
      },
      {
        "h": "/qa/crypto-portfolio-reconcile-exchange-balance.html",
        "t": "Reconciling exchange balance",
        "d": "Checking balances after fixing transfers."
      },
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Why trackers show wrong PnL",
        "d": "Other causes of incorrect gains in portfolio tools."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-wrapped-sol-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Is wrapping SOL into wSOL a taxable trade?",
    "shortQ": "Wrapping SOL into wSOL is generally not a taxable trade in most tax frameworks, including US practice, because wSOL is a wrapped representation of the same SOL and you retain the economic position. The basis and holding period of SOL carry over to wSOL, and unwrapping is likewise not a disposal. Tax tools sometimes classify the wrap as a swap, so mark it as an internal transfer or non-taxable wrap. Paying gas fees in SOL is a separate small disposal.",
    "title": "wSOL Wrapping: Taxable Trade or Internal Transfer? | AutoCat",
    "desc": "Wrapping SOL into wSOL is generally not a taxable disposition since it is the same asset in wrapped form. Basis carries over; mark wrap and unwrap as non-taxable internal transfers in tax tools.",
    "keywords": "wSOL taxable, wrapping SOL tax, is wrapping crypto taxable, wrapped SOL cost basis, Solana wrapped SOL tax, wrap unwrap non-taxable",
    "lede": "Solana programs often require SOL in an SPL token form called wrapped SOL, or wSOL. You wrap SOL by sending it to the native mint and receive an equivalent amount of wSOL, and unwrap to get SOL back. Because the underlying asset and value are unchanged, the wrap is a change of representation rather than a sale. Tax tools may confuse it with a swap because it looks like an exchange between two tokens.",
    "short": [
      {
        "b": "Wrapping is not a sale.",
        "t": "wSOL represents the same SOL, so no gain or loss arises on wrap."
      },
      {
        "b": "Basis and holding period carry over.",
        "t": "The cost basis and acquisition date of SOL become those of wSOL."
      },
      {
        "b": "Fix tool classification.",
        "t": "Mark wrap and unwrap as non-taxable internal transfers if software treats them as swaps."
      }
    ],
    "blocks": [
      {
        "h": "Wrapping and unwrapping",
        "p": [
          "For US tax purposes, wrapping SOL into wSOL is generally not treated as a disposition because you have not exchanged your asset for a different economic asset; you hold a wrapped claim on the same SOL. Unwrapping is also non-taxable. When you later swap wSOL for USDC or another token, that swap is a taxable disposal with proceeds equal to the fair market value received and basis carried over from the original SOL."
        ],
        "table": {
          "head": [
            "Action",
            "Tax treatment"
          ],
          "rows": [
            [
              "Wrap SOL to wSOL",
              "Generally non-taxable, basis carries over"
            ],
            [
              "Unwrap wSOL to SOL",
              "Generally non-taxable"
            ],
            [
              "Swap wSOL for USDC",
              "Taxable disposal at fair market value"
            ],
            [
              "Provide wSOL liquidity",
              "Deposit may be non-taxable, LP position tracked"
            ],
            [
              "Gas paid in SOL",
              "Small disposal of SOL for fee"
            ]
          ]
        }
      },
      {
        "h": "How tax tools see it",
        "p": [
          "Automated tools import wrap transactions as swaps between SOL and wSOL and may compute a gain with proceeds at the time of wrap. If not fixed, the wrap looks like a sale and reacquisition, and later sales use a new wSOL basis. Edit the wrap and unwrap transactions to internal transfer or mark SOL and wSOL as linked pair so basis carries."
        ]
      },
      {
        "h": "Record keeping",
        "p": [
          "Keep the wrap and unwrap transaction hashes and the associated SOL balance changes. Note that closing a wSOL account can return rent SOL, which is not income, while the small gas fees are disposals of SOL. If you stake or lend wSOL, the receipts and rewards follow their own tax treatment; track each step and consult a tax adviser for unusual structures."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is wrapping SOL into wSOL taxable?",
        "a": "Generally no. wSOL is a wrapped form of the same SOL, so most tax frameworks treat wrapping as a non-taxable change of representation with basis carried over."
      },
      {
        "q": "What is the cost basis of wSOL?",
        "a": "The same as the SOL you wrapped, including its original acquisition date."
      },
      {
        "q": "Does unwrapping wSOL create a taxable event?",
        "a": "Generally no, for the same reason: you are converting back to SOL without changing the underlying asset."
      },
      {
        "q": "Why does my tax tool show a gain on wrapping SOL?",
        "a": "It misclassified the wrap as a swap; mark the wrap and unwrap as non-taxable internal transfers or linked conversions."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-wrapped-sol-wsol-unwrap-syncnative.html",
        "t": "Wrapped SOL unwrap and syncNative",
        "d": "Technical mechanics of wrapping and unwrapping SOL on Solana."
      },
      {
        "h": "/qa/crypto-portfolio-solana-export-csv.html",
        "t": "Exporting Solana wallet history",
        "d": "Getting Solana transactions for tax tracking."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "Bridge transfer cost basis",
        "d": "Tracking basis across chain conversions."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-bridge-transfer-cost-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "How do I record a cross-chain bridge transfer for taxes?",
    "shortQ": "Record the source-chain transaction and the destination-chain transaction and link them as one transfer. If the bridge moves the same asset by locking on one chain and minting a representation on the other, it is generally not a taxable disposition and your cost basis and holding period carry over. If the bridge swaps into a different asset or token, it may be taxable. Also record bridge fees and gas, because gas paid in crypto can be a disposal of that fee token.",
    "title": "Bridge Transfers and Cost Basis Tracking | AutoCat",
    "desc": "Cross-chain bridge transfers usually carry cost basis to the destination token without tax if no swap occurs, but bridge design and fees matter. Link source and destination transactions.",
    "keywords": "crypto bridge tax, cross-chain transfer cost basis, bridge taxable event, record bridge fees tax, bridge transfer Koinly, native bridge asset tax",
    "lede": "Bridges move crypto between blockchains: lock or burn on the source chain and mint or release on the destination. For taxes, the key question is whether you disposed of your asset or simply moved it in a different form. Lock-and-mint bridges that preserve the same asset generally produce no taxable event, with basis carrying over, while swaps or liquidity-based bridges can create taxable dispositions. Fee tokens and gas add small disposals.",
    "short": [
      {
        "b": "Lock-and-mint: not a sale.",
        "t": "Moving the same asset across chains generally carries basis and holding period."
      },
      {
        "b": "Swaps on bridges can be taxable.",
        "t": "If the bridge exchanges your token for a different asset, treat it as a disposal."
      },
      {
        "b": "Link both sides.",
        "t": "Record source and destination transactions and fees to prevent false gains or missing basis."
      }
    ],
    "blocks": [
      {
        "h": "Classifying the bridge",
        "p": [
          "Canonical bridges usually lock an asset on the source chain and mint a wrapped representation on the destination, or burn and release. Your economic asset is unchanged, so US practice treats this as non-taxable transfer. Some bridges use a liquidity pool or swap your token into a canonical asset, changing the asset you hold, which can be a taxable exchange. Read the bridge's design and test with small amounts."
        ],
        "table": {
          "head": [
            "Bridge type",
            "Likely tax treatment"
          ],
          "rows": [
            [
              "Lock-and-mint of same asset",
              "Non-taxable transfer, basis carries"
            ],
            [
              "Burn-and-mint of same asset",
              "Non-taxable transfer, basis carries"
            ],
            [
              "Liquidity pool swap bridge",
              "Potential taxable exchange into a different token"
            ],
            [
              "Third-party bridge token receipt",
              "May create a new taxable or transfer event depending on design"
            ],
            [
              "Bridge fee and gas",
              "Fee token disposal and possible transaction cost"
            ]
          ]
        }
      },
      {
        "h": "Tracking basis across chains",
        "p": [
          "In tax tools, mark the source send and destination receive as a linked transfer or bridge. If the destination token is a different contract or mint than the source asset, map them as the same economic asset so basis carries. If tools cannot link them automatically, manually edit transaction types and match amounts after deducting fees. Verify the destination balance and later sale gain use the original purchase cost."
        ],
        "code": {
          "lines": [
            "// bridge record fields",
            "// sourceTxHash, sourceChain, sourceAsset, amount sent, fee",
            "// destinationTxHash, destinationChain, destinationAsset, amount received",
            "// link both legs as transfer; note bridge fee in USD for records"
          ]
        }
      },
      {
        "h": "Fees and common pitfalls",
        "p": [
          "Gas on the source chain is paid in the native token, which is a disposition of that token and may produce a small gain or loss. Bridge service fees may be taken in the asset sent or a separate fee token. Receiving slightly less than sent is normal; do not treat the difference as a loss sale if it is a fee. Check that the tax tool does not mark the bridge as a swap and report large false gains."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is bridging crypto taxable?",
        "a": "It depends on the bridge. Lock-and-mint or burn-and-mint of the same asset is generally non-taxable with basis carried over; swaps into different tokens may be taxable."
      },
      {
        "q": "What is my cost basis for the asset received on the destination chain?",
        "a": "For a non-taxable bridge transfer, your original cost basis and holding period carry over to the destination asset."
      },
      {
        "q": "Are bridge fees deductible?",
        "a": "Bridge and gas fees may be treated as transaction costs or disposals of the fee token depending on the rules; keep records of USD value."
      },
      {
        "q": "Why does my tax software show a gain on bridging?",
        "a": "It may have treated the source send as a sale; link the source and destination transactions as a transfer to fix it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-wallet-transfer-not-taxable.html",
        "t": "Wallet transfers not taxable",
        "d": "Why transfers between your own wallets do not trigger gain."
      },
      {
        "h": "/qa/crypto-portfolio-gas-fee-cost-basis.html",
        "t": "Gas fees and cost basis",
        "d": "Recording network fees around transactions."
      },
      {
        "h": "/qa/crypto-portfolio-token-migration-tax.html",
        "t": "Token migration tax",
        "d": "Tracking basis through token contract replacements."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-gas-fee-cost-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Are gas fees added to cost basis or deducted from proceeds?",
    "shortQ": "It depends on the transaction and jurisdiction. Fees directly needed to acquire an asset are generally added to its cost basis; fees to sell or dispose reduce proceeds. In swaps, the gas fee often adds to the basis of the acquired asset or reduces proceeds from the disposed asset. Gas paid in crypto is also a disposal of that crypto, which can create a small gain or loss. Record every fee in USD at the transaction time and follow your tax country's rules.",
    "title": "Gas Fees: Cost Basis or Selling Expense? | AutoCat",
    "desc": "Transaction fees to buy or transfer into basis, fees to sell reduce proceeds, depending on tax rules. Gas paid in crypto is also a disposal of the fee token; record USD values.",
    "keywords": "gas fee cost basis crypto, are gas fees deductible crypto tax, transaction fees crypto cost basis, gas fee disposal tax, ETH gas fee tax basis, crypto fee tax treatment",
    "lede": "Network fees are a real cost of crypto transactions, but tax treatment is not one-size-fits-all. The general principle in many systems is that costs of acquiring or disposing of an asset adjust basis or proceeds, while unrelated fees may not be deductible. On top of that, paying gas in ETH, SOL or another token is itself a disposition of those tokens, which can realize capital gain. Good record-keeping separates these pieces.",
    "short": [
      {
        "b": "Acquisition fees add to basis.",
        "t": "Gas and fees necessary to buy or receive an asset can increase its basis."
      },
      {
        "b": "Sale fees reduce proceeds.",
        "t": "Fees directly tied to selling reduce proceeds and therefore gain."
      },
      {
        "b": "Gas paid in crypto is a disposal.",
        "t": "The fee tokens are sold at market value, potentially creating gain or loss."
      }
    ],
    "blocks": [
      {
        "h": "General treatment by transaction type",
        "p": [
          "In the United States, costs to acquire an asset, including fees, are capitalized into basis, and costs to sell reduce amount realized. For a swap, fees may increase the basis of the new asset and the disposed asset's proceeds may be net of selling costs, depending on method. In the UK, allowable costs include fees for acquisition and disposal. In Korea, deductible expenses are limited by law; check whether exchange fees qualify. Gas paid in a volatile token means disposing of that token, so compute gain on the fee amount."
        ],
        "table": {
          "head": [
            "Transaction",
            "Fee treatment"
          ],
          "rows": [
            [
              "Buy crypto",
              "Add exchange and network fees to cost basis"
            ],
            [
              "Sell crypto",
              "Subtract selling fees from proceeds"
            ],
            [
              "Swap token A for B",
              "Fee may add to basis of B or reduce A proceeds"
            ],
            [
              "Move between own wallets",
              "Fee generally not deductible; fee token disposal"
            ],
            [
              "Failed transaction",
              "Fee paid but no asset acquired; limited deduction"
            ],
            [
              "Staking or claiming rewards",
              "Fee may reduce income or add to basis depending on rules"
            ]
          ]
        }
      },
      {
        "h": "Recording gas paid in crypto",
        "p": [
          "If you pay gas in ETH, you disposed of ETH equal to the fee's USD value at the time. Your gain or loss on that ETH is the fee value minus the ETH basis, usually small. Then the fee itself may be added to the basis of what you acquired or reduce proceeds. Log the fee amount, the token used and the USD price at the timestamp from the transaction."
        ],
        "code": {
          "lines": [
            "// fee record example",
            "// txHash, date, feeToken ETH, feeAmount 0.002, usdValue 6.00",
            "// disposal of ETH: proceeds 6.00, basis = 0.002 * ETH average cost",
            "// acquisition of token X: add 6.00 to cost basis if permitted"
          ]
        }
      },
      {
        "h": "Avoiding double counting",
        "p": [
          "Tax tools sometimes include the gas fee in the swap's proceeds and also record it separately. Check how your software handles it. For Korean crypto tax, determine whether fees are deductible as necessary expenses and whether exchange fees include VAT; keep statements. For small fees, precision matters less than consistency and documentation."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are gas fees added to crypto cost basis?",
        "a": "Fees to acquire an asset are generally added to its cost basis, while fees to sell reduce proceeds, depending on your tax jurisdiction."
      },
      {
        "q": "Is paying gas in ETH a taxable event?",
        "a": "Yes, paying gas in crypto disposes of that crypto at fair market value, which can create a small capital gain or loss."
      },
      {
        "q": "Can I deduct gas fees for failed transactions?",
        "a": "Individual deductions for failed transaction fees are generally limited; the gas token disposal still occurs, but the fee itself is often not deductible."
      },
      {
        "q": "How do I record fees for tax software?",
        "a": "Record the fee amount, token, date, USD value and transaction hash, and check that the tool does not count the fee twice."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-failed-transaction-gas.html",
        "t": "Failed transaction gas",
        "d": "Gas spent on failed transactions."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "Bridge transfers and basis",
        "d": "Fees and basis across cross-chain transfers."
      },
      {
        "h": "/qa/crypto-tax-korea-vat-on-exchange-fees.html",
        "t": "Korean exchange fees and VAT",
        "d": "How trading fees appear on Korean exchange statements."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-failed-transaction-gas",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Can I deduct gas from a failed transaction?",
    "shortQ": "The network still charges gas for a failed transaction, so the fee is spent, but tax treatment is usually unfavorable for individuals: the fee is generally not deductible for personal or investment expenses under US rules, and the crypto used to pay gas is still disposed of at market value, which can create a small gain or loss. You cannot add failed-transaction gas to the cost basis of an asset you did not acquire. Businesses may deduct ordinary and necessary business expenses. Keep the transaction hash and receipt for records.",
    "title": "Failed Transaction Gas: Deductible Expense? | AutoCat",
    "desc": "Gas spent on failed transactions is still paid and the gas token is disposed of, but the fee is generally not deductible for individuals and cannot be added to basis of an asset not acquired.",
    "keywords": "failed transaction gas tax, deduct gas failed transaction, reverted transaction gas fee tax, crypto failed tx loss, gas fee deduction US",
    "lede": "A reverted or failed crypto transaction still consumes gas because miners or validators include the attempted transaction and charge for computation. Users often wonder if that wasted fee is a loss or expense. For individuals, the answer is usually limited: personal expenses are not deductible, miscellaneous itemized deductions are suspended for federal purposes, and there is no asset acquired to attach the cost to. The crypto paid as gas is still a disposal that must be tracked.",
    "short": [
      {
        "b": "Fees are still charged.",
        "t": "Failed transactions consume gas and are charged on chain, and the fee can still be counted in cost basis."
      },
      {
        "b": "No basis to attach.",
        "t": "You cannot add failed gas to an asset you never received."
      },
      {
        "b": "Gas token disposal still counts.",
        "t": "The ETH or SOL paid is disposed of at market value, and individuals usually cannot deduct the fee."
      }
    ],
    "blocks": [
      {
        "h": "Why the fee is usually not deductible",
        "p": [
          "In the US, investment expenses for individuals are generally not deductible as miscellaneous itemized deductions in current law, and personal transaction costs are not deductible. A failed transaction produces no acquired asset, so the fee cannot be capitalized into basis. The crypto used to pay the fee is disposed of, so you report proceeds equal to the fee value and subtract its basis, producing a tiny gain or loss. For business taxpayers, ordinary and necessary transaction fees may be deductible business expenses."
        ],
        "table": {
          "head": [
            "Taxpayer and situation",
            "Likely treatment"
          ],
          "rows": [
            [
              "Individual personal transaction",
              "Fee not deductible; gas token disposal recorded"
            ],
            [
              "Individual investment transaction",
              "Fee generally not currently deductible; basis disposal"
            ],
            [
              "Business transaction",
              "May deduct as ordinary business expense"
            ],
            [
              "Failed acquisition",
              "No asset basis to add fee to"
            ],
            [
              "Failed transfer to own wallet",
              "Not a disposal of principal, only fee token disposal"
            ]
          ]
        }
      },
      {
        "h": "How to record failed transactions",
        "p": [
          "Include the failed transaction in your records as a fee disposal with zero asset received. Tax tools sometimes flag or ignore failed transactions; check that your balances still reconcile. The amount is usually small, so the main goal is completeness and avoiding tools treating reverted swaps as completed trades. Save the transaction hash, receipt status and reason for the failure."
        ]
      },
      {
        "h": "Business and other jurisdictions",
        "p": [
          "For businesses, failed transaction fees may be ordinary expenses if incurred in business, and should be documented in bookkeeping. Rules differ in Korea, the UK and other countries: for example, allowable expenses related to income may be deductible in some systems if directly connected. Consult a local tax professional for large failed fees such as deployment or bridge transactions that revert and cost significant gas."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I deduct gas from a failed crypto transaction?",
        "a": "For US individuals, generally not. It is a personal or investment expense that is usually not deductible and cannot be added to basis of an asset not acquired."
      },
      {
        "q": "Is the gas token still disposed of on a failed transaction?",
        "a": "Yes. Paying gas in ETH or SOL is a disposal of that crypto at market value even if the transaction failed."
      },
      {
        "q": "What about business failed transactions?",
        "a": "Businesses may deduct ordinary and necessary transaction fees as business expenses if properly documented."
      },
      {
        "q": "Should I include failed transactions in tax records?",
        "a": "Yes, record them as fee disposals with no asset received so balances reconcile and reverted swaps are not misreported as completed trades."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-gas-fee-cost-basis.html",
        "t": "Gas fees and cost basis",
        "d": "How normal transaction fees are treated."
      },
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Why trackers show wrong PnL",
        "d": "Reverted transactions that confuse portfolio tools."
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "Record retention periods",
        "d": "How long to keep transaction and fee records."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-lp-deposit-not-sale",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Is adding liquidity to a DeFi pool a taxable sale?",
    "shortQ": "It depends on the jurisdiction and the protocol. In the US and UK, depositing tokens into a liquidity pool and receiving LP tokens is often analyzed as a taxable exchange because you give up your tokens for a different asset or contractual position, so a gain or loss may be realized. Some non-custodial designs may be treated as a non-taxable move. Korea's DeFi rules are still pending. Many trackers default to non-taxable deposit, so review with a tax adviser and record the LP token basis.",
    "title": "DeFi LP Deposits and Tax: Sale or Not? | AutoCat",
    "desc": "Whether a DeFi LP deposit is taxable depends on jurisdiction and protocol. US and UK may treat receiving LP tokens as an exchange; some designs are non-taxable. Track basis and get advice.",
    "keywords": "LP deposit taxable, DeFi liquidity pool tax, adding liquidity tax US, LP token cost basis, providing liquidity taxable event, uniswap LP deposit tax",
    "lede": "Automated market makers let users deposit token pairs into a liquidity pool and receive LP tokens representing their share. Tax authorities have limited specific guidance on DeFi. The general property exchange principles can apply: if you transfer ownership of your tokens to a pool and receive a different asset in return, some jurisdictions treat that as a disposition at fair market value. Whether the pool deposit is considered a sale affects when you recognize gain and what your LP token basis is.",
    "short": [
      {
        "b": "Often treated as an exchange.",
        "t": "Receiving LP tokens for deposited assets can be a taxable disposition in the US and UK."
      },
      {
        "b": "Design and jurisdiction matter.",
        "t": "Some non-custodial pools or local rules may treat deposits as non-taxable transfers."
      },
      {
        "b": "Track LP basis.",
        "t": "If taxable, LP token basis equals the value of contributed assets; if not, carry basis."
      }
    ],
    "blocks": [
      {
        "h": "Two common approaches",
        "p": [
          "Under the exchange approach, contributing token A and token B to the pool is a disposal at fair market value, producing capital gain or loss; your LP token basis is the fair market value of the contributed assets. Under the non-sale approach, you still own an interest in the same underlying assets, the deposit is not a taxable event, and your basis carries into the LP position. Tax software may choose either by default, so check and adjust to a defensible position."
        ],
        "table": {
          "head": [
            "Jurisdiction or tool",
            "Typical treatment of LP deposit"
          ],
          "rows": [
            [
              "United States",
              "Often analyzed as an exchange or disposition when LP tokens received"
            ],
            [
              "United Kingdom",
              "Likely a disposal if tokens exchanged for LP tokens, per property principles"
            ],
            [
              "Korea",
              "Pending enforcement decree; likely disposal or transfer analysis"
            ],
            [
              "DeFi tax tools",
              "May default to non-taxable deposit or swap; review settings"
            ],
            [
              "Withdrawal",
              "Taxable gain or loss based on value received minus remaining basis"
            ]
          ]
        }
      },
      {
        "h": "Basis and withdrawal",
        "p": [
          "On withdrawal, you receive tokens representing your share plus accumulated fees. Under the exchange approach, proceeds equal the fair market value of the tokens received, and you subtract the remaining LP token basis, realizing gain or loss; fees earned during the position may also be income. Under the non-sale approach, you adjust basis through the position and recognize gain on withdrawal or swaps. In both cases, impermanent loss is only realized on withdrawal."
        ]
      },
      {
        "h": "Practical records",
        "p": [
          "Record the deposit transaction, token amounts and USD values, pool address, LP token amount and fees. Record fee accrual and any reward claim separately. If your tax tool classifies the deposit as a swap, change it to the position matching your filing treatment, and keep a note explaining. Get advice for large concentrated liquidity positions and cross-chain pools."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is providing liquidity to a DeFi pool a taxable event?",
        "a": "Often it is treated as a taxable exchange under US and UK principles because the pool receives your tokens and you receive LP tokens, but treatment depends on jurisdiction and protocol design."
      },
      {
        "q": "What is the cost basis of LP tokens?",
        "a": "If the deposit is taxable, basis equals the fair market value of the contributed assets; if non-taxable, your existing basis carries into the LP position."
      },
      {
        "q": "Are LP fees taxed separately?",
        "a": "Yes. Trading fees earned are generally ordinary income when earned or accrued, in addition to any gain or loss on the LP position."
      },
      {
        "q": "How does Korea treat LP deposits?",
        "a": "Korea's DeFi rules are still pending in the enforcement decree; consult a Korean tax adviser before the 2029 start."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lp-rewards-tax.html",
        "t": "LP trading fee taxation",
        "d": "How liquidity pool fees are taxed as income."
      },
      {
        "h": "/qa/crypto-tax-korea-defi-lending-tax.html",
        "t": "Korea DeFi tax outlook",
        "d": "Korea's pending rules for DeFi."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "Bridge transfer basis",
        "d": "Tracking basis through another DeFi operation."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-lp-rewards-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "How are LP trading fees taxed?",
    "shortQ": "Trading fees earned by liquidity providers are generally ordinary income when earned, accrued or claimed, valued at fair market value at that time, and that value becomes part of your basis in the LP position or add to the value of your LP tokens. If fees are auto-compounded into the pool position, you may still have income as they accrue, though practical reporting often uses claim or withdrawal events. When you withdraw, proceeds minus basis produce capital gain or loss. Keep pool fee statements and price records.",
    "title": "LP Trading Fees: Income and Cost Basis | AutoCat",
    "desc": "Liquidity pool trading fees are generally ordinary income when earned or claimed at fair market value, adding to LP basis. Withdrawal then realizes capital gain or loss.",
    "keywords": "LP rewards tax, liquidity pool fees income, DeFi LP fee tax US, LP token basis increase, crypto LP rewards cost basis, accrued fees tax",
    "lede": "Liquidity providers earn a share of trading fees from swaps in the pool. Tax authorities generally treat those fees as income when they are earned or received, similar to interest. Because in many AMMs fees accrue inside the pool and increase the value of LP tokens rather than being paid out separately, determining the income timing can be tricky. The goal is to avoid both missing the income and taxing the same value again as capital gain on withdrawal.",
    "short": [
      {
        "b": "Fees are ordinary income.",
        "t": "Trading fees earned by LPs are generally income when earned, accrued or claimed."
      },
      {
        "b": "Income value adds to basis.",
        "t": "Amounts reported as income increase the LP position's cost basis."
      },
      {
        "b": "Withdrawal realizes capital gain.",
        "t": "Proceeds from withdrawing minus basis give capital gain or loss."
      }
    ],
    "blocks": [
      {
        "h": "Income timing for accrued fees",
        "p": [
          "In protocols where fees accumulate in the pool and increase the LP token's redeemable value, some taxpayers report fee income when they claim or withdraw; others compute accrual. The IRS has not issued detailed AMM guidance, so consistency and documentation matter. Many tax tools treat fees as income on withdrawal or when pooled and may include them in proceeds, so check the method and avoid double counting income and basis."
        ],
        "table": {
          "head": [
            "Reward type",
            "Likely treatment"
          ],
          "rows": [
            [
              "Swap trading fees accrued in pool",
              "Income when earned or claimed; add to LP basis"
            ],
            [
              "Separate farm or liquidity mining rewards",
              "Income at receipt; new asset basis"
            ],
            [
              "Bonus APR token rewards",
              "Income when received"
            ],
            [
              "Compounded fees inside LP token",
              "May be included in withdrawal calc or accrued income"
            ],
            [
              "Withdrawal proceeds",
              "Capital gain or loss on LP position"
            ]
          ]
        }
      },
      {
        "h": "Calculating gain on withdrawal",
        "p": [
          "Example: you deposit 1 ETH and 2,000 USDC worth 4,000 dollars, which is your LP basis if the deposit is taxable. Fees accrue to 200 dollars and are reported as income, raising basis to 4,200. On withdrawal you receive assets worth 4,500. The capital gain is 300 dollars, while the 200 fee income was already reported, so total economic gain of 500 is accounted for correctly."
        ],
        "code": {
          "lines": [
            "// LP accounting example",
            "// deposit basis = 4,000",
            "// fee income reported = 200 -> basis = 4,200",
            "// withdrawal value = 4,500",
            "// capital gain = 4,500 - 4,200 = 300",
            "// total gain taxed = 200 income + 300 capital"
          ]
        }
      },
      {
        "h": "Records and tools",
        "p": [
          "Keep records of pool deposits, withdrawals, fee accrual estimates, claims and transaction fees. Some tax tools import LP positions and split income and basis automatically, but review the classification. For Korean filing, DeFi income rules are still pending, so keep detailed records now. Consult a tax adviser for large or concentrated positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are LP fees taxable as income?",
        "a": "Yes. Trading fees earned by liquidity providers are generally ordinary income when earned, accrued or claimed, valued at fair market value."
      },
      {
        "q": "Do LP fees increase my cost basis?",
        "a": "If you report the fee amount as income, that amount is generally added to your basis in the LP position or reward tokens, reducing future capital gain."
      },
      {
        "q": "Are LP rewards different from trading fees?",
        "a": "Yes. Liquidity mining or farm rewards are usually separate token incentives taxed as income at receipt, while trading fees are the pool's share of swap fees."
      },
      {
        "q": "How are LP fees treated in Korea?",
        "a": "Korea's DeFi rules are still pending; likely income at receipt or accrual, but confirm with current guidance and a tax adviser."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lp-deposit-not-sale.html",
        "t": "LP deposit tax treatment",
        "d": "Whether adding liquidity is a taxable sale."
      },
      {
        "h": "/qa/crypto-portfolio-staking-reward-cost-basis.html",
        "t": "Staking reward cost basis",
        "d": "Similar income-at-receipt tracking for rewards."
      },
      {
        "h": "/qa/crypto-tax-us-defi-lending-interest-tax.html",
        "t": "US DeFi income tax",
        "d": "DeFi income rules in the United States."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-lending-interest-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "How is interest earned from crypto lending taxed?",
    "shortQ": "Interest earned from lending crypto, whether through a centralized platform or DeFi protocol, is generally ordinary income when received or made available to you, valued at fair market value at that time. That value becomes your cost basis in the interest tokens. Lending principal itself is not a taxable sale, and moving the same asset into a lending platform is generally a transfer. Borrowing is not income, but liquidations and swaps are taxable dispositions. Record accruals, claims and rates.",
    "title": "Crypto Lending Interest Tax Treatment | AutoCat",
    "desc": "Crypto lending interest is ordinary income when received or available at fair market value, adding to basis. Principal lending is not a sale; liquidations and swaps are taxable.",
    "keywords": "crypto lending interest tax, DeFi interest income, crypto savings account tax, interest income cost basis crypto, lending crypto taxable, Celsius BlockFi interest tax",
    "lede": "Crypto lending products pay interest for supplying assets to borrowers. Tax systems generally treat interest as ordinary income, not capital gain, when it is received or accrued. The exact timing can depend on whether interest is paid out, reinvested or accrued in a platform account. Meanwhile, the principal lent remains your property for tax purposes, so a deposit is not a sale, but losing it through a platform collapse can raise loss questions.",
    "short": [
      {
        "b": "Interest is ordinary income.",
        "t": "Report interest when received or made available, at fair market value."
      },
      {
        "b": "Basis equals income value.",
        "t": "The tokens or value received become your basis for later sale."
      },
      {
        "b": "Principal is not a sale.",
        "t": "Lending your crypto is generally a transfer; liquidation or swaps are taxable."
      }
    ],
    "blocks": [
      {
        "h": "Timing and valuation",
        "p": [
          "For cash-basis taxpayers, interest is generally recognized when received or made available without restriction. Platforms that credit interest daily or monthly may report it on statements; you should follow actual availability. DeFi accrual can be continuous, and practical reporting often uses claim or withdrawal events with a reasonable method. Value interest in USD at the time of receipt. Interest in the same token or a different reward token gets basis equal to the value reported."
        ],
        "table": {
          "head": [
            "Event",
            "Tax treatment"
          ],
          "rows": [
            [
              "Deposit crypto to lend",
              "Generally not a sale; retain basis"
            ],
            [
              "Interest credited",
              "Ordinary income at FMV"
            ],
            [
              "Interest auto-compounded",
              "Record each accrual or use reasonable method"
            ],
            [
              "Withdrawal of principal and interest",
              "No gain on principal; interest already taxed"
            ],
            [
              "Borrowing against collateral",
              "Not income; repayment not deductible"
            ],
            [
              "Collateral liquidation",
              "Taxable sale of collateral"
            ]
          ]
        }
      },
      {
        "h": "Platform failures and losses",
        "p": [
          "If a lending platform becomes insolvent, lost principal is difficult to deduct for individuals under current US rules unless a specific theft or worthless security rule applies. Bankruptcy claims may result in recoveries later. Keep statements, withdrawal requests, platform communications and proof of balances. Similar considerations apply to earn products where assets are lent to third parties."
        ]
      },
      {
        "h": "Records for lending",
        "p": [
          "Keep monthly statements or transaction exports showing interest amounts, dates and token prices. Some centralized platforms issue 1099-INT or 1099-MISC for interest; DeFi does not, so you compute yourself. If lending is a business, interest may be self-employment income. For Korean tax planning, check whether interest is treated as income at receipt or virtual asset gain under the pending rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is crypto lending interest taxable?",
        "a": "Yes. Interest earned from lending crypto is generally ordinary income when received or made available, valued at fair market value."
      },
      {
        "q": "Do I pay tax when I deposit crypto into a lending platform?",
        "a": "Generally no. Lending your crypto is not a sale if you retain the right to withdraw the same asset, though reward tokens and protocols may vary."
      },
      {
        "q": "What basis do interest tokens have?",
        "a": "The fair market value reported as income at receipt becomes the cost basis for those tokens."
      },
      {
        "q": "Is borrowing crypto taxable?",
        "a": "Borrowing is not income, but liquidating collateral to repay the loan is a taxable disposition of the collateral."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-defi-lending-interest-tax.html",
        "t": "US DeFi lending tax",
        "d": "US treatment of DeFi interest and rewards."
      },
      {
        "h": "/qa/crypto-tax-korea-defi-lending-tax.html",
        "t": "Korea DeFi lending tax outlook",
        "d": "Korea's pending rules for lending income."
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Liquidation tax loss",
        "d": "What happens when collateral is liquidated."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-liquidation-tax-loss",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Can I claim a loss on a crypto liquidation?",
    "shortQ": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with your cost basis in the collateral. If the collateral was worth less than your basis, you have a capital loss that can offset capital gains and limited ordinary income. Liquidation fees reduce proceeds. The loss is a capital loss, not a separate deduction for the debt, and it may not help if your jurisdiction does not allow offsets or requires specific reporting.",
    "title": "Crypto Liquidation: Reporting the Loss | AutoCat",
    "desc": "Crypto liquidation is a taxable sale of collateral at the liquidation value. Compare that value minus fees with your basis to report a capital loss; the loss offsets capital gains subject to rules.",
    "keywords": "crypto liquidation tax loss, liquidation capital loss, collateral liquidation tax, report margin liquidation loss, leveraged crypto liquidation tax, DeFi liquidation loss",
    "lede": "When a leveraged position or loan falls below maintenance margin, the platform or protocol sells your collateral to repay the debt. For tax, that sale is a disposition of the collateral, and the price is the liquidation value, not the peak price you paid. If the sale value is below your cost basis, the result is a capital loss. The borrowed amount was not income, so repaying it does not create a deduction; only the collateral sale does.",
    "short": [
      {
        "b": "Liquidation is a sale.",
        "t": "Collateral is disposed of at the liquidation price, producing capital gain or loss."
      },
      {
        "b": "Loss = liquidation value minus basis.",
        "t": "Net of liquidation fees, compare with your cost basis."
      },
      {
        "b": "Capital loss limits apply.",
        "t": "Losses offset capital gains; only limited ordinary income offset in the US."
      }
    ],
    "blocks": [
      {
        "h": "How the gain or loss is computed",
        "p": [
          "Suppose you bought 2 ETH at 3,000 dollars each for a 6,000 dollar basis. A loan is liquidated when ETH falls to 1,800, and 2 ETH are sold for 3,600 dollars to repay debt and fees. Your capital loss is 2,400 dollars, the liquidation proceeds minus basis. The fact that the proceeds went to repay the lender does not change the calculation. Liquidation penalties and swap fees reduce proceeds or are treated as transaction costs depending on the platform."
        ],
        "table": {
          "head": [
            "Item",
            "Amount"
          ],
          "rows": [
            [
              "Cost basis of collateral",
              "6,000"
            ],
            [
              "Liquidation sale value",
              "3,600"
            ],
            [
              "Liquidation fees",
              "Reduce proceeds"
            ],
            [
              "Capital loss",
              "2,400 before fees"
            ],
            [
              "Tax use in US",
              "Offsets capital gains, up to $3,000 ordinary income per year"
            ]
          ]
        }
      },
      {
        "h": "What is not deductible",
        "p": [
          "The loan principal was not taxable income when borrowed, so repaying it creates no deduction. Interest paid on the loan may be deductible as investment interest in some cases if you itemize and meet rules, but consumer or personal interest generally is not. The loss is not an ordinary bad debt; it is a capital loss from selling the collateral. In Korea, losses may not carry forward under current plans and only offset same-year gains."
        ]
      },
      {
        "h": "Records and reporting",
        "p": [
          "Download liquidation transaction records from the platform showing the sale price, collateral sold, fees and debt repaid. Tax tools may misclassify liquidations as ordinary transfers or missing basis; review and edit. Report the capital loss on your return with the acquisition date and basis. If a liquidation happened through a DeFi protocol, use on-chain transaction data and logs to reconstruct the amounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I claim a loss when my crypto position is liquidated?",
        "a": "Yes. Liquidation is a sale of your collateral at the liquidation value, and if that value is below your cost basis, you have a capital loss."
      },
      {
        "q": "Does the lost collateral count as a theft or casualty loss?",
        "a": "No. It is a disposition by sale to repay debt, so the capital gain or loss rules apply."
      },
      {
        "q": "Is the loan repayment deductible?",
        "a": "No. The borrowed funds were not income when received, so repaying principal is not a deduction; interest may have limited deductibility."
      },
      {
        "q": "How much capital loss can offset ordinary income?",
        "a": "In the US, individual capital losses offset capital gains and up to $3,000 of ordinary income per year, with the rest carried forward."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-lending-interest-tax.html",
        "t": "Crypto lending interest tax",
        "d": "Interest income and borrowing basics."
      },
      {
        "h": "/qa/crypto-tax-us-wash-sale-rule-crypto.html",
        "t": "Wash-sale rule and crypto",
        "d": "Whether rebuying after a liquidation loss triggers wash-sale limits."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Reporting capital losses",
        "d": "Where to report the liquidation loss on your return."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-airdrop-cost-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "What cost basis do airdropped tokens have when I sell them?",
    "shortQ": "Under US rules, if you recognized an airdrop as ordinary income when you gained control of the tokens, your cost basis is the fair market value reported at receipt, and selling them later taxes only the gain above that value. If an airdrop was not taxable at receipt because it had zero value or no control, the basis may be zero. Korean rules are still pending on gift versus income treatment, but the value recognized at receipt generally becomes basis. Record date, amount and price.",
    "title": "Airdrop Cost Basis: Zero vs Fair Market Value | AutoCat",
    "desc": "Airdropped tokens usually get a cost basis equal to the fair market value recognized as income at receipt. If the airdrop had zero value or was not income, basis may be zero.",
    "keywords": "airdrop cost basis, airdrop token basis tax, cost basis airdropped crypto, zero basis airdrop, airdrop income and basis, airdrop sale gain calculation",
    "lede": "When you receive an airdrop, the same event can create income and set a cost basis. Under US Rev. Rul. 2019-24 and Rev. Rul. 2023-14 principles, airdropped tokens received with dominion and control are ordinary income at fair market value, and that value becomes their basis. This prevents double taxation when you later sell. If no income was recognized, the basis is generally zero, so the entire sale proceeds are gain.",
    "short": [
      {
        "b": "Income value becomes basis.",
        "t": "Report airdrop income at fair market value on receipt, and use that value as cost basis."
      },
      {
        "b": "No income means zero basis.",
        "t": "If the airdrop was not taxable at receipt, the basis may be zero and the full sale is gain."
      },
      {
        "b": "Track claim date and price.",
        "t": "Keep the claim transaction, quantity and USD value to support basis."
      }
    ],
    "blocks": [
      {
        "h": "Two scenarios",
        "p": [
          "If you reported income, selling the airdropped tokens produces capital gain equal to proceeds minus the reported value. If the airdrop was spam or had no market and you did not recognize income, its basis is zero; selling later rarely yields material gain unless the spam token surprisingly has value. Some airdrops are received in exchange for actions that may be compensation or business income, which also starts basis at the income value."
        ],
        "table": {
          "head": [
            "Scenario",
            "Income at receipt",
            "Cost basis"
          ],
          "rows": [
            [
              "Airdrop received and controlled with value",
              "FMV ordinary income",
              "FMV at receipt"
            ],
            [
              "Airdrop with zero or no market value",
              "Zero or no income",
              "Zero basis"
            ],
            [
              "Airdrop not claimed or inaccessible",
              "Depends on control",
              "Basis when recognized"
            ],
            [
              "Airdrop as compensation for services",
              "Compensation income",
              "FMV at receipt"
            ],
            [
              "Spam token airdrop",
              "Generally no income",
              "Zero, ignore unless sold"
            ]
          ]
        }
      },
      {
        "h": "Selling airdropped tokens",
        "p": [
          "When you sell, use the recorded basis for the units sold. Under average cost or pooling systems like Korea and the UK, airdropped tokens enter the average pool at the income value and affect average cost for future disposals. Record the receipt date as acquisition date for holding period purposes. If a token was received in multiple tranches, track each tranche."
        ]
      },
      {
        "h": "Practical recording",
        "p": [
          "Log airdrop date, project, token contract, amount, price source and USD value, plus claim transaction hash and any gas paid. Gas to claim may add to basis or be treated as a fee disposal. If a project distributes tokens through a vesting contract, record when tokens become claimable and when claimed, as timing affects income."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the cost basis of airdropped tokens?",
        "a": "If you reported the airdrop as income, your basis is the fair market value at receipt; if it was not taxable or had zero value, basis is generally zero."
      },
      {
        "q": "Do I pay capital gains tax when I sell airdropped tokens?",
        "a": "Yes, on the difference between sale proceeds and the value already reported as income at receipt."
      },
      {
        "q": "What if I never paid income tax on an airdrop?",
        "a": "If it was not income because you lacked control or value, basis may be zero; otherwise you should have reported income and can still use fair market value basis if supported by records."
      },
      {
        "q": "Does claiming gas add to airdrop basis?",
        "a": "Gas paid to claim may be treated as a transaction cost or fee disposal depending on jurisdiction; record it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-airdrop-revenue-ruling-2019-24.html",
        "t": "Rev. Rul. 2019-24 airdrops",
        "d": "US airdrop income and basis rules."
      },
      {
        "h": "/qa/crypto-portfolio-spam-token-airdrop-ignore.html",
        "t": "Spam token airdrops",
        "d": "Handling unsolicited worthless tokens."
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Korea airdrop tax",
        "d": "Korea's pending gift versus income treatment."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-spam-token-airdrop-ignore",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Are spam tokens airdropped to my wallet taxable income?",
    "shortQ": "Generally no. Unsolicited spam or scam tokens sent to your wallet usually have no real market value and you did not earn them, so they are not taxable income. Do not interact with them because approving or swapping can drain your wallet. In tax tools, hide or mark them as zero value spam rather than income; if you somehow sell one, report proceeds with zero basis. Keep screenshots and transaction hashes if the token is later relevant.",
    "title": "Spam Token Airdrops: Ignore or Report? | AutoCat",
    "desc": "Spam tokens airdropped to wallets are generally not taxable income because they have no real value. Do not interact with them; hide them in tax tools and avoid approvals that can drain funds.",
    "keywords": "spam token airdrop tax, unsolicited token income, scam airdrop taxable, ignore spam tokens tax software, spam token airdrop, crypto dust airdrop tax",
    "lede": "Scammers often send random tokens or NFTs to wallet addresses in airdrop phishing campaigns. The tokens may appear in wallets with fake prices and websites promising rewards for claiming or swapping. They are bait to get users to connect wallets and approve transactions. For tax purposes, unsolicited spam tokens with no real market and no income event are not taxable receipts, and tax software may wrongly treat them as income or airdrops if it reads every incoming token.",
    "short": [
      {
        "b": "Usually not income.",
        "t": "Spam tokens have no genuine value and were not earned, so no taxable income arises."
      },
      {
        "b": "Do not interact.",
        "t": "Swapping or approving spam tokens can compromise your wallet."
      },
      {
        "b": "Hide in tax tools.",
        "t": "Mark spam tokens as zero-value or ignore them so they do not inflate income or basis."
      }
    ],
    "blocks": [
      {
        "h": "Why spam is not taxable income",
        "p": [
          "Income requires accessioned wealth with value you control. Spam tokens are typically locked or designed so that only interacting with a malicious contract makes them visible or sellable, and they have no real market. If there is no realizable value and no genuine receipt, there is no income. Airdrops of legitimate project tokens with a market and real claim mechanism may be taxable; distinguish them by project reputation, contract, liquidity and ability to sell without approving risky contracts."
        ],
        "table": {
          "head": [
            "Token type",
            "Tax treatment"
          ],
          "rows": [
            [
              "Legitimate airdrop with market and claim",
              "Income at FMV when controlled"
            ],
            [
              "Unsolicited spam token",
              "No income; hide or zero value"
            ],
            [
              "Scam token promising claim website",
              "No income; do not interact"
            ],
            [
              "Token with fake displayed price",
              "No income unless real market exists"
            ],
            [
              "Sold spam token",
              "Report proceeds with zero basis if any"
            ]
          ]
        }
      },
      {
        "h": "How to handle in portfolio tools",
        "p": [
          "Tax tools and trackers may import every token transfer and create an income event or an asset balance for spam. Review imported transactions for unknown tokens, mark them as spam or zero-value, and edit out income. If the tool cannot hide them, add a manual adjustment and keep a list of ignored token contracts. Never count spam tokens as a tax loss either."
        ]
      },
      {
        "h": "Wallet safety",
        "p": [
          "Do not visit links in token names or NFT descriptions, do not swap the token, and do not sign approvals for unknown contracts. Revoke unnecessary token approvals periodically using a trusted tool. If you accidentally interacted, move valuable assets to a new wallet. Keep records of suspicious tokens in case you need to explain transactions to authorities."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I owe tax on scam tokens airdropped to my wallet?",
        "a": "Generally no. Unsolicited spam tokens with no real value are not taxable income, and you should not interact with them."
      },
      {
        "q": "Why does my tax tool show income from a spam token?",
        "a": "It may treat every incoming token transfer as an airdrop; mark the token as spam or zero value and remove the income entry."
      },
      {
        "q": "Can I claim a loss for spam tokens?",
        "a": "No. They have no cost basis or value, so there is no loss to claim."
      },
      {
        "q": "What if I sell a spam token?",
        "a": "If you manage to sell it, report the proceeds with zero basis; usually any amount is negligible."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-airdrop-cost-basis.html",
        "t": "Airdrop cost basis",
        "d": "Legitimate airdrops and their income basis."
      },
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Why trackers show wrong PnL",
        "d": "Spam tokens can distort portfolio PnL."
      },
      {
        "h": "/qa/crypto-portfolio-scam-rug-loss-record.html",
        "t": "Recording rug pull losses",
        "d": "Documenting scam token losses."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-scam-rug-loss-record",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "How do I record a rug pull or scam token loss for taxes?",
    "shortQ": "A rug pull loss is usually recognized only when the token is sold, exchanged or becomes completely worthless; a drop to zero in price while you still hold it is an unrealized loss and not deductible. In the US, individual personal theft or casualty deductions are limited to federal disasters, so scam losses are usually not deductible as theft; some cases may be a capital loss on disposal or worthlessness. Record everything: transaction hashes, purchase cost, liquidity removal, announcements, screenshots and any sale. Ask a tax adviser before claiming.",
    "title": "Rug Pull Losses: Tax Records and Write-Offs | AutoCat",
    "desc": "Rug pull losses are generally a capital loss only on disposal or complete worthlessness, not while still held. Personal theft deductions are limited; document transactions and get advice.",
    "keywords": "rug pull tax loss, scam token tax deduction, crypto scam loss reporting, worthless crypto deduction, rug pull capital loss, how to write off scam crypto",
    "lede": "Investors in rug-pulled or fraudulent tokens often want to write off the loss. Tax rules vary: you generally cannot claim a loss just because the price collapsed while you still hold the token. The loss must be realized through a sale or exchange, or the asset must become wholly worthless under applicable law. For individuals in the US, theft loss deductions were sharply limited after 2017, so most scam losses are not ordinary deductions. Proper records still matter for any future claim or recovery.",
    "short": [
      {
        "b": "Holding a crashed token isn't a loss.",
        "t": "Unrealized losses are not deductible until disposal or worthlessness."
      },
      {
        "b": "Theft deduction is limited.",
        "t": "US personal casualty or theft loss deductions generally require a federal disaster."
      },
      {
        "b": "Document everything.",
        "t": "Keep purchase records, rug evidence, transactions and any later sale at near zero."
      }
    ],
    "blocks": [
      {
        "h": "Ways the loss may be recognized",
        "p": [
          "If you sell or exchange the token for near zero proceeds, you can claim a capital loss equal to your basis minus proceeds, subject to capital loss limits. If the token meets the strict test for complete worthlessness in the tax year, some tax frameworks allow a loss then, though proving worthlessness is hard. Abandoning a token generally does not trigger a loss in the US. In the UK, negligible value claims may allow a capital loss when an asset has become of negligible value, if conditions are met. In Korea, same-year offset rules apply once tax starts."
        ],
        "table": {
          "head": [
            "Event",
            "Possible tax treatment"
          ],
          "rows": [
            [
              "Token price falls to zero but still held",
              "Unrealized, generally no deduction"
            ],
            [
              "Sell or swap at near zero",
              "Capital loss on disposal"
            ],
            [
              "Complete worthlessness",
              "Possible loss if stringent rules met"
            ],
            [
              "Theft or fraud loss",
              "US personal theft deduction limited; possible capital loss analysis"
            ],
            [
              "Recovery or compensation later",
              "Income or basis reduction depending on recovery"
            ],
            [
              "UK negligible value claim",
              "Possible capital loss election if conditions met"
            ]
          ]
        }
      },
      {
        "h": "Records to keep for a rug pull",
        "p": [
          "Save purchase transactions, amounts and prices paid, token contract address, pool address, liquidity removal or deployment wallet movements, project announcements and website screenshots, social media evidence, transaction hashes and dates. If law enforcement or a class action arises, these records support claims. Also record any tiny proceeds if you dispose of the token."
        ]
      },
      {
        "h": "Claiming and reporting",
        "p": [
          "Report any realized capital loss on the appropriate schedule and keep documentation of the token's worthlessness. Do not claim ordinary loss on a mistaken theory; the IRS may challenge. If a platform issues a tax form or you have a recovery, include it. Consult a tax adviser for significant amounts, and beware of advisors promising large deductions for scam tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I deduct a rug pull loss in the US?",
        "a": "Usually only if you realize a capital loss by selling or exchanging the token, or meet strict worthlessness rules; personal theft loss deductions are generally limited to federal disasters."
      },
      {
        "q": "Is a token worth zero if its price collapses?",
        "a": "Not automatically. While you still hold it, the loss is unrealized; worthlessness requires meeting legal tests and evidence."
      },
      {
        "q": "How do I record a rug pull for taxes?",
        "a": "Keep purchase and disposal records, contract addresses, evidence of liquidity removal, screenshots, communications and transaction hashes."
      },
      {
        "q": "Can I claim a loss and still keep the tokens?",
        "a": "Generally no. You cannot claim a loss on property you still own at a loss; the loss must be realized or the asset wholly worthless."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "US crypto theft loss rules",
        "d": "Theft loss limitations for individuals."
      },
      {
        "h": "/qa/crypto-portfolio-lost-wallet-funds.html",
        "t": "Lost wallet funds records",
        "d": "Documenting lost or inaccessible assets."
      },
      {
        "h": "/qa/crypto-portfolio-spam-token-airdrop-ignore.html",
        "t": "Spam token airdrops",
        "d": "Handling worthless unsolicited tokens."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-tracker-wrong-pnl",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · PnL",
    "question": "Why does my portfolio tracker show the wrong PnL?",
    "shortQ": "Wrong PnL in a portfolio tracker usually comes from missing cost basis, unlinked internal transfers, duplicate imports, wrong price sources or timestamps, or unsupported DeFi actions such as LP deposits, bridges, wrapped tokens and rebasing assets. Tax tools may also apply a different cost basis method than your jurisdiction requires. Fix by reconciling balances, linking transfers, removing duplicates, checking prices and editing transaction types, then compare totals with your own records.",
    "title": "Portfolio Tracker PnL Wrong: Common Causes | AutoCat",
    "desc": "Portfolio tracker PnL is often wrong due to missing cost basis, unlinked wallet transfers, duplicate imports, price errors, unsupported DeFi and wrong cost basis methods. How to fix.",
    "keywords": "portfolio tracker wrong PnL, crypto tax software incorrect gains, CoinTracker wrong profit, Koinly wrong PnL, fix crypto portfolio PnL, crypto cost basis errors",
    "lede": "Portfolio trackers and tax tools try to reconstruct your entire crypto history from exchanges and public addresses. On-chain data is messy: transfers show up on both sides, DeFi interactions involve multiple swaps, and tokens move across chains. Errors in import or classification show up as fake gains, missing balances or wild PnL. Understanding the common causes lets you clean the data and trust the final numbers.",
    "short": [
      {
        "b": "Missing or wrong cost basis.",
        "t": "Assets from old wallets or exchanges without purchase data distort gain."
      },
      {
        "b": "Transfers not linked.",
        "t": "Own-wallet transfers and bridges treated as sales create false gains."
      },
      {
        "b": "Unsupported or duplicate events.",
        "t": "DeFi, wrapped tokens, rebasing and duplicate imports need review."
      }
    ],
    "blocks": [
      {
        "h": "Checklist of common errors",
        "p": [
          "Review the earliest transactions first: if the balance starts negative or with zero basis, acquisitions are missing. Look at large PnL jumps around transfers, bridges or token migrations. Check whether the same trade was imported from both an exchange API and a CSV or wallet sync. Verify price timestamps for assets that moved sharply. Review DeFi calls that were treated as income, swaps or transfers incorrectly."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause and fix"
          ],
          "rows": [
            [
              "Huge fake gains on transfers",
              "Unlinked internal transfer; link as transfer"
            ],
            [
              "Negative asset balances",
              "Missing acquisitions or duplicate disposals; add history"
            ],
            [
              "Token price way off",
              "Unsupported asset or wrong price source; override manually"
            ],
            [
              "Staking or rewards double counted",
              "Income event and deposit both recorded; edit one"
            ],
            [
              "DeFi actions misclassified",
              "LP, bridge or wrap treated as swap; relabel"
            ],
            [
              "Different gain than expected",
              "Cost basis method mismatch; set method per jurisdiction"
            ]
          ]
        }
      },
      {
        "h": "How to fix systematically",
        "p": [
          "Start with balances at a recent date and compare with actual exchange and wallet holdings. Then work backward by year, fixing missing purchases and linking transfers. Use the tool's own warnings and transfer matching views. For unsupported tokens or DeFi protocols, edit transaction categories manually or merge import files. Keep a change log of manual edits so you can reproduce the numbers."
        ]
      },
      {
        "h": "When to stop using the tool",
        "p": [
          "If your activity is heavy DeFi or on chains the tool does not support, switch to a DeFi-focused tool or compute with your own ledger. Always keep raw transaction exports. A wrong PnL can cause wrong tax returns, so validate against independent spot checks and use a tax adviser for complex cases."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my crypto tax tool show huge fake gains?",
        "a": "Usually internal transfers are treated as sales, or acquisitions are missing causing zero basis on disposals."
      },
      {
        "q": "How do I fix wrong PnL in a portfolio tracker?",
        "a": "Reconcile balances, link own-wallet transfers, remove duplicate imports, correct prices and relabel DeFi or wrapped token transactions."
      },
      {
        "q": "Why do two trackers show different gains?",
        "a": "They may use different cost basis methods, price sources or transaction classifications; compare settings and data completeness."
      },
      {
        "q": "Are DeFi transactions handled automatically?",
        "a": "Coverage varies by protocol and chain; many DeFi transactions require manual review and classification."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-internal-transfer-false-gains.html",
        "t": "False gains from internal transfers",
        "d": "The most common cause of inflated PnL."
      },
      {
        "h": "/qa/crypto-portfolio-average-cost-vs-fifo.html",
        "t": "Cost basis methods compared",
        "d": "Why different methods produce different gains."
      },
      {
        "h": "/qa/crypto-portfolio-reconcile-exchange-balance.html",
        "t": "Reconciling exchange balances",
        "d": "Validating tracker balances against real accounts."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-average-cost-vs-fifo",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Average cost vs FIFO vs LIFO: which crypto cost basis method fits?",
    "shortQ": "The right method depends on your tax jurisdiction. Korea requires a total average cost method; the UK uses its Section 104 pool with average cost; the US generally allows FIFO or specific identification with records, not average cost for crypto; and Canada allows specific identification or average cost for identical properties in some cases. LIFO is generally not accepted for crypto by the IRS except perhaps as specific identification. Average cost smooths gains, FIFO sells oldest lots, and specific ID gives the most control but needs records.",
    "title": "Crypto Cost Basis Methods: FIFO, LIFO, Average | AutoCat",
    "desc": "Cost basis method depends on jurisdiction: Korea and UK use average pooling, US allows FIFO or specific ID, Canada allows specific ID or average. Compare methods and choose correctly.",
    "keywords": "crypto cost basis methods, FIFO vs LIFO vs average cost crypto, crypto average cost method, specific identification crypto, UK pool cost basis, Korea total average cost crypto",
    "lede": "When you buy the same coin multiple times, the cost basis method decides which purchase price is matched to each sale. This changes how much gain is realized each year even though total lifetime gain is the same. Jurisdictions restrict and define methods differently, and tax software may default to one that does not match your country. Choosing the right method and records is a core part of crypto tax compliance.",
    "short": [
      {
        "b": "Korea: total average cost.",
        "t": "Korean law requires the total average method per virtual asset."
      },
      {
        "b": "US: FIFO or specific ID.",
        "t": "The IRS permits FIFO and specific identification with records; average cost and LIFO are generally not accepted."
      },
      {
        "b": "UK: pooled average.",
        "t": "Section 104 pooling with same-day and 30-day matching precedes average cost."
      }
    ],
    "blocks": [
      {
        "h": "How methods differ",
        "p": [
          "FIFO sells the oldest acquired units first, often producing larger gains in rising markets. LIFO sells newest first, which can lower current gain but is not generally recognized for US crypto unless specific identification is used. Average cost pools all units and uses average price, smoothing volatility and required in Korea and similar to UK pooling. Specific identification lets you choose lots, useful for loss harvesting or picking long-term lots, but requires contemporaneous records."
        ],
        "table": {
          "head": [
            "Method",
            "How it works",
            "Main jurisdictions"
          ],
          "rows": [
            [
              "FIFO",
              "Oldest units sold first",
              "US default, Canada"
            ],
            [
              "LIFO",
              "Newest units sold first",
              "Limited or not accepted for crypto in US"
            ],
            [
              "Average / pooling",
              "Total cost divided by total units",
              "Korea total average, UK Section 104, Canada average option"
            ],
            [
              "Specific ID",
              "Choose identified lots with records",
              "US under Rev. Rul. 2024-21, Canada"
            ]
          ]
        }
      },
      {
        "h": "Which method to use",
        "p": [
          "Use the method required by your tax jurisdiction, not just the most favorable one. In the US, establish specific identification procedures if you want to select lots; otherwise FIFO applies. In Korea, implement total average cost with all acquisitions, including pre-2029 deemed value. In the UK, apply same-day and 30-day matching before the pool. In Canada, choose a consistent method and be ready to defend it."
        ]
      },
      {
        "h": "Changing methods and software settings",
        "p": [
          "Changing methods may require permission or consist of a change in accounting method, and the rules vary. In tax tools, check the cost basis method setting for each tax country and ensure it matches your jurisdiction. Compare outputs under each method for planning, but file only with the permissible method. Keep raw records so a different method can be computed later if required."
        ]
      }
    ],
    "faq": [
      {
        "q": "What cost basis method does Korea require for crypto?",
        "a": "Korea requires the total average cost method, computed separately for each virtual asset."
      },
      {
        "q": "Does the IRS accept average cost for crypto?",
        "a": "Generally no. The IRS permits FIFO and specific identification with records; average cost is not a general method for crypto in the US."
      },
      {
        "q": "Does the UK use FIFO or average cost for crypto?",
        "a": "The UK uses Section 104 pooling average cost after applying same-day and 30-day matching rules."
      },
      {
        "q": "Is LIFO allowed for crypto?",
        "a": "LIFO is generally not accepted for crypto by the IRS as a standalone method, though specific identification can effectively choose newer lots with records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Korea total average cost",
        "d": "The Korean method formula and record needs."
      },
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "UK HMRC pooling",
        "d": "Section 104 pooling and matching rules."
      },
      {
        "h": "/qa/crypto-tax-us-specific-id-cost-basis.html",
        "t": "US specific identification",
        "d": "Choosing lots with records under Rev. Rul. 2024-21."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-exchange-history-csv-format",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "What columns should a crypto tax CSV contain?",
    "shortQ": "A clean crypto tax CSV should have consistent columns: ISO 8601 date and time in UTC, transaction type, asset sent and asset received, amounts as plain decimal strings, fee amount and fee currency, transaction hash, from and to addresses, network or chain and a description or note. Avoid merged formatting, currency symbols, thousands separators, formulas and comma decimals. Use one row per trade or movement, keep raw exchange exports and a mapping document for reproducibility.",
    "title": "Crypto Tax CSV Columns: A Clean Import Spec | AutoCat",
    "desc": "A clean crypto tax CSV uses UTC ISO dates, type, asset sent and received, decimal amounts, fees, hash, addresses, network and notes, with no formulas or separators.",
    "keywords": "crypto tax CSV format, exchange history CSV columns, tax tool CSV template, crypto transaction CSV, import CSV crypto tax, normalized crypto ledger",
    "lede": "Tax tools and accountants rely on CSV files from exchanges, wallets and explorers. Each source exports different columns and date formats, so normalization is necessary before import. A well-structured CSV reduces classification errors, prevents duplicate rows and makes transfers match. This guide gives a practical column layout that works with most tools and can be mapped into their templates.",
    "short": [
      {
        "b": "Use standard date and numbers.",
        "t": "ISO 8601 UTC dates and plain decimal amounts without symbols or commas."
      },
      {
        "b": "Separate assets and fees.",
        "t": "Record asset sent, asset received, fee amount and fee currency in distinct columns."
      },
      {
        "b": "Keep traceable identifiers.",
        "t": "Include transaction hash, addresses, network and a description for matching and audits."
      }
    ],
    "blocks": [
      {
        "h": "Recommended columns",
        "p": [
          "Keep the header row simple and machine-friendly. For a trade, record both the disposed and received asset and amounts in one row, or as a paired transaction recognized by most tools. For a transfer, record the asset and amount sent and received after fees. For income events, use type reward or airdrop with the asset and amount. Include the original source file name or exchange name as an extra column to trace rows."
        ],
        "code": {
          "lines": [
            "date_utc,type,asset_sent,amount_sent,asset_received,amount_received,fee_amount,fee_currency,tx_hash,from_address,to_address,network,description,source",
            "2026-03-01T12:30:45Z,trade,BTC,0.01,USDC,650.00,0.00001,BTC,0xabc...,,bc1q...,bitcoin,Swap BTC to USDC at exchange,Upbit",
            "2026-03-02T08:00:00Z,transfer,SOL,5.0,SOL,5.0,0.000005,SOL,5xyz...,2a1...,9xQ...,solana,Withdrawal to hardware wallet,Exchange"
          ]
        },
        "table": {
          "head": [
            "Column",
            "Format"
          ],
          "rows": [
            [
              "date_utc",
              "ISO 8601 with timezone, e.g. 2026-03-01T12:30:45Z"
            ],
            [
              "type",
              "trade, transfer, income, reward, fee, airdrop, gift"
            ],
            [
              "asset and amount",
              "Token symbol or contract, plain decimal string"
            ],
            [
              "fee amount and currency",
              "Network or exchange fee in the currency paid"
            ],
            [
              "tx hash and addresses",
              "For matching and audit trail"
            ],
            [
              "network",
              "Chain where the transaction occurred"
            ],
            [
              "description",
              "Short human note"
            ],
            [
              "source",
              "Exchange, wallet or export file name"
            ]
          ]
        }
      },
      {
        "h": "Formatting pitfalls",
        "p": [
          "Spreadsheet software may convert long numbers or dates into wrong formats: set columns to text, disable automatic dates, avoid formulas and do not add thousands separators. Use a period for decimals regardless of locale. Keep 8 to 18 decimals where relevant without floating point rounding. Use the same asset symbol convention throughout; for tokens with duplicate symbols, include contract address in description or a separate column."
        ]
      },
      {
        "h": "Validation and retention",
        "p": [
          "After building the CSV, check row counts against source exports, ensure all hashes are unique where they should be and confirm totals for each asset match balances. Keep the raw original files as received alongside the normalized version and a mapping note. Retain records for the statutory tax period, which may be several years to indefinitely for basis records."
        ]
      }
    ],
    "faq": [
      {
        "q": "What date format should a crypto tax CSV use?",
        "a": "ISO 8601 date and time in UTC, such as 2026-03-01T12:30:45Z, to avoid timezone and spreadsheet conversion errors."
      },
      {
        "q": "Should trades be one row or two rows?",
        "a": "Many tools accept a single row with both asset sent and asset received plus amounts; check your tax tool's template before importing."
      },
      {
        "q": "Why does my CSV import show wrong amounts?",
        "a": "Spreadsheet formatting, comma decimals, thousand separators or automatic date conversion can corrupt values; set text format and use plain decimal strings."
      },
      {
        "q": "Do I need to keep the original exchange files?",
        "a": "Yes. Keep raw exports alongside normalized CSVs and a mapping note for audits and reproducibility."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV into tax tools",
        "d": "Mapping the CSV into a tax tool."
      },
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "Upbit statement download",
        "d": "Source data from a Korean exchange."
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "Record retention periods",
        "d": "How long to keep CSV files and source records."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-metamask-export-history",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How do I export MetaMask transaction history?",
    "shortQ": "MetaMask does not provide a complete built-in CSV export of all on-chain history in every version. You can view activity in MetaMask Portfolio, use its export feature where available, or export transactions and token transfers from block explorers like Etherscan, Arbiscan and BaseScan for each EVM chain the address used. For tax use, also import the address into a crypto tax tool that syncs EVM data, and include internal transactions and gas fees.",
    "title": "MetaMask Transaction History Export | AutoCat",
    "desc": "Export MetaMask transaction history using MetaMask Portfolio where available or block explorers like Etherscan for each EVM chain, and import the address into a crypto tax tool for complete data.",
    "keywords": "MetaMask export transaction history, MetaMask CSV export, MetaMask tax report, export MetaMask transactions Etherscan, MetaMask portfolio history, MetaMask transaction history tax",
    "lede": "MetaMask is a self-custody wallet across Ethereum and many EVM networks. Its activity tab shows transactions for the current account and network, but a complete tax-ready export requires gathering data from multiple chains because one address can transact on Ethereum, Arbitrum, Base, Polygon and more. Tax software can sync an address automatically, or you can pull CSV files from explorers and normalize them.",
    "short": [
      {
        "b": "No universal built-in CSV.",
        "t": "MetaMask's export options are limited and may vary by version and platform."
      },
      {
        "b": "Export per chain from explorers.",
        "t": "Use Etherscan or the matching explorer for transactions and token transfers."
      },
      {
        "b": "Or sync the address with a tax tool.",
        "t": "Tax software can pull EVM history across supported chains automatically."
      }
    ],
    "blocks": [
      {
        "h": "Methods to get MetaMask history",
        "p": [
          "Check MetaMask Portfolio or the extension for an export or download option; where available, it may export transaction history for your accounts. Otherwise, copy the wallet address and use block explorers for each network: Etherscan for Ethereum, Arbiscan for Arbitrum, BaseScan for Base, Polygonscan for Polygon and so on. Each explorer page has a CSV download option for transactions, internal transactions and token transfers, though large histories may be capped or require pagination."
        ],
        "table": {
          "head": [
            "Method",
            "What you get"
          ],
          "rows": [
            [
              "MetaMask Portfolio export if available",
              "Account transaction history in a file"
            ],
            [
              "Etherscan CSV",
              "Ethereum normal transactions, internal transactions and token transfers"
            ],
            [
              "L2 explorer CSV",
              "Same data for Arbitrum, Base, Polygon, Optimism and others"
            ],
            [
              "Tax tool address sync",
              "Automated multi-chain import with price data"
            ],
            [
              "Manual CSV from explorer",
              "Works when sync is not supported"
            ]
          ]
        }
      },
      {
        "h": "What to include in tax records",
        "p": [
          "Gas fees are paid in the native token of each chain, so you need both normal transactions and token transfer events. DeFi interactions may appear as contract calls with multiple token transfers, requiring classification. NFTs appear separately. If you used multiple MetaMask accounts or imported hardware wallets, export each address. Do not forget swaps executed through dApps that look like contract calls in the explorer."
        ]
      },
      {
        "h": "Importing into tax tools",
        "p": [
          "Add your public address to a crypto tax tool or portfolio tracker and review how it labels transactions. MetaMask never holds your funds, so it has no exchange statements; all data comes from the blockchain. Keep the raw explorer CSVs and a list of addresses and chains used. If you also used centralized exchanges, import those separately and link transfers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can MetaMask export my transaction history as CSV?",
        "a": "Export options vary by MetaMask version and platform, and a complete built-in export is not always available; explorers and tax tools can provide CSV data instead."
      },
      {
        "q": "How do I get MetaMask history for taxes?",
        "a": "Use Etherscan and other chain explorers to download transactions and token transfers, or sync your public address in a crypto tax tool."
      },
      {
        "q": "Do I need to export from every network?",
        "a": "Yes if you used multiple EVM chains; each chain has its own transaction history and native gas token."
      },
      {
        "q": "How do I get gas fees from MetaMask transactions?",
        "a": "Explorer transaction CSVs include gas fees paid in the native token; make sure your tax tool records them separately."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV into tax tools",
        "d": "Normalizing explorer exports for tax software."
      },
      {
        "h": "/qa/crypto-portfolio-gas-fee-cost-basis.html",
        "t": "Gas fees and cost basis",
        "d": "How to treat EVM gas fees."
      },
      {
        "h": "/qa/crypto-portfolio-internal-transfer-false-gains.html",
        "t": "Internal transfers and false gains",
        "d": "Linking MetaMask transfers with exchange withdrawals."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-solana-export-csv",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How do I export Solana wallet transactions for a tax report?",
    "shortQ": "Solana does not have built-in tax CSV export from wallets like Phantom or Solflare, so use a tax tool that syncs your Solana address, a block explorer that offers CSV export, or query the Solana RPC directly for signatures and parsed transactions. Capture token transfers, swaps, staking and rewards, NFT activity, and fees paid in SOL. Import into tax software, review unknown DeFi protocols and link transfers from exchanges so they are not reported as sales.",
    "title": "Exporting Solana Wallet History for Taxes | AutoCat",
    "desc": "Export Solana wallet history via tax tool address sync, explorer CSV export or RPC parsed transactions. Include token transfers, swaps, staking rewards, NFTs and SOL fees.",
    "keywords": "Solana export CSV, export Phantom transaction history, Solana wallet tax report, Solana tax export, solscan CSV export, Solana transaction history tax",
    "lede": "Solana wallets show transaction activity but usually do not generate tax-ready CSV files. Taxpayers must pull history from the chain, either by syncing the address in a tax tool or querying an explorer or RPC. Solana transactions can contain multiple instructions, such as swaps, token transfers and fee payments, so parsing them correctly matters. Staking rewards, NFTs, rent refunds and wrapped SOL also appear in the data and need classification.",
    "short": [
      {
        "b": "Sync address with a tax tool.",
        "t": "Most crypto tax tools accept a Solana public address and import activity."
      },
      {
        "b": "Or use explorer or RPC export.",
        "t": "Explorers offer CSV export in some versions; RPC returns parsed transactions."
      },
      {
        "b": "Include SOL fees and DeFi.",
        "t": "Record fees, staking, NFTs, wSOL and swaps for a complete report."
      }
    ],
    "blocks": [
      {
        "h": "Getting Solana transaction data",
        "p": [
          "The simplest route is adding your Solana address to a tax tool that supports Solana and its DeFi protocols. For manual export, some explorers and portfolio dashboards offer CSV download of transaction history, possibly with limits or paid tiers. Developers can query the RPC with getSignaturesForAddress and getParsedTransaction to retrieve all transactions, then extract SOL transfers, SPL token balance changes and instructions."
        ],
        "code": {
          "lines": [
            "// RPC approach to collect signatures",
            "const sigs = await connection.getSignaturesForAddress(new PublicKey(wallet), { limit: 1000 });",
            "for (const s of sigs) {",
            "  const tx = await connection.getParsedTransaction(s.signature, { maxSupportedTransactionVersion: 0 });",
            "  // parse SOL and token balance changes and record fee: tx.meta.fee",
            "}"
          ]
        }
      },
      {
        "h": "What to watch for in Solana data",
        "p": [
          "Fees are always paid in SOL, even for token swaps. Token accounts may be created or closed with rent in SOL. Staking accounts earn rewards distributed as stake account balance increases, and vote or lending rewards appear as token transfers. wSOL wrap and unwrap pairs should not be treated as sales. Spam NFTs and tokens sent to the wallet should be ignored as zero-value. NFT sales on marketplaces include royalties and fees that affect basis and proceeds."
        ]
      },
      {
        "h": "Importing and validating",
        "p": [
          "After importing, compare the token and SOL balances in the tax tool at the end of the year with the actual wallet balances. Fix missing acquisitions and link exchange withdrawals to wallet deposits. Keep the raw RPC output or explorer CSVs, the wallet address list and the year-end snapshot. For Korea and other non-US countries, check whether the tool applies your local cost basis rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I export transactions from Phantom or Solflare?",
        "a": "These wallets do not generally provide full tax CSV export; sync your Solana address in a tax tool or use an explorer or RPC to pull the history."
      },
      {
        "q": "Can I get Solana transaction history via RPC?",
        "a": "Yes. Use getSignaturesForAddress and getParsedTransaction to build a complete list of transactions and token movements."
      },
      {
        "q": "Are Solana fees paid in SOL?",
        "a": "Fees are paid in SOL for all transactions, including token swaps, and should be recorded as a disposal of SOL and possibly a transaction cost."
      },
      {
        "q": "Why does my Solana tax report miss staking rewards?",
        "a": "Staking rewards may show up as stake account balance increases rather than token transfers, so some importers miss them; add them manually or use a tool that supports native staking."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV",
        "d": "Normalizing Solana and other wallet data."
      },
      {
        "h": "/qa/crypto-portfolio-wrapped-sol-tax.html",
        "t": "Wrapped SOL tax treatment",
        "d": "Why wrapping SOL should not be taxed as a swap."
      },
      {
        "h": "/qa/crypto-portfolio-staking-reward-cost-basis.html",
        "t": "Staking reward cost basis",
        "d": "How Solana staking rewards become income and basis."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-ledger-live-export",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How do I export Ledger Live account history?",
    "shortQ": "In Ledger Live desktop, open the account, go to its operations history and use the export option to save the operations as a CSV file, covering the date range you need. If your version does not expose export, you can sync the account's public address or extended public key with a tax tool or explorer. Check that the export includes fees and all accounts, and note that Ledger Live may not classify DeFi or swaps the way tax software needs.",
    "title": "Ledger Live History Export for Accounting | AutoCat",
    "desc": "Export Ledger Live account operations as CSV from the desktop app, or sync the account public address with tax software. Verify fees, multiple accounts, swaps and date ranges.",
    "keywords": "Ledger Live export CSV, Ledger Live transaction history export, Ledger tax report, Ledger Live operations CSV, export Ledger Live account, Ledger Live tax tool",
    "lede": "Ledger Live is the companion app for Ledger hardware wallets, supporting Bitcoin, Ethereum, Solana and many other coins. For tax reporting, users need the account operation history. Ledger Live desktop can export account operations to a file, and third-party tax tools support importing Ledger Live files or syncing public account data. Because Ledger Live is a wallet manager, the quality of exported data varies by coin and account type.",
    "short": [
      {
        "b": "Export from desktop app.",
        "t": "Use the account operations export feature in Ledger Live desktop."
      },
      {
        "b": "Or sync public data.",
        "t": "Tax tools can use the account address or xpub to import history directly."
      },
      {
        "b": "Review coins and DeFi.",
        "t": "Check fees, multiple accounts, swaps and token operations that may need classification."
      }
    ],
    "blocks": [
      {
        "h": "Exporting from Ledger Live",
        "p": [
          "Open Ledger Live on desktop, select the account, open the operations or history view and look for an export or download button, then save the CSV. Repeat for each account and coin you hold. The export may include date, operation type, amount, fees and transaction IDs, but some versions have limited fields or do not export certain token or NFT accounts. Keep the file unmodified as a raw source."
        ],
        "table": {
          "head": [
            "Data source",
            "Use"
          ],
          "rows": [
            [
              "Ledger Live desktop export",
              "Operations CSV per account"
            ],
            [
              "Public address or xpub sync",
              "Tax tool imports on-chain history directly"
            ],
            [
              "Block explorer CSV",
              "Supplement for tokens, DeFi and NFTs"
            ],
            [
              "Exchange statements",
              "Trades made on exchanges, not in Ledger Live"
            ]
          ]
        }
      },
      {
        "h": "What Ledger Live does not show",
        "p": [
          "Ledger Live tracks accounts you added to it. Transactions made through MetaMask or another wallet using the same Ledger device on an account you did not add to Ledger Live may be missing. Swaps executed through third-party apps inside Ledger Live or dApps can appear as contract interactions or multiple token moves. NFT and DeFi positions may not be fully represented. Cross-check with the underlying chain addresses."
        ]
      },
      {
        "h": "Importing into tax tools",
        "p": [
          "If your tax tool accepts Ledger Live CSV, upload it and review the categorization. Otherwise, add the account's public address or xpub to the tool for supported chains. Reconcile year-end balances per asset with Ledger Live balances. Keep seed phrases offline and never upload them to tax tools; only public addresses or signed read-only data are needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Ledger Live have a CSV export?",
        "a": "Ledger Live desktop offers an export option for account operations in supported versions; you can also sync the account's public address with a tax tool."
      },
      {
        "q": "Does Ledger Live generate tax reports?",
        "a": "Ledger Live is not a full tax reporting tool; it tracks portfolio and operations, and tax calculation requires exporting or syncing data to tax software."
      },
      {
        "q": "Why is my Ledger history incomplete?",
        "a": "Transactions made through other wallets using the same device, or accounts not added to Ledger Live, may be missing from its history."
      },
      {
        "q": "Is it safe to connect Ledger Live to tax software?",
        "a": "Yes if you share only public addresses, xpubs or exported CSV files; never enter your seed phrase into any tax tool."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV",
        "d": "Bringing Ledger exports and other wallet data into tax tools."
      },
      {
        "h": "/qa/crypto-portfolio-metamask-export-history.html",
        "t": "Exporting MetaMask history",
        "d": "Wallet data when the same Ledger is used with MetaMask."
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "Record retention periods",
        "d": "How long to keep Ledger exports and statements."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-reconcile-exchange-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How do I reconcile a tax report with exchange balances?",
    "shortQ": "Compare the ending quantity of each asset in your tax report with the actual balances on each exchange and wallet at the same date and time. Differences usually come from missing transactions, unlinked internal transfers, fees not recorded, staking or airdrop rewards not imported, pending deposits or withdrawals, dust rounding or duplicate imports. Investigate each discrepancy, fix the source transactions, regenerate the report and keep a reconciliation sheet with explanations.",
    "title": "Reconciling Crypto Tax Reports to Exchange Balances | AutoCat",
    "desc": "Reconcile crypto tax reports with actual exchange and wallet balances at year-end. Find missing trades, unlinked transfers, unrecorded fees, rewards and duplicates, then fix and document.",
    "keywords": "reconcile crypto tax report, tax report balance mismatch, crypto tax reconciliation, exchange balance tax software, missing transactions tax, year-end balance reconciliation crypto",
    "lede": "A tax report should not just produce numbers; its ending balances should match what you actually hold at the exchange and in wallets. If the report says 0.8 BTC but the exchange shows 1.0 BTC, some acquisition or transfer is missing. If it shows an asset you no longer own, a sale or withdrawal is missing. Reconciliation catches errors before filing and gives confidence in the gains reported.",
    "short": [
      {
        "b": "Compare ending balances.",
        "t": "Match asset quantities in the report to actual exchange and wallet balances at the same cutoff."
      },
      {
        "b": "Find the differences.",
        "t": "Missing trades, unlinked transfers, fees, rewards, pending transfers and duplicates are common."
      },
      {
        "b": "Fix and document.",
        "t": "Correct transactions, rerun the report and record explanations in a reconciliation sheet."
      }
    ],
    "blocks": [
      {
        "h": "Reconciliation procedure",
        "p": [
          "Pick a cutoff, usually December 31 at 23:59 in your reporting timezone. Export balances from each exchange and wallet at that time, and compare to the tax tool's year-end holdings per asset and account. For each mismatch, trace transactions around the gap date, check withdrawals and deposits that did not match, look for reward events and fee deductions, and ensure each trade imported once. Remember that internal transfers should reduce one account and increase another with no total change."
        ],
        "table": {
          "head": [
            "Difference pattern",
            "Likely cause"
          ],
          "rows": [
            [
              "Report balance lower than actual",
              "Missing buy, deposit or reward; duplicate sale"
            ],
            [
              "Report balance higher than actual",
              "Missing sale or withdrawal; fee not deducted"
            ],
            [
              "One exchange low, another high",
              "Internal transfer not linked or missing one side"
            ],
            [
              "Both sides short",
              "Transfer in transit at year-end"
            ],
            [
              "Tiny difference",
              "Dust, rounding, fee precision or rebasing"
            ]
          ]
        }
      },
      {
        "h": "Handling in-transit and timezone issues",
        "p": [
          "A withdrawal sent before midnight but credited after midnight creates a temporary gap between accounts. For tax, the withdrawal usually occurs when sent from the exchange, while on-chain receipt may be later. Align timestamps to UTC and your tax year and note in-transit items in the reconciliation sheet. Stablecoin or staking balance differences may come from rewards credited at slightly different times."
        ]
      },
      {
        "h": "Documentation",
        "p": [
          "Save the reconciliation sheet showing per-asset opening balance, total acquisitions, total disposals, fees and closing balance from the tool, alongside the actual balances and explanations for differences. Keep it with the tax return workpapers. Accurate reconciliation also helps if a tax authority matches exchange reporting data or you later switch tax tools."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why don't my tax tool balances match my exchange?",
        "a": "Common causes are missing trades or rewards, unlinked internal transfers, unrecorded fees, pending transfers and duplicate imports."
      },
      {
        "q": "How do I reconcile year-end crypto balances?",
        "a": "Compare ending quantities per asset and account at the same cutoff time, trace each difference to transactions and correct the records."
      },
      {
        "q": "Do in-transit transfers cause mismatch?",
        "a": "Yes. A withdrawal and deposit occurring around the year-end boundary can leave one account short until the next year; document the timing."
      },
      {
        "q": "Why is there a tiny balance difference?",
        "a": "Dust, rounding, fee precision, rebasing or staking rewards can create small differences; investigate anything above a sensible threshold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Why trackers show wrong PnL",
        "d": "Root causes behind inaccurate tax tool numbers."
      },
      {
        "h": "/qa/crypto-portfolio-year-end-snapshot.html",
        "t": "Year-end portfolio snapshot",
        "d": "Taking balance and price snapshots for reconciliation."
      },
      {
        "h": "/qa/crypto-portfolio-internal-transfer-false-gains.html",
        "t": "Internal transfer false gains",
        "d": "Linking transfers between accounts."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-token-migration-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Is a token migration or swap like MATIC to POL taxable?",
    "shortQ": "It depends on the migration and jurisdiction. A pure 1:1 redenomination that changes the ticker or contract without changing your economic rights is often argued to be a non-taxable continuation, with your original cost basis and holding period carrying over to the new token. The US IRS has no specific token migration guidance, and the UK may view exchanging one token for another as a disposal. If the migration includes a swap ratio, exchange, or new token economics, it is more likely taxable. Record the migration details and consult an adviser.",
    "title": "Token Migration and Swap Tax Treatment | AutoCat",
    "desc": "Token migrations like MATIC to POL may be non-taxable if a pure 1:1 redenomination, but may be treated as a taxable exchange in the US or UK. Basis and holding period tracking matter.",
    "keywords": "token migration tax, MATIC to POL tax, crypto migration taxable, token swap tax, migration cost basis carryover, token redenomination tax",
    "lede": "Projects sometimes migrate tokens to a new contract or ticker, for example MATIC to POL, LUNA to LUNA2 or contract upgrades. Holders exchange old tokens for new ones, often at a fixed ratio. Tax authorities rarely have rules specific to crypto migrations, so general property exchange principles apply: if you exchanged one asset for a different asset, it may be a taxable disposition; if it is only a technical contract migration with identical rights, some argue no disposition. The difference matters for basis and holding period.",
    "short": [
      {
        "b": "Pure 1:1 redenomination may be non-taxable.",
        "t": "If the same asset rights continue under a new contract, basis and holding period carry over."
      },
      {
        "b": "Economic changes may make it taxable.",
        "t": "Swaps with new tokens, ratios or rights can be treated as an exchange."
      },
      {
        "b": "Jurisdiction and records matter.",
        "t": "US has no specific guidance and the UK may treat exchanges as disposals; document the migration."
      }
    ],
    "blocks": [
      {
        "h": "How to analyze a migration",
        "p": [
          "Check whether the new token represents exactly the same rights, supply and economics as the old one, or whether there is a swap ratio, new chain, new governance or additional tokens involved. Contract address changes with a one-to-one migration portal are commonly treated as non-taxable carrying over basis, while migrations with conversion ratios or new tokens are treated as disposals at fair market value of the old tokens. Review the project's migration documentation and tax adviser's position."
        ],
        "table": {
          "head": [
            "Migration type",
            "Likely tax view"
          ],
          "rows": [
            [
              "Contract upgrade, same ticker and rights, 1:1",
              "Often non-taxable carryover"
            ],
            [
              "Ticker change with new contract, 1:1",
              "Argued non-taxable; some treat as exchange"
            ],
            [
              "Swap with conversion ratio or new token",
              "Likely taxable exchange at fair market value"
            ],
            [
              "Migration to new chain with staking or airdrop bonus",
              "Potential income and exchange"
            ],
            [
              "Auto migration by exchange",
              "Exchange records may treat as swap; verify"
            ]
          ]
        }
      },
      {
        "h": "Tax tools and false gains",
        "p": [
          "Tax software often sees old token sent to a migration contract and new token received, classifies it as a swap and reports gain on the full amount. If your filing position treats the migration as non-taxable, edit the transaction to a token swap or migration with basis carryover and record the reasoning. If taxable, report the disposal properly with fair market value at migration."
        ]
      },
      {
        "h": "Records and jurisdiction notes",
        "p": [
          "Keep the migration announcement, official contract addresses, old and new token balances, transaction hashes and dates. For US taxpayers, there is no rev. rul. on migrations; conservatively some treat them as taxable exchanges unless clearly a continuation. UK CGT generally treats exchanging one asset for another as a disposal, though a pure contract change with no change in beneficial ownership may be arguable. For Korea, migrations may be analyzed under the virtual asset transfer rules once tax starts. Consult local advice."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is MATIC to POL migration taxable?",
        "a": "It depends. A pure 1:1 migration with the same economic rights may be argued non-taxable with carryover basis, but some tax authorities and advisers may treat any token exchange as a taxable disposal."
      },
      {
        "q": "What happens to my cost basis in a token migration?",
        "a": "If treated as non-taxable, basis and holding period carry over to the new token; if taxable, the new token gets a basis equal to the fair market value at migration."
      },
      {
        "q": "Why does my tax software show a gain on migration?",
        "a": "It imports the old token sent and new token received as a swap; edit the transaction to reflect your filing treatment and keep records."
      },
      {
        "q": "Do token migrations require tax reporting?",
        "a": "If treated as a taxable exchange, report the disposal; if non-taxable, you still keep records connecting the old and new tokens."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-crypto-to-crypto-swap.html",
        "t": "US crypto-to-crypto swap tax",
        "d": "General exchange treatment behind migration analysis."
      },
      {
        "h": "/qa/crypto-portfolio-wrapped-sol-tax.html",
        "t": "Wrapped SOL non-taxable wrapping",
        "d": "Comparing a representation change with a taxable exchange."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "Bridge transfer cost basis",
        "d": "Carrying basis through contract changes and bridges."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-rebase-token-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "How are rebasing tokens like stETH taxed?",
    "shortQ": "Rebasing tokens like stETH change your token balance automatically to reflect staking rewards or adjustments. In the US, the daily or periodic increase from staking rewards is generally treated as ordinary income when you receive it, valued at fair market value, which increases your cost basis; a negative rebase or slashing reduces the position, and its tax treatment depends on facts. Tax tools often need manual handling because rebases look like unexpected extra tokens. Consider wrapped non-rebasing versions like wstETH, where value accrues in price until sale.",
    "title": "Rebasing Tokens (stETH) Tax Recording | AutoCat",
    "desc": "Rebasing tokens like stETH increase balance with staking rewards, generally income when credited and added to basis in the US. Track rebases manually; wstETH accrues value in price instead.",
    "keywords": "stETH tax, rebasing token tax, stETH rewards taxable, Lido stETH cost basis, rebase token income, wstETH tax treatment",
    "lede": "Liquid staking tokens such as Lido stETH rebase: the number of tokens in your wallet increases daily as staking rewards accrue, while each token remains designed to track ETH. This creates many tiny income events and changing cost basis. The wrapped version, wstETH, does not rebase; its exchange value grows relative to ETH, so rewards show up as capital gain on sale rather than as received tokens. Tax treatment of rebases varies and involves practical valuation issues.",
    "short": [
      {
        "b": "Rebases change your balance.",
        "t": "stETH balance grows with staking rewards, creating income events."
      },
      {
        "b": "Positive rebases may be income.",
        "t": "In the US, increases are generally ordinary income at fair market value and add to basis."
      },
      {
        "b": "Tools need special handling.",
        "t": "Mark rebases as rewards, not buys or airdrops; wstETH accrues value in price instead."
      }
    ],
    "blocks": [
      {
        "h": "Tax treatment considerations",
        "p": [
          "The IRS has not issued specific guidance on rebasing tokens. Many advisers apply staking reward principles: when rewards increase your balance and are accessible, the fair market value is ordinary income, and that amount adds to your cost basis. Because stETH rebases daily, some taxpayers aggregate or use a reasonable periodic method with records of balances and prices. Negative rebases due to slashing penalties may reduce holdings and raise loss questions, though the tax mechanics are uncertain."
        ],
        "table": {
          "head": [
            "Token event",
            "Likely US treatment"
          ],
          "rows": [
            [
              "Positive rebase from staking rewards",
              "Ordinary income at FMV, add to basis"
            ],
            [
              "Negative rebase from slashing",
              "Reduction in holdings; loss treatment uncertain"
            ],
            [
              "Wrapping stETH to wstETH",
              "Generally non-taxable representation change"
            ],
            [
              "Selling stETH or wstETH",
              "Capital gain on proceeds minus basis"
            ],
            [
              "Lido withdrawal or redemption",
              "Disposal and receipt of ETH, subject to rules"
            ]
          ]
        }
      },
      {
        "h": "Tracking rebases in tax tools",
        "p": [
          "Portfolio tools may import rebases as extra tokens received, as airdrops or income, or miss them entirely. Review the transaction history for periodic balance increases and label them as staking reward income with the correct USD value. Add the income to the cost basis of the stETH position. Compare your tool's year-end stETH balance and total basis with on-chain balance and expected rewards from your staking dashboard or protocol transactions."
        ]
      },
      {
        "h": "Wrapped stETH and other options",
        "p": [
          "wstETH uses a share mechanism where the token balance stays fixed but the redemption value per token increases as rewards accrue. For many taxpayers, this means no periodic income events until sale or redemption, with the reward value taxed as capital gain at disposal. This can simplify record-keeping, though the tax result differs and guidance may evolve. Consult a tax adviser before choosing between rebasing and non-rebasing versions for tax reasons."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are stETH rebase rewards taxable?",
        "a": "In the US, many advisers treat balance increases from staking rewards as ordinary income when received, adding to basis, though there is no specific IRS guidance on rebasing tokens."
      },
      {
        "q": "How do I record stETH rebases in a tax tool?",
        "a": "Label each rebase as staking reward income rather than a buy or airdrop, value it in USD and add it to cost basis."
      },
      {
        "q": "Is wstETH taxed differently from stETH?",
        "a": "Yes. wstETH does not rebase; its value increases relative to ETH, so rewards are generally taxed as capital gain on sale rather than periodic income."
      },
      {
        "q": "Is wrapping stETH into wstETH a taxable event?",
        "a": "Generally wrapping is treated as a non-taxable change of representation, though check current guidance with your tax adviser."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-staking-reward-cost-basis.html",
        "t": "Staking reward cost basis",
        "d": "How staking income sets basis on later sale."
      },
      {
        "h": "/qa/crypto-tax-us-staking-revenue-ruling-2023-14.html",
        "t": "Rev. Rul. 2023-14 staking rewards",
        "d": "US staking income timing at dominion and control."
      },
      {
        "h": "/qa/crypto-portfolio-lp-rewards-tax.html",
        "t": "LP rewards income tracking",
        "d": "Similar income-at-accrual issues in DeFi."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-staking-reward-cost-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "What cost basis do staking rewards get when later sold?",
    "shortQ": "In the US, staking rewards are ordinary income at fair market value when you receive them and gain dominion and control, and that same fair market value becomes your cost basis for the reward tokens. When you later sell, you pay capital gain tax only on the difference between sale proceeds and that basis. The holding period for long-term or short-term gain starts at the receipt date of the rewards. Other countries follow similar income-at-receipt principles, with local variations for timing and rates.",
    "title": "Staking Reward Cost Basis for Later Sales | AutoCat",
    "desc": "Staking rewards get a cost basis equal to the fair market value reported as income at receipt. Later sale taxes only gain above that value, and holding period starts at receipt.",
    "keywords": "staking reward cost basis, staking rewards basis when sold, staking income basis US, staking reward holding period, cost basis staking rewards, crypto staking tax basis",
    "lede": "Staking rewards are taxed twice in a sense: once as income when received and again as capital gain when sold, but the second tax applies only to appreciation after receipt. The bridge between the two taxes is cost basis. Recording the fair market value at the time of receipt as basis prevents double taxation. If you track rewards poorly, you may pay income tax and then capital gains tax on the entire sale amount.",
    "short": [
      {
        "b": "Basis = value when received.",
        "t": "Use the fair market value reported as staking income as your cost basis."
      },
      {
        "b": "Sale tax = proceeds minus basis.",
        "t": "Only post-receipt appreciation is taxed as capital gain."
      },
      {
        "b": "Holding period starts at receipt.",
        "t": "Reward tokens get a new acquisition date for long-term or short-term treatment."
      }
    ],
    "blocks": [
      {
        "h": "Example calculation",
        "p": [
          "Suppose you earn 0.1 ETH in staking rewards when ETH is 3,000 dollars. You report 300 dollars of ordinary income and set basis at 300 dollars for the 0.1 ETH. A year later you sell at 4,000 dollars, receiving 400 dollars. Your long-term capital gain is 100 dollars. If you never recorded the basis, the software might report a 400 dollar gain, overstating tax by the 300 dollars already taxed as income."
        ],
        "code": {
          "lines": [
            "// staking reward example",
            "// receipt: 0.1 ETH, price 3,000, income 300, basis 300, acquired date receipt",
            "// sale after 1 year: 0.1 ETH, price 4,000, proceeds 400",
            "// capital gain = 400 - 300 = 100"
          ]
        }
      },
      {
        "h": "Recording rewards across tools",
        "p": [
          "Import reward transactions as income, not as transfers or airdrops, and ensure the USD value and token amount produce a basis per unit matching the receipt price. If a platform issues a 1099-MISC or statement, reconcile it with your records. Auto-compounded rewards or liquid staking tokens may need separate treatment. Keep a reward log with date, validator or platform, token amount, price source and transaction reference."
        ]
      },
      {
        "h": "Country differences",
        "p": [
          "In the UK, staking rewards are generally income when received or accrued at market value, with that value as allowable cost for CGT, and the holding period starts at receipt. Germany taxes rewards as income at receipt and starts a new holding period. Korea's staking rules are still pending but likely similar income value basis. In all cases, later sale gain is measured against the receipt value, subject to local rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the cost basis of staking rewards?",
        "a": "Fair market value of the reward tokens when you receive them, which is the amount reported as income."
      },
      {
        "q": "Do I pay tax again on staking rewards when I sell?",
        "a": "You pay capital gains tax only on the increase above the value already reported as income at receipt."
      },
      {
        "q": "When does the holding period for reward tokens start?",
        "a": "At the date you receive the rewards, not the date you originally staked your tokens."
      },
      {
        "q": "What if I didn't record the price at receipt?",
        "a": "Reconstruct with historical price data and exchange records; without basis you risk paying capital gain on the full sale amount."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-staking-revenue-ruling-2023-14.html",
        "t": "Rev. Rul. 2023-14",
        "d": "US staking income timing and value."
      },
      {
        "h": "/qa/crypto-portfolio-rebase-token-tax.html",
        "t": "Rebasing token tax",
        "d": "Recording daily stETH rewards and basis."
      },
      {
        "h": "/qa/crypto-tax-korea-staking-reward-tax.html",
        "t": "Korea staking reward tax",
        "d": "Korea's pending rules for staking rewards."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-nft-mint-fee-basis",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Are NFT mint fees part of the NFT cost basis?",
    "shortQ": "Yes. Fees you pay to mint or acquire an NFT, including gas, marketplace or creator fees directly required to mint it, can generally be capitalized into the NFT's cost basis. If you paid those fees in ETH or another crypto, paying it is also a disposal of that crypto and may create a small gain or loss. When you later sell the NFT, proceeds minus basis and selling fees determine gain, which may be taxed as collectible gain up to 28 percent in the US for long-term holdings.",
    "title": "NFT Mint Fees and Cost Basis | AutoCat",
    "desc": "Gas and mint fees paid to create an NFT can be added to its cost basis. Crypto used for fees is also disposed of for tax. Later sale gain is proceeds minus basis, up to 28% collectible rate.",
    "keywords": "NFT mint fee cost basis, NFT gas fee basis, minting NFT tax, NFT cost basis US, NFT mint tax, collectible basis NFT",
    "lede": "Minting an NFT means calling a smart contract to create a token, which costs gas and sometimes a mint price or platform fee. For tax purposes, those costs are part of what you paid to acquire the NFT and can increase its basis, reducing later gain. Separately, gas is paid in a crypto token, so you need to account for the disposal of the crypto used. Tracking both avoids overpaying tax when the NFT is sold.",
    "short": [
      {
        "b": "Add mint costs to basis.",
        "t": "Gas, mint price and directly related fees can be capitalized into the NFT's cost basis."
      },
      {
        "b": "Fee crypto is disposed of.",
        "t": "Paying gas or fees in ETH disposes of that ETH at fair market value."
      },
      {
        "b": "Selling reduces proceeds.",
        "t": "Marketplace and royalty fees on sale reduce proceeds or adjust basis depending on rules."
      }
    ],
    "blocks": [
      {
        "h": "What goes into the NFT's basis",
        "p": [
          "For a minted NFT, basis includes the mint cost plus gas and platform fees you paid to mint it. If you bought the NFT on a secondary market, basis includes purchase price plus gas and marketplace fees. If you paid in a volatile token, the USD value at the transaction time is the amount capitalized, and the token payment is a disposition of that token. Creator royalties paid when listing are selling expenses that reduce proceeds on sale."
        ],
        "table": {
          "head": [
            "Cost",
            "Treatment"
          ],
          "rows": [
            [
              "Mint price or primary purchase price",
              "Included in NFT cost basis"
            ],
            [
              "Gas fees for mint or buy",
              "Added to basis"
            ],
            [
              "Marketplace fee on purchase",
              "Added to basis"
            ],
            [
              "Gas paid in ETH",
              "Disposal of ETH, plus basis addition"
            ],
            [
              "Marketplace fee and royalty on sale",
              "Reduce sale proceeds"
            ],
            [
              "Allowlist or access costs",
              "Analyze whether directly part of acquisition"
            ]
          ]
        }
      },
      {
        "h": "How the cost flows to tax",
        "p": [
          "On sale, gain equals proceeds minus adjusted basis minus selling costs. In the US, NFTs are presumed collectibles, so long-term gain can be taxed at a maximum 28 percent rate; short-term gain is ordinary income. If the NFT is held as inventory by a creator or trader, different ordinary income rules can apply. Losses can offset capital gains subject to capital loss rules."
        ]
      },
      {
        "h": "Records for mints and trades",
        "p": [
          "Record the mint transaction hash, gas fee in ETH and USD value, platform fee, mint price and date. For multiple NFTs minted in one transaction, allocate gas and fees per NFT reasonably. Keep marketplace statements for secondary sales. In tax tools, import the wallet and review NFT transactions, adding missing mint gas to each NFT's basis."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I include NFT mint gas in cost basis?",
        "a": "Yes. Gas and fees directly required to mint or acquire the NFT can generally be capitalized into its cost basis."
      },
      {
        "q": "Is paying gas in ETH to mint taxable?",
        "a": "Yes. The ETH spent on gas is disposed of at fair market value, producing a small gain or loss, while the fee value is added to the NFT basis."
      },
      {
        "q": "What costs reduce NFT sale proceeds?",
        "a": "Marketplace fees and creator royalties charged on the sale generally reduce the proceeds used to compute gain."
      },
      {
        "q": "Why does my tax report show higher NFT gain than expected?",
        "a": "Mint gas and fees may not have been added to basis; enter them for each NFT to reduce the reported gain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "NFT collectible 28 percent rate",
        "d": "Why long-term NFT gains face the collectible rate."
      },
      {
        "h": "/qa/crypto-portfolio-nft-sale-tax.html",
        "t": "NFT sale tax",
        "d": "Reporting NFT sales and collectible vs capital gain."
      },
      {
        "h": "/qa/crypto-portfolio-gas-fee-cost-basis.html",
        "t": "Gas fees and cost basis",
        "d": "General gas fee treatment in basis and disposals."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-nft-sale-tax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "How is the sale of an NFT taxed?",
    "shortQ": "An NFT sale is generally a capital transaction: gain or loss equals sale proceeds minus your cost basis (mint price, purchase price, gas and buying fees) and minus selling fees and royalties. In the US, NFTs are presumed collectibles, so long-term gains held over one year can face a maximum 28 percent rate, while short-term gains are ordinary income. Creators selling their own NFTs may have ordinary income and self-employment tax. Other countries apply their capital gains or income rules to NFTs.",
    "title": "NFT Sale Tax: Collectible or Capital Gain? | AutoCat",
    "desc": "NFT sales are capital transactions with gain equal to proceeds minus basis and selling fees. US long-term NFT gains are taxed as collectibles up to 28%; short-term is ordinary.",
    "keywords": "NFT sale tax, NFT capital gains tax, NFT collectible 28, NFT marketplace fees tax, selling NFT tax US, NFT creator tax",
    "lede": "Selling an NFT transfers ownership of a unique digital asset. If you bought or minted it as an investment, the sale produces capital gain or loss based on your basis and holding period. The IRS treats NFTs as presumptively collectibles, so long-term gains use the 28 percent collectible rate cap. Selling fees, royalties and gas reduce proceeds or add to basis. Creators who mint and sell NFTs as inventory have different, ordinary income treatment.",
    "short": [
      {
        "b": "Gain = proceeds minus basis.",
        "t": "Subtract mint or purchase costs, buying gas and fees; deduct selling fees and royalties."
      },
      {
        "b": "US collectible rate.",
        "t": "Long-term NFT gains held over one year can be taxed up to 28 percent."
      },
      {
        "b": "Creators differ.",
        "t": "Primary sales by creators are generally ordinary business income, not capital gain."
      }
    ],
    "blocks": [
      {
        "h": "Calculating NFT sale gain",
        "p": [
          "Start with the sale price received in the marketplace's currency, then subtract marketplace fees, creator royalties, gas to sell and any listing fees to get net proceeds. Subtract your adjusted basis, which includes mint price or purchase price, buying gas and fees. The result is capital gain or loss. Selling in ETH means the ETH value at the time is both proceeds and a new basis in the ETH received, and later selling that ETH is another transaction."
        ],
        "code": {
          "lines": [
            "// NFT sale example",
            "// mint gas + mint fee basis = 0.05 ETH worth 150 USD",
            "// sale price = 1 ETH worth 3,000 USD",
            "// marketplace fee + royalty 5% = 150 USD, gas 10 USD",
            "// net proceeds = 2,840; gain = 2,840 - 150 = 2,690 USD",
            "// new ETH basis = 3,000 USD gross value received"
          ]
        }
      },
      {
        "h": "Collectible versus creator rules",
        "p": [
          "For US investors, NFTs are presumed collectibles under Section 408(m), so long-term gains are taxed at up to 28 percent rather than the standard 20 percent, while short-term gains are ordinary income. Creators who mint NFTs as part of a business report sale proceeds as ordinary income and may owe self-employment tax; gas and platform fees are business expenses. Royalties received by creators on secondary sales are also income."
        ]
      },
      {
        "h": "Other jurisdictions and records",
        "p": [
          "In the UK, NFTs are generally cryptoassets subject to CGT, with the 30-day and same-day matching rules but no benefit from pooling unique assets; in Germany, private sale NFTs held over one year are generally tax-free; in Korea, whether NFTs are virtual assets or other assets affects treatment and rules are still developing. Keep mint receipts, marketplace sale statements, wallets, gas records and royalty deductions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I pay tax when I sell an NFT?",
        "a": "Yes. Selling an NFT is generally a capital transaction, with gain or loss equal to net proceeds minus your cost basis."
      },
      {
        "q": "What is the US tax rate on NFT sales?",
        "a": "Long-term gains on NFTs held over one year can be taxed up to 28 percent as collectibles; short-term gains are ordinary income."
      },
      {
        "q": "Are NFT marketplace fees and royalties deductible?",
        "a": "They generally reduce sale proceeds when calculating gain, and buying fees add to basis."
      },
      {
        "q": "How are NFT creators taxed?",
        "a": "Primary sales by creators are generally ordinary income, potentially self-employment income, with related expenses deductible as business expenses."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-nft-collectible-28-percent.html",
        "t": "NFT collectible 28 percent rate",
        "d": "US collectible tax rate explained."
      },
      {
        "h": "/qa/crypto-portfolio-nft-mint-fee-basis.html",
        "t": "NFT mint fees and basis",
        "d": "Adding mint and gas costs to basis."
      },
      {
        "h": "/qa/crypto-tax-us-form-8949-schedule-d.html",
        "t": "Form 8949 and Schedule D",
        "d": "Where NFT capital gains are reported."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-dust-small-balance-report",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "Do I have to report tiny dust trades?",
    "shortQ": "Legally, yes. Most tax systems, including the US and UK, do not have a general de minimis exception for crypto disposals, so small sales, swaps and spending are reportable even if amounts are tiny; the UK only has its annual exempt amount and reporting thresholds, and Korea has the 2.5 million won deduction. In practice, you can summarize multiple small transactions where rules allow, but you should not ignore them or invent a cutoff. Reconcile dust balances and keep records.",
    "title": "Crypto Dust Trades: Reporting Small Amounts | AutoCat",
    "desc": "Tax systems generally require reporting even tiny crypto disposals; there is no universal de minimis rule. Use summary reporting where permitted, track dust and avoid fake losses or omissions.",
    "keywords": "crypto dust tax reporting, do I need to report small crypto trades, de minimis crypto tax, dust trades tax US, small crypto gains reporting, report tiny crypto transactions",
    "lede": "Dust refers to very small balances of crypto, often left over from fees, swaps, staking or spam. Taxpayers sometimes want to know if tiny trades below a few dollars can be ignored. In most countries, the law taxes all gains or income, though reporting systems and practical thresholds differ. The UK has an annual exempt amount and a reporting threshold based on proceeds; the US has no general de minimis for capital gains on crypto; Korea's basic deduction covers small total income. Consulting a tax adviser helps decide how to handle volumes of dust.",
    "short": [
      {
        "b": "No universal de minimis exception.",
        "t": "The US generally requires reporting all crypto disposals regardless of size."
      },
      {
        "b": "Use thresholds and summaries where allowed.",
        "t": "UK annual exempt amount and reporting thresholds, Korea's 2.5 million won deduction reduce small obligations."
      },
      {
        "b": "Don't create fake losses.",
        "t": "Ignoring or mislabeling dust can break balance reconciliation and trigger questions."
      }
    ],
    "blocks": [
      {
        "h": "Rules by jurisdiction",
        "p": [
          "In the US, capital gains on every sale, including dust, are reportable on Form 8949, though the IRS allows summarizing certain transactions with the same dates and character. In the UK, gains below the £3,000 annual exempt amount are not taxed, and reporting is only required if proceeds exceed £50,000 or gains exceed the exemption. In Korea, the 2.5 million won basic deduction means small net gains may result in no tax once the tax starts, but the income may still need to be reported. Other countries vary."
        ],
        "table": {
          "head": [
            "Jurisdiction",
            "Small disposition rule"
          ],
          "rows": [
            [
              "United States",
              "No general de minimis for crypto; report all, summarize if rules permit"
            ],
            [
              "United Kingdom",
              "£3,000 annual exempt amount; report if proceeds over £50,000 or gains over allowance"
            ],
            [
              "Korea",
              "2.5 million won annual deduction; report income, tax may be zero"
            ],
            [
              "Germany",
              "Small exemption around 1,000 euros for private sale gains"
            ],
            [
              "Australia",
              "No general de minimis; small gains reported in annual return"
            ]
          ]
        }
      },
      {
        "h": "Practical handling of dust",
        "p": [
          "If an exchange or tax tool auto-converts dust to BNB or another token, that conversion is a disposal and must be recorded. Swaps that leave tiny fractions of tokens and wallet consolidation are also disposals. Rather than ignoring dust, group similar tiny transactions with summary lines where the form instructions allow, or compute each and keep the detailed file. Spam tokens with no value can be ignored if they are not genuine income, but genuine token sales are reportable."
        ]
      },
      {
        "h": "Avoiding problems",
        "p": [
          "Do not claim a loss for dust you still hold or hide disposals to make the report match your bank account. Reconcile balances after reporting dust and keep a note of any items intentionally treated as zero value. For high-volume trading or airdrops, a tax tool can handle the volume and produce summary schedules. If you plan to consolidate dust, do it in a year and jurisdiction where you understand the reporting treatment."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do I have to report tiny crypto trades?",
        "a": "In most jurisdictions, including the US, yes in principle. Thresholds like the UK annual exempt amount or Korea's 2.5 million won deduction may mean little or no tax, but reporting rules still apply."
      },
      {
        "q": "Is there a de minimis rule for crypto in the US?",
        "a": "There is no general de minimis exception for capital gains on crypto; all disposals should be reported, though summary reporting is allowed in some cases."
      },
      {
        "q": "Can I ignore dust balances forever?",
        "a": "Holding dust is not a taxable event, but if you later sell, swap or convert it, that disposal should be reported."
      },
      {
        "q": "How do I report many small transactions?",
        "a": "Use tax software to compute them and summary reporting where form instructions permit, keeping detailed records."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "UK CGT annual allowance",
        "d": "The UK exemption and reporting thresholds."
      },
      {
        "h": "/qa/crypto-tax-korea-250-deduction-calculation.html",
        "t": "Korea 2.5 million won deduction",
        "d": "How the Korean basic deduction covers small net gains."
      },
      {
        "h": "/qa/crypto-portfolio-spam-token-airdrop-ignore.html",
        "t": "Spam token airdrops",
        "d": "Why worthless spam tokens are not taxable income."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-p2p-trade-record",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How do I document a P2P or OTC crypto trade for taxes?",
    "shortQ": "Record each P2P or OTC trade with a written record: parties or platform, date and time in UTC, asset and quantity, price per unit and total amount, payment currency and method, bank transaction reference, fees, wallet addresses and transaction hashes. Use the fair market value at the trade time to measure proceeds or cost, and match the bank payment to the crypto transfer. P2P counter-parties do not issue tax forms, so your own documentation is the evidence.",
    "title": "P2P and OTC Trade Records for Tax | AutoCat",
    "desc": "Document P2P and OTC crypto trades with parties, date, asset, quantity, price, fees, payment references, addresses and transaction hashes. Counterparties do not issue tax forms.",
    "keywords": "P2P crypto trade tax record, OTC crypto trade documentation, peer to peer bitcoin tax, crypto OTC record keeping, P2P exchange history tax, over the counter crypto tax",
    "lede": "Peer-to-peer marketplaces and over-the-counter desks let people trade crypto directly without a public order book. They may have limited reporting and records compared with major exchanges. For taxes, a P2P or OTC trade is a disposal or acquisition at the agreed price and fair market value. Because there may be no Form 1099 or exchange statement, a complete written record with payment and on-chain proof is essential.",
    "short": [
      {
        "b": "Record both sides of the trade.",
        "t": "Bank payment reference and crypto transaction hash tie the trade together."
      },
      {
        "b": "Use fair market value at the time.",
        "t": "Even if the price differs from market, proceeds or cost are measured at fair market value."
      },
      {
        "b": "No standard tax form.",
        "t": "P2P counterparties do not report to tax authorities, so your own records are the proof."
      }
    ],
    "blocks": [
      {
        "h": "What to document for each trade",
        "p": [
          "For a buy: date and time, platform or OTC desk, seller identity or entity, asset and quantity, price per unit, total fiat, fees, payment method and bank transaction ID, receiving wallet address and transaction hash. For a sell: buyer, proceeds, receiving bank reference, sending wallet and transaction hash. Include escrow release messages and chat records if they document the agreed price. For OTC desk trades, keep the trade confirmation and signed agreement."
        ],
        "table": {
          "head": [
            "Field",
            "Why it matters"
          ],
          "rows": [
            [
              "Date and time UTC",
              "Determines tax year and fair market value"
            ],
            [
              "Counterparty identity",
              "Supports legitimacy and contract terms"
            ],
            [
              "Asset, quantity, price",
              "Proceeds and acquisition cost"
            ],
            [
              "Fees",
              "Adjust basis or proceeds"
            ],
            [
              "Bank payment reference",
              "Links fiat to the crypto transaction"
            ],
            [
              "Wallet addresses and tx hash",
              "On-chain proof of transfer"
            ],
            [
              "Platform or escrow records",
              "Evidence of trade execution and release"
            ]
          ]
        }
      },
      {
        "h": "Valuation and tax reporting",
        "p": [
          "P2P deals sometimes occur at prices above or below the market. Tax rules generally use fair market value at the date of the trade for income or gain, and if you sell below market to a related party, gift or below-market rules may apply. Report the disposal on your tax return with proceeds and basis, and record the acquired asset with its cost. If the P2P platform issues a statement, reconcile it with your bank and wallet records."
        ]
      },
      {
        "h": "P2P platforms and Korean rules",
        "p": [
          "Domestic exchanges may report transaction data, but P2P trades outside registered exchanges are not automatically reported, placing more responsibility on the taxpayer. Korean tax authorities can still obtain bank records and on-chain data. Keep records of the fiat bank transfer, because large unexplained bank transfers can trigger questions. Use a standardized spreadsheet and back up bank receipts and transaction screenshots."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do P2P crypto trades need to be reported for tax?",
        "a": "Yes. A P2P sale is a taxable disposal if it produces a gain; P2P buys establish cost basis, and both should be documented even if no form is issued."
      },
      {
        "q": "What records do I need for an OTC trade?",
        "a": "Trade confirmation or agreement, counterparty details, date, asset, quantity, price, fees, bank payment reference, wallet addresses and transaction hashes."
      },
      {
        "q": "What value do I use if my P2P price differs from the market?",
        "a": "Tax rules generally look to fair market value at the time of the transaction; document the price and a market reference."
      },
      {
        "q": "Are P2P trades reported to Korean tax authorities?",
        "a": "Non-exchange P2P trades are not automatically reported like registered exchange transactions, but bank and on-chain records can still be reviewed, so keep your own evidence."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-exchange-history-csv-format.html",
        "t": "Crypto tax CSV format",
        "d": "Putting P2P records into a clean ledger format."
      },
      {
        "h": "/qa/crypto-portfolio-record-retention-period.html",
        "t": "Record retention periods",
        "d": "How long to keep bank and trade records."
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Korean exchange reporting to NTS",
        "d": "How domestic exchange data differs from P2P records."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-lost-wallet-funds",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Accounting",
    "question": "What happens tax-wise when crypto is lost in an inaccessible wallet?",
    "shortQ": "Losing access to a wallet through a forgotten seed phrase, lost device or corrupted file does not by itself create a deductible tax loss in most systems. The crypto is still yours in principle, and loss rules usually require a sale or exchange, complete worthlessness, or a federally declared disaster for personal casualty loss in the US. Theft is different from losing keys. Keep detailed evidence of the wallet, addresses, last transactions and recovery attempts; consult a tax adviser before claiming anything.",
    "title": "Lost Wallet Crypto: Tax Loss Documentation | AutoCat",
    "desc": "Crypto lost due to forgotten keys or lost devices usually is not deductible without a disposal or worthlessness. Theft is separate. Document wallet address, transactions, recovery attempts and advice.",
    "keywords": "lost crypto wallet tax loss, forgotten seed phrase tax deduction, inaccessible wallet tax, lost bitcoin deduction, crypto lost keys tax, unrecoverable crypto tax",
    "lede": "Crypto self-custody puts responsibility for keys on the owner. If the seed phrase or hardware wallet is lost, the assets remain on chain at addresses you may still see, but you cannot move them. Tax systems generally do not treat this as a completed loss because you still legally own the asset and might recover it. Some frameworks have negligible value or abandonment concepts, but rules are strict. Recording facts now helps if a claim is ever possible.",
    "short": [
      {
        "b": "Losing keys is not automatically a loss.",
        "t": "You still own the crypto when a wallet is lost; no sale or exchange occurred, so there is no taxable event."
      },
      {
        "b": "Theft has different rules.",
        "t": "Stolen crypto may be analyzed under theft or casualty rules, which are also restrictive."
      },
      {
        "b": "Document the facts.",
        "t": "Keep addresses, last known balances, recovery attempts and any professional help records."
      }
    ],
    "blocks": [
      {
        "h": "Tax treatment possibilities",
        "p": [
          "In the US, personal casualty and theft losses are generally limited to federally declared disasters, and mere loss of private keys is neither a sale nor clearly a casualty. Abandoning property is generally not a deductible event. Some taxpayers argue for a theft loss if keys were stolen by a scammer, but that also faces the disaster limitation for individuals. If the asset becomes truly worthless under strict rules, a loss may be possible, but crypto with an active market and visible balance is not worthless just because you lack the key. In the UK, negligible value claims might apply in limited situations. Other countries vary."
        ],
        "table": {
          "head": [
            "Event",
            "Likely US treatment"
          ],
          "rows": [
            [
              "Forgot seed phrase or lost hardware wallet",
              "Not a taxable disposition; generally no loss deduction"
            ],
            [
              "Device destroyed in a federal disaster",
              "Possible casualty loss subject to limits"
            ],
            [
              "Keys stolen through fraud or hack",
              "Theft loss limited for individuals; possibly capital loss analysis"
            ],
            [
              "Wallet file corrupted",
              "No sale or exchange; generally no deduction"
            ],
            [
              "Crypto moved to inaccessible smart contract",
              "Analyze as transfer or loss; hard to claim"
            ],
            [
              "Reward or recovery later",
              "Income or basis adjustment when received"
            ]
          ]
        }
      },
      {
        "h": "Records and evidence",
        "p": [
          "Write a memo of the wallet address, derivation path if known, balances, dates of loss, last transactions and what recovery steps you tried. Keep the damaged hardware device or file, emails with support, recovery service reports and police reports if relevant. These records can support a future tax position, insurance claim or estate matter. Do not create a fake sale to a zero-proceeds address solely to claim a loss, as that can be challenged."
        ]
      },
      {
        "h": "Preventing future loss",
        "p": [
          "Use hardware wallets, test backups with small amounts, store seed phrases securely offline, consider multisig or social recovery and document recovery instructions for trusted family. Avoid storing seed phrases in cloud notes or photos. For large holdings, work with a custodian or professional key management service and review inheritance planning."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I claim a tax loss if I forgot my crypto wallet password or seed phrase?",
        "a": "Generally no. Losing access is not a sale or exchange and the asset is still yours, so most systems do not allow a loss deduction just for lost keys."
      },
      {
        "q": "Is lost crypto treated like stolen crypto for taxes?",
        "a": "No. Theft involves an unlawful taking and follows theft loss rules, which are restrictive for individuals; lost keys are an access failure."
      },
      {
        "q": "What records should I keep for lost wallet crypto?",
        "a": "Wallet addresses, balances, last transactions, dates, recovery attempts, support communications and any police or professional reports."
      },
      {
        "q": "Should I sell or transfer worthless tokens to claim a loss?",
        "a": "Do not fake a transaction to create a loss; it may be challenged. Get advice on valid disposal or worthlessness rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "US crypto theft loss rules",
        "d": "When stolen crypto might be deductible."
      },
      {
        "h": "/qa/crypto-portfolio-scam-rug-loss-record.html",
        "t": "Rug pull loss records",
        "d": "Documenting scam and worthless token losses."
      },
      {
        "h": "/qa/crypto-portfolio-year-end-snapshot.html",
        "t": "Year-end holdings snapshot",
        "d": "Recording holdings including inaccessible wallets."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-realized-vs-unrealized-pnl",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · PnL",
    "question": "Why does my portfolio show unrealized gains but no tax?",
    "shortQ": "Because unrealized gains are only paper gains: they exist while you still hold the coin and are not taxable until you sell, swap, spend or otherwise dispose of it. Tax is based on realized gains, where proceeds minus cost basis are locked in by a transaction. Portfolio dashboards may show total PnL including unrealized, while tax reports only include realized events. Watch out that some events like coin-to-coin swaps and §1256 futures mark-to-market can realize gains even without cashing out to fiat.",
    "title": "Realized vs Unrealized PnL in Crypto Tax | AutoCat",
    "desc": "Unrealized crypto gains are paper gains not taxed until you dispose of the asset. Tax applies to realized gains from sales, swaps and spending, plus mark-to-market futures or trader elections.",
    "keywords": "realized vs unrealized crypto, unrealized gains tax crypto, paper gains crypto tax, realized gain definition crypto, crypto portfolio PnL tax, mark to market crypto",
    "lede": "Portfolio trackers show your total profit or loss, combining gains you have locked in with gains that exist only on paper. Tax authorities tax realized gains, not fluctuations. A holding that rose 50 percent with no sale creates no tax event. Investors need to distinguish the two to plan cash for taxes, avoid surprise bills after swaps, and understand why a portfolio value drop does not automatically create a deductible loss.",
    "short": [
      {
        "b": "Unrealized = holding gains.",
        "t": "Price changes while still holding are not taxable and not deductible."
      },
      {
        "b": "Realized = disposed gains.",
        "t": "Sales, swaps, spending and some futures mark-to-market create tax events."
      },
      {
        "b": "Tax reports use realized.",
        "t": "Portfolio total PnL and taxable income differ; check net realized gain for the year."
      }
    ],
    "blocks": [
      {
        "h": "What realizes a gain or loss",
        "p": [
          "Selling crypto for fiat or stablecoins, swapping one crypto for another, paying for goods or services, gifting to someone else (for the donor, with special basis rules) and receiving staking or airdrop income are realized events. Moving between your own wallets is not. Section 1256 futures are marked to market at year-end even if still open, and traders who elect mark-to-market status may realize gains annually. For most investors, holding through volatility creates no tax."
        ],
        "table": {
          "head": [
            "Event",
            "Realized?"
          ],
          "rows": [
            [
              "Price rises while holding",
              "No"
            ],
            [
              "Sell to fiat or stablecoin",
              "Yes"
            ],
            [
              "Swap one coin for another",
              "Yes, in most jurisdictions"
            ],
            [
              "Spend on goods or services",
              "Yes"
            ],
            [
              "Transfer between own wallets",
              "No"
            ],
            [
              "Section 1256 futures open at year-end",
              "Yes, mark-to-market"
            ]
          ]
        }
      },
      {
        "h": "Using both metrics",
        "p": [
          "Unrealized PnL helps you see total performance and decide whether to harvest gains or losses before year-end. Realized PnL determines estimated tax payments and filing. A portfolio may show high total gains but zero realized tax, or the opposite if you sold a big winner and still hold losers. Track realized gains separately by year and quarter and set aside tax as you realize gains."
        ]
      },
      {
        "h": "Avoiding surprises",
        "p": [
          "Swapping coins to lock in profits is a realized event even without withdrawing to a bank. Year-end tax-loss harvesting sells losers to realize losses that offset realized gains, subject to wash-sale and matching rules. Do not assume falling prices create deductible losses while you keep holding. Use tax software or a spreadsheet that separates realized and unrealized amounts and plan with an adviser for large positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are unrealized crypto gains taxable?",
        "a": "No. Gains are taxed when realized through a sale, swap, spending or other disposition, not while you hold the asset."
      },
      {
        "q": "Why does my tax report show less than my portfolio gain?",
        "a": "Your portfolio includes unrealized gains on coins you still hold; the tax report includes only realized events."
      },
      {
        "q": "Is swapping BTC for ETH a realization?",
        "a": "Yes in most jurisdictions, including the US. Even though you did not withdraw cash, disposing of BTC realizes gain or loss."
      },
      {
        "q": "Can I claim unrealized losses?",
        "a": "No. A loss is generally deductible only when realized through a sale or exchange, subject to rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-crypto-to-crypto-swap.html",
        "t": "US crypto-to-crypto swaps",
        "d": "Why swaps realize gains without cash-out."
      },
      {
        "h": "/qa/crypto-portfolio-tracker-wrong-pnl.html",
        "t": "Why trackers show wrong PnL",
        "d": "Portfolio PnL errors to review."
      },
      {
        "h": "/qa/crypto-tax-us-estimated-tax-penalty.html",
        "t": "Estimated tax penalties on gains",
        "d": "Planning payments as gains are realized."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-year-end-snapshot",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How do I take a year-end crypto holdings snapshot for taxes?",
    "shortQ": "At a fixed year-end cutoff, usually December 31 at 23:59 local or UTC, record every wallet and exchange balance by asset, the USD or local currency price at that time with its source, the cost basis and unrealized gain, and details of transfers in transit or pending rewards. Save CSV exports, screenshots with timestamps and transaction lists. The snapshot supports tax reconciliation, reports like FBAR and Form 8938, and special rules such as Korea's year-end deemed cost for pre-2029 holdings.",
    "title": "Year-End Crypto Snapshot: Records to Keep | AutoCat",
    "desc": "Take a year-end crypto snapshot at a fixed cutoff: balances per account and asset, prices and sources, cost basis, pending items, exports and screenshots for tax reconciliation and reporting.",
    "keywords": "year-end crypto snapshot, crypto portfolio year end tax, December 31 crypto records, crypto tax year end checklist, year-end holdings report, crypto closing balances tax",
    "lede": "Year-end is the boundary for tax reporting in many countries and the date used for foreign account reports and deemed costs. Exchanges and wallets show balances that may change later due to rewards or transfers. A snapshot taken at the right time with clear price sources provides evidence of holdings and values. It also makes next year's reconciliation and tax tool import much easier.",
    "short": [
      {
        "b": "Fix the cutoff and record balances.",
        "t": "Note balances per exchange, wallet and asset at December 31 23:59."
      },
      {
        "b": "Record prices and sources.",
        "t": "Capture year-end prices from a named exchange or data source."
      },
      {
        "b": "Save raw evidence.",
        "t": "Export CSVs, statements and timestamped screenshots; note in-transit transfers and pending rewards."
      }
    ],
    "blocks": [
      {
        "h": "What to include in the snapshot",
        "p": [
          "Create a table with exchange or wallet, account/address, asset, quantity, price at cutoff, market value, average cost basis, unrealized gain or loss, and notes. Include a copy of exchange year-end statements, wallet CSV exports and screenshots showing the timestamp and balance. Note pending deposits, withdrawals, unbonding staking assets, pending rewards and any borrowed or lent positions so values are not double counted."
        ],
        "table": {
          "head": [
            "Item",
            "Why"
          ],
          "rows": [
            [
              "Balances by account and asset",
              "Tax reconciliation and proof of holdings"
            ],
            [
              "Price at cutoff and source",
              "Valuation for reports and deemed cost"
            ],
            [
              "Cost basis per asset",
              "Unrealized gain and future calculations"
            ],
            [
              "Pending transfers and rewards",
              "Avoid double counting or missing income"
            ],
            [
              "Exchange statements and CSV",
              "Supporting evidence"
            ],
            [
              "Screenshots with timestamp",
              "Evidence of balances at the time"
            ]
          ]
        }
      },
      {
        "h": "Special uses by jurisdiction",
        "p": [
          "US taxpayers with foreign accounts need year-end values for FBAR and Form 8938, though FBAR also requires maximum values during the year. Korean taxpayers will use the December 31, 2028 snapshot for the deemed cost of pre-2029 holdings when the tax starts in 2029, so that year-end is especially important. Japan's planned 2028 tax reform may also use year-end valuations, and the UK and other countries may ask for year-end portfolio values in reporting. Year-end data also supports estate planning."
        ]
      },
      {
        "h": "Practical tips",
        "p": [
          "Set a reminder on December 31 to export everything before markets and exchanges roll into the new year, and check timezone differences for overseas exchanges. Note that Korea Standard Time and UTC year-end occur at different hours, so choose the cutoff matching your tax year. Store the snapshot in a dedicated folder with prior years and back it up outside your computer."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why take a year-end crypto snapshot?",
        "a": "It records balances and values at the tax-year boundary for reconciliation, reporting forms, foreign account reports and special deemed cost rules."
      },
      {
        "q": "What date should the snapshot use?",
        "a": "December 31 at a fixed cutoff time, usually 23:59 in your local tax timezone, with consistency for overseas exchanges."
      },
      {
        "q": "What prices should I record?",
        "a": "The market price at the cutoff from a reputable exchange or data source, and note the source and time."
      },
      {
        "q": "Is a screenshot enough proof?",
        "a": "Screenshots are helpful, but combine them with CSV exports, exchange statements and transaction records for stronger evidence."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-korea-pre-2029-holdings-valuation.html",
        "t": "Korea pre-2029 deemed cost",
        "d": "Why the 2028 year-end snapshot will matter."
      },
      {
        "h": "/qa/crypto-tax-us-fbar-overseas-exchange.html",
        "t": "FBAR overseas crypto exchanges",
        "d": "Foreign account values reported to FinCEN."
      },
      {
        "h": "/qa/crypto-portfolio-reconcile-exchange-balance.html",
        "t": "Reconciling exchange balances",
        "d": "Using the snapshot to validate tax reports."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-record-retention-period",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Records",
    "question": "How long should I keep crypto tax records?",
    "shortQ": "Keep records at least as long as the tax authority can audit or assess, and longer for cost basis records. In the US, the general IRS assessment period is three years after filing, six years for substantial understatement of income, and longer for fraud or no return; basis records should be kept indefinitely because they affect future sales. The UK generally requires records for at least five years after the 31 January filing deadline, Korea generally five to ten years depending on the tax and fraud rules, and Australia five years after the CGT event. A safe practice is to keep all crypto records permanently.",
    "title": "Crypto Tax Record Retention Periods | AutoCat",
    "desc": "Keep crypto records at least the audit period: US generally 3 to 6 years, UK around 5 years after filing, Korea 5 to 10 years, and keep cost basis records indefinitely since they affect future sales.",
    "keywords": "crypto tax record retention, how long keep crypto records, tax record retention period crypto, IRS 3 year audit crypto, HMRC record keeping crypto, Korea tax record retention 5 years",
    "lede": "Crypto records prove your cost basis, income, disposals and tax payments. Tax authorities have different audit and assessment periods, but cost basis can affect tax for years or decades after the original purchase, especially with buy-and-hold investments and inheritance. Storage is cheap compared with losing proof of a purchase price that determines thousands in tax. A simple annual folder structure and cloud backup make retention easy.",
    "short": [
      {
        "b": "Keep at least the audit period.",
        "t": "US generally 3 to 6 years; UK around 5 years after filing; Korea 5 to 10 years."
      },
      {
        "b": "Keep basis records longer.",
        "t": "Proof of acquisition cost may be needed years later when the asset is finally sold."
      },
      {
        "b": "Back up everything.",
        "t": "Store exchange CSVs, wallet exports, statements and computations in organized folders."
      }
    ],
    "blocks": [
      {
        "h": "Retention periods by country",
        "p": [
          "In the US, the IRS generally has three years after a return is filed to assess tax, six years if income is understated by more than 25 percent, and no limit for fraud or failure to file. FBAR records should be kept at least five years. The UK requires individuals to keep records for at least five years after the 31 January deadline following the tax year. Australia requires records for five years after the CGT event or the return. Korea's National Tax Service has assessment periods generally five years, extended to ten years for fraud or unreported income, and corporate books longer. Germany requires business records for ten years and private asset records vary. Always confirm the current rules."
        ],
        "table": {
          "head": [
            "Jurisdiction",
            "Minimum guidance"
          ],
          "rows": [
            [
              "United States",
              "3 years general, 6 for substantial understatement, unlimited for fraud or no filing"
            ],
            [
              "United Kingdom",
              "At least 5 years after the 31 January filing deadline"
            ],
            [
              "Australia",
              "5 years after the CGT event"
            ],
            [
              "Korea",
              "Generally 5 years, 10 years for fraud; confirm current NTS rules"
            ],
            [
              "Germany",
              "Bookkeeping records 10 years; private asset records vary"
            ],
            [
              "Cost basis records",
              "Keep indefinitely or until well after disposal"
            ]
          ]
        }
      },
      {
        "h": "What counts as a record",
        "p": [
          "Keep exchange statements, trade and deposit/withdrawal CSVs, wallet transactions, on-chain hashes, bank and card statements, tax software exports, gift and inheritance documents, and the computation showing how gains were calculated. Screenshots of balances and prices are helpful. Also keep filed returns and payment receipts, because they prove the tax was reported and paid."
        ]
      },
      {
        "h": "Organizing and backing up",
        "p": [
          "Create one folder per tax year with subfolders for exchanges, wallets, calculations and returns, and back them up to encrypted cloud storage and an offline drive. Encryption protects data, while the passphrase must be accessible to heirs or executors. Keep original raw exports unchanged and store normalized CSVs alongside. When you switch tax tools or accountants, export the prior data so it remains accessible if a service shuts down."
        ]
      }
    ],
    "faq": [
      {
        "q": "How long should I keep crypto tax records in the US?",
        "a": "At least three years after filing generally, six years for significant understatements, and longer for fraud or no return; keep cost basis records indefinitely."
      },
      {
        "q": "How long does HMRC require crypto records?",
        "a": "Generally at least five years after the 31 January filing deadline for the relevant tax year."
      },
      {
        "q": "Why keep records beyond the audit period?",
        "a": "Cost basis from an old purchase can determine tax when you sell years later, and inheritance or gift rules may need the history."
      },
      {
        "q": "What records should I keep?",
        "a": "Exchange and wallet statements, transaction CSVs, bank records, tax computations, filed returns and payment receipts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-year-end-snapshot.html",
        "t": "Year-end snapshot",
        "d": "The annual records to retain."
      },
      {
        "h": "/qa/crypto-portfolio-exchange-history-csv-format.html",
        "t": "Crypto tax CSV format",
        "d": "Normalizing records for long-term storage."
      },
      {
        "h": "/qa/crypto-tax-korea-filing-may-next-year.html",
        "t": "Korea filing in May",
        "d": "Retaining Korean returns and workpapers."
      }
    ]
  },
  {
    "slug": "crypto-tax-us-nonresident-alien-crypto",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · US",
    "question": "How are nonresident aliens taxed on US crypto exchange gains?",
    "shortQ": "Nonresident aliens are generally not subject to US tax on capital gains from buying and selling crypto for their own account if they are not engaged in a US trade or business and the gains are not effectively connected. Passive investment gains on a US exchange are usually outside US tax, but income from a US trade or business, such as active trading, mining or services, can be taxed. Interest or rewards sourced in the US may face 30 percent withholding or treaty rates. File W-8BEN with the platform and check your residence and treaty.",
    "title": "US Nonresident Alien Crypto Tax Basics | AutoCat",
    "desc": "Nonresident aliens generally avoid US tax on passive crypto capital gains if not engaged in a US trade or business, but ECI, staking or service income and US-source FDAP may be taxed or withheld.",
    "keywords": "nonresident alien crypto tax, NRA crypto gains US, US tax nonresident crypto exchange, W-8BEN crypto, foreign investor US crypto tax, ECI crypto trading US",
    "lede": "The United States taxes nonresident aliens differently from citizens and residents. Foreign persons are taxed on US-source income, including income effectively connected with a US trade or business, and on certain fixed or determinable annual or periodical income like interest and dividends. Portfolio capital gains of a nonresident alien are generally not taxed by the US if not effectively connected. This makes the facts of trading activity, entity structure and US presence critical.",
    "short": [
      {
        "b": "Passive capital gains usually not taxed.",
        "t": "Foreign investors trading on US exchanges for their own account generally avoid US capital gains tax."
      },
      {
        "b": "US trade or business changes it.",
        "t": "Active trading, mining, or providing services from the US can create ECI taxable in the US."
      },
      {
        "b": "US-source income may be withheld.",
        "t": "Interest, staking rewards or service income from US sources can face 30 percent withholding or treaty rates."
      }
    ],
    "blocks": [
      {
        "h": "The core distinction",
        "p": [
          "Nonresident aliens are generally not taxed on US-source capital gains unless they are engaged in a US trade or business and the gains are effectively connected, or special rules apply. Trading crypto for your own account does not usually create a trade or business, but frequent active trading in the US, working from a US office, mining or staking as a business can. Income from services performed in the US is taxable. Interest or staking rewards may be US-source or foreign-source depending on the payer and facts."
        ],
        "table": {
          "head": [
            "Activity",
            "Likely US tax for nonresident alien"
          ],
          "rows": [
            [
              "Buying and selling crypto on US exchange passively",
              "Generally no US tax on capital gain"
            ],
            [
              "Active trading as a US trade or business",
              "ECI taxable at graduated rates"
            ],
            [
              "Mining or staking as a business in the US",
              "Potential ECI and reporting"
            ],
            [
              "Services performed from the US",
              "US-source income taxable"
            ],
            [
              "Interest or rewards from US sources",
              "Possible 30 percent withholding or treaty rate"
            ],
            [
              "Crypto held in US LLC/entity",
              "Entity taxation and ECI rules apply"
            ]
          ]
        }
      },
      {
        "h": "Forms and practical steps",
        "p": [
          "Platforms ask foreign users for Form W-8BEN to certify foreign status and treaty claims. US exchanges may report transactions on 1099-DA or 1042-S depending on the income. Filing a US return may be required if you have ECI, withholding, or want a refund of over-withheld tax. Always consider your home country's worldwide tax rules, since the US not taxing passive gains does not mean your residence country won't."
        ]
      },
      {
        "h": "Structures and advice",
        "p": [
          "Investors often ask about using a foreign corporation or offshore LLC to invest in US crypto. Such structures have US tax consequences, reporting obligations and treaty considerations. Do not assume a structure avoids US tax without proper legal advice. Consult a US tax adviser experienced with international taxpayers and your home country adviser before trading actively or structuring investments."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do nonresident aliens pay US tax on crypto gains?",
        "a": "Generally no on passive capital gains from trading for your own account if not engaged in a US trade or business, but active business income and certain US-source income can be taxed."
      },
      {
        "q": "What is a US trade or business for crypto?",
        "a": "Facts like active trading, working from the US, mining or providing services can create a US trade or business and make gains effectively connected income."
      },
      {
        "q": "What is Form W-8BEN used for?",
        "a": "It certifies foreign status and treaty claims to US platforms and withholding agents so they apply correct reporting and withholding."
      },
      {
        "q": "Will a US exchange issue me a 1099-DA as a nonresident?",
        "a": "US platforms may issue 1099-DA or 1042-S depending on the type of income and your certification; foreign status does not automatically mean no reporting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "Form 1099-DA reporting",
        "d": "US broker reporting that may apply to foreign users."
      },
      {
        "h": "/qa/crypto-tax-us-crypto-ira-prohibited.html",
        "t": "Crypto in a US IRA",
        "d": "Retirement account rules for US persons."
      },
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Singapore crypto tax",
        "d": "Comparing residence-based taxation in another country."
      }
    ]
  },
  {
    "slug": "crypto-tax-uk-staking-rewards-income",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · UK",
    "question": "Are UK staking rewards taxed as income or capital gains?",
    "shortQ": "HMRC treats staking rewards as income, usually miscellaneous income, when the rewards are received and become available, valued at market value in pounds at that time. You pay Income Tax on that value, and the same value becomes your allowable cost for Capital Gains Tax when you later sell the reward tokens. Activity that amounts to a trade, such as professional validation or staking as a business, may be taxed as trading income instead. Staking the original tokens is not a disposal.",
    "title": "UK Staking Rewards: Income vs Capital Gains | AutoCat",
    "desc": "HMRC taxes staking rewards as income at market value when received, not as capital gains, with that value becoming CGT cost on later sale. Trading-level staking may be trading income.",
    "keywords": "UK staking rewards tax, HMRC staking crypto, staking income tax UK, staking rewards capital gains UK, crypto staking tax HMRC, misc income staking UK",
    "lede": "HMRC's cryptoasset guidance treats rewards from staking, and similar receipt-based rewards, as income in the hands of the recipient when they are received. The value at receipt is taxable income, and it sets the base cost for future capital gains. This differs from simply holding crypto and selling at a profit, which is taxed as capital gain. Whether the income is miscellaneous income or trading income depends on the scale and organization of the activity.",
    "short": [
      {
        "b": "Rewards are income on receipt.",
        "t": "Value in pounds when received and available is taxable income."
      },
      {
        "b": "Value becomes CGT cost.",
        "t": "Later sale pays CGT only on gain above the receipt value."
      },
      {
        "b": "Trading staking may be trading income.",
        "t": "Professional validators or staking businesses may fall under trading income rules."
      }
    ],
    "blocks": [
      {
        "h": "How HMRC treats staking",
        "p": [
          "Staking rewards are generally taxable as miscellaneous income at the market value when received. If the reward is in the same token or another token, that value becomes the acquisition cost for CGT and the holding period starts at receipt. If you stake tokens you already own, moving them to a staking contract is generally not a disposal, but if the arrangement changes ownership or returns a different token, the analysis can differ. Rewards that are locked or unavailable may be taxed when control is gained."
        ],
        "table": {
          "head": [
            "Event",
            "UK tax treatment"
          ],
          "rows": [
            [
              "Stake existing tokens",
              "Generally not a disposal"
            ],
            [
              "Receive staking rewards",
              "Miscellaneous income at market value when available"
            ],
            [
              "Later sell reward tokens",
              "CGT on proceeds minus receipt value"
            ],
            [
              "Staking as a business",
              "May be trading income with different rules"
            ],
            [
              "Slashing or loss of staked tokens",
              "Analyze CGT or income loss; keep records"
            ],
            [
              "Liquid staking token exchange",
              "May be a disposal when converting; analyze terms"
            ]
          ]
        }
      },
      {
        "h": "Reporting and payment",
        "p": [
          "Staking income should be reported on your Self Assessment return for the tax year received, and Income Tax paid through the normal payment deadlines. It is not usually taxed through PAYE. Keep records of each reward: date, token, quantity, GBP value at receipt, validator or platform, and transaction reference. Use a reputable exchange rate at the receipt time and be consistent."
        ]
      },
      {
        "h": "CGT on later sale",
        "p": [
          "When you sell reward tokens, apply HMRC's share matching rules and the Section 104 pool to compute the cost. Include the receipt value in the pool when the tokens enter your holdings. The £3,000 annual exempt amount and 18 or 24 percent CGT rates apply to the gain. If staking is a trade, income is taxed as trading profit instead of miscellaneous income, with different timing and allowance rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are staking rewards income or capital gains in the UK?",
        "a": "HMRC treats them as income, usually miscellaneous income, at market value when received, not as capital gains at receipt."
      },
      {
        "q": "What is the cost basis of staking rewards for UK CGT?",
        "a": "The market value at the time the rewards are received and available becomes your acquisition cost for later disposals."
      },
      {
        "q": "Is staking my crypto a disposal?",
        "a": "Generally staking your existing tokens is not a disposal if you retain ownership, though the specific arrangement matters."
      },
      {
        "q": "When is staking taxed as trading income?",
        "a": "If you stake as a trade or business, such as a professional validator operation or organized staking business, HMRC may tax the activity as trading income."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-uk-cgt-rate-allowance.html",
        "t": "UK CGT rates and allowance",
        "d": "Rates and reporting thresholds for later sales."
      },
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "UK HMRC pooling",
        "d": "How reward tokens enter the Section 104 pool."
      },
      {
        "h": "/qa/crypto-tax-us-staking-revenue-ruling-2023-14.html",
        "t": "US staking reward ruling",
        "d": "US approach to staking income timing for comparison."
      }
    ]
  },
  {
    "slug": "crypto-tax-japan-2028-reform-20-percent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Japan",
    "question": "What changes for Japanese crypto tax in 2028?",
    "shortQ": "Japan's tax reform plan would move crypto gains from progressive miscellaneous income to separate taxation at 20 percent, with a 2 million yen annual exemption and allowing losses to carry forward for three years, for transactions from around 2028. The plan aims to align crypto with other investment income and reduce the current burden of up to roughly 55 percent. As of 2026 the reform details are still to be finalized in legislation, so confirm the effective date, scope such as NFTs, and rules before planning.",
    "title": "Japan 2028 Crypto Tax Reform: 20% and Carryover | AutoCat",
    "desc": "Japan plans a 2028 crypto tax reform to 20% separate taxation with a 2 million yen annual exemption and 3-year loss carryforward, replacing progressive misc income rates up to about 55%.",
    "keywords": "Japan crypto tax reform 2028, Japan crypto 20 percent separate tax, 暗号資産 分離課税 2028, 2 million yen exemption crypto Japan, loss carryforward crypto Japan, Japan crypto tax changes",
    "lede": "Japanese crypto investors have long faced miscellaneous income rates that can reach around 55 percent and no loss carryforward. Tax reform discussions produced a plan to switch crypto to separate taxation at 20 percent, similar to stock capital gains, with an annual exemption and loss carryforward. If enacted, this would significantly change reporting and investment behavior from around 2028. The proposal has been included in reform outlines but requires legislation and detailed regulation.",
    "short": [
      {
        "b": "20 percent separate rate planned.",
        "t": "Crypto gains would be taxed separately at 20 percent instead of progressive rates."
      },
      {
        "b": "2 million yen exemption.",
        "t": "An annual deduction similar to investment income allowances, with 3-year loss carryforward."
      },
      {
        "b": "Around 2028, still to be legislated.",
        "t": "Check the final law for effective date, covered assets and procedures."
      }
    ],
    "blocks": [
      {
        "h": "Current versus planned rules",
        "p": [
          "Currently crypto is miscellaneous income, added to other income and taxed at progressive national rates up to 45 percent plus surtax and local tax, with losses confined to same-year miscellaneous income. The reform plan would create a separate 20 percent rate, a 2 million yen annual deduction and three-year loss carryforward, likely with annual reporting and possibly excluding certain assets such as NFTs. The exact design will be finalized by legislation."
        ],
        "table": {
          "head": [
            "Feature",
            "Current",
            "Planned 2028"
          ],
          "rows": [
            [
              "Taxation",
              "Miscellaneous income, progressive",
              "Separate taxation 20 percent"
            ],
            [
              "Top combined rate",
              "About 55 percent",
              "20 percent plus local rules as finalized"
            ],
            [
              "Annual exemption",
              "None specific",
              "2 million yen planned"
            ],
            [
              "Loss carryforward",
              "None",
              "3 years planned"
            ],
            [
              "Crypto-to-crypto swaps",
              "Taxable",
              "Under review in reform; check final"
            ],
            [
              "Effective date",
              "Now",
              "Around 2028 transactions, pending legislation"
            ]
          ]
        }
      },
      {
        "h": "What investors should do before 2028",
        "p": [
          "Keep accurate records of transactions and cost basis under current rules, because pre-2028 holdings and gains may interact with the new regime. If the reform changes swap taxation or introduces exemptions, record dates carefully. Follow the National Tax Agency and Financial Services Agency announcements for the final effective date. Model how the 2 million yen exemption and loss carryforward would affect your trading."
        ]
      },
      {
        "h": "Impact on exchanges and reporting",
        "p": [
          "Japanese exchanges and tax authorities will adjust reporting systems and forms. If the reform adopts separate taxation, taxpayers may file a different return schedule and payment method, and exchanges may change issued statements. Current filing obligations remain until the reform takes effect, so do not stop reporting miscellaneous income now. Consult a Japanese tax accountant for specific planning."
        ]
      }
    ],
    "faq": [
      {
        "q": "Will Japan tax crypto at 20% from 2028?",
        "a": "The reform plan targets 20 percent separate taxation with a 2 million yen exemption and 3-year loss carryforward from around 2028, but it requires final legislation."
      },
      {
        "q": "What is the current crypto tax rate in Japan until then?",
        "a": "Crypto gains are miscellaneous income taxed at progressive rates with a combined top rate of roughly 55 percent."
      },
      {
        "q": "Will crypto-to-crypto swaps still be taxable after the reform?",
        "a": "The treatment of swaps is part of the reform details; check final legislation for whether exemption or separate taxation applies."
      },
      {
        "q": "Do I still pay current tax in 2026 and 2027?",
        "a": "Yes. Until the reform takes effect, the existing miscellaneous income rules apply and must be reported."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-japan-miscellaneous-income-rate.html",
        "t": "Japan miscellaneous income crypto tax",
        "d": "The current progressive tax regime."
      },
      {
        "h": "/qa/crypto-tax-korea-2029-deferral-schedule.html",
        "t": "Korea crypto tax timeline",
        "d": "Comparing Japan's 2028 reform with Korea's 2029 start."
      },
      {
        "h": "/qa/crypto-tax-korea-loss-carryforward-proposal.html",
        "t": "Korea loss carryforward proposal",
        "d": "Comparing loss carryforward proposals across Japan and Korea."
      }
    ]
  },
  {
    "slug": "crypto-portfolio-tax-tool-readonly-api-key",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Portfolio · Security",
    "question": "Is it safe to give a tax tool a read-only exchange API key?",
    "shortQ": "It can be reasonably safe if you create a dedicated read-only API key with no trade or withdrawal permissions, enable IP restrictions if the exchange supports it, use two-factor authentication on the exchange account and revoke the key after importing. Reputable tax tools only need read access to transactions and balances, and many allow public address sync or CSV upload instead of keys. Never share passwords, 2FA codes or keys with withdrawal rights, and prefer tools with clear security policies.",
    "title": "Read-Only API Keys for Crypto Tax Tools | AutoCat",
    "desc": "Use a dedicated read-only API key with no trade or withdraw permission, IP binding and 2FA, and revoke after import. Or use CSV upload or public address sync to avoid sharing keys.",
    "keywords": "crypto tax tool API key safe, read only API key exchange, is it safe to connect exchange to Koinly, revoke API key tax tool, CoinTracker API key security, tax software exchange permissions",
    "lede": "Tax tools can connect to exchanges with API keys to import trades and balances automatically. Exchange API keys are permissioned credentials, so the risk depends on the permissions granted. A read-only key cannot move funds or trade. Even so, a leaked key can expose private account data, so good hygiene matters. Many tools also support CSV imports or public address sync, which avoid API keys for wallets.",
    "short": [
      {
        "b": "Use read-only keys only.",
        "t": "Create an API key with read permission and disable trade and withdrawal."
      },
      {
        "b": "Add protections.",
        "t": "Bind IPs where available, enable 2FA on the exchange account and use a dedicated key per service."
      },
      {
        "b": "Revoke when done.",
        "t": "Delete or disable the key after importing if you do not need automatic syncing."
      }
    ],
    "blocks": [
      {
        "h": "What permissions tax tools need",
        "p": [
          "Tax tools need to read trade history, deposits and withdrawals and balances. They do not need trading, withdrawal, transfer or futures trading permissions. Korean exchanges may have different API permissions; Upbit API keys support read and trade permissions that cannot always be separated like Western exchanges, so check what the tool asks and whether CSV import is safer for your comfort. Coinbase, Binance, Kraken, Bybit and OKX allow read-only API keys with limited scopes."
        ],
        "table": {
          "head": [
            "Protection",
            "Recommendation"
          ],
          "rows": [
            [
              "Permissions",
              "Read-only; disable trade, withdrawal and transfer"
            ],
            [
              "IP restriction",
              "Bind to the tax tool's IPs if listed, or use CSV import"
            ],
            [
              "Dedicated key",
              "Use one key per tool and label it"
            ],
            [
              "2FA",
              "Enable on the exchange account and protect the email"
            ],
            [
              "Revocation",
              "Delete the key after importing if no live sync is needed"
            ],
            [
              "URLs",
              "Only connect through the official tax tool website or app"
            ]
          ]
        }
      },
      {
        "h": "Safer alternatives",
        "p": [
          "CSV upload gives the tool only the data you export and avoids storing API credentials. For on-chain wallets, public address sync requires no private key and is safe, though sharing an address links your holdings publicly. Some tax tools offer read-only OAuth connections where the exchange supports it. Choose based on exchange support and your privacy preferences."
        ]
      },
      {
        "h": "If a key leaks",
        "p": [
          "If you suspect an API key leaked, delete it immediately in the exchange API settings, review API activity logs and account login history, enable 2FA if not already, and check for unauthorized orders or withdrawals. A read-only key cannot withdraw funds, but it can reveal data and some exchanges allow IP rules that limit exposure. Contact the exchange support if you see suspicious activity."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is it safe to give a read-only API key to a crypto tax tool?",
        "a": "Generally yes if it is a dedicated read-only key without trade or withdrawal permissions, protected by IP restrictions and 2FA, and from a reputable tool."
      },
      {
        "q": "Can a read-only API key steal my crypto?",
        "a": "No. Without withdrawal or trade permissions it cannot move funds, though it can expose account data and should still be protected."
      },
      {
        "q": "Do I have to use an API key for Koinly or CoinTracker?",
        "a": "No. You can upload CSV files or sync public wallet addresses instead; API keys simply automate imports."
      },
      {
        "q": "Should I delete the API key after tax season?",
        "a": "You can revoke it after importing if you do not need automatic syncing; you can always create a new key later."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "Importing wallet CSV",
        "d": "A key-free way to bring data into tax tools."
      },
      {
        "h": "/qa/crypto-portfolio-koinly-vs-cointracker-choose.html",
        "t": "Koinly vs CoinTracker",
        "d": "Choosing a tax tool and its import methods."
      },
      {
        "h": "/qa/crypto-exchops-bybit-10005-10010-permission-ip.html",
        "t": "Exchange API key permissions",
        "d": "How exchange permission restrictions work."
      }
    ]
  },
  {
    "slug": "crypto-tax-hongkong-no-capital-gains",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Tax · Hong Kong",
    "question": "Does Hong Kong tax crypto capital gains?",
    "shortQ": "Hong Kong does not tax capital gains, so individuals' gains from buying and holding crypto as an investment are generally not subject to tax. Hong Kong taxes profits from a trade or business carried on in Hong Kong, so frequent trading, professional dealing or running a crypto business can be subject to profits tax. Salaries tax applies to employees paid in crypto for Hong Kong employment. Hong Kong has no VAT or GST and regulates exchanges under the SFC virtual asset regime.",
    "title": "Hong Kong Crypto Tax: No Capital Gains Tax | AutoCat",
    "desc": "Hong Kong has no capital gains tax, so personal crypto investment gains are generally untaxed. Trading as a business, carrying on a Hong Kong trade or employment income in crypto can be taxable.",
    "keywords": "Hong Kong crypto tax, Hong Kong capital gains tax crypto, Hong Kong no capital gains, HK profits tax crypto, Hong Kong crypto SFC, Hong Kong salaries tax crypto",
    "lede": "Hong Kong follows a territorial tax system and does not impose a general capital gains tax. Personal investment gains from crypto are generally not taxed. However, if an individual or company carries on a trade or business in Hong Kong involving crypto, the profits may be subject to profits tax. Crypto received as employment income may be taxable under salaries tax, and virtual asset trading platforms must be licensed by the Securities and Futures Commission. Tax position depends on facts and source.",
    "short": [
      {
        "b": "No general capital gains tax.",
        "t": "Investment gains on crypto held by individuals are generally not taxed in Hong Kong."
      },
      {
        "b": "Business profits can be taxed.",
        "t": "Trading or dealing in crypto as a Hong Kong business may be subject to profits tax."
      },
      {
        "b": "Employment and licensing rules.",
        "t": "Crypto paid as salary can be taxable; platforms need SFC licensing."
      }
    ],
    "blocks": [
      {
        "h": "Territorial tax and crypto",
        "p": [
          "Hong Kong taxes profits arising in or derived from Hong Kong from a trade, profession or business, and salaries income from Hong Kong employment. Capital gains are generally not taxed. The distinction between capital gain and trading profit depends on facts: frequency of transactions, holding period, intention, financing and organization. An investor holding crypto for the long term is usually not taxed on gains, while an active trading operation may be taxed at profits tax rates of 8.25 percent on the first 2 million HKD of assessable profits for corporations and 16.5 percent after, with unincorporated business rates at 7.5 percent and 15 percent."
        ],
        "table": {
          "head": [
            "Activity",
            "Hong Kong tax treatment"
          ],
          "rows": [
            [
              "Individual long-term crypto investing",
              "Generally no tax on capital gains"
            ],
            [
              "Active trading or dealing business",
              "Profits tax may apply"
            ],
            [
              "Crypto received as salary",
              "Salaries tax on employment income"
            ],
            [
              "Crypto business profits",
              "Profits tax at corporate or unincorporated rates"
            ],
            [
              "VAT or GST",
              "No VAT or GST in Hong Kong"
            ],
            [
              "Exchange operation",
              "SFC licensing under virtual asset regime"
            ]
          ]
        }
      },
      {
        "h": "SFC licensing and regulations",
        "p": [
          "Hong Kong's Securities and Futures Commission requires virtual asset trading platforms to be licensed, and the regime has expanded beyond professional investors to retail access with safeguards. Stablecoin issuance is also regulated. Investors using Hong Kong platforms should check licensing status. These rules do not directly change personal capital gains tax exemption but affect where and how to trade."
        ]
      },
      {
        "h": "Cross-border workers and residency",
        "p": [
          "Many people live or work across Hong Kong and mainland China or elsewhere. Hong Kong's territorial source rules mean the location of the trade or employment determines taxability, and a person may be resident elsewhere for tax on worldwide income. Keep records of contracts, office location and days spent. Consult a Hong Kong tax adviser for active trading or business structuring."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Hong Kong tax crypto gains?",
        "a": "Hong Kong has no general capital gains tax, so personal investment gains from crypto are generally not taxed."
      },
      {
        "q": "When can Hong Kong tax crypto profits?",
        "a": "If you carry on a trade or business in Hong Kong trading or dealing in crypto, profits may be subject to profits tax."
      },
      {
        "q": "Is crypto salary taxable in Hong Kong?",
        "a": "Crypto received as remuneration for Hong Kong employment is generally taxable under salaries tax at market value when received."
      },
      {
        "q": "Does Hong Kong have VAT on crypto?",
        "a": "Hong Kong has no VAT or GST, so there is no VAT on crypto transactions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-singapore-no-capital-gains.html",
        "t": "Singapore crypto tax",
        "d": "Another territorial no-capital-gains system."
      },
      {
        "h": "/qa/crypto-tax-uae-no-personal-income.html",
        "t": "UAE crypto tax",
        "d": "No personal income tax in the UAE."
      },
      {
        "h": "/qa/crypto-portfolio-realized-vs-unrealized-pnl.html",
        "t": "Realized versus unrealized PnL",
        "d": "Understanding gains in low-tax jurisdictions."
      }
    ]
  }
];
