#!/usr/bin/env node
/* =====================================================================
   Batch 59 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000-b for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch41-50.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-dexscreener-token-vs-pair-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What is the difference between a token address and a pair address on DexScreener?",
    "shortQ": "The token address is the token contract's mint or contract, which is the same across every pool that trades it, while the pair address is the pool contract for one specific pair on one DEX and chain. A token page shows pairs by pool, so check the token address for doing a swap and the pair address when you need that specific pool's liquidity or contract.",
    "title": "DexScreener: Token Address vs Pair Address | AutoCat",
    "desc": "The token address is the token contract's mint or contract, which is the same across every pool that trades it, while the pair address is the pool contract for one specific pair on one DEX and chain.",
    "keywords": "crypto dexscreener token vs pair, onchain · dexscreener & birdeye, what is the difference between a token address and a pair address on dexscreener",
    "lede": "One token can have many pairs, and the pair address identifies the exact pool, the token address identifies the asset itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The token address is the token contract's mint or contract, which is the same across every pool that trades it, while the pair address is the pool contract for one specific pair on one DEX and chain."
      },
      {
        "b": "Most common cause.",
        "t": "The user copied the pair address and imported it as a token in the wallet."
      },
      {
        "b": "The fix.",
        "t": "Use the token address to import a token in a wallet or paste into a DEX."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "One token can have many pairs, and the pair address identifies the exact pool, the token address identifies the asset itself."
        ],
        "code": {
          "lines": [
            "token address: mint/contract (same across pools)",
            "pair address: pool contract (one DEX, one chain, one pair)",
            "// DexScreener URL: .../solana/<pairAddress>",
            "// token page: .../solana/<tokenAddress>"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user copied the pair address and imported it as a token in the wallet.",
          "The token had several pairs and the user looked at the wrong pool's liquidity.",
          "The pair address on another chain differed from the pair the user intended."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the token address to import a token in a wallet or paste into a DEX.",
          "Use the pair address to inspect a specific pool's liquidity and contract.",
          "Verify the chain in the URL and the search result before trusting a page."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between a token address and a pair address on DexScreener?",
        "a": "The token address is the token contract's mint or contract, which is the same across every pool that trades it, while the pair address is the pool contract for one specific pair on one DEX and chain. A token page shows pairs by pool, so check the token address for doing a swap and the pair address when you need that specific pool's liquidity or contract."
      },
      {
        "q": "Is the pair address a token?",
        "a": "No, it is the pool contract; importing it as a token shows nothing useful."
      },
      {
        "q": "Which address do I give an exchange?",
        "a": "The token address (mint or contract) on the chain they support."
      },
      {
        "q": "Why does a token have several pair addresses?",
        "a": "It can be traded on several DEXs and against several quote assets, each with its own pair address."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-makers-buyers-sellers.html",
        "t": "What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?",
        "d": "Makers counts the distinct wallets that traded the pair in the window, buyers counts the wallets that bought and sellers the wallets that…"
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-liquidity-locked-percent",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What does the liquidity locked percentage on DexScreener mean?",
    "shortQ": "The locked percentage is the share of the pool's LP tokens held by a lock contract or burned, shown by the pair's holders, while the rest is held by the deployer or other wallets that can remove liquidity. A low locked share means someone could pull the liquidity, and even locked liquidity should be checked against the lock contract's unlock date and admin functions.",
    "title": "DexScreener Liquidity Locked Percentage | AutoCat",
    "desc": "The locked percentage is the share of the pool's LP tokens held by a lock contract or burned, shown by the pair's holders, while the rest is held by the deployer or other wallets that can remove…",
    "keywords": "crypto dexscreener liquidity locked percent, onchain · dexscreener & birdeye, what does the liquidity locked percentage on dexscreener mean",
    "lede": "Locking removes LP tokens from the deployer's control for a period, which is why the percentage and the unlock date matter for rug risk.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The locked percentage is the share of the pool's LP tokens held by a lock contract or burned, shown by the pair's holders, while the rest is held by the deployer or other wallets that can remove liquidity."
      },
      {
        "b": "Why it happens.",
        "t": "The liquidity funded a rug pull because most LP tokens were held by the deployer."
      },
      {
        "b": "What to do.",
        "t": "Check the locked percentage and who holds the remaining LP tokens."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Locking removes LP tokens from the deployer's control for a period, which is why the percentage and the unlock date matter for rug risk."
        ],
        "code": {
          "lines": [
            "// check on pair page",
            "LP token holders -> lock contract, burn address, deployer",
            "lock: unlock date, owner privileges, percentage"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The liquidity funded a rug pull because most LP tokens were held by the deployer.",
          "The lock contract had an owner who could withdraw the LP tokens before the unlock date.",
          "The burned LP tokens were sent to a burn address and could not be withdrawn."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the locked percentage and who holds the remaining LP tokens.",
          "Read the lock contract's unlock date and admin functions.",
          "Treat a fully unlocked new pool as high rug risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the liquidity locked percentage on DexScreener mean?",
        "a": "The locked percentage is the share of the pool's LP tokens held by a lock contract or burned, shown by the pair's holders, while the rest is held by the deployer or other wallets that can remove liquidity. A low locked share means someone could pull the liquidity, and even locked liquidity should be checked against the lock contract's unlock date and admin functions."
      },
      {
        "q": "Is a 100 percent lock safe?",
        "a": "It removes rug-by-liquidity risk, but the token contract can still have other traps."
      },
      {
        "q": "What does burned LP mean?",
        "a": "The LP tokens were sent to an unrecoverable address, so the liquidity is effectively locked forever."
      },
      {
        "q": "Who pays for the lock?",
        "a": "Usually the project pays the lock service fee and the lock is recorded on chain."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-both-sides.html",
        "t": "Does the liquidity number on DexScreener count both sides of a Solana pool?",
        "d": "Yes: the liquidity figure is the pool's total value, both the token side and the SOL or USDC side combined, so the side you actually sell…"
      },
      {
        "h": "/qa/solana-gmgn-bundled-insider-tag-meaning.html",
        "t": "What do GMGN's 'bundled' and 'insider' tags mean for a Solana token?",
        "d": "They are GMGN's heuristics, not on-chain labels: 'bundled' flags a share of supply bought together by wallets linked through funding or the…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-boosted-token-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What does a boosted token on DexScreener mean?",
    "shortQ": "A boost is a paid promotion that gives a token more visibility at the top of the trending list and in search, and it does not mean DexScreener verified or endorsed the token. Paid boosts are a common tool for new or memecoin projects, so treat boosted placement as advertising and do your own checks on the contract and liquidity.",
    "title": "DexScreener Boosted Tokens Explained | AutoCat",
    "desc": "A boost is a paid promotion that gives a token more visibility at the top of the trending list and in search, and it does not mean DexScreener verified or endorsed the token.",
    "keywords": "crypto dexscreener boosted token meaning, onchain · dexscreener & birdeye, what does a boosted token on dexscreener mean",
    "lede": "Visually a boosted token looks more prominent, but the boost is a promotion product and carries no safety validation.",
    "short": [
      {
        "b": "In short.",
        "t": "A boost is a paid promotion that gives a token more visibility at the top of the trending list and in search, and it does not mean DexScreener verified or endorsed the token."
      },
      {
        "b": "Usual trigger.",
        "t": "The user bought a boosted token assuming it was verified and it was a scam."
      },
      {
        "b": "How to resolve it.",
        "t": "Treat a boost as advertising and check the token contract and liquidity."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Visually a boosted token looks more prominent, but the boost is a promotion product and carries no safety validation."
        ],
        "code": {
          "lines": [
            "// boost",
            "paid promo -> more visibility / trending placement",
            "// not a security review",
            "verify: contract, liquidity lock, holders, age"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user bought a boosted token assuming it was verified and it was a scam.",
          "The project boosted its token to get attention during launch.",
          "The boost was visible while the token had very low liquidity."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat a boost as advertising and check the token contract and liquidity.",
          "Look at holder distribution and token age before buying.",
          "Do not consider a boost a safety signal."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a boosted token on DexScreener mean?",
        "a": "A boost is a paid promotion that gives a token more visibility at the top of the trending list and in search, and it does not mean DexScreener verified or endorsed the token. Paid boosts are a common tool for new or memecoin projects, so treat boosted placement as advertising and do your own checks on the contract and liquidity."
      },
      {
        "q": "Does a boost mean the team paid DexScreener?",
        "a": "Yes, a boost is a paid visibility product bought from the platform, not an endorsement."
      },
      {
        "q": "Are boosted tokens checked for scams?",
        "a": "No, a boost does not verify the token's contract code, liquidity or fairness in any way."
      },
      {
        "q": "How much does a boost cost?",
        "a": "The price depends on the product and time window and is shown in the boost section."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-gmgn-bundled-insider-tag-meaning.html",
        "t": "What do GMGN's 'bundled' and 'insider' tags mean for a Solana token?",
        "d": "They are GMGN's heuristics, not on-chain labels: 'bundled' flags a share of supply bought together by wallets linked through funding or the…"
      },
      {
        "h": "/qa/solana-dex-aggregator-vs-direct-pool-swap.html",
        "t": "Is swapping through Jupiter better than swapping directly on Raydium or Orca?",
        "d": "An aggregator usually gives the better price because it compares and splits routes across every pool, while a direct pool swap is simpler —…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-ads-paid-placement",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How do paid ads and sponsored placements work on DexScreener?",
    "shortQ": "Sponsored placements and boosted listings are paid promotions sold to projects, displayed on the site separate from the token data, and they can appear for risky or unverified projects. The platform may review some ads for content, but that is not an audit of the token, so the ad slot says the payment happened, not that the asset is safe.",
    "title": "DexScreener Paid Ads and Sponsored Placements | AutoCat",
    "desc": "Sponsored placements and boosted listings are paid promotions sold to projects, displayed on the site separate from the token data, and they can appear for risky or unverified projects.",
    "keywords": "crypto dexscreener ads paid placement, onchain · dexscreener & birdeye, how do paid ads and sponsored placements work on dexscreener",
    "lede": "An ad placement is a business product with its own acceptance policy, separate from the token's due diligence.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Sponsored placements and boosted listings are paid promotions sold to projects, displayed on the site separate from the token data, and they can appear for risky or unverified projects."
      },
      {
        "b": "Common trigger.",
        "t": "The user clicked a sponsored banner for an unverified token and lost funds."
      },
      {
        "b": "What fixes it.",
        "t": "Check the promoted label and treat ad placements as marketing."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "An ad placement is a business product with its own acceptance policy, separate from the token's due diligence."
        ],
        "code": {
          "lines": [
            "// ad slot",
            "paid by project -> shown in sponsored/boosted areas",
            "// not: token verification or endorsement"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user clicked a sponsored banner for an unverified token and lost funds.",
          "The project bought a sponsored placement during its launch week.",
          "The ad slot was labeled as promoted while the token had low liquidity."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the promoted label and treat ad placements as marketing.",
          "Verify the token contract, liquidity and holder distribution separately.",
          "Report scams to the platform and community lists."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do paid ads and sponsored placements work on DexScreener?",
        "a": "Sponsored placements and boosted listings are paid promotions sold to projects, displayed on the site separate from the token data, and they can appear for risky or unverified projects. The platform may review some ads for content, but that is not an audit of the token, so the ad slot says the payment happened, not that the asset is safe."
      },
      {
        "q": "Does DexScreener screen advertisers?",
        "a": "Platforms have some content policies, but advertising does not equal verification."
      },
      {
        "q": "Are ads labeled as promoted?",
        "a": "Yes, paid placements are typically marked as sponsored or promoted."
      },
      {
        "q": "Can ads be a scam?",
        "a": "Yes, a promoted project can still be untrustworthy despite the payment."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-vs-fdv.html",
        "t": "What do liquidity and FDV mean on a DexScreener pair?",
        "d": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is…"
      },
      {
        "h": "/qa/crypto-dex-twap-oracle-manipulation-cost.html",
        "t": "How much does it cost to manipulate a DEX TWAP oracle?",
        "d": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-badges-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What do DexScreener's badges and profile updates mean?",
    "shortQ": "Badges and profile updates usually indicate that the token owner or project paid for and submitted information like logo or website for the token profile, or met certain listing criteria; they are not a full audit and can be claimed by anyone who controls the token's mint authority or pays the service. Check who claimed the profile and verify its links against the project's official site.",
    "title": "DexScreener Badges and Token Profile Updates | AutoCat",
    "desc": "Badges and profile updates usually indicate that the token owner or project paid for and submitted information like logo or website for the token profile, or met certain listing criteria; they are…",
    "keywords": "crypto dexscreener badges meaning, onchain · dexscreener & birdeye, what do dexscreener's badges and profile updates mean",
    "lede": "A profile badge is a claimed or paid listing detail, and the authority to update a token profile matters when the token is a meme with a self-appointed owner.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Badges and profile updates usually indicate that the token owner or project paid for and submitted information like logo or website for the token profile, or met certain listing criteria; they are not a full audit and can be claimed by anyone who controls the token's mint authority or pays the service."
      },
      {
        "b": "Most common cause.",
        "t": "The profile was updated by an unknown party with a fake website link."
      },
      {
        "b": "The fix.",
        "t": "Check the profile's links against the project's official site and socials."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "A profile badge is a claimed or paid listing detail, and the authority to update a token profile matters when the token is a meme with a self-appointed owner."
        ],
        "code": {
          "lines": [
            "profile update: owner claims token -> logo, links shown",
            "// check: owner address, official site match",
            "// not: contract audit"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The profile was updated by an unknown party with a fake website link.",
          "The token team claimed its profile and the links matched the official site.",
          "The user assumed the badge meant the contract was audited."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the profile's links against the project's official site and socials.",
          "Look at who controls the token's mint authority to understand who could claim it.",
          "Treat badges as listing metadata, not a safety audit."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do DexScreener's badges and profile updates mean?",
        "a": "Badges and profile updates usually indicate that the token owner or project paid for and submitted information like logo or website for the token profile, or met certain listing criteria; they are not a full audit and can be claimed by anyone who controls the token's mint authority or pays the service. Check who claimed the profile and verify its links against the project's official site."
      },
      {
        "q": "Can the fake profile be reported?",
        "a": "Yes, report the inaccurate profile to the platform with evidence."
      },
      {
        "q": "Who can claim a token profile?",
        "a": "The project team usually claims it through the platform's process; mint authorities matter for unclaimed tokens."
      },
      {
        "q": "Does the logo confirm the token is real?",
        "a": "No, logos and names are easy to copy, so verify the contract address and the official site."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/solana-bullx-limit-order-not-triggered.html",
        "t": "Why didn't my BullX limit order trigger even though the price hit my target?",
        "d": "A BullX limit order triggers on a price the terminal can route, not the last wick on a chart; thin liquidity, a pool migration, the wrong…"
      },
      {
        "h": "/qa/solana-dexscreener-pairs-api.html",
        "t": "What fields does the DexScreener pairs API return for a Solana token?",
        "d": "The DexScreener API returns a pairs array per token with pairAddress, baseToken and quoteToken (address, symbol), priceUsd, priceNative,…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-min-liquidity-filters",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How do I filter DexScreener results for liquidity and safety?",
    "shortQ": "DexScreener lets you filter by chain, liquidity minimum, market cap, age and social links, so set a minimum liquidity well above your trade size to avoid thin pools and check the pair's age and holder count. Filters reduce noise but do not detect a honeypot or a fake token, so verify the contract separately with a honeypot or security check.",
    "title": "DexScreener Filters: Liquidity and Safety | AutoCat",
    "desc": "DexScreener lets you filter by chain, liquidity minimum, market cap, age and social links, so set a minimum liquidity well above your trade size to avoid thin pools and check the pair's age and…",
    "keywords": "crypto dexscreener min liquidity filters, onchain · dexscreener & birdeye, how do i filter dexscreener results for liquidity and safety",
    "lede": "Filters are a screen for size and activity, and contract risk needs its own checks that the listing does not do for you.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "DexScreener lets you filter by chain, liquidity minimum, market cap, age and social links, so set a minimum liquidity well above your trade size to avoid thin pools and check the pair's age and holder count."
      },
      {
        "b": "Why it happens.",
        "t": "The user traded a pool with less liquidity than the trade size and hit huge slippage."
      },
      {
        "b": "What to do.",
        "t": "Set a minimum liquidity several times your trade size."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Filters are a screen for size and activity, and contract risk needs its own checks that the listing does not do for you."
        ],
        "code": {
          "lines": [
            "filters: chain, min liquidity, mcap, age, socials",
            "// example: min liquidity $50k, pair age > 3 days",
            "// then: contract security check, holder distribution"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user traded a pool with less liquidity than the trade size and hit huge slippage.",
          "The token passed the filters but was a honeypot and could not be sold.",
          "The pair was minutes old and the deployer pulled the liquidity."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Set a minimum liquidity several times your trade size.",
          "Check the pair age and holder distribution.",
          "Run a contract and honeypot check before trading."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I filter DexScreener results for liquidity and safety?",
        "a": "DexScreener lets you filter by chain, liquidity minimum, market cap, age and social links, so set a minimum liquidity well above your trade size to avoid thin pools and check the pair's age and holder count. Filters reduce noise but do not detect a honeypot or a fake token, so verify the contract separately with a honeypot or security check."
      },
      {
        "q": "Does a liquidity filter find scams?",
        "a": "No, it only filters pools by size; the contract can still be malicious."
      },
      {
        "q": "What minimum liquidity is reasonable?",
        "a": "Depends on your trade; generally at least several times the trade size."
      },
      {
        "q": "Why is age a useful filter?",
        "a": "Older pairs have survived the early rug window and have a track record."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-pairs-api.html",
        "t": "What fields does the DexScreener pairs API return for a Solana token?",
        "d": "The DexScreener API returns a pairs array per token with pairAddress, baseToken and quoteToken (address, symbol), priceUsd, priceNative,…"
      },
      {
        "h": "/qa/crypto-dex-twap-oracle-manipulation-cost.html",
        "t": "How much does it cost to manipulate a DEX TWAP oracle?",
        "d": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-buys-sells-counting",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How are buys and sells counted on DexScreener?",
    "shortQ": "DexScreener counts trades on the pair as buys when the token is bought with the quote asset and sells when it is sold, within time windows such as 5 minutes, 1 hour and 24 hours, based on the swaps it indexes from the pool. Trades from time windows can be skewed by wash trading, so compare the buy/sell count with volume and unique traders rather than trusting the ratio alone.",
    "title": "DexScreener Buys and Sells Counting | AutoCat",
    "desc": "DexScreener counts trades on the pair as buys when the token is bought with the quote asset and sells when it is sold, within time windows such as 5 minutes, 1 hour and 24 hours, based on the swaps…",
    "keywords": "crypto dexscreener buys sells counting, onchain · dexscreener & birdeye, how are buys and sells counted on dexscreener",
    "lede": "The buy and sell counts are simple swap counts by direction, which makes them easy for bots to manipulate with small trades.",
    "short": [
      {
        "b": "In short.",
        "t": "DexScreener counts trades on the pair as buys when the token is bought with the quote asset and sells when it is sold, within time windows such as 5 minutes, 1 hour and 24 hours, based on the swaps it indexes from the pool."
      },
      {
        "b": "Usual trigger.",
        "t": "The token showed many buys but they were small wash trades from a few wallets."
      },
      {
        "b": "How to resolve it.",
        "t": "Compare buy/sell counts with volume and unique traders."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The buy and sell counts are simple swap counts by direction, which makes them easy for bots to manipulate with small trades."
        ],
        "code": {
          "lines": [
            "// per pair, per window",
            "txns: { buys, sells }",
            "volume: { buyVolume, sellVolume }",
            "// check unique traders and average trade size"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token showed many buys but they were small wash trades from a few wallets.",
          "The sells count exceeded buys and the price was falling.",
          "The count lagged behind the latest trades because indexing updates as blocks confirm."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare buy/sell counts with volume and unique traders.",
          "Check average trade size to spot wash trading patterns.",
          "Use the counts as activity context, not a buy signal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are buys and sells counted on DexScreener?",
        "a": "DexScreener counts trades on the pair as buys when the token is bought with the quote asset and sells when it is sold, within time windows such as 5 minutes, 1 hour and 24 hours, based on the swaps it indexes from the pool. Trades from time windows can be skewed by wash trading, so compare the buy/sell count with volume and unique traders rather than trusting the ratio alone."
      },
      {
        "q": "Do buy counts include wash trades?",
        "a": "They count every swap, so repeated self-trades can inflate them."
      },
      {
        "q": "Why do counts differ between sites?",
        "a": "Each platform indexes different pools and may filter differently."
      },
      {
        "q": "Is the sell count a rug indicator?",
        "a": "A sudden surge of sells with liquidity exiting can be a rug sign."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-both-sides.html",
        "t": "Does the liquidity number on DexScreener count both sides of a Solana pool?",
        "d": "Yes: the liquidity figure is the pool's total value, both the token side and the SOL or USDC side combined, so the side you actually sell…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-price-discrepancy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "Why does DexScreener show a different price than my wallet or the DEX?",
    "shortQ": "DexScreener aggregates several pools and may show a last price from one pool or a combined view, while your wallet or DEX may quote another pool, use a different quote asset or include a price impact for your size. Prices can also differ by seconds as trades land, so check the specific pair address and the pool you are trading in before comparing.",
    "title": "Why Prices Differ: DexScreener vs Wallet | AutoCat",
    "desc": "DexScreener aggregates several pools and may show a last price from one pool or a combined view, while your wallet or DEX may quote another pool, use a different quote asset or include a price impact…",
    "keywords": "crypto dexscreener price discrepancy, onchain · dexscreener & birdeye, why does dexscreener show a different price than my wallet or the dex",
    "lede": "A price is pool-specific and time-specific, and an aggregator's displayed price may come from a different pool than the one your swap routes through.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "DexScreener aggregates several pools and may show a last price from one pool or a combined view, while your wallet or DEX may quote another pool, use a different quote asset or include a price impact for your size."
      },
      {
        "b": "Common trigger.",
        "t": "The wallet quoted a worse price because its route went through a thinner pool."
      },
      {
        "b": "What fixes it.",
        "t": "Confirm the pair address on the DEX matches the DexScreener pair you looked at."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "A price is pool-specific and time-specific, and an aggregator's displayed price may come from a different pool than the one your swap routes through."
        ],
        "code": {
          "lines": [
            "// check the pair you are trading",
            "pair price = reserve ratio adjusted for decimals",
            "// aggregator may show another pair or last trade price",
            "// add price impact for your trade size"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet quoted a worse price because its route went through a thinner pool.",
          "The DexScreener price was from a different pair than the user was trading.",
          "The price changed between the page load and the transaction due to a new trade."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the pair address on the DEX matches the DexScreener pair you looked at.",
          "Check the quote and price impact in the swap interface before sending.",
          "Refresh the page to compare prices at the same moment."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does DexScreener show a different price than my wallet or the DEX?",
        "a": "DexScreener aggregates several pools and may show a last price from one pool or a combined view, while your wallet or DEX may quote another pool, use a different quote asset or include a price impact for your size. Prices can also differ by seconds as trades land, so check the specific pair address and the pool you are trading in before comparing."
      },
      {
        "q": "Is DexScreener's price the official price?",
        "a": "No, it is derived from the pools it indexes, and it may show a different pool than your trade."
      },
      {
        "q": "Why is the chart price different from the trade quote?",
        "a": "The trade quote includes price impact and the route's specific pools."
      },
      {
        "q": "Which price should I trust?",
        "a": "The quote from the pool you actually trade in at the moment of the swap."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-photon-dev-sniper-badge-meaning.html",
        "t": "What do the dev-holding and sniper badges on Photon mean for a new Solana token?",
        "d": "They are the trading terminal's summaries of public data: dev holding is the creator wallet's share of the token (its launch buy and…"
      },
      {
        "h": "/qa/solana-bullx-limit-order-not-triggered.html",
        "t": "Why didn't my BullX limit order trigger even though the price hit my target?",
        "d": "A BullX limit order triggers on a price the terminal can route, not the last wick on a chart; thin liquidity, a pool migration, the wrong…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-api-pairs-endpoint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How do I use the DexScreener API to get token pairs?",
    "shortQ": "DexScreener's public API has endpoints for token pairs by chain and token address, such as the token-pairs path with the chain id and token address and the latest token pairs path, returning JSON with price, liquidity and txns per pair. Use the pair's chainId and dexId fields to filter, and cache responses because the API has rate limits.",
    "title": "DexScreener API: Token Pairs Endpoint | AutoCat",
    "desc": "DexScreener's public API has endpoints for token pairs by chain and token address, such as the token-pairs path with the chain id and token address and the latest token pairs path, returning JSON…",
    "keywords": "crypto dexscreener api pairs endpoint, onchain · dexscreener & birdeye, how do i use the dexscreener api to get token pairs",
    "lede": "The API returns pool-level market data for a token across DEXs, so you filter and aggregate by chain and dex from the response.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DexScreener's public API has endpoints for token pairs by chain and token address, such as the token-pairs path with the chain id and token address and the latest token pairs path, returning JSON with price, liquidity and txns per pair."
      },
      {
        "b": "Most common cause.",
        "t": "The request used a token address from the wrong chain and returned empty pairs."
      },
      {
        "b": "The fix.",
        "t": "Use the endpoint version that matches the chain id and token address you need."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The API returns pool-level market data for a token across DEXs, so you filter and aggregate by chain and dex from the response."
        ],
        "code": {
          "lines": [
            "GET /latest/dex/tokens/{tokenAddress}",
            "GET /token-pairs/v1/{chainId}/{tokenAddress}",
            "// response: pairs[] with chainId, dexId, priceUsd, liquidity, volume, txns"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The request used a token address from the wrong chain and returned empty pairs.",
          "The script called the API on every poll and hit the rate limit.",
          "The response had several pairs and the script took the first one regardless of liquidity."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the endpoint version that matches the chain id and token address you need.",
          "Cache the responses and respect the rate limits.",
          "Pick the pair with the most liquidity or filter by dex and chain."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use the DexScreener API to get token pairs?",
        "a": "DexScreener's public API has endpoints for token pairs by chain and token address, such as the token-pairs path with the chain id and token address and the latest token pairs path, returning JSON with price, liquidity and txns per pair. Use the pair's chainId and dexId fields to filter, and cache responses because the API has rate limits."
      },
      {
        "q": "Is the DexScreener API free?",
        "a": "It has a public endpoint with rate limits; higher limits may require an API key."
      },
      {
        "q": "Does it include new pairs?",
        "a": "Yes, there are profile and latest pair endpoints for discovery."
      },
      {
        "q": "What does liquidity.priceUsd mean?",
        "a": "It is the USD value of the tokens held as liquidity in that specific pool."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/crypto-dex-twap-oracle-manipulation-cost.html",
        "t": "How much does it cost to manipulate a DEX TWAP oracle?",
        "d": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must…"
      },
      {
        "h": "/qa/solana-photon-dev-sniper-badge-meaning.html",
        "t": "What do the dev-holding and sniper badges on Photon mean for a new Solana token?",
        "d": "They are the trading terminal's summaries of public data: dev holding is the creator wallet's share of the token (its launch buy and…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-api-rate-limits",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What are the DexScreener API rate limits?",
    "shortQ": "DexScreener throttles its public API with per-IP rate limits such as a few hundred requests per minute on the token endpoints and tighter limits on some other endpoints, returning 429 when exceeded. Batch by requesting the token endpoint for each token, cache data, and back off exponentially with a retry after the window, or request API access for higher limits.",
    "title": "DexScreener API Rate Limits | AutoCat",
    "desc": "DexScreener throttles its public API with per-IP rate limits such as a few hundred requests per minute on the token endpoints and tighter limits on some other endpoints, returning 429 when exceeded.",
    "keywords": "crypto dexscreener api rate limits, onchain · dexscreener & birdeye, what are the dexscreener api rate limits",
    "lede": "The limits are enforced per IP and per endpoint, so polling many tokens from one server quickly reaches the cap.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "DexScreener throttles its public API with per-IP rate limits such as a few hundred requests per minute on the token endpoints and tighter limits on some other endpoints, returning 429 when exceeded."
      },
      {
        "b": "Why it happens.",
        "t": "The bot polled hundreds of tokens every second and got 429 responses."
      },
      {
        "b": "What to do.",
        "t": "Cache responses and poll at the interval you actually need."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The limits are enforced per IP and per endpoint, so polling many tokens from one server quickly reaches the cap."
        ],
        "code": {
          "lines": [
            "429 -> backoff and retry after window",
            "cache: poll each token every 30-60s",
            "batch: avoid one request per pair per loop"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The bot polled hundreds of tokens every second and got 429 responses.",
          "The script retried immediately and remained rate limited.",
          "The cache cut the request count and the data stayed fresh enough."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Cache responses and poll at the interval you actually need.",
          "Back off on 429 and honor the retry window.",
          "Request higher API limits if you need frequent data for many tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the DexScreener API rate limits?",
        "a": "DexScreener throttles its public API with per-IP rate limits such as a few hundred requests per minute on the token endpoints and tighter limits on some other endpoints, returning 429 when exceeded. Batch by requesting the token endpoint for each token, cache data, and back off exponentially with a retry after the window, or request API access for higher limits."
      },
      {
        "q": "How do I know the limit?",
        "a": "The API documentation lists limits per endpoint, and the 429 response signals you hit them."
      },
      {
        "q": "Does the limit apply per IP or per key?",
        "a": "Public endpoint limits are applied per IP; keyed access has its own limits."
      },
      {
        "q": "Can I get a higher limit?",
        "a": "Yes, DexScreener offers API plans and keys for higher limits."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-dex-pool-vault-pda.html",
        "t": "What is a DEX pool vault, and who can move the tokens inside it?",
        "d": "A DEX pool vault is an SPL token account whose authority is a program-derived address — a PDA derived from the pool program and the pool —…"
      },
      {
        "h": "/qa/solana-dexscreener-boost-what-it-proves.html",
        "t": "What does a DexScreener token boost do, and does it mean the token is legitimate?",
        "d": "A DexScreener boost is a paid promotion that buys visibility on the tracker — trending spots and a boost badge — and anyone can buy it for…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-multiple-pools-summary",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "Why does DexScreener show several pools for the same token?",
    "shortQ": "A token can have pools on several DEXs, several quote assets such as SOL, USDC or a wrapped token, and even several fee tiers, so DexScreener lists each pool separately and may show a combined token price from the most liquid ones. Pools can differ in price and liquidity, and a thin pool with a strange quote asset can show a misleading price.",
    "title": "Why a Token Has Several Pools on DexScreener | AutoCat",
    "desc": "A token can have pools on several DEXs, several quote assets such as SOL, USDC or a wrapped token, and even several fee tiers, so DexScreener lists each pool separately and may show a combined token…",
    "keywords": "crypto dexscreener multiple pools summary, onchain · dexscreener & birdeye, why does dexscreener show several pools for the same token",
    "lede": "Each pair is a separate pool contract with its own reserves, so a page lists all pairs and the token summary is a weighted view.",
    "short": [
      {
        "b": "In short.",
        "t": "A token can have pools on several DEXs, several quote assets such as SOL, USDC or a wrapped token, and even several fee tiers, so DexScreener lists each pool separately and may show a combined token price from the most liquid ones."
      },
      {
        "b": "Usual trigger.",
        "t": "The user traded in a thin pool and got a much worse price than the summary suggested."
      },
      {
        "b": "How to resolve it.",
        "t": "Look at each pair's liquidity and price before choosing a pool."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Each pair is a separate pool contract with its own reserves, so a page lists all pairs and the token summary is a weighted view."
        ],
        "code": {
          "lines": [
            "// pair list",
            "pair A: token/SOL on Raydium, liquidity $1.2M",
            "pair B: token/USDC on Orca, liquidity $80k",
            "// thin pair price can deviate from the liquid one"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user traded in a thin pool and got a much worse price than the summary suggested.",
          "A new pool with a wrapped quote token showed a distorted price.",
          "The most liquid pair was on another DEX the user did not check."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at each pair's liquidity and price before choosing a pool.",
          "Trade through the most liquid pair or an aggregator that routes to it.",
          "Ignore a single tiny pool's price if it deviates from the main markets."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does DexScreener show several pools for the same token?",
        "a": "A token can have pools on several DEXs, several quote assets such as SOL, USDC or a wrapped token, and even several fee tiers, so DexScreener lists each pool separately and may show a combined token price from the most liquid ones. Pools can differ in price and liquidity, and a thin pool with a strange quote asset can show a misleading price."
      },
      {
        "q": "Which pool price is the real one?",
        "a": "The price of the pool you actually trade in; the token summary is an aggregate."
      },
      {
        "q": "Why does a new pair appear?",
        "a": "Anyone can create a pool for a token on a DEX, so new pairs appear all the time."
      },
      {
        "q": "Does an aggregator choose the best pool?",
        "a": "Yes, an aggregator routes across pools based on current price and liquidity depth."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-makers-buyers-sellers.html",
        "t": "What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?",
        "d": "Makers counts the distinct wallets that traded the pair in the window, buyers counts the wallets that bought and sellers the wallets that…"
      },
      {
        "h": "/qa/solana-dex-swap-fee-who-gets-lp-protocol.html",
        "t": "Who gets the swap fee on a Solana DEX pool — LPs or the protocol?",
        "d": "Most of every swap fee stays in the pool and goes to its liquidity providers in proportion to their liquidity; the DEX protocol may take a…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-wash-trading-volume",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How can wash trading inflate a DEX pair's volume?",
    "shortQ": "A project or attacker can trade back and forth between wallets it controls to create volume, unique buyer counts and buy/sell ratios without real demand, paying only the pool fees and gas. On-chain you can spot it by repeated round-number trades between a small set of wallets, average trade sizes and a volume that does not match the number of unique holders.",
    "title": "Wash Trading on DEX Pairs Explained | AutoCat",
    "desc": "A project or attacker can trade back and forth between wallets it controls to create volume, unique buyer counts and buy/sell ratios without real demand, paying only the pool fees and gas.",
    "keywords": "crypto dexscreener wash trading volume, onchain · dexscreener & birdeye, how can wash trading inflate a dex pair's volume",
    "lede": "Wash trading creates the appearance of activity and liquidity, and its signature is volume concentrated in a few related wallets.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A project or attacker can trade back and forth between wallets it controls to create volume, unique buyer counts and buy/sell ratios without real demand, paying only the pool fees and gas."
      },
      {
        "b": "Common trigger.",
        "t": "The token showed high volume but most trades were between three wallets."
      },
      {
        "b": "What fixes it.",
        "t": "Check the top traders and whether they are related wallets."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Wash trading creates the appearance of activity and liquidity, and its signature is volume concentrated in a few related wallets."
        ],
        "code": {
          "lines": [
            "// detector signals",
            "few wallets, high volume, repeated amounts, round trips",
            "holders count vs volume mismatch",
            "// check top traders and wallet clusters"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token showed high volume but most trades were between three wallets.",
          "The volume was large while the price barely moved and holders were few.",
          "The project paid for trades to look active before a listing."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the top traders and whether they are related wallets.",
          "Compare volume with unique holders and average trade size.",
          "Treat inflated volume as a red flag rather than proof of demand."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can wash trading inflate a DEX pair's volume?",
        "a": "A project or attacker can trade back and forth between wallets it controls to create volume, unique buyer counts and buy/sell ratios without real demand, paying only the pool fees and gas. On-chain you can spot it by repeated round-number trades between a small set of wallets, average trade sizes and a volume that does not match the number of unique holders."
      },
      {
        "q": "Is wash trading illegal?",
        "a": "It can be market manipulation under securities and exchange rules depending on the jurisdiction."
      },
      {
        "q": "Does DexScreener remove wash trades?",
        "a": "Some platforms filter or flag suspicious activity, but volume can still include it."
      },
      {
        "q": "How do I confirm it?",
        "a": "Trace the wallets to see whether the same entity funded both sides."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-dex-pool-vault-pda.html",
        "t": "What is a DEX pool vault, and who can move the tokens inside it?",
        "d": "A DEX pool vault is an SPL token account whose authority is a program-derived address — a PDA derived from the pool program and the pool —…"
      },
      {
        "h": "/qa/solana-dexscreener-new-pair-not-showing.html",
        "t": "How long does DexScreener take to list a new Solana pair, and why isn't my token showing?",
        "d": "DexScreener discovers Solana pairs automatically from the DEX factories it indexes, so there is no listing form; a new token shows up once…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-security-score-checks",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What does Birdeye's token security check look for?",
    "shortQ": "Birdeye's token security section summarizes contract checks such as mint authority, freeze authority, mutable metadata, holder concentration and liquidity, and flags suspicious conditions with a score or risk labels. These checks are a fast first screen, not a guarantee, because they cannot prove the absence of custom malicious logic, so use them with your own contract review.",
    "title": "Birdeye Token Security Checks Explained | AutoCat",
    "desc": "Birdeye's token security section summarizes contract checks such as mint authority, freeze authority, mutable metadata, holder concentration and liquidity, and flags suspicious conditions with a…",
    "keywords": "crypto birdeye security score checks, onchain · dexscreener & birdeye, what does birdeye's token security check look for",
    "lede": "The automated check looks at common red flags in token authorities, holder distribution and liquidity, and scores how risky the token appears.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Birdeye's token security section summarizes contract checks such as mint authority, freeze authority, mutable metadata, holder concentration and liquidity, and flags suspicious conditions with a score or risk labels."
      },
      {
        "b": "Most common cause.",
        "t": "The token had mint authority still active and the score flagged the risk."
      },
      {
        "b": "The fix.",
        "t": "Use the security screen to rule out obvious risks quickly."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The automated check looks at common red flags in token authorities, holder distribution and liquidity, and scores how risky the token appears."
        ],
        "code": {
          "lines": [
            "// checks",
            "mint authority, freeze authority, mutable metadata, top holders %, LP locked %",
            "// red flags -> risk labels / low score"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token had mint authority still active and the score flagged the risk.",
          "The security check passed but the token had a hidden transfer tax that made it unsellable.",
          "Birdeye showed the top holder percentage high because a lock contract held most tokens."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the security screen to rule out obvious risks quickly.",
          "Verify the contract code for custom logic the automated check cannot see.",
          "Check the top holders and why they hold the tokens."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Birdeye's token security check look for?",
        "a": "Birdeye's token security section summarizes contract checks such as mint authority, freeze authority, mutable metadata, holder concentration and liquidity, and flags suspicious conditions with a score or risk labels. These checks are a fast first screen, not a guarantee, because they cannot prove the absence of custom malicious logic, so use them with your own contract review."
      },
      {
        "q": "Does a good score mean the token is safe?",
        "a": "No, a good score only means the common automated checks passed, not that the code is safe."
      },
      {
        "q": "What does mint authority mean?",
        "a": "The authority that can mint new tokens; if active, supply can be inflated."
      },
      {
        "q": "Why is the top holder 80 percent?",
        "a": "It could be an LP lock contract, a treasury, or the deployer's share."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-bullx-limit-order-not-triggered.html",
        "t": "Why didn't my BullX limit order trigger even though the price hit my target?",
        "d": "A BullX limit order triggers on a price the terminal can route, not the last wick on a chart; thin liquidity, a pool migration, the wrong…"
      },
      {
        "h": "/qa/solana-photon-sol-priority-fee-setting.html",
        "t": "How do I set the priority fee in Photon, and why is my swap paying too much SOL?",
        "d": "Photon adds a priority fee and often a Jito tip to every transaction in SOL; a high preset or a tip on small trades takes a visible bite…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-wallet-pnl-calculation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How does Birdeye calculate a wallet's PnL on tokens?",
    "shortQ": "Birdeye tracks the wallet's token trades and balances to estimate realized and unrealized PnL using the token price at the time of trades and the current price, based on the token's index data. It is an estimate that can be off when the wallet minted tokens, received transfers outside indexed DEX trades, moved funds across wallets or traded on an unindexed venue.",
    "title": "How Birdeye Computes Wallet PnL | AutoCat",
    "desc": "Birdeye tracks the wallet's token trades and balances to estimate realized and unrealized PnL using the token price at the time of trades and the current price, based on the token's index data.",
    "keywords": "crypto birdeye wallet pnl calculation, onchain · dexscreener & birdeye, how does birdeye calculate a wallet's pnl on tokens",
    "lede": "The PnL is derived from indexed trade history and current price, so mint, airdrops and transfers outside DEX trades can make it inaccurate.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Birdeye tracks the wallet's token trades and balances to estimate realized and unrealized PnL using the token price at the time of trades and the current price, based on the token's index data."
      },
      {
        "b": "Why it happens.",
        "t": "The wallet received tokens by transfer and Birdeye counted them with no cost basis, showing high PnL."
      },
      {
        "b": "What to do.",
        "t": "Use wallet PnL as an estimate and verify against your own trade records."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The PnL is derived from indexed trade history and current price, so mint, airdrops and transfers outside DEX trades can make it inaccurate."
        ],
        "code": {
          "lines": [
            "realized PnL ~ sum(sellAmount x price - buyCost)",
            "unrealized ~ remainingBalance x currentPrice - remainingCost",
            "// gaps: mints, airdrops, off-DEX transfers"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The wallet received tokens by transfer and Birdeye counted them with no cost basis, showing high PnL.",
          "The wallet was a deployer who minted tokens and PnL was distorted.",
          "The PnL matched the wallet's trades on indexed DEX venues reasonably well."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use wallet PnL as an estimate and verify against your own trade records.",
          "Check whether tokens came from transfers or mints outside the DEX index.",
          "Compare realized and unrealized figures separately for large positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Birdeye calculate a wallet's PnL on tokens?",
        "a": "Birdeye tracks the wallet's token trades and balances to estimate realized and unrealized PnL using the token price at the time of trades and the current price, based on the token's index data. It is an estimate that can be off when the wallet minted tokens, received transfers outside indexed DEX trades, moved funds across wallets or traded on an unindexed venue."
      },
      {
        "q": "Why is my PnL higher than my real profit?",
        "a": "Transferred-in or minted tokens may be counted with zero cost or excluded costs."
      },
      {
        "q": "Does Birdeye include gas fees?",
        "a": "Pump.fun or DEX fees may be included in the trade price; gas is usually not included in the PnL."
      },
      {
        "q": "Can PnL be negative after a profitable sale?",
        "a": "Cost basis errors from transfers or earlier buys can make it look negative."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-vs-fdv.html",
        "t": "What do liquidity and FDV mean on a DexScreener pair?",
        "d": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-wallet-tracking-alerts",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How do I track wallets with Birdeye and set alerts?",
    "shortQ": "Birdeye lets you add watchlist wallets, see their token holdings and trade history, and set alerts on trades or price moves for tokens you follow, with more features in a paid account. Before copying a wallet, check its historical PnL carefully because a wallet can be funded from a centralized exchange, and many 'smart money' wallets are deployers or market makers.",
    "title": "Birdeye Wallet Tracking and Alerts | AutoCat",
    "desc": "Birdeye lets you add watchlist wallets, see their token holdings and trade history, and set alerts on trades or price moves for tokens you follow, with more features in a paid account.",
    "keywords": "crypto birdeye wallet tracking alerts, onchain · dexscreener & birdeye, how do i track wallets with birdeye and set alerts",
    "lede": "Wallet tracking shows activity and holdings, and alerts notify you of changes, but they do not tell you whether a wallet's trades are profitable or honest.",
    "short": [
      {
        "b": "In short.",
        "t": "Birdeye lets you add watchlist wallets, see their token holdings and trade history, and set alerts on trades or price moves for tokens you follow, with more features in a paid account."
      },
      {
        "b": "Usual trigger.",
        "t": "The user copied a wallet that turned out to be funded by the token deployer."
      },
      {
        "b": "How to resolve it.",
        "t": "Check a wallet's funding source and history before copying its trades."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Wallet tracking shows activity and holdings, and alerts notify you of changes, but they do not tell you whether a wallet's trades are profitable or honest."
        ],
        "code": {
          "lines": [
            "// workflow",
            "add wallet -> watchlist -> trades & holdings",
            "alerts: trade, price change, liquidity change",
            "// check: funding source, PnL history, token age"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user copied a wallet that turned out to be funded by the token deployer.",
          "The alert fired on a price move and the user checked the token's liquidity before acting.",
          "The wallet's PnL was inflated by transferred-in tokens."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check a wallet's funding source and history before copying its trades.",
          "Set alerts on the trades or price moves that matter to your strategy.",
          "Remember the wallet may have different risk tolerance and size from yours."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I track wallets with Birdeye and set alerts?",
        "a": "Birdeye lets you add watchlist wallets, see their token holdings and trade history, and set alerts on trades or price moves for tokens you follow, with more features in a paid account. Before copying a wallet, check its historical PnL carefully because a wallet can be funded from a centralized exchange, and many 'smart money' wallets are deployers or market makers."
      },
      {
        "q": "Is wallet tracking free?",
        "a": "Basic tracking is free; alerts and advanced analytics may need a paid plan."
      },
      {
        "q": "Can copying a wallet be risky?",
        "a": "Yes, you may buy after the wallet already sold, and their entry price differs from yours."
      },
      {
        "q": "What does funding source tell me?",
        "a": "It can reveal whether the wallet is connected to the deployer or a market maker."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/solana-birdeye-api-key-token-price.html",
        "t": "How do I get a Birdeye API key and fetch a Solana token's price with it?",
        "d": "Create a free Birdeye account, open the API dashboard to generate a key, then call the Birdeye API with the X-API-KEY header and x-chain:…"
      },
      {
        "h": "/qa/solana-dex-aggregator-vs-direct-pool-swap.html",
        "t": "Is swapping through Jupiter better than swapping directly on Raydium or Orca?",
        "d": "An aggregator usually gives the better price because it compares and splits routes across every pool, while a direct pool swap is simpler —…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-api-token-overview",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How do I get a token overview from the Birdeye API?",
    "shortQ": "Birdeye's API has a token overview endpoint that takes the token address and returns price, liquidity, supply, holders and trade data, and requires an API key with a plan for higher rate limits. The chain is chosen by the endpoint path or by the token address format depending on the API version, so match the chain and address and pass the key in the X-API-KEY header.",
    "title": "Birdeye API Token Overview | AutoCat",
    "desc": "Birdeye's API has a token overview endpoint that takes the token address and returns price, liquidity, supply, holders and trade data, and requires an API key with a plan for higher rate limits.",
    "keywords": "crypto birdeye api token overview, onchain · dexscreener & birdeye, how do i get a token overview from the birdeye api",
    "lede": "The API is key-based and returns a standard token summary the team uses for dashboards and bots.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Birdeye's API has a token overview endpoint that takes the token address and returns price, liquidity, supply, holders and trade data, and requires an API key with a plan for higher rate limits."
      },
      {
        "b": "Common trigger.",
        "t": "The request had no API key and returned an authentication error."
      },
      {
        "b": "What fixes it.",
        "t": "Pass the token address and API key in the header."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The API is key-based and returns a standard token summary the team uses for dashboards and bots."
        ],
        "code": {
          "lines": [
            "GET /defi/token_overview?address={token}",
            "header: X-API-KEY: <key>",
            "// response: price, liquidity, supply, holder, trade fields"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The request had no API key and returned an authentication error.",
          "The token address was from another chain and the response was empty.",
          "The response fields were mapped with the wrong units and the price was off by decimals."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Pass the token address and API key in the header.",
          "Match the chain in the endpoint to the token's chain.",
          "Check decimals and units before computing from returned values."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get a token overview from the Birdeye API?",
        "a": "Birdeye's API has a token overview endpoint that takes the token address and returns price, liquidity, supply, holders and trade data, and requires an API key with a plan for higher rate limits. The chain is chosen by the endpoint path or by the token address format depending on the API version, so match the chain and address and pass the key in the X-API-KEY header."
      },
      {
        "q": "Is there a free tier?",
        "a": "Birdeye offers limited free access and paid plans with higher limits."
      },
      {
        "q": "Does the endpoint include holders?",
        "a": "The overview response includes holder counts, liquidity and other token statistics."
      },
      {
        "q": "How is the key sent?",
        "a": "The key is usually sent in the X-API-KEY request header along with the token address."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-makers-buyers-sellers.html",
        "t": "What do DexScreener's makers, buyers and sellers numbers mean on a new Solana pair?",
        "d": "Makers counts the distinct wallets that traded the pair in the window, buyers counts the wallets that bought and sellers the wallets that…"
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-vs-fdv.html",
        "t": "What do liquidity and FDV mean on a DexScreener pair?",
        "d": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-api-ohlcv-timeframes",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What timeframes does Birdeye's OHLCV API support?",
    "shortQ": "Birdeye's OHLCV endpoint returns open, high, low, close and volume candles for a token pair at time intervals such as 1 minute, 5 minutes, 15 minutes, 1 hour, 4 hours and 1 day, selected with a type parameter in the request. The data is built from indexed swaps on the pools, so very new tokens or low-liquidity pairs can have gaps.",
    "title": "Birdeye OHLCV API Timeframes | AutoCat",
    "desc": "Birdeye's OHLCV endpoint returns open, high, low, close and volume candles for a token pair at time intervals such as 1 minute, 5 minutes, 15 minutes, 1 hour, 4 hours and 1 day, selected with a type…",
    "keywords": "crypto birdeye api ohlcv timeframes, onchain · dexscreener & birdeye, what timeframes does birdeye's ohlcv api support",
    "lede": "The OHLCV API is the chart data source, returning candles for the token pair at the requested interval over a time range.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Birdeye's OHLCV endpoint returns open, high, low, close and volume candles for a token pair at time intervals such as 1 minute, 5 minutes, 15 minutes, 1 hour, 4 hours and 1 day, selected with a type parameter in the request."
      },
      {
        "b": "Most common cause.",
        "t": "The request used a token address instead of the pair address and returned no candles."
      },
      {
        "b": "The fix.",
        "t": "Use the pair address and the interval parameter the endpoint expects."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The OHLCV API is the chart data source, returning candles for the token pair at the requested interval over a time range."
        ],
        "code": {
          "lines": [
            "GET /defi/ohlcv?address={pair}&type=1H&time_from=...&time_to=...",
            "// types: 1m, 5m, 15m, 1H, 4H, 1D (varies by plan)",
            "// response: items[] with o,h,l,c,v,unixTime"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The request used a token address instead of the pair address and returned no candles.",
          "The plan did not support the requested interval and the API returned an error.",
          "The candle data had gaps for a low-liquidity new token."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the pair address and the interval parameter the endpoint expects.",
          "Check your plan's supported intervals.",
          "Chart directly from the pair rather than the token address."
        ]
      }
    ],
    "faq": [
      {
        "q": "What timeframes does Birdeye's OHLCV API support?",
        "a": "Birdeye's OHLCV endpoint returns open, high, low, close and volume candles for a token pair at time intervals such as 1 minute, 5 minutes, 15 minutes, 1 hour, 4 hours and 1 day, selected with a type parameter in the request. The data is built from indexed swaps on the pools, so very new tokens or low-liquidity pairs can have gaps."
      },
      {
        "q": "Does OHLCV include USD or token price?",
        "a": "The endpoint returns price in the pair's quote asset or USD depending on the request field."
      },
      {
        "q": "Why are candles missing?",
        "a": "Low liquidity or a period with no trades in that interval can leave gaps in the candles."
      },
      {
        "q": "Is the chart data real-time?",
        "a": "It is updated as trades are indexed, so it can lag the latest block slightly."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/solana-birdeye-api-key-token-price.html",
        "t": "How do I get a Birdeye API key and fetch a Solana token's price with it?",
        "d": "Create a free Birdeye account, open the API dashboard to generate a key, then call the Birdeye API with the X-API-KEY header and x-chain:…"
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-vs-fdv.html",
        "t": "What do liquidity and FDV mean on a DexScreener pair?",
        "d": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-holder-count-top-holders",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How does Birdeye count token holders and top holders?",
    "shortQ": "Birdeye counts the token accounts or addresses holding a balance, and its top holders section lists the largest holding addresses with their share and often labels such as pool or lock contract. Holder count can include burn addresses, pools and exchange wallets, so read the top holders and labels before treating the count as the number of real investors.",
    "title": "Birdeye Holder Count and Top Holders | AutoCat",
    "desc": "Birdeye counts the token accounts or addresses holding a balance, and its top holders section lists the largest holding addresses with their share and often labels such as pool or lock contract.",
    "keywords": "crypto birdeye holder count top, onchain · dexscreener & birdeye, how does birdeye count token holders and top holders",
    "lede": "The count is derived from the balances on chain, which includes contracts and infrastructure addresses that are not individuals.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Birdeye counts the token accounts or addresses holding a balance, and its top holders section lists the largest holding addresses with their share and often labels such as pool or lock contract."
      },
      {
        "b": "Why it happens.",
        "t": "The top holder was the pool's LP token address and its share was misread as a whale."
      },
      {
        "b": "What to do.",
        "t": "Read the labels on the top holders before interpreting concentration."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The count is derived from the balances on chain, which includes contracts and infrastructure addresses that are not individuals."
        ],
        "code": {
          "lines": [
            "holders = addresses with balance > 0",
            "top holders: address, %, label (pool, lock, burn, exchange)",
            "// real holders ~ holders - infrastructure"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The top holder was the pool's LP token address and its share was misread as a whale.",
          "The holder count included a burn address and small dust wallets.",
          "The token had a very concentrated top holder and the price was fragile."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the labels on the top holders before interpreting concentration.",
          "Subtract pool, burn and lock addresses when assessing holder distribution.",
          "Check whether the holder count has been growing over time."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Birdeye count token holders and top holders?",
        "a": "Birdeye counts the token accounts or addresses holding a balance, and its top holders section lists the largest holding addresses with their share and often labels such as pool or lock contract. Holder count can include burn addresses, pools and exchange wallets, so read the top holders and labels before treating the count as the number of real investors."
      },
      {
        "q": "Is the pool counted as a holder?",
        "a": "Yes, the pool contract holds the pooled tokens and appears among top holders."
      },
      {
        "q": "What is a burn address holding tokens?",
        "a": "Tokens sent to a dead address are removed from circulation but remain a holder balance."
      },
      {
        "q": "Why does the count change quickly?",
        "a": "Transfers and newly funded wallets change balances constantly, so the count moves often."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/solana-dexscreener-pair-created-at-age.html",
        "t": "How do I find a new Solana pair's age on DexScreener?",
        "d": "DexScreener's pair API returns pairCreatedAt as a Unix timestamp in milliseconds for when the pair was first seen. Use it to age a token: a…"
      },
      {
        "h": "/qa/crypto-dex-twap-oracle-manipulation-cost.html",
        "t": "How much does it cost to manipulate a DEX TWAP oracle?",
        "d": "The cost to manipulate a TWAP oracle scales with the pool liquidity, the desired price deviation and the window duration: an attacker must…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-liquidity-drop-sudden",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "Why did a pool's liquidity drop suddenly on Birdeye?",
    "shortQ": "A sudden drop in displayed liquidity usually means the LP removed liquidity from the pool, a price move changed the USD value of the reserves, or the indexer re-priced the token because its price fell. Check the pair's on-chain reserves and the LP holder events, and a sharp removal by the deployer is the classic rug pull signature.",
    "title": "Sudden Liquidity Drop on Birdeye | AutoCat",
    "desc": "A sudden drop in displayed liquidity usually means the LP removed liquidity from the pool, a price move changed the USD value of the reserves, or the indexer re-priced the token because its price…",
    "keywords": "crypto birdeye liquidity drop sudden, onchain · dexscreener & birdeye, why did a pool's liquidity drop suddenly on birdeye",
    "lede": "Liquidity is the value of the pool reserves, so it changes when LP tokens are burned or removed, or when the token's price moves.",
    "short": [
      {
        "b": "In short.",
        "t": "A sudden drop in displayed liquidity usually means the LP removed liquidity from the pool, a price move changed the USD value of the reserves, or the indexer re-priced the token because its price fell."
      },
      {
        "b": "Usual trigger.",
        "t": "The deployer removed the LP tokens and the pool's liquidity collapsed."
      },
      {
        "b": "How to resolve it.",
        "t": "Check on-chain reserves and LP token transfers to see if liquidity was removed."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Liquidity is the value of the pool reserves, so it changes when LP tokens are burned or removed, or when the token's price moves."
        ],
        "code": {
          "lines": [
            "// check on chain",
            "pair.getReserves() before/after",
            "LP token burn/transfer events to dead or deployer",
            "// price move also changes USD liquidity value"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The deployer removed the LP tokens and the pool's liquidity collapsed.",
          "The token price fell and the displayed USD liquidity fell with it.",
          "The indexer updated the price after a correction and the liquidity value changed without any removal."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check on-chain reserves and LP token transfers to see if liquidity was removed.",
          "Distinguish a price-driven USD change from an actual withdrawal.",
          "Use the pair's on-chain data to confirm before panicking or trading."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did a pool's liquidity drop suddenly on Birdeye?",
        "a": "A sudden drop in displayed liquidity usually means the LP removed liquidity from the pool, a price move changed the USD value of the reserves, or the indexer re-priced the token because its price fell. Check the pair's on-chain reserves and the LP holder events, and a sharp removal by the deployer is the classic rug pull signature."
      },
      {
        "q": "Is a liquidity drop always a rug?",
        "a": "No, a price drop lowers USD liquidity too; check whether LP tokens moved."
      },
      {
        "q": "Can liquidity be locked and removed?",
        "a": "A lock contract may still have an owner or expiring time, so check its details."
      },
      {
        "q": "Where do I see the removal?",
        "a": "In the LP token burn or transfer events and the pair's reserves."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-dex-aggregator-vs-direct-pool-swap.html",
        "t": "Is swapping through Jupiter better than swapping directly on Raydium or Orca?",
        "d": "An aggregator usually gives the better price because it compares and splits routes across every pool, while a direct pool swap is simpler —…"
      },
      {
        "h": "/qa/solana-photon-sol-priority-fee-setting.html",
        "t": "How do I set the priority fee in Photon, and why is my swap paying too much SOL?",
        "d": "Photon adds a priority fee and often a Jito tip to every transaction in SOL; a high preset or a tip on small trades takes a visible bite…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-price-vs-pool-reserves",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "Why does Birdeye's price differ from the pool's reserves ratio?",
    "shortQ": "Birdeye's token price is an aggregate across the pools it indexes and may weight by liquidity or show a volume-weighted price, while the pool's reserves ratio is that one pool's spot price before fees and price impact. For a specific trade, the reserves ratio of the pool you trade plus price impact is what you actually get, so use the reserves for execution and the aggregate for context.",
    "title": "Birdeye Price vs Pool Reserves | AutoCat",
    "desc": "Birdeye's token price is an aggregate across the pools it indexes and may weight by liquidity or show a volume-weighted price, while the pool's reserves ratio is that one pool's spot price before…",
    "keywords": "crypto birdeye price vs pool, onchain · dexscreener & birdeye, why does birdeye's price differ from the pool's reserves ratio",
    "lede": "The aggregate price may come from several pools and a volume-weighted formula, so it need not equal one pool's reserve ratio.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Birdeye's token price is an aggregate across the pools it indexes and may weight by liquidity or show a volume-weighted price, while the pool's reserves ratio is that one pool's spot price before fees and price impact."
      },
      {
        "b": "Common trigger.",
        "t": "Birdeye showed one price and the DEX quote was slightly worse due to price impact."
      },
      {
        "b": "What fixes it.",
        "t": "Use the pool's reserves for the exact pool you trade in."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The aggregate price may come from several pools and a volume-weighted formula, so it need not equal one pool's reserve ratio."
        ],
        "code": {
          "lines": [
            "pool spot = reserveQuote / reserveBase (adjusted decimals)",
            "aggregate price = weighted across pools",
            "// execute at pool spot ± price impact"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Birdeye showed one price and the DEX quote was slightly worse due to price impact.",
          "The aggregate used a more liquid pool on another DEX.",
          "A thin pool's reserve ratio deviated from the main market and Birdeye's price followed the liquid market."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the pool's reserves for the exact pool you trade in.",
          "Use the aggregate price to understand the market context.",
          "Check the decimals and token order before computing from reserves."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does Birdeye's price differ from the pool's reserves ratio?",
        "a": "Birdeye's token price is an aggregate across the pools it indexes and may weight by liquidity or show a volume-weighted price, while the pool's reserves ratio is that one pool's spot price before fees and price impact. For a specific trade, the reserves ratio of the pool you trade plus price impact is what you actually get, so use the reserves for execution and the aggregate for context."
      },
      {
        "q": "Is the aggregate price wrong?",
        "a": "No, it reflects its weighting, but it is not the exact fill price for a specific pool."
      },
      {
        "q": "Why does the DEX quote differ from reserve spot?",
        "a": "The quote includes price impact and fees for your trade size."
      },
      {
        "q": "Which pools are included?",
        "a": "Usually the ones the platform indexes with sufficient liquidity."
      }
    ],
    "links": [
      {
        "h": "/glossary/wash-trading.html",
        "t": "Wash trading",
        "d": "Why volume and holders can look real without being real."
      },
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      },
      {
        "h": "/qa/solana-bullx-limit-order-not-triggered.html",
        "t": "Why didn't my BullX limit order trigger even though the price hit my target?",
        "d": "A BullX limit order triggers on a price the terminal can route, not the last wick on a chart; thin liquidity, a pool migration, the wrong…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-chart-data-source",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "Where does DexScreener's chart data come from?",
    "shortQ": "DexScreener builds its chart from the swaps it indexes on the pair's pool contracts, aggregating trades into candles for the selected interval, not from a centralized exchange's price feed. Charts are therefore pool-specific and can show wicks from low-liquidity trades that differ from a centralized market price, which is why the pair address in the URL matters.",
    "title": "DexScreener Chart Data Source | AutoCat",
    "desc": "DexScreener builds its chart from the swaps it indexes on the pair's pool contracts, aggregating trades into candles for the selected interval, not from a centralized exchange's price feed.",
    "keywords": "crypto dexscreener chart data source, onchain · dexscreener & birdeye, where does dexscreener's chart data come from",
    "lede": "The chart is reconstructed from on-chain swaps on that pool, so it reflects the pool's market rather than a global order book.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DexScreener builds its chart from the swaps it indexes on the pair's pool contracts, aggregating trades into candles for the selected interval, not from a centralized exchange's price feed."
      },
      {
        "b": "Most common cause.",
        "t": "The chart showed a wick from one thin-pool trade that did not match the main market."
      },
      {
        "b": "The fix.",
        "t": "Check the pair address in the chart URL for the pool you want."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The chart is reconstructed from on-chain swaps on that pool, so it reflects the pool's market rather than a global order book."
        ],
        "code": {
          "lines": [
            "swaps on pair -> candles (o,h,l,c,v)",
            "// DexScreener chart = pool trades, not CEX feed",
            "// check the pair in the URL for the pool you mean"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The chart showed a wick from one thin-pool trade that did not match the main market.",
          "The user compared the DEX chart with a CEX chart and saw different prices.",
          "The chart for the token's main liquidity pool matched the swaps seen on chain."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the pair address in the chart URL for the pool you want.",
          "Compare the DEX chart with a CEX chart only with awareness of the difference.",
          "Treat low-liquidity candles as noise for execution decisions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Where does DexScreener's chart data come from?",
        "a": "DexScreener builds its chart from the swaps it indexes on the pair's pool contracts, aggregating trades into candles for the selected interval, not from a centralized exchange's price feed. Charts are therefore pool-specific and can show wicks from low-liquidity trades that differ from a centralized market price, which is why the pair address in the URL matters."
      },
      {
        "q": "Does DexScreener use CEX data?",
        "a": "Its pool charts are built from on-chain swaps on that specific pair contract."
      },
      {
        "q": "Why does the chart differ across sites?",
        "a": "Each site indexes different pools and may filter differently."
      },
      {
        "q": "Can a chart leak a fake price?",
        "a": "A single trade in a thin pool can print a price that is not achievable in size."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-vs-fdv.html",
        "t": "What do liquidity and FDV mean on a DexScreener pair?",
        "d": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is…"
      },
      {
        "h": "/qa/solana-dex-add-liquidity-initial-price.html",
        "t": "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
        "d": "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-honeypot-detection",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "Does DexScreener detect honeypot tokens?",
    "shortQ": "DexScreener is a market data and listing platform, so its badges and charts are not a full contract audit, and a honeypot token that blocks selling can still appear with normal data until someone tries to sell. Use a dedicated honeypot checker or simulate a buy and sell on a fork before trading, and check whether the token's code enforces a sell tax or blacklist.",
    "title": "Does DexScreener Detect Honeypots? | AutoCat",
    "desc": "DexScreener is a market data and listing platform, so its badges and charts are not a full contract audit, and a honeypot token that blocks selling can still appear with normal data until someone…",
    "keywords": "crypto dexscreener honeypot detection, onchain · dexscreener & birdeye, does dexscreener detect honeypot tokens",
    "lede": "A honeypot's data at listing looks normal because buyers can buy; the trap only appears when sells are attempted.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "DexScreener is a market data and listing platform, so its badges and charts are not a full contract audit, and a honeypot token that blocks selling can still appear with normal data until someone tries to sell."
      },
      {
        "b": "Why it happens.",
        "t": "The token passed the listing checks but the sell transaction reverted on a honeypot test."
      },
      {
        "b": "What to do.",
        "t": "Run a honeypot check or simulate a buy and sell on a fork first."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "A honeypot's data at listing looks normal because buyers can buy; the trap only appears when sells are attempted."
        ],
        "code": {
          "lines": [
            "// honeypot check",
            "simulate buy then sell, or a honeypot checker API",
            "check: blacklist, sell tax, max tx, trading enabled flags"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token passed the listing checks but the sell transaction reverted on a honeypot test.",
          "The user bought a honeypot and could not sell.",
          "The fork simulation showed a sell tax that the listing did not mention."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Run a honeypot check or simulate a buy and sell on a fork first.",
          "Review the contract for blacklists, sell taxes or trading switches.",
          "Start with a small test trade before a larger buy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does DexScreener detect honeypot tokens?",
        "a": "DexScreener is a market data and listing platform, so its badges and charts are not a full contract audit, and a honeypot token that blocks selling can still appear with normal data until someone tries to sell. Use a dedicated honeypot checker or simulate a buy and sell on a fork before trading, and check whether the token's code enforces a sell tax or blacklist."
      },
      {
        "q": "Can a honeypot be detected from the chart?",
        "a": "No, the chart shows buys working normally until someone attempts a sell and it reverts."
      },
      {
        "q": "Do honeypot checkers catch everything?",
        "a": "They catch many common patterns but custom logic can still fool them."
      },
      {
        "q": "What is a sell tax?",
        "a": "A fee charged on sells that can be set very high to trap holders."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-dex-aggregator-vs-direct-pool-swap.html",
        "t": "Is swapping through Jupiter better than swapping directly on Raydium or Orca?",
        "d": "An aggregator usually gives the better price because it compares and splits routes across every pool, while a direct pool swap is simpler —…"
      },
      {
        "h": "/qa/solana-photon-sol-priority-fee-setting.html",
        "t": "How do I set the priority fee in Photon, and why is my swap paying too much SOL?",
        "d": "Photon adds a priority fee and often a Jito tip to every transaction in SOL; a high preset or a tip on small trades takes a visible bite…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-wash-trading-filter",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How does Birdeye filter wash trades in its volume?",
    "shortQ": "Birdeye applies filters to exclude some suspicious trades such as self-trades or patterns from related wallets from its volume, but no filter is perfect, so a project can still create artificial activity through other patterns. Compare volume with unique traders and holder growth, and check the top traders and their funding sources.",
    "title": "Birdeye Wash Trade Filtering Explained | AutoCat",
    "desc": "Birdeye applies filters to exclude some suspicious trades such as self-trades or patterns from related wallets from its volume, but no filter is perfect, so a project can still create artificial…",
    "keywords": "crypto birdeye wash trading filter, onchain · dexscreener & birdeye, how does birdeye filter wash trades in its volume",
    "lede": "Analytics filters try to strip out obvious wash patterns, reducing but not eliminating inflated volume in reported figures.",
    "short": [
      {
        "b": "In short.",
        "t": "Birdeye applies filters to exclude some suspicious trades such as self-trades or patterns from related wallets from its volume, but no filter is perfect, so a project can still create artificial activity through other patterns."
      },
      {
        "b": "Usual trigger.",
        "t": "The token's volume looked lower on Birdeye than on the DEX because some trades were filtered."
      },
      {
        "b": "How to resolve it.",
        "t": "Compare volume with unique traders and holder growth."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Analytics filters try to strip out obvious wash patterns, reducing but not eliminating inflated volume in reported figures."
        ],
        "code": {
          "lines": [
            "// filter heuristics",
            "remove same-wallet round trips, tiny repeated trades",
            "// still check",
            "unique traders, avg trade size, funding clusters"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token's volume looked lower on Birdeye than on the DEX because some trades were filtered.",
          "Volume still looked inflated and top traders were connected wallets.",
          "Unique trader count confirmed real activity behind the volume."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare volume with unique traders and holder growth.",
          "Check the top traders' funding and relation to the team.",
          "Treat a volume spike with few wallets as suspicious."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Birdeye filter wash trades in its volume?",
        "a": "Birdeye applies filters to exclude some suspicious trades such as self-trades or patterns from related wallets from its volume, but no filter is perfect, so a project can still create artificial activity through other patterns. Compare volume with unique traders and holder growth, and check the top traders and their funding sources."
      },
      {
        "q": "Can wash trading be fully removed?",
        "a": "No, filters catch obvious patterns but determined manipulation can remain."
      },
      {
        "q": "Why do volumes differ between platforms?",
        "a": "Each platform applies its own filters and indexes different pools."
      },
      {
        "q": "Is high volume a good sign?",
        "a": "Only with broad participation and holders; otherwise it may be artificial."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/solana-photon-sol-priority-fee-setting.html",
        "t": "How do I set the priority fee in Photon, and why is my swap paying too much SOL?",
        "d": "Photon adds a priority fee and often a Jito tip to every transaction in SOL; a high preset or a tip on small trades takes a visible bite…"
      },
      {
        "h": "/qa/solana-dex-pool-arbitrage-price-gap.html",
        "t": "Why do the same token's prices differ between two Solana pools, and who closes the gap?",
        "d": "Two pools hold different reserves, so their prices can differ by up to the cost of trading between them — fees plus slippage — and…"
      }
    ]
  },
  {
    "slug": "crypto-dexscreener-copy-trade-link",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "What happens when I use a 'copy trade' style link from a token page?",
    "shortQ": "A copy trade or quick buy link pre-fills a trade with the token address, a router or a bot and sometimes a referrer, so following it can send your funds through a route or contract you did not choose. Check the destination URL and the transaction the wallet is asked to sign, and prefer the DEX or wallet interface you normally use instead of third-party quick links.",
    "title": "Copy Trade Links on Token Pages: Risks | AutoCat",
    "desc": "A copy trade or quick buy link pre-fills a trade with the token address, a router or a bot and sometimes a referrer, so following it can send your funds through a route or contract you did not choose.",
    "keywords": "crypto dexscreener copy trade link, onchain · dexscreener & birdeye, what happens when i use a 'copy trade' style link from a token page",
    "lede": "The link encodes the route and the platform or referrer, so the trade is built by whoever made the link rather than by your usual interface.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A copy trade or quick buy link pre-fills a trade with the token address, a router or a bot and sometimes a referrer, so following it can send your funds through a route or contract you did not choose."
      },
      {
        "b": "Common trigger.",
        "t": "The quick buy link pointed to a third-party router with a different spender."
      },
      {
        "b": "What fixes it.",
        "t": "Verify the domain and the spender before approving a quick buy link."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The link encodes the route and the platform or referrer, so the trade is built by whoever made the link rather than by your usual interface."
        ],
        "code": {
          "lines": [
            "// check before signing",
            "URL domain and destination contract",
            "approval spender and amount",
            "// prefer your usual DEX or wallet swap"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The quick buy link pointed to a third-party router with a different spender.",
          "The link pre-filled a high slippage setting in the swap.",
          "The user used the wallet's own swap instead of the link."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify the domain and the spender before approving a quick buy link.",
          "Check the slippage parameter the link pre-filled.",
          "Use your usual DEX or wallet swap interface when possible."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens when I use a 'copy trade' style link from a token page?",
        "a": "A copy trade or quick buy link pre-fills a trade with the token address, a router or a bot and sometimes a referrer, so following it can send your funds through a route or contract you did not choose. Check the destination URL and the transaction the wallet is asked to sign, and prefer the DEX or wallet interface you normally use instead of third-party quick links."
      },
      {
        "q": "Are copy trade links always scams?",
        "a": "No, many are legitimate referral links, but they can also route through risky interfaces."
      },
      {
        "q": "Does a referral link cost me?",
        "a": "Some add a fee or spread that is disclosed in the trade quote."
      },
      {
        "q": "What should I check before signing?",
        "a": "The domain, the spender and the approval amount, as with any transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/solana-dexscreener-token-profile-update.html",
        "t": "How do I update a token's profile on DexScreener?",
        "d": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile…"
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      }
    ]
  },
  {
    "slug": "crypto-birdeye-claim-token-profile",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · DexScreener & Birdeye",
    "question": "How do I claim or update my token's profile on Birdeye or DexScreener?",
    "shortQ": "Both platforms let a project update its token's profile, such as logo, website and social links, through a claim or submit form that may require proof of control and sometimes a fee. Only the project team should claim it, and the control proof usually involves the token's mint authority or deployer, so users can check the profile links against the project's official site before trusting them.",
    "title": "Claim a Token Profile on Birdeye/DexScreener | AutoCat",
    "desc": "Both platforms let a project update its token's profile, such as logo, website and social links, through a claim or submit form that may require proof of control and sometimes a fee.",
    "keywords": "crypto birdeye claim token profile, onchain · dexscreener & birdeye, how do i claim or update my token's profile on birdeye or dexscreener",
    "lede": "The profile update is a listing metadata service with a verification or payment step, not part of the token contract itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Both platforms let a project update its token's profile, such as logo, website and social links, through a claim or submit form that may require proof of control and sometimes a fee."
      },
      {
        "b": "Most common cause.",
        "t": "The project claimed its token profile and the logo and links showed correctly."
      },
      {
        "b": "The fix.",
        "t": "Claim the profile from the project's official channels and proof of control."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The profile update is a listing metadata service with a verification or payment step, not part of the token contract itself."
        ],
        "code": {
          "lines": [
            "platform -> submit/claim token -> connect or sign proof",
            "// fill: logo, website, socials",
            "// users: verify links against official site"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The project claimed its token profile and the logo and links showed correctly.",
          "An impostor claimed the profile of an unclaimed token with fake links.",
          "The platform required a fee to process the profile update."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Claim the profile from the project's official channels and proof of control.",
          "Users should verify the links against the project's official website.",
          "Keep the profile's socials updated to avoid impostor claims."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I claim or update my token's profile on Birdeye or DexScreener?",
        "a": "Both platforms let a project update its token's profile, such as logo, website and social links, through a claim or submit form that may require proof of control and sometimes a fee. Only the project team should claim it, and the control proof usually involves the token's mint authority or deployer, so users can check the profile links against the project's official site before trusting them."
      },
      {
        "q": "Does claiming change the contract?",
        "a": "No, claiming a profile only changes the listing metadata shown on the platform."
      },
      {
        "q": "Can someone else claim my token?",
        "a": "Possibly, if the token is unclaimed and they can pass the verification; claim early through official channels."
      },
      {
        "q": "Is the fee refundable?",
        "a": "Usually not; the fee is for the listing update service and is not refundable."
      }
    ],
    "links": [
      {
        "h": "/glossary/liquidity-depth.html",
        "t": "Liquidity depth",
        "d": "How much a trade can move the price in a pool."
      },
      {
        "h": "/qa/solana-dex-aggregator-vs-direct-pool-swap.html",
        "t": "Is swapping through Jupiter better than swapping directly on Raydium or Orca?",
        "d": "An aggregator usually gives the better price because it compares and splits routes across every pool, while a direct pool swap is simpler —…"
      },
      {
        "h": "/qa/solana-dexscreener-liquidity-vs-fdv.html",
        "t": "What do liquidity and FDV mean on a DexScreener pair?",
        "d": "On DexScreener, liquidity is the USD value of both sides of the pool (about twice the quote reserve), and FDV (fully diluted valuation) is…"
      }
    ]
  },
  {
    "slug": "crypto-chart-funding-rate-reading",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I read a funding rate chart?",
    "shortQ": "A funding rate chart plots the periodic rate the crowded side of the perp pays, with positive values meaning longs pay shorts and negative values meaning shorts pay longs, and bars above or below zero show the direction over time. A sustained positive reading shows leveraged longs crowded and a negative one shows shorts crowded, so extreme readings are watched as squeeze risk rather than a direction call.",
    "title": "How to Read a Funding Rate Chart | AutoCat",
    "desc": "A funding rate chart plots the periodic rate the crowded side of the perp pays, with positive values meaning longs pay shorts and negative values meaning shorts pay longs, and bars above or below…",
    "keywords": "crypto chart funding rate reading, onchain · charts & market data, how do i read a funding rate chart",
    "lede": "The funding chart shows who pays whom and how heavily, which is a measure of leverage crowding in the perp market.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A funding rate chart plots the periodic rate the crowded side of the perp pays, with positive values meaning longs pay shorts and negative values meaning shorts pay longs, and bars above or below zero show the direction over time."
      },
      {
        "b": "Why it happens.",
        "t": "The funding chart was positive for days and longs paid a large cumulative cost."
      },
      {
        "b": "What to do.",
        "t": "Convert funding to an annualized percentage to compare venues and assets."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The funding chart shows who pays whom and how heavily, which is a measure of leverage crowding in the perp market."
        ],
        "code": {
          "lines": [
            "funding > 0: longs pay shorts (long crowding)",
            "funding < 0: shorts pay longs (short crowding)",
            "// check interval: 8h vs 1h before annualizing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The funding chart was positive for days and longs paid a large cumulative cost.",
          "Funding turned deeply negative while price fell and shorts were crowded.",
          "The user compared an 8-hour rate with an hourly rate without annualizing."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Convert funding to an annualized percentage to compare venues and assets.",
          "Check the chart together with open interest and price direction.",
          "Treat extreme funding as a crowding signal rather than a trade signal on its own."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a funding rate chart?",
        "a": "A funding rate chart plots the periodic rate the crowded side of the perp pays, with positive values meaning longs pay shorts and negative values meaning shorts pay longs, and bars above or below zero show the direction over time. A sustained positive reading shows leveraged longs crowded and a negative one shows shorts crowded, so extreme readings are watched as squeeze risk rather than a direction call."
      },
      {
        "q": "Does positive funding mean the price will go up?",
        "a": "No, it shows crowded longs that can be squeezed if the price falls."
      },
      {
        "q": "Who gets the funding?",
        "a": "The side opposite the crowded side receives the payment from the crowded side."
      },
      {
        "q": "Why does the chart differ across exchanges?",
        "a": "Formulas, funding intervals and caps differ between venues, so rates are not directly comparable."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/solana-price-impact-vs-slippage-difference.html",
        "t": "What is the difference between price impact and slippage?",
        "d": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool…"
      },
      {
        "h": "/qa/solana-price-impact-formula-swap.html",
        "t": "How is price impact calculated for a constant-product swap?",
        "d": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The…"
      }
    ]
  },
  {
    "slug": "crypto-chart-open-interest-interpretation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I read an open interest chart with price?",
    "shortQ": "Open interest is the value of all open perp or futures contracts, and reading it with price tells whether moves are driven by new positions or by closures: price up with OI up suggests new longs, price up with OI down suggests short covering, price down with OI up suggests new shorts, and price down with OI down suggests long liquidation or exits. It is a context tool, not a standalone signal.",
    "title": "Reading Open Interest with Price | AutoCat",
    "desc": "Open interest is the value of all open perp or futures contracts, and reading it with price tells whether moves are driven by new positions or by closures: price up with OI up suggests new longs,…",
    "keywords": "crypto chart open interest interpretation, onchain · charts & market data, how do i read an open interest chart with price",
    "lede": "The combination of price direction and OI direction separates fresh positioning from closing of existing positions.",
    "short": [
      {
        "b": "In short.",
        "t": "Open interest is the value of all open perp or futures contracts, and reading it with price tells whether moves are driven by new positions or by closures: price up with OI up suggests new longs, price up with OI down suggests short covering, price down with OI up suggests new shorts, and price down with OI down suggests long liquidation or exits."
      },
      {
        "b": "Usual trigger.",
        "t": "Price rose while open interest fell and the rally was short covering."
      },
      {
        "b": "How to resolve it.",
        "t": "Use open interest with price direction to interpret whether moves are fresh positioning."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The combination of price direction and OI direction separates fresh positioning from closing of existing positions."
        ],
        "table": {
          "head": [
            "Price",
            "Open interest",
            "Typical meaning"
          ],
          "rows": [
            [
              "Up",
              "Up",
              "New longs entering"
            ],
            [
              "Up",
              "Down",
              "Shorts covering"
            ],
            [
              "Down",
              "Up",
              "New shorts entering"
            ],
            [
              "Down",
              "Down",
              "Longs closing or liquidated"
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
          "Price rose while open interest fell and the rally was short covering.",
          "Open interest kept rising with price and new leverage was building.",
          "Open interest dropped sharply with a price crash, showing long liquidations."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use open interest with price direction to interpret whether moves are fresh positioning.",
          "Watch for a sharp OI drop with price moves as liquidation evidence.",
          "Check open interest in USD or notional terms, not contract counts across venues."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read an open interest chart with price?",
        "a": "Open interest is the value of all open perp or futures contracts, and reading it with price tells whether moves are driven by new positions or by closures: price up with OI up suggests new longs, price up with OI down suggests short covering, price down with OI up suggests new shorts, and price down with OI down suggests long liquidation or exits. It is a context tool, not a standalone signal."
      },
      {
        "q": "Is rising open interest bullish?",
        "a": "Not necessarily; rising OI with falling price means new shorts are entering."
      },
      {
        "q": "Does open interest count both sides?",
        "a": "No, each contract has one long and one short, so open interest counts one side."
      },
      {
        "q": "Why does open interest drop during crashes?",
        "a": "Liquidations close positions, which reduces open interest rapidly."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-dominance-total-crypto-market-cap.html",
        "t": "How is total crypto market cap calculated and why does it matter?",
        "d": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included…"
      },
      {
        "h": "/qa/crypto-dominance-altseason-indicator.html",
        "t": "What are the signs of an altseason and how is it measured?",
        "d": "An altseason is a period when altcoins outperform Bitcoin significantly. Common indicators: BTC dominance falling sharply, the 'Altcoin…"
      }
    ]
  },
  {
    "slug": "crypto-chart-liquidation-heatmap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What does a liquidation heatmap show?",
    "shortQ": "A liquidation heatmap estimates where leveraged positions would be liquidated at various prices, based on assumed leverage and entry distributions, and shows brighter bands at prices with many potential liquidations. Those bands can act as magnets because market makers may push price toward liquidations, but the map is an estimate from models and not exact positions from an exchange.",
    "title": "Liquidation Heatmaps Explained | AutoCat",
    "desc": "A liquidation heatmap estimates where leveraged positions would be liquidated at various prices, based on assumed leverage and entry distributions, and shows brighter bands at prices with many…",
    "keywords": "crypto chart liquidation heatmap, onchain · charts & market data, what does a liquidation heatmap show",
    "lede": "The heatmap is a model of likely liquidation clusters, showing price levels where forced orders could add to a move.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A liquidation heatmap estimates where leveraged positions would be liquidated at various prices, based on assumed leverage and entry distributions, and shows brighter bands at prices with many potential liquidations."
      },
      {
        "b": "Common trigger.",
        "t": "The price swept a bright heatmap band and stopped near the liquidity cluster."
      },
      {
        "b": "What fixes it.",
        "t": "Use the heatmap to identify price zones with likely forced selling or buying."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The heatmap is a model of likely liquidation clusters, showing price levels where forced orders could add to a move."
        ],
        "code": {
          "lines": [
            "// heatmap inputs (modeled)",
            "leverage tiers x entry price distribution -> liquidation levels",
            "// bright bands = estimated liquidation clusters"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The price swept a bright heatmap band and stopped near the liquidity cluster.",
          "The user treated the heatmap as exact data and the estimate was wrong.",
          "The map showed a cluster below price and a long wick into it followed by a bounce."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the heatmap to identify price zones with likely forced selling or buying.",
          "Do not place stops exactly at obvious liquidation levels.",
          "Remember the heatmap is an estimate, not real-time individual positions."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a liquidation heatmap show?",
        "a": "A liquidation heatmap estimates where leveraged positions would be liquidated at various prices, based on assumed leverage and entry distributions, and shows brighter bands at prices with many potential liquidations. Those bands can act as magnets because market makers may push price toward liquidations, but the map is an estimate from models and not exact positions from an exchange."
      },
      {
        "q": "Where does the data come from?",
        "a": "It is estimated from open interest, leverage assumptions and price history, not from the exchange's order book."
      },
      {
        "q": "Can it predict exact liquidation prices?",
        "a": "No, it shows approximate clusters from a model and can be wrong about the exact levels."
      },
      {
        "q": "Why do prices move toward clusters?",
        "a": "Liquidations create market orders that can accelerate a move toward those levels."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-price-impact-formula-swap.html",
        "t": "How is price impact calculated for a constant-product swap?",
        "d": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The…"
      },
      {
        "h": "/qa/solana-dexscreener-token-profile-update.html",
        "t": "How do I update a token's profile on DexScreener?",
        "d": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile…"
      }
    ]
  },
  {
    "slug": "crypto-chart-market-cap-vs-fdv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What is the difference between market cap and fully diluted valuation?",
    "shortQ": "Market cap is the current price times the circulating supply, while fully diluted valuation (FDV) is the price times the maximum or total supply, including tokens that are locked or not yet minted. A high FDV relative to market cap means a large share of supply is yet to enter circulation, which can pressure the price as vesting and unlocks release tokens.",
    "title": "Market Cap vs FDV Explained | AutoCat",
    "desc": "Market cap is the current price times the circulating supply, while fully diluted valuation (FDV) is the price times the maximum or total supply, including tokens that are locked or not yet minted.",
    "keywords": "crypto chart market cap vs, onchain · charts & market data, what is the difference between market cap and fully diluted valuation",
    "lede": "Market cap uses the tokens available now, and FDV uses the full supply, so the gap shows future dilution.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Market cap is the current price times the circulating supply, while fully diluted valuation (FDV) is the price times the maximum or total supply, including tokens that are locked or not yet minted."
      },
      {
        "b": "Most common cause.",
        "t": "The token had a small market cap but a huge FDV with large unlocks ahead."
      },
      {
        "b": "The fix.",
        "t": "Compare market cap and FDV together to see future dilution."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Market cap uses the tokens available now, and FDV uses the full supply, so the gap shows future dilution."
        ],
        "code": {
          "lines": [
            "marketCap = price x circulatingSupply",
            "FDV = price x totalSupply (or max supply)",
            "// unlock pressure: (total - circulating) / circulating"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token had a small market cap but a huge FDV with large unlocks ahead.",
          "The price fell as vesting tokens entered circulation.",
          "The user compared FDVs across tokens without checking circulating supply."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare market cap and FDV together to see future dilution.",
          "Check the unlock schedule before holding a token with a large gap.",
          "Use market cap for current size and FDV for long-term supply valuation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between market cap and fully diluted valuation?",
        "a": "Market cap is the current price times the circulating supply, while fully diluted valuation (FDV) is the price times the maximum or total supply, including tokens that are locked or not yet minted. A high FDV relative to market cap means a large share of supply is yet to enter circulation, which can pressure the price as vesting and unlocks release tokens."
      },
      {
        "q": "Which is more relevant for valuation?",
        "a": "Both: market cap for current liquidity and FDV for the fully diluted supply."
      },
      {
        "q": "Where is total supply reported?",
        "a": "The token's contract, the project docs and market data sites."
      },
      {
        "q": "Does FDV change?",
        "a": "It changes with price and if the total or max supply changes."
      }
    ],
    "links": [
      {
        "h": "/dev/fdv-calculator.html",
        "t": "FDV calculator",
        "d": "Work out fully diluted value from price and supply."
      },
      {
        "h": "/qa/crypto-dominance-btc-dominance-formula.html",
        "t": "How is Bitcoin dominance calculated and what does it mean?",
        "d": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins…"
      },
      {
        "h": "/qa/crypto-dominance-stablecoin-dominance-meaning.html",
        "t": "What does stablecoin dominance mean for the crypto market?",
        "d": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to…"
      }
    ]
  },
  {
    "slug": "crypto-chart-circulating-vs-total-supply",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "Why does market cap use circulating supply instead of total supply?",
    "shortQ": "Circulating supply is the portion of tokens available to trade, so market cap uses it to reflect the value of what can actually be sold; total supply includes locked, reserved and unminted tokens that are not on the market yet. The definition of circulating supply can differ between data providers, which is why market cap numbers can vary across sites.",
    "title": "Circulating vs Total Supply in Market Cap | AutoCat",
    "desc": "Circulating supply is the portion of tokens available to trade, so market cap uses it to reflect the value of what can actually be sold; total supply includes locked, reserved and unminted tokens…",
    "keywords": "crypto chart circulating vs total, onchain · charts & market data, why does market cap use circulating supply instead of total supply",
    "lede": "Market cap is a liquidity-weighted value, so it counts the tokens people can hold and trade today rather than the full issuance.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Circulating supply is the portion of tokens available to trade, so market cap uses it to reflect the value of what can actually be sold; total supply includes locked, reserved and unminted tokens that are not on the market yet."
      },
      {
        "b": "Why it happens.",
        "t": "Two sites showed different market caps because their circulating supply definitions differed."
      },
      {
        "b": "What to do.",
        "t": "Check the provider's circulating supply methodology if numbers differ."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Market cap is a liquidity-weighted value, so it counts the tokens people can hold and trade today rather than the full issuance."
        ],
        "code": {
          "lines": [
            "circulating = total - locked - treasury - unminted",
            "marketCap = price x circulating",
            "// provider definitions can differ -> differing caps"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two sites showed different market caps because their circulating supply definitions differed.",
          "The user computed market cap with total supply and overstated the value.",
          "The project reclassified locked treasury tokens into circulating supply and the market cap jumped."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the provider's circulating supply methodology if numbers differ.",
          "Use FDV alongside market cap to account for non-circulating tokens.",
          "Verify supply figures from the token contract and project docs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does market cap use circulating supply instead of total supply?",
        "a": "Circulating supply is the portion of tokens available to trade, so market cap uses it to reflect the value of what can actually be sold; total supply includes locked, reserved and unminted tokens that are not on the market yet. The definition of circulating supply can differ between data providers, which is why market cap numbers can vary across sites."
      },
      {
        "q": "Why do sites disagree on market cap?",
        "a": "They may count locked or treasury tokens differently in circulating supply."
      },
      {
        "q": "Is total supply the same as max supply?",
        "a": "No, total supply is minted and unminted may be part of max supply."
      },
      {
        "q": "Does market cap mean money invested?",
        "a": "No, it is price times supply, not the total amount of money put in."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      }
    ]
  },
  {
    "slug": "crypto-chart-total-market-cap-ex-btc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What does total crypto market cap excluding BTC and ETH show?",
    "shortQ": "Charts like TOTAL3 show the market value of all crypto except Bitcoin and often Ethereum, which is used to gauge altcoin strength relative to the majors, and a rising total often shows rotation from BTC into altcoins. It does not tell which altcoins are strong, so pair it with sector or dominance charts and individual liquidity checks.",
    "title": "Total Market Cap Excluding BTC: Meaning | AutoCat",
    "desc": "Charts like TOTAL3 show the market value of all crypto except Bitcoin and often Ethereum, which is used to gauge altcoin strength relative to the majors, and a rising total often shows rotation from…",
    "keywords": "crypto chart total market cap, onchain · charts & market data, what does total crypto market cap excluding btc and eth show",
    "lede": "Removing BTC and ETH from the total leaves the altcoin market value, which is watched for signs of capital rotation.",
    "short": [
      {
        "b": "In short.",
        "t": "Charts like TOTAL3 show the market value of all crypto except Bitcoin and often Ethereum, which is used to gauge altcoin strength relative to the majors, and a rising total often shows rotation from BTC into altcoins."
      },
      {
        "b": "Usual trigger.",
        "t": "The total excluding BTC rose while BTC dominance fell, suggesting rotation to altcoins."
      },
      {
        "b": "How to resolve it.",
        "t": "Use TOTAL3 with BTC dominance to see rotation between BTC and altcoins."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Removing BTC and ETH from the total leaves the altcoin market value, which is watched for signs of capital rotation."
        ],
        "code": {
          "lines": [
            "TOTAL = all crypto market cap",
            "TOTAL2 = TOTAL - BTC",
            "TOTAL3 = TOTAL - BTC - ETH (altcoins)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The total excluding BTC rose while BTC dominance fell, suggesting rotation to altcoins.",
          "The user assumed the altcoin market was healthy while most of its value was in a few tokens.",
          "The total fell while BTC price fell and the altcoins fell even faster."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use TOTAL3 with BTC dominance to see rotation between BTC and altcoins.",
          "Combine the aggregate with sector and individual token data.",
          "Remember the total is dominated by the largest altcoins."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does total crypto market cap excluding BTC and ETH show?",
        "a": "Charts like TOTAL3 show the market value of all crypto except Bitcoin and often Ethereum, which is used to gauge altcoin strength relative to the majors, and a rising total often shows rotation from BTC into altcoins. It does not tell which altcoins are strong, so pair it with sector or dominance charts and individual liquidity checks."
      },
      {
        "q": "Is TOTAL3 an index?",
        "a": "It is an aggregate market cap chart used for context, not a tradable index or product."
      },
      {
        "q": "Does total market cap exclude stablecoins?",
        "a": "Yes, many data providers include stablecoins in their total market cap figures."
      },
      {
        "q": "What if total rises but alts don't?",
        "a": "A few large tokens can drive the aggregate while most alts stay flat."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      }
    ]
  },
  {
    "slug": "crypto-chart-btc-dominance-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What does Bitcoin dominance mean?",
    "shortQ": "Bitcoin dominance is BTC's market cap divided by the total crypto market cap, and a rising dominance usually means capital is concentrating in BTC while a falling dominance suggests rotation into altcoins. It is a ratio rather than a price signal, so BTC dominance can rise while BTC price falls if altcoins fall faster.",
    "title": "Bitcoin Dominance Explained | AutoCat",
    "desc": "Bitcoin dominance is BTC's market cap divided by the total crypto market cap, and a rising dominance usually means capital is concentrating in BTC while a falling dominance suggests rotation into…",
    "keywords": "crypto chart btc dominance meaning, onchain · charts & market data, what does bitcoin dominance mean",
    "lede": "Dominance is BTC's share of total market value, which measures relative strength rather than the direction of the price.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Bitcoin dominance is BTC's market cap divided by the total crypto market cap, and a rising dominance usually means capital is concentrating in BTC while a falling dominance suggests rotation into altcoins."
      },
      {
        "b": "Common trigger.",
        "t": "Dominance rose while Bitcoin fell because altcoins fell more."
      },
      {
        "b": "What fixes it.",
        "t": "Read dominance with BTC price: rising dominance does not mean BTC is rising."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Dominance is BTC's share of total market value, which measures relative strength rather than the direction of the price."
        ],
        "code": {
          "lines": [
            "BTC dominance = BTC market cap / total crypto market cap",
            "// rising: BTC outperforming; falling: alts outperforming",
            "// can rise while BTC price falls if alts fall faster"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Dominance rose while Bitcoin fell because altcoins fell more.",
          "Dominance fell during an altcoin rally and money rotated into altcoins.",
          "The user equated falling dominance with BTC going up and the chart showed otherwise."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read dominance with BTC price: rising dominance does not mean BTC is rising.",
          "Use dominance falling as a rotation signal, not an automatic buy signal for alts.",
          "Watch dominance alongside TOTAL3 and volume for confirmation."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does Bitcoin dominance mean?",
        "a": "Bitcoin dominance is BTC's market cap divided by the total crypto market cap, and a rising dominance usually means capital is concentrating in BTC while a falling dominance suggests rotation into altcoins. It is a ratio rather than a price signal, so BTC dominance can rise while BTC price falls if altcoins fall faster."
      },
      {
        "q": "What is a normal dominance range?",
        "a": "It has ranged broadly over the years, so compare against its own history."
      },
      {
        "q": "Does dominance include stablecoins?",
        "a": "It depends on the provider, though many totals include stablecoin market caps."
      },
      {
        "q": "Can dominance be traded directly?",
        "a": "It is an index, not a direct product, though some derivatives markets reference it."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      }
    ]
  },
  {
    "slug": "crypto-chart-volume-profile-poc",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What is the point of control in a volume profile?",
    "shortQ": "A volume profile shows how much volume traded at each price level rather than over time, and the point of control is the price level with the highest traded volume in the selected range. Traders watch the POC as a price magnet and reference area because prices often return to high-volume levels, though the level depends on the range you choose.",
    "title": "Volume Profile Point of Control (POC) | AutoCat",
    "desc": "A volume profile shows how much volume traded at each price level rather than over time, and the point of control is the price level with the highest traded volume in the selected range.",
    "keywords": "crypto chart volume profile poc, onchain · charts & market data, what is the point of control in a volume profile",
    "lede": "The profile reorganizes volume by price, and the POC marks where the most trading occurred in that window.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A volume profile shows how much volume traded at each price level rather than over time, and the point of control is the price level with the highest traded volume in the selected range."
      },
      {
        "b": "Most common cause.",
        "t": "The price revisited the POC level and then moved away again."
      },
      {
        "b": "The fix.",
        "t": "Note the time range the profile is drawn over when reading the POC."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The profile reorganizes volume by price, and the POC marks where the most trading occurred in that window."
        ],
        "code": {
          "lines": [
            "volumeProfile: volume per price bin",
            "POC = bin with max volume",
            "// range-dependent: change the window and POC changes"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The price revisited the POC level and then moved away again.",
          "The POC differed because the user used a different time range.",
          "The user treated the POC as a guaranteed support and it broke in a high-volume sell-off."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Note the time range the profile is drawn over when reading the POC.",
          "Use the POC as a reference zone, not an exact reversal level.",
          "Combine the profile with price action and liquidity context."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the point of control in a volume profile?",
        "a": "A volume profile shows how much volume traded at each price level rather than over time, and the point of control is the price level with the highest traded volume in the selected range. Traders watch the POC as a price magnet and reference area because prices often return to high-volume levels, though the level depends on the range you choose."
      },
      {
        "q": "Does POC work on crypto charts?",
        "a": "It works on any market that has traded volume per price; crypto exchanges provide it."
      },
      {
        "q": "Is high volume at a price support?",
        "a": "It shows a lot of trade occurred there, which can act as a reference but can also break."
      },
      {
        "q": "Which volume source is used?",
        "a": "It depends on the chart platform and the exchange volume data it pulls in for the profile."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/crypto-dominance-btc-dominance-formula.html",
        "t": "How is Bitcoin dominance calculated and what does it mean?",
        "d": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins…"
      }
    ]
  },
  {
    "slug": "crypto-chart-vwap-anchored",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How is an anchored VWAP calculated?",
    "shortQ": "VWAP is the volume-weighted average price, calculated as the sum of price times volume divided by total volume over a chosen period, and an anchored VWAP resets that calculation from a specific event such as a breakout, high or listing. Different anchors produce different lines, so the anchor choice matters more than the formula itself.",
    "title": "Anchored VWAP: How It Is Calculated | AutoCat",
    "desc": "VWAP is the volume-weighted average price, calculated as the sum of price times volume divided by total volume over a chosen period, and an anchored VWAP resets that calculation from a specific event…",
    "keywords": "crypto chart vwap anchored, onchain · charts & market data, how is an anchored vwap calculated",
    "lede": "Anchoring VWAP starts the volume-weighted average at a chosen point in time or price event, giving a dynamic reference level.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "VWAP is the volume-weighted average price, calculated as the sum of price times volume divided by total volume over a chosen period, and an anchored VWAP resets that calculation from a specific event such as a breakout, high or listing."
      },
      {
        "b": "Why it happens.",
        "t": "The anchored VWAP from the token's listing day acted as a reference level later."
      },
      {
        "b": "What to do.",
        "t": "Choose the anchor based on the event you are studying."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Anchoring VWAP starts the volume-weighted average at a chosen point in time or price event, giving a dynamic reference level."
        ],
        "code": {
          "lines": [
            "VWAP = sum(price_i x volume_i) / sum(volume_i)",
            "anchored VWAP: start sum at the anchor event",
            "// anchors: listing, breakout, high/low, earnings-style events"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The anchored VWAP from the token's listing day acted as a reference level later.",
          "Two traders had different VWAP lines because they anchored to different events.",
          "The VWAP used a low-volume venue's prices and differed from the main spot market."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Choose the anchor based on the event you are studying.",
          "Use the main venue's volume data for a representative VWAP.",
          "Use VWAP as a reference level, not a guarantee of support."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is an anchored VWAP calculated?",
        "a": "VWAP is the volume-weighted average price, calculated as the sum of price times volume divided by total volume over a chosen period, and an anchored VWAP resets that calculation from a specific event such as a breakout, high or listing. Different anchors produce different lines, so the anchor choice matters more than the formula itself."
      },
      {
        "q": "Is VWAP the same as a moving average?",
        "a": "No, VWAP is weighted by traded volume while a moving average weights by time."
      },
      {
        "q": "Does VWAP reset daily?",
        "a": "Exchange VWAP usually resets daily, while anchored VWAP resets at your chosen point."
      },
      {
        "q": "Is VWAP available on DEX data?",
        "a": "Yes, you can compute it from on-chain trades and their volume data."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      }
    ]
  },
  {
    "slug": "crypto-chart-bollinger-squeeze",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What does a Bollinger Band squeeze mean in crypto?",
    "shortQ": "Bollinger Bands sit above and below a moving average at a fixed number of standard deviations, and a squeeze is when the bands narrow sharply, showing low volatility that often precedes a larger move. The squeeze does not say which direction the breakout will go, so traders wait for the price to break the band or wait for volume confirmation rather than assuming a direction.",
    "title": "Bollinger Band Squeeze Explained | AutoCat",
    "desc": "Bollinger Bands sit above and below a moving average at a fixed number of standard deviations, and a squeeze is when the bands narrow sharply, showing low volatility that often precedes a larger move.",
    "keywords": "crypto chart bollinger squeeze, onchain · charts & market data, what does a bollinger band squeeze mean in crypto",
    "lede": "The squeeze measures volatility contraction, which statistically tends to be followed by expansion, but not by a known direction.",
    "short": [
      {
        "b": "In short.",
        "t": "Bollinger Bands sit above and below a moving average at a fixed number of standard deviations, and a squeeze is when the bands narrow sharply, showing low volatility that often precedes a larger move."
      },
      {
        "b": "Usual trigger.",
        "t": "The bands narrowed for days and then a large move broke out of the range."
      },
      {
        "b": "How to resolve it.",
        "t": "Treat a squeeze as a volatility warning and wait for the breakout direction."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The squeeze measures volatility contraction, which statistically tends to be followed by expansion, but not by a known direction."
        ],
        "code": {
          "lines": [
            "middle = SMA(20), upper/lower = middle ± 2 std dev",
            "squeeze = band width at a multi-period low",
            "// breakout direction still unknown until it happens"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The bands narrowed for days and then a large move broke out of the range.",
          "The user assumed the squeeze broke upward and it broke downward instead.",
          "Band width expanded after the breakout and the squeeze ended."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat a squeeze as a volatility warning and wait for the breakout direction.",
          "Use volume to confirm the direction of the expansion.",
          "Place stops based on the range rather than guessing the direction."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does a Bollinger Band squeeze mean in crypto?",
        "a": "Bollinger Bands sit above and below a moving average at a fixed number of standard deviations, and a squeeze is when the bands narrow sharply, showing low volatility that often precedes a larger move. The squeeze does not say which direction the breakout will go, so traders wait for the price to break the band or wait for volume confirmation rather than assuming a direction."
      },
      {
        "q": "Does a squeeze predict direction?",
        "a": "No, the squeeze only suggests that volatility is likely to expand, not the direction."
      },
      {
        "q": "What settings are common?",
        "a": "A 20-period moving average and 2 standard deviations is the default."
      },
      {
        "q": "Does it work on low-liquidity tokens?",
        "a": "Thin, low-liquidity markets produce noisy candles that can make the bands misleading."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/solana-price-impact-vs-slippage-difference.html",
        "t": "What is the difference between price impact and slippage?",
        "d": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool…"
      },
      {
        "h": "/qa/crypto-dominance-total-crypto-market-cap.html",
        "t": "How is total crypto market cap calculated and why does it matter?",
        "d": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included…"
      }
    ]
  },
  {
    "slug": "crypto-chart-rsi-divergence-limits",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "Why does RSI divergence fail during strong trends?",
    "shortQ": "RSI measures recent momentum against its own range, and in a strong uptrend or downtrend the indicator can stay overbought or oversold for a long time while price keeps going, so a bearish or bullish divergence can be false. Treat divergence as a warning of slowing momentum, not a reversal signal, and wait for the price structure to break before acting.",
    "title": "RSI Divergence: Why It Fails in Strong Trends | AutoCat",
    "desc": "RSI measures recent momentum against its own range, and in a strong uptrend or downtrend the indicator can stay overbought or oversold for a long time while price keeps going, so a bearish or bullish…",
    "keywords": "crypto chart rsi divergence limits, onchain · charts & market data, why does rsi divergence fail during strong trends",
    "lede": "Divergence shows momentum not confirming the price extreme, but in a trend the momentum can stay high for many bars.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "RSI measures recent momentum against its own range, and in a strong uptrend or downtrend the indicator can stay overbought or oversold for a long time while price keeps going, so a bearish or bullish divergence can be false."
      },
      {
        "b": "Common trigger.",
        "t": "The user shorted on a bearish RSI divergence and the uptrend continued."
      },
      {
        "b": "What fixes it.",
        "t": "Use divergence with price structure breaks and volume rather than alone."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Divergence shows momentum not confirming the price extreme, but in a trend the momentum can stay high for many bars."
        ],
        "code": {
          "lines": [
            "RSI = 100 - 100 / (1 + avgGain / avgLoss)",
            "divergence: price new high, RSI lower high (or opposite)",
            "// trend strength can override for a long time"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user shorted on a bearish RSI divergence and the uptrend continued.",
          "Divergence appeared and then price broke structure, confirming the slowdown.",
          "RSI stayed overbought for weeks while price climbed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use divergence with price structure breaks and volume rather than alone.",
          "Avoid shorting a strong trend purely on an overbought or divergence reading.",
          "Check the timeframe: higher timeframes give more reliable divergence."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does RSI divergence fail during strong trends?",
        "a": "RSI measures recent momentum against its own range, and in a strong uptrend or downtrend the indicator can stay overbought or oversold for a long time while price keeps going, so a bearish or bullish divergence can be false. Treat divergence as a warning of slowing momentum, not a reversal signal, and wait for the price structure to break before acting."
      },
      {
        "q": "Is RSI overbought a sell signal?",
        "a": "No, in a strong trend RSI can remain overbought while price rises."
      },
      {
        "q": "What timeframe is more reliable?",
        "a": "Higher timeframes tend to be less noisy than very short ones."
      },
      {
        "q": "Should I use RSI on low-liquidity tokens?",
        "a": "Very noisy low-liquidity tokens can make RSI and divergence readings unreliable."
      }
    ],
    "links": [
      {
        "h": "/dev/fdv-calculator.html",
        "t": "FDV calculator",
        "d": "Work out fully diluted value from price and supply."
      },
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      }
    ]
  },
  {
    "slug": "crypto-chart-ema-vs-sma",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What is the difference between an EMA and an SMA?",
    "shortQ": "A simple moving average (SMA) gives equal weight to every price in its window, while an exponential moving average (EMA) weights recent prices more heavily, so the EMA turns faster and reacts sooner to new moves. The EMA therefore gives more signals and more false ones in choppy markets, while the SMA is smoother.",
    "title": "EMA vs SMA: What Is the Difference | AutoCat",
    "desc": "A simple moving average (SMA) gives equal weight to every price in its window, while an exponential moving average (EMA) weights recent prices more heavily, so the EMA turns faster and reacts sooner…",
    "keywords": "crypto chart ema vs sma, onchain · charts & market data, what is the difference between an ema and an sma",
    "lede": "The difference is the weighting: EMA emphasizes recent data, so it responds faster and turns earlier than the SMA.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A simple moving average (SMA) gives equal weight to every price in its window, while an exponential moving average (EMA) weights recent prices more heavily, so the EMA turns faster and reacts sooner to new moves."
      },
      {
        "b": "Most common cause.",
        "t": "The EMA crossed the price sooner than the SMA after a sharp move."
      },
      {
        "b": "The fix.",
        "t": "Use EMA when you want faster response and SMA when you want smoothing."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The difference is the weighting: EMA emphasizes recent data, so it responds faster and turns earlier than the SMA."
        ],
        "code": {
          "lines": [
            "SMA(n) = average of last n closes",
            "EMA(n) = alpha x close + (1-alpha) x EMA_prev, alpha = 2/(n+1)",
            "// EMA turns faster; SMA smoother"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The EMA crossed the price sooner than the SMA after a sharp move.",
          "The user compared an EMA crossover system with an SMA version and the EMA gave more signals.",
          "The SMA lagged the reversal and gave the signal later."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use EMA when you want faster response and SMA when you want smoothing.",
          "Backtest the difference on the market you trade because choppy markets penalize fast averages.",
          "Be consistent with the average type when comparing signals across charts."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between an EMA and an SMA?",
        "a": "A simple moving average (SMA) gives equal weight to every price in its window, while an exponential moving average (EMA) weights recent prices more heavily, so the EMA turns faster and reacts sooner to new moves. The EMA therefore gives more signals and more false ones in choppy markets, while the SMA is smoother."
      },
      {
        "q": "Which is better for crypto?",
        "a": "Neither is universally better; it depends on the timeframe and the trendiness of the market."
      },
      {
        "q": "Does the average type change a crossover?",
        "a": "Yes, it can change when the cross happens and whether it happens at all."
      },
      {
        "q": "Are EMA and SMA available on DEX charts?",
        "a": "Most charting platforms provide both EMA and SMA on DEX and exchange charts."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      },
      {
        "h": "/qa/solana-price-impact-formula-swap.html",
        "t": "How is price impact calculated for a constant-product swap?",
        "d": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The…"
      }
    ]
  },
  {
    "slug": "crypto-chart-tradingview-import-data",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I import crypto chart data into TradingView?",
    "shortQ": "TradingView can display data from its own feeds for many exchange pairs, or you can import custom data by pasting a CSV or text series into a chart through the Import function when the format matches its expected layout. For on-chain or custom data, you export candles or values from your own script and paste them in the import dialog with the date and the price or value columns.",
    "title": "Import Crypto Data into TradingView | AutoCat",
    "desc": "TradingView can display data from its own feeds for many exchange pairs, or you can import custom data by pasting a CSV or text series into a chart through the Import function when the format matches…",
    "keywords": "crypto chart tradingview import data, onchain · charts & market data, how do i import crypto chart data into tradingview",
    "lede": "TradingView's import reads a time series in its expected column format, letting you chart off-platform data next to market prices.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "TradingView can display data from its own feeds for many exchange pairs, or you can import custom data by pasting a CSV or text series into a chart through the Import function when the format matches its expected layout."
      },
      {
        "b": "Why it happens.",
        "t": "The CSV columns were not in the expected order and the import failed."
      },
      {
        "b": "What to do.",
        "t": "Match the import file's date and column format to the dialog's expected layout."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "TradingView's import reads a time series in its expected column format, letting you chart off-platform data next to market prices."
        ],
        "code": {
          "lines": [
            "export CSV: time, open, high, low, close, volume",
            "TradingView chart -> Import data -> paste / upload",
            "// format: date columns matching the dialog"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The CSV columns were not in the expected order and the import failed.",
          "The imported series was shown correctly after matching the date format.",
          "The custom data had no volume column and the chart displayed only price."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Match the import file's date and column format to the dialog's expected layout.",
          "Use the import feature for custom on-chain series, and exchange feeds for standard pairs.",
          "Check the time zone of the imported dates against the chart."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I import crypto chart data into TradingView?",
        "a": "TradingView can display data from its own feeds for many exchange pairs, or you can import custom data by pasting a CSV or text series into a chart through the Import function when the format matches its expected layout. For on-chain or custom data, you export candles or values from your own script and paste them in the import dialog with the date and the price or value columns."
      },
      {
        "q": "Can I import on-chain data?",
        "a": "Yes, you can export a series from your own script and import it as a custom data source."
      },
      {
        "q": "Is import available on the free plan?",
        "a": "Importing data into a chart is a standard charting feature, though some layouts require a paid plan."
      },
      {
        "q": "Why is my imported series shifted in time?",
        "a": "The time zone or the timestamp unit of the imported data may not match the chart."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-dominance-stablecoin-dominance-meaning.html",
        "t": "What does stablecoin dominance mean for the crypto market?",
        "d": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to…"
      },
      {
        "h": "/qa/solana-price-different-jupiter-raydium-photon.html",
        "t": "Why does the same token show different prices on Jupiter, Raydium and Photon?",
        "d": "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds…"
      }
    ]
  },
  {
    "slug": "crypto-chart-coinglass-use",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What is CoinGlass used for in crypto data?",
    "shortQ": "CoinGlass aggregates derivatives data across exchanges, including open interest, funding rates, liquidations, long/short ratios and liquidation heatmaps, and is used to study leverage and positioning across the market. Its figures are estimates based on exchange data and models, so read them as a market-wide view rather than exact order-level information.",
    "title": "CoinGlass: What It Is Used For | AutoCat",
    "desc": "CoinGlass aggregates derivatives data across exchanges, including open interest, funding rates, liquidations, long/short ratios and liquidation heatmaps, and is used to study leverage and positioning…",
    "keywords": "crypto chart coinglass use, onchain · charts & market data, what is coinglass used for in crypto data",
    "lede": "CoinGlass collects derivatives metrics from many exchanges into one dashboard, which is used for positioning and leverage analysis.",
    "short": [
      {
        "b": "In short.",
        "t": "CoinGlass aggregates derivatives data across exchanges, including open interest, funding rates, liquidations, long/short ratios and liquidation heatmaps, and is used to study leverage and positioning across the market."
      },
      {
        "b": "Usual trigger.",
        "t": "The liquidation dashboard showed a large spike in the last hour."
      },
      {
        "b": "How to resolve it.",
        "t": "Use CoinGlass for cross-exchange positioning and leverage context."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CoinGlass collects derivatives metrics from many exchanges into one dashboard, which is used for positioning and leverage analysis."
        ],
        "code": {
          "lines": [
            "// CoinGlass dashboards",
            "open interest, funding, liquidations, long/short ratio, heatmap",
            "// cross-exchange view from exchange APIs + models"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The liquidation dashboard showed a large spike in the last hour.",
          "The heatmap showed a liquidation cluster below the current price.",
          "The user treated a long/short ratio as a direct prediction and it reversed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use CoinGlass for cross-exchange positioning and leverage context.",
          "Read liquidation numbers as estimates and check the exchange breakdown.",
          "Combine with price and open interest changes for your own analysis."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is CoinGlass used for in crypto data?",
        "a": "CoinGlass aggregates derivatives data across exchanges, including open interest, funding rates, liquidations, long/short ratios and liquidation heatmaps, and is used to study leverage and positioning across the market. Its figures are estimates based on exchange data and models, so read them as a market-wide view rather than exact order-level information."
      },
      {
        "q": "Does CoinGlass have exchange-level data?",
        "a": "Yes, its dashboards break down the metrics by exchange and market."
      },
      {
        "q": "Is the liquidation data exact?",
        "a": "It aggregates reported and estimated liquidations, so treat it as an approximation."
      },
      {
        "q": "Does CoinGlass offer an API?",
        "a": "Yes, it has API endpoints available through paid access plans."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-dominance-stablecoin-dominance-meaning.html",
        "t": "What does stablecoin dominance mean for the crypto market?",
        "d": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to…"
      },
      {
        "h": "/qa/crypto-dominance-total-crypto-market-cap.html",
        "t": "How is total crypto market cap calculated and why does it matter?",
        "d": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included…"
      }
    ]
  },
  {
    "slug": "crypto-chart-coingecko-historical-api",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I get historical prices from the CoinGecko API?",
    "shortQ": "CoinGecko's API provides historical price endpoints such as market_chart and market_chart/range for a coin id over a range of days, returning an array of timestamp and price pairs, with the free demo plan limited in historical depth and daily resolution. Request the data by the coin's CoinGecko id rather than the symbol and handle rate limits and the plan's range limits.",
    "title": "CoinGecko API: Historical Prices | AutoCat",
    "desc": "CoinGecko's API provides historical price endpoints such as market_chart and market_chart/range for a coin id over a range of days, returning an array of timestamp and price pairs, with the free demo…",
    "keywords": "crypto chart coingecko historical api, onchain · charts & market data, how do i get historical prices from the coingecko api",
    "lede": "The historical price endpoint returns time-series price and market cap data by coin id, with the granularity depending on the requested range.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "CoinGecko's API provides historical price endpoints such as market_chart and market_chart/range for a coin id over a range of days, returning an array of timestamp and price pairs, with the free demo plan limited in historical depth and daily resolution."
      },
      {
        "b": "Common trigger.",
        "t": "The request used a ticker symbol instead of the coin id and returned an error."
      },
      {
        "b": "What fixes it.",
        "t": "Look up the coin's CoinGecko id and request by id, not symbol."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The historical price endpoint returns time-series price and market cap data by coin id, with the granularity depending on the requested range."
        ],
        "code": {
          "lines": [
            "GET /api/v3/coins/{id}/market_chart?vs_currency=usd&days=30",
            "GET /api/v3/coins/{id}/market_chart/range?from=...&to=...",
            "// response: prices[[timestampMs, price], ...]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The request used a ticker symbol instead of the coin id and returned an error.",
          "The free plan limited historical range and the request returned fewer days.",
          "The response timestamp was in milliseconds and was treated as seconds."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Look up the coin's CoinGecko id and request by id, not symbol.",
          "Check the plan's range and rate limits before backfilling long histories.",
          "Convert timestamps from milliseconds to seconds before using them."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get historical prices from the CoinGecko API?",
        "a": "CoinGecko's API provides historical price endpoints such as market_chart and market_chart/range for a coin id over a range of days, returning an array of timestamp and price pairs, with the free demo plan limited in historical depth and daily resolution. Request the data by the coin's CoinGecko id rather than the symbol and handle rate limits and the plan's range limits."
      },
      {
        "q": "What is the free API limit?",
        "a": "The demo plan has per-minute rate limits and a small monthly request budget."
      },
      {
        "q": "Does the endpoint give hourly data?",
        "a": "The granularity depends on the range: short ranges give hourly or finer points."
      },
      {
        "q": "Can I request several coins at once?",
        "a": "Some endpoints support multiple ids per call, so batch where available."
      }
    ],
    "links": [
      {
        "h": "/dev/fdv-calculator.html",
        "t": "FDV calculator",
        "d": "Work out fully diluted value from price and supply."
      },
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      },
      {
        "h": "/qa/crypto-dominance-stablecoin-dominance-meaning.html",
        "t": "What does stablecoin dominance mean for the crypto market?",
        "d": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to…"
      }
    ]
  },
  {
    "slug": "crypto-chart-cmc-vs-coingecko-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "Why do CoinMarketCap and CoinGecko show different prices for a token?",
    "shortQ": "Each site uses different exchange pools, volume-weighting and filtering, and they may use different markets for a token's price, so low-liquidity tokens can show noticeably different prices. For major assets the difference is usually tiny, while for small or new tokens one site may reflect a thin market or a differently filtered average.",
    "title": "CMC vs CoinGecko Price Difference | AutoCat",
    "desc": "Each site uses different exchange pools, volume-weighting and filtering, and they may use different markets for a token's price, so low-liquidity tokens can show noticeably different prices.",
    "keywords": "crypto chart cmc vs coingecko, onchain · charts & market data, why do coinmarketcap and coingecko show different prices for a token",
    "lede": "Price aggregation is a methodology choice: which exchanges count, how volume is weighted and which outlier pairs are filtered.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Each site uses different exchange pools, volume-weighting and filtering, and they may use different markets for a token's price, so low-liquidity tokens can show noticeably different prices."
      },
      {
        "b": "Most common cause.",
        "t": "The token showed different prices on the two sites because only one listed market was included."
      },
      {
        "b": "The fix.",
        "t": "Check the markets list a site uses for the token's price."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Price aggregation is a methodology choice: which exchanges count, how volume is weighted and which outlier pairs are filtered."
        ],
        "code": {
          "lines": [
            "aggregated price = weighted average across included markets",
            "// differences: markets included, outlier filters, update timing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token showed different prices on the two sites because only one listed market was included.",
          "A volume-weighted average on one site was dominated by a thin high-volume pair.",
          "For BTC the two sites differed by only a few dollars."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the markets list a site uses for the token's price.",
          "For small tokens verify the price on the exchange you will trade on.",
          "Treat aggregate prices as reference for illiquid tokens, not fill prices."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do CoinMarketCap and CoinGecko show different prices for a token?",
        "a": "Each site uses different exchange pools, volume-weighting and filtering, and they may use different markets for a token's price, so low-liquidity tokens can show noticeably different prices. For major assets the difference is usually tiny, while for small or new tokens one site may reflect a thin market or a differently filtered average."
      },
      {
        "q": "Which site is more accurate?",
        "a": "Neither is universally accurate; both are aggregates with their own methodology."
      },
      {
        "q": "Why is the difference large for new tokens?",
        "a": "They may list different markets and filter out pairs differently."
      },
      {
        "q": "Does volume weighting help?",
        "a": "It reduces the influence of thin markets but can be skewed by wash volume."
      }
    ],
    "links": [
      {
        "h": "/dev/fdv-calculator.html",
        "t": "FDV calculator",
        "d": "Work out fully diluted value from price and supply."
      },
      {
        "h": "/qa/crypto-dominance-btc-dominance-formula.html",
        "t": "How is Bitcoin dominance calculated and what does it mean?",
        "d": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins…"
      },
      {
        "h": "/qa/crypto-dominance-stablecoin-dominance-meaning.html",
        "t": "What does stablecoin dominance mean for the crypto market?",
        "d": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to…"
      }
    ]
  },
  {
    "slug": "crypto-chart-new-token-no-chart",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "Why does a new token show no chart data?",
    "shortQ": "A token needs trades indexed on a pool before a chart exists, so a brand new token with no swaps, a pool the platform does not index, or a chain the chart tool does not support will show an empty chart. If a pool exists and trades are happening, check the pair address is the one you are looking at and that the chart site supports that DEX and chain.",
    "title": "New Token Has No Chart Data: Why | AutoCat",
    "desc": "A token needs trades indexed on a pool before a chart exists, so a brand new token with no swaps, a pool the platform does not index, or a chain the chart tool does not support will show an empty…",
    "keywords": "crypto chart new token no, onchain · charts & market data, why does a new token show no chart data",
    "lede": "Charts are built from indexed trades, so no indexed swaps means no candles yet.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A token needs trades indexed on a pool before a chart exists, so a brand new token with no swaps, a pool the platform does not index, or a chain the chart tool does not support will show an empty chart."
      },
      {
        "b": "Why it happens.",
        "t": "The token was just launched and had no swaps yet."
      },
      {
        "b": "What to do.",
        "t": "Check the pool's swap history on an explorer or DEX directly."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Charts are built from indexed trades, so no indexed swaps means no candles yet."
        ],
        "code": {
          "lines": [
            "// checks",
            "1. pool exists and has swaps?",
            "2. DEX and chain supported by the chart tool?",
            "3. correct pair address?"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token was just launched and had no swaps yet.",
          "The pool was on a DEX the chart site did not index.",
          "The user was on the token page but the chart needed the pair address of a supported pool."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the pool's swap history on an explorer or DEX directly.",
          "Confirm the chart site supports the chain and DEX.",
          "Use the pair address in the chart URL."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a new token show no chart data?",
        "a": "A token needs trades indexed on a pool before a chart exists, so a brand new token with no swaps, a pool the platform does not index, or a chain the chart tool does not support will show an empty chart. If a pool exists and trades are happening, check the pair address is the one you are looking at and that the chart site supports that DEX and chain."
      },
      {
        "q": "How long until a chart appears?",
        "a": "Once trades are indexed, usually within minutes of the first swaps."
      },
      {
        "q": "Can I create a token chart myself?",
        "a": "Some platforms let you index or import the pool, and DEX interfaces show a basic chart."
      },
      {
        "q": "Why is the chart blank while the DEX shows trades?",
        "a": "The DEX may be unindexed by the chart platform or on another chain."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      },
      {
        "h": "/qa/solana-dexscreener-token-profile-update.html",
        "t": "How do I update a token's profile on DexScreener?",
        "d": "DexScreener's token profile (logo, description, socials) can be updated by the token's team through DexScreener's paid token profile…"
      }
    ]
  },
  {
    "slug": "crypto-chart-dex-liquidity-depth",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I read a DEX liquidity depth chart?",
    "shortQ": "A depth chart plots how much of the token it takes to move the price a certain amount in each direction, showing the cumulative liquidity at each price level and the price impact curve. A steep drop in depth near the current price means a small trade moves the price a lot, while a deep curve means larger trades can execute with less impact.",
    "title": "Reading DEX Liquidity Depth Charts | AutoCat",
    "desc": "A depth chart plots how much of the token it takes to move the price a certain amount in each direction, showing the cumulative liquidity at each price level and the price impact curve.",
    "keywords": "crypto chart dex liquidity depth, onchain · charts & market data, how do i read a dex liquidity depth chart",
    "lede": "The depth curve shows cumulative liquidity by price, so the slope around the current price tells you the price impact for a trade size.",
    "short": [
      {
        "b": "In short.",
        "t": "A depth chart plots how much of the token it takes to move the price a certain amount in each direction, showing the cumulative liquidity at each price level and the price impact curve."
      },
      {
        "b": "Usual trigger.",
        "t": "The depth chart showed thin liquidity near the price and the trade had large impact."
      },
      {
        "b": "How to resolve it.",
        "t": "Read the depth around the current price for your specific trade size."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The depth curve shows cumulative liquidity by price, so the slope around the current price tells you the price impact for a trade size."
        ],
        "code": {
          "lines": [
            "x: price level, y: cumulative amount (base or quote)",
            "// shallow curve near price -> high price impact",
            "// compare impact at your trade size before ordering"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The depth chart showed thin liquidity near the price and the trade had large impact.",
          "The curve was deep and the trade size moved the price very little.",
          "The depth chart was read in the opposite direction to the pool's token ordering."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the depth around the current price for your specific trade size.",
          "Split trades or use an aggregator if the curve is shallow near the price.",
          "Confirm the price direction and token order on the chart."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a DEX liquidity depth chart?",
        "a": "A depth chart plots how much of the token it takes to move the price a certain amount in each direction, showing the cumulative liquidity at each price level and the price impact curve. A steep drop in depth near the current price means a small trade moves the price a lot, while a deep curve means larger trades can execute with less impact."
      },
      {
        "q": "Is depth chart data live?",
        "a": "It reflects the pool's reserves and price curve at the time of the snapshot."
      },
      {
        "q": "Does it include fees?",
        "a": "The curve shows reserves; the swap fee is applied on top of the price impact."
      },
      {
        "q": "Is a DEX depth chart an order book?",
        "a": "No, it is derived from the AMM curve rather than resting limit orders."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/solana-price-impact-formula-swap.html",
        "t": "How is price impact calculated for a constant-product swap?",
        "d": "For a constant-product pool with reserves x and y (after fee), the price after a swap of amount Δx is y' / x' = (y + Δy) / (x + Δx). The…"
      },
      {
        "h": "/qa/crypto-dominance-btc-dominance-formula.html",
        "t": "How is Bitcoin dominance calculated and what does it mean?",
        "d": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins…"
      }
    ]
  },
  {
    "slug": "crypto-chart-orderbook-depth-spread",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I read an order book depth chart and spread?",
    "shortQ": "An order book depth chart shows cumulative bids and asks, with the shape revealing where liquidity is stacked, and the spread is the gap between the best bid and best ask, which is the immediate cost of a market order. A wide spread with thin depth means high trading cost, while a tight spread with deep book means a liquid market.",
    "title": "Order Book Depth and Spread Explained | AutoCat",
    "desc": "An order book depth chart shows cumulative bids and asks, with the shape revealing where liquidity is stacked, and the spread is the gap between the best bid and best ask, which is the immediate cost…",
    "keywords": "crypto chart orderbook depth spread, onchain · charts & market data, how do i read an order book depth chart and spread",
    "lede": "Bids and asks form the order book, and the spread plus the depth around the mid price determine execution cost.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An order book depth chart shows cumulative bids and asks, with the shape revealing where liquidity is stacked, and the spread is the gap between the best bid and best ask, which is the immediate cost of a market order."
      },
      {
        "b": "Common trigger.",
        "t": "The spread widened during low liquidity hours and a market order paid the difference."
      },
      {
        "b": "What fixes it.",
        "t": "Check the spread and depth before market orders."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Bids and asks form the order book, and the spread plus the depth around the mid price determine execution cost."
        ],
        "code": {
          "lines": [
            "spread = bestAsk - bestBid",
            "depth: cumulative size at each price level",
            "// market buy fills asks from best upward"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The spread widened during low liquidity hours and a market order paid the difference.",
          "The depth chart showed a large sell wall near the ask and the price struggled there.",
          "The user sent a market order into a thin book and the fill was much worse than the mid."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the spread and depth before market orders.",
          "Use limit orders or split orders in thin books.",
          "Be aware that walls can be spoofed and disappear before the trade."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read an order book depth chart and spread?",
        "a": "An order book depth chart shows cumulative bids and asks, with the shape revealing where liquidity is stacked, and the spread is the gap between the best bid and best ask, which is the immediate cost of a market order. A wide spread with thin depth means high trading cost, while a tight spread with deep book means a liquid market."
      },
      {
        "q": "Can order book walls be fake?",
        "a": "Walls can be placed and cancelled to influence perception, so do not treat them as guaranteed support."
      },
      {
        "q": "What is the mid price?",
        "a": "It is the average of the best bid price and the best ask price in the book."
      },
      {
        "q": "Is a tight spread always good?",
        "a": "It lowers immediate cost, but depth matters for larger orders."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      },
      {
        "h": "/qa/crypto-dominance-excluding-stablecoins.html",
        "t": "Why do analysts sometimes exclude stablecoins from dominance calculations?",
        "d": "Including stablecoins in total crypto market cap can distort dominance: a big stablecoin inflow raises the denominator and lowers BTC/ETH…"
      }
    ]
  },
  {
    "slug": "crypto-chart-liquidation-price-leverage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do liquidation price levels relate to leverage?",
    "shortQ": "Higher leverage means less margin, so the liquidation price sits closer to the entry price: a rough rule is that price only needs to move about one over the leverage against you (minus maintenance margin) to liquidate. Chart tools often show clusters of estimated liquidation levels per leverage bucket, and those levels attract liquidity because they trigger forced orders.",
    "title": "Liquidation Price and Leverage | AutoCat",
    "desc": "Higher leverage means less margin, so the liquidation price sits closer to the entry price: a rough rule is that price only needs to move about one over the leverage against you (minus maintenance…",
    "keywords": "crypto chart liquidation price leverage, onchain · charts & market data, how do liquidation price levels relate to leverage",
    "lede": "Leverage sets the distance from entry to liquidation, which is why higher-leverage positions cluster closer to the current price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Higher leverage means less margin, so the liquidation price sits closer to the entry price: a rough rule is that price only needs to move about one over the leverage against you (minus maintenance margin) to liquidate."
      },
      {
        "b": "Most common cause.",
        "t": "A 2 percent move liquidated a 50x long position."
      },
      {
        "b": "The fix.",
        "t": "Choose leverage based on the adverse move you can survive."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Leverage sets the distance from entry to liquidation, which is why higher-leverage positions cluster closer to the current price."
        ],
        "code": {
          "lines": [
            "approx adverse move to liquidation ~ 1 / leverage - mm",
            "20x -> ~5% (less with fees/mm); 100x -> ~1%",
            "// clusters = estimated liquidation price by leverage bucket"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 2 percent move liquidated a 50x long position.",
          "The liquidation ladder showed many positions liquidated within a few percent of the price.",
          "The user's liquidation price was closer than the simple formula because of fees and maintenance margin."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Choose leverage based on the adverse move you can survive.",
          "Check the exchange's liquidation calculator, which includes fees and maintenance margin.",
          "Keep the liquidation price away from obvious cluster levels."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do liquidation price levels relate to leverage?",
        "a": "Higher leverage means less margin, so the liquidation price sits closer to the entry price: a rough rule is that price only needs to move about one over the leverage against you (minus maintenance margin) to liquidate. Chart tools often show clusters of estimated liquidation levels per leverage bucket, and those levels attract liquidity because they trigger forced orders."
      },
      {
        "q": "Is the 1 over leverage rule exact?",
        "a": "It is approximate; fees, funding and maintenance margin move the real liquidation price closer."
      },
      {
        "q": "Does margin mode change the liquidation price?",
        "a": "Yes, isolated and cross margin adjust how much margin backs the position."
      },
      {
        "q": "Why do liquidations cluster?",
        "a": "Positions opened at similar prices with similar leverage have liquidation prices near each other."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      },
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      }
    ]
  },
  {
    "slug": "crypto-chart-long-wick-thin-liquidity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "Why do crypto charts show long wicks?",
    "shortQ": "A long wick forms when price trades at an extreme within a candle and then returns, which happens often in crypto because thin order books, liquidation cascades, stop hunts and exchange-specific spikes can push price briefly. On low-liquidity pairs a single market order can create a large wick, so compare candles across several exchanges and use the mark price for execution context.",
    "title": "Why Crypto Charts Show Long Wicks | AutoCat",
    "desc": "A long wick forms when price trades at an extreme within a candle and then returns, which happens often in crypto because thin order books, liquidation cascades, stop hunts and exchange-specific…",
    "keywords": "crypto chart long wick thin, onchain · charts & market data, why do crypto charts show long wicks",
    "lede": "A wick records the highest or lowest trade in the candle period, so one thin trade or a forced liquidation can leave a long wick.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A long wick forms when price trades at an extreme within a candle and then returns, which happens often in crypto because thin order books, liquidation cascades, stop hunts and exchange-specific spikes can push price briefly."
      },
      {
        "b": "Why it happens.",
        "t": "A thin DEX pool printed a huge wick on one trade and the price returned."
      },
      {
        "b": "What to do.",
        "t": "Compare candles across exchanges before acting on an extreme wick."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "A wick records the highest or lowest trade in the candle period, so one thin trade or a forced liquidation can leave a long wick."
        ],
        "code": {
          "lines": [
            "wick = extreme price - body close/open",
            "// causes: thin book, liquidations, stop hunt, exchange spike",
            "// compare across exchanges; mark price smooths wicks"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A thin DEX pool printed a huge wick on one trade and the price returned.",
          "A liquidation cascade pushed price through stops and left a long wick.",
          "The wick only appeared on one exchange's chart and not on others."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare candles across exchanges before acting on an extreme wick.",
          "Use mark price or an index for liquidation context rather than one exchange's last price.",
          "Avoid market orders in thin books where a wick can trigger your stops."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do crypto charts show long wicks?",
        "a": "A long wick forms when price trades at an extreme within a candle and then returns, which happens often in crypto because thin order books, liquidation cascades, stop hunts and exchange-specific spikes can push price briefly. On low-liquidity pairs a single market order can create a large wick, so compare candles across several exchanges and use the mark price for execution context."
      },
      {
        "q": "Can a wick be fake?",
        "a": "It reflects an actual trade; on a thin venue one trade can print an extreme price."
      },
      {
        "q": "Does a wick always fill?",
        "a": "It prints on the chart, but your order may not have filled there if liquidity was thin."
      },
      {
        "q": "Why do stop hunts happen?",
        "a": "Traders push price toward clustered stops to trigger forced orders."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/crypto-dominance-altseason-indicator.html",
        "t": "What are the signs of an altseason and how is it measured?",
        "d": "An altseason is a period when altcoins outperform Bitcoin significantly. Common indicators: BTC dominance falling sharply, the 'Altcoin…"
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      }
    ]
  },
  {
    "slug": "crypto-chart-daily-candle-close-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "Why do daily crypto candles close at a different time than I expect?",
    "shortQ": "Crypto trades 24/7, so a daily candle's close time is a convention chosen by the exchange or chart, with many centralized exchanges using 00:00 UTC and chart platforms letting you set the time zone. Different platforms and exchanges can therefore show different daily candles and indicators, which matters when comparing signals across tools.",
    "title": "Daily Candle Close Time in Crypto | AutoCat",
    "desc": "Crypto trades 24/7, so a daily candle's close time is a convention chosen by the exchange or chart, with many centralized exchanges using 00:00 UTC and chart platforms letting you set the time zone.",
    "keywords": "crypto chart daily candle close, onchain · charts & market data, why do daily crypto candles close at a different time than i expect",
    "lede": "There is no market close in crypto, so the daily boundary is set by the exchange or chart time zone rather than a trading session.",
    "short": [
      {
        "b": "In short.",
        "t": "Crypto trades 24/7, so a daily candle's close time is a convention chosen by the exchange or chart, with many centralized exchanges using 00:00 UTC and chart platforms letting you set the time zone."
      },
      {
        "b": "Usual trigger.",
        "t": "The exchange's daily candle closed at UTC midnight while the user expected local midnight."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the chart's time zone setting and the exchange's candle close."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "There is no market close in crypto, so the daily boundary is set by the exchange or chart time zone rather than a trading session."
        ],
        "code": {
          "lines": [
            "// default daily close",
            "Binance / many exchanges: 00:00 UTC",
            "TradingView: configurable time zone",
            "// compare with the same time zone settings"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The exchange's daily candle closed at UTC midnight while the user expected local midnight.",
          "Two platforms showed different daily candles because their time zones differed.",
          "The indicator signal appeared on one chart and not on the other."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the chart's time zone setting and the exchange's candle close.",
          "Use consistent time zones when comparing signals across platforms.",
          "Remember crypto has no session close, so daily candles are a convention."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do daily crypto candles close at a different time than I expect?",
        "a": "Crypto trades 24/7, so a daily candle's close time is a convention chosen by the exchange or chart, with many centralized exchanges using 00:00 UTC and chart platforms letting you set the time zone. Different platforms and exchanges can therefore show different daily candles and indicators, which matters when comparing signals across tools."
      },
      {
        "q": "Why does my daily candle differ from the exchange?",
        "a": "The chart time zone may not match the exchange's default UTC close."
      },
      {
        "q": "Which close do indicators use?",
        "a": "They use the candles on the chart, so the time zone setting changes them."
      },
      {
        "q": "Does a DEX have daily candles?",
        "a": "Chart tools build them from the same UTC or configured time zone."
      }
    ],
    "links": [
      {
        "h": "/dev/fdv-calculator.html",
        "t": "FDV calculator",
        "d": "Work out fully diluted value from price and supply."
      },
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      },
      {
        "h": "/qa/solana-dexscreener-token-info-update-paid.html",
        "t": "Why does DexScreener ask me to pay to update my token's info or socials?",
        "d": "DexScreener indexes pairs from on-chain DEX activity for free; the paid update button is for reviewing and displaying a curated token…"
      }
    ]
  },
  {
    "slug": "crypto-chart-indicator-repaint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What does 'repaint' mean for a chart indicator?",
    "shortQ": "An indicator repaints when it can change its past signals as new price data arrives, which happens with indicators that use the current unclosed bar, future references or certain zigzag-style scripts. Repainting makes a backtest look better than live trading, so check whether the indicator signals only on bar close and use closed-bar calculations for signals.",
    "title": "Indicator Repaint: What It Means | AutoCat",
    "desc": "An indicator repaints when it can change its past signals as new price data arrives, which happens with indicators that use the current unclosed bar, future references or certain zigzag-style scripts.",
    "keywords": "crypto chart indicator repaint, onchain · charts & market data, what does 'repaint' mean for a chart indicator",
    "lede": "Repainting is a signal changing after the fact, which makes a script look predictive when it was only reacting to later data.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An indicator repaints when it can change its past signals as new price data arrives, which happens with indicators that use the current unclosed bar, future references or certain zigzag-style scripts."
      },
      {
        "b": "Common trigger.",
        "t": "The indicator showed a perfect entry in backtest but the live signal came late."
      },
      {
        "b": "What fixes it.",
        "t": "Use indicators that evaluate on closed bars for signal logic."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Repainting is a signal changing after the fact, which makes a script look predictive when it was only reacting to later data."
        ],
        "code": {
          "lines": [
            "// repaint causes",
            "using the live bar close, zigzag pivots, future functions",
            "// fix: evaluate only on closed bars"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The indicator showed a perfect entry in backtest but the live signal came late.",
          "The zigzag script drew a pivot that moved as new highs formed.",
          "The strategy used bar close values only and signals did not change."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use indicators that evaluate on closed bars for signal logic.",
          "Test a strategy on live data rather than only on backtest with repainting.",
          "Read the indicator source or settings for real-time bar usage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does 'repaint' mean for a chart indicator?",
        "a": "An indicator repaints when it can change its past signals as new price data arrives, which happens with indicators that use the current unclosed bar, future references or certain zigzag-style scripts. Repainting makes a backtest look better than live trading, so check whether the indicator signals only on bar close and use closed-bar calculations for signals."
      },
      {
        "q": "Do common indicators repaint?",
        "a": "Many standard indicators do not when evaluated on closed bars, but some do on the live bar."
      },
      {
        "q": "How do I test for repainting?",
        "a": "Note a signal on a live chart and check later whether it stayed or moved."
      },
      {
        "q": "Is repainting always bad?",
        "a": "It is not useful for signals; it can be acceptable for visual smoothing."
      }
    ],
    "links": [
      {
        "h": "/glossary/whale-netflow.html",
        "t": "Whale netflow",
        "d": "Following large stake and token movements."
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      },
      {
        "h": "/qa/solana-price-impact-vs-slippage-difference.html",
        "t": "What is the difference between price impact and slippage?",
        "d": "Price impact is the price change your own order causes in the pool, determined by pool depth and trade size; it is fixed once the pool…"
      }
    ]
  },
  {
    "slug": "crypto-chart-api-candle-pagination",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "How do I paginate candle data from an exchange API?",
    "shortQ": "Exchange candle endpoints return a limited number of candles per request, such as a few hundred to a thousand, and you page backwards using the oldest timestamp as the end time for the next request until you cover the desired history. Respect the rate limits and weight costs per request, and be aware that very old data or delisted pairs may be missing.",
    "title": "Paginating Exchange Candle Data | AutoCat",
    "desc": "Exchange candle endpoints return a limited number of candles per request, such as a few hundred to a thousand, and you page backwards using the oldest timestamp as the end time for the next request…",
    "keywords": "crypto chart api candle pagination, onchain · charts & market data, how do i paginate candle data from an exchange api",
    "lede": "Candle APIs return a window of history per call, so a backfill loops with an end-time cursor and sleeps between requests.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchange candle endpoints return a limited number of candles per request, such as a few hundred to a thousand, and you page backwards using the oldest timestamp as the end time for the next request until you cover the desired history."
      },
      {
        "b": "Most common cause.",
        "t": "The backfill requested more than the endpoint limit and got only the most recent candles."
      },
      {
        "b": "The fix.",
        "t": "Use the oldest returned candle's timestamp as the next end cursor."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Candle APIs return a window of history per call, so a backfill loops with an end-time cursor and sleeps between requests."
        ],
        "code": {
          "lines": [
            "// loop backfill",
            "let end = now;",
            "while (end > start) { candles = getKlines(symbol, interval, limit, end); end = candles[0].openTime - 1; }"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The backfill requested more than the endpoint limit and got only the most recent candles.",
          "The loop used the same end time and fetched duplicates.",
          "The script hit the rate limit and needed a delay between calls."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the oldest returned candle's timestamp as the next end cursor.",
          "Add delays and respect the endpoint's weight and rate limits.",
          "Check for gaps and duplicates in the assembled history."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I paginate candle data from an exchange API?",
        "a": "Exchange candle endpoints return a limited number of candles per request, such as a few hundred to a thousand, and you page backwards using the oldest timestamp as the end time for the next request until you cover the desired history. Respect the rate limits and weight costs per request, and be aware that very old data or delisted pairs may be missing."
      },
      {
        "q": "What is the per-request limit?",
        "a": "It varies by exchange, commonly between a few hundred and a thousand candles."
      },
      {
        "q": "Can I get tick or trade data?",
        "a": "Some exchanges offer trade endpoints for finer data, also paginated by time or id."
      },
      {
        "q": "Why is old data missing?",
        "a": "Exchanges may prune history or delisted pairs may not return candles."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-dominance-stablecoin-dominance-meaning.html",
        "t": "What does stablecoin dominance mean for the crypto market?",
        "d": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to…"
      },
      {
        "h": "/qa/solana-volume-vs-liquidity-ratio-token.html",
        "t": "How can a Solana token show huge volume with a tiny pool, and what does that mean?",
        "d": "Volume counts trades while liquidity is the money in the pool; a token can trade many times its pool depth in a day through churn, bots or…"
      }
    ]
  },
  {
    "slug": "crypto-chart-stablecoin-netflow",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Charts & Market Data",
    "question": "What does stablecoin netflow on an exchange chart mean?",
    "shortQ": "Stablecoin netflow measures the difference between stablecoin deposits to exchanges and withdrawals, so positive netflow suggests stablecoins are moving onto exchanges where they can be used to buy crypto, while negative netflow suggests they are leaving. It is a context signal for buying power, not a direct prediction, since stablecoins on an exchange can also be used as collateral or for withdrawals.",
    "title": "Stablecoin Exchange Netflow Explained | AutoCat",
    "desc": "Stablecoin netflow measures the difference between stablecoin deposits to exchanges and withdrawals, so positive netflow suggests stablecoins are moving onto exchanges where they can be used to buy…",
    "keywords": "crypto chart stablecoin netflow, onchain · charts & market data, what does stablecoin netflow on an exchange chart mean",
    "lede": "The netflow is deposits minus withdrawals of stablecoins at exchange wallets, a proxy for ready-to-buy capital on exchanges.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Stablecoin netflow measures the difference between stablecoin deposits to exchanges and withdrawals, so positive netflow suggests stablecoins are moving onto exchanges where they can be used to buy crypto, while negative netflow suggests they are leaving."
      },
      {
        "b": "Why it happens.",
        "t": "Large positive stablecoin netflow preceded a period of buying, though not immediately."
      },
      {
        "b": "What to do.",
        "t": "Use stablecoin netflow as a context signal for exchange buying power."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The netflow is deposits minus withdrawals of stablecoins at exchange wallets, a proxy for ready-to-buy capital on exchanges."
        ],
        "code": {
          "lines": [
            "netflow = stablecoin inflow - stablecoin outflow (exchange wallets)",
            "positive -> more buying power on exchanges",
            "negative -> stablecoins leaving exchanges"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Large positive stablecoin netflow preceded a period of buying, though not immediately.",
          "Stablecoins moved to an exchange as collateral for perp positions rather than spot buys.",
          "The chart showed outflows around a market stress event as stablecoins left exchanges."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use stablecoin netflow as a context signal for exchange buying power.",
          "Combine it with price and exchange reserves rather than trading on it alone.",
          "Check which exchanges and stablecoins the chart covers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does stablecoin netflow on an exchange chart mean?",
        "a": "Stablecoin netflow measures the difference between stablecoin deposits to exchanges and withdrawals, so positive netflow suggests stablecoins are moving onto exchanges where they can be used to buy crypto, while negative netflow suggests they are leaving. It is a context signal for buying power, not a direct prediction, since stablecoins on an exchange can also be used as collateral or for withdrawals."
      },
      {
        "q": "Is positive netflow always bullish?",
        "a": "No, the stablecoins may be used as collateral or for other operations."
      },
      {
        "q": "Where does the data come from?",
        "a": "On-chain transfers to and from exchange wallet clusters, identified by analytics providers."
      },
      {
        "q": "Does it include DEX activity?",
        "a": "Usually it tracks exchange wallets, so DEX flows may be separate."
      }
    ],
    "links": [
      {
        "h": "/glossary/market-cap-vs-fdv.html",
        "t": "Market cap vs FDV",
        "d": "Why market cap and fully diluted value can differ by multiples."
      },
      {
        "h": "/qa/crypto-dominance-altseason-indicator.html",
        "t": "What are the signs of an altseason and how is it measured?",
        "d": "An altseason is a period when altcoins outperform Bitcoin significantly. Common indicators: BTC dominance falling sharply, the 'Altcoin…"
      },
      {
        "h": "/qa/crypto-dominance-eth-btc-ratio.html",
        "t": "What does the ETH/BTC ratio tell me about the market?",
        "d": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on…"
      }
    ]
  },
  {
    "slug": "crypto-tax-average-cost-vs-fifo",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Average cost vs FIFO: which cost basis method does a tax tool use?",
    "shortQ": "Average cost pools all units of an asset at one average price, so each sale's gain is the price minus the pool average, while FIFO sells the oldest lots first and LIFO the newest, which changes the gain depending on price history. Tax tools offer one or several methods and your jurisdiction may require a specific method or allow an election, so check the rule before choosing.",
    "title": "Average Cost vs FIFO Cost Basis Methods | AutoCat",
    "desc": "Average cost pools all units of an asset at one average price, so each sale's gain is the price minus the pool average, while FIFO sells the oldest lots first and LIFO the newest, which changes the…",
    "keywords": "crypto tax average cost vs, portfolio · pnl & tax, average cost vs fifo: which cost basis method does a tax tool use",
    "lede": "The cost basis method decides which purchase lots a sale is matched against, so the same trades can produce different taxable gains under each method.",
    "short": [
      {
        "b": "In short.",
        "t": "Average cost pools all units of an asset at one average price, so each sale's gain is the price minus the pool average, while FIFO sells the oldest lots first and LIFO the newest, which changes the gain depending on price history."
      },
      {
        "b": "Usual trigger.",
        "t": "The tool defaulted to FIFO and the user's jurisdiction required average cost."
      },
      {
        "b": "How to resolve it.",
        "t": "Check your jurisdiction's allowed cost basis methods before choosing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The cost basis method decides which purchase lots a sale is matched against, so the same trades can produce different taxable gains under each method."
        ],
        "code": {
          "lines": [
            "average cost: gain = sellPrice - poolAvgCost",
            "FIFO: gain = sellPrice - oldestLotCost",
            "LIFO: gain = sellPrice - newestLotCost"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tool defaulted to FIFO and the user's jurisdiction required average cost.",
          "Switching methods changed the reported gain sharply in a year with big price swings.",
          "The taxpayer elected a method without documenting the choice."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check your jurisdiction's allowed cost basis methods before choosing.",
          "Keep the method consistent across years for the same assets.",
          "Run a comparison report under each method to see the tax impact."
        ]
      }
    ],
    "faq": [
      {
        "q": "Average cost vs FIFO: which cost basis method does a tax tool use?",
        "a": "Average cost pools all units of an asset at one average price, so each sale's gain is the price minus the pool average, while FIFO sells the oldest lots first and LIFO the newest, which changes the gain depending on price history. Tax tools offer one or several methods and your jurisdiction may require a specific method or allow an election, so check the rule before choosing."
      },
      {
        "q": "Which method gives the lowest tax?",
        "a": "It depends on the price history; LIFO may reduce gains in rising markets but rules vary by country."
      },
      {
        "q": "Can I switch methods every year?",
        "a": "Many jurisdictions restrict switching once elected or require consistency."
      },
      {
        "q": "Does the tool choose for me?",
        "a": "Tools set a default; you should select the method allowed in your tax return."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-us-crypto-ira-prohibited.html",
        "t": "Can I hold crypto in an IRA, and which transactions are prohibited?",
        "d": "Yes, cryptocurrency can be held in a self-directed IRA through a qualified custodian, but the IRA must own it in custody and you cannot use…"
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "How do I record a cross-chain bridge transfer for taxes?",
        "d": "Record the source-chain transaction and the destination-chain transaction and link them as one transfer. If the bridge moves the same asset…"
      }
    ]
  },
  {
    "slug": "crypto-tax-lifo-allowed",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Can I use LIFO cost basis for crypto taxes?",
    "shortQ": "Whether LIFO is allowed depends on the jurisdiction: some tax authorities permit specific identification including LIFO for crypto, while others require FIFO or average cost for certain asset classes. Before using LIFO in a tax tool, confirm the rule for your country and document how lots were chosen, because the method can be challenged without records.",
    "title": "Is LIFO Allowed for Crypto Taxes? | AutoCat",
    "desc": "Whether LIFO is allowed depends on the jurisdiction: some tax authorities permit specific identification including LIFO for crypto, while others require FIFO or average cost for certain asset classes.",
    "keywords": "crypto tax lifo allowed, portfolio · pnl & tax, can i use lifo cost basis for crypto taxes",
    "lede": "LIFO is a lot-selection rule and its availability is a legal question per jurisdiction rather than a feature of the software.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Whether LIFO is allowed depends on the jurisdiction: some tax authorities permit specific identification including LIFO for crypto, while others require FIFO or average cost for certain asset classes."
      },
      {
        "b": "Common trigger.",
        "t": "The tax tool supported LIFO but the user's jurisdiction did not allow it for crypto."
      },
      {
        "b": "What fixes it.",
        "t": "Verify whether LIFO is allowed in your jurisdiction before using it."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "LIFO is a lot-selection rule and its availability is a legal question per jurisdiction rather than a feature of the software."
        ],
        "code": {
          "lines": [
            "LIFO: sell newest lots first",
            "// check local rule: allowed / requires specific ID / not allowed",
            "// document lot selection if using specific ID"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tax tool supported LIFO but the user's jurisdiction did not allow it for crypto.",
          "LIFO was allowed with specific identification and the user kept lot records.",
          "The return used LIFO without any documentation of the lot choices."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Verify whether LIFO is allowed in your jurisdiction before using it.",
          "Document lot selection if the rule requires specific identification.",
          "Ask a tax professional for large or complex portfolios."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I use LIFO cost basis for crypto taxes?",
        "a": "Whether LIFO is allowed depends on the jurisdiction: some tax authorities permit specific identification including LIFO for crypto, while others require FIFO or average cost for certain asset classes. Before using LIFO in a tax tool, confirm the rule for your country and document how lots were chosen, because the method can be challenged without records."
      },
      {
        "q": "Does the IRS allow specific identification?",
        "a": "U.S. rules generally allow specific identification with adequate records, and brokerage settings must be documented."
      },
      {
        "q": "Does Korea allow LIFO for crypto?",
        "a": "Korea's crypto tax rules use a total-average-cost style method, so check the current law."
      },
      {
        "q": "Can I use different methods for different assets?",
        "a": "Some jurisdictions allow it by asset class; others require one method."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-portugal-28-percent-holding.html",
        "t": "How does Portugal tax crypto gains after 2023?",
        "d": "Portugal started taxing crypto capital gains for individuals in 2023 at 28 percent on gains from assets held less than 365 days, with an…"
      },
      {
        "h": "/qa/crypto-tax-us-theft-loss-deduction.html",
        "t": "Can I deduct crypto lost to a scam or hack in the US?",
        "d": "Usually not as a personal casualty or theft loss. The 2017 tax law suspended personal casualty and theft loss deductions except for losses…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-pnl-futures-unrealized",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How is unrealized PnL on a futures position reported differently from a spot holding?",
    "shortQ": "A futures position's unrealized PnL is settled into margin continuously in the form of variation margin or funding, and many venues mark it to market daily or on close, while a spot holding stays unrealized until sold. Tax treatment follows the contract's rules: some jurisdictions tax settled variation margin as realized, while spot unrealized gains are not taxed until disposal.",
    "title": "Futures Unrealized PnL vs Spot Holdings | AutoCat",
    "desc": "A futures position's unrealized PnL is settled into margin continuously in the form of variation margin or funding, and many venues mark it to market daily or on close, while a spot holding stays…",
    "keywords": "crypto portfolio pnl futures unrealized, portfolio · pnl & tax, how is unrealized pnl on a futures position reported differently from a spot holding",
    "lede": "Futures PnL moves through margin and may be treated as realized as it settles, whereas spot unrealized PnL only becomes taxable on sale.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A futures position's unrealized PnL is settled into margin continuously in the form of variation margin or funding, and many venues mark it to market daily or on close, while a spot holding stays unrealized until sold."
      },
      {
        "b": "Most common cause.",
        "t": "The venue settled a futures position daily and the gains were reported as realized."
      },
      {
        "b": "The fix.",
        "t": "Keep futures PnL separate from spot PnL in your tracking."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Futures PnL moves through margin and may be treated as realized as it settles, whereas spot unrealized PnL only becomes taxable on sale."
        ],
        "code": {
          "lines": [
            "futures: daily settlement / variation margin -> may be realized",
            "spot: unrealized until sold",
            "// check local treatment of derivatives settlement"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The venue settled a futures position daily and the gains were reported as realized.",
          "A spot holding showed unrealized gains that were not taxable until sale.",
          "The user mixed futures and spot PnL in one report and the tax classification was wrong."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep futures PnL separate from spot PnL in your tracking.",
          "Check whether your jurisdiction treats settled derivatives PnL as realized.",
          "Use the exchange's futures statement for realized amounts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is unrealized PnL on a futures position reported differently from a spot holding?",
        "a": "A futures position's unrealized PnL is settled into margin continuously in the form of variation margin or funding, and many venues mark it to market daily or on close, while a spot holding stays unrealized until sold. Tax treatment follows the contract's rules: some jurisdictions tax settled variation margin as realized, while spot unrealized gains are not taxed until disposal."
      },
      {
        "q": "Is a futures position taxed before I close it?",
        "a": "Some jurisdictions treat settled variation margin as realized; others wait until close."
      },
      {
        "q": "Does spot unrealized PnL appear on tax reports?",
        "a": "Usually not: tax reports include only realized disposals, not paper gains or losses."
      },
      {
        "q": "Is funding part of PnL?",
        "a": "Yes, funding payments are included in the position's profit and loss alongside price moves."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-portfolio-lost-wallet-funds.html",
        "t": "What happens tax-wise when crypto is lost in an inaccessible wallet?",
        "d": "Losing access to a wallet through a forgotten seed phrase, lost device or corrupted file does not by itself create a deductible tax loss in…"
      },
      {
        "h": "/qa/crypto-tax-korea-inheritance-crypto-procedure.html",
        "t": "How is crypto inherited in Korea, and what does the family need?",
        "d": "Virtual assets are included in the deceased's estate for Korean inheritance tax at market value on the valuation date, and heirs must file…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-pnl-price-source-discrepancy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Why does my PnL differ between portfolio tools?",
    "shortQ": "Portfolio tools differ in price sources, time zones, fee handling, cost basis methods and how they treat transfers, staking rewards and airdrops, so the same wallet can show different PnL figures. To compare, check the cost basis method, the price source for each asset and whether unreconciled transfers are included, and align those settings before trusting one number.",
    "title": "Why PnL Differs Between Tools | AutoCat",
    "desc": "Portfolio tools differ in price sources, time zones, fee handling, cost basis methods and how they treat transfers, staking rewards and airdrops, so the same wallet can show different PnL figures.",
    "keywords": "crypto portfolio pnl price source, portfolio · pnl & tax, why does my pnl differ between portfolio tools",
    "lede": "PnL is a derived number built from prices and rules, so different inputs and methods produce different results from the same trades.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Portfolio tools differ in price sources, time zones, fee handling, cost basis methods and how they treat transfers, staking rewards and airdrops, so the same wallet can show different PnL figures."
      },
      {
        "b": "Why it happens.",
        "t": "One tool used CoinGecko prices and another used exchange prices, and the unrealized PnL differed."
      },
      {
        "b": "What to do.",
        "t": "Compare the cost basis method, price sources and fee handling across tools."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "PnL is a derived number built from prices and rules, so different inputs and methods produce different results from the same trades."
        ],
        "code": {
          "lines": [
            "// inputs that change PnL",
            "price source, cost basis method, fee handling, transfer labeling",
            "// compare settings, not only the totals"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "One tool used CoinGecko prices and another used exchange prices, and the unrealized PnL differed.",
          "A tool did not label internal transfers and counted them as gains or losses.",
          "The cost basis method differed between the tools and the realized PnL gap was large."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare the cost basis method, price sources and fee handling across tools.",
          "Label internal transfers as transfers rather than trades.",
          "Use one tool as the source of truth for tax reporting and reconcile differences."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my PnL differ between portfolio tools?",
        "a": "Portfolio tools differ in price sources, time zones, fee handling, cost basis methods and how they treat transfers, staking rewards and airdrops, so the same wallet can show different PnL figures. To compare, check the cost basis method, the price source for each asset and whether unreconciled transfers are included, and align those settings before trusting one number."
      },
      {
        "q": "Which tool is right?",
        "a": "The one whose method matches your tax rules and records; tools are calculators, not authorities."
      },
      {
        "q": "Why does a transfer show as a gain?",
        "a": "The tool treated it as a disposal because it was not labeled as your own transfer."
      },
      {
        "q": "Does gas matter?",
        "a": "Gas fees are part of cost or an expense depending on the jurisdiction."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-tax-korea-futures-derivatives-tax.html",
        "t": "How are crypto futures gains taxed in Korea?",
        "d": "It depends on the product and platform. Korean tax law already has separate rules for derivatives gains in some markets, while crypto…"
      },
      {
        "h": "/qa/crypto-tax-us-defi-lending-interest-tax.html",
        "t": "Is DeFi lending interest taxable in the US?",
        "d": "Yes, interest and yield earned from lending crypto, including through DeFi protocols, is generally ordinary income when received or made…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-rebasing-token-cost-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How are rebasing token balances handled in cost basis?",
    "shortQ": "A rebasing token like stETH changes your token balance daily as rewards accrue, and tax tools usually treat the increase as staking income with a cost basis equal to the value when received, while the original tokens keep their purchase cost. The new units are not free purchases; they are rewards, so they carry a new basis and a taxable event in many jurisdictions.",
    "title": "Rebasing Tokens: Cost Basis and Rewards | AutoCat",
    "desc": "A rebasing token like stETH changes your token balance daily as rewards accrue, and tax tools usually treat the increase as staking income with a cost basis equal to the value when received, while…",
    "keywords": "crypto portfolio rebasing token cost, portfolio · pnl & tax, how are rebasing token balances handled in cost basis",
    "lede": "Rebasing changes the unit count, and the added units are rewards with their own cost basis and possible income recognition.",
    "short": [
      {
        "b": "In short.",
        "t": "A rebasing token like stETH changes your token balance daily as rewards accrue, and tax tools usually treat the increase as staking income with a cost basis equal to the value when received, while the original tokens keep their purchase cost."
      },
      {
        "b": "Usual trigger.",
        "t": "The tool treated the rebasing increase as a new purchase with zero cost."
      },
      {
        "b": "How to resolve it.",
        "t": "Record each rebase increase as a reward with its value at receipt."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Rebasing changes the unit count, and the added units are rewards with their own cost basis and possible income recognition."
        ],
        "code": {
          "lines": [
            "// stETH rebase daily",
            "original units: cost basis = purchase price",
            "new units (rewards): income at receipt price -> cost basis = that value",
            "// wrapped wstETH: no rebase, rate grows instead"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tool treated the rebasing increase as a new purchase with zero cost.",
          "The user held wstETH and there was no rebasing; the gain was in the exchange rate.",
          "The rebase rewards were recognized as income with their value as cost basis."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record each rebase increase as a reward with its value at receipt.",
          "Use the wrapped non-rebasing version if your accounting is simpler with fixed units.",
          "Check how your tax tool handles rebasing tokens and adjust manually if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are rebasing token balances handled in cost basis?",
        "a": "A rebasing token like stETH changes your token balance daily as rewards accrue, and tax tools usually treat the increase as staking income with a cost basis equal to the value when received, while the original tokens keep their purchase cost. The new units are not free purchases; they are rewards, so they carry a new basis and a taxable event in many jurisdictions."
      },
      {
        "q": "Is the rebase a taxable event?",
        "a": "Many jurisdictions treat staking rewards as income when received, so the added units can be taxable."
      },
      {
        "q": "Does wstETH rebase?",
        "a": "No, wstETH is non-rebasing; its exchange rate to stETH grows over time."
      },
      {
        "q": "Why did my token count change without a transaction?",
        "a": "The rebase adjusts balances for all holders on each reward report."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-portfolio-lp-deposit-not-sale.html",
        "t": "Is adding liquidity to a DeFi pool a taxable sale?",
        "d": "It depends on the jurisdiction and the protocol. In the US and UK, depositing tokens into a liquidity pool and receiving LP tokens is often…"
      },
      {
        "h": "/qa/crypto-tax-korea-loss-carryforward-proposal.html",
        "t": "Can crypto losses be carried forward in Korea?",
        "d": "Under the basic virtual asset tax design, losses from virtual asset transfers do not carry forward to future years; each year is calculated…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-lp-deposit-withdraw-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How do I track cost basis for liquidity pool deposits and withdrawals?",
    "shortQ": "Adding liquidity usually means disposing of the deposited tokens and receiving LP tokens, and removing liquidity means disposing of the LP tokens for the underlying assets, so each side needs a fair market value and cost basis in a tax tracker. In practice many tools model deposits and withdrawals as swaps into and out of LP tokens, and the LP token carries the basis of what went in.",
    "title": "LP Deposit and Withdrawal Cost Basis | AutoCat",
    "desc": "Adding liquidity usually means disposing of the deposited tokens and receiving LP tokens, and removing liquidity means disposing of the LP tokens for the underlying assets, so each side needs a fair…",
    "keywords": "crypto portfolio lp deposit withdraw, portfolio · pnl & tax, how do i track cost basis for liquidity pool deposits and withdrawals",
    "lede": "LP positions are treated as exchanging the tokens for LP tokens and back, so the basis has to be carried through both movements.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Adding liquidity usually means disposing of the deposited tokens and receiving LP tokens, and removing liquidity means disposing of the LP tokens for the underlying assets, so each side needs a fair market value and cost basis in a tax tracker."
      },
      {
        "b": "Common trigger.",
        "t": "The tool showed no tax event for adding liquidity, but the tax authority treats it as a disposal."
      },
      {
        "b": "What fixes it.",
        "t": "Record the fair market value of tokens deposited and the LP token received."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "LP positions are treated as exchanging the tokens for LP tokens and back, so the basis has to be carried through both movements."
        ],
        "code": {
          "lines": [
            "deposit: tokenA + tokenB -> LP token (FMV at deposit)",
            "withdraw: LP token -> tokenA + tokenB (FMV at withdrawal)",
            "// fees earned add to basis or income depending on treatment"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tool showed no tax event for adding liquidity, but the tax authority treats it as a disposal.",
          "The LP token basis was set to zero and the eventual withdrawal showed an inflated gain.",
          "Fees earned in the pool were not recorded separately."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record the fair market value of tokens deposited and the LP token received.",
          "Track fees earned separately from the LP token value.",
          "Use a tax tool that supports LP token modeling or add manual entries."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I track cost basis for liquidity pool deposits and withdrawals?",
        "a": "Adding liquidity usually means disposing of the deposited tokens and receiving LP tokens, and removing liquidity means disposing of the LP tokens for the underlying assets, so each side needs a fair market value and cost basis in a tax tracker. In practice many tools model deposits and withdrawals as swaps into and out of LP tokens, and the LP token carries the basis of what went in."
      },
      {
        "q": "Are LP deposits taxable?",
        "a": "In many jurisdictions adding liquidity is a disposal for tax purposes; consult local rules."
      },
      {
        "q": "How is the LP token basis calculated?",
        "a": "It is usually the combined fair market value of the deposited assets plus gas and fees."
      },
      {
        "q": "Are impermanent losses deductible?",
        "a": "The loss is realized when you withdraw at a lower value, not when prices move."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-tax-korea-gift-to-family-tax.html",
        "t": "If I send crypto to family in Korea, is it a gift subject to gift tax?",
        "d": "Yes, transferring virtual assets to family, a spouse or others without receiving equivalent value in return is generally a gift under…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-basis-gaps.html",
        "t": "Why is my 1099-DA basis blank or wrong, and what do I do?",
        "d": "A blank or wrong 1099-DA basis usually means the asset was noncovered or the broker did not receive cost basis data: for example coins…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-claim-rewards-tax",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How are claimed farming rewards recorded in a portfolio tracker?",
    "shortQ": "Claimed rewards are usually recorded as income at the fair market value when claimed, which becomes the cost basis of the reward tokens for later sales; if the rewards are a different token from the deposit, that token has its own basis and holding period. Some trackers treat the claim as income and others as a cost adjustment, so check the method and stay consistent.",
    "title": "Claimed Farming Rewards: Tax and Basis | AutoCat",
    "desc": "Claimed rewards are usually recorded as income at the fair market value when claimed, which becomes the cost basis of the reward tokens for later sales; if the rewards are a different token from the…",
    "keywords": "crypto portfolio claim rewards tax, portfolio · pnl & tax, how are claimed farming rewards recorded in a portfolio tracker",
    "lede": "A reward claim creates income in most tax systems, and the received tokens carry a basis equal to their value at the claim.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Claimed rewards are usually recorded as income at the fair market value when claimed, which becomes the cost basis of the reward tokens for later sales; if the rewards are a different token from the deposit, that token has its own basis and holding period."
      },
      {
        "b": "Most common cause.",
        "t": "The tool recorded the claim as a zero-basis airdrop and the later sale showed a full gain."
      },
      {
        "b": "The fix.",
        "t": "Record the reward's value at claim time as income and cost basis."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A reward claim creates income in most tax systems, and the received tokens carry a basis equal to their value at the claim."
        ],
        "code": {
          "lines": [
            "claim 100 REWARD at $2 -> income $200, basis $2/token",
            "later sell at $3 -> gain $1/token",
            "// check: claim time price source"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tool recorded the claim as a zero-basis airdrop and the later sale showed a full gain.",
          "The claim was recognized as income with basis at the claim-time price.",
          "Rewards in a different token were conflated with the deposited asset."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record the reward's value at claim time as income and cost basis.",
          "Keep the claim transaction timestamp for the price source.",
          "Set your tracking tool to treat claims as income rather than zero-basis airdrops."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are claimed farming rewards recorded in a portfolio tracker?",
        "a": "Claimed rewards are usually recorded as income at the fair market value when claimed, which becomes the cost basis of the reward tokens for later sales; if the rewards are a different token from the deposit, that token has its own basis and holding period. Some trackers treat the claim as income and others as a cost adjustment, so check the method and stay consistent."
      },
      {
        "q": "Is a claim a taxable event?",
        "a": "In many jurisdictions yes, as ordinary income at the value when received."
      },
      {
        "q": "What is the holding period of rewards?",
        "a": "It usually starts at the claim date for the reward tokens, not at the deposit date."
      },
      {
        "q": "Do different reward tokens matter?",
        "a": "Yes, each reward token has its own value and cost basis at claim."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-korea-nonresident-withholding.html",
        "t": "How is a non-resident's Korean crypto gain withheld?",
        "d": "For Korean-source virtual asset income paid to a non-resident, the Korean payer generally withholds income tax at source at 20 percent…"
      },
      {
        "h": "/qa/crypto-tax-us-mining-income-self-employment.html",
        "t": "How is mining income taxed in the US, including self-employment tax?",
        "d": "Mining cryptocurrency is generally treated as producing income at the fair market value of the coins when received, and that value becomes…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-own-transfer-false-gain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Why does a transfer between my own wallets show as a gain or loss?",
    "shortQ": "A portfolio or tax tool shows a transfer between your own wallets as a gain when it does not recognize the destination address as yours, so it treats the transfer as a sale at the market price and the later receipt as a new purchase. Label the transaction as an internal transfer and add both wallets to the same account so the cost basis carries over without a gain.",
    "title": "Own-Wallet Transfers Showing as Gains | AutoCat",
    "desc": "A portfolio or tax tool shows a transfer between your own wallets as a gain when it does not recognize the destination address as yours, so it treats the transfer as a sale at the market price and…",
    "keywords": "crypto portfolio own transfer false, portfolio · pnl & tax, why does a transfer between my own wallets show as a gain or loss",
    "lede": "The tool needs to know both sides belong to you; without that link it treats the outbound transfer as a disposal.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A portfolio or tax tool shows a transfer between your own wallets as a gain when it does not recognize the destination address as yours, so it treats the transfer as a sale at the market price and the later receipt as a new purchase."
      },
      {
        "b": "Why it happens.",
        "t": "Two wallets were in separate accounts and the transfer between them showed a gain."
      },
      {
        "b": "What to do.",
        "t": "Add all your wallets and exchange accounts to one portfolio account."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The tool needs to know both sides belong to you; without that link it treats the outbound transfer as a disposal."
        ],
        "code": {
          "lines": [
            "// mark as internal transfer",
            "from wallet A to wallet B (both yours) -> no disposal",
            "// tools: add wallets to one account, label transfers"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Two wallets were in separate accounts and the transfer between them showed a gain.",
          "The user labeled the transfer and the gain disappeared, with basis moved to the destination.",
          "The destination address was an exchange deposit address not linked to the account."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add all your wallets and exchange accounts to one portfolio account.",
          "Label internal transfers so the basis carries over.",
          "Review the unmatched transfer report in the tax tool regularly."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a transfer between my own wallets show as a gain or loss?",
        "a": "A portfolio or tax tool shows a transfer between your own wallets as a gain when it does not recognize the destination address as yours, so it treats the transfer as a sale at the market price and the later receipt as a new purchase. Label the transaction as an internal transfer and add both wallets to the same account so the cost basis carries over without a gain."
      },
      {
        "q": "Are own-wallet transfers taxable?",
        "a": "Usually no, because there is no disposal if the same owner moves the asset between their wallets."
      },
      {
        "q": "What about exchange to own wallet?",
        "a": "It is a withdrawal, not a sale; the tool should record it as a transfer."
      },
      {
        "q": "Why did the basis reset?",
        "a": "The tool treated the destination receipt as a new buy at market price."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-crypto-tax-fifo-cost-basis-error.html",
        "t": "Why is my crypto tax cost basis wrong when I use FIFO?",
        "d": "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee…"
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-lot-selection-same-day",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How does a tax tool decide which lots were sold when I buy and sell the same day?",
    "shortQ": "When you buy and sell the same asset on the same day, the tool applies your cost basis method (FIFO, LIFO or average cost) to pick which lots the sale reduces, and the order of transactions by timestamp decides the sequence. If you want a specific lot, the jurisdiction may require specific identification, which needs records and sometimes a broker instruction at the time of sale.",
    "title": "Lot Selection for Same-Day Trades | AutoCat",
    "desc": "When you buy and sell the same asset on the same day, the tool applies your cost basis method (FIFO, LIFO or average cost) to pick which lots the sale reduces, and the order of transactions by…",
    "keywords": "crypto portfolio lot selection same, portfolio · pnl & tax, how does a tax tool decide which lots were sold when i buy and sell the same day",
    "lede": "The lot a sale is matched to is decided by the elected method or specific identification, so same-day trades can produce different gains by choice.",
    "short": [
      {
        "b": "In short.",
        "t": "When you buy and sell the same asset on the same day, the tool applies your cost basis method (FIFO, LIFO or average cost) to pick which lots the sale reduces, and the order of transactions by timestamp decides the sequence."
      },
      {
        "b": "Usual trigger.",
        "t": "The trade was matched to the oldest lot by FIFO and the gain was larger than expected."
      },
      {
        "b": "How to resolve it.",
        "t": "Check which lot the tool matched the sale to."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The lot a sale is matched to is decided by the elected method or specific identification, so same-day trades can produce different gains by choice."
        ],
        "code": {
          "lines": [
            "same day: buy at 10:00, sell at 14:00",
            "FIFO -> sale matches the oldest lot overall",
            "specific ID -> documented choice of a particular lot"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The trade was matched to the oldest lot by FIFO and the gain was larger than expected.",
          "The user wanted to select a specific lot but had no documentation.",
          "Two buys the same day at different prices gave a different gain depending on the method."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check which lot the tool matched the sale to.",
          "Use specific identification only with proper records and if local rules allow it.",
          "Order transactions by timestamp to make the sequence accurate."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a tax tool decide which lots were sold when I buy and sell the same day?",
        "a": "When you buy and sell the same asset on the same day, the tool applies your cost basis method (FIFO, LIFO or average cost) to pick which lots the sale reduces, and the order of transactions by timestamp decides the sequence. If you want a specific lot, the jurisdiction may require specific identification, which needs records and sometimes a broker instruction at the time of sale."
      },
      {
        "q": "Does the intraday order matter?",
        "a": "Yes, because a sale cannot use a lot purchased after it under most methods."
      },
      {
        "q": "Is specific identification allowed for crypto?",
        "a": "It depends on the jurisdiction and on having adequate records."
      },
      {
        "q": "What if timestamps are missing?",
        "a": "The tool may order them arbitrarily, which can distort gains."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-tax-us-gift-tax-form-709.html",
        "t": "Do I need Form 709 to gift crypto in the US?",
        "d": "You must file Form 709 if you give crypto to another person and the gift's value exceeds the annual exclusion for that year, which has been…"
      },
      {
        "h": "/qa/crypto-portfolio-realized-vs-unrealized-pnl.html",
        "t": "Why does my portfolio show unrealized gains but no tax?",
        "d": "Because unrealized gains are only paper gains: they exist while you still hold the coin and are not taxable until you sell, swap, spend or…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-nft-mint-cost-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "What is the cost basis of a self-minted NFT?",
    "shortQ": "When you mint an NFT yourself, the cost basis is usually the mint price plus gas fees, and if you later sell it the gain is the sale proceeds minus that basis. If you mint and then transfer it as a gift or to another wallet, the basis carries to the recipient depending on the jurisdiction's gift rules.",
    "title": "Self-Minted NFT Cost Basis | AutoCat",
    "desc": "When you mint an NFT yourself, the cost basis is usually the mint price plus gas fees, and if you later sell it the gain is the sale proceeds minus that basis.",
    "keywords": "crypto portfolio nft mint cost, portfolio · pnl & tax, what is the cost basis of a self-minted nft",
    "lede": "Minting is treated as an acquisition at the mint cost, so the basis is the price paid plus the gas to create the NFT.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "When you mint an NFT yourself, the cost basis is usually the mint price plus gas fees, and if you later sell it the gain is the sale proceeds minus that basis."
      },
      {
        "b": "Common trigger.",
        "t": "The user minted for free with only gas and the basis was the gas cost."
      },
      {
        "b": "What fixes it.",
        "t": "Record the mint price and gas as the NFT's cost basis."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Minting is treated as an acquisition at the mint cost, so the basis is the price paid plus the gas to create the NFT."
        ],
        "code": {
          "lines": [
            "mint price + gas = basis",
            "sale: proceeds - basis = gain",
            "gift: basis carries to recipient (depending on jurisdiction)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user minted for free with only gas and the basis was the gas cost.",
          "The NFT was sold and the gain was the sale price minus the mint price and gas.",
          "The NFT was moved to another wallet and the basis carried with the transfer."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record the mint price and gas as the NFT's cost basis.",
          "Keep the mint transaction hash and the price paid.",
          "Check gift and collectible rules in your jurisdiction for later disposition."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the cost basis of a self-minted NFT?",
        "a": "When you mint an NFT yourself, the cost basis is usually the mint price plus gas fees, and if you later sell it the gain is the sale proceeds minus that basis. If you mint and then transfer it as a gift or to another wallet, the basis carries to the recipient depending on the jurisdiction's gift rules."
      },
      {
        "q": "Is a free mint a zero basis?",
        "a": "Not necessarily: the gas paid to mint the NFT can be part of its cost basis."
      },
      {
        "q": "Are NFTs taxed differently?",
        "a": "Some jurisdictions tax collectibles at different rates; check local rules."
      },
      {
        "q": "Does the artist's royalty affect basis?",
        "a": "Royalties are part of the sale proceeds or expenses depending on the flow."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-us-airdrop-revenue-ruling-2019-24.html",
        "t": "How are airdrops taxed in the US under Rev. Rul. 2019-24?",
        "d": "Rev. Rul. 2019-24 sets two rules. A hard fork that does not come with an airdrop of new coins does not create income by itself. If the…"
      },
      {
        "h": "/qa/crypto-tax-us-specific-id-cost-basis.html",
        "t": "Can I use specific identification for crypto cost basis in the US?",
        "d": "Yes. Under Rev. Rul. 2024-21, taxpayers may use specific identification of units of cryptocurrency to determine basis and holding period…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-liquidation-loss-deduction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Is a liquidation loss tax-deductible?",
    "shortQ": "A forced liquidation is a disposition of the liquidated collateral at a loss, so the loss is usually the cost basis minus the value at liquidation, and whether it can be deducted depends on capital loss rules in the jurisdiction. Keep the liquidation transaction records because exchanges may report it differently than your tracker expects.",
    "title": "Liquidation Losses and Tax Deductions | AutoCat",
    "desc": "A forced liquidation is a disposition of the liquidated collateral at a loss, so the loss is usually the cost basis minus the value at liquidation, and whether it can be deducted depends on capital…",
    "keywords": "crypto portfolio liquidation loss deduction, portfolio · pnl & tax, is a liquidation loss tax-deductible",
    "lede": "Liquidation is a sale, so it creates a capital loss that is deductible subject to the local loss rules and limits.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A forced liquidation is a disposition of the liquidated collateral at a loss, so the loss is usually the cost basis minus the value at liquidation, and whether it can be deducted depends on capital loss rules in the jurisdiction."
      },
      {
        "b": "Most common cause.",
        "t": "The user recorded the liquidation as an ordinary expense instead of a capital loss."
      },
      {
        "b": "The fix.",
        "t": "Record the liquidation as a disposal with the value at the time of liquidation."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Liquidation is a sale, so it creates a capital loss that is deductible subject to the local loss rules and limits."
        ],
        "code": {
          "lines": [
            "loss = costBasis - liquidationValueAtSale",
            "// liquidation is a disposal, not a separate deduction",
            "// check: capital loss limits and carryforward rules"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user recorded the liquidation as an ordinary expense instead of a capital loss.",
          "The cost basis of the collateral came from an earlier purchase and the loss was correctly calculated.",
          "The loss exceeded the yearly allowed amount and part carried forward."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record the liquidation as a disposal with the value at the time of liquidation.",
          "Apply the capital loss rules and carryforward in your jurisdiction.",
          "Keep liquidation records and exchange statements for the year."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is a liquidation loss tax-deductible?",
        "a": "A forced liquidation is a disposition of the liquidated collateral at a loss, so the loss is usually the cost basis minus the value at liquidation, and whether it can be deducted depends on capital loss rules in the jurisdiction. Keep the liquidation transaction records because exchanges may report it differently than your tracker expects."
      },
      {
        "q": "Does the liquidation count as a loss for tax?",
        "a": "Usually as a capital loss measured against the asset's cost basis."
      },
      {
        "q": "Can losses offset other income?",
        "a": "That depends on the jurisdiction's capital loss rules and limits."
      },
      {
        "q": "What value is used at liquidation?",
        "a": "The fair market value of the collateral at the moment it was liquidated."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-tax-uae-no-personal-income.html",
        "t": "Does the UAE tax personal crypto gains?",
        "d": "The UAE does not levy personal income tax, so individuals' gains from investing or trading crypto are generally not taxed personally.…"
      },
      {
        "h": "/qa/crypto-tax-us-staking-revenue-ruling-2023-14.html",
        "t": "When is staking income taxable in the US under Rev. Rul. 2023-14?",
        "d": "Under Rev. Rul. 2023-14, a cash-basis taxpayer who stakes crypto and receives additional tokens as rewards recognizes gross income when the…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-fees-deductible",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Are trading and gas fees deductible for crypto taxes?",
    "shortQ": "In many jurisdictions transaction fees such as exchange trading fees and network gas are added to cost basis or treated as a cost that reduces the gain on a sale, and investment management fees may be treated differently. The rules vary, so check whether your jurisdiction capitalizes fees into basis or deducts them as an expense, and keep the fee data from exchanges and wallets.",
    "title": "Are Crypto Trading and Gas Fees Deductible? | AutoCat",
    "desc": "In many jurisdictions transaction fees such as exchange trading fees and network gas are added to cost basis or treated as a cost that reduces the gain on a sale, and investment management fees may…",
    "keywords": "crypto portfolio fees deductible, portfolio · pnl & tax, are trading and gas fees deductible for crypto taxes",
    "lede": "Fees change the gain calculation by raising basis or lowering proceeds, and the local rules decide which treatment applies.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "In many jurisdictions transaction fees such as exchange trading fees and network gas are added to cost basis or treated as a cost that reduces the gain on a sale, and investment management fees may be treated differently."
      },
      {
        "b": "Why it happens.",
        "t": "Trading fees were added to cost basis and reduced the gain on the sale."
      },
      {
        "b": "What to do.",
        "t": "Record fees for buys, sells and transfers in your tracking tool."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Fees change the gain calculation by raising basis or lowering proceeds, and the local rules decide which treatment applies."
        ],
        "code": {
          "lines": [
            "buy fee -> add to cost basis",
            "sell fee -> reduce proceeds",
            "transfer gas -> may increase basis of the received asset",
            "// check local rule: capitalize or expense"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Trading fees were added to cost basis and reduced the gain on the sale.",
          "Gas for a transfer was treated as an expense rather than capitalized.",
          "The tracker missed fees from withdrawals because the CSV only had trades."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record fees for buys, sells and transfers in your tracking tool.",
          "Apply the fee treatment that matches your jurisdiction's rules.",
          "Download full exchange statements that include fee details."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are trading and gas fees deductible for crypto taxes?",
        "a": "In many jurisdictions transaction fees such as exchange trading fees and network gas are added to cost basis or treated as a cost that reduces the gain on a sale, and investment management fees may be treated differently. The rules vary, so check whether your jurisdiction capitalizes fees into basis or deducts them as an expense, and keep the fee data from exchanges and wallets."
      },
      {
        "q": "Are fees always deductible?",
        "a": "Not always, depending on whether they are capitalized into basis or treated as expenses."
      },
      {
        "q": "Do network gas fees count?",
        "a": "Usually they are part of the cost or expense of the transaction that incurred them."
      },
      {
        "q": "Should fees be separated per transaction?",
        "a": "Yes, so the tool can apply the right treatment to each disposal."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-portfolio-solana-export-csv.html",
        "t": "How do I export Solana wallet transactions for a tax report?",
        "d": "Solana does not have built-in tax CSV export from wallets like Phantom or Solflare, so use a tax tool that syncs your Solana address, a…"
      },
      {
        "h": "/qa/crypto-tax-us-hard-fork-coin-tax.html",
        "t": "Is a hard fork coin taxable in the US when it is received?",
        "d": "Under Rev. Rul. 2019-24, a hard fork by itself does not create income if you do not receive or control new coins. If the fork comes with an…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-inherited-step-up-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How does inherited crypto get its cost basis?",
    "shortQ": "In the United States, inherited crypto generally receives a stepped-up basis to its fair market value at the date of death, which can significantly reduce the heir's gain when they later sell. Other countries differ and may use the original cost or a valuation at inheritance, so check local inheritance and capital gain rules before selling inherited assets.",
    "title": "Inherited Crypto: Cost Basis Rules | AutoCat",
    "desc": "In the United States, inherited crypto generally receives a stepped-up basis to its fair market value at the date of death, which can significantly reduce the heir's gain when they later sell.",
    "keywords": "crypto portfolio inherited step up, portfolio · pnl & tax, how does inherited crypto get its cost basis",
    "lede": "Several tax systems reset the basis of inherited assets to the value at death, but the rule varies by country and asset type.",
    "short": [
      {
        "b": "In short.",
        "t": "In the United States, inherited crypto generally receives a stepped-up basis to its fair market value at the date of death, which can significantly reduce the heir's gain when they later sell."
      },
      {
        "b": "Usual trigger.",
        "t": "The heir received crypto valued at the date of death and the later gain was small."
      },
      {
        "b": "How to resolve it.",
        "t": "Check whether your jurisdiction grants a step-up or other basis rule for inherited crypto."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Several tax systems reset the basis of inherited assets to the value at death, but the rule varies by country and asset type."
        ],
        "code": {
          "lines": [
            "US: basis = FMV at date of death (step-up)",
            "check: local rule, valuation date, collectible rules",
            "// heirs may need to appraise and document"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The heir received crypto valued at the date of death and the later gain was small.",
          "The local rule used the original cost basis and the gain was much larger.",
          "The date of death value was not documented and the basis was disputed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check whether your jurisdiction grants a step-up or other basis rule for inherited crypto.",
          "Document the fair market value at the relevant date.",
          "Plan the inheritance with a tax adviser to avoid unnecessary gains."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does inherited crypto get its cost basis?",
        "a": "In the United States, inherited crypto generally receives a stepped-up basis to its fair market value at the date of death, which can significantly reduce the heir's gain when they later sell. Other countries differ and may use the original cost or a valuation at inheritance, so check local inheritance and capital gain rules before selling inherited assets."
      },
      {
        "q": "Is the step-up always available?",
        "a": "It applies in some jurisdictions such as the US; others may not have it."
      },
      {
        "q": "What if the heir sells quickly?",
        "a": "The gain is the sale price minus the inherited basis, which may be small."
      },
      {
        "q": "Does the basis rule depend on asset type?",
        "a": "Some jurisdictions treat collectibles or certain assets differently."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-portfolio-realized-vs-unrealized-pnl.html",
        "t": "Why does my portfolio show unrealized gains but no tax?",
        "d": "Because unrealized gains are only paper gains: they exist while you still hold the coin and are not taxable until you sell, swap, spend or…"
      },
      {
        "h": "/qa/crypto-tax-uk-bed-and-breakfast-30-days.html",
        "t": "How does the UK 30-day bed and breakfast rule affect crypto CGT?",
        "d": "HMRC applies share matching rules to crypto. When you dispose of crypto, it first matches with any units acquired on the same day, then…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-stablecoin-depeg-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How do I record a loss from a stablecoin depeg?",
    "shortQ": "A depeg loss is usually recorded when you sell or dispose of the depegged stablecoin, with the loss being its original cost minus the proceeds, and holding through the depeg without selling is generally unrealized. If the stablecoin is redeemed at a loss or swapped, that disposal realizes the loss; keep the trades and redemption records.",
    "title": "Recording Stablecoin Depeg Losses | AutoCat",
    "desc": "A depeg loss is usually recorded when you sell or dispose of the depegged stablecoin, with the loss being its original cost minus the proceeds, and holding through the depeg without selling is…",
    "keywords": "crypto portfolio stablecoin depeg loss, portfolio · pnl & tax, how do i record a loss from a stablecoin depeg",
    "lede": "A loss on a stablecoin is realized when the asset is sold or redeemed below its cost, not while it is merely trading down.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "A depeg loss is usually recorded when you sell or dispose of the depegged stablecoin, with the loss being its original cost minus the proceeds, and holding through the depeg without selling is generally unrealized."
      },
      {
        "b": "Common trigger.",
        "t": "The user swapped the depegged stablecoin and realized the loss."
      },
      {
        "b": "What fixes it.",
        "t": "Record the sale or redemption as a disposal with its fair market value."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "A loss on a stablecoin is realized when the asset is sold or redeemed below its cost, not while it is merely trading down."
        ],
        "code": {
          "lines": [
            "bought 1000 USDC at $1 -> cost $1000",
            "sold after depeg at $0.90 -> proceeds $900, loss $100",
            "// holding only: unrealized"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user swapped the depegged stablecoin and realized the loss.",
          "The stablecoin recovered before any sale so no loss was realized.",
          "A redemption at a discount was recorded as a disposal."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record the sale or redemption as a disposal with its fair market value.",
          "Do not record a loss just because the price dipped while held.",
          "Keep the transaction records for depeg-related swaps."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I record a loss from a stablecoin depeg?",
        "a": "A depeg loss is usually recorded when you sell or dispose of the depegged stablecoin, with the loss being its original cost minus the proceeds, and holding through the depeg without selling is generally unrealized. If the stablecoin is redeemed at a loss or swapped, that disposal realizes the loss; keep the trades and redemption records."
      },
      {
        "q": "Is a depeg loss automatically deductible?",
        "a": "It becomes a capital loss when you dispose at a loss, subject to local rules."
      },
      {
        "q": "What if it recovers?",
        "a": "No loss is realized if you never sold or redeemed below the cost basis."
      },
      {
        "q": "Are stablecoin swaps taxable?",
        "a": "They are a disposal of the old stablecoin, usually with minimal gain or loss."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-us-gift-tax-form-709.html",
        "t": "Do I need Form 709 to gift crypto in the US?",
        "d": "You must file Form 709 if you give crypto to another person and the gift's value exceeds the annual exclusion for that year, which has been…"
      },
      {
        "h": "/qa/crypto-portfolio-realized-vs-unrealized-pnl.html",
        "t": "Why does my portfolio show unrealized gains but no tax?",
        "d": "Because unrealized gains are only paper gains: they exist while you still hold the coin and are not taxable until you sell, swap, spend or…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-airdrop-zero-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Why do airdrops show with zero cost basis in my portfolio tool?",
    "shortQ": "Many trackers record airdrops with a zero cost basis when they do not know the price at the receipt date or by default for unknown tokens, which makes the entire later sale look like a gain. In many jurisdictions an airdrop received for services is income at its value when received, giving it a basis, while a genuine gift or unexpected airdrop may be treated differently, so check the rule and set the basis manually.",
    "title": "Why Airdrops Show Zero Cost Basis | AutoCat",
    "desc": "Many trackers record airdrops with a zero cost basis when they do not know the price at the receipt date or by default for unknown tokens, which makes the entire later sale look like a gain.",
    "keywords": "crypto portfolio airdrop zero basis, portfolio · pnl & tax, why do airdrops show with zero cost basis in my portfolio tool",
    "lede": "A zero basis usually comes from an unknown price at receipt or a default treatment, and it inflates the gain when the token is later sold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Many trackers record airdrops with a zero cost basis when they do not know the price at the receipt date or by default for unknown tokens, which makes the entire later sale look like a gain."
      },
      {
        "b": "Most common cause.",
        "t": "The airdrop was recorded with zero basis and the later sale showed a 100 percent gain."
      },
      {
        "b": "The fix.",
        "t": "Look up the price at the airdrop receipt date and set the basis manually."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "A zero basis usually comes from an unknown price at receipt or a default treatment, and it inflates the gain when the token is later sold."
        ],
        "code": {
          "lines": [
            "airdrop received -> check FMV at receipt date",
            "income treatment -> basis = FMV",
            "// tool default zero -> set basis manually"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The airdrop was recorded with zero basis and the later sale showed a 100 percent gain.",
          "The user set the receipt-date value as the basis and the gain reflected the price change.",
          "The airdrop was for a testnet and had no value at receipt."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look up the price at the airdrop receipt date and set the basis manually.",
          "Check your jurisdiction's treatment of airdrops and document the valuation.",
          "Exclude spam tokens you never sold from tax calculations if they have no value."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do airdrops show with zero cost basis in my portfolio tool?",
        "a": "Many trackers record airdrops with a zero cost basis when they do not know the price at the receipt date or by default for unknown tokens, which makes the entire later sale look like a gain. In many jurisdictions an airdrop received for services is income at its value when received, giving it a basis, while a genuine gift or unexpected airdrop may be treated differently, so check the rule and set the basis manually."
      },
      {
        "q": "Is an airdrop income?",
        "a": "In many jurisdictions airdrops are income at receipt or taxable on sale, depending on facts and rules."
      },
      {
        "q": "How do I value an airdrop with no price?",
        "a": "Use the first reliable market price or a documented estimate."
      },
      {
        "q": "Does a zero basis mean I pay tax on everything?",
        "a": "It inflates the gain; correct the basis with the receipt-date value."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-us-hard-fork-coin-tax.html",
        "t": "Is a hard fork coin taxable in the US when it is received?",
        "d": "Under Rev. Rul. 2019-24, a hard fork by itself does not create income if you do not receive or control new coins. If the fork comes with an…"
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Is an airdrop taxable in Korea?",
        "d": "It depends on the facts and on final rules that are still being clarified. Free distributions without consideration can raise gift tax…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-spam-token-tax",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Should I track spam airdrop tokens for tax?",
    "shortQ": "Unsolicited spam tokens that appear in your wallet have no real market value and are usually not tracked as income or disposals unless you actually sell them for something; the safest approach is to ignore them for tax and hide them in your wallet. If you ever swap a spam token for a real asset, that swap is a disposal you should record.",
    "title": "Spam Airdrop Tokens and Tax | AutoCat",
    "desc": "Unsolicited spam tokens that appear in your wallet have no real market value and are usually not tracked as income or disposals unless you actually sell them for something; the safest approach is to…",
    "keywords": "crypto portfolio spam token tax, portfolio · pnl & tax, should i track spam airdrop tokens for tax",
    "lede": "Tax follows value received or disposed, so a worthless spam token with no market and no disposal creates no taxable event.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Unsolicited spam tokens that appear in your wallet have no real market value and are usually not tracked as income or disposals unless you actually sell them for something; the safest approach is to ignore them for tax and hide them in your wallet."
      },
      {
        "b": "Why it happens.",
        "t": "The user ignored spam tokens and no taxable event was reported."
      },
      {
        "b": "What to do.",
        "t": "Ignore spam tokens for tax if you never sell them."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Tax follows value received or disposed, so a worthless spam token with no market and no disposal creates no taxable event."
        ],
        "code": {
          "lines": [
            "spam token in wallet -> no income/tax event if never sold",
            "sold/swapped -> record proceeds",
            "// hide in wallet; do not interact"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user ignored spam tokens and no taxable event was reported.",
          "A spam token was swapped for a small amount and the swap was recorded as a disposal.",
          "The tool tried to value spam tokens at fake prices and distorted the portfolio."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Ignore spam tokens for tax if you never sell them.",
          "Record a disposal if you ever swap or sell a spam token.",
          "Hide spam tokens in your wallet to avoid accidental interaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should I track spam airdrop tokens for tax?",
        "a": "Unsolicited spam tokens that appear in your wallet have no real market value and are usually not tracked as income or disposals unless you actually sell them for something; the safest approach is to ignore them for tax and hide them in your wallet. If you ever swap a spam token for a real asset, that swap is a disposal you should record."
      },
      {
        "q": "Do I owe tax on spam tokens?",
        "a": "Generally no: if there is no real value received and no sale, there is no taxable event."
      },
      {
        "q": "What if the token has a market price?",
        "a": "If a sale occurs, the proceeds are taxable; holding alone is usually not a realization."
      },
      {
        "q": "Should I report it?",
        "a": "Not unless you disposed of it or local rules require reporting received assets."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-tax-korea-nonresident-withholding.html",
        "t": "How is a non-resident's Korean crypto gain withheld?",
        "d": "For Korean-source virtual asset income paid to a non-resident, the Korean payer generally withholds income tax at source at 20 percent…"
      },
      {
        "h": "/qa/crypto-tax-korea-upbit-statement-download.html",
        "t": "How do I download my Upbit tax statement and transaction file?",
        "d": "Log in to Upbit on the PC web, open the menu for transaction history or customer service and use the trade history download or inquiry…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-defi-liquidation-record",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How do I record a DeFi liquidation in a tax tool?",
    "shortQ": "A DeFi liquidation is a forced sale of your collateral, so record it as a disposal of the collateral with proceeds equal to the repaid debt plus the liquidation bonus, and the repaid debt as a reduction of the loan; any leftover collateral stays with its basis. Tools vary in how they import liquidation events, so check that the collateral out and the debt reduction are both reflected.",
    "title": "Recording DeFi Liquidations in a Tax Tool | AutoCat",
    "desc": "A DeFi liquidation is a forced sale of your collateral, so record it as a disposal of the collateral with proceeds equal to the repaid debt plus the liquidation bonus, and the repaid debt as a…",
    "keywords": "crypto portfolio defi liquidation record, portfolio · pnl & tax, how do i record a defi liquidation in a tax tool",
    "lede": "Liquidation closes part of the loan by selling collateral, so it has a disposal of the collateral and a repayment of the debt side by side.",
    "short": [
      {
        "b": "In short.",
        "t": "A DeFi liquidation is a forced sale of your collateral, so record it as a disposal of the collateral with proceeds equal to the repaid debt plus the liquidation bonus, and the repaid debt as a reduction of the loan; any leftover collateral stays with its basis."
      },
      {
        "b": "Usual trigger.",
        "t": "The tool recorded the collateral leaving without a disposal and the loan remained open."
      },
      {
        "b": "How to resolve it.",
        "t": "Record the collateral sold at fair market value and reduce the debt by the repaid amount."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Liquidation closes part of the loan by selling collateral, so it has a disposal of the collateral and a repayment of the debt side by side."
        ],
        "code": {
          "lines": [
            "collateral sold (FMV) -> disposal, gain/loss vs basis",
            "debt repaid -> reduces the loan",
            "// bonus paid to liquidator is part of the sale economics"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The tool recorded the collateral leaving without a disposal and the loan remained open.",
          "The liquidation was recorded as a sale of collateral and the debt was reduced.",
          "The liquidation bonus made the effective sale value lower than the market price."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record the collateral sold at fair market value and reduce the debt by the repaid amount.",
          "Check the liquidation transaction details for the amount repaid and collateral seized.",
          "Review imported liquidation events manually because tool handling varies."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I record a DeFi liquidation in a tax tool?",
        "a": "A DeFi liquidation is a forced sale of your collateral, so record it as a disposal of the collateral with proceeds equal to the repaid debt plus the liquidation bonus, and the repaid debt as a reduction of the loan; any leftover collateral stays with its basis. Tools vary in how they import liquidation events, so check that the collateral out and the debt reduction are both reflected."
      },
      {
        "q": "Is my loss the full collateral value?",
        "a": "The loss is the collateral's basis minus the value applied to the debt."
      },
      {
        "q": "Does the liquidation bonus affect taxes?",
        "a": "It reduces the effective proceeds you received for the collateral."
      },
      {
        "q": "What about interest paid?",
        "a": "Borrow interest may be a cost or expense depending on local rules."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-tax-us-airdrop-revenue-ruling-2019-24.html",
        "t": "How are airdrops taxed in the US under Rev. Rul. 2019-24?",
        "d": "Rev. Rul. 2019-24 sets two rules. A hard fork that does not come with an airdrop of new coins does not create income by itself. If the…"
      },
      {
        "h": "/qa/crypto-tax-korea-airdrop-tax.html",
        "t": "Is an airdrop taxable in Korea?",
        "d": "It depends on the facts and on final rules that are still being clarified. Free distributions without consideration can raise gift tax…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-liquid-staking-rewards-tax",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How are liquid staking rewards recognized for tax?",
    "shortQ": "Liquid staking rewards accrue either as a growing token balance for rebasing tokens or as an increasing exchange rate for wrapped tokens, and tax treatment varies: some jurisdictions treat rewards as income when received, while others tax only when the token is sold. Track the reward amount and value by date so you can report it whichever rule applies.",
    "title": "Liquid Staking Rewards: Tax Treatment | AutoCat",
    "desc": "Liquid staking rewards accrue either as a growing token balance for rebasing tokens or as an increasing exchange rate for wrapped tokens, and tax treatment varies: some jurisdictions treat rewards as…",
    "keywords": "crypto portfolio liquid staking rewards, portfolio · pnl & tax, how are liquid staking rewards recognized for tax",
    "lede": "Rewards are real income or value accrual, and the tax point depends on whether the jurisdiction taxes staking rewards at receipt or at sale.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Liquid staking rewards accrue either as a growing token balance for rebasing tokens or as an increasing exchange rate for wrapped tokens, and tax treatment varies: some jurisdictions treat rewards as income when received, while others tax only when the token is sold."
      },
      {
        "b": "Common trigger.",
        "t": "The user's jurisdiction taxed staking rewards as income when received and the rebase increases were reported."
      },
      {
        "b": "What fixes it.",
        "t": "Record the reward amounts and their value by date for reporting."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Rewards are real income or value accrual, and the tax point depends on whether the jurisdiction taxes staking rewards at receipt or at sale."
        ],
        "code": {
          "lines": [
            "rebasing token: rewards = balance increase (income when received?)",
            "wrapped token: reward embedded in exchange rate (tax on sale?)",
            "// keep reward value by date"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user's jurisdiction taxed staking rewards as income when received and the rebase increases were reported.",
          "The wrapped token's growing rate was only taxed when sold.",
          "The exchange rate change was not separated from price changes in the gain."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record the reward amounts and their value by date for reporting.",
          "Check whether your jurisdiction taxes staking rewards at receipt or at sale.",
          "For wrapped tokens, track the exchange rate to separate rewards from price moves."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are liquid staking rewards recognized for tax?",
        "a": "Liquid staking rewards accrue either as a growing token balance for rebasing tokens or as an increasing exchange rate for wrapped tokens, and tax treatment varies: some jurisdictions treat rewards as income when received, while others tax only when the token is sold. Track the reward amount and value by date so you can report it whichever rule applies."
      },
      {
        "q": "Are staking rewards income?",
        "a": "Many jurisdictions treat them as income at receipt; others tax on sale."
      },
      {
        "q": "Does wrapping change the tax?",
        "a": "It may defer or change the timing of the reward, so check the local rules for staking."
      },
      {
        "q": "How do I separate rewards from price changes?",
        "a": "Use the exchange rate growth as the reward component and the market price for the rest."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-tax-korea-exchange-reporting-during-deferral.html",
        "t": "Does Korea's exchange reporting identify my trades while tax is deferred?",
        "d": "Yes. Even while the virtual asset income tax is deferred, Korean tax law requires domestic virtual asset business operators such as Upbit…"
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such as…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-perp-pnl-record",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How are perpetual futures gains recorded in portfolio tools?",
    "shortQ": "Perpetual futures are usually treated as derivatives contracts with their own tax treatment, often ordinary income or a specific contract regime rather than simple spot capital gains, and PnL includes realized PnL, funding payments and fees. Exchanges provide PnL statements, and portfolio tools may not automatically classify derivatives, so import the exchange PnL report and check the local rules for derivatives.",
    "title": "Perp Trading Gains in Portfolio Trackers | AutoCat",
    "desc": "Perpetual futures are usually treated as derivatives contracts with their own tax treatment, often ordinary income or a specific contract regime rather than simple spot capital gains, and PnL…",
    "keywords": "crypto portfolio perp pnl record, portfolio · pnl & tax, how are perpetual futures gains recorded in portfolio tools",
    "lede": "Perps are derivative positions, so their gains are usually classified by derivative rules rather than as spot asset disposals.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Perpetual futures are usually treated as derivatives contracts with their own tax treatment, often ordinary income or a specific contract regime rather than simple spot capital gains, and PnL includes realized PnL, funding payments and fees."
      },
      {
        "b": "Most common cause.",
        "t": "The user's jurisdiction classified perp gains as ordinary income rather than capital gains."
      },
      {
        "b": "The fix.",
        "t": "Use the exchange's PnL and funding reports for derivatives."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Perps are derivative positions, so their gains are usually classified by derivative rules rather than as spot asset disposals."
        ],
        "code": {
          "lines": [
            "perp PnL = realized PnL + funding - fees",
            "// tax class: derivatives / ordinary income (varies by country)",
            "// import exchange PnL statement"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user's jurisdiction classified perp gains as ordinary income rather than capital gains.",
          "The tools missed funding payments and the PnL differed from the exchange statement.",
          "The exchange PnL report included fees and funding for the year."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the exchange's PnL and funding reports for derivatives.",
          "Check how your jurisdiction classifies derivatives gains.",
          "Include funding payments and fees in the total PnL."
        ]
      }
    ],
    "faq": [
      {
        "q": "How are perpetual futures gains recorded in portfolio tools?",
        "a": "Perpetual futures are usually treated as derivatives contracts with their own tax treatment, often ordinary income or a specific contract regime rather than simple spot capital gains, and PnL includes realized PnL, funding payments and fees. Exchanges provide PnL statements, and portfolio tools may not automatically classify derivatives, so import the exchange PnL report and check the local rules for derivatives."
      },
      {
        "q": "Are perps taxed like spot?",
        "a": "Often not; many jurisdictions have separate derivative or ordinary income rules."
      },
      {
        "q": "Do funding payments count?",
        "a": "Yes, funding paid or received is part of the position's profit and loss."
      },
      {
        "q": "Is unrealized perp PnL taxable?",
        "a": "Usually only realized PnL when the position is closed, though rules vary."
      }
    ],
    "links": [
      {
        "h": "/glossary/fdv-dilution.html",
        "t": "FDV dilution",
        "d": "Why fully diluted value can dwarf the current market cap."
      },
      {
        "h": "/qa/crypto-portfolio-realized-vs-unrealized-pnl.html",
        "t": "Why does my portfolio show unrealized gains but no tax?",
        "d": "Because unrealized gains are only paper gains: they exist while you still hold the coin and are not taxable until you sell, swap, spend or…"
      },
      {
        "h": "/qa/crypto-tax-korea-inheritance-crypto-procedure.html",
        "t": "How is crypto inherited in Korea, and what does the family need?",
        "d": "Virtual assets are included in the deceased's estate for Korean inheritance tax at market value on the valuation date, and heirs must file…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-withdrawal-fee-basis",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Are exchange withdrawal fees part of cost basis?",
    "shortQ": "When you withdraw crypto from an exchange, the withdrawal fee reduces the amount you receive, and in many jurisdictions that fee is treated as part of the cost of acquiring or transferring the asset, raising the basis of the received amount. The exchange statement may show the fee separately from the amount sent, so make sure the tracker records the fee and not just the net amount.",
    "title": "Exchange Withdrawal Fees and Cost Basis | AutoCat",
    "desc": "When you withdraw crypto from an exchange, the withdrawal fee reduces the amount you receive, and in many jurisdictions that fee is treated as part of the cost of acquiring or transferring the asset,…",
    "keywords": "crypto portfolio withdrawal fee basis, portfolio · pnl & tax, are exchange withdrawal fees part of cost basis",
    "lede": "A withdrawal fee is a cost incurred to move the asset, so it can be capitalized into the basis of the asset received at the destination.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "When you withdraw crypto from an exchange, the withdrawal fee reduces the amount you receive, and in many jurisdictions that fee is treated as part of the cost of acquiring or transferring the asset, raising the basis of the received amount."
      },
      {
        "b": "Why it happens.",
        "t": "The tracker recorded only the net received amount and missed the fee in basis."
      },
      {
        "b": "What to do.",
        "t": "Record withdrawal fees separately and add them to the basis where local rules allow."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "A withdrawal fee is a cost incurred to move the asset, so it can be capitalized into the basis of the asset received at the destination."
        ],
        "code": {
          "lines": [
            "withdrawal: amount - fee = received",
            "basis of received = cost basis of amount + fee",
            "// transfer between own wallets: not a sale, carry basis + fee"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The tracker recorded only the net received amount and missed the fee in basis.",
          "The withdrawal fee was added to the basis of the received asset.",
          "The exchange statement listed the fee separately and the user reconciled it."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Record withdrawal fees separately and add them to the basis where local rules allow.",
          "Use the exchange's statement for the fee amount, not only the net transfer.",
          "Treat own-wallet transfers as basis carryovers, not sales."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are exchange withdrawal fees part of cost basis?",
        "a": "When you withdraw crypto from an exchange, the withdrawal fee reduces the amount you receive, and in many jurisdictions that fee is treated as part of the cost of acquiring or transferring the asset, raising the basis of the received amount. The exchange statement may show the fee separately from the amount sent, so make sure the tracker records the fee and not just the net amount."
      },
      {
        "q": "Is the withdrawal fee deductible?",
        "a": "It is often capitalized into basis or treated as an expense depending on local rules."
      },
      {
        "q": "What about the network fee?",
        "a": "The network fee is part of the withdrawal cost and the same treatment usually applies."
      },
      {
        "q": "Does it matter for internal transfers?",
        "a": "Yes, the fee increases the cost basis of the amount that arrives at the destination."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-portfolio-bridge-transfer-cost-basis.html",
        "t": "How do I record a cross-chain bridge transfer for taxes?",
        "d": "Record the source-chain transaction and the destination-chain transaction and link them as one transfer. If the bridge moves the same asset…"
      },
      {
        "h": "/qa/crypto-portfolio-reconcile-exchange-balance.html",
        "t": "How do I reconcile a tax report with exchange balances?",
        "d": "Compare the ending quantity of each asset in your tax report with the actual balances on each exchange and wallet at the same date and…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-csv-import-duplicates",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "Why does my CSV import create duplicate trades?",
    "shortQ": "Duplicates occur when the same exchange export is imported twice, when a wallet sync overlaps with a CSV covering the same period, or when the exchange's CSV lists a trade in both the trade and order history with different ids. Use one source per period, remove the overlapping CSV, and deduplicate by transaction id or hash in the tool before recalculating.",
    "title": "CSV Import Duplicate Trades: Fix | AutoCat",
    "desc": "Duplicates occur when the same exchange export is imported twice, when a wallet sync overlaps with a CSV covering the same period, or when the exchange's CSV lists a trade in both the trade and order…",
    "keywords": "crypto portfolio csv import duplicates, portfolio · pnl & tax, why does my csv import create duplicate trades",
    "lede": "Tools match transactions by id or hash, so the same trade imported from two sources looks like two separate events.",
    "short": [
      {
        "b": "In short.",
        "t": "Duplicates occur when the same exchange export is imported twice, when a wallet sync overlaps with a CSV covering the same period, or when the exchange's CSV lists a trade in both the trade and order history with different ids."
      },
      {
        "b": "Usual trigger.",
        "t": "The user imported the same yearly CSV twice and every trade doubled."
      },
      {
        "b": "How to resolve it.",
        "t": "Import each exchange or wallet period once, from a single source."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Tools match transactions by id or hash, so the same trade imported from two sources looks like two separate events."
        ],
        "code": {
          "lines": [
            "// dedupe keys",
            "tx hash / exchange trade id",
            "// remove overlapping CSVs; do not import a period twice"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user imported the same yearly CSV twice and every trade doubled.",
          "A wallet sync and a CSV covered the same trades and the tool showed duplicates.",
          "The duplicates were removed by transaction id and the totals matched the exchange."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Import each exchange or wallet period once, from a single source.",
          "Deduplicate by transaction id or hash in the tool.",
          "Compare the tool's totals with the exchange statement after import."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my CSV import create duplicate trades?",
        "a": "Duplicates occur when the same exchange export is imported twice, when a wallet sync overlaps with a CSV covering the same period, or when the exchange's CSV lists a trade in both the trade and order history with different ids. Use one source per period, remove the overlapping CSV, and deduplicate by transaction id or hash in the tool before recalculating."
      },
      {
        "q": "Does the tool dedupe automatically?",
        "a": "Many tools dedupe by id or hash, but different sources may use different ids."
      },
      {
        "q": "Should I use API sync or CSV?",
        "a": "One or the other per account to avoid overlap; API sync is more consistent."
      },
      {
        "q": "How do I find duplicates?",
        "a": "Look for repeated ids or identical timestamps and amounts in the transaction list."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "How does HMRC's pooled cost basis work for crypto?",
        "d": "HMRC treats all units of the same cryptocurrency as a single Section 104 pool. Each acquisition adds its allowable cost to the pool,…"
      },
      {
        "h": "/qa/crypto-tax-korea-total-average-cost-method.html",
        "t": "Which cost-basis method does Korea require for crypto?",
        "d": "Korea uses the total average cost method for virtual assets: the acquisition cost of a transfer is the average cost of all units of that…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-api-sync-history",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How do exchange API syncs handle deposits and withdrawals?",
    "shortQ": "An exchange API sync pulls the trade history, deposits, withdrawals and sometimes earn records through the exchange's read-only API, and the tool classifies deposits as incoming transfers and withdrawals as outgoing transfers with their fees. If the API key lacks the right read permissions or the history is older than the API limit, older records must be added by CSV or manual entry.",
    "title": "Exchange API Sync: Deposits and Withdrawals | AutoCat",
    "desc": "An exchange API sync pulls the trade history, deposits, withdrawals and sometimes earn records through the exchange's read-only API, and the tool classifies deposits as incoming transfers and…",
    "keywords": "crypto portfolio api sync history, portfolio · pnl & tax, how do exchange api syncs handle deposits and withdrawals",
    "lede": "API syncs import the account's movements and rely on the exchange's API limits and permissions, so older or restricted data can be missing.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An exchange API sync pulls the trade history, deposits, withdrawals and sometimes earn records through the exchange's read-only API, and the tool classifies deposits as incoming transfers and withdrawals as outgoing transfers with their fees."
      },
      {
        "b": "Common trigger.",
        "t": "The API key had only trade read permission and the deposits were missing."
      },
      {
        "b": "What fixes it.",
        "t": "Create a read-only API key with the needed permissions for the sync."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "API syncs import the account's movements and rely on the exchange's API limits and permissions, so older or restricted data can be missing."
        ],
        "code": {
          "lines": [
            "API key: read-only permission (no trading/withdrawal)",
            "sync: trades, deposits, withdrawals, earn",
            "// older history or missing types -> CSV import"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The API key had only trade read permission and the deposits were missing.",
          "The exchange API limited history to a few months and older records were imported from CSV.",
          "The sync classified a withdrawal fee into its basis correctly."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Create a read-only API key with the needed permissions for the sync.",
          "Use CSV exports for history older than the API's limit.",
          "Reconcile the API-synced balances against the exchange after the first sync."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do exchange API syncs handle deposits and withdrawals?",
        "a": "An exchange API sync pulls the trade history, deposits, withdrawals and sometimes earn records through the exchange's read-only API, and the tool classifies deposits as incoming transfers and withdrawals as outgoing transfers with their fees. If the API key lacks the right read permissions or the history is older than the API limit, older records must be added by CSV or manual entry."
      },
      {
        "q": "Is a read-only API key safe?",
        "a": "It cannot withdraw or trade, only read account data, but store it securely."
      },
      {
        "q": "Does the sync get every type of transaction?",
        "a": "It depends on what the exchange API exposes, such as earn or convert records."
      },
      {
        "q": "What if a record is missing?",
        "a": "Add it manually or via CSV and check for gaps in the history."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "How does HMRC's pooled cost basis work for crypto?",
        "d": "HMRC treats all units of the same cryptocurrency as a single Section 104 pool. Each acquisition adds its allowable cost to the pool,…"
      },
      {
        "h": "/qa/crypto-portfolio-gas-fee-cost-basis.html",
        "t": "Are gas fees added to cost basis or deducted from proceeds?",
        "d": "It depends on the transaction and jurisdiction. Fees directly needed to acquire an asset are generally added to its cost basis; fees to…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-partial-fills-lots",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How should partial fills be aggregated into tax lots?",
    "shortQ": "An exchange order filled in several partial trades may appear as multiple fills or one aggregated trade in the CSV, and both are acceptable if the totals and timestamp match the order. What matters is that the quantities, prices and fees add up to the exchange statement and that the buys and sells are paired correctly in your cost basis method.",
    "title": "Partial Fills and Tax Lots | AutoCat",
    "desc": "An exchange order filled in several partial trades may appear as multiple fills or one aggregated trade in the CSV, and both are acceptable if the totals and timestamp match the order.",
    "keywords": "crypto portfolio partial fills lots, portfolio · pnl & tax, how should partial fills be aggregated into tax lots",
    "lede": "Partial fills are one economic trade split into pieces, so aggregation is a presentation choice as long as totals and basis match.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An exchange order filled in several partial trades may appear as multiple fills or one aggregated trade in the CSV, and both are acceptable if the totals and timestamp match the order."
      },
      {
        "b": "Most common cause.",
        "t": "The exchange exported three fills for one order and the tool created three lots."
      },
      {
        "b": "The fix.",
        "t": "Check that the total quantity, price and fees match the exchange statement."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Partial fills are one economic trade split into pieces, so aggregation is a presentation choice as long as totals and basis match."
        ],
        "code": {
          "lines": [
            "// fills",
            "0.5 @ 100 + 0.5 @ 101 = 1 @ 100.5 (avg)",
            "// or keep two lots of 0.5",
            "// totals and fees must match the statement"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The exchange exported three fills for one order and the tool created three lots.",
          "The user aggregated the fills by order id and the totals matched the statement.",
          "The fill fees were not summed and the basis was slightly off."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check that the total quantity, price and fees match the exchange statement.",
          "Keep fills separate or aggregate by order id consistently.",
          "Include all fill fees in the cost basis."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should partial fills be aggregated into tax lots?",
        "a": "An exchange order filled in several partial trades may appear as multiple fills or one aggregated trade in the CSV, and both are acceptable if the totals and timestamp match the order. What matters is that the quantities, prices and fees add up to the exchange statement and that the buys and sells are paired correctly in your cost basis method."
      },
      {
        "q": "Does aggregation change the tax?",
        "a": "Usually not, as long as totals, timestamps and fees are the same."
      },
      {
        "q": "What if fills have different prices?",
        "a": "Either keep separate lots or aggregate to an average price for that order."
      },
      {
        "q": "Why do fee totals differ?",
        "a": "Fees may be reported per fill or per order; make sure they are not double counted."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-portfolio-import-wallet-csv-tax-tool.html",
        "t": "How do I import a wallet's transactions into a tax tool with CSV?",
        "d": "Export or sync the wallet's transaction history, then map it to the tax tool's CSV format: date and time in UTC, transaction type (sent,…"
      },
      {
        "h": "/qa/crypto-tax-us-estimated-tax-penalty.html",
        "t": "Why do I owe an estimated tax penalty on crypto gains?",
        "d": "The US tax system requires you to pay tax throughout the year through withholding or quarterly estimated payments, and if you pay too…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-untagged-transfers-fix",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How do I fix untagged transfers in my portfolio tool?",
    "shortQ": "Untagged transfers appear when the tool has an outgoing and incoming transfer it cannot match, often because one leg is missing, the amounts differ by a fee, or the destination wallet is not in the same account. Match the two legs, label them as an internal transfer, link both addresses to the same account and adjust for the withdrawal fee so the basis carries correctly.",
    "title": "Fixing Untagged Transfers in a Portfolio Tool | AutoCat",
    "desc": "Untagged transfers appear when the tool has an outgoing and incoming transfer it cannot match, often because one leg is missing, the amounts differ by a fee, or the destination wallet is not in the…",
    "keywords": "crypto portfolio untagged transfers fix, portfolio · pnl & tax, how do i fix untagged transfers in my portfolio tool",
    "lede": "Untagged transfers are unmatched legs of a move; linking the two sides and labeling the transfer restores the basis flow.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Untagged transfers appear when the tool has an outgoing and incoming transfer it cannot match, often because one leg is missing, the amounts differ by a fee, or the destination wallet is not in the same account."
      },
      {
        "b": "Why it happens.",
        "t": "The incoming transfer was 0.001 less than the outgoing due to the fee, so the tool left both untagged."
      },
      {
        "b": "What to do.",
        "t": "Add both wallets to the same portfolio account."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Untagged transfers are unmatched legs of a move; linking the two sides and labeling the transfer restores the basis flow."
        ],
        "code": {
          "lines": [
            "// untagged report",
            "match: outgoing tx -> incoming tx (by amount/time/destination)",
            "label: internal transfer; include fee in basis"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The incoming transfer was 0.001 less than the outgoing due to the fee, so the tool left both untagged.",
          "The destination wallet was not added to the account and the transfer could not match.",
          "The user linked the wallets and labeled the transfer and the basis carried over."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Add both wallets to the same portfolio account.",
          "Match the outgoing and incoming legs and account for the fee.",
          "Label the transaction as an internal transfer after matching."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fix untagged transfers in my portfolio tool?",
        "a": "Untagged transfers appear when the tool has an outgoing and incoming transfer it cannot match, often because one leg is missing, the amounts differ by a fee, or the destination wallet is not in the same account. Match the two legs, label them as an internal transfer, link both addresses to the same account and adjust for the withdrawal fee so the basis carries correctly."
      },
      {
        "q": "Why is the amount different on the two legs?",
        "a": "The withdrawal or network fee reduces the received amount, which is why the two legs differ."
      },
      {
        "q": "Can I ignore untagged transfers?",
        "a": "No, they can be treated as disposals and create false gains in your report."
      },
      {
        "q": "Where is the untagged list in the tool?",
        "a": "Most tools have an untagged transfers or reconciliation report."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/crypto-tax-korea-20-percent-22-local.html",
        "t": "Is Korea's crypto tax rate 20% or 22%?",
        "d": "Both numbers describe the same rate. Korea taxes virtual asset income at 20 percent national income tax, and local income tax is 10 percent…"
      },
      {
        "h": "/qa/crypto-tax-uk-pooling-cost-basis.html",
        "t": "How does HMRC's pooled cost basis work for crypto?",
        "d": "HMRC treats all units of the same cryptocurrency as a single Section 104 pool. Each acquisition adds its allowable cost to the pool,…"
      }
    ]
  },
  {
    "slug": "crypto-portfolio-token-burn-tax",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Portfolio · PnL & Tax",
    "question": "How is a token burn recorded for tax?",
    "shortQ": "Sending tokens to a burn address is usually treated as a disposal with proceeds of zero, which creates a loss equal to the remaining basis, or as a charitable donation if it qualifies; burning your own tokens in a contract you control may have different rules. Record the burn transaction and its value and check the local rule before claiming a loss.",
    "title": "Token Burn Tax Treatment | AutoCat",
    "desc": "Sending tokens to a burn address is usually treated as a disposal with proceeds of zero, which creates a loss equal to the remaining basis, or as a charitable donation if it qualifies; burning your…",
    "keywords": "crypto portfolio token burn tax, portfolio · pnl & tax, how is a token burn recorded for tax",
    "lede": "A burn removes tokens from your control at no proceeds, so the tax question is whether it is a worthless disposal, a gift or a donation.",
    "short": [
      {
        "b": "In short.",
        "t": "Sending tokens to a burn address is usually treated as a disposal with proceeds of zero, which creates a loss equal to the remaining basis, or as a charitable donation if it qualifies; burning your own tokens in a contract you control may have different rules."
      },
      {
        "b": "Usual trigger.",
        "t": "The burned tokens were recorded as a disposal with zero proceeds and a loss equal to basis."
      },
      {
        "b": "How to resolve it.",
        "t": "Record the burn transaction and the basis of the tokens sent."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A burn removes tokens from your control at no proceeds, so the tax question is whether it is a worthless disposal, a gift or a donation."
        ],
        "code": {
          "lines": [
            "burn: disposal with proceeds 0 -> loss = basis",
            "// check: worthless asset rules, donation qualification",
            "// save the burn tx hash"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The burned tokens were recorded as a disposal with zero proceeds and a loss equal to basis.",
          "The burn was a donation to a qualified charity and was treated differently.",
          "The burn was to a contract the user did not control and the deduction was challenged."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Record the burn transaction and the basis of the tokens sent.",
          "Check the local worthless-asset or donation rules before claiming a loss.",
          "Keep the transaction hash as evidence of the burn."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is a token burn recorded for tax?",
        "a": "Sending tokens to a burn address is usually treated as a disposal with proceeds of zero, which creates a loss equal to the remaining basis, or as a charitable donation if it qualifies; burning your own tokens in a contract you control may have different rules. Record the burn transaction and its value and check the local rule before claiming a loss."
      },
      {
        "q": "Are burns tax-deductible?",
        "a": "They may be a capital loss or a donation depending on the type of burn and the jurisdiction."
      },
      {
        "q": "Does a burn to my own contract count?",
        "a": "It may not be a completed disposal if you still control the tokens."
      },
      {
        "q": "What if the token had no value?",
        "a": "The loss is limited to the value and basis at the time of disposal."
      }
    ],
    "links": [
      {
        "h": "/dev/percentage-calculator.html",
        "t": "Percentage calculator",
        "d": "Work out gains, losses and fee shares as percentages."
      },
      {
        "h": "/qa/crypto-tax-us-1099-da-what-is-reported.html",
        "t": "What does Form 1099-DA report for 2025 and 2026 sales?",
        "d": "Form 1099-DA is the IRS information return for digital asset broker transactions. It reports gross proceeds and transaction details such as…"
      },
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-read-token-transfer-logs",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I read a token transfer in an explorer's event logs?",
    "shortQ": "An ERC-20 transfer emits a Transfer event whose topics are the event signature, the from address and the to address, and whose data is the amount, so the explorer's logs tab shows the same movement as the token transfers tab but in raw form. The event signature hash identifies the event type, and the from and to are left-padded addresses in the topics, which the explorer usually decodes into readable rows.",
    "title": "Reading Token Transfer Logs on Explorers | AutoCat",
    "desc": "An ERC-20 transfer emits a Transfer event whose topics are the event signature, the from address and the to address, and whose data is the amount, so the explorer's logs tab shows the same movement…",
    "keywords": "crypto explorer read token transfer, onchain · explorers & data, how do i read a token transfer in an explorer's event logs",
    "lede": "Event logs are the authoritative record of token movements, and the Transfer event's topics and data carry the sender, receiver and amount.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An ERC-20 transfer emits a Transfer event whose topics are the event signature, the from address and the to address, and whose data is the amount, so the explorer's logs tab shows the same movement as the token transfers tab but in raw form."
      },
      {
        "b": "Common trigger.",
        "t": "The user looked at the logs tab and saw a Transfer row they did not understand."
      },
      {
        "b": "What fixes it.",
        "t": "Open the transaction's logs tab and look for the Transfer event rows."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Event logs are the authoritative record of token movements, and the Transfer event's topics and data carry the sender, receiver and amount."
        ],
        "code": {
          "lines": [
            "topic0 = keccak256('Transfer(address,address,uint256)') = 0xddf252ad...",
            "topic1 = from (padded), topic2 = to (padded), data = amount",
            "// explorer Logs tab decodes these rows"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user looked at the logs tab and saw a Transfer row they did not understand.",
          "The transfer was an internal call from a contract and the from was the contract address.",
          "The token transfer tab showed the same amount as the decoded log."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Open the transaction's logs tab and look for the Transfer event rows.",
          "Read the from, to and amount from the decoded log or the topics and data.",
          "Compare with the token transfers tab to confirm the same movement."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read a token transfer in an explorer's event logs?",
        "a": "An ERC-20 transfer emits a Transfer event whose topics are the event signature, the from address and the to address, and whose data is the amount, so the explorer's logs tab shows the same movement as the token transfers tab but in raw form. The event signature hash identifies the event type, and the from and to are left-padded addresses in the topics, which the explorer usually decodes into readable rows."
      },
      {
        "q": "What is topic0?",
        "a": "It is the hashed event signature that identifies the event type."
      },
      {
        "q": "Why is the address in the log padded?",
        "a": "Topic values are 32 bytes, so addresses are left-padded with zeros."
      },
      {
        "q": "Does every token emit the same event?",
        "a": "ERC-20 and ERC-721 use the same Transfer event signature, with ERC-721 also indexing the token id."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-token-holder-list-snapshot.html",
        "t": "How do I list the holders of an SPL token to take a snapshot or check distribution?",
        "d": "Every holder is a token account for the mint: pull them with getProgramAccounts filtered on the token program and mint (or a DAS/explorer…"
      },
      {
        "h": "/qa/solana-token-holders-concentration-metric.html",
        "t": "How do I measure token holder concentration on Solana?",
        "d": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-internal-tx-vs-trace",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "What is the difference between internal transactions and a transaction trace?",
    "shortQ": "An internal transaction is a value transfer or call made by a contract while executing a transaction, and explorers list them in a separate internal transactions tab. A trace is the full call tree of all calls and opcodes, including reverted ones, from a debug tool, so a transfer that appears as an internal tx is one node in the trace.",
    "title": "Internal Transactions vs Trace Explained | AutoCat",
    "desc": "An internal transaction is a value transfer or call made by a contract while executing a transaction, and explorers list them in a separate internal transactions tab.",
    "keywords": "crypto explorer internal tx vs, onchain · explorers & data, what is the difference between internal transactions and a transaction trace",
    "lede": "Internal transactions are the explorer's summary of contract-to-contract moves, while a trace is the complete execution tree with every call and revert.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An internal transaction is a value transfer or call made by a contract while executing a transaction, and explorers list them in a separate internal transactions tab."
      },
      {
        "b": "Most common cause.",
        "t": "The ETH arrived from a contract and the explorer showed it under internal transactions."
      },
      {
        "b": "The fix.",
        "t": "Check the internal transactions tab for contract-sent ETH and calls."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Internal transactions are the explorer's summary of contract-to-contract moves, while a trace is the complete execution tree with every call and revert."
        ],
        "code": {
          "lines": [
            "trace: tx -> call contract A -> call B -> delegatecall C",
            "internal tx: simple value transfer/call entries from the trace",
            "// debug_traceTransaction or explorer trace tools"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The ETH arrived from a contract and the explorer showed it under internal transactions.",
          "The trace showed a reverted inner call that did not appear as an internal transfer.",
          "The user checked only the main transaction value and missed the internal transfer."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the internal transactions tab for contract-sent ETH and calls.",
          "Use a trace view when you need the full call tree and revert details.",
          "Remember the main tx value is only the value sent to the top-level call."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between internal transactions and a transaction trace?",
        "a": "An internal transaction is a value transfer or call made by a contract while executing a transaction, and explorers list them in a separate internal transactions tab. A trace is the full call tree of all calls and opcodes, including reverted ones, from a debug tool, so a transfer that appears as an internal tx is one node in the trace."
      },
      {
        "q": "Is an internal transaction a separate transaction?",
        "a": "No, it is a call made inside another transaction and shares its hash."
      },
      {
        "q": "Does a trace include reverted calls?",
        "a": "Yes, traces show reverted calls with their errors, which internal transaction lists may omit."
      },
      {
        "q": "Why does an explorer show no value but ETH moved?",
        "a": "The ETH moved through an internal call, so check the internal transactions tab."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-token-holder-list-snapshot.html",
        "t": "How do I list the holders of an SPL token to take a snapshot or check distribution?",
        "d": "Every holder is a token account for the mint: pull them with getProgramAccounts filtered on the token program and mint (or a DAS/explorer…"
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      }
    ]
  },
  {
    "slug": "crypto-explorer-decode-input-data",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I decode a transaction's input data on an explorer?",
    "shortQ": "The input data starts with a 4-byte function selector that identifies the contract function, followed by the ABI-encoded arguments, and the explorer decodes it automatically when the contract is verified. If the contract is not verified, you can match the selector in a signature database or bytecode decoder, and you still need the contract's ABI to be sure of the arguments.",
    "title": "Decoding Transaction Input Data | AutoCat",
    "desc": "The input data starts with a 4-byte function selector that identifies the contract function, followed by the ABI-encoded arguments, and the explorer decodes it automatically when the contract is…",
    "keywords": "crypto explorer decode input data, onchain · explorers & data, how do i decode a transaction's input data on an explorer",
    "lede": "The selector names the function and the rest of the input is ABI-encoded arguments, so verified source or an ABI is what makes it readable.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "The input data starts with a 4-byte function selector that identifies the contract function, followed by the ABI-encoded arguments, and the explorer decodes it automatically when the contract is verified."
      },
      {
        "b": "Why it happens.",
        "t": "The contract was verified and the explorer decoded the input into the function name and arguments."
      },
      {
        "b": "What to do.",
        "t": "Read the decoded input on a verified contract's explorer page."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The selector names the function and the rest of the input is ABI-encoded arguments, so verified source or an ABI is what makes it readable."
        ],
        "code": {
          "lines": [
            "input = 0xa9059cbb + abi.encode(address, uint256)",
            "0xa9059cbb -> transfer(address,uint256)",
            "// unverified contract: match selector in a 4byte database"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The contract was verified and the explorer decoded the input into the function name and arguments.",
          "The contract was unverified and the selector matched a known function in a database.",
          "The input was for a proxy contract and the implementation's ABI was needed to decode."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the decoded input on a verified contract's explorer page.",
          "If unverified, look up the 4-byte selector and confirm the arguments.",
          "For proxies, decode with the implementation's ABI."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I decode a transaction's input data on an explorer?",
        "a": "The input data starts with a 4-byte function selector that identifies the contract function, followed by the ABI-encoded arguments, and the explorer decodes it automatically when the contract is verified. If the contract is not verified, you can match the selector in a signature database or bytecode decoder, and you still need the contract's ABI to be sure of the arguments."
      },
      {
        "q": "What is a 4-byte selector?",
        "a": "It is the first four bytes of the keccak hash of the function signature."
      },
      {
        "q": "Can a selector collide with another function?",
        "a": "Collisions are possible but rare; always verify with the contract's ABI."
      },
      {
        "q": "Why does the explorer say unable to decode?",
        "a": "The contract may be unverified or the input may be for an unknown implementation."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-confirmations-different",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "Why does the same transaction show different confirmation counts on different explorers?",
    "shortQ": "Confirmations are the current chain height minus the block the transaction was in, so an explorer either computes them live from its own node's head or shows a cached value, and nodes can be a few blocks apart. An explorer on a different network, an L2 or a testnet will also give different numbers, so check the explorer matches the chain and refresh the page.",
    "title": "Why Confirmations Differ Between Explorers | AutoCat",
    "desc": "Confirmations are the current chain height minus the block the transaction was in, so an explorer either computes them live from its own node's head or shows a cached value, and nodes can be a few…",
    "keywords": "crypto explorer confirmations different, onchain · explorers & data, why does the same transaction show different confirmation counts on different explorers",
    "lede": "Confirmations are relative to the chain head, and the head differs by node syncing and by chain, so counts vary between sites and moments.",
    "short": [
      {
        "b": "In short.",
        "t": "Confirmations are the current chain height minus the block the transaction was in, so an explorer either computes them live from its own node's head or shows a cached value, and nodes can be a few blocks apart."
      },
      {
        "b": "Usual trigger.",
        "t": "The explorer showed a stale confirmation count from before a new block arrived."
      },
      {
        "b": "How to resolve it.",
        "t": "Refresh the page to get a fresh confirmation count."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Confirmations are relative to the chain head, and the head differs by node syncing and by chain, so counts vary between sites and moments."
        ],
        "code": {
          "lines": [
            "confirmations = latestBlock - txBlock + 1",
            "// node heads differ by 1-2 blocks; refresh to update",
            "// confirm the explorer is on the right chain"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The explorer showed a stale confirmation count from before a new block arrived.",
          "The user was viewing the same address on a testnet explorer.",
          "The count updated after refreshing the page."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Refresh the page to get a fresh confirmation count.",
          "Verify the explorer's chain and network match the transaction.",
          "Use the block number and chain height rather than the count for exactness."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does the same transaction show different confirmation counts on different explorers?",
        "a": "Confirmations are the current chain height minus the block the transaction was in, so an explorer either computes them live from its own node's head or shows a cached value, and nodes can be a few blocks apart. An explorer on a different network, an L2 or a testnet will also give different numbers, so check the explorer matches the chain and refresh the page."
      },
      {
        "q": "What does one confirmation mean?",
        "a": "The transaction is included in one block, the one that contains it."
      },
      {
        "q": "Do confirmations mean finality?",
        "a": "On Ethereum, finality comes at about two epochs after inclusion; confirmations are a simpler counting measure."
      },
      {
        "q": "Why does Solana show slots not confirmations?",
        "a": "Solana finalizes differently, so explorers show the slot and the confirmation status."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      }
    ]
  },
  {
    "slug": "crypto-explorer-read-write-contract-tab",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I use the Read and Write tabs of a verified contract on an explorer?",
    "shortQ": "For a verified contract, the explorer's Read tab lets you call view functions with your inputs and see the returned values without a transaction, and the Write tab lets you send transactions to state-changing functions by connecting a wallet. The Read tab is the safe way to inspect the contract's state, while every Write call needs gas and should be checked carefully because it changes state.",
    "title": "Explorer Read and Write Contract Tabs | AutoCat",
    "desc": "For a verified contract, the explorer's Read tab lets you call view functions with your inputs and see the returned values without a transaction, and the Write tab lets you send transactions to…",
    "keywords": "crypto explorer read write contract, onchain · explorers & data, how do i use the read and write tabs of a verified contract on an explorer",
    "lede": "Read calls are free view queries, and Write calls are signed transactions from your connected wallet.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "For a verified contract, the explorer's Read tab lets you call view functions with your inputs and see the returned values without a transaction, and the Write tab lets you send transactions to state-changing functions by connecting a wallet."
      },
      {
        "b": "Common trigger.",
        "t": "The user used the Read tab to check the contract's owner and fee values for free."
      },
      {
        "b": "What fixes it.",
        "t": "Use the Read tab to inspect contract state without paying gas."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Read calls are free view queries, and Write calls are signed transactions from your connected wallet."
        ],
        "code": {
          "lines": [
            "Read tab: view/pure functions -> eth_call, no gas",
            "Write tab: connected wallet -> transaction, gas fee",
            "// verify function arguments and contract address before writing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user used the Read tab to check the contract's owner and fee values for free.",
          "The Write tab call was sent to the wrong contract because the address was a lookalike.",
          "A Write function reverted because an argument type was entered incorrectly."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the Read tab to inspect contract state without paying gas.",
          "Confirm the contract address from the official source before using Write.",
          "Check argument formats (addresses, arrays, amounts with decimals) before sending."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use the Read and Write tabs of a verified contract on an explorer?",
        "a": "For a verified contract, the explorer's Read tab lets you call view functions with your inputs and see the returned values without a transaction, and the Write tab lets you send transactions to state-changing functions by connecting a wallet. The Read tab is the safe way to inspect the contract's state, while every Write call needs gas and should be checked carefully because it changes state."
      },
      {
        "q": "Does the Read tab cost gas?",
        "a": "No, read calls are free eth_calls that do not create a transaction."
      },
      {
        "q": "Is the Write tab safe?",
        "a": "It sends a real transaction; you must verify the function and parameters before confirming."
      },
      {
        "q": "Why is the Write tab missing?",
        "a": "The contract may not be verified or may be a proxy that needs the implementation's ABI."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      }
    ]
  },
  {
    "slug": "crypto-explorer-beacon-validator-withdrawal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I read an Ethereum validator withdrawal on the beacon chain explorer?",
    "shortQ": "The beacon chain explorer shows each validator's index, withdrawal credentials, balance and a withdrawals tab that lists partial and full withdrawals with the recipient address on the execution layer. The execution-layer withdrawal is also visible as a balance transfer to that address, and the recipient is encoded in the withdrawal credentials' last 20 bytes.",
    "title": "Reading Validator Withdrawals on the Beacon Explorer | AutoCat",
    "desc": "The beacon chain explorer shows each validator's index, withdrawal credentials, balance and a withdrawals tab that lists partial and full withdrawals with the recipient address on the execution layer.",
    "keywords": "crypto explorer beacon validator withdrawal, onchain · explorers & data, how do i read an ethereum validator withdrawal on the beacon chain explorer",
    "lede": "Withdrawals appear in the beacon explorer per validator and in execution-layer blocks as withdrawals to the credential address.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The beacon chain explorer shows each validator's index, withdrawal credentials, balance and a withdrawals tab that lists partial and full withdrawals with the recipient address on the execution layer."
      },
      {
        "b": "Most common cause.",
        "t": "The user checked the beacon explorer's withdrawals tab to see the partial withdrawal to the 0x01 credential address."
      },
      {
        "b": "The fix.",
        "t": "Read the validator's withdrawal credentials and the withdrawals tab on the beacon explorer."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Withdrawals appear in the beacon explorer per validator and in execution-layer blocks as withdrawals to the credential address."
        ],
        "code": {
          "lines": [
            "withdrawal credentials: 0x01 + 11 zero bytes + 20-byte execution address",
            "beacon explorer: validator -> withdrawals tab",
            "// execution block: withdrawals[] list with recipient and amount"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user checked the beacon explorer's withdrawals tab to see the partial withdrawal to the 0x01 credential address.",
          "The withdrawal credentials were 0x00 and the validator could not withdraw to an execution address yet.",
          "The execution address did not match the withdrawal credentials' last 20 bytes."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the validator's withdrawal credentials and the withdrawals tab on the beacon explorer.",
          "Confirm the recipient address is the one encoded in the credentials.",
          "Check the execution-layer block for the withdrawal amount."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read an Ethereum validator withdrawal on the beacon chain explorer?",
        "a": "The beacon chain explorer shows each validator's index, withdrawal credentials, balance and a withdrawals tab that lists partial and full withdrawals with the recipient address on the execution layer. The execution-layer withdrawal is also visible as a balance transfer to that address, and the recipient is encoded in the withdrawal credentials' last 20 bytes."
      },
      {
        "q": "What are 0x00 vs 0x01 credentials?",
        "a": "0x01 prefix points to an execution address for withdrawals; 0x00 old credentials need changing to withdraw to execution."
      },
      {
        "q": "Are partial withdrawals shown?",
        "a": "Yes, the beacon explorer lists each withdrawal with amount and recipient."
      },
      {
        "q": "Where is the withdrawal on the execution layer?",
        "a": "In the block's withdrawals list and as an increase of the recipient's balance."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-address-lookup-table-deactivate-close-rent.html",
        "t": "How do I deactivate a Solana address lookup table and reclaim its rent?",
        "d": "An address lookup table cannot be closed in the slot it was last used to extend; you deactivate it, wait one slot after the deactivation is…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-pending-ethereum-tx",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "Why does my Ethereum transaction show pending on Etherscan?",
    "shortQ": "Etherscan shows a transaction as pending when it has seen it in the mempool but no block has included it yet, usually because its fee cap is below the base fee, an earlier nonce is missing, or the transaction was dropped and the explorer is showing a submitted record. Check the current base fee against the fee cap and the account's pending nonce, and if the transaction is not in the mempool, send a replacement.",
    "title": "Transaction Pending on Etherscan: Causes | AutoCat",
    "desc": "Etherscan shows a transaction as pending when it has seen it in the mempool but no block has included it yet, usually because its fee cap is below the base fee, an earlier nonce is missing, or the…",
    "keywords": "crypto explorer pending ethereum tx, onchain · explorers & data, why does my ethereum transaction show pending on etherscan",
    "lede": "Pending on an explorer means submitted and seen, not mined; the cause is usually fee or nonce related.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Etherscan shows a transaction as pending when it has seen it in the mempool but no block has included it yet, usually because its fee cap is below the base fee, an earlier nonce is missing, or the transaction was dropped and the explorer is showing a submitted record."
      },
      {
        "b": "Why it happens.",
        "t": "The fee cap was below the base fee for a long period and the transaction waited."
      },
      {
        "b": "What to do.",
        "t": "Check the base fee and the pending nonce before resending."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Pending on an explorer means submitted and seen, not mined; the cause is usually fee or nonce related."
        ],
        "code": {
          "lines": [
            "// checks",
            "maxFeePerGas >= current baseFee?",
            "pending nonce gap?",
            "tx still in mempool? (node getTransactionByHash)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The fee cap was below the base fee for a long period and the transaction waited.",
          "An earlier nonce was still pending and blocked this one.",
          "The transaction was dropped by nodes but the explorer kept showing pending."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the base fee and the pending nonce before resending.",
          "If the transaction is stuck, replace it with the same nonce and higher fees.",
          "Look at the explorer's drop status and the node's mempool to see if it is still there."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my Ethereum transaction show pending on Etherscan?",
        "a": "Etherscan shows a transaction as pending when it has seen it in the mempool but no block has included it yet, usually because its fee cap is below the base fee, an earlier nonce is missing, or the transaction was dropped and the explorer is showing a submitted record. Check the current base fee against the fee cap and the account's pending nonce, and if the transaction is not in the mempool, send a replacement."
      },
      {
        "q": "How long can pending last?",
        "a": "Until it is mined or dropped by nodes, which can take hours or more."
      },
      {
        "q": "Does pending cost me anything?",
        "a": "No gas is charged while the transaction is still pending in the mempool."
      },
      {
        "q": "Why is it pending with a high fee?",
        "a": "A nonce gap or a sudden base fee spike can block it despite the fee."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?",
        "d": "base64+zstd against jsonParsed on getAccountInfo"
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      }
    ]
  },
  {
    "slug": "crypto-explorer-erc20-transfer-logs-filter",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I find an address's token transfers using Transfer logs?",
    "shortQ": "A token transfer emits a Transfer event on the token contract, so you can query the chain logs for that event with the from or to topic filter set to the address, or use the explorer's token transfers tab which does the same indexing. The event signature hash is the first topic, the from and to are indexed topics, and the amount is in the data.",
    "title": "Finding Token Transfers with Transfer Logs | AutoCat",
    "desc": "A token transfer emits a Transfer event on the token contract, so you can query the chain logs for that event with the from or to topic filter set to the address, or use the explorer's token…",
    "keywords": "crypto explorer erc20 transfer logs, onchain · explorers & data, how do i find an address's token transfers using transfer logs",
    "lede": "Indexed event topics let you filter transfers by address, which is how explorers and indexers list an address's token movements.",
    "short": [
      {
        "b": "In short.",
        "t": "A token transfer emits a Transfer event on the token contract, so you can query the chain logs for that event with the from or to topic filter set to the address, or use the explorer's token transfers tab which does the same indexing."
      },
      {
        "b": "Usual trigger.",
        "t": "The user queried logs with the address as topic1 to get outgoing transfers."
      },
      {
        "b": "How to resolve it.",
        "t": "Pad the address to 32 bytes for the topic filter."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Indexed event topics let you filter transfers by address, which is how explorers and indexers list an address's token movements."
        ],
        "code": {
          "lines": [
            "eth_getLogs({ address: tokenContract, topics: [TRANSFER_SIG, paddedAddress], fromBlock, toBlock })",
            "// or explorer: address -> token transfers tab / ERC-20 transfers",
            "TRANSFER_SIG = keccak256('Transfer(address,address,uint256)')"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user queried logs with the address as topic1 to get outgoing transfers.",
          "The explorer's token transfers tab listed the same transfers for the address.",
          "The query returned no logs because the address was not padded to 32 bytes."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Pad the address to 32 bytes for the topic filter.",
          "Use the explorer's token transfers tab for a quick list.",
          "Paginate eth_getLogs dates ranges if the node has a block range limit."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find an address's token transfers using Transfer logs?",
        "a": "A token transfer emits a Transfer event on the token contract, so you can query the chain logs for that event with the from or to topic filter set to the address, or use the explorer's token transfers tab which does the same indexing. The event signature hash is the first topic, the from and to are indexed topics, and the amount is in the data."
      },
      {
        "q": "Is the Transfer event the same for all tokens?",
        "a": "ERC-20 and ERC-721 share the signature, and ERC-721 indexes the token id as topic3."
      },
      {
        "q": "Why is my address not in topic1 for incoming transfers?",
        "a": "Incoming transfers have your address in topic2 (to), not topic1 (from)."
      },
      {
        "q": "Can getLogs span a huge range?",
        "a": "Many nodes limit the block range per query, so query in smaller block chunks."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      },
      {
        "h": "/qa/solana-address-lookup-table-deactivate-close-rent.html",
        "t": "How do I deactivate a Solana address lookup table and reclaim its rent?",
        "d": "An address lookup table cannot be closed in the slot it was last used to extend; you deactivate it, wait one slot after the deactivation is…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-eth-getlogs-topics",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do eth_getLogs topic filters work?",
    "shortQ": "eth_getLogs takes an address filter and a topics array where each position matches an event field in order, topic0 is the event signature and later topics are indexed parameters; a null entry in the topics array is a wildcard for that position. You can also pass an array inside a topic position to match any of several values in that position, which is used for OR-style queries.",
    "title": "eth_getLogs Topics Filter Explained | AutoCat",
    "desc": "eth_getLogs takes an address filter and a topics array where each position matches an event field in order, topic0 is the event signature and later topics are indexed parameters; a null entry in the…",
    "keywords": "crypto explorer eth getlogs topics, onchain · explorers & data, how do eth_getlogs topic filters work",
    "lede": "The topics array is a positional filter on indexed event fields, with null wildcards and nested arrays for alternatives.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "eth_getLogs takes an address filter and a topics array where each position matches an event field in order, topic0 is the event signature and later topics are indexed parameters; a null entry in the topics array is a wildcard for that position."
      },
      {
        "b": "Common trigger.",
        "t": "The topics array had the wrong position for the indexed argument and matched nothing."
      },
      {
        "b": "What fixes it.",
        "t": "Remember topic0 is the event signature and later topics follow the indexed parameter order."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The topics array is a positional filter on indexed event fields, with null wildcards and nested arrays for alternatives."
        ],
        "code": {
          "lines": [
            "topics: [SIG, null, paddedTo]   // any from, specific to",
            "topics: [SIG, [addrA, addrB]]   // from A or B",
            "// fromBlock/toBlock with address filter"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The topics array had the wrong position for the indexed argument and matched nothing.",
          "A null entry was used as a wildcard for the from position.",
          "A nested array matched logs from either of two addresses."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Remember topic0 is the event signature and later topics follow the indexed parameter order.",
          "Use null as a wildcard position and arrays for alternatives in one position.",
          "Combine the topics filter with the address filter to narrow the scan."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do eth_getLogs topic filters work?",
        "a": "eth_getLogs takes an address filter and a topics array where each position matches an event field in order, topic0 is the event signature and later topics are indexed parameters; a null entry in the topics array is a wildcard for that position. You can also pass an array inside a topic position to match any of several values in that position, which is used for OR-style queries."
      },
      {
        "q": "How many topics can a log have?",
        "a": "A log can have up to four topics including the event signature."
      },
      {
        "q": "What does a null topic mean?",
        "a": "A null topic matches any value in that indexed parameter position."
      },
      {
        "q": "Can I filter by non-indexed data?",
        "a": "No, topics only cover indexed fields; non-indexed data is in the log data."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-getaccountinfo-base64-zstd-vs-jsonparsed.html",
        "t": "base64+zstd or jsonParsed: which getAccountInfo encoding should I ask for?",
        "d": "base64+zstd against jsonParsed on getAccountInfo"
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      }
    ]
  },
  {
    "slug": "crypto-explorer-etherscan-api-v2-multichain",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I use the Etherscan API and its multichain version?",
    "shortQ": "Etherscan's V2 unified API uses one key across the supported chains and takes a chainid parameter to select the network, so the same endpoint path returns data for Ethereum, the L2s or other chain explorers under the umbrella. Requests without a chainid default to Ethereum, and you need to check which endpoints and chains your key plan includes.",
    "title": "Etherscan API V2 Multichain Usage | AutoCat",
    "desc": "Etherscan's V2 unified API uses one key across the supported chains and takes a chainid parameter to select the network, so the same endpoint path returns data for Ethereum, the L2s or other chain…",
    "keywords": "crypto explorer etherscan api v2, onchain · explorers & data, how do i use the etherscan api and its multichain version",
    "lede": "The V2 API merges the former per-chain keys into one key with a chainid parameter per request.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Etherscan's V2 unified API uses one key across the supported chains and takes a chainid parameter to select the network, so the same endpoint path returns data for Ethereum, the L2s or other chain explorers under the umbrella."
      },
      {
        "b": "Most common cause.",
        "t": "The request used the old per-chain API key with the v2 endpoint and it was rejected."
      },
      {
        "b": "The fix.",
        "t": "Use the v2 endpoint with your one key and the chainid of the network you query."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The V2 API merges the former per-chain keys into one key with a chainid parameter per request."
        ],
        "code": {
          "lines": [
            "GET api.etherscan.io/v2/api?chainid=1&module=account&action=txlist&address=...&apikey=KEY",
            "chainid=8453 -> Base, 10 -> Optimism, 42161 -> Arbitrum",
            "// V1 per-explorer API keys are deprecated"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The request used the old per-chain API key with the v2 endpoint and it was rejected.",
          "The chainid parameter was missing and the response was for Ethereum only.",
          "The module or action was not supported on that chain's explorer."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the v2 endpoint with your one key and the chainid of the network you query.",
          "Check the module and action availability for the selected chain.",
          "Handle rate limits per your key's plan."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I use the Etherscan API and its multichain version?",
        "a": "Etherscan's V2 unified API uses one key across the supported chains and takes a chainid parameter to select the network, so the same endpoint path returns data for Ethereum, the L2s or other chain explorers under the umbrella. Requests without a chainid default to Ethereum, and you need to check which endpoints and chains your key plan includes."
      },
      {
        "q": "Do I need separate keys per chain?",
        "a": "V2 uses one key for all supported chains with the chainid parameter."
      },
      {
        "q": "How do I know the chainid?",
        "a": "Use the standard EVM chain ids, which the explorer's docs list."
      },
      {
        "q": "Is the API free?",
        "a": "There is a free tier with rate limits and paid plans for higher usage."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-address-lookup-table-deactivate-close-rent.html",
        "t": "How do I deactivate a Solana address lookup table and reclaim its rent?",
        "d": "An address lookup table cannot be closed in the slot it was last used to extend; you deactivate it, wait one slot after the deactivation is…"
      },
      {
        "h": "/qa/solana-token-holders-concentration-metric.html",
        "t": "How do I measure token holder concentration on Solana?",
        "d": "Holder concentration is measured by the share of supply held by the largest wallets after excluding the liquidity pool, exchange wallets…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-api-get-abi-source",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I fetch a contract's ABI from the explorer API?",
    "shortQ": "A verified contract's ABI is available from the explorer's API with the getsourcecode action, which returns the ABI as a JSON string alongside the source code, or from the explorer's contract page under the Code tab. The returned ABI can be used with ethers or viem to create a contract instance and call its functions.",
    "title": "Fetch Contract ABI from Explorer API | AutoCat",
    "desc": "A verified contract's ABI is available from the explorer's API with the getsourcecode action, which returns the ABI as a JSON string alongside the source code, or from the explorer's contract page…",
    "keywords": "crypto explorer api get abi, onchain · explorers & data, how do i fetch a contract's abi from the explorer api",
    "lede": "The explorer stored the ABI at verification time, so the API returns it for verified contracts only.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A verified contract's ABI is available from the explorer's API with the getsourcecode action, which returns the ABI as a JSON string alongside the source code, or from the explorer's contract page under the Code tab."
      },
      {
        "b": "Why it happens.",
        "t": "The contract was not verified and the API returned an empty or error result."
      },
      {
        "b": "What to do.",
        "t": "Request the ABI for the verified contract address and parse the returned JSON string."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The explorer stored the ABI at verification time, so the API returns it for verified contracts only."
        ],
        "code": {
          "lines": [
            "GET ?chainid=1&module=contract&action=getabi&address=0x...&apikey=KEY",
            "result -> JSON string of the ABI array",
            "// ethers: new Contract(addr, abi, provider)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The contract was not verified and the API returned an empty or error result.",
          "The result was a JSON string that needed a second parse before use.",
          "The ABI returned was for the proxy and not the implementation."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Request the ABI for the verified contract address and parse the returned JSON string.",
          "If it is a proxy, also fetch the implementation's ABI.",
          "Check the contract verification status before expecting an ABI."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I fetch a contract's ABI from the explorer API?",
        "a": "A verified contract's ABI is available from the explorer's API with the getsourcecode action, which returns the ABI as a JSON string alongside the source code, or from the explorer's contract page under the Code tab. The returned ABI can be used with ethers or viem to create a contract instance and call its functions."
      },
      {
        "q": "What if the contract is unverified?",
        "a": "The explorer has no ABI; you may decode functions by selector or ask the team."
      },
      {
        "q": "Is the ABI accurate?",
        "a": "It reflects the source submitted at verification time, so confirm it matches the deployed bytecode."
      },
      {
        "q": "Do proxy contracts return the implementation ABI?",
        "a": "No, the proxy ABI is its own; fetch the implementation address and its ABI separately."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Why is getSlot always ahead of getBlockHeight by millions?",
        "d": "Why getSlot runs ahead of getBlockHeight"
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      }
    ]
  },
  {
    "slug": "crypto-explorer-solscan-inner-instructions",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I read inner instructions on Solscan?",
    "shortQ": "A Solana transaction's top-level instructions can call programs that then call other programs, and those nested calls appear as inner instructions on Solscan's transaction page, which is where token transfers triggered by a program call are usually shown. Check the inner instructions when a transaction's top-level instruction is a swap or CPI and you want to see the actual token movements and which program made them.",
    "title": "Reading Solana Inner Instructions on Solscan | AutoCat",
    "desc": "A Solana transaction's top-level instructions can call programs that then call other programs, and those nested calls appear as inner instructions on Solscan's transaction page, which is where token…",
    "keywords": "crypto explorer solscan inner instructions, onchain · explorers & data, how do i read inner instructions on solscan",
    "lede": "Inner instructions record cross-program invocations, so the token transfers inside a swap or a program call are found there.",
    "short": [
      {
        "b": "In short.",
        "t": "A Solana transaction's top-level instructions can call programs that then call other programs, and those nested calls appear as inner instructions on Solscan's transaction page, which is where token transfers triggered by a program call are usually shown."
      },
      {
        "b": "Usual trigger.",
        "t": "The token transfer was an inner instruction of a program call and the top-level instruction list did not show it."
      },
      {
        "b": "How to resolve it.",
        "t": "Open the transaction on Solscan and expand its inner instructions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Inner instructions record cross-program invocations, so the token transfers inside a swap or a program call are found there."
        ],
        "code": {
          "lines": [
            "// Solscan tx page",
            "Instructions (top-level) -> Inner Instructions (CPI calls)",
            "// getTransaction(meta.innerInstructions)",
            "// tokenBalance changes per account"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token transfer was an inner instruction of a program call and the top-level instruction list did not show it.",
          "The inner instruction showed the attacker's program invoking the token program's transfer.",
          "The user checked inner instructions to confirm the swap route."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the transaction on Solscan and expand its inner instructions.",
          "Check the program id and accounts for each inner call.",
          "Use the token balance changes section to see net movements per account."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read inner instructions on Solscan?",
        "a": "A Solana transaction's top-level instructions can call programs that then call other programs, and those nested calls appear as inner instructions on Solscan's transaction page, which is where token transfers triggered by a program call are usually shown. Check the inner instructions when a transaction's top-level instruction is a swap or CPI and you want to see the actual token movements and which program made them."
      },
      {
        "q": "What is a CPI?",
        "a": "A cross-program invocation is one program calling another program within the same transaction."
      },
      {
        "q": "Why is the token transfer not top-level?",
        "a": "It was invoked by a program during the transaction as an inner instruction."
      },
      {
        "q": "Does innerInstructions appear in getTransaction?",
        "a": "Yes, in the transaction meta as innerInstructions alongside logs."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Why does Etherscan say the bytecode does not match when I verify a contract?",
        "d": "Verification recompiles the source with the exact compiler version, optimizer runs, EVM version, viaIR setting and constructor arguments…"
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      }
    ]
  },
  {
    "slug": "crypto-explorer-solana-token-balance-change",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I read Solana token balance changes in a transaction?",
    "shortQ": "Solana transactions include preTokenBalances and postTokenBalances for token accounts with the mint and owner, and before and after solBalances for SOL, so the difference per account shows the net flow for each party. Explorers display these as a token balance changes section, which is often clearer than reading instruction logs when programs move tokens.",
    "title": "Solana Transaction Token Balance Changes | AutoCat",
    "desc": "Solana transactions include preTokenBalances and postTokenBalances for token accounts with the mint and owner, and before and after solBalances for SOL, so the difference per account shows the net…",
    "keywords": "crypto explorer solana token balance, onchain · explorers & data, how do i read solana token balance changes in a transaction",
    "lede": "Pre and post balance snapshots per account let you compute the exact token or SOL flow for every party in the transaction.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Solana transactions include preTokenBalances and postTokenBalances for token accounts with the mint and owner, and before and after solBalances for SOL, so the difference per account shows the net flow for each party."
      },
      {
        "b": "Common trigger.",
        "t": "The token balance change showed the net amount the user received after fees and swap effects."
      },
      {
        "b": "What fixes it.",
        "t": "Compute net flows from pre and post token balances per account."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Pre and post balance snapshots per account let you compute the exact token or SOL flow for every party in the transaction."
        ],
        "code": {
          "lines": [
            "meta.preTokenBalances[] / postTokenBalances[]: { accountIndex, mint, owner, uiTokenAmount }",
            "diff = post - pre per account",
            "// SOL: preBalances[] / postBalances[]"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The token balance change showed the net amount the user received after fees and swap effects.",
          "The same mint appeared for several token accounts and the owner field identified the parties.",
          "The fee reduced the fee payer's SOL balance in addition to the transfer."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compute net flows from pre and post token balances per account.",
          "Use the owner field to map token accounts to wallets.",
          "Include the transaction fee in the SOL balance difference for the fee payer."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read Solana token balance changes in a transaction?",
        "a": "Solana transactions include preTokenBalances and postTokenBalances for token accounts with the mint and owner, and before and after solBalances for SOL, so the difference per account shows the net flow for each party. Explorers display these as a token balance changes section, which is often clearer than reading instruction logs when programs move tokens."
      },
      {
        "q": "What does accountIndex refer to?",
        "a": "It is the index into the transaction's account keys list that identifies the token account."
      },
      {
        "q": "Does the owner, not the token account, own the tokens?",
        "a": "The owner wallet or PDA controls the token account and its balance."
      },
      {
        "q": "Why does my SOL balance drop more than the transfer?",
        "a": "The fee and rent for new accounts are charged in the same transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      }
    ]
  },
  {
    "slug": "crypto-explorer-bscscan-token-approvals",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I find token approvals on BscScan?",
    "shortQ": "BscScan has a token approvals page for an address, similar to Etherscan, that lists the ERC-20 and BEP-20 allowances and NFT operator approvals with the spender and amount, and it can prepare a revoke transaction. You can also read the approvals from the Approval event logs of the token contracts for a complete history of permission changes.",
    "title": "Finding Token Approvals on BscScan | AutoCat",
    "desc": "BscScan has a token approvals page for an address, similar to Etherscan, that lists the ERC-20 and BEP-20 allowances and NFT operator approvals with the spender and amount, and it can prepare a…",
    "keywords": "crypto explorer bscscan token approvals, onchain · explorers & data, how do i find token approvals on bscscan",
    "lede": "The approvals page reads the current allowances, while the logs show every approval change over time.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BscScan has a token approvals page for an address, similar to Etherscan, that lists the ERC-20 and BEP-20 allowances and NFT operator approvals with the spender and amount, and it can prepare a revoke transaction."
      },
      {
        "b": "Most common cause.",
        "t": "The user checked the approvals page and found an unknown spender."
      },
      {
        "b": "The fix.",
        "t": "Open the token approvals page for the address on BscScan."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "The approvals page reads the current allowances, while the logs show every approval change over time."
        ],
        "code": {
          "lines": [
            "BscScan -> address -> Token Approvals",
            "// or token Approval event logs: owner, spender, value",
            "// revoke -> approve(spender, 0)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The user checked the approvals page and found an unknown spender.",
          "The approval log showed a recent unlimited approval the user did not remember.",
          "The revoke transaction was sent from the address that gave the approval."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Open the token approvals page for the address on BscScan.",
          "Review the Approval event logs for the full history of spender changes.",
          "Revoke any spender you do not recognize or no longer use."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find token approvals on BscScan?",
        "a": "BscScan has a token approvals page for an address, similar to Etherscan, that lists the ERC-20 and BEP-20 allowances and NFT operator approvals with the spender and amount, and it can prepare a revoke transaction. You can also read the approvals from the Approval event logs of the token contracts for a complete history of permission changes."
      },
      {
        "q": "Does the approvals page cover all BEP-20 tokens?",
        "a": "It covers the tokens its indexer tracks, which is most, but check the logs for certainty."
      },
      {
        "q": "Can I revoke from BscScan?",
        "a": "Yes, by connecting a wallet and sending the approve zero transaction."
      },
      {
        "q": "Are approvals on BSC separate from Ethereum?",
        "a": "Yes, each chain has its own token contracts and separate allowance values for the address."
      }
    ],
    "links": [
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "What top-holder share measures and when it misleads."
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      },
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Why does Etherscan say the bytecode does not match when I verify a contract?",
        "d": "Verification recompiles the source with the exact compiler version, optimizer runs, EVM version, viaIR setting and constructor arguments…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-block-timestamp-vs-tx-time",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "Why does a block timestamp differ from when I sent my transaction?",
    "shortQ": "A transaction's time on chain is the timestamp of the block that included it, not the moment you signed or submitted it, so a pending transaction shows the time it was mined and not when it was sent. Block timestamps are set by the block builder within protocol bounds and can differ slightly from wall clock time.",
    "title": "Block Timestamp vs Transaction Time | AutoCat",
    "desc": "A transaction's time on chain is the timestamp of the block that included it, not the moment you signed or submitted it, so a pending transaction shows the time it was mined and not when it was sent.",
    "keywords": "crypto explorer block timestamp vs, onchain · explorers & data, why does a block timestamp differ from when i sent my transaction",
    "lede": "On-chain time is the block timestamp at inclusion, while the user's local send time is not recorded in the transaction itself.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "A transaction's time on chain is the timestamp of the block that included it, not the moment you signed or submitted it, so a pending transaction shows the time it was mined and not when it was sent."
      },
      {
        "b": "Why it happens.",
        "t": "The transaction was sent at 10:00 but the on-chain time was 10:04 when it was included."
      },
      {
        "b": "What to do.",
        "t": "Use the inclusion block timestamp for on-chain records."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "On-chain time is the block timestamp at inclusion, while the user's local send time is not recorded in the transaction itself."
        ],
        "code": {
          "lines": [
            "tx timestamp = block.timestamp of the including block",
            "// block.timestamp set by proposer, bounded by protocol",
            "// pending tx has no on-chain time until mined"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The transaction was sent at 10:00 but the on-chain time was 10:04 when it was included.",
          "The block timestamp was a couple of seconds off from the user's clock.",
          "The pending transaction had no timestamp until it was mined."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the inclusion block timestamp for on-chain records.",
          "Don't compare the on-chain timestamp to your send time to detect delay.",
          "Use a block explorer's pending view to see the submission time before inclusion."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a block timestamp differ from when I sent my transaction?",
        "a": "A transaction's time on chain is the timestamp of the block that included it, not the moment you signed or submitted it, so a pending transaction shows the time it was mined and not when it was sent. Block timestamps are set by the block builder within protocol bounds and can differ slightly from wall clock time."
      },
      {
        "q": "Is block timestamp accurate?",
        "a": "It is set by the block proposer within protocol-allowed bounds and can drift slightly from real time."
      },
      {
        "q": "Why does the time change after mining?",
        "a": "Explorers often show the mined time once included, replacing the pending submission time."
      },
      {
        "q": "Can I rely on timestamps for compliance?",
        "a": "Generally yes for on-chain events, but allow for small block timestamp variance."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-address-lookup-table-deactivate-close-rent.html",
        "t": "How do I deactivate a Solana address lookup table and reclaim its rent?",
        "d": "An address lookup table cannot be closed in the slot it was last used to extend; you deactivate it, wait one slot after the deactivation is…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-reorged-transaction",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How does an explorer show a reorged transaction?",
    "shortQ": "A reorg replaces the most recent blocks with a different chain, so a transaction that was in the old branch may disappear from the canonical chain or be re-included in a later block with a different block number. Explorers mark such transactions as reorged or update the block number, and most reorgs are shallow and short, so waiting a few confirmations avoids the issue.",
    "title": "Reorged Transactions on Block Explorers | AutoCat",
    "desc": "A reorg replaces the most recent blocks with a different chain, so a transaction that was in the old branch may disappear from the canonical chain or be re-included in a later block with a different…",
    "keywords": "crypto explorer reorged transaction, onchain · explorers & data, how does an explorer show a reorged transaction",
    "lede": "A reorg moves or removes recent blocks, and the explorer reflects the canonical chain, flagging transactions whose inclusion changed.",
    "short": [
      {
        "b": "In short.",
        "t": "A reorg replaces the most recent blocks with a different chain, so a transaction that was in the old branch may disappear from the canonical chain or be re-included in a later block with a different block number."
      },
      {
        "b": "Usual trigger.",
        "t": "The transaction showed in one block and then the block number changed after a reorg."
      },
      {
        "b": "How to resolve it.",
        "t": "Wait several confirmations for large deposits before considering them final."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "A reorg moves or removes recent blocks, and the explorer reflects the canonical chain, flagging transactions whose inclusion changed."
        ],
        "code": {
          "lines": [
            "reorg depth 1-2 blocks: tx re-included in the new chain",
            "// explorer status may show reorged or update block number",
            "// wait several confirmations for high-value deposits"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The transaction showed in one block and then the block number changed after a reorg.",
          "The transaction was dropped from the canonical chain and needed to be re-sent.",
          "The exchange waited for several confirmations and avoided the reorg issue."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Wait several confirmations for large deposits before considering them final.",
          "If a transaction disappeared, check whether it was re-included in a later block.",
          "Re-send the transaction with the same nonce and higher fee if it was dropped."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does an explorer show a reorged transaction?",
        "a": "A reorg replaces the most recent blocks with a different chain, so a transaction that was in the old branch may disappear from the canonical chain or be re-included in a later block with a different block number. Explorers mark such transactions as reorged or update the block number, and most reorgs are shallow and short, so waiting a few confirmations avoids the issue."
      },
      {
        "q": "Are reorgs common on Ethereum?",
        "a": "Shallow reorgs of one or two blocks happen occasionally; deep reorgs are very rare."
      },
      {
        "q": "Does a reorg cost me fees?",
        "a": "The fee is charged on the chain that finally includes the transaction."
      },
      {
        "q": "How many confirmations are safe?",
        "a": "It depends on the amount and chain; exchanges set their own confirmation requirements."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-address-lookup-table-deactivate-close-rent.html",
        "t": "How do I deactivate a Solana address lookup table and reclaim its rent?",
        "d": "An address lookup table cannot be closed in the slot it was last used to extend; you deactivate it, wait one slot after the deactivation is…"
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      }
    ]
  },
  {
    "slug": "crypto-explorer-check-create2-deployment",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I check whether a contract was deployed with CREATE2?",
    "shortQ": "An explorer's contract page shows the creation transaction and the creator address, and you can see whether the creator is a factory contract that called CREATE2 by reading the trace and the factory's code. The contract's address will also match the CREATE2 formula with the factory address, the salt and the init code hash, which is how you verify a deterministic deployment.",
    "title": "Check If a Contract Was Deployed with CREATE2 | AutoCat",
    "desc": "An explorer's contract page shows the creation transaction and the creator address, and you can see whether the creator is a factory contract that called CREATE2 by reading the trace and the…",
    "keywords": "crypto explorer check create2 deployment, onchain · explorers & data, how do i check whether a contract was deployed with create2",
    "lede": "CREATE2 deployments come from a factory contract with a salt, so the creation trace and address formula reveal the method.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "An explorer's contract page shows the creation transaction and the creator address, and you can see whether the creator is a factory contract that called CREATE2 by reading the trace and the factory's code."
      },
      {
        "b": "Common trigger.",
        "t": "The creation transaction traced to a factory contract calling CREATE2 with a salt."
      },
      {
        "b": "What fixes it.",
        "t": "Read the creation transaction's trace to see whether a factory called CREATE2."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "CREATE2 deployments come from a factory contract with a salt, so the creation trace and address formula reveal the method."
        ],
        "code": {
          "lines": [
            "address = keccak256(0xff ++ factory ++ salt ++ keccak256(initCode))[12:]",
            "// explorer: contract -> creation tx -> trace -> creator factory",
            "// compare with factory's deployed addresses"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The creation transaction traced to a factory contract calling CREATE2 with a salt.",
          "The contract address matched the CREATE2 formula for the factory and salt.",
          "The contract was deployed by an EOA with a normal CREATE transaction and the address was nonce-based."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the creation transaction's trace to see whether a factory called CREATE2.",
          "Verify the address against the CREATE2 formula with the salt and init code.",
          "Check the factory's documentation for the salt scheme and deployment events."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I check whether a contract was deployed with CREATE2?",
        "a": "An explorer's contract page shows the creation transaction and the creator address, and you can see whether the creator is a factory contract that called CREATE2 by reading the trace and the factory's code. The contract's address will also match the CREATE2 formula with the factory address, the salt and the init code hash, which is how you verify a deterministic deployment."
      },
      {
        "q": "Can CREATE2 be used by an EOA?",
        "a": "Only a contract can execute the CREATE2 opcode; an EOA deploys with CREATE at its nonce."
      },
      {
        "q": "What is a salt?",
        "a": "It is a 32-byte value chosen by the factory that makes the target address variable."
      },
      {
        "q": "Why use CREATE2?",
        "a": "It allows deterministic addresses across chains and counterfactual deployment."
      }
    ],
    "links": [
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "What top-holder share measures and when it misleads."
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      },
      {
        "h": "/qa/solana-token-holder-list-snapshot.html",
        "t": "How do I list the holders of an SPL token to take a snapshot or check distribution?",
        "d": "Every holder is a token account for the mint: pull them with getProgramAccounts filtered on the token program and mint (or a DAS/explorer…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-proxy-implementation-address",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I find a proxy contract's implementation address on an explorer?",
    "shortQ": "A proxy delegates calls to an implementation contract stored in its storage, commonly in the EIP-1967 slot, and many explorers show a Read as Proxy or Implementation link on the contract page. You can read the implementation slot's value directly or call the proxy's implementation() getter if it has an ERC-1967 interface.",
    "title": "Find a Proxy's Implementation Address | AutoCat",
    "desc": "A proxy delegates calls to an implementation contract stored in its storage, commonly in the EIP-1967 slot, and many explorers show a Read as Proxy or Implementation link on the contract page.",
    "keywords": "crypto explorer proxy implementation address, onchain · explorers & data, how do i find a proxy contract's implementation address on an explorer",
    "lede": "The implementation address lives in a special storage slot defined by EIP-1967, which the explorer reads and displays.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A proxy delegates calls to an implementation contract stored in its storage, commonly in the EIP-1967 slot, and many explorers show a Read as Proxy or Implementation link on the contract page."
      },
      {
        "b": "Most common cause.",
        "t": "The explorer's Read as Proxy tab showed the implementation calls and state."
      },
      {
        "b": "The fix.",
        "t": "Use the explorer's proxy tab if the proxy follows a known standard."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The implementation address lives in a special storage slot defined by EIP-1967, which the explorer reads and displays."
        ],
        "code": {
          "lines": [
            "EIP-1967 impl slot: 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc",
            "eth_getStorageAt(proxy, slot) -> padded address",
            "// explorer: Read as Proxy tab"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The explorer's Read as Proxy tab showed the implementation calls and state.",
          "The proxy did not use the EIP-1967 slot and the implementation was in a custom slot.",
          "The implementation address was read from the slot and matched the explorer's link."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use the explorer's proxy tab if the proxy follows a known standard.",
          "Read the EIP-1967 slot with eth_getStorageAt for the implementation address.",
          "Ask the project for the implementation if the proxy uses a custom slot."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I find a proxy contract's implementation address on an explorer?",
        "a": "A proxy delegates calls to an implementation contract stored in its storage, commonly in the EIP-1967 slot, and many explorers show a Read as Proxy or Implementation link on the contract page. You can read the implementation slot's value directly or call the proxy's implementation() getter if it has an ERC-1967 interface."
      },
      {
        "q": "Can a proxy have multiple implementations?",
        "a": "Yes, some proxies use a beacon or a diamond pattern with multiple facets."
      },
      {
        "q": "Is the implementation upgradeable?",
        "a": "It depends on the proxy's admin logic and who controls the admin."
      },
      {
        "q": "Why can't the explorer decode the proxy?",
        "a": "It may not use a standard storage slot the explorer recognizes."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-eip1967-slots",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "What are the EIP-1967 storage slots for a proxy?",
    "shortQ": "EIP-1967 defines fixed, pseudorandom storage slots for a proxy's implementation address, admin and beacon so that they cannot collide with the implementation's own storage, and tools like explorers read these slots to display the proxy information. The slot values are the keccak hashes of names like eip1967.proxy.implementation minus one.",
    "title": "EIP-1967 Proxy Storage Slots | AutoCat",
    "desc": "EIP-1967 defines fixed, pseudorandom storage slots for a proxy's implementation address, admin and beacon so that they cannot collide with the implementation's own storage, and tools like explorers…",
    "keywords": "crypto explorer eip1967 slots, onchain · explorers & data, what are the eip-1967 storage slots for a proxy",
    "lede": "The standard places the proxy's own data in known high-entropy slots, letting tools find the implementation and admin without knowing the proxy's ABI.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "EIP-1967 defines fixed, pseudorandom storage slots for a proxy's implementation address, admin and beacon so that they cannot collide with the implementation's own storage, and tools like explorers read these slots to display the proxy information."
      },
      {
        "b": "Why it happens.",
        "t": "The explorer read the implementation and admin from the EIP-1967 slots."
      },
      {
        "b": "What to do.",
        "t": "Use the EIP-1967 slot values to read the implementation and admin with eth_getStorageAt."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "The standard places the proxy's own data in known high-entropy slots, letting tools find the implementation and admin without knowing the proxy's ABI."
        ],
        "code": {
          "lines": [
            "implementation: 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc",
            "admin:          0xb53127684a568b3173ae13b9f8a6016e243e63b6e8ee1178d6a717850b5d6103",
            "beacon:         0xa3f0ad74e5423aebfd80d3ef4346578335a9a72aeaee59ff6cb3582b35133d50"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The explorer read the implementation and admin from the EIP-1967 slots.",
          "The proxy stored the implementation in a custom slot and the explorer did not detect it.",
          "The admin slot held the proxy admin contract and it controlled upgrades."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use the EIP-1967 slot values to read the implementation and admin with eth_getStorageAt.",
          "Check the admin owner if you want to know who can upgrade the proxy.",
          "For custom proxies, read the contract source for its storage layout."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the EIP-1967 storage slots for a proxy?",
        "a": "EIP-1967 defines fixed, pseudorandom storage slots for a proxy's implementation address, admin and beacon so that they cannot collide with the implementation's own storage, and tools like explorers read these slots to display the proxy information. The slot values are the keccak hashes of names like eip1967.proxy.implementation minus one."
      },
      {
        "q": "Why not store the implementation in slot 0?",
        "a": "Slot 0 could collide with the implementation's own storage variables."
      },
      {
        "q": "Are these slots constant across proxies?",
        "a": "Yes, for proxies that follow EIP-1967; other proxy standards use different slots."
      },
      {
        "q": "What is the beacon slot for?",
        "a": "A beacon proxy reads the implementation from a separate beacon contract."
      }
    ],
    "links": [
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "What top-holder share measures and when it misleads."
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      },
      {
        "h": "/qa/solana-getsignaturesforaddress-before-until.html",
        "t": "How do I page through getSignaturesForAddress without missing rows?",
        "d": "Paging getSignaturesForAddress with before and until"
      }
    ]
  },
  {
    "slug": "crypto-explorer-sourcify-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "What is Sourcify and how does it differ from explorer verification?",
    "shortQ": "Sourcify is an open, decentralized contract verification service that matches source code with the on-chain bytecode and stores the metadata, offering an alternative to the explorer's own verification with a public API. Explorers like Etherscan still have their own verified source pages and tools; a contract can be verified on Sourcify and not on the explorer, or both.",
    "title": "Sourcify vs Explorer Contract Verification | AutoCat",
    "desc": "Sourcify is an open, decentralized contract verification service that matches source code with the on-chain bytecode and stores the metadata, offering an alternative to the explorer's own…",
    "keywords": "crypto explorer sourcify verification, onchain · explorers & data, what is sourcify and how does it differ from explorer verification",
    "lede": "Both services verify that source code matches deployed bytecode, and Sourcify is an open repository and API rather than an explorer feature.",
    "short": [
      {
        "b": "In short.",
        "t": "Sourcify is an open, decentralized contract verification service that matches source code with the on-chain bytecode and stores the metadata, offering an alternative to the explorer's own verification with a public API."
      },
      {
        "b": "Usual trigger.",
        "t": "The contract was verified on Sourcify but the explorer page showed no source."
      },
      {
        "b": "How to resolve it.",
        "t": "Check both the explorer and Sourcify for verified source."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Both services verify that source code matches deployed bytecode, and Sourcify is an open repository and API rather than an explorer feature."
        ],
        "code": {
          "lines": [
            "Sourcify: source + metadata -> match against deployed bytecode",
            "status: perfect / partial match",
            "// API: /files/... or /checkByAddress"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The contract was verified on Sourcify but the explorer page showed no source.",
          "The user used the Sourcify API to check whether the source matched the bytecode.",
          "The partial match indicated only metadata differences."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check both the explorer and Sourcify for verified source.",
          "Use the Sourcify API to confirm a contract's source match.",
          "Treat a partial match as close but review what differed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Sourcify and how does it differ from explorer verification?",
        "a": "Sourcify is an open, decentralized contract verification service that matches source code with the on-chain bytecode and stores the metadata, offering an alternative to the explorer's own verification with a public API. Explorers like Etherscan still have their own verified source pages and tools; a contract can be verified on Sourcify and not on the explorer, or both."
      },
      {
        "q": "Is Sourcify trusted?",
        "a": "It is an open verification repository; the security comes from matching source to bytecode, not from the repository."
      },
      {
        "q": "Does the explorer use Sourcify?",
        "a": "Some explorers may link to it, but each has its own verification system."
      },
      {
        "q": "Why would verification fail?",
        "a": "Compiler settings, metadata or source differences can prevent a match."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-solscan-transaction-not-found.html",
        "t": "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
        "d": "Not Found means the signature is not on that cluster yet — or it expired"
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      }
    ]
  },
  {
    "slug": "crypto-explorer-dune-dashboard-query",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I query on-chain data with Dune?",
    "shortQ": "Dune lets you write SQL against decoded on-chain tables such as transactions, logs and protocol tables, run it in a query editor and save the results into dashboards and charts that update as new blocks are indexed. You select the chain's dataset, write SQL with filters and joins, then publish a dashboard to share, or call the API to pull the query results into your own app.",
    "title": "Querying On-Chain Data with Dune | AutoCat",
    "desc": "Dune lets you write SQL against decoded on-chain tables such as transactions, logs and protocol tables, run it in a query editor and save the results into dashboards and charts that update as new…",
    "keywords": "crypto explorer dune dashboard query, onchain · explorers & data, how do i query on-chain data with dune",
    "lede": "Dune provides SQL tables from indexed chain data, so analysis is written as queries and shared as dashboards or API results.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Dune lets you write SQL against decoded on-chain tables such as transactions, logs and protocol tables, run it in a query editor and save the results into dashboards and charts that update as new blocks are indexed."
      },
      {
        "b": "Common trigger.",
        "t": "The query scanned too many rows and hit the execution limit."
      },
      {
        "b": "What fixes it.",
        "t": "Filter by time and partition columns to keep queries within the resource limits."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Dune provides SQL tables from indexed chain data, so analysis is written as queries and shared as dashboards or API results."
        ],
        "code": {
          "lines": [
            "SELECT * FROM ethereum.transactions WHERE block_time > now() - interval '1 day'",
            "// decoded protocol tables e.g. uniswap_v3_ethereum.Swap",
            "// API: dune.com results endpoint with query id"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The query scanned too many rows and hit the execution limit.",
          "The dashboard chart refreshed as new blocks were indexed.",
          "The user pulled the query results via the Dune API."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Filter by time and partition columns to keep queries within the resource limits.",
          "Use decoded protocol tables when they exist for the contract.",
          "Save queries to dashboards and use the API only for results you need."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I query on-chain data with Dune?",
        "a": "Dune lets you write SQL against decoded on-chain tables such as transactions, logs and protocol tables, run it in a query editor and save the results into dashboards and charts that update as new blocks are indexed. You select the chain's dataset, write SQL with filters and joins, then publish a dashboard to share, or call the API to pull the query results into your own app."
      },
      {
        "q": "Is Dune free?",
        "a": "There is a free tier with query limits and paid plans for more resources and API access."
      },
      {
        "q": "How fresh is Dune data?",
        "a": "It updates as blocks are indexed, typically within minutes but not instantly."
      },
      {
        "q": "Can I query new or niche contracts?",
        "a": "You may need to use raw logs or submit a contract for decoding."
      }
    ],
    "links": [
      {
        "h": "/glossary/address-lookup-table.html",
        "t": "Address lookup table",
        "d": "How v0 transactions load accounts outside the 1,232-byte limit."
      },
      {
        "h": "/qa/solana-getslot-vs-getblockheight-skipped-slots.html",
        "t": "Why is getSlot always ahead of getBlockHeight by millions?",
        "d": "Why getSlot runs ahead of getBlockHeight"
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      }
    ]
  },
  {
    "slug": "crypto-explorer-dune-decoded-tables",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "What are Dune's decoded tables and spells?",
    "shortQ": "Decoded tables are Dune's parsing of smart contract events and calls into named columns for a specific protocol and chain, while spells are curated views that normalize data across protocols or chains into a common schema. Using decoded tables saves you from raw log decoding, and spells give cross-protocol or cross-chain views for broader analysis.",
    "title": "Dune Decoded Tables and Spells Explained | AutoCat",
    "desc": "Decoded tables are Dune's parsing of smart contract events and calls into named columns for a specific protocol and chain, while spells are curated views that normalize data across protocols or…",
    "keywords": "crypto explorer dune decoded tables, onchain · explorers & data, what are dune's decoded tables and spells",
    "lede": "Decoded tables turn raw logs into readable columns, and spells are reusable abstractions built on top of them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Decoded tables are Dune's parsing of smart contract events and calls into named columns for a specific protocol and chain, while spells are curated views that normalize data across protocols or chains into a common schema."
      },
      {
        "b": "Most common cause.",
        "t": "The decoded table had columns for the protocol's event fields and a query was much simpler."
      },
      {
        "b": "The fix.",
        "t": "Prefer decoded protocol tables over raw logs for common contracts."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Decoded tables turn raw logs into readable columns, and spells are reusable abstractions built on top of them."
        ],
        "code": {
          "lines": [
            "raw: ethereum.logs",
            "decoded: uniswap_v3_ethereum.Swap (columns like amount0, amount1)",
            "spell: dex.trades (normalized across DEXes)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The decoded table had columns for the protocol's event fields and a query was much simpler.",
          "The spell normalized trades across several DEXes for a combined view.",
          "The protocol version had no decoded table and the user queried raw logs."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Prefer decoded protocol tables over raw logs for common contracts.",
          "Use spells for cross-protocol or cross-chain analysis.",
          "Check the table's documentation for column definitions and version coverage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Dune's decoded tables and spells?",
        "a": "Decoded tables are Dune's parsing of smart contract events and calls into named columns for a specific protocol and chain, while spells are curated views that normalize data across protocols or chains into a common schema. Using decoded tables saves you from raw log decoding, and spells give cross-protocol or cross-chain views for broader analysis."
      },
      {
        "q": "What is a spell?",
        "a": "A spell is a curated SQL table or view maintained by Dune or the community."
      },
      {
        "q": "Are decoded tables current?",
        "a": "They update with new blocks for the contract versions they cover."
      },
      {
        "q": "How do I request decoding?",
        "a": "Dune has a process to decode contracts not yet in its catalog."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals",
        "d": "Why the amount you send depends on the token's decimals."
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      },
      {
        "h": "/qa/solana-getblock-transactiondetails-mode.html",
        "t": "What does getBlock transactionDetails: accounts return?",
        "d": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-flipside-data",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "What is Flipside and how is its data accessed?",
    "shortQ": "Flipside offers on-chain data sets with SQL access through its web studio and an API, covering chains such as Ethereum, Solana and others with decoded tables and community queries. Its model gives users query credits and lets them publish dashboards similar to Dune, so the choice between the platforms is often about chain coverage, data freshness and pricing.",
    "title": "Flipside Crypto Data Platform Explained | AutoCat",
    "desc": "Flipside offers on-chain data sets with SQL access through its web studio and an API, covering chains such as Ethereum, Solana and others with decoded tables and community queries.",
    "keywords": "crypto explorer flipside data, onchain · explorers & data, what is flipside and how is its data accessed",
    "lede": "Flipside is a data platform with SQL over indexed chain data and an API, comparable in purpose to Dune.",
    "short": [
      {
        "b": "Direct answer.",
        "t": "Flipside offers on-chain data sets with SQL access through its web studio and an API, covering chains such as Ethereum, Solana and others with decoded tables and community queries."
      },
      {
        "b": "Why it happens.",
        "t": "The user queried Solana data on Flipside with SQL."
      },
      {
        "b": "What to do.",
        "t": "Check chain coverage and data freshness for the chains you need."
      }
    ],
    "blocks": [
      {
        "h": "What the data includes",
        "p": [
          "Flipside is a data platform with SQL over indexed chain data and an API, comparable in purpose to Dune."
        ],
        "code": {
          "lines": [
            "web studio: write SQL -> query -> dashboard",
            "API: query id -> results endpoint",
            "// chains: Ethereum, Solana, and others depending on coverage"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The user queried Solana data on Flipside with SQL.",
          "The query ran out of streaming credits on the free tier.",
          "The published dashboard updated as new data arrived."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check chain coverage and data freshness for the chains you need.",
          "Use the free tier to test and plan the credit needs before a paid plan.",
          "Query filtered time ranges to stay within the data limits."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Flipside and how is its data accessed?",
        "a": "Flipside offers on-chain data sets with SQL access through its web studio and an API, covering chains such as Ethereum, Solana and others with decoded tables and community queries. Its model gives users query credits and lets them publish dashboards similar to Dune, so the choice between the platforms is often about chain coverage, data freshness and pricing."
      },
      {
        "q": "Is Flipside free?",
        "a": "There is a free tier with limits and paid plans for more usage."
      },
      {
        "q": "Does Flipside cover Solana?",
        "a": "Yes, it has Solana data among the chains it supports for SQL queries."
      },
      {
        "q": "Can I get results via API?",
        "a": "Yes, the API returns the results of a saved query by its query id."
      }
    ],
    "links": [
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "What top-holder share measures and when it misleads."
      },
      {
        "h": "/qa/solana-gettransaction-null-status-confirmed.html",
        "t": "Why is my transaction confirmed but getTransaction returns null?",
        "d": "Why getTransaction returns null for a confirmed signature"
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-thegraph-subgraph-query",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do I query on-chain data with a The Graph subgraph?",
    "shortQ": "A subgraph indexes a contract's events into GraphQL entities, and you query them through a GraphQL endpoint with a query string, typically hosted on The Graph's decentralized network or a hosted service. Subgraphs are good for application-specific data such as positions and swaps, and you filter, sort and paginate with GraphQL where clauses.",
    "title": "Query On-Chain Data with a Subgraph | AutoCat",
    "desc": "A subgraph indexes a contract's events into GraphQL entities, and you query them through a GraphQL endpoint with a query string, typically hosted on The Graph's decentralized network or a hosted…",
    "keywords": "crypto explorer thegraph subgraph query, onchain · explorers & data, how do i query on-chain data with a the graph subgraph",
    "lede": "The subgraph maps smart contract events to GraphQL entities, and you query that indexed view rather than the raw chain.",
    "short": [
      {
        "b": "In short.",
        "t": "A subgraph indexes a contract's events into GraphQL entities, and you query them through a GraphQL endpoint with a query string, typically hosted on The Graph's decentralized network or a hosted service."
      },
      {
        "b": "Usual trigger.",
        "t": "The subgraph lagged behind the chain and the latest block was not indexed yet."
      },
      {
        "b": "How to resolve it.",
        "t": "Check the subgraph's indexed block to see how fresh the data is."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The subgraph maps smart contract events to GraphQL entities, and you query that indexed view rather than the raw chain."
        ],
        "code": {
          "lines": [
            "POST <subgraph endpoint>",
            "{ swaps(first: 10, orderBy: timestamp, orderDirection: desc, where: { pool: \"0x...\" }) { id amount0 } }",
            "// subgraph manifest maps events to entities"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The subgraph lagged behind the chain and the latest block was not indexed yet.",
          "The query used the wrong field name and returned a GraphQL error.",
          "The pagination used skip over large results and the query hit a limit."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the subgraph's indexed block to see how fresh the data is.",
          "Read the subgraph's schema to use the right entity and field names.",
          "Use cursor pagination for large result sets rather than large skips."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I query on-chain data with a The Graph subgraph?",
        "a": "A subgraph indexes a contract's events into GraphQL entities, and you query them through a GraphQL endpoint with a query string, typically hosted on The Graph's decentralized network or a hosted service. Subgraphs are good for application-specific data such as positions and swaps, and you filter, sort and paginate with GraphQL where clauses."
      },
      {
        "q": "Are subgraphs official?",
        "a": "Projects and communities publish them; check who deployed the subgraph you use."
      },
      {
        "q": "Can I query historical data?",
        "a": "Subgraphs index history from their start block, which may not cover the beginning of the chain."
      },
      {
        "q": "How is the subgraph hosted?",
        "a": "On the decentralized network with a query fee, or a hosted service in some cases."
      }
    ],
    "links": [
      {
        "h": "/glossary/holder-concentration.html",
        "t": "Holder concentration",
        "d": "What top-holder share measures and when it misleads."
      },
      {
        "h": "/qa/solana-solscan-swap-fee-breakdown-read.html",
        "t": "How do I read a Solana swap's fee on Solscan — base fee, priority fee and Jito tip?",
        "d": "On Solscan open the transaction: the Fee field is the base fee plus priority fee, the fee breakdown shows the compute unit limit, price and…"
      },
      {
        "h": "/qa/solana-holders-vs-real-owners-clusters.html",
        "t": "Why can a Solana token show hundreds of holders but only a few real owners?",
        "d": "A holder count counts token accounts, and one person can hold across dozens of wallets: a bundle or sybil cluster shows as many small…"
      }
    ]
  },
  {
    "slug": "crypto-explorer-address-labels",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Onchain · Explorers & Data",
    "question": "How do block explorers label addresses?",
    "shortQ": "Explorers attach labels to addresses such as exchange wallets, bridges, contracts and known entities, sourced from their own databases and verified submissions from projects, so a transaction shows which exchange or protocol a wallet belongs to. Labels are helpful but can be incorrect or outdated, so for contract addresses verify the source from the official project page.",
    "title": "How Explorers Label Addresses | AutoCat",
    "desc": "Explorers attach labels to addresses such as exchange wallets, bridges, contracts and known entities, sourced from their own databases and verified submissions from projects, so a transaction shows…",
    "keywords": "crypto explorer address labels, onchain · explorers & data, how do block explorers label addresses",
    "lede": "Labels are metadata from the explorer's identity database and project submissions, not part of the chain itself.",
    "short": [
      {
        "b": "Quick answer.",
        "t": "Explorers attach labels to addresses such as exchange wallets, bridges, contracts and known entities, sourced from their own databases and verified submissions from projects, so a transaction shows which exchange or protocol a wallet belongs to."
      },
      {
        "b": "Common trigger.",
        "t": "The explorer labeled an address as an exchange wallet and the deposit trace made sense."
      },
      {
        "b": "What fixes it.",
        "t": "Use explorer labels as hints and confirm important addresses on official sources."
      }
    ],
    "blocks": [
      {
        "h": "What the metric measures",
        "p": [
          "Labels are metadata from the explorer's identity database and project submissions, not part of the chain itself."
        ],
        "code": {
          "lines": [
            "explorer: address -> label (e.g. Binance 14, Uniswap V3 Router)",
            "// check label source: official submission or admin",
            "// contract addresses: confirm on project's site"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The explorer labeled an address as an exchange wallet and the deposit trace made sense.",
          "A label was outdated and the address now belonged to a different entity.",
          "The user verified a contract address on the project's official page rather than trusting the label."
        ]
      },
      {
        "h": "How to check it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use explorer labels as hints and confirm important addresses on official sources.",
          "Report wrong labels to the explorer with evidence.",
          "Do not trust a label to decide whether a contract is safe."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do block explorers label addresses?",
        "a": "Explorers attach labels to addresses such as exchange wallets, bridges, contracts and known entities, sourced from their own databases and verified submissions from projects, so a transaction shows which exchange or protocol a wallet belongs to. Labels are helpful but can be incorrect or outdated, so for contract addresses verify the source from the official project page."
      },
      {
        "q": "Can anyone add a label?",
        "a": "Explorers usually require verification or an official submission for labels."
      },
      {
        "q": "Are labels on L2s too?",
        "a": "Yes, each chain's explorer maintains its own label database for that network."
      },
      {
        "q": "What does 'unverified' next to a contract mean?",
        "a": "The source code has not been verified with the explorer, separate from any address label."
      }
    ],
    "links": [
      {
        "h": "/dev/base58.html",
        "t": "Base58 converter",
        "d": "Encode and decode the Base58 Solana addresses and signatures."
      },
      {
        "h": "/qa/solana-getblocktime-null-vs-skipped-slot.html",
        "t": "Why does getBlockTime return null or -32007 for a slot?",
        "d": "Why getBlockTime answers null or -32007"
      },
      {
        "h": "/qa/solana-getblock-transactiondetails-mode.html",
        "t": "What does getBlock transactionDetails: accounts return?",
        "d": "getBlock takes transactionDetails: \"full\" for full transactions with account keys and instructions, \"accounts\" for a version with account…"
      }
    ]
  }
];
