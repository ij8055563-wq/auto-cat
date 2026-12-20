#!/usr/bin/env node
/* =====================================================================
   Batch 16d (2026-12-20): the last fifteen crypto answers — Avalanche
   chains, Cosmos IBC timeouts, Uniswap Permit2, Aave health factor, ENS
   resolvers, Ledger Live sync, Trezor passphrases, MetaMask nonce
   replacement, ERC-20 allowance errors, Solidity panic 0x11, WETH
   unwrapping, stablecoin depeg slippage, dusting tokens, fake airdrop
   burn scams and seed-phrase phishing sites.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 36 */
  {
    slug: "crypto-avalanche-c-chain-vs-x-chain",
    group: "crypto",
    date: "2026-12-20",
    tag: "Avalanche · networks",
    question: "What is the difference between Avalanche’s C-Chain and X-Chain, and why did my transfer go to the wrong one?",
    shortQ: "C-Chain is the EVM chain with 0x addresses; X-Chain is the exchange chain with X-avax addresses",
    title: "Avalanche C-Chain vs X-Chain: Addresses and Transfers | AutoCat",
    desc: "Avalanche has three chains: C-Chain runs the EVM on chain ID 43114, X-Chain handles native assets and P-Chain runs validators. Their address formats differ.",
    keywords: "avalanche c-chain vs x-chain, avalanche x chain address, avalanche chain id 43114, avalanche avax x-avax, avalanche c-chain metamask, avalanche transfer wrong chain, avalanche primary network, avalanche p-chain",
    lede: "Avalanche's Primary Network is three chains running in parallel: the X-Chain for native assets and exchange operations, the P-Chain for validators and subnets, and the C-Chain, an Ethereum-compatible chain for smart contracts. They use different address formats and APIs. A transfer sent to a C-Chain 0x address on the X-Chain, or to an X-avax address from MetaMask, is not delivered the way the sender expected.",
    short: [
      { b: "C-Chain is the EVM.", t: "Chain ID 43114, 0x addresses, AVAX as gas, MetaMask and Solidity contracts. Most DeFi on Avalanche lives here." },
      { b: "X-Chain is the exchange chain.", t: "It uses Bech32 X-avax1... addresses and the X-Chain API for AVAX and other native assets; it is not EVM-compatible." },
      { b: "P-Chain is for validators.", t: "P-avax1... addresses stake AVAX, register subnets and manage the validator set; it does not hold a general token balance." }
    ],
    blocks: [
      {
        h: "Three chains, three address formats",
        p: [
          "The C-Chain address is the familiar 20-byte hex, the same key as an Ethereum address derived from your mnemonic. The X-Chain and P-Chain use Bech32 addresses derived from the same keys but encoded for those chains. AVAX exists as a native asset that can be moved between the chains through a cross-chain transfer (an export from one chain and an import to another), not by sending to another chain's address on the wrong network.",
          "When an exchange withdrawal asks for the Avalanche network it usually means the C-Chain if the asset is an ERC-20 token (USDC.e, USDT.e, JOE) or native AVAX for EVM DeFi. Sending native AVAX from the X-Chain to an address on the C-Chain requires an export/import step; a plain X-Chain transfer to a C-Chain 0x address is not how it works."
        ],
        table: {
          head: ["Chain", "Address", "Purpose", "Wallet / API"],
          rows: [
            ["C-Chain", "0x... (20 bytes)", "EVM smart contracts, DeFi, ERC-20 tokens", "MetaMask, Core, chain ID 43114"],
            ["X-Chain", "X-avax1... (Bech32)", "Native AVAX and assets, fast exchange", "Core, X-Chain API"],
            ["P-Chain", "P-avax1... (Bech32)", "Validators, staking, subnets", "Core, P-Chain API"]
          ]
        },
        note: "The same seed phrase produces an address on each chain, but the address string and the balance are per chain. A wallet that shows AVAX on C-Chain does not show the X-Chain balance in the same place."
      },
      {
        h: "Moving AVAX between chains",
        p: [
          "To move AVAX from X-Chain to C-Chain, the X-Chain transaction exports the amount to the C-Chain with a fee, and then the C-Chain imports it. Core wallet and the Avalanche bridge interfaces handle the two steps together and show the fee. The C-Chain address is the destination, but the transfer is an internal cross-chain message, not an EVM transaction to that address. The reverse export from C-Chain to X-Chain goes through the C-Chain's cross-chain contract.",
          "Subnets (Avalanche L1s) have their own chain IDs and tokens and are not the Primary Network. An asset from a subnet or a bridged token from Ethereum is at a different contract address; a 0x address alone does not say which network it is on."
        ]
      },
      {
        h: "I sent funds to the wrong chain",
        ul: [
          "<b>From MetaMask on C-Chain to an X-avax address.</b> The wallet may refuse, or send to a contract that does not credit the X-Chain. This is a cross-chain mismatch; check whether the transaction exists on the C-Chain explorer and contact the destination if it is an exchange.",
          "<b>From an exchange on X-Chain to a 0x address.</b> The X-Chain transfer's destination is a Bech32 address; if the exchange allowed a 0x address and sent on X-Chain, the funds sit in the X-Chain address derived from that hex or are rejected. Contact the exchange with the txid.",
          "<b>Bridged token sent on the wrong chain.</b> A token contract on C-Chain is not the same as the asset on X-Chain or a subnet. Use the official bridge for the asset.",
          "<b>Same address in a different wallet.</b> Importing the seed into another wallet can show only the C-Chain; switch the wallet's network or use Core to see X-Chain and P-Chain balances."
        ],
        warn: "Always match both the address format (0x or X-avax/P-avax) and the network in the withdrawal form. A 0x address is a valid value in any EVM chain; on Avalanche it means the C-Chain."
      },
      {
        h: "Gas and fees on C-Chain",
        p: [
          "C-Chain transactions use AVAX as gas, priced in nAVAX (1 AVAX = 10^9 nAVAX). An account with no AVAX on the C-Chain cannot send a transaction even if it holds tokens; use a bridge or send a little AVAX from the X-Chain or an exchange first. The C-Chain supports EIP-1559 style fees, and wallets show a base fee plus a priority fee.",
          "X-Chain and P-Chain transactions charge their own fees in AVAX, deducted from the chain's balance. A transfer that leaves only enough AVAX for the C-Chain fee may fail on the X-Chain side; keep a small cushion on whichever chain is sending."
        ]
      }
    ],
    faq: [
      { q: "Is Avalanche C-Chain the same as Avalanche X-Chain?", a: "No. C-Chain is the EVM-compatible smart-contract chain with 0x addresses and chain ID 43114. X-Chain is the exchange chain for native assets with X-avax addresses. They are separate chains in the same Primary Network." },
      { q: "Which Avalanche network should I choose to withdraw from an exchange?", a: "For an ERC-20 token (like USDC or USDT on Avalanche) or AVAX used in MetaMask/DeFi, choose C-Chain. Use X-Chain only if the destination explicitly asks for an X-avax address or you use the X-Chain API." },
      { q: "Why does MetaMask not show my AVAX on the X-Chain?", a: "MetaMask only connects to EVM chains and the X-Chain is not EVM-compatible. Use Core wallet or the X-Chain API to see the X-Chain balance; the C-Chain balance is the one in MetaMask." },
      { q: "Can I send AVAX from X-Chain directly to a 0x address?", a: "Not as a plain X-Chain transfer. Moving AVAX to the C-Chain is an export from X-Chain and an import to C-Chain, usually handled together in Core or a bridge interface." },
      { q: "What are the P-Chain addresses used for?", a: "P-Chain addresses (P-avax1...) are used for validator staking, delegating and subnet management. You do not send ordinary transfers to them from MetaMask." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How assets move between chains and why a wrong-chain transfer is not reversible by the recipient." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "ETH on Base not showing", d: "The same network and address mismatch on an Ethereum L2." },
      { h: "/glossary/token-approval.html", t: "Token approvals", d: "Why the contract address on a chain matters before you approve a bridge or DEX." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to the wrong address", d: "What can and cannot be recovered when the destination is wrong." }
    ]
  },

  /* ------------------------------------------------------------------ 37 */
  {
    slug: "crypto-cosmos-ibc-timeout-refund",
    group: "crypto",
    date: "2026-12-20",
    tag: "Cosmos · IBC",
    question: "Why is my Cosmos IBC transfer stuck, and will a timed-out transfer be refunded?",
    shortQ: "An IBC packet has a timeout; if it is not relayed in time the sender's chain refunds the tokens when a relayer submits the timeout",
    title: "Cosmos IBC Transfer Stuck or Timed Out: Refunds | AutoCat",
    desc: "IBC transfers wait for relayers and have a timeout height and timestamp. A timed-out packet is refunded on the source chain, not on the destination.",
    keywords: "cosmos ibc stuck, ibc timeout refund, ibc transfer pending, cosmos relayer timeout, ibc packet timeout, ics-20 refund, ibc transfer failed, celestia osmosis ibc",
    lede: "An IBC transfer on Cosmos locks or escrows tokens on the source chain and sends a packet to the destination chain. The packet carries a timeout (a block height on the destination and/or a timestamp). A relayer watches both chains and delivers the packet in time. If the timeout passes first, the packet is timed out and the escrowed tokens are refunded on the source chain — but that refund also needs a relayer transaction, so it does not happen by itself.",
    short: [
      { b: "Relayers move IBC packets.", t: "A transfer is two transactions, one on each chain, plus relayer messages in between. No relayer means the packet waits until the timeout." },
      { b: "Timeout means refund on the source.", t: "Once the timeout height or timestamp is reached, the destination will reject the packet and the source chain returns the escrowed tokens to the sender." },
      { b: "The refund needs a timeout message.", t: "Someone has to submit MsgTimeout on the source chain; usually a relayer does, but a stuck refund can be pushed by a relayer or the chain's own timeout sweep." }
    ],
    blocks: [
      {
        h: "What happens during an IBC transfer",
        p: [
          "A standard token transfer (ICS-20) locks the token on the source chain in an escrow account, or burns it if it is returning to its origin chain, and emits a packet with the sender, receiver, amount, denom and timeout. The destination chain receives the packet, verifies the proof from the source's light client and mints or releases the token to the receiver. The relayer pays fees on both chains for these two transactions.",
          "If the destination does not receive the packet before the timeout, the destination's light client will no longer accept it. A relayer then submits <code>MsgTimeout</code> on the source chain with the proof, and the source unescrows the tokens back to the sender (minus fees). If no relayer sends it, the tokens stay escrowed and the sender's balance shows the transfer as pending or gone until someone does."
        ],
        code: {
          lines: [
            "// a transfer packet's timeout fields (ics-20 / ibc-go)",
            "//   timeout_height:   { revision_number, revision_height }",
            "//   timeout_timestamp: nanoseconds since Unix epoch",
            "",
            "// check a transfer on a Cosmos explorer or via RPC:",
            "//   cosmoshub:  get packet commitments / acknowledgements for the channel",
            "//   the packet is in flight until the acknowledgement or timeout is observed",
            "// after timeout, a MsgTimeout on the source chain refunds the sender"
          ]
        }
      },
      {
        h: "Why a transfer can look stuck",
        table: {
          head: ["Symptom", "State", "What helps"],
          rows: [
            ["Sent from Keplr, not arrived", "Packet in flight, relayer late", "Wait; check the source tx and destination channel"],
            ["Timeout passed, no refund", "Timeout not yet submitted", "Use a relayer or explorer to relay timeout; check source balance later"],
            ["Channel closed or congestion", "Channel cannot relay packets", "Wait for channel reopen; use an alternative channel or route"],
            ["Wrong channel or memo", "Packet delivered to the wrong module", "Contact the destination chain's support; may need a manual recovery proposal"],
            ["Destination address wrong format", "Receiver field invalid for the chain", "Packet may fail on delivery; source refund after timeout"]
          ]
        },
        note: "The timeout is usually a few minutes to an hour depending on the wallet's default. A transfer that has been stuck for less than the timeout may simply be waiting for a relayer."
      },
      {
        h: "Getting the refund",
        p: [
          "Most wallets (Keplr, Leap) show an IBC transfer in their history and will update when the timeout is observed. The refund returns to the sender's address on the source chain in the original denom. If the source is an exchange or a custodial wallet, the refund goes back to that account. Because the refund is a separate transaction, a chain with expensive fees or few relayers may take longer to process the timeout than the timeout itself.",
          "If a timeout has passed and the balance has not returned after a reasonable time, check the source chain's explorers for a timeout transaction referencing the packet. A relayer can be triggered manually through some explorer tools or the chain's IBC relayer service. For large or unusual transfers, the destination chain's support or the relayer operator can confirm the packet state from the channel sequence."
        ]
      },
      {
        h: "Avoiding stuck IBC transfers",
        ul: [
          "<b>Use the right channel.</b> A chain pair can have more than one channel; the wallet's list usually names the supported one. A transfer over a dead channel will not relay.",
          "<b>Leave enough fee on the source.</b> The first transaction needs gas; if the account has only the transferred token and no fee token, the transaction fails before a packet exists.",
          "<b>Check the destination address.</b> Cosmos chains use Bech32 prefixes that differ per chain (osmo1, cosmos1, celestia1). An address with the wrong prefix can fail on delivery and be refunded after timeout.",
          "<b>Do not resend immediately.</b> Sending the same transfer again creates a second packet and can double the eventual refund or confuse the history. Check the first packet's state."
        ],
        warn: "An IBC transfer is not a bridge that a support agent can reverse on demand. Recovery beyond the automatic refund depends on the chain's governance or relayer tools and can take a long time."
      }
    ],
    faq: [
      { q: "Will a failed IBC transfer be refunded automatically?", a: "The protocol refunds the escrowed tokens on the source chain once the packet times out and a relayer submits the timeout message. You usually get the tokens back without doing anything, but the refund is a transaction and can lag behind the timeout." },
      { q: "How long is the IBC timeout?", a: "The wallet sets a timeout height and timestamp; common defaults are a few minutes to around an hour. If the destination chain is halted or congested, the packet will time out and be refunded on the source." },
      { q: "Where does an IBC refund go?", a: "Back to the sender's address on the source chain in the original denom, minus fees. If you sent from an exchange, the exchange account receives it. It does not appear on the destination chain." },
      { q: "What if my IBC transfer is stuck with no timeout?", a: "Check the packet state on the source explorer. If the timeout has not been reached, wait. If it has and no timeout transaction exists, a relayer has not submitted it; explorer relay tools or the chain's relayer service may be able to push it." },
      { q: "Can I cancel an IBC transfer in Keplr?", a: "Not directly. The transfer either relays or times out and refunds. Keplr can show the transfer's status, but the chain's timeout rules decide when the refund happens." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How lock-and-mint bridges compare with IBC's light-client messaging and its timeout." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism's 7-day withdrawal wait", d: "Another cross-chain path where the destination is not credited immediately and the funds wait in a contract." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "Missing memo on a deposit", d: "When the destination chain receives the funds but the service cannot attribute them." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "Why the source chain needs its own fee token before an IBC packet can even be sent." }
    ]
  },

  /* ------------------------------------------------------------------ 38 */
  {
    slug: "crypto-uniswap-permit2-signature-error",
    group: "crypto",
    date: "2026-12-20",
    tag: "Uniswap · Permit2",
    question: "Why does Uniswap say my Permit2 signature expired or is invalid?",
    shortQ: "Permit2 uses a signed EIP-712 message with a nonce, deadline and chain-bound domain, so any mismatch makes the signature invalid",
    title: "Uniswap Permit2 Signature Error: Expired, Invalid Nonce | AutoCat",
    desc: "Permit2 approvals are EIP-712 signatures over amount, spender, nonce and deadline. A wrong chain, stale nonce or expired deadline rejects the signature.",
    keywords: "permit2 signature error, uniswap permit2 expired, permit2 invalid nonce, permit2 signature expired, permit2 signatureinvalid, uniswap signature failed, permit2 allowance transfer, eip712 signature uniswap",
    lede: "Permit2 is the Uniswap contract that holds token approvals and lets a swap be authorized by a signature instead of a separate approve transaction. The signature is an EIP-712 typed message: what token, how much, which spender, a nonce and a deadline, signed for one chain and one verifying contract. The contract checks every field; a stale nonce, a passed deadline, a signature from another chain or the wrong signer is rejected with a signature error.",
    short: [
      { b: "Permit2 is one fixed contract.", t: "On Ethereum and most EVM chains it is at <code>0x000000000022D473030F116dDEE9F6B43aC78BA3</code>; the signature's domain names that address and the chain id." },
      { b: "The nonce cannot be reused.", t: "Each Permit2 signature has a nonce; after one use the contract marks it, so a signature with an old nonce fails as invalid or already used." },
      { b: "The deadline is checked on-chain.", t: "A signature past its deadline is rejected even if the user signed it; sign again with a fresh deadline." }
    ],
    blocks: [
      {
        h: "What the signature covers",
        p: [
          "Permit2 has two modes: AllowanceTransfer (a signature sets an allowance for a spender with a nonce and expiration) and SignatureTransfer (a one-time permit with a nonce and deadline). Both are EIP-712 structs. The domain separator includes the verifying contract address and the chain id, so a signature made for Ethereum mainnet cannot be replayed on Arbitrum or Base even if the contract address is the same.",
          "A common failure is a wallet that signs the typed data with a different account than the one the dApp is requesting, or a hardware wallet whose active address differs from the connected address. Another is a pending transaction that already used the nonce, so the second signature looks valid locally but the contract has already consumed the nonce."
        ],
        code: {
          lines: [
            "// Permit2 AllowanceTransfer EIP-712 types (simplified)",
            "// domain: { name: \"Permit2\", chainId, verifyingContract: 0x000000000022D473030F116dDEE9F6B43aC78BA3 }",
            "// PermitSingle: { details: { token, amount, expiration, nonce }, spender, sigDeadline }",
            "// PermitBatch:  { details: [...], spender, sigDeadline }",
            "",
            "// read the current nonce for your token and spender",
            "const [amount, expiration, nonce] = await permit2.allowance(owner, token, spender);",
            "",
            "// the wallet must sign the typed data, not a hex message:",
            "const sig = await signer._signTypedData(domain, types, value);"
          ]
        }
      },
      {
        h: "The errors and what each means",
        table: {
          head: ["Error", "Cause", "Fix"],
          rows: [
            ["SignatureExpired", "sigDeadline or expiration is in the past", "Sign again with a new deadline"],
            ["InvalidNonce", "The nonce was already used by a previous authorization", "Re-read the allowance nonce and build a new message"],
            ["InvalidSigner", "The recovered signer is not the owner the dApp expects", "Check the connected account and hardware wallet address"],
            ["Signature invalid / ECDSA", "Message fields differ from what was signed", "Do not modify the typed data after signing; refresh the page"],
            ["Unrecognized chain", "The wallet has not added the network", "Switch to the chain the signature was built for"],
            ["Amount exceeds allowance", "The Permit2 allowance was revoked or too small", "Set a new allowance or sign a SignatureTransfer permit"]
          ]
        },
        note: "Permit2 is deployed at the same address on many chains, which makes the chain id in the domain the thing that stops cross-chain replay. A wallet on the wrong chain produces a signature the dApp cannot use."
      },
      {
        h: "If a signature was already used or you want to revoke",
        p: [
          "An allowance set through Permit2 can be reduced or revoked by calling Permit2's <code>approve(token, spender, 0, 0)</code> or <code>lockdown</code> from the owner wallet. The classic token approval to the Permit2 contract itself is separate: setting it to zero disconnects Permit2 from the token. Tools such as an approval checker read both layers and show them separately, because revoking the token approval does not clear an allowance already recorded inside Permit2.",
          "If a signature was phished and used, act quickly: revoke the Permit2 allowance and the token approval, then move remaining funds to a fresh wallet. A Permit2 signature can authorize a one-time transfer (SignatureTransfer) up to the deadline even without another approval; check the transaction history for the spender and the nonce."
        ],
        warn: "Never sign Permit2 typed data you did not initiate. A site that asks for a signature with an unfamiliar spender, an unlimited amount or a long expiration is asking for standing permission to move that token."
      },
      {
        h: "When it is not Permit2 at all",
        p: [
          "Some Uniswap routes on newer deployments use Permit2's allowance, others use a classic ERC-20 approve each time, and some on L2s use the same address but require a fresh approval to the router. If the swap fails with “transfer amount exceeds allowance” rather than a Permit2 signature error, the router's allowance is missing or too small; approve the token to the router (or through Permit2) and try again.",
          "A hardware wallet with blind signing disabled may refuse the EIP-712 typed data because it cannot decode it. In that case the transaction never reaches Permit2; the device error is the thing to fix first."
        ]
      }
    ],
    faq: [
      { q: "Why does Uniswap say my signature expired?", a: "The Permit2 message has a deadline and the chain has passed it — usually because the approval sat open too long before the swap was submitted. Sign a fresh message with a new deadline." },
      { q: "What is a Permit2 invalid nonce error?", a: "The nonce in the signed message has already been used by an earlier authorization for that token and spender. Re-read the current allowance nonce from the Permit2 contract and sign a new message." },
      { q: "What is the Permit2 contract address?", a: "0x000000000022D473030F116dDEE9F6B43aC78BA3 on Ethereum and most EVM networks. The signature's EIP-712 domain names this address and the chain id, so it cannot be replayed on another chain." },
      { q: "How do I revoke a Permit2 approval?", a: "Call Permit2's approve with a zero amount and expiration for the token and spender, or lockdown for all of them, from the owner wallet. Also check the classic token allowance to the Permit2 contract itself." },
      { q: "Is signing a Permit2 message the same as sending an approval transaction?", a: "No. A Permit2 signature is an off-chain message that costs no gas; the contract records or consumes the authorization when the swap transaction uses it. A classic approve is an on-chain transaction that sets the token allowance." }
    ],
    links: [
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "The ERC-20 allowance that Permit2 replaces or wraps, and how to think about both layers." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Revoking unlimited approvals", d: "How to clear a token allowance and a Permit2 allowance from the owner wallet." },
      { h: "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", t: "ERC-20 transferFrom exceeds allowance", d: "The non-Permit2 allowance error a router returns when its approval is too small." },
      { h: "/glossary/token-decimals.html", t: "Permit2 amounts and decimals", d: "Amounts in Permits are base units; a decimal mismatch signs a different number than intended." }
    ]
  },

  /* ------------------------------------------------------------------ 39 */
  {
    slug: "crypto-aave-health-factor-liquidation-threshold",
    group: "crypto",
    date: "2026-12-20",
    tag: "Aave · lending",
    question: "How is the Aave health factor calculated, and when is a position liquidated?",
    shortQ: "Health factor is collateral value times the liquidation threshold divided by debt; below 1.0 the position can be liquidated",
    title: "Aave Health Factor and Liquidation Threshold Explained | AutoCat",
    desc: "Aave's health factor compares risk-adjusted collateral to debt. At or below 1.0 a liquidator can repay debt and take collateral with a bonus.",
    keywords: "aave health factor, aave liquidation threshold, aave health factor 1, aave liquidation, aave ltv, aave collateral liquidation bonus, aave health factor calculation, defi liquidation",
    lede: "Aave is an overcollateralized lending protocol: you deposit collateral, borrow against it, and the protocol tracks whether the collateral still covers the debt. The health factor is that comparison, but with a conservative value for the collateral. Above 1.0 the position is safe; at or below 1.0 a liquidator can repay part of the debt and seize collateral at a discount.",
    short: [
      { b: "Health factor = weighted collateral ÷ debt.", t: "The formula is sum(collateral × liquidation threshold) ÷ total debt in the protocol's base currency." },
      { b: "Below 1.0 means liquidatable.", t: "At a health factor at or under 1.0 any liquidator can repay the debt and take collateral plus a liquidation bonus." },
      { b: "Price and interest both move it.", t: "A falling collateral price or a rising debt balance from accrued interest lowers the health factor even if you do nothing." }
    ],
    blocks: [
      {
        h: "The formula and the two thresholds",
        p: [
          "Aave lists two parameters per collateral asset: loan-to-value (LTV), which sets how much you can borrow when you first supply, and the liquidation threshold, which is higher and is the value used for the health factor. For example, if collateral is worth $1,000, the liquidation threshold is 80% and the debt is $700, the weighted collateral is $800 and the health factor is 800 ÷ 700 = 1.14. If the collateral price falls to $875, the weighted value is $700 and the health factor is 1.0.",
          "When the health factor drops to 1.0 or below, a liquidation call can repay up to a close factor of the debt (often 50% for most assets) and receive the corresponding collateral plus a liquidation bonus (for example 5%), which is taken from the borrower's collateral. A position can be liquidated repeatedly as its health factor stays under 1.0. The exact parameters differ by asset, chain and Aave version (v3 vs v2) and are set by Aave governance."
        ],
        code: {
          lines: [
            "// health factor from the Aave u i pool's getUserAccountData",
            "const data = await pool.getUserAccountData(userAddress);",
            "// totalCollateralBase, totalDebtBase in the base currency (USD, 8 decimals on v3)",
            "// liquidationThreshold expressed in basis points (e.g. 8000 = 80%)",
            "// healthFactor = totalCollateralBase * liquidationThreshold / 10000 / totalDebtBase",
            "",
            "// a quick check in JS:",
            "const hf = Number(data.healthFactor) / 1e18;",
            "if (hf <= 1) console.log(\"liquidatable\");"
          ]
        }
      },
      {
        h: "What changes the health factor",
        table: {
          head: ["Change", "Effect on health factor", "Note"],
          rows: [
            ["Collateral price falls", "Falls", "Most common trigger in a market drop"],
            ["Borrowed asset price rises", "Falls", "Rare but possible for volatile borrow assets"],
            ["Interest accrues on debt", "Falls slowly", "Debt grows every block; stable-rate debt can still change on rebalance"],
            ["Repay debt", "Rises", "Directly reduces the denominator"],
            ["Add collateral", "Rises", "Increases weighted collateral, subject to supply cap and LTV"],
            ["Borrow more", "Falls", "New debt lowers it immediately"]
          ]
        },
        note: "The displayed health factor can differ slightly between interfaces because of price source and rounding; the pool's own getUserAccountData is the reference."
      },
      {
        h: "Keeping a position out of liquidation",
        ul: [
          "<b>Keep a buffer.</b> A health factor of 1.05 is one small price move from liquidation; many borrowers target 1.5 or higher for volatile collateral.",
          "<b>Use stable collateral for stable debt.</b> Borrowing a stablecoin against an ETH position means the debt does not grow with ETH; the risk is mostly the collateral price.",
          "<b>Watch the liquidation threshold, not the LTV.</b> The LTV only limits how much you can borrow at the start; liquidation uses the higher threshold, so the gap between them is your first cushion.",
          "<b>Repay or supply in time.</b> Gas prices spike during market drops; a repayment transaction that fails for lack of gas does not protect the position. Keep some native gas token available."
        ],
        warn: "Liquidation is automatic and permissionless: anyone can trigger it when the health factor is below 1.0. There is no grace period or customer support to pause it. This is a description of mechanics, not financial advice."
      },
      {
        h: "Liquidation bonuses and close factor",
        p: [
          "A liquidator repays a portion of the debt and receives an equivalent value of collateral plus the liquidation bonus. The bonus is the incentive to act quickly and is paid out of the borrower's collateral, so the borrower loses more collateral than the debt repaid. The close factor limits how much of the debt can be repaid in one liquidation, which is why a deeply undercollateralized position may be liquidated in several transactions.",
          "If the collateral is a volatile or illiquid asset, the liquidation threshold is usually lower and the bonus higher to compensate liquidators for price risk. A position with a high health factor can still be liquidated if the oracle price for the collateral drops sharply between updates. Check the oracle and the asset's liquidation parameters before borrowing against a long-tail token."
        ]
      }
    ],
    faq: [
      { q: "What is a safe health factor on Aave?", a: "There is no single safe number; it depends on how volatile the collateral is and how quickly you can react. A higher buffer means a larger price fall is needed to reach 1.0. Many borrowers keep well above 1.2 for volatile assets and higher for stablecoin collateral." },
      { q: "What happens when the Aave health factor hits 1?", a: "The position becomes liquidatable. A liquidator can repay up to the close factor of the debt and take the corresponding collateral plus the liquidation bonus, which reduces your collateral." },
      { q: "Is the liquidation threshold the same as LTV?", a: "No. LTV is the maximum you can borrow when opening a position; the liquidation threshold is a higher value used to calculate the health factor. The difference between them is part of the buffer before liquidation." },
      { q: "Does the health factor change when I am not trading?", a: "Yes. Collateral and debt prices move with the market, and debt grows as interest accrues, so the health factor changes continuously without any action from you." },
      { q: "How do I calculate the health factor after a price drop?", a: "Multiply the collateral value by the liquidation threshold, divide by the debt, using the same price source the protocol uses. A 10% drop in collateral lowers the health factor by roughly 10%, unless the debt asset also moved." }
    ],
    links: [
      { h: "/qa/crypto-stablecoin-depeg-curve-slippage.html", t: "Stablecoin depeg and Curve slippage", d: "What happens to a stablecoin collateral or pool when its peg slips." },
      { h: "/glossary/impermanent-loss.html", t: "Liquidity and collateral risk", d: "Why the value of collateral can change while a position is open." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "Why keeping native gas available matters when a health factor is near the liquidation line." },
      { h: "/glossary/liquidity-pool.html", t: "Lending pools and liquidity", d: "How a lending market's rates and utilization respond to borrowing demand." }
    ]
  },

  /* ------------------------------------------------------------------ 40 */
  {
    slug: "crypto-ens-domain-resolver-not-set",
    group: "crypto",
    date: "2026-12-20",
    tag: "ENS · domains",
    question: "Why does my ENS name say the resolver is not set or resolve to nothing?",
    shortQ: "An ENS name needs a resolver contract recorded in the registry before it can hold an address record",
    title: "ENS Name Resolver Not Set or Not Resolving: Fix | AutoCat",
    desc: "ENS resolution reads the registry's resolver for the name, then asks that resolver for the address record. A zero resolver or an unset record returns nothing.",
    keywords: "ens resolver not set, ens name not resolving, ens no resolver, ens address record not set, ens resolver zero address, ens wildcard resolution, ens reverse resolution, set ens resolver",
    lede: "An ENS name is an NFT owned in the ENS registry. Resolving it to an Ethereum address takes two lookups: the registry returns the name's resolver contract, and the resolver returns the address record for the coin type you asked for. If the resolver is the zero address, or the resolver has no address record for ETH, the name resolves to nothing even though you own it.",
    short: [
      { b: "Registry first, then resolver.", t: "The registry maps a name hash to its owner and resolver. A zero resolver means no record lookup is possible until one is set." },
      { b: "The address record is separate.", t: "Setting a resolver does not set the address; the resolver must also have an ETH address record for that name." },
      { b: "Check the coin type.", t: "An address record is per coin type: an ETH (60) address is what most wallets read, while a BTC address lives under a different coin type." }
    ],
    blocks: [
      {
        h: "How a name resolves",
        p: [
          "ENS uses namehash, a recursive hash of the labels. The registry's <code>resolver(node)</code> call returns the resolver address for the name. The client then calls <code>addr(node)</code> on that resolver with the coin type (the ENSIP-9 multicoin format; 60 for Ethereum). A fresh name created through the ENS manager is normally given a default public resolver, but names registered by a contract, a subdomain manager or before a resolver upgrade can have a zero resolver or an old resolver that lacks the record.",
          "A subdomain created by a smart contract or a wildcard resolver can resolve through the parent's resolver. In that case the registry resolver of the subdomain itself may be zero, and the client has to use ENSIP-10 wildcard resolution to ask the parent's resolver with the full name. A naive lookup that only checks the subdomain's own resolver returns nothing."
        ],
        code: {
          lines: [
            "// resolve a name with viem",
            "import { normalize } from \"viem/ens\";",
            "const address = await client.getEnsAddress({ name: normalize(\"alice.eth\") });",
            "",
            "// registry lookup: owner and resolver for the namehash",
            "const resolver = await ensRegistry.resolver(namehash(\"alice.eth\"));",
            "if (resolver === \"0x0000000000000000000000000000000000000000\") {",
            "  console.log(\"resolver not set\");",
            "}",
            "",
            "// then read the ETH coin type (60) from the resolver",
            "const addr = await publicResolver.addr(namehash(\"alice.eth\"), 60);"
          ]
        }
      },
      {
        h: "Fixing a name you own",
        ol: [
          "Open app.ens.domains and connect the owner wallet (or a manager approved for the name).",
          "Open the name's Records tab. If there is no resolver, set one to the current public resolver.",
          "Enter the ETH address in the address field and confirm the transaction. The record is stored in the resolver, not the registry.",
          "Wait for the transaction to confirm, then resolve the name again; clearing the client's cache or using another RPC can rule out a stale read."
        ],
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Resolver is 0x000...0", "No resolver recorded on the name", "Set the public resolver in the ENS app"],
            ["Resolver set, still nothing", "No ETH address record", "Add the address record"],
            ["Subdomain does not resolve", "Own resolver unset and wildcard not enabled", "Set resolver on the subdomain or enable wildcard resolution on the parent"],
            ["Resolves on one app, not another", "Client does not support wildcard / coin type", "Use a client that supports ENSIP-10 and the same coin type"],
            ["Resolves to an old address", "Record not updated after moving funds", "Update the address record"]
          ]
        }
      },
      {
        h: "Reverse resolution and primary names",
        p: [
          "Wallets show a name next to an address using reverse resolution: the address's reverse node (address.reverse) has a name record, and the forward resolution of that name has to point back to the same address for the client to trust it. If you set a primary name but the forward address does not match, wallets show the address instead. A resolver-not-set error on a reverse node is common after a name transfer; re-setting the primary name in the ENS app fixes it.",
          "ENS records can be set for other coin types, text records, avatars and content hashes. A name can resolve for ETH but not for SOL if only the ETH coin type is set; the resolver stores them separately under the coin type parameter."
        ]
      },
      {
        h: "Security notes",
        ul: [
          "<b>Do not trust a resolved name blindly.</b> A name's address can be changed by its owner at any time. For a payment, confirm the address and the name's owner; an attacker who takes over a name can point it to their address.",
          "<b>Use the ENS manager's official site.</b> A fake ENS app asking for a seed phrase or an unlimited approval is a phishing site.",
          "<b>Wildcard resolution depends on the resolver.</b> A parent resolver that advertises wildcard support can answer for subdomains; check that the resolver implements it before assuming a subdomain cannot be fixed."
        ],
        warn: "A name that resolves to an address is not a verification of who owns the address. Check the address on the ENS app and the transaction history before sending a large amount."
      }
    ],
    faq: [
      { q: "What does “resolver not set” mean on ENS?", a: "The ENS registry has the zero address as the resolver for that name. Without a resolver contract there is nothing to ask for an address record, so the name resolves to nothing." },
      { q: "How do I set a resolver for my ENS name?", a: "On app.ens.domains, open the name's Records tab, connect the owner wallet and set the public resolver, then add the ETH address record. Both steps are separate transactions." },
      { q: "Why does my ENS name not resolve even with a resolver?", a: "The resolver may have no address record for the ETH coin type, or the record is set for another coin type. Add the ETH address in the Records tab and confirm the transaction." },
      { q: "What is wildcard resolution in ENS?", a: "ENSIP-10 lets a parent's resolver answer for subdomains whose own resolver is unset, using the full name. A client that does not implement it will show the subdomain as not resolving." },
      { q: "What is reverse resolution?", a: "It is the lookup from an address to a name. A client shows a primary name only if the address's reverse record names a domain whose forward address record points back to the same address." }
    ],
    links: [
      { h: "/glossary/address-poisoning.html", t: "Address poisoning", d: "Why a name or a lookalike address in your history should be verified before sending." },
      { h: "/glossary/address-lookup-table.html", t: "Address formats across chains", d: "Why an ENS record is specific to a coin type and chain." },
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting tokens and lookalike addresses", d: "Unsolicited activity that tries to get you to copy an address from your history." },
      { h: "/glossary/fake-airdrop.html", t: "Phishing domains and fake apps", d: "ENS manager lookalike sites that steal a seed phrase." }
    ]
  },

  /* ------------------------------------------------------------------ 41 */
  {
    slug: "crypto-ledger-live-synchronization-error",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ledger · Ledger Live",
    question: "How do I fix a Ledger Live synchronization error?",
    shortQ: "A sync error means Ledger Live cannot fetch your accounts from its blockchain explorers, not that your funds are gone",
    title: "Ledger Live Synchronization Error: Fixes and Causes | AutoCat",
    desc: "Ledger Live sync errors come from network, time, cache or explorer outages. Your keys and balances live on-chain; here is the order to troubleshoot.",
    keywords: "ledger live synchronization error, ledger live sync error, ledger live not syncing, ledger live something went wrong, ledger live network error, ledger live cache, ledger live crypto assets sync, ledger live accounts not loading",
    lede: "Ledger Live does not hold your balances; it asks blockchain explorers and indexers for them and shows the result. A “synchronization error” or a spinning account means that request failed: the app could not reach an explorer, its cache is inconsistent, the system clock is off, or the explorer is down. Your keys stay on the hardware device and the balances stay on-chain.",
    short: [
      { b: "Your funds are on-chain.", t: "The device holds the keys and the chains hold the balances; Ledger Live is a viewer. A sync error cannot move or lose funds." },
      { b: "Check the network and clock.", t: "An inaccurate system clock breaks TLS requests to explorers; a VPN, firewall or proxy can block the sync endpoints." },
      { b: "Clear the cache before reinstalling.", t: "Ledger Live's cache can go stale after an update or an explorer change; clearing it rebuilds the account list from the chain." }
    ],
    blocks: [
      {
        h: "The usual causes in order",
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["All accounts spin, then error", "No internet or explorer blocked", "Check connection, disable VPN/proxy, try another network"],
            ["One account fails, others sync", "That chain's explorer is down or rate-limited", "Wait or change the explorer in Ledger Live settings"],
            ["Error after an app update", "Stale cache or database", "Clear cache in Settings > Help; restart Ledger Live"],
            ["Wrong date/time", "TLS certificate validation fails", "Set the computer clock to automatic"],
            ["Device not recognised", "USB cable, port, or another app using the device", "Close other wallet apps, try another cable/port"],
            ["“Something went wrong” on launch", "Corrupted app data", "Reinstall Ledger Live after a backup check; accounts restore from the device"]
          ]
        },
        note: "Reinstalling Ledger Live does not wipe the device. Your accounts are rediscovered by connecting the unlocked device and adding accounts from its apps."
      },
      {
        h: "Clearing the cache and changing explorers",
        p: [
          "Ledger Live has a cache and a settings page that lists the explorer used for each blockchain. If the default explorer is having an outage, switching to another available explorer for that chain can restore sync. The cache clear is under Settings then Help (or About depending on version) and requires a restart. On mobile, clearing the app's data or reinstalling also rebuilds the cache, but the device still needs to be connected to re-add accounts.",
          "If only one chain is failing, compare the chain's own explorer in a browser. If the explorer website shows your address and balance, the chain is fine and the problem is between Ledger Live and its explorer. If the explorer itself is down, no settings change will help until it returns."
        ],
        code: {
          lines: [
            "// no code is needed for the app fix, but a quick independent check:",
            "//   1. open the chain's official explorer in a browser",
            "//   2. search your account address (public, from Ledger Live's account details)",
            "//   3. confirm the transaction history and balance are visible there",
            "// if yes -> Ledger Live sync/explorer issue, not a lost balance"
          ]
        }
      },
      {
        h: "When the device itself is the problem",
        ul: [
          "<b>Device firmware or app out of date.</b> Update Ledger Live, then update the device firmware and the coin app; a new chain upgrade can require both.",
          "<b>USB connection.</b> A cable that only charges, a hub, or another program holding the device (MetaMask, Rabby) can block Ledger Live. Close other wallet apps and use a direct port.",
          "<b>Unlocked and open app.</b> The device must be unlocked and the right coin app open for the account to refresh; otherwise Ledger Live may show a connection error.",
          "<b>Genuine device check.</b> Ledger Live verifies the device's authenticity; if it reports a device not genuine, do not enter the recovery phrase anywhere and contact official Ledger support."
        ],
        warn: "Ledger support never asks for your 24-word recovery phrase, even to fix a sync error. Anyone in chat or email requesting it, or a screen share to 'repair' the app, is a scammer."
      },
      {
        h: "The recovery phrase is not affected",
        p: [
          "If Ledger Live is completely unusable, the accounts can be restored in another wallet that supports the same derivation paths by connecting the Ledger device, or by restoring from the recovery phrase in an emergency. Restoring from a phrase creates a copy of the keys in whatever wallet you use, which is why the phrase should stay offline and only be entered on a device you trust. For everyday sync problems, fixing the app is safer than restoring the phrase anywhere.",
          "A Ledger Live sync error is not a sign of a hack by itself. Check the on-chain address on an explorer; if the balance and history match what you expect, nothing has moved. If they do not, look at the transactions and then contact support through the official Ledger website."
        ]
      }
    ],
    faq: [
      { q: "Are my funds safe during a Ledger Live sync error?", a: "Yes. Your keys are on the hardware device and your balances are on-chain. Ledger Live is only a viewer; a sync error means it could not fetch the account data, not that anything moved." },
      { q: "How do I clear the cache in Ledger Live?", a: "Open Settings, go to the Help (or About) section and choose Clear cache, then restart the app. The app rebuilds the account list from the blockchain and your device." },
      { q: "Why does Ledger Live fail to sync only one coin?", a: "That chain's explorer or indexer may be down or rate-limiting the app. Check the chain on its own explorer and, if available, switch the explorer for that coin in Ledger Live's settings." },
      { q: "Does reinstalling Ledger Live erase my accounts?", a: "No. The accounts live on the device and the blockchain. After reinstalling, connect the unlocked device and add the accounts again; Ledger Live rediscover them and their history." },
      { q: "Will Ledger support ask for my recovery phrase to fix this?", a: "Never. Ledger support will not ask for the 24 words or a screen share to enter them. Any message that does is a phishing attempt; use only the official support site." }
    ],
    links: [
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError on Solana", d: "When the device is connected but the transaction app cannot reach it, a different error from a Ledger Live sync failure." },
      { h: "/qa/crypto-hardware-wallet-contract-data-disabled.html", t: "Contract data or blind signing disabled", d: "The device setting that blocks contract transactions even when Ledger Live is synced." },
      { h: "/glossary/blind-signing.html", t: "Ledger and clear signing", d: "How the device displays what it is asked to sign and when blind signing is needed." },
      { h: "/glossary/fake-airdrop.html", t: "Fake Ledger support scams", d: "Phishing sites and messages that impersonate wallet support to get the recovery phrase." }
    ]
  },

  /* ------------------------------------------------------------------ 42 */
  {
    slug: "crypto-trezor-passphrase-hidden-wallet",
    group: "crypto",
    date: "2026-12-20",
    tag: "Trezor · passphrase",
    question: "Why does my Trezor show an empty wallet after I enter my seed phrase or passphrase?",
    shortQ: "A passphrase opens a separate hidden wallet; the same seed with a different passphrase gives a different set of addresses",
    title: "Trezor Passphrase Hidden Wallet Empty: What Happened | AutoCat",
    desc: "Trezor's passphrase is a 25th word that derives an entirely different wallet from the same seed. A wrong passphrase, or none, shows a different wallet.",
    keywords: "trezor passphrase hidden wallet, trezor empty wallet after passphrase, trezor 25th word, trezor hidden wallet empty, trezor passphrase forgot, trezor standard wallet vs hidden, bip39 passphrase, trezor seed empty",
    lede: "A hardware wallet's recovery phrase (12, 20 or 24 words) is a seed. Trezor can also apply a passphrase — sometimes called the 25th word — which is mixed into the seed derivation. The same 24 words with passphrase A and with passphrase B produce two completely unrelated wallets. Entering a passphrase that differs by one character, or not entering the one you used before, opens an empty wallet that is technically valid but is not the one holding your funds.",
    short: [
      { b: "The passphrase is a 25th word.", t: "It is not stored on the device and not part of the recovery phrase. It is entered at each session to derive the hidden wallet." },
      { b: "Different passphrase, different wallet.", t: "A single character change produces entirely different addresses with zero balance. There is no error and no 'wrong passphrase' message." },
      { b: "Off by default.", t: "Trezor Suite's standard wallet is the no-passphrase derivation. A hidden wallet exists only when you enter a passphrase." }
    ],
    blocks: [
      {
        h: "How the passphrase changes the wallet",
        p: [
          "BIP-39 derives the seed from the mnemonic plus an optional passphrase salt. Trezor implements that optional passphrase as the hidden wallet feature. When you enter a passphrase, the device derives keys from that combined seed; the addresses, balances and transaction history belong to that derivation. The device does not store the passphrase, so the next time you connect it asks for the standard wallet (no passphrase) or a hidden wallet (passphrase).",
          "If you set a passphrase once and later connect and choose the standard wallet, you will see an empty wallet and might think the funds are gone. They are in the hidden wallet derived from the passphrase. Conversely, entering a wrong passphrase opens a different empty wallet without any warning; the device cannot know the passphrase is wrong because any passphrase is valid."
        ],
        code: {
          lines: [
            "// the derivation is the same for every wallet following BIP-39:",
            "//   seed = PBKDF2-HMAC-SHA512(mnemonic, \"mnemonic\" + passphrase, 2048)",
            "//   then BIP-32 / SLIP-0010 paths derive the accounts",
            "// passphrase \"\"        -> standard wallet",
            "// passphrase \"myword\"  -> hidden wallet with completely different keys",
            "// a one-character difference produces a different, also empty, wallet"
          ]
        }
      },
      {
        h: "What to check",
        table: {
          head: ["Situation", "Likely cause", "What to do"],
          rows: [
            ["Empty after connecting", "Trezor Suite opened the standard wallet instead of the hidden one", "Choose hidden wallet and enter the passphrase"],
            ["Hidden wallet empty", "Passphrase typo or wrong layout", "Re-enter exactly; check case, spaces and keyboard layout"],
            ["Forgot the passphrase", "There is no recovery for it", "Try variations you may have used; without it the hidden wallet is unrecoverable by design"],
            ["Restored seed on another device shows empty", "The other wallet asked for no passphrase or a different one", "Enable passphrase on the other wallet and enter the same phrase"],
            ["Passphrase is case-sensitive", "Mobile keyboard capitalised the first letter", "Enter it again checking case and symbols"]
          ]
        },
        note: "The passphrase is not stored in the device backup and cannot be recovered by support. Treat it as part of the key; back it up separately from the seed."
      },
      {
        h: "Passphrase, PIN and seed are three different things",
        ul: [
          "<b>Seed phrase:</b> the 12 to 24 words that back up the wallet. It restores the standard wallet and is the basis for any passphrase wallet.",
          "<b>Passphrase:</b> an optional string added to the seed to open a hidden wallet. It is never stored; the same seed plus different passphrases gives different wallets.",
          "<b>PIN:</b> a device unlock code. It protects access to the device but plays no part in deriving addresses.",
          "<b>Trezor Suite remember option:</b> on a computer you can ask the app to remember the passphrase for a session; on the device it is re-entered. Clearing the app's setting makes it ask again."
        ],
        warn: "A passphrase that is forgotten cannot be reset by Trezor support. Anyone offering to recover a hidden wallet passphrase is a scammer. Write the passphrase down and store it separately from the seed, not in a photo or password manager on a phone."
      },
      {
        h: "The hidden-wallet warning is expected",
        p: [
          "Trezor shows a warning that the passphrase opens a hidden wallet whose passphrase you must remember. That is not an error; it is the feature's only safety rail. If you are entering a passphrase for the first time, you are creating a new wallet: any funds sent to it are accessible only with the same seed and the same passphrase.",
          "For a multisig or a Shamir backup, the passphrase behaves the same way: it is applied on top of the recovered seed. A share-based backup still needs the same passphrase to reach the same hidden wallet.",
          "If a device is lost, the seed plus the passphrase restore the hidden wallet. If the seed is lost and only the passphrase remains, there is no recovery. Back up both separately."
        ]
      }
    ],
    faq: [
      { q: "Why does my Trezor show 0 balance after entering the seed?", a: "The device is showing the standard wallet (no passphrase) or a hidden wallet with a wrong passphrase. The same seed produces different addresses with a different passphrase, so the funded wallet appears only with the exact passphrase you used." },
      { q: "Can I recover a forgotten Trezor passphrase?", a: "No. The passphrase is not stored anywhere and any string is a valid passphrase, so there is no way to tell a wrong one from a new empty wallet. Try the variants you might have used; if none match, the hidden wallet's funds are inaccessible." },
      { q: "Is the Trezor passphrase the same as the PIN?", a: "No. The PIN unlocks the device; the passphrase is a BIP-39 25th word mixed into the seed to derive a hidden wallet. The PIN does not change addresses." },
      { q: "Does Trezor Suite remember my passphrase?", a: "On desktop you can opt to remember it for a session or store it in the app's settings; by default it is asked each time. On the device itself it is never stored. If you are asked again and enter nothing, you land in the standard wallet." },
      { q: "Is a hidden wallet more secure than a standard wallet?", a: "It separates funds behind a secret only you know, which can help against someone who has your seed phrase but not the passphrase. It also adds a permanent risk of losing the passphrase itself, since no one can recover it." }
    ],
    links: [
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "The same phenomenon from derivation paths: one phrase, different paths and wallets." },
      { h: "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", t: "BIP-39 invalid checksum", d: "How the last word carries a checksum, and why a mistyped seed is rejected rather than opening an empty wallet." },
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed phrase typed on a phishing site", d: "What to do if the words left your hands, and why no legitimate app asks for them in a browser." },
      { h: "/glossary/fake-airdrop.html", t: "Phishing and fake wallet apps", d: "Fake apps that mimic a wallet and ask for the seed or passphrase." }
    ]
  },

  /* ------------------------------------------------------------------ 43 */
  {
    slug: "crypto-metamask-pending-transaction-cancel-nonce",
    group: "crypto",
    date: "2026-12-20",
    tag: "MetaMask · transactions",
    question: "How do I cancel or speed up a stuck pending MetaMask transaction?",
    shortQ: "Replace it with a new transaction using the same nonce and a higher gas fee, or a 0-value transfer to yourself to cancel",
    title: "Cancel or Speed Up a Pending MetaMask Transaction | AutoCat",
    desc: "A pending transaction holds a nonce. MetaMask can cancel it with a 0-ETH self-transfer at the same nonce and a higher fee, or speed it up with the same nonce.",
    keywords: "metamask stuck transaction, cancel pending metamask, metamask speed up, metamask nonce replacement, stuck eth transaction, metamask cancel transaction, replace transaction nonce, pending transaction stuck",
    lede: "Every Ethereum transaction from an account has a nonce, a counter that increases by one for each confirmed transaction. A pending transaction with nonce N blocks later transactions from that account (nonce N+1) until it either confirms or is replaced. MetaMask's Speed up and Cancel buttons send a replacement with the same nonce and a higher fee. If they are unavailable, a replacement transaction can be built manually.",
    short: [
      { b: "Same nonce replaces the old one.", t: "A replacement must use the same nonce and a gas fee high enough for miners to prefer it; the first one to confirm wins." },
      { b: "Cancel sends 0 ETH to yourself.", t: "A 0-value self-transfer at the same nonce replaces the stuck transaction instead of executing it." },
      { b: "Speed up re-sends the same call.", t: "It is the same transaction with a higher max fee and priority fee; the nonce does not change." }
    ],
    blocks: [
      {
        h: "Using MetaMask's own buttons",
        p: [
          "Open MetaMask's Activity tab, select the pending transaction and use Speed up or Cancel. MetaMask creates a new transaction with the same nonce and a higher fee, asks you to confirm it, and broadcasts it. If the network accepts the replacement, the old transaction is dropped and the new one confirms (the cancel one does nothing except consume gas). The old transaction may still appear in the list as dropped or replaced.",
          "The buttons only work while the transaction is still in the mempool and the account's nonce has not advanced. If a later transaction has already used nonce N+1 or the pending one is old enough to be dropped, the options may be unavailable. In that case the transaction either already confirmed or the wallet needs a manual nonce reset."
        ],
        code: {
          lines: [
            "// what a cancel transaction is:",
            "//   to:    your own address",
            "//   value: 0 ETH",
            "//   nonce: the stuck transaction's nonce",
            "//   maxFeePerGas / maxPriorityFeePerGas: high enough to be mined",
            "",
            "// what a speed-up is: the same to/value/data as the stuck transaction,",
            "// same nonce, higher fee.",
            "",
            "// check the nonce MetaMask is using:",
            "//   Activity -> pending tx -> details; or eth_getTransactionCount(address, \"pending\")"
          ]
        }
      },
      {
        h: "Why a transaction stays pending",
        table: {
          head: ["Cause", "Symptom", "Fix"],
          rows: [
            ["Gas fee below the network's base fee", "Stuck at pending, base fee rising", "Speed up with a higher max fee"],
            ["Gas limit too low", "Pending then fails out-of-gas when mined", "Cancel if you do not want it to execute"],
            ["Nonce gap", "A later nonce confirms before an earlier one", "Wait for the gap to fill or replace the missing nonce"],
            ["Network / RPC not syncing", "MetaMask shows pending but explorer shows nothing", "Check the transaction hash on Etherscan; switch RPC"],
            ["Dropped from mempool", "Pending for hours with no hash on explorer", "Reset the account in MetaMask's advanced settings"]
          ]
        },
        note: "A transaction that has a hash on the explorer is in the network's view. One with no hash anywhere was never broadcast and can be reset from the wallet."
      },
      {
        h: "Manual replacement and nonce reset",
        p: [
          "If MetaMask's buttons are unavailable, enable Advanced settings in MetaMask's settings to expose the nonce field when sending a transaction (or use a custom RPC and a tool such as a block explorer's write contract page). Read the pending nonce with <code>eth_getTransactionCount(address, \"pending\")</code>, then send a 0-value transfer to your own address with that nonce and a fee above the network's current base fee. Only one transaction with a given nonce can confirm.",
          "If MetaMask's local nonce is out of sync (it thinks nonce N is pending while the network has already moved on), the Advanced settings have a Clear activity tab data or Reset account option. It does not affect funds or keys; it clears the wallet's local transaction history and nonce cache so it refetches from the network."
        ]
      },
      {
        h: "Speeding up versus waiting",
        ul: [
          "<b>Wait if the fee is close.</b> A transaction with a fee just under the base fee can confirm when the base fee falls; replacing it costs gas for the replacement too.</b>",
          "<b>Cancel only if you no longer want it.</b> A cancel still costs gas; if the original was a swap that already moved in your favor, replacing it can be the wrong choice.",
          "<b>Check the swap deadline.</b> A DEX swap has a deadline; a replacement that confirms after the deadline reverts and still costs gas.",
          "<b>Ethereum L2s differ.</b> Arbitrum, Base and Optimism have low fees and fast blocks; a pending transaction there is more often an RPC display problem than a fee problem."
        ],
        warn: "Do not send a second transaction with a higher nonce to 'push through' a stuck one unless you understand nonces; a nonce gap can leave you with several pending transactions that all resolve at once. Cancel or speed up the lowest pending nonce first."
      }
    ],
    faq: [
      { q: "Does cancelling a pending transaction cost gas?", a: "Yes. The cancel is a real transaction (0 ETH to yourself at the same nonce) that is mined and pays gas. If it confirms, the original transaction does not execute." },
      { q: "What happens if both the original and the cancel are mined?", a: "Only one transaction can use a given nonce. Once one is confirmed, the other is invalid and dropped. The confirmed one decides the outcome." },
      { q: "Why can't I see the Cancel button in MetaMask?", a: "The button appears only for transactions still in the mempool with a replaceable nonce. If the transaction was dropped, already confirmed or the account's nonce moved on, it disappears. A manual nonce reset or replacement is then the route." },
      { q: "What is a nonce gap?", a: "A later transaction confirmed while an earlier nonce is still pending, leaving the earlier one unconfirmed. The chain will not confirm nonce N+1 before nonce N, so everything waits until N fills." },
      { q: "Does resetting the MetaMask account delete my funds?", a: "No. Clear activity tab data only clears the wallet's local transaction history and nonce cache. Keys and on-chain balances are untouched; the wallet refetches activity from the network." }
    ],
    links: [
      { h: "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html", t: "MetaMask nonce too low", d: "The error that appears when a replacement uses an old nonce, and how to read the pending nonce." },
      { h: "/qa/crypto-metamask-gas-estimation-failed.html", t: "MetaMask gas estimation failed", d: "Why a transaction cannot be built when the node cannot estimate its gas." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "The fee fields a replacement raises, and what an underfunded account looks like." },
      { h: "/qa/crypto-ethereum-transaction-out-of-gas.html", t: "Out of gas on Ethereum", d: "What happens when a pending transaction is mined with too low a gas limit." }
    ]
  },

  /* ------------------------------------------------------------------ 44 */
  {
    slug: "crypto-erc20-transfer-from-exceeds-allowance",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · ERC-20",
    question: "What does “ERC20: transfer amount exceeds allowance” mean?",
    shortQ: "A contract tried to move more of your token than you approved to it",
    title: "ERC-20 “Transfer Amount Exceeds Allowance” Fix | AutoCat",
    desc: "transferFrom checks the owner's allowance to the spender. The error means the approval is missing, too small or already spent; approve the spender again.",
    keywords: "erc20 transfer amount exceeds allowance, transferfrom exceeds allowance, insufficient allowance erc20, usdt approve error, token allowance too low, uniswap insufficient allowance, erc20 approve first, allowance 0 error",
    lede: "ERC-20 tokens do not let a contract pull tokens from your wallet by default. You set an allowance with approve(spender, amount), and the spender calls transferFrom(owner, to, amount), which checks that the allowance is at least the amount. The revert “ERC20: transfer amount exceeds allowance” means the check failed — usually because the approval was never given, was given to a different contract, or was already used up.",
    short: [
      { b: "The spender must be approved.", t: "The allowance is per owner, per spender and per token. Approving router A does not approve router B or a new router address." },
      { b: "Allowance can be used up.", t: "A bounded approval decreases with each transferFrom; after a few trades the remaining allowance is less than the next amount." },
      { b: "Approve the exact spender.", t: "Approve the contract that calls transferFrom, not the website's address or a different router version; then retry the transaction." }
    ],
    blocks: [
      {
        h: "How the check works",
        p: [
          "The token contract stores <code>allowance[owner][spender]</code>. <code>transferFrom(owner, to, amount)</code> requires <code>msg.sender</code> to be the spender and the allowance at least <code>amount</code>, then transfers and (for most tokens) decreases the allowance. If the allowance is zero, the call reverts with the allowance message. Some tokens (USDT on Ethereum) do not return a boolean from approve and require setting the old allowance to zero before a new non-zero value in the same or a previous transaction.",
          "A common case is a router upgrade: the DEX moved to a new router contract address, and your old approval was to the previous one. The new router's transferFrom sees zero allowance and reverts. Another is a wallet that shows the token but not the spender; the transaction data names the spender, and reading it in the explorer shows which contract needs the approval."
        ],
        code: {
          lines: [
            "// check the allowance before approving",
            "const token = new Contract(tokenAddress, ERC20_ABI, signer);",
            "const current = await token.allowance(owner, spender);",
            "console.log(current.toString());",
            "",
            "// approve the spender (exact amount or MaxUint256)",
            "await token.approve(spender, MaxUint256);",
            "",
            "// USDT-style tokens: approve 0 first, then the new amount",
            "await token.approve(spender, 0);",
            "await token.approve(spender, amount);"
          ]
        }
      },
      {
        h: "Where the allowance error shows up",
        table: {
          head: ["Message", "Token or context", "Fix"],
          rows: [
            ["ERC20: transfer amount exceeds allowance", "OpenZeppelin-style ERC-20", "Approve the spender for at least the amount"],
            ["Insufficient allowance / allowance", "Various tokens", "Same: check spender and amount"],
            ["SafeERC20: low-level call failed", "A failed approval or transfer wrapped by a protocol", "Check the token's approve behavior and allowance"],
            ["UNPREDICTABLE_GAS_LIMIT", "Ethers.js estimation when the tx would revert", "Simulate and read the revert reason from the token"],
            ["USDT: approve from non-zero to non-zero", "Tether on Ethereum", "Set allowance to 0 first, then approve"]
          ]
        },
        note: "The error is about the allowance, not your token balance. A wallet with enough tokens can still fail this check while the spender has no permission."
      },
      {
        h: "Why the allowance can be smaller than expected",
        ul: [
          "<b>Exact approvals.</b> If the dApp approved exactly the previous trade amount, the allowance is now zero; the next trade needs a new approval.",
          "<b>Partial use.</b> A fund or contract may have spent part of an unlimited approval on an earlier action, leaving less than the new amount.",
          "<b>Different spender.</b> Permit2, a router v2 vs v3, a bridge adapter and a multicall contract are different addresses. Approving one does not approve another.",
          "<b>Revoked approval.</b> A revocation set the allowance to zero; the dApp needs to request a new approval."
        ]
      },
      {
        h: "Approving safely",
        p: [
          "Approve only the contract you are about to use, and read the spender address on the approval screen. An unlimited approval is convenient but stays valid indefinitely, as this site's approval guide explains; a bounded approval for one trade limits exposure. If a site asks you to approve a spender you do not recognise or a token you did not intend to trade, reject the request.",
          "After a failed transaction, wait for the approval transaction to confirm before sending the swap again. Sending both immediately can make the swap run before the approval is mined, and it reverts with the same allowance error."
        ],
        warn: "A site that tells you to 'approve' by transferring tokens to an address, or asks for your seed phrase to fix an allowance, is not an ERC-20 approval. The approve function is a contract call from your wallet, never a transfer or a seed entry."
      }
    ],
    faq: [
      { q: "Why does it say exceeds allowance when I have enough tokens?", a: "The check is about permission, not balance. The token contract only lets the spender move an amount you approved to that spender. Approve the exact contract that is calling transferFrom." },
      { q: "How do I fix “transfer amount exceeds allowance” on Uniswap?", a: "Approve the Uniswap router contract that the swap uses, for at least the swap amount, and wait for the approval to confirm. If you approved a different router version or Permit2, approve the current spender shown in the approval prompt." },
      { q: "Do I need to approve again after every trade?", a: "Only if you gave a bounded approval that is now used up. An unlimited approval stays valid until you revoke it, so later trades do not need another approval." },
      { q: "Why does USDT require approve(0) first?", a: "Tether's contract on Ethereum rejects changing a non-zero allowance directly to another non-zero value as a safety measure. Setting it to zero first, then to the new amount, works." },
      { q: "Does revoking an approval stop the error?", a: "Revoking sets the allowance to zero, which causes the error until you approve again. Revoke approvals you no longer want and approve the current spender only when you are about to use it." }
    ],
    links: [
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "Allowance, transferFrom, bounded against unlimited, and how a spender is approved." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Revoke an unlimited approval", d: "How to set an allowance back to zero, and the risks of leaving one open." },
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Permit2 signature errors", d: "When the approval is a signature rather than an approve transaction." },
      { h: "/qa/crypto-metamask-gas-estimation-failed.html", t: "Gas estimation failed", d: "How a revert inside estimation appears in MetaMask before the transaction is sent." }
    ]
  },

  /* ------------------------------------------------------------------ 45 */
  {
    slug: "crypto-solidity-arithmetic-overflow-panic-0x11",
    group: "crypto",
    date: "2026-12-20",
    tag: "Solidity · errors",
    question: "What is Solidity panic 0x11, and why does my contract revert with arithmetic overflow?",
    shortQ: "Since Solidity 0.8, arithmetic is checked and an overflow or underflow reverts with Panic(0x11)",
    title: "Solidity Panic 0x11: Arithmetic Overflow and Underflow | AutoCat",
    desc: "Solidity 0.8+ reverts with Panic(0x11) on overflow or underflow, selector 0x4e487b71. Here are the panic codes, the cause and the checked/unchecked fix.",
    keywords: "solidity panic 0x11, arithmetic overflow solidity, solidity overflow underflow, panic code 0x11, 0x4e487b71, solidity 0.8 checked arithmetic, unchecked block, safe math solidity, evm revert panic",
    lede: "Before Solidity 0.8, integer overflow wrapped silently around and libraries such as SafeMath were needed to catch it. From 0.8 the compiler inserts checks on every arithmetic operation: if a uint8 of 255 is incremented or a subtraction would go below zero, the contract reverts with a Panic error whose code is 0x11. The revert data is tiny — a selector and the code — and reading it tells you exactly what happened.",
    short: [
      { b: "0x11 means overflow or underflow.", t: "Panic code 0x11 is raised when a checked arithmetic operation overflows or underflows; division by zero is the separate code 0x12." },
      { b: "The revert data has a selector.", t: "Panic(uint256) has selector <code>0x4e487b71</code> followed by the 32-byte code, so the full data is <code>0x4e487b71</code> + ...0011." },
      { b: "unchecked opts out per block.", t: "An <code>unchecked { }</code> block skips the checks for gas savings, but only where a proof shows the operation cannot overflow." }
    ],
    blocks: [
      {
        h: "The panic codes",
        table: {
          head: ["Code", "Name", "Cause"],
          rows: [
            ["0x00", "Generic compiler panic", "Compiler-inserted panic with no specific reason"],
            ["0x01", "Assert", "An <code>assert(condition)</code> failed"],
            ["0x11", "Arithmetic overflow/underflow", "Checked add, sub, mul or negation went out of range"],
            ["0x12", "Division by zero", "Integer division or modulo by zero"],
            ["0x21", "Invalid enum conversion", "An enum value outside its defined range"],
            ["0x22", "Incorrect storage encoding", "A storage byte array or value is malformed"],
            ["0x31", "Pop on empty array", "Array pop() on an empty array"],
            ["0x32", "Array out of bounds", "Index greater than or equal to the length"],
            ["0x41", "Out of memory", "Allocating more memory than the EVM allows"],
            ["0x51", "Zero-initialized function pointer", "Calling an unset internal function pointer"]
          ]
        },
        note: "The selector for Panic is 0x4e487b71. A revert with data 0x4e487b710000000000000000000000000000000000000000000000000000000000000011 is Panic(0x11)."
      },
      {
        h: "Finding the operation that overflowed",
        p: [
          "The revert data does not say which line overflowed, only the category. To locate it, run the transaction in a fork or with a debugger that traces opcodes, or add require statements with custom errors around the suspects. Common causes in real contracts: subtracting a fee from an amount that is smaller than the fee, multiplying two large uint256 values for a price quote, casting a larger type to a smaller one (the compiler truncates a cast, but a checked downcast helper may revert), and using block.timestamp arithmetic on a value that can be in the past.",
          "Solidity's cast between integer sizes does not check by default: <code>uint8(uint256(300))</code> truncates to 44 without a panic. The checks apply to arithmetic operators on a type, so an overflow found at a boundary often involves a subtraction that should have been an addition or an amount that was already deducted."
        ],
        code: {
          lines: [
            "// Solidity 0.8: this reverts with Panic(0x11) when amount > balance",
            "function withdraw(uint256 amount) external {",
            "    balance[msg.sender] -= amount;   // underflow if amount > balance",
            "    token.transfer(msg.sender, amount);",
            "}",
            "",
            "// guarded version with a custom error",
            "error InsufficientBalance(uint256 available, uint256 requested);",
            "function withdrawChecked(uint256 amount) external {",
            "    uint256 b = balance[msg.sender];",
            "    if (amount > b) revert InsufficientBalance(b, amount);",
            "    unchecked { balance[msg.sender] = b - amount; } // safe: amount <= b",
            "    token.transfer(msg.sender, amount);",
            "}"
          ]
        }
      },
      {
        h: "When unchecked is safe",
        ul: [
          "<b>Loop counters with a known bound.</b> <code>for (uint256 i; i &lt; n; ++i)</code> cannot overflow if n is small, though the loop's gas is the real concern.",
          "<b>After an explicit guard.</b> If the code checked <code>amount &lt;= balance</code>, the subtraction cannot underflow; an unchecked subtraction saves the check gas.",
          "<b>Modular arithmetic.</b> A hash or a bit-packing routine that intentionally wraps can use unchecked; the wrap is part of the algorithm.",
          "<b>Not for user input.</b> An unchecked block around a value a user controls is where overflow bugs become exploitable, as with token balances that can wrap to a huge number."
        ],
        warn: "An unchecked block that is wrong does not revert; it silently produces a wrapped value, which can be much worse than a revert. Only remove a check when there is a proof that the operation is in range."
      },
      {
        h: "What a user sees in their wallet",
        p: [
          "A wallet or explorer usually shows the revert as “execution reverted” with the hex data, or decodes it to “Panic: arithmetic overflow”. A DEX or a contract call that fails this way may be a bug in the contract's arithmetic or a legitimate guard on a value the user entered (for example an amount larger than a maximum). Before retrying, check whether the input is within the contract's limits; if it is and the transaction still panics, the contract has an overflow bug and the correct action is to report it rather than retry.",
          "The same transaction can panic only for some users if a value depends on state: a reward calculation that subtracts a claim from a pool with less accrued than expected, or a fee that exceeds a tiny amount. Test with a small value first when using a new contract."
        ]
      }
    ],
    faq: [
      { q: "What does Solidity panic 0x11 mean?", a: "An arithmetic operation overflowed or underflowed in code compiled with Solidity 0.8 or later, where arithmetic is checked by default. The contract reverted with Panic(0x11) before the bad value could be stored." },
      { q: "How do I decode a Panic revert?", a: "The revert data begins with 0x4e487b71 (the selector for Panic(uint256)) followed by a 32-byte code. The last byte(s) hold the code: 0x11 overflow, 0x12 division by zero, 0x32 array out of bounds, and so on." },
      { q: "Is overflow still possible in Solidity 0.8?", a: "Yes, inside an explicit unchecked block, or through an unchecked cast that truncates a larger type. The default operators on a type are checked, but the programmer can opt out." },
      { q: "Should I use SafeMath with Solidity 0.8?", a: "No, checked arithmetic is built in. SafeMath is only needed for older compiler versions; using it in 0.8 adds redundant checks and gas cost." },
      { q: "Why did my transaction revert with arithmetic overflow when the numbers are small?", a: "The overflowing operation may be a subtraction with the operands in the opposite order, a timestamp or block number assumption, or a value computed from decimals. Trace the transaction or add guards to find the exact line." }
    ],
    links: [
      { h: "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", t: "ERC-20 allowance errors", d: "Another common ERC-20 revert that has nothing to do with arithmetic." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "Why a reverted transaction still costs gas, and why simulations help before sending." },
      { h: "/qa/crypto-metamask-execution-reverted.html", t: "MetaMask execution reverted", d: "How a revert reaches the wallet and what the data means." },
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Permit2 and signature validation", d: "The other EVM revert family: a signature or deadline check rather than arithmetic." }
    ]
  },

  /* ------------------------------------------------------------------ 46 */
  {
    slug: "crypto-wrapped-eth-weth-unwrap-gas",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · WETH",
    question: "Why do I have WETH instead of ETH, and how do I unwrap it?",
    shortQ: "WETH is an ERC-20 wrapper around ETH; unwrapping calls withdraw() on the WETH contract and costs gas",
    title: "WETH to ETH: How to Unwrap and Why It Costs Gas | AutoCat",
    desc: "WETH is an ERC-20 token backed 1:1 by ETH. DeFi uses it because ETH is not ERC-20. Unwrapping sends withdraw() on the WETH contract and returns ETH.",
    keywords: "weth to eth, unwrap weth, weth unwrap gas, wrapped eth, weth contract withdraw, weth deposit, eth vs weth, weth on arbitrum base, convert weth to eth",
    lede: "ETH is the native asset of Ethereum and EVM chains, and it is not an ERC-20 token: it has no transfer or approve functions. DeFi protocols expect ERC-20 tokens, so they use WETH, a contract that holds ETH and issues an ERC-20 token one-to-one. Swapping ETH into a pool therefore wraps it first; when a trade returns WETH to your wallet, unwrapping is a contract call that sends ETH back.",
    short: [
      { b: "WETH is 1:1 backed by ETH.", t: "The WETH contract holds the ETH and mints the token; deposit() wraps ETH, withdraw(amount) burns the token and returns the ETH." },
      { b: "Unwrapping is a transaction.", t: "Call <code>WETH.withdraw(amount)</code> from the owning wallet; it costs gas like any contract call." },
      { b: "Each chain has its own WETH.", t: "Ethereum, Arbitrum, Base and Optimism each have a WETH contract at a different address; WETH on one chain is not WETH on another." }
    ],
    blocks: [
      {
        h: "Wrapping and unwrapping",
        p: [
          "On Ethereum the WETH9 contract is at 0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2. Calling <code>deposit()</code> with a value of ETH mints the same amount of WETH to the sender. Calling <code>withdraw(amount)</code> burns that amount of WETH and sends the ETH to the caller. The two calls are the whole wrapper; there is no fee and no price difference beyond gas. Many DEX routers wrap and unwrap inside the swap so a user sees native ETH only in the gas balance.",
          "On L2s the wrapped native token has the same idea at a different address. Some L2s also have a standard ERC-20 WETH that is not the wrapped native (for example a bridged WETH), so read the token contract address before wrapping or unwrapping. A token that calls itself WETH but has a different address is not the wrapper."
        ],
        code: {
          lines: [
            "// WETH9 on Ethereum",
            "const WETH = \"0xC02aaA39b223FE8D0A0e5C4F27eAD9083C756Cc2\";",
            "const weth = new Contract(WETH, [\"function deposit() payable\", \"function withdraw(uint256)\", \"function balanceOf(address) view returns (uint256)\"], signer);",
            "",
            "// wrap 0.1 ETH",
            "await weth.deposit({ value: parseEther(\"0.1\") });",
            "",
            "// unwrap all WETH back to ETH",
            "const bal = await weth.balanceOf(signer.address);",
            "await weth.withdraw(bal);"
          ]
        }
      },
      {
        h: "Why you ended up with WETH",
        table: {
          head: ["Action", "Why the result was WETH", "How to unwrap"],
          rows: [
            ["Swapped ETH for a token on a DEX", "The router wrapped the input and returned the output as WETH in some routes", "Call WETH.withdraw for the balance, or use a router option that unwraps"],
            ["Provided liquidity in an ETH/WETH pool", "The pool's token side is WETH", "Remove liquidity, then unwrap the WETH side"],
            ["Received from a contract or another wallet", "The sender sent the ERC-20 WETH contract's token", "Unwrap in a wallet that supports it, or call withdraw"],
            ["Claimed a reward or airdrop", "Many rewards are paid in WETH", "Unwrap via the token contract or a DEX interface"],
            ["Swapped on an L2", "The L2's WETH address is a different contract", "Use the L2's own WETH contract"]
          ]
        },
        note: "Some wallets display WETH under a WETH token entry, not as ETH. If the native ETH balance looks lower than expected after a swap, check the WETH token balance first."
      },
      {
        h: "The gas cost of unwrapping",
        p: [
          "Unwrapping sends an ERC-20 transfer-like call to the WETH contract that burns the token and makes an ETH transfer, so it uses more gas than a plain ETH send (roughly 30,000 to 50,000 gas depending on whether the storage slot is cleared to zero). On Ethereum mainnet at a busy time that can be a few dollars; on an L2 it is cents. A DEX interface may offer to unwrap automatically when you remove liquidity, which saves a separate transaction.",
          "A contract cannot receive ETH from withdraw unless it can accept it: a smart-contract wallet or a protocol treasury has to have a receive or fallback function, otherwise the unwrap reverts. An externally owned wallet (MetaMask, Rabby, hardware wallet) accepts ETH normally."
        ]
      },
      {
        h: "When to keep WETH",
        ul: [
          "<b>For DeFi.</b> Lending, liquidity pools and many vaults accept WETH, not native ETH. Unwrapping just to re-wrap for the next transaction costs extra gas.",
          "<b>For simple holding and transfers.</b> Native ETH is simpler and cheaper to send; there is no reason to hold WETH unless a protocol needs it.",
          "<b>For gas.</b> WETH cannot pay transaction fees. Keep native ETH for gas; WETH is a token balance.",
          "<b>For approvals.</b> WETH uses the ERC-20 approve pattern; if you have approved a router for WETH, that approval stays until revoked."
        ],
        warn: "A fake token named WETH with a different contract address will not unwrap to ETH. Check the address against the chain's official WETH contract before calling withdraw."
      }
    ],
    faq: [
      { q: "Is WETH worth the same as ETH?", a: "Yes. The official WETH contract holds one ETH for every WETH minted and redeems it one-to-one through withdraw(). The only cost to convert is gas." },
      { q: "How do I unwrap WETH in MetaMask?", a: "MetaMask shows WETH as a token. Use a wallet or a small tool that calls the WETH contract's withdraw function, or a DEX interface's unwrap option. The contract call burns your WETH and sends the same amount of ETH to your address." },
      { q: "Why can't I unwrap all my WETH?", a: "Check the WETH contract address is the official one for that chain, that your wallet has native gas for the transaction, and that if it is a contract wallet it can receive ETH. A fake WETH token or a contract without a receive function will fail." },
      { q: "Does WETH have a different address on Arbitrum or Base?", a: "Yes. Each chain has its own wrapped-native contract and address. Use the WETH contract listed by the chain's official documentation; a WETH from Ethereum is not the L2 wrapped token." },
      { q: "How much gas does unwrapping WETH take?", a: "It is a contract call plus an ETH transfer, so more than a plain send but less than a swap: roughly tens of thousands of gas. The cost in dollars is that gas times the network's gas price; on an L2 it is usually a few cents." }
    ],
    links: [
      { h: "/qa/solana-wrapped-sol-wsol-unwrap-syncnative.html", t: "Wrapped SOL and unwrapping", d: "The same wrapper idea on Solana: wSOL, SyncNative and CloseAccount." },
      { h: "/errors/insufficient-funds-for-fee.html", t: "Insufficient funds for the fee", d: "How a contract call's gas and base fee translate into the cost of unwrapping WETH." },
      { h: "/glossary/token-approval.html", t: "Token approvals for WETH", d: "WETH is an ERC-20; a router needs an allowance to spend it." },
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Permit2 signature errors", d: "When a Uniswap route uses a Permit2 signature rather than an approve for WETH." }
    ]
  },

  /* ------------------------------------------------------------------ 47 */
  {
    slug: "crypto-stablecoin-depeg-curve-slippage",
    group: "crypto",
    date: "2026-12-20",
    tag: "Stablecoins · DEX",
    question: "Why did my stablecoin swap on Curve lose money when the peg slipped?",
    shortQ: "A stable swap pool loses its balance when one coin depegs, and the exchange rate follows the pool rather than the $1 peg",
    title: "Stablecoin Depeg and Curve Slippage Explained | AutoCat",
    desc: "Curve's stable swap invariant holds a pool near 1:1 while coins are balanced. When one stablecoin depegs, the pool price follows it and large swaps slip.",
    keywords: "curve slippage depeg, stablecoin depeg curve, usdc depeg pool imbalance, curve 3pool slippage, stable swap invariant, usdt depeg swap, curve pool price, stablecoin peg risk",
    lede: "A stable swap pool such as Curve's 3pool is designed to trade USDC, USDT and DAI near one-to-one. Its invariant is flat near the balance point and steep at the edges: small swaps pay almost no slippage, while a large swap or a pool whose coins have drifted out of balance moves the price a lot. When a stablecoin loses its peg, the pool stops treating it as worth a dollar and the quote for swapping through it changes accordingly.",
    short: [
      { b: "The pool price is not the peg.", t: "A Curve quote is computed from the pool's balances and invariant. If one coin's market price falls, arbitrageurs drain it from the pool and the pool's internal price moves with the market." },
      { b: "Imbalance costs more.", t: "The stable swap invariant penalizes swaps that push a pool further out of balance; swapping a depegged coin into a healthy one can cost several percent in slippage." },
      { b: "Slippage is not a fee the pool keeps.", t: "It is the difference between the pool's marginal price and your execution price; the larger your share of the pool, the more you lose to price impact." }
    ],
    blocks: [
      {
        h: "How a stable swap pool moves",
        p: [
          "Curve's stable swap invariant is a hybrid between a constant-sum curve (which holds 1:1 with no slippage) and a constant-product curve (which allows any ratio but slips on every trade). Near balanced reserves it behaves like constant-sum, giving low slippage on stablecoins. As one coin's share grows, it behaves more like constant-product and the marginal price for the scarce coin rises or falls quickly.",
          "During a depeg, holders of the falling coin sell it into the pool for the stronger coin, so the pool accumulates the weak coin and runs low on the strong one. The pool's quoted price for the weak coin falls below $1, reflecting the market, and a user swapping the weak coin for a strong one sees slippage and a rate below par. Swapping the other way (strong coin in, weak coin out) may pay a premium in weak-coin units, but the weak coin you receive is worth less on the market."
        ],
        code: {
          lines: [
            "// read a pool's balances and quote before swapping",
            "// Curve quotes are on-chain: get_dy(i, j, dx) returns the output amount",
            "const dy = await pool.get_dy(0, 1, parseUnits(\"1000\", 6));   // 1,000 USDC -> USDT",
            "console.log(formatUnits(dy, 6));  // below 1000 when the pool is imbalanced or a coin is weak",
            "",
            "// check the pool's balances: when one coin is much larger than others,",
            "// price impact for a swap in the same direction is higher."
          ]
        }
      },
      {
        h: "What a depeg does to each side",
        table: {
          head: ["Pool state", "Swapping the weak coin in", "Swapping the weak coin out"],
          rows: [
            ["All coins near $1 and balanced", "Near 1:1, low slippage", "Near 1:1, low slippage"],
            ["Weak coin slightly below peg", "Pool receives more weak coin; output is below 1:1", "You receive more weak-coin units but each is worth less"],
            ["Weak coin sharply depegged", "Large discount plus slippage; the pool may be drained of the strong coin", "Could look profitable in nominal units but the weak coin may be hard to sell"],
            ["Pool heavily imbalanced", "Slippage rises steeply; the quote reflects the new ratio", "May get a better nominal rate but the pool holds mostly the weak coin"]
          ]
        },
        note: "The quote is the pool's price, not the market's. An arbitrageur with a better venue may move the pool back; you see the pool's state at the moment you simulate."
      },
      {
        h: "Avoiding the surprise",
        ul: [
          "<b>Read the quote before signing.</b> Compare the pool's output with a DEX aggregator's best route. If the pool quote is far below par while the market price is near $1, you are paying slippage for a pool imbalance someone else caused.",
          "<b>Set a minimum received.</b> A slippage tolerance on a stable swap should be small (0.01% to 0.1% for a balanced pool) but on a depegged pool the minimum must reflect the actual risk; too tight and the swap reverts, too loose and it executes at a bad rate.",
          "<b>Split large swaps.</b> A swap that is a large share of the pool moves the price against you; a smaller size through a deeper pool or an aggregator reduces impact.",
          "<b>Check the coin's actual price.</b> If a stablecoin trades at $0.95 on centralized exchanges, swapping it at $0.97 in a pool is generous; at $0.90 it is a loss."
        ],
        warn: "A depegged stablecoin can recover or go to zero. Receiving a weak coin at a nominal discount is not a free profit; the discount reflects the market's view of its value. This is a description of pool mechanics, not investment advice."
      },
      {
        h: "Why a swap can revert with slippage",
        p: [
          "If the pool's price moves between the quote and the transaction's execution, the minimum-out check fails and the swap reverts. On a depegged or imbalanced pool the price can move quickly because arbitrageurs are actively trading it. The revert costs only gas; the transaction did not execute. Refresh the quote and decide whether the new rate is still acceptable, rather than resubmitting with an unlimited slippage setting.",
          "Stablecoin pools on L2s or other chains may have a different invariant and different parameters. A pool with a concentrated liquidity range (as in some stable swaps v2 designs) can have a price that depends on where in the range the pool is; a depeg can push the pool out of range or concentrate liquidity in a way that changes the slippage for large trades."
        ]
      }
    ],
    faq: [
      { q: "Why is my stablecoin swap giving less than $1 per coin?", a: "The pool's internal price has moved because of an imbalance or a depeg. The quote follows the pool balances, not the peg; a 1:1 swap is only available while the pool is balanced and all coins trade at par." },
      { q: "What happens to Curve pools when USDC depegs?", a: "Reflected in the pool balances: traders sell the depegged coin into the pool for the others, the pool accumulates it and the price of the depegged coin in the pool falls. The pool stays functional but the exchange rate is no longer 1:1." },
      { q: "Is slippage on a stable swap a fee?", a: "No. Slippage is the price impact of your swap on the pool; the pool's own fee is separate and much smaller. A large swap in an imbalanced pool loses more to price impact than to fees." },
      { q: "Can I swap a depegged stablecoin back at $1?", a: "Only if another venue or pool still values it near $1, which is unlikely if the depeg is real. Most of the time the market price is the best available, and a pool offering more than the market may be a trap or a stale state." },
      { q: "Should I use an aggregator for stablecoin swaps?", a: "An aggregator compares routes across pools and DEXes, which usually reduces price impact for large swaps. It does not remove depeg risk: the output coin's market value is what matters." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage and minimum-out calculator", d: "Work out the minimum received and the price impact of a swap size." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "Price impact against the quoted price, and why a minimum-out protects a trade." },
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss and pool imbalance", d: "Why a liquidity provider loses when a pool's assets diverge in price." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity", d: "How newer stable pools concentrate liquidity into ranges and what that does to slippage." }
    ]
  },

  /* ------------------------------------------------------------------ 48 */
  {
    slug: "crypto-dusting-attack-unknown-token-wallet",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · wallet",
    question: "What is a dusting attack, and is an unknown token in my wallet dangerous?",
    shortQ: "Unsolicited tokens or tiny amounts are sent to many wallets to track them or lure an interaction; the balance itself cannot take your funds",
    title: "Dusting Attack and Unknown Tokens in Your Wallet | AutoCat",
    desc: "Dusting sends tiny amounts or scam tokens to many addresses. Receiving one is harmless; interacting with its link or approving it is how losses happen.",
    keywords: "dusting attack, unknown token in wallet, spam token metamask, dusting crypto, unsolicited airdrop token, phantom unknown token, scam token wallet, token dusting attack, hide unknown token",
    lede: "A dusting attack sends tiny amounts of a token, or a token with a scam name, to a large list of addresses. The sender's goal is either to deanonymize the addresses by watching how they are spent together, or to get the owner to interact with the token — usually through a link in the token's name or metadata. The receipt of the token does not give the sender any power over your wallet; the risk is in what you do next.",
    short: [
      { b: "Receiving a token grants nothing.", t: "An ERC-20 or SPL token transfer only changes the sender's balance and your token balance. It does not approve spending or reveal your key." },
      { b: "The danger is the interaction.", t: "Scam tokens advertise a website to 'sell', 'claim' or 'unlock' them. Visiting that site and connecting or signing is how a wallet is drained." },
      { b: "Ignore and hide.", t: "Hide the token in your wallet's token list. You do not need to burn or sell it; leaving it untouched is safe." }
    ],
    blocks: [
      {
        h: "What dusting is for",
        p: [
          "A dusting attack sends very small amounts to a set of addresses, often derived from on-chain activity. If those addresses later spend the dust together or move it in a pattern, the attacker can link them to one person or entity. On Bitcoin this kind of chain analysis is used to deanonymize wallets; on EVM chains the same idea appears with spam tokens sent to many holders.",
          "The other purpose is the scam token: a token deployed with a name or symbol like “Claim $500 at site.example”, or an NFT with a link in its metadata, sent to thousands of addresses. The token has no liquidity or value. The sender hopes the owner will search the name, open the site and connect a wallet to sell or claim it. Some of these sites ask for a signature that is actually an approval or a transfer."
        ],
        code: {
          lines: [
            "// an unknown ERC-20 token can be read without interacting:",
            "//   name(), symbol(), decimals(), balanceOf(yourAddress)",
            "// look up the token contract on the chain explorer",
            "// check: is there any liquidity pool for it? who deployed it?",
            "// suspicious: name/symbol contains a URL, or a pool with no real liquidity.",
            "",
            "// hiding a token in MetaMask: token -> three dots -> Hide token",
            "// never call approve or a contract linked from the token's name."
          ]
        }
      },
      {
        h: "Scam token vs real token",
        table: {
          head: ["Clue", "Scam token", "Legitimate token"],
          rows: [
            ["Token name contains a URL or “claim”", "Common", "Never"],
            ["No liquidity pool or only a fake one", "Common", "Has pools with real volume"],
            ["Sent to many wallets at once", "Airdrop spam", "Airdrops are usually claimed, not pushed"],
            ["You never interacted with the project", "Almost always", "Could be a real airdrop; verify the project"],
            ["Site asks for seed phrase or a blind signature", "Always a scam", "Never"]
          ]
        },
        note: "An unsolicited NFT can also be a dusting lure. Receiving it does not enable spending; the link or a 'burn to claim' prompt is the trap."
      },
      {
        h: "What to do with the token",
        ul: [
          "<b>Leave it alone.</b> The token sits in your address; it does not affect your other balances, your gas or your ability to transact.",
          "<b>Hide it in the wallet.</b> MetaMask and most wallets let you hide a token so it does not clutter the list. On Solana, Phantom's hidden-token list does the same.",
          "<b>Do not sell or burn it.</b> Swapping it may require approving a malicious token contract or interacting with a fake pool. There is nothing to gain from a spam token with no liquidity.",
          "<b>If a token with a similar name to a real project appears</b>, compare the contract address with the official one; a copycat token's site is a phishing site."
        ],
        warn: "Never enter a seed phrase or connect a wallet on a site linked from an unknown token's name, symbol, description or NFT metadata. That is the attack's entire payoff."
      },
      {
        h: "Dusting and address privacy",
        p: [
          "For a privacy-conscious user, the main lesson of dusting is to not merge unrelated addresses through a transfer to a new one. If many dusted addresses send their dust to the same wallet, the link is visible on-chain. Sending unsolicited tokens does not reveal who you are by itself; it relies on your later actions. Treat an unknown incoming transfer as a flag to check the address and not to consolidate it with others.",
          "On exchanges and custodial wallets, dusting is mostly handled by the exchange's internal systems; the customer sees a small token balance that support ignores. The phishing version targets self-custody wallets and is usually a token or NFT with a link."
        ]
      }
    ],
    faq: [
      { q: "Can an unknown token steal my funds just by being in my wallet?", a: "No. A token transfer only changes token balances; it cannot spend your other assets or reveal your key. The loss happens when you visit the token's site and sign or approve something." },
      { q: "What is a dusting attack on crypto?", a: "A dusting attack sends very small amounts (dust) to many addresses to track how they are later spent and link the addresses to one owner, or to lure the owner into interacting with a scam token." },
      { q: "Should I burn or sell spam tokens?", a: "No. Selling may require interacting with a fake pool or approving a malicious contract, and the token usually has no real value. Hiding it in the wallet is enough." },
      { q: "How do I hide an unknown token in MetaMask?", a: "Open the token list, select the token, use the three-dot menu and choose Hide token. It does not delete anything on-chain; it just stops showing the spam balance." },
      { q: "Does receiving a dust transfer mean my seed phrase is compromised?", a: "No. Dusting only needs your public address, which is visible on-chain. A compromised seed phrase is a different event, usually preceded by entering the words on a site or a fake app." }
    ],
    links: [
      { h: "/glossary/address-poisoning.html", t: "Address poisoning", d: "The lookalike-address scam that also uses unsolicited transfers in your history." },
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How a claimed airdrop can be a phishing lure, and how to tell a real one." },
      { h: "/qa/crypto-fake-airdrop-nft-burn-scam.html", t: "Fake airdrop NFT burn scam", d: "The NFT version of the lure: a 'burn to claim' prompt that is really a drain." },
      { h: "/qa/solana-phantom-token-hidden-missing.html", t: "Hidden or spam tokens in Phantom", d: "The Solana wallet's view of unsolicited tokens and how to hide them." }
    ]
  },

  /* ------------------------------------------------------------------ 49 */
  {
    slug: "crypto-fake-airdrop-nft-burn-scam",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · NFT",
    question: "Is a “burn this NFT to claim an airdrop” site a scam?",
    shortQ: "Almost always yes: the burn request is a wallet signature that hands over your tokens or an approval to a drainer",
    title: "Fake Airdrop NFT Burn Scam: How It Drains Wallets | AutoCat",
    desc: "Fake airdrop sites ask you to connect a wallet and burn or sign an NFT to claim tokens. The prompt is an approval or a transfer that drains your assets.",
    keywords: "burn nft to claim scam, fake airdrop nft burn, nft burn scam, airdrop claim wallet drainer, seaport signature scam, blur bid scam, connect wallet airdrop scam, nft burn to claim airdrop",
    lede: "A common NFT scam sends an unsolicited NFT or token to a wallet, with a website where you are told to “burn” or “verify” it to claim a large airdrop. The site is a drainer. The transaction it builds is not a burn: it is a transfer, an approval, or a Seaport-style signature that lets the site move the valuable NFTs and tokens in your wallet. No airdrop is worth a signature you have not read.",
    short: [
      { b: "A burn can be a disguise.", t: "An NFT burn usually sends the NFT to a dead address in a transaction with a small fee. The scam's transaction instead includes a transfer of your other assets or an approval." },
      { b: "Signatures are the real target.", t: "A “claim” that asks for a typed-data signature (Seaport, Permit2, an order) may authorize the sale of your NFTs at zero or a token transfer, not a burn." },
      { b: "Real airdrops do not need a burn.", t: "A legitimate claim either sends tokens or has you sign a simple claim message tied to the project's domain. It never asks for your seed phrase or approval of all assets." }
    ],
    blocks: [
      {
        h: "How the drain works",
        p: [
          "The scam site connects to your wallet and requests a transaction or a signature. If it is a transaction, the prompt may show a call to an NFT contract with a 'burn' function — but the transaction can also include a transfer of your blue-chip NFTs to the attacker or an <code>setApprovalForAll</code> for an operator controlled by the scammer. If it is a signature, it is often an off-chain order in the Seaport or Blur format: the site lists your NFT for sale at zero and signs the order with your wallet. Once signed, anyone can fill the order and take the NFT.",
          "The lure is social: the NFT or token's name, image or description advertises a claim, and the site shows a countdown or a fake balance. The site does not need any technical bug in your wallet; it asks you to sign the harmful data yourself."
        ],
        code: {
          lines: [
            "// a real burn (OpenSea / an NFT contract) looks like:",
            "//   to: the NFT contract, data: burn(tokenId)",
            "//   value: 0, no approval for other collections, no Seaport order",
            "",
            "// red flags in the request:",
            "//   setApprovalForAll(operator, true) for an unknown operator",
            "//   transferFrom(you, attacker, tokenId) of a different collection",
            "//   a Seaport / LooksRare / Blur order covering your NFTs at 0 price",
            "//   a Permit2 signature for a token you did not intend to spend"
          ]
        }
      },
      {
        h: "Checking the request before you sign",
        table: {
          head: ["Prompt", "What it may really do", "Safe response"],
          rows: [
            ["setApprovalForAll unknown operator", "Lets the operator move all your NFTs in that collection", "Reject; revoke any you already gave"],
            ["transferFrom on an NFT not named by the site", "Steals that NFT", "Reject"],
            ["Seaport/Blur order signature", "Lists your NFT for sale at the price in the order", "Do not sign unless you are listing it yourself"],
            ["Permit2 signature for a token", "Allows a spender to move that token", "Reject unless you started a swap"],
            ["Personal sign of a long hex string", "Can be a signed transaction or a permit", "Never sign hex you cannot read"],
            ["Burn with no other calls", "Actually burns the spam NFT", "Harmless, but it still costs gas and gains nothing"]
          ]
        },
        note: "A true burn of an unsolicited NFT does not unlock any claim. The only reason a site asks for a burn is to make you sign something."
      },
      {
        h: "If you already signed",
        ol: [
          "Revoke approvals immediately: any setApprovalForAll on the collection to an unknown operator, and any token or Permit2 approval the site requested, from your owner wallet.",
          "Move valuable NFTs to a fresh wallet if an approval was granted and could not be revoked in time; a signed off-chain order can be filled without another transaction from you.",
          "Check the wallet's transaction history on the explorer for transfers you did not make and record the attacker's addresses.",
          "Do not pay any 'recovery' service or sign another transaction from the compromised wallet; create a new wallet with a new seed phrase."
        ],
        warn: "An unsolicited NFT with a link is the start of this scam. Never open the link or connect a wallet from an NFT in your wallet that you did not buy. Hide it and ignore it."
      },
      {
        h: "Telling a real airdrop from a lure",
        ul: [
          "<b>You know the project.</b> A real airdrop comes from a protocol you used and is announced on its official accounts; the claim site's domain matches the project.",
          "<b>No burn or approval.</b> A claim is a transaction to a claim contract or a signed message naming the claim; it does not ask to approve all assets or burn unrelated NFTs.",
          "<b>No fee or deposit.</b> Real airdrops do not ask you to send ETH 'to unlock' or pay a gas fee to an external address.",
          "<b>No seed phrase.</b> No airdrop, NFT or wallet service ever needs your recovery phrase. If the site has a box for words, close it."
        ]
      }
    ],
    faq: [
      { q: "Is burn to claim always a scam?", a: "If an unsolicited NFT or token tells you to burn it to claim an airdrop, treat it as a scam. Legitimate claims do not require burning an unrelated asset; the burn prompt is there to get a signature or an approval." },
      { q: "What does a malicious Seaport signature do?", a: "It signs an order in the Seaport marketplace format. If the order lists your NFT at zero or a low price and the scammer is the fulfiller, they can fill it and take the NFT without another signature from you." },
      { q: "Can a transaction to burn an NFT steal my ERC-20 tokens?", a: "A burn call by itself cannot. If the transaction also includes an approval or a transfer instruction for another contract, it can. Read the full transaction in the wallet's advanced view or a simulation before signing." },
      { q: "How do I revoke an NFT operator approval?", a: "Use the NFT contract's setApprovalForAll(operator, false) from the owner wallet, or an approval-revocation tool on the same chain. Revoke it as soon as you suspect it; a revoked operator can no longer move your NFTs." },
      { q: "I entered my seed phrase on the airdrop site — what now?", a: "Treat the wallet as compromised: create a new wallet with a new seed phrase and move remaining assets to it immediately. Do not reuse the old seed, and do not pay anyone who offers to recover the funds." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How airdrop bait works and the checks that separate a real claim from a drainer." },
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting tokens and unknown NFTs", d: "Unsolicited assets in a wallet and why receiving them is harmless until you interact." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Revoking token and NFT approvals", d: "How to undo a setApprovalForAll or a token allowance the scam site requested." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning", d: "Another way lookalike transfers in your history lead to a harmful transfer." }
    ]
  },

  /* ------------------------------------------------------------------ 50 */
  {
    slug: "crypto-seed-phrase-phishing-typed-on-site",
    group: "crypto",
    date: "2026-12-20",
    tag: "Security · recovery phrase",
    question: "I typed my seed phrase into a website — what should I do right now?",
    shortQ: "Treat the wallet as already stolen: create a new wallet and move the remaining assets out before the attacker does",
    title: "Typed Seed Phrase Into a Phishing Site: Immediate Steps | AutoCat",
    desc: "A site that asked for your 12 or 24 recovery words has them. Create a new wallet from a new seed phrase and move funds and NFTs out immediately.",
    keywords: "entered seed phrase on scam site, seed phrase phishing, my wallet is compromised, seed phrase stolen what to do, fake wallet site seed phrase, crypto wallet drained, move funds new wallet, wallet compromised steps",
    lede: "A recovery phrase is the master key to every address derived from it. No legitimate wallet, exchange, airdrop or support agent asks you to type it into a website. If you did, the attacker has the same key you do and can move anything at any time without another signature from you. The first minutes matter: open a new wallet, move what is left, and stop using the compromised addresses.",
    short: [
      { b: "Consider the wallet stolen.", t: "Anyone with the words can restore the wallet and transfer everything in every account derived from it; no password or 2FA can stop that." },
      { b: "Create a new wallet now.", t: "Generate a new seed phrase on a clean device or a hardware wallet, never in the site you just used, and write it down offline." },
      { b: "Move assets to the new wallet.", t: "Transfer tokens and NFTs, starting with the largest and most liquid, and do not keep using addresses derived from the old seed." }
    ],
    blocks: [
      {
        h: "The first steps, in order",
        ol: [
          "Disconnect the compromised wallet from any dApps and close the phishing site. Do not enter the seed anywhere else, including sites that offer to 'rescue' it.",
          "On a clean device, create a new wallet with a brand new seed phrase (or a hardware wallet). Never reuse the old seed phrase even with a new passphrase unless the passphrase was set before exposure and the old seed's accounts were only the hidden wallet's (assume the standard accounts are exposed).",
          "From the old wallet, send remaining tokens and NFTs to the new wallet's address. If the attacker has a sweeper bot watching, it may compete for incoming gas; sending the largest liquid asset first, with enough gas, gives you the best chance.",
          "Revoke approvals on the old addresses where possible; but do not keep funds there while doing it. A revocation from a compromised address is only useful to stop a spender from taking something you no longer hold.",
          "Stop using every address derived from the old seed, including 'hidden' accounts with the same seed and other chains. An attacker restores the seed in a wallet and reads all the standard accounts."
        ]
      },
      {
        h: "Why moving fast is the only defense",
        p: [
          "A seed phrase phishing site usually has a sweeper script: it restores the seed in a bot and watches the addresses. When funds arrive, the bot sends them to the attacker's address with a high gas fee to beat your own transaction. This is why the advice is to move what is already there first, and why sending a small test amount to the new wallet from the old one can be wasted. If the attacker has not yet swept, a transfer of the main asset may succeed; if they have, you will see an unauthorized outgoing transaction on the explorer.",
          "Password changes, 2FA and contacting the wallet's support cannot undo the exposure: those protect an account login, not a key. The only fix is a new key. Report the phishing domain to the wallet vendor and the chain's phishing lists if you can, but do not delay your own transfer for it."
        ],
        code: {
          lines: [
            "// on the new, clean wallet:",
            "//   generate a fresh 12/24-word seed phrase (hardware wallet preferred)",
            "//   write it down offline; never photograph or paste it",
            "//",
            "// from the old wallet:",
            "//   transfer tokens and NFTs to the new address, largest liquid first",
            "//   keep enough native gas in the old wallet for the transfers",
            "//",
            "// verify on the explorer that outgoing transactions you did not make",
            "// exist; screenshot them for a report to the exchange or wallet vendor."
          ]
        }
      },
      {
        h: "What an attacker can do with the phrase",
        table: {
          head: ["The phrase exposes", "What the attacker can do", "Can it be undone?"],
          rows: [
            ["Every account derived from the seed", "Transfer all tokens and NFTs, sign transactions", "No — create a new wallet"],
            ["Approvals already granted", "Use any standing allowance to move tokens", "Revoke from the owner wallet (if still owned)"],
            ["Recovery of the wallet in another app", "See history and sign as you", "No — the key is the wallet"],
            ["Staking / validator accounts", "Unstake or redirect withdrawals if authority is the seed", "Withdraw or redelegate to a new key where possible"],
            ["Exchange deposit addresses derived from it", "Not the exchange account itself, unless the seed is the exchange login", "Exchange login is separate; the on-chain address is compromised"]
          ]
        },
        note: "A seed phrase for a hardware wallet that was never typed anywhere is still safe. Exposure is what matters, not ownership of the words."
      },
      {
        h: "Preventing the next time",
        ul: [
          "<b>No legitimate site asks for the phrase.</b> Not an airdrop, not a wallet 'sync', not a migration, not support. A wallet is restored only inside the wallet app or device, from words you type there.",
          "<b>The site was probably an ad or a DM.</b> Search ads, X replies, Discord DMs and fake wallet extensions are common sources. Bookmark the official URLs and check the domain.",
          "<b>Hardware wallet.</b> With a hardware wallet the key stays on the device and a phishing site cannot extract it through a signature. Never type the device's recovery phrase into a computer.",
          "<b>Separate wallets.</b> Keep a cold wallet for long-term holdings and a hot wallet with a small balance for trying sites. A phishing loss then hits only the hot wallet."
        ],
        warn: "If someone contacts you offering to recover funds after a seed phrase leak, they are a second scammer. There is no recovery service that can undo a leaked key; only moving remaining funds to a new wallet helps."
      }
    ],
    faq: [
      { q: "Someone has my seed phrase — can I recover my funds?", a: "The funds that are still in the wallet can be moved to a new wallet if you act before the attacker. Once transferred by the attacker, on-chain transactions are irreversible. Create a new wallet and transfer what remains." },
      { q: "Should I keep using the same seed phrase but change the password?", a: "No. A wallet password encrypts the local file; the seed itself can restore the wallet on any device. Change the seed phrase: create a brand new wallet." },
      { q: "What if the seed phrase was only typed on a fake site but no funds moved yet?", a: "Treat it as compromised anyway; the attacker may be waiting or watching. Move the funds to a new wallet now. Do not send a small test and keep the rest in the old wallet." },
      { q: "Can 2FA protect a self-custody wallet?", a: "No. 2FA protects accounts on exchanges or services. A self-custody wallet is controlled by its private key or seed phrase; anyone with the phrase can sign transactions without your 2FA." },
      { q: "How do I know a wallet site is legitimate?", a: "Use the wallet's own app or a bookmarked official site, not a link from search ads, direct messages or emails. Legitimate sites never ask for the seed phrase in a browser form or a chat." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop and phishing sites", d: "How a claim page lures a wallet owner into giving up a phrase or a signature." },
      { h: "/qa/crypto-fake-airdrop-nft-burn-scam.html", t: "Fake airdrop NFT burn scam", d: "The signature-based version of the same theft, where no seed phrase is asked." },
      { h: "/qa/crypto-trezor-passphrase-hidden-wallet.html", t: "Passphrase and hidden wallets", d: "Why a passphrase added to an exposed seed does not make the standard accounts safe." },
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "How one phrase derives different addresses across wallets and chains, and why all of them are exposed by a leak." }
    ]
  }
];
