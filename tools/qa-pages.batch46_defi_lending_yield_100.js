#!/usr/bin/env node
/* =====================================================================
   Batch 46 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-aave-v3-supply-apy-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How is the supply APY calculated on Aave v3?",
    "shortQ": "Aave's supply APY comes from the liquidity rate, which is derived from the borrow rate, the utilization of the reserve and the reserve factor: liquidityRate ≈ variableBorrowRate × utilization × (1 − reserveFactor). The borrow rate itself is set by the interest rate model (base rate, slope 1 up to the optimal utilization, steeper slope 2 above). So supply APY rises when more of the pool is borrowed and falls when the reserve sits idle.",
    "title": "Aave v3 Supply APY: Liquidity Rate and Utilization | AutoCat",
    "desc": "Aave's supply APY comes from the liquidity rate, which is derived from the borrow rate, the utilization of the reserve and the reserve factor: liquidityRate ≈ variableBorrowRate × utilization × (1 −…",
    "keywords": "crypto aave v3 supply apy, defi · aave, how is the supply apy calculated on aave v3",
    "lede": "Borrowers pay interest; a share (reserve factor) goes to the protocol treasury and the rest is distributed to aToken holders in proportion to their supply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave's supply APY comes from the liquidity rate, which is derived from the borrow rate, the utilization of the reserve and the reserve factor: liquidityRate ≈ variableBorrowRate × utilization × (1 − reserveFactor)."
      },
      {
        "b": "Most common cause.",
        "t": "The supply APY is expected to equal the borrow APY; utilization and reserve factor reduce it."
      },
      {
        "b": "The fix.",
        "t": "Check the reserve's utilization and supply/borrow rates on the Aave app."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Borrowers pay interest; a share (reserve factor) goes to the protocol treasury and the rest is distributed to aToken holders in proportion to their supply."
        ],
        "code": {
          "lines": [
            "utilization = totalDebt / (totalDebt + availableLiquidity)",
            "liquidityRate ~= borrowRate * utilization * (1 - reserveFactor)",
            "// IRM: base + slope1 * u (u <= Uopt), slope2 after Uopt",
            "",
            "// aToken balance rebases with the liquidity rate"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The supply APY is expected to equal the borrow APY; utilization and reserve factor reduce it.",
          "A new deposit is assumed to earn the shown APY instantly; utilization falls as liquidity rises.",
          "The APY is compared with the APR without converting."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the reserve's utilization and supply/borrow rates on the Aave app.",
          "Remember the APY is variable and moves with utilization.",
          "Compare with other lending markets after fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the supply APY calculated on Aave v3?",
        "a": "Aave's supply APY comes from the liquidity rate, which is derived from the borrow rate, the utilization of the reserve and the reserve factor: liquidityRate ≈ variableBorrowRate × utilization × (1 − reserveFactor). The borrow rate itself is set by the interest rate model (base rate, slope 1 up to the optimal utilization, steeper slope 2 above). So supply APY rises when more of the pool is borrowed and falls when the reserve sits idle."
      },
      {
        "q": "Does the APY change when I deposit?",
        "a": "Yes. A large deposit lowers utilization and usually lowers the supply rate."
      },
      {
        "q": "What is the reserve factor?",
        "a": "The share of borrow interest kept by the protocol treasury, usually 10-20%."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-borrow-apy-optimal-utilization",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "Why does the borrow rate jump sharply above optimal utilization on Aave?",
    "shortQ": "Aave uses a two-slope interest rate model: below optimal utilization (for example 45% on mainnet USDC), the borrow rate rises gently with slope 1; above it, slope 2 kicks in and the rate rises steeply so borrowers return funds and lenders supply more. The kink is meant to keep enough liquidity available for withdrawals: when a pool is nearly fully borrowed, the rate can jump from a few percent to tens of percent.",
    "title": "Aave Interest Rate Model: Slope 1 and Slope 2 at the Kink | AutoCat",
    "desc": "Aave uses a two-slope interest rate model: below optimal utilization (for example 45% on mainnet USDC), the borrow rate rises gently with slope 1; above it, slope 2 kicks in and the rate rises…",
    "keywords": "crypto aave v3 borrow apy, defi · aave, why does the borrow rate jump sharply above optimal utilization on aave",
    "lede": "The interest rate strategy contract computes the variable borrow rate from utilization; the optimal point and slopes are governance parameters per reserve.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave uses a two-slope interest rate model: below optimal utilization (for example 45% on mainnet USDC), the borrow rate rises gently with slope 1; above it, slope 2 kicks in and the rate rises steeply so borrowers return funds and lenders supply more."
      },
      {
        "b": "Most common cause.",
        "t": "Utilization is assumed to have a linear effect; above the kink the rate accelerates."
      },
      {
        "b": "The fix.",
        "t": "Watch utilization before borrowing large amounts."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The interest rate strategy contract computes the variable borrow rate from utilization; the optimal point and slopes are governance parameters per reserve."
        ],
        "code": {
          "lines": [
            "if u <= Uopt: rate = base + slope1 * (u / Uopt)",
            "else: rate = base + slope1 + slope2 * ((u - Uopt) / (1 - Uopt))",
            "",
            "// Uopt e.g. 45% USDC, 80% ETH"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Utilization is assumed to have a linear effect; above the kink the rate accelerates.",
          "A high borrow APY is treated as a bug; it is the model discouraging full utilization.",
          "The optimal utilization is the same for every asset."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Watch utilization before borrowing large amounts.",
          "Repay or wait when above the kink; rates are variable.",
          "Read the reserve's interest rate strategy parameters from the Aave app."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the borrow rate jump sharply above optimal utilization on Aave?",
        "a": "Aave uses a two-slope interest rate model: below optimal utilization (for example 45% on mainnet USDC), the borrow rate rises gently with slope 1; above it, slope 2 kicks in and the rate rises steeply so borrowers return funds and lenders supply more. The kink is meant to keep enough liquidity available for withdrawals: when a pool is nearly fully borrowed, the rate can jump from a few percent to tens of percent."
      },
      {
        "q": "Can the borrow rate hit 100%?",
        "a": "Slope 2 is steep enough that rates can reach very high values near 100% utilization; they are capped by parameters."
      },
      {
        "q": "Who earns the jump in interest?",
        "a": "Suppliers (minus the reserve factor); high rates attract supply and bring utilization down."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-health-factor-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How is the health factor calculated on Aave v3?",
    "shortQ": "Health factor (HF) = Σ(collateral value × liquidation threshold) / total debt value, all in the same base currency. HF above 1 means the position is safe; below 1 it can be liquidated. For example $100 of ETH collateral at an 80% liquidation threshold supports $80 of debt at HF 1; with $60 of debt the HF is 80/60 = 1.33. Directionally, HF falls when collateral price drops, interest accrues or you borrow more.",
    "title": "Aave Health Factor: Collateral times Threshold Over Debt | AutoCat",
    "desc": "Health factor (HF) = Σ(collateral value × liquidation threshold) / total debt value, all in the same base currency. HF above 1 means the position is safe; below 1 it can be liquidated.",
    "keywords": "crypto aave v3 health factor, defi · aave, how is the health factor calculated on aave v3",
    "lede": "The Aave protocol computes HF from on-chain oracle prices and each reserve's liquidation threshold; liquidation calls are allowed when HF < 1.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Health factor (HF) = Σ(collateral value × liquidation threshold) / total debt value, all in the same base currency."
      },
      {
        "b": "Most common cause.",
        "t": "LTV is used in place of the liquidation threshold and the health factor is overstated."
      },
      {
        "b": "The fix.",
        "t": "Keep a buffer (HF well above 1) and monitor it after price swings."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Aave protocol computes HF from on-chain oracle prices and each reserve's liquidation threshold; liquidation calls are allowed when HF < 1."
        ],
        "code": {
          "lines": [
            "HF = sum(collateral_i * price_i * LT_i) / sum(debt_j * price_j)",
            "// HF < 1 -> liquidation possible",
            "",
            "// e.g. 1 ETH @ $2000, LT 80%, debt $1000 -> HF = 1600/1000 = 1.6"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "LTV is used in place of the liquidation threshold and the health factor is overstated.",
          "The HF is checked in USD only for collateral and the debt value is ignored.",
          "Health factor is expected to stay fixed while interest accrues; borrowed debt grows."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep a buffer (HF well above 1) and monitor it after price swings.",
          "Use the app's HF display or read getUserAccountData on-chain.",
          "Add collateral or repay when HF approaches 1.2-1.3."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the health factor calculated on Aave v3?",
        "a": "Health factor (HF) = Σ(collateral value × liquidation threshold) / total debt value, all in the same base currency. HF above 1 means the position is safe; below 1 it can be liquidated. For example $100 of ETH collateral at an 80% liquidation threshold supports $80 of debt at HF 1; with $60 of debt the HF is 80/60 = 1.33. Directionally, HF falls when collateral price drops, interest accrues or you borrow more."
      },
      {
        "q": "Does HF change every block?",
        "a": "Yes, as oracle prices and accrued interest change; Aave updates interest on each interaction."
      },
      {
        "q": "What happens at HF = 1?",
        "a": "The position is at the liquidation boundary; below 1 liquidators can repay debt and seize collateral with a bonus."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-liquidation-bonus-close-factor",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How does Aave v3 liquidation bonus and close factor work?",
    "shortQ": "When a position's health factor drops below 1, a liquidator can call liquidationCall to repay part of the debt and receive collateral at a discount (the liquidation bonus, for example 5-10% depending on the asset). The close factor limits how much can be repaid at once: usually 50% of the debt, or 100% if the health factor is below the close-factor HF threshold (about 0.95). A liquidation fee may also apply on some deployments.",
    "title": "Aave Liquidation: Close Factor 50%/100% and Liquidation Bonus | AutoCat",
    "desc": "When a position's health factor drops below 1, a liquidator can call liquidationCall to repay part of the debt and receive collateral at a discount (the liquidation bonus, for example 5-10% depending…",
    "keywords": "crypto aave v3 liquidation bonus, defi · aave, how does aave v3 liquidation bonus and close factor work",
    "lede": "Liquidators are incentivized by the bonus; the close factor prevents liquidating a barely-underwater position entirely and leaves room for the borrower to recover.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a position's health factor drops below 1, a liquidator can call liquidationCall to repay part of the debt and receive collateral at a discount (the liquidation bonus, for example 5-10% depending on the asset)."
      },
      {
        "b": "Most common cause.",
        "t": "A liquidator repays 100% of the debt at HF 0.99 and the call reverts or is capped at 50%."
      },
      {
        "b": "The fix.",
        "t": "Check the user's HF and close factor before covering debt."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Liquidators are incentivized by the bonus; the close factor prevents liquidating a barely-underwater position entirely and leaves room for the borrower to recover."
        ],
        "code": {
          "lines": [
            "liquidationCall(collateralAsset, debtAsset, user, debtToCover, receiveAToken)",
            "if HF < 0.95 -> debtToCover up to 100% of debt",
            "else -> up to 50% (close factor)",
            "liquidator receives collateral worth debt + bonus"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A liquidator repays 100% of the debt at HF 0.99 and the call reverts or is capped at 50%.",
          "The liquidation bonus is assumed to be profit in dollars; it is a discount on collateral that itself can fall in price.",
          "The collateral chosen is not enabled as collateral for the user."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the user's HF and close factor before covering debt.",
          "Use a flash loan or own funds and account for the bonus and slippage when swapping collateral to repay.",
          "Borrowers should keep HF above 1.1-1.2 to avoid liquidations."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Aave v3 liquidation bonus and close factor work?",
        "a": "When a position's health factor drops below 1, a liquidator can call liquidationCall to repay part of the debt and receive collateral at a discount (the liquidation bonus, for example 5-10% depending on the asset). The close factor limits how much can be repaid at once: usually 50% of the debt, or 100% if the health factor is below the close-factor HF threshold (about 0.95). A liquidation fee may also apply on some deployments."
      },
      {
        "q": "Can a borrower be liquidated for the full debt at once?",
        "a": "Only when HF is below the close-factor threshold (about 0.95); otherwise the close factor caps it at 50%."
      },
      {
        "q": "Who sets the liquidation bonus?",
        "a": "Aave governance sets it per reserve, higher for riskier assets."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-supply-borrow-cap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "What happens when an Aave reserve hits its supply cap or borrow cap?",
    "shortQ": "Aave v3 sets supply caps and borrow caps per reserve (denominated in whole tokens, scaled by the asset's decimals). When total supply reaches the supply cap, new deposits of that asset are rejected (supply is disabled for new liquidity); when total borrow reaches the borrow cap, new borrows are rejected. Caps are governance risk limits, raised or lowered by Aave governance as liquidity and risk change.",
    "title": "Aave v3 Supply Cap and Borrow Cap: Deposits Blocked | AutoCat",
    "desc": "Aave v3 sets supply caps and borrow caps per reserve (denominated in whole tokens, scaled by the asset's decimals).",
    "keywords": "crypto aave v3 supply borrow, defi · aave, what happens when an aave reserve hits its supply cap or borrow cap",
    "lede": "Caps limit the protocol's exposure to an asset; the pool checks them in supply() and borrow(), reverting when the cap would be exceeded.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 sets supply caps and borrow caps per reserve (denominated in whole tokens, scaled by the asset's decimals)."
      },
      {
        "b": "Most common cause.",
        "t": "A deposit reverts with 'supply cap reached' when a whale has filled the cap."
      },
      {
        "b": "The fix.",
        "t": "Check the cap and current totals on the Aave app before depositing/borrowing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Caps limit the protocol's exposure to an asset; the pool checks them in supply() and borrow(), reverting when the cap would be exceeded."
        ],
        "code": {
          "lines": [
            "// Pool.supply -> require totalSupply + amount <= supplyCap",
            "// Pool.borrow -> require totalDebt + amount <= borrowCap",
            "// caps: whole tokens (scaled by decimals)",
            "",
            "// read reserve data via UiPoolDataProvider"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A deposit reverts with 'supply cap reached' when a whale has filled the cap.",
          "A borrow fails as 'borrow cap reached' although the user's LTV allows it.",
          "The cap is thought to be in USD; it is in token units."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the cap and current totals on the Aave app before depositing/borrowing.",
          "Wait for governance to raise the cap or use another market.",
          "For large positions split across v3 markets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when an Aave reserve hits its supply cap or borrow cap?",
        "a": "Aave v3 sets supply caps and borrow caps per reserve (denominated in whole tokens, scaled by the asset's decimals). When total supply reaches the supply cap, new deposits of that asset are rejected (supply is disabled for new liquidity); when total borrow reaches the borrow cap, new borrows are rejected. Caps are governance risk limits, raised or lowered by Aave governance as liquidity and risk change."
      },
      {
        "q": "Why do caps exist?",
        "a": "They limit exposure to illiquid or risky assets and protect the protocol from bad debt."
      },
      {
        "q": "Can a deposit still earn interest when the cap is full?",
        "a": "Existing depositors keep earning; new deposits are blocked until the cap is raised or supply falls."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
        "t": "What does Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW mean?",
        "d": "It means the new borrow would exceed the borrowing power of your supplied collateral, measured with loan-to-value rather than the…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-e-mode-liquidation-threshold",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How does E-Mode change LTV and liquidation thresholds on Aave v3?",
    "shortQ": "Efficiency Mode (E-Mode) is a category of correlated assets (for example all ETH-correlated assets, or stablecoins) where users opting in get higher LTV and liquidation threshold, with a smaller liquidation bonus. For instance in the stablecoin category LTV maybe 93% and LT 95%, letting you borrow closer to your collateral value; the trade-off is that the category only allows borrowing assets in the same category and has a small bonus for liquidators.",
    "title": "Aave E-Mode: Higher LTV for Correlated Assets | AutoCat",
    "desc": "Efficiency Mode (E-Mode) is a category of correlated assets (for example all ETH-correlated assets, or stablecoins) where users opting in get higher LTV and liquidation threshold, with a smaller…",
    "keywords": "crypto aave v3 e mode, defi · aave, how does e-mode change ltv and liquidation thresholds on aave v3",
    "lede": "E-Mode applies category-specific LTV/LT parameters to a user's account; opting in or out is a transaction, and loans must stay within the category's borrowable set.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Efficiency Mode (E-Mode) is a category of correlated assets (for example all ETH-correlated assets, or stablecoins) where users opting in get higher LTV and liquidation threshold, with a smaller liquidation bonus."
      },
      {
        "b": "Most common cause.",
        "t": "A user enables E-Mode and borrows an asset outside the category and the borrow fails."
      },
      {
        "b": "The fix.",
        "t": "Use E-Mode only for correlated pairs (stETH/ETH, stablecoins) and keep a buffer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "E-Mode applies category-specific LTV/LT parameters to a user's account; opting in or out is a transaction, and loans must stay within the category's borrowable set."
        ],
        "code": {
          "lines": [
            "// user.setUserEMode(categoryId)",
            "// category e.g. 1 = ETH correlated, 2 = stablecoins",
            "// LTV ~ 93%, LT ~ 95% in stablecoin category",
            "// borrow only category assets"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user enables E-Mode and borrows an asset outside the category and the borrow fails.",
          "E-Mode is assumed to lower liquidation risk; the higher LTV means less buffer to HF = 1.",
          "The user's HF is read before E-Mode is enabled and the new HF is misjudged."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use E-Mode only for correlated pairs (stETH/ETH, stablecoins) and keep a buffer.",
          "Check the category's LTV/LT and liquidation bonus on the Aave app.",
          "Leave E-Mode before borrowing uncorrelated assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does E-Mode change LTV and liquidation thresholds on Aave v3?",
        "a": "Efficiency Mode (E-Mode) is a category of correlated assets (for example all ETH-correlated assets, or stablecoins) where users opting in get higher LTV and liquidation threshold, with a smaller liquidation bonus. For instance in the stablecoin category LTV maybe 93% and LT 95%, letting you borrow closer to your collateral value; the trade-off is that the category only allows borrowing assets in the same category and has a small bonus for liquidators."
      },
      {
        "q": "Can I switch E-Mode off with an open loan?",
        "a": "Yes, setUserEMode(0) if the account stays healthy under the normal parameters; otherwise the tx reverts."
      },
      {
        "q": "Does E-Mode change the health factor formula?",
        "a": "The formula is the same but the liquidation threshold used is the category's higher value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      },
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-isolation-mode-debt-ceiling",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "What is isolation mode and the debt ceiling on Aave v3?",
    "shortQ": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in total). If a user deposits an isolated asset as collateral, they can only borrow stablecoins up to the debt ceiling and cannot use other collateral with it; the isolated asset is usually not usable as collateral alongside other assets. The debt ceiling limits total exposure and is raised by governance over time.",
    "title": "Aave Isolation Mode: Isolated Collateral and Debt Ceiling | AutoCat",
    "desc": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in total).",
    "keywords": "crypto aave v3 isolation mode, defi · aave, what is isolation mode and the debt ceiling on aave v3",
    "lede": "Isolation mode restricts a single risky collateral to borrowing only approved assets, with a per-asset debt ceiling enforced in the pool.",
    "short": [
      {
        "b": "The short answer.",
        "t": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in total)."
      },
      {
        "b": "Most common cause.",
        "t": "A user deposits an isolated asset and tries to borrow a non-approved asset; the borrow fails."
      },
      {
        "b": "The fix.",
        "t": "Check whether the asset is isolated and the ceiling in the Aave app/reserve data."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Isolation mode restricts a single risky collateral to borrowing only approved assets, with a per-asset debt ceiling enforced in the pool."
        ],
        "code": {
          "lines": [
            "// isolated asset -> user can only borrow approved (e.g. stable) assets",
            "// total borrowed against isolated collateral <= debtCeiling",
            "// user cannot add other collateral while using the isolated one"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user deposits an isolated asset and tries to borrow a non-approved asset; the borrow fails.",
          "The debt ceiling is assumed per user; it is the protocol-wide total for that asset.",
          "The user tries to combine isolated collateral with ETH collateral."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check whether the asset is isolated and the ceiling in the Aave app/reserve data.",
          "Borrow stablecoins against isolated collateral within the ceiling.",
          "For flexible borrowing, use a non-isolated asset as collateral."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is isolation mode and the debt ceiling on Aave v3?",
        "a": "New or riskier assets on Aave v3 can be listed in isolation mode with a debt ceiling (a cap on how much of that asset can be borrowed in total). If a user deposits an isolated asset as collateral, they can only borrow stablecoins up to the debt ceiling and cannot use other collateral with it; the isolated asset is usually not usable as collateral alongside other assets. The debt ceiling limits total exposure and is raised by governance over time."
      },
      {
        "q": "What does siloed borrowing mean?",
        "a": "An asset flagged siloed can only be borrowed alone (no borrowing it together with other assets) to limit contagion risk."
      },
      {
        "q": "Who sets the debt ceiling?",
        "a": "Aave governance; it changes with risk assessments and demand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      },
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-reserve-factor-treasury",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "Where does the reserve factor on Aave v3 send fees?",
    "shortQ": "A share of the variable borrow interest, the reserve factor (for example 10-20%), is not paid to suppliers but accrued to the protocol treasury. The rest (the liquidity rate) goes to aToken holders. Governance sets the reserve factor per reserve; higher reserve factors mean lower supply APY and more protocol revenue, collected through the Collector contract.",
    "title": "Aave Reserve Factor: Protocol Treasury Share of Borrow Interest | AutoCat",
    "desc": "A share of the variable borrow interest, the reserve factor (for example 10-20%), is not paid to suppliers but accrued to the protocol treasury. The rest (the liquidity rate) goes to aToken holders.",
    "keywords": "crypto aave v3 reserve factor, defi · aave, where does the reserve factor on aave v3 send fees",
    "lede": "The pool accrues interest: (1 - reserveFactor) × interest goes to suppliers, reserveFactor × interest is minted as aTokens to the treasury.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A share of the variable borrow interest, the reserve factor (for example 10-20%), is not paid to suppliers but accrued to the protocol treasury."
      },
      {
        "b": "Most common cause.",
        "t": "The headline borrow APY is expected to equal supplier APY; the reserve factor is subtracted."
      },
      {
        "b": "The fix.",
        "t": "Check the reserve factor on the Aave app's reserve details."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The pool accrues interest: (1 - reserveFactor) × interest goes to suppliers, reserveFactor × interest is minted as aTokens to the treasury."
        ],
        "code": {
          "lines": [
            "// interest split",
            "supplier share = (1 - reserveFactor) * borrowInterest",
            "treasury share = reserveFactor * borrowInterest",
            "",
            "// AaveCollector contract receives treasury aTokens"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The headline borrow APY is expected to equal supplier APY; the reserve factor is subtracted.",
          "The reserve factor is thought to be a fee on the user's deposit.",
          "Treasury revenue is assumed to be burned or sent to stakers."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the reserve factor on the Aave app's reserve details.",
          "Compare supply APYs across markets knowing each has its own reserve factor.",
          "Treasury revenue goes to Aave governance/ecosystem, not directly to depositors."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does the reserve factor on Aave v3 send fees?",
        "a": "A share of the variable borrow interest, the reserve factor (for example 10-20%), is not paid to suppliers but accrued to the protocol treasury. The rest (the liquidity rate) goes to aToken holders. Governance sets the reserve factor per reserve; higher reserve factors mean lower supply APY and more protocol revenue, collected through the Collector contract."
      },
      {
        "q": "Does the reserve factor change?",
        "a": "Yes. Aave governance sets the reserve factor per reserve and can raise or lower it through governance votes."
      },
      {
        "q": "Is the reserve factor the same as the liquidation protocol fee?",
        "a": "No. The liquidation protocol fee is a share of the liquidation bonus sent to the treasury; the reserve factor applies to borrow interest."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?",
        "d": "Aave V3 repay takes a rate mode: 1 for stable rate and 2 for variable rate. The error means the account has no outstanding debt of that…"
      },
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "How is the Aave health factor calculated, and when is a position liquidated?",
        "d": "Health factor is collateral value times the liquidation threshold divided by debt; below 1.0 the position can be liquidated"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-flashloan-premium-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "What is the flash loan fee on Aave v3?",
    "shortQ": "Aave v3 charges a flash loan premium (set by governance, about 0.05% / 5 bps of the borrowed amount on main markets) plus the gas cost. The premium is paid in the borrowed asset at repayment within the same transaction; the pool forwards it to suppliers/treasury per the current parameter configuration. Because the loan is atomic, if the borrower does not repay amount + fee by the end of the transaction, the whole call reverts.",
    "title": "Aave v3 Flash Loan Premium: About 0.05% and Who Gets It | AutoCat",
    "desc": "Aave v3 charges a flash loan premium (set by governance, about 0.05% / 5 bps of the borrowed amount on main markets) plus the gas cost.",
    "keywords": "crypto aave v3 flashloan premium, defi · aave, what is the flash loan fee on aave v3",
    "lede": "Flash loans borrow from the pool's available liquidity and require repayment plus premium in the same transaction; the premium accrues to the liquidity providers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 charges a flash loan premium (set by governance, about 0.05% / 5 bps of the borrowed amount on main markets) plus the gas cost."
      },
      {
        "b": "Most common cause.",
        "t": "The flash loan is assumed to need collateral; it is uncollateralized but must be repaid in the same tx."
      },
      {
        "b": "The fix.",
        "t": "Include the premium in your repayment calculation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Flash loans borrow from the pool's available liquidity and require repayment plus premium in the same transaction; the premium accrues to the liquidity providers."
        ],
        "code": {
          "lines": [
            "pool.flashLoanSimple(receiver, asset, amount, params, referralCode)",
            "// repay: amount + premium (e.g. 0.05%)",
            "// pool.executeOperation -> receiver.executeOperation",
            "// not repaid -> revert"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The flash loan is assumed to need collateral; it is uncollateralized but must be repaid in the same tx.",
          "The premium is not included in the repayment and the transaction reverts.",
          "The fee is assumed zero on all Aave v3 markets; check current parameters."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Include the premium in your repayment calculation.",
          "Test on a fork with the exact premium from the pool.",
          "Compare flash loan fees across Aave, Balancer and Uniswap for arbitrage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the flash loan fee on Aave v3?",
        "a": "Aave v3 charges a flash loan premium (set by governance, about 0.05% / 5 bps of the borrowed amount on main markets) plus the gas cost. The premium is paid in the borrowed asset at repayment within the same transaction; the pool forwards it to suppliers/treasury per the current parameter configuration. Because the loan is atomic, if the borrower does not repay amount + fee by the end of the transaction, the whole call reverts."
      },
      {
        "q": "Can I take a flash loan of more than the available liquidity?",
        "a": "No. The pool can only lend the liquidity that is available at that moment; a larger loan reverts even if a repayment follows."
      },
      {
        "q": "Who pays for a failed flash loan?",
        "a": "The whole transaction reverts atomically, so you get no loan and only lose the gas spent on the failed transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-collateral-cannot-cover-borrow.html",
        "t": "What does Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW mean?",
        "d": "It means the new borrow would exceed the borrowing power of your supplied collateral, measured with loan-to-value rather than the…"
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-credit-delegation-allowance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How does credit delegation work on Aave v3?",
    "shortQ": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral. The delegator calls approveDelegation(delegatee, amount) on the variable debt token; the delegatee then borrows on behalf of the delegator using borrowFor, with the delegator's collateral and credit. The delegator stays responsible for the debt; the delegatee can only borrow up to the allowance.",
    "title": "Aave Credit Delegation: approveDelegation and Borrow Allowance | AutoCat",
    "desc": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral.",
    "keywords": "crypto aave v3 credit delegation, defi · aave, how does credit delegation work on aave v3",
    "lede": "Borrow allowance is stored on the debt token; the delegatee's borrowFor checks allowance and the delegator's health factor.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral."
      },
      {
        "b": "Most common cause.",
        "t": "The delegatee borrows and the delegator does not know the debt is on their collateral."
      },
      {
        "b": "The fix.",
        "t": "Delegators should approve only specific amounts and monitor the health factor."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Borrow allowance is stored on the debt token; the delegatee's borrowFor checks allowance and the delegator's health factor."
        ],
        "code": {
          "lines": [
            "// delegator",
            "variableDebtToken.approveDelegation(delegatee, amount)",
            "// delegatee",
            "pool.borrow(asset, amount, rateMode, refCode, onBehalfOf=delegator)",
            "",
            "// delegator's collateral and debt"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The delegatee borrows and the delegator does not know the debt is on their collateral.",
          "The allowance is unlimited and the delegatee borrows the maximum.",
          "The delegatee expects the debt to be their own; it is the delegator's position."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Delegators should approve only specific amounts and monitor the health factor.",
          "Revoke delegation by setting allowance to 0.",
          "Use formal agreements since the delegator bears liquidation risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does credit delegation work on Aave v3?",
        "a": "Credit delegation lets a depositor (delegator) allow another address (delegatee) to borrow against the delegator's collateral. The delegator calls approveDelegation(delegatee, amount) on the variable debt token; the delegatee then borrows on behalf of the delegator using borrowFor, with the delegator's collateral and credit. The delegator stays responsible for the debt; the delegatee can only borrow up to the allowance."
      },
      {
        "q": "Can the delegator be liquidated from a delegatee's borrow?",
        "a": "Yes; the debt is on the delegator's account and if HF drops they are liquidated."
      },
      {
        "q": "Is the allowance per asset?",
        "a": "Yes. Credit delegation is set per reserve on that asset's variable debt token, so each asset has its own separate allowance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-reserve-inactive-frozen.html",
        "t": "What do Aave V3 RESERVE_INACTIVE and RESERVE_FROZEN mean?",
        "d": "RESERVE_INACTIVE means the reserve is not active: it cannot be used for deposits, borrows or as collateral at all. RESERVE_FROZEN means new…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Why can't I borrow an asset in Aave V3 isolation mode?",
        "d": "In isolation mode the account uses an isolated collateral asset that allows borrowing only approved stablecoins up to a debt ceiling.…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-oracle-chainlink-fallback",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How does Aave v3 price collateral with its oracle?",
    "shortQ": "Aave v3 uses an AaveOracle contract that maps each reserve asset to a price source (usually Chainlink aggregators, some with custom adapters) and a fallback oracle for when a primary source fails. Prices are in ETH or USD base currency with 8 decimals typically. Liquidation and health factor calculations use these oracle prices, so a stale, frozen or manipulated oracle can affect liquidations.",
    "title": "Aave Oracle: Chainlink Price Feeds and Fallback Oracle | AutoCat",
    "desc": "Aave v3 uses an AaveOracle contract that maps each reserve asset to a price source (usually Chainlink aggregators, some with custom adapters) and a fallback oracle for when a primary source fails.",
    "keywords": "crypto aave v3 oracle chainlink, defi · aave, how does aave v3 price collateral with its oracle",
    "lede": "The oracle reports asset prices to the pool through getAssetPrice, sourced from decentralized feeds with staleness checks; the fallback is a backup source.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 uses an AaveOracle contract that maps each reserve asset to a price source (usually Chainlink aggregators, some with custom adapters) and a fallback oracle for when a primary source fails."
      },
      {
        "b": "Most common cause.",
        "t": "A user assumes Aave's own market prices from DEX pools are used; Chainlink-style feeds are the source."
      },
      {
        "b": "The fix.",
        "t": "Look up the asset's price source on the Aave address book/config."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The oracle reports asset prices to the pool through getAssetPrice, sourced from decentralized feeds with staleness checks; the fallback is a backup source."
        ],
        "code": {
          "lines": [
            "// AaveOracle",
            "getAssetPrice(asset) -> price in base currency (8 decimals)",
            "// source: Chainlink aggregator + adapters",
            "// fallback oracle if primary fails"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user assumes Aave's own market prices from DEX pools are used; Chainlink-style feeds are the source.",
          "Oracle staleness or an L2 sequencer outage affects price updates.",
          "The price is assumed to update every block in real time; feeds update on deviation/heartbeat."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look up the asset's price source on the Aave address book/config.",
          "On L2s, check the oracle's sequencer uptime feed requirement.",
          "Keep HF buffer in case of oracle volatility."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Aave v3 price collateral with its oracle?",
        "a": "Aave v3 uses an AaveOracle contract that maps each reserve asset to a price source (usually Chainlink aggregators, some with custom adapters) and a fallback oracle for when a primary source fails. Prices are in ETH or USD base currency with 8 decimals typically. Liquidation and health factor calculations use these oracle prices, so a stale, frozen or manipulated oracle can affect liquidations."
      },
      {
        "q": "What happens if an oracle fails?",
        "a": "The pool may revert operations using that price or use the fallback oracle; bad prices can cause unexpected liquidations."
      },
      {
        "q": "Which base currency does Aave v3 use?",
        "a": "Aave v3 mainnet markets use USD base currency on some deployments and ETH on others; read the oracle's BASE_CURRENCY."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "How is the Aave health factor calculated, and when is a position liquidated?",
        "d": "Health factor is collateral value times the liquidation threshold divided by debt; below 1.0 the position can be liquidated"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-atoken-rebasing-balance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "Why does my aToken balance grow on Aave?",
    "shortQ": "When you supply to Aave you receive aTokens (for example aUSDC) that rebase: your balance increases every time interest accrues, without a claim transaction. The aToken's balance is scaled by the reserve's liquidity index, so the wallet shows a growing amount and the aToken can be transferred or used as collateral. Redeeming aTokens returns the underlying plus accrued interest (minus any reserve factor share already accounted for).",
    "title": "Aave aTokens: Rebasing Interest-Bearing Token Balance | AutoCat",
    "desc": "When you supply to Aave you receive aTokens (for example aUSDC) that rebase: your balance increases every time interest accrues, without a claim transaction.",
    "keywords": "crypto aave v3 atoken rebasing, defi · aave, why does my atoken balance grow on aave",
    "lede": "aTokens track the liquidity index; transferred aTokens carry the accrued interest with them because the index applies to any holder.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When you supply to Aave you receive aTokens (for example aUSDC) that rebase: your balance increases every time interest accrues, without a claim transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The user expects to claim interest separately; it accumulates in the aToken balance."
      },
      {
        "b": "The fix.",
        "t": "Check the aToken balance in a wallet that displays rebasing tokens correctly."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "aTokens track the liquidity index; transferred aTokens carry the accrued interest with them because the index applies to any holder."
        ],
        "code": {
          "lines": [
            "// aToken balance = scaledBalance * liquidityIndex",
            "// index grows with liquidityRate per second",
            "pool.supply(asset, amount, onBehalfOf, 0)",
            "// receives aTokens on behalf of"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expects to claim interest separately; it accumulates in the aToken balance.",
          "A transferred aToken is expected to reset the interest; the recipient keeps accruing from the same index.",
          "aToken balance is confused with the underlying amount due to decimals (aUSDC uses 6 decimals too)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the aToken balance in a wallet that displays rebasing tokens correctly.",
          "To exit, use withdraw or redeem aTokens.",
          "Don't move aTokens to contracts that don't account for rebasing."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my aToken balance grow on Aave?",
        "a": "When you supply to Aave you receive aTokens (for example aUSDC) that rebase: your balance increases every time interest accrues, without a claim transaction. The aToken's balance is scaled by the reserve's liquidity index, so the wallet shows a growing amount and the aToken can be transferred or used as collateral. Redeeming aTokens returns the underlying plus accrued interest (minus any reserve factor share already accounted for)."
      },
      {
        "q": "Can I use aTokens as collateral elsewhere?",
        "a": "Some protocols accept aTokens, but Aave itself uses them as the supply receipt for collateral."
      },
      {
        "q": "Are aTokens transferable?",
        "a": "Yes. aTokens are transferable ERC-20 tokens and the interest accrued travels with the balance because the liquidity index applies to whichever address holds them."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-withdraw-max-remaining-debt",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "Why can't I withdraw all my collateral from Aave while I have debt?",
    "shortQ": "Withdrawing collateral reduces your health factor: Aave lets you withdraw only the amount that keeps the remaining debt within the loan-to-value of the remaining collateral; if you try to withdraw more, the transaction reverts. To withdraw everything you must first repay the debt (or repay enough that the remaining position stays within LTV). Using the 'max' withdraw button only works when there is no debt.",
    "title": "Aave Withdraw Limit: LTV and Remaining Debt Rule | AutoCat",
    "desc": "Withdrawing collateral reduces your health factor: Aave lets you withdraw only the amount that keeps the remaining debt within the loan-to-value of the remaining collateral; if you try to withdraw…",
    "keywords": "crypto aave v3 withdraw max, defi · aave, why can't i withdraw all my collateral from aave while i have debt",
    "lede": "The pool checks the account's LTV after a withdrawal; the health factor must stay above 1 and the loan must not exceed collateral × LTV.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Withdrawing collateral reduces your health factor: Aave lets you withdraw only the amount that keeps the remaining debt within the loan-to-value of the remaining collateral; if you try to withdraw more, the transaction reverts."
      },
      {
        "b": "Most common cause.",
        "t": "The user withdraws collateral near the LTV limit and the withdrawal reverts."
      },
      {
        "b": "The fix.",
        "t": "Repay debt (or enough) before withdrawing the collateral."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The pool checks the account's LTV after a withdrawal; the health factor must stay above 1 and the loan must not exceed collateral × LTV."
        ],
        "code": {
          "lines": [
            "// withdraw check",
            "collateralValue * LTV >= debtValue (after withdraw)",
            "// withdraw all -> requires debt == 0",
            "",
            "// repay first, then withdraw max"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user withdraws collateral near the LTV limit and the withdrawal reverts.",
          "The LTV is confused with the liquidation threshold; the withdrawal limit is based on LTV.",
          "The repay is done partially and the withdraw of the remainder still exceeds LTV."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Repay debt (or enough) before withdrawing the collateral.",
          "Use the app's max withdraw amount, which respects LTV.",
          "Keep a buffer to avoid health factor issues."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why can't I withdraw all my collateral from Aave while I have debt?",
        "a": "Withdrawing collateral reduces your health factor: Aave lets you withdraw only the amount that keeps the remaining debt within the loan-to-value of the remaining collateral; if you try to withdraw more, the transaction reverts. To withdraw everything you must first repay the debt (or repay enough that the remaining position stays within LTV). Using the 'max' withdraw button only works when there is no debt."
      },
      {
        "q": "What is the difference between LTV and liquidation threshold?",
        "a": "LTV is the maximum you can borrow; the liquidation threshold is higher and triggers liquidation."
      },
      {
        "q": "Can I withdraw the interest earned?",
        "a": "Yes, aToken interest is part of your supply and follows the same LTV rules when there is debt."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-reserve-inactive-frozen.html",
        "t": "What do Aave V3 RESERVE_INACTIVE and RESERVE_FROZEN mean?",
        "d": "RESERVE_INACTIVE means the reserve is not active: it cannot be used for deposits, borrows or as collateral at all. RESERVE_FROZEN means new…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-borrow-origination-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "Does Aave v3 charge an origination fee on borrows?",
    "shortQ": "Aave v3 removed the borrow origination fee that existed in Aave v2 (0.25% in v2); in v3 borrowing has no upfront fee, and the cost is the variable interest rate over time (plus gas). v2 positions still exist on some chains with the old fee. When comparing markets, check whether a deployment is v2 or v3 and look for any protocol-specific fees on top of the interest.",
    "title": "Aave v3 Borrow Fee: Origination Fee Is Zero in v3 | AutoCat",
    "desc": "Aave v3 removed the borrow origination fee that existed in Aave v2 (0.25% in v2); in v3 borrowing has no upfront fee, and the cost is the variable interest rate over time (plus gas).",
    "keywords": "crypto aave v3 borrow origination, defi · aave, does aave v3 charge an origination fee on borrows",
    "lede": "Borrow costs accrue through the variable debt token's index; the pool's borrow has no origination charge in v3.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 removed the borrow origination fee that existed in Aave v2 (0.25% in v2); in v3 borrowing has no upfront fee, and the cost is the variable interest rate over time (plus gas)."
      },
      {
        "b": "Most common cause.",
        "t": "The user expects an upfront fee and thinks borrowing is free; the interest is the cost."
      },
      {
        "b": "The fix.",
        "t": "Compare the variable APY over the planned holding period."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Borrow costs accrue through the variable debt token's index; the pool's borrow has no origination charge in v3."
        ],
        "code": {
          "lines": [
            "// v2: origination fee 0.25% (0.0025) of borrowed amount",
            "// v3: no origination fee; interest accrues on variable debt",
            "",
            "// check version of the deployment"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user expects an upfront fee and thinks borrowing is free; the interest is the cost.",
          "A v2 deployment is used and the 0.25% fee applies.",
          "The interest rate is assumed fixed for the life of the loan."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the variable APY over the planned holding period.",
          "Check the deployment version (v2 vs v3) on the Aave app.",
          "Account for gas costs of borrow/repay."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does Aave v3 charge an origination fee on borrows?",
        "a": "Aave v3 removed the borrow origination fee that existed in Aave v2 (0.25% in v2); in v3 borrowing has no upfront fee, and the cost is the variable interest rate over time (plus gas). v2 positions still exist on some chains with the old fee. When comparing markets, check whether a deployment is v2 or v3 and look for any protocol-specific fees on top of the interest."
      },
      {
        "q": "Is the interest rate fixed?",
        "a": "No; variable borrow rates move with utilization. Stable-rate borrowing in v3 has been deprecated/frozen."
      },
      {
        "q": "How often does interest compound?",
        "a": "Continuously via the debt index, updated on each interaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?",
        "d": "Aave V3 repay takes a rate mode: 1 for stable rate and 2 for variable rate. The error means the account has no outstanding debt of that…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-ltv-vs-liquidation-threshold",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "What is the difference between LTV and liquidation threshold on Aave?",
    "shortQ": "LTV (loan-to-value) is the maximum fraction of collateral value you can borrow; the liquidation threshold is the fraction at which your position becomes liquidatable (higher than LTV). For example ETH collateral might have LTV 80% and liquidation threshold 82.5%: you can borrow up to 80% of its value, but liquidation starts when the loan exceeds 82.5% (health factor below 1). The gap between them is your buffer.",
    "title": "Aave LTV vs Liquidation Threshold: Borrow Limit vs LTV | AutoCat",
    "desc": "LTV (loan-to-value) is the maximum fraction of collateral value you can borrow; the liquidation threshold is the fraction at which your position becomes liquidatable (higher than LTV).",
    "keywords": "crypto aave v3 ltv vs, defi · aave, what is the difference between ltv and liquidation threshold on aave",
    "lede": "LTV constrains new borrows and withdrawals; the liquidation threshold sets the health factor and liquidation condition.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LTV (loan-to-value) is the maximum fraction of collateral value you can borrow; the liquidation threshold is the fraction at which your position becomes liquidatable (higher than LTV)."
      },
      {
        "b": "Most common cause.",
        "t": "The LTV is used to judge liquidation risk and the position looks safer than it is."
      },
      {
        "b": "The fix.",
        "t": "Keep debt well below LTV so the buffer to the LT is comfortable."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "LTV constrains new borrows and withdrawals; the liquidation threshold sets the health factor and liquidation condition."
        ],
        "code": {
          "lines": [
            "maxBorrow = collateralValue * LTV",
            "HF = collateralValue * liquidationThreshold / debt",
            "liquidation when HF < 1  (debt > collateral * LT)",
            "",
            "// LTV 80%, LT 82.5% -> buffer ~2.5% of collateral"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The LTV is used to judge liquidation risk and the position looks safer than it is.",
          "The gap is assumed large; for correlated assets under E-Mode it can be small.",
          "The LT of one collateral is used with the blended collateral of several assets."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep debt well below LTV so the buffer to the LT is comfortable.",
          "Check both parameters per collateral asset in the app.",
          "Use health factor, not LTV, for liquidation risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between LTV and liquidation threshold on Aave?",
        "a": "LTV (loan-to-value) is the maximum fraction of collateral value you can borrow; the liquidation threshold is the fraction at which your position becomes liquidatable (higher than LTV). For example ETH collateral might have LTV 80% and liquidation threshold 82.5%: you can borrow up to 80% of its value, but liquidation starts when the loan exceeds 82.5% (health factor below 1). The gap between them is your buffer."
      },
      {
        "q": "Why is the liquidation threshold higher than LTV?",
        "a": "It gives a buffer so a small price move doesn't instantly liquidate a max-LTV borrow."
      },
      {
        "q": "Can LTV change?",
        "a": "Governance can update risk parameters, which immediately affects health factors."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Why can't I borrow an asset in Aave V3 isolation mode?",
        "d": "In isolation mode the account uses an isolated collateral asset that allows borrowing only approved stablecoins up to a debt ceiling.…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-portal-cross-chain-bridge",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "What is Aave v3's Portal and cross-chain supply?",
    "shortQ": "Aave v3 has a Portal feature that lets aToken collateral move between Aave markets on different chains: supply on one chain, then bridge the aTokens through the Portal so they back a supply on the other chain. The Portal contract locks/burns the source aTokens and mints them on the destination via authorized bridge adapters. It is designed for interoperability, and whether a given route is enabled depends on governance and the adapters approved.",
    "title": "Aave v3 Portal: Bridging aTokens Across Markets | AutoCat",
    "desc": "Aave v3 has a Portal feature that lets aToken collateral move between Aave markets on different chains: supply on one chain, then bridge the aTokens through the Portal so they back a supply on the…",
    "keywords": "crypto aave v3 portal cross, defi · aave, what is aave v3's portal and cross-chain supply",
    "lede": "The Portal is an authorized minter/burner of aTokens for cross-chain supply; bridge adapters are whitelisted by governance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 has a Portal feature that lets aToken collateral move between Aave markets on different chains: supply on one chain, then bridge the aTokens through the Portal so they back a supply on the other chain."
      },
      {
        "b": "Most common cause.",
        "t": "The Portal is assumed to move any asset to any chain; only approved routes work."
      },
      {
        "b": "The fix.",
        "t": "Check Aave's docs for enabled Portal routes and adapters."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The Portal is an authorized minter/burner of aTokens for cross-chain supply; bridge adapters are whitelisted by governance."
        ],
        "code": {
          "lines": [
            "// supply on chain A -> aToken",
            "// Portal.bridgeWithdraw / bridgeMint via adapter",
            "// destination chain gets aTokens backed by the bridged supply",
            "",
            "// only governance-approved bridges"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The Portal is assumed to move any asset to any chain; only approved routes work.",
          "Cross-chain supply adds bridge risk on top of lending risk.",
          "A user expects the same APY on the destination after bridging; rates differ per market."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check Aave's docs for enabled Portal routes and adapters.",
          "Understand the bridge's security assumptions.",
          "Compare yields on each market before moving."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Aave v3's Portal and cross-chain supply?",
        "a": "Aave v3 has a Portal feature that lets aToken collateral move between Aave markets on different chains: supply on one chain, then bridge the aTokens through the Portal so they back a supply on the other chain. The Portal contract locks/burns the source aTokens and mints them on the destination via authorized bridge adapters. It is designed for interoperability, and whether a given route is enabled depends on governance and the adapters approved."
      },
      {
        "q": "Does Portal move debt too?",
        "a": "Portal is designed for aToken supply bridging; debt bridging is a separate governance-approved flow (not generally enabled)."
      },
      {
        "q": "Is cross-chain aToken supply instant?",
        "a": "It depends on the bridge adapter and the message timing; the receiving market mints aTokens once the bridge message is executed on the destination chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-flashloan-executor-return.html",
        "t": "What does INVALID_FLASHLOAN_EXECUTOR_RETURN mean on Aave V3?",
        "d": "Aave V3 flash loans call executeOperation on your receiver contract and require it to return true (for flashLoanSimple) or the correct…"
      },
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-umbrella-safety-module",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How does the Aave safety module / Umbrella cover bad debt?",
    "shortQ": "Aave stakers can lock AAVE (or GHO/USDC in the newer Umbrella design) in a safety module; if the protocol has a shortfall (bad debt), the staked assets can be slashed to cover it, in exchange for staking rewards. The traditional Safety Module (stkAAVE, stkABPT) has a cooldown period before withdrawal (e.g. 10 days). Umbrella replaces/augments it with asset-specific staking and slashing for reserves, with its own cooldown. Stakers take protocol risk for yield.",
    "title": "Aave Safety Module and Umbrella: Staking to Back Bad Debt | AutoCat",
    "desc": "Aave stakers can lock AAVE (or GHO/USDC in the newer Umbrella design) in a safety module; if the protocol has a shortfall (bad debt), the staked assets can be slashed to cover it, in exchange for…",
    "keywords": "crypto aave v3 umbrella safety, defi · aave, how does the aave safety module / umbrella cover bad debt",
    "lede": "The safety module is a backstop pool: staked tokens can be slashed by governance when a shortfall occurs, with cooldown and reward mechanics.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave stakers can lock AAVE (or GHO/USDC in the newer Umbrella design) in a safety module; if the protocol has a shortfall (bad debt), the staked assets can be slashed to cover it, in exchange for staking rewards."
      },
      {
        "b": "Most common cause.",
        "t": "Staking in the safety module is treated as risk-free yield."
      },
      {
        "b": "The fix.",
        "t": "Read the cooldown and slashing rules before staking."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The safety module is a backstop pool: staked tokens can be slashed by governance when a shortfall occurs, with cooldown and reward mechanics."
        ],
        "code": {
          "lines": [
            "// stkAAVE / stkABPT: cooldown ~10 days before withdraw",
            "// Umbrella: stkGHO, stkWETH etc. per-reserve slashing",
            "",
            "// slashing -> deficit coverage; stakers lose part of stake"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Staking in the safety module is treated as risk-free yield.",
          "The cooldown period is ignored and the user is surprised by the wait.",
          "Umbrella and the old safety module are assumed to be the same contract."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the cooldown and slashing rules before staking.",
          "Check which module is active on your chain (Umbrella vs stkAAVE).",
          "Compare staking rewards with the slashing risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Aave safety module / Umbrella cover bad debt?",
        "a": "Aave stakers can lock AAVE (or GHO/USDC in the newer Umbrella design) in a safety module; if the protocol has a shortfall (bad debt), the staked assets can be slashed to cover it, in exchange for staking rewards. The traditional Safety Module (stkAAVE, stkABPT) has a cooldown period before withdrawal (e.g. 10 days). Umbrella replaces/augments it with asset-specific staking and slashing for reserves, with its own cooldown. Stakers take protocol risk for yield."
      },
      {
        "q": "Can staked AAVE be slashed?",
        "a": "Yes, in a shortfall event governance can slash a portion to cover bad debt."
      },
      {
        "q": "Is the safety module the same as insurance?",
        "a": "No; it is a first-loss backstop funded by stakers whose stake can be reduced."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?",
        "d": "Aave V3 repay takes a rate mode: 1 for stable rate and 2 for variable rate. The error means the account has no outstanding debt of that…"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-liquidation-call-threshold",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "What is the close factor threshold (HF 0.95) in Aave v3 liquidation?",
    "shortQ": "Aave v3 allows liquidators to repay up to the close factor (50%) of a borrower's debt. When the health factor falls below the close-factor HF threshold (default 0.95), the close factor becomes 100% so the whole debt can be liquidated in one call. This design lets a small dip be handled gradually while a deeply underwater position can be closed completely, reducing bad debt risk for the protocol.",
    "title": "Aave Close Factor HF Threshold: 0.95 for Full Liquidation | AutoCat",
    "desc": "Aave v3 allows liquidators to repay up to the close factor (50%) of a borrower's debt. When the health factor falls below the close-factor HF threshold (default 0.95), the close factor becomes 100%…",
    "keywords": "crypto aave v3 liquidation call, defi · aave, what is the close factor threshold (hf 0.95) in aave v3 liquidation",
    "lede": "The pool compares the user's HF to CLOSE_FACTOR_HF_THRESHOLD to choose the maximum debt that can be covered in a liquidationCall.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 allows liquidators to repay up to the close factor (50%) of a borrower's debt."
      },
      {
        "b": "Most common cause.",
        "t": "A liquidator tries to repay all debt at HF 0.98 and the call reverts."
      },
      {
        "b": "The fix.",
        "t": "Check HF before sizing a liquidation."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The pool compares the user's HF to CLOSE_FACTOR_HF_THRESHOLD to choose the maximum debt that can be covered in a liquidationCall."
        ],
        "code": {
          "lines": [
            "if HF < 0.95: maxDebtToCover = totalDebt (100%)",
            "else: maxDebtToCover = totalDebt * closeFactor (50%)",
            "",
            "// liquidationCall(user, debtAsset, collateralAsset, ...)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A liquidator tries to repay all debt at HF 0.98 and the call reverts.",
          "The threshold is assumed 1.0; it is a separate parameter below 1.",
          "The close factor is assumed to be 100% always in v3."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check HF before sizing a liquidation.",
          "For a full liquidation wait until HF < 0.95 or repay in two calls.",
          "Borrowers near the threshold can still be fully liquidated; keep a larger buffer."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the close factor threshold (HF 0.95) in Aave v3 liquidation?",
        "a": "Aave v3 allows liquidators to repay up to the close factor (50%) of a borrower's debt. When the health factor falls below the close-factor HF threshold (default 0.95), the close factor becomes 100% so the whole debt can be liquidated in one call. This design lets a small dip be handled gradually while a deeply underwater position can be closed completely, reducing bad debt risk for the protocol."
      },
      {
        "q": "Is the close factor 50% or 80%?",
        "a": "Aave v3's default close factor is 50% of the debt, with 100% below the HF threshold."
      },
      {
        "q": "Can the threshold change?",
        "a": "It is a governance/risk parameter and can be adjusted per deployment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-isolation-mode-borrow-error.html",
        "t": "Why can't I borrow an asset in Aave V3 isolation mode?",
        "d": "In isolation mode the account uses an isolated collateral asset that allows borrowing only approved stablecoins up to a debt ceiling.…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-no-debt-selected-type.html",
        "t": "Why does Aave V3 say NO_DEBT_OF_SELECTED_TYPE when repaying?",
        "d": "Aave V3 repay takes a rate mode: 1 for stable rate and 2 for variable rate. The error means the account has no outstanding debt of that…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-collateral-swap-repay-flow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "Can I swap my Aave collateral to repay debt in one transaction?",
    "shortQ": "Aave v3 has a collateral swap feature (using the collateral swap adapter / paraswap-style adapters): you can swap one collateral asset to another or swap collateral into the borrowed asset to repay debt, in a single transaction, as long as the position stays healthy after the swap. The adapter pulls the collateral, swaps it on a DEX, and supplies or repays on the user's behalf. Without the adapter you would withdraw (if LTV allows), swap, and repay in separate steps.",
    "title": "Aave Collateral Swap: Swap Collateral to Repay Debt | AutoCat",
    "desc": "Aave v3 has a collateral swap feature (using the collateral swap adapter / paraswap-style adapters): you can swap one collateral asset to another or swap collateral into the borrowed asset to repay…",
    "keywords": "crypto aave v3 collateral swap, defi · aave, can i swap my aave collateral to repay debt in one transaction",
    "lede": "The collateral swap adapter uses flash liquidity from the pool to exchange collateral atomically, checking the health factor before and after.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 has a collateral swap feature (using the collateral swap adapter / paraswap-style adapters): you can swap one collateral asset to another or swap collateral into the borrowed asset to repay debt, in a single transaction, as long as the position stays healthy after the swap."
      },
      {
        "b": "Most common cause.",
        "t": "A swap with high slippage leaves the user with less collateral and a lower HF."
      },
      {
        "b": "The fix.",
        "t": "Use the Aave app's collateral swap or a trusted adapter with slippage limits."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The collateral swap adapter uses flash liquidity from the pool to exchange collateral atomically, checking the health factor before and after."
        ],
        "code": {
          "lines": [
            "// Pool collateralSwap adapter",
            "collateralSwap(assetIn, assetOut, collateralAmount, debtRepayAmount?, ...)",
            "// swaps collateral via DEX adapter, supplies/repays",
            "// HF must remain valid"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A swap with high slippage leaves the user with less collateral and a lower HF.",
          "The user withdraws, swaps and repays in separate txs and gets liquidated between steps.",
          "The adapter route is unavailable for that asset pair."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Aave app's collateral swap or a trusted adapter with slippage limits.",
          "Check the post-swap health factor before confirming.",
          "For simple cases repay first, then swap."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I swap my Aave collateral to repay debt in one transaction?",
        "a": "Aave v3 has a collateral swap feature (using the collateral swap adapter / paraswap-style adapters): you can swap one collateral asset to another or swap collateral into the borrowed asset to repay debt, in a single transaction, as long as the position stays healthy after the swap. The adapter pulls the collateral, swaps it on a DEX, and supplies or repays on the user's behalf. Without the adapter you would withdraw (if LTV allows), swap, and repay in separate steps."
      },
      {
        "q": "Does a collateral swap change my debt?",
        "a": "If you swap into the debt asset and repay, yes the debt decreases; swapping to another collateral keeps the debt."
      },
      {
        "q": "Does collateral swap cost a fee?",
        "a": "It costs the DEX swap fee/slippage plus gas; Aave itself does not charge extra beyond normal interest."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "crypto-aave-v3-cross-chain-debt-repay",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Aave",
    "question": "How do I repay an Aave v3 loan on the correct chain?",
    "shortQ": "Aave v3 debt lives on the chain and market where you borrowed: you must hold the borrowed asset on that chain (or bridge it there) and call repay on the pool with the amount, rate mode (variable) and onBehalfOf your address. You can repay partially or fully with the max amount; repaying from another address requires that address to hold the asset and the onBehalfOf flag set to your address. Repaying on a different chain does not reduce this loan.",
    "title": "Repaying Aave Debt: Same Chain, Same Asset, Variable Debt Token | AutoCat",
    "desc": "Aave v3 debt lives on the chain and market where you borrowed: you must hold the borrowed asset on that chain (or bridge it there) and call repay on the pool with the amount, rate mode (variable) and…",
    "keywords": "crypto aave v3 cross chain, defi · aave, how do i repay an aave v3 loan on the correct chain",
    "lede": "Debt is recorded in a variable debt token per reserve on each chain's Pool contract; repayment burns the debt token through the pool.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aave v3 debt lives on the chain and market where you borrowed: you must hold the borrowed asset on that chain (or bridge it there) and call repay on the pool with the amount, rate mode (variable) and onBehalfOf your address."
      },
      {
        "b": "Most common cause.",
        "t": "The user repays on a different chain or market and the debt remains."
      },
      {
        "b": "The fix.",
        "t": "Approve the pool for the asset, then repay from the same chain and market."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Debt is recorded in a variable debt token per reserve on each chain's Pool contract; repayment burns the debt token through the pool."
        ],
        "code": {
          "lines": [
            "pool.repay(asset, amount, 2, onBehalfOf=you)",
            "// rateMode 2 = variable (stable deprecated)",
            "// approve the pool for the asset first",
            "",
            "// same chain + same asset"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user repays on a different chain or market and the debt remains.",
          "The approval to the pool is missing and repay reverts.",
          "The amount is slightly less than the debt and interest keeps accruing on the remainder."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve the pool for the asset, then repay from the same chain and market.",
          "Use the app's max repay to clear the full debt including accrued interest.",
          "Bridge the asset to the borrowing chain if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I repay an Aave v3 loan on the correct chain?",
        "a": "Aave v3 debt lives on the chain and market where you borrowed: you must hold the borrowed asset on that chain (or bridge it there) and call repay on the pool with the amount, rate mode (variable) and onBehalfOf your address. You can repay partially or fully with the max amount; repaying from another address requires that address to hold the asset and the onBehalfOf flag set to your address. Repaying on a different chain does not reduce this loan."
      },
      {
        "q": "Can someone else repay my debt?",
        "a": "Yes. With onBehalfOf set to your address, a third party can repay your loan; you stay the borrower."
      },
      {
        "q": "What if I repay more than the debt?",
        "a": "The excess is not taken; the pool caps repayment at the debt."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-comet-base-asset-interest",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How does Compound v3 (Comet) pay interest on the base asset?",
    "shortQ": "In Compound v3 (Comet), each market has a single base asset (for example USDC on the mainnet USDC market). Suppliers of the base asset receive an aToken-like balance (Comet's supply balance) that grows with the borrow rate times utilization, while supplied collateral assets do not earn yield. Borrowing is always in the base asset against the collateral you supplied; the borrow rate rises with base utilization.",
    "title": "Compound v3 Comet: Base Asset Supply Interest and Borrow | AutoCat",
    "desc": "In Compound v3 (Comet), each market has a single base asset (for example USDC on the mainnet USDC market).",
    "keywords": "crypto compound v3 comet base, defi · compound & morpho, how does compound v3 (comet) pay interest on the base asset",
    "lede": "Comet tracks base supply and borrow via indices; interest accrues to base suppliers from base borrowers, similar to a one-asset lending pool with multi-asset collateral.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Compound v3 (Comet), each market has a single base asset (for example USDC on the mainnet USDC market)."
      },
      {
        "b": "Most common cause.",
        "t": "Supplying ETH as collateral is expected to earn yield; only the base asset earns."
      },
      {
        "b": "The fix.",
        "t": "Supply the base asset if you want yield; supply other assets only as collateral."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Comet tracks base supply and borrow via indices; interest accrues to base suppliers from base borrowers, similar to a one-asset lending pool with multi-asset collateral."
        ],
        "code": {
          "lines": [
            "// Comet (USDC market)",
            "supply(asset) -> if asset == base: earns interest; else collateral",
            "borrow(baseAmount)",
            "// supply rate ~ borrowRate * utilization * (1 - reserve share)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Supplying ETH as collateral is expected to earn yield; only the base asset earns.",
          "Borrowing a non-base asset is attempted; Comet only borrows the base.",
          "The supply APY is assumed fixed; it changes with utilization."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Supply the base asset if you want yield; supply other assets only as collateral.",
          "Compare Comet base rates with other markets.",
          "Watch the utilization to anticipate rate changes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Compound v3 (Comet) pay interest on the base asset?",
        "a": "In Compound v3 (Comet), each market has a single base asset (for example USDC on the mainnet USDC market). Suppliers of the base asset receive an aToken-like balance (Comet's supply balance) that grows with the borrow rate times utilization, while supplied collateral assets do not earn yield. Borrowing is always in the base asset against the collateral you supplied; the borrow rate rises with base utilization."
      },
      {
        "q": "Can I borrow ETH from the USDC Comet?",
        "a": "No. Comet markets borrow only their base asset; to borrow ETH use a market with ETH as base or another protocol."
      },
      {
        "q": "Where do COMP rewards come from?",
        "a": "CometRewards contract distributes COMP to suppliers/borrowers per market configuration."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "What does Compound v3 INSUFFICIENT_SUPPLY mean?",
        "d": "Compound v3 INSUFFICIENT_SUPPLY means a withdraw, transfer or borrow would take more base asset than your supplied balance or the market…"
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-transfer-not-allowed-paused.html",
        "t": "Why does Compound v3 revert with TRANSFER_NOT_ALLOWED or PAUSED?",
        "d": "Compound v3's governor can pause specific actions on a Comet market, such as supply, transfer, borrow or withdraw, during an incident. When…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-supply-collateral-asset",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How do I supply collateral to Compound v3 and what is its collateral factor?",
    "shortQ": "You supply a collateral asset to Comet with supply(collateralAsset, amount) or supplyTo; Comet records it as collateral with a collateral factor (for example 0.85 for ETH in the USDC market). The collateral does not earn interest and cannot be borrowed; it lets you borrow up to collateral value × collateral factor in the base asset. Some assets have a collateral factor of 0 and are not usable as collateral on that market.",
    "title": "Compound v3 Collateral: Supply Asset, Collateral Factor, No Yield | AutoCat",
    "desc": "You supply a collateral asset to Comet with supply(collateralAsset, amount) or supplyTo; Comet records it as collateral with a collateral factor (for example 0.85 for ETH in the USDC market).",
    "keywords": "crypto compound v3 supply collateral, defi · compound & morpho, how do i supply collateral to compound v3 and what is its collateral factor",
    "lede": "Comet stores collateral balances per account; the collateral factor and liquidation factor determine borrowing power and liquidation threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "You supply a collateral asset to Comet with supply(collateralAsset, amount) or supplyTo; Comet records it as collateral with a collateral factor (for example 0.85 for ETH in the USDC market)."
      },
      {
        "b": "Most common cause.",
        "t": "Collateral is expected to earn yield; Comet collateral balances are non-interest-bearing."
      },
      {
        "b": "The fix.",
        "t": "Check the asset's collateral factor and liquidation factor on the Comet market page."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Comet stores collateral balances per account; the collateral factor and liquidation factor determine borrowing power and liquidation threshold."
        ],
        "code": {
          "lines": [
            "comet.supply(collateralAsset, amount)",
            "// collateral factor e.g. 0.85 -> borrow up to 85% of value",
            "// collateral earns no yield",
            "comet.withdraw(collateralAsset, amount)"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Collateral is expected to earn yield; Comet collateral balances are non-interest-bearing.",
          "A collateral asset with factor 0 is supplied expecting borrowing power.",
          "The collateral factor is treated as the liquidation threshold; they differ (liquidation factor is usually higher)."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the asset's collateral factor and liquidation factor on the Comet market page.",
          "Supply only assets you are comfortable locking as collateral.",
          "Keep a buffer between borrow value and collateral value × factor."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I supply collateral to Compound v3 and what is its collateral factor?",
        "a": "You supply a collateral asset to Comet with supply(collateralAsset, amount) or supplyTo; Comet records it as collateral with a collateral factor (for example 0.85 for ETH in the USDC market). The collateral does not earn interest and cannot be borrowed; it lets you borrow up to collateral value × collateral factor in the base asset. Some assets have a collateral factor of 0 and are not usable as collateral on that market."
      },
      {
        "q": "What happens when collateral price falls?",
        "a": "Borrowing capacity falls; if the account has a shortfall it can be absorbed (liquidated)."
      },
      {
        "q": "Can I withdraw collateral while borrowing?",
        "a": "Only if the remaining collateral still covers the borrow at the collateral factor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-withdraw-base-vs-collateral",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "What is the difference between withdrawing base and withdrawing collateral in Compound v3?",
    "shortQ": "In Comet, withdrawing base reduces your base supply balance (your interest-earning deposit); withdrawing collateral removes an asset you supplied as collateral. If you have an outstanding borrow, withdrawing collateral is limited so the account stays above the collateral factor; withdrawing base is limited by your supply balance (not by the borrow). To take out collateral while borrowing you must first repay part of the base borrow or supply more collateral.",
    "title": "Compound v3 Withdraw: Base Supply vs Collateral Balance | AutoCat",
    "desc": "In Comet, withdrawing base reduces your base supply balance (your interest-earning deposit); withdrawing collateral removes an asset you supplied as collateral.",
    "keywords": "crypto compound v3 withdraw base, defi · compound & morpho, what is the difference between withdrawing base and withdrawing collateral in compound v3",
    "lede": "Comet separates the base supply balance from collateral balances; withdraw(asset, amount) handles the base asset or any collateral asset by address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Comet, withdrawing base reduces your base supply balance (your interest-earning deposit); withdrawing collateral removes an asset you supplied as collateral."
      },
      {
        "b": "Most common cause.",
        "t": "A user withdraws collateral while borrowing and the call reverts due to insufficient collateral."
      },
      {
        "b": "The fix.",
        "t": "Repay the borrow before withdrawing collateral, or withdraw only the excess."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Comet separates the base supply balance from collateral balances; withdraw(asset, amount) handles the base asset or any collateral asset by address."
        ],
        "code": {
          "lines": [
            "comet.withdraw(baseAsset, amount)       // reduce supply balance",
            "comet.withdraw(collateralAsset, amount) // remove collateral",
            "// with debt: collateral withdraw limited by collateral factor"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user withdraws collateral while borrowing and the call reverts due to insufficient collateral.",
          "Base supply is withdrawn thinking it is collateral; it reduces the earning balance.",
          "The max amount is not computed and the UI's max button is not used."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Repay the borrow before withdrawing collateral, or withdraw only the excess.",
          "Use the app's max withdraw amount.",
          "Distinguish base supply (earning) from collateral (non-earning) in your records."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between withdrawing base and withdrawing collateral in Compound v3?",
        "a": "In Comet, withdrawing base reduces your base supply balance (your interest-earning deposit); withdrawing collateral removes an asset you supplied as collateral. If you have an outstanding borrow, withdrawing collateral is limited so the account stays above the collateral factor; withdrawing base is limited by your supply balance (not by the borrow). To take out collateral while borrowing you must first repay part of the base borrow or supply more collateral."
      },
      {
        "q": "Can I withdraw collateral if I never borrowed?",
        "a": "Yes. If you have no outstanding borrow, you can withdraw your full collateral balance back to your wallet at any time."
      },
      {
        "q": "Does withdrawing base affect my borrow?",
        "a": "It reduces your supply balance; if you have no debt it is just withdrawing your deposit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-not-touched-account.html",
        "t": "What does Compound v3 NOT_TOUCHED mean?",
        "d": "NOT_TOUCHED is Comet's error when an action targets an account that has no tracked state in that market, such as an account that never…"
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-transfer-not-allowed-paused.html",
        "t": "Why does Compound v3 revert with TRANSFER_NOT_ALLOWED or PAUSED?",
        "d": "Compound v3's governor can pause specific actions on a Comet market, such as supply, transfer, borrow or withdraw, during an incident. When…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-supply-rate-utilization",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How does utilization set the borrow and supply rate in Compound v3?",
    "shortQ": "Comet computes the base borrow rate from utilization = totalBorrow / (totalSupply - reserves) using a rate curve (base rate plus slope up to a kink, then a steep slope). The supply rate is the borrow rate × utilization × (1 − reserve portion). When utilization is low, suppliers earn little; near full utilization the borrow rate jumps to attract repayment and supply.",
    "title": "Compound v3 Interest Rates: Utilization and Rate Curve | AutoCat",
    "desc": "Comet computes the base borrow rate from utilization = totalBorrow / (totalSupply - reserves) using a rate curve (base rate plus slope up to a kink, then a steep slope).",
    "keywords": "crypto compound v3 supply rate, defi · compound & morpho, how does utilization set the borrow and supply rate in compound v3",
    "lede": "The Comet rate model is a piecewise-linear function of utilization; supply and borrow rates are derived from it on every accrual.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Comet computes the base borrow rate from utilization = totalBorrow / (totalSupply - reserves) using a rate curve (base rate plus slope up to a kink, then a steep slope)."
      },
      {
        "b": "Most common cause.",
        "t": "The supply rate is expected to equal the borrow rate; utilization scales it."
      },
      {
        "b": "The fix.",
        "t": "Check utilization and the rate curve on the Comet market page."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Comet rate model is a piecewise-linear function of utilization; supply and borrow rates are derived from it on every accrual."
        ],
        "code": {
          "lines": [
            "utilization = totalBorrow / (totalSupply - reserves)",
            "borrowRate = base + slope1 * u (u < kink) else + slope2",
            "supplyRate ~= borrowRate * u * (1 - reserveFactor)",
            "",
            "// read comet.getSupplyRate(utilization)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The supply rate is expected to equal the borrow rate; utilization scales it.",
          "A full market means high yield is assumed; high borrow rate may deter borrowers and bring utilization down.",
          "Reserves are ignored in the utilization formula."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check utilization and the rate curve on the Comet market page.",
          "Compare across markets for stable yields.",
          "Expect variable rates as borrowers come and go."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does utilization set the borrow and supply rate in Compound v3?",
        "a": "Comet computes the base borrow rate from utilization = totalBorrow / (totalSupply - reserves) using a rate curve (base rate plus slope up to a kink, then a steep slope). The supply rate is the borrow rate × utilization × (1 − reserve portion). When utilization is low, suppliers earn little; near full utilization the borrow rate jumps to attract repayment and supply."
      },
      {
        "q": "What is the kink?",
        "a": "The utilization level where the borrow rate slope becomes steeper, discouraging full utilization."
      },
      {
        "q": "Do reserves affect supply rate?",
        "a": "Yes, reserves are excluded from the interest-bearing supply base."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-repay-full-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How do I fully repay a Compound v3 borrow including accrued interest?",
    "shortQ": "Comet's borrow balance grows with interest every second, so to close the debt fully, repay the current borrowBalanceOf(account) plus a small buffer or use the app's max repay, which passes a very large amount and Comet caps it at the actual debt. If you repay exactly the displayed amount, interest accrued between display and transaction can leave a tiny residual debt. Repay takes the base asset and you must approve Comet first.",
    "title": "Compound v3 Repay: Full Borrow with Accrued Interest | AutoCat",
    "desc": "Comet's borrow balance grows with interest every second, so to close the debt fully, repay the current borrowBalanceOf(account) plus a small buffer or use the app's max repay, which passes a very…",
    "keywords": "crypto compound v3 repay full, defi · compound & morpho, how do i fully repay a compound v3 borrow including accrued interest",
    "lede": "Repay reduces the principal and accrued interest; Comet's repay caps the amount at the account's present borrow balance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Comet's borrow balance grows with interest every second, so to close the debt fully, repay the current borrowBalanceOf(account) plus a small buffer or use the app's max repay, which passes a very large amount and Comet caps it at the actual debt."
      },
      {
        "b": "Most common cause.",
        "t": "An exact displayed amount leaves dust debt because interest accrues."
      },
      {
        "b": "The fix.",
        "t": "Use max repay or add a small buffer to the borrow balance."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Repay reduces the principal and accrued interest; Comet's repay caps the amount at the account's present borrow balance."
        ],
        "code": {
          "lines": [
            "comet.borrowBalanceOf(account)  // includes accrued interest",
            "comet.repay(baseAsset, amount)  // amount >= debt caps at debt",
            "// approve base asset to Comet first"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An exact displayed amount leaves dust debt because interest accrues.",
          "Approval is missing and repay reverts.",
          "Repaying the principal only does not clear the accrued interest."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use max repay or add a small buffer to the borrow balance.",
          "Approve Comet for the base asset before repaying.",
          "After repaying, check borrowBalanceOf is zero."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fully repay a Compound v3 borrow including accrued interest?",
        "a": "Comet's borrow balance grows with interest every second, so to close the debt fully, repay the current borrowBalanceOf(account) plus a small buffer or use the app's max repay, which passes a very large amount and Comet caps it at the actual debt. If you repay exactly the displayed amount, interest accrued between display and transaction can leave a tiny residual debt. Repay takes the base asset and you must approve Comet first."
      },
      {
        "q": "What is max repay?",
        "a": "Passing a very large amount (e.g. uint256 max) causes Comet to pull only the outstanding borrow balance."
      },
      {
        "q": "Is there a repayment fee?",
        "a": "No protocol repayment fee; you pay gas and any token transfer costs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-liquidation-absorb-account",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "What does absorb (liquidation) do in Compound v3?",
    "shortQ": "When an account's collateral value falls below its borrow value divided by the liquidation factor (a shortfall), anyone can call Comet.absorb(borrower) to liquidate it. The protocol seizes the collateral and uses the market's reserves plus the liquidator to cover the debt; the liquidator pays the base asset to receive a portion of the seized collateral at a discount. Absorb is a full-account liquidation rather than a partial repayment call.",
    "title": "Compound v3 Absorb: Liquidation When Account Has Shortfall | AutoCat",
    "desc": "When an account's collateral value falls below its borrow value divided by the liquidation factor (a shortfall), anyone can call Comet.absorb(borrower) to liquidate it.",
    "keywords": "crypto compound v3 liquidation absorb, defi · compound & morpho, what does absorb (liquidation) do in compound v3",
    "lede": "Comet checks for a shortfall (borrow > collateral × liquidation factor); absorb buys the collateral with the base asset and absorbs the debt.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When an account's collateral value falls below its borrow value divided by the liquidation factor (a shortfall), anyone can call Comet.absorb(borrower) to liquidate it."
      },
      {
        "b": "Most common cause.",
        "t": "A partial liquidation is attempted like Aave; Comet uses absorb of the account."
      },
      {
        "b": "The fix.",
        "t": "Monitor isLiquidatable for positions you manage."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Comet checks for a shortfall (borrow > collateral × liquidation factor); absorb buys the collateral with the base asset and absorbs the debt."
        ],
        "code": {
          "lines": [
            "comet.isLiquidatable(account) -> (bool, shortfall)",
            "comet.absorb(account)",
            "// liquidator pays base asset for seized collateral (at discount)",
            "",
            "// requires: collateral price drop below liq factor"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A partial liquidation is attempted like Aave; Comet uses absorb of the account.",
          "A user is absorbed with only a tiny shortfall due to price volatility.",
          "The liquidator doesn't have the base asset and the absorb reverts or cannot pay."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Monitor isLiquidatable for positions you manage.",
          "Keep a buffer above the collateral factor to avoid shortfall.",
          "Liquidators should pre-fund base asset to absorb."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does absorb (liquidation) do in Compound v3?",
        "a": "When an account's collateral value falls below its borrow value divided by the liquidation factor (a shortfall), anyone can call Comet.absorb(borrower) to liquidate it. The protocol seizes the collateral and uses the market's reserves plus the liquidator to cover the debt; the liquidator pays the base asset to receive a portion of the seized collateral at a discount. Absorb is a full-account liquidation rather than a partial repayment call."
      },
      {
        "q": "Can I be partially liquidated on Comet?",
        "a": "Absorb seizes the account's collateral as a whole based on the shortfall and the liquidation logic."
      },
      {
        "q": "What happens to my collateral after absorb?",
        "a": "It is seized to cover the debt, with the liquidator/protocol taking the collateral at a discount; any excess may remain to you."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-comet-rewards-comp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How do I claim COMP rewards from Compound v3?",
    "shortQ": "COMP rewards for supplying or borrowing on Comet are distributed through the CometRewards contract. Rewards accrue based on your supply/borrow balances and the market's reward configuration; you (or anyone on your behalf) call CometRewards.claim(comet, src, shouldAccrue) to mint/transfer COMP to you. The rewards are separate from the interest you earn; not all markets or assets have rewards enabled.",
    "title": "Compound v3 COMP Rewards: CometRewards claim and Accrual | AutoCat",
    "desc": "COMP rewards for supplying or borrowing on Comet are distributed through the CometRewards contract.",
    "keywords": "crypto compound v3 comet rewards, defi · compound & morpho, how do i claim comp rewards from compound v3",
    "lede": "CometRewards tracks reward accrual per account and market; claiming calls the reward token's transfer from the rewards contract.",
    "short": [
      {
        "b": "The short answer.",
        "t": "COMP rewards for supplying or borrowing on Comet are distributed through the CometRewards contract."
      },
      {
        "b": "Most common cause.",
        "t": "Rewards are expected to be automatically sent to the wallet; you must claim."
      },
      {
        "b": "The fix.",
        "t": "Use the Compound app's claim button or call CometRewards.claim."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CometRewards tracks reward accrual per account and market; claiming calls the reward token's transfer from the rewards contract."
        ],
        "code": {
          "lines": [
            "rewards.claim(cometAddress, account, true)",
            "// or claimTo(comet, src, to, shouldAccrue)",
            "// rewards accrue per second from reward config",
            "",
            "// COMP token minted/transferred on claim"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Rewards are expected to be automatically sent to the wallet; you must claim.",
          "Claiming is done on the wrong rewards contract version.",
          "Rewards are assumed to apply to collateral assets; check the market's reward config."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Compound app's claim button or call CometRewards.claim.",
          "Check which markets/assets have rewards.",
          "Claim periodically; COMP price and rewards can change."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I claim COMP rewards from Compound v3?",
        "a": "COMP rewards for supplying or borrowing on Comet are distributed through the CometRewards contract. Rewards accrue based on your supply/borrow balances and the market's reward configuration; you (or anyone on your behalf) call CometRewards.claim(comet, src, shouldAccrue) to mint/transfer COMP to you. The rewards are separate from the interest you earn; not all markets or assets have rewards enabled."
      },
      {
        "q": "Who pays the gas for claiming?",
        "a": "You do. Claiming is an on-chain transaction sent by you, so the gas cost of the claim is paid from your wallet."
      },
      {
        "q": "Do rewards continue after I repay?",
        "a": "Rewards accrue only while you have the qualifying supply/borrow balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-too-much-repay.html",
        "t": "Why does Compound v3 revert with TOO_MUCH_REPAY?",
        "d": "Compound v3 reverts with TOO_MUCH_REPAY when the repay amount exceeds the account's outstanding borrow balance of the base asset for that…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-bulker-multicall",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How does Compound v3 Bulker batch transactions?",
    "shortQ": "The Bulker contract lets you perform several Comet actions in one transaction: supply, borrow, repay, withdraw, claim rewards, or transfer collateral between your wallet and Comet, each encoded as an action. It is useful for wrapping native ETH (supply ETH to Comet via WETH) and for atomic sequences. It requires approvals for the assets it pulls; the actions run in order and revert together on failure.",
    "title": "Compound v3 Bulker: Batch Supply, Borrow and Claim in One Tx | AutoCat",
    "desc": "The Bulker contract lets you perform several Comet actions in one transaction: supply, borrow, repay, withdraw, claim rewards, or transfer collateral between your wallet and Comet, each encoded as an…",
    "keywords": "crypto compound v3 bulker multicall, defi · compound & morpho, how does compound v3 bulker batch transactions",
    "lede": "Bulker is a periphery contract that calls Comet functions on behalf of the caller as a batch; it is not part of the core protocol.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Bulker contract lets you perform several Comet actions in one transaction: supply, borrow, repay, withdraw, claim rewards, or transfer collateral between your wallet and Comet, each encoded as an action."
      },
      {
        "b": "Most common cause.",
        "t": "Bulker is expected to be a separate market; it operates on the same Comet."
      },
      {
        "b": "The fix.",
        "t": "Use the Compound app which builds the Bulker calls."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Bulker is a periphery contract that calls Comet functions on behalf of the caller as a batch; it is not part of the core protocol."
        ],
        "code": {
          "lines": [
            "bulker.invoke([action1, action2, ...])",
            "// action types: supply, borrow, repay, withdraw, claim, transfer",
            "// ETH supply wraps to WETH internally"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Bulker is expected to be a separate market; it operates on the same Comet.",
          "Approvals for Bulker are missing and the action reverts.",
          "Action order matters and a borrow before supplying collateral fails."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Compound app which builds the Bulker calls.",
          "Approve the Bulker for the base/collateral assets it pulls.",
          "Order actions so collateral is supplied before borrowing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Compound v3 Bulker batch transactions?",
        "a": "The Bulker contract lets you perform several Comet actions in one transaction: supply, borrow, repay, withdraw, claim rewards, or transfer collateral between your wallet and Comet, each encoded as an action. It is useful for wrapping native ETH (supply ETH to Comet via WETH) and for atomic sequences. It requires approvals for the assets it pulls; the actions run in order and revert together on failure."
      },
      {
        "q": "Does Bulker hold my funds?",
        "a": "No. Bulker is only a routing contract: it forwards your assets into Comet within the same transaction and never holds them afterwards."
      },
      {
        "q": "Can I use Bulker for ETH?",
        "a": "Yes. Bulker wraps native ETH into WETH internally for supply, and unwraps WETH back to ETH on withdrawal actions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-staking-aave-safety-module-stkaave.html",
        "t": "What is Aave's Safety Module, and can staked AAVE be slashed?",
        "d": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the…"
      }
    ]
  },
  {
    "slug": "crypto-compound-v3-permit-supply-with-signature",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "Can I supply or repay to Compound v3 with a permit signature?",
    "shortQ": "Comet supports the ERC-2612 permit flow for the base asset in several markets: you sign an off-chain permit (owner, spender=Comet, value, deadline, nonce) and Comet's supplyWithPermit or repayWithPermit uses the signature to transfer the asset without a separate approve transaction. This saves a transaction; the signature must match the asset's domain and nonce and not be expired.",
    "title": "Compound v3 Permit: Gasless Approval for Comet Supply | AutoCat",
    "desc": "Comet supports the ERC-2612 permit flow for the base asset in several markets: you sign an off-chain permit (owner, spender=Comet, value, deadline, nonce) and Comet's supplyWithPermit or…",
    "keywords": "crypto compound v3 permit supply, defi · compound & morpho, can i supply or repay to compound v3 with a permit signature",
    "lede": "Permit moves the approval into the signature, and the Comet function calls permit then the supply/repay logic atomically.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Comet supports the ERC-2612 permit flow for the base asset in several markets: you sign an off-chain permit (owner, spender=Comet, value, deadline, nonce) and Comet's supplyWithPermit or repayWithPermit uses the signature to transfer the asset without a separate approve transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The permit signature is for the wrong nonce or deadline and the call reverts."
      },
      {
        "b": "The fix.",
        "t": "Build the permit with the asset's EIP-712 domain and current nonce."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Permit moves the approval into the signature, and the Comet function calls permit then the supply/repay logic atomically."
        ],
        "code": {
          "lines": [
            "comet.supplyWithPermit(asset, amount, onBehalfOf, nonce, v, r, s)",
            "// or repayWithPermit",
            "// call asset.nonces(owner) for the nonce",
            "// deadline in the permit signature"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The permit signature is for the wrong nonce or deadline and the call reverts.",
          "The asset does not implement ERC-2612 permit and the function fails.",
          "The permit value is less than the amount and transferFrom fails."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Build the permit with the asset's EIP-712 domain and current nonce.",
          "Set a reasonable deadline and exact value.",
          "If permit fails, fall back to a normal approve + supply."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I supply or repay to Compound v3 with a permit signature?",
        "a": "Comet supports the ERC-2612 permit flow for the base asset in several markets: you sign an off-chain permit (owner, spender=Comet, value, deadline, nonce) and Comet's supplyWithPermit or repayWithPermit uses the signature to transfer the asset without a separate approve transaction. This saves a transaction; the signature must match the asset's domain and nonce and not be expired."
      },
      {
        "q": "Does permit work for every asset on Comet?",
        "a": "Only for assets that implement ERC-2612; check the asset's contract."
      },
      {
        "q": "Is the permit signature reusable?",
        "a": "No. The permit nonce increments after use, so the same signature is rejected if replayed in another transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html",
        "t": "Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?",
        "d": "A Yearn v3 withdraw defaults to max_loss 0 and reverts if any strategy loss would be realised, while redeem defaults to accepting up to…"
      },
      {
        "h": "/qa/crypto-stable-crvusd-llamma-soft-liquidation.html",
        "t": "How does crvUSD's LLAMMA soft liquidation keep its peg?",
        "d": "LLAMMA (Lending-Liquidating AMM Algorithm) replaces the sudden liquidation of a vault with a gradual conversion: when the collateral price…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-lltv-liquidation-loan-to-value",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "What is LLTV in a Morpho Blue market?",
    "shortQ": "Each Morpho Blue market is defined by its loan token, collateral token, oracle, LLTV and interest rate model. The LLTV (liquidation loan-to-value) is the maximum ratio of borrow value to collateral value before liquidation is allowed; markets commonly use values like 86%, 91.5%, 94.5%, 96.5% and 98%. The market's creator picks the LLTV from the allowed values; a higher LLTV means more leverage and a smaller buffer before liquidation.",
    "title": "Morpho Blue LLTV: Liquidation Loan-to-Value per Market | AutoCat",
    "desc": "Each Morpho Blue market is defined by its loan token, collateral token, oracle, LLTV and interest rate model.",
    "keywords": "crypto morpho blue lltv liquidation, defi · compound & morpho, what is lltv in a morpho blue market",
    "lede": "Morpho Blue is immutable and minimal: the market's id is a hash of its parameters, and liquidation uses the LLTV to check the position's health.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each Morpho Blue market is defined by its loan token, collateral token, oracle, LLTV and interest rate model."
      },
      {
        "b": "Most common cause.",
        "t": "Two markets with the same token pair but different LLTV are assumed to be the same market."
      },
      {
        "b": "The fix.",
        "t": "Check the market's LLTV and price oracle before supplying."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Morpho Blue is immutable and minimal: the market's id is a hash of its parameters, and liquidation uses the LLTV to check the position's health."
        ],
        "code": {
          "lines": [
            "marketParams = { loanToken, collateralToken, oracle, lltv, irm }",
            "marketId = keccak256(abi.encode(marketParams))",
            "// LLTV e.g. 86%, 91.5%, 94.5%, 96.5%, 98%",
            "// liquidatable when collateralValue * LLTV < borrowValue"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two markets with the same token pair but different LLTV are assumed to be the same market.",
          "The LLTV is confused with the vault's LTV limit.",
          "A chosen LLTV that isn't in the allowed set causes market creation to revert."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the market's LLTV and price oracle before supplying.",
          "Compare the same pair across markets to pick LLTV/oracle you trust.",
          "Keep a buffer from the LLTV."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is LLTV in a Morpho Blue market?",
        "a": "Each Morpho Blue market is defined by its loan token, collateral token, oracle, LLTV and interest rate model. The LLTV (liquidation loan-to-value) is the maximum ratio of borrow value to collateral value before liquidation is allowed; markets commonly use values like 86%, 91.5%, 94.5%, 96.5% and 98%. The market's creator picks the LLTV from the allowed values; a higher LLTV means more leverage and a smaller buffer before liquidation."
      },
      {
        "q": "Who chooses the LLTV?",
        "a": "The market creator at creation, from the protocol's allowed set."
      },
      {
        "q": "Can the LLTV be changed later?",
        "a": "No; Morpho Blue markets are immutable, so a different LLTV means a new market."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "What does Compound v3 INSUFFICIENT_SUPPLY mean?",
        "d": "Compound v3 INSUFFICIENT_SUPPLY means a withdraw, transfer or borrow would take more base asset than your supplied balance or the market…"
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-too-much-repay.html",
        "t": "Why does Compound v3 revert with TOO_MUCH_REPAY?",
        "d": "Compound v3 reverts with TOO_MUCH_REPAY when the repay amount exceeds the account's outstanding borrow balance of the base asset for that…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-utilization-idle-supply",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "Why is my Morpho Blue supply not earning yield?",
    "shortQ": "In Morpho Blue, supplied loan tokens only earn when they are borrowed. The utilization = totalBorrow / totalSupply; if nobody borrows, your supply sits idle and earns zero, and the borrow rate via the IRM may be at its base (often 0). Vaults (MetaMorpho) diversify across markets and may keep some liquidity idle for withdrawals, which also earns nothing. Check the market's utilization and IRM base rate before supplying directly.",
    "title": "Morpho Blue Utilization: Idle Supply Earns Nothing | AutoCat",
    "desc": "In Morpho Blue, supplied loan tokens only earn when they are borrowed. The utilization = totalBorrow / totalSupply; if nobody borrows, your supply sits idle and earns zero, and the borrow rate via…",
    "keywords": "crypto morpho blue utilization idle, defi · compound & morpho, why is my morpho blue supply not earning yield",
    "lede": "Morpho Blue markets are separate pools; interest is paid only by borrowers in that market. Vaults allocate deposits across many markets through a curator.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Morpho Blue, supplied loan tokens only earn when they are borrowed."
      },
      {
        "b": "Most common cause.",
        "t": "A depositor expects a positive rate at zero utilization."
      },
      {
        "b": "The fix.",
        "t": "Check utilization and the IRM base rate on Morpho's app."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Morpho Blue markets are separate pools; interest is paid only by borrowers in that market. Vaults allocate deposits across many markets through a curator."
        ],
        "code": {
          "lines": [
            "utilization = totalBorrowAssets / totalSupplyAssets",
            "// borrow rate from IRM (can be 0 at 0 utilization)",
            "// vault idle liquidity: no yield",
            "",
            "// check market utilization + IRM before supplying"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A depositor expects a positive rate at zero utilization.",
          "A vault's idle liquidity is assumed to earn the same rate.",
          "The market's previous rate is assumed current."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check utilization and the IRM base rate on Morpho's app.",
          "Use a curated vault for diversified allocation with idle-liquidity trade-offs.",
          "Compare direct markets with vaults."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is my Morpho Blue supply not earning yield?",
        "a": "In Morpho Blue, supplied loan tokens only earn when they are borrowed. The utilization = totalBorrow / totalSupply; if nobody borrows, your supply sits idle and earns zero, and the borrow rate via the IRM may be at its base (often 0). Vaults (MetaMorpho) diversify across markets and may keep some liquidity idle for withdrawals, which also earns nothing. Check the market's utilization and IRM base rate before supplying directly."
      },
      {
        "q": "What happens to idle supply?",
        "a": "It stays in the market and can be withdrawn; it earns no interest until borrowed."
      },
      {
        "q": "Do vaults have a fee?",
        "a": "Curated vaults typically charge a performance/management fee set by the curator."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      },
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-vault-curator-allocation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "What does a Morpho vault curator do?",
    "shortQ": "A Morpho vault (MetaMorpho) is an ERC-4626 vault that deposits your loan token into several Morpho Blue markets chosen by a curator. The curator sets supply caps per market, the vault's fee, and allocates funds; the vault's owner/governance can replace the curator. Your share balance grows with the interest from the markets; the curator's decisions (market choice, caps, oracle risk) determine your risk, not the Morpho core contract.",
    "title": "MetaMorpho Vault Curator: Caps, Allocation and Fee | AutoCat",
    "desc": "A Morpho vault (MetaMorpho) is an ERC-4626 vault that deposits your loan token into several Morpho Blue markets chosen by a curator.",
    "keywords": "crypto morpho blue vault curator, defi · compound & morpho, what does a morpho vault curator do",
    "lede": "MetaMorpho is a non-custodial vault layer: the curator only sets parameters within the vault's rules and cannot withdraw funds to themselves except the fees.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Morpho vault (MetaMorpho) is an ERC-4626 vault that deposits your loan token into several Morpho Blue markets chosen by a curator."
      },
      {
        "b": "Most common cause.",
        "t": "The vault is trusted to the Morpho core's risk assessment; market/oracle risk is the curator's choice."
      },
      {
        "b": "The fix.",
        "t": "Read the vault's markets, LLTVs, oracles and curator on Morpho's app."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "MetaMorpho is a non-custodial vault layer: the curator only sets parameters within the vault's rules and cannot withdraw funds to themselves except the fees."
        ],
        "code": {
          "lines": [
            "vault.deposit(assets, receiver) -> shares (ERC-4626)",
            "vault.supplyQueue() / withdrawQueue() markets",
            "// curator sets supplyCap per market, fee",
            "// timelocked fee changes"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The vault is trusted to the Morpho core's risk assessment; market/oracle risk is the curator's choice.",
          "The curator is expected to be a smart contract; it is a governance-controlled multisig/DAO.",
          "Vault share price is assumed to always be 1."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the vault's markets, LLTVs, oracles and curator on Morpho's app.",
          "Check the fee and curator identity.",
          "Compare vaults by risk-adjusted allocation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Morpho vault curator do?",
        "a": "A Morpho vault (MetaMorpho) is an ERC-4626 vault that deposits your loan token into several Morpho Blue markets chosen by a curator. The curator sets supply caps per market, the vault's fee, and allocates funds; the vault's owner/governance can replace the curator. Your share balance grows with the interest from the markets; the curator's decisions (market choice, caps, oracle risk) determine your risk, not the Morpho core contract."
      },
      {
        "q": "Can the curator steal deposits?",
        "a": "No, by the vault design the curator cannot move funds to arbitrary addresses; fees are fixed by parameters."
      },
      {
        "q": "What is the vault's liquidity risk?",
        "a": "If markets are fully utilized, withdrawals may wait for borrowers to repay or rely on idle liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-transfer-not-allowed-paused.html",
        "t": "Why does Compound v3 revert with TRANSFER_NOT_ALLOWED or PAUSED?",
        "d": "Compound v3's governor can pause specific actions on a Comet market, such as supply, transfer, borrow or withdraw, during an incident. When…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-health-factor-liquidation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How is health factor and liquidation checked in Morpho Blue?",
    "shortQ": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price). If the collateral price falls so that borrow exceeds collateral × LLTV, anyone can call liquidate(marketParams, borrower, seizedAssets, repaidShares, data) to repay part of the debt and receive collateral at a liquidation incentive factor (a bonus). There is no account-wide health factor across markets: each market position is checked separately.",
    "title": "Morpho Blue Health: Collateral times LLTV vs Borrow | AutoCat",
    "desc": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price).",
    "keywords": "crypto morpho blue health factor, defi · compound & morpho, how is health factor and liquidation checked in morpho blue",
    "lede": "Morpho Blue stores positions per market; the oracle price and LLTV define the position's health, and liquidation uses a liquidation incentive factor.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price)."
      },
      {
        "b": "Most common cause.",
        "t": "A user's position in another market is expected to protect this one; health is per market."
      },
      {
        "b": "The fix.",
        "t": "Monitor each market position separately."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Morpho Blue stores positions per market; the oracle price and LLTV define the position's health, and liquidation uses a liquidation incentive factor."
        ],
        "code": {
          "lines": [
            "healthy: collateral * price * LLTV >= borrow",
            "blue.liquidate(marketParams, borrower, seizedAssets, repaidShares, data)",
            "// incentive: borrower pays a bonus to liquidator (liquidation incentive factor)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A user's position in another market is expected to protect this one; health is per market.",
          "The oracle price used is a DEX spot price in some markets and may be manipulable.",
          "Full liquidation is assumed; the liquidator chooses a partial amount."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Monitor each market position separately.",
          "Check the market's oracle type (Chainlink, exchange rate, custom) and its risks.",
          "Borrowers keep a buffer so the LLTV isn't approached."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is health factor and liquidation checked in Morpho Blue?",
        "a": "A Morpho Blue position is healthy while collateral value × LLTV ≥ borrow value (using the market's oracle price). If the collateral price falls so that borrow exceeds collateral × LLTV, anyone can call liquidate(marketParams, borrower, seizedAssets, repaidShares, data) to repay part of the debt and receive collateral at a liquidation incentive factor (a bonus). There is no account-wide health factor across markets: each market position is checked separately."
      },
      {
        "q": "What is the liquidation incentive factor?",
        "a": "A multiplier that determines how much collateral the liquidator receives for repaying debt, typically a few percent bonus."
      },
      {
        "q": "Can the borrower be liquidated in one market because of a loss in another?",
        "a": "No. Each Morpho Blue market position is independent: a borrow in one market is secured only by collateral supplied to that same market."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      },
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-accrue-interest-timestamp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How does interest accrue in Morpho Blue?",
    "shortQ": "Morpho Blue accrues interest whenever a market is touched: accrueInterest computes the elapsed time since the last update, the borrow rate from the market's IRM at current utilization, and updates totalBorrowAssets and totalSupplyAssets (minus the fee to the protocol, if set) with a simple (non-compounded between calls) update. Views can simulate the accrued state; transactions call accrueInterest first.",
    "title": "Morpho Blue Interest Accrual: Timestamp and Borrow Rate Index | AutoCat",
    "desc": "Morpho Blue accrues interest whenever a market is touched: accrueInterest computes the elapsed time since the last update, the borrow rate from the market's IRM at current utilization, and updates…",
    "keywords": "crypto morpho blue accrue interest, defi · compound & morpho, how does interest accrue in morpho blue",
    "lede": "The market stores lastUpdate timestamp, totalBorrowAssets and totalSupplyAssets; interest = borrow * rate * dt, split between suppliers and protocol fee.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Morpho Blue accrues interest whenever a market is touched: accrueInterest computes the elapsed time since the last update, the borrow rate from the market's IRM at current utilization, and updates totalBorrowAssets and totalSupplyAssets (minus the fee to the protocol, if set) with a simple (non-compounded between calls) update."
      },
      {
        "b": "Most common cause.",
        "t": "Interest is expected to compound per block automatically; it accrues when the market is touched."
      },
      {
        "b": "The fix.",
        "t": "Read expected balances via Morpho's lens/views (includes simulated accrual)."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The market stores lastUpdate timestamp, totalBorrowAssets and totalSupplyAssets; interest = borrow * rate * dt, split between suppliers and protocol fee."
        ],
        "code": {
          "lines": [
            "dt = block.timestamp - market.lastUpdate",
            "interest = totalBorrowAssets * borrowRate * dt",
            "totalBorrowAssets += interest",
            "totalSupplyAssets += interest * (1 - fee)",
            "",
            "// views: expectedBorrowAssets / expectedSupplyAssets"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Interest is expected to compound per block automatically; it accrues when the market is touched.",
          "The fee is ignored in the supply growth calculation.",
          "Elapsed time is computed in blocks instead of seconds."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read expected balances via Morpho's lens/views (includes simulated accrual).",
          "Account for the fee when comparing supply rates.",
          "Understand that long gaps without interactions accrue the same simple rate over time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does interest accrue in Morpho Blue?",
        "a": "Morpho Blue accrues interest whenever a market is touched: accrueInterest computes the elapsed time since the last update, the borrow rate from the market's IRM at current utilization, and updates totalBorrowAssets and totalSupplyAssets (minus the fee to the protocol, if set) with a simple (non-compounded between calls) update. Views can simulate the accrued state; transactions call accrueInterest first."
      },
      {
        "q": "Is Morpho's interest simple or compounding?",
        "a": "Between accruals it is linear in time; each accrual capitalizes the interest into the totals."
      },
      {
        "q": "Who sets the fee?",
        "a": "The protocol fee is set by Morpho governance and taken from the interest."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "What does Compound v3 INSUFFICIENT_SUPPLY mean?",
        "d": "Compound v3 INSUFFICIENT_SUPPLY means a withdraw, transfer or borrow would take more base asset than your supplied balance or the market…"
      },
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-permissionless-market-creation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "Can anyone create a Morpho Blue market?",
    "shortQ": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM. The market has no owner and cannot be changed; its id is the hash of those parameters. This is powerful but means anyone can create a market with a malicious oracle or a weird token; risk lies with lenders who choose which markets/vaults to supply.",
    "title": "Morpho Blue Market Creation: Permissionless, Immutable Parameters | AutoCat",
    "desc": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM.",
    "keywords": "crypto morpho blue permissionless market, defi · compound & morpho, can anyone create a morpho blue market",
    "lede": "The core Morpho Blue contract is immutable with no governance over markets; market safety depends on the oracle and tokens chosen by the creator.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM."
      },
      {
        "b": "Most common cause.",
        "t": "A market created by anyone is assumed vetted by Morpho."
      },
      {
        "b": "The fix.",
        "t": "Supply only markets you have reviewed (oracle, tokens, LLTV, IRM)."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The core Morpho Blue contract is immutable with no governance over markets; market safety depends on the oracle and tokens chosen by the creator."
        ],
        "code": {
          "lines": [
            "function createMarket(MarketParams memory marketParams)",
            "// marketId = keccak256(abi.encode(marketParams))",
            "// no owner; parameters immutable",
            "// LLTV must be in the allowed set (e.g. 86%, 91.5%, ...)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A market created by anyone is assumed vetted by Morpho.",
          "The oracle contract is a custom one that can be manipulated.",
          "The creator is trusted to have an admin role; markets have no admin."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Supply only markets you have reviewed (oracle, tokens, LLTV, IRM).",
          "Prefly curated vaults for diversification.",
          "Check the oracle source and who controls it."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can anyone create a Morpho Blue market?",
        "a": "Yes: Morpho Blue's createMarket(marketParams) lets anyone deploy a market by specifying loan token, collateral token, oracle, LLTV and IRM. The market has no owner and cannot be changed; its id is the hash of those parameters. This is powerful but means anyone can create a market with a malicious oracle or a weird token; risk lies with lenders who choose which markets/vaults to supply."
      },
      {
        "q": "Does Morpho governance curate markets?",
        "a": "The core is permissionless; curation happens through vaults and risk curators."
      },
      {
        "q": "Can a market be paused?",
        "a": "Morpho Blue markets have no pause; immutability is a design goal."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-compound-v3-not-touched-account.html",
        "t": "What does Compound v3 NOT_TOUCHED mean?",
        "d": "NOT_TOUCHED is Comet's error when an action targets an account that has no tracked state in that market, such as an account that never…"
      },
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      }
    ]
  },
  {
    "slug": "crypto-morpho-blue-supply-collateral-withdraw",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How do supply, collateral and withdraw work in Morpho Blue?",
    "shortQ": "Morpho Blue has separate calls: supply (loan asset to earn), supplyCollateral (collateral for borrowing), borrow (loan asset against collateral in the same market), repay, withdraw (loan asset supply), withdrawCollateral (only if the position remains healthy). A position in a market is (supplyShares, borrowShares, collateral); supplying collateral does not earn interest, and borrowing requires collateral in that same market.",
    "title": "Morpho Blue: supply, supplyCollateral, borrow, withdrawCollateral | AutoCat",
    "desc": "Morpho Blue has separate calls: supply (loan asset to earn), supplyCollateral (collateral for borrowing), borrow (loan asset against collateral in the same market), repay, withdraw (loan asset…",
    "keywords": "crypto morpho blue supply collateral, defi · compound & morpho, how do supply, collateral and withdraw work in morpho blue",
    "lede": "Positions are per (user, market); the collateral is locked in the market contract and borrowing power is collateral × LLTV relative to borrow.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Morpho Blue has separate calls: supply (loan asset to earn), supplyCollateral (collateral for borrowing), borrow (loan asset against collateral in the same market), repay, withdraw (loan asset supply), withdrawCollateral (only if the position remains healthy)."
      },
      {
        "b": "Most common cause.",
        "t": "Supply is used for collateral and the assets start earning instead of being locked as collateral."
      },
      {
        "b": "The fix.",
        "t": "Use supplyCollateral for borrowing power and supply for yield."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Positions are per (user, market); the collateral is locked in the market contract and borrowing power is collateral × LLTV relative to borrow."
        ],
        "code": {
          "lines": [
            "blue.supply(marketParams, assets, shares, onBehalf, data)",
            "blue.supplyCollateral(marketParams, assets, onBehalf, data)",
            "blue.borrow(marketParams, assets, shares, onBehalf, receiver)",
            "blue.withdrawCollateral(marketParams, assets, onBehalf, receiver)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Supply is used for collateral and the assets start earning instead of being locked as collateral.",
          "Withdrawing collateral while borrow exceeds collateral × LLTV reverts.",
          "A user expects their collateral in one market to back a borrow in another."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use supplyCollateral for borrowing power and supply for yield.",
          "Repay before withdrawing collateral.",
          "Check the market ID matches for all calls."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do supply, collateral and withdraw work in Morpho Blue?",
        "a": "Morpho Blue has separate calls: supply (loan asset to earn), supplyCollateral (collateral for borrowing), borrow (loan asset against collateral in the same market), repay, withdraw (loan asset supply), withdrawCollateral (only if the position remains healthy). A position in a market is (supplyShares, borrowShares, collateral); supplying collateral does not earn interest, and borrowing requires collateral in that same market."
      },
      {
        "q": "Can I earn interest on collateral in Morpho Blue?",
        "a": "No; collateral in a market does not earn. You could supply it as loan asset in another market separately."
      },
      {
        "q": "What are shares vs assets?",
        "a": "Morpho uses share accounting: assets = shares × index, letting interest accrue via index growth."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      },
      {
        "h": "/qa/crypto-morpho-blue-vault-supply-cap.html",
        "t": "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
        "d": "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past…"
      }
    ]
  },
  {
    "slug": "crypto-spark-susds-savings-rate",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "What is the Sky Savings Rate (sUSDS) and how does it work?",
    "shortQ": "sUSDS is a savings token for USDS (Sky's stablecoin, formerly MakerDAO's DAI ecosystem). The Sky Savings Rate (SSR) is set by Sky governance and accrues to sUSDS holders through its ERC-4626 share price; you deposit USDS and receive sUSDS whose value grows at the SSR. It replaced the DAI Savings Rate (sDAI/DSR) in the Sky rebrand, and the rate can be changed by governance votes.",
    "title": "Sky Savings Rate: sUSDS ERC-4626 Savings Token | AutoCat",
    "desc": "sUSDS is a savings token for USDS (Sky's stablecoin, formerly MakerDAO's DAI ecosystem). The Sky Savings Rate (SSR) is set by Sky governance and accrues to sUSDS holders through its ERC-4626 share…",
    "keywords": "crypto spark susds savings rate, defi · compound & morpho, what is the sky savings rate (susds) and how does it work",
    "lede": "sUSDS is a yield-bearing vault: USDS is deposited and its share exchange rate increases with the SSR set by governance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "sUSDS is a savings token for USDS (Sky's stablecoin, formerly MakerDAO's DAI ecosystem)."
      },
      {
        "b": "Most common cause.",
        "t": "The SSR is assumed fixed; governance can change it."
      },
      {
        "b": "The fix.",
        "t": "Deposit USDS in sUSDS to earn the SSR; check the current rate on Sky's app."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "sUSDS is a yield-bearing vault: USDS is deposited and its share exchange rate increases with the SSR set by governance."
        ],
        "code": {
          "lines": [
            "USDS -> deposit into sUSDS -> shares",
            "sUSDS balance grows with SSR (chi)",
            "// redeem: sUSDS -> USDS + accrued",
            "",
            "// rate set by Sky governance (SSR)"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The SSR is assumed fixed; governance can change it.",
          "The user converts DAI to USDS and expects the old DSR contract; sUSDS is the new savings token.",
          "sUSDS is confused with a stablecoin; it is a yield token whose price in USDS grows."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Deposit USDS in sUSDS to earn the SSR; check the current rate on Sky's app.",
          "Convert DAI to USDS via the Sky migration if needed.",
          "Watch governance changes to the SSR."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Sky Savings Rate (sUSDS) and how does it work?",
        "a": "sUSDS is a savings token for USDS (Sky's stablecoin, formerly MakerDAO's DAI ecosystem). The Sky Savings Rate (SSR) is set by Sky governance and accrues to sUSDS holders through its ERC-4626 share price; you deposit USDS and receive sUSDS whose value grows at the SSR. It replaced the DAI Savings Rate (sDAI/DSR) in the Sky rebrand, and the rate can be changed by governance votes."
      },
      {
        "q": "Is sUSDS safe from depeg?",
        "a": "It is backed by USDS and Sky's reserves; if USDS depegs, sUSDS value in USD moves with it."
      },
      {
        "q": "Can the rate be zero?",
        "a": "Governance sets the SSR and has set it to zero or low values at times."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-borrow-supply-cap-exceeded.html",
        "t": "Why does Aave V3 revert with BORROW_CAP_EXCEEDED or SUPPLY_CAP_EXCEEDED?",
        "d": "Aave V3 sets a maximum supply and borrow amount for each reserve as a risk control. If your deposit or borrow would push the reserve above…"
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "What does Compound v3 INSUFFICIENT_SUPPLY mean?",
        "d": "Compound v3 INSUFFICIENT_SUPPLY means a withdraw, transfer or borrow would take more base asset than your supplied balance or the market…"
      }
    ]
  },
  {
    "slug": "crypto-euler-v2-evc-account-vault",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "What is Euler v2's EVC (Ethereum Vault Connector)?",
    "shortQ": "Euler v2 uses the Ethereum Vault Connector (EVC) to let a user's account across multiple Euler vaults act as one credit account: a vault can treat another vault's shares as collateral, enabling cross-vault borrowing. The EVC manages deferred health checks (checks on multiple accounts at the end of a call), account ownership and operator permissions, so a single transaction can borrow against collateral in several vaults.",
    "title": "Euler v2 EVC: Cross-Vault Collateral and Accounts | AutoCat",
    "desc": "Euler v2 uses the Ethereum Vault Connector (EVC) to let a user's account across multiple Euler vaults act as one credit account: a vault can treat another vault's shares as collateral, enabling…",
    "keywords": "crypto euler v2 evc account, defi · compound & morpho, what is euler v2's evc (ethereum vault connector)",
    "lede": "EVC is a singleton contract that coordinates calls to vaults and checks health after the batch; vaults are ERC-4626-like lending vaults.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Euler v2 uses the Ethereum Vault Connector (EVC) to let a user's account across multiple Euler vaults act as one credit account: a vault can treat another vault's shares as collateral, enabling cross-vault borrowing."
      },
      {
        "b": "Most common cause.",
        "t": "A user expects cross-vault borrowing without enabling the collateral vault through the EVC."
      },
      {
        "b": "The fix.",
        "t": "Use Euler's app to set up cross-vault collateral and check health."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "EVC is a singleton contract that coordinates calls to vaults and checks health after the batch; vaults are ERC-4626-like lending vaults."
        ],
        "code": {
          "lines": [
            "EVC.batch([...calls])",
            "// account owns vault shares; another vault accepts them as collateral",
            "// operator permissions via EVC",
            "// deferred liquidity/health checks at end of batch"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A user expects cross-vault borrowing without enabling the collateral vault through the EVC.",
          "The health check is assumed per vault; the EVC defers checks across accounts.",
          "Operator permissions are granted broadly and another address controls the account."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Euler's app to set up cross-vault collateral and check health.",
          "Grant operator permissions only for specific calls.",
          "Read the EVC and vault documentation before composing calls manually."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Euler v2's EVC (Ethereum Vault Connector)?",
        "a": "Euler v2 uses the Ethereum Vault Connector (EVC) to let a user's account across multiple Euler vaults act as one credit account: a vault can treat another vault's shares as collateral, enabling cross-vault borrowing. The EVC manages deferred health checks (checks on multiple accounts at the end of a call), account ownership and operator permissions, so a single transaction can borrow against collateral in several vaults."
      },
      {
        "q": "What is an eVault?",
        "a": "An Euler v2 lending vault that supports EVC integration and can accept other vault shares as collateral."
      },
      {
        "q": "Can a failed batch leave partial state?",
        "a": "No. The EVC batch is atomic: if any deferred health check fails at the end, the whole batch reverts and no partial state remains."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html",
        "t": "Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?",
        "d": "A Yearn v3 withdraw defaults to max_loss 0 and reverts if any strategy loss would be realised, while redeem defaults to accepting up to…"
      }
    ]
  },
  {
    "slug": "crypto-euler-v2-liquidation-health",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Compound & Morpho",
    "question": "How does liquidation work in Euler v2 vaults?",
    "shortQ": "In Euler v2, each vault defines its own risk parameters (LLTV, oracle, interest rates) for the collateral it accepts; a borrower's account health is checked across all vaults through the EVC. When the account becomes unhealthy (collateral value × LLTV below the debt), a liquidator repays the debt vault and seizes collateral shares from the collateral vault with a liquidation incentive. Liquidations can span multiple vaults because the EVC checks the whole account.",
    "title": "Euler v2 Liquidation: Vault Health, EVK and EVC Checks | AutoCat",
    "desc": "In Euler v2, each vault defines its own risk parameters (LLTV, oracle, interest rates) for the collateral it accepts; a borrower's account health is checked across all vaults through the EVC.",
    "keywords": "crypto euler v2 liquidation health, defi · compound & morpho, how does liquidation work in euler v2 vaults",
    "lede": "EVK (Euler Vault Kit) vaults enforce LTV and health; the EVC lets a liquidator seize collateral held in another vault for the same account.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In Euler v2, each vault defines its own risk parameters (LLTV, oracle, interest rates) for the collateral it accepts; a borrower's account health is checked across all vaults through the EVC."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidation is assumed to work per vault only; EVC enables cross-vault seizure."
      },
      {
        "b": "The fix.",
        "t": "Monitor health via Euler's app with EVC-account checks."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EVK (Euler Vault Kit) vaults enforce LTV and health; the EVC lets a liquidator seize collateral held in another vault for the same account."
        ],
        "code": {
          "lines": [
            "// account: debt in vault A, collateral shares in vault B",
            "// unhealthy: collateralValue * LLTV < debtValue",
            "// liquidate: repay debt, receive collateral shares + incentive",
            "",
            "// EVC checks all accounts at end of call"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidation is assumed to work per vault only; EVC enables cross-vault seizure.",
          "The LLTV used is the debt vault's collateral parameter and is not checked.",
          "The liquidator doesn't account for the incentive and sends too little repayment."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Monitor health via Euler's app with EVC-account checks.",
          "Check the collateral vault's LLTV and oracle.",
          "Liquidators should understand the EVC check ordering."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does liquidation work in Euler v2 vaults?",
        "a": "In Euler v2, each vault defines its own risk parameters (LLTV, oracle, interest rates) for the collateral it accepts; a borrower's account health is checked across all vaults through the EVC. When the account becomes unhealthy (collateral value × LLTV below the debt), a liquidator repays the debt vault and seizes collateral shares from the collateral vault with a liquidation incentive. Liquidations can span multiple vaults because the EVC checks the whole account."
      },
      {
        "q": "Do all Euler vaults share risk?",
        "a": "No; each vault has its own parameters and accepted collateral, though accounts can span vaults via EVC."
      },
      {
        "q": "Is there a protocol-wide backstop?",
        "a": "Euler v2's risk modules depend on the vault setup; check the specific vault's risk framework."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-compound-v3-comet-collateral-factor.html",
        "t": "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
        "d": "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is…"
      },
      {
        "h": "/qa/crypto-evmdev-compound-v3-insufficient-supply.html",
        "t": "What does Compound v3 INSUFFICIENT_SUPPLY mean?",
        "d": "Compound v3 INSUFFICIENT_SUPPLY means a withdraw, transfer or borrow would take more base asset than your supplied balance or the market…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-lp-position-tick-range",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does a Uniswap v3 LP position's tick range work?",
    "shortQ": "A Uniswap v3 liquidity position is defined by a price range [tickLower, tickUpper] and a liquidity amount. Prices are 1.0001^tick; the position earns fees only while the current price is inside the range. When the price leaves the range, the position becomes 100% of the less valuable asset and stops earning fees until the price returns. Narrower ranges concentrate liquidity (more fees when in range) but go out of range more often.",
    "title": "Uniswap v3 Position: tickLower, tickUpper and Active Range | AutoCat",
    "desc": "A Uniswap v3 liquidity position is defined by a price range [tickLower, tickUpper] and a liquidity amount.",
    "keywords": "crypto uniswap v3 lp position, defi · uniswap & curve, how does a uniswap v3 lp position's tick range work",
    "lede": "v3 represents liquidity over discrete ticks; a swap crosses ticks and activates or deactivates positions, and fees accrue per unit of liquidity while active.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A Uniswap v3 liquidity position is defined by a price range [tickLower, tickUpper] and a liquidity amount."
      },
      {
        "b": "Most common cause.",
        "t": "A narrow range is assumed to earn the displayed APR forever; it stops when out of range."
      },
      {
        "b": "The fix.",
        "t": "Choose the range based on expected price volatility and desired fee APR."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "v3 represents liquidity over discrete ticks; a swap crosses ticks and activates or deactivates positions, and fees accrue per unit of liquidity while active."
        ],
        "code": {
          "lines": [
            "price(tick) = 1.0001^tick",
            "position: tokenId, tickLower, tickUpper, liquidity",
            "// fee earning: tickLower <= currentTick < tickUpper",
            "// fee tiers: 100 (0.01%), 500 (0.05%), 3000 (0.3%), 10000 (1%)"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A narrow range is assumed to earn the displayed APR forever; it stops when out of range.",
          "The range is set in price units instead of ticks and the position is off by rounding.",
          "The position is expected to stay 50/50; it converts to one asset at the range edges."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose the range based on expected price volatility and desired fee APR.",
          "Monitor the position and rebalance if it goes out of range.",
          "Check tick spacing for the pool's fee tier."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Uniswap v3 LP position's tick range work?",
        "a": "A Uniswap v3 liquidity position is defined by a price range [tickLower, tickUpper] and a liquidity amount. Prices are 1.0001^tick; the position earns fees only while the current price is inside the range. When the price leaves the range, the position becomes 100% of the less valuable asset and stops earning fees until the price returns. Narrower ranges concentrate liquidity (more fees when in range) but go out of range more often."
      },
      {
        "q": "What happens when price exits my range?",
        "a": "Your position holds only one of the two assets and earns no fees until the price re-enters the range."
      },
      {
        "q": "Can I change a position's range?",
        "a": "You can decrease liquidity and collect, then mint a new position with a new range (or use a rebalancing tool)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
        "t": "What does 'UniswapV2: INSUFFICIENT_LIQUIDITY' mean?",
        "d": "UniswapV2 returned INSUFFICIENT_LIQUIDITY because the pair's liquidity supply would be zero or the operation requires reserves that do not…"
      },
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-collect-fees-nft",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How do I collect fees from a Uniswap v3 LP NFT?",
    "shortQ": "A v3 LP position is an ERC-721 NFT owned by your wallet, and fees accrue as tokensOwed0/tokensOwed1 and are withdrawn with NonfungiblePositionManager.collect(CollectParams) (or the app's Collect button); collecting fees does not remove your liquidity. To exit, first decreaseLiquidity(tokenId, liquidity) then collect the principal plus fees, which burns or empties the position. Anyone can call collect for the owner's benefit, but the tokens go to the owner/recipient you specify.",
    "title": "Uniswap v3 Collect Fees: collect() and Decrease Liquidity | AutoCat",
    "desc": "A v3 LP position is an ERC-721 NFT owned by your wallet, and fees accrue as tokensOwed0/tokensOwed1 and are withdrawn with NonfungiblePositionManager.collect(CollectParams) (or the app's Collect…",
    "keywords": "crypto uniswap v3 collect fees, defi · uniswap & curve, how do i collect fees from a uniswap v3 lp nft",
    "lede": "The position manager tracks fee growth per position; collect transfers owed fees (and principal if liquidity was decreased) to the recipient and resets the owed amounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A v3 LP position is an ERC-721 NFT owned by your wallet, and fees accrue as tokensOwed0/tokensOwed1 and are withdrawn with NonfungiblePositionManager.collect(CollectParams) (or the app's Collect button); collecting fees does not remove your liquidity."
      },
      {
        "b": "Most common cause.",
        "t": "Collect is expected to remove the position; it only withdraws fees."
      },
      {
        "b": "The fix.",
        "t": "Collect fees periodically, especially before rebalancing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The position manager tracks fee growth per position; collect transfers owed fees (and principal if liquidity was decreased) to the recipient and resets the owed amounts."
        ],
        "code": {
          "lines": [
            "npm.collect({ tokenId, recipient, amount0Max, amount1Max })",
            "npm.decreaseLiquidity({ tokenId, liquidity, amount0Min, amount1Min, deadline })",
            "// collect after decrease to withdraw principal + fees",
            "",
            "// app: Positions -> Collect fees / Remove liquidity"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Collect is expected to remove the position; it only withdraws fees.",
          "Decrease liquidity is called without a following collect and the principal stays in the manager.",
          "The recipient is set to the wrong address and fees go there."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Collect fees periodically, especially before rebalancing.",
          "Decrease then collect to close a position.",
          "Verify recipient and amounts in the app before signing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I collect fees from a Uniswap v3 LP NFT?",
        "a": "A v3 LP position is an ERC-721 NFT owned by your wallet, and fees accrue as tokensOwed0/tokensOwed1 and are withdrawn with NonfungiblePositionManager.collect(CollectParams) (or the app's Collect button); collecting fees does not remove your liquidity. To exit, first decreaseLiquidity(tokenId, liquidity) then collect the principal plus fees, which burns or empties the position. Anyone can call collect for the owner's benefit, but the tokens go to the owner/recipient you specify."
      },
      {
        "q": "Do fees auto-compound?",
        "a": "No; uncollected fees sit in the position manager and do not earn fees themselves."
      },
      {
        "q": "Can someone else collect my fees?",
        "a": "Anyone can call collect, but the recipient is specified by the owner (or goes to the owner by default); the caller cannot redirect to themselves."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "What do Uniswap V3 'AS' and 'LOK' revert codes mean?",
        "d": "In the Uniswap V3 pool, AS means amountSpecified was zero, so the swap has nothing to do. LOK means the reentrancy lock is active: a mint,…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-price-limit-exceeded.html",
        "t": "Why is my Uniswap V3 swap stopped by the price limit?",
        "d": "Uniswap V3 swaps stop when the pool price reaches sqrtPriceLimitX96 instead of reverting. The router sets that limit from your slippage…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-increase-liquidity-approval",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "Why do I need two approvals to add liquidity on Uniswap v3?",
    "shortQ": "Adding liquidity to a v3 pool requires depositing both tokens in the ratio set by the price range, so you approve both the token0 and token1 for the NonfungiblePositionManager (two approve transactions, or one via permit/Permit2). The exact amounts come from LiquidityAmounts.getAmountsForLiquidity for your range and current price; if one token isn't approved, mint reverts with a transfer failure (STF).",
    "title": "Uniswap v3 Add Liquidity: Token Approvals for Both Assets | AutoCat",
    "desc": "Adding liquidity to a v3 pool requires depositing both tokens in the ratio set by the price range, so you approve both the token0 and token1 for the NonfungiblePositionManager (two approve…",
    "keywords": "crypto uniswap v3 increase liquidity, defi · uniswap & curve, why do i need two approvals to add liquidity on uniswap v3",
    "lede": "The position manager pulls both tokens from your wallet during mint/increaseLiquidity, so the ERC-20 allowances must be in place for both.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Adding liquidity to a v3 pool requires depositing both tokens in the ratio set by the price range, so you approve both the token0 and token1 for the NonfungiblePositionManager (two approve transactions, or one via permit/Permit2)."
      },
      {
        "b": "Most common cause.",
        "t": "Only one token is approved and mint reverts (STF)."
      },
      {
        "b": "The fix.",
        "t": "Approve both tokens for the position manager before minting."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The position manager pulls both tokens from your wallet during mint/increaseLiquidity, so the ERC-20 allowances must be in place for both."
        ],
        "code": {
          "lines": [
            "token0.approve(NonfungiblePositionManager, amount0)",
            "token1.approve(NonfungiblePositionManager, amount1)",
            "npm.mint({ token0, token1, fee, tickLower, tickUpper, amount0Desired, amount1Desired, ... })"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only one token is approved and mint reverts (STF).",
          "The desired amounts are not in the pool's ratio and the excess is refunded or not used.",
          "Slippage minimums (amount0Min/amount1Min) are set to zero and the position is minted at a bad ratio."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Approve both tokens for the position manager before minting.",
          "Use the app which computes the token amounts.",
          "Set amountMin/max slippage tolerances rather than zero."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do I need two approvals to add liquidity on Uniswap v3?",
        "a": "Adding liquidity to a v3 pool requires depositing both tokens in the ratio set by the price range, so you approve both the token0 and token1 for the NonfungiblePositionManager (two approve transactions, or one via permit/Permit2). The exact amounts come from LiquidityAmounts.getAmountsForLiquidity for your range and current price; if one token isn't approved, mint reverts with a transfer failure (STF)."
      },
      {
        "q": "Can I add liquidity with only one token?",
        "a": "On v3 you must supply both in the pool ratio for the chosen range; the app computes the amounts."
      },
      {
        "q": "Are approvals per pool?",
        "a": "Approvals are per token to the position manager contract, shared across pools."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-v4-pool-not-found-hooks.html",
        "t": "Why can't I find or swap a Uniswap v4 pool, and what are hooks and the PoolManager?",
        "d": "Uniswap v4 keeps every pool inside one PoolManager contract and identifies a pool by its PoolKey (two currencies, fee, tick spacing and…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "What does Uniswap V3 'SPL' mean on a swap?",
        "d": "In a Uniswap V3 pool, SPL is the revert when sqrtPriceLimitX96 is invalid for the swap direction or too tight for the trade to execute.…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-fee-tiers-tick-spacing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "Which fee tiers and tick spacing does Uniswap v3 use?",
    "shortQ": "Uniswap v3 pools have fee tiers of 0.01% (100 = 1 bps), 0.05% (500), 0.30% (3000) and 1% (10000), each with a tick spacing (1, 10, 60, 200 respectively unless governance enabled more). The fee tier determines the swap fee and the granularity of LP ranges: lower-fee pools suit stable/correlated pairs, higher-fee pools suit volatile or long-tail assets. A token pair can have multiple pools (one per fee tier), and liquidity is not shared between them.",
    "title": "Uniswap v3 Fee Tiers: 0.01%, 0.05%, 0.30%, 1% and Tick Spacing | AutoCat",
    "desc": "Uniswap v3 pools have fee tiers of 0.01% (100 = 1 bps), 0.05% (500), 0.30% (3000) and 1% (10000), each with a tick spacing (1, 10, 60, 200 respectively unless governance enabled more).",
    "keywords": "crypto uniswap v3 fee tiers, defi · uniswap & curve, which fee tiers and tick spacing does uniswap v3 use",
    "lede": "The pool's fee and tickSpacing are fixed at pool creation; positions and swaps must use the exact fee tier pool.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Uniswap v3 pools have fee tiers of 0.01% (100 = 1 bps), 0.05% (500), 0.30% (3000) and 1% (10000), each with a tick spacing (1, 10, 60, 200 respectively unless governance enabled more)."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidity is added to one fee tier while swaps route through another and the position earns nothing."
      },
      {
        "b": "The fix.",
        "t": "Check which fee tier has the most volume/liquidity for your pair before providing liquidity."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The pool's fee and tickSpacing are fixed at pool creation; positions and swaps must use the exact fee tier pool."
        ],
        "code": {
          "lines": [
            "fee 100  -> tickSpacing 1   (0.01%)",
            "fee 500  -> tickSpacing 10  (0.05%)",
            "fee 3000 -> tickSpacing 60  (0.30%)",
            "fee 10000-> tickSpacing 200 (1.00%)",
            "",
            "// pool key includes fee; different tiers = different pools"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidity is added to one fee tier while swaps route through another and the position earns nothing.",
          "The fee value is confused with bps directly (3000 = 0.3%, not 30%).",
          "A pair is assumed to have only one pool."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check which fee tier has the most volume/liquidity for your pair before providing liquidity.",
          "Match fee tier to the pair type: stable pairs low fee, volatile higher.",
          "Use the app's pool selector to see all tiers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Which fee tiers and tick spacing does Uniswap v3 use?",
        "a": "Uniswap v3 pools have fee tiers of 0.01% (100 = 1 bps), 0.05% (500), 0.30% (3000) and 1% (10000), each with a tick spacing (1, 10, 60, 200 respectively unless governance enabled more). The fee tier determines the swap fee and the granularity of LP ranges: lower-fee pools suit stable/correlated pairs, higher-fee pools suit volatile or long-tail assets. A token pair can have multiple pools (one per fee tier), and liquidity is not shared between them."
      },
      {
        "q": "Can a new fee tier be added?",
        "a": "Uniswap governance can enable additional fee tiers in the factory."
      },
      {
        "q": "Does higher fee always mean more revenue for LPs?",
        "a": "Higher fees mean more per swap but usually less volume; net fee APR depends on volume."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-tick-out-of-bounds.html",
        "t": "Why does a Uniswap V3 mint fail with 'tick out of bounds'?",
        "d": "Uniswap V3 positions take a tickLower and tickUpper that must be within the global tick range and aligned to the pool's tick spacing. If a…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-locked-reentrancy.html",
        "t": "What does 'UniswapV2: LOCKED' mean?",
        "d": "Uniswap V2 pairs have a reentrancy lock that is set during swap, mint and burn. LOCKED means one of those functions was called while the…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-price-impact-liquidity-depth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "Why is Uniswap v3 price impact different for the same trade size?",
    "shortQ": "In v3 the price impact of a swap depends on the liquidity available in the ticks the trade crosses, not just pool TVL. Because LP liquidity is concentrated in ranges, a pool can have a lot of TVL parked far from the current price, so a large trade can still move the price a lot if the active range is thin; conversely a pool with concentrated near-price liquidity has low impact. Use the Quoter or the app's price impact estimate to know the real impact.",
    "title": "Uniswap v3 Price Impact: Liquidity Within the Tick Range | AutoCat",
    "desc": "In v3 the price impact of a swap depends on the liquidity available in the ticks the trade crosses, not just pool TVL.",
    "keywords": "crypto uniswap v3 price impact, defi · uniswap & curve, why is uniswap v3 price impact different for the same trade size",
    "lede": "v3 swaps move sqrtPrice through ticks, consuming liquidity L at each tick; impact is determined by the active liquidity and the amounts crossing ticks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In v3 the price impact of a swap depends on the liquidity available in the ticks the trade crosses, not just pool TVL."
      },
      {
        "b": "Most common cause.",
        "t": "TVL is used as a proxy for depth and the trade impact is underestimated."
      },
      {
        "b": "The fix.",
        "t": "Check the app's price impact and use a Quoter for exact quotes."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "v3 swaps move sqrtPrice through ticks, consuming liquidity L at each tick; impact is determined by the active liquidity and the amounts crossing ticks."
        ],
        "code": {
          "lines": [
            "// v3 swap: price moves according to active liquidity L",
            "// thin active liquidity -> bigger impact",
            "// Quoter / QuoterV2 simulate the exact impact",
            "// app shows price impact % before swap"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "TVL is used as a proxy for depth and the trade impact is underestimated.",
          "The price impact is assumed linear in trade size; it grows as liquidity changes across ticks.",
          "Slippage tolerance is set to 0.5% and a volatile market causes a revert."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the app's price impact and use a Quoter for exact quotes.",
          "Split large trades or use a router that splits across pools.",
          "Set slippage to a realistic value for the pair's volatility."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is Uniswap v3 price impact different for the same trade size?",
        "a": "In v3 the price impact of a swap depends on the liquidity available in the ticks the trade crosses, not just pool TVL. Because LP liquidity is concentrated in ranges, a pool can have a lot of TVL parked far from the current price, so a large trade can still move the price a lot if the active range is thin; conversely a pool with concentrated near-price liquidity has low impact. Use the Quoter or the app's price impact estimate to know the real impact."
      },
      {
        "q": "Is price impact the same as slippage?",
        "a": "Price impact is the price movement caused by your trade; slippage is the difference between expected and executed price, including impact and other trades."
      },
      {
        "q": "Why does the quoted price change each second?",
        "a": "The pool state and price change with other traders and arbitrage; quotes are snapshots."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-v4-pool-not-found-hooks.html",
        "t": "Why can't I find or swap a Uniswap v4 pool, and what are hooks and the PoolManager?",
        "d": "Uniswap v4 keeps every pool inside one PoolManager contract and identifies a pool by its PoolKey (two currencies, fee, tick spacing and…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?",
        "d": "The V2 pair checks that after a swap the adjusted reserves still satisfy the constant product invariant. A fee-on-transfer token delivers…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-concentrated-impermanent-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "Is impermanent loss higher for concentrated liquidity on Uniswap v3?",
    "shortQ": "Yes, generally: concentrating liquidity in a narrow range multiplies fee earnings while in range, but it also increases the effective leverage of the position, so impermanent loss (divergence loss) relative to holding is amplified when the price moves within or beyond the range. The trade-off: narrow ranges need active management and can suffer larger divergence loss, while wide ranges earn less but behave more like v2. Total returns depend on fees earned vs divergence.",
    "title": "Uniswap v3 Concentrated Liquidity: Higher Fee vs Higher IL | AutoCat",
    "desc": "Yes, generally: concentrating liquidity in a narrow range multiplies fee earnings while in range, but it also increases the effective leverage of the position, so impermanent loss (divergence loss)…",
    "keywords": "crypto uniswap v3 concentrated impermanent, defi · uniswap & curve, is impermanent loss higher for concentrated liquidity on uniswap v3",
    "lede": "In v3 the position's asset composition changes faster with price inside a narrow range; the loss relative to holding is a function of the range and the price path.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yes, generally: concentrating liquidity in a narrow range multiplies fee earnings while in range, but it also increases the effective leverage of the position, so impermanent loss (divergence loss) relative to holding is amplified when the price moves within or beyond the range."
      },
      {
        "b": "Most common cause.",
        "t": "A high fee APR is taken as net profit without counting divergence loss."
      },
      {
        "b": "The fix.",
        "t": "Compare fee APR with estimated divergence loss for the range."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "In v3 the position's asset composition changes faster with price inside a narrow range; the loss relative to holding is a function of the range and the price path."
        ],
        "code": {
          "lines": [
            "// narrow range -> higher fee APR in range, higher divergence",
            "// out of range -> 100% one asset",
            "// compare: fee APR vs impermanent loss for the range"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A high fee APR is taken as net profit without counting divergence loss.",
          "The LP assumes the position stays in range and doesn't plan rebalancing.",
          "v3 IL is treated as identical to v2 IL for the same price move."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare fee APR with estimated divergence loss for the range.",
          "Use wider ranges for less active management and lower divergence.",
          "Backtest the range against recent price volatility."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is impermanent loss higher for concentrated liquidity on Uniswap v3?",
        "a": "Yes, generally: concentrating liquidity in a narrow range multiplies fee earnings while in range, but it also increases the effective leverage of the position, so impermanent loss (divergence loss) relative to holding is amplified when the price moves within or beyond the range. The trade-off: narrow ranges need active management and can suffer larger divergence loss, while wide ranges earn less but behave more like v2. Total returns depend on fees earned vs divergence."
      },
      {
        "q": "What is impermanent loss?",
        "a": "The difference between the value of the LP position versus simply holding the two assets; it becomes permanent when you withdraw at a different price."
      },
      {
        "q": "Do narrow ranges always lose?",
        "a": "No; if price oscillates within the range, fees can outweigh divergence. It depends on volume and volatility."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-v3-stf-transfer-from-failed.html",
        "t": "Why does a Uniswap V3 swap revert with 'TransferHelper: TRANSFER_FROM_FAILED' or 'STF'?",
        "d": "STF means the router's safe transfer from failed, so the router could not pull the input token from your wallet: the allowance is too small…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
        "t": "What does 'UniswapV2: INSUFFICIENT_LIQUIDITY' mean?",
        "d": "UniswapV2 returned INSUFFICIENT_LIQUIDITY because the pair's liquidity supply would be zero or the operation requires reserves that do not…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-position-manager-tokenid",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "What is the tokenId of a Uniswap v3 LP position and how do I find it?",
    "shortQ": "Every v3 liquidity position is an NFT minted by the NonfungiblePositionManager; the tokenId identifies the position (for example 123456) and is owned by your address. You can find your tokenIds from the app's Positions page, from your wallet's NFT list, or by querying the manager's balanceOf/ tokenOfOwnerByIndex, and read its details with positions(tokenId) (token0, token1, fee, tickLower, tickUpper, liquidity, feeGrowthInside, tokensOwed).",
    "title": "Uniswap v3 NFT Position: tokenId, Owner and Position Data | AutoCat",
    "desc": "Every v3 liquidity position is an NFT minted by the NonfungiblePositionManager; the tokenId identifies the position (for example 123456) and is owned by your address.",
    "keywords": "crypto uniswap v3 position manager, defi · uniswap & curve, what is the tokenid of a uniswap v3 lp position and how do i find it",
    "lede": "The position manager is ERC-721 and ERC-721Enumerable; the position data is stored per tokenId.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Every v3 liquidity position is an NFT minted by the NonfungiblePositionManager; the tokenId identifies the position (for example 123456) and is owned by your address."
      },
      {
        "b": "Most common cause.",
        "t": "The tokenId is confused with the pool address or the transaction hash."
      },
      {
        "b": "The fix.",
        "t": "Use the app's Positions page or the wallet's NFT list to find tokenIds."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The position manager is ERC-721 and ERC-721Enumerable; the position data is stored per tokenId."
        ],
        "code": {
          "lines": [
            "npm.balanceOf(owner) -> number of positions",
            "npm.tokenOfOwnerByIndex(owner, i) -> tokenId",
            "npm.positions(tokenId) -> {token0, token1, fee, tickLower, tickUpper, liquidity, ...}"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tokenId is confused with the pool address or the transaction hash.",
          "A position sent to another wallet's NFT address is managed by that wallet (the owner controls it).",
          "The position is assumed to exist on another chain with the same tokenId."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the app's Positions page or the wallet's NFT list to find tokenIds.",
          "Query positions(tokenId) from the manager address on the correct chain.",
          "Be careful sending LP NFTs; ownership controls the position."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the tokenId of a Uniswap v3 LP position and how do I find it?",
        "a": "Every v3 liquidity position is an NFT minted by the NonfungiblePositionManager; the tokenId identifies the position (for example 123456) and is owned by your address. You can find your tokenIds from the app's Positions page, from your wallet's NFT list, or by querying the manager's balanceOf/ tokenOfOwnerByIndex, and read its details with positions(tokenId) (token0, token1, fee, tickLower, tickUpper, liquidity, feeGrowthInside, tokensOwed)."
      },
      {
        "q": "Can I transfer an LP position?",
        "a": "Yes, the NFT is transferable; the new owner controls the liquidity and fees."
      },
      {
        "q": "Is the tokenId the same across chains?",
        "a": "No, tokenIds are per position manager deployment on each chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      },
      {
        "h": "/qa/crypto-uniswapv2router-expired-deadline.html",
        "t": "Why does Uniswap say “UniswapV2Router: EXPIRED”?",
        "d": "The swap's deadline timestamp passed before the transaction was mined"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v4-singleton-poolmanager",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does Uniswap v4's singleton PoolManager differ from v3?",
    "shortQ": "Instead of deploying a separate contract per pool (v3), Uniswap v4 has one PoolManager contract holding all pools' state. A pool is identified by a PoolKey (currency0, currency1, fee, tickSpacing, hooks) and its id is a hash of that key. The singleton design lowers pool creation and multi-pool swap gas and enables flash accounting (transient balances settled at the end of a call) and hooks. Swap callers must settle their currency debts to the PoolManager.",
    "title": "Uniswap v4 Singleton: PoolManager, PoolKey and Lower Gas | AutoCat",
    "desc": "Instead of deploying a separate contract per pool (v3), Uniswap v4 has one PoolManager contract holding all pools' state.",
    "keywords": "crypto uniswap v4 singleton poolmanager, defi · uniswap & curve, how does uniswap v4's singleton poolmanager differ from v3",
    "lede": "v4 stores pools in a single contract and uses transient accounting: swaps update deltas, and the caller settles or takes currencies before the lock ends.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Instead of deploying a separate contract per pool (v3), Uniswap v4 has one PoolManager contract holding all pools' state."
      },
      {
        "b": "Most common cause.",
        "t": "A v3-style per-pool address is expected; v4 pools live in the PoolManager."
      },
      {
        "b": "The fix.",
        "t": "Use the v4 SDK or Universal Router to build swap calls."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "v4 stores pools in a single contract and uses transient accounting: swaps update deltas, and the caller settles or takes currencies before the lock ends."
        ],
        "code": {
          "lines": [
            "PoolKey { currency0, currency1, fee, tickSpacing, hooks }",
            "poolId = keccak256(abi.encode(poolKey))",
            "poolManager.initialize(poolKey, sqrtPriceX96)",
            "poolManager.swap(poolKey, params, hookData)",
            "",
            "// settle/take to balance deltas"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A v3-style per-pool address is expected; v4 pools live in the PoolManager.",
          "The hooks address is set to zero and the pool works but without hooks; a nonzero hook must be enabled in the pool's flags.",
          "A swap is sent without settling the owed currency and the transaction reverts."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the v4 SDK or Universal Router to build swap calls.",
          "Check the PoolKey including the hooks address and tickSpacing.",
          "Understand settle/take (or use Permit2 sync/settle) when writing custom routers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Uniswap v4's singleton PoolManager differ from v3?",
        "a": "Instead of deploying a separate contract per pool (v3), Uniswap v4 has one PoolManager contract holding all pools' state. A pool is identified by a PoolKey (currency0, currency1, fee, tickSpacing, hooks) and its id is a hash of that key. The singleton design lowers pool creation and multi-pool swap gas and enables flash accounting (transient balances settled at the end of a call) and hooks. Swap callers must settle their currency debts to the PoolManager."
      },
      {
        "q": "Is v4 live on Ethereum mainnet?",
        "a": "Yes, Uniswap v4 launched on mainnet in early 2025 alongside v3 and v2."
      },
      {
        "q": "Do v4 pools have separate contracts?",
        "a": "No. All v4 pools share the single PoolManager contract; a pool is only a PoolKey and an id inside that one contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "What does Uniswap V3 'SPL' mean on a swap?",
        "d": "In a Uniswap V3 pool, SPL is the revert when sqrtPriceLimitX96 is invalid for the swap direction or too tight for the trade to execute.…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v4-hooks-before-swap-after-swap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "What can Uniswap v4 hooks do in a swap?",
    "shortQ": "Hooks are contracts attached to a v4 pool via the hooks address in its PoolKey. They can implement callbacks before and after key actions (before/after initialize, add/remove liquidity, swap, donate) and set permissions in the pool's flags. A beforeSwap hook can change the swap fee (dynamic fee pools), return a delta to charge a custom fee on the input/output, or abort; afterSwap can react to the result. This enables custom AMM logic (TWAMM, limit orders, fee rebates) without forking the core.",
    "title": "Uniswap v4 Hooks: beforeSwap, afterSwap and Permissions | AutoCat",
    "desc": "Hooks are contracts attached to a v4 pool via the hooks address in its PoolKey. They can implement callbacks before and after key actions (before/after initialize, add/remove liquidity, swap, donate)…",
    "keywords": "crypto uniswap v4 hooks before, defi · uniswap & curve, what can uniswap v4 hooks do in a swap",
    "lede": "The PoolManager calls the hook contract at defined points; hook permissions are encoded in the address's lowest bits and validated at pool initialization.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Hooks are contracts attached to a v4 pool via the hooks address in its PoolKey."
      },
      {
        "b": "Most common cause.",
        "t": "A hook address without the right permission bits makes initialize revert."
      },
      {
        "b": "The fix.",
        "t": "Read the hook contract's code/permissions before using a v4 pool."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The PoolManager calls the hook contract at defined points; hook permissions are encoded in the address's lowest bits and validated at pool initialization."
        ],
        "code": {
          "lines": [
            "// hook callbacks",
            "beforeInitialize / afterInitialize",
            "beforeSwap / afterSwap / afterDonate",
            "beforeAddLiquidity / afterAddLiquidity ...",
            "",
            "// dynamic fee: beforeSwap returns an override fee (with flag)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A hook address without the right permission bits makes initialize revert.",
          "A hook is assumed safe because it's part of Uniswap; hooks can be arbitrary code with fees.",
          "A swapping user ignores a dynamic fee changing between quotes and execution."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the hook contract's code/permissions before using a v4 pool.",
          "Use the app/SDK to quote pools including hook fees.",
          "Set slippage accounting for dynamic fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "What can Uniswap v4 hooks do in a swap?",
        "a": "Hooks are contracts attached to a v4 pool via the hooks address in its PoolKey. They can implement callbacks before and after key actions (before/after initialize, add/remove liquidity, swap, donate) and set permissions in the pool's flags. A beforeSwap hook can change the swap fee (dynamic fee pools), return a delta to charge a custom fee on the input/output, or abort; afterSwap can react to the result. This enables custom AMM logic (TWAMM, limit orders, fee rebates) without forking the core."
      },
      {
        "q": "Can a hook take my funds?",
        "a": "A malicious hook can charge fees up to limits set by the PoolManager, but cannot take more than the swap deltas allow; review the hook."
      },
      {
        "q": "What is a dynamic fee pool?",
        "a": "A pool whose swap fee is set by its hook at swap time (within the protocol's max fee)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      },
      {
        "h": "/qa/crypto-uniswap-v4-pool-not-found-hooks.html",
        "t": "Why can't I find or swap a Uniswap v4 pool, and what are hooks and the PoolManager?",
        "d": "Uniswap v4 keeps every pool inside one PoolManager contract and identifies a pool by its PoolKey (two currencies, fee, tick spacing and…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v4-flash-accounting-settle-take",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "What is flash accounting and how do I settle a v4 swap?",
    "shortQ": "v4 uses flash accounting: interactions happen inside PoolManager.unlock(callback). Inside the callback you call swap/modifyLiquidity, which register currency deltas (what you owe or are owed) as transient storage; before the unlock ends, all deltas must be zero, so you settle what you owe (settle/sync or settle with Permit2) and take what you are owed (take(currency, to, amount)). If any delta remains nonzero at the end of unlock, the call reverts.",
    "title": "Uniswap v4 Flash Accounting: unlock, settle and take | AutoCat",
    "desc": "v4 uses flash accounting: interactions happen inside PoolManager.unlock(callback). Inside the callback you call swap/modifyLiquidity, which register currency deltas (what you owe or are owed) as…",
    "keywords": "crypto uniswap v4 flash accounting, defi · uniswap & curve, what is flash accounting and how do i settle a v4 swap",
    "lede": "Transient storage lets v4 track obligations within one transaction and only transfer tokens at settlement; unlock enforces the zero-delta invariant.",
    "short": [
      {
        "b": "The short answer.",
        "t": "v4 uses flash accounting: interactions happen inside PoolManager.unlock(callback)."
      },
      {
        "b": "Most common cause.",
        "t": "Tokens are sent to the PoolManager before the swap is priced and the accounting mismatches."
      },
      {
        "b": "The fix.",
        "t": "Let the v4 SDK/Universal Router handle the callback and settlement."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Transient storage lets v4 track obligations within one transaction and only transfer tokens at settlement; unlock enforces the zero-delta invariant."
        ],
        "code": {
          "lines": [
            "poolManager.unlock(data) -> unlockCallback(data)",
            "poolManager.swap(key, params, hookData)",
            "poolManager.settle() / sync(currency) + transfer",
            "poolManager.take(currency, recipient, amount)",
            "// end: all deltas must be zero"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Tokens are sent to the PoolManager before the swap is priced and the accounting mismatches.",
          "The callback ends with a positive delta (owes currency) and the unlock reverts.",
          "Native ETH settlement uses the zero address currency instead of address(0) handling."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Let the v4 SDK/Universal Router handle the callback and settlement.",
          "For custom integrations, settle via sync + transfer or Permit2 and take the output.",
          "Check deltas before the callback returns."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is flash accounting and how do I settle a v4 swap?",
        "a": "v4 uses flash accounting: interactions happen inside PoolManager.unlock(callback). Inside the callback you call swap/modifyLiquidity, which register currency deltas (what you owe or are owed) as transient storage; before the unlock ends, all deltas must be zero, so you settle what you owe (settle/sync or settle with Permit2) and take what you are owed (take(currency, to, amount)). If any delta remains nonzero at the end of unlock, the call reverts."
      },
      {
        "q": "What is sync used for?",
        "a": "sync records the PoolManager's current balance of a currency so a following transfer is credited as settlement."
      },
      {
        "q": "Can I use flash accounting for a flash loan?",
        "a": "Yes; unlock with a callback lets you take currencies temporarily as long as the deltas are settled before unlock ends."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
        "t": "What is JIT (just-in-time) liquidity on Uniswap V3?",
        "d": "Just-in-time liquidity is a strategy where a liquidity provider adds concentrated liquidity in the same block just before a large swap and…"
      },
      {
        "h": "/qa/crypto-staking-curve-gauge-crv-boost.html",
        "t": "How does Curve gauge voting work, and how does locking CRV boost LP rewards?",
        "d": "Liquidity providers stake their Curve LP tokens in a gauge to earn CRV; the gauge's emission rate is set by gauge weight votes, and users…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v4-dynamic-fee-pool",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does a dynamic fee pool work in Uniswap v4?",
    "shortQ": "In a v4 dynamic fee pool, the swap fee is not fixed in the PoolKey (the fee field is set to the dynamic flag, 0x800000) but is returned by the pool's hook at swap time through the beforeSwap callback. The hook can set fees based on volatility, time or other conditions, within the PoolManager's maximum fee limit (1%). Quoters and routers must account for the hook's fee when quoting and setting slippage.",
    "title": "Uniswap v4 Dynamic Fee Pools: Hook-Controlled Swap Fees | AutoCat",
    "desc": "In a v4 dynamic fee pool, the swap fee is not fixed in the PoolKey (the fee field is set to the dynamic flag, 0x800000) but is returned by the pool's hook at swap time through the beforeSwap callback.",
    "keywords": "crypto uniswap v4 dynamic fee, defi · uniswap & curve, how does a dynamic fee pool work in uniswap v4",
    "lede": "The dynamic fee flag tells the PoolManager to ask the hook for the fee; the hook's returned override fee replaces the static fee for that swap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In a v4 dynamic fee pool, the swap fee is not fixed in the PoolKey (the fee field is set to the dynamic flag, 0x800000) but is returned by the pool's hook at swap time through the beforeSwap callback."
      },
      {
        "b": "Most common cause.",
        "t": "The fee is assumed to be the PoolKey fee and the quote is off."
      },
      {
        "b": "The fix.",
        "t": "Use the v4 Quoter/SDK which calls the hook for the fee."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The dynamic fee flag tells the PoolManager to ask the hook for the fee; the hook's returned override fee replaces the static fee for that swap."
        ],
        "code": {
          "lines": [
            "PoolKey.fee = 0x800000 (DYNAMIC_FEE_FLAG)",
            "beforeSwap(...) returns (selector, BeforeSwapDelta, uint24 feeOverride)",
            "// max fee cap enforced by PoolManager"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee is assumed to be the PoolKey fee and the quote is off.",
          "A hook returns a fee above the max and the swap reverts.",
          "A dynamic fee pool is used with a router that doesn't support hooks."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the v4 Quoter/SDK which calls the hook for the fee.",
          "Add slippage tolerance for fee changes.",
          "Read the hook's fee logic if you trade large sizes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a dynamic fee pool work in Uniswap v4?",
        "a": "In a v4 dynamic fee pool, the swap fee is not fixed in the PoolKey (the fee field is set to the dynamic flag, 0x800000) but is returned by the pool's hook at swap time through the beforeSwap callback. The hook can set fees based on volatility, time or other conditions, within the PoolManager's maximum fee limit (1%). Quoters and routers must account for the hook's fee when quoting and setting slippage."
      },
      {
        "q": "Is the dynamic fee always higher?",
        "a": "It can be higher or lower at different times depending on the hook's logic."
      },
      {
        "q": "Can I provide liquidity to a dynamic-fee pool?",
        "a": "Yes, but your fee income varies with the hook's fee schedule."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Why does Uniswap say 'Insufficient liquidity for this trade'?",
        "d": "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v4-erc6909-claims",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "What are ERC-6909 claims in Uniswap v4?",
    "shortQ": "Uniswap v4's PoolManager can keep currency balances internally as ERC-6909 claims rather than transferring to wallets: when you take output, you can choose to receive ERC-6909 tokens representing your claim on that currency inside the PoolManager. Those claims can be used to settle future deltas (saving transfers and gas) or withdrawn to the actual currency. They follow ERC-6909 (multi-token) with the PoolManager as the token contract.",
    "title": "Uniswap v4 ERC-6909 Claims: Internal Token Balances | AutoCat",
    "desc": "Uniswap v4's PoolManager can keep currency balances internally as ERC-6909 claims rather than transferring to wallets: when you take output, you can choose to receive ERC-6909 tokens representing…",
    "keywords": "crypto uniswap v4 erc6909 claims, defi · uniswap & curve, what are erc-6909 claims in uniswap v4",
    "lede": "ERC-6909 claims are internal accounting tokens; the PoolManager records balances per (owner, currency) and lets the owner withdraw or spend them in later operations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Uniswap v4's PoolManager can keep currency balances internally as ERC-6909 claims rather than transferring to wallets: when you take output, you can choose to receive ERC-6909 tokens representing your claim on that currency inside the PoolManager."
      },
      {
        "b": "Most common cause.",
        "t": "ERC-6909 claims are expected to be withdrawable to a wallet directly; use burn/withdraw."
      },
      {
        "b": "The fix.",
        "t": "Use claims if you trade often to save transfer gas."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "ERC-6909 claims are internal accounting tokens; the PoolManager records balances per (owner, currency) and lets the owner withdraw or spend them in later operations."
        ],
        "code": {
          "lines": [
            "poolManager.take(currency, to, amount)        // sends the ERC-20",
            "poolManager.mint(address(0), currency, amount, to) // ERC-6909 claim",
            "// claims usable for settle in later swaps",
            "// burn/withdraw to retrieve the ERC-20"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "ERC-6909 claims are expected to be withdrawable to a wallet directly; use burn/withdraw.",
          "Claims are assumed to be transferable and usable outside v4; they are PoolManager-internal.",
          "The claim token address is confused with the underlying ERC-20."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use claims if you trade often to save transfer gas.",
          "Withdraw claims when you need the currency in your wallet.",
          "Track both wallet balances and PoolManager claims."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are ERC-6909 claims in Uniswap v4?",
        "a": "Uniswap v4's PoolManager can keep currency balances internally as ERC-6909 claims rather than transferring to wallets: when you take output, you can choose to receive ERC-6909 tokens representing your claim on that currency inside the PoolManager. Those claims can be used to settle future deltas (saving transfers and gas) or withdrawn to the actual currency. They follow ERC-6909 (multi-token) with the PoolManager as the token contract."
      },
      {
        "q": "Who holds the underlying currency of ERC-6909 claims?",
        "a": "The PoolManager contract holds it; the claims are its internal ledger."
      },
      {
        "q": "Can I use claims as collateral elsewhere?",
        "a": "Only if another protocol accepts PoolManager's ERC-6909 claims (rare); otherwise withdraw first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-price-limit-exceeded.html",
        "t": "Why is my Uniswap V3 swap stopped by the price limit?",
        "d": "Uniswap V3 swaps stop when the pool price reaches sqrtPriceLimitX96 instead of reverting. The router sets that limit from your slippage…"
      },
      {
        "h": "/qa/crypto-staking-curve-gauge-crv-boost.html",
        "t": "How does Curve gauge voting work, and how does locking CRV boost LP rewards?",
        "d": "Liquidity providers stake their Curve LP tokens in a gauge to earn CRV; the gauge's emission rate is set by gauge weight votes, and users…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v4-native-eth-currency0",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does Uniswap v4 handle native ETH instead of WETH?",
    "shortQ": "In v4, native ETH is represented as the currency address(0) and is always currency0 (the pools sort currencies by address, and zero is the lowest). Pools can pair native ETH directly with a token without WETH; settlement sends ETH to the PoolManager and take sends ETH out. Routers like Universal Router accept a special ETH sentinel (ActionConstants.MSG_SENDER) or payable wrappers, and the SDK handles wrapping only when a pool uses WETH (address with lower sorting depends on the pair).",
    "title": "Uniswap v4 Native ETH: currency0 = address(0), No Wrapping | AutoCat",
    "desc": "In v4, native ETH is represented as the currency address(0) and is always currency0 (the pools sort currencies by address, and zero is the lowest).",
    "keywords": "crypto uniswap v4 native eth, defi · uniswap & curve, how does uniswap v4 handle native eth instead of weth",
    "lede": "v4 treats native currency as address(0); the PoolManager holds and transfers ETH with payable calls, so routers must mark the pool's ETH side correctly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In v4, native ETH is represented as the currency address(0) and is always currency0 (the pools sort currencies by address, and zero is the lowest)."
      },
      {
        "b": "Most common cause.",
        "t": "A WETH pool is expected to swap native ETH directly; the pool currency is WETH's address, not zero."
      },
      {
        "b": "The fix.",
        "t": "Check the pool's currency0/currency1 addresses to see whether it uses native ETH or WETH."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "v4 treats native currency as address(0); the PoolManager holds and transfers ETH with payable calls, so routers must mark the pool's ETH side correctly."
        ],
        "code": {
          "lines": [
            "Currency.wrap(address(0)) // native ETH",
            "// currency0 = ETH because address(0) sorts first",
            "// settle: poolManager.settle{value: amount}()",
            "// take: poolManager.take(ETH, to, amount)"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A WETH pool is expected to swap native ETH directly; the pool currency is WETH's address, not zero.",
          "The router sends ETH to a pool whose native side is currency1 (not possible with address(0) sorting).",
          "Sending ETH to the PoolManager without settle() and the delta remains owed."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's currency0/currency1 addresses to see whether it uses native ETH or WETH.",
          "Use Universal Router with the correct input token flag for ETH.",
          "If you hold WETH and the pool uses ETH, unwrap in your router path."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Uniswap v4 handle native ETH instead of WETH?",
        "a": "In v4, native ETH is represented as the currency address(0) and is always currency0 (the pools sort currencies by address, and zero is the lowest). Pools can pair native ETH directly with a token without WETH; settlement sends ETH to the PoolManager and take sends ETH out. Routers like Universal Router accept a special ETH sentinel (ActionConstants.MSG_SENDER) or payable wrappers, and the SDK handles wrapping only when a pool uses WETH (address with lower sorting depends on the pair)."
      },
      {
        "q": "Is native ETH cheaper on v4?",
        "a": "It saves wrap/unwrap transfers (one swap leg), so it can be cheaper than routing through WETH."
      },
      {
        "q": "Does the v4 app use native ETH pools?",
        "a": "Yes, the Uniswap app routes native ETH through v4 pools where available."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-currency-not-settled.html",
        "t": "What does CurrencyNotSettled mean in a Uniswap v4 swap?",
        "d": "Uniswap v4 tracks deltas per currency inside the PoolManager and requires every currency you owe to be settled (paid) before the unlock…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-universal-router-v4-actions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does the Universal Router encode v4 swaps?",
    "shortQ": "The Universal Router executes a list of commands: each command has a byte flag and an ABI-encoded input. For v4, the V4_SWAP command carries the Actions and Parameters for the v4 Planner (for example SWAP_EXACT_IN_SINGLE, SETTLE_ALL, TAKE_ALL, SETTLE, TAKE) so one command can swap and settle/take inside the PoolManager unlock. Routers need the inputs to match the action sequence; the SDK builds these encodings and adds the deadline and min-output checks.",
    "title": "Universal Router: V4_SWAP Action and Input Encoding | AutoCat",
    "desc": "The Universal Router executes a list of commands: each command has a byte flag and an ABI-encoded input.",
    "keywords": "crypto uniswap universal router v4, defi · uniswap & curve, how does the universal router encode v4 swaps",
    "lede": "Universal Router is a command dispatcher; the v4 path uses the V4Planner to encode action sequences that are executed inside PoolManager.unlock.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Universal Router executes a list of commands: each command has a byte flag and an ABI-encoded input."
      },
      {
        "b": "Most common cause.",
        "t": "The action params order does not match the action list and the call reverts."
      },
      {
        "b": "The fix.",
        "t": "Use the Uniswap SDK or app to build the router calldata."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Universal Router is a command dispatcher; the v4 path uses the V4Planner to encode action sequences that are executed inside PoolManager.unlock."
        ],
        "code": {
          "lines": [
            "commands = [V4_SWAP]",
            "inputs = [abi.encode(actions, params)]",
            "// actions e.g.: SWAP_EXACT_IN_SINGLE, SETTLE_ALL, TAKE_ALL",
            "",
            "// or use the SDK: router.swap(...)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The action params order does not match the action list and the call reverts.",
          "Slippage limits (amountOutMinimum) are missing and the swap is executed at a bad price.",
          "The router is given ERC-20 approval but the path expects ETH (or vice versa)."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the Uniswap SDK or app to build the router calldata.",
          "Include amountOutMinimum and a deadline.",
          "Approve the router (or Permit2) for ERC-20 inputs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Universal Router encode v4 swaps?",
        "a": "The Universal Router executes a list of commands: each command has a byte flag and an ABI-encoded input. For v4, the V4_SWAP command carries the Actions and Parameters for the v4 Planner (for example SWAP_EXACT_IN_SINGLE, SETTLE_ALL, TAKE_ALL, SETTLE, TAKE) so one command can swap and settle/take inside the PoolManager unlock. Routers need the inputs to match the action sequence; the SDK builds these encodings and adds the deadline and min-output checks."
      },
      {
        "q": "What is Permit2 in Uniswap swaps?",
        "a": "Permit2 lets routers pull tokens with a signature-based allowance, so you approve Permit2 once and sign per trade."
      },
      {
        "q": "Do I need to pay for the settle step separately?",
        "a": "No, settlement happens within the unlock inside the same router transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
        "t": "What does 'UniswapV2: INSUFFICIENT_LIQUIDITY' mean?",
        "d": "UniswapV2 returned INSUFFICIENT_LIQUIDITY because the pair's liquidity supply would be zero or the operation requires reserves that do not…"
      },
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-v3-quoter-contract-quote",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "Why does the Uniswap v3 Quoter revert when I call it?",
    "shortQ": "The v3 Quoter is designed to revert internally to return a quote: it simulates the swap and reverts with the result so that no swap is actually executed. Therefore you call quoteExactInputSingle / quoteExactInput via eth_call (which catches the revert and decodes the returned data), not as a transaction. QuoterV2 returns a struct (amountOut, sqrtPriceX96After, ticksCrossed, gasEstimate) through the same revert mechanism. A real transaction call fails with the simulated quote or an error.",
    "title": "Uniswap v3 Quoter: Revert-Based Simulation and QuoterV2 | AutoCat",
    "desc": "The v3 Quoter is designed to revert internally to return a quote: it simulates the swap and reverts with the result so that no swap is actually executed.",
    "keywords": "crypto uniswap v3 quoter contract, defi · uniswap & curve, why does the uniswap v3 quoter revert when i call it",
    "lede": "Quoters are non-view functions that only work as simulations; eth_call discards state so the revert carries the quote.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The v3 Quoter is designed to revert internally to return a quote: it simulates the swap and reverts with the result so that no swap is actually executed."
      },
      {
        "b": "Most common cause.",
        "t": "The Quoter is called as a normal transaction and it reverts."
      },
      {
        "b": "The fix.",
        "t": "Use eth_call / staticCall via ethers or viem."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Quoters are non-view functions that only work as simulations; eth_call discards state so the revert carries the quote."
        ],
        "code": {
          "lines": [
            "// eth_call (not sendTransaction)",
            "quoterV2.quoteExactInputSingle.staticCall({...})",
            "// returns { amountOut, sqrtPriceX96After, initializedTicksCrossed, gasEstimate }",
            "",
            "// direct tx -> reverts by design"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The Quoter is called as a normal transaction and it reverts.",
          "The pool fee tier is wrong and the quote is for a different pool.",
          "Stale quotes are used without a slippage limit."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use eth_call / staticCall via ethers or viem.",
          "Use QuoterV2 for gas estimates and price info.",
          "Treat quotes as snapshots and set amountOutMinimum."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the Uniswap v3 Quoter revert when I call it?",
        "a": "The v3 Quoter is designed to revert internally to return a quote: it simulates the swap and reverts with the result so that no swap is actually executed. Therefore you call quoteExactInputSingle / quoteExactInput via eth_call (which catches the revert and decodes the returned data), not as a transaction. QuoterV2 returns a struct (amountOut, sqrtPriceX96After, ticksCrossed, gasEstimate) through the same revert mechanism. A real transaction call fails with the simulated quote or an error."
      },
      {
        "q": "Can the Quoter simulate multi-hop swaps?",
        "a": "Yes, quoteExactInput/quoteExactOutput take an encoded path of pools."
      },
      {
        "q": "Why do quotes differ from the app?",
        "a": "The app may route through other pools or aggregators; the Quoter works on the specific pool path you give it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-tick-out-of-bounds.html",
        "t": "Why does a Uniswap V3 mint fail with 'tick out of bounds'?",
        "d": "Uniswap V3 positions take a tickLower and tickUpper that must be within the global tick range and aligned to the pool's tick spacing. If a…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?",
        "d": "The V2 pair checks that after a swap the adjusted reserves still satisfy the constant product invariant. A fee-on-transfer token delivers…"
      }
    ]
  },
  {
    "slug": "crypto-uniswap-permit2-signature-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does Permit2 work for Uniswap approvals?",
    "shortQ": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an off-chain signature instead of an on-chain approve. There are two modes: SignatureTransfer (a one-time, single-use permit with nonce and deadline) and AllowanceTransfer (a long-lived allowance with expiration that dApps can use until it runs out). This reduces approval transactions but a malicious signature can move approved tokens within its limits.",
    "title": "Permit2: One Approval, Off-Chain Signatures for Token Transfers | AutoCat",
    "desc": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an off-chain signature instead of an on-chain approve.",
    "keywords": "crypto uniswap permit2 signature transfer, defi · uniswap & curve, how does permit2 work for uniswap approvals",
    "lede": "Permit2 holds allowances and verifies EIP-712 signatures; the spender can then call transferFrom on your behalf within the signed limits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an off-chain signature instead of an on-chain approve."
      },
      {
        "b": "Most common cause.",
        "t": "A signature is signed on a phishing site and the tokens are transferred within the permit limits."
      },
      {
        "b": "The fix.",
        "t": "Check the spender and amounts in the wallet's permit prompt."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Permit2 holds allowances and verifies EIP-712 signatures; the spender can then call transferFrom on your behalf within the signed limits."
        ],
        "code": {
          "lines": [
            "token.approve(Permit2, max)          // once per token",
            "Permit2.permitTransferFrom(permit, transferDetails, owner, signature)",
            "// or AllowanceTransfer: permit(owner, permitSingle, signature)",
            "",
            "// fields: permitted token/amount, nonce, deadline, spender"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A signature is signed on a phishing site and the tokens are transferred within the permit limits.",
          "The deadline is very long and the permit can be used later.",
          "The user revokes the token approval to Permit2 but old signature permits still work within deadlines."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the spender and amounts in the wallet's permit prompt.",
          "Avoid unlimited Permit2 approvals for tokens you rarely trade.",
          "Revoke Permit2 allowances on revoke tools if you stop using a dApp."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Permit2 work for Uniswap approvals?",
        "a": "Permit2 is a contract that lets you approve it once per token; afterwards any dApp (like Uniswap) can transfer your tokens with an off-chain signature instead of an on-chain approve. There are two modes: SignatureTransfer (a one-time, single-use permit with nonce and deadline) and AllowanceTransfer (a long-lived allowance with expiration that dApps can use until it runs out). This reduces approval transactions but a malicious signature can move approved tokens within its limits."
      },
      {
        "q": "Is Permit2 part of Uniswap?",
        "a": "It is an open-source contract from Uniswap Labs used by many dApps."
      },
      {
        "q": "Does a Permit2 signature cost gas?",
        "a": "Signing the permit is free, but the swap transaction that uses the signature costs gas like any other on-chain transaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-permit2-signature-error.html",
        "t": "Why does Uniswap say my Permit2 signature expired or is invalid?",
        "d": "Permit2 uses a signed EIP-712 message with a nonce, deadline and chain-bound domain, so any mismatch makes the signature invalid"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-currency-not-settled.html",
        "t": "What does CurrencyNotSettled mean in a Uniswap v4 swap?",
        "d": "Uniswap v4 tracks deltas per currency inside the PoolManager and requires every currency you owe to be settled (paid) before the unlock…"
      }
    ]
  },
  {
    "slug": "crypto-curve-stableswap-invariant-amp",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does Curve StableSwap's amplification factor A work?",
    "shortQ": "Curve's StableSwap invariant blends a constant-product and a constant-sum curve using an amplification parameter A (or A_precise). A high A makes the pool behave like a constant-sum market (price ≈ 1 for pegged assets, very low slippage) until the pool becomes imbalanced, when it shifts toward constant-product to protect against draining. Stable pools use high A for correlated assets; crypto pools (tricrypto) use lower/variable A for volatile assets.",
    "title": "Curve StableSwap: Amplification Parameter A and Low Slippage | AutoCat",
    "desc": "Curve's StableSwap invariant blends a constant-product and a constant-sum curve using an amplification parameter A (or A_precise).",
    "keywords": "crypto curve stableswap invariant amp, defi · uniswap & curve, how does curve stableswap's amplification factor a work",
    "lede": "The invariant equation uses A to weight the balance of the pool; swaps are priced along the curve, so slippage is low near balance and rises steeply with imbalance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Curve's StableSwap invariant blends a constant-product and a constant-sum curve using an amplification parameter A (or A_precise)."
      },
      {
        "b": "Most common cause.",
        "t": "A high A is assumed to protect against depegs; when one asset depegs the pool sells the good asset for the bad one."
      },
      {
        "b": "The fix.",
        "t": "Check A and pool balance before swapping or LPing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The invariant equation uses A to weight the balance of the pool; swaps are priced along the curve, so slippage is low near balance and rises steeply with imbalance."
        ],
        "code": {
          "lines": [
            "// StableSwap invariant: An^n * sum(x_i) + D = A*D*n^n + D^(n+1)/(n^n * prod(x_i))",
            "// D = total deposit, A = amplification",
            "",
            "// high A -> near 1:1, low slippage near balance"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A high A is assumed to protect against depegs; when one asset depegs the pool sells the good asset for the bad one.",
          "A is confused with the fee; A controls slippage shape.",
          "Curve pools are assumed to always trade at $1."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check A and pool balance before swapping or LPing.",
          "Watch depeg events; Curve pools can be drained into the depegging asset.",
          "Compare slippage across pools with different A."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Curve StableSwap's amplification factor A work?",
        "a": "Curve's StableSwap invariant blends a constant-product and a constant-sum curve using an amplification parameter A (or A_precise). A high A makes the pool behave like a constant-sum market (price ≈ 1 for pegged assets, very low slippage) until the pool becomes imbalanced, when it shifts toward constant-product to protect against draining. Stable pools use high A for correlated assets; crypto pools (tricrypto) use lower/variable A for volatile assets."
      },
      {
        "q": "Is A constant in crypto pools?",
        "a": "Curve v2 crypto pools use an internal price scale and dynamic/ramped A; stable pools have a fixed A (or ramped by admin)."
      },
      {
        "q": "Why do Curve stable pools have low fees?",
        "a": "They are for correlated assets; low fees (0.01-0.04%) plus high A reduce cost for stable swaps."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-insufficient-liquidity.html",
        "t": "What does 'UniswapV2: INSUFFICIENT_LIQUIDITY' mean?",
        "d": "UniswapV2 returned INSUFFICIENT_LIQUIDITY because the pair's liquidity supply would be zero or the operation requires reserves that do not…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "What does Uniswap V3 'SPL' mean on a swap?",
        "d": "In a Uniswap V3 pool, SPL is the revert when sqrtPriceLimitX96 is invalid for the swap direction or too tight for the trade to execute.…"
      }
    ]
  },
  {
    "slug": "crypto-curve-tricrypto-ng-pool",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "What is a Curve tricrypto-ng pool and how is it priced?",
    "shortQ": "Curve's tricrypto-ng pools hold three volatile assets (for example USDT/WBTC/WETH) and use the CryptoSwap invariant with an internal price scale that is updated by an exponential moving average (EMA) of the pool's trades, so the pool can track market prices while keeping low slippage. A rebalancing fee penalizes trades that move the pool further from balance and discounts those that restore it, and the fee/price parameters can be adjusted by the pool's admin within limits.",
    "title": "Curve Tricrypto-ng: 3-Asset Crypto Pools with Rebalancing | AutoCat",
    "desc": "Curve's tricrypto-ng pools hold three volatile assets (for example USDT/WBTC/WETH) and use the CryptoSwap invariant with an internal price scale that is updated by an exponential moving average (EMA)…",
    "keywords": "crypto curve tricrypto ng pool, defi · uniswap & curve, what is a curve tricrypto-ng pool and how is it priced",
    "lede": "CryptoSwap pools combine an invariant with an internal oracle price and dynamic fees; tricrypto-ng is the newer 3-coin implementation with lower gas and improved math.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Curve's tricrypto-ng pools hold three volatile assets (for example USDT/WBTC/WETH) and use the CryptoSwap invariant with an internal price scale that is updated by an exponential moving average (EMA) of the pool's trades, so the pool can track market prices while keeping low slippage."
      },
      {
        "b": "Most common cause.",
        "t": "The pool price is assumed to follow spot prices instantly; it lags via the EMA."
      },
      {
        "b": "The fix.",
        "t": "Compare the pool price with the market before large swaps."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CryptoSwap pools combine an invariant with an internal oracle price and dynamic fees; tricrypto-ng is the newer 3-coin implementation with lower gas and improved math."
        ],
        "code": {
          "lines": [
            "// pool: 3 coins, price_scale per coin, invariant D",
            "// EMA price updates after trades",
            "// rebalancing fee: off-balance trades pay more",
            "",
            "// Curve UI: tricrypto pools list"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The pool price is assumed to follow spot prices instantly; it lags via the EMA.",
          "A large trade against the pool is assumed to have the same impact at any balance.",
          "Tricrypto pools are treated like stable pools with 1:1 prices."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare the pool price with the market before large swaps.",
          "Check pool balance and fee for the trade size.",
          "Use the pool's quote function for exact slippage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a Curve tricrypto-ng pool and how is it priced?",
        "a": "Curve's tricrypto-ng pools hold three volatile assets (for example USDT/WBTC/WETH) and use the CryptoSwap invariant with an internal price scale that is updated by an exponential moving average (EMA) of the pool's trades, so the pool can track market prices while keeping low slippage. A rebalancing fee penalizes trades that move the pool further from balance and discounts those that restore it, and the fee/price parameters can be adjusted by the pool's admin within limits."
      },
      {
        "q": "What is the internal oracle used for?",
        "a": "It provides the price scale for the invariant and can be used by other protocols as a price source."
      },
      {
        "q": "Is tricrypto-ng audited?",
        "a": "Curve's ng pools have been audited and are widely used; check the specific pool's deployment and audits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-as-lok-errors.html",
        "t": "What do Uniswap V3 'AS' and 'LOK' revert codes mean?",
        "d": "In the Uniswap V3 pool, AS means amountSpecified was zero, so the swap has nothing to do. LOK means the reentrancy lock is active: a mint,…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?",
        "d": "The V2 pair checks that after a swap the adjusted reserves still satisfy the constant product invariant. A fee-on-transfer token delivers…"
      }
    ]
  },
  {
    "slug": "crypto-curve-gauge-crv-emissions-boost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "How does the Curve gauge boost (veCRV) work for LPs?",
    "shortQ": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions. The amount of CRV you receive is boosted by your veCRV (locked CRV) voting weight, up to 2.5× the base rate; without any veCRV your boost is minimal (around 1/5 of the max depending on the formula). veCRV holders also vote on gauge weights (CRV emissions allocation) and get a share of trading fees, and the boost formula depends on your veCRV balance relative to the pool's total.",
    "title": "Curve Gauge Boost: veCRV Weighting up to 2.5x CRV | AutoCat",
    "desc": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions. The amount of CRV you receive is boosted by your veCRV (locked CRV) voting weight, up to 2.5× the base rate; without any veCRV…",
    "keywords": "crypto curve gauge crv emissions, defi · uniswap & curve, how does the curve gauge boost (vecrv) work for lps",
    "lede": "Gauge rewards are proportional to staked LP × time × boost, where boost = min(1 + veCRV_weight fraction, 2.5); veCRV is CRV locked for up to 4 years.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions."
      },
      {
        "b": "Most common cause.",
        "t": "CRV emissions are expected to be the same for all stakers; boost depends on veCRV."
      },
      {
        "b": "The fix.",
        "t": "Lock CRV for veCRV (4 years max) or use Convex/Yearn wrappers to get boost."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Gauge rewards are proportional to staked LP × time × boost, where boost = min(1 + veCRV_weight fraction, 2.5); veCRV is CRV locked for up to 4 years."
        ],
        "code": {
          "lines": [
            "// staking in gauge -> CRV rewards",
            "boost = min(2.5, 1 + veCRV_balance * 0.4 / (LP_staked * total_veCRV/total_supply))",
            "// max boost 2.5x with enough veCRV"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "CRV emissions are expected to be the same for all stakers; boost depends on veCRV.",
          "Locking CRV for veCRV is assumed reversible immediately; it decays over time.",
          "Gauge weight votes are ignored and the user is surprised by emission changes."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Lock CRV for veCRV (4 years max) or use Convex/Yearn wrappers to get boost.",
          "Vote on gauge weights to direct emissions.",
          "Compare boosted APR vs locked capital cost."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Curve gauge boost (veCRV) work for LPs?",
        "a": "Curve LPs stake their LP tokens in a pool's gauge to earn CRV emissions. The amount of CRV you receive is boosted by your veCRV (locked CRV) voting weight, up to 2.5× the base rate; without any veCRV your boost is minimal (around 1/5 of the max depending on the formula). veCRV holders also vote on gauge weights (CRV emissions allocation) and get a share of trading fees, and the boost formula depends on your veCRV balance relative to the pool's total."
      },
      {
        "q": "What is the maximum boost?",
        "a": "The maximum is 2.5x the base rate, reached when the LP holds enough veCRV relative to the rest of the pool."
      },
      {
        "q": "Can I get boost without locking CRV?",
        "a": "You can deposit LP into Convex/Yearn wrappers that hold veCRV and pass boost to depositors."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-universal-router-too-little-received.html",
        "t": "Why does a Uniswap Universal Router swap revert with 'Too little received'?",
        "d": "The Universal Router checks that the amount received at the end meets the minimum output you specified. 'Too little received' means the…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v4-manager-locked.html",
        "t": "Why does Uniswap v4 revert with ManagerLocked?",
        "d": "The Uniswap v4 PoolManager only allows swap, modifyLiquidity and other pool actions while locked, inside the unlock() callback.…"
      }
    ]
  },
  {
    "slug": "crypto-convex-vlcvx-voting-lock",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Uniswap & Curve",
    "question": "What is Convex's vlCVX and how does voting and bribes work?",
    "shortQ": "Convex lets users deposit Curve LP tokens to earn boosted CRV without locking CRV themselves. CVX holders can lock CVX into vlCVX for 16 weeks to get voting power on Curve gauge weights (through Convex's veCRV) and a share of platform fees; protocols post 'bribes' (tokens) to influence those votes, which vlCVX lockers can claim. Locking vlCVX is illiquid until it expires; bribes are separate from CRV rewards.",
    "title": "Convex vlCVX: Lock CVX to Vote on Curve Gauges and Earn Bribes | AutoCat",
    "desc": "Convex lets users deposit Curve LP tokens to earn boosted CRV without locking CRV themselves.",
    "keywords": "crypto convex vlcvx voting lock, defi · uniswap & curve, what is convex's vlcvx and how does voting and bribes work",
    "lede": "Convex aggregates veCRV and distributes votes; vlCVX directs how Convex votes and receives bribe incentives and fee share.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Convex lets users deposit Curve LP tokens to earn boosted CRV without locking CRV themselves."
      },
      {
        "b": "Most common cause.",
        "t": "CRV boost is expected without Convex/vlCVX; Convex gives boost via its owned veCRV."
      },
      {
        "b": "The fix.",
        "t": "Compare Convex boosted APR and fees vs direct veCRV."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Convex aggregates veCRV and distributes votes; vlCVX directs how Convex votes and receives bribe incentives and fee share."
        ],
        "code": {
          "lines": [
            "// Curve LP -> Convex booster -> boosted CRV + CVX rewards",
            "// CVX -> vlCVX lock (16 weeks) -> vote on gauges",
            "// bribes: deposited per epoch for voters"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "CRV boost is expected without Convex/vlCVX; Convex gives boost via its owned veCRV.",
          "vlCVX is assumed liquid; it is locked until the unlock time.",
          "Bribes are assumed automatic; you must vote and claim per epoch."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare Convex boosted APR and fees vs direct veCRV.",
          "Vote each epoch to claim bribes.",
          "Understand the 16-week lock before locking CVX."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Convex's vlCVX and how does voting and bribes work?",
        "a": "Convex lets users deposit Curve LP tokens to earn boosted CRV without locking CRV themselves. CVX holders can lock CVX into vlCVX for 16 weeks to get voting power on Curve gauge weights (through Convex's veCRV) and a share of platform fees; protocols post 'bribes' (tokens) to influence those votes, which vlCVX lockers can claim. Locking vlCVX is illiquid until it expires; bribes are separate from CRV rewards."
      },
      {
        "q": "Is Convex the same as Curve?",
        "a": "No. Convex is a separate protocol that accumulates veCRV and offers boosted Curve staking and voting markets."
      },
      {
        "q": "Where do bribes come from?",
        "a": "Projects/DAOs that want higher CRV emissions for their pool deposit bribes for voters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-k-invariant-fee-token.html",
        "t": "Why does a swap revert with 'UniswapV2: K' for a fee-on-transfer token?",
        "d": "The V2 pair checks that after a swap the adjusted reserves still satisfy the constant product invariant. A fee-on-transfer token delivers…"
      },
      {
        "h": "/qa/crypto-evmdev-uniswap-v2-locked-reentrancy.html",
        "t": "What does 'UniswapV2: LOCKED' mean?",
        "d": "Uniswap V2 pairs have a reentrancy lock that is set during swap, mint and burn. LOCKED means one of those functions was called while the…"
      }
    ]
  },
  {
    "slug": "crypto-pendle-pt-yt-sy-lp-components",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "What are PT, YT, SY and LP tokens in Pendle?",
    "shortQ": "Pendle splits a yield-bearing asset into two pieces: SY (Standardized Yield) wraps the underlying yield asset (for example sUSDe or stETH); PT (Principal Token) redeems 1:1 for the underlying at maturity; YT (Yield Token) earns all the yield until maturity but is worth zero afterwards. An LP token represents a liquidity position in a PT/SY pool (often paired with YT implicit) and earns swap fees and PENDLE incentives. Each token is an ERC-20.",
    "title": "Pendle Tokens: SY, PT, YT and LP Explained | AutoCat",
    "desc": "Pendle splits a yield-bearing asset into two pieces: SY (Standardized Yield) wraps the underlying yield asset (for example sUSDe or stETH); PT (Principal Token) redeems 1:1 for the underlying at…",
    "keywords": "crypto pendle pt yt sy, defi · pendle & ethena, what are pt, yt, sy and lp tokens in pendle",
    "lede": "Pendle's yield-tokenization contracts split SY into a principal claim and a yield claim; the market trades them against each other, implying a fixed yield.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Pendle splits a yield-bearing asset into two pieces: SY (Standardized Yield) wraps the underlying yield asset (for example sUSDe or stETH); PT (Principal Token) redeems 1:1 for the underlying at maturity; YT (Yield Token) earns all the yield until maturity but is worth zero afterwards."
      },
      {
        "b": "Most common cause.",
        "t": "YT is expected to be redeemable for the underlying at maturity; it is worth zero and PT holds the principal."
      },
      {
        "b": "The fix.",
        "t": "Understand each token's payoff before buying (PT = fixed yield, YT = leveraged yield)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Pendle's yield-tokenization contracts split SY into a principal claim and a yield claim; the market trades them against each other, implying a fixed yield."
        ],
        "code": {
          "lines": [
            "SY  = standardized wrapper of yield asset",
            "PT  = principal, redeems 1 underlying at maturity",
            "YT  = yield until maturity (0 after)",
            "LP  = liquidity in the PT/SY market",
            "",
            "// PT + YT = SY at maturity"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "YT is expected to be redeemable for the underlying at maturity; it is worth zero and PT holds the principal.",
          "LP is assumed to be the same as YT.",
          "PT is treated as a stablecoin before maturity; its price moves with the implied yield."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Understand each token's payoff before buying (PT = fixed yield, YT = leveraged yield).",
          "Check the maturity date and the market's liquidity.",
          "Use Pendle's app to redeem after maturity."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are PT, YT, SY and LP tokens in Pendle?",
        "a": "Pendle splits a yield-bearing asset into two pieces: SY (Standardized Yield) wraps the underlying yield asset (for example sUSDe or stETH); PT (Principal Token) redeems 1:1 for the underlying at maturity; YT (Yield Token) earns all the yield until maturity but is worth zero afterwards. An LP token represents a liquidity position in a PT/SY pool (often paired with YT implicit) and earns swap fees and PENDLE incentives. Each token is an ERC-20."
      },
      {
        "q": "What is the difference between PT and YT price?",
        "a": "PT trades at a discount to the underlying (implied fixed yield); YT = SY price − PT price."
      },
      {
        "q": "Can I hold YT past maturity?",
        "a": "Yes, you can hold it, but its value is zero after maturity because all the principal belongs to PT; only PT can be redeemed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      }
    ]
  },
  {
    "slug": "crypto-pendle-fixed-yield-implied-apy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "How is the fixed APY (implied yield) calculated on Pendle?",
    "shortQ": "The implied APY on a Pendle market comes from the PT's discount to the underlying: if PT trades at 0.95 SY with 6 months to maturity, the implied fixed yield is (1/0.95)^(2) − 1 ≈ 10.8% annualized. Buying PT locks in that yield to maturity if you hold to redemption; the implied APY is set by supply and demand for PT vs YT and moves as the market trades.",
    "title": "Pendle Implied APY: PT Discount and Time to Maturity | AutoCat",
    "desc": "The implied APY on a Pendle market comes from the PT's discount to the underlying: if PT trades at 0.95 SY with 6 months to maturity, the implied fixed yield is (1/0.95)^(2) − 1 ≈ 10.8% annualized.",
    "keywords": "crypto pendle fixed yield implied, defi · pendle & ethena, how is the fixed apy (implied yield) calculated on pendle",
    "lede": "PT's price reflects the present value of 1 SY at maturity; the market's implied rate is derived from the ratio PT price / SY price and time to maturity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The implied APY on a Pendle market comes from the PT's discount to the underlying: if PT trades at 0.95 SY with 6 months to maturity, the implied fixed yield is (1/0.95)^(2) − 1 ≈ 10.8% annualized."
      },
      {
        "b": "Most common cause.",
        "t": "The implied APY is assumed to be the same as the underlying variable APY."
      },
      {
        "b": "The fix.",
        "t": "Compare implied APY with the underlying APY to decide PT vs holding SY."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "PT's price reflects the present value of 1 SY at maturity; the market's implied rate is derived from the ratio PT price / SY price and time to maturity."
        ],
        "code": {
          "lines": [
            "impliedAPY = (1 / ptPriceInSY)^(365 / daysToMaturity) - 1",
            "// e.g. PT 0.95, 180 days: (1/0.95)^(365/180)-1 ~ 10.8%",
            "",
            "// app shows Implied APY and Underlying APY per market"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The implied APY is assumed to be the same as the underlying variable APY.",
          "The PT price is treated as $1 and the discount is ignored.",
          "The holding-to-maturity assumption is ignored and the user sells PT early at a different price."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare implied APY with the underlying APY to decide PT vs holding SY.",
          "Hold PT to maturity to realize the fixed yield.",
          "Check the maturity date and the underlying's risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the fixed APY (implied yield) calculated on Pendle?",
        "a": "The implied APY on a Pendle market comes from the PT's discount to the underlying: if PT trades at 0.95 SY with 6 months to maturity, the implied fixed yield is (1/0.95)^(2) − 1 ≈ 10.8% annualized. Buying PT locks in that yield to maturity if you hold to redemption; the implied APY is set by supply and demand for PT vs YT and moves as the market trades."
      },
      {
        "q": "Is the fixed yield guaranteed?",
        "a": "It is fixed only if you hold PT to maturity and the underlying/SY remains solvent; selling early gives the market price."
      },
      {
        "q": "Why is the implied yield different across markets?",
        "a": "Different maturities and underlying assets have different supply/demand for fixed vs variable yield."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      }
    ]
  },
  {
    "slug": "crypto-pendle-yt-leverage-maturity-zero",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "Why does YT on Pendle decay to zero at maturity?",
    "shortQ": "A YT token claims only the yield generated from its SY from purchase until the market's maturity. As time passes, the remaining yield window shrinks, so YT's price decays toward zero at maturity; if the underlying yield is high, YT can pay multiples of its cost (effective leverage on yield), but if the yield is low or negative, YT loses its value. Buying YT is a bet on future yield exceeding the implied yield.",
    "title": "Pendle YT: Leveraged Yield That Expires Worthless | AutoCat",
    "desc": "A YT token claims only the yield generated from its SY from purchase until the market's maturity.",
    "keywords": "crypto pendle yt leverage maturity, defi · pendle & ethena, why does yt on pendle decay to zero at maturity",
    "lede": "YT price = SY price − PT price, and at maturity PT = SY so YT = 0; the payoff is the yield accrued on 1 SY over the remaining time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A YT token claims only the yield generated from its SY from purchase until the market's maturity."
      },
      {
        "b": "Most common cause.",
        "t": "YT is expected to hold value like the underlying; it decays to zero."
      },
      {
        "b": "The fix.",
        "t": "Buy YT only if you expect yield above the implied rate."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "YT price = SY price − PT price, and at maturity PT = SY so YT = 0; the payoff is the yield accrued on 1 SY over the remaining time."
        ],
        "code": {
          "lines": [
            "YT price = SY - PT",
            "// at maturity: PT = SY -> YT = 0",
            "// YT payoff = yield earned on 1 SY until maturity",
            ""
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "YT is expected to hold value like the underlying; it decays to zero.",
          "High yield is assumed; YT returns depend on actual yield vs implied.",
          "YT is held past maturity and becomes worthless."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Buy YT only if you expect yield above the implied rate.",
          "Sell YT before maturity if your thesis changes.",
          "Understand the leverage: YT can be much more volatile than the underlying."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does YT on Pendle decay to zero at maturity?",
        "a": "A YT token claims only the yield generated from its SY from purchase until the market's maturity. As time passes, the remaining yield window shrinks, so YT's price decays toward zero at maturity; if the underlying yield is high, YT can pay multiples of its cost (effective leverage on yield), but if the yield is low or negative, YT loses its value. Buying YT is a bet on future yield exceeding the implied yield."
      },
      {
        "q": "Can YT be negative?",
        "a": "YT price cannot go below zero; it can lose most of its value if yield disappoints."
      },
      {
        "q": "What happens to YT at maturity?",
        "a": "It becomes worthless at maturity; the principal claim stays with PT, which redeems 1 SY for each PT you hold."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-money-market-fund-yield.html",
        "t": "Where does the yield on a tokenized money market fund come from?",
        "d": "A tokenized money market fund holds short-term, low-risk debt such as Treasury bills, commercial paper and repo. The yield is the interest…"
      },
      {
        "h": "/qa/crypto-stable-crvusd-llamma-soft-liquidation.html",
        "t": "How does crvUSD's LLAMMA soft liquidation keep its peg?",
        "d": "LLAMMA (Lending-Liquidating AMM Algorithm) replaces the sudden liquidation of a vault with a gradual conversion: when the collateral price…"
      }
    ]
  },
  {
    "slug": "crypto-pendle-market-expiry-settlement",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "What happens when a Pendle market expires?",
    "shortQ": "At a Pendle market's expiry (maturity timestamp), trading stops and the market settles: PT can be redeemed 1:1 for SY (the underlying yield asset) through Pendle's redemption contract, YT expires worthless, and LP positions can be removed and redeemed for their mix. The SY can then be redeemed for the underlying asset (for example sUSDe → USDe) via the SY contract, which may have its own cooldown.",
    "title": "Pendle Maturity: Redeem PT for SY, YT to Zero | AutoCat",
    "desc": "At a Pendle market's expiry (maturity timestamp), trading stops and the market settles: PT can be redeemed 1:1 for SY (the underlying yield asset) through Pendle's redemption contract, YT expires…",
    "keywords": "crypto pendle market expiry settlement, defi · pendle & ethena, what happens when a pendle market expires",
    "lede": "Expiry fixes the exchange rates: PT = SY, YT = 0; redemption is a post-maturity call to the market/redeem contract, not automatic.",
    "short": [
      {
        "b": "The short answer.",
        "t": "At a Pendle market's expiry (maturity timestamp), trading stops and the market settles: PT can be redeemed 1:1 for SY (the underlying yield asset) through Pendle's redemption contract, YT expires worthless, and LP positions can be removed and redeemed for their mix."
      },
      {
        "b": "Most common cause.",
        "t": "PT is expected to auto-convert to the underlying at expiry; you must redeem manually."
      },
      {
        "b": "The fix.",
        "t": "Redeem PT after expiry using Pendle's redeem page."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Expiry fixes the exchange rates: PT = SY, YT = 0; redemption is a post-maturity call to the market/redeem contract, not automatic."
        ],
        "code": {
          "lines": [
            "// after expiry",
            "redeem PT -> SY (1:1)",
            "redeem SY -> underlying (e.g. sUSDe -> USDe cooldown)",
            "// LP: remove liquidity then redeem PT/SY",
            "",
            "// Pendle app: Redeem after maturity"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "PT is expected to auto-convert to the underlying at expiry; you must redeem manually.",
          "SY redemption has a cooldown in the underlying (Ethena 7 days) and the user expects instant USDe.",
          "YT is expected to have some value at expiry."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Redeem PT after expiry using Pendle's redeem page.",
          "Then redeem SY for the underlying per its rules (cooldowns apply).",
          "Remove LP before or after expiry and redeem the tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when a Pendle market expires?",
        "a": "At a Pendle market's expiry (maturity timestamp), trading stops and the market settles: PT can be redeemed 1:1 for SY (the underlying yield asset) through Pendle's redemption contract, YT expires worthless, and LP positions can be removed and redeemed for their mix. The SY can then be redeemed for the underlying asset (for example sUSDe → USDe) via the SY contract, which may have its own cooldown."
      },
      {
        "q": "Is redemption automatic?",
        "a": "No; you claim it on-chain (Pendle's app) after the market expires."
      },
      {
        "q": "Can I trade after expiry?",
        "a": "No. Once the market expires it is settled and trading is closed; you can only redeem PT for SY and remove liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-agent-ai-agent-defi-yield-vault.html",
        "t": "How can an AI agent manage a DeFi yield vault?",
        "d": "An AI agent can monitor DeFi yields and move funds between vaults, but a yield strategy carries smart-contract, oracle, liquidation and…"
      },
      {
        "h": "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html",
        "t": "Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?",
        "d": "A Yearn v3 withdraw defaults to max_loss 0 and reverts if any strategy loss would be realised, while redeem defaults to accepting up to…"
      }
    ]
  },
  {
    "slug": "crypto-ethena-usde-delta-neutral-hedge",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "How does Ethena's USDe stay pegged using a delta-neutral hedge?",
    "shortQ": "USDe is backed by staked ETH/LSTs and BTC custodied with off-exchange custodians while Ethena holds short perpetual futures positions on exchanges of equal notional size. The spot and short hedge roughly cancel price moves (delta-neutral), so the backing value stays near $1 worth of assets; the yield comes from ETH staking rewards plus the funding rate the shorts receive. If funding turns negative, the hedge pays funding instead of earning it, which reduces yield.",
    "title": "Ethena USDe: Delta-Neutral Backing and Funding Yield | AutoCat",
    "desc": "USDe is backed by staked ETH/LSTs and BTC custodied with off-exchange custodians while Ethena holds short perpetual futures positions on exchanges of equal notional size.",
    "keywords": "crypto ethena usde delta neutral, defi · pendle & ethena, how does ethena's usde stay pegged using a delta-neutral hedge",
    "lede": "The portfolio is long spot (custodied assets) and short perps; the aggregate delta is near zero, and funding + staking form the reserve yield.",
    "short": [
      {
        "b": "The short answer.",
        "t": "USDe is backed by staked ETH/LSTs and BTC custodied with off-exchange custodians while Ethena holds short perpetual futures positions on exchanges of equal notional size."
      },
      {
        "b": "Most common cause.",
        "t": "USDe is assumed to be dollar-reserved like USDC; it is backed by volatile assets hedged with derivatives."
      },
      {
        "b": "The fix.",
        "t": "Read Ethena's attestations and the backing composition."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The portfolio is long spot (custodied assets) and short perps; the aggregate delta is near zero, and funding + staking form the reserve yield."
        ],
        "code": {
          "lines": [
            "backing = custodied spot (ETH/stETH/BTC) + short perp positions",
            "delta ~ 0 (price moves offset)",
            "yield = staking rewards + funding received",
            "// negative funding -> yield falls"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDe is assumed to be dollar-reserved like USDC; it is backed by volatile assets hedged with derivatives.",
          "The hedge is assumed risk-free; exchange, custody, funding and liquidation risks exist.",
          "The yield is expected to stay high; it depends on funding rates."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read Ethena's attestations and the backing composition.",
          "Understand the exchange/custodian risk and funding-rate dependency.",
          "Compare sUSDe yield with funding trends."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Ethena's USDe stay pegged using a delta-neutral hedge?",
        "a": "USDe is backed by staked ETH/LSTs and BTC custodied with off-exchange custodians while Ethena holds short perpetual futures positions on exchanges of equal notional size. The spot and short hedge roughly cancel price moves (delta-neutral), so the backing value stays near $1 worth of assets; the yield comes from ETH staking rewards plus the funding rate the shorts receive. If funding turns negative, the hedge pays funding instead of earning it, which reduces yield."
      },
      {
        "q": "What happens if an exchange fails?",
        "a": "The short positions or custody at an exchange could be lost; Ethena's reserve fund and custodians are meant to mitigate this."
      },
      {
        "q": "Is USDe a stablecoin with fiat reserves?",
        "a": "No; it is a synthetic dollar backed by hedged crypto assets and derivatives positions."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html",
        "t": "Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?",
        "d": "A Yearn v3 withdraw defaults to max_loss 0 and reverts if any strategy loss would be realised, while redeem defaults to accepting up to…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-collateral-lending.html",
        "t": "Can tokenized real-world assets be used as collateral in DeFi lending?",
        "d": "Some DeFi lending markets accept tokenized Treasuries, private credit or other RWA tokens as collateral for stablecoin loans. The market…"
      }
    ]
  },
  {
    "slug": "crypto-ethena-susde-funding-rate-yield",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "Where does sUSDe yield come from and why does it change?",
    "shortQ": "sUSDe is staked USDe; its yield comes from the underlying USDe reserve's earnings: Ethereum staking rewards on the staked ETH portion plus funding payments received on the short perpetual futures (and BTC staking/funding where applicable), minus Ethena's fees (a protocol fee share is taken). Because funding rates fluctuate with market sentiment (positive in bullish/perp-heavy markets, negative in bearish ones), sUSDe's APY moves week to week and can drop close to just staking yield when funding is low or negative.",
    "title": "Ethena sUSDe Yield: Staking Rewards Plus Perp Funding | AutoCat",
    "desc": "sUSDe is staked USDe; its yield comes from the underlying USDe reserve's earnings: Ethereum staking rewards on the staked ETH portion plus funding payments received on the short perpetual futures…",
    "keywords": "crypto ethena susde funding rate, defi · pendle & ethena, where does susde yield come from and why does it change",
    "lede": "sUSDe's exchange rate grows as USDe's backing earns yield; the rate is updated as the reserve accrues staking and funding revenue.",
    "short": [
      {
        "b": "The short answer.",
        "t": "sUSDe is staked USDe; its yield comes from the underlying USDe reserve's earnings: Ethereum staking rewards on the staked ETH portion plus funding payments received on the short perpetual futures (and BTC staking/funding where applicable), minus Ethena's fees (a protocol fee share is taken)."
      },
      {
        "b": "Most common cause.",
        "t": "The APY is assumed fixed; it tracks funding rates."
      },
      {
        "b": "The fix.",
        "t": "Check current funding rates and sUSDe APY on Ethena's app."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "sUSDe's exchange rate grows as USDe's backing earns yield; the rate is updated as the reserve accrues staking and funding revenue."
        ],
        "code": {
          "lines": [
            "sUSDe APY = (staking yield + funding yield - fees)",
            "// funding positive in long-heavy markets",
            "// negative funding -> APY falls toward staking-only"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The APY is assumed fixed; it tracks funding rates.",
          "sUSDe is treated as 1 USDe for redemption; it is a rebasing-in-price share whose USDe value grows.",
          "Ethena's fee share is ignored."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check current funding rates and sUSDe APY on Ethena's app.",
          "Diversify if funding drops for long.",
          "Understand the cooldown for unstaking USDe."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does sUSDe yield come from and why does it change?",
        "a": "sUSDe is staked USDe; its yield comes from the underlying USDe reserve's earnings: Ethereum staking rewards on the staked ETH portion plus funding payments received on the short perpetual futures (and BTC staking/funding where applicable), minus Ethena's fees (a protocol fee share is taken). Because funding rates fluctuate with market sentiment (positive in bullish/perp-heavy markets, negative in bearish ones), sUSDe's APY moves week to week and can drop close to just staking yield when funding is low or negative."
      },
      {
        "q": "Is the yield paid in USDe?",
        "a": "Yes; sUSDe's value in USDe increases over time rather than paying a separate token."
      },
      {
        "q": "Can sUSDe yield be negative?",
        "a": "The share price in USDe does not decrease; the yield just falls to near zero or low single digits when funding is unfavorable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-money-market-fund-yield.html",
        "t": "Where does the yield on a tokenized money market fund come from?",
        "d": "A tokenized money market fund holds short-term, low-risk debt such as Treasury bills, commercial paper and repo. The yield is the interest…"
      },
      {
        "h": "/qa/crypto-staking-avs-restaking-rewards.html",
        "t": "What is an AVS in EigenLayer restaking, and where do restaking rewards come from?",
        "d": "An Actively Validated Service (AVS) is a protocol that uses EigenLayer's delegated stake to secure its operations; rewards come from the…"
      }
    ]
  },
  {
    "slug": "crypto-ethena-usde-mint-redeem-minimum",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "How do I mint or redeem USDe and are there minimums and cooldowns?",
    "shortQ": "USDe can be minted on Ethena's app by depositing USDT, USDC, ETH/stETH and other supported assets (a mint fee may apply; small deposits have minimums). Redeeming USDe for the underlying requires requesting a redemption and waiting through the cooldown period (currently 7 days) before claiming; a redemption fee may apply. The Ethena app shows current supported assets, minimums, fees and cooldown, which governance can change.",
    "title": "Ethena USDe Mint and Redeem: Minimums, Cooldown and Fees | AutoCat",
    "desc": "USDe can be minted on Ethena's app by depositing USDT, USDC, ETH/stETH and other supported assets (a mint fee may apply; small deposits have minimums).",
    "keywords": "crypto ethena usde mint redeem, defi · pendle & ethena, how do i mint or redeem usde and are there minimums and cooldowns",
    "lede": "Minting creates USDe against deposited backing; redeeming burns USDe and settles after the cooldown, after the backing is freed from the hedge.",
    "short": [
      {
        "b": "The short answer.",
        "t": "USDe can be minted on Ethena's app by depositing USDT, USDC, ETH/stETH and other supported assets (a mint fee may apply; small deposits have minimums)."
      },
      {
        "b": "Most common cause.",
        "t": "Redemption is expected to be instant like USDC; there is a cooldown."
      },
      {
        "b": "The fix.",
        "t": "Use Ethena's app for mint/redeem and check the current minimums and fees."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Minting creates USDe against deposited backing; redeeming burns USDe and settles after the cooldown, after the backing is freed from the hedge."
        ],
        "code": {
          "lines": [
            "// mint: deposit USDT/USDC/ETH -> USDe",
            "// redeem: request -> cooldown (7 days) -> claim underlying",
            "",
            "// check app for min amount and fees"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Redemption is expected to be instant like USDC; there is a cooldown.",
          "A mint below the minimum is rejected.",
          "The user redeems sUSDe directly; they must unstake to USDe first (unless the app supports it)."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use Ethena's app for mint/redeem and check the current minimums and fees.",
          "Plan for the cooldown when you need liquidity.",
          "For instant exit, sell USDe/sUSDe on a DEX at market price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I mint or redeem USDe and are there minimums and cooldowns?",
        "a": "USDe can be minted on Ethena's app by depositing USDT, USDC, ETH/stETH and other supported assets (a mint fee may apply; small deposits have minimums). Redeeming USDe for the underlying requires requesting a redemption and waiting through the cooldown period (currently 7 days) before claiming; a redemption fee may apply. The Ethena app shows current supported assets, minimums, fees and cooldown, which governance can change."
      },
      {
        "q": "Why is there a cooldown?",
        "a": "The backing is partly in hedged positions; freeing it for redemption takes time."
      },
      {
        "q": "Can I redeem on weekends or anytime?",
        "a": "Requests are accepted anytime but settle after the cooldown period."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-wsteth-unwrapping-rate.html",
        "t": "Why does unwrapping wstETH give me more than 1 stETH, and how do I turn it into ETH?",
        "d": "wstETH is a non-rebasing wrapper around stETH: unwrapping returns stETH at the vault's growing rate (getStETHByWstETH), so 1 wstETH is more…"
      },
      {
        "h": "/qa/crypto-pendle-pt-yt-maturity-redemption.html",
        "t": "What happens to Pendle PT and YT at maturity, and how do I redeem them?",
        "d": "At maturity a Pendle PT redeems for the underlying yield-bearing asset at the fixed rate and YT expires worthless; redeem in Pendle's app…"
      }
    ]
  },
  {
    "slug": "crypto-ethena-usde-custodian-off-exchange",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Pendle & Ethena",
    "question": "Why does Ethena keep backing assets with off-exchange custodians?",
    "shortQ": "Ethena's spot collateral sits with regulated custodians (such as Copper, Ceffu and others) using off-exchange settlement: the custodian holds the assets and provides collateral to exchanges through a tri-party arrangement, which reduces the risk of losing everything if an exchange fails. The short futures positions still sit on exchanges and carry exchange risk; Ethena publishes attestations of backing. Custodian risk, exchange risk and funding risk are the main things to understand.",
    "title": "Ethena Custodians: Off-Exchange Settlement and Counterparty Risk | AutoCat",
    "desc": "Ethena's spot collateral sits with regulated custodians (such as Copper, Ceffu and others) using off-exchange settlement: the custodian holds the assets and provides collateral to exchanges through a…",
    "keywords": "crypto ethena usde custodian off, defi · pendle & ethena, why does ethena keep backing assets with off-exchange custodians",
    "lede": "Off-exchange settlement keeps the majority of assets off exchange balances while the exchange receives collateral rights via the custodian.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Ethena's spot collateral sits with regulated custodians (such as Copper, Ceffu and others) using off-exchange settlement: the custodian holds the assets and provides collateral to exchanges through a tri-party arrangement, which reduces the risk of losing everything if an exchange fails."
      },
      {
        "b": "Most common cause.",
        "t": "USDe backing is assumed to be fully on exchange and at risk; most is custodied off-exchange."
      },
      {
        "b": "The fix.",
        "t": "Read Ethena's periodic attestations and the custodian list."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Off-exchange settlement keeps the majority of assets off exchange balances while the exchange receives collateral rights via the custodian."
        ],
        "code": {
          "lines": [
            "custodian (Copper/Ceffu) -> exchange margin via OES",
            "// backing attestations published",
            "// short perps on exchanges -> exchange risk remains"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "USDe backing is assumed to be fully on exchange and at risk; most is custodied off-exchange.",
          "Custodian risk is ignored; custodians can fail or be hacked.",
          "Attestations are treated as real-time audits; they are periodic."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read Ethena's periodic attestations and the custodian list.",
          "Understand the residual exchange and derivative risk.",
          "Keep position sizes appropriate for the risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Ethena keep backing assets with off-exchange custodians?",
        "a": "Ethena's spot collateral sits with regulated custodians (such as Copper, Ceffu and others) using off-exchange settlement: the custodian holds the assets and provides collateral to exchanges through a tri-party arrangement, which reduces the risk of losing everything if an exchange fails. The short futures positions still sit on exchanges and carry exchange risk; Ethena publishes attestations of backing. Custodian risk, exchange risk and funding risk are the main things to understand."
      },
      {
        "q": "What is off-exchange settlement?",
        "a": "A setup where the custodian holds assets but guarantees collateral to the exchange, so the exchange never holds the assets directly."
      },
      {
        "q": "Does this remove exchange risk?",
        "a": "It reduces it for the spot collateral; derivatives positions and margin still carry exchange counterparty risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-wsteth-unwrapping-rate.html",
        "t": "Why does unwrapping wstETH give me more than 1 stETH, and how do I turn it into ETH?",
        "d": "wstETH is a non-rebasing wrapper around stETH: unwrapping returns stETH at the vault's growing rate (getStETHByWstETH), so 1 wstETH is more…"
      },
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      }
    ]
  },
  {
    "slug": "crypto-lido-steth-rebase-rewards",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How does stETH rebase and pay staking rewards?",
    "shortQ": "stETH is Lido's liquid staking token: your stETH balance rebases (changes) once a day when Lido's oracle committee reports the validators' total rewards and penalties: the balance increases by your share of staking rewards minus the protocol fee (10% of rewards) and any slashing/penalties. Because the balance changes rather than a separate claim, stETH in a wallet grows over time; its price can deviate slightly from ETH on DEXs.",
    "title": "Lido stETH: Daily Oracle Reports and Rebasing Balance | AutoCat",
    "desc": "stETH is Lido's liquid staking token: your stETH balance rebases (changes) once a day when Lido's oracle committee reports the validators' total rewards and penalties: the balance increases by your…",
    "keywords": "crypto lido steth rebase rewards, defi · lst & restaking, how does steth rebase and pay staking rewards",
    "lede": "Lido distributes staking rewards by increasing the stETH supply via rebasing using oracle-reported consensus and execution layer rewards, with a protocol fee split to the treasury/operators.",
    "short": [
      {
        "b": "The short answer.",
        "t": "stETH is Lido's liquid staking token: your stETH balance rebases (changes) once a day when Lido's oracle committee reports the validators' total rewards and penalties: the balance increases by your share of staking rewards minus the protocol fee (10% of rewards) and any slashing/penalties."
      },
      {
        "b": "Most common cause.",
        "t": "stETH is expected to stay exactly equal to ETH in a wallet; the balance grows but the market price can depeg."
      },
      {
        "b": "The fix.",
        "t": "Hold stETH to earn staking rewards via rebasing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Lido distributes staking rewards by increasing the stETH supply via rebasing using oracle-reported consensus and execution layer rewards, with a protocol fee split to the treasury/operators."
        ],
        "code": {
          "lines": [
            "// daily oracle report -> stETH rebase",
            "// reward = staking rewards - protocol fee (10%)",
            "// penalty/slashing reduces balance",
            "",
            "// stETH balance changes, no claim needed"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "stETH is expected to stay exactly equal to ETH in a wallet; the balance grows but the market price can depeg.",
          "Rewards are assumed paid out separately; they are included in the rebasing balance.",
          "The oracle report timing is ignored; the balance updates once per day, not per block."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Hold stETH to earn staking rewards via rebasing.",
          "For a non-rebasing token use wstETH.",
          "Check stETH's DEX price before swapping."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does stETH rebase and pay staking rewards?",
        "a": "stETH is Lido's liquid staking token: your stETH balance rebases (changes) once a day when Lido's oracle committee reports the validators' total rewards and penalties: the balance increases by your share of staking rewards minus the protocol fee (10% of rewards) and any slashing/penalties. Because the balance changes rather than a separate claim, stETH in a wallet grows over time; its price can deviate slightly from ETH on DEXs."
      },
      {
        "q": "Is stETH a stablecoin?",
        "a": "No; its balance is staked ETH and its price follows ETH, with small pegs to ETH on markets."
      },
      {
        "q": "What happens on validator slashing?",
        "a": "Slashing reduces the reported rewards and can reduce stETH balances."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-frax-sfrxeth-cooldown-withdraw.html",
        "t": "Why does withdrawing sfrxETH take a cooldown, and how do I get ETH back from sfrxETH?",
        "d": "sfrxETH is an ERC-4626 vault over frxETH: redeeming shares for frxETH is immediate, but frxETH becomes ETH only through Frax's redemption…"
      },
      {
        "h": "/qa/crypto-staking-rocketpool-minipool-8-eth.html",
        "t": "How does a Rocket Pool minipool work with 8 ETH from the node operator?",
        "d": "An 8-ETH bonded minipool pairs 8 ETH of the node operator's own ETH with 24 ETH from the Rocket Pool deposit pool to fund a 32 ETH…"
      }
    ]
  },
  {
    "slug": "crypto-lido-steth-submit-vs-swap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "Should I stake ETH with Lido (submit) or buy stETH on a DEX?",
    "shortQ": "Staking directly with Lido (submit) deposits ETH and mints stETH 1:1 after the deposit is buffered; there is no fee on submit other than the protocol's staking fee taken from rewards, but you wait for the deposit queue/validator activation before rewards start. Buying stETH on a DEX gives instant stETH at the market price (which can be at a small discount or premium to ETH) plus swap fees/gas/slippage. When stETH trades at a discount, buying on a DEX can be cheaper than staking.",
    "title": "Lido stake vs DEX Swap: Queue, Price and Gas Compared | AutoCat",
    "desc": "Staking directly with Lido (submit) deposits ETH and mints stETH 1:1 after the deposit is buffered; there is no fee on submit other than the protocol's staking fee taken from rewards, but you wait…",
    "keywords": "crypto lido steth submit vs, defi · lst & restaking, should i stake eth with lido (submit) or buy steth on a dex",
    "lede": "Submit mints stETH from Lido's staking pool; a DEX swap transfers an existing stETH holder's position at market price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Staking directly with Lido (submit) deposits ETH and mints stETH 1:1 after the deposit is buffered; there is no fee on submit other than the protocol's staking fee taken from rewards, but you wait for the deposit queue/validator activation before rewards start."
      },
      {
        "b": "Most common cause.",
        "t": "Buying stETH on a DEX is assumed to be at exactly 1:1; premium/discount and fees apply."
      },
      {
        "b": "The fix.",
        "t": "Compare the stETH/ETH DEX rate with 1:1 before choosing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Submit mints stETH from Lido's staking pool; a DEX swap transfers an existing stETH holder's position at market price."
        ],
        "code": {
          "lines": [
            "// Lido submit",
            "lido.submit{value: eth}(referral)",
            "// DEX swap",
            "swap ETH/WETH -> stETH (Curve/Balancer/Uniswap)",
            "",
            "// compare stETH/ETH price and gas"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Buying stETH on a DEX is assumed to be at exactly 1:1; premium/discount and fees apply.",
          "Submit is expected to earn rewards instantly; rewards start after the deposit is staked.",
          "Both routes are assumed to have the same gas and slippage."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare the stETH/ETH DEX rate with 1:1 before choosing.",
          "For large amounts, split between staking and DEX liquidity.",
          "Check gas costs on the chosen route."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I stake ETH with Lido (submit) or buy stETH on a DEX?",
        "a": "Staking directly with Lido (submit) deposits ETH and mints stETH 1:1 after the deposit is buffered; there is no fee on submit other than the protocol's staking fee taken from rewards, but you wait for the deposit queue/validator activation before rewards start. Buying stETH on a DEX gives instant stETH at the market price (which can be at a small discount or premium to ETH) plus swap fees/gas/slippage. When stETH trades at a discount, buying on a DEX can be cheaper than staking."
      },
      {
        "q": "Is stETH from a DEX different?",
        "a": "No, it is the same token; you just acquired it from another holder."
      },
      {
        "q": "Does staking have a lockup?",
        "a": "No, stETH is liquid; withdrawals via the Lido withdrawal queue take days."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-compounding-credentials-0x02.html",
        "t": "What are 0x02 compounding withdrawal credentials, and how do I switch a 0x01 validator to 0x02?",
        "d": "0x02 is the Pectra withdrawal credential that lets an Ethereum validator compound rewards up to 2,048 ETH instead of capping effective…"
      },
      {
        "h": "/qa/crypto-frax-sfrxeth-cooldown-withdraw.html",
        "t": "Why does withdrawing sfrxETH take a cooldown, and how do I get ETH back from sfrxETH?",
        "d": "sfrxETH is an ERC-4626 vault over frxETH: redeeming shares for frxETH is immediate, but frxETH becomes ETH only through Frax's redemption…"
      }
    ]
  },
  {
    "slug": "crypto-lido-wsteth-exchange-rate-wrap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How is the wstETH rate to stETH determined?",
    "shortQ": "wstETH is a non-rebasing wrapper of stETH: you wrap stETH and get wstETH at the current rate (stETH per wstETH), which increases over time as staking rewards accrue (stETH balance rebases but wstETH balance stays fixed). To convert, use Lido's wrap/unwrap functions or the rate from the wstETH contract; wstETH is used widely as DeFi collateral because its balance is stable while its value grows in stETH terms.",
    "title": "wstETH: Wrapped stETH and Its Growing Exchange Rate | AutoCat",
    "desc": "wstETH is a non-rebasing wrapper of stETH: you wrap stETH and get wstETH at the current rate (stETH per wstETH), which increases over time as staking rewards accrue (stETH balance rebases but wstETH…",
    "keywords": "crypto lido wsteth exchange rate, defi · lst & restaking, how is the wsteth rate to steth determined",
    "lede": "wstETH's exchange rate = stETH staked in the wrapper / wstETH supply; it grows with stETH rebases and is used by Aave etc. to value collateral.",
    "short": [
      {
        "b": "The short answer.",
        "t": "wstETH is a non-rebasing wrapper of stETH: you wrap stETH and get wstETH at the current rate (stETH per wstETH), which increases over time as staking rewards accrue (stETH balance rebases but wstETH balance stays fixed)."
      },
      {
        "b": "Most common cause.",
        "t": "wstETH balance is expected to grow; it stays fixed and its rate grows."
      },
      {
        "b": "The fix.",
        "t": "Use the contract rate (getStETHByWstETH / getWstETHByStETH) for conversions."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "wstETH's exchange rate = stETH staked in the wrapper / wstETH supply; it grows with stETH rebases and is used by Aave etc. to value collateral."
        ],
        "code": {
          "lines": [
            "wstETH = wrap(stETH)  // rate = stETH per wstETH",
            "unwrap: wstETH -> stETH at current rate",
            "// wstETH balance constant; stETH value grows",
            "",
            "// Lido: wstETH.getStETHByWstETH(amount)"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "wstETH balance is expected to grow; it stays fixed and its rate grows.",
          "The wstETH:stETH rate is assumed to be 1:1 forever.",
          "The wrapped token is unwrapped directly for ETH; unwrap gives stETH."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the contract rate (getStETHByWstETH / getWstETHByStETH) for conversions.",
          "Use wstETH for DeFi collateral to avoid rebasing accounting issues.",
          "Unwrap to stETH then withdraw via the Lido queue if you need ETH."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the wstETH rate to stETH determined?",
        "a": "wstETH is a non-rebasing wrapper of stETH: you wrap stETH and get wstETH at the current rate (stETH per wstETH), which increases over time as staking rewards accrue (stETH balance rebases but wstETH balance stays fixed). To convert, use Lido's wrap/unwrap functions or the rate from the wstETH contract; wstETH is used widely as DeFi collateral because its balance is stable while its value grows in stETH terms."
      },
      {
        "q": "Can wstETH be redeemed for ETH directly?",
        "a": "Through Lido's withdrawal queue: unwrap to stETH, request withdrawal, claim ETH after finalization."
      },
      {
        "q": "Why do DeFi protocols prefer wstETH?",
        "a": "Its balance is non-rebasing, which simplifies lending accounting and share pricing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-lrt-leverage-loop-liquidation.html",
        "t": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
        "d": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position…"
      },
      {
        "h": "/qa/crypto-rocketpool-reth-mint-pool-full.html",
        "t": "Why does Rocket Pool say the deposit pool is full when I try to mint rETH?",
        "d": "Rocket Pool mints rETH from ETH sent to its deposit pool only while the pool is under its cap; when the pool is full the deposit reverts…"
      }
    ]
  },
  {
    "slug": "crypto-rocketpool-reth-exchange-rate",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How does Rocket Pool's rETH exchange rate grow?",
    "shortQ": "rETH is Rocket Pool's liquid staking token: its exchange rate to ETH increases as the protocol earns staking rewards (minus the node operator commission and protocol share), so 1 rETH is worth more ETH over time; the token is non-rebasing. You can mint rETH by depositing ETH into Rocket Pool's deposit pool (if it has capacity; otherwise you wait or buy on a DEX), and the mint rate comes from the network's total ETH value divided by rETH supply.",
    "title": "Rocket Pool rETH: Non-Rebasing Exchange Rate and Deposit Pool | AutoCat",
    "desc": "rETH is Rocket Pool's liquid staking token: its exchange rate to ETH increases as the protocol earns staking rewards (minus the node operator commission and protocol share), so 1 rETH is worth more…",
    "keywords": "crypto rocketpool reth exchange rate, defi · lst & restaking, how does rocket pool's reth exchange rate grow",
    "lede": "rETH's exchange rate = total ETH backing / rETH supply; rewards increase the backing while node operators keep a commission (e.g. 14% on their portion).",
    "short": [
      {
        "b": "The short answer.",
        "t": "rETH is Rocket Pool's liquid staking token: its exchange rate to ETH increases as the protocol earns staking rewards (minus the node operator commission and protocol share), so 1 rETH is worth more ETH over time; the token is non-rebasing."
      },
      {
        "b": "Most common cause.",
        "t": "rETH balance is expected to grow; the rate grows instead."
      },
      {
        "b": "The fix.",
        "t": "Check the Rocket Pool deposit pool capacity before depositing."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "rETH's exchange rate = total ETH backing / rETH supply; rewards increase the backing while node operators keep a commission (e.g. 14% on their portion)."
        ],
        "code": {
          "lines": [
            "// mint: deposit pool ETH -> rETH at current rate",
            "// rate increases with rewards",
            "// deposit pool can be full/capped -> DEX purchase",
            "",
            "// rETH.getExchangeRate()"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "rETH balance is expected to grow; the rate grows instead.",
          "Deposits are assumed always open; the deposit pool can be full.",
          "The exchange rate is assumed to rise every block; it updates on deposits/reports."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the Rocket Pool deposit pool capacity before depositing.",
          "Compare the DEX rETH/ETH price with the mint rate.",
          "Hold rETH for staking exposure with a stable balance."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Rocket Pool's rETH exchange rate grow?",
        "a": "rETH is Rocket Pool's liquid staking token: its exchange rate to ETH increases as the protocol earns staking rewards (minus the node operator commission and protocol share), so 1 rETH is worth more ETH over time; the token is non-rebasing. You can mint rETH by depositing ETH into Rocket Pool's deposit pool (if it has capacity; otherwise you wait or buy on a DEX), and the mint rate comes from the network's total ETH value divided by rETH supply."
      },
      {
        "q": "What if the deposit pool is full?",
        "a": "You cannot mint new rETH at that moment; buy rETH on a DEX or wait for capacity."
      },
      {
        "q": "Does Rocket Pool have a withdrawal queue?",
        "a": "Yes; rETH can be burnt for ETH via the protocol when liquidity is available, otherwise via a DEX or the withdrawal system."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Why does a Lido stETH withdrawal take days, and how do I claim my ETH?",
        "d": "Lido's withdrawal is a queue: you request a withdrawal, the request is finalized when Lido oracles report the next time, and you then claim…"
      },
      {
        "h": "/qa/crypto-airdrop-restaking-points-on-points-double-count.html",
        "t": "Why do restaking and LP positions earn points on top of points?",
        "d": "Points stack because several programs reward the same capital at different layers: depositing ETH into a liquid restaking token can earn…"
      }
    ]
  },
  {
    "slug": "crypto-eigenlayer-restaking-slashing-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "What is slashing risk in EigenLayer restaking?",
    "shortQ": "Restaking lets you delegate staked ETH or LSTs to EigenLayer operators who secure Actively Validated Services (AVSs). With EigenLayer's slashing feature, an AVS can penalize (slash) a misbehaving operator's restaked stake up to the operator's set allocation, which reduces the underlying LST/ETH of delegators. Slashing conditions are defined by each AVS and the operator's opt-in; delegators should review operator/AVS rules and the withdrawal delay before delegating.",
    "title": "EigenLayer Slashing: AVS Penalties and Withdrawal Delay | AutoCat",
    "desc": "Restaking lets you delegate staked ETH or LSTs to EigenLayer operators who secure Actively Validated Services (AVSs).",
    "keywords": "crypto eigenlayer restaking slashing risk, defi · lst & restaking, what is slashing risk in eigenlayer restaking",
    "lede": "EigenLayer holds shares of restaked assets and applies slashing via the AllocationManager/AVS contracts; withdrawals go through a delay/escrow queue.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Restaking lets you delegate staked ETH or LSTs to EigenLayer operators who secure Actively Validated Services (AVSs)."
      },
      {
        "b": "Most common cause.",
        "t": "Restaking is assumed risk-free extra yield; slashing can reduce principal."
      },
      {
        "b": "The fix.",
        "t": "Review the operator's AVS opt-ins and slashing conditions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "EigenLayer holds shares of restaked assets and applies slashing via the AllocationManager/AVS contracts; withdrawals go through a delay/escrow queue."
        ],
        "code": {
          "lines": [
            "// delegate ETH/LST -> operator -> AVS",
            "// AVS slashing -> operator's restaked stake reduced",
            "// withdrawals: ~7-day delay (escrow)",
            "",
            "// check operator opt-ins and AVS slashing conditions"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Restaking is assumed risk-free extra yield; slashing can reduce principal.",
          "The operator's opt-ins are ignored; an AVS with harsh slashing can affect your stake.",
          "Withdrawal is assumed instant; there is a delay."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Review the operator's AVS opt-ins and slashing conditions.",
          "Diversify operators and AVSs.",
          "Keep the withdrawal delay in mind for liquidity planning."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is slashing risk in EigenLayer restaking?",
        "a": "Restaking lets you delegate staked ETH or LSTs to EigenLayer operators who secure Actively Validated Services (AVSs). With EigenLayer's slashing feature, an AVS can penalize (slash) a misbehaving operator's restaked stake up to the operator's set allocation, which reduces the underlying LST/ETH of delegators. Slashing conditions are defined by each AVS and the operator's opt-in; delegators should review operator/AVS rules and the withdrawal delay before delegating."
      },
      {
        "q": "Who can slash my stake?",
        "a": "The AVSs that your operator has opted into, within the limits those AVSs are granted."
      },
      {
        "q": "Does the operator take my funds?",
        "a": "Operators control delegated stake for validation but withdrawals and slashing are governed by protocol contracts; choose operators you trust."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      },
      {
        "h": "/qa/crypto-eth-compounding-credentials-0x02.html",
        "t": "What are 0x02 compounding withdrawal credentials, and how do I switch a 0x01 validator to 0x02?",
        "d": "0x02 is the Pectra withdrawal credential that lets an Ethereum validator compound rewards up to 2,048 ETH instead of capping effective…"
      }
    ]
  },
  {
    "slug": "crypto-eigenlayer-withdrawal-delay-escrow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How does the EigenLayer withdrawal delay work?",
    "shortQ": "Withdrawing restaked assets from EigenLayer takes two steps: you queue a withdrawal (shares are moved into escrow and stop earning rewards), and after the escrow delay (about 7 days) you can complete/claim the withdrawal as tokens. The delay lets AVSs and the protocol process any pending slashing before funds leave. Withdrawing can be done from the DelegationManager (undelegate then queueWithdrawals, completeQueuedWithdrawal).",
    "title": "EigenLayer Withdrawals: Escrow Period and Claim Steps | AutoCat",
    "desc": "Withdrawing restaked assets from EigenLayer takes two steps: you queue a withdrawal (shares are moved into escrow and stop earning rewards), and after the escrow delay (about 7 days) you can…",
    "keywords": "crypto eigenlayer withdrawal delay escrow, defi · lst & restaking, how does the eigenlayer withdrawal delay work",
    "lede": "EigenLayer's withdrawal queue locks shares for the delay period so slashing obligations can be settled; completion sends the underlying tokens.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Withdrawing restaked assets from EigenLayer takes two steps: you queue a withdrawal (shares are moved into escrow and stop earning rewards), and after the escrow delay (about 7 days) you can complete/claim the withdrawal as tokens."
      },
      {
        "b": "Most common cause.",
        "t": "Withdrawal is expected to be instant; there is a ~7-day delay."
      },
      {
        "b": "The fix.",
        "t": "Queue withdrawals and set a reminder to complete them after the delay."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "EigenLayer's withdrawal queue locks shares for the delay period so slashing obligations can be settled; completion sends the underlying tokens."
        ],
        "code": {
          "lines": [
            "// step 1: undelegate (if delegated) + queueWithdrawals",
            "// step 2: wait ~7 days",
            "// step 3: completeQueuedWithdrawal",
            "",
            "// shares in escrow no longer earn rewards"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Withdrawal is expected to be instant; there is a ~7-day delay.",
          "The withdrawal is queued but never completed and the user thinks funds are lost.",
          "Rewards during the escrow period are expected; shares stop earning."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Queue withdrawals and set a reminder to complete them after the delay.",
          "Complete the withdrawal on the EigenLayer app or via the contract.",
          "Account for the delay in liquidity planning."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the EigenLayer withdrawal delay work?",
        "a": "Withdrawing restaked assets from EigenLayer takes two steps: you queue a withdrawal (shares are moved into escrow and stop earning rewards), and after the escrow delay (about 7 days) you can complete/claim the withdrawal as tokens. The delay lets AVSs and the protocol process any pending slashing before funds leave. Withdrawing can be done from the DelegationManager (undelegate then queueWithdrawals, completeQueuedWithdrawal)."
      },
      {
        "q": "Can I cancel a queued withdrawal?",
        "a": "Check EigenLayer's docs for the current rules; once queued, the shares are in escrow until completion."
      },
      {
        "q": "Do rewards stop once queued?",
        "a": "Yes; shares in the withdrawal queue do not earn restaking rewards."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "What is the difference between stETH and wstETH, and why does one balance grow?",
        "d": "stETH is a rebasing token: its balance in your wallet increases daily when Lido reports rewards through shares, while wstETH is the…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "crypto-etherfi-weeth-restaking",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "What is ether.fi's weETH and how does it earn rewards?",
    "shortQ": "ether.fi is a liquid restaking protocol: deposit ETH and receive eETH (a rebasing liquid restaking token) or wrap it into weETH (non-rebasing). The ETH is staked with Ethereum validators and restaked via EigenLayer (and other AVSs), so weETH's value in ETH grows from staking rewards plus restaking/AVS rewards; withdrawals go through an NFT-based withdrawal queue (with a delay) and weETH trades on DEXs against ETH.",
    "title": "ether.fi weETH: Liquid Restaking Token and Restaking Yield | AutoCat",
    "desc": "ether.fi is a liquid restaking protocol: deposit ETH and receive eETH (a rebasing liquid restaking token) or wrap it into weETH (non-rebasing).",
    "keywords": "crypto etherfi weeth restaking, defi · lst & restaking, what is ether.fi's weeth and how does it earn rewards",
    "lede": "weETH's exchange rate to ETH grows with staking and restaking rewards; deposits mint eETH/weETH via the ether.fi liquidity pool.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ether.fi is a liquid restaking protocol: deposit ETH and receive eETH (a rebasing liquid restaking token) or wrap it into weETH (non-rebasing)."
      },
      {
        "b": "Most common cause.",
        "t": "weETH is expected to be redeemable instantly for ETH; withdrawals use a queue."
      },
      {
        "b": "The fix.",
        "t": "Compare weETH's DEX price to its ETH rate."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "weETH's exchange rate to ETH grows with staking and restaking rewards; deposits mint eETH/weETH via the ether.fi liquidity pool."
        ],
        "code": {
          "lines": [
            "ETH -> eETH (rebasing) or weETH (wrapped, non-rebasing)",
            "// weETH/ETH rate grows with rewards",
            "// withdraw: NFT request in the withdrawal queue",
            "",
            "// weETH used as DeFi collateral (Aave etc.)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "weETH is expected to be redeemable instantly for ETH; withdrawals use a queue.",
          "Restaking rewards are assumed risk-free; slashing and AVS risks apply.",
          "eETH and weETH are treated as the same token."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare weETH's DEX price to its ETH rate.",
          "Understand the withdrawal NFT queue and delay.",
          "Check ether.fi's restaking setup and risk parameters."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ether.fi's weETH and how does it earn rewards?",
        "a": "ether.fi is a liquid restaking protocol: deposit ETH and receive eETH (a rebasing liquid restaking token) or wrap it into weETH (non-rebasing). The ETH is staked with Ethereum validators and restaked via EigenLayer (and other AVSs), so weETH's value in ETH grows from staking rewards plus restaking/AVS rewards; withdrawals go through an NFT-based withdrawal queue (with a delay) and weETH trades on DEXs against ETH."
      },
      {
        "q": "Can I use weETH as collateral?",
        "a": "Yes, weETH is accepted as collateral on several lending markets (e.g., Aave) with ETH-correlated parameters."
      },
      {
        "q": "Does weETH rebase?",
        "a": "No; weETH is the wrapped non-rebasing version, its rate grows instead."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      },
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      }
    ]
  },
  {
    "slug": "crypto-lrt-depeg-during-liquidation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "Why do LRTs depeg when the market drops or liquidations happen?",
    "shortQ": "LRTs (weETH, ezETH, rswETH and others) trade at a small premium/discount to their ETH redemption rate. In a market crash or liquidation cascade, leveraged holders are liquidated and sell LRTs into DEX pools; withdrawals from the LRT protocol are delayed (queue), so the DEX price falls below the redemption rate (depeg). Arbitrageurs then buy the discount and wait for redemption to capture the spread, but the discount can widen when liquidity is thin.",
    "title": "LRT Depeg: Liquidity Crunch and Forced Selling in Panic | AutoCat",
    "desc": "LRTs (weETH, ezETH, rswETH and others) trade at a small premium/discount to their ETH redemption rate.",
    "keywords": "crypto lrt depeg during liquidation, defi · lst & restaking, why do lrts depeg when the market drops or liquidations happen",
    "lede": "The LRT redemption rate is fixed by the protocol's backing, but its market price is set by DEX supply/demand; delays in redemption keep the discount from closing instantly.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LRTs (weETH, ezETH, rswETH and others) trade at a small premium/discount to their ETH redemption rate."
      },
      {
        "b": "Most common cause.",
        "t": "An LRT discount is treated as a loss; it can be bought and redeemed at the full rate (after the queue)."
      },
      {
        "b": "The fix.",
        "t": "Check the protocol's redemption rate and queue status."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The LRT redemption rate is fixed by the protocol's backing, but its market price is set by DEX supply/demand; delays in redemption keep the discount from closing instantly."
        ],
        "code": {
          "lines": [
            "// LRT fair value = protocol exchange rate (ETH)",
            "// DEX price can trade at a discount during stress",
            "// redemption queue -> delayed arbitrage"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "An LRT discount is treated as a loss; it can be bought and redeemed at the full rate (after the queue).",
          "Lending protocols using the DEX price as oracle overstate/understate collateral.",
          "The depeg is assumed to be permanent."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the protocol's redemption rate and queue status.",
          "For collateral, use protocols that value LRTs by their redemption rate.",
          "Don't panic sell into a discount; consider redemption."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do LRTs depeg when the market drops or liquidations happen?",
        "a": "LRTs (weETH, ezETH, rswETH and others) trade at a small premium/discount to their ETH redemption rate. In a market crash or liquidation cascade, leveraged holders are liquidated and sell LRTs into DEX pools; withdrawals from the LRT protocol are delayed (queue), so the DEX price falls below the redemption rate (depeg). Arbitrageurs then buy the discount and wait for redemption to capture the spread, but the discount can widen when liquidity is thin."
      },
      {
        "q": "Can I profit from a depeg?",
        "a": "Buying below the redemption rate and redeeming (after the queue) captures the spread if the protocol remains solvent."
      },
      {
        "q": "Are LRTs safe collateral?",
        "a": "They carry smart-contract, slashing and depeg risks; lenders adjust LTVs and oracles accordingly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      },
      {
        "h": "/qa/crypto-airdrop-restaking-points-on-points-double-count.html",
        "t": "Why do restaking and LP positions earn points on top of points?",
        "d": "Points stack because several programs reward the same capital at different layers: depositing ETH into a liquid restaking token can earn…"
      }
    ]
  },
  {
    "slug": "crypto-lrt-withdrawal-claim-nft",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How does the LRT withdrawal NFT claim work (ether.fi / Renzo etc.)?",
    "shortQ": "Withdrawing from liquid restaking protocols like ether.fi is a multi-step process: you request a withdrawal on the protocol, which burns your eETH/weETH (or ezETH) and mints an NFT representing the claim; the protocol processes the request in its queue (waiting for validator exits and restaking withdrawals), then you finalize/claim the NFT and receive ETH. The NFT can be traded in some cases, and there is a fee for instant exits via DEX liquidity.",
    "title": "LRT Withdrawal NFT: Queue, Finalize and Claim | AutoCat",
    "desc": "Withdrawing from liquid restaking protocols like ether.fi is a multi-step process: you request a withdrawal on the protocol, which burns your eETH/weETH (or ezETH) and mints an NFT representing the…",
    "keywords": "crypto lrt withdrawal claim nft, defi · lst & restaking, how does the lrt withdrawal nft claim work (ether.fi / renzo etc.)",
    "lede": "The withdrawal NFT records the claim amount and request; when liquidity and validators are ready the protocol lets the NFT holder claim the underlying.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Withdrawing from liquid restaking protocols like ether.fi is a multi-step process: you request a withdrawal on the protocol, which burns your eETH/weETH (or ezETH) and mints an NFT representing the claim; the protocol processes the request in its queue (waiting for validator exits and restaking withdrawals), then you finalize/claim the NFT and receive ETH."
      },
      {
        "b": "Most common cause.",
        "t": "Withdrawal is expected to be instant; the queue and finalization can take days."
      },
      {
        "b": "The fix.",
        "t": "Follow the protocol's withdrawal page and claim when finalization completes."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The withdrawal NFT records the claim amount and request; when liquidity and validators are ready the protocol lets the NFT holder claim the underlying."
        ],
        "code": {
          "lines": [
            "// step 1: request withdrawal -> NFT minted",
            "// step 2: protocol finalizes (queue + validator exits)",
            "// step 3: claim NFT -> ETH",
            "",
            "// alternative: swap weETH -> ETH on DEX"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Withdrawal is expected to be instant; the queue and finalization can take days.",
          "The NFT is held but never claimed and the user thinks funds are lost.",
          "The claim is for the wrong amount because the exchange rate changed."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Follow the protocol's withdrawal page and claim when finalization completes.",
          "For instant liquidity, sell the LRT on a DEX (at a possible discount).",
          "Keep the withdrawal NFT safe; it is the claim."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the LRT withdrawal NFT claim work (ether.fi / Renzo etc.)?",
        "a": "Withdrawing from liquid restaking protocols like ether.fi is a multi-step process: you request a withdrawal on the protocol, which burns your eETH/weETH (or ezETH) and mints an NFT representing the claim; the protocol processes the request in its queue (waiting for validator exits and restaking withdrawals), then you finalize/claim the NFT and receive ETH. The NFT can be traded in some cases, and there is a fee for instant exits via DEX liquidity."
      },
      {
        "q": "Can I sell the withdrawal NFT?",
        "a": "Some protocols allow transferring/selling the NFT; check the specific protocol."
      },
      {
        "q": "How long does the queue take?",
        "a": "It depends on validator exit queues and restaking withdrawal delays; often days."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-staking-yield-source.html",
        "t": "Where does staking yield actually come from?",
        "d": "Staking yield comes from new token issuance (inflation), transaction fees and priority fees, and sometimes MEV or tips. A validator or…"
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "How does EigenLayer delegation to an operator work, and what can be slashed?",
        "d": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated…"
      }
    ]
  },
  {
    "slug": "crypto-restaking-points-avs-rewards",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How do restaking points and AVS rewards work for delegators?",
    "shortQ": "Restaking protocols and AVSs often reward delegators with points (which may convert to airdrops), AVS incentive tokens or protocol tokens. Points accrue based on the amount restaked, time and sometimes operator/AVS choice; they are not guaranteed value and conversion rules are set by each project. Actual AVS rewards (fees paid for security) are small and emerging; much of the advertised yield so far comes from points/airdrop anticipation rather than cash fees.",
    "title": "Restaking Rewards: Points, AVS Incentives and Token Airdrops | AutoCat",
    "desc": "Restaking protocols and AVSs often reward delegators with points (which may convert to airdrops), AVS incentive tokens or protocol tokens.",
    "keywords": "crypto restaking points avs rewards, defi · lst & restaking, how do restaking points and avs rewards work for delegators",
    "lede": "Points are off-chain accounting by the protocol; AVS rewards are payments to operators/delegators for securing the service, governed by each AVS.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Restaking protocols and AVSs often reward delegators with points (which may convert to airdrops), AVS incentive tokens or protocol tokens."
      },
      {
        "b": "Most common cause.",
        "t": "Points are assumed to equal future dollar value; conversion is uncertain."
      },
      {
        "b": "The fix.",
        "t": "Treat points as speculative bonus, not predictable yield."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Points are off-chain accounting by the protocol; AVS rewards are payments to operators/delegators for securing the service, governed by each AVS."
        ],
        "code": {
          "lines": [
            "// points: per ETH per day, sometimes boosted",
            "// AVS incentive tokens: distributed to delegators via operators",
            "// airdrops: conversion of points at TGE"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Points are assumed to equal future dollar value; conversion is uncertain.",
          "Only points are counted and the actual restaking fee yield is ignored.",
          "Operator choice doesn't affect rewards; some operators opt into extra AVS rewards."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat points as speculative bonus, not predictable yield.",
          "Check the operator's AVS opt-ins for rewards and slashing risk.",
          "Track each protocol's distribution announcements."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do restaking points and AVS rewards work for delegators?",
        "a": "Restaking protocols and AVSs often reward delegators with points (which may convert to airdrops), AVS incentive tokens or protocol tokens. Points accrue based on the amount restaked, time and sometimes operator/AVS choice; they are not guaranteed value and conversion rules are set by each project. Actual AVS rewards (fees paid for security) are small and emerging; much of the advertised yield so far comes from points/airdrop anticipation rather than cash fees."
      },
      {
        "q": "Are points transferable?",
        "a": "No, they are off-chain accounting tied to your restaked position on the protocol."
      },
      {
        "q": "Do AVS rewards pay in ETH?",
        "a": "Each AVS sets its own reward token/method; check the specific AVS."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-compounding-credentials-0x02.html",
        "t": "What are 0x02 compounding withdrawal credentials, and how do I switch a 0x01 validator to 0x02?",
        "d": "0x02 is the Pectra withdrawal credential that lets an Ethereum validator compound rewards up to 2,048 ETH instead of capping effective…"
      },
      {
        "h": "/qa/crypto-staking-rocketpool-minipool-8-eth.html",
        "t": "How does a Rocket Pool minipool work with 8 ETH from the node operator?",
        "d": "An 8-ETH bonded minipool pairs 8 ETH of the node operator's own ETH with 24 ETH from the Rocket Pool deposit pool to fund a 32 ETH…"
      }
    ]
  },
  {
    "slug": "crypto-lido-withdrawal-queue-nft-claim",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "How do I withdraw ETH from Lido using the withdrawal queue?",
    "shortQ": "To turn stETH (or wstETH after unwrapping) into ETH via Lido, you request a withdrawal on the WithdrawalQueueERC721: your stETH is locked/burned and you get a request NFT; Lido's oracles then finalize the request as validators exit and funds become available, and you claim the ETH from the NFT (or the app does it for you). The queue can take from a day to several days depending on validator exit queues; claiming is permissionless.",
    "title": "Lido Withdrawal Queue: Request NFT, Finalize, Claim ETH | AutoCat",
    "desc": "To turn stETH (or wstETH after unwrapping) into ETH via Lido, you request a withdrawal on the WithdrawalQueueERC721: your stETH is locked/burned and you get a request NFT; Lido's oracles then…",
    "keywords": "crypto lido withdrawal queue nft, defi · lst & restaking, how do i withdraw eth from lido using the withdrawal queue",
    "lede": "The withdrawal queue matches requests with available ETH from exited validators; the NFT records the claim amount and is claimable after finalization.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To turn stETH (or wstETH after unwrapping) into ETH via Lido, you request a withdrawal on the WithdrawalQueueERC721: your stETH is locked/burned and you get a request NFT; Lido's oracles then finalize the request as validators exit and funds become available, and you claim the ETH from the NFT (or the app does it for you)."
      },
      {
        "b": "Most common cause.",
        "t": "Withdrawal is expected instantly; the queue takes days when many are exiting."
      },
      {
        "b": "The fix.",
        "t": "Use the Lido app's Withdraw tab; it handles request and claim."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The withdrawal queue matches requests with available ETH from exited validators; the NFT records the claim amount and is claimable after finalization."
        ],
        "code": {
          "lines": [
            "// Lido withdrawal flow",
            "requestWithdrawals(amounts, owner) -> requestId (NFT)",
            "// wait for oracle finalization",
            "claimWithdrawal(requestId) -> ETH",
            "",
            "// or swap stETH on a DEX for instant exit"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Withdrawal is expected instantly; the queue takes days when many are exiting.",
          "The request NFT is held but not claimed after finalization.",
          "wstETH is requested directly; it must be unwrapped to stETH first."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Lido app's Withdraw tab; it handles request and claim.",
          "Monitor request finalization status; claim when finalizable.",
          "For immediate exit, compare with a DEX swap price."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I withdraw ETH from Lido using the withdrawal queue?",
        "a": "To turn stETH (or wstETH after unwrapping) into ETH via Lido, you request a withdrawal on the WithdrawalQueueERC721: your stETH is locked/burned and you get a request NFT; Lido's oracles then finalize the request as validators exit and funds become available, and you claim the ETH from the NFT (or the app does it for you). The queue can take from a day to several days depending on validator exit queues; claiming is permissionless."
      },
      {
        "q": "Is Lido staking locked?",
        "a": "No; stETH is liquid via DEXs, while direct withdrawal uses the queue."
      },
      {
        "q": "Can anyone claim a finalized request?",
        "a": "Yes, claims are permissionless and send ETH to the NFT owner."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "Why is my restaked ETH locked in an EigenLayer 7-day withdrawal escrow?",
        "d": "EigenLayer holds withdrawn shares for a protocol-set withdrawal delay — 7 days on mainnet — so slashing and operator faults can still be…"
      },
      {
        "h": "/qa/crypto-tokenomics-staking-yield-source.html",
        "t": "Where does staking yield actually come from?",
        "d": "Staking yield comes from new token issuance (inflation), transaction fees and priority fees, and sometimes MEV or tips. A validator or…"
      }
    ]
  },
  {
    "slug": "crypto-steth-eth-peg-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · LST & Restaking",
    "question": "Why does stETH trade slightly below or above ETH and who arbitrages it?",
    "shortQ": "stETH is redeemable for ETH at the protocol rate (1:1 minus no fee via withdrawal queue, but with a wait), so its market price stays close to ETH. Tiny discounts appear when large holders sell stETH for ETH quickly, when withdrawals are delayed, or during market stress; arbitrageurs buy discounted stETH, request withdrawals (or use other routes) and claim ETH later, pushing the price back. Premiums can appear when staking demand is high.",
    "title": "stETH/ETH Peg: Premium, Discount and Arbitrage Mechanics | AutoCat",
    "desc": "stETH is redeemable for ETH at the protocol rate (1:1 minus no fee via withdrawal queue, but with a wait), so its market price stays close to ETH.",
    "keywords": "crypto steth eth peg arbitrage, defi · lst & restaking, why does steth trade slightly below or above eth and who arbitrages it",
    "lede": "The redeemability and withdrawal queue anchor the price; temporary imbalances move the DEX price around the peg.",
    "short": [
      {
        "b": "The short answer.",
        "t": "stETH is redeemable for ETH at the protocol rate (1:1 minus no fee via withdrawal queue, but with a wait), so its market price stays close to ETH."
      },
      {
        "b": "Most common cause.",
        "t": "stETH is expected to be exactly 1:1 at all times; during stress discounts widen."
      },
      {
        "b": "The fix.",
        "t": "Check the stETH/ETH DEX rate before swapping."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The redeemability and withdrawal queue anchor the price; temporary imbalances move the DEX price around the peg."
        ],
        "code": {
          "lines": [
            "// peg anchor: withdrawal queue -> 1 stETH = 1 ETH (delayed)",
            "// DEX price: can differ by 0.1-1% normally",
            "// discount -> buy stETH, request withdrawal, claim ETH"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "stETH is expected to be exactly 1:1 at all times; during stress discounts widen.",
          "A discount is treated as permanent loss; it may close as arbitrage works.",
          "Withdrawal delays are ignored in the arbitrage calculation."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the stETH/ETH DEX rate before swapping.",
          "For peg arbitrage, factor in the withdrawal delay and gas.",
          "Use large liquid pools (Curve, Balancer, Uniswap) for size."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does stETH trade slightly below or above ETH and who arbitrages it?",
        "a": "stETH is redeemable for ETH at the protocol rate (1:1 minus no fee via withdrawal queue, but with a wait), so its market price stays close to ETH. Tiny discounts appear when large holders sell stETH for ETH quickly, when withdrawals are delayed, or during market stress; arbitrageurs buy discounted stETH, request withdrawals (or use other routes) and claim ETH later, pushing the price back. Premiums can appear when staking demand is high."
      },
      {
        "q": "Is stETH redeemable 1:1 for ETH?",
        "a": "Yes through the Lido withdrawal queue at 1:1, after the queue finalizes."
      },
      {
        "q": "Who are the arbitrageurs?",
        "a": "Market makers, staking protocols and large holders who can wait for the withdrawal queue."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "What is the difference between stETH and wstETH, and why does one balance grow?",
        "d": "stETH is a rebasing token: its balance in your wallet increases daily when Lido reports rewards through shares, while wstETH is the…"
      },
      {
        "h": "/qa/crypto-frax-sfrxeth-cooldown-withdraw.html",
        "t": "Why does withdrawing sfrxETH take a cooldown, and how do I get ETH back from sfrxETH?",
        "d": "sfrxETH is an ERC-4626 vault over frxETH: redeeming shares for frxETH is immediate, but frxETH becomes ETH only through Frax's redemption…"
      }
    ]
  },
  {
    "slug": "crypto-impermanent-loss-formula-price-ratio",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How is impermanent loss calculated from the price ratio?",
    "shortQ": "For a constant-product (v2-style) pool with a 50/50 weight, impermanent loss = 2√k / (1 + k) − 1 where k is the price ratio (new price / old price) of the two assets. For example, a 2× price ratio gives 2√2/3 − 1 ≈ −5.7% versus holding; a 4× ratio gives 2·2/5 − 1 = −20%. The loss is relative to holding the initial assets, and it is realized only when you withdraw at the changed price.",
    "title": "Impermanent Loss Formula: Price Ratio and LP vs Hold | AutoCat",
    "desc": "For a constant-product (v2-style) pool with a 50/50 weight, impermanent loss = 2√k / (1 + k) − 1 where k is the price ratio (new price / old price) of the two assets.",
    "keywords": "crypto impermanent loss formula price, defi · liquidation & il, how is impermanent loss calculated from the price ratio",
    "lede": "The LP position's value is √(k) scaled; holding value grows linearly with price, so the gap is the IL.",
    "short": [
      {
        "b": "The short answer.",
        "t": "For a constant-product (v2-style) pool with a 50/50 weight, impermanent loss = 2√k / (1 + k) − 1 where k is the price ratio (new price / old price) of the two assets."
      },
      {
        "b": "Most common cause.",
        "t": "Impermanent loss is computed in USD rather than as a ratio versus holding; USD price moves don't cause IL."
      },
      {
        "b": "The fix.",
        "t": "Compute IL for the expected price range before providing liquidity."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The LP position's value is √(k) scaled; holding value grows linearly with price, so the gap is the IL."
        ],
        "code": {
          "lines": [
            "k = newPrice / oldPrice",
            "IL = 2 * sqrt(k) / (1 + k) - 1",
            "k = 2 -> -5.7%; k = 4 -> -20%; k = 0.5 -> -5.7%",
            "",
            "// relative to holding, not in USD"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Impermanent loss is computed in USD rather than as a ratio versus holding; USD price moves don't cause IL.",
          "A 2× price move is assumed to cause 50% loss; it's about 5.7%.",
          "The loss is assumed permanent even if the price returns to the start."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute IL for the expected price range before providing liquidity.",
          "Compare IL with fee income over the horizon.",
          "For stable pairs the ratio stays near 1 so IL is tiny."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is impermanent loss calculated from the price ratio?",
        "a": "For a constant-product (v2-style) pool with a 50/50 weight, impermanent loss = 2√k / (1 + k) − 1 where k is the price ratio (new price / old price) of the two assets. For example, a 2× price ratio gives 2√2/3 − 1 ≈ −5.7% versus holding; a 4× ratio gives 2·2/5 − 1 = −20%. The loss is relative to holding the initial assets, and it is realized only when you withdraw at the changed price."
      },
      {
        "q": "Does IL disappear if the price returns?",
        "a": "Yes; if the price returns to entry, the IL goes back to zero (hence 'impermanent')."
      },
      {
        "q": "Is IL the same for 80/20 pools?",
        "a": "No; weighted pools have a different formula tied to their weights."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      },
      {
        "h": "/qa/crypto-forensic-flashloan-attack-transaction-trace.html",
        "t": "How do I read a flash-loan exploit transaction?",
        "d": "A flash-loan exploit happens inside one transaction: the attacker borrows a large amount, manipulates a price or oracle, drains a protocol,…"
      }
    ]
  },
  {
    "slug": "crypto-il-vs-lp-fees-breakeven",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How do I know if LP fees beat impermanent loss?",
    "shortQ": "Compare the fees you expect to earn over your holding period (fee APR × time, based on pool volume, fee tier and your share of liquidity) against the IL for the expected price move. If prices move a lot and volume is low, fees may not cover the divergence loss; if volume is high (or the pair is stable), fees can exceed IL. Use fee APR from recent volume and the IL formula for plausible price paths to estimate the net result.",
    "title": "LP Fee Breakeven: Fee APR vs Impermanent Loss | AutoCat",
    "desc": "Compare the fees you expect to earn over your holding period (fee APR × time, based on pool volume, fee tier and your share of liquidity) against the IL for the expected price move.",
    "keywords": "crypto il vs lp fees, defi · liquidation & il, how do i know if lp fees beat impermanent loss",
    "lede": "LP return = fees earned − divergence loss (vs holding) − gas; the break-even is where fee income over the period equals the IL percentage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Compare the fees you expect to earn over your holding period (fee APR × time, based on pool volume, fee tier and your share of liquidity) against the IL for the expected price move."
      },
      {
        "b": "Most common cause.",
        "t": "The headline fee APR is assumed to be net profit without accounting for IL."
      },
      {
        "b": "The fix.",
        "t": "Estimate IL for a range of price moves (e.g. ±20%, ±50%)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "LP return = fees earned − divergence loss (vs holding) − gas; the break-even is where fee income over the period equals the IL percentage."
        ],
        "code": {
          "lines": [
            "feeAPR ~= (volume24h * feeTier * 365) / TVL",
            "yourFee = feeAPR * (yourShare) * time",
            "net = yourFee - IL(priceRatio)",
            ""
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The headline fee APR is assumed to be net profit without accounting for IL.",
          "Fee APR is computed from a single day's volume spike.",
          "Your share of liquidity is ignored; APR shown is per $ of liquidity."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Estimate IL for a range of price moves (e.g. ±20%, ±50%).",
          "Use multiple days of volume for fee APR.",
          "Consider hedging or a stable pair if you want lower IL."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I know if LP fees beat impermanent loss?",
        "a": "Compare the fees you expect to earn over your holding period (fee APR × time, based on pool volume, fee tier and your share of liquidity) against the IL for the expected price move. If prices move a lot and volume is low, fees may not cover the divergence loss; if volume is high (or the pair is stable), fees can exceed IL. Use fee APR from recent volume and the IL formula for plausible price paths to estimate the net result."
      },
      {
        "q": "Do LPs always lose to HODL?",
        "a": "No; when fees exceed divergence loss (common in high-volume pools), LPs can outperform holding."
      },
      {
        "q": "Is fee APR guaranteed?",
        "a": "No; volume and your share change, and fees accrue only for in-range positions in v3."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-marginfi-liquidation-mechanics.html",
        "t": "How does MarginFi liquidation work, and what triggers it?",
        "d": "MarginFi groups a user's deposits and borrows in a marginfi account and computes health from the weighted value of assets against…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-lp-fee-apr-tvl-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How is LP fee APR calculated from volume and TVL?",
    "shortQ": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns $5,000/day = $1.825M/year, which is about 3.65% of TVL. Your personal APR equals the pool's fee APR (fees are distributed pro-rata by liquidity), so the quoted APR applies to your share; in v3 only in-range liquidity earns, and the share is based on active liquidity.",
    "title": "LP Fee APR: Volume, Fee Tier and TVL Formula | AutoCat",
    "desc": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns $5,000/day = $1.825M/year, which is about 3.65% of TVL.",
    "keywords": "crypto lp fee apr tvl, defi · liquidation & il, how is lp fee apr calculated from volume and tvl",
    "lede": "Trading fees are distributed to liquidity providers in proportion to their liquidity share of the pool; TVL and volume determine the aggregate yield.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns $5,000/day = $1.825M/year, which is about 3.65% of TVL."
      },
      {
        "b": "Most common cause.",
        "t": "The fee APR is assumed to be paid regardless of range/active liquidity in v3."
      },
      {
        "b": "The fix.",
        "t": "Use 7-30 day average volume for a stable estimate."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Trading fees are distributed to liquidity providers in proportion to their liquidity share of the pool; TVL and volume determine the aggregate yield."
        ],
        "code": {
          "lines": [
            "feeAPR = volume24h * feeTier * 365 / TVL",
            "// e.g. 10M * 0.0005 * 365 / 50M = 3.65%",
            "",
            "// v3: only in-range liquidity earns; check active TVL"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee APR is assumed to be paid regardless of range/active liquidity in v3.",
          "A single day's high volume is annualized.",
          "The fee tier is entered as 0.3 instead of 0.003."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use 7-30 day average volume for a stable estimate.",
          "For v3, check fees earned vs your liquidity and range.",
          "Subtract gas and rebalancing costs."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is LP fee APR calculated from volume and TVL?",
        "a": "Fee APR for a pool ≈ (24h volume × fee tier × 365) / TVL: for example a pool with $10M daily volume, a 0.05% fee and $50M TVL earns $5,000/day = $1.825M/year, which is about 3.65% of TVL. Your personal APR equals the pool's fee APR (fees are distributed pro-rata by liquidity), so the quoted APR applies to your share; in v3 only in-range liquidity earns, and the share is based on active liquidity."
      },
      {
        "q": "Is fee APR the same as APY?",
        "a": "No; APR is simple, APY includes compounding of fees if reinvested."
      },
      {
        "q": "Why is my v3 fee APR lower than the pool's?",
        "a": "Your range may be out of range or you hold a small share of active liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-il-concentrated-range-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How does a narrow Uniswap v3 range increase impermanent loss?",
    "shortQ": "In v3, liquidity in a narrow range acts like leveraged exposure to the pair's divergence: for a price move inside the range, the LP position's value changes faster (more of the losing asset, less of the winning one) than a full-range position, and once the price exits the range the position is 100% in the weaker asset. That amplification means the IL relative to holding can be several times larger than a v2 position for the same price move, which is why narrow ranges need higher fee income to compensate.",
    "title": "Concentrated Liquidity IL: Narrow Range Amplifies Divergence | AutoCat",
    "desc": "In v3, liquidity in a narrow range acts like leveraged exposure to the pair's divergence: for a price move inside the range, the LP position's value changes faster (more of the losing asset, less of…",
    "keywords": "crypto il concentrated range risk, defi · liquidation & il, how does a narrow uniswap v3 range increase impermanent loss",
    "lede": "Concentrating liquidity around the current price increases the capital efficiency (fees per dollar) and the rate at which the position converts between assets as price moves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In v3, liquidity in a narrow range acts like leveraged exposure to the pair's divergence: for a price move inside the range, the LP position's value changes faster (more of the losing asset, less of the winning one) than a full-range position, and once the price exits the range the position is 100% in the weaker asset."
      },
      {
        "b": "Most common cause.",
        "t": "A narrow range is treated the same as a wide range for IL."
      },
      {
        "b": "The fix.",
        "t": "Size the range width to expected volatility."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Concentrating liquidity around the current price increases the capital efficiency (fees per dollar) and the rate at which the position converts between assets as price moves."
        ],
        "code": {
          "lines": [
            "// narrow range, price moves within range:",
            "// position converts faster to the weaker asset",
            "// out of range: 100% one asset, no fees",
            "",
            "// compare IL vs a full-range position"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A narrow range is treated the same as a wide range for IL.",
          "The range is chosen only for high APR without checking the price range risk.",
          "The exit from range is assumed harmless; the position sits in one asset and stops earning."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Size the range width to expected volatility.",
          "Calculate divergence loss for the range endpoints.",
          "Use wider ranges or automation for less management."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a narrow Uniswap v3 range increase impermanent loss?",
        "a": "In v3, liquidity in a narrow range acts like leveraged exposure to the pair's divergence: for a price move inside the range, the LP position's value changes faster (more of the losing asset, less of the winning one) than a full-range position, and once the price exits the range the position is 100% in the weaker asset. That amplification means the IL relative to holding can be several times larger than a v2 position for the same price move, which is why narrow ranges need higher fee income to compensate."
      },
      {
        "q": "Can concentrated liquidity have less IL than v2?",
        "a": "For a price move within the range, concentrated liquidity has more divergence than v2 per dollar; wider ranges behave more like v2."
      },
      {
        "q": "What happens if price leaves my range and returns?",
        "a": "The position resumes earning fees and converts back, but the divergence loss/gain along the path is realized in the asset mix."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-single-sided-lp-impermanent-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "Can I provide single-sided liquidity and how does it affect impermanent loss?",
    "shortQ": "Some AMMs and vaults let you deposit a single asset (for example only ETH) and they swap part of it to the paired asset to form the LP position, or you provide an out-of-range v3 position that is 100% one asset. Once the position is in range, it behaves like any LP: as the price moves, it rebalances and you can suffer impermanent loss versus just holding your original asset. Single-sided deposits just automate the initial swap; they do not remove IL.",
    "title": "Single-Sided LP: How One Asset Becomes Two and IL Applies | AutoCat",
    "desc": "Some AMMs and vaults let you deposit a single asset (for example only ETH) and they swap part of it to the paired asset to form the LP position, or you provide an out-of-range v3 position that is…",
    "keywords": "crypto single sided lp impermanent, defi · liquidation & il, can i provide single-sided liquidity and how does it affect impermanent loss",
    "lede": "A v3 position set entirely above or below the current price holds one asset until the price enters its range; the deposit conversion happens at the current price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Some AMMs and vaults let you deposit a single asset (for example only ETH) and they swap part of it to the paired asset to form the LP position, or you provide an out-of-range v3 position that is 100% one asset."
      },
      {
        "b": "Most common cause.",
        "t": "Single-sided LP is assumed to avoid IL; it does not once in range."
      },
      {
        "b": "The fix.",
        "t": "Compare the LP outcome to simply holding your asset."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A v3 position set entirely above or below the current price holds one asset until the price enters its range; the deposit conversion happens at the current price."
        ],
        "code": {
          "lines": [
            "// out-of-range range: 100% token0 or token1",
            "// when price enters -> becomes two assets",
            "// vault: deposits single asset, swaps half",
            "",
            "// IL vs holding the original asset still applies"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Single-sided LP is assumed to avoid IL; it does not once in range.",
          "The automatic swap cost is ignored.",
          "An out-of-range position is assumed to earn fees; it does not until the price returns."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the LP outcome to simply holding your asset.",
          "Account for the initial swap price impact and fees.",
          "Use ranges around the price if you want fees now."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I provide single-sided liquidity and how does it affect impermanent loss?",
        "a": "Some AMMs and vaults let you deposit a single asset (for example only ETH) and they swap part of it to the paired asset to form the LP position, or you provide an out-of-range v3 position that is 100% one asset. Once the position is in range, it behaves like any LP: as the price moves, it rebalances and you can suffer impermanent loss versus just holding your original asset. Single-sided deposits just automate the initial swap; they do not remove IL."
      },
      {
        "q": "Is an out-of-range position safe?",
        "a": "It holds one asset and earns no fees until the price moves into the range; it behaves similar to holding that asset."
      },
      {
        "q": "Do v2 pools have single-sided liquidity?",
        "a": "No; v2 requires both assets, so a single-sided deposit involves a swap first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-liquidation-health-factor-mechanic",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "What happens step by step when a DeFi loan gets liquidated?",
    "shortQ": "When a borrower's health factor falls below 1 (collateral value × liquidation threshold < debt), the position becomes liquidatable. A liquidator repays part (or all, depending on the protocol's close factor) of the debt on the borrower's behalf and receives the collateral at a discount (the liquidation bonus) from the borrower's collateral. The borrower's debt is reduced but their collateral is reduced more (by the bonus), so a liquidation makes the position smaller and often closer to the threshold; repeated liquidations can consume collateral.",
    "title": "DeFi Liquidation Steps: HF Below 1, Repay and Seize Collateral | AutoCat",
    "desc": "When a borrower's health factor falls below 1 (collateral value × liquidation threshold < debt), the position becomes liquidatable.",
    "keywords": "crypto liquidation health factor mechanic, defi · liquidation & il, what happens step by step when a defi loan gets liquidated",
    "lede": "Lending protocols expose a liquidation function callable by anyone; the borrower's account balances are updated atomically with the seizing of collateral.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a borrower's health factor falls below 1 (collateral value × liquidation threshold < debt), the position becomes liquidatable."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidation is assumed to repay the borrower's debt without cost; the borrower loses the bonus value."
      },
      {
        "b": "The fix.",
        "t": "Keep health factor well above 1 (e.g. >1.3-1.5) to avoid liquidation."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Lending protocols expose a liquidation function callable by anyone; the borrower's account balances are updated atomically with the seizing of collateral."
        ],
        "code": {
          "lines": [
            "// liquidate(user)",
            "if HF < 1:",
            "  liquidator repays debtToCover",
            "  user debt -= repaid",
            "  liquidator receives collateral = repaid / price * (1 + bonus)",
            "  user collateral -= seized"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidation is assumed to repay the borrower's debt without cost; the borrower loses the bonus value.",
          "The borrower expects the health factor to improve after liquidation; it may stay near 1 until collateral is exhausted.",
          "A protocol's bonus is assumed the same across assets."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep health factor well above 1 (e.g. >1.3-1.5) to avoid liquidation.",
          "Repay or add collateral before HF approaches 1.",
          "Understand that liquidation is permissionless and automated."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens step by step when a DeFi loan gets liquidated?",
        "a": "When a borrower's health factor falls below 1 (collateral value × liquidation threshold < debt), the position becomes liquidatable. A liquidator repays part (or all, depending on the protocol's close factor) of the debt on the borrower's behalf and receives the collateral at a discount (the liquidation bonus) from the borrower's collateral. The borrower's debt is reduced but their collateral is reduced more (by the bonus), so a liquidation makes the position smaller and often closer to the threshold; repeated liquidations can consume collateral."
      },
      {
        "q": "Who gets the liquidation bonus?",
        "a": "The liquidator who repays the debt receives the bonus in collateral (a share may go to the protocol treasury)."
      },
      {
        "q": "Can the borrower stop a liquidation?",
        "a": "Only by repaying debt or adding collateral before the transaction; once HF < 1 anyone can liquidate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      }
    ]
  },
  {
    "slug": "crypto-liquidation-bonus-profit-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How do liquidators calculate profit from a liquidation bonus?",
    "shortQ": "A liquidator's gross profit is the liquidation bonus (for example 5% of the repaid value) in collateral, minus the cost of swapping that collateral into the debt asset to repay (slippage/fees), minus gas and any protocol liquidation fee. For example repaying $10,000 of debt with a 5% bonus receives $10,500 of collateral; if swapping costs 0.3% ($31.5) and gas is small, the gross profit is about $468 before other costs. If the collateral is illiquid, the swap can eat the bonus.",
    "title": "Liquidation Profit: Bonus, Swap Slippage and Gas Costs | AutoCat",
    "desc": "A liquidator's gross profit is the liquidation bonus (for example 5% of the repaid value) in collateral, minus the cost of swapping that collateral into the debt asset to repay (slippage/fees), minus…",
    "keywords": "crypto liquidation bonus profit formula, defi · liquidation & il, how do liquidators calculate profit from a liquidation bonus",
    "lede": "Liquidators use flash loans or own capital, repay debt to the protocol, and sell seized collateral; profitability depends on bonus size and liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A liquidator's gross profit is the liquidation bonus (for example 5% of the repaid value) in collateral, minus the cost of swapping that collateral into the debt asset to repay (slippage/fees), minus gas and any protocol liquidation fee."
      },
      {
        "b": "Most common cause.",
        "t": "The bonus is counted as pure profit without swap slippage."
      },
      {
        "b": "The fix.",
        "t": "Estimate swap slippage for the seized collateral size on a DEX."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Liquidators use flash loans or own capital, repay debt to the protocol, and sell seized collateral; profitability depends on bonus size and liquidity."
        ],
        "code": {
          "lines": [
            "grossBonus = repaid * liquidationBonus",
            "swapCost = seized * (fee + slippage)",
            "profit = grossBonus - swapCost - gas - protocolFee",
            ""
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bonus is counted as pure profit without swap slippage.",
          "Flash loan fees are ignored in the calculation.",
          "Liquidation bonus is assumed to be paid in the debt asset; it is paid in collateral."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Estimate swap slippage for the seized collateral size on a DEX.",
          "Account for flash loan premiums and gas.",
          "Use liquid collateral assets for faster liquidation profits."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do liquidators calculate profit from a liquidation bonus?",
        "a": "A liquidator's gross profit is the liquidation bonus (for example 5% of the repaid value) in collateral, minus the cost of swapping that collateral into the debt asset to repay (slippage/fees), minus gas and any protocol liquidation fee. For example repaying $10,000 of debt with a 5% bonus receives $10,500 of collateral; if swapping costs 0.3% ($31.5) and gas is small, the gross profit is about $468 before other costs. If the collateral is illiquid, the swap can eat the bonus."
      },
      {
        "q": "Do liquidators need capital?",
        "a": "They can use flash loans to fund the repayment as long as the swap and repayment happen in the same transaction."
      },
      {
        "q": "Is liquidation profit guaranteed?",
        "a": "No; if the collateral is illiquid or the bonus is small after slippage/fees, the liquidation can lose money."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      },
      {
        "h": "/qa/crypto-soldefi-marginfi-liquidation-mechanics.html",
        "t": "How does MarginFi liquidation work, and what triggers it?",
        "d": "MarginFi groups a user's deposits and borrows in a marginfi account and computes health from the weighted value of assets against…"
      }
    ]
  },
  {
    "slug": "crypto-liquidation-price-impact-dex",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "Why does a large liquidation move DEX prices?",
    "shortQ": "When liquidators seize collateral, they often sell it on DEXs to repay the debt or take profit. If the seized amount is large relative to the pool's liquidity, the sale moves the price down (price impact/slippage), which lowers the collateral's value further and can trigger more liquidations in a cascade. This feedback loop is why liquidation events in thin markets are volatile and why protocols prefer high-liquidity collateral.",
    "title": "Liquidation Cascade: Selling Collateral Moves DEX Prices | AutoCat",
    "desc": "When liquidators seize collateral, they often sell it on DEXs to repay the debt or take profit.",
    "keywords": "crypto liquidation price impact dex, defi · liquidation & il, why does a large liquidation move dex prices",
    "lede": "Liquidations convert collateral to debt assets via AMMs; the market's depth determines how much price impact the sale causes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When liquidators seize collateral, they often sell it on DEXs to repay the debt or take profit."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidations are assumed to happen at the oracle price with no market impact."
      },
      {
        "b": "The fix.",
        "t": "Use collateral assets with deep liquidity and reliable oracles."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Liquidations convert collateral to debt assets via AMMs; the market's depth determines how much price impact the sale causes."
        ],
        "code": {
          "lines": [
            "// liquidator sells collateral on DEX",
            "// price impact ~ trade size / liquidity depth",
            "// lower price -> more positions under water -> cascade"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidations are assumed to happen at the oracle price with no market impact.",
          "The oracle price is assumed to update immediately to the DEX price; oracle lags can cause bad debt.",
          "Thin liquidity for a collateral asset is assumed safe."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use collateral assets with deep liquidity and reliable oracles.",
          "Borrowers avoid high LTV in volatile markets.",
          "Watch for cascade conditions in stress."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a large liquidation move DEX prices?",
        "a": "When liquidators seize collateral, they often sell it on DEXs to repay the debt or take profit. If the seized amount is large relative to the pool's liquidity, the sale moves the price down (price impact/slippage), which lowers the collateral's value further and can trigger more liquidations in a cascade. This feedback loop is why liquidation events in thin markets are volatile and why protocols prefer high-liquidity collateral."
      },
      {
        "q": "Does the oracle use the DEX price?",
        "a": "Some protocols use TWAP or Chainlink, others use DEX spot; the oracle choice affects cascade risk."
      },
      {
        "q": "What is bad debt?",
        "a": "When collateral value falls below the debt faster than liquidators can repay, the protocol may absorb a loss."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "What does Uniswap V3 'SPL' mean on a swap?",
        "d": "In a Uniswap V3 pool, SPL is the revert when sqrtPriceLimitX96 is invalid for the swap direction or too tight for the trade to execute.…"
      },
      {
        "h": "/qa/crypto-forensic-flashloan-attack-transaction-trace.html",
        "t": "How do I read a flash-loan exploit transaction?",
        "d": "A flash-loan exploit happens inside one transaction: the attacker borrows a large amount, manipulates a price or oracle, drains a protocol,…"
      }
    ]
  },
  {
    "slug": "crypto-flashloan-arbitrage-repay-same-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How does a flash loan arbitrage work and repay the same transaction?",
    "shortQ": "A flash loan borrows a large amount from a lending pool without collateral, as long as the amount plus fee is repaid before the transaction ends. An arbitrage bot borrows the token, buys low on one DEX and sells high on another (or liquidates a position), then repays the loan + fee; if the final balance is short, the whole transaction reverts and the bot only loses gas. Profit = price difference × size − fees − gas, and the size is limited by the liquidity of the trading pools and the loan pool.",
    "title": "Flash Loan Arbitrage: Borrow, Trade, Repay in One Transaction | AutoCat",
    "desc": "A flash loan borrows a large amount from a lending pool without collateral, as long as the amount plus fee is repaid before the transaction ends.",
    "keywords": "crypto flashloan arbitrage repay same, defi · liquidation & il, how does a flash loan arbitrage work and repay the same transaction",
    "lede": "Flash loans are atomic: the lender sends funds, calls your callback, and pulls back principal + fee at the end, reverting if repayment fails.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A flash loan borrows a large amount from a lending pool without collateral, as long as the amount plus fee is repaid before the transaction ends."
      },
      {
        "b": "Most common cause.",
        "t": "Flash loans are assumed free; Aave charges a premium (about 0.05%) and others may charge differently."
      },
      {
        "b": "The fix.",
        "t": "Compute profit including premiums, slippage and gas before executing."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Flash loans are atomic: the lender sends funds, calls your callback, and pulls back principal + fee at the end, reverting if repayment fails."
        ],
        "code": {
          "lines": [
            "pool.flashLoanSimple(receiver, asset, amount, params, 0)",
            "// callback: swap on DEX A, swap on DEX B",
            "pool.repay(amount + fee)",
            "// shortfall -> revert"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Flash loans are assumed free; Aave charges a premium (about 0.05%) and others may charge differently.",
          "Slippage and gas are ignored and the arbitrage loses money.",
          "The arbitrage is assumed risk-free; competition from MEV bots usually closes the spread quickly."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute profit including premiums, slippage and gas before executing.",
          "Simulate on a fork; use private mempool/Jito to avoid being sandwiched.",
          "Limit size to available liquidity on both venues."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a flash loan arbitrage work and repay the same transaction?",
        "a": "A flash loan borrows a large amount from a lending pool without collateral, as long as the amount plus fee is repaid before the transaction ends. An arbitrage bot borrows the token, buys low on one DEX and sells high on another (or liquidates a position), then repays the loan + fee; if the final balance is short, the whole transaction reverts and the bot only loses gas. Profit = price difference × size − fees − gas, and the size is limited by the liquidity of the trading pools and the loan pool."
      },
      {
        "q": "What happens if the arbitrage fails?",
        "a": "The whole transaction reverts atomically: the borrowed funds are returned unused and you lose only the gas spent on the failed attempt."
      },
      {
        "q": "Who can use flash loans?",
        "a": "Any contract that implements the receiver callback; EOAs need a helper contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-flashloan-fee-balancer-zero",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "Are Balancer flash loans free and how do they compare with Aave?",
    "shortQ": "Balancer Vault flash loans historically charge no protocol premium (0% fee) on the borrowed amount, making them popular for arbitrage and collateral swaps, while Aave v3 charges about 0.05%. Balancer flash loans are limited to the Vault's available token liquidity and the callback interface (receiveFlashLoan). Other sources include Uniswap v3 pool flash() (fee equal to the pool fee tier), Maker DssFlash, and Euler. Compare fee and available liquidity when choosing a source.",
    "title": "Balancer Flash Loans: Zero-Fee Borrowing vs Aave Premium | AutoCat",
    "desc": "Balancer Vault flash loans historically charge no protocol premium (0% fee) on the borrowed amount, making them popular for arbitrage and collateral swaps, while Aave v3 charges about 0.05%.",
    "keywords": "crypto flashloan fee balancer zero, defi · liquidation & il, are balancer flash loans free and how do they compare with aave",
    "lede": "Flash loan fees are protocol parameters; the fee is part of the repayment requirement checked at the end of the callback.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Balancer Vault flash loans historically charge no protocol premium (0% fee) on the borrowed amount, making them popular for arbitrage and collateral swaps, while Aave v3 charges about 0.05%."
      },
      {
        "b": "Most common cause.",
        "t": "Balancer is assumed to have unlimited flash liquidity; it is bounded by Vault balances."
      },
      {
        "b": "The fix.",
        "t": "Check the flash loan fee for each source on-chain/current docs."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Flash loan fees are protocol parameters; the fee is part of the repayment requirement checked at the end of the callback."
        ],
        "code": {
          "lines": [
            "// Balancer Vault",
            "vault.flashLoan(recipient, tokens, amounts, userData)",
            "// receiveFlashLoan(tokens, amounts, feeAmounts, userData) -> repay + fee",
            "",
            "// fee: 0 historically; check current config"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Balancer is assumed to have unlimited flash liquidity; it is bounded by Vault balances.",
          "Aave's fee is assumed to be zero; it is about 0.05%.",
          "The source's token list is ignored; not every token is available."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the flash loan fee for each source on-chain/current docs.",
          "Compare available liquidity for the amount you need.",
          "Build the callback to repay each source's exact fee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are Balancer flash loans free and how do they compare with Aave?",
        "a": "Balancer Vault flash loans historically charge no protocol premium (0% fee) on the borrowed amount, making them popular for arbitrage and collateral swaps, while Aave v3 charges about 0.05%. Balancer flash loans are limited to the Vault's available token liquidity and the callback interface (receiveFlashLoan). Other sources include Uniswap v3 pool flash() (fee equal to the pool fee tier), Maker DssFlash, and Euler. Compare fee and available liquidity when choosing a source."
      },
      {
        "q": "Why would Aave be used if Balancer is free?",
        "a": "Aave may have deeper liquidity for certain assets and more supported tokens; the fee is small relative to the size."
      },
      {
        "q": "Can flash loans be used by normal users?",
        "a": "Only via a contract that implements the callback; many tools provide ready-made flash loan contracts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
        "t": "What is JIT (just-in-time) liquidity on Uniswap V3?",
        "d": "Just-in-time liquidity is a strategy where a liquidity provider adds concentrated liquidity in the same block just before a large swap and…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-flashloan-attack-oracle-manipulation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How can flash loans be used to manipulate a price oracle?",
    "shortQ": "If a protocol prices collateral using a DEX spot price or a manipulable pool (rather than a TWAP or Chainlink feed), an attacker can flash loan a large amount, swap to push the pool price far from the true price, borrow against the inflated collateral or liquidate others, then reverse the swap and repay the loan, keeping the profit. Defenses include TWAP oracles, Chainlink feeds, liquidity-weighted prices, supply/borrow caps and pausing. Protocols using robust oracles are not immune to all oracle bugs but block this simple attack.",
    "title": "Oracle Manipulation: Flash Loan Attacks on Spot Prices | AutoCat",
    "desc": "If a protocol prices collateral using a DEX spot price or a manipulable pool (rather than a TWAP or Chainlink feed), an attacker can flash loan a large amount, swap to push the pool price far from…",
    "keywords": "crypto flashloan attack oracle manipulation, defi · liquidation & il, how can flash loans be used to manipulate a price oracle",
    "lede": "The attack profits when the oracle's price differs from the market price long enough to borrow or liquidate; flash loans make the capital cost zero if the trade is reversed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If a protocol prices collateral using a DEX spot price or a manipulable pool (rather than a TWAP or Chainlink feed), an attacker can flash loan a large amount, swap to push the pool price far from the true price, borrow against the inflated collateral or liquidate others, then reverse the swap and repay the loan, keeping the profit."
      },
      {
        "b": "Most common cause.",
        "t": "A protocol using a Chainlink oracle is assumed safe; its collateral choice/decimals can still be wrong."
      },
      {
        "b": "The fix.",
        "t": "Check what oracle a protocol uses (Chainlink, TWAP window, DEX spot)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The attack profits when the oracle's price differs from the market price long enough to borrow or liquidate; flash loans make the capital cost zero if the trade is reversed."
        ],
        "code": {
          "lines": [
            "// attack steps",
            "flash loan -> big swap -> price moves on pool",
            "-> oracle reads pool price -> borrow/ liquidate",
            "-> reverse swap -> repay loan",
            "// profit = borrowed excess or liquidation gain"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A protocol using a Chainlink oracle is assumed safe; its collateral choice/decimals can still be wrong.",
          "The attack is assumed to need huge capital; flash loans remove that barrier.",
          "TWAP with a short window is assumed robust; a long window or manipulation-resistant feed helps."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check what oracle a protocol uses (Chainlink, TWAP window, DEX spot).",
          "Avoid protocols whose oracle is a single pool's spot price.",
          "Use supply caps and conservative LTVs as safety cushions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can flash loans be used to manipulate a price oracle?",
        "a": "If a protocol prices collateral using a DEX spot price or a manipulable pool (rather than a TWAP or Chainlink feed), an attacker can flash loan a large amount, swap to push the pool price far from the true price, borrow against the inflated collateral or liquidate others, then reverse the swap and repay the loan, keeping the profit. Defenses include TWAP oracles, Chainlink feeds, liquidity-weighted prices, supply/borrow caps and pausing. Protocols using robust oracles are not immune to all oracle bugs but block this simple attack."
      },
      {
        "q": "Does Chainlink remove oracle risk?",
        "a": "It removes simple spot manipulation but adds feed risks (staleness, decimals, L2 sequencer, depeg not reflected)."
      },
      {
        "q": "What is a TWAP?",
        "a": "Time-weighted average price: averaging the pool price over a window so a temporary manipulation has less effect."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      },
      {
        "h": "/qa/crypto-staking-lrt-leverage-loop-liquidation.html",
        "t": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
        "d": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position…"
      }
    ]
  },
  {
    "slug": "crypto-oracle-manipulation-twap-window",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How does a TWAP oracle reduce manipulation and what window should it use?",
    "shortQ": "A TWAP (time-weighted average price) computes the average price over a window by integrating the pool price over time (Uniswap v3 stores cumulative price ticks). A longer window (for example 30 minutes) makes manipulation expensive because the attacker must hold the distorted price for the whole window, paying arbitrage and swap costs; a short window (a few blocks) is cheap to manipulate. The trade-off: a long TWAP lags the market and can leave positions under-collateralized during fast moves.",
    "title": "TWAP Oracle: Manipulation Cost and Window Choice | AutoCat",
    "desc": "A TWAP (time-weighted average price) computes the average price over a window by integrating the pool price over time (Uniswap v3 stores cumulative price ticks).",
    "keywords": "crypto oracle manipulation twap window, defi · liquidation & il, how does a twap oracle reduce manipulation and what window should it use",
    "lede": "TWAP uses accumulated price observations on-chain; the cost to move the average scales with the window and the pool liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A TWAP (time-weighted average price) computes the average price over a window by integrating the pool price over time (Uniswap v3 stores cumulative price ticks)."
      },
      {
        "b": "Most common cause.",
        "t": "A TWAP is assumed unmanipulable; short windows and thin pools can be manipulated."
      },
      {
        "b": "The fix.",
        "t": "Use a long enough TWAP window for volatile assets."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "TWAP uses accumulated price observations on-chain; the cost to move the average scales with the window and the pool liquidity."
        ],
        "code": {
          "lines": [
            "// v3 observation",
            "observe(secondsAgos) -> cumulative ticks",
            "twap = (tickCumulative_now - tickCumulative_ago) / secondsAgo",
            "price = 1.0001^twap",
            "",
            "// window e.g. 30 min vs 30 sec"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A TWAP is assumed unmanipulable; short windows and thin pools can be manipulated.",
          "The TWAP lag is ignored during big price moves and liquidations.",
          "The oracle observation buffer is expected to always be available; it can be limited."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use a long enough TWAP window for volatile assets.",
          "Combine TWAP with other safeguards (caps, supply limits).",
          "Check the observation cardinality/buffer for the pool."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a TWAP oracle reduce manipulation and what window should it use?",
        "a": "A TWAP (time-weighted average price) computes the average price over a window by integrating the pool price over time (Uniswap v3 stores cumulative price ticks). A longer window (for example 30 minutes) makes manipulation expensive because the attacker must hold the distorted price for the whole window, paying arbitrage and swap costs; a short window (a few blocks) is cheap to manipulate. The trade-off: a long TWAP lags the market and can leave positions under-collateralized during fast moves."
      },
      {
        "q": "Why not use just spot prices?",
        "a": "Spot prices can be moved in one transaction with a flash loan, making them unsuitable as oracles alone."
      },
      {
        "q": "Is TWAP better than Chainlink?",
        "a": "They have different risks; many protocols combine or pick based on the asset and chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-flash-loan-fee.html",
        "t": "How do Solana flash loans work and what fee do they charge?",
        "d": "A flash loan borrows tokens within a single transaction and requires repayment of the amount plus a fee before the transaction ends; if…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      }
    ]
  },
  {
    "slug": "crypto-lending-utilization-rate-jump",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "Why did the borrow rate suddenly jump after a large withdrawal from a lending pool?",
    "shortQ": "Lending rates depend on utilization = borrows / (borrows + available liquidity). When a large depositor withdraws, available liquidity drops and utilization rises sharply; if it crosses the optimal (kink) point, the rate curve's steep slope kicks in and the borrow rate can jump from a few percent to double or triple digits. This is by design: high rates attract new deposits and encourage repayment to bring liquidity back.",
    "title": "Lending Utilization Jump: Rates Spike When Liquidity Leaves | AutoCat",
    "desc": "Lending rates depend on utilization = borrows / (borrows + available liquidity). When a large depositor withdraws, available liquidity drops and utilization rises sharply; if it crosses the optimal…",
    "keywords": "crypto lending utilization rate jump, defi · liquidation & il, why did the borrow rate suddenly jump after a large withdrawal from a lending pool",
    "lede": "The interest rate model maps utilization to rates; utilization changes on every supply/borrow/withdraw/repay transaction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lending rates depend on utilization = borrows / (borrows + available liquidity)."
      },
      {
        "b": "Most common cause.",
        "t": "The rate is assumed to change smoothly; crossing the kink causes a jump."
      },
      {
        "b": "The fix.",
        "t": "Monitor utilization before borrowing large amounts."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The interest rate model maps utilization to rates; utilization changes on every supply/borrow/withdraw/repay transaction."
        ],
        "code": {
          "lines": [
            "utilization = totalBorrow / (totalBorrow + availableLiquidity)",
            "withdraw -> liquidity down -> utilization up",
            "if u > kink: rate = base + slope1 + slope2 * ((u-kink)/(1-kink))"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The rate is assumed to change smoothly; crossing the kink causes a jump.",
          "A large withdrawal is ignored in the user's borrow cost forecast.",
          "The APY shown is assumed fixed until the user's next action."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Monitor utilization before borrowing large amounts.",
          "Borrowers should check rates when deposits fluctuate.",
          "Suppliers can benefit from high utilization temporarily."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did the borrow rate suddenly jump after a large withdrawal from a lending pool?",
        "a": "Lending rates depend on utilization = borrows / (borrows + available liquidity). When a large depositor withdraws, available liquidity drops and utilization rises sharply; if it crosses the optimal (kink) point, the rate curve's steep slope kicks in and the borrow rate can jump from a few percent to double or triple digits. This is by design: high rates attract new deposits and encourage repayment to bring liquidity back."
      },
      {
        "q": "Can utilization exceed 100%?",
        "a": "No; borrows cannot exceed supply (available + borrowed). Very near 100% borrows may fail due to small liquidity."
      },
      {
        "q": "What happens to my borrow if the rate doubles?",
        "a": "Your debt accrues faster; repay or add collateral to keep the health factor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "How is the Aave health factor calculated, and when is a position liquidated?",
        "d": "Health factor is collateral value times the liquidation threshold divided by debt; below 1.0 the position can be liquidated"
      },
      {
        "h": "/qa/crypto-staking-lrt-leverage-loop-liquidation.html",
        "t": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
        "d": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position…"
      }
    ]
  },
  {
    "slug": "crypto-borrow-cap-interest-rate-model-kink",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "What is the kink (optimal utilization) in lending interest rate models?",
    "shortQ": "Most lending protocols (Aave, Compound, Morpho Blue via IRM) use a piecewise-linear rate curve with a kink at an optimal utilization U*. Below U* the rate rises linearly with slope 1 from a base rate; above U*, slope 2 is much steeper, making borrowing expensive and supplying attractive when liquidity gets scarce. The kink value is set per asset (for example 45% for USDC, 80-90% for ETH/LSTs) depending on the asset's expected borrowing demand and weather it's a stablecoin or collateral asset.",
    "title": "Interest Rate Model Kink: Optimal Utilization and Slopes | AutoCat",
    "desc": "Most lending protocols (Aave, Compound, Morpho Blue via IRM) use a piecewise-linear rate curve with a kink at an optimal utilization U*.",
    "keywords": "crypto borrow cap interest rate, defi · liquidation & il, what is the kink (optimal utilization) in lending interest rate models",
    "lede": "The IRM contract computes the borrow rate from utilization and parameters (base, slope1, slope2, U*); each protocol reads the same inputs.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Most lending protocols (Aave, Compound, Morpho Blue via IRM) use a piecewise-linear rate curve with a kink at an optimal utilization U*."
      },
      {
        "b": "Most common cause.",
        "t": "The rate is assumed to follow one slope; the kink changes behavior sharply."
      },
      {
        "b": "The fix.",
        "t": "Read the asset's U*, slopes and base rate from the protocol docs or on-chain."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The IRM contract computes the borrow rate from utilization and parameters (base, slope1, slope2, U*); each protocol reads the same inputs."
        ],
        "code": {
          "lines": [
            "if u <= U*: borrowRate = base + slope1 * u / U*",
            "else: borrowRate = base + slope1 + slope2 * (u - U*) / (1 - U*)",
            "",
            "// e.g. U* = 80%, slope2 large"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The rate is assumed to follow one slope; the kink changes behavior sharply.",
          "The kink is assumed the same for all assets.",
          "Utilization is computed with total supply including reserves; reserves are excluded."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the asset's U*, slopes and base rate from the protocol docs or on-chain.",
          "Forecast borrow costs above U*.",
          "Suppliers should compare utilization vs kink."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the kink (optimal utilization) in lending interest rate models?",
        "a": "Most lending protocols (Aave, Compound, Morpho Blue via IRM) use a piecewise-linear rate curve with a kink at an optimal utilization U*. Below U* the rate rises linearly with slope 1 from a base rate; above U*, slope 2 is much steeper, making borrowing expensive and supplying attractive when liquidity gets scarce. The kink value is set per asset (for example 45% for USDC, 80-90% for ETH/LSTs) depending on the asset's expected borrowing demand and weather it's a stablecoin or collateral asset."
      },
      {
        "q": "Is the kink adjustable?",
        "a": "Yes, protocols' risk/governance can update the IRM parameters."
      },
      {
        "q": "Why is U* high for ETH and lower for stables?",
        "a": "Borrowing demand and supply behavior differ; stables need high liquidity for withdrawals while ETH is mostly borrowed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-spl-slippage-check.html",
        "t": "What does Uniswap V3 'SPL' mean on a swap?",
        "d": "In a Uniswap V3 pool, SPL is the revert when sqrtPriceLimitX96 is invalid for the swap direction or too tight for the trade to execute.…"
      },
      {
        "h": "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        "t": "How is the liquidation price of a long or short futures position calculated?",
        "d": "For an isolated position, the liquidation price is entry minus (margin minus maintenance margin) divided by position size for a long, and…"
      }
    ]
  },
  {
    "slug": "crypto-recursive-leverage-loop-steth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How does recursive leverage looping on stETH work and what are the risks?",
    "shortQ": "A leverage loop deposits an LST like stETH as collateral, borrows ETH against it, swaps the ETH to more stETH, supplies it again, and repeats. Each loop adds leverage (for example 3-5× collateral) and increases yield when staking yield exceeds the borrow rate; but the health factor gets closer to 1, and a fall in the stETH/ETH price, a rise in borrow rates, or a liquidation of the position can cause a spiral. A depeg of the LST also reduces collateral value relative to debt.",
    "title": "Recursive Leverage Loop: Supply stETH, Borrow ETH, Repeat | AutoCat",
    "desc": "A leverage loop deposits an LST like stETH as collateral, borrows ETH against it, swaps the ETH to more stETH, supplies it again, and repeats.",
    "keywords": "crypto recursive leverage loop steth, defi · liquidation & il, how does recursive leverage looping on steth work and what are the risks",
    "lede": "The loop is a leveraged carry trade: earnings = staking yield × leverage − borrow cost × (leverage−1); the risk is liquidation when collateral value falls or rates rise.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A leverage loop deposits an LST like stETH as collateral, borrows ETH against it, swaps the ETH to more stETH, supplies it again, and repeats."
      },
      {
        "b": "Most common cause.",
        "t": "The strategy is assumed risk-free profit; it's a leveraged carry with liquidation risk."
      },
      {
        "b": "The fix.",
        "t": "Keep leverage moderate and monitor health factor."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The loop is a leveraged carry trade: earnings = staking yield × leverage − borrow cost × (leverage−1); the risk is liquidation when collateral value falls or rates rise."
        ],
        "code": {
          "lines": [
            "loop: supply LST -> borrow ETH -> swap to LST -> supply ...",
            "leverage = collateral / equity",
            "net yield ~= leverage * stakingYield - (leverage-1) * borrowRate",
            "",
            "// risk: price drop -> HF -> liquidation"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The strategy is assumed risk-free profit; it's a leveraged carry with liquidation risk.",
          "The borrow rate is assumed stable; variable rates can spike.",
          "The LST depeg risk is ignored."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Keep leverage moderate and monitor health factor.",
          "Use E-Mode / LST-specific markets with appropriate LT.",
          "Stress test: what price/rate move causes liquidation?."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does recursive leverage looping on stETH work and what are the risks?",
        "a": "A leverage loop deposits an LST like stETH as collateral, borrows ETH against it, swaps the ETH to more stETH, supplies it again, and repeats. Each loop adds leverage (for example 3-5× collateral) and increases yield when staking yield exceeds the borrow rate; but the health factor gets closer to 1, and a fall in the stETH/ETH price, a rise in borrow rates, or a liquidation of the position can cause a spiral. A depeg of the LST also reduces collateral value relative to debt."
      },
      {
        "q": "Does looping increase staking rewards?",
        "a": "Yes, you earn staking yield on the total stETH; you pay borrow interest on the debt."
      },
      {
        "q": "What happens in a liquidation?",
        "a": "The position is partly liquidated at a discount, reducing collateral and realising losses."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-deleverage-carry-trade-unwind",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How do I unwind a leveraged staking position without triggering liquidations?",
    "shortQ": "To unwind a loop, reverse the steps in small chunks: withdraw a bit of LST collateral (only the excess above the LTV), swap to ETH, repay part of the debt, repeat; or repay debt first with fresh ETH, then withdraw collateral. Keep an eye on the health factor at each step because withdrawing collateral lowers it; if the market is stressed (LST discount, high rates), use a flash-loan-based deleverage adapter to do it atomically. Redeeming LST to ETH via the protocol queue may take days.",
    "title": "Unwinding a Leverage Loop: Repay, Withdraw, Repeat | AutoCat",
    "desc": "To unwind a loop, reverse the steps in small chunks: withdraw a bit of LST collateral (only the excess above the LTV), swap to ETH, repay part of the debt, repeat; or repay debt first with fresh ETH,…",
    "keywords": "crypto deleverage carry trade unwind, defi · liquidation & il, how do i unwind a leveraged staking position without triggering liquidations",
    "lede": "Each step reduces both collateral and debt; the sequence must keep HF above 1 at every transaction. Unwinding at a discount realises losses.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To unwind a loop, reverse the steps in small chunks: withdraw a bit of LST collateral (only the excess above the LTV), swap to ETH, repay part of the debt, repeat; or repay debt first with fresh ETH, then withdraw collateral."
      },
      {
        "b": "Most common cause.",
        "t": "All collateral is withdrawn at once and the withdrawal reverts due to LTV."
      },
      {
        "b": "The fix.",
        "t": "Unwind gradually and check HF after each step."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "Each step reduces both collateral and debt; the sequence must keep HF above 1 at every transaction. Unwinding at a discount realises losses."
        ],
        "code": {
          "lines": [
            "1. repay ETH debt (from wallet or swap)",
            "2. withdraw excess stETH (LTV allows)",
            "3. swap stETH -> ETH",
            "4. repeat until debt 0",
            "// atomic: deleverage adapter / flash loan"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "All collateral is withdrawn at once and the withdrawal reverts due to LTV.",
          "The LST is redeemed through the exit queue and the user waits days.",
          "The unwind happens during a depeg and the loss is large."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Unwind gradually and check HF after each step.",
          "Use deleverage tools that repay and withdraw atomically.",
          "If close to liquidation, repay debt first to improve HF."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I unwind a leveraged staking position without triggering liquidations?",
        "a": "To unwind a loop, reverse the steps in small chunks: withdraw a bit of LST collateral (only the excess above the LTV), swap to ETH, repay part of the debt, repeat; or repay debt first with fresh ETH, then withdraw collateral. Keep an eye on the health factor at each step because withdrawing collateral lowers it; if the market is stressed (LST discount, high rates), use a flash-loan-based deleverage adapter to do it atomically. Redeeming LST to ETH via the protocol queue may take days."
      },
      {
        "q": "Can I repay debt with the same collateral?",
        "a": "Only after withdrawing the excess (above LTV), swapping and repaying; or via an atomic adapter/flash loan."
      },
      {
        "q": "Is unwinding during stress expensive?",
        "a": "Yes; slippage and LST discounts can make the exit cost significant."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      },
      {
        "h": "/qa/crypto-futures-liquidation-price-formula-long-short.html",
        "t": "How is the liquidation price of a long or short futures position calculated?",
        "d": "For an isolated position, the liquidation price is entry minus (margin minus maintenance margin) divided by position size for a long, and…"
      }
    ]
  },
  {
    "slug": "crypto-funding-cost-borrow-loop-profit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How do funding costs affect the profit of a staking leverage loop?",
    "shortQ": "The loop's net yield = leverage × staking yield − (leverage − 1) × borrow rate. With 3× leverage, 4% staking yield and 2% borrow rate: 3×4% − 2×2% = 8% on equity. If the borrow rate rises above the staking yield (common during utilization spikes), the loop loses money on the extra leverage; if it rises enough and HF falls, liquidations can occur. So the profitability depends on the spread, and the borrow rate is variable.",
    "title": "Leverage Loop Profit: Staking Yield vs Borrow Rate | AutoCat",
    "desc": "The loop's net yield = leverage × staking yield − (leverage − 1) × borrow rate. With 3× leverage, 4% staking yield and 2% borrow rate: 3×4% − 2×2% = 8% on equity.",
    "keywords": "crypto funding cost borrow loop, defi · liquidation & il, how do funding costs affect the profit of a staking leverage loop",
    "lede": "Leverage magnifies both the staking yield and the borrow cost; the spread between them determines whether looping pays.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The loop's net yield = leverage × staking yield − (leverage − 1) × borrow rate."
      },
      {
        "b": "Most common cause.",
        "t": "The staking APY is compared directly to the net loop yield without leverage math."
      },
      {
        "b": "The fix.",
        "t": "Track the borrow rate vs staking yield spread."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Leverage magnifies both the staking yield and the borrow cost; the spread between them determines whether looping pays."
        ],
        "code": {
          "lines": [
            "netYield = L * y - (L-1) * r",
            "L=3, y=4%, r=2% -> 8%",
            "L=3, y=4%, r=5% -> 2%",
            "L=3, y=4%, r=7% -> -2%"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The staking APY is compared directly to the net loop yield without leverage math.",
          "The variable borrow rate is assumed fixed.",
          "Health factor risk is not included in the spread calculation."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track the borrow rate vs staking yield spread.",
          "Reduce leverage when the spread narrows or turns negative.",
          "Keep a health factor buffer for rate spikes."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do funding costs affect the profit of a staking leverage loop?",
        "a": "The loop's net yield = leverage × staking yield − (leverage − 1) × borrow rate. With 3× leverage, 4% staking yield and 2% borrow rate: 3×4% − 2×2% = 8% on equity. If the borrow rate rises above the staking yield (common during utilization spikes), the loop loses money on the extra leverage; if it rises enough and HF falls, liquidations can occur. So the profitability depends on the spread, and the borrow rate is variable."
      },
      {
        "q": "Can the loop be profitable with negative spread?",
        "a": "No, except for price appreciation bets; the carry is negative."
      },
      {
        "q": "Is leveraged staking suitable for long-term?",
        "a": "Only with active monitoring and a positive spread; variable rates and LST depeg risk matter."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      },
      {
        "h": "/qa/crypto-futures-leverage-liquidation-distance.html",
        "t": "How does leverage change the distance to liquidation on a futures position?",
        "d": "Leverage is the inverse of the margin posted as a share of notional, so at 10x a position is liquidated by a move of roughly 10% against…"
      }
    ]
  },
  {
    "slug": "crypto-defi-liquidation-cascade",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "What is a liquidation cascade in DeFi and how does it start?",
    "shortQ": "A liquidation cascade happens when a price drop pushes leveraged positions below their liquidation thresholds; liquidators sell the seized collateral on DEXs, pushing prices lower, which triggers more liquidations. Cascades are amplified by high leverage, thin liquidity, tight oracles (spot) and concentrated positions; they can move prices far and leave bad debt in lending protocols. Cheap/instant liquidations and deep liquidity can dampen the effect.",
    "title": "DeFi Liquidation Cascade: Forced Selling and Price Feedback | AutoCat",
    "desc": "A liquidation cascade happens when a price drop pushes leveraged positions below their liquidation thresholds; liquidators sell the seized collateral on DEXs, pushing prices lower, which triggers…",
    "keywords": "crypto defi liquidation cascade, defi · liquidation & il, what is a liquidation cascade in defi and how does it start",
    "lede": "Liquidations force collateral sales; the sale impact feeds back into prices and triggers further liquidations, especially with leveraged loops and perp liquidations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A liquidation cascade happens when a price drop pushes leveraged positions below their liquidation thresholds; liquidators sell the seized collateral on DEXs, pushing prices lower, which triggers more liquidations."
      },
      {
        "b": "Most common cause.",
        "t": "Liquidations are assumed to happen smoothly at oracle prices."
      },
      {
        "b": "The fix.",
        "t": "Monitor leverage and liquidation levels across venues."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "Liquidations force collateral sales; the sale impact feeds back into prices and triggers further liquidations, especially with leveraged loops and perp liquidations."
        ],
        "code": {
          "lines": [
            "price drop -> positions below LT -> liquidators sell collateral",
            "-> DEX price falls -> more positions liquidated",
            "-> cascade until leverage is flushed"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Liquidations are assumed to happen smoothly at oracle prices.",
          "Leverage in the system is ignored when estimating a market's risk.",
          "A cascade is assumed to only affect the liquidated users."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Monitor leverage and liquidation levels across venues.",
          "Use stop-losses and conservative leverage in volatile markets.",
          "For protocols, enforce conservative LTVs and liquidity requirements."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is a liquidation cascade in DeFi and how does it start?",
        "a": "A liquidation cascade happens when a price drop pushes leveraged positions below their liquidation thresholds; liquidators sell the seized collateral on DEXs, pushing prices lower, which triggers more liquidations. Cascades are amplified by high leverage, thin liquidity, tight oracles (spot) and concentrated positions; they can move prices far and leave bad debt in lending protocols. Cheap/instant liquidations and deep liquidity can dampen the effect."
      },
      {
        "q": "What stops a cascade?",
        "a": "Buyers step in at lower prices, leverage is flushed out, or protocols pause/raise buffers; liquidity depth matters."
      },
      {
        "q": "Did the October 2025 crash show cascades?",
        "a": "Large deleveraging events show how quickly cascades can move prices; leverage and liquidity are key."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
        "t": "What is JIT (just-in-time) liquidity on Uniswap V3?",
        "d": "Just-in-time liquidity is a strategy where a liquidity provider adds concentrated liquidity in the same block just before a large swap and…"
      },
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      }
    ]
  },
  {
    "slug": "crypto-slippage-mev-sandwich-dex",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How does a sandwich attack work against a DEX swap?",
    "shortQ": "A searcher sees your pending swap with a high slippage tolerance, buys the same token ahead of you (front-run) to push the price up, lets your swap execute at the worse price, then sells right after (back-run) to profit from the price impact. Your slippage tolerance determines the maximum loss. Protections: lower slippage tolerance, use MEV-protected RPCs or private orderflow (Flashbots Protect), split large trades, use limit orders, or DEX aggregators with better routing.",
    "title": "Sandwich Attack: Front-Run, Victim Swap, Back-Run | AutoCat",
    "desc": "A searcher sees your pending swap with a high slippage tolerance, buys the same token ahead of you (front-run) to push the price up, lets your swap execute at the worse price, then sells right after…",
    "keywords": "crypto slippage mev sandwich dex, defi · liquidation & il, how does a sandwich attack work against a dex swap",
    "lede": "The attack relies on public mempool visibility and your transaction's slippage limit; the searcher's profit comes from the price impact of the victim's own trade.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A searcher sees your pending swap with a high slippage tolerance, buys the same token ahead of you (front-run) to push the price up, lets your swap execute at the worse price, then sells right after (back-run) to profit from the price impact."
      },
      {
        "b": "Most common cause.",
        "t": "A 5% slippage tolerance is set and a sandwich takes most of it."
      },
      {
        "b": "The fix.",
        "t": "Set slippage as low as practical for the pair."
      }
    ],
    "blocks": [
      {
        "h": "What the protocol checks",
        "p": [
          "The attack relies on public mempool visibility and your transaction's slippage limit; the searcher's profit comes from the price impact of the victim's own trade."
        ],
        "code": {
          "lines": [
            "// searcher: buy -> victim swap (slippage tolerance 1%+) -> searcher sells",
            "// victim loses up to slippage %",
            "",
            "// protect: low slippage, private RPC/Flashbots, split orders"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A 5% slippage tolerance is set and a sandwich takes most of it.",
          "Slippage protection is assumed to prevent all MEV; private mempool also helps.",
          "Small swaps are assumed unattacked; attackers look for profitable sizes."
        ]
      },
      {
        "h": "Steps that help",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set slippage as low as practical for the pair.",
          "Route through MEV-protected RPCs or aggregators.",
          "Split large orders and use limit orders."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a sandwich attack work against a DEX swap?",
        "a": "A searcher sees your pending swap with a high slippage tolerance, buys the same token ahead of you (front-run) to push the price up, lets your swap execute at the worse price, then sells right after (back-run) to profit from the price impact. Your slippage tolerance determines the maximum loss. Protections: lower slippage tolerance, use MEV-protected RPCs or private orderflow (Flashbots Protect), split large trades, use limit orders, or DEX aggregators with better routing."
      },
      {
        "q": "Does a sandwich always cost the full slippage?",
        "a": "The searcher takes as much of the price impact as profitable, up to your slippage tolerance."
      },
      {
        "q": "Are aggregators immune?",
        "a": "Aggregators reduce impact with better routes but their transactions can still be sandwiched unless protected."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-evmdev-uniswap-v3-jit-liquidity-mev.html",
        "t": "What is JIT (just-in-time) liquidity on Uniswap V3?",
        "d": "Just-in-time liquidity is a strategy where a liquidity provider adds concentrated liquidity in the same block just before a large swap and…"
      },
      {
        "h": "/qa/crypto-soldefi-kamino-lend-health-liquidation.html",
        "t": "How does Kamino Lend calculate liquidation threshold and health?",
        "d": "Kamino Lend assigns each collateral asset a loan-to-value and a liquidation threshold. Your liquidation threshold is the weighted sum of…"
      }
    ]
  },
  {
    "slug": "crypto-dex-twap-oracle-manipulation-cost",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "How much does it cost to manipulate a DEX TWAP oracle?",
    "shortQ": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must hold the price away from market for the entire window, paying swap fees and arbitrage losses each block. Longer windows and deeper pools multiply the cost; a short window (a few blocks) or a thin pool keeps it low. Protocols using TWAPs should size the window to the asset's liquidity and volatility, and pair it with caps.",
    "title": "TWAP Manipulation Cost: Liquidity, Window and Fees | AutoCat",
    "desc": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must hold the price away from market for the entire window,…",
    "keywords": "crypto dex twap oracle manipulation, defi · liquidation & il, how much does it cost to manipulate a dex twap oracle",
    "lede": "TWAP integrates the pool price over time; manipulation requires maintaining an off-market price across the window, incurring fees and arbitrage.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must hold the price away from market for the entire window, paying swap fees and arbitrage losses each block."
      },
      {
        "b": "Most common cause.",
        "t": "A TWAP oracle is assumed free to manipulate because it's on-chain."
      },
      {
        "b": "The fix.",
        "t": "Use long TWAP windows for thin or volatile pools."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "TWAP integrates the pool price over time; manipulation requires maintaining an off-market price across the window, incurring fees and arbitrage."
        ],
        "code": {
          "lines": [
            "// cost ~ deviation * liquidity * fees * window",
            "// pool depth and window size determine resistance",
            "// thin pool + short window -> cheap attack"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A TWAP oracle is assumed free to manipulate because it's on-chain.",
          "The window is assumed safe regardless of pool liquidity.",
          "The attacker's arbitrage losses are ignored."
        ]
      },
      {
        "h": "What to do",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use long TWAP windows for thin or volatile pools.",
          "Add caps on borrowing against a single market.",
          "Use multiple oracles or Chainlink feeds where available."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much does it cost to manipulate a DEX TWAP oracle?",
        "a": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must hold the price away from market for the entire window, paying swap fees and arbitrage losses each block. Longer windows and deeper pools multiply the cost; a short window (a few blocks) or a thin pool keeps it low. Protocols using TWAPs should size the window to the asset's liquidity and volatility, and pair it with caps."
      },
      {
        "q": "Does a large pool make TWAP safe?",
        "a": "It makes manipulation more expensive but not impossible; long windows help further."
      },
      {
        "q": "Is Chainlink always safer?",
        "a": "Chainlink has different risks (feed staleness, decimals, market coverage), not zero risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      },
      {
        "h": "/qa/crypto-soldefi-marginfi-liquidation-mechanics.html",
        "t": "How does MarginFi liquidation work, and what triggers it?",
        "d": "MarginFi groups a user's deposits and borrows in a marginfi account and computes health from the weighted value of assets against…"
      }
    ]
  },
  {
    "slug": "crypto-lp-position-out-of-range-rebalance",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "DeFi · Liquidation & IL",
    "question": "What should I do when my Uniswap v3 LP position goes out of range?",
    "shortQ": "When a v3 position goes out of range, it stops earning fees and is 100% in the weaker asset. Choices: wait for the price to return (if you expect mean reversion), rebalance by withdrawing and minting a new position around the current price (costs gas and realizes the divergence mix), or withdraw and hold/swap. Rebalancing more frequently earns more fees in trending markets but incurs gas and can realize losses repeatedly; automated vaults (Arrakis, Ichi, etc.) handle it for a fee.",
    "title": "Out-of-Range LP Position: Rebalance, Wait or Withdraw | AutoCat",
    "desc": "When a v3 position goes out of range, it stops earning fees and is 100% in the weaker asset.",
    "keywords": "crypto lp position out of, defi · liquidation & il, what should i do when my uniswap v3 lp position goes out of range",
    "lede": "The position manager tracks fees only while in range; moving to a new range requires decreasing the old liquidity and collecting, then minting a new NFT.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a v3 position goes out of range, it stops earning fees and is 100% in the weaker asset."
      },
      {
        "b": "Most common cause.",
        "t": "An out-of-range position is assumed to still earn fees; it does not."
      },
      {
        "b": "The fix.",
        "t": "Decide based on your market view and the cost of rebalancing."
      }
    ],
    "blocks": [
      {
        "h": "How the position is valued",
        "p": [
          "The position manager tracks fees only while in range; moving to a new range requires decreasing the old liquidity and collecting, then minting a new NFT."
        ],
        "code": {
          "lines": [
            "// out of range: liquidity in token0 or token1 only",
            "decreaseLiquidity -> collect -> mint new range",
            "// rebalancing cost: gas + price impact + realized divergence"
          ]
        }
      },
      {
        "h": "What goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An out-of-range position is assumed to still earn fees; it does not.",
          "Rebalancing is assumed free and optimal; gas and divergence matter.",
          "Waiting is assumed to always recover."
        ]
      },
      {
        "h": "How to manage it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Decide based on your market view and the cost of rebalancing.",
          "Use a rebalancing vault for automation at a fee.",
          "Track range, fee accrual and divergence over time."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do when my Uniswap v3 LP position goes out of range?",
        "a": "When a v3 position goes out of range, it stops earning fees and is 100% in the weaker asset. Choices: wait for the price to return (if you expect mean reversion), rebalance by withdrawing and minting a new position around the current price (costs gas and realizes the divergence mix), or withdraw and hold/swap. Rebalancing more frequently earns more fees in trending markets but incurs gas and can realize losses repeatedly; automated vaults (Arrakis, Ichi, etc.) handle it for a fee."
      },
      {
        "q": "Do I lose principal when out of range?",
        "a": "No; the position holds the assets, but the composition is 100% one side and the value tracks that asset."
      },
      {
        "q": "How often should I rebalance?",
        "a": "Only when the expected extra fee income outweighs gas and divergence loss; depends on volatility and pool fees."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      },
      {
        "h": "/qa/crypto-evmdev-aave-v3-health-factor-liquidation-revert.html",
        "t": "Why does Aave V3 revert with HEALTH_FACTOR_LOWER_THAN_LIQUIDATION_THRESHOLD?",
        "d": "Aave V3 checks the account's health factor after every risk-changing action. This error means the action would leave your health factor…"
      }
    ]
  }
];
