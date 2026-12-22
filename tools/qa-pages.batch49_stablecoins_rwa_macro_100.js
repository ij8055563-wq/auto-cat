#!/usr/bin/env node
/* =====================================================================
   Batch 49 (staged 2026-12-23): 100 crypto Q&A answers.
   Staged in drafts/qa-staged-1000 for a later single merge into
   autocat-gh/tools/. Schema matches qa-pages.batch39/batch40.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-stablecoin-usdc-blacklist-freeze-process",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How can Circle freeze USDC in a wallet and why does it happen?",
    "shortQ": "Circle's USDC contract has an admin-controlled blacklist (blacklist(address)) that can be added by the contract owner (Circle) to block an address from transferring, receiving, minting or burning USDC; it is used when law enforcement or a court orders it, or for sanctions/hacks/compromised funds. Blacklisted addresses can still hold USDC but cannot move it; Circle can later unblacklist. The USDC in that address is frozen, not seized. Circle publishes transparency reports on blacklisting activity.",
    "title": "USDC Blacklist: How Circle Freezes Addresses | AutoCat",
    "desc": "Circle's USDC contract has an admin-controlled blacklist (blacklist(address)) that can be added by the contract owner (Circle) to block an address from transferring, receiving, minting or burning…",
    "keywords": "crypto stablecoin usdc blacklist freeze, stablecoins · usdc & usdt, how can circle freeze usdc in a wallet and why does it happen",
    "lede": "USDC is a FiatToken with an owner/blacklister role; the blacklist mapping is checked in transfer/transferFrom and other functions.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Circle's USDC contract has an admin-controlled blacklist (blacklist(address)) that can be added by the contract owner (Circle) to block an address from transferring, receiving, minting or burning USDC; it is used when law enforcement or a court orders it, or for sanctions/hacks/compromised funds."
      },
      {
        "b": "Most common cause.",
        "t": "Blacklisted USDC is expected to be seized; it is frozen (unmovable) unless Circle acts."
      },
      {
        "b": "The fix.",
        "t": "If your address received sanctioned/stolen USDC, contact Circle/exchange with evidence."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "USDC is a FiatToken with an owner/blacklister role; the blacklist mapping is checked in transfer/transferFrom and other functions."
        ],
        "code": {
          "lines": [
            "// USDC (FiatToken)",
            "blacklist(address)     // owner-only",
            "unBlacklist(address)",
            "isBlacklisted(address) -> bool",
            "// checks in transfer/transferFrom/mint/burn"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Blacklisted USDC is expected to be seized; it is frozen (unmovable) unless Circle acts.",
          "The user thinks only exchanges can freeze; the issuer can freeze on-chain.",
          "The address is blacklisted because it received stolen USDC from a hack."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "If your address received sanctioned/stolen USDC, contact Circle/exchange with evidence.",
          "Keep records of funds' source (KYC) to respond to reviews.",
          "Understand that fiat-backed stablecoins are permissioned assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "How can Circle freeze USDC in a wallet and why does it happen?",
        "a": "Circle's USDC contract has an admin-controlled blacklist (blacklist(address)) that can be added by the contract owner (Circle) to block an address from transferring, receiving, minting or burning USDC; it is used when law enforcement or a court orders it, or for sanctions/hacks/compromised funds. Blacklisted addresses can still hold USDC but cannot move it; Circle can later unblacklist. The USDC in that address is frozen, not seized. Circle publishes transparency reports on blacklisting activity."
      },
      {
        "q": "Can Circle freeze USDC held by a smart contract?",
        "a": "Yes; the blacklist is per address, so contract addresses can be blacklisted too, affecting the protocol."
      },
      {
        "q": "Does Circle freeze USDT?",
        "a": "No. Circle does not freeze USDT; USDT is Tether's token and Tether keeps its own freeze list on each chain it issues on."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-stable-usdt-permit-missing-why.html",
        "t": "Why can't I use permit() with USDT on Ethereum?",
        "d": "Because Tether's USDT contract on Ethereum does not implement EIP-2612 permit(). It predates the standard and has kept the classic…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-usdt-freeze-process",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How does Tether freeze USDT and what happens to the frozen funds?",
    "shortQ": "Tether can add an address to a freeze list on its contracts (Ethereum, Tron and other chains): frozen addresses cannot send or receive USDT, used for stolen funds, sanctions or law enforcement requests. Tether has also worked with law enforcement to burn/confiscate frozen USDT and re-issue to victims in some cases, but this is discretionary and not a guaranteed recovery path. Freezing is per address and per chain; the recipient can't move it until Tether acts.",
    "title": "Tether Freeze: USDT Freeze List and Recovery by Authorities | AutoCat",
    "desc": "Tether can add an address to a freeze list on its contracts (Ethereum, Tron and other chains): frozen addresses cannot send or receive USDT, used for stolen funds, sanctions or law enforcement…",
    "keywords": "crypto stablecoin usdt freeze process, stablecoins · usdc & usdt, how does tether freeze usdt and what happens to the frozen funds",
    "lede": "Tether's token contracts include freeze/owner roles that block transfers for listed addresses; Tether's policy is to cooperate with authorities.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tether can add an address to a freeze list on its contracts (Ethereum, Tron and other chains): frozen addresses cannot send or receive USDT, used for stolen funds, sanctions or law enforcement requests."
      },
      {
        "b": "Most common cause.",
        "t": "A frozen USDT balance can't be transferred by the owner or the attacker."
      },
      {
        "b": "The fix.",
        "t": "If you're a victim, report to police and Tether with tx details."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Tether's token contracts include freeze/owner roles that block transfers for listed addresses; Tether's policy is to cooperate with authorities."
        ],
        "code": {
          "lines": [
            "// Tether freeze (per chain)",
            "freeze(address) / destroyBlackFunds(address)",
            "// frozen: transfers blocked",
            "// Tether might burn and reissue per law enforcement"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A frozen USDT balance can't be transferred by the owner or the attacker.",
          "A recovery is assumed automatic; it requires law enforcement process.",
          "USDT is frozen on one chain but the same address on another chain is not."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "If you're a victim, report to police and Tether with tx details.",
          "Check the address's freeze status on an explorer.",
          "Don't send top-ups to a frozen address."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Tether freeze USDT and what happens to the frozen funds?",
        "a": "Tether can add an address to a freeze list on its contracts (Ethereum, Tron and other chains): frozen addresses cannot send or receive USDT, used for stolen funds, sanctions or law enforcement requests. Tether has also worked with law enforcement to burn/confiscate frozen USDT and re-issue to victims in some cases, but this is discretionary and not a guaranteed recovery path. Freezing is per address and per chain; the recipient can't move it until Tether acts."
      },
      {
        "q": "Can Tether freeze USDT in my own wallet by mistake?",
        "a": "Possible in rare cases; contact Tether support with KYC/tx evidence."
      },
      {
        "q": "Does freezing transfer ownership to the victim?",
        "a": "Not automatically; Tether may burn and reissue through legal process."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usds-savings-rate-dai-difference.html",
        "t": "What is the difference between USDS and DAI, and where does the savings rate come from?",
        "d": "Sky (formerly MakerDAO) launched USDS as an upgraded stablecoin that can be converted 1:1 from DAI; DAI remains in circulation and…"
      },
      {
        "h": "/qa/crypto-stable-usdt0-omnichain-oft-explained.html",
        "t": "What is USDT0, and how is it different from bridged USDT?",
        "d": "USDT0 is an omnichain deployment of USDT built on LayerZero's OFT (Omnichain Fungible Token) standard: USDT is locked on Ethereum and USDT0…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-busd-wind-down-paxos",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What happened to BUSD and is it still safe to hold?",
    "shortQ": "BUSD (Binance USD) was issued by Paxos under the Paxos brand; in February 2023 the New York Department of Financial Services ordered Paxos to stop minting new BUSD, and Paxos continues to honor redemptions for the existing supply and support BUSD as it winds down. Binance promoted FDUSD as a replacement and auto-converted some BUSD. BUSD was backed 1:1, but its regulatory wind-down means the token is a legacy asset; holders should consider moving to actively supported stablecoins.",
    "title": "BUSD Wind-Down: Paxos Stop Minting and Redemption | AutoCat",
    "desc": "BUSD (Binance USD) was issued by Paxos under the Paxos brand; in February 2023 the New York Department of Financial Services ordered Paxos to stop minting new BUSD, and Paxos continues to honor…",
    "keywords": "crypto stablecoin busd wind down, stablecoins · usdc & usdt, what happened to busd and is it still safe to hold",
    "lede": "BUSD is a fiat-backed stablecoin whose issuer was directed to cease new issuance; the contract and redemption mechanism remain for the existing supply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BUSD (Binance USD) was issued by Paxos under the Paxos brand; in February 2023 the New York Department of Financial Services ordered Paxos to stop minting new BUSD, and Paxos continues to honor redemptions for the existing supply and support BUSD as it winds down."
      },
      {
        "b": "Most common cause.",
        "t": "BUSD is assumed to keep growing as a Binance stablecoin."
      },
      {
        "b": "The fix.",
        "t": "Check the issuer's current redemption terms before holding large BUSD."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "BUSD is a fiat-backed stablecoin whose issuer was directed to cease new issuance; the contract and redemption mechanism remain for the existing supply."
        ],
        "code": {
          "lines": [
            "// BUSD wind-down",
            "Feb 2023: NYDFS directive -> Paxos stops minting",
            "Paxos redeems existing BUSD",
            "Binance: FDUSD promoted; conversions"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "BUSD is assumed to keep growing as a Binance stablecoin.",
          "BUSD is redeemed through Binance rather than Paxos, with limits.",
          "BUSD is treated as an algorithmic stablecoin; it is fiat-backed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the issuer's current redemption terms before holding large BUSD.",
          "Prefer stablecoins with active issuance and deep liquidity.",
          "On Binance, use the official conversion to FDUSD/USDC/USDT if needed."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happened to BUSD and is it still safe to hold?",
        "a": "BUSD (Binance USD) was issued by Paxos under the Paxos brand; in February 2023 the New York Department of Financial Services ordered Paxos to stop minting new BUSD, and Paxos continues to honor redemptions for the existing supply and support BUSD as it winds down. Binance promoted FDUSD as a replacement and auto-converted some BUSD. BUSD was backed 1:1, but its regulatory wind-down means the token is a legacy asset; holders should consider moving to actively supported stablecoins."
      },
      {
        "q": "Can I still use BUSD?",
        "a": "It trades while the supply exists, but liquidity and issuer support are declining."
      },
      {
        "q": "Is FDUSD the same as BUSD?",
        "a": "No; FDUSD is issued by First Digital, a different issuer with its own reserves."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-depeg-below-dollar-cause.html",
        "t": "Why does USDT sometimes trade below $1 on exchanges?",
        "d": "USDT is redeemable 1:1 with Tether only for customers with a Tether account and meeting minimums, so for most people its price is set by…"
      },
      {
        "h": "/qa/crypto-stable-usds-savings-rate-dai-difference.html",
        "t": "What is the difference between USDS and DAI, and where does the savings rate come from?",
        "d": "Sky (formerly MakerDAO) launched USDS as an upgraded stablecoin that can be converted 1:1 from DAI; DAI remains in circulation and…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-fdusd-first-digital",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What backs FDUSD and what are the risks of holding it?",
    "shortQ": "FDUSD is issued by First Digital Trust (Hong Kong) and backed by reserves of US Treasury bills and cash/reverse repos held with custodians; it became a major Binance stablecoin after BUSD's wind-down. Risks: it is a single-issuer stablecoin with less history than USDC/USDT, its reserves depend on the issuer's custody arrangements (and attestations are periodic), and it is concentrated in Binance pairs—an issuer or exchange issue would most hurt FDUSD holders. Diversify stablecoins if you hold large amounts.",
    "title": "FDUSD: First Digital USD Reserves and Issuer Risk | AutoCat",
    "desc": "FDUSD is issued by First Digital Trust (Hong Kong) and backed by reserves of US Treasury bills and cash/reverse repos held with custodians; it became a major Binance stablecoin after BUSD's wind-down.",
    "keywords": "crypto stablecoin fdusd first digital, stablecoins · usdc & usdt, what backs fdusd and what are the risks of holding it",
    "lede": "Fiat-backed stablecoins like FDUSD rely on the issuer holding reserves and honoring 1:1 redemptions; their risk is counterparty/bankruptcy/custody, not code.",
    "short": [
      {
        "b": "The short answer.",
        "t": "FDUSD is issued by First Digital Trust (Hong Kong) and backed by reserves of US Treasury bills and cash/reverse repos held with custodians; it became a major Binance stablecoin after BUSD's wind-down."
      },
      {
        "b": "Most common cause.",
        "t": "FDUSD is assumed to have the same regulatory protection as a bank deposit."
      },
      {
        "b": "The fix.",
        "t": "Read the issuer's attestation reports and reserve breakdown."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Fiat-backed stablecoins like FDUSD rely on the issuer holding reserves and honoring 1:1 redemptions; their risk is counterparty/bankruptcy/custody, not code."
        ],
        "code": {
          "lines": [
            "// FDUSD",
            "issuer: First Digital Trust (HK)",
            "reserves: T-bills + cash/reverse repo (attested periodically)",
            "// main venue: Binance"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "FDUSD is assumed to have the same regulatory protection as a bank deposit.",
          "The attestation is assumed a full audit; it's a periodic report.",
          "FDUSD is treated as interchangeable with USDC/USDT for risk."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the issuer's attestation reports and reserve breakdown.",
          "Limit exposure to any single stablecoin issuer.",
          "Use multiple stablecoins for large balances."
        ]
      }
    ],
    "faq": [
      {
        "q": "What backs FDUSD and what are the risks of holding it?",
        "a": "FDUSD is issued by First Digital Trust (Hong Kong) and backed by reserves of US Treasury bills and cash/reverse repos held with custodians; it became a major Binance stablecoin after BUSD's wind-down. Risks: it is a single-issuer stablecoin with less history than USDC/USDT, its reserves depend on the issuer's custody arrangements (and attestations are periodic), and it is concentrated in Binance pairs—an issuer or exchange issue would most hurt FDUSD holders. Diversify stablecoins if you hold large amounts."
      },
      {
        "q": "Can FDUSD be redeemed by anyone?",
        "a": "Issuer direct redemption is for qualified customers; retail usually redeems through an exchange."
      },
      {
        "q": "Is FDUSD supported outside Binance?",
        "a": "Some DeFi pools/exchanges list it, but liquidity is concentrated on Binance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usds-savings-rate-dai-difference.html",
        "t": "What is the difference between USDS and DAI, and where does the savings rate come from?",
        "d": "Sky (formerly MakerDAO) launched USDS as an upgraded stablecoin that can be converted 1:1 from DAI; DAI remains in circulation and…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold,…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-pyusd-paypal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What is PayPal's PYUSD and how is it backed?",
    "shortQ": "PYUSD is PayPal's USD stablecoin, issued by Paxos Trust Company (regulated by NYDFS) and backed 1:1 by US dollar deposits, US Treasury bills and similar cash equivalents held in segregated accounts; monthly attestations are published. It is an ERC-20 on Ethereum and has expanded to other chains (e.g., Solana via a cross-chain representation). Its distinguishing feature is PayPal/Venmo integration for payments and transfers; availability varies by jurisdiction.",
    "title": "PYUSD: PayPal USD Issued by Paxos, Backed by Cash and T-Bills | AutoCat",
    "desc": "PYUSD is PayPal's USD stablecoin, issued by Paxos Trust Company (regulated by NYDFS) and backed 1:1 by US dollar deposits, US Treasury bills and similar cash equivalents held in segregated accounts;…",
    "keywords": "crypto stablecoin pyusd paypal, stablecoins · usdc & usdt, what is paypal's pyusd and how is it backed",
    "lede": "PYUSD is a fiat-backed token; Paxos mints/burns against reserves and PayPal's ecosystem provides distribution and redemption.",
    "short": [
      {
        "b": "The short answer.",
        "t": "PYUSD is PayPal's USD stablecoin, issued by Paxos Trust Company (regulated by NYDFS) and backed 1:1 by US dollar deposits, US Treasury bills and similar cash equivalents held in segregated accounts; monthly attestations are published."
      },
      {
        "b": "Most common cause.",
        "t": "PYUSD is available to all PayPal users worldwide; availability depends on country."
      },
      {
        "b": "The fix.",
        "t": "Check availability/redemption in your jurisdiction."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "PYUSD is a fiat-backed token; Paxos mints/burns against reserves and PayPal's ecosystem provides distribution and redemption."
        ],
        "code": {
          "lines": [
            "// PYUSD",
            "issuer: Paxos Trust",
            "backing: USD deposits + T-bills",
            "chains: Ethereum (ERC-20), Solana (bridged)",
            "// monthly attestations"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "PYUSD is available to all PayPal users worldwide; availability depends on country.",
          "PYUSD on Solana is a bridged representation and carries the bridge's risk.",
          "The yield is assumed; PYUSD itself is designed not to pay yield under US rules."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check availability/redemption in your jurisdiction.",
          "For Solana PYUSD check the bridge/issuer documentation.",
          "Read the issuer's attestations."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is PayPal's PYUSD and how is it backed?",
        "a": "PYUSD is PayPal's USD stablecoin, issued by Paxos Trust Company (regulated by NYDFS) and backed 1:1 by US dollar deposits, US Treasury bills and similar cash equivalents held in segregated accounts; monthly attestations are published. It is an ERC-20 on Ethereum and has expanded to other chains (e.g., Solana via a cross-chain representation). Its distinguishing feature is PayPal/Venmo integration for payments and transfers; availability varies by jurisdiction."
      },
      {
        "q": "Does PYUSD pay interest?",
        "a": "PYUSD is designed as a payment stablecoin without holding yield for US holders; yield comes only if you lend it in DeFi."
      },
      {
        "q": "Can PayPal freeze PYUSD?",
        "a": "Issuer/exchange controls apply; Paxos can freeze addresses as regulated issuer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      },
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-rlusd-ripple",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What is Ripple's RLUSD and where does it run?",
    "shortQ": "RLUSD is a USD stablecoin issued by Ripple (through Standard Custody & Trust Company, a NYDFS-chartered trust) backed by US dollar deposits, US Treasuries and cash equivalents held in segregated accounts with monthly attestations. It is issued natively on the XRP Ledger and Ethereum (ERC-20), allowing cross-chain use via bridges and exchanges. Its value proposition is Ripple's enterprise/payments network; risks are issuer/custody, regulatory and cross-chain bridge risks.",
    "title": "RLUSD: Ripple USD Stablecoin Backed by Cash and T-Bills | AutoCat",
    "desc": "RLUSD is a USD stablecoin issued by Ripple (through Standard Custody & Trust Company, a NYDFS-chartered trust) backed by US dollar deposits, US Treasuries and cash equivalents held in segregated…",
    "keywords": "crypto stablecoin rlusd ripple, stablecoins · usdc & usdt, what is ripple's rlusd and where does it run",
    "lede": "RLUSD is a regulated fiat-backed stablecoin with an issuer managing reserves and redemptions; the XRPL and Ethereum tokens represent the same reserve claim.",
    "short": [
      {
        "b": "The short answer.",
        "t": "RLUSD is a USD stablecoin issued by Ripple (through Standard Custody & Trust Company, a NYDFS-chartered trust) backed by US dollar deposits, US Treasuries and cash equivalents held in segregated accounts with monthly attestations."
      },
      {
        "b": "Most common cause.",
        "t": "RLUSD is assumed to be a wrapper of XRP; it's a USD stablecoin."
      },
      {
        "b": "The fix.",
        "t": "Check the attestation and redemption process."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "RLUSD is a regulated fiat-backed stablecoin with an issuer managing reserves and redemptions; the XRPL and Ethereum tokens represent the same reserve claim."
        ],
        "code": {
          "lines": [
            "// RLUSD",
            "issuer: Ripple (Standard Custody & Trust, NYDFS)",
            "chains: XRP Ledger + Ethereum",
            "backing: USD deposits, T-bills",
            "// monthly attestations"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "RLUSD is assumed to be a wrapper of XRP; it's a USD stablecoin.",
          "Bridged versions carry bridge risk.",
          "Redemption is assumed direct for retail; check the issuer's terms."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the attestation and redemption process.",
          "For cross-chain transfers, use the official bridge or an exchange.",
          "Diversify across issuers."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is Ripple's RLUSD and where does it run?",
        "a": "RLUSD is a USD stablecoin issued by Ripple (through Standard Custody & Trust Company, a NYDFS-chartered trust) backed by US dollar deposits, US Treasuries and cash equivalents held in segregated accounts with monthly attestations. It is issued natively on the XRP Ledger and Ethereum (ERC-20), allowing cross-chain use via bridges and exchanges. Its value proposition is Ripple's enterprise/payments network; risks are issuer/custody, regulatory and cross-chain bridge risks."
      },
      {
        "q": "Is RLUSD the same as XRP?",
        "a": "No; XRP is the native asset of the XRP Ledger, RLUSD is a USD stablecoin issued on it."
      },
      {
        "q": "Does RLUSD pay yield?",
        "a": "No; yield would require lending it in DeFi or an approved program."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      },
      {
        "h": "/qa/crypto-stable-usdt-permit-missing-why.html",
        "t": "Why can't I use permit() with USDT on Ethereum?",
        "d": "Because Tether's USDT contract on Ethereum does not implement EIP-2612 permit(). It predates the standard and has kept the classic…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-usde-synthetic-backing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How is USDe backed differently from USDC?",
    "shortQ": "USDC is backed by fiat reserves (cash and T-bills) held by its issuer; USDe (Ethena) is a synthetic dollar backed by crypto assets (staked ETH, BTC) held with custodians plus short perpetual futures hedges that offset price moves. USDe's peg relies on the hedge being maintained and funding/liquidation management, while USDC's relies on issuer reserves and redemption. They have different risks: USDe adds exchange/custodian/funding/derivative risk; USDC adds issuer/banking/regulatory freeze risk.",
    "title": "USDe vs USDC: Hedged Crypto Backing vs Fiat Reserve | AutoCat",
    "desc": "USDC is backed by fiat reserves (cash and T-bills) held by its issuer; USDe (Ethena) is a synthetic dollar backed by crypto assets (staked ETH, BTC) held with custodians plus short perpetual futures…",
    "keywords": "crypto stablecoin usde synthetic backing, stablecoins · usdc & usdt, how is usde backed differently from usdc",
    "lede": "USDC = claim on issuer reserves; USDe = delta-neutral crypto portfolio; both target $1 but the backing mechanics and failure modes differ.",
    "short": [
      {
        "b": "The short answer.",
        "t": "USDC is backed by fiat reserves (cash and T-bills) held by its issuer; USDe (Ethena) is a synthetic dollar backed by crypto assets (staked ETH, BTC) held with custodians plus short perpetual futures hedges that offset price moves."
      },
      {
        "b": "Most common cause.",
        "t": "USDe is assumed to be fiat-reserve backed like USDC."
      },
      {
        "b": "The fix.",
        "t": "Match stablecoin choice to your risk (issuer vs market/counterparty)."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "USDC = claim on issuer reserves; USDe = delta-neutral crypto portfolio; both target $1 but the backing mechanics and failure modes differ."
        ],
        "code": {
          "lines": [
            "USDC: fiat reserves (cash + T-bills), issuer redemption",
            "USDe: spot crypto custodied + short perps (delta neutral)",
            "// yields: USDC none; USDe funding/staking yield via sUSDe"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "USDe is assumed to be fiat-reserve backed like USDC.",
          "USDe depeg risk from funding/liquidation is ignored.",
          "USDC freeze risk is ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Match stablecoin choice to your risk (issuer vs market/counterparty).",
          "Check USDe attestations and funding rates.",
          "Diversify across types."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is USDe backed differently from USDC?",
        "a": "USDC is backed by fiat reserves (cash and T-bills) held by its issuer; USDe (Ethena) is a synthetic dollar backed by crypto assets (staked ETH, BTC) held with custodians plus short perpetual futures hedges that offset price moves. USDe's peg relies on the hedge being maintained and funding/liquidation management, while USDC's relies on issuer reserves and redemption. They have different risks: USDe adds exchange/custodian/funding/derivative risk; USDC adds issuer/banking/regulatory freeze risk."
      },
      {
        "q": "Can USDe be frozen like USDC?",
        "a": "USDe is on-chain and not centrally blacklistable in the same way, but its backing exchanges/custodians can freeze assets in extreme cases."
      },
      {
        "q": "Which is safer?",
        "a": "Neither is risk-free; they have different risk profiles (issuer/bank vs market/counterparty)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-stable-usdt0-omnichain-oft-explained.html",
        "t": "What is USDT0, and how is it different from bridged USDT?",
        "d": "USDT0 is an omnichain deployment of USDT built on LayerZero's OFT (Omnichain Fungible Token) standard: USDT is locked on Ethereum and USDT0…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-frax-collateral-backing",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What backs FRAX and how does Fraxlend work?",
    "shortQ": "FRAX was launched as a fractional-algorithmic stablecoin, but after the UST collapse it moved away from the algorithmic portion and is now backed by collateral (stablecoins, T-bills and other assets through the protocol's AMOs) with a CR (collateral ratio) managed by governance. FRAX is used in Curve pools and in Fraxlend (isolated lending markets) and Frax Ether (frxETH/sfrxETH). Risk comes from the collateral composition and governance of the protocol's collateral and AMOs.",
    "title": "FRAX Backing: Collateral, AMOs and Fraxlend Lending | AutoCat",
    "desc": "FRAX was launched as a fractional-algorithmic stablecoin, but after the UST collapse it moved away from the algorithmic portion and is now backed by collateral (stablecoins, T-bills and other assets…",
    "keywords": "crypto stablecoin frax collateral backing, stablecoins · usdc & usdt, what backs frax and how does fraxlend work",
    "lede": "FRAX's backing is the protocol's balance sheet (collateral assets minus liabilities); the mint/redeem mechanism and AMOs maintain the peg.",
    "short": [
      {
        "b": "The short answer.",
        "t": "FRAX was launched as a fractional-algorithmic stablecoin, but after the UST collapse it moved away from the algorithmic portion and is now backed by collateral (stablecoins, T-bills and other assets through the protocol's AMOs) with a CR (collateral ratio) managed by governance."
      },
      {
        "b": "Most common cause.",
        "t": "FRAX is assumed to be purely algorithmic; it's now collateral-backed."
      },
      {
        "b": "The fix.",
        "t": "Check FRAX's collateral composition and CR on the protocol dashboard."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "FRAX's backing is the protocol's balance sheet (collateral assets minus liabilities); the mint/redeem mechanism and AMOs maintain the peg."
        ],
        "code": {
          "lines": [
            "// FRAX",
            "collateral: stablecoins/T-bills/AMO positions",
            "CR managed by governance",
            "Fraxlend: isolated lending pairs",
            "frxETH/sfrxETH liquid staking"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "FRAX is assumed to be purely algorithmic; it's now collateral-backed.",
          "The collateral composition is ignored (stablecoin collateral adds issuer risk).",
          "AMO positions are assumed liquid and risk-free."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check FRAX's collateral composition and CR on the protocol dashboard.",
          "Understand the AMO strategies' risk.",
          "For Fraxlend, check the pair's collateral and LLTV."
        ]
      }
    ],
    "faq": [
      {
        "q": "What backs FRAX and how does Fraxlend work?",
        "a": "FRAX was launched as a fractional-algorithmic stablecoin, but after the UST collapse it moved away from the algorithmic portion and is now backed by collateral (stablecoins, T-bills and other assets through the protocol's AMOs) with a CR (collateral ratio) managed by governance. FRAX is used in Curve pools and in Fraxlend (isolated lending markets) and Frax Ether (frxETH/sfrxETH). Risk comes from the collateral composition and governance of the protocol's collateral and AMOs."
      },
      {
        "q": "Is FRAX decentralized?",
        "a": "Governance controls collateral/AMOs; it's a protocol-managed stablecoin, not a fiat issuer."
      },
      {
        "q": "What is an AMO?",
        "a": "Algorithmic Market Operation: protocol-controlled strategies that manage collateral/minting to support the peg and earn yield."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold,…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-lusd-liquity-stability-pool",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How does Liquity's LUSD stay at $1 and what is the Stability Pool?",
    "shortQ": "LUSD (Liquity) is a decentralized stablecoin minted against ETH collateral at a minimum collateral ratio of 110% with no interest (a one-time borrowing fee). To keep the peg: borrowers can redeem LUSD for $1 worth of ETH at face value (arbitrage), and the Stability Pool holds LUSD deposits that absorb liquidated ETH positions (depositors get the ETH at a discount). Liquity is immutable with no governance and no admin keys; risk is largely smart contract/oracle and ETH volatility.",
    "title": "LUSD: Overcollateralized ETH Vaults and Stability Pool | AutoCat",
    "desc": "LUSD (Liquity) is a decentralized stablecoin minted against ETH collateral at a minimum collateral ratio of 110% with no interest (a one-time borrowing fee).",
    "keywords": "crypto stablecoin lusd liquity stability, stablecoins · usdc & usdt, how does liquity's lusd stay at $1 and what is the stability pool",
    "lede": "Liquity's peg mechanism relies on hard redemption (LUSD → ETH at face value) and liquidations paid from the Stability Pool rather than a centralized issuer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "LUSD (Liquity) is a decentralized stablecoin minted against ETH collateral at a minimum collateral ratio of 110% with no interest (a one-time borrowing fee)."
      },
      {
        "b": "Most common cause.",
        "t": "LUSD has a fiat issuer that can freeze; it's decentralized."
      },
      {
        "b": "The fix.",
        "t": "Understand that LUSD's backing is ETH only."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Liquity's peg mechanism relies on hard redemption (LUSD → ETH at face value) and liquidations paid from the Stability Pool rather than a centralized issuer."
        ],
        "code": {
          "lines": [
            "// Liquity V1",
            "min CR 110%, fixed borrowing fee, no interest",
            "redeem LUSD -> $1 of ETH",
            "Stability Pool: liquidations offset by LUSD deposits",
            "// immutable contracts"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "LUSD has a fiat issuer that can freeze; it's decentralized.",
          "The Stability Pool is assumed risk-free; it can take losses and holds ETH.",
          "The 110% CR is assumed safe in fast crashes (redemptions/liquidations can lag)."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Understand that LUSD's backing is ETH only.",
          "Stability Pool deposits earn liquidation gains but bear ETH price risk.",
          "Check the protocol's version (V1 immutable vs V2)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Liquity's LUSD stay at $1 and what is the Stability Pool?",
        "a": "LUSD (Liquity) is a decentralized stablecoin minted against ETH collateral at a minimum collateral ratio of 110% with no interest (a one-time borrowing fee). To keep the peg: borrowers can redeem LUSD for $1 worth of ETH at face value (arbitrage), and the Stability Pool holds LUSD deposits that absorb liquidated ETH positions (depositors get the ETH at a discount). Liquity is immutable with no governance and no admin keys; risk is largely smart contract/oracle and ETH volatility."
      },
      {
        "q": "Can LUSD lose its peg?",
        "a": "It can trade below/above $1 in markets; redemption arbitrage generally pulls it back if the system is solvent."
      },
      {
        "q": "Does borrowing LUSD charge interest?",
        "a": "Liquity V1 charges a one-time borrowing fee and no ongoing interest."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
        "d": "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address"
      },
      {
        "h": "/qa/crypto-reg-us-genius-act-stablecoin-issuers.html",
        "t": "What does the US GENIUS Act require of payment stablecoin issuers?",
        "d": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers. An issuer can choose a federal route or a…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-crvusd-llamma-soft-liquidation",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How does crvUSD's LLAMMA soft liquidation work?",
    "shortQ": "crvUSD (Curve) uses crvUSD borrowing against crypto collateral with LLAMMA (Lending-Liquidating AMM Algorithm): instead of a sudden full liquidation, the borrower's collateral is progressively converted to crvUSD as the price falls through a series of AMM price ranges, and converted back to collateral if the price recovers. This soft liquidation reduces sudden liquidation penalties and lets borrowers stay in the loan longer, but the borrower can still lose collateral in deep drops and pays AMM swap fees as the band moves.",
    "title": "crvUSD: LLAMMA AMM and Continuous Soft Liquidation | AutoCat",
    "desc": "crvUSD (Curve) uses crvUSD borrowing against crypto collateral with LLAMMA (Lending-Liquidating AMM Algorithm): instead of a sudden full liquidation, the borrower's collateral is progressively…",
    "keywords": "crypto stablecoin crvusd llamma soft, stablecoins · usdc & usdt, how does crvusd's llamma soft liquidation work",
    "lede": "LLAMMA holds the collateral in a narrow-band AMM that shifts between collateral and crvUSD; the loan health is managed continuously rather than by a binary liquidation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "crvUSD (Curve) uses crvUSD borrowing against crypto collateral with LLAMMA (Lending-Liquidating AMM Algorithm): instead of a sudden full liquidation, the borrower's collateral is progressively converted to crvUSD as the price falls through a series of AMM price ranges, and converted back to collateral if the price recovers."
      },
      {
        "b": "Most common cause.",
        "t": "Soft liquidation is assumed loss-free; band conversions incur slippage and fees."
      },
      {
        "b": "The fix.",
        "t": "Use conservative collateral ratios and monitor the loan's health/bands."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "LLAMMA holds the collateral in a narrow-band AMM that shifts between collateral and crvUSD; the loan health is managed continuously rather than by a binary liquidation."
        ],
        "code": {
          "lines": [
            "// LLAMMA",
            "price falls -> collateral gradually converted to crvUSD",
            "price rises -> converted back to collateral",
            "// loses via AMM slippage/fees, not a lump penalty"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Soft liquidation is assumed loss-free; band conversions incur slippage and fees.",
          "A sharp crash can still move the price through all bands and erode collateral.",
          "The health metric of a crvUSD loan is misread; it differs from Aave's HF."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use conservative collateral ratios and monitor the loan's health/bands.",
          "Understand that LLAMMA exposure changes with price.",
          "Check the markets and LLAMMA parameters on Curve."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does crvUSD's LLAMMA soft liquidation work?",
        "a": "crvUSD (Curve) uses crvUSD borrowing against crypto collateral with LLAMMA (Lending-Liquidating AMM Algorithm): instead of a sudden full liquidation, the borrower's collateral is progressively converted to crvUSD as the price falls through a series of AMM price ranges, and converted back to collateral if the price recovers. This soft liquidation reduces sudden liquidation penalties and lets borrowers stay in the loan longer, but the borrower can still lose collateral in deep drops and pays AMM swap fees as the band moves."
      },
      {
        "q": "Can I be liquidated on crvUSD?",
        "a": "Yes, if the loan becomes unhealthy after soft liquidation steps; the protocol may have hard liquidation as a backstop in some markets."
      },
      {
        "q": "Is crvUSD overcollateralized?",
        "a": "Yes, loans are collateralized by crypto assets with a minimum collateral ratio set per market."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-reg-us-genius-act-stablecoin-issuers.html",
        "t": "What does the US GENIUS Act require of payment stablecoin issuers?",
        "d": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers. An issuer can choose a federal route or a…"
      },
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-overcollateralized-vault-mint",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How does minting a stablecoin against overcollateralized vaults work (Sky/DAI model)?",
    "shortQ": "A collateralized debt position (CDP) stablecoin like DAI/USDS (Sky, formerly MakerDAO) is minted by depositing collateral (ETH, wBTC, stETH, USDC, T-bills tokens, etc.) in a vault and borrowing DAI/USDS against it at a set liquidation ratio. Borrowers pay a stability fee (interest), and if collateral value falls below the required ratio, the vault is liquidated (collateral auctioned) to repay the debt. The stablecoin is backed by all the vaults' excess collateral and the surplus buffer.",
    "title": "CDP Stablecoins: Maker/Sky Vaults, Stability Fee and Liquidation | AutoCat",
    "desc": "A collateralized debt position (CDP) stablecoin like DAI/USDS (Sky, formerly MakerDAO) is minted by depositing collateral (ETH, wBTC, stETH, USDC, T-bills tokens, etc.) in a vault and borrowing…",
    "keywords": "crypto stablecoin overcollateralized vault mint, stablecoins · usdc & usdt, how does minting a stablecoin against overcollateralized vaults work (sky/dai model)",
    "lede": "The protocol tracks vaults with collateral and debt; the peg is supported by overcollateralization, the stability fee, the DAI Savings Rate and the Peg Stability Module (PSM) holding stablecoin reserves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A collateralized debt position (CDP) stablecoin like DAI/USDS (Sky, formerly MakerDAO) is minted by depositing collateral (ETH, wBTC, stETH, USDC, T-bills tokens, etc.) in a vault and borrowing DAI/USDS against it at a set liquidation ratio."
      },
      {
        "b": "Most common cause.",
        "t": "The vault is assumed to require no overcollateralization."
      },
      {
        "b": "The fix.",
        "t": "Keep the vault's collateral ratio comfortably above the minimum."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "The protocol tracks vaults with collateral and debt; the peg is supported by overcollateralization, the stability fee, the DAI Savings Rate and the Peg Stability Module (PSM) holding stablecoin reserves."
        ],
        "code": {
          "lines": [
            "// vault: lock collateral -> borrow DAI/USDS",
            "min collateral ratio e.g. 150%",
            "stability fee (annual %)",
            "if CR < min -> liquidation auction",
            "// PSM: swap USDC<->DAI 1:1 (fee) to support peg"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The vault is assumed to require no overcollateralization.",
          "The stability fee and PSM are ignored in peg analysis.",
          "Liquidation is assumed to happen at the exact threshold price."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Keep the vault's collateral ratio comfortably above the minimum.",
          "Check the stability fee and liquidation ratio per collateral type.",
          "Monitor with alerts."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does minting a stablecoin against overcollateralized vaults work (Sky/DAI model)?",
        "a": "A collateralized debt position (CDP) stablecoin like DAI/USDS (Sky, formerly MakerDAO) is minted by depositing collateral (ETH, wBTC, stETH, USDC, T-bills tokens, etc.) in a vault and borrowing DAI/USDS against it at a set liquidation ratio. Borrowers pay a stability fee (interest), and if collateral value falls below the required ratio, the vault is liquidated (collateral auctioned) to repay the debt. The stablecoin is backed by all the vaults' excess collateral and the surplus buffer."
      },
      {
        "q": "Can DAI/USDS depeg?",
        "a": "Yes, in stress; the PSM and arbitrage usually support the peg but can be strained."
      },
      {
        "q": "Who sets the parameters?",
        "a": "Sky governance sets stability fees, liquidation ratios and collateral types."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-reg-us-genius-act-stablecoin-issuers.html",
        "t": "What does the US GENIUS Act require of payment stablecoin issuers?",
        "d": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers. An issuer can choose a federal route or a…"
      },
      {
        "h": "/qa/crypto-stable-usdc-vs-usdt-which-safer.html",
        "t": "USDC vs USDT: what are the real differences between the two biggest stablecoins?",
        "d": "Both are fiat-backed dollar stablecoins redeemable at par through their issuers, but Circle (USDC) holds reserves mostly in cash and…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-ust-collapse-lesson",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "Why did UST collapse and how do I spot algorithmic stablecoin risk?",
    "shortQ": "Terra's UST (May 2022) tried to maintain $1 through a mint/burn arbitrage with LUNA: when UST dropped below $1, users could burn UST for $1 of LUNA, inflating LUNA's supply; a large sell pressure triggered a death spiral where LUNA's hyperinflation destroyed confidence and UST went to near zero. Red flags for algorithmic stablecoins: backing depends on a speculative token, no hard collateral/redemption, high unsustainable APY (Anchor's ~20%), and peg relies on market confidence. Prefer fiat-backed or overcollateralized stablecoins with transparent reserves.",
    "title": "UST Collapse: Algorithmic Peg Failure and Red Flags | AutoCat",
    "desc": "Terra's UST (May 2022) tried to maintain $1 through a mint/burn arbitrage with LUNA: when UST dropped below $1, users could burn UST for $1 of LUNA, inflating LUNA's supply; a large sell pressure…",
    "keywords": "crypto stablecoin ust collapse lesson, stablecoins · usdc & usdt, why did ust collapse and how do i spot algorithmic stablecoin risk",
    "lede": "Algorithmic stablecoins rely on reflexive mechanisms (mint/burn with a volatile token) rather than external collateral; reflexivity can flip from stabilization to collapse.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Terra's UST (May 2022) tried to maintain $1 through a mint/burn arbitrage with LUNA: when UST dropped below $1, users could burn UST for $1 of LUNA, inflating LUNA's supply; a large sell pressure triggered a death spiral where LUNA's hyperinflation destroyed confidence and UST went to near zero."
      },
      {
        "b": "Most common cause.",
        "t": "An algorithmic stablecoin is assumed as safe as USDC if it has a big market cap."
      },
      {
        "b": "The fix.",
        "t": "Check what backs the stablecoin (hard collateral vs another token)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Algorithmic stablecoins rely on reflexive mechanisms (mint/burn with a volatile token) rather than external collateral; reflexivity can flip from stabilization to collapse."
        ],
        "code": {
          "lines": [
            "// UST mechanism",
            "UST < $1 -> burn UST -> mint $1 of LUNA -> sell LUNA",
            "LUNA supply inflates -> price collapses -> spiral",
            "// red flags: high APY, token-backed, no hard collateral"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "An algorithmic stablecoin is assumed as safe as USDC if it has a big market cap.",
          "Anchor's 20% yield is treated as sustainable.",
          "The death spiral is assumed impossible with enough 'reserves' of the governance token."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check what backs the stablecoin (hard collateral vs another token).",
          "Be wary of unsustainable yields that attract deposits.",
          "Limit exposure to algorithmic designs."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did UST collapse and how do I spot algorithmic stablecoin risk?",
        "a": "Terra's UST (May 2022) tried to maintain $1 through a mint/burn arbitrage with LUNA: when UST dropped below $1, users could burn UST for $1 of LUNA, inflating LUNA's supply; a large sell pressure triggered a death spiral where LUNA's hyperinflation destroyed confidence and UST went to near zero. Red flags for algorithmic stablecoins: backing depends on a speculative token, no hard collateral/redemption, high unsustainable APY (Anchor's ~20%), and peg relies on market confidence. Prefer fiat-backed or overcollateralized stablecoins with transparent reserves."
      },
      {
        "q": "Are all algorithmic stablecoins doomed?",
        "a": "Not necessarily, but they carry reflexive risk; fully collateralized designs (e.g., overcollateralized vaults) are more robust."
      },
      {
        "q": "What happened to LUNA?",
        "a": "Its supply hyperinflated and the token became nearly worthless; both UST and LUNA collapsed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs and…"
      },
      {
        "h": "/qa/crypto-stable-usdc-eip-2612-permit-support.html",
        "t": "Does USDC support permit() (EIP-2612), and how does it differ from EIP-3009?",
        "d": "Yes. USDC's contract implements EIP-2612 permit(owner, spender, value, deadline, v, r, s), which lets the owner sign an approval so a…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-yield-bearing-tokens-compare",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What are yield-bearing stablecoins like sUSDe, sUSDS and sDAI?",
    "shortQ": "Yield-bearing stablecoin wrappers are tokens whose value in the underlying stablecoin grows over time: sUSDe (Ethena) earns funding/staking yield from the delta-neutral hedge; sUSDS (Sky) earns the Sky Savings Rate; sDAI earns the DAI Savings Rate; sfrxETH-type staking tokens are different (ETH). They are not $1 stable themselves—their price in the underlying increases, and their USD value depends on the underlying's peg and the yield source. Yields vary and are not guaranteed.",
    "title": "Yield-Bearing Stablecoins: sUSDe, sUSDS, sDAI Compared | AutoCat",
    "desc": "Yield-bearing stablecoin wrappers are tokens whose value in the underlying stablecoin grows over time: sUSDe (Ethena) earns funding/staking yield from the delta-neutral hedge; sUSDS (Sky) earns the…",
    "keywords": "crypto stablecoin yield bearing tokens, stablecoins · usdc & usdt, what are yield-bearing stablecoins like susde, susds and sdai",
    "lede": "These wrappers are ERC-4626 or rebasing vaults that accrue yield into the share price/exchange rate; the yield comes from the issuer/protocol's strategy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Yield-bearing stablecoin wrappers are tokens whose value in the underlying stablecoin grows over time: sUSDe (Ethena) earns funding/staking yield from the delta-neutral hedge; sUSDS (Sky) earns the Sky Savings Rate; sDAI earns the DAI Savings Rate; sfrxETH-type staking tokens are different (ETH)."
      },
      {
        "b": "Most common cause.",
        "t": "sUSDe is assumed always $1; its USDe value grows but its USD price can differ if USDe depegs."
      },
      {
        "b": "The fix.",
        "t": "Check the current yield, underlying peg and yield source."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "These wrappers are ERC-4626 or rebasing vaults that accrue yield into the share price/exchange rate; the yield comes from the issuer/protocol's strategy."
        ],
        "code": {
          "lines": [
            "sUSDe: USDe value grows (funding + staking)",
            "sUSDS: USDS value grows (Sky Savings Rate)",
            "sDAI: DAI value grows (DSR)",
            "// price in USD = rate * underlying peg"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "sUSDe is assumed always $1; its USDe value grows but its USD price can differ if USDe depegs.",
          "The yield source is assumed risk-free.",
          "Wrappers are treated as interchangeable with the underlying for lending collateral."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the current yield, underlying peg and yield source.",
          "Use the right wrapper for your goal (yield vs payments).",
          "Understand cooldowns/unstaking rules."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are yield-bearing stablecoins like sUSDe, sUSDS and sDAI?",
        "a": "Yield-bearing stablecoin wrappers are tokens whose value in the underlying stablecoin grows over time: sUSDe (Ethena) earns funding/staking yield from the delta-neutral hedge; sUSDS (Sky) earns the Sky Savings Rate; sDAI earns the DAI Savings Rate; sfrxETH-type staking tokens are different (ETH). They are not $1 stable themselves—their price in the underlying increases, and their USD value depends on the underlying's peg and the yield source. Yields vary and are not guaranteed."
      },
      {
        "q": "Can I lose money holding sUSDe?",
        "a": "If USDe's backing is stressed or its peg drops, the USD value of sUSDe can fall despite the growing exchange rate."
      },
      {
        "q": "Are these tokens good collateral?",
        "a": "Some markets accept them with specific LTVs; the lending protocol prices them by the underlying."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "How do I move USDC from Solana to Base with CCTP, and why did it fail?",
        "d": "Circle's CCTP burns USDC on Solana and mints native USDC on Base after a Circle attestation; a transfer fails when the destination domain…"
      },
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs and…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-onchain-proof-reserves-merkle",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What is proof-of-reserves and how does an on-chain Merkle proof work?",
    "shortQ": "Proof-of-reserves (PoR) shows an issuer/exchange's assets: an on-chain/auditor attestation lists wallet addresses and balances (reserves), and sometimes a Merkle tree of user liabilities lets each user verify their balance is included without revealing others. It proves assets exist at a point in time, not liabilities or ownership, and attestations are periodic snapshots; full assurance requires both assets and liabilities (and audits). For stablecoins, reserves reports list cash/T-bills with custodians and maturity.",
    "title": "Proof of Reserves: Merkle Sum Trees and Liabilities | AutoCat",
    "desc": "Proof-of-reserves (PoR) shows an issuer/exchange's assets: an on-chain/auditor attestation lists wallet addresses and balances (reserves), and sometimes a Merkle tree of user liabilities lets each…",
    "keywords": "crypto stablecoin onchain proof reserves, stablecoins · usdc & usdt, what is proof-of-reserves and how does an on-chain merkle proof work",
    "lede": "A Merkle sum tree hashes user balances (with sums) so a user can verify inclusion; reserves addresses are signed/attested by the auditor; the comparison reserves vs liabilities shows solvency.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Proof-of-reserves (PoR) shows an issuer/exchange's assets: an on-chain/auditor attestation lists wallet addresses and balances (reserves), and sometimes a Merkle tree of user liabilities lets each user verify their balance is included without revealing others."
      },
      {
        "b": "Most common cause.",
        "t": "A PoR attestation is treated as a full audit of liabilities."
      },
      {
        "b": "The fix.",
        "t": "Check both reserves and liabilities (if published) and the date."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "A Merkle sum tree hashes user balances (with sums) so a user can verify inclusion; reserves addresses are signed/attested by the auditor; the comparison reserves vs liabilities shows solvency."
        ],
        "code": {
          "lines": [
            "// user balance proof",
            "leaf = hash(userId, balance)",
            "path hashes up to root; sum of leaves = total liabilities",
            "// reserves: attested wallet addresses + balances",
            "// solvency = reserves >= liabilities"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A PoR attestation is treated as a full audit of liabilities.",
          "The snapshot date is ignored and later outflows aren't reflected.",
          "Only reserves are shown without liabilities (can't prove solvency)."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check both reserves and liabilities (if published) and the date.",
          "Look for a qualified auditor/attestation report.",
          "Understand it's a point-in-time proof."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is proof-of-reserves and how does an on-chain Merkle proof work?",
        "a": "Proof-of-reserves (PoR) shows an issuer/exchange's assets: an on-chain/auditor attestation lists wallet addresses and balances (reserves), and sometimes a Merkle tree of user liabilities lets each user verify their balance is included without revealing others. It proves assets exist at a point in time, not liabilities or ownership, and attestations are periodic snapshots; full assurance requires both assets and liabilities (and audits). For stablecoins, reserves reports list cash/T-bills with custodians and maturity."
      },
      {
        "q": "Does PoR mean the stablecoin is safe?",
        "a": "It reduces uncertainty about reserves at that date; issuer/custody/banking risks remain."
      },
      {
        "q": "Can a user verify their inclusion?",
        "a": "Yes, if the issuer provides a Merkle user-balance proof tool."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      },
      {
        "h": "/qa/crypto-reg-us-genius-act-stablecoin-issuers.html",
        "t": "What does the US GENIUS Act require of payment stablecoin issuers?",
        "d": "The GENIUS Act, signed in July 2025, creates a federal framework for payment stablecoin issuers. An issuer can choose a federal route or a…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-issuer-bank-failure-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How did the Silicon Valley Bank failure affect USDC and what does it teach?",
    "shortQ": "In March 2023 Circle disclosed that about $3.3 billion of USDC's reserves were held at Silicon Valley Bank, which failed; USDC briefly depegged to around $0.87 as traders feared losses, then recovered to $1 after US regulators guaranteed SVB depositors and Circle resumed normal redemption. Lessons: fiat-backed stablecoins carry banking/custody risk and most of the yield on reserves goes to the issuer, not holders; diversification and transparency of reserve custody matter. The depeg was a liquidity/confidence event, not a collateral failure.",
    "title": "USDC Depeg March 2023: SVB Bank Risk in Stablecoin Reserves | AutoCat",
    "desc": "In March 2023 Circle disclosed that about $3.3 billion of USDC's reserves were held at Silicon Valley Bank, which failed; USDC briefly depegged to around $0.87 as traders feared losses, then…",
    "keywords": "crypto stablecoin issuer bank failure, stablecoins · usdc & usdt, how did the silicon valley bank failure affect usdc and what does it teach",
    "lede": "Stablecoin reserves are deposited at banks and in T-bills; a bank failure can temporarily freeze part of the reserves until the deposit is recovered or guaranteed.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In March 2023 Circle disclosed that about $3.3 billion of USDC's reserves were held at Silicon Valley Bank, which failed; USDC briefly depegged to around $0.87 as traders feared losses, then recovered to $1 after US regulators guaranteed SVB depositors and Circle resumed normal redemption."
      },
      {
        "b": "Most common cause.",
        "t": "USDC is assumed risk-free because it's regulated."
      },
      {
        "b": "The fix.",
        "t": "Read reserve breakdowns (bank deposits vs T-bills)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Stablecoin reserves are deposited at banks and in T-bills; a bank failure can temporarily freeze part of the reserves until the deposit is recovered or guaranteed."
        ],
        "code": {
          "lines": [
            "// March 2023",
            "Circle: $3.3B of USDC reserves at SVB",
            "USDC traded ~$0.87 -> recovered to $1 after guarantee",
            "// lesson: reserve bank/custody risk"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "USDC is assumed risk-free because it's regulated.",
          "The bank deposit portion of reserves is ignored in risk analysis.",
          "A depeg is assumed permanent or always recovered; both are possible depending on outcomes."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read reserve breakdowns (bank deposits vs T-bills).",
          "Hold multiple stablecoins for large balances.",
          "In a depeg, check what caused it before panicking."
        ]
      }
    ],
    "faq": [
      {
        "q": "How did the Silicon Valley Bank failure affect USDC and what does it teach?",
        "a": "In March 2023 Circle disclosed that about $3.3 billion of USDC's reserves were held at Silicon Valley Bank, which failed; USDC briefly depegged to around $0.87 as traders feared losses, then recovered to $1 after US regulators guaranteed SVB depositors and Circle resumed normal redemption. Lessons: fiat-backed stablecoins carry banking/custody risk and most of the yield on reserves goes to the issuer, not holders; diversification and transparency of reserve custody matter. The depeg was a liquidity/confidence event, not a collateral failure."
      },
      {
        "q": "Did USDC holders lose money?",
        "a": "Holders who sold at the bottom lost; the peg recovered and Circle honored redemptions."
      },
      {
        "q": "Are T-bills safer than bank deposits?",
        "a": "T-bills have minimal credit risk but are subject to interest-rate/duration and custody risk; bank deposits carry bank failure risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold,…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-primary-redemption-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "How do I redeem USDC or USDT at $1 and are there fees?",
    "shortQ": "Issuer redemption (primary market) is usually for verified/qualified customers: Circle allows eligible USDC holders to redeem 1:1 for USD (subject to fees, minimums and KYC), and Tether redeems USDT 1:1 for USD for verified customers (fees and minimums apply). Retail users typically redeem through an exchange (sell at market price, possibly with fees/spread) rather than directly with the issuer. In a depeg, the primary redemption route is what anchors the price, but access can be gated.",
    "title": "Stablecoin Redemption: Primary Market, Fees and Eligibility | AutoCat",
    "desc": "Issuer redemption (primary market) is usually for verified/qualified customers: Circle allows eligible USDC holders to redeem 1:1 for USD (subject to fees, minimums and KYC), and Tether redeems USDT…",
    "keywords": "crypto stablecoin primary redemption fee, stablecoins · usdc & usdt, how do i redeem usdc or usdt at $1 and are there fees",
    "lede": "Fiat-backed stablecoins are claims on the issuer; the issuer redeems at par for verified customers, which creates the arbitrage that anchors the market price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Issuer redemption (primary market) is usually for verified/qualified customers: Circle allows eligible USDC holders to redeem 1:1 for USD (subject to fees, minimums and KYC), and Tether redeems USDT 1:1 for USD for verified customers (fees and minimums apply)."
      },
      {
        "b": "Most common cause.",
        "t": "Retail users can always redeem 1:1 directly; issuer access is gated."
      },
      {
        "b": "The fix.",
        "t": "Check the issuer's redemption policy and fees."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Fiat-backed stablecoins are claims on the issuer; the issuer redeems at par for verified customers, which creates the arbitrage that anchors the market price."
        ],
        "code": {
          "lines": [
            "// issuer redemption",
            "Circle: USDC -> USD for eligible customers (KYC/minimums/fees)",
            "Tether: USDT -> USD for verified customers",
            "// retail: exchange sell at market price"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Retail users can always redeem 1:1 directly; issuer access is gated.",
          "Redemption fees/minimums are ignored.",
          "Redemption is assumed instant; wire delays/processing apply."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the issuer's redemption policy and fees.",
          "For quick exits, compare exchange prices and fee.",
          "In a depeg, redemption at par may be the best option if eligible."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I redeem USDC or USDT at $1 and are there fees?",
        "a": "Issuer redemption (primary market) is usually for verified/qualified customers: Circle allows eligible USDC holders to redeem 1:1 for USD (subject to fees, minimums and KYC), and Tether redeems USDT 1:1 for USD for verified customers (fees and minimums apply). Retail users typically redeem through an exchange (sell at market price, possibly with fees/spread) rather than directly with the issuer. In a depeg, the primary redemption route is what anchors the price, but access can be gated."
      },
      {
        "q": "Can I redeem $100 of USDC directly?",
        "a": "Usually not; issuer direct redemption has minimums/KYC and is business-oriented. Use an exchange."
      },
      {
        "q": "Do exchanges charge for stablecoin swaps?",
        "a": "Yes. Exchanges charge trading fees or an embedded spread when you swap a stablecoin, so compare the rate you actually receive."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-trc20-vs-erc20-difference.html",
        "t": "What is the difference between USDT on Tron (TRC-20) and Ethereum (ERC-20)?",
        "d": "Both are 6-decimal tokens issued by Tether and both carry blacklist powers, but they live on different blockchains with different costs and…"
      },
      {
        "h": "/qa/crypto-stable-stablecoin-types-fiat-crypto-algo.html",
        "t": "What are the three types of stablecoins and how do their pegs work?",
        "d": "Fiat-backed stablecoins (USDC, USDT, PYUSD, FDUSD) hold cash and short-term government debt in custody and redeem at $1. Crypto-backed…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-mint-burn-issuer-supply",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What do stablecoin mint and burn transactions mean for supply?",
    "shortQ": "Fiat-backed stablecoins are minted when the issuer receives dollars/collateral and burned on redemption; mint/burn transactions appear on-chain (Mint/Burn events) and change the total supply. Analysts watch net supply changes as a signal of capital entering or leaving crypto: rising supply (net mints) often signals new liquidity being deployed, falling supply (net burns) suggests redemptions. Supply can also change across chains when the issuer rebalances inventory (mint on one chain, burn on another).",
    "title": "Stablecoin Mint and Burn: Reading Issuer Supply Changes | AutoCat",
    "desc": "Fiat-backed stablecoins are minted when the issuer receives dollars/collateral and burned on redemption; mint/burn transactions appear on-chain (Mint/Burn events) and change the total supply.",
    "keywords": "crypto stablecoin mint burn issuer, stablecoins · usdc & usdt, what do stablecoin mint and burn transactions mean for supply",
    "lede": "The issuer's treasury/custody accounts mint or burn tokens at par; total supply reflects the reserves held outside of on-chain transfers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fiat-backed stablecoins are minted when the issuer receives dollars/collateral and burned on redemption; mint/burn transactions appear on-chain (Mint/Burn events) and change the total supply."
      },
      {
        "b": "Most common cause.",
        "t": "Mint/burn transactions are assumed to be user transfers; they are issuer operations."
      },
      {
        "b": "The fix.",
        "t": "Track net supply over time and by chain."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "The issuer's treasury/custody accounts mint or burn tokens at par; total supply reflects the reserves held outside of on-chain transfers."
        ],
        "code": {
          "lines": [
            "// on-chain events",
            "mint(to, amount) / burn(amount)",
            "totalSupply() changes",
            "// net supply change = mints - burns (by issue date)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Mint/burn transactions are assumed to be user transfers; they are issuer operations.",
          "Cross-chain rebalancing (burn on A, mint on B) is counted as net new supply.",
          "A single large mint is treated as a trend."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track net supply over time and by chain.",
          "Separate rebalancing mints from net new issuance using issuer dashboards.",
          "Compare with exchange flows and price."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do stablecoin mint and burn transactions mean for supply?",
        "a": "Fiat-backed stablecoins are minted when the issuer receives dollars/collateral and burned on redemption; mint/burn transactions appear on-chain (Mint/Burn events) and change the total supply. Analysts watch net supply changes as a signal of capital entering or leaving crypto: rising supply (net mints) often signals new liquidity being deployed, falling supply (net burns) suggests redemptions. Supply can also change across chains when the issuer rebalances inventory (mint on one chain, burn on another)."
      },
      {
        "q": "Who can mint USDC/USDT?",
        "a": "Only the issuer's authorized addresses can mint, so users cannot mint or burn directly except through the issuer's redemption process."
      },
      {
        "q": "Does a mint mean buying pressure?",
        "a": "It adds liquidity that may be deployed; it isn't direct buying pressure by itself."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-permit-missing-why.html",
        "t": "Why can't I use permit() with USDT on Ethereum?",
        "d": "Because Tether's USDT contract on Ethereum does not implement EIP-2612 permit(). It predates the standard and has kept the classic…"
      },
      {
        "h": "/qa/crypto-mica-stablecoin-redemption-right.html",
        "t": "Do MiCA EMT and ART holders have a right to redeem at par?",
        "d": "Yes. An e-money token holder can redeem at any time at par value by returning the token to the issuer, and the issuer must pay in the…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-bridged-vs-issuer-native",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "What is the difference between bridged USDC (USDC.e) and native USDC?",
    "shortQ": "Native USDC is minted by Circle directly on a chain (issued by the same issuer, redeemable via Circle); bridged USDC (often USDC.e or an older bridge representation) is locked on one chain and minted by a bridge as a claim, with a different contract address and the bridge's trust assumptions. The two can trade at slightly different prices, and protocols may support one or the other; native USDC is generally preferred for new integrations, but bridged USDC may have deeper liquidity in older pools.",
    "title": "Bridged vs Native USDC: Contract, Backing and Risk | AutoCat",
    "desc": "Native USDC is minted by Circle directly on a chain (issued by the same issuer, redeemable via Circle); bridged USDC (often USDC.e or an older bridge representation) is locked on one chain and minted…",
    "keywords": "crypto stablecoin bridged vs issuer, stablecoins · usdc & usdt, what is the difference between bridged usdc (usdc.e) and native usdc",
    "lede": "Native issuance puts the reserve claim directly on the chain; bridged tokens are representations backed by locked assets in a bridge contract/validator set.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Native USDC is minted by Circle directly on a chain (issued by the same issuer, redeemable via Circle); bridged USDC (often USDC.e or an older bridge representation) is locked on one chain and minted by a bridge as a claim, with a different contract address and the bridge's trust assumptions."
      },
      {
        "b": "Most common cause.",
        "t": "USDC.e is assumed to be redeemable with Circle directly."
      },
      {
        "b": "The fix.",
        "t": "Check the token contract address and issuer on the chain."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Native issuance puts the reserve claim directly on the chain; bridged tokens are representations backed by locked assets in a bridge contract/validator set."
        ],
        "code": {
          "lines": [
            "// check contract address, not symbol",
            "native USDC: issuer-minted",
            "USDC.e: bridged representation",
            "// bridges: CCTP for native transfers"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USDC.e is assumed to be redeemable with Circle directly.",
          "A protocol accepts only native and the bridged token is stuck.",
          "The symbol USDC is trusted without checking the contract."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the token contract address and issuer on the chain.",
          "Use CCTP or the exchange for native USDC transfers.",
          "Bridge native USDC where the bridge supports it."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between bridged USDC (USDC.e) and native USDC?",
        "a": "Native USDC is minted by Circle directly on a chain (issued by the same issuer, redeemable via Circle); bridged USDC (often USDC.e or an older bridge representation) is locked on one chain and minted by a bridge as a claim, with a different contract address and the bridge's trust assumptions. The two can trade at slightly different prices, and protocols may support one or the other; native USDC is generally preferred for new integrations, but bridged USDC may have deeper liquidity in older pools."
      },
      {
        "q": "Can USDC.e be converted to native?",
        "a": "Usually via a swap on the chain's DEX (sometimes 1:1); check liquidity/price."
      },
      {
        "q": "Is bridged USDC less safe?",
        "a": "It depends on the bridge; if the bridge is compromised or paused, the bridged token can lose backing."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mica-emt-reserve-requirements.html",
        "t": "What reserve assets must back an e-money token under MiCA?",
        "d": "An EMT reserve must equal at least 100 percent of the tokens in circulation and be made up of funds in cash, deposits with credit…"
      },
      {
        "h": "/qa/crypto-stable-usdt0-omnichain-oft-explained.html",
        "t": "What is USDT0, and how is it different from bridged USDT?",
        "d": "USDT0 is an omnichain deployment of USDT built on LayerZero's OFT (Omnichain Fungible Token) standard: USDT is locked on Ethereum and USDT0…"
      }
    ]
  },
  {
    "slug": "crypto-stablecoin-pool-imbalance-depeg-slippage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · USDC & USDT",
    "question": "Why do stablecoin swaps on Curve have high slippage during a depeg?",
    "shortQ": "StableSwap pools are designed for near-1:1 prices; when one asset depegs, the pool becomes imbalanced (e.g., full of the depegged token), and swaps that would add more of the bad asset face steep slippage/fees, while trades that remove the good asset are limited by the remaining balance. This is the AMM protecting LPs by repricing the imbalanced asset; the pool's implied price for the depegged token drops, and arbitrageurs may redeem/buy at a discount. During depegs, stable pools can be drained of the good asset.",
    "title": "Curve Stable Pools in a Depeg: Imbalance and Slippage | AutoCat",
    "desc": "StableSwap pools are designed for near-1:1 prices; when one asset depegs, the pool becomes imbalanced (e.g., full of the depegged token), and swaps that would add more of the bad asset face steep…",
    "keywords": "crypto stablecoin pool imbalance depeg, stablecoins · usdc & usdt, why do stablecoin swaps on curve have high slippage during a depeg",
    "lede": "The StableSwap invariant and imbalance fees raise the marginal price of adding an already-heavy asset; liquidity providers end up holding the depegged asset.",
    "short": [
      {
        "b": "The short answer.",
        "t": "StableSwap pools are designed for near-1:1 prices; when one asset depegs, the pool becomes imbalanced (e.g., full of the depegged token), and swaps that would add more of the bad asset face steep slippage/fees, while trades that remove the good asset are limited by the remaining balance."
      },
      {
        "b": "Most common cause.",
        "t": "Stable pools are assumed to trade 1:1 during a depeg."
      },
      {
        "b": "The fix.",
        "t": "Check pool composition before swapping stables."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "The StableSwap invariant and imbalance fees raise the marginal price of adding an already-heavy asset; liquidity providers end up holding the depegged asset."
        ],
        "code": {
          "lines": [
            "// Curve stable pool",
            "pool imbalanced -> depegged token heavy",
            "swap good -> bad: price deviates from 1:1",
            "swap bad -> good: limited by good balance",
            "// LPs hold the bad asset"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Stable pools are assumed to trade 1:1 during a depeg.",
          "LPs are assumed protected; they can be left holding the depegged token.",
          "The pool's price is assumed to be the market price."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check pool composition before swapping stables.",
          "During a depeg, consider exits to the stronger asset early.",
          "LPs should understand imbalanced pool exposure."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do stablecoin swaps on Curve have high slippage during a depeg?",
        "a": "StableSwap pools are designed for near-1:1 prices; when one asset depegs, the pool becomes imbalanced (e.g., full of the depegged token), and swaps that would add more of the bad asset face steep slippage/fees, while trades that remove the good asset are limited by the remaining balance. This is the AMM protecting LPs by repricing the imbalanced asset; the pool's implied price for the depegged token drops, and arbitrageurs may redeem/buy at a discount. During depegs, stable pools can be drained of the good asset."
      },
      {
        "q": "Can a Curve pool drain completely?",
        "a": "A pool can become heavily imbalanced and the good asset can be withdrawn by arbitrageurs; full drain depends on the pool's design and the depeg's severity."
      },
      {
        "q": "Is it safe to LP stables?",
        "a": "Usually low risk, but depeg events can cause losses to LPs who hold the depegged asset."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-mica-emt-reserve-requirements.html",
        "t": "What reserve assets must back an e-money token under MiCA?",
        "d": "An EMT reserve must equal at least 100 percent of the tokens in circulation and be made up of funds in cash, deposits with credit…"
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Why is my Circle CCTP attestation still pending, and how long does it take?",
        "d": "After the source-chain burn, Circle's attester watches the chain and signs an attestation; it usually appears in minutes but waits for…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-early-warning-indicators",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "What are the early warning signs that a stablecoin is about to depeg?",
    "shortQ": "Early warnings of a depeg: a widening discount on deep pools (Curve/Uniswap) and exchanges, a spike in redemptions/burn transactions, large holders or protocols withdrawing liquidity from stable pools, a sudden rise in borrowing rates for the stablecoin, negative news about the issuer's reserves/banks/custodians, and social/regulatory events. A small discount (a few bps) can be normal; a persistent >0.5% discount across venues with heavy redemptions is a real stress signal. Watch the primary redemption window becoming gated or delayed.",
    "title": "Stablecoin Depeg Warning Signs: Pools, Redemptions, Reserves | AutoCat",
    "desc": "Early warnings of a depeg: a widening discount on deep pools (Curve/Uniswap) and exchanges, a spike in redemptions/burn transactions, large holders or protocols withdrawing liquidity from stable…",
    "keywords": "crypto depeg early warning indicators, stablecoins · dai & depeg, what are the early warning signs that a stablecoin is about to depeg",
    "lede": "The peg is enforced by arbitrage against the issuer's redemption; when redemption becomes uncertain or liquidity pools are drained, the market price discounts the asset.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Early warnings of a depeg: a widening discount on deep pools (Curve/Uniswap) and exchanges, a spike in redemptions/burn transactions, large holders or protocols withdrawing liquidity from stable pools, a sudden rise in borrowing rates for the stablecoin, negative news about the issuer's reserves/banks/custodians, and social/regulatory events."
      },
      {
        "b": "Most common cause.",
        "t": "A tiny discount is treated as depeg; normal market noise is a few bps."
      },
      {
        "b": "The fix.",
        "t": "Monitor multiple venues and the pool imbalance."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "The peg is enforced by arbitrage against the issuer's redemption; when redemption becomes uncertain or liquidity pools are drained, the market price discounts the asset."
        ],
        "code": {
          "lines": [
            "// signals",
            "Curve/Uniswap discount vs $1",
            "burn/redemption spike",
            "pool imbalance / LPs exiting",
            "borrow rate spike",
            "issuer news / custody bank trouble"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A tiny discount is treated as depeg; normal market noise is a few bps.",
          "Only the CEX price is checked and the on-chain pool discount is missed.",
          "Warnings are ignored because the stablecoin 'always' recovered before."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Monitor multiple venues and the pool imbalance.",
          "Check issuer reserve updates/attestations and custody banks.",
          "Have a plan to diversify if the discount persists."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the early warning signs that a stablecoin is about to depeg?",
        "a": "Early warnings of a depeg: a widening discount on deep pools (Curve/Uniswap) and exchanges, a spike in redemptions/burn transactions, large holders or protocols withdrawing liquidity from stable pools, a sudden rise in borrowing rates for the stablecoin, negative news about the issuer's reserves/banks/custodians, and social/regulatory events. A small discount (a few bps) can be normal; a persistent >0.5% discount across venues with heavy redemptions is a real stress signal. Watch the primary redemption window becoming gated or delayed."
      },
      {
        "q": "Is a 1% discount a depeg?",
        "a": "It is a meaningful signal; a persistent 1% discount across venues indicates stress, but it can still recover."
      },
      {
        "q": "Which signal matters most?",
        "a": "The issuer's ability to redeem at par (reserve/access) combined with on-chain pool prices."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-incident-stablecoin-depeg-exit-steps.html",
        "t": "A stablecoin is depegging — what should I do?",
        "d": "First find out why it is depegging: a temporary liquidity issue, a reserve concern, a redemption freeze or a market panic. If the issuer…"
      },
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-arbitrage-mechanics-peg-restoration",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How does arbitrage restore a stablecoin's peg?",
    "shortQ": "When a fiat-backed stablecoin trades below $1, arbitrageurs buy it cheap and redeem with the issuer at $1 (if eligible), profiting the difference; when it trades above $1, they mint new stablecoins at $1 by depositing dollars and sell them. For overcollateralized stablecoins (DAI, LUSD), the arbitrage is redemption for collateral at $1 or minting and selling. The peg holds only while this arbitrage is possible (redemption open, minting open, enough liquidity/time); frictions (gates, fees, KYC, delays) let discounts persist.",
    "title": "Depeg Arbitrage: Redemption and Minting Forces Behind $1 | AutoCat",
    "desc": "When a fiat-backed stablecoin trades below $1, arbitrageurs buy it cheap and redeem with the issuer at $1 (if eligible), profiting the difference; when it trades above $1, they mint new stablecoins…",
    "keywords": "crypto depeg arbitrage mechanics peg, stablecoins · dai & depeg, how does arbitrage restore a stablecoin's peg",
    "lede": "The issuer/protocol's primary market offers $1 conversion; the secondary market price converges to $1 as arbitrageurs close the gap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When a fiat-backed stablecoin trades below $1, arbitrageurs buy it cheap and redeem with the issuer at $1 (if eligible), profiting the difference; when it trades above $1, they mint new stablecoins at $1 by depositing dollars and sell them."
      },
      {
        "b": "Most common cause.",
        "t": "Arbitrage is assumed instant and unlimited; caps, minimums and KYC slow it."
      },
      {
        "b": "The fix.",
        "t": "Check redemption/minting terms and fees."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The issuer/protocol's primary market offers $1 conversion; the secondary market price converges to $1 as arbitrageurs close the gap."
        ],
        "code": {
          "lines": [
            "price < $1 -> buy -> redeem at $1 -> profit",
            "price > $1 -> mint at $1 -> sell -> profit",
            "// frictions: fees, KYC, delays, caps, gated redemption"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Arbitrage is assumed instant and unlimited; caps, minimums and KYC slow it.",
          "The peg is assumed to restore itself regardless of redemption access.",
          "Above-peg arbitrage is ignored (minting pressure can be limited)."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check redemption/minting terms and fees.",
          "If you want to arbitrage a depeg, confirm the issuer is honoring redemptions.",
          "Understand that gated redemption can leave a discount for days."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does arbitrage restore a stablecoin's peg?",
        "a": "When a fiat-backed stablecoin trades below $1, arbitrageurs buy it cheap and redeem with the issuer at $1 (if eligible), profiting the difference; when it trades above $1, they mint new stablecoins at $1 by depositing dollars and sell them. For overcollateralized stablecoins (DAI, LUSD), the arbitrage is redemption for collateral at $1 or minting and selling. The peg holds only while this arbitrage is possible (redemption open, minting open, enough liquidity/time); frictions (gates, fees, KYC, delays) let discounts persist."
      },
      {
        "q": "Who does the arbitrage?",
        "a": "Professional market makers and eligible institutional users; retail usually can't redeem directly with the issuer."
      },
      {
        "q": "Can a depeg become permanent?",
        "a": "Yes if the issuer's reserves are impaired (e.g., fraud or loss) and redemption at par can't be honored."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-depeg-curve.html",
        "t": "Why does a tokenized asset trade below its net asset value?",
        "d": "A tokenized asset can trade below its net asset value when holders want to exit faster than the issuer can redeem, when redemptions are…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-psm-peg-stability-module-fee",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How does the Peg Stability Module (PSM) keep DAI/USDS at $1?",
    "shortQ": "The Peg Stability Module (PSM) is a DAI/USDS contract that lets users swap other stablecoins (mostly USDC/USDT) for DAI 1:1 (minus a tin/tout fee) and back. It caps DAI's price: if DAI trades below $1, users buy cheap DAI and swap it for USDC at $1 via the PSM; if above, users swap USDC for DAI at $1 and sell DAI. The PSM's stablecoin reserves back the DAI supply (so DAI inherits some USDC issuer risk), and fees/limits are set by governance.",
    "title": "PSM: Peg Stability Module Swaps USDC to DAI 1:1 | AutoCat",
    "desc": "The Peg Stability Module (PSM) is a DAI/USDS contract that lets users swap other stablecoins (mostly USDC/USDT) for DAI 1:1 (minus a tin/tout fee) and back.",
    "keywords": "crypto depeg psm peg stability, stablecoins · dai & depeg, how does the peg stability module (psm) keep dai/usds at $1",
    "lede": "PSM holds stablecoin collateral and issues DAI at par; the arbitrage swaps between DAI and USDC anchor DAI's price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Peg Stability Module (PSM) is a DAI/USDS contract that lets users swap other stablecoins (mostly USDC/USDT) for DAI 1:1 (minus a tin/tout fee) and back."
      },
      {
        "b": "Most common cause.",
        "t": "DAI is assumed fully crypto-collateralized; the PSM makes much of it USDC-backed."
      },
      {
        "b": "The fix.",
        "t": "Read the PSM's current reserves and fees on Maker/Sky dashboards."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "PSM holds stablecoin collateral and issues DAI at par; the arbitrage swaps between DAI and USDC anchor DAI's price."
        ],
        "code": {
          "lines": [
            "// PSM",
            "swap USDC -> DAI at 1:1 minus tin fee",
            "swap DAI -> USDC at 1:1 minus tout fee",
            "// PSM USDC reserves back DAI supply"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "DAI is assumed fully crypto-collateralized; the PSM makes much of it USDC-backed.",
          "PSM fees/caps are ignored during depeg; if capped, the peg can drift.",
          "USDC depeg doesn't affect DAI (it does through PSM reserves)."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the PSM's current reserves and fees on Maker/Sky dashboards.",
          "Understand the collateral backing mix when holding DAI/USDS.",
          "Watch USDC depegs for DAI impact."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Peg Stability Module (PSM) keep DAI/USDS at $1?",
        "a": "The Peg Stability Module (PSM) is a DAI/USDS contract that lets users swap other stablecoins (mostly USDC/USDT) for DAI 1:1 (minus a tin/tout fee) and back. It caps DAI's price: if DAI trades below $1, users buy cheap DAI and swap it for USDC at $1 via the PSM; if above, users swap USDC for DAI at $1 and sell DAI. The PSM's stablecoin reserves back the DAI supply (so DAI inherits some USDC issuer risk), and fees/limits are set by governance."
      },
      {
        "q": "Does the PSM mean DAI is USDC?",
        "a": "No; DAI is the protocol's liability backed by vaults and PSM reserves; a large PSM allocation means USDC is a major collateral."
      },
      {
        "q": "What happens if USDC depegs?",
        "a": "DAI can be stressed because the PSM's USDC reserves lose value; governance can adjust parameters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-dai-peg-stability-module-psm.html",
        "t": "How does DAI keep its $1 peg with the Peg Stability Module?",
        "d": "The Peg Stability Module (PSM) lets anyone swap DAI for approved stablecoins such as USDC (and others, depending on the current…"
      },
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-curve-imbalance-price-signal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How do I read Curve pool imbalance as a depeg signal?",
    "shortQ": "Curve stable pools show the balance ratio of each asset; during a stablecoin stress, traders swap the suspect stablecoin for the stronger one, so the pool becomes heavily weighted toward the suspect token (e.g., 80% USDT after a depeg scare). The pool's swap price also deviates from 1:1 and the pool's TVL composition tells you which asset LPs are dumping. Large imbalances across deep pools (3pool, stable/ng pools) are a good real-time indicator of relative confidence, especially before exchanges show it.",
    "title": "Curve Pool Imbalance: Reading Stablecoin Depeg Pressure | AutoCat",
    "desc": "Curve stable pools show the balance ratio of each asset; during a stablecoin stress, traders swap the suspect stablecoin for the stronger one, so the pool becomes heavily weighted toward the suspect…",
    "keywords": "crypto depeg curve imbalance price, stablecoins · dai & depeg, how do i read curve pool imbalance as a depeg signal",
    "lede": "StableSwap pools rebalance via swaps; imbalance reflects demand to exchange one stablecoin for another at near-peg prices.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Curve stable pools show the balance ratio of each asset; during a stablecoin stress, traders swap the suspect stablecoin for the stronger one, so the pool becomes heavily weighted toward the suspect token (e.g., 80% USDT after a depeg scare)."
      },
      {
        "b": "Most common cause.",
        "t": "Pool imbalance is assumed to be a peg break; it's a relative-flow signal."
      },
      {
        "b": "The fix.",
        "t": "Check the largest Curve stableswap pools and their balances."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "StableSwap pools rebalance via swaps; imbalance reflects demand to exchange one stablecoin for another at near-peg prices."
        ],
        "code": {
          "lines": [
            "// Curve pool balances",
            "e.g., USDT 80% / USDC 15% / DAI 5%",
            "// suspect stablecoin heavy -> confidence loss",
            "// watch: 3pool, USDC/USDT, stable-ng pools"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Pool imbalance is assumed to be a peg break; it's a relative-flow signal.",
          "Only one pool is checked; different pools have different liquidity.",
          "Imbalance is ignored when the pool has low liquidity and is noisy."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the largest Curve stableswap pools and their balances.",
          "Compare the suspect token's price across pools/exchanges.",
          "Combine with redemption/issuer news."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I read Curve pool imbalance as a depeg signal?",
        "a": "Curve stable pools show the balance ratio of each asset; during a stablecoin stress, traders swap the suspect stablecoin for the stronger one, so the pool becomes heavily weighted toward the suspect token (e.g., 80% USDT after a depeg scare). The pool's swap price also deviates from 1:1 and the pool's TVL composition tells you which asset LPs are dumping. Large imbalances across deep pools (3pool, stable/ng pools) are a good real-time indicator of relative confidence, especially before exchanges show it."
      },
      {
        "q": "Does imbalance mean the token is insolvent?",
        "a": "Not necessarily; it reflects flows and relative trust; solvency depends on the issuer's reserves."
      },
      {
        "q": "How fast does the pool rebalance?",
        "a": "When confidence returns, arbitrageurs swap the discounted token back in."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-dai-peg-stability-module-psm.html",
        "t": "How does DAI keep its $1 peg with the Peg Stability Module?",
        "d": "The Peg Stability Module (PSM) lets anyone swap DAI for approved stablecoins such as USDC (and others, depending on the current…"
      },
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-exchange-price-vs-onchain-price",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Why does a stablecoin's exchange price differ from its on-chain DEX price during a depeg?",
    "shortQ": "During a depeg, exchange and on-chain prices can differ: exchanges may pause deposits/withdrawals of the stablecoin (trapping arbitrage), have different trading pairs/fees, or reflect local supply/demand; on-chain pools show the marginal price for the asset with on-chain liquidity. Where transfers are open, arbitrage narrows the gap (buy cheap, transfer, sell). A gap that persists suggests barriers (withdrawals paused, network congestion, KYC limits) and is a warning about exit liquidity, not a free lunch.",
    "title": "Depeg Price Gaps: CEX vs On-Chain DEX and Arbitrage Barriers | AutoCat",
    "desc": "During a depeg, exchange and on-chain prices can differ: exchanges may pause deposits/withdrawals of the stablecoin (trapping arbitrage), have different trading pairs/fees, or reflect local…",
    "keywords": "crypto depeg exchange price vs, stablecoins · dai & depeg, why does a stablecoin's exchange price differ from its on-chain dex price during a depeg",
    "lede": "Each venue is a separate market with its own order book or pool; arbitrage equalizes prices only when transfers between venues are open and cheap.",
    "short": [
      {
        "b": "The short answer.",
        "t": "During a depeg, exchange and on-chain prices can differ: exchanges may pause deposits/withdrawals of the stablecoin (trapping arbitrage), have different trading pairs/fees, or reflect local supply/demand; on-chain pools show the marginal price for the asset with on-chain liquidity."
      },
      {
        "b": "Most common cause.",
        "t": "A large price gap is assumed to be free arbitrage; transfers may be paused."
      },
      {
        "b": "The fix.",
        "t": "Compare prices across CEX and DEX and check deposit/withdrawal status."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Each venue is a separate market with its own order book or pool; arbitrage equalizes prices only when transfers between venues are open and cheap."
        ],
        "code": {
          "lines": [
            "// check: CEX price, DEX pool price, premiums/discounts",
            "// barriers: paused withdrawals/deposits, fees, chain congestion",
            "// gap persists -> exit friction"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A large price gap is assumed to be free arbitrage; transfers may be paused.",
          "One venue's price is taken as the 'true' peg.",
          "Withdrawal limits/fees are ignored."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare prices across CEX and DEX and check deposit/withdrawal status.",
          "If you need to exit, confirm the exit rail is open.",
          "Treat persistent gaps as a liquidity warning."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does a stablecoin's exchange price differ from its on-chain DEX price during a depeg?",
        "a": "During a depeg, exchange and on-chain prices can differ: exchanges may pause deposits/withdrawals of the stablecoin (trapping arbitrage), have different trading pairs/fees, or reflect local supply/demand; on-chain pools show the marginal price for the asset with on-chain liquidity. Where transfers are open, arbitrage narrows the gap (buy cheap, transfer, sell). A gap that persists suggests barriers (withdrawals paused, network congestion, KYC limits) and is a warning about exit liquidity, not a free lunch."
      },
      {
        "q": "Can I buy on the DEX and sell on the CEX to profit?",
        "a": "Only if deposits/withdrawals on the CEX are open for the token and fees/slippage leave a margin."
      },
      {
        "q": "Does a paused withdrawal make the discount vanish?",
        "a": "It can widen the discount on the exchange or isolate prices for longer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold,…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-uniswap-usdc-usdt-pool",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How do Uniswap's USDC/USDT pools behave during a stablecoin depeg?",
    "shortQ": "Uniswap v3/v4 stablecoin pools (USDC/USDT 0.01% fee tier) usually trade near 1:1 with deep liquidity concentrated in a narrow price range. When one stablecoin depegs, the pool's price moves toward the stronger asset and liquidity can go out of range on one side (concentrated LPs' positions convert into the stronger or weaker asset); the pool can still quote prices but with large price impact for size, and LPs may face divergence loss. Compare the pool price with Curve and CEX prices to judge the depeg's depth.",
    "title": "Uniswap Stablecoin Pools: Watch Price Impact and Liquidity | AutoCat",
    "desc": "Uniswap v3/v4 stablecoin pools (USDC/USDT 0.01% fee tier) usually trade near 1:1 with deep liquidity concentrated in a narrow price range.",
    "keywords": "crypto depeg uniswap usdc usdt, stablecoins · dai & depeg, how do uniswap's usdc/usdt pools behave during a stablecoin depeg",
    "lede": "v3/v4 pools price the pair via concentrated liquidity; a depeg pushes the price out of the normal narrow range and changes active liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Uniswap v3/v4 stablecoin pools (USDC/USDT 0.01% fee tier) usually trade near 1:1 with deep liquidity concentrated in a narrow price range."
      },
      {
        "b": "Most common cause.",
        "t": "The 1:1 price is assumed to hold during a depeg."
      },
      {
        "b": "The fix.",
        "t": "Check pool price and quote impact before swapping stables."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "v3/v4 pools price the pair via concentrated liquidity; a depeg pushes the price out of the normal narrow range and changes active liquidity."
        ],
        "code": {
          "lines": [
            "// USDC/USDT 0.01% pool",
            "price shifts during depeg",
            "concentrated liquidity may exit range",
            "// check price impact for your size"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The 1:1 price is assumed to hold during a depeg.",
          "Large trades are assumed to fill at the pool price with low impact.",
          "LP positions are assumed unaffected; they can convert to the weak asset."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check pool price and quote impact before swapping stables.",
          "Compare multiple venues.",
          "LPs should monitor the pool price range."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do Uniswap's USDC/USDT pools behave during a stablecoin depeg?",
        "a": "Uniswap v3/v4 stablecoin pools (USDC/USDT 0.01% fee tier) usually trade near 1:1 with deep liquidity concentrated in a narrow price range. When one stablecoin depegs, the pool's price moves toward the stronger asset and liquidity can go out of range on one side (concentrated LPs' positions convert into the stronger or weaker asset); the pool can still quote prices but with large price impact for size, and LPs may face divergence loss. Compare the pool price with Curve and CEX prices to judge the depeg's depth."
      },
      {
        "q": "Is it safe to LP stablecoin pools?",
        "a": "Low-risk in normal times, but a depeg can leave LPs holding the depegged asset or out of range."
      },
      {
        "q": "Which pool has the best price during stress?",
        "a": "The deepest, most imbalanced pools may offer discounts; check multiple venues and slippage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-redemption-par-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Can I profit from a stablecoin depeg by redeeming at par?",
    "shortQ": "If a fiat-backed stablecoin trades at $0.95 and the issuer is still honoring 1:1 redemption for eligible customers, buying at $0.95 and redeeming for $1 captures about 5% (minus fees, KYC and time). Risks: redemption may be paused or delayed, the depeg could get worse, the issuer may have real losses (not just a confidence dip), or the redemption route may be unavailable to you (retail can't access it). Treat it as a credit/confidence bet on the issuer, not a risk-free arbitrage for most users.",
    "title": "Depeg Redemption Arbitrage: Buying Below $1 and Redeeming $1 | AutoCat",
    "desc": "If a fiat-backed stablecoin trades at $0.95 and the issuer is still honoring 1:1 redemption for eligible customers, buying at $0.95 and redeeming for $1 captures about 5% (minus fees, KYC and time).",
    "keywords": "crypto depeg redemption par arbitrage, stablecoins · dai & depeg, can i profit from a stablecoin depeg by redeeming at par",
    "lede": "Par redemption is the arbitrage anchor; the profitability depends on the issuer's willingness/ability to redeem and the frictions between the market price and redemption.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If a fiat-backed stablecoin trades at $0.95 and the issuer is still honoring 1:1 redemption for eligible customers, buying at $0.95 and redeeming for $1 captures about 5% (minus fees, KYC and time)."
      },
      {
        "b": "Most common cause.",
        "t": "Redemption at par is assumed guaranteed by regulation; it depends on the issuer's reserves."
      },
      {
        "b": "The fix.",
        "t": "Confirm the issuer is honoring redemptions and your eligibility."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Par redemption is the arbitrage anchor; the profitability depends on the issuer's willingness/ability to redeem and the frictions between the market price and redemption."
        ],
        "code": {
          "lines": [
            "buy at $0.95 -> redeem at $1.00 -> gross 5%",
            "minus: fees, wire time, KYC, price risk while waiting",
            "// if issuer impaired -> loss"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Redemption at par is assumed guaranteed by regulation; it depends on the issuer's reserves.",
          "Redemption delays and KYC are ignored in the profit math.",
          "The depeg is assumed to be a pure confidence dip."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Confirm the issuer is honoring redemptions and your eligibility.",
          "Size small relative to the risk; diversify.",
          "Prefer exchanges/DEX swaps if you need immediate exit."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I profit from a stablecoin depeg by redeeming at par?",
        "a": "If a fiat-backed stablecoin trades at $0.95 and the issuer is still honoring 1:1 redemption for eligible customers, buying at $0.95 and redeeming for $1 captures about 5% (minus fees, KYC and time). Risks: redemption may be paused or delayed, the depeg could get worse, the issuer may have real losses (not just a confidence dip), or the redemption route may be unavailable to you (retail can't access it). Treat it as a credit/confidence bet on the issuer, not a risk-free arbitrage for most users."
      },
      {
        "q": "Is this arbitrage risk-free?",
        "a": "No; if the issuer has a real shortfall or redemption is gated, the discount can persist or worsen."
      },
      {
        "q": "Can retail redeem directly?",
        "a": "Often not; check the issuer's customer eligibility (KYC/minimum)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-issuer-shortfall-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "What happens if a stablecoin issuer has a real reserve shortfall?",
    "shortQ": "If an issuer's reserves are worth less than its stablecoin liabilities (a real shortfall from a bank failure, fraud, bad investments or custody loss), the token can't be redeemed 1:1 indefinitely: holders may face a haircut (pro-rata loss), a redemption freeze while the issuer restructures, or legal/bankruptcy claims. Fiat-backed stablecoins are usually structured with segregated reserves for holders, but protection depends on the legal structure and jurisdiction; reserve composition reports show why transparency matters.",
    "title": "Stablecoin Reserve Shortfall: Loss Absorption and Holders | AutoCat",
    "desc": "If an issuer's reserves are worth less than its stablecoin liabilities (a real shortfall from a bank failure, fraud, bad investments or custody loss), the token can't be redeemed 1:1 indefinitely:…",
    "keywords": "crypto depeg issuer shortfall risk, stablecoins · dai & depeg, what happens if a stablecoin issuer has a real reserve shortfall",
    "lede": "The stablecoin is a liability of the issuer; if assets < liabilities, the claim is impaired. Legal segregation/priority determines who bears the loss.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If an issuer's reserves are worth less than its stablecoin liabilities (a real shortfall from a bank failure, fraud, bad investments or custody loss), the token can't be redeemed 1:1 indefinitely: holders may face a haircut (pro-rata loss), a redemption freeze while the issuer restructures, or legal/bankruptcy claims."
      },
      {
        "b": "Most common cause.",
        "t": "Fiat-backed stablecoins are assumed impossible to lose value."
      },
      {
        "b": "The fix.",
        "t": "Read reserve breakdowns and legal structure."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The stablecoin is a liability of the issuer; if assets < liabilities, the claim is impaired. Legal segregation/priority determines who bears the loss."
        ],
        "code": {
          "lines": [
            "reserves < liabilities -> shortfall",
            "possible outcomes: haircut, freeze, bankruptcy claim",
            "// check: reserve attestation, legal structure, jurisdiction"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Fiat-backed stablecoins are assumed impossible to lose value.",
          "Reserve attestation is read as a guarantee of 1:1 redemption.",
          "The legal claim priority for holders is ignored."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read reserve breakdowns and legal structure.",
          "Diversify across issuers and collateral types.",
          "Avoid over-concentration in one stablecoin."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens if a stablecoin issuer has a real reserve shortfall?",
        "a": "If an issuer's reserves are worth less than its stablecoin liabilities (a real shortfall from a bank failure, fraud, bad investments or custody loss), the token can't be redeemed 1:1 indefinitely: holders may face a haircut (pro-rata loss), a redemption freeze while the issuer restructures, or legal/bankruptcy claims. Fiat-backed stablecoins are usually structured with segregated reserves for holders, but protection depends on the legal structure and jurisdiction; reserve composition reports show why transparency matters."
      },
      {
        "q": "Are stablecoin holders creditors of the issuer?",
        "a": "It depends on the structure; many are claims on segregated reserves held for holders, which is why regulation/attestation matters."
      },
      {
        "q": "Has a major stablecoin had a shortfall?",
        "a": "Not USDC/USDT to date, but UST collapsed completely and some smaller stablecoins have lost their peg."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-mica-stablecoin-fallback-measures.html",
        "t": "What fallback measures must a MiCA stablecoin issuer have?",
        "d": "A MiCA e-money token or asset-referenced token issuer must have a recovery plan and an orderly wind-down plan, robust liquidity and a…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-algorithmic-peg-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How does algorithmic stablecoin arbitrage differ from fiat-backed arbitrage?",
    "shortQ": "Algorithmic stablecoins (e.g., UST-style) maintain the peg by letting users burn $1 of stablecoin for $1 of a governance token (or vice versa) instead of redeeming fiat. The arbitrage only works if the governance token's price holds: when the stablecoin falls below $1, users mint the token and sell it, which pushes the token down; if the token collapses, the backing value disappears and the peg can fail. Unlike fiat-backed redemption, the anchor is endogenous and reflexive, so discounts can become self-reinforcing.",
    "title": "Algorithmic Stablecoin Peg: Mint/Burn Arbitrage and Reflexivity | AutoCat",
    "desc": "Algorithmic stablecoins (e.g., UST-style) maintain the peg by letting users burn $1 of stablecoin for $1 of a governance token (or vice versa) instead of redeeming fiat.",
    "keywords": "crypto depeg algorithmic peg arbitrage, stablecoins · dai & depeg, how does algorithmic stablecoin arbitrage differ from fiat-backed arbitrage",
    "lede": "Algorithmic pegs rely on a mint/burn swap between the stablecoin and a volatile token; the swap's value depends on the volatile token's market price.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Algorithmic stablecoins (e.g., UST-style) maintain the peg by letting users burn $1 of stablecoin for $1 of a governance token (or vice versa) instead of redeeming fiat."
      },
      {
        "b": "Most common cause.",
        "t": "Algorithmic arbitrage is assumed as reliable as fiat redemption."
      },
      {
        "b": "The fix.",
        "t": "Check what backs the peg (external collateral vs endogenous token)."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Algorithmic pegs rely on a mint/burn swap between the stablecoin and a volatile token; the swap's value depends on the volatile token's market price."
        ],
        "code": {
          "lines": [
            "UST < $1 -> burn 1 UST -> mint $1 LUNA -> sell LUNA",
            "if LUNA price collapses -> backing collapses -> spiral",
            "// fiat-backed: redeem $1 for fiat (external anchor)"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Algorithmic arbitrage is assumed as reliable as fiat redemption.",
          "The governance token's market depth is ignored.",
          "High yields are assumed to prove the peg's stability."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check what backs the peg (external collateral vs endogenous token).",
          "Avoid large exposure to endogenous-algorithmic designs.",
          "Watch the governance token's price in real time during stress."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does algorithmic stablecoin arbitrage differ from fiat-backed arbitrage?",
        "a": "Algorithmic stablecoins (e.g., UST-style) maintain the peg by letting users burn $1 of stablecoin for $1 of a governance token (or vice versa) instead of redeeming fiat. The arbitrage only works if the governance token's price holds: when the stablecoin falls below $1, users mint the token and sell it, which pushes the token down; if the token collapses, the backing value disappears and the peg can fail. Unlike fiat-backed redemption, the anchor is endogenous and reflexive, so discounts can become self-reinforcing."
      },
      {
        "q": "Are all algorithmic stablecoins risky?",
        "a": "The endogenous ones are reflexive; designs with external overcollateralization (e.g., DAI) behave differently."
      },
      {
        "q": "Can a peg recover after a spiral starts?",
        "a": "Rarely, once the backing token collapses; UST never recovered."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-crvusd-llamma-soft-liquidation.html",
        "t": "How does crvUSD's LLAMMA soft liquidation keep its peg?",
        "d": "LLAMMA (Lending-Liquidating AMM Algorithm) replaces the sudden liquidation of a vault with a gradual conversion: when the collateral price…"
      },
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-stablecoin-pool-yield-spike",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Why do stablecoin yields spike during a depeg?",
    "shortQ": "During a stablecoin depeg, lending/borrow markets for that stablecoin show huge APYs: borrowers rush to borrow the stablecoin (to short it or exit), pushing utilization to 100% and the borrow rate to the kink cap; suppliers are offered high rates to deposit, but they're being paid in the depegged asset. Likewise, stable pools accrue high fees from imbalanced trades. A high yield during a depeg is often a risk premium or a signal of stress, not free money — check the asset's peg before chasing it.",
    "title": "Depeg Yield Spikes: Lending Rates and Liquidity Premium | AutoCat",
    "desc": "During a stablecoin depeg, lending/borrow markets for that stablecoin show huge APYs: borrowers rush to borrow the stablecoin (to short it or exit), pushing utilization to 100% and the borrow rate to…",
    "keywords": "crypto depeg stablecoin pool yield, stablecoins · dai & depeg, why do stablecoin yields spike during a depeg",
    "lede": "Utilization-based interest rate models spike at high utilization; fee income rises with depeg trading volume; both compensate for the risk of holding/ lending the stressed asset.",
    "short": [
      {
        "b": "The short answer.",
        "t": "During a stablecoin depeg, lending/borrow markets for that stablecoin show huge APYs: borrowers rush to borrow the stablecoin (to short it or exit), pushing utilization to 100% and the borrow rate to the kink cap; suppliers are offered high rates to deposit, but they're being paid in the depegged asset."
      },
      {
        "b": "Most common cause.",
        "t": "A 100%+ APY on a stablecoin is treated as safe yield."
      },
      {
        "b": "The fix.",
        "t": "Check the stablecoin's peg before supplying."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Utilization-based interest rate models spike at high utilization; fee income rises with depeg trading volume; both compensate for the risk of holding/ lending the stressed asset."
        ],
        "code": {
          "lines": [
            "// lending",
            "utilization -> 100% -> borrow APY spikes",
            "supply APY high but paid in depegged token",
            "// LP fees high from depeg swaps"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A 100%+ APY on a stablecoin is treated as safe yield.",
          "The asset's market price (depegged) is ignored when evaluating the yield.",
          "The high rate is assumed to persist."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the stablecoin's peg before supplying.",
          "Understand whether the yield is paid in the depegged asset.",
          "If depeg risk is real, exit rather than chase yield."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do stablecoin yields spike during a depeg?",
        "a": "During a stablecoin depeg, lending/borrow markets for that stablecoin show huge APYs: borrowers rush to borrow the stablecoin (to short it or exit), pushing utilization to 100% and the borrow rate to the kink cap; suppliers are offered high rates to deposit, but they're being paid in the depegged asset. Likewise, stable pools accrue high fees from imbalanced trades. A high yield during a depeg is often a risk premium or a signal of stress, not free money — check the asset's peg before chasing it."
      },
      {
        "q": "Can I earn the high rate and exit before depeg worsens?",
        "a": "Timing is risky; if the depeg deepens, the yield may not cover the loss."
      },
      {
        "q": "Why is the borrow rate so high?",
        "a": "Demand to borrow the stressed stablecoin (shorting/exiting) meets limited supply, pushing utilization and rates to the cap."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        "t": "Why did USDC depeg from the dollar in March 2023?",
        "d": "On 10–11 March 2023 Silicon Valley Bank was closed by US regulators, and Circle disclosed that about $3.3 billion of USDC's reserves —…"
      },
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-collateral-liquidation-stablecoin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "What happens to loans collateralized by a depegging stablecoin?",
    "shortQ": "If you borrow against a stablecoin collateral (e.g., USDC or USDT) and that stablecoin depegs, the protocol's oracle revalues the collateral lower (if it uses market prices), reducing your borrowing power and potentially triggering liquidation; at the same time, the borrowed asset may also move. If the oracle lags or assumes $1, the protocol may face bad debt when liquidators won't repay the full debt for discounted collateral. Borrowers should use diversified collateral and keep buffers; protocols use stablecoin-specific LTVs/oracles or exclude them from collateral.",
    "title": "Stablecoin Collateral Depeg: LTV, Liquidations and Bad Debt | AutoCat",
    "desc": "If you borrow against a stablecoin collateral (e.g., USDC or USDT) and that stablecoin depegs, the protocol's oracle revalues the collateral lower (if it uses market prices), reducing your borrowing…",
    "keywords": "crypto depeg collateral liquidation stablecoin, stablecoins · dai & depeg, what happens to loans collateralized by a depegging stablecoin",
    "lede": "Collateral value = amount × oracle price; a depeg lowers the price (if the oracle reflects it) and raises the loan-to-value, leading to liquidation or bad debt.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If you borrow against a stablecoin collateral (e.g., USDC or USDT) and that stablecoin depegs, the protocol's oracle revalues the collateral lower (if it uses market prices), reducing your borrowing power and potentially triggering liquidation; at the same time, the borrowed asset may also move."
      },
      {
        "b": "Most common cause.",
        "t": "Stablecoin collateral is assumed to never lose value."
      },
      {
        "b": "The fix.",
        "t": "Use other collateral (or lower LTV) for loans."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Collateral value = amount × oracle price; a depeg lowers the price (if the oracle reflects it) and raises the loan-to-value, leading to liquidation or bad debt."
        ],
        "code": {
          "lines": [
            "collateral USDC @ $0.95 -> collateral value -5%",
            "LTV rises -> HF falls -> liquidation possible",
            "// oracle: market price vs hardcoded $1"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Stablecoin collateral is assumed to never lose value.",
          "The oracle lag is ignored (liquidation may come suddenly when oracle updates).",
          "The borrowed asset's depeg isn't considered."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use other collateral (or lower LTV) for loans.",
          "Check how the protocol prices stablecoin collateral.",
          "Keep a buffer for a few percent depeg."
        ]
      }
    ],
    "faq": [
      {
        "q": "What happens to loans collateralized by a depegging stablecoin?",
        "a": "If you borrow against a stablecoin collateral (e.g., USDC or USDT) and that stablecoin depegs, the protocol's oracle revalues the collateral lower (if it uses market prices), reducing your borrowing power and potentially triggering liquidation; at the same time, the borrowed asset may also move. If the oracle lags or assumes $1, the protocol may face bad debt when liquidators won't repay the full debt for discounted collateral. Borrowers should use diversified collateral and keep buffers; protocols use stablecoin-specific LTVs/oracles or exclude them from collateral."
      },
      {
        "q": "Will I be liquidated if USDC drops to $0.95?",
        "a": "If the oracle reflects the price and your health factor falls below 1, yes."
      },
      {
        "q": "Why might a protocol have bad debt?",
        "a": "If liquidators won't repay the debt for collateral worth less than the debt (after discount), the protocol absorbs the shortfall."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-reserves-blackrock-fund.html",
        "t": "How are USDC's reserves invested, and who holds them?",
        "d": "USDC's reserves are cash and short-dated US Treasuries, with the large majority held in the Circle Reserve Fund (USDXX), a US government…"
      },
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-oracle-stablecoin-price-source",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Should a DeFi protocol price stablecoins at $1 or use an oracle?",
    "shortQ": "Many protocols hardcode stablecoins at $1 for simplicity, which is safe normally but wrong during a depeg: it undervalues/overvalues collateral and can create bad debt (e.g., borrow against USDC at $1 while it trades at $0.90). Others use market oracles (Chainlink, TWAP) that reflect the depeg, causing rapid liquidations. A robust design uses a bounded oracle (e.g., cap/floor), a depeg circuit breaker, conservative LTVs and diversification. As a user, check how each protocol prices stablecoin collateral and debt.",
    "title": "Stablecoin Oracle Design: Hardcoded $1 vs Market Price | AutoCat",
    "desc": "Many protocols hardcode stablecoins at $1 for simplicity, which is safe normally but wrong during a depeg: it undervalues/overvalues collateral and can create bad debt (e.g., borrow against USDC at…",
    "keywords": "crypto depeg oracle stablecoin price, stablecoins · dai & depeg, should a defi protocol price stablecoins at $1 or use an oracle",
    "lede": "The oracle choice determines when liquidations and solvency checks trigger during a depeg; hardcoded $1 and market oracles have opposite failure modes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Many protocols hardcode stablecoins at $1 for simplicity, which is safe normally but wrong during a depeg: it undervalues/overvalues collateral and can create bad debt (e.g., borrow against USDC at $1 while it trades at $0.90)."
      },
      {
        "b": "Most common cause.",
        "t": "A protocol's $1 assumption is assumed safe during a depeg."
      },
      {
        "b": "The fix.",
        "t": "Check the protocol's stablecoin oracle design before supplying/borrowing."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "The oracle choice determines when liquidations and solvency checks trigger during a depeg; hardcoded $1 and market oracles have opposite failure modes."
        ],
        "code": {
          "lines": [
            "// options",
            "hardcoded $1: no liquidations on depeg -> bad debt risk",
            "market oracle: liquidations during depeg",
            "bounded/circuit breaker: compromise"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A protocol's $1 assumption is assumed safe during a depeg.",
          "Market oracle liquidations are assumed unfair but clear the risk.",
          "The oracle's depeg handling isn't checked before depositing."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the protocol's stablecoin oracle design before supplying/borrowing.",
          "Keep buffers for depeg scenarios.",
          "Prefer protocols with explicit depeg handling."
        ]
      }
    ],
    "faq": [
      {
        "q": "Should a DeFi protocol price stablecoins at $1 or use an oracle?",
        "a": "Many protocols hardcode stablecoins at $1 for simplicity, which is safe normally but wrong during a depeg: it undervalues/overvalues collateral and can create bad debt (e.g., borrow against USDC at $1 while it trades at $0.90). Others use market oracles (Chainlink, TWAP) that reflect the depeg, causing rapid liquidations. A robust design uses a bounded oracle (e.g., cap/floor), a depeg circuit breaker, conservative LTVs and diversification. As a user, check how each protocol prices stablecoin collateral and debt."
      },
      {
        "q": "Does Chainlink reflect a stablecoin depeg?",
        "a": "Chainlink feeds track the market price, so a depeg usually shows in the feed (possibly with some lag)."
      },
      {
        "q": "Which design is safer for borrowers?",
        "a": "Market oracles trigger liquidations on depeg; hardcoded $1 protects borrowers from liquidations but shifts risk to the protocol (bad debt)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-attestation-vs-audit-reserves.html",
        "t": "What is the difference between a stablecoin attestation and a full audit?",
        "d": "An attestation is a point-in-time report by an accounting firm on management's assertion about reserves — for example that cash and…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-depeg-stablecoin-borrow-rate-spike",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Why did my stablecoin borrow rate jump to 100% during a depeg scare?",
    "shortQ": "Lending pools price stablecoins with a utilization curve; during a depeg scare, borrowers rush to borrow the stablecoin (to short/exit) and suppliers withdraw, pushing utilization near 100% and the borrow rate up the steep slope to its cap (e.g., 100%+ APY). The high rate is meant to force repayment and attract supply. If you're a borrower, consider repaying or switching to another stablecoin; if you're supplying, remember you're lending an asset whose peg may be at risk.",
    "title": "Borrow Rate Spike in Depeg: Utilization and Rate Model Cap | AutoCat",
    "desc": "Lending pools price stablecoins with a utilization curve; during a depeg scare, borrowers rush to borrow the stablecoin (to short/exit) and suppliers withdraw, pushing utilization near 100% and the…",
    "keywords": "crypto depeg stablecoin borrow rate, stablecoins · dai & depeg, why did my stablecoin borrow rate jump to 100% during a depeg scare",
    "lede": "Borrow rate is determined by utilization and the interest rate model; near 100% utilization the rate jumps to the model's maximum to restore liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Lending pools price stablecoins with a utilization curve; during a depeg scare, borrowers rush to borrow the stablecoin (to short/exit) and suppliers withdraw, pushing utilization near 100% and the borrow rate up the steep slope to its cap (e.g., 100%+ APY)."
      },
      {
        "b": "Most common cause.",
        "t": "The rate is assumed to rise linearly and modestly."
      },
      {
        "b": "The fix.",
        "t": "Monitor utilization and borrow rates for the stablecoins you borrow."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Borrow rate is determined by utilization and the interest rate model; near 100% utilization the rate jumps to the model's maximum to restore liquidity."
        ],
        "code": {
          "lines": [
            "utilization = borrows / (borrows + liquidity)",
            "depeg: borrows up, liquidity down -> u ~ 100%",
            "borrow rate -> slope2 cap",
            "// repay or switch stablecoin"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The rate is assumed to rise linearly and modestly.",
          "Liquidity crunch is ignored when planning stablecoin borrowing.",
          "The high rate is assumed temporary; it can last as long as utilization stays high."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Monitor utilization and borrow rates for the stablecoins you borrow.",
          "Have a plan to repay/switch if rates spike.",
          "Don't lend a stablecoin you wouldn't hold."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why did my stablecoin borrow rate jump to 100% during a depeg scare?",
        "a": "Lending pools price stablecoins with a utilization curve; during a depeg scare, borrowers rush to borrow the stablecoin (to short/exit) and suppliers withdraw, pushing utilization near 100% and the borrow rate up the steep slope to its cap (e.g., 100%+ APY). The high rate is meant to force repayment and attract supply. If you're a borrower, consider repaying or switching to another stablecoin; if you're supplying, remember you're lending an asset whose peg may be at risk."
      },
      {
        "q": "Can utilization reach 100%?",
        "a": "Nearly; when liquidity is fully borrowed, withdrawals fail or rates spike until borrowers repay."
      },
      {
        "q": "Why wouldn't suppliers just deposit for the high rate?",
        "a": "Many do, but during a depeg they may be unwilling to hold the asset, keeping utilization high."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-rwa-depeg-curve.html",
        "t": "Why does a tokenized asset trade below its net asset value?",
        "d": "A tokenized asset can trade below its net asset value when holders want to exit faster than the issuer can redeem, when redemptions are…"
      },
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-stablecoin-lending-ltv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How should I set LTV when using stablecoins as collateral in DeFi?",
    "shortQ": "When using a stablecoin as collateral to borrow another asset, keep a larger buffer than usual: a 5% depeg reduces your collateral value by 5% and can push a max-LTV loan into liquidation (especially if the borrower borrowed a volatile asset that rises). Keep LTV usage well below the limit (e.g., under 50-60% of the max), diversify collateral across issuers/assets, and check whether the protocol's oracle reflects depegs. If the borrowed asset is also a stablecoin, a simultaneous depeg of both can offset or compound.",
    "title": "Stablecoin Collateral LTV: Buffers for Depeg Risk | AutoCat",
    "desc": "When using a stablecoin as collateral to borrow another asset, keep a larger buffer than usual: a 5% depeg reduces your collateral value by 5% and can push a max-LTV loan into liquidation (especially…",
    "keywords": "crypto depeg stablecoin lending ltv, stablecoins · dai & depeg, how should i set ltv when using stablecoins as collateral in defi",
    "lede": "LTV = debt / collateral value; a depeg reduces collateral value and raises LTV, potentially crossing the liquidation threshold.",
    "short": [
      {
        "b": "The short answer.",
        "t": "When using a stablecoin as collateral to borrow another asset, keep a larger buffer than usual: a 5% depeg reduces your collateral value by 5% and can push a max-LTV loan into liquidation (especially if the borrower borrowed a volatile asset that rises)."
      },
      {
        "b": "Most common cause.",
        "t": "A stablecoin collateral is assumed to have no price risk."
      },
      {
        "b": "The fix.",
        "t": "Use conservative LTV and diversified collateral."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "LTV = debt / collateral value; a depeg reduces collateral value and raises LTV, potentially crossing the liquidation threshold."
        ],
        "code": {
          "lines": [
            "LTV = debt / (collateral * price)",
            "-5% price -> LTV rises by ~5.3%",
            "keep buffer: e.g., LTV usage <= 60% of limit",
            "// check oracle & liquidation threshold"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A stablecoin collateral is assumed to have no price risk.",
          "The loan is set at max LTV and a small depeg liquidates.",
          "Provider-specific oracle behavior is ignored."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use conservative LTV and diversified collateral.",
          "Check how the protocol prices the stablecoin.",
          "Keep a health buffer and monitor during stress."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I set LTV when using stablecoins as collateral in DeFi?",
        "a": "When using a stablecoin as collateral to borrow another asset, keep a larger buffer than usual: a 5% depeg reduces your collateral value by 5% and can push a max-LTV loan into liquidation (especially if the borrower borrowed a volatile asset that rises). Keep LTV usage well below the limit (e.g., under 50-60% of the max), diversify collateral across issuers/assets, and check whether the protocol's oracle reflects depegs. If the borrowed asset is also a stablecoin, a simultaneous depeg of both can offset or compound."
      },
      {
        "q": "Can a stablecoin loan be liquidated without a depeg?",
        "a": "Yes, if the borrowed asset rises or the collateral's price/borrow value changes; keep a buffer."
      },
      {
        "q": "Is borrowing a stablecoin against a stablecoin safer?",
        "a": "It reduces volatility risk but both legs can depeg; check the correlation and oracle."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-dai-peg-stability-module-psm.html",
        "t": "How does DAI keep its $1 peg with the Peg Stability Module?",
        "d": "The Peg Stability Module (PSM) lets anyone swap DAI for approved stablecoins such as USDC (and others, depending on the current…"
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      }
    ]
  },
  {
    "slug": "crypto-depeg-tether-premium-arbitrage",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Why does USDT sometimes trade at a premium or discount in some markets?",
    "shortQ": "In some markets (e.g., certain countries or P2P markets), USDT can trade above $1 (premium) when local currency demand for dollars/USDT is high and capital controls/limited banking access make it the easiest dollar substitute; it can trade below $1 when holders rush to exit, especially when the issuer's redemption isn't accessible to them or there are doubts. These premiums/discounts reflect local supply/demand and friction, not usually the global issuer's solvency; arbitrageurs can only close the gap if they can move dollars/coins across those markets.",
    "title": "USDT Premium/Discount: Local Demand and Exit Friction | AutoCat",
    "desc": "In some markets (e.g., certain countries or P2P markets), USDT can trade above $1 (premium) when local currency demand for dollars/USDT is high and capital controls/limited banking access make it the…",
    "keywords": "crypto depeg tether premium arbitrage, stablecoins · dai & depeg, why does usdt sometimes trade at a premium or discount in some markets",
    "lede": "Local USDT markets are separated by capital controls, banking access and transfer costs; arbitrage equalizes prices only across open routes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In some markets (e.g., certain countries or P2P markets), USDT can trade above $1 (premium) when local currency demand for dollars/USDT is high and capital controls/limited banking access make it the easiest dollar substitute; it can trade below $1 when holders rush to exit, especially when the issuer's redemption isn't accessible to them or there are doubts."
      },
      {
        "b": "Most common cause.",
        "t": "A regional premium is treated as USDT being 'worth more'."
      },
      {
        "b": "The fix.",
        "t": "Compare prices across venues and understand local frictions."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Local USDT markets are separated by capital controls, banking access and transfer costs; arbitrage equalizes prices only across open routes."
        ],
        "code": {
          "lines": [
            "// P2P/regional markets",
            "premium: strong local dollar demand, capital controls",
            "discount: exit rush, redemption access doubts",
            "// global: usually close to $1"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A regional premium is treated as USDT being 'worth more'.",
          "A discount in one market is assumed to be global insolvency.",
          "Arbitrage is assumed to close local premiums quickly."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare prices across venues and understand local frictions.",
          "For large holdings, check global redemption/exchange rates.",
          "Don't assume you can capture local premiums if transfers are restricted."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does USDT sometimes trade at a premium or discount in some markets?",
        "a": "In some markets (e.g., certain countries or P2P markets), USDT can trade above $1 (premium) when local currency demand for dollars/USDT is high and capital controls/limited banking access make it the easiest dollar substitute; it can trade below $1 when holders rush to exit, especially when the issuer's redemption isn't accessible to them or there are doubts. These premiums/discounts reflect local supply/demand and friction, not usually the global issuer's solvency; arbitrageurs can only close the gap if they can move dollars/coins across those markets."
      },
      {
        "q": "Can I buy in one country and sell in another for a profit?",
        "a": "Only if you can move the asset/currency across borders legally and cheaply; capital controls and fees often block it."
      },
      {
        "q": "Does a premium signal risk?",
        "a": "A premium usually signals local demand; a discount signals exit pressure or doubts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdc-circle-freeze-blacklist.html",
        "t": "Can Circle freeze or blacklist USDC in my wallet?",
        "d": "Yes. The USDC token contract gives Circle's blacklister role the power to add any address to a blacklist, after which USDC transfers from…"
      },
      {
        "h": "/qa/crypto-stable-gho-aave-stablecoin-mint.html",
        "t": "How does Aave's GHO stablecoin work and what backs it?",
        "d": "GHO is Aave's overcollateralized stablecoin: borrowers on Aave mint GHO by borrowing against aTokens supplied as collateral, and the debt…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-redemption-gate",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "What does it mean when a stablecoin issuer gates or pauses redemptions?",
    "shortQ": "If an issuer pauses, caps or queues redemptions (or restricts them with KYC/eligibility), the primary arbitrage anchor stops working and the market discount can persist or widen. Gating can be a temporary operational measure (bank holiday, processing limits) or a sign of reserve/liquidity stress; either way, holders' ability to exit at $1 is impaired. Read the issuer's notice: is it a processing delay, a cap, or a suspension? Check whether exchanges still allow deposits/withdrawals and how the secondary market prices the asset.",
    "title": "Stablecoin Redemption Gating: Warning Sign of Stress | AutoCat",
    "desc": "If an issuer pauses, caps or queues redemptions (or restricts them with KYC/eligibility), the primary arbitrage anchor stops working and the market discount can persist or widen.",
    "keywords": "crypto depeg redemption gate, stablecoins · dai & depeg, what does it mean when a stablecoin issuer gates or pauses redemptions",
    "lede": "Redemption at par is the peg's enforcement mechanism; limiting it removes the arbitrage that pulls the market price back to $1.",
    "short": [
      {
        "b": "The short answer.",
        "t": "If an issuer pauses, caps or queues redemptions (or restricts them with KYC/eligibility), the primary arbitrage anchor stops working and the market discount can persist or widen."
      },
      {
        "b": "Most common cause.",
        "t": "A processing delay is treated as a default."
      },
      {
        "b": "The fix.",
        "t": "Read the issuer's exact announcement and terms."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Redemption at par is the peg's enforcement mechanism; limiting it removes the arbitrage that pulls the market price back to $1."
        ],
        "code": {
          "lines": [
            "// notice types",
            "processing delay (wire times)",
            "redemption cap/queue",
            "suspension",
            "// check exchange deposit/withdrawal status"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A processing delay is treated as a default.",
          "A redemption gate is ignored and the discount is expected to close.",
          "The secondary market price is assumed to be the only signal."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the issuer's exact announcement and terms.",
          "Check exchange deposit/withdrawal availability.",
          "Diversify or hedge if the gate is a suspension."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does it mean when a stablecoin issuer gates or pauses redemptions?",
        "a": "If an issuer pauses, caps or queues redemptions (or restricts them with KYC/eligibility), the primary arbitrage anchor stops working and the market discount can persist or widen. Gating can be a temporary operational measure (bank holiday, processing limits) or a sign of reserve/liquidity stress; either way, holders' ability to exit at $1 is impaired. Read the issuer's notice: is it a processing delay, a cap, or a suspension? Check whether exchanges still allow deposits/withdrawals and how the secondary market prices the asset."
      },
      {
        "q": "Does gating mean the stablecoin is insolvent?",
        "a": "Not necessarily; it may be operational. But it removes the peg anchor, so treat it as serious stress until clarified."
      },
      {
        "q": "Are holders guaranteed redemption by law?",
        "a": "Depends on the jurisdiction's stablecoin rules; check the issuer's legal structure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-tether-freeze-trc20.html",
        "t": "Can Tether freeze USDT in a personal wallet, and how would I know?",
        "d": "Yes. Tether's USDT contracts on Ethereum, Tron and other chains include blacklist and fund-destruction functions controlled by Tether; it…"
      },
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold,…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-insurance-nexus-mutual",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "Can I insure my stablecoin holdings against depeg (Nexus Mutual etc.)?",
    "shortQ": "DeFi insurance protocols like Nexus Mutual offer cover for certain risks (smart contract exploits, some depeg events) through membership and claims assessment. Coverage requires buying a policy for a specific protocol/asset (availability limited), paying a premium, and a claim that is assessed by the mutual's voters; it does not cover all depegs, issuer failures or regulatory freezes, and payout depends on the protocol's terms. Insurance can hedge some tail risk but is not a guarantee and has counterparty/claims risk itself.",
    "title": "Depeg Insurance: Nexus Mutual Cover and Its Limits | AutoCat",
    "desc": "DeFi insurance protocols like Nexus Mutual offer cover for certain risks (smart contract exploits, some depeg events) through membership and claims assessment.",
    "keywords": "crypto depeg insurance nexus mutual, stablecoins · dai & depeg, can i insure my stablecoin holdings against depeg (nexus mutual etc.)",
    "lede": "Insurance is a risk transfer to a mutual/underwriter; terms define covered events and exclusions, and claims are assessed after the event.",
    "short": [
      {
        "b": "The short answer.",
        "t": "DeFi insurance protocols like Nexus Mutual offer cover for certain risks (smart contract exploits, some depeg events) through membership and claims assessment."
      },
      {
        "b": "Most common cause.",
        "t": "Insurance is assumed to cover any stablecoin loss."
      },
      {
        "b": "The fix.",
        "t": "Read the cover wording and exclusions for depeg/insolvency."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Insurance is a risk transfer to a mutual/underwriter; terms define covered events and exclusions, and claims are assessed after the event."
        ],
        "code": {
          "lines": [
            "// Nexus Mutual",
            "buy cover for a specific product/protocol",
            "premium + coverage limit/period",
            "// claim -> assessment -> payout if covered"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Insurance is assumed to cover any stablecoin loss.",
          "Coverage terms/exclusions and claim assessment are ignored.",
          "The insurance protocol itself can fail or deny claims."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the cover wording and exclusions for depeg/insolvency.",
          "Size the premium vs the risk you're hedging.",
          "Diversify; don't rely on insurance alone."
        ]
      }
    ],
    "faq": [
      {
        "q": "Can I insure my stablecoin holdings against depeg (Nexus Mutual etc.)?",
        "a": "DeFi insurance protocols like Nexus Mutual offer cover for certain risks (smart contract exploits, some depeg events) through membership and claims assessment. Coverage requires buying a policy for a specific protocol/asset (availability limited), paying a premium, and a claim that is assessed by the mutual's voters; it does not cover all depegs, issuer failures or regulatory freezes, and payout depends on the protocol's terms. Insurance can hedge some tail risk but is not a guarantee and has counterparty/claims risk itself."
      },
      {
        "q": "Does Nexus cover USDC bank failure?",
        "a": "Cover is product-specific; check whether the covered event list includes that type of loss."
      },
      {
        "q": "Is insurance expensive?",
        "a": "Premiums for risky assets can be high; compare with the cost of simply diversifying."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-incident-stablecoin-depeg-exit-steps.html",
        "t": "A stablecoin is depegging — what should I do?",
        "d": "First find out why it is depegging: a temporary liquidity issue, a reserve concern, a redemption freeze or a market panic. If the issuer…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-diversify-stables-checklist",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "How should I diversify stablecoins to reduce depeg risk?",
    "shortQ": "Diversify by counterparty and design: split across fiat-backed issuers (USDC, USDT, FDUSD), overcollateralized decentralized stablecoins (DAI/USDS, LUSD), and different collateral types (T-bills, crypto). Avoid all in one issuer or one type; keep some in native USD/treasury bills if you need certainty, and consider that stablecoins have different legal claims and freeze risks. Also diversify the chains/bridges holding them (native vs bridged) and keep enough liquid for expenses. No stablecoin is risk-free; diversification limits the impact of any single issuer failure.",
    "title": "Stablecoin Diversification: Issuer, Collateral and Design Mix | AutoCat",
    "desc": "Diversify by counterparty and design: split across fiat-backed issuers (USDC, USDT, FDUSD), overcollateralized decentralized stablecoins (DAI/USDS, LUSD), and different collateral types (T-bills,…",
    "keywords": "crypto depeg diversify stables checklist, stablecoins · dai & depeg, how should i diversify stablecoins to reduce depeg risk",
    "lede": "Stablecoin risks come from issuer reserves/custody, collateral, algorithms and bridges; these are correlated within a category, so cross-category diversification reduces concentration risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Diversify by counterparty and design: split across fiat-backed issuers (USDC, USDT, FDUSD), overcollateralized decentralized stablecoins (DAI/USDS, LUSD), and different collateral types (T-bills, crypto)."
      },
      {
        "b": "Most common cause.",
        "t": "Diversifying across USDC/USDT is assumed enough; both are fiat-backed issuers with banking/custody risk."
      },
      {
        "b": "The fix.",
        "t": "Set limits per issuer/category (e.g., 25-33%)."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Stablecoin risks come from issuer reserves/custody, collateral, algorithms and bridges; these are correlated within a category, so cross-category diversification reduces concentration risk."
        ],
        "code": {
          "lines": [
            "// buckets",
            "fiat-backed: USDC, USDT, FDUSD (separate issuers)",
            "crypto-backed: DAI/USDS, LUSD",
            "yield-bearing wrappers (extra risk)",
            "chains: native preferred",
            "// not all in one issuer/bridge"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Diversifying across USDC/USDT is assumed enough; both are fiat-backed issuers with banking/custody risk.",
          "Bridged variants are treated as the same as native.",
          "Yield wrappers are counted as stablecoins without extra risk."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Set limits per issuer/category (e.g., 25-33%).",
          "Prefer native tokens on each chain.",
          "Review reserve reports and legal structure."
        ]
      }
    ],
    "faq": [
      {
        "q": "How should I diversify stablecoins to reduce depeg risk?",
        "a": "Diversify by counterparty and design: split across fiat-backed issuers (USDC, USDT, FDUSD), overcollateralized decentralized stablecoins (DAI/USDS, LUSD), and different collateral types (T-bills, crypto). Avoid all in one issuer or one type; keep some in native USD/treasury bills if you need certainty, and consider that stablecoins have different legal claims and freeze risks. Also diversify the chains/bridges holding them (native vs bridged) and keep enough liquid for expenses. No stablecoin is risk-free; diversification limits the impact of any single issuer failure."
      },
      {
        "q": "Is USDC + USDT diversification enough?",
        "a": "It reduces single-issuer risk but both depend on fiat banking/custody; add overcollateralized stablecoins if you want design diversification."
      },
      {
        "q": "How many stablecoins?",
        "a": "2-4 issuers/designs is common; the goal is to cap any single failure's impact."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usdt-treasury-reserves-composition.html",
        "t": "What is USDT backed by, and how do Tether's reserves work?",
        "d": "Tether reports that USDT is backed by reserves consisting mainly of US Treasuries and cash equivalents, alongside secured loans, gold,…"
      },
      {
        "h": "/qa/crypto-stable-dai-collateral-liquidation-risk.html",
        "t": "Can DAI lose its peg if MakerDAO vaults are liquidated?",
        "d": "A sharp drop in crypto collateral can produce bad debt in Maker/Sky vaults if liquidations cannot cover the debt, which erodes DAI's…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-peg-defense-buyback",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "What actions can a stablecoin issuer take to defend the peg?",
    "shortQ": "An issuer/protocol can defend a peg by buying back the stablecoin on the market (using reserves), raising redemption/minting fees or adjusting rates (PSM fees, stability fees), capping minting, selling reserve assets to raise cash, coordinating with exchanges and market makers, or using a stability reserve fund. For decentralized stablecoins, governance can raise the savings rate, adjust liquidation ratios, or let arbitrageurs redeem. These measures work when the problem is confidence/liquidity; they can't fix a real insolvency.",
    "title": "Peg Defense: Buybacks, Fees, Caps and Reserves | AutoCat",
    "desc": "An issuer/protocol can defend a peg by buying back the stablecoin on the market (using reserves), raising redemption/minting fees or adjusting rates (PSM fees, stability fees), capping minting,…",
    "keywords": "crypto depeg peg defense buyback, stablecoins · dai & depeg, what actions can a stablecoin issuer take to defend the peg",
    "lede": "Peg defense restores the arbitrage incentive or directly buys the discounted token; resources and governance determine the credibility.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An issuer/protocol can defend a peg by buying back the stablecoin on the market (using reserves), raising redemption/minting fees or adjusting rates (PSM fees, stability fees), capping minting, selling reserve assets to raise cash, coordinating with exchanges and market makers, or using a stability reserve fund."
      },
      {
        "b": "Most common cause.",
        "t": "Buybacks are assumed to fix any depeg, including insolvency."
      },
      {
        "b": "The fix.",
        "t": "Judge credibility by reserves and the size of the discount."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Peg defense restores the arbitrage incentive or directly buys the discounted token; resources and governance determine the credibility."
        ],
        "code": {
          "lines": [
            "// tools",
            "buyback with reserves",
            "adjust fees/rates (PSM, stability fee)",
            "reserve fund / stability pool",
            "caps on minting/borrowing"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Buybacks are assumed to fix any depeg, including insolvency.",
          "The cost of defense (reserves) is ignored.",
          "Governance actions are assumed fast in a crisis."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Judge credibility by reserves and the size of the discount.",
          "Watch the issuer's/protocol's announcements.",
          "For insolvency, prefer exiting to stronger assets."
        ]
      }
    ],
    "faq": [
      {
        "q": "What actions can a stablecoin issuer take to defend the peg?",
        "a": "An issuer/protocol can defend a peg by buying back the stablecoin on the market (using reserves), raising redemption/minting fees or adjusting rates (PSM fees, stability fees), capping minting, selling reserve assets to raise cash, coordinating with exchanges and market makers, or using a stability reserve fund. For decentralized stablecoins, governance can raise the savings rate, adjust liquidation ratios, or let arbitrageurs redeem. These measures work when the problem is confidence/liquidity; they can't fix a real insolvency."
      },
      {
        "q": "Can a buyback fail?",
        "a": "Yes; if the market's sell pressure exceeds reserves or confidence is gone, buybacks only slow the decline."
      },
      {
        "q": "Do decentralized protocols defend pegs?",
        "a": "Via governance parameters and arbitrage incentives (redemption, rates), not usually direct buybacks."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-makerdao-sky-usds-upgrade.html",
        "t": "How do I upgrade DAI to USDS after the Sky (MakerDAO) rebrand, and why did 1 DAI not equal 1 USDS?",
        "d": "Sky is MakerDAO's rebrand and USDS is its upgraded stablecoin; the official converter exchanges DAI for USDS 1:1 and MKR for SKY at…"
      },
      {
        "h": "/qa/crypto-stable-crvusd-llamma-soft-liquidation.html",
        "t": "How does crvUSD's LLAMMA soft liquidation keep its peg?",
        "d": "LLAMMA (Lending-Liquidating AMM Algorithm) replaces the sudden liquidation of a vault with a gradual conversion: when the collateral price…"
      }
    ]
  },
  {
    "slug": "crypto-depeg-contingency-checklist",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Stablecoins · DAI & Depeg",
    "question": "What should I do if a stablecoin I hold depegs?",
    "shortQ": "Step 1: verify the depeg across venues (DEX/CEX prices) and its scope (one chain, one pool, or global). Step 2: identify the cause (bank/custody news, redemption gate, exploit, market fear). Step 3: assess whether redemption at par is open and whether you're eligible; if the issuer is sound and the discount is market panic, holding or buying can be rational; if reserves or redemption are impaired, exit to stronger assets (other stablecoins, ETH/BTC, fiat via exchange) early. Step 4: check DeFi positions (collateral, pools) and reduce liquidation risk. Document everything for tax/records.",
    "title": "Depeg Checklist: Verify, Assess, Diversify or Exit | AutoCat",
    "desc": "Step 1: verify the depeg across venues (DEX/CEX prices) and its scope (one chain, one pool, or global). Step 2: identify the cause (bank/custody news, redemption gate, exploit, market fear).",
    "keywords": "crypto depeg contingency checklist, stablecoins · dai & depeg, what should i do if a stablecoin i hold depegs",
    "lede": "Depeg decisions depend on whether the peg failure is liquidity/confidence (recoverable) or solvency (permanent loss), and on your access to exit routes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Step 1: verify the depeg across venues (DEX/CEX prices) and its scope (one chain, one pool, or global)."
      },
      {
        "b": "Most common cause.",
        "t": "The holder panics and sells at the bottom for a confidence dip."
      },
      {
        "b": "The fix.",
        "t": "Act on facts (cause, reserves, redemption), not just price."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Depeg decisions depend on whether the peg failure is liquidity/confidence (recoverable) or solvency (permanent loss), and on your access to exit routes."
        ],
        "code": {
          "lines": [
            "// checklist",
            "1. verify prices across venues + cause",
            "2. check redemption status/eligibility",
            "3. assess reserves/solvency",
            "4. diversify/exit early if impaired",
            "5. review DeFi collateral/LP positions"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The holder panics and sells at the bottom for a confidence dip.",
          "The holder waits too long in a solvency failure.",
          "DeFi positions are forgotten while the collateral depegs."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Act on facts (cause, reserves, redemption), not just price.",
          "Diversify early if solvency is uncertain.",
          "Check collateral/pools and health factors."
        ]
      }
    ],
    "faq": [
      {
        "q": "What should I do if a stablecoin I hold depegs?",
        "a": "Step 1: verify the depeg across venues (DEX/CEX prices) and its scope (one chain, one pool, or global). Step 2: identify the cause (bank/custody news, redemption gate, exploit, market fear). Step 3: assess whether redemption at par is open and whether you're eligible; if the issuer is sound and the discount is market panic, holding or buying can be rational; if reserves or redemption are impaired, exit to stronger assets (other stablecoins, ETH/BTC, fiat via exchange) early. Step 4: check DeFi positions (collateral, pools) and reduce liquidation risk. Document everything for tax/records."
      },
      {
        "q": "Should I sell immediately at a depeg?",
        "a": "Only if you judge the cause as solvency/impairment or you need liquidity; a pure confidence dip can recover."
      },
      {
        "q": "What about yield-bearing wrappers?",
        "a": "They track the underlying; a depeg of the underlying lowers their USD value; check the exit/cooldown."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Why is swapping in Curve 3pool giving me more slippage than the fee suggests?",
        "d": "Curve 3pool is a balanced stable swap: when one of DAI, USDC and USDT fills most of the pool, the invariant charges a higher slippage along…"
      },
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-treasury-vs-tbill-etf",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does a tokenized Treasury fund differ from a T-bill ETF?",
    "shortQ": "Both hold short-term US Treasury bills, but a tokenized Treasury fund (BUIDL, OUSG, USTB etc.) issues blockchain tokens representing shares in a fund, often with 24/7 transfers for allowlisted investors and on-chain yield via rebasing/dividends, while a T-bill ETF (e.g., SGOV) trades on stock exchanges during market hours with standard brokerage rules. Tokenized products can be used on-chain (collateral, DeFi), but add smart-contract, issuer, custody and regulatory/allowlist risks; ETFs add market-hours and brokerage mechanics.",
    "title": "Tokenized Treasury vs T-Bill ETF: Yield, Access and Settlement | AutoCat",
    "desc": "Both hold short-term US Treasury bills, but a tokenized Treasury fund (BUIDL, OUSG, USTB etc.) issues blockchain tokens representing shares in a fund, often with 24/7 transfers for allowlisted…",
    "keywords": "crypto rwa tokenized treasury vs, rwa · treasury & etf, how does a tokenized treasury fund differ from a t-bill etf",
    "lede": "A tokenized fund is a legal fund with a tokenized share; the ETF is a registered fund with exchange-listed shares. Both hold T-bills; the access and settlement rails differ.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Both hold short-term US Treasury bills, but a tokenized Treasury fund (BUIDL, OUSG, USTB etc.) issues blockchain tokens representing shares in a fund, often with 24/7 transfers for allowlisted investors and on-chain yield via rebasing/dividends, while a T-bill ETF (e.g., SGOV) trades on stock exchanges during market hours with standard brokerage rules."
      },
      {
        "b": "Most common cause.",
        "t": "A tokenized Treasury is assumed identical to a T-bill (no fund fee/issuer risk)."
      },
      {
        "b": "The fix.",
        "t": "Compare yields net of fees and the redemption terms."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "A tokenized fund is a legal fund with a tokenized share; the ETF is a registered fund with exchange-listed shares. Both hold T-bills; the access and settlement rails differ."
        ],
        "code": {
          "lines": [
            "Tokenized fund: token = fund share (ERC-20/3643), allowlist, 24/7",
            "ETF: exchange-listed, market hours, brokerage",
            "// both: T-bill interest minus fees"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A tokenized Treasury is assumed identical to a T-bill (no fund fee/issuer risk).",
          "The 24/7 token transfer is assumed instant redemption; redemption may be async/gated.",
          "The ETF is assumed usable as DeFi collateral."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare yields net of fees and the redemption terms.",
          "Check the legal structure and issuer/auditor.",
          "Understand on-chain composability vs traditional brokerage."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a tokenized Treasury fund differ from a T-bill ETF?",
        "a": "Both hold short-term US Treasury bills, but a tokenized Treasury fund (BUIDL, OUSG, USTB etc.) issues blockchain tokens representing shares in a fund, often with 24/7 transfers for allowlisted investors and on-chain yield via rebasing/dividends, while a T-bill ETF (e.g., SGOV) trades on stock exchanges during market hours with standard brokerage rules. Tokenized products can be used on-chain (collateral, DeFi), but add smart-contract, issuer, custody and regulatory/allowlist risks; ETFs add market-hours and brokerage mechanics."
      },
      {
        "q": "Is a tokenized Treasury covered by SIPC/brokerage insurance?",
        "a": "Usually not; it is a fund share with issuer/custody risk, not a brokerage account."
      },
      {
        "q": "Can I use a tokenized T-bill as collateral?",
        "a": "Yes in some protocols, with specific LTVs and oracle pricing (NAV)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-fund-transfer-restrictions.html",
        "t": "Why do tokenized funds restrict transfers to approved wallets?",
        "d": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-stocks-xstocks.html",
        "t": "How do tokenized stocks like xStocks work?",
        "d": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share. The token is usually…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-onchain-yield-spread-risk-free",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "What is the risk-free rate in crypto and how do RWA yields compare?",
    "shortQ": "Crypto's closest 'risk-free' benchmark is the US T-bill yield (short-term government rate), which tokenized Treasury products pass through minus fees. DeFi yields are compared against it: lending APYs, funding rates or liquidity mining yields above the T-bill rate carry extra risks (credit, smart contract, depeg, counterparty). When a DeFi yield is far above T-bills, ask what risk justifies the spread; when the T-bill rate is high, stablecoin holders may prefer tokenized T-bills over low DeFi yields.",
    "title": "Crypto Risk-Free Rate: T-Bill Yields and RWA Spreads | AutoCat",
    "desc": "Crypto's closest 'risk-free' benchmark is the US T-bill yield (short-term government rate), which tokenized Treasury products pass through minus fees.",
    "keywords": "crypto rwa onchain yield spread, rwa · treasury & etf, what is the risk-free rate in crypto and how do rwa yields compare",
    "lede": "The T-bill rate is the base risk-free return in USD; tokenized funds bring it on-chain with added issuer/contract risk.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Crypto's closest 'risk-free' benchmark is the US T-bill yield (short-term government rate), which tokenized Treasury products pass through minus fees."
      },
      {
        "b": "Most common cause.",
        "t": "DeFi yields are compared with T-bills without adjusting for risk."
      },
      {
        "b": "The fix.",
        "t": "Compare net yields after fees and assess risk premia."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "The T-bill rate is the base risk-free return in USD; tokenized funds bring it on-chain with added issuer/contract risk."
        ],
        "code": {
          "lines": [
            "// benchmark: US 3-month T-bill yield",
            "RWA token yield ~= T-bill - fund fee",
            "DeFi yield - T-bill = risk premium",
            "// compare risk-adjusted"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "DeFi yields are compared with T-bills without adjusting for risk.",
          "The fund fee is ignored in net yield.",
          "Tokenized Treasury is assumed as risk-free as the T-bill itself."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare net yields after fees and assess risk premia.",
          "Use tokenized T-bills for idle stablecoin yield with lower risk.",
          "Diversify between on-chain credit and T-bills."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the risk-free rate in crypto and how do RWA yields compare?",
        "a": "Crypto's closest 'risk-free' benchmark is the US T-bill yield (short-term government rate), which tokenized Treasury products pass through minus fees. DeFi yields are compared against it: lending APYs, funding rates or liquidity mining yields above the T-bill rate carry extra risks (credit, smart contract, depeg, counterparty). When a DeFi yield is far above T-bills, ask what risk justifies the spread; when the T-bill rate is high, stablecoin holders may prefer tokenized T-bills over low DeFi yields."
      },
      {
        "q": "Is the T-bill rate the same as the Fed funds rate?",
        "a": "They are related but not identical; T-bill yields reflect market pricing of short-term rates."
      },
      {
        "q": "Do RWA yields change?",
        "a": "Yes. Tokenized Treasury yields track short-term rates and fund fees, so they move when the Fed or money markets move."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-tbill-tax-reporting.html",
        "t": "How is income from a tokenized Treasury taxed?",
        "d": "Tax on a tokenized Treasury fund depends on the fund's structure and the investor's residence. In the US, a fund that invests in Treasury…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-gold-paxg-xaut.html",
        "t": "How do tokenized gold products like PAXG or XAUT work?",
        "d": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-nav-accounting-daily",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How is the NAV of a tokenized RWA fund calculated and priced?",
    "shortQ": "An RWA fund's token price is its net asset value (NAV) per share: total assets (T-bills, cash, accrued interest, minus liabilities/fees) divided by shares outstanding, computed by the fund administrator/transfer agent (often daily) and published on-chain via a price feed or oracle. Tokens may rebase to reflect NAV or accrue via a growing exchange rate/dividends. During market stress a stale NAV (e.g., last day's) or a mismatch with the market price can misprice collateral in DeFi.",
    "title": "Tokenized RWA NAV: Daily Accounting and On-Chain Price | AutoCat",
    "desc": "An RWA fund's token price is its net asset value (NAV) per share: total assets (T-bills, cash, accrued interest, minus liabilities/fees) divided by shares outstanding, computed by the fund…",
    "keywords": "crypto rwa nav accounting daily, rwa · treasury & etf, how is the nav of a tokenized rwa fund calculated and priced",
    "lede": "NAV is an off-chain accounting value reported by the administrator; the on-chain oracle/token contract applies it (rebase, dividend or price).",
    "short": [
      {
        "b": "The short answer.",
        "t": "An RWA fund's token price is its net asset value (NAV) per share: total assets (T-bills, cash, accrued interest, minus liabilities/fees) divided by shares outstanding, computed by the fund administrator/transfer agent (often daily) and published on-chain via a price feed or oracle."
      },
      {
        "b": "Most common cause.",
        "t": "NAV is assumed real-time; it's usually daily/business-day."
      },
      {
        "b": "The fix.",
        "t": "Check the fund's NAV update frequency and administrator."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "NAV is an off-chain accounting value reported by the administrator; the on-chain oracle/token contract applies it (rebase, dividend or price)."
        ],
        "code": {
          "lines": [
            "NAV per share = (assets - liabilities) / shares",
            "// updates: daily (business days)",
            "token rebase or exchange rate grows",
            "// oracle: NAV feed for DeFi"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "NAV is assumed real-time; it's usually daily/business-day.",
          "The token's market price is assumed equal to NAV; a secondary market can differ.",
          "Accrued interest/fees are ignored in the calculation."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the fund's NAV update frequency and administrator.",
          "Understand how the token reflects NAV (rebase/dividend/rate).",
          "For DeFi collateral, check how the protocol prices the token."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the NAV of a tokenized RWA fund calculated and priced?",
        "a": "An RWA fund's token price is its net asset value (NAV) per share: total assets (T-bills, cash, accrued interest, minus liabilities/fees) divided by shares outstanding, computed by the fund administrator/transfer agent (often daily) and published on-chain via a price feed or oracle. Tokens may rebase to reflect NAV or accrue via a growing exchange rate/dividends. During market stress a stale NAV (e.g., last day's) or a mismatch with the market price can misprice collateral in DeFi."
      },
      {
        "q": "What happens to NAV on weekends/holidays?",
        "a": "Treasury interest accrues but NAV may not update until the next business day; the price feed may be stale."
      },
      {
        "q": "Is the market price always NAV?",
        "a": "No; secondary market prices can deviate (premium/discount) based on liquidity and demand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-rwa-collateral-lending.html",
        "t": "Can tokenized real-world assets be used as collateral in DeFi lending?",
        "d": "Some DeFi lending markets accept tokenized Treasuries, private credit or other RWA tokens as collateral for stablecoin loans. The market…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-fund-transfer-restrictions.html",
        "t": "Why do tokenized funds restrict transfers to approved wallets?",
        "d": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-buidl-dividend-rebase-mechanics",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does BlackRock's BUIDL token pay yield to holders?",
    "shortQ": "BUIDL (BlackRock USD Institutional Digital Liquidity Fund, issued with Securitize) is a tokenized money market fund holding cash and US Treasuries; it is offered to qualified/allowlisted investors and its yield accrues to the token's value (a rebasing-style token whose balance grows as interest accrues, or via distributions depending on the share class), with NAV kept near $1. Holders can transfer to allowlisted addresses or redeem through the issuer; Securitize acts as transfer agent/platform, and tokens like BUIDL are used as collateral in some on-chain venues (e.g., derivatives platforms).",
    "title": "BUIDL: Tokenized Treasury Fund Yield via Daily Accrual | AutoCat",
    "desc": "BUIDL (BlackRock USD Institutional Digital Liquidity Fund, issued with Securitize) is a tokenized money market fund holding cash and US Treasuries; it is offered to qualified/allowlisted investors…",
    "keywords": "crypto rwa buidl dividend rebase, rwa · treasury & etf, how does blackrock's buidl token pay yield to holders",
    "lede": "BUIDL is a fund share token; yield is earned by the fund's T-bill/cash holdings and reflected in the token via daily accrual or distributions set by the fund's structure.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BUIDL (BlackRock USD Institutional Digital Liquidity Fund, issued with Securitize) is a tokenized money market fund holding cash and US Treasuries; it is offered to qualified/allowlisted investors and its yield accrues to the token's value (a rebasing-style token whose balance grows as interest accrues, or via distributions depending on the share class), with NAV kept near $1."
      },
      {
        "b": "Most common cause.",
        "t": "BUIDL is assumed open to anyone; it's permissioned/qualified investors."
      },
      {
        "b": "The fix.",
        "t": "Check eligibility and the current yield."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "BUIDL is a fund share token; yield is earned by the fund's T-bill/cash holdings and reflected in the token via daily accrual or distributions set by the fund's structure."
        ],
        "code": {
          "lines": [
            "// BUIDL",
            "issuer: BlackRock; platform/transfer agent: Securitize",
            "allowlisted investors; NAV ~ $1, yield accrues",
            "// transfers to allowlisted addresses / redemption via issuer"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "BUIDL is assumed open to anyone; it's permissioned/qualified investors.",
          "The token is assumed to pay a fixed rate; yield varies with short-term rates.",
          "Transfers to non-allowlisted addresses are assumed to work."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check eligibility and the current yield.",
          "Understand redemption/transfer restrictions.",
          "For DeFi use, confirm the venue accepts BUIDL."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does BlackRock's BUIDL token pay yield to holders?",
        "a": "BUIDL (BlackRock USD Institutional Digital Liquidity Fund, issued with Securitize) is a tokenized money market fund holding cash and US Treasuries; it is offered to qualified/allowlisted investors and its yield accrues to the token's value (a rebasing-style token whose balance grows as interest accrues, or via distributions depending on the share class), with NAV kept near $1. Holders can transfer to allowlisted addresses or redeem through the issuer; Securitize acts as transfer agent/platform, and tokens like BUIDL are used as collateral in some on-chain venues (e.g., derivatives platforms)."
      },
      {
        "q": "Is BUIDL a security?",
        "a": "It is a tokenized fund interest, treated as a security under US law; access is restricted."
      },
      {
        "q": "Does BUIDL trade on DEXs?",
        "a": "Permissioned transfers limit DEX liquidity; some secondary venues exist for qualified holders."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-rwa-what-is-tokenized-treasury.html",
        "t": "What is a tokenized US Treasury product?",
        "d": "A tokenized Treasury product is a blockchain token that represents a share of a fund or a direct holding of short-term US government debt,…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-ondo-ousg-yield-mechanism",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does Ondo's OUSG generate yield and who can hold it?",
    "shortQ": "OUSG (Ondo Short-Term US Government Bond Fund) is a tokenized fund holding US Treasuries/T-bill ETFs and cash; it is available to qualified/allowlisted investors (KYC/AML) and its yield comes from the underlying short-term government securities minus fees. Ondo's structure includes on-chain subscription/redemption via stablecoins (e.g., USDC) for eligible users, and OUSG has been used as collateral in DeFi via Ondo's yield tokens (e.g., USDY is a related non-US product). Check the fund docs for the current vehicles, fees and eligibility.",
    "title": "Ondo OUSG: Tokenized Treasury Fund With 24/7 Subscriptions | AutoCat",
    "desc": "OUSG (Ondo Short-Term US Government Bond Fund) is a tokenized fund holding US Treasuries/T-bill ETFs and cash; it is available to qualified/allowlisted investors (KYC/AML) and its yield comes from…",
    "keywords": "crypto rwa ondo ousg yield, rwa · treasury & etf, how does ondo's ousg generate yield and who can hold it",
    "lede": "OUSG is a tokenized share of a fund; the yield is the underlying T-bill return; the token contract enforces allowlist/KYC via a permissioned ERC-20 (ERC-3643-style).",
    "short": [
      {
        "b": "The short answer.",
        "t": "OUSG (Ondo Short-Term US Government Bond Fund) is a tokenized fund holding US Treasuries/T-bill ETFs and cash; it is available to qualified/allowlisted investors (KYC/AML) and its yield comes from the underlying short-term government securities minus fees."
      },
      {
        "b": "Most common cause.",
        "t": "OUSG is assumed open to retail globally; access is restricted."
      },
      {
        "b": "The fix.",
        "t": "Read the fund's eligibility and fee terms."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "OUSG is a tokenized share of a fund; the yield is the underlying T-bill return; the token contract enforces allowlist/KYC via a permissioned ERC-20 (ERC-3643-style)."
        ],
        "code": {
          "lines": [
            "// OUSG",
            "fund: short-term US Treasuries/T-bill ETFs",
            "permissioned token (KYC/allowlist)",
            "subscribe/redeem in stablecoins for eligible users",
            "// USDY: related product for non-US users"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "OUSG is assumed open to retail globally; access is restricted.",
          "The yield is assumed fixed.",
          "The token is assumed freely transferable."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the fund's eligibility and fee terms.",
          "Check the underlying holdings/NAV reports.",
          "Understand the redemption route and timing."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Ondo's OUSG generate yield and who can hold it?",
        "a": "OUSG (Ondo Short-Term US Government Bond Fund) is a tokenized fund holding US Treasuries/T-bill ETFs and cash; it is available to qualified/allowlisted investors (KYC/AML) and its yield comes from the underlying short-term government securities minus fees. Ondo's structure includes on-chain subscription/redemption via stablecoins (e.g., USDC) for eligible users, and OUSG has been used as collateral in DeFi via Ondo's yield tokens (e.g., USDY is a related non-US product). Check the fund docs for the current vehicles, fees and eligibility."
      },
      {
        "q": "What is USDY vs OUSG?",
        "a": "USDY is a yield-bearing note/stablecoin-like product for non-US investors; OUSG is a tokenized fund for qualified investors. Check the latest docs."
      },
      {
        "q": "Can OUSG be used in DeFi?",
        "a": "In some venues via wrapped/allowlisted integrations; check each protocol's acceptance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-transfer-agent-role.html",
        "t": "What does a transfer agent do for a tokenized asset?",
        "d": "A transfer agent keeps the official record of who owns a tokenized security or fund unit, processes transfers, verifies that buyers and…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-tbill-tax-reporting.html",
        "t": "How is income from a tokenized Treasury taxed?",
        "d": "Tax on a tokenized Treasury fund depends on the fund's structure and the investor's residence. In the US, a fund that invests in Treasury…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-usdy-paypal-yield-distribution",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does PayPal's USDY / PYUSD yield work?",
    "shortQ": "PayPal's PYUSD is a payment stablecoin (issued by Paxos) backed by cash/T-bills; in the US, PayPal offers PYUSD rewards/yield to eligible holders through its own program (not a token-level yield), while in other markets yield may come via DeFi lending or yield-bearing variants. The yield source is the issuer's reserve income shared with holders or DeFi lending rates. Always check who pays the yield: the issuer program (platform risk), a fund (RWA), or a lending protocol (credit risk).",
    "title": "PayPal USD Yield: PYUSD Rewards and Yield-Bearing Variants | AutoCat",
    "desc": "PayPal's PYUSD is a payment stablecoin (issued by Paxos) backed by cash/T-bills; in the US, PayPal offers PYUSD rewards/yield to eligible holders through its own program (not a token-level yield),…",
    "keywords": "crypto rwa usdy paypal yield, rwa · treasury & etf, how does paypal's usdy / pyusd yield work",
    "lede": "Stablecoin yield can be distributed at the platform level (rewards), through yield-bearing wrappers, or via DeFi lending; each has different risk and legal treatment.",
    "short": [
      {
        "b": "The short answer.",
        "t": "PayPal's PYUSD is a payment stablecoin (issued by Paxos) backed by cash/T-bills; in the US, PayPal offers PYUSD rewards/yield to eligible holders through its own program (not a token-level yield), while in other markets yield may come via DeFi lending or yield-bearing variants."
      },
      {
        "b": "Most common cause.",
        "t": "PYUSD itself pays yield on-chain; it depends on the program or DeFi."
      },
      {
        "b": "The fix.",
        "t": "Check the program terms (eligibility, rate, custody)."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Stablecoin yield can be distributed at the platform level (rewards), through yield-bearing wrappers, or via DeFi lending; each has different risk and legal treatment."
        ],
        "code": {
          "lines": [
            "PYUSD: payment stablecoin (Paxos)",
            "// US: PayPal PYUSD rewards (platform)",
            "// DeFi: lend PYUSD on lending markets",
            "// yield source: reserve income or borrower interest"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "PYUSD itself pays yield on-chain; it depends on the program or DeFi.",
          "The yield is assumed risk-free; it may be a platform reward with terms.",
          "The regulatory treatment of the yield is ignored."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the program terms (eligibility, rate, custody).",
          "Compare DeFi yields and risks with platform rewards.",
          "Diversify yield sources."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does PayPal's USDY / PYUSD yield work?",
        "a": "PayPal's PYUSD is a payment stablecoin (issued by Paxos) backed by cash/T-bills; in the US, PayPal offers PYUSD rewards/yield to eligible holders through its own program (not a token-level yield), while in other markets yield may come via DeFi lending or yield-bearing variants. The yield source is the issuer's reserve income shared with holders or DeFi lending rates. Always check who pays the yield: the issuer program (platform risk), a fund (RWA), or a lending protocol (credit risk)."
      },
      {
        "q": "Is PYUSD yield guaranteed?",
        "a": "No; rates and availability can change or end with the program."
      },
      {
        "q": "Does PYUSD yield come from T-bills?",
        "a": "Paxos earns reserve income; how much is passed to holders depends on the program."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-private-credit-fund.html",
        "t": "What is a tokenized private credit fund?",
        "d": "A tokenized private credit fund pools investor money to lend to companies or projects that may not access a bank or a bond market. The fund…"
      },
      {
        "h": "/qa/crypto-rwa-redemption-in-kind-vs-cash.html",
        "t": "What is the difference between in-kind and cash redemption?",
        "d": "In-kind redemption gives the holder the underlying asset, such as a share, a Treasury bill or gold. Cash redemption sells the asset for the…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-superstate-ustb-yield",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does Superstate's USTB token work?",
    "shortQ": "USTB (Superstate Short Duration US Government Securities Fund) is a tokenized fund holding short-duration US Treasuries; it is registered under US securities rules and available to eligible investors (KYC/eligibility through the platform), with its token representing fund shares and yield accruing from T-bill interest minus fees. It can be held in self-custody and used in selected DeFi protocols (e.g., as collateral or in lending), subject to its transfer restrictions. The fund publishes NAV/holdings reports.",
    "title": "Superstate USTB: Tokenized Treasury Fund and On-Chain Eligibility | AutoCat",
    "desc": "USTB (Superstate Short Duration US Government Securities Fund) is a tokenized fund holding short-duration US Treasuries; it is registered under US securities rules and available to eligible investors…",
    "keywords": "crypto rwa superstate ustb yield, rwa · treasury & etf, how does superstate's ustb token work",
    "lede": "USTB is a fund share token with an off-chain administrator/NAV and on-chain token; permissioned transfers and KYC determine who can hold it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "USTB (Superstate Short Duration US Government Securities Fund) is a tokenized fund holding short-duration US Treasuries; it is registered under US securities rules and available to eligible investors (KYC/eligibility through the platform), with its token representing fund shares and yield accruing from T-bill interest minus fees."
      },
      {
        "b": "Most common cause.",
        "t": "USTB is assumed a stablecoin; it's a fund share with NAV."
      },
      {
        "b": "The fix.",
        "t": "Check eligibility, fees and NAV reports."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "USTB is a fund share token with an off-chain administrator/NAV and on-chain token; permissioned transfers and KYC determine who can hold it."
        ],
        "code": {
          "lines": [
            "// USTB (Superstate)",
            "fund: short-duration US Treasuries",
            "NAV accrual / yield from T-bills",
            "// eligible investors, KYC; DeFi use in select protocols"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "USTB is assumed a stablecoin; it's a fund share with NAV.",
          "The fund's transfer restrictions are ignored.",
          "The DeFi integrations are assumed universal."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check eligibility, fees and NAV reports.",
          "Confirm the DeFi protocol supports USTB.",
          "Understand the redemption process."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Superstate's USTB token work?",
        "a": "USTB (Superstate Short Duration US Government Securities Fund) is a tokenized fund holding short-duration US Treasuries; it is registered under US securities rules and available to eligible investors (KYC/eligibility through the platform), with its token representing fund shares and yield accruing from T-bill interest minus fees. It can be held in self-custody and used in selected DeFi protocols (e.g., as collateral or in lending), subject to its transfer restrictions. The fund publishes NAV/holdings reports."
      },
      {
        "q": "Is USTB yield fixed?",
        "a": "No. USTB yield tracks short-term Treasury rates minus fund expenses, so it changes as rates and expenses change."
      },
      {
        "q": "Can I transfer USTB to any address?",
        "a": "Transfers are restricted to eligible/allowlisted addresses per the fund's rules."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-real-estate-fractional.html",
        "t": "How does fractional real estate tokenization work?",
        "d": "In a fractional real estate tokenization, a property is held by a special purpose vehicle or a fund and the token represents a fraction of…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-franklin-benji-daily-accrual",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does Franklin Templeton's BENJI token accrue yield?",
    "shortQ": "BENJI is Franklin Templeton's tokenized money market fund (FOBXX) share; the fund invests in US government securities and cash, and the token represents a share with dividends accruing daily (paid monthly or reflected in NAV), accessible through the Benji app and compatible blockchain rails for eligible investors. It was one of the first registered US mutual funds with on-chain recordkeeping; the token is permissioned and the fund's NAV is ~$1 with yield from short-term rates minus expenses.",
    "title": "BENJI: Tokenized Money Market Fund With Daily Dividend Accrual | AutoCat",
    "desc": "BENJI is Franklin Templeton's tokenized money market fund (FOBXX) share; the fund invests in US government securities and cash, and the token represents a share with dividends accruing daily (paid…",
    "keywords": "crypto rwa franklin benji daily, rwa · treasury & etf, how does franklin templeton's benji token accrue yield",
    "lede": "BENJI is a registered money market fund share token; the fund's daily dividend accrual and NAV accounting happen off-chain, with the blockchain used for the share ledger/transfer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BENJI is Franklin Templeton's tokenized money market fund (FOBXX) share; the fund invests in US government securities and cash, and the token represents a share with dividends accruing daily (paid monthly or reflected in NAV), accessible through the Benji app and compatible blockchain rails for eligible investors."
      },
      {
        "b": "Most common cause.",
        "t": "BENJI is assumed a DeFi-composable token; it's permissioned via the fund's app."
      },
      {
        "b": "The fix.",
        "t": "Check the fund's prospectus/NAV and eligibility."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "BENJI is a registered money market fund share token; the fund's daily dividend accrual and NAV accounting happen off-chain, with the blockchain used for the share ledger/transfer."
        ],
        "code": {
          "lines": [
            "// BENJI (FOBXX)",
            "money market fund: US gov securities + cash",
            "daily dividend accrual; NAV ~$1",
            "// permissioned token, Benji app"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "BENJI is assumed a DeFi-composable token; it's permissioned via the fund's app.",
          "Daily accrual is assumed paid daily in cash.",
          "The fund's fees/expenses are ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the fund's prospectus/NAV and eligibility.",
          "Understand how dividends are paid/accrued.",
          "Compare money market yields net of fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Franklin Templeton's BENJI token accrue yield?",
        "a": "BENJI is Franklin Templeton's tokenized money market fund (FOBXX) share; the fund invests in US government securities and cash, and the token represents a share with dividends accruing daily (paid monthly or reflected in NAV), accessible through the Benji app and compatible blockchain rails for eligible investors. It was one of the first registered US mutual funds with on-chain recordkeeping; the token is permissioned and the fund's NAV is ~$1 with yield from short-term rates minus expenses."
      },
      {
        "q": "Is BENJI a stablecoin?",
        "a": "No; it is a money market fund share token designed to maintain a $1 NAV."
      },
      {
        "q": "Can BENJI be used in DeFi?",
        "a": "Limited/permissioned; it's primarily a fund recordkeeping token."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-stock-24h-trading.html",
        "t": "Why does a tokenized stock trade at night or at a premium?",
        "d": "A tokenized stock trades on-chain around the clock while the stock exchange is only open for part of the day. At night the token price is…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-token-loan-ltv.html",
        "t": "How are tokenized RWA loans valued and loan-to-value set?",
        "d": "A loan secured by a tokenized real-world asset uses a valuation of the underlying asset and a loan-to-value (LTV) ratio set by the lender.…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-money-market-liquidity-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "Are tokenized money market funds risk-free and liquid?",
    "shortQ": "Tokenized money market funds (BUIDL, BENJI, USTB, OUSG etc.) invest in short-term government securities/cash and aim to keep NAV at $1, so their credit and duration risk is low but not zero: interest rates move yields, a fund can break the buck in extreme cases, fees reduce returns, and liquidity depends on the fund's redemption terms (some allow same-day/atomic redemptions via stablecoins, others T+1/T+2 or gated for large amounts). They are securities with issuer/custodian/regulatory risks, not bank deposits.",
    "title": "Tokenized Money Market Funds: Credit, Duration and Liquidity Risk | AutoCat",
    "desc": "Tokenized money market funds (BUIDL, BENJI, USTB, OUSG etc.) invest in short-term government securities/cash and aim to keep NAV at $1, so their credit and duration risk is low but not zero: interest…",
    "keywords": "crypto rwa tokenized money market, rwa · treasury & etf, are tokenized money market funds risk-free and liquid",
    "lede": "A money market fund is a portfolio of short-term assets with a stable NAV target; its risks are credit, duration/rate, liquidity and operational/issuer.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tokenized money market funds (BUIDL, BENJI, USTB, OUSG etc.) invest in short-term government securities/cash and aim to keep NAV at $1, so their credit and duration risk is low but not zero: interest rates move yields, a fund can break the buck in extreme cases, fees reduce returns, and liquidity depends on the fund's redemption terms (some allow same-day/atomic redemptions via stablecoins, others T+1/T+2 or gated for large amounts)."
      },
      {
        "b": "Most common cause.",
        "t": "A tokenized money market fund is assumed FDIC-insured."
      },
      {
        "b": "The fix.",
        "t": "Read the fund's prospectus/redemption terms."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "A money market fund is a portfolio of short-term assets with a stable NAV target; its risks are credit, duration/rate, liquidity and operational/issuer."
        ],
        "code": {
          "lines": [
            "// risks",
            "credit: T-bill/government (low)",
            "duration: short-term rate changes",
            "liquidity: redemption terms (T+0/1/2, gates)",
            "fees: expense ratio",
            "// not FDIC insured"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A tokenized money market fund is assumed FDIC-insured.",
          "Liquidity is assumed instant for any size.",
          "The yield is assumed fixed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the fund's prospectus/redemption terms.",
          "Check holdings and maturity profile.",
          "Diversify between funds/issuers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Are tokenized money market funds risk-free and liquid?",
        "a": "Tokenized money market funds (BUIDL, BENJI, USTB, OUSG etc.) invest in short-term government securities/cash and aim to keep NAV at $1, so their credit and duration risk is low but not zero: interest rates move yields, a fund can break the buck in extreme cases, fees reduce returns, and liquidity depends on the fund's redemption terms (some allow same-day/atomic redemptions via stablecoins, others T+1/T+2 or gated for large amounts). They are securities with issuer/custodian/regulatory risks, not bank deposits."
      },
      {
        "q": "What happens if rates fall?",
        "a": "The fund's yield falls with short-term rates; NAV stays near $1."
      },
      {
        "q": "Can a money market fund break the buck?",
        "a": "Rarely, if holdings lose value or there are large redemptions; government-only funds are lower risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-gold-paxg-xaut.html",
        "t": "How do tokenized gold products like PAXG or XAUT work?",
        "d": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-token-loan-ltv.html",
        "t": "How are tokenized RWA loans valued and loan-to-value set?",
        "d": "A loan secured by a tokenized real-world asset uses a valuation of the underlying asset and a loan-to-value (LTV) ratio set by the lender.…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-treasury-token-curve-depeg",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "Why would a tokenized Treasury token trade below its NAV?",
    "shortQ": "A tokenized Treasury (e.g., BUIDL, OUSG) can trade at a discount to NAV on secondary markets when holders need liquidity faster than the fund's redemption process allows, when redemption is gated/limited to certain times, or when the market doubts the NAV/issuer. Because transfer is permissioned, secondary liquidity is thin and discounts can appear in DeFi pools; arbitrage is limited by KYC/allowlist and redemption queues. Check the fund's NAV report and redemption terms to judge whether the discount is a liquidity premium or a real impairment.",
    "title": "Tokenized Treasury Depeg: Secondary Discounts and Redemption | AutoCat",
    "desc": "A tokenized Treasury (e.g., BUIDL, OUSG) can trade at a discount to NAV on secondary markets when holders need liquidity faster than the fund's redemption process allows, when redemption is…",
    "keywords": "crypto rwa treasury token curve, rwa · treasury & etf, why would a tokenized treasury token trade below its nav",
    "lede": "NAV is the fundamental value; secondary market price depends on buyer demand and the ease of redeeming at NAV. Redemption frictions create discounts.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A tokenized Treasury (e.g., BUIDL, OUSG) can trade at a discount to NAV on secondary markets when holders need liquidity faster than the fund's redemption process allows, when redemption is gated/limited to certain times, or when the market doubts the NAV/issuer."
      },
      {
        "b": "Most common cause.",
        "t": "A discount is assumed to mean the fund is insolvent."
      },
      {
        "b": "The fix.",
        "t": "Compare market price with the latest NAV."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "NAV is the fundamental value; secondary market price depends on buyer demand and the ease of redeeming at NAV. Redemption frictions create discounts."
        ],
        "code": {
          "lines": [
            "// market price vs NAV",
            "discount: thin liquidity / redemption friction",
            "premium: strong demand for on-chain yield/collateral",
            "// arbitrage gated by allowlist & redemption terms"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A discount is assumed to mean the fund is insolvent.",
          "Permissioned liquidity is ignored when planning exits.",
          "NAV is assumed continuous."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Compare market price with the latest NAV.",
          "Read redemption terms/queue.",
          "Don't rely on secondary liquidity for large exits."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why would a tokenized Treasury token trade below its NAV?",
        "a": "A tokenized Treasury (e.g., BUIDL, OUSG) can trade at a discount to NAV on secondary markets when holders need liquidity faster than the fund's redemption process allows, when redemption is gated/limited to certain times, or when the market doubts the NAV/issuer. Because transfer is permissioned, secondary liquidity is thin and discounts can appear in DeFi pools; arbitrage is limited by KYC/allowlist and redemption queues. Check the fund's NAV report and redemption terms to judge whether the discount is a liquidity premium or a real impairment."
      },
      {
        "q": "Can I arbitrage a discount by redeeming?",
        "a": "Only if you're eligible to redeem at NAV and the redemption isn't gated; otherwise the discount can persist."
      },
      {
        "q": "Are premiums possible?",
        "a": "Yes; on-chain demand for yield/collateral can create premiums in thin markets."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-gold-paxg-xaut.html",
        "t": "How do tokenized gold products like PAXG or XAUT work?",
        "d": "PAXG and XAUT are tokens backed by physical gold held in a vault by a custodian. Each token represents a set amount of fine gold, usually…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-permissioned-kyc-transfer",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How does KYC/allowlisting work for permissioned RWA tokens?",
    "shortQ": "Permissioned RWA tokens (ERC-3643/ERC-1400 styles) check every transfer against an on-chain identity/allowlist registry: only addresses whose owners passed KYC and meet the token's rules (jurisdiction, investor type) can hold or receive the token. The issuer/agent can freeze or force-transfer in some cases (for legal reasons), and transfers to non-allowlisted addresses revert. This makes the token a security/compliance instrument rather than a permissionless ERC-20; users must complete onboarding before receiving tokens.",
    "title": "Permissioned RWA Tokens: ERC-3643 KYC and Transfer Rules | AutoCat",
    "desc": "Permissioned RWA tokens (ERC-3643/ERC-1400 styles) check every transfer against an on-chain identity/allowlist registry: only addresses whose owners passed KYC and meet the token's rules…",
    "keywords": "crypto rwa permissioned kyc transfer, rwa · treasury & etf, how does kyc/allowlisting work for permissioned rwa tokens",
    "lede": "The token contract consults an identity registry/compliance contract on each transfer; the registry is managed by the issuer/transfer agent.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Permissioned RWA tokens (ERC-3643/ERC-1400 styles) check every transfer against an on-chain identity/allowlist registry: only addresses whose owners passed KYC and meet the token's rules (jurisdiction, investor type) can hold or receive the token."
      },
      {
        "b": "Most common cause.",
        "t": "A permissioned token is sent to an unverified wallet and the transfer reverts."
      },
      {
        "b": "The fix.",
        "t": "Complete KYC/onboarding before receiving tokens."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "The token contract consults an identity registry/compliance contract on each transfer; the registry is managed by the issuer/transfer agent."
        ],
        "code": {
          "lines": [
            "// ERC-3643",
            "transfer checks: identityRegistry.isVerified(to)",
            "compliance.canTransfer(from, to, amount)",
            "// non-allowlisted -> revert",
            "// issuer can freeze/force transfer per rules"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A permissioned token is sent to an unverified wallet and the transfer reverts.",
          "The user expects to transfer to any DEX pool; pool addresses need to be verified.",
          "The issuer's freeze/force-transfer powers are ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Complete KYC/onboarding before receiving tokens.",
          "Check the recipient wallet is verified.",
          "Read the token's compliance rules and issuer powers."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does KYC/allowlisting work for permissioned RWA tokens?",
        "a": "Permissioned RWA tokens (ERC-3643/ERC-1400 styles) check every transfer against an on-chain identity/allowlist registry: only addresses whose owners passed KYC and meet the token's rules (jurisdiction, investor type) can hold or receive the token. The issuer/agent can freeze or force-transfer in some cases (for legal reasons), and transfers to non-allowlisted addresses revert. This makes the token a security/compliance instrument rather than a permissionless ERC-20; users must complete onboarding before receiving tokens."
      },
      {
        "q": "Can I use a permissioned token on a DEX?",
        "a": "Only with an approved/verified pool or a compliant DEX; public pools often can't hold the token."
      },
      {
        "q": "Can the issuer freeze my tokens?",
        "a": "Many permissioned tokens include freeze/seize functions for legal compliance; check the contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-private-credit-fund.html",
        "t": "What is a tokenized private credit fund?",
        "d": "A tokenized private credit fund pools investor money to lend to companies or projects that may not access a bank or a bond market. The fund…"
      },
      {
        "h": "/qa/crypto-rwa-nav-price-oracle.html",
        "t": "How is the price of a tokenized asset set from net asset value?",
        "d": "The net asset value (NAV) is the value of the underlying assets minus liabilities, divided by the number of tokens. It is calculated by the…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-erc7540-async-redeem",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "What is ERC-7540 asynchronous redemption for tokenized funds?",
    "shortQ": "ERC-7540 extends ERC-4626 for asynchronous vaults/funds: deposits and redemptions are requests that are processed later (e.g., daily NAV cycle, T+1 settlement) rather than instant. A user submits a deposit/redeem request, the operator fulfills or claims it after the fund's cycle, and shares/assets are issued or paid then. This matches real-world funds where the underlying T-bills settle on business days; users must plan for the processing delay and the fact that the request can be pending/cancellable depending on the implementation.",
    "title": "ERC-7540: Async Deposit and Redemption Requests for RWAs | AutoCat",
    "desc": "ERC-7540 extends ERC-4626 for asynchronous vaults/funds: deposits and redemptions are requests that are processed later (e.g., daily NAV cycle, T+1 settlement) rather than instant.",
    "keywords": "crypto rwa erc7540 async redeem, rwa · treasury & etf, what is erc-7540 asynchronous redemption for tokenized funds",
    "lede": "Async vaults separate request/claim from settlement so the on-chain vault can sync with off-chain fund NAV and settlement cycles.",
    "short": [
      {
        "b": "The short answer.",
        "t": "ERC-7540 extends ERC-4626 for asynchronous vaults/funds: deposits and redemptions are requests that are processed later (e.g., daily NAV cycle, T+1 settlement) rather than instant."
      },
      {
        "b": "Most common cause.",
        "t": "Redemption is assumed instant like a stablecoin."
      },
      {
        "b": "The fix.",
        "t": "Read the fund's request/claim process and cycle."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Async vaults separate request/claim from settlement so the on-chain vault can sync with off-chain fund NAV and settlement cycles."
        ],
        "code": {
          "lines": [
            "// ERC-7540",
            "requestDeposit / requestRedeem -> pending request",
            "operator fulfills -> claimDeposit / claimRedeem",
            "// processing at NAV cycle (e.g., daily)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Redemption is assumed instant like a stablecoin.",
          "The request can be pending for days and the user plans liquidity wrongly.",
          "The NAV used for settlement is assumed to be the request-time NAV."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the fund's request/claim process and cycle.",
          "Plan for settlement delays.",
          "Check cancellation rules for pending requests."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is ERC-7540 asynchronous redemption for tokenized funds?",
        "a": "ERC-7540 extends ERC-4626 for asynchronous vaults/funds: deposits and redemptions are requests that are processed later (e.g., daily NAV cycle, T+1 settlement) rather than instant. A user submits a deposit/redeem request, the operator fulfills or claims it after the fund's cycle, and shares/assets are issued or paid then. This matches real-world funds where the underlying T-bills settle on business days; users must plan for the processing delay and the fact that the request can be pending/cancellable depending on the implementation."
      },
      {
        "q": "Why async instead of instant?",
        "a": "Real fund assets settle at NAV on business-day cycles; async requests synchronize on-chain claims with off-chain settlement."
      },
      {
        "q": "Which tokens use ERC-7540?",
        "a": "Several tokenized RWA vaults and funds (e.g., some Ondo/other platforms); check the specific contract."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-erc3643-permissioned-token.html",
        "t": "What is ERC-3643 and how does a permissioned token work?",
        "d": "ERC-3643 is a token standard for permissioned real-world asset tokens. Its transfer function checks that both the sender and the recipient…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-collateral-lending.html",
        "t": "Can tokenized real-world assets be used as collateral in DeFi lending?",
        "d": "Some DeFi lending markets accept tokenized Treasuries, private credit or other RWA tokens as collateral for stablecoin loans. The market…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-repo-collateral",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "What is tokenized repo and how does it work as collateral?",
    "shortQ": "Repo (repurchase agreement) is short-term borrowing against securities collateral: one party sells securities and agrees to buy them back at a slightly higher price. Tokenized repo brings this on-chain with tokenized Treasuries as collateral and stablecoins as cash, enabling 24/7 collateralized lending and intraday liquidity for institutions (e.g., platforms like Fence, Treasury-backed repo). Risks include collateral valuation/liquidity, issuer/custody of the tokenized collateral, smart contract risk and legal enforceability in default.",
    "title": "Tokenized Repo: Collateralized Short-Term Lending On-Chain | AutoCat",
    "desc": "Repo (repurchase agreement) is short-term borrowing against securities collateral: one party sells securities and agrees to buy them back at a slightly higher price.",
    "keywords": "crypto rwa tokenized repo collateral, rwa · treasury & etf, what is tokenized repo and how does it work as collateral",
    "lede": "Repo is a secured loan (cash lender receives securities collateral with a haircut); tokenization makes the collateral transferable and the repo automatable on-chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Repo (repurchase agreement) is short-term borrowing against securities collateral: one party sells securities and agrees to buy them back at a slightly higher price."
      },
      {
        "b": "Most common cause.",
        "t": "Repo is assumed risk-free; collateral can lose liquidity/value."
      },
      {
        "b": "The fix.",
        "t": "Understand the haircut, margin calls and collateral eligibility."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Repo is a secured loan (cash lender receives securities collateral with a haircut); tokenization makes the collateral transferable and the repo automatable on-chain."
        ],
        "code": {
          "lines": [
            "// repo",
            "borrower sells tokenized T-bill, agrees to repurchase at higher price",
            "cash lender holds collateral (haircut)",
            "// default: lender keeps/sells collateral"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Repo is assumed risk-free; collateral can lose liquidity/value.",
          "The haircut and margin calls are ignored.",
          "Legal enforceability of on-chain collateral is assumed."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Understand the haircut, margin calls and collateral eligibility.",
          "Check the tokenized collateral's issuer/legal claim.",
          "Assess smart-contract and counterparty risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is tokenized repo and how does it work as collateral?",
        "a": "Repo (repurchase agreement) is short-term borrowing against securities collateral: one party sells securities and agrees to buy them back at a slightly higher price. Tokenized repo brings this on-chain with tokenized Treasuries as collateral and stablecoins as cash, enabling 24/7 collateralized lending and intraday liquidity for institutions (e.g., platforms like Fence, Treasury-backed repo). Risks include collateral valuation/liquidity, issuer/custody of the tokenized collateral, smart contract risk and legal enforceability in default."
      },
      {
        "q": "How is tokenized repo different from a DeFi loan?",
        "a": "It uses tokenized securities as collateral with institutional/legal agreements and often shorter terms/rates; DeFi loans use crypto collateral in a protocol."
      },
      {
        "q": "What happens if the borrower defaults?",
        "a": "The lender liquidates the collateral; legal structure determines recourse."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-asset-proof-of-reserve.html",
        "t": "How is the backing of a tokenized asset verified?",
        "d": "The issuer of a tokenized asset should publish regular reserve reports from an independent auditor, trustee or custodian, listing the…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-fund-transfer-restrictions.html",
        "t": "Why do tokenized funds restrict transfers to approved wallets?",
        "d": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-gold-liquidity-premium",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "Why do tokenized gold tokens trade at a premium or discount to spot gold?",
    "shortQ": "Tokenized gold tokens like PAXG and XAUT represent a claim on vaulted gold (1 token = 1 fine troy ounce or similar); their price tracks spot gold but can trade at a small premium/discount due to liquidity, redemption/settlement costs, custody/audit trust, market hours (spot gold trades 24/5 while tokens trade 24/7) and fees. Redemption for physical gold has minimums/fees and KYC. The issuer/custodian holds the gold (audited periodically); counterparty and vault/custody risk exist.",
    "title": "Tokenized Gold (PAXG/XAUT): Premium, Fees and Redemption | AutoCat",
    "desc": "Tokenized gold tokens like PAXG and XAUT represent a claim on vaulted gold (1 token = 1 fine troy ounce or similar); their price tracks spot gold but can trade at a small premium/discount due to…",
    "keywords": "crypto rwa tokenized gold liquidity, rwa · treasury & etf, why do tokenized gold tokens trade at a premium or discount to spot gold",
    "lede": "Each token is backed by allocated gold in a vault (or a claim) with periodic audits; market price = spot gold ± liquidity/counterparty premium.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tokenized gold tokens like PAXG and XAUT represent a claim on vaulted gold (1 token = 1 fine troy ounce or similar); their price tracks spot gold but can trade at a small premium/discount due to liquidity, redemption/settlement costs, custody/audit trust, market hours (spot gold trades 24/5 while tokens trade 24/7) and fees."
      },
      {
        "b": "Most common cause.",
        "t": "Tokenized gold is assumed physically redeemable for small amounts."
      },
      {
        "b": "The fix.",
        "t": "Check the issuer's custody and audit reports."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Each token is backed by allocated gold in a vault (or a claim) with periodic audits; market price = spot gold ± liquidity/counterparty premium."
        ],
        "code": {
          "lines": [
            "// PAXG/XAUT",
            "1 token = 1 fine troy oz (check each)",
            "backed by vaulted gold, periodic audits",
            "redemption: physical, min/fees, KYC",
            "// spot gold 24/5 vs token 24/7"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Tokenized gold is assumed physically redeemable for small amounts.",
          "The token price is assumed always equal to spot gold.",
          "Custody/audit risk is ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the issuer's custody and audit reports.",
          "Compare the token price with spot gold (premium/discount).",
          "Understand redemption minimums/fees."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do tokenized gold tokens trade at a premium or discount to spot gold?",
        "a": "Tokenized gold tokens like PAXG and XAUT represent a claim on vaulted gold (1 token = 1 fine troy ounce or similar); their price tracks spot gold but can trade at a small premium/discount due to liquidity, redemption/settlement costs, custody/audit trust, market hours (spot gold trades 24/5 while tokens trade 24/7) and fees. Redemption for physical gold has minimums/fees and KYC. The issuer/custodian holds the gold (audited periodically); counterparty and vault/custody risk exist."
      },
      {
        "q": "Is tokenized gold the same as gold ETF?",
        "a": "Both track gold; tokens are 24/7 on-chain with issuer/custody risk, ETFs trade on exchanges with brokerage/custody."
      },
      {
        "q": "Can I redeem 1 token for physical gold?",
        "a": "Redemption usually requires larger minimums and KYC/fees; check the issuer's terms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-stocks-xstocks.html",
        "t": "How do tokenized stocks like xStocks work?",
        "d": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share. The token is usually…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-private-credit-default",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "What are the risks of tokenized private credit funds?",
    "shortQ": "Tokenized private credit funds (e.g., on-chain credit/private credit pools) lend to businesses/loans and pass yield to token holders; yields are higher than T-bills because the loans carry credit risk (defaults), illiquidity (loans aren't readily sellable) and valuation uncertainty (loan marks may be stale or optimistic). Risks include borrower defaults, concentration, manager/curator decisions, legal enforceability and redemption gates during stress. They are not stablecoins; token value can fall if loans default.",
    "title": "Tokenized Private Credit: Default, Illiquidity and Valuation Risk | AutoCat",
    "desc": "Tokenized private credit funds (e.g., on-chain credit/private credit pools) lend to businesses/loans and pass yield to token holders; yields are higher than T-bills because the loans carry credit…",
    "keywords": "crypto rwa tokenized private credit, rwa · treasury & etf, what are the risks of tokenized private credit funds",
    "lede": "Private credit returns = borrower interest minus losses/fees; the fund/manager selects loans and reports NAV/valuation off-chain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tokenized private credit funds (e.g., on-chain credit/private credit pools) lend to businesses/loans and pass yield to token holders; yields are higher than T-bills because the loans carry credit risk (defaults), illiquidity (loans aren't readily sellable) and valuation uncertainty (loan marks may be stale or optimistic)."
      },
      {
        "b": "Most common cause.",
        "t": "High yield is assumed safe because it's 'on-chain'."
      },
      {
        "b": "The fix.",
        "t": "Read the fund's loan book, manager and valuation policy."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Private credit returns = borrower interest minus losses/fees; the fund/manager selects loans and reports NAV/valuation off-chain."
        ],
        "code": {
          "lines": [
            "// private credit fund",
            "yield: loan interest",
            "risks: default, recovery, illiquidity, stale valuation",
            "redemption: gates/queues",
            "// manager/curator selection risk"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "High yield is assumed safe because it's 'on-chain'.",
          "Loan valuations are assumed accurate/current.",
          "Redemption is assumed liquid."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Read the fund's loan book, manager and valuation policy.",
          "Limit allocation to a small portion of your portfolio.",
          "Understand lockups/redemption gates."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the risks of tokenized private credit funds?",
        "a": "Tokenized private credit funds (e.g., on-chain credit/private credit pools) lend to businesses/loans and pass yield to token holders; yields are higher than T-bills because the loans carry credit risk (defaults), illiquidity (loans aren't readily sellable) and valuation uncertainty (loan marks may be stale or optimistic). Risks include borrower defaults, concentration, manager/curator decisions, legal enforceability and redemption gates during stress. They are not stablecoins; token value can fall if loans default."
      },
      {
        "q": "What happens if a borrower defaults?",
        "a": "The fund's NAV drops by the loss net of recovery; token holders bear it."
      },
      {
        "q": "Is private credit insured?",
        "a": "Generally not; there may be reserve/overcollateralization buffers depending on the structure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-money-market-liquidity.html",
        "t": "How liquid is a tokenized Treasury or money market fund?",
        "d": "A tokenized Treasury fund is liquid only if the issuer or a partner offers same-day or next-day redemption and the token has a secondary…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-custodian-bankruptcy.html",
        "t": "What happens to tokenized assets if the custodian fails?",
        "d": "If the custodian of a tokenized asset fails, the holders' position depends on whether the asset is held in a segregated account for the…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-fund-nav-stale",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "Why does my tokenized fund's price not update on weekends?",
    "shortQ": "Tokenized funds report NAV on business days (following the underlying markets/settlement). On weekends and holidays, the on-chain price feed or NAV stops updating, so the token trades against a stale price; Treasury interest still accrues, but the reported NAV/price lags. In DeFi, a stale NAV can be exploited if a protocol uses it as an oracle while the market price moves, or can misstate collateral values; protocols usually apply staleness checks or limit the use of such tokens.",
    "title": "Stale NAV: Weekend/Holiday Pricing for Tokenized Funds | AutoCat",
    "desc": "Tokenized funds report NAV on business days (following the underlying markets/settlement).",
    "keywords": "crypto rwa tokenized fund nav, rwa · treasury & etf, why does my tokenized fund's price not update on weekends",
    "lede": "NAV is an off-chain accounting value updated on business days; the on-chain oracle reflects the last reported NAV until the next update.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Tokenized funds report NAV on business days (following the underlying markets/settlement)."
      },
      {
        "b": "Most common cause.",
        "t": "The token price is assumed to move continuously with rates."
      },
      {
        "b": "The fix.",
        "t": "Check the NAV update schedule and oracle heartbeat for the protocol."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "NAV is an off-chain accounting value updated on business days; the on-chain oracle reflects the last reported NAV until the next update."
        ],
        "code": {
          "lines": [
            "// NAV update: business days",
            "weekend: stale price feed",
            "// DeFi oracle: staleness check/heartbeat",
            "// interest still accrues to NAV at next update"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The token price is assumed to move continuously with rates.",
          "Stale NAV is used as a live oracle without checks.",
          "The user sells at a discount because the price looks flat."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check the NAV update schedule and oracle heartbeat for the protocol.",
          "Avoid relying on stale prices for large trades.",
          "Prefer protocols with staleness/depeg checks."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does my tokenized fund's price not update on weekends?",
        "a": "Tokenized funds report NAV on business days (following the underlying markets/settlement). On weekends and holidays, the on-chain price feed or NAV stops updating, so the token trades against a stale price; Treasury interest still accrues, but the reported NAV/price lags. In DeFi, a stale NAV can be exploited if a protocol uses it as an oracle while the market price moves, or can misstate collateral values; protocols usually apply staleness checks or limit the use of such tokens."
      },
      {
        "q": "Does the fund lose money on weekends?",
        "a": "No; interest accrues, but the reported NAV/price doesn't update until the next business day."
      },
      {
        "q": "Can I redeem on weekends?",
        "a": "Depends on the fund; many redemptions process only on business days (ERC-7540 async)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-transfer-agent-role.html",
        "t": "What does a transfer agent do for a tokenized asset?",
        "d": "A transfer agent keeps the official record of who owns a tokenized security or fund unit, processes transfers, verifies that buyers and…"
      },
      {
        "h": "/qa/crypto-rwa-what-is-tokenized-treasury.html",
        "t": "What is a tokenized US Treasury product?",
        "d": "A tokenized Treasury product is a blockchain token that represents a share of a fund or a direct holding of short-term US government debt,…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-accredited-investor-verification",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How do I get verified as an accredited or eligible investor for tokenized RWAs?",
    "shortQ": "To hold permissioned tokenized securities (funds, T-bills, private credit) you complete an onboarding process with the issuer/platform: identity verification (KYC), accreditation/eligibility checks (income/net worth or entity type, depending on jurisdiction and exemptions like Reg D 506(c) in the US), sanctions screening, and often wallet address verification (signing a message to prove wallet control). After approval, your wallet is allowlisted in the token's registry. This protects the issuer's legal compliance and means investors must be prepared for restricted transfers.",
    "title": "RWA Onboarding: KYC, Accreditation and Wallet Allowlisting | AutoCat",
    "desc": "To hold permissioned tokenized securities (funds, T-bills, private credit) you complete an onboarding process with the issuer/platform: identity verification (KYC), accreditation/eligibility checks…",
    "keywords": "crypto rwa accredited investor verification, rwa · treasury & etf, how do i get verified as an accredited or eligible investor for tokenized rwas",
    "lede": "Securities laws limit who can buy certain offerings; the issuer's platform verifies identity/accreditation and registers the wallet in the token's allowlist.",
    "short": [
      {
        "b": "The short answer.",
        "t": "To hold permissioned tokenized securities (funds, T-bills, private credit) you complete an onboarding process with the issuer/platform: identity verification (KYC), accreditation/eligibility checks (income/net worth or entity type, depending on jurisdiction and exemptions like Reg D 506(c) in the US), sanctions screening, and often wallet address verification (signing a message to prove wallet control)."
      },
      {
        "b": "Most common cause.",
        "t": "A retail user is assumed able to buy any tokenized fund."
      },
      {
        "b": "The fix.",
        "t": "Follow the issuer's/ platform's onboarding requirements."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Securities laws limit who can buy certain offerings; the issuer's platform verifies identity/accreditation and registers the wallet in the token's allowlist."
        ],
        "code": {
          "lines": [
            "// onboarding",
            "1. platform account + KYC (ID, address)",
            "2. accreditation/eligibility (income/net worth or entity)",
            "3. wallet verification (sign message) + allowlist",
            "4. subscribe/transfer enabled"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A retail user is assumed able to buy any tokenized fund.",
          "Wallet allowlisting is skipped and transfers revert.",
          "Accreditation documents are faked (fraud/legal risk)."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Follow the issuer's/ platform's onboarding requirements.",
          "Use a wallet you control and verify the address.",
          "Understand transfer restrictions and tax reporting."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I get verified as an accredited or eligible investor for tokenized RWAs?",
        "a": "To hold permissioned tokenized securities (funds, T-bills, private credit) you complete an onboarding process with the issuer/platform: identity verification (KYC), accreditation/eligibility checks (income/net worth or entity type, depending on jurisdiction and exemptions like Reg D 506(c) in the US), sanctions screening, and often wallet address verification (signing a message to prove wallet control). After approval, your wallet is allowlisted in the token's registry. This protects the issuer's legal compliance and means investors must be prepared for restricted transfers."
      },
      {
        "q": "Can I use a hardware wallet for RWA tokens?",
        "a": "Yes, if the wallet address is allowlisted and can sign the token's transfer requirements."
      },
      {
        "q": "Is accreditation the same everywhere?",
        "a": "No; rules differ by jurisdiction (US accredited investor vs EU/UK/Korea regimes)."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-stocks-xstocks.html",
        "t": "How do tokenized stocks like xStocks work?",
        "d": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share. The token is usually…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-fund-transfer-restrictions.html",
        "t": "Why do tokenized funds restrict transfers to approved wallets?",
        "d": "Tokenized funds restrict transfers because the fund units are securities or regulated claims that can only be held by eligible investors in…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-custody-crypto-vs-bank-trust",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "Who holds the assets behind an RWA token and what if the custodian fails?",
    "shortQ": "RWA tokens rely on off-chain custody: T-bills/cash may be held at a bank, broker-dealer, fund administrator or a qualified crypto custodian, and the token's value depends on that custodian holding the assets and honoring redemptions. If the custodian fails or is fraudulent, the token can be impaired; legal structures (segregated accounts, bankruptcy-remote SPVs, trust arrangements) determine whether holders' assets are protected. Diversify across issuers/custodians and read the offering documents for custody/bankruptcy details.",
    "title": "RWA Custody: Bank, Broker-Dealer and Crypto Custodian Risk | AutoCat",
    "desc": "RWA tokens rely on off-chain custody: T-bills/cash may be held at a bank, broker-dealer, fund administrator or a qualified crypto custodian, and the token's value depends on that custodian holding…",
    "keywords": "crypto rwa custody crypto vs, rwa · treasury & etf, who holds the assets behind an rwa token and what if the custodian fails",
    "lede": "The token is a claim on off-chain assets through legal agreements and custodians; custody risk is a key RWA risk that blockchain transparency doesn't remove.",
    "short": [
      {
        "b": "The short answer.",
        "t": "RWA tokens rely on off-chain custody: T-bills/cash may be held at a bank, broker-dealer, fund administrator or a qualified crypto custodian, and the token's value depends on that custodian holding the assets and honoring redemptions."
      },
      {
        "b": "Most common cause.",
        "t": "On-chain tokens are assumed free of off-chain custody risk."
      },
      {
        "b": "The fix.",
        "t": "Read the legal structure and custodian details."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The token is a claim on off-chain assets through legal agreements and custodians; custody risk is a key RWA risk that blockchain transparency doesn't remove."
        ],
        "code": {
          "lines": [
            "// custody chain",
            "token -> fund/SPV -> custodian (bank/broker) -> assets",
            "// risks: custodian failure, fraud, segregation, legal claim",
            "// read offering docs: bankruptcy-remote? segregated?"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "On-chain tokens are assumed free of off-chain custody risk.",
          "The custodian's identity/health is ignored.",
          "Segregation is assumed automatic."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Read the legal structure and custodian details.",
          "Check the custodian's regulator/health.",
          "Diversify across issuers."
        ]
      }
    ],
    "faq": [
      {
        "q": "Who holds the assets behind an RWA token and what if the custodian fails?",
        "a": "RWA tokens rely on off-chain custody: T-bills/cash may be held at a bank, broker-dealer, fund administrator or a qualified crypto custodian, and the token's value depends on that custodian holding the assets and honoring redemptions. If the custodian fails or is fraudulent, the token can be impaired; legal structures (segregated accounts, bankruptcy-remote SPVs, trust arrangements) determine whether holders' assets are protected. Diversify across issuers/custodians and read the offering documents for custody/bankruptcy details."
      },
      {
        "q": "Are assets segregated if the custodian fails?",
        "a": "Depends on the legal structure (trust/bankruptcy-remote SPV vs bare custody); read the docs."
      },
      {
        "q": "Does proof of reserve help?",
        "a": "It shows assets exist at the custodian at a point in time, not that they're legally ring-fenced."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-token-redemption-queue.html",
        "t": "Why does a tokenized asset have a redemption queue?",
        "d": "A redemption queue appears when holders ask to redeem more than the issuer can settle at once, because the underlying asset needs time to…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-onchain-treasury-collateral-ltv",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How much can I borrow against tokenized Treasury collateral in DeFi?",
    "shortQ": "Protocols that accept tokenized Treasuries (e.g., BUIDL-backed, USDY/OUSG-based markets) set a loan-to-value (LTV) well below the asset's NAV (e.g., 80-90%) and price it using a NAV oracle with staleness checks; because the asset is permissioned/less liquid, the LTV and liquidation mechanics are more conservative. Borrowing against a T-bill token lets you keep the yield while getting stablecoin liquidity, but you bear oracle/staleness risk, issuer/custodian risk and liquidation risk on a discount event.",
    "title": "Tokenized Treasury Collateral: LTV and Oracle Design | AutoCat",
    "desc": "Protocols that accept tokenized Treasuries (e.g., BUIDL-backed, USDY/OUSG-based markets) set a loan-to-value (LTV) well below the asset's NAV (e.g., 80-90%) and price it using a NAV oracle with…",
    "keywords": "crypto rwa onchain treasury collateral, rwa · treasury & etf, how much can i borrow against tokenized treasury collateral in defi",
    "lede": "LTV = debt / collateral value (NAV-based); protocols balance yield-bearing collateral against stablecoin borrowing, with risk parameters for price staleness and liquidity.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Protocols that accept tokenized Treasuries (e.g., BUIDL-backed, USDY/OUSG-based markets) set a loan-to-value (LTV) well below the asset's NAV (e.g., 80-90%) and price it using a NAV oracle with staleness checks; because the asset is permissioned/less liquid, the LTV and liquidation mechanics are more conservative."
      },
      {
        "b": "Most common cause.",
        "t": "LTV is assumed the same as for a stablecoin collateral."
      },
      {
        "b": "The fix.",
        "t": "Check the protocol's LTV/oracle for the specific RWA token."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "LTV = debt / collateral value (NAV-based); protocols balance yield-bearing collateral against stablecoin borrowing, with risk parameters for price staleness and liquidity."
        ],
        "code": {
          "lines": [
            "collateral: tokenized T-bill (NAV ~$1)",
            "LTV e.g. 80-90%; liquidation threshold lower than LTV",
            "oracle: NAV feed + staleness check",
            "// risk: NAV delay, issuer, liquidity"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "LTV is assumed the same as for a stablecoin collateral.",
          "NAV staleness is ignored.",
          "The borrowed proceeds are assumed free."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the protocol's LTV/oracle for the specific RWA token.",
          "Keep a buffer for NAV/liquidity events.",
          "Confirm the token is accepted on the venue."
        ]
      }
    ],
    "faq": [
      {
        "q": "How much can I borrow against tokenized Treasury collateral in DeFi?",
        "a": "Protocols that accept tokenized Treasuries (e.g., BUIDL-backed, USDY/OUSG-based markets) set a loan-to-value (LTV) well below the asset's NAV (e.g., 80-90%) and price it using a NAV oracle with staleness checks; because the asset is permissioned/less liquid, the LTV and liquidation mechanics are more conservative. Borrowing against a T-bill token lets you keep the yield while getting stablecoin liquidity, but you bear oracle/staleness risk, issuer/custodian risk and liquidation risk on a discount event."
      },
      {
        "q": "Can I keep earning yield while borrowing?",
        "a": "Often yes; the tokenized T-bill stays as collateral earning yield, while you borrow stablecoins against it."
      },
      {
        "q": "What if the NAV feed becomes stale?",
        "a": "The protocol may freeze liquidations or require fresh NAV; check its staleness policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-money-market-liquidity.html",
        "t": "How liquid is a tokenized Treasury or money market fund?",
        "d": "A tokenized Treasury fund is liquid only if the issuer or a partner offers same-day or next-day redemption and the token has a secondary…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-private-credit-fund.html",
        "t": "What is a tokenized private credit fund?",
        "d": "A tokenized private credit fund pools investor money to lend to companies or projects that may not access a bank or a bond market. The fund…"
      }
    ]
  },
  {
    "slug": "crypto-rwa-tokenized-bond-duration-rate-risk",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "RWA · Treasury & ETF",
    "question": "How do interest rate changes affect tokenized bonds and Treasury tokens?",
    "shortQ": "A bond's price moves inversely with interest rates, and the sensitivity is measured by duration: short-term Treasury tokens (T-bills, money market funds) have near-zero duration and stable NAV, so rate changes mainly change yield; longer-dated tokenized bonds (e.g., tokenized 5-10 year Treasuries or corporate bonds) have higher duration, so rising rates reduce their price even if the issuer never defaults. Before buying a tokenized bond, check its maturity/duration and whether the token's price/oracle reflects rate moves.",
    "title": "Tokenized Bonds: Duration and Rate Risk Explained | AutoCat",
    "desc": "A bond's price moves inversely with interest rates, and the sensitivity is measured by duration: short-term Treasury tokens (T-bills, money market funds) have near-zero duration and stable NAV, so…",
    "keywords": "crypto rwa tokenized bond duration, rwa · treasury & etf, how do interest rate changes affect tokenized bonds and treasury tokens",
    "lede": "Duration = price sensitivity to yield changes; short-duration assets keep stable value, long-duration bonds fluctuate with market yields.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A bond's price moves inversely with interest rates, and the sensitivity is measured by duration: short-term Treasury tokens (T-bills, money market funds) have near-zero duration and stable NAV, so rate changes mainly change yield; longer-dated tokenized bonds (e.g., tokenized 5-10 year Treasuries or corporate bonds) have higher duration, so rising rates reduce their price even if the issuer never defaults."
      },
      {
        "b": "Most common cause.",
        "t": "Tokenized bonds are assumed stable in price like stablecoins."
      },
      {
        "b": "The fix.",
        "t": "Match the bond's duration to your time horizon."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Duration = price sensitivity to yield changes; short-duration assets keep stable value, long-duration bonds fluctuate with market yields."
        ],
        "code": {
          "lines": [
            "price change ~= -duration * yield change",
            "T-bill/MMF: duration ~ months -> stable NAV",
            "5-10y bond: price falls when yields rise",
            "// check maturity & oracle"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Tokenized bonds are assumed stable in price like stablecoins.",
          "Duration/maturity is ignored.",
          "Yield changes aren't linked to price changes."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Match the bond's duration to your time horizon.",
          "Check whether the token is priced at NAV or market (mark-to-market).",
          "Understand rate risk vs credit risk."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do interest rate changes affect tokenized bonds and Treasury tokens?",
        "a": "A bond's price moves inversely with interest rates, and the sensitivity is measured by duration: short-term Treasury tokens (T-bills, money market funds) have near-zero duration and stable NAV, so rate changes mainly change yield; longer-dated tokenized bonds (e.g., tokenized 5-10 year Treasuries or corporate bonds) have higher duration, so rising rates reduce their price even if the issuer never defaults. Before buying a tokenized bond, check its maturity/duration and whether the token's price/oracle reflects rate moves."
      },
      {
        "q": "Can a tokenized Treasury bond lose value?",
        "a": "Yes, longer-dated ones can fall in price when yields rise; short T-bills are much less sensitive."
      },
      {
        "q": "Is yield fixed?",
        "a": "Fixed-rate bonds have fixed coupons; tokenized floating-rate assets track short-term rates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-stocks-xstocks.html",
        "t": "How do tokenized stocks like xStocks work?",
        "d": "A tokenized stock is a blockchain token that tracks the price and economic exposure of a listed company's share. The token is usually…"
      },
      {
        "h": "/qa/crypto-rwa-rwa-token-loan-ltv.html",
        "t": "How are tokenized RWA loans valued and loan-to-value set?",
        "d": "A loan secured by a tokenized real-world asset uses a valuation of the underlying asset and a loan-to-value (LTV) ratio set by the lender.…"
      }
    ]
  },
  {
    "slug": "crypto-macro-cpi-report-release-time-impact",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "When is US CPI released and why does it move crypto prices?",
    "shortQ": "The US Consumer Price Index is released monthly by the BLS at 8:30 AM Eastern Time (about mid-month, e.g., around the 10th-15th). CPI measures inflation; a higher-than-expected print raises expectations for tighter Fed policy (higher rates for longer) and usually pressures risk assets including crypto, while a lower print is usually supportive. Because crypto trades 24/7, prices react within seconds; option implied volatility often rises before the release and drops after (IV crush).",
    "title": "US CPI Release: 8:30 AM ET Monthly and Crypto Volatility | AutoCat",
    "desc": "The US Consumer Price Index is released monthly by the BLS at 8:30 AM Eastern Time (about mid-month, e.g., around the 10th-15th).",
    "keywords": "crypto macro cpi report release, macro · cpi & fomc, when is us cpi released and why does it move crypto prices",
    "lede": "CPI is a key input to Fed rate decisions and market rate expectations; risk assets are priced off real rates/liquidity, so surprises move them.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The US Consumer Price Index is released monthly by the BLS at 8:30 AM Eastern Time (about mid-month, e.g., around the 10th-15th)."
      },
      {
        "b": "Most common cause.",
        "t": "The release time is assumed local; it's 8:30 AM ET."
      },
      {
        "b": "The fix.",
        "t": "Mark the release time and avoid tight stops/leverage just before it."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "CPI is a key input to Fed rate decisions and market rate expectations; risk assets are priced off real rates/liquidity, so surprises move them."
        ],
        "code": {
          "lines": [
            "// schedule",
            "US CPI: monthly, 8:30 AM ET (12:30/13:30 UTC depending on DST)",
            "// watch",
            "actual vs forecast, core MoM/YoY",
            "// market reaction: yields, dollar, BTC/ETH"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The release time is assumed local; it's 8:30 AM ET.",
          "Only the headline number is watched; the core MoM and revisions matter more.",
          "The release is treated as a one-way signal; markets can react both ways."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Mark the release time and avoid tight stops/leverage just before it.",
          "Compare actual vs consensus and core MoM/YoY.",
          "Expect IV to drop after the release (options)."
        ]
      }
    ],
    "faq": [
      {
        "q": "When is US CPI released and why does it move crypto prices?",
        "a": "The US Consumer Price Index is released monthly by the BLS at 8:30 AM Eastern Time (about mid-month, e.g., around the 10th-15th). CPI measures inflation; a higher-than-expected print raises expectations for tighter Fed policy (higher rates for longer) and usually pressures risk assets including crypto, while a lower print is usually supportive. Because crypto trades 24/7, prices react within seconds; option implied volatility often rises before the release and drops after (IV crush)."
      },
      {
        "q": "Why does crypto react to US CPI?",
        "a": "Crypto is a global risk asset sensitive to dollar liquidity and interest rates, which CPI influences via Fed policy expectations."
      },
      {
        "q": "Does CPI always move BTC?",
        "a": "Not always; the surprise versus expectations and the macro regime determine the reaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-macro-cpi-core-vs-headline",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What is the difference between headline CPI and core CPI?",
    "shortQ": "Headline CPI includes all items (food and energy), which are volatile; core CPI excludes food and energy to show underlying inflation trends. Markets and the Fed pay close attention to core CPI month-over-month (MoM) and year-over-year (YoY), and to services inflation/shelter, because those are stickier. A headline number can be pushed by oil/gas prices while core shows a different trend; a hot core MoM often moves yields and crypto more than headline.",
    "title": "Core vs Headline CPI: Why Markets Watch Core MoM | AutoCat",
    "desc": "Headline CPI includes all items (food and energy), which are volatile; core CPI excludes food and energy to show underlying inflation trends.",
    "keywords": "crypto macro cpi core vs, macro · cpi & fomc, what is the difference between headline cpi and core cpi",
    "lede": "CPI components are weighted; core strips volatile food/energy to measure persistent inflation, which is more predictive for policy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Headline CPI includes all items (food and energy), which are volatile; core CPI excludes food and energy to show underlying inflation trends."
      },
      {
        "b": "Most common cause.",
        "t": "Headline CPI is treated as the Fed's main target (PCE is)."
      },
      {
        "b": "The fix.",
        "t": "Look at core MoM, core YoY and services/shelter."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "CPI components are weighted; core strips volatile food/energy to measure persistent inflation, which is more predictive for policy."
        ],
        "code": {
          "lines": [
            "headline CPI: all items",
            "core CPI: ex food & energy",
            "// watch: core MoM (seasonally adjusted), YoY, supercore/services",
            "// 0.1% MoM surprise can move rates"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Headline CPI is treated as the Fed's main target (PCE is).",
          "Core MoM is ignored in favor of YoY.",
          "Rounding: 0.3% vs 0.2% MoM matters for markets."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at core MoM, core YoY and services/shelter.",
          "Compare with consensus forecasts.",
          "Consider the 3-month and 6-month annualized trends."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the difference between headline CPI and core CPI?",
        "a": "Headline CPI includes all items (food and energy), which are volatile; core CPI excludes food and energy to show underlying inflation trends. Markets and the Fed pay close attention to core CPI month-over-month (MoM) and year-over-year (YoY), and to services inflation/shelter, because those are stickier. A headline number can be pushed by oil/gas prices while core shows a different trend; a hot core MoM often moves yields and crypto more than headline."
      },
      {
        "q": "What is supercore inflation?",
        "a": "Services inflation excluding shelter, a sticky component the Fed watches closely."
      },
      {
        "q": "Why exclude food and energy?",
        "a": "They are volatile and not driven by monetary policy in the short run."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-listing-coinbase-asset-listing.html",
        "t": "How does Coinbase's asset listing process work?",
        "d": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal,…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-macro-fomc-meeting-schedule-dot-plot",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What is the FOMC schedule and what is the dot plot?",
    "shortQ": "The Federal Open Market Committee meets eight times a year (roughly every six weeks) to set the federal funds target range. Each meeting releases a statement at 2:00 PM ET and often a press conference at 2:30 PM ET; four of the meetings (quarterly) include the Summary of Economic Projections with the 'dot plot' (each participant's projected rate path) and projections for growth, unemployment and inflation. Markets price in rate expectations from these; surprises move yields, the dollar and risk assets.",
    "title": "FOMC Meetings: 8 Times a Year, Statement, Dot Plot | AutoCat",
    "desc": "The Federal Open Market Committee meets eight times a year (roughly every six weeks) to set the federal funds target range.",
    "keywords": "crypto macro fomc meeting schedule, macro · cpi & fomc, what is the fomc schedule and what is the dot plot",
    "lede": "FOMC decisions set short-term dollar interest rates; the dot plot/SEP communicate the expected path, which affects discount rates and liquidity expectations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Federal Open Market Committee meets eight times a year (roughly every six weeks) to set the federal funds target range."
      },
      {
        "b": "Most common cause.",
        "t": "The dot plot is a commitment; it's a projection that changes."
      },
      {
        "b": "The fix.",
        "t": "Check the Fed's meeting calendar and mark the times."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "FOMC decisions set short-term dollar interest rates; the dot plot/SEP communicate the expected path, which affects discount rates and liquidity expectations."
        ],
        "code": {
          "lines": [
            "// 8 meetings/year",
            "statement 2:00 PM ET; presser 2:30 PM ET",
            "SEP/dot plot: Mar, Jun, Sep, Dec",
            "// watch: decision, statement tone, dots, Powell Q&A"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The dot plot is a commitment; it's a projection that changes.",
          "The meeting date is assumed fixed each month; it's ~8/year.",
          "Only the rate decision matters; the statement and press conference move markets."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the Fed's meeting calendar and mark the times.",
          "Compare the decision/dots with market pricing (fed funds futures).",
          "Expect volatility around the statement/presser."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the FOMC schedule and what is the dot plot?",
        "a": "The Federal Open Market Committee meets eight times a year (roughly every six weeks) to set the federal funds target range. Each meeting releases a statement at 2:00 PM ET and often a press conference at 2:30 PM ET; four of the meetings (quarterly) include the Summary of Economic Projections with the 'dot plot' (each participant's projected rate path) and projections for growth, unemployment and inflation. Markets price in rate expectations from these; surprises move yields, the dollar and risk assets."
      },
      {
        "q": "What is the dot plot?",
        "a": "A chart of FOMC participants' projections for the federal funds rate at year-end for the next few years."
      },
      {
        "q": "Are rate decisions unanimous?",
        "a": "No. Rate decisions can be unanimous or include dissents, which are reported in the statement and minutes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      },
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      }
    ]
  },
  {
    "slug": "crypto-macro-fed-rate-decision-crypto-impact",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How does a Fed rate hike or cut affect crypto?",
    "shortQ": "Fed rate changes affect crypto through several channels: higher rates raise real yields and the dollar, making risk assets less attractive (usually a headwind) and tightening liquidity; cuts lower rates and can weaken the dollar (usually supportive). But the market reacts to the surprise versus expectations and to the expected path: a cut that is smaller than priced or accompanied by hawkish guidance can be negative, and a hold with dovish guidance can be positive. Crypto's high beta to liquidity/risk appetite amplifies moves.",
    "title": "Fed Rate Decisions and Crypto: Liquidity, Real Yields and Risk | AutoCat",
    "desc": "Fed rate changes affect crypto through several channels: higher rates raise real yields and the dollar, making risk assets less attractive (usually a headwind) and tightening liquidity; cuts lower…",
    "keywords": "crypto macro fed rate decision, macro · cpi & fomc, how does a fed rate hike or cut affect crypto",
    "lede": "The Fed funds rate anchors USD discount rates and liquidity; crypto is priced as a risk asset, so changes in the expected rate path move it more than the decision itself.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Fed rate changes affect crypto through several channels: higher rates raise real yields and the dollar, making risk assets less attractive (usually a headwind) and tightening liquidity; cuts lower rates and can weaken the dollar (usually supportive)."
      },
      {
        "b": "Most common cause.",
        "t": "A rate cut is assumed always bullish; the reaction depends on the backdrop (recession, guidance)."
      },
      {
        "b": "The fix.",
        "t": "Check fed funds futures pricing before the meeting."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The Fed funds rate anchors USD discount rates and liquidity; crypto is priced as a risk asset, so changes in the expected rate path move it more than the decision itself."
        ],
        "code": {
          "lines": [
            "// channels",
            "rate -> real yields -> discount rates",
            "rate -> dollar -> global liquidity",
            "risk appetite (Nasdaq correlation)",
            "// trade the surprise vs priced expectations"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A rate cut is assumed always bullish; the reaction depends on the backdrop (recession, guidance).",
          "The decision alone is traded; the statement/dots/presser matter.",
          "Crypto is assumed uncorrelated with macro."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check fed funds futures pricing before the meeting.",
          "Watch real yields and the dollar along with the decision.",
          "Manage leverage around FOMC."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a Fed rate hike or cut affect crypto?",
        "a": "Fed rate changes affect crypto through several channels: higher rates raise real yields and the dollar, making risk assets less attractive (usually a headwind) and tightening liquidity; cuts lower rates and can weaken the dollar (usually supportive). But the market reacts to the surprise versus expectations and to the expected path: a cut that is smaller than priced or accompanied by hawkish guidance can be negative, and a hold with dovish guidance can be positive. Crypto's high beta to liquidity/risk appetite amplifies moves."
      },
      {
        "q": "Why did crypto fall on a rate cut?",
        "a": "The cut may have been priced in or accompanied by hawkish guidance/recession fears."
      },
      {
        "q": "How quickly does crypto react?",
        "a": "Within minutes around the statement/press conference, as with other risk assets."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-inflation-decay-formula.html",
        "t": "How do token emission decay formulas work?",
        "d": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      }
    ]
  },
  {
    "slug": "crypto-macro-powell-press-conference-volatility",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "Why is there volatility during the Fed chair's press conference?",
    "shortQ": "After the FOMC statement (2:00 PM ET), the Fed chair holds a press conference (2:30 PM ET) where impromptu answers to questions often shift the market more than the statement: a hint about future cuts/hikes, inflation concerns or data dependence can move yields, the dollar, stocks and crypto within minutes, sometimes reversing the initial reaction. Traders often wait for the press conference to finish before judging the outcome; liquidity can thin and spreads widen during the Q&A.",
    "title": "Powell Press Conference: FOMC Q&A and Market Whipsaws | AutoCat",
    "desc": "After the FOMC statement (2:00 PM ET), the Fed chair holds a press conference (2:30 PM ET) where impromptu answers to questions often shift the market more than the statement: a hint about future…",
    "keywords": "crypto macro powell press conference, macro · cpi & fomc, why is there volatility during the fed chair's press conference",
    "lede": "The press conference provides forward guidance beyond the statement; markets parse the chair's language for clues about the future policy path.",
    "short": [
      {
        "b": "The short answer.",
        "t": "After the FOMC statement (2:00 PM ET), the Fed chair holds a press conference (2:30 PM ET) where impromptu answers to questions often shift the market more than the statement: a hint about future cuts/hikes, inflation concerns or data dependence can move yields, the dollar, stocks and crypto within minutes, sometimes reversing the initial reaction."
      },
      {
        "b": "Most common cause.",
        "t": "The statement is assumed to be the whole news; the Q&A often moves more."
      },
      {
        "b": "The fix.",
        "t": "Wait for the Q&A to finish before sizing positions."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "The press conference provides forward guidance beyond the statement; markets parse the chair's language for clues about the future policy path."
        ],
        "code": {
          "lines": [
            "2:00 PM ET statement -> initial reaction",
            "2:30 PM ET press conference -> Q&A volatility",
            "// watch: tone on inflation, rate path, data dependence",
            "// spreads widen; leverage risk rises"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The statement is assumed to be the whole news; the Q&A often moves more.",
          "Stops are set tight during the presser and get whipsawed.",
          "The first reaction is treated as the final direction."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Wait for the Q&A to finish before sizing positions.",
          "Reduce leverage and widen stops around the event.",
          "Watch the 2-year Treasury yield and DXY for direction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why is there volatility during the Fed chair's press conference?",
        "a": "After the FOMC statement (2:00 PM ET), the Fed chair holds a press conference (2:30 PM ET) where impromptu answers to questions often shift the market more than the statement: a hint about future cuts/hikes, inflation concerns or data dependence can move yields, the dollar, stocks and crypto within minutes, sometimes reversing the initial reaction. Traders often wait for the press conference to finish before judging the outcome; liquidity can thin and spreads widen during the Q&A."
      },
      {
        "q": "Is the press conference every meeting?",
        "a": "The chair holds a press conference after every FOMC meeting in recent years (8/year)."
      },
      {
        "q": "Does crypto react to the presser?",
        "a": "Yes; macro traders and algorithms react to the chair's words in real time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-inflation-decay-formula.html",
        "t": "How do token emission decay formulas work?",
        "d": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous…"
      },
      {
        "h": "/qa/crypto-listing-coinbase-asset-listing.html",
        "t": "How does Coinbase's asset listing process work?",
        "d": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal,…"
      }
    ]
  },
  {
    "slug": "crypto-macro-pce-inflation-vs-cpi",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What is PCE inflation and why does the Fed prefer it over CPI?",
    "shortQ": "The Personal Consumption Expenditures (PCE) price index, released monthly by the BEA, is the Fed's preferred inflation gauge because it covers a broader range of goods/services with updated weights (and accounts for substitution between them). Core PCE (excluding food/energy) is the key number for policy; the Fed's 2% target is defined on PCE. CPI still moves markets first (released earlier in the month), but PCE confirms the trend, and Fed projections use PCE.",
    "title": "PCE vs CPI: The Fed's Preferred Inflation Measure | AutoCat",
    "desc": "The Personal Consumption Expenditures (PCE) price index, released monthly by the BEA, is the Fed's preferred inflation gauge because it covers a broader range of goods/services with updated weights…",
    "keywords": "crypto macro pce inflation vs, macro · cpi & fomc, what is pce inflation and why does the fed prefer it over cpi",
    "lede": "CPI (BLS, fixed basket, urban consumers) and PCE (BEA, business survey, broader, chain-weighted) measure inflation differently; PCE typically runs lower than CPI.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Personal Consumption Expenditures (PCE) price index, released monthly by the BEA, is the Fed's preferred inflation gauge because it covers a broader range of goods/services with updated weights (and accounts for substitution between them)."
      },
      {
        "b": "Most common cause.",
        "t": "The Fed targets CPI at 2%; it targets PCE."
      },
      {
        "b": "The fix.",
        "t": "Watch core PCE MoM YoY alongside CPI."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "CPI (BLS, fixed basket, urban consumers) and PCE (BEA, business survey, broader, chain-weighted) measure inflation differently; PCE typically runs lower than CPI."
        ],
        "code": {
          "lines": [
            "// PCE: monthly, BEA, 8:30 AM ET",
            "core PCE ex food & energy",
            "2% target on PCE (headline over longer term)",
            "// CPI released earlier in the month -> first market reaction"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The Fed targets CPI at 2%; it targets PCE.",
          "PCE is assumed to be the same number as CPI.",
          "Core PCE MoM is ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Watch core PCE MoM YoY alongside CPI.",
          "Remember CPI comes first and PCE confirms.",
          "Use the 3/6-month annualized trends."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is PCE inflation and why does the Fed prefer it over CPI?",
        "a": "The Personal Consumption Expenditures (PCE) price index, released monthly by the BEA, is the Fed's preferred inflation gauge because it covers a broader range of goods/services with updated weights (and accounts for substitution between them). Core PCE (excluding food/energy) is the key number for policy; the Fed's 2% target is defined on PCE. CPI still moves markets first (released earlier in the month), but PCE confirms the trend, and Fed projections use PCE."
      },
      {
        "q": "Why does PCE run lower than CPI?",
        "a": "Different weights (especially housing, healthcare) and formula (chain-weighting); the gap is usually a few tenths of a percent."
      },
      {
        "q": "Which moves markets more?",
        "a": "CPI usually has the first and larger market reaction; PCE matters for Fed confirmation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      }
    ]
  },
  {
    "slug": "crypto-macro-nonfarm-payrolls-release",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What is the nonfarm payrolls report and how does it affect crypto?",
    "shortQ": "Nonfarm payrolls (NFP), released by the BLS on the first Friday of the month at 8:30 AM ET, measures the change in US jobs (excluding farm workers) along with the unemployment rate and wage growth. Strong job growth and hot wages can keep the Fed hawkish (higher rates) — usually negative for risk assets — while weaker data can raise rate-cut expectations (supportive) unless it signals recession. Revisions to prior months also matter, and crypto can react sharply to the surprise.",
    "title": "Nonfarm Payrolls: First Friday 8:30 AM ET Labor Market Data | AutoCat",
    "desc": "Nonfarm payrolls (NFP), released by the BLS on the first Friday of the month at 8:30 AM ET, measures the change in US jobs (excluding farm workers) along with the unemployment rate and wage growth.",
    "keywords": "crypto macro nonfarm payrolls release, macro · cpi & fomc, what is the nonfarm payrolls report and how does it affect crypto",
    "lede": "The labor market drives wage inflation and Fed policy; NFP is one of the highest-impact monthly releases for risk assets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Nonfarm payrolls (NFP), released by the BLS on the first Friday of the month at 8:30 AM ET, measures the change in US jobs (excluding farm workers) along with the unemployment rate and wage growth."
      },
      {
        "b": "Most common cause.",
        "t": "Only the headline payroll number is watched; wages and revisions matter."
      },
      {
        "b": "The fix.",
        "t": "Compare actual vs consensus and revisions."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The labor market drives wage inflation and Fed policy; NFP is one of the highest-impact monthly releases for risk assets."
        ],
        "code": {
          "lines": [
            "// NFP: first Friday of month, 8:30 AM ET",
            "watch: payrolls vs consensus, unemployment rate, avg hourly earnings, revisions",
            "// strong -> hawkish -> pressure; weak -> cuts -> support (unless recession)"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Only the headline payroll number is watched; wages and revisions matter.",
          "A weak number is assumed always bullish; recession fears can dominate.",
          "The release time is missed (8:30 AM ET)."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare actual vs consensus and revisions.",
          "Check wage growth and unemployment rate.",
          "Manage leverage around the release."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the nonfarm payrolls report and how does it affect crypto?",
        "a": "Nonfarm payrolls (NFP), released by the BLS on the first Friday of the month at 8:30 AM ET, measures the change in US jobs (excluding farm workers) along with the unemployment rate and wage growth. Strong job growth and hot wages can keep the Fed hawkish (higher rates) — usually negative for risk assets — while weaker data can raise rate-cut expectations (supportive) unless it signals recession. Revisions to prior months also matter, and crypto can react sharply to the surprise."
      },
      {
        "q": "What is the unemployment rate's role?",
        "a": "It's reported with NFP and feeds recession rules (e.g., Sahm rule)."
      },
      {
        "q": "Why do revisions matter?",
        "a": "Revisions change the trend picture and can reverse the initial reaction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      },
      {
        "h": "/qa/crypto-listing-coinbase-asset-listing.html",
        "t": "How does Coinbase's asset listing process work?",
        "d": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal,…"
      }
    ]
  },
  {
    "slug": "crypto-macro-unemployment-rate-recession-signal",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How does a rising unemployment rate signal recession and affect crypto?",
    "shortQ": "A rising unemployment rate (reported with the monthly jobs report) is a classic recession signal; the Sahm rule (unemployment's 3-month average rising 0.5 percentage points above its 12-month low) has historically flagged recessions. Recessions pressure risk assets like crypto through earnings/liquidity, but they also bring rate cuts and stimulus that can be supportive later; markets trade the expected policy path. A sudden rise in unemployment with weak jobs can trigger risk-off moves and then hopes of cuts.",
    "title": "Unemployment Rate and Sahm Rule: Recession Signal for Risk Assets | AutoCat",
    "desc": "A rising unemployment rate (reported with the monthly jobs report) is a classic recession signal; the Sahm rule (unemployment's 3-month average rising 0.5 percentage points above its 12-month low)…",
    "keywords": "crypto macro unemployment rate recession, macro · cpi & fomc, how does a rising unemployment rate signal recession and affect crypto",
    "lede": "Unemployment is a lagging economic indicator but its trend and threshold rules inform recession expectations and Fed policy.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A rising unemployment rate (reported with the monthly jobs report) is a classic recession signal; the Sahm rule (unemployment's 3-month average rising 0.5 percentage points above its 12-month low) has historically flagged recessions."
      },
      {
        "b": "Most common cause.",
        "t": "A rising unemployment rate is assumed purely bullish for crypto (via cuts)."
      },
      {
        "b": "The fix.",
        "t": "Track the 3-month average and Sahm rule."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Unemployment is a lagging economic indicator but its trend and threshold rules inform recession expectations and Fed policy."
        ],
        "code": {
          "lines": [
            "Sahm rule: 3-mo avg U3 - 12-mo low U3 >= 0.5pp",
            "// recession fears -> risk-off",
            "// rate cuts/stimulus -> risk-on later"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A rising unemployment rate is assumed purely bullish for crypto (via cuts).",
          "The lagging nature of the indicator is ignored.",
          "One month's data is treated as a trend."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track the 3-month average and Sahm rule.",
          "Look at the macro regime (growth vs inflation) to judge reaction.",
          "Stay diversified and manage leverage in risk-off periods."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does a rising unemployment rate signal recession and affect crypto?",
        "a": "A rising unemployment rate (reported with the monthly jobs report) is a classic recession signal; the Sahm rule (unemployment's 3-month average rising 0.5 percentage points above its 12-month low) has historically flagged recessions. Recessions pressure risk assets like crypto through earnings/liquidity, but they also bring rate cuts and stimulus that can be supportive later; markets trade the expected policy path. A sudden rise in unemployment with weak jobs can trigger risk-off moves and then hopes of cuts."
      },
      {
        "q": "Is the Sahm rule always right?",
        "a": "It's a heuristic; it has predicted recessions but can produce false positives (e.g., during supply shocks)."
      },
      {
        "q": "Do rate cuts during recessions help crypto?",
        "a": "Cuts help liquidity, but risk-off from recession can dominate first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-stable-usdc-depeg-svb-cause.html",
        "t": "Why did USDC depeg from the dollar in March 2023?",
        "d": "On 10–11 March 2023 Silicon Valley Bank was closed by US regulators, and Circle disclosed that about $3.3 billion of USDC's reserves —…"
      }
    ]
  },
  {
    "slug": "crypto-macro-real-yield-tips-crypto",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What are real yields (TIPS) and why do they matter for crypto?",
    "shortQ": "Real yields are nominal bond yields minus expected inflation, often measured by the 10-year Treasury Inflation-Protected Securities (TIPS) yield. Rising real yields increase the opportunity cost of holding non-yielding assets like gold and crypto and tighten financial conditions, usually a headwind; falling real yields lower that cost and are supportive. Watch the 10-year TIPS yield and inflation breakevens (nominal yield minus TIPS yield) around inflation/Fed data.",
    "title": "Real Yields and Crypto: TIPS, Gold and Risk Assets | AutoCat",
    "desc": "Real yields are nominal bond yields minus expected inflation, often measured by the 10-year Treasury Inflation-Protected Securities (TIPS) yield.",
    "keywords": "crypto macro real yield tips, macro · cpi & fomc, what are real yields (tips) and why do they matter for crypto",
    "lede": "Real yields are the inflation-adjusted return on safe government bonds; they anchor the valuation of stores of value and long-duration risk assets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Real yields are nominal bond yields minus expected inflation, often measured by the 10-year Treasury Inflation-Protected Securities (TIPS) yield."
      },
      {
        "b": "Most common cause.",
        "t": "Nominal yields are used to judge the impact on crypto instead of real yields."
      },
      {
        "b": "The fix.",
        "t": "Check the 10-year TIPS yield and the 10-year nominal."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Real yields are the inflation-adjusted return on safe government bonds; they anchor the valuation of stores of value and long-duration risk assets."
        ],
        "code": {
          "lines": [
            "real yield ~= nominal yield - inflation expectations",
            "TIPS yield ~= 10y real yield",
            "breakeven = nominal 10y - TIPS 10y",
            "// rising real yields -> pressure on gold/BTC"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Nominal yields are used to judge the impact on crypto instead of real yields.",
          "The TIPS yield is assumed the same as the inflation rate.",
          "Breakevens are ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check the 10-year TIPS yield and the 10-year nominal.",
          "Watch breakevens as inflation expectations.",
          "Compare real yield trends with BTC/gold behavior."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are real yields (TIPS) and why do they matter for crypto?",
        "a": "Real yields are nominal bond yields minus expected inflation, often measured by the 10-year Treasury Inflation-Protected Securities (TIPS) yield. Rising real yields increase the opportunity cost of holding non-yielding assets like gold and crypto and tighten financial conditions, usually a headwind; falling real yields lower that cost and are supportive. Watch the 10-year TIPS yield and inflation breakevens (nominal yield minus TIPS yield) around inflation/Fed data."
      },
      {
        "q": "Does crypto always fall when real yields rise?",
        "a": "Not always, but rising real yields are generally a headwind for non-yielding assets."
      },
      {
        "q": "What is a breakeven inflation rate?",
        "a": "The difference between a nominal Treasury yield and the TIPS yield of the same maturity, reflecting expected inflation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tax-us-margin-futures-1256.html",
        "t": "How are crypto futures taxed under Section 1256 in the US?",
        "d": "Regulated futures contracts, including listed Bitcoin and Ether futures on a US regulated exchange like the CME, are generally Section 1256…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      }
    ]
  },
  {
    "slug": "crypto-macro-dxy-dollar-index-crypto",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How does the US Dollar Index (DXY) affect Bitcoin and crypto?",
    "shortQ": "The US Dollar Index (DXY) measures the dollar against a basket of major currencies (EUR, JPY, GBP, CAD, SEK, CHF). A strengthening dollar usually tightens global dollar liquidity and is a headwind for risk assets and dollar-priced assets like BTC; a weakening dollar is supportive. The relationship isn't mechanical—crypto can rally with a strong dollar during idiosyncratic bull markets—but macro regime analysis often uses DXY alongside real yields and Fed expectations.",
    "title": "DXY and Crypto: Strong Dollar as a Risk Headwind | AutoCat",
    "desc": "The US Dollar Index (DXY) measures the dollar against a basket of major currencies (EUR, JPY, GBP, CAD, SEK, CHF).",
    "keywords": "crypto macro dxy dollar index, macro · cpi & fomc, how does the us dollar index (dxy) affect bitcoin and crypto",
    "lede": "Most crypto is priced in USD and global liquidity is dollar-based; a stronger dollar raises the cost of dollar funding and reduces risk appetite.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The US Dollar Index (DXY) measures the dollar against a basket of major currencies (EUR, JPY, GBP, CAD, SEK, CHF)."
      },
      {
        "b": "Most common cause.",
        "t": "DXY is treated as the only driver of BTC; it's one macro factor."
      },
      {
        "b": "The fix.",
        "t": "Check DXY trend with real yields and Fed pricing."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Most crypto is priced in USD and global liquidity is dollar-based; a stronger dollar raises the cost of dollar funding and reduces risk appetite."
        ],
        "code": {
          "lines": [
            "DXY = USD vs EUR/JPY/GBP/CAD/SEK/CHF (weighted)",
            "strong USD -> risk headwind",
            "// watch alongside 10y yields, Fed path"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "DXY is treated as the only driver of BTC; it's one macro factor.",
          "The DXY basket is assumed to include CNY; it does not.",
          "Short-term moves are over-interpreted."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check DXY trend with real yields and Fed pricing.",
          "Use macro regime (risk-on/off) to interpret crypto moves.",
          "Don't trade on DXY alone."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the US Dollar Index (DXY) affect Bitcoin and crypto?",
        "a": "The US Dollar Index (DXY) measures the dollar against a basket of major currencies (EUR, JPY, GBP, CAD, SEK, CHF). A strengthening dollar usually tightens global dollar liquidity and is a headwind for risk assets and dollar-priced assets like BTC; a weakening dollar is supportive. The relationship isn't mechanical—crypto can rally with a strong dollar during idiosyncratic bull markets—but macro regime analysis often uses DXY alongside real yields and Fed expectations."
      },
      {
        "q": "Why is EUR the largest DXY component?",
        "a": "The euro is the largest US trading partner currency in the index (~57% weight)."
      },
      {
        "q": "Does a strong dollar always push crypto down?",
        "a": "No; correlation varies by regime, but the dollar is generally a headwind."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      },
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      }
    ]
  },
  {
    "slug": "crypto-macro-us-10y-treasury-yield-crypto",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "Why do rising 10-year Treasury yields pressure crypto?",
    "shortQ": "The 10-year Treasury yield is a benchmark for long-term borrowing costs and the discount rate used to value long-duration assets; when it rises quickly (especially real yields), investors demand higher returns and risk assets like crypto, tech stocks and long-bonds sell off. A steepening driven by growth can be benign, while a rise driven by inflation/term premium is more negative. Watch whether yields rise due to growth or inflation, and how the dollar reacts.",
    "title": "10-Year Treasury Yield and Crypto: Discount Rate Impact | AutoCat",
    "desc": "The 10-year Treasury yield is a benchmark for long-term borrowing costs and the discount rate used to value long-duration assets; when it rises quickly (especially real yields), investors demand…",
    "keywords": "crypto macro us 10y treasury, macro · cpi & fomc, why do rising 10-year treasury yields pressure crypto",
    "lede": "Long-term yields set the discount rate for future cash flows and the price of safe duration; changes in real term yields affect risk asset valuations.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The 10-year Treasury yield is a benchmark for long-term borrowing costs and the discount rate used to value long-duration assets; when it rises quickly (especially real yields), investors demand higher returns and risk assets like crypto, tech stocks and long-bonds sell off."
      },
      {
        "b": "Most common cause.",
        "t": "Any yield rise is treated as bearish; context matters."
      },
      {
        "b": "The fix.",
        "t": "Track 10y nominal, 10y TIPS and the curve."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Long-term yields set the discount rate for future cash flows and the price of safe duration; changes in real term yields affect risk asset valuations."
        ],
        "code": {
          "lines": [
            "// discount rate up -> long-duration assets down",
            "watch: 10y nominal, 10y TIPS, curve (2s10s)",
            "// growth-driven vs inflation-driven moves differ"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Any yield rise is treated as bearish; context matters.",
          "Only the policy rate is watched, not long yields.",
          "The real yield component is ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track 10y nominal, 10y TIPS and the curve.",
          "Interpret moves with inflation/growth data.",
          "Combine with DXY and Fed expectations."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do rising 10-year Treasury yields pressure crypto?",
        "a": "The 10-year Treasury yield is a benchmark for long-term borrowing costs and the discount rate used to value long-duration assets; when it rises quickly (especially real yields), investors demand higher returns and risk assets like crypto, tech stocks and long-bonds sell off. A steepening driven by growth can be benign, while a rise driven by inflation/term premium is more negative. Watch whether yields rise due to growth or inflation, and how the dollar reacts."
      },
      {
        "q": "What is the yield curve (2s10s)?",
        "a": "The difference between 10-year and 2-year Treasury yields; inversion has historically preceded recessions."
      },
      {
        "q": "Why do tech and crypto behave similarly?",
        "a": "Both are long-duration, growth-oriented assets sensitive to discount rates and liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      },
      {
        "h": "/qa/crypto-tokenomics-inflation-decay-formula.html",
        "t": "How do token emission decay formulas work?",
        "d": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous…"
      }
    ]
  },
  {
    "slug": "crypto-macro-balance-sheet-qt-liquidity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How does Fed quantitative tightening (QT) affect crypto liquidity?",
    "shortQ": "Quantitative tightening (QT) is the Fed shrinking its balance sheet by letting bonds roll off or selling them, which drains bank reserves from the financial system and tends to reduce liquidity and support tighter financial conditions—often a headwind for risk assets. Quantitative easing (QE) does the opposite. The impact depends on how fast reserves fall, where liquidity sits (reverse repo, TGA) and whether the Treasury is also issuing debt; during high RRP balances, QT can drain RRP first without tightening bank liquidity.",
    "title": "Quantitative Tightening: Balance Sheet Runoff and Risk Assets | AutoCat",
    "desc": "Quantitative tightening (QT) is the Fed shrinking its balance sheet by letting bonds roll off or selling them, which drains bank reserves from the financial system and tends to reduce liquidity and…",
    "keywords": "crypto macro balance sheet qt, macro · cpi & fomc, how does fed quantitative tightening (qt) affect crypto liquidity",
    "lede": "Fed balance sheet changes affect reserves and dollar liquidity; risk assets like crypto typically benefit from expanding liquidity and face headwinds from contraction.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Quantitative tightening (QT) is the Fed shrinking its balance sheet by letting bonds roll off or selling them, which drains bank reserves from the financial system and tends to reduce liquidity and support tighter financial conditions—often a headwind for risk assets."
      },
      {
        "b": "Most common cause.",
        "t": "QT is assumed to mechanically crash risk assets; its liquidity impact depends on RRP/TGA."
      },
      {
        "b": "The fix.",
        "t": "Track Fed balance sheet, ON RRP and TGA (net liquidity)."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Fed balance sheet changes affect reserves and dollar liquidity; risk assets like crypto typically benefit from expanding liquidity and face headwinds from contraction."
        ],
        "code": {
          "lines": [
            "QT: balance sheet shrinks -> reserves down",
            "QE: balance sheet grows -> reserves up",
            "// net liquidity ~= Fed balance sheet - TGA - ON RRP",
            "// watch RRP/TGA to see when QT bites"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "QT is assumed to mechanically crash risk assets; its liquidity impact depends on RRP/TGA.",
          "QE/QT is the only liquidity factor; Treasury issuance matters too.",
          "Short-term price moves are attributed solely to QT."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track Fed balance sheet, ON RRP and TGA (net liquidity).",
          "Consider Treasury issuance/refunding effects.",
          "Use liquidity trends as a macro backdrop, not a timing tool."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does Fed quantitative tightening (QT) affect crypto liquidity?",
        "a": "Quantitative tightening (QT) is the Fed shrinking its balance sheet by letting bonds roll off or selling them, which drains bank reserves from the financial system and tends to reduce liquidity and support tighter financial conditions—often a headwind for risk assets. Quantitative easing (QE) does the opposite. The impact depends on how fast reserves fall, where liquidity sits (reverse repo, TGA) and whether the Treasury is also issuing debt; during high RRP balances, QT can drain RRP first without tightening bank liquidity."
      },
      {
        "q": "What is ON RRP?",
        "a": "Overnight reverse repo facility where money market funds park cash at the Fed; balances can absorb QT."
      },
      {
        "q": "When does QT tighten more?",
        "a": "When RRP is depleted and reserves decline directly, or when TGA rebuilds simultaneously."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      }
    ]
  },
  {
    "slug": "crypto-macro-reverse-repo-tga-liquidity",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What are the reverse repo (RRP) and Treasury General Account (TGA) and why do they matter?",
    "shortQ": "The overnight reverse repo (ON RRP) is a Fed facility where money funds park cash; the Treasury General Account (TGA) is the US government's account at the Fed. Analysts compute 'net liquidity' ≈ Fed balance sheet − TGA − ON RRP: when the TGA rises (Treasury issues debt and builds cash) or RRP rises, liquidity in markets can tighten; when the TGA is spent (fiscal spending) or RRP falls, liquidity can be released. Crypto and risk assets have been loosely correlated with net liquidity trends.",
    "title": "Net Liquidity: Fed Balance Sheet Minus TGA and RRP | AutoCat",
    "desc": "The overnight reverse repo (ON RRP) is a Fed facility where money funds park cash; the Treasury General Account (TGA) is the US government's account at the Fed.",
    "keywords": "crypto macro reverse repo tga, macro · cpi & fomc, what are the reverse repo (rrp) and treasury general account (tga) and why do they matter",
    "lede": "Liquidity in the banking system is affected by where cash sits (reserves vs RRP vs TGA); net liquidity tracks funds available for risk assets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The overnight reverse repo (ON RRP) is a Fed facility where money funds park cash; the Treasury General Account (TGA) is the US government's account at the Fed."
      },
      {
        "b": "Most common cause.",
        "t": "The Fed balance sheet alone is used to judge liquidity; TGA/RRP offset it."
      },
      {
        "b": "The fix.",
        "t": "Track net liquidity (Fed assets, TGA, RRP) weekly."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Liquidity in the banking system is affected by where cash sits (reserves vs RRP vs TGA); net liquidity tracks funds available for risk assets."
        ],
        "code": {
          "lines": [
            "netLiquidity ~= FedAssets - TGA - ON_RRP",
            "// TGA up (issuance) -> liquidity down",
            "// TGA down (spending) -> liquidity up",
            "// RRP down -> liquidity up"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The Fed balance sheet alone is used to judge liquidity; TGA/RRP offset it.",
          "TGA changes are assumed always tightening; spending releases liquidity.",
          "The correlation with crypto is treated as mechanical."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track net liquidity (Fed assets, TGA, RRP) weekly.",
          "Watch debt ceiling/Treasury issuance periods.",
          "Use it as a backdrop, not a precise signal."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the reverse repo (RRP) and Treasury General Account (TGA) and why do they matter?",
        "a": "The overnight reverse repo (ON RRP) is a Fed facility where money funds park cash; the Treasury General Account (TGA) is the US government's account at the Fed. Analysts compute 'net liquidity' ≈ Fed balance sheet − TGA − ON RRP: when the TGA rises (Treasury issues debt and builds cash) or RRP rises, liquidity in markets can tighten; when the TGA is spent (fiscal spending) or RRP falls, liquidity can be released. Crypto and risk assets have been loosely correlated with net liquidity trends."
      },
      {
        "q": "Why can QT coexist with rising liquidity?",
        "a": "If RRP is drawn down or spending reduces the TGA, liquidity can increase even as the balance sheet shrinks."
      },
      {
        "q": "Where do I find TGA/RRP data?",
        "a": "The Fed's weekly H.4.1 release and Treasury/FRED data publish the balance sheet, TGA and ON RRP figures."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      }
    ]
  },
  {
    "slug": "crypto-macro-m2-money-supply-bitcoin",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "Is Bitcoin correlated with global M2 money supply?",
    "shortQ": "M2 is a broad measure of money supply (cash, deposits, money market funds); analysts chart BTC against global M2 (often shifted forward by some months) because periods of fast money growth/liquidity tend to accompany crypto bull markets and tightening with bear markets. The relationship is loose and unstable—BTC has its own cycles (halvings, ETF flows, adoption)—and M2 lags/leads vary, so it's a macro backdrop, not a reliable timing signal.",
    "title": "Bitcoin and M2 Money Supply: Liquidity Correlation Explained | AutoCat",
    "desc": "M2 is a broad measure of money supply (cash, deposits, money market funds); analysts chart BTC against global M2 (often shifted forward by some months) because periods of fast money growth/liquidity…",
    "keywords": "crypto macro m2 money supply, macro · cpi & fomc, is bitcoin correlated with global m2 money supply",
    "lede": "Money supply growth affects liquidity and inflation expectations; risk assets benefit from abundant liquidity but the correlation with BTC is time-varying.",
    "short": [
      {
        "b": "The short answer.",
        "t": "M2 is a broad measure of money supply (cash, deposits, money market funds); analysts chart BTC against global M2 (often shifted forward by some months) because periods of fast money growth/liquidity tend to accompany crypto bull markets and tightening with bear markets."
      },
      {
        "b": "Most common cause.",
        "t": "M2 is treated as a precise predictor of BTC price."
      },
      {
        "b": "The fix.",
        "t": "Use M2 as one macro input with rates/liquidity."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Money supply growth affects liquidity and inflation expectations; risk assets benefit from abundant liquidity but the correlation with BTC is time-varying."
        ],
        "code": {
          "lines": [
            "// global M2 (US, EU, China, Japan) growth vs BTC",
            "// charts often shift M2 by ~10-12 weeks",
            "// loose, regime-dependent correlation"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "M2 is treated as a precise predictor of BTC price.",
          "The shift (lead/lag) is fit ex post and changes.",
          "Other drivers (ETFs, halving) are ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use M2 as one macro input with rates/liquidity.",
          "Don't rely on a single lead/lag relationship.",
          "Combine with on-chain and flow data."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is Bitcoin correlated with global M2 money supply?",
        "a": "M2 is a broad measure of money supply (cash, deposits, money market funds); analysts chart BTC against global M2 (often shifted forward by some months) because periods of fast money growth/liquidity tend to accompany crypto bull markets and tightening with bear markets. The relationship is loose and unstable—BTC has its own cycles (halvings, ETF flows, adoption)—and M2 lags/leads vary, so it's a macro backdrop, not a reliable timing signal."
      },
      {
        "q": "Which M2 matters?",
        "a": "Global M2 (major central banks) is often used because crypto is a global asset."
      },
      {
        "q": "Did M2 predict the 2024-2025 cycle?",
        "a": "The relationship has been uneven; ETF flows and other factors played a large role."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Why did my stablecoin swap on Curve lose money when the peg slipped?",
        "d": "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-bond-yield.html",
        "t": "How does a tokenized bond pay interest?",
        "d": "A tokenized bond represents a debt claim on the issuer. The issuer pays a coupon, either at a fixed rate or a floating rate, on set dates,…"
      }
    ]
  },
  {
    "slug": "crypto-macro-risk-on-risk-off-regime",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What does risk-on / risk-off mean and how does crypto fit in?",
    "shortQ": "Risk-on means investors are willing to buy riskier assets (stocks, high-yield credit, crypto), usually with easy financial conditions, falling rates or optimism; risk-off means they move to cash, Treasuries, the dollar, gold and volatility hedges. Crypto (especially BTC/ETH) has traded mostly as a high-beta risk asset, correlated with tech stocks, and has been hit harder in risk-off episodes; some narratives (e.g., BTC as digital gold) show up in specific stress events, but the dominant regime relationship is risk-on/risk-off.",
    "title": "Risk-On/Risk-Off: Crypto's Correlation With Tech and Liquidity | AutoCat",
    "desc": "Risk-on means investors are willing to buy riskier assets (stocks, high-yield credit, crypto), usually with easy financial conditions, falling rates or optimism; risk-off means they move to cash,…",
    "keywords": "crypto macro risk on risk, macro · cpi & fomc, what does risk-on / risk-off mean and how does crypto fit in",
    "lede": "Risk appetite is driven by liquidity, growth expectations and volatility; high-beta assets like crypto amplify the moves.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Risk-on means investors are willing to buy riskier assets (stocks, high-yield credit, crypto), usually with easy financial conditions, falling rates or optimism; risk-off means they move to cash, Treasuries, the dollar, gold and volatility hedges."
      },
      {
        "b": "Most common cause.",
        "t": "Crypto is assumed uncorrelated or negatively correlated with stocks."
      },
      {
        "b": "The fix.",
        "t": "Check VIX, credit spreads, DXY and yields for the regime."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Risk appetite is driven by liquidity, growth expectations and volatility; high-beta assets like crypto amplify the moves."
        ],
        "code": {
          "lines": [
            "risk-on: equities up, credit spreads tighter, DXY softer, crypto up",
            "risk-off: VIX up, Treasuries/DXY/gold up, crypto down",
            "// crypto = high beta to risk appetite"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Crypto is assumed uncorrelated or negatively correlated with stocks.",
          "BTC is assumed always a safe haven in risk-off.",
          "The regime is assumed constant; it shifts."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Check VIX, credit spreads, DXY and yields for the regime.",
          "Size crypto risk based on the regime and leverage.",
          "Watch correlations during stress."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does risk-on / risk-off mean and how does crypto fit in?",
        "a": "Risk-on means investors are willing to buy riskier assets (stocks, high-yield credit, crypto), usually with easy financial conditions, falling rates or optimism; risk-off means they move to cash, Treasuries, the dollar, gold and volatility hedges. Crypto (especially BTC/ETH) has traded mostly as a high-beta risk asset, correlated with tech stocks, and has been hit harder in risk-off episodes; some narratives (e.g., BTC as digital gold) show up in specific stress events, but the dominant regime relationship is risk-on/risk-off."
      },
      {
        "q": "When does BTC act like a safe haven?",
        "a": "In some country-specific currency crises or banking stress episodes, but in global risk-off it usually falls with risk assets."
      },
      {
        "q": "How do I measure the regime?",
        "a": "VIX, high-yield spreads, DXY, Treasury yields and equity breadth."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      }
    ]
  },
  {
    "slug": "crypto-macro-china-stimulus-crypto",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How does China's economic stimulus affect crypto markets?",
    "shortQ": "China is a major driver of global growth, commodities and risk sentiment; large stimulus announcements (rate cuts, reserve requirement cuts, fiscal spending, property support) can lift global risk assets and commodities, and risk-on sentiment can spill into crypto (though China's direct crypto trading is restricted). The effect is often via sentiment/liquidity and commodity-linked tokens rather than direct flows; disappointment on the size of stimulus can reverse the move.",
    "title": "China Stimulus and Crypto: Risk Sentiment and Commodities | AutoCat",
    "desc": "China is a major driver of global growth, commodities and risk sentiment; large stimulus announcements (rate cuts, reserve requirement cuts, fiscal spending, property support) can lift global risk…",
    "keywords": "crypto macro china stimulus crypto, macro · cpi & fomc, how does china's economic stimulus affect crypto markets",
    "lede": "China's policy affects global growth, commodity demand and emerging-market liquidity; crypto's reaction is indirect via risk appetite.",
    "short": [
      {
        "b": "The short answer.",
        "t": "China is a major driver of global growth, commodities and risk sentiment; large stimulus announcements (rate cuts, reserve requirement cuts, fiscal spending, property support) can lift global risk assets and commodities, and risk-on sentiment can spill into crypto (though China's direct crypto trading is restricted)."
      },
      {
        "b": "Most common cause.",
        "t": "China stimulus is assumed to directly boost crypto through Chinese buying."
      },
      {
        "b": "The fix.",
        "t": "Watch the size of stimulus vs expectations and commodity reaction."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "China's policy affects global growth, commodity demand and emerging-market liquidity; crypto's reaction is indirect via risk appetite."
        ],
        "code": {
          "lines": [
            "// China stimulus tools",
            "PBOC rate/RRR cuts, fiscal package, property support",
            "// channel: commodities, global growth, risk sentiment",
            "// direct trading restricted in mainland China"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "China stimulus is assumed to directly boost crypto through Chinese buying.",
          "The size vs expectations is ignored.",
          "Crypto's reaction is treated as guaranteed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Watch the size of stimulus vs expectations and commodity reaction.",
          "Treat crypto impact as sentiment-driven.",
          "Combine with US macro (Fed, DXY)."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does China's economic stimulus affect crypto markets?",
        "a": "China is a major driver of global growth, commodities and risk sentiment; large stimulus announcements (rate cuts, reserve requirement cuts, fiscal spending, property support) can lift global risk assets and commodities, and risk-on sentiment can spill into crypto (though China's direct crypto trading is restricted). The effect is often via sentiment/liquidity and commodity-linked tokens rather than direct flows; disappointment on the size of stimulus can reverse the move."
      },
      {
        "q": "Is crypto trading legal in China?",
        "a": "Mainland China bans crypto trading and exchanges; Hong Kong has a regulated licensing regime."
      },
      {
        "q": "Which assets react most?",
        "a": "Commodity-linked and industrial tokens, plus BTC/ETH via risk sentiment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      }
    ]
  },
  {
    "slug": "crypto-macro-boj-yen-carry-trade-unwind",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "What is the yen carry trade and how did its unwind hit crypto?",
    "shortQ": "The yen carry trade borrows in low-yielding yen to invest in higher-yielding assets globally; it's profitable while yen rates stay low and the yen is stable/weak. When the Bank of Japan raises rates or signals tightening (and the yen strengthens sharply), these positions can unwind quickly: investors sell risk assets to repay yen, causing a global risk-off selloff. In August 2024 a sharp BoJ hike + weak US jobs data triggered a violent yen rally and a crypto/equity selloff; similar dynamics can repeat around BoJ meetings.",
    "title": "Yen Carry Trade Unwind: BoJ Hikes and Global Risk Selloff | AutoCat",
    "desc": "The yen carry trade borrows in low-yielding yen to invest in higher-yielding assets globally; it's profitable while yen rates stay low and the yen is stable/weak.",
    "keywords": "crypto macro boj yen carry, macro · cpi & fomc, what is the yen carry trade and how did its unwind hit crypto",
    "lede": "Carry trades are leveraged; a funding-currency appreciation forces deleveraging across global risk assets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The yen carry trade borrows in low-yielding yen to invest in higher-yielding assets globally; it's profitable while yen rates stay low and the yen is stable/weak."
      },
      {
        "b": "Most common cause.",
        "t": "The yen carry trade is assumed irrelevant to crypto; crypto sells off with global risk assets in unwinds."
      },
      {
        "b": "The fix.",
        "t": "Watch USDJPY and BoJ policy meetings."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Carry trades are leveraged; a funding-currency appreciation forces deleveraging across global risk assets."
        ],
        "code": {
          "lines": [
            "borrow JPY (low rate) -> invest in USD risk assets",
            "BoJ hike / yen up -> unwind -> sell risk assets",
            "// watch USDJPY, BoJ meetings, CFTC positioning"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The yen carry trade is assumed irrelevant to crypto; crypto sells off with global risk assets in unwinds.",
          "Only the BoJ rate matters; positioning and yen moves drive the unwind.",
          "The unwind is assumed to be short-lived."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Watch USDJPY and BoJ policy meetings.",
          "Reduce leverage when yen volatility spikes.",
          "Expect high correlations in risk-off."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the yen carry trade and how did its unwind hit crypto?",
        "a": "The yen carry trade borrows in low-yielding yen to invest in higher-yielding assets globally; it's profitable while yen rates stay low and the yen is stable/weak. When the Bank of Japan raises rates or signals tightening (and the yen strengthens sharply), these positions can unwind quickly: investors sell risk assets to repay yen, causing a global risk-off selloff. In August 2024 a sharp BoJ hike + weak US jobs data triggered a violent yen rally and a crypto/equity selloff; similar dynamics can repeat around BoJ meetings."
      },
      {
        "q": "What signals a carry unwind?",
        "a": "A sharp yen appreciation, BoJ hawkishness, and falling global risk assets."
      },
      {
        "q": "Why does crypto fall?",
        "a": "It is a high-beta risk asset sold for liquidity in the deleveraging."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      },
      {
        "h": "/qa/crypto-tokenomics-inflation-decay-formula.html",
        "t": "How do token emission decay formulas work?",
        "d": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous…"
      }
    ]
  },
  {
    "slug": "crypto-macro-etf-net-flows-price-impact",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "Do spot Bitcoin ETF net inflows drive the BTC price?",
    "shortQ": "Spot BTC ETFs (US-listed, 2024) create/redeem shares against actual BTC held by custodians: net inflows mean the ETF issuers' authorized participants buy BTC to create new shares (adding demand), while net outflows mean they sell/redeem (adding supply). Daily net flow figures are published and often move sentiment/price in the short term, but flows are one factor among macro/liquidity and can lag price (investors chase performance). Large outflows from a high-fee fund (e.g., GBTC historically) can offset inflows to cheaper funds.",
    "title": "Spot ETF Flows: Net Inflows, Outflows and BTC Demand | AutoCat",
    "desc": "Spot BTC ETFs (US-listed, 2024) create/redeem shares against actual BTC held by custodians: net inflows mean the ETF issuers' authorized participants buy BTC to create new shares (adding demand),…",
    "keywords": "crypto macro etf net flows, macro · cpi & fomc, do spot bitcoin etf net inflows drive the btc price",
    "lede": "ETF flows are the net creation/redemption of shares, tied to physical BTC purchases/sales; they represent a regulated demand channel in addition to exchanges.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Spot BTC ETFs (US-listed, 2024) create/redeem shares against actual BTC held by custodians: net inflows mean the ETF issuers' authorized participants buy BTC to create new shares (adding demand), while net outflows mean they sell/redeem (adding supply)."
      },
      {
        "b": "Most common cause.",
        "t": "ETF flows are assumed to always lead price; price also drives flows."
      },
      {
        "b": "The fix.",
        "t": "Check daily net flows by fund and cumulative totals."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "ETF flows are the net creation/redemption of shares, tied to physical BTC purchases/sales; they represent a regulated demand channel in addition to exchanges."
        ],
        "code": {
          "lines": [
            "netFlow = creations - redemptions (USD)",
            "inflow -> APs buy BTC (spot demand)",
            "outflow -> APs sell/redeem BTC",
            "// watch: daily net flows, fund-level, GBTC/IBIT/FBTC"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "ETF flows are assumed to always lead price; price also drives flows.",
          "Headline flow numbers are used without checking fund-level netting.",
          "Global flows (other ETFs, exchanges) are ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Check daily net flows by fund and cumulative totals.",
          "Combine with macro and on-chain data.",
          "Treat flows as one demand signal, not a guarantee."
        ]
      }
    ],
    "faq": [
      {
        "q": "Do spot Bitcoin ETF net inflows drive the BTC price?",
        "a": "Spot BTC ETFs (US-listed, 2024) create/redeem shares against actual BTC held by custodians: net inflows mean the ETF issuers' authorized participants buy BTC to create new shares (adding demand), while net outflows mean they sell/redeem (adding supply). Daily net flow figures are published and often move sentiment/price in the short term, but flows are one factor among macro/liquidity and can lag price (investors chase performance). Large outflows from a high-fee fund (e.g., GBTC historically) can offset inflows to cheaper funds."
      },
      {
        "q": "Who buys the BTC for ETF inflows?",
        "a": "Authorized participants (market makers) source BTC from the spot market and deliver it to the issuer's custodian when creating shares."
      },
      {
        "q": "Do outflows always crash the price?",
        "a": "Outflows add sell pressure, but market depth and other buyers can absorb them; price also depends on macro."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      }
    ]
  },
  {
    "slug": "crypto-macro-basis-trade-treasury-yield",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How is the Treasury basis trade linked to crypto markets?",
    "shortQ": "In the Treasury basis trade, hedge funds buy cash Treasuries and short Treasury futures, profiting from the small basis and leveraging heavily via repo. Because it's leveraged, a volatility spike or margin calls can force unwinds that amplify Treasury market stress and tighten liquidity globally—and crypto, as a high-beta risk asset, can fall in such liquidity events. It is not a direct crypto trade, but it's part of the macro liquidity/leverage backdrop that can spill over in stress episodes.",
    "title": "Treasury Basis Trade: Hedge Fund Leverage and Market Liquidity | AutoCat",
    "desc": "In the Treasury basis trade, hedge funds buy cash Treasuries and short Treasury futures, profiting from the small basis and leveraging heavily via repo.",
    "keywords": "crypto macro basis trade treasury, macro · cpi & fomc, how is the treasury basis trade linked to crypto markets",
    "lede": "The basis trade links repo financing, Treasury futures and margin; when leverage unwinds, it can cause Treasury volatility and funding stress that affect all risk assets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "In the Treasury basis trade, hedge funds buy cash Treasuries and short Treasury futures, profiting from the small basis and leveraging heavily via repo."
      },
      {
        "b": "Most common cause.",
        "t": "The basis trade is assumed isolated from crypto."
      },
      {
        "b": "The fix.",
        "t": "Include Treasury market liquidity/volatility (MOVE index) in macro monitoring."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The basis trade links repo financing, Treasury futures and margin; when leverage unwinds, it can cause Treasury volatility and funding stress that affect all risk assets."
        ],
        "code": {
          "lines": [
            "// trade: long cash Treasury + short Treasury futures",
            "leveraged via repo; profit = basis - financing",
            "// stress: margin calls -> unwinds -> Treasury volatility",
            "// spillover: liquidity/risk-off -> crypto"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The basis trade is assumed isolated from crypto.",
          "The leverage and margin calls aren't considered in stress scenarios.",
          "The trade is assumed risk-free arbitrage."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Include Treasury market liquidity/volatility (MOVE index) in macro monitoring.",
          "Reduce leverage in stress episodes.",
          "Watch repo rates/funding stress."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is the Treasury basis trade linked to crypto markets?",
        "a": "In the Treasury basis trade, hedge funds buy cash Treasuries and short Treasury futures, profiting from the small basis and leveraging heavily via repo. Because it's leveraged, a volatility spike or margin calls can force unwinds that amplify Treasury market stress and tighten liquidity globally—and crypto, as a high-beta risk asset, can fall in such liquidity events. It is not a direct crypto trade, but it's part of the macro liquidity/leverage backdrop that can spill over in stress episodes."
      },
      {
        "q": "Did the basis trade cause a crisis?",
        "a": "It amplified volatility in episodes like March 2020 and was flagged by regulators as a leverage risk in Treasury markets."
      },
      {
        "q": "How does it reach crypto?",
        "a": "Through global liquidity, funding stress and risk-off correlation."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      },
      {
        "h": "/qa/crypto-tokenomics-inflation-decay-formula.html",
        "t": "How do token emission decay formulas work?",
        "d": "An emission decay formula reduces the number of new tokens issued each period at a set rate. A simple design multiplies the previous…"
      }
    ]
  },
  {
    "slug": "crypto-macro-halving-supply-cycle",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · CPI & FOMC",
    "question": "How does the Bitcoin halving interact with macro liquidity cycles?",
    "shortQ": "The Bitcoin halving cuts new supply issuance by half every 210,000 blocks (~4 years); historically halvings preceded bull markets, but the sample is tiny and the 2024 halving occurred with ETF inflows and a very different macro regime. Supply cuts are predictable and small relative to daily trading volume; macro liquidity (Fed policy, real yields, dollar) and demand shocks (ETFs, adoption) are usually bigger drivers. Treat the halving as a supply tailwind, not a guarantee, and combine it with the macro cycle.",
    "title": "Bitcoin Halving and Macro: Supply Cut vs Liquidity Cycle | AutoCat",
    "desc": "The Bitcoin halving cuts new supply issuance by half every 210,000 blocks (~4 years); historically halvings preceded bull markets, but the sample is tiny and the 2024 halving occurred with ETF…",
    "keywords": "crypto macro halving supply cycle, macro · cpi & fomc, how does the bitcoin halving interact with macro liquidity cycles",
    "lede": "The halving reduces the flow of new BTC; price impact depends on demand and liquidity—stock-to-flow style models are contested.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Bitcoin halving cuts new supply issuance by half every 210,000 blocks (~4 years); historically halvings preceded bull markets, but the sample is tiny and the 2024 halving occurred with ETF inflows and a very different macro regime."
      },
      {
        "b": "Most common cause.",
        "t": "The halving is assumed to always produce a bull market."
      },
      {
        "b": "The fix.",
        "t": "Treat the halving as a long-term supply factor."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "The halving reduces the flow of new BTC; price impact depends on demand and liquidity—stock-to-flow style models are contested."
        ],
        "code": {
          "lines": [
            "subsidy halves every 210,000 blocks (~4 years)",
            "2024: 6.25 -> 3.125 BTC/block",
            "// supply cut ~ small vs daily volume",
            "// demand/liquidity dominate short-term"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "The halving is assumed to always produce a bull market.",
          "The reduced issuance is assumed large relative to volume.",
          "Macro liquidity is ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Treat the halving as a long-term supply factor.",
          "Watch ETF/macro flows for demand.",
          "Avoid leverage on halving narratives."
        ]
      }
    ],
    "faq": [
      {
        "q": "How does the Bitcoin halving interact with macro liquidity cycles?",
        "a": "The Bitcoin halving cuts new supply issuance by half every 210,000 blocks (~4 years); historically halvings preceded bull markets, but the sample is tiny and the 2024 halving occurred with ETF inflows and a very different macro regime. Supply cuts are predictable and small relative to daily trading volume; macro liquidity (Fed policy, real yields, dollar) and demand shocks (ETFs, adoption) are usually bigger drivers. Treat the halving as a supply tailwind, not a guarantee, and combine it with the macro cycle."
      },
      {
        "q": "Is the halving priced in?",
        "a": "Markets anticipate it, so the effect is uncertain and often reflected before the event."
      },
      {
        "q": "How do stock-to-flow models hold up?",
        "a": "They fit past cycles but are widely criticized for ignoring demand and liquidity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-dominance-btc-dominance-formula",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "How is Bitcoin dominance calculated and what does it mean?",
    "shortQ": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins depending on the source). A rising dominance means BTC is gaining share—often when investors rotate into BTC or altcoins fall faster; falling dominance means altcoins are outperforming (altseason) or stablecoins are growing. It is a relative measure, not a price prediction, and it depends on which coins/data provider you use.",
    "title": "BTC Dominance: Bitcoin Market Cap Divided by Total Crypto | AutoCat",
    "desc": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins depending on the source).",
    "keywords": "crypto dominance btc dominance formula, macro · dominance & flows, how is bitcoin dominance calculated and what does it mean",
    "lede": "Dominance compares market caps (price × supply); it rises/falls with relative performance and supply changes, not only flows.",
    "short": [
      {
        "b": "The short answer.",
        "t": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins depending on the source)."
      },
      {
        "b": "Most common cause.",
        "t": "Dominance is treated as a direct price signal for BTC."
      },
      {
        "b": "The fix.",
        "t": "Use one consistent data source and note its definition."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Dominance compares market caps (price × supply); it rises/falls with relative performance and supply changes, not only flows."
        ],
        "code": {
          "lines": [
            "BTC.D = BTC market cap / total crypto market cap * 100",
            "// total: all tracked coins (exclude stables? check provider)",
            "// rising: BTC outperforms / alts fall",
            "// falling: alts outperform / stables grow"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Dominance is treated as a direct price signal for BTC.",
          "The data provider's universe (coins included, stablecoins) is ignored.",
          "Supply changes (unlocks/mints) are ignored in the ratio."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use one consistent data source and note its definition.",
          "Combine dominance with total market cap and BTC price.",
          "Watch stablecoin dominance and ETH/BTC for rotation."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is Bitcoin dominance calculated and what does it mean?",
        "a": "BTC dominance = Bitcoin's market cap / total crypto market cap × 100 (total cap includes all tracked coins, sometimes excluding stablecoins depending on the source). A rising dominance means BTC is gaining share—often when investors rotate into BTC or altcoins fall faster; falling dominance means altcoins are outperforming (altseason) or stablecoins are growing. It is a relative measure, not a price prediction, and it depends on which coins/data provider you use."
      },
      {
        "q": "Can BTC dominance rise while BTC price falls?",
        "a": "Yes. BTC dominance can rise while BTC price falls, if altcoins fall even faster than BTC."
      },
      {
        "q": "Does dominance include stablecoins?",
        "a": "Total market cap usually includes or excludes them depending on the provider; check the methodology."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-cap-clamp-why.html",
        "t": "Why did the funding rate hit its cap or multiply on my perpetual position?",
        "d": "Funding rates are bounded: the interest adjustment is clamped to ±0.05% and each contract has a maximum rate, so in a one-sided market the…"
      }
    ]
  },
  {
    "slug": "crypto-dominance-eth-btc-ratio",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What does the ETH/BTC ratio tell me about the market?",
    "shortQ": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on periods or ETH-specific narratives like staking/etf flows), a falling ratio means BTC is stronger. It is a common rotation gauge: traders shift between BTC and ETH (and then alts) based on the ratio trend, market cycle and ETH-specific catalysts. It doesn't include staking yield; the yield-bearing ETH/BTC ratio differs.",
    "title": "ETH/BTC Ratio: Ether Relative Strength and Rotation | AutoCat",
    "desc": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on periods or ETH-specific narratives like staking/etf flows),…",
    "keywords": "crypto dominance eth btc ratio, macro · dominance & flows, what does the eth/btc ratio tell me about the market",
    "lede": "The ratio measures relative performance of two assets; changes reflect flows, narratives and risk appetite rather than a fixed relationship.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on periods or ETH-specific narratives like staking/etf flows), a falling ratio means BTC is stronger."
      },
      {
        "b": "Most common cause.",
        "t": "A rising ETH/BTC ratio is assumed to mean altseason; check alt/BTC pairs too."
      },
      {
        "b": "The fix.",
        "t": "Track ETH/BTC with ETH-specific flows and catalysts."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "The ratio measures relative performance of two assets; changes reflect flows, narratives and risk appetite rather than a fixed relationship."
        ],
        "code": {
          "lines": [
            "ETH/BTC = ETH price / BTC price",
            "rising -> ETH outperforms; falling -> BTC stronger",
            "// watch alongside ETH staking yield, ETF flows, alt/BTC pairs"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "A rising ETH/BTC ratio is assumed to mean altseason; check alt/BTC pairs too.",
          "Staking yield is ignored in comparing returns.",
          "The ratio is assumed to revert to a fixed mean."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track ETH/BTC with ETH-specific flows and catalysts.",
          "For yield-adjusted comparison, include staking APR.",
          "Combine with BTC dominance."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does the ETH/BTC ratio tell me about the market?",
        "a": "The ETH/BTC ratio is Ether's price divided by Bitcoin's price; a rising ratio means ETH is outperforming BTC (often during altcoin/risk-on periods or ETH-specific narratives like staking/etf flows), a falling ratio means BTC is stronger. It is a common rotation gauge: traders shift between BTC and ETH (and then alts) based on the ratio trend, market cycle and ETH-specific catalysts. It doesn't include staking yield; the yield-bearing ETH/BTC ratio differs."
      },
      {
        "q": "Is ETH a better asset than BTC?",
        "a": "They have different risk/return narratives; the ratio shows relative performance, not absolute value."
      },
      {
        "q": "What is the ETH/BTC ratio's historical range?",
        "a": "It has varied widely across cycles; don't assume a fixed range."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-emission-inflation-schedule.html",
        "t": "How do I design an annual token emission schedule?",
        "d": "Start with the total supply and separate the allocation from the emission. Decide how many tokens enter circulation each year through…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-dominance-altseason-indicator",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What are the signs of an altseason and how is it measured?",
    "shortQ": "An altseason is a period when altcoins outperform Bitcoin significantly. Common indicators: BTC dominance falling sharply, the 'Altcoin Season Index' (the share of top altcoins that outperformed BTC in the last 90 days) rising above 75%, ETH/BTC rising, altcoin market cap growing faster than BTC, and rising retail interest/social volume. These are descriptive indicators; altseasons often end with sharp corrections, and altcoin risk (liquidity, unlocks) is much higher than BTC.",
    "title": "Altseason: Altcoin Season Index and BTC Dominance Signals | AutoCat",
    "desc": "An altseason is a period when altcoins outperform Bitcoin significantly. Common indicators: BTC dominance falling sharply, the 'Altcoin Season Index' (the share of top altcoins that outperformed BTC…",
    "keywords": "crypto dominance altseason indicator, macro · dominance & flows, what are the signs of an altseason and how is it measured",
    "lede": "Altseason is a relative-performance regime driven by liquidity rotation and risk appetite; indices summarize the share of altcoins outperforming BTC.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An altseason is a period when altcoins outperform Bitcoin significantly."
      },
      {
        "b": "Most common cause.",
        "t": "One altcoin's rally is treated as an altseason."
      },
      {
        "b": "The fix.",
        "t": "Use a composite of dominance, ETH/BTC and breadth indicators."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Altseason is a relative-performance regime driven by liquidity rotation and risk appetite; indices summarize the share of altcoins outperforming BTC."
        ],
        "code": {
          "lines": [
            "// signs",
            "BTC dominance falling",
            "Altcoin Season Index > 75 (75% of top alts beat BTC 90d)",
            "ETH/BTC rising",
            "// alt market cap growing faster"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "One altcoin's rally is treated as an altseason.",
          "The indicators are treated as predictive rather than descriptive.",
          "Altcoin-specific risks are ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use a composite of dominance, ETH/BTC and breadth indicators.",
          "Rotate into higher-quality altcoins and manage risk.",
          "Watch for the late-stage blowoff."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are the signs of an altseason and how is it measured?",
        "a": "An altseason is a period when altcoins outperform Bitcoin significantly. Common indicators: BTC dominance falling sharply, the 'Altcoin Season Index' (the share of top altcoins that outperformed BTC in the last 90 days) rising above 75%, ETH/BTC rising, altcoin market cap growing faster than BTC, and rising retail interest/social volume. These are descriptive indicators; altseasons often end with sharp corrections, and altcoin risk (liquidity, unlocks) is much higher than BTC."
      },
      {
        "q": "Is altseason always after a halving?",
        "a": "Historically cycles had alt rallies but timing varies and isn't guaranteed."
      },
      {
        "q": "Which altcoins outperform?",
        "a": "Diverse narratives; quality and liquidity matter, and many lag or fail."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-cap-clamp-why.html",
        "t": "Why did the funding rate hit its cap or multiply on my perpetual position?",
        "d": "Funding rates are bounded: the interest adjustment is clamped to ±0.05% and each contract has a maximum rate, so in a one-sided market the…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      }
    ]
  },
  {
    "slug": "crypto-dominance-stablecoin-dominance-meaning",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What does stablecoin dominance mean for the crypto market?",
    "shortQ": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to cash-like assets (risk-off) or that new stablecoins are being minted (waiting to be deployed); falling dominance suggests stablecoins are being converted into crypto/risk assets. It's a sentiment/liquidity indicator, but supply growth (new mints) and price moves affect it differently, so look at both stablecoin supply and dominance.",
    "title": "Stablecoin Dominance: Dry Powder vs Risk-Off Indicator | AutoCat",
    "desc": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to cash-like assets (risk-off) or that new stablecoins are being…",
    "keywords": "crypto dominance stablecoin dominance meaning, macro · dominance & flows, what does stablecoin dominance mean for the crypto market",
    "lede": "Stablecoin market cap tracks dollars in the crypto system; dominance compares that to volatile crypto values.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Stablecoin dominance = market cap of stablecoins / total crypto market cap."
      },
      {
        "b": "Most common cause.",
        "t": "Rising stablecoin dominance is assumed only bullish ('dry powder')."
      },
      {
        "b": "The fix.",
        "t": "Track stablecoin supply (mints/burns) and dominance together."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Stablecoin market cap tracks dollars in the crypto system; dominance compares that to volatile crypto values."
        ],
        "code": {
          "lines": [
            "stablecoin dominance = stable cap / total market cap",
            "// rising: risk-off or new stablecoin inflows",
            "// falling: converting stables to crypto",
            "// check supply changes separately"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Rising stablecoin dominance is assumed only bullish ('dry powder').",
          "Price-driven changes in total cap are ignored.",
          "Stablecoin supply growth is confused with dominance."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Track stablecoin supply (mints/burns) and dominance together.",
          "Interpret with price trends.",
          "Watch issuer supply dashboards."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does stablecoin dominance mean for the crypto market?",
        "a": "Stablecoin dominance = market cap of stablecoins / total crypto market cap. Rising stablecoin dominance can mean investors are moving to cash-like assets (risk-off) or that new stablecoins are being minted (waiting to be deployed); falling dominance suggests stablecoins are being converted into crypto/risk assets. It's a sentiment/liquidity indicator, but supply growth (new mints) and price moves affect it differently, so look at both stablecoin supply and dominance."
      },
      {
        "q": "Can rising stablecoin dominance be bearish?",
        "a": "Yes; in a crash stablecoin dominance rises mechanically as crypto market caps fall."
      },
      {
        "q": "What does falling dominance mean?",
        "a": "Investors are converting stablecoins into crypto or crypto is rallying faster."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-cap-clamp-why.html",
        "t": "Why did the funding rate hit its cap or multiply on my perpetual position?",
        "d": "Funding rates are bounded: the interest adjustment is clamped to ±0.05% and each contract has a maximum rate, so in a one-sided market the…"
      }
    ]
  },
  {
    "slug": "crypto-dominance-total-crypto-market-cap",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "How is total crypto market cap calculated and why does it matter?",
    "shortQ": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included and how supply is counted). It is a rough gauge of the market's size and of overall capital flow direction (rising = risk-on/price gains, falling = risk-off); it can be inflated by low-liquidity coins and doesn't measure liquidity or inflows. For macro analysis, compare its trend with BTC price, stablecoin supply and ETF/exchange flows.",
    "title": "Total Crypto Market Cap: Sum of Market Caps and Its Limits | AutoCat",
    "desc": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included and how supply is counted).",
    "keywords": "crypto dominance total crypto market, macro · dominance & flows, how is total crypto market cap calculated and why does it matter",
    "lede": "Market cap is price times supply per asset; the aggregate is driven by price changes and newly issued tokens/unlocks.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included and how supply is counted)."
      },
      {
        "b": "Most common cause.",
        "t": "Total market cap is treated as money invested in crypto; it's a valuation sum, not inflows."
      },
      {
        "b": "The fix.",
        "t": "Use one provider and note methodology."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Market cap is price times supply per asset; the aggregate is driven by price changes and newly issued tokens/unlocks."
        ],
        "code": {
          "lines": [
            "total = sum(price_i * circulatingSupply_i)",
            "// providers differ: top coins, all coins, stables included?",
            "// rising = risk-on; falling = risk-off"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Total market cap is treated as money invested in crypto; it's a valuation sum, not inflows.",
          "Token issuance/unlocks are ignored when interpreting growth.",
          "Different provider figures are mixed."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use one provider and note methodology.",
          "Compare with stablecoin supply and exchange flows.",
          "Don't treat market cap as liquidity."
        ]
      }
    ],
    "faq": [
      {
        "q": "How is total crypto market cap calculated and why does it matter?",
        "a": "Total crypto market cap = sum of price × circulating supply for all tracked coins (data providers differ in which coins/tokens are included and how supply is counted). It is a rough gauge of the market's size and of overall capital flow direction (rising = risk-on/price gains, falling = risk-off); it can be inflated by low-liquidity coins and doesn't measure liquidity or inflows. For macro analysis, compare its trend with BTC price, stablecoin supply and ETF/exchange flows."
      },
      {
        "q": "Is total market cap the money in crypto?",
        "a": "No; it's the sum of valuations, which is much larger than actual net inflows."
      },
      {
        "q": "Why do providers differ?",
        "a": "They include different coins, supply definitions (circulating vs total) and adjust for wrapped/bridged tokens."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-dominance-excluding-stablecoins",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "Why do analysts sometimes exclude stablecoins from dominance calculations?",
    "shortQ": "Including stablecoins in total crypto market cap can distort dominance: a big stablecoin inflow raises the denominator and lowers BTC/ETH dominance even without altcoin buying, and in a crash stablecoins' share rises mechanically. Analysts therefore compute BTC dominance excluding stablecoins (BTC cap / (total − stablecoin cap)) to measure the share among risk assets; both views are useful—including stablecoins shows cash-like holdings, excluding them shows rotation among volatile assets.",
    "title": "Excluding Stablecoins: BTC Dominance Among Risk Assets | AutoCat",
    "desc": "Including stablecoins in total crypto market cap can distort dominance: a big stablecoin inflow raises the denominator and lowers BTC/ETH dominance even without altcoin buying, and in a crash…",
    "keywords": "crypto dominance excluding stablecoins, macro · dominance & flows, why do analysts sometimes exclude stablecoins from dominance calculations",
    "lede": "Stablecoins are cash-like; their market cap moves with dollar flows, not risk appetite, so excluding them gives a cleaner relative-value measure among risk assets.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Including stablecoins in total crypto market cap can distort dominance: a big stablecoin inflow raises the denominator and lowers BTC/ETH dominance even without altcoin buying, and in a crash stablecoins' share rises mechanically."
      },
      {
        "b": "Most common cause.",
        "t": "One dominance number is treated as the only truth; definitions differ."
      },
      {
        "b": "The fix.",
        "t": "Look at both dominance and ex-stable dominance."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Stablecoins are cash-like; their market cap moves with dollar flows, not risk appetite, so excluding them gives a cleaner relative-value measure among risk assets."
        ],
        "code": {
          "lines": [
            "dominanceExStables = BTC cap / (total cap - stablecoin cap)",
            "// including stables: cash-like share",
            "// excluding: rotation among risk assets"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "One dominance number is treated as the only truth; definitions differ.",
          "Stablecoin inflows are interpreted as altcoin rotation.",
          "The provider's methodology is ignored."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Look at both dominance and ex-stable dominance.",
          "Track stablecoin supply separately.",
          "Be explicit about definitions in analysis."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do analysts sometimes exclude stablecoins from dominance calculations?",
        "a": "Including stablecoins in total crypto market cap can distort dominance: a big stablecoin inflow raises the denominator and lowers BTC/ETH dominance even without altcoin buying, and in a crash stablecoins' share rises mechanically. Analysts therefore compute BTC dominance excluding stablecoins (BTC cap / (total − stablecoin cap)) to measure the share among risk assets; both views are useful—including stablecoins shows cash-like holdings, excluding them shows rotation among volatile assets."
      },
      {
        "q": "Which dominance measure should I use?",
        "a": "Check what you're trying to measure: relative BTC strength among risk assets (ex-stable) or overall share (including stable)."
      },
      {
        "q": "Do many providers exclude stablecoins?",
        "a": "Some providers do and some do not; check each dashboard's methodology before comparing dominance numbers across sources."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      },
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      }
    ]
  },
  {
    "slug": "crypto-flows-etf-net-inflow-impact",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "How do ETF net flows relate to ETH/BTC and altcoin prices?",
    "shortQ": "Spot BTC ETFs (Jan 2024) and spot ETH ETFs (mid-2024) create a regulated demand channel: net inflows mean the issuer/authorized participants buy the underlying, while outflows mean selling. Relative flows matter too: if BTC ETFs attract inflows while ETH ETFs see flat flows, BTC can outperform (BTC dominance rises). ETF flows are usually large relative to some other flows and are reported daily, making them a key short-term demand indicator alongside macro.",
    "title": "ETF Flows: BTC vs ETH ETFs and Rotation Effects | AutoCat",
    "desc": "Spot BTC ETFs (Jan 2024) and spot ETH ETFs (mid-2024) create a regulated demand channel: net inflows mean the issuer/authorized participants buy the underlying, while outflows mean selling.",
    "keywords": "crypto flows etf net inflow, macro · dominance & flows, how do etf net flows relate to eth/btc and altcoin prices",
    "lede": "ETF creations/redemptions require buying/selling the underlying in the spot market; net flows shift supply/demand and can influence relative performance.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Spot BTC ETFs (Jan 2024) and spot ETH ETFs (mid-2024) create a regulated demand channel: net inflows mean the issuer/authorized participants buy the underlying, while outflows mean selling."
      },
      {
        "b": "Most common cause.",
        "t": "ETH ETF inflows are assumed to shift ETH/BTC in the same way as BTC inflows did."
      },
      {
        "b": "The fix.",
        "t": "Track daily net flows for BTC and ETH ETFs."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "ETF creations/redemptions require buying/selling the underlying in the spot market; net flows shift supply/demand and can influence relative performance."
        ],
        "code": {
          "lines": [
            "// daily net flows (USD) by fund",
            "BTC ETF inflows vs ETH ETF flows -> relative demand",
            "// flows follow price as well as lead"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "ETH ETF inflows are assumed to shift ETH/BTC in the same way as BTC inflows did.",
          "Daily flows are treated as always leading price.",
          "Fund-level netting (GBTC outflows vs IBIT inflows) is ignored."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track daily net flows for BTC and ETH ETFs.",
          "Compare with price action and macro.",
          "Look at cumulative flows, not single days."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do ETF net flows relate to ETH/BTC and altcoin prices?",
        "a": "Spot BTC ETFs (Jan 2024) and spot ETH ETFs (mid-2024) create a regulated demand channel: net inflows mean the issuer/authorized participants buy the underlying, while outflows mean selling. Relative flows matter too: if BTC ETFs attract inflows while ETH ETFs see flat flows, BTC can outperform (BTC dominance rises). ETF flows are usually large relative to some other flows and are reported daily, making them a key short-term demand indicator alongside macro."
      },
      {
        "q": "Can ETH underperform BTC even with ETF inflows?",
        "a": "Yes. Relative ETF flows, staking data, supply dynamics and narrative can make ETH underperform BTC even when ETH ETFs see inflows."
      },
      {
        "q": "Do ETF flows include other regions?",
        "a": "These flows are mainly from US-listed spot ETFs; other markets such as Canada, Hong Kong and Europe have their own products."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-tokenomics-emission-inflation-schedule.html",
        "t": "How do I design an annual token emission schedule?",
        "d": "Start with the total supply and separate the allocation from the emission. Decide how many tokens enter circulation each year through…"
      },
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      }
    ]
  },
  {
    "slug": "crypto-flows-stablecoin-supply-change",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "Why does stablecoin supply growth matter as a liquidity signal?",
    "shortQ": "Stablecoin total supply grows when issuers mint new tokens (dollars entering the crypto system) and shrinks when tokens are burned/redeemed (dollars leaving). Sustained net mints can signal new capital waiting or being deployed into crypto, while net redemptions suggest capital leaving or risk-off. Supply changes across chains include rebalancing (burn on one chain, mint on another), so use issuer/dashboard net issuance numbers; post-2024 spot ETF inflows added another channel that can reduce stablecoin supply growth relevance.",
    "title": "Stablecoin Supply Growth: New Dollars Entering Crypto | AutoCat",
    "desc": "Stablecoin total supply grows when issuers mint new tokens (dollars entering the crypto system) and shrinks when tokens are burned/redeemed (dollars leaving).",
    "keywords": "crypto flows stablecoin supply change, macro · dominance & flows, why does stablecoin supply growth matter as a liquidity signal",
    "lede": "Stablecoin supply is backed by USD reserves; net mints add dollar liquidity to crypto markets and net burns remove it.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Stablecoin total supply grows when issuers mint new tokens (dollars entering the crypto system) and shrinks when tokens are burned/redeemed (dollars leaving)."
      },
      {
        "b": "Most common cause.",
        "t": "Every mint is treated as buying pressure."
      },
      {
        "b": "The fix.",
        "t": "Use issuer dashboards for net issuance by chain."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Stablecoin supply is backed by USD reserves; net mints add dollar liquidity to crypto markets and net burns remove it."
        ],
        "code": {
          "lines": [
            "net issuance = mints - burns (exclude rebalancing)",
            "supply up -> new dollars in crypto",
            "supply down -> redemptions/outflows",
            "// compare with ETF flows and price"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Every mint is treated as buying pressure.",
          "Cross-chain rebalancing is counted as new supply.",
          "Stablecoin supply growth is assumed to always precede price gains."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use issuer dashboards for net issuance by chain.",
          "Compare with ETF flows and exchange balances.",
          "Interpret with price/liquidity conditions."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why does stablecoin supply growth matter as a liquidity signal?",
        "a": "Stablecoin total supply grows when issuers mint new tokens (dollars entering the crypto system) and shrinks when tokens are burned/redeemed (dollars leaving). Sustained net mints can signal new capital waiting or being deployed into crypto, while net redemptions suggest capital leaving or risk-off. Supply changes across chains include rebalancing (burn on one chain, mint on another), so use issuer/dashboard net issuance numbers; post-2024 spot ETF inflows added another channel that can reduce stablecoin supply growth relevance."
      },
      {
        "q": "Does stablecoin supply growth always push prices up?",
        "a": "It adds dry powder, but it may sit idle; price depends on deployment and macro."
      },
      {
        "q": "Who measures stablecoin supply?",
        "a": "Issuer dashboards, DeFiLlama and analytics firms; check the methodology."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-index-price-component-exchanges.html",
        "t": "Why is the same coin's index price different on Binance, Bybit and OKX?",
        "d": "Each exchange builds its own index from a different set of spot venues, with different weights, outlier rules and refresh timing, so the…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      }
    ]
  },
  {
    "slug": "crypto-flows-exchange-netflow-reserves",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What do exchange netflows and reserves mean for price?",
    "shortQ": "Exchange netflow = coins deposited to exchanges minus coins withdrawn. Net inflows (reserves rise) can indicate holders preparing to sell or providing collateral; net outflows (reserves fall) suggest coins moving to self-custody/long-term holding, often read as bullish. However, exchange addresses and custody (ETF custodians, institutional accounts) complicate the data, and inflows can be for reasons other than selling; use netflow trends with price, stablecoin flows and other on-chain metrics, not as a standalone signal.",
    "title": "Exchange Netflow: Inflows, Outflows and Reserves as Signals | AutoCat",
    "desc": "Exchange netflow = coins deposited to exchanges minus coins withdrawn. Net inflows (reserves rise) can indicate holders preparing to sell or providing collateral; net outflows (reserves fall) suggest…",
    "keywords": "crypto flows exchange netflow reserves, macro · dominance & flows, what do exchange netflows and reserves mean for price",
    "lede": "Exchange wallets are identified by analytics firms; flows measure movements in/out of those addresses, which may reflect selling or custody changes.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Exchange netflow = coins deposited to exchanges minus coins withdrawn."
      },
      {
        "b": "Most common cause.",
        "t": "Exchange inflows are assumed immediate selling."
      },
      {
        "b": "The fix.",
        "t": "Look at multi-day trends in exchange reserves."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Exchange wallets are identified by analytics firms; flows measure movements in/out of those addresses, which may reflect selling or custody changes."
        ],
        "code": {
          "lines": [
            "netflow = inflow - outflow (to/from exchange addresses)",
            "inflow -> potential sell pressure",
            "outflow -> self-custody / holding",
            "// caveats: custodial rebalancing, ETF custody"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Exchange inflows are assumed immediate selling.",
          "Address labeling (exchange wallets vs custody) is imperfect.",
          "ETF custodian flows are confused with exchange flows."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Look at multi-day trends in exchange reserves.",
          "Cross-check with price and funding/OI.",
          "Use reputable data providers and note address coverage."
        ]
      }
    ],
    "faq": [
      {
        "q": "What do exchange netflows and reserves mean for price?",
        "a": "Exchange netflow = coins deposited to exchanges minus coins withdrawn. Net inflows (reserves rise) can indicate holders preparing to sell or providing collateral; net outflows (reserves fall) suggest coins moving to self-custody/long-term holding, often read as bullish. However, exchange addresses and custody (ETF custodians, institutional accounts) complicate the data, and inflows can be for reasons other than selling; use netflow trends with price, stablecoin flows and other on-chain metrics, not as a standalone signal."
      },
      {
        "q": "Why do reserves fall but price drops?",
        "a": "Outflows may be custody moves or holders moving to DeFi, not necessarily buying; other factors dominate."
      },
      {
        "q": "Are exchange reserves exact?",
        "a": "They're estimates based on address clustering; coverage varies by provider."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      },
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      }
    ]
  },
  {
    "slug": "crypto-flows-whale-wallet-transfers",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "How do I interpret large whale wallet transfers?",
    "shortQ": "Large transfers—between unknown wallets, to/from exchanges, or from a dormant wallet—are tracked by analytics services. A large deposit to an exchange can precede selling, while a withdrawal to self-custody suggests holding; a transfer to an unknown wallet could be OTC, custody or internal reshuffling. Without knowing the owners, whale transfers are ambiguous; treat them as context and confirm with exchange flows/price behavior rather than trading every alert.",
    "title": "Whale Watching: Large Transfers, Exchange Deposits and Wallets | AutoCat",
    "desc": "Large transfers—between unknown wallets, to/from exchanges, or from a dormant wallet—are tracked by analytics services.",
    "keywords": "crypto flows whale wallet transfers, macro · dominance & flows, how do i interpret large whale wallet transfers",
    "lede": "Blockchains are transparent; analytics firms label addresses (exchanges, funds, bridges) and alert on large movements. Intent is inferred, not certain.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Large transfers—between unknown wallets, to/from exchanges, or from a dormant wallet—are tracked by analytics services."
      },
      {
        "b": "Most common cause.",
        "t": "Every whale wallet transfer is treated as an imminent sell/buy."
      },
      {
        "b": "The fix.",
        "t": "Use alerts with address labels and context."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Blockchains are transparent; analytics firms label addresses (exchanges, funds, bridges) and alert on large movements. Intent is inferred, not certain."
        ],
        "code": {
          "lines": [
            "// alert types",
            "exchange deposit: potential sell",
            "exchange withdrawal: self-custody",
            "unknown wallet <-> wallet: internal/OTC/custody",
            "// check amounts vs liquidity"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Every whale wallet transfer is treated as an imminent sell/buy.",
          "Internal transfers between an entity's wallets are misread.",
          "OTC/derivative settlement flows aren't visible on-chain."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use alerts with address labels and context.",
          "Check whether the destination is an exchange/custodian.",
          "Combine with price and order flow."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do I interpret large whale wallet transfers?",
        "a": "Large transfers—between unknown wallets, to/from exchanges, or from a dormant wallet—are tracked by analytics services. A large deposit to an exchange can precede selling, while a withdrawal to self-custody suggests holding; a transfer to an unknown wallet could be OTC, custody or internal reshuffling. Without knowing the owners, whale transfers are ambiguous; treat them as context and confirm with exchange flows/price behavior rather than trading every alert."
      },
      {
        "q": "Can a whale hide buys?",
        "a": "Yes, via OTC desks, derivatives and multiple wallets; on-chain transfers are only part of the picture."
      },
      {
        "q": "What is a dormant wallet wake-up?",
        "a": "A long-inactive wallet moving coins, which can signal a holder (or an early miner/investor) preparing to sell."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      },
      {
        "h": "/qa/crypto-futures-mark-price-vs-index-vs-last.html",
        "t": "What is the difference between mark price, index price and last price in futures?",
        "d": "Last price is the most recent trade on the exchange's contract, index price is a weighted average of spot prices from several venues, and…"
      }
    ]
  },
  {
    "slug": "crypto-flows-futures-oi-leverage-ratio",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What is the OI/market cap or leverage ratio and why does it matter?",
    "shortQ": "The ratio of aggregate futures open interest to market cap (or to exchange balances) estimates how much leverage is in the system: a high ratio means more derivative exposure per dollar of market value, which can amplify moves in either direction and increases cascade/liquidation risk; a low ratio suggests less leverage and more spot-driven markets. The metric varies by how OI is counted (perps, dated futures, multiple venues) and by asset, but extreme highs often precede volatile deleveraging.",
    "title": "Futures Open Interest vs Market Cap: Leverage Ratio Signal | AutoCat",
    "desc": "The ratio of aggregate futures open interest to market cap (or to exchange balances) estimates how much leverage is in the system: a high ratio means more derivative exposure per dollar of market…",
    "keywords": "crypto flows futures oi leverage, macro · dominance & flows, what is the oi/market cap or leverage ratio and why does it matter",
    "lede": "Open interest measures outstanding derivatives; compared with market cap/spot liquidity it indicates leverage and potential forced flows.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The ratio of aggregate futures open interest to market cap (or to exchange balances) estimates how much leverage is in the system: a high ratio means more derivative exposure per dollar of market value, which can amplify moves in either direction and increases cascade/liquidation risk; a low ratio suggests less leverage and more spot-driven markets."
      },
      {
        "b": "Most common cause.",
        "t": "The ratio is treated as a precise timing tool."
      },
      {
        "b": "The fix.",
        "t": "Track OI/market cap trends and extremes."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Open interest measures outstanding derivatives; compared with market cap/spot liquidity it indicates leverage and potential forced flows."
        ],
        "code": {
          "lines": [
            "leverageRatio = aggregate OI / market cap",
            "high -> more leverage, cascade risk",
            "// check: perp OI, futures OI, exchange balances, funding"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "The ratio is treated as a precise timing tool.",
          "OI data coverage (venues, coins) is ignored.",
          "High ratio is assumed always bearish; it can fuel trends too."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Track OI/market cap trends and extremes.",
          "Watch funding/OI together for crowding.",
          "Reduce leverage when the ratio is extreme."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the OI/market cap or leverage ratio and why does it matter?",
        "a": "The ratio of aggregate futures open interest to market cap (or to exchange balances) estimates how much leverage is in the system: a high ratio means more derivative exposure per dollar of market value, which can amplify moves in either direction and increases cascade/liquidation risk; a low ratio suggests less leverage and more spot-driven markets. The metric varies by how OI is counted (perps, dated futures, multiple venues) and by asset, but extreme highs often precede volatile deleveraging."
      },
      {
        "q": "Why does leverage amplify moves?",
        "a": "Liquidations force market orders, which move prices and trigger more liquidations."
      },
      {
        "q": "Is low leverage always bullish?",
        "a": "It reduces cascade risk but price direction still depends on demand."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-etf-options.html",
        "t": "Are tokenized ETFs and funds available on-chain?",
        "d": "Tokenized funds give on-chain exposure to a portfolio such as a money market fund, a Treasury fund or a basket of stocks. They are issued…"
      },
      {
        "h": "/qa/crypto-cex-funding-rate-payment-perp.html",
        "t": "Why was I charged a funding fee on my perpetual futures position?",
        "d": "Perpetual futures have no expiry, so exchanges pay a funding fee between longs and shorts every few hours to keep the contract near the…"
      }
    ]
  },
  {
    "slug": "crypto-flows-funding-rate-macro",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "How do aggregate funding rates indicate market sentiment?",
    "shortQ": "Aggregate funding rates across exchanges show what leveraged traders are paying to hold longs (positive) or shorts (negative). Persistent high positive funding means longs are crowded and paying a carry cost—often a contrarian warning of froth; negative funding means shorts are crowded (potential short squeeze). Extreme funding also raises the cost of holding leveraged positions and can trigger unwinds. Funding is a positioning/sentiment indicator, not a price forecast; combine it with OI and price action.",
    "title": "Aggregate Funding Rates: Sentiment, Crowding and Carry | AutoCat",
    "desc": "Aggregate funding rates across exchanges show what leveraged traders are paying to hold longs (positive) or shorts (negative).",
    "keywords": "crypto flows funding rate macro, macro · dominance & flows, how do aggregate funding rates indicate market sentiment",
    "lede": "Funding is the periodic payment between longs and shorts that balances perp prices with spot; its sign and magnitude reflect leverage positioning.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Aggregate funding rates across exchanges show what leveraged traders are paying to hold longs (positive) or shorts (negative)."
      },
      {
        "b": "Most common cause.",
        "t": "High funding is assumed an immediate short signal; trends can keep funding high."
      },
      {
        "b": "The fix.",
        "t": "Annualize funding using the interval to compare."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Funding is the periodic payment between longs and shorts that balances perp prices with spot; its sign and magnitude reflect leverage positioning."
        ],
        "code": {
          "lines": [
            "// aggregate funding (annualized)",
            "high positive -> crowded longs / froth",
            "negative -> crowded shorts / squeeze risk",
            "// combine with OI, price trend, liquidations"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "High funding is assumed an immediate short signal; trends can keep funding high.",
          "One exchange's funding is used to represent the market.",
          "Funding intervals differ (8h vs 1h) and are compared without annualizing."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Annualize funding using the interval to compare.",
          "Use aggregate data across major venues.",
          "Treat extreme funding as a risk/carry signal."
        ]
      }
    ],
    "faq": [
      {
        "q": "How do aggregate funding rates indicate market sentiment?",
        "a": "Aggregate funding rates across exchanges show what leveraged traders are paying to hold longs (positive) or shorts (negative). Persistent high positive funding means longs are crowded and paying a carry cost—often a contrarian warning of froth; negative funding means shorts are crowded (potential short squeeze). Extreme funding also raises the cost of holding leveraged positions and can trigger unwinds. Funding is a positioning/sentiment indicator, not a price forecast; combine it with OI and price action."
      },
      {
        "q": "Can funding stay positive for months?",
        "a": "Yes, in strong uptrends; it indicates cost/crowding, not timing."
      },
      {
        "q": "Does negative funding always mean a squeeze?",
        "a": "No, but crowded shorts with high OI and negative funding raise squeeze risk."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stable-usde-delta-neutral-funding-negative.html",
        "t": "Why does Ethena's USDe depeg when funding rates turn negative?",
        "d": "USDe is backed by a delta-neutral portfolio: crypto collateral (ETH, staking tokens, BTC) held against short perpetual futures positions.…"
      },
      {
        "h": "/qa/crypto-listing-coinbase-asset-listing.html",
        "t": "How does Coinbase's asset listing process work?",
        "d": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal,…"
      }
    ]
  },
  {
    "slug": "crypto-flows-onchain-mvrv-z-score",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What is the MVRV Z-Score and how is it interpreted?",
    "shortQ": "MVRV = market value (market cap) / realized value (sum of coins valued at the price when they last moved on-chain, a proxy for holder cost basis). The MVRV Z-Score normalizes MVRV relative to its historical standard deviation: high values (historically above ~7 for BTC) indicate the market is expensive relative to realized value (cycle tops), while low/negative values (below 0) indicate deep undervaluation (cycle bottoms). It is a slow, on-chain cycle indicator, not a short-term timing tool, and it relies on exchange/entity adjustments.",
    "title": "MVRV Z-Score: Market Value vs Realized Value Cycles | AutoCat",
    "desc": "MVRV = market value (market cap) / realized value (sum of coins valued at the price when they last moved on-chain, a proxy for holder cost basis).",
    "keywords": "crypto flows onchain mvrv z, macro · dominance & flows, what is the mvrv z-score and how is it interpreted",
    "lede": "Realized cap estimates the aggregate cost basis from UTXO ages; MVRV compares the current market value to that realized value.",
    "short": [
      {
        "b": "The short answer.",
        "t": "MVRV = market value (market cap) / realized value (sum of coins valued at the price when they last moved on-chain, a proxy for holder cost basis)."
      },
      {
        "b": "Most common cause.",
        "t": "MVRV Z is used for short-term trades; it's a cycle metric."
      },
      {
        "b": "The fix.",
        "t": "Use MVRV Z as one cycle indicator alongside others."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "Realized cap estimates the aggregate cost basis from UTXO ages; MVRV compares the current market value to that realized value."
        ],
        "code": {
          "lines": [
            "MVRV = marketCap / realizedCap",
            "Z = (marketCap - realizedCap) / stdev(marketCap)",
            "// high (>7) -> expensive; low (<0) -> undervalued",
            "// slow cycle indicator"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "MVRV Z is used for short-term trades; it's a cycle metric.",
          "Realized cap methodology (entities, exchange flows) is ignored.",
          "Thresholds from past cycles are assumed to repeat."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use MVRV Z as one cycle indicator alongside others.",
          "Check the data provider's entity-adjusted methodology.",
          "Don't expect exact thresholds to repeat."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the MVRV Z-Score and how is it interpreted?",
        "a": "MVRV = market value (market cap) / realized value (sum of coins valued at the price when they last moved on-chain, a proxy for holder cost basis). The MVRV Z-Score normalizes MVRV relative to its historical standard deviation: high values (historically above ~7 for BTC) indicate the market is expensive relative to realized value (cycle tops), while low/negative values (below 0) indicate deep undervaluation (cycle bottoms). It is a slow, on-chain cycle indicator, not a short-term timing tool, and it relies on exchange/entity adjustments."
      },
      {
        "q": "What is realized cap?",
        "a": "A market cap variant valuing each coin at the price it last moved on-chain, approximating holders' aggregate cost basis."
      },
      {
        "q": "Is MVRV Z negative at bottoms?",
        "a": "Yes. The MVRV Z-Score has fallen to or below zero at major Bitcoin cycle lows, when market value approached or dropped under realized value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-who-pays-whom.html",
        "t": "When the funding rate is positive, who pays whom on a perpetual futures position?",
        "d": "When the funding rate is positive, holders of long positions pay holders of short positions; when it is negative, shorts pay longs. The…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      }
    ]
  },
  {
    "slug": "crypto-flows-sopr-realized-profit",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What does SOPR (Spent Output Profit Ratio) tell me?",
    "shortQ": "SOPR = value at spending / value at creation (when the UTXO was received): above 1 means coins are being sold at a profit, below 1 at a loss. Adjusted SOPR (aSOPR) filters out short-term noise. When SOPR drops below 1 and then recovers above 1 during a correction, analysts see capitulation and a potential reset; sustained high SOPR in a bull market is normal, while repeated dips below 1 indicate stress. It's a Bitcoin-centric on-chain metric of seller behavior.",
    "title": "SOPR: Realized Profit/Loss Ratio for Bitcoin Sellers | AutoCat",
    "desc": "SOPR = value at spending / value at creation (when the UTXO was received): above 1 means coins are being sold at a profit, below 1 at a loss. Adjusted SOPR (aSOPR) filters out short-term noise.",
    "keywords": "crypto flows sopr realized profit, macro · dominance & flows, what does sopr (spent output profit ratio) tell me",
    "lede": "SOPR aggregates realized profit/loss across spent UTXOs; it reflects how much profit or loss was locked in by sellers.",
    "short": [
      {
        "b": "The short answer.",
        "t": "SOPR = value at spending / value at creation (when the UTXO was received): above 1 means coins are being sold at a profit, below 1 at a loss."
      },
      {
        "b": "Most common cause.",
        "t": "SOPR is used as a direct price signal."
      },
      {
        "b": "The fix.",
        "t": "Use SOPR with price and holder metrics."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "SOPR aggregates realized profit/loss across spent UTXOs; it reflects how much profit or loss was locked in by sellers."
        ],
        "code": {
          "lines": [
            "SOPR = spent_value / created_value (per UTXO, aggregate)",
            ">1 -> selling at profit; <1 -> loss",
            "aSOPR: adjusted for short-term tx",
            "// watch: dips below 1 in corrections"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "SOPR is used as a direct price signal.",
          "The UTXO-based nature (BTC-only) is ignored for other chains.",
          "Adjusted vs raw SOPR is mixed up."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use SOPR with price and holder metrics.",
          "Watch aSOPR around corrections for capitulation/reset.",
          "Understand it applies to Bitcoin's UTXO model."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does SOPR (Spent Output Profit Ratio) tell me?",
        "a": "SOPR = value at spending / value at creation (when the UTXO was received): above 1 means coins are being sold at a profit, below 1 at a loss. Adjusted SOPR (aSOPR) filters out short-term noise. When SOPR drops below 1 and then recovers above 1 during a correction, analysts see capitulation and a potential reset; sustained high SOPR in a bull market is normal, while repeated dips below 1 indicate stress. It's a Bitcoin-centric on-chain metric of seller behavior."
      },
      {
        "q": "What does SOPR below 1 mean?",
        "a": "Coins are moving at a loss—often capitulation or stress among sellers."
      },
      {
        "q": "Can SOPR stay above 1 for long?",
        "a": "Yes. In bull markets most coins move at a profit, so SOPR can stay above 1 for long stretches until capitulation interrupts it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-arbitrage-cash-carry.html",
        "t": "How does a funding-rate arbitrage (cash-and-carry) trade work in perps?",
        "d": "A cash-and-carry trade buys the spot asset and shorts a perpetual (or sells a dated future) to capture positive funding or basis while…"
      }
    ]
  },
  {
    "slug": "crypto-flows-nupl-holder-loss",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What is NUPL and how does it read market sentiment?",
    "shortQ": "NUPL = (market cap − realized cap) / market cap = aggregate unrealized profit/loss of holders as a fraction of market cap. High NUPL (e.g., >0.5) indicates most holders are in large profit (euphoria/greed near tops), around 0 means profit and loss balance (hope/fear transition), and negative values mean the average holder is at a loss (capitulation/accumulation zones). Like MVRV, it is a slow cycle/sentiment indicator based on on-chain cost basis and is most used for Bitcoin.",
    "title": "NUPL: Net Unrealized Profit/Loss and Cycle Sentiment | AutoCat",
    "desc": "NUPL = (market cap − realized cap) / market cap = aggregate unrealized profit/loss of holders as a fraction of market cap.",
    "keywords": "crypto flows nupl holder loss, macro · dominance & flows, what is nupl and how does it read market sentiment",
    "lede": "NUPL uses realized cap as a cost-basis proxy; the difference to market cap is holders' unrealized profit/loss.",
    "short": [
      {
        "b": "The short answer.",
        "t": "NUPL = (market cap − realized cap) / market cap = aggregate unrealized profit/loss of holders as a fraction of market cap."
      },
      {
        "b": "Most common cause.",
        "t": "NUPL is treated as a precise timing signal."
      },
      {
        "b": "The fix.",
        "t": "Use NUPL as a cycle gauge with other metrics."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "NUPL uses realized cap as a cost-basis proxy; the difference to market cap is holders' unrealized profit/loss."
        ],
        "code": {
          "lines": [
            "NUPL = (marketCap - realizedCap) / marketCap",
            ">0.5 euphoria; 0.25-0.5 belief; 0-0.25 hope/fear; <0 capitulation",
            "// slow cycle gauge"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "NUPL is treated as a precise timing signal.",
          "The realized cap methodology is ignored.",
          "Thresholds are assumed fixed across cycles."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use NUPL as a cycle gauge with other metrics.",
          "Watch transitions around zero.",
          "Combine with flows and macro."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is NUPL and how does it read market sentiment?",
        "a": "NUPL = (market cap − realized cap) / market cap = aggregate unrealized profit/loss of holders as a fraction of market cap. High NUPL (e.g., >0.5) indicates most holders are in large profit (euphoria/greed near tops), around 0 means profit and loss balance (hope/fear transition), and negative values mean the average holder is at a loss (capitulation/accumulation zones). Like MVRV, it is a slow cycle/sentiment indicator based on on-chain cost basis and is most used for Bitcoin."
      },
      {
        "q": "What does NUPL below zero mean?",
        "a": "The average holder is at an unrealized loss; historically associated with bottoms/capitulation."
      },
      {
        "q": "Is NUPL available for altcoins?",
        "a": "Some providers compute it with on-chain data for major coins, but it's most reliable for Bitcoin."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-funding-rate-formula-premium-index.html",
        "t": "How is the funding rate on a perpetual futures contract calculated?",
        "d": "The funding rate is built from the premium index — how far the perpetual's order book sits above or below the spot index — plus a small…"
      },
      {
        "h": "/qa/crypto-tokenomics-real-yield-vs-inflation.html",
        "t": "What is the difference between real yield and token inflation yield?",
        "d": "Real yield is a return paid from actual revenue or fees in an asset that is not newly minted for the reward, such as a share of trading…"
      }
    ]
  },
  {
    "slug": "crypto-flows-long-term-holder-supply",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What does long-term holder supply tell me about the market?",
    "shortQ": "Analytics classify coins by last-movement age: long-term holders (LTH) are coins not moved for 155+ days (common Glassnode definition), short-term holders (STH) are younger. LTH supply growing suggests accumulation/conviction and less available supply; LTH supply declining (coins moving after long dormancy) can signal distribution/selling into strength. HODL waves show the age distribution. The metric is Bitcoin-based and changes with the threshold definitions and exchange adjustments.",
    "title": "Long-Term Holder Supply: HODL Waves and Holder Conviction | AutoCat",
    "desc": "Analytics classify coins by last-movement age: long-term holders (LTH) are coins not moved for 155+ days (common Glassnode definition), short-term holders (STH) are younger.",
    "keywords": "crypto flows long term holder, macro · dominance & flows, what does long-term holder supply tell me about the market",
    "lede": "UTXO age bands approximate holder behavior; long-dormant coins moving to exchanges often precede selling, while accumulation reduces liquid supply.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Analytics classify coins by last-movement age: long-term holders (LTH) are coins not moved for 155+ days (common Glassnode definition), short-term holders (STH) are younger."
      },
      {
        "b": "Most common cause.",
        "t": "LTH selling is assumed immediate price drop; it can be absorbed by demand."
      },
      {
        "b": "The fix.",
        "t": "Watch LTH supply trend and old-coin movements."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "UTXO age bands approximate holder behavior; long-dormant coins moving to exchanges often precede selling, while accumulation reduces liquid supply."
        ],
        "code": {
          "lines": [
            "LTH: last moved > 155 days; STH: < 155 days",
            "LTH supply rising -> accumulation",
            "old coins moving -> potential distribution",
            "// HODL waves: age distribution"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "LTH selling is assumed immediate price drop; it can be absorbed by demand.",
          "The threshold definition varies by provider.",
          "Exchange/custody movements distort age data."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Watch LTH supply trend and old-coin movements.",
          "Cross-check with exchange flows and price.",
          "Use one provider's definitions consistently."
        ]
      }
    ],
    "faq": [
      {
        "q": "What does long-term holder supply tell me about the market?",
        "a": "Analytics classify coins by last-movement age: long-term holders (LTH) are coins not moved for 155+ days (common Glassnode definition), short-term holders (STH) are younger. LTH supply growing suggests accumulation/conviction and less available supply; LTH supply declining (coins moving after long dormancy) can signal distribution/selling into strength. HODL waves show the age distribution. The metric is Bitcoin-based and changes with the threshold definitions and exchange adjustments."
      },
      {
        "q": "What is a HODL wave?",
        "a": "A HODL wave is a chart showing the share of supply by age band (how long coins have been held) over time."
      },
      {
        "q": "When do long-term holders sell?",
        "a": "Long-term holders often sell into strength during late-cycle rallies; their selling can cap rallies or mark cycle tops."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      },
      {
        "h": "/qa/crypto-futures-basis-spot-perp-annualized.html",
        "t": "What is crypto futures basis and how is the annualized basis calculated?",
        "d": "Basis is the difference between a futures price and the spot price of the same asset. For a dated contract it is usually quoted as a…"
      }
    ]
  },
  {
    "slug": "crypto-flows-hash-ribbon-miner",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What is the Hash Ribbon indicator and what does it signal?",
    "shortQ": "The Hash Ribbon compares the 30-day and 60-day moving averages of Bitcoin's hash rate: when the 30-day drops below the 60-day, it signals miner stress/capitulation (miners shutting off unprofitable machines); when the 30-day crosses back above the 60-day, it's a 'recovery' signal that has historically coincided with buying opportunities. It's a slow miner-economics indicator and can give false signals; hash rate data is an estimate from block times.",
    "title": "Hash Ribbon: Miner Capitulation and Recovery Signal | AutoCat",
    "desc": "The Hash Ribbon compares the 30-day and 60-day moving averages of Bitcoin's hash rate: when the 30-day drops below the 60-day, it signals miner stress/capitulation (miners shutting off unprofitable…",
    "keywords": "crypto flows hash ribbon miner, macro · dominance & flows, what is the hash ribbon indicator and what does it signal",
    "lede": "Hash rate falls when miners unplug due to low margins (price down, costs up); recovery as miners return can mark the end of capitulation.",
    "short": [
      {
        "b": "The short answer.",
        "t": "The Hash Ribbon compares the 30-day and 60-day moving averages of Bitcoin's hash rate: when the 30-day drops below the 60-day, it signals miner stress/capitulation (miners shutting off unprofitable machines); when the 30-day crosses back above the 60-day, it's a 'recovery' signal that has historically coincided with buying opportunities."
      },
      {
        "b": "Most common cause.",
        "t": "Hash ribbon is treated as a precise buy signal."
      },
      {
        "b": "The fix.",
        "t": "Use hash ribbon as one cycle/miner metric."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Hash rate falls when miners unplug due to low margins (price down, costs up); recovery as miners return can mark the end of capitulation."
        ],
        "code": {
          "lines": [
            "30d MA hash rate < 60d MA -> capitulation",
            "30d crosses above 60d -> recovery signal",
            "// slow, occasional false signals"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "Hash ribbon is treated as a precise buy signal.",
          "Hash rate estimates are exact; they are derived from block times.",
          "Miner economics (fees, halving, costs) are ignored."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Use hash ribbon as one cycle/miner metric.",
          "Combine with miner revenue/Puell multiple.",
          "Check price and macro context."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Hash Ribbon indicator and what does it signal?",
        "a": "The Hash Ribbon compares the 30-day and 60-day moving averages of Bitcoin's hash rate: when the 30-day drops below the 60-day, it signals miner stress/capitulation (miners shutting off unprofitable machines); when the 30-day crosses back above the 60-day, it's a 'recovery' signal that has historically coincided with buying opportunities. It's a slow miner-economics indicator and can give false signals; hash rate data is an estimate from block times."
      },
      {
        "q": "Why do miners shut off?",
        "a": "When electricity + operating costs exceed mining revenue (block subsidy + fees) per hashrate, older machines become unprofitable."
      },
      {
        "q": "Does a falling hash rate hurt Bitcoin?",
        "a": "The difficulty adjusts downward to restore profitability; the network remains secure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-open-interest-meaning-change.html",
        "t": "What does open interest mean in crypto futures, and what does a rise or fall signal?",
        "d": "Open interest is the total size of all futures or perpetual positions that are still open — every long has a matching short, so it counts…"
      },
      {
        "h": "/qa/crypto-airdrop-hyperliquid-hype-distribution-history.html",
        "t": "How did Hyperliquid distribute HYPE at its token launch?",
        "d": "HYPE's genesis event on 29 November 2024 distributed 31% of the 1 billion max supply — 310 million tokens, fully unlocked — to eligible…"
      }
    ]
  },
  {
    "slug": "crypto-flows-puell-multiple-miner-revenue",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What is the Puell Multiple and how is it used?",
    "shortQ": "Puell Multiple = daily Bitcoin miner issuance revenue (in USD) / its 365-day moving average. High values (historically >4) indicate miners are earning unusually high revenue (often near cycle tops when price is high), while low values (<0.5) indicate miner stress/capitulation (often near bottoms). It is a slow cycle indicator based on miner revenue and issuance; after halvings the baseline shifts, and it doesn't account for transaction fees' share directly in simple versions.",
    "title": "Puell Multiple: Miner Revenue vs Yearly Average | AutoCat",
    "desc": "Puell Multiple = daily Bitcoin miner issuance revenue (in USD) / its 365-day moving average.",
    "keywords": "crypto flows puell multiple miner, macro · dominance & flows, what is the puell multiple and how is it used",
    "lede": "Miner revenue cycles with price and issuance; extremes relative to the yearly average reflect euphoria/stress in the mining economy and the cycle.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Puell Multiple = daily Bitcoin miner issuance revenue (in USD) / its 365-day moving average."
      },
      {
        "b": "Most common cause.",
        "t": "Puell is used for short-term timing."
      },
      {
        "b": "The fix.",
        "t": "Use Puell with MVRV/NUPL and price cycles."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "Miner revenue cycles with price and issuance; extremes relative to the yearly average reflect euphoria/stress in the mining economy and the cycle."
        ],
        "code": {
          "lines": [
            "Puell = daily miner revenue / 365d MA of miner revenue",
            ">4 -> high (cycle top zone)",
            "<0.5 -> miner stress (bottom zone)",
            "// slow cycle metric"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Puell is used for short-term timing.",
          "Halving changes are ignored in the baseline.",
          "Fee revenue is ignored in simplified versions."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Use Puell with MVRV/NUPL and price cycles.",
          "Note the halving effect on the average.",
          "Combine with hash ribbon for miner stress."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is the Puell Multiple and how is it used?",
        "a": "Puell Multiple = daily Bitcoin miner issuance revenue (in USD) / its 365-day moving average. High values (historically >4) indicate miners are earning unusually high revenue (often near cycle tops when price is high), while low values (<0.5) indicate miner stress/capitulation (often near bottoms). It is a slow cycle indicator based on miner revenue and issuance; after halvings the baseline shifts, and it doesn't account for transaction fees' share directly in simple versions."
      },
      {
        "q": "Why is miner revenue a cycle indicator?",
        "a": "Miners sell coins to cover costs; their revenue extremes coincide with market extremes."
      },
      {
        "q": "Is it Bitcoin-only?",
        "a": "Yes. The Puell Multiple relies on Bitcoin's issuance schedule and miner revenue, so it does not directly apply to other chains."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-listing-coinbase-asset-listing.html",
        "t": "How does Coinbase's asset listing process work?",
        "d": "Coinbase accepts asset listing applications through its public listing portal, and its asset committee reviews the token against its legal,…"
      },
      {
        "h": "/qa/crypto-futures-adl-indicator-5-bars.html",
        "t": "Why is my futures ADL indicator showing five bars, and how do I lower the risk?",
        "d": "Automatic deleveraging (ADL) ranks profitable positions by how much they would contribute to closing a liquidation shortfall; five filled…"
      }
    ]
  },
  {
    "slug": "crypto-flows-cdd-dormancy",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What are Coin Days Destroyed and dormancy in on-chain analysis?",
    "shortQ": "Coin Days Destroyed (CDD) = coins moved × days since they last moved (summed over a period): it weights movements of old coins more heavily. Dormancy = CDD / volume moved, averaging the age of coins transacting. Spikes in CDD/dormancy indicate long-dormant coins moving—potentially early holders/miners/distribution—and are watched as potential selling signals, but movements can also be custody changes, internal reshuffles or wallet migrations, so context matters.",
    "title": "Coin Days Destroyed: Old Coins Moving and Dormancy Metric | AutoCat",
    "desc": "Coin Days Destroyed (CDD) = coins moved × days since they last moved (summed over a period): it weights movements of old coins more heavily.",
    "keywords": "crypto flows cdd dormancy, macro · dominance & flows, what are coin days destroyed and dormancy in on-chain analysis",
    "lede": "UTXO age × value measures the economic weight of moved coins; old-coin movements signal changes in long-term holder behavior.",
    "short": [
      {
        "b": "The short answer.",
        "t": "Coin Days Destroyed (CDD) = coins moved × days since they last moved (summed over a period): it weights movements of old coins more heavily."
      },
      {
        "b": "Most common cause.",
        "t": "A CDD spike is assumed immediate selling."
      },
      {
        "b": "The fix.",
        "t": "Combine CDD/dormancy with exchange flows and price."
      }
    ],
    "blocks": [
      {
        "h": "What the data measures",
        "p": [
          "UTXO age × value measures the economic weight of moved coins; old-coin movements signal changes in long-term holder behavior."
        ],
        "code": {
          "lines": [
            "CDD = sum(coins * daysHeld) for moved coins",
            "dormancy = CDD / coinsMoved (avg age)",
            "// spikes -> old coins moving (distribution or migration)"
          ]
        }
      },
      {
        "h": "Usual mistakes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A CDD spike is assumed immediate selling.",
          "Custody migrations/internal moves are misread as distribution.",
          "CDD is computed on account-based chains directly (it's UTXO-based)."
        ]
      },
      {
        "h": "How to read it",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Combine CDD/dormancy with exchange flows and price.",
          "Check whether old coins moved to an exchange or an unknown wallet.",
          "Treat spikes as context, not signals."
        ]
      }
    ],
    "faq": [
      {
        "q": "What are Coin Days Destroyed and dormancy in on-chain analysis?",
        "a": "Coin Days Destroyed (CDD) = coins moved × days since they last moved (summed over a period): it weights movements of old coins more heavily. Dormancy = CDD / volume moved, averaging the age of coins transacting. Spikes in CDD/dormancy indicate long-dormant coins moving—potentially early holders/miners/distribution—and are watched as potential selling signals, but movements can also be custody changes, internal reshuffles or wallet migrations, so context matters."
      },
      {
        "q": "Why do old-coin movements matter?",
        "a": "Long-term holders/miners are seen as informed; their selling can add supply."
      },
      {
        "q": "Can CDD be manipulated?",
        "a": "Large entities can move coins between their own wallets, causing spikes without selling."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cex-liquidation-mark-price-insurance.html",
        "t": "Why was my futures position liquidated when the price never touched my liquidation price?",
        "d": "Liquidations trigger from the mark price, not the last traded price: mark price blends a spot index with a smoothed premium so a single…"
      },
      {
        "h": "/qa/crypto-portfolio-liquidation-tax-loss.html",
        "t": "Can I claim a loss on a crypto liquidation?",
        "d": "Yes, a liquidation is a disposition of your collateral, so you compare the value applied to repay the debt (the liquidation proceeds) with…"
      }
    ]
  },
  {
    "slug": "crypto-flows-exchange-inflow-spike-drop",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "Why do exchange inflows spike before price drops?",
    "shortQ": "A spike in coins sent to exchanges can precede a price drop because holders deposit to sell (or as collateral for leveraged positions); analytics firms flag large inflows as potential sell pressure. But inflows also happen for custody/operational reasons, for staking/withdrawal processing, or when users move funds to trade without selling. The predictive power is modest and noisy; the signal is stronger when combined with large deposits from dormant wallets, rising OI, and stablecoin outflows.",
    "title": "Exchange Inflow Spikes: Preparing to Sell or Margin Collateral | AutoCat",
    "desc": "A spike in coins sent to exchanges can precede a price drop because holders deposit to sell (or as collateral for leveraged positions); analytics firms flag large inflows as potential sell pressure.",
    "keywords": "crypto flows exchange inflow spike, macro · dominance & flows, why do exchange inflows spike before price drops",
    "lede": "Coins on exchanges are available to sell; inflows increase the exchange's sellable supply. Intent is inferred from behavior and context.",
    "short": [
      {
        "b": "The short answer.",
        "t": "A spike in coins sent to exchanges can precede a price drop because holders deposit to sell (or as collateral for leveraged positions); analytics firms flag large inflows as potential sell pressure."
      },
      {
        "b": "Most common cause.",
        "t": "Inflows are treated as guaranteed selling."
      },
      {
        "b": "The fix.",
        "t": "Consider inflow spikes alongside other indicators."
      }
    ],
    "blocks": [
      {
        "h": "The mechanism",
        "p": [
          "Coins on exchanges are available to sell; inflows increase the exchange's sellable supply. Intent is inferred from behavior and context."
        ],
        "code": {
          "lines": [
            "inflow spike -> potential sell pressure",
            "combine: dormant coins + OI + funding + stables",
            "// caveats: custody/ops flows, trading without selling"
          ]
        }
      },
      {
        "h": "Where it goes wrong",
        "p": [
          "Each cause below produces the same error on a different step, so match your input to the list."
        ],
        "ul": [
          "Inflows are treated as guaranteed selling.",
          "Exchange address labeling errors are ignored.",
          "Normal operational flows (staking/ops) are misread."
        ]
      },
      {
        "h": "What to verify",
        "p": [
          "Work through these in order and re-run the simulation before sending."
        ],
        "ol": [
          "Consider inflow spikes alongside other indicators.",
          "Check the coins' age (dormant vs active).",
          "Watch whether the price actually reacts."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why do exchange inflows spike before price drops?",
        "a": "A spike in coins sent to exchanges can precede a price drop because holders deposit to sell (or as collateral for leveraged positions); analytics firms flag large inflows as potential sell pressure. But inflows also happen for custody/operational reasons, for staking/withdrawal processing, or when users move funds to trade without selling. The predictive power is modest and noisy; the signal is stronger when combined with large deposits from dormant wallets, rising OI, and stablecoin outflows."
      },
      {
        "q": "Are exchange inflows predictive?",
        "a": "They raise the probability of sell pressure but are noisy; use as one input."
      },
      {
        "q": "What about outflows before rallies?",
        "a": "Outflows to self-custody can reduce sell supply, often read as bullish."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rwa-tokenized-treasury-defi-yield.html",
        "t": "How are tokenized Treasuries used as collateral in DeFi?",
        "d": "Tokenized Treasury tokens can be deposited into a DeFi lending market as collateral for a loan of stablecoins. The protocol uses an oracle…"
      },
      {
        "h": "/qa/crypto-futures-funding-rate-cap-clamp-why.html",
        "t": "Why did the funding rate hit its cap or multiply on my perpetual position?",
        "d": "Funding rates are bounded: the interest adjustment is clamped to ±0.05% and each contract has a maximum rate, so in a one-sided market the…"
      }
    ]
  },
  {
    "slug": "crypto-flows-etf-premium-nav",
    "group": "crypto",
    "date": "2026-12-23",
    "tag": "Macro · Dominance & Flows",
    "question": "What is an ETF premium/discount to NAV and why did GBTC trade at a discount?",
    "shortQ": "An ETF's market price can trade above (premium) or below (discount) its net asset value (NAV) per share. Before GBTC converted to a spot ETF in January 2024, it was a closed-end trust with no redemption mechanism, so shares traded at a large discount (up to ~50%) when holders wanted to exit; after conversion to an ETF with creations/redemptions, authorized participants could arbitrage the gap, and the discount narrowed toward zero. Premiums/discounts signal liquidity/arbitrage constraints and demand.",
    "title": "ETF Premium/Discount to NAV: GBTC Discount and Arbitrage | AutoCat",
    "desc": "An ETF's market price can trade above (premium) or below (discount) its net asset value (NAV) per share.",
    "keywords": "crypto flows etf premium nav, macro · dominance & flows, what is an etf premium/discount to nav and why did gbtc trade at a discount",
    "lede": "ETF arbitrage (create/redeem) keeps price near NAV when the mechanism works; closed-end funds without redemption can trade at persistent discounts/premiums.",
    "short": [
      {
        "b": "The short answer.",
        "t": "An ETF's market price can trade above (premium) or below (discount) its net asset value (NAV) per share."
      },
      {
        "b": "Most common cause.",
        "t": "A discount is assumed to be free profit without considering redemption/creation access or lockups."
      },
      {
        "b": "The fix.",
        "t": "Compare market price and NAV regularly for ETF/trust products."
      }
    ],
    "blocks": [
      {
        "h": "How the peg or metric works",
        "p": [
          "ETF arbitrage (create/redeem) keeps price near NAV when the mechanism works; closed-end funds without redemption can trade at persistent discounts/premiums."
        ],
        "code": {
          "lines": [
            "premium/discount = (market price - NAV) / NAV",
            "ETF: APs create/redeem -> arbitrage narrows gap",
            "closed-end trust (pre-2024 GBTC): no redemption -> large discount",
            "// after ETF conversion: discount ~0"
          ]
        }
      },
      {
        "h": "Common causes",
        "p": [
          "Most failures come from these few inputs; check them against the values in your transaction."
        ],
        "ul": [
          "A discount is assumed to be free profit without considering redemption/creation access or lockups.",
          "The premium/discount is ignored as a demand signal.",
          "All ETFs have identical arbitrage mechanics."
        ]
      },
      {
        "h": "What to check",
        "p": [
          "Apply the fixes one at a time so you can see which one cleared the error."
        ],
        "ol": [
          "Compare market price and NAV regularly for ETF/trust products.",
          "Understand the creation/redemption mechanism.",
          "Use discounts/premiums to gauge demand."
        ]
      }
    ],
    "faq": [
      {
        "q": "What is an ETF premium/discount to NAV and why did GBTC trade at a discount?",
        "a": "An ETF's market price can trade above (premium) or below (discount) its net asset value (NAV) per share. Before GBTC converted to a spot ETF in January 2024, it was a closed-end trust with no redemption mechanism, so shares traded at a large discount (up to ~50%) when holders wanted to exit; after conversion to an ETF with creations/redemptions, authorized participants could arbitrage the gap, and the discount narrowed toward zero. Premiums/discounts signal liquidity/arbitrage constraints and demand."
      },
      {
        "q": "Why did GBTC trade at a discount?",
        "a": "No redemption mechanism meant shares couldn't be redeemed for BTC, so selling pressure made shares trade below NAV."
      },
      {
        "q": "Does a premium mean BTC demand is high?",
        "a": "A premium can indicate strong demand for the ETF relative to supply/creation capacity."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-futures-open-interest-meaning-change.html",
        "t": "What does open interest mean in crypto futures, and what does a rise or fall signal?",
        "d": "Open interest is the total size of all futures or perpetual positions that are still open — every long has a matching short, so it counts…"
      },
      {
        "h": "/qa/crypto-futures-insurance-fund-purpose.html",
        "t": "What is the futures insurance fund, and when is it used?",
        "d": "The insurance fund is a venue-owned pool of money that absorbs losses when a liquidated position cannot be closed at a price better than…"
      }
    ]
  }
];
