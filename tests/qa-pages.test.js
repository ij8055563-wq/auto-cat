#!/usr/bin/env node
/* =====================================================================
   /qa/ — the four hundred fifty long-tail answer pages and their hub.

   What this cluster is for (playbook 1209 #107): Quora was answered eight
   times, then blocked the account and showed the answers to nobody. The
   questions were real, so each one moved onto a page the site owns: a
   direct answer in two or three sentences, the code or the numbers that
   back it, and a link into the free tool that does the work.

   This test holds down what makes those pages safe to publish:

     1. One hundred and thirty-one files, and only that: the hub and the one
        hundred and thirty questions the briefs named (eighty-four developer,
        forty-six Solana).
        qa.css is the only other file.
     2. The head a search result and a link preview read: title, a
        description of the right length, self canonical, index,follow, an
        Open Graph card whose image exists in the repo, a Twitter card,
        the GA4 measurement exactly once with its deferred loader, and the
        AdSense site code once.
     3. The body holds up as an answer: one h1, a short-answer block with
        three lines, at least four section headings, a FAQ with the
        questions printed on the page, and a disclaimer.
     4. The structured data matches the page: every JSON-LD block parses,
        the FAQPage asks exactly the questions the <summary> rows ask, and
        the BreadcrumbList ends at the page's own URL.
     5. The page is not a coin page: no "$AUTOCAT" ticker, no holder-count
        claim, and the only outbound links are the four sponsored desks
        (Trojan Bot, GMGN.AI, OKX Web3, Bybit) that every other page family
        on the site already carries — one card in the body, one chip row in
        the footer, the same URLs, order, rel and disclosure sentence as the
        578 pages that had them, so an audit of the site finds one shape.
     6. Every internal link resolves to a file in this repository — the
        tool the answer points at is really there.
     7. Sitemap and hub agree: 1345 URLs, the four hundred and fifty-one /qa/ URLs
        once each with their own lastmod, the hub listing all one hundred
        and thirty, and each answer linking the hub and the other hundred and
        twenty-nine.
     8. The builders are reproducible and the scan builder owns the rows:
        build-qa-pages.js --check passes, and build-scan-pages.js reads
        qa/ at build time and prints its block before the /dev/ blocks so
        /dev-tools/ stays last. llms.txt is under its 24,576-byte cap.

   Run:  node tests/qa-pages.test.js
   ===================================================================== */
"use strict";

const fs = require("fs");
const path = require("path");
const cp = require("child_process");

const ROOT = path.join(__dirname, "..");
const { serves } = require("./helpers/site-files.js");
const { lastmodForLoc, lastmodIn } = require("./helpers/lastmod.js");
const QA = path.join(ROOT, "qa");
const SITE = "https://autocatsol.com";
const GA4 = "G-HHENTPNWC8";
const ADSENSE = "ca-pub-5516996710274122";
const TODAY = "2026-12-10";

/* Two answers had a fact corrected on 2026-12-12 after a verification pass:
   the structuredClone page promised the clone was the faster of the two on a
   large object (Node 22.14.0 measured the JSON round trip level at 1 MB and
   15-20% ahead at 5.6 MB), and the set -e page said dash has no pipefail at
   all (dash has taken it since Debian 0.5.12-7). Their dateModified moves to
   the correction date; datePublished and the other ninety-nine stay where
   they were. */
const MODIFIED = {
  "javascript-structuredclone-vs-json-roundtrip": "2026-12-12",
  "shell-set-e-does-not-exit": "2026-12-12",
  /* Batch 10 was written and measured on 2026-12-12, so these ten are dated
     when their evidence was read, not when the first hundred were answered.
     Their datePublished and dateModified are both that day. */
  "node-readfile-eisdir-no-path": "2026-12-12",
  "bash-kill-sigquit-background-ignored": "2026-12-12",
  "linux-timeout-kill-signal-exit-code": "2026-12-12",
  "http-206-content-range-vs-416": "2026-12-12",
  "execve-arg-max-single-argument-limit": "2026-12-12",
  "javascript-array-at-negative-index": "2026-12-12",
  "git-cherry-pick-new-commit-hash": "2026-12-12",
  "sql-not-in-null-subquery": "2026-12-12",
  "python-round-half-even": "2026-12-12",
  "linux-chmod-x-directory-traversal": "2026-12-12",
  /* Batch 11 was written and measured on 2026-12-12 as well, so their
     datePublished and dateModified are both that day. */
  "node-json-parse-prototype-pollution-proto": "2026-12-12",
  "node-buffer-alloc-vs-allocunsafe": "2026-12-12",
  "node-path-join-vs-resolve": "2026-12-12",
  "bash-subshell-pipe-variable-lost": "2026-12-12",
  "git-reset-soft-mixed-hard-reflog": "2026-12-12",
  "sqlite-wal-checkpoint-concurrent-reader": "2026-12-12",
  "python-dict-iteration-runtimeerror-changed-size": "2026-12-12",
  "python-json-dumps-ensure-ascii-korean": "2026-12-12",
  "linux-symlink-relative-target-resolution": "2026-12-12",
  "sql-having-vs-where-grouping": "2026-12-12",
  /* Batch 12 was written and measured on 2026-12-12 as well. */
  "javascript-object-freeze-shallow-nested": "2026-12-12",
  "node-require-cache-module-reload": "2026-12-12",
  "python-shallow-copy-nested-list": "2026-12-12",
  "bash-empty-array-set-u-quoting": "2026-12-12",
  "git-stash-untracked-files": "2026-12-12",
  "sqlite-unique-null-multiple-rows": "2026-12-12",
  "http-expect-100-continue-delay": "2026-12-12",
  "linux-hardlink-vs-symlink-delete": "2026-12-12",
  "node-writable-write-false-drain": "2026-12-12",
  "python-int-interning-256": "2026-12-12",
  /* Batch 13 was written and read from mainnet on 2026-12-20, so these ten
     carry that day as both datePublished and dateModified. */
  "solana-keypair-json-64-bytes-vs-32-seed": "2026-12-20",
  "solana-wrapped-sol-wsol-unwrap-syncnative": "2026-12-20",
  "solana-account-loaded-twice-duplicate-account-keys": "2026-12-20",
  "solana-cannot-send-full-sol-balance-rent-exempt": "2026-12-20",
  "solana-token-metadata-missing-phantom-metaplex": "2026-12-20",
  "solana-phantom-transaction-dropped-unconfirmed": "2026-12-20",
  "crypto-usdt-sent-wrong-network-recovery": "2026-12-20",
  "crypto-exchange-deposit-memo-tag-missing": "2026-12-20",
  "crypto-metamask-nonce-too-low-stuck-transaction": "2026-12-20",
  "crypto-bip39-mnemonic-checksum-invalid-word": "2026-12-20",
  /* Batch 14 was written and read from the vendor documentation on 2026-12-20,
     so these thirty carry that day as both datePublished and dateModified. */
  "chrome-err-connection-timed-out": "2026-12-20",
  "chrome-err-ssl-protocol-error": "2026-12-20",
  "chrome-dns-probe-finished-nxdomain": "2026-12-20",
  "chrome-status-access-violation": "2026-12-20",
  "chrome-aw-snap-page-crash": "2026-12-20",
  "chrome-your-connection-is-not-private": "2026-12-20",
  "chrome-err-cache-miss-form-resubmission": "2026-12-20",
  "chrome-err-too-many-redirects": "2026-12-20",
  "chrome-webgl-not-supported": "2026-12-20",
  "chrome-microphone-camera-permission-blocked": "2026-12-20",
  "chrome-download-failed-network-error": "2026-12-20",
  "chrome-extension-corrupted-could-not-load-manifest": "2026-12-20",
  "localstorage-quota-exceeded": "2026-12-20",
  "chrome-err-connection-reset": "2026-12-20",
  "windows-korean-ime-hangul-not-typing": "2026-12-20",
  "windows-fullwidth-halfwidth-hangul-wake": "2026-12-20",
  "windows-ctrl-key-stuck-sticky-keys": "2026-12-20",
  "windows-0x80070005-access-is-denied": "2026-12-20",
  "windows-0x80070002-file-not-found": "2026-12-20",
  "windows-0x800f0922-update-error": "2026-12-20",
  "windows-sfc-scannow-dism-restorehealth": "2026-12-20",
  "the-file-is-too-large-for-the-destination-file-system": "2026-12-20",
  "another-program-is-currently-using-this-file": "2026-12-20",
  "windows-0xc000007b-application-unable-to-start": "2026-12-20",
  "windows-0xc0000142-dll-initialization-failed": "2026-12-20",
  "windows-smartscreen-protected-your-pc": "2026-12-20",
  "windows-user-profile-service-failed-sign-in": "2026-12-20",
  "windows-printer-error-0x0000011b": "2026-12-20",
  "windows-network-folder-0x800704cf": "2026-12-20",
  "windows-disk-write-protected": "2026-12-20"
,
  /* Batch 15 was written and read from mainnet and public endpoints on
     2026-12-20, so these thirty carry that day as both datePublished and
     dateModified. */
  "solana-account-does-not-exist-new-wallet": "2026-12-20",
  "solana-phantom-balance-not-updating": "2026-12-20",
  "solana-phantom-connect-popup-not-opening": "2026-12-20",
  "solana-phantom-token-hidden-missing": "2026-12-20",
  "solana-phantom-no-quotes-available-swap": "2026-12-20",
  "solana-phantom-cant-send-or-sell-token": "2026-12-20",
  "solana-ledger-blind-signing-required": "2026-12-20",
  "solana-ledger-transport-error-device-not-found": "2026-12-20",
  "solana-staking-unstake-deactivation-epoch": "2026-12-20",
  "solana-usdc-usdt-official-mint-address": "2026-12-20",
  "solana-airdrop-claim-failed": "2026-12-20",
  "solana-solscan-transaction-not-found": "2026-12-20",
  "solana-devnet-airdrop-faucet-410": "2026-12-20",
  "solana-walletconnect-session-expired-qr": "2026-12-20",
  "solana-seed-phrase-restores-different-address": "2026-12-20",
  "crypto-metamask-execution-reverted": "2026-12-20",
  "crypto-metamask-gas-estimation-failed": "2026-12-20",
  "crypto-metamask-insufficient-funds-for-gas": "2026-12-20",
  "crypto-metamask-unrecognized-chain-id": "2026-12-20",
  "crypto-metamask-token-not-showing-import": "2026-12-20",
  "crypto-ethereum-transaction-out-of-gas": "2026-12-20",
  "crypto-uniswapv2router-expired-deadline": "2026-12-20",
  "crypto-pancakeswap-insufficient-output-amount": "2026-12-20",
  "crypto-binance-withdrawal-network-congestion": "2026-12-20",
  "crypto-exchange-minimum-deposit-not-credited": "2026-12-20",
  "crypto-coinbase-withdrawal-pending": "2026-12-20",
  "crypto-bitcoin-transaction-stuck-unconfirmed": "2026-12-20",
  "crypto-trc20-usdt-transfer-out-of-energy": "2026-12-20",
  "crypto-arbitrum-withdrawal-7-days-challenge-period": "2026-12-20",
  "crypto-sent-wrong-address-recovery": "2026-12-20",
  /* Batch 16 was written and read from public chain data, wallet and
     exchange documentation on 2026-12-20, so these fifty carry that day. */
  "solana-priority-fee-too-low": "2026-12-20",
  "solana-compute-unit-limit-exceeded": "2026-12-20",
  "solana-jito-tip-not-landed": "2026-12-20",
  "pumpfun-bonding-curve-migration-paused": "2026-12-20",
  "raydium-lp-remove-liquidity-failed": "2026-12-20",
  "solflare-extension-locked-not-signing": "2026-12-20",
  "solana-spl-token-burn-close-account-rent": "2026-12-20",
  "solana-wrapped-sol-unwrap-stuck": "2026-12-20",
  "solana-program-failed-to-complete-out-of-compute": "2026-12-20",
  "solana-signature-verification-failed": "2026-12-20",
  "solana-anchor-account-discriminator-mismatch": "2026-12-20",
  "solana-ata-already-exists-init-if-needed": "2026-12-20",
  "solana-alt-lookup-table-not-found": "2026-12-20",
  "solana-versioned-transaction-legacy-wallet": "2026-12-20",
  "solana-nft-compressed-cnft-not-showing": "2026-12-20",
  "solana-token-freeze-authority-warning": "2026-12-20",
  "solana-rpc-node-behind-slots": "2026-12-20",
  "solana-memo-program-invalid-utf8": "2026-12-20",
  "solana-stake-pool-withdraw-delay": "2026-12-20",
  "solana-jupiter-limit-order-not-filling": "2026-12-20",
  "crypto-base-network-eth-not-showing": "2026-12-20",
  "crypto-polygon-matic-pol-migration-stuck": "2026-12-20",
  "crypto-optimism-withdrawal-7-days": "2026-12-20",
  "crypto-usdc-erc20-vs-native-bridge": "2026-12-20",
  "crypto-approve-unlimited-token-allowance-revoke": "2026-12-20",
  "crypto-hardware-wallet-contract-data-disabled": "2026-12-20",
  "crypto-okx-withdrawal-suspended-maintenance": "2026-12-20",
  "crypto-bybit-2fa-lost-reset": "2026-12-20",
  "crypto-upbit-travel-rule-deposit-blocked": "2026-12-20",
  "crypto-bithumb-external-wallet-whitelist": "2026-12-20",
  "crypto-krw-exchange-memo-missing": "2026-12-20",
  "crypto-ton-tonkeeper-comment-missing": "2026-12-20",
  "crypto-sui-gas-object-locked": "2026-12-20",
  "crypto-aptos-sequence-number-too-old": "2026-12-20",
  "crypto-tron-trc20-bandwidth-insufficient": "2026-12-20",
  "crypto-avalanche-c-chain-vs-x-chain": "2026-12-20",
  "crypto-cosmos-ibc-timeout-refund": "2026-12-20",
  "crypto-uniswap-permit2-signature-error": "2026-12-20",
  "crypto-aave-health-factor-liquidation-threshold": "2026-12-20",
  "crypto-ens-domain-resolver-not-set": "2026-12-20",
  "crypto-ledger-live-synchronization-error": "2026-12-20",
  "crypto-trezor-passphrase-hidden-wallet": "2026-12-20",
  "crypto-metamask-pending-transaction-cancel-nonce": "2026-12-20",
  "crypto-erc20-transfer-from-exceeds-allowance": "2026-12-20",
  "crypto-solidity-arithmetic-overflow-panic-0x11": "2026-12-20",
  "crypto-wrapped-eth-weth-unwrap-gas": "2026-12-20",
  "crypto-stablecoin-depeg-curve-slippage": "2026-12-20",
  "crypto-dusting-attack-unknown-token-wallet": "2026-12-20",
  "crypto-fake-airdrop-nft-burn-scam": "2026-12-20",
  "crypto-seed-phrase-phishing-typed-on-site": "2026-12-20",
  /* Batch 17 was written and read from public chain data, protocol and
     exchange documentation on 2026-12-20, so these fifty carry that day. */
  "solana-raydium-clmm-position-out-of-range": "2026-12-20",
  "solana-orca-whirlpool-tick-array-error": "2026-12-20",
  "solana-kamino-vault-withdraw-paused": "2026-12-20",
  "solana-marginfi-health-factor-borrow-limit": "2026-12-20",
  "solana-jito-sol-unstake-delayed-ticket": "2026-12-20",
  "solana-marinade-msol-delayed-unstake": "2026-12-20",
  "solana-pyth-oracle-price-stale-error": "2026-12-20",
  "solana-metaplex-core-nft-freeze": "2026-12-20",
  "solana-tensor-bid-pool-insufficient-sol": "2026-12-20",
  "solana-magic-eden-listing-expired": "2026-12-20",
  "solana-token-2022-permanent-delegate-risk": "2026-12-20",
  "solana-token-2022-non-transferable-soulbound": "2026-12-20",
  "solana-rpc-getprogramaccounts-disabled": "2026-12-20",
  "solana-websocket-subscription-dropped": "2026-12-20",
  "solana-durable-nonce-already-used": "2026-12-20",
  "solana-phantom-hardware-ledger-usb-hid": "2026-12-20",
  "solana-backpack-xft-session-error": "2026-12-20",
  "solana-jupiter-dca-order-skipped": "2026-12-20",
  "solana-jupiter-perps-liquidation-price": "2026-12-20",
  "solana-pumpfun-comment-thread-spam-hidden": "2026-12-20",
  "crypto-wormhole-vaa-redeem-not-found": "2026-12-20",
  "crypto-layerzero-lz-scan-inflight-stuck": "2026-12-20",
  "crypto-stargate-bridge-dst-gas-low": "2026-12-20",
  "crypto-across-bridge-relayer-fill-delay": "2026-12-20",
  "crypto-binance-p2p-appeal-frozen-order": "2026-12-20",
  "crypto-binance-futures-adl-auto-deleveraging": "2026-12-20",
  "crypto-okx-unified-account-margin-ratio": "2026-12-20",
  "crypto-bybit-copy-trading-slippage": "2026-12-20",
  "crypto-kucoin-trading-password-reset": "2026-12-20",
  "crypto-gateio-startup-kyc-restricted": "2026-12-20",
  "crypto-coinbase-account-under-review-hold": "2026-12-20",
  "crypto-kraken-ach-withdrawal-7-day-hold": "2026-12-20",
  "crypto-upbit-withdraw-limit-24h-first-deposit": "2026-12-20",
  "crypto-bithumb-travel-rule-metamask-verify": "2026-12-20",
  "crypto-metamask-snap-permission-blocked": "2026-12-20",
  "crypto-rabby-wallet-simulation-mismatch": "2026-12-20",
  "crypto-safe-multisig-threshold-not-met": "2026-12-20",
  "crypto-gnosis-safe-nonce-out-of-order": "2026-12-20",
  "crypto-eip-1559-max-fee-below-base-fee": "2026-12-20",
  "crypto-eip-712-typed-data-domain-mismatch": "2026-12-20",
  "crypto-eth-validator-exit-queue-days": "2026-12-20",
  "crypto-lido-steth-withdrawal-queue-time": "2026-12-20",
  "crypto-eigenlayer-restaking-7-day-escrow": "2026-12-20",
  "crypto-pendle-pt-yt-maturity-redemption": "2026-12-20",
  "crypto-hyperliquid-usdc-arbitrum-bridge": "2026-12-20",
  "crypto-ton-jetton-wallet-not-deployed": "2026-12-20",
  "crypto-btc-ordinals-brc20-dust-utxo": "2026-12-20",
  "crypto-btc-rbf-replace-by-fee-stuck": "2026-12-20",
  "crypto-wallet-drainer-setapprovalforall-nft": "2026-12-20",
  "crypto-exchange-api-key-ip-whitelist-error": "2026-12-20",
  /* Batch 18 was written and read from protocol, bridge, exchange and wallet
     documentation on 2026-12-20, so these fifty carry that day. */
  "solana-drift-perp-margin-liquidation": "2026-12-20",
  "solana-sanctum-lst-infinity-swap": "2026-12-20",
  "solana-squads-multisig-threshold-execute": "2026-12-20",
  "solana-dialect-blinks-action-failed": "2026-12-20",
  "solana-helius-das-api-asset-not-found": "2026-12-20",
  "solana-quicknode-add-on-rate-limit": "2026-12-20",
  "solana-anchor-idl-account-not-found": "2026-12-20",
  "solana-spl-governance-realm-vote-weight": "2026-12-20",
  "solana-bonkbot-buy-failed-slippage": "2026-12-20",
  "solana-trojan-bot-mev-protect-slow": "2026-12-20",
  "solana-photon-sol-priority-fee-setting": "2026-12-20",
  "solana-bullx-limit-order-not-triggered": "2026-12-20",
  "solana-dexscreener-token-info-update-paid": "2026-12-20",
  "solana-rugcheck-danger-top-holders-pct": "2026-12-20",
  "solana-sol-incinerator-burn-scam-nft": "2026-12-20",
  "solana-jupiter-swap-insufficient-sol-rent": "2026-12-20",
  "solana-phantom-browser-extension-freeze": "2026-12-20",
  "solana-solflare-staking-reward-not-showing": "2026-12-20",
  "solana-ledger-solana-app-update-required": "2026-12-20",
  "solana-pumpfun-dev-sold-all-warning": "2026-12-20",
  "crypto-gmx-v2-order-execution-fee": "2026-12-20",
  "crypto-dydx-v4-usdc-ibc-deposit": "2026-12-20",
  "crypto-ethena-usde-cooldown-7-days": "2026-12-20",
  "crypto-makerdao-sky-usds-upgrade": "2026-12-20",
  "crypto-curve-3pool-imbalance-slippage": "2026-12-20",
  "crypto-1inch-fusion-order-expired": "2026-12-20",
  "crypto-cowswap-mev-protection-pending": "2026-12-20",
  "crypto-polymarket-usdc-e-vs-native": "2026-12-20",
  "crypto-zksync-era-withdrawal-delay": "2026-12-20",
  "crypto-starknet-braavos-argent-deploy": "2026-12-20",
  "crypto-scroll-l2-bridge-claim-gas": "2026-12-20",
  "crypto-linea-bridge-manual-claim": "2026-12-20",
  "crypto-blast-eth-yield-claim-gas": "2026-12-20",
  "crypto-solana-to-base-usdc-cctp": "2026-12-20",
  "crypto-circle-cctp-attestation-pending": "2026-12-20",
  "crypto-coinbase-wallet-smart-wallet-passkey": "2026-12-20",
  "crypto-trust-wallet-bnb-beacon-migration": "2026-12-20",
  "crypto-exodus-wallet-high-btc-fee": "2026-12-20",
  "crypto-bitget-withdrawal-risk-control": "2026-12-20",
  "crypto-mexc-assessment-zone-delist": "2026-12-20",
  "crypto-htx-kyc-level-withdraw-limit": "2026-12-20",
  "crypto-korbit-travel-rule-whitelist": "2026-12-20",
  "crypto-coinone-kakao-bank-limit-krw": "2026-12-20",
  "crypto-eip-7702-delegation-phishing-sweep": "2026-12-20",
  "crypto-crypto-tax-fifo-cost-basis-error": "2026-12-20",
  "crypto-koinly-api-sync-missing-tx": "2026-12-20",
  "crypto-hardware-wallet-fake-tampered-seed": "2026-12-20",
  "crypto-clipboard-hijacker-malware-address": "2026-12-20",
  "crypto-discord-fake-collab-land-verify": "2026-12-20",
  "crypto-telegram-fake-safeguard-bot-scam": "2026-12-20",
  /* Batch 19 was written and read from wallet, protocol, bridge and exchange
     documentation on 2026-12-20, so these fifty carry that day. */
  "solana-mobile-saga-seeker-seed-vault": "2026-12-20",
  "solana-phantom-mobile-inapp-browser-connect": "2026-12-20",
  "solana-solflare-burner-wallet-create": "2026-12-20",
  "solana-backpack-mad-lads-staking": "2026-12-20",
  "solana-meteora-dlmm-bin-out-of-range": "2026-12-20",
  "solana-meteora-dynamic-vault-withdraw": "2026-12-20",
  "solana-phoenix-clob-limit-order-cancel": "2026-12-20",
  "solana-zeta-markets-margin-settlement": "2026-12-20",
  "solana-parcl-lp-30-day-lock": "2026-12-20",
  "solana-tensor-cnft-compressed-transfer": "2026-12-20",
  "solana-pumpfun-king-of-the-hill-threshold": "2026-12-20",
  "solana-raydium-cpmm-pool-create-fee": "2026-12-20",
  "solana-jito-mev-bundle-dropped": "2026-12-20",
  "solana-blinks-twitter-x-extension-not-showing": "2026-12-20",
  "solana-spl-token-metadata-update-authority": "2026-12-20",
  "solana-sns-bonfida-domain-resolver-expired": "2026-12-20",
  "solana-alldomains-sol-domain-renew": "2026-12-20",
  "solana-solana-cli-airdrop-rate-limit": "2026-12-20",
  "solana-keypair-json-permission-denied": "2026-12-20",
  "solana-token-account-frozen-usdc-blacklist": "2026-12-20",
  "crypto-bitcoin-taproot-bc1p-exchange-unsupported": "2026-12-20",
  "crypto-lightning-network-channel-force-close": "2026-12-20",
  "crypto-electrum-wallet-server-not-connected": "2026-12-20",
  "crypto-sparrow-wallet-psbt-multisig-error": "2026-12-20",
  "crypto-ethereum-blob-fee-eip-4844-spike": "2026-12-20",
  "crypto-arbitrum-stylus-contract-revert": "2026-12-20",
  "crypto-base-smart-wallet-gas-sponsorship": "2026-12-20",
  "crypto-morpho-blue-vault-supply-cap": "2026-12-20",
  "crypto-compound-v3-comet-collateral-factor": "2026-12-20",
  "crypto-yearn-v3-vault-withdrawal-slippage": "2026-12-20",
  "crypto-lido-wsteth-unwrapping-rate": "2026-12-20",
  "crypto-rocketpool-reth-mint-pool-full": "2026-12-20",
  "crypto-frax-sfrxeth-cooldown-withdraw": "2026-12-20",
  "crypto-solana-wormhole-ntt-transfer-stuck": "2026-12-20",
  "crypto-debridge-dln-order-cancel-refund": "2026-12-20",
  "crypto-jumper-lifi-bridge-route-failed": "2026-12-20",
  "crypto-thorchain-streaming-swap-refund": "2026-12-20",
  "crypto-chainlink-ccip-message-execution-failed": "2026-12-20",
  "crypto-binance-earn-locked-staking-early-redeem": "2026-12-20",
  "crypto-okx-web3-wallet-swap-slippage": "2026-12-20",
  "crypto-bybit-unified-trading-margin-liq": "2026-12-20",
  "crypto-kraken-pro-api-invalid-nonce": "2026-12-20",
  "crypto-gemini-active-trader-withdrawal-hold": "2026-12-20",
  "crypto-crypto-com-app-cronos-chain-memo": "2026-12-20",
  "crypto-metamask-portfolio-bridge-pending": "2026-12-20",
  "crypto-phantom-multichain-eth-polygon-gas": "2026-12-20",
  "crypto-revoke-cash-gas-estimation-high": "2026-12-20",
  "crypto-multisig-address-poisoning-zero-transfer": "2026-12-20",
  "crypto-malicious-browser-extension-drain": "2026-12-20",
  "crypto-sim-swap-sms-2fa-recovery-lock": "2026-12-20",
  /* Batch 20 was written and read from protocol, DeFi, Bitcoin, Ethereum,
     L2, exchange and wallet vendor documentation on 2026-12-20, so these
     fifty carry that day. */
  "solana-orca-whirlpool-harvest-rewards-fail": "2026-12-20",
  "solana-raydium-openbook-market-not-found": "2026-12-20",
  "solana-kamino-lend-withdraw-liquidity-error": "2026-12-20",
  "solana-drift-deposit-not-credited-account": "2026-12-20",
  "solana-marginfi-withdraw-collateral-health": "2026-12-20",
  "solana-sanctum-lst-price-depeg": "2026-12-20",
  "solana-magic-eden-nft-escrow-settlement": "2026-12-20",
  "solana-tensor-collection-bid-nft-not-sold": "2026-12-20",
  "solana-ledger-6985-denied-by-user": "2026-12-20",
  "solana-sign-in-with-solana-siws-domain-mismatch": "2026-12-20",
  "solana-stake-account-rent-unstake-withdraw": "2026-12-20",
  "solana-mobile-wallet-adapter-not-found": "2026-12-20",
  "solana-address-lookup-table-deactivate-close-rent": "2026-12-20",
  "solana-token-account-owner-wrong-program": "2026-12-20",
  "solana-cli-genesis-hash-mismatch-cluster": "2026-12-20",
  "solana-anchor-deploy-program-id-mismatch": "2026-12-20",
  "solana-metaplex-token-metadata-mismatch-error": "2026-12-20",
  "solana-helius-webhook-not-firing": "2026-12-20",
  "solana-priority-fee-api-no-estimate": "2026-12-20",
  "solana-validator-vote-account-closed-stake": "2026-12-20",
  "crypto-bitcoin-min-relay-fee-not-met": "2026-12-20",
  "crypto-bitcoin-insufficient-funds-unconfirmed-utxo": "2026-12-20",
  "crypto-bitcoin-core-wallet-not-loaded-rescan": "2026-12-20",
  "crypto-btc-dust-limit-546-sat": "2026-12-20",
  "crypto-ethereum-usdt-approve-zero-first": "2026-12-20",
  "crypto-uniswap-v3-stf-transfer-from-failed": "2026-12-20",
  "crypto-uniswap-insufficient-liquidity-route": "2026-12-20",
  "crypto-erc20-fee-on-transfer-swap-fails": "2026-12-20",
  "crypto-erc4337-aa21-didnt-pay-prefund": "2026-12-20",
  "crypto-ethereum-nonce-too-high-reset": "2026-12-20",
  "crypto-etherscan-bytecode-verification-mismatch": "2026-12-20",
  "crypto-arbitrum-retryable-ticket-expired": "2026-12-20",
  "crypto-optimism-cross-domain-deposit-not-credited": "2026-12-20",
  "crypto-polygon-pos-withdrawal-checkpoint-claim": "2026-12-20",
  "crypto-binance-filter-failure-min-notional": "2026-12-20",
  "crypto-bybit-order-price-limit-exceeded": "2026-12-20",
  "crypto-okx-insufficient-margin-mode": "2026-12-20",
  "crypto-upbit-market-order-amount-limit": "2026-12-20",
  "crypto-coinbase-ach-insufficient-funds-reversal": "2026-12-20",
  "crypto-trezor-bridge-device-not-recognized": "2026-12-20",
  "crypto-crypto-com-withdrawal-whitelist-24h": "2026-12-20",
  "crypto-fixer-recovery-agent-scam": "2026-12-20",
  "crypto-fake-ledger-live-popup-seed": "2026-12-20",
  "crypto-android-apk-fake-wallet-clone": "2026-12-20",
  "crypto-ledger-forgot-pin-three-attempts": "2026-12-20",
  "crypto-ethereum-ens-reverse-record-missing": "2026-12-20",
  "crypto-ethereum-mev-sandwich-slippage": "2026-12-20",
  "crypto-zksync-fee-estimation-failed": "2026-12-20",
  "crypto-vpn-region-restricted-exchange": "2026-12-20",
  "crypto-keystore-json-password-forgotten": "2026-12-20"
};
const BATCH13 = ["solana-keypair-json-64-bytes-vs-32-seed",
  "solana-wrapped-sol-wsol-unwrap-syncnative",
  "solana-account-loaded-twice-duplicate-account-keys",
  "solana-cannot-send-full-sol-balance-rent-exempt",
  "solana-token-metadata-missing-phantom-metaplex",
  "solana-phantom-transaction-dropped-unconfirmed",
  "crypto-usdt-sent-wrong-network-recovery",
  "crypto-exchange-deposit-memo-tag-missing",
  "crypto-metamask-nonce-too-low-stuck-transaction",
  "crypto-bip39-mnemonic-checksum-invalid-word"];
