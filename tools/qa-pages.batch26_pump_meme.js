#!/usr/bin/env node
/* =====================================================================
   Batch 26 (2026-12-21): 100 Solana launchpad, memecoin and on-chain
   verification answers (bonding curves, migration, sniper/bundler/insider
   wallets, mint/freeze authorities, Token-2022, honeypot and fake-liquidity
   checks).
   Wired into qa-pages.data.js (900 -> 1000).
   Schema identical to tools/qa-pages.batch22_solana.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "solana-pumpfun-bonding-curve-price-formula",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Bonding curve",
    "question": "How does a pump.fun bonding curve calculate a token's price from its virtual reserves?",
    "shortQ": "A pump.fun bonding curve prices a token with the constant-product rule: price = virtual SOL reserves ÷ virtual token reserves, starting from 30 virtual SOL and 1,073,000,000 virtual tokens; as SOL is paid in the virtual SOL reserve rises to 30 + r, so the price rises with the square of that reserve",
    "title": "pump.fun Bonding Curve: How Price Is Calculated | AutoCat",
    "desc": "pump.fun prices a token on a constant-product curve: virtual SOL divided by virtual tokens, starting at 30 SOL and 1.073B tokens, with x × y = k held fixed.",
    "keywords": "pump.fun bonding curve formula, pump.fun price calculation, virtual sol reserves, virtual token reserves, pump.fun x*y=k, pumpfun curve price, pump.fun market cap formula",
    "lede": "Every standard pump.fun coin starts on the same curve: an account owned by the pump program holds four reserve fields, and the price follows from them. The formula is the constant-product rule an automated market maker uses (x × y = k), applied to <i>virtual</i> reserves that begin at 30 SOL and 1,073,000,000 tokens. Reading the four fields gives the price, the progress and the SOL the curve has actually raised.",
    "short": [
      {
        "b": "Price is x ÷ y.",
        "t": "The curve divides its virtual SOL reserve by its virtual token reserve. At launch that is 30 ÷ 1,073,000,000, about 0.000000028 SOL per token."
      },
      {
        "b": "Price rises with the square of the SOL added.",
        "t": "Because k stays fixed, adding r SOL makes the virtual SOL reserve 30 + r and the price roughly (30 + r)² ÷ 32.19, in SOL per billion tokens of supply."
      },
      {
        "b": "Fees sit outside the formula.",
        "t": "The trading fee (about 0.95% protocol plus 0.05% creator at the time of writing) is charged on top of a buy and taken out of a sale; it does not move the curve."
      }
    ],
    "blocks": [
      {
        "h": "The four fields on a curve account",
        "p": [
          "A pump.fun coin has a bonding curve account derived from the seeds [\"bonding-curve\", mint] and owned by the pump program at <code>6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P</code>. The program's public documentation lists its layout: <code>virtual_token_reserves</code>, <code>virtual_sol_reserves</code>, <code>real_token_reserves</code>, <code>real_sol_reserves</code>, <code>token_total_supply</code> and a <code>complete</code> flag.",
          "The virtual fields drive pricing; the real fields show what people have actually paid in and what is left to sell. At launch virtual SOL is 30 SOL, real SOL is 0, virtual tokens are 1,073,000,000 and the 793,100,000 real tokens are the part that can be bought on the curve."
        ],
        "table": {
          "head": [
            "Field",
            "At launch",
            "What it does"
          ],
          "rows": [
            [
              "virtual_sol_reserves",
              "30,000,000,000 lamports (30 SOL)",
              "Numerator of the price; equals real SOL + 30."
            ],
            [
              "virtual_token_reserves",
              "1,073,000,000 tokens (6 decimals)",
              "Denominator of the price."
            ],
            [
              "real_sol_reserves",
              "0",
              "SOL actually raised; about 85 SOL at completion."
            ],
            [
              "real_token_reserves",
              "793,100,000 tokens",
              "Tokens still for sale; reaches zero at completion."
            ],
            [
              "complete",
              "false",
              "Set to true when the last real token is bought."
            ]
          ]
        }
      },
      {
        "h": "The formula, with numbers",
        "p": [
          "The curve is constant product: x × y = k, with x the virtual SOL reserve in SOL and y the virtual token reserve in tokens. k = 30 × 1,073,000,000 = 32,190,000,000. Spot price is x ÷ y, and the fully diluted market cap in SOL is price × 1,000,000,000 = x² ÷ 32.19.",
          "A buy adds SOL to x and removes tokens from y until the product is k again, so the tokens you receive for r SOL are y_start − k ÷ (x_start + r). A sell runs the same formula in reverse."
        ],
        "table": {
          "head": [
            "Progress",
            "SOL raised (real)",
            "Price (SOL/token)",
            "Market cap (SOL)"
          ],
          "rows": [
            [
              "0%",
              "0",
              "0.000000028",
              "28.0"
            ],
            [
              "25%",
              "6.8",
              "0.000000042",
              "42.1"
            ],
            [
              "50%",
              "17.6",
              "0.000000070",
              "70.3"
            ],
            [
              "75%",
              "37.3",
              "0.000000141",
              "140.8"
            ],
            [
              "90%",
              "59.6",
              "0.000000250",
              "249.5"
            ],
            [
              "100%",
              "85.0",
              "0.000000411",
              "410.9"
            ]
          ]
        },
        "after": [
          "Figures exclude fees. The 100% row is why graduation is described as about 85 SOL of real buys: y falls to 279,900,000 tokens, so x = k ÷ y = about 115 SOL and 115 − 30 = about 85 SOL raised."
        ],
        "note": "pump.fun has changed its global parameters before and may again. Read the numbers off the coin's curve account (or the program's global account) rather than trusting a table written months ago."
      },
      {
        "h": "How to read it yourself",
        "code": {
          "lines": [
            "// the curve is a PDA, not the mint: seeds ['bonding-curve', mint]",
            "const [curve] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from('bonding-curve'), mint.toBuffer()], PUMP_PROGRAM);",
            "",
            "// getAccountInfo(curve) -> decode: vSol, vTok, rSol, rTok (u64 each)",
            "const price = vSol / vTok;",
            "const progress = 1 - rTok / 793_100_000e6;",
            "const raisedSol = rSol / 1e9;"
          ]
        },
        "after": [
          "If you only want the price, the coin's page or a DEX pair page shows it. Only the four reserve fields tell you how much of the 793.1 million tokens is still unsold and how much real SOL is already in the curve."
        ]
      },
      {
        "h": "Where the formula stops applying",
        "p": [
          "Once <code>complete</code> flips to true and the coin migrates, the curve stops being the market. The 206.9 million tokens held back from the curve and the raised SOL seed a PumpSwap pool, and the price comes from that pool's reserves instead. A coin quoted in another asset, such as a USD1 curve on another launchpad, or launched with different settings, uses different starting reserves."
        ],
        "warn": "A rising price on the curve is not evidence of demand beyond the supply schedule: the curve has sold that share of its tokens at that price by construction. The question worth asking is who owns the tokens that were bought."
      }
    ],
    "faq": [
      {
        "q": "What is the pump.fun bonding curve formula?",
        "a": "Price = virtual SOL reserves ÷ virtual token reserves, with x × y = k held constant. Starting reserves are 30 SOL and 1,073,000,000 tokens, so k is 32,190,000,000 and the price rises roughly with the square of the SOL raised."
      },
      {
        "q": "How much SOL does it take to fill a pump.fun curve?",
        "a": "About 85 SOL of real SOL has to be raised, which corresponds to 115 SOL of virtual reserves after all 793,100,000 sale tokens are bought. Fees are paid on top of a buy and are not part of the curve arithmetic."
      },
      {
        "q": "Why is the starting market cap about 28 SOL?",
        "a": "At launch the price is 30 ÷ 1,073,000,000 SOL per token. Multiplied by the 1 billion supply that is about 28 SOL of fully diluted value, a virtual starting point rather than money anyone paid."
      },
      {
        "q": "Does the pump.fun fee change the price on the curve?",
        "a": "No. Fees are charged in addition to the curve arithmetic: a buy costs the SOL you put into the curve plus the fee, and a sale returns the curve output minus the fee."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "What a bonding curve is and how price follows the supply sold."
      },
      {
        "h": "/guides/read-pumpfun-bonding-curve-timing.html",
        "t": "Read a pump.fun bonding curve",
        "d": "How progress, price and the graduation moment relate."
      },
      {
        "h": "/qa/solana-pumpfun-king-of-the-hill-threshold.html",
        "t": "pump.fun King of the Hill and graduation",
        "d": "How the ~85 SOL threshold and King of the Hill differ."
      }
    ]
  },
  {
    "slug": "solana-letsbonk-launchpad-bonding-curve",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "LetsBonk · Launchpad",
    "question": "What is LetsBonk.fun (BONK.fun), and how does its launchpad bonding curve work?",
    "shortQ": "LetsBonk.fun (also written BONK.fun) is a Solana launchpad built on Raydium's LaunchLab program: a standard SOL curve sells 793.1 million of a 1 billion supply, graduates near 85 SOL raised, and moves the liquidity into a Raydium CPMM pool",
    "title": "LetsBonk.fun (BONK.fun) Launchpad Bonding Curve | AutoCat",
    "desc": "LetsBonk.fun (BONK.fun) runs on Raydium LaunchLab: a constant-product curve sells 793.1M tokens, graduates near 85 SOL raised, and migrates to a Raydium CPMM pool.",
    "keywords": "letsbonk, bonk.fun, letsbonk.fun launchpad, letsbonk bonding curve, bonk.fun graduation, raydium launchlab letsbonk, letsbonk fees, bonk fun curve",
    "lede": "LetsBonk.fun, usually called BONK.fun, is a Solana memecoin launchpad. Its launches do not use a program of its own: each coin is deployed on Raydium's LaunchLab program, inside a platform configuration account that sets the fees and the graduation rules. Trading before graduation happens against a bonding curve; when the curve reaches its target, the raised SOL and the remaining tokens are moved into a Raydium CPMM pool.",
    "short": [
      {
        "b": "It runs on Raydium LaunchLab.",
        "t": "The curve, graduation and pool creation are instructions of the LaunchLab program, LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj. LetsBonk is a platform configuration on top of it."
      },
      {
        "b": "A standard SOL curve graduates at 85 SOL.",
        "t": "The Memes setting sells 793.1 million of the 1 billion supply on a constant-product curve and migrates at 85 SOL raised into a Raydium CPMM pool."
      },
      {
        "b": "The curve fee is about 1.5%.",
        "t": "Readings in late 2026 showed 1.25% to the LetsBonk platform plus 0.25% to Raydium on the Memes setting; the Bonkers setting charges a 1% platform fee and a 0.05% creator fee."
      }
    ],
    "blocks": [
      {
        "h": "What LetsBonk is, on chain",
        "p": [
          "A LetsBonk launch is a Raydium LaunchLab pool with a platform configuration attached. The LaunchLab program owns the curve account and the vaults; the platform configuration stores the platform's name, fee rates and what happens to the curve at graduation. That is why a LetsBonk migration can be identified by a LetsBonk platform account appearing in a LaunchLab graduation transaction.",
          "Because the curve is LaunchLab code, the mechanics match other LaunchLab launchpads: buys and sells against a virtual reserve pool, a configurable graduation target, and a migration instruction that creates the AMM pool and locks or burns the LP tokens."
        ],
        "table": {
          "head": [
            "Piece",
            "Value at the time of writing",
            "Where to check"
          ],
          "rows": [
            [
              "Program",
              "LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj",
              "The curve account owner on an explorer"
            ],
            [
              "Total supply",
              "1,000,000,000 tokens, 6 decimals",
              "The mint account"
            ],
            [
              "Sold on a standard SOL curve",
              "793,100,000 tokens",
              "The curve account's token reserves"
            ],
            [
              "Graduation (SOL curve)",
              "85 SOL raised",
              "The platform configuration and curve reserves"
            ],
            [
              "Migration destination",
              "Raydium CPMM pool",
              "The pool created in the graduation transaction"
            ],
            [
              "Curve fee (Memes setting)",
              "1.5% (1.25% platform + 0.25% Raydium)",
              "LaunchLab platform config account"
            ]
          ]
        }
      },
      {
        "h": "Trading on the curve",
        "p": [
          "A buy sends SOL into the curve vault and takes tokens out of its token reserve; price rises along the constant-product curve. A sell returns tokens and pays SOL back out at the lower price the curve implies, minus the fee.",
          "The trade instruction is a LaunchLab instruction, not a LetsBonk-specific program call. That matters when you decode a transaction: the program id you should see is LanMV9..., with the LetsBonk platform account among the accounts.",
          "Creator fees on the curve were set to zero on the Memes configuration read in late 2026, so a creator's share came from the platform's own arrangement rather than from the curve instruction."
        ],
        "code": {
          "lines": [
            "# what to look for in a LetsBonk curve trade transaction",
            "program id called: LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj",
            "accounts include: the curve PDA, curve vaults, the platform config,",
            "                 the buy/sell user and the user's token account",
            "",
            "# graduation transaction",
            "instruction: migrate_to_cpswap (or migrate_to_amm)",
            "creates: a Raydium CPMM pool, then burns/locks the LP mint"
          ]
        }
      },
      {
        "h": "Graduation and after",
        "p": [
          "When the curve reaches its target, the remaining tokens and the SOL raised in the curve move into a Raydium CPMM pool. On the standard SOL configuration the migration burns 999,999 of every 1,000,000 LP tokens and locks the last one for the platform, so the liquidity cannot be pulled by a private wallet.",
          "After graduation the CPMM pool charges its own fee schedule. Readings in late 2026 showed a 0.50% trade fee plus a 0.75% pool creator fee, with the pool creator set to a LetsBonk wallet rather than the wallet that launched the coin. Check the pool's configuration and creator before assuming the creator receives it."
        ],
        "note": "Fees and configs change. Raydium's LaunchLab data lists the live platform configurations; a coin's own curve account and its graduation transaction show which settings it used."
      },
      {
        "h": "How a LetsBonk coin can still hurt a buyer",
        "p": [
          "The launchpad's mechanics are only one layer. A LetsBonk coin can launch with the same 793.1 million-sell curve as every other one and still have most of those tokens in a bundle, a creator who bought the whole first slot, or a cluster that bought together and sells together.",
          "The curve fee and the burn at migration are fixed by the platform config, but the holder list is not. Check who holds the curve supply, how much of it came from one funder, and what remains after the first hour."
        ],
        "warn": "Anyone can copy a ticker and name on Solana. Confirm you are looking at the mint from the coin's own LaunchLab page or the pool the launchpad created, not a lookalike from a reply or a DM."
      }
    ],
    "faq": [
      {
        "q": "Is LetsBonk.fun the same as Bonkswap or BONKbot?",
        "a": "No. LetsBonk.fun (BONK.fun) is a launchpad on Raydium LaunchLab. BONKbot is a Telegram trading bot and BonkSwap is a separate swap product; they share a BONK theme but are not the same program or interface."
      },
      {
        "q": "What is the LetsBonk graduation threshold?",
        "a": "On the standard SOL configuration, 85 SOL raised on the curve. Custom launch pools can set their own target and supply in their platform configuration, so read the coin's curve account and config rather than assuming 85 SOL."
      },
      {
        "q": "What fee does LetsBonk charge on a buy or sell?",
        "a": "Late 2026 on-chain readings showed 1.5% total on the Memes setting: 1.25% to the LetsBonk platform and 0.25% to Raydium. Other settings differ, and fees after graduation come from the Raydium CPMM pool configuration."
      },
      {
        "q": "Does LetsBonk burn the liquidity tokens when a coin graduates?",
        "a": "The platform configuration read in December 2026 set 999,999 of every 1,000,000 LP tokens to be burned and the remaining one locked for the platform. Verify the burn at the incinerator address for the specific pool rather than relying on the platform's settings."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a launchpad curve prices a token as supply is bought."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "What happens at graduation",
        "d": "Curve completion, migration and the first pool, explained."
      },
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM pool",
        "d": "The standard AMM pool that graduated launchpad coins migrate into."
      }
    ]
  },
  {
    "slug": "solana-raydium-launchlab-bonding-curve",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "LaunchLab · Bonding curve",
    "question": "What is Raydium LaunchLab, and how does its bonding curve differ from pump.fun's?",
    "shortQ": "Raydium LaunchLab is Raydium's bonding-curve launch program (LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj): multiple launchpads run platform configurations on it, each curve can set its own supply and graduation target, and a graduated coin migrates into a Raydium CPMM or CLMM pool instead of PumpSwap",
    "title": "Raydium LaunchLab Bonding Curve vs pump.fun | AutoCat",
    "desc": "Raydium LaunchLab is a bonding-curve launch program with platform configs and per-curve targets; graduated coins migrate to a Raydium AMM pool rather than PumpSwap.",
    "keywords": "raydium launchlab, launchlab bonding curve, launchlab vs pump.fun, raydium launchlab program id, launchlab graduation, launchlab migrate_to_cpswap, raydium launchpad",
    "lede": "Raydium LaunchLab is Raydium's token-launch program. A project (or a launchpad front end such as LetsBonk.fun) deploys a token against a bonding curve; buyers trade on the curve until a funding threshold is met, then the remaining supply and the quote tokens collected are migrated into a Raydium AMM pool and trading continues there. The program is shared, while the platform configuration on top decides fees and graduation rules.",
    "short": [
      {
        "b": "A shared program with many launchpads.",
        "t": "LaunchLab runs at LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj. Front ends add a platform configuration account with a name, fee rates and graduation settings."
      },
      {
        "b": "Curves are configurable.",
        "t": "Each configuration can set the supply, the graduation target and the quote mint. A standard SOL curve uses a 1 billion supply and an 85 SOL target; custom pools can differ."
      },
      {
        "b": "Graduation goes to Raydium.",
        "t": "LaunchLab's migrate instructions create a Raydium CPMM or CLMM pool, burn or lock the LP tokens as configured, and stop the curve."
      }
    ],
    "blocks": [
      {
        "h": "What the program does",
        "p": [
          "LaunchLab's instructions cover the whole life of a coin: initialise the curve, buy and sell against it, graduate it, migrate it to a Raydium pool and collect fees. The curve itself is a virtual-reserve constant-product market, much like a pump.fun curve, but the parameters come from the platform configuration the launchpad chose.",
          "Because the program is shared, a transaction on a LaunchLab coin shows the LaunchLab program id, not a launchpad's own id. The launchpad is visible through the platform account included in the instruction's accounts."
        ],
        "table": {
          "head": [
            "Question",
            "LaunchLab",
            "pump.fun"
          ],
          "rows": [
            [
              "Who runs it",
              "Raydium program with third-party platform configs",
              "pump.fun's own program"
            ],
            [
              "Who can launch",
              "Any platform config; many launchpads",
              "pump.fun's site or third-party tools calling its program"
            ],
            [
              "Curve parameters",
              "Configurable per platform config (supply, target, quote mint)",
              "Fixed global defaults (30 SOL / 1.073B virtual tokens / ~85 SOL)"
            ],
            [
              "Graduation venue",
              "Raydium CPMM or CLMM pool",
              "PumpSwap AMM"
            ],
            [
              "Standard SOL graduation",
              "85 SOL on the common config",
              "About 85 SOL"
            ],
            [
              "LP at migration",
              "Burn/lock per platform config",
              "LP tokens burned"
            ]
          ]
        }
      },
      {
        "h": "The curve and the graduation step",
        "p": [
          "A buyer sends SOL (or the quote mint) to the curve and receives tokens at the price implied by the curve's reserves. The curve records how much quote currency has been raised; when it reaches the configured target, normal curve trading stops and the pool becomes eligible for migration.",
          "Migration creates the Raydium pool in the same or a following transaction: the raised quote currency and the remaining tokens become the pool's liquidity, and the LP mint is burned or locked according to the configuration. Raydium's own migration wallet pays the CPMM pool creation fee on the standard path, not the buyers."
        ],
        "code": {
          "lines": [
            "# program id",
            "LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj",
            "",
            "# instruction names on the program",
            "initialize_v2   buy   sell   graduate   collect_fee",
            "migrate_to_cpswap   migrate_to_amm",
            "",
            "# a LaunchLab trade transaction calls the program above;",
            "# the platform config account in its accounts tells you the launchpad"
          ]
        }
      },
      {
        "h": "What to check on a LaunchLab coin",
        "p": [
          "Start with the coin's own curve account: which platform config owns it, what the target is, and how much quote has been raised. Then check the platform configuration's fee rates, because the curve fee is charged on every buy and sell and differs between launchpads and settings.",
          "After graduation, read the pool the migration created: its program id (CPMM or CLMM), its fee configuration, who the pool creator is, and where the LP tokens went. Those facts decide the fee you pay and whether the liquidity can leave."
        ],
        "warn": "A LaunchLab coin is not safer because Raydium's name is on the program. The program is permissionless: anyone can open a platform config or launch a coin with a bundle holding most of the curve supply."
      }
    ],
    "faq": [
      {
        "q": "What is the Raydium LaunchLab program id?",
        "a": "LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj on Solana mainnet. Curves, trades, graduations and migrations for launchpads built on it call that program."
      },
      {
        "q": "How is LaunchLab different from pump.fun?",
        "a": "LaunchLab is a shared launch program that multiple launchpads configure, with configurable supply, targets and quote mints; its graduated coins migrate to Raydium pools. pump.fun runs its own program with standard parameters and migrates coins to PumpSwap."
      },
      {
        "q": "What is the LaunchLab graduation target?",
        "a": "It depends on the platform configuration. Raydium's standard JustSend path uses a fixed 85 SOL target on SOL curves, while custom pools can set their own raise and supply. The curve account and config store the target for each coin."
      },
      {
        "q": "Where does a LaunchLab coin migrate to?",
        "a": "Into a Raydium AMM pool, usually CPMM via migrate_to_cpswap, or a CLMM pool via migrate_to_amm depending on the configuration. The migration transaction creates the pool and handles the LP tokens."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-migration.html",
        "t": "Raydium migration",
        "d": "What a launchpad migration into a Raydium pool involves."
      },
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The standard constant-product pool used by migrated coins."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "What happens at graduation",
        "d": "How curve completion and a migration transaction work."
      }
    ]
  },
  {
    "slug": "solana-moonshot-launchpad-how-it-works",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Moonshot · Launchpad",
    "question": "How does the Moonshot launchpad work, and what happens to a token after it graduates?",
    "shortQ": "Moonshot is a Solana memecoin launchpad where coins trade on a bonding curve until they graduate; the token then keeps the same mint and moves into a Raydium liquidity pool, so holders trade it on Raydium or through a router rather than on the Moonshot curve",
    "title": "How the Moonshot Launchpad Works, Start to Graduation | AutoCat",
    "desc": "Moonshot launches Solana memecoins on a bonding curve. At graduation the coin migrates to a Raydium pool and keeps its mint, so you sell it by address on Raydium or a router.",
    "keywords": "moonshot launchpad, moonshot solana, moonshot token graduation, moonshot migrate raydium, how moonshot works, moonshot bonding curve, moonshot token sell",
    "lede": "Moonshot is a Solana launchpad for memecoins, run by the team behind DEX Screener. A coin is created on the Moonshot curve and bought and sold there while the curve lasts. When the curve completes, the token graduates: its liquidity moves into a Raydium pool, the mint stays the same, and from then on the price comes from that pool.",
    "short": [
      {
        "b": "A coin starts on the Moonshot curve.",
        "t": "Buyers trade against a bonding curve inside the Moonshot app; the coin has no AMM pool until it graduates."
      },
      {
        "b": "Graduation moves it to Raydium.",
        "t": "When the curve completes, the remaining supply and the raised SOL become a Raydium pool. The token keeps the same mint address."
      },
      {
        "b": "After graduation you sell on Raydium.",
        "t": "The Moonshot curve is finished, so the market is the Raydium pool. Look the token up by mint address on Raydium or a router."
      }
    ],
    "blocks": [
      {
        "h": "From launch to graduation",
        "p": [
          "A creator launches a coin in the Moonshot app, giving it a name, ticker and image. The coin starts on a bonding curve where every buy raises the price and every sell lowers it. While the coin is on the curve, Moonshot is the venue: buys and sells go through the curve rather than through a liquidity pool.",
          "The curve tracks how far along the coin is. When it completes, the launchpad migrates the coin: the raised SOL and the remaining tokens are placed into a Raydium pool. The coin page in Moonshot then points at the pool."
        ],
        "table": {
          "head": [
            "Stage",
            "Where the coin trades",
            "What the price comes from"
          ],
          "rows": [
            [
              "On the curve",
              "Moonshot bonding curve",
              "The curve's reserves"
            ],
            [
              "Graduating",
              "Migration transaction in flight",
              "Last curve price until the pool opens"
            ],
            [
              "Graduated",
              "Raydium pool",
              "The pool's reserves and traders"
            ]
          ]
        }
      },
      {
        "h": "What graduation changes, and what it does not",
        "p": [
          "The mint address, the token supply and the authorities stay the same; the venue changes. Everyone who bought on the curve arrives at the pool holding the same tokens at the same cost basis, which is why the first hour after migration is the most active time for selling.",
          "The pool opens with the SOL the curve raised. That depth sets how far a sell moves the price, and it is usually at its smallest the moment the pool goes live."
        ],
        "after": [
          "A token that seems gone after migration is usually still in the wallet: check the mint address on a Raydium pool page or a wallet's token list rather than searching by name."
        ]
      },
      {
        "h": "How to check a Moonshot coin before buying",
        "p": [
          "The launchpad page is a front end; the checks are the same as for any Solana memecoin. Read the mint and freeze authorities, look at who holds the supply once the curve is excluded, and check whether the early buys share a funder or a slot.",
          "Before graduation, the thing that decides your exit is who holds the curve supply. After graduation, it is the pool's depth. Neither is shown by the curve's progress percentage."
        ],
        "warn": "Anyone can create a token with the same name, ticker and logo. Copy the mint address from the Moonshot coin page you opened yourself or from the graduated Raydium pool, never from a reply or a direct message."
      }
    ],
    "faq": [
      {
        "q": "What happens to a Moonshot token when it graduates?",
        "a": "The coin leaves the Moonshot curve and its liquidity moves into a Raydium pool. The mint address does not change, and the token stays in your wallet; from then on you trade it on Raydium or a DEX router."
      },
      {
        "q": "How do I sell a Moonshot token after graduation?",
        "a": "Find the token by mint address on Raydium or a router such as Jupiter, check the pool that carries the volume, and swap there. If the sell fails, the usual causes are the wrong mint, slippage set too low or leftover dust."
      },
      {
        "q": "Does a Moonshot graduation mean the token is safe?",
        "a": "No. Graduation only changes the venue from a curve to a pool. The authorities, the holder concentration and the pool depth still decide how risky it is, and those must be checked separately."
      },
      {
        "q": "Is Moonshot the same as pump.fun?",
        "a": "Both are Solana memecoin launchpads with bonding curves, but they are separate products with different programs, fees and migration destinations. Moonshot coins graduate into Raydium pools; pump.fun coins graduate into PumpSwap."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-moonshot-token-migrated-raydium-sell.html",
        "t": "My Moonshot token migrated",
        "d": "Where the token went and how to sell it on Raydium."
      },
      {
        "h": "/glossary/raydium-migration.html",
        "t": "Raydium migration",
        "d": "What a launchpad graduation into Raydium does."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "The mint, liquidity, holder and exit checks for a new coin."
      }
    ]
  },
  {
    "slug": "solana-launchpad-graduation-raydium-or-pumpswap",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Migration · Destination",
    "question": "How do I tell whether a graduated Solana launchpad token migrated to Raydium or PumpSwap?",
    "shortQ": "Read the pool the token actually trades in: a PumpSwap pool is owned by program pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA, Raydium AMM v4 by 675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8 and Raydium CPMM by CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C, and the launchpad and migration transaction name the venue",
    "title": "Raydium or PumpSwap? Where a Launchpad Token Migrated | AutoCat",
    "desc": "Check the program that owns the pool to see where a launchpad coin graduated: PumpSwap pAMM..., Raydium AMM v4 675k..., Raydium CPMM CPMMoo..., or Meteora DAMM.",
    "keywords": "pumpswap pool address, raydium launchlab migration pool, how to tell pumpswap vs raydium, pump.fun graduated to pumpswap, moonshot migrated raydium, launchlab migrate_to_cpswap, solana pool program id",
    "lede": "A graduated token trades in an ordinary Solana AMM pool, and the pool's owning program says where the launchpad sent it. Most pump.fun coins now graduate to PumpSwap, Raydium LaunchLab coins (including LetsBonk.fun) to a Raydium pool, Moonshot coins to Raydium, and Meteora DBC coins to a Meteora DAMM v2 pool. The pool page or the migration transaction gives the answer without guessing.",
    "short": [
      {
        "b": "Read the pool's owner program.",
        "t": "On an explorer, open the pool address the chart uses and read which program owns the account. PumpSwap, Raydium AMM v4 and Raydium CPMM each have a fixed program id."
      },
      {
        "b": "Match the launchpad to its venue.",
        "t": "pump.fun coins graduate to PumpSwap; Raydium LaunchLab coins to Raydium; Moonshot coins to Raydium; Meteora DBC coins to Meteora DAMM v2."
      },
      {
        "b": "The migration transaction names it.",
        "t": "The instruction that completed the curve and created the pool is in the coin's history; its program and accounts show the destination pool directly."
      }
    ],
    "blocks": [
      {
        "h": "Pool program ids to recognise",
        "p": [
          "Every pool account has an owner, and the owner is the DEX program. Copy the pool address from the pair page or from the migration transaction, open it in an explorer, and read the owner field. These are the ids you are likely to see:"
        ],
        "table": {
          "head": [
            "Venue",
            "Program id",
            "Where launchpad coins land"
          ],
          "rows": [
            [
              "PumpSwap",
              "pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA",
              "pump.fun graduates"
            ],
            [
              "Raydium AMM v4",
              "675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8",
              "Older Raydium migrations"
            ],
            [
              "Raydium CPMM",
              "CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C",
              "Raydium LaunchLab and LetsBonk graduates"
            ],
            [
              "Raydium CLMM",
              "CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK",
              "Concentrated-liquidity Raydium pools"
            ],
            [
              "Orca Whirlpool",
              "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc",
              "Orca pools, not a launchpad default"
            ],
            [
              "Meteora DLMM",
              "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo",
              "Meteora pools"
            ]
          ]
        }
      },
      {
        "h": "The launchpad path",
        "p": [
          "pump.fun's program completes a curve and seeds a PumpSwap pool (since March 2025). Raydium LaunchLab's migration instructions create a Raydium CPMM or CLMM pool; LetsBonk.fun coins are LaunchLab coins and normally arrive in a Raydium CPMM pool. Moonshot coins migrate to Raydium. Meteora's Dynamic Bonding Curve creates a Meteora DAMM v2 pool, the program behind launchpads such as Bags, Believe and Jupiter Studio.",
          "The destination has been changed by platforms before — pump.fun moved from Raydium to its own exchange — so treat the mapping as a guide and verify on the specific coin."
        ]
      },
      {
        "h": "Reading the migration transaction",
        "code": {
          "lines": [
            "# 1. Find the token's pool(s) and the biggest by liquidity",
            "#    (pair page, DexScreener, or the launchpad's graduation link)",
            "",
            "# 2. In an explorer, open the pool address",
            "#    Owner program: pAMMBay6... (PumpSwap) | CPMMoo8L... (Raydium CPMM)",
            "",
            "# 3. Or read the token's early signatures and look for the migration:",
            "getSignaturesForAddress <MINT or CURVE> limit 1000   # walk back to oldest",
            "getTransaction <signature>                           # look at program ids called",
            "",
            "# pump.fun: PumpSwap program pAMM... + pump program 6EF8...",
            "# LaunchLab: migrate_to_cpswap / migrate_to_amm on LanMV9...",
            "# Meteora DBC: migration_damm_v2 on dbcij3..."
          ]
        }
      },
      {
        "h": "Why it matters to a buyer",
        "p": [
          "The venue decides the fee, the pool type and who controls the liquidity. A PumpSwap pool's LP tokens are burned at migration; a LaunchLab CPMM pool's LP tokens are burned or locked according to its platform config; a custom launch can differ.",
          "It also decides which chart shows the real price. After migration, the launchpad page may keep showing a stale curve price for a moment while the pool is already trading."
        ],
        "warn": "Do not trust a pool just because it appears in a list. Copy the pool from the migration transaction; anyone can create a second pool for the same token at a different price."
      }
    ],
    "faq": [
      {
        "q": "Where do pump.fun tokens migrate now?",
        "a": "To PumpSwap, pump.fun's own AMM, since March 2025. Older pump.fun migrations went to Raydium. The migration transaction calls the PumpSwap program pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA."
      },
      {
        "q": "Where do LetsBonk or Raydium LaunchLab coins graduate?",
        "a": "Into a Raydium pool, usually CPMM via the migrate_to_cpswap instruction of the LaunchLab program LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj. Check the pool owner to confirm which Raydium program was used."
      },
      {
        "q": "How can I tell the pool program from just the pool address?",
        "a": "You cannot read it off the address text alone; open the address in an explorer and look at the owner program, or read the migration transaction and see which program created the pool."
      },
      {
        "q": "What about Meteora launchpads such as Bags or Jupiter Studio?",
        "a": "Coins launched on Meteora's Dynamic Bonding Curve graduate to a Meteora DAMM v2 pool through the migration_damm_v2 instruction of the DBC program. That is a different venue and fee schedule again."
      }
    ],
    "links": [
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "pump.fun migration paused or stuck",
        "d": "Where a coin sits when its curve is full but migration is pending."
      },
      {
        "h": "/glossary/raydium-migration.html",
        "t": "Raydium migration",
        "d": "How a launchpad coin moves into a Raydium pool."
      },
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The standard AMM program that many migrated coins call home."
      }
    ]
  },
  {
    "slug": "solana-pumpfun-migration-transaction-slot-find",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Migration",
    "question": "How do I find the exact slot and transaction where a pump.fun token migrated?",
    "shortQ": "Walk the coin's bonding curve or the created PumpSwap pool back to its earliest signatures with getSignaturesForAddress, or read the migration transaction linked from the coin's page; the transaction carries the slot, and getTransaction returns the slot number plus blockTime for the exact moment",
    "title": "Find the Slot Where a pump.fun Token Migrated | AutoCat",
    "desc": "To date a pump.fun migration, read the earliest signature of the PumpSwap pool or the curve's completing transaction and take its slot number, then convert the blockTime.",
    "keywords": "pump.fun migration slot, pump.fun migration transaction, find migration tx solana, getSignaturesForAddress pool, pumpswap pool creation slot, pumpfun graduated slot, solana slot timestamp",
    "lede": "A pump.fun migration happens in a transaction: the final buy fills the curve, the program marks <code>complete</code>, and the remaining tokens and raised SOL seed a PumpSwap pool. That transaction has a signature and a slot number. Finding it takes one signature walk, either from the coin's curve account or from the PumpSwap pool account it created.",
    "short": [
      {
        "b": "Walk back from the pool or curve.",
        "t": "Call getSignaturesForAddress on the PumpSwap pool address, paginating with before, until you reach the oldest signature — that is the pool creation or migration transaction."
      },
      {
        "b": "The slot is in the transaction.",
        "t": "getTransaction returns the slot number for the transaction, which is the exact ordering Solana guarantees. blockTime gives the wall-clock time, when the RPC knows it."
      },
      {
        "b": "Or just open the migration link.",
        "t": "The coin's page on pump.fun or an explorer links a 'migrated' or 'graduated' transaction; its slot and time are printed on the transaction page."
      }
    ],
    "blocks": [
      {
        "h": "The two accounts you can walk",
        "p": [
          "The first route is the bonding curve account: it is activated when the coin is created and its last signature is the transaction that completed the curve and migrated it. The second is the PumpSwap pool account, which is created by the migration itself, so its oldest signature is the migration transaction.",
          "Use whichever address you have. The pool address is visible on the pair page; the curve address is derived from the mint with the seeds [\"bonding-curve\", mint]."
        ],
        "table": {
          "head": [
            "Start from",
            "What its oldest signature is",
            "How to get the address"
          ],
          "rows": [
            [
              "PumpSwap pool",
              "The migration transaction that created the pool",
              "Pair page on DexScreener or an explorer"
            ],
            [
              "Bonding curve PDA",
              "The coin creation transaction",
              "Derive seeds ['bonding-curve', mint]; its newest signature is the final buy"
            ],
            [
              "Coin mint",
              "The creation transaction",
              "The mint address itself"
            ]
          ]
        }
      },
      {
        "h": "The calls, in order",
        "code": {
          "lines": [
            "# 1. page back through the pool's signatures until the oldest comes back",
            "getSignaturesForAddress <POOL> limit=1000",
            "# while a full page comes back, repeat with before=<last signature>",
            "# the last signature in the oldest page is the pool creation tx",
            "",
            "# 2. fetch that transaction with its slot and block time",
            "getTransaction <SIGNATURE> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "-> result.slot        // the migration slot, exact",
            "-> result.blockTime   // unix seconds, may be null on some RPCs",
            "",
            "# 3. convert the time",
            "new Date(result.blockTime * 1000).toISOString()"
          ]
        },
        "after": [
          "An RPC that prunes history will answer null for a very old transaction. Use an archive RPC or an explorer page for a migration older than the node's retention window."
        ]
      },
      {
        "h": "Why the slot matters more than the clock",
        "p": [
          "Block explorers round block times to the second, and several transactions can share a second. The slot is the only ordering Solana guarantees, so when you compare the migration with the first buys in the new pool, compare slots.",
          "The same works in reverse for a coin still on the curve: read the slot of its creation transaction and subtract from the current slot to get its age in slots, at roughly 400 ms each."
        ],
        "note": "getBlockTime can return null for a skipped slot or an old block; getTransaction's own blockTime field is the easier source for one transaction."
      }
    ],
    "faq": [
      {
        "q": "How do I find a pump.fun migration transaction?",
        "a": "Open the PumpSwap pool address created for the coin and read its oldest signature, or open the curve account and read its newest. Either way the migration transaction is the one that created the pool and completed the curve."
      },
      {
        "q": "Does getTransaction give me the slot?",
        "a": "Yes. The transaction result has a slot field and usually a blockTime in unix seconds. Pass maxSupportedTransactionVersion: 0 so versioned transactions decode instead of returning null."
      },
      {
        "q": "What if the RPC returns null for an old migration?",
        "a": "The node has pruned the transaction. Use an archive RPC endpoint or read the slot and time from an explorer's transaction page for that signature."
      },
      {
        "q": "Can I tell the migration slot from the token's chart?",
        "a": "Not exactly. The chart puts a marker at the migration, but the exact slot number is only in the transaction; read it there if you are comparing it with other transactions."
      }
    ],
    "links": [
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "pump.fun migration paused or stuck",
        "d": "What a full curve waiting for migration looks like."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "The mechanics of curve completion and the migration step."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "getSignaturesForAddress before and until",
        "d": "How to page a Solana address's history without missing signatures."
      }
    ]
  },
  {
    "slug": "solana-bonding-curve-progress-percentage-meaning",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Launchpad · Curve progress",
    "question": "What does the bonding curve progress percentage on a Solana launchpad actually mean?",
    "shortQ": "It is the share of the curve's sale allocation that has been bought — on a standard pump.fun curve, tokens sold ÷ 793,100,000 — so 100% means the curve is empty and the coin migrates, not that the token is good or that demand will continue",
    "title": "What Bonding Curve Progress % Really Means | AutoCat",
    "desc": "Curve progress is the share of the sale allocation already bought: tokens sold divided by 793.1M on a standard pump.fun curve. 100% triggers migration, nothing more.",
    "keywords": "bonding curve progress, pump.fun progress percentage, pumpfun curve 100%, bonding curve completion, launchpad progress bar meaning, pump.fun graduation percentage",
    "lede": "Every launchpad coin page shows a progress bar. It is arithmetic, not a forecast: the curve has a fixed allocation of tokens for sale, and the bar is the share of that allocation that buyers have taken. On a standard pump.fun curve that allocation is 793,100,000 of the 1,000,000,000 supply, and the bar reaches 100% when the last of those tokens is bought — the moment the coin becomes eligible to migrate.",
    "short": [
      {
        "b": "Progress is supply sold.",
        "t": "The bar is the tokens bought from the curve divided by the sale allocation. It says nothing about who bought them or whether anyone will buy later."
      },
      {
        "b": "100% triggers migration, not success.",
        "t": "A completed curve moves its SOL and remaining tokens into a pool. The token is not graded, audited or endorsed by reaching the end."
      },
      {
        "b": "The last few percent are the cliff.",
        "t": "Price is highest just before completion, and the cheapest holders are the ones deciding whether to sell into the new pool."
      }
    ],
    "blocks": [
      {
        "h": "How the number is calculated",
        "p": [
          "The curve account stores <code>real_token_reserves</code>, the tokens still unsold, and the launch starts it at 793,100,000 tokens (for the standard pump.fun curve). Progress is simply 1 − real_token_reserves ÷ 793,100,000, or equivalently tokens sold ÷ 793,100,000.",
          "Because the curve price is fixed by the same reserves, progress and price are the same fact seen twice: a curve at 80% has the price that follows from having sold 80%. There is no separate demand reading hidden in the bar."
        ],
        "code": {
          "lines": [
            "// standard pump.fun curve: sale allocation = 793,100,000 tokens",
            "const SALE = 793_100_000e6;              // 6 decimals",
            "const progress = 1 - rTok / SALE;        // 0 .. 1",
            "const pct = (progress * 100).toFixed(1) + '%';",
            "",
            "// price at that point (SOL per token):",
            "const price = vSol / vTok;               // lamports per base unit"
          ]
        }
      },
      {
        "h": "What each band of the bar means",
        "table": {
          "head": [
            "Progress",
            "What is true on chain",
            "The question worth asking"
          ],
          "rows": [
            [
              "Under 20%",
              "Most of the sale allocation is unsold",
              "Is anything bringing buyers to this coin at all?"
            ],
            [
              "20–50%",
              "A first wave has bought; the curve is early",
              "Were those buys one cluster or many wallets?"
            ],
            [
              "50–85%",
              "Half to most of the curve is sold",
              "Who bought below half and is still holding?"
            ],
            [
              "85–99%",
              "A migration is forming; price is near its high",
              "Who holds the cheap supply, and will they sell into the pool?"
            ],
            [
              "100% / migrated",
              "The curve is empty; a pool is live",
              "How deep is the pool, and what is the insider share?"
            ]
          ]
        }
      },
      {
        "h": "Why the bar is not a quality score",
        "p": [
          "Curves that stall below half are common: the launch sold some tokens, the chart flattened and the buyers moved on. Curves that race to 100% in minutes are usually driven by a coordinated group that prepared the buys before the coin was public. A slow climb over hours with a spread of buyers is rarer — and the least exciting to watch.",
          "A curve can also be pushed toward completion by the deployer's own wallets, which does not mean outside demand exists. The bar counts tokens, not independent people."
        ],
        "warn": "Treating the last few percent as a discount is backwards: the price is at its highest just before completion, and the buyers who arrive to 'catch the graduation' are the exit liquidity for everyone who bought lower."
      }
    ],
    "faq": [
      {
        "q": "What happens when the bonding curve reaches 100%?",
        "a": "The curve stops selling and the coin migrates: the raised SOL and the remaining tokens seed a pool (PumpSwap for pump.fun, a Raydium pool for LaunchLab coins). Trading then moves to that pool."
      },
      {
        "q": "Is a higher curve percentage better?",
        "a": "No. It only means more of the allocation has been bought. Whether the coin is worth holding depends on who bought, who still holds and how deep the post-migration pool will be."
      },
      {
        "q": "Why does a curve sit at 99% for hours?",
        "a": "The last few percent is where buyers stop paying the highest curve price. The remaining tokens stay unsold until someone is willing to take them, so the curve can stall just short of completion."
      },
      {
        "q": "Can the percentage go down?",
        "a": "Yes, in the sense that a sale puts tokens back into real_token_reserves, lowering tokens sold. The curve's progress is the current reserve state, not a high-water mark."
      }
    ],
    "links": [
      {
        "h": "/guides/read-pumpfun-bonding-curve-timing.html",
        "t": "Reading a pump.fun bonding curve",
        "d": "Progress vs price and why graduation is the most competitive minute."
      },
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "What a bonding curve is and how it prices a launch."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "What actually changes when a curve completes."
      }
    ]
  },
  {
    "slug": "solana-token-deployer-launch-buy-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Deployer · Launch buy",
    "question": "How do I check how much of a new Solana token the deployer bought in the launch transaction?",
    "shortQ": "Open the coin's creation transaction and read the token balance change of the deployer's wallet: the launch buy, if any, shows as tokens credited to the deployer in that same transaction or the next, and is also reported as the dev's holding on the launchpad page",
    "title": "Check the Deployer's Launch Buy on a New Token | AutoCat",
    "desc": "The deployer's launch buy is the token balance credited to the creating wallet in the creation transaction. Read pre and post token balances, then check what it still holds.",
    "keywords": "pump.fun dev buy, deployer launch buy solana, check dev holding token, creator initial buy, solana launch transaction token balances, dev bought percentage",
    "lede": "Almost every launchpad lets the creator buy some of the curve supply in the same transaction that creates the coin. That buy is public. The creation transaction shows the deployer's wallets before and after, so you can see exactly how many tokens the deployer took at launch and at what price — and the launchpad's coin page usually summarises the same number as the dev's holding.",
    "short": [
      {
        "b": "The launch buy is in the creation transaction.",
        "t": "A creator's initial buy is part of, or immediately follows, the transaction that creates the mint and curve. The deployer's token account balance jumps by the amount bought."
      },
      {
        "b": "Read pre and post token balances.",
        "t": "getTransaction with jsonParsed returns preTokenBalances and postTokenBalances by owner. The difference for the deployer's wallet is the launch buy."
      },
      {
        "b": "A launch buy is not the whole dev holding.",
        "t": "The deployer can also have bought later, from another wallet, or received tokens from a bundle wallet. Check both the launch amount and the current holding."
      }
    ],
    "blocks": [
      {
        "h": "Reading it from the creation transaction",
        "p": [
          "Find the token's creation transaction: for a pump.fun coin, go to the mint's first signature. The transaction creates the mint, the bonding curve account and the deployer's token account. If the creator chose an initial buy, tokens move from the curve to the deployer within that transaction and the SOL spent shows in the deployer's balance change.",
          "In the parsed response, <code>preTokenBalances</code> and <code>postTokenBalances</code> list each token account by owner. Find the row for the deployer's address and subtract. If no initial buy was made, the deployer's balance is zero after creation."
        ],
        "code": {
          "lines": [
            "# find the creation transaction",
            "getSignaturesForAddress <MINT> limit=1000   # oldest = creation",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# in the result, compare the deployer's token account:",
            "pre  = preTokenBalances.find(b => b.owner === DEPLOYER)",
            "post = postTokenBalances.find(b => b.owner === DEPLOYER)",
            "devBuy = (post?.uiTokenAmount?.uiAmount ?? 0) - (pre?.uiTokenAmount?.uiAmount ?? 0)",
            "",
            "# the SOL side: postBalances[deployerIdx] - preBalances[deployerIdx]",
            "# includes the buy, fees and the rent for the new accounts"
          ]
        }
      },
      {
        "h": "What the numbers mean",
        "table": {
          "head": [
            "Observation at launch",
            "What it usually means",
            "What to check next"
          ],
          "rows": [
            [
              "Deployer bought 0 tokens",
              "No dev buy; creator has no token exposure",
              "Whether another wallet in the first slot bought for them"
            ],
            [
              "Deployer bought 1–5% of supply",
              "Typical creator stake aligned with the coin",
              "Has the dev sold any since? Check current balance"
            ],
            [
              "Deployer bought 10%+ of supply",
              "Large creator position on the curve",
              "How much of it is still held and at what cost"
            ],
            [
              "Several wallets bought in the same slot as creation",
              "Possible bundle around the deployer",
              "Who funded those wallets; see the funding trace"
            ]
          ]
        }
      },
      {
        "h": "Launch buy versus current holding",
        "p": [
          "The launch buy is a snapshot at the first transaction. A deployer can add later buys, transfer tokens to another wallet, or sell everything. To see where the position stands now, read the deployer's current token accounts for that mint (getTokenAccountsByOwner) or use the coin's holder list.",
          "pump.fun's 'dev sold all' label tracks the creator wallet's remaining balance; it does not cover wallets the creator may control elsewhere. A 'dev did not sell' badge is a statement about one wallet."
        ],
        "warn": "A creator who bought a large launch allocation and still holds it is a sell wall above your entry. Size your position against how much that wallet would take to sell into the pool, not against its wallet count."
      }
    ],
    "faq": [
      {
        "q": "How do I see how much the pump.fun creator bought at launch?",
        "a": "Open the coin's creation transaction and read the token balance credited to the creator's wallet, or read the dev holding shown on the coin page. Both describe the creator's initial buy on the curve."
      },
      {
        "q": "What does a dev buying 0 tokens at launch mean?",
        "a": "The creator made no initial buy, so they hold no curve tokens from launch. It does not rule out another wallet funded by the creator buying in the same slot; check the first buyers' funding and slot."
      },
      {
        "q": "Can the deployer buy more after launch?",
        "a": "Yes. A creator can buy on the curve or the pool at any time, and can hold tokens in other wallets. Check the creator's current token accounts for the mint rather than relying on the launch snapshot."
      },
      {
        "q": "Is a large dev buy a bad sign?",
        "a": "Not automatically. It is exposure, but it is also a large position that has to be sold to realise anything. Read it as a potential overhang and compare it with the pool depth and what the dev has done since."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-dev-sold-all-warning.html",
        "t": "pump.fun 'dev sold all' warning",
        "d": "What the label means about the creator wallet's remaining tokens."
      },
      {
        "h": "/glossary/dev-sell.html",
        "t": "Dev sell",
        "d": "What a developer selling their allocation means for a token."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to subtract the pool and trace the wallets that matter."
      }
    ]
  },
  {
    "slug": "solana-letsbonk-create-token-fee",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "LetsBonk · Fees",
    "question": "How much does it cost to create a token on LetsBonk.fun, and what fee does it take on trades?",
    "shortQ": "Launching on LetsBonk.fun has no platform creation fee at the time of writing: you pay about 0.021 SOL of account rent and Metaplex metadata cost. Curve trades pay 1.5% on the standard Memes setting (1.25% LetsBonk plus 0.25% Raydium), read on chain in late 2026",
    "title": "LetsBonk.fun Token Creation and Trading Fees | AutoCat",
    "desc": "LetsBonk.fun has no launch platform fee: creation costs roughly 0.021 SOL of rent and metadata. Curve trades pay about 1.5%; the migrated Raydium pool has its own fee.",
    "keywords": "letsbonk fees, bonk.fun create token cost, letsbonk launch fee, bonkfun trading fee, letsbonk graduation fee, bonk.fun platform fee percent, how much to launch bonk.fun",
    "lede": "A LetsBonk.fun launch is a Raydium LaunchLab launch. The launchpad does not charge a fee to create the coin at the time of writing; the cost of a launch is what Solana charges for the accounts and the Metaplex metadata. The platform earns on trades instead, through a fee charged on the bonding curve and, after graduation, through the Raydium pool's fee configuration.",
    "short": [
      {
        "b": "No platform creation fee.",
        "t": "At the time of writing, creating the coin costs roughly 0.021 SOL: about 0.0106 SOL of account rent for the mint, metadata, pool and vault accounts, plus the 0.01 SOL Metaplex metadata fee."
      },
      {
        "b": "Curve trades pay about 1.5%.",
        "t": "The Memes setting read on chain in November 2026 charged 1.25% to the LetsBonk platform plus 0.25% to Raydium. The Bonkers setting charged 1% platform and 0.05% creator."
      },
      {
        "b": "After graduation the Raydium pool sets the fee.",
        "t": "Late 2026 readings showed a 0.50% trade fee plus a 0.75% pool creator fee on the migrated CPMM pool, with the pool creator set to a LetsBonk wallet."
      }
    ],
    "blocks": [
      {
        "h": "What a launch costs",
        "table": {
          "head": [
            "Cost",
            "Amount at the time of writing",
            "Paid to"
          ],
          "rows": [
            [
              "Platform creation fee",
              "0",
              "—"
            ],
            [
              "Account rent (mint, metadata, curve, vaults)",
              "About 0.0106 SOL",
              "Solana rent deposit"
            ],
            [
              "Metaplex metadata fee",
              "0.01 SOL",
              "Metaplex"
            ],
            [
              "Your optional first buy",
              "Your choice",
              "The bonding curve"
            ],
            [
              "Curve trading fee (Memes setting)",
              "1.5% per buy or sell",
              "1.25% LetsBonk + 0.25% Raydium"
            ],
            [
              "Raydium CPMM pool creation",
              "0.15 SOL, paid by Raydium on the standard migration path",
              "Raydium"
            ]
          ]
        },
        "note": "Readings of the LaunchLab platform configurations and live trades in late 2026 put the totals here. Launchpads change configs; the coin's own launch transaction and Raydium's LaunchLab platform list are the current source."
      },
      {
        "h": "Who gets the fee on the curve",
        "p": [
          "A LetsBonk curve trade calls Raydium's LaunchLab program with a LetsBonk platform configuration account. The protocol share (0.25%) goes to Raydium; the platform share (1.25% on the Memes setting) goes to LetsBonk. The creator fee on the curve was set to zero on that configuration in late 2026, which means the token creator earned nothing from curve trades.",
          "Some settings do include a creator fee: the Bonkers configuration read in late 2026 charged 1% platform plus 0.05% creator. A launch form saying 'no creator fee' tells you which setting you are on."
        ]
      },
      {
        "h": "Fees after graduation",
        "p": [
          "The graduated coin trades in a Raydium CPMM pool. That pool has its own fee configuration, which in late 2026 read as 0.50% trade fee plus 0.75% pool creator fee. Raydium's pool creation code names the pool's creator as the fee receiver, and for the LetsBonk pools read in December 2026 the creator was a LetsBonk address, not the wallet that launched the coin.",
          "Whether LetsBonk passes any of that on to creators is a platform policy, not something encoded in the LaunchLab instructions. Check letsbonk.fun or the pool's current creator field before expecting a creator fee from a graduated coin."
        ]
      },
      {
        "h": "How to check a coin's fee before trading",
        "code": {
          "lines": [
            "# 1. read the curve's platform config account (listed in the buy/sell accounts)",
            "#    fields include the platform fee and creator fee rates",
            "#    program: LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj",
            "",
            "# 2. after graduation, open the Raydium CPMM pool",
            "#    read its fee config and its pool creator (the creator-fee receiver)",
            "",
            "# 3. confirm on a real quote or a small trade:",
            "#    amount out = quote after trade fee and creator fee are applied"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "How much does it cost to create a coin on LetsBonk.fun?",
        "a": "At the time of writing there is no platform creation fee: roughly 0.021 SOL covers the rent for the new accounts and the Metaplex metadata fee, plus any first buy you choose to make."
      },
      {
        "q": "What is the LetsBonk trading fee?",
        "a": "About 1.5% on the standard Memes setting: 1.25% platform fee and 0.25% Raydium protocol fee, read on chain in late 2026. The Bonkers setting was about 1.30%, including a 0.05% creator fee."
      },
      {
        "q": "Do LetsBonk creators earn trading fees?",
        "a": "On the Memes setting the curve creator fee was zero at the time of writing, and the graduated Raydium pool's creator fee went to a LetsBonk wallet. Any creator rewards are a LetsBonk platform policy; check the launchpad's current terms."
      },
      {
        "q": "Who pays the Raydium pool creation fee at graduation?",
        "a": "On the standard migration path, Raydium's own migration wallet pays the 0.15 SOL CPMM pool creation fee. It does not come out of the SOL raised on the curve."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-raydium-cpmm-pool-create-fee.html",
        "t": "Raydium CPMM pool creation fee",
        "d": "What creating a Raydium CPMM pool costs and why it can fail."
      },
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The pool program that a graduated LetsBonk coin trades in."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "What happens at graduation",
        "d": "Curve completion, migration and the first pool explained."
      }
    ]
  },
  {
    "slug": "solana-pumpfun-price-jump-at-migration",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Migration",
    "question": "Why does a pump.fun token's price jump or drop when it migrates into a pool?",
    "shortQ": "The PumpSwap pool opens at the same price the curve ended on — about 85 SOL against about 206.9 million reserved tokens, a ratio of ~0.000000411 SOL per token — so any jump after migration comes from thin pool depth, holders selling at once, or a display that has not switched over yet",
    "title": "Why a pump.fun Token's Price Moves at Migration | AutoCat",
    "desc": "A pump.fun migration opens the PumpSwap pool at the curve's final ratio, not a new price. Post-migration moves come from thin depth, instant selling or a stale chart.",
    "keywords": "pump.fun price jump migration, pumpfun graduation price drop, pumpswap first price, pump.fun migration price change, pump.fun graduates dump, migrated pool price",
    "lede": "A pump.fun coin does not get repriced when it graduates. The pool is seeded with the SOL the curve raised (about 85 SOL) and the tokens that were never sold on the curve (about 206.9 million), and that ratio is the price the curve ended on. What changes at migration is the mechanism: a curve with virtual reserves becomes an ordinary pool whose price moves with every trade. The first hour of that pool is where the movement comes from.",
    "short": [
      {
        "b": "The opening price equals the last curve price.",
        "t": "At completion the curve ratio is about 115 virtual SOL to 279.9 million virtual tokens. The pool seeds 85 SOL against 206.9 million tokens, the same ~0.000000411 SOL per token."
      },
      {
        "b": "Thin depth makes moves sharper.",
        "t": "The pool starts with only the SOL the curve raised. A single sell that was absorbed on the curve can move that pool price several percent."
      },
      {
        "b": "Stale displays look like a jump.",
        "t": "For a moment after migration, the launchpad page can still show the last curve price while the pool is already trading at a different one."
      }
    ],
    "blocks": [
      {
        "h": "Why the math is continuous",
        "p": [
          "The curve ends with x = 30 + 85 = 115 virtual SOL and y = 1,073,000,000 − 793,100,000 = 279,900,000 virtual tokens. Its last price is 115 ÷ 279,900,000, about 0.000000411 SOL per token.",
          "The migration takes the real SOL (about 85) and the tokens not sold on the curve (206,900,000) into the PumpSwap pool. 85 ÷ 206,900,000 is also about 0.000000411 SOL per token. The virtual offsets (30 SOL and 73 million tokens) cancel out, so the pool opens where the curve closed."
        ],
        "table": {
          "head": [
            "At migration",
            "Curve (virtual reserves)",
            "PumpSwap pool (real)"
          ],
          "rows": [
            [
              "SOL side",
              "115 (30 virtual + 85 real)",
              "About 85"
            ],
            [
              "Token side",
              "279,900,000 virtual",
              "About 206,900,000 reserved"
            ],
            [
              "Ratio (SOL per token)",
              "~0.000000411",
              "~0.000000411"
            ],
            [
              "Market cap at 1B supply",
              "~411 SOL",
              "~411 SOL"
            ]
          ]
        }
      },
      {
        "h": "Why the chart still jumps or drops",
        "p": [
          "First, everyone who bought on the curve can now sell into a single pool. The cheapest holders paid a fraction of the final price, and their first sells land on the thinnest liquidity the pool will ever have.",
          "Second, the pool is small relative to the crowd: about 85 SOL of depth. A few SOL of sells is already a large fraction of the pool and moves the price steeply, in the same way a large swap would.",
          "Third, indexers and launchpad pages take a moment to switch from the curve to the pool. A page still showing the last curve price next to a DEX already trading lower reads as an instant drop.",
          "Fourth, the fee schedule changes: the curve fee (about 1%) is replaced by the pool's fee and price impact, so the round-trip cost is different."
        ],
        "after": [
          "None of this is a repricing event. If the pool price is far from the curve's last price minutes after migration, trades did that, not the migration transaction."
        ]
      },
      {
        "h": "How to read the first hour",
        "ul": [
          "Find the PumpSwap pool created by the migration transaction and read its reserves: the SOL side is your depth.",
          "List the wallets that bought on the curve and check which ones have already sent tokens to the pool (their token balance fell).",
          "Compare the first sells' size in SOL with the pool's SOL reserve; a 5 SOL sell against 85 SOL is a visible move.",
          "Ignore the launchpad page's price for the first minutes and read the pool's own price."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does a pump.fun token's price change at graduation?",
        "a": "Not by the migration itself. The PumpSwap pool is seeded so its opening ratio equals the curve's final price, about 0.000000411 SOL per token on a standard curve. Later moves are trades into the pool."
      },
      {
        "q": "Why does my token drop right after it migrates?",
        "a": "Usually because early curve buyers sell into a pool that starts thin — about 85 SOL deep. That is a sell wave, not a mistake in the migration price."
      },
      {
        "q": "How many tokens go into the pool at migration?",
        "a": "About 206.9 million of the 1 billion supply, the part not sold on the curve, alongside the SOL the curve raised. The figure is the token supply minus the 793.1 million curve allocation."
      },
      {
        "q": "Why do two sites show different prices right after migration?",
        "a": "One of them is still showing the last curve price or has not indexed the pool yet. Use the price from the PumpSwap pool created in the migration transaction."
      }
    ],
    "links": [
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "What changes at migration and what the dangerous first hour looks like."
      },
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How curve reserves set the price before migration."
      },
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "pump.fun migration paused or stuck",
        "d": "How to verify where a coin really is while migration is pending."
      }
    ]
  },
  {
    "slug": "solana-bonding-curve-never-completes-tokens",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Launchpad · Stalled curve",
    "question": "What happens to my tokens if a Solana launchpad bonding curve never reaches 100%?",
    "shortQ": "Nothing expires: the curve stays open and you can sell your tokens back to it at the current curve price, which falls as you sell, paid from the real SOL reserve already in the curve — but the coin never migrates, so there is no pool and no new venue",
    "title": "If a Bonding Curve Never Reaches 100% | AutoCat",
    "desc": "A stalled bonding curve does not expire. Holders can still sell back to the curve for the real SOL it holds, at a falling price, but the coin never graduates or gets a pool.",
    "keywords": "pump.fun curve not complete, bonding curve stalled, launchpad curve never finishes, pumpfun stuck at 90%, sell back to bonding curve, pump.fun dead coin",
    "lede": "A bonding curve that stalls at 40% or 99% is still a working contract. The tokens you bought are in your wallet and the curve's vault still holds the SOL buyers put in. You can sell back into the curve at the price its reserves imply; what you cannot do is force it to graduate. Without completion there is no pool, no migration and no market other than the curve itself.",
    "short": [
      {
        "b": "The curve does not expire.",
        "t": "There is no deadline. A curve sits at whatever progress buyers left it at, and buy and sell instructions continue to work."
      },
      {
        "b": "You can sell back, at the curve price.",
        "t": "A sell returns SOL from the curve's real SOL reserve at the reserve ratio, minus the fee. As sellers drain that reserve the price falls."
      },
      {
        "b": "No completion means no pool.",
        "t": "Graduation only happens when the last sale token is bought. Until then the coin has no AMM market and no chart outside the curve."
      }
    ],
    "blocks": [
      {
        "h": "What a stalled curve is, on chain",
        "p": [
          "On a pump.fun curve the <code>complete</code> flag stays false while any real token remains. <code>real_sol_reserves</code> is the SOL sitting in the curve's vault, ready to pay sellers; <code>real_token_reserves</code> is the unsold supply. A curve at 60% has 40% of the 793.1 million sale tokens still on sale and the SOL it raised so far in the vault.",
          "Nothing on the program tells the curve to time out. It stays in that state until someone buys the remaining tokens and flips <code>complete</code> to true."
        ],
        "table": {
          "head": [
            "State",
            "What is still possible",
            "What is not"
          ],
          "rows": [
            [
              "Curve under 100%",
              "Buy at the curve price; sell back at the curve price",
              "No pool, no DEX pair, no migration"
            ],
            [
              "Curve at 99%",
              "Same, with the last tokens priced highest",
              "No graduation until the last token is bought"
            ],
            [
              "Curve complete",
              "Migration runs; pool opens",
              "The curve no longer pays sellers"
            ],
            [
              "Migrated",
              "Trade in the pool",
              "Selling back to the curve fails"
            ]
          ]
        }
      },
      {
        "h": "How much SOL you can actually get back",
        "p": [
          "A sale on the curve pays out from the real SOL reserve. The amount follows the constant-product formula in reverse: for t tokens sold, SOL out = x_start − k ÷ (y_start + t), where x and y are the virtual reserves. Minus the trading fee, that is what reaches your wallet.",
          "Because each sale lowers the price, the reserve can be emptied by enough sellers. If you bought late at a high curve price, selling back early in a stalled coin returns much less than you paid — the buyers before you have first claim on the same SOL."
        ],
        "code": {
          "lines": [
            "// curve state after a stalled launch",
            "realSol = curve.real_sol_reserves / 1e9;      // SOL still in the vault",
            "left    = curve.real_token_reserves / 1e6;    // tokens still for sale",
            "",
            "// selling t tokens back (before the fee):",
            "solOut = vSol - (vSol * vTok) / (vTok + t);",
            "// if solOut > realSol, the curve cannot pay it in full"
          ]
        }
      },
      {
        "h": "What can still move a stalled curve",
        "ul": [
          "A whale or the deployer buying the remaining tokens can complete the curve in one or a few transactions — expensive near the end, and possible at any time.",
          "A team announcement or a new story can bring buyers back; the curve price then rises from where it stalled.",
          "The creator cannot flip the curve to complete without buying the remaining supply; the program only completes on a buy that exhausts the real token reserve.",
          "Selling pressure can push the curve further from completion and drain the SOL side."
        ],
        "warn": "A stalled curve is not a rug by itself: the SOL is in the curve's vault, not in the creator's wallet. It is a failed launch unless something new brings buyers, and the price of getting out is the price the curve pays right now."
      }
    ],
    "faq": [
      {
        "q": "Do I lose my tokens if a bonding curve never finishes?",
        "a": "No. The tokens are in your wallet and the curve still accepts sells. What you receive is the curve's current price for them, paid out of the SOL the curve holds, minus the trading fee."
      },
      {
        "q": "Can a stalled bonding curve be forced to complete?",
        "a": "Only by buying the remaining real tokens. Anyone can do it, and the cost is the curve price for whatever is left. The launchpad cannot flip it, and the creator cannot skip the buy."
      },
      {
        "q": "Can I still sell a token whose curve is stuck at 90%?",
        "a": "Yes, back to the curve while it is not complete. After completion the curve sells stop working and the market is the migrated pool; a failed sell on the curve then is usually because the coin has already graduated."
      },
      {
        "q": "Does a stalled curve mean the coin is a scam?",
        "a": "No. Most stalled launches are simply launches that did not attract buyers. The funds raised sit in the curve vault and remain available to sellers; a scam would need one of the other mechanisms, such as a live mint authority or tokens concentrated in the creator's wallets."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a curve prices buys and sells while the launch is open."
      },
      {
        "h": "/guides/read-pumpfun-bonding-curve-timing.html",
        "t": "Reading a pump.fun bonding curve",
        "d": "What progress and price say about a curve that has slowed down."
      },
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "pump.fun migration paused or stuck",
        "d": "What a curve that reached 100% but has not migrated means."
      }
    ]
  },
  {
    "slug": "solana-meteora-dynamic-bonding-curve-dbc",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Meteora · DBC",
    "question": "What is Meteora's Dynamic Bonding Curve (DBC), and how does a token graduate from it?",
    "shortQ": "Meteora's Dynamic Bonding Curve is a launch program (dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN) that launchpads such as Bags, Believe and Jupiter Studio build on: a project configures its own curve and quote threshold, and when the threshold is met a migration creates a Meteora DAMM v2 pool",
    "title": "Meteora Dynamic Bonding Curve (DBC) Explained | AutoCat",
    "desc": "Meteora DBC is a configurable bonding-curve launch program behind several launchpads. A completed curve migrates into a Meteora DAMM v2 pool via a migration keeper.",
    "keywords": "meteora dbc, dynamic bonding curve meteora, meteora dbc graduation, dbcij3 program id, meteora damm v2 migration, bags launchpad, believe launchpad, jupiter studio dbc",
    "lede": "Meteora's Dynamic Bonding Curve (DBC) is infrastructure rather than a single launchpad. A project defines a curve configuration — supply, curve shape, quote mint and the quote threshold that completes it — and a launchpad front end runs launches on top. When a curve completes, Meteora's migration keeper (or a manual migrator) moves the liquidity into a DAMM v2 pool and the token trades there.",
    "short": [
      {
        "b": "One program, many launchpads.",
        "t": "DBC lives at dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN. Launchpads like Bags, Believe and Jupiter Studio configure it rather than writing their own curve."
      },
      {
        "b": "The threshold is configured per curve.",
        "t": "When the quote reserve reaches the configured migration threshold, curve trading stops and the pool becomes eligible to migrate. SOL, USDC and several other quote mints are supported."
      },
      {
        "b": "Graduation lands in DAMM v2.",
        "t": "New DBC configs migrate into a Meteora DAMM v2 pool, with liquidity split between partner and creator buckets that can be unlocked, permanently locked or vesting."
      }
    ],
    "blocks": [
      {
        "h": "DBC's program and states",
        "p": [
          "The DBC program id is <code>dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN</code>, with a pool authority PDA of <code>FhVo3mqL8PW5pH5U2CN4XE33DokiyZnUwuGpH2hmHLuM</code>. During the curve phase trades go against a virtual pool; once the quote reserve reaches the config's migration threshold, normal curve trading stops and migration begins.",
          "Migration is tracked as a sequence of states: <code>PreBondingCurve</code> while the curve trades, <code>PostBondingCurve</code> when complete, <code>LockedVesting</code> when a required lock or vesting step is finished, and <code>CreatedPool</code> once the DAMM pool exists. Meteora runs a migration keeper on mainnet to graduate eligible pools automatically."
        ],
        "table": {
          "head": [
            "Quote mint on a DBC config",
            "Threshold example (late 2026)",
            "Where it migrates"
          ],
          "rows": [
            [
              "Wrapped SOL",
              "10 SOL",
              "Meteora DAMM v2"
            ],
            [
              "USDC",
              "750 USDC",
              "Meteora DAMM v2"
            ],
            [
              "JUP",
              "1,500 JUP",
              "Meteora DAMM v2"
            ],
            [
              "TRUMP",
              "100 TRUMP",
              "Meteora DAMM v2"
            ],
            [
              "VIRTUAL",
              "42,000 VIRTUAL",
              "Meteora DAMM v2"
            ]
          ]
        },
        "note": "Thresholds are set per pool configuration, not globally. These are examples from Meteora's published keeper list in late 2026; read the pool's own config for the exact number."
      },
      {
        "h": "What happens at migration",
        "p": [
          "At migration DBC uses the quote threshold reached on the curve, the base token amount allocated to the migrated pool and the migration price the curve discovered. New DBC configs must target DAMM v2; DAMM v1 remains only for pools already configured that way.",
          "DAMM v2 migration creates position NFTs for the migrated liquidity and applies whatever permanent locks or vesting locks the config specified. Liquidity can be split between the partner (launchpad) and the creator, each with unlocked, permanently locked or vesting buckets. DBC requires at least 10% of liquidity to remain locked on day one after migration, and vesting locks are capped at two years.",
          "For Token-2022 transfer-hook launches, DBC revokes the base mint's transfer-hook program id and authority at curve completion so the graduated mint can trade in DAMM v2 without the hook."
        ],
        "code": {
          "lines": [
            "# Meteora DBC mainnet program",
            "dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN",
            "",
            "# migration instructions seen in DBC history",
            "migration_damm_v2      # current path",
            "migrate_meteora_damm   # older path into DAMM v1 (legacy pools)",
            "",
            "# keeper that migrates eligible pools automatically",
            "9rpVELNUXLoMjAcc19UCVLJ73xjXNoYKENvRMHcci2V2"
          ]
        }
      },
      {
        "h": "What a DBC buyer should read",
        "ul": [
          "The pool configuration: its quote mint, threshold and fee split between partner and creator.",
          "The migration bucket: how much of the migrated liquidity is unlocked, locked and vesting, and for whom.",
          "The pool state: PreBondingCurve vs CreatedPool tells you whether the curve or the DAMM pool is the live market.",
          "The launchpad in front: DBC does not fix a creator-fee policy; the launchpad's config does."
        ],
        "warn": "A launchpad built on DBC can look very different from another DBC launchpad. The shared program makes the mechanics predictable; the platform configuration, the migration locks and the token's holders still decide your risk."
      }
    ],
    "faq": [
      {
        "q": "Which launchpads use Meteora's DBC?",
        "a": "Several Solana launchpads build on DBC, including Bags, Believe and Jupiter Studio at the time of writing. DBC is the launch primitive; the launchpad supplies the interface and the platform configuration."
      },
      {
        "q": "What is the Meteora DBC program id?",
        "a": "dbcij3LWUppWqq96dh6gJWwBifmcGfLSB5D4DuSMaqN on Solana mainnet and devnet, with the pool authority PDA FhVo3mqL8PW5pH5U2CN4XE33DokiyZnUwuGpH2hmHLuM."
      },
      {
        "q": "Where does a DBC token graduate to?",
        "a": "New configs migrate into a Meteora DAMM v2 pool through the migration_damm_v2 instruction. Older pools configured for DAMM v1 can still graduate through the legacy migrate_meteora_damm path."
      },
      {
        "q": "Is all the migrated liquidity locked?",
        "a": "No. DBC splits liquidity into partner and creator buckets, each of which can be unlocked, permanently locked or vesting. At least 10% must remain locked on day one, but the rest can be unlocked and managed by its owner."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "The pricing mechanism a DBC virtual pool runs before migration."
      },
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "What the token trades in once the curve migrates to DAMM v2."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "What happens at graduation",
        "d": "The general shape of a curve-to-pool migration on Solana."
      }
    ]
  },
  {
    "slug": "solana-pumpfun-token-supply-1-billion",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Supply",
    "shortQ": "A standard pump.fun coin is minted with a fixed 1,000,000,000 tokens at 6 decimals and its mint authority is revoked at creation, so the supply cannot be changed: 793.1 million are sold on the curve and the remaining 206.9 million are reserved for the migration pool",
    "question": "Why does a pump.fun token always show a total supply of 1 billion, and can it change?",
    "title": "pump.fun Token Supply: Why It's 1 Billion | AutoCat",
    "desc": "pump.fun mints standard coins with a 1 billion supply at 6 decimals and revokes the mint authority at creation, so the supply is fixed while the curve sells 793.1M.",
    "keywords": "pump.fun total supply 1 billion, pumpfun supply fixed, pump.fun mint authority revoked, pump.fun 1,000,000,000 supply, pumpfun 793.1 million curve, pump.fun 206.9 million liquidity, pump.fun decimals 6",
    "lede": "Every standard pump.fun coin looks the same at launch: 1,000,000,000 tokens with 6 decimals, stored as 1,000,000,000,000,000 base units in the mint account. The program's curve account also carries <code>token_total_supply</code> set to the same figure. Of that billion, 793.1 million are the curve's sale allocation and 206.9 million are held back to seed the pool when the coin graduates.",
    "short": [
      {
        "b": "The supply is fixed at creation.",
        "t": "The mint is created with 1,000,000,000 tokens (6 decimals) and the pump.fun program revokes the mint authority, so nobody can mint more."
      },
      {
        "b": "793.1 million are sold on the curve.",
        "t": "The curve's real token reserve starts at 793,100,000. That is the allocation the progress bar counts."
      },
      {
        "b": "206.9 million seed the pool.",
        "t": "The part of the billion not sold on the curve is reserved for liquidity at migration. It enters the PumpSwap pool when the curve completes."
      }
    ],
    "blocks": [
      {
        "h": "Where the billion comes from",
        "p": [
          "pump.fun's program creates the mint and initialises the bonding curve with the program's standard constants. The mint stores the supply as <code>1e15</code> base units with 6 decimals; divide by 10⁶ and you get 1,000,000,000 tokens. The curve account's <code>token_total_supply</code> field stores the same number.",
          "Because the mint authority is revoked at creation, the mint account's <code>mintAuthority</code> field is null from the first block. Only a mint authority can create new tokens, so the supply cannot be increased by the creator or anyone else."
        ],
        "table": {
          "head": [
            "Number",
            "Value",
            "Where it shows"
          ],
          "rows": [
            [
              "Total supply",
              "1,000,000,000 tokens",
              "Mint account, coin page"
            ],
            [
              "Decimals",
              "6",
              "Mint account"
            ],
            [
              "Curve sale allocation",
              "793,100,000 tokens",
              "Curve's initial real_token_reserves"
            ],
            [
              "Reserved for migration",
              "206,900,000 tokens",
              "Held out of the curve, goes to the pool"
            ],
            [
              "Mint authority",
              "null (revoked at creation)",
              "Mint account"
            ]
          ]
        }
      },
      {
        "h": "Can the supply change?",
        "p": [
          "Not for a standard pump.fun coin. Revoking the mint authority is permanent: no transaction can set it again, so no more tokens can exist. Tokens can be burned by holders, which lowers circulating supply but does not change the 1 billion that was issued.",
          "pump.fun has launched variants with different settings at the time of writing — coins quoted in other assets start from their own curve parameters, and the Mayhem Mode coins described on third-party trackers use a 2 billion supply. That is a different launch configuration, not a change to an existing coin's mint."
        ],
        "code": {
          "lines": [
            "# read the supply and mint authority from a public RPC",
            "getAccountInfo <MINT> jsonParsed",
            "-> info.supply    = '1000000000000000'   # base units, 6 decimals",
            "-> info.decimals  = 6",
            "-> info.mintAuthority = null             # revoked at creation",
            "-> info.freezeAuthority = null",
            "",
            "// tokens = Number(info.supply) / 10 ** info.decimals  // 1,000,000,000"
          ]
        }
      },
      {
        "h": "How the billion is split as the coin moves",
        "table": {
          "head": [
            "Stage",
            "On the curve",
            "In the pool",
            "Held by buyers"
          ],
          "rows": [
            [
              "At creation",
              "793.1M for sale",
              "0",
              "0 (until first buy)"
            ],
            [
              "Mid-curve",
              "793.1M − sold",
              "0",
              "sold"
            ],
            [
              "Migrated",
              "0",
              "206.9M + raised SOL liquidity",
              "sold on curve"
            ]
          ]
        },
        "after": [
          "The 206.9 million that enters the pool is why the fully diluted value stays consistent across migration: the pool holds that slice of the same billion alongside the SOL raised."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is the pump.fun supply really fixed at 1 billion?",
        "a": "For a standard pump.fun coin, yes. The mint is created with 1,000,000,000 tokens at 6 decimals and the mint authority is revoked immediately, so no new supply can be minted."
      },
      {
        "q": "What is the difference between 793.1 million and 1 billion on pump.fun?",
        "a": "793.1 million is the part of the supply sold on the bonding curve. The remaining 206.9 million is held back and becomes the token side of the PumpSwap pool when the coin graduates."
      },
      {
        "q": "Can a pump.fun creator burn tokens to change the supply?",
        "a": "A holder can burn tokens from their own account, which reduces the tokens in circulation, but it cannot change the mint's fixed 1 billion issuance. Burning other people's tokens is not possible without their tokens or a delegate."
      },
      {
        "q": "Why do some new pump.fun coins show a different supply?",
        "a": "Different launch settings exist — coins quoted in other assets and special modes such as Mayhem at the time of writing use their own parameters, including a 2 billion supply. Read the mint account to know which configuration a specific coin uses."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-account-82-byte-layout.html",
        "t": "The Solana mint account layout",
        "d": "Where supply and decimals sit in the 82-byte mint account."
      },
      {
        "h": "/qa/solana-getbalance-mint-lamports-not-supply.html",
        "t": "getBalance on a mint returns SOL",
        "d": "Why the mint's lamports are not its token supply."
      },
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How the 793.1 million sale allocation is priced along the curve."
      }
    ]
  },
  {
    "slug": "solana-launchpad-token-trades-before-pool",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Launchpad · Liquidity",
    "question": "How can a Solana token be trading before it has its own liquidity pool?",
    "shortQ": "Before graduation, a launchpad token trades against a bonding curve program instead of an AMM pool: the curve holds the SOL in its vault and quotes a price from virtual reserves, so no LP exists and there is no counterparty on the other side of your trade",
    "title": "How a Solana Token Trades Before It Has a Pool | AutoCat",
    "desc": "A launchpad coin trades on a bonding curve, not a pool: the program holds the SOL in a vault and prices trades from virtual reserves, so no LP token exists until migration.",
    "keywords": "solana token trading without pool, bonding curve vs liquidity pool, pump.fun no liquidity pool, how launchpad trading works, curve vault sol, bonding curve counterparty, pre-graduation token",
    "lede": "On a DEX a trade needs a liquidity pool: someone deposits two tokens and the swap moves the pool's reserves. A launchpad coin before graduation has no pool at all. The market is a bonding curve program that sells tokens from its own allocation and buys them back into the same allocation, with the SOL collected sitting in the curve's vault. That is why a coin can have a price, a chart and a volume figure with no LP anywhere.",
    "short": [
      {
        "b": "The curve is the counterparty.",
        "t": "A buy sends SOL to the curve and takes tokens from its sale allocation; a sell returns tokens and pays SOL from the curve's vault at the reserve price."
      },
      {
        "b": "The price comes from virtual reserves.",
        "t": "The curve stores virtual SOL and virtual token reserves and prices each trade off their ratio. Those reserves exist in the program, not in a pool."
      },
      {
        "b": "No pool or LP exists yet.",
        "t": "There is no AMM pool address or LP token for the coin until the curve completes and the migration creates one."
      }
    ],
    "blocks": [
      {
        "h": "What holds the SOL before graduation",
        "p": [
          "The curve pays for buys out of its own vault. On a pump.fun coin the curve account and its token vault are PDAs of the pump program; <code>real_sol_reserves</code> records how much SOL is in there, and every sell is settled from it at the curve price.",
          "That is why a pre-graduation coin does not need buyers on the other side: the curve is coded to buy back. It is also why the curve can run out of SOL for sellers only in the sense that the price falls toward the bottom of the curve as the reserve is drawn down."
        ],
        "table": {
          "head": [
            "Feature",
            "Bonding curve (before graduation)",
            "AMM pool (after graduation)"
          ],
          "rows": [
            [
              "Counterparty",
              "The program's curve",
              "Liquidity providers' reserves"
            ],
            [
              "Where price comes from",
              "Virtual reserves: x × y = k",
              "Pool reserves: x × y = k"
            ],
            [
              "What holds the SOL",
              "The curve vault",
              "The pool's vault accounts"
            ],
            [
              "LP token",
              "None",
              "Yes, minted at pool creation"
            ],
            [
              "Who can sell",
              "Any holder, back to the curve",
              "Any holder, against the pool"
            ],
            [
              "Chart venue",
              "Launchpad page / curve tracker",
              "DEX pair page"
            ]
          ]
        }
      },
      {
        "h": "Where the 'liquidity' number is",
        "p": [
          "On a DEX pair page liquidity is the value of the pool's two sides. A pre-graduation coin has no such pair, so a liquidity figure you see for it either comes from the curve's SOL reserve (what the curve has raised) or is simply zero because no pool is indexed yet.",
          "Once the curve completes, the raised SOL and the remaining tokens become a pool and a pair appears. From then on the depth that matters is the pool's, not the curve's."
        ],
        "code": {
          "lines": [
            "# pre-graduation: the only SOL the coin controls is the curve's raised SOL",
            "curve.real_sol_reserves  # lamports paid in by buyers, payable to sellers",
            "curve.real_token_reserves # sale tokens still on the curve",
            "",
            "# post-graduation: the pool's vault accounts hold the liquidity",
            "# pair page 'liquidity' = SOL side + token side of the pool at current price"
          ]
        }
      },
      {
        "h": "What a buyer should check while the coin is on the curve",
        "ul": [
          "The curve's real SOL reserve: that is what stands behind your ability to sell back.",
          "Who bought the curve supply so far: a curve whose allocation went to one cluster is a sell wall at migration.",
          "How close completion is: near the end, the curve price is at its highest and the pool will start thin.",
          "That the coin has no pool yet: any page showing an AMM pool for it may be showing a different token with the same ticker."
        ],
        "warn": "A curve price is not a market price. Until the coin migrates, the price is what the curve formula says, and your exit is back into that same curve — at a lower price as you sell."
      }
    ],
    "faq": [
      {
        "q": "How can a Solana token trade with no liquidity pool?",
        "a": "A launchpad coin trades against a bonding curve program rather than an AMM pool. The curve holds the SOL collected in its vault and quotes prices from virtual reserves, buying and selling against its own token allocation."
      },
      {
        "q": "Where is the SOL held before a token graduates?",
        "a": "In the bonding curve's vault, recorded in the curve account's real SOL reserve. When the curve completes, that SOL becomes the SOL side of the migrated pool."
      },
      {
        "q": "Does a pre-graduation coin have an LP token?",
        "a": "No. An LP token is minted when the AMM pool is created at migration. Before graduation there is no pool and no LP supply to check."
      },
      {
        "q": "Why does DexScreener show no liquidity for my new token?",
        "a": "Because it is still on the bonding curve and no AMM pair exists yet. A pair appears after the coin graduates and a pool is created; until then the coin trades only on the launchpad curve."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How a curve prices trades with no liquidity pool."
      },
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "pump.fun migration paused or stuck",
        "d": "What to check when a full curve has not produced a pool yet."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "How a curve turns into a pool and what changes for holders."
      }
    ]
  },
  {
    "slug": "solana-pumpfun-sell-back-bonding-curve",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Selling",
    "question": "Can I always sell a pump.fun token back to the bonding curve, and at what price?",
    "shortQ": "While the curve is not complete you can sell back to it at any time, receiving SOL from the curve's real reserve at the reserve ratio minus the fee — the price falls as you sell — but the moment the curve completes and migrates, curve sells stop and you must sell in the PumpSwap pool instead",
    "title": "Selling Back to a pump.fun Bonding Curve | AutoCat",
    "desc": "While a pump.fun curve is open, any holder can sell back to it for SOL at the reserve price minus the fee. After migration the curve closes and the pool is the only exit.",
    "keywords": "sell back to pump.fun curve, pump.fun sell on curve, pumpfun curve sell price, pump.fun sell after migration, pump.fun can't sell curve, bonding curve sell formula, pump.fun sell fee",
    "lede": "A bonding curve is a two-way market: the program buys tokens back from holders as well as selling them. On a pump.fun coin that means a holder can sell to the curve at any moment while the curve is open. The price is the curve's current reserve ratio, not the price you bought at, so a large sell moves the price down along the curve and a late buyer can get back much less than they paid.",
    "short": [
      {
        "b": "Yes — while the curve is open.",
        "t": "The pump.fun sell instruction exchanges tokens for SOL from the curve's real reserve. It does not need another buyer."
      },
      {
        "b": "The price is the curve's, minus the fee.",
        "t": "Sell output follows the constant-product formula in reverse, and the trading fee is taken out before the SOL reaches your wallet."
      },
      {
        "b": "After graduation the curve is closed.",
        "t": "Once complete is true, sells to the curve fail. The market is the PumpSwap pool created at migration."
      }
    ],
    "blocks": [
      {
        "h": "How a sell-to-curve is priced",
        "p": [
          "The curve holds virtual SOL reserves x and virtual token reserves y with x × y = k. Selling t tokens increases y to y + t, so x must fall to k ÷ (y + t): the SOL the curve pays out is x − k ÷ (y + t), before the fee. The fee (about 1% total at the time of writing) is deducted from what you receive.",
          "Because every sell lowers x and raises y, the next sell gets a worse price. Selling a big bag at once walks down the curve; splitting sells does not escape this because the curve moves after each one."
        ],
        "code": {
          "lines": [
            "// sell t base units back to the curve (before fee)",
            "const k = vSol * vTok;",
            "const solOutLamports = vSol - k / (vTok + t);",
            "const fee = solOutLamports * feeRate;   // ~0.01",
            "const youReceive = solOutLamports - fee;",
            "",
            "// the curve can pay only what real_sol_reserves holds:",
            "if (solOutLamports > rSol) the sell sizes are limited by the reserve"
          ]
        }
      },
      {
        "h": "What stops a curve sell",
        "table": {
          "head": [
            "Symptom",
            "Likely cause",
            "What to do"
          ],
          "rows": [
            [
              "Curve sell fails after coin shows 100%",
              "The coin has migrated; the curve is closed",
              "Sell in the PumpSwap pool created by the migration"
            ],
            [
              "Sell fails with a slippage error",
              "Price moved past the limit set by the app",
              "Refresh the quote or raise the slippage limit slightly"
            ],
            [
              "Sell fails with insufficient SOL in the vault",
              "The curve's real reserve is lower than the output",
              "Sell a smaller amount; the curve pays what it holds"
            ],
            [
              "Tokens not in this wallet",
              "You bought from another wallet",
              "Sell from the wallet that holds them"
            ]
          ]
        }
      },
      {
        "h": "Curve sell vs pool sell",
        "ul": [
          "On the curve, the price is a formula you can compute in advance from the reserve fields. There is no slippage beyond the fee unless the app adds a minimum-output check.",
          "In the PumpSwap pool after migration, the price depends on the pool's actual reserves and on other trades landing at the same time. A big sell there can move price several percent against you.",
          "Because the curve is cheaper to compute, the last curve hold is at the edge of migration: if the curve completes before your sell lands, it will be executed against the pool at the pool's price."
        ],
        "warn": "Do not send tokens to the curve or a vault address directly. A sell is a transaction that calls the pump program with your token account; a plain transfer does not pay you."
      }
    ],
    "faq": [
      {
        "q": "Can I sell a pump.fun token at any time?",
        "a": "While the curve is open, yes: the sell instruction pays you from the curve's SOL reserve at the current curve price minus the fee. After the coin migrates, the curve closes and you sell in the PumpSwap pool instead."
      },
      {
        "q": "Do I get back what I paid if I sell on the curve?",
        "a": "Only if the price has not moved against you. A sell is priced at the current curve ratio, which is lower the later you sell; early buyers can profit, late buyers often get back much less than they paid."
      },
      {
        "q": "Why does my curve sell fail with a slippage error?",
        "a": "The app's minimum-output check was set against a quote that changed before your transaction landed, often because other trades moved the curve or the coin migrated. Refresh the quote, or check whether the coin has graduated."
      },
      {
        "q": "Can the creator block me from selling on the curve?",
        "a": "No. A standard pump.fun coin has no freeze authority and the curve sell instruction works for any holder. A sell can fail only for program reasons such as the curve being complete or a slippage limit."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How the curve prices both buys and sells."
      },
      {
        "h": "/guides/read-pumpfun-bonding-curve-timing.html",
        "t": "Reading a pump.fun bonding curve",
        "d": "Why the price is highest just before completion."
      },
      {
        "h": "/qa/solana-bonding-curve-never-completes-tokens.html",
        "t": "If a bonding curve never completes",
        "d": "What happens to holders when a curve stalls short of migration."
      }
    ]
  },
  {
    "slug": "solana-first-slot-token-buyers-find",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Sniper · First slot",
    "question": "How do I find the wallets that bought in the first slot of a new Solana token?",
    "shortQ": "Take the slot of the pool's or curve's first trade, then read the transactions for that address in that slot with getSignaturesForAddress plus getTransaction and pick out the token balance credits: every owner whose token account gained in that slot bought there",
    "title": "Find the Wallets That Bought in a Token's First Slot | AutoCat",
    "desc": "To find first-slot buyers, read the token or pool's earliest signatures, group them by slot, and list the owners whose token balances rose in that slot.",
    "keywords": "solana first slot buyers, find sniper wallets, launch slot buys solana, getSignaturesForAddress first slot, same slot buys token, solana new token earliest transactions, sniper wallets list",
    "lede": "Solana produces a slot roughly every 400 milliseconds, and a new token's first trades usually land in one or two slots. Those transactions are public. Reading the token's or pool's earliest signatures and grouping them by slot finds the wallets that were ready with a signed transaction before the coin was tradeable by hand — the snipers and bundles that every launch attracts.",
    "short": [
      {
        "b": "Group the earliest transactions by slot.",
        "t": "Read the token's or pool's oldest signatures, fetch each transaction, and sort by the slot field. Transactions sharing a slot landed together."
      },
      {
        "b": "The buyers are the token balance credits.",
        "t": "In each transaction, postTokenBalances minus preTokenBalances shows which owners' accounts gained tokens. Those owners bought in that slot."
      },
      {
        "b": "What it proves is coordination.",
        "t": "Several wallets buying in the launch slot were prepared in advance. Whether they are still holding is a separate check."
      }
    ],
    "blocks": [
      {
        "h": "The signature walk",
        "p": [
          "For a graduated coin, start from the PumpSwap or Raydium pool address the migration created, or from the token mint itself. Call <code>getSignaturesForAddress</code> with a limit of 1,000, then page backward with <code>before</code> until you reach the oldest signatures. For a coin still on a pump.fun curve, the trades are signatures of the curve account or the mint; the earliest ones sit at the bottom of the same walk.",
          "Fetch the oldest handful of transactions with <code>getTransaction</code> and read each one's <code>slot</code>. Take the minimum slot — the pool's first trade — and collect every signature in that slot plus the next one or two slots."
        ],
        "code": {
          "lines": [
            "# 1. oldest signatures for the mint or pool",
            "getSignaturesForAddress <ADDRESS> limit=1000",
            "# repeat with before=<last sig> until the oldest page comes back",
            "",
            "# 2. read slot + token balance changes for the oldest few",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# 3. buyers in that slot:",
            "for (const b of tx.meta.postTokenBalances) {",
            "  const pre = tx.meta.preTokenBalances.find(x => x.accountIndex === b.accountIndex);",
            "  const delta = b.uiTokenAmount.uiAmount - (pre?.uiTokenAmount.uiAmount ?? 0);",
            "  if (delta > 0 && b.mint === MINT) buyers.push(b.owner);",
            "}"
          ]
        }
      },
      {
        "h": "What the launch slot looks like",
        "table": {
          "head": [
            "Pattern in the first slot",
            "What it suggests",
            "Weight"
          ],
          "rows": [
            [
              "3–10 small buys in the first slot, sold within minutes",
              "Commercial sniper bots",
              "Low — priced in"
            ],
            [
              "10+ similar-size buys in one or two slots, still held",
              "Bundle around the launch",
              "High — treat as insider supply"
            ],
            [
              "One large buy in the first slot, wallet funded minutes earlier",
              "Deployer or insider buying their own curve",
              "High — trace the funder"
            ],
            [
              "First buys 30–90 seconds after the pool opens",
              "Slower bots and humans",
              "Normal launch noise"
            ]
          ]
        },
        "after": [
          "Read slots rather than timestamps: block times are rounded to the second and several slots share one second, while the slot number is the exact order Solana guarantees."
        ]
      },
      {
        "h": "From first-slot wallets to a real answer",
        "ul": [
          "For each wallet, check its current token balance for the mint: did it sell, and when?",
          "Trace its funder: the first transaction's fee payer or first incoming SOL transfer leads to who set the wallets up.",
          "Compare fee settings: the same priority fee and compute limit across the group is another fingerprint.",
          "Sum the tokens the group still holds; that combined share is the number that matters, not the wallet count."
        ],
        "warn": "A wallet buying in the first slot is not proof of a scam. Sniper bots are a cost of every permissionless launch. What matters is how much of that first-slot supply is still held and whether the wallets share a funder."
      }
    ],
    "faq": [
      {
        "q": "How do I find who bought a new Solana token first?",
        "a": "Read the token's or pool's oldest signatures, fetch the transactions and sort by slot. The wallets whose token balances rose in that slot are the first buyers."
      },
      {
        "q": "What is the launch slot on Solana?",
        "a": "The slot in which the pool's first trade or the curve's first buy landed. Because slots are about 400 ms, several wallets buying in the same slot were signed in advance."
      },
      {
        "q": "Can I see first-slot buys without running code?",
        "a": "Yes. Open the token's trade list or the pool's transaction list on an explorer, sort by the earliest time and read the slot number on the first few transactions; the same slot appearing repeatedly is the tell."
      },
      {
        "q": "Is buying in the first slot always a sniper bot?",
        "a": "Usually a sniper or a bundle, but it can also be the deployer's own initial buy. The wallet's funding, size and whether it sold quickly separate the cases."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-sniper-bot-detection.html",
        "t": "Spot a Solana sniper bot",
        "d": "The slot and fee signals that separate snipers from bundles."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "Six signals in the order they become visible, starting with the launch slot."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "getSignaturesForAddress before and until",
        "d": "How to page an address's history correctly."
      }
    ]
  },
  {
    "slug": "solana-sniper-wallet-funder-trace",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Wallet · Funding trace",
    "question": "How do I trace which wallet funded a Solana sniper or early buyer?",
    "shortQ": "Walk the sniper wallet back to its very first transaction with getSignaturesForAddress, then read the incoming SOL transfer or the fee payer: the address that sent the SOL that paid for its token account and fees is the funder, and one funder behind several early buyers is the bundle's stem",
    "title": "Trace the Funder Behind a Solana Sniper Wallet | AutoCat",
    "desc": "A sniper wallet's first transaction shows who sent its SOL. Read the oldest signature and balance changes to trace the funder, then see how many early buyers share it.",
    "keywords": "solana wallet funder trace, who funded sniper wallet, trace solana wallet funding, first transaction fee payer, solana bundle funder, wallet cluster funding tree, solana early buyer funder",
    "lede": "Every Solana wallet needs SOL for the rent of its token account and for transaction fees, and that SOL came from somewhere. A sniper or bundle wallet is usually funded in one batch from one source, minutes before the launch. Walking a candidate wallet back to its first transaction shows the fee payer and the first incoming transfer — and when several early buyers trace to the same address, they are one hand.",
    "short": [
      {
        "b": "Start at the wallet's oldest transaction.",
        "t": "getSignaturesForAddress on the wallet, paging back to the oldest, finds the transaction where it was first funded."
      },
      {
        "b": "Read who sent the first SOL.",
        "t": "In that transaction, compare preBalances and postBalances to see which account paid SOL into the wallet, or read the system transfer's source."
      },
      {
        "b": "One funder across many buyers is the stem.",
        "t": "Three or more early buyers funded by the same address in the same hour is a coordinated group, even if their holder rows look small."
      }
    ],
    "blocks": [
      {
        "h": "The walk, step by step",
        "p": [
          "Call <code>getSignaturesForAddress</code> for the sniper wallet with a large limit and paginate with <code>before</code> until the oldest signature comes back. That transaction is usually the wallet's first funding: the wallet had to receive SOL before it could rent a token account or pay a fee.",
          "Fetch that transaction and read the balance changes. The account whose lamport balance fell the most (excluding the wallet itself) is the funder. If it is a plain transfer, the system transfer instruction's source account is the funder address. If the fee payer is different from the wallet, that fee payer is also worth recording."
        ],
        "code": {
          "lines": [
            "# 1. the wallet's oldest signature",
            "getSignaturesForAddress <WALLET> limit=1000",
            "# page back with before=<oldest sig> until the first one",
            "",
            "# 2. read the funding transaction",
            "getTransaction <OLDEST_SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# 3. the funder is the account whose lamports fell:",
            "for (let i = 0; i < keys.length; i++) {",
            "  const d = post[i] - pre[i];",
            "  if (d < 0 && keys[i] !== WALLET) funders.push([keys[i], d]);",
            "}"
          ]
        }
      },
      {
        "h": "What the funder can look like",
        "table": {
          "head": [
            "Funder pattern",
            "What it suggests",
            "How much it matters"
          ],
          "rows": [
            [
              "One address funded 10 wallets within an hour",
              "One operator set them up deliberately",
              "High"
            ],
            [
              "Each wallet withdraws from an exchange hot wallet",
              "Could be unrelated users, or one person using many withdrawals",
              "Low to unknown — check amounts and timing"
            ],
            [
              "Wallets funded by each other in a chain",
              "Layering to hide a common origin",
              "High"
            ],
            [
              "Funder is the deployer's wallet",
              "The team funded its own early buyers",
              "High"
            ],
            [
              "Different funders, days apart",
              "Either organic or a careful operator",
              "Unknown — look at behaviour"
            ]
          ]
        },
        "after": [
          "Exchange hot wallets fund thousands of unrelated users, so a shared exchange funder proves nothing by itself. Forty wallets each receiving the same round amount in the same minute is not a crowd withdrawing."
        ]
      },
      {
        "h": "Checking one funder across the early buyers",
        "ul": [
          "Build the list of the first-slot buyer wallets from the token's or pool's earliest transactions.",
          "Walk each one to its oldest signature and record the funder address.",
          "Group the buyers by funder; a group with three or more is the cluster to size.",
          "Sum what those wallets still hold of the mint and compare it with the pool depth."
        ],
        "warn": "Funding evidence points to common control, not to intent. Teams do bundle wallets to front-run snipers; what a bundle guarantees is that supply sits with people who paid a lower price and can exit before you."
      }
    ],
    "faq": [
      {
        "q": "How do I find who funded a Solana wallet?",
        "a": "Read the wallet's oldest transaction with getSignaturesForAddress and getTransaction, then compare balance changes: the account whose lamports fell is the funder. Explorers also label some transfers as 'funded by' on the address page."
      },
      {
        "q": "Does a shared funder prove wallets are one person?",
        "a": "It is strong evidence for wallets funded in one batch with similar amounts close in time. An exchange hot wallet funds many unrelated users, so check the amount, timing and behaviour before concluding."
      },
      {
        "q": "What if the sniper wallet was funded through several hops?",
        "a": "Follow the chain of funding upward: each hop's oldest transaction shows the next funder. Operators sometimes wrap the origin in a fresh wallet, but the timing and amounts still line up."
      },
      {
        "q": "Can a wallet hide its funder?",
        "a": "It can make the trace longer with intermediate wallets, but SOL has to come from somewhere. The first funding transaction is public, and the trace only costs a few RPC calls per wallet."
      }
    ],
    "links": [
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "How funding trees and shared fee settings expose one operator."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "Why the first fee payer is the strongest single bundle signal."
      },
      {
        "h": "/glossary/fresh-wallet.html",
        "t": "Fresh wallet",
        "d": "Why a wallet created right before a launch is worth a closer look."
      }
    ]
  },
  {
    "slug": "solana-jito-bundle-launch-buy-spot",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Jito · Bundle buy",
    "question": "What does a Jito bundle buy look like at token launch, and how can I spot it?",
    "shortQ": "A Jito bundle is up to five transactions executed together in order, and a launch buy using one shows as buys in the same slot paying a transfer to a Jito tip account on top of the priority fee — the tell is the tip payment and the tight same-slot grouping, not any label on chain",
    "title": "Spotting a Jito Bundle Buy at a Solana Launch | AutoCat",
    "desc": "A Jito bundle buy lands as up to five ordered transactions in one slot plus a tip to a Jito tip account. Spot it by the tip transfer and the same-slot buys.",
    "keywords": "jito bundle launch buy, jito bundle sniper, solana bundle token launch, jito tip account transaction, how to spot jito bundle, bundle buy same slot, jito bundle create and buy",
    "lede": "Jito bundles are Solana's block-engine feature for landing a set of transactions together and in order: up to five transactions, executed atomically in one bundle. Searchers use them to snipe launches, and launch teams use them to put a coin creation and several buys into the same bundle. On chain the bundle is not labelled — but its tip payment and its slot grouping make it readable.",
    "short": [
      {
        "b": "Same slot, ordered transactions.",
        "t": "A bundle's transactions land in the same slot, back to back. At a launch that can be the create plus up to four buys, or several sniper buys fired together."
      },
      {
        "b": "A tip goes to a Jito tip account.",
        "t": "Every bundle carries a SOL transfer to one of the Jito tip accounts. That transfer, on top of the priority fee, is the clearest sign a transaction came through Jito."
      },
      {
        "b": "The bundle is not labelled.",
        "t": "RPC returns an ordinary transaction. You infer the bundle from the tip account, the slot and the ordering."
      }
    ],
    "blocks": [
      {
        "h": "What a bundle looks like in the transaction list",
        "p": [
          "Jito bundles contain up to five transactions signed and submitted to the block engine together. The engine executes them in order, atomically: if one fails, the bundle fails. At a token launch a team can bundle the coin creation with four initial buys, or a searcher can bundle buys across the wallets it controls.",
          "On an explorer those transactions appear in the same slot, next to each other in order. Each includes a transfer of SOL to a Jito tip account — a small payment separate from the network fee, paid for the bundle's inclusion."
        ],
        "table": {
          "head": [
            "What you see",
            "What it suggests",
            "Where to look"
          ],
          "rows": [
            [
              "Several buys in the very same slot, no prior history",
              "Sniper or launch bundle",
              "The slot field on the earliest transactions"
            ],
            [
              "A SOL transfer to a Jito tip account",
              "Transaction submitted as a Jito bundle",
              "The transaction's balance changes and addresses"
            ],
            [
              "Create instruction and four buys in one slot",
              "Team bundled its own launch buys",
              "The creation slot"
            ],
            [
              "A single buy with a huge priority fee but no tip",
              "Priority-fee sniper rather than a bundle",
              "The compute-budget instruction"
            ]
          ]
        }
      },
      {
        "h": "The tip accounts",
        "p": [
          "Jito's tip payment goes to one of a small set of tip accounts published by the block engine (the <code>getTipAccounts</code> call returns the current list). A transaction that pays SOL into one of those accounts in the same transaction as a swap or a creation is a bundle transaction.",
          "Jito publishes the account list so tips stay verifiable. The list can change, so read it from the block engine rather than hardcoding addresses in a script."
        ],
        "code": {
          "lines": [
            "# ask the block engine for today's tip accounts",
            "POST https://mainnet.block-engine.jito.wtf/api/v1/bundles",
            "method: \"getTipAccounts\"",
            "",
            "# then, for each candidate transaction:",
            "#  - does any account key match the tip account list?",
            "#  - did lamports move into it in postBalances - preBalances?",
            "#  - does its slot match the other buys?",
            "# if yes to all three, it was submitted as a Jito bundle"
          ]
        }
      },
      {
        "h": "Reading a bundle at launch",
        "ul": [
          "Find the launch slot: the earliest transactions on the mint, curve or pool.",
          "Take the transactions in that slot and check each for a transfer to a Jito tip account.",
          "List the buyers in those transactions from their token balance changes.",
          "Check whether the wallets still hold their tokens — a bundle is a problem only while the supply stays above your entry."
        ],
        "note": "A Jito bundle is not a scam marker by itself. Teams bundle to keep snipers out of their first seconds; searchers bundle to win a race. The relevant fact is who owns the tokens afterwards."
      }
    ],
    "faq": [
      {
        "q": "How can I tell if a Solana transaction was in a Jito bundle?",
        "a": "RPC does not tag bundles. A transaction is a bundle candidate when it pays SOL to a Jito tip account, lands in the same slot as the other transactions that share a tip transfer, and shows the tight ordering bundles produce."
      },
      {
        "q": "What is the maximum number of transactions in a Jito bundle?",
        "a": "Five. That is why a bundled launch often shows a coin creation plus up to four initial buys in the same slot."
      },
      {
        "q": "What is a Jito tip account?",
        "a": "One of a set of accounts published by the Jito block engine that receive tip payments for bundles. The list is available from the block engine's getTipAccounts method and can change."
      },
      {
        "q": "Does a Jito bundle mean the token is a scam?",
        "a": "No. A bundle is a way to get transactions included together. What matters is whether the bundle wallets still hold a large share of the supply and whether they share a funder."
      }
    ],
    "links": [
      {
        "h": "/glossary/jito-bundle.html",
        "t": "Jito bundle",
        "d": "What a Jito bundle is and how the block engine executes it."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "How a bundle differs from a sniper and from a cluster."
      },
      {
        "h": "/qa/solana-jito-tip-vs-priority-fee.html",
        "t": "Jito tip vs priority fee",
        "d": "The two payments a transaction can carry, and what each buys."
      }
    ]
  },
  {
    "slug": "solana-fresh-wallet-memecoin-buy-meaning",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Wallet · Fresh wallet",
    "question": "What is a fresh wallet on Solana, and why do fresh wallets buying a new token matter?",
    "shortQ": "A fresh wallet is a Solana account with almost no history, usually funded minutes or hours before it buys a new token; wallets are free to create, so a launch with many fresh buyers is often a bundle or sniper setup — though a new user's first wallet looks the same from outside",
    "title": "Fresh Wallets Buying a New Solana Token | AutoCat",
    "desc": "A fresh wallet is a new Solana account with little history. Fresh wallets buying early can hide a bundle, but a genuine newcomer looks identical; check the funder and fee.",
    "keywords": "fresh wallet solana, what is a fresh wallet, fresh wallets buying token, solana new wallet launch, fresh wallet meaning crypto, bundled fresh wallets, solana wallet history check",
    "lede": "On Solana a wallet is just a keypair: creating one costs nothing and takes no approval. A <i>fresh wallet</i> is one with little or no transaction history, typically funded shortly before it buys. New wallets appear in every launch — some are genuine first-time buyers, but many are the deployer's or a sniper's way of splitting a position so the holder list looks wider than it is.",
    "short": [
      {
        "b": "A fresh wallet has almost no history.",
        "t": "Its first transaction is recent and it was funded moments or hours before the token buy. There is no prior trading record to judge it by."
      },
      {
        "b": "They are free to create.",
        "t": "A script can make a hundred keypairs in a second; only the SOL to fund them costs anything. That is why a fresh wallet hides nothing on its own."
      },
      {
        "b": "The tell is the funder, not the age.",
        "t": "Several fresh wallets funded in one batch and buying in the launch slot are one operator. A lone fresh wallet funded from an exchange could be a new user."
      }
    ],
    "blocks": [
      {
        "h": "What makes a wallet 'fresh'",
        "p": [
          "There is no formal definition. In practice a wallet is called fresh when its transaction history is empty or only a few minutes old at the time it buys the token: one funding transfer in, then the buy. Its token account rent and fees are paid from that first funding.",
          "Because a Solana keypair needs no registration, a team can generate wallets, fund them from one address and use them to buy the launch. The holder list then shows many wallets with small bags instead of one wallet with a large one."
        ],
        "table": {
          "head": [
            "Wallet age at purchase",
            "What it can mean",
            "What to check"
          ],
          "rows": [
            [
              "Seconds to minutes, funded from one address with others",
              "Bundle or sniper cluster",
              "Group by funder and by launch slot"
            ],
            [
              "Minutes, funded by an exchange withdrawal",
              "Could be a new user or a careful operator",
              "Amount, timing and whether it sells in a group"
            ],
            [
              "Hours, funded with a round amount",
              "Operator setup",
              "Look for identical fee settings"
            ],
            [
              "Days or weeks, normal history",
              "Older wallet, not necessarily safer",
              "Still check holder share and funder"
            ]
          ]
        }
      },
      {
        "h": "Why fresh wallets appear in new launches",
        "ul": [
          "Bundling: the team buys its own curve supply across many fresh wallets so no single holder looks large.",
          "Sniping bots: software creates a wallet per launch and abandons it afterwards.",
          "Exit splitting: a deployer moves tokens into fresh wallets before selling to avoid a visible dump.",
          "Genuine newcomers: someone created their first wallet to buy the coin; their buy is usually later and smaller."
        ],
        "after": [
          "A fresh wallet is not evidence by itself. It becomes meaningful when it appears together with a shared funder, a launch-slot buy, an identical fee configuration or a coordinated sell."
        ]
      },
      {
        "h": "Checking the fresh wallets on a token",
        "code": {
          "lines": [
            "# for each top non-pool holder wallet:",
            "getSignaturesForAddress <WALLET> limit=1000   # how old is it?",
            "# oldest tx: who funded it?",
            "getTransaction <OLDEST_SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# group the holders by (funder, funding minute)",
            "# a group of 3+ fresh wallets buying in the launch slot is a cluster;",
            "# sum their current token balances for the group's share"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "What is a fresh wallet in crypto?",
        "a": "A wallet with little or no transaction history, usually created and funded shortly before its first meaningful trade. On Solana creating one is free and needs no approval."
      },
      {
        "q": "Are fresh wallets bad?",
        "a": "Not by themselves. A new user's first wallet is fresh too. They matter when several fresh wallets share a funder, buy in the same launch slot or hold a large combined share."
      },
      {
        "q": "How do I check how old a Solana wallet is?",
        "a": "Read its oldest transaction with getSignaturesForAddress and the block time of that transaction. An explorer's address page also shows the first activity and sometimes a 'funded by' label."
      },
      {
        "q": "Why do teams use fresh wallets to buy their own token?",
        "a": "To spread a large position across many small holders so the holder list looks distributed, and to make each wallet harder to connect to the deployer."
      }
    ],
    "links": [
      {
        "h": "/glossary/fresh-wallet.html",
        "t": "Fresh wallet",
        "d": "The term and why a new wallet is worth a closer look at launch."
      },
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "Funding trees, shared fee behaviour and what they prove."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "How a bundle uses fresh wallets to hide supply."
      }
    ]
  },
  {
    "slug": "solana-insider-wallet-holder-list-trace",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Insider · Holder trace",
    "question": "What is an insider wallet on Solana, and how do I trace one in a token's holder list?",
    "shortQ": "An insider wallet is one controlled by the people behind the token — the deployer, team or their associates — holding tokens bought cheaply at launch; trace it by starting from the top non-pool holders, checking each wallet's first buy slot, its funder and any transfers to or from the deployer",
    "title": "Insider Wallets on Solana: How to Trace Them | AutoCat",
    "desc": "Insider wallets belong to the deployer or team and hold cheap launch supply. Trace them through the holder list by first buy slot, funder and transfers with the deployer.",
    "keywords": "insider wallet solana, insider holding token, trace insider wallet crypto, solana insider supply, dev wallet cluster, token holder insider share, how to find team wallets",
    "lede": "An insider wallet is a wallet the team controls, or one close enough to it that it bought on the same terms. It is not a label in the data: the holder list shows addresses and balances. What connects them is behaviour — a launch-slot buy, a shared funder, a transfer from the deployer, or the same fee configuration as the deployer's wallet. Finding them matters because insiders bought at the lowest curve prices and their combined share is the supply that can sell into your exit.",
    "short": [
      {
        "b": "Insiders hold the cheapest supply.",
        "t": "They bought in the launch slot or on the early curve at a fraction of the price you see now. Their exit is your loss if it lands on a thin pool."
      },
      {
        "b": "Trace from the holder list, not the name.",
        "t": "Take the top non-pool holders, check each wallet's earliest buy slot and funder, and look for transfers with the deployer's wallet."
      },
      {
        "b": "Count the group, not the wallet.",
        "t": "Five wallets holding 2% each are one 10% position. The combined share is the number to compare with the pool depth."
      }
    ],
    "blocks": [
      {
        "h": "What makes a wallet an insider",
        "table": {
          "head": [
            "Signal",
            "What you see",
            "What it suggests"
          ],
          "rows": [
            [
              "Launch-slot buy",
              "First buy in the creation slot or first trades",
              "Prepared before the coin was public"
            ],
            [
              "Shared funder with the deployer",
              "Oldest transaction funded by the deployer or its funder",
              "Team wallet or paid associate"
            ],
            [
              "Transfer from the deployer",
              "Tokens or SOL sent from the creator wallet",
              "Allocation moved to hide the holding"
            ],
            [
              "Identical fee settings",
              "Same priority fee, compute unit limit and slippage",
              "One operator using one tool"
            ],
            [
              "Sells in the same slot",
              "Several wallets selling together at the top",
              "Coordinated exit"
            ]
          ]
        }
      },
      {
        "h": "The trace, in order",
        "p": [
          "Start from the holder list after removing the pool and burn addresses. The top wallets that are not venues are the candidates. For each one, read its oldest signature: when did it first buy this token, and who funded it before that?",
          "Then check the relationship with the deployer: did the deployer's wallet ever send SOL or tokens to it, or receive from it? Do they share a funder? Do they pay the same priority fee and compute limit? Each check is a public RPC call or an explorer page."
        ],
        "code": {
          "lines": [
            "# 1. holders of the mint, largest first, without the pool",
            "getTokenLargestAccounts <MINT>              # 20 largest token accounts",
            "getMultipleAccounts <ACCOUNTS> jsonParsed  # owner of each account",
            "",
            "# 2. for each candidate owner wallet:",
            "getSignaturesForAddress <OWNER> limit=1000  # oldest = funding / first buy",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# 3. compare with the deployer wallet:",
            "#    same funder? direct transfers? same priority fee and compute limit?",
            "#    bought in the same slot? sold in the same slot?"
          ]
        }
      },
      {
        "h": "Turning the list into a share",
        "p": [
          "Add the token balances of the wallets that qualify as insiders, subtract nothing else, and express the total as a percentage of supply (or of the float after the pool and burn addresses). Compare it with the pool's SOL side: if the insider group holds several times what the pool can absorb, the token has an overhang.",
          "Do the same for the launch bundle if it is separate: insiders and a bundle are different groups and both matter."
        ],
        "warn": "Behavioural evidence is not a confession. Two wallets can share a funder because they used the same exchange, and a team can buy its own token honestly. The finding is a concentration of cheap supply, and that is the risk to price in."
      }
    ],
    "faq": [
      {
        "q": "What is an insider wallet on Solana?",
        "a": "A wallet controlled by the token's deployer, team or close associates, usually holding tokens bought in the launch slot or on the early curve. There is no on-chain label; it is inferred from funding, timing and behaviour."
      },
      {
        "q": "How do I find insider wallets in a holder list?",
        "a": "Take the largest non-pool holders, read each wallet's oldest transaction for its buy slot and funder, and check for transfers or shared fee settings with the deployer. Then sum the qualifying wallets' balances."
      },
      {
        "q": "How much insider supply is too much?",
        "a": "There is no fixed number. Compare the group's potential sell with the pool's SOL depth: if selling the insider share would take most of the pool, any insider exit is your loss."
      },
      {
        "q": "What is the difference between an insider wallet and a bundle wallet?",
        "a": "A bundle wallet is one of several bought together in the launch slot; an insider wallet is one tied to the team by funding, transfers or shared behaviour. They can overlap, and both hold cheap supply."
      }
    ],
    "links": [
      {
        "h": "/glossary/insider-wallet.html",
        "t": "Insider wallet",
        "d": "What the term means for a token's supply."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Subtracting the pool and tracing the wallets that matter."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "The funding and slot signals behind a launch bundle."
      }
    ]
  },
  {
    "slug": "solana-linked-wallets-identical-priority-fee",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Cluster · Fee fingerprint",
    "question": "Can identical priority fees or compute settings reveal linked Solana wallets?",
    "shortQ": "Often, yes: wallets run by one operator share the same tool defaults — the same compute unit limit, compute unit price, priority fee, Jito tip and even slippage — and reading those fields from each transaction exposes the shared configuration even when the funding was hidden",
    "title": "Linked Wallets: Identical Fees and Compute Settings | AutoCat",
    "desc": "One operator's wallets tend to pay identical compute unit limits, priority fees and tips. Compare those fields across suspect wallets to expose a cluster.",
    "keywords": "identical priority fee wallets, solana wallet cluster detection, compute unit limit fingerprint, linked wallets solana, same priority fee same owner, solana fee fingerprint, sybil wallet fee settings",
    "lede": "Funding is the strongest link between wallets, but it is not the only one. Every Solana transaction carries its own fee configuration: a compute unit limit, a compute unit price (the priority fee) and, for bundles, a Jito tip. Wallets created by one operator usually submit the same numbers, because they are produced by the same script or trading tool. People rarely think of their compute unit limit as a fingerprint, which is exactly what makes it useful.",
    "short": [
      {
        "b": "The fee fields are in every transaction.",
        "t": "ComputeBudget instructions set the compute unit limit and the price per unit; a bundle adds a tip. The transaction and its meta show all of them."
      },
      {
        "b": "Operators reuse one configuration.",
        "t": "A cluster is usually generated by one script or bought from one tool, so its wallets pay the same priority fee and compute limit down to the unit."
      },
      {
        "b": "It corroborates, not proves.",
        "t": "Popular tools share default settings, so identical fees alone are weak. Combined with a shared funder or a same-slot buy, they become strong."
      }
    ],
    "blocks": [
      {
        "h": "What to compare",
        "table": {
          "head": [
            "Field",
            "Where it appears",
            "Why it fingerprints"
          ],
          "rows": [
            [
              "Compute unit limit",
              "ComputeBudget instruction (tag 2)",
              "A script picks a fixed number, often a round one like 200,000 or 1,400,000"
            ],
            [
              "Compute unit price",
              "ComputeBudget instruction (tag 3), micro-lamports",
              "The priority fee setting; a default or a fixed preset repeats across wallets"
            ],
            [
              "Jito tip",
              "SOL transfer to a Jito tip account",
              "Same tip amount, or the same fraction of the trade, often appears"
            ],
            [
              "Slippage / minimum out",
              "Amount on the swap instruction",
              "The same tool applies the same slippage setting"
            ],
            [
              "Swap route",
              "Program ids and accounts called",
              "Same router path for similar-sized buys"
            ]
          ]
        }
      },
      {
        "h": "How to read the fingerprint",
        "code": {
          "lines": [
            "# for each suspect wallet's buy transaction:",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# look in message.instructions for the ComputeBudget program:",
            "#   tag 2 -> setComputeUnitLimit  (u32 units)",
            "#   tag 3 -> setComputeUnitPrice  (u64 microLamports per unit)",
            "",
            "# then compute the priority fee:",
            "priorityFeeLamports = ceil(units * microLamports / 1_000_000)",
            "",
            "# and check for a SOL transfer to a Jito tip account in the same tx"
          ]
        },
        "after": [
          "Compare the values across the candidate wallets. A dozen wallets with the same non-round compute unit limit, the same micro-lamport price and the same tip is a shared configuration, not a coincidence."
        ]
      },
      {
        "h": "Where it fits in the evidence",
        "p": [
          "Fee fingerprints are weakest alone and strongest next to funding evidence. A shared funder tells you who set the wallets up; identical fees tell you they are still running the same software. Together they distinguish an operator's cluster from unrelated users who happen to use the same popular bot.",
          "They also help when the operator layered the funding: wallets funded through different intermediate addresses can still carry the same compute settings and the same tip."
        ],
        "warn": "Many retail trading terminals ship the same default fee preset. If the settings are round numbers like 0.001 SOL or 200,000 units, they prove little; a specific odd value repeated across wallets is the interesting signal."
      }
    ],
    "faq": [
      {
        "q": "Can two Solana wallets be linked by their priority fee?",
        "a": "They can be linked by an identical fee configuration: the same compute unit limit, compute unit price, Jito tip and slippage. That is strong evidence when combined with a shared funder or same-slot buying, and weak on its own."
      },
      {
        "q": "Where do I find the priority fee in a Solana transaction?",
        "a": "In the ComputeBudget program instructions of the transaction: one sets the compute unit limit, another sets the price per unit in micro-lamports. The transaction meta also shows the fee and the compute units consumed."
      },
      {
        "q": "What is a Jito tip and how is it different from a priority fee?",
        "a": "A priority fee is paid to the validator through the transaction fee. A Jito tip is a separate SOL transfer to a Jito tip account for bundle inclusion. Clusters often share both settings."
      },
      {
        "q": "Do identical fees always mean one owner?",
        "a": "No. Default presets in popular trading tools produce identical settings for many users. Treat it as one signal in a set: funder, slot, fee, tip and trading behaviour together."
      }
    ],
    "links": [
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "Funding trees and shared fee behaviour as cluster signals."
      },
      {
        "h": "/qa/solana-computebudget-instruction-tags.html",
        "t": "ComputeBudget instruction tags",
        "d": "The bytes behind the compute unit limit and price instructions."
      },
      {
        "h": "/glossary/sybil-cluster.html",
        "t": "Sybil cluster",
        "d": "What a cluster is and why it changes a token's float."
      }
    ]
  },
  {
    "slug": "solana-bundle-supply-remaining-after-launch",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Bundle · Remaining supply",
    "question": "How do I calculate how much supply a launch bundle still holds after the first hour?",
    "shortQ": "List the bundle's wallets from the launch slot and the shared funder, read each wallet's current token balance for the mint, add them up and divide by the total supply — the number that matters is what the group still holds, not how much it bought",
    "title": "How Much Supply Does a Launch Bundle Still Hold? | AutoCat",
    "desc": "Sum the current token balances of the wallets identified as a launch bundle and divide by supply. What it still holds is the overhang above your entry.",
    "keywords": "bundle supply remaining, how much bundle still holds, solana bundle holding percentage, check bundle wallets balance, launch bundle overhang, bundled supply calculation, token bundle share",
    "lede": "A launch bundle buys early through many wallets, but bundles sell too. The question that changes your decision is not how much the bundle bought in the first slot; it is how much of that supply those wallets still hold now. The calculation is simple once the wallets are identified: read their current token balances, sum them, and compare with the supply and the pool's depth.",
    "short": [
      {
        "b": "Identify the bundle wallets first.",
        "t": "Wallets that bought in the launch slot, share a funder, bought similar amounts or paid the same tip are the candidate bundle."
      },
      {
        "b": "Read each wallet's current balance.",
        "t": "getTokenAccountsByOwner for the mint returns every token account and its balance. Sum them across the bundle wallets."
      },
      {
        "b": "Compare with the pool, not the count.",
        "t": "A bundle holding 8% of supply against a pool that absorbs 2% is a wall; the same bundle already sold is gone."
      }
    ],
    "blocks": [
      {
        "h": "Step by step",
        "p": [
          "Start with the launch-slot buyers from the first trades and the shared-funder group. That gives you a list of wallets. For each wallet, call <code>getTokenAccountsByOwner</code> with the mint filter and read the UI amounts: a wallet can have more than one token account for the same mint, so sum them all.",
          "Add the balances, divide by the mint's total supply, and separately compute what share of the free float (supply minus the pool and burn addresses) the group holds. Check the group's sell history too: tokens that left the wallets are no longer an overhang."
        ],
        "code": {
          "lines": [
            "// for each wallet in the bundle:",
            "getTokenAccountsByOwner <WALLET> { mint: <MINT> } jsonParsed",
            "// sum uiAmount over all returned token accounts for the mint",
            "",
            "bundleHeld = Σ walletBalance;            // tokens",
            "shareOfSupply = bundleHeld / 1_000_000_000;",
            "shareOfFloat  = bundleHeld / (1_000_000_000 - poolTokens - burned);",
            "",
            "// compare with the pool's SOL side:",
            "// selling bundleHeld at the pool price takes roughly",
            "// (bundleHeld / poolTokenReserve) of the SOL side out"
          ]
        }
      },
      {
        "h": "What the number tells you",
        "table": {
          "head": [
            "Bundle's remaining share",
            "What it means",
            "How to read it"
          ],
          "rows": [
            [
              "Close to 0%",
              "The bundle already sold into the first wave",
              "The overhang is gone; the launch paid its tax"
            ],
            [
              "1–3% of supply",
              "Small remaining position",
              "Manageable; watch the next sells"
            ],
            [
              "3–8% of supply",
              "Meaningful overhang",
              "Compare with pool depth before entering"
            ],
            [
              "8%+ of supply",
              "Large wall above your entry",
              "A single coordinated exit can empty the pool"
            ]
          ]
        },
        "after": [
          "The same logic applies at any time, not only at one hour: recompute after a sharp move, because a bundle that is selling now is more informative than one that held an hour ago."
        ]
      },
      {
        "h": "Where the calculation goes wrong",
        "ul": [
          "Counting the bundle's original buy instead of its current balance — the difference is what it sold.",
          "Missing second wallets: the operator may move tokens to fresh addresses before selling.",
          "Counting the pool or exchange vaults in the float and shrinking every share.",
          "Assuming a shared funder means every funded wallet is still part of the bundle — check whether they still hold or trade together."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I see how much of a token a bundle still holds?",
        "a": "Identify the bundle wallets from the launch slot and shared funder, read each wallet's current token balance for the mint with getTokenAccountsByOwner, sum them and divide by total supply."
      },
      {
        "q": "Does a bundle that already sold still matter?",
        "a": "No, its supply is back in the market and no longer an overhang. What remains relevant is any wallet the group still controls that holds tokens."
      },
      {
        "q": "How much bundle supply is dangerous?",
        "a": "Judge it against the pool's SOL depth. If selling the bundle's remaining tokens would take out a large share of the pool, the position is a wall regardless of the exact percentage."
      },
      {
        "q": "Can a bundle hide its remaining tokens?",
        "a": "It can move them to fresh wallets, which is why the check should look at recent transfers from bundle wallets as well as their direct balances. The tokens are still on chain and still countable."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "How to identify bundle wallets from slot, funder and equal bags."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Turning a holder list into a sell-size estimate."
      },
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "What a bundle is and what it guarantees about supply."
      }
    ]
  },
  {
    "slug": "solana-deployer-funded-first-buyers-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Deployer · Funding",
    "question": "How do I check whether a token deployer funded the first buyer wallets?",
    "shortQ": "Trace each first-slot buyer back to its oldest funding transaction and compare the funder with the deployer's wallet and the deployer's own funder — a direct SOL transfer from the deployer, or the same funder behind both, shows the deployer paid for the wallets that bought its token",
    "title": "Did the Deployer Fund the First Buyers? | AutoCat",
    "desc": "Compare the funder of every first-slot buyer with the deployer and its funder. Direct transfers or a shared source show the deployer paid for the early wallets.",
    "keywords": "deployer funded first buyers, did dev fund buyers, solana deployer wallet cluster, check buyer funder deployer, dev bundled launch, deployer wallet funded snipers, token creator funding trace",
    "lede": "A token's deployer wants you to believe the early buyers are strangers. On Solana you can check. Every buyer wallet was funded from some address before it could buy, and every deployer wallet was funded too. If the same address funded the deployer and the first buyers, or the deployer sent SOL straight to those wallets minutes before launch, the early demand was arranged.",
    "short": [
      {
        "b": "Find the deployer wallet.",
        "t": "The deployer is the wallet that signed the token's creation transaction — the fee payer and creator of the mint."
      },
      {
        "b": "Trace each first buyer's oldest transaction.",
        "t": "getSignaturesForAddress on each first-slot wallet and read the first incoming SOL transfer to get its funder."
      },
      {
        "b": "Compare funders.",
        "t": "A buyer funded directly by the deployer, or by the deployer's own funder in the same batch, was paid for by the team."
      }
    ],
    "blocks": [
      {
        "h": "The comparison that answers it",
        "p": [
          "Take the list of first-slot buyers from the token's creation and earliest trades. For each buyer wallet, get its oldest signature and read which account sent the SOL that funded it. Do the same for the deployer: find its oldest funding transaction and the address that funded it.",
          "Now compare. A direct match between a buyer's funder and the deployer's wallet is the clearest case. A match between a buyer's funder and the deployer's funder is also a link: both were funded from the same source. A match between buyers' funders with each other (but not the deployer) is a bundle, though possibly not the deployer's."
        ],
        "table": {
          "head": [
            "What the trace shows",
            "Conclusion"
          ],
          "rows": [
            [
              "Buyer's funder = deployer wallet",
              "Deployer funded the buyer directly"
            ],
            [
              "Buyer's funder = deployer's funder",
              "Same source funded both; likely the same operator"
            ],
            [
              "Buyers share a funder with each other only",
              "A bundle, not necessarily the deployer's"
            ],
            [
              "Each buyer has a different funder days apart",
              "No funding link found"
            ],
            [
              "Buyer funded by an exchange hot wallet",
              "Inconclusive; check amounts and timing"
            ]
          ]
        }
      },
      {
        "h": "Reading the data",
        "code": {
          "lines": [
            "# 1. deployer = fee payer of the creation transaction",
            "getSignaturesForAddress <MINT> limit=1000        # oldest = creation",
            "getTransaction <CREATE_SIG> ...                    # accountKeys[0] = deployer",
            "",
            "# 2. for each first-slot buyer wallet:",
            "getSignaturesForAddress <BUYER> limit=1000        # oldest = funding",
            "getTransaction <FUND_SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "#    the account whose lamports fell = buyer's funder",
            "",
            "# 3. also read the deployer's own oldest funding transaction",
            "#    and compare the two funder addresses"
          ]
        }
      },
      {
        "h": "What it does not prove",
        "p": [
          "A funding link is strong evidence of common control, but it is not a statement of intent. Teams do sometimes fund early buys to support their own launch, and an exchange withdrawal that happens to match an amount could be a coincidence.",
          "What matters for a buyer is the consequence: wallets paid for by the deployer are insider supply. Check whether they still hold and how large their combined position is."
        ],
        "warn": "If the deployer funded wallets that bought in the first slot, treat those tokens as the deployer's position even if the deployer's own wallet shows a small balance."
      }
    ],
    "faq": [
      {
        "q": "How do I know if a token's deployer funded the early buyers?",
        "a": "Trace each first-slot buyer's oldest transaction to its funder and compare that address with the deployer's wallet and the deployer's own funder. A direct transfer or the same funding source links them."
      },
      {
        "q": "What is the deployer wallet of a Solana token?",
        "a": "The wallet that signed and paid for the creation transaction — usually the fee payer of the mint's first transaction. On pump.fun it is also the wallet recorded as the coin's creator."
      },
      {
        "q": "What if both were funded by the same exchange?",
        "a": "An exchange hot wallet funds many unrelated users, so that alone proves nothing. Look at the amounts and timing: equal round amounts withdrawn in the same minute are not a crowd."
      },
      {
        "q": "Does a deployer funding buyers mean the token is a scam?",
        "a": "No, but it means the early demand was arranged. The risk is concentration: those wallets hold cheap supply. Check what they still hold and whether they are selling."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "Why the first fee payer is the strongest single bundle signal."
      },
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "Follow the funding tree from children to operator."
      },
      {
        "h": "/qa/solana-first-slot-token-buyers-find.html",
        "t": "Find the first-slot buyers",
        "d": "How to list the wallets that bought in the launch slot."
      }
    ]
  },
  {
    "slug": "solana-sniper-sold-or-still-holding",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Sniper · Exit check",
    "question": "How do I tell a Solana sniper that already sold from one that is still holding?",
    "shortQ": "Read each first-slot wallet's current token balance for the mint with getTokenAccountsByOwner: a zero balance means it sold, and its sell signature shows when and for how much; a balance still close to the launch buy means the supply is an overhang above your entry",
    "title": "Sniper Sold or Still Holding? How to Tell | AutoCat",
    "desc": "A first-slot sniper that sold has a zero token balance and a sell transaction; one still holding carries a balance. The remaining balance is the overhang that matters.",
    "keywords": "did sniper sell, sniper wallet still holding, check sniper token balance, solana first slot wallet sold, sniper exit check, launch sniper holding supply, token sniper sold",
    "lede": "Every launch has early wallets that bought in the first slot, and the ones that panic people are the ones still holding. You do not have to guess: a wallet's token balance for the mint is one RPC call, and its sell is a signature in its history. The useful split is simple — snipers that sold are a cost already paid; snipers still holding are supply waiting above your price.",
    "short": [
      {
        "b": "Balance zero means sold.",
        "t": "Call getTokenAccountsByOwner for the sniper wallet and the mint. No token account, or a zero balance, means its tokens left the wallet."
      },
      {
        "b": "History shows when and for how much.",
        "t": "The wallet's signatures after its buy include the sell transaction; its slot and SOL change show the exit timing and size."
      },
      {
        "b": "Still holding is the overhang.",
        "t": "A first-slot wallet still holding a large balance bought at the lowest price and can sell at any moment."
      }
    ],
    "blocks": [
      {
        "h": "The check",
        "code": {
          "lines": [
            "# for each first-slot wallet:",
            "getTokenAccountsByOwner <WALLET> { mint: <MINT> } jsonParsed",
            "// sum uiAmount across accounts; 0 or none => sold",
            "",
            "# if still holding, check for partial sells:",
            "getSignaturesForAddress <WALLET> limit=100",
            "// a sell is a transaction whose token balance falls and SOL rises",
            "",
            "# what share is left:",
            "remainingShare = heldNow / 1_000_000_000"
          ]
        }
      },
      {
        "h": "What the balance pattern says",
        "table": {
          "head": [
            "First-slot wallet now",
            "What happened",
            "Risk to you"
          ],
          "rows": [
            [
              "Zero balance, sold within minutes",
              "Classic sniper exit into the first wave",
              "Low — the supply came back to the curve or pool"
            ],
            [
              "Zero balance, sold much later at a high",
              "Profitable early holder",
              "Low now — already out"
            ],
            [
              "Partial balance, sold half",
              "Took profit, keeps a position",
              "Medium — check what remains"
            ],
            [
              "Full balance still held",
              "Sniper or bundle not selling",
              "High — overhang above your entry"
            ],
            [
              "Tokens moved to another wallet",
              "Exit may be in progress or disguised",
              "Follow the transfer and check that wallet"
            ]
          ]
        }
      },
      {
        "h": "Why the sold snipers matter too",
        "p": [
          "A sniper that sold in the first minutes paid a tax on the launch: the supply returned to the curve (or the pool) and the coin trades on. That cost is real but usually priced in by the time a later buyer arrives.",
          "A first-slot wallet that is still holding is a different animal: it holds cheap tokens with no cost to wait. Sum the balances of all still-holding first-slot wallets — that total is the supply wall to compare with the pool's SOL depth."
        ],
        "warn": "Do not panic on a single sell. One sniper exiting is noise; several first-slot wallets exiting in the same slot is a coordinated dump."
      }
    ],
    "faq": [
      {
        "q": "How do I check if a sniper wallet sold its tokens?",
        "a": "Read the wallet's token accounts for the mint with getTokenAccountsByOwner. A zero balance or no token account means it sold or transferred out; its signatures show the sell transactions and their timing."
      },
      {
        "q": "Should I worry about snipers that already sold?",
        "a": "Much less than about those still holding. A sniper that bought and sold in the first minutes returned its tokens to the market and its exit is over. What remains is the supply still held by early wallets."
      },
      {
        "q": "What if a first-slot wallet moved its tokens to another wallet?",
        "a": "That can be an exit in progress or an attempt to hide a sell. Follow the transfer destination and check whether it has sold or is still holding; the tokens did not disappear from the supply."
      },
      {
        "q": "How much supply do first-slot snipers usually hold?",
        "a": "It varies by launch. Common sniper bots take small bags that sell quickly; organised bundles can hold a large share. Measure the still-held balances instead of assuming a typical number."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-sniper-bot-detection.html",
        "t": "Spot a Solana sniper bot",
        "d": "Slot and fee signals that tell snipers from bundles."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to turn holder balances into a sell-size estimate."
      },
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "What a sniper is and why its exit is usually priced in."
      }
    ]
  },
  {
    "slug": "solana-same-slot-buy-sell-roundtrip",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Sniper · Same slot",
    "question": "What is a same-slot buy and sell, and what does it say about a Solana token?",
    "shortQ": "A same-slot buy and sell is a wallet (or bundle) that buys and sells a token inside one slot — either in one atomic transaction or two transactions landing together — which usually means a bot, arbitrage or manufactured volume rather than an ordinary holder trading",
    "title": "Same-Slot Buy and Sell: What It Tells You | AutoCat",
    "desc": "A buy and a sell inside the same slot is bot behaviour: arbitrage, a failed snipe or volume farming. It inflates activity and says little about real demand.",
    "keywords": "same slot buy sell solana, atomic round trip token, solana bot volume, wash trading same slot, buy and sell same slot, solana arbitrage token, volume bot solana",
    "lede": "Solana slots are about 400 milliseconds long. A wallet that buys a token and sells it within the same slot barely held it — either both instructions are in one transaction or two transactions from the same bot landed together. That pattern shows up at launches and on thin tokens for several reasons: a sniper reversing a position, an arbitrage bot correcting a price, or a volume bot making the chart look active. It is rarely an ordinary person trading.",
    "short": [
      {
        "b": "It is bot-speed trading.",
        "t": "A human cannot buy and sell inside 400 ms. A same-slot round trip is software, whether it is a sniper, an arbitrageur or a volume bot."
      },
      {
        "b": "It inflates volume, not holders.",
        "t": "The trade counts toward volume and maker numbers, but the wallet ends where it started, so the token's real distribution does not change."
      },
      {
        "b": "Look at the pattern, not one trade.",
        "t": "One round trip at launch is a sniper or arbitrage. Dozens of round trips in the same token by a few wallets looks like manufactured volume."
      }
    ],
    "blocks": [
      {
        "h": "How a same-slot round trip looks",
        "p": [
          "In one transaction: a buy instruction followed by a sell instruction from the same signer, or a swap program call that does both. In two transactions: a buy signature and a sell signature carrying the same slot number, usually from the same wallet or a set of wallets controlled by the same operator.",
          "Because the slot is in the transaction result, sorting a token's trades by slot and looking for a wallet that appears on both sides in the same slot finds these quickly."
        ],
        "table": {
          "head": [
            "What you see",
            "Likely what it is",
            "What it means for the token"
          ],
          "rows": [
            [
              "One tx with buy then sell, tiny profit",
              "Arbitrage against another pool",
              "Price is being aligned; not demand"
            ],
            [
              "Same wallet buys then sells in the same slot at a loss",
              "A sniper reversing a bad fill or testing",
              "Noise"
            ],
            [
              "Several wallets doing repeated round trips over hours",
              "Volume bot / wash trading",
              "Volume and maker counts are manufactured"
            ],
            [
              "Same-slot sell right after another wallet's large buy",
              "Back-run or sandwich style MEV",
              "Cost to the large buyer"
            ]
          ]
        }
      },
      {
        "h": "Why it matters when you read a chart",
        "p": [
          "Volume is the easiest field on a chart to manufacture. A volume bot can trade a token back and forth in the same slots, printing transactions and volume without changing the holder distribution by a single token.",
          "So when a new token shows high volume with a flat price and few holders, look at who is on both sides of the trades. If a handful of wallets are buying and selling to each other in the same slots, the activity is a display rather than a market."
        ],
        "code": {
          "lines": [
            "# group a token's recent trades by slot",
            "getSignaturesForAddress <POOL or MINT> limit=200",
            "getTransaction <SIG> ...   # read result.slot and token balance changes",
            "",
            "# a wallet that appears with +tokens and -tokens in the same slot",
            "# (or as signer of both a buy and a sell in one slot) is a round trip"
          ]
        }
      },
      {
        "h": "What it does not tell you",
        "warn": "A same-slot round trip is not proof of a scam by itself. Arbitrage keeps prices aligned across pools and is normal on Solana. The signal is many round trips by the same few wallets — that is volume without holders."
      }
    ],
    "faq": [
      {
        "q": "What does it mean when a wallet buys and sells in the same slot?",
        "a": "It is a bot doing both trades inside roughly 400 ms: arbitrage, a sniper closing a position, or a volume bot. The wallet ends with no position, so the token's distribution does not change."
      },
      {
        "q": "Is same-slot trading wash trading?",
        "a": "Not always. Arbitrage is legitimate and looks similar. It becomes wash trading when the same few wallets trade back and forth to create the appearance of volume and activity."
      },
      {
        "q": "How can I tell manufactured volume from real volume?",
        "a": "Check the buyers and sellers: if a small set of wallets are on both sides in the same slots, the volume is manufactured. Real volume comes from many distinct wallets ending with changed balances."
      },
      {
        "q": "Does same-slot activity affect the price?",
        "a": "It can move the price briefly, especially in a thin pool, but the wallet reverses its position inside the slot. The lasting effect on price is usually small."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Trading with yourself to fake volume and activity."
      },
      {
        "h": "/guides/solana-sniper-bot-detection.html",
        "t": "Spot a Solana sniper bot",
        "d": "What bots do in the first slots of a new pool."
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "Bundled wallets vs real buyers",
        "d": "Six signals that separate one hand from many buyers."
      }
    ]
  },
  {
    "slug": "solana-holders-vs-real-owners-clusters",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Clusters",
    "question": "Why can a Solana token show hundreds of holders but only a few real owners?",
    "shortQ": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small holders while their combined share is controlled by one operator, so the useful number is the combined share of linked wallets after removing pools and burn addresses",
    "title": "Hundreds of Holders, Few Real Owners | AutoCat",
    "desc": "Holder count includes every wallet and token account. Clusters funded by one source can split a large share across many small holders, so count owners, not addresses.",
    "keywords": "hundreds of holders few owners, solana holder count fake, wallet cluster holder, bundled holders count, token holders vs owners, sybil holder list, token distribution real holders",
    "lede": "A launchpad page says a token has six hundred holder addresses and it sounds healthy. The number counts token accounts, not independent people. One operator can hold across thirty fresh wallets; a bundle can buy in one slot across twenty more. Both look like a crowd in the holder count while the supply behaves like a single large holder. Reading the distribution correctly means grouping wallets by who controls them.",
    "short": [
      {
        "b": "Holder count is an address count.",
        "t": "Every wallet with a token account is one holder. It says nothing about who controls those wallets."
      },
      {
        "b": "Clusters look like crowds.",
        "t": "Forty wallets funded from one address, buying in the same slot with similar amounts, are one position split forty ways."
      },
      {
        "b": "Count owners after exclusions.",
        "t": "Remove pools, burn addresses and exchange vaults, group the rest by funder and slot, then compare the biggest group's share with the pool depth."
      }
    ],
    "blocks": [
      {
        "h": "How one person becomes many holders",
        "p": [
          "Creating a Solana wallet is free and instant, and every wallet that holds a token gets its own token account. A script can generate forty keypairs, fund them from one address in a single batch, and buy the launch from each one. The holder count goes up by forty; the control stays with one operator.",
          "A launchpad bundle does the same thing in one slot. Each wallet's bag looks small and ordinary in the holder list; their combined share is usually much larger than the largest single holder shown."
        ],
        "table": {
          "head": [
            "Appearance",
            "Reality",
            "Check"
          ],
          "rows": [
            [
              "600 holder addresses",
              "Could be 80 owners across 7 clusters",
              "Group wallets by funder and slot"
            ],
            [
              "Top holder 3%",
              "A bundle of twenty wallets may hold 25%",
              "Sum balances of linked wallets"
            ],
            [
              "Many similar-size bags",
              "Suspiciously equal amounts bought minutes apart",
              "Compare buy amounts and timing"
            ],
            [
              "Growing holder count",
              "Could be dust or bots",
              "Check whether new wallets hold meaningful amounts"
            ]
          ]
        }
      },
      {
        "h": "Reading owners instead of addresses",
        "code": {
          "lines": [
            "# 1. take the holder list for the mint",
            "getProgramAccounts + memcmp filter (mint)  # or a holders endpoint",
            "",
            "# 2. drop the pool vault, burn address and exchange vaults",
            "",
            "# 3. for each remaining wallet:",
            "#    - its oldest transaction (when), funder (who),",
            "#    - its first buy slot and the fee settings it used",
            "",
            "# 4. group by funder + funding minute + slot;",
            "#    sum each group's current balance and compare with pool depth"
          ]
        }
      },
      {
        "h": "What a cluster share means for your exit",
        "p": [
          "If one group holds 25% of the float and the pool has 85 SOL, the group's potential sell is far more than the pool can absorb at the current price. The holder count said hundreds of people; the numbers say one hand can take the exit.",
          "The opposite also happens: a low holder count on a token whose top accounts are the pool and an exchange vault can be a more distributed float than it looks. Strip the exclusions before judging."
        ],
        "warn": "A cluster owned by one operator is not automatically malicious — teams bundle to keep snipers out of their first buy — but the supply is cheap and controlled by one hand, and that is what a buyer must price in."
      }
    ],
    "faq": [
      {
        "q": "Why does a token have hundreds of holders but few real owners?",
        "a": "The holder count counts token accounts. One operator can spread a position across dozens of wallets funded from one source, so many addresses can represent a handful of owners controlling most of the supply."
      },
      {
        "q": "How do I find the real owners of a Solana token?",
        "a": "Group holders by funder and funding time: trace each wallet's oldest transaction to the address that funded it, and group wallets that were funded together or bought in the same slot. The combined balance of each group is the owner's real position."
      },
      {
        "q": "Is a high holder count a good sign?",
        "a": "It can be, but only after removing clusters and dust. A growing count of tiny wallets or a bundle of forty wallets each holding 0.5% is a high count without real distribution."
      },
      {
        "q": "What share is too much for one cluster?",
        "a": "Compare the cluster's balance with the pool's SOL side. If selling the cluster's share would take most of the pool, it is a large overhang regardless of what percentage it is."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Subtract the pool, spot the cluster behind the list."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "Why a few large holders set the exit risk."
      },
      {
        "h": "/qa/solana-bundle-wallets-vs-organic-buyers.html",
        "t": "Bundled wallets vs real buyers",
        "d": "The six signals that tell a cluster from a crowd."
      }
    ]
  },
  {
    "slug": "solana-sniper-activity-launch-cost-signal",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Sniper · Launch cost",
    "question": "How much does sniper activity cost a new Solana token, and is it a rug signal?",
    "shortQ": "A sniper is a small tax on every permissionless launch — it buys in the first slots and sells into the first wave, and its exit is usually priced into the chart within minutes — while a bundle that never sells is a different thing: a mortgage on the token, not a tax on the launch",
    "title": "Sniper Wallets at Launch: Cost or Rug Signal? | AutoCat",
    "desc": "Snipers buy early and sell fast: a small, quickly paid tax. A bundle that keeps holding cheap supply is a permanent overhang. Sniper activity alone is not a rug signal.",
    "keywords": "solana sniper cost launch, is sniper a rug, sniper bots launch token, bundle vs sniper, sniper tax crypto, launch snipers holding, sniper negative launch",
    "lede": "Every permissionless Solana launch has software waiting in the first slot. That is normal, and it is not the same as a rug. A sniper buys early and sells into the first wave of buying; its supply comes back to the market and the launch continues. A bundle is the same idea at scale, with the supply hidden across many wallets and often still held. The useful question is not whether a sniper bought — it is what is still held after the first hour.",
    "short": [
      {
        "b": "A sniper is a tax.",
        "t": "It buys in the first slots and sells into the first wave of organic buying. Its exit comes back to the curve or pool, and the chart moves on."
      },
      {
        "b": "A bundle is a mortgage.",
        "t": "Bundle wallets bought together, funded from one source, and often still hold. That supply is an overhang every later buyer pays for."
      },
      {
        "b": "Sniper counts are not a rug signal.",
        "t": "Rug risk comes from authorities, liquidity control and insider concentration, not from a few bot buys in the launch slot."
      }
    ],
    "blocks": [
      {
        "h": "Tax versus mortgage",
        "table": {
          "head": [
            "Pattern in the first minutes",
            "What it is",
            "Cost to you"
          ],
          "rows": [
            [
              "3–10 buys in the first slot, small sizes, sold within 5 minutes",
              "Commercial sniper bots",
              "Low — supply returned to the market, cost already paid"
            ],
            [
              "10+ similar-size buys in the first two slots, none sold",
              "An organised bundle still holding",
              "High — cheap supply above your entry"
            ],
            [
              "One large buy in the first slot funded minutes earlier",
              "Insider or deployer buying their own curve",
              "High — trace the funder"
            ],
            [
              "First buys 30–90 seconds after the pool opens",
              "Slower bots and humans",
              "Normal launch noise"
            ],
            [
              "Same few wallets doing buy/sell round trips for hours",
              "Volume bots",
              "Volume is manufactured, not demand"
            ]
          ]
        }
      },
      {
        "h": "Why the sniper tax is usually small",
        "p": [
          "A sniper has to sell to realise anything, and it sells early. Its tokens return to the curve (before graduation) or to the pool (after), so the market absorbs them while it is still thin and the price finds a level below which the sniper is out.",
          "What a buyer arriving later pays for is the remaining supply: the bundle that did not sell, the deployer's launch buy, the insider wallets. Those are the balances to measure."
        ],
        "code": {
          "lines": [
            "# measure what is still held by first-slot wallets",
            "for each first-slot wallet:",
            "  getTokenAccountsByOwner <WALLET> { mint: <MINT> } jsonParsed",
            "  held = sum uiAmount",
            "# sum held across all first-slot wallets",
            "# compare with the pool's SOL side: is this a wall or a rounding error?"
          ]
        }
      },
      {
        "h": "When sniper activity does signal trouble",
        "ul": [
          "Snipers that never sell and keep buying more in one cluster — someone with a plan owns the supply.",
          "Snipers funded by the deployer — the early demand is arranged insider buying.",
          "Repeated same-slot round trips by a few wallets — volume bots, not a market.",
          "Sellers outnumbering buyers in the first hour while hundreds of small first-slot wallets exit together — a coordinated dump."
        ],
        "warn": "Do not label a token a rug because a sniper bot bought it. Read the authorities, the liquidity ownership and who still holds the early supply; those are the rug mechanisms."
      }
    ],
    "faq": [
      {
        "q": "Is sniper activity bad for a new Solana token?",
        "a": "It is a small cost: sniper bots buy in the first slots and sell into the first wave, and that exit is usually over within minutes. It is not a rug signal by itself."
      },
      {
        "q": "How do snipers differ from a bundle?",
        "a": "A sniper is usually one bot wallet that buys and leaves quickly. A bundle is many wallets bought together from one source, often still holding. A sniper is a tax on the launch; a bundle is a mortgage on it."
      },
      {
        "q": "How much of a token do snipers typically hold?",
        "a": "It varies. The amount that matters is the share still held after the first hour, not the number of snipers. Read the balances of the first-slot wallets directly."
      },
      {
        "q": "Can I avoid sniper bots?",
        "a": "Not on a permissionless launch; any public launch will attract them. What you can do is check whether the launch was bundled and what early supply is still held before you buy."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-sniper-bot-detection.html",
        "t": "Spot a Solana sniper bot",
        "d": "The launch slot and fee signals, and where the evidence stops."
      },
      {
        "h": "/glossary/sniper-bot.html",
        "t": "Sniper bot",
        "d": "What a sniper does and how to price its exit."
      },
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "Why a bundle's remaining supply is the real overhang."
      }
    ]
  },
  {
    "slug": "solana-deployer-dev-wallet-team-wallet-difference",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Wallets · Deployer",
    "question": "What is the difference between the deployer, the dev wallet and a team wallet on Solana?",
    "shortQ": "On Solana the deployer is the wallet that signed the token's creation transaction, the dev wallet is the creator wallet that holds the launch buy and receives creator fees, and team wallets are the other addresses the team controls — the same person can be the deployer and the dev, while team wallets are found only by tracing",
    "title": "Deployer vs Dev Wallet vs Team Wallet on Solana | AutoCat",
    "desc": "The deployer signed the creation transaction, the dev wallet is the creator wallet with the launch buy and fees, and team wallets are traced by funding and transfers.",
    "keywords": "deployer vs dev wallet, solana token deployer, what is dev wallet crypto, team wallet meaning, token creator wallet, creator fee receiver, deployer wallet identify",
    "lede": "The terms are used loosely, and they hide one fact: on Solana they are all ordinary wallets, and only some are named by the token's own data. The deployer signed the creation transaction. The dev wallet is the creator address that the launchpad records — the one whose buy is the 'dev buy' and whose address receives the creator fee. Team wallets are everything else the team controls, and those are not labelled anywhere; they have to be traced.",
    "short": [
      {
        "b": "The deployer is a fact on chain.",
        "t": "It is the fee payer and signer of the mint's creation transaction. You can read it from the token's earliest signature."
      },
      {
        "b": "The dev wallet is the creator address.",
        "t": "Launchpad pages show it as the creator: it made the launch buy and is entitled to creator fees. It is usually the deployer."
      },
      {
        "b": "Team wallets are traced, not listed.",
        "t": "Other wallets the team controls are found by funding links, transfers from the deployer or shared fee settings."
      }
    ],
    "blocks": [
      {
        "h": "Who is who",
        "table": {
          "head": [
            "Term",
            "What it is on chain",
            "How to find it"
          ],
          "rows": [
            [
              "Deployer",
              "Signer and fee payer of the creation transaction",
              "Oldest signature of the mint; accountKeys[0]"
            ],
            [
              "Dev wallet / creator",
              "The wallet the launchpad records as creator; launch buy and creator fee receiver",
              "Coin page creator field, pump.fun creator fee dashboard"
            ],
            [
              "Team wallet",
              "Any other wallet the team controls",
              "Funding trace, transfers from the deployer, shared fee settings"
            ],
            [
              "Creator fee receiver",
              "The address credited with creator fees for the coin",
              "Creator dashboard and the coin's creator field"
            ],
            [
              "Treasury / multisig",
              "A Squads or similar multisig holding team funds",
              "Valued links and the creator's other transfers"
            ]
          ]
        }
      },
      {
        "h": "Reading the deployer and the dev wallet",
        "code": {
          "lines": [
            "# deployer: first transaction on the mint",
            "getSignaturesForAddress <MINT> limit=1000",
            "getTransaction <OLDEST_SIG> ...   # accountKeys[0] = fee payer = deployer",
            "",
            "# dev / creator: shown on the launchpad coin page;",
            "# the creator fee dashboard is tied to that wallet.",
            "# on pump.fun the creator is the wallet that signed the create instruction."
          ]
        },
        "after": [
          "Usually the deployer and the dev wallet are the same address. When they differ, the creator may have launched through a tool or another wallet — and the tool then holds a role worth knowing."
        ]
      },
      {
        "h": "Why the distinction matters",
        "p": [
          "The deployer's identity is fixed by the creation transaction; it cannot be claimed by anyone later. That makes it the anchor for every other check: what tokens it launched before, who it funded, where its tokens went.",
          "The creator field decides who earns the fee. A buyer reading 'dev sold all' is reading the creator wallet's balance — it says nothing about the deployer's other wallets, which is exactly where a team hides a position."
        ],
        "warn": "A launch badge that says the dev did not sell is a statement about one wallet. Check the deployer's funding tree and the team wallets before treating the team as having no position."
      }
    ],
    "faq": [
      {
        "q": "What is the deployer of a Solana token?",
        "a": "The wallet that signed and paid for the token's creation transaction. It is the fee payer in the mint's first transaction and cannot be changed after the fact."
      },
      {
        "q": "Is the dev wallet the same as the deployer?",
        "a": "Usually yes: the launchpad's creator address is the wallet that signed the launch. They can differ if the coin was launched through another wallet or tool; the creator field shows the one recorded by the launchpad."
      },
      {
        "q": "What is a team wallet on Solana?",
        "a": "Any other wallet the team controls — for example one funded by the deployer or sharing its fee settings. Team wallets are not labelled; they are found by tracing funding, transfers and behaviour."
      },
      {
        "q": "Who receives the creator fee?",
        "a": "The creator address recorded for the coin. On pump.fun that is the wallet that signed the coin creation; claiming the fee requires that wallet. A different wallet cannot claim it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "Check the deployer's launch buy",
        "d": "How much the creating wallet bought in the creation transaction."
      },
      {
        "h": "/glossary/dev-sell.html",
        "t": "Dev sell",
        "d": "What the dev or creator selling their allocation means."
      },
      {
        "h": "/glossary/insider-wallet.html",
        "t": "Insider wallet",
        "d": "Wallets tied to the team and how they are traced."
      }
    ]
  },
  {
    "slug": "solana-exchange-hot-wallet-funded-buyers",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Funding · Exchange wallet",
    "question": "Early buyers were funded from an exchange hot wallet — does that prove a bundle?",
    "shortQ": "No: an exchange hot wallet funds thousands of unrelated users, so a shared exchange funder by itself proves nothing — look at the amounts and timing instead, because forty wallets each receiving the same round amount inside the same minute are not a crowd withdrawing from an exchange",
    "title": "Exchange-Funded Buyers: Bundle or Real Users? | AutoCat",
    "desc": "A shared exchange hot wallet funder proves little, because it funds many users. Equal amounts in the same minute, plus the same slot and fees, are the real bundle tell.",
    "keywords": "exchange hot wallet funded buyers, same funder exchange, solana buyer funded by binance, hot wallet bundle false positive, funded by exchange bundle, exchange withdrawal wallets launch, solana funding exchange",
    "lede": "Tracing a wallet's first funding is the strongest bundle signal on Solana — except when the funder is an exchange. Exchanges send withdrawals from shared hot wallets that fund thousands of unrelated customers every day, so several early buyers with the same exchange funder can just as easily be several real people. The trace is still useful; you just have to read the shape of the funding instead of the funder address.",
    "short": [
      {
        "b": "An exchange funder is not a link.",
        "t": "Exchange hot wallets fund many unrelated users. Two wallets funded from the same exchange address are not necessarily the same person."
      },
      {
        "b": "Read the shape, not the address.",
        "t": "Equal round amounts, sent within the same minute, to wallets that then buy in one slot, is a batch setup. Real withdrawals vary in amount and time."
      },
      {
        "b": "The rest of the evidence still applies.",
        "t": "Same launch slot, identical fee settings, similar bag sizes and selling together are the signals that survive a shared exchange funder."
      }
    ],
    "blocks": [
      {
        "h": "How to tell an exchange hot wallet from a person",
        "table": {
          "head": [
            "Feature",
            "Exchange hot wallet",
            "A person's wallet"
          ],
          "rows": [
            [
              "Transaction count",
              "Enormous, constant outgoing transfers",
              "Modest, irregular"
            ],
            [
              "Withdrawal amounts",
              "Vary widely across users",
              "A batch setup repeats an exact amount"
            ],
            [
              "Withdrawal timing",
              "Spread across the day",
              "Several identical amounts in the same minute"
            ],
            [
              "Labels",
              "Often labelled on explorers as an exchange",
              "Unlabelled"
            ],
            [
              "Funding source",
              "Itself funded by other exchange or custody wallets",
              "Funded by another person/service"
            ]
          ]
        }
      },
      {
        "h": "What to check when the funder is an exchange",
        "p": [
          "Look at the withdrawals that funded the buyers. Take the first buyer's funding transaction and read the amount and the block time; do the same for the others. If ten wallets each got exactly 1 SOL within the same minute and then all bought in the launch slot, the pattern is a batch, whatever the funder address is.",
          "Then add the other fingerprints: identical priority fee and compute unit limit, similar token amounts, sales in the same slots. Those make the cluster case even when the funder is an exchange."
        ],
        "code": {
          "lines": [
            "# for each early buyer wallet:",
            "#   oldest signature -> funding transaction",
            "getTransaction <FUND_SIG> ...",
            "#   read: amount received (lamports), blockTime, source account",
            "",
            "# batch test:",
            "#   same source AND amount equal (to the lamport) AND",
            "#   blockTime within seconds of each other AND",
            "#   first buys in the same slot  =>  one operator",
            "",
            "# otherwise: treat as inconclusive and check fee/slot signals"
          ]
        }
      },
      {
        "h": "Why this matters for a token check",
        "p": [
          "False positives here make people see bundles everywhere: on any busy launch, many buyers withdraw from exchanges. The reverse error is worse — dismissing a real bundle because the funder happens to be a big exchange.",
          "The way through is to treat the exchange funder as no evidence either way and lean on the other signals: launch-slot buys, equal amounts, identical fees, shared sells."
        ],
        "warn": "A wallet funded from an exchange is not anonymous, but the exchange's shared wallet is not a link to the other users. Never claim a bundle on the exchange funder alone."
      }
    ],
    "faq": [
      {
        "q": "If two buyers were funded by the same exchange wallet, are they the same person?",
        "a": "Not necessarily. Exchange hot wallets pay out withdrawals for many unrelated users. Only an identical amount at the same minute, plus shared behaviour, points to one operator."
      },
      {
        "q": "How do I know a funder is an exchange hot wallet?",
        "a": "Explorers often label exchange wallets. Otherwise look at the address's activity: a huge, steady number of outgoing transfers to many different wallets over a long period is an exchange or custody wallet, not a person."
      },
      {
        "q": "What signals still work when the funder is an exchange?",
        "a": "The launch slot of the buys, identical priority fee and compute settings, equal or similar bag sizes, and coordinated sells. Those do not depend on who paid the withdrawal."
      },
      {
        "q": "Should I ignore funding traces entirely then?",
        "a": "No. Funding is the strongest signal when the funder is a personal wallet or the deployer. It is only the shared exchange hot wallet that is inconclusive."
      }
    ],
    "links": [
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "How to read funding shapes and when a shared funder means nothing."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "The six signals, including how to treat exchange funders."
      },
      {
        "h": "/glossary/sybil-cluster.html",
        "t": "Sybil cluster",
        "d": "Many wallets, one operator: what it changes for a token."
      }
    ]
  },
  {
    "slug": "solana-deployer-previous-tokens-rugged",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Deployer · History",
    "question": "How do I check whether a Solana deployer has launched and dumped tokens before?",
    "shortQ": "Find the deployer wallet from the creation transaction, then list the other tokens it created and read how each one ended — graduated or stalled, whether the deployer sold, and whether liquidity was pulled — using the wallet's token creation history on an explorer or a launchpad profile",
    "title": "Has This Deployer Rugged Before? Checking History | AutoCat",
    "desc": "Start from the deployer wallet in the creation transaction, list its other token launches and read how each ended: graduation, dev sells and liquidity. History is a signal.",
    "keywords": "deployer previous tokens, has dev rugged before, serial launcher solana, check deployer history, repeat rugger wallet, token creator other coins, solana deployer track record",
    "lede": "A token's deployer has a public history. Every coin that wallet created is in its transaction list, and each of those coins has its own record: did the curve fill, did the dev sell early, did liquidity leave, did holders get out. A wallet with a string of stalled launches that the creator sold is a different bet from a first-time creator — not proof of anything, but the most relevant evidence you can read in a couple of minutes.",
    "short": [
      {
        "b": "The deployer is the same wallet every time.",
        "t": "A creator's launches come from its deployer wallet (or a small set of wallets it funds). Reading that wallet's history lists the tokens it made."
      },
      {
        "b": "Read how each token ended.",
        "t": "Graduated or stalled, creator sold or held, liquidity pulled or burned. A pattern across several coins is far more informative than one."
      },
      {
        "b": "A clean history is not a guarantee.",
        "t": "Wallets are cheap; a serial rugger can start a fresh wallet. Check the funding link between the new deployer and older ones."
      }
    ],
    "blocks": [
      {
        "h": "Finding the deployer's other tokens",
        "p": [
          "Take the deployer address from the mint's creation transaction. On an explorer, open that address and look at its transactions around other token creations, or use a launchpad's creator profile if the coin was launched on pump.fun or LetsBonk. The tokens it created appear where a create instruction is called with the deployer as signer.",
          "If the deployer is new, trace its funder: the wallet that funded it may be the same one behind earlier launches, which is how a serial launcher hides."
        ],
        "code": {
          "lines": [
            "# deployer from the creation transaction",
            "getSignaturesForAddress <MINT> limit=1000   # oldest = creation",
            "getTransaction <CREATE_SIG> ...              # accountKeys[0]",
            "",
            "# list tokens the deployer created:",
            "getSignaturesForAddress <DEPLOYER> limit=1000",
            "# scan for transactions calling the launchpad program with a create",
            "# (or open the address on an explorer / launchpad profile)"
          ]
        }
      },
      {
        "h": "How to read each previous launch",
        "table": {
          "head": [
            "What happened to the earlier coin",
            "What it suggests about the deployer"
          ],
          "rows": [
            [
              "Graduated and still trading normally",
              "A launch that worked; the creator may be competent or lucky"
            ],
            [
              "Stalled on the curve, creator sold early",
              "Creator took what they could and left"
            ],
            [
              "Migrated, then liquidity left or insider dump",
              "The pattern to watch for closely"
            ],
            [
              "Graduated and creator held a large share",
              "Could be a normal creator stake or a plan to sell"
            ],
            [
              "Several launches, all abandoned at 20–30%",
              "Serial launcher testing the market, not building"
            ]
          ]
        }
      },
      {
        "h": "How much weight to give it",
        "p": [
          "History is evidence of behaviour, not a sentence. A creator who has launched ten coins and sold every one at the top is a strong warning. A first-time creator is unknown rather than safe — the risk checks on the mint, liquidity and holders still apply.",
          "A pattern of success is also not a guarantee: a new wallet can be created for one last rug, or a team can change behaviour when a launch goes big."
        ],
        "warn": "Do not stop at 'the dev has a clean history'. Check whether the deployer's funder or team wallets appear in the token's buyer list; a fresh deployer connected to old ones is not a fresh start."
      }
    ],
    "faq": [
      {
        "q": "How do I see what tokens a Solana deployer launched before?",
        "a": "Open the deployer wallet from the creation transaction on an explorer or launchpad profile and list the other token creations it signed. You can also scan its transaction history for create instructions to the launchpad program."
      },
      {
        "q": "Does a deployer's past launches prove this one is a rug?",
        "a": "No. A history of early dev sells or abandoned launches is a warning, not proof. A fresh wallet with no history is unknown rather than safe. Read the current token's authorities, liquidity and holders too."
      },
      {
        "q": "What if the deployer is a brand-new wallet?",
        "a": "Follow its funder. Serial launchers often create a fresh deployer wallet from a source that was behind earlier launches; the funding link ties the history together."
      },
      {
        "q": "What does a creator selling early on previous coins mean?",
        "a": "It suggests the creator treats launches as exit events rather than long-term projects. Treat their holding in the current token as likely to be sold if it rises."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "Check the deployer's launch buy",
        "d": "How much the deployer took in the creation transaction."
      },
      {
        "h": "/glossary/dev-sell.html",
        "t": "Dev sell",
        "d": "What the creator selling their launch allocation means."
      },
      {
        "h": "/guides/solana-rugpull-check.html",
        "t": "Check a token for a rug",
        "d": "The five rug mechanisms and the checks for each."
      }
    ]
  },
  {
    "slug": "solana-token-2022-extensions-read-rpc",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · RPC",
    "question": "How do I list a Token-2022 mint's extensions from the RPC account data?",
    "shortQ": "Call getAccountInfo on the mint with encoding jsonParsed and read the extensions array in the parsed mint, or decode the raw base64 yourself: after the 165-byte account layout comes the account-type byte (2 for an Account) and a TLV region of 2-byte type, 2-byte length and 8-byte-padded values",
    "title": "Read Token-2022 Mint Extensions from the RPC | AutoCat",
    "desc": "List a Token-2022 mint's extensions with getAccountInfo jsonParsed, or decode the TLV entries after the 165-byte account layout in the raw data.",
    "keywords": "token-2022 extensions rpc, getAccountInfo jsonParsed extensions, token 2022 tlv parse, token-2022 mint extensions list, spl token extension type, tokenzQdBNb account data, token-2022 account type byte",
    "lede": "A Token-2022 mint is the same 82-byte mint at the front as an SPL Token mint, followed by an account-type byte and a list of optional extensions. Each extension changes how the token can behave: transfer fees, transfer hooks, a permanent delegate, a default frozen state, a metadata pointer and more. Reading the list is the first step of any Token-2022 check, and the RPC can hand it to you parsed or you can decode it from raw bytes.",
    "short": [
      {
        "b": "jsonParsed gives the list.",
        "t": "getAccountInfo(mint, encoding: 'jsonParsed') returns info.extensions for a Token-2022 mint, each with its name and state."
      },
      {
        "b": "Raw data is a TLV after byte 165.",
        "t": "Decode base64, read the account-type byte at offset 165 (2 = Account), then walk type (u16), length (u16) and padded value entries."
      },
      {
        "b": "Every extension is a permission or a cost.",
        "t": "Transfer fee, transfer hook, permanent delegate, default account state and non-transferable are the ones that change whether you can sell."
      }
    ],
    "blocks": [
      {
        "h": "The parsed call",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "",
            "// result.value.owner = 'TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb'",
            "// result.value.data.parsed.info = {",
            "//   mintAuthority, supply, decimals, isInitialized,",
            "//   extensions: [",
            "//     { extension: 'transferFeeConfig', state: {",
            "//         transferFeeConfigAuthority, withdrawWithheldAuthority,",
            "//         withheldAmount, olderTransferFee, newerTransferFee } },",
            "//     { extension: 'transferHook', state: { authority, programId } },",
            "//     ...",
            "//   ] }"
          ]
        },
        "after": [
          "If info.extensions is missing but the owner is Token-2022, the mint simply has no extensions beyond the base layout. If jsonParsed returns unparsed data, fall back to the raw decode."
        ]
      },
      {
        "h": "Decoding the raw account",
        "p": [
          "The Token-2022 base account layout is 165 bytes (the same as an SPL token account), followed by one byte that names the account type. Extensions live after that byte as a TLV list: a 2-byte little-endian type, a 2-byte little-endian length, the value bytes, and padding so the next entry starts on an 8-byte boundary.",
          "The extension type numbers are fixed by the program. The ones a memecoin buyer meets most: 1 TransferFeeConfig, 3 MintCloseAuthority, 6 DefaultAccountState, 7 ImmutableOwner, 8 MemoTransfer, 9 NonTransferable, 10 InterestBearingConfig, 12 PermanentDelegate, 14 TransferHook, 18 MetadataPointer, 19 TokenMetadata."
        ],
        "table": {
          "head": [
            "Extension",
            "Type id",
            "What it can do"
          ],
          "rows": [
            [
              "TransferFeeConfig",
              "1",
              "Take a fee on every transfer, up to a maximum"
            ],
            [
              "MintCloseAuthority",
              "3",
              "Close the mint, but only when supply is zero"
            ],
            [
              "DefaultAccountState",
              "6",
              "Start new token accounts frozen"
            ],
            [
              "ImmutableOwner",
              "7",
              "Token account owner can never be reassigned"
            ],
            [
              "MemoTransfer",
              "8",
              "Require a memo on incoming transfers"
            ],
            [
              "NonTransferable",
              "9",
              "Token can never be transferred"
            ],
            [
              "PermanentDelegate",
              "12",
              "One address can move or burn from any account"
            ],
            [
              "TransferHook",
              "14",
              "A program runs and can reject every transfer"
            ],
            [
              "MetadataPointer / TokenMetadata",
              "18 / 19",
              "Name, symbol and URI stored on the mint itself"
            ]
          ]
        }
      },
      {
        "h": "Reading it against the mint's two authorities",
        "p": [
          "The base mint fields still show <code>mintAuthority</code> and <code>freezeAuthority</code>. On a Token-2022 mint those two are not the whole story: a mint can have both revoked and still carry a permanent delegate, a transfer hook or a high transfer fee. That is why the extension list is read beside the authorities, not instead of them."
        ],
        "warn": "RPC nodes and wallet parsers differ in how many extensions they decode. If a parser shows an extension list but an explorer shows more or less, decode the raw account yourself before concluding the mint is clean."
      }
    ],
    "faq": [
      {
        "q": "How do I get the extensions of a Token-2022 mint?",
        "a": "Use getAccountInfo with jsonParsed on the mint and read info.extensions, or decode the raw account: after the 165-byte layout and the account-type byte comes a TLV list of extension type, length and value."
      },
      {
        "q": "What is the account-type byte at offset 165?",
        "a": "In a Token-2022 account the byte at offset 165 names the account kind: 1 for a Mint, 2 for an Account (token account), and other values for multisig accounts. Extensions begin after it."
      },
      {
        "q": "Why does the explorer show a different extension list than my RPC?",
        "a": "Different parsers decode different extension sets. The account data is the source: decode the raw TLV yourself or call getAccountInfo jsonParsed on a recent RPC version."
      },
      {
        "q": "How do I know a mint is Token-2022 and not SPL Token?",
        "a": "The mint account's owner field: TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb is Token-2022, TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA is SPL Token. Only Token-2022 mints have extensions."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "What the token extensions program is and how it differs from SPL Token."
      },
      {
        "h": "/qa/solana-token-2022-account-type-byte-165.html",
        "t": "The account-type byte at 165",
        "d": "Why a Token-2022 token account is 187 bytes when the layout is 165."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Which extensions can block a sell and how to read them."
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-hook-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Transfer hook",
    "question": "What is a Token-2022 transfer hook, and how do I check whether a memecoin has one?",
    "shortQ": "A transfer hook is a Token-2022 extension that names a program the token program calls on every transfer; that program can reject the transfer or enforce conditions, so a memecoin with a live hook can be made impossible to sell — check the mint's jsonParsed extensions for transferHook and read its authority and program id",
    "title": "Token-2022 Transfer Hook: Checking a Memecoin | AutoCat",
    "desc": "A Token-2022 transfer hook runs a program on every transfer and can reject it. Check the mint's extensions for transferHook, its authority and its program id.",
    "keywords": "token-2022 transfer hook, transfer hook check, token 2022 honeypot hook, spl transfer hook program id, token-2022 extension 14, transfer hook authority, token transfer blocked hook",
    "lede": "On the original SPL Token program a transfer does one thing: it moves a balance. Token-2022 lets a mint attach a <i>transfer hook</i> — a program that the token program invokes on every transfer of that mint, passing the accounts involved. That program can approve, add conditions, or reject. It is how a Token-2022 token can allow-list wallets or block a seller, and it is why a memecoin with a hook must be checked before you buy.",
    "short": [
      {
        "b": "It runs a program on every transfer.",
        "t": "The token program calls the hook's program for each transfer of the mint. The hook receives the transfer accounts and can reject the transfer."
      },
      {
        "b": "Check the mint's extension list.",
        "t": "getAccountInfo jsonParsed shows an extension named transferHook with two fields: the program id and the authority (if any)."
      },
      {
        "b": "A live authority can change the hook.",
        "t": "While the transferHook authority is set, it can point the mint at a different program. Revoked authority plus a benign program is the safe case."
      }
    ],
    "blocks": [
      {
        "h": "What the transferHook extension holds",
        "table": {
          "head": [
            "Field",
            "Meaning",
            "What to look for"
          ],
          "rows": [
            [
              "programId",
              "The program the token program calls on every transfer",
              "An unverified or upgradeable program is a risk"
            ],
            [
              "authority",
              "The address allowed to change the program id",
              "Null means it is fixed; a live wallet can swap the hook later"
            ]
          ]
        },
        "after": [
          "The token account also carries a small TransferHookAccount extension that records whether the hook is currently executing, so a hook cannot recurse."
        ]
      },
      {
        "h": "How to check a memecoin for a hook",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "",
            "// if the mint has a hook, info.extensions includes:",
            "// { extension: 'transferHook', state: {",
            "//     authority: '<address or null>',",
            "//     programId: '<hook program>' } }",
            "",
            "// then look at the hook program itself:",
            "getAccountInfo <programId> { encoding: 'jsonParsed' }",
            "// -> executable, owner = BPFLoaderUpgradeab1e11111111111111111111111",
            "// -> upgrade authority (if the loader account is upgradeable)"
          ]
        },
        "after": [
          "On an explorer, open the mint account and read the extension list; RugCheck and similar scanners also flag a transfer hook, but the mint account is the source."
        ]
      },
      {
        "h": "Why a hook is a honeypot mechanism",
        "p": [
          "A hook program sees each transfer and chooses whether to let it through. A token whose hook rejects sells while accepting buys is a honeypot built from a live permission — no hidden exploit needed. The program does not have to be malicious today: an upgradeable hook program whose upgrade authority is a wallet can be changed after you buy.",
          "The safe configuration is a hook with its authority revoked and a program whose upgrade authority is also revoked or a known immutable program. Anything else is a permission someone still holds over your exit."
        ],
        "warn": "A token with a hook is not automatically a scam — allow-listed institutional tokens use hooks legitimately. For a memecoin, though, a live hook is a reason to simulate a sell and buy only a tiny test amount first."
      }
    ],
    "faq": [
      {
        "q": "How do I know if a Solana token has a transfer hook?",
        "a": "Read the mint account with getAccountInfo jsonParsed and look at info.extensions for an entry named transferHook. It lists the hook program id and the authority that can change it."
      },
      {
        "q": "Can a transfer hook stop me from selling?",
        "a": "Yes. The hook program runs on every transfer and can reject it. A token whose hook rejects sells is a honeypot built from a Token-2022 extension."
      },
      {
        "q": "What does a null transfer-hook authority mean?",
        "a": "That the hook program id on the mint can no longer be changed. It is the safer state; you still need to read what the fixed hook program does."
      },
      {
        "q": "Do all Token-2022 tokens have a transfer hook?",
        "a": "No. A hook is an optional extension that must be configured at mint creation. Most Token-2022 tokens have no hook; the extension list on the mint shows whether one exists."
      }
    ],
    "links": [
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Freeze authority, permanent delegate, transfer hooks and fees."
      },
      {
        "h": "/errors/token-2022-transfer-hook-failed.html",
        "t": "Token-2022 transfer hook failed",
        "d": "What a rejected transfer looks like when the hook program says no."
      },
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "The token extensions program and its optional modules."
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-fee-config-max",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Transfer fee",
    "question": "What is Token-2022's transfer fee config, and where do I read the current fee and maximum?",
    "shortQ": "The transfer fee config extension holds two fee schedules (older and newer, each an epoch, a basis-point rate and a per-transfer maximum) plus the authority that can change it; read it from the mint's jsonParsed extensions under transferFeeConfig, where the active schedule is chosen by the current epoch",
    "title": "Token-2022 Transfer Fee Config: Rate and Cap | AutoCat",
    "desc": "A Token-2022 transfer fee config stores an old and new fee schedule with basis points and a per-transfer maximum, plus the authority that can change them.",
    "keywords": "token-2022 transfer fee config, transferFeeConfig fields, token-2022 transfer fee maximum, transfer fee basis points token2022, newerTransferFee epoch, transfer fee config authority, token 2022 fee cap",
    "lede": "A Token-2022 transfer fee is configured on the mint, not in a pool. The extension holds two versions of the fee — an older schedule and a newer one that takes effect at a set epoch — each with a rate in basis points and a maximum fee per transfer. Reading the extension tells you the rate today and the rate that is queued for later, plus which address can still change both.",
    "short": [
      {
        "b": "Two schedules, switched by epoch.",
        "t": "olderTransferFee and newerTransferFee each carry an epoch, a basis-point rate and a maximum fee. The active one depends on the current epoch."
      },
      {
        "b": "The fee is capped per transfer.",
        "t": "Fee = min(amount × basis points ÷ 10,000, maximumFee). A 1% rate with a 0.1-token maximum takes 1% up to that maximum."
      },
      {
        "b": "An authority can change it.",
        "t": "transferFeeConfigAuthority can set a new fee schedule at a future epoch, and withdrawWithheldAuthority can collect the fees withheld in accounts."
      }
    ],
    "blocks": [
      {
        "h": "The fields you will see",
        "code": {
          "lines": [
            "// mint jsonParsed -> extensions[transferFeeConfig].state",
            "{",
            "  transferFeeConfigAuthority: '<address or null>',",
            "  withdrawWithheldAuthority: '<address or null>',",
            "  withheldAmount: '0',",
            "  olderTransferFee: { epoch: '...', maximumFee: '...', transferFeeBasisPoints: 100 },",
            "  newerTransferFee: { epoch: '...', maximumFee: '...', transferFeeBasisPoints: 500 }",
            "}",
            "",
            "// basis points: 100 = 1%, 500 = 5%, 10,000 = 100%",
            "// maximumFee is in base units (token decimals matter)"
          ]
        }
      },
      {
        "h": "How the fee is calculated",
        "p": [
          "For a transfer of <code>amount</code> base units, the fee is <code>min(amount × transferFeeBasisPoints ÷ 10,000, maximumFee)</code>. The fee is withheld in the recipient's token account and does not go straight to the fee authority: the withdraw authority collects withheld fees later from the accounts that hold them.",
          "Because the fee is taken from the transfer amount, the recipient receives less than the sender sent. A 1,000-token transfer at 2% with a 5,000-token maximum arrives as 980 tokens. If the maximum is low, the fee stops at the cap."
        ],
        "table": {
          "head": [
            "Setting",
            "Example",
            "Result on a 1,000-token transfer"
          ],
          "rows": [
            [
              "1% rate, max 5,000",
              "100 bps",
              "Fee 10, receive 990"
            ],
            [
              "2% rate, max 5,000",
              "200 bps",
              "Fee 20, receive 980"
            ],
            [
              "5% rate, max 10",
              "500 bps, cap 10 tokens",
              "Fee 10 (capped), receive 990"
            ],
            [
              "Authority changes rate to 5% later",
              "newerTransferFee at a future epoch",
              "Applied once that epoch starts"
            ]
          ]
        }
      },
      {
        "h": "What the authority means",
        "p": [
          "If <code>transferFeeConfigAuthority</code> is null, the fee schedules are frozen at what is on the mint. If it is a live address, that address can set a newerTransferFee — rate and maximum — effective at a future epoch. That is how a token can look cheap to trade today and carry a larger fee after your buy.",
          "The <code>withdrawWithheldAuthority</code> only collects the fees already withheld in token accounts. A live authority there is routine; the rate authority is the one to check."
        ],
        "warn": "A reward token can use a transfer fee legitimately. For a memecoin, a high rate or a live fee authority pointing at a plain wallet is a cost that can grow after you buy — read the mint before the swap and again if the rate looks odd."
      }
    ],
    "faq": [
      {
        "q": "Where do I read a Token-2022 token's transfer fee?",
        "a": "From the mint account: getAccountInfo with jsonParsed returns the transferFeeConfig extension with olderTransferFee and newerTransferFee, each carrying an epoch, maximumFee and transferFeeBasisPoints."
      },
      {
        "q": "How is the Token-2022 transfer fee calculated?",
        "a": "Fee = min(amount × basis points ÷ 10,000, maximumFee). The fee is withheld in the recipient's token account and collected later by the withdraw withheld authority."
      },
      {
        "q": "Can a token's transfer fee be raised after launch?",
        "a": "If transferFeeConfigAuthority is set, yes: that address can schedule a newerTransferFee at a future epoch. If the authority is null, the fee schedules on the mint can no longer be changed."
      },
      {
        "q": "What is withheldAmount on the transfer fee config?",
        "a": "The total fees withheld across the mint that have not yet been withdrawn by the withdraw authority. Individual withheld amounts sit in each recipient token account."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "Token-2022 transfer fee on a swap",
        "d": "How the fee takes a cut out of every swap."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Which extensions can block or tax a sell."
      },
      {
        "h": "/errors/token-2022-transfer-fee-withheld.html",
        "t": "Token-2022 transfer fee withheld",
        "d": "Why the balance you receive is smaller than the quote."
      }
    ]
  },
  {
    "slug": "solana-token-2022-mint-close-authority",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Close authority",
    "question": "What is a Token-2022 mint close authority, and what happens if one is set?",
    "shortQ": "MintCloseAuthority is a Token-2022 extension that lets the named address close the mint account once the token's supply is zero; it cannot close a mint that still has tokens, so it is mostly housekeeping — but after a close the address is freed and could be re-initialised",
    "title": "Token-2022 Mint Close Authority: What It Can Do | AutoCat",
    "desc": "MintCloseAuthority lets its address close a Token-2022 mint only when supply is zero. It is low risk while tokens exist; a closed address can be re-initialised.",
    "keywords": "token-2022 mint close authority, MintCloseAuthority extension, close mint token-2022, mint close authority risk, token-2022 extension 3, close mint supply zero, token 2022 mint closed",
    "lede": "MintCloseAuthority is one of the smaller Token-2022 extensions: it names an address that is allowed to close the mint account. The program only allows the close when the token's supply is zero, so for any token that still trades it is a permission that cannot act. Its relevance is at the end of a token's life — and in the fact that a closed account's address can be re-initialised.",
    "short": [
      {
        "b": "It can only close an empty mint.",
        "t": "The program requires the token supply to be zero before the close succeeds. A live token cannot be closed out from under holders."
      },
      {
        "b": "Where to see it.",
        "t": "The mint's extensions list includes mintCloseAuthority with the close authority address, or none if the extension is absent."
      },
      {
        "b": "A closed mint frees its address.",
        "t": "After the close, the account is gone and the address can be re-initialised by anyone — but only after the supply reached zero."
      }
    ],
    "blocks": [
      {
        "h": "What the extension holds",
        "table": {
          "head": [
            "Field",
            "Meaning",
            "Risk to a holder"
          ],
          "rows": [
            [
              "closeAuthority",
              "The address allowed to close the mint",
              "Only when supply is zero"
            ],
            [
              "Absent extension",
              "No one can close the mint this way",
              "None"
            ],
            [
              "Null authority",
              "The authority was cleared",
              "None"
            ]
          ]
        }
      },
      {
        "h": "Why it is a low-risk extension",
        "p": [
          "The other Token-2022 extensions that worry buyers — a freeze authority, a permanent delegate, a transfer hook, a high transfer fee — act on a token that is still trading. MintCloseAuthority does not. Its single instruction fails while any supply exists, so a token with a live market and a set close authority is not closer to being a honeypot for it.",
          "The one after-effect is the address. Closing the mint removes the account; an address with no account can be created again. That only matters once supply is already zero — for example after a full burn."
        ],
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.extensions ->",
            "// { extension: 'mintCloseAuthority', state: { closeAuthority: '<address>' } }",
            "",
            "// closing requires:",
            "//   supply === 0  &&  signer is closeAuthority",
            "// any other attempt fails with the program's error"
          ]
        }
      },
      {
        "h": "How it fits with the rest of the mint",
        "p": [
          "Read it with the full extension list and the base authorities. A mint with a close authority and a live mint authority is still a mint that can print supply; a mint with a close authority and a revoked mint authority is not a way to take your tokens.",
          "If you see a closed mint in an explorer, check the token's supply and history: it usually means the project burned the remaining supply and closed the account, or the token is a test mint."
        ],
        "note": "Most Token-2022 mints do not use this extension at all. If it is absent from the extension list, there is nothing to read here."
      }
    ],
    "faq": [
      {
        "q": "What does MintCloseAuthority do in Token-2022?",
        "a": "It names an address allowed to close the mint account once the token supply is zero. It cannot close a mint that still has tokens."
      },
      {
        "q": "Is a mint close authority dangerous?",
        "a": "Rarely. While tokens exist, the close instruction fails. The only after-effect is that a closed mint's address is freed and can be re-initialised, which only happens once supply is already zero."
      },
      {
        "q": "How do I check for a mint close authority?",
        "a": "Read the mint account with getAccountInfo jsonParsed and look for a mintCloseAuthority entry in info.extensions. Its state shows the closeAuthority address, or none if the authority was cleared."
      },
      {
        "q": "Can the close authority burn my tokens?",
        "a": "No. It can only close the mint when supply is zero. Burning or moving tokens needs a different permission, such as a permanent delegate, or the token account owner's signature."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Read Token-2022 mint extensions",
        "d": "How to list every extension on a mint from RPC."
      },
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "The token extensions program and its optional modules."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Which extensions actually put your exit at risk."
      }
    ]
  },
  {
    "slug": "solana-token-2022-metadata-pointer-vs-metaplex",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Metadata",
    "question": "What is the Token-2022 metadata pointer extension, and how does it differ from Metaplex metadata?",
    "shortQ": "The metadata pointer is a Token-2022 extension that says where a mint's metadata lives — often on the mint itself in the TokenMetadata extension, or at an external account like a Metaplex metadata PDA — so two Token-2022 tokens can store their name, symbol and logo in different places, and the pointer's authority can redirect it",
    "title": "Token-2022 Metadata Pointer vs Metaplex Metadata | AutoCat",
    "desc": "Token-2022 stores metadata via a pointer extension that can point at the mint itself or an external account, while Metaplex keeps it in a separate PDA account.",
    "keywords": "token-2022 metadata pointer, TokenMetadata extension, metadata pointer vs metaplex, token 2022 name symbol uri on mint, metaplex metadata pda, token metadata pointer authority, token-2022 metadata update authority",
    "lede": "On the original SPL Token program a token's name, symbol and logo live in a separate Metaplex Token Metadata account derived from the mint. Token-2022 also supports metadata through its own extensions: a <i>metadata pointer</i> that says where the metadata lives, and an optional <i>TokenMetadata</i> extension that stores it directly on the mint. The difference matters when you check who can change a token's name or logo, and in which account.",
    "short": [
      {
        "b": "The pointer names the location.",
        "t": "MetadataPointer holds a metadata address and an authority. The address can be the mint itself (on-mint TokenMetadata) or an external account such as a Metaplex PDA."
      },
      {
        "b": "TokenMetadata stores it on the mint.",
        "t": "With the TokenMetadata extension the name, symbol, URI and additional fields live inside the mint account, updated by the mint's mint authority."
      },
      {
        "b": "Metaplex lives in a separate account.",
        "t": "Metaplex Token Metadata stores metadata in a PDA derived from the mint, with its own update authority and its own instruction set."
      }
    ],
    "blocks": [
      {
        "h": "The two systems side by side",
        "table": {
          "head": [
            "",
            "Metaplex Token Metadata",
            "Token-2022 MetadataPointer + TokenMetadata"
          ],
          "rows": [
            [
              "Metadata account",
              "PDA from seeds ['metadata', metaplex program, mint]",
              "The mint itself (pointer points at the mint) or an external account"
            ],
            [
              "Program",
              "metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s",
              "Token-2022 program TokenzQd..."
            ],
            [
              "Who updates",
              "The update authority in the metadata account",
              "The mint's mint authority (for on-mint metadata)"
            ],
            [
              "Works on SPL Token?",
              "Yes, it is the standard",
              "No — only on a Token-2022 mint"
            ],
            [
              "How to read",
              "Fetch the metadata PDA and decode or use a metadata API",
              "Mint jsonParsed extensions: metadataPointer and tokenMetadata"
            ]
          ]
        }
      },
      {
        "h": "Reading the pointer and its authority",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.extensions ->",
            "// { extension: 'metadataPointer', state: {",
            "//     authority: '<address or null>',",
            "//     metadataAddress: '<address>' } }",
            "// { extension: 'tokenMetadata', state: {",
            "//     updateAuthority: '<address or null>',",
            "//     mint: '<mint>', name: '...', symbol: '...', uri: '...',",
            "//     additionalMetadata: [ ... ] } }",
            "",
            "// if metadataAddress equals the mint, the metadata is on-mint.",
            "// if it is another account, fetch that account (often a Metaplex PDA)."
          ]
        }
      },
      {
        "h": "What a buyer should check",
        "ul": [
          "Which metadata system the token uses: a Token-2022 mint can use the pointer, Metaplex, or both.",
          "Whether the update authority is revoked: a live update authority can change the name, symbol or logo later, including to impersonate a brand.",
          "Whether the pointer's own authority is set: it can redirect the metadata to a different account.",
          "Whether the URI's content matches the token: JSON hosted off-chain can be changed unless the metadata is immutable."
        ],
        "warn": "A verified-looking logo in a wallet proves only that the metadata points at it. Whoever holds the metadata or update authority can change it; check the authority, not the picture."
      }
    ],
    "faq": [
      {
        "q": "Do Token-2022 tokens use Metaplex metadata?",
        "a": "They can. A Token-2022 mint can point its metadata pointer at a Metaplex metadata PDA, store metadata on the mint with the TokenMetadata extension, or both. Read the pointer to see which."
      },
      {
        "q": "What is the TokenMetadata extension?",
        "a": "A Token-2022 extension that stores the name, symbol, URI and additional metadata directly on the mint account. The mint's mint authority updates it."
      },
      {
        "q": "Who can change a Token-2022 token's logo?",
        "a": "For on-mint TokenMetadata, the mint's mint authority; for a pointer to an external account, that account's own update authority. If the authority is revoked, the metadata is fixed."
      },
      {
        "q": "How is this different from a Metaplex metadata update authority?",
        "a": "Metaplex keeps metadata in a separate PDA and names an update authority in that account. Token-2022's pointer says where metadata lives and can put it on the mint. They are separate permission systems, so check which one the token actually uses."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "SPL token metadata update authority",
        "d": "Who can change an SPL token's name, symbol or logo."
      },
      {
        "h": "/glossary/metadata-update-authority.html",
        "t": "Metadata update authority",
        "d": "What the update authority can change and when it should be revoked."
      },
      {
        "h": "/qa/solana-token-metadata-missing-phantom-metaplex.html",
        "t": "Why Phantom shows a token as Unknown",
        "d": "How missing or broken Metaplex metadata makes wallets hide a name."
      }
    ]
  },
  {
    "slug": "solana-token-2022-confidential-transfer-balances",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Confidential",
    "question": "What are Token-2022 confidential transfers, and why can't a scanner see the balances?",
    "shortQ": "Confidential transfer is a Token-2022 extension that keeps token balances and transfer amounts encrypted on chain using zero-knowledge proofs, so explorers, scanners and holder-list tools cannot read the amounts — only the configured auditor key and account owners can decrypt them",
    "title": "Token-2022 Confidential Transfers and Visible Balances | AutoCat",
    "desc": "Token-2022 confidential transfers encrypt balances and amounts with zero-knowledge proofs. Scanners cannot read the amounts; an optional auditor key can.",
    "keywords": "token-2022 confidential transfer, token-2022 encrypted balance, confidentialTransferMint, why can't I see balance token-2022, token-2022 confidential transfer auditor, token 2022 hidden balance, zk token balance",
    "lede": "Most tokens on Solana are public ledgers: every token account's balance is readable by anyone, which is what makes holder lists and rug checks possible. Token-2022's confidential transfer extension changes that for a token that opts in. Balances and transfer amounts are stored as ciphertexts and updated with zero-knowledge proofs, so the chain verifies the transfer without revealing how much moved.",
    "short": [
      {
        "b": "Balances are encrypted on chain.",
        "t": "A confidential token account stores an ElGamal-encrypted balance. The actual amount is not in the plaintext token account data that scanners read."
      },
      {
        "b": "Amounts are proven, not published.",
        "t": "A transfer carries a proof that the sender has enough and the arithmetic is valid. The chain checks the proof without seeing the number."
      },
      {
        "b": "An auditor key can decrypt.",
        "t": "The mint's confidential config can name an auditor ElGamal public key that can decrypt amounts. Without it, only the account owner can read the balance."
      }
    ],
    "blocks": [
      {
        "h": "What is visible and what is not",
        "table": {
          "head": [
            "Data",
            "Public token",
            "Confidential Token-2022 token"
          ],
          "rows": [
            [
              "Token account balance",
              "Plaintext number",
              "ElGamal ciphertext (pending + available)"
            ],
            [
              "Transfer amount",
              "In the instruction and logs",
              "Only a proof and ciphertext"
            ],
            [
              "Account addresses and owners",
              "Public",
              "Public"
            ],
            [
              "Holder list addresses",
              "Readable",
              "Readable addresses, unreadable amounts"
            ],
            [
              "Mint supply",
              "Public",
              "Mint supply field still exists in the base mint"
            ]
          ]
        }
      },
      {
        "h": "The extensions involved",
        "p": [
          "On the mint, the <code>confidentialTransferMint</code> extension stores the authority, an <code>autoApproveNewAccounts</code> flag and the auditor's ElGamal public key. On each token account, a <code>confidentialTransferAccount</code> extension stores the encrypted available and pending balances and the account's own decryption key. A <code>confidentialTransferFeeConfig</code> exists for tokens that combine confidentiality with a transfer fee.",
          "Reading the mint's jsonParsed extensions tells you whether the token is confidential: the presence of confidentialTransferMint is the confirmation."
        ],
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.extensions ->",
            "// { extension: 'confidentialTransferMint', state: {",
            "//     authority: '<address>',",
            "//     autoApproveNewAccounts: true,",
            "//     auditorElGamalPubkey: '<base64>' } }",
            "",
            "// token account:",
            "// { extension: 'confidentialTransferAccount', state: { ... encrypted balances ... } }"
          ]
        }
      },
      {
        "h": "Why a scanner cannot give you a holder list or a rug score",
        "p": [
          "Holder analysis, top-holder percentages, bundle supply and wash-trading volume all rely on public amounts. A confidential token hides them. A scanner can still see the account addresses, who owns them and the transaction graph, but not how much any wallet holds or moved.",
          "That does not make the token a scam — confidential transfer exists for payroll, regulated assets and privacy use cases. For a memecoin, though, it removes the checks that matter, which is why a memecoin that hides balances is a different kind of bet."
        ],
        "warn": "If a new memecoin advertises 'private balances', expect that holder concentration, bundle share and volume cannot be verified from public data. Treat the missing data as risk, not as safety."
      }
    ],
    "faq": [
      {
        "q": "What is a Token-2022 confidential transfer?",
        "a": "A token extension that encrypts token account balances and transfer amounts on chain, with zero-knowledge proofs showing transfers are valid without revealing amounts."
      },
      {
        "q": "Why can't I see my balance in an explorer for a confidential token?",
        "a": "The balance is stored as an ElGamal ciphertext and the explorer has no key to decrypt it. Only the account owner with the account's decryption key, or an auditor configured on the mint, can read the amount."
      },
      {
        "q": "Can an auditor see confidential transfers?",
        "a": "If the mint's confidentialTransferMint extension names an auditor ElGamal public key, that auditor can decrypt the amounts. If no auditor key is set, only the account owner can."
      },
      {
        "q": "Are confidential transfers available on every Token-2022 token?",
        "a": "No. They are an opt-in extension that must be configured on the mint, and accounts must opt in. Most Token-2022 tokens do not use them and have fully public balances."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "The token extensions program and its optional modules."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Which extensions change what a buyer can check and sell."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Read Token-2022 mint extensions",
        "d": "How to see from the mint whether confidential transfer is enabled."
      }
    ]
  },
  {
    "slug": "solana-token-2022-extensions-buyer-checklist",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Buyer check",
    "question": "Which Token-2022 extensions should a memecoin buyer check before swapping?",
    "shortQ": "Check the ones that can block or tax a sell — transfer hook, permanent delegate, freeze authority, default frozen account state, non-transferable and transfer fee — then read the mint's mint authority and freeze authority; most other Token-2022 extensions do not stop you selling",
    "title": "Token-2022 Extensions to Check Before Buying | AutoCat",
    "desc": "For a Token-2022 memecoin, check transfer hook, permanent delegate, freeze authority, default account state, non-transferable and transfer fee before swapping.",
    "keywords": "token-2022 checklist, token-2022 red flags, token 2022 honeypot extensions, token-2022 permanent delegate check, token-2022 freeze authority check, token 2022 buy check, spl token extensions risk",
    "lede": "Token-2022 tokens can look exactly like ordinary tokens on a chart while carrying an extension that stops or taxes your sell. The list is finite and public: the mint's jsonParsed extensions, plus its two base authorities. Six extensions deserve attention before a memecoin swap; the rest are mostly informational.",
    "short": [
      {
        "b": "Six extensions can hurt an exit.",
        "t": "Transfer hook, permanent delegate, freeze authority, default account state, non-transferable and transfer fee. Each can block or tax a transfer without touching the pool."
      },
      {
        "b": "Read them on the mint.",
        "t": "getAccountInfo jsonParsed -> info.extensions plus mintAuthority and freezeAuthority. RugCheck flags most; the mint account is the source."
      },
      {
        "b": "Test the sell.",
        "t": "A permission list says what could block a sale; a sell simulation and a tiny round trip show what does."
      }
    ],
    "blocks": [
      {
        "h": "The checklist",
        "table": {
          "head": [
            "Extension or field",
            "What it lets someone do",
            "Concern level"
          ],
          "rows": [
            [
              "TransferHook",
              "Run a program on every transfer that can reject it",
              "Medium-high"
            ],
            [
              "PermanentDelegate",
              "Move or burn tokens from any account, forever",
              "Very high"
            ],
            [
              "freezeAuthority (base field)",
              "Freeze your token account, stopping sends",
              "High if set"
            ],
            [
              "DefaultAccountState frozen",
              "New token accounts start frozen until thawed",
              "High"
            ],
            [
              "NonTransferable",
              "Token can never be transferred",
              "Fatal for trading"
            ],
            [
              "TransferFeeConfig",
              "Take a cut of every transfer, up to a cap",
              "Medium (a cost)"
            ],
            [
              "MintCloseAuthority / ImmutableOwner / MemoTransfer / Confidential",
              "Housekeeping or account-level rules",
              "Low for a buyer"
            ]
          ]
        }
      },
      {
        "h": "The order to read them",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "",
            "// 1. base authorities",
            "info.mintAuthority      // must be null for a fixed supply",
            "info.freezeAuthority    // must be null or the account can be frozen",
            "",
            "// 2. extensions that stop a sell",
            "//    transferHook, permanentDelegate, defaultAccountState,",
            "//    nonTransferable, transferFeeConfig",
            "",
            "// 3. what remains: metadataPointer, tokenMetadata,",
            "//    immutableOwner, mintCloseAuthority, memoTransfer,",
            "//    confidentialTransferMint  -> note them, lower priority"
          ]
        }
      },
      {
        "h": "Why a simulation is the last step",
        "p": [
          "Reading the extensions tells you what a permission could do. Only a sell tells you what it does: a hook can trigger on specific wallets, a fee can be raised later, a freeze authority can act after you buy.",
          "Run the sell through a simulator or router quote at your size, then, if you still want in, buy a tiny amount and sell it at once. If that works, the exit is not blocked today — though a live authority can still change that."
        ],
        "warn": "A Token-2022 token is not riskier than an SPL Token token by definition. Most Token-2022 tokens are ordinary. The risk is a specific extension held by a specific live authority — and the fact that the chart cannot show it."
      }
    ],
    "faq": [
      {
        "q": "Which Token-2022 extensions are most dangerous for a buyer?",
        "a": "Permanent delegate and a live freeze authority are the most serious because they remove control of the tokens. Transfer hook, default frozen account state and non-transferable can block a sell, and a transfer fee taxes it."
      },
      {
        "q": "How do I check a Token-2022 token before buying?",
        "a": "Read the mint with getAccountInfo jsonParsed: check mintAuthority and freezeAuthority, then the extensions list for transferHook, permanentDelegate, defaultAccountState, nonTransferable and transferFeeConfig. Then simulate a sell."
      },
      {
        "q": "Is a transfer fee always a red flag?",
        "a": "Not always; some tokens use a modest fee legitimately. For a memecoin, check the rate, the per-transfer maximum and whether the fee authority can raise it later."
      },
      {
        "q": "Do I need to check Token-2022 extensions on an SPL Token token?",
        "a": "No. Original SPL Token mints have no extensions. If the mint's owner is TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA, only the mint authority and freeze authority exist."
      }
    ],
    "links": [
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "The extensions that can hurt a buyer and how much each should worry you."
      },
      {
        "h": "/guides/how-to-check-solana-token-honeypot.html",
        "t": "Check a token for a honeypot",
        "d": "The four mechanisms, including Token-2022 extensions, and the sell test."
      },
      {
        "h": "/qa/solana-token-2022-extensions-read-rpc.html",
        "t": "Read Token-2022 mint extensions",
        "d": "The RPC call and raw decode for a mint's extension list."
      }
    ]
  },
  {
    "slug": "solana-mint-owner-spl-vs-token-2022",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token program · Owner",
    "question": "How do I tell whether a Solana token uses the SPL Token program or Token-2022?",
    "shortQ": "Read the mint account's owner field with getAccountInfo: TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA is the original SPL Token program and TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb is Token-2022 — only Token-2022 mints and accounts carry extensions",
    "title": "SPL Token or Token-2022? How to Check a Mint | AutoCat",
    "desc": "The mint account's owner program tells you which token program the token uses: Tokenkeg... for SPL Token, TokenzQd... for Token-2022. Only Token-2022 has extensions.",
    "keywords": "spl token vs token-2022, how to tell token-2022, mint account owner field, Tokenkeg vs TokenzQd, token-2022 program id, check token program solana, token 2022 or spl",
    "lede": "Solana has two token programs. The original SPL Token program and the newer Token-2022 program share the same 82-byte mint layout and the same basic fields, which is why a Token-2022 mint can pass for an SPL Token one at a glance. The mint account's <i>owner</i> field decides which program it belongs to, and it decides whether the token can have extensions at all.",
    "short": [
      {
        "b": "The owner field is the answer.",
        "t": "getAccountInfo(mint).owner is TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA for SPL Token and TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb for Token-2022."
      },
      {
        "b": "Token-2022 mints can carry extensions.",
        "t": "Transfer fee, transfer hook, permanent delegate and the rest exist only on Token-2022. An SPL Token mint has only mint authority, freeze authority, supply and decimals."
      },
      {
        "b": "Token accounts match the mint.",
        "t": "A Token-2022 mint's token accounts are owned by Token-2022 too. A wallet holding both kinds needs both token accounts for the same mint, which is why some balances show split."
      }
    ],
    "blocks": [
      {
        "h": "The check",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "",
            "// result.value.owner:",
            "//   TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA  -> SPL Token",
            "//   TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb  -> Token-2022",
            "",
            "// result.value.data.parsed.info.type = 'mint'",
            "// Token-2022 mints may also show info.extensions[]"
          ]
        }
      },
      {
        "h": "What changes between the two",
        "table": {
          "head": [
            "Feature",
            "SPL Token",
            "Token-2022"
          ],
          "rows": [
            [
              "Program id",
              "TokenkegQfe...",
              "TokenzQdBNb..."
            ],
            [
              "Mint layout",
              "82 bytes",
              "82 bytes base + account-type byte + extensions"
            ],
            [
              "Extensions",
              "None",
              "Optional, per mint"
            ],
            [
              "Transfer fee / hook",
              "No",
              "Yes"
            ],
            [
              "Permanent delegate / default frozen",
              "No",
              "Yes"
            ],
            [
              "Wallet support",
              "Universal",
              "Universal, but some older tools only handle the base"
            ],
            [
              "Existing token accounts",
              "One ATA per wallet",
              "ATA owned by Token-2022; some wallets create both if confused"
            ]
          ]
        }
      },
      {
        "h": "Why a wallet sometimes shows two accounts",
        "p": [
          "A wallet asks each token program for its accounts. If the same mint has accounts under both programs — for example an old SPL Token account and a Token-2022 account the user was given — both show up, and a swap may use the wrong one. That is why a Token-2022 balance can exist and still fail to sell if the router expects the account owned by the Token-2022 program.",
          "Reading the mint's owner tells you which program to pass to a token-account lookup: getTokenAccountsByOwner with the matching program id."
        ],
        "warn": "Do not assume the ticker or the wallet page tells you the program. The owner field is the only answer that matters when a token behaves unusually, such as a fee on transfer or a frozen account."
      }
    ],
    "faq": [
      {
        "q": "How do I tell if a Solana token is Token-2022?",
        "a": "Read the mint account's owner field with getAccountInfo. TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb means Token-2022; TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA means the original SPL Token program."
      },
      {
        "q": "What is the difference between SPL Token and Token-2022?",
        "a": "SPL Token is the original program with fixed fields: mint authority, freeze authority, supply and decimals. Token-2022 keeps that base and adds optional extensions such as transfer fees, transfer hooks, permanent delegates and metadata."
      },
      {
        "q": "Can a Token-2022 mint have no extensions?",
        "a": "Yes. Many Token-2022 mints are ordinary tokens with the base fields only. The extension list is what says whether one is active, not the program id alone."
      },
      {
        "q": "Why does my Phantom show two accounts for the same token?",
        "a": "If a Token-2022 account exists for the same mint alongside an SPL Token one, the wallet may show both. Sell from the token account owned by the right program, or use a router that handles Token-2022."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-two-calls-token-accounts-both-programs.html",
        "t": "Token accounts across both programs",
        "d": "Why a wallet's accounts for one mint can sit under two programs."
      },
      {
        "h": "/qa/solana-token-2022-account-type-byte-165.html",
        "t": "The account-type byte at 165",
        "d": "How a Token-2022 account differs from the base layout."
      },
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "The token extensions program and its optional modules."
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-fee-payout-less",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Payout",
    "question": "Why does a Token-2022 token quote one price but pay out less after the transfer fee?",
    "shortQ": "A swap quote shows the gross amount the pool will send, but a Token-2022 transfer fee is withheld from the transferred amount on its way into your token account, so you receive the quote minus a fee that is min(amount × basis points ÷ 10,000, maximumFee)",
    "title": "Token-2022 Transfer Fee: Why You Receive Less | AutoCat",
    "desc": "Token-2022 transfer fees are withheld from the amount being transferred, not shown in a standard quote. You receive the gross quote minus the fee, capped per transfer.",
    "keywords": "token-2022 transfer fee less received, token-2022 fee on swap, why did I receive less token-2022, transferFeeConfig withheld, token 2022 fee bps, transfer fee deduct from amount, token-2022 swap fee",
    "lede": "You swap into a Token-2022 token, the quote says you will get 1,000 tokens, and your account shows 980. Nothing is broken: the token carries a transfer fee. Token-2022's transfer fee is taken out of the amount being transferred and held on the recipient account until the fee authority withdraws it. A pool quote, a chart and a price do not include it — the fee only exists when tokens move.",
    "short": [
      {
        "b": "The fee comes out of the transfer.",
        "t": "The token program computes fee = min(amount × basis points ÷ 10,000, maximumFee) and withholds it, so the recipient gets the rest."
      },
      {
        "b": "Quotes do not always show it.",
        "t": "A pool quote is the gross output. Unless the router adds the token's transfer fee to its calculation, the number you see is before the fee."
      },
      {
        "b": "Both directions pay it.",
        "t": "Buying the token and selling it each move it through a transfer, so the fee is charged on the way in and on the way out."
      }
    ],
    "blocks": [
      {
        "h": "The arithmetic",
        "p": [
          "The fee is set on the mint's <code>transferFeeConfig</code> extension: a rate in basis points and a per-transfer maximum in base units. For a transfer of <code>amount</code>, the fee withheld is <code>min(amount × bps ÷ 10,000, maximumFee)</code> and the recipient's available balance rises by <code>amount − fee</code>.",
          "The withheld fee sits in the recipient's token account as <code>withheld</code>, not in the fee authority's wallet. The authority collects it later. Until then, it does not count toward your spendable balance."
        ],
        "table": {
          "head": [
            "Transfer",
            "Rate and cap",
            "Received"
          ],
          "rows": [
            [
              "1,000 tokens",
              "1% (100 bps), max 5,000",
              "990"
            ],
            [
              "1,000 tokens",
              "2% (200 bps), max 5,000",
              "980"
            ],
            [
              "1,000 tokens",
              "5% (500 bps), max 10",
              "990 (fee capped at 10)"
            ],
            [
              "100,000 tokens",
              "5% (500 bps), max 500",
              "99,500 (fee capped at 500)"
            ]
          ]
        },
        "code": {
          "lines": [
            "// read the fee before a swap:",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.extensions[transferFeeConfig].state.newerTransferFee",
            "//   { epoch, maximumFee, transferFeeBasisPoints }",
            "",
            "fee = min(amount * bps / 10000, maximumFee);",
            "received = amount - fee;"
          ]
        }
      },
      {
        "h": "Why the quote differs",
        "p": [
          "An AMM computes the swap from pool reserves. Its output is the amount of token the pool is willing to release; whether the token program will take a cut afterwards is a property of the mint, not of the pool. Routers that support Token-2022 can include the fee in their estimate, but a plain quote or a chart price cannot.",
          "On a sell the same thing happens in reverse: the pool receives less than the tokens that left your account, so the quote based on gross input overstates the SOL you will get."
        ],
        "note": "Check whether the router includes transfer fees in its route plan; if the same token also has a transfer hook, the hook may add a second reason the quote differs."
      },
      {
        "h": "What to do about it",
        "ul": [
          "Read the mint's transfer fee rate and maximum before the swap; add the fee to both legs of the round trip.",
          "If transferFeeConfigAuthority is set, know that the fee can be changed at a future epoch.",
          "Judge a memecoin by its net result: a 5% fee on entry and exit is a 10% hurdle before the price moves."
        ],
        "warn": "An unexpectedly small received amount on a Token-2022 token is usually the transfer fee, not a failed swap. Check the transaction's token balance change and the mint's transferFeeConfig rather than retrying."
      }
    ],
    "faq": [
      {
        "q": "Why did I receive less of a Token-2022 token than my quote said?",
        "a": "Because the token charges a transfer fee that is withheld from the amount transferred. The quote is the gross output; your account receives the output minus min(amount × bps ÷ 10,000, maximumFee)."
      },
      {
        "q": "How is a Token-2022 transfer fee calculated?",
        "a": "Fee = min(amount × transferFeeBasisPoints ÷ 10,000, maximumFee). The fee is withheld in the recipient token account and later collected by the withdraw authority."
      },
      {
        "q": "Is the transfer fee charged when I sell too?",
        "a": "Yes. Selling moves tokens out of your account, which is a transfer, so the fee is taken again. Both the buy and the sell leg pay it."
      },
      {
        "q": "Where do the withheld tokens go?",
        "a": "They sit in the recipient token account as a withheld amount until the mint's withdraw withheld authority collects them. They do not belong to the recipient's spendable balance."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "Token-2022 transfer fee on a swap",
        "d": "How the fee takes a cut out of every swap."
      },
      {
        "h": "/errors/token-2022-transfer-fee-withheld.html",
        "t": "Token-2022 transfer fee withheld",
        "d": "Why the balance you receive is smaller than the quote."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Fee authority, cap and what a live authority can change."
      }
    ]
  },
  {
    "slug": "solana-token-2022-immutable-owner-close",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Immutable owner",
    "question": "What is an immutable owner on a Token-2022 token account, and who can close the account?",
    "shortQ": "An immutable owner is a Token-2022 account extension that locks the account's owner so it can never be reassigned — associated token accounts get it automatically — and only that owner can close the account, which requires a zero balance and returns the rent",
    "title": "Token-2022 Immutable Owner: Who Can Close the Account | AutoCat",
    "desc": "ImmutableOwner locks a Token-2022 token account's owner permanently. Only the owner can close it, once the balance is zero, and closing returns the account rent.",
    "keywords": "token-2022 immutable owner, ImmutableOwner extension, token account close token-2022, who can close token account, associated token account immutable owner, token-2022 account owner cannot change, close account rent",
    "lede": "Every token account has an owner: the wallet whose signature is needed to move its tokens. On Token-2022 an account can also carry <i>ImmutableOwner</i>, an extension that says the owner can never be changed. Associated token accounts get it automatically, because their address is derived from the owner — the extension keeps that link permanent. It also answers a practical question: who is allowed to close the account and reclaim its rent.",
    "short": [
      {
        "b": "The owner is locked.",
        "t": "ImmutableOwner prevents the account's owner field from being changed. A buyer of a wallet's token account cannot be swapped to another address."
      },
      {
        "b": "Automatic on associated token accounts.",
        "t": "An ATA for a Token-2022 mint is created with ImmutableOwner, so the account derived for your address stays yours."
      },
      {
        "b": "Only the owner can close it.",
        "t": "Closing requires the owner's signature and a zero token balance. The account's rent deposit is returned to the owner."
      }
    ],
    "blocks": [
      {
        "h": "What ImmutableOwner does",
        "p": [
          "On the base token programs an account's owner can be changed with the <code>SetAuthority</code> instruction, if the current owner signs. That is normal for ordinary token accounts. With ImmutableOwner the SetAuthority call is rejected, so the owner recorded at creation is the owner for the account's life.",
          "This matters for associated token accounts: an ATA's address is derived from the wallet and the mint, and if the account were not immutable, someone could reassign it. ImmutableOwner closes that avenue. Non-ATA token accounts can carry it too if created with the extension enabled."
        ],
        "table": {
          "head": [
            "Action",
            "Allowed with ImmutableOwner?",
            "Who can do it"
          ],
          "rows": [
            [
              "Transfer tokens out",
              "Yes",
              "Owner signing"
            ],
            [
              "Change owner",
              "No — rejected",
              "Nobody"
            ],
            [
              "Close account (balance 0)",
              "Yes",
              "Owner signing"
            ],
            [
              "Close account (balance > 0)",
              "No",
              "Nobody"
            ],
            [
              "Rent returned on close",
              "Yes",
              "To the owner"
            ]
          ]
        }
      },
      {
        "h": "Who can close the account",
        "p": [
          "Closing is an instruction the owner signs. It succeeds only when the token balance is zero (and any withheld transfer-fee amount is settled). The account's lamports and rent go back to the owner's wallet.",
          "An immobilised owner does not give any third party a right to close it. A delegate approved on the account can move tokens up to the allowance, but closing is the owner's action; a permanent delegate is the exception that can burn or move tokens — not a closer.",
          "Note the difference from an account with no ImmutableOwner: there the owner can reassign the account to another wallet, which is how some older tooling hands an account over. ImmutableOwner simply removes that option."
        ],
        "code": {
          "lines": [
            "getAccountInfo <TOKEN_ACCOUNT> { encoding: 'jsonParsed' }",
            "// info.extensions ->",
            "// { extension: 'immutableOwner' }",
            "",
            "// closing (owner signs):",
            "//   balance === 0  ->  account closed, rent to owner",
            "//   balance > 0   ->  fails"
          ]
        }
      },
      {
        "h": "Why a memecoin buyer sees it",
        "p": [
          "When you buy a Token-2022 memecoin through a wallet, the token account you receive is usually an associated token account with ImmutableOwner. It is good housekeeping, not a warning sign. The extensions that deserve a closer look before buying are the ones that change transfers: transfer fee, hook, permanent delegate, default frozen state.",
          "If you are trying to close dust accounts to reclaim rent, the same rule applies: the owner closes, balance zero first, and for Token-2022 the account must have no withheld balance left."
        ],
        "note": "Token account rent is about 0.00204 SOL per account at the standard size. Closing a handful of empty token accounts returns little, but it is the owner's call."
      }
    ],
    "faq": [
      {
        "q": "What is ImmutableOwner in Token-2022?",
        "a": "An account extension that locks the token account's owner permanently. The owner cannot be changed afterwards, and associated token accounts for Token-2022 mints have it automatically."
      },
      {
        "q": "Who can close a Token-2022 token account?",
        "a": "Only its owner, by signing a close instruction when the balance is zero. The account's rent deposit is returned to the owner."
      },
      {
        "q": "Can someone else close my token account if it has an immutable owner?",
        "a": "No. An immutable owner removes any owner reassignment, and closing requires the owner's signature. A delegate's approval allows moving tokens, not closing the account."
      },
      {
        "q": "Is ImmutableOwner a risk to a memecoin buyer?",
        "a": "No. It is the normal state of a Token-2022 associated token account. It protects the account from being reassigned. Look at transfer fee, hook and delegate extensions for actual risks."
      }
    ],
    "links": [
      {
        "h": "/glossary/associated-token-account.html",
        "t": "Associated token account",
        "d": "How an ATA is derived and why it carries an immutable owner."
      },
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "The token extensions program and its optional modules."
      },
      {
        "h": "/qa/solana-token-2022-account-type-byte-165.html",
        "t": "The account-type byte at 165",
        "d": "How a Token-2022 token account differs from the base layout."
      }
    ]
  },
  {
    "slug": "solana-token-metadata-json-metaplex-fetch",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Metadata · Metaplex",
    "question": "How do I fetch a Solana token's metadata JSON from its on-chain Metaplex account?",
    "shortQ": "Derive the Metaplex Token Metadata PDA from the mint with the seeds ['metadata', metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s, mint], fetch that account, decode the update authority, name, symbol, URI and creators, then fetch the URI to read the off-chain JSON with the logo and description",
    "title": "Fetch a Solana Token's Metadata JSON On-Chain | AutoCat",
    "desc": "Derive the Metaplex metadata PDA, decode the mint's name, symbol, URI and authorities, then fetch the URI for the off-chain JSON with logo and socials.",
    "keywords": "metaplex metadata pda, fetch token metadata json solana, get token name symbol uri, metaplex metadata account decode, metadata seeds metadata mint, spl token metadata uri, token metadata account solana",
    "lede": "Most Solana tokens keep their name, symbol and logo URI in a Metaplex Token Metadata account — a PDA of the Metaplex program derived from the mint. Reading it takes the PDA derivation, one <code>getAccountInfo</code> call and a small decode. The account itself holds the fields; the JSON at the URI holds the image and description that wallets display.",
    "short": [
      {
        "b": "The metadata account is a PDA.",
        "t": "Seeds ['metadata', metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s, mint] under the Metaplex program give the account address."
      },
      {
        "b": "It holds name, symbol, URI and authorities.",
        "t": "Decode the Borsh layout: update authority, mint, name, symbol, uri, seller fee, creators. The name field is length-prefixed and padded to 32 bytes."
      },
      {
        "b": "The URI leads to the JSON.",
        "t": "Fetch the uri (commonly an Arweave or IPFS gateway link) to get the image, description and social links. Those are off-chain and mutable."
      }
    ],
    "blocks": [
      {
        "h": "Derive and fetch the account",
        "code": {
          "lines": [
            "const METAPLEX = new PublicKey('metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s');",
            "const [metadataPda] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from('metadata'), METAPLEX.toBuffer(), mint.toBuffer()], METAPLEX);",
            "",
            "getAccountInfo <metadataPda> { encoding: 'base64' }",
            "",
            "// decode (Borsh):",
            "//   u8 key (4 = MetadataV1)",
            "//   pubkey updateAuthority",
            "//   pubkey mint",
            "//   string name   (u32 len + bytes, padded to 32)",
            "//   string symbol (u32 len + bytes, padded to 10)",
            "//   string uri    (u32 len + bytes, padded to 200)",
            "//   u16 sellerFeeBasisPoints",
            "//   Option<Vec<Creator>> creators"
          ]
        },
        "after": [
          "If the account does not exist, the token has no Metaplex metadata — wallets show it as Unknown. Some Token-2022 mints keep metadata on the mint instead, via the TokenMetadata extension."
        ]
      },
      {
        "h": "What the account tells you",
        "table": {
          "head": [
            "Field",
            "Meaning",
            "Why to check"
          ],
          "rows": [
            [
              "updateAuthority",
              "The address allowed to change the metadata",
              "A live authority can change name, symbol or logo later"
            ],
            [
              "isMutable",
              "Whether changes are still allowed",
              "False means the fields are frozen"
            ],
            [
              "name / symbol",
              "The displayed name and ticker",
              "Copies reuse these; compare the mint address"
            ],
            [
              "uri",
              "URL to the JSON with image and description",
              "Off-chain, can be changed or go offline"
            ],
            [
              "creators",
              "List with address, verified flag and share",
              "A verified creator is a signature, not an endorsement"
            ]
          ]
        }
      },
      {
        "h": "Fetching the JSON at the URI",
        "p": [
          "The URI in the account points at a JSON document, usually hosted on Arweave or IPFS. The JSON holds the image URL, description and often the social links. Because it is off-chain, anyone who controls the URI's storage can change what appears there unless the URI was written to immutable storage.",
          "A wallet showing a broken logo or a missing name usually means the metadata account is missing, the URI is dead, or the URI returns invalid JSON. It does not mean the token is a scam by itself."
        ],
        "warn": "A familiar logo in a metadata JSON proves only that someone wrote it there. Confirm the mint address against the project's own site before trusting the branding."
      }
    ],
    "faq": [
      {
        "q": "How do I find a Solana token's Metaplex metadata account?",
        "a": "Derive the PDA with seeds ['metadata', metaqbxxUerdq28cj1RbAWkYQm3ybzjb6a8bt518x1s, mint] under the Metaplex Token Metadata program. That account holds the metadata fields."
      },
      {
        "q": "What is the metadata URI?",
        "a": "The field in the metadata account that points to an off-chain JSON file with the image, description and socials. It is commonly an Arweave or IPFS link."
      },
      {
        "q": "Why is my token's name empty or Unknown in a wallet?",
        "a": "The mint has no Metaplex metadata account, the account is malformed, or the URI does not return valid JSON. The token still exists; wallets just have no name to show."
      },
      {
        "q": "Can token metadata change after launch?",
        "a": "Yes, while the metadata account is mutable and the update authority is live. Revoking the update authority makes the name, symbol and URI permanent."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "SPL token metadata update authority",
        "d": "Who can change the name, symbol or logo and how to revoke it."
      },
      {
        "h": "/qa/solana-token-metadata-missing-phantom-metaplex.html",
        "t": "Why Phantom shows a token as Unknown",
        "d": "What missing or broken Metaplex metadata looks like."
      },
      {
        "h": "/glossary/metadata-update-authority.html",
        "t": "Metadata update authority",
        "d": "What the update authority can change and when to revoke it."
      }
    ]
  },
  {
    "slug": "solana-token-2022-transfer-hook-upgradeable",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Upgradeable hook",
    "question": "A Token-2022 transfer hook program is upgradeable — why does that matter to a buyer?",
    "shortQ": "Because a transfer hook runs on every transfer and can reject it, an upgradeable hook program lets its upgrade authority change the rules after you buy — and unless the mint's transferHook authority is revoked, the hook can also be swapped for a different program, so both authorities must be checked",
    "title": "Upgradeable Transfer Hook Programs: Why It Matters | AutoCat",
    "desc": "An upgradeable transfer hook program can be changed after you buy, and a live hook authority can swap it entirely. Revoked authorities are what make a hook safe.",
    "keywords": "token-2022 transfer hook upgradeable, hook program upgrade authority, transfer hook authority change, token-2022 hook honeypot, token 2022 program authority, bpf loader upgrade authority, token-2022 hook risk",
    "lede": "A Token-2022 transfer hook is only as trustworthy as the program it calls. Two switches control what that program will be: the <i>transferHook authority</i> on the mint, which can point the mint at a different program, and the <i>upgrade authority</i> of the hook program itself, which can replace the program's code. If either is a live wallet, today's passing transfer says nothing about next week's.",
    "short": [
      {
        "b": "The hook can be swapped.",
        "t": "While the mint's transferHook authority is set, it can change the hook program id. A null authority fixes the program."
      },
      {
        "b": "The program can be upgraded.",
        "t": "If the hook program's loader has an upgrade authority, that address can change the code the hook runs — including to reject sells."
      },
      {
        "b": "Revoked on both sides is the safe shape.",
        "t": "A fixed hook program with no upgrade authority and a revoked mint hook authority means the behavior cannot change."
      }
    ],
    "blocks": [
      {
        "h": "The two authorities to read",
        "table": {
          "head": [
            "Authority",
            "Where it lives",
            "What it can change"
          ],
          "rows": [
            [
              "transferHook authority",
              "Mint's transferHook extension",
              "The hook program id the mint calls"
            ],
            [
              "Program upgrade authority",
              "The BPF loader's ProgramData account for the hook program",
              "The hook program's code"
            ],
            [
              "Program data address",
              "PDA of the loader from the program id",
              "Where the upgrade authority is stored"
            ]
          ]
        }
      },
      {
        "h": "Reading both",
        "code": {
          "lines": [
            "// 1. the mint's hook authority and program",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.extensions[transferHook].state => { authority, programId }",
            "",
            "// 2. the program's loader and upgrade authority",
            "getAccountInfo <programId> { encoding: 'jsonParsed' }",
            "//   owner should be BPFLoaderUpgradeab1e11111111111111111111111",
            "//   data points at the ProgramData address",
            "getAccountInfo <programDataAddress> { encoding: 'base64' }",
            "//   layout: u32 enum tag, u64 slot, Option<Pubkey> upgradeAuthority, ...",
            "//   upgradeAuthority === null  =>  the program is immutable"
          ]
        },
        "after": [
          "An explorer's program page usually shows the upgrade authority directly; if it says 'none' or 'immutable', the code is fixed."
        ]
      },
      {
        "h": "Why this matters for a memecoin",
        "p": [
          "A hook program can see each transfer's accounts and reject the transfer. That is legitimate for allow-lists and compliance. The same power lets an operator reject sells while allowing buys — after you have bought.",
          "If either authority is live, the hook is not a fixed rule today; it is a promise. A token with a hook and a revoked authority on both sides is behaviourally fixed, though the fixed program's logic still deserves a look."
        ],
        "warn": "A successful test sell proves only that the current hook allowed the transfer. If a live authority can change the program later, retest or follow the authority before relying on the exit."
      }
    ],
    "faq": [
      {
        "q": "What makes a Token-2022 transfer hook upgradeable?",
        "a": "Two things: the mint's transferHook authority can still change the hook program id, and the hook program's loader has an upgrade authority that can change its code. Either one can alter behaviour later."
      },
      {
        "q": "How do I check a hook program's upgrade authority?",
        "a": "Read the program account with getAccountInfo: its owner is the BPF upgradeable loader, and the ProgramData account it points to stores the upgrade authority. Null means the program is immutable."
      },
      {
        "q": "If the hook authority is revoked, is the hook safe?",
        "a": "Safer, not automatically safe. The program the mint points at could still be upgradeable by its own authority. Check both the mint authority and the program's upgrade authority."
      },
      {
        "q": "Can a transfer hook be added to a token after launch?",
        "a": "The transferHook extension must be configured when the mint is created; it cannot be added to an existing mint later. What can change later is which program it points at, while the authority is live."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-hook-check.html",
        "t": "Check for a transfer hook",
        "d": "How to read the transferHook extension on a memecoin mint."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Which extensions and authorities can block a sell."
      },
      {
        "h": "/errors/token-2022-transfer-hook-failed.html",
        "t": "Token-2022 transfer hook failed",
        "d": "What a hook rejection looks like in the transaction error."
      }
    ]
  },
  {
    "slug": "solana-token-2022-withheld-fees-collect",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Withheld fees",
    "question": "Where do Token-2022 withheld transfer fees go, and who can withdraw them?",
    "shortQ": "The fee is withheld inside each recipient token account, not sent straight to a wallet: the mint's withdrawWithheldAuthority collects it with the withdraw-withheld-tokens instruction, which moves the accumulated amount from the listed token accounts into the authority's own token account",
    "title": "Token-2022 Withheld Transfer Fees: Who Can Collect | AutoCat",
    "desc": "Token-2022 transfer fees are withheld inside recipient token accounts. Only the mint's withdrawWithheldAuthority can collect them, by listing accounts to withdraw from.",
    "keywords": "token-2022 withheld transfer fee, withdrawWithheldAuthority, withdraw withheld tokens token-2022, where do transfer fees go, token-2022 withheld amount, harvest withheld fees, transfer fee withhold account",
    "lede": "A Token-2022 transfer fee is not paid at the moment of the transfer. The token program withholds the fee inside the recipient's token account, recording it separately from the spendable balance. Someone has to collect it. That someone is the <i>withdraw withheld authority</i> named in the mint's transferFeeConfig extension, and the collection is an instruction that names the accounts to harvest.",
    "short": [
      {
        "b": "Fees sit in recipient accounts.",
        "t": "Each token account records a withheld amount beside its spendable balance. The withheld tokens belong to the withdraw authority, not to the recipient."
      },
      {
        "b": "Only the withdraw authority can collect.",
        "t": "The withdrawWithheldTokens instruction requires the authority set in the mint's transferFeeConfig; it moves withheld tokens into the authority's token account."
      },
      {
        "b": "Collection is per account.",
        "t": "The authority lists the token accounts to harvest. Fees can sit uncollected for a long time; the mint's withheldAmount field is the running total."
      }
    ],
    "blocks": [
      {
        "h": "Where the money sits",
        "p": [
          "When a transfer of 1,000 tokens at a 2% fee settles, the recipient's spendable balance rises by 980 and the recipient's token account records 20 as withheld. That withheld amount is not the recipient's to spend and cannot be closed away until it is cleared.",
          "The mint's <code>transferFeeConfig</code> extension shows <code>withheldAmount</code>, the total withheld across the mint that has not yet been collected. Each token account's own withheld amount is the part of it that the authority can harvest from that account."
        ],
        "table": {
          "head": [
            "Where to look",
            "Field",
            "What it shows"
          ],
          "rows": [
            [
              "Mint -> transferFeeConfig",
              "withdrawWithheldAuthority",
              "Who can collect"
            ],
            [
              "Mint -> transferFeeConfig",
              "withheldAmount",
              "Total withheld, uncollected"
            ],
            [
              "Recipient token account",
              "withheld amount (extension state)",
              "What can be harvested from that account"
            ],
            [
              "Authority's token account",
              "Balance",
              "What has been collected so far"
            ]
          ]
        }
      },
      {
        "h": "How collection works",
        "code": {
          "lines": [
            "// only the address named in the mint's transferFeeConfig can sign this",
            "// Token-2022 instruction: WithdrawWithheldTokensFromAccounts",
            "//   accounts: mint, destination token account (authority's),",
            "//             authority signer, [token accounts to harvest...]",
            "",
            "// reading it before and after:",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "//   withheldAmount drops as fees are collected",
            "getTokenAccountBalance <AUTHORITY_TOKEN_ACCOUNT>",
            "//   rises by the collected amount"
          ]
        }
      },
      {
        "h": "What it means for a buyer",
        "ul": [
          "The fee is gone from your spendable balance as soon as the transfer settles, whether or not the authority has collected it.",
          "A live withdrawWithheldAuthority is routine: someone has to collect the fee. The authority that can change the rate is the one to worry about.",
          "If the withdraw authority is null, withheld fees cannot be collected through the normal path; check how the mint is configured before relying on that."
        ],
        "warn": "Do not count a withheld balance as yours. A token account showing more than the spendable amount is showing the fee authority's share still sitting in it."
      }
    ],
    "faq": [
      {
        "q": "Where do Token-2022 transfer fees go?",
        "a": "They are withheld inside the recipient's token account and collected later by the withdrawWithheldAuthority named on the mint, which moves them to its own token account."
      },
      {
        "q": "Who can withdraw withheld transfer fees?",
        "a": "Only the withdrawWithheldAuthority set in the mint's transferFeeConfig extension. It signs a withdraw-withheld-tokens instruction listing the token accounts to harvest."
      },
      {
        "q": "What is withheldAmount on the mint?",
        "a": "The total of transfer fees withheld across the mint that has not yet been collected by the withdraw authority. It falls as the authority harvests accounts."
      },
      {
        "q": "Can I spend or withdraw the withheld amount in my token account?",
        "a": "No. It is recorded separately from your spendable balance and belongs to the fee authority. You can only transfer the spendable portion."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-2022-transfer-fee-extension.html",
        "t": "Token-2022 transfer fee on a swap",
        "d": "How the fee takes a cut out of every swap."
      },
      {
        "h": "/qa/solana-token-2022-transfer-fee-config-max.html",
        "t": "Token-2022 transfer fee config",
        "d": "The extension's fields, the rate and the per-transfer cap."
      },
      {
        "h": "/errors/token-2022-transfer-fee-withheld.html",
        "t": "Token-2022 transfer fee withheld",
        "d": "Why the balance you receive is smaller than the quote."
      }
    ]
  },
  {
    "slug": "solana-mint-authority-wallet-or-program",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Authority · Wallet or PDA",
    "question": "How do I check whether a token's mint authority is a plain wallet or a program address?",
    "shortQ": "Look up the authority address with getAccountInfo: if its owner is the System Program (11111111111111111111111111111111) and it is not executable, it is a plain wallet; if it is owned by another program, it is a PDA or multisig controlled by that program's logic — and a Token program owner with multisig data is an SPL multisig",
    "title": "Is the Mint Authority a Wallet or a Program Address? | AutoCat",
    "desc": "Read the account behind the mint authority: System Program owner is a plain wallet; another program's PDA or a multisig means on-chain rules, not one key.",
    "keywords": "mint authority wallet or pda, is mint authority a multisig, check pristine authority account owner, spl multisig mint authority, program derived address authority, token mint authority account type, mint authority account owner",
    "lede": "A token's mint authority is just an address. It can be a person's wallet, a program-derived address (PDA) that only a program can sign for, an SPL Token multisig account, or a smart-contract wallet. The mint account prints the address without saying which kind it is; one <code>getAccountInfo</code> on the authority address tells you who actually controls it.",
    "short": [
      {
        "b": "System Program owner = a wallet.",
        "t": "If getAccountInfo(authority).owner is the System Program at 11111111111111111111111111111111, the authority is an ordinary wallet someone holds a key for."
      },
      {
        "b": "Other program owner = program logic.",
        "t": "An address owned by the SPL Token program with multisig data is an SPL multisig; an address that is not on the ed25519 curve is a PDA a program can sign for."
      },
      {
        "b": "Null is revoked.",
        "t": "If the mint authority field is null, no one can mint and the question does not apply."
      }
    ],
    "blocks": [
      {
        "h": "Read the authority account",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.mintAuthority => '<AUTHORITY>' or null",
            "",
            "getAccountInfo <AUTHORITY> { encoding: 'jsonParsed' }",
            "// owner:",
            "//   11111111111111111111111111111111  -> plain wallet",
            "//   TokenkegQfe... / TokenzQdBNb...  -> likely an SPL multisig account",
            "//   another program's id            -> PDA or program-controlled account",
            "// executable: true                  -> the authority is a program itself",
            "",
            "// an address off the ed25519 curve (PDA) cannot sign for itself:",
            "PublicKey.isOnCurve(authority.toBuffer()) === false  =>  a program signs for it"
          ]
        }
      },
      {
        "h": "The possible owners and what they mean",
        "table": {
          "head": [
            "Authority account owner",
            "What it is",
            "Who controls the mint"
          ],
          "rows": [
            [
              "System Program",
              "Plain wallet",
              "Whoever holds that wallet's key"
            ],
            [
              "SPL Token / Token-2022 program",
              "SPL multisig account",
              "M signers of the multisig list"
            ],
            [
              "Another program's PDA",
              "Program address",
              "The program's logic, e.g. a vesting or governance program"
            ],
            [
              "Null",
              "Revoked",
              "Nobody — supply is fixed"
            ]
          ]
        }
      },
      {
        "h": "Why it changes your view of the risk",
        "p": [
          "A plain wallet mint authority is a single key: the risk is the person behind it. A multisig replaces that with several signers, so the authority cannot act alone — but it still exists, and the multisig's own threshold matters.",
          "A program PDA authority ties minting to on-chain rules but shifts trust to the program: what its upgrade authority is, what instructions it exposes, what its governance requires. Reading the owner is the start; the program or multisig behind it is the rest."
        ],
        "warn": "A multisig or PDA mint authority is not automatically safe. It means the supply is controlled by code or a group; check the program's upgrade authority or the multisig threshold and signers before trusting it."
      }
    ],
    "faq": [
      {
        "q": "How do I tell whether a Solana mint authority is a wallet?",
        "a": "Call getAccountInfo on the authority address. If its owner is the System Program and it is not executable, it is a plain wallet. Another owner means it is a multisig or program-controlled address."
      },
      {
        "q": "What is an SPL multisig mint authority?",
        "a": "An account owned by the SPL Token program whose data lists M signers and a threshold N. Mint instructions need N of those signers, not one key."
      },
      {
        "q": "What is a PDA mint authority?",
        "a": "A program-derived address: an address off the ed25519 curve that a program can sign for using its seeds. The program's own instructions and upgrade authority define who can trigger a mint."
      },
      {
        "q": "Does a multisig authority mean the supply is fixed?",
        "a": "No. It means no single key can mint; the multisig still can if its signers choose to. Only a null mintAuthority makes the supply fixed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "Check a mint authority is revoked",
        "d": "The getAccountInfo call and what null mintAuthority means."
      },
      {
        "h": "/glossary/mint-authority.html",
        "t": "Mint authority",
        "d": "What the mint authority can do and why revocation matters."
      },
      {
        "h": "/glossary/program-derived-address.html",
        "t": "Program-derived address",
        "d": "What a PDA is and why a program can sign for it."
      }
    ]
  },
  {
    "slug": "solana-token-2022-required-memo-transfer",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token-2022 · Required memo",
    "question": "What is the Token-2022 required-memo extension, and why do transfers fail without a memo?",
    "shortQ": "MemoTransfer is a Token-2022 account-level extension a token account owner can turn on: while it is enabled, every incoming transfer to that account must include a memo instruction in the same transaction or the transfer fails — it is the receiver's choice, not something the issuer can force on you",
    "title": "Token-2022 Required Memo Transfers Explained | AutoCat",
    "desc": "MemoTransfer is a Token-2022 extension an account owner enables to require a memo on incoming transfers. Without the memo instruction, transfers to that account fail.",
    "keywords": "token-2022 required memo, MemoTransfer extension, token-2022 transfer without memo failed, require incoming transfer memos, token 2022 memo instruction, memo transfer meaning, why did my transfer to token-2022 fail memo",
    "lede": "Exchanges ask for a memo with deposits because a memo is how they match a transfer to your account. Token-2022 can enforce the rule on chain. <i>MemoTransfer</i> is an extension on a token account: when its owner enables it, the token program requires that a transfer into that account be accompanied by a memo instruction in the same transaction, and rejects transfers that arrive without one.",
    "short": [
      {
        "b": "It is an account setting.",
        "t": "MemoTransfer lives on the token account, not the mint, and is turned on by the account's owner. The token issuer cannot switch it on for you."
      },
      {
        "b": "The memo must be in the same transaction.",
        "t": "A transfer into an account with required memos enabled is rejected unless the transaction also carries a memo instruction (the SPL Memo program)."
      },
      {
        "b": "The owner can turn it off.",
        "t": "The owner can disable the requirement with another instruction on the token account, which clears the restriction."
      }
    ],
    "blocks": [
      {
        "h": "What the extension looks like",
        "code": {
          "lines": [
            "getAccountInfo <TOKEN_ACCOUNT> { encoding: 'jsonParsed' }",
            "// info.extensions ->",
            "// { extension: 'memoTransfer', state: { requireIncomingTransferMemos: true } }",
            "",
            "// when enabled, an incoming transfer transaction must also contain",
            "// an instruction to the Memo program:",
            "//   MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr",
            "// with no required format on the memo itself"
          ]
        }
      },
      {
        "h": "Why a transfer fails without a memo",
        "table": {
          "head": [
            "Situation",
            "Result"
          ],
          "rows": [
            [
              "Sender sends the token with no memo instruction",
              "Transfer rejected by the token program"
            ],
            [
              "Sender includes a memo instruction in the same transaction",
              "Transfer succeeds; the memo is recorded in the transaction"
            ],
            [
              "Receiver has not enabled MemoTransfer",
              "No memo is needed; normal transfer works"
            ],
            [
              "Receiver disables the requirement",
              "Transfers without a memo work again"
            ]
          ]
        }
      },
      {
        "h": "Who uses it and why",
        "p": [
          "MemoTransfer is used by venues and compliance setups that need a reference on every deposit: a memo can carry the deposit's identifier, and because the transfer fails without it, the sender cannot forget. It is a receiver-side protection, like a lock on your own mailbox.",
          "For a regular holder it is rarely on. If your wallet enabled it by mistake, transfers into the account start failing with a custom program error from the token program — check the account's extensions and turn it off."
        ],
        "warn": "MemoTransfer is not the memo an exchange asks for on a deposit. An exchange memo is a number in a memo instruction that the exchange reads off chain; MemoTransfer is an on-chain rule that the token program enforces for that account."
      }
    ],
    "faq": [
      {
        "q": "What is the Token-2022 required-memo extension?",
        "a": "MemoTransfer is an account-level extension that makes the token program require a memo instruction in every transaction that transfers tokens into the account."
      },
      {
        "q": "Why did my transfer to a Token-2022 account fail without a memo?",
        "a": "The receiving token account has requireIncomingTransferMemos enabled. The transfer must include an instruction to the SPL Memo program in the same transaction or the token program rejects it."
      },
      {
        "q": "Can a token issuer turn on required memos for my account?",
        "a": "No. MemoTransfer is enabled by the token account's owner. The issuer can only set mint-level extensions at creation; this one belongs to the account."
      },
      {
        "q": "How do I turn required memos off?",
        "a": "The account owner sends the disable instruction for the memo transfer extension on the token account. After it clears, transfers without a memo work again."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-2022.html",
        "t": "Token-2022",
        "d": "The token extensions program and its optional modules."
      },
      {
        "h": "/qa/solana-memo-utf8-bytes-1232-limit.html",
        "t": "Memo size limits",
        "d": "How many bytes a memo can carry inside a Solana transaction."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "Which Token-2022 extensions can block or tax a transfer."
      }
    ]
  },
  {
    "slug": "solana-simulate-sell-before-buy-token",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Honeypot · Sell test",
    "question": "How do I simulate a sell on a Solana token before buying it?",
    "shortQ": "Build a sell transaction for the amount you would hold — through a router quote or the DEX SDK — and run it through simulateTransaction with sigVerify false and replaceRecentBlockhash true: if the simulation returns no error and the expected token balance change, the sell path works right now, and a tiny round trip is the final proof",
    "title": "How to Simulate a Sell Before Buying a Token | AutoCat",
    "desc": "Build a sell of the size you would hold, simulate it with simulateTransaction, and read the error and logs. Then confirm with one small round trip.",
    "keywords": "simulate sell solana token, simulateTransaction token sell, honeypot test sell, check if token can be sold, solana simulate swap before buying, jupiter quote sell token, token sell simulation",
    "lede": "A chart tells you a token can be bought. It says nothing about whether it can be sold. On Solana you can ask the chain directly: build the sell transaction you would actually send — same token, same route, same size — and run it through <code>simulateTransaction</code> without signing or paying. A clean simulation with the expected output shows the sell path is open at that moment. It is not a promise about tomorrow, which is why the test costs one tiny round trip.",
    "short": [
      {
        "b": "Simulate the size you would hold.",
        "t": "A simulation at your intended position is the size that matters: a sell that passes for 0.01% of supply can fail or empty the pool at 5%."
      },
      {
        "b": "Read err and logs.",
        "t": "simulateTransaction returns an error field and program logs. A frozen account, hook rejection or fee error names its program there."
      },
      {
        "b": "Confirm with a tiny round trip.",
        "t": "Buy a small amount, sell it immediately. It costs two fees and a little slippage and is the cheapest real proof of the exit."
      }
    ],
    "blocks": [
      {
        "h": "The simulation call",
        "code": {
          "lines": [
            "// 1. get a route to sell your would-be bag:",
            "//    a router quote from <MINT> to SOL for the expected amount",
            "//    (or build the swap with the DEX SDK)",
            "",
            "// 2. simulate it unsigned:",
            "simulateTransaction <base64 tx> {",
            "  sigVerify: false,",
            "  replaceRecentBlockhash: true,",
            "  commitment: 'confirmed'",
            "}",
            "",
            "// result.value.err === null            -> the sell would succeed now",
            "// result.value.logs                   -> programs called and any error",
            "// result.value.unitsConsumed          -> compute used"
          ]
        },
        "after": [
          "A simulation does not change state and does not prove the exit will work later: a freeze authority can act after your buy, a fee authority can raise a fee, a hook can be upgraded. Re-check if something changes.",
          "The simulated sell must reference a token account that exists and holds the amount. To test before buying, either simulate with the size you would hold right after buying and keep the test small, or start with a router quote to confirm a route exists."
        ]
      },
      {
        "h": "Reading a failed simulation",
        "table": {
          "head": [
            "Error or log",
            "What it means",
            "What to do"
          ],
          "rows": [
            [
              "Account is frozen (token program)",
              "Freeze authority or default frozen state",
              "Do not buy; the exit is blocked"
            ],
            [
              "Custom program error from an unknown program",
              "A transfer hook said no",
              "Check the hook extension and its authority"
            ],
            [
              "Fee exceeds amount / insufficient funds",
              "Transfer fee eats the proceeds",
              "Read the transferFeeConfig"
            ],
            [
              "Slippage exceeded",
              "Price moved past your limit",
              "Not a honeypot; refresh the quote"
            ],
            [
              "No route found",
              "No pool or route for a sell at that size",
              "Check the pool depth; a chart may show a price with no exit"
            ]
          ]
        }
      },
      {
        "h": "Turn it into a real test",
        "ul": [
          "Simulate first with the size you actually intend to hold, not the minimum.",
          "If it passes, buy a small amount (enough to cover fees) and sell it at once.",
          "Read the sell transaction's error if it fails — the failing program names the mechanism.",
          "Only then size up, and keep the permission list handy for later checks."
        ],
        "warn": "Do not treat a simulated sell that passed as a safety rating. It shows the exit is open now; permissions that are live can change it."
      }
    ],
    "faq": [
      {
        "q": "How do I simulate selling a token on Solana?",
        "a": "Build the sell transaction for the amount you would hold — a router quote or the DEX SDK gives one — and call simulateTransaction with sigVerify false and replaceRecentBlockhash true. Check that err is null and read the logs."
      },
      {
        "q": "Can I simulate a sell without owning the token?",
        "a": "Only if the transaction's token account exists and holds the amount: build it for a balance you already have (for example after a small test buy) and call simulateTransaction with sigVerify false. A router quote for a sell is a lighter check that a route exists, without the account."
      },
      {
        "q": "What does a simulation error mean?",
        "a": "It names the program that refused. A frozen account, a transfer hook, a fee above the amount, or a slippage limit each produce different errors; a slippage error is not a honeypot."
      },
      {
        "q": "Is a simulation enough to prove a token is not a honeypot?",
        "a": "No. It proves the sell path works at that moment for that size. A freeze authority, fee authority or upgradeable hook can change the answer later, so follow with a tiny round trip and a re-check."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-check-solana-token-honeypot.html",
        "t": "Check a token for a honeypot",
        "d": "The four mechanisms and the sell test that proves the exit."
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Simulation passes, on-chain fails",
        "d": "Why a simulation can disagree with the real transaction."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "The order of checks, finishing with a sell simulation and round trip."
      }
    ]
  },
  {
    "slug": "solana-soft-rug-vs-liquidity-pull",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Rug · Soft rug",
    "question": "What is a soft rug on Solana, and how is it different from a liquidity pull?",
    "shortQ": "A liquidity pull removes the pool's LP tokens and takes the SOL out in one move, while a soft rug leaves the pool in place and sells into it — insiders or a bundled launch exit their cheap supply on buyers, or the team quietly dumps and leaves, so the chart fades instead of snapping to zero",
    "title": "Soft Rug vs Liquidity Pull on Solana | AutoCat",
    "desc": "A liquidity pull empties the pool in one transaction; a soft rug leaves the liquidity and sells into it — insider and bundle supply exits on later buyers.",
    "keywords": "soft rug solana, soft rug vs liquidity pull, soft rug crypto meaning, memecoin slow rug, insider dump soft rug, liquidity pull definition, solana rug types, stealth rug",
    "lede": "People picture a rug pull as the pool vanishing in one transaction. On Solana that is only one mechanism. A <i>soft rug</i> is quieter: the liquidity pool stays where it is, the LP tokens stay burned, and the people who bought cheaply — deployer, insiders, the bundle — sell into the pool while newer buyers keep buying. The price falls steadily rather than dropping to zero in one block.",
    "short": [
      {
        "b": "A liquidity pull removes the pool.",
        "t": "Whoever holds the LP tokens withdraws them and takes the SOL side. One transaction, liquidity goes to near zero."
      },
      {
        "b": "A soft rug sells into the pool.",
        "t": "The liquidity stays; insiders and the launch bundle exit their cheap tokens into later buying. The price slides for hours or days."
      },
      {
        "b": "Soft rugs are harder to see.",
        "t": "The LP is burned, the authorities may be revoked, and the scanners show a clean token. The tell is in the holder balances and the sell flow."
      }
    ],
    "blocks": [
      {
        "h": "The mechanisms side by side",
        "table": {
          "head": [
            "Mechanism",
            "How it works",
            "Where to see it",
            "Detection"
          ],
          "rows": [
            [
              "Liquidity pull",
              "LP holder withdraws the pool",
              "LP balance moves to a wallet; pool reserves drop",
              "Check LP supply vs incinerator; LP held by a wallet is a risk"
            ],
            [
              "Soft rug (insider dump)",
              "Cheap insider and bundle tokens sell into buyers",
              "Top holders' balances falling; sells in the same slots",
              "Compare still-held early supply with pool depth"
            ],
            [
              "Creator exit",
              "Dev sells the launch buy and leaves",
              "Creator wallet's token balance drops to zero",
              "Track the dev wallet's balance"
            ],
            [
              "Volume fade",
              "No exit at all — buyers simply stop",
              "Volume and holder growth stall",
              "Read whether anyone new is buying"
            ]
          ]
        }
      },
      {
        "h": "Why soft rugs pass the usual checks",
        "p": [
          "A soft-rug token can have both authorities revoked, LP burned, no Token-2022 extensions and clean metadata — every contract-level check passes, because nothing in the contract is doing anything wrong. The tokens being sold are ordinary tokens owned by ordinary wallets.",
          "That is why the holder and bundle checks exist: the contract is clean but the ownership isn't. The people who exit are the ones who bought at the bottom of the curve and held a large combined share."
        ],
        "code": {
          "lines": [
            "# the soft rug shows up as a sell flow from a small set of wallets:",
            "getSignaturesForAddress <POOL> limit=200",
            "# read token balance changes per owner in each sell:",
            "#   the same 5 wallets selling in sequence",
            "#   while new buyers hold smaller, higher-priced bags",
            "",
            "# and as balances falling:",
            "getTokenAccountsByOwner <INSIDER> { mint: <MINT> }"
          ]
        }
      },
      {
        "h": "How to tell a soft rug from a normal correction",
        "ul": [
          "Who is selling: a handful of early wallets in sequence is distribution; a broad mix of recent buyers is a normal shakeout.",
          "How much they still hold: if the group's remaining share is still large, the fade has further to go.",
          "Whether the deployer's wallet sold: a creator who sold everything and stopped posting is a creator exit.",
          "Whether new buyers arrive: a correction finds buyers; a soft rug only finds the next exit."
        ],
        "warn": "Because nothing on the mint is broken, no scanner score will catch a soft rug. The risk was always in who held the supply and at what price they bought."
      }
    ],
    "faq": [
      {
        "q": "What is a soft rug pull in crypto?",
        "a": "An exit where the liquidity stays in the pool and insiders or early holders sell their cheap tokens into later buyers, so the price fades over time instead of collapsing in one transaction."
      },
      {
        "q": "How is a soft rug different from a liquidity pull?",
        "a": "A liquidity pull removes the LP tokens and the pool's SOL in one move. A soft rug leaves the pool and the burned LP in place and exits by selling tokens into it."
      },
      {
        "q": "Do scanners detect a soft rug?",
        "a": "Usually not. The mint authorities and liquidity can be clean. The evidence is in holder balances, the sell flow of early wallets and the gap between insider share and pool depth."
      },
      {
        "q": "How do I avoid a soft rug?",
        "a": "Check who holds the early supply and how much of it is still held. If a small group holds cheap tokens worth more than the pool can absorb, their exit is a soft rug waiting to happen."
      }
    ],
    "links": [
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "The different ways a rug pull happens on a token."
      },
      {
        "h": "/guides/solana-rugpull-check.html",
        "t": "Check a token for a rug",
        "d": "The five exits: liquidity, supply, freeze, blocked sells and insider dumps."
      },
      {
        "h": "/glossary/lp-burn.html",
        "t": "LP burn",
        "d": "Why a burned LP blocks one exit but not the others."
      }
    ]
  },
  {
    "slug": "solana-verify-lp-burned-incinerator",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Liquidity · LP burn",
    "question": "How do I verify that a Solana pool's LP tokens are burned at the incinerator address?",
    "shortQ": "Find the pool's LP mint, read its total supply with getTokenSupply, then read the incinerator's (1nc1nerator11111111111111111111111111111111) balance of that LP mint; if the incinerator holds 100% of the LP supply and the LP mint authority is revoked, the pool cannot be withdrawn by anyone",
    "title": "Verify LP Tokens Are Burned at the Incinerator | AutoCat",
    "desc": "Read the LP mint's total supply and the incinerator address's balance for that mint. 100% at the incinerator with no mint authority means the LP cannot be withdrawn.",
    "keywords": "verify LP burned solana, incinerator address LP, 1nc1nerator LP burn check, LP mint total supply, is pool liquidity burned, lp burn verification raydium pumpswap, burned liquidity check solana",
    "lede": "Burned liquidity is an arithmetic claim, not a badge. The pool's LP tokens represent ownership of the pool; if every LP token sits at the incinerator address <code>1nc1nerator11111111111111111111111111111111</code>, no one can redeem them and the liquidity cannot be pulled. Verifying it means reading two numbers — the LP mint's total supply and the incinerator's balance of that mint — and checking who can still mint LP.",
    "short": [
      {
        "b": "Find the pool's LP mint.",
        "t": "The pool account or its explorer page names the LP mint. That mint's supply is the pool's ownership."
      },
      {
        "b": "Compare supply with the incinerator's balance.",
        "t": "If the incinerator holds all of the LP supply, no one holds a redeemable share. 97% burned means 3% is still somewhere."
      },
      {
        "b": "Check the LP mint authority too.",
        "t": "If the LP mint still has a mint authority, new LP can be minted and the burn can be diluted. Revoked is what makes it final."
      }
    ],
    "blocks": [
      {
        "h": "The three reads",
        "code": {
          "lines": [
            "// 1. total supply of the LP mint",
            "getTokenSupply <LP_MINT>",
            "//    -> value.amount (base units), value.decimals",
            "",
            "// 2. the incinerator's balance of that LP mint",
            "getTokenAccountsByOwner 1nc1nerator11111111111111111111111111111111 \\",
            "  { mint: <LP_MINT> } jsonParsed",
            "//    -> sum uiAmount across any accounts returned",
            "",
            "// 3. is the LP mint authority revoked?",
            "getAccountInfo <LP_MINT> { encoding: 'jsonParsed' }",
            "//    -> info.mintAuthority === null  means no more LP can be minted"
          ]
        },
        "after": [
          "100% at the incinerator plus a null mintAuthority is the strongest state a pool can be in: nobody can withdraw it, and nobody can mint new ownership of it."
        ]
      },
      {
        "h": "What the numbers mean",
        "table": {
          "head": [
            "Result",
            "What it means",
            "Risk left"
          ],
          "rows": [
            [
              "Incinerator holds 100%, mint authority null",
              "LP permanently burned",
              "Only the token's other authorities (mint, freeze, hook) remain"
            ],
            [
              "Incinerator holds 87%",
              "13% is somewhere — find it",
              "That holder can withdraw 13% of the pool"
            ],
            [
              "LP held by the launchpad or a wallet",
              "Not burned",
              "Whoever holds it controls the pool"
            ],
            [
              "LP burned but mint authority live",
              "New LP can be minted",
              "A burn that can be re-minted is not final"
            ]
          ]
        }
      },
      {
        "h": "Check the pool that actually trades",
        "p": [
          "A token can have several pools. It is common for a small, irrelevant pool to have its LP burned while the pool people actually trade against is untouched. Find the pool carrying the volume — the top of the pair list, the one the launchpad created — and run the three reads on that pool's LP mint.",
          "Launchpad migrations usually burn LP at migration: pump.fun burns the PumpSwap pool's LP tokens, and Raydium LaunchLab configs burn or lock the LP tokens according to their platform config. Read the actual incinerator balance rather than trusting the platform's statement."
        ],
        "warn": "Burned LP proves only that the liquidity side cannot be pulled. A token with burned LP can still be a soft rug, have a live mint or freeze authority, or a Token-2022 hook. Check those separately."
      }
    ],
    "faq": [
      {
        "q": "What is the incinerator address on Solana?",
        "a": "1nc1nerator11111111111111111111111111111111, an address with no private key. Tokens sent there can never move again, which is why a burn is verified by reading its balance."
      },
      {
        "q": "How do I verify that a pool's LP is burned?",
        "a": "Read the LP mint's total supply, read the incinerator's balance of that LP mint, and compare. If the incinerator holds the whole supply and the LP mint authority is null, the LP is permanently burned."
      },
      {
        "q": "Is burned LP enough to prove a token is safe from a rug?",
        "a": "No. It blocks only the liquidity pull. A live mint authority, freeze authority, Token-2022 extension or insider supply can still take your exit."
      },
      {
        "q": "What if only part of the LP supply is burned?",
        "a": "Then the rest is held somewhere. Find who holds it with getTokenLargestAccounts on the LP mint; whoever holds 13% can withdraw 13% of the pool."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "How to verify a burn or a lock and what each really protects."
      },
      {
        "h": "/glossary/lp-burn.html",
        "t": "LP burn",
        "d": "What burning LP tokens does to a pool's ownership."
      },
      {
        "h": "/qa/solana-lp-mint-authority-new-liquidity.html",
        "t": "LP mint authority check",
        "d": "Whether new liquidity can still be minted after a burn."
      }
    ]
  },
  {
    "slug": "solana-copy-ticker-fake-mint-address-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Fake token · Mint address",
    "question": "A Solana token uses the same name and ticker as a real one — how do I tell which mint is real?",
    "shortQ": "Compare the mint address character by character with the one the project publishes on its own site or channels; the real token usually also shows revoked authorities, the stated supply and decimals, and the deeper, older pool, while the copy has a live update authority and a shallow pool created this week",
    "title": "Same Name, Different Mint: Spotting a Solana Copy | AutoCat",
    "desc": "The name, ticker and logo are metadata anyone can copy. The mint address is the identity: compare it with the project's own site and check the pools and authorities.",
    "keywords": "fake solana token same ticker, copy token mint address, how to tell real token from fake, solana lookalike token, counterfeit solana token, fake token same name, verify mint address",
    "lede": "On Solana a token's name, ticker and logo are data attached to a mint, and attaching them is open to anyone. A copy costs a few cents of rent and a minute of work. The mint address is the identity. If two tokens share a ticker, the real one is the mint that appears on the project's own channels, in a verified token list, or on the pool where the volume actually is.",
    "short": [
      {
        "b": "The mint address is the token.",
        "t": "Names, symbols and logos are metadata that anyone can set on any mint. Copy the mint from the project's own site, never from a chart, a reply or a DM."
      },
      {
        "b": "Copies skip the boring fields.",
        "t": "A copy often has a live metadata update authority, a rounder supply or different decimals, and a pool created days ago."
      },
      {
        "b": "The pool is the second half of the test.",
        "t": "Depth and age are expensive to fake. The real market is usually the deeper, older pool; a shallow new pool on a famous ticker is a display."
      }
    ],
    "blocks": [
      {
        "h": "The four tells on the mint",
        "table": {
          "head": [
            "Check",
            "Real token usually",
            "A copy often"
          ],
          "rows": [
            [
              "Mint address",
              "Matches the project's published mint",
              "Same name and ticker, different address"
            ],
            [
              "Mint and freeze authority",
              "Revoked, or a known program",
              "Live, held by a plain wallet"
            ],
            [
              "Decimals and supply",
              "The values the market quotes",
              "Rounder supply, copied decimals"
            ],
            [
              "Metadata update authority",
              "Revoked once branding is final",
              "Live, so the logo can follow a rebrand"
            ]
          ]
        }
      },
      {
        "h": "How the trick reaches people",
        "ul": [
          "A reply under the project's post with a link or an address.",
          "A search ad or a lookalike website that opens a swap page for the copy.",
          "A DM with a 'new pair' announcement and a chart screenshot with the address cropped out.",
          "Address poisoning: a lookalike address sent a tiny transaction so it appears in your history next time you copy."
        ],
        "code": {
          "lines": [
            "// verify a mint you were handed against the project's own source:",
            "//   1. copy the mint from the project's official site / verified list",
            "//   2. compare character by character (first 4 and last 4 at minimum)",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "//   mintAuthority, freezeAuthority, supply, decimals",
            "//   Token-2022 extensions if the owner is TokenzQd..."
          ]
        }
      },
      {
        "h": "Using the pool to confirm",
        "p": [
          "A fake token needs a market to trade in, and a market needs liquidity. That is the expensive part: a copy has to put real SOL in a pool to look convincing, and the pool's owner can take it back at any time. Real projects usually have several pools, longer history and LP arrangements they can point to.",
          "If one pool for the ticker has a hundred times the volume and a year of history and the other was created this week with a few thousand dollars, the market has already decided which mint is real."
        ],
        "warn": "If a site asks you to paste your seed phrase or to sign a message to 'verify' a token, the token is not the subject. Close the page; no legitimate token check needs your key."
      }
    ],
    "faq": [
      {
        "q": "How do I know which Solana token with the same ticker is real?",
        "a": "Compare the mint address with the one published on the project's own site or verified channels. Then check the pool: the real token usually has the deeper, older pool with more volume and history."
      },
      {
        "q": "Can someone create a token with the same name and logo as a real one?",
        "a": "Yes. Metadata is open to anyone and costs almost nothing. That is why the mint address, not the name or logo, is the identity to check."
      },
      {
        "q": "What are the signs of a copy token?",
        "a": "A different mint address from the official one, a live metadata update authority, a live mint or freeze authority, a supply or decimals that differ, and a shallow pool created recently."
      },
      {
        "q": "What is address poisoning on Solana?",
        "a": "A lookalike address sent a tiny token or transaction so it appears in your history and you copy it by mistake next time. Compare the first and last characters of any address you copy from history."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-spot-fake-solana-contract-address.html",
        "t": "Spot a fake Solana contract address",
        "d": "The four mint tells and the pool checks behind them."
      },
      {
        "h": "/glossary/address-poisoning.html",
        "t": "Address poisoning",
        "d": "How lookalike addresses get into your transaction history."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "Start from the mint address and work through the checks."
      }
    ]
  },
  {
    "slug": "solana-wash-trading-memecoin-detect",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Rug check · Wash trading",
    "question": "What is wash trading on a Solana memecoin, and how do I detect it?",
    "shortQ": "Wash trading is trading with yourself — a few linked wallets buying and selling a token back and forth to print volume, maker counts and a lively-looking chart; detect it by looking for a small set of wallets on both sides of trades, same-slot round trips, and volume that is huge against the pool or against the number of distinct owners",
    "title": "Wash Trading on Solana Memecoins: How to Detect It | AutoCat",
    "desc": "Wash trading uses a few linked wallets on both sides of trades to fake volume and makers. Spot it by wallet overlap, same-slot round trips and volume-to-liquidity ratios.",
    "keywords": "wash trading solana memecoin, detect wash trading solana, fake volume memecoin, solana volume bot, wash trading check token, solana maker buyer same wallet, volume without holders",
    "lede": "Volume is the easiest number on a chart to manufacture. A wash trader buys and sells the same token between wallets it controls — or in one wallet — to print transactions and volume without ever owning a real position. On Solana it costs only fees. The tell is not the volume number itself but who is on the other side of the trades: if the same few wallets appear as both buyer and seller, the market is a display.",
    "short": [
      {
        "b": "Wash trading is self-dealing.",
        "t": "One operator trades with itself across linked wallets. The volume is real transactions, but the demand is not."
      },
      {
        "b": "Look for the same wallets on both sides.",
        "t": "Sort recent trades by wallet: a small set appearing as both buyer and seller, often in the same slot, is the signature."
      },
      {
        "b": "Compare volume with holders and depth.",
        "t": "Volume that is huge against the pool, with few distinct owners and flat prices, is manufactured rather than a market."
      }
    ],
    "blocks": [
      {
        "h": "The tells",
        "table": {
          "head": [
            "Signal",
            "What to look for",
            "Why it indicates wash trading"
          ],
          "rows": [
            [
              "Wallet overlap",
              "The same wallets in buy and sell lists",
              "Self-dealing between controlled wallets"
            ],
            [
              "Same-slot round trips",
              "Buy and sell in one slot by the same wallet",
              "Volume bot pattern; see the same-slot round trip"
            ],
            [
              "Volume to liquidity",
              "Daily volume many times the pool's depth",
              "Turnover that would be extreme for real buyers"
            ],
            [
              "Flat price with high volume",
              "Lots of trades, price goes nowhere",
              "No net demand; the trades cancel"
            ],
            [
              "Few distinct owners",
              "Volume comes from a handful of addresses",
              "The 'crowd' is a small group"
            ],
            [
              "Maker count vs traders",
              "High maker count from a few wallets alternating",
              "Activity is manufactured"
            ]
          ]
        }
      },
      {
        "h": "Checking who is trading",
        "code": {
          "lines": [
            "# recent trades on the pool",
            "getSignaturesForAddress <POOL> limit=200",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# build two sets from token balance changes:",
            "#   buyers: owners whose balance rose in a tx",
            "#   sellers: owners whose balance fell in a tx",
            "# overlap = buyers ∩ sellers",
            "# if overlap is most of both lists -> wash trading",
            "",
            "# and check the slots: same wallet on both sides in one slot",
            "# is a round trip, not a trade"
          ]
        }
      },
      {
        "h": "Why it matters to a buyer",
        "p": [
          "Wash trading is used to make a new token look like it has interest so that a ranker or a DEX filter shows it, and so that buyers trust the chart. It does not change the holder distribution: the operator ends where it started.",
          "It also inflates the maker and buyer counts on a pair page. Read 'makers' as distinct addresses, not as distinct people, and check whether the same wallets sit on both sides."
        ],
        "warn": "High volume is not demand. If the volume comes from a few wallets trading with each other, the token has neither liquidity depth nor holders behind the number."
      }
    ],
    "faq": [
      {
        "q": "What is wash trading on a Solana memecoin?",
        "a": "Trading a token with yourself across one or more linked wallets to create fake volume, maker counts and chart activity. The trades are real; the demand is not."
      },
      {
        "q": "How do I detect wash trading on Solana?",
        "a": "Read the recent trades, list the buyer and seller owners from token balance changes, and check how much the two sets overlap. Same wallets on both sides, same-slot round trips and volume far above the pool depth are the tells."
      },
      {
        "q": "Does wash trading change a token's holders?",
        "a": "Not really. The operator buys and sells back to where it started, so the holder distribution is unchanged while volume and maker counts rise."
      },
      {
        "q": "Is high volume always wash trading?",
        "a": "No. A real active token also has high volume. The difference is the breadth of wallets: real volume comes from many distinct buyers and sellers ending with changed balances."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Trading with yourself to fake volume and activity."
      },
      {
        "h": "/guides/dexscreener-filters-for-solana.html",
        "t": "DexScreener filters for Solana",
        "d": "Which pair metrics are easy to manufacture and which are harder."
      },
      {
        "h": "/qa/solana-same-slot-buy-sell-roundtrip.html",
        "t": "Same-slot buy and sell",
        "d": "The round-trip pattern volume bots leave in the trade list."
      }
    ]
  },
  {
    "slug": "solana-volume-vs-liquidity-ratio-token",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Rug check · Volume vs depth",
    "question": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
    "shortQ": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or wash trading, and what it means for you is that your own entry and exit will move the price hard against a pool that shallow",
    "title": "Huge Volume, Tiny Pool: What It Means on Solana | AutoCat",
    "desc": "Volume counts trades, liquidity is the pool's money. Volume many times the pool's depth is churn or wash trading, and it means your own trade moves the price.",
    "keywords": "huge volume tiny pool solana, volume to liquidity ratio, volume higher than liquidity memecoin, solana pool volume fake, volume liquidity ratio meaning, token volume without liquidity, dex volume vs liquidity",
    "lede": "A pair page can show a million dollars of volume on a pool that holds thirty thousand. That is not a contradiction: volume is the total value of trades over a period, while liquidity is what sits in the pool. When volume is many times the pool's depth, the trades are cycling through the same small pot. Sometimes that is genuine churn by traders; sometimes it is wash trading or a volume bot. Either way, the number tells you the pool is shallow relative to the trading, which is what decides your exit.",
    "short": [
      {
        "b": "Volume and liquidity measure different things.",
        "t": "Volume is summed trade value over 24 hours; liquidity is the value in the pool at one moment. A small pool can produce large volume if the same money trades repeatedly."
      },
      {
        "b": "A high ratio means churn.",
        "t": "A pool trading ten times its depth in a day is either very active or being cycled. Check whether the wallets on both sides overlap."
      },
      {
        "b": "The shallow pool is your problem.",
        "t": "Whatever the cause, your trade is a large fraction of the pool, so you pay price impact on the way in and again on the way out."
      }
    ],
    "blocks": [
      {
        "h": "How to read the ratio",
        "table": {
          "head": [
            "24h volume ÷ liquidity",
            "What it suggests",
            "How to read it"
          ],
          "rows": [
            [
              "Under 1x",
              "Quiet pool or recently opened",
              "May be normal; check age"
            ],
            [
              "1x to 3x",
              "Active pool",
              "Ordinary for a busy token"
            ],
            [
              "3x to 10x",
              "High churn",
              "Check makers and wallet overlap"
            ],
            [
              "Over 10x",
              "Very likely wash trading or bots",
              "Read who is trading; treat volume as manufactured"
            ]
          ]
        },
        "after": [
          "Volume to market cap adds a second view: a token trading more than its own market cap in a day is turning over the whole supply, which usually means a small float is being cycled."
        ]
      },
      {
        "h": "Why volume can be huge with a tiny pool",
        "ul": [
          "Churn: day traders buy and sell the same SOL back and forth, producing volume without new money.",
          "Wash trading: a few linked wallets trade with each other to print volume and maker counts.",
          "Bots: arbitrage and volume bots fire many small trades in the same slots.",
          "Momentum: a genuine spike where many newcomers trade the same pool — rarer at very high ratios, but possible on launch day."
        ],
        "code": {
          "lines": [
            "# approximate price impact of a sell on a constant-product pool:",
            "#   tradeValue as a fraction f of the token side's value",
            "#   price fall  ~=  1 - 1 / (1 + f)^2",
            "",
            "// $30,000 liquidity  =>  about $15,000 per side",
            "// a $1,500 sell is f = 0.10 of the token side",
            "// price impact ~= 1 - 1/1.21 = 17%",
            "",
            "// the same $1,500 sell into $300,000 liquidity:",
            "// f = 0.01  ->  impact ~= 2%"
          ]
        }
      },
      {
        "h": "What it means for your trade",
        "p": [
          "DexScreener's liquidity figure is the pool's total value, both sides combined; the side you would sell into is roughly half of it. A big volume number does not change that: your sell lands on the same shallow pool.",
          "So read volume as activity, not as depth. Depth is the liquidity number and the pool's actual reserves; the two together tell you how much a position can be and how much it costs to leave."
        ],
        "warn": "A token that trades ten times its pool in a day with the same small set of wallets is not popular. It is being cycled, and the price chart it produces is not a market you can exit at."
      }
    ],
    "faq": [
      {
        "q": "Can a Solana token have more volume than liquidity?",
        "a": "Yes. Volume sums trades over time while liquidity is the pool's current value, so the same money trading repeatedly can produce volume many times the pool depth."
      },
      {
        "q": "What does a high volume-to-liquidity ratio mean?",
        "a": "It means the pool is turning over its whole depth many times a day. That can be real churn, but at high ratios it often means wash trading or bots, and it always means the pool is shallow relative to trading."
      },
      {
        "q": "Does high volume mean the token is safe to buy?",
        "a": "No. Volume is the easiest chart metric to manufacture. Safety comes from the authorities, LP ownership and holder distribution, and depth comes from the liquidity number."
      },
      {
        "q": "Why does my small buy move the price so much on a high-volume token?",
        "a": "Because the pool is shallow. Volume does not add depth; the price impact comes from the size of your trade relative to the pool's reserves."
      }
    ],
    "links": [
      {
        "h": "/guides/dexscreener-filters-for-solana.html",
        "t": "DexScreener filters for Solana",
        "d": "Which pair metrics are easy to fake and which are harder."
      },
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "What depth means for the size of trade a pool can absorb."
      },
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "How volume is manufactured by trading with yourself."
      }
    ]
  },
  {
    "slug": "solana-token-rug-five-exits-checklist",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Rug check · Checklist",
    "question": "What are the five ways a Solana token can rug, and how do I check each one?",
    "shortQ": "Pulled liquidity, printed supply, frozen accounts, blocked sells and insider dumps — read the LP ownership, the mint and freeze authorities, the Token-2022 extensions, the sell path and the holder distribution in that order; a clean check on one of them says nothing about the other four",
    "title": "The Five Ways a Solana Token Can Rug | AutoCat",
    "desc": "On Solana a rug has five exits: pulled liquidity, printed supply, frozen accounts, blocked sells and insider dumps. Each has its own public check on chain.",
    "keywords": "solana rug pull checklist, five ways token rugs, rug pull checks solana, how to check rug pull solana, liquidity pull mint authority freeze authority insider dump, solana rug mechanisms, token rug check list",
    "lede": "People remember a rug as one picture: the chart goes vertical, the liquidity disappears, the chat goes quiet. On chain it is closer to five different mechanisms with different fingerprints. A check that looks for only one of them is how a buyer ends up confident about the wrong thing — a burned LP with a live mint authority is still a rug waiting.",
    "short": [
      {
        "b": "Pulled liquidity.",
        "t": "The LP holder withdraws the pool. Check whether the LP is burned at the incinerator and the LP mint authority is revoked."
      },
      {
        "b": "Printed supply and frozen accounts.",
        "t": "A live mint authority can mint into the pool; a live freeze authority can lock your token account. Both should read null."
      },
      {
        "b": "Blocked sells and insider dumps.",
        "t": "Token-2022 extensions can reject a sell; cheap insider supply can be sold into you. Simulate a sell and read the holder distribution."
      }
    ],
    "blocks": [
      {
        "h": "The five mechanisms and their checks",
        "table": {
          "head": [
            "Mechanism",
            "What it does",
            "The check"
          ],
          "rows": [
            [
              "Pulled liquidity",
              "LP holder withdraws the pool's SOL",
              "LP supply vs incinerator balance; LP mint authority null; hold by wallet = risk"
            ],
            [
              "Printed supply",
              "Mint authority mints new tokens into the pool",
              "Mint account mintAuthority must be null"
            ],
            [
              "Frozen accounts",
              "Freeze authority freezes your token account so you cannot sell",
              "freezeAuthority null; check Token-2022 default account state"
            ],
            [
              "Blocked sells",
              "Token-2022 hook, high transfer fee or permanent delegate",
              "Read extensions; simulate a sell; tiny round trip"
            ],
            [
              "Insider dumps",
              "Cheap early supply sold into later buyers",
              "Holder distribution: who bought in the launch slot and still holds"
            ]
          ]
        }
      },
      {
        "h": "The order to run them",
        "code": {
          "lines": [
            "# 1. mint account: authorities and extensions",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "//   mintAuthority === null, freezeAuthority === null",
            "//   extensions: transferHook, permanentDelegate,",
            "//               defaultAccountState, transferFeeConfig, nonTransferable",
            "",
            "# 2. the pool that carries the volume:",
            "//   LP mint total supply vs incinerator balance",
            "//   LP mintAuthority === null",
            "",
            "# 3. the sell path: simulate at your size, then a tiny round trip",
            "",
            "# 4. the holders: exclude pool/burn/exchange vaults;",
            "//   group by funder and slot; sum the largest group's share"
          ]
        }
      },
      {
        "h": "Why checking one is not enough",
        "p": [
          "A professional launch can produce one clean, visible signal and four quiet risks behind it: an LP burned by the launchpad plus a live mint authority, or revoked authorities plus an insider bundle holding a third of the float.",
          "Keeping the mechanisms apart is what makes each check useful. A checklist is not a device that makes risk zero; it turns risk into numbers — how much supply can be printed, how much liquidity can leave, how much of the float sits with people who paid less than you."
        ],
        "warn": "A burned LP proves only that the pool cannot be withdrawn. It says nothing about the mint authority, the freeze authority, the Token-2022 extensions or the insider supply."
      }
    ],
    "faq": [
      {
        "q": "What are the ways a Solana token can rug?",
        "a": "Pulled liquidity, printed supply through a live mint authority, frozen accounts through a freeze authority, blocked sells through Token-2022 extensions, and insider dumps of cheap early supply."
      },
      {
        "q": "Is burned liquidity enough to make a token safe?",
        "a": "No. Burning LP only blocks a liquidity pull. The other four mechanisms are checked separately: mint authority, freeze authority, Token-2022 extensions and the holder distribution."
      },
      {
        "q": "How do I check a Solana token for a rug in one minute?",
        "a": "Open the mint: mintAuthority and freezeAuthority should be null, and Token-2022 extensions should have no hook, delegate or high fee. Read whether the LP is burned at the incinerator, simulate a sell, and look at who holds the early supply."
      },
      {
        "q": "What is an insider dump?",
        "a": "A sell of cheap tokens by the deployer, team or a launch bundle into later buyers. Nothing in the contract is broken; the loss comes from the holder distribution, so that is where to check."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-rugpull-check.html",
        "t": "Check a token for a rug",
        "d": "The five exits, the authorities and the LP, with the checks for each."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "The step-by-step order from mint address to sell test."
      },
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "What a rug pull is and the forms it takes on Solana."
      }
    ]
  },
  {
    "slug": "solana-rugcheck-good-score-still-rug",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "RugCheck · Score limits",
    "question": "Why does RugCheck show a good score on a Solana token that later rugs?",
    "shortQ": "A RugCheck score reads contract-level permissions — mint and freeze authority, LP burn or lock, Token-2022 risks — and says little about holder concentration, pool depth, insider supply or a live metadata authority, so a token can score well and still be sold into by its own cheap holders or lose its logo and name later",
    "title": "Why a Good RugCheck Score Can Still Rug | AutoCat",
    "desc": "A RugCheck score covers the contract: authorities, LP status and Token-2022 risks. It cannot see insider supply, pool depth, intent or what happens after the check.",
    "keywords": "rugcheck good score still rug, rugcheck score meaning, rugcheck reliable, why good rug score rug, rugcheck limitations, token score safe still scam, rugcheck good score rug pull",
    "lede": "A green RugCheck score is a useful first filter, not a verdict. The report is built from the mint account, the liquidity pool and the token's extension list: are the authorities revoked, is the LP burned or locked, does the token carry a risky extension. What it cannot see is who holds the supply, how cheap they bought, how deep the pool is, or what the team intends to do next.",
    "short": [
      {
        "b": "The score reads the contract.",
        "t": "Mint and freeze authority, LP burned or locked, holder concentration flags and Token-2022 risks. Those are real checks and worth running first."
      },
      {
        "b": "It cannot see intent or supply overhang.",
        "t": "A bundle holding 25% of the float across twenty wallets looks like small holders to a scanner. Their sells are a soft rug the score does not measure."
      },
      {
        "b": "A score is a snapshot.",
        "t": "Authorities and fees can change after the check if an authority is live, and metadata or socials can change at any time."
      }
    ],
    "blocks": [
      {
        "h": "What a RugCheck score covers",
        "table": {
          "head": [
            "Check",
            "Covered by the score?",
            "Why it still matters"
          ],
          "rows": [
            [
              "Mint authority revoked",
              "Yes",
              "A live authority can print supply"
            ],
            [
              "Freeze authority revoked",
              "Yes",
              "A live authority can freeze your account"
            ],
            [
              "LP burned / locked / held",
              "Yes",
              "The liquidity side"
            ],
            [
              "Token-2022 risks",
              "Most extensions",
              "Hook, delegate, fee can block or tax a sell"
            ],
            [
              "Top-holder concentration",
              "Shown as a number; flagged at a threshold",
              "The number is only as good as the clustering behind it"
            ],
            [
              "Bundle and insider supply",
              "Not really",
              "Cheap supply is the main soft-rug mechanism"
            ],
            [
              "Pool depth vs a position",
              "Partially",
              "Shallow depth makes exits expensive regardless of score"
            ],
            [
              "Metadata authority / socials",
              "Not a score input",
              "Name and logo can change after you buy"
            ]
          ]
        }
      },
      {
        "h": "Why a clean score can precede a rug",
        "ul": [
          "The team made the contract clean on purpose — revoked authorities, burned LP — and holds the supply in wallets the score cannot cluster.",
          "The score was true when it was read, then a live metadata update authority was used to rebrand, or a live fee authority raised the fee.",
          "The token has a deep-looking holder count made of many small fresh wallets funded by one address.",
          "The pool is tiny relative to the holdings: selling the insider share takes most of the liquidity, so the score's LP check passes while the exit is still bad."
        ],
        "code": {
          "lines": [
            "// the score answers: can the contract mint, freeze, pull, hook or tax?",
            "// it does not answer:",
            "//   who owns the cheap supply, and how much is still held?",
            "//   how deep is the pool compared with what those holders would sell?",
            "//   what can a live update or fee authority change later?"
          ]
        }
      },
      {
        "h": "How to use a score properly",
        "p": [
          "Use it as the first pass and read the details behind it: the authorities badges, the LP status and the extension list. Then run the three checks the score cannot replace: simulate a sell at your size, read the holder distribution after removing the pool, and trace the wallets that bought early.",
          "If the score says good and the holder check shows a cluster holding more than the pool can absorb, believe the holder check. When the two disagree, the mint account and the holder balances are the source."
        ],
        "warn": "A good score is a statement about the contract at one moment. It is not a statement about the holders, the depth or the people behind the token."
      }
    ],
    "faq": [
      {
        "q": "Is a good RugCheck score safe?",
        "a": "No. It means the contract-level checks passed: authorities revoked, LP in a good state, no risky extension. Holder concentration, insider supply, pool depth and future changes are separate."
      },
      {
        "q": "What does the RugCheck score check?",
        "a": "Mainly the mint's authorities and extensions and the liquidity pool's ownership status, plus holder concentration figures and other risk flags from public on-chain data."
      },
      {
        "q": "Why did a token with a good score dump anyway?",
        "a": "Usually insider or bundle supply sold into buyers — a soft rug. The contract was clean; the cheap tokens were held in wallets the score cannot cluster."
      },
      {
        "q": "What should I check after RugCheck?",
        "a": "Simulate a sell at your size, read the holder distribution with pools and vaults removed, and trace the funding and slot of the early buyers. Those three checks cover what the score does not."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "RugCheck danger top-holder percentage",
        "d": "What a danger concentration warning means and what it cannot prove."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "What a risk score reads and the two thirds of the check it does not."
      },
      {
        "h": "/glossary/rug-check-score.html",
        "t": "Rug check score",
        "d": "What a token risk score represents."
      }
    ]
  },
  {
    "slug": "solana-honeypot-small-sell-works-large-fails",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Honeypot · Sell size",
    "question": "My tiny test sell worked but a larger sell fails — is the token a honeypot?",
    "shortQ": "Not necessarily: on a thin pool a larger sell hits the slippage limit as price impact grows, and a Token-2022 transfer fee or a hook with per-account limits can also fail only at size — read the transaction error to see whether the failing program is the pool, the token program or a hook",
    "title": "Tiny Sell Works, Large Sell Fails: Honeypot? | AutoCat",
    "desc": "A small test sell can pass while a larger one fails from price impact, a slippage limit, a transfer fee or a hook. The failing program in the error says which.",
    "keywords": "small sell works large sell fails, honeypot test sell passed, why can't I sell big amount token, slippage exceeded large sell, token-2022 transfer fee sell fail, transfer hook limit sell, solana sell fail error",
    "lede": "A tiny round trip is the standard sell test, and it passing feels like proof. But a test sell of a few dollars can pass on a token whose real exit is blocked at size. The failure is not always a honeypot: a thin pool moves the price past your slippage limit, a transfer fee takes a bigger cut, and a transfer hook can enforce limits. The transaction error names the program that refused, and that tells you which one it is.",
    "short": [
      {
        "b": "Slippage grows with size.",
        "t": "On a constant-product pool a larger sell is a larger fraction of the reserve and moves the price further. If the limit is set below that impact, the swap fails with a slippage error."
      },
      {
        "b": "Token-2022 can bite only at size.",
        "t": "A transfer fee capped per transfer, or a hook checking the amount or the recipient, can pass a tiny test and reject a large sale."
      },
      {
        "b": "Read the error's program.",
        "t": "Slippage error from the pool or router is not a honeypot. Account-frozen, custom errors from an unknown program or fee errors are the token refusing."
      }
    ],
    "blocks": [
      {
        "h": "Reading the failed sell",
        "table": {
          "head": [
            "Error or log you see",
            "Failing program",
            "What it is"
          ],
          "rows": [
            [
              "ExceededSlippage / slippage tolerance exceeded",
              "Pool or router",
              "Price impact larger than your limit — not a honeypot"
            ],
            [
              "Account is frozen",
              "SPL Token or Token-2022",
              "Freeze authority or default frozen state"
            ],
            [
              "Custom error from an unknown program",
              "Likely a transfer hook",
              "Hook rejected the transfer"
            ],
            [
              "Fee exceeds amount / insufficient funds",
              "Token-2022",
              "Transfer fee ate the proceeds"
            ],
            [
              "Insufficient liquidity / no route",
              "Router or pool",
              "Pool too shallow to quote the size"
            ],
            [
              "InstructionError index N -> program id",
              "Whatever sits at index N",
              "Read the logs for the inner error"
            ]
          ]
        }
      },
      {
        "h": "What a transfer hook can do at size",
        "p": [
          "A Token-2022 transfer hook program sees every transfer and its accounts, including the amount in the token account change. It can be written to allow small transfers and reject large ones, to allow-list accounts, or to require conditions per token account. A tiny test sell passes; a real one is rejected by the hook's custom error.",
          "The same extension can be upgraded later if its authority is live — so even a large sell that worked today may be refused tomorrow. Read the hook extension and its authority before assuming the exit is fixed."
        ],
        "code": {
          "lines": [
            "# after a failed sell, fetch the transaction:",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "// meta.err -> InstructionError [N, { Custom: code } ]",
            "// meta.logMessages -> 'Program <ID> failed: custom program error: 0x...'",
            "",
            "# compare the failing program id with:",
            "//   your swap router / pool program -> slippage or liquidity",
            "//   Tokenkeg... / TokenzQd...       -> token program refusal",
            "//   the mint's transferHook programId -> the hook said no"
          ]
        }
      },
      {
        "h": "The right way to test at size",
        "ul": [
          "Simulate the sell for the amount you actually intend to hold, not a dust amount.",
          "Set a slippage limit that matches the pool depth, and read the quoted price impact first.",
          "If simulation fails for slippage, check the price impact arithmetic — it may simply be too large a sell for the pool.",
          "If simulation fails from the token or an unknown program, read the extensions and treat the exit as blocked."
        ],
        "warn": "A tiny test sell passing is weak evidence on a Token-2022 token or a thin pool. The sell test that matters is your real size."
      }
    ],
    "faq": [
      {
        "q": "Why does a small sell work but a large sell fail?",
        "a": "Usually price impact: a large sell moves a thin pool past the slippage limit. On Token-2022 tokens a transfer fee cap or a transfer hook that checks amounts can also reject only at size. The failing program in the error tells you which."
      },
      {
        "q": "Is a token a honeypot if my large sell fails with a slippage error?",
        "a": "No. A slippage error comes from the pool or router: the price moved more than your limit allows. A honeypot error names the token program or a hook program."
      },
      {
        "q": "Can a transfer hook limit how much I sell?",
        "a": "Yes. A hook program runs on every transfer and sees the amount and accounts; it can allow small transfers and reject large ones. Check the transferHook extension and the program it points at."
      },
      {
        "q": "How should I test a sell on a new token?",
        "a": "Simulate the sell at your intended size first, and then do a tiny round trip. Read the error of any failure by which program refused, not just the word slippage."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-check-solana-token-honeypot.html",
        "t": "Check a token for a honeypot",
        "d": "The four mechanisms and how to read a failed sell."
      },
      {
        "h": "/guides/calculate-amm-slippage-before-selling.html",
        "t": "Calculate AMM slippage before selling",
        "d": "How much price impact a sell of your size produces."
      },
      {
        "h": "/qa/solana-token-2022-transfer-hook-check.html",
        "t": "Check for a transfer hook",
        "d": "How to see whether the token calls a hook program on transfers."
      }
    ]
  },
  {
    "slug": "solana-lp-locked-who-can-unlock",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Liquidity · LP lock",
    "question": "What does 'LP locked' mean on Solana, and how do I check who can unlock it?",
    "shortQ": "LP locked means the pool's LP tokens are held by a program that releases them on a schedule instead of being burned; check what owns the LP token account — a lock program with an unlock date and no admin override is a real lock, a wallet or an admin-controlled vault is not",
    "title": "LP Locked on Solana: Who Can Unlock It? | AutoCat",
    "desc": "LP locked means a program holds the pool's LP tokens until a date. Check the holder account's owner, the unlock timestamp and whether an admin can release early.",
    "keywords": "LP locked solana meaning, who can unlock LP, solana LP lock check, liquidity lock program, lp locked badge scam, raydium lp lock, streamflow lp lock, check liquidity unlocked",
    "lede": "Burned LP is permanent: the tokens went to an address nobody controls. <i>Locked</i> LP is a promise with an expiry date — the LP tokens sit in a program that is supposed to release them later. Whether that is protection depends on three things: what program holds the tokens, when they unlock, and whether that program's admin can release them early. A badge that says LP LOCKED does not tell you any of the three.",
    "short": [
      {
        "b": "Locked means a program holds the LP.",
        "t": "The LP tokens are in an account owned by a lock program, not in a wallet and not at the incinerator. The program decides when they can move."
      },
      {
        "b": "Three things decide whether it protects.",
        "t": "The unlock date, whether the lock can be cancelled early, and who controls the lock program (an immutable program, an admin vault, or a wallet promise)."
      },
      {
        "b": "A wallet or admin vault is not a lock.",
        "t": "If the LP account's owner is a wallet, or a program whose authority can release the tokens, the liquidity can leave at any time."
      }
    ],
    "blocks": [
      {
        "h": "How to read a lock",
        "code": {
          "lines": [
            "# 1. the pool's LP mint -> who holds the LP tokens?",
            "getTokenLargestAccounts <LP_MINT>",
            "getMultipleAccounts <token accounts> jsonParsed",
            "//   read each holder token account's owner",
            "",
            "# 2. if the owner is a program: open the lock account it points at",
            "getAccountInfo <lock account or position> { encoding: 'jsonParsed' }",
            "//   unlock timestamp, vesting schedule, cancel authority, admin",
            "",
            "# 3. if the owner is a wallet or an AMM position NFT:",
            "//   a wallet-held LP can be withdrawn at will",
            "//   a position NFT (CLMM) has a range; closed or moved at will"
          ]
        }
      },
      {
        "h": "What the holder tells you about the lock",
        "table": {
          "head": [
            "LP token account owner",
            "What it means",
            "Risk"
          ],
          "rows": [
            [
              "Incinerator address",
              "Burned, permanent",
              "Lowest — nobody can withdraw"
            ],
            [
              "An immutable lock program",
              "Released on a fixed date, no early exit",
              "Low while the lock runs; scheduled at the unlock date"
            ],
            [
              "An admin-controlled lock or vault",
              "Program admin can release early",
              "Unknown — read the admin and its authority"
            ],
            [
              "A wallet (creator or team)",
              "No lock at all",
              "Full pull possible at any moment"
            ],
            [
              "A CLMM position NFT",
              "Owned by a wallet or program; range can be closed",
              "Liquidity can move when the range does"
            ]
          ]
        }
      },
      {
        "h": "What to check on the lock program",
        "ul": [
          "The unlock timestamp: if it falls inside your holding period, plan for it as a token unlock.",
          "Whether the lock has a cancel or early-withdraw instruction, and who can call it.",
          "The program's upgrade authority: an upgradeable lock program can have its rules changed.",
          "Whether the lock receipt is transferable: a transferable receipt means someone else can claim the LP at unlock."
        ],
        "warn": "A lock that expires in three days is a scheduled risk, not a safety feature. Read the date and the depth the pool will have left."
      }
    ],
    "faq": [
      {
        "q": "What does LP locked mean on Solana?",
        "a": "The pool's LP tokens are held by a lock program that releases them at a future date or on a vesting schedule, instead of being burned. The pool cannot be withdrawn until the program allows it."
      },
      {
        "q": "Who can unlock locked liquidity?",
        "a": "Whoever the lock program allows: usually the depositor at the unlock date. If the program has an admin cancel or early-withdraw instruction, that admin can release it sooner."
      },
      {
        "q": "Is LP locked as good as LP burned?",
        "a": "No. A lock is a promise with a date and a program behind it. A burn is permanent. Locks can expire, be cancelled if the program allows it, or sit in an admin-controlled vault."
      },
      {
        "q": "How do I check if a Solana pool's LP is really locked?",
        "a": "Read who owns the LP token account. If it is a program, open the lock account for the unlock date and cancel authority; if it is a wallet or a wallet-controlled vault, the liquidity is not locked in any meaningful sense."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "How to verify a burn or a lock and what each protects."
      },
      {
        "h": "/glossary/lp-burn.html",
        "t": "LP burn",
        "d": "Why a burn blocks the liquidity pull permanently."
      },
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "How pulled liquidity fits among the rug mechanisms."
      }
    ]
  },
  {
    "slug": "solana-dexscreener-liquidity-both-sides",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "DexScreener · Liquidity",
    "question": "Does the liquidity number on DexScreener count both sides of a Solana pool?",
    "shortQ": "Yes: the liquidity figure is the pool's total value, both the token side and the SOL or USDC side combined, so the side you actually sell into is roughly half of it — a $30,000 pool is about $15,000 of exit depth, not $30,000",
    "title": "Does DexScreener Liquidity Count Both Pool Sides? | AutoCat",
    "desc": "DexScreener's liquidity is the pool's total value across both sides. The side you sell into is about half, which is why price impact is bigger than it looks.",
    "keywords": "dexscreener liquidity both sides, what does liquidity mean dexscreener, pool liquidity half, is dexscreener liquidity total value, solana pair liquidity meaning, price impact from liquidity, liquidity number meaning dex",
    "lede": "The 'Liquidity' figure on a DexScreener pair is the pool's total value: the token side and the quote side (SOL or USDC) added together at the current price. That is the usual way DEX trackers display pool depth, and it is fine as long as you remember what it means: your sell lands on the quote side only, which is roughly half the number. Price impact follows from the side, not from the total.",
    "short": [
      {
        "b": "It is the total of both sides.",
        "t": "Liquidity = value of the token reserve + value of the SOL or USDC reserve. An AMM pool holds them in proportion, so each side is about half."
      },
      {
        "b": "You sell into half of it.",
        "t": "A $30,000 pool has about $15,000 of SOL on the quote side. A $1,500 sell is 10% of that side, not 5%."
      },
      {
        "b": "Price impact grows faster than linearly.",
        "t": "On a constant-product pool a sell of 10% of the quote side moves the price about 17%. Size against the side, not the total."
      }
    ],
    "blocks": [
      {
        "h": "How the number is built",
        "p": [
          "An AMM pool holds two assets with equal value at the current price. If the pool has 1,000 SOL and 50 million tokens, with SOL at some price P, the SOL side is 1,000 × P and the token side is the same value. DexScreener adds the two and prints the sum as liquidity.",
          "So the liquidity number is twice the depth of either side. Concretely, if the number is $30,000, the SOL side you sell into is about $15,000 and the token side is about $15,000."
        ],
        "table": {
          "head": [
            "Shown liquidity",
            "Quote side (about half)",
            "A $1,500 sell is",
            "Approximate price impact"
          ],
          "rows": [
            [
              "$30,000",
              "$15,000",
              "10% of the side",
              "~17%"
            ],
            [
              "$100,000",
              "$50,000",
              "3% of the side",
              "~5.7%"
            ],
            [
              "$300,000",
              "$150,000",
              "1% of the side",
              "~2%"
            ],
            [
              "$1,000,000",
              "$500,000",
              "0.3% of the side",
              "~0.6%"
            ]
          ]
        },
        "after": [
          "Approximation for a constant-product pool: impact ≈ 1 − 1 ÷ (1 + f)² where f is the trade as a fraction of the token side's value. Fees and a concentrated range change the exact number."
        ]
      },
      {
        "h": "Price impact arithmetic",
        "code": {
          "lines": [
            "// constant product pool: quote reserve Q, token reserve T",
            "// price = Q / T",
            "// sell dT tokens -> quote out = Q * dT / (T + dT)",
            "// new price = (Q - out) / (T + dT) = (Q/T) * (T/(T+dT))^2",
            "// price fall = 1 - 1 / (1 + dT/T)^2",
            "",
            "// dT/T = 0.10  -> fall = 1 - 1/1.21 = 17.4%",
            "// dT/T = 0.01  -> fall = 1 - 1/1.0201 = 2.0%"
          ]
        }
      },
      {
        "h": "Why it changes how you size a position",
        "p": [
          "The question to ask is not 'is $30,000 enough' but 'is the pool deep enough that my exit does not move the price more than I can accept'. Treat the displayed liquidity as twice the side and compute the impact of selling your size into half of it — and remember you pay impact on entry too.",
          "On a concentrated-liquidity pool the figure reflects the active range; when the price moves out of that range, the effective depth can change. On launchpad curves still on a bonding curve there is no pool and the figure may be zero or the raised SOL."
        ],
        "warn": "A pair page's liquidity is a snapshot at the current price. A pool whose value is mostly in the token side after a price fall has less quote depth than the number suggests."
      }
    ],
    "faq": [
      {
        "q": "Does DexScreener liquidity include both tokens in the pool?",
        "a": "Yes. The liquidity figure is the combined value of the token side and the quote side (SOL, USDC and so on) at the current price, which makes each side roughly half of it."
      },
      {
        "q": "How much can I sell into a pool with $30,000 liquidity?",
        "a": "The SOL side is about $15,000. A $1,500 sell is 10% of your side and moves the price roughly 17% on a constant-product pool; smaller sells cost proportionally less."
      },
      {
        "q": "Why is my sell impact bigger than liquidity suggests?",
        "a": "Because the displayed liquidity is both sides combined while your sell lands on the quote side only. Use half the number as the depth for impact estimates."
      },
      {
        "q": "Does liquidity on DexScreener mean the pool is safe?",
        "a": "No. It measures depth, not safety. Authorities, LP ownership and holder concentration are separate checks."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "What depth means for the size of trade a pool can absorb."
      },
      {
        "h": "/guides/calculate-amm-slippage-before-selling.html",
        "t": "Calculate AMM slippage before selling",
        "d": "The price-impact math for a sell of your size."
      },
      {
        "h": "/guides/dexscreener-filters-for-solana.html",
        "t": "DexScreener filters for Solana",
        "d": "How the liquidity field is used in a filter and where its meaning stops."
      }
    ]
  },
  {
    "slug": "solana-cto-community-takeover-verify",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token · CTO",
    "question": "What is a CTO (community takeover) token on Solana, and how do I verify the claim?",
    "shortQ": "A CTO is a token whose original team left or sold and a group of holders claims to have taken it over; there is no on-chain CTO status to check — verify who actually holds the remaining authorities, metadata update authority, social channels and treasury, and whether the original deployer really sold",
    "title": "CTO Tokens on Solana: How to Verify a Takeover | AutoCat",
    "desc": "A community takeover is a marketing claim, not an on-chain status. Verify who controls the authorities, metadata, socials and treasury, and what the original dev did.",
    "keywords": "CTO token solana, community takeover crypto, how to verify CTO, cto token meaning, community takeover claim, solana cto memecoin, verify community takeover token",
    "lede": "A <i>community takeover</i> (CTO) is a memecoin story: the original team left or sold, and holders say the community has taken the project over. It is a narrative, not a fact recorded on chain. Nothing in the token program marks a token as CTO; what you can check is who actually holds the remaining permissions — the mint, the metadata update authority, the social accounts, the treasury wallets — and whether the original deployer has truly exited.",
    "short": [
      {
        "b": "CTO is a story, not a status.",
        "t": "No token program field says community takeover. Anyone can claim the community runs a token; the claim is backed by who holds the keys."
      },
      {
        "b": "Check who holds the remaining powers.",
        "t": "Mint and freeze authorities, metadata update authority, the original creator wallet, and any multisig or treasury that controls funds or socials."
      },
      {
        "b": "Check the original dev really left.",
        "t": "Look at the deployer's token balance and recent transactions. A dev who kept a large share or can still change metadata has not left."
      }
    ],
    "blocks": [
      {
        "h": "What to verify",
        "table": {
          "head": [
            "Claim",
            "How to check it on chain",
            "What would confirm it"
          ],
          "rows": [
            [
              "The dev sold everything and left",
              "Deployer wallet's token balance and signature history",
              "Zero balance, no recent activity, no control of metadata"
            ],
            [
              "The community holds the supply",
              "Holder distribution after pools",
              "The largest non-pool holders are many unrelated wallets"
            ],
            [
              "The community runs the project",
              "Metadata update authority, treasury/multisig, official accounts",
              "Authorities and multisig keys held by a known community group"
            ],
            [
              "The original team handed over",
              "A transfer of the metadata update authority or treasury",
              "A signed transaction showing the handover"
            ],
            [
              "The token is 'the real one'",
              "Mint address against the credited community channels",
              "Same mint that the community itself names"
            ]
          ]
        }
      },
      {
        "h": "Reading the authorities after a CTO claim",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "//   mintAuthority, freezeAuthority -> ideally null",
            "",
            "// metadata account (Metaplex or Token-2022 metadata pointer):",
            "//   updateAuthority -> a wallet, a multisig, or null",
            "",
            "// deployer wallet: did it really sell?",
            "getTokenAccountsByOwner <DEPLOYER> { mint: <MINT> }",
            "//   zero, and no recent control of metadata => exited"
          ]
        }
      },
      {
        "h": "What a CTO does and does not change",
        "p": [
          "A takeover cannot reset the supply or recover the liquidity the original team pulled. If the dev still holds a large balance or the metadata update authority, the CTO did not take over those powers; it took over the narrative.",
          "Because anyone can create a token with the same ticker and call it a CTO, the mint address is the identity. The community's own channels are where the true CTO token's mint should be named."
        ],
        "warn": "Treat a CTO token the way you treat any other memecoin: check the authorities, the liquidity ownership and the holder distribution yourself. A takeover claim is not a substitute for those checks."
      }
    ],
    "faq": [
      {
        "q": "What is a CTO token on Solana?",
        "a": "A memecoin whose original team left or sold, with holders claiming to have taken the project over. It is a community narrative; there is no on-chain field that records a CTO."
      },
      {
        "q": "How do I verify a community takeover claim?",
        "a": "Check who holds the remaining authorities and the metadata update authority, whether the original deployer really sold and stopped controlling anything, and who operates the official accounts. Only a signed handover verifies a transfer of control."
      },
      {
        "q": "Does a CTO reset a token's supply or liquidity?",
        "a": "No. A takeover cannot change the past. The supply stays what it was, and pulled liquidity stays pulled. It only changes who speaks for the token — if they hold the keys."
      },
      {
        "q": "Can anyone claim a CTO on a token?",
        "a": "Anyone can say it. Because copies exist, verify that the mint you are looking at is the one named on the community's own channels, not a lookalike with the same ticker."
      }
    ],
    "links": [
      {
        "h": "/glossary/cto-community-takeover.html",
        "t": "CTO (community takeover)",
        "d": "What a community takeover means for a token and its holders."
      },
      {
        "h": "/guides/solana-rugpull-check.html",
        "t": "Check a token for a rug",
        "d": "What the original team's exit would need to have left behind."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "Whether the 'community' holders really are a spread of owners."
      }
    ]
  },
  {
    "slug": "solana-fake-burned-liquidity-second-pool",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Liquidity · Fake burn",
    "question": "How do projects fake burned liquidity by burning a second, tiny pool?",
    "shortQ": "A project can create a second pool for the same token, put a few dollars of liquidity in it and burn that pool's LP tokens, then point at the burn as proof — while the pool that actually carries the volume still has its LP held by a wallet or is tiny and irrelevant",
    "title": "Fake Burned Liquidity: The Second Pool Trick | AutoCat",
    "desc": "A project can burn the LP of a tiny second pool while the real trading pool's LP stays in a wallet. Verify the burn on the pool that carries the volume.",
    "keywords": "fake burned liquidity, second pool burned LP, liquidity burn trick, burned liquidity scam, lp burn fake second pool, which pool is burned, verify burn main pool solana",
    "lede": "A burned LP badge is only as good as the pool it describes. A token can have several pools: the launchpad's migrated pool, a copy on another DEX, a tiny one created later. It is common for the smallest pool to have its LP burned while the pool people actually trade against is untouched or its LP sits in a wallet. The burn is real — for a pot that holds almost nothing.",
    "short": [
      {
        "b": "A token can have several pools.",
        "t": "Whoever has the tokens can create a pool on any DEX. A project can open a second, tiny pool and burn its LP for a clean-looking badge."
      },
      {
        "b": "Check the burn on the pool that trades.",
        "t": "Find the pool with the volume, read its LP mint supply and the incinerator's balance. The tiny pool's burn tells you nothing about it."
      },
      {
        "b": "Read the LP side of the main pool.",
        "t": "If its LP is held by a wallet, the pool can still be pulled no matter how many other pools are burned."
      }
    ],
    "blocks": [
      {
        "h": "How the trick works",
        "p": [
          "The token team creates pool B on another venue with a few dollars of tokens and SOL, then burns pool B's LP tokens at the incinerator. A scanner that reads the first or smallest pool it finds reports 'LP burned'. Meanwhile pool A — the one the launchpad created, where the volume is — has its LP tokens in the team's wallet, or its LP mint authority is still live.",
          "Sometimes the trick is the reverse: the real pool is tiny and the team points to a large burn on a pool nobody trades. Either way the lesson is the same: a burn is a statement about one specific pool."
        ],
        "table": {
          "head": [
            "What you see",
            "What it might be",
            "What to check"
          ],
          "rows": [
            [
              "LP burned on a $2,000 pool",
              "A display burn",
              "Find the pool carrying the volume"
            ],
            [
              "LP burned on one of three pools",
              "The wrong pool",
              "Check the pool on the pair page's top row by liquidity"
            ],
            [
              "LP burned but LP mint authority live",
              "Burn can be diluted",
              "Read the LP mint's mintAuthority"
            ],
            [
              "LP held by a wallet on the real pool",
              "Not burned at all",
              "Read the holder of the LP mint"
            ]
          ]
        }
      },
      {
        "h": "Finding the real pool and verifying it",
        "code": {
          "lines": [
            "# 1. list the pools and pick the one with the volume / liquidity",
            "# 2. read that pool's LP mint",
            "getTokenSupply <LP_MINT>",
            "getTokenAccountsByOwner 1nc1nerator11111111111111111111111111111111 \\",
            "  { mint: <LP_MINT> } jsonParsed",
            "//   compare: is the incinerator's balance 100% of the LP supply?",
            "",
            "# 3. read the LP mint's mintAuthority",
            "getAccountInfo <LP_MINT> { encoding: 'jsonParsed' }",
            "//   null => no new LP can be minted",
            "",
            "# 4. list LP holders if not fully burned",
            "getTokenLargestAccounts <LP_MINT>"
          ]
        }
      },
      {
        "h": "Why it is a rug marker",
        "p": [
          "The burned-LP story is meant to answer the question 'can the liquidity be pulled?' A display burn answers it for a pool the operator does not need. The real pool still has the pool's SOL controlled by whoever holds its LP.",
          "The fix is procedural: never accept a burn badge without naming the pool. Read the LP of the pool you would actually trade in, and check its mint authority as well."
        ],
        "warn": "A token with a clean burn on its main pool can still be a soft rug through insider supply. The burn check answers one of the five exits only."
      }
    ],
    "faq": [
      {
        "q": "Can burned liquidity be faked on Solana?",
        "a": "The burn itself is real for the pool that was burned. The trick is burning a second, tiny pool while the pool with the volume has its LP held by a wallet or is otherwise unlocked."
      },
      {
        "q": "How do I check the right pool's LP?",
        "a": "Find the pool that carries the volume, read its LP mint's total supply and the incinerator address's balance of that LP mint. Compare the two and check the LP mint authority is null."
      },
      {
        "q": "What if a token has several pools with burned LP?",
        "a": "Then check whether the one with the actual liquidity and volume is among them. A token with three small burned pools and no real depth is a display, not a liquid market."
      },
      {
        "q": "Does LP burn on the main pool prove the token is safe?",
        "a": "No. It blocks only the liquidity pull. Mint authority, freeze authority, Token-2022 extensions and insider supply are separate checks."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "How to verify a burn and why the pool matters."
      },
      {
        "h": "/qa/solana-verify-lp-burned-incinerator.html",
        "t": "Verify LP burned at the incinerator",
        "d": "The supply-versus-incinerator arithmetic for one pool."
      },
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "What a pool is and how a token can have more than one."
      }
    ]
  },
  {
    "slug": "solana-post-migration-dump-sell-wall",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Migration · Post-migration dump",
    "question": "Why do new Solana tokens often dump right after migration, and how do I spot the sell wall?",
    "shortQ": "Everyone who bought on the curve arrives at the pool with a cost basis far below the migrated price, and the pool opens at its thinnest with only the raised SOL; the sell wall is the combined balance of the cheap early holders against that pool depth, and you spot it by listing curve buyers and comparing their holdings with the SOL in the pool",
    "title": "The Post-Migration Dump: Spotting the Sell Wall | AutoCat",
    "desc": "Migration moves cheap curve buyers into a pool that starts thin. The sell wall is the early holders' combined balance compared with the pool's SOL depth.",
    "keywords": "token dump after migration, sell wall after graduation, pump.fun dump after migration, post migration crash solana, migration sell pressure, token sell wall meaning, curve buyers sell pool",
    "lede": "Migration is the moment a launchpad coin stops selling on a curve and starts trading in a real pool. The people who bought on the curve arrive holding tokens they paid a fraction of the migrated price for, and the pool they arrive into is at its thinnest — only the SOL the curve raised. That combination is why the hour after migration is the most dangerous one for a new buyer.",
    "short": [
      {
        "b": "Every curve buyer is in profit at migration.",
        "t": "The first curve buyers paid the lowest prices. At the migrated price their tokens are worth several times what they paid, and selling is now possible."
      },
      {
        "b": "The pool opens at its thinnest.",
        "t": "The pool is seeded with the raised SOL — about 85 SOL on a standard pump.fun curve. The first sells land on the smallest depth it will ever have."
      },
      {
        "b": "The sell wall is a balance, not an order.",
        "t": "On an AMM there is no visible order book. The wall is the combined token balance of the cheap holders relative to the pool's SOL side."
      }
    ],
    "blocks": [
      {
        "h": "Where the sell pressure comes from",
        "table": {
          "head": [
            "Holder group",
            "Cost basis",
            "Likely behaviour at migration"
          ],
          "rows": [
            [
              "First 10% of the curve",
              "A fraction of the final price",
              "Take profit early; the cheapest supply is the first to sell"
            ],
            [
              "Middle of the curve",
              "Half to 70% of the final price",
              "Sell if the pool holds or the price dips"
            ],
            [
              "Last 10% of the curve",
              "Near the final price",
              "Often a loss to sell at migration; holds longer"
            ],
            [
              "Launch bundle",
              "The bottom of the curve",
              "A large overhang; its remaining balance is the wall"
            ]
          ]
        }
      },
      {
        "h": "How to spot the sell wall",
        "code": {
          "lines": [
            "# 1. list the curve buyers and what they paid",
            "#    (signatures of the curve or mint before migration)",
            "getSignaturesForAddress <CURVE or MINT> limit=1000",
            "getTransaction <SIG> ...   # token balance credits and the SOL paid",
            "",
            "# 2. how much do they still hold now?",
            "getTokenAccountsByOwner <WALLET> { mint: <MINT> }",
            "",
            "# 3. compare with the pool's SOL side",
            "getAccountInfo <POOL_VAULTS>  // SOL reserve in lamports",
            "// wall ratio = earlyHolders' tokens x price / pool SOL value"
          ]
        },
        "after": [
          "A group that bought the bottom 20% of the curve, held through migration and holds several times the pool's SOL side in tokens is the wall. If that group already sold before you look, the wall is gone."
        ]
      },
      {
        "h": "Reading the first hour",
        "ul": [
          "Curve buyers' balances falling is selling pressure; track them rather than reading the chart.",
          "A few wallets selling in sequence into new buying is distribution; the price slopes down.",
          "The pool's SOL reserve drops as sells land, which also makes every later sell move the price more.",
          "A price that holds with falling early balances means someone is absorbing — or the early holders are still waiting."
        ],
        "warn": "Buying the first minutes after a migration means buying from the cheapest holders. The post-migration dump is not a bug in the migration; it is the exit the curve holders waited for."
      }
    ],
    "faq": [
      {
        "q": "Why do Solana tokens dump after migration?",
        "a": "Curve buyers paid far less than the migrated price, and migration gives them a pool to sell into. The pool starts thin, so their selling moves the price down quickly."
      },
      {
        "q": "How do I spot a sell wall on a Solana token?",
        "a": "On an AMM there is no order book. Look at the combined balance of the cheap early holders relative to the pool's SOL side: a group holding several times the pool's depth is the wall."
      },
      {
        "q": "When is the dumping usually over?",
        "a": "There is no fixed time. It ends when the early holders who want to sell have sold — check their remaining balances rather than the clock."
      },
      {
        "q": "Is the post-migration dump the same as a soft rug?",
        "a": "It can become one. A dump by ordinary curve buyers is selling pressure; a coordinated exit by a bundled group or the deployer is closer to a soft rug."
      }
    ],
    "links": [
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "Why the hour after migration is the dangerous one."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Turning holder balances into an exit estimate."
      },
      {
        "h": "/qa/solana-pumpfun-price-jump-at-migration.html",
        "t": "Why a pump.fun token's price moves at migration",
        "d": "The opening pool price and what moves it in the first hour."
      }
    ]
  },
  {
    "slug": "solana-failed-sell-honeypot-or-slippage",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Honeypot · Error read",
    "question": "Is my failed sell a honeypot or just slippage? How do I read the transaction error?",
    "shortQ": "Open the failed transaction and find meta.err: a slippage or liquidity error from the pool or router program is price movement, not a honeypot; an error from the token program (account frozen) or from an unknown program (a transfer hook) is the token refusing the transfer",
    "title": "Honeypot or Slippage? Reading a Failed Sell Error | AutoCat",
    "desc": "Read the failed sell's error and its program: slippage comes from the pool or router, a honeypot is an error from the token program or a transfer hook.",
    "keywords": "failed sell honeypot or slippage, solana sell failed error, read transaction error solana, slippage exceeded vs honeypot, token account frozen error, transfer hook error sell, solana sell error meaning",
    "lede": "A failed sell is a message from a program that said no. Which program matters more than the word. A router or pool returning a slippage error is telling you the price moved past your limit — normal, and fixed by a better limit or a smaller size. The token program returning 'account frozen', or an unfamiliar program returning a custom error, is the token refusing the transfer: that is the honeypot case.",
    "short": [
      {
        "b": "Read meta.err first.",
        "t": "The failed transaction's meta.err has an InstructionError with an index; the logMessages around it name the program that failed and its error code."
      },
      {
        "b": "Slippage is the pool or router.",
        "t": "An error like ExceededSlippage from the router or pool program means the price moved. Not a honeypot; refresh the quote or lower your size."
      },
      {
        "b": "Token refusal is the hook or token program.",
        "t": "Account frozen from the token program, a custom error from an unknown program (a transfer hook), or a fee error from Token-2022 is the token saying no."
      }
    ],
    "blocks": [
      {
        "h": "How to read the error",
        "code": {
          "lines": [
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "// meta.err  ->  InstructionError [ index, { Custom: code } ]",
            "// meta.logMessages ->",
            "//   'Program <PROGRAM_ID> failed: custom program error: 0x1771'",
            "//   or 'Error: ...' lines from the program",
            "",
            "// map the failing instruction index to the program id",
            "// in message.instructions / message.accountKeys",
            "",
            "// compare PROGRAM_ID with the ids in the table below"
          ]
        }
      },
      {
        "h": "Which error is what",
        "table": {
          "head": [
            "Error text / program",
            "Verdict",
            "What to do"
          ],
          "rows": [
            [
              "ExceededSlippage / slippage tolerance exceeded (router or pool)",
              "Price movement",
              "Refresh quote, raise limit slightly, or sell smaller"
            ],
            [
              "Insufficient liquidity / no route (router)",
              "Depth or route",
              "Check pool depth; a chart does not prove an exit"
            ],
            [
              "Account is frozen (Tokenkeg / TokenzQd)",
              "Token refusal",
              "Freeze authority or default frozen account"
            ],
            [
              "Custom error from unknown program (transfer hook)",
              "Token refusal",
              "Read transferHook extension and program"
            ],
            [
              "Fee exceeds amount / insufficient funds (TokenzQd)",
              "Transfer fee",
              "Read transferFeeConfig rate and cap"
            ],
            [
              "Blockhash not found / expired",
              "Transaction timing",
              "Retry with a fresh blockhash"
            ],
            [
              "AccountNotFound / token account missing",
              "Wallet setup",
              "Create the token account or sell from the right wallet"
            ]
          ]
        }
      },
      {
        "h": "After you identify it",
        "p": [
          "If it is slippage, the token may still be sellable. Compute the price impact of your size against the pool's quote side (about half the liquidity number) and set a limit you can accept; if even a reasonable limit fails on a tiny size, the depth is gone.",
          "If it is the token program or a hook, the exit is blocked by a permission. Read the mint's authorities and Token-2022 extensions, and treat the position as hard to sell rather than retrying."
        ],
        "warn": "Retrying a sell after a token-program refusal will not help. And a sell that passed yesterday is not proof: a live authority can block tomorrow."
      }
    ],
    "faq": [
      {
        "q": "My sell failed on Solana — is it a honeypot?",
        "a": "Only if the error comes from the token program or a hook program. A slippage or liquidity error from the router or pool is price movement, not a honeypot."
      },
      {
        "q": "How do I read a Solana transaction error?",
        "a": "Fetch the transaction with getTransaction: meta.err shows an InstructionError index and code, and meta.logMessages names the program that failed and its custom error number."
      },
      {
        "q": "What does Account is frozen mean?",
        "a": "The mint's freeze authority froze your token account (or a default frozen account state did). You can receive but not send that token until the authority thaws it."
      },
      {
        "q": "What does a custom program error from an unknown program mean on a sell?",
        "a": "Likely a Token-2022 transfer hook rejected the transfer. Open the mint's transferHook extension and check the program id and its authority."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-check-solana-token-honeypot.html",
        "t": "Check a token for a honeypot",
        "d": "Reading a failed sell and the program it names."
      },
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "The instruction index in InstructionError",
        "d": "How to map the failing index to the program that refused."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "What to verify before a failed sell ever happens to you."
      }
    ]
  },
  {
    "slug": "solana-top-holder-is-liquidity-pool",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Pool account",
    "question": "Why is the largest holder of a Solana token often the liquidity pool?",
    "shortQ": "A holder list counts token accounts, and an AMM pool's vault is a token account that holds the pool's whole token reserve — its share is the tokens set aside for liquidity, sold only through trades, so it should be removed before you read the list as owners",
    "title": "Why the Top Holder Is Often the Liquidity Pool | AutoCat",
    "desc": "A pool's vault is a token account holding the token side of the liquidity. It looks like the largest holder but cannot sell like a holder; remove it before reading concentration.",
    "keywords": "top holder is liquidity pool, biggest holder pool vault, solana top holder pool address, why is top holder the pool, token holder list pool excluded, pool vault token account, holder list pool account",
    "lede": "Open the holders tab on a new Solana token and the largest account is often not a person at all. It is the liquidity pool's vault: the token account that holds the token side of the pool. Its balance is the liquidity that buyers and sellers trade against, not a position someone can sell. Reading the holder list without removing it makes a healthy distribution look concentrated — or hides the real whale behind the pool's shadow.",
    "short": [
      {
        "b": "A pool's vault is a token account.",
        "t": "Every AMM pool holds its token reserve in a token account owned by the pool. Holder lists list token accounts, so the vault appears at the top."
      },
      {
        "b": "Its balance is liquidity, not a position.",
        "t": "Those tokens are sold only through trades against the pool. The vault cannot wake up and sell them all in one transaction."
      },
      {
        "b": "Remove it before reading concentration.",
        "t": "Subtract the pool's token account (and any burn address) from the list, then compute the top holders' share of what remains."
      }
    ],
    "blocks": [
      {
        "h": "How to recognise the pool's account",
        "p": [
          "The pool's token vault is named on the pool page or in the pool account data — on Raydium, PumpSwap and Orca the vault is a token account owned by the pool authority. Its token account owner is a PDA, not a wallet, and its size roughly matches the token side of the pool's reserves.",
          "If the token has more than one pool, each pool has its own vault. Remove all of them, or at least the one the chart uses, before judging the float."
        ],
        "table": {
          "head": [
            "Account on the holder list",
            "Who owns it",
            "Count as a holder?"
          ],
          "rows": [
            [
              "Pool token vault",
              "Pool authority / pool PDA",
              "No — it is liquidity"
            ],
            [
              "Burn address (incinerator)",
              "Nobody (no key)",
              "No — supply removed"
            ],
            [
              "Exchange vault",
              "Exchange / custody program",
              "Note separately — customer funds"
            ],
            [
              "Vesting or lock program",
              "Program PDA",
              "Note with an unlock date"
            ],
            [
              "Wallet",
              "A person or operator",
              "Yes"
            ]
          ]
        }
      },
      {
        "h": "How big the pool share is",
        "code": {
          "lines": [
            "// read the largest token accounts for the mint",
            "getTokenLargestAccounts <MINT>",
            "// each row: address (token account), uiAmountString",
            "",
            "// map each token account to its owner",
            "getMultipleAccounts <addresses> { encoding: 'jsonParsed' }",
            "// -> value[i].data.parsed.info.owner",
            "",
            "// the pool vault is the account whose owner is the pool authority/PDA",
            "// (or whose address equals the vault shown on the pool page)"
          ]
        },
        "after": [
          "On a pump.fun migration the pool receives about 206.9 million of the 1 billion supply — a fifth of it — so the pool is commonly the top account by a wide margin."
        ]
      },
      {
        "h": "Why it matters in both directions",
        "p": [
          "If the pool is 20% of supply and you read the raw list, the token looks dangerously concentrated when the actual float may be spread across hundreds of wallets. The reverse also happens: the pool takes the top slot, and a wallet holding 8% sits second and gets less attention than it deserves.",
          "Subtracting the pool is the first correction in every honest holder analysis. It is also what RugCheck and the holder distribution guides do before computing their percentages."
        ],
        "warn": "Do not stop at the pool. An exchange vault takes the top slot for a different reason — customer funds, sellable any time — and a bundle split across wallets hides below both."
      }
    ],
    "faq": [
      {
        "q": "Why is the liquidity pool the largest holder of a Solana token?",
        "a": "Because the pool's vault is a token account holding the token side of the liquidity, and holder lists count token accounts. That balance is the pool's trading reserve, not a sellable position."
      },
      {
        "q": "Is the pool's token account a real holder?",
        "a": "No. The tokens in the pool are sold only through swaps against the pool; the vault cannot sell them in one decision. Treat it as liquidity and remove it from concentration calculations."
      },
      {
        "q": "How do I find which holder is the pool?",
        "a": "Open the pool page and read its vault address, or map the largest token accounts to their owners with getMultipleAccounts: the pool vault's owner is the pool authority PDA, not a wallet."
      },
      {
        "q": "Should I subtract the pool before checking the top-holder percentage?",
        "a": "Yes. Compute the top holders' share of the supply that remains after the pool and burn address are removed; otherwise the percentage describes the liquidity rather than the owners."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Why the pool is not a holder and how to subtract it."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "What concentration measures and why the pool is excluded."
      },
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "How a pool holds its two reserves and who controls them."
      }
    ]
  },
  {
    "slug": "solana-top10-holder-share-excluding-pools",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Top 10",
    "question": "How do I calculate a Solana token's top-10 holder share excluding pools and exchanges?",
    "shortQ": "Take the largest token accounts with getTokenLargestAccounts, map each to its owner with getMultipleAccounts, drop the pool vaults, the incinerator and exchange vaults, sum the ten largest remaining owners' balances, and divide by the supply left after the same exclusions",
    "title": "Top-10 Holder Share, Minus Pools and Exchanges | AutoCat",
    "desc": "Map the largest token accounts to owners, drop pool vaults, burn and exchange vaults, then sum the top ten owners over the remaining supply.",
    "keywords": "top ten holder percentage solana, calculate holder concentration, exclude pool from top owners, getTokenLargestAccounts owner, token top holder share, solana holder distribution percent, top ten holder check",
    "lede": "A top-10 holder percentage is only meaningful if you say what was excluded. The largest token accounts are usually the pool's vault and maybe an exchange's vault; both are not single owners. The honest calculation removes them first, then sums the ten largest real owners and measures them against the supply that remains.",
    "short": [
      {
        "b": "Start from getTokenLargestAccounts.",
        "t": "It returns the 20 largest token accounts for a mint with their balances. The top ten after exclusions fit inside that list almost always."
      },
      {
        "b": "Map accounts to owners.",
        "t": "getTokenLargestAccounts gives token account addresses, not owners. getMultipleAccounts with jsonParsed returns the owner of each."
      },
      {
        "b": "Sum owners, not accounts.",
        "t": "One wallet can have two accounts for a mint; one cluster can have ten wallets. Combine by owner and, if you can, by funder."
      }
    ],
    "blocks": [
      {
        "h": "The calculation",
        "code": {
          "lines": [
            "// 1. 20 largest token accounts",
            "getTokenLargestAccounts <MINT>",
            "// -> value[i] = { address, amount, uiAmountString }",
            "",
            "// 2. owner of each token account",
            "getMultipleAccounts <addresses> { encoding: 'jsonParsed' }",
            "// -> owner = value[i].data.parsed.info.owner",
            "",
            "// 3. drop: pool vaults, incinerator 1nc1nerator..., exchange vaults",
            "",
            "// 4. sum by owner (not by account):",
            "top10 = sum of the 10 largest remaining owners' balances",
            "float = totalSupply - poolTokens - burned - exchangeVaults",
            "share = top10 / float"
          ]
        }
      },
      {
        "h": "Reading the result",
        "table": {
          "head": [
            "Top-10 share of float",
            "What it suggests",
            "Next check"
          ],
          "rows": [
            [
              "Under 15%",
              "Broad float",
              "Check whether the top wallets are linked anyway"
            ],
            [
              "15–30%",
              "Moderately concentrated",
              "Compare the top wallets' holdings with the pool depth"
            ],
            [
              "30–50%",
              "Concentrated",
              "Trace funders; several of these may be one hand"
            ],
            [
              "Over 50%",
              "A few owners control the float",
              "Their combined sell is larger than most pools can absorb"
            ]
          ]
        }
      },
      {
        "h": "Where the number goes wrong",
        "ul": [
          "Counting the pool as a holder and calling a spread token 'concentrated'.",
          "Counting an exchange vault as one whale when it is customer funds.",
          "Summing token accounts instead of owners: one wallet with two accounts counts twice.",
          "Ignoring clusters: ten wallets of 2.5% each are one 25% position if they share a funder.",
          "Dividing by total supply instead of float after exclusions — the percentage looks smaller without telling you anything."
        ],
        "warn": "A top-10 percentage is a concentration figure, not a safety score. A 20% top ten spread across unrelated wallets is a different market from 20% held by wallets funded in one batch."
      }
    ],
    "faq": [
      {
        "q": "How do I calculate the top-10 holder percentage of a Solana token?",
        "a": "Get the largest token accounts, map them to owners, remove pool vaults, the burn address and exchange vaults, sum the ten largest remaining owners and divide by the supply left after the same exclusions."
      },
      {
        "q": "How do I get the owner of a token account?",
        "a": "getTokenLargestAccounts returns token account addresses; call getMultipleAccounts with jsonParsed on those addresses and read data.parsed.info.owner for each."
      },
      {
        "q": "Should exchange vaults be excluded from the top-10 share?",
        "a": "They are not a single owner's position, so exclude them from the top owners list but note the amount: exchange-held tokens are customer funds that can be sold at any time."
      },
      {
        "q": "Is a low top-10 percentage always safer?",
        "a": "It suggests a broader float, but only if the top wallets are unrelated. A low figure split across wallets funded by one address is still one hand."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "The exclusions and the top-five share calculation."
      },
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "RugCheck's danger top-holder percentage",
        "d": "What a concentration warning means and what it cannot prove."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "Why a few large holders decide the exit risk."
      }
    ]
  },
  {
    "slug": "solana-sybil-cluster-fake-holder-count",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Sybil cluster",
    "question": "What is a sybil cluster on Solana, and how can it fake a token's holder count?",
    "shortQ": "A sybil cluster is many wallets controlled by one operator — created free, funded in one batch from one source, and used to buy a token so the holder count looks wide while one hand controls the supply; funding cost is the weak link that exposes it",
    "title": "Sybil Clusters: Fake Holder Counts on Solana | AutoCat",
    "desc": "A sybil cluster is many wallets run by one operator. Funding them costs SOL, and the funding tree, fee settings and same-slot buys expose the cluster behind a wide holder count.",
    "keywords": "sybil cluster solana, fake holder count, one operator many wallets, wallet cluster holder count, sybil wallets token, fake holders crypto, funding tree wallets",
    "lede": "A sybil cluster is many identities run by one actor. On Solana an identity is a keypair, and keypairs are free: a script can make a hundred wallets in a second. What is not free is funding them, because each one needs SOL for token account rent and transaction fees. That cost is what makes the cluster findable, and it is how a token with hundreds of wallets can be one operator's position split into pieces.",
    "short": [
      {
        "b": "Wallets are free, funding is not.",
        "t": "Each wallet needs SOL for rent and fees before it can buy. The SOL came from somewhere, and the first funding transaction is public."
      },
      {
        "b": "Clusters fake the holder count.",
        "t": "One holder split across forty wallets becomes forty rows in the holder list, each looking small and ordinary."
      },
      {
        "b": "The combined share is the number.",
        "t": "Group the wallets by funder and timing, sum their balances, and compare the group's total with the pool depth."
      }
    ],
    "blocks": [
      {
        "h": "What a sybil cluster is used for",
        "table": {
          "head": [
            "Use",
            "What it looks like",
            "Effect on a buyer"
          ],
          "rows": [
            [
              "Fake holder distribution",
              "Many small wallets bought in the launch slot",
              "Real float is smaller than the holder list says"
            ],
            [
              "Wash trading",
              "Siblings trading with each other to print volume",
              "Volume and maker counts are manufactured"
            ],
            [
              "Airdrop and points farming",
              "Many wallets claiming or farming a campaign",
              "Mostly a cost to the project"
            ],
            [
              "Exit splitting",
              "A deployer moving tokens into fresh wallets before selling",
              "A dump hidden as many small sells"
            ]
          ]
        }
      },
      {
        "h": "How to find the cluster",
        "code": {
          "lines": [
            "# 1. for each candidate wallet, walk to its oldest transaction",
            "getSignaturesForAddress <WALLET> limit=1000",
            "getTransaction <OLDEST_SIG> ...   # the funding transfer and its source",
            "",
            "# 2. group by (funder address, funding minute)",
            "#    a group of 3+ fresh wallets funded in one batch is a cluster",
            "",
            "# 3. corroborate with behaviour:",
            "#    - same launch slot buys",
            "#    - same priority fee / compute unit limit / tip",
            "#    - similar token amounts",
            "#    - selling in the same slots",
            "",
            "# 4. sum current balances of the group = the operator's position"
          ]
        }
      },
      {
        "h": "What the cluster changes",
        "p": [
          "It changes two numbers: the real float and the number of sellers who can exit at once. If a cluster holds 25% of the supply across twenty wallets, the holder count says hundreds of people, but the supply behaves like one holder who can sell at once.",
          "Exchange hot wallets are a false lead: they fund thousands of unrelated users, so a shared exchange funder proves nothing. Look at equal amounts, same-minute timing, same-slot buys and shared fee settings instead."
        ],
        "warn": "Not every cluster is malicious: teams bundle to keep snipers out of their first buy. What a cluster guarantees is cheap supply in one hand — which is the risk to price in."
      }
    ],
    "faq": [
      {
        "q": "What is a sybil cluster on Solana?",
        "a": "Many wallets controlled by one operator, usually created in a batch and funded from one source. They are used to split supply, fake volume or farm campaigns."
      },
      {
        "q": "How can a sybil cluster fake a holder count?",
        "a": "A holder count counts wallets and token accounts. One position split across dozens of wallets creates dozens of rows that each look small, while the combined share stays with one operator."
      },
      {
        "q": "How do I find a sybil cluster behind a token?",
        "a": "Trace each holder's oldest transaction to its funder and group wallets funded in the same batch and minute. Then corroborate with the same launch slot, the same fee settings and similar token amounts."
      },
      {
        "q": "Does a shared exchange funder prove a cluster?",
        "a": "No. Exchange hot wallets fund many unrelated users. Equal round amounts within the same minute, plus shared behaviour, are the signals that survive an exchange funder."
      }
    ],
    "links": [
      {
        "h": "/glossary/sybil-cluster.html",
        "t": "Sybil cluster",
        "d": "Many identities, one actor: what a cluster changes for a token."
      },
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "Funding trees, fee fingerprints and what they prove."
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Hundreds of holders, few owners",
        "d": "Why a holder count can hide a small number of owners."
      }
    ]
  },
  {
    "slug": "solana-dust-accounts-holder-count",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Dust accounts",
    "question": "How do tiny dust token accounts inflate a Solana token's holder count?",
    "shortQ": "A holder count includes every token account with any balance, so sending a nearly worthless amount to hundreds of fresh wallets — a dust airdrop — adds hundreds of holders without adding any money; check the distribution of balances and count only wallets above a meaningful size",
    "title": "Dust Accounts and a Solana Token's Holder Count | AutoCat",
    "desc": "A dust airdrop sends tiny token amounts to many fresh wallets and inflates the holder count. Read the balance distribution and filter out accounts below a threshold.",
    "keywords": "dust accounts holder count, dust airdrop holder count fake, solana holder count inflated, tiny balances token holders, filter dust holders, holder count means, fake holder growth",
    "lede": "Holder count is a count of token accounts with a balance above zero. Zero is a low bar. A project can send a fraction of a cent worth of its token to hundreds of fresh wallets, and each one becomes a holder — the count doubles, the distribution chart looks wider, and no one actually put in any money. This is a dust airdrop, and it is one of the cheapest ways to make a token look adopted.",
    "short": [
      {
        "b": "Any balance counts as a holder.",
        "t": "A token account holding 0.0001 of a token is a holder in the count. The metric does not ask how much."
      },
      {
        "b": "Dust is cheap to send.",
        "t": "Sending tiny amounts to hundreds of fresh wallets costs only the SOL rent and fees for the accounts — far less than buying real holders."
      },
      {
        "b": "Read the balance distribution.",
        "t": "If most holders hold less than a dollar's worth, the count is padding. Count only wallets above a meaningful threshold and say what it is."
      }
    ],
    "blocks": [
      {
        "h": "What a dust airdrop looks like",
        "p": [
          "One transaction batch sends a tiny amount of the token to hundreds of fresh wallets. Those wallets have no other history, no SOL, and never traded the token. In the holder list they are a long tail of one-dollar-or-less positions that push the holder count up.",
          "The same effect comes from bots creating token accounts of zero-then-tiny balance, or from an exchange's dust sweep. The tell is in the amounts: a large share of holders have balances so small they cannot be sold for more than the fee."
        ],
        "table": {
          "head": [
            "What you see",
            "What it suggests",
            "How to check"
          ],
          "rows": [
            [
              "Holder count jumps in one day without volume",
              "Dust airdrop or distribution",
              "Read the new wallets' balances and history"
            ],
            [
              "Hundreds of wallets with < $1 of tokens",
              "Padding the count",
              "Filter a threshold and recount"
            ],
            [
              "New wallets with no SOL or trades",
              "Fresh receivers, not buyers",
              "They have no signature except receiving the dust"
            ],
            [
              "Wallets that received tokens from one sender",
              "One operator's batch",
              "Trace the sender and the amounts"
            ]
          ]
        }
      },
      {
        "h": "Recounting holders properly",
        "code": {
          "lines": [
            "# holders = token accounts for the mint with amount > 0",
            "getProgramAccounts <TOKEN PROGRAM> memcmp { mint } ",
            "// decode amount (u64 at offset 64) and owner (32 bytes at offset 32)",
            "",
            "// histogram of uiAmount:",
            "//   < 0.01% of supply  -> dust tail",
            "//   >= threshold        -> real holders",
            "",
            "// a common reporting rule: count holders whose balance",
            "// is worth more than a few dollars at the current price,",
            "// and state the threshold with the number"
          ]
        }
      },
      {
        "h": "Why it matters",
        "p": [
          "Holder growth is often quoted as adoption. Dust airdrops and fresh wallets make the count grow while the float stays in a handful of hands. A token with two thousand holders of which 1,800 hold less than a dollar has the same ownership as one with two hundred.",
          "The same filter also removes the dust from the top-holder percentage denominator question: decide whether you are measuring against total supply or against balances above a minimum, and keep the choice consistent."
        ],
        "warn": "Do not confuse dust accounts with a wide float. The number to trust is the share held by the largest owners after pool, burn and dust are removed."
      }
    ],
    "faq": [
      {
        "q": "How do dust accounts inflate a token's holder count?",
        "a": "A holder count includes any token account with a non-zero balance. Sending tiny amounts to many fresh wallets adds holders without adding value or real buyers."
      },
      {
        "q": "How do I filter dust holders on Solana?",
        "a": "Pull the token accounts for the mint with getProgramAccounts, decode the amounts, and count only wallets above a chosen dollar or percentage-of-supply threshold. State the threshold with the count."
      },
      {
        "q": "Is a rising holder count a bullish signal?",
        "a": "Not by itself. Check whether the new wallets hold meaningful amounts and whether they bought or received dust. A count growing through tiny wallets is padding."
      },
      {
        "q": "What is a dust airdrop?",
        "a": "Sending a tiny amount of a token to many wallets, usually fresh ones, so each becomes a holder. It is cheap and inflates the holder count and distribution chart."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to turn the raw list into an honest distribution."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "Why the number of holders is not the concentration."
      },
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How airdropped tokens are used to look like adoption."
      }
    ]
  },
  {
    "slug": "solana-holder-list-whale-or-exchange-vault",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Exchange vault",
    "question": "Is the biggest wallet on a Solana token's holder list a whale or an exchange vault?",
    "shortQ": "Check the owning address: an exchange vault is a token account owned by an exchange's custody wallet or program, labelled on explorers and sitting behind huge, constant inflows and outflows — it is pooled customer funds that can be sold at any time, not one person's position",
    "title": "Whale or Exchange Vault? Reading the Holder List | AutoCat",
    "desc": "An exchange vault is owned by the exchange's custody wallet and shows constant batch transfers. It holds customer funds, not one whale's position, but they are still sellable.",
    "keywords": "exchange vault holder list, whale or exchange wallet, biggest holder exchange, solana exchange vault token account, is top holder a whale, exchange hot wallet token account, holder list exchange",
    "lede": "The second-largest token account is sometimes an exchange. The token account is owned by the exchange's custody wallet or a deposit program, and its balance is the total of every customer's deposits of that token. It looks like one enormous whale, but it is a queue of withdrawals: sellable by many people at any time, not a single decision. Telling the two apart changes how you read the concentration.",
    "short": [
      {
        "b": "Read the owning address.",
        "t": "An exchange vault's owner is the exchange's custody wallet or a program PDA. Its address history is a high-volume stream of transfers in and out."
      },
      {
        "b": "Explorers often label it.",
        "t": "Solscan and similar explorers tag known exchange wallets. An unlabelled wallet with tens of thousands of transactions is worth checking too."
      },
      {
        "b": "It is not a whale, but it is sell pressure.",
        "t": "The tokens are customer funds available to sell whenever each customer chooses — many exits rather than one."
      }
    ],
    "blocks": [
      {
        "h": "Telling them apart",
        "table": {
          "head": [
            "Feature",
            "Whale wallet",
            "Exchange vault"
          ],
          "rows": [
            [
              "Owner activity",
              "Modest, irregular history",
              "Thousands of transfers, constant in and out"
            ],
            [
              "Labels",
              "Usually unlabelled",
              "Often labelled as an exchange on explorers"
            ],
            [
              "Transfer pattern",
              "A few buys, a few sells",
              "Batch deposits and withdrawals, many counterparties"
            ],
            [
              "Solana-side owner",
              "System Program wallet",
              "Exchange custody wallet or program PDA"
            ],
            [
              "What the balance means",
              "One person's position",
              "Sum of many customers' deposits"
            ]
          ]
        }
      },
      {
        "h": "How to check",
        "code": {
          "lines": [
            "# map the token account to its owner",
            "getMultipleAccounts <TOKEN_ACCOUNTS> { encoding: 'jsonParsed' }",
            "// -> owner = info.owner",
            "",
            "# then look at the owner address:",
            "getSignaturesForAddress <OWNER> limit=100",
            "// many transactions per minute, many counterparties => exchange",
            "# and read its account:",
            "getAccountInfo <OWNER>",
            "// owner = program id -> a custody program; labels on an explorer help"
          ]
        }
      },
      {
        "h": "What to do with an exchange vault",
        "p": [
          "Exclude the vault from the top-owner concentration list, because it is not one owner, but note it separately: tokens on an exchange are customer funds that can be sold at any moment. A token whose exchange-held share is large has real sell pressure queued behind it.",
          "The reverse error is calling it a whale and assuming one person will decide to dump. The sells come in small pieces from many customers, which is usually less violent than one whale exiting."
        ],
        "warn": "In both cases the tokens can leave. The distinction changes the shape of the risk, not the fact that the balance is sellable supply."
      }
    ],
    "faq": [
      {
        "q": "How do I know if the biggest holder is an exchange?",
        "a": "Map the token account to its owner and read the owner's history: an exchange wallet has thousands of constant transfers and is often labelled by explorers. Its account may also be owned by a custody program."
      },
      {
        "q": "Is an exchange vault dangerous for the token?",
        "a": "Not in the way a single whale is: it is many customers' funds sold in pieces. But the tokens can be sold at any time, so it is real sell pressure and should be noted separately from owner concentration."
      },
      {
        "q": "Should I count an exchange vault as a holder?",
        "a": "Exclude it from the top-owner list because it is not one person's position, and report it separately with the amount. Its tokens are sellable supply."
      },
      {
        "q": "Why does the same exchange wallet hold many tokens?",
        "a": "Exchange custody wallets hold deposits for every token they list. A single exchange wallet can be the largest holder of hundreds of different tokens."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How exchange vaults fit into the exclusions."
      },
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "What large-wallet flows mean for a token's market."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "Why concentration measures exclude the pool and exchanges."
      }
    ]
  },
  {
    "slug": "solana-holder-count-rising-price-falling",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Count vs price",
    "question": "Why is a Solana token's holder count growing while its price keeps falling?",
    "shortQ": "A rising holder count with a falling price usually means small new buyers are catching a downtrend, dust airdrops or fresh wallets are padding the count, or early holders are distributing to many small wallets — the count alone is not demand, so read the average balance and who is selling",
    "title": "Holder Count Rising While Price Falls | AutoCat",
    "desc": "A growing holder count can be dip buyers, dust airdrops or distribution to fresh wallets. Read average balance and seller identity rather than the count.",
    "keywords": "holder count rising price falling, holders up price down, solana holder count growing, price drop holders increasing, is holder growth bullish, holder count rising meme coin, distribution to new wallets",
    "lede": "Holder count and price often move in opposite directions, and the count is the worse of the two signals. While the price falls, small buyers can step in, a project can dust fresh wallets to pad the count, and early holders can distribute into the buying in many small wallets. Each of those raises the count; only one of them is real demand.",
    "short": [
      {
        "b": "The count is addresses, not conviction.",
        "t": "Every new wallet with any balance is one more holder, regardless of how much it bought or why."
      },
      {
        "b": "Read the average balance.",
        "t": "If the average holding is shrinking while the count grows, the float is dispersing into tiny amounts — often distribution or dust."
      },
      {
        "b": "Check who is selling.",
        "t": "If the early wallets' balances are falling while new tiny wallets appear, the rise in count is the exit of the cheap supply."
      }
    ],
    "blocks": [
      {
        "h": "The common explanations",
        "table": {
          "head": [
            "Explanation",
            "What the data shows",
            "What it means"
          ],
          "rows": [
            [
              "Dip buyers",
              "New wallets buying small amounts, average balance falls",
              "Weak hands stepping in, not support"
            ],
            [
              "Dust airdrop",
              "Count jumps without volume or buys",
              "Padding the holder metric"
            ],
            [
              "Distribution",
              "Early wallets' balances fall; many new tiny holders",
              "The cheap supply is being sold to the crowd"
            ],
            [
              "New token accounts from bots",
              "Accounts appear with no meaningful balance",
              "Metric noise"
            ],
            [
              "Exchange deposits",
              "Tokens move into exchange vaults, count changes",
              "Holders preparing to sell"
            ]
          ]
        }
      },
      {
        "h": "How to check which it is",
        "code": {
          "lines": [
            "# compare two snapshots of the holder list:",
            "#   average balance = total supply held by non-pool wallets / count",
            "#   median balance (more honest than the average for a dust tail)",
            "",
            "# then look at the biggest early holders:",
            "getTokenAccountsByOwner <EARLY_WALLET> { mint: <MINT> }",
            "#   are their balances falling while the count rises?"
          ]
        }
      },
      {
        "h": "What would be a better sign",
        "p": [
          "Holder growth with a rising average balance and steady early-wallet balances means real buyers adding meaningful positions. Holder growth with a falling average balance and falling early-wallet balances is distribution.",
          "For a memecoin after a big run, a growing holder count while the price falls is often the exit of the cheap supply to late buyers — the soft-rug shape rather than accumulation."
        ],
        "warn": "Holder count is the most flattering metric a project can manufacture. It should never be read without the balance distribution and the early holders' balances."
      }
    ],
    "faq": [
      {
        "q": "Is a rising holder count good if the price is falling?",
        "a": "Not necessarily. The count can rise from dip buyers, dust airdrops or early holders distributing to many small wallets. Check the average balance and whether early wallets are selling."
      },
      {
        "q": "How do I tell real accumulation from distribution?",
        "a": "Look at the average or median balance and at the early holders' balances. Accumulation raises the average; distribution lowers it while early wallets shrink."
      },
      {
        "q": "Can holder count be faked on Solana?",
        "a": "Yes, cheaply. A dust airdrop to fresh wallets adds holders without adding value, and the wallets cost only account rent."
      },
      {
        "q": "What does a falling average holding mean?",
        "a": "The float is spreading into smaller pieces. Combined with falling early-wallet balances, it usually means the cheap supply is being sold to many small buyers."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Why the count misleads and what to read instead."
      },
      {
        "h": "/qa/solana-dust-accounts-holder-count.html",
        "t": "Dust accounts and the holder count",
        "d": "How tiny balances inflate the count."
      },
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "Concentration and distribution in a token's supply."
      }
    ]
  },
  {
    "slug": "solana-insider-share-before-migration",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Insider share",
    "question": "How do I estimate the insider share of a launchpad token before it migrates?",
    "shortQ": "While the coin is still on the curve, list the wallets that bought in the launch slot or in the first few percent of the curve, add the deployer's launch buy and any wallets they funded, and divide that combined balance by the total supply — that is the cheap supply waiting for the migrated pool",
    "title": "Estimate Insider Share Before a Token Migrates | AutoCat",
    "desc": "Before migration, sum the deployer's buy and the launch-slot and early-curve wallets that share a funder with the team, then compare with pool depth.",
    "keywords": "insider share before migration, estimate insider supply, pump.fun insider percentage, launch bundle share, cheap supply migration, insider allocation token, pre migration holder check",
    "lede": "Before a launchpad coin migrates, you can still estimate how much of its supply is cheap insider and bundle stock. The curve's trades are public, the deployer's launch buy is public, and the funding behind the wallets that bought earliest is public. Add them up and you have the overhang that will meet the migrated pool — the single most useful number for deciding whether to buy the graduation.",
    "short": [
      {
        "b": "Finding the insiders.",
        "t": "The deployer's launch buy, wallets funded by the deployer or its funder, and wallets that bought in the launch slot with similar amounts."
      },
      {
        "b": "Add what they still hold.",
        "t": "Not what they bought: read the current token balances of those wallets, because some may have sold back to the curve."
      },
      {
        "b": "Compare with the pool that will open.",
        "t": "The pool will hold the SOL the curve raised. If the insider group's tokens are worth several times that, their exit is the pool."
      }
    ],
    "blocks": [
      {
        "h": "The estimate",
        "code": {
          "lines": [
            "# 1. the deployer's launch buy (from the creation transaction)",
            "# 2. wallets funded by the deployer / sharing its funder:",
            "getSignaturesForAddress <WALLET> limit=1000  # oldest = funding",
            "# 3. wallets that bought in the launch slot:",
            "getSignaturesForAddress <CURVE or MINT> limit=1000",
            "#    getTransaction -> same slot, token balance credits",
            "",
            "# 4. their current balances:",
            "getTokenAccountsByOwner <WALLET> { mint: <MINT> }",
            "",
            "insiderShare = sum(heldNow) / 1_000_000_000",
            "poolValueAtMigration ~= 85 SOL   # standard pump.fun curve",
            "sellPressure = insiderShare * 1e9 * price / (85 SOL * SOL price)"
          ]
        }
      },
      {
        "h": "Reading the number",
        "table": {
          "head": [
            "Insider group's remaining tokens vs the pool it will meet",
            "What it means",
            "How to treat a graduation"
          ],
          "rows": [
            [
              "Under 10% of the pool's token side",
              "Small overhang",
              "Normal migration risk"
            ],
            [
              "10–30%",
              "Noticeable overhang",
              "Expect selling in the first hour"
            ],
            [
              "30–100%",
              "The pool can absorb one exit",
              "The graduation is their liquidity"
            ],
            [
              "Over 100%",
              "The group can drain the pool",
              "Avoid buying the first pool"
            ]
          ]
        }
      },
      {
        "h": "Why before migration is the best time to check",
        "p": [
          "On the curve every buy is a signature of the curve account and the buyer's token balance is visible. After migration the same wallets still exist, but the pool adds new buyers and the picture gets busier. Estimating while the curve is still open gives you the cleanest view of who owns the cheap supply.",
          "The deployer's own curve balance is also public: a creator who bought 5% of the curve allocation near the start holds a position that is worth several times the entry at graduation."
        ],
        "warn": "The estimate is lower-bound if the operator has wallets you could not link. It is a best reading of public funding and slot data, not a guarantee of who controls what."
      }
    ],
    "faq": [
      {
        "q": "How do I estimate insider supply before a token migrates?",
        "a": "Sum the current balances of the deployer, wallets it funded, wallets sharing its funder, and launch-slot buyers, then divide by total supply and compare with the SOL the pool will hold."
      },
      {
        "q": "What counts as insider supply on a launchpad token?",
        "a": "Tokens bought cheaply by the deployer, team or associated wallets — the launch buy, wallets funded by the team, and coordinated launch-slot buys."
      },
      {
        "q": "Why compare with pool depth instead of percentages alone?",
        "a": "A percentage has no meaning without the exit. The pool holds the SOL the curve raised; if the insider tokens are worth more than that, their exit can take most of it."
      },
      {
        "q": "What if the insiders already sold on the curve?",
        "a": "Then use their current balances, not their original buys. Their remaining tokens are the overhang; a group that sold back to the curve is no longer a wall at migration."
      }
    ],
    "links": [
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "Why the insider share decides whether a graduation is tradeable."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "How to group launch-slot and funded wallets into one position."
      },
      {
        "h": "/glossary/insider-wallet.html",
        "t": "Insider wallet",
        "d": "What makes a wallet an insider and why it matters."
      }
    ]
  },
  {
    "slug": "solana-holder-list-pool-burn-vesting-accounts",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Account types",
    "question": "Which accounts on a Solana holder list are the pool, the burn address or vesting?",
    "shortQ": "Read each large token account's owner: the pool vault is owned by the pool authority PDA, the burn address is the incinerator 1nc1nerator..., vesting and locks are program PDAs with an unlock date, exchange vaults are custody wallets — the wallets owned by people are the ones that decide your exit",
    "title": "Pool, Burn Address or Vesting: Reading Holders | AutoCat",
    "desc": "Map large token accounts to their owners: pool authority PDAs are liquidity, the incinerator is burned, vesting program accounts have unlock dates, exchange vaults are customer funds.",
    "keywords": "solana holder list account types, pool burn vesting holder, which holder is pool, incinerator holder address, vesting account holder list, identify holder account solana, token holder list exclusions",
    "lede": "A Solana holder list is a list of token accounts, each with an <i>owner</i> field. Some owners are pools, some are burn addresses, some are vesting or lock programs, some are exchanges. Reading the owner turns the list from a wall of numbers into a map of who can actually sell. This page is the field guide to the account types you will meet.",
    "short": [
      {
        "b": "Pool vaults are liquidity.",
        "t": "Owner is the pool authority PDA. Remove them; the tokens are sold only through trades."
      },
      {
        "b": "The incinerator is burned supply.",
        "t": "Owner 1nc1nerator11111111111111111111111111111111 has no key. Its balance is gone forever."
      },
      {
        "b": "Vesting and locks have dates.",
        "t": "Owner is a vesting or lock program PDA. Note the unlock date: its tokens become sellable then, not now."
      }
    ],
    "blocks": [
      {
        "h": "The account-type field guide",
        "table": {
          "head": [
            "Owner of the token account",
            "Type",
            "Count it?"
          ],
          "rows": [
            [
              "Pool authority / pool PDA",
              "Liquidity vault",
              "No — liquidity"
            ],
            [
              "1nc1nerator11111111111111111111111111111111",
              "Incinerator (burn)",
              "No — no key exists"
            ],
            [
              "A vesting / lock / streaming program PDA",
              "Vesting or locked tokens",
              "Note with unlock date"
            ],
            [
              "An exchange custody wallet or program",
              "Exchange vault",
              "Note separately — customer funds"
            ],
            [
              "A multisig or treasury account",
              "Team or DAO treasury",
              "Yes, as one owner"
            ],
            [
              "A System Program wallet",
              "A person or operator",
              "Yes"
            ]
          ]
        }
      },
      {
        "h": "How to identify each",
        "code": {
          "lines": [
            "getTokenLargestAccounts <MINT>",
            "getMultipleAccounts <addresses> { encoding: 'jsonParsed' }",
            "",
            "// for each token account:",
            "//   info.owner   -> the owner wallet or PDA",
            "// then getAccountInfo <owner>:",
            "//   owner == 11111111111111111111111111111111 -> wallet",
            "//   owner == a program id                     -> PDA / program account",
            "",
            "// and check the known address:",
            "//   incinerator = 1nc1nerator11111111111111111111111111111111",
            "//   pool vault  = the vault address on the pool page"
          ]
        }
      },
      {
        "h": "Vesting and locks need a date",
        "p": [
          "A vesting account shows up as a large holder whose owner is a program. Its tokens are not circulating today; they unlock on a schedule. Read the vesting account's state for the release dates and amounts, and treat the unlock as future sell pressure.",
          "The same applies to launchpad-locked liquidity: it is not a holder, but its unlock date is an event. A large vesting balance that unlocks inside your holding period is a scheduled wall."
        ],
        "warn": "A 'locked' badge is not a permanent exclusion. Vesting accounts and locks have dates; check when the tokens become sellable before counting them out."
      }
    ],
    "faq": [
      {
        "q": "How do I know which token accounts are pools or vesting on Solana?",
        "a": "Read the owner field of each token account with getMultipleAccounts jsonParsed. Pool vaults are owned by the pool authority PDA; vesting and lock accounts by a vesting program; the incinerator by no key."
      },
      {
        "q": "Who is the incinerator address?",
        "a": "1nc1nerator11111111111111111111111111111111, an address with no private key. Tokens sent there are permanently burned."
      },
      {
        "q": "Should vesting tokens count in the holder list?",
        "a": "Note them separately with their unlock date. They are not circulating now but become sellable at unlock, so they are future supply rather than current holders."
      },
      {
        "q": "How do I exclude these accounts from concentration?",
        "a": "Remove pool vaults and the incinerator; note exchange vaults and vesting accounts with their dates; then compute concentration on the wallets that remain."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "The exclusions and why each matters."
      },
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "How to verify a burn or lock and read the unlock date."
      },
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "How a pool vault holds the token side of the liquidity."
      }
    ]
  },
  {
    "slug": "solana-locked-vested-supply-circulating",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Circulating supply",
    "question": "Should locked or vested tokens count in a Solana token's circulating supply?",
    "shortQ": "No — circulating supply excludes tokens that cannot be sold now, such as those in a vesting or lock program or held by a burn address; those tokens belong in total supply and in unlock schedules, and counting them as circulating understates how concentrated the tradable float is",
    "title": "Locked and Vested Tokens in Circulating Supply | AutoCat",
    "desc": "Tokens locked in a vesting program or burned are not circulating. Excluding them gives the real float; counting them in understates concentration and hides unlocks.",
    "keywords": "locked tokens circulating supply, vesting tokens circulating supply, solana circulating vs total supply, unlock schedule dilution, fdv dilution locked tokens, locked supply count, circulating supply meaning",
    "lede": "Total supply is every token that exists. Circulating supply is the part that can trade. Tokens sitting in a vesting or lock program, or sent to the incinerator, are not circulating; they are in total supply and have a date when they may become sellable. For a new token the difference is usually where the concentration hides: the tradable float is smaller than the total, and the locked part is a future wall.",
    "short": [
      {
        "b": "Total supply is not the float.",
        "t": "Of the 1 billion a standard pump.fun coin issues, the pool holds the liquidity and curve buyers hold what was sold. Tokens burned or locked are not tradable."
      },
      {
        "b": "Locked supply is future supply.",
        "t": "A vesting account's balance is on chain today and unlocks on a schedule. Count it in total supply and in the unlock calendar, not in the float."
      },
      {
        "b": "The float is what your trade moves.",
        "t": "Price impact, holder concentration and sell pressure all act on the tradable float. Dividing by total supply makes concentration look smaller."
      }
    ],
    "blocks": [
      {
        "h": "How the pieces fit",
        "table": {
          "head": [
            "Bucket",
            "In total supply?",
            "In circulating supply?",
            "How to read it"
          ],
          "rows": [
            [
              "Pool liquidity",
              "Yes",
              "No — liquidity",
              "The pool's vault balance"
            ],
            [
              "Burned (incinerator)",
              "Yes",
              "No — gone",
              "Incinerator balance"
            ],
            [
              "Vesting / locked",
              "Yes",
              "No — not sellable yet",
              "Vesting account state and unlock dates"
            ],
            [
              "Exchange vault",
              "Yes",
              "Yes — customer funds",
              "Owner is the exchange custody wallet"
            ],
            [
              "Wallets",
              "Yes",
              "Yes",
              "Owners with sellable balances"
            ]
          ]
        }
      },
      {
        "h": "Reading the float and the unlocks",
        "code": {
          "lines": [
            "// total supply from the mint",
            "getTokenSupply <MINT>",
            "",
            "// subtract what is not tradable:",
            "circulating = total - poolVault - incinerator - vestingAndLocked",
            "",
            "// vesting account state (program-specific):",
            "//   release date, amounts per tranche, recipient",
            "",
            "// dilution view:",
            "//   unlockDate + unlockedAmount -> how big the float becomes"
          ]
        }
      },
      {
        "h": "Why it matters for a memecoin",
        "p": [
          "Memecoin launches usually have few vesting schedules, but a launchpad lock at migration, a team allocation or a CTO treasury can all be locked supply. Each unlock changes the sellable float on a known date, which is a scheduled sell wall rather than a risk you can ignore.",
          "Concentration reads should use the float: ten wallets holding 40% of the tradable supply is a very different token from ten wallets holding 40% of a billion tokens that are half locked and half pool."
        ],
        "note": "Definitions vary by tracker. When a site quotes 'circulating supply' for a memecoin, check whether it subtracted the pool — most do not, and a large pool balance is not circulating in any meaningful sense."
      }
    ],
    "faq": [
      {
        "q": "Do locked tokens count in circulating supply?",
        "a": "No. Tokens in a vesting or lock program, or burned at the incinerator, cannot be sold now, so they belong in total supply and in the unlock schedule, not the circulating float."
      },
      {
        "q": "What is the difference between total supply and circulating supply?",
        "a": "Total supply is every token that exists; circulating supply is the part that can trade now, after removing locked, burned and — in a strict definition — liquidity-pool tokens."
      },
      {
        "q": "How do I find locked tokens on Solana?",
        "a": "Look for large token accounts owned by a vesting, lock or streaming program PDA, and read the program's account state for the unlock schedule and amounts."
      },
      {
        "q": "Why does the float matter more than total supply?",
        "a": "Price impact, concentration and sell pressure act on the tradable float. Measuring them against total supply makes them look smaller and hides the unlock calendar."
      }
    ],
    "links": [
      {
        "h": "/guides/market-cap-vs-fdv-dilution-trap.html",
        "t": "Market cap vs FDV dilution",
        "d": "Why market cap and fully diluted value tell different stories."
      },
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "How the two are calculated and when each matters."
      },
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "What unlocks do to a token's effective supply."
      }
    ]
  },
  {
    "slug": "solana-top-holder-likely-to-sell",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Holders · Sell pressure",
    "question": "How do I judge whether a top holder of a Solana memecoin is likely to sell?",
    "shortQ": "Read the wallet's cost basis and behaviour: a wallet that bought at the bottom of the curve, has already sold part of its bag, shares a funder with the deployer or sits in a bundle is far more likely to sell than a wallet that bought late, paid near the current price and has not moved; and the size of its position against the pool sets how much that matters",
    "title": "Will the Top Holder Sell? Reading Wallet History | AutoCat",
    "desc": "Judge a top holder by cost basis, past sells, funding links and position size against the pool. Early cheap supply with partial sells is the most likely to exit.",
    "keywords": "will top holder sell, top holder sell pressure solana, judge holder likely sell, early wallet profit taking, holder cost basis token, whale sell probability, top holder history check",
    "lede": "No one can read intent from an address. What you can read is incentive and habit: what the wallet paid, whether it has sold before, who funded it, how long it has held, and how large its position is compared with the pool it would have to sell into. A top holder that bought at the bottom of the curve and has already taken some profit is a very different neighbour from one that bought last week near the current price.",
    "short": [
      {
        "b": "Cost basis is the main clue.",
        "t": "A wallet that bought at the first curve prices is in profit at almost any level. Selling is the only way to realise it."
      },
      {
        "b": "Behaviour beats labels.",
        "t": "A wallet that already sold part of its bag has shown it takes profit. One that has held through every dip looks more patient."
      },
      {
        "b": "Size it against the pool.",
        "t": "A 2% holder in a deep pool is noise; a 2% holder above a thin pool is a wall."
      }
    ],
    "blocks": [
      {
        "h": "What to read on the wallet",
        "table": {
          "head": [
            "Signal",
            "More likely to sell",
            "Less likely to sell"
          ],
          "rows": [
            [
              "Entry price",
              "Bought at the bottom of the curve",
              "Bought near the current price"
            ],
            [
              "Past sells",
              "Took partial profit before",
              "Has not moved tokens since buying"
            ],
            [
              "Funding",
              "Funded by the deployer or a bundle funder",
              "Funded independently, older wallet"
            ],
            [
              "Hold time",
              "Held through a big run without selling",
              "New to the position"
            ],
            [
              "Position vs pool",
              "Balance is a large share of the pool's SOL side",
              "Balance is small against the depth"
            ],
            [
              "Wallet type",
              "Known sniper or bundle wallet",
              "Exchange vault, vesting, ordinary longer-term wallet"
            ]
          ]
        }
      },
      {
        "h": "How to check",
        "code": {
          "lines": [
            "# current balance",
            "getTokenAccountsByOwner <HOLDER> { mint: <MINT> }",
            "",
            "# entry: first buy in its signature history",
            "getSignaturesForAddress <HOLDER> limit=1000",
            "getTransaction <FIRST_BUY_SIG> ...",
            "// read the SOL paid for the tokens -> cost basis",
            "",
            "# has it sold? earlier transfers out of the token account",
            "// and its oldest transaction -> funder (deployer, bundle, exchange)",
            "",
            "# size vs pool",
            "// heldTokens * price / pool SOL value"
          ]
        }
      },
      {
        "h": "Why the pool depth is the other half",
        "p": [
          "A holder's likelihood to sell only matters in proportion to what selling would do. A 5% holder in a pool whose SOL side is five times its position is a manageable exit; the same holder in a pool half its size can take a large part of the depth.",
          "Also check whether the holder is actually a single owner: several top rows funded from one address are one position, and they will likely sell together."
        ],
        "warn": "This is an estimate of incentive, not a prediction. A patient early holder can sell without warning, and a holder you flag can hold forever. Treat it as a way to rank the overhang, not as a timing signal."
      }
    ],
    "faq": [
      {
        "q": "How do I know if a top holder will sell?",
        "a": "You cannot know, but you can read the incentive: what the wallet paid, whether it has sold before, who funded it and how large its balance is against the pool's depth. Early cheap supply with past partial sells is the most likely to exit."
      },
      {
        "q": "What is a top holder's cost basis on a launchpad token?",
        "a": "The price the wallet paid on the curve or in the pool at its first buy, read from the transaction's token balance credits and SOL spent. Early curve buyers paid a fraction of the later price."
      },
      {
        "q": "Should I worry about a top holder that has not sold?",
        "a": "A holder that has not moved tokens since buying looks patient, but its position is still an overhang. Compare its size with the pool depth to see how much its exit would matter."
      },
      {
        "q": "What if several top holders share a funder?",
        "a": "Then they are one position and likely to sell together. Sum their balances and read them as one holder."
      }
    ],
    "links": [
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "Turning the holder list into an exit estimate."
      },
      {
        "h": "/guides/solana-whale-wallet-tracking-free.html",
        "t": "Track whale wallets free",
        "d": "Following large holders and their moves from public data."
      },
      {
        "h": "/glossary/insider-wallet.html",
        "t": "Insider wallet",
        "d": "Why cheap early supply is the overhang to watch."
      }
    ]
  },
  {
    "slug": "solana-pumpswap-migration-liquidity-owner",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "PumpSwap · Liquidity",
    "question": "When pump.fun migrates a token to PumpSwap, who owns the liquidity?",
    "shortQ": "Nobody: at graduation pump.fun moves the remaining tokens and the raised SOL into a PumpSwap pool and the LP tokens the pool returns are burned, so the liquidity has no owner who can withdraw it and the pool can be deepened by trading fees but not pulled",
    "title": "PumpSwap Migration: Who Owns the Liquidity? | AutoCat",
    "desc": "At pump.fun graduation the remaining tokens and raised SOL become a PumpSwap pool and the LP tokens are burned, so no one holds the key to withdraw the liquidity.",
    "keywords": "pumpswap liquidity owner, who owns pumpswap pool, pump.fun migration LP burned, pumpswap LP tokens burned, pump fun graduated liquidity locked, pumpswap pool owner, pump.fun liquidity after migration",
    "lede": "When a pump.fun curve fills, the program takes the SOL the curve raised and the tokens that were never sold on the curve and seeds a PumpSwap AMM pool with them. The pool mints LP tokens to represent ownership of that liquidity — and the migration burns them. That is the design pump.fun documents: the LP tokens received from the PumpSwap pool are burnt. So after graduation there is no wallet holding the key to the pool.",
    "short": [
      {
        "b": "The pool is seeded by the migration.",
        "t": "The raised SOL (about 85 SOL on a standard curve) and the reserved tokens (about 206.9 million) become the PumpSwap pool's two reserves."
      },
      {
        "b": "The LP tokens are burned.",
        "t": "The pool mints LP tokens at creation; the migration sends them to the incinerator. With the LP gone, nobody can withdraw the liquidity."
      },
      {
        "b": "Trading fees stay in the pool.",
        "t": "Fees paid by traders remain in the pool reserves, so a burned-LP pool deepens over time instead of paying a liquidity owner."
      }
    ],
    "blocks": [
      {
        "h": "The migration flow",
        "code": {
          "lines": [
            "# pump.fun -> PumpSwap at curve completion:",
            "#   curve:  real_sol_reserves  ~ 85 SOL",
            "#           reserved tokens    ~ 206,900,000",
            "#   -> create PumpSwap pool (pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA)",
            "#   -> add liquidity: 85 SOL + ~206.9M tokens",
            "#   -> burn the LP tokens",
            "",
            "# check it on chain:",
            "getTokenSupply <LP_MINT>",
            "getTokenAccountsByOwner 1nc1nerator11111111111111111111111111111111 \\",
            "  { mint: <LP_MINT> } jsonParsed",
            "// incinerator holds 100% of the LP supply => burned"
          ]
        }
      },
      {
        "h": "What burning the LP means",
        "table": {
          "head": [
            "With the LP tokens burned",
            "Result"
          ],
          "rows": [
            [
              "Who can withdraw the pool's reserves?",
              "Nobody — no LP token holder exists to redeem"
            ],
            [
              "What happens to trading fees?",
              "They stay in the pool and deepen its reserves"
            ],
            [
              "Can the creator pull the liquidity?",
              "No, not through the pool's LP"
            ],
            [
              "Can the pool still lose value?",
              "Yes — selling pressure moves the price and lowers the token side"
            ],
            [
              "Is the token therefore safe?",
              "No — mint authority, freeze authority, Token-2022 extensions and insider supply remain separate risks"
            ]
          ]
        }
      },
      {
        "h": "Why the question still matters",
        "p": [
          "Burned LP blocks one rug mechanism — the liquidity pull — and pump.fun applies it automatically to every migrated coin. It does not stop the others: a live mint authority could still print supply into the pool, insider wallets could still sell their cheap tokens into it, and a Token-2022 extension could still block a sell.",
          "Read the burn on the actual PumpSwap pool to confirm the migration did what it should. The LP mint's supply and the incinerator's balance for that mint are the source; a badge is not."
        ],
        "warn": "A freshly migrated pool can be burned and still be dumped on by the curve buyers who arrive with it. Burned LP says the pool cannot be withdrawn; it says nothing about who will sell into it."
      }
    ],
    "faq": [
      {
        "q": "Who owns the liquidity in a PumpSwap pool after pump.fun graduation?",
        "a": "Nobody. The migration sends the pool's LP tokens to the incinerator, so the liquidity has no owner who can withdraw it. Trading fees that remain in the pool deepen it."
      },
      {
        "q": "Are PumpSwap LP tokens burned at migration?",
        "a": "Yes. pump.fun's program documentation says the LP tokens received from the PumpSwap pool are burned during migration. You can verify it by comparing the LP mint's supply with the incinerator's balance."
      },
      {
        "q": "Can the developer pull liquidity from a PumpSwap pool?",
        "a": "Not through the pool's LP tokens, which are burned. The liquidity can still lose value through selling pressure, and other permissions on the mint are a separate question."
      },
      {
        "q": "Where does the SOL in a PumpSwap pool come from?",
        "a": "From the bonding curve — the SOL that buyers paid in to complete it (about 85 SOL on a standard curve) — plus the tokens that were never sold on the curve."
      }
    ],
    "links": [
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "Curve completion, migration and the PumpSwap pool."
      },
      {
        "h": "/qa/pumpfun-bonding-curve-migration-paused.html",
        "t": "pump.fun migration paused or stuck",
        "d": "How to verify where a coin stands when migration is pending."
      },
      {
        "h": "/qa/solana-verify-lp-burned-incinerator.html",
        "t": "Verify LP burned at the incinerator",
        "d": "The arithmetic that confirms the burn on a specific pool."
      }
    ]
  },
  {
    "slug": "solana-identify-pool-pumpswap-raydium-orca",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Pools · Identifying a venue",
    "question": "How do I tell whether a Solana pool belongs to PumpSwap, Raydium or Orca from its address?",
    "shortQ": "The address text alone does not say it; open the pool account with getAccountInfo and read its owner program — pAMMBay... is PumpSwap, 675kPX... is Raydium AMM v4, CPMMoo... is Raydium CPMM, CAMMCzo... is Raydium CLMM, whirLbMi... is Orca Whirlpool, LBUZKhR... is Meteora DLMM",
    "title": "PumpSwap, Raydium or Orca? Identifying a Pool | AutoCat",
    "desc": "Read the pool account's owner program to see which DEX it belongs to: PumpSwap pAMM..., Raydium 675k.../CPMMoo.../CAMMCzo..., Orca whirLbMi..., Meteora LBUZKh....",
    "keywords": "identify solana pool program, pumpswap pool program id, raydium cpmm program id, orca whirlpool program id, pool owner program, which dex is this pool, solana pool address lookup, dex program ids",
    "lede": "A Solana pool address is just a public key; nothing in the characters says which DEX it belongs to. The pool account's <i>owner</i> field does. Read the pool account with one RPC call and its owner is the DEX program that created and controls it. That tells you the fee schedule, the pool type and which token accounts are its vaults.",
    "short": [
      {
        "b": "Read the pool account's owner.",
        "t": "getAccountInfo(pool).owner is the DEX program. That one field separates PumpSwap, Raydium, Orca and Meteora pools."
      },
      {
        "b": "Each program has a fixed id.",
        "t": "PumpSwap pAMMBay6..., Raydium AMM v4 675kPX9..., Raydium CPMM CPMMoo8..., Raydium CLMM CAMMCzo..., Orca Whirlpool whirLbMi..., Meteora DLMM LBUZKhR...."
      },
      {
        "b": "The venue tells you the rules.",
        "t": "Pool type, fee schedule, LP token or position NFT, and where its vaults are all follow from the program."
      }
    ],
    "blocks": [
      {
        "h": "Program ids to recognise",
        "table": {
          "head": [
            "DEX program",
            "Program id",
            "Pool type"
          ],
          "rows": [
            [
              "PumpSwap",
              "pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA",
              "Constant-product AMM, pump.fun migration"
            ],
            [
              "Raydium AMM v4",
              "675kPX9MHTjS2zt1qfr1NYHuzeLXfQM9H24wFSUt1Mp8",
              "Legacy AMM with OpenBook market"
            ],
            [
              "Raydium CPMM",
              "CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C",
              "Constant-product pool, LaunchLab graduates"
            ],
            [
              "Raydium CLMM",
              "CAMMCzo5YL8w4VFF8KVHrK22GGUsp5VTaW7grrKgrWqK",
              "Concentrated liquidity (position NFT)"
            ],
            [
              "Orca Whirlpool",
              "whirLbMiicVdio4qvUfM5KAg6Ct8VwpYzGff3uctyCc",
              "Concentrated liquidity (position NFT)"
            ],
            [
              "Meteora DLMM",
              "LBUZKhRxPF3XUpBCjp4YzTKgLccjZhTSDM9YuVaPwxo",
              "Discrete liquidity bins"
            ]
          ]
        },
        "after": [
          "Launchpad curves are programs too: pump.fun's bonding curve is 6EF8rrecthR5Dkzon8Nwu78hRvfCKubJ14M5uBEwF6P and Raydium LaunchLab's is LanMV9sAd7wArD4vJFi2qDdfnVhFxYSUg6eADduJ3uj. A pre-graduation coin's 'market' is the curve, not an AMM pool."
        ]
      },
      {
        "h": "The call",
        "code": {
          "lines": [
            "getAccountInfo <POOL_ADDRESS> { encoding: 'jsonParsed' }",
            "// result.value.owner -> the DEX program id",
            "",
            "// or via a parsed pool:",
            "// result.value.data.parsed.info -> reserves / vaults / fee config",
            "",
            "// if you have only a token mint:",
            "// open a pair page (DexScreener, GeckoTerminal) and copy the pool",
            "// address, then read its owner as above"
          ]
        }
      },
      {
        "h": "Why the venue matters",
        "p": [
          "Each program has its own fee tiers, pool mathematics and ownership model. A Raydium CLMM or Orca Whirlpool pool represents a position as an NFT and concentrates liquidity in a price range; a CPMM or PumpSwap pool is a constant-product pool with LP tokens; a Meteora DLMM pool splits liquidity into bins.",
          "The program also decides where the vaults are and how to read reserves — important for checking burned LP, depth and price impact. Reading the pool's owner is the first step of any pool analysis."
        ],
        "warn": "Do not trust a pool address from a chat or a screenshot. A copy token can have a pool on the same DEX with the same ticker; read the mint and the pool's owner from a source you opened yourself."
      }
    ],
    "faq": [
      {
        "q": "How do I know which DEX a Solana pool belongs to?",
        "a": "Read the pool account with getAccountInfo and look at its owner program: PumpSwap, Raydium AMM v4, Raydium CPMM, Raydium CLMM, Orca Whirlpool and Meteora DLMM each have a fixed program id."
      },
      {
        "q": "What is PumpSwap's program id?",
        "a": "pAMMBay6oceH9fJKBRHGP5D4bD4sWpmSwMn52FMfXEA. Pools created at pump.fun graduation are owned by it."
      },
      {
        "q": "What is Raydium CPMM's program id?",
        "a": "CPMMoo8L3F4NbTegBCKVNunggL7H1ZpdTHKxQB5qKP1C. It is the constant-product program that many Raydium LaunchLab and LetsBonk graduates land in."
      },
      {
        "q": "Can I tell the DEX from the pool address text alone?",
        "a": "No. The address is an arbitrary public key. The owner field of the pool account is what names the program; open the address in an explorer or call getAccountInfo."
      }
    ],
    "links": [
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The constant-product pool program behind many launchpad graduates."
      },
      {
        "h": "/glossary/orca-whirlpool.html",
        "t": "Orca Whirlpool",
        "d": "Orca's concentrated-liquidity pool program."
      },
      {
        "h": "/glossary/meteora-dlmm.html",
        "t": "Meteora DLMM",
        "d": "Meteora's bin-based liquidity program."
      }
    ]
  },
  {
    "slug": "solana-multiple-pools-different-prices-real",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Pools · Which is real",
    "question": "A Solana token has several pools with different prices — which one is the real market?",
    "shortQ": "The pool that carries the volume and the deepest liquidity is the real market: it is the one arbitrage keeps aligned with the others, the one the launchpad created, and usually the top row of the pair list — a tiny pool showing a fancy price is a display, and a pool on a different mint with the same ticker is a different token",
    "title": "Several Pools, Different Prices: Which Is Real? | AutoCat",
    "desc": "With several pools for one token, the market is the deepest, highest-volume pool the launchpad created. Tiny pools with a fancy price are not where you can exit.",
    "keywords": "multiple pools same token different price, which pool is real solana, token several pools price difference, deepest liquidity pool, fake pool same token, arbitrage pools price gap, which dex price is correct",
    "lede": "A Solana token can have more than one pool. The launchpad's own pool, a copy on another DEX, a tiny one created by a holder, a pool for the same ticker on a different mint — they can all show different prices on different pages. The market is the pool where the volume actually trades and where liquidity is deepest. That is the one arbitrage keeps in line with the rest, and the one you would have to sell into.",
    "short": [
      {
        "b": "The deepest, highest-volume pool is the market.",
        "t": "It is where arbitrageurs trade and where the real price is set. Smaller pools are derivative of it or are not a market at all."
      },
      {
        "b": "Check the mint on each pool.",
        "t": "A pool with the same ticker but a different mint is a different token — a copy. Its price is unrelated."
      },
      {
        "b": "A tiny pool with a high price is not an exit.",
        "t": "Its price is a quote you could not actually sell at, because your sell would move it."
      }
    ],
    "blocks": [
      {
        "h": "Sorting the pools out",
        "table": {
          "head": [
            "Pool",
            "What it is",
            "Use it for"
          ],
          "rows": [
            [
              "Launchpad's migrated pool",
              "Created at graduation, carries most volume",
              "The reference price and the real exit"
            ],
            [
              "Second DEX pool with real depth",
              "Legitimate alternative venue",
              "Arbitrage keeps it close; compare liquidity"
            ],
            [
              "Tiny pool with a high price",
              "Display or a test",
              "Not an exit — the depth is too small"
            ],
            [
              "Pool for the same ticker, different mint",
              "A copy token",
              "Not this token at all"
            ],
            [
              "Pool with live LP in a wallet",
              "Can be pulled",
              "Riskier than the burned-LP main pool"
            ]
          ]
        }
      },
      {
        "h": "How to confirm which one is real",
        "code": {
          "lines": [
            "# 1. from the mint, list its pairs on a DEX tracker",
            "#    sort by liquidity and 24h volume",
            "# 2. read each pool's mint and owner program:",
            "getAccountInfo <POOL> { encoding: 'jsonParsed' }",
            "//   owner = DEX program; the pool's base mint = your token?",
            "# 3. read the pool's reserves to get its price:",
            "//   price = quoteReserve / tokenReserve",
            "# 4. the market price is the deep pool's; small pools' quotes",
            "#    do not survive a real sell"
          ]
        }
      },
      {
        "h": "Why the prices differ",
        "p": [
          "Genuine differences between real pools are small and short-lived: fees, price impact and the time it takes arbitrage to close the gap. If two deep pools show a large difference, one of them is probably not what it seems — a token with a transfer fee, a different mint, or a stale quote.",
          "A wide difference between a deep pool and a tiny pool is normal. The tiny pool has few tokens and no arbitrage worth doing; its price is a number on a page, not a market."
        ],
        "warn": "If you bought at the tiny pool's price, you do not hold that price. Your exit is the deep pool's price minus impact and fees."
      }
    ],
    "faq": [
      {
        "q": "Why does a Solana token show different prices on different pools?",
        "a": "Pools can have different liquidity, fees and freshness. Real pools stay close through arbitrage; a tiny pool can show a very different quote because it is not a usable market. Pools with the same ticker but a different mint are different tokens."
      },
      {
        "q": "Which pool's price is the real one?",
        "a": "The deepest, highest-volume pool — usually the one the launchpad created at migration. That is the pool you would sell into and the price arbitrage keeps aligned."
      },
      {
        "q": "Can I arbitrage between two pools with different prices?",
        "a": "Arbitrageurs do, which is why real pools stay close. The gap between a deep pool and a tiny pool is usually too small in absolute terms to cover fees and impact."
      },
      {
        "q": "How do I check a pool is for the right token?",
        "a": "Read the pool's base mint and compare it with the token's mint address from the project's own source. A pool with the same ticker but a different mint is a copy."
      }
    ],
    "links": [
      {
        "h": "/guides/dexscreener-filters-for-solana.html",
        "t": "DexScreener filters for Solana",
        "d": "How pairs are listed and why a token shows several rows."
      },
      {
        "h": "/guides/how-to-spot-fake-solana-contract-address.html",
        "t": "Spot a fake Solana contract address",
        "d": "Same ticker, different mint: how to tell the copy from the real token."
      },
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "Why only the deep pool gives you a real exit price."
      }
    ]
  },
  {
    "slug": "solana-find-first-liquidity-pool-creation-tx",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Pools · Creation tx",
    "question": "How do I find the transaction that created a Solana token's first liquidity pool?",
    "shortQ": "Open the pool address and page back through its signatures with getSignaturesForAddress until the oldest one comes back — the pool's first transaction is usually its creation — or read the launchpad's migration transaction, which is where a graduated token's pool is created",
    "title": "Find the Transaction That Created a Token's First Pool | AutoCat",
    "desc": "Page the pool's signatures back to the oldest to find its creation transaction, or read the launchpad migration that created it. The slot and blockTime date the pool.",
    "keywords": "find pool creation transaction solana, first liquidity pool tx, getSignaturesForAddress pool oldest, when was pool created, pool creation slot, launchpad migration pool creation, solana pool age check",
    "lede": "A Solana pool account is created by a transaction, and that transaction has a slot and a time. For a graduated launchpad coin the creation happens inside the migration transaction; for a pool opened directly, it is the pool program's initialize instruction. Two ways find it: walk the pool's signature history back to the oldest, or read the migration transaction that names the pool.",
    "short": [
      {
        "b": "Walk the pool's signatures to the oldest.",
        "t": "getSignaturesForAddress(pool) returns newest first. Page with before until the oldest page comes back; its last signature is the pool's first transaction."
      },
      {
        "b": "Or read the migration transaction.",
        "t": "For a launchpad coin, the migration that completed the curve creates the pool. The pool address is in its accounts."
      },
      {
        "b": "Read slot and blockTime.",
        "t": "getTransaction returns the slot and blockTime of that creation, which dates the pool exactly."
      }
    ],
    "blocks": [
      {
        "h": "The signature walk",
        "code": {
          "lines": [
            "# 1. from the pool address on the pair page:",
            "getSignaturesForAddress <POOL> limit=1000",
            "# while a full page returns, repeat with before=<oldest signature>",
            "# the last signature on the oldest page = the pool's first transaction",
            "",
            "# 2. read it:",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "// result.slot, result.blockTime",
            "// program ids called -> the DEX's initialize/create-pool instruction",
            "",
            "# 3. sanity check: the pool account should not exist before this slot"
          ]
        }
      },
      {
        "h": "For a graduated launchpad coin",
        "p": [
          "A pump.fun migration creates a PumpSwap pool; a Raydium LaunchLab migration creates a Raydium CPMM or CLMM pool; a Meteora DBC migration creates a DAMM v2 pool. In each case the pool creation is part of the migration transaction or the one right after it, so the coin's migration transaction and the pool's oldest signature point at the same moment.",
          "If you have the migration transaction, read the address created in it — the new pool — and compare its slot with the migration's slot. That is the pool's birthday."
        ],
        "after": [
          "The pool's age is a useful filter: a pool created minutes ago has no history to read, while a pool months old has survived every sell so far."
        ]
      },
      {
        "h": "What the creation transaction tells you",
        "table": {
          "head": [
            "Field",
            "Where",
            "Why it matters"
          ],
          "rows": [
            [
              "slot",
              "Transaction result",
              "Exact ordering; compare with other transactions"
            ],
            [
              "blockTime",
              "Transaction result (unix seconds)",
              "The wall-clock date of the pool"
            ],
            [
              "program ids called",
              "message instructions",
              "Which pool program created it (PumpSwap, Raydium, Meteora)"
            ],
            [
              "initial reserves",
              "Pool account after creation",
              "The opening price and depth"
            ],
            [
              "LP mint",
              "Created account in the transaction",
              "The key to whether liquidity is burned or locked"
            ]
          ]
        },
        "note": "An RPC that prunes old history may return null for a very old creation transaction; use an archive RPC or an explorer page."
      }
    ],
    "faq": [
      {
        "q": "How do I find when a Solana liquidity pool was created?",
        "a": "Get the pool address from the pair page, call getSignaturesForAddress on it, page with before until the oldest signature, and read that transaction's slot and blockTime."
      },
      {
        "q": "How do I find a launchpad coin's pool creation transaction?",
        "a": "Read the coin's migration or graduation transaction on the launchpad; it creates the pool. The pool's own oldest signature is the same moment."
      },
      {
        "q": "What if getSignaturesForAddress returns a full page every time?",
        "a": "Keep paging with the before parameter set to the oldest signature of the previous page. When a page returns fewer than the limit, you have reached the oldest transactions."
      },
      {
        "q": "Why does the pool's creation slot matter?",
        "a": "It dates the pool exactly and separates the opening price and liquidity from everything that happened later. It is also the reference for the first trades, which happened in or just after that slot."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-migration-transaction-slot-find.html",
        "t": "Find the slot where a pump.fun token migrated",
        "d": "The same walk, applied to the migration transaction."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "getSignaturesForAddress before and until",
        "d": "How to page an address's signature history correctly."
      },
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The program whose initialize instruction creates many launchpad pools."
      }
    ]
  },
  {
    "slug": "solana-lp-mint-authority-new-liquidity",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Liquidity · LP mint authority",
    "question": "How do I check an LP token's mint authority to see if new liquidity can still be minted?",
    "shortQ": "Read the LP mint account with getAccountInfo jsonParsed and look at mintAuthority: if it is null, no new LP can ever be minted and a burn of the supply is final; if an address is set, that authority can mint new LP tokens, so the pool's ownership can be diluted or expanded again",
    "title": "LP Mint Authority: Can New Liquidity Still Be Minted? | AutoCat",
    "desc": "Read the LP mint's mintAuthority: null means the LP supply is fixed and a burn is final; a live authority can mint new LP tokens and change the pool's ownership.",
    "keywords": "LP mint authority solana, lp mint mintAuthority null, can new liquidity be minted, check lp mint authority, lp burn not final, lp token mint authority revoked, pool lp supply fixed",
    "lede": "Burned LP is the strongest statement a pool can make — but only if the LP supply cannot be minted again. Every token mint has a mint authority, including the LP mint of a pool. If that authority is null, the LP supply is fixed and a burn is permanent. If an address still holds it, new LP tokens can be minted, which means the pool's ownership is not as fixed as the burn suggested.",
    "short": [
      {
        "b": "The LP mint has its own mint authority.",
        "t": "Read getAccountInfo on the LP mint and look at mintAuthority, the same field as any token mint."
      },
      {
        "b": "Null means fixed.",
        "t": "With mintAuthority null, the LP supply can never increase. A burn at the incinerator is final."
      },
      {
        "b": "A live authority can re-mint.",
        "t": "The authority can mint new LP tokens. That does not withdraw the pool by itself, but it changes who owns the pool and can dilute a burn."
      }
    ],
    "blocks": [
      {
        "h": "The check",
        "code": {
          "lines": [
            "getAccountInfo <LP_MINT> { encoding: 'jsonParsed' }",
            "// info.mintAuthority : '<address>' or null",
            "// info.supply        : total LP tokens",
            "// info.decimals      : LP decimals",
            "",
            "// null  -> LP supply fixed; a burn is final",
            "// set   -> that address can mint more LP via mintTo"
          ]
        }
      },
      {
        "h": "What each state means",
        "table": {
          "head": [
            "LP mint authority",
            "LP supply",
            "What it means"
          ],
          "rows": [
            [
              "Null",
              "100% at incinerator",
              "Permanently burned; strongest state"
            ],
            [
              "Null",
              "Part burned, part held",
              "The held part can be withdrawn; no new LP can be minted"
            ],
            [
              "Set to a wallet",
              "Held or partially burned",
              "The authority can mint new LP — the burn is not final"
            ],
            [
              "Set to a program",
              "Any",
              "A program controls LP minting; read what it does"
            ]
          ]
        }
      },
      {
        "h": "Why a live LP mint authority matters",
        "p": [
          "Minting LP tokens requires depositing liquidity into the pool, so it does not by itself let the authority take the pool's SOL out. What it does is change ownership: after a 100% burn, a fresh mint of LP tokens would give the minter a redeemable claim on the pool — which can then be withdrawn.",
          "That is why a burn without a revoked LP mint authority is described as a burn that can be re-minted. When you verify a pool, read the LP mint authority as well as the incinerator balance."
        ],
        "warn": "The LP mint authority is a different field from the token's mint authority. Check both: the token's mint controls supply, the LP mint controls ownership of the pool."
      }
    ],
    "faq": [
      {
        "q": "How do I check an LP token's mint authority on Solana?",
        "a": "Read the LP mint account with getAccountInfo jsonParsed and look at mintAuthority. Null means the LP supply is fixed; an address means that authority can still mint LP tokens."
      },
      {
        "q": "Does a live LP mint authority let someone pull the pool?",
        "a": "Not directly: minting LP requires adding liquidity. But it lets the minter hold a new redeemable claim on the pool that can then be withdrawn, which undoes a burn."
      },
      {
        "q": "Is burned LP final if the LP mint authority is still set?",
        "a": "No. The burn removed the existing LP tokens, but the live authority can mint new ones. A burn is final only when the incinerator holds the supply and the LP mint authority is null."
      },
      {
        "q": "Where do I find a pool's LP mint address?",
        "a": "The pool page on the DEX or an explorer lists the LP mint, and the pool account's data names it. It is also the mint created in the pool's initialization transaction."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "Why the LP mint authority decides whether a burn is final."
      },
      {
        "h": "/qa/solana-verify-lp-burned-incinerator.html",
        "t": "Verify LP burned at the incinerator",
        "d": "Comparing the LP supply with the incinerator's balance."
      },
      {
        "h": "/glossary/lp-burn.html",
        "t": "LP burn",
        "d": "What burning LP tokens does and when it is permanent."
      }
    ]
  },
  {
    "slug": "solana-migrated-pool-thinnest-first-hour",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Migration · Pool depth",
    "question": "Why is a newly migrated Solana pool at its thinnest during the first hour?",
    "shortQ": "The pool is seeded only with what the curve raised — about 85 SOL against the reserved tokens on a standard pump.fun curve — so its depth at the opening is exactly that; it deepens only as trading fees stay in the pool, so the first hour is the thinnest it will ever be",
    "title": "Why a Freshly Migrated Pool Is Thinnest at First | AutoCat",
    "desc": "A migrated pool opens with only the SOL the curve raised, so its depth is at its smallest then. Fees left in the pool deepen it over time; early sells meet the thinnest version.",
    "keywords": "migrated pool thin first hour, pump.fun pool depth after migration, why is liquidity thin after graduation, pumpswap pool depth, pool deepens fees burned LP, migration first hour slippage",
    "lede": "The pool a launchpad coin migrates into starts with exactly one deposit: the SOL the curve raised and the tokens it did not sell. There is no external liquidity provider yet and no accumulated fee income. So the depth at opening — about 85 SOL on a standard pump.fun curve — is the smallest it will be, and the first trades and sells land on that thin base.",
    "short": [
      {
        "b": "The seed is only the curve's proceeds.",
        "t": "The pool opens with the raised SOL and the reserved tokens. On a standard pump.fun curve that is about 85 SOL and about 206.9 million tokens."
      },
      {
        "b": "Nothing else adds depth at first.",
        "t": "There is no external LP position at minute zero. Any added liquidity or fees accrue after trading begins."
      },
      {
        "b": "Thin depth means big price impact.",
        "t": "A sell that was small against the curve can be several percent of the new pool and move the price sharply."
      }
    ],
    "blocks": [
      {
        "h": "What sets the opening depth",
        "table": {
          "head": [
            "Component",
            "At opening",
            "How it changes"
          ],
          "rows": [
            [
              "SOL side",
              "About 85 SOL (standard pump.fun curve)",
              "Grows as fees stay in the pool; falls as sellers take SOL out"
            ],
            [
              "Token side",
              "About 206.9 million reserved tokens",
              "Falls as buyers take tokens; rises as sellers return them"
            ],
            [
              "LP tokens",
              "Minted at creation and burned (pump.fun)",
              "No owner to add or remove liquidity"
            ],
            [
              "External LPs",
              "None at minute zero",
              "Can be added if the venue allows it"
            ]
          ]
        }
      },
      {
        "h": "Price impact on thin depth",
        "code": {
          "lines": [
            "// constant-product pool with SOL side Q and token side T",
            "// a sell of dT tokens: price fall = 1 - 1 / (1 + dT/T)^2",
            "",
            "// dT/T = 0.05 (5% of the token side)  ->  ~9.3% price fall",
            "// dT/T = 0.10                        ->  ~17.4%",
            "// dT/T = 0.25                        ->  ~36%",
            "",
            "// with ~85 SOL against ~206.9M tokens, a 10M token sell",
            "// is about 4.8% of the token side -> several percent move"
          ]
        }
      },
      {
        "h": "How the pool deepens",
        "p": [
          "With the LP tokens burned, the fees paid by traders stay in the pool reserves. Every trade adds a little to the pool's value, so depth grows over hours and days of volume rather than through a liquidity provider. A pool that has traded millions will be deeper than the one that opened.",
          "On venues where external LPs can add to the pool, new liquidity can arrive too. On PumpSwap the burned LP means the pool itself is the only owner."
        ],
        "warn": "Buying in the first minutes means buying against the thinnest liquidity the pool will ever have, from holders who paid less. Size the position against that depth — about half of the displayed liquidity, and smaller at the start."
      }
    ],
    "faq": [
      {
        "q": "Why is a migrated pool so thin at the start?",
        "a": "It is seeded only with the SOL the curve raised and the tokens it did not sell. On a standard pump.fun curve that is about 85 SOL; no external liquidity exists at the opening."
      },
      {
        "q": "Does a migrated pool get deeper over time?",
        "a": "Yes, if the LP tokens are burned: trading fees stay in the pool reserves and increase its depth. External liquidity can also be added where the venue allows it."
      },
      {
        "q": "How much does a sell move a freshly migrated pool?",
        "a": "On a constant-product pool the price fall is about 1 − 1/(1 + f)² where f is the fraction of the token side you sell. A sell of 5% of the token side moves the price about 9%."
      },
      {
        "q": "Is it better to wait after a migration?",
        "a": "Waiting lets fees deepen the pool and lets the first wave of cheap holders sell — at the cost of missing the move if there is one. What you should not do is ignore the depth because the chart looks liquid."
      }
    ],
    "links": [
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "The first hour after migration and why depth is the limit."
      },
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "What depth means for the size of trade a pool absorbs."
      },
      {
        "h": "/guides/calculate-amm-slippage-before-selling.html",
        "t": "Calculate AMM slippage before selling",
        "d": "The price-impact math for a thin pool."
      }
    ]
  },
  {
    "slug": "solana-token-locked-liquidity-unlock",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Liquidity · Unlock",
    "question": "What happens to a Solana token when its locked liquidity unlocks?",
    "shortQ": "The LP tokens held by the lock program become withdrawable by whoever the lock names — usually the team — so the liquidity can be pulled from that moment; it is a scheduled event, so read the unlock date and who receives the LP before it arrives rather than after the pool empties",
    "title": "When Locked Liquidity Unlocks on Solana | AutoCat",
    "desc": "At unlock the LP tokens become withdrawable by the lock's recipient, usually the team, who can then remove the liquidity. Read the date and recipient before it happens.",
    "keywords": "locked liquidity unlock, LP unlock date solana, what happens when liquidity unlocks, liquidity lock expires rug, unlock LP tokens team, lp lock unlock risk, solana liquidity unlock event",
    "lede": "Locked liquidity is a promise with an expiry date. Until the date, the LP tokens sit in a lock program and the pool cannot be withdrawn. When the lock unlocks, the tokens become the recipient's — usually the team that created the lock — and they can remove the liquidity in a transaction. Unlike a burn, the protection ends; the question is when, and for whom.",
    "short": [
      {
        "b": "Unlock makes the LP withdrawable.",
        "t": "At the unlock date the lock program allows the recipient to claim the LP tokens. From then on the pool's liquidity can be removed."
      },
      {
        "b": "The unlock is a scheduled event.",
        "t": "The date and the recipient are in the lock account. It is not a surprise; it is on chain before it happens."
      },
      {
        "b": "Check whether the unlock is partial.",
        "t": "Vesting locks release in tranches; each tranche is a smaller scheduled withdrawal rather than one pull."
      }
    ],
    "blocks": [
      {
        "h": "Reading the lock before the unlock",
        "code": {
          "lines": [
            "# who holds the LP tokens?",
            "getTokenLargestAccounts <LP_MINT>",
            "getMultipleAccounts <accounts> { encoding: 'jsonParsed' }",
            "// owner = lock program",
            "",
            "# read the lock account:",
            "//   recipient (who can claim)",
            "//   unlock / vesting schedule (dates and amounts)",
            "//   cancel authority (can it be released early?)",
            "",
            "# compare the unlock date with your holding period"
          ]
        }
      },
      {
        "h": "What happens at and after the unlock",
        "table": {
          "head": [
            "Moment",
            "What is possible",
            "What to watch"
          ],
          "rows": [
            [
              "Before unlock",
              "LP locked in the program",
              "Nothing can withdraw it unless the program allows a cancel"
            ],
            [
              "Unlock date",
              "Recipient can claim the LP tokens",
              "A claim transaction; LP moves to a wallet"
            ],
            [
              "After claim",
              "The wallet can withdraw the pool's SOL",
              "A large SOL outflow from the pool / LP burned or moved"
            ],
            [
              "Vesting tranches",
              "Part of the LP unlocks each period",
              "Each tranche is a smaller scheduled risk"
            ]
          ]
        }
      },
      {
        "h": "How to prepare",
        "ul": [
          "Put the unlock date on your calendar and decide what position you want to hold through it.",
          "Read who the recipient is: the team, the creator, or a multisig.",
          "Check whether the lock program has an administrative cancel or early-release function.",
          "Compare the pool's depth with your position: an unlock on a thin pool is a larger risk than on a deep one."
        ],
        "warn": "An unlock is not automatically a rug. Many projects unlock and keep the liquidity. What an unlock does guarantee is that the choice to withdraw becomes available to the recipient at that date."
      }
    ],
    "faq": [
      {
        "q": "What happens when locked liquidity unlocks on Solana?",
        "a": "The LP tokens held in the lock program become claimable by the recipient named in the lock — usually the team — who can then withdraw the pool's liquidity."
      },
      {
        "q": "Is an unlock the same as a rug?",
        "a": "No. An unlock gives the recipient the ability to withdraw. Many teams leave the liquidity in place; the risk is that the option exists from that date."
      },
      {
        "q": "How do I find a token's liquidity unlock date?",
        "a": "Find who holds the pool's LP tokens. If it is a lock program, open the lock account for that position and read the unlock or vesting schedule and the recipient."
      },
      {
        "q": "Can a lock be released before its date?",
        "a": "Only if the lock program has a cancel or early-withdraw instruction and someone with authority calls it. Read the lock account and the program's instructions to see whether that is possible."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "The unlock date, the cancel option and who controls the lock."
      },
      {
        "h": "/qa/solana-lp-locked-who-can-unlock.html",
        "t": "LP locked: who can unlock it",
        "d": "How to read a lock and tell a real one from a promise."
      },
      {
        "h": "/glossary/lp-burn.html",
        "t": "LP burn",
        "d": "Why a burn is permanent and a lock is not."
      }
    ]
  },
  {
    "slug": "solana-launchpad-quote-mint-usd1-bonk-sol",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Launchpad · Quote mint",
    "question": "Why do some new Solana tokens launch against USD1 or BONK instead of SOL?",
    "shortQ": "Launchpads such as Raydium LaunchLab and Meteora DBC let a platform configuration choose the quote mint, so a coin can be priced in USD1, USDC, BONK or another token; the curve, the graduation target and the migrated pool are all in that quote asset, and the SOL price is just a conversion",
    "title": "USD1 or BONK Instead of SOL: Launchpad Quote Mints | AutoCat",
    "desc": "Raydium LaunchLab and Meteora DBC launchpads can pair a coin with USD1, USDC, BONK or another quote mint. The curve and graduation are in that asset, not SOL.",
    "keywords": "launchpad quote mint, usd1 pair memecoin, bonk pair launchpad, letsbonk usd1, raydium launchlab quote mint, meteora dbc quote token, token launched in usdc curve, launchpad pair asset",
    "lede": "Most Solana memecoins launch against SOL, but not all. LaunchLab platform configurations and Meteora DBC configs can name a different quote mint: USD1, USDC, BONK, JUP or another token. The curve then buys and sells in that asset, the graduation threshold is counted in it, and the migrated pool becomes token/quote. The chart still shows a dollar price, but the mechanics are in the quote asset.",
    "short": [
      {
        "b": "The quote mint is configurable.",
        "t": "On Raydium LaunchLab the platform config and pool set the quote mint; on Meteora DBC the config sets the quote token and threshold. LetsBonk runs SOL, USD1 and BONK pairs."
      },
      {
        "b": "The curve and graduation are in that asset.",
        "t": "Buys pay in the quote asset, and the threshold to graduate is counted in it — 85 SOL on a SOL curve, 750 USDC on a USDC DBC config, and so on."
      },
      {
        "b": "The pool migrates as token/quote.",
        "t": "After graduation the liquidity is in the same quote asset. To value it in SOL you convert at the quote asset's own price."
      }
    ],
    "blocks": [
      {
        "h": "Which launchpads use which quote",
        "table": {
          "head": [
            "Launchpad",
            "Quote assets seen in late 2026"
          ],
          "rows": [
            [
              "pump.fun",
              "SOL (standard); other quote settings exist for some coins"
            ],
            [
              "LetsBonk.fun (Raydium LaunchLab)",
              "SOL, USD1, BONK, USELESS and other platform configs"
            ],
            [
              "Raydium LaunchLab",
              "Quote mint per platform config / pool"
            ],
            [
              "Meteora DBC",
              "SOL, USDC, JUP, TRUMP, VIRTUAL, USD1 and more (thresholds per config)"
            ]
          ]
        }
      },
      {
        "h": "What changes for a buyer",
        "p": [
          "First, the depth: the raised amount is in the quote asset, so a curve that raised 750 USDC opens a pool with about $750, not 85 SOL. Compare the pool's value with your position in whichever asset you hold.",
          "Second, the price: the token's dollar price is the quote price times the quote asset's dollar price. A '10x in BONK' is not a 10x in SOL unless BONK itself rose.",
          "Third, the route: to get SOL out you may have to swap through the quote asset, which adds a leg of fees and impact."
        ],
        "code": {
          "lines": [
            "# read the pool's quote mint to know which asset backs it",
            "getAccountInfo <POOL> { encoding: 'jsonParsed' }",
            "// the pool's vaults include the token mint and the quote mint",
            "",
            "# common quote mints:",
            "//  So11111111111111111111111111111111111111112  (wrapped SOL)",
            "//  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v  (USDC)",
            "//  USD1ttGY1N17NEEHLmELoaybftRBUSErhqYiQzvEmuB  (USD1)"
          ]
        }
      },
      {
        "h": "Why a launchpad would choose another quote",
        "ul": [
          "A stablecoin quote such as USD1 or USDC gives the coin a fixed-dollar price during the launch and a pool that does not move with SOL.",
          "A community-token quote such as BONK ties the launch to that community's holders and liquidity.",
          "A platform can run several configs with different quotes, each with its own fee and graduation threshold.",
          "The trade-off: a quote with thinner liquidity than SOL makes the exit route less direct."
        ],
        "warn": "A token quoted in another asset is not priced in SOL. Do not compare its SOL-denominated moves across venues without checking the quote mint of the pool you are reading."
      }
    ],
    "faq": [
      {
        "q": "Can a Solana memecoin launch against USD1 or BONK?",
        "a": "Yes. Raydium LaunchLab platform configs and Meteora DBC configs can set a quote mint other than SOL — USD1, USDC, BONK and others. LetsBonk runs SOL, USD1 and BONK pairs among its configs."
      },
      {
        "q": "What is the graduation threshold on a non-SOL curve?",
        "a": "It is set per configuration in the quote asset — for example 750 USDC or 1,500 JUP on Meteora DBC configs at the time of writing. Read the coin's config rather than assuming 85 SOL."
      },
      {
        "q": "Why is a token's price shown in dollars if it is quoted in USD1?",
        "a": "Trackers convert. The on-chain price is in the quote asset; the dollar figure is that asset's dollar price times the quote."
      },
      {
        "q": "How do I know which quote asset a pool uses?",
        "a": "Read the pool account and its vaults: one vault is the token mint and the other is the quote mint. The pair page also names the quote asset in the symbol, such as TOKEN/USDC."
      }
    ],
    "links": [
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How the curve prices buys in its quote asset."
      },
      {
        "h": "/glossary/raydium-cpmm.html",
        "t": "Raydium CPMM",
        "d": "The pool program that holds the token and its quote asset."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "The general curve-to-pool flow for launchpad coins."
      }
    ]
  },
  {
    "slug": "solana-pumpfun-unsold-curve-tokens-migration",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Migration",
    "question": "Where do the pump.fun tokens that never go on sale on the curve end up?",
    "shortQ": "They become the token side of the PumpSwap pool: a standard pump.fun coin mints 1 billion tokens, sells 793.1 million on the curve and holds back the remaining 206.9 million, which go with the raised SOL into the pool when the curve completes",
    "title": "Where Unsold pump.fun Curve Tokens Go at Migration | AutoCat",
    "desc": "The 206.9 million tokens never sold on a pump.fun curve go into the PumpSwap pool at migration alongside the raised SOL, forming the pool's token side.",
    "keywords": "pump.fun unsold tokens, 206.9 million pumpfun, where do remaining pump.fun tokens go, pumpfun migration liquidity tokens, 793.1 million curve supply, pump.fun reserved supply, pump.fun pool tokens",
    "lede": "A standard pump.fun coin mints 1 billion tokens but the bonding curve only ever sells 793.1 million of them. The other 206.9 million are not sold on the curve and not burned: they are held back to seed the pool. When the curve fills, those tokens and the SOL the curve raised go into a PumpSwap pool together — they are the token side of the liquidity.",
    "short": [
      {
        "b": "The billion splits in two.",
        "t": "793.1 million are the curve's sale allocation. 206.9 million are the reserved supply held off the curve."
      },
      {
        "b": "The reserved tokens seed the pool.",
        "t": "At migration they move into a PumpSwap pool alongside the raised SOL (about 85 SOL on a standard curve)."
      },
      {
        "b": "They are liquidity, not a windfall.",
        "t": "No one receives the 206.9 million as a payment. They are sold through the pool as buyers trade."
      }
    ],
    "blocks": [
      {
        "h": "The split and where each part goes",
        "table": {
          "head": [
            "Slice of the 1B supply",
            "Amount",
            "Where it ends up"
          ],
          "rows": [
            [
              "Sold on the curve",
              "793,100,000",
              "Distributed to curve buyers"
            ],
            [
              "Reserved for liquidity",
              "206,900,000",
              "PumpSwap pool's token side at migration"
            ],
            [
              "Curve at creation",
              "793.1M real reserves",
              "The only part the curve can sell"
            ],
            [
              "Pool at migration",
              "206.9M tokens + ~85 SOL",
              "The market after graduation"
            ]
          ]
        }
      },
      {
        "h": "Reading the split on chain",
        "code": {
          "lines": [
            "# curve account fields (standard pump.fun coin):",
            "// real_token_reserves starts at 793,100,000e6",
            "// token_total_supply = 1,000,000,000e6",
            "// virtual_token_reserves = 1,073,000,000e6",
            "",
            "# at completion, the curve's remaining tokens go to the pool:",
            "// 1B - 793.1M = 206.9M tokens",
            "// plus the raised SOL ~ 85 SOL",
            "",
            "# verify the pool's token vault balance after migration"
          ]
        },
        "after": [
          "The 206.9 million figure is what makes the fully diluted value continuous across migration: the pool holds the same token the curve sold, at the same implied price per token."
        ]
      },
      {
        "h": "What about non-standard launches?",
        "p": [
          "Other launchpads and pump.fun's other launch settings can split the supply differently. A Raydium LaunchLab pool config sets its own supply and graduation target; a Meteora DBC config sets its own token allocation for the migrated pool. The split above describes the standard SOL pump.fun coin at the time of writing.",
          "If you are checking a specific coin, read its curve account: the initial real token reserves and the total supply give the split directly."
        ],
        "warn": "The reserved 206.9 million are not a hidden allocation the team can sell. They are the pool's liquidity on the token side — but they do sit above every buyer as potential sell pressure when the pool trades."
      }
    ],
    "faq": [
      {
        "q": "How many pump.fun tokens are sold on the curve?",
        "a": "A standard pump.fun coin sells 793,100,000 of its 1 billion supply on the bonding curve. The remaining 206,900,000 are reserved for the pool."
      },
      {
        "q": "What happens to the 206.9 million unsold pump.fun tokens?",
        "a": "At migration they go into the PumpSwap pool alongside the raised SOL and form the pool's token side. They are sold through the pool as trades happen, not handed to anyone."
      },
      {
        "q": "Are the reserved tokens a team allocation?",
        "a": "No. They are liquidity for the pool that the migration creates. They are not paid to the creator, though they are part of the pool's sellable token balance."
      },
      {
        "q": "Do other launchpads split supply the same way?",
        "a": "Not necessarily. LaunchLab configs and Meteora DBC configs can set their own supply and allocation for migration. Read the coin's curve account and config."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-token-supply-1-billion.html",
        "t": "Why pump.fun supply is 1 billion",
        "d": "The mint's fixed supply and how it splits between curve and pool."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "What the migration moves and why the pool starts thin."
      },
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How the 793.1 million sale allocation is sold along the curve."
      }
    ]
  },
  {
    "slug": "solana-token-migration-liquidity-price-difference",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Migration · Price difference",
    "question": "Why does a freshly migrated token show a different price on the launchpad and the DEX?",
    "shortQ": "The launchpad page can still be showing the last curve price or be a step behind the indexer, while the DEX price comes from the new pool's reserves and includes the pool's fee and any price impact — and on some venues the quote mint differs, so compare the same asset on the same pool",
    "title": "Different Prices at Migration: Launchpad vs DEX | AutoCat",
    "desc": "Right after migration, the launchpad can show a stale curve price while the DEX reads the new pool. The pool's reserves and quote asset give the true price.",
    "keywords": "launchpad price different from dexscreener, pump.fun price after migration, token price different on launchpad and dex, stale curve price, migration price discrepancy, dex price vs launchpad price, pool price after graduation",
    "lede": "For a few minutes after a launchpad coin migrates, two pages can show two prices. One is the launchpad reading the last curve state or an index it has not updated yet; the other is the DEX reading the new pool's reserves. The migration opens the pool at the ratio the curve ended on, so a difference between them is almost always a timing or a quoting effect, not a different valuation.",
    "short": [
      {
        "b": "The launchpad can lag the pool.",
        "t": "The curve stops updating when the coin completes; the pool starts trading immediately. The launchpad page may show the last curve price until it switches."
      },
      {
        "b": "The DEX reads the pool.",
        "t": "The pool price is quote reserve ÷ token reserve. A quote also adds the pool fee and price impact for a trade size."
      },
      {
        "b": "Check the quote asset and the mint.",
        "t": "Two pages showing different tokens with the same ticker, or quoting in different assets, produce different numbers that mean different things."
      }
    ],
    "blocks": [
      {
        "h": "Where each price comes from",
        "table": {
          "head": [
            "Source",
            "What it reads",
            "Lags?"
          ],
          "rows": [
            [
              "Launchpad coin page",
              "Last curve state or launchpad index",
              "Yes, until it switches to the pool"
            ],
            [
              "DEX pair page",
              "Pool reserves after the latest indexed trade",
              "Yes, slightly, by indexing"
            ],
            [
              "RPC pool account",
              "Pool reserves right now",
              "No"
            ],
            [
              "Router quote",
              "Pool reserves plus fee and impact for your size",
              "No; size-specific"
            ]
          ]
        }
      },
      {
        "h": "Reading the true price from the pool",
        "code": {
          "lines": [
            "getAccountInfo <POOL> { encoding: 'jsonParsed' }",
            "// read the two vault balances: token side and quote side",
            "",
            "priceInQuote = quoteReserve / tokenReserve;",
            "priceInSol   = priceInQuote * (quoteAsset price in SOL);",
            "",
            "// a router quote for a sell of your size:",
            "//   quote output = pool output - fee, and includes price impact",
            "//   -> lower than spot price, by design"
          ]
        }
      },
      {
        "h": "Why the gap is usually small and brief",
        "p": [
          "The migration seeds the pool so its opening ratio matches the curve's last price (about 85 SOL against 206.9 million tokens on a standard pump.fun curve). So the two prices should be equal at the switch. A visible gap right after migration comes from the launchpad not having updated, from the DEX reading a trade that already landed, or from comparing a router quote with a spot price.",
          "A gap that persists minutes later is different: it means trades have moved the pool — often the first sellers — and the pool is the real price now, not the launchpad page."
        ],
        "warn": "If two pages show prices for the same ticker that never converge, check that you are looking at the same mint and the same quote asset. A different mint or a different pool is a different market."
      }
    ],
    "faq": [
      {
        "q": "Why do the launchpad and DexScreener show different prices after migration?",
        "a": "The launchpad can still show the last curve price or an index it has not updated, while the DEX reads the new pool. The pool is the live price; the gap closes once the launchpad switches."
      },
      {
        "q": "What is the real price of a freshly migrated token?",
        "a": "The pool's quote reserve divided by its token reserve, read from the pool account. A router quote for your size adds fee and price impact on top of that spot price."
      },
      {
        "q": "Does migration change the price?",
        "a": "No. The pool opens at the same ratio the curve ended on. Later moves come from trades into the pool."
      },
      {
        "q": "Why does a router quote show a worse price than the chart?",
        "a": "It is quoting a trade of your size, after the pool fee and price impact. The chart shows the spot price for an infinitesimal trade."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-price-jump-at-migration.html",
        "t": "Why a pump.fun token's price moves at migration",
        "d": "The opening pool ratio and what moves it in the first hour."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "How the curve's end price becomes the pool's opening price."
      },
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "How a pool's two reserves set its price."
      }
    ]
  },
  {
    "slug": "solana-gmgn-bundled-insider-tag-meaning",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "GMGN · Token tags",
    "question": "What do GMGN's 'bundled' and 'insider' tags mean for a Solana token?",
    "shortQ": "They are GMGN's heuristics, not on-chain labels: 'bundled' flags a share of supply bought together by wallets linked through funding or the same slot, and 'insider' flags wallets connected to the deployer or team — each is a warning to verify by tracing the wallets yourself, not a verdict",
    "title": "GMGN 'Bundled' and 'Insider' Tags Explained | AutoCat",
    "desc": "GMGN tags are heuristics: 'bundled' means wallets bought together, 'insider' means wallets linked to the team. Verify the claim by tracing funding and slots on chain.",
    "keywords": "gmgn bundled tag, gmgn insider tag meaning, gmgn token tags, gmgn bundled percentage, gmgn insider wallet, gmgn tag reliable, what does bundled mean gmgn, gmgn security check",
    "lede": "Trading terminals like GMGN put short tags on a token page — bundled, insider, sniper, dev sold. They are computed from public data by the terminal's own heuristics, not written on chain by the token program. They are useful as pointers: they tell you where to look. They are not proof. Opening the wallets behind the tag and tracing the funding and the slots is how you confirm it.",
    "short": [
      {
        "b": "Bundled means bought together.",
        "t": "GMGN's bundled figure estimates the share of supply bought by wallets that acted in the same slot or share a funder — one hand split across wallets."
      },
      {
        "b": "Insider means linked to the team.",
        "t": "Wallets connected to the deployer by funding or transfers, or buying before the coin was public, get flagged as insider holding."
      },
      {
        "b": "Tags are heuristics, not labels.",
        "t": "Shared exchange funders or tool defaults can cause false positives, and a careful operator can avoid the heuristic. Verify on chain."
      }
    ],
    "blocks": [
      {
        "h": "What the tags are trying to measure",
        "table": {
          "head": [
            "Tag",
            "What the terminal is estimating",
            "How to verify"
          ],
          "rows": [
            [
              "Bundled",
              "Share of supply bought by linked wallets (same slot, common funder)",
              "First-slot buyers; trace each wallet's funder; sum still-held balances"
            ],
            [
              "Insider",
              "Wallets tied to the deployer or team",
              "Compare funders and transfers with the deployer wallet"
            ],
            [
              "Sniper",
              "Wallets that bought in the first slots with bot-like fees",
              "Slot numbers and fee settings of the earliest buys"
            ],
            [
              "Dev sold",
              "The creator wallet's token balance",
              "Read the deployer's current token accounts for the mint"
            ]
          ]
        }
      },
      {
        "h": "How to verify a 'bundled' tag yourself",
        "code": {
          "lines": [
            "# 1. list the earliest buyers from the launch slot",
            "getSignaturesForAddress <MINT or CURVE> limit=1000",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# 2. for each early buyer wallet:",
            "getSignaturesForAddress <WALLET> limit=1000   # oldest = funding",
            "getTransaction <OLDEST_SIG> ...                # funder address",
            "",
            "# 3. group by funder and slot; sum current balances",
            "getTokenAccountsByOwner <WALLET> { mint: <MINT> } jsonParsed",
            "",
            "# the tag is confirmed when a group shares a funder",
            "# and holds a meaningful combined share"
          ]
        }
      },
      {
        "h": "Where the heuristic can be wrong",
        "ul": [
          "Exchange hot wallets fund many unrelated users, so a shared exchange funder can look like a bundle when it is not.",
          "Popular trading bots share fee presets, so identical fees are weak evidence on their own.",
          "The heuristics read public funding; an operator who layered the funding through fresh wallets may slip past.",
          "A tag is a snapshot: wallets that already sold are no longer a bundle of supply, even if the tag stays."
        ],
        "warn": "Do not make a decision from a tag alone. A 'bundled' tag on a token whose bundle already sold is harmless; a clean page on a token whose insider supply is still held is not."
      }
    ],
    "faq": [
      {
        "q": "What does the bundled tag on GMGN mean?",
        "a": "GMGN estimates that a share of the supply was bought by linked wallets — typically buying in the same slot or funded from one source. It is a heuristic derived from public data, not an on-chain label."
      },
      {
        "q": "What does the insider tag on GMGN mean?",
        "a": "Wallets connected to the deployer or team by funding or transfers, or that bought before the token was public, flagged as insider holding."
      },
      {
        "q": "Are GMGN tags reliable?",
        "a": "They are a useful pointer, not proof. Shared exchange funders and tool defaults can cause false positives, and careful operators can avoid them. Verify by tracing the wallets on chain."
      },
      {
        "q": "How do I check a bundled tag myself?",
        "a": "List the launch-slot buyers, trace each to its funding source, group wallets that share a funder, and sum what they still hold. That combined share is the real bundle overhang."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "The six signals behind a bundled tag, in the order they appear."
      },
      {
        "h": "/glossary/insider-wallet.html",
        "t": "Insider wallet",
        "d": "What makes a wallet an insider holding."
      },
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "What a bundle is and how it hides supply."
      }
    ]
  },
  {
    "slug": "solana-photon-dev-sniper-badge-meaning",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Photon · Token badges",
    "question": "What do the dev-holding and sniper badges on Photon mean for a new Solana token?",
    "shortQ": "They are the trading terminal's summaries of public data: dev holding is the creator wallet's share of the token (its launch buy and anything it added since), and sniper holding is the share bought by wallets in the first slots — both are estimates to confirm on the mint, the holder list and the creation transaction",
    "title": "Photon Dev and Sniper Badges Explained | AutoCat",
    "desc": "Photon's dev badge shows the creator wallet's token share and its sniper badge estimates first-slot buyer holdings. Both are summaries to verify on chain.",
    "keywords": "photon dev holding, photon sniper badge, photon token analysis, photon dev percentage, photon sniper percentage, photon trading terminal badges, dev holding meaning, sniper holding meaning",
    "lede": "Photon and similar Solana trading terminals summarise a token's early ownership in a few badges: dev holding, sniper holding, top holders, market cap. They are read from public data and they are genuinely useful as a first look — the dev's share is the creator wallet's balance and the sniper figure is an estimate of what the first-slot buyers hold. Like any terminal summary, they tell you where to check, not what to conclude.",
    "short": [
      {
        "b": "Dev holding is the creator wallet's share.",
        "t": "It comes from the creator's balance for the mint: the launch buy plus any later buys, minus any sells. Read it directly on the deployer wallet."
      },
      {
        "b": "Sniper holding estimates early buyers.",
        "t": "It is the share bought by wallets in the first slots. It changes as those wallets sell; a high badge that has since sold is no longer an overhang."
      },
      {
        "b": "Verify both from the source.",
        "t": "The deployer's token accounts and the launch-slot transactions give the exact figures; the badge is a convenience summary."
      }
    ],
    "blocks": [
      {
        "h": "What the badges are built from",
        "table": {
          "head": [
            "Badge",
            "Public data behind it",
            "How to verify"
          ],
          "rows": [
            [
              "Dev holding",
              "Creator wallet's balance for the mint",
              "getTokenAccountsByOwner on the deployer / creator wallet"
            ],
            [
              "Sniper holding",
              "Balances of wallets that bought in the first slots",
              "First-slot transactions and those wallets' current balances"
            ],
            [
              "Top holders",
              "Largest token accounts excluding the pool",
              "getTokenLargestAccounts with owners"
            ],
            [
              "LP / liquidity",
              "Pool reserves and LP ownership",
              "Pool account and LP mint"
            ]
          ]
        }
      },
      {
        "h": "Reading the dev wallet yourself",
        "code": {
          "lines": [
            "# deployer = fee payer of the creation transaction",
            "getSignaturesForAddress <MINT> limit=1000",
            "getTransaction <OLDEST_SIG> ...   # accountKeys[0]",
            "",
            "# the creator wallet's current balance for the mint:",
            "getTokenAccountsByOwner <DEPLOYER> { mint: <MINT> } jsonParsed",
            "// sum uiAmount -> dev holding now",
            "",
            "# the launch buy: token balance credited in the creation tx"
          ]
        }
      },
      {
        "h": "Where the badges can mislead",
        "ul": [
          "Dev holding covers one wallet. The deployer may hold through other wallets it funded — those show up as top holders or snipers instead.",
          "Sniper holding is a snapshot: bots that bought and sold in the first minutes leave a high badge behind a sold position.",
          "Sniper wallets that have not sold are the overhang; the badge alone does not say which they are.",
          "A high dev holding is not automatically bad — it is the creator's stake — but it is exposure that can be sold."
        ],
        "warn": "A low dev-holding badge does not mean the team has no position. Check the deployer's funding tree and the top holders, not only the creator wallet."
      }
    ],
    "faq": [
      {
        "q": "What does dev holding mean on Photon?",
        "a": "The creator wallet's share of the token's supply, read from its current balance for the mint. It includes the launch buy and anything added since, minus sells."
      },
      {
        "q": "What does the sniper badge mean on Photon?",
        "a": "An estimate of the share held by wallets that bought in the first slots after the pool or curve opened. It changes as those wallets sell."
      },
      {
        "q": "Is a high dev holding bad?",
        "a": "It is a large creator stake that can be sold. Whether it is bad depends on how much the pool can absorb and whether the creator has sold into previous tokens."
      },
      {
        "q": "How do I verify a dev-holding figure?",
        "a": "Read the deployer wallet from the creation transaction and call getTokenAccountsByOwner for the mint. Sum the balances, and also check wallets the deployer funded."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-sniper-bot-detection.html",
        "t": "Spot a Solana sniper bot",
        "d": "How the first-slot buys behind a sniper figure work."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to measure the early holders' remaining share."
      },
      {
        "h": "/qa/solana-photon-sol-priority-fee-setting.html",
        "t": "Photon priority fee setting",
        "d": "The fee settings Photon adds to your own trades."
      }
    ]
  },
  {
    "slug": "solana-bubblemaps-cluster-meaning",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Bubblemaps · Clusters",
    "question": "What does a connected cluster on Bubblemaps mean for a Solana token?",
    "shortQ": "Bubblemaps draws wallets as bubbles and links them when tokens or SOL moved between them, so a connected cluster is a group of holders linked by transfers — it often means one operator controls them, but a link can also come from an exchange or a shared service, so read the cluster's share and its actual connections",
    "title": "Bubblemaps Clusters on Solana: What They Mean | AutoCat",
    "desc": "Bubblemaps links wallets that transacted with each other. A connected cluster often means one controller, but links can come through exchanges; check the cluster's share.",
    "keywords": "bubblemaps cluster meaning, bubblemaps solana, connected wallets bubblemaps, bubble map crypto clusters, what does bubblemaps show, cluster share token, wallet transfer links",
    "lede": "Bubblemaps is a visualisation: each wallet holding the token is a bubble sized by its balance, and two bubbles are joined when tokens or SOL have moved between them. A connected cluster is a set of wallets linked that way. Often that is one operator moving funds between its wallets — the bundle behind a wide holder list — but a link can also be a payment, an exchange withdrawal or a shared service, so the picture is evidence to read, not a verdict.",
    "short": [
      {
        "b": "Links are transfers between wallets.",
        "t": "Bubbles are joined when tokens or SOL moved between the addresses. A cluster is a connected set of wallets."
      },
      {
        "b": "A cluster often means one hand.",
        "t": "Wallets that transfer to each other and hold the token together usually share a controller. Read the cluster's combined share of supply."
      },
      {
        "b": "Links have innocent causes too.",
        "t": "An exchange withdrawal, a payment for a service or a shared launch tool can connect unrelated wallets. Read what the edges actually are."
      }
    ],
    "blocks": [
      {
        "h": "What the map shows and what to read from it",
        "table": {
          "head": [
            "Map feature",
            "What it represents",
            "What to check"
          ],
          "rows": [
            [
              "Bubble size",
              "The wallet's token balance",
              "Share of supply after excluding the pool"
            ],
            [
              "Edge between bubbles",
              "A transfer of tokens or SOL",
              "When, how much, and in which direction"
            ],
            [
              "Connected cluster",
              "Wallets linked by such transfers",
              "Combined share and whether the link is an exchange"
            ],
            [
              "Isolated bubble",
              "A wallet with no links shown",
              "Could still share a funder that the map did not draw"
            ]
          ]
        }
      },
      {
        "h": "Verifying a cluster on chain",
        "code": {
          "lines": [
            "# for a wallet in the cluster, walk its history",
            "getSignaturesForAddress <WALLET> limit=1000",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "// read the counterparties of transfers in and out",
            "# and the wallet's oldest transaction -> funder",
            "",
            "# sum the cluster's current balances:",
            "getTokenAccountsByOwner <WALLET> { mint: <MINT> }",
            "// compare with the pool's SOL side"
          ]
        }
      },
      {
        "h": "How to read the cluster's share",
        "p": [
          "A cluster is only a risk in proportion to what it controls. Add the balances of the wallets in the cluster and compare that total with the free float (supply minus pool, burn and exchange vaults) and with the pool's SOL side. A cluster holding 2% is a detail; one holding 25% is the main fact about the token.",
          "Also check whether the cluster has been selling: its combined balance falling while new buyers appear is distribution, whatever the map shows."
        ],
        "warn": "A map that shows few connections is not proof of independent holders: the links may be in funding (SOL sent before the token buy) rather than in token transfers, and the map may only draw some of them."
      }
    ],
    "faq": [
      {
        "q": "What does a cluster on Bubblemaps mean?",
        "a": "A connected group of wallets that transferred tokens or SOL between each other. It usually means those wallets share a controller, though an exchange or service can also create links."
      },
      {
        "q": "Is a Bubblemaps cluster proof of a bundle?",
        "a": "No, it is evidence. Confirm by reading the transfers and the funding source of the wallets; then sum the cluster's share against the pool depth."
      },
      {
        "q": "Why are some wallets isolated on the map?",
        "a": "They had no direct token or SOL transfer with another holder that the map draws. They could still share a funder that was not shown, so a missing edge is not proof of independence."
      },
      {
        "q": "How much cluster supply is dangerous?",
        "a": "Compare the cluster's combined tokens with the pool's SOL side. If selling the cluster's share takes out most of the pool, it is a large overhang."
      }
    ],
    "links": [
      {
        "h": "/guides/check-solana-wallet-sybil-cluster.html",
        "t": "Check a Solana wallet sybil cluster",
        "d": "Funding trees and fee behaviour behind a cluster."
      },
      {
        "h": "/glossary/sybil-cluster.html",
        "t": "Sybil cluster",
        "d": "What a cluster of wallets means for a token."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to turn a cluster into a share of the float."
      }
    ]
  },
  {
    "slug": "solana-dexscreener-boost-what-it-proves",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "DexScreener · Boost",
    "question": "What does a DexScreener token boost do, and does it mean the token is legitimate?",
    "shortQ": "A DexScreener boost is a paid promotion that buys visibility on the tracker — trending spots and a boost badge — and anyone can buy it for any token, so it says nothing about the token's authorities, liquidity or holders and should never be read as a safety signal",
    "title": "DexScreener Boosts: What They Do and Don't Prove | AutoCat",
    "desc": "A DexScreener boost is a paid promotion for visibility. Anyone can buy one for any token, so it proves nothing about the token's safety, liquidity or holders.",
    "keywords": "dexscreener boost meaning, what does boosting a token do, dexscreener boost legit, paid promotion dexscreener, dexscreener trending paid, boost badge meaning, dexscreener token boost proof",
    "lede": "DexScreener's boost feature lets a project (or anyone) pay to put a token in front of more people: a boost badge and better placement in lists and trending views. It is advertising, not an audit. A boost changes how many eyes see the pair, not a single fact about the token's mint, liquidity ownership or holder distribution.",
    "short": [
      {
        "b": "A boost buys visibility.",
        "t": "Boosted tokens get a badge and better placement on lists. The money goes to the tracker for promotion."
      },
      {
        "b": "Anyone can buy one.",
        "t": "There is no safety review before a boost. A token with a live mint authority or a bundle can be boosted like any other."
      },
      {
        "b": "It proves nothing about safety.",
        "t": "Read the mint, the LP and the holders; the badge is about attention, not about the token's risk."
      }
    ],
    "blocks": [
      {
        "h": "What a boost changes and what it doesn't",
        "table": {
          "head": [
            "Thing",
            "Changed by a boost?",
            "Where to check instead"
          ],
          "rows": [
            [
              "Visibility in lists / trending",
              "Yes",
              "The badge and placement"
            ],
            [
              "Mint or freeze authority",
              "No",
              "The mint account"
            ],
            [
              "LP burned or locked",
              "No",
              "LP mint and incinerator balance"
            ],
            [
              "Holder distribution",
              "No",
              "Holder list and clusters"
            ],
            [
              "Token info / socials listing",
              "Separate from a boost",
              "DexScreener token info update (also paid)"
            ]
          ]
        }
      },
      {
        "h": "Why boosted tokens can still be traps",
        "p": [
          "A boost is most cost-effective for a token that needs attention — including a new launch with no organic volume or a copy trying to look official. The badge gives a token a look of legitimacy it has not earned, and paid placement can put it in front of people who take placement as a signal.",
          "The same goes for other 'paid' or 'promoted' placements on trackers and aggregators: they are marketing. The checks remain the mint, the pool and the holders."
        ],
        "code": {
          "lines": [
            "# the checks a boost does not replace:",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "//   mintAuthority, freezeAuthority, Token-2022 extensions",
            "// pool LP mint -> incinerator balance, LP mintAuthority",
            "// holder list -> top owners, clusters, pool depth"
          ]
        }
      },
      {
        "h": "What a boost does tell you",
        "p": [
          "It tells you someone spent money to promote the token, which is worth knowing: a team that pays for promotion has an interest in attention. It does not say who spent it — a community can boost a token too — or whether the attention is backed by anything.",
          "If a boosted token still has an unlocked mint authority or a bundle overhang, the boost was money spent to bring buyers to a risky token. That is the only conclusion a badge supports."
        ],
        "warn": "Never buy a token because it is boosted or trending. Visibility is bought; safety is read from the mint, the pool and the holders."
      }
    ],
    "faq": [
      {
        "q": "What does a DexScreener boost do?",
        "a": "It is a paid promotion that gives a token a boost badge and better placement in lists and trending views, increasing how many people see the pair."
      },
      {
        "q": "Does a DexScreener boost mean the token is safe?",
        "a": "No. Anyone can buy a boost for any token; there is no safety review. It changes visibility only — authorities, liquidity and holders are unchanged."
      },
      {
        "q": "Can I boost a token myself?",
        "a": "Yes, boosts are purchasable by anyone, including a community. That is why a boost says nothing about who vouches for the token."
      },
      {
        "q": "What is the difference between a boost and updating token info?",
        "a": "A boost buys placement and attention. Updating token info is a separate paid service for the token's profile and socials. Neither is a safety check."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "DexScreener token info update",
        "d": "Why DexScreener asks for payment to update a token's info or socials."
      },
      {
        "h": "/guides/dexscreener-filters-for-solana.html",
        "t": "DexScreener filters for Solana",
        "d": "What the pair page shows and where its checks stop."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "The mint, pool and holder checks a badge cannot replace."
      }
    ]
  },
  {
    "slug": "solana-dexscreener-makers-buyers-sellers",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "DexScreener · Trade stats",
    "question": "What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?",
    "shortQ": "Makers counts the distinct wallets that traded the pair in the window, buyers counts the wallets that bought and sellers the wallets that sold — a wallet can be both — so the numbers describe breadth of activity, not demand, and a few wallets cycling trades can inflate them",
    "title": "DexScreener Makers, Buyers and Sellers Explained | AutoCat",
    "desc": "Makers counts distinct trading wallets, buyers and sellers split them by side. They measure breadth of activity, not real demand; wash trading inflates them.",
    "keywords": "dexscreener makers meaning, dexscreener buyers sellers, what are makers on dexscreener, dexscreener transactions buyers sellers, maker count meaning, dex pair buyers vs sellers, dexscreener stats explained",
    "lede": "The transaction counters on a pair page summarise who traded. Makers is the number of distinct wallets that made a trade in the selected window; buyers and sellers split those wallets by which side they took. The numbers can overlap — a wallet that bought and sold counts in both — and they count addresses, not people. Read as breadth of activity, they are useful; read as demand, they mislead.",
    "short": [
      {
        "b": "Makers is distinct wallets.",
        "t": "It counts the wallets that traded the pair in the window, not the number of trades. One bot trading a thousand times is one maker."
      },
      {
        "b": "Buyers and sellers can overlap.",
        "t": "A wallet that bought and then sold counts in both. High buyers and sellers with few makers means the same wallets are cycling."
      },
      {
        "b": "They can be inflated.",
        "t": "Wash trading across many wallets, or a volume bot, raises the counts without real demand. Check whether the same wallets are on both sides."
      }
    ],
    "blocks": [
      {
        "h": "Reading the counters together",
        "table": {
          "head": [
            "What you see",
            "What it suggests",
            "What to check"
          ],
          "rows": [
            [
              "Many makers, buyers > sellers",
              "Broad buying interest",
              "Check whether the makers are linked wallets"
            ],
            [
              "Buyers ≈ sellers ≈ makers",
              "Same wallets on both sides",
              "Likely wash trading or bots cycling"
            ],
            [
              "Few makers, high volume",
              "One or a few wallets doing many trades",
              "Bots or wash trading"
            ],
            [
              "Many makers, tiny average trade",
              "Dust or bots",
              "Check trade sizes and holder balances"
            ],
            [
              "Makers falling, volume rising",
              "Volume concentrated in fewer hands",
              "Read the trade list for the biggest wallets"
            ]
          ]
        }
      },
      {
        "h": "Checking whether the makers are real",
        "code": {
          "lines": [
            "# recent trades on the pair:",
            "getSignaturesForAddress <POOL> limit=200",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "// build sets: buyer owners, seller owners from token balance changes",
            "// intersection of the two sets = wallets on both sides",
            "",
            "# if overlap is most of both sets, the 'market' is a small group",
            "# trading with itself; makers count was inflated by the same wallets"
          ]
        }
      },
      {
        "h": "What the counters are good for",
        "p": [
          "They are a quick breadth check. A pair with thousands of makers over a day has many distinct participants; one with a handful of makers and big volume is concentrated. Watch the ratio of makers to volume and the overlap of buyers and sellers.",
          "Remember they count addresses, not people: a sybil cluster or a bundle of fresh wallets gives many makers for one controller. The holder concentration and funding trace are the tiebreaker."
        ],
        "warn": "Buyers outnumbering sellers is not a bullish signal on its own. The same wallets can appear on both sides, and the counts are easy to inflate with cheap trades."
      }
    ],
    "faq": [
      {
        "q": "What does 'makers' mean on DexScreener?",
        "a": "The number of distinct wallets that traded the pair in the selected time window. It counts wallets, not trades, so one bot making many trades is one maker."
      },
      {
        "q": "What are buyers and sellers on a DexScreener pair?",
        "a": "The distinct wallets that bought and that sold in the window. A wallet that did both appears in both numbers."
      },
      {
        "q": "Can the buyer and seller counts be faked?",
        "a": "They can be inflated with wash trading across many wallets or a volume bot. Check whether the same wallets are on both sides of the trades."
      },
      {
        "q": "Is more buyers than sellers a buy signal?",
        "a": "Not by itself. The numbers overlap and count addresses, not people; check the overlap, the trade sizes and whether the wallets are linked."
      }
    ],
    "links": [
      {
        "h": "/guides/dexscreener-filters-for-solana.html",
        "t": "DexScreener filters for Solana",
        "d": "Which pair metrics are easy to manufacture and which are harder."
      },
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "How volume and counts are inflated by trading with yourself."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "The holder side of the same question: who actually owns the supply."
      }
    ]
  },
  {
    "slug": "solana-rugcheck-lp-burned-locked-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "RugCheck · LP status",
    "question": "How does RugCheck decide whether a Solana token's LP is burned or locked?",
    "shortQ": "It reads the pool's LP mint and who holds the LP tokens: supply sitting at the incinerator address is reported as burned, supply held by a lock program as locked with the unlock, and supply in a wallet as not locked — so the result is only as good as the pool it inspected and the LP mint authority behind it",
    "title": "How RugCheck Verifies Burned or Locked LP | AutoCat",
    "desc": "RugCheck compares the pool's LP supply with the incinerator and lock-program balances. Verify the same numbers on the main pool and check the LP mint authority.",
    "keywords": "rugcheck lp burned, rugcheck lp locked, how rugcheck checks lp, rugcheck lp status meaning, is lp burned rugcheck, lp locked badge verification, rugcheck liquidity check",
    "lede": "RugCheck's LP section answers a simple question from public data: who holds the pool's LP tokens? It reads the LP mint, its total supply and the holders. Tokens at the incinerator are burned; tokens in a lock program are locked, usually with an unlock date; tokens in a wallet are held. It is arithmetic on the pool it looked at — and a few caveats follow from that.",
    "short": [
      {
        "b": "It reads the LP mint holders.",
        "t": "Burned means the incinerator holds the LP supply; locked means a lock program does; anything else sits in a wallet or position."
      },
      {
        "b": "The pool it inspected matters.",
        "t": "A token can have several pools. Make sure the burned or locked LP RugCheck reports is for the pool that carries the volume."
      },
      {
        "b": "The LP mint authority is separate.",
        "t": "A burn is final only if the LP mint's mintAuthority is null. A live authority can mint new LP tokens later."
      }
    ],
    "blocks": [
      {
        "h": "The same check you can run",
        "code": {
          "lines": [
            "# the pool RugCheck inspected — read its LP mint:",
            "getTokenSupply <LP_MINT>",
            "",
            "# burned?",
            "getTokenAccountsByOwner 1nc1nerator11111111111111111111111111111111 \\",
            "  { mint: <LP_MINT> } jsonParsed",
            "//   incinerator balance == LP supply => burned",
            "",
            "# locked?",
            "getTokenLargestAccounts <LP_MINT>",
            "getMultipleAccounts <accounts> { encoding: 'jsonParsed' }",
            "//   owner is a lock program => read the lock account for the unlock date",
            "",
            "# final?",
            "getAccountInfo <LP_MINT> { encoding: 'jsonParsed' }",
            "//   mintAuthority === null"
          ]
        }
      },
      {
        "h": "What each status leaves open",
        "table": {
          "head": [
            "RugCheck LP status",
            "What it means",
            "What it does not cover"
          ],
          "rows": [
            [
              "LP burned",
              "Incinerator holds the LP supply",
              "LP mint authority could still be live; other pools may not be burned"
            ],
            [
              "LP locked",
              "A lock program holds the LP; read the date",
              "Early cancel authority, unlock date, which pool"
            ],
            [
              "LP in wallet",
              "A wallet can withdraw",
              "Whether that wallet is the team"
            ],
            [
              "No LP data",
              "No pool found or not indexed",
              "Check whether the token is still on a curve"
            ]
          ]
        }
      },
      {
        "h": "Why you still run the check yourself",
        "p": [
          "RugCheck picks a pool and reports what it finds. If the token has a burned tiny pool and a main pool with LP in a wallet, the report depends on which one it read. Reading the LP of the pool on the pair page's top row by liquidity avoids that.",
          "The report also does not see the LP mint authority unless it checks it. A burn with a live LP mint authority is not final; confirm both before treating the liquidity as locked."
        ],
        "warn": "RugCheck's LP status is about the liquidity mechanism only. Mint authority, freeze authority, Token-2022 extensions and insider supply are separate checks it reports elsewhere or not at all."
      }
    ],
    "faq": [
      {
        "q": "How does RugCheck determine if LP is burned?",
        "a": "It reads the pool's LP mint supply and compares it with the balance at the incinerator address. If the incinerator holds the supply, the LP is reported as burned."
      },
      {
        "q": "What does 'LP locked' mean on RugCheck?",
        "a": "The LP tokens are held by a lock program rather than the incinerator. Read the lock account for the unlock date and whether an admin can release it early."
      },
      {
        "q": "Can RugCheck report burned LP while the LP is not really safe?",
        "a": "Yes, in two ways: it may have inspected a small pool while the main pool's LP is held in a wallet, and the LP mint authority may still be live so new LP can be minted."
      },
      {
        "q": "How do I confirm RugCheck's LP status myself?",
        "a": "On the pool that carries the volume, read the LP mint's total supply, the incinerator's balance of that LP mint and the LP mint authority. The three reads take a minute."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "The on-chain check behind a burn or lock status."
      },
      {
        "h": "/qa/solana-rugcheck-danger-top-holders-pct.html",
        "t": "RugCheck danger top-holder percentage",
        "d": "What the concentration warning means and what it cannot prove."
      },
      {
        "h": "/glossary/rug-check-score.html",
        "t": "Rug check score",
        "d": "What a token risk score summarises."
      }
    ]
  },
  {
    "slug": "solana-moonshot-bonding-curve-progress-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Moonshot · Curve progress",
    "question": "How do I see how far along a Moonshot token is on its bonding curve?",
    "shortQ": "The Moonshot coin page shows the curve progress, and the same fact is on chain: the coin's curve account records the tokens sold from its sale allocation, so progress is tokens sold ÷ sale allocation — 100% means the coin graduates to a Raydium pool",
    "title": "Check a Moonshot Token's Bonding Curve Progress | AutoCat",
    "desc": "Moonshot's coin page shows curve progress, and the curve account records the same number: tokens sold over the sale allocation. 100% triggers Raydium migration.",
    "keywords": "moonshot curve progress, moonshot bonding curve check, moonshot token graduated, moonshot progress percentage, moonshot curve account, how far along moonshot coin, moonshot graduation",
    "lede": "Moonshot coins trade on a bonding curve until they graduate. The coin's page shows a progress figure, and like any launchpad curve it is supply sold against the curve's sale allocation: the percentage of the tokens reserved for the curve that buyers have taken. On chain the curve account stores the same reserve state, so you can check the page against the account.",
    "short": [
      {
        "b": "Progress is tokens sold on the curve.",
        "t": "The curve has a fixed sale allocation. Progress is the share of it already bought; 100% completes the curve."
      },
      {
        "b": "The page and the account agree.",
        "t": "The Moonshot coin page summarises the curve account. When they differ, the account is the source."
      },
      {
        "b": "100% means migration to Raydium.",
        "t": "A completed curve moves the remaining tokens and the raised SOL into a Raydium pool; the mint stays the same."
      }
    ],
    "blocks": [
      {
        "h": "Reading progress on chain",
        "code": {
          "lines": [
            "# find the coin's curve account:",
            "// from the Moonshot coin page or the coin's creation transaction,",
            "// or the program account that holds the coin's reserve state",
            "getAccountInfo <CURVE> { encoding: 'base64' }",
            "",
            "// the curve state gives tokens still for sale and the quote raised;",
            "// progress = tokensSold / saleAllocation",
            "// complete when the sale allocation is exhausted",
            "",
            "// after graduation the curve is closed and the market is the Raydium pool"
          ]
        }
      },
      {
        "h": "What the percentage means",
        "table": {
          "head": [
            "Progress",
            "State",
            "What to ask"
          ],
          "rows": [
            [
              "Under 40%",
              "Early, thin price discovery",
              "Is there a reason for volume to arrive?"
            ],
            [
              "40–85%",
              "Middle of the curve",
              "Who bought the first part and still holds?"
            ],
            [
              "85–99%",
              "Migration approaching; price near its high",
              "Will the cheap holders sell into the Raydium pool?"
            ],
            [
              "100% / graduated",
              "Raydium pool live",
              "How deep is the pool and what is the insider share?"
            ]
          ]
        }
      },
      {
        "h": "What to check besides the bar",
        "ul": [
          "The curve's sale allocation: it is set by the launch configuration; read it rather than assuming a number.",
          "The holder concentration on the curve: a curve whose early slots went to one cluster is a sell wall at migration.",
          "The rising price near completion: late curve buyers pay the highest price and arrive at the pool with the worst cost basis.",
          "Whether the coin has already graduated: a completed Moonshot curve points at a Raydium pool."
        ],
        "warn": "A curve near 100% is not safer than one at 40%; it is closer to a different set of rules. The last few percent is where the price is highest and the cheap supply is deciding whether to sell."
      }
    ],
    "faq": [
      {
        "q": "How do I check a Moonshot token's bonding curve progress?",
        "a": "Read the progress shown on the Moonshot coin page, and verify it against the coin's curve account on chain: progress is the share of the curve's sale allocation already bought."
      },
      {
        "q": "What happens when a Moonshot curve reaches 100%?",
        "a": "The coin graduates: the curve stops selling and the raised SOL and remaining tokens move into a Raydium pool. The token keeps its mint address."
      },
      {
        "q": "Does curve progress predict the price after graduation?",
        "a": "No. It is supply sold. The post-migration price depends on the pool's depth and how much of the cheap supply the early holders sell."
      },
      {
        "q": "Where do I trade a Moonshot coin after graduation?",
        "a": "On Raydium or through a DEX router, using the token's mint address to find the pool that carries the volume."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-moonshot-token-migrated-raydium-sell.html",
        "t": "My Moonshot token migrated",
        "d": "Where a graduated Moonshot coin goes and how to sell it."
      },
      {
        "h": "/qa/solana-bonding-curve-progress-percentage-meaning.html",
        "t": "What curve progress means",
        "d": "Why the percentage is supply sold, not demand."
      },
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How sale supply and price relate on a launchpad curve."
      }
    ]
  },
  {
    "slug": "solana-token-creation-tx-creator-address-find",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "On-chain · Creator",
    "question": "How do I find the creation transaction and creator address of a Solana token?",
    "shortQ": "Walk the mint's signatures back to the oldest transaction with getSignaturesForAddress: that is the creation transaction, and its fee payer and signer — accountKeys[0] — is the deployer; the launchpad's creator field and the metadata's creators list name the creator wallet as recorded",
    "title": "Find a Solana Token's Creation Tx and Creator | AutoCat",
    "desc": "The mint's oldest signature is the creation transaction; its fee payer is the deployer. The launchpad creator field and metadata creators confirm the creator wallet.",
    "keywords": "solana token creation transaction, find token creator address, deployer wallet find, getSignaturesForAddress oldest mint, who created this solana token, token creation slot, creator of spl token",
    "lede": "A token's creation transaction is the first transaction on its mint: the one that created the mint account and its metadata or curve. The wallet that signed and paid for it is the deployer. That address is the anchor for every other check — its launch buy, its other tokens, who it funded. Finding it takes one signature walk or one look at the launchpad's creator field.",
    "short": [
      {
        "b": "The mint's oldest signature is the creation.",
        "t": "getSignaturesForAddress on the mint returns newest first; page back with before until the oldest comes back."
      },
      {
        "b": "The fee payer is the deployer.",
        "t": "In that transaction, accountKeys[0] is the fee payer and signer — the wallet that created the token. It is public and permanent."
      },
      {
        "b": "The creator field confirms it.",
        "t": "Launchpad pages show the creator wallet, and Metaplex metadata has a creators list. They usually match the deployer."
      }
    ],
    "blocks": [
      {
        "h": "The walk",
        "code": {
          "lines": [
            "getSignaturesForAddress <MINT> limit=1000",
            "# page with before=<oldest signature> until a short page comes back;",
            "# the oldest signature is the creation transaction",
            "",
            "getTransaction <CREATE_SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "// result.slot, result.blockTime",
            "// accountKeys[0]               -> fee payer = deployer",
            "// instructions / innerInstructions -> create mint, create metadata/curve",
            "",
            "// confirm on a launchpad: the coin page shows the creator wallet"
          ]
        },
        "after": [
          "If the mint was created through a tool or factory, the fee payer may be the tool's wallet rather than the creator. The launchpad's creator field and the metadata creators list show the creator as recorded."
        ]
      },
      {
        "h": "Other places the creator is named",
        "table": {
          "head": [
            "Source",
            "What it shows",
            "Caveat"
          ],
          "rows": [
            [
              "Creation transaction fee payer",
              "The deployer wallet",
              "Can be a tool or factory wallet"
            ],
            [
              "Launchpad coin page",
              "The creator wallet the launchpad records",
              "For creator fees and the dev buy label"
            ],
            [
              "Metaplex metadata creators",
              "Addresses with a verified flag and share",
              "Verified means signed, not endorsed"
            ],
            [
              "Explorer address labels",
              "Sometimes 'creator'",
              "Depends on the explorer's index"
            ]
          ]
        }
      },
      {
        "h": "What to do with the creator address",
        "p": [
          "Once you have it, run the checks that matter: what the deployer bought in the creation transaction, whether it has sold, who funded it, what other tokens it created, and which wallets it funded. Those questions turn a token from a chart into a set of public facts about the people behind it.",
          "The deployer address cannot be changed after creation, which is what makes it useful as the anchor. The creator field on a launchpad can differ if a tool launched on someone's behalf, so note both."
        ],
        "warn": "A launchpad page's creator field is a convenience, not the source. If it disagrees with the creation transaction, read the transaction and the metadata creators list before deciding who the team is."
      }
    ],
    "faq": [
      {
        "q": "How do I find the creator of a Solana token?",
        "a": "Find the mint's oldest signature with getSignaturesForAddress and read that transaction: its fee payer is the deployer. The launchpad creator field and the metadata creators list name the recorded creator."
      },
      {
        "q": "What is the creation transaction of a Solana token?",
        "a": "The first transaction on the mint, which creates the mint account and its metadata or launchpad curve. Its slot and blockTime date the token."
      },
      {
        "q": "Can the deployer address change?",
        "a": "No. It is the signer of the creation transaction, recorded on chain. A launchpad creator field can differ if a tool launched on someone's behalf, but the deployer stays the fee payer of that transaction."
      },
      {
        "q": "What if the fee payer is a program?",
        "a": "Then the token was created through a factory or tool contract. Look at the launchpad's creator field and the metadata creators for the human or team wallet behind it."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-deployer-launch-buy-check.html",
        "t": "Check the deployer's launch buy",
        "d": "How much the deploying wallet bought in the creation transaction."
      },
      {
        "h": "/qa/solana-token-metadata-json-metaplex-fetch.html",
        "t": "Fetch a token's metadata JSON",
        "d": "How to read the creators list from the Metaplex account."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "Start from the mint address and the creator."
      }
    ]
  },
  {
    "slug": "solana-token-socials-onchain-fake-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Metadata · Socials",
    "question": "Are a Solana token's website and social links stored on-chain, and can they be faked?",
    "shortQ": "Usually not: a token's website, X and Telegram links sit in the off-chain JSON that its metadata URI points to, so whoever controls that storage or the metadata update authority can change or fake them — compare the links with the project's own channels and the mint address before trusting them",
    "title": "Are Solana Token Social Links Stored On-Chain? | AutoCat",
    "desc": "Token socials are usually in the off-chain metadata JSON, not on chain, so they can be changed or pointed anywhere. Verify links against the project's official channels.",
    "keywords": "solana token social links on-chain, metadata json socials, fake token website link, token telegram link fake, can token socials change, solana token website metadata, token social links trust",
    "lede": "Wallets and trackers show a token's website, X and Telegram next to its price. Those links usually do not live on chain. The on-chain metadata account stores a URI pointing at a JSON file hosted elsewhere; the JSON holds the description, image and social links. Anyone who controls the hosting or the update authority can change what the JSON says — or write links to a phishing site.",
    "short": [
      {
        "b": "Socials are off-chain JSON.",
        "t": "The metadata account stores a URI. The JSON at that URI holds the website, X, Telegram and image links — mutable unless the storage and authority lock them."
      },
      {
        "b": "The update authority can repoint it.",
        "t": "A live metadata update authority can change the URI, so even a reviewed link can change later."
      },
      {
        "b": "Compare with the project's own channels.",
        "t": "Find the website and socials from the project's own sources and confirm the mint address there, not the other way round."
      }
    ],
    "blocks": [
      {
        "h": "Where the links come from",
        "code": {
          "lines": [
            "# on-chain metadata account:",
            "//   name, symbol, uri, updateAuthority, isMutable, creators",
            "# fetch the JSON at the uri:",
            "//   { name, symbol, description, image, external_url,",
            "//     extensions: { website, twitter, telegram, ... } }",
            "",
            "# the website/social links live in that off-chain JSON",
            "// and updateAuthority can change the uri while isMutable is true"
          ]
        }
      },
      {
        "h": "How socials get faked",
        "table": {
          "head": [
            "Trick",
            "How it works",
            "Check"
          ],
          "rows": [
            [
              "Copy token with same socials",
              "Copy metadata and links onto a new mint",
              "Mint address against the project's own site"
            ],
            [
              "Repointed URI",
              "Update authority changes the metadata to a phishing link",
              "Read updateAuthority; is it revoked?"
            ],
            [
              "Dead or hijacked hosting",
              "The JSON file's host changes the content",
              "Compare the link with the official site"
            ],
            [
              "Lookalike handle",
              "A near-identical X or Telegram name in the JSON",
              "Read the handle character by character"
            ]
          ]
        }
      },
      {
        "h": "What is actually on chain",
        "ul": [
          "The metadata account: name, symbol, URI, update authority and the creators list.",
          "A verified creator flag: the creator address signed when the metadata was set. It proves a signature, not that the project is legitimate.",
          "Token-2022's TokenMetadata extension: fields stored on the mint, updatable by the mint authority.",
          "Nothing about the website's content or the X account's owner is on chain."
        ],
        "warn": "Do not enter a wallet seed or connect a wallet to a 'token website' linked from a token's metadata. Read the link, compare it with the project's official channel, and confirm the mint address there first."
      }
    ],
    "faq": [
      {
        "q": "Are Solana token social links stored on chain?",
        "a": "Usually not. The metadata account stores a URI to an off-chain JSON file, and the social links live in that JSON. Only the name, symbol, URI, authorities and creators are on chain."
      },
      {
        "q": "Can a token's website or Telegram link be changed?",
        "a": "Yes, if the metadata update authority is live: it can change the URI to point at a different JSON. The hosting of the JSON may also be changeable."
      },
      {
        "q": "How do I verify a token's official socials?",
        "a": "Find the project's official channels from a source you trust and check that they name the same mint address. Do not trust a link just because it appears in the token's metadata."
      },
      {
        "q": "What does a verified creator on the metadata mean?",
        "a": "That the creator address signed when the metadata was set. It proves the signature, not that the creator is legitimate or that the links are safe."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-metadata-json-metaplex-fetch.html",
        "t": "Fetch a token's metadata JSON",
        "d": "How the URI and the off-chain JSON are read."
      },
      {
        "h": "/qa/solana-spl-token-metadata-update-authority.html",
        "t": "Metadata update authority",
        "d": "Who can change the name, symbol, URI or logo."
      },
      {
        "h": "/guides/how-to-spot-fake-solana-contract-address.html",
        "t": "Spot a fake Solana contract address",
        "d": "Why the mint address, not the branding, is the identity."
      }
    ]
  },
  {
    "slug": "solana-gettokenlargestaccounts-20-limit",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "RPC · Largest accounts",
    "question": "What does getTokenLargestAccounts return, and why does it show only 20 accounts?",
    "shortQ": "It returns the 20 largest token accounts for a mint, each with its amount and uiAmountString — token account addresses, not owners — because the RPC caps the response at 20; to get owners call getMultipleAccounts on those addresses, and for every holder use getProgramAccounts with a mint filter or a DAS index",
    "title": "getTokenLargestAccounts and Its 20-Account Limit | AutoCat",
    "desc": "getTokenLargestAccounts returns the 20 largest token accounts for a mint with amounts but no owners. Map owners with getMultipleAccounts; use getProgramAccounts for all holders.",
    "keywords": "getTokenLargestAccounts, token largest accounts 20, solana largest token accounts rpc, getTokenLargestAccounts owner, holder list rpc solana, getProgramAccounts holders, spl token largest accounts limit",
    "lede": "getTokenLargestAccounts is the quickest RPC call for a token's big holders: it returns the 20 largest token accounts for a mint with their balances. Two things trip people up. It returns token <i>accounts</i>, not wallet addresses, so the owner is one more call away. And it returns only 20 because that is the RPC's fixed limit — enough for a top-holder concentration check, not for a full holder list.",
    "short": [
      {
        "b": "It returns the 20 largest token accounts.",
        "t": "Each row has the token account address, its amount in base units, decimals, uiAmount and uiAmountString. The cap is built into the method."
      },
      {
        "b": "It does not return owners.",
        "t": "The address is the token account. Call getMultipleAccounts on those addresses with jsonParsed to read data.parsed.info.owner."
      },
      {
        "b": "For all holders use another call.",
        "t": "getProgramAccounts on the token program with a memcmp mint filter returns every token account; a DAS or holder API does the same faster at scale."
      }
    ],
    "blocks": [
      {
        "h": "The call and its response",
        "code": {
          "lines": [
            "getTokenLargestAccounts <MINT>",
            "// value: [",
            "//   { address: '<token account>',",
            "//     amount: '...', decimals: 6,",
            "//     uiAmount: 1234567.89, uiAmountString: '1234567.89' },",
            "//   ... up to 20 entries",
            "// ]",
            "",
            "# owners:",
            "getMultipleAccounts <the 20 addresses> { encoding: 'jsonParsed' }",
            "// -> value[i].data.parsed.info.owner",
            "",
            "# every holder:",
            "getProgramAccounts <TOKEN PROGRAM> {",
            "  filters: [ { dataSize: 165 }, { memcmp: { offset: 0, bytes: <MINT> } } ],",
            "  encoding: 'jsonParsed' }"
          ]
        }
      },
      {
        "h": "What the 20 accounts include",
        "table": {
          "head": [
            "Entry you may see",
            "What it is",
            "Read as"
          ],
          "rows": [
            [
              "Pool token vault",
              "Liquidity",
              "Exclude from owners"
            ],
            [
              "Incinerator account",
              "Burned supply",
              "Exclude"
            ],
            [
              "Exchange vault",
              "Customer funds",
              "Note separately"
            ],
            [
              "Wallet token account",
              "A holder",
              "Map to owner"
            ],
            [
              "A wallet's second account",
              "Same owner again",
              "Combine by owner"
            ]
          ]
        }
      },
      {
        "h": "Why 20 is enough for a top-10 check",
        "p": [
          "A top-10 concentration check needs the ten largest <i>owners</i> after exclusions. Most of them sit inside the 20 largest accounts even after the pool, a burn address and an exchange vault take a few slots. For a typical new token the 20 rows are plenty.",
          "A full holder list is a different job. getProgramAccounts returns every token account for the mint, which can be thousands; use it with pagination or a DAS/holder API when you need every wallet, for a snapshot or a cluster analysis."
        ],
        "warn": "The 20 accounts are sorted by token amount, not by value or by who owns them. Two accounts of the same owner can occupy two slots, pushing a real top holder out of the visible list."
      }
    ],
    "faq": [
      {
        "q": "What does getTokenLargestAccounts return?",
        "a": "The 20 largest token accounts for a mint, each with its address, raw amount, decimals, uiAmount and uiAmountString. It returns token accounts, not owners."
      },
      {
        "q": "Why does getTokenLargestAccounts return only 20 accounts?",
        "a": "The RPC method has a fixed cap of 20. It is designed for a quick look at the largest accounts, not for a complete holder list."
      },
      {
        "q": "How do I get the owner of each largest token account?",
        "a": "Call getMultipleAccounts with jsonParsed on the token account addresses and read data.parsed.info.owner for each. Then combine accounts that share an owner."
      },
      {
        "q": "How do I get every holder of a Solana token?",
        "a": "Use getProgramAccounts on the token program with a dataSize 165 filter and a memcmp filter on the mint at offset 0, or a DAS/holder API for a faster indexed list."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "getMultipleAccounts and its 100-key limit",
        "d": "How to batch account lookups without hitting the cap."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to use the largest accounts to measure concentration."
      },
      {
        "h": "/qa/solana-top10-holder-share-excluding-pools.html",
        "t": "Top-10 holder share",
        "d": "The calculation that starts from this call."
      }
    ]
  },
  {
    "slug": "solana-random-memecoin-wallet-safe-to-swap",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Wallet · Random token",
    "question": "Is it safe to swap a random Solana memecoin that appeared in my wallet?",
    "shortQ": "The token sitting in your wallet cannot drain your funds, but the links and sites attached to it can: swap it only through a wallet or aggregator you already use, never through a 'claim' site from its metadata, and check whether it is a Token-2022 token with a transfer hook before you move it",
    "title": "Is a Random Memecoin in My Wallet Safe to Swap? | AutoCat",
    "desc": "An unsolicited token cannot drain a wallet by existing. The trap is a claim site or hook. Swap through a trusted aggregator or ignore it; never sign a claim link.",
    "keywords": "random token in phantom wallet, unknown token airdrop swap safe, solana wallet random memecoin, unsolicited token swap, can a token drain my wallet, fake airdrop token solana, dump unknown token",
    "lede": "A random token appearing in your wallet is common: anyone can send a token to any address. The token itself is just a balance in a program-owned account — it cannot move your SOL or your other tokens. The trap is usually the story around it: a website to 'claim' a reward, a Telegram bot to 'verify', or a transfer that calls a Token-2022 hook. Swapping it through a wallet or router you already trust is usually safe; visiting the attached links is not.",
    "short": [
      {
        "b": "A balance cannot drain a wallet.",
        "t": "Holding an unsolicited token does not give anyone access to your SOL or other assets. Only a transaction you sign can move them."
      },
      {
        "b": "The trap is the claim site.",
        "t": "Links in the token's metadata or a DM pointing to a 'claim' page ask you to connect or sign — that is where the drainer is, not in the token."
      },
      {
        "b": "Check Token-2022 before moving it.",
        "t": "If the mint is Token-2022 with a transfer hook, moving it runs a program. Selling through a normal router is fine; never send it to an address a message gave you."
      }
    ],
    "blocks": [
      {
        "h": "How the unsolicited token gets there",
        "ul": [
          "A dust airdrop to hundreds of wallets: a cheap way to get a ticker in front of people.",
          "Address poisoning: a lookalike token or tiny transfer planted so you copy the wrong address later.",
          "A scam token whose metadata names a 'claim' website or an X account.",
          "A legitimate token you actually received but forgot about."
        ]
      },
      {
        "h": "What to do with it",
        "table": {
          "head": [
            "Option",
            "What happens",
            "Safe?"
          ],
          "rows": [
            [
              "Ignore it",
              "The balance sits there; no risk to other assets",
              "Yes, just annoying"
            ],
            [
              "Swap it through your wallet's own swap / a trusted router",
              "Sells the token for SOL; the router uses its own program",
              "Usually yes; check Token-2022 extensions first"
            ],
            [
              "Open a link in its metadata or a DM to 'claim'",
              "Phishing page, wallet drainer",
              "No — never"
            ],
            [
              "Send it to an address someone gave you",
              "You lose the token; the 'offer' is the scam",
              "No"
            ],
            [
              "Burn or close the token account",
              "Removes it and returns the rent",
              "Yes, if it is your own signature on a burn/close"
            ]
          ]
        }
      },
      {
        "h": "Checking the token before touching it",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// owner: Tokenkeg... (SPL Token) or TokenzQd... (Token-2022)",
            "// Token-2022 -> read info.extensions:",
            "//   transferHook?  permanentDelegate?  transferFeeConfig?",
            "",
            "// a transfer hook runs a program on your transfer;",
            "// selling through a router is still just a swap of that token",
            "// never sign a message or approval for a site that asked you to"
          ]
        }
      },
      {
        "h": "The rules that keep you safe",
        "p": [
          "No legitimate claim needs your seed phrase, and no legitimate token check needs you to sign a transaction. If something in the token's name or description points at a site that asks for either, close it.",
          "If you sell it, use the swap inside your own wallet or an aggregator you opened yourself, not a link from the token. And if a random token's name promises SOL rewards, it is bait: read, do not click."
        ],
        "warn": "A token with 'claim', 'reward' or 'visitor' in its name is a lure placed in your wallet to get you to a phishing site. The token is harmless; the site is not."
      }
    ],
    "faq": [
      {
        "q": "Can a random token in my Solana wallet drain my funds?",
        "a": "No. A token balance cannot move your SOL or other assets; only a transaction you sign can. The danger is a phishing site or message that uses the token as bait to get you to sign."
      },
      {
        "q": "Is it safe to swap an unknown token I received?",
        "a": "Usually yes if you swap it through your own wallet's swap or a trusted router. Check first whether it is a Token-2022 mint with a transfer hook, and never use a link or address sent with it."
      },
      {
        "q": "What should I do with a token that says I can claim rewards?",
        "a": "Ignore it. The name is bait for a phishing site. Do not open links in its metadata, do not connect a wallet, and do not sign anything."
      },
      {
        "q": "Can I get rid of an unwanted token?",
        "a": "Yes: sell it through a router, or burn it and close the token account to reclaim the rent, signing only transactions you built for that purpose in your own wallet."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-scam-patterns-address-poisoning-airdrops.html",
        "t": "Solana scam patterns: airdrops and poisoning",
        "d": "How unsolicited tokens and lookalike addresses are used."
      },
      {
        "h": "/guides/solana-wallet-drainer-signatures.html",
        "t": "Solana wallet drainer signatures",
        "d": "What a drainer asks you to sign and how to spot it."
      },
      {
        "h": "/glossary/fake-airdrop.html",
        "t": "Fake airdrop",
        "d": "How airdropped tokens are used to lead to a phishing site."
      }
    ]
  },
  {
    "slug": "solana-liquidity-pull-in-progress-spot",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Rug · Liquidity pull",
    "question": "How do I recognise a liquidity pull as it happens on Solana?",
    "shortQ": "Watch the pool's vault balances: a liquidity withdrawal takes both SOL and tokens out of the pool in one transaction signed by the LP holder, so the pool's SOL reserve drops sharply without a matching swap and the LP tokens move back to the holder or are burned — if the LP is burned at the incinerator, no pull is possible",
    "title": "Spotting a Liquidity Pull as It Happens | AutoCat",
    "desc": "A liquidity pull removes both sides of the pool in a transaction from the LP holder. Watch the pool vault reserves drop and the LP tokens return; burned LP prevents it entirely.",
    "keywords": "liquidity pull in progress, how to spot liquidity being removed, solana pool sol reserve drop, LP withdraw transaction, liquidity rug live, monitor pool liquidity, pool removal detect",
    "lede": "A liquidity pull is one transaction: whoever holds the pool's LP tokens redeems them and takes the pool's SOL and tokens out. On chain it has a signature and a visible effect on the pool's vault balances. If the token's LP is burned at the incinerator, this cannot happen. If a wallet or admin vault holds the LP, watching the pool's reserves and that wallet's LP balance is how you see it coming — or see it happen.",
    "short": [
      {
        "b": "It is a redemption of LP tokens.",
        "t": "The LP holder sends LP tokens back to the pool program and receives their share of both reserves — the SOL side and the token side."
      },
      {
        "b": "The pool's SOL reserve falls sharply.",
        "t": "A swap moves both sides in opposite directions. A withdrawal takes SOL and tokens out together, which no ordinary trade does."
      },
      {
        "b": "Burned LP means it cannot happen.",
        "t": "If the incinerator holds the pool's LP supply and the LP mint authority is null, no one can redeem the pool."
      }
    ],
    "blocks": [
      {
        "h": "What the transaction looks like",
        "table": {
          "head": [
            "Signal",
            "Ordinary swap",
            "Liquidity withdrawal"
          ],
          "rows": [
            [
              "Pool SOL reserve",
              "Up on buy, down on sell",
              "Drops by a large share at once"
            ],
            [
              "Pool token reserve",
              "Down on buy, up on sell",
              "Rises at the same time"
            ],
            [
              "LP tokens",
              "Unchanged",
              "Returned to the program and burned/reduced"
            ],
            [
              "Signer",
              "Trader",
              "LP holder"
            ],
            [
              "Effect on price",
              "Moves along the curve",
              "Pool becomes shallower or empty"
            ]
          ]
        }
      },
      {
        "h": "Watching it",
        "code": {
          "lines": [
            "# the pool's vault balances:",
            "getTokenAccountBalance <POOL_SOL_VAULT>",
            "getTokenAccountBalance <POOL_TOKEN_VAULT>",
            "// poll, or read the pool account's reserves directly",
            "",
            "# the LP holder's balance:",
            "getTokenAccountsByOwner <LP_HOLDER> { mint: <LP_MINT> }",
            "// a drop in the holder's LP balance = redemption",
            "",
            "# pool signatures:",
            "getSignaturesForAddress <POOL> limit=50",
            "# a withdraw instruction signed by the LP holder"
          ]
        }
      },
      {
        "h": "What to do if the LP is not burned",
        "ul": [
          "Confirm who holds the LP mint: a wallet means a pull is always possible; a lock program means only after unlock.",
          "Check whether the LP is locked with a date — that is the scheduled version of the same event.",
          "If you hold a position, size it so a sudden pull or a large sell does not wipe more than you can lose.",
          "Remember that even a burned LP does not prevent insider supply from selling into the pool."
        ],
        "warn": "A price chart can look fine right up to the withdrawal, because the pull is not a trade. The pool's reserves and the LP holder's balance are the numbers to watch."
      }
    ],
    "faq": [
      {
        "q": "How do I know if liquidity is being removed on Solana?",
        "a": "Watch the pool's vault balances and the LP holder's balance. A withdrawal takes SOL and tokens out of the pool together and returns LP tokens from the holder — different from a swap, which moves the two sides in opposite directions."
      },
      {
        "q": "Can liquidity be pulled if the LP is burned?",
        "a": "No. If the incinerator holds the LP supply and the LP mint authority is null, no one can redeem the pool. A pull needs a live LP holder."
      },
      {
        "q": "What does a liquidity withdrawal do to the price?",
        "a": "It removes the pool's depth, so the pool becomes shallow or empty. The remaining tokens may show a price, but there may be no liquidity to sell into."
      },
      {
        "q": "Is liquidity pull the same as a soft rug?",
        "a": "No. A pull removes the pool in one transaction from the LP holder. A soft rug leaves the pool and sells cheap tokens into it."
      }
    ],
    "links": [
      {
        "h": "/guides/solana-rugpull-check.html",
        "t": "Check a token for a rug",
        "d": "Liquidity pulls and the LP ownership checks."
      },
      {
        "h": "/guides/solana-lp-burn-vs-lock-check.html",
        "t": "LP burned vs locked",
        "d": "Who can withdraw a pool and what a lock changes."
      },
      {
        "h": "/glossary/rug-pull.html",
        "t": "Rug pull",
        "d": "The mechanisms of a rug pull on Solana."
      }
    ]
  },
  {
    "slug": "solana-early-wallets-sell-same-slot-dump",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Bundle · Coordinated dump",
    "question": "Several early wallets sell in the same slot — what is a coordinated dump and how do I see it?",
    "shortQ": "It is several wallets that bought the launch selling inside one slot — up to 400 ms — which only software or a group with a plan can do, and you see it by reading the pool's recent transactions, grouping sellers by slot, and checking whether those wallets share a funder or first-buy slot",
    "title": "Coordinated Dumps: Early Wallets Selling Together | AutoCat",
    "desc": "Several early wallets selling in one slot is a coordinated exit. Group the pool's recent sells by slot, then check whether the sellers share a funder or launch slot.",
    "keywords": "coordinated dump solana, multiple wallets sell same slot, early wallets dumping together, bundle exit same slot, solana dump detection, same slot sells token, group sell token launch",
    "lede": "When several wallets sell the same token in one slot, they acted together. A Solana slot is about 400 milliseconds; a group of unrelated holders does not decide to sell inside it. The sellers are usually the launch bundle or insider wallets, funded and coordinated before the launch. On chain the dump is a group of sell transactions sharing a slot — visible if you read the pool's recent trades.",
    "short": [
      {
        "b": "Same slot means same decision.",
        "t": "Sells landing inside one slot were signed and sent together. That is a coordinated exit, not many people changing their minds at once."
      },
      {
        "b": "Read the sellers from the trades.",
        "t": "Each sell transaction shows which token account lost tokens. Map it to the owner and group the sells by slot."
      },
      {
        "b": "Check who the sellers are.",
        "t": "If they bought in the launch slot or share a funder, it is the launch bundle exiting. If they are recent buyers, it is a panic."
      }
    ],
    "blocks": [
      {
        "h": "How to see it",
        "code": {
          "lines": [
            "getSignaturesForAddress <POOL> limit=200",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "// for each sell (token side falling):",
            "//   result.slot            -> group key",
            "//   owner whose token balance fell -> seller wallet",
            "",
            "// count distinct sellers per slot:",
            "//   3+ sellers in one slot => coordinated dump",
            "",
            "// then for those sellers:",
            "//   first buy slot (launch slot?) and funder"
          ]
        }
      },
      {
        "h": "Coordinated dump or panic",
        "table": {
          "head": [
            "Who is selling in the same slot",
            "What it is",
            "What it means"
          ],
          "rows": [
            [
              "Wallets that bought in the launch slot, same funder",
              "The launch bundle exiting",
              "A planned dump; the cheap supply is leaving"
            ],
            [
              "Insider wallets tied to the deployer",
              "Team exit",
              "The people behind the token are selling"
            ],
            [
              "Wallets with no link, bought at different times",
              "A panic or a reaction to news",
              "Organic selling, harder to call a dump"
            ],
            [
              "One wallet with several accounts",
              "One holder moving its bag",
              "A single whale exit"
            ]
          ]
        }
      },
      {
        "h": "What a coordinated dump does to the price",
        "p": [
          "Several sells in the same slot land on the pool back to back, each one moving the price down for the next. On a thin pool the combined effect can take a large share of the SOL side in one slot.",
          "After the dump, the sellers' wallets show zero token balance and the pool is shallower than before. If those wallets were the about-to-graduate bundle, the overhang is gone — paid for by whoever bought before the slot."
        ],
        "warn": "A coordinated dump is not a bug in the token; it is the exit the early holders planned. The warning was in the holder distribution before it happened: one group holding cheap supply and a thin pool."
      }
    ],
    "faq": [
      {
        "q": "What does it mean when several wallets sell in the same slot?",
        "a": "They coordinated the sells: inside about 400 ms, multiple wallets acted together. That is usually a launch bundle or insider group exiting, not independent holders."
      },
      {
        "q": "How can I see a coordinated dump on Solana?",
        "a": "Read the pool's recent transactions, group the sells by their slot field, and list the owners whose token balances fell in each slot. Three or more distinct sellers in one slot is a coordinated dump."
      },
      {
        "q": "Is a same-slot sell always a scam?",
        "a": "No. It could be one wallet's multiple accounts or a panic reaction. Check whether the sellers share a funder or bought in the launch slot to see if it was the plan all along."
      },
      {
        "q": "What happens to the price after a coordinated dump?",
        "a": "The sells land back to back on the pool, each moving the price down further. On a thin pool the combined effect can remove a large share of the SOL side in one slot."
      }
    ],
    "links": [
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "The funding and slot signals that identify the dumping group."
      },
      {
        "h": "/guides/read-solana-token-holder-distribution.html",
        "t": "Read the holder distribution",
        "d": "How to see the overhang before it sells."
      },
      {
        "h": "/glossary/bundler.html",
        "t": "Bundler",
        "d": "What a bundle is and why its exit is a single decision."
      }
    ]
  },
  {
    "slug": "solana-memecoin-influencer-call-coordinated-wallets",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Memecoin · Calls",
    "question": "What does a big account's 'call' do to a Solana memecoin, and how do I check if it is coordinated?",
    "shortQ": "A call is a public post turning attention to a token, and you check coordination by comparing the call's time with on-chain buys: wallets that bought just before the post, share a funder, or sell together right after the spike were positioned ahead of it",
    "title": "Memecoin 'Calls' and Coordinated Wallets | AutoCat",
    "desc": "A call is a public post that spikes a token. Compare the post time with on-chain buys: wallets buying beforehand, sharing a funder or selling together were positioned.",
    "keywords": "influencer call memecoin, coordinated call crypto, solana token call pump, pre call buys, call time on chain, insider buys before call, influencer call check, memecoin call scam",
    "lede": "A 'call' is when a large account posts about a token and its followers buy. The post is public and its time is known; the trades are public and their block times are known. Put the two next to each other and you can see who bought before the call, who sells into the spike, and whether those wallets were funded together. Some calls are honest reactions to a coin someone likes; others are planned with the team and the exit is the spike.",
    "short": [
      {
        "b": "The call is attention, not value.",
        "t": "A post moves price by bringing buyers. Nothing about the token's mint, liquidity or supply changes because someone posted about it."
      },
      {
        "b": "Compare call time with buy times.",
        "t": "Wallets that loaded up just before the post look positioned. A call that is coordinated usually has buys in the minutes or hours before it."
      },
      {
        "b": "Watch who sells into the spike.",
        "t": "If the early buyers sell in the minutes after the post, they were the exit liquidity, whether or not the account was in on it."
      }
    ],
    "blocks": [
      {
        "h": "The timeline check",
        "code": {
          "lines": [
            "# 1. note the time the call was posted (from the account's own post)",
            "#    convert to a unix timestamp",
            "",
            "# 2. read the trades around that time:",
            "getSignaturesForAddress <POOL> limit=200",
            "getTransaction <SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "// result.blockTime (unix seconds) vs the post time",
            "",
            "# 3. list wallets that bought before the post and sold after:",
            "//   their balances, funders, first-buy slot",
            "# 4. a group funded together buying before the call = coordinated"
          ]
        }
      },
      {
        "h": "What coordination looks like",
        "table": {
          "head": [
            "Pattern around the call",
            "What it suggests"
          ],
          "rows": [
            [
              "Wallets buy in the minutes before the post, funded from one source",
              "Someone knew it was coming"
            ],
            [
              "Early wallets sell in the first minutes of the spike",
              "The call is the exit liquidity for cheap holders"
            ],
            [
              "The caller's own wallet bought before posting",
              "Disclosure matters; the post may be to sell"
            ],
            [
              "New wallets buy after the post and still hold",
              "Followers holding the bag if the spike fades"
            ],
            [
              "No buys before the post; the price rises on followers",
              "A reaction call, less likely coordinated"
            ]
          ]
        },
        "after": [
          "On-chain block times are in unix seconds. Converting the post time to the same units, or the block time to local time, is the first step of any comparison."
        ]
      },
      {
        "h": "What a call does not change",
        "p": [
          "The mint's authorities, the LP ownership and the holder distribution stay exactly as they were. A call is a good moment to check them rather than skip them: a spike brings sellers a spike needs.",
          "If the call is followed by an insider dump, the risk was in the distribution before the post. The call just supplied the buyers."
        ],
        "warn": "Never treat a big account's post as a token check. The post is promotional; the mint account, the pool and the holders are the facts."
      }
    ],
    "faq": [
      {
        "q": "What is a 'call' in Solana memecoins?",
        "a": "A public post by a large account that turns attention to a token, usually moving its price as followers buy. It is marketing, not a security check."
      },
      {
        "q": "How do I check if a call is coordinated?",
        "a": "Compare the time of the post with the on-chain buy times: wallets that bought just before the post, shared a funder, or sold into the spike in the same slot were likely positioned ahead of it."
      },
      {
        "q": "Should I buy a token after a big account calls it?",
        "a": "That is your decision, but the call does not change the token's authorities, liquidity ownership or holder concentration. Check those as you would for any token, and note that a spike is when early holders sell."
      },
      {
        "q": "How do I compare post time with transaction time?",
        "a": "Convert the post's timestamp to unix seconds and compare it with the transaction's blockTime from getTransaction. Many explorers show both in local time."
      }
    ],
    "links": [
      {
        "h": "/guides/onchain-timestamps-to-local-time.html",
        "t": "On-chain timestamps to local time",
        "d": "How to compare block time with a post's timestamp."
      },
      {
        "h": "/guides/how-to-spot-solana-bundler.html",
        "t": "Spot a Solana bundler",
        "d": "How to check whether pre-call buyers are one group."
      },
      {
        "h": "/glossary/insider-wallet.html",
        "t": "Insider wallet",
        "d": "Wallets positioned ahead of the public."
      }
    ]
  },
  {
    "slug": "solana-pumpfun-creator-fee-after-migration",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "pump.fun · Creator fee",
    "question": "What happens to pump.fun creator fees after a token migrates to PumpSwap?",
    "shortQ": "They keep accruing on the trades that happen in the migrated PumpSwap pool for that coin, credited to the creator wallet that signed the coin's creation and claimed from pump.fun's creator dashboard — the rate and split are pump.fun's current settings, and only the creator wallet can claim",
    "title": "pump.fun Creator Fees After Migration | AutoCat",
    "desc": "After migration the creator fee continues to accrue on PumpSwap trades for the coin, payable to the creator wallet and claimed from pump.fun's dashboard. Rate is set by the platform.",
    "keywords": "pump.fun creator fee after migration, pumpfun creator fee pumpswap, creator revenue sharing after graduation, claim pumpfun creator fee migrated, pump.fun creator fee rate, who gets creator fee pumpswap",
    "lede": "pump.fun pays a share of trading fees to the wallet that created a coin. On the curve that share is charged with every buy and sell; after the coin migrates to PumpSwap, the creator's share continues on trades in the migrated pool, and is claimed from the creator dashboard with the creating wallet. The rate and the split between protocol and creator are pump.fun's current settings, not a fixed part of the migration.",
    "short": [
      {
        "b": "The fee keeps accruing after migration.",
        "t": "Once the coin trades in PumpSwap, the creator's share continues on those trades and is tracked in the creator dashboard."
      },
      {
        "b": "Only the creator wallet can claim.",
        "t": "The creator is the wallet that signed the coin's creation. A different wallet cannot claim, however much it holds."
      },
      {
        "b": "The rate is the platform's setting.",
        "t": "pump.fun sets the creator share and its split over time; at the time of writing the curve fee was about 1% with a small creator share. Read the dashboard for current figures."
      }
    ],
    "blocks": [
      {
        "h": "Before and after migration",
        "table": {
          "head": [
            "Stage",
            "Where the fee is charged",
            "Who can claim",
            "How to see it"
          ],
          "rows": [
            [
              "On the curve",
              "Every buy and sell on the bonding curve",
              "The creator wallet",
              "Creator dashboard, pump.fun coin page"
            ],
            [
              "After migration",
              "Trades in the PumpSwap pool for the coin",
              "The creator wallet",
              "Creator dashboard"
            ],
            [
              "Claim",
              "A transaction signed by the creator wallet",
              "The creator wallet",
              "Needs a little SOL for fees"
            ]
          ]
        }
      },
      {
        "h": "Reading it on chain",
        "code": {
          "lines": [
            "# the creator wallet is the one that signed the coin creation:",
            "getSignaturesForAddress <MINT> limit=1000",
            "getTransaction <CREATE_SIG> ...   # accountKeys[0]",
            "",
            "# the coin's page and creator dashboard show accrued fees",
            "# claiming sends a transaction from the creator wallet",
            "",
            "# a different wallet holding the token cannot claim:",
            "# the fee is tied to the creator address, not to the token holder"
          ]
        }
      },
      {
        "h": "Common questions",
        "ul": [
          "The dashboard shows zero: the dashboard must be opened with the creator wallet, and the fee accrues only after trades happen.",
          "Launched through a tool: if the tool's wallet signed the creation, the recorded creator may be the tool.",
          "Claim fails: the creator wallet needs SOL for transaction fees, and accrued fees must be above the claim threshold.",
          "Rate changed: pump.fun has adjusted creator revenue sharing before; the dashboard reflects the current program, not what a month-old post said."
        ],
        "warn": "Creator fees are not a reason to hold a token. They are the creator's income from trading volume; they do not make the token's supply, liquidity or holders any safer."
      }
    ],
    "faq": [
      {
        "q": "Do pump.fun creator fees continue after migration?",
        "a": "Yes. After a coin graduates to PumpSwap, the creator's share continues on trades in the migrated pool, credited to the creator wallet and claimed from pump.fun's creator dashboard."
      },
      {
        "q": "Who can claim pump.fun creator fees?",
        "a": "The wallet recorded as the coin's creator — the one that signed the creation transaction. Holding the token does not entitle a wallet to the fee."
      },
      {
        "q": "What is the pump.fun creator fee rate?",
        "a": "It is set by pump.fun's current program settings and has changed over time. At the time of writing the total curve trading fee was about 1% with a small creator share; check the creator dashboard for current figures."
      },
      {
        "q": "Why are creator fees not showing after I bought the token?",
        "a": "Because the fee belongs to the creator wallet, not to holders. If you did not launch the coin from that wallet, your dashboard will show nothing."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpfun-creator-fee-not-showing.html",
        "t": "pump.fun creator fee not showing",
        "d": "Why a creator fee is credited to the creating wallet only."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "What migration moves and what changes for the coin."
      },
      {
        "h": "/glossary/bonding-curve.html",
        "t": "Bonding curve",
        "d": "How trading fees work on the curve."
      }
    ]
  },
  {
    "slug": "solana-pumpswap-lp-fee-who-earns",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "PumpSwap · Fees",
    "question": "On PumpSwap, who earns the trading fee on a migrated pump.fun token?",
    "shortQ": "The pool's LP fee stays in the pool because its LP tokens were burned at migration, so it deepens the liquidity for holders; the protocol or platform share goes to PumpSwap/pump.fun, and any creator share goes to the coin's creator, each according to the pool configuration read at the time of writing",
    "title": "PumpSwap LP Fees: Who Earns Them After Migration | AutoCat",
    "desc": "On a migrated pump.fun coin the LP fee stays in the PumpSwap pool because the LP tokens are burned. The protocol share goes to PumpSwap and the creator share to the creator.",
    "keywords": "pumpswap fee who gets, pumpswap lp fee burned lp, pump.fun migration fee recipient, who earns pumpswap trading fee, pumpswap creator fee, lp fee stays in pool, pumpswap fee split",
    "lede": "Every PumpSwap trade pays a fee. Once the LP tokens are burned at migration, the pool has no individual liquidity provider to pay, so the liquidity-provider share stays in the pool's reserves and deepens it for everyone trading there. The rest of the fee is split between the protocol and the coin's creator according to PumpSwap's pool configuration. The exact split is a setting, not a constant.",
    "short": [
      {
        "b": "The LP share stays in the pool.",
        "t": "With the LP tokens burned, no wallet owns the liquidity fee. It remains in the pool reserves and increases depth."
      },
      {
        "b": "The protocol takes its share.",
        "t": "PumpSwap's protocol fee goes to the platform as configured on the pool; pump.fun owns PumpSwap."
      },
      {
        "b": "The creator share goes to the creator.",
        "t": "If the pool configuration includes a creator fee, that share is credited to the coin's creator wallet, claimed from the pump.fun dashboard."
      }
    ],
    "blocks": [
      {
        "h": "Where each part of the fee goes",
        "table": {
          "head": [
            "Fee part",
            "Recipient",
            "How to see it"
          ],
          "rows": [
            [
              "Liquidity / LP share",
              "The pool itself (LP burned)",
              "Pool reserves grow with volume"
            ],
            [
              "Protocol share",
              "PumpSwap / pump.fun",
              "Pool configuration"
            ],
            [
              "Creator share",
              "The coin's creator wallet",
              "Creator dashboard"
            ],
            [
              "Network fee",
              "Solana validators",
              "Transaction fee"
            ]
          ]
        }
      },
      {
        "h": "Why a burned LP changes who gets the fee",
        "p": [
          "In an ordinary AMM the LP fee is the liquidity provider's income: they hold LP tokens and the fee accrues to the pool's value per LP token. At the pump.fun migration the LP tokens are burned, so there is no LP token holder to receive the fee. It stays in the pool's reserves instead — the token side and SOL side grow slightly with every trade, which deepens the pool.",
          "That is a quiet benefit for holders: the liquidity the coin started with is not paid out to a team wallet. It does not make a token safe — the pool can still fall in price through selling — but the fee is not being extracted by an individual."
        ],
        "code": {
          "lines": [
            "# read the pool's configuration and reserves:",
            "getAccountInfo <POOL> { encoding: 'jsonParsed' }",
            "// fee configuration, vaults, pool creator",
            "",
            "# confirm the LP is burned:",
            "getTokenAccountsByOwner 1nc1nerator11111111111111111111111111111111 \\",
            "  { mint: <LP_MINT> } jsonParsed",
            "// incinerator holds the whole LP supply => no LP fee recipient"
          ]
        }
      },
      {
        "h": "What this means for a buyer",
        "ul": [
          "Your trading fee is a cost of the round trip; the part that stays in the pool is not recovered by you personally.",
          "A creator fee share, if configured, is income to the creator — not evidence that the creator is behaving well.",
          "The fee split can differ between pools; read the pool configuration rather than assuming a percentage from another coin."
        ],
        "warn": "A burned LP and a fair fee split do not protect you from the other mechanisms: a live mint authority, insider supply or Token-2022 extensions are checked separately."
      }
    ],
    "faq": [
      {
        "q": "Who earns the trading fee on a PumpSwap pool?",
        "a": "The LP share stays in the pool because its LP tokens are burned at migration; the protocol share goes to PumpSwap/pump.fun; any creator share goes to the coin's creator wallet. The split is set by the pool configuration."
      },
      {
        "q": "Where does the LP fee go when the LP is burned?",
        "a": "Into the pool's reserves. With no LP token holder, the fee is not paid to a wallet; it increases the pool's depth over time."
      },
      {
        "q": "Do pump.fun creators earn fees on PumpSwap trades?",
        "a": "If the pool configuration includes a creator fee, that share is credited to the creator wallet and claimed from pump.fun's creator dashboard. Check the dashboard for the current rate."
      },
      {
        "q": "How do I verify the LP fee stays in the pool?",
        "a": "Confirm the LP tokens are at the incinerator and the LP mint authority is null, then watch the pool's reserves grow with volume."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-pumpswap-migration-liquidity-owner.html",
        "t": "Who owns PumpSwap liquidity?",
        "d": "Why the LP tokens are burned at migration."
      },
      {
        "h": "/glossary/liquidity-pool.html",
        "t": "Liquidity pool",
        "d": "How pool reserves and the LP share work."
      },
      {
        "h": "/guides/pumpfun-graduation-migration-guide.html",
        "t": "pump.fun graduation guide",
        "d": "What happens to the coin and its fees at migration."
      }
    ]
  },
  {
    "slug": "solana-deployer-burn-dev-allocation-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Deployer · Burn check",
    "question": "How do I verify that a token deployer actually burned their own allocation?",
    "shortQ": "Read the deployer's token account history for a transfer or burn instruction to the incinerator address 1nc1nerator11111111111111111111111111111111 and check the incinerator's balance of the mint against the amount claimed; a burn of a different wallet's tokens or of a second token is not a burn of the dev's allocation",
    "title": "Verify a Deployer Actually Burned Their Allocation | AutoCat",
    "desc": "A real burn shows the deployer's token account sending tokens to the incinerator or calling burn, with the incinerator balance rising by that amount. Verify the mint and amount.",
    "keywords": "verify dev burned tokens, deployer burn check solana, incinerator balance token, did dev burn allocation, token burn verification solana, burn transaction check, dev burn proof",
    "lede": "A team saying it 'burned the dev supply' is a claim about one transaction. On Solana a burn is verifiable: the tokens either went to the incinerator address or were destroyed by the token program's burn instruction, and the balance shows it. What is worth checking is whether the burn was the deployer's own allocation, of the right mint, for the amount claimed — and whether the deployer still holds some elsewhere.",
    "short": [
      {
        "b": "Find the burn transaction.",
        "t": "Read the deployer's token account history for the mint: a transfer to the incinerator or a Burn instruction. The amount is in the token balance change."
      },
      {
        "b": "Confirm it is the right mint and the right amount.",
        "t": "The incinerator's balance of this mint should have grown by the claimed amount. A burn of another token or another wallet's tokens is not the same."
      },
      {
        "b": "Check the deployer's other wallets.",
        "t": "A burn of one wallet's balance proves that wallet's allocation is gone, not that the team holds nothing elsewhere."
      }
    ],
    "blocks": [
      {
        "h": "The two ways tokens are burned",
        "table": {
          "head": [
            "Method",
            "What the transaction shows",
            "How to verify"
          ],
          "rows": [
            [
              "Transfer to the incinerator",
              "Tokens move from the deployer's token account to 1nc1nerator11111111111111111111111111111111",
              "Incinerator balance of the mint rises; supply unchanged"
            ],
            [
              "Burn instruction",
              "The token program destroys the tokens from the account",
              "Mint supply falls by the amount; burn instruction in logs"
            ]
          ]
        },
        "after": [
          "Either way, read the amount from the token account's balance change and the mint's supply before and after."
        ]
      },
      {
        "h": "The check",
        "code": {
          "lines": [
            "# 1. the deployer's token account for the mint",
            "getTokenAccountsByOwner <DEPLOYER> { mint: <MINT> } jsonParsed",
            "",
            "# 2. its signature history: look for a large transfer out or a burn",
            "getSignaturesForAddress <DEPLOYER_TOKEN_ACCOUNT> limit=1000",
            "getTransaction <BURN_SIG> encoding=jsonParsed maxSupportedTransactionVersion=0",
            "",
            "# 3. confirm the recipient is the incinerator:",
            "getTokenAccountsByOwner 1nc1nerator11111111111111111111111111111111 \\",
            "  { mint: <MINT> } jsonParsed",
            "// its balance should include the burned amount",
            "",
            "# 4. or check the mint supply fell by the burned amount (burn ix)"
          ]
        }
      },
      {
        "h": "What a burn does not prove",
        "ul": [
          "It does not prove the deployer holds no other tokens — check wallets it funded and other holders.",
          "It does not prove the team cannot mint more — read the mint authority.",
          "It does not prove the liquidity is safe — LP burn is a separate check.",
          "A burn of a second, tiny token or a second wallet's tokens is not the dev's allocation."
        ],
        "warn": "The strongest check is not the burn but the remaining position: after the burn, read the deployer's current balance and the funding-linked wallets. A burn followed by a buy from another wallet is not an exit."
      }
    ],
    "faq": [
      {
        "q": "How do I verify a Solana token burn?",
        "a": "Find the transaction: either a transfer to the incinerator address 1nc1nerator11111111111111111111111111111111 or a burn instruction. Confirm the mint, the amount and that the incinerator balance or the supply change matches."
      },
      {
        "q": "What is the Solana incinerator address?",
        "a": "1nc1nerator11111111111111111111111111111111, an address with no private key. Tokens sent there are permanently inaccessible."
      },
      {
        "q": "Does burning the dev allocation mean the token is safe?",
        "a": "No. It removes that wallet's balance. Mint authority, freeze authority, liquidity ownership and other insider wallets are separate checks."
      },
      {
        "q": "What if the deployer burned part of the allocation?",
        "a": "Check what remains. A partial burn leaves a position in the deployer's wallet and possibly in wallets it funded; read those balances to know the remaining overhang."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-burn.html",
        "t": "Token burn",
        "d": "How a burn works on Solana and what it changes."
      },
      {
        "h": "/qa/solana-spl-token-burn-close-account-rent.html",
        "t": "Burn tokens and close the account",
        "d": "How a holder burns a balance and reclaims rent."
      },
      {
        "h": "/guides/solana-rugpull-check.html",
        "t": "Check a token for a rug",
        "d": "Where a burn fits among the rug mechanisms."
      }
    ]
  },
  {
    "slug": "solana-metaplex-creators-verified-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Metadata · Verified creator",
    "question": "What is the 'verified creator' field on a Solana token's metadata, and does it prove the token is official?",
    "shortQ": "The creators list on a Metaplex metadata account names addresses with a verified flag and a royalty share; verified means that address signed when it was set, so a stranger cannot fake someone else's verified flag — but it does not prove the token is good, and many legitimate launches leave it unverified",
    "title": "Verified Creator on Solana Token Metadata | AutoCat",
    "desc": "A verified creator flag means that address signed the metadata. It cannot be forged for someone else, but it does not prove the token is official or safe.",
    "keywords": "metaplex verified creator, solana token creator verified, metadata creators array, verified creator meaning, token creators share, fake verified creator, creators array metaplex, official token verification",
    "lede": "A Metaplex metadata account can list a <code>creators</code> array: addresses with a flag saying whether each has verified the listing, and a share of royalties. The verified flag is a signature check — an address can only be marked verified if it signed. That makes it hard to forge someone else's name onto a token, but it is not a badge of legitimacy: a verified creator can be a scammer, and a real project's coin can be unverified.",
    "short": [
      {
        "b": "Verified means the address signed.",
        "t": "Marking an address verified on a metadata account requires its signature. A stranger cannot set another wallet's verified flag."
      },
      {
        "b": "It is not a legitimacy rating.",
        "t": "Anyone can verify their own address on their own token. A verified creator proves who signed, not that the token is official or safe."
      },
      {
        "b": "Unverified is common.",
        "t": "Many launchpad tokens and honest tiny tokens leave the creators list unverified or empty. Its absence is not proof of a scam either."
      }
    ],
    "blocks": [
      {
        "h": "What the creators array holds",
        "code": {
          "lines": [
            "// Metaplex metadata account (after decoding):",
            "creators: [",
            "  { address: '<wallet>', verified: true,  share: 100 },",
            "  { address: '<wallet>', verified: false, share: 0 }",
            "]",
            "",
            "// verified: true  => that address signed when the metadata was set",
            "// share          => royalty split, 0-100",
            "// the update authority is a separate field on the metadata account"
          ]
        }
      },
      {
        "h": "What it can and cannot prove",
        "table": {
          "head": [
            "Question",
            "Does verified creator answer it?",
            "Where to check instead"
          ],
          "rows": [
            [
              "Did this wallet sign for the listing?",
              "Yes — that is what verified means",
              "The metadata account"
            ],
            [
              "Is the token official / legitimate?",
              "No",
              "The project's own channels and the mint address"
            ],
            [
              "Can the metadata change?",
              "No",
              "The update authority and isMutable"
            ],
            [
              "Who gets royalties?",
              "Yes — the share fields",
              "Or derive from the creators array"
            ],
            [
              "Is the mint or freeze authority gone?",
              "No",
              "The mint account"
            ]
          ]
        }
      },
      {
        "h": "How to read it",
        "p": [
          "Fetch the Metaplex metadata account for the mint and decode the creators array. Compare the addresses with the project's own published creator wallet or with the deployer address from the creation transaction. A mismatch does not always mean a fake — a project may use a treasury or a tool wallet — but it is a question to answer before trusting the label.",
          "Remember that the verified flag is about the signature at the time the metadata was set. The update authority can change the creators list afterwards unless it has been revoked."
        ],
        "warn": "A verified creator is not a security audit. A scam token can be verified by its own creator wallet in one transaction, and a copy can name a real creator as unverified."
      }
    ],
    "faq": [
      {
        "q": "What does a verified creator mean on Solana?",
        "a": "It means that the creator address signed when the metadata listing was set, so the flag cannot be forged for someone else's wallet. It does not mean the token is legitimate."
      },
      {
        "q": "Can someone fake a verified creator on a token?",
        "a": "They cannot mark another wallet as verified without its signature. They can verify their own wallet, and they can list a real creator as unverified — so the flag tells you who signed, not who is honest."
      },
      {
        "q": "What if the token has no verified creator?",
        "a": "Many legitimate small and launchpad tokens do not verify the creators list. Its absence is common and is not proof of a scam; check the mint, liquidity and holders instead."
      },
      {
        "q": "Where do I read the creators array?",
        "a": "Decode the Metaplex metadata account for the mint. The creators list is near the end of the Borsh layout, after the seller fee basis points."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-token-metadata-json-metaplex-fetch.html",
        "t": "Fetch a token's metadata JSON",
        "d": "How to read the Metaplex account including the creators array."
      },
      {
        "h": "/glossary/metadata-update-authority.html",
        "t": "Metadata update authority",
        "d": "Who can change the listing and the creators list."
      },
      {
        "h": "/guides/how-to-spot-fake-solana-contract-address.html",
        "t": "Spot a fake Solana contract address",
        "d": "The mint address, not the metadata badge, is the identity."
      }
    ]
  },
  {
    "slug": "solana-goplus-token-sniffer-solana-check",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Token scan · Third-party",
    "question": "Do Token Sniffer or GoPlus cover Solana tokens, and how reliable is the score?",
    "shortQ": "GoPlus publishes a Solana token-security endpoint and many wallets show its result; Token Sniffer's coverage has centred on EVM chains, so confirm Solana support on its site first — either way a score is a rule-based read of the mint and pool, not a verdict, and the mint account is the source",
    "title": "Token Sniffer and GoPlus for Solana: How Reliable? | AutoCat",
    "desc": "GoPlus covers Solana with a token-security API; Token Sniffer is mostly EVM, so check Solana support. Either score is a rule-based read of the mint, not a verdict.",
    "keywords": "goplus solana token security, token sniffer solana, goplus api solana token, token sniffer supported chains, crypto token scanner reliability, token security score solana, goplus vs token sniffer, token audit score meaning",
    "lede": "Token scanners offer a score for a new token so you do not have to read the mint yourself. GoPlus runs a Solana token-security API, and its result appears in several wallets; Token Sniffer has historically covered EVM chains and its Solana coverage should be checked on the site. Whatever the tool, the score is a rule set applied to public data — useful as a second opinion and never the source of truth.",
    "short": [
      {
        "b": "GoPlus covers Solana; Token Sniffer mostly EVM.",
        "t": "GoPlus has a Solana token-security endpoint. Token Sniffer's focus has been EVM chains; confirm whether it supports Solana before relying on it for a Solana mint."
      },
      {
        "b": "A score is a rule set.",
        "t": "Scanners read authorities, Token-2022 extensions, LP ownership and holder share and apply thresholds. They miss what their rules do not cover."
      },
      {
        "b": "The mint account is the source.",
        "t": "For the permissions, read the mint yourself; for the liquidity and holders, read the pool and the holder list."
      }
    ],
    "blocks": [
      {
        "h": "What a scanner typically reads on Solana",
        "table": {
          "head": [
            "Check",
            "Usually covered",
            "Typical miss"
          ],
          "rows": [
            [
              "Mint / freeze authority",
              "Yes",
              "Nothing — it is a field"
            ],
            [
              "Token-2022 extensions",
              "Often",
              "New extensions not yet in the rule set"
            ],
            [
              "LP burned / locked",
              "Yes",
              "Which pool it inspected; LP mint authority"
            ],
            [
              "Holder concentration",
              "Yes",
              "Clusters and bundle supply across wallets"
            ],
            [
              "Insider / dev behaviour",
              "Sometimes",
              "Funding traces and intent"
            ],
            [
              "Pool depth",
              "Rarely",
              "Whether a position can exit"
            ]
          ]
        }
      },
      {
        "h": "Using a scanner well",
        "code": {
          "lines": [
            "# use the score as a pointer, then confirm from the source:",
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "//   authorities + extensions",
            "",
            "// liquidity on the pool that carries the volume:",
            "//   LP supply vs incinerator, LP mintAuthority",
            "",
            "// holders and clusters:",
            "getTokenLargestAccounts <MINT> + getMultipleAccounts",
            "",
            "// sell test: simulate at size; tiny round trip"
          ]
        }
      },
      {
        "h": "Why scanners disagree",
        "p": [
          "Different scanners use different rules, different pools and different snapshots. One may look at the first pool it finds and call the LP burned; another may look at the busiest pool. One may parse a new Token-2022 extension; another may not know it yet.",
          "That is why a single green score is weak evidence and two scores that disagree are a signal to look yourself. The mint account, the busiest pool and the holder list are the facts every score is approximating."
        ],
        "warn": "A scanner score is an opinion produced by rules. Do not let a green badge stand in for reading the mint, the pool and the holders — especially on a Token-2022 token or a token with several pools."
      }
    ],
    "faq": [
      {
        "q": "Does GoPlus support Solana tokens?",
        "a": "Yes. GoPlus publishes a Solana token-security API, and its results are shown in some wallets. It reads public Solana data such as authorities, extensions and holder concentration."
      },
      {
        "q": "Does Token Sniffer support Solana?",
        "a": "Token Sniffer's coverage has centred on EVM chains. Confirm on its site whether Solana is supported before relying on a score for a Solana mint."
      },
      {
        "q": "How reliable are token security scores?",
        "a": "They are rule-based reads of public data and can miss clusters, pool depth or new extensions. Treat a score as a second opinion and verify the mint, the pool and the holders yourself."
      },
      {
        "q": "Why do two scanners give different scores for the same token?",
        "a": "Different rules, different pools inspected and different snapshots. When scores disagree, read the mint account, the busiest pool's LP and the holder list yourself."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rugcheck-good-score-still-rug.html",
        "t": "Why a good score can still rug",
        "d": "What a risk score covers and what it cannot see."
      },
      {
        "h": "/guides/token-2022-freeze-authority-risks.html",
        "t": "Token-2022 authority risks",
        "d": "The extensions a scanner may or may not know about."
      },
      {
        "h": "/guides/solana-token-check-before-buying.html",
        "t": "Check a token before buying",
        "d": "The checks that replace a score."
      }
    ]
  },
  {
    "slug": "solana-authority-renounced-vs-revoked",
    "group": "solana",
    "date": "2026-12-21",
    "tag": "Authority · Renounced",
    "question": "What is the difference between a renounced and a revoked Solana token authority?",
    "shortQ": "In Solana's data model the only real state is the authority field being null — that is what 'revoked' means — while 'renounced' is a marketing word for giving up a permission; projects sometimes call an authority renounced while it was only transferred to another wallet, and mint, freeze and metadata authorities are separate fields that each need reading",
    "title": "Renounced vs Revoked: Solana Token Authorities | AutoCat",
    "desc": "Revoked means the authority field is null. Renounced is a label — check the field itself, because an authority can be transferred rather than nulled and each authority is separate.",
    "keywords": "renounced vs revoked token authority, solana authority renounced meaning, mint authority revoked null, token authority transferred, is renounced authority safe, check authority field solana, renounce mint freeze authority",
    "lede": "Token dashboards use two words that sound final: renounced and revoked. On Solana the data model knows only one of them. An authority is an optional public key in the mint account; when it is <i>null</i>, no one holds it and the permission is gone. That is what revoked means. Renounced is a label a project or a scanner applies — sometimes correctly, sometimes for an authority that was merely moved to another wallet.",
    "short": [
      {
        "b": "Null is the only real state.",
        "t": "Read mintAuthority and freezeAuthority in the mint account. Null means the permission cannot be used by anyone, forever."
      },
      {
        "b": "Transferred is not revoked.",
        "t": "An authority moved to another wallet is still live. 'Renounced' on a page can be describing a transfer, not a null."
      },
      {
        "b": "Each authority is separate.",
        "t": "Mint, freeze and metadata update authority are different fields. Revoking one does not revoke the others."
      }
    ],
    "blocks": [
      {
        "h": "The fields that actually exist",
        "table": {
          "head": [
            "Authority",
            "Where it lives",
            "Gone when"
          ],
          "rows": [
            [
              "Mint authority",
              "Mint account",
              "mintAuthority is null"
            ],
            [
              "Freeze authority",
              "Mint account",
              "freezeAuthority is null"
            ],
            [
              "Metadata update authority",
              "Metaplex metadata account",
              "updateAuthority is null or isMutable is false"
            ],
            [
              "Token-2022 transfer-fee authority",
              "Mint extensions",
              "transferFeeConfigAuthority is null"
            ],
            [
              "Token-2022 transfer-hook authority",
              "Mint extensions",
              "transferHook authority is null"
            ]
          ]
        }
      },
      {
        "h": "How to read it",
        "code": {
          "lines": [
            "getAccountInfo <MINT> { encoding: 'jsonParsed' }",
            "// info.mintAuthority    -> null = revoked",
            "// info.freezeAuthority  -> null = revoked",
            "// info.extensions -> transferFeeConfig.transferFeeConfigAuthority,",
            "//                   transferHook.authority, permanentDelegate...",
            "",
            "// metadata account:",
            "//   updateAuthority, isMutable",
            "",
            "// a sentence on a website saying 'renounced' is not one of these fields"
          ]
        }
      },
      {
        "h": "Why the distinction matters",
        "p": [
          "A project that transfers its mint authority to a 'burn' wallet or a 'dead' address and calls it renounced has not nulled the field. Whether that wallet is really unusable is an assumption — you are trusting the key was destroyed. A null field requires no trust.",
          "Plural 'authorities renounced' is often true for one authority and false for another. Read each field; the freeze authority and the metadata update authority are the ones most often forgotten."
        ],
        "warn": "When a page and the mint agree that the authority is null, that is a check. When the page says renounced and the field holds an address, trust the field."
      }
    ],
    "faq": [
      {
        "q": "What does 'revoked' mean for a Solana token authority?",
        "a": "The authority field in the mint or metadata account is null, so the permission can no longer be exercised by anyone. That is the actual on-chain state."
      },
      {
        "q": "What does 'renounced' mean?",
        "a": "It is a label for giving up a permission. On Solana it is real only if the authority field is null. If the authority was transferred to another wallet, the permission is still live."
      },
      {
        "q": "If mint authority is renounced, is the freeze authority also gone?",
        "a": "No. Mint authority and freeze authority are separate fields. A token can have one revoked and the other live."
      },
      {
        "q": "How do I verify an authority is really revoked?",
        "a": "Open the mint account with getAccountInfo jsonParsed and read mintAuthority and freezeAuthority; for metadata, read the update authority and isMutable. Null is revoked; an address is not."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-mint-authority-revoked-check.html",
        "t": "Check a mint authority is revoked",
        "d": "The call and the fields that show a null authority."
      },
      {
        "h": "/glossary/authority-renounced.html",
        "t": "Authority renounced",
        "d": "What renouncing an authority means in practice."
      },
      {
        "h": "/glossary/mint-authority.html",
        "t": "Mint authority",
        "d": "What the mint authority can do and why null matters."
      }
    ]
  }
];
