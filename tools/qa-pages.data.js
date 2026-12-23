#!/usr/bin/env node
/* =====================================================================
   The /qa/ cluster — one hundred long-tail answers, written to be the page a
   search result can quote.

   Why this exists (playbook 1209 #107): Quora answered eight questions
   and then blocked the account, with no impressions; the questions were
   real ones people type, so the answer moved onto a page we own. Each
   entry here is one question, a two-or-three sentence direct answer at
   the top, the code or the numbers that back it, and a link into the
   free tool or guide that does the work. Every page is static HTML: no
   script of its own, no wallet, no account.

   Three rules held by tests/qa-pages.test.js:
     - the ticker "$AUTOCAT" and any holder count stay off these pages —
       a developer looking for a cron answer should not land on a coin page;
     - each page carries FAQPage + BreadcrumbList structured data that
       matches the questions printed on the page;
     - the tool and guide links are paths that exist in this repository,
       and the /qa/ hub lists every answer.

   The English guides the plan named for answers 4 and 5 —
   /guides/solana-rugpull-check.html and
   /guides/solana-bundle-wallet-check.html — exist only in the localized
   clusters (es, fr, pt, zh, id), so the English answers link the English
   guides that cover the same ground: the honeypot/mint-authority guide,
   the bundler guide, the sybil-cluster guide and the holder-distribution
   guide.

   Facts on the four pages that quote numbers were read on 2026-12-10:
   JSON.parse returns, the Solana getAccountInfo response shape and the
   rent-exempt deposit for a 165-byte token account came from node and
   from https://api.mainnet-beta.solana.com; the cron counts are a walk
   of the calendar 2027-01-01..2036-12-31.
   ===================================================================== */
"use strict";

const TODAY = "2026-12-10";

const HUB = {
  title: "Developer Q&A: Four Thousand Three Hundred Thirty Answers | AutoCat",
  desc: "4330 developer, browser, Windows, Solana and crypto questions answered with code: cron, 401 vs 403, JSON, JWT, SQL, Chrome errors, the Korean IME, Phantom, Ledger, MetaMask, exchange, L2 bridge, staking, hardware wallet and scam errors.",
  keywords: "cron every 5 minutes, cron */5 vs 5, 401 vs 403, www-authenticate, json.stringify undefined, json stringify nan, curl -d post, curl -G, regex greedy vs lazy, regex backtracking, json.parse 18 digit id, javascript precision loss, jwt exp milliseconds, jwt exp timezone, cron day of month day of week, cors preflight 404, options 403, percent20 vs plus, base64url jwt padding, unix timestamp seconds vs milliseconds, math.random uuid, solana priority fee, compute unit limit, solana freeze authority, token-2022 transfer fee, solana mint authority revoked, solana bundled wallets, retry-after header 429, 502 vs 504, excel csv utf-8 bom, semver caret vs tilde 0.x, solana rpc 429, who gets solana priority fee, simd-0096, base58 checksum, solana rent 754475, simd-0437, setauthority drainer, solana mcp deno, mint account layout offset 36, getsignaturesforaddress before until, base64+zstd vs jsonparsed, v0 loaded addresses, system transfer 12 bytes, solana memo limit, getslot vs getblockheight, getblocktime null, token-2022 type byte 165, getepochinfo slotindex, object.keys order, promise.all vs allsettled, structuredclone vs json, python dict order, sql nulls first last, sql limit without order by, 301 vs 307, chunked transfer encoding, detached head, set -e, prototype pollution __proto__, buffer alloc vs allocunsafe, path.join vs path.resolve, variable lost in a pipe, git reset soft mixed hard, wal checkpoint busy, dictionary changed size during iteration, json.dumps ensure_ascii korean, symlink relative target, having vs where, object.freeze shallow, node require cache, python shallow copy deepcopy, bash empty array set -u, git stash untracked files, sqlite unique null, expect 100-continue, hardlink vs symlink delete, stream write false drain, python is 256, solana keypair 64 bytes, wsol syncnative, account loaded twice, rent exempt wallet 329600, phantom token unknown metaplex metadata, phantom transaction dropped, usdt wrong network, missing memo tag exchange, metamask nonce too low, replacement transaction underpriced, bip39 checksum invalid mnemonic, err_connection_timed_out, err_ssl_protocol_error, dns_probe_finished_nxdomain, status_access_violation, aw snap chrome, your connection is not private, err_cache_miss, err_too_many_redirects, webgl not supported, microphone blocked chrome, download failed network error, chrome extension corrupted, quotaexceedederror localstorage, err_connection_reset, 한영 전환 안됨, 전각 문자, ctrl key stuck, sticky keys, 0x80070005, 0x80070002, 0x800f0922, sfc scannow, dism restorehealth, file is too large for the destination file system, another program is currently using this file, 0xc000007b, 0xc0000142, windows protected your pc, user profile service failed the sign-in, printer 0x0000011b, 0x800704cf, disk is write-protected, solana account does not exist, phantom balance not updating, phantom popup not opening, phantom hidden token, phantom no quotes available, phantom can't sell token, ledger blind signing, ledger transport error, unstake deactivating, solana usdc mint address, solana usdt mint address, airdrop claim failed, solscan transaction not found, solana devnet airdrop 410, walletconnect session expired, seed phrase different address, metamask execution reverted, metamask gas estimation failed, insufficient funds for gas, unrecognized chain id, metamask token not showing, out of gas ethereum, uniswapv2router expired, pancakeswap insufficient_output_amount, binance network congestion, minimum deposit not credited, coinbase withdrawal pending, bitcoin stuck unconfirmed, tron out of energy, arbitrum withdrawal 7 days, sent crypto wrong address, raydium clmm out of range, orca tick array not found, kamino vault withdraw paused, marginfi health factor, jito sol unstake delayed, marinade msol unstake time, pyth stale price, metaplex core frozen, tensor insufficient sol, magic eden listing expired, token-2022 permanent delegate, token-2022 non-transferable, getprogramaccounts disabled, solana websocket dropped, durable nonce already used, phantom ledger usb hid, backpack session error, jupiter dca skipped, jupiter perps liquidation price, pumpfun comment hidden, wormhole vaa not found, layerzero inflight stuck, stargate dst gas low, across bridge slow, binance p2p appeal, binance adl, okx margin ratio, bybit copy trading slippage, kucoin trading password, gate.io kyc restricted, coinbase account under review, kraken ach hold, upbit 24 hour withdrawal, bithumb travel rule metamask, metamask snap permission, rabby simulation mismatch, safe threshold not met, safe nonce out of order, max fee less than base fee, eip-712 domain mismatch, eth validator exit queue, lido withdrawal queue, eigenlayer withdrawal delay, pendle pt yt maturity, hyperliquid usdc arbitrum, ton jetton not deployed, ordinals dust utxo, bitcoin rbf, setapprovalforall drainer, exchange api ip whitelist, drift perp liquidation, sanctum infinity swap, squads multisig threshold, solana blinks action failed, helius das asset not found, quicknode rate limit, anchor idl account not found, spl governance vote weight, bonkbot slippage, trojan mev protect, photon priority fee, bullx limit order, dexscreener token info update, rugcheck top holders, sol-incinerator scam nft, jupiter insufficient sol rent, phantom extension frozen, solflare staking rewards, ledger solana app update, pumpfun dev sold, gmx v2 execution fee, dydx v4 usdc deposit, ethena usde cooldown, sky usds upgrade, curve 3pool imbalance, 1inch fusion expired, cowswap pending, polymarket usdc.e, zksync era withdrawal, starknet deploy account, scroll bridge claim gas, linea manual claim, blast eth yield claim, solana to base cctp, cctp attestation pending, coinbase smart wallet passkey, trust wallet bnb beacon migration, exodus bitcoin fee, bitget risk control, mexc assessment zone, htx kyc withdrawal limit, korbit travel rule whitelist, coinone kakao bank limit, eip-7702 delegation scam, crypto tax fifo cost basis, koinly missing transactions, hardware wallet fake seed, clipboard hijacker address, discord collab verify scam, telegram safeguard bot scam, solana seeker seed vault, phantom mobile in-app browser, solflare burner wallet, mad lads staking backpack, meteora dlmm out of range, meteora dynamic vault withdraw, phoenix clob cancel order, zeta margin settlement, parcl lp 30 day lock, tensor cnft transfer, pumpfun king of the hill threshold, raydium cpmm pool creation fee, jito bundle dropped, blinks not showing on x, token metadata update authority, sns .sol expired, alldomains .sol plus renew, solana airdrop rate limit, keypair permission denied, usdc token account frozen, taproot bc1p exchange unsupported, lightning force close, electrum not connected, sparrow multisig psbt, eip-4844 blob fee, arbitrum stylus revert, base smart wallet gas sponsorship, morpho supply cap, compound v3 collateral factor, yearn v3 withdraw max loss, wsteth unwrap rate, rocket pool deposit pool full, sfrxeth cooldown, wormhole ntt stuck, debridge dln cancel refund, jumper lifi route failed, thorchain streaming swap refund, chainlink ccip execution failed, binance locked staking early redeem, okx web3 swap slippage, bybit unified trading liquidation, kraken api invalid nonce, gemini withdrawal hold, crypto.com cronos memo, metamask portfolio bridge pending, phantom polygon pol gas, revoke.cash gas high, multisig address poisoning, malicious browser extension drain, sim swap recovery, orca whirlpool harvest, raydium invalid market, kamino withdraw liquidity, drift deposit not showing, marginfi withdraw collateral, sanctum lst depeg, magic eden nft escrow, tensor collection bid, ledger 6985, sign in with solana, stake account rent, mobile wallet adapter, address lookup table close, token-2022 owner mismatch, solana genesis hash mismatch, anchor keys sync, metaplex metadata mismatch, helius webhook not firing, priority fee estimate zero, validator vote account closed, bitcoin min relay fee, bitcoin unconfirmed utxo, bitcoin core wallet not found, bitcoin dust 546, usdt approve zero, uniswap stf, uniswap insufficient liquidity, fee on transfer token, erc-4337 aa21, nonce too high, etherscan bytecode mismatch, arbitrum retryable expired, optimism deposit not showing, polygon pos checkpoint, binance min_notional, bybit price limit, okx insufficient margin, upbit minimum order, coinbase ach reversal, trezor bridge, crypto.com 24 hour hold, crypto recovery scam, fake ledger live, fake wallet apk, ledger forgot pin, ens reverse record, mev sandwich, zksync fee estimation failed, vpn region blocked, keystore forgot password, moonshot migration raydium, pumpfun creator fee, blink actions.json invalid domain, jupiter perps request pending, solflare failed to fetch rpc, jito restaking vault cooldown, solana pay qr expired, openbook order not filling, solana staking activation epoch, solana rpc cors 403, jupiter dca cancel refund, jupiter limit order cancel refund, squads proposal expired cancel, spl governance execute failed, dexscreener new pair not showing, kamino lend borrow cap, meteora dlmm swap slippage, solflare forgot password, phantom forgot password, solana stake lockup custodian, bitcoin runes mint ended, ordinals inscription not showing, brc20 transfer not credited, ton wallet frozen storage fee, sui staking unstake epoch, opbnb withdrawal 7 days, base bridge withdrawal 7 days, arbitrum transaction stuck fee, ethereum validator slashing, ethereum withdrawal credentials 0x01, erc4626 inflation attack, uniswap v4 pool not found hooks, ethereum bad checksum address, eip-2612 permit deadline expired, cosmos unbonding 21 days, aptos coin store not found, axelar bridge stuck, upbit krw bank account name, kucoin deposit not credited, coinbase id verification failed, kraken withdrawal limit tier, mexc deposit not credited, htx withdrawal whitelist 2fa, pig butchering scam, remote job receive transfer scam, fake exchange support telegram, fake metamask ledger ad site, tainted usdt exchange freeze, okx withdrawal suspended 24 hours, fake staking platform withdrawal fee, phantom export private key, phantom multiple wallets, phantom devnet switch, phantom custom rpc, phantom disconnect app, phantom buy sol card, import phantom to solflare, solflare ledger connect, backpack import wallet, trust wallet solana staking, coinbase wallet solana not showing, metamask solana wallet, solana watch only wallet, solana address poisoning, solana qr code receive, solana transaction history csv, phantom pending transaction, ledger live solana not showing, solana address case sensitive, how to send sol, sent sol wrong address, sent usdc wrong solana wallet, sent sol to token account, solana transaction fee, phantom priority fee setting, cancel solana transaction, solana withdrawal not arrived, solana network congestion priority fee, resend solana transaction, solana balance drop more than fee, create spl token, spl token metadata, mint more spl token, revoke mint authority spl token, revoke freeze authority spl token, solana token airdrop, solana token holders list, spl token approve delegate, token-2022 interest bearing, token-2022 default account state, change spl token decimals, spl-token freeze account, solana mint address vs token account, burn solana nft, metaplex core collection, jupiter slippage setting, jupiter price impact too high, jupiter quote expired, jupiter ultra gasless, jupiter referral fee, jupiter limit order how to, jupiter dca setup, jupiter perps fees, jupiter perps borrow fee, raydium slippage error, raydium amm v4 vs cpmm, raydium clmm collect fees, orca slippage exceeded, orca whirlpool price range, raydium apr calculation, meteora dlmm fee, pump.fun create token cost, pumpfun fee percent, pumpswap migration, moonshot create token cost, solana add liquidity initial price, solana lp burned check, jupiter vs raydium price different, birdeye api key, copy trade solana wallet, solana wallet pnl, solana mev protection, can't sell solana token, choose solana validator, solana staking apy, jitosol vs msol vs bsol, jitosol worth more than sol, kamino multiply, kamino lend apy changing, kamino points check, solend now save, drift funding rate, drift subaccount, marginfi points claim, jito restaking vrt, sanctum infinity, marinade native staking, squads multisig create, squads add member, spl governance create dao, streamflow token vesting, usdc yield solana, jupiter perps vs drift, solana trading bot private key security, bonkbot import wallet safe, jupiter swap api, helius das getassetsbyowner, solana wallet adapter react, verify solana wallet signature, solana program deploy cost, bitcoin cpfp, bitcoin batching transaction, bitcoin psbt, bitcoin address types, bitcoin utxo consolidation, bitcoin txid vs wtxid, bitcoin nlocktime, lightning network inbound liquidity, lightning invoice expired, lightning watchtower, bitcoin fee estimate sat/vb, bitcoin confirmations safe, bitcoin 2 of 3 multisig, bitcoin zero confirmation, bitcoin derivation path, bitcoin decoderawtransaction, lightning channel reserve, taproot key path spend, eip-1559 base fee burn, ethereum calldata gas, eip-2930 access list, ethereum finality time, ethereum validator deposit 32 eth, eip-7251 consolidation, 0x02 withdrawal credentials, ethereum missed attestation penalty, ethereum transaction type 0x2, eip-6780 selfdestruct, ethereum create2 address, erc1967 proxy slot, erc721 vs erc1155, erc1271 isvalidsignature, eip-191 personal sign, debug_tracetransaction, eth_getlogs, eip-4788 beacon block root, eip-1153 transient storage, sent eth to contract address, optimistic rollup vs zk rollup, canonical bridge vs third party bridge, l2 sequencer down, l2 l1 data fee, l2 preconfirmation, opbnb gas token bnb, same address all evm chains, arbitrum one vs nova, optimism superchain, zk rollup withdrawal time, ethereum l2 chain id list, l2 confirmed safe finalized, l2 minimum base fee, evm equivalence vs compatibility, l2beat stages, eip-4844 blob expiry, avalanche l1 vs c-chain, rollup escape hatch, bridge transfer stuck, bridge approve transaction, wrapped vs native token bridge, lock and mint bridge, bridge destination gas fee, bridge slippage tolerance, bridged to wrong chain, circle cctp v2, wormhole guardians, layerzero oft, cross chain message out of gas, official bridged token contract, cosmos ibc transfer, arbitrary message passing bridge, bridge source confirmations, intent bridge, wrapped bitcoin wbtc, trc20 usdt to erc20, chainlink ccip lane, native eth staking vs liquid staking, steth depeg, steth vs wsteth, rocket pool minipool 8 eth, eigenlayer delegation, eigenlayer avs, ethereum validator rewards calculation, solo staking vs staking pool, slashing protection, curve gauge voting, aave safety module, lido oracle, lrt leverage loop, staking unbonding period, cosmos ibc denom, cosmos redelegation, polkadot nominator staking, polkadot crowdloan unlock, cardano staking delegation, cardano min ada, near named account, tron energy staking, avalanche validator stake 2000 avax, ton bounceable address, algorand governance staking, binance api key expired, binance deposit address changed, binance verify identity again, binance withdrawal fee, binance small balance conversion, binance -2015, okx api passphrase, okx funding account vs trading account, upbit bank account name, upbit foreigner account, coinbase wallet vs coinbase, crypto deposit pending, exchange wallet maintenance deposit, withdrawal address invalid exchange, anti-phishing code exchange, exchange withdrawal frozen after password change, authenticator code invalid, binance -1021 timestamp outside recvwindow, binance api key trading permission, maker vs taker fee, funding fee futures, liquidation mark price, p2p crypto bank account frozen, bank transfer to exchange not arrived, exchange delisting withdrawal deadline, exchange available balance vs total, source of funds exchange request, proof of address exchange, kyc liveness check failed, kyc name mismatch exchange, travel rule crypto exchange, hard fork exchange suspension, deposit arrived less than sent, exchange internal transfer, exchange w-8ben form, proof of reserves exchange, exchange halted withdrawals, market order bad fill price, exchange negative balance, lost 2fa backup codes exchange, how to store seed phrase, private key vs seed phrase, permit2 signature phishing, sign message wallet dangerous, punycode phishing domain, defi dns hijack, walletconnect scam, qr code phishing crypto, clickfix fake captcha, google authenticator cloud sync safe, sms 2fa exchange safe, passkey crypto exchange, address poisoning, should i share my 2fa code, separate email for crypto exchange, public wifi crypto exchange safe, exchange phishing email display name, seed phrase screenshot icloud, seed phrase password manager, browser 100 cpu cryptojacking, malicious usb drive crypto, exchange new device login email, leaked api key exchange, email hacked exchange account, what is cold storage crypto, ledger genuine check, ledger firmware update failed, ledger nano won't turn on, restore ledger with 24 words, ledger passphrase, ledger recover, ledger live account missing, trezor firmware update failed, trezor shamir backup, restore trezor with seed phrase, keystone wallet qr, coldcard air gapped, lost hardware wallet recovery, same seed two hardware wallets, secure element hardware wallet, youtube crypto giveaway scam, telegram vip signal group scam, task scam crypto, cloud mining scam, crypto arbitrage bot scam, copy trading scam, telegram airdrop scam, crypto overpayment scam, p2p bank transfer screenshot scam, exchange support remote access scam, crypto loan scam, gift card scam crypto, bitcoin atm scam, kyc deposit scam, mev bot scam, rug pull locked liquidity, honeypot token, crypto ponzi scheme, telegram escrow scam, police safe account scam, jupiter split route, jupiter exact out swap, jupiter route not found, jupiter minimum received, jupiter swap fees, jupiter priority fee auto, jupiter api 429, jupiter price api, jupiter onlyDirectRoutes, jupiter routePlan, jupiter vs raydium swap, solana swap price different than preview, effective price swap solana, solana swap transaction programs, solana swap fee too high, raydium amm v4, raydium clmm tick spacing, raydium clmm fee tier, raydium price out of bounds, raydium add liquidity to existing position, raydium clmm rebalance cost, raydium clmm position nft, raydium farm staking, raydium pool reserves api, raydium clmm position value less than deposited, orca whirlpool fee tier, orca whirlpool position nft, orca whirlpool tick to price, orca whirlpool deposit ratio, orca whirlpool apr calculation, orca close position, orca whirlpool oracle, orca unclaimed fees, meteora dlmm bin step, meteora dlmm spot curve bid ask, meteora dlmm vs orca whirlpool, meteora dlmm rebalance, meteora dlmm claim fees, meteora dlmm single token deposit, meteora dlmm impermanent loss, meteora damm vs dlmm, price impact formula, impermanent loss formula, concentrated liquidity impermanent loss, lp fees vs impermanent loss, solana add liquidity ratio, lp token vs position nft, who gets swap fee solana dex, solana dex tvl, liquidity depth vs market cap, solana round trip swap loss, token supply in liquidity pool, stable swap pool solana, order book dex solana, narrow clmm range fees, wash trading solana, jito tip accounts, jito tip floor api, jito bundle auction, jito bundle status, how much jito tip, jito shredstream, sandwich vs backrun, jito block engine endpoint, solana local fee market, solana failed transaction fee, solana priority fee how much, solscan fee breakdown, getRecentPrioritizationFees, solana priority fee spikes nft mint, solana fee payer, solana lst deposit activation epoch, jitosol fee, jitosol mev yield, buy jitosol dex or stake pool, jitoSOL kamino collateral, marinade instant unstake fee, what is bsol, sanctum inf price, sanctum swap inf to jitosol, jitosol mint address, lst looping solana, jitosol balance not increasing, lst exchange rate onchain, lst validator commission, phoenix order book solana, jupiter limit order vs orderbook, lifinity solana, solana mint address vs pool address, raydium pool official check, solana dex pool vault, solana simulate swap logs, 0x1771 solana, solana swap account not found, jupiter program id, sell large solana position, decode solana swap transaction, solana price difference between pools, new solana token sol pair, anyone can create pool for my token, pump.fun bonding curve formula, letsbonk, raydium launchlab, moonshot launchpad, pumpswap pool address, pump.fun migration slot, bonding curve progress, pump.fun dev buy, letsbonk fees, pump.fun price jump migration, pump.fun curve not complete, meteora dbc, pump.fun total supply 1 billion, solana token trading without pool, sell back to pump.fun curve, solana first slot buyers, solana wallet funder trace, jito bundle launch buy, fresh wallet solana, insider wallet solana, identical priority fee wallets, bundle supply remaining, deployer funded first buyers, did sniper sell, same slot buy sell solana, hundreds of holders few owners, solana sniper cost launch, deployer vs dev wallet, exchange hot wallet funded buyers, deployer previous tokens, token-2022 extensions rpc, token-2022 transfer hook, token-2022 transfer fee config, token-2022 mint close authority, token-2022 metadata pointer, token-2022 confidential transfer, token-2022 checklist, spl token vs token-2022, token-2022 transfer fee less received, token-2022 immutable owner, metaplex metadata pda, token-2022 transfer hook upgradeable, token-2022 withheld transfer fee, mint authority wallet or pda, token-2022 required memo, simulate sell solana token, soft rug solana, verify LP burned solana, fake solana token same ticker, wash trading solana memecoin, huge volume tiny pool solana, solana rug pull checklist, rugcheck good score still rug, small sell works large sell fails, LP locked solana meaning, dexscreener liquidity both sides, CTO token solana, fake burned liquidity, token dump after migration, failed sell honeypot or slippage, top holder is liquidity pool, top ten holder percentage solana, sybil cluster solana, dust accounts holder count, exchange vault holder list, holder count rising price falling, insider share before migration, solana holder list account types, locked tokens circulating supply, will top holder sell, pumpswap liquidity owner, identify solana pool program, multiple pools same token different price, find pool creation transaction solana, LP mint authority solana, migrated pool thin first hour, locked liquidity unlock, launchpad quote mint, pump.fun unsold tokens, launchpad price different from dexscreener, gmgn bundled tag, photon dev holding, bubblemaps cluster meaning, dexscreener boost meaning, dexscreener makers meaning, rugcheck lp burned, moonshot curve progress, solana token creation transaction, solana token social links on-chain, getTokenLargestAccounts, random token in phantom wallet, liquidity pull in progress, coordinated dump solana, influencer call memecoin, pump.fun creator fee after migration, pumpswap fee who gets, verify dev burned tokens, metaplex verified creator, goplus solana token security, renounced vs revoked token authority, funding rate formula, positive funding rate who pays, funding rate cap, mark price vs index price, crypto futures basis, contango vs backwardation crypto, open interest crypto, binance long short ratio, isolated vs cross margin, leverage liquidation distance, maintenance margin futures, liquidation price formula, bankruptcy price futures, futures insurance fund, adl indicator 5 bars, binance auto add margin futures, binance margin ratio formula, one-way mode vs hedge mode, binance multi-assets mode, realized vs unrealized pnl futures, futures entry price changed, futures liquidation fee, stop loss vs liquidation, trailing stop futures, post only meaning, reduce only order rejected, binance stop order not triggering, futures price limit, index price difference exchanges, hyperliquid funding rate, hyperliquid cross margin, hyperliquid HLP, hyperliquid liquidation, hyperliquid on-chain order book, drift vamm, dydx v4 funding rate, gmx borrowing fee, okx contract size, coin-margined vs usdt-margined, funding rate arbitrage, crypto points program, sybil detection crypto, sybil same funding source, fresh wallet exchange withdrawal sybil, bridge volume farming airdrop, airdrop tvl farming loop, testnet airdrop, wallet age airdrop, airdrop claim deadline, merkle airdrop, airdrop not eligible even though listed, crypto airdrop tax, verify airdrop claim site, airdrop hardware wallet, airdrop claim no gas, airdrop claim front-run, airdrop vesting cliff, fdv vs market cap, binance launchpool how it works, retroactive airdrop vs points, airdrop snapshot block, airdrop sybil appeal, galxe airdrop worth it, airdrop referral farming, hyperliquid hype airdrop, dydx v4 trading rewards, restaking points on points, proof of personhood crypto, wash trading detection crypto, multiple wallets airdrop allowed, usdc depeg 2023, usdt below $1, usde depeg, usde mint redeem, pyusd backing, pyusd solana token-2022, fdusd backing, usdc vs usdt, dai psm, dai depeg risk, ust luna collapse, types of stablecoins, stablecoin peg arbitrage, stablecoin attestation vs audit, what backs usdt, usdc reserves, circle freeze usdc, tether freeze usdt, usdt trc20 vs erc20, usdc decimals 6, eip-3009, usdc permit, usdt permit, usdt0, usds vs dai, aave gho, crvusd llamma, busd what happened, stablecoin depeg defi bad debt, stablecoin issuer bankruptcy, getTokenAccountsByDelegate, solana getSupply, solana getVoteAccounts, solana getClusterNodes, solana getEpochSchedule, solana getInflationRate, solana getInflationReward, solana getBlockProduction, solana getBlocks, solana getBlock maxSupportedTransactionVersion, solana getBlock rewards, solana getBlockCommitment, getSignatureStatuses null, solana getFeeForMessage, isBlockhashValid, solana getGenesisHash, solana getHealth ok, solana getFirstAvailableBlock, solana getSlotLeaders, solana getTransactionCount, solana getTransaction jsonParsed token balances, solana minContextSlot, solana unitsConsumed, getRecentBlockhash deprecated, api.mainnet-beta.solana.com rate limit, solana logsSubscribe mentions, solana accountSubscribe, solana signatureSubscribe never fires, solana slotSubscribe, solana blockSubscribe disabled, solana websocket disconnect idle, solana kit createSolanaRpc, solana legacy transaction vs versioned, setComputeUnitPrice microLamports, solana default compute unit limit 200000, solana TooManyAccountLocks, solana transaction size 1232 bytes, solana fee payer first signer, solana partialSign multi signer, solana address lookup table create, solana lookup table deactivate, solana v0 transaction max accounts, MessageV0 account keys order, solana transaction too large lookup table, SystemProgram createAccount vs transfer, solana createAccountWithSeed, solana SystemProgram assign allocate, close solana system account, solana transaction failed to sanitize, VersionedTransaction base64, solana findProgramAddress bump, solana invoke_signed bump seed, solana pda seed length 32 bytes, solana invoke_signed, anchor init insufficient lamports rent, anchor init_if_needed reinitialization attack, anchor realloc account, anchor close constraint lamports, anchor events logs, anchor 0.30 idl format, solana program close, solana program extend, solana-test-validator clone, litesvm solana testing, anchor test port 8899 in use, solana Clock sysvar, solana rent minimum_balance program, solana access violation, solana elf error invalid elf header, cargo build-sbf vs build-bpf, anchor solana cli version mismatch, solana stack offset of 4096 exceeded, BorshIoError solana, solana token account owner token program, token-2022 jsonParsed fails, solana getAccountInfo dataSlice, getSignaturesForAddress program address, helius enhanced transactions api, helius webhook setup, helius das getAssetsByGroup, solscan inner instructions, solana rpc provider das api, solana commitment parameter rpc, solana getTokenAccountBalance, token-2022 extensions jsonParsed, metaplex core fetchAsset, solana getTransaction meta.err, solana account exists check, solana rootSubscribe finalized slots, solana decode raw transaction, solana block height expired, solana retry transaction double spend, solana poll transaction status, solana parallel transactions, anchor typescript client idl, anchor idl fetch, agave validator version mainnet, solana fee payer rent exempt, solana system program custom error, getAccountInfo data tuple, spl-token create-token transfer-fee, token-2022 transfer fee formula, spl-token set-transfer-fee, token-2022 interest-bearing, token-2022 scaled UI amount, token-2022 scaled ui vs interest bearing, token-2022 token group, token-2022 pausable extension, token-2022 permissioned burn, token-2022 cpi guard, token-2022 embedded metadata, token-2022 default account state update, token-2022 transfer hook extra account meta list, token-2022 transfer hook called twice, token-2022 confidential transfer setup, token-2022 confidential transfer fee, token-2022 confidential mint burn, token-2022 required memo, token-2022 token account rent, token-2022 invalid extension combination, spl-token createMint token-2022, spl-token display extensions, token-2022 reallocate instruction, token-2022 close mint, spl-token create-multisig, token-2022 non-transferable, token-2022 permanent delegate remove, token-2022 immutable owner, token-2022 extension compatibility, wallet not showing token-2022, spl-token create-account --owner, spl-token multisig mint authority, spl-token create-multisig, fixed supply spl token, spl token account rent, spl mint account rent, getTokenSupply solana, spl-token approve delegate, revoke token delegate still transferring, spl token account frozen, spl token max supply u64, spl token decimals pricing, make spl token metadata immutable, metaplex metadata account rent, metaplex verified creator, change spl token name after listing, spl token delegate burn, close spl token mint zero supply, spl-token authorize authority types, umi create spl token metadata, core candy machine vs candy machine v3, candy machine guards, sugar cli candy machine, candy machine withdraw rent, metaplex core plugins, metaplex core freeze delegate vs permanent freeze, metaplex core attributes plugin, metaplex core collection verification, bubblegum tree cost sol, bubblegum v2 createTree, bubblegum v2 mintV2, cnft proof getAssetProof, bubblegum tree full, token metadata vs metaplex core, metaplex core collection royalties plugin, metaplex umi missing rpc, metaplex core burn asset, metaplex collection details size, metaplex core nft not showing das, cnft index, solana merge-stake, solana split-stake, reactivate solana stake account, solana minimum stake 1 sol, solana stake warmup, solana stake-authorize, solana stake-set-lockup, solana stake-account delegated validator, solana vote account rent, solana validator commission change epoch, solana vote credits, solana delinquent validator stake, solana 0 commission validator, solana find stake accounts, solana stake activating vs active, solana staking rewards claim, solana vote account withdraw authority, solana stake lockup custodian powers, solana split active stake fails, new solana validator first epoch rewards, kamino lend liquidation threshold, kamino ktoken exchange rate, kamino multiply fees, solana flash loan, marginfi liquidation, marginfi account creation cost, pyth pull oracle solana, switchboard on demand solana, sanctum create lst, jito restaking slashing, metamask error 4001, wallet error 4100, wallet error 4200, provider error 4900, provider error 4901, error 4902 unrecognized chain, metaMask -32603, json-rpc -32700 parse error, rpc error -32000, rpc error -32005, window.ethereum undefined, eth_accounts empty array, chainchanged event, metamask ledger app closed, metamask already processing, ethers v6 missing revert data, ethers v6 CALL_EXCEPTION reason, ethers UNPREDICTABLE_GAS_LIMIT, ethers INSUFFICIENT_FUNDS, ethers REPLACEMENT_UNDERPRICED, ethers NONCE_EXPIRED, ethers TRANSACTION_REPLACED, ethers TIMEOUT, ethers BAD_DATA, ethers NUMERIC_FAULT overflow, viem insufficient funds for gas, viem ChainMismatchError, viem ContractFunctionExecutionError, viem waitForTransactionReceipt timeout, wagmi ConnectorNotConnectedError, wagmi ssr disconnected, hardhat network hardhat is not defined, hardhat nonce has already been used, hardhat fork block not found, foundry fork url missing, cast send gas required exceeds allowance, foundry EvmError Revert, etherscan already verified contract, UniswapV2 INSUFFICIENT_LIQUIDITY, UniswapV2 K error fee on transfer, TransferHelper TRANSFER_FROM_FAILED, UniswapV2 LOCKED, Uniswap V3 STF, Uniswap V3 SPL, Uniswap Universal Router too little received, Uniswap V3 AS error, Uniswap V3 tick out of bounds, Uniswap V3 price limit exceeded, Uniswap v4 CurrencyNotSettled, Uniswap v4 ManagerLocked, Uniswap v4 HookCallFailed, Aave V3 health factor lower than liquidation threshold, Aave V3 COLLATERAL_CANNOT_COVER_NEW_BORROW, Aave V3 BORROW_CAP_EXCEEDED, Aave V3 RESERVE_INACTIVE, Aave V3 isolation mode, Aave V3 INVALID_FLASHLOAN_EXECUTOR_RETURN, Aave V3 NO_DEBT_OF_SELECTED_TYPE, Compound v3 TOO_MUCH_REPAY, Compound v3 INSUFFICIENT_SUPPLY, Compound v3 TRANSFER_NOT_ALLOWED, Compound v3 NOT_TOUCHED, ReentrancyGuard reentrant call, Ownable caller is not the owner, AccessControl account is missing role, ERC20 transfer amount exceeds balance, ERC721 invalid token ID, ERC1155 insufficient balance for transfer, SafeERC20 low-level call failed, ECDSA invalid signature, SafeCast value doesn't fit, Math.mulDiv overflow, Initializable contract already initialized, UUPSUnauthorizedCallContext, TransparentUpgradeableProxy admin cannot fallback, Merkle proof invalid whitelist, Solidity panic codes, contract code size 24576 limit, solidity stack too deep, solidity data location must be memory or calldata, ERC-4337 AA10, ERC-4337 AA13 AA14, ERC-4337 AA22, ERC-4337 AA23, ERC-4337 AA24, ERC-4337 AA25, ERC-4337 AA31, ERC-4337 AA33, ERC-4337 AA40, ERC-4337 AA51, ERC-4337 AA94, MEV-Boost, proposer-builder separation, mev-boost blind block header, mev-boost builder payment, Flashbots Protect RPC, MEV Blocker RPC, MEV-Share, L2 MEV, JIT liquidity MEV, binance -1013, binance -1102, binance -1121 invalid symbol, binance -1015, binance -1111, binance -2013, binance -2010, binance -2021, binance -1103, binance -1003, binance -1130, binance -1018, OKX 50102, OKX 50101, OKX 50113, OKX 50110, OKX 50120, OKX 51008, OKX 51020, OKX 51400, OKX 51001, OKX 51010, Bybit 10001, Bybit 10002, Bybit 10003, Bybit 10006, Bybit 10005, Bybit 110001, Bybit 110007, Bybit 110017, Bybit 110043, Bybit 110020, Upbit JWT, Upbit remaining_volume, Upbit invalid_parameter, Upbit rate limit 429, Bithumb API v2, Kraken EAPI Invalid signature, Kraken EOrder Insufficient funds, Kraken EQuery Unknown asset pair, MoonPay fees, MoonPay failed transaction, Ramp Network KYC, Transak bank transfer fee, Banxa on-ramp, Onramper aggregator, Coinbase Onramp USDC Base, debit card declined buying crypto, SEPA transfer crypto exchange time, ACH reversal crypto exchange, Wise crypto exchange reference, crypto debit card settlement, crypto card declined, RedotPay card KYC, Bybit card available balance, Nexo card credit mode, BitPay invoice paid vs confirmed, Coinbase Commerce webhook, BTCPay Server, Solana Pay transfer request, Solana Pay verification, Lightning invoice settled vs accepted, USDC merchant invoice, crypto payment chargeback, Bitcoin difficulty adjustment, Bitcoin halving 2028, PPS vs FPPS vs PPLNS, hashprice, solo bitcoin mining, ASIC firmware, mining electricity cost calculation, Antminer noise dB, Stratum V2 vs V1, mining pool minimum payout, Bitcoin block reward, home bitcoin mining profitable, miner rejected shares, USB miner worth it, mining pool luck, bitcoin full node requirements, Bitcoin pruned node limitations, Bitcoin initial block download time, bitcoin node tor, Bitcoin Knots vs Core, Ethereum validator client pairing, Ethereum checkpoint sync, Ethereum validator uptime, distributed validator technology, Ethereum archive node disk size, Ethereum validator RPC security, Ethereum client diversity, Solana validator hardware, Solana validator identity, Agave Solana validator, Jito-Solana, Solana RPC node requirements, Solana validator snapshot, Solana validator downtime rewards, validator server hardening, Coinbase Advanced Trade INSUFFICIENT_FUND, Korea crypto tax 2029, Korea crypto tax deduction, Korea crypto tax rate 22 percent, Korea crypto other income, Korea crypto cost basis, Korea crypto deemed acquisition cost, Korea crypto 50 percent deemed cost, Korea crypto loss carryforward, Korea crypto tax filing deadline, Korea nonresident crypto withholding, Korea coin to coin swap tax, Korea exchange transaction reporting NTS, Upbit statement download, Bithumb statement download, Korea staking reward tax, Korea airdrop tax, Korea crypto mining tax, Korea DeFi tax, Korea crypto futures tax, Korea overseas crypto exchange reporting, Korea hard fork coin tax, Korea crypto gift tax, Korea crypto inheritance, Korea corporate crypto tax, Korea crypto exchange fee VAT, Form 1099-DA, 1099-DA basis blank, Form 8949 crypto, wash sale rule crypto, FBAR crypto exchange, Form 8938 crypto, Rev. Rul. 2023-14, Rev. Rul. 2019-24, US hard fork tax, NFT tax 28 percent, US crypto swap taxable, crypto wallet transfer taxable, US crypto mining tax, US DeFi tax, Section 1256 crypto futures, specific identification crypto US, donate crypto tax deduction, Form 709 crypto, crypto theft loss deduction US, crypto estimated tax penalty, crypto IRA prohibited transactions, New York crypto tax, UK crypto CGT, UK 30 day bed and breakfast rule crypto, HMRC crypto pooling, Japan crypto tax, Germany crypto tax, Australia crypto tax, Canada crypto tax, Portugal crypto tax, France crypto tax, DAC8, OECD CARF, Singapore crypto tax, UAE crypto tax, Koinly vs CoinTracker, import wallet CSV crypto tax, CoinLedger import exchange, Awaken Tax DeFi, TurboTax 1099-DA import, crypto tax tool false gains, wSOL taxable, crypto bridge tax, gas fee cost basis crypto, failed transaction gas tax, LP deposit taxable, LP rewards tax, crypto lending interest tax, crypto liquidation tax loss, airdrop cost basis, spam token airdrop tax, rug pull tax loss, portfolio tracker wrong PnL, crypto cost basis methods, crypto tax CSV format, MetaMask export transaction history, Solana export CSV, Ledger Live export CSV, reconcile crypto tax report, token migration tax, stETH tax, staking reward cost basis, NFT mint fee cost basis, NFT sale tax, crypto dust tax reporting, P2P crypto trade tax record, lost crypto wallet tax loss, realized vs unrealized crypto, year-end crypto snapshot, crypto tax record retention, nonresident alien crypto tax, UK staking rewards tax, Japan crypto tax reform 2028, crypto tax tool API key safe, Hong Kong crypto tax, crypto mica casp authorisation scope, crypto mica casp application documents, crypto mica casp passporting notification, crypto mica grandfathering transitional period, crypto mica white paper notification, crypto mica white paper content requirements, crypto mica marketing communications rules, crypto mica stablecoin emt authorisation, crypto mica asset referenced token art, crypto mica emt reserve requirements, crypto mica significant emt thresholds, crypto mica interest on stablecoins ban, crypto mica custody segregation assets, crypto mica casp liability custody loss, crypto mica complaints handling deadlines, crypto mica conflicts of interest policy, crypto mica casp capital requirements, crypto mica casp own funds class 1, crypto mica casp liability insurance, crypto mica casp trading platform rules, crypto mica casp order execution best execution, crypto mica casp appropriateness test, crypto mica casp client agreement terms, crypto mica casp record retention five years, crypto mica casp outsourcing requirements, crypto mica casp dora ict overlap, crypto mica reverse solicitation non eu firm, crypto mica third country equivalence, crypto mica nft fungibility exemption, crypto mica fractional nft classification, crypto mica airdrop free distribution rules, crypto mica benchmark administrator rules, crypto mica trading platform own account segregation, crypto mica market abuse prohibitions, crypto mica inside information disclosure, crypto mica market manipulation examples, crypto mica stablecoin fallback measures, crypto mica stablecoin redemption right, crypto mica casp withdraw authorisation conditions, crypto mica supervisors esma eba eiopa, crypto mica casp authorisation 40 working days, crypto mica casp cease service client assets, crypto mica casp staking client assets, crypto mica casp lending client assets, crypto mica art reserve segregation, crypto mica significant art eba supervision, crypto mica casp business continuity plan, crypto mica casp qualifying holdings assessment, crypto mica casp agents tied agents, crypto mica mifid financial instrument boundary, crypto reg travel rule what data exchange, crypto reg eu transfer of funds regulation scope, crypto reg self hosted wallet transfer verification, crypto reg fatf recommendation 16 vasp, crypto reg fatf recommendation 15 licensing, crypto reg ofac sanctioned address screening, crypto reg tornado cash sanctions status, crypto reg korea vasp fiu registration, crypto reg korea user protection act 2024, crypto reg korea real name account rule, crypto reg korea daxa coin review, crypto reg korea coin market reporting fiu, crypto reg korea crypto cross border reporting, crypto reg korea exchange insurance reserve fund, crypto reg us sec crypto asset securities framework, crypto reg us cftc crypto derivatives jurisdiction, crypto reg us genius act stablecoin issuers, crypto reg us bitlicense state license, crypto reg us ny bitlicense capital requirements, crypto reg singapore mas psa licence scope, crypto reg singapore dtsp regime, crypto reg hongkong sfc vatp licence, crypto reg hongkong stablecoin ordinance, crypto reg uae vara virtual asset licence, crypto reg adgm fsra crypto permission, crypto reg uk fca cryptoasset regime, crypto reg uk financial promotion crypto ads, crypto reg japan psa crypto exchange licence, crypto reg japan fiea token securities, crypto reg japan travel rule self hosted, crypto reg switzerland finma vasp licence, crypto reg switzerland dlt act licence, crypto reg australia asic crypto asset rules, crypto reg canada fintrac vasp registration, crypto reg india fiu vasp reporting, crypto reg brazil banxico vasp rules, crypto reg turkey cmb crypto service rules, crypto reg nigeria sec crypto listing rules, crypto reg south africa fsca cryptoasset provider, crypto reg eu aml regulation 2027 crypto casp, crypto reg eu aml authority crypto supervision, crypto reg us bsa msb crypto registration, crypto reg us ofac crypto facilitation liability, crypto reg us qualified custodian crypto, crypto reg us bank crypto custody occ, crypto reg stablecoin issuer licensing global, crypto reg crypto aml risk assessment steps, crypto reg crypto kyt blockchain analytics, crypto reg crypto source of funds request, crypto reg pig butchering victim vasp freeze, crypto forensic funds tracing start, crypto forensic wallet funding source trace, crypto forensic hop analysis exchange deposit, crypto forensic mixer exposure analysis, crypto forensic bridge cross chain trace, crypto forensic address clustering common input, crypto forensic chain analytics vendors, crypto forensic report content police, crypto forensic police report evidence export, crypto forensic exchange freeze request letter, crypto forensic circle usdc freeze request, crypto forensic stablecoin issuer freeze legal, crypto forensic law enforcement mutual legal assistance, crypto forensic civil recovery tracing cost, crypto forensic time zone timestamp correlation, crypto forensic etherscan read internal transactions, crypto forensic solana transaction inner instructions, crypto forensic memo and transfer instruction, crypto forensic crypto drainer approval transaction, crypto forensic address poisoning match lookalike, crypto forensic dusting attack paper trail, crypto forensic tornado cash deposit withdrawal link, crypto forensic p2p bank account fraud trace, crypto forensic romance scam wallet cluster, crypto forensic rugpull liquidity removal trace, crypto forensic honeypot token deployer wallet, crypto forensic private key compromise fund movement, crypto forensic sim swap phone theft crypto trace, crypto forensic otc cash out mule wallet, crypto forensic garantex no kyc exchange trace, crypto forensic bitcoin utxo coinjoin trace, crypto forensic bitcoin address reuse clue, crypto forensic ethereum token transfer logs, crypto forensic erc20 approval logs blockchain, crypto forensic phishing site registrar whois, crypto forensic active drainer c2 infrastructure, crypto forensic seized domain cloudflare abuse, crypto forensic fbi ic3 report crypto, crypto forensic korea police cyber report crypto, crypto forensic chainalysis react submission, crypto forensic preservation letter exchange, crypto forensic testimony expert witness crypto, crypto forensic coin mixing legal risks victim, crypto forensic anonymous crypto stolen unrecoverable, crypto forensic 15 percent recovery scammer, crypto forensic fake recovery platform signs, crypto forensic chain abstraction wallet transactions, crypto forensic cctp bridge attestation trace, crypto forensic flashloan attack transaction trace, crypto forensic reentrancy attack call trace, crypto incident wallet drained first steps, crypto incident same seed other wallets risk, crypto incident move remaining funds fresh wallet, crypto incident create fresh wallet securely, crypto incident export transaction history evidence, crypto incident screenshot evidence chain, crypto incident notify exchange stolen deposit, crypto incident reset passwords 2fa after hack, crypto incident reinstall browser profile malware, crypto incident revoke walletconnect sessions, crypto incident seed phrase leaked what to do, crypto incident hardware wallet reset after phishing, crypto incident fake ledger live app cleanup, crypto incident remove malicious chrome extension, crypto incident clipboard hijacker check, crypto incident sim swap account lockdown, crypto incident email hacked exchange account, crypto incident freeze exchange account during attack, crypto incident reach exchange compliance fraud team, crypto incident police report needed crypto loss, crypto incident wallet exchange insurance claim, crypto incident document theft insurance tax, crypto incident multisig signer compromised, crypto incident safe module guard malicious, crypto incident squads remove compromised signer, crypto incident protocol pause after hack, crypto incident whitehat bounty return funds, crypto incident negotiate with attacker, crypto incident rescue token airdrop scam, crypto incident exchange frozen after theft report, crypto incident stolen usdt tether freeze, crypto incident stolen usdc circle freeze, crypto incident stolen solana sol recovery, crypto incident stolen bitcoin recovery chances, crypto incident permit2 signature drain response, crypto incident eip 7702 sweep response, crypto incident seed screenshot cloud exposed, crypto incident withdrawal whitelist changed, crypto incident 2fa disabled attacker recovery, crypto incident prove theft to tax authority, crypto incident fake support remote access, crypto incident phone stolen wallet app, crypto incident laptop stolen wallet extension, crypto incident seed entered phishing site response, crypto incident signed unknown transaction response, crypto incident defi protocol exploited user response, crypto incident bridge hacked funds paused, crypto incident lending bad debt user response, crypto incident stablecoin depeg exit steps, crypto incident report crypto scam us, crypto tokenomics supply allocation design, crypto tokenomics fdv vs market cap, crypto tokenomics self reported circulating supply risk, crypto tokenomics unlock schedule cliff, crypto tokenomics tge float percentage, crypto tokenomics vesting linear vs cliff, crypto tokenomics team allocation norm, crypto tokenomics investor rounds valuation, crypto tokenomics token price from raise, crypto tokenomics emission inflation schedule, crypto tokenomics staking yield source, crypto tokenomics real yield vs inflation, crypto tokenomics buyback and burn, crypto tokenomics burn from supply, crypto tokenomics ve tokenomics lock, crypto tokenomics points to token conversion, crypto tokenomics x to earn sustainability, crypto tokenomics treasury runway calculation, crypto tokenomics dao treasury diversification, crypto tokenomics fdv mc ratio health, crypto tokenomics liquidity lock percentage, crypto tokenomics liquidity lock duration, crypto tokenomics bootstrap liquidity cost, crypto tokenomics airdrop allocation percentage, crypto tokenomics community treasury allocation, crypto tokenomics token vs equity, crypto tokenomics governance voting power, crypto tokenomics quorum calculation, crypto tokenomics timelock governance, crypto tokenomics delegation voting, crypto tokenomics non transferable reputation, crypto tokenomics soulbound token design, crypto tokenomics dual token model, crypto tokenomics gas token supply, crypto tokenomics validator incentive design, crypto tokenomics inflation decay formula, crypto tokenomics supply impact price formula, crypto tokenomics liquidity mining incentives, crypto tokenomics boost rewards design, crypto tokenomics treasury multisig signers, crypto tokenomics grant program design, crypto tokenomics bug bounty budget, crypto tokenomics burn mechanism accounting, crypto tokenomics reflection fee token, crypto tokenomics rebase token mechanics, crypto tokenomics lockdrop mechanics, crypto tokenomics bonding curve treasury, crypto tokenomics lbp liquidity bootstrapping, crypto tokenomics ico ido ieo difference, crypto tokenomics fair launch mechanics, crypto listing cex application process, crypto listing token listing fees, crypto listing market maker agreement terms, crypto listing market maker spread obligations, crypto listing exchange tier 1 vs tier 2, crypto listing due diligence questions exchange, crypto listing legal opinion token, crypto listing token lockup listing, crypto listing coinmarketcap apply, crypto listing coingecko apply, crypto listing coingecko verification requirements, crypto listing coinmarketcap supply discrepancy, crypto listing cmc circulating supply report, crypto listing token logo missing listings, crypto listing dexscreener wrong price, crypto listing geckoterminal listing, crypto listing birdeye token verification, crypto listing exchange delisting criteria, crypto listing delisting review response, crypto listing announcement timing, crypto listing market cap rank impact, crypto listing liquidity criteria exchange, crypto listing exchange custody token, crypto listing staking integration exchange, crypto listing exchange wallet integration, crypto listing cex api market data, crypto listing trading competition exchange, crypto listing binance launchpool earn, crypto listing token symbol change, crypto listing wrapped token listing, crypto listing contract migration exchange, crypto listing exchange token swap migration, crypto listing airdrop exchange distribution, crypto listing exchange decimals wrong, crypto listing deposit address generation, crypto listing minimum confirmations, crypto listing coinbase asset listing, crypto listing binance listing process, crypto listing upbit listing process, crypto listing bithumb listing process, crypto listing korbit listing process, crypto listing daxa listing review korea, crypto listing japan jvcea listing rules, crypto listing hongkong sfc token eligibility, crypto listing singapore mas retail token, crypto listing dubai vara token listing, crypto listing uk fca token admission, crypto listing us exchange securities listing, crypto listing otc desk liquidity loan, crypto listing market making legal risks, crypto rwa what is tokenized treasury, crypto rwa tbill funds buidl ousg, crypto rwa tokenized money market fund yield, crypto rwa tokenized stocks xstocks, crypto rwa tokenized stock 24h trading, crypto rwa tokenized gold paxg xaut, crypto rwa tokenized real estate fractional, crypto rwa tokenized private credit fund, crypto rwa erc3643 permissioned token, crypto rwa erc1400 security token standard, crypto rwa summary of terms rights, crypto rwa transfer agent role, crypto rwa nav price oracle, crypto rwa redemption in kind vs cash, crypto rwa tokenized bond yield, crypto rwa tokenized etf options, crypto rwa tokenized treasury defi yield, crypto rwa rwa depeg curve, crypto rwa tokenized asset proof of reserve, crypto rwa us reg d 506c token, crypto rwa us reg s tokenized securities, crypto rwa us reg a tokenized security, crypto rwa tokenized security lockup rule 144, crypto rwa security token exchange ats, crypto rwa security token kyc accreditation, crypto rwa tokenized fund transfer restrictions, crypto rwa rwa collateral lending, crypto rwa tokenized commodity market hours, crypto rwa tokenized carbon credit, crypto rwa tokenized invoice factoring, crypto rwa tokenized art fractional, crypto rwa tokenized luxury watch grading, crypto rwa tokenized fine art custody, crypto rwa rwa token legal claim bankruptcy, crypto rwa rwa issuer insolvency, crypto rwa tokenized treasury money market liquidity, crypto rwa tokenized mortgage real estate token, crypto rwa real estate rent payout token, crypto rwa tokenized private equity secondary, crypto rwa tokenized venture fund access, crypto rwa rwa max supply burn issuance, crypto rwa rwa transfer restrictions sanctions, crypto rwa rwa token whitelist kyt, crypto rwa tokenization vs securitization, crypto rwa rwa token loan ltv, crypto rwa tokenized tbill tax reporting, crypto rwa tokenized bond default rights, crypto rwa rwa issuer credit risk, crypto rwa rwa custodian bankruptcy, crypto rwa rwa token redemption queue, crypto nft what is erc721 difference erc1155, crypto nft what is metaplex core, crypto nft metadata storage arweave ipfs, crypto nft royalty enforcement erc2981, crypto nft marketplace fee blur opensea, crypto nft royalties not paid solana, crypto nft mint cost solana metaplex, crypto nft mint cost ethereum, crypto nft lazy minting, crypto nft collection verification opensea, crypto nft reveal delayed mint, crypto nft whitelist mint allowlist, crypto nft bid escrow marketplace, crypto nft offer offchain signature, crypto nft wash trading nft, crypto nft floor price manipulation, crypto nft fractional nft platform, crypto nft nft lending collateral, crypto nft borrow against nft, crypto nft nftfi benddao liquidation, crypto nft nft rental utility, crypto nft nft community membership, crypto nft erc6551 token bound account, crypto nft erc6551 use cases, crypto nft erc4907 rental standard, crypto nft lootbox gaming legality, crypto nft web3 game item ownership, crypto nft onchain game inventory, crypto nft gaming guild scholarship, crypto nft play to earn nft rental, crypto nft erc721a batch mint, crypto nft erc1155 editions, crypto nft seaport signature phishing, crypto nft nft marketplace account hijack, crypto nft nft escrow smart contract risk, crypto nft stolen nft not recoverable, crypto nft stolen nft marketplace blocklist, crypto nft nft copyright license rights, crypto nft pfp ip ownership, crypto nft nft domain ens, crypto nft nft ticketing event, crypto nft dynamic membership nft, crypto nft magic eden launchpad mint, crypto nft tensor listing cancel, crypto nft compressed nft merkle tree cost, crypto nft nft metadata update authority, crypto nft nft dynamic metadata, crypto nft nft oracle update, crypto nft nft burn to claim, crypto nft nft soulbound membership, crypto agent what is x402, crypto agent x402 payment header, crypto agent x402 facilitator verify settle, crypto agent x402 http 402 flow, crypto agent x402 usdc base, crypto agent x402 solana payments, crypto agent x402 merchant server setup, crypto agent x402 replay protection, crypto agent x402 idempotency key, crypto agent x402 pricing per request, crypto agent x402 pricing subscription, crypto agent x402 wallet custody, crypto agent x402 spending limits, crypto agent x402 prompt injection payment, crypto agent ai agent wallet security, crypto agent ai agent private key storage, crypto agent ai agent session keys, crypto agent ai agent multisig approval, crypto agent ai agent human in the loop, crypto agent ai agent audit trail, crypto agent ai agent onchain transaction simulation, crypto agent ai agent gas sponsorship, crypto agent ai agent account abstraction, crypto agent ai agent erc8004 identity, crypto agent ai agent mcp server crypto, crypto agent mcp tool payment, crypto agent virtuals protocol agent token, crypto agent ai agent token launch, crypto agent ai agent meme coin trading bot, crypto agent ai agent solana trading bot, crypto agent ai agent copy trade wallet, crypto agent ai agent bounty task platform, crypto agent ai agent data marketplace, crypto agent ai agent compute payment, crypto agent ai agent payroll payout, crypto agent ai agent defi yield vault, crypto agent ai agent lending risk, crypto agent ai agent swap router risk, crypto agent ai agent mev protection, crypto agent ai agent rug pull detection, crypto agent ai agent smart contract audit agent, crypto agent ai agent scam token detection, crypto agent ai agent phishing detection, crypto agent ai agent kyc agent, crypto agent ai agent compliance reporting, crypto agent ai agent tax accounting, crypto agent ai agent dca bot, crypto agent ai agent rebalancing, crypto agent ai agent reputation staking, crypto agent ai agent escrow agent, crypto depin what is depin, crypto depin solana depin, crypto depin helio hotspot, crypto depin wireless network coverage, crypto depin hivemapper mapping, crypto depin hivemapper driving rewards, crypto depin render network gpu, crypto depin io net gpu mining, crypto depin akash compute, crypto depin filecoin storage, crypto depin arweave storage, crypto depin storj storage, crypto depin deploy physical node, crypto depin node uptime rewards, crypto depin energy consumption, crypto depin solana rpc node, crypto depin grass bandwidth mining, crypto depin bandwidth sharing safe, crypto depin weather sensor, crypto depin air quality sensor, crypto depin depin hardware warranty, crypto depin hotspot earnings tax, crypto depin depin token inflation, crypto depin depin equipment payback, crypto depin depin roi, crypto depin depin proof of physical work, crypto depin depin oracle, crypto depin depin geolocation proof, crypto depin depin sybil, crypto depin depin ip address privacy, crypto depin depin node operator security, crypto depin depin validator vs miner, crypto depin depin 5g, crypto depin depin ev charging, crypto depin depin solar, crypto depin depin iot, crypto depin depin mobility, crypto depin depin vpn, crypto depin depin cdn, crypto depin depin ai inference, crypto depin depin data labeling, crypto depin depin robotics, crypto depin depin space, crypto depin depin drone, crypto depin depin mesh network, crypto depin depin routing, crypto depin depin storage sharding, crypto depin depin qos, crypto depin depin sla, crypto depin depin asset tokenization",
  lede: "Four thousand three hundred thirty questions that come up often enough to be worth a page of their own: the cron line that fires 288 times a day instead of 24, the 401 that a client refreshes and the 403 it should not, the key JSON.stringify silently dropped, the curl command that turned a read into a POST, the regex that matched the whole line where a tag was meant, the ID that changes after JSON.parse, the token amount that loses its last digits, the JWT whose exp was written in milliseconds or in local time, the cron line whose day fields are ORed and fires 627 times instead of 15, the OPTIONS preflight that comes back 404, the %20 that arrives as a plus, the Base64 padding that breaks a token in a URL, the millisecond value sent to a seconds field, the UUID built from Math.random(), the mint authority and the freeze authority that can be read with no wallet, the priority fee charged on a limit rather than on the compute used, the transfer fee that taxes every swap, the forty wallets that are really one buyer, the 429 whose Retry-After is a date, the 502 that duplicated a POST, the Excel CSV that needs three bytes at the front, the caret that behaves like a tilde until 0.0.z, the Solana batch that spends one unit instead of a hundred, who keeps the priority fee after SIMD-0096, why a Base58 address carries no checksum, why a token account now costs 754,475 lamports, how one SetAuthority signature hands over a token account, how to run a Solana MCP server from one Deno URL, why a v0 transaction needs an address lookup table, how long a blockhash lives, which commitment to poll, how an associated token account is derived, why a Token-2022 balance will not swap, when to pay a Jito tip instead of a priority fee, why a simulation disagrees with the chain, why getProgramAccounts returns half a gigabyte, why alg:none verifies, why a six-field cron line misfires, why a LEFT JOIN loses rows, why one comma breaks a CSV, why btoa throws on Korean text, why a random primary key slows inserts and why a 304 has no body. The last fifteen carry the other half of those habits: the confirmed transaction whose getTransaction is null or -32015, the instruction index inside InstructionError, the two token programs a wallet's accounts are split across, the nonce advance that has to be instruction zero, the 100-key ceiling on getMultipleAccounts, the lamports a mint holds that are not its supply, decimals against uiAmountString, the date-only string that parses as UTC, COUNT(column) against COUNT(*), unquoted variables that split and glob, the hashes a rebase rewrites, sort() without a comparator, await inside forEach, toFixed on 1.005, and the lastIndex a /g regex keeps between calls. The last twenty take it to eighty: a mint's supply at byte 36 and decimals at byte 44, paging getSignaturesForAddress with before rather than until, the 699 bytes base64+zstd saves on an 866-byte mint and the 17 it costs on a 36-byte one, the loaded-address half of a v0 message where index 44 is the 18th readonly key from a lookup table, the twelve bytes of a System transfer and the 10,035-lamport fee that made the balance change larger than them, a memo against the 1,232-byte packet where 1,028 bytes fit and 342 Korean characters do, getSlot 21,992,036 ahead of getBlockHeight, getBlockTime's -32007 for a skipped slot against its null for an old one, the account-type byte at 165 that makes a Token-2022 account 187 bytes, getEpochInfo's slotIndex inside 432,000, the integer keys Object.keys puts first and the 2^32 − 1 that is not one of them, Promise.all rejecting in 21 ms while its other promises ran to 100, structuredClone against a JSON round trip across twelve values, a defaultdict read that inserts and a fromkeys that shares one list, NULL sorting first in SQLite and last in PostgreSQL, LIMIT without ORDER BY returning a different row after a delete, 301 and 302 turning a POST into a GET where 307 and 308 replay it, a chunked response that sends 3 bytes then 2 with no Content-Length, the commit a detached HEAD leaves on no branch, and the eleven failures set -e ignores. The last twenty take it to one hundred: the four ComputeBudget tags, the 5,000 lamports every signature costs, the three header bytes, the 165 bytes of a token account, TransferChecked against Transfer, the eight-byte Anchor discriminator, a 432,000-entry leader schedule, a fee sample that is mostly zero, version 1 transactions and the failures inside one block; then readFile against a stream, fetch without a timeout, a Python default that is shared, [ against [[, curl's -s -S and -f, revert against reset --soft, a JOIN that triples a SUM, a microtask chain that delays a timer, a regex that doubles its work every two characters, and UNION against UNION ALL. Each answer opens with the short version, then shows the code or the numbers behind it, then hands you the free tool that does it on your machine. The ten added on 12 December close the file-system and signal gaps the first hundred left: EISDIR arriving with no path in the error at all, EACCES hiding whether a file exists behind a directory that cannot be traversed, the SIGQUIT a bash background job quietly ignores, the 137 that GNU timeout answers instead of 124 when it had to use KILL, the 131,072-byte ceiling on one argument, 206 against 416 with the Content-Range each one owes the client, at(-1) against [-1], the new hash a cherry-pick necessarily gets, the NULL that empties a NOT IN, and the execute bit a directory needs before any path inside it opens. The ten added later on 12 December read the runtimes' own defaults: a __proto__ key that JSON.parse keeps as data and a merge copies onto Object.prototype, an uninitialised Buffer that is a slice of a shared 8 KB slab, a path.join that appends where path.resolve restarts, a pipeline's while loop running in a subshell, the three git reset modes with the reflog that brings the commit back, a WAL checkpoint a reader blocks at busy=1, a dict that may not change size while it is walked, a symlink target read from the link's own directory, HAVING after the grouping WHERE never saw, and json.dumps escaping five Korean characters into thirty bytes. The ten added on 12 December read what a runtime does when you trust it: an <code>Object.freeze</code> one plane deep, a <code>require()</code> that hands back the module it read at startup, a slice of a list of lists that still shares its rows, an empty bash array under <code>set -u</code> that fails on <code>${arr[0]}</code> and not on <code>\"${arr[@]}\"</code>, a <code>git stash</code> that leaves untracked files where they were, a <code>UNIQUE</code> column that accepts any number of NULLs, curl's one-second wait for a <code>100 Continue</code>, a hard link that outlives the name deleted beside it, a <code>write()</code> that says false while nothing is lost, and an int that is one object at 256 and two at 257. The ten added on 20 December 2026 answer the errors that show up in a wallet rather than in a file: a Solana keypair JSON that is 64 bytes because the 32-byte seed has its public key appended, wrapped SOL and the SyncNative instruction that sets its amount, AccountLoadedTwice when a version-0 lookup table repeats a static key, the rent-exempt minimum that decides how much of a SOL balance can leave a wallet, a token Phantom calls Unknown because its Metaplex metadata is missing or broken, a Phantom transaction dropped before its blockhash expired, USDT sent over the wrong network, an exchange deposit that arrived without its memo or tag, MetaMask's nonce too low and replacement transaction underpriced, and the 4-bit checksum hidden in the last word of a 12-word BIP-39 phrase. The thirty added later on 20 December 2026 move to the desktop and the browser: the Korean IME's 한/영 switch and the full-width letters like ｗａｋｅ that a stray shortcut turns on, a stuck Ctrl key and Sticky Keys, ERR_CONNECTION_TIMED_OUT, ERR_SSL_PROTOCOL_ERROR, DNS_PROBE_FINISHED_NXDOMAIN, STATUS_ACCESS_VIOLATION, Aw Snap, Your connection is not private, ERR_CACHE_MISS, ERR_TOO_MANY_REDIRECTS, WebGL not supported, a blocked microphone or camera, a failed Chrome download, a corrupted extension and the localStorage QuotaExceededError, then the Windows errors people search every week: 0x80070005, 0x80070002, 0x800f0922, SFC and DISM, the FAT32 4 GB file limit, a file held open by another program, 0xc000007b, 0xc0000142, SmartScreen's Windows protected your PC, the User Profile Service sign-in failure, printer error 0x0000011b, network folder 0x800704cf and a write-protected disk. The thirty added last on 20 December 2026 answer the crypto errors that show up in a wallet, an exchange or a DEX: a Solana account that does not exist yet, a Phantom balance that will not update, a Phantom popup that never opens, a token hidden as spam, “No quotes available” on a swap, a token that cannot be sent or sold, Ledger's blind signing and TransportError, unstaked SOL still deactivating, the official USDC and USDT mint addresses, a failed airdrop claim, a transaction not yet on Solscan, the closed devnet faucet's HTTP 410, WalletConnect's five-minute QR and seven-day session, and a seed phrase that restores a different address; then MetaMask's execution reverted, gas estimation failed, insufficient funds for gas, unrecognized chain ID and a token that is not showing; Uniswap's EXPIRED deadline, PancakeSwap's INSUFFICIENT_OUTPUT_AMOUNT, an out-of-gas transaction, Binance's paused networks, an exchange's minimum deposit, a pending Coinbase withdrawal, a stuck Bitcoin transaction with RBF and CPFP, Tron's OUT_OF_ENERGY, Arbitrum's seven-day challenge period and crypto sent to the wrong address. The fifty added later on 20 December 2026 cover priority fees and compute units, Jito bundles, pump.fun and Raydium, Solflare, SPL token burns, wrapped SOL, Anchor discriminators, associated token accounts, lookup tables, versioned transactions, compressed NFTs, freeze authority warnings, lagging RPC nodes, memos, stake pools and Jupiter limit orders; Base and Polygon POL, Optimism withdrawals, native USDC against USDC.e, approvals, hardware wallet settings, OKX, Bybit, Upbit and Bithumb, TON comments, Sui gas objects, Aptos sequence numbers and Tron bandwidth; then Avalanche chains, Cosmos IBC, Permit2, Aave health factor, ENS resolvers, Ledger Live, Trezor passphrases, MetaMask nonces, ERC-20 allowances, Solidity panic 0x11, WETH, stablecoin depegs, dusting tokens, fake airdrops and seed-phrase phishing. The fifty added after that, taking the cluster to three hundred, cover Raydium CLMM ranges and Orca Whirlpool tick arrays, Kamino vault withdrawals, MarginFi health, Jito and Marinade delayed unstake, Pyth stale prices, Metaplex Core freezes, Tensor bid pools, Magic Eden listings, Token-2022 permanent delegates and soulbound extensions, getProgramAccounts restrictions, WebSocket drops, durable nonces, Phantom and Ledger USB HID, Backpack sessions, Jupiter DCA and Perps, pump.fun comments; then Wormhole, LayerZero, Stargate and Across bridges, Binance P2P and ADL, OKX margin, Bybit copy trading, KuCoin, Gate.io, Coinbase, Kraken, Upbit and Bithumb rules, MetaMask Snaps, Rabby simulation, Safe threshold and nonce, EIP-1559 base fee, EIP-712 domains, Ethereum validator exits, Lido, EigenLayer, Pendle, Hyperliquid, TON Jettons, Ordinals dust and RBF, setApprovalForAll drainers and exchange API key whitelists. The fifty added last on 20 December 2026, taking the cluster to three hundred and fifty, cover Drift perp margin and liquidation, Sanctum Infinity swaps, Squads thresholds, Solana Blinks and Actions, the Helius DAS asset lookup, QuickNode rate limits, Anchor IDL accounts, SPL Governance vote weight, BONKbot slippage and Trojan MEV Protect; then Photon priority fees, BullX limit orders, DexScreener token info, RugCheck top holders, the sol-incinerator burn scam, Jupiter rent, a frozen Phantom extension, Solflare staking rewards, the Ledger Solana app update and pump.fun dev-sold warning; then GMX V2 execution fees, dYdX v4 deposits, Ethena USDe cooldown, the Sky USDS upgrade, Curve 3pool imbalance, 1inch Fusion expiry, CoW Swap pending orders, Polymarket USDC.e, zkSync Era, Starknet account deployment, Scroll, Linea and Blast claims, Circle CCTP from Solana to Base; then Coinbase smart-wallet passkeys, Trust Wallet BNB Beacon migration, Exodus Bitcoin fees, Bitget risk control, MEXC assessment zone, HTX KYC limits, Korbit and Coinone KRW rules, EIP-7702 delegation sweeps, FIFO cost basis, Koinly sync gaps, tampered hardware-wallet seeds, clipboard hijackers, and the Discord and Telegram verification scams. The fifty added last on 20 December 2026, taking the cluster to four hundred, cover Solana Mobile's Seed Vault, Phantom's in-app browser, Solflare burner wallets, Backpack Mad Lads staking, Meteora DLMM and Dynamic Vault, Phoenix's CLOB, Zeta margin, Parcl's LP lock, Tensor compressed NFTs, pump.fun King of the Hill, Raydium CPMM pool creation, dropped Jito bundles, Blinks on X, token metadata update authority, SNS and AllDomains .sol renewal, the devnet airdrop limit, keypair permissions and frozen USDC accounts; then Bitcoin Taproot deposits and Lightning force closes, Electrum and Sparrow, EIP-4844 blob fees, Arbitrum Stylus, Base smart-wallet gas, Morpho, Compound v3, Yearn v3, wstETH, Rocket Pool, Frax sfrxETH, Wormhole NTT and deBridge DLN; and finally Jumper and THORChain, CCIP, Binance Earn, OKX Web3, Bybit UTA, Kraken's API nonce, Gemini holds, Crypto.com memo, MetaMask bridging, Phantom multichain gas, Revoke.cash, address poisoning, malicious extensions and SIM swaps. The fifty added last on 20 December 2026, taking the cluster to four hundred and fifty, cover Orca Whirlpool rewards, Raydium OpenBook markets, Kamino Lend liquidity, Drift subaccounts, MarginFi withdrawal health, Sanctum LST discounts, Magic Eden escrow, Tensor collection bids, Ledger 0x6985 and Sign in with Solana; then stake rent, Mobile Wallet Adapter, lookup table close, token-program ownership, CLI genesis hashes, Anchor deploy IDs, Token Metadata updates, Helius webhooks, priority fee estimates and a closed validator; and finally Bitcoin relay fees, unconfirmed UTXOs, Bitcoin Core wallets, the 546-sat dust limit, USDT zero approvals, Uniswap STF and liquidity, fee-on-transfer tokens, ERC-4337 AA21, nonce too high, Etherscan bytecode, Arbitrum retryable tickets and OP Stack deposits, Polygon PoS checkpoints, Bybit, OKX, Upbit, Coinbase, Trezor Bridge and Crypto.com limits, recovery scams, fake Ledger Live and wallet APKs, the Ledger PIN wipe, ENS reverse records, MEV sandwiches, zkSync fees, VPN region blocks and geth keystore passwords. The fifty added last on 20 December 2026, taking the cluster to five hundred, cover Moonshot migration, pump.fun creator fees, Blink domain verification, Jupiter Perps requests, Solflare RPC failures, Jito Restaking cooldowns, Solana Pay QR expiry, OpenBook orders, staking activation and browser RPC CORS; then Jupiter DCA and limit-order cancels, Squads and SPL Governance proposals, DexScreener indexing, Kamino borrow limits, Meteora DLMM slippage, Solflare and Phantom password recovery and stake lockups; then Bitcoin Runes, Ordinals inscriptions and BRC-20 transfers, TON storage fees, Sui staking epochs, opBNB and Base bridge withdrawals, Arbitrum fees, Ethereum slashing and withdrawal credentials, ERC-4626 inflation, Uniswap v4 pools and hooks, EIP-55 checksums, EIP-2612 permits and Cosmos unbonding; then Aptos accounts, the Axelar bridge, Upbit KRW account names, KuCoin and MEXC deposits, Coinbase verification, Kraken limits, HTX whitelists, OKX security holds, pig-butchering and money-mule job scams, fake support, search-ad wallet phishing, tainted USDT freezes and fake staking withdrawal fees. The three hundred added last on 21 December 2026, taking the cluster to eight hundred, cover the practical Solana wallet and token questions — exporting a Phantom private key, switching networks, custom RPCs, revoking a dApp, importing into Solflare, Backpack, Trust Wallet and MetaMask, watch-only wallets, receiving QR codes, exporting history, stuck and resent transactions, 2026 fees, priority fees under congestion, sending SOL to the wrong address or a token account, creating and minting an SPL token, spreading and holders, Token-2022 interest-bearing and default account state, decimals and freeze authority, burning an NFT, Metaplex Core collections; Jupiter slippage, price impact, expired quotes, Ultra, referral fees, limit orders, DCA and Perps fees and borrow fees; Raydium AMM v4, CPMM and CLMM, Orca Whirlpools, Raydium APR, Meteora DLMM dynamic fees, pump.fun creation costs and PumpSwap, Moonshot launches, liquidity locks, Birdeye API keys, copy trading, PnL, MEV protection, selling a token that will not sell, validator choice, staking APY, JitoSOL, mSOL and bSOL, Kamino Multiply, Lend APY and points, the Save (Solend) migration, Drift funding and subaccounts, MarginFi points, Jito Restaking VRTs, Sanctum Infinity, Marinade Native, Squads multisig setup and membership, SPL Governance DAOs, Streamflow vesting, USDC yield, perp fee comparison, bot key safety, BONKbot and Trojan seed-phrase risk, the Jupiter swap API, Helius DAS NFTs, the React wallet adapter, backend signature verification and program deploy costs. The chain, bridge and staking set answers Bitcoin CPFP, batching, PSBT, address types, UTXO consolidation, txid against wtxid, nLockTime and nSequence, Lightning receive, expired invoices, watchtowers, fee estimates, reorgs, 2-of-3 multisig, zero-conf double spends, derivation paths, channel reserves and Taproot key-path against script-path spends; Ethereum EIP-1559 burn, calldata under EIP-7623, access lists, finality and reorgs, 32 ETH deposits, EIP-7251 consolidation, 0x02 credentials, attestation penalties and the inactivity leak, transaction types 0x0 to 0x4, SELFDESTRUCT after EIP-6780, CREATE against CREATE2, ERC-1967 proxies, ERC-721 against ERC-1155, ERC-1271, personal_sign under EIP-191, tracing reverts, eth_getLogs topics, EIP-4788 beacon roots, EIP-1153 transient storage and ETH sent to a contract; optimistic, ZK and validium rollups, official against third-party bridges, sequencer downtime, L1 data fees, preconfirmations, custom gas tokens, the same address across chains, Arbitrum Nova, the Superchain, ZK withdrawal times, chain IDs and RPC URLs, confirmed, safe and finalized, minimum L2 gas, EVM equivalence, L2BEAT stages, EIP-4844 blob expiry, Avalanche L1s and escape hatches; tracing stuck bridge transfers, approve-then-bridge, wrapped against native tokens, lock-and-mint against burn-and-mint, destination gas, bridge swap slippage, wrong-chain recovery, CCTP V2 Fast Transfer, Wormhole VAAs, LayerZero OFTs and DVNs, destination out-of-gas messages, fake bridged contracts, Cosmos IBC channels and denoms, arbitrary message passing, intent-based bridges, WBTC, Tron USDT to Ethereum and CCIP lanes; native staking against LSTs, the stETH discount, stETH against wstETH, Rocket Pool minipools, EigenLayer delegation and AVS rewards, validator reward splits, pools against solo staking, slashing protection, Curve gauge votes, Aave Safety Module, Lido oracle quorum, LRT leverage loops and unbonding cooldowns; Cosmos denom traces and redelegation, Polkadot 28-day unbonding and crowdloan claims, Cardano epochs and minimum ADA, NEAR named accounts, TRON energy, Avalanche validator stakes, TON bounceable addresses and Algorand governance. The exchange, security, hardware and scam set covers Binance API keys, rotating deposit addresses, re-verification, withdrawal fees against network fees, dust conversion, error -2015, OKX and KuCoin passphrases, OKX funding against trading accounts, Upbit own-name KRW account, Coinbase Wallet against the exchange, pending deposits, wallet maintenance, invalid withdrawal addresses, anti-phishing codes, withdrawals frozen after a password change, 2FA errors, recvWindow and signatures, read-only API keys, maker and taker tiers, funding fees, liquidation, P2P frozen bank accounts, fiat delays, delisting deadlines, available against frozen balances, source-of-funds and proof-of-address checks, liveness selfies, name mismatches, the Travel Rule, hard-fork suspensions, short deposits, internal transfers, W-8BEN and CRS forms, proof of reserves, halted withdrawals, market-order slippage, negative balances and lost 2FA backups; offline seed storage, private keys against seed phrases against keystores, Permit2 signatures, sign-in against typed data, lookalike and punycode domains, DNS hijacks, unknown WalletConnect requests, QR phishing, fake paste-a-command checks, synced authenticator backups, SMS 2FA, passkeys, address poisoning, read-aloud 2FA phishing, separate emails, public Wi-Fi, phishing emails, seed screenshots, password managers, browser CPU mining, USB drives, new-device alerts, leaked API keys, hacked email accounts and cold storage; Ledger genuineness checks, interrupted firmware updates, a dead Nano, 24-word restores, the 25th-word passphrase, Ledger Recover, missing Ledger Live accounts, frozen Trezor updates, Shamir backups, Trezor restore word order, Keystone QR signing, Coldcard microSD signing, a lost hardware wallet, reusing one seed and secure elements; and the scams that follow crypto money — fake giveaways, VIP signal groups, task and like jobs, cloud mining, guaranteed arbitrage bots, copy-trading gurus, draining Telegram airdrops, overpayment refunds, P2P transfer screenshots, AnyDesk remote access, loan insurance deposits, gift-card payments, Bitcoin ATMs, fake frozen exchanges, MEV bot code, presale liquidity locks, honeypots, Ponzi matrices, Telegram escrow middlemen and fake police safe-account calls. The three hundred added later on 21 December 2026, taking the cluster to eleven hundred, cover the Solana DEX and liquidity questions — Jupiter split routes, exact-out swaps, routePlan and the Price API, rate limits and priority-fee settings; swap effective price and price impact, round-trip cost on thin pools, program-ID and pool-verification checks; Raydium AMM v4 and CLMM tick spacing, fee tiers, out-of-bounds deposits, rebalancing and position NFTs, Orca Whirlpool ticks, APR and oracle prices, Meteora DLMM bin steps, shapes, single-token deposits and DAMM against DLMM, impermanent loss and LP fee break-even, TVL, liquidity depth and stable-swap curves, order-book DEXs and wash-traded volume; Jito tip accounts, tip floor, bundle auctions, bundle status and ShredStream, backrunning against sandwiching, local fee markets, failed-transaction fees and fee spikes, fee payers and Solscan fee breakdowns, LST deposit activation, JitoSOL fees and MEV yield, Marinade instant against delayed unstake, bSOL validator selection, Sanctum INF pricing, LST mint verification and looping, exchange-rate reads and validator commissions, Phoenix CLOB matching and Lifinity's oracle AMM. The launchpad and memecoin set answers pump.fun bonding-curve pricing and its 1 billion supply, LetsBonk, Raydium LaunchLab, Moonshot and Meteora's DBC, migration slots and destinations, curve progress, deployer launch buys and history, first-slot snipers, funding traces, Jito bundle launches, fresh wallets, insider and sybil clusters, fee fingerprints and coordinated dumps; Token-2022 extensions read from RPC, transfer hooks, transfer fees, close authority, metadata pointers, confidential balances, immutable owners, withheld fees and required memos, SPL against Token-2022, Metaplex metadata and verified creators; sell simulations, soft rugs, liquidity pulls, LP burns at the incinerator, locked liquidity unlocks, fake-burn second pools, wash trading and volume against depth, RugCheck score limits, DexScreener liquidity and boosts, GMGN, Photon and Bubblemaps tags, top-10 holder share, dust accounts and exchange vaults, circulating supply against locked and vested tokens, pump.fun creator fees and PumpSwap liquidity. The futures, airdrop and stablecoin set covers futures entry price after margin, liquidation fees, stop-loss against liquidation, trailing stops, Post Only, IOC, FOK and GTC orders, reduce-only rejections, last-price protection and price-limit bands, index prices across exchanges, Hyperliquid hourly funding, margin, liquidation and the HLP vault, Drift's vAMM and JIT auction, dYdX v4 funding, GMX borrowing fees and price impact, OKX contract size, coin-margined against USDT-margined contracts and funding-rate cash-and-carry; points programs, sybil filters, shared funding sources, CEX-withdrawal wallets, volume and TVL farming, testnet risk, wallet-age criteria, claim deadlines, Merkle proofs, eligibility lookups, airdrop tax, fake claim sites, hardware-wallet claims, native gas, front-run claims, vesting cliffs, TGE circulating supply and FDV, Binance Launchpool and Megadrop, retroactive against points airdrops, snapshots, sybil appeals, Galxe and Zealy quests, referral farming, the HYPE distribution, dYdX trading rewards, points on top of points, proof of personhood, wash-traded volume and multi-wallet rules; USDC's March 2023 depeg, USDT below a dollar, USDe against negative funding, USDe mint-and-redeem arbitrage, PYUSD backing and Token-2022 on Solana, FDUSD backing, USDC against USDT, DAI's Peg Stability Module and vault liquidation risk, the UST collapse, stablecoin types, peg arbitrage, attestation against audit, Tether's reserves, USDC's BlackRock reserves, Circle and Tether freezes, TRC-20 against ERC-20, 6 against 18 decimals, EIP-3009 transferWithAuthorization, EIP-2612 permit, USDT's missing permit, USDT0, USDS against DAI, GHO, crvUSD's LLAMMA, BUSD's wind-down, hardcoded $1 oracles and issuer bankruptcy.\nThe five hundred added last on 21 December 2026, taking the cluster to sixteen hundred, cover Solana developer work and RPC operations — getTokenAccountsByDelegate, getSupply, getVoteAccounts, getClusterNodes, getEpochSchedule, inflation and staking rewards, getBlockProduction, getBlocks gaps, unsupported transaction versions, block fees and rewards, getBlockCommitment, signature statuses, compiled-message fees, blockhash validity, getGenesisHash, getHealth and getVersion, ledger bounds, getSlotLeaders, getTransactionCount, parsed against raw token balances, minContextSlot, unitsConsumed, the deprecated getRecentBlockhash, public RPC limits, WebSocket subscriptions, logsSubscribe, accountSubscribe, signatureSubscribe, slotSubscribe, rootSubscribe, blockSubscribe and idle drops, @solana/kit's client, legacy against versioned transactions, the compute-unit price in microLamports, the default compute budget, TooManyAccountLocks, transaction size and fee payer, partial signing, address lookup tables, System Program accounts and seeds, sanitization errors, versioned serialization, PDAs and bumps, CPI signer seeds, Anchor init, realloc, close and event logs, IDL loading, program close and deploy, validator cloning, LiteSVM, slot and time inside a program, SBF build errors and toolchain versions, BorshIoError, token account ownership, jsonParsed on Token-2022, data slicing, program transaction history, Helius history, webhooks and DAS, Solscan inner instructions, RPC providers, commitment levels, getTokenAccountBalance, Metaplex Core SDK, failure reasons in getTransaction, account existence, rooted subscriptions, raw transaction decoding, expired block height, safe retries and polling, parallel sends, Anchor TypeScript clients, IDL fetches, Agave versions, fee payer rent and SystemProgram errors; then Token-2022 extensions — transfer fees, interest-bearing and scaled UI amounts, token groups, pausable, permissioned burn, CPI Guard, embedded metadata, default account state, transfer hook extra accounts, confidential transfers, mint and fees, required memos, rent and reallocation, invalid combinations, the JavaScript SDK and multisig authorities, soulbound mints, permanent delegates and immutable owners — alongside SPL Token accounts, multisigs, fixed supply, rent, supply and decimals, delegates, frozen accounts, pricing, immutable metadata and Metaplex Umi, Candy Machine guards and Sugar, Metaplex Core plugins and collections, Bubblegum V2 trees, proofs and costs, native stake merge, split and reactivation, minimum delegation, warmup, authorities and lockups, vote accounts, credits, commission changes and delinquent validators, Kamino Lend and Multiply, flash loans, MarginFi liquidation, Pyth pull oracles, Switchboard On-Demand, Sanctum LSTs and Jito Restaking slashing; then EVM wallet errors 4001, 4100, 4200, 4900, 4901, 4902 and -32603, window.ethereum and eth_accounts, chain and account events, ethers errors and reverts, viem, wagmi, Hardhat and Foundry, Etherscan verification, Uniswap V2, V3 and v4 revert codes, Aave V3, Compound v3, OpenZeppelin and Solidity errors and Panic codes, contract size, stack too deep, data locations, ERC-4337 AA codes and paymasters, MEV-Boost, PBS, relays, Flashbots Protect, MEV Blocker and MEV-Share; then exchange API errors on Binance, OKX, Bybit, Upbit, Bithumb and Kraken, MoonPay, Ramp, Transak, Banxa, Onramper and Coinbase Onramp, declined cards, SEPA, ACH and Wise references, crypto debit cards, BitPay, Coinbase Commerce, BTCPay Server, Solana Pay, Lightning invoices, merchant USDC and chargebacks, Bitcoin difficulty and halving, pool payout schemes, hashprice, solo mining, ASIC firmware, electricity cost, Stratum V2, stale shares, pruned and Tor nodes, Knots, Ethereum client pairs, checkpoint sync, validator uptime, DVT, archive-node disk and client diversity, and Solana Agave, Frankendancer, Firedancer, Jito-Solana, snapshots and validator hardening; and finally crypto tax and portfolio records — Korea's deferred start, the 2.5 million won deduction and 20% or 22% rate, cost-basis rules and unproven acquisition cost, loss carry-forward, filing and non-resident withholding, coin swaps, exchange reports, Upbit and Bithumb statements, staking, airdrop, mining and DeFi income, futures, overseas accounts, hard forks, gifts, inheritance, companies and VAT; US Form 1099-DA, 8949 and Schedule D, wash sales, FBAR and Form 8938, staking and airdrop rulings, NFT rates, swaps against transfers, mining self-employment tax, Section 1256, specific identification, donations, Form 709, scam losses, estimated tax and IRAs; UK CGT and bed-and-breakfast, Japan, Germany, Australia, Canada, Portugal, France, DAC8 and CARF, Singapore, UAE and Hong Kong; Koinly, CoinTracker, CoinLedger, Awaken Tax and TurboTax, self-transfer false gains, wSOL wrapping, bridges, gas fees, LP tokens, liquidations, rebases and migrations, cost-basis methods, CSV columns, MetaMask, Solana and Ledger exports, reconciliation, dust trades, P2P records, lost wallets, year-end snapshots and record retention.\n\nThe five hundred added on 22 December 2026, taking the cluster to twenty-one hundred, cover crypto regulation and compliance — MiCA authorisation, white papers, e-money and asset-referenced tokens, custody, conflicts and market abuse, the EU Transfer of Funds Regulation, the FATF travel rule, OFAC screening, the Korean FIU and DAXA rules, US SEC, CFTC and state licences, stablecoin laws, and the UK, Swiss, Australian, Canadian, Indian, Brazilian, Turkish, Nigerian and South African regimes — together with on-chain forensics and incident response: tracing first steps, funding sources, hops and exchange deposits, mixers, bridges, clustering, freeze requests, MLAT, Solana inner instructions, address poisoning, drainers, approvals, key compromise, SIM swaps, report routes, first steps after a drain, seed leakage, fake apps and hardware, multisig recovery, bridge hacks and stablecoin depegs; then tokenomics and exchange listings — FDV, unlocks, vesting, emissions, treasury, governance, voting, timelocks, delegation, reputation tokens, dual-token models, liquidity, bonding curves, LBPs and fair launches, CEX and DEX applications, listing fees, market makers, CoinMarketCap, CoinGecko, GeckoTerminal, Birdeye and DexScreener data, delistings, custodians, staking integration, contract migrations, the Korean, Japanese, Hong Kong, Singapore, Dubai, UK and US listing regimes, OTC desks and the legal risks of market making; then real-world assets and NFTs — tokenized Treasuries, money market funds, stocks, gold, real estate, private credit, bonds and funds, ERC-3643 and ERC-1400, transfer agents, NAV oracles, redemptions, US Regulation D, S, A+ and Rule 144, ATS trading, KYC and accreditation, collateral and lending, proof of reserve, depegs, issuers, custodians and defaults, ERC-721 against ERC-1155, Metaplex Core, metadata storage on IPFS and Arweave, ERC-2981 royalties, marketplace fees, lazy minting, delayed reveals, wash trading, floor manipulation, fractional NFTs, NFT lending and liquidation, ERC-4907 rentals, ERC-6551 token-bound accounts, guilds, compressed NFTs, update authorities and soulbound passes; and finally AI agent payments and DePIN — the x402 HTTP 402 flow, payment headers, facilitators, USDC on Base and Solana, merchant setup, replay protection, idempotency, pricing and subscriptions, wallet custody, spending limits, prompt injection, session keys, multisig and human approval, audit trails, MCP tools and paid tools, agent tokens, trading bots, copy trading, escrow and reputation staking, and DePIN hardware and operations: hotspots, mapping, GPU compute, storage, RPC nodes, bandwidth sharing, weather and air-quality sensors, warranties, taxes, token inflation, payback and ROI, proof of physical work, oracles, geolocation, sybil resistance, IP privacy, 5G, EV charging, solar, IoT, mobility, VPN, CDN, inference, data labeling, robotics, space, drones, mesh, routing, sharding, QoS, SLAs and asset tokenization.\n\nThe one thousand added on 23 December 2026, taking the cluster to thirty-one hundred, cover Solana programs and Anchor errors — error 100 InstructionMissing, the constraint codes, account discriminators, seeds and bump finding, SPL Token and Token-2022 extensions, PDAs and associated token accounts, RPC and compute units; Solana DEX and MEV — Jupiter API routing and quote errors, Raydium, Orca and Meteora pools, Drift and Kamino accounts, Jito bundles, sandwich protection and slippage; meme launches — pump.fun, LetsBonk, Moonshot and LaunchLab curves, migration, RugCheck and Bubblemaps, bundles, snipers and LP burns; then Ethereum L2s — Arbitrum, Base, Optimism, Scroll and zkSync, blobs, gas, ERC-4337 and the canonical bridges; Bitcoin — Taproot, UTXOs and fees, Lightning, Ordinals and Runes, keys and nodes; DeFi — Aave, Compound, Morpho, Uniswap, Curve and Pendle positions, LSTs and restaking, liquidations and impermanent loss; perps and options — Hyperliquid, dYdX and GMX funding, margin, orders, Greeks and implied volatility; wallets and security — MetaMask, Rabby, hardware wallets, seed backups, approvals, phishing, multisig recovery and signing; stablecoins and macro — USDC, USDT, DAI and depegs, tokenized Treasuries and ETFs, CPI, FOMC, dominance and flows; and exchanges, tax and records — Binance, Bybit, OKX and the Korean exchanges, API keys, KYC, cost basis and CSV imports.\n\nThe second thousand added on 23 December 2026, taking the cluster to forty-one hundred, cover Solana wallets and tokens — Phantom and Solflare accounts, SPL and Token-2022, rent and associated token accounts; Solana DEXs, fees and RPC — Jupiter and Raydium routing, pump.fun and launchpads, priority fees, Jito and RPC nodes; Solana programs and transactions — Anchor programs, lookup tables, @solana/kit and web3.js, staking and validators; EVM L2s and chains — Base and OP Stack, Arbitrum and Optimism, Polygon and BSC, new L2s; gas and approvals — gas fees, nonce and stuck transactions, approve and Permit2, EIP-7702 and smart accounts; bridges and DeFi — cross-chain transfers, lending and vaults, DEX liquidity; yield, perps and exchanges — restaking, perps and derivatives, CEX deposits, withdrawals and wrong-network recovery; security and wallets — drainers and phishing, approvals and revoke, seed and hardware wallets, incident forensics; on-chain data and tax — DexScreener and Birdeye, charts, portfolio PnL and tax, explorers and data; and APIs, bots and webhooks — Helius and RPC providers, DEX and market APIs, Telegram and trading bots, webhooks and automation. The thirty added on 23 December 2026, taking the cluster to four thousand one hundred thirty, answer Solana and DeFi error messages — Phantom and Wallet Adapter failures, Ledger status words, RPC 429 and 5xx gateways, Jupiter, Orca, Raydium, Kamino, Drift, pump.fun, Anchor 3014 and 3015, Helius, DexScreener and Birdeye APIs, CoinGecko, MetaMask, Hyperliquid and GMX V2 order rejections. The two hundred added on 24 December 2026, taking the cluster to four thousand three hundred thirty, cover wallet derivation paths, passphrases, hardware wallets, multisig and blind signing; Bitcoin UTXO, RBF and CPFP, Taproot, Ordinals, Runes and Lightning; Ethereum EIP-1559 gas, blobs, nonce gaps and revert reasons; and EVM and Solana RPC errors, JSON-RPC codes, blockhash expiry and InstructionError decoding."
};

const PAGES = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "why-json-parse-breaks-18-digit-ids",
    group: "developer",
    tag: "JavaScript · JSON",
    question: "Why does JSON.parse() corrupt 18-digit IDs?",
    shortQ: "Why JSON.parse() corrupts 18-digit IDs",
    title: "Why JSON.parse() Corrupts 18-Digit IDs (and the Fix)",
    desc: "JavaScript reads every JSON number as a 64-bit float, exact only to 2^53-1, so an 18-digit ID is rounded by JSON.parse before your code sees it.",
    keywords: "json.parse 18 digit id, javascript big integer json, 9007199254740991, snowflake id json, json bigint parse, json id loses digits",
    lede: "The number in the response is exact. The parser is not. Everything that reads an 18-digit ID as a JavaScript number — a Twitter or Discord snowflake, a BIGINT primary key, an order reference — is working with a rounded value from the moment JSON.parse returns, and the rounded value still looks valid.",
    short: [
      { b: "JSON has no integer type.", t: "RFC 8259 numbers are IEEE-754 doubles, so the largest exact integer a JavaScript parser can hold is 2^53 − 1 = 9,007,199,254,740,991 — sixteen digits." },
      { b: "An 18-digit ID is past that.", t: "JSON.parse('{\"id\":123456789012345678}') returns 123456789012345680. The last two digits are gone before your code runs." },
      { b: "The fix is at the parse, not after it.", t: "Keep the ID as a string in the JSON, or parse with a reader that returns big integers as strings. String() or BigInt() on the parsed value converts the damage instead of undoing it." }
    ],
    blocks: [
      { h: "What the parser does to the last digits", p: [
        "Run three lines in any JavaScript engine — browser, Node, Deno — and the answers are the same, because <code>JSON.parse</code> is specified by ECMA-262 and every engine stores its numbers as doubles:"
      ], code: { lines: [
        "JSON.parse('{\"id\": 123456789012345678}').id",
        "// 123456789012345680      <- the document said ...678",
        "",
        "JSON.parse('{\"id\": 9007199254740993}').id",
        "// 9007199254740992        <- the first unsafe integer, off by one",
        "",
        "Number.MAX_SAFE_INTEGER",
        "// 9007199254740991        <- 2^53 - 1, sixteen digits"
      ] } },
      { p: [
        "The first result is the whole problem in one line. The document said <code>…678</code> and the object says <code>…680</code>. The second is the boundary: 9,007,199,254,740,993 is the smallest integer a double cannot tell apart from its neighbour, so it becomes 9,007,199,254,740,992. Above that, the spacing between representable integers doubles in steps — 2, then 4, then 8 — and at 1.2 × 10<sup>17</sup> the spacing is 16, so the parser rounds to the nearest multiple of 16."
      ] },
      { h: "Why no conversion afterwards can repair it", p: [
        "The rounded number is all that is left; the original digits were never kept. Converting it later only changes the type of the damaged value:"
      ], code: { lines: [
        "const id = JSON.parse('{\"id\": 123456789012345678}').id;",
        "",
        "BigInt(id)   // 123456789012345680n   <- exact, and wrong",
        "String(id)   // \"123456789012345680\"   <- same digits, now trusted because it is a string"
      ] }, warn: "A <code>String()</code> or <code>BigInt()</code> after the parse is the most common wrong fix. It produces a value that is exactly representable and exactly wrong, and from then on the bug is invisible: the ID is a string, it matches its own regex, and it points at a row that does not exist." },
      { h: "Where this actually bites", ul: [
        "<b>Snowflake IDs.</b> X/Twitter, Discord and several Korean and Japanese services issue 18–19 digit IDs built from a millisecond timestamp plus a machine and sequence number. They are never safe as JSON numbers.",
        "<b>Database keys.</b> A PostgreSQL <code>BIGINT</code> or MySQL <code>BIGINT UNSIGNED</code> primary key can hold up to 18,446,744,073,709,551,615; anything above 9,007,199,254,740,991 loses digits in JavaScript.",
        "<b>Payment and order references.</b> Services written in Java, Go or Rust hand out 64-bit references that a JavaScript client reads as a number by default.",
        "<b>On-chain amounts.</b> A Solana lamport balance or a token's raw supply is a <code>u64</code>. The JSON-RPC returns those as <i>strings</i> for precisely this reason — <code>\"supply\": \"8799425826482722773\"</code> is not a formatting quirk, it is the protocol refusing to hand you a number you cannot hold."
      ] },
      { h: "Fix 1: quote the ID where the JSON is produced", p: [
        "If you control the API, the field is a string. An ID is a label, not a quantity: nobody adds two order numbers together. Write it quoted, say so in the schema (<code>type: string</code>, <code>format: int64</code>), and the client has nothing to round."
      ], code: { lines: [
        "{\"id\": \"123456789012345678\", \"amount\": 42}",
        "//        ^ quoted: every digit survives every parser"
      ] } },
      { p: [
        "This is the only fix that survives every client. It costs one change on the producing side and no change on the consuming side, and it makes the mistake visible early — a client that sends the field back unquoted will fail validation instead of silently writing the wrong row."
      ] },
      { h: "Fix 2: quote the long integers before parsing", p: [
        "When the payload comes from somewhere you cannot change, a pre-pass can turn bare 16-digit-or-longer integers into strings before the parser ever sees them:"
      ], code: { lines: [
        "const keepIds = text =>",
        "  text.replace(/([:\\[,]\\s*)(-?\\d{16,})(?=\\s*[,\\]}])/g, '$1\"$2\"');",
        "",
        "JSON.parse(keepIds(raw))",
        "// { id: '123456789012345678', amount: 42 }"
      ] } },
      { p: [
        "The regex only touches a number that sits after a colon, a comma or a bracket and is followed by a comma, a bracket or the end of the object, so digits inside a quoted string are left alone — a closing quote fails the lookahead. It is still a text patch, not a parser: it will also quote a genuine 18-digit measurement that should stay a number, and it does nothing about exponent notation. For an unknown payload, prefer the next option."
      ] },
      { h: "Fix 3: a parser that reads big integers as strings", p: [
        "On the server, use a parser that never converts an integer to a double. <code>json-bigint</code> with <code>storeAsString</code>, Python's <code>json.loads</code> (which returns arbitrary-precision <code>int</code>, so 18 digits are exact) and Go's <code>json.Decoder</code> with <code>UseNumber</code> all keep every digit.",
        "JavaScript is the platform with the trap, because <code>JSON.parse</code> returns <code>Number</code> and nothing in its signature admits that a value may have been changed."
      ], code: { lines: [
        "const JSONbig = require('json-bigint')({ storeAsString: true });",
        "",
        "JSONbig.parse('{\"id\": 123456789012345678}').id",
        "// '123456789012345678'"
      ] } },
      { h: "The five values worth memorising", table: {
        head: ["In the document", "JSON.parse() returns", "Why"],
        rows: [
          ["<code>42</code>", "<code>42</code>", "small integers are exact"],
          ["<code>9007199254740991</code>", "<code>9007199254740991</code>", "2^53 − 1, the last safe integer"],
          ["<code>9007199254740993</code>", "<code>9007199254740992</code>", "first integer that rounds to its neighbour"],
          ["<code>123456789012345678</code>", "<code>123456789012345680</code>", "18 digits: nearest multiple of 16"],
          ["<code>\"123456789012345678\"</code>", "<code>\"123456789012345678\"</code>", "a string is a string"]
        ]
      } },
      { h: "Checking a payload before it reaches your code", p: [
        "Paste the response into the [[JSON formatter|/dev/json-formatter.html]] and it prints the number exactly as written, because it does not do <code>JSON.stringify(JSON.parse(text))</code> — the round trip that would rewrite the digits before you could see them. If the ID in the editor and the ID in your database disagree in the last two digits, this is the reason."
      ] }
    ],
    faq: [
      { q: "Why does JSON.parse() change an 18-digit ID?", a: "Because JSON numbers are IEEE-754 doubles: JavaScript keeps integers exact only up to 2^53−1 (16 digits), so 123456789012345678 comes back as 123456789012345680." },
      { q: "What is the largest safe integer in JavaScript?", a: "Number.MAX_SAFE_INTEGER is 9,007,199,254,740,991 (2^53−1). 9,007,199,254,740,993 is the first unsafe integer and parses off by one." },
      { q: "How do you stop JSON.parse from losing ID digits?", a: "Keep the ID as a JSON string, or parse with a reader that returns big integers as strings; String() or BigInt() after parsing cannot restore the lost digits." },
      { q: "Is every 18-digit ID corrupted by JSON.parse?", a: "Most are. An integer survives only if it happens to be a multiple of the spacing at its magnitude — 16 at 1.2 × 10^17 — and IDs are not chosen for that. You cannot tell by looking at a returned number whether it was damaged, so treat every integer above 9,007,199,254,740,991 as unsafe and read it as a string." },
      { q: "Does JSON.stringify() break the ID as well?", a: "It writes whatever number you give it, so if the value came from JSON.parse it writes the rounded one. A full round trip — parse, then stringify — is already lossy. If the field was a string on the way in, the round trip keeps every digit." },
      { q: "Does the browser or the Node version matter?", a: "No. JSON.parse is defined by ECMA-262 and every engine implements it with IEEE-754 doubles, so Chrome, Safari, Firefox and Node return the same rounded value. A newer engine does not fix it and an older one does not make it worse." },
      { q: "Can I just add the quotes by hand in the JSON?", a: "At the source, yes, and that is the durable fix. In a copy you are debugging, it also works, but the next response from the server will arrive unquoted again, so the parse is what has to change — at the producer, or with one of the two client-side options above." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON Formatter & Validator", d: "Format, minify and validate a payload without rewriting a single number. It reports the line and column of a syntax error and prints big integers as written." },
      { h: "/dev/csv-json-converter.html", t: "CSV ⇄ JSON Converter", d: "The other direction of the same problem: a spreadsheet export to JSON that keeps leading zeros and long ID columns as text." },
      { h: "/glossary/address-lookup-table.html", t: "Glossary: the terms in an API response", d: "Short definitions for the fields that turn up in Solana and JSON responses, in plain language." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "jwt-decode-vs-verify-security",
    group: "developer",
    tag: "Auth · JWT",
    question: "Is decoding a JWT in the browser safe, and why is decode not verify?",
    shortQ: "JWT: why decoding is not verifying",
    title: "JWT Decode vs Verify: What Is Safe in a Browser | AutoCat",
    desc: "Decoding a JWT only base64url-decodes two JSON objects and proves nothing; verification recomputes the signature with the key. What that means in a browser.",
    keywords: "jwt decode vs verify, is jwt decoder safe, jwt signature verification, alg none attack, rs256 hs256 confusion, browser jwt decode",
    lede: "A JWT looks like proof because it is signed, but the part you can read is readable by anyone — the signature sits in the third segment, untouched, whether or not it matches. Decoding tells you what the token claims. Verifying is the separate step that decides whether the claim is genuine, and only one of the two belongs in a browser.",
    short: [
      { b: "Decoding is maths with no key.", t: "base64url-decode the header and the payload and you have two JSON objects. Anyone can write those objects and put any signature after them." },
      { b: "Verifying recomputes the signature.", t: "The verifier hashes the exact ASCII of <code>header.payload</code> with the secret or the public key and compares it, in constant time, to the signature segment." },
      { b: "Safe in a browser: the decoding.", t: "A local decoder sends nothing anywhere and is fine for reading your own token. Safe to trust: nothing, until the server has verified it." }
    ],
    blocks: [
      { h: "What the three segments are", p: [
        "A JWT is <code>header.payload.signature</code>, each segment base64url-encoded (RFC 4648 §5: <code>-</code> and <code>_</code> instead of <code>+</code> and <code>/</code>, padding dropped). Decode the first two and you get plain JSON: the header names the algorithm, the payload carries the claims.",
        "The example below is the token every JWT tutorial uses. Its third segment is 43 characters because an HS256 signature is 256 bits, and 256 bits in base64url is 43 characters — a length you can check by eye."
      ], code: { lines: [
        "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJzdWIiOiIxMjM0NTY3ODkwIiwibmFtZSI6IkpvaG4gRG9lIiwiaWF0IjoxNTE2MjM5MDIyfQ.SflKxwRJSMeKKF2QT4fwpMeJf36POk6yJV_adQssw5c",
        "",
        "header   {\"alg\":\"HS256\",\"typ\":\"JWT\"}",
        "payload  {\"sub\":\"1234567890\",\"name\":\"John Doe\",\"iat\":1516239022}",
        "signature 43 chars  <- never touched by a decoder"
      ] } },
      { h: "Why decode proves nothing: forge one in three lines", p: [
        "Change one claim, keep the old signature, and the token still decodes perfectly — every JSON field is intact. This is not a rare edge: it is what an attacker does first."
      ], code: { lines: [
        "const [h, p, s] = token.split('.');",
        "const claims = JSON.parse(Buffer.from(p, 'base64url').toString('utf8'));",
        "claims.name = 'Admin';",
        "",
        "const forged = h + '.' + Buffer.from(JSON.stringify(claims)).toString('base64url') + '.' + s;",
        "// decodes to name: \"Admin\"; the signature is the old one, so any verifier rejects it"
      ] } },
      { p: [
        "A token built that way is a valid JWT by grammar and an invalid token by signature. A decoder prints <code>\"name\": \"Admin\"</code> and says nothing about the third segment, because checking it requires the key, and a decoder does not have the key."
      ] },
      { h: "What verification actually computes", p: [
        "A verifier takes the token's algorithm (or, correctly, the algorithm <i>it</i> expects for that key), hashes the ASCII of <code>header.payload</code> with the key, and compares its output with the signature segment in constant time. HS256 is HMAC-SHA-256 with a shared secret; RS256 and ES256 are asymmetric, so the verifier only needs the public key.",
        "The same check in Node, without a library:"
      ], code: { lines: [
        "const crypto = require('crypto');",
        "const [h, p, s] = token.split('.');",
        "",
        "const expected = crypto.createHmac('sha256', secret)",
        "  .update(h + '.' + p).digest('base64url');",
        "",
        "crypto.timingSafeEqual(Buffer.from(expected), Buffer.from(s));  // true / false"
      ] } },
      { h: "The same check in a browser, for an RS256 token", p: [
        "When the page holds only the public key, WebCrypto can verify without the private key ever being present — the shape any client-side check has to take:"
      ], code: { lines: [
        "const der = pem => Uint8Array.from(atob(pem.split('\\n').filter(l => !l.startsWith('---')).join('')),",
        "  c => c.charCodeAt(0));",
        "",
        "const key = await crypto.subtle.importKey('spki', der(publicPem),",
        "  { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']);",
        "",
        "const ok = await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key,",
        "  Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), c => c.charCodeAt(0)),",
        "  new TextEncoder().encode(h + '.' + p));"
      ] } },
      { h: "The three attacks verification exists to stop", table: {
        head: ["Attack", "How it works", "Stopped by"],
        rows: [
          ["<code>alg: none</code>", "The attacker sets the header to <code>\"alg\":\"none\"</code>, empties the signature, and a server that trusts the header accepts it", "verifying only with the algorithm the server expects, and rejecting <code>none</code>"],
          ["RS256 → HS256 confusion", "The server publishes an RSA public key. The attacker signs with HS256 using that public key as the HMAC secret; a verifier that reads the algorithm from the token then computes the same HMAC", "pinning the algorithm to the key, never reading <code>alg</code> to choose it"],
          ["Edited claims", "Change <code>sub</code>, <code>role</code> or <code>exp</code> and keep the signature", "the signature comparison itself"]
        ]
      } },
      { h: "So what is safe in a browser?", ul: [
        "<b>Paste it into a decoder that runs locally.</b> Reading your own token's claims to see why a login failed is safe when nothing leaves the tab — the AutoCat [[JWT decoder|/dev/jwt-decoder.html]] is one HTML file with no upload endpoint, no font, no image and no third-party script.",
        "<b>Do not paste a production token into an online decoder that posts it to a server.</b> A token is a bearer credential: whoever sees it can use it until it expires, and a decoder's server is somebody else's machine.",
        "<b>Do not hide an HS256 secret in JavaScript.</b> A shared secret in page source is a shared secret with every visitor. If the browser must verify, use an asymmetric algorithm and ship only the public key.",
        "<b>Do not authorise anything on the client from decoded claims.</b> Menus and views may be shaped by them; a permission decision belongs on the server, after verification."
      ] },
      { h: "What a decoder does show you, usefully", p: [
        "<code>exp</code>, <code>nbf</code> and <code>iat</code> are seconds since the Unix epoch, and a decoder can turn them into readable UTC times — enough to see that the token expired four minutes ago and the 401 is not a bug in your code. It displays them; it does not enforce them, and a token with no <code>exp</code> at all is accepted by plenty of servers. Clock skew between the issuer and the verifier is usually allowed at 30–120 seconds, which is why a token can pass verification a moment after it should have failed."
      ] }
    ],
    faq: [
      { q: "Is it safe to decode a JWT in the browser?", a: "Yes. Decoding is base64url maths with no key and sends nothing anywhere; the token stays local, so it is fine for reading your own header and claims." },
      { q: "What is the difference between decoding and verifying a JWT?", a: "Decoding only reads the header and payload anyone can write; verifying recomputes the signature over the exact header.payload with the secret or public key and compares it." },
      { q: "Can you trust the claims in a decoded JWT?", a: "Not until the server has verified the signature; anyone can forge a header and payload and append any signature segment." },
      { q: "Is decoding a JWT in the browser safe?", a: "The decoding itself is: base64url is a pure function with no key and no network. It is safe when the page does the work locally and sends nothing, and unsafe when the token goes to a server you do not control — a JWT is a credential, so the decoder's operator can use it. Read the page's network activity, not its privacy sentence." },
      { q: "Can a decoded JWT be trusted at all?", a: "Not for a decision. The claims are only as trustworthy as the signature check that follows them, and a client-side decoder cannot perform that check for an HS256 token without the secret. Use the decoded claim to explain a failure; use a verified claim on the server to grant something." },
      { q: "Why does my library accept a token that another library rejects?", a: "Usually the algorithm. Libraries differ on whether they read <code>alg</code> from the token, whether they accept <code>none</code>, and whether they allow a key of the wrong type. Pin the algorithm and the key type explicitly in both, and compare with a test token rather than with the documentation." },
      { q: "Does the signature protect the header too?", a: "Yes — the signature covers the exact ASCII of <code>header.payload</code>, so editing <code>alg</code>, <code>typ</code> or <code>kid</code> breaks it just as editing a claim does. That is why an attack on the header has to be paired with a verifier that does not check the signature properly." }
    ],
    links: [
      { h: "/dev/jwt-decoder.html", t: "JWT Decoder", d: "Reads header, payload and claims, turns exp / nbf / iat into UTC times, and says on the page that it has not verified anything." },
      { h: "/dev/base64-url.html", t: "Base64 & URL Encoder / Decoder", d: "The encoding underneath a JWT, both ways, UTF-8 safe — including the base64url variant without padding." },
      { h: "/dev/uuid-hash.html", t: "UUID & Hash Tool", d: "SHA-1, SHA-256 and SHA-512 of text or a file, if you want to check a signature by hand." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "cron-day-of-month-day-of-week-or-rule",
    group: "developer",
    tag: "cron · scheduling",
    question: "Why does cron run when either day-of-month or day-of-week matches?",
    shortQ: "Cron: why day-of-month OR day-of-week",
    title: "Cron: Day-of-Month and Day-of-Week Are ORed, Not ANDed",
    desc: "In Vixie cron, restricting both day fields fires when either matches. 0 0 13 * 5 runs every Friday plus every 13th: 627 runs in ten years.",
    keywords: "cron day of month day of week, cron or rule, crontab 13 * 5, friday the 13th cron, cron and condition, systemd OnCalendar friday 13",
    lede: "A cron line that names both a day of the month and a day of the week does not mean \"both\". It means \"either\", and the schedule you wrote as Friday the 13th fires about forty times more often than you intended. The rule is older than the surprise.",
    short: [
      { b: "The man page says either.", t: "Vixie cron (what Linux crond, cronie and most BSDs run): \"If both fields are restricted (i.e., aren't *), the command will be run when either field matches the current time.\"" },
      { b: "So <code>0 0 13 * 5</code> is a union.", t: "It runs on every 13th, and on every Friday. In the ten years from 2027 that is 627 runs where 15 were meant." },
      { b: "Get the AND elsewhere.", t: "Put the day-of-week check inside the job, or use a systemd timer, where <code>OnCalendar=Fri *-*-13</code> means what it reads." }
    ],
    blocks: [
      { h: "The rule, in the words of the man page", p: [
        "From <code>crontab(5)</code> as shipped by Vixie cron and inherited by cronie on RHEL and by the cron most containers carry:"
      ], code: { lines: [
        "Note: The day of a command's execution can be specified by two fields —",
        "day of month, and day of week. If both fields are restricted (i.e., aren't *),",
        "the command will be run when either field matches the current time."
      ] } },
      { p: [
        "That is the whole explanation. The two day fields are alternatives, not conditions, and a field that begins with <code>*</code> — including <code>*/2</code> — counts as unrestricted in Vixie's implementation, so the OR only bites when both fields name concrete days. A Quartz <code>CronTrigger</code> refuses that line outright: it requires <code>?</code> in one of the two day fields, precisely to avoid the ambiguity."
      ] },
      { h: "What that costs, counted on a calendar", p: [
        "Take a line that looks like it means Friday the 13th:"
      ], code: { lines: [
        "0 0 13 * 5  /usr/local/bin/payroll.sh",
        "// every 13th  +  every Friday   (627 runs in 2027-2036)",
        "// not: the 13th that is a Friday (15 runs)"
      ] } },
      { p: [
        "Walk the calendar from 2027-01-01 to 2036-12-31 and count what it actually does. There are 522 Fridays in those ten years and 120 thirteenths; 15 dates are both, so the union is 522 + 120 − 15 = <b>627 runs</b>. The intersection the author meant is <b>15 runs</b>. The job fires 41.8 times for every one intended — a backup, a report, a billing run, with no error message to say so.",
        "The same arithmetic with a weekly line is why this bites quietly: <code>0 3 1 * 1</code> is not \"the first Monday of the month\". It is every Monday, plus the first of every month, and if the job is idempotent nobody notices until the load shows up."
      ] },
      { h: "Three ways to get the AND", table: {
        head: ["Where", "Line", "Meaning"],
        rows: [
          ["crontab, guard inside", "<code>0 0 13 * * [ \"$(date +\\%u)\" = \"5\" ] &amp;&amp; /usr/local/bin/payroll.sh</code>", "runs on the 13th, exits unless it is Friday (ISO weekday 5)"],
          ["systemd timer", "<code>OnCalendar=Fri *-*-13</code>", "the 13th that falls on a Friday — both parts must match"],
          ["script itself", "cron on one field, check the other in code", "works with any cron, and is testable outside cron"]
        ]
      } },
      { p: [
        "The guard in a crontab needs <code>%</code> escaped as <code>\\%</code>, because an unescaped percent in a crontab line is turned into a newline before the shell sees it — the second classic cron mistake, sitting right next to the first.",
        "The systemd form is the one to prefer on a new machine: <code>OnCalendar=</code> combines the day-of-month and day-of-week parts with AND, supports <code>Fri</code> and <code>*-*-13</code> in the same expression, and <code>systemd-analyze calendar 'Fri *-*-13'</code> prints the next runs so the answer is checked rather than assumed."
      ] },
      { h: "Checking a line before it ships", p: [
        "Paste the expression into the [[cron parser|/dev/cron-parser.html]]: it reads the five fields in plain English and prints the next ten run times. For <code>0 0 13 * 5</code> the list alternates between Fridays and the 13th, which is the fastest possible way to see the OR rule with your own schedule. It refuses Quartz's seconds, <code>L</code>, <code>W</code> and <code>#</code> instead of guessing at them, because those mean different things per implementation."
      ] },
      { h: "The other four lines that do not mean what they read", ul: [
        "<b><code>*/5</code> in minutes</b> is every five minutes; <code>*/5</code> in the hour field is every five hours, not five past.",
        "<b><code>0 0 * * 0</code></b> is Sunday in Vixie cron; some crons count Monday as 1 and others as 0, so <code>0</code> and <code>7</code> are both Sunday in Vixie but not everywhere.",
        "<b>No timezone in the line</b>: cron uses the system's zone, so a job that moved with a container image can run at a different hour than it did on the old host.",
        "<b>No seconds</b>: five fields cannot express a run per second, and the shortest interval is one minute — a job that overruns the minute silently overlaps itself."
      ] }
    ],
    faq: [
      { q: "Does cron treat day-of-month and day-of-week as AND or OR?", a: "Vixie cron runs the command when either field matches, so 0 0 13 * 5 runs on every 13th and every Friday, not only on Friday the 13th." },
      { q: "How many runs does 0 0 13 * 5 produce in ten years?", a: "627 runs from 2027, where 15 (Friday the 13ths only) were intended. The two day fields are alternatives, not conditions." },
      { q: "How do you require both a date and a weekday in cron?", a: "Put the day-of-week check inside the job, or use a systemd timer where OnCalendar=Fri *-*-13 means both." },
      { q: "Is the OR rule the same in every cron?", a: "No, and that is the danger. Vixie-derived cron (Debian/Ubuntu cron, cronie on RHEL, most BSDs, and BusyBox in many containers) uses OR; Quartz requires '?' in one of the day fields and throws on a line that sets both. Check the implementation the host actually runs, then check the line with a next-run listing rather than with an assumption." },
      { q: "How do I run a job only on the first Monday of the month?", a: "cron cannot express it in the schedule. Run it on Mondays, and let the job check that the date is 1–7 before doing the work: [ \"$(date +\\%d)\" -le 7 ] || exit 0. In systemd, OnCalendar=Mon *-*-01..07 says it directly." },
      { q: "Why did my job run twice?", a: "Three usual causes, in order: the OR rule above, the same line present in two files under /etc/cron.d and also in a user crontab, or a job that overran its minute and started again while the first copy was still running. The first two show in a next-run listing; the third needs a lock file or a oneshot unit." },
      { q: "Does the day-of-month OR rule apply when one field is an asterisk?", a: "No. If either day field is unrestricted — an asterisk, and in Vixie a field beginning with one such as */2 — the line follows the restricted field alone, which is why 0 0 * * 5 is simply every Friday." }
    ],
    links: [
      { h: "/dev/cron-parser.html", t: "Cron Expression Parser", d: "Five fields in plain English, the next ten run times, and a button builder. Quartz extensions are refused rather than guessed." },
      { h: "/dev/timestamp-converter.html", t: "Unix Timestamp Converter", d: "For the other half of a scheduling bug: an epoch number in a log line turned into a date, in UTC or a named zone." },
      { h: "/dev/date-calculator.html", t: "Date Calculator", d: "Days between two dates, and the weekday of a date — the arithmetic behind a run count like the one above." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-mint-authority-revoked-check",
    group: "solana",
    tag: "Solana · authorities",
    question: "How do I verify a Solana mint authority is revoked without connecting a wallet?",
    shortQ: "Check a Solana mint authority with no wallet",
    title: "Check a Solana Mint Authority Is Revoked — No Wallet",
    desc: "One getAccountInfo call to a public RPC prints mintAuthority, freezeAuthority, supply and decimals. A null mintAuthority means no more can be minted.",
    keywords: "solana mint authority revoked, check mint authority solana, freeze authority null, getAccountInfo jsonParsed mint, verify token without wallet, token-2022 permanent delegate",
    lede: "The mint account is a small piece of public state, and reading it needs no wallet, no signature and no connection — one JSON-RPC call returns the two authorities that decide whether supply can grow and whether your balance can be frozen. The check takes a second; interpreting it honestly takes a little longer.",
    short: [
      { b: "Read the mint account, not a tweet.", t: "<code>getAccountInfo</code> with <code>jsonParsed</code> returns <code>mintAuthority</code> and <code>freezeAuthority</code>. <code>null</code> means the authority has been renounced." },
      { b: "A null mint authority is final.", t: "Setting an authority to null requires the current authority's signature, so once it is null no one can sign it back. Supply can never increase again." },
      { b: "It is not a safety verdict.", t: "No new supply and no freeze does not tell you who holds the supply, whether the pool is locked, or what Token-2022 extensions the mint carries." }
    ],
    blocks: [
      { h: "The call", p: [
        "Every public Solana RPC answers this, and the answer is read-only. Replace the address with the mint you are checking — the mint address, not a pool, not a wallet:",
        "The <code>jsonParsed</code> encoding is what makes this readable. Without it you get 82 bytes of base64 and have to decode the layout yourself; with it, the RPC hands back named fields."
      ], code: { lines: [
        "curl -s https://api.mainnet-beta.solana.com -X POST \\",
        "  -H 'Content-Type: application/json' \\",
        "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getAccountInfo\",",
        "       \"params\":[\"<MINT_ADDRESS>\",{\"encoding\":\"jsonParsed\"}]}'"
      ] } },
      { h: "What comes back", p: [
        "Trimmed from a real response on 10 December 2026, with the address replaced by a placeholder. The fields that matter are the five inside <code>info</code>:"
      ], code: { lines: [
        "{",
        "  \"value\": {",
        "    \"data\": { \"parsed\": { \"info\": {",
        "        \"decimals\": 5,",
        "        \"freezeAuthority\": null,      <- nobody can freeze an account",
        "        \"isInitialized\": true,",
        "        \"mintAuthority\": null,        <- nobody can mint more supply",
        "        \"supply\": \"8799425826482722773\"",
        "      }, \"type\": \"mint\" }, \"program\": \"spl-token\", \"space\": 82 },",
        "    \"owner\": \"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\",",
        "    \"lamports\": 1092343898134",
        "  }",
        "}"
      ] } },
      { p: [
        "Three details in that response are worth naming. <code>owner</code> says which token program the mint belongs to — <code>Tokenkeg…</code> is SPL Token, <code>Tokenz…</code> is Token-2022 with all of its extensions. <code>supply</code> is a string on purpose: it is a <code>u64</code> in raw units, so the human supply is <code>supply ÷ 10^decimals</code>. And <code>rentEpoch</code> at 18446744073709551615 is the RPC's way of writing <code>u64::MAX</code>, meaning the account is rent-exempt."
      ] },
      { h: "What a non-null authority is", p: [
        "If the field holds a base58 address instead of <code>null</code>, that address can still mint — right now. Read it further before you decide what it means, because three different things look the same in this field:"
      ], ul: [
        "<b>A person's wallet</b> can mint on demand. Ask who, and whether anything on chain says they will not.",
        "<b>A program-owned address</b> (a PDA) is minted by code, not by a person: the program's own rules decide when new supply appears. Read the program, not the address.",
        "<b>An SPL Token multisig</b> needs m of n signatures, which is governance rather than a single hand — but it is still an authority, and a null one is still safer by comparison."
      ] },
      { h: "Token-2022: the mint authority is not the whole story", p: [
        "For a mint owned by the Token-2022 program (<code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>), <code>mintAuthority: null</code> closes minting and says little else. The same parsed response carries an <code>extensions</code> array, and several entries change what the mint can do to a holder while every authority reads null:"
      ], table: {
        head: ["Extension", "What it can still do with the authorities revoked"],
        rows: [
          ["<code>permanentDelegate</code>", "a named address can transfer or burn the tokens out of any holder's account, with no signature from the holder"],
          ["<code>transferFeeConfig</code>", "a fee is taken on every transfer, and the fee authority can change the rate up to the cap"],
          ["<code>transferHook</code>", "a program runs on every transfer and can reject it"],
          ["<code>mintCloseAuthority</code>", "the mint account itself can be closed — not a minting power, but a live switch on the token's identity"],
          ["<code>defaultAccountState</code>", "if it is <code>frozen</code>, new token accounts start frozen — and with <code>freezeAuthority</code> null nobody can ever thaw them"]
        ]
      }, p: [
        "A mint with a null mint authority, a permanent delegate and a 5% transfer fee is a token whose supply is fixed and whose holders can still be emptied or taxed. Reading one field and stopping there is how people arrive at the wrong conclusion confidently."
      ] },
      { h: "What the check cannot tell you", ul: [
        "<b>Who holds the supply.</b> A fixed supply sitting in nine wallets is fixed and concentrated; that is a separate read (<code>getTokenLargestAccounts</code>, or a holder table).",
        "<b>Where the liquidity is.</b> Whether the pool is burned or locked is an LP question, not a mint question.",
        "<b>Whether it is worth anything.</b> Authority state says nothing about price, product or intent, and a clean mint cannot stop a 70% drawdown.",
        "<b>Whether the mint address you pasted is the one on the chart.</b> Tickers are not unique; compare the full address, character by character, before reading anything into the result."
      ] },
      { h: "The same check in one script", p: [
        "If you want the three facts without opening a browser, this prints them for any mint. Node 18+ has <code>fetch</code>; nothing else is installed and nothing is signed."
      ], code: { lines: [
        "const rpc = async (method, params) => {",
        "  const r = await fetch('https://api.mainnet-beta.solana.com', {",
        "    method: 'POST', headers: { 'content-type': 'application/json' },",
        "    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })",
        "  });",
        "  const j = await r.json();",
        "  if (j.error) throw new Error(j.error.message);",
        "  return j.result;",
        "};",
        "",
        "const mint = process.argv[2];",
        "const { value } = await rpc('getAccountInfo', [mint, { encoding: 'jsonParsed' }]);",
        "if (!value) throw new Error('no account at that address');",
        "const i = value.data.parsed.info;",
        "",
        "console.log('program  ', value.owner === 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'",
        "  ? 'SPL Token' : 'Token-2022 or another program');",
        "console.log('mint     ', i.mintAuthority ?? 'revoked (null)');",
        "console.log('freeze   ', i.freezeAuthority ?? 'revoked (null)');",
        "console.log('supply   ', Number(i.supply) / 10 ** i.decimals, 'tokens');",
        "console.log('ext      ', Object.keys(i.extensions || {}).join(', ') || 'none');"
      ] } },
      { p: [
        "The public endpoint is rate-limited; for production, point the same body at your own RPC provider's URL. The check itself is one request and costs nothing."
      ] },
      { h: "Reading the same state in a page", p: [
        "The [[token scans|/scan/]] print mint authority, freeze authority, LP and the RugCheck flags for a mint in one place, straight from the public feeds, with the source named under each field. The [[honeypot guide|/guides/how-to-check-solana-token-honeypot.html]] walks the four mechanisms in the order they show up, and the glossary entry for [[authority renounced|/glossary/authority-renounced.html]] says what the renunciation does and does not remove."
      ] }
    ],
    faq: [
      { q: "Can a revoked mint authority ever be restored?", a: "No. SPL Token's setAuthority requires the current authority to sign, and a null authority has no key to sign with, so the field is final. The address cannot be re-created at the same mint either, which is why a null mint authority is treated as a one-way door." },
      { q: "Does checking the authority require a wallet or a connection?", a: "No. getAccountInfo is a read against public state; there is no signature, no wallet and no approval. Any RPC endpoint, any language, one HTTP request — and the same response shape from a browser, a script or a terminal." },
      { q: "Is a token with both authorities revoked safe?", a: "It has no minting and no freeze switch, which are two real hazards removed. It can still have a concentrated supply, a pool nobody locked, a transfer tax, a permanent delegate on Token-2022, or simply no buyers. Revoked authorities answer the contract question and only the contract question." },
      { q: "Why does my response have no parsed info?", a: "Three common reasons: the address is a pool or a wallet rather than a mint, the account was closed (a Token-2022 mint can be, with a mint close authority), or the endpoint rejected jsonParsed. Ask for the raw account first — an 82-byte SPL mint with owner Tokenkeg confirms you have the right kind of address." }
    ],
    links: [
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "Can a sell go through? The honeypot check", d: "The four mechanisms that stop a sale — freeze, transfer hook, transfer tax and a drained pool — and how to read each one free." },
      { h: "/glossary/authority-renounced.html", t: "Glossary: authority renounced", d: "What renouncing a mint or freeze authority removes, and what it leaves in place." },
      { h: "/scan/", t: "Token scans: the authorities beside the risk table", d: "289 tokens with mint authority, freeze authority, holder count and RugCheck's flags on one page each, from public feeds." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-bundle-wallets-vs-organic-buyers",
    group: "solana",
    tag: "Solana · launch forensics",
    question: "How can you tell 40 bundled wallets from real buyers on Solana?",
    shortQ: "40 bundled wallets vs real buyers",
    title: "40 Bundled Wallets or 40 Real Buyers? Six Solana Tells",
    desc: "A bundle is one buyer split across many wallets, and it shows in the funding, not the holder count: one funder, one batch, same slot, synchronised exits.",
    keywords: "solana bundled wallets, detect bundle solana, wallet funding trace, same slot buys, sybil cluster solana, organic buyers vs bundle",
    lede: "Forty wallets at a launch look like demand. A bundle makes them from one address, in one batch, with the same half SOL each — and the on-chain record of that is short, public and cheap to read. The holder count is the last place to look, because a bundle is built to keep it looking healthy.",
    short: [
      { b: "Follow the money, not the count.", t: "A bundle is visible in the first funding transfer of each wallet: one address, one batch, minutes apart. Organic buyers arrive from exchanges, bridges and a hundred unrelated places." },
      { b: "Look for copies, not for size.", t: "Identical buy amounts, the same slot, the same priority fee and the same instruction count are a copied transaction, not forty decisions." },
      { b: "Empty wallets are the tell.", t: "A wallet holding only its token-account deposit plus the token it just bought has done nothing on Solana except this buy." }
    ],
    blocks: [
      { h: "What a bundle is", p: [
        "Solana confirms a block roughly every 400 milliseconds, and a launch team can sign twenty or forty buy transactions in advance and fire them into the first slots. On chain that is forty buyers who all happened to be early. In practice it is one position split forty ways: the team keeps the supply, the holder table fills with wallets, and every chart metric that counts holders reads healthy.",
        "Bundling is not illegal and not always hostile — a launchpad's own pre-buy and a team treasury split look similar. What matters is knowing it happened, and then reading how much of that supply is still held rather than how many wallets hold it."
      ] },
      { h: "Six signals, in the order they become visible", ol: [
        "<b>One funder.</b> Take each early wallet's first inbound transfer — the transaction that paid its fees. Forty wallets funded from one address, in one batch, within a few slots of each other, were made by one hand.",
        "<b>Same slot buys.</b> Their first token purchase lands in the same slot or within two. Organic buyers spread over minutes even when they are fast; a bundle is one signed batch.",
        "<b>Identical size.</b> Forty buys of 0.5 SOL each, or 0.5 / 0.75 / 1.0 in fixed tiers. Real buyers cluster around round numbers too, but their spread is orders of magnitude, not a percentage.",
        "<b>Identical transaction shape.</b> The same compute-unit limit, the same priority fee, the same instruction count and the same account order — a copy-pasted transaction with a different keypair.",
        "<b>Fresh, single-purpose wallets.</b> Balance is the token-account deposit and nothing else; no other token ever touched the wallet; no prior swap, no rent payment, no incoming dust except the funder's.",
        "<b>Synchronised exits.</b> Bundled wallets tend to sell together — same slot, or a descending ladder by amount tier — because one script is driving all of them."
      ] },
      { h: "What the two look like side by side", table: {
        head: ["Signal", "Organic buyer", "Bundled wallet"],
        rows: [
          ["First inbound transfer", "an exchange, a bridge, a friend, a different address each time", "the same address, in one batch"],
          ["Wallet age at buy", "hours to years", "seconds to minutes"],
          ["Wallet balance after buying", "SOL dust, other tokens, history", "exactly the token-account deposit"],
          ["Buy size", "0.08, 0.37, 1.2, 4.9 SOL", "0.5 SOL × 40, or three fixed tiers"],
          ["Priority fee and CU limit", "whatever the wallet's default is", "byte-identical across wallets"],
          ["Sell behaviour", "spread over days, at different prices", "same slot, or one ladder"]
        ]
      } },
      { h: "Reading it with the public RPC", p: [
        "The cheap version of the check takes the largest token accounts, resolves each one's owner, and asks how old that wallet is and how much history it has. A wallet whose signature list is under the page limit returns its very first transaction, and that is where the funder shows up:"
      ], code: { lines: [
        "const RPC = 'https://api.mainnet-beta.solana.com';",
        "const rpc = async (method, params) => {",
        "  const r = await fetch(RPC, {",
        "    method: 'POST', headers: { 'content-type': 'application/json' },",
        "    body: JSON.stringify({ jsonrpc: '2.0', id: 1, method, params })",
        "  });",
        "  const j = await r.json();",
        "  if (j.error) throw new Error(j.error.message);",
        "  return j.result;",
        "};",
        "",
        "(async () => {",
        "  const mint = process.argv[2];",
        "  const top = await rpc('getTokenLargestAccounts', [mint]);",
        "  for (const a of top.value.slice(0, 20)) {",
        "    const acc = await rpc('getAccountInfo', [a.address, { encoding: 'jsonParsed' }]);",
        "    const owner = acc.value?.data?.parsed?.info?.owner || '?';",
        "    const sigs = await rpc('getSignaturesForAddress', [owner, { limit: 1000 }]);",
        "    const first = sigs[sigs.length - 1];",
        "    const hours = first?.blockTime ? Math.round((Date.now() / 1000 - first.blockTime) / 3600) : null;",
        "    console.log([owner, a.uiAmountString, (hours ?? '?') + 'h',",
        "      sigs.length === 1000 ? '1000+ txs (established)' : sigs.length + ' txs'].join('\\t'));",
        "    await new Promise(r => setTimeout(r, 250));   // be kind to a public endpoint",
        "  }",
        "})();"
      ] } },
      { p: [
        "What the output tells you: forty rows whose age is measured in minutes, whose history is two to five transactions, and whose amounts are identical is a bundle. Forty rows with ages in weeks, hundreds of transactions and amounts spread over an order of magnitude is a market. The 1000-transaction flag matters — if the page filled, the wallet is old and active, which is itself an answer.",
        "To see the funder itself, fetch the oldest signature with <code>getTransaction</code> and read the System Program transfer into the wallet: its <code>source</code> is the address that made the wallet. Group twenty wallets by that source and the bundle appears as one row with a count beside it."
      ] },
      { h: "The numbers that make it look accidental", p: [
        "Two constants explain why bundles are cheap to build and easy to miss. A token account needs a rent-exempt deposit — <b>1,488,440 lamports (0.00148844 SOL)</b> for a 165-byte SPL account, as the RPC reported on 10 December 2026 — so forty wallets with their forty token accounts cost about <b>0.06 SOL</b> in deposits, most of which comes back when the accounts close. And a transaction that creates a token account and buys in one go fits comfortably inside one block, so all forty can land in the same slot.",
        "That is why the deposits are a signal rather than a cost: a wallet sitting at exactly its token-account deposit, with nothing else, is a wallet whose only purpose was this buy."
      ] },
      { h: "What the signal does not prove", ul: [
        "<b>It does not prove intent.</b> A launchpad that pre-buys for liquidity, a team split across vesting wallets, and a market maker seeding a pool all look bundled, and none of them is a rug by itself.",
        "<b>It does not predict the exit.</b> Some bundles hold for months; some organic crowds sell in the first hour. The funding pattern tells you who is holding, not what they will do.",
        "<b>It is not the number that matters.</b> Forty wallets holding 3% of supply is a launch mechanic; six wallets holding 55% is the risk. Read the share, then read the wallets.",
        "<b>Holder count is not evidence either way.</b> A count can be inflated by dust to thousands of addresses at almost no cost, and a genuinely popular token can have a modest one."
      ] },
      { h: "Reading the same thing without a script", p: [
        "The [[bundler guide|/guides/how-to-spot-solana-bundler.html]] walks the six signals with the interface for each, the [[sybil-cluster guide|/guides/check-solana-wallet-sybil-cluster.html]] shows how linked wallets are grouped into one cluster, and the [[holder-distribution guide|/guides/read-solana-token-holder-distribution.html]] says what a top-holder table can and cannot tell you. For a single mint, the [[token scan|/scan/]] prints the holder table and the insider-linked wallet count beside the authorities and the pool depth."
      ] }
    ],
    faq: [
      { q: "Can 40 wallets funded by one address be legitimate?", a: "Yes — an airdrop, a launchpad's initial liquidity, a team's vesting split and a market maker's inventory all produce that pattern. The question is not whether one hand funded them but whether the tokens are still there and whether anyone else was allowed in. A bundle that holds 5% and sells slowly is a launch mechanic; one that holds 60% is the risk." },
      { q: "How many bundled wallets is too many?", a: "Wallet count is the wrong measure. Convert it to supply: 40 wallets holding 8% of the float is a nuisance, and 6 wallets holding 40% is an exit waiting for a buyer. Read the percentage of supply, then the share of the pool they could drain." },
      { q: "Does a bundle show up in the holder count?", a: "No — that is the point of splitting one position across many wallets. The holder count rises, the average holding falls, and the token looks distributed. Only the funding trace and the sell pattern show the single hand behind it." },
      { q: "Do I need a paid tool to see this?", a: "No. getTokenLargestAccounts, getAccountInfo and getSignaturesForAddress are standard JSON-RPC methods on any endpoint, including the free public one, and the script above uses only those three. A paid terminal is faster and draws the graph; it is not the only way to see the funder." }
    ],
    links: [
      { h: "/guides/how-to-spot-solana-bundler.html", t: "Spot a Solana bundler: six on-chain checks", d: "The same six signals in long form, with what each one proves and where it stops." },
      { h: "/guides/check-solana-wallet-sybil-cluster.html", t: "Find a sybil cluster", d: "How wallets that look unrelated are grouped into one cluster, and how to read the group rather than the wallet." },
      { h: "/guides/read-solana-token-holder-distribution.html", t: "Read the holder distribution", d: "What a top-holder table tells you, what it hides, and how the float changes the answer." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "base64-vs-base64url-jwt-padding",
    group: "developer",
    tag: "Encoding · JWT",
    question: "Why do JWTs use Base64URL without padding instead of standard Base64?",
    shortQ: "Why a JWT is Base64URL, never Base64",
    title: "Why JWTs Use Base64URL, Not Base64 (and Why the = Is Gone)",
    desc: "A JWT is three Base64URL strings with the padding stripped. The two characters and two equals that differ keep a token intact in a URL and a header.",
    keywords: "base64 vs base64url, jwt padding, base64url no padding, jwt base64 decode error, atob invalid character, rfc 7515 base64url, base64 plus slash url",
    lede: "A JWT looks like Base64 with a strange alphabet, and that is close to what it is: the same 6-bit encoding, with two characters swapped and the padding cut off. Both changes exist for one reason — a token has to pass through a URL, a header and a log line without being altered — and both are the source of the \"invalid character\" errors people hit when they decode one by hand.",
    short: [
      { b: "Two alphabets, four characters apart.", t: "Standard Base64 uses <code>+</code> and <code>/</code> and pads with <code>=</code>. Base64URL uses <code>-</code> and <code>_</code> and drops the padding." },
      { b: "A JWT uses the URL one, always.", t: "RFC 7515 defines each segment as base64url with all trailing <code>=</code> removed, so a token can sit in a query string, a header or a file name unchanged." },
      { b: "Mixing them corrupts the token before you see it.", t: "A <code>+</code> in a query string is read as a space, and <code>atob()</code> refuses <code>-</code> and <code>_</code> outright. The error arrives after the value has already changed." }
    ],
    blocks: [
      { h: "The two alphabets, character for character", p: [
        "Base64 exists to carry arbitrary bytes through a text channel. It has used the same 64 characters since RFC 4648 §4 — <code>A–Z</code>, <code>a–z</code>, <code>0–9</code>, <code>+</code>, <code>/</code> — with <code>=</code> appended to round the last group up to four characters. Those three characters are the only ones a URL, a cookie or a file name can disagree about."
      ], table: {
        head: ["", "Standard Base64 (RFC 4648 §4)", "Base64URL (RFC 4648 §5)"],
        rows: [
          ["characters 62 and 63", "<code>+</code> and <code>/</code>", "<code>-</code> and <code>_</code>"],
          ["padding", "<code>=</code> to a multiple of four", "optional in the standard, omitted in a JWT"],
          ["inside a query string", "<code>+</code> decodes to a space; both characters need percent-encoding", "nothing to escape"],
          ["inside a path segment", "<code>/</code> reads as a new segment", "safe as it stands"],
          ["what a JWT uses", "never", "always"]
        ]
      } },
      { h: "What a JWT's three segments are", p: [
        "A JWT is <code>header.payload.signature</code>. The first two segments are base64url of JSON bytes; the third is base64url of the signature bytes, or empty for <code>\"alg\": \"none\"</code>. Decode the first and you get the algorithm and the type, from 27 bytes:"
      ], code: { lines: [
        "Buffer.from('{\"alg\":\"HS256\",\"typ\":\"JWT\"}').toString('base64url')",
        "// eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9        36 characters, no '=' needed"
      ] } },
      { p: [
        "Thirty-six characters is 27 bytes: every three bytes become four characters, and 27 is a multiple of three, so this segment has no padding to remove. The padding question only appears when the bytes behind a segment are not a multiple of three — which is most of the time for a payload, and rare for a signature."
      ] },
      { h: "The two characters that decide whether a token survives a URL", p: [
        "Take a payload whose bytes happen to produce the two characters Base64URL replaces. This one is 33 bytes, so the standard form pads it as well:"
      ], code: { lines: [
        "const payload = '{\"sub\":\"abc?~\",\"role\":\"admin\"}';",
        "",
        "Buffer.from(payload).toString('base64')",
        "// eyJzdWIiOiJhYmM/fiIsInJvbGUiOiJhZG1pbiJ9       40 characters, one '/'",
        "",
        "Buffer.from(payload).toString('base64url')",
        "// eyJzdWIiOiJhYmM_fiIsInJvbGUiOiJhZG1pbiJ9       40 characters, no '+' and no '/'",
        "",
        "encodeURIComponent('eyJzdWIiOiJhYmM/fiIsInJvbGUiOiJhZG1pbiJ9')",
        "// eyJzdWIiOiJhYmM%2FfiIsInJvbGUiOiJhZG1pbiJ9        %2F: three characters where one was"
      ] } },
      { p: [
        "Put the standard form into a query string unescaped and two things go wrong at once. A server that form-decodes the query turns <code>+</code> into a space — the <code>application/x-www-form-urlencoded</code> rule, not a base64 rule — and the decoder then meets a character that is not in its alphabet. A framework that treats <code>/</code> as a path separator splits the token in half before the route sees it. Percent-encoding fixes both and changes the length, so any code that compares the token to a stored copy, checks its length or splits it at a fixed offset is now looking at a different string."
      ] },
      { h: "Why the padding goes as well", p: [
        "<code>=</code> carries no information. A decoder recovers the byte count from the segment's length modulo four: a remainder of two means one byte, three means two bytes, zero means three. RFC 7515 §2 states the rule for the compact serialization — base64url, all trailing <code>=</code> omitted — because the segments are joined with dots and passed through places where <code>=</code> is noise at best: the value of a query parameter, a cookie, a file name, a log line that is parsed on <code>=</code>. Dropping it is lossless; keeping it is one more character to escape."
      ], code: { lines: [
        "'a'             ->  'YQ=='      'YQ'",
        "'ab'            ->  'YWI='      'YWI'",
        "'abc'           ->  'YWJj'      'YWJj'",
        "'{\"a\":\"~~~\"}'   ->  'eyJhIjoifn5+In0='   'eyJhIjoifn5-In0'"
      ] } },
      { p: [
        "The last line is the whole argument in one value. The standard form is 16 characters and needs <code>%2B</code> and <code>%3D</code> to travel in a URL, which makes it 20; the URL form is 15 characters and travels as it stands."
      ] },
      { h: "What breaks when the two are mixed", ul: [
        "<b><code>atob()</code> refuses both characters.</b> In a browser, <code>atob('eyJhIjoifn5-In0')</code> throws <code>InvalidCharacterError: Invalid character</code>. There is no lenient mode: swap <code>-</code> for <code>+</code>, <code>_</code> for <code>/</code>, restore the padding, then decode.",
        "<b>Node accepts both, which hides the bug.</b> <code>Buffer.from(s, 'base64')</code> decodes Base64URL input without complaint, so a test written in Node passes while the same code in a browser throws. The alphabet is a browser problem first.",
        "<b>Python wants the padding back.</b> <code>base64.b64decode</code> raises <code>binascii.Error: Incorrect padding</code> on a JWT segment; <code>base64.urlsafe_b64decode</code> still wants the length to be a multiple of four unless the value is padded by hand.",
        "<b>Go has two encodings and only one matches a JWT.</b> <code>base64.URLEncoding</code> expects padding, <code>base64.RawURLEncoding</code> does not. Using the first is a <code>DecodeString</code> error on the first segment.",
        "<b>Re-encoding breaks signatures.</b> A signature covers the exact ASCII of <code>header.payload</code>. A verifier that normalises padding or re-encodes before hashing is hashing bytes that were never signed, so a valid token fails and an invalid one can pass."
      ] },
      { h: "Converting in one line each", code: { lines: [
        "// base64 -> base64url",
        "const toUrl = s => s.replace(/\\+/g, '-').replace(/\\//g, '_').replace(/=+$/, '');",
        "",
        "// base64url -> base64, padding restored",
        "const toStd = s => s.replace(/-/g, '+').replace(/_/g, '/')",
        "  .padEnd(Math.ceil(s.length / 4) * 4, '=');",
        "",
        "toUrl('eyJhIjoifn5+In0=')   // 'eyJhIjoifn5-In0'",
        "toStd('eyJhIjoifn5-In0')     // 'eyJhIjoifn5+In0='"
      ] }, p: [
        "Both are pure string operations and both are lossless for well-formed input. Neither is a signature check: a token whose payload you re-encoded is a different byte string, and a verifier that compares signatures will reject it — correct behaviour, not a bug."
      ] },
      { h: "Checking one by hand", p: [
        "The [[Base64 & URL encoder|/dev/base64-url.html]] does both alphabets in both directions and keeps UTF-8 intact, which is the part hand-rolled snippets usually lose; paste a segment and it prints the length and the bytes. The [[JWT decoder|/dev/jwt-decoder.html]] shows the same token as three segments with their lengths, so a segment that is not a multiple of four or that contains a character outside the URL alphabet is visible before the payload is."
      ] }
    ],
    faq: [
      { q: "Why does a JWT use Base64URL instead of standard Base64?", a: "Base64URL replaces + and / with - and _ and drops the = padding, so the token can sit in a URL, header or file name without escaping." },
      { q: "What happens if you decode a JWT with standard Base64?", a: "atob() refuses - and _ outright, and a + in a query string is read as a space, so the token is corrupted before verification." },
      { q: "Which RFC defines JWT segment encoding?", a: "RFC 7515 defines each segment as base64url with all trailing = removed, using the RFC 4648 §5 alphabet." },
      { q: "Is Base64URL just Base64 with a find-and-replace?", a: "Almost: two characters swapped and the padding dropped. The mapping is exact because the alphabets differ only at positions 62 and 63, so a replacement plus a length check is a correct conversion. What it is not is a way to edit a signed token — the signature covers the exact ASCII, and a re-encoded segment is a different string." },
      { q: "Why can't a JWT keep the = padding?", a: "Because the padding is redundant and costs escaping. A decoder knows from the length how many bytes the last group holds, so the equals signs add nothing; and RFC 7515 requires them to be omitted so the token can pass through query strings, cookies and file names untouched. A token with the padding added back is not the token that was issued, and a strict verifier rejects it." },
      { q: "Is the payload encrypted?", a: "No. Both readable segments are plain JSON in a different alphabet, and anyone holding the token can decode them without a key. The signature proves who issued the claims, not who may read them. Encryption is the other format, JWE, which has five segments rather than three." },
      { q: "Why do most tokens I see contain no = at all?", a: "Because the segments that tend to have zero padding are the signature ones: a 32-byte HMAC-SHA-256 signature is 43 base64url characters and a 64-byte Ed25519 signature is 86, and both fill their last group exactly. Padding shows up in the header and payload when their JSON happens to be one or two bytes over a multiple of three — which is common, and is exactly when a hand-written decoder breaks." }
    ],
    links: [
      { h: "/dev/base64-url.html", t: "Base64 & URL Encoder / Decoder", d: "Both alphabets, both directions, UTF-8 safe: standard Base64, Base64URL without padding, and percent-encoding side by side." },
      { h: "/dev/jwt-decoder.html", t: "JWT Decoder", d: "Header, payload and claims with the segment lengths, expiry times in UTC, and a note on the page that nothing has been verified." },
      { h: "/qa/jwt-decode-vs-verify-security.html", t: "Decoding vs verifying a JWT", d: "Why the readable half of a token proves nothing, and what a verifier actually computes." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "unix-timestamp-seconds-vs-milliseconds-bug",
    group: "developer",
    tag: "Time · Unix epoch",
    question: "Why does Date.now() break an API that expects a 10-digit Unix timestamp?",
    shortQ: "Seconds vs milliseconds: the 13-digit bug",
    title: "Why Date.now() Breaks a 10-Digit Unix Timestamp API",
    desc: "Date.now() counts milliseconds, Unix time counts seconds, and JavaScript stores both as the same type. What a 13-digit value does to a 10-digit field.",
    keywords: "date.now seconds, unix timestamp milliseconds vs seconds, 10 digit timestamp, javascript timestamp bug, jwt exp milliseconds, 2038 problem javascript, date.now()/1000",
    lede: "Every timestamp bug of this kind is the same bug: a number that means one thing in milliseconds and another in seconds, sent to a field that cannot tell the difference. The value is not slightly wrong — it is off by a factor of a thousand, which puts it in the year 58910 or in January 1970. What makes it survive review is that both numbers are valid integers.",
    short: [
      { b: "The units differ by a thousand; the type does not.", t: "<code>Date.now()</code> is milliseconds since 1970 — thirteen digits today. Unix time is seconds — ten digits. Both are <code>number</code>, and nothing in a JSON body says which." },
      { b: "The wrong one is not close.", t: "Milliseconds read as seconds land in the year 58910; seconds read as milliseconds land on 21 January 1970. There is no rounding that hides it." },
      { b: "Divide once, floor, keep it an integer.", t: "<code>Math.floor(Date.now() / 1000)</code>. Not <code>| 0</code>: the bitwise operators cut to 32 bits and go negative on 19 January 2038." }
    ],
    blocks: [
      { h: "The same moment, three ways", p: [
        "These three lines were run in Node v22.14.0 on 10 December 2026 at 07:24 KST. They describe one instant, and the only thing between them is a division."
      ], code: { lines: [
        "Date.now()                     // 1796855089861   13 digits, milliseconds",
        "Math.floor(Date.now() / 1000)  // 1796855089      10 digits, seconds",
        "",
        "new Date(1796855089861).toISOString()",
        "// '2026-12-09T22:24:49.861Z'  the same instant, in UTC"
      ] } },
      { h: "What the wrong unit produces at each end", p: [
        "There are four ways to get it wrong, and each has a signature that shows up in a log line long before anyone suspects the unit:"
      ], table: {
        head: ["The value", "The field expects", "What the other side gets"],
        rows: [
          ["<code>1796855089861</code>", "seconds", "26 January 58910. Most validators reject it as out of range; the ones that do not store a date fifty-seven thousand years away"],
          ["<code>1796855089</code>", "milliseconds", "21 January 1970 — the epoch plus twenty days, which looks like a missing value rather than a wrong one"],
          ["<code>1796855089.861</code>", "integer seconds", "a validation error: a payments API asked for an integer and was handed a float, so the request is refused rather than rounded"],
          ["<code>1796855089861</code>", "a JWT <code>exp</code>", "a token that expires in the year 58910, so every <code>now &lt; exp</code> check passes and the token never expires at all"]
        ]
      } },
      { p: [
        "The last row is the expensive one. An expiry in milliseconds is not rejected by most JWT libraries — it is a number, it is in the future, and it is compared to a clock that counts seconds. The token works, which is why nobody looks, and it keeps working after it should have stopped."
      ] },
      { h: "Why JavaScript makes it easy to get wrong", p: [
        "A timestamp is the one field whose unit is invisible in the value. <code>typeof</code> says <code>number</code> for both, <code>JSON.stringify</code> writes both as bare digits, and a schema of <code>type: integer</code> accepts both, because 1.7 billion and 1.7 trillion are both integers. Nothing fails at the boundary — the units only disagree later, in behaviour:",
        "A column that mixes the two sorts with every millisecond value above every second value, so the newest rows are not at the top. A cache key built from seconds and compared against milliseconds never matches, so nothing is ever a hit. A range query on a seconds index and a millisecond bound returns nothing, and the empty result looks like a data problem."
      ] },
      { h: "Where the boundaries are", table: {
        head: ["Boundary", "Value", "Date"],
        rows: [
          ["seconds leave ten digits", "10,000,000,000", "20 November 2286"],
          ["milliseconds leave thirteen digits", "10,000,000,000,000", "20 November 2286"],
          ["32-bit signed seconds end", "2,147,483,647", "19 January 2038, 03:14:07 UTC"],
          ["<code>2147483648 | 0</code>", "<code>-2147483648</code>", "the day after that boundary, as a 32-bit integer, is in 1901"]
        ]
      }, p: [
        "The last row is why <code>Date.now() / 1000 | 0</code> is a bug with a date on it. JavaScript's bitwise operators convert their operands to 32-bit signed integers, so the expression is correct until 3:14:07 on 19 January 2038 and then returns a negative number — a timestamp before the epoch. <code>Math.floor</code> has no such limit, and the two are the same length to type."
      ] },
      { h: "The conversions worth keeping", code: { lines: [
        "const toSeconds = (ms = Date.now()) => Math.floor(ms / 1000);",
        "const toMillis  = (s) => s * 1000;",
        "",
        "toSeconds(1796855089861)   // 1796855089",
        "toMillis(1796855089)       // 1796855089000",
        "new Date(toMillis(1796855089)).toISOString()",
        "// '2026-12-09T22:24:49.000Z'"
      ] }, p: [
        "<code>Math.floor</code>, not <code>Math.round</code>: rounding up puts the value up to a second in the future, and an <code>iat</code> or <code>nbf</code> one second ahead is rejected by a verifier whose clock skew allowance is zero. For any instant after 1970 the two differ only in that last half second — which is the one a login can land in."
      ] },
      { h: "The fix that has no units at all", p: [
        "If you control both ends, send a string. ISO 8601 — <code>2026-12-09T22:24:49Z</code> — carries its unit in its shape, sorts lexicographically, parses in every language, and cannot be confused for a different unit because there is no number to divide. It costs twenty bytes instead of ten and it gives up cheap arithmetic, which is the trade: a timestamp is usually stored and displayed, not added to.",
        "For an API you do not control, convert at the boundary and name the unit in the field: <code>created_at_s</code> is ugly and unambiguous, and an unambiguous name has ended more of these bugs than any comment."
      ] },
      { h: "Reading a timestamp you were handed", p: [
        "Paste it into the [[timestamp converter|/dev/timestamp-converter.html]]: ten digits are read as seconds, thirteen as milliseconds, and both interpretations are printed rather than one being guessed. When one reading is 1970 and the other is this year, the direction of the mistake is obvious from a single glance — which is usually all a log line gives you."
      ] }
    ],
    faq: [
      { q: "How many digits is a Unix timestamp?", a: "Ten for seconds until 20 November 2286, thirteen for milliseconds over the same period, and nineteen for nanoseconds, which some systems already store. Digit count is a heuristic and not a rule: 1,000,000,000 is a valid ten-digit second (September 2001) and a valid thirteen-digit millisecond (January 1970)." },
      { q: "Does Date.now() ever return seconds?", a: "No. It is defined as milliseconds since the Unix epoch in every engine, and the behaviour does not vary by browser or Node version. What does vary is the system clock: a machine whose clock is wrong returns a wrong number of the same length, which is a different bug with the same symptom." },
      { q: "Why is my token rejected as used before issued?", a: "Usually because iat or nbf is in milliseconds. The verifier compares seconds, the value is a thousand times larger, so it is in the future and the check fails. The same mistake on exp has the opposite symptom: the token is accepted long after it should have expired." },
      { q: "What about performance.now()?", a: "A different clock entirely: milliseconds since the page loaded, monotonic, and unrelated to 1970. It is the right clock for measuring a duration and the wrong one for a timestamp, and mixing it into a stored date produces an offset that grows with uptime." }
    ],
    links: [
      { h: "/dev/timestamp-converter.html", t: "Unix Timestamp Converter", d: "Seconds or milliseconds in either direction, in UTC or a named zone, with both readings printed when the unit is ambiguous." },
      { h: "/dev/date-calculator.html", t: "Date Calculator", d: "Days between two dates and the weekday of a date — the arithmetic behind a run count or an expiry you are checking by hand." },
      { h: "/qa/jwt-decode-vs-verify-security.html", t: "JWT decode vs verify", d: "Where exp, nbf and iat are read, what the verifier compares, and why a decoded claim is not a trusted one." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "uuid-v4-collision-and-crypto-randomuuid",
    group: "developer",
    tag: "Randomness · UUID",
    question: "Is Math.random() safe for generating UUIDs, and what does crypto.randomUUID() do differently?",
    shortQ: "Math.random() UUIDs vs crypto.randomUUID()",
    title: "Math.random() vs crypto.randomUUID(): UUID Collisions",
    desc: "A v4 UUID holds 122 random bits. Math.random() is not a source for them: it is predictable and seeded from little entropy. What crypto.randomUUID() uses.",
    keywords: "math.random uuid, crypto.randomuuid, uuid v4 collision probability, uuid v4 bits, javascript uuid secure, randomuuid polyfill, uuid predictability",
    lede: "A version 4 UUID is 122 random bits in a fixed costume, and every question about it is really a question about where those bits came from. Math.random() gives you a fast generator whose state can be worked out from its output; crypto.randomUUID() asks the operating system for bytes. The strings look identical, which is the whole difficulty.",
    short: [
      { b: "A v4 UUID is 122 random bits.", t: "128 bits with six fixed: four for the version, two for the variant. The other 122 are supposed to come from a cryptographic random source." },
      { b: "Math.random() is not one.", t: "It is a fast PRNG — V8 uses xorshift128+ — whose state can be recovered from a handful of outputs, so the UUIDs it makes are predictable, not merely unlikely to collide." },
      { b: "crypto.randomUUID() is the one right call.", t: "It fills 16 bytes from the operating system, sets the version and variant bits, and returns the string. In a browser it exists only in a secure context." }
    ],
    blocks: [
      { h: "Which bits are actually random", table: {
        head: ["Position", "Value", "What it is"],
        rows: [
          ["13th hex digit", "<code>4</code>", "the version — 4 bits fixed"],
          ["17th hex digit", "<code>8</code>, <code>9</code>, <code>a</code> or <code>b</code>", "the variant, 10xx — 2 bits fixed"],
          ["the other 120 hex bits", "anything", "122 bits of randomness, in 30 hex digits"]
        ]
      }, p: [
        "The shape is <code>xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx</code>. A string with a <code>4</code> in the thirteenth digit and one of <code>8</code>–<code>b</code> in the seventeenth is at least shaped like a v4; a generator that puts anything else there is not producing one, and no amount of length-checking will notice."
      ] },
      { h: "The collision arithmetic, which is the easy part", code: { lines: [
        "2^122                                  // 5.3169e36 possible values",
        "P(collision) ~ n^2 / (2 * 2^122)",
        "",
        "n = 10^6 ids    ->  1 in 10^25",
        "n = 10^9 ids    ->  1 in 10^19",
        "n = 10^12 ids   ->  1 in 10^13",
        "n = 10^15 ids   ->  1 in 10^7"
      ] }, p: [
        "For any table a person will fill, the answer is no. A billion rows in a 122-bit space is a one-in-ten-quintillion event; the number becomes worth a glance past a trillion, where the birthday bound brings it to one in ten trillion. The comparison that matters is with the alternative: a 64-bit random id has 1.8 × 10^19 values and meets the same bound at a few billion rows, which is why 64-bit ids need a uniqueness check and 122-bit ones do not."
      ] },
      { h: "What Math.random() actually gives you", p: [
        "<code>Math.random()</code> returns a double in [0, 1) with 52 bits of mantissa, so one call is one 52-bit draw, and it is not seeded from the operating system's entropy the way a CSPRNG is: the engine seeds a small state at startup and runs a fast generator over it. V8 has used xorshift128+ since 2015, and that generator has been shown to be reconstructible from a handful of consecutive outputs, after which every future value follows.",
        "So a UUID assembled from <code>Math.random()</code> has two problems at once. Its unpredictability is capped by the generator's seed rather than by 122 bits, and its output is a function of a state an attacker who has seen a few of your ids can continue. Collisions were never the risk here; guessing was."
      ], code: { lines: [
        "const hex = n => Array.from({ length: n }, () => Math.floor(Math.random() * 16).toString(16)).join('');",
        "const naiveId = () => [hex(8), hex(4), '4' + hex(3),",
        "  '89ab'[Math.floor(Math.random() * 4)] + hex(3), hex(12)].join('-');"
      ] }, p: [
        "That function returns a string that passes every format check: version digit in place, variant correct, 36 characters. Nothing outside it can tell that the 122 bits behind those digits came from a generator with a 128-bit state and a predictable future."
      ] },
      { h: "What crypto.randomUUID() does instead", code: { lines: [
        "const { randomUUID } = require('node:crypto');",
        "",
        "randomUUID()",
        "// '06f0145c-aaa7-439a-9dc5-c83b1d2ecec2'   13th digit 4, 17th digit 9"
      ] }, p: [
        "It asks the platform for 16 random bytes — <code>getrandom(2)</code> on Linux, <code>BCryptGenRandom</code> on Windows, <code>SecRandomCopyBytes</code> on Apple platforms — then sets the version nibble to <code>4</code>, the two variant bits to <code>10</code>, and formats the result. In a page it is <code>crypto.randomUUID()</code>, defined only in a secure context: on plain <code>http://</code> it is <code>undefined</code>, as is <code>crypto.subtle</code>. It has shipped since Chrome 92, Firefox 95 and Safari 15.4, and in Node since 14.17.",
        "Because it cannot be seeded, it also cannot be made reproducible. A test that asserts a fixed UUID is testing the wrong thing; inject the id, or stub the function."
      ] },
      { h: "Where randomUUID() is missing", ul: [
        "<b>Older Node, or a page on http:</b> build the bytes yourself with <code>crypto.randomBytes(16)</code> or <code>crypto.getRandomValues(new Uint8Array(16))</code> — the second works in a non-secure context, which is why the polyfill still runs there — then set <code>b[6] = (b[6] &amp; 0x0f) | 0x40</code> and <code>b[8] = (b[8] &amp; 0x3f) | 0x80</code> and format the hex.",
        "<b>A library:</b> the <code>uuid</code> package's <code>v4()</code> uses the same CSPRNG and is the usual polyfill. Read what it falls back to: a version that quietly uses <code>Math.random()</code> in an old browser hands you the weak id without a warning.",
        "<b>Never:</b> a <code>Math.random()</code> fallback for anything a person can use to reach another person's data. A predictable session id or reset token is an account takeover, not a duplicate row.",
        "<b>Not a UUID, but worth knowing:</b> v7 and ULID put a millisecond timestamp in the leading bits, so they sort by creation time and index better — at the cost of publishing when each row was made."
      ] },
      { h: "Checking the id you were handed", p: [
        "Version and variant are two characters, and both are checks. If the thirteenth hex digit is not <code>4</code>, the string is not a v4; if the seventeenth is not one of <code>8 9 a b</code>, it did not come from a compliant generator. Either is worth a look before the value goes into a <code>UNIQUE</code> column or a session table. The [[UUID & hash tool|/dev/uuid-hash.html]] parses the string, names the version and variant and prints the bytes, and it will hash text or a file if you want to compare two ids by digest instead of by eye."
      ] }
    ],
    faq: [
      { q: "How likely is a UUID v4 collision?", a: "For a trillion ids, about one in ten trillion; for a billion, about one in ten quintillion. The birthday bound is n²/(2·2^122), and it applies per shared space — two services that generate ids independently and merge their tables are drawing from the same 122 bits." },
      { q: "Is Math.random() good enough for a temporary id?", a: "For a value nobody gains anything from guessing — a cache key, a DOM id, a scratch filename — it is fine and fast. For anything that grants access, can be guessed from a neighbouring value, or becomes a primary key you rely on, use the CSPRNG. The distinction is what the value protects, not how long it lives." },
      { q: "Why is crypto.randomUUID undefined on my page?", a: "Secure context. It is exposed only on https and on localhost; on plain http the property is missing rather than failing when called. crypto.getRandomValues is available in both contexts, which is why a polyfill built on it still works where randomUUID does not." },
      { q: "Are UUIDs sortable?", a: "Not v4: the bits are random by design, so inserts scatter across the index and each new id sorts somewhere random. v7 and ULID put a timestamp in the front, so they sort by creation time; the trade is that anyone holding one can read when the row was created." }
    ],
    links: [
      { h: "/dev/uuid-hash.html", t: "UUID & Hash Tool", d: "Generates UUIDs, reads the version and variant of one you paste, and hashes text or a file with SHA-1, SHA-256 or SHA-512." },
      { h: "/dev/base64-url.html", t: "Base64 & URL Encoder / Decoder", d: "For the other half of an id problem: the bytes behind a token or a hash, both alphabets, without padding surprises." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "Why JSON.parse() corrupts 18-digit IDs", d: "The other way an identifier changes on the way through a JavaScript client, and why the fix belongs at the parse." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-freeze-authority-honeypot-risk",
    group: "solana",
    tag: "Solana · authorities",
    question: "What happens when a Solana token keeps its freeze authority enabled?",
    shortQ: "A live freeze authority, and what it can do",
    title: "Solana Freeze Authority Left On: What It Can Do | AutoCat",
    desc: "A live freeze authority can freeze any token account of the mint — a buyer's, or the pool's vault — while the chart keeps printing buys. How to read it free.",
    keywords: "solana freeze authority, freeze authority honeypot, spl token frozen account, token-2022 freeze authority, check freeze authority solana, freezeAuthority null, default account state frozen",
    lede: "On Solana a honeypot is not clever code. It is one field in the mint account, and the instruction that uses it is part of the token program every token already runs. A freeze authority that is still set can stop any account of that mint from moving its tokens, at any moment, without touching the price or the pool.",
    short: [
      { b: "One address can stop any account of the mint.", t: "The freeze authority calls <code>FreezeAccount</code> on any token account of that mint. The balance stays, and the owner can no longer send, receive or burn it." },
      { b: "That is the cheapest honeypot on Solana.", t: "There is no contract to write: buys land normally, and a sell fails once the account is frozen. Freezing the pool's token vault stops every seller at once." },
      { b: "A live authority is not proof of a scam.", t: "USDC keeps one on purpose. The question is who holds the address, what the token is for, and whether anyone still can revoke it." }
    ],
    blocks: [
      { h: "The field, in the mint account", p: [
        "The freeze authority is one field of the mint account: public, one request, no wallet. This is the USDC mint as a public RPC answered it on 10 December 2026:"
      ], code: { lines: [
        "curl -s https://api.mainnet-beta.solana.com -X POST \\",
        "  -H 'Content-Type: application/json' \\",
        "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getAccountInfo\",",
        "       \"params\":[\"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v\",{\"encoding\":\"jsonParsed\"}]}'"
      ] } },
      { code: { lines: [
        "\"info\": {",
        "  \"decimals\": 6,",
        "  \"freezeAuthority\": \"7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar\",",
        "  \"isInitialized\": true,",
        "  \"mintAuthority\": \"BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG\",",
        "  \"supply\": \"8780395282135792\"",
        "},",
        "\"program\": \"spl-token\", \"space\": 82"
      ] }, p: [
        "Two fields decide the answer. Both are addresses here, because a regulated dollar needs to mint against deposits and to block an address its compliance policy names — that is the legitimate use, and it is why an authority alone is not a verdict. <code>space: 82</code> is the original SPL Token layout; a Token-2022 mint is several hundred bytes and carries an <code>extensions</code> array beside these fields."
      ] },
      { h: "What a frozen account can and cannot do", ul: [
        "<b>The balance stays.</b> An explorer shows the same amount, the owner is unchanged, and nothing is burned or moved. The tokens are not taken; they are held in place.",
        "<b>The owner cannot move them.</b> The token program refuses transfers out and burns, and the account cannot be closed unless its balance is already zero. The frozen state is enforced by the program, not advised by it.",
        "<b>Only the authority can undo it.</b> <code>ThawAccount</code> must be signed by the freeze authority. If the field is <code>null</code>, a frozen account can never be thawed — which is why revocation is a one-way door and a frozen account under a revoked authority is a locked one.",
        "<b>It is per account.</b> The authority freezes one token account at a time, so it can leave the market working for everyone except the wallets it picks."
      ] },
      { h: "The honeypot, step by step", ol: [
        "<b>You buy.</b> Transfers in work, the price ticks and nothing in the chart looks wrong.",
        "<b>The account is frozen.</b> One <code>FreezeAccount</code> instruction, and the tokens are still visible in the wallet but no longer movable.",
        "<b>The sell fails.</b> The transfer out of your account returns a token-program error — <code>AccountFrozen</code> — and the only exit is a thaw the authority has no reason to sign."
      ] },
      { p: [
        "Two versions are worth telling apart. Freezing individual buyers is targeted and quiet: it can be aimed at the wallets that bought the most, while the rest of the market keeps trading and the chart keeps confirming the story. Freezing the pool's own token vault is blunt and total: every sell through that pool fails for every holder at once, while the other side of the pool is untouched, because SOL and USDC in the vault are not accounts of this mint."
      ] },
      { h: "Who holds the address matters more than whether it exists", table: {
        head: ["The authority is", "What that usually means"],
        rows: [
          ["a regulated issuer's wallet", "the compliance switch is real policy — USDC, USDT and PYUSD all keep one"],
          ["an SPL Token multisig", "m-of-n governance, and revocation needs the same threshold — which is why it rarely happens"],
          ["a program-derived address", "minting and freezing are done by code; read the program's rules, not the address"],
          ["one wallet with no history or docs", "on a memecoin the exit is in someone's hand; price it as a sell risk"],
          ["<code>null</code>", "nobody can freeze anything, ever again"]
        ]
      } },
      { h: "Revocation is irreversible, and that is the point", p: [
        "<code>SetAuthority</code> with <code>AuthorityType::FreezeAccount</code> and a <code>None</code> authority has to be signed by the current authority, and afterwards there is no key that can sign it back. A mint with a null freeze authority cannot have an account frozen — a guarantee that costs the issuer a compliance tool and buys every holder the certainty that nobody can lock them. That trade is why \"freeze authority: revoked\" appears in almost every rug report, and why a live one on a token with no regulated purpose is a red flag rather than a neutral fact."
      ] },
      { h: "The Token-2022 case where revoked is not enough", p: [
        "A Token-2022 mint can carry a <code>defaultAccountState</code> extension. Set it to <code>frozen</code> and every new token account starts frozen; revoke the freeze authority afterwards and nobody can thaw them. That mint has a null authority, a fixed supply and no working exit for anyone who arrives after the change — the worst combination, because every field a checklist reads looks clean. The [[mint authority answer|/qa/solana-mint-authority-revoked-check.html]] walks the extension list, and the [[Token-2022 guide|/guides/token-2022-freeze-authority-risks.html]] gives each extension its own paragraph."
      ] },
      { h: "Reading it, then testing it", p: [
        "The read is one RPC call and the interpretation is two lines:"
      ], code: { lines: [
        "const { value } = await rpc('getAccountInfo', [mint, { encoding: 'jsonParsed' }]);",
        "const i = value?.data?.parsed?.info;",
        "",
        "console.log(i.freezeAuthority ?? 'revoked (null)');",
        "console.log(value.owner === 'TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA'",
        "  ? 'SPL Token' : 'Token-2022 — read its extensions as well');"
      ] }, p: [
        "A field cannot prove an exit, though. The authority can be used selectively and later, after you have bought, and a token that has never frozen anyone is not a token that cannot. The [[honeypot guide|/guides/how-to-check-solana-token-honeypot.html]] puts this check first and then does the thing that settles it: a tiny buy and an immediate sell. On a token whose freeze authority is live, that round trip is the only evidence that means anything."
      ] }
    ],
    faq: [
      { q: "Can the freeze authority take my tokens?", a: "No. It cannot move or burn them; it can freeze the account so that nothing moves. Moving tokens out of an account that is not yours needs a different permission — a delegate you granted, or Token-2022's permanent delegate, which is a separate extension and a much larger risk." },
      { q: "Can a frozen account still receive tokens?", a: "Treat it as closed in both directions. The token program rejects transfers out of a frozen account and the current Solana documentation says it cannot receive or burn either; older descriptions saying it can still receive predate that guidance. Either way, nothing you hold there can leave, which is the part that matters." },
      { q: "Is a live freeze authority always a red flag?", a: "No. A regulated stablecoin or a tokenised fund keeps one because compliance requires the ability to block an address, and USDC, USDT and PYUSD all do. On a memecoin with no regulated purpose there is no reason for the switch to exist, and the holder's only protection is that the key is not used — which is not a protection." },
      { q: "Can it be revoked later?", a: "Only by the current authority, whose signature is the last one it will ever need to give. If the authority is a multisig, revocation needs the threshold. If it is a program, the program's code decides, and a token whose authority is a program is only as safe as that program never calling FreezeAccount." }
    ],
    links: [
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "Can a sell go through? The honeypot check", d: "The four mechanisms that stop a sale — freeze, transfer hook, transfer fee and a drained pool — and the round trip that proves an exit." },
      { h: "/guides/token-2022-freeze-authority-risks.html", t: "Token-2022 freeze authority risks", d: "Every extension on a Token-2022 mint, what it can do to a holder, and which of them survives a revoked authority." },
      { h: "/qa/solana-mint-authority-revoked-check.html", t: "Check a mint authority with no wallet", d: "The same one-call read for the other authority, and the extension list that changes what a null field means." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-token-2022-transfer-fee-extension",
    group: "solana",
    tag: "Solana · Token-2022",
    question: "How does a Token-2022 transfer fee take a cut out of every swap?",
    shortQ: "The Token-2022 transfer fee, priced",
    title: "Token-2022 Transfer Fee: The Tax on Every Swap | AutoCat",
    desc: "A Token-2022 mint can withhold a fee from every transfer — 3% on each leg of a round trip is 5.91% gone, with no fee wallet on the chart. How to price it.",
    keywords: "token-2022 transfer fee, solana transfer fee extension, transferFeeConfig, solana hidden fee token, token-2022 3% fee, withheld amount solana, token extensions fee",
    lede: "A transfer fee is the one Token-2022 extension that takes money from a trade without ever looking like a fee: it is charged by the token program on every transfer, on both sides of a round trip, and it is withheld inside accounts rather than paid to an address you can watch. The mint can have every authority revoked and still charge it.",
    short: [
      { b: "The fee is taken by the token program.", t: "On every transfer of a mint with the <code>TransferFeeConfig</code> extension, a basis-point rate of the amount is withheld, capped by a maximum fee in raw token units." },
      { b: "Both legs pay.", t: "Buying moves tokens to you and selling moves them out; at 3% each, a round trip loses 5.91% before slippage. A route through two pools pays the fee twice more." },
      { b: "The cap can be no cap at all.", t: "On the mint read below the maximum fee is 1,000,000,000 tokens against a supply of 988,349,041 — so only the rate limits it, and the rate is 3%." }
    ],
    blocks: [
      { h: "The extension, read from a live mint", p: [
        "This is the NEARKAT mint, <code>6UtY9iTZMQQ5QZVrbzFnNaJntV7oySm9k97mvwnuZcxr</code>, as a public RPC returned it on 10 December 2026. Both authorities are revoked, which is the part most people stop reading at:"
      ], code: { lines: [
        "\"mintAuthority\": null,",
        "\"freezeAuthority\": null,",
        "\"decimals\": 6,",
        "\"supply\": \"988349041240566\",",
        "\"extensions\": [",
        "  { \"extension\": \"metadataPointer\", \"state\": { ... } },",
        "  { \"extension\": \"transferFeeConfig\", \"state\": {",
        "      \"transferFeeConfigAuthority\": \"C4Ly47vCPNNyG24uMcAHhAWGCDyh7sAJAmKgRpj87Xfe\",",
        "      \"withdrawWithheldAuthority\": \"5KXDF6QnqhBj72hDtJNkkpFaQVUfbFXNybMsp3DiK6tD\",",
        "      \"withheldAmount\": 51092136133,",
        "      \"olderTransferFee\": { \"epoch\": 1029, \"maximumFee\": 1000000000000000, \"transferFeeBasisPoints\": 300 },",
        "      \"newerTransferFee\": { \"epoch\": 1029, \"maximumFee\": 1000000000000000, \"transferFeeBasisPoints\": 300 }",
        "  } }",
        "]",
        "// program: spl-token-2022, space: 513"
      ] } },
      { p: [
        "Two details on the same response are the first tell. <code>program: spl-token-2022</code> with <code>space: 513</code> says this is not the original token program — an SPL mint is 82 bytes and has no room for extensions. And <code>extensions</code> is an array of <code>{ extension, state }</code> objects, not an object keyed by name, so <code>Object.keys(info.extensions)</code> hands you indices: the entry has to be found by its <code>extension</code> field."
      ] },
      { h: "What each field decides", table: {
        head: ["Field", "In this mint", "What it means"],
        rows: [
          ["<code>transferFeeBasisPoints</code>", "<code>300</code>", "3.00% of the transferred amount — the unit is 0.01%, and the ceiling is 10,000"] ,
          ["<code>maximumFee</code>", "<code>1000000000000000</code>", "1,000,000,000 tokens at six decimals: a cap in raw units, not in dollars"],
          ["<code>olderTransferFee</code> / <code>newerTransferFee</code>", "the same rate, epoch 1029", "a pending change is a second rate with a future epoch; the newer one applies once the chain reaches it"],
          ["<code>transferFeeConfigAuthority</code>", "a wallet", "can change the rate, up to 100%"],
          ["<code>withdrawWithheldAuthority</code>", "a wallet", "moves the withheld fees to a token account of its choosing"],
          ["<code>withheldAmount</code>", "<code>51092136133</code>", "51,092.136133 tokens already taken and not yet withdrawn"]
        ]
      } },
      { h: "The arithmetic, and why the cap is decoration", code: { lines: [
        "supply          988,349,041.240566 tokens    (988349041240566 / 10^6)",
        "maximum fee   1,000,000,000        tokens    (1000000000000000 / 10^6)",
        "cap binds at 33,333,333,333        tokens    (max / 0.03) — 33x the supply",
        "",
        "3% of 10,000  =  300",
        "round trip    0.97 x 0.97 = 0.9409        ->  5.91% gone",
        "break even    1 / 0.9409  = 1.0628        ->  the price must rise 6.28%"
      ] }, p: [
        "The cap never binds here: at 3% you would have to move 33 billion tokens — thirty-three times the entire supply — to reach it. So the rate is the whole story and the maximum fee is decoration. That is the common shape on these mints: a cap set high enough to look like a protection and far too high to protect anything."
      ] },
      { h: "Why nothing on the chart shows it", p: [
        "The fee is not sent to a wallet. It is withheld in the recipient's token account, tracked there as <code>TransferFeeAmount.withheldAmount</code>, and only later harvested to the mint and withdrawn by the authority. There is no recurring transfer to a fee address, no balance that grows on an explorer, no line on a price chart. The price you see is the price the pool traded at, not the amount that reached your account — and the difference is a percentage of every trade, invisible in the candle and visible in the balance."
      ] },
      { h: "How it changes an actual swap", ul: [
        "<b>The buy delivers less than quoted.</b> A router that does not model the extension quotes the pool's output, and the token program deducts the fee from what arrives. The shortfall is reported as slippage, so the fee gets blamed on the market.",
        "<b>A sell can fail outright.</b> The transfer into the pool is reduced by the fee, so a router that assumed the full amount lands under its minimum-out and the transaction fails — and the failure costs a priority fee.",
        "<b>Every hop pays.</b> A route through two pools with this token is two transfers, and the fee is charged per transfer rather than per trade.",
        "<b>Moving between your own accounts pays too.</b> Only a transfer to the same account is exempt; a transfer between two of your wallets is a transfer like any other.",
        "<b>The rate can rise later.</b> The config authority can set a new rate at any time; it takes effect two epochs later, and the second <code>TransferFee</code> in the response is where a rate that has not started yet appears."
      ] },
      { h: "Reading it before you swap, in one script", code: { lines: [
        "const { value } = await rpc('getAccountInfo', [mint, { encoding: 'jsonParsed' }]);",
        "const info = value.data.parsed.info;",
        "const ext = (info.extensions || []).find(e => e.extension === 'transferFeeConfig');",
        "",
        "if (!ext) console.log('no transfer fee');",
        "else {",
        "  const f = ext.state.newerTransferFee;",
        "  const rate = f.transferFeeBasisPoints / 100;",
        "  const cap = Number(f.maximumFee) / 10 ** info.decimals;",
        "  console.log(rate + '% per transfer, capped at ' + cap + ' tokens');",
        "  console.log('round trip: ' + ((1 - (1 - rate / 100) ** 2) * 100).toFixed(2) + '%');",
        "}"
      ] }, p: [
        "Two lines of that matter more than the rest. Read <code>newerTransferFee</code> when the two rates differ, because that is the one that will apply at its epoch. And convert <code>maximumFee</code> with the mint's own decimals: the number in the response is raw units, and reading <code>1000000000000000</code> as tokens is off by a factor of a million."
      ] },
      { h: "Adding it to the cost of a trade", p: [
        "A transfer fee belongs in the same sum as price impact, pool fee and priority fee, because it is charged whether or not the trade wins. Three percent each way is 5.91% for the round trip, and a 6.28% move is needed before the position is level. On a token with a 0.5% rate that is noise; at 3% it is the largest line in the sum; at the 100% ceiling the token is not transferable in any useful sense, whatever the chart says its price is.",
        "The [[Token-2022 extension guide|/guides/token-2022-freeze-authority-risks.html]] gives each extension its own paragraph, and the [[honeypot guide|/guides/how-to-check-solana-token-honeypot.html]] treats a near-maximum fee as one of the four ways a sell is blocked — the same field, read for a different reason."
      ] }
    ],
    faq: [
      { q: "Is a transfer fee the same as a pool fee?", a: "No. A pool fee is charged by the AMM on the swap; the transfer fee is charged by the token program on the token transfer itself, so it also applies to a plain wallet-to-wallet send, and it is charged on top of the pool's fee rather than instead of it." },
      { q: "Can I avoid it by routing differently?", a: "Only by not transferring the token. Every transfer of that mint withholds the fee, so another pool or a direct send does not avoid it. A router that models the extension quotes you an honest price, which changes what you see, not what you pay." },
      { q: "Who gets the money?", a: "The withdraw authority moves it to a token account of its choosing. The mint's withheld total and each account's withheld balance are public, so how much has been taken is readable even when the destination wallet is not." },
      { q: "Does revoking the mint and freeze authorities remove the fee?", a: "No. transferFeeConfigAuthority and withdrawWithheldAuthority are separate from the mint and freeze authorities, and the mint above has both of those revoked and still charges 3%. Only the fee config authority can change the rate, so revoking it freezes the rate where it stands — which is better than a live one and not the same as zero." }
    ],
    links: [
      { h: "/guides/token-2022-freeze-authority-risks.html", t: "Token-2022 extensions and their risks", d: "Freeze authority, permanent delegate, transfer fee and transfer hook, each with what it can do and how much it should worry a buyer." },
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "Can a sell go through? The honeypot check", d: "A fee near the maximum is one of the four ways a sell is blocked; this is the order to check them in." },
      { h: "/qa/solana-mint-authority-revoked-check.html", t: "Check a mint authority with no wallet", d: "The one-call read of mint and freeze authority, and the extension table for the Token-2022 mints where they are not the whole story." }
    ]
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: "jwt-exp-nbf-timezone-utc-bug",
    group: "developer",
    tag: "JWT · NumericDate",
    question: "Why does a JWT expire the instant it is issued?",
    shortQ: "Why a JWT expires the moment it is issued",
    title: "Why a JWT Expires at Once: exp, nbf and UTC | AutoCat",
    desc: "JWT exp, nbf and iat are integer seconds since 1970-01-01 UTC, with no timezone. Four unit and clock mistakes that make a valid token fail.",
    keywords: "jwt exp milliseconds, jwt nbf not active, jwt exp timezone, jsonwebtoken clockTolerance, jwt clock skew leeway, token expires immediately, numericdate seconds, jwt iat utc",
    lede: "A token signed a second ago comes back as <code>jwt expired</code> or <code>jwt not active</code>, and the signature was never the problem. Nearly always the claim is a number in the wrong unit, or the code that built it read the clock in local time — because a JWT carries no timezone to lose: <code>exp</code>, <code>nbf</code> and <code>iat</code> are NumericDate values, integer seconds since 1970-01-01T00:00:00Z, and every verifier compares them against UTC.",
    short: [
      { b: "The claims are seconds, not milliseconds.", t: "RFC 7519 NumericDate is an integer count of seconds since 1970-01-01T00:00:00Z, so a value taken from Date.now() is a thousand times larger and is read as an expiry tens of thousands of years away." },
      { b: "There is no timezone field.", t: "exp, nbf and iat are UTC by definition, so a value computed from local midnight is the instant you computed and not the day boundary you meant; in Seoul that gap is nine hours." },
      { b: "A two-second clock difference is a real failure.", t: "jsonwebtoken's clockTolerance defaults to 0, so an nbf two seconds in the future is refused as not active yet even when both machines are set correctly." }
    ],
    blocks: [
      { h: "What a time claim actually holds", p: [
        "The three claims are the whole of a token's notion of time, and they are plain numbers. There is no offset field in the header, no zone in the payload, and nothing in the signature that a verifier could use to shift them — a JWT states instants in UTC and leaves the reader's local time out of it entirely."
      ], code: { lines: [
        "// a token signed just now, payload decoded",
        "{\"sub\":\"1\",\"iat\":1796858291,\"nbf\":1796858293,\"exp\":1796858351}",
        "",
        "new Date(1796858291 * 1000).toISOString()",
        "// '2026-12-09T23:18:11.000Z'     iat: issued at",
        "new Date(1796858293 * 1000).toISOString()",
        "// '2026-12-09T23:18:13.000Z'     nbf: not valid before, 2 s later",
        "new Date(1796858351 * 1000).toISOString()",
        "// '2026-12-09T23:19:11.000Z'     exp: expires, 60 s after iat"
      ] } },
      { p: [
        "<code>exp</code> is the instant after which the token is refused, <code>nbf</code> the instant before which it is refused, and <code>iat</code> is informational — some servers also use it to reject a token older than a maximum age. All three are optional except where a rule needs them, and all three are compared to a clock read in seconds. A verifier does one subtraction; the language, the framework and the server's timezone do not enter it."
      ] },
      { h: "Mistake 1: a millisecond value in a seconds field", p: [
        "<code>Date.now()</code> is the value every JavaScript date hands you, and it is 1,000 times too large for any of the three claims:"
      ], code: { lines: [
        "Date.now()",
        "// 1796858284990        <- milliseconds",
        "Math.floor(Date.now() / 1000)",
        "// 1796858284           <- seconds, what a NumericDate wants",
        "",
        "const exp = Date.now() + 15 * 60 * 1000;   // 1796859184997",
        "new Date(exp * 1000).toISOString()",
        "// '+058910-03-15T07:23:17.000Z'  <- what a verifier reads it as"
      ] }, warn: "A millisecond <code>exp</code> does not look broken. The field is a number, it is larger than <code>iat</code>, the signature verifies, and the login works — the token simply never expires, which is the opposite of the symptom you were chasing. The same mistake with <code>nbf</code> locks every client out until the year 58910." },
      { h: "Mistake 2: local midnight where UTC was meant", p: [
        "The second mistake is not a unit but a clock. A timestamp built with the local-time constructor is a real instant, correctly encoded — it is just not the instant the code meant:"
      ], code: { lines: [
        "process.env.TZ                       // 'Asia/Seoul'",
        "new Date(2026, 11, 10).getTime() / 1000",
        "// 1796828400                        <- 2026-12-09T15:00:00Z",
        "Date.parse('2026-12-10T00:00:00Z') / 1000",
        "// 1796860800                        <- the UTC day boundary",
        "(1796860800 - 1796828400) / 3600",
        "// 9                                 <- hours of gap"
      ] }, note: "Both numbers read as \"10 December\" to the person who wrote them. The first is midnight in Seoul, which is still the afternoon of 9 December in UTC, so a token meant to last until the end of the day dies nine hours before the UTC day ends. Nothing records where the number came from, so there is nothing to correct on the verifying side." },
      { h: "Mistake 3: nbf, and two clocks a couple of seconds apart", p: [
        "Issuer and verifier read different clocks, and <code>nbf</code> is the one claim that fails in the future. A token signed with <code>nbf</code> two seconds ahead is refused by a verifier with no tolerance at all, while the same token is accepted once a few seconds of leeway are allowed:"
      ], code: { lines: [
        "const t = Math.floor(Date.now() / 1000);",
        "const payload = { sub: '1', iat: t, nbf: t + 2, exp: t + 60 };",
        "",
        "verify(token, secret);                          // clockTolerance 0",
        "// NotBeforeError: jwt not active        (nbf - now = 2)",
        "",
        "verify(token, secret, { clockTolerance: 5 });",
        "// { sub: '1', iat: 1796858291, nbf: 1796858293, exp: 1796858351 }"
      ] }, p: [
        "The order of the checks matters when you read the error: a token with both a future <code>nbf</code> and a past <code>exp</code> reports whichever the library tests first, so <code>jwt not active</code> can be printed for a token that is also expired. Fix the clock and the second error appears."
      ] },
      { h: "The version that holds", ul: [
        "<b>Sign in seconds.</b> <code>Math.floor(Date.now() / 1000)</code> and never a <code>Date</code> or a <code>getTime()</code> value. Write one helper and call it everywhere rather than typing the division at each site.",
        "<b>Pick the instant, then convert once.</b> If the rule is \"until midnight in Seoul\", compute that instant explicitly and convert it; do not build a date from parts and hope the runtime's zone matches the intent.",
        "<b>Allow a few seconds of skew.</b> <code>clockTolerance: 5</code> in jsonwebtoken, <code>clockTolerance</code> in jose, <code>leeway=5</code> in PyJWT — enough for machines that drift, negligible against a fifteen-minute token.",
        "<b>Test with a fixture, not a sleep.</b> Sign a token with <code>nbf</code> one second in the future, assert the verifier refuses it, then assert the tolerance accepts it. A <code>setTimeout</code> in the test is the same bug with a timer.",
        "<b>Print in ISO only for people.</b> <code>toISOString()</code> is for logs and debugging; the value you compare is the integer."
      ] },
      { p: [
        "None of this is a library problem. Every verifier implements the same three comparisons, and the sibling answer on [[decoding versus verifying a JWT|/qa/jwt-decode-vs-verify-security.html]] covers the other half — a token whose signature was never checked at all. The [[JWT claims cheat sheet|/cheatsheets/jwt-claims-and-headers-cheatsheet.html]] lists the fields and their types on one page."
      ] }
    ],
    faq: [
      { q: "Are JWT exp, nbf and iat in seconds or milliseconds?", a: "They are integer seconds since 1970-01-01T00:00:00Z (RFC 7519 NumericDate); a Date.now() millisecond value is 1,000 times too large." },
      { q: "Do JWT time claims have a timezone?", a: "No. They are UTC by definition with no offset field; a value computed from local midnight is off by nine hours in Seoul." },
      { q: "Why does a valid JWT fail with not active yet?", a: "jsonwebtoken's clockTolerance defaults to 0, so an nbf even two seconds in the future is refused when two clocks differ slightly." },
      { q: "Is exp local time or UTC?", a: "UTC, always. exp is a NumericDate: integer seconds since 1970-01-01T00:00:00Z. Two clients in different timezones that write the same instant write the same number, and a verifier never applies a local offset to it." },
      { q: "Why does my token expire nine hours early in Korea?", a: "Because the value was built from local midnight. new Date(2026, 11, 10) in Asia/Seoul is 2026-12-09T15:00:00Z, nine hours before the UTC day boundary the code had in mind; the token and the verifier are both correct, and the number is the wrong instant." },
      { q: "Does clockTolerance make verification weaker?", a: "It widens the window in which a token is accepted by the tolerance in both directions. Five seconds against a fifteen-minute lifetime is a fraction of a percent and removes a failure mode unrelated to security; a tolerance longer than the token's lifetime is where it starts to matter." },
      { q: "Should I send nbf at all?", a: "Only if something needs a not-before rule, such as a scheduled access window. It is optional in RFC 7519, it adds a second clock to the verification, and most access tokens do not use it." },
      { q: "Why does the library say invalid instead of expired?", a: "Because a non-numeric exp fails a type check before any comparison runs. jsonwebtoken answers \"invalid exp value\" for a string or a Date, while a token whose number is in the past answers \"jwt expired\"." }
    ],
    links: [
      { h: "/dev/jwt-decoder.html", t: "Decode a JWT in the browser", d: "Paste a token and see the header, the payload and the three time claims as both the raw seconds and the UTC instant, with nothing uploaded." },
      { h: "/cheatsheets/jwt-claims-and-headers-cheatsheet.html", t: "JWT claims and headers on one page", d: "Every registered claim with its type, and the header fields that decide how the token is verified." },
      { h: "/qa/jwt-decode-vs-verify-security.html", t: "Decoding is not verifying", d: "Why a decoded payload proves nothing, and the one call that actually checks the signature and the times." },
      { h: "/dev/timezone-converter.html", t: "Convert the instant, not the string", d: "Turn a wall-clock time in one zone into the UTC instant a NumericDate has to hold." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "json-bigint-precision-loss-javascript",
    group: "developer",
    tag: "JavaScript · Numbers",
    question: "Why do token amounts and cents drift in JavaScript?",
    shortQ: "Why token amounts drift in JavaScript",
    title: "JSON and Token Amount Precision Loss in JavaScript | AutoCat",
    desc: "A JavaScript number holds 15 to 17 significant digits, so an 18-decimal token amount or a u64 supply drifts once it is added or multiplied. Keep integer units.",
    keywords: "javascript precision loss, json bigint, 0.1+0.2, token decimals, lamports number, big integer json parse, float money javascript, json-bigint storeAsString",
    lede: "The API sent the exact amount and the screen shows a different one. A JavaScript <code>Number</code> is a 64-bit float with 15 to 17 significant decimal digits, so anything longer — an 18-decimal token amount, a u64 supply, a price with cents — loses its last digits the moment it is parsed or multiplied, and the wrong value still looks plausible.",
    short: [
      { b: "Every number is a float.", t: "Number is an IEEE-754 double, so 0.1 + 0.2 is 0.30000000000000004, 1e18 + 1 is exactly 1e18, and the largest integer that survives intact is 2^53 - 1, sixteen digits." },
      { b: "Token amounts need more digits than that.", t: "An 18-decimal token amount is an integer of up to 19 digits and a 9-decimal one has 16, so both are past the safe range as soon as they are large, and the RPC quotes them as strings for that reason." },
      { b: "Do the arithmetic in integers.", t: "Keep the smallest unit — lamports, wei, cents — as BigInt or a decimal string, convert to a human number only when printing, and round exactly once." }
    ],
    blocks: [
      { h: "Where the digits go", p: [
        "Two lines in any JavaScript engine show the whole problem, and they show it on values a wallet handles every day:"
      ], code: { lines: [
        "JSON.parse('{\"amount\": 1000000000000000001}').amount",
        "// 1000000000000000000     <- one unit vanished in the parse",
        "",
        "Number('8799425826482722773')",
        "// 8799425826482723000     <- a u64 supply, rounded at 16 digits",
        "",
        "1e18 + 1 === 1e18",
        "// true                    <- adding one wei changes nothing",
        "",
        "Number.MAX_SAFE_INTEGER",
        "// 9007199254740991        <- 2^53 - 1, sixteen digits"
      ] }, p: [
        "The first line is the one that is easy to miss: the document said <code>…001</code> and the object holds <code>…000</code>, with no error and no warning. The third is the same defect expressed as arithmetic — above 2^53 the spacing between representable integers doubles in steps, so adding 1 to a value that large lands back on the value itself."
      ] },
      { h: "Decimals are the same problem seen from the other end", p: [
        "A decimal like 0.1 has no exact binary representation, so a float stores the nearest value it can and every operation carries the difference forward. Measured in Node v22.14.0:"
      ], code: { lines: [
        "0.1 + 0.2                 // 0.30000000000000004",
        "0.1 * 3                   // 0.30000000000000004",
        "let s = 0; for (let i = 0; i < 10; i++) s += 0.1;",
        "s                         // 0.9999999999999999",
        "let c = 0; for (let i = 0; i < 100; i++) c += 0.01;",
        "c                         // 1.0000000000000007",
        "",
        "1.005 * 100               // 100.49999999999999",
        "4.35  * 100               // 434.99999999999994",
        "0.07  * 100               // 7.000000000000001"
      ] }, p: [
        "The last three are the ones that cost money. A price of 1.005 dollars rounded through <code>Math.round(1.005 * 100) / 100</code> comes back as 1.00, because the product is 100.49999999999999 and the rounding sees a value below the halfway point. A 0.07 fee becomes 7.000000000000001, which fails an equality check against 7. None of these are bugs in the language: they are what a binary float does with a decimal fraction, and they are invisible until a total has to match to the cent."
      ] },
      { h: "Why token amounts hit it first", p: [
        "A token with 9 decimals stores its supply as a whole number of base units — lamports for SOL — and the human amount is that integer divided by 10<sup>9</sup>. The integer is 19 digits wide, so it cannot be a JavaScript number at all; treating it as one rounds it, and then dividing the rounded value by 10<sup>9</sup> hides the damage in the digits nobody reads:"
      ], code: { lines: [
        "const raw = 8799425826482722773n;          // u64 supply, 9 decimals",
        "const base = 10n ** 9n;",
        "const whole = raw / base;                  // 8799425826n",
        "const frac  = (raw % base).toString().padStart(9, '0');",
        "whole + '.' + frac",
        "// '8799425826.482722773'                  <- every digit kept",
        "",
        "Number('8799425826482722773') / 1e9",
        "// 8799425826.482723                       <- the last three digits are gone"
      ] }, p: [
        "Both lines print something that looks like a balance. Only one of them is the balance, and the difference is not a rounding preference — the second value can no longer be turned back into the original integer, so any check that rebuilds the raw amount from it will disagree with the chain."
      ] },
      { h: "The fix: integers at the edges, strings in between", ul: [
        "<b>Quote 64-bit integers in JSON.</b> An amount is a quantity, but it is stored as an integer count, so it travels as a string — Solana's RPC returns <code>\"supply\": \"8799425826482722773\"</code> for exactly this reason, and so does every exchange API that has been bitten once.",
        "<b>Parse with a reader that keeps big integers.</b> <code>json-bigint</code> with <code>storeAsString</code>, Python's <code>json.loads</code> (arbitrary-precision <code>int</code>), Go's <code>json.Decoder</code> with <code>UseNumber</code>: each hands you the digits, not a double.",
        "<b>Keep the base unit in BigInt.</b> Add, subtract and compare in <code>BigInt</code>; scale by the mint's decimals only when formatting. <code>BigInt</code> has no decimals, which is the point — it refuses to hold a fraction, so the mistake cannot be silent.",
        "<b>For money, use cents or a decimal library.</b> Integer minor units, or a decimal type, for anything that has to add up: a per-item fee, a discount, a total. Round once, at the end, with a stated rule.",
        "<b>Format at the edge.</b> The screen, the CSV and the invoice are the only places a decimal point belongs."
      ], code: { lines: [
        "const JSONbig = require('json-bigint')({ storeAsString: true });",
        "JSONbig.parse('{\"supply\": 8799425826482722773}').supply",
        "// '8799425826482722773'",
        "",
        "BigInt('1.5')",
        "// TypeError: Cannot convert 1.5 to a BigInt   <- scale it yourself first",
        "",
        "const fee = (amount, bps) => (amount * BigInt(bps) + 9999n) / 10000n;  // ceil",
        "fee(10000n, 1n)          // 1n lamport, never 0.0something"
      ] }, warn: "A <code>String()</code> or <code>BigInt()</code> applied after <code>JSON.parse</code> is the most common wrong fix: it converts a damaged value into an exact-looking one, and from then on the balance is a string that matches its own regex and belongs to nobody. The repair has to happen before the digits are lost, not after." },
      { p: [
        "The sibling answer on [[18-digit IDs that change after parsing|/qa/why-json-parse-breaks-18-digit-ids.html]] covers the identifier half of this: same 2^53 limit, different consequence, because an ID that rounds points at a different row while an amount that rounds merely lies. The [[glossary entry on token decimals|/glossary/token-decimals.html]] explains why 9 and 18 are the two numbers you meet most often."
      ] }
    ],
    faq: [
      { q: "Is 0.1 + 0.2 really wrong, or just printed oddly?", a: "The stored value is wrong: it is the double nearest to 0.30000000000000004, not to 0.3, and it is what every later comparison and addition uses. Parsing it back to a decimal with enough digits prints the stored value, not a display artefact." },
      { q: "Which numbers are safe as JavaScript numbers?", a: "Integers up to 2^53 - 1 = 9,007,199,254,740,991 (sixteen digits), and even then only if the value was not built by arithmetic that introduced a fraction. Decimals such as 0.1 are never exact, whatever their size." },
      { q: "Does BigInt fix decimals?", a: "No. BigInt holds integers only, and it throws on '1.5' rather than rounding. That is why the fix scales first: store 1,500,000,000 wei, do the arithmetic in BigInt, and place the decimal point when formatting." },
      { q: "Why does Solana return u64 values as strings?", a: "Because JSON has no integer type — RFC 8259 numbers are doubles — so a 19-digit lamport balance cannot travel as a JSON number without being rounded by any JavaScript client. The string is the protocol refusing to send a value the client cannot hold." },
      { q: "Is Number.isSafeInteger enough to detect the problem?", a: "It tells you whether a value is in the safe range, not whether it arrived intact. A rounded amount is usually still a safe integer, so the check passes on a value that already lost its last digits; validate at the parse, where the string is available." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "Format and inspect the JSON in the browser", d: "Paste a response and see the numbers with their full digits quoted, so a 19-digit amount is visible before it reaches your code." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "The same limit, on identifiers", d: "Why an 18-digit ID changes after JSON.parse, and the three places the fix belongs." },
      { h: "/glossary/token-decimals.html", t: "What token decimals mean", d: "The base unit, the display amount and the scaling between them, in plain language." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "cors-preflight-options-403-404-fix",
    group: "developer",
    tag: "HTTP · CORS",
    question: "Why does a CORS preflight come back 404 or 403?",
    shortQ: "Why the OPTIONS preflight returns 404 or 403",
    title: "CORS Preflight 404 or 403: the OPTIONS Checklist | AutoCat",
    desc: "A browser sends OPTIONS before a cross-origin JSON POST, so a route that only answers POST returns 404 to the preflight and the real request never leaves.",
    keywords: "cors preflight 404, options 403, access-control-allow-origin, preflight request failed, cors allow headers, options method 405, browser cors error, cors credentials wildcard",
    lede: "The request works in Postman and fails in the browser, with no server log line for the call you made — because the browser sent a different request first. A cross-origin <code>POST</code> with a JSON body or an <code>Authorization</code> header is preceded by an <code>OPTIONS</code> preflight, and if that preflight lands on a route that only answers <code>POST</code>, the developer sees a CORS error and the server sees a 404.",
    short: [
      { b: "The browser sends OPTIONS before your request.", t: "A JSON content type or an Authorization header makes the request non-simple, so the browser first asks the server whether the real request may be sent, and it sends the real one only after an allowed answer." },
      { b: "404 means nothing routes OPTIONS.", t: "The framework registered POST on that path, so the preflight falls through to the not-found handler and the CORS headers are never attached to anything." },
      { b: "403 means a gate ran before CORS.", t: "The preflight carries no credentials — by design — so an auth filter, a WAF or a CSRF rule in front of the CORS middleware rejects a request that was never going to have a token." }
    ],
    blocks: [
      { h: "What the browser sends first", p: [
        "The preflight is a request in its own right, with its own method and headers, and it is the one that fails:"
      ], code: { lines: [
        "OPTIONS /api/orders HTTP/1.1",
        "Host: api.example.com",
        "Origin: https://app.example.com",
        "Access-Control-Request-Method: POST",
        "Access-Control-Request-Headers: authorization,content-type"
      ] }, p: [
        "A <code>GET</code> with no custom headers, or a <code>POST</code> with a form content type, is a simple request and goes out directly. Add <code>Content-Type: application/json</code> or an <code>Authorization</code> header and it becomes non-simple: the browser asks first, and the answer decides whether the real request is ever sent. The preflight never carries the body, the token or the cookies — it asks about them."
      ] },
      { h: "A 404 is a routing answer", p: [
        "This is what a server that routes only <code>POST</code> returns to the preflight. Measured against a local Node server with one route:"
      ], code: { lines: [
        "$ curl -i -X OPTIONS http://127.0.0.1:8099/api \\",
        "    -H 'Origin: https://app.example.com' \\",
        "    -H 'Access-Control-Request-Method: POST'",
        "HTTP/1.1 404 Not Found",
        "Content-Type: text/plain",
        "",
        "Not Found"
      ] }, p: [
        "No CORS header is present, because no handler ran that would set one. The browser reports that the response to the preflight did not pass the access-control check and that the requested resource has no <code>Access-Control-Allow-Origin</code> header, the network panel shows a single failed <code>OPTIONS</code>, and the server's access log shows a 404 for a path the developer believes exists. It does exist — for <code>POST</code>."
      ] },
      { h: "A 403 is a gate that ran first", p: [
        "The other half of the same mistake is order. Every layer in front of the route can answer the preflight before CORS does: an authentication filter, a CSRF rule, a rate limiter that counts unauthenticated calls, a CDN or WAF rule that treats <code>OPTIONS</code> as suspicious, or a proxy that only forwards the methods in its allow list. The preflight has no <code>Authorization</code> header to present — the browser withholds credentials from it — so a rule that requires one answers 403 to a request whose whole purpose was to ask permission."
      ], ul: [
        "<b>Put CORS first.</b> The middleware that answers <code>OPTIONS</code> belongs before auth, CSRF and rate limiting, so the preflight is answered and the real request still goes through the full gate.",
        "<b>Answer OPTIONS explicitly.</b> A dedicated route for the path that returns 204 with the three headers, or a framework option that does the same, rather than a fallthrough.",
        "<b>Keep the gate for the real request.</b> Answering the preflight is not authentication; the <code>POST</code> behind it must still check the token."
      ] },
      { h: "The answer that works", p: [
        "A 204 with the origin echoed, the method and headers named, and a cache lifetime is enough — measured on the same local server after the fix, and on a public JSON-RPC endpoint that does the same in production:"
      ], code: { lines: [
        "$ curl -i -X OPTIONS http://127.0.0.1:8099/api -H 'Origin: https://app.example.com' \\",
        "    -H 'Access-Control-Request-Method: POST' -H 'Access-Control-Request-Headers: authorization'",
        "HTTP/1.1 204 No Content",
        "Access-Control-Allow-Origin: https://app.example.com",
        "Vary: Origin",
        "Access-Control-Allow-Methods: POST, OPTIONS",
        "Access-Control-Allow-Headers: content-type, authorization",
        "Access-Control-Max-Age: 600",
        "",
        "// https://api.mainnet-beta.solana.com, same request, production headers:",
        "HTTP/2 200",
        "access-control-allow-origin: https://app.example.com",
        "access-control-allow-methods: OPTIONS, POST, GET",
        "access-control-allow-headers: authorization, content-type",
        "access-control-max-age: 86400"
      ] }, table: {
        head: ["Header", "What the answer must contain", "What the browser says when it is missing"],
        rows: [
          ["Access-Control-Allow-Origin", "the exact origin, or * when there are no credentials", "No 'Access-Control-Allow-Origin' header is present on the requested resource"],
          ["Access-Control-Allow-Methods", "the method the request asks for, plus OPTIONS", "Method POST is not allowed by Access-Control-Allow-Methods in preflight response"],
          ["Access-Control-Allow-Headers", "every header named in Access-Control-Request-Headers, lower case", "Request header field authorization is not allowed by Access-Control-Allow-Headers in preflight response"],
          ["Access-Control-Max-Age", "seconds the answer may be reused", "no error — the preflight is simply sent again on the next call"],
          ["Vary", "Origin, when the origin is echoed", "no error — but a cache can serve one origin's answer to another"]
        ]
      } },
      { h: "The checklist, in the order that finds it fastest", ol: [
        "Open the network panel and look at the request that failed: if the method is <code>OPTIONS</code>, this is a preflight problem and not an auth problem.",
        "Check the status. 404 or 405 is routing; 403 is a gate; 500 is the handler crashing on a request with no body.",
        "Check whether <code>Access-Control-Allow-Origin</code> is on that OPTIONS response at all. Headers set only on the POST response do nothing.",
        "Compare <code>Access-Control-Allow-Headers</code> with the <code>Access-Control-Request-Headers</code> the browser sent, item by item and case-insensitively.",
        "If cookies are involved, confirm the answer names a single origin rather than <code>*</code>, and that credentials are allowed on the real request too.",
        "Confirm the header is also present on error responses — a 401 or 422 without it reads as a CORS failure in the console and hides the real cause.",
        "Only then look at the framework: express <code>cors()</code> mounted after the router, a Spring <code>CorsConfiguration</code> on the wrong path, an Nginx <code>add_header</code> that is only applied to 2xx."
      ], warn: "With credentials — cookies or an <code>Authorization</code> header set by the page — an <code>Access-Control-Allow-Origin: *</code> is refused by the browser, and the fix is to echo the requesting origin and send <code>Vary: Origin</code> so a shared cache cannot mix them up. The failure looks identical to a missing header." }
    ],
    faq: [
      { q: "Why does the same request work in Postman and fail in the browser?", a: "Postman is not a browser and does not implement CORS: it sends the request with whatever headers you typed and shows you the response. The browser enforces the policy, adds the preflight and hides the response when the policy fails, so the server may be answering the same in both cases." },
      { q: "Is 204 required for a preflight response?", a: "No. Any 2xx works, and a 200 with a body is accepted; 204 is the conventional choice because there is nothing to return and it avoids sending bytes. What matters is the headers, not the code." },
      { q: "Why does my GET work while the POST fails?", a: "A GET with no custom headers is a simple request and is never preflighted. The POST with a JSON body is non-simple, so it is the first request in the app that needs an OPTIONS answer, and it exposes a route that was never added." },
      { q: "Is the preflight sent on every call?", a: "No. The browser caches the answer for the lifetime in Access-Control-Max-Age, capped by its own limit, per origin and per URL. Changing the allowed headers or the origin means a new preflight, which is why a 600-second value is common." },
      { q: "Does fixing CORS make my API less secure?", a: "It does not weaken authentication: the preflight carries no credentials and the real request is still checked. The risk is in what Allow-Origin permits — echoing any origin while accepting cookies lets any site read authenticated responses, so echo only origins you know." }
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "The status code behind the failure", d: "404, 403, 405 and 204 on one page, with what each one is actually telling you about the request." },
      { h: "/qa/jwt-exp-nbf-timezone-utc-bug.html", t: "The token in that Authorization header", d: "Why a token that was just issued can be rejected as expired, and how its time claims are meant to be read." },
      { h: "/dev/json-formatter.html", t: "Check the body you are about to POST", d: "Format the JSON payload in the browser, so a malformed body is not mistaken for a CORS failure." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-priority-fee-cu-limit-explained",
    group: "solana",
    tag: "Solana · Fees",
    question: "How is a Solana priority fee calculated, and why does a high CU limit overpay?",
    shortQ: "How a Solana priority fee is calculated",
    title: "Solana Priority Fee and Compute Unit Limit Explained",
    desc: "A Solana priority fee is ceil(price x compute unit limit / 1,000,000) lamports, charged on the limit you request, plus 5,000 lamports per signature.",
    keywords: "solana priority fee, compute unit limit, setComputeUnitPrice, setComputeUnitLimit, getRecentPrioritizationFees, units consumed, overpay priority fee, solana transaction fee",
    lede: "Two numbers decide what a Solana transaction costs beyond the base fee, and only one of them describes the work done. The priority fee is charged on the compute unit limit you ask for — multiplied by a price in micro-lamports — so a transaction that sets a generous limit pays for compute it never uses, every time, whether it succeeds or fails.",
    short: [
      { b: "The fee is price times limit, not usage.", t: "The network charges ceil(compute unit price in micro-lamports x compute unit limit / 1,000,000) lamports, so the limit is a spending decision and the consumed compute is only a report." },
      { b: "The default limit is 200,000 CU per instruction.", t: "A transaction may set up to 1,400,000 CU in total, so a program that needs 60,000 CU pays about twenty-three times as much at the same price if it asks for the maximum." },
      { b: "The base fee is separate and fixed.", t: "5,000 lamports per signature is charged whatever the priority fee is, and both parts are charged whether the transaction lands successfully or fails." }
    ],
    blocks: [
      { h: "The two numbers and the formula", p: [
        "Every transaction pays the base fee of 5,000 lamports per signature plus an optional prioritization fee, calculated by the runtime from the two <code>ComputeBudget</code> instructions a transaction may carry — a price per compute unit in micro-lamports, and a ceiling on compute units:"
      ], code: { lines: [
        "priority fee (lamports) = ceil(cu_price_micro_lamports * cu_limit / 1_000_000)",
        "total fee               = 5_000 * signatures + priority fee",
        "",
        "// 200,000 CU at 10,000 micro-lamports per CU",
        "200000 * 10000 / 1_000_000   // 2,000 lamports = 0.000002 SOL"
      ] }, p: [
        "The limits that bound it are fixed by the runtime: 200,000 compute units per instruction by default, 1,400,000 for a whole transaction, and 1,000,000 micro-lamports to the lamport. Nothing in the formula looks at how much compute the program actually used, which is the part that surprises people."
      ] },
      { h: "What the network is asking for today", p: [
        "A window of 150 slots from <code>getRecentPrioritizationFees</code> for the wrapped-SOL mint, read on 10 December 2026, shows how thin the distribution usually is — the fee is a bid, and most slots clear at nothing:"
      ], code: { lines: [
        "// getRecentPrioritizationFees([So111...1112]), 150 slots",
        "{ slots: 150, nonZero: 20, median: 0, p75: 0,",
        "  p90: 10000, p99: 143554, max: 166674 }",
        "// slots 479578375 .. 479578524, micro-lamports per CU"
      ] }, p: [
        "Twenty of the 150 slots paid anything at all, and the median across the window is zero. The 90th percentile — the value that would have been competitive in the busiest tenth of those slots — is 10,000 micro-lamports per compute unit, and the p99 is 143,554. A client that reads this, picks a percentile and computes the lamport cost before signing is making a decision with numbers rather than a guess."
      ] },
      { h: "A real transaction, split into its parts", p: [
        "The network reports the fee and the compute consumed for every landed transaction, and the two together show what was paid for:"
      ], code: { lines: [
        "// getTransaction, slot 479578535, one signature",
        "fee                   7108 lamports",
        "computeUnitsConsumed  4805 CU",
        "",
        "7108 - 5000 = 2108     // the priority part of the fee"
      ] }, p: [
        "Five thousand lamports is the base fee for the single signature; the other 2,108 went to the leader as a priority fee. The 4,805 is what the transaction consumed, not what it was charged for — the charge came from the limit the transaction requested, and the RPC does not print that limit back to you. To know your own cost before sending, keep the number you set.",
        "The same transaction also shows a detail worth knowing when you read fees back: it is a version 1 transaction, and asking for it with <code>maxSupportedTransactionVersion: 0</code> answers an error rather than a transaction — <i>Transaction version (1) is not supported by the requesting client</i>."
      ] },
      { h: "Why the limit is the expensive half", p: [
        "At one price, the limit alone sets the cost, and the gap between what a program needs and what a transaction asks for can be more than an order of magnitude:"
      ], table: {
        head: ["CU limit set", "Price (micro-lamports/CU)", "Priority fee", "In SOL"],
        rows: [
          ["60,000 (measured need)", "10,000", "600 lamports", "0.0000006"],
          ["200,000 (default)", "10,000", "2,000 lamports", "0.000002"],
          ["1,400,000 (protocol max)", "10,000", "14,000 lamports", "0.000014"]
        ]
      }, p: [
        "The maximum limit costs 23 times the 60,000-CU row at the same price, and 7 times the default. On one trade that is negligible; on ten thousand calls it is the difference between 0.006 and 0.14 SOL, all of it paid for compute that was never used. The limit is not a safety margin to fill in generously — it is the quantity being billed."
      ] },
      { h: "How to set it without guessing", ol: [
        "Simulate first. <code>simulateTransaction</code> returns the compute a transaction actually consumes, and <code>getTransaction</code> returns <code>computeUnitsConsumed</code> for one that already landed.",
        "Set the limit just above the need — the measured consumption plus 10 to 20 percent — so a small change in path does not push it over, and no more.",
        "Pick the price from data. <code>getRecentPrioritizationFees</code> for the writable accounts you touch gives the distribution; the median when time does not matter, the p75 or p90 when it does.",
        "Compute the lamport cost in your own code before signing and log it next to the transaction signature, so a price change is visible in your own numbers rather than on an explorer later.",
        "Remember the tip is not this. A Jito tip is a separate transfer to a tip account that buys a bundle's position; it is not the priority fee and does not replace it."
      ], warn: "Priority fees are charged on failed transactions too. A retry loop that re-signs with a high price until something lands pays the fee on every attempt, including the ones that abort, so a limit set too low and a price set too high is the most expensive combination there is." }
    ],
    faq: [
      { q: "Is a Solana priority fee based on compute used or the limit?", a: "The fee is price × limit: ceil(cu_price_micro_lamports × cu_limit / 1,000,000) lamports; consumed compute is only a report." },
      { q: "What are Solana's compute unit limits?", a: "200,000 CU per instruction by default and 1,400,000 CU for a whole transaction; the base fee is 5,000 lamports per signature." },
      { q: "How much is 200,000 CU at 10,000 micro-lamports per CU?", a: "2,000 lamports (0.000002 SOL) of priority fee, separate from the 5,000-lamport base fee per signature." },
      { q: "Is the compute unit limit a cap on my program's work?", a: "Yes. Exceeding it aborts the instruction with a compute budget error, and the transaction fails after paying its fee. The limit is both the ceiling on work and the quantity the priority fee is calculated from, which is why it should be close to the measured need." },
      { q: "Does a lower limit risk failure?", a: "It can: a transaction whose path takes a different branch may need more compute than the simulation showed. The usual practice is the measured consumption plus 10 to 20 percent, which keeps the failure margin small without paying for compute ten times larger than the need." },
      { q: "Why is my fee 5,000 lamports when the price is zero?", a: "Because 5,000 lamports per signature is the base fee, charged regardless of priority. A transaction with no ComputeBudget instructions and one signature costs exactly that, and the priority part is the number above it." },
      { q: "Where can I see the compute a transaction used?", a: "getTransaction returns it as meta.computeUnitsConsumed, and simulateTransaction returns unitsConsumed before you send. Neither reports the limit that was requested, so the only reliable record of what you will be charged is the ComputeBudget instruction your own client built." },
      { q: "Is a priority fee the same as a Jito tip?", a: "No. The priority fee goes to whichever leader schedules the transaction, is calculated from limit and price, and applies to every transaction. A Jito tip is a separate SOL transfer to a tip account that enters the transaction into a bundle, and it is paid on top." }
    ],
    links: [
      { h: "/guides/solana-priority-fee-and-jito-tip.html", t: "Priority fee and Jito tip in practice", d: "When a higher priority fee changes the outcome, when a tip does, and how the two are paid in a swap." },
      { h: "/qa/solana-token-2022-transfer-fee-extension.html", t: "The other fee on a token trade", d: "A Token-2022 transfer fee is charged by the token program on every transfer, on top of the network fee." },
      { h: "/scan/", t: "Read a token's on-chain state free", d: "The scan pages read public data in your browser — supply, authorities and holders — with no wallet and no sign-up." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "url-encode-percent20-vs-plus-query",
    group: "developer",
    tag: "URL · Encoding",
    question: "Why does a signature break when %20 becomes +?",
    shortQ: "Why %20 and + break a signed URL",
    title: "encodeURIComponent vs URLSearchParams: %20 and + | AutoCat",
    desc: "Both %20 and + decode to a space in a query string, but + is a literal plus in a path and neither survives a re-encode. Why a signed URL fails, with outputs.",
    keywords: "encodeURIComponent plus, urlsearchparams space, percent20 vs plus, url encoding signature mismatch, encodeURIComponent not encoding, webhook hmac url encode, application/x-www-form-urlencoded",
    lede: "The sender signed one string and the receiver checked another, and the difference is a single character: a space became a <code>+</code>, or a <code>+</code> became a space, or a value was encoded twice. JavaScript offers two encoders with two different alphabets, and the one you pick decides which bytes reach the other side.",
    short: [
      { b: "+ is a space only in form encoding.", t: "In application/x-www-form-urlencoded and in URLSearchParams a + means space, while in a path segment it is a literal plus, so /user+jane is not /user jane and a server may disagree with you about which one it got." },
      { b: "encodeURIComponent leaves !'()* alone.", t: "Those five characters are sub-delimiters, not unreserved, so it does not encode them and an AWS-style canonical request that requires them encoded has to do it by hand." },
      { b: "Sign the bytes you actually send.", t: "An HMAC computed over a space and one computed over a plus differ completely, so encode once, sign that exact string, and never re-encode a value that is already encoded." }
    ],
    blocks: [
      { h: "Two encoders, two alphabets", p: [
        "Both functions live in every browser and in Node, and they disagree on four things that matter. Measured in Node v22.14.0:"
      ], table: {
        head: ["Input", "encodeURIComponent", "new URLSearchParams"],
        rows: [
          ["a b", "a%20b", "a+b"],
          ["a+b", "a%2Bb", "a%2Bb"],
          ["a/b", "a%2Fb", "a%2Fb"],
          ["!'()*~", "!'()*~", "%21*%28%29%7E"],
          ["%", "%25", "%25"],
          ["한글", "%ED%95%9C%EA%B8%80", "%ED%95%9C%EA%B8%80"]
        ]
      }, p: [
        "The first row is the famous one. The fourth is the one that costs an afternoon: <code>URLSearchParams</code> percent-encodes <code>!</code>, <code>(</code>, <code>)</code> and <code>~</code> because it follows the form-encoding rules, while <code>encodeURIComponent</code> leaves all four — and <code>*</code> — untouched because the URL grammar treats them as safe inside a component. A signature computed over one form of a string will not match a signature computed over the other."
      ] },
      { h: "Where + is a space and where it is not", code: { lines: [
        "new URLSearchParams('q=a+b').get('q')     // 'a b'",
        "new URLSearchParams('q=a%20b').get('q')   // 'a b'",
        "",
        "new URL('https://x.test/a+b').pathname    // '/a+b'",
        "new URL('https://x.test/a b').pathname    // '/a%20b'",
        "",
        "encodeURIComponent('a b')                 // 'a%20b'",
        "new URLSearchParams({ q: 'a b' }).toString()",
        "// 'q=a+b'"
      ] }, p: [
        "In a query string, both browsers and Node's own <code>querystring</code> module treat <code>+</code> as a space, which is what makes a search URL written by hand work. In a path segment nothing decodes it, so a route parameter that arrived as <code>+</code> stays a plus — and a value containing a real <code>+</code>, such as a base64 fragment, an email tag or a phone prefix, arrives as a space unless it was encoded as <code>%2B</code>. That single substitution is the most common cause of a token that verifies on one service and not on another."
      ] },
      { h: "Why the signature breaks", p: [
        "An HMAC over two strings that differ by one character shares no bytes with the original. Signing the space form and sending the plus form is enough to fail the check completely:"
      ], code: { lines: [
        "const hmac = s => crypto.createHmac('sha256', 'whsec_test').update(s).digest('hex');",
        "",
        "hmac('{\"email\":\"a b@x.com\"}')",
        "// 15722c7488a4997a3b718c7f62cd5619db628d65b068f8c4b4296ecac3967a42",
        "hmac('{\"email\":\"a+b@x.com\"}')",
        "// 66db7f770f600162347cfd17464a29b10d73d294499a311c52d262eebbd57d89"
      ] }, p: [
        "The signature covers the bytes, not the meaning, so the receiver has to hash exactly what was hashed. Every step in the middle that rewrites the string — a query parser that decodes <code>+</code>, a framework that re-serialises a body, a proxy that normalises separators — changes the input and the check fails with a message about a signature rather than an encoding."
      ] },
      { h: "The rules that keep a value intact", ul: [
        "<b>Encode values, not URLs.</b> <code>encodeURIComponent</code> on each value while the separators (<code>?</code>, <code>&amp;</code>, <code>=</code>) stay literal; calling it on a whole URL encodes the separators too and produces one long path.",
        "<b>Encode path segments separately.</b> <code>encodeURIComponent('/a/b')</code> is <code>%2Fa%2Fb</code> — the slashes become text, because in a path they are structure and in a value they are not.",
        "<b>Match the consumer.</b> If it reads <code>application/x-www-form-urlencoded</code>, a space is <code>+</code>; if it expects RFC 3986, a space is <code>%20</code>. Sending <code>%20</code> where the other side expects form data is accepted by most parsers; sending a bare <code>+</code> where it expects a literal plus is not.",
        "<b>Sign what you send.</b> Compute the HMAC over the exact bytes of the request body before any encoding, verify it before parsing, and never re-serialise a body to check its signature.",
        "<b>Add the five characters if the scheme demands it.</b> For an AWS-style canonical request, follow <code>encodeURIComponent</code> with a pass that encodes <code>!*'()</code> — <code>!'()*</code> stays as it is otherwise.",
        "<b>Never encode twice.</b> A <code>+</code> encoded twice is <code>%252B</code> and arrives as <code>%2B</code>; the value is then wrong in a way that looks like a server bug."
      ], code: { lines: [
        "const encodeValue = s => encodeURIComponent(s).replace(/[!'()*]/g,",
        "  c => '%' + c.charCodeAt(0).toString(16).toUpperCase());",
        "",
        "encodeValue(\"!'()*\")   // '%21%27%28%29%2A'",
        "encodeURIComponent(encodeURIComponent('a+b'))",
        "// 'a%252Bb'                      <- the double-encoding bug"
      ] }, note: "A URL that works when pasted into the address bar is not evidence: the bar shows the decoded form, so a space looks like a space whether it travelled as <code>%20</code> or as <code>+</code>. Compare the bytes in the request the client actually sent — curl with <code>-v</code>, the network panel's raw view, or the signed string your own code logged." },
      { p: [
        "The sibling answers on [[Base64 and Base64URL padding|/qa/base64-vs-base64url-jwt-padding.html]] and [[milliseconds in a seconds field|/qa/unix-timestamp-seconds-vs-milliseconds-bug.html]] are the same failure in other clothing: a value that is valid in two notations, a receiver that expects one, and a check that fails with a message about something else."
      ] }
    ],
    faq: [
      { q: "When does + mean a space in a URL?", a: "Only in application/x-www-form-urlencoded and URLSearchParams; in a path segment + is a literal plus, so /user+jane is not /user jane." },
      { q: "What does encodeURIComponent leave unencoded?", a: "It leaves ! ' ( ) * alone because they are sub-delimiters, not unreserved characters, so a canonical request that needs them encoded must escape them by hand." },
      { q: "Why do signed URLs break after re-encoding?", a: "An HMAC over a space and one over a plus differ completely; encode once, sign that exact string, and never re-encode a value that is already encoded." },
      { q: "Which should I use, encodeURIComponent or URLSearchParams?", a: "Use encodeURIComponent for a single value you are placing into a URL you build yourself, and URLSearchParams when the whole query is being assembled and the consumer speaks form encoding. The output differs on space, !, ( ) and ~, so pick one and keep it on both sides of a signature." },
      { q: "Is + valid in a URL path?", a: "Yes, and it is not a space there. The plus-as-space rule comes from application/x-www-form-urlencoded, which applies to query strings and form bodies; a path segment has no such convention, so /a+b and /a%20b are different paths." },
      { q: "Why does encodeURIComponent not encode the tilde?", a: "Because RFC 3986 made ~ an unreserved character, and encodeURIComponent follows it. In RFC 2396, which older code sometimes still assumes, ~ was escaped; that difference is why some canonicalisation routines strip or encode it by hand." },
      { q: "Does a webhook signature include the query string?", a: "It depends on the scheme. Most body-signing schemes (GitHub, Stripe, Slack) sign the raw request body only, and some also include a timestamp header; signature schemes for APIs such as AWS SigV4 include a canonical query string. Read the scheme's specification rather than assuming." },
      { q: "Why does a Korean value sometimes arrive as mojibake?", a: "Because the bytes were decoded with the wrong charset. UTF-8 percent-encoding of 한글 is six bytes, starting %ED%95%9C; if the receiver decodes those bytes as Latin-1 the text is destroyed, and if the client sent the characters unencoded the server sees the raw UTF-8 bytes and may split them at a byte boundary." }
    ],
    links: [
      { h: "/dev/base64-url.html", t: "Encode and decode in the browser", d: "Percent-encoding and Base64/Base64URL side by side, so the difference between the two notations is visible before it reaches a signature." },
      { h: "/cheatsheets/base64-url-encoding-cheatsheet.html", t: "Base64 and URL encoding on one page", d: "The alphabets, the padding rule and the characters each encoder leaves alone." },
      { h: "/qa/base64-vs-base64url-jwt-padding.html", t: "The other encoding that breaks tokens", d: "Base64 versus Base64URL padding, and why a token that works in a header fails in a URL." }
    ]
  },
  /* ------------------------------------------------------------------ 16 */
  {
    slug: "http-429-retry-after-header-handling",
    group: "developer",
    tag: "HTTP · Rate limits",
    question: "How should a client read a 429 Retry-After header?",
    shortQ: "Reading Retry-After: seconds or a date",
    title: "Retry-After on a 429: Integer Seconds or HTTP-Date | AutoCat",
    desc: "A 429's Retry-After is a delay in seconds or an HTTP-date, and Date.parse reads \"120\" as the year 120. The measured parse, the clamp and jitter backoff.",
    keywords: "retry-after header, http 429 retry after seconds or date, retry-after http-date parse, exponential backoff jitter, 429 too many requests client, date.parse 120, retry-after missing",
    lede: "The status line says what happened; this one header says when to come back, and it has two allowed shapes with nothing in the value to tell them apart. Read it as digits and you are safe. Hand it to a date parser and a server that politely said <code>120</code> sends your client back to the second century — which is what Node does. Every number below was produced on 10 December 2026 in Node v22.14.0, including a real 429 that carried no header at all.",
    short: [
      { b: "One header, two forms.", t: "Retry-After is either a non-negative integer of seconds or an HTTP-date, and RFC 9110 lets the server choose: <code>Retry-After: 120</code> and <code>Retry-After: Thu, 10 Dec 2026 00:50:00 GMT</code> are both valid answers to the same 429." },
      { b: "A bare number is also a date to Date.parse.", t: "Measured in Node v22.14.0, <code>Date.parse(\"120\")</code> returns -58380424072000 — the year 120 — so a client that passes every value to a date function waits about 1,850 years backwards; test for digits before you parse." },
      { b: "A 429 need not carry the header.", t: "The 429 fetched from httpbin.org on 10 December 2026 carried eight headers and no Retry-After, so a client needs a fallback of its own: exponential backoff with full jitter, capped — and the header, when it is there, replaces the guess." }
    ],
    blocks: [
      { h: "The two forms, and what each one promises", p: [
        "Both forms answer the same question — how long until the next attempt — with different clocks. A delay is relative to the moment the response arrived and survives a wrong client clock; a date is absolute and depends on both machines agreeing what time it is."
      ], table: {
        head: ["Value sent", "Form", "Wait the client should take"],
        rows: [
          ["<code>120</code>", "delay-seconds", "120,000 ms from the moment the response arrived"],
          ["<code>0</code>", "delay-seconds", "retry now, once, then fall back to backoff if it happens again"],
          ["<code>Thu, 10 Dec 2026 00:50:00 GMT</code>", "HTTP-date (IMF-fixdate)", "date minus now, floored at 0 and capped"],
          ["<code>Thursday, 10-Dec-26 00:50:00 GMT</code>", "obsolete RFC 850 date", "V8 parses it; not every runtime has to"],
          ["<code>Thu Dec 10 00:50:00 2026</code>", "obsolete asctime", "no zone in the value — read as local time, nine hours off in Seoul"],
          ["(absent)", "—", "your own backoff, because the server is allowed to send none"]
        ]
      } },
      { p: [
        "The first row is the one every tutorial shows. The fifth is the one that silently subtracts nine hours: asctime carries no time zone, and a parser has to assume one."
      ] },
      { h: "What Date.parse does with each form", p: [
        "There is no type tag in the header, so the decoder has to look at the value. JavaScript's date parser will accept almost anything as a date, which is exactly the wrong property here:"
      ], code: { lines: [
        "// node v22.14.0, 10 December 2026",
        "Date.parse(\"120\")                             // -58380424072000",
        "Date.parse(\"0\")                               // 946652400000",
        "Date.parse(\"2.5\")                             // 981298800000",
        "Date.parse(\"Thu, 10 Dec 2026 00:49:10 GMT\")   // 1796863750000",
        "Date.parse(\"Thursday, 10-Dec-26 00:49:10 GMT\")// 1796863750000",
        "Date.parse(\"Thu Dec 10 00:49:10 2026\")       // 1796831350000",
        "",
        "Number(\"120\")                                 // 120",
        "Number(\"Thu, 10 Dec 2026 00:49:10 GMT\")      // NaN"
      ] } },
      { p: [
        "-58,380,424,072,000 ms before 1970 is 1 January of the year 120. A server that meant \"come back in two minutes\" produced a wait of roughly 1,850 years, and nothing threw. <code>Date.parse(\"0\")</code> is not an error either: it is 1 January 2000 in local time. Only the reverse test is decisive — <code>Number()</code> reads the digits as a number and the date as <code>NaN</code> — so the cheapest correct discriminator is <code>/^\\d+$/</code>, not <code>isNaN</code>."
      ] },
      { p: [
        "The last two rows are the same date in three historical formats. IMF-fixdate is what a modern server sends. The RFC 850 and asctime forms are there because RFC 9110 still requires a parser to accept them, and the asctime result is 32,400,000 ms — nine hours — earlier than the fixdate result, because V8 read the zone-less value in the machine's local time."
      ] },
      { h: "A parser that reads both forms", code: { lines: [
        "function retryAfterMs(value, nowMs) {",
        "  if (value == null) return null;                 // absent: caller decides",
        "  const s = String(value).trim();",
        "  if (/^\\d+$/.test(s)) return Number(s) * 1000;   // delay-seconds",
        "  const t = Date.parse(s);                        // HTTP-date",
        "  return Number.isFinite(t) ? t - nowMs : null;",
        "}",
        "",
        "retryAfterMs(\"120\", now)                              // 120000",
        "retryAfterMs(\"Thu, 10 Dec 2026 00:49:10 GMT\", now)    // 10000",
        "retryAfterMs(\"Thursday, 10-Dec-26 00:49:10 GMT\", now) // 10000",
        "retryAfterMs(\"Thu Dec 10 00:49:10 2026\", now)         // -32390000",
        "retryAfterMs(\"0\", now)                                // 0",
        "retryAfterMs(\"-5\", now)                               // -808220940000",
        "retryAfterMs(\"2.5\", now)                              // -815564940000",
        "retryAfterMs(\"\", now)                                 // null"
      ] } },
      { p: [
        "The negative results are the point of the exercise. <code>-5</code> and <code>2.5</code> are not legal delay-seconds, so the digits test rejects them and the date parser gets them — and produces a wrong wait rather than an error. Whatever the parser returns, the client clamps it: <code>Math.min(cap, Math.max(0, ms))</code>. A missing or unreadable value is not zero either; it means \"no hint\", which is a different branch."
      ] },
      { h: "The date form is a moment, so it carries the clock into the problem", p: [
        "A measured round of the date form made the resolution visible. The server wrote <code>Retry-After: Thu, 10 Dec 2026 00:50:00 GMT</code> meaning \"two seconds from now\", and the client computed 1,608 ms instead of 2,000, because the header format has one-second granularity and the response arrived 392 ms into the current second. That is the honest worst case for the date form: up to 999 ms shorter than the server intended, plus however far the two clocks disagree. A delay-seconds value has neither problem.",
        "An HTTP-date that has already passed — a 429 followed by a slow retry queue — yields a negative number, which is why the clamp is not optional."
      ] },
      { h: "A 429 that carried no header at all", p: [
        "The header is a MAY, not a MUST, so the client's fallback is not a corner case. A live request made for this page on 10 December 2026 came back like this:"
      ], code: { lines: [
        "HTTP/1.1 429",
        "access-control-allow-credentials: true",
        "access-control-allow-origin: *",
        "access-control-expose-headers: Retry-After, RateLimit, RateLimit-Policy, WWW-Authenticate",
        "content-length: 0",
        "content-type: text/html; charset=utf-8",
        "date: Thu, 10 Dec 2026 00:49:07 GMT"
      ] } },
      { p: [
        "That response even advertises Retry-After as a CORS-exposed header and then sends none, and its <code>Content-Length</code> is 0, so there is not even a body to read a hint from a text description. A client that only knows how to obey the header has nothing to obey and retries immediately — which is how a 429 becomes a 429 storm."
      ] },
      { h: "The fallback: exponential backoff with full jitter", p: [
        "The pattern that survives all of this is five lines. Each attempt doubles a ceiling, draws a uniform random wait between zero and that ceiling, and stops after a fixed number of tries:"
      ], code: { lines: [
        "const BASE = 500, CAP = 60_000;",
        "const sleep = (ms) => new Promise((r) => setTimeout(r, ms));",
        "",
        "function fullJitter(attempt) {                       // attempt starts at 1",
        "  const ceiling = Math.min(CAP, BASE * 2 ** (attempt - 1));",
        "  return Math.random() * ceiling;                    // uniform 0..ceiling",
        "}"
      ] } },
      { p: [
        "The measured distribution, over 200,000 draws per attempt from a seeded generator, is what makes jitter worth the code:"
      ], table: {
        head: ["Attempt", "Ceiling", "Mean wait", "Minimum", "Maximum"],
        rows: [
          ["1", "500 ms", "248 ms", "0 ms", "500 ms"],
          ["2", "1,000 ms", "495 ms", "0 ms", "1,000 ms"],
          ["3", "2,000 ms", "990 ms", "0 ms", "2,000 ms"],
          ["4", "4,000 ms", "1,981 ms", "0 ms", "4,000 ms"],
          ["5", "8,000 ms", "3,962 ms", "0 ms", "8,000 ms"]
        ]
      } },
      { p: [
        "Five attempts at the ceiling would be 15,500 ms of waiting; at the mean they are 7,676 ms, and no two clients that were rate-limited together come back at the same moment. A fixed schedule — 1 s, 2 s, 4 s — keeps every rejected client in lockstep, which is how the second wave gets rejected too."
      ] },
      { h: "Putting it together", code: { lines: [
        "async function fetchWithBackoff(url, init, attempts = 5) {",
        "  for (let attempt = 1; attempt <= attempts; attempt++) {",
        "    const res = await fetch(url, init);",
        "    if (res.status !== 429 && res.status !== 503) return res;",
        "    if (attempt === attempts) return res;            // give the answer back",
        "    const hinted = retryAfterMs(res.headers.get(\"retry-after\"), Date.now());",
        "    const wait = hinted == null",
        "      ? fullJitter(attempt)",
        "      : Math.min(60_000, Math.max(0, hinted));       // clamp both ends",
        "    await sleep(wait);",
        "  }",
        "}"
      ] }, warn: "This loop is safe for a GET and dangerous for a POST. A 429 on a request the server may already have processed — a payment, an order, a webhook replay — needs an idempotency key before a retry can be automatic, because the second attempt is a second request, not a resume of the first." },
      { h: "The rules that keep a client honest", ul: [
        "<b>Test the shape first.</b> <code>/^\\d+$/</code> means delay-seconds; anything else is a date. Never <code>new Date(value)</code> without that test.",
        "<b>Clamp both ends.</b> Floor at zero for a date that has already passed, and cap the wait — a server that answers <code>Retry-After: 3600</code> three times in a row is asking a browser tab to sit idle for three hours.",
        "<b>Treat \"absent\" as \"unknown\".</b> Not as zero. The measured 429 above is a legal response.",
        "<b>Send it when you serve one.</b> A 429 or 503 without Retry-After tells the client to guess, and most clients guess \"now\".",
        "<b>Prefer delay-seconds on the server.</b> It has no clock dependency and one-second granularity is enough for a rate limit; a date is for a scheduled window that other services need to know.",
        "<b>Retry the request, not the side effect.</b> Idempotent methods and idempotency keys are the precondition; the header only says when."
      ] }
    ],
    faq: [
      { q: "What formats can the Retry-After header use on a 429?", a: "Either a non-negative integer of seconds (Retry-After: 120) or an HTTP-date; RFC 9110 lets the server choose." },
      { q: "Why does Date.parse(“120”) return an unexpected value?", a: "A bare number is also parsed as a date — Node v22.14.0 returns -58380424072000 (year 120) — so test for digits before parsing." },
      { q: "What should a client do when a 429 has no Retry-After?", a: "Use its own capped exponential backoff with full jitter; the header, when present, replaces the guess." },
      { q: "Is Retry-After required on a 429?", a: "No. RFC 6585 introduced 429 with Retry-After as an optional field, and RFC 9110 describes the field as a MAY for a 429 or a 503. A 429 with no header at all is a legal response, which is why a client needs a backoff of its own and not only a parser." },
      { q: "Which form should a server send?", a: "Delay-seconds when the window is short and local to the request — it cannot be wrong because of a clock, and 120 is unambiguous. An HTTP-date is for a moment everyone must agree on, such as a maintenance window ending at a fixed time, and it costs one second of resolution plus whatever clock skew the client has." },
      { q: "What if the value is in the past or negative?", a: "Clamp it. An HTTP-date that has already passed produces a negative wait, and a malformed value such as -5 reaches the date parser and becomes a date in the past rather than an error. Math.max(0, wait) followed by Math.min(cap, wait) turns every one of those into a single retry at once." },
      { q: "Should I retry a POST that got a 429?", a: "Only with an idempotency key or a server that documents it. A 429 usually means the request was rejected before any work started, which is safe to repeat, but \"usually\" is not a guarantee across proxies and queues; the key makes the retry a no-op if the first one did land." },
      { q: "Does a 429 get cached?", a: "It is not in the heuristically cacheable set (200, 203, 204, 206, 300, 301, 404, 405, 410, 414 and 501), so a cache cannot store it without explicit headers — and it should not, because the condition is momentary. A 503 is the same: cacheable only if the server says so." },
      { q: "Does the header appear on anything other than 429?", a: "Yes: 503 Service Unavailable uses it to say when the service is expected back, and a 301 or 308 may carry it to slow a client's crawl of a moved resource. The parsing rules are the same in all three places, which is why the parser belongs in one function." }
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "Every status code worth knowing", d: "429 and Retry-After, 503, and the rest of the codes with the RFC line behind each and what a client should do next." },
      { h: "/qa/http-502-bad-gateway-vs-504-timeout.html", t: "The two gateway codes clients retry blindly", d: "502 and 504 look retryable and often are not: what the gateway actually saw, measured, and why a retry duplicated a POST." },
      { h: "/qa/cors-preflight-options-403-404-fix.html", t: "When the retry never reaches the handler", d: "A 403 or 404 on the OPTIONS preflight means the request you were retrying was never sent at all." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "http-502-bad-gateway-vs-504-timeout",
    group: "developer",
    tag: "HTTP · Gateways",
    question: "When a gateway returns 502 or 504, what actually failed?",
    shortQ: "502 vs 504: which side failed",
    title: "502 vs 504: Invalid Upstream Response or Timeout | AutoCat",
    desc: "502 means the gateway got an answer it could not use; 504 means it gave up waiting. Both reproduced locally, plus a retry that duplicated a POST.",
    keywords: "502 bad gateway vs 504 gateway timeout, nginx 502 504 cause, retry 502 post duplicate, upstream timeout proxy_read_timeout, truncated response 200, 524 cloudflare",
    lede: "Both codes point behind the proxy, and the difference decides what you look at and whether you may retry. One means the upstream answered badly — a reset socket, a status line that is not there, a body shorter than its own Content-Length. The other means it never answered at all and the gateway's timer gave up. The two failures were reproduced here against one small proxy with a 300 ms upstream timeout: nine lines of code and five measurements that pull the two codes apart.",
    short: [
      { b: "502 is a bad answer; 504 is no answer.", t: "A 502 says the gateway received something it could not use — a connection reset mid-response, a malformed status line, a <code>Content-Length</code> that does not match the body — while a 504 says the upstream did not answer before the gateway's own timeout expired." },
      { b: "The elapsed time tells them apart.", t: "Measured against a 300 ms upstream timeout, the hanging upstream came back as a 504 at 305 ms and the reset mid-response as a 502 at 22 ms: a 504 costs exactly the configured timeout, a 502 costs however long the failure took." },
      { b: "A 502 does not mean the work did not happen.", t: "In the same run, a POST that the upstream had already processed and then lost the socket on returned 502, and the client's automatic retry stored the order twice — the gateway reported the answer, not the outcome." }
    ],
    blocks: [
      { h: "One upstream, five ways to fail", p: [
        "A 300 ms timeout and an error map of <code>ETIMEDOUT → 504</code>, everything else <code>→ 502</code> is enough to produce every real-world shape. Each row below is a run of the same proxy:"
      ], table: {
        head: ["What the upstream did", "What the gateway saw", "Status", "Measured"],
        rows: [
          ["never answered at all", "its own timeout fired", "<code>504</code>", "305 ms"],
          ["sent headers, then dropped the socket", "reset while reading the body", "<code>502</code>", "22 ms"],
          ["processed the POST, then dropped the socket", "reset before any response", "<code>502</code>", "2 ms"],
          ["sent <code>Content-Length: garbage</code>", "<code>HPE_INVALID_CONTENT_LENGTH</code>", "<code>502</code>", "2 ms"],
          ["(streaming gateway) dropped mid-body", "headers already sent, body cut", "<code>200</code>, aborted", "29 ms"]
        ]
      } },
      { p: [
        "Two of those rows are the ones people do not expect. The fourth is a 502 that never involved a network failure — the upstream spoke HTTP, but a header value was not a number, and the gateway rejected the whole response. The fifth is worse than either code: because the gateway had already forwarded the upstream's headers, it had no way to change the status, so the client saw <code>200 OK</code>, a <code>Content-Length</code> of 100 and 7 bytes of body before the connection was aborted."
      ] },
      { h: "Where the two codes are defined", p: [
        "RFC 9110 gives 502 Bad Gateway to a gateway or proxy that, \"while acting as a gateway or proxy, received an invalid response from an inbound server\", and 504 Gateway Timeout to one that \"did not receive a timely response\" from the upstream. The subject is the same — a server behind the one you talked to — and the object differs: the response versus the time.",
        "That is why both codes are generated by the proxy and neither is usually generated by your application. A 500 comes from your handler, a 502 or 504 comes from the hop in front of it, and a 408 is the client's own connection running out of time — three different places to look, and only the last one is the client's fault."
      ] },
      { h: "A 504 is a clock, not a verdict", p: [
        "The measured 305 ms is the important part of the 504 row: it is the timeout plus five milliseconds of bookkeeping. nginx's own defaults are 60 s for <code>proxy_connect_timeout</code> and <code>proxy_read_timeout</code>, so a 504 at 60.0 s in production means the upstream accepted the connection and then said nothing for a minute — a slow query, a lock, a pool with no free connection, a DNS name that resolves to a host that is not there.",
        "The same code can also mean the upstream was fine but the network in between dropped the SYN, at which point the failure is not the upstream's latency at all. The elapsed time and the gateway's error log distinguish the two; the status code does not."
      ] },
      { h: "Why the retry duplicated a POST", p: [
        "In the third row the upstream had already done the work — it incremented a counter, which is what a real handler does with an order — and then dropped the socket before answering. The gateway had nothing to forward, so it returned 502. The client, seeing a code that looks retryable, sent the request again:"
      ], code: { lines: [
        "first POST  -> 502 (the upstream stored the order, then reset)",
        "retry       -> 502 (the upstream stored it again)",
        "upstream rows: 2",
        "",
        "// the gateway report and the outcome are different facts:",
        "//   502 = \"I could not read an answer from the upstream\"",
        "//   not = \"the upstream did nothing\""
      ] } },
      { p: [
        "This is the whole argument for idempotency keys: a random key per logical operation, stored by the upstream alongside its effect, so the second request with the same key returns the first result instead of creating a second row. Retrying a GET after a 502 is safe because the method is defined as repeating without side effects; a POST is not, and a 502 is exactly the code that proves the work may already have happened."
      ] },
      { h: "What to check, in order", ul: [
        "<b>The elapsed time.</b> A 504 that took exactly the configured timeout is a timeout; a 502 that took milliseconds is a connection that failed or a response that could not be parsed.",
        "<b>The gateway's error log line.</b> nginx names the cause: <code>upstream prematurely closed connection</code>, <code>upstream sent invalid header</code>, <code>no live upstreams</code>, <code>upstream timed out</code>. The status code is a summary; the line is the evidence.",
        "<b>The upstream's own log.</b> If the request is there and the response is not, the failure was after the handler — serialisation, compression, a socket closed by a keep-alive race.",
        "<b>Whether the client got a body at all.</b> A truncated <code>200</code> with a short body is the same failure as a 502 that arrived after the headers; a client that checks <code>content-length</code> and JSON parses will catch it, one that only checks the status will not.",
        "<b>Whether a retry is safe.</b> Method, idempotency key, and whether the upstream logs the first attempt: three questions before the loop runs."
      ] },
      { h: "The client-side decision", code: { lines: [
        "const RETRYABLE = new Set([502, 503, 504]);",
        "const IDEMPOTENT = new Set([\"GET\", \"HEAD\", \"PUT\", \"DELETE\", \"OPTIONS\"]);",
        "",
        "async function call(url, method, body, key) {",
        "  for (let attempt = 1; attempt <= 4; attempt++) {",
        "    const res = await fetch(url, {",
        "      method, body,",
        "      headers: key ? { \"idempotency-key\": key } : {}",
        "    });",
        "    if (!RETRYABLE.has(res.status)) return res;",
        "    if (!IDEMPOTENT.has(method) && !key) return res;   // hand it back",
        "    await sleep(jitter(attempt));                      // 0..2^(n-1) s",
        "  }",
        "}"
      ] }, note: "The <code>idempotency-key</code> header is a convention (Stripe's is the best documented), not a standard: it only helps if the upstream stores the key with the effect. A retry loop that adds the header to a server which ignores it is the same duplicate write with a nicer request." }
    ],
    faq: [
      { q: "Is a 502 always the upstream's fault?", a: "No. The gateway generates it, so a bad proxy configuration, a stale upstream address, a TLS handshake failure to the upstream, a header the upstream sent that the gateway will not forward, or a response larger than the gateway's buffer can all produce a 502 while the upstream is healthy. What the code does tell you is that the failure was on the hop behind the gateway." },
      { q: "Can a 504 happen when the upstream is fast?", a: "Yes. The timeout is the gateway's, measured from its own point of view: a slow connect, a saturated connection pool, a queued request behind a rate limiter, or a network path that drops packets all expire the same timer while the upstream application believes it answered instantly. Read the gateway's timeout settings and its log line before blaming the application." },
      { q: "What is a 524?", a: "A non-standard code that Cloudflare uses for a timeout it measured against the origin — it returns 524 A timeout occurred after about 100 seconds, which is longer than most proxies allow and shorter than some long jobs need. It means the same thing as a 504 with a different timer, and it is not in RFC 9110." },
      { q: "Should a client retry a 504?", a: "An idempotent request may be retried with a backoff and a small attempt cap, because a 504 leaves the outcome unknown in the same way a 502 does. A non-idempotent one should not be retried unless it carries an idempotency key, and a 504 is worse than a 502 for a POST: the upstream was given at least the full timeout to do the work." },
      { q: "Why does the browser show 502 while the upstream's log shows 200?", a: "Most often the upstream sent the response and the gateway could not read it whole — a reset after the headers, a Content-Length that disagrees with the body, or a keep-alive connection the upstream closed while the gateway was still reading. The upstream's log records the handler's intent; the gateway records what arrived." },
      { q: "How is 503 different from 502 and 504?", a: "503 Service Unavailable comes from the server itself, not from the hop in front of it: it says the service is overloaded or down for maintenance and may carry Retry-After. A 502 or 504 says nothing about whether the upstream chose to answer — only that the gateway could not get a usable answer." }
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "401 vs 403, 429, 502 vs 504", d: "The status codes an API really sends, each with the RFC line behind it and the retry that makes each one worse." },
      { h: "/qa/http-429-retry-after-header-handling.html", t: "The retry that comes back to the same wall", d: "How to read Retry-After in both of its forms, and the jittered backoff to run when a 429 or 503 carries none." },
      { h: "/qa/cors-preflight-options-403-404-fix.html", t: "The failure that is not the server's", d: "A 403 or 404 on the OPTIONS preflight is a browser-level refusal; the request you are debugging was never sent." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "utf8-bom-excel-garbled-korean-csv",
    group: "developer",
    tag: "CSV · Encoding",
    question: "Why does Excel garble a UTF-8 CSV that has no BOM?",
    shortQ: "Why Excel garbles a UTF-8 CSV",
    title: "Why does Excel garble a UTF-8 CSV that has no BOM?",
    desc: "Excel decodes an unmarked CSV with the system ANSI code page, so Korean arrives as 湲. Three bytes at the front fix it — and break the first header cell.",
    keywords: "excel csv utf-8 korean garbled, utf-8 bom excel, ef bb bf, csv 한글 깨짐, csv utf-8 sig, excel ansi code page 949, bom first header cell",
    lede: "The file is valid UTF-8 and Excel still shows a wall of hanja. Nothing is broken in the text: the mark that tells Excel which decoder to use is missing, and Excel falls back to the code page of the operating system — CP949 on Korean Windows. Adding the three bytes fixes the double-click. It also puts an invisible character into the first cell of every file, which is why the same file that reads perfectly in Excel makes a script fail on a header called <code>name</code>.",
    short: [
      { b: "Excel needs the mark, not the encoding.", t: "A CSV that is valid UTF-8 opens as mojibake in Excel because Excel falls back to the system ANSI code page unless the file begins with the three bytes <code>EF BB BF</code>; Microsoft's own support page says a UTF-8 CSV opens normally when it was saved with the BOM." },
      { b: "The mark becomes part of the first cell.", t: "Measured in the same file, the first header is <code>\"\\uFEFFname\"</code> and not <code>\"name\"</code> — <code>charCodeAt(0)</code> is 65279 — so a parser that compares headers without stripping it rejects a file Excel reads correctly." },
      { b: "One file cannot suit both readers.", t: "Write the BOM for a human who will double-click the file in Excel, strip it on the way back in, and never add it to JSON, where RFC 8259 forbids an implementation to emit one." }
    ],
    blocks: [
      { h: "What the bytes actually are", p: [
        "A BOM is not a character in the cell; it is a signature at the start of the stream. The measurement that matters is the hex, because the failure is always a byte-level disagreement:"
      ], code: { lines: [
        "'한글' as UTF-8          ED 95 9C EA B8 80         (6 bytes)",
        "the BOM itself          EF BB BF                  (3 bytes)",
        "BOM + 'name'            EF BB BF 6E 61 6D 65       (7 bytes)",
        "'name' without it       6E 61 6D 65                (4 bytes)",
        "",
        "Buffer.from('\\uFEFFname').toString('utf8').charCodeAt(0)   // 65279 = 0xFEFF",
        "Buffer.byteLength('name,qty\\n사과,3\\n')                     // 18",
        "Buffer.byteLength('\\uFEFFname,qty\\n사과,3\\n')               // 21"
      ] } },
      { p: [
        "The character U+FEFF is ZERO WIDTH NO-BREAK SPACE, and since Unicode 3.2 it is deprecated as a character precisely because the only legitimate use left is this signature. <code>ED 95 9C</code> is 한, <code>EA B8 80</code> is 글: six bytes for two characters, which is the fact that makes the whole problem visible."
      ] },
      { h: "The same six bytes read three ways", p: [
        "UTF-8 is not self-describing. The decoder has to be told, and whoever decodes with the wrong table produces valid output that means something else:"
      ], table: {
        head: ["Bytes", "Decoder", "Result"],
        rows: [
          ["<code>ED 95 9C EA B8 80</code>", "UTF-8", "<code>한글</code>"],
          ["<code>ED 95 9C EA B8 80</code>", "euc-kr / CP949", "<code>\\uFFFD\\u0095\\u009C湲\\u0080</code>"],
          ["<code>C7 D1 B1 DB</code> (한글 in CP949)", "UTF-8", "<code>\\uFFFD\\uD1B1\\uFFFD</code>"],
          ["<code>C7 D1 B1 DB</code>", "euc-kr / CP949", "<code>한글</code>"],
          ["<code>EF BB BF</code> + <code>ED 95 9C EA B8 80</code>", "UTF-8 with BOM handling", "<code>한글</code>"],
          ["<code>EF BB BF</code> + <code>ED 95 9C EA B8 80</code>", "UTF-8, BOM kept", "<code>\\uFEFF한글</code>"]
        ]
      } },
      { p: [
        "The third row is what a Korean user sees in Excel: the CP949 bytes of 한글 handed to a UTF-8 reader become replacement characters, and the two bytes that do happen to form a valid sequence become a random CJK character. The second row is the reverse — UTF-8 bytes read as CP949 — and it is the one that produces the family of hanja that people describe as \"Chinese text\" in their spreadsheet."
      ] },
      { h: "Why Excel picks the code page", p: [
        "Excel's CSV import is not a charset-aware parser. When a file does not declare itself, it decodes the bytes with the ANSI code page of the Windows installation — CP949 in Korean, CP932 in Japanese, CP936 in Simplified Chinese, CP950 in Traditional Chinese, CP1252 on most Western installs — and it does not guess from the content. A BOM is the one declaration it honours on a double-click.",
        "Microsoft's support page puts it plainly: a CSV encoded with UTF-8 opens normally if it was saved with the BOM; otherwise open it through Data → From Text/CSV or Power Query and pick <code>65001: Unicode (UTF-8)</code> as the origin. The other route is Excel's own Save As list, which offers CSV and CSV UTF-8 — the first writes the code page, the second writes the mark."
      ] },
      { h: "The header that quietly changes", p: [
        "Now the part that costs an afternoon. With the BOM in place Excel is happy, and a naive parser is not:"
      ], code: { lines: [
        "const csv = \"\\uFEFFname,qty\\n사과,3\\n\";",
        "const header = csv.split(\"\\n\")[0].split(\",\");",
        "header                    // [ '\\uFEFFname', 'qty' ]",
        "header[0] === \"name\"      // false",
        "header[0].charCodeAt(0)   // 65279",
        "",
        "csv.replace(/^\\uFEFF/, \"\")   // strip it once, at the front only",
        "",
        "new TextDecoder(\"utf-8\").decode(buf)                  // BOM stripped by default",
        "new TextDecoder(\"utf-8\", { ignoreBOM: true }).decode(buf) // BOM kept"
      ] } },
      { p: [
        "Two decoders in the same runtime disagree about what to do with the mark: <code>TextDecoder</code> removes it unless you ask it not to, while string indexing, <code>split</code> and every <code>===</code> comparison keep it. A file can therefore be \"fine\" in one code path and broken in another, which is exactly the report you get from a user: \"it works on my machine\"."
      ] },
      { h: "Writing it, and stripping it", code: { lines: [
        "// node: write the BOM once, at the very start",
        "fs.writeFileSync(\"out.csv\", Buffer.concat([",
        "  Buffer.from([0xEF, 0xBB, 0xBF]),",
        "  Buffer.from(csvBody, \"utf8\")",
        "]));",
        "",
        "// python",
        "open(\"out.csv\", \"w\", encoding=\"utf-8-sig\", newline=\"\").write(body)",
        "pd.read_csv(\"out.csv\", encoding=\"utf-8-sig\")",
        "",
        "// php: echo the mark before anything else, and nothing before it",
        "echo \"\\xEF\\xBB\\xBF\";",
        "",
        "// reading: strip once, then parse",
        "const text = raw.replace(/^\\uFEFF/, \"\");"
      ] }, note: "The mark has to be the first byte of the file. A blank line, a <code>sep=,</code> hint line or a byte-order mark written after the header all defeat the detection — and in PHP a BOM emitted before <code>&lt;?php</code> produces \"headers already sent\" on every response in the file." },
      { h: "Where a BOM must not go", ul: [
        "<b>JSON.</b> RFC 8259 says implementations MUST NOT add a BOM to a JSON text; a parser may ignore one at the start, but generators should never write it and many parsers refuse it.",
        "<b>An HTTP body that already declares its charset.</b> <code>Content-Type: text/csv; charset=utf-8</code> is the declaration; a BOM on top is redundant bytes that some clients will keep as part of the first field.",
        "<b>Concatenated files.</b> The mark goes at the start of the file, so an implementation that concatenates two BOM-prefixed CSVs produces a stray U+FEFF in the middle of the data.",
        "<b>Anything parsed by a strict header comparison.</b> Which is most CSVs a script reads: strip the mark in one place, at the boundary, and not in five places downstream."
      ] },
      { h: "What the fix does not fix", p: [
        "Excel will now decode Korean correctly and can still get the rest wrong: a locale that expects a comma decimal separator, dates it re-interprets in the local format, long digit strings it turns into <code>1.23E+17</code>, and a field that begins with <code>=</code> and becomes a formula. The BOM answers exactly one question — which decoder — and the answers to the others live in the file's shape and in how the user opens it."
      ] }
    ],
    faq: [
      { q: "Does a BOM break pandas, Google Sheets or LibreOffice?", a: "Not if they are told to expect it: pandas takes encoding=\"utf-8-sig\" and strips it, Google Sheets detects it on import, LibreOffice asks for the charset and then handles the mark. What breaks is code that assumes the first cell begins with the first header character." },
      { q: "Why does the first column look empty or shifted?", a: "Because the BOM is in front of the first header name, so a lookup for \"name\" misses and whatever code indexes columns by name falls back to a default — often an empty field. The column is not empty; its name is a different string than the one being searched for." },
      { q: "Is EF BB BF part of the text?", a: "It is not a character you can see, and since Unicode 3.2 U+FEFF is deprecated for any use other than a signature at the start of a stream. A decoder is entitled to remove it, and a string comparison is not — which is why the two disagree." },
      { q: "Should I always add a BOM to CSV downloads?", a: "Only when the file is meant to be opened by a person in Excel, or when the audience is known to be on Windows in a CJK locale. For an API response or a file another program consumes, the charset belongs in the Content-Type and the bytes should be plain UTF-8 so that no consumer has to know about the mark." },
      { q: "Does the BOM fix the file for Excel on a Mac?", a: "Modern Excel for Mac reads a BOM-prefixed UTF-8 CSV correctly, and older versions did not read it reliably in either form. The mark is the best available answer, not a guarantee across every version that has shipped." },
      { q: "What about UTF-16 CSV?", a: "UTF-16 needs its BOM to be readable at all, and Excel does open it — but the plain comma-separated form arrives as one column in some versions, and every other tool that reads the file has to know the encoding. UTF-8 with a mark is the interoperable choice." }
    ],
    links: [
      { h: "/dev/csv-json-converter.html", t: "Read the CSV in the browser", d: "Paste a CSV and see the rows as JSON without the file leaving the tab — useful for checking whether the first header is what you think it is." },
      { h: "/cheatsheets/csv-escaping-rfc4180-cheatsheet.html", t: "Quotes, commas and newlines in CSV", d: "The escaping rules the BOM discussion never reaches: when a field needs quotes, how a quote inside one is written, and what a header row may contain." },
      { h: "/qa/url-encode-percent20-vs-plus-query.html", t: "The other invisible character", d: "Percent-encoding and the plus sign cause the same class of bug one layer up: a value that is valid in two notations and a receiver that expects one." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "semver-caret-vs-tilde-0x-versions",
    group: "developer",
    tag: "npm · SemVer",
    question: "Why do ^ and ~ give the same range on 0.2.3 but not on 0.0.3?",
    shortQ: "Why ^ and ~ split only at 0.0.z",
    title: "^ vs ~ on 0.x Versions: The Same Range Until 0.0.z | AutoCat",
    desc: "Measured with npm's semver: ^0.2.3 and ~0.2.3 compile to an identical range and part ways only at 0.0.z — the tilde installs 0.1.0, the caret no patch at all.",
    keywords: "semver caret vs tilde 0.x, ^0.2.3 vs ~0.2.3, ^0.0.3 range, npm version range 0.0.z, caret leftmost non-zero, npm install different version ci, semver prerelease range",
    lede: "The advice is repeated everywhere — under 1.0.0 the caret and the tilde behave differently, so pick carefully — and on most 0.x versions it is simply not true. Run both through the resolver npm itself uses and <code>^0.2.3</code> and <code>~0.2.3</code> compile to the same range, character for character. The two operators really do split, but at one narrow place: 0.0.z. Knowing which place is the difference between fixing a broken build and rewriting a range that was never the problem.",
    short: [
      { b: "Under 1.0.0 the caret is a tilde.", t: "npm's semver compiles both <code>^0.2.3</code> and <code>~0.2.3</code> to <code>&gt;=0.2.3 &lt;0.3.0-0</code>, so a build that broke after a minor release did not break because of which of the two you wrote." },
      { b: "They part ways at 0.0.z.", t: "Measured with semver 7.6.3, <code>^0.0.3</code> is <code>&gt;=0.0.3 &lt;0.0.4-0</code> and <code>~0.0.3</code> is <code>&gt;=0.0.3 &lt;0.1.0-0</code>: the tilde accepts 0.1.0, which the 0.x convention allows to break, and the caret accepts no later patch at all." },
      { b: "The lockfile decides what CI installs.", t: "A range only resolves when there is no lockfile to obey: <code>npm ci</code> installs exactly what the lock records, <code>npm install</code> with no lock or after <code>npm update</code> resolves the range fresh — which is why the same package.json builds on one machine and fails on another." }
    ],
    blocks: [
      { h: "What npm does with each range", p: [
        "These are the compiled ranges printed by semver 7.6.3, the version bundled with npm 10.9.2, on 10 December 2026 — not a reading of the documentation:"
      ], code: { lines: [
        "const semver = require(\"semver\");   // 7.6.3, bundled with npm 10.9.2",
        "",
        "semver.validRange(\"^0.2.3\")   // '>=0.2.3 <0.3.0-0'",
        "semver.validRange(\"~0.2.3\")   // '>=0.2.3 <0.3.0-0'   <- identical",
        "semver.validRange(\"^0.0.3\")   // '>=0.0.3 <0.0.4-0'",
        "semver.validRange(\"~0.0.3\")   // '>=0.0.3 <0.1.0-0'   <- different",
        "semver.validRange(\"^0.2\")     // '>=0.2.0 <0.3.0-0'",
        "semver.validRange(\"~0.2\")     // '>=0.2.0 <0.3.0-0'   <- identical",
        "semver.validRange(\"^0\")       // '<1.0.0-0'",
        "semver.validRange(\"~0\")       // '<1.0.0-0'           <- identical",
        "semver.validRange(\"^1.2.3\")   // '>=1.2.3 <2.0.0-0'",
        "semver.validRange(\"~1.2.3\")   // '>=1.2.3 <1.3.0-0'"
      ] } },
      { p: [
        "The rule behind the rows is one sentence: the caret keeps the leftmost non-zero number and allows everything to the right of it to move, while the tilde allows the last number to move only when a minor was given. At <code>0.2.3</code> the 2 is the leftmost non-zero, so both stop at 0.3.0. At <code>0.0.3</code> it is the 3, so the caret pins the patch and only the tilde still lets the minor move."
      ] },
      { h: "The same table, as answers", p: [
        "Ranges are easier to compare as verdicts than as strings. Each cell is <code>semver.satisfies(version, range)</code>:"
      ], table: {
        head: ["Version", "^0.2.3", "~0.2.3", "^0.0.3", "~0.0.3", "^1.2.3", "~1.2.3"],
        rows: [
          ["<code>0.2.3</code>", "yes", "yes", "no", "no", "no", "no"],
          ["<code>0.2.9</code>", "yes", "yes", "no", "no", "no", "no"],
          ["<code>0.3.0</code>", "no", "no", "no", "no", "no", "no"],
          ["<code>0.0.4</code>", "no", "no", "no", "yes", "no", "no"],
          ["<code>0.1.0</code>", "no", "no", "no", "no", "no", "no"],
          ["<code>1.2.9</code>", "no", "no", "no", "no", "yes", "yes"],
          ["<code>1.3.0</code>", "no", "no", "no", "no", "yes", "no"],
          ["<code>1.9.9</code>", "no", "no", "no", "no", "yes", "no"]
        ]
      } },
      { p: [
        "Two columns that are identical for every 0.x row, and one row — <code>0.0.4</code> — where they are not. The last two rows are where the caret and the tilde earn their reputation above 1.0.0: <code>^1.2.3</code> takes 1.9.9 and <code>~1.2.3</code> does not."
      ] },
      { h: "The 0.0.z row, and the two ways it costs you", p: [
        "Ask the resolver what each range would actually install from a set of published versions and the cost becomes concrete:"
      ], code: { lines: [
        "semver.maxSatisfying([\"0.0.3\", \"0.0.4\", \"0.1.0\"], \"^0.0.3\")   // '0.0.3'",
        "semver.maxSatisfying([\"0.0.3\", \"0.0.4\", \"0.1.0\"], \"~0.0.3\")   // '0.0.4'",
        "",
        "semver.maxSatisfying([\"0.2.3\", \"0.2.9\", \"0.3.0\"], \"^0.2.3\")   // '0.2.9'",
        "semver.maxSatisfying([\"0.2.3\", \"0.2.9\", \"0.3.0\"], \"~0.2.3\")   // '0.2.9'"
      ] } },
      { ul: [
        "<b>With the tilde, 0.1.0 arrives.</b> Under the 0.x convention a minor release may break anything, and <code>~0.0.3</code> treats <code>0.1.0</code> as acceptable. That is a build that breaks on a version nobody remembers asking for.",
        "<b>With the caret, nothing arrives.</b> <code>^0.0.3</code> will not install 0.0.4 even when 0.0.4 is the release that fixes the vulnerability you are being warned about. A pinned patch is not a conservative choice; it is a frozen one."
      ] },
      { p: [
        "Which is why a package that lives at 0.0.x should be pinned exactly — <code>\"0.0.3\"</code>, or <code>--save-exact</code> — and upgraded by hand with the changelog open. A range that can only mean two things is not saving anyone an afternoon."
      ] },
      { h: "Pre-releases do not satisfy a range", p: [
        "Measured, and worth knowing before blaming the resolver:"
      ], code: { lines: [
        "semver.satisfies(\"0.2.4-beta.1\", \"^0.2.3\")   // false",
        "semver.satisfies(\"0.3.0-beta.1\", \"^0.2.3\")   // false",
        "semver.satisfies(\"1.2.4-beta.1\", \"^1.2.3\")   // false",
        "",
        "semver.satisfies(\"0.3.0-beta.1\", \"^0.2.3\", { includePrerelease: true })  // false",
        "semver.maxSatisfying([\"0.2.9\", \"0.3.0-rc.1\"], \"^0.2.3\")                 // '0.2.9'"
      ] } },
      { p: [
        "A prerelease is only admitted when the range itself names a prerelease on the same major.minor.patch, so a beta of the next minor is invisible to the range that will eventually accept its release. <code>includePrerelease</code> changes which versions are considered, not whether a 0.3.0 beta belongs to a range capped below 0.3.0 — the measured answer stays <code>false</code>."
      ] },
      { h: "So why did the build break?", p: [
        "Because the range is one of three inputs and the least likely to be the one that moved. In order:",
        "The lockfile. If <code>package-lock.json</code> is committed and CI runs <code>npm ci</code>, the installed tree is whatever the lock says; changing <code>^</code> to <code>~</code> changes nothing until the lock is regenerated. If the lock is missing, ignored, or was rewritten by a different npm major, the range is back in charge.",
        "The transitive tree. A direct dependency's own range can move a package you never named, and the semver of your package.json says nothing about it. <code>npm ls &lt;package&gt;</code> shows which parent asked for which range.",
        "The publish itself. A 0.x minor release that removes an export, drops a Node version from <code>engines</code>, or changes a default is a breaking change the convention permitted — and <code>^0.2.3</code> was never going to install it, while <code>~0.0.3</code> was.",
        "To see what a range resolves to before installing it, the same library answers from the shell:"
      ], code: { lines: [
        "npx semver -r \"^0.2.3\" 0.2.3 0.2.9 0.3.0        # 0.2.3 0.2.9",
        "npx semver -r \"~0.0.3\" 0.0.3 0.0.4 0.1.0        # 0.0.3 0.0.4",
        "",
        "node -e 'console.log(require(\"semver\").validRange(process.argv[1]))' '^0.0.3'",
        "# >=0.0.3 <0.0.4-0"
      ] } },
      { h: "The rules worth keeping", ul: [
        "<b>Read the compiled range, not the operator.</b> One <code>validRange</code> call settles what a caret or a tilde means for the version in front of you.",
        "<b>Pin 0.0.x exactly.</b> Two operators, two meanings, one patch level: the range adds risk and saves nothing.",
        "<b>Commit the lockfile and use npm ci in CI.</b> Then the range describes intent and the lock describes the build.",
        "<b>Treat a 0.x minor as a major.</b> Read its changelog before raising the ceiling, because the convention let the author break you.",
        "<b>Never infer a version from a caret above 1.0.0.</b> <code>^1.2.3</code> reaches 1.9.9 — if the project needs 1.2.x, write <code>~1.2.3</code> and mean it."
      ] }
    ],
    faq: [
      { q: "Is ^0.2.3 really the same as ~0.2.3?", a: "Yes. Both compile to >=0.2.3 <0.3.0-0 in semver 7.6.3, and the same holds for ^0.2 and ~0.2, ^0 and ~0. The difference people remember comes from the 1.x case, where the caret crosses a minor boundary and the tilde does not." },
      { q: "Does ^0.0.3 install patch releases?", a: "No. It compiles to >=0.0.3 <0.0.4-0, so 0.0.4 is out of range even though it is a patch. If the package is at 0.0.x and you want its fixes, either use ~ or pin the exact version and upgrade deliberately." },
      { q: "Why does ~0.0.3 accept 0.1.0?", a: "Because the tilde allows the last specified component to move only when a minor was given, and 0.0.3 has one: the range becomes 0.0.x up to the next minor. Under the 0.x convention, 0.1.0 may contain breaking changes, which is exactly the release a range called 'patch only' should not be choosing." },
      { q: "Why does ^1.2.3 allow 1.9.9?", a: "The caret keeps the leftmost non-zero number and allows everything to its right. At 1.2.3 that number is the major, so any 1.x.y satisfies it and 2.0.0 does not. If that is too wide, the tilde is the operator that says 'the minor must stay'." },
      { q: "Why did CI install a different version than my machine?", a: "Most often the lockfile: absent, ignored, or regenerated by a different npm version. Next is a transitive range that moved. The range in package.json is the last suspect, and the two commands that show the answer are npm ls <package> and a semver validRange of the range." },
      { q: "What does -0 mean at the end of a range?", a: "It is the prerelease floor the resolver writes: <0.3.0-0 excludes every 0.3.0 prerelease as well as 0.3.0 itself. That is why a range printed as <0.3.0-0 refuses 0.3.0-rc.1, and it is the detail a hand-written check for '< 0.3.0' usually gets wrong." }
    ],
    links: [
      { h: "/cheatsheets/semver-versioning-cheatsheet.html", t: "The ranges on one page", d: "Caret, tilde, the 0.x rules and the prerelease floors, with the resolver output for each — the sheet this answer measures against." },
      { h: "/dev-tools/", t: "The free developer tools", d: "JSON, regex, Base64, cron, diff and the rest, one HTML file each, running in the tab with nothing uploaded." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "When the install is not the problem", d: "If the build fails while fetching a package, the code in the log may be a proxy or a rate limit rather than a version at all." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "solana-rpc-429-rate-limit-backoff",
    group: "solana",
    tag: "Solana · JSON-RPC",
    question: "How do you batch Solana account reads without hitting 429?",
    shortQ: "Batching Solana reads without a 429",
    title: "How do you batch Solana account reads without hitting 429?",
    desc: "The public endpoint publishes its budget in x-ratelimit headers and caps a batch at 100 accounts — as HTTP 200 with an error body. Measured with pacing.",
    keywords: "solana rpc 429, getMultipleAccounts batch limit 100, solana public rpc rate limit, x-ratelimit-method-remaining, solana retry after backoff, json-rpc error http 200, solana getAccountInfo batch",
    lede: "A public Solana endpoint is free, shared, and honest about its budget: every response carries the counters in <code>x-ratelimit-*</code> headers, and a batch bigger than the limit comes back not as a 429 but as a perfectly ordinary <code>200</code> with an error in the body. Both facts change how a client should be written. One <code>getMultipleAccounts</code> call carrying two mints spends one method unit instead of two, and checking <code>res.ok</code> is not a check at all. Every number below was returned by a public mainnet endpoint on 10 December 2026.",
    short: [
      { b: "Batching is the cheap lever.", t: "One <code>getMultipleAccounts</code> call carrying two mints returned both accounts and spent one method unit — <code>x-ratelimit-method-remaining</code> fell from 49 to 48 — where two <code>getAccountInfo</code> calls would have spent two." },
      { b: "The budget is in the headers.", t: "The same call reported <code>x-ratelimit-method-limit: 50</code> for <code>getMultipleAccounts</code>, <code>x-ratelimit-rps-limit: 250</code> and <code>x-ratelimit-conn-limit: 40</code>; the headers do not say which window they cover, so pace on the remaining count rather than on a stopwatch." },
      { b: "An error is not always a 429.", t: "A batch of 101 addresses came back as <code>HTTP 200</code> with <code>{\"code\":-32602,\"message\":\"Too many inputs provided; max 100\"}</code>, so a client that only checks the status treats a rejected call as data — and still spent a method unit on it." }
    ],
    blocks: [
      { h: "What one call reports", p: [
        "A single <code>getMultipleAccounts</code> for two well-known mints, sent once to the public mainnet endpoint, returned the accounts and eleven headers that describe the client's position in the queue:"
      ], code: { lines: [
        "POST https://api.mainnet-beta.solana.com   ->  HTTP 200, 122 ms",
        "",
        "x-ratelimit-tier: free",
        "x-ratelimit-method-limit: 50",
        "x-ratelimit-method-remaining: 49",
        "x-ratelimit-rps-limit: 250",
        "x-ratelimit-rps-remaining: 247",
        "x-ratelimit-endpoint-limit: unlimited",
        "x-ratelimit-conn-limit: 40",
        "x-ratelimit-conn-remaining: 39",
        "x-ratelimit-connrate-limit: 40",
        "x-ratelimit-connrate-remaining: 39",
        "x-ratelimit-pubsub-limit: 5"
      ] } },
      { p: [
        "The method counter is the one to steer by: it is decremented by the method you called, before the call is judged, and 50 for <code>getMultipleAccounts</code> is tighter than the 150 an unknown method name reported in the same session. Heavy methods carry their own, smaller budgets; the response also does not say over what period the counters refill, so a client that reads <code>remaining</code> is on firmer ground than one that assumes \"per 10 seconds\"."
      ] },
      { h: "One batch, or two calls", p: [
        "The measured difference between batching and not batching is a factor of two in the budget, and the batch returns in the order it was asked:"
      ], table: {
        head: ["Request", "HTTP", "Result", "Method units"],
        rows: [
          ["<code>getMultipleAccounts[\"EPjF…Dt1v\", \"So11…1112\"]</code>", "200", "two accounts, decimals 6 and 9", "1"],
          ["<code>getAccountInfo</code> twice", "200 ×2", "the same two accounts", "2"],
          ["<code>getMultipleAccounts</code> with 101 addresses", "200", "<code>-32602 Too many inputs provided; max 100</code>", "1, spent on an error"],
          ["<code>getNopeNope</code> (a method that does not exist)", "200", "<code>-32601 Method not found</code>", "1"]
        ]
      } },
      { p: [
        "The last two rows are the ones that break naive clients. Both are HTTP 200 with a JSON-RPC <code>error</code> object, and both still consume budget. A client that checks only <code>response.ok</code> — or only the status code — will parse <code>result</code> out of an error body, get <code>undefined</code>, and either crash three frames later or, worse, treat a rejected request as an empty account."
      ] },
      { h: "What the endpoint publishes, and what its docs promise", p: [
        "The headers above are live values, not documentation. Solana's cluster reference states lower numbers — 100 requests per 10 seconds per IP overall, 40 per 10 seconds for a single RPC method, 40 concurrent connections, 40 new connections per 10 seconds, and 100 MB of data per 30 seconds — and says the published figures \"are not guaranteed to be the most up-to-date\". The headers say 250 and 50. Both cannot be the whole story, and the docs' numbers are the ones the operator commits to, so treat them as the floor.",
        "The same page defines the failure codes: <code>429</code> means the IP is over the limit and the response's <code>Retry-After</code> says how long to wait; <code>403</code> means the IP or site has been blocked, and no amount of backoff fixes that. The public endpoints are explicitly not for production traffic."
      ] },
      { h: "A batched reader that paces itself", p: [
        "The shape that respects all of it: chunk the addresses to the documented batch cap, keep connections alive and capped, read the counters, and treat a body error as an error. The Retry-After parser is the one from [[the 429 answer|/qa/http-429-retry-after-header-handling.html]], because the same two forms appear here."
      ], code: { lines: [
        "const agent = new https.Agent({ keepAlive: true, maxSockets: 8 });",
        "",
        "async function multiAccounts(mints, rpc = \"https://api.mainnet-beta.solana.com\") {",
        "  const out = [];",
        "  for (let i = 0; i < mints.length; i += 100) {          // documented max: 100",
        "    const chunk = mints.slice(i, i + 100);",
        "    for (let attempt = 1; attempt <= 5; attempt++) {",
        "      const res = await fetch(rpc, {",
        "        method: \"POST\", agent,",
        "        headers: { \"content-type\": \"application/json\" },",
        "        body: JSON.stringify({ jsonrpc: \"2.0\", id: i, method: \"getMultipleAccounts\",",
        "          params: [chunk, { encoding: \"jsonParsed\" }] })",
        "      });",
        "      const body = await res.json();",
        "      if (res.status === 429) {                            // stop, wait, retry",
        "        const ra = retryAfterMs(res.headers.get(\"retry-after\"), Date.now());",
        "        await sleep(ra == null ? fullJitter(attempt) : Math.min(60_000, ra));",
        "        continue;",
        "      }",
        "      if (body.error) throw new Error(body.error.code + \": \" + body.error.message);",
        "      out.push(...body.result.value);                      // same order as chunk",
        "      await pace(res.headers);                             // see remaining",
        "      break;",
        "    }",
        "  }",
        "  return out;",
        "}"
      ] }, note: "The <code>id</code> field matters when several calls are in flight: a JSON-RPC batch response is matched by <code>id</code>, not by arrival order, and a client that assumes order will attach the wrong account to the wrong mint. The <code>value</code> array inside one response does keep the order of the addresses asked for, with <code>null</code> where an account does not exist." },
      { h: "Pacing on the remaining count", code: { lines: [
        "async function pace(headers) {",
        "  const left = Number(headers.get(\"x-ratelimit-method-remaining\"));",
        "  const limit = Number(headers.get(\"x-ratelimit-method-limit\"));",
        "  if (!Number.isFinite(left) || !Number.isFinite(limit) || limit <= 0) return;",
        "  if (left / limit < 0.2) {",
        "    // one fifth of the method budget left: slow down before the 429 arrives",
        "    await sleep(200 + Math.random() * 300);",
        "  }",
        "}"
      ] } },
      { p: [
        "This is the difference between reacting to a 429 and not getting one: the header is a warning shot, and a client that waits when the counter is low spends its budget smoothly instead of in one burst followed by a minute of silence. It also survives a limit change, which a hard-coded 40 per 10 seconds does not — the headers above were 50 and 250 on the day they were read."
      ] },
      { h: "The rules", ul: [
        "<b>Batch to 100, never 101.</b> The cap is enforced and the error arrives as a 200; chunk the list yourself and keep the chunk's order.",
        "<b>Check the body, always.</b> A JSON-RPC error is an HTTP 200. <code>res.ok</code> proves the transport worked, not that the call did.",
        "<b>Keep connections alive and few.</b> The connection rate is the limit a parallel client hits first: 40 new connections per 10 seconds and 40 concurrent, against a default of a new socket per request.",
        "<b>Read Retry-After on a 429, and clamp it.</b> The docs say the header carries the wait; use it when present and fall back to jittered backoff when it is not.",
        "<b>Cache what does not change.</b> A mint's decimals, a token account's owner and a program's executable flag are stable; polling them once a second is the cheapest way to spend a budget.",
        "<b>Give production its own endpoint.</b> The public service is shared, rate-limited and may block an IP without notice; a paid provider with a key is the answer for anything users depend on."
      ], warn: "A 403 from these endpoints is not a rate limit and not a bug in the request: the docs describe it as an IP or site that has been blocked, and retrying makes it worse. Check the status before the backoff loop starts." }
    ],
    faq: [
      { q: "Does a 429 from a Solana endpoint come with Retry-After?", a: "Solana's cluster reference says it does, and that the header is how a client should decide when to retry. Read it in both of its allowed forms — a number of seconds or an HTTP-date — and keep a jittered fallback for the responses that carry none, as many proxies do." },
      { q: "Is a batch of 100 addresses the same as 100 requests?", a: "No. Measured, one getMultipleAccounts call carrying two addresses decremented x-ratelimit-method-remaining by one, and the batch cap is 100 addresses per call. Batching to the cap is the single largest saving available to a read-heavy client." },
      { q: "Why was my 101-address batch rejected?", a: "Because the endpoint enforces a maximum of 100 inputs and returns JSON-RPC error -32602 with the message \"Too many inputs provided; max 100\" — over HTTP 200. Chunk the list in the client and treat the error branch as a failure so the mistake shows up in a log rather than as missing data." },
      { q: "What does error -32602 mean?", a: "Invalid params: the request was understood and refused, for a reason in the message — too many inputs, a malformed address, a missing option object. It is not retryable as it stands; the request has to change." },
      { q: "Is sleeping between calls enough?", a: "A fixed sleep either wastes most of the budget or still bursts past it, because the limit is per method and per connection as well as overall. Pacing on x-ratelimit-method-remaining, keeping the connection pool small and alive, and backing off on a 429 is what actually holds a client under the limit." },
      { q: "Should I use the public endpoint for a bot?", a: "Not for one other people depend on. It is shared, its limits can change without notice, and its own documentation says it is not intended for production; a 403 can take the whole IP out with no appeal. For a personal script that reads a handful of accounts, batching and pacing are enough." }
    ],
    links: [
      { h: "/scan/", t: "Read a token's on-chain state free", d: "The scan pages read supply, authorities and holder distribution through public RPC in your browser — no wallet, no key, no sign-up." },
      { h: "/guides/solana-priority-fee-and-jito-tip.html", t: "What a transaction costs on top", d: "Priority fees and Jito tips explained, so a failed read does not get confused with a transaction that never landed." },
      { h: "/qa/http-429-retry-after-header-handling.html", t: "The Retry-After parser this page uses", d: "Both header forms, the year-120 trap in Date.parse, and the full-jitter backoff the client above runs on." }
    ]
  },

  /* ----------------------------------------------------------------- 21 */
  {
    slug: "cron-every-5-minutes-vs-at-minute-5",
    group: "developer",
    tag: "cron · scheduling",
    question: "Does */5 in the minute field mean every five minutes, or five past the hour?",
    shortQ: "Cron: */5 vs 5 in the minute field",
    title: "Cron */5 vs 5: Every Five Minutes, or Minute Five?",
    desc: "*/5 in the minute field fires 288 times a day; 5 fires once an hour at 00:05. Both print the same first run — the next ten differ.",
    keywords: "cron every 5 minutes, */5 * * * *, 5 * * * *, crontab minute field, cron step values, cron */7, cron step restarts every hour",
    lede: "The two lines differ by one character before the five, and both fire at 00:05. One keeps going five minutes later, the other waits until the next hour, and a log taken over a few minutes cannot tell them apart.",
    short: [
      { b: "A field is a list, not an expression.", t: "In the minute field <code>*/5</code> is the list 0,5,10,…,55 — twelve runs an hour, 288 a day. <code>5</code> is the single minute 5, once an hour, 24 a day." },
      { b: "Both fire at 00:05 first.", t: "The second run is where they part: 00:10 for <code>*/5</code> and 01:05 for <code>5</code>, which is why one line in a log proves nothing about the schedule." },
      { b: "A step restarts every hour.", t: "<code>*/7</code> is 0,7,…,56 and then 00 again, so the last gap of each hour is four minutes and the job runs 216 times a day, not every seven minutes." }
    ],
    blocks: [
      { h: "The field, in the words of crontab(5)", p: [
        "A cron field is a list of allowed numbers, and a step is shorthand for part of that list. The manual is explicit that the step applies inside the field it is written in:"
      ], code: { lines: [
        "A field may contain an asterisk (*), which always stands for \"first-last\".",
        "",
        "Step values can be used in conjunction with ranges. Following a range with",
        "\"/<number>\" specifies skips of the number's value through the range.",
        "Step values are also permitted after an asterisk, so if specifying a job to be",
        "run every two hours, you can use \"*/2\".",
        "",
        "minute         0-59",
        "hour           0-23"
      ] } },
      { p: [
        "So the minute field of <code>*/5</code> is the twelve values 0, 5, 10, 15, 20, 25, 30, 35, 40, 45, 50, 55 — no more. It is not “every five minutes from now”; it is those twelve minutes of every hour, forever. <code>5 * * * *</code> is the one value 5: once an hour, at five minutes past.",
        "And because the step is attached to the field rather than to the clock, it starts again at the top of every hour. That is the whole difference, and it is the source of the next surprise as soon as the step does not divide the field."
      ] },
      { h: "The next ten runs from the same moment", p: [
        "Both lines evaluated from 2026-12-10 00:00 UTC on this machine, minute by minute:"
      ], code: { lines: [
        "*/5 * * * *   next 10 after 2026-12-10 00:00Z",
        "  00:05  00:10  00:15  00:20  00:25  00:30  00:35  00:40  00:45  00:50",
        "",
        "5 * * * *     next 10 after 2026-12-10 00:00Z",
        "  00:05  01:05  02:05  03:05  04:05  05:05  06:05  07:05  08:05  09:05"
      ] } },
      { p: [
        "The first entry is identical, which is exactly how the wrong line survives a test. From the second entry on, one list is a heartbeat and the other is a daily appointment that happens to fall at :05."
      ] },
      { h: "Counted over a month", p: [
        "The same walk over every minute of December 2026 — 44,640 of them — prices the difference in runs:"
      ], table: {
        head: ["Line", "Runs in Dec 2026", "Per day", "What it actually is"],
        rows: [
          ["<code>*/5 * * * *</code>", "8,928", "288", "twelve minutes of every hour"],
          ["<code>5 * * * *</code>", "744", "24", "minute 5 of every hour"],
          ["<code>5/5 * * * *</code>", "8,184", "264", "5,10,…,55: the same cadence anchored at 5, so 00:00 is skipped"],
          ["<code>*/7 * * * *</code>", "6,696", "216", "0,7,…,56 then 00: a four-minute gap at the end of each hour"],
          ["<code>0 */5 * * *</code>", "155", "5", "the hour field: 00,05,10,15,20"]
        ]
      } },
      { p: [
        "Two rows carry the traps. <code>5/5</code> looks like a typo of <code>*/5</code> and is a different schedule: a step after a number starts at that number, so the twelve runs begin at 5 and the first five minutes of the hour are empty. And <code>*/7</code> is the manual's own example of a step that does not divide its field — 60 is not a multiple of 7, so the step runs out at 56 and the next run is at the top of the hour."
      ], note: "crontab(5) puts the same warning in its NOTES section: specifying <code>*/35</code> for the minute field “won't cause that entry to be executed every 35 minutes; instead, it will be executed twice every hour, at 0 and 35 minutes past”." },
      { h: "The same step in the other four fields", ul: [
        "<b>Hours.</b> <code>*/5</code> there is 0,5,10,15,20 — five runs a day at minute 0, measured as 155 in December. <code>5</code> in the hour field is 05:00 only.",
        "<b>Day of month.</b> <code>*/5</code> is 1,6,11,16,21,26,31 and then 1 again: seven days in a 31-day month, four in February, a one-day gap after the 31st.",
        "<b>Month.</b> <code>*/5</code> is 1,6,11 — three runs a year, not one every five months.",
        "<b>Seconds.</b> There is no seconds field. Five fields cannot express anything faster than once a minute, and <code>*/1</code> is simply <code>*</code>."
      ] },
      { h: "How to tell a schedule from a run log", p: [
        "A single execution at 00:05 is consistent with both lines, and an execution at 00:10 rules the second one out — but only if the log covers the boundary, and most sampling does not. The reliable check is a next-run listing: paste the line into the [[cron parser|/dev/cron-parser.html]], compare its ten times with the list above, and the difference is visible in the second row. The [[cron expressions cheat sheet|/cheatsheets/cron-expressions-cheatsheet.html]] has the field ranges and every step form on one page."
      ] },
      { h: "When the cadence really has to be an interval", p: [
        "<code>*/5</code> is not an interval. It never drifts, but it also never resumes where it stopped: a job that took eleven minutes from 00:05 ran again at 00:10 while the first copy was still working, and two copies of a billing task are worse than a late one.",
        "If the requirement is “five minutes after the last run finished”, a cron line cannot express it. Run every five minutes behind a lock file and let the copy that finds the lock exit, which keeps the clock honest and the work single. A systemd timer has the same limitation, and <code>OnUnitInactiveSec=5min</code> is the one form that measures from the end of the previous run — worth knowing when the interval matters more than the time on the clock."
      ] },
      { warn: "A step does not de-duplicate. The same line in /etc/cron.d and in a user crontab runs twice at every matching minute, and so do two containers that both mount a copy of the file. When a job runs twice as often as the table above says, look for the second crontab before you look at the step." }
    ],
    faq: [
      { q: "Is */5 exactly the same as 0,5,10,15,20,25,30,35,40,45,50,55?", a: "In the minute field, yes: the list and the step expand to the same twelve values, and a next-run listing shows the same ten times. The list form earns its keep when the step would start in the wrong place — 2-59/5 is 2,7,…,57, which leaves the first two minutes of each hour alone." },
      { q: "Why does an every-five-minutes job run 288 times and not 300?", a: "Because a day has 1,440 minutes and 1,440 ÷ 5 = 288 — twelve runs an hour, 24 hours. A count near 300 in a day's log means something else is running the job as well, or the line is in two crontabs." },
      { q: "Does every cron implementation expand */5 the same way?", a: "The step syntax comes from Vixie cron, which Debian and Ubuntu cron, cronie, the BSDs and BusyBox all inherit, so */5 in the minute field is those twelve values everywhere. Quartz is the exception that matters in Java: it takes a six-field expression with seconds first, so */5 in its first field is every five seconds." },
      { q: "How do I run at minute 5 and minute 35 only?", a: "Write the two values: 5,35 * * * *. A step cannot skip 30 minutes of an hour twice cleanly, but 5-59/30 expands to 5 and 35, which is the same schedule written the other way." },
      { q: "What is the quickest way to see what a line does?", a: "A next-run listing, before it is deployed. Paste it into the cron parser linked above, or run systemd-analyze calendar for a timer expression, and read ten times rather than one; the second run is the part a log usually hides." }
    ],
    links: [
      { h: "/dev/cron-parser.html", t: "Cron Expression Parser", d: "Paste a five-field line and read the next ten run times in your tab, with the minutes it expands to spelled out." },
      { h: "/cheatsheets/cron-expressions-cheatsheet.html", t: "Cron expressions cheat sheet", d: "Field ranges, step forms and the special strings on one page, so a line can be checked without the man page open." },
      { h: "/qa/cron-day-of-month-day-of-week-or-rule.html", t: "The other cron trap: day fields are ORed", d: "0 0 13 * 5 is every Friday plus every 13th — 627 runs in ten years where 15 were meant." }
    ]
  },

  /* ----------------------------------------------------------------- 22 */
  {
    slug: "http-401-vs-403-api-auth",
    group: "developer",
    tag: "HTTP · Auth",
    question: "Should an API answer a bad token with 401 or with 403?",
    shortQ: "401 vs 403 in an API",
    title: "401 vs 403 in an API: Credentials or Scope? | AutoCat",
    desc: "401 means no valid credentials and must carry WWW-Authenticate; 403 means the request was understood and refused, a valid key without the scope it needs.",
    keywords: "401 vs 403, 401 unauthorized vs 403 forbidden, www-authenticate header, api 403 invalid token, bearer challenge, insufficient scope 403, 407 proxy authentication",
    lede: "Both answers mean no, and a client that treats them as the same will either log out a user whose token was fine or retry with one that will never be accepted. The difference is a header and the promise behind it.",
    short: [
      { b: "401 is about the credentials.", t: "RFC 9110: the request “has not been applied because it lacks valid authentication credentials”, and the response MUST carry a <code>WWW-Authenticate</code> challenge." },
      { b: "403 is about the action.", t: "“The server understood the request but refuses to fulfill it” — a valid key without the scope, or a rule that has nothing to do with the key. Signing in again changes nothing." },
      { b: "The challenge is what a client can act on.", t: "A 401's challenge names the scheme and whether a refresh might help; a 403 that carries none tells the client the token was never the problem." }
    ],
    blocks: [
      { h: "The two codes, quoted", p: [
        "From RFC 9110, HTTP Semantics, the two paragraphs that decide every argument about this:"
      ], code: { lines: [
        "15.5.2  401 Unauthorized",
        "The 401 (Unauthorized) status code indicates that the request has not been",
        "applied because it lacks valid authentication credentials for the target",
        "resource. The server generating a 401 response MUST send a WWW-Authenticate",
        "header field (Section 11.6.1) containing at least one challenge applicable to",
        "the target resource.",
        "",
        "15.5.4  403 Forbidden",
        "The 403 (Forbidden) status code indicates that the server understood the",
        "request but refuses to fulfill it. A server that wishes to make public why the",
        "request has been forbidden can describe that reason in the response content."
      ] } },
      { p: [
        "The line between them is drawn in §11.4 of the same document: “A server that receives valid credentials that are not adequate to gain access ought to respond with the 403 (Forbidden) status code.” Valid but not enough is 403. Missing or invalid is 401.",
        "The name is the historical mistake. 401 has been called Unauthorized since HTTP/1.0 and has always been about authentication — who you are — while the code that means “you may not” is 403. The MUST on <code>WWW-Authenticate</code> is the part implementations skip most often."
      ] },
      { h: "What the responses look like on the wire", p: [
        "Two responses from a local server, read off the socket rather than through a client library:"
      ], code: { lines: [
        "HTTP/1.1 401 Unauthorized",
        "WWW-Authenticate: Bearer realm=\"api\", error=\"invalid_token\"",
        "Date: Thu, 10 Dec 2026 02:53:47 GMT",
        "Connection: close",
        "Transfer-Encoding: chunked",
        "",
        "HTTP/1.1 403 Forbidden",
        "Content-Type: application/json",
        "Date: Thu, 10 Dec 2026 02:53:47 GMT",
        "Connection: close",
        "Transfer-Encoding: chunked"
      ] } },
      { p: [
        "The 401 names the scheme and the failure; the 403 in this pair carries no challenge, because re-sending the same request with the same credential cannot change the outcome — only a different one can, and naming what is missing is the body's job. The bodies are empty here and do not have to be: §15.5.4 gives a server room to describe the reason in the response content, and a 403 is more useful when it does."
      ] },
      { h: "One guard, two answers", p: [
        "The rule fits in one middleware with a single decision point. This is the function the next measurement ran, verbatim:"
      ], code: { lines: [
        "function guard(req, required) {",
        "  const token = readBearer(req);            // Authorization: Bearer <token>",
        "  if (!token) {",
        "    return { status: 401, headers: { \"WWW-Authenticate\": 'Bearer realm=\"api\"' } };",
        "  }",
        "  const claims = verify(token);             // signature and exp",
        "  if (!claims) {",
        "    return { status: 401, headers: { \"WWW-Authenticate\": 'Bearer realm=\"api\", error=\"invalid_token\"' } };",
        "  }",
        "  if (!claims.scope.includes(required)) {   // valid token, not enough rights",
        "    return { status: 403, headers: { \"Content-Type\": \"application/json\" } };",
        "  }",
        "  return null;                              // the route runs",
        "}"
      ] } },
      { h: "The cases, measured", p: [
        "Three requests against that server, with the body each one got back:"
      ], table: {
        head: ["Request", "Status", "WWW-Authenticate", "Body"],
        rows: [
          ["no <code>Authorization</code> header", "401", "<code>Bearer realm=\"api\"</code>", "empty"],
          ["<code>Bearer tok-expired</code>", "401", "<code>Bearer realm=\"api\", error=\"invalid_token\"</code>", "empty"],
          ["<code>Bearer tok-read</code>, route needs <code>admin:write</code>", "403", "none", "<code>{\"error\":\"insufficient_scope\",\"required\":\"admin:write\"}</code>"]
        ]
      } },
      { p: [
        "Two 401s and one 403, and the client's behaviour should now split three ways: with no header, authenticate; with an expired token, refresh once and retry once; with the wrong scope, stop and ask for the scope. A client that sees one code for all three either loops or gives up, and both are worse than the original refusal."
      ] },
      { h: "Where the two get swapped, and what it costs", ul: [
        "<b>A 403 for an expired token.</b> The refresh path never runs, and the user is told they lack permission for something they had a minute ago.",
        "<b>A 401 for a scope problem.</b> The client refreshes, retries, is refused again, and either loops until it gives up or ends a session that was perfectly good.",
        "<b>A bare 401 with no challenge.</b> Measured on the first test server: a 401 without <code>WWW-Authenticate</code> leaves the client with nothing to act on, and RFC 9110 says the server MUST send it.",
        "<b>A 403 that invites a retry.</b> A challenge on a 403 is allowed — §11.6.1 says a server MAY send one in other responses to show that different credentials might affect the outcome — but it has to mean that credentials could help. On a scope problem they cannot.",
        "<b>A 404 instead of a 403.</b> §15.5.4 allows an origin server that wants to hide the existence of a forbidden resource to answer 404. That is a deliberate choice for tenant isolation, not an accident to be corrected.",
        "<b>A 407 for a proxy.</b> Proxy authentication is its own code with its own header, <code>Proxy-Authenticate</code>. A proxy that answers 401 sends origin credentials to the wrong place, and a client that reads 407 as 401 sends proxy credentials to the origin."
      ] },
      { h: "Reading it off a real API", p: [
        "<code>curl -sI https://host/admin</code> prints the status line first and then one line per header; a 401 without <code>WWW-Authenticate</code> is worth reporting to whoever runs the API, because the specification leaves no room for it. The full list of 4xx and 5xx meanings, and which of them a client may retry, is on the [[HTTP status codes cheat sheet|/cheatsheets/http-status-codes-cheatsheet.html]].",
        "When the token itself is in question, decode it before blaming the server: the [[JWT decoder|/dev/jwt-decoder.html]] shows <code>exp</code>, <code>nbf</code> and any scope claim in your tab, and [[decoding is not verifying|/qa/jwt-decode-vs-verify-security.html]] is the reason to read those fields and still not trust them."
      ] }
    ],
    faq: [
      { q: "Does 401 mean the password or the token was wrong?", a: "Not necessarily: it means no valid credentials arrived. That covers a missing header, a malformed scheme, an expired token, a signature from the wrong key and a token issued for another audience. The challenge's error parameter is the server's chance to say which, and a client should read it before deciding what to do." },
      { q: "Can a 403 carry WWW-Authenticate?", a: "It can. RFC 9110 §11.6.1 says a server MAY send a challenge in other responses to indicate that supplying different credentials might affect the outcome. The question to ask is whether re-authenticating could help: for an insufficient scope it usually cannot, so a client that retries on any challenge will loop." },
      { q: "Is 404 better than 403 when a resource must stay hidden?", a: "RFC 9110 §15.5.4 allows an origin server that wishes to hide the existence of a forbidden resource to answer 404 instead. It is a real trade: the caller stops learning that the resource exists, and the operator stops getting a clean signal that a permission was denied." },
      { q: "What about proxy authentication?", a: "That is 407 Proxy Authentication Required with a Proxy-Authenticate challenge, not 401. A proxy that answers 401 sends the client's origin credentials to the wrong place, and a client that treats 407 as 401 sends proxy credentials to the origin." },
      { q: "Should a client log the user out at the first 401?", a: "Only after the refresh attempt fails. The usual ladder is: on 401, refresh once, retry once, and end the session if the retry is refused again. A 401 handled without that ladder logs people out whenever a token expires mid-request, which is a normal event and not an attack." },
      { q: "Is 403 the same as 401 for a request with no credentials at all?", a: "No, and the choice changes the user experience: 401 makes a client ask for credentials, 403 tells it that asking will not help. An API that answers 403 to a request with no header leaves the client with no way to know that signing in would work." }
    ],
    links: [
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "HTTP status codes cheat sheet", d: "Every 4xx and 5xx in one table, with whether a client should retry, re-authenticate or stop." },
      { h: "/dev/jwt-decoder.html", t: "JWT decoder", d: "Paste a bearer token and read exp, nbf and the claims in your tab — nothing uploaded, and no signature check." },
      { h: "/qa/jwt-decode-vs-verify-security.html", t: "Decoding a JWT is not verifying it", d: "Why a payload you can read is not a payload you can trust, and where the check has to happen." }
    ]
  },

  /* ----------------------------------------------------------------- 23 */
  {
    slug: "json-stringify-undefined-nan-null",
    group: "developer",
    tag: "JavaScript · JSON",
    question: "Why does JSON.stringify drop undefined keys but turn NaN into null?",
    shortQ: "JSON.stringify: undefined vs null vs NaN",
    title: "Why does JSON.stringify drop undefined keys but turn NaN into null?",
    desc: "A key whose value is undefined is left out of the string while NaN, Infinity and undefined in an array become null — and a BigInt throws. With the outputs.",
    keywords: "json.stringify undefined, json stringify removes undefined, json.stringify nan null, json stringify infinity, json stringify bigint error, json round trip undefined",
    lede: "Serialising has to produce JSON, and JSON knows four primitives: string, number, boolean, null. A JavaScript value outside those four is either skipped or replaced, and which one happens depends on whether the engine is walking an object or an array.",
    short: [
      { b: "In an object the key disappears.", t: "<code>JSON.stringify({ a: 1, b: undefined })</code> is <code>{\"a\":1}</code>: the key is not written as null, it is not written at all." },
      { b: "In an array the slot becomes null.", t: "An array's length has to survive, so <code>JSON.stringify([undefined, NaN, () =&gt; 1])</code> is <code>[null,null,null]</code>." },
      { b: "BigInt is the value that throws.", t: "<code>TypeError: Do not know how to serialize a BigInt</code>, because writing it as a JSON number would lose the precision the type was chosen for." }
    ],
    blocks: [
      { h: "The rule, in one paragraph of documentation", p: [
        "MDN states both halves together, and they are the whole answer:"
      ], code: { lines: [
        "undefined, Function, and Symbol values are not valid JSON values. If any such",
        "values are encountered during conversion, they are either omitted (when found",
        "in an object) or changed to null (when found in an array).",
        "",
        "The numbers Infinity and NaN, as well as the value null, are all considered",
        "null. (But unlike the values in the previous point, they would never be omitted.)"
      ] } },
      { p: [
        "ECMA-262 reaches the same place through steps instead of a sentence. <code>SerializeJSONProperty</code> returns <code>undefined</code> for a value that has no JSON form, the object's serialisation skips a property whose value came back <code>undefined</code>, and <code>SerializeJSONArray</code> writes the token <code>null</code> in the slot so that the indices of everything after it stay where they were.",
        "That last clause is the reason the two behaviours differ at all: an object is a set of named members and can lose one without changing the meaning of the others, while an array is a sequence whose positions are the meaning."
      ] },
      { h: "Every case, run", p: [
        "Node v22.14.0, one call per row:"
      ], table: {
        head: ["Value", "JSON.stringify(value)"],
        rows: [
          ["<code>{ a: undefined }</code>", "<code>{}</code>"],
          ["<code>{ a: null }</code>", "<code>{\"a\":null}</code>"],
          ["<code>{ a: NaN, b: Infinity, c: -Infinity }</code>", "<code>{\"a\":null,\"b\":null,\"c\":null}</code>"],
          ["<code>{ a: () =&gt; 1 }</code>", "<code>{}</code>"],
          ["<code>[undefined, NaN, () =&gt; 1]</code>", "<code>[null,null,null]</code>"],
          ["<code>[, , ,]</code> — three holes", "<code>[null,null,null]</code>"],
          ["<code>{ a: 1n }</code>", "throws <code>TypeError: Do not know how to serialize a BigInt</code>"],
          ["<code>{ toJSON: () =&gt; \"short\" }</code>", "<code>\"short\"</code>"],
          ["<code>new Date(0)</code>", "<code>\"1970-01-01T00:00:00.000Z\"</code>"],
          ["<code>JSON.stringify(undefined)</code>", "<code>undefined</code> — the value, not the string"]
        ]
      } },
      { h: "The round trip that changes the shape", p: [
        "The key existed, had a value, and did not survive the trip:"
      ], code: { lines: [
        "Object.keys({ id: 7, note: undefined })      [\"id\",\"note\"]",
        "\"note\" in { id: 7, note: undefined }         true",
        "JSON.stringify({ id: 7, note: undefined })   {\"id\":7}",
        "Object.keys(JSON.parse('{\"id\":7}'))          [\"id\"]"
      ] } },
      { p: [
        "This matters wherever <code>undefined</code> was carrying a meaning. A patch document built by <code>JSON.stringify</code> says nothing about <code>note</code>, so a merge-patch server keeps the old value, and the client that meant “clear this field” has sent an instruction to leave it alone. JSON Merge Patch (RFC 7386) makes the two exactly opposite: a member whose value is <code>null</code> is removed, and a member that is absent is left as it is.",
        "So <code>undefined</code> and <code>null</code> are not interchangeable on the way out. Decide which one the wire format means and write that one into the object; a serialiser cannot guess which of the two you intended."
      ] },
      { h: "Three fixes, one per problem", ul: [
        "<b>A null-preserving replacer.</b> <code>JSON.stringify(value, (k, v) =&gt; v === undefined ? null : v)</code> on <code>{ a: undefined }</code> produced <code>{\"a\":null}</code>: every key is written and the receiver sees an explicit null.",
        "<b>A null written at the source.</b> If the field is nullable in the schema, put <code>null</code> in the object and the problem never arrives — the serialiser has nothing to drop.",
        "<b>A string for a BigInt.</b> <code>(k, v) =&gt; typeof v === \"bigint\" ? v.toString() : v</code> keeps the digits; a JSON number would not, as [[why an 18-digit ID changes after JSON.parse|/qa/why-json-parse-breaks-18-digit-ids.html]] shows from the other side of the same limit."
      ] },
      { h: "What is not a JSON problem", p: [
        "Two of these get blamed on JSON and are not. <code>toJSON</code> is the object's own chance to say how it wants to be written — <code>Date</code> uses it to produce an ISO string, which is why a date leaves as text and comes back as text — and <code>Symbol</code>-keyed properties are outside JSON's model entirely, so they are dropped before any value is considered and a replacer array cannot bring them back either."
      ] },
      { h: "Check the payload before it ships", p: [
        "Paste the object into the [[JSON formatter|/dev/json-formatter.html]] and read the string, not the object: that is exactly what the receiver will parse, and the keys that vanished show up as the difference. For a number that arrives with its last digits changed, the same tool's parse path is where to look next, and [[why token amounts drift|/qa/json-bigint-precision-loss-javascript.html]] covers the arithmetic behind it."
      ] },
      { warn: "A log line built with <code>JSON.stringify({ id, note })</code> is empty when every field is <code>undefined</code> — <code>{}</code> is the most misleading line a logger can print. Log the keys and their types when a payload matters, not only the serialised object." }
    ],
    faq: [
      { q: "Does JSON.stringify modify the object?", a: "No. It reads the properties and calls toJSON where one exists; the object is unchanged. The mutation people see is usually a second reference to the same nested object being edited elsewhere before the string was written." },
      { q: "Why does a Date become a string?", a: "Date.prototype.toJSON returns toISOString, so the value is serialised as an ISO 8601 string in UTC. Parsing it back gives a string, not a Date — the type is not in JSON, so whatever revives it has to put the type back." },
      { q: "Is null the same as undefined after a round trip?", a: "Only one direction is lossless. null survives as null; undefined in an object never reaches the string, and undefined in an array arrives as null. After JSON.parse, an undefined property and a missing one are the same thing: absent." },
      { q: "Why does a Symbol-keyed property disappear?", a: "Because JSON object members have string names and a Symbol is not one; the serialiser ignores those properties entirely, including when a replacer array names the symbol. Copy the value onto a string key first if it has to travel." },
      { q: "Can a BigInt be sent in JSON at all?", a: "Not as a number: JSON has one number type, defined by IEEE-754, and it cannot hold a 64-bit integer exactly. Send it as a string and let the receiver parse a big integer, or choose a format with an integer type of its own." },
      { q: "Why does JSON.stringify return undefined rather than a string?", a: "Because a value with no JSON form at the top level has nothing to serialise — there is no enclosing object to skip the member of and no array slot to fill. The return type includes undefined for exactly this case, and code that feeds it straight into a request body sends nothing, or the wrong thing." }
    ],
    links: [
      { h: "/dev/json-formatter.html", t: "JSON formatter", d: "Reads, formats and validates a payload in your tab, and shows the parse error at the line it happened on." },
      { h: "/qa/why-json-parse-breaks-18-digit-ids.html", t: "The same limit, on the way in", d: "Why an 18-digit ID is rounded by JSON.parse before your code sees it, and the three ways to keep the digits." },
      { h: "/qa/json-bigint-precision-loss-javascript.html", t: "Why token amounts drift", d: "0.1 + 0.2, 1e18 + 1 and the maximum exact integer — the arithmetic behind both pages." }
    ]
  },

  /* ----------------------------------------------------------------- 24 */
  {
    slug: "curl-data-implies-post-vs-get",
    group: "developer",
    tag: "curl · HTTP",
    question: "Why does curl send a POST as soon as I add -d?",
    shortQ: "curl -d makes the request a POST",
    title: "curl -d Makes It a POST, and -G Puts the Data in the URL",
    desc: "Add -d and curl switches to POST, sets a form content type and sends a body; -G keeps the data and moves it into the query string. Measured locally.",
    keywords: "curl -d post, curl -d get, curl -G, curl -X GET -d body, curl data binary newline, curl content-type form-urlencoded, curl sends post",
    lede: "curl chooses the method from what you gave it to send. -d is a body, and a body on an HTTP request means POST unless a flag says otherwise — which is why a command that reads like a query arrives at the server as a write.",
    short: [
      { b: "-d is data for the body, and a body means POST.", t: "The manual: -d “Sends the specified data in a POST request” and sets the form content type, with no <code>-X</code> needed to say so." },
      { b: "-G keeps the data and drops the body.", t: "<code>-G -d a=1 -d b=2</code> arrived as <code>GET /submit?a=1&amp;b=2</code> with no body and no content type: the same bytes, in the URL." },
      { b: "-X GET -d sends a GET with a body.", t: "The method is overridden and the body still goes, form type attached — legal HTTP that many servers, caches and proxies will not read the way you expect." }
    ],
    blocks: [
      { h: "The two options, from the manual", code: { lines: [
        "-d, --data <data>",
        "    (HTTP MQTT) Sends the specified data in a POST request to the HTTP",
        "    server, in the same way that a browser does when a user has filled in an",
        "    HTML form and presses the submit button. This makes curl pass the data to",
        "    the server using the content-type application/x-www-form-urlencoded.",
        "",
        "-G, --get",
        "    (HTTP) When used, this option makes all data specified with --data,",
        "    --data-binary or --data-urlencode to be used in an HTTP GET request",
        "    instead of the POST request that otherwise would be used. curl appends",
        "    the provided data to the URL as a query string."
      ] } },
      { p: [
        "Read the second one closely: it does not add a query string to whatever method you chose, it changes POST into GET. The two options are alternatives for the same data, not filters applied one after the other, which is why <code>-G</code> alone with nothing to send changes nothing at all."
      ] },
      { h: "What the server received", p: [
        "One local Node server, one log line per request, curl 8.14.1:"
      ], table: {
        head: ["Command", "Method", "Target", "Content-Type", "Length", "Body"],
        rows: [
          ["<code>curl URL</code>", "GET", "<code>/submit</code>", "—", "—", "—"],
          ["<code>curl -d id=7 URL</code>", "POST", "<code>/submit</code>", "<code>application/x-www-form-urlencoded</code>", "4", "<code>id=7</code>"],
          ["<code>curl -d '{\"id\":7}' -H 'Content-Type: application/json' URL</code>", "POST", "<code>/submit</code>", "<code>application/json</code>", "8", "<code>{\"id\":7}</code>"],
          ["<code>curl -G -d id=7 URL</code>", "GET", "<code>/submit?id=7</code>", "—", "—", "—"],
          ["<code>curl -X GET -d id=7 URL</code>", "GET", "<code>/submit</code>", "<code>application/x-www-form-urlencoded</code>", "4", "<code>id=7</code>"],
          ["<code>curl -X POST URL</code>", "POST", "<code>/submit</code>", "—", "—", "—"],
          ["<code>curl -I URL</code>", "HEAD", "<code>/submit</code>", "—", "—", "—"]
        ]
      } },
      { p: [
        "Row six is worth a second look: <code>-X POST</code> with nothing to send produced a POST with no <code>Content-Type</code> and no <code>Content-Length</code> at all, because curl had no body to describe. A server that requires a length may answer 411 Length Required, and a server that branches on content type sees neither header — <code>-d ''</code> is the way to send an empty body with the headers that belong to one."
      ] },
      { h: "The @ and the newline that disappears", p: [
        "A file given to -d is not sent byte for byte. The manual says carriage returns and newlines are stripped from a file read this way, and a nine-byte file arrives as eight:"
      ], code: { lines: [
        "printf '{\"id\":7}\\n' > payload.json       9 bytes on disk",
        "curl -d @payload.json                     POST, length 8, body {\"id\":7}",
        "curl --data-binary @payload.json          POST, length 9, body {\"id\":7}\\n"
      ] } },
      { p: [
        "For JSON this is the difference between a body a strict parser accepts and one it may refuse on trailing whitespace — harmless in most parsers, and a signature mismatch wherever the body is hashed. <code>--data-binary @file</code> sends the file exactly as it is, and that is the option for JSON and for anything signed."
      ] },
      { h: "When the data has to be in the URL", p: [
        "<code>-G</code> exists because some endpoints take parameters only in the query string, and because a GET is cacheable, shareable and visible in a log — three things a POST body is not. The form that keeps the encoding right is <code>-G --data-urlencode</code>:"
      ], code: { lines: [
        "curl -G --data-urlencode 'q=x y' URL        GET /submit?q=x+y",
        "curl -G -d 'q=x y' URL                      curl: (3) URL rejected: Malformed input to a URL function"
      ] } },
      { p: [
        "The second line is not a quirk to work around: <code>-d</code> puts the bytes into the string exactly as typed, and a raw space is not legal in a request target. <code>--data-urlencode</code> is the option that encodes, and it sends a space as <code>+</code> in a query — the same question as [[%20 vs +|/qa/url-encode-percent20-vs-plus-query.html]], from the command line."
      ] },
      { h: "The form for each job", ul: [
        "<b>A JSON API.</b> <code>-H 'Content-Type: application/json' --data-binary @body.json</code>: the file's bytes are the body, including the newline at the end.",
        "<b>A form post.</b> <code>-d a=1 -d b=2</code>: curl joins the pieces with <code>&amp;</code> and sets the form content type, which is what the browser would have sent.",
        "<b>A GET with parameters.</b> <code>-G --data-urlencode 'q=x y'</code>: the URL carries the data and the encoding is done for you.",
        "<b>No body at all.</b> <code>-X POST</code> or <code>--head</code>; remember that neither adds a content type, so a server may not recognise the request as the one you meant.",
        "<b>Following a redirect.</b> A 301 or 302 answers a POST with a GET and the body is dropped; expect the second request to carry nothing, and use <code>-v</code> to see both."
      ] },
      { h: "Seeing it before it reaches the server", p: [
        "<code>curl -v</code> prints the request line and the headers curl built, and <code>--trace-ascii -</code> prints the body too — the fastest way to catch a POST that was meant to be a GET, or a JSON body that lost its content type. The other options, with the exit codes, are on the [[curl cheat sheet|/cheatsheets/curl-cheat-sheet.html]]; what came back is on the [[status codes cheat sheet|/cheatsheets/http-status-codes-cheatsheet.html]]."
      ] },
      { warn: "A state-changing request should never be built from <code>-X POST</code> plus a query string. Proxies, caches and browsers treat the method and the URL independently, and a retry of a state-changing request is not the same as a re-read of it. Keep the method honest and put the data where the method says it goes." }
    ],
    faq: [
      { q: "Is -d the same as --data-raw?", a: "Almost: --data-raw is -d without the special meaning of @, so a payload that starts with an @ is sent literally instead of being read from a file. Neither one encodes anything — as the manual says, the data is passed on exactly as it was provided." },
      { q: "How do I add a query string to a GET request?", a: "Either write it into the URL, or use -G with --data-urlencode so that curl builds it and encodes the values. -G on its own does nothing: it is the flag that tells curl where the data from -d should go." },
      { q: "Why did my server see an empty body?", a: "Two usual causes: the request was a GET because -G was used, or it was a POST that the server answered with a 301 or 302 and curl followed as a GET, dropping the body. A trace with -v or --trace-ascii shows both requests and settles which one happened." },
      { q: "Can I send a body with DELETE or PATCH?", a: "Yes — -X PATCH -d '…' or -X DELETE -d '…' sends it, and the content type follows -d. The method flag does not make a server understand the body, though; check that the endpoint reads one for that method before relying on it." },
      { q: "Does -d encode my data?", a: "No. A space, an ampersand or a plus inside -d is sent as typed, which is why a form value with special characters needs --data-urlencode. The one character with a meaning of its own is @: it says the rest is a file name, unless --data-raw is used instead." },
      { q: "Why is the trailing newline missing from my JSON?", a: "Because -d given a file strips carriage returns and newlines, while --data-binary keeps them. If the body is hashed, signed or compared byte for byte, use --data-binary and the file's exact contents." }
    ],
    links: [
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "curl cheat sheet", d: "The flags that change the method, the body and the headers, and the exit codes that explain a command that failed silently." },
      { h: "/cheatsheets/http-status-codes-cheatsheet.html", t: "HTTP status codes cheat sheet", d: "What the server's answer means for a retry, including the 411 that follows a POST with no length." },
      { h: "/qa/url-encode-percent20-vs-plus-query.html", t: "Why %20 becomes + in a query", d: "The encoding behind -G --data-urlencode, and the reason a raw space is rejected before the request leaves." }
    ]
  },

  /* ----------------------------------------------------------------- 25 */
  {
    slug: "regex-greedy-vs-lazy-matching",
    group: "developer",
    tag: "Regex · quantifiers",
    question: "Why does a greedy .* swallow the whole line while a lazy .*? stops at the first tag?",
    shortQ: "Greedy .* vs lazy .*?",
    title: "Greedy .* vs Lazy .*? in a Regex, With the Runs | AutoCat",
    desc: "A greedy quantifier takes as much as it can and gives characters back one at a time; a lazy one takes as little as it can. Both matches, and the cost.",
    keywords: "regex greedy vs lazy, .*? lazy quantifier, regex backtracking, regex matches too much, non-greedy regex, catastrophic backtracking, redos",
    lede: "The two patterns differ by one character and can return different text from the same line. In the worst case they differ by four orders of magnitude in time.",
    short: [
      { b: "Greedy takes the most, then gives back.", t: "A quantifier is greedy unless a <code>?</code> follows it: it matches as many characters as it can and backtracks until the rest of the pattern fits." },
      { b: "Lazy starts at zero and grows.", t: "<code>&lt;(.*?)&gt;</code> on <code>&lt;b&gt;bold&lt;/b&gt;</code> returns <code>&lt;b&gt;</code> where <code>&lt;(.*)&gt;</code> returns the whole line, quotes included." },
      { b: "The cost appears with nesting.", t: "<code>(a+)+$</code> on 26 a's ending in <code>!</code> took 234 ms; <code>^a+$</code> took under a microsecond, and every two more a's multiply the first by about four." }
    ],
    blocks: [
      { h: "One line, two answers", p: [
        "The same string, read by both patterns, printed exactly as Node produced it:"
      ], code: { lines: [
        "input             <b>bold</b> and <i>italic</i>",
        "/<(.*)>/          match \"<b>bold</b> and <i>italic</i>\"",
        "                  group 1 \"b>bold</b> and <i>italic</i\"",
        "/<(.*?)>/         match \"<b>\"",
        "                  group 1 \"b\""
      ] } },
      { p: [
        "The greedy pattern consumed to the end of the line and then gave characters back until a <code>&gt;</code> let the rest of the pattern match — and the last <code>&gt;</code> is at the very end, so the match is the whole line and the capture starts after the first <code>&lt;</code>. The lazy pattern stopped at the first <code>&gt;</code> it could reach.",
        "Neither is more correct. They answer different questions: “the last tag” and “the first tag”. The bug is almost never the quantifier; it is choosing one without deciding which question the line asks."
      ] },
      { p: [
        "Make the delimiter appear twice and the difference is content, not just length:"
      ], code: { lines: [
        "input             /v1.2.3/build/foo/v9.9.9/build",
        "/\\/v(.*)\\/build/   group 1 \"1.2.3/build/foo/v9.9.9\"",
        "/\\/v(.*?)\\/build/  group 1 \"1.2.3\""
      ] } },
      { p: [
        "Here the trailing literal is what confines a greedy match: it stops at the last <code>/build</code> in the line, while the lazy one stops at the first. When the input holds a single occurrence, both agree — which is exactly why a mistake of this kind passes every test written against a short sample."
      ] },
      { h: "Under the global flag the count changes", code: { lines: [
        "/<.*>/g  on <a><b><c>   [\"<a><b><c>\"]",
        "/<.*?>/g on <a><b><c>   [\"<a>\",\"<b>\",\"<c>\"]"
      ] } },
      { p: [
        "<code>String.prototype.match</code> with <code>g</code> restarts after each match, so a greedy quantifier that reached the end of the string has nothing left to find and returns one element where the lazy one returns three. “My regex only finds the first tag” and “my regex only returns one match” are the same question asked from two sides."
      ] },
      { h: "What the specification says", p: [
        "ECMA-262 defines both forms in its grammar: <code>*</code>, <code>+</code>, <code>?</code> and <code>{n,m}</code> are greedy, and the same quantifier followed by <code>?</code> is the non-greedy form. The semantics are a repetition tried as many times as possible (greedy) or as few as possible (lazy), with the rest of the pattern attempted at each step — the behaviour usually called backtracking, and the reason the order of a pattern's parts matters as much as the parts themselves."
      ] },
      { h: "The cost, measured", p: [
        "Same machine, median of five runs after a warm-up:"
      ], table: {
        head: ["Pattern", "Input", "Median"],
        rows: [
          ["<code>(a+)+$</code>", "20 a's + <code>!</code>", "3.58 ms"],
          ["<code>(a+)+$</code>", "22 a's + <code>!</code>", "14.48 ms"],
          ["<code>(a+)+$</code>", "24 a's + <code>!</code>", "58.70 ms"],
          ["<code>(a+)+$</code>", "26 a's + <code>!</code>", "234.52 ms"],
          ["<code>^a+$</code>", "20–26 a's + <code>!</code>", "0.0001–0.0002 ms"]
        ]
      } },
      { p: [
        "The failing input is the expensive one. Because the string ends in <code>!</code>, the anchored pattern must fail, and <code>(a+)+</code> has exponentially many ways to split the same run of a's before it can conclude that none of them works. Two more characters multiply the time by about four, which is what <code>2<sup>n</sup></code> looks like at this size: the same line at 40 characters would take roughly an hour on this machine by the same doubling, and at 60 it does not finish in any useful time.",
        "The fix is not a faster machine. It is a pattern whose work is bounded: <code>a+$</code> instead of <code>(a+)+$</code>, a negated class instead of a lazy dot, a bound like <code>.{0,64}</code> where a bound exists, and an input length cap in front of anything a stranger can send."
      ] },
      { h: "Choosing the pattern", ul: [
        "<b>The first delimiter: lazy, or a negated class.</b> <code>&lt;.*?&gt;</code> stops at the first <code>&gt;</code>; <code>&lt;[^&gt;]*&gt;</code> cannot pass one at all, and is usually faster because there is nothing to give back.",
        "<b>The last delimiter: greedy.</b> <code>/v(.*)/build</code> wants the last <code>/build</code> in the line, and the greedy form says exactly that.",
        "<b>Both anchors, always.</b> <code>^.*$</code> with the <code>m</code> flag is a line; <code>.*</code> alone is a fragment, and the same pattern will match inside a word it was never meant for.",
        "<b>A bounded quantifier where a bound exists.</b> <code>.{0,64}</code> fails in a fixed number of steps on a hostile input, where <code>.*</code> will walk a megabyte."
      ] },
      { warn: "A lazy quantifier is not automatically the safe one. <code>.*?</code> at the end of a pattern still backtracks as far as the string allows, and a lazy quantifier nested inside another one backtracks just as badly as a greedy quantifier does. The fix for a slow pattern is to remove the ambiguity — a negated class, an anchor, a bound — not to add a question mark and hope." },
      { h: "The other half: a dot does not match a line break", p: [
        "The second half of “why does my regex match nothing”: <code>.</code> excludes line terminators unless the <code>s</code> flag is set. Measured:"
      ], code: { lines: [
        "/a.*b/.test('a\\nb')        false",
        "/a.*b/s.test('a\\nb')       true",
        "/a[\\s\\S]*b/.test('a\\nb')  true",
        "/^.*$/.test('a\\nb')        false",
        "/^.*$/m.exec('a\\nb')[0]    \"a\""
      ] } },
      { p: [
        "<code>[\\s\\S]</code> is the older way to say “anything, newlines included”, and it is still needed where the engine has no <code>s</code> flag. The <code>m</code> flag changes what <code>^</code> and <code>$</code> anchor to, not what <code>.</code> matches — two flags with two jobs, and a common source of a pattern that works on one line and stops silently at the first break."
      ] },
      { h: "Test the exact line before it ships", p: [
        "The [[regex tester|/dev/regex-tester.html]] shows every match and every capture group for a pattern and a sample you paste, in your tab, with the flags as checkboxes — the quickest way to see what a greedy quantifier swallowed. The [[JavaScript regex cheat sheet|/cheatsheets/javascript-regex-cheatsheet.html]] has the quantifiers, the lookarounds and the flags in one table."
      ] }
    ],
    faq: [
      { q: "Is ? after a quantifier the same as optional?", a: "No. After an atom, ? makes it optional (zero or one). After a quantifier, ? makes that quantifier lazy. a?? is both at once — an optional a, tried lazily — while a?* is a syntax error, because there is nothing for the second quantifier to repeat." },
      { q: "Is a lazy match faster?", a: "Sometimes, and not for the reason people assume: it examines fewer characters before it can stop, so a pattern that needs only the first match often finishes sooner. On a failing match both forms can walk the same exponential tree, and a lazy quantifier nested inside another one is no safer at all." },
      { q: "Why does .* stop at the end of the first line?", a: "Because . does not match line terminators by default. Add the s flag for dotAll, or use [\\s\\S] where the flag is unavailable — and remember that ^ and $ still anchor to the whole string until the m flag is set." },
      { q: "How do I match the last occurrence of something?", a: "Use a greedy quantifier with an anchor — /.*\\/([^\\/]+)$/ takes the last path segment — or use lastIndexOf for a literal. A lazy quantifier with a global match gives you every occurrence, which is a different answer from the last one." },
      { q: "Why does the same regex hang the server on one input?", a: "Nested quantifiers or overlapping alternatives let the engine try exponentially many ways to fail. The measured line above goes from 3 ms to 234 ms with six more characters. Rewrite it without the nesting, bound its quantifiers, cap the input length, and never run a user-supplied pattern without a time limit." },
      { q: "Does any engine turn backtracking off?", a: "Yes, and it is the better fix when you control the engine. V8 in Node has an optional linear-time engine for the patterns it supports, Go's RE2 and Rust's regex never backtrack, and they all give up backreferences and lookarounds in exchange. In a browser the practical answer is a pattern that cannot blow up." }
    ],
    links: [
      { h: "/dev/regex-tester.html", t: "Regex tester", d: "Paste a pattern and a sample; every match and capture group is shown, with the flags as checkboxes, in your tab." },
      { h: "/cheatsheets/javascript-regex-cheatsheet.html", t: "JavaScript regex cheat sheet", d: "Quantifiers, classes, lookarounds and flags on one page, with the greedy and lazy forms side by side." },
      { h: "/qa/url-encode-percent20-vs-plus-query.html", t: "A pattern that bites in a URL", d: "Where a permissive quantifier passes validation and the encoded form still differs — the same kind of too-loose match." }
    ]
  },

  {
    slug: "solana-priority-fee-to-validator-simd-0096",
    group: "solana",
    tag: "Solana · Fees",
    question: "Who receives the Solana priority fee, and is any of it burned any more?",
    shortQ: "Who receives the Solana priority fee",
    title: "Who Gets the Solana Priority Fee? SIMD-0096, Explained",
    desc: "SIMD-0096 pays 100% of a Solana priority fee to the validator that lands the block; before it, half was burned. What changed, and what the base fee still burns.",
    keywords: "who gets solana priority fee, simd-0096, priority fee burned, reward full priority fee to validator, solana fee burn, base fee burn, validator revenue, solana transaction fee breakdown",
    lede: "Every Solana transaction that carries a priority fee hands all of it to the validator that schedules it. That was not always true: until SIMD-0096 activated, half of the priority fee was burned and half went to the leader, and a guide written before then describes a split that no longer exists.",
    short: [
      {"b":"The validator receives all of it.","t":"With the SIMD-0096 feature gate <code>3opE3EzA…</code> active on mainnet, 100% of the priority fee is paid to the validator that produces the block, where the earlier rule burned half and paid half."},
      {"b":"The base fee still burns half.","t":"5,000 lamports per signature is split down the middle — half destroyed, half to the validator — and SIMD-0096 did not touch that part."},
      {"b":"A failed transaction pays it too.","t":"Both parts are collected whether the transaction lands or aborts, and a transaction with no <code>SetComputeUnitPrice</code> pays only the base fee."},
    ],
    blocks: [
      {"h":"What changed, in one table","p":["A transaction pays two separate fees, and only one of them changed. They are collected separately in the runtime, which is why a fee report and a burn report stopped agreeing with each other:"],"table":{"head":["Fee","Before SIMD-0096","Now","Set by"],"rows":[["Priority fee","50% burned, 50% to the validator","100% to the validator","<code>SetComputeUnitPrice</code> × <code>SetComputeUnitLimit</code>"],["Base fee","50% burned, 50% to the validator","Unchanged: 50% burned, 50% to the validator","5,000 lamports per signature"],["Jito tip","A transfer to a tip account","Unchanged","A transfer instruction the transaction carries"]]}},
      {"p":["The priority fee is the bid for block space, so moving all of it to the leader changes who profits from congestion. The base fee is the flat cost of a signature and stays where it was: half of it is still destroyed, and that is the only part of an ordinary transfer that removes SOL from supply."]},
      {"h":"Why the change was made","p":["The proposal's own example is the clearest way to see the motive. A trader willing to pay for priority had a cheaper route than the fee mechanism: pay the leader 75% directly, rather than pay a 100% priority fee of which the leader received 50%. The mechanism rewarded the side deal, and the fix was to pay the leader the whole fee so that the visible, auditable bid is also the best one.","SIMD-0096 was merged in January 2024, is implemented in Agave 2.0 and later, is listed as implemented in Firedancer, and its feature gate is active on mainnet from epoch 741 (devnet 805, testnet 744). A page that still describes a 50/50 burn of the priority fee is describing code from before that gate."]},
      {"h":"What it costs the network","p":["The SIMD states its own drawback rather than leaving it to be discovered: with no burn, a leader can include a transaction that pays itself an inflated priority fee at almost no cost, because it collects what it reports. Inflated reporting can make wallets and fee estimators believe the market price is higher than it is.","That is worth holding on to when an estimate looks high. The number an estimator prints is derived from recent blocks, and recent blocks are chosen by the same validators who collect the bid — so it is a sample of other people's bids, not a price anybody set."]},
      {"h":"Reading the fee you actually paid","p":["The RPC reports one number for the whole fee, <code>meta.fee</code>. The split is arithmetic on it, because the base fee is fixed per signature:"],"code":{"lines":["// getTransaction, one signature, fee 7,108 lamports","base fee      = 5_000 * 1     = 5,000 lamports","priority fee  = 7_108 - 5_000 = 2,108 lamports","","// the same transaction under the old 50/50 split would have burned","2_108 / 2 = 1_054 lamports    // and paid the leader the other 1,054"]}},
      {"p":["The 4,805 compute units the same transaction consumed do not appear in that arithmetic at all: the priority part came from the limit the transaction requested, not from the work it did. That rule is older than SIMD-0096 and unchanged by it, and it has its own answer here.","If you are reconciling a ledger against an older note that says half of every priority fee burned, the difference is the note, not your transaction."]},
      {"h":"Where this shows up in your own numbers","ul":["<b>A fee estimator.</b> <code>getRecentPrioritizationFees</code> returns what recent blocks charged per compute unit; under the old rule a fraction of that was destroyed, and now none of it is, so a private model that still discounts for burn will bid low.","<b>A burn report.</b> Only the base fee contributes to the SOL destroyed by ordinary transfers. A dashboard that adds half of every priority fee to a burn total overstates it by exactly that half.","<b>A retry loop.</b> Both parts are charged on a failed transaction, so a loop that re-signs a high price until something lands pays the validator on every attempt, including the ones that abort.","<b>A treasury that pays the fee.</b> Nothing is refunded and nothing is shared: the lamports leave the fee payer and arrive at one address, the leader of that slot."],"warn":"A priority fee is not a promise that a transaction lands. It changes the order a scheduler prefers, and a transaction can still fail on a stale blockhash or a slippage bound after paying both parts of the fee."},
    ],
    faq: [
      {"q":"Does any part of my transaction fee still get burned?","a":"Part of the base fee does. Every signature costs 5,000 lamports, of which half is burned and half goes to the validator, and that split is unchanged. The priority fee is not burned at all since SIMD-0096. A plain transfer with no priority fee therefore still destroys 2,500 lamports per signature."},
      {"q":"When did the split change?","a":"The feature gate 3opE3EzAKnUftUDURkzMgwpNgimBAypW1mNDYH4x4Zg7 that implements SIMD-0096 is active on mainnet from epoch 741, on devnet from epoch 805 and on testnet from epoch 744, and it needs Agave 2.0 or later. Validators activate a feature at an epoch boundary, so the change arrived per cluster rather than on one calendar day for everyone."},
      {"q":"Does the validator get the whole fee, base part included?","a":"Half of the base fee, and all of the priority fee. The base fee of 5,000 lamports per signature is still split evenly between the burn and the leader, while the priority fee the ComputeBudget instructions produce goes to the leader in full."},
      {"q":"Is a Jito tip affected by SIMD-0096?","a":"No. A Jito tip is a separate SOL transfer to a tip account inside a bundle, and it is paid under the bundle's own rules to the block engine and the leader. SIMD-0096 concerns the priority fee that the runtime calculates from the two ComputeBudget instructions."},
      {"q":"Can a validator inflate the priority fees it reports?","a":"Yes, and the SIMD names it as the drawback: a leader can include a transaction paying itself a high priority fee at almost no cost, since it ends up with the fee. Estimators that read one provider's recent blocks can therefore be nudged upward. Compare more than one provider and treat a single high reading as a sample rather than as a price."},
    ],
    links: [
      {"h":"/dev/priority-fee.html","t":"Priority fee and compute unit calculator","d":"Type a compute unit limit and a price and read the lamports, the SOL and the dollar cost of the whole fee, both parts, before you sign."},
      {"h":"/qa/solana-priority-fee-cu-limit-explained.html","t":"The formula behind that number","d":"Why the fee is charged on the compute unit limit a transaction requests rather than on the compute it uses."},
      {"h":"/glossary/priority-fee.html","t":"Priority fee, defined","d":"The glossary entry: what each part of a Solana fee pays for, and what it does not buy."},
    ],
  },

  {
    slug: "solana-base58-no-checksum-pitfalls",
    group: "solana",
    tag: "Solana · Base58",
    question: "Why do Solana Base58 addresses have no checksum, and what happens when one character is wrong?",
    shortQ: "Why Solana addresses have no checksum",
    title: "Why Solana Base58 Addresses Have No Checksum | AutoCat",
    desc: "Solana writes a 32-byte key as plain Base58 with no check digits, so a mistyped address decodes into a different account. How to catch the typo first.",
    keywords: "solana base58 checksum, base58 no checksum, mistyped solana address, invalid solana address, base58check, solana address validation, address poisoning, base58 alphabet",
    lede: "An address on Solana is a 32-byte public key written in Base58 — no version byte, no padding, no check digits. That is a choice of alphabet over error detection, and it moves the job of catching a typo from the decoder to you.",
    short: [
      {"b":"Base58 is an encoding, not a format.","t":"The 58 symbols are the digits and letters with 0, O, I and l removed. Nothing is added to the 32 bytes — no checksum to verify, no padding to get wrong."},
      {"b":"A typo decodes cleanly.","t":"Change one character to another valid symbol and you get a different, well-formed 32-byte key. The decoder cannot tell you it is wrong; the only place it surfaces is a lookup that finds nothing."},
      {"b":"The wrong address can still receive.","t":"A transfer to a mistyped address is sent and final. If nobody holds that key the lamports are unspendable, and nothing in the runtime compares the destination with the one on your screen."},
    ],
    blocks: [
      {"h":"What is actually inside an address","p":["Decoding an address gives bytes and nothing else. The converter prints all three forms of the same value, which makes the absence visible — there is no fourth field to check:"],"code":{"lines":["EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v","  base58 -> 32 bytes","  hex    c6fa7af3bedbad3a…452f5d61","  bytes  [198, 250, 122, 243, …]   // [u8; 32]","","alphabet  123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz","bits/char log2(58) = 5.858  ->  256 / 5.858 = 43.7 for 32 bytes"]}},
      {"p":["The four characters a person misreads — zero against capital O, capital I against lower-case l — are excluded by construction. That removes the loudest class of typo and none of the quiet ones: two letters swapped, one letter replaced by its neighbour, or a character dropped all decode to something.","Leading zero bytes are written as leading <code>1</code> characters, which is why the System program is thirty-two <code>1</code>s and why a 32-byte key can be 32, 33 or up to 44 characters long."]},
      {"h":"What a checksum would have done","p":["Other encodings spend characters on error detection. Solana spends none, so the comparison is not about which alphabet is better but about what a decoder can answer:"],"table":{"head":["Encoding","What is added to the payload","A single-character typo"],"rows":[["Base58 (a Solana key)","nothing — the raw 32 bytes","decodes to a different key; no error anywhere"],["Base58Check (Bitcoin legacy)","4 checksum bytes from a double SHA-256","rejected before use; about 1 in 4.3 billion slips through"],["bech32 / bech32m","6 checksum characters over the data","rejected, and the position can be named"],["Base58 without the exclusions","nothing","0/O and I/l typos are easy to make and impossible to see"]]}},
      {"p":["The effect of the choice is a string with no punctuation, no padding and no case ambiguity, roughly a third longer than the raw bytes — and a class of failure that only a ledger lookup can catch. Nothing in the encoding is a verdict on whether the account exists."]},
      {"h":"Where the typo surfaces","p":["Every read on the JSON-RPC treats an address that decodes as a legitimate address. A mistyped key is therefore not an error — it is a question about a different account:"],"ul":["<code>getAccountInfo</code> for a key with no account answers <code>{context, value: null}</code>, not an error. A client that does not check <code>value</code> for null reads that as an empty account.","<code>getBalance</code> answers 0 lamports for an address that was never used, which is exactly what a funded address answers after it has been emptied.","A transfer of SOL to a mistyped address succeeds. The runtime creates the destination account if it has to, and the lamports are gone.","A transfer of a token is caught only when the destination token account does not exist. A client that creates the associated token account first creates it for the wrong key, and the tokens land there."]},
      {"p":["The failure is quiet in the other direction too: an address that was never used and one that exists but holds nothing answer differently only if you read <code>owner</code>, and a wallet's history shows a send to a string that looks exactly like every other string."]},
      {"h":"Checking an address before it costs you something","ol":["<b>Paste, never retype.</b> A copy is the only route with no typo; the excluded characters do not protect a keyboard.","<b>Compare the ends, and then the middle.</b> First four and last four catch most edits, and the middle catches the ones built to survive that check.","<b>Decode it and read the byte length.</b> 32 bytes is a key; 31 or 33 means the string was edited, and the converter says so before you send anything.","<b>Ask the cluster and read the answer, not just the absence of an error.</b> <code>getAccountInfo</code> with <code>value: null</code> on a mint address is a reason to stop, not a blank to fill in.","<b>Check the owner of what you found.</b> A token mint and a token account are owned by the Token program, a plain address by the System program. A mint address that resolves to a system account is the wrong address.","<b>Compare against a second source</b> for an amount you cannot lose — the project's own page, not the link that brought you there."],"warn":"There is no undo. A signed transfer is final: the runtime has no recall and no support channel can reverse it. A wrong address is a decision made before the signature, not a problem to fix after it."},
      {"h":"Why the missing checksum matters more than the alphabet suggests","p":["Because the alphabet removes only the characters people misread. The typos that survive are silent ones, and the trick built on them has a name: address poisoning. An attacker sends a tiny transfer from an address whose first and last characters match one you use, so it appears in your history and gets copied next time. Both addresses are valid, both decode, and the wallet has nothing to compare.","None of that is a flaw in Base58, and none of it is fixed by a checksum: a checksum catches a random typo, not a deliberately similar address. Reading the middle of an address, or pasting from a contact list rather than from history, is the actual counter. For a vanity address, remember that the resemblance is the product, not a coincidence."],"note":"A string that decodes to 32 bytes is not necessarily a usable key. The converter does not check whether the bytes are a valid ed25519 point, so it cannot tell you whether a string is an on-curve address or an off-curve program-derived address — and <code>getAccountInfo</code> does not care either way, which is why the lookup is the check."},
    ],
    faq: [
      {"q":"Is a Solana address validated at all?","a":"By shape only. A client decodes Base58 and checks that the result is 32 bytes. Anything a wallet refuses is usually a character outside the alphabet, a wrong length or a value that is not decodable — never a checksum, because there is none to fail."},
      {"q":"Can two real addresses differ by one character?","a":"Yes. Base58 is positional arithmetic, so one changed character changes the integer and therefore the bytes. Nothing in the string says which of the two was intended, and both are as long and as plausible as the other."},
      {"q":"Why does Solana not use Base58Check?","a":"The address is the public key itself, produced by key generation, and the chain treats those 32 bytes as the identity. A checksum would be extra characters carried in every instruction and every account key for error detection a ledger lookup already provides, so the trade accepted is a shorter string for silent typos. It is a trade, not an accident."},
      {"q":"Does Base58 hide my address?","a":"No. It is an encoding: anyone holding the string has the bytes, and a converter turns it back into them in either direction. Nothing is encrypted, nothing is compressed and there is no key."},
      {"q":"What can I do about address poisoning?","a":"Send to an address you chose, not one that appeared in your history. Check the middle as well as the ends, keep a contact list, and treat a zero-value transfer from an unfamiliar address as a marker placed for you rather than as noise."},
    ],
    links: [
      {"h":"/dev/base58.html","t":"Base58 ⇄ hex ⇄ byte converter","d":"Paste any of the three forms and read the other two, with the byte length and the exact position of a character that cannot be in a Base58 string."},
      {"h":"/glossary/address-poisoning.html","t":"Address poisoning, defined","d":"The lookalike-address trick that pairs with a checksum-less alphabet, and what to compare before you send."},
      {"h":"/qa/base64-vs-base64url-jwt-padding.html","t":"The other encoding with a padding rule","d":"Base64 and Base64URL carry the characters Base58 removes, and their failure mode is the equals sign rather than a typo."},
    ],
  },

  {
    slug: "solana-rent-2575-lamports-simd-0437",
    group: "solana",
    tag: "Solana · Rent",
    question: "Why is a Solana token account's rent 754,475 lamports today when guides say 2,039,280?",
    shortQ: "Why token account rent is now 754,475 lamports",
    title: "Why is token account rent 754,475 lamports instead of 2,039,280?",
    desc: "SIMD-0437 step 3 took the rate to 2,575 lamports per byte on 9 December 2026, so a 165-byte token account needs 754,475 lamports. The docs still print 5,080.",
    keywords: "solana rent 754475, lamports per byte, simd-0437, token account rent, rent exempt minimum, 5080 lamports, 2575 lamports, getMinimumBalanceForRentExemption",
    lede: "The minimum balance of a Solana account is a multiplication, and one of its two factors moved on 9 December 2026. Every number written before that date is now the answer to a different question.",
    short: [
      {"b":"The rate is a parameter, not a constant.","t":"The minimum is <code>(128 + data bytes) × lamports per byte</code>, and SIMD-0437 is cutting that rate from 6,960 to 696 in five separately feature-gated steps."},
      {"b":"Mainnet is on 2,575 now.","t":"Step 3 activated at the start of epoch 1110 on 9 December 2026, so (128 + 165) × 2,575 = 754,475 lamports for a token account, 63% below the original 2,039,280."},
      {"b":"The older numbers are older steps.","t":"5,080 is step 2 and still printed by documentation written in October 2026; 6,960 is what a local test validator charges; 1,322 and 696 are planned and not scheduled."},
    ],
    blocks: [
      {"h":"The measurement, in one request","p":["The rate is not in any client you can read from memory: it lives in the cluster's rent parameters, and the RPC will do the multiplication for you at any size. A 165-byte token account, read on 10 December 2026:"],"code":{"lines":["curl https://api.mainnet-beta.solana.com -X POST -H 'Content-Type: application/json' \\","  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getMinimumBalanceForRentExemption\",\"params\":[165]}'","{\"jsonrpc\":\"2.0\",\"result\":754475,\"id\":1}","","# 754,475 / (128 + 165) = 2,575 lamports per byte"]}},
      {"p":["Divide the answer by the bytes charged — the account's data plus the fixed 128 bytes of metadata — and you recover the rate in force. That division is the whole trick, and it works for any size, which is why the honest way to quote a number is to quote the call as well."]},
      {"h":"The five steps, with the token account at each","p":["SIMD-0437 does not cut the rate once. It cuts it five times, each behind its own feature gate, so that core developers can watch how fast account state grows between steps:"],"table":{"head":["Step","lamports / byte","Token account (293 B)","Mainnet"],"rows":[["before","6,960","2,039,280","until 3 September 2026"],["step 1","6,333","1,855,569","epoch 1028, 3 September 2026"],["step 2","5,080","1,488,440","epoch 1033, 11 September 2026"],["step 3","2,575","754,475","epoch 1110, 9 December 2026"],["step 4","1,322","387,346","not before 14 December 2026"],["step 5","696","203,928","not before 14 December 2026"]]}},
      {"p":["Steps 4 and 5 need Agave 4.5, whose feature activations begin on 14 December 2026, so that is the earliest date either can reach mainnet — a floor, not a schedule. Each step also waits on a review of state growth after the previous one, and the Foundation has said a step can be paused if the data does not support it."]},
      {"h":"Other accounts, measured the same day","p":["The rate moved, the sizes did not. The same call at each account's data size gives the deposit a program has to fund:"],"table":{"head":["Account","Data","Bytes charged","At 5,080","Now"],"rows":[["Wallet (system account)","0 B","128","650,240","329,600"],["Mint","82 B","210","1,066,800","540,750"],["Token account / ATA","165 B","293","1,488,440","754,475"],["Stake account","200 B","328","1,666,240","844,600"],["Token multisig","355 B","483","2,453,640","1,243,725"]]}},
      {"p":["A Token-2022 mint or account adds its extensions to the data size, so it pays for its own bytes: the rate is smaller, the length is not. Read the extension list and the allocated space, not the program's name."]},
      {"h":"Why the documentation still prints 5,080","p":["Solana's own rent page, in the copy dated October 2026, says mainnet and devnet use 5,080 lamports per byte and prints 1,488,440 for a token account, 650,240 for a wallet and 8,270,240 for an account with 1,500 bytes of data. All three are one step behind, because step 3 landed after the page was written.","The page's own advice is the answer to the mismatch: do not hard-code these numbers, ask the cluster. A guide written in 2024 prints 2,039,280, one written in October prints 1,488,440, a guide written between 3 and 11 September prints 1,855,569 — the step almost nobody quotes — and today's answer is 754,475. None of them is a typo; each is a step."],"note":"A local validator is the other reason two numbers disagree. <code>solana-test-validator</code> keeps the legacy 6,960 lamports per byte, so an account your program creates on your own machine costs 2,039,280 and the same account on mainnet costs 754,475. Neither is wrong."},
      {"h":"What happens to an account opened before the cut","ul":["<b>Nothing is refunded automatically.</b> The extra lamports stay in the account and keep counting toward its balance, which looks like a windfall that cannot be traded.","<b>A close returns the whole balance.</b> Closing a token account sends every lamport it holds, deposit included, to the destination you name.","<b>A token account or a mint can also give back only the excess</b> with the <code>WithdrawExcessLamports</code> instruction, without being closed.","<b>New accounts are cheaper, which is the point.</b> A hundred token accounts now need about 0.075 SOL of deposit instead of 0.204 SOL, and at step 5 the same hundred would need 0.020 SOL."]},
      {"p":["An account funded at the old minimum was not over-funded by mistake. It was correct when it was created, and the rate fell underneath it."]},
      {"h":"How to read the rate yourself","ol":["Call <code>getMinimumBalanceForRentExemption</code> for the exact size you care about — 0, 82, 165, 200, 355, or whatever your program allocates.","Divide by <code>128 + size</code> to recover the rate, and match it against the step table to see which step the cluster is on.","Never cache the answer across a release: a step can activate without any upgrade on your side, and then a hard-coded amount is short.","In a program, size the account from the same call. An instruction that creates an account with a fixed lamport amount fails with <code>InsufficientLamportsForRent</code> the moment the rate moves or the size creeps past it."],"warn":"An account that cannot hold the minimum cannot be created. Read the number from the cluster rather than from a tutorial, and re-read it after a feature activation."},
      {"h":"What SIMD-0437 does not change","p":["Ongoing rent collection stays switched off and <code>rent_epoch</code> stays deprecated: an account either holds the minimum and is left alone, or cannot be created. The deposit is refundable storage, not a fee, and it is not part of what a transaction spends — a 5,000-lamport base fee and any priority fee are spent, and neither is returned."]},
    ],
    faq: [
      {"q":"Is rent charged every epoch now?","a":"No. Rent collection over time is disabled and the rent_epoch field that tracked it is deprecated. What the runtime and the RPC still call the rent-exempt minimum is a balance an account must hold to exist, and the whole of it comes back when the account is closed."},
      {"q":"Why does my token account hold more than 754,475 lamports?","a":"Because it was opened at a higher rate and nothing trims it, and because anyone can send lamports to any account. The excess is yours: close the account, or withdraw it with WithdrawExcessLamports on a token account or a mint."},
      {"q":"Which step comes next, and when?","a":"Steps 4 (1,322) and 5 (696) are not scheduled. Both need Agave 4.5, whose feature activations begin on 14 December 2026, so that is the earliest date either can activate on mainnet — and each still waits on a review of state growth after the step before it."},
      {"q":"Is the rate the same on devnet?","a":"On 10 December 2026 it was: devnet answered 754,475 lamports for a 165-byte account as well. A local test validator is the one that differs, because it still uses the legacy 6,960 lamports per byte."},
      {"q":"Why cut the rate in five steps instead of one?","a":"Because cheaper storage invites more of it, and a single 90% cut could produce a spike in account state that validators have to hold. Each gate is released only after the previous step's state growth has been measured, which is also why the last two steps are dates rather than promises."},
    ],
    links: [
      {"h":"/dev/lamports-rent.html","t":"Lamports, SOL and rent-exempt calculator","d":"Convert lamports and SOL either way, then read the deposit for any account size at each of the five SIMD-0437 rates."},
      {"h":"/glossary/token-account-rent.html","t":"Token account rent, defined","d":"The glossary entry for the deposit a token account holds, and why closing the account returns it."},
      {"h":"/errors/insufficient-lamports-for-rent.html","t":"When the deposit is short","d":"The error a program meets when it creates an account with less than the current minimum, and what to change."},
    ],
  },

  {
    slug: "solana-setauthority-drainer-signature-check",
    group: "solana",
    tag: "Solana · Wallet safety",
    question: "How does one SetAuthority signature empty a Solana wallet?",
    shortQ: "How a SetAuthority signature drains a wallet",
    title: "How One SetAuthority Signature Drains a Solana Wallet",
    desc: "A SetAuthority instruction rewrites who controls a token account with one signature, and a revoke cannot undo it. The four authority types, and the check first.",
    keywords: "solana setauthority drainer, set authority scam, solana wallet drained one signature, authority type accountowner, token account owner changed, solana drainer signatures, revoke setauthority",
    lede: "Most drained Solana wallets were never asked for a seed phrase. They were asked for one signature on a transaction that looked like a mint or a claim and contained an instruction that reassigned control of a token account. This page is about that instruction.",
    short: [
      {"b":"It rewrites who controls the account.","t":"<code>SetAuthority</code> is instruction 6 of the SPL Token program: it changes a mint authority, a freeze authority, a token account's owner or its close authority, using the current authority's signature."},
      {"b":"One signature is enough, because the new authority needs none.","t":"Once the transaction lands, the attacker holds the authority. Moving the tokens or closing the account after that is their own transaction, not yours."},
      {"b":"A revoke cannot undo it.","t":"Revoking an approval clears a delegate. It cannot restore an authority that was reassigned, which makes this the one drain the usual post-incident cleanup does not fix."},
    ],
    blocks: [
      {"h":"The instruction, in bytes","p":["It is small enough to hide inside a transaction that does something else, and it is read by the runtime rather than by the page you are on:"],"code":{"lines":["SetAuthority — SPL Token instruction 6","  [ 6, authority_type, has_new_authority, new_authority …32 bytes ]","","authority_type   0 = mint tokens        1 = freeze an account","                 2 = account owner      3 = close an account","","// handing one token account to another key","  [ 6, 2, 1, <32-byte new owner> ]   // 35 bytes of instruction data"]}},
      {"p":["The transaction that carries it may also carry a transfer, an approve, a memo that says “verify” and a second instruction from the System program. The wallet renders a summary of all of it; the runtime executes each instruction in order."]},
      {"h":"What each authority type hands over","table":{"head":["Type","Field it rewrites","What the new holder can do"],"rows":[["0 — MintTokens","<code>mint_authority</code>","Mint any supply to any account, including into a pool to sell against"],["1 — FreezeAccount","<code>freeze_authority</code>","Freeze any holder's token account — a honeypot switch"],["2 — AccountOwner","<code>owner</code> of a token account","Transfer or close that account's whole balance, with no further signature from you"],["3 — CloseAccount","<code>close_authority</code>","Close the account and send its rent deposit to any destination"]]}},
      {"p":["Two of the four take a balance, and only one of them takes a balance that is already yours. The SOL in the wallet's system account is a different matter — no SPL Token instruction can move it — so a drainer asks for that with a separate System transfer, in the same transaction or the next one, and that needs your signature too. That is why the page asks twice."]},
      {"h":"What it looks like from the wallet side","p":["Four details separate a legitimate request from a drain, and all four are visible before you sign:"],"ul":["<b>The program.</b> A website has little reason to ask for a Token program <code>SetAuthority</code> on your account. The legitimate case is the mint's creator managing their own mint, and that is exactly the case a drainer imitates.","<b>The type and the new address.</b> A new authority you do not recognise, for MintTokens or AccountOwner, is the end of the review — not a detail to confirm.","<b>The account list.</b> One instruction over one token account is one change. A dozen token accounts in a single request is a sweep, whatever the summary calls it.","<b>The words.</b> “Confirm”, “verify wallet”, “enable trading” and “claim” are not instruction names. If the wallet shows only a summary and no detail, the summary is the whole of what you are agreeing to."]},
      {"p":["A wallet that cannot render the instruction list cannot show you any of this. That is a reason to choose a wallet, not a reason to trust a page."]},
      {"h":"The checks before you sign","ol":["Read the instruction list, not the page's button label. The two are written by different people.","Check the program id: the Token program is <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code> and Token-2022 is <code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>. A “token” request that names neither is something else.","If you are not the mint's creator and not closing an account, refuse any <code>SetAuthority</code>. There is no ordinary use of it for a visitor.","Run the same transaction through <code>simulateTransaction</code> in a script first when you can: the inner instructions show a <code>SetAuthority</code> that the summary left out.","Use a separate wallet with a balance you would not miss for anything unfamiliar, and keep the mint's authority in a wallet you never connect."],"warn":"The transaction is final once signed, and the authority change cannot be reversed by you — only by the new authority. No support channel can undo it, and anyone who offers to is running the second half of the scam."},
      {"h":"After you sign","ol":["<b>Revoke approvals first.</b> Every delegate on the affected wallet, starting with the tokens that still hold value: that stops an approve-based drain, not this one, but the two usually arrive together.","<b>Then read the token accounts.</b> <code>getTokenAccountsByOwner</code> with <code>jsonParsed</code> shows each account's <code>owner</code> and <code>delegate</code>; an owner that is not your wallet means that account is gone.","<b>Move what is left, SOL first,</b> to a key that never touched the site. Do it before investigating: a drainer often waits.","<b>Check the mint.</b> <code>mintAuthority</code> and <code>freezeAuthority</code> on a mint you control can be reassigned, and nothing you sign can force them back.","<b>Treat the wallet as burned</b> even after it looks clean, and never reuse the site that asked."],"code":{"lines":["// what to read after a suspicious signature","getTokenAccountsByOwner(me, {programId: TOKEN_PROGRAM}, {encoding:'jsonParsed'})","  // value[].account.data.parsed.info.owner     -> should be my wallet","  // value[].account.data.parsed.info.delegate  -> should be null","getAccountInfo(mint, {encoding:'jsonParsed'})","  // value.data.parsed.info.mintAuthority       -> null if renounced","  // value.data.parsed.info.freezeAuthority     -> null if renounced"]}},
      {"p":["A mint authority that is already null can never be set again, because assigning one requires the current authority's signature. That is why “authority renounced” is a real answer and not a cushion."]},
    ],
    faq: [
      {"q":"Is SetAuthority the same as a token approval?","a":"No. An approval (Approve) names a delegate who may move up to an amount, and Revoke clears it. SetAuthority rewrites the authority field itself — the owner of the account, the mint authority, the freeze authority or the close authority — and only the current authority, or the new one afterwards, can change it again."},
      {"q":"Can a wallet block a SetAuthority?","a":"Some wallets label it, and a few refuse it outright on an account you do not control. None of them can tell you whether the site is honest. The protection that holds is a wallet that shows the instruction list, plus reading the program, the type and the new address before you sign."},
      {"q":"Does SetAuthority take my SOL?","a":"Not by itself: an SPL Token instruction cannot touch the SOL in the wallet's system account. A drainer pairs it with a System transfer, or asks you to swap or send as a second step, and that request carries its own signature. Losing the token accounts is what the SetAuthority alone achieves."},
      {"q":"What if the mint authority is already null?","a":"Then no one can set one again, because assigning a mint authority requires the current authority's signature and there is none. The same is true of the freeze authority. A null authority is permanent, which is why renouncing is used as evidence and why a drainer targets a mint that still has one."},
      {"q":"Why would a legitimate site ask for this?","a":"A mint page can legitimately ask the mint's creator to hand minting to a program, or to renounce it, and a wallet's own cleanup can close an account. Both cases name a purpose and an address you recognise. A visitor with no mint and nothing to close has no legitimate reason to see this instruction."},
    ],
    links: [
      {"h":"/guides/solana-wallet-drainer-signatures.html","t":"The signatures that empty a wallet","d":"The four request types a drainer uses, how to read each one in the wallet, and the first five minutes after a signature you regret."},
      {"h":"/errors/missing-required-signature.html","t":"Why it needs your signature at all","d":"The authority change is signed by the current authority; this is the error a program returns when that signature is missing."},
      {"h":"/glossary/token-approval.html","t":"Token approval, defined","d":"What a delegate can move, how it is revoked, and where the approval screen is in the two wallets most people use."},
    ],
  },

  {
    slug: "run-solana-mcp-deno-zero-install",
    group: "solana",
    tag: "Solana · MCP",
    question: "How do I run a Solana MCP server with one Deno URL and no install?",
    shortQ: "Run a Solana MCP server with one Deno URL",
    title: "Run a Solana MCP Server With One Deno URL, No Install",
    desc: "Deno 2 runs the autocat-mcp server from one https URL: no clone, no npm install, no lockfile. The command, the client block, and the four hosts it may read.",
    keywords: "solana mcp server deno, deno run https url, mcp server without npm install, claude desktop solana mcp, cursor mcp json, stdio mcp server, autocat-mcp, mcp allow-net",
    lede: "An MCP server is a program a client launches over stdio, so it has to live somewhere the client can reach. With Deno 2 that somewhere can be an https URL: one command fetches the server and its modules, and there is no package to install and no path to edit.",
    short: [
      {"b":"One command, no checkout.","t":"<code>deno run</code> with the raw <code>index.js</code> URL fetches the server and its <code>lib/</code> modules over https and speaks MCP on stdio. Nothing is unpacked and no absolute path appears in your config."},
      {"b":"Four hosts, no filesystem.","t":"The only permission the server needs is <code>--allow-net</code> for three data hosts and <code>raw.githubusercontent.com</code>, so it reads nothing from your disk and writes nothing."},
      {"b":"The client config is the same block everywhere.","t":"<code>command</code> deno, <code>args</code> run plus that URL, saved where the client looks: <code>.mcp.json</code> for Claude Code and VS Code, <code>~/.cursor/mcp.json</code> for Cursor, <code>claude_desktop_config.json</code> for Claude Desktop."},
    ],
    blocks: [
      {"h":"The command","p":["Deno 2 is the only prerequisite. The install line is temporarily hidden while the GitHub repository is restored; the same free scan works now in the <a href=\"/ai\">browser terminal</a> or the <a href=\"/bot\">Telegram bot</a>."]},
      {"p":["The first run fetches the modules and caches them, so it takes a moment longer than the second. Nothing is written into your project, and there is no lockfile to maintain because there are no dependencies to resolve."]},
      {"h":"The client block","p":["The client config block is temporarily hidden while the GitHub repository is restored. It has the same JSON shape as any stdio server: <code>command</code> deno, and <code>args</code> run with the permission list and the module URL."]},
      {"h":"What the four hosts are for","table":{"head":["Host","What it serves"],"rows":[["<code>raw.githubusercontent.com</code>","The server's own code and the <code>data/*.json</code> catalogues it reads at startup"],["<code>api.dexscreener.com</code>","Pairs, price, liquidity, volume"],["<code>api.rugcheck.xyz</code>","The risk report and its flags"],["<code>lite-api.jup.ag</code>","Ticker resolution and the Jupiter price, so “BONK” becomes a mint"]]}},
      {"p":["A permission list is a boundary, and this one has four entries: no <code>--allow-read</code>, no <code>--allow-write</code>, no <code>--allow-env</code> and no <code>--allow-run</code>. The server cannot open a file you own, read an environment variable such as a key, or start another program. Every tool it offers is annotated read-only, so it cannot sign, send or hold anything."]},
      {"h":"Why a URL works here and not with Node","p":["Deno treats a remote module as a module: it fetches the file, resolves that file's relative imports against the same URL, caches them and runs the result. Node resolves imports through <code>node_modules</code> on disk, so the same URL needs a download step first — a tarball through <code>npx</code>, or a clone with a path in the config.","The server is plain JavaScript in both cases. What differs is where the module graph comes from, and that is the whole reason this install is one line instead of three."],"note":"The URL points at a branch, not a tag, so what runs tomorrow can differ from what ran today. If you need the same bytes twice, run the release tarball or a clone at a fixed commit — those are the pinned routes."},
      {"h":"Where the config goes","table":{"head":["Client","File","After saving"],"rows":[["Claude Desktop (macOS)","<code>~/Library/Application Support/Claude/claude_desktop_config.json</code>","Quit completely and reopen"],["Claude Desktop (Windows)","<code>%APPDATA%\\Claude\\claude_desktop_config.json</code>","Quit from the tray and reopen"],["Claude Code","<code>.mcp.json</code> at the project root","Restart the session"],["Cursor","<code>~/.cursor/mcp.json</code> or <code>.cursor/mcp.json</code>","Settings → MCP → enable the server"],["VS Code (Copilot)","<code>.mcp.json</code> at the workspace root","Reload the window"],["Windsurf","<code>~/.codeium/windsurf/mcp_config.json</code>","Cascade → MCP → refresh"]]}},
      {"p":["The server speaks MCP over stdio — newline-delimited JSON-RPC 2.0, protocol 2025-06-18, older versions negotiated down — so any client that supports stdio can run it, including one whose name is not in the table above."]},
      {"h":"Checking it before the client does","ol":["Run the <code>--version</code> form first. It resolves the URL, fetches the modules and exits, which separates a network problem from a client problem in one second.","Ask for a token: “Scan BONK and tell me whether the mint authority is active.” A working server calls <code>scan_solana_token</code> and answers with the authorities it read.","Ask something only the error tool can answer: “custom program error 0x1771 — what is that?” A working server returns the slippage entry, because 6001 and 0x1771 are the same error.","With no client at hand, pipe the three JSON-RPC lines into the same command and read the replies yourself."],"code":{"lines":["printf '%s\\n' \\","'{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"initialize\",\"params\":{\"protocolVersion\":\"2025-06-18\",\"capabilities\":{},\"clientInfo\":{\"name\":\"cli\",\"version\":\"0\"}}}' \\","'{\"jsonrpc\":\"2.0\",\"method\":\"notifications/initialized\"}' \\","'{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"tools/list\",\"params\":{}}' \\","| deno run --allow-net=… <module URL temporarily hidden>"]},"warn":"A tool that reads public market data still answers with numbers that move. Treat a scan from any MCP client as a reading with a timestamp, not as advice, and check a mint address yourself before you act on it."},
      {"p":["The reply to <code>tools/list</code> names the three tools: <code>scan_solana_token</code>, <code>get_autocat_tools_info</code> and <code>check_solana_error_hint</code>. If the list is empty, the client launched something other than this server; if the process exits at once, the permission flag is the first thing to check."]},
    ],
    faq: [
      {"q":"Do I need Deno installed for this?","a":"Yes — Deno 2 specifically, because the URL form relies on Deno fetching and running a remote module. One install, no npm, no global package. If you would rather not install anything, the release tarball runs through npx, and a clone runs through node with a path."},
      {"q":"Why not npx autocat-mcp?","a":"Because the package is not on the npm registry, so the name answers 404. The npx route uses the published tarball URL from the release instead, which is the same code with a download step in front of it."},
      {"q":"What can the server do to my machine?","a":"Reach four hosts and nothing else. There is no read, write, environment or subprocess permission in the command, so it cannot open a file, read a key from the environment or start another program, and its tools are annotated read-only: it cannot sign a transaction or move anything."},
      {"q":"Does the same block work in Claude Desktop?","a":"Yes. The JSON is identical, including the type field, and only the file location differs: claude_desktop_config.json in the Claude folder on macOS or %APPDATA% on Windows, then quit the app completely and reopen it."},
      {"q":"What does the first launch cost in time?","a":"A second or two while Deno fetches and caches the modules, and a few seconds for the first tool call while the remote APIs answer. Later launches read from Deno's cache, so the wait does not repeat unless you clear it or a module changes on the branch."},
    ],
    links: [
      {"h":"/mcp.html","t":"The MCP server, in full","d":"The three tools, a real scan reply, every config form for Claude Desktop, Cursor, Claude Code, VS Code and Windsurf, and what the server cannot do."},
      {"h":"/errors/slippage-tolerance-exceeded-6001.html","t":"The error the third tool explains","d":"0x1771 and 6001 are the same slippage failure; this is the page the server hands back for it."},
      {"h":"/cheatsheets/curl-cheat-sheet.html","t":"Posting a JSON body by hand","d":"The flags for sending a JSON body and reading the answer, which is how you test a stdio server without a client."},
    ],
  }

];

/* Batch 2 (2026-12-10): fifteen more answers, in their own file so this one
   stays readable. The builder, the hub, the sitemap and the tests all read the
   merged list here. */
PAGES.push(...require("./qa-pages.batch2.js"));
PAGES.push(...require("./qa-pages.batch3.js"));
PAGES.push(...require("./qa-pages.batch4.js"));
PAGES.push(...require("./qa-pages.batch5.js"));
PAGES.push(...require("./qa-pages.batch6.js"));
/* Batch 7 (2026-12-10): twenty more, taking the cluster to eighty. */
PAGES.push(...require("./qa-pages.batch7.js"));
/* Batch 8 and 9 (2026-12-10): the last twenty, taking the cluster to one
   hundred — ten more Solana answers (batch8, batch8b) and ten more developer
   ones (batch9, batch9b), for fifty-four developer and forty-six Solana in total. */
PAGES.push(...require("./qa-pages.batch8.js"));
PAGES.push(...require("./qa-pages.batch8b.js"));
PAGES.push(...require("./qa-pages.batch9.js"));
PAGES.push(...require("./qa-pages.batch9b.js"));
/* Batch 10 (2026-12-12): ten more developer answers, taking the cluster to
   one hundred and ten — the ENOENT boundary, EISDIR without a path, an
   ignored SIGQUIT, timeout's exit code, 206 against 416, the per-argument
   limit in execve, at(-1), a cherry-picked hash, NOT IN with a NULL, and
   the execute bit on a directory. */
PAGES.push(...require("./qa-pages.batch10.js"));
/* Batch 11 (2026-12-12): ten more developer answers, taking the cluster to
   one hundred and twenty — a __proto__ key that JSON.parse keeps as data and
   a merge writes onto Object.prototype, an uninitialised Buffer sliced out of
   a shared 8 KB slab, path.join against path.resolve, the subshell a pipeline
   loop runs in, the three git reset modes with the reflog behind them, a WAL
   checkpoint a reader blocks at busy=1, a dict that may not change size while
   it is walked, json.dumps escaping Korean into \\uXXXX, a relative symlink
   target read from the link's own directory, and HAVING against WHERE. The
   two files are split only to stay readable. */
PAGES.push(...require("./qa-pages.batch11.js"));
PAGES.push(...require("./qa-pages.batch11b.js"));
/* Batch 12 (2026-12-12): ten more developer answers, taking the cluster to
   one hundred and thirty — a shallow Object.freeze, a require() cache that
   never re-reads a file, a shallow copy of a list of lists, an empty bash
   array under set -u, a git stash that leaves untracked files, a UNIQUE
   column full of NULLs, the one-second Expect: 100-continue wait, a hard
   link that survives the original, a write() that returns false, and an int
   that is one object at 256 and two at 257. Two files, split to stay
   readable. */
PAGES.push(...require("./qa-pages.batch12.js"));
PAGES.push(...require("./qa-pages.batch12b.js"));
/* Batch 13 (2026-12-20): ten more answers, taking the cluster to one
   hundred and forty — the Solana and crypto errors people hit in the wild:
   the 64-byte keypair file, wrapped SOL and SyncNative, AccountLoadedTwice,
   the rent-exempt wallet minimum, a token with no Metaplex metadata shown
   as Unknown in Phantom, a dropped Phantom transaction, USDT sent on the
   wrong network, a missing exchange memo or tag, MetaMask's nonce too low
   and replacement transaction underpriced, and the BIP-39 checksum in the
   last word of a 12-word phrase. Two files, split to stay readable. */
PAGES.push(...require("./qa-pages.batch13.js"));
PAGES.push(...require("./qa-pages.batch13b.js"));
/* Batch 14 (2026-12-20): thirty more answers, taking the cluster to one
   hundred and seventy — fourteen Chrome and Edge errors (batch14a and the
   first four of batch14b) and sixteen Windows answers (the rest of
   batch14b and batch14c): the Korean IME and full-width characters, a
   stuck Ctrl key, ERR_CONNECTION_TIMED_OUT, ERR_SSL_PROTOCOL_ERROR,
   DNS_PROBE_FINISHED_NXDOMAIN, STATUS_ACCESS_VIOLATION, Aw Snap, Your
   connection is not private, ERR_CACHE_MISS, ERR_TOO_MANY_REDIRECTS,
   WebGL, microphone/camera permission, a failed download, a corrupted
   extension, localStorage quota, ERR_CONNECTION_RESET, 0x80070005,
   0x80070002, 0x800f0922, SFC/DISM, the FAT32 4 GB file limit, a file in
   use, 0xc000007b, 0xc0000142, SmartScreen, the User Profile Service,
   printer 0x0000011b, 0x800704cf and a write-protected disk. Three files,
   split to stay readable. */
PAGES.push(...require("./qa-pages.batch14a.js"));
PAGES.push(...require("./qa-pages.batch14b.js"));
PAGES.push(...require("./qa-pages.batch14c.js"));
/* Batch 15 (2026-12-20): thirty more answers, taking the cluster to two
   hundred — the crypto, Solana wallet, Ledger, exchange and DEX errors:
   an unfunded Solana account, Phantom balance, connection and token
   visibility, "No quotes available", a token that cannot be sent or sold,
   Ledger blind signing and TransportError, unstake epochs, the official
   USDC and USDT mints, a failed airdrop claim, Solscan's Not Found, the
   devnet faucet's HTTP 410, WalletConnect expiry and seed-phrase
   derivation paths (batch15_crypto.js); MetaMask's execution reverted,
   gas estimation, insufficient funds, chain ID and missing token,
   out-of-gas Ethereum, Uniswap's EXPIRED deadline, PancakeSwap's
   INSUFFICIENT_OUTPUT_AMOUNT, Binance congestion, minimum deposits,
   pending Coinbase withdrawals, stuck Bitcoin transactions, Tron
   OUT_OF_ENERGY, Arbitrum's seven-day challenge period and crypto sent
   to the wrong address (batch15_crypto_2.js). Two files, split to stay
   readable. */
PAGES.push(...require("./qa-pages.batch15_crypto.js"));
PAGES.push(...require("./qa-pages.batch15_crypto_2.js"));
/* Batch 16 (2026-12-20): fifty more answers, taking the cluster to two
   hundred and fifty — twenty Solana pages (batch16_solana.js and
   batch16_solana_2.js) and thirty crypto, exchange, bridge and security
   pages (batch16_evm.js and batch16_security.js). */
PAGES.push(...require("./qa-pages.batch16_solana.js"));
PAGES.push(...require("./qa-pages.batch16_solana_2.js"));
PAGES.push(...require("./qa-pages.batch16_evm.js"));
PAGES.push(...require("./qa-pages.batch16_security.js"));
/* Batch 17 (2026-12-20): fifty more answers, taking the cluster to three
   hundred — twenty Solana DeFi, NFT, oracle and wallet-tooling pages
   (batch17_solana.js and batch17_solana_2.js) and thirty crypto, bridge,
   exchange, wallet-signature and staking pages (batch17_crypto.js and
   batch17_crypto_2.js). */
PAGES.push(...require("./qa-pages.batch17_solana.js"));
PAGES.push(...require("./qa-pages.batch17_solana_2.js"));
PAGES.push(...require("./qa-pages.batch17_crypto.js"));
PAGES.push(...require("./qa-pages.batch17_crypto_2.js"));
/* Batch 18 (2026-12-20): fifty more answers, taking the cluster to three
   hundred fifty — twenty Solana perp, LST, multisig, Blink, DAS, RPC, bot
   and terminal pages (batch18_solana.js and batch18_solana_2.js) and thirty
   crypto perp, bridge, L2, tax and security pages (batch18_crypto.js and
   batch18_crypto_2.js). */
PAGES.push(...require("./qa-pages.batch18_solana.js"));
PAGES.push(...require("./qa-pages.batch18_solana_2.js"));
PAGES.push(...require("./qa-pages.batch18_crypto.js"));
PAGES.push(...require("./qa-pages.batch18_crypto_2.js"));
/* Batch 19 (2026-12-20): fifty more answers, taking the cluster to four
   hundred — twenty Solana mobile, DeFi, naming, launchpad and token pages
   (batch19_solana.js and batch19_solana_2.js) and thirty crypto, Bitcoin,
   L2, staking, bridge, exchange and security pages (batch19_crypto.js and
   batch19_crypto_2.js). */
PAGES.push(...require("./qa-pages.batch19_solana.js"));
PAGES.push(...require("./qa-pages.batch19_solana_2.js"));
PAGES.push(...require("./qa-pages.batch19_crypto.js"));
PAGES.push(...require("./qa-pages.batch19_crypto_2.js"));
/* Batch 20 (2026-12-20): fifty more answers, taking the cluster to four
   hundred fifty — twenty Solana DeFi, staking, wallet, Anchor, webhook and
   RPC pages (batch20_solana.js and batch20_solana_2.js) and thirty crypto,
   Bitcoin, Ethereum, L2, exchange, Trezor, ENS, MEV and security pages
   (batch20_crypto.js and batch20_crypto_2.js). */
PAGES.push(...require("./qa-pages.batch20_solana.js"));
PAGES.push(...require("./qa-pages.batch20_solana_2.js"));
PAGES.push(...require("./qa-pages.batch20_crypto.js"));
PAGES.push(...require("./qa-pages.batch20_crypto_2.js"));
/* Batch 21 (2026-12-20): the last fifty answers, taking the cluster to five
   hundred — twenty Solana DeFi, launchpad, wallet, order-book and staking
   pages (batch21_solana.js and batch21_solana_2.js) and thirty crypto,
   Bitcoin Runes/Ordinals, chain, bridge, staking, exchange and security
   pages (batch21_crypto.js and batch21_crypto_2.js). */
PAGES.push(...require("./qa-pages.batch21_solana.js"));
PAGES.push(...require("./qa-pages.batch21_solana_2.js"));
PAGES.push(...require("./qa-pages.batch21_crypto.js"));
PAGES.push(...require("./qa-pages.batch21_crypto_2.js"));

/* Batch 22 (2026-12-21): one hundred Solana practical, wallet, DEX and DeFi
   answers (batch22_solana.js, wired as qa-pages.batch22_solana.js). */
PAGES.push(...require("./qa-pages.batch22_solana.js"));
/* Batch 23 (2026-12-21): one hundred Bitcoin, Ethereum, L2, bridge, staking
   and other-chain answers (qa-pages.batch23_chains.js). */
PAGES.push(...require("./qa-pages.batch23_chains.js"));
/* Batch 24 (2026-12-21): one hundred exchange, security, hardware-wallet and
   scam answers (qa-pages.batch24_cex_sec.js). */
PAGES.push(...require("./qa-pages.batch24_cex_sec.js"));
/* Batch 25 (2026-12-21): one hundred Solana DeFi, DEX, liquidity, swap, Jito
   tip, priority fee and LST answers (qa-pages.batch25_sol_defi.js). */
PAGES.push(...require("./qa-pages.batch25_sol_defi.js"));
/* Batch 26 (2026-12-21): one hundred Solana launchpad, memecoin and on-chain
   verification answers (qa-pages.batch26_pump_meme.js). */
PAGES.push(...require("./qa-pages.batch26_pump_meme.js"));
/* Batch 27 (2026-12-21): one hundred crypto futures, airdrop and stablecoin
   answers (qa-pages.batch27_perp_airdrop.js). */
PAGES.push(...require("./qa-pages.batch27_perp_airdrop.js"));
/* Batch 30 (2026-12-21): one hundred Solana developer and RPC operations
   answers (qa-pages.batch30_solana_dev_rpc.js). */
PAGES.push(...require("./qa-pages.batch30_solana_dev_rpc.js"));
/* Batch 31 (2026-12-21): one hundred Solana tokens, Token-2022, Metaplex,
   staking and DeFi answers (qa-pages.batch31_solana_tokens_defi.js). */
PAGES.push(...require("./qa-pages.batch31_solana_tokens_defi.js"));
/* Batch 32 (2026-12-21): one hundred EVM wallet, contract, protocol and
   MEV answers (qa-pages.batch32_evm_contract_errors.js). */
PAGES.push(...require("./qa-pages.batch32_evm_contract_errors.js"));
/* Batch 33 (2026-12-21): one hundred exchange API, fiat on/off-ramp,
   payments, mining and node answers (qa-pages.batch33_exchange_fiat_infra.js). */
PAGES.push(...require("./qa-pages.batch33_exchange_fiat_infra.js"));
/* Batch 34 (2026-12-21): one hundred crypto tax, portfolio accounting and
   records answers (qa-pages.batch34_crypto_tax_portfolio.js). */
PAGES.push(...require("./qa-pages.batch34_crypto_tax_portfolio.js"));
/* Batch 35 (2026-12-22): one hundred crypto regulation, MiCA and compliance
   answers (qa-pages.batch35_reg_compliance.js). */
PAGES.push(...require("./qa-pages.batch35_reg_compliance.js"));
/* Batch 36 (2026-12-22): one hundred on-chain forensic and incident response
   answers (qa-pages.batch36_forensic_incident.js). */
PAGES.push(...require("./qa-pages.batch36_forensic_incident.js"));
/* Batch 37 (2026-12-22): one hundred tokenomics and exchange listing
   answers (qa-pages.batch37_tokenomics_listing.js). */
PAGES.push(...require("./qa-pages.batch37_tokenomics_listing.js"));
/* Batch 38 (2026-12-22): one hundred real-world asset and NFT
   answers (qa-pages.batch38_rwa_nft.js). */
PAGES.push(...require("./qa-pages.batch38_rwa_nft.js"));
/* Batch 39 (2026-12-22): one hundred AI agent payment and DePIN
   answers (qa-pages.batch39_agent_depin.js). */
PAGES.push(...require("./qa-pages.batch39_agent_depin.js"));

/* Batch 41-50 (2026-12-23): one thousand crypto answers (qa-pages.batch41 .. batch50) */
PAGES.push(...require("./qa-pages.batch41_solana_programs_100.js"));
PAGES.push(...require("./qa-pages.batch42_solana_dex_mev_100.js"));
PAGES.push(...require("./qa-pages.batch43_meme_pump_launch_100.js"));
PAGES.push(...require("./qa-pages.batch44_ethereum_l2_100.js"));
PAGES.push(...require("./qa-pages.batch45_bitcoin_runes_l2_100.js"));
PAGES.push(...require("./qa-pages.batch46_defi_lending_yield_100.js"));
PAGES.push(...require("./qa-pages.batch47_perps_options_trading_100.js"));
PAGES.push(...require("./qa-pages.batch48_wallets_security_100.js"));
PAGES.push(...require("./qa-pages.batch49_stablecoins_rwa_macro_100.js"));
PAGES.push(...require("./qa-pages.batch50_cex_tax_ops_100.js"));

/* Batch 51-60 (2026-12-23): one thousand more crypto answers (qa-pages.batch51 .. batch60) */
PAGES.push(...require("./qa-pages.batch51_solana_wallets_tokens_100.js"));
PAGES.push(...require("./qa-pages.batch52_solana_dex_fees_rpc_100.js"));
PAGES.push(...require("./qa-pages.batch53_solana_programs_tx_dev_100.js"));
PAGES.push(...require("./qa-pages.batch54_evm_l2_chains_100.js"));
PAGES.push(...require("./qa-pages.batch55_evm_gas_approvals_100.js"));
PAGES.push(...require("./qa-pages.batch56_bridges_defi_100.js"));
PAGES.push(...require("./qa-pages.batch57_defi_cex_deposits_100.js"));
PAGES.push(...require("./qa-pages.batch58_security_wallets_100.js"));
PAGES.push(...require("./qa-pages.batch59_onchain_data_tax_100.js"));
PAGES.push(...require("./qa-pages.batch60_api_bots_webhooks_100.js"));

/* Batch 40 (2026-12-22, merged 2026-12-23): thirty Solana and DeFi error answers (qa-pages.batch40_solana_defi_errors_30.js) */
PAGES.push(...require("./qa-pages.batch40_solana_defi_errors_30.js"));

/* Batch 28 (2026-12-21, merged 2026-12-24): one hundred wallet, hardware-wallet, multisig and signing answers (qa-pages.batch28_wallet_hw_100.js) */
PAGES.push(...require("./qa-pages.batch28_wallet_hw_100.js"));
/* Batch 29 (2026-12-21, merged 2026-12-24): one hundred Bitcoin, Ethereum and RPC error answers (qa-pages.batch29_btc_eth_infra_100.js) */
PAGES.push(...require("./qa-pages.batch29_btc_eth_infra_100.js"));

module.exports = { TODAY, HUB, PAGES };