const BATCH14 = [
  "chrome-err-connection-timed-out",
  "chrome-err-ssl-protocol-error",
  "chrome-dns-probe-finished-nxdomain",
  "chrome-status-access-violation",
  "chrome-aw-snap-page-crash",
  "chrome-your-connection-is-not-private",
  "chrome-err-cache-miss-form-resubmission",
  "chrome-err-too-many-redirects",
  "chrome-webgl-not-supported",
  "chrome-microphone-camera-permission-blocked",
  "chrome-download-failed-network-error",
  "chrome-extension-corrupted-could-not-load-manifest",
  "localstorage-quota-exceeded",
  "chrome-err-connection-reset",
  "windows-korean-ime-hangul-not-typing",
  "windows-fullwidth-halfwidth-hangul-wake",
  "windows-ctrl-key-stuck-sticky-keys",
  "windows-0x80070005-access-is-denied",
  "windows-0x80070002-file-not-found",
  "windows-0x800f0922-update-error",
  "windows-sfc-scannow-dism-restorehealth",
  "the-file-is-too-large-for-the-destination-file-system",
  "another-program-is-currently-using-this-file",
  "windows-0xc000007b-application-unable-to-start",
  "windows-0xc0000142-dll-initialization-failed",
  "windows-smartscreen-protected-your-pc",
  "windows-user-profile-service-failed-sign-in",
  "windows-printer-error-0x0000011b",
  "windows-network-folder-0x800704cf",
  "windows-disk-write-protected"];
const BATCH15 = [
  "solana-account-does-not-exist-new-wallet",
  "solana-phantom-balance-not-updating",
  "solana-phantom-connect-popup-not-opening",
  "solana-phantom-token-hidden-missing",
  "solana-phantom-no-quotes-available-swap",
  "solana-phantom-cant-send-or-sell-token",
  "solana-ledger-blind-signing-required",
  "solana-ledger-transport-error-device-not-found",
  "solana-staking-unstake-deactivation-epoch",
  "solana-usdc-usdt-official-mint-address",
  "solana-airdrop-claim-failed",
  "solana-solscan-transaction-not-found",
  "solana-devnet-airdrop-faucet-410",
  "solana-walletconnect-session-expired-qr",
  "solana-seed-phrase-restores-different-address",
  "crypto-metamask-execution-reverted",
  "crypto-metamask-gas-estimation-failed",
  "crypto-metamask-insufficient-funds-for-gas",
  "crypto-metamask-unrecognized-chain-id",
  "crypto-metamask-token-not-showing-import",
  "crypto-ethereum-transaction-out-of-gas",
  "crypto-uniswapv2router-expired-deadline",
  "crypto-pancakeswap-insufficient-output-amount",
  "crypto-binance-withdrawal-network-congestion",
  "crypto-exchange-minimum-deposit-not-credited",
  "crypto-coinbase-withdrawal-pending",
  "crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-trc20-usdt-transfer-out-of-energy",
  "crypto-arbitrum-withdrawal-7-days-challenge-period",
  "crypto-sent-wrong-address-recovery"];
const BATCH16 = [
  "solana-priority-fee-too-low",
  "solana-compute-unit-limit-exceeded",
  "solana-jito-tip-not-landed",
  "pumpfun-bonding-curve-migration-paused",
  "raydium-lp-remove-liquidity-failed",
  "solflare-extension-locked-not-signing",
  "solana-spl-token-burn-close-account-rent",
  "solana-wrapped-sol-unwrap-stuck",
  "solana-program-failed-to-complete-out-of-compute",
  "solana-signature-verification-failed",
  "solana-anchor-account-discriminator-mismatch",
  "solana-ata-already-exists-init-if-needed",
  "solana-alt-lookup-table-not-found",
  "solana-versioned-transaction-legacy-wallet",
  "solana-nft-compressed-cnft-not-showing",
  "solana-token-freeze-authority-warning",
  "solana-rpc-node-behind-slots",
  "solana-memo-program-invalid-utf8",
  "solana-stake-pool-withdraw-delay",
  "solana-jupiter-limit-order-not-filling",
  "crypto-base-network-eth-not-showing",
  "crypto-polygon-matic-pol-migration-stuck",
  "crypto-optimism-withdrawal-7-days",
  "crypto-usdc-erc20-vs-native-bridge",
  "crypto-approve-unlimited-token-allowance-revoke",
  "crypto-hardware-wallet-contract-data-disabled",
  "crypto-okx-withdrawal-suspended-maintenance",
  "crypto-bybit-2fa-lost-reset",
  "crypto-upbit-travel-rule-deposit-blocked",
  "crypto-bithumb-external-wallet-whitelist",
  "crypto-krw-exchange-memo-missing",
  "crypto-ton-tonkeeper-comment-missing",
  "crypto-sui-gas-object-locked",
  "crypto-aptos-sequence-number-too-old",
  "crypto-tron-trc20-bandwidth-insufficient",
  "crypto-avalanche-c-chain-vs-x-chain",
  "crypto-cosmos-ibc-timeout-refund",
  "crypto-uniswap-permit2-signature-error",
  "crypto-aave-health-factor-liquidation-threshold",
  "crypto-ens-domain-resolver-not-set",
  "crypto-ledger-live-synchronization-error",
  "crypto-trezor-passphrase-hidden-wallet",
  "crypto-metamask-pending-transaction-cancel-nonce",
  "crypto-erc20-transfer-from-exceeds-allowance",
  "crypto-solidity-arithmetic-overflow-panic-0x11",
  "crypto-wrapped-eth-weth-unwrap-gas",
  "crypto-stablecoin-depeg-curve-slippage",
  "crypto-dusting-attack-unknown-token-wallet",
  "crypto-fake-airdrop-nft-burn-scam",
  "crypto-seed-phrase-phishing-typed-on-site"];
