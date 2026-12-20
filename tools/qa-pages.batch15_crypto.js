#!/usr/bin/env node
/* =====================================================================
   Batch 15a (2026-12-20): answers one to fifteen of the thirty crypto,
   Solana, wallet, exchange and DEX error questions that take /qa/ from
   one hundred and seventy to two hundred.

   Every figure on these pages was read, run or queried on 20 December
   2026: getEpochInfo (epoch 1119, slot index 210,561 of 432,000),
   getMinimumBalanceForRentExemption (0 -> 329,600; 82 -> 540,750;
   165 -> 754,475; 200 -> 844,600 lamports), getStakeMinimumDelegation
   (1,000,000,000 lamports), getAccountInfo with jsonParsed for the USDC,
   USDT, wSOL and BONK mints, a freshly derived 32-byte address whose
   getAccountInfo returned value null and getBalance 0, a live
   requestAirdrop to api.devnet.solana.com that answered HTTP 410 ("The
   RPC faucet is closed on this cluster"), Jupiter's quote endpoint
   (lite-api.jup.ag) answering a normal SOL -> BONK quote and a
   TOKEN_NOT_TRADABLE error for an untraded mint, and the BIP-39 /
   SLIP-0010 derivation run in Node v22.14.0 against the canonical
   abandon-about test phrase to reproduce HAgk14...DKpqk at
   m/44'/501'/0'/0'.

   Ledger's blind-signing steps and the status words 0x5515, 0x6985,
   0x6d00 and 0x6e00 come from Ledger's own support article updated
   23 November 2026 and ledger-live's StatusCodes table. WalletConnect's
   5-minute pairing/proposal expiry and 7-day session expiry are from
   the WalletConnect v2 documentation (wallets/web/usage and
   best-practices). Phantom's steps for hidden tokens, app connection and
   sending come from Phantom's help centre articles read the same day.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-account-does-not-exist-new-wallet",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · accounts",
    question: "Why does Solana Explorer say “Account does not exist” for a new wallet?",
    shortQ: "An unfunded Solana wallet has no account on-chain yet",
    title: "Solana “Account Does Not Exist”: Why a New Wallet Is Empty | AutoCat",
    desc: "A Solana address with zero lamports is not stored. getAccountInfo returns null until someone sends at least the 329,600-lamport rent-exempt minimum.",
    keywords: "solana account does not exist, solana explorer account not found, new phantom wallet account does not exist, getaccountinfo null, solana rent exempt wallet 329600, solana wallet not activated, solana fresh wallet empty, solana account not initialized",
    lede: "A Solana wallet address is only half a thing until it holds lamports. The address is a 32-byte public key; the account is a record in the ledger at that key, and the cluster stores nothing for an address nobody has funded. That is why a brand-new Phantom wallet opens fine, receives its address, and still looks missing on Solana Explorer.",
    short: [
      { b: "No lamports means no account.", t: "Solana keeps only accounts with state: a key with zero lamports and no data is absent, so <code>getAccountInfo</code> answers <code>value: null</code> and an explorer prints “Account does not exist”." },
      { b: "The first SOL send creates it.", t: "A transfer to the address opens a 0-byte System Program account; the balance must end at or above the rent-exempt minimum, 329,600 lamports (0.0003296 SOL) measured on 20 December 2026." },
      { b: "Tokens live in another account.", t: "SPL tokens sit in a token account (an associated token account, 165 bytes, 754,475 lamports of rent), so a wallet can hold USDC while its SOL account still has never been funded." }
    ],
    blocks: [
      {
        h: "What the explorer is actually saying",
        p: [
          "Solana has one storage model for everything: wallets, token accounts, mints, programs and program state are all accounts in the same table. An account exists when the ledger has an entry for its address. For a plain wallet that entry is 0 bytes of data owned by the System Program, and its only meaningful field is the lamport balance. When the balance is zero and no other program owns data at that address, there is nothing to store, so the RPC returns <code>null</code>."
        ],
        code: {
          lines: [
            "// a freshly derived, never-funded address, read on 20 Dec 2026",
            "address  99S13qoGUrHCyTZ8wLKtLnzNdUyMMAu56v19mUYvqVPg",
            "",
            "getAccountInfo -> { value: null }",
            "getBalance     -> { value: 0 }",
            "getSignaturesForAddress -> []   (no history at all)",
            "",
            "// the cluster is Solana 4.5.1 (getVersion), epoch 1119, apiVersion 4.5.1",
            "// the same address on devnet is a different ledger: ask the right cluster"
          ]
        },
        note: "The message is not an error and nothing is wrong with the wallet. It is the ledger saying that this address has not been used yet."
      },
      {
        h: "How much the first transfer has to be",
        p: [
          "An account that has been created must stay rent-exempt. The deposit is calculated from the account's byte size plus a 128-byte overhead, at a per-byte rate set by the cluster. On 20 December 2026 the mainnet rate was 2,575 lamports per byte-year after SIMD-0437 step 3, and <code>getMinimumBalanceForRentExemption</code> answered:"
        ],
        table: {
          head: ["Account", "Data bytes", "Rent-exempt minimum", "In SOL"],
          rows: [
            ["System wallet (0-byte data)", "0", "329,600 lamports", "0.0003296 SOL"],
            ["Mint account", "82", "540,750 lamports", "0.00054075 SOL"],
            ["SPL token account (ATA)", "165", "754,475 lamports", "0.000754475 SOL"],
            ["Native stake account", "200", "844,600 lamports", "0.0008446 SOL"]
          ]
        },
        after: [
          "Guides and old help pages quote 890,880 lamports for a wallet and 2,039,280 for a token account. Those were the deposits before the 2026 rent cut; they are historical, not wrong. Sending a tiny test amount below the current minimum does not create a usable account — the runtime rejects a transaction that leaves a new account underfunded with “insufficient funds for rent”, so the first top-up should be comfortably above 0.00033 SOL."
        ]
      },
      {
        h: "Why tokens can exist at a wallet that “does not exist”",
        p: [
          "An SPL token balance is not stored in the wallet's System account. It is stored in a separate 165-byte token account owned by the Token Program (or Token-2022), whose <code>owner</code> field is your wallet address. Wallets derive the associated token account (ATA) address deterministically from your wallet and the token's mint. That is why an exchange can send you USDC before your wallet has ever held SOL: the exchange creates the ATA and pays its 754,475-lamport rent, and your wallet's SOL account still shows zero and absent."
        ],
        code: {
          lines: [
            "// derive the USDC ATA for a wallet with @solana/web3.js",
            "const ata = getAssociatedTokenAddressSync(USDC_MINT, wallet.publicKey);",
            "const info = await connection.getAccountInfo(ata);",
            "// null       -> the token account has not been created yet",
            "// lamports   -> 754,475 (rent) + any SOL dust",
            "// data/owner -> TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
            "",
            "// Solana can answer for the wallet itself at the same time:",
            "await connection.getAccountInfo(wallet.publicKey);   // null until funded"
          ]
        }
      },
      {
        h: "Three different reasons for the same message",
        ul: [
          "<b>It was never funded.</b> The usual case for a new wallet: the address has never received SOL, so no account exists. Sending SOL from an exchange or another wallet fixes it.",
          "<b>It was closed.</b> A token account or program account that was closed to zero lamports is purged; a wallet can also be emptied to exactly 0 lamports. The address is still valid and can be funded again as a new account.",
          "<b>You are looking at another cluster.</b> Solana Explorer, Solscan and wallets each have a mainnet/devnet/testnet switch. An address with SOL on mainnet looks empty on devnet and the other way round; check the cluster label before doubting the balance."
        ],
        warn: "Anyone can send you SOL or spam tokens to an address that does not exist yet. A first incoming transfer from a stranger is not proof the wallet is active or safe; it only means the sender paid to create the account."
      }
    ],
    faq: [
      { q: "Is my SOL lost if the explorer says the account does not exist?", a: "No. If the sender's transaction succeeded on the same cluster, the transfer itself created the account and you will see the lamports. If the explorer still says the account does not exist, check the cluster (mainnet or devnet) and the transaction signature; the funds are at the address only once a confirmed transaction arrived there." },
      { q: "How much SOL do I need to send to activate a new wallet?", a: "At least the rent-exempt minimum for a 0-byte System account, which was 329,600 lamports (0.0003296 SOL) on 20 December 2026. In practice send 0.001 SOL or more so the wallet can also pay a 5,000-lamport signature fee and open a token account later; the deposit stays in the wallet as balance." },
      { q: "Why does a brand-new Phantom wallet show no history on Solscan?", a: "Because there is nothing to index yet. A wallet is just a public key until someone sends it lamports; Solscan shows “Account does not exist” and an empty history for an address with no on-chain entry. Fund it once and the page appears." },
      { q: "Do I need SOL to receive SPL tokens?", a: "Not to derive the address — the associated token account lives at its own address and can be created by whoever pays its 754,475-lamport rent, usually the sender or the exchange that sends USDC, USDT or another token. You need SOL to move those tokens yourself later, because every transaction costs a fee and closing the account refunds the rent to you." },
      { q: "What is the difference between Account does not exist and AccountNotInitialized?", a: "“Account does not exist” is an explorer or RPC observation: <code>getAccountInfo</code> returned null because no sol has ever been stored there. AccountNotInitialized (Anchor error 3012) is returned by a program when an instruction expects an initialised token or program account but finds an existing empty or wrong-owned one. This page covers the first; the error code pages cover the second." }
    ],
    links: [
      { h: "/dev/base58.html", t: "Decode a Solana address to bytes", d: "Paste an address and check that it decodes to the 32 bytes a public key should be, in your browser." },
      { h: "/errors/insufficient-lamports-for-rent.html", t: "Insufficient lamports for rent", d: "What the runtime returns when a transfer would leave a new account below its rent-exempt deposit." },
      { h: "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html", t: "Why you cannot send your whole SOL balance", d: "The rent-exempt minimum the wallet keeps back once the account exists, and why the Max button is short." },
      { h: "/glossary/associated-token-account.html", t: "Associated token account, defined", d: "How the ATA address is derived from a wallet and a mint, and why token balances sit outside the SOL account." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-phantom-balance-not-updating",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Phantom",
    question: "Why is my Phantom balance wrong, stale or not updating?",
    shortQ: "The chain holds the balance; Phantom is a cache of it",
    title: "Phantom Balance Wrong or Not Updating: Where to Look | AutoCat",
    desc: "Phantom reads balances from RPC data and hides them in four places: staked SOL, wrapped SOL, hidden tokens and another network. Check the chain first.",
    keywords: "phantom balance not updating, phantom wrong balance, phantom balance stale, phantom sol missing, phantom staked sol not showing, phantom wrapped sol, phantom hidden tokens, phantom devnet mainnet balance, phantom refresh balance",
    lede: "Phantom does not hold your balance like a bank statement; it reads the Solana ledger and renders what it was last told. When the number on screen lags, disagrees with an explorer, or misses something you know you own, the first question is whether the chain or the wallet view is out of date — and the second is where that asset is stored on Solana.",
    short: [
      { b: "Check the chain, not the wallet.", t: "Paste your address into an explorer, or call <code>getBalance</code> on mainnet, and read the SOL figure there; if it matches what you expect, the problem is the wallet view and not the money." },
      { b: "SOL is only one of several accounts.", t: "Staked SOL (including inactive stake), wrapped SOL in a token account, and every SPL token sit in separate accounts that Phantom lists apart from your spendable SOL balance." },
      { b: "Hidden, stale or another network.", t: "Phantom auto-hides tokens flagged as spam, caches token metadata, and keeps a separate balance for devnet and testnet; a refresh, an unhide or a network switch usually brings the number back." }
    ],
    blocks: [
      {
        h: "A wallet balance is a read, not a record",
        p: [
          "On Solana a wallet is an address; its SOL is the lamport field of one account, and every token is the amount field of another account whose owner is that address. A wallet app has to ask an RPC after every change, and Phantom adds its own caching layer for speed, prices and spam filtering. Any of those layers can show yesterday's value for a moment, especially during a busy epoch or after a page has been left open."
        ],
        code: {
          lines: [
            "// the chain's own answer for one wallet, read on 20 Dec 2026",
            "const W = \"5tzFkiKscXHK5ZXCGbXZxdw7gTjjD1mBwuoFbhUvuAi9\";",
            "await connection.getBalance(new PublicKey(W));",
            "// 67,295,815,847 lamports = 67.295815847 SOL   (System account)",
            "",
            "const w = await connection.getTokenAccountsByOwner(new PublicKey(W), {",
            "  mint: new PublicKey(\"So11111111111111111111111111111111111111112\"),",
            "}, { encoding: \"jsonParsed\" });",
            "// umiAsegEDQeKMAfqPhqNxxYDsXo8fuhQy7HHE7viKud",
            "// tokenAmount.amount 3,000,367,559  = 3.000367559 wSOL",
            "// lamports 3,002,506,840  (3.0 wSOL plus the 2,039,280 rent reserve)"
          ]
        },
        note: "The two numbers are both real and both belong to the same wallet. Native SOL and wrapped SOL are different accounts, so a screen that shows only one of them is not lying — it is answering a narrower question."
      },
      {
        h: "Where a missing balance usually is",
        table: {
          head: ["What you are looking for", "Where it lives", "Why Phantom may not show it"],
          rows: [
            ["SOL you unstaked", "A native stake account, state “Deactivating” or “Inactive”", "It is not back in the wallet until the epoch ends and you press Withdraw Stake"],
            ["SOL you wrapped for a swap", "A 165-byte wSOL token account for mint So111…1112", "wSOL is a token, not your SOL balance; the amount is hidden in the token list"],
            ["A token you bought", "Your associated token account for that mint", "Phantom may have auto-hidden it as spam, or its metadata/price has not loaded"],
            ["Test SOL or a token", "The devnet or testnet ledger", "Phantom shows only the cluster selected in Developer Settings → Change Network"],
            ["Coins from an old wallet", "A different Phantom account (index 1, 2 …)", "Each account has its own address; switch accounts and compare the address with the explorer"]
          ]
        },
        after: [
          "Staking is the most common false alarm. Phantom's own help centre says unstaking takes effect at the next epoch boundary (usually two to three days), then the stake becomes Inactive and is still not in your wallet until you select Withdraw Stake. Wrapped SOL and hidden tokens are the next two; each has its own recovery step on its own page."
        ]
      },
      {
        h: "Refreshing the wallet view",
        ol: [
          "<b>Close and reopen the browser</b> (or force-quit the mobile app) and unlock Phantom. Most stale numbers are a cached tab that keeps its last read.",
          "<b>Switch away and back</b> to the token or the account, then pull to refresh on mobile. Toggling the network to another cluster and back also forces a fresh account read.",
          "<b>Unhide the token.</b> Extension: Home → Tokens → three-dot menu → Manage Tokens → switch the hidden token on. Mobile: Home → Tokens → sliders icon → toggle it on. A token Phantom filtered completely will not be in this list and cannot be unhidden.",
          "<b>Open the address in an explorer.</b> If Solscan or Explorer shows the balance you expect, the assets are safe and the wallet display is lagging; give it a minute or re-add the token.",
          "<b>Reset only as a last resort.</b> Phantom has a reset option for a wallet stuck in a bad state; it clears local wallet data, so confirm first that you still have the recovery phrase and that you are not on a watch-only account."
        ],
        warn: "Treat a token's price and the USD value in Phantom as display data from third-party feeds. A token with no liquidity can show a price it cannot be sold at. Never approve a transaction you do not recognise just to make a number appear."
      },
      {
        h: "When the chain itself disagrees with you",
        p: [
          "If the explorer shows the same small balance Phantom does, look at the last transaction history instead. A swap that spent SOL shows as a confirmed transaction; a pending or dropped one does not change the balance at all and leaves the wallet showing the old figure. If a transaction is confirmed but the number has not moved, copy its signature and search it on the explorer: a failed transaction costs only the network fee and changes nothing else."
        ],
        code: {
          lines: [
            "// what the wallet last saw versus what the ledger holds",
            "const sigs = await connection.getSignaturesForAddress(wallet.publicKey, { limit: 5 });",
            "for (const s of sigs) {",
            "  console.log(s.signature, s.err ?? \"success\", \"slot\", s.slot);",
            "}",
            "// also check staked SOL separately:",
            "const stake = await connection.getParsedAccountInfo(stakeAccount);",
            "// data.parsed.type -> \"delegated\" or \"initialized\" (inactive)"
          ]
        }
      }
    ],
    faq: [
      { q: "Why does my Phantom balance not update after a swap?", a: "The swap may still be confirming, or Phantom has cached the old account state. Check the transaction signature on Solscan: if it is confirmed, the chain has changed and closing and reopening Phantom refreshes the display; if it is not found after about a minute, the transaction expired and nothing moved." },
      { q: "Why did my staked SOL disappear from my balance?", a: "It did not leave your wallet when you staked it — it moved into a stake account. While the stake is activating it is not spendable SOL, and after you unstake it waits in an “Inactive” stake account until you select Withdraw Stake after the epoch boundary. Phantom lists stake accounts under Native Stakes rather than in the SOL balance." },
      { q: "What is wrapped SOL and why is it not counted in my SOL balance?", a: "Wrapped SOL (wSOL) is SOL held in a token account for the native mint So11111111111111111111111111111111111111112, used so a swap can treat SOL like any other token. It is a token balance, not your native SOL, so Phantom shows it separately. Closing the wSOL account unwraps it and returns the SOL plus the rent to your wallet." },
      { q: "Why does Phantom say a token balance is hidden?", a: "Phantom automatically hides tokens and NFTs it classifies as spam or misleading, using its own systems and third-party risk providers. A flagged token can show a warning, move to the hidden list or be filtered from view entirely. Unhiding it only makes it visible again; it does not verify the token as safe." },
      { q: "I see devnet SOL in one place and none in another — what happened?", a: "Mainnet, devnet and testnet are separate ledgers. Phantom's network selector in Developer Settings → Change Network switches which one the wallet reads; SOL or tokens on devnet do not exist on mainnet and devnet balances are not real value. Check the cluster label on the explorer you are comparing against." }
    ],
    links: [
      { h: "/qa/solana-wrapped-sol-wsol-unwrap-syncnative.html", t: "Wrapped SOL: what it is and how to unwrap it", d: "Why a swap leaves you with wSOL, the SyncNative and CloseAccount instructions, and how the rent reserve is counted." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Why unstaked SOL is still deactivating", d: "Activating and Deactivating states, the epoch boundary, and the Withdraw Stake step back to your balance." },
      { h: "/qa/solana-phantom-token-hidden-missing.html", t: "Why a token is missing or flagged as spam", d: "The hidden-token list, how to unhide, and why an unverified token is not a safe token." },
      { h: "/dev/lamports-rent.html", t: "Convert lamports to SOL and rent", d: "Turn a raw balance or a minimum deposit into SOL and check the rent-exempt figure for any account size." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-phantom-connect-popup-not-opening",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Phantom",
    question: "Why won't Phantom connect or open a popup on a website?",
    shortQ: "Phantom connects in its own browser on mobile and in a supported extension on desktop",
    title: "Phantom Won't Connect or Popup Won't Open: Fixes | AutoCat",
    desc: "No Phantom popup usually means the wrong browser, a stalled extension, another wallet answering first, or a mobile site opened outside Phantom's in-app browser.",
    keywords: "phantom not connecting, phantom popup not opening, phantom connect button not working, phantom wallet connected nothing happens, phantom failed app interaction, phantom couldn't connect, phantom null error, phantom in-app browser, phantom default app wallet",
    lede: "A Connect button in a dApp asks the browser for a wallet, and the wallet is supposed to answer with a small approval window. When nothing opens, the request rarely reached Phantom at all: the extension is asleep or competing with another wallet, the site is open in a browser that Phantom does not support, or on a phone the page is open outside Phantom's own in-app browser.",
    short: [
      { b: "On mobile, the site must be opened inside Phantom.", t: "Phantom's mobile app connects through its in-app browser only; a page opened in Safari, Chrome or an app's built-in browser cannot raise the Phantom approval sheet." },
      { b: "On desktop, restart the browser and use Chrome.", t: "Phantom recommends Chrome; the extension works in Chromium browsers such as Brave and Edge, and Phantom's help centre says Safari is not supported for the extension." },
      { b: "Another wallet may be answering first.", t: "With MetaMask, Rabby and Phantom installed together, a site's generic wallet request can go to whichever extension claims it; set Phantom as the Default App Wallet in Settings → Preferences and hard-refresh the page." }
    ],
    blocks: [
      {
        h: "Match the symptom to Phantom's own help",
        table: {
          head: ["What you see", "What Phantom's help centre says", "First fix"],
          rows: [
            ["No popup at all (extension)", "Quit and reopen the browser, then try again", "Restart the browser, unlock Phantom, reload the site"],
            ["Mobile, no popup", "Connecting works only inside Phantom's in-app browser", "Open the site from the search bar inside Phantom"],
            ["“Failed app interaction” or “Couldn't connect”", "Often temporary", "Quit and reopen the browser; if it persists, reset Phantom"],
            ["Stuck on “Connecting…”", "Often temporary", "Restart the browser; check the site is not waiting on another wallet"],
            ["The site shows “null”", "The extension may be in a bad state or the browser is blocking it", "Restart the browser, clear the site's cache or cookies, then reset Phantom if needed"],
            ["MetaMask or another wallet opens", "Wallet competition", "Settings → Preferences → Default App Wallet → Phantom, then hard-refresh"]
          ]
        },
        note: "“Reset Phantom” clears the wallet's local extension data, so it needs your recovery phrase or social login backup first. Leave it for last."
      },
      {
        h: "Desktop: the extension checks that matter",
        ol: [
          "<b>Confirm the real extension.</b> The Chrome Web Store entry for Phantom is the one published from phantom.com/download. The Chrome extension ID is <code>bfnaelmomeimhlpmgjnjophhpkkoljpa</code>; a different ID is a different extension, however similar its name and icon.",
          "<b>Check that it is enabled and pinned.</b> Open <code>chrome://extensions/</code>, find Phantom, make sure its toggle is on, and pin it to the toolbar so you can click its icon and see whether the wallet itself opens. If the icon does nothing, update the browser, disable other extensions to test for a conflict, and reinstall from phantom.com/download.",
          "<b>Use a supported browser.</b> Phantom recommends Chrome. Brave, Edge and Opera (Chromium-based) generally work; Safari is not supported for the extension, and Phantom on Firefox does not support Ledger devices. If you are on Safari, switch to Chrome.",
          "<b>Hard-refresh the dApp.</b> Ctrl+Shift+R on Windows or Cmd+Shift+R on Mac makes the page re-detect the wallet after a restart or a change of default wallet.",
          "<b>Allow the popup for this site only.</b> If the browser blocked a window, a popup-blocked icon appears at the right end of the address bar. Allow popups for that site alone and reload; never set “allow all popups” globally, because a phishing site can then draw a convincing fake approval window."
        ],
        warn: "A page that does not open a wallet window is not a reason to install a “fix” from a search result or a message. Phantom and the dApp support will never send an extension or an update link."
      },
      {
        h: "Mobile: Phantom's in-app browser is the only door",
        p: [
          "On iOS and Android, the Phantom app cannot be reached from an external mobile browser the way a browser extension can. Searching the site inside Safari opens the website, which then tries to call a wallet that is not there; that is expected, not a bug. Open Phantom, tap the search bar at the bottom, and enter or pick the site so it loads inside Phantom's in-app browser. In the dApp, tap Connect and choose Phantom."
        ],
        code: {
          lines: [
            "// what a Solana dApp looks for on the page",
            "// - window.phantom?.solana   (Phantom's injected provider)",
            "// - window.solana            (legacy provider, may be another wallet)",
            "// - the Wallet Standard event \"wallet-standard:register-wallet\"",
            "",
            "// if you are the site developer, log what the page can see:",
            "console.log(window.phantom?.solana?.isPhantom, window.solana?.isPhantom);",
            "// true/false tells you whether the extension is injected at all",
            "",
            "// on a phone the page must be opened from Phantom's own browser:",
            "// https://phantom.app/ul/browse/... universal link is how the app opens a site"
          ]
        },
        after: [
          "If a Solana dApp shows a list of wallets and Phantom is not in it, the page has not detected the extension: reload it, confirm Phantom is enabled, and remember that sites using only window.solana may reach the last wallet that claimed that global first."
        ]
      },
      {
        h: "After a connection succeeds but the page still says it is not connected",
        ul: [
          "<b>Disconnect and reconnect the site.</b> In the Phantom extension open Settings → Connected Apps, remove the site, reload the Site, and connect again with the account you mean to use.",
          "<b>Check the site's network.</b> A dApp set to devnet or another chain while Phantom sits on mainnet will either refuse the connection or show an empty account after approving.",
          "<b>Watch what you sign.</b> A “connection” needs only your public address; if the page asks you to approve a transaction or a message at the same moment, read the instruction list before signing."
        ],
        note: "Phantom says connecting to apps on the Bitcoin network is not supported. A site that offers only a Bitcoin connection will never open the Phantom Solana flow."
      }
    ],
    faq: [
      { q: "Why does clicking Connect Wallet do nothing at all?", a: "The request usually never reached Phantom. Restart the browser, unlock Phantom, confirm the extension is enabled, and reload the page. If MetaMask or another wallet is installed, set Phantom as the Default App Wallet and hard-refresh so the page binds to Phantom instead of the other extension." },
      { q: "Why can't I connect Phantom from Safari on my phone?", a: "Phantom's mobile app connects only inside its own in-app browser. Safari, Chrome Mobile and other apps' built-in browsers cannot open the Phantom approval screen. Open Phantom, tap the search bar at the bottom, and load the site there." },
      { q: "What does the dApp's “null” error mean when connecting?", a: "Phantom's help centre lists “null” as a browser-extension or browser-blocking problem rather than an account problem. Quit and reopen the browser, clear the site's cache and cookies, and retry; if it continues, reset Phantom after confirming your recovery phrase is backed up." },
      { q: "Is Phantom supported in Safari or Firefox on desktop?", a: "Phantom recommends Chrome and says the extension also works in Chromium browsers such as Brave, Edge and Opera. Safari is not supported for the extension, and Phantom on Firefox cannot connect a Ledger device. Switch to Chrome if the extension or Ledger is what you need." },
      { q: "Will resetting Phantom delete my wallet?", a: "A reset clears the extension's local state and signs you out, so you restore the wallet with its recovery phrase or the sign-in method you originally used. Without a recovery phrase or the original login, a wallet cannot be restored, and imported accounts added by private key must be re-imported separately." }
    ],
    links: [
      { h: "/errors/wallet-not-ready-error.html", t: "WalletNotReadyError: the wallet is not installed here", d: "What the standard error means when a page cannot find the wallet, and how it differs from a failed connection popup." },
      { h: "/errors/wallet-not-connected-error.html", t: "WalletNotConnectedError: no account was connected", d: "The programmatic error behind “connect first” — which account must be approved before a request is sent." },
      { h: "/qa/solana-phantom-balance-not-updating.html", t: "Phantom balance wrong or not updating", d: "Once connected, where staked SOL, wrapped SOL and hidden tokens sit outside the number on the home screen." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "WalletSignTransactionError: rejected or signing failed", d: "The next error in the flow — what a rejected request or a broken signer looks like and what to check." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-phantom-token-hidden-missing",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Phantom",
    question: "Why is my token missing or flagged as spam in Phantom?",
    shortQ: "Phantom auto-hides tokens it flags as spam and puts them in Manage Tokens",
    title: "Token Missing or Flagged as Spam in Phantom: What to Do | AutoCat",
    desc: "Phantom hides tokens it classifies as spam. Check Manage Tokens or the hidden list to unhide one, then verify its mint address before trusting or trading it.",
    keywords: "phantom token not showing, phantom hidden token, phantom spam token, phantom manage tokens, phantom token flagged spam, phantom unhide token, phantom unverified token, phantom airdrop token disappeared, phantom token list missing",
    lede: "A token can sit in your Solana wallet and still not appear on Phantom's home screen. Phantom runs its own spam filter over token metadata and third-party risk signals: a token it considers suspicious gets a warning, is pushed into the hidden list, or is removed from view altogether. That filter is also why a token you legitimately bought can vanish for a while.",
    short: [
      { b: "Check the hidden list first.", t: "Extension: Home → Tokens → three-dot menu → Manage Tokens. Mobile: Home → Tokens → sliders icon. A flagged token can be switched back on there." },
      { b: "Not in the list means fully filtered.", t: "Phantom's help centre says a token it has removed entirely cannot be unhidden; it will not appear in Phantom until its classification changes." },
      { b: "Unhiding is not verifying.", t: "The warning symbol only goes away with a verified token (purple checkmark); the mint address on an explorer is still the proof of which token you hold." }
    ],
    blocks: [
      {
        h: "Why Phantom hides a token",
        p: [
          "Phantom evaluates tokens with internal systems and third-party security providers. Signals include the token's metadata, display rules, suspicious names or logos, misleading characteristics and risk patterns flagged by outside providers. Phantom does not publish the full criteria, because published rules make it easier for spam to bypass them. The result can be any of three things: the token shows with a warning, it moves to the hidden-token list, or it is filtered out of Phantom completely."
        ],
        table: {
          head: ["What you see in Phantom", "What it means", "Can you change it?"],
          rows: [
            ["Token with a warning symbol", "Classified as spam and hidden automatically", "Can be unhidden in Manage Tokens, warning remains"],
            ["Token in the hidden token list", "Hidden by Phantom or by you", "Switch it back on; visibility does not change verification"],
            ["Token not in Phantom at all", "Filtered entirely", "Cannot be unhidden in Phantom; check the mint on an explorer"],
            ["“This token is unverified. Only interact with tokens you trust.”", "Not recognised through Phantom's sources", "Not automatically a scam, but not verified either"],
            ["Purple checkmark", "Recognised through Phantom's data sources", "A badge, not a guarantee of liquidity or safety"]
          ]
        }
      },
      {
        h: "How to unhide, screen by screen",
        ol: [
          "<b>Browser extension:</b> open Phantom, go to the Home tab, find the Tokens tab, click the three-dot icon at its upper right, choose Manage Tokens, and switch the token back on. The same menu hides a token you do not want to see.",
          "<b>Mobile app:</b> open the Home tab, tap Tokens, tap the sliders icon in the upper right, and toggle the token on.",
          "<b>Collectibles (NFTs):</b> mobile Home → Collectibles → sliders icon → toggle; extension uses the collectibles list the same way. A collectible with a warning symbol was classified as spam.",
          "<b>Still missing:</b> copy the token's mint address from the source you bought it from (not from a chat message) and search it on Solscan. If the balance is in your account there, the token exists; whether Phantom shows it is a display decision."
        ],
        warn: "Do not open links, claim pages or transaction prompts embedded in an unfamiliar token's name, symbol or image. That link is the attack. If a token appeared in your wallet without you asking for it, leave it alone and report it as spam from the token's menu."
      },
      {
        h: "Verify the mint, not the ticker",
        p: [
          "Anyone can create an SPL token called USDC, BONK or anything else; the name and symbol are just bytes in a metadata account. The mint address is what distinguishes the real token. A verified token also usually has its mint and freeze authorities revoked (set to null), which anyone can read from the mint account without a wallet:"
        ],
        code: {
          lines: [
            "// BONK, read with getAccountInfo jsonParsed on 20 Dec 2026",
            "mint          DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
            "program       TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
            "decimals      5",
            "supply        8,799,424,841.89647   (raw 8799424841896472915)",
            "mintAuthority null",
            "freezeAuthority null",
            "",
            "// compare with USDC and USDT: both have live authorities",
            "// USDC EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v  decimals 6",
            "// USDT Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB  decimals 6"
          ]
        },
        after: [
          "A null mint authority means no more tokens can be minted; a null freeze authority means no account holding the token can be frozen. Both are good signs, not proof: liquidity and holder distribution still decide whether you can sell. A token whose freeze authority is still active can be frozen at any time, and a token that is frozen cannot be sent, sold or swapped in Phantom."
        ]
      },
      {
        h: "The legitimate token that looks missing",
        ul: [
          "<b>You are on another network.</b> A Solana token only shows when Phantom's network selector is on Solana mainnet; devnet and testnet have their own tokens.",
          "<b>You are looking at another account.</b> Phantom accounts are separate addresses; the token may be in the account you used before.",
          "<b>It is wrapped SOL.</b> wSOL shows as a token (mint So111…1112), not in your SOL balance, and may be hidden in the token list.",
          "<b>Its metadata is missing.</b> A new token with no Metaplex metadata account shows as an unknown token; it is still in your token account and can be traded by mint address."
        ],
        note: "A transaction that succeeded and moved the token is visible on the explorer whether or not Phantom lists the token. Use the mint address from the swap's transaction history if you are not sure which one you bought."
      }
    ],
    faq: [
      { q: "Why did a token I bought disappear from Phantom?", a: "Phantom's spam filter re-evaluates tokens regularly, and its status can change on its own. A token you bought can be flagged if its metadata, name, logo or holders match a spam pattern. Check Manage Tokens or the hidden list first; if it is not there, Phantom filtered it entirely and you will have to track it by mint address on an explorer." },
      { q: "How do I unhide a hidden token in Phantom?", a: "In the browser extension go to Home → Tokens → three-dot menu → Manage Tokens and toggle the token on. In the mobile app go to Home → Tokens → sliders icon in the upper right and toggle it on. Unhiding restores visibility only; it does not verify the token as safe." },
      { q: "Does unhiding a token make it safe to trade?", a: "No. Phantom's help centre says unhiding does not change the token's verification status or risk. Before you interact with a token you did not expect, check its mint address against the project's official source and read the authority and liquidity checks on that mint." },
      { q: "What does an unverified token mean in Phantom?", a: "It means Phantom has not recognised the token through its data sources, so it shows a note that the token is unverified. That is not automatically a scam, but it means the name and logo were not validated; the mint address is the reliable way to confirm which token it is." },
      { q: "Can I recover a token that Phantom filtered completely?", a: "The token is still in your on-chain token account unless you sold or transferred it, and the balance is visible on Solscan at your wallet address. Phantom says a fully filtered token cannot be unhidden there. You can still close the token account or move the token in another wallet app that reads the mint, if you trust that app." }
    ],
    links: [
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "How to check a Solana token for honeypot traps", d: "Authorities, transfer restrictions and holder checks that decide whether a token can be sold, not just bought." },
      { h: "/qa/solana-token-metadata-missing-phantom-metaplex.html", t: "Why Phantom shows a token as Unknown", d: "The Metaplex metadata account behind a token's name and logo, and what happens when it is missing or broken." },
      { h: "/qa/solana-freeze-authority-honeypot-risk.html", t: "Freeze authority and the honeypot risk", d: "How an active freeze authority lets an issuer lock a holder's token account and stop a sale." },
      { h: "/scan/", t: "Scan a Solana token before you touch it", d: "Read a mint's authorities, holders and liquidity in one free browser check, with no wallet connection." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-phantom-no-quotes-available-swap",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · swaps",
    question: "Why does Phantom say “No quotes available” when I swap?",
    shortQ: "No quote means no route at that size, or the token cannot be traded",
    title: "Phantom “No Quotes Available” or “Quote Unavailable” Fix | AutoCat",
    desc: "Phantom returns no quote when no route exists for that token or amount, liquidity is too thin, or the token is not tradable. Check the mint and the amount.",
    keywords: "phantom no quotes available, phantom quote unavailable, phantom swap not working, phantom no route, phantom swap quote failed, solana swap quote unavailable, phantom exact output no quote, phantom swap smaller amount, jupiter token not tradable",
    lede: "A Phantom swap is a request for a quote: how many output tokens can the routers deliver for this input, right now. “No quotes available” or “Quote unavailable” is Phantom's short way of saying that request came back empty — either no route connects those two mints at that size, or the token itself cannot be routed at all.",
    short: [
      { b: "Try a smaller amount.", t: "Phantom's help centre advises a smaller amount with enough left for the fee, a fresh quote after a few minutes, and a liquidity check on the token." },
      { b: "Check the mint, not the name.", t: "Two tokens can share a symbol; search by contract (mint) address from a trusted source. A token Phantom does not recognise as tradable will never quote." },
      { b: "Leave SOL for the fee (or use a gasless swap).", t: "Phantom gasless swaps need at least $0.30 and a verified token, and stop being offered for manual priority fees or exact-output swaps." }
    ],
    blocks: [
      {
        h: "What a quote request is",
        p: [
          "Phantom's swap interface asks one or more routing services for the best path from token A to token B for a given input amount and slippage setting. A quote can fail at three layers: token validation (is this mint tradable at all), routing (is there any pool or path between the mints), and amount (is the size large enough to return something above fees and minimums). Phantom's own help pages describe the result in plain words: it could not find a way to swap those tokens for the amount entered."
        ],
        table: {
          head: ["What you entered", "What the router needs", "Common symptom"],
          rows: [
            ["A token not on any route, or a fake ticker", "A mint Jupiter/Phantom recognises with at least one market", "Quote fails for every amount; router answers TOKEN_NOT_TRADABLE"],
            ["A dust amount (a few cents)", "An amount large enough to return at least one output unit", "No quote at small sizes; a larger amount quotes"],
            ["A large amount in a thin pool", "Enough liquidity to fill it without absurd price impact", "Quote missing or shown with extreme price impact"],
            ["Exact-output mode", "The exact output amount plus the input to pay for it", "No quote if output exceeds pool depth; gasless swaps are unavailable in exact output"],
            ["Same token in and out", "Two distinct mints", "Nothing to route"]
          ]
        },
        note: "Phantom's help centre explicitly says to search by contract address when two tokens share a name or symbol. The ticker is not the identity of a token."
      },
      {
        h: "The router's own answer, measured",
        p: [
          "Phantom's swap backend uses routing services of the Jupiter family. Calling the public Jupiter quote endpoint directly shows the difference between a working token and one with no market. On 20 December 2026, 1 SOL quoted into BONK returned a multi-hop route, while an unused wallet address as the output mint came back with a plain error:"
        ],
        code: {
          lines: [
            "GET https://lite-api.jup.ag/swap/v1/quote",
            "    ?inputMint=So11111111111111111111111111111111111111112",
            "    &outputMint=DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263",
            "    &amount=1000000000&slippageBps=50",
            "",
            "// 200 OK, route found",
            "inAmount   1000000000     (1 SOL = 1,000,000,000 lamports)",
            "outAmount  2907060000000  (29,070,600 BONK, 5 decimals)",
            "priceImpactPct 0",
            "routePlan  BisonFi, Deriverse, ...  (split across pools)",
            "",
            "// same request with an untraded mint as output:",
            "GET ...&outputMint=99S13qoGUrHCyTZ8wLKtLnzNdUyMMAu56v19mUYvqVPg...",
            "// 400 Bad Request",
            "{\"error\":\"The token 99S13qo... is not tradable\",\"errorCode\":\"TOKEN_NOT_TRADABLE\"}"
          ]
        },
        after: [
          "A token can be tradable in principle and still quote nothing for your exact size, especially in the first minutes after launch or after most of its liquidity is pulled. If the endpoint answers TOKEN_NOT_TRADABLE for the same mint Phantom is refusing, the token is the problem; checking it before you buy is cheaper than finding out after."
        ]
      },
      {
        h: "Why the token may not be tradable",
        ul: [
          "<b>Freeze authority is active and your account is frozen.</b> Phantom cannot unfreeze it and the swap is refused; the issuer must unfreeze, or the token cannot be sold.",
          "<b>The token is a scam token.</b> Phantom blocks tokens it considers malicious, and some tokens are built to be bought but not sold. Phantom's help centre says it cannot block a token or return funds once you hold one.",
          "<b>Token-2022 extension.</b> Some Token-2022 mints carry transfer hooks or transfer fees that a router cannot handle; the swap fails or quotes nothing.",
          "<b>Wrong mint.</b> You pasted an address that is the token's pair, an airdrop copy, or the token on a different network; confirm the mint from the project's official source."
        ],
        warn: "Raising slippage does not create liquidity and does not remove a freeze. If a token quotes nothing at 1%, it will not quote at 50% unless the real problem was price movement; a huge slippage setting only makes you easier to sandwich."
      },
      {
        h: "The checklist that clears most “no quote” messages",
        ol: [
          "<b>Refresh the page</b> (or close and reopen Phantom) and request a new quote after a few minutes; a quote from before a price move is stale.",
          "<b>Cut the amount to a test size</b> — the amount you would be willing to lose — leaving enough SOL for the network fee, and see whether a quote appears.",
          "<b>Switch the output token</b> to USDC or SOL. If that quotes, routing is fine and the other token's pool or contract is the issue.",
          "<b>Check the mint address</b> with a token scan or the resolver above; look at liquidity, freeze authority and whether the token can be sold at all.",
          "<b>Top up SOL or use a gasless swap.</b> A gasless swap needs at least $0.30 of a verified token; gasless is not offered with a manual priority fee or exact output."
        ],
        note: "Phantom and Solana never charge for a failed quote request; if a site asks you to approve a transaction or sign a message to “unlock” a quote, close it."
      }
    ],
    faq: [
      { q: "Why does Phantom say no quotes available for a token I just bought?", a: "The most common reason is that the token's market is too thin for the amount entered, or that the token has been flagged as untradable. Try a much smaller amount, try routing through SOL or USDC, and check the mint's liquidity and freeze authority. If a direct router answers TOKEN_NOT_TRADABLE for that mint, the token has no market to route." },
      { q: "Does slippage affect whether I get a quote?", a: "Slippage changes the minimum output the router will accept, not whether a route exists. A large slippage tolerance can turn a quote that would be refused into an accepted one when the price moved, but it does not create liquidity. Setting slippage very high exposes the trade to sandwich attacks." },
      { q: "What makes a Phantom swap gasless?", a: "Phantom deducts the network fee from the token you are spending when the swap is eligible: the swap must be at least $0.30 and the token you receive must be verified. Gasless is not available when you use a manual priority fee or an exact-output swap." },
      { q: "Why can't I sell a token even though Phantom shows a price?", a: "A price is a display figure from a market feed; selling needs a live route with enough liquidity and a token that is not frozen or blocked by its issuer. Phantom's help centre says you may not be able to sell at the shown price. Check whether the token can be sold before buying more, and never follow links inside an unfamiliar token." },
      { q: "Is “No quotes available” an error on my account?", a: "No. Quotes are market data fetched for the pair and amount; they do not depend on your wallet history. If another token quotes normally from the same wallet, your account and connection are fine and the missing quote is about that token or that size." }
    ],
    links: [
      { h: "/errors/jupiter-no-route-found.html", t: "Jupiter: could not find any route", d: "The router error behind a missing quote — what it means and how the routing API reports it." },
      { h: "/dev/slippage-calculator.html", t: "Calculate slippage and the minimum received", d: "Put in the quote, slippage percent and fee and read the minimum output a route would accept." },
      { h: "/errors/slippage-tolerance-exceeded-6001.html", t: "Slippage tolerance exceeded (0x1771 / 6001)", d: "The next failure after a quote succeeds: the price moved past the limit before the swap landed." },
      { h: "/qa/solana-phantom-cant-send-or-sell-token.html", t: "Why you can't send or sell a token", d: "Frozen accounts, blocked tokens and watch-only addresses — the reasons that have nothing to do with routing." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-phantom-cant-send-or-sell-token",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · tokens",
    question: "Why can't I send or sell a token in Phantom?",
    shortQ: "Invalid format, no fee, a frozen account or a blocked token stop a send",
    title: "Why Can't I Send or Sell a Token in Phantom? | AutoCat",
    desc: "A Phantom send or sale fails for one of five reasons: wrong address format, missing SOL for fees, a frozen or blocked token, a watch-only account, or no liquidity.",
    keywords: "phantom can't send token, phantom can't sell token, phantom token frozen, phantom blocked token, phantom invalid format, phantom watch only address, solana token cannot be sold, solana freeze authority wallet frozen",
    lede: "Phantom can show a token and still refuse to move it. The refusal is usually one of a small set of causes: the address does not match the network, there is no SOL for the fee, the token account is frozen, the token itself is built so that it cannot be sold, or the wallet is watching an address it does not hold the key for.",
    short: [
      { b: "“Invalid format” is a network mismatch.", t: "The recipient address does not fit the token's network; a Solana token must go to a Solana address, not an <code>0x</code> or Bitcoin address." },
      { b: "A frozen or blocked token cannot move.", t: "If the mint's freeze authority froze your token account, or Phantom flags the token as malicious, Phantom cannot send, sell or swap it and cannot unfreeze it." },
      { b: "A watch-only address can only look.", t: "An address added without its signer (a watch-only account) displays balances but cannot sign a transaction; restore the wallet with its original sign-in method to send." }
    ],
    blocks: [
      {
        h: "The five refusals, in Phantom's own terms",
        table: {
          head: ["What Phantom shows", "Cause", "What to do"],
          rows: [
            ["“Invalid format”", "Address does not match the selected network", "Check the token's network badge; Solana tokens need a Solana address"],
            ["“Not enough funds for network fees”", "No SOL for the 5,000-lamport signature fee", "Add SOL or reduce the amount; token value does not pay the fee"],
            ["“A token is blocked or malicious”", "Phantom blocks certain scam tokens that prevent sending or selling", "Do not interact; report as spam; the token is built to trap holders"],
            ["Token frozen / cannot swap", "Mint freeze authority froze your token account", "Only the issuer (freeze authority) can unfreeze; Phantom cannot"],
            ["Watch-only address", "The wallet does not hold the key for this address", "Restore the wallet using its original sign-in method or seed"],
            ["No route / cannot sell", "No liquidity or the token cannot be sold at any price", "Check liquidity and whether holders can sell before buying more"]
          ]
        }
      },
      {
        h: "Read the chain: is the token account frozen?",
        p: [
          "A Solana token account has a state field: <code>initialized</code> or <code>frozen</code>. The mint's freeze authority can set it to frozen at any time, and a frozen account cannot send, sell or swap its tokens. Both facts are public and readable without a wallet:"
        ],
        code: {
          lines: [
            "// 1. does the mint still have a freeze authority?",
            "const mint = await connection.getParsedAccountInfo(new PublicKey(MINT), \"confirmed\");",
            "mint.value.data.parsed.info.freezeAuthority",
            "// \"Q6X...\" -> an issuer can still freeze accounts",
            "// null      -> nobody can freeze any more",
            "",
            "// 2. is your own token account frozen?",
            "const accounts = await connection.getTokenAccountsByOwner(owner, { mint: new PublicKey(MINT) }, \"confirmed\");",
            "accounts.value[0].account.data.parsed.info.state",
            "// \"initialized\" -> normal",
            "// \"frozen\"      -> the issuer froze this account; only they can unfreeze it",
            "",
            "// 3. check holders who sold recently on the explorer before buying more"
          ]
        },
        note: "Even a null freeze authority is not a clean bill of health: a Token-2022 transfer hook, a large transfer fee, or a single-holder pool can make a token impossible to sell for other reasons."
      },
      {
        h: "Why an airdropped token cannot be sold",
        ul: [
          "<b>Frozen by the issuer.</b> A spam token is often airdropped already frozen so that any attempt to sell fails; the goal is to make you visit its site, where it asks you to “unfreeze” by signing.",
          "<b>Built as a honeypot.</b> Some contracts allow buys and block transfers out of ordinary wallets, or set a transfer fee that takes the whole amount. Phantom flags the worst of these as malicious and blocks them outright.",
          "<b>Liquidity pulled.</b> The token may be sellable only into a pool that was drained; Phantom can show a price from cached data while no quote exists.",
          "<b>Token-2022 extension.</b> Non-transferable tokens and hooks that reject wallets outside a list cannot be routed by Phantom."
        ],
        warn: "A token you did not buy that asks you to approve a transaction, sign a message or connect to a site to claim, unfreeze or swap it is the trap. Do not sign. If you have already signed something, revoke the approvals and move the funds that are still yours."
      },
      {
        h: "If it is a token you bought",
        ol: [
          "<b>Check SOL.</b> Keep a little SOL for the signature fee (5,000 lamports plus any priority fee); Phantom's gasless option covers eligible swaps and sends of at least $0.30 of a verified token, not every transaction.",
          "<b>Check the recipient.</b> For an exchange deposit, use the exchange's Solana network address and include the memo or tag if it asks for one; an <code>0x</code> address will always produce “Invalid format” in a Solana send.",
          "<b>Check the account.</b> Make sure the token is in the account you are sending from and that it is not a watch-only address added for monitoring.",
          "<b>Check the token on-chain</b> with the mint scan: freeze authority, mint authority, holders and pool depth. If the freeze authority is active and your account shows <code>frozen</code>, only the issuer can release it.",
          "<b>Try a second wallet app</b> that reads the same mint if Phantom is blocking a token you believe is legitimate; the token account is on Solana, not inside Phantom."
        ]
      }
    ],
    faq: [
      { q: "Why does Phantom say invalid format when I paste an address?", a: "The address does not match the token's network. A Solana token can only be sent to a Solana address (base58, 32 bytes, usually 43 to 44 characters). An Ethereum-style 0x address, a Bitcoin address or an exchange address for another chain will not work." },
      { q: "Why can't I sell a token that Phantom shows a price for?", a: "Because the price is display data and selling needs a market. A frozen token account, a token with a transfer hook or untradable flag, a token whose liquidity was removed, or a token Phantom classifies as malicious will not quote or place a sell. Check the mint's freeze authority and your token account's state before buying more." },
      { q: "Can Phantom unfreeze my token?", a: "No. Freezing is done by the mint's freeze authority, and only the current freeze authority can unfreeze a token account. If the authority is still active, contact the issuer; if the token was airdropped to you by a stranger, the freeze is part of the scam and the seller cannot help you." },
      { q: "What is a watch-only address in Phantom?", a: "An address you added to view balances without holding its private key or signer. It can show tokens and SOL but cannot sign a transaction, so every send is disabled. To send from it, restore the wallet with its original sign-in method or recovery phrase." },
      { q: "Does a failed send cost me anything?", a: "If the transaction is rejected before it is sent, no. If it is processed on-chain and fails, the network fee is charged (5,000 lamports per signature plus any priority fee) and nothing else changes. A dropped or expired send costs nothing because it never landed." }
    ],
    links: [
      { h: "/errors/account-frozen-error.html", t: "Account frozen on Solana: freeze authority and the fix", d: "What the frozen state means on a token account and who can reverse it." },
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "How to check a token for honeypot traps", d: "Read the authorities, transfer rules and holders that decide if a token can be sold." },
      { h: "/glossary/honeypot.html", t: "Honeypot, defined", d: "A token that accepts buys and refuses sells — the usual reason a new token cannot be moved." },
      { h: "/qa/solana-freeze-authority-honeypot-risk.html", t: "Freeze authority and honeypot risk", d: "Why an issuer that can still freeze accounts can lock your tokens at any moment." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-ledger-blind-signing-required",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Ledger",
    question: "Why does Ledger say blind signing is required for Solana?",
    shortQ: "Ledger's Solana app needs Allow blind sign to sign smart-contract transactions",
    title: "Ledger Blind Signing Required on Solana: How to Enable It | AutoCat",
    desc: "Ledger's Solana app requires Allow blind sign for transactions it cannot fully display, such as swaps and NFT buys. It is off by default and resets after updates.",
    keywords: "ledger blind signing solana, allow blind sign ledger solana app, ledger phantom blind signing, blind signing required solana, ledger solana settings allow blind sign, ledger smart contract signing, ledger blind signing disabled",
    lede: "A Solana swap is not a simple transfer: it runs program instructions that a small device screen cannot decode into plain words. Ledger's Solana app refuses to sign what it cannot show unless you turn on Allow blind sign in the app's settings. The setting is off by default, sits inside the Solana app only, and switches itself back off after an app or firmware update.",
    short: [
      { b: "Turn on Allow blind sign inside the Solana app.", t: "Unlock the Ledger, open the Solana app until “Application is ready” appears, go to Settings → Allow blind sign → Yes." },
      { b: "Each app has its own switch.", t: "Enabling blind signing in the Ethereum app does not enable it in the Solana app; turn it on in the app you are actually using." },
      { b: "It resets after updates.", t: "Ledger says blind signing turns off automatically after a Ledger OS or Solana app update; re-enable it only when a transaction needs it." }
    ],
    blocks: [
      {
        h: "The steps on the device",
        p: [
          "Ledger's support article “Allowing blind signing in the Solana (SOL) app” (updated 23 November 2026) gives one short path. Phantom's help centre says blind signing is off by default and must be switched on in each Ledger app you use, Solana or Ethereum."
        ],
        ol: [
          "Connect and unlock your Ledger device with its PIN.",
          "Open the Solana application. The device screen shows “Application is ready”.",
          "Navigate to Settings on the device; the screen shows “Allow blind sign”.",
          "Select Yes. The device returns to “Application is ready”, and the setting is on.",
          "Submit the transaction again from Phantom, Solflare or your wallet; approve it on the device."
        ],
        note: "Ledger recommends turning blind signing off again after you have finished the transaction that needed it. Blind signing is an advanced feature meant for smart-contract transactions such as swaps and NFT purchases, not for ordinary SOL transfers."
      },
      {
        h: "Why a swap needs it",
        p: [
          "Ledger can display the recipient and amount of a plain System transfer because the instruction is simple and known. A swap through Jupiter or a DEX is a different program with a list of accounts, compute-budget instructions and a route; the app cannot show every instruction legibly, so it signs the transaction bytes without displaying them in full. That is what blind signing means in practice."
        ],
        table: {
          head: ["Transaction", "What Ledger can show", "Blind signing needed?"],
          rows: [
            ["Simple SOL transfer", "Recipient, amount, fee", "No"],
            ["SPL token transfer", "Mint, recipient, amount, fee", "Usually no"],
            ["Swap or DEX route", "Program and partial details", "Yes, for most smart-contract calls"],
            ["NFT purchase on a marketplace", "Limited details", "Yes"],
            ["Staking delegation", "Validator and amount", "Usually not"],
            ["A program you do not recognise", "Almost nothing", "Yes — and that is the danger"]
          ]
        },
        after: [
          "A blind-signing approval is still a real signature. With blind signing on, the device will sign a malicious transaction too, as long as the request reaches it. The protection is not the setting; it is reading the transaction in the wallet before you press approve on the device."
        ]
      },
      {
        h: "The mistakes that keep the error showing",
        ul: [
          "<b>Blind sign is on in the Ethereum app, not Solana.</b> Open the Solana app on the device and check its own Settings menu; the two toggles are separate.",
          "<b>An update reset it.</b> Ledger says the setting is disabled after a Ledger OS update or when the Solana app is updated or reinstalled through My Ledger in Ledger Wallet (formerly Ledger Live). Re-enable it after updating.",
          "<b>The request is stale.</b> A swap quote that sat for minutes may fail even with the setting on; refresh the quote in the wallet and sign the new transaction promptly.",
          "<b>The account was removed or is not a Ledger account.</b> In Phantom, Settings → Manage accounts lets you remove and re-add a Ledger account if the device is not receiving the approval prompt."
        ],
        warn: "No legitimate site or support agent needs your 24-word recovery phrase to fix blind signing. The setting is changed on the device's own screen; anyone asking you to type a phrase into Phantom, a website or a chat is stealing the wallet."
      },
      {
        h: "Signing safely while blind signing is on",
        ol: [
          "<b>Check the URL and the request.</b> A drainer asks for SetAuthority, a large approval or a transfer; if the wallet summary lists a program you do not recognise or an amount you did not choose, reject on the device.",
          "<b>Read the short list in Phantom.</b> Before approving, open the transaction details and check the destination, token and amount. Blind signing is on the Ledger; the wallet screen can still show you what will happen.",
          "<b>Turn it off afterwards.</b> Go back to Solana app → Settings → Allow blind sign → No. Swap again later and you can turn it on for that session.",
          "<b>Keep the device's positions separate.</b> A Ledger account used for staking or long-term holdings does not need to interact with new tokens; use a separate hot wallet for site connections."
        ],
        code: {
          lines: [
            "// what a drainer approval looks like when you decode the instruction",
            "// SetAuthority  (SPL Token tag 6): hands over a token account or mint",
            "// Approve       (SPL Token tag 4): grants a delegate an allowance",
            "// System Program transfer: moves SOL",
            "",
            "// Phantom shows the instruction list before signing; the Ledger app",
            "// can only show the transaction summary because the device cannot decode programs.",
            "// So read the wallet screen, not only the device screen."
          ]
        }
      }
    ],
    faq: [
      { q: "How do I turn on blind signing for Ledger Solana?", a: "Unlock the Ledger, open the Solana app, wait for “Application is ready”, go to Settings → Allow blind sign, and select Yes. Then retry the transaction in Phantom or Solflare and approve it on the device." },
      { q: "Why did blind signing turn off by itself?", a: "Ledger says blind signing is automatically disabled after a Ledger OS update or after the Solana app is updated or reinstalled through My Ledger. Re-enable it in the Solana app's Settings when a swap or marketplace purchase asks for it." },
      { q: "Is blind signing safe to leave on?", a: "Ledger recommends disabling it after use. With it on, the device will sign smart-contract transactions it cannot fully display, which is exactly what a drainer needs. Turn it on for the swap you intend, check the request in Phantom, and turn it off afterwards." },
      { q: "Does blind signing reveal my recovery phrase?", a: "No. The setting only lets the Solana app sign a request whose details it cannot show. It does not display or export the recovery phrase. Never enter the 24 words into a wallet, website or support chat — no transaction or setting ever needs them." },
      { q: "Do I need blind signing for a normal SOL transfer?", a: "No. A plain System transfer is one of the instructions the Ledger Solana app can display in full, so it signs without blind signing enabled. If a simple send is asking for it, check that you are really on the send screen and not on a staking or program interaction." }
    ],
    links: [
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What it means to approve a transaction whose instructions you cannot read, and why a Solana signature is total." },
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "TransportError or device not found with Ledger", d: "When the device is connected but the wallet cannot reach it — status words, USB, Ledger Live and browser fixes." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "The signatures that empty a wallet", d: "The request types a drainer uses and how to read each one before you sign on the device." },
      { h: "/scan/", t: "Scan a token before swapping it", d: "Check authorities, holders and liquidity in your browser so the blind-signed swap is one you chose." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-ledger-transport-error-device-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Ledger",
    question: "How do I fix TransportError or “device not found” with Ledger on Solana?",
    shortQ: "Close Ledger Live, use Chrome, unlock the right app, and decode the status word",
    title: "Ledger TransportError or Device Not Found on Solana: Fixes | AutoCat",
    desc: "Ledger TransportError and device-not-found errors come from a closed competing app, unsupported browser, USB or WebHID permission, a locked device or the wrong app open.",
    keywords: "ledger transport error solana, failed to sign with ledger try again, ledger device not found phantom, ledger not connecting solflare, ledger transport error phantom, ledger status word 0x5515 0x6985 0x6d00 0x6e00, ledger chrome webhid, close ledger live phantom",
    lede: "A Ledger error in Phantom or Solflare is either a transport failure — the browser could not talk to the device at all — or a status word the device sent back because it was locked, the wrong app was open, or the request was refused. Both look like “it didn't work”, and the fixes for them are different.",
    short: [
      { b: "Only one program can talk to the Ledger.", t: "Close Ledger Wallet (formerly Ledger Live) completely before using Phantom or Solflare; it holds the USB connection and the wallet never sees the device." },
      { b: "Use Chrome, not Firefox or Safari.", t: "Phantom and Ledger support Chrome, Edge and Brave; Ledger connections in Phantom do not work on Firefox and Safari is not supported." },
      { b: "Read the status word.", t: "0x5515 means the device is locked, 0x6985 means it was rejected on the device, and 0x6d00 or 0x6e00 usually means the wrong app is open or the app is out of date." }
    ],
    blocks: [
      {
        h: "What each status word is telling you",
        p: [
          "Ledger devices answer every command with a two-byte status word. 0x9000 is success; anything else is a refusal. Wallets that use Ledger as a signer show the raw code, sometimes inside a generic TransportError or TransportStatusError message. The codes below are the common ones from Ledger's status-code table:"
        ],
        table: {
          head: ["Code", "Name", "What it means", "Fix"],
          rows: [
            ["0x5515", "Locked device", "The Ledger is locked", "Unlock it with the PIN and retry"],
            ["0x6985", "Conditions of use not satisfied", "The request was rejected on the device", "Start again and confirm on the device if you meant to approve"],
            ["0x6d00", "INS not supported", "The open app does not know this command; often an older app", "Open the Solana app and update it"],
            ["0x6e00", "CLA not supported", "The command was meant for another app", "Open the Solana app; check the wallet is on the same network"],
            ["0x6511", "Unknown error", "Usually no app, or the wrong app, is open", "Open the Solana app on the device"],
            ["0x6a80", "Incorrect data", "The app could not parse the request", "Update the app and the wallet software"],
            ["0x9000", "OK", "Success", "Nothing to fix"]
          ]
        },
        note: "A TransportError with no status word is a connection failure: the browser or USB layer did not deliver the command at all. Check the steps below before blaming the device or the blockchain."
      },
      {
        h: "The connection checklist, in order",
        ol: [
          "<b>Close Ledger Wallet.</b> Ledger Live running in the background can hold the device connection; quit it completely, including from the tray or menu bar, and retry in Phantom or Solflare.",
          "<b>Use a supported browser.</b> Ledger's integration works in Chrome, Edge and Brave. Phantom's help centre says Ledger is not supported on Firefox and Safari is not supported for the extension. Try a fresh Chrome profile or a new browser if the current one is stuck.",
          "<b>Unlock and open the Solana app.</b> The device must show “Application is ready” on the Solana app, not the dashboard and not the Ethereum app. Keep it unlocked for the whole request.",
          "<b>Check the cable and port.</b> Use the original cable or a data-capable USB cable with a direct port; try another port and another computer if you can.",
          "<b>Reconnect USB permissions.</b> In the browser's settings, find the site's USB devices list, disconnect the Ledger entry, plug the device in again and approve the WebHID prompt. On Linux, install Ledger's udev rules.",
          "<b>Remove and re-add the Ledger account.</b> In Phantom, Settings → Manage accounts, select the Ledger wallet, remove the account, then choose Add / Connect Wallet → Connect Hardware Wallet → Solana and pick the account again.",
          "<b>Update firmware and the Solana app</b> in Ledger Wallet, then try a simple SOL send first to separate a device fault from a smart-contract request."
        ],
        warn: "Your recovery phrase is never part of this. Neither Phantom, Solflare nor Ledger support will ask you to type or share the 24 words to fix a connection. Anyone who does is running a scam that ends with the wallet drained."
      },
      {
        h: "Why “Failed to sign with Ledger. Try again” appears",
        p: [
          "Phantom's signer wraps the device's refusal in a TransportError message like “Failed to sign with Ledger. Try again.” The wording points to a signing failure, not a network failure; the transaction was not broadcast. The usual causes in order of frequency are blind signing off in the Solana app, the Ethereum app open instead of Solana, the device locked while reviewing, or a second application holding the USB connection."
        ],
        code: {
          lines: [
            "// framework errors you may see in the browser console",
            "TransportError: Failed to sign with Ledger. Try again.",
            "TransportStatusError: Ledger device: Locked device (0x5515)",
            "TransportStatusError: Ledger device: Condition of use not satisfied (0x6985)",
            "TransportStatusError: Ledger device: CLA not supported (0x6e00)",
            "",
            "// read the name and code before changing anything:",
            "// TransportError (no code)  -> USB / WebHID / browser connection",
            "// TransportStatusError      -> the device answered; open app or unlock it",
            "// 0x6985                    -> the request was declined on the device"
          ]
        },
        after: [
          "For a swap specifically, Ledger's Solana app also needs Allow blind sign turned on (device: Solana app → Settings → Allow blind sign → Yes). If the transaction is a plain SOL transfer it should not need that setting; if it does, you may be signing a different transaction than you think."
        ]
      },
      {
        h: "Solflare and Phantom: small differences",
        ul: [
          "<b>Solflare's help centre</b> lists the same order: close Ledger Live, enable blind signing, use Chrome/Brave/Edge, replace the cable, try another USB port, disconnect the device in browser USB settings and reconnect, update firmware and the Solana app, confirm the device shows “Application is ready”.",
          "<b>Phantom</b> additionally lets you remove and re-add the Ledger account from Settings → Manage accounts; its help centre notes Phantom on Firefox does not support Ledger devices.",
          "<b>After a Ledger OS or app update</b>, blind signing is off again, so a swap that worked yesterday can fail today with the same device.",
          "<b>Keep a little SOL in the Ledger account.</b> Phantom's help page notes that some Ledger flows expect the account to hold a small SOL balance for fees."
        ],
        note: "A Ledger Nano X connected over Bluetooth has an extra transport hop; if USB fails too, the issue is not the cable. Try Bluetooth off (or on) and restart the app before reinstalling anything."
      }
    ],
    faq: [
      { q: "Why does Phantom say TransportError when my Ledger is plugged in?", a: "The browser did not get the device or Ledger Live is holding it. Quit Ledger Wallet completely, use Chrome, make sure the Solana app is open and unlocked, and reconnect the device in the browser's USB settings. A status word inside the error means the device did answer and points to an app, lock or refusal issue." },
      { q: "What does Ledger status code 0x5515 mean?", a: "The device is locked. Unlock the Ledger with its PIN and retry the transaction; keep the device awake until the review completes. The same code appears if the auto-lock fires while a confirmation is waiting." },
      { q: "Why is my Ledger not detected in Phantom on Firefox?", a: "Phantom's Ledger integration does not support Firefox. Use Chrome, Edge or Brave. Safari is not supported for the Phantom extension at all, so Chrome is the safest choice." },
      { q: "Do I need to close Ledger Live to use Phantom?", a: "Yes. Only one program can hold the USB connection to a Ledger at a time, and Ledger Live often keeps it in the background. Quit Ledger Live completely before connecting Phantom or Solflare." },
      { q: "I removed and re-added the Ledger account and the address looks different — is that normal?", a: "Phantom asks which Ledger accounts to add when it scans the device, and a Ledger holds several accounts on the same recovery phrase. Choose the account whose address matches your old one. Different Ledger derivation choices can produce different addresses from the same device; the address with your funds is the one to select." }
    ],
    links: [
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing required on Solana", d: "Where Allow blind sign lives in the Solana app, why swaps need it, and why updates switch it off." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What approving a transaction you cannot read means on Solana, where a signature is total." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "WalletSignTransactionError: rejected or signing failed", d: "The wallet-level error around a hardware signer that could not complete a signature." },
      { h: "/qa/solana-phantom-connect-popup-not-opening.html", t: "Phantom won't connect to a website", d: "If the device works but the dApp never opens the approval window, the problem is the browser connection." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-staking-unstake-deactivation-epoch",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · staking",
    question: "Why is my unstaked SOL still deactivating, and when can I withdraw it?",
    shortQ: "Unstaking finishes at the next epoch boundary, then you must press Withdraw Stake",
    title: "Unstaked SOL Still Deactivating? Epoch Timing and Withdrawal | AutoCat",
    desc: "Solana staking changes take effect at an epoch boundary, usually 2 to 3 days. After Deactivating turns Inactive, you still have to press Withdraw Stake to get SOL back.",
    keywords: "solana unstake pending, phantom unstake still deactivating, solana epoch 432000 slots, solana deactivating to inactive, withdraw stake solana, how long does unstaking solana take, stake account rent exempt, solana activating deactivating",
    lede: "Unstaking SOL does not send it back to your wallet. It marks the stake account for deactivation, and the change is applied at the boundary of the current epoch — usually two to three days. When the state finally reads Inactive, the SOL is still sitting inside the stake account until you sign a Withdraw Stake transaction.",
    short: [
      { b: "Changes happen at the epoch boundary.", t: "Solana applies stake activation and deactivation at the end of the epoch; mainnet has 432,000 slots per epoch, and Phantom quotes the wait as usually two to three days." },
      { b: "Inactive is not yet in your wallet.", t: "After the state changes from Deactivating to Inactive, select the stake account and choose Withdraw Stake to close it and return the SOL." },
      { b: "Native staking needs at least 1 SOL.", t: "<code>getStakeMinimumDelegation</code> on mainnet answered 1,000,000,000 lamports on 20 December 2026, and Phantom requires 1 SOL to open a native stake account." }
    ],
    blocks: [
      {
        h: "The four states you will see",
        table: {
          head: ["Phantom status", "What the stake account is doing", "What you can do"],
          rows: [
            ["Activating", "Delegated and waiting for the next epoch boundary", "Wait; it starts earning rewards once Active"],
            ["Active", "Staked and earning rewards each epoch", "Nothing; or choose Unstake"],
            ["Deactivating", "Unstake requested; waiting for the next epoch boundary", "Wait until it becomes Inactive"],
            ["Inactive", "No longer staked; ready to withdraw", "Select it and choose Withdraw Stake"]
          ]
        },
        after: [
          "The state changes only at epoch boundaries, not after a fixed number of hours from when you pressed Unstake. If you unstake just before an epoch ends, you wait only a little; if you unstake just after one starts, you wait almost a whole epoch. Phantom's help centre says the usual wait is 2 to 3 days and that it can take longer than one epoch depending on network activity."
        ]
      },
      {
        h: "How long an epoch is, measured on mainnet",
        p: [
          "The epoch is not a wall-clock schedule; it is a count of slots. A <code>getEpochInfo</code> call on 20 December 2026 returned epoch 1119, slot index 210,561, and 432,000 slots in the epoch. At Solana's nominal 400 milliseconds per slot, 432,000 slots is 172,800 seconds — 48 hours — and with the network now often producing faster slots the wall-clock time varies, which is why “2 to 3 days” is the wording wallets use."
        ],
        code: {
          lines: [
            "// read on mainnet, 20 December 2026 (apiVersion 4.5.1)",
            "getEpochInfo -> {",
            "  epoch: 1119,",
            "  slotIndex: 210561,",
            "  slotsInEpoch: 432000,",
            "  absoluteSlot: 483618561,",
            "  blockHeight: 461620212",
            "}",
            "// remaining slots ~ 432000 - 210561 = 221,439 (about half an epoch)",
            "// 432,000 slots x 0.4 s = 172,800 s = 48 h at the nominal slot time",
            "",
            "getStakeMinimumDelegation -> 1,000,000,000 lamports = 1 SOL",
            "getMinimumBalanceForRentExemption(200) -> 844,600 lamports (stake account)"
          ]
        },
        note: "Epoch 1119 started at absolute slot 483,408,000 (1119 × 432,000). The slot index above is where the chain was inside that epoch, so the boundary was roughly half an epoch away."
      },
      {
        h: "Withdrawing after Inactive",
        ol: [
          "<b>Browser extension:</b> open Solana in the token list, find Native Stakes, click Other, select the stake account, and click Withdraw Stake when it shows Inactive.",
          "<b>Mobile app:</b> open Solana, tap View SOL, under Your Positions tap Native, select the Inactive stake account, and tap Withdraw Stake.",
          "<b>Closing the stake account returns its lamports:</b> your stake plus the account's rent-exempt deposit (844,600 lamports for a 200-byte stake account on 20 December 2026) go to your wallet, and the account is removed.",
          "<b>If the account is still Deactivating,</b> the Withdraw Stake option is not available yet; wait for the epoch boundary and check again."
        ],
        warn: "An Inactive stake is safe but not liquid: it does not pay rewards and cannot be spent until withdrawn. Do not send a second Unstake if the wallet already shows Deactivating; it will not speed anything up."
      },
      {
        h: "Liquid staking is a different wait",
        p: [
          "If you hold a liquid staking token such as Phantom Staked SOL (PSOL) or JitoSOL, you are not running a native stake account yourself. A pool manages validators and you trade or redeem the token. Redeeming can be immediate when the pool has reserves; when it does not, the pool unstakes a native stake and hands it to you, and you still wait the 2 to 3 days and complete Withdraw Stake yourself."
        ],
        table: {
          head: ["", "Native staking", "Liquid staking (PSOL / JitoSOL)"],
          rows: [
            ["Minimum", "1 SOL", "No minimum"],
            ["What you hold", "SOL in a stake account", "A staking token in your wallet"],
            ["Getting SOL back", "Unstake, wait for epoch, Withdraw Stake", "Trade or redeem; may be immediate if reserves exist"],
            ["Fees", "Network fee and validator commission", "Pool fee, exit fee and network fee"]
          ]
        },
        after: [
          "A stake account that was created years ago can sit inactive and forgotten in an old wallet. A stake-account manager or a Solana CLI listing of your address shows every delegation; withdrawing closes the account and reclaims the rent as well as the stake."
        ]
      }
    ],
    faq: [
      { q: "How long does unstaking take on Solana?", a: "Until the current epoch ends and the next one starts. An epoch has 432,000 slots — about 48 hours at the nominal 400 ms slot time — and wallets quote the wait as usually 2 to 3 days. The clock starts from the epoch, not from the minute you pressed Unstake." },
      { q: "Why is my stake still deactivating after three days?", a: "Deactivation takes effect at the epoch boundary, and epochs can run longer than the estimate; Phantom's help centre warns it can take more than one epoch depending on network activity. Check the current epoch's progress on Solana Beach or Solana Explorer. Do not send another Unstake." },
      { q: "I see Inactive but no SOL in my wallet — where is it?", a: "It is still inside the stake account. In Phantom open Solana → Native Stakes (extension: click Other; mobile: View SOL → Native), select the stake account and choose Withdraw Stake. Withdrawing closes the account and sends the SOL and its rent deposit to your wallet." },
      { q: "Is there a minimum to stake SOL natively?", a: "Yes. The stake program's minimum delegation on mainnet was 1,000,000,000 lamports (1 SOL) when read on 20 December 2026, and Phantom requires at least 1 SOL to open a native stake account. Liquid staking tokens have no such minimum." },
      { q: "Does unstaking cost a fee?", a: "Each transaction — the Unstake and later the Withdraw Stake — pays the usual 5,000-lamport signature fee plus any priority fee. The rent deposit that was locked in the stake account is returned in full when the account is closed by Withdraw Stake." }
    ],
    links: [
      { h: "/qa/solana-epochinfo-slotindex-432000.html", t: "Reading the slot index inside a 432,000-slot epoch", d: "How getEpochInfo's slotIndex, slotsInEpoch and absoluteSlot fit together and what they tell you about the next boundary." },
      { h: "/dev/timestamp-converter.html", t: "Convert a Unix timestamp to a date", d: "Check when a stake or reward transaction happened against the epoch times you read." },
      { h: "/qa/solana-commitment-processed-confirmed-finalized.html", t: "Processed, confirmed and finalized", d: "Which commitment level a staking transaction reaches and when the wallet sees it as done." },
      { h: "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html", t: "Why you cannot send the whole SOL balance", d: "The rent-exempt deposit that stays locked in accounts, including stake and token accounts." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-usdc-usdt-official-mint-address",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · tokens",
    question: "What is the official USDC or USDT mint address on Solana?",
    shortQ: "USDC is EPjFWdd5…TDt1v and USDT is Es9vMFrza…BenwNYB on Solana",
    title: "Official USDC and USDT Mint Addresses on Solana (Checked) | AutoCat",
    desc: "The native Solana USDC mint is EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v and USDT is Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB. Both use 6 decimals.",
    keywords: "solana usdc mint address, usdc contract address solana, solana usdt mint address, usdt spl contract, EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v, Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB, solana usdc decimals 6, fake usdc solana, wsol mint address",
    lede: "On Solana a token's identity is its mint address, not its ticker. Anyone can create a token called USDC, so the only safe check is to compare the mint against the issuer's own published address. The two addresses below were read with <code>getAccountInfo</code> on Solana mainnet on 20 December 2026: both are owned by the classic SPL Token program and both use 6 decimals.",
    short: [
      { b: "USDC on Solana.", t: "Mint <code>EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v</code>, 6 decimals, owned by the SPL Token program, supply about 8.18 billion on 20 December 2026." },
      { b: "USDT on Solana.", t: "Mint <code>Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB</code>, 6 decimals, owned by the SPL Token program, supply about 3.84 billion on 20 December 2026." },
      { b: "Check the mint, not the name.", t: "A token with the same ticker is a different mint; compare the full address and its decimals on an explorer or with <code>getAccountInfo</code> before you send." }
    ],
    blocks: [
      {
        h: "The mints, read from mainnet",
        p: [
          "Both mints are Token Program accounts of 82 bytes. The parsed response gives the decimals, supply, mint authority and freeze authority, which is what separates an official stablecoin from a copy:"
        ],
        table: {
          head: ["Token", "Mint address", "Decimals", "Mint authority", "Freeze authority"],
          rows: [
            ["USDC (native)", "<code>EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v</code>", "6", "<code>BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG</code>", "<code>7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar</code>"],
            ["USDT (SPL)", "<code>Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB</code>", "6", "<code>Q6XprfkF8RQQKoQVG33xT88H7wi8Uk1B1CC7YAs69Gi</code>", "<code>Q6XprfkF8RQQKoQVG33xT88H7wi8Uk1B1CC7YAs69Gi</code>"],
            ["wSOL (native mint)", "<code>So11111111111111111111111111111111111111112</code>", "9", "null", "null"]
          ]
        },
        after: [
          "The supply fields read the same day were 8,178,780,082.684174 USDC (raw 8178780082684174) and 3,839,902,485.671994 USDT (raw 3839902485671994). Both authorities are live addresses controlled by the issuers; that is normal for USDC and USDT and is not a sign of a scam. What it means is that the issuer can still mint and freeze, so a stablecoin is a promise by an issuer, not a permissionless token."
        ]
      },
      {
        h: "Read it yourself",
        p: [
          "The RPC call below returns the same JSON the table was built from. It needs no wallet and no key; any public Solana RPC answers it:"
        ],
        code: {
          lines: [
            "curl -s https://api.mainnet-beta.solana.com -X POST -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getAccountInfo\",\"params\":[",
            "  \"EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v\", {\"encoding\":\"jsonParsed\"}]}'",
            "",
            "// result.value.owner   TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA",
            "// result.value.space   82",
            "// result.value.data.parsed.info = {",
            "//   decimals: 6, isInitialized: true,",
            "//   supply: \"8178780082684174\",",
            "//   mintAuthority: \"BJE5MMbqXjVwjAF7oxwPYXnTXDyspzZyt4vwenNw5ruG\",",
            "//   freezeAuthority: \"7dGbd2QZcCKcTndnHcTL8q7SMVXAkp688NTQYwrRCrar\" }"
          ]
        },
        note: "The mint address is also printed on the token's page on Solscan, Solana Explorer and the issuer's own documentation. If those four disagree, stop — you are not looking at the real token."
      },
      {
        h: "Why a copy token is easy to make and easy to miss",
        p: [
          "Creating an SPL token takes one transaction and a fraction of a cent. A copy can use the ticker USDC, a similar logo and even the same 6 decimals; what it cannot do is match the mint address. Wallets and explorers sort tokens by mint, so a copy appears as a separate asset, and a swap interface that lets you pick by ticker can route you into it."
        ],
        ul: [
          "<b>Compare all 44 characters.</b> A Solana address has no checksum; one changed character is still a valid base58 address and often a valid public key. Read the start and end of the address aloud and compare both.",
          "<b>Check the decimals.</b> USDC and USDT on Solana use 6 decimals; a token claiming 18 decimals or 9 is not either one.",
          "<b>Check the owner program.</b> Both are owned by <code>TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA</code>. A copy may live under Token-2022 or another program.",
          "<b>Check the authority.</b> If a token called USDC has a freeze authority you were told is Circle's but the address differs, treat it as a copy.",
          "<b>Do not trust a DM or an airdropped token.</b> A token that appears in your wallet with a claim link is spam; the link is the attack."
        ],
        warn: "Sending the wrong token or the right token to a wrong address is final. A copy coin has no market, no issuer and nobody to recover it from. Before a large transfer, send a small test amount first."
      },
      {
        h: "Where wSOL and BONK fit",
        p: [
          "wSOL is not a separate stablecoin but the SPL token representation of SOL used inside swaps: the native mint So11111111111111111111111111111111111111112 has 9 decimals and reports a supply of 0 because its supply is the lamports held in token accounts. BONK is a normal verified community token with mint DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263 and 5 decimals; its mint and freeze authorities are null, which means nobody can mint more or freeze accounts."
        ],
        table: {
          head: ["Token", "Mint", "Decimals", "Authorities"],
          rows: [
            ["BONK", "<code>DezXAZ8z7PnrnRJjz3wXBoRgixCa6xjnB7YaB1pPB263</code>", "5", "mint and freeze authority null"],
            ["wSOL", "<code>So11111111111111111111111111111111111111112</code>", "9", "mint and freeze authority null"]
          ]
        },
        after: [
          "A null authority is a good sign for a meme coin, not a verdict: the token can still have no liquidity or a transfer hook. For the stablecoins, the authorities are held by the issuer on purpose; check the mint address against the issuer's official list instead of judging the authority."
        ]
      }
    ],
    faq: [
      { q: "Is USDC on Solana the same as USDC on Ethereum?", a: "No. They are issued by the same company and each is backed by the same reserves, but they are different tokens on different ledgers. The Solana USDC mint is EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v; the Ethereum USDC contract is 0xA0b86991c6218b36c1d19D4a2e9Eb0cE3606eB48. Sending one to the other network's address does not move the balance." },
      { q: "How many decimals does Solana USDC have?", a: "Six. The mint account's decimals field is 6, so a raw token amount of 1,000,000 means 1.00 USDC. USDT on Solana also uses 6 decimals. A token showing a different decimals value is a different mint." },
      { q: "Why is there a USDC token in my wallet that I did not buy?", a: "It is almost certainly a copy or a scam airdrop using the USDC name. Check the mint address: the real one is EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v. Do not swap, approve or visit any link in the fake token; hide or report it in your wallet." },
      { q: "What is the wSOL mint address?", a: "So11111111111111111111111111111111111111112, with 9 decimals. Wrapped SOL uses the same mint for every wallet and is backed one-to-one by lamports in token accounts. Its supply field reads zero because the native mint does not track a supply figure." },
      { q: "Can the issuer freeze my USDC or USDT on Solana?", a: "Yes, both mints have a live freeze authority, which is how the issuers comply with legal and security requests. A frozen token account cannot send, sell or swap until the issuer unfreezes it. This is a property of the official token, not a sign that you hold a fake." }
    ],
    links: [
      { h: "/glossary/token-decimals.html", t: "Token decimals, defined", d: "Why 6 decimals turns a raw integer into USDC, and what goes wrong when the decimals are wrong." },
      { h: "/guides/how-to-spot-fake-solana-contract-address.html", t: "How to spot a fake Solana token address", d: "Ticker copies, look-alike addresses and the mint checks that separate the real token from an imitation." },
      { h: "/dev/base58.html", t: "Decode a Solana mint address", d: "Check that a pasted mint is a valid 32-byte public key and read its bytes in your browser." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "The same ticker on Ethereum, BNB Chain, Tron and Solana is four contracts; what is recoverable when you pick the wrong one." }
    ]
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: "solana-airdrop-claim-failed",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · airdrops",
    question: "Why did my Solana airdrop claim transaction fail?",
    shortQ: "Most claim failures are eligibility, SOL for rent, an expired blockhash or a fake site",
    title: "Solana Airdrop Claim Failed: Checklist and Scam Signs | AutoCat",
    desc: "A Solana airdrop claim fails when the wallet was not in the snapshot, SOL is short for the fee and token-account rent, the blockhash expired, or the site is a phishing copy.",
    keywords: "solana airdrop claim failed, airdrop claim transaction failed, phantom airdrop claim not working, solana airdrop not eligible, airdrop insufficient sol rent, fake solana airdrop claim, merkle claim transaction failed, solana airdrop already claimed",
    lede: "An airdrop claim is an ordinary Solana transaction calling a distributor program: it checks a proof that your address is on the list, marks you as claimed, and sends or unlocks tokens. When it fails, the chain usually gives a short reason — and when no transaction appears at all, the site you are on may not be the project's claim page.",
    short: [
      { b: "Check eligibility and the claim window first.", t: "A snapshot counts the wallet you held at a specific block; if you moved the tokens or used another wallet, or the window closed, the program refuses the proof." },
      { b: "You need SOL for fees and for a new token account.", t: "The claim pays a 5,000-lamport signature fee plus priority fee, and a new 165-byte token account costs 754,475 lamports of rent that the claim transaction must fund." },
      { b: "A failed claim is often just an expired blockhash.", t: "A busy claim site builds the transaction once; if it is not signed and landed within 150 blocks, refresh the page for a fresh quote and blockhash." }
    ],
    blocks: [
      {
        h: "Start with the transaction, not the page",
        p: [
          "A wallet can show a toast while the chain says something else. Copy the signature from the claim screen (or from Phantom's activity) and search it on Solscan. There are only three outcomes: Success (tokens are in your token account), Failed with an error (the claim program refused it and you paid only the fee), or Not Found (no transaction was ever landed — the site never sent it, or it expired before landing)."
        ],
        table: {
          head: ["Chain result", "What it means", "What to do"],
          rows: [
            ["Not found after about a minute", "Transaction expired (150 blocks) or was never broadcast", "Refresh the claim page; sign and land promptly"],
            ["Failed: custom error 6000-range", "The claim program's own check failed (eligibility, already claimed, window)", "Read the program's error list; check your wallet on the official checker"],
            ["Failed: insufficient lamports for rent", "The claim needs to open a token account and SOL did not cover its rent", "Add SOL (about 0.001–0.01 SOL) and retry"],
            ["Failed: blockhash not found", "The transaction sat past its blockhash window", "Refresh for a new transaction and a higher priority fee"],
            ["Success but no tokens visible", "Claimed to another account, or Phantom hid the token", "Check Manage Tokens / the mint on Solscan; check you claimed from the right account"]
          ]
        }
      },
      {
        h: "The four legitimate reasons a claim is refused",
        ol: [
          "<b>Not in the snapshot.</b> Airdrops are usually a Merkle list of addresses taken at one slot, or holders of a token at a cutoff. If you bought after the snapshot, or held on an exchange or in another wallet, your address has no proof and the claim cannot be minted to you.",
          "<b>Already claimed.</b> The distributor marks each proof as claimed; a second attempt fails. Check the activity tab of the wallet that claims for a previous successful claim.",
          "<b>The claim window is closed or paused.</b> Some claim pages open in phases for eligible groups. A closed phase returns a program error even for a valid address; a paused contract refuses everyone until the team re-opens it.",
          "<b>The claim site built a bad transaction.</b> A busy site returns a quote that expires; adding a new token adds an account the transaction must create; or the site targets a different cluster. Refresh, use the official domain, and try again later."
        ],
        warn: "An airdrop that asks you to approve a token spending allowance, sign a message you cannot read, or enter your 12/24-word recovery phrase to “verify eligibility” is not an airdrop. A real claim asks for one transaction that sends or unlocks tokens to your address."
      },
      {
        h: "What a real claim transaction pays",
        p: [
          "A claim is a normal transaction with a fee and, if it sends you an SPL token for the first time, the rent of a new associated token account. On 20 December 2026 the mainnet rent for a 165-byte token account was 754,475 lamports (0.000754475 SOL) after SIMD-0437, and the base fee is 5,000 lamports per signature plus any priority fee. Having around 0.002–0.01 SOL in the claiming wallet covers a claim with room to spare."
        ],
        code: {
          lines: [
            "// measured on mainnet, 20 December 2026",
            "getMinimumBalanceForRentExemption(165) -> 754,475 lamports",
            "base fee per signature                -> 5,000 lamports",
            "",
            "// read the claim address and the mint without signing anything",
            "getAccountInfo(mint, { encoding: \"jsonParsed\" })",
            "// value.data.parsed.info.decimals, mintAuthority, freezeAuthority",
            "getSignaturesForAddress(claimProgramAddress, { limit: 5 })",
            "// shows whether other wallets are successfully claiming today",
            "",
            "// after claiming, confirm where the tokens went:",
            "getTokenAccountsByOwner(wallet, { mint }, { encoding: \"jsonParsed\" })"
          ]
        },
        after: [
          "A new token account is the most common hidden cost: if your wallet has never held that mint, the transaction must create the 165-byte account and fund it. A wallet with 0.0005 SOL can pay the fee but not the rent, so the claim fails with a rent error until you add SOL."
        ]
      },
      {
        h: "How to tell the real claim page from a copy",
        ul: [
          "<b>Get the link from the project's official account or app,</b> typed by you, not from a reply, an ad, a DM or a token in your wallet.",
          "<b>Check the domain letter by letter.</b> A one-letter difference, a hyphens-only variant or a free hosting subdomain is the whole scam.",
          "<b>Read Phantom's transaction preview.</b> A claim that includes <code>SetAuthority</code>, a large <code>Approve</code>, a transfer to a stranger's address or a SOL transfer is a drainer wearing an airdrop's name; reject it.",
          "<b>Eligibility checks don't need your seed phrase.</b> No legitimate claim page asks for the 12/24 words, and a wallet restore screen is never part of a claim.",
          "<b>Watch what you signed before.</b> If you already signed on a look-alike page, revoke token approvals and move remaining funds to a fresh wallet before chasing the airdrop."
        ],
        note: "Airdrop tokens you did not claim can also be sent to you as spam. Receiving one is not an endorsement, and visiting a link in its name is the same trap with a different delivery."
      }
    ],
    faq: [
      { q: "Why does my airdrop claim say I am not eligible?", a: "The snapshot is a fixed list of addresses or token holders at a particular block. If you bought after the snapshot, held the token in an exchange wallet, or used a different Phantom account, your address has no proof in the list. Eligibility is read from the wallet address, so check the address Phantom is showing against the address you held the token with." },
      { q: "Why did the claim transaction fail with insufficient funds for rent?", a: "The claim has to create a token account for the airdropped token if you do not have one yet. That account is 165 bytes and needs 754,475 lamports of rent on 20 December 2026, on top of the 5,000-lamport signature fee. Add a small amount of SOL (0.01 SOL is plenty) and retry." },
      { q: "The claim said it succeeded but I don't see the tokens — where are they?", a: "Check the mint address on Solscan at your wallet address and look inside Phantom's Manage Tokens or hidden list; Phantom may have flagged the new token as spam. Also confirm you claimed to the account you are looking at — Phantom accounts have different addresses — and that the claim was on mainnet, not devnet." },
      { q: "Is it safe to sign a claim transaction on an airdrop site?", a: "Only if the site is the project's official domain reached from its own account, and the transaction preview shows only the claim. A claim transaction should not ask for a token approval, SetAuthority, or a transfer out of your wallet. If the preview contains any of those, reject it on the wallet screen." },
      { q: "Can I claim a Solana airdrop twice?", a: "No. A distributor records each proof as claimed or burns a claim receipt; a second attempt fails. If the first attempt shows Failed on the explorer, it did not consume the claim and you can retry after refreshing; if it shows Success, the claim is already done." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How a phishing claim page copies a real distribution and what every legitimate claim requires." },
      { h: "/guides/solana-scam-patterns-address-poisoning-airdrops.html", t: "Scam patterns: address poisoning and airdrops", d: "The request shapes that turn a claim link into a drained wallet and how to read each one." },
      { h: "/qa/solana-phantom-transaction-dropped-unconfirmed.html", t: "Phantom transaction dropped or unconfirmed", d: "Why a claim transaction that never landed costs nothing and how to check its signature." },
      { h: "/guides/solana-token-account-rent-and-closing.html", t: "Token account rent and closing", d: "The 165-byte account a claim must open, the rent it holds, and how to get that rent back later." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "solana-solscan-transaction-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · explorers",
    question: "Why doesn't my Solana transaction show on Solscan or Explorer yet?",
    shortQ: "Not Found means the signature is not on that cluster yet — or it expired",
    title: "Solana Transaction Not Found on Solscan or Explorer | AutoCat",
    desc: "A transaction shows Not Found when it has not landed, expired after 150 blocks (about 30 to 60 seconds), was sent on another cluster, or an explorer is behind.",
    keywords: "solana transaction not found solscan, solscan transaction not showing, solana explorer tx not found, transaction signature not found solana, solana pending transaction not on explorer, solana transaction expired 150 blocks, solana getSignatureStatuses null, solscan devnet mainnet",
    lede: "Solana has no mempool to wait in: a signed transaction is forwarded to a validator and either makes it into a block within a minute or is discarded. So “Not Found” on an explorer is not a slow network — it means the signature has not been recorded on the cluster you are looking at. Whether it still can be is a question of the blockhash deadline.",
    short: [
      { b: "Not Found is not a pending queue.", t: "A Solana transaction either lands in a block or expires: its blockhash is accepted for about 150 blocks, roughly 30 seconds at 200 ms slots and a minute at 400 ms." },
      { b: "Check cluster and signature first.", t: "Solscan and Solana Explorer default to mainnet; a devnet test transaction will never appear there. Paste the full signature from the wallet's activity, not the address." },
      { b: "After the window, resending is safe.", t: "If the signature is still unknown after about two minutes, it can never land and nothing was charged; only then build a fresh transaction." }
    ],
    blocks: [
      {
        h: "What finality looks like now",
        p: [
          "Solana's documentation in 2026 describes three commitment levels, and notes that confirmed now reports the same block as finalized: processed appears within a few hundred milliseconds (and can still be skipped), while confirmed and finalized arrive under a second because a block is finalized roughly 150 ms after it is produced. “Pending” is not a network state — it is only the wallet saying it has not yet heard a confirmation."
        ],
        table: {
          head: ["Explorer shows", "What the chain says", "What to do"],
          rows: [
            ["Success", "Landed in a block; state change applied", "Refresh the wallet if its balance lags"],
            ["Failed / Error", "Landed and rejected; only the fee was charged", "Read the error under Status; nothing else moved"],
            ["Not Found (just sent)", "Not in a block yet", "Wait a few seconds and refresh"],
            ["Not Found after ~2 minutes", "Expired or dropped before any block", "Nothing moved and no fee; safe to send again"],
            ["Not Found on mainnet", "Maybe it was a devnet or testnet transaction", "Switch the explorer's cluster to the one the wallet used"]
          ]
        }
      },
      {
        h: "Why Not Found happens",
        ul: [
          "<b>It expired.</b> Every transaction carries a recent blockhash valid for about 150 blocks. If no leader included it before that, validators drop it; the RPC also reports <code>BlockhashNotFound</code> for an unknown hash.",
          "<b>It was dropped on the way.</b> Without a mempool, a transaction goes straight to the next leader; under congestion a node can fail to rebroadcast it and it disappears.",
          "<b>Wrong cluster.</b> A signature from devnet looks identical to a mainnet one. Check the cluster selector at the top of Solscan or Explorer; Solana Explorer can even show “Found on” another cluster.",
          "<b>Explorer indexing lag.</b> A block explorer is a separate indexer; a freshly confirmed transaction can take a few seconds to appear even though the RPC already has it.",
          "<b>Copied the wrong string.</b> The signature is the first signature of the transaction, not a wallet address or a transaction's memo; copying a truncated version from a chat also fails."
        ],
        code: {
          lines: [
            "// ask the RPC directly instead of an explorer index",
            "const st = await connection.getSignatureStatuses([signature], {",
            "  searchTransactionHistory: true,",
            "});",
            "st.value[0]",
            "// null                                  -> not seen on this cluster",
            "// { confirmationStatus: \"finalized\" }   -> landed",
            "// { err: { InstructionError: [...] } }  -> landed and failed",
            "",
            "// and the transaction itself:",
            "const tx = await connection.getTransaction(signature, {",
            "  maxSupportedTransactionVersion: 0,",
            "});",
            "// null also means an RPC without full history or an old transaction"
          ]
        },
        note: "The <code>searchTransactionHistory: true</code> flag matters: without it an RPC checks only its recent status cache and can answer null for a transaction that landed minutes ago."
      },
      {
        h: "How long to wait, and when to resend",
        p: [
          "At the current 200 ms slot cadence, 150 blocks is about 30 seconds; when the network runs at 400 ms it is about 60 seconds. Leaving two minutes before deciding is generous. Inside that window, re-broadcasting the same signed bytes is harmless — a signature can execute only once — but building a new transaction with a fresh blockhash creates a second signature, and both can land. Wait for the window to close before sending a fresh transaction for the same payment or swap."
        ],
        code: {
          lines: [
            "// safe retry shape: reuse the same bytes until the blockhash is too old",
            "const { blockhash, lastValidBlockHeight } = await connection.getLatestBlockhash(\"confirmed\");",
            "const sig = await connection.sendRawTransaction(raw, { skipPreflight: true, maxRetries: 0 });",
            "while ((await connection.getBlockHeight(\"confirmed\")) <= lastValidBlockHeight) {",
            "  const s = await connection.getSignatureStatuses([sig]);",
            "  if (s.value[0]?.confirmationStatus) break;",
            "  await connection.sendRawTransaction(raw, { skipPreflight: true, maxRetries: 0 });",
            "  await new Promise(r => setTimeout(r, 2000));",
            "}",
            "// still not landed after lastValidBlockHeight -> build a NEW transaction"
          ]
        }
      },
      {
        h: "When an explorer shows Success but your wallet does not",
        p: [
          "Once Solscan shows Success, the blockchain side is settled and the remaining question is display. Close and reopen the wallet, check the right account, and check whether the token went into an associated account the wallet has hidden. For a swap, the input token leaves and the output token arrives in the same transaction; if only one side changed, open the transaction's instruction list on the explorer to see both transfers. A failed transaction shows the error there and still charged the network fee."
        ],
        note: "If the transaction is missing from the wallet's activity but present on the explorer, the wallet has not indexed it yet; the signature on the explorer is the authoritative record for receipts, refunds and exchange support."
      }
    ],
    faq: [
      { q: "How long does a Solana transaction take to show up?", a: "Usually under a second to be confirmed, because blocks are produced roughly every 200 to 400 ms and finality arrives about 150 ms after a block. A block explorer's own index can lag a few seconds behind the RPC. If the signature is still Not Found after about two minutes, the transaction expired and will never land." },
      { q: "My transaction says Not Found — did my money go through?", a: "No. A transaction that is not in a block has changed nothing and cost nothing. Check that you are looking at the right cluster and copied the full signature; if it is still Not Found after the blockhash window has passed, it is safe to send again with a fresh transaction." },
      { q: "Why does Solscan say Not Found when Phantom showed a signature?", a: "A signature is issued the moment an RPC accepts the transaction bytes, before any validator includes it. Phantom's word “sent” or “pending” is not a confirmation. The signature becomes searchable only when a block includes it; if no block does before the blockhash expires, it never appears." },
      { q: "Can a failed Solana transaction still cost me?", a: "Yes. A transaction that was included in a block and rejected pays the network fee — 5,000 lamports per signature plus any priority fee — and changes nothing else. A transaction that was dropped or expired before landing costs nothing." },
      { q: "Where do I find the signature in Phantom?", a: "Open the wallet's activity or the recent transaction, select it, and copy the transaction signature or open its explorer link. The signature is a base58 string of about 87–88 characters; it is not your wallet address, and it is not the blockhash." }
    ],
    links: [
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Why a Solana blockhash expires after 150 blocks", d: "The lastValidBlockHeight window and where BlockhashNotFound comes from." },
      { h: "/qa/solana-commitment-processed-confirmed-finalized.html", t: "Processed, confirmed and finalized", d: "What each commitment level means in 2026 and which one a wallet waits for." },
      { h: "/qa/solana-gettransaction-null-status-confirmed.html", t: "Confirmed but getTransaction returns null", d: "When the signature status says success and the transaction lookup still comes back empty." },
      { h: "/qa/solana-phantom-transaction-dropped-unconfirmed.html", t: "Phantom transaction dropped or unconfirmed", d: "What the wallet means by dropped, and the safe way to resend." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "solana-devnet-airdrop-faucet-410",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · devnet",
    question: "Why does “solana airdrop” fail on devnet with a rate limit or HTTP 410?",
    shortQ: "Public devnet no longer serves RPC airdrops; the 410 is reported as a rate limit",
    title: "Solana Devnet Airdrop Fails: HTTP 410 Faucet Closed Explained | AutoCat",
    desc: "api.devnet.solana.com answers requestAirdrop with HTTP 410: the RPC faucet is closed. Use faucet.solana.com, another web faucet, or solana-test-validator locally.",
    keywords: "solana airdrop rate limit, devnet airdrop not working, requestAirdrop 410, the rpc faucet is closed on this cluster, solana devnet faucet, solana-test-validator airdrop, faucet.solana.com, solana airdrop devnet error",
    lede: "The familiar command <code>solana airdrop 2</code> against devnet no longer works, and the error it prints looks like a rate limit. It is not your quota: Solana switched off the faucet built into the public devnet and testnet RPC endpoints. The endpoint now answers every airdrop request with HTTP 410 and a one-line message telling you where to get test SOL instead.",
    short: [
      { b: "The public devnet faucet is closed.", t: "api.devnet.solana.com answered a live <code>requestAirdrop</code> on 20 December 2026 with HTTP 410 and “The RPC faucet is closed on this cluster. Request test SOL at https://faucet.solana.com”." },
      { b: "The CLI calls it a rate limit, but retrying won't help.", t: "Solana's documentation says the CLI reports the 410 as a rate limit; the same call from web3.js or <code>solana airdrop</code> fails the same way every time." },
      { b: "Use a web faucet or a local validator.", t: "faucet.solana.com and other web faucets send devnet SOL to an address; <code>solana-test-validator</code> on localhost has an unlimited faucet for scripts." }
    ],
    blocks: [
      {
        h: "The response the endpoint actually returns",
        p: [
          "Here is the RPC call and its answer, taken on 20 December 2026 from a public terminal. The HTTP status is 410 Gone, which is the server saying the resource is permanently no longer available — not 429 Too Many Requests."
        ],
        code: {
          lines: [
            "$ curl -i -X POST https://api.devnet.solana.com -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"requestAirdrop\",",
            "       \"params\":[\"83astBRguLMdt2h5U1Tpdq5tjFoJ6noeGwaY3mDLVcri\",1000000000]}'",
            "",
            "HTTP/1.1 410 Gone",
            "{\"jsonrpc\":\"2.0\",",
            " \"error\":{\"code\": 410,",
            "          \"message\":\"The RPC faucet is closed on this cluster. Request test SOL at https://faucet.solana.com\"},",
            " \"id\":1}",
            "",
            "// Solana docs (2026): solana airdrop and requestAirdrop return HTTP 410 there,",
            "// and the Solana CLI reports it as a rate limit."
          ]
        },
        note: "The message says “on this cluster”: mainnet never had a faucet, devnet and testnet had one, and the public versions are now closed to airdrops. A local validator is a different cluster and still serves requestAirdrop."
      },
      {
        h: "How to get devnet SOL now",
        table: {
          head: ["Route", "What it gives", "Best for"],
          rows: [
            ["faucet.solana.com", "The Solana Foundation's web faucet for devnet and testnet", "A person who needs a few devnet SOL for a wallet"],
            ["Other web faucets", "QuickNode, DevnetFaucet.org and other community faucets with their own limits", "When the main faucet's cooldown is full"],
            ["solana-test-validator", "A local single-node cluster with an unlimited faucet at http://localhost:8899", "Scripts, CI and repeated tests"],
            ["Surfpool / local test validator", "An airdrop endpoint on localhost", "Development before deploying to devnet"],
            ["Transfer from a funded address", "Ordinary devnet SOL transfer", "When another of your devnet wallets still holds SOL"]
          ]
        },
        after: [
          "The faucet is a website, so the request comes from there and the devnet SOL arrives as a normal transfer to your address. The faucet's own daily or per-address limits are shown on its page and can differ from the closed RPC faucet; the Solana cookbook maintains a list of current devnet and testnet faucets."
        ]
      },
      {
        h: "Running a local validator for scripts",
        p: [
          "If a script calls <code>connection.requestAirdrop()</code>, pointing it at a local cluster makes it work again. Start a validator, configure the CLI to localhost, and request SOL from the local faucet, which has no rate limit:"
        ],
        code: {
          lines: [
            "solana-test-validator --reset        # terminal 1: local cluster on localhost:8899",
            "",
            "solana config set --url http://127.0.0.1:8899",
            "solana airdrop 100                   # unlimited on a local validator",
            "solana balance",
            "",
            "// web3.js against the local cluster:",
            "const connection = new Connection(\"http://127.0.0.1:8899\", \"confirmed\");",
            "await connection.requestAirdrop(keypair.publicKey, 100 * LAMPORTS_PER_SOL);",
            "",
            "// for devnet UI work, use the web faucet instead and keep",
            "// devnet in a separate config:",
            "solana config set --url https://api.devnet.solana.com"
          ]
        },
        note: "A local validator starts from an empty ledger every time, so accounts, programs and token state from a previous run are gone unless you enable accounts persistence. Use it for tests, not for a wallet you want to keep."
      },
      {
        h: "The devnet limits that are still in force",
        ul: [
          "<b>Public endpoint rate limits.</b> The Solana docs list 100 requests per 10 seconds per IP, 40 per single RPC in 10 seconds, 40 concurrent connections and 100 MB per 30 seconds for the public endpoints. A script that loops on airdrops hits 429 for that reason.",
          "<b>Devnet can be reset.</b> The devnet ledger is periodically reset, wiping balances, programs and tokens; do not hold anything of value or depend on state surviving.",
          "<b>Devnet SOL has no value.</b> There is no market for it; a fee or priority-fee setting that makes sense on mainnet is irrelevant when the fee is paid in free devnet lamports.",
          "<b>Fees match mainnet.</b> 5,000 lamports per signature and rents scale the same way; a new token account on devnet costs the same rent deposit (754,475 lamports at the 20 December 2026 mainnet rate)."
        ],
        warn: "If a “faucet” site asks you to connect a mainnet wallet, sign a transaction or enter a seed phrase to receive devnet SOL, it is not a faucet. A real faucet only needs a devnet address to send free test SOL to."
      }
    ],
    faq: [
      { q: "Why does solana airdrop say rate limit but never succeed?", a: "Because the public devnet and testnet RPC endpoints no longer serve requestAirdrop at all. They answer HTTP 410 “The RPC faucet is closed on this cluster”, and the Solana CLI displays that as a rate limit. Waiting and retrying will not change it; use a web faucet or a local validator." },
      { q: "What is HTTP 410 in the requestAirdrop response?", a: "410 Gone is the RPC server saying the faucet resource is permanently no longer available on that cluster — different from 429, which means you are sending too many requests. The body tells you to request test SOL at https://faucet.solana.com." },
      { q: "How do I get devnet SOL without the RPC faucet?", a: "Use a web faucet such as faucet.solana.com and enter your devnet wallet address, or use one of the community faucets listed in Solana's cookbook. For scripts and CI, run solana-test-validator locally and use solana airdrop 100 against localhost:8899." },
      { q: "Does requestAirdrop still work on mainnet-beta?", a: "No. Mainnet-beta has never had a faucet; its SOL must be bought or received. requestAirdrop works on a local validator cluster (for example solana-test-validator at http://localhost:8899 or Surfpool), which is what the examples in the RPC docs use." },
      { q: "Why did my script fail with “Attempt to debit an account but found no record of a prior credit” after the airdrop?", a: "The airdrop did not happen — the 410 was returned, the wallet still has zero lamports, and the next transaction cannot pay its fee. Fund the address from a web faucet first, then run the script again." }
    ],
    links: [
      { h: "/cheatsheets/curl-cheat-sheet.html", t: "Post a JSON-RPC body with curl", d: "The flags to send a requestAirdrop JSON body and read the HTTP status and error the way this page did." },
      { h: "/errors/no-record-of-prior-credit.html", t: "No record of a prior credit on Solana", d: "The error a script gets when the airdrop silently failed and the wallet is still empty." },
      { h: "/errors/rpc-429-rate-limit.html", t: "Solana RPC 429 Too Many Requests", d: "The rate limit that actually comes with a Retry-After, and how it differs from the closed faucet's 410." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Why a new Solana wallet says Account does not exist", d: "A freshly generated devnet address has no account until it is funded; what getAccountInfo null means." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-walletconnect-session-expired-qr",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · WalletConnect",
    question: "Why does WalletConnect say “session expired” or show a QR code that won't work?",
    shortQ: "A QR pairing lives 5 minutes and a session 7 days, by default",
    title: "WalletConnect Session Expired or QR Not Working: Why | AutoCat",
    desc: "WalletConnect v2 pairs a QR code in 5 minutes and keeps a session for 7 days by default. An old QR, cleared storage, a revoked session or a blocked relay produces “expired”.",
    keywords: "walletconnect session expired, walletconnect qr code not working, walletconnect qr expired 5 minutes, walletconnect session 7 days, walletconnect no matching key, walletconnect pairing expired, walletconnect solana phantom not connecting, walletconnect v1 sunset",
    lede: "WalletConnect is not one connection but two timers. A QR code opens an inactive pairing that expires if nobody answers within five minutes; once a wallet approves it, the pairing becomes active and a session is created with its own seven-day expiry. Knowing which one expired tells you whether to refresh the QR, reconnect the wallet, or approve the session in time.",
    short: [
      { b: "The QR code itself expires in 5 minutes.", t: "WalletConnect v2 gives an inactive pairing — a QR shown but not yet approved — a 5-minute expiry; scanning an old code returns “Pairing expired”." },
      { b: "The session lasts 7 days by default.", t: "Once approved, a session stays active for 7 days unless the wallet or dApp extends it; after that requests fail as an expired or invalid session." },
      { b: "Cleared storage or a revoked session kills it early.", t: "Reinstalling the wallet, clearing site data or disconnecting on either side removes the session topic, which shows up as “No matching key” or “session expired”." }
    ],
    blocks: [
      {
        h: "The WalletConnect timers, from the specification",
        p: [
          "WalletConnect v2's documentation states the lifetimes directly. These are the defaults a wallet implements, and they explain almost every “expired” message without any bug in the dApp:"
        ],
        table: {
          head: ["What it covers", "Default lifetime", "What you see when it runs out"],
          rows: [
            ["Inactive pairing (QR not yet scanned or approved)", "5 minutes", "“Pairing expired” — refresh the QR and scan again"],
            ["Active pairing", "30 days, extended by activity", "Rarely the cause; a long-unused dApp pair can expire"],
            ["Session (the connected dApp)", "7 days, extendable by the wallet", "“Session expired” or “Invalid session” — reconnect"],
            ["Session proposal (waiting for approval in the wallet)", "5 minutes", "“No matching key. proposal id doesn't exist”"],
            ["Session request (one transaction or signature)", "Between 5 minutes and 7 days, set by the dApp", "“Session request expired” — the request itself was too old"]
          ]
        },
        note: "The WalletConnect relay only passes encrypted messages between the dApp and the wallet; it does not hold your keys. A pairing or session expiry is a bookkeeping timeout, not a loss of funds or a sign that the dApp is malicious."
      },
      {
        h: "Matching the error to the fix",
        table: {
          head: ["Message", "What happened", "Fix"],
          rows: [
            ["“Pairing expired” / QR does nothing", "QR sat for more than 5 minutes, or was already paired", "Reload the dApp page to generate a new QR and scan it within 5 minutes"],
            ["“No matching key. proposal id doesn't exist”", "Proposal expired after 5 minutes or was already approved/rejected", "Start the connection again from the dApp; approve in the wallet promptly"],
            ["“Session expired” / “Invalid session”", "7-day default lifetime passed, cleared storage or either side disconnected", "Disconnect the old session in the wallet, then reconnect from the dApp"],
            ["Wallet app opens but no prompt", "Mobile browser cannot reach the wallet's dApp browser or deep link", "Open the dApp in the wallet's own dApp browser or scan the QR again"],
            ["Stuck on “Connecting…” then timeout", "Relay unreachable (network block, firewall, wrong project) or wallet offline", "Check the network; try another connection; reload the dApp"]
          ]
        }
      },
      {
        h: "Why it breaks more often on mobile and in Solana wallets",
        ul: [
          "<b>Several wallets compete for the connection.</b> On Solana a dApp usually shows a wallet list and opens the one you pick; on EVM dApps the generic WalletConnect QR may connect to whichever wallet app you scan it with. Scan with the wallet that holds the Solana account you mean to use.",
          "<b>WalletConnect v1 is retired.</b> Older dApps that still show a v1 “WalletConnect” QR can fail before any timer; they need a v2 connector (Reown AppKit or WalletConnect SDK) or a wallet-extension connection instead.",
          "<b>A session lives in storage.</b> Clearing the mobile wallet's cache, reinstalling the app, clearing the browser site data or using a private window without storage wipes the session keys; the dApp still thinks it is connected until you reconnect.",
          "<b>Time skew.</b> A device clock far from real time can make expiry checks fail immediately; set the clock to automatic and retry.",
          "<b>Deep link blocked.</b> A link opened from a social app's in-app browser may not hand off to the wallet. Copy the link into the system browser, or use the wallet's in-app browser."
        ],
        warn: "A WalletConnect prompt should show the dApp's name and domain and an account address you recognise. If the domain does not match where you clicked, reject it — a session approval gives the dApp permission to send you transaction requests, not permission to move funds by itself."
      },
      {
        h: "What to do when it will not hold a connection",
        ol: [
          "<b>Clear the old sessions in the wallet:</b> open the wallet's WalletConnect or Connected apps list, remove the dApp, then reload the dApp and pair again.",
          "<b>Use a fresh QR:</b> reload the dApp page so the pairing topic is new, and approve it in the wallet within 5 minutes.",
          "<b>Stay near the device:</b> on mobile, approve the session proposal when prompted; letting the proposal sit for 5 minutes produces the “No matching key” error.",
          "<b>Check the network to the relay:</b> WalletConnect v2 uses its relay over a secure WebSocket. A network that blocks WebSocket upgrades or a corporate firewall will show connecting timeouts; try another network.",
          "<b>Prefer the extension or the wallet's in-app browser</b> on desktop and mobile when a dApp supports them, for a session that does not need to be renewed every week."
        ],
        note: "You never need your recovery phrase to reconnect WalletConnect. If a “WalletConnect support” page asks for the 12 or 24 words, it is a phishing site."
      }
    ],
    faq: [
      { q: "How long does a WalletConnect QR code last?", a: "An inactive pairing expires 5 minutes after it is created, if no wallet has approved it. If you scan a QR code older than that, the wallet reports “Pairing expired” or a similar error; reload the dApp page to get a fresh code and scan it again." },
      { q: "Why does WalletConnect disconnect after a few days?", a: "WalletConnect v2 sessions have a default expiry of 7 days, set by the specification. After that the session is expired and must be reconnected, unless the wallet calls extendSession before it runs out. The pairing between the dApp and wallet can last up to 30 days with activity." },
      { q: "What does “No matching key. proposal id doesn't exist” mean?", a: "The wallet received a session proposal whose record is gone, usually because the proposal expired after 5 minutes or because it was already approved or rejected. Start the connection again from the dApp and approve the new proposal promptly." },
      { q: "Is WalletConnect safe for my Solana wallet?", a: "The protocol passes encrypted requests between a dApp and your wallet; your keys stay in the wallet and every transaction still needs your approval. The risk is the same as any dApp: read the request before approving. Approving a session only lets the dApp ask — it does not sign anything by itself." },
      { q: "Why does an old dApp's WalletConnect QR never connect?", a: "It is probably still using WalletConnect v1, which was retired in 2023. No current wallet serves v1 pairings. Use the dApp's browser-extension connection if it has one, or ask the dApp to update its connector; there is no wallet-side fix for a v1 QR." }
    ],
    links: [
      { h: "/errors/wallet-not-connected-error.html", t: "WalletNotConnectedError: no account was connected", d: "What the wallet-level error means when a dApp sends a request without an approved session." },
      { h: "/errors/wallet-not-ready-error.html", t: "WalletNotReadyError: the wallet is not installed here", d: "When the page cannot find a wallet at all, before any WalletConnect pairing starts." },
      { h: "/qa/solana-phantom-connect-popup-not-opening.html", t: "Phantom won't connect to a website", d: "Browser-extension connections that open no popup — the other half of “wallet won't connect”." },
      { h: "/qa/solana-phantom-balance-not-updating.html", t: "Phantom balance wrong after connecting", d: "Connected but the balance looks wrong: staked SOL, wrapped SOL and hidden tokens." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "solana-seed-phrase-restores-different-address",
    group: "solana",
    date: "2026-12-20",
    tag: "Crypto · wallets",
    question: "Why does my seed phrase restore a different address in another wallet?",
    shortQ: "The same phrase on another derivation path produces another valid address",
    title: "Seed Phrase Restores a Different Address: Derivation Paths | AutoCat",
    desc: "One BIP-39 phrase derives a whole tree of keys. A different path, account index, passphrase or app gives a different valid address with the funds still on the old one.",
    keywords: "seed phrase restores different address, metamask seed phrase different address, phantom seed phrase different address, derivation path m/44'/501'/0'/0', Ledger Live derivation path, BIP-39 passphrase, 12 word phrase wrong wallet, restore wallet empty address",
    lede: "A recovery phrase is not an address. It is a seed from which a wallet walks a tree of keys, and the path it walks — and the optional passphrase — decides which leaf becomes Account 1. Restore the same twelve words in two apps that walk different branches and both will accept the phrase, both will show a valid address, and only one of them will be the address that holds your funds.",
    short: [
      { b: "The phrase is one seed; paths make many keys.", t: "BIP-39 turns the words into a 64-byte seed, and a derivation path such as <code>m/44'/501'/0'/0'</code> selects the key. Every path gives a valid, different address." },
      { b: "Different wallets use different defaults.", t: "Phantom and Solflare derive Solana at <code>m/44'/501'/0'/0'</code>; Trust Wallet or Ledger Live use <code>m/44'/501'/0'</code>. MetaMask imports an EVM phrase only at <code>m/44'/60'/0'/0</code>." },
      { b: "A passphrase or missing account index looks the same.", t: "A BIP-39 passphrase creates a separate wallet from the same words, and the funded account may be account 1 or 2 rather than the first one shown." }
    ],
    blocks: [
      {
        h: "From words to address: the two steps",
        p: [
          "First, BIP-39 stretches the mnemonic to a 64-byte seed with PBKDF2-HMAC-SHA512, 2048 rounds, using the salt “mnemonic” plus any passphrase you set. Second, the wallet derives child keys along a path: BIP-32 for Ethereum and other secp256k1 chains, SLIP-0010 (ed25519) for Solana. The words are the same for every wallet; the path is the wallet's choice."
        ],
        code: {
          lines: [
            "// BIP-39: mnemonic -> 64-byte seed",
            "seed = PBKDF2-HMAC-SHA512(password = mnemonic, salt = \"mnemonic\" + passphrase, 2048, 64)",
            "",
            "// canonical test phrase: abandon x11 + about  -> seed begins 5eb00bbd",
            "// Solana (SLIP-0010 ed25519), HMAC key = \"ed25519 seed\"",
            "m/44'/501'/0'/0'   -> HAgk14JpMQLgt6rVgv7cBQFJWFto5Dqxi472uT3DKpqk   (Phantom, Solflare)",
            "m/44'/501'/1'/0'   -> Hh8QwFUA6MtVu1qAoq12ucvFHNwCcVTV7hpWjeY1Hztb   (account 2)",
            "m/44'/501'/0'      -> GjJyeC1r2RgkuoCWMyPYkCWSGSGLcz266EaAkLA27AhL  (short path)",
            "m/44'/501'/0'/0'/0'-> B9sVeu4rJU12oUrUtzjc6BSNuEXdfvurZkdcaTVkP2LY  (five levels)",
            "",
            "// same words, passphrase \"autocat\":",
            "m/44'/501'/0'/0' (passphrase) -> DbBht8ixG5AJWYYycpXLFmJhjAxvc5Tu47QZBxbgz4ca",
            "",
            "// EVM (BIP-32 secp256k1), coin type 60:",
            "m/44'/60'/0'/0/0  -> 0x9858EfFD232B4033E47d90003D41EC34EcaEda94"
          ]
        },
        note: "All of these were derived in Node v22.14.0 from the same twelve words on 20 December 2026. The Phantom address HAgk14…DKpqk matches the Solana Foundation's published test vector and RootWallet's published vector for m/44'/501'/0'/0'."
      },
      {
        h: "The default paths that actually differ",
        table: {
          head: ["Wallet or chain", "Default path", "Note"],
          rows: [
            ["Phantom, Solflare, Backpack, Solana CLI", "<code>m/44'/501'/{i}'/0'</code>", "One account per index; account 1 is i=0"],
            ["Trust Wallet, Ledger Live, Keystone (Solana)", "<code>m/44'/501'/{i}'</code>", "Shorter path — gives a different address than the line above"],
            ["MetaMask (imported seed phrase)", "<code>m/44'/60'/0'/0/{i}</code>", "MetaMask says imported phrases use its default BIP-44 path only"],
            ["Ledger Live (Ethereum)", "<code>m/44'/60'/{i}'/0/0</code>", "Account index is at the hardened level, not the last"],
            ["Ledger Legacy / MEW / MyCrypto", "<code>m/44'/60'/0'/{i}</code>", "No change level; Account 2 is in a different place again"],
            ["Bitcoin legacy / SegWit / Taproot", "<code>m/44'</code> / <code>49'</code> / <code>84'</code> / <code>86'</code>", "Same seed, different purpose gives a different address type"]
          ]
        },
        after: [
          "The most reported mismatch is Ledger versus MetaMask on Ethereum: both paths are valid readings of BIP-44, but m/44'/60'/0'/0/1 and m/44'/60'/1'/0/0 are different accounts. With a Ledger connected, MetaMask offers the Ledger derivation options; with a seed phrase typed in, it does not. On Solana the same split exists between the four-level Phantom path and the three-level path used by other wallets."
        ]
      },
      {
        h: "What else can make a correct phrase show an empty wallet",
        ul: [
          "<b>A passphrase (the 24th/13th word) was used.</b> BIP-39 passphrases are case-sensitive and include spaces and punctuation; a typo does not error — it creates another valid, empty wallet. Restore the passphrase exactly, or leave it empty if you never set one.",
          "<b>The funded account is not Account 1.</b> A phrase derives a list of accounts; add accounts in the new wallet until the old address appears. Phantom's account 2 is m/44'/501'/1'/0', not a new seed.",
          "<b>You are comparing the wrong chain.</b> The same Phantom phrase gives a Solana address and an EVM address (0x…) that are different by design; compare an old Solana address with the restored Solana address, not with the 0x one.",
          "<b>The phrase is a different phrase.</b> One misremembered word, a 12-word phrase used where a 24-word phrase was written, or a corrupted backup; a 12-word BIP-39 checksum catches many but not all mistakes.",
          "<b>The account was imported, not derived.</b> Private-key imports and hardware-wallet accounts do not come back from the phrase; they must be added again separately."
        ],
        warn: "Never type a recovery phrase into an online derivation tool, a website, a bot or a “wallet recovery” service, however convenient. The phrase is the key to every account it derives; a tool that asks for it can keep it. Test a path only in wallet software you installed yourself, offline if possible."
      },
      {
        h: "Finding the old address again, safely",
        ol: [
          "<b>Start from a public address you know was yours.</b> An old withdrawal record, an exchange history or an explorer link gives you the address that held the funds; that is the target, not the balance.",
          "<b>Restore the phrase in the wallet app that created it</b> (or the hardware wallet's own app). If the expected address appears there, the phrase is right and the other app chose another path.",
          "<b>Add accounts one by one</b> and compare each address, then try the passphrase if you ever set one, then a different derivation option in an app that offers one (Phantom, Solflare, Ledger-connected MetaMask, Electrum).",
          "<b>Check the address on an explorer</b> once found: the funds were never at risk on-chain; they sat at the old address the whole time."
        ],
        note: "Before restoring an old phrase, confirm it was not imported as a private key. An imported private-key account in MetaMask was never derived from the phrase, so restoring the phrase will never show it; you need the private key for that account."
      }
    ],
    faq: [
      { q: "Why does my seed phrase show a different address in Phantom than in another wallet?", a: "Phantom derives Solana accounts at m/44'/501'/0'/0' (account index in the third level), while some other wallets use m/44'/501'/0' or another layout. The same words produce a different valid address on each branch. Phantom's own help centre suggests restoring in the original app when accounts are missing." },
      { q: "Will MetaMask restore a seed phrase from another wallet?", a: "It will accept a valid BIP-39 phrase, but MetaMask says imported phrases use its default BIP-44 path m/44'/60'/0'/0 only. A phrase created by a wallet that derived Ethereum along a different path (such as Ledger Legacy) will show an empty MetaMask wallet; connect the hardware wallet or use the original app instead." },
      { q: "What is a BIP-39 passphrase and why did it change my address?", a: "An optional word or sentence you add to the twelve or twenty-four words. BIP-39 mixes it into the seed, so the same phrase with and without it gives two different wallets, each with its own addresses. The passphrase is case-sensitive; a one-character difference creates a valid but different empty wallet." },
      { q: "Can I see the old address if I only remember the seed phrase?", a: "Yes, if the phrase is correct and you find the path it was derived on. The address is a mathematical function of the seed and the path, so any software implementing the same derivation reproduces it. The funds never left the old address; a new wallet showing zero only looked at a different branch." },
      { q: "Is it safe to use an online tool to find the right derivation path?", a: "No. Any website that takes a recovery phrase can copy it and take every account it controls. Use wallet software you installed from the official source, on your own machine, and test with an address you already know. No legitimate tool needs your phrase sent over the internet." }
    ],
    links: [
      { h: "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html", t: "BIP-39 checksum: why a phrase has one wrong word", d: "How the 4-bit checksum in the last word is checked and what an invalid mnemonic means." },
      { h: "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", t: "Why a Solana keypair JSON is 64 bytes", d: "The 32-byte seed every phrase derives, and the public key appended to it in id.json." },
      { h: "/dev/base58.html", t: "Decode a Solana address to bytes", d: "Paste an old and a restored address and compare their 32 decoded bytes in your browser." },
      { h: "/cheatsheets/checksums-sha256-cheatsheet.html", t: "Checksums with sha256", d: "Verify a file or a mnemonic checksum by hand with the same hash BIP-39 uses." }
    ]
  }
];
