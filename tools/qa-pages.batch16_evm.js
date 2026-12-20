#!/usr/bin/env node
/* =====================================================================
   Batch 16c (2026-12-20): fifteen crypto answers outside Solana —
   L2 bridges and gas tokens (Base, Polygon POL, Optimism, USDC), token
   approvals, hardware wallets, Korean and global exchanges (OKX, Bybit,
   Upbit, Bithumb, KRW memos), TON comments, Sui gas objects, Aptos
   sequence numbers and Tron bandwidth.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 21 */
  {
    slug: "crypto-base-network-eth-not-showing",
    group: "crypto",
    date: "2026-12-20",
    tag: "Base · network",
    question: "Why is my ETH on Base not showing in MetaMask or my wallet?",
    shortQ: "ETH on Base is a separate balance on chain ID 8453; the wallet has to be on the Base network to see it",
    title: "ETH on Base Not Showing in MetaMask: Network and Bridge | AutoCat",
    desc: "Base is an OP Stack L2 with chain ID 8453. ETH sent there appears only when the wallet is switched to Base or the token contract is added to the right network.",
    keywords: "base eth not showing, base network metamask, base chain id 8453, eth on base missing, bridge eth to base, base layer 2, coinbase base network, metamask add base",
    lede: "Base is a Layer 2 built on the OP Stack. The ETH you see there is not a token contract balance on Ethereum mainnet: it is the native gas balance of the Base chain, identified by chain ID 8453. A wallet showing Ethereum mainnet will never display it until you switch networks, and an exchange withdrawal sent on the wrong network is a different and harder problem.",
    short: [
      { b: "Base is a separate network.", t: "Add Base with chain ID 8453, currency ETH and RPC <code>https://mainnet.base.org</code>; the address is the same as your Ethereum address." },
      { b: "Bridging has two sides.", t: "A deposit from Ethereum to Base usually credits in minutes through the canonical bridge; a withdrawal from Base back to Ethereum waits through the seven-day challenge period." },
      { b: "Check the transaction, not the wallet.", t: "Paste the address on a Base explorer; if the balance is there, the wallet is on the wrong network. If it is not, find which chain the ETH actually went to." }
    ],
    blocks: [
      {
        h: "Adding Base to a wallet",
        p: [
          "MetaMask and most EVM wallets can add Base from the network list or with a chain request. The parameters that matter are the chain ID 8453, the native currency ETH (18 decimals) and a Base RPC endpoint. The block explorer is basescan.org. A copy of the same address exists on every EVM chain; the balance is per chain, so switching the network changes which balance is displayed without moving any funds.",
          "If a dApp already requested the network switch and you dismissed it, switch manually: MetaMask's network dropdown may hide Base behind “Add network”. A hardware wallet connected through MetaMask shows the same account on Base because the derivation path is the same."
        ],
        code: {
          lines: [
            "// add Base with EIP-3326 wallet_addEthereumChain",
            "await window.ethereum.request({",
            "  method: \"wallet_addEthereumChain\",",
            "  params: [{",
            "    chainId: \"0x2105\",              // 8453 in hex",
            "    chainName: \"Base\",",
            "    nativeCurrency: { name: \"Ether\", symbol: \"ETH\", decimals: 18 },",
            "    rpcUrls: [\"https://mainnet.base.org\"],",
            "    blockExplorerUrls: [\"https://basescan.org\"]",
            "  }]",
            "});"
          ]
        }
      },
      {
        h: "Where the ETH might actually be",
        table: {
          head: ["What happened", "Where the funds are", "How to recover"],
          rows: [
            ["Bridged from Ethereum through the official bridge", "Base, after the deposit finalizes (usually minutes)", "Switch to Base and check the explorer"],
            ["Sent from an exchange choosing “Base”", "Base native ETH at your address", "Switch to Base; if the exchange supported the network it is credited"],
            ["Sent to the Base bridge contract on Ethereum but never proved", "On the bridge until the deposit is finalized", "Return to the bridge page and complete or resume"],
            ["Exchange sent on an unsupported network", "At the exchange's hot wallet on that chain", "Contact the exchange support with the txid"],
            ["Withdrawn from Base through the canonical bridge", "Locked until the 7-day challenge period ends", "Use the bridge's finalize step after the period"]
          ]
        },
        note: "An exchange's “Base” withdrawal goes to the L2 directly and normally arrives in under a minute. A withdrawal that is not showing after an hour is worth checking on the explorer and the exchange's withdrawal status."
      },
      {
        h: "Bridging ETH to Base and back",
        p: [
          "The canonical bridge deposits ETH from Ethereum to Base by locking it in the L1 bridge contract and minting the equivalent L2 balance. Deposits are fast because they only need the L1 transaction to be included; there is no challenge period on the way in. Withdrawals from Base to Ethereum go through the OP Stack output root and a fault-proof window: after the withdrawal is proved, a seven-day challenge period must pass before it can be finalized. There are third-party bridges that offer faster exits for a fee, and they carry their own liquidity and smart-contract risks.",
          "A swap of ETH to USDC on Base uses the native ETH balance as gas. If the wallet shows ETH as zero on Base but a token balance is present, the wallet may be hiding the gas balance because the network is wrong or the token was added to the Ethereum network view. Add the token to Base specifically; token addresses differ between chains even for the same symbol."
        ]
      },
      {
        h: "Reading a Base transaction",
        ul: [
          "<b>Chain mismatch.</b> A transaction hash from Base does not exist on Etherscan; use Basescan. Wallets that look up the hash on the wrong explorer report “not found”.",
          "<b>ETH vs WETH.</b> Wrapped ETH is an ERC-20 token at a different address. If a dApp wrapped your ETH, the native balance drops and the WETH token balance rises; both are on Base.",
          "<b>Gas token.</b> Base uses ETH for gas. A wallet holding only USDC on Base cannot send a transaction until it has a little ETH; some wallets offer a pay-gas-in-USDC feature through a smart account.",
          "<b>Same address, different chains.</b> Sending to your own address on the wrong chain is still your address; the funds are not lost, only on the chain they were sent to. Recover them by switching networks or bridging."
        ],
        warn: "Never enter a seed phrase on a site that promises to recover ETH from the wrong network. Recovery is by switching networks or contacting the exchange; a site asking for words is a thief."
      }
    ],
    faq: [
      { q: "What is the chain ID for Base?", a: "Base mainnet is chain ID 8453 (0x2105 in hex). The native currency is ETH and the public RPC is https://mainnet.base.org. Base Sepolia, the testnet, is a different chain and a different balance." },
      { q: "Do I need a new address for Base?", a: "No. Base is EVM-equivalent and uses the same address format and derivation path, so the Ethereum address you already use is your Base address. You only need to add the network to the wallet." },
      { q: "How long does a bridge from Ethereum to Base take?", a: "A canonical deposit is credited once the Ethereum transaction is finalized on the L1 bridge, usually within a few minutes. A withdrawal from Base back to Ethereum waits through the seven-day challenge period." },
      { q: "Why does MetaMask show 0 ETH on Base when I have ETH?", a: "Check which network the wallet is on. ETH on Ethereum mainnet is a different balance from ETH on Base. Switch the network dropdown to Base, or add Base with chain ID 8453 first." },
      { q: "Can I get ETH on Base directly from an exchange?", a: "Many exchanges list Base as a withdrawal network for ETH and USDC. Choosing Base sends the asset to the L2 directly, usually faster and cheaper than bridging. Confirm the network in the withdrawal form; a network the exchange does not support is not reversible." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a canonical L2 bridge locks and mints, and why the return trip has a challenge period." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal's 7-day challenge period", d: "Base shares the OP Stack withdrawal design; this explains the wait and the finalize step." },
      { h: "/qa/crypto-usdc-erc20-vs-native-bridge.html", t: "Native USDC against bridged USDC.e", d: "Why a token address on Base may differ from the one you expect." },
      { h: "/glossary/address-lookup-table.html", t: "How EVM networks share addresses", d: "One key, many chains: why an address is the same but a balance is per network." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "crypto-polygon-matic-pol-migration-stuck",
    group: "crypto",
    date: "2026-12-20",
    tag: "Polygon · migration",
    question: "Why is my MATIC to POL migration stuck or my POL not showing?",
    shortQ: "MATIC became POL one-to-one in 2024; the native token on Polygon PoS changed ticker, and bridged MATIC still needs the migration contract",
    title: "Polygon MATIC to POL Migration Stuck: What to Check | AutoCat",
    desc: "POL replaced MATIC 1:1 as Polygon's token in September 2024. Native PoS balances changed ticker automatically; ERC-20 MATIC on Ethereum must be migrated.",
    keywords: "polygon matic to pol migration, matic pol stuck, polygon pol not showing, matic migration contract, polygon token migration, pol gas token, polygon pos pol, migrate matic to pol",
    lede: "Polygon replaced MATIC with POL as its native token in a one-to-one migration that completed in September 2024. On Polygon PoS the gas token and staking token are now POL, and MATIC balances were renamed rather than moved. On Ethereum, MATIC is still an ERC-20 contract and needs the migration contract or a supported bridge to become POL. A migration that looks stuck is usually one of these two different situations, or a wallet that still shows the old ticker.",
    short: [
      { b: "1 MATIC = 1 POL.", t: "The migration is a fixed one-to-one swap of the token, not a market trade; no price and no slippage are involved." },
      { b: "PoS native balances were renamed.", t: "If you held MATIC on Polygon PoS, the same balance is now POL and is used for gas; no transaction was needed." },
      { b: "ERC-20 MATIC on Ethereum must migrate.", t: "The old MATIC contract on Ethereum is not automatically POL; use Polygon's migration contract or a bridge that supports the upgrade." }
    ],
    blocks: [
      {
        h: "The two MATIC tokens people mean",
        p: [
          "On Polygon PoS, MATIC was the native gas token: the balance lives in the account itself, not in a token contract. The migration renamed that native asset to POL, and the chain's gas accounting and staking now use POL. A user who simply held MATIC in a wallet on Polygon PoS did not have to do anything; the balance shows as POL once the wallet updates its ticker and asset list.",
          "On Ethereum, MATIC is an ERC-20 contract at 0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0. That contract is still MATIC and did not automatically turn into POL. POL on Ethereum is a different contract, and the migration contract burns MATIC and mints POL one to one. Bridged MATIC on other chains may be a wrapped version that needs the bridge's own migration route."
        ],
        code: {
          lines: [
            "// on Polygon PoS the gas balance is the account's native balance",
            "const balance = await provider.getBalance(address);   // denominated in POL now",
            "",
            "// on Ethereum, read the old MATIC ERC-20 balance",
            "const matic = new Contract(\"0x7D1AfA7B718fb893dB30A3aBc0Cfc608AaCfeBB0\", ERC20_ABI, provider);",
            "await matic.balanceOf(address);",
            "",
            "// the migration contract is the approved route; use Polygon's official portal",
            "// and never a search-ad link that offers to migrate for you"
          ]
        }
      },
      {
        h: "Why a migration or balance looks stuck",
        table: {
          head: ["Symptom", "Cause", "What to do"],
          rows: [
            ["Wallet still says MATIC on PoS", "Wallet has not updated its token list", "Update the wallet or add POL as the native token; the balance is already POL"],
            ["MATIC on Ethereum did not change", "It is an ERC-20 and needs the migration contract", "Use the official Polygon migration portal to swap 1:1"],
            ["Migration transaction pending", "Ethereum gas or contract allowance was too low", "Check the transaction on Etherscan; resubmit with enough gas"],
            ["POL shows on Ethereum but not Polygon PoS", "POL on Ethereum is an ERC-20; the PoS balance is a separate chain", "Bridge through the official bridge or a supported route"],
            ["Staking rewards changed", "Staking moved to POL and the validator list migrated", "Restake or delegate under the POL staking interface"]
          ]
        },
        note: "The migration contract has no deadline that makes MATIC worthless instantly, but wallet and exchange support for old MATIC has been winding down. Migrate from the official portal rather than a third-party 'converter'."
      },
      {
        h: "Gas after the migration",
        p: [
          "On Polygon PoS gas is paid in POL. A wallet that shows a MATIC balance and a POL balance separately may be reading one as a token and one as native. The native balance is the one that pays for transactions. If a transaction fails with insufficient funds while the wallet shows MATIC, the wallet is likely adding a MATIC token contract from another chain or reading the old ticker.",
          "On the Polygon zkEVM chain, ETH is the gas token; POL is not used for gas there. On Ethereum, migrating MATIC to POL costs Ethereum gas, so a small MATIC balance can be worth less than the gas needed to migrate it. Check the gas cost against the amount before starting.",
          "A user who bridged MATIC to another chain and wants POL should check whether the bridge supports the migration or whether the token is a wrapped bridged asset. The official bridge's migration support and the Polygon portal's documentation are the sources; a generic swap on a DEX is buying and selling at market price, not the one-to-one migration."
        ]
      },
      {
        h: "What not to do",
        ul: [
          "<b>Do not approve an unknown contract.</b> The migration is one official contract. A search result offering a “MATIC to POL converter” with a random address is a common drainer pattern.",
          "<b>Do not send MATIC to a POL contract manually.</b> The migration contract handles the burn and mint; a plain transfer to a token contract can be lost.",
          "<b>Do not trust a wallet's price feed.</b> A wallet showing MATIC at a wrong price or 0 after the rename is a display issue; check the on-chain token and the explorer.",
          "<b>Do not reuse a seed phrase in a migration site.</b> The site only needs a transaction signature from your wallet; it never needs the phrase."
        ],
        warn: "The one-to-one rate is fixed by the migration contract, not a market quote. If a site offers “bonus POL” or a variable rate, it is not the migration."
      }
    ],
    faq: [
      { q: "Do I need to migrate MATIC to POL manually?", a: "Only if you hold ERC-20 MATIC on Ethereum or a bridged version elsewhere. If you hold the native token on Polygon PoS, your balance was renamed to POL automatically; no transaction is required." },
      { q: "What is the MATIC to POL exchange rate?", a: "One to one. Each MATIC migrates to one POL through the official migration contract. A DEX swap is a market trade at the prevailing price, not the migration." },
      { q: "Why does my wallet still show MATIC on Polygon?", a: "The wallet's asset list has not updated the native ticker. The on-chain native balance is now POL and pays gas. Update the wallet or add POL manually; the funds are not missing." },
      { q: "Is POL used for gas on all Polygon chains?", a: "On Polygon PoS, yes: POL is the native gas and staking token. Polygon zkEVM uses ETH for gas. Check which network the wallet is connected to before buying a gas token." },
      { q: "Can I still use old MATIC on Ethereum?", a: "The old MATIC contract still exists and trades, but new utility and exchange support are for POL. If you want the current token, migrate through the official portal, keeping in mind Ethereum gas costs on small balances." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a token moves between Ethereum and Polygon and why a bridged asset is not the native one." },
      { h: "/glossary/token-decimals.html", t: "Token decimals and amounts", d: "Why a renamed token can look like the wrong amount until the decimals and contract are checked." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "ETH on Base not showing", d: "The same 'which chain is my token on' problem on another L2." },
      { h: "/glossary/token-approval.html", t: "Token approvals, defined", d: "What a migration contract approval can do and how to revoke one you no longer need." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "crypto-optimism-withdrawal-7-days",
    group: "crypto",
    date: "2026-12-20",
    tag: "Optimism · bridge",
    question: "Why does an Optimism withdrawal to Ethereum take 7 days?",
    shortQ: "OP Stack withdrawals wait through the fault-proof challenge window before they can be finalized",
    title: "Optimism Withdrawal 7-Day Challenge Period Explained | AutoCat",
    desc: "Withdrawing from Optimism to Ethereum needs a prove step and a seven-day challenge window before finalizing. Base and other OP Stack chains follow the same rule.",
    keywords: "optimism withdrawal 7 days, op stack withdrawal, optimism bridge finalize, proveWithdrawalTransaction, finalizeWithdrawalTransaction, l2 to l1 bridge wait, optimism challenge period, base withdrawal 7 days",
    lede: "An Optimism withdrawal from the L2 to Ethereum is not a simple transfer: the L2 tells the L1, and the L1 waits a week before believing it. The design is the safe rollup's assurance that an L2 state root is correct — if no one disputes it for seven days, a withdrawal can be finalized. A withdrawal that seems stuck is usually waiting in the middle of this three-step process.",
    short: [
      { b: "Three steps, not one.", t: "A withdrawal is sent on Optimism, then proved on Ethereum against an output root, then finalized after the challenge period." },
      { b: "The window is seven days.", t: "The fault-proof challenge period on OP Stack chains is seven days, measured in L1 time from the output root that covers the withdrawal." },
      { b: "You must finalize yourself.", t: "The prove and finalize transactions are permissionless; the bridge or any script can send them, but a withdrawal is not paid until one is sent." }
    ],
    blocks: [
      {
        h: "The lifecycle of an OP Stack withdrawal",
        p: [
          "First, the user calls the L2StandardBridge's withdraw instruction on Optimism (or Base or another OP Stack chain). The L2 burns or locks the tokens and emits a message. Second, after the L2 output root containing that message is posted to Ethereum and the fault-proof game for that output resolves, anyone can call <code>proveWithdrawalTransaction</code> on the L1 OptimismPortal. The portal records the proof and starts the challenge timer. Third, after the seven-day challenge period, anyone can call <code>finalizeWithdrawalTransaction</code>, which releases the funds on Ethereum to the recipient.",
          "The first wait — for the output root and proof — is usually a few hours to a day depending on the chain's output cadence and the challenge game. The second wait is the fixed seven-day period. If no one calls finalize, the funds remain in the portal and are claimable by any address the user chooses (the proof includes the recipient and the calldata), so the user can ask a friend or a script to finalize without being the original sender."
        ],
        code: {
          lines: [
            "// after the prove step, read the withdrawal's proven timestamp on the portal",
            "const proven = await portal.provenWithdrawals(hashedWithdrawal);",
            "// proven.timestamp is when the challenge window started",
            "",
            "// the challenge period in seconds",
            "const delay = Number(await portal.proofMaturityDelaySeconds()); // 604800 = 7 days",
            "",
            "// finalize once now >= timestamp + delay",
            "await portal.finalizeWithdrawalTransaction(withdrawal, { gasLimit: 300_000 });"
          ]
        },
        note: "The contract call names are from the Optimism contracts; Base, OP Mainnet and other OP Stack chains use the same OptimismPortal design with their own portal addresses."
      },
      {
        h: "Why people think it is stuck",
        table: {
          head: ["Stage", "Where the funds are", "Who has to act"],
          rows: [
            ["Withdrawal sent on L2", "Locked in the L2 bridge", "Wait for the output root to be posted"],
            ["Output root posted, not proved", "Still on L2, claimable on L1", "Send the prove transaction (bridge UI or script)"],
            ["Proved, challenge window running", "In the OptimismPortal on L1", "Wait 7 days from the proven timestamp"],
            ["Window passed, not finalized", "In the OptimismPortal, ready", "Send finalize; anyone can, to the recipient"],
            ["Finalized", "In the recipient's Ethereum address", "Done"]
          ]
        }
      },
      {
        h: "Faster alternatives and their trade-offs",
        p: [
          "Third-party bridges on Optimism can offer a fast exit by fronting liquidity on Ethereum and taking the withdrawal claim themselves once it matures. They charge a fee and carry smart-contract and counterparty risk. A centralized exchange withdrawal works the same way: the exchange credits you on Ethereum from its own liquidity and claims the L2 withdrawal in the background. Neither removes the seven-day period from the protocol; they lend against it.",
          "Sending assets from Optimism to Ethereum through a different route that is not the canonical bridge may avoid the wait only because it uses a third party. A bridge that promises instant canonical withdrawals with no fee should be treated with suspicion; it is either subsidizing the wait or not really using the canonical portal."
        ],
        warn: "A withdrawal transaction on Optimism is not proof the Ethereum side is done. A common mistake is to see the L2 transaction confirmed and assume ETH should have arrived; the prove and finalize steps still have to happen."
      },
      {
        h: "Base and other OP Stack chains",
        p: [
          "Base, OP Mainnet, Unichain, Ink and other OP Stack chains each have their own L1 portal and bridge contract on Ethereum. The withdrawal flow is the same, the challenge period is the same seven days, and the finalize transaction is sent to that chain's portal. An Optimism bridge UI does not finalize a Base withdrawal. Check the chain's official bridge documentation for the portal address before sending a transaction.",
          "The output root posting cadence and fault-proof games differ by chain and have been upgraded over time. The seven-day delay is a security parameter that can only be changed by governance; do not expect a workaround from the official bridge."
        ]
      }
    ],
    faq: [
      { q: "Is the Optimism withdrawal delay always exactly 7 days?", a: "The challenge period is set to seven days in the portal's proof maturity delay. The total time also includes waiting for the output root covering your withdrawal to be posted and proved, so it can be slightly longer, never shorter through the canonical bridge." },
      { q: "Can someone else finalize my Optimism withdrawal?", a: "Yes. The finalize instruction is permissionless and pays the recipient named in the withdrawal. A relayer, the bridge UI or a friend can send it; you do not need the original signing key to complete it." },
      { q: "Why is my Base withdrawal taking 7 days too?", a: "Base is an OP Stack rollup, so it uses the same seven-day challenge period and prove/finalize portal design as Optimism. The delay is a property of the architecture, not a Base-specific bug." },
      { q: "Do I need ETH on Ethereum to finalize?", a: "Yes, the finalize transaction is sent on Ethereum and pays Ethereum gas. The portal does not cover that fee; without a little ETH in the recipient or a relayer, the finalize waits." },
      { q: "Is there a way to withdraw from Optimism instantly?", a: "Only through a third party — a fast bridge that lends you liquidity for a fee, or a centralized exchange that credits you from its own funds and claims the withdrawal itself. The protocol's canonical exit always waits the challenge period." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "Canonical rollup bridges, challenge periods and why the return trip is slower than the deposit." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum's 7-day withdrawal", d: "The same wait on a different rollup architecture, with its own prove and finalize steps." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "ETH on Base not showing", d: "Base, another OP Stack chain: how deposits and withdrawals reach the L2 and come back." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity and bridge risk", d: "Why a fast bridge's liquidity and contract risk are part of the fee you pay for skipping the wait." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "crypto-usdc-erc20-vs-native-bridge",
    group: "crypto",
    date: "2026-12-20",
    tag: "USDC · stablecoins",
    question: "What is the difference between native USDC and bridged USDC.e, and why does my USDC address differ?",
    shortQ: "Native USDC is issued by Circle on that chain; USDC.e is bridged from Ethereum and has a different contract address",
    title: "Native USDC vs Bridged USDC.e: Why Addresses Differ | AutoCat",
    desc: "The same ticker can be native Circle-issued USDC or a bridged USDC.e at another address. Mixing them up sends funds to a token contract you did not mean.",
    keywords: "usdc.e vs usdc, native usdc bridged usdc, usdc contract address different chain, usdc.e arbitrum, usdc.e base, circle usdc, bridged usdc risk, usdc wrong token address",
    lede: "USDC is issued by Circle, and Circle now issues it natively on many chains: the token is minted and redeemed by Circle on that chain. Before native USDC launched there, a bridged version called USDC.e was common: Ethereum USDC locked in a bridge and minted as a wrapped asset elsewhere. Both show the ticker USDC in wallets, but they are different contracts with different issuers and different redemption paths.",
    short: [
      { b: "Native USDC is Circle's.", t: "Circle mints native USDC directly on a chain and redeems it there; the contract is the chain's official USDC address." },
      { b: "USDC.e is a bridge wrapper.", t: "USDC.e is USDC bridged from Ethereum through the chain's canonical bridge. It is backed by locked Ethereum USDC, not by Circle on that chain." },
      { b: "Symbols are not identities.", t: "Wallets display the symbol from the contract, so two tokens can both say USDC. The contract address is the only identifier that matters." }
    ],
    blocks: [
      {
        h: "How to tell them apart",
        p: [
          "The contract address is the reliable identifier. On Arbitrum, native USDC is at 0xaf88d065e77c8cC2239327C5EDb3A432268e5831 and bridged USDC.e is at 0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8. On Base, native USDC is at 0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913 and bridged USDC.e is at 0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA. Both are 6 decimals. A wallet or dApp that swaps on one address and sends to another produces a balance in a token you did not intend.",
          "Circle's official documentation lists the native USDC address per chain. The bridge's documentation lists USDC.e. If a token list shows two entries both named USD Coin, tap each and compare the contract to the official list before you trade or send."
        ],
        table: {
          head: ["Chain", "Native USDC (Circle)", "Bridged USDC.e"],
          rows: [
            ["Arbitrum One", "0xaf88d065e77c8cC2239327C5EDb3A432268e5831", "0xFF970A61A04b1cA14834A43f5dE4533eBDDB5CC8"],
            ["Base", "0x833589fCD6eDb6E08f4c7C32D4f71b54bdA02913", "0xd9aAEc86B65D86f6A7B5B1b0c42FFA531710b6CA"],
            ["Optimism", "0x0b2C639c533813f4Aa9D7837CAf62653d097Ff85", "0x7F5c764cBc14f9669B88837ca1490cCa17c31607"],
            ["Polygon PoS", "0x3c499c542cEF5E3811e1192ce70d8cC03d5c3359", "0x2791Bca1f2de4661ED88A30C99A7a9449Aa84174"]
          ]
        },
        note: "Addresses are network-specific. A USDC address for one chain sent to another chain is not the same token there and can be lost."
      },
      {
        h: "Why the two behave differently",
        ul: [
          "<b>Redemption.</b> Native USDC can be redeemed with Circle on the chain it is issued on. USDC.e is redeemed by unwinding the bridge back to Ethereum USDC, which depends on the bridge's exit rules and delays.",
          "<b>Liquidity.</b> Pools and lending markets may support one or both. A pool that lists USDC could be either contract; check which, because the price is close but the exit path differs.",
          "<b>Bridge risk.</b> USDC.e assumes the canonical bridge and the locked Ethereum USDC are sound. Native USDC assumes Circle's mint and reserve. Both are widely used, but the risks are different.",
          "<b>Migration.</b> Many chains have a migration from USDC.e to native USDC through a swap or a bridge conversion. The conversion is a trade between two tokens, not a rename."
        ]
      },
      {
        h: "I sent or swapped to the wrong USDC",
        p: [
          "If you received USDC.e when you meant native USDC, you still hold a USDC-pegged token. Sell or swap it in a pool that trades that exact contract for native USDC, usually at near one to one with a small fee. Check the route's contract before confirming. If you sent native USDC to an address that expects USDC.e, the token arrived at the address but the receiving protocol may not count it; contact the protocol's support with the transaction hash and do not send more.",
          "A token that merely calls itself USDC but has an address not on Circle's or the bridge's official list is a fake. Anyone can deploy an ERC-20 named USDC. Sending funds to a fake token contract is not recoverable, and swapping it is a sale to a zero-liquidity token."
        ],
        warn: "Never bridge USDC by sending it to a bridge contract address found in a chat or a screenshot. Use the bridge's official interface, which builds the correct contract call for the chain and token."
      },
      {
        h: "Reading a USDC balance in code",
        p: [
          "A contract call to <code>balanceOf</code> takes the token address as part of the call target. Two contracts can return two different balances of “USDC” for the same wallet. In a script, name the token constant with its chain and address rather than the symbol, and check <code>decimals()</code> (6 for both USDC versions) before formatting amounts.",
          "When a deposit to a central exchange does not appear, the exchange may have credited only the native contract it supports. Check the deposit page's supported contract address; sending USDC.e to a deposit address that only credits native USDC requires the exchange's manual recovery process."
        ]
      }
    ],
    faq: [
      { q: "Is USDC.e worth the same as USDC?", a: "It is designed to trade at one dollar and tracks USDC closely because it is backed by bridged USDC on Ethereum. It is still a separate token with a bridge exit path, so its liquidity and redemption route are not identical to native USDC." },
      { q: "How do I know which USDC I have?", a: "Look at the token contract address in the wallet, not the symbol. Compare it with Circle's official native USDC address list for that chain and the bridge's USDC.e address." },
      { q: "Why does my wallet show two USDC tokens?", a: "Because both contracts are present and the wallet lists both by symbol. Their addresses differ. Hide or rename the one you do not use so you do not pick it by mistake in a send form." },
      { q: "Can I convert USDC.e to native USDC?", a: "Yes, through a swap or the chain's official migration route. It is a token trade: you send USDC.e and receive native USDC at the current rate, paying pool fees and gas." },
      { q: "Is native USDC safer than bridged USDC?", a: "The risks differ rather than one being risk-free. Native USDC depends on Circle's reserves and redemption; USDC.e depends on the canonical bridge and locked Ethereum USDC. Use the one your protocol and exchange actually support." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Bridged assets and canonical bridges", d: "How a locked asset on Ethereum becomes a wrapped token on another chain." },
      { h: "/glossary/token-decimals.html", t: "Token decimals", d: "Both USDC versions use 6 decimals; why the symbol and decimals alone cannot identify a token." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "ETH and tokens on Base", d: "The chain-id and address checks that tell you which network a balance belongs to." },
      { h: "/glossary/token-approval.html", t: "Approvals and token contracts", d: "Why the contract address in an approval is what you are trusting." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "crypto-approve-unlimited-token-allowance-revoke",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · approvals",
    question: "Should I revoke unlimited token approvals, and how do I do it?",
    shortQ: "An unlimited approval lets a spender move that token forever; revoke it to zero when the dApp no longer needs it",
    title: "Revoke Unlimited Token Approvals: How and Why | AutoCat",
    desc: "ERC-20 approve sets a spender allowance, and many dApps ask for the maximum. Revoking sets it back to zero with an on-chain transaction, not by deleting the app.",
    keywords: "revoke unlimited token approval, token allowance revoke, approve max uint256, revoke.cash, erc20 approve 0, metamask revoke approval, permit2 revoke, wallet drainer approval, token approval danger",
    lede: "Before a smart contract can move your ERC-20 tokens, you have to approve it: an on-chain allowance from your address to the spender. Many interfaces ask for the maximum (2^256 − 1) so they never have to ask again. That allowance has no expiry and applies to every token you approved. Revoking means sending a new transaction that sets the allowance to zero — deleting the dApp or disconnecting your wallet does nothing to the chain.",
    short: [
      { b: "An approval is a standing permission.", t: "Allowance is stored in the token contract as <code>allowance[owner][spender]</code>. A spender can transfer up to that amount until you change it." },
      { b: "Unlimited means the whole balance.", t: "An approval of 2^256 − 1 remains valid for any future deposit of that token, not only the balance you had when you approved." },
      { b: "Revoking is a transaction.", t: "Call <code>approve(spender, 0)</code> on the token contract from the owning wallet; it costs gas and cannot be undone by the dApp." }
    ],
    blocks: [
      {
        h: "What an approval actually grants",
        p: [
          "The ERC-20 standard has <code>approve(spender, amount)</code> and <code>transferFrom(from, to, amount)</code>. A DEX router, a lending market or a bridge needs the allowance to pull tokens from your wallet during a trade or deposit. The token contract enforces the cap: a compromised spender cannot take more than the allowance, and cannot take tokens from a wallet that never approved it.",
          "An unlimited approval is a convenience so the user does not have to approve every trade. Its risk is that the same allowance stays valid indefinitely, including after the dApp is abandoned or its contract is exploited, and for any new tokens of that currency you receive later. A bounded approval (approve the exact amount for one trade) limits the loss if the spender is compromised."
        ],
        code: {
          lines: [
            "// read the current allowance: owner, spender",
            "const token = new Contract(TOKEN_ADDRESS, ERC20_ABI, provider);",
            "const allowance = await token.allowance(owner, spender);",
            "",
            "// revoke by setting it to zero (from the owner's wallet)",
            "await token.connect(signer).approve(spender, 0n);",
            "",
            "// Permit2 approvals live in the Permit2 contract, not in each token:",
            "// call Permit2.approve(token, spender, 0, 0) or Permit2.lockdown(spender)"
          ]
        }
      },
      {
        h: "Where approvals hide",
        table: {
          head: ["Approval type", "Where it is stored", "How to revoke"],
          rows: [
            ["Classic ERC-20 approval", "Each token contract's allowance map", "approve(spender, 0) on that token"],
            ["Permit2 allowance", "The Permit2 contract", "Permit2.approve(token, spender, 0, 0) or lockdown"],
            ["ERC-721 / ERC-1155 approval", "NFT contract, per token or operator", "setApprovalForAll(operator, false) or approve(0)"],
            ["ERC-20 Permit signature", "Not stored until used; a signed off-chain permit", "Cannot be revoked, but expires and is bound to the spender and amount"],
            ["Smart-account session key", "The smart account's module", "Revoke the session in the account's settings"]
          ]
        },
        note: "Disconnecting a wallet from a site only clears the site's access to your address; it does not change any on-chain allowance."
      },
      {
        h: "How to revoke safely",
        ol: [
          "List approvals from the owning wallet's address on a reputable approval checker or the block explorer's token-approvals tool. Read the spender address and amount.",
          "Confirm the spender is a contract you recognise. A single contract can be the router for many dApps; do not revoke a spender you are actively using without understanding which route depends on it.",
          "Send a revoke transaction for each approval you no longer need, starting with unknown spenders and unlimited approvals. Each is a separate gas fee on that chain.",
          "For NFT operators, use <code>setApprovalForAll(operator, false)</code>; for Permit2, use its own revoke function so the allowance does not stay live in Permit2."
        ],
        warn: "A transaction asking you to approve an unknown spender with an unlimited amount is the most common drainer step. Read the spender on the approval prompt; if it is not the protocol you are using, reject it. Never sign an approval on a site reached from a direct message."
      },
      {
        h: "Bounded approvals and gas trade-offs",
        p: [
          "Approving the exact amount of a trade costs an extra approval transaction every time the amount changes, and on Ethereum that can cost more than the saving. Interfaces therefore default to unlimited for active traders. A middle ground is to keep unlimited approvals only for the routers you use weekly and revoke everything else, or to use a wallet that supports approval limits and spending caps.",
          "Revoking an approval costs gas on the chain where it lives. On Ethereum mainnet a revoke can cost a few dollars; on an L2 it is cents. Approvals on a chain you no longer use still exist on that chain and should be revoked there, not on mainnet.",
          "A wallet compromise is different from an approval risk: if someone has your seed phrase, they can approve whatever they want from your address. Revoking slows a compromised spender who only has an allowance, but it does not recover a stolen key. Move remaining funds to a fresh wallet and stop using the compromised one."
        ]
      }
    ],
    faq: [
      { q: "Does disconnecting my wallet from a dApp revoke its approval?", a: "No. Disconnecting only stops the site from reading your address through the wallet. The allowance is stored on-chain in the token contract and stays until a transaction sets it to zero." },
      { q: "Do I need to revoke approvals for tokens I no longer hold?", a: "If the balance is zero, the immediate risk is lower, but the allowance still applies to any new balance of that token you receive later. Revoking is cheap on an L2 and worth it for unknown spenders." },
      { q: "Is revoking an approval dangerous?", a: "No, as long as you send the transaction to the official token contract from your own wallet. It only reduces the spender's allowance to zero. A site that offers to 'revoke' by asking you to sign a transfer or enter a seed phrase is a scam." },
      { q: "What is Permit2 and why does it need a separate revoke?", a: "Permit2 is a Uniswap contract that holds token approvals itself and lets dApps use signatures for individual transfers. A revoke on the token contract sets the allowance to Permit2 to zero; the per-spender approvals inside Permit2 are stored in Permit2 and need its own approve or lockdown call." },
      { q: "How much does it cost to revoke an approval?", a: "One transaction on the chain where the approval lives: gas at that chain's current price. On Ethereum mainnet it can be a few dollars at busy times; on Arbitrum, Base or Polygon it is usually cents. Each approval is a separate transaction." }
    ],
    links: [
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "What approve and allowance do, bounded against unlimited, and how a spender uses transferFrom." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning and approval tricks", d: "The lookalike-address scam that ends with an approval request from an unknown spender." },
      { h: "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", t: "ERC-20 transferFrom exceeds allowance", d: "The error a contract returns when its approval is too small or revoked." },
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Permit2 signature errors", d: "How Permit2 approvals and signatures differ from a classic approve transaction." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "crypto-hardware-wallet-contract-data-disabled",
    group: "crypto",
    date: "2026-12-20",
    tag: "Hardware wallets",
    question: "Why does my hardware wallet say contract data or blind signing is disabled?",
    shortQ: "The Ethereum app keeps clear-signing and blind-signing switches off until you enable them on the device",
    title: "Ledger “Contract Data” or Blind Signing Disabled Fix | AutoCat",
    desc: "Ledger and Trezor refuse transactions whose contract data they cannot decode until blind signing is enabled on the device. Here is the setting and its security cost.",
    keywords: "ledger contract data disabled, blind signing ledger, ledger ethereum app settings, hardware wallet contract data, ledger transaction failed blind signing, trezor contract data, ledger clear signing, ledger sign transaction error",
    lede: "A hardware wallet shows you what a transaction does before you approve it. For a contract call, the device decodes the function name and arguments from the contract's ABI; for a new or complex contract it may not have the decoding rules. The Ethereum app's security settings decide whether it will sign a transaction it cannot display clearly. When that setting is off, the device refuses the signing request with a message about contract data or blind signing.",
    short: [
      { b: "The setting is on the device.", t: "On Ledger the Ethereum app has Blind signing and Debug data switches; older firmware called the same idea Contract data. Trezor has its own contract-data and blind-signing prompts." },
      { b: "Clear signing is safer.", t: "With clear signing the device decodes what you are approving. Blind signing signs bytes the device cannot fully display, which is why it is off by default." },
      { b: "Turn it on only for the trade.", t: "Enable blind signing for a specific transaction, approve it on the device, then switch it off again when you are done." }
    ],
    blocks: [
      {
        h: "Where the setting lives",
        p: [
          "On a Ledger device, open the Ethereum app on the device itself. The app's settings menu has Blind signing (and Debug data, used for some smart-contract development). Enabling Blind signing allows the device to sign contract calls it cannot decode fully. In Ledger Live, some flows also offer to enable it for you before a transaction; in a browser wallet connected to the Ledger (MetaMask or Rabby), the same device setting applies because the signing happens on the device.",
          "On a Trezor device, the Ethereum settings include Contract data (whether the device will accept contract calls) and the signing prompt shows the data as hex if it cannot decode it. Trezor Model T and Safe 3 have a touchscreen and different menu names; the principle is the same: a security switch the user must opt into for contract interactions."
        ],
        code: {
          lines: [
            "// the pattern is not a code fix; it is a device setting:",
            "// Ledger: unlock device -> open Ethereum app -> Settings -> Blind signing: Enabled",
            "//         (older firmware: Settings -> Contract data: Allowed)",
            "// Trezor: Settings -> Ethereum -> Contract data / Blind signing",
            "",
            "// after the transaction, turn it back off:",
            "// Ledger: Ethereum app -> Settings -> Blind signing: Disabled"
          ]
        }
      },
      {
        h: "Why the device refuses",
        table: {
          head: ["Message", "Device", "What it means"],
          rows: [
            ["Blind signing is disabled", "Ledger Ethereum app", "A contract call cannot be fully decoded; enable Blind signing for this transaction"],
            ["Contract data disabled", "Older Ledger / Trezor", "The device is set not to accept contract calls"],
            ["Transaction data not recognized", "Ledger / Trezor", "The contract and function are not in the device's plugin list; blind signing is the fallback"],
            ["Fee too high or wrong chain", "Ledger", "The device rejects a chain id or fee it does not recognize; check the app network settings"],
            ["App not open", "Ledger", "Open the Ethereum app before the wallet asks to sign"]
          ]
        },
        note: "A plain ETH transfer does not need blind signing. The prompt appears on contract interactions such as swaps, approvals, bridges and staking."
      },
      {
        h: "The security trade-off",
        p: [
          "Blind signing means the device signs transaction data it cannot show you in decoded form. You are trusting the screen of the computer or the dApp's description rather than the hardware wallet's own decoding. A malicious contract call with blind signing enabled can look like a harmless swap on your screen while granting an approval or transferring a different token.",
          "The safer alternative is clear signing: the device decodes the contract call from a plugin or a signed metadata registry, and shows the function, amount and recipient. Coverage grows as vendors add plugins for common protocols, but new or niche contracts may not be supported yet. If the device cannot decode a transaction, read the call data on the computer before enabling blind signing."
        ],
        warn: "Never leave blind signing enabled permanently. A drainer only needs one signed transaction; turning the setting on just before a transaction you initiated and off right after shrinks the window."
      },
      {
        h: "When it is not the setting",
        ul: [
          "<b>Wrong app or network.</b> The Ethereum app handles Ethereum, optimism, Arbitrum and other EVM chains; some chains need a separate app or the app's settings. A mismatch shows as an unrecognized chain or a signing refusal.",
          "<b>Blind signing on Ledger Live only.</b> If you use Ledger Live's own swap, the setting is still the device's; the app may prompt to enable it.",
          "<b>Firmware out of date.</b> An old Ethereum app may not support a newer transaction type (EIP-1559, EIP-2930) or chain. Update Ledger Live and the device firmware.",
          "<b>Computer wallet not connected.</b> The hardware wallet connected to MetaMask or Rabby still signs on the device; if the device prompts for a connection, the browser extension's transport may be the issue."
        ]
      }
    ],
    faq: [
      { q: "Is blind signing the same as contract data?", a: "In Ledger's current Ethereum app the setting is named Blind signing; older firmware used Contract data. Trezor uses Contract data. They all govern whether the device will accept a contract call it cannot fully decode." },
      { q: "Do I need blind signing for a plain ETH transfer?", a: "No. A simple transfer has no contract call data and the device can display the address and amount without blind signing. The prompt appears for swaps, approvals and other contract interactions." },
      { q: "How do I turn on blind signing on Ledger?", a: "Unlock the device, open the Ethereum app, go to Settings and enable Blind signing. Some Ethereum app builds also list Debug data; leave that off unless you are a developer. Turn Blind signing off again after the transaction." },
      { q: "Is blind signing safe?", a: "It is safe enough for a transaction you initiated and have verified on the computer, but it removes the hardware wallet's own display as a check. Enable it only for the transaction and disable it right after." },
      { q: "Why does my Trezor refuse a contract call?", a: "Trezor's Contract data setting is off, or the device cannot decode the call and is asking for blind-signing confirmation. Check the Ethereum settings on the device and the prompt on its screen." }
    ],
    links: [
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What it means for a hardware wallet to sign data it cannot decode, and when it is required." },
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing on Solana", d: "The same switch on the Solana app, with the steps for enabling and disabling it." },
      { h: "/qa/crypto-ledger-live-synchronization-error.html", t: "Ledger Live synchronization error", d: "When the device and the app disagree on accounts or chain, before any signing happens." },
      { h: "/glossary/token-approval.html", t: "Token approvals, defined", d: "The contract call most often hidden behind blind signing, and how to see what it grants." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "crypto-okx-withdrawal-suspended-maintenance",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exchanges · OKX",
    question: "Why is my OKX withdrawal suspended for maintenance or network congestion?",
    shortQ: "OKX disables withdrawals for a chain while its wallet or a node is being maintained, and no customer action speeds it up",
    title: "OKX Withdrawal Suspended: Maintenance vs Network | AutoCat",
    desc: "OKX pauses withdrawals per network for wallet maintenance or when congestion makes transfers fail. The assets stay in your account until the network resumes.",
    keywords: "okx withdrawal suspended, okx maintenance withdrawal, okx network maintenance, okx withdrawal unavailable, okx congestion, okx wallet maintenance, okx withdrawal pending, okx can't withdraw",
    lede: "A withdrawal on OKX can be unavailable for two different reasons: scheduled or emergency maintenance of OKX's own wallet and node infrastructure for that network, or congestion on the network itself. In both cases the exchange has paused the withdrawal route and the balance stays in your account. Checking which one it is tells you whether to wait, choose another network, or split the withdrawal.",
    short: [
      { b: "Maintenance is exchange-side.", t: "OKX's deposit and withdrawal status page names the coin and network as suspended; the chain may be healthy while OKX upgrades its wallet or node." },
      { b: "Congestion is chain-side.", t: "The network is up but slow or expensive; OKX may pause or delay withdrawals until fees and confirmations are reliable." },
      { b: "Your balance stays credited.", t: "A suspended route does not remove the asset from your account; it cannot be withdrawn on that network until OKX re-enables it." }
    ],
    blocks: [
      {
        h: "How to tell which one it is",
        p: [
          "OKX publishes a status page and a per-coin deposit/withdrawal availability list that shows each network as normal, suspended or maintenance with a reason. The withdrawal form also shows a red note when a network is unavailable. If the chain explorer is producing blocks and the native fee is normal, a suspension that lasts hours is usually exchange-side maintenance. If the chain itself is stalled or fees spiked, it is network congestion.",
          "A third case is the destination: OKX may block a withdrawal to an address that is not whitelisted or that fails the exchange's address checks, and the message can mention risk control rather than maintenance. Read the exact notice in the withdrawal form before assuming the network is down."
        ],
        table: {
          head: ["Notice", "Usual cause", "What helps"],
          rows: [
            ["Network maintenance", "OKX upgrading its wallet, node or contract", "Wait for the status page to return to normal"],
            ["Congestion / high fee", "Chain busy or fee spike", "Wait or use a different supported network for the same asset"],
            ["Withdrawal suspended temporarily", "Risk-control review or liquidity", "Check account notifications; contact official support"],
            ["Address not whitelisted", "Destination not on the whitelist or label missing", "Add the address through security settings first"],
            ["Travel-rule information required", "Beneficiary or self-wallet declaration missing", "Complete the form in the withdrawal flow"]
          ]
        },
        note: "OKX sometimes opens an alternative network for the same coin (for example USDT on Tron, Ethereum, Solana or an L2). Choosing a different network is only safe if the destination supports it; a wrong network is not reversible."
      },
      {
        h: "While a withdrawal is suspended",
        ul: [
          "<b>Do not cancel and resend repeatedly.</b> A pending withdrawal on a suspended network can be cancelled by OKX and returned, but multiple attempts can lock the account's withdrawal function for review.",
          "<b>Do not move the asset mid-withdrawal.</b> Trading or converting the asset while a withdrawal is pending can fail or produce a negative balance in one currency.",
          "<b>Check the destination's network support.</b> If the destination exchange or wallet accepts USDT on another chain, a different route might work once you confirm the exact network and address.",
          "<b>Keep the transaction id.</b> If OKX cancels the withdrawal, the return to your account should appear in the withdrawal history; the id is what support needs."
        ]
      },
      {
        h: "Support and scams",
        p: [
          "OKX support only contacts customers through the app's official support chat and the email address registered on the account. A direct message on Telegram, X or a search-ad phone number claiming to be OKX support is a scam. No support agent needs your password, 2FA codes, seed phrase or a remote screen session, and none can 'prioritize' a withdrawal by you sending a fee.",
          "If a withdrawal shows completed on OKX but the destination has not credited it, check the transaction hash on the chain explorer first. If it is confirmed on-chain, the destination needs the hash; if OKX shows no hash, the withdrawal is still queued. Keep the OKX withdrawal id and open a ticket from the app so the chat is recorded on the account."
        ],
        warn: "A suspended network can last minutes or days depending on the maintenance. Do not borrow against assets you cannot move, and do not send a test withdrawal on a different network without confirming the destination address supports it."
      }
    ],
    faq: [
      { q: "Is my money safe when OKX suspends withdrawals?", a: "A suspension pauses the withdrawal route for that network; the balance stays in your OKX account. It is not a loss. The exception is an account-level risk-control hold, which appears separately in the account notifications and requires support." },
      { q: "How long does OKX wallet maintenance take?", a: "It varies with the upgrade. Some maintenance windows are announced at a few hours; emergency maintenance can run longer. The OKX status page and the coin's withdrawal availability list are the current source." },
      { q: "Can I withdraw the same coin on a different network?", a: "Only if OKX lists another network for that coin and the destination supports it. A different network means a different token contract and address format; sending to the wrong one can lose the funds." },
      { q: "Why does OKX say congestion?", a: "The network is slow or fees are high enough that the exchange's withdrawal transactions may fail or be delayed. OKX pauses the route until it can send reliably. Waiting or choosing another network is the usual answer." },
      { q: "Who do I contact if OKX support messages me on Telegram?", a: "No legitimate OKX support will message you first on Telegram. Use only the support chat inside the OKX app or the official website. Report and block any account that asks for codes, a seed phrase or a payment." }
    ],
    links: [
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance withdrawal network congestion", d: "The same exchange-side pause at another venue, with the congestion explanation." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Deposit below an exchange minimum", d: "What happens when a small test deposit is not credited and how support handles it." },
      { h: "/glossary/cross-chain-bridge.html", t: "Moving assets between networks", d: "Why a coin on one network is not the same address on another and how to choose a route." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "Missing memo at a Korean exchange", d: "The destination-side requirement that blocks a deposit even when the network is healthy." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "crypto-bybit-2fa-lost-reset",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exchanges · Bybit",
    question: "How do I reset Bybit 2FA if I lost my authenticator or phone?",
    shortQ: "Bybit resets 2FA only through its official identity-verification recovery flow and freezes withdrawals during the review",
    title: "Bybit 2FA Lost: How to Reset and What to Expect | AutoCat",
    desc: "If you lose Google Authenticator or your phone, Bybit's account recovery requires identity verification and a security hold. There is no shortcut and support will not ask for codes.",
    keywords: "bybit 2fa lost, bybit reset 2fa, bybit google authenticator lost, bybit lost phone, bybit 2fa reset process, bybit account recovery, bybit security verification, bybit withdrawal frozen after 2fa reset",
    lede: "Two-factor authentication on Bybit is tied to an authenticator app (or SMS) that you hold. If the device is lost, the account's security model assumes someone else may now have the code, so resetting 2FA requires proving you are the account owner through Bybit's official recovery process. That process includes identity verification and a temporary withdrawal hold.",
    short: [
      { b: "Use the official reset flow.", t: "Log in from a trusted device and choose “2FA unavailable” or contact support through the app; Bybit sends a reset case to identity verification." },
      { b: "Expect a security hold.", t: "After 2FA is reset, withdrawals are commonly paused for 24 hours to a few days while the account is protected." },
      { b: "No one can bypass it.", t: "Support will never ask for the 6-digit code, password or a payment to speed up a reset; anyone who does is a scammer." }
    ],
    blocks: [
      {
        h: "The recovery flow",
        p: [
          "Open Bybit's login page on a device you trust and use the “forgot password” or “2FA unavailable” link. Bybit's account recovery requires the registered email or phone, the account password, and an identity-verification step — typically a government ID photo and a selfie or liveness check matching the KYC record. Depending on the account's risk level and history, Bybit may also ask for details only the owner knows: recent deposit amounts, the last withdrawal address or the device used.",
          "Once identity is confirmed, Bybit removes the old authenticator and lets you bind a new one. It will not simply email a new code, because email access alone may not prove ownership. The whole case runs in the account's official support ticket, not in chat messages."
        ],
        code: {
          lines: [
            "// what a reset does not require:",
            "//   - a Telegram or WhatsApp message from a \"Bybit agent\"",
            "//   - payment of a fee or a gas deposit",
            "//   - your seed phrase or a remote screen session",
            "",
            "// what to have ready:",
            "//   registered email and phone access",
            "//   KYC identity document matching the account name",
            "//   recent account activity details and the device usually used"
          ]
        }
      },
      {
        h: "What happens during the reset",
        table: {
          head: ["Stage", "What Bybit does", "What you see"],
          rows: [
            ["Reset request", "Creates a security case, emails the account", "A case number and a list of documents"],
            ["Identity verification", "Matches KYC and liveness", "Prompt to upload ID and selfie"],
            ["2FA removed", "Old authenticator unbound", "A notification on the account and by email"],
            ["New 2FA bound", "You scan a new QR code", "Confirmation that 2FA is active"],
            ["Withdrawal hold", "Payouts paused for a security period", "Withdrawals unavailable for 24 hours to a few days"]
          ]
        },
        note: "The hold after a reset is normal. Planning around it is better than trying to withdraw during it; the pause exists because a stolen account commonly resets 2FA to move funds."
      },
      {
        h: "Preventing the next lockout",
        ul: [
          "<b>Save the backup codes.</b> When binding an authenticator, Bybit shows a backup code or secret key; store it offline, not in the same phone.",
          "<b>Use more than one factor.</b> An authenticator app is stronger than SMS, but a second method or a hardware security key reduces the chance of being locked out.",
          "<b>Keep KYC current.</b> A mismatch between the account name and the identity document delays the verification.",
          "<b>Do not share screen or codes.</b> A screen-sharing session with someone claiming to help with 2FA gives them every code you type."
        ],
        warn: "If you receive an unexpected 2FA reset email or a withdrawal notification, change the password from a clean device and contact Bybit through the app immediately. An attacker who has your password may be the one requesting the reset."
      },
      {
        h: "Loss of an API key's 2FA is separate",
        p: [
          "Bybit API keys have their own permissions and optionally their own 2FA. If you lost the authenticator and only use the API for trading without withdrawals, the account-level reset above is still required for login and withdrawals; API keys that were created before the reset may continue to work until deleted. Review and delete old API keys under the account's API management page after recovery, and create new keys with withdrawal permission disabled unless they are needed.",
          "If the account is already compromised — someone changed the password, enabled their own 2FA or started a withdrawal — use Bybit's emergency account freeze option from the login or support page on a clean device. That locks the account before identity recovery continues."
        ]
      }
    ],
    faq: [
      { q: "How long does a Bybit 2FA reset take?", a: "It depends on how quickly the identity verification completes and the account's risk review. The reset itself can be same-day, but withdrawals are usually held for a security period of 24 hours to a few days afterward." },
      { q: "Can Bybit remove 2FA without identity verification?", a: "No. The reset is an account-security event; Bybit requires proof that the requester is the account owner, usually matching KYC. Email or phone access alone is not enough for many accounts." },
      { q: "Why are my withdrawals disabled after resetting 2FA?", a: "Bybit pauses withdrawals for a period after a security change because an account takeover often begins with a 2FA reset. The hold ends automatically; support cannot shorten it on request." },
      { q: "Will Bybit support ask for my 2FA code during recovery?", a: "No. Legitimate support never asks for a current 2FA code, password or seed phrase. They may ask you to confirm account details in the official ticket, but the code is yours alone." },
      { q: "Someone is impersonating Bybit on Telegram — what should I do?", a: "Block and report the account. Use only the support chat inside the Bybit app or the official website. Anyone asking for a fee, a deposit or screen sharing to restore access is a scammer." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Phishing and fake support schemes", d: "How impersonators target account holders and what legitimate support will never ask." },
      { h: "/qa/crypto-okx-withdrawal-suspended-maintenance.html", t: "OKX withdrawal suspensions", d: "The other exchange-side reason a withdrawal is blocked, with a different fix." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning", d: "The wallet-address trick used against exchange withdrawal histories." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "Another exchange-side security feature that delays a first withdrawal." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "crypto-upbit-travel-rule-deposit-blocked",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exchanges · Upbit",
    question: "Why is my deposit to Upbit blocked by the Travel Rule?",
    shortQ: "Korean exchanges only accept transfers from verified VASPs or travel-rule-compliant personal wallets",
    title: "Upbit Travel Rule Deposit Blocked: Why and How to Fix | AutoCat",
    desc: "Korea's Travel Rule makes Upbit accept deposits only from verified VASPs or a verified personal wallet. An unverified sender or missing beneficiary data blocks the credit.",
    keywords: "upbit travel rule, upbit deposit blocked, korea travel rule crypto, upbit personal wallet deposit, upbit code vasps, upbit deposit not credited, travel rule verification upbit, upbit external wallet",
    lede: "Since Korea implemented the FATF Travel Rule for virtual assets, domestic exchanges such as Upbit require sender and beneficiary information for transfers above the threshold. A deposit from another exchange is accepted only when the sending exchange is a verified VASP that shares that information through a system like CODE. A deposit from a personal wallet needs the wallet's ownership verified. If either side is missing, the deposit is held or returned.",
    short: [
      { b: "The sender must be a verified VASP.", t: "Deposits from another exchange are credited when that exchange is in Korea's verified VASP network and sends the required originator data." },
      { b: "Personal wallets need verification.", t: "To deposit from your own wallet, Upbit requires proof that the wallet belongs to you (address ownership verification) before or during the deposit." },
      { b: "Missing data is held or returned.", t: "A deposit with no travel-rule information is not credited; Upbit either returns it or holds it for a manual review." }
    ],
    blocks: [
      {
        h: "How the Travel Rule works at a Korean exchange",
        p: [
          "The Travel Rule requires a VASP (virtual asset service provider) to pass originator and beneficiary information with a transfer. Korea's rule applies to transfers of one million won or more (about the threshold; check the current rule) and the exchanges implemented it through the CODE system, a shared VASP network. When an exchange sends to Upbit, it must confirm the recipient exchange and transmit the sender's identity data. Upbit checks the sending VASP is on its verified list and that the destination is its own account.",
          "For a personal wallet, the sender is not a VASP. The exchange instead asks the user to prove ownership of the external address (often by sending a small challenge amount, a signature, or a verification flow in the app). Once the wallet is verified as belonging to the account holder, deposits from it can be credited under the personal-wallet rule, subject to limits. A wallet that has not been verified will have its deposit blocked or returned."
        ],
        code: {
          lines: [
            "// the data a VASP sends for a transfer (conceptually):",
            "//   originator: name, account/address, and depending on the rule, ID data",
            "//   beneficiary: name, deposit address, exchange identifier",
            "//   amount and asset",
            "",
            "// at Upbit, a deposit from an exchange not on the verified VASP list",
            "// has no way to deliver that data, so the deposit is not credited automatically."
          ]
        }
      },
      {
        h: "Why a deposit gets blocked",
        table: {
          head: ["Cause", "What happened", "Fix"],
          rows: [
            ["Sender exchange not a verified VASP", "The sending exchange does not transmit travel-rule data to Upbit", "Withdraw from a verified Korean VASP instead"],
            ["Personal wallet not verified", "Ownership proof was never completed for that address", "Complete the personal wallet verification in the Upbit app"],
            ["Wrong network or asset", "The deposit did not match Upbit's supported network", "Contact Upbit support with the txid; may be unrecoverable"],
            ["Beneficiary name mismatch", "The sender's name does not match the Upbit account", "Deposits must be from an account in the same name"],
            ["Amount under or over a limit", "Personal-wallet deposit limit exceeded", "Check the current limit in the app"]
          ]
        },
        note: "A deposit from a foreign exchange that is not on the verified list can be returned, sometimes with a fee deducted. Contact support with the transaction hash rather than resending."
      },
      {
        h: "Personal wallet verification",
        p: [
          "Upbit's app has an external-address registration or verification flow for personal wallets. You enter the address, and the exchange may ask you to send a small amount from that address or sign a message to prove control. Once verified, the address is linked to your account name and deposits from it can be credited. Each address is verified individually; a new wallet needs its own verification before its first deposit is credited.",
          "Verification does not change the travel-rule limit: transfers above the applicable limit or to an unverified address are still held. If a deposit arrives from an address that was not verified beforehand, the funds can be held while the verification completes; it is safer to verify first and send a small test amount."
        ]
      },
      {
        h: "If a deposit is already blocked",
        ol: [
          "Find the transaction hash in the sending wallet or exchange and check that the network, address and memo/tag are correct.",
          "Open a 1:1 inquiry in the Upbit app with the hash, amount, asset and the sending exchange or wallet name.",
          "If the sender is an exchange, ask that exchange for the travel-rule transfer confirmation; Upbit may need it to match the incoming transfer.",
          "If the sender is your personal wallet, complete the address ownership verification in the app so the review has something to match.",
          "Do not send a second deposit to 'unblock' the first; it does not speed up the review and adds another held transfer."
        ],
        warn: "Upbit's Travel Rule review is an exchange compliance process; no outside agent can skip it. A person on Telegram offering to release a blocked deposit for a fee is a scammer."
      }
    ],
    faq: [
      { q: "What is the Travel Rule in Korea?", a: "A FATF recommendation implemented by Korean VASPs: exchanges must collect and transmit sender and beneficiary information for virtual asset transfers. Upbit uses it to decide whether a deposit from another exchange or a personal wallet can be credited." },
      { q: "Can I deposit to Upbit from my own MetaMask wallet?", a: "Yes, if the wallet address is verified as yours through Upbit's external-address verification flow and the transfer follows the personal-wallet rules. An unverified address will have its deposit held or returned." },
      { q: "Why was my deposit from a foreign exchange blocked?", a: "If the sending exchange is not on Upbit's verified VASP list or does not transmit the travel-rule data, Upbit cannot match the transfer and does not credit it automatically. Withdraw from a verified Korean VASP or contact Upbit support with the txid." },
      { q: "Does Upbit return a blocked deposit?", a: "If the deposit cannot be credited under the rules, Upbit may return it to the sending address after a review, sometimes with a network fee deducted. The exact outcome depends on the case; the support inquiry shows the status." },
      { q: "Is there a minimum amount for the Travel Rule?", a: "Korea's rule applies above a threshold (historically one million won) and exchanges apply their own procedures around it. Check Upbit's current notice in the app for the exact limit and any changes." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit missing its memo", d: "The other deposit-side requirement that blocks credit even when the network transfer succeeds." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "The other Korean exchange's address registration flow before a withdrawal is allowed." },
      { h: "/glossary/cross-chain-bridge.html", t: "Choosing the right network for a transfer", d: "Why the network and address must both match the exchange's deposit page." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "What can be recovered when the asset itself went to the wrong chain." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "crypto-bithumb-external-wallet-whitelist",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exchanges · Bithumb",
    question: "Why is my Bithumb withdrawal blocked until the external wallet is whitelisted?",
    shortQ: "Bithumb requires an external withdrawal address to be registered and confirmed, with a waiting period before first use",
    title: "Bithumb External Wallet Whitelist and Withdrawal Delay | AutoCat",
    desc: "Bithumb's address whitelist adds an external wallet in settings, confirms it by email or 2FA, and imposes a hold before the first withdrawal to that address.",
    keywords: "bithumb external wallet whitelist, bithumb withdrawal address registration, bithumb whitelist waiting period, bithumb add address, bithumb withdrawal blocked, bithumb address book, bithumb travel rule",
    lede: "Bithumb protects withdrawals with a registered-address system: you add an external wallet address in the account's withdrawal address book, confirm it, and only then can funds be sent to it. The first withdrawal to a newly added address is also subject to a waiting period. A withdrawal blocked with a whitelist message is usually one step in that flow not yet completed.",
    short: [
      { b: "Only registered addresses can receive.", t: "A withdrawal to an external wallet must name an address already registered in Bithumb's address book; an unregistered address is blocked." },
      { b: "Registration needs confirmation.", t: "Bithumb confirms a new address through email and/or 2FA before it becomes usable, and the name on the address must match the account." },
      { b: "A new address has a hold.", t: "After adding an address, Bithumb typically delays the first withdrawal for a fixed period (often 24 hours) as protection against a stolen account." }
    ],
    blocks: [
      {
        h: "Registering an external wallet",
        p: [
          "In Bithumb's web or app settings there is a withdrawal address book (often called external wallet registration or whitelist). You choose the asset and network, paste the address (and memo/tag if the asset requires one), give it a label, and confirm with a code sent to the registered email or an authenticator. Some assets also require a personal-wallet ownership proof under the Travel Rule; the app prompts for it when the address is added.",
          "The address is tied to the account's name. An address belonging to someone else or to an exchange in a different name will fail the ownership check. Once registered, the address appears in the withdrawal dropdown; entering a manual address that is not registered is refused by default."
        ],
        code: {
          lines: [
            "// the registration data is per asset and per network:",
            "//   asset:   USDT",
            "//   network: TRC-20 (Tron)   <- not the same as ERC-20 or Solana",
            "//   address: the wallet address",
            "//   memo/tag: required for assets that use one (XRP, XLM, TON, ATOM ...)",
            "",
            "// after saving: confirm by email/2FA, then wait the first-use hold."
          ]
        }
      },
      {
        h: "Why a withdrawal is still blocked",
        table: {
          head: ["Message or reason", "What it means", "Fix"],
          rows: [
            ["Address not registered", "The destination is not in the book", "Add the wallet and confirm it"],
            ["New address hold", "The first-use waiting period is running", "Wait for the period shown in the notice"],
            ["Network mismatch", "The registered address is for another network", "Register the address for the correct network"],
            ["Memo/tag missing", "The asset requires a tag and it was not registered", "Edit the address entry to include the memo"],
            ["Name/ownership mismatch", "Address registration or Travel Rule proof failed", "Use an address in your own name and complete verification"]
          ]
        },
        note: "The hold is a property of the address, not of the withdrawal amount. A small test withdrawal to a new address waits the same period as a large one."
      },
      {
        h: "Travel Rule and personal wallets at Bithumb",
        p: [
          "Korea's Travel Rule also applies at Bithumb. Deposits from another exchange are credited only from verified VASPs that transmit sender data. For personal wallets, Bithumb uses an address ownership verification flow, and the registered external address is part of that. A withdrawal to a personal wallet must go to an address registered in your name; a deposit from an unverified personal wallet can be held.",
          "When you register a wallet address, check that the network label is the one your wallet actually uses. A TRC-20 address and an ERC-20 address are different formats; a Solana address is different again. Registering under the wrong network means the withdrawal may be refused or, if sent, may never arrive."
        ]
      },
      {
        h: "If you already sent to a non-whitelisted address",
        p: [
          "Bithumb generally blocks the withdrawal before sending, so the funds remain in the account. If an older withdrawal was sent before the rule was applied or the address was removed from the list, the transaction may still be on-chain. Check the transaction hash on the corresponding chain explorer; if it is confirmed, the destination wallet needs the asset credited on the right network. Contact Bithumb support from the app with the transaction hash for the account-side record.",
          "Do not remove and re-add an address to try to reset the hold; the waiting period restarts and the address history is reviewed. If the address is correct, wait for the period shown in the withdrawal page."
        ],
        warn: "A wallet address that looks visually similar to an exchange deposit address could be a poisoned address from your transaction history. Copy the address from a source you trust, verify the first and last characters, and send a test amount first."
      }
    ],
    faq: [
      { q: "How long is the waiting period for a new Bithumb address?", a: "Bithumb applies a first-use hold after a new external address is registered, commonly around 24 hours depending on the current policy and asset. The withdrawal page shows the exact time remaining for your address." },
      { q: "Can I withdraw to an address that is not registered?", a: "No. Bithumb's external withdrawal requires a registered address. If you need to use a new wallet, register it, confirm it, and wait out the first-use hold before withdrawing." },
      { q: "Why does Bithumb ask for a memo when I register an address?", a: "Some assets (XRP, XLM, TON, ATOM and others) use a destination tag or memo to identify the recipient on a shared deposit address. Bithumb stores it with the address entry so the withdrawal includes it." },
      { q: "Does the whitelist apply to KRW withdrawals too?", a: "KRW withdrawals go to a bank account in your name, which is also registered and verified separately. The external-wallet whitelist specifically governs crypto withdrawals to addresses outside Bithumb." },
      { q: "What if my withdrawable amount is zero despite a balance?", a: "The asset may be locked in an open order, staking or a pending deposit confirmation, or a security hold may apply to the account. Check the wallet's available balance and any account notices before assuming the whitelist is the cause." }
    ],
    links: [
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "The deposit-side Korean rule that pairs with Bithumb's external wallet registration." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Deposit memo or tag missing", d: "Why a registered address entry needs the memo and what happens without it." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning", d: "How a lookalike address can enter a withdrawal history and how to avoid it." },
      { h: "/glossary/cross-chain-bridge.html", t: "Choosing the right withdrawal network", d: "Why a network label mismatch can block or misroute a withdrawal." }
    ]
  },

  /* ------------------------------------------------------------------ 31 */
  {
    slug: "crypto-krw-exchange-memo-missing",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exchanges · deposits",
    question: "I sent crypto to Upbit or Bithumb without the memo or tag — can I recover it?",
    shortQ: "A deposit to a shared exchange address without its memo may be recoverable only if the exchange's support can identify your transfer",
    title: "Sent Crypto Without Memo or Tag to a Korean Exchange | AutoCat",
    desc: "Korean exchanges use a shared deposit address with a per-user memo or tag for XRP, XLM, TON and others. Without it, the deposit is unmatched and often unrecoverable.",
    keywords: "upbit memo missing, bithumb memo missing, sent xrp without tag, krw exchange deposit memo, upbit deposit not credited, bithumb deposit no memo, exchange deposit recovery memo, destination tag missing korea",
    lede: "Upbit and Bithumb give each customer the same deposit address for an asset such as XRP or TON and a unique memo or destination tag that tells them whose deposit it is. The exchange's wallet sees the funds arrive at the shared address; the memo is what credits your account. A transfer sent without the memo is on-chain and visible to the exchange, but matching it to you is a manual support process, and for some assets it is not possible at all.",
    short: [
      { b: "The memo identifies the customer.", t: "Without it, the deposit lands in the exchange's shared wallet with no account to credit; the exchange cannot tell whose it is from the address alone." },
      { b: "Recovery is manual.", t: "Support can sometimes match the transaction hash, amount and time to your account; many exchanges charge a recovery fee or refuse if the amount is small." },
      { b: "Some cases are unrecoverable.", t: "If the asset is not supported for memo recovery or the funds are swept into a pooled wallet, the exchange may be unable to return them." }
    ],
    blocks: [
      {
        h: "Why exchanges use a shared address plus a memo",
        p: [
          "Managing a separate on-chain address for every customer is expensive for chains where creating an account costs rent. Instead the exchange uses one hot deposit address per asset and requires a memo, destination tag or comment that is unique to the customer. On deposit, the exchange's system reads the memo from the transaction and credits the matching account. XRP destination tags, Stellar memos, TON text comments, Cosmos memos and some exchange chain-specific tags all work this way.",
          "The transfer itself is valid on-chain: the funds arrive at the exchange's address. The missing piece is the internal credit. The exchange may eventually sweep the wallet's balance into treasury accounts, which makes matching a later manual request harder because the individual transaction is no longer at the deposit address."
        ],
        code: {
          lines: [
            "// what to record immediately after sending:",
            "//   transaction hash (txid)",
            "//   network and asset (XRP / XRPL, TON, XLM ...)",
            "//   amount and time (UTC and KST)",
            "//   the exact deposit address you used",
            "//   the memo/tag you should have included and the one you sent (empty)",
            "",
            "// look up the txid on the chain explorer and screenshot the memo field as empty."
          ]
        }
      },
      {
        h: "What support can and cannot do",
        table: {
          head: ["Exchange", "Typical process", "Chances"],
          rows: [
            ["Upbit", "1:1 inquiry with txid, amount, time; recovery review and possible fee", "Often possible for supported assets if the deposit is not swept; depends on the case"],
            ["Bithumb", "Support ticket with the same details; manual review", "Varies by asset and amount"],
            ["Foreign exchange", "Recovery form and fee; some require a minimum amount", "Many refuse amounts below a threshold"],
            ["Decentralized wallet", "No support exists; only if the receiving contract has a recovery function", "Usually none for a wrong memo on an exchange"]
          ]
        },
        note: "Time matters. Open the inquiry as soon as you notice. A deposit that has been swept or is below the recovery minimum is harder or impossible to return."
      },
      {
        h: "What to send to support",
        ul: [
          "<b>The transaction hash.</b> The exchange needs the on-chain id to find the transfer in its deposit address history.",
          "<b>The amount and asset.</b> Exact amount and the network name as shown on the withdrawal screen.",
          "<b>The time.</b> Both the time you sent and the time the explorer shows; UTC is unambiguous.",
          "<b>Your account id.</b> The account that should receive the credit, not a phone number or email alone.",
          "<b>No secrets.</b> Support never needs your seed phrase, private key, password or 2FA code."
        ],
        warn: "Recovery fees are real and legitimately charged by some exchanges, but they are deducted from the recovered amount inside the official process. Anyone asking you to send a fee to an external wallet first is a scam."
      },
      {
        h: "Preventing the next one",
        p: [
          "Before sending, compare the deposit page's memo with the memo field in the withdrawal form character by character. A missing memo, a leading zero dropped, or a memo copied from another asset's deposit page (a common mistake with exchanges that use the same tag format) all produce an unmatched deposit. Some exchanges disable memo entry by default and require you to click a field to add it; do not skip that field.",
          "Send a small test deposit first for a new asset or a new exchange. A test of one unit confirms the memo is accepted before the main amount moves. For exchanges that support tagging the address in your own wallet, save the memo as a note next to the address so you cannot forget it on the next transfer."
        ]
      }
    ],
    faq: [
      { q: "I sent XRP to Upbit without a destination tag — is it lost?", a: "The funds arrived at Upbit's shared XRP address but are not credited because the tag is missing. Upbit can sometimes recover it through its 1:1 inquiry with the transaction hash and details; open the ticket immediately, as recovery becomes harder after the deposit address is swept." },
      { q: "Can I add the memo after sending the transaction?", a: "No. A transaction's memo or destination tag is fixed when it is signed. The only route is the exchange's manual recovery process, which matches the on-chain transfer to your account." },
      { q: "Does the memo matter for BTC or ETH deposits?", a: "Not for assets that have a unique deposit address per customer and do not use a tag. Memo-requiring assets include XRP, XLM, TON, ATOM and some stablecoins on chains that use comments; the deposit page states whether a memo is required." },
      { q: "How long does exchange memo recovery take?", a: "It can take days to weeks because it is a manual review, and not every case is approved. Keep the ticket open and do not send additional deposits to try to fix it." },
      { q: "Do I need to pay a fee to recover a deposit without a memo?", a: "Some exchanges deduct a recovery fee from the recovered amount when they approve the request. They will not ask you to pay a fee to an external address before recovery." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit missing its memo or tag", d: "The general answer on memo and tag deposits and the recovery path." },
      { h: "/qa/solana-memo-program-invalid-utf8.html", t: "Solana memo encoding", d: "When the memo is part of a Solana transaction, UTF-8 and size limits apply." },
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "The other reason a Korean exchange deposit does not credit automatically." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "The withdrawal-side address registration that includes the memo or tag." }
    ]
  },

  /* ------------------------------------------------------------------ 32 */
  {
    slug: "crypto-ton-tonkeeper-comment-missing",
    group: "crypto",
    date: "2026-12-20",
    tag: "TON · Tonkeeper",
    question: "Why was my TON deposit not credited because the comment was missing?",
    shortQ: "TON exchanges identify a deposit by a text comment in the transfer, and a plain transfer carries none",
    title: "TON Deposit Missing Comment in Tonkeeper: Fix | AutoCat",
    desc: "A TON deposit to an exchange is matched by its required comment. Tonkeeper adds a comment field to the send screen; a transfer without it arrives but is not credited.",
    keywords: "ton deposit missing comment, tonkeeper comment, ton coin deposit tag, ton exchange memo, ton transfer comment, tonkeeper send comment, ton lost deposit comment, ton tx comment",
    lede: "On TON, a transfer of the native coin is a message from one wallet contract to another, and it can carry a text comment. Exchanges use that comment as the destination tag: every customer has the same TON deposit address and a unique comment that credits the right account. Tonkeeper has a comment field on the send screen. If it is left empty, the coins reach the exchange's wallet but no account is credited.",
    short: [
      { b: "The comment is the tag.", t: "Exchanges generate a unique comment per customer; the deposit is credited when the incoming message carries that exact text." },
      { b: "Tonkeeper has a comment box.", t: "In the send flow there is a field for a comment (sometimes hidden behind an option). Type the exchange's comment exactly before confirming." },
      { b: "Missing comment is a manual case.", t: "The transfer is on-chain and the exchange may recover it with the transaction hash, but support has to match it by hand." }
    ],
    blocks: [
      {
        h: "How TON comments work",
        p: [
          "TON smart-contract wallets send messages with a body. For a native coin transfer the body can be a text cell, displayed by wallets as a comment and by TON APIs as <code>message.content</code>. The TON Center and Tonviewer explorers show the comment on the transaction. An exchange's deposit wallet reads the comment to find the user's account id; a message with no body or a different text is not matched and stays in the wallet as an unmatched deposit.",
          "The comment is not part of the address and does not affect where the coins land. It is metadata in the message body, so the same deposit address can serve every customer as long as each comment is distinct."
        ],
        code: {
          lines: [
            "// TON message body for a deposit comment (cell with the UTF-8 text)",
            "// in TON Connect or tonweb:",
            "//   const body = beginCell().storeUint(0, 32).storeStringTail(\"123456789\").endCell();",
            "//   await wallet.sendTransfer({ to, amount, payload: body });",
            "",
            "// a native transfer without a body arrives with no comment",
            "// the exchange sees the arrival but cannot attribute it to an account."
          ]
        }
      },
      {
        h: "Where to find the comment and what goes wrong",
        table: {
          head: ["Mistake", "Result", "Prevention"],
          rows: [
            ["Comment left empty", "Deposit arrives, not credited", "Fill the comment field in Tonkeeper before sending"],
            ["Comment has an extra space or newline", "Mismatch with the exchange's expected tag", "Paste from the deposit page; do not edit"],
            ["Comment sent as a memo to a different asset", "The exchange address or asset is wrong", "Use the TON deposit page's own address and comment"],
            ["Comment typed into a transfer note that is not the message body", "Some wallets have a separate note feature", "Verify on the explorer that the comment is in the message"],
            ["Withdrawal from exchange missing comment", "Exchange does not include one for personal wallets", "Personal TON wallets do not need a comment; only deposits to exchanges do"]
          ]
        },
        note: "A comment is required only when the destination asks for one. A transfer to your own Tonkeeper wallet does not need a comment."
      },
      {
        h: "What to do if you already sent without the comment",
        ol: [
          "Open the exchange's TON deposit page and note the exact deposit address and the comment assigned to your account.",
          "Find the transaction hash on a TON explorer (Tonviewer or TON Center) and confirm the message body is empty or lacks the comment.",
          "Open a 1:1 inquiry at the exchange with the hash, amount, time and the deposit address; explain that the comment was omitted.",
          "Wait for the manual review. Do not send another deposit, and do not pay anyone outside the exchange's process."
        ],
        warn: "A TON 'comment' is public on-chain text in the message. Never put a seed phrase or password in it, and never follow a link sent to your TON wallet as a comment — scam tokens and NFT drops on TON often include one."
      },
      {
        h: "Tonkeeper's send screen",
        p: [
          "In Tonkeeper, after entering the amount and the recipient, the send screen has a comment or message field. Some versions show it as an optional line you expand. The field accepts text; paste the exchange's comment exactly. On the confirmation screen, check both the address and the comment before the biometric confirmation. If the comment is absent from the confirmation summary, go back and enter it.",
          "For jettons (TON tokens such as USDT on TON) the comment works the same way in the transfer body, but the deposit address is the exchange's jetton deposit address. The exchange's deposit page lists which TON assets need a comment; USDT on TON often uses one too."
        ]
      }
    ],
    faq: [
      { q: "Why does a TON deposit need a comment?", a: "The exchange uses one shared deposit address for many customers and identifies the owner from the text comment in the incoming message. Without the comment the arrival cannot be matched to an account." },
      { q: "Can I still recover TON sent without a comment?", a: "Sometimes. The exchange's support can match the transaction hash, amount and time to your account manually. Open the inquiry as soon as possible; the outcome depends on the exchange's policy." },
      { q: "Does a withdrawal from an exchange to my Tonkeeper need a comment?", a: "No. A comment is a tag the receiving service asks for. Your own Tonkeeper wallet receives the coins at its address without a comment; you only need to enter one when a deposit page tells you to." },
      { q: "How do I check whether my comment was included?", a: "Open the transaction in Tonviewer or TON Center and read the message body. A deposit comment appears as text in the message; an empty body means no comment was sent." },
      { q: "Is the TON comment the same as a memo on other chains?", a: "Yes in purpose: it plays the role a destination tag or memo plays on XRP, Stellar or Cosmos. On TON it is carried as text in the message body." }
    ],
    links: [
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "Korean exchange deposit without a memo", d: "The same tag-matching problem at Upbit and Bithumb and how their recovery review works." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo or tag missing", d: "The general explanation of shared deposit addresses and per-user tags." },
      { h: "/glossary/cross-chain-bridge.html", t: "Bridging and network selection", d: "Why the TON network address is different from TON on another chain and must match the deposit page." },
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrops in wallet notifications", d: "Scam drops and comments that appear in wallets, and why links in them should never be opened." }
    ]
  },

  /* ------------------------------------------------------------------ 33 */
  {
    slug: "crypto-sui-gas-object-locked",
    group: "crypto",
    date: "2026-12-20",
    tag: "Sui · transactions",
    question: "Why does Sui say my gas object is locked or unavailable?",
    shortQ: "Sui pays gas from an owned coin object; an object already used by a pending transaction cannot be used again until it is free",
    title: "Sui Gas Object Locked or Unavailable: Fix | AutoCat",
    desc: "Sui transactions consume and return owned objects. A gas coin used by an in-flight transaction is locked, so a second transaction must wait or use another coin.",
    keywords: "sui gas object locked, sui transaction gas coin, sui object locked, sui gas unavailable, sui transaction failed gas, sui coin object busy, sui merge coins, sui gas station",
    lede: "Sui is an object-centric chain: a transaction takes owned objects as inputs and produces new versions of them. To pay gas, the transaction names one of your SUI coin objects as its gas payment. While a transaction that uses that object is in flight, the object is locked by the validator's consensus, and a second transaction trying to use the same gas coin at the same time is rejected or has to wait.",
    short: [
      { b: "Gas comes from a coin object.", t: "A Sui address holds SUI as separate coin objects. A transaction picks one as its gas payment and may also take other coins as inputs." },
      { b: "An in-use object is locked.", t: "If a previous transaction using that coin is still pending, Sui locks the object until the transaction finishes or is dropped." },
      { b: "Use another coin or merge first.", t: "Wait for the pending transaction, or split/merge coins in a programmable transaction so the new one uses a different gas object." }
    ],
    blocks: [
      {
        h: "Objects, versions and locks",
        p: [
          "Every owned object on Sui has an object id and a version. A transaction lists the object versions it reads. If a transaction has already consumed version N of a coin, the next version N+1 is produced; a second transaction that names version N fails with a version mismatch or is blocked while the first is pending. The wallet and SDKs sometimes call this a locked gas object or a coin object already in use.",
          "Sui's programmable transaction blocks let one transaction merge many coin objects into one, split off an amount, and transfer the rest, all atomically. A wallet that tries to send two transactions back to back from the same gas coin without waiting for the first to finalize creates the conflict."
        ],
        code: {
          lines: [
            "// list owned SUI coin objects for an address",
            "const coins = await suiClient.getCoins({ owner: address, coinType: \"0x2::sui::SUI\" });",
            "coins.data.forEach(c => console.log(c.coinObjectId, c.version, c.balance));",
            "",
            "// build a transaction that chooses a specific gas coin",
            "const tx = new Transaction();",
            "tx.setGasPayment([{ objectId: coin.coinObjectId, version: coin.version, digest: coin.digest }]);",
            "tx.setGasBudget(10_000_000);   // 0.01 SUI",
            "",
            "// or let the SDK pick a fresh coin:",
            "tx.setGasPayment([]);          // SDK selects"
          ]
        }
      },
      {
        h: "Common causes",
        table: {
          head: ["Error or symptom", "Cause", "Fix"],
          rows: [
            ["Gas object is locked / already used", "A pending transaction still holds that coin version", "Wait for it to finalize or drop, then refresh the coin list"],
            ["Object version mismatch", "A stale version was passed", "Re-fetch the coin objects and rebuild the transaction"],
            ["No gas objects found", "The address has no SUI coin, only other tokens", "Receive SUI first; gas is paid in SUI"],
            ["Gas budget too low", "The transaction ran out of the set budget", "Raise the gas budget or simplify the transaction"],
            ["Programmable transaction too large", "Too many commands or objects", "Split the work into two transactions"]
          ]
        },
        note: "Wallets that retry a failed transaction should refresh the object versions before rebuilding; replaying the same transaction bytes with the old version will fail again."
      },
      {
        h: "Managing coin objects",
        ul: [
          "<b>Merge small coins.</b> Many small SUI coins make gas selection harder; merging them into one coin in a transaction reduces conflicts.",
          "<b>Split for parallel transactions.</b> If you need to send several transactions at once, split the SUI into several coin objects so each transaction has its own gas coin.",
          "<b>Wait for finality.</b> A gas coin is free again only after the transaction that used it has been executed and its new version exists.",
          "<b>Use a sponsored transaction.</b> A gas station or dApp can pay gas on your behalf, so your coin objects are not the gas payment at all."
        ],
        warn: "Never share a private key across two sessions that send transactions at the same time; both will pick the same gas objects and one will fail or, in some wallets, create a nonce conflict. Use one wallet instance at a time."
      },
      {
        h: "Retrying a stuck Sui transaction",
        p: [
          "Check the transaction digest on a Sui explorer or with <code>getTransactionBlock</code>. If it is executed, the coin has moved to a new version and the wallet needs a refresh. If it is still pending or was dropped because of a validator change, the object may be free again; re-query the coins and build a new transaction with the current versions. A transaction that failed with a gas budget error still executed and paid some gas; check the digest before retrying, so you do not send the transfer twice.",
          "A wallet showing a stale balance after a transaction is often reading the old object version. Refresh the account in the wallet or query the coin list directly; Sui fullnodes can lag briefly behind the validators' execution state."
        ]
      }
    ],
    faq: [
      { q: "What is a gas object on Sui?", a: "A SUI coin object owned by your address that a transaction designates to pay for execution. Sui coins are objects with an id and version; a transaction consumes the version it references." },
      { q: "Why does Sui say a gas object is locked?", a: "A previous transaction using that coin object is still pending, so the validator has it reserved. Wait for it to finish or pick a different SUI coin for the new transaction." },
      { q: "How do I send two Sui transactions in a row?", a: "Wait for the first transaction to finalize and refresh the coins, or split your SUI into multiple coin objects and give each transaction its own gas coin. A programmable transaction can do several actions atomically in one go." },
      { q: "Can I pay Sui gas with another token?", a: "No, gas on Sui is paid in SUI. A sponsored transaction can have another party cover the gas, but the network's own fee is in SUI." },
      { q: "Why did my Sui transaction fail with a version mismatch?", a: "The transaction was built with a coin object version that has already been used or does not exist. Re-fetch the coin list from the RPC and rebuild with the current versions and digests." }
    ],
    links: [
      { h: "/glossary/associated-token-account.html", t: "Objects and accounts compared", d: "How account-based chains like Solana differ from Sui's object model." },
      { h: "/qa/crypto-aptos-sequence-number-too-old.html", t: "Aptos sequence number too old", d: "The account-based cousin of a stale object version, where a number orders transactions." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "What the runtime returns when an account cannot cover the fee for a transaction it is trying to send." },
      { h: "/qa/crypto-tron-trc20-bandwidth-insufficient.html", t: "Tron bandwidth insufficient", d: "Another chain where a transfer can fail for lack of a resource rather than balance." }
    ]
  },

  /* ------------------------------------------------------------------ 34 */
  {
    slug: "crypto-aptos-sequence-number-too-old",
    group: "crypto",
    date: "2026-12-20",
    tag: "Aptos · transactions",
    question: "Why does Aptos say “sequence number too old” or reject a transaction?",
    shortQ: "Every Aptos account has a sequence number that must match its next transaction exactly, so a stale or duplicated submission is refused",
    title: "Aptos Sequence Number Too Old: Causes and Fixes | AutoCat",
    desc: "Aptos orders each account's transactions with a sequence number. Submitting one with a number below the account's current value fails as too old; re-fetch and rebuild.",
    keywords: "aptos sequence number too old, aptos transaction rejected, aptos sequence_number, aptos transaction failed, aptos account sequence number, aptos tx expired, aptos pending transaction, aptos replay protection",
    lede: "Aptos accounts are account-based, not object-based like Sui, and each account carries a sequence number that counts how many transactions it has sent. A transaction must include the account's next sequence number. Validators execute transactions from one account strictly in that order. If two transactions are submitted with the same number, or a transaction sits in a wallet while another goes through, the later one is rejected as too old or as a duplicate.",
    short: [
      { b: "One number, one transaction.", t: "The account's sequence number starts at 0 and increments with each committed transaction; the next transaction must use the current value." },
      { b: "Stale number means too old.", t: "If a transaction was already executed or another one used the number, a submission with the old value fails with an error like “sequence number too old”." },
      { b: "Fetch, then build.", t: "Read the account with <code>getAccount</code> immediately before signing, and wait for a pending transaction before sending the next." }
    ],
    blocks: [
      {
        h: "How sequence numbers order an account's transactions",
        p: [
          "Each Aptos account stores a <code>sequence_number</code> in its account resource. A signed transaction has a <code>sequence_number</code> field; the validator checks that it equals the account's current value, executes it, and increments the account's value by one. This is the chain's replay protection and per-account ordering. Two transactions from the same account cannot be executed in parallel; they are a queue.",
          "If a user sends a transaction, then quickly sends another from the same wallet, both may read the same current number. Only the first can commit; the second is rejected with a number that is no longer valid. A wallet that kept a stale account state from minutes ago will sign a transaction with an old number and the node refuses it."
        ],
        code: {
          lines: [
            "// read the next sequence number right before building the transaction",
            "const account = await aptos.getAccountInfo({ accountAddress: address });",
            "const sequenceNumber = Number(account.sequence_number);",
            "",
            "// build with that exact number",
            "const payload = await aptos.transaction.build.simple({",
            "  sender: address,",
            "  data: { function: \"0x1::aptos_account::transfer\", functionArguments: [to, amount] },",
            "  options: { accountSequenceNumber: sequenceNumber }",
            "});"
          ]
        }
      },
      {
        h: "Why a transaction is rejected",
        table: {
          head: ["Error", "Meaning", "Fix"],
          rows: [
            ["Sequence number too old", "A transaction with this number already executed", "Fetch the new number and rebuild"],
            ["Sequence number too new", "A lower-numbered transaction has not committed yet", "Wait for the earlier transaction or cancel it"],
            ["Transaction expired", "The expiration timestamp passed before inclusion", "Rebuild with a new expiration"],
            ["Insufficient balance for gas", "Not enough APT for the max gas amount", "Fund the account or lower the gas settings"],
            ["Simulation failed", "The function reverted in simulation", "Read the VM status; a bigger number will not help"]
          ]
        },
        note: "Aptos transactions also have an expiration time; a transaction waiting too long while its number is blocked will expire and need to be rebuilt."
      },
      {
        h: "Pending transactions and a stuck queue",
        p: [
          "If a transaction is stuck in a wallet or pending fire-and-forget because the gas price was too low, it holds the next sequence number: newer transactions with higher numbers are 'too new' until it commits or expires. The usual remedies are to wait for expiration and then send again with a fresh sequence number, or to submit a replacement transaction with the same sequence number and a higher gas unit price, which supersedes the pending one.",
          "A transaction sent with a sequence number that is too old cannot be 'fixed' by resubmitting the same bytes. Rebuild from a fresh account read; the wallet's cached account state is the usual source of the stale number."
        ]
      },
      {
        h: "Using the Aptos REST API directly",
        p: [
          "The REST endpoint <code>/accounts/{address}</code> returns the sequence number. Building transactions through the official SDK with <code>accountSequenceNumber</code> set explicitly avoids the automatic value being stale. If you manage several transactions from one account in a script, send them in order and wait for each commit, or assign consecutive numbers deliberately and accept that the later ones wait.",
          "A sponsored (fee-payer) transaction still uses the sender's sequence number for the sender's account; the gas payer has its own. Mixing the two accounts' numbers is a common script bug. For a multi-agent transaction, each signer has its own sequence number field."
        ]
      }
    ],
    faq: [
      { q: "What is a sequence number on Aptos?", a: "A per-account counter stored in the account resource. It starts at 0 and increases by one with each committed transaction from that account. A transaction must carry exactly the account's current value." },
      { q: "Why does Aptos reject my transaction as too old?", a: "The sequence number in the transaction is lower than the account's current value, usually because another transaction from the same account already committed with that number. Re-read the account and rebuild the transaction." },
      { q: "How do I replace a stuck Aptos transaction?", a: "Submit a new transaction with the same sequence number and a higher gas unit price before the old one commits; the network will prefer the replacement. If the old one has expired, simply rebuild with the fresh sequence number." },
      { q: "Why is my second transaction “too new”?", a: "The first transaction with the previous sequence number has not committed yet, so the account's current number is still the lower one. Wait for the first to finish or for it to expire." },
      { q: "Does a failed Aptos transaction consume a sequence number?", a: "Yes, if it was committed to the chain with an abort in execution, the account's sequence number still increments; the transaction is on-chain as failed and paid gas. A transaction rejected before execution (bad signature, expired) does not." }
    ],
    links: [
      { h: "/qa/crypto-sui-gas-object-locked.html", t: "Sui gas object locked", d: "The object-model counterpart: an object version, rather than a per-account number, can be stale." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "Why an account with tokens but no native fee coin cannot get a transaction included." },
      { h: "/glossary/cross-chain-bridge.html", t: "Moving assets on Aptos and across chains", d: "Checking the network and asset before a transfer, separate from transaction ordering." },
      { h: "/qa/crypto-ton-tonkeeper-comment-missing.html", t: "TON comment missing", d: "Another chain-specific field that has to be exact for a transfer to be credited." }
    ]
  },

  /* ------------------------------------------------------------------ 35 */
  {
    slug: "crypto-tron-trc20-bandwidth-insufficient",
    group: "crypto",
    date: "2026-12-20",
    tag: "Tron · bandwidth",
    question: "Why does my TRC-20 transfer fail with insufficient bandwidth?",
    shortQ: "Tron gives every account 600 free bandwidth a day; a TRC-20 transfer needs about 345 bytes and burns TRX when the free allowance is gone",
    title: "Tron TRC-20 Insufficient Bandwidth: Energy vs Bandwidth | AutoCat",
    desc: "Tron transactions pay with bandwidth and energy. A TRC-20 transfer uses bandwidth and contract energy; without free bandwidth the network burns TRX from the account.",
    keywords: "tron insufficient bandwidth, trc20 bandwidth, tron bandwidth error, tron out of energy, trx bandwidth 600, tron bandwidth burn trx, trc20 usdt transfer failed, tron energy stake",
    lede: "Tron charges two resources for a transaction: bandwidth for the size of the transaction data, and energy for the computation a smart contract uses. Every account gets 600 free bandwidth points per day, which covers roughly one or two simple transfers. A TRC-20 transfer is larger than a TRX transfer and also calls a contract, so it consumes both. When the free allowance is used up and the account does not have enough staked TRX or TRX balance, the transfer fails or is rejected for insufficient bandwidth or energy.",
    short: [
      { b: "Bandwidth is for bytes.", t: "Each account receives 600 bandwidth per day; an ordinary TRX transfer uses about 270 bytes and a TRC-20 transfer about 345 bytes." },
      { b: "Energy is for contracts.", t: "A TRC-20 transfer calls the token contract and needs energy; if the account has no staked energy, TRX is burned to pay for it." },
      { b: "Stake or keep TRX.", t: "Staking TRX for bandwidth or energy, or keeping enough TRX to burn, lets the transfer go through." }
    ],
    blocks: [
      {
        h: "The two resources and the daily allowance",
        p: [
          "Every Tron account has a free bandwidth allowance of 600 points per day. A transaction's bandwidth cost is its serialized byte size: a simple TRX transfer is around 270 bytes, a TRC-20 transfer is around 345 bytes. If the account has free bandwidth left, the network uses it. If not, the account needs staked bandwidth (TRX frozen for bandwidth) or it burns TRX from the balance at the bandwidth price. If it has neither, the transaction is rejected.",
          "Contract calls such as TRC-20 transfers also consume energy, measured per opcode, and the energy cost is much larger than the bandwidth cost in value. Energy comes from TRX staked for energy or from burning TRX. The daily free energy allowance for an account is small, typically 0 unless the account received a delegated energy allowance."
        ],
        table: {
          head: ["Resource", "Free per day", "TRX transfer", "TRC-20 transfer"],
          rows: [
            ["Bandwidth", "600 points", "~270 bytes", "~345 bytes"],
            ["Energy", "0 (or small)", "Not required", "~13,000 to ~65,000 depending on token state"],
            ["Shortfall", "—", "burn TRX", "burn TRX for both bandwidth and energy"]
          ]
        },
        note: "Figures are the network's typical costs; the energy a specific token contract needs changes with the token's state (for example when a holder's balance slot is first written)."
      },
      {
        h: "Why the error mentions bandwidth when energy is the larger cost",
        p: [
          "The transaction validation checks bandwidth first: if the account's free and staked bandwidth cannot cover the transaction size and the balance cannot pay the burn, the node rejects it before the contract even runs. With only a little TRX, the byte cost may be affordable and the energy cost is not, so the contract execution fails with OUT_OF_ENERGY instead. Both are a funding problem on Tron, not a problem with the recipient address.",
          "A fresh account that has just received a small amount of TRX may spend its 600 free bandwidth on the receiving transaction itself and then have little left for a TRC-20 transfer the same day."
        ],
        code: {
          lines: [
            "// estimate a TRC-20 transfer before sending (TronWeb)",
            "const tx = await tronWeb.transactionBuilder.triggerSmartContract(",
            "  usdtContract, \"transfer(address,uint256)\", {}, [recipient, amount]",
            ");",
            "const estimate = await tronWeb.trx.estimateEnergy(",
            "  usdtContract, \"transfer(address,uint256)\", {}, [recipient, amount]",
            ");",
            "// estimate.energy_required vs the account's available energy",
            "// if the account has no energy, TRX at the energy price is burned"
          ]
        }
      },
      {
        h: "How to fund the transfer",
        ul: [
          "<b>Keep TRX in the account.</b> The simplest fix: a balance of 20 to 50 TRX covers the burn for a TRC-20 transfer even with no staking.",
          "<b>Stake TRX for energy.</b> Freezing TRX for energy gives a daily energy allowance for the stake's duration; it is economical for frequent transfers.",
          "<b>Stake TRX for bandwidth.</b> If the issue is only the bandwidth points, freezing a small amount for bandwidth covers the bytes without burning TRX.",
          "<b>Rent energy.</b> Some services delegate energy for a fee; the transfer then avoids most of the TRX burn. Use a reputable provider and confirm the delegation arrives before sending."
        ],
        warn: "A wallet or exchange that supports Tron withdrawals usually pays these resources on its side. The bandwidth problem appears when you send from your own Tron wallet, not when you withdraw from an exchange."
      },
      {
        h: "Distinguishing it from a wrong-address or contract error",
        p: [
          "A TRC-20 transfer to an exchange deposit address can fail for a missing memo (some Tron tokens use one), a blacklisted address or a token's own restrictions, which are different errors. Insufficient bandwidth is reported at the transaction level before the contract executes; out of energy is reported inside the contract execution. If the transfer is rejected before broadcast, check the account's bandwidth and TRX balance first.",
          "A common mistake is to keep retrying the same transaction after topping up TRX without rebuilding it: Tron transactions have an expiration and a reference block; an expired transaction must be rebuilt. Check the transaction id on Tronscan to see whether it expired, failed or is still pending before resending."
        ]
      }
    ],
    faq: [
      { q: "How much bandwidth does a Tron account get per day?", a: "Every Tron account receives 600 free bandwidth points per day. A simple TRX transfer uses around 270 bytes and a TRC-20 transfer around 345 bytes, so the free allowance covers roughly one to two transfers per day." },
      { q: "Why does my TRC-20 transfer fail with insufficient bandwidth?", a: "The transaction's byte size exceeds the account's free and staked bandwidth, and the account does not have enough TRX to burn for the difference. Keep some TRX in the account or stake TRX for bandwidth." },
      { q: "What is the difference between bandwidth and energy on Tron?", a: "Bandwidth pays for the transaction's bytes and is used by every transaction. Energy pays for smart-contract computation and is used by contract calls such as a TRC-20 transfer. Both can come from staking TRX or be paid by burning TRX." },
      { q: "How much TRX should I keep for a TRC-20 transfer?", a: "It depends on the token contract's current energy cost and the network's energy price. A balance of 20 to 50 TRX is a common practical cushion when you have no staked energy; the TronWeb estimator or your wallet's fee estimate gives the current number." },
      { q: "Does the receiving address need TRX to receive USDT on Tron?", a: "No. Incoming TRC-20 tokens do not require the recipient to pay fee for the receive in the same way; the sender's resources pay. The recipient needs TRX or energy later to send those tokens out." }
    ],
    links: [
      { h: "/qa/crypto-trc20-usdt-transfer-out-of-energy.html", t: "TRC-20 OUT_OF_ENERGY", d: "The energy half of the same Tron funding problem, and how it differs from a bandwidth rejection." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "The fee-coin shortfall that stops a transfer even when the token balance is enough." },
      { h: "/glossary/token-decimals.html", t: "Token decimals", d: "TRC-20 USDT uses 6 decimals; sending the wrong base-unit amount can fail or send the wrong value." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "What to check when a Tron USDT transfer went to an address on another chain." }
    ]
  }
];