const BATCH17 = [
  "solana-raydium-clmm-position-out-of-range",
  "solana-orca-whirlpool-tick-array-error",
  "solana-kamino-vault-withdraw-paused",
  "solana-marginfi-health-factor-borrow-limit",
  "solana-jito-sol-unstake-delayed-ticket",
  "solana-marinade-msol-delayed-unstake",
  "solana-pyth-oracle-price-stale-error",
  "solana-metaplex-core-nft-freeze",
  "solana-tensor-bid-pool-insufficient-sol",
  "solana-magic-eden-listing-expired",
  "solana-token-2022-permanent-delegate-risk",
  "solana-token-2022-non-transferable-soulbound",
  "solana-rpc-getprogramaccounts-disabled",
  "solana-websocket-subscription-dropped",
  "solana-durable-nonce-already-used",
  "solana-phantom-hardware-ledger-usb-hid",
  "solana-backpack-xft-session-error",
  "solana-jupiter-dca-order-skipped",
  "solana-jupiter-perps-liquidation-price",
  "solana-pumpfun-comment-thread-spam-hidden",
  "crypto-wormhole-vaa-redeem-not-found",
  "crypto-layerzero-lz-scan-inflight-stuck",
  "crypto-stargate-bridge-dst-gas-low",
  "crypto-across-bridge-relayer-fill-delay",
  "crypto-binance-p2p-appeal-frozen-order",
  "crypto-binance-futures-adl-auto-deleveraging",
  "crypto-okx-unified-account-margin-ratio",
  "crypto-bybit-copy-trading-slippage",
  "crypto-kucoin-trading-password-reset",
  "crypto-gateio-startup-kyc-restricted",
  "crypto-coinbase-account-under-review-hold",
  "crypto-kraken-ach-withdrawal-7-day-hold",
  "crypto-upbit-withdraw-limit-24h-first-deposit",
  "crypto-bithumb-travel-rule-metamask-verify",
  "crypto-metamask-snap-permission-blocked",
  "crypto-rabby-wallet-simulation-mismatch",
  "crypto-safe-multisig-threshold-not-met",
  "crypto-gnosis-safe-nonce-out-of-order",
  "crypto-eip-1559-max-fee-below-base-fee",
  "crypto-eip-712-typed-data-domain-mismatch",
  "crypto-eth-validator-exit-queue-days",
  "crypto-lido-steth-withdrawal-queue-time",
  "crypto-eigenlayer-restaking-7-day-escrow",
  "crypto-pendle-pt-yt-maturity-redemption",
  "crypto-hyperliquid-usdc-arbitrum-bridge",
  "crypto-ton-jetton-wallet-not-deployed",
  "crypto-btc-ordinals-brc20-dust-utxo",
  "crypto-btc-rbf-replace-by-fee-stuck",
  "crypto-wallet-drainer-setapprovalforall-nft",
  "crypto-exchange-api-key-ip-whitelist-error"
];
const BATCH18 = [
  "solana-drift-perp-margin-liquidation",
  "solana-sanctum-lst-infinity-swap",
  "solana-squads-multisig-threshold-execute",
  "solana-dialect-blinks-action-failed",
  "solana-helius-das-api-asset-not-found",
  "solana-quicknode-add-on-rate-limit",
  "solana-anchor-idl-account-not-found",
  "solana-spl-governance-realm-vote-weight",
  "solana-bonkbot-buy-failed-slippage",
  "solana-trojan-bot-mev-protect-slow",
  "solana-photon-sol-priority-fee-setting",
  "solana-bullx-limit-order-not-triggered",
  "solana-dexscreener-token-info-update-paid",
  "solana-rugcheck-danger-top-holders-pct",
  "solana-sol-incinerator-burn-scam-nft",
  "solana-jupiter-swap-insufficient-sol-rent",
  "solana-phantom-browser-extension-freeze",
  "solana-solflare-staking-reward-not-showing",
  "solana-ledger-solana-app-update-required",
  "solana-pumpfun-dev-sold-all-warning",
  "crypto-gmx-v2-order-execution-fee",
  "crypto-dydx-v4-usdc-ibc-deposit",
  "crypto-ethena-usde-cooldown-7-days",
  "crypto-makerdao-sky-usds-upgrade",
  "crypto-curve-3pool-imbalance-slippage",
  "crypto-1inch-fusion-order-expired",
  "crypto-cowswap-mev-protection-pending",
  "crypto-polymarket-usdc-e-vs-native",
  "crypto-zksync-era-withdrawal-delay",
  "crypto-starknet-braavos-argent-deploy",
  "crypto-scroll-l2-bridge-claim-gas",
  "crypto-linea-bridge-manual-claim",
  "crypto-blast-eth-yield-claim-gas",
  "crypto-solana-to-base-usdc-cctp",
  "crypto-circle-cctp-attestation-pending",
  "crypto-coinbase-wallet-smart-wallet-passkey",
  "crypto-trust-wallet-bnb-beacon-migration",
  "crypto-exodus-wallet-high-btc-fee",
  "crypto-bitget-withdrawal-risk-control",
  "crypto-mexc-assessment-zone-delist",
  "crypto-htx-kyc-level-withdraw-limit",
  "crypto-korbit-travel-rule-whitelist",
  "crypto-coinone-kakao-bank-limit-krw",
  "crypto-eip-7702-delegation-phishing-sweep",
  "crypto-crypto-tax-fifo-cost-basis-error",
  "crypto-koinly-api-sync-missing-tx",
  "crypto-hardware-wallet-fake-tampered-seed",
  "crypto-clipboard-hijacker-malware-address",
  "crypto-discord-fake-collab-land-verify",
  "crypto-telegram-fake-safeguard-bot-scam"
];
const BATCH19 = [
  "solana-mobile-saga-seeker-seed-vault",
  "solana-phantom-mobile-inapp-browser-connect",
  "solana-solflare-burner-wallet-create",
  "solana-backpack-mad-lads-staking",
  "solana-meteora-dlmm-bin-out-of-range",
  "solana-meteora-dynamic-vault-withdraw",
  "solana-phoenix-clob-limit-order-cancel",
  "solana-zeta-markets-margin-settlement",
  "solana-parcl-lp-30-day-lock",
  "solana-tensor-cnft-compressed-transfer",
  "solana-pumpfun-king-of-the-hill-threshold",
  "solana-raydium-cpmm-pool-create-fee",
  "solana-jito-mev-bundle-dropped",
  "solana-blinks-twitter-x-extension-not-showing",
  "solana-spl-token-metadata-update-authority",
  "solana-sns-bonfida-domain-resolver-expired",
  "solana-alldomains-sol-domain-renew",
  "solana-solana-cli-airdrop-rate-limit",
  "solana-keypair-json-permission-denied",
  "solana-token-account-frozen-usdc-blacklist",
  "crypto-bitcoin-taproot-bc1p-exchange-unsupported",
  "crypto-lightning-network-channel-force-close",
  "crypto-electrum-wallet-server-not-connected",
  "crypto-sparrow-wallet-psbt-multisig-error",
  "crypto-ethereum-blob-fee-eip-4844-spike",
  "crypto-arbitrum-stylus-contract-revert",
  "crypto-base-smart-wallet-gas-sponsorship",
  "crypto-morpho-blue-vault-supply-cap",
  "crypto-compound-v3-comet-collateral-factor",
  "crypto-yearn-v3-vault-withdrawal-slippage",
  "crypto-lido-wsteth-unwrapping-rate",
  "crypto-rocketpool-reth-mint-pool-full",
  "crypto-frax-sfrxeth-cooldown-withdraw",
  "crypto-solana-wormhole-ntt-transfer-stuck",
  "crypto-debridge-dln-order-cancel-refund",
  "crypto-jumper-lifi-bridge-route-failed",
  "crypto-thorchain-streaming-swap-refund",
  "crypto-chainlink-ccip-message-execution-failed",
  "crypto-binance-earn-locked-staking-early-redeem",
  "crypto-okx-web3-wallet-swap-slippage",
  "crypto-bybit-unified-trading-margin-liq",
  "crypto-kraken-pro-api-invalid-nonce",
  "crypto-gemini-active-trader-withdrawal-hold",
  "crypto-crypto-com-app-cronos-chain-memo",
  "crypto-metamask-portfolio-bridge-pending",
  "crypto-phantom-multichain-eth-polygon-gas",
  "crypto-revoke-cash-gas-estimation-high",
  "crypto-multisig-address-poisoning-zero-transfer",
  "crypto-malicious-browser-extension-drain",
  "crypto-sim-swap-sms-2fa-recovery-lock",
];
const NEW20 = ["node-readfile-eisdir-no-path", "bash-kill-sigquit-background-ignored",
  "linux-timeout-kill-signal-exit-code", "http-206-content-range-vs-416",
  "execve-arg-max-single-argument-limit", "javascript-array-at-negative-index",
  "git-cherry-pick-new-commit-hash", "sql-not-in-null-subquery",
  "python-round-half-even", "linux-chmod-x-directory-traversal",
  "node-json-parse-prototype-pollution-proto", "node-buffer-alloc-vs-allocunsafe",
  "node-path-join-vs-resolve", "bash-subshell-pipe-variable-lost",
  "git-reset-soft-mixed-hard-reflog", "sqlite-wal-checkpoint-concurrent-reader",
  "python-dict-iteration-runtimeerror-changed-size", "python-json-dumps-ensure-ascii-korean",
  "linux-symlink-relative-target-resolution", "sql-having-vs-where-grouping",
  /* batch 12, 2026-12-12 */
  "javascript-object-freeze-shallow-nested", "node-require-cache-module-reload",
  "python-shallow-copy-nested-list", "bash-empty-array-set-u-quoting",
  "git-stash-untracked-files", "sqlite-unique-null-multiple-rows",
  "http-expect-100-continue-delay", "linux-hardlink-vs-symlink-delete",
  "node-writable-write-false-drain", "python-int-interning-256"];

/* The four desks, exactly as the 578 other pages on the site print them
   (scan/, errors/, glossary/, compare/, guides/, badge/). The href strings
   are the HTML form, so the Bybit row keeps its &amp; escapes. */
const DESKS = [
  { name: "Trojan Bot", cls: "ft-trojan", tag: "10% Fee Off",
    href: "https://t.me/solana_trojanbot?start=r-00junjne4u5" },
  { name: "GMGN.AI", cls: "ft-gmgn", tag: "Smart Money &amp; Chart",
    href: "https://gmgn.ai/?ref=jE7Ondch" },
  { name: "OKX Web3", cls: "ft-okx", tag: "5% Fee Off",
    href: "https://web3.okx.com/join/AUTOCAT" },
  { name: "Bybit", cls: "ft-bybit", tag: "$100 Welcome Gift",
    href: "https://www.bybit.com/invite?ref=1ZV7NQ&amp;medium=referral&amp;utm_campaign=evergreen&amp;share_to=link" }
];
const DESK_HREFS = DESKS.map(d => d.href);
function count(hay, needle) { return hay.split(needle).length - 1; }

let failures = 0;
function ok(label, cond, extra) {
  if (cond) console.log("PASS  " + label);
  else { failures++; console.log("FAIL  " + label + (extra === undefined ? "" : " -> " + JSON.stringify(extra).slice(0, 400))); }
}

/* ---------- 0. the files ---------- */
const files = fs.readdirSync(QA).sort();
const htmls = files.filter(f => f.endsWith(".html")).sort();
const SLUGS = [
  "why-json-parse-breaks-18-digit-ids",
  "jwt-decode-vs-verify-security",
  "cron-day-of-month-day-of-week-or-rule",
  "solana-mint-authority-revoked-check",
  "solana-bundle-wallets-vs-organic-buyers",
  "base64-vs-base64url-jwt-padding",
  "unix-timestamp-seconds-vs-milliseconds-bug",
  "uuid-v4-collision-and-crypto-randomuuid",
  "solana-freeze-authority-honeypot-risk",
  "solana-token-2022-transfer-fee-extension",
  "jwt-exp-nbf-timezone-utc-bug",
  "json-bigint-precision-loss-javascript",
  "cors-preflight-options-403-404-fix",
  "solana-priority-fee-cu-limit-explained",
  "url-encode-percent20-vs-plus-query",
  "http-429-retry-after-header-handling",
  "http-502-bad-gateway-vs-504-timeout",
  "utf8-bom-excel-garbled-korean-csv",
  "semver-caret-vs-tilde-0x-versions",
  "solana-rpc-429-rate-limit-backoff",
  "cron-every-5-minutes-vs-at-minute-5",
  "http-401-vs-403-api-auth",
  "json-stringify-undefined-nan-null",
  "curl-data-implies-post-vs-get",
  "regex-greedy-vs-lazy-matching",
  "solana-priority-fee-to-validator-simd-0096",
  "solana-base58-no-checksum-pitfalls",
  "solana-rent-2575-lamports-simd-0437",
  "solana-setauthority-drainer-signature-check",
  "run-solana-mcp-deno-zero-install",
  /* batch 2, 2026-12-10 */
  "solana-versioned-transaction-v0-address-lookup-table",
  "solana-blockhash-not-found-150-blocks",
  "solana-commitment-processed-confirmed-finalized",
  "solana-associated-token-account-derivation",
  "solana-token-2022-vs-spl-token-swap-fails",
  "solana-jito-tip-vs-priority-fee",
  "solana-simulate-transaction-passes-onchain-fails",
  "solana-getprogramaccounts-dataslice-memcmp",
  "jwt-alg-none-verification-bypass",
  "cron-five-vs-six-fields-seconds",
  "sql-left-join-filter-where-becomes-inner",
  "csv-quoting-comma-quote-linebreak",
  "btoa-throws-utf8-base64",
  "uuid-v4-vs-v7-index-locality",
  "http-304-no-body-conditional-request"
,
  /* batch 6, 2026-12-10: the fifteen that take the cluster to sixty */
  "solana-gettransaction-null-status-confirmed",
  "solana-instruction-error-index",
  "solana-two-calls-token-accounts-both-programs",
  "solana-durable-nonce-first-instruction",
  "solana-getmultipleaccounts-100-limit",
  "solana-getbalance-mint-lamports-not-supply",
  "solana-token-amount-decimals-uiamount",
  "javascript-date-only-string-parsed-as-utc",
  "sql-count-star-vs-count-column-null",
  "shell-unquoted-variable-word-splitting",
  "git-rebase-rewrites-commit-hashes",
  "javascript-sort-default-string-order",
  "javascript-await-inside-foreach",
  "javascript-tofixed-rounding-1-005",
  "javascript-regex-global-lastindex",
  /* batch 7, 2026-12-10: the twenty that take the cluster to eighty */
  "solana-mint-account-82-byte-layout",
  "solana-getsignaturesforaddress-before-until",
  "solana-getaccountinfo-base64-zstd-vs-jsonparsed",
  "solana-v0-loaded-addresses-index-mapping",
  "solana-system-transfer-12-byte-instruction-data",
  "solana-memo-utf8-bytes-1232-limit",
  "solana-getslot-vs-getblockheight-skipped-slots",
  "solana-getblocktime-null-vs-skipped-slot",
  "solana-token-2022-account-type-byte-165",
  "solana-epochinfo-slotindex-432000",
  "javascript-object-keys-integer-order",
  "javascript-promise-all-vs-allsettled",
  "javascript-structuredclone-vs-json-roundtrip",
  "python-dict-insertion-order-defaultdict",
  "sql-order-by-nulls-first-last",
  "sql-limit-without-order-by",
  "http-301-302-vs-307-308-post-body",
  "http-content-length-vs-chunked-transfer",
  "git-detached-head-commit-recovery",
  "shell-set-e-does-not-exit",
  /* batch 8, 2026-12-10: the ten Solana answers that take the cluster to ninety */
  "solana-computebudget-instruction-tags",
  "solana-base-fee-5000-lamports-signature",
  "solana-message-header-3-bytes",
  "solana-token-account-165-byte-layout",
  "solana-transferchecked-4-accounts",
  "solana-anchor-instruction-discriminator-8-bytes",
  "solana-getleaderschedule-432000-assignments",
  "solana-getrecentprioritizationfees-zero-median",
  "solana-version1-transaction-config",
  "solana-failed-transaction-census",
  /* batch 9, 2026-12-10: the ten developer answers that finish it at one hundred */
  "node-readfile-vs-createreadstream",
  "node-fetch-timeout-abortsignal",
  "python-mutable-default-argument",
  "bash-double-bracket-vs-single-bracket",
  "curl-silent-vs-fail-flags",
  "git-revert-vs-reset-soft",
  "sql-join-fanout-double-count",
  "node-event-loop-microtask-timer-order",
  "regex-catastrophic-backtracking",
  "sql-union-vs-union-all",
  /* batch 10, 2026-12-12: the ten that take the cluster to one hundred and ten */
  "node-readfile-eisdir-no-path",
  "bash-kill-sigquit-background-ignored",
  "linux-timeout-kill-signal-exit-code",
  "http-206-content-range-vs-416",
  "execve-arg-max-single-argument-limit",
  "javascript-array-at-negative-index",
  "git-cherry-pick-new-commit-hash",
  "sql-not-in-null-subquery",
  "python-round-half-even",
  "linux-chmod-x-directory-traversal",
  /* batch 11, 2026-12-12: the ten that take the cluster to one hundred and twenty */
  "node-json-parse-prototype-pollution-proto",
  "node-buffer-alloc-vs-allocunsafe",
  "node-path-join-vs-resolve",
  "bash-subshell-pipe-variable-lost",
  "git-reset-soft-mixed-hard-reflog",
  "sqlite-wal-checkpoint-concurrent-reader",
  "python-dict-iteration-runtimeerror-changed-size",
  "python-json-dumps-ensure-ascii-korean",
  "linux-symlink-relative-target-resolution",
  "sql-having-vs-where-grouping",
  /* batch 12, 2026-12-12: the ten that take the cluster to one hundred and thirty */
  "javascript-object-freeze-shallow-nested",
  "node-require-cache-module-reload",
  "python-shallow-copy-nested-list",
  "bash-empty-array-set-u-quoting",
  "git-stash-untracked-files",
  "sqlite-unique-null-multiple-rows",
  "http-expect-100-continue-delay",
  "linux-hardlink-vs-symlink-delete",
  "node-writable-write-false-drain",
  "python-int-interning-256",
  /* batch 13, 2026-12-20: the ten that take the cluster to one hundred and forty */
  "solana-keypair-json-64-bytes-vs-32-seed",
  "solana-wrapped-sol-wsol-unwrap-syncnative",
  "solana-account-loaded-twice-duplicate-account-keys",
  "solana-cannot-send-full-sol-balance-rent-exempt",
  "solana-token-metadata-missing-phantom-metaplex",
  "solana-phantom-transaction-dropped-unconfirmed",
  "crypto-usdt-sent-wrong-network-recovery",
  "crypto-exchange-deposit-memo-tag-missing",
  "crypto-metamask-nonce-too-low-stuck-transaction",
  "crypto-bip39-mnemonic-checksum-invalid-word",
  /* batch 14, 2026-12-20: the thirty that take the cluster to one hundred and seventy */
  "chrome-err-connection-timed-out",
  "chrome-err-ssl-protocol-error",
  "chrome-dns-probe-finished-nxdomain",
  "chrome-status-access-violation",
  "chrome-aw-snap-page-crash",
  "chrome-your-connection-is-not-private",
  "chrome-err-cache-miss-form-resubmission",
  "chrome-err-too-many-redirects",
  "chrome-webgl-not-supported",
  "chrome-microphone-camera-permission-blocked",
  "chrome-download-failed-network-error",
  "chrome-extension-corrupted-could-not-load-manifest",
  "localstorage-quota-exceeded",
  "chrome-err-connection-reset",
  "windows-korean-ime-hangul-not-typing",
  "windows-fullwidth-halfwidth-hangul-wake",
  "windows-ctrl-key-stuck-sticky-keys",
  "windows-0x80070005-access-is-denied",
  "windows-0x80070002-file-not-found",
  "windows-0x800f0922-update-error",
  "windows-sfc-scannow-dism-restorehealth",
  "the-file-is-too-large-for-the-destination-file-system",
  "another-program-is-currently-using-this-file",
  "windows-0xc000007b-application-unable-to-start",
  "windows-0xc0000142-dll-initialization-failed",
  "windows-smartscreen-protected-your-pc",
  "windows-user-profile-service-failed-sign-in",
  "windows-printer-error-0x0000011b",
  "windows-network-folder-0x800704cf",
  "windows-disk-write-protected",
  /* batch 15, 2026-12-20: the thirty crypto, wallet, exchange and DEX answers that take the cluster to two hundred */
  "solana-account-does-not-exist-new-wallet",
  "solana-phantom-balance-not-updating",
  "solana-phantom-connect-popup-not-opening",
  "solana-phantom-token-hidden-missing",
  "solana-phantom-no-quotes-available-swap",
  "solana-phantom-cant-send-or-sell-token",
  "solana-ledger-blind-signing-required",
  "solana-ledger-transport-error-device-not-found",
  "solana-staking-unstake-deactivation-epoch",
  "solana-usdc-usdt-official-mint-address",
  "solana-airdrop-claim-failed",
  "solana-solscan-transaction-not-found",
  "solana-devnet-airdrop-faucet-410",
  "solana-walletconnect-session-expired-qr",
  "solana-seed-phrase-restores-different-address",
  "crypto-metamask-execution-reverted",
  "crypto-metamask-gas-estimation-failed",
  "crypto-metamask-insufficient-funds-for-gas",
  "crypto-metamask-unrecognized-chain-id",
  "crypto-metamask-token-not-showing-import",
  "crypto-ethereum-transaction-out-of-gas",
  "crypto-uniswapv2router-expired-deadline",
  "crypto-pancakeswap-insufficient-output-amount",
  "crypto-binance-withdrawal-network-congestion",
  "crypto-exchange-minimum-deposit-not-credited",
  "crypto-coinbase-withdrawal-pending",
  "crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-trc20-usdt-transfer-out-of-energy",
  "crypto-arbitrum-withdrawal-7-days-challenge-period",
  "crypto-sent-wrong-address-recovery",
  /* batch 16, 2026-12-20: fifty more crypto, Solana, exchange, bridge and security answers */
  "solana-priority-fee-too-low",
  "solana-compute-unit-limit-exceeded",
  "solana-jito-tip-not-landed",
  "pumpfun-bonding-curve-migration-paused",
  "raydium-lp-remove-liquidity-failed",
  "solflare-extension-locked-not-signing",
  "solana-spl-token-burn-close-account-rent",
  "solana-wrapped-sol-unwrap-stuck",
  "solana-program-failed-to-complete-out-of-compute",
  "solana-signature-verification-failed",
  "solana-anchor-account-discriminator-mismatch",
  "solana-ata-already-exists-init-if-needed",
  "solana-alt-lookup-table-not-found",
  "solana-versioned-transaction-legacy-wallet",
  "solana-nft-compressed-cnft-not-showing",
  "solana-token-freeze-authority-warning",
  "solana-rpc-node-behind-slots",
  "solana-memo-program-invalid-utf8",
  "solana-stake-pool-withdraw-delay",
  "solana-jupiter-limit-order-not-filling",
  "crypto-base-network-eth-not-showing",
  "crypto-polygon-matic-pol-migration-stuck",
  "crypto-optimism-withdrawal-7-days",
  "crypto-usdc-erc20-vs-native-bridge",
  "crypto-approve-unlimited-token-allowance-revoke",
  "crypto-hardware-wallet-contract-data-disabled",
  "crypto-okx-withdrawal-suspended-maintenance",
  "crypto-bybit-2fa-lost-reset",
  "crypto-upbit-travel-rule-deposit-blocked",
  "crypto-bithumb-external-wallet-whitelist",
  "crypto-krw-exchange-memo-missing",
  "crypto-ton-tonkeeper-comment-missing",
  "crypto-sui-gas-object-locked",
  "crypto-aptos-sequence-number-too-old",
  "crypto-tron-trc20-bandwidth-insufficient",
  "crypto-avalanche-c-chain-vs-x-chain",
  "crypto-cosmos-ibc-timeout-refund",
  "crypto-uniswap-permit2-signature-error",
  "crypto-aave-health-factor-liquidation-threshold",
  "crypto-ens-domain-resolver-not-set",
  "crypto-ledger-live-synchronization-error",
  "crypto-trezor-passphrase-hidden-wallet",
  "crypto-metamask-pending-transaction-cancel-nonce",
  "crypto-erc20-transfer-from-exceeds-allowance",
  "crypto-solidity-arithmetic-overflow-panic-0x11",
  "crypto-wrapped-eth-weth-unwrap-gas",
  "crypto-stablecoin-depeg-curve-slippage",
  "crypto-dusting-attack-unknown-token-wallet",
  "crypto-fake-airdrop-nft-burn-scam",
  "crypto-seed-phrase-phishing-typed-on-site",
  /* batch 17, 2026-12-20: fifty more Solana DeFi/NFT and crypto bridge, exchange, wallet and staking answers */
  "solana-raydium-clmm-position-out-of-range",
  "solana-orca-whirlpool-tick-array-error",
  "solana-kamino-vault-withdraw-paused",
  "solana-marginfi-health-factor-borrow-limit",
  "solana-jito-sol-unstake-delayed-ticket",
  "solana-marinade-msol-delayed-unstake",
  "solana-pyth-oracle-price-stale-error",
  "solana-metaplex-core-nft-freeze",
  "solana-tensor-bid-pool-insufficient-sol",
  "solana-magic-eden-listing-expired",
  "solana-token-2022-permanent-delegate-risk",
  "solana-token-2022-non-transferable-soulbound",
  "solana-rpc-getprogramaccounts-disabled",
  "solana-websocket-subscription-dropped",
  "solana-durable-nonce-already-used",
  "solana-phantom-hardware-ledger-usb-hid",
  "solana-backpack-xft-session-error",
  "solana-jupiter-dca-order-skipped",
  "solana-jupiter-perps-liquidation-price",
  "solana-pumpfun-comment-thread-spam-hidden",
  "crypto-wormhole-vaa-redeem-not-found",
  "crypto-layerzero-lz-scan-inflight-stuck",
  "crypto-stargate-bridge-dst-gas-low",
  "crypto-across-bridge-relayer-fill-delay",
  "crypto-binance-p2p-appeal-frozen-order",
  "crypto-binance-futures-adl-auto-deleveraging",
  "crypto-okx-unified-account-margin-ratio",
  "crypto-bybit-copy-trading-slippage",
  "crypto-kucoin-trading-password-reset",
  "crypto-gateio-startup-kyc-restricted",
  "crypto-coinbase-account-under-review-hold",
  "crypto-kraken-ach-withdrawal-7-day-hold",
  "crypto-upbit-withdraw-limit-24h-first-deposit",
  "crypto-bithumb-travel-rule-metamask-verify",
  "crypto-metamask-snap-permission-blocked",
  "crypto-rabby-wallet-simulation-mismatch",
  "crypto-safe-multisig-threshold-not-met",
  "crypto-gnosis-safe-nonce-out-of-order",
  "crypto-eip-1559-max-fee-below-base-fee",
  "crypto-eip-712-typed-data-domain-mismatch",
  "crypto-eth-validator-exit-queue-days",
  "crypto-lido-steth-withdrawal-queue-time",
  "crypto-eigenlayer-restaking-7-day-escrow",
  "crypto-pendle-pt-yt-maturity-redemption",
  "crypto-hyperliquid-usdc-arbitrum-bridge",
  "crypto-ton-jetton-wallet-not-deployed",
  "crypto-btc-ordinals-brc20-dust-utxo",
  "crypto-btc-rbf-replace-by-fee-stuck",
  "crypto-wallet-drainer-setapprovalforall-nft",
  "crypto-exchange-api-key-ip-whitelist-error",
  /* batch 18, 2026-12-20: fifty more Solana and crypto answers, taking the cluster to 350 */
  "solana-drift-perp-margin-liquidation",
  "solana-sanctum-lst-infinity-swap",
  "solana-squads-multisig-threshold-execute",
  "solana-dialect-blinks-action-failed",
  "solana-helius-das-api-asset-not-found",
  "solana-quicknode-add-on-rate-limit",
  "solana-anchor-idl-account-not-found",
  "solana-spl-governance-realm-vote-weight",
  "solana-bonkbot-buy-failed-slippage",
  "solana-trojan-bot-mev-protect-slow",
  "solana-photon-sol-priority-fee-setting",
  "solana-bullx-limit-order-not-triggered",
  "solana-dexscreener-token-info-update-paid",
  "solana-rugcheck-danger-top-holders-pct",
  "solana-sol-incinerator-burn-scam-nft",
  "solana-jupiter-swap-insufficient-sol-rent",
  "solana-phantom-browser-extension-freeze",
  "solana-solflare-staking-reward-not-showing",
  "solana-ledger-solana-app-update-required",
  "solana-pumpfun-dev-sold-all-warning",
  "crypto-gmx-v2-order-execution-fee",
  "crypto-dydx-v4-usdc-ibc-deposit",
  "crypto-ethena-usde-cooldown-7-days",
  "crypto-makerdao-sky-usds-upgrade",
  "crypto-curve-3pool-imbalance-slippage",
  "crypto-1inch-fusion-order-expired",
  "crypto-cowswap-mev-protection-pending",
  "crypto-polymarket-usdc-e-vs-native",
  "crypto-zksync-era-withdrawal-delay",
  "crypto-starknet-braavos-argent-deploy",
  "crypto-scroll-l2-bridge-claim-gas",
  "crypto-linea-bridge-manual-claim",
  "crypto-blast-eth-yield-claim-gas",
  "crypto-solana-to-base-usdc-cctp",
  "crypto-circle-cctp-attestation-pending",
  "crypto-coinbase-wallet-smart-wallet-passkey",
  "crypto-trust-wallet-bnb-beacon-migration",
  "crypto-exodus-wallet-high-btc-fee",
  "crypto-bitget-withdrawal-risk-control",
  "crypto-mexc-assessment-zone-delist",
  "crypto-htx-kyc-level-withdraw-limit",
  "crypto-korbit-travel-rule-whitelist",
  "crypto-coinone-kakao-bank-limit-krw",
  "crypto-eip-7702-delegation-phishing-sweep",
  "crypto-crypto-tax-fifo-cost-basis-error",
  "crypto-koinly-api-sync-missing-tx",
  "crypto-hardware-wallet-fake-tampered-seed",
  "crypto-clipboard-hijacker-malware-address",
  "crypto-discord-fake-collab-land-verify",
  "crypto-telegram-fake-safeguard-bot-scam",
  /* batch 19, 2026-12-20: fifty more Solana and crypto answers, taking the cluster to 400 */
  "solana-mobile-saga-seeker-seed-vault",
  "solana-phantom-mobile-inapp-browser-connect",
  "solana-solflare-burner-wallet-create",
  "solana-backpack-mad-lads-staking",
  "solana-meteora-dlmm-bin-out-of-range",
  "solana-meteora-dynamic-vault-withdraw",
  "solana-phoenix-clob-limit-order-cancel",
  "solana-zeta-markets-margin-settlement",
  "solana-parcl-lp-30-day-lock",
  "solana-tensor-cnft-compressed-transfer",
  "solana-pumpfun-king-of-the-hill-threshold",
  "solana-raydium-cpmm-pool-create-fee",
  "solana-jito-mev-bundle-dropped",
  "solana-blinks-twitter-x-extension-not-showing",
  "solana-spl-token-metadata-update-authority",
  "solana-sns-bonfida-domain-resolver-expired",
  "solana-alldomains-sol-domain-renew",
  "solana-solana-cli-airdrop-rate-limit",
  "solana-keypair-json-permission-denied",
  "solana-token-account-frozen-usdc-blacklist",
  "crypto-bitcoin-taproot-bc1p-exchange-unsupported",
  "crypto-lightning-network-channel-force-close",
  "crypto-electrum-wallet-server-not-connected",
  "crypto-sparrow-wallet-psbt-multisig-error",
  "crypto-ethereum-blob-fee-eip-4844-spike",
  "crypto-arbitrum-stylus-contract-revert",
  "crypto-base-smart-wallet-gas-sponsorship",
  "crypto-morpho-blue-vault-supply-cap",
  "crypto-compound-v3-comet-collateral-factor",
  "crypto-yearn-v3-vault-withdrawal-slippage",
  "crypto-lido-wsteth-unwrapping-rate",
  "crypto-rocketpool-reth-mint-pool-full",
  "crypto-frax-sfrxeth-cooldown-withdraw",
  "crypto-solana-wormhole-ntt-transfer-stuck",
  "crypto-debridge-dln-order-cancel-refund",
  "crypto-jumper-lifi-bridge-route-failed",
  "crypto-thorchain-streaming-swap-refund",
  "crypto-chainlink-ccip-message-execution-failed",
  "crypto-binance-earn-locked-staking-early-redeem",
  "crypto-okx-web3-wallet-swap-slippage",
  "crypto-bybit-unified-trading-margin-liq",
  "crypto-kraken-pro-api-invalid-nonce",
  "crypto-gemini-active-trader-withdrawal-hold",
  "crypto-crypto-com-app-cronos-chain-memo",
  "crypto-metamask-portfolio-bridge-pending",
  "crypto-phantom-multichain-eth-polygon-gas",
  "crypto-revoke-cash-gas-estimation-high",
  "crypto-multisig-address-poisoning-zero-transfer",
  "crypto-malicious-browser-extension-drain",
  "crypto-sim-swap-sms-2fa-recovery-lock",
  /* batch 20, 2026-12-20: fifty more Solana and crypto answers, taking the cluster to 450 */
  "solana-orca-whirlpool-harvest-rewards-fail",
  "solana-raydium-openbook-market-not-found",
  "solana-kamino-lend-withdraw-liquidity-error",
  "solana-drift-deposit-not-credited-account",
  "solana-marginfi-withdraw-collateral-health",
  "solana-sanctum-lst-price-depeg",
  "solana-magic-eden-nft-escrow-settlement",
  "solana-tensor-collection-bid-nft-not-sold",
  "solana-ledger-6985-denied-by-user",
  "solana-sign-in-with-solana-siws-domain-mismatch",
  "solana-stake-account-rent-unstake-withdraw",
  "solana-mobile-wallet-adapter-not-found",
  "solana-address-lookup-table-deactivate-close-rent",
  "solana-token-account-owner-wrong-program",
  "solana-cli-genesis-hash-mismatch-cluster",
  "solana-anchor-deploy-program-id-mismatch",
  "solana-metaplex-token-metadata-mismatch-error",
  "solana-helius-webhook-not-firing",
  "solana-priority-fee-api-no-estimate",
  "solana-validator-vote-account-closed-stake",
  "crypto-bitcoin-min-relay-fee-not-met",
  "crypto-bitcoin-insufficient-funds-unconfirmed-utxo",
  "crypto-bitcoin-core-wallet-not-loaded-rescan",
  "crypto-btc-dust-limit-546-sat",
  "crypto-ethereum-usdt-approve-zero-first",
  "crypto-uniswap-v3-stf-transfer-from-failed",
  "crypto-uniswap-insufficient-liquidity-route",
  "crypto-erc20-fee-on-transfer-swap-fails",
  "crypto-erc4337-aa21-didnt-pay-prefund",
  "crypto-ethereum-nonce-too-high-reset",
  "crypto-etherscan-bytecode-verification-mismatch",
  "crypto-arbitrum-retryable-ticket-expired",
  "crypto-optimism-cross-domain-deposit-not-credited",
  "crypto-polygon-pos-withdrawal-checkpoint-claim",
  "crypto-binance-filter-failure-min-notional",
  "crypto-bybit-order-price-limit-exceeded",
  "crypto-okx-insufficient-margin-mode",
  "crypto-upbit-market-order-amount-limit",
  "crypto-coinbase-ach-insufficient-funds-reversal",
  "crypto-trezor-bridge-device-not-recognized",
  "crypto-crypto-com-withdrawal-whitelist-24h",
  "crypto-fixer-recovery-agent-scam",
  "crypto-fake-ledger-live-popup-seed",
  "crypto-android-apk-fake-wallet-clone",
  "crypto-ledger-forgot-pin-three-attempts",
  "crypto-ethereum-ens-reverse-record-missing",
  "crypto-ethereum-mev-sandwich-slippage",
  "crypto-zksync-fee-estimation-failed",
  "crypto-vpn-region-restricted-exchange",
  "crypto-keystore-json-password-forgotten"
];
const BATCH20 = SLUGS.slice(400);
ok("qa/ holds the hub and four hundred fifty answer pages", htmls.length === 451, htmls);
ok("the four hundred fifty answers are the ones the briefs named",
  JSON.stringify(htmls.filter(f => f !== "index.html").map(f => f.replace(/\.html$/, "")).sort()) ===
  JSON.stringify(SLUGS.slice().sort()), htmls);
ok("qa/ holds one stylesheet and nothing else",
  JSON.stringify(files.filter(f => !f.endsWith(".html"))) === JSON.stringify(["qa.css"]), files);

/* each answer points at the free tool or guide the brief paired it with */
const TARGET = {
  "why-json-parse-breaks-18-digit-ids": "/dev/json-formatter",
  "jwt-decode-vs-verify-security": "/dev/jwt-decoder",
  "cron-day-of-month-day-of-week-or-rule": "/dev/cron-parser",
  "solana-mint-authority-revoked-check": "/guides/how-to-check-solana-token-honeypot",
  "solana-bundle-wallets-vs-organic-buyers": "/guides/how-to-spot-solana-bundler",
  "base64-vs-base64url-jwt-padding": "/dev/base64-url",
  "unix-timestamp-seconds-vs-milliseconds-bug": "/dev/timestamp-converter",
  "uuid-v4-collision-and-crypto-randomuuid": "/dev/uuid-hash",
  "solana-freeze-authority-honeypot-risk": "/guides/how-to-check-solana-token-honeypot",
  "solana-token-2022-transfer-fee-extension": "/guides/token-2022-freeze-authority-risks",
  "jwt-exp-nbf-timezone-utc-bug": "/dev/jwt-decoder",
  "json-bigint-precision-loss-javascript": "/dev/json-formatter",
  "cors-preflight-options-403-404-fix": "/cheatsheets/http-status-codes-cheatsheet",
  "solana-priority-fee-cu-limit-explained": "/guides/solana-priority-fee-and-jito-tip",
  "url-encode-percent20-vs-plus-query": "/dev/base64-url",
  "http-429-retry-after-header-handling": "/cheatsheets/http-status-codes-cheatsheet",
  "http-502-bad-gateway-vs-504-timeout": "/cheatsheets/http-status-codes-cheatsheet",
  "utf8-bom-excel-garbled-korean-csv": "/dev/csv-json-converter",
  "semver-caret-vs-tilde-0x-versions": "/cheatsheets/semver-versioning-cheatsheet",
  "solana-rpc-429-rate-limit-backoff": "/scan/",
  "cron-every-5-minutes-vs-at-minute-5": "/dev/cron-parser",
  "http-401-vs-403-api-auth": "/cheatsheets/http-status-codes-cheatsheet",
  "json-stringify-undefined-nan-null": "/dev/json-formatter",
  "curl-data-implies-post-vs-get": "/cheatsheets/curl-cheat-sheet",
  "regex-greedy-vs-lazy-matching": "/dev/regex-tester",
  "solana-priority-fee-to-validator-simd-0096": "/dev/priority-fee",
  "solana-base58-no-checksum-pitfalls": "/dev/base58",
  "solana-rent-2575-lamports-simd-0437": "/dev/lamports-rent",
  "solana-setauthority-drainer-signature-check": "/guides/solana-wallet-drainer-signatures",
  "run-solana-mcp-deno-zero-install": "/mcp",
  "solana-versioned-transaction-v0-address-lookup-table": "/glossary/address-lookup-table",
  "solana-blockhash-not-found-150-blocks": "/errors/blockhash-not-found-expired",
  "solana-commitment-processed-confirmed-finalized": "/errors/transaction-not-confirmed",
  "solana-associated-token-account-derivation": "/glossary/associated-token-account",
  "solana-token-2022-vs-spl-token-swap-fails": "/errors/token-2022-transfer-hook-failed",
  "solana-jito-tip-vs-priority-fee": "/guides/solana-jito-mev-protection-guide",
  "solana-simulate-transaction-passes-onchain-fails": "/errors/transaction-simulation-failed",
  "solana-getprogramaccounts-dataslice-memcmp": "/errors/json-rpc-invalid-params-32602",
  "jwt-alg-none-verification-bypass": "/dev/jwt-decoder",
  "cron-five-vs-six-fields-seconds": "/dev/cron-parser",
  "sql-left-join-filter-where-becomes-inner": "/dev/sql-formatter",
  "csv-quoting-comma-quote-linebreak": "/dev/csv-json-converter",
  "btoa-throws-utf8-base64": "/dev/base64-url",
  "uuid-v4-vs-v7-index-locality": "/dev/uuid-hash",
  "http-304-no-body-conditional-request": "/cheatsheets/http-status-codes-cheatsheet"
,
  "solana-gettransaction-null-status-confirmed": "/errors/unsupported-transaction-version-32015",
  "solana-instruction-error-index": "/errors/slippage-tolerance-exceeded-6001",
  "solana-two-calls-token-accounts-both-programs": "/glossary/token-2022",
  "solana-durable-nonce-first-instruction": "/errors/transaction-expired-nonce",
  "solana-getmultipleaccounts-100-limit": "/errors/json-rpc-invalid-params-32602",
  "solana-getbalance-mint-lamports-not-supply": "/dev/lamports-rent",
  "solana-token-amount-decimals-uiamount": "/glossary/token-decimals",
  "javascript-date-only-string-parsed-as-utc": "/dev/date-calculator",
  "sql-count-star-vs-count-column-null": "/cheatsheets/sql-cheat-sheet",
  "shell-unquoted-variable-word-splitting": "/cheatsheets/shell-quoting-bash-cheatsheet",
  "git-rebase-rewrites-commit-hashes": "/cheatsheets/git-cheat-sheet",
  "javascript-sort-default-string-order": "/dev/word-counter",
  "javascript-await-inside-foreach": "/dev/pomodoro-timer",
  "javascript-tofixed-rounding-1-005": "/dev/percentage-calculator",
  "javascript-regex-global-lastindex": "/dev/regex-tester",
  "solana-mint-account-82-byte-layout": "/glossary/token-decimals",
  "solana-getsignaturesforaddress-before-until": "/cheatsheets/curl-cheat-sheet",
  "solana-getaccountinfo-base64-zstd-vs-jsonparsed": "/dev/base58",
  "solana-v0-loaded-addresses-index-mapping": "/glossary/address-lookup-table",
  "solana-system-transfer-12-byte-instruction-data": "/dev/lamports-rent",
  "solana-memo-utf8-bytes-1232-limit": "/errors/transaction-too-large",
  "solana-getslot-vs-getblockheight-skipped-slots": "/errors/block-not-available-for-slot-32004",
  "solana-getblocktime-null-vs-skipped-slot": "/cheatsheets/unix-timestamp-epoch-cheatsheet",
  "solana-token-2022-account-type-byte-165": "/glossary/token-2022",
  "solana-epochinfo-slotindex-432000": "/dev/timestamp-converter",
  "javascript-object-keys-integer-order": "/dev/json-formatter",
  "javascript-promise-all-vs-allsettled": "/qa/javascript-await-inside-foreach",
  "javascript-structuredclone-vs-json-roundtrip": "/dev/json-formatter",
  "python-dict-insertion-order-defaultdict": "/cheatsheets/python-cheat-sheet",
  "sql-order-by-nulls-first-last": "/cheatsheets/sql-cheat-sheet",
  "sql-limit-without-order-by": "/dev/sql-formatter",
  "http-301-302-vs-307-308-post-body": "/cheatsheets/http-status-codes-cheatsheet",
  "http-content-length-vs-chunked-transfer": "/cheatsheets/http-status-codes-cheatsheet",
  "git-detached-head-commit-recovery": "/cheatsheets/git-cheat-sheet",
  "shell-set-e-does-not-exit": "/cheatsheets/bash-cheat-sheet",
  "solana-computebudget-instruction-tags": "/dev/priority-fee",
  "solana-base-fee-5000-lamports-signature": "/dev/lamports-rent",
  "solana-message-header-3-bytes": "/qa/solana-v0-loaded-addresses-index-mapping",
  "solana-token-account-165-byte-layout": "/glossary/associated-token-account",
  "solana-transferchecked-4-accounts": "/glossary/token-decimals",
  "solana-anchor-instruction-discriminator-8-bytes": "/errors/anchor-instruction-fallback-not-found-101",
  "solana-getleaderschedule-432000-assignments": "/qa/solana-epochinfo-slotindex-432000",
  "solana-getrecentprioritizationfees-zero-median": "/dev/priority-fee",
  "solana-version1-transaction-config": "/errors/unsupported-transaction-version-32015",
  "solana-failed-transaction-census": "/errors/slippage-tolerance-exceeded-6001",
  "node-readfile-vs-createreadstream": "/cheatsheets/linux-cheat-sheet",
  "node-fetch-timeout-abortsignal": "/cheatsheets/curl-cheat-sheet",
  "python-mutable-default-argument": "/cheatsheets/python-cheat-sheet",
  "bash-double-bracket-vs-single-bracket": "/cheatsheets/bash-cheat-sheet",
  "curl-silent-vs-fail-flags": "/cheatsheets/curl-cheat-sheet",
  "git-revert-vs-reset-soft": "/cheatsheets/git-cheat-sheet",
  "sql-join-fanout-double-count": "/cheatsheets/sql-cheat-sheet",
  "node-event-loop-microtask-timer-order": "/qa/javascript-await-inside-foreach",
  "regex-catastrophic-backtracking": "/dev/regex-tester",
  "sql-union-vs-union-all": "/dev/sql-formatter",
  "node-readfile-eisdir-no-path": "/qa/node-readfile-vs-createreadstream",
  "bash-kill-sigquit-background-ignored": "/cheatsheets/bash-cheat-sheet",
  "linux-timeout-kill-signal-exit-code": "/cheatsheets/bash-cheat-sheet",
  "http-206-content-range-vs-416": "/cheatsheets/http-status-codes-cheatsheet",
  "execve-arg-max-single-argument-limit": "/cheatsheets/linux-cheat-sheet",
  "javascript-array-at-negative-index": "/qa/javascript-regex-global-lastindex",
  "git-cherry-pick-new-commit-hash": "/cheatsheets/git-cheat-sheet",
  "sql-not-in-null-subquery": "/cheatsheets/sql-cheat-sheet",
  "python-round-half-even": "/cheatsheets/python-cheat-sheet",
  "linux-chmod-x-directory-traversal": "/errors/enoent-no-such-file-or-directory",
  "node-json-parse-prototype-pollution-proto": "/dev/json-formatter",
  "node-buffer-alloc-vs-allocunsafe": "/dev/base64-url",
  "node-path-join-vs-resolve": "/cheatsheets/linux-cheat-sheet",
  "bash-subshell-pipe-variable-lost": "/cheatsheets/bash-cheat-sheet",
  "git-reset-soft-mixed-hard-reflog": "/cheatsheets/git-cheat-sheet",
  "sqlite-wal-checkpoint-concurrent-reader": "/cheatsheets/sql-cheat-sheet",
  "python-dict-iteration-runtimeerror-changed-size": "/cheatsheets/python-cheat-sheet",
  "python-json-dumps-ensure-ascii-korean": "/dev/csv-json-converter",
  "linux-symlink-relative-target-resolution": "/cheatsheets/linux-cheat-sheet",
  "sql-having-vs-where-grouping": "/dev/sql-formatter",
  "javascript-object-freeze-shallow-nested": "/dev/json-formatter",
  "node-require-cache-module-reload": "/errors/module-not-found-cant-resolve",
  "python-shallow-copy-nested-list": "/cheatsheets/python-cheat-sheet",
  "bash-empty-array-set-u-quoting": "/cheatsheets/bash-cheat-sheet",
  "git-stash-untracked-files": "/cheatsheets/git-cheat-sheet",
  "sqlite-unique-null-multiple-rows": "/cheatsheets/sql-cheat-sheet",
  "http-expect-100-continue-delay": "/cheatsheets/http-status-codes-cheatsheet",
  "linux-hardlink-vs-symlink-delete": "/cheatsheets/linux-cheat-sheet",
  "node-writable-write-false-drain": "/qa/node-readfile-vs-createreadstream",
  "python-int-interning-256": "/cheatsheets/python-cheat-sheet",
  "solana-keypair-json-64-bytes-vs-32-seed": "/dev/base58",
  "solana-wrapped-sol-wsol-unwrap-syncnative": "/glossary/associated-token-account",
  "solana-account-loaded-twice-duplicate-account-keys": "/glossary/address-lookup-table",
  "solana-cannot-send-full-sol-balance-rent-exempt": "/dev/lamports-rent",
  "solana-token-metadata-missing-phantom-metaplex": "/scan/",
  "solana-phantom-transaction-dropped-unconfirmed": "/qa/solana-blockhash-not-found-150-blocks",
  "crypto-usdt-sent-wrong-network-recovery": "/glossary/cross-chain-bridge",
  "crypto-exchange-deposit-memo-tag-missing": "/qa/solana-memo-utf8-bytes-1232-limit",
  "crypto-metamask-nonce-too-low-stuck-transaction": "/qa/crypto-usdt-sent-wrong-network-recovery",
  "crypto-bip39-mnemonic-checksum-invalid-word": "/dev/uuid-hash",
  "chrome-err-connection-timed-out": "/qa/http-502-bad-gateway-vs-504-timeout",
  "chrome-err-ssl-protocol-error": "/qa/chrome-your-connection-is-not-private",
  "chrome-dns-probe-finished-nxdomain": "/qa/chrome-err-connection-timed-out",
  "chrome-status-access-violation": "/qa/chrome-aw-snap-page-crash",
  "chrome-aw-snap-page-crash": "/errors/javascript-heap-out-of-memory",
  "chrome-your-connection-is-not-private": "/errors/err-cert-date-invalid",
  "chrome-err-cache-miss-form-resubmission": "/qa/http-304-no-body-conditional-request",
  "chrome-err-too-many-redirects": "/qa/http-301-302-vs-307-308-post-body",
  "chrome-webgl-not-supported": "/qa/chrome-status-access-violation",
  "chrome-microphone-camera-permission-blocked": "/errors/domexception-the-operation-was-aborted",
  "chrome-download-failed-network-error": "/errors/network-request-failed",
  "chrome-extension-corrupted-could-not-load-manifest": "/errors/chunk-load-error",
  "localstorage-quota-exceeded": "/qa/javascript-structuredclone-vs-json-roundtrip",
  "chrome-err-connection-reset": "/errors/econnreset",
  "windows-korean-ime-hangul-not-typing": "/qa/windows-fullwidth-halfwidth-hangul-wake",
  "windows-fullwidth-halfwidth-hangul-wake": "/qa/windows-korean-ime-hangul-not-typing",
  "windows-ctrl-key-stuck-sticky-keys": "/qa/windows-korean-ime-hangul-not-typing",
  "windows-0x80070005-access-is-denied": "/errors/eacces-permission-denied",
  "windows-0x80070002-file-not-found": "/qa/windows-0x80070005-access-is-denied",
  "windows-0x800f0922-update-error": "/qa/windows-sfc-scannow-dism-restorehealth",
  "windows-sfc-scannow-dism-restorehealth": "/qa/windows-0x800f0922-update-error",
  "the-file-is-too-large-for-the-destination-file-system": "/errors/efbig-file-too-large",
  "another-program-is-currently-using-this-file": "/errors/eacces-permission-denied",
  "windows-0xc000007b-application-unable-to-start": "/qa/windows-0xc0000142-dll-initialization-failed",
  "windows-0xc0000142-dll-initialization-failed": "/qa/windows-0xc000007b-application-unable-to-start",
  "windows-smartscreen-protected-your-pc": "/qa/windows-0xc000007b-application-unable-to-start",
  "windows-user-profile-service-failed-sign-in": "/qa/windows-0x80070002-file-not-found",
  "windows-printer-error-0x0000011b": "/qa/windows-network-folder-0x800704cf",
  "windows-network-folder-0x800704cf": "/qa/chrome-dns-probe-finished-nxdomain",
  "windows-disk-write-protected": "/errors/erofs-read-only-file-system"
,
  "solana-account-does-not-exist-new-wallet": "/dev/base58",
  "solana-phantom-balance-not-updating": "/qa/solana-wrapped-sol-wsol-unwrap-syncnative",
  "solana-phantom-connect-popup-not-opening": "/errors/wallet-not-ready-error",
  "solana-phantom-token-hidden-missing": "/guides/how-to-check-solana-token-honeypot",
  "solana-phantom-no-quotes-available-swap": "/errors/jupiter-no-route-found",
  "solana-phantom-cant-send-or-sell-token": "/errors/account-frozen-error",
  "solana-ledger-blind-signing-required": "/glossary/blind-signing",
  "solana-ledger-transport-error-device-not-found": "/qa/solana-ledger-blind-signing-required",
  "solana-staking-unstake-deactivation-epoch": "/qa/solana-epochinfo-slotindex-432000",
  "solana-usdc-usdt-official-mint-address": "/glossary/token-decimals",
  "solana-airdrop-claim-failed": "/glossary/fake-airdrop",
  "solana-solscan-transaction-not-found": "/qa/solana-blockhash-not-found-150-blocks",
  "solana-devnet-airdrop-faucet-410": "/cheatsheets/curl-cheat-sheet",
  "solana-walletconnect-session-expired-qr": "/errors/wallet-not-connected-error",
  "solana-seed-phrase-restores-different-address": "/qa/crypto-bip39-mnemonic-checksum-invalid-word",
  "crypto-metamask-execution-reverted": "/qa/crypto-metamask-gas-estimation-failed",
  "crypto-metamask-gas-estimation-failed": "/qa/crypto-metamask-execution-reverted",
  "crypto-metamask-insufficient-funds-for-gas": "/qa/crypto-usdt-sent-wrong-network-recovery",
  "crypto-metamask-unrecognized-chain-id": "/qa/crypto-usdt-sent-wrong-network-recovery",
  "crypto-metamask-token-not-showing-import": "/glossary/token-decimals",
  "crypto-ethereum-transaction-out-of-gas": "/qa/crypto-metamask-execution-reverted",
  "crypto-uniswapv2router-expired-deadline": "/dev/slippage-calculator",
  "crypto-pancakeswap-insufficient-output-amount": "/dev/slippage-calculator",
  "crypto-binance-withdrawal-network-congestion": "/qa/crypto-exchange-deposit-memo-tag-missing",
  "crypto-exchange-minimum-deposit-not-credited": "/qa/crypto-exchange-deposit-memo-tag-missing",
  "crypto-coinbase-withdrawal-pending": "/qa/crypto-binance-withdrawal-network-congestion",
  "crypto-bitcoin-transaction-stuck-unconfirmed": "/qa/crypto-coinbase-withdrawal-pending",
  "crypto-trc20-usdt-transfer-out-of-energy": "/qa/crypto-usdt-sent-wrong-network-recovery",
  "crypto-arbitrum-withdrawal-7-days-challenge-period": "/glossary/cross-chain-bridge",
  "crypto-sent-wrong-address-recovery": "/qa/crypto-usdt-sent-wrong-network-recovery",
  "solana-priority-fee-too-low": "/dev/priority-fee",
  "solana-compute-unit-limit-exceeded": "/errors/compute-budget-exceeded",
  "solana-jito-tip-not-landed": "/guides/solana-jito-mev-protection-guide",
  "pumpfun-bonding-curve-migration-paused": "/glossary/raydium-migration",
  "raydium-lp-remove-liquidity-failed": "/glossary/raydium-cpmm",
  "solflare-extension-locked-not-signing": "/errors/wallet-sign-transaction-error",
  "solana-spl-token-burn-close-account-rent": "/glossary/token-account-rent",
  "solana-wrapped-sol-unwrap-stuck": "/glossary/associated-token-account",
  "solana-program-failed-to-complete-out-of-compute": "/errors/program-failed-to-complete",
  "solana-signature-verification-failed": "/errors/signature-verification-failed",
  "solana-anchor-account-discriminator-mismatch": "/errors/anchor-account-discriminator-mismatch-3002",
  "solana-ata-already-exists-init-if-needed": "/glossary/associated-token-account",
  "solana-alt-lookup-table-not-found": "/errors/address-lookup-table-not-found",
  "solana-versioned-transaction-legacy-wallet": "/errors/unsupported-transaction-version-32015",
  "solana-nft-compressed-cnft-not-showing": "/glossary/metadata-update-authority",
  "solana-token-freeze-authority-warning": "/glossary/freeze-authority",
  "solana-rpc-node-behind-slots": "/errors/node-is-behind",
  "solana-memo-program-invalid-utf8": "/qa/solana-memo-utf8-bytes-1232-limit",
  "solana-stake-pool-withdraw-delay": "/qa/solana-staking-unstake-deactivation-epoch",
  "solana-jupiter-limit-order-not-filling": "/glossary/limit-order-vs-market",
  "crypto-base-network-eth-not-showing": "/glossary/cross-chain-bridge",
  "crypto-polygon-matic-pol-migration-stuck": "/glossary/cross-chain-bridge",
  "crypto-optimism-withdrawal-7-days": "/glossary/cross-chain-bridge",
  "crypto-usdc-erc20-vs-native-bridge": "/glossary/cross-chain-bridge",
  "crypto-approve-unlimited-token-allowance-revoke": "/glossary/token-approval",
  "crypto-hardware-wallet-contract-data-disabled": "/glossary/blind-signing",
  "crypto-okx-withdrawal-suspended-maintenance": "/qa/crypto-binance-withdrawal-network-congestion",
  "crypto-bybit-2fa-lost-reset": "/glossary/fake-airdrop",
  "crypto-upbit-travel-rule-deposit-blocked": "/qa/crypto-exchange-deposit-memo-tag-missing",
  "crypto-bithumb-external-wallet-whitelist": "/qa/crypto-exchange-deposit-memo-tag-missing",
  "crypto-krw-exchange-memo-missing": "/qa/crypto-exchange-deposit-memo-tag-missing",
  "crypto-ton-tonkeeper-comment-missing": "/glossary/cross-chain-bridge",
  "crypto-sui-gas-object-locked": "/qa/crypto-aptos-sequence-number-too-old",
  "crypto-aptos-sequence-number-too-old": "/qa/crypto-sui-gas-object-locked",
  "crypto-tron-trc20-bandwidth-insufficient": "/qa/crypto-trc20-usdt-transfer-out-of-energy",
  "crypto-avalanche-c-chain-vs-x-chain": "/glossary/cross-chain-bridge",
  "crypto-cosmos-ibc-timeout-refund": "/glossary/cross-chain-bridge",
  "crypto-uniswap-permit2-signature-error": "/glossary/token-approval",
  "crypto-aave-health-factor-liquidation-threshold": "/qa/crypto-stablecoin-depeg-curve-slippage",
  "crypto-ens-domain-resolver-not-set": "/glossary/address-poisoning",
  "crypto-ledger-live-synchronization-error": "/qa/solana-ledger-transport-error-device-not-found",
  "crypto-trezor-passphrase-hidden-wallet": "/qa/solana-seed-phrase-restores-different-address",
  "crypto-metamask-pending-transaction-cancel-nonce": "/qa/crypto-metamask-nonce-too-low-stuck-transaction",
  "crypto-erc20-transfer-from-exceeds-allowance": "/glossary/token-approval",
  "crypto-solidity-arithmetic-overflow-panic-0x11": "/qa/crypto-erc20-transfer-from-exceeds-allowance",
  "crypto-wrapped-eth-weth-unwrap-gas": "/qa/solana-wrapped-sol-wsol-unwrap-syncnative",
  "crypto-stablecoin-depeg-curve-slippage": "/dev/slippage-calculator",
  "crypto-dusting-attack-unknown-token-wallet": "/glossary/address-poisoning",
  "crypto-fake-airdrop-nft-burn-scam": "/glossary/fake-airdrop",
  "crypto-seed-phrase-phishing-typed-on-site": "/glossary/fake-airdrop",
  "solana-raydium-clmm-position-out-of-range": "/glossary/concentrated-liquidity",
  "solana-orca-whirlpool-tick-array-error": "/glossary/orca-whirlpool",
  "solana-kamino-vault-withdraw-paused": "/glossary/total-value-locked",
  "solana-marginfi-health-factor-borrow-limit": "/qa/crypto-aave-health-factor-liquidation-threshold",
  "solana-jito-sol-unstake-delayed-ticket": "/qa/solana-stake-pool-withdraw-delay",
  "solana-marinade-msol-delayed-unstake": "/qa/solana-staking-unstake-deactivation-epoch",
  "solana-pyth-oracle-price-stale-error": "/glossary/dex-aggregator",
  "solana-metaplex-core-nft-freeze": "/glossary/metadata-update-authority",
  "solana-tensor-bid-pool-insufficient-sol": "/qa/solana-cannot-send-full-sol-balance-rent-exempt",
  "solana-magic-eden-listing-expired": "/qa/solana-nft-compressed-cnft-not-showing",
  "solana-token-2022-permanent-delegate-risk": "/glossary/permanent-delegate",
  "solana-token-2022-non-transferable-soulbound": "/errors/token-2022-non-transferable",
  "solana-rpc-getprogramaccounts-disabled": "/qa/solana-getprogramaccounts-dataslice-memcmp",
  "solana-websocket-subscription-dropped": "/qa/solana-rpc-429-rate-limit-backoff",
  "solana-durable-nonce-already-used": "/qa/solana-durable-nonce-first-instruction",
  "solana-phantom-hardware-ledger-usb-hid": "/qa/solana-ledger-transport-error-device-not-found",
  "solana-backpack-xft-session-error": "/qa/solana-walletconnect-session-expired-qr",
  "solana-jupiter-dca-order-skipped": "/qa/solana-jupiter-limit-order-not-filling",
  "solana-jupiter-perps-liquidation-price": "/glossary/stop-loss",
  "solana-pumpfun-comment-thread-spam-hidden": "/glossary/pumpfun-king-of-the-hill",
  "crypto-wormhole-vaa-redeem-not-found": "/glossary/cross-chain-bridge",
  "crypto-layerzero-lz-scan-inflight-stuck": "/glossary/cross-chain-bridge",
  "crypto-stargate-bridge-dst-gas-low": "/glossary/cross-chain-bridge",
  "crypto-across-bridge-relayer-fill-delay": "/qa/crypto-optimism-withdrawal-7-days",
  "crypto-binance-p2p-appeal-frozen-order": "/qa/crypto-binance-withdrawal-network-congestion",
  "crypto-binance-futures-adl-auto-deleveraging": "/glossary/stop-loss",
  "crypto-okx-unified-account-margin-ratio": "/qa/crypto-aave-health-factor-liquidation-threshold",
  "crypto-bybit-copy-trading-slippage": "/glossary/copy-trading",
  "crypto-kucoin-trading-password-reset": "/qa/crypto-bybit-2fa-lost-reset",
  "crypto-gateio-startup-kyc-restricted": "/qa/crypto-upbit-travel-rule-deposit-blocked",
  "crypto-coinbase-account-under-review-hold": "/qa/crypto-coinbase-withdrawal-pending",
  "crypto-kraken-ach-withdrawal-7-day-hold": "/qa/crypto-exchange-minimum-deposit-not-credited",
  "crypto-upbit-withdraw-limit-24h-first-deposit": "/qa/crypto-upbit-travel-rule-deposit-blocked",
  "crypto-bithumb-travel-rule-metamask-verify": "/qa/crypto-bithumb-external-wallet-whitelist",
  "crypto-metamask-snap-permission-blocked": "/qa/crypto-metamask-unrecognized-chain-id",
  "crypto-rabby-wallet-simulation-mismatch": "/errors/transaction-simulation-failed",
  "crypto-safe-multisig-threshold-not-met": "/errors/wallet-sign-transaction-error",
  "crypto-gnosis-safe-nonce-out-of-order": "/qa/crypto-metamask-nonce-too-low-stuck-transaction",
  "crypto-eip-1559-max-fee-below-base-fee": "/qa/crypto-metamask-gas-estimation-failed",
  "crypto-eip-712-typed-data-domain-mismatch": "/qa/crypto-uniswap-permit2-signature-error",
  "crypto-eth-validator-exit-queue-days": "/glossary/total-value-locked",
  "crypto-lido-steth-withdrawal-queue-time": "/glossary/total-value-locked",
  "crypto-eigenlayer-restaking-7-day-escrow": "/glossary/total-value-locked",
  "crypto-pendle-pt-yt-maturity-redemption": "/glossary/total-value-locked",
  "crypto-hyperliquid-usdc-arbitrum-bridge": "/qa/crypto-usdc-erc20-vs-native-bridge",
  "crypto-ton-jetton-wallet-not-deployed": "/qa/crypto-ton-tonkeeper-comment-missing",
  "crypto-btc-ordinals-brc20-dust-utxo": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-btc-rbf-replace-by-fee-stuck": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-wallet-drainer-setapprovalforall-nft": "/qa/crypto-approve-unlimited-token-allowance-revoke",
  "crypto-exchange-api-key-ip-whitelist-error": "/qa/crypto-kucoin-trading-password-reset",
  "solana-drift-perp-margin-liquidation": "/qa/solana-jupiter-perps-liquidation-price",
  "solana-sanctum-lst-infinity-swap": "/qa/solana-marinade-msol-delayed-unstake",
  "solana-squads-multisig-threshold-execute": "/qa/crypto-safe-multisig-threshold-not-met",
  "solana-dialect-blinks-action-failed": "/cheatsheets/curl-cheat-sheet",
  "solana-helius-das-api-asset-not-found": "/qa/solana-nft-compressed-cnft-not-showing",
  "solana-quicknode-add-on-rate-limit": "/qa/solana-rpc-429-rate-limit-backoff",
  "solana-anchor-idl-account-not-found": "/qa/solana-anchor-account-discriminator-mismatch",
  "solana-spl-governance-realm-vote-weight": "/glossary/token-decimals",
  "solana-bonkbot-buy-failed-slippage": "/dev/slippage-calculator",
  "solana-trojan-bot-mev-protect-slow": "/guides/solana-jito-mev-protection-guide",
  "solana-photon-sol-priority-fee-setting": "/dev/priority-fee",
  "solana-bullx-limit-order-not-triggered": "/qa/solana-jupiter-limit-order-not-filling",
  "solana-dexscreener-token-info-update-paid": "/compare/autocat-vs-dexscreener",
  "solana-rugcheck-danger-top-holders-pct": "/compare/rugcheck-vs-autocat",
  "solana-sol-incinerator-burn-scam-nft": "/glossary/fake-airdrop",
  "solana-jupiter-swap-insufficient-sol-rent": "/dev/lamports-rent",
  "solana-phantom-browser-extension-freeze": "/qa/solana-phantom-connect-popup-not-opening",
  "solana-solflare-staking-reward-not-showing": "/qa/solana-staking-unstake-deactivation-epoch",
  "solana-ledger-solana-app-update-required": "/qa/solana-ledger-blind-signing-required",
  "solana-pumpfun-dev-sold-all-warning": "/glossary/pumpfun-king-of-the-hill",
  "crypto-gmx-v2-order-execution-fee": "/glossary/slippage",
  "crypto-dydx-v4-usdc-ibc-deposit": "/qa/crypto-cosmos-ibc-timeout-refund",
  "crypto-ethena-usde-cooldown-7-days": "/glossary/total-value-locked",
  "crypto-makerdao-sky-usds-upgrade": "/glossary/total-value-locked",
  "crypto-curve-3pool-imbalance-slippage": "/dev/slippage-calculator",
  "crypto-1inch-fusion-order-expired": "/glossary/dex-aggregator",
  "crypto-cowswap-mev-protection-pending": "/glossary/mev-sandwich",
  "crypto-polymarket-usdc-e-vs-native": "/qa/crypto-usdc-erc20-vs-native-bridge",
  "crypto-zksync-era-withdrawal-delay": "/glossary/cross-chain-bridge",
  "crypto-starknet-braavos-argent-deploy": "/glossary/cross-chain-bridge",
  "crypto-scroll-l2-bridge-claim-gas": "/glossary/cross-chain-bridge",
  "crypto-linea-bridge-manual-claim": "/glossary/cross-chain-bridge",
  "crypto-blast-eth-yield-claim-gas": "/glossary/cross-chain-bridge",
  "crypto-solana-to-base-usdc-cctp": "/glossary/cross-chain-bridge",
  "crypto-circle-cctp-attestation-pending": "/glossary/cross-chain-bridge",
  "crypto-coinbase-wallet-smart-wallet-passkey": "/qa/crypto-rabby-wallet-simulation-mismatch",
  "crypto-trust-wallet-bnb-beacon-migration": "/glossary/cross-chain-bridge",
  "crypto-exodus-wallet-high-btc-fee": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-bitget-withdrawal-risk-control": "/qa/crypto-coinbase-account-under-review-hold",
  "crypto-mexc-assessment-zone-delist": "/qa/crypto-gateio-startup-kyc-restricted",
  "crypto-htx-kyc-level-withdraw-limit": "/qa/crypto-upbit-travel-rule-deposit-blocked",
  "crypto-korbit-travel-rule-whitelist": "/qa/crypto-upbit-travel-rule-deposit-blocked",
  "crypto-coinone-kakao-bank-limit-krw": "/qa/crypto-krw-exchange-memo-missing",
  "crypto-eip-7702-delegation-phishing-sweep": "/glossary/address-poisoning",
  "crypto-crypto-tax-fifo-cost-basis-error": "/qa/crypto-koinly-api-sync-missing-tx",
  "crypto-koinly-api-sync-missing-tx": "/qa/crypto-crypto-tax-fifo-cost-basis-error",
  "crypto-hardware-wallet-fake-tampered-seed": "/qa/crypto-seed-phrase-phishing-typed-on-site",
  "crypto-clipboard-hijacker-malware-address": "/glossary/address-poisoning",
  "crypto-discord-fake-collab-land-verify": "/glossary/fake-airdrop",
  "crypto-telegram-fake-safeguard-bot-scam": "/glossary/fake-airdrop",
  "solana-mobile-saga-seeker-seed-vault": "/qa/solana-seed-phrase-restores-different-address",
  "solana-phantom-mobile-inapp-browser-connect": "/qa/solana-phantom-connect-popup-not-opening",
  "solana-solflare-burner-wallet-create": "/qa/solflare-extension-locked-not-signing",
  "solana-backpack-mad-lads-staking": "/qa/solana-backpack-xft-session-error",
  "solana-meteora-dlmm-bin-out-of-range": "/glossary/meteora-dlmm",
  "solana-meteora-dynamic-vault-withdraw": "/glossary/total-value-locked",
  "solana-phoenix-clob-limit-order-cancel": "/glossary/order-book-dex",
  "solana-zeta-markets-margin-settlement": "/glossary/stop-loss",
  "solana-parcl-lp-30-day-lock": "/glossary/total-value-locked",
  "solana-tensor-cnft-compressed-transfer": "/qa/solana-nft-compressed-cnft-not-showing",
  "solana-pumpfun-king-of-the-hill-threshold": "/glossary/pumpfun-king-of-the-hill",
  "solana-raydium-cpmm-pool-create-fee": "/glossary/raydium-cpmm",
  "solana-jito-mev-bundle-dropped": "/guides/solana-jito-mev-protection-guide",
  "solana-blinks-twitter-x-extension-not-showing": "/qa/solana-dialect-blinks-action-failed",
  "solana-spl-token-metadata-update-authority": "/glossary/metadata-update-authority",
  "solana-sns-bonfida-domain-resolver-expired": "/dev/base58",
  "solana-alldomains-sol-domain-renew": "/qa/solana-sns-bonfida-domain-resolver-expired",
  "solana-solana-cli-airdrop-rate-limit": "/qa/solana-devnet-airdrop-faucet-410",
  "solana-keypair-json-permission-denied": "/qa/solana-keypair-json-64-bytes-vs-32-seed",
  "solana-token-account-frozen-usdc-blacklist": "/glossary/freeze-authority",
  "crypto-bitcoin-taproot-bc1p-exchange-unsupported": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-lightning-network-channel-force-close": "/qa/crypto-btc-rbf-replace-by-fee-stuck",
  "crypto-electrum-wallet-server-not-connected": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-sparrow-wallet-psbt-multisig-error": "/qa/crypto-safe-multisig-threshold-not-met",
  "crypto-ethereum-blob-fee-eip-4844-spike": "/qa/crypto-eip-1559-max-fee-below-base-fee",
  "crypto-arbitrum-stylus-contract-revert": "/qa/crypto-metamask-execution-reverted",
  "crypto-base-smart-wallet-gas-sponsorship": "/qa/crypto-coinbase-wallet-smart-wallet-passkey",
  "crypto-morpho-blue-vault-supply-cap": "/glossary/total-value-locked",
  "crypto-compound-v3-comet-collateral-factor": "/qa/crypto-aave-health-factor-liquidation-threshold",
  "crypto-yearn-v3-vault-withdrawal-slippage": "/glossary/slippage",
  "crypto-lido-wsteth-unwrapping-rate": "/qa/crypto-lido-steth-withdrawal-queue-time",
  "crypto-rocketpool-reth-mint-pool-full": "/glossary/total-value-locked",
  "crypto-frax-sfrxeth-cooldown-withdraw": "/qa/crypto-lido-steth-withdrawal-queue-time",
  "crypto-solana-wormhole-ntt-transfer-stuck": "/qa/crypto-wormhole-vaa-redeem-not-found",
  "crypto-debridge-dln-order-cancel-refund": "/glossary/cross-chain-bridge",
  "crypto-jumper-lifi-bridge-route-failed": "/glossary/cross-chain-bridge",
  "crypto-thorchain-streaming-swap-refund": "/glossary/cross-chain-bridge",
  "crypto-chainlink-ccip-message-execution-failed": "/glossary/cross-chain-bridge",
  "crypto-binance-earn-locked-staking-early-redeem": "/qa/crypto-binance-withdrawal-network-congestion",
  "crypto-okx-web3-wallet-swap-slippage": "/dev/slippage-calculator",
  "crypto-bybit-unified-trading-margin-liq": "/glossary/stop-loss",
  "crypto-kraken-pro-api-invalid-nonce": "/qa/crypto-exchange-api-key-ip-whitelist-error",
  "crypto-gemini-active-trader-withdrawal-hold": "/qa/crypto-coinbase-account-under-review-hold",
  "crypto-crypto-com-app-cronos-chain-memo": "/qa/crypto-exchange-deposit-memo-tag-missing",
  "crypto-metamask-portfolio-bridge-pending": "/qa/crypto-solana-to-base-usdc-cctp",
  "crypto-phantom-multichain-eth-polygon-gas": "/qa/crypto-polygon-matic-pol-migration-stuck",
  "crypto-revoke-cash-gas-estimation-high": "/qa/crypto-approve-unlimited-token-allowance-revoke",
  "crypto-multisig-address-poisoning-zero-transfer": "/glossary/address-poisoning",
  "crypto-malicious-browser-extension-drain": "/guides/solana-wallet-drainer-signatures",
  "crypto-sim-swap-sms-2fa-recovery-lock": "/qa/crypto-bybit-2fa-lost-reset",
  "solana-orca-whirlpool-harvest-rewards-fail": "/glossary/orca-whirlpool",
  "solana-raydium-openbook-market-not-found": "/glossary/raydium-cpmm",
  "solana-kamino-lend-withdraw-liquidity-error": "/glossary/total-value-locked",
  "solana-drift-deposit-not-credited-account": "/glossary/stop-loss",
  "solana-marginfi-withdraw-collateral-health": "/qa/crypto-aave-health-factor-liquidation-threshold",
  "solana-sanctum-lst-price-depeg": "/qa/solana-sanctum-lst-infinity-swap",
  "solana-magic-eden-nft-escrow-settlement": "/qa/solana-magic-eden-listing-expired",
  "solana-tensor-collection-bid-nft-not-sold": "/qa/solana-tensor-bid-pool-insufficient-sol",
  "solana-ledger-6985-denied-by-user": "/qa/solana-ledger-blind-signing-required",
  "solana-sign-in-with-solana-siws-domain-mismatch": "/qa/solana-walletconnect-session-expired-qr",
  "solana-stake-account-rent-unstake-withdraw": "/dev/lamports-rent",
  "solana-mobile-wallet-adapter-not-found": "/qa/solana-phantom-mobile-inapp-browser-connect",
  "solana-address-lookup-table-deactivate-close-rent": "/qa/solana-alt-lookup-table-not-found",
  "solana-token-account-owner-wrong-program": "/errors/token-error-0x4-owner-mismatch",
  "solana-cli-genesis-hash-mismatch-cluster": "/qa/solana-devnet-airdrop-faucet-410",
  "solana-anchor-deploy-program-id-mismatch": "/qa/solana-anchor-account-discriminator-mismatch",
  "solana-metaplex-token-metadata-mismatch-error": "/glossary/metadata-update-authority",
  "solana-helius-webhook-not-firing": "/qa/solana-rpc-429-rate-limit-backoff",
  "solana-priority-fee-api-no-estimate": "/dev/priority-fee",
  "solana-validator-vote-account-closed-stake": "/qa/solana-staking-unstake-deactivation-epoch",
  "crypto-bitcoin-min-relay-fee-not-met": "/qa/crypto-btc-rbf-replace-by-fee-stuck",
  "crypto-bitcoin-insufficient-funds-unconfirmed-utxo": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed",
  "crypto-bitcoin-core-wallet-not-loaded-rescan": "/qa/crypto-electrum-wallet-server-not-connected",
  "crypto-btc-dust-limit-546-sat": "/qa/crypto-btc-ordinals-brc20-dust-utxo",
  "crypto-ethereum-usdt-approve-zero-first": "/glossary/token-approval",
  "crypto-uniswap-v3-stf-transfer-from-failed": "/qa/crypto-erc20-transfer-from-exceeds-allowance",
  "crypto-uniswap-insufficient-liquidity-route": "/dev/slippage-calculator",
  "crypto-erc20-fee-on-transfer-swap-fails": "/glossary/slippage",
  "crypto-erc4337-aa21-didnt-pay-prefund": "/qa/crypto-coinbase-wallet-smart-wallet-passkey",
  "crypto-ethereum-nonce-too-high-reset": "/qa/crypto-metamask-pending-transaction-cancel-nonce",
  "crypto-etherscan-bytecode-verification-mismatch": "/qa/crypto-solidity-arithmetic-overflow-panic-0x11",
  "crypto-arbitrum-retryable-ticket-expired": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period",
  "crypto-optimism-cross-domain-deposit-not-credited": "/qa/crypto-optimism-withdrawal-7-days",
  "crypto-polygon-pos-withdrawal-checkpoint-claim": "/qa/crypto-polygon-matic-pol-migration-stuck",
  "crypto-binance-filter-failure-min-notional": "/qa/crypto-binance-withdrawal-network-congestion",
  "crypto-bybit-order-price-limit-exceeded": "/qa/crypto-bybit-unified-trading-margin-liq",
  "crypto-okx-insufficient-margin-mode": "/qa/crypto-okx-unified-account-margin-ratio",
  "crypto-upbit-market-order-amount-limit": "/qa/crypto-upbit-travel-rule-deposit-blocked",
  "crypto-coinbase-ach-insufficient-funds-reversal": "/qa/crypto-coinbase-account-under-review-hold",
  "crypto-trezor-bridge-device-not-recognized": "/qa/crypto-trezor-passphrase-hidden-wallet",
  "crypto-crypto-com-withdrawal-whitelist-24h": "/qa/crypto-crypto-com-app-cronos-chain-memo",
  "crypto-fixer-recovery-agent-scam": "/qa/crypto-sent-wrong-address-recovery",
  "crypto-fake-ledger-live-popup-seed": "/qa/crypto-seed-phrase-phishing-typed-on-site",
  "crypto-android-apk-fake-wallet-clone": "/glossary/fresh-wallet",
  "crypto-ledger-forgot-pin-three-attempts": "/qa/crypto-bip39-mnemonic-checksum-invalid-word",
  "crypto-ethereum-ens-reverse-record-missing": "/qa/crypto-ens-domain-resolver-not-set",
  "crypto-ethereum-mev-sandwich-slippage": "/glossary/mev-sandwich",
  "crypto-zksync-fee-estimation-failed": "/qa/crypto-zksync-era-withdrawal-delay",
  "crypto-vpn-region-restricted-exchange": "/qa/crypto-gateio-startup-kyc-restricted",
  "crypto-keystore-json-password-forgotten": "/glossary/fresh-wallet"
};

function readHtml(rel) { return fs.readFileSync(path.join(QA, rel), "utf8"); }
function headOf(html) { return html.slice(0, html.indexOf("</head>")); }
function metaProp(head, key) {
  const m = head.match(new RegExp('<meta\\s+property="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
}
function metaName(head, key) {
  const m = head.match(new RegExp('<meta\\s+name="' + key + '"\\s+content="([^"]*)"'));
  return m ? m[1] : "";
}

const titles = [];

SLUGS.forEach(slug => {
  const rel = slug + ".html";
  const html = readHtml(rel);
  const head = headOf(html);
  const url = SITE + "/qa/" + slug;

  /* ---------- 1. the head ---------- */
  const title = (html.match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "";
  titles.push(title);
  const desc = metaName(head, "description");
  ok(slug + ": title is set and fits a result", title.length > 25 && title.length <= 75, title.length);
  ok(slug + ": description is 90-200 characters", desc.length >= 90 && desc.length <= 200, desc.length);
  ok(slug + ": the page is self-canonical",
    head.indexOf('<link rel="canonical" href="' + url.replace(/\.html$/, "") + '">') !== -1);
  ok(slug + ": the page allows indexing",
    head.indexOf('<meta name="robots" content="index,follow,max-image-preview:large">') !== -1);
  ok(slug + ": og:url is the page itself", metaProp(head, "og:url") === url.replace(/\.html$/, ""), metaProp(head, "og:url"));
  ok(slug + ": og:image is absolute and exists in the repo",
    metaProp(head, "og:image") === SITE + "/og/autocat-og.png" &&
    fs.existsSync(path.join(ROOT, "og", "autocat-og.png")), metaProp(head, "og:image"));
  ok(slug + ": og:title and og:description are set",
    metaProp(head, "og:title").length > 10 && metaProp(head, "og:description").length > 80);
  ok(slug + ": the twitter card is a large image",
    metaName(head, "twitter:card") === "summary_large_image" &&
    metaName(head, "twitter:image") === metaProp(head, "og:image"));
  ok(slug + ": GA4 appears exactly once and is configured once",
    (head.split(GA4).length - 1) >= 2 && (html.split("gtag('config', '" + GA4 + "')").length - 1) === 1,
    html.split("gtag('config', '" + GA4 + "')").length - 1);
  ok(slug + ": the GA4 loader is deferred rather than blocking the first paint",
    head.indexOf("setTimeout(loadTag, 1200)") !== -1 && head.indexOf('document.createElement("script")') !== -1);
  ok(slug + ": the AdSense site code is on the page once",
    (html.split(ADSENSE).length - 1) === 1, html.split(ADSENSE).length - 1);
  ok(slug + ": the stylesheet is local", head.indexOf('href="qa.css"') !== -1 && head.indexOf("../legal.css") !== -1);
  ok(slug + ": no third-party font or image", !/fonts\.googleapis|fonts\.gstatic|<img/i.test(html));

  /* ---------- 2. the answer itself ---------- */
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  ok(slug + ": exactly one h1", h1s === 1, h1s);
  ok(slug + ": the h1 is a question", /\?<\/h1>/.test(html), (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
  const answer = (html.match(/<section class="answer"[\s\S]*?<\/section>/) || [""])[0];
  ok(slug + ": the short answer sits on the page", answer.length > 200);
  const shortLines = answer.split("<li>").length - 1;
  ok(slug + ": the short answer is three lines", shortLines === 3, shortLines);
  ok(slug + ": every short line is a finished sentence",
    (answer.match(/<li>/g) || []).length === 3 &&
    answer.split("<li>").slice(1).every(l => /\.(?:&quot;|"|”)?\s*<\/li>/.test(l)));
  const h2s = (html.match(/<h2[ >]/g) || []).length;
  ok(slug + ": the page has at least four sections", h2s >= 4, h2s);
  ok(slug + ": the page carries evidence, not just prose",
    html.indexOf("<pre><code>") !== -1 || html.indexOf("<table>") !== -1);
  ok(slug + ": a disclaimer is printed", /class="disclaimer-box"/.test(html));
  ok(slug + ": the page is long enough to answer the question",
    html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length > 450,
    html.replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length);

  /* ---------- 3. the structured data matches the page ---------- */
  const blocks = Array.from(html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
  ok(slug + ": one JSON-LD block", blocks.length === 1, blocks.length);
  let graph = null;
  try { graph = JSON.parse(blocks[0]); } catch (e) { graph = null; }
  ok(slug + ": the JSON-LD block parses", graph !== null);
  const nodes = graph && graph["@graph"] ? graph["@graph"] : [];
  const faq = nodes.find(n => n["@type"] === "FAQPage");
  const crumbs = nodes.find(n => n["@type"] === "BreadcrumbList");
  const web = nodes.find(n => n["@type"] === "WebPage");
  ok(slug + ": a FAQPage is in the graph", !!faq);
  ok(slug + ": a BreadcrumbList is in the graph", !!crumbs);
  ok(slug + ": a WebPage names the question", !!web && web.name === (html.match(/<h1[^>]*>([\s\S]*?)<\/h1>/) || [])[1]);
  ok(slug + ": the page is dated " + (MODIFIED[slug] || TODAY), !!web && web.dateModified === (MODIFIED[slug] || TODAY), web && web.dateModified);
  ok(slug + ": datePublished is the day the evidence was read",
    !!web && web.datePublished === (NEW20.indexOf(slug) !== -1 ? "2026-12-12" : (BATCH13.indexOf(slug) !== -1 || BATCH14.indexOf(slug) !== -1 || BATCH15.indexOf(slug) !== -1 || BATCH16.indexOf(slug) !== -1 || BATCH17.indexOf(slug) !== -1 || BATCH18.indexOf(slug) !== -1 || BATCH19.indexOf(slug) !== -1 || BATCH20.indexOf(slug) !== -1) ? "2026-12-20" : TODAY), web && web.datePublished);

  const summaries = Array.from(html.matchAll(/<summary>([\s\S]*?)<\/summary>/g)).map(m => m[1]);
  const questions = faq ? faq.mainEntity.map(q => q.name) : [];
  ok(slug + ": the FAQPage asks at least three questions", questions.length >= 3, questions.length);
  ok(slug + ": the FAQPage asks exactly the questions printed on the page",
    JSON.stringify(questions) === JSON.stringify(summaries), { questions, summaries });
  ok(slug + ": every answer in the graph has text",
    faq ? faq.mainEntity.every(q => q.acceptedAnswer && q.acceptedAnswer.text.length > 60) : false);

  ok(slug + ": the breadcrumb ends at this page",
    !!crumbs && crumbs.itemListElement[crumbs.itemListElement.length - 1].item === url,
    crumbs && crumbs.itemListElement.map(i => i.item));
  ok(slug + ": the breadcrumb has three steps through /qa/",
    !!crumbs && crumbs.itemListElement.length === 3 && crumbs.itemListElement[1].item === SITE + "/qa/");

  /* ---------- 4. not a coin page ---------- */
  ok(slug + ": no $AUTOCAT ticker", html.indexOf("$AUTOCAT") === -1);
  ok(slug + ": no holder-count claim", !/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i.test(html),
    (html.match(/\b\d[\d,]*\s+(?:real\s+|actual\s+)?holders\b/i) || [])[0]);

  /* ---------- 4b. the four desks, in the one shape the site already uses ---------- */
  ok(slug + ": carries exactly one Fast Trade card and one footer chip row",
    count(html, 'class="fasttrade"') === 1 && count(html, 'class="ft-foot"') === 1,
    [count(html, 'class="fasttrade"'), count(html, 'class="ft-foot"')]);
  DESKS.forEach(d => {
    ok(slug + ": opens " + d.name + " in a new tab with rel=sponsored",
      html.indexOf('<a class="ft-btn ' + d.cls + '" href="' + d.href +
        '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
    ok(slug + ": repeats " + d.name + " as a footer chip with the same terms",
      html.indexOf('<a class="ft-chip ' + d.cls + '" href="' + d.href +
        '" target="_blank" rel="sponsored noopener noreferrer"') !== -1);
    ok(slug + ": prints " + d.name + "'s offer in both shapes", count(html, "<em>" + d.tag + "</em>") === 2,
      count(html, "<em>" + d.tag + "</em>"));
  });
  ok(slug + ": the desks keep the site's order Trojan -> GMGN -> OKX -> Bybit",
    DESK_HREFS.every((h, i) => i === 0 || html.indexOf('href="' + h + '"') > html.indexOf('href="' + DESK_HREFS[i - 1] + '"')));
  ok(slug + ": the card is tagged a referral", html.indexOf('<span class="ft-tag">Referral</span>') !== -1);
  ok(slug + ": the commission is stated in words, not only in rel",
    html.indexOf("Referral links · AutoCat earns a commission if you sign up; your fee is unchanged.") !== -1);
  const external = Array.from(html.matchAll(/<a\s[^>]*href="(https?:[^"]+)"/g)).map(m => m[1])
    .filter(h => h.indexOf(SITE + "/") !== 0);
  /* 2026-12-17: the footer nav now ends on the public news channel
     (https://t.me/autocat_sol_news, tools/footer-news.js). It is one
     unsigned link with no tag of its own, so the "four desks, each twice"
     count below still measures exactly what it measured before; the channel
     is checked separately, once per page. */
  const NEWS_URL = "https://t.me/autocat_sol_news";
  /* 2026-12-18 (1218r): the 130 answers now carry the .tgb bot door before
     the referral card, reusing the hub's web_qa_hub worker tag and the
     shared group link. The desks stay the only sponsored links. */
  const BOT_URL = "https://t.me/autocat_sol_ai_bot?start=web_qa_hub";
  const BOT_GROUP = "https://t.me/autocat_sol_ai_bot?startgroup=true";
  const botLinks = external.filter(h => h.indexOf("https://t.me/autocat_sol_ai_bot?") === 0);
  const desks = external.filter(h => h !== NEWS_URL && botLinks.indexOf(h) === -1);
  ok(slug + ": the news channel is the one extra footer link",
    external.filter(h => h === NEWS_URL).length === 1);
  ok(slug + ": the bot door carries the hub tag and a group link, once each",
    botLinks.length === 2 && botLinks.filter(h => h === BOT_URL).length === 1 &&
    botLinks.filter(h => h === BOT_GROUP).length === 1, botLinks);
  ok(slug + ": the only outbound links are the four desks, each twice",
    desks.length === 8 && desks.every(h => DESK_HREFS.indexOf(h) !== -1),
    desks.filter(h => DESK_HREFS.indexOf(h) === -1));
  const tgbAt = html.indexOf('class="tgb"');
  ok(slug + ": the bot block prints once before the referral card",
    tgbAt !== -1 && count(html, 'class="tgb"') === 1 && tgbAt < html.indexOf('class="fasttrade"'),
    [tgbAt, html.indexOf('class="fasttrade"')]);

  /* ---------- 4c. the A-ADS sponsor row, on every page and in one shape ---------- */
  ok(slug + ": carries the A-ADS adaptive unit exactly once",
    count(html, 'data-sponsor="aads-2464504"') === 1 &&
    count(html, 'id="aads-unit-2464504"') === 1 &&
    count(html, "//acceptable.a-ads.com/2464504/?size=Adaptive") === 1,
    [count(html, 'data-sponsor="aads-2464504"'), count(html, 'id="aads-unit-2464504"')]);
  ok(slug + ": the sponsor row sits after </main> and before the footer",
    html.indexOf("</main>") !== -1 && html.indexOf("<footer") !== -1 &&
    html.indexOf("</main>") < html.indexOf("aads-unit-2464504") &&
    html.indexOf("aads-unit-2464504") < html.indexOf("<footer"));
  ok(slug + ": the sponsor row is labelled an advertisement",
    html.indexOf('<section class="acsp-row" data-sponsor="aads-2464504" aria-label="Advertisement">') !== -1 &&
    html.indexOf('<span class="acsp-tag">Advertisement</span>') !== -1);

  /* ---------- 5. the links resolve ---------- */
  const hrefs = Array.from(html.matchAll(/href="(\/[^"#?]*)"/g)).map(m => m[1]);
  /* 2026-12-18: a link is canonical and extension-free, so the check resolves
     it the way Cloudflare Pages does (/qa/x -> qa/x.html), not by joining ROOT. */
  const dead = hrefs.filter(h => !serves(h));
  ok(slug + ": every internal link resolves to a file", dead.length === 0, dead.slice(0, 6));
  ok(slug + ": the answer links the tool the brief paired it with (" + TARGET[slug] + ")",
    html.indexOf('href="' + TARGET[slug] + '"') !== -1);

  /* ---------- 6. circulation ---------- */
  ok(slug + ": the page links the hub", html.indexOf('href="/qa/"') !== -1);
  const sisters = SLUGS.filter(s => s !== slug)
    .filter(s => html.indexOf('href="/qa/' + s + '"') !== -1);
  ok(slug + ": the page links the other four hundred and forty-nine answers", sisters.length === 449, sisters);
  ok(slug + ": the footer reaches About, Contact, Privacy and Terms",
    ["/about", "/contact", "/privacy", "/terms"].every(h => html.indexOf('href="' + h + '"') !== -1));
  ok(slug + ": the footer carries the ft-more line", /<p class="ft-more">/.test(html));
});

ok("no two answers share a title", new Set(titles).size === titles.length, titles);

/* ---------- 7. the hub ---------- */
const hub = readHtml("index.html");
const hubHead = headOf(hub);
ok("the hub is self-canonical", hubHead.indexOf('<link rel="canonical" href="' + SITE + "/qa/\">") !== -1);
ok("the hub allows indexing", hubHead.indexOf('name="robots" content="index,follow') !== -1);
ok("the hub names the one hundred answers in its title", /Q&A|Q&amp;A/.test(hubHead) && /Hundred|100/.test((hub.match(/<title>([\s\S]*?)<\/title>/) || [])[1]));
/* the cards link the canonical URL (2026-12-17, playbook "next ten" #6) */
const hubCards = Array.from(hub.matchAll(/<a class="qa-card" href="\/qa\/([a-z0-9-]+)"/g)).map(m => m[1]);
ok("the hub carries one card per answer", hubCards.length === 450, hubCards);
ok("the hub's cards are the four hundred fifty answers",
  JSON.stringify(hubCards.slice().sort()) === JSON.stringify(SLUGS.slice().sort()), hubCards);
const cardDescs = Array.from(hub.matchAll(/<span class="desc">([\s\S]*?)<\/span>/g)).map(m => m[1]);
ok("every hub card carries one plain sentence",
  cardDescs.length === 450 && cardDescs.every(d => d.length > 60 && !/[<>]/.test(d)), cardDescs);
ok("the hub explains why the answers are here", /Quora/.test(hub) || /flagged/.test(hub));
const hubBlocks = Array.from(hub.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)).map(m => m[1]);
let hubGraph = null;
try { hubGraph = JSON.parse(hubBlocks[0]); } catch (e) { hubGraph = null; }
ok("the hub's JSON-LD parses", hubGraph !== null);
const hubNodes = hubGraph && hubGraph["@graph"] ? hubGraph["@graph"] : [];
const list = hubNodes.find(n => n["@type"] === "ItemList");
ok("the hub's ItemList counts four hundred fifty", !!list && list.numberOfItems === 450, list && list.numberOfItems);
ok("the hub's ItemList lists the same hundred and thirty URLs",
  !!list && JSON.stringify(list.itemListElement.map(i => i.url).sort()) ===
  JSON.stringify(SLUGS.map(s => SITE + "/qa/" + s).sort()), list && list.itemListElement.map(i => i.url));
ok("the hub is described as a CollectionPage", hubNodes.some(n => n["@type"] === "CollectionPage"));
ok("the hub carries the same card and chip row as the answers",
  count(hub, 'class="fasttrade"') === 1 && count(hub, 'class="ft-foot"') === 1,
  [count(hub, 'class="fasttrade"'), count(hub, 'class="ft-foot"')]);
ok("the hub links all four desks in both shapes",
  DESKS.every(d => count(hub, 'href="' + d.href + '"') === 2));
ok("the hub carries the A-ADS sponsor row once, after </main> and before the footer",
  count(hub, 'data-sponsor="aads-2464504"') === 1 &&
  hub.indexOf("</main>") < hub.indexOf("aads-unit-2464504") &&
  hub.indexOf("aads-unit-2464504") < hub.indexOf("<footer"));
ok("qa.css styles the row the unit lives in",
  fs.readFileSync(path.join(QA, "qa.css"), "utf8").indexOf(".acsp-slot iframe{") !== -1);

const sitemap = fs.readFileSync(path.join(ROOT, "sitemap.xml"), "utf8");
const locs = Array.from(sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)).map(m => m[1]);
ok("sitemap.xml holds 1345 URLs", locs.length === 1345, locs.length);
const qaUrls = locs.filter(l => l.indexOf(SITE + "/qa/") === 0);
ok("the sitemap lists the four hundred and fifty-one /qa/ URLs", qaUrls.length === 451, qaUrls);
ok("each /qa/ URL is listed once", new Set(qaUrls).size === 451, qaUrls.length - new Set(qaUrls).size);
ok("the hub is listed as a directory URL", qaUrls.indexOf(SITE + "/qa/") !== -1);
SLUGS.forEach(s => ok("sitemap lists /qa/" + s, qaUrls.indexOf(SITE + "/qa/" + s) !== -1));
/* 2026-12-17: a row's lastmod is the date of its own file's last commit
   (tests/helpers/lastmod.js reads it from the repository). The answers used to
   fall into two groups by the day they were written — the first hundred at
   2026-12-10 and the thirty-one of 2026-12-12 — so they are checked one by one
   now, which is also what keeps this from breaking on the next edit. */
const qaRows = Array.from(sitemap.matchAll(/<loc>(https:\/\/autocatsol\.com\/qa\/[^<]*)<\/loc>\n    <lastmod>([^<]+)<\/lastmod>/g));
ok("every /qa/ row carries its own page's last commit date",
  qaRows.length === 451 && qaRows.every(m => m[2] === lastmodForLoc(m[1])),
  qaRows.filter(m => m[2] !== lastmodForLoc(m[1])).slice(0, 4).map(m => [m[1], m[2], lastmodForLoc(m[1])]));
NEW20.forEach(s => ok("sitemap dates /qa/" + s + ".html to its commit date",
  lastmodIn(sitemap, SITE + "/qa/" + s) === lastmodForLoc(SITE + "/qa/" + s)));

/* ---------- 8. the builders ---------- */
const build = cp.spawnSync(process.execPath, [path.join(ROOT, "tools", "build-qa-pages.js"), "--check"],
  { cwd: ROOT, encoding: "utf8" });
ok("tools/build-qa-pages.js --check passes", build.status === 0,
  (build.stdout || "").split("\n").filter(l => /FAIL/.test(l)).slice(0, 4));
ok("the qa builder writes nothing in --check mode", !/ would change/.test(build.stdout || ""),
  (build.stdout || "").split("\n").filter(l => /would change/.test(l)));

const scanBuilder = fs.readFileSync(path.join(ROOT, "tools", "build-scan-pages.js"), "utf8");
ok("the scan builder reads qa/ at build time",
  scanBuilder.indexOf('path.join(ROOT, "qa")') !== -1 && scanBuilder.indexOf("qaBlock()") !== -1);
ok("the qa block is printed before the /dev/ and alternatives blocks, so /dev-tools/ stays last",
  scanBuilder.indexOf("${qaBlock()}${devBlock()}${alternativesBlock()}${devToolsBlock()}") !== -1);
ok("the sitemap's last URL is still /dev-tools/",
  /<loc>https:\/\/autocatsol\.com\/dev-tools\/<\/loc>[\s\S]*<\/urlset>$/.test(sitemap.trim()));

/* the /dev-tools/ hub is the one existing page that links the Q&A hub, so the
   cluster has an inbound link from an indexed page and not only the sitemap */
const devTools = fs.readFileSync(path.join(ROOT, "dev-tools", "index.html"), "utf8");
ok("the developer-tools hub links /qa/", devTools.indexOf('href="/qa/"') !== -1);

const llms = fs.readFileSync(path.join(ROOT, "llms.txt"));
const llmsGz = require("zlib").gzipSync(llms, { level: 9 }).length;
ok("llms.txt stays under its 24,576-byte cap", llms.length < 24576, llms.length);
ok("llms.txt stays one small fetch, under 8 KB gzipped", llmsGz < 8192, llmsGz);
ok("llms.txt names the new cluster size", llms.toString("utf8").indexOf("four hundred") !== -1);

/* ---------- 9. the three claims corrected on 2026-12-18 ---------- */
/* A verification pass had reported that the hex block and the table on the
   165-byte page named two different accounts, and that the WAL page said its
   blocking checkpoints returned immediately. The first was a misread — the
   hex is the table's own account — so the block now names the account and
   prints both spellings of each address; the second was real, and the page
   now carries what the same SQLite 3.46.1 run measures. Both are pinned so a
   later edit cannot quietly take them back to the shape that was doubted. */
const B58 = "123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz";
function base58(buf) {
  let n = buf.length ? BigInt("0x" + buf.toString("hex")) : 0n;
  let s = "";
  while (n > 0n) { s = B58[Number(n % 58n)] + s; n /= 58n; }
  let zeros = 0;
  while (zeros < buf.length && buf[zeros] === 0) zeros++;
  return "1".repeat(zeros) + s;
}

const token = fs.readFileSync(path.join(QA, "solana-token-account-165-byte-layout.html"), "utf8");
const tokenRows = [...token.matchAll(/<tr><td>(\d+)<\/td><td>(\d+)<\/td><td>([^<]+)<\/td><td>([\s\S]*?)<\/td><\/tr>/g)]
  .map(m => ({ offset: Number(m[1]), bytes: Number(m[2]), field: m[3], cell: m[4].replace(/<[^>]*>/g, "") }));
const fieldAt = off => tokenRows.find(r => r.offset === off);
const tokenBlock = (token.match(/<pre><code>(G9BN[\s\S]*?)<\/code><\/pre>/) || [])[1] || "";
const blockLines = tokenBlock.split("\n").filter(l => /^[0-9a-f]{2}/.test(l));
const hexField = i => blockLines[i].trim().split(/\s+/).slice(0, 2).join("");
const hexAfter = i => blockLines[i].trim().split(/\s+/)[0];

ok("the token page's table is the eleven fields, 0 to 165",
  tokenRows.length === 11 && tokenRows.every((r, i) => i === 0 || r.offset === tokenRows[i - 1].offset + tokenRows[i - 1].bytes)
  && tokenRows[10].offset + tokenRows[10].bytes === 165,
  tokenRows.map(r => r.offset));
ok("the hex block opens with the account the table names",
  /^G9BNkvUpMriLPjeqm7XdJShtNBAegbXHjqMUq9P9x65G\s/.test(tokenBlock));
ok("the hex block's mint, read base58, is the table's mint",
  !!fieldAt(0) && /^[0-9a-f]{64}$/.test(hexField(0)) && base58(Buffer.from(hexField(0), "hex")) === fieldAt(0).cell,
  [hexField(0), fieldAt(0) && fieldAt(0).cell]);
ok("the hex block's owner, read base58, is the table's owner",
  !!fieldAt(32) && /^[0-9a-f]{64}$/.test(hexField(1)) && base58(Buffer.from(hexField(1), "hex")) === fieldAt(32).cell,
  [hexField(1), fieldAt(32) && fieldAt(32).cell]);
ok("the hex block's amount, read little-endian, is the table's amount",
  !!fieldAt(64) && BigInt("0x" + Buffer.from(hexAfter(2), "hex").reverse().toString("hex")) === BigInt(fieldAt(64).cell),
  [hexAfter(2), fieldAt(64) && fieldAt(64).cell]);
ok("the prose ties the two spellings together instead of leaving them apart",
  /written base58 instead of hex/.test(token) && token.indexOf("9KZUqNC9...ZfNjb2yA") !== -1
  && token.indexOf("CiHDdyjV...B6r2d3Qq") !== -1);

const wal = fs.readFileSync(path.join(QA, "sqlite-wal-checkpoint-concurrent-reader.html"), "utf8");
ok("the WAL page no longer says the blocking modes returned immediately",
  wal.indexOf("returned immediately in this run") === -1);
ok("it says they sat on the busy handler, with the measured 5,008 ms",
  /sat on the busy handler/.test(wal) && /about 5,008 ms/.test(wal) && /busy_timeout<\/code> was set to 0/.test(wal));
ok("the measurement table carries the time each mode took",
  /<th>Returned after<\/th>/.test(wal) && (wal.match(/<td>5,008 ms<\/td>/g) || []).length === 2
  && /<td>0\.2 ms<\/td>/.test(wal) && /<td>5,007 ms<\/td>/.test(wal));
ok("and the frame counts the page was measured on are unchanged",
  /\(1, 2012, 3\)/.test(wal) && /\(0, 2012, 2012\)/.test(wal) && wal.indexOf("8,289,472") !== -1);

if (failures) {
  console.error("\n" + failures + " /qa/ check" + (failures === 1 ? "" : "s") + " failed.");
  process.exit(1);
}
console.log("\nAll /qa/ checks passed (hub + 450 answers, FAQPage matches the page, 451 sitemap URLs, the A-ADS row on every page, links resolve).");
