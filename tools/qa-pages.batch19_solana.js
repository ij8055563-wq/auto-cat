#!/usr/bin/env node
/* =====================================================================
   Batch 19a (2026-12-20): ten more Solana answers — the mobile wallet,
   Seed Vault, burner wallet, xNFT staking, DLMM, Dynamic Vault, CLOB,
   options margin, Parcl LP lock, Tensor cNFT and pump.fun KOTH edges.
   Together with the other three batch-19 files this is the fifty pages
   from 350 to 400.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "solana-mobile-saga-seeker-seed-vault",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana Mobile · Seed Vault",
    question: "How does the Seed Vault on a Solana Seeker (or Saga) store my seed phrase, and why will my wallet not import it?",
    shortQ: "Seeker's Seed Vault keeps the seed phrase in a hardware-isolated security module, not in ordinary Android storage, and a wallet app is only allowed to request signatures through it",
    title: "Solana Seeker Seed Vault: Setup, Restore and Import Errors | AutoCat",
    desc: "On a Seeker the Seed Vault holds the seed phrase in the phone's Trusted Execution Environment. Wallet apps request signatures, so import errors are a seed count, a PIN or an unauthorised wallet.",
    keywords: "solana seeker seed vault, solana saga seed vault, seed vault wallet import, seeker id skr, seed vault add a seed, solana mobile wallet restore seed phrase, seeker genesis token, seed vault fingerprint",
    lede: "The Seed Vault is the reason Solana Mobile built its own wallet. On a Seeker (and before it the Saga) the recovery phrase is generated and stored inside a dedicated security module tied to the phone's secure element, separate from Android and from every app on the phone. The Seed Vault Wallet app — built with Solflare — and other Solana wallets on the device ask that module to sign; they never receive the seed itself.",
    short: [
      { b: "The seed lives in the hardware vault.", t: "Seed Vault runs in the phone's Trusted Execution Environment and is isolated from Android, so a wallet app authorises transactions against it rather than holding the 12 or 24 words in app storage." },
      { b: "Up to eight seeds can be stored.", t: "You set the first seed during Seeker setup and can add more later in Settings → Seed Vault → Add a Seed; each one gets its own password and optional fingerprint unlock." },
      { b: "An import only works with a supported wallet.", t: "After the seed is in the vault you must authorise the wallet app (Seed Vault Wallet, Phantom or another supporting wallet) to use it; a wallet still showing an empty account has usually not been granted that access." }
    ],
    blocks: [
      {
        h: "What the Seed Vault actually does",
        p: [
          "The Seed Vault is a hardware-backed cryptographic service on the phone, not an app. When you create a new wallet, the keys are generated inside it and the recovery phrase is shown to you once so you can write it on the Seed Card that ships with the device. Android apps, including the wallet you use every day, only get a handle that authorises them to ask for a signature after you approve it with your fingerprint or the vault password.",
          "A new seed also mints your Seeker ID — a human-readable name that resolves to your Solana address and ends in <code>.skr</code> — and links the Genesis Token to that ID. Importing an existing seed phrase keeps your old addresses; the Seeker ID and Genesis Token belong to the device setup and are separate from the wallet addresses derived from your phrase."
        ],
        code: {
          lines: [
            "Seeker  →  Settings  →  Seed Vault",
            "  ├─ Create new seed        (keys generated in the vault)",
            "  ├─ Import a seed phrase   (12 or 24 words, once per seed)",
            "  ├─ Add a Seed             (vault holds up to 8 seeds)",
            "  └─ Manage a seed          (PIN, fingerprint, authorised apps)",
            "",
            "Then:  Seed Vault Wallet  →  choose the seed",
            "       Phantom / other wallet  →  Add wallet  →  Seed Vault",
            "       →  approve the request with fingerprint or vault password"
          ]
        }
      },
      {
        h: "Why an imported seed phrase shows an empty account",
        table: {
          head: ["What you see", "Cause", "What to do"],
          rows: [
            ["'Seed phrase invalid' on import", "Word count is not 12 or 24, or a word is misspelled or out of order", "Use the exact phrase in order; BIP-39 words cannot be abbreviated or reordered"],
            ["Wallet opens with 0 SOL", "The wallet is authorised to a different seed, or it derived a different account", "Authorise the same seed in the vault and check the account list; a phrase restores the same addresses on every Solana wallet"],
            ["Wallet asks for the seed again", "The app is not using Seed Vault; it is a software wallet in the same phone", "Open the wallet's wallet-management screen and add the Seed Vault seed instead of importing the phrase into app storage"],
            ["Signature request never appears", "Fingerprint changed or vault locked; the app lost its authorisation", "Unlock Seed Vault, re-approve the app, and re-enrol the fingerprint in the vault settings"],
            ["Seed option is greyed out", "All eight seed slots are used", "Remove an old seed only after you have its recovery phrase written down elsewhere"]
          ]
        }
      },
      {
        h: "Backing up a Seed Vault wallet correctly",
        p: [
          "A Seed Vault protects the key while the phone is working, not after it is lost. The recovery phrase shown during creation is still the only way to restore the wallet on a new device, so write it down once, check each word, and store it offline. Anyone who reads those words can move the funds from any wallet without touching your Seeker.",
          "If you restore an old seed onto a new Seeker, the addresses come back exactly as they were; the Seeker ID and Genesis Token from the old device do not automatically move to the new one. If you sold or wiped the phone, wipe the Seed Vault first in Settings so the old seed is removed from the secure module."
        ],
        ul: [
          "<b>Never type a seed into a website or a chat.</b> A real wallet or the Seed Vault never asks for the phrase to recover an account or claim an airdrop.",
          "<b>Keep the Seed Card offline.</b> A photo of the card is as good as the card to anyone who gets into your photo library.",
          "<b>Use the vault PIN.</b> Fingerprint unlock is convenient but a password on each seed keeps the seed closed if the phone is unlocked in someone else's hands."
        ],
        warn: "If a site or a person asks you to enter your Seed Vault phrase to unlock rewards, verify or migrate, it is a phishing attempt. The vault exists so that no site ever needs the words."
      }
    ],
    faq: [
      { q: "Where is the Seed Vault seed phrase stored?", a: "Inside the phone's Trusted Execution Environment, isolated from Android and from app storage. Wallet apps on the device request signatures from it after you authorise them, and they do not get the seed phrase itself." },
      { q: "Can I import my MetaMask or Phantom seed phrase into the Seed Vault?", a: "Yes, if it is a 12 or 24 word BIP-39 phrase from a Solana wallet. Add a Seed in Settings → Seed Vault and choose Import a seed phrase, then authorise the wallet app to use that seed. Ethereum-only wallets use a different derivation path, so check the addresses that appear." },
      { q: "Why does my imported seed show a different address than my old wallet?", a: "Solana wallets derive the account from the same phrase with the same path, so they normally match. If they differ, the wallet may be using a different account index or a passphrase; check the account list in the wallet before moving funds." },
      { q: "What happens to the Seed Vault if I reset the phone?", a: "A factory reset removes the vault and every seed in it. The only recovery is the written recovery phrase, which restores the same addresses on a new Seeker or any Solana wallet." }
    ],
    links: [
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why the same words can open a different account in another wallet, and the derivation path to check." },
      { h: "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", t: "A Solana keypair JSON is 64 bytes", d: "How the 32-byte seed and its public key end up appended in a keypair file." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What a signing device can and cannot show you before a transaction is approved." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "solana-phantom-mobile-inapp-browser-connect",
    group: "solana",
    date: "2026-12-20",
    tag: "Phantom · Mobile",
    question: "Why won't a dApp connect to my Phantom mobile wallet in the in-app browser?",
    shortQ: "A dApp opened in Safari or Chrome cannot see Phantom until it is opened inside Phantom's own in-app browser or handed over by a deep link, and the connect request then needs the site to use the Solana provider correctly",
    title: "Phantom Mobile In-App Browser Won't Connect dApp: Fix | AutoCat",
    desc: "On mobile Phantom is reached through its in-app browser or a deep link, not injected into Safari. A spinner that never opens a popup means the wrong browser, the wrong provider, or a stale session.",
    keywords: "phantom mobile connect not working, phantom in-app browser dapp, phantom mobile wallet connect popup, phantom deeplink connect, solana mobile dapp connect, phantom mobile safari, phantom connect onlyiftrusted",
    lede: "Phantom on a phone does not inject a Solana provider into Safari or Chrome the way the desktop extension does. A dApp has to be opened inside Phantom's in-app browser, or use a deep link that sends the request into Phantom and brings you back. When a connect button spins forever, the problem is almost always one of those two paths rather than the wallet itself.",
    short: [
      { b: "Use Phantom's own browser.", t: "From Phantom, open the site in the in-app browser (the compass or browser tab) so the page runs with the Solana provider injected; a Safari tab has no provider object to call." },
      { b: "Or come back through a deep link.", t: "A dApp that supports mobile builds a Phantom deep link or WalletConnect session; approve the connection in Phantom and the browser returns with the wallet address attached." },
      { b: "A stale session blocks the popup.", t: "If the site still shows 'connecting', disconnect the app under Phantom → Settings → Connected Apps, reload the page inside the in-app browser, and connect again." }
    ],
    blocks: [
      {
        h: "Which path the dApp is using",
        p: [
          "A desktop Solana dApp usually calls <code>window.solana.connect()</code> or <code>window.phantom.solana.connect()</code>, relying on the extension having injected that object. On mobile, the in-app browser makes a Phantom provider available in the same way. If the same URL is opened in Safari, <code>window.solana</code> is undefined, so a poorly built page throws a <code>Cannot read properties of undefined</code> error or simply keeps spinning.",
          "Mobile-first dApps instead use a universal link such as <code>https://phantom.app/ul/browse/&lt;encoded-url&gt;</code> or a WalletConnect pairing QR. Those hand the request to Phantom, let you approve it there, and return you to the browser. A site that mixes the two approaches — expecting an injected provider but never opening the in-app browser — is the usual cause of a missing connect popup."
        ],
        code: {
          lines: [
            "// on the dApp page, check which provider is really there",
            "const provider = window.phantom?.solana ?? window.solana;",
            "if (!provider || !provider.isPhantom) {",
            "  // mobile Safari/Chrome: open the page inside Phantom",
            "  window.location.href =",
            "    'https://phantom.app/ul/browse/' + encodeURIComponent(location.href);",
            "  return;",
            "}",
            "",
            "const { publicKey } = await provider.connect();",
            "// user approves inside Phantom; publicKey.toBase58() is the address",
            "",
            "// deep link form a mobile dApp can also use",
            "// https://phantom.app/ul/v1/connect?app_url=...&redirect_link=...",
            "// WalletConnect: phantom://wc?uri=<pairing-uri>"
          ]
        }
      },
      {
        h: "Symptoms and the fix",
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["'Cannot read properties of undefined (reading connect)'", "Page opened in Safari/Chrome with no injected provider", "Open the site inside Phantom's in-app browser"],
            ["Connect button spins, no popup", "Request was sent to the wrong origin or an old session is pending", "Disconnect the app in Phantom → Settings → Connected Apps, then reload"],
            ["'User rejected the request'", "The wallet dialog was dismissed or timed out", "Tap connect again and approve the Phantom prompt"],
            ["Popup opens Phantom then nothing happens", "Deep link's redirect_link is not the page that made the request or is blocked", "Use the dApp's own return link; allow universal links for phantom.app in iOS settings"],
            ["Connected on desktop, not on phone", "Desktop extension and mobile app are different device keys", "Connect the mobile wallet separately; the address may be different"]
          ]
        }
      },
      {
        h: "Making the connection survive a reload",
        p: [
          "Solana wallets allow <code>connect({ onlyIfTrusted: true })</code> so a trusted site can reconnect on a page load without a popup. The page should try that silently first, show the account if it resolves, and only call the interactive connect when it rejects. If the user switched wallets or revoked access, that silent call fails and the page must fall back to a visible connect button.",
          "After connecting, listen to <code>provider.on('disconnect', ...)</code> and <code>provider.on('accountChanged', ...)</code> so the page updates when the user switches accounts inside Phantom. A page that caches the first public key keeps signing with an account that is no longer selected, which shows up as 'wallet did not approve' or a signature from the wrong address."
        ],
        ul: [
          "<b>Open the exact URL.</b> The in-app browser needs the same origin the dApp expects; a link in a chat app sometimes opens in an in-app webview without the provider.",
          "<b>One wallet per tab.</b> Having the desktop extension and the mobile app connected to the same site is fine, but confirm which address the page is actually using.",
          "<b>Update Phantom.</b> The in-app browser provider and deep-link routes change between releases; an old app can miss the connect route."
        ]
      }
    ],
    faq: [
      { q: "Why can't I connect Phantom to a dApp in Safari on iPhone?", a: "Safari does not let Phantom inject a Solana provider into the page. The dApp must be opened inside Phantom's in-app browser or use a deep link or WalletConnect request that hands the connection to the app." },
      { q: "Is the address in Phantom's in-app browser the same as my Phantom extension?", a: "Only if you imported the same seed phrase. A wallet created on the phone is a separate key and has its own address, so a dApp will show a different account on mobile." },
      { q: "How do I disconnect a site from Phantom mobile?", a: "Open Phantom → Settings → Connected Apps (or the app's own disconnect button), remove the site, then reload it inside the in-app browser and connect again. That clears a pending or stale request." },
      { q: "Does WalletConnect work with Phantom mobile?", a: "Yes. A dApp that shows a WalletConnect QR code can be paired from Phantom's WalletConnect section; approving there connects the mobile wallet even when the page is open in Safari." }
    ],
    links: [
      { h: "/qa/solana-phantom-connect-popup-not-opening.html", t: "Phantom connect popup not opening", d: "The desktop-extension version of the same endless-spinner problem and what to check first." },
      { h: "/qa/solana-walletconnect-session-expired-qr.html", t: "WalletConnect session expired QR", d: "How WalletConnect pairing expires and how to start a new session on mobile." },
      { h: "/compare/phantom-vs-solflare-vs-backpack.html", t: "Phantom vs Solflare vs Backpack", d: "How the three Solana wallets differ on mobile browsers and hardware support." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "solana-solflare-burner-wallet-create",
    group: "solana",
    date: "2026-12-20",
    tag: "Solflare · Burner wallet",
    question: "How do I create and use a Solflare burner wallet, and why is it not showing up?",
    shortQ: "A Solflare burner wallet is an extra wallet created under your existing recovery phrase for connecting to sites you do not trust; it is funded with only what you are willing to lose and is created from Add wallet → Create new wallet → Burner wallet",
    title: "Solflare Burner Wallet: Create, Fund and Delete | AutoCat",
    desc: "A Solflare burner wallet isolates a risky mint, claim or dApp from your main funds. It shares your existing recovery phrase, sits beside your main wallet, and takes a few taps to create.",
    keywords: "solflare burner wallet, solflare create burner, solflare add wallet burner, solana burner wallet, solflare multiple wallets, solflare recovery phrase, solflare connected sites, solana dapp safety",
    lede: "Connecting a wallet to a dApp lets that dApp ask for transactions from whichever wallet you connected. A burner wallet is the cheap insurance: a separate key with a few dollars in it, used for a new token, an unaudited mint or an airdrop claim, then abandoned. Solflare builds one in a few taps and, by default, keeps it under the same recovery phrase as your main wallet.",
    short: [
      { b: "Create it from Add wallet.", t: "In Solflare open your profile photo or account switcher on the Portfolio page, choose Add wallet → Create new wallet → Burner wallet, pick the recovery phrase it belongs to, and confirm." },
      { b: "It only holds what you send it.", t: "The new wallet starts empty and has its own address. Send it only the SOL or tokens you are prepared to lose for that one risky interaction." },
      { b: "It sits beside your main wallet.", t: "A burner created under your main phrase is restored by the same 12 or 24 words; name it clearly so you never confuse its address with your savings wallet." }
    ],
    blocks: [
      {
        h: "Creating the burner in Solflare",
        p: [
          "The burner is a normal Solana account whose key is derived from your existing recovery phrase at a new account index, which is why one backup still restores it. Open the wallet manager, pick <b>Create new wallet</b>, choose the <b>Burner wallet</b> type, select the recovery phrase it should belong to, then give it a name such as 'Mint burner' or 'Test swaps' and confirm. It appears in the account switcher right away.",
          "If you want a burner that is completely independent — its own recovery phrase with its own backup — use <b>Import existing wallets → Recovery phrase</b> instead and treat that phrase as a second secret to protect. Most people do not need that: the burner is disposable, and keeping it under the main phrase means you cannot lose its address by forgetting a backup."
        ],
        code: {
          lines: [
            "Solflare (extension or mobile)",
            "  Portfolio → profile photo / account switcher",
            "    → Add wallet",
            "       → Create new wallet",
            "          → Burner wallet",
            "          → choose the recovery phrase it belongs to",
            "          → name it (max 24 characters, e.g. 'Mint burner')",
            "          → Create",
            "",
            "Then: switch to the burner before connecting to the site.",
            "Verify the address in the dApp matches the burner, not your main wallet."
          ]
        }
      },
      {
        h: "What a burner does and does not protect",
        table: {
          head: ["Risk", "Does a burner help?", "Why"],
          rows: [
            ["Malicious dApp asks to transfer everything in the connected wallet", "Yes", "Only the burner's balance is reachable; your main wallet was never connected"],
            ["Fake airdrop asks for a signature to claim", "Mostly", "The signature can still spend tokens approved in the burner, but not your main wallet"],
            ["Phishing site asks for your seed phrase", "No", "A burner seed is still a seed; never type words into a site, burner or not"],
            ["Token contract has a freeze authority", "Mostly", "The burner's token account can be frozen, but the rest of your wallet is untouched"],
            ["You forget which wallet you used", "No", "Name the burner and disconnect it from the site when you are done"]
          ]
        }
      },
      {
        h: "Funding, using and retiring it",
        p: [
          "Send the burner a small amount of SOL for fees and the token you are testing; on Solana a token account also needs a little SOL for rent, so do not send the exact amount of the swap. Connect the burner — not the main wallet — on the dApp's connect screen and check the address in the popup before you approve anything. A burner with $20 in it turns a drainer from a disaster into a bad afternoon.",
          "When you are finished, disconnect the site under Solflare's connected sites, move any leftover meaningful balance back to the main wallet, and leave the burner empty. Solflare also lets you remove the wallet from the list; removing it only hides the account because the phrase still derives it, so empty it first and never reuse a burner that has been exposed to a site you no longer trust."
        ],
        ul: [
          "<b>Check the connected address.</b> Some sites auto-connect the last wallet; the approval popup shows which address is signing.",
          "<b>Do not approve unlimited allowances</b> from the burner to a contract you do not know.",
          "<b>Keep the burner out of your main activity.</b> Its address should never receive a salary, staking rewards or long-term holdings."
        ]
      }
    ],
    faq: [
      { q: "Is a Solflare burner wallet a different recovery phrase?", a: "By default no — it is an extra account created from your existing recovery phrase, so the same words restore it and your main wallet. You can import a separate recovery phrase instead if you want a fully independent burner." },
      { q: "Can I delete a Solflare burner wallet?", a: "You can remove it from the wallet list, but the account still exists on Solana and your recovery phrase can derive it again. Send any remaining balance back first, then remove it and disconnect the sites it was linked to." },
      { q: "Where is the burner wallet in Solflare?", a: "Open the account switcher on the Portfolio tab (profile photo on desktop, wallet name on mobile); the burner sits beside your main wallet under the name you gave it." },
      { q: "Why does the dApp still show my main wallet after I switched?", a: "The site kept the earlier connection. Disconnect the dApp from Solflare's connected sites list, reload the page, and connect again while the burner is selected." }
    ],
    links: [
      { h: "/qa/solflare-extension-locked-not-signing.html", t: "Solflare extension locked, not signing", d: "What to check when Solflare stops showing the approval prompt at all." },
      { h: "/qa/solana-setauthority-drainer-signature-check.html", t: "SetAuthority drainer signature check", d: "How one signature can hand over a token account, and why burners limit the damage." },
      { h: "/compare/phantom-vs-solflare-vs-backpack.html", t: "Phantom vs Solflare vs Backpack", d: "Which wallet makes multiple accounts and burners easiest to manage." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "solana-backpack-mad-lads-staking",
    group: "solana",
    date: "2026-12-20",
    tag: "Backpack · Mad Lads",
    question: "Why can't I stake or unstake my Mad Lads in Backpack, or where are my staking rewards?",
    shortQ: "Mad Lads staking is an xNFT app that runs inside Backpack; the Mad Lad stays in your wallet while a soulbound coin balance accrues to that NFT, so it only appears in Backpack's xNFT inventory and unstaking must be done from the same NFT",
    title: "Backpack Mad Lads Staking: Rewards and Unstake Fix | AutoCat",
    desc: "Mad Lads are xNFTs: staking runs inside Backpack and rewards accrue as soulbound coins on the NFT. A missing Stake button or zero rewards comes from an old Backpack or the wrong wallet.",
    keywords: "mad lads staking backpack, mad lads unstake, mad lads rewards coins, backpack xNFT, mad lads soulbound inventory, backpack wallet mad lads stake missing, mad lads gold coins claim",
    lede: "Mad Lads were minted as xNFTs — NFTs that carry executable code — and the first app shipped inside them was staking. Instead of moving the NFT to a staking contract, the Mad Lad stays in your wallet and its staking state is tracked by the xNFT, which credits soulbound coins to that NFT's own inventory. Backpack is the wallet that runs those apps.",
    short: [
      { b: "Staking happens inside Backpack.", t: "Open Backpack, select the Mad Lad NFT and use its Stake action; the xNFT app runs in the wallet, so the NFT never leaves your account." },
      { b: "Rewards are soulbound to the NFT.", t: "The coins accrue in the Mad Lad's own inventory and cannot be transferred to another wallet; if you sell the Mad Lad, its staking state and inventory stay with the NFT." },
      { b: "Unstake from the same NFT.", t: "To stop accruing, open the same Mad Lad in Backpack and choose Unstake; the NFT is already in your wallet, so there is no withdrawal address or waiting period." }
    ],
    blocks: [
      {
        h: "How xNFT staking differs from a staking pool",
        p: [
          "On most Solana staking sites you send the NFT or tokens to a program account and later claim them back. An xNFT is a Solana account you already own whose metadata points to code; Backpack knows how to render that code and lets the app request transactions against the asset you hold. For Mad Lads the app reads the NFT and writes the staking flag and coin accrual into the asset's own state.",
          "Because of that, no transaction moves the Mad Lad to a third party. That is why a block explorer shows the NFT sitting in your wallet the whole time, why the rewards do not appear as an SPL token in your token list, and why you cannot claim them by connecting to a random website. Only Backpack (or another client that can run the xNFT) can show the staking screen and the inventory."
        ],
        code: {
          lines: [
            "Backpack  →  collectibles / xNFT tab",
            "  →  open the Mad Lad",
            "     ├─ Stake        (start the staking counter on this NFT)",
            "     ├─ Unstake      (stop accruing; NFT stays in the wallet)",
            "     └─ Inventory    (soulbound coins and badges of this NFT)",
            "",
            "The NFT never leaves your wallet address while staked.",
            "Rewards are not an SPL token in the normal token list;",
            "they live in the NFT's soulbound inventory and follow the NFT",
            "if it is transferred or sold."
          ]
        }
      },
      {
        h: "Why the Stake button or rewards are missing",
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["No Stake button on the Mad Lad", "Backpack is outdated or the NFT was opened in a plain collectibles grid", "Update Backpack to the latest version and open the Mad Lad from the xNFT view"],
            ["Wallet shows a different NFT", "You are viewing the wrong wallet or the Mad Lad was transferred", "Check the address in Backpack matches the NFT's owner, and pick the right account"],
            ["Rewards show as 0", "Staking was never started for this NFT, or you are looking at the wallet token list", "Open the NFT's own inventory; the staking counter starts only after the Stake transaction confirms"],
            ["Unstake does nothing", "A previous transaction is still pending, or the app is stale", "Check the wallet's recent transactions, refresh Backpack, and approve the Unstake again"],
            ["Rewards disappeared after a sale", "They are soulbound and moved with the NFT", "The new owner holds the inventory; the coins were never a separate transferable token"]
          ]
        }
      },
      {
        h: "Checking the state on chain",
        p: [
          "Because the Mad Lad is an NFT program account, you can see it without Backpack: look up the mint on a Solana explorer and confirm the token account is still in your wallet. The staking state and the soulbound inventory are read by the xNFT metadata program and do not show up in the standard SPL token list. If you see the NFT in your wallet but Backpack refuses the app, the problem is the wallet client, not the NFT.",
          "Never hand your seed phrase to a 'Mad Lads reward claim' site. Real rewards are visible only inside the NFT's inventory in Backpack; there is no external claim page, and a site that asks you to connect and approve a transaction to 'unlock coins' is the standard drainer pattern."
        ],
        ul: [
          "<b>Name the accounts in Backpack.</b> If you hold several wallets, label the one with the Mad Lads so you open the right xNFT view.",
          "<b>Check updates first.</b> xNFT apps need a current Backpack build; an old release may hide the action until the NFT metadata schema changes are supported.",
          "<b>Do not transfer while staked</b> if you are unsure: the staking state and inventory travel with the NFT to whoever receives it."
        ]
      }
    ],
    faq: [
      { q: "Do I have to move my Mad Lad out of my wallet to stake it?", a: "No. Mad Lads are xNFTs and the staking app runs inside Backpack against the NFT you already hold. The NFT stays in your wallet address while the staking counter and soulbound coins accrue to it." },
      { q: "Are Mad Lads staking rewards transferable?", a: "No. The coins are soulbound to the Mad Lad and appear only in that NFT's inventory. They cannot be sent to another wallet, and if the NFT changes hands its inventory goes with it." },
      { q: "Why is my Mad Lad not showing the Stake button in Backpack?", a: "Update Backpack to the latest release and open the Mad Lad from the xNFT or collectibles view rather than a plain list. Also confirm the Backpack account you selected is the one that actually owns the NFT." },
      { q: "Is there a website to claim Mad Lads staking rewards?", a: "No. The rewards live in the NFT's soulbound inventory inside Backpack. Any external site asking you to connect a wallet and approve a transaction to unlock or claim them is not part of the official app." }
    ],
    links: [
      { h: "/qa/solana-backpack-xft-session-error.html", t: "Backpack xNFT session error", d: "Why the xNFT view fails to load inside Backpack and how the session is restored." },
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Compressed NFT not showing", d: "Why some Solana NFTs never appear in a wallet's ordinary collectibles view." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority", d: "Who can change an NFT's metadata and why the xNFT pointer must stay intact." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "solana-meteora-dlmm-bin-out-of-range",
    group: "solana",
    date: "2026-12-20",
    tag: "Meteora · DLMM",
    question: "Why does my Meteora DLMM position show out of range or fail with InvalidPosition when I add liquidity?",
    shortQ: "A DLMM position only earns when the pool's active bin sits inside its lower and upper bin range; out of range means the price walked past your bins, and InvalidPosition means you are adding to bins outside the position's own range",
    title: "Meteora DLMM Out of Range and InvalidPosition Errors | AutoCat",
    desc: "Meteora DLMM spreads liquidity across bins. When the active bin leaves your range the position stops earning fees, and touching bins outside the position returns InvalidPosition (6008).",
    keywords: "meteora dlmm out of range, meteora dlmm invalid position, dlmm bin range, meteora active bin, meteora dlmm rebalance, dlmm bin id, meteora invalid bin id 6001, solana dlmm position",
    lede: "Meteora's DLMM does not use a continuous curve. It puts liquidity into discrete price bins, one bin step apart, and only the pool's active bin fills swaps. A position is liquidity across a range of bins, so its whole outcome depends on whether the active bin is inside that range and whether the transaction touches bins the position actually owns.",
    short: [
      { b: "Out of range means no fees.", t: "If the active bin moves below your lower bin or above your upper bin, your liquidity sits in one token and earns no swap fees until the price comes back or you rebalance." },
      { b: "InvalidPosition is a range mismatch.", t: "Adding to or removing from a position with bins outside its own lower and upper bin ids returns InvalidPosition (6008); the transaction must use the position's actual range." },
      { b: "Rebalance moves the range.", t: "Closing and reopening around the active bin, or resizing the position, brings the bins back in range; doing it in one rebalance transaction saves a step." }
    ],
    blocks: [
      {
        h: "Reading a DLMM position's range",
        p: [
          "Every DLMM pool has an <code>activeId</code> (the active bin) and a bin step in basis points. A position records <code>lowerBinId</code> and <code>upperBinId</code>, and both ends are inclusive: the position earns while <code>lowerBinId ≤ activeId ≤ upperBinId</code>. Bin price is <code>(1 + binStep / 10000)<sup>i</sup></code>, so a wider range gives up fee density in exchange for staying in range longer.",
          "The <code>InvalidPosition</code> error comes from the program's position check: an instruction supplied a bin range that does not match the position account's stored lower and upper bin ids, or asked to remove liquidity outside the bins the position owns. An SDK error with code 6008 is the same thing — Anchor custom error 0x1778 is 6008."
        ],
        code: {
          lines: [
            "import DLMM from '@meteora-ag/dlmm';",
            "",
            "const pool = await DLMM.create(connection, poolAddress);",
            "const { activeBin, userPositions } =",
            "  await pool.getPositionsByUserAndLbPair(owner);",
            "",
            "for (const p of userPositions) {",
            "  const lo = p.positionData.lowerBinId;",
            "  const hi = p.positionData.upperBinId;",
            "  const inRange = activeBin.binId >= lo && activeBin.binId <= hi;",
            "  // inclusive on both ends: the edge bins still earn",
            "  console.log({ lo, hi, active: activeBin.binId, inRange });",
            "}",
            "",
            "// a position can only be changed across its own [lo, hi]",
            "// range; passing other bins throws InvalidPosition (6008)"
          ]
        }
      },
      {
        h: "What happens while the active bin is outside",
        table: {
          head: ["Active bin position", "What the position holds", "Fees", "What to do"],
          rows: [
            ["Below the range", "100% token Y (usually the quote token)", "None", "Wait for price to return, or rebalance around the active bin"],
            ["Inside the range", "A mix of both tokens across the bins", "Earns on every swap through your bins", "Leave it; widen the range if the price keeps drifting"],
            ["Above the range", "100% token X (usually the base token)", "None", "Rebalance, or hold if you wanted the token anyway"],
            ["At the upper or lower edge bin", "At the boundary", "Earns only while the active bin stays at that edge", "Edge bins are inclusive but volatile; consider adding bins"]
          ]
        }
      },
      {
        h: "Fixing InvalidPosition and resizing",
        p: [
          "If a transaction throws <code>InvalidPosition</code> when adding liquidity, re-read the position from chain and use the ranges returned by <code>getPositionsByUserAndLbPair</code> instead of the range you originally picked. A position's range does not change when the price moves; only the <code>rebalancePosition</code> or length-change instructions alter it, and the number of bins a position may cover is capped (70 bins by default, up to 1,400 for a dynamic position), so a request for a wider range can also fail.",
          "A rebalance closes the existing position's liquidity and opens the same liquidity at a new range around the active bin in one transaction. The alternative is to remove liquidity (with <code>shouldClaimAndClose</code> to also claim fees and close the position) and add a fresh position with the range you want. Claiming and closing first is the cleanest way to recover rent and fees before reopening."
        ],
        ul: [
          "<b>Use the pool's active bin as the centre.</b> A range centred near it has the best chance of earning right away.",
          "<b>Wide range, lower fee density.</b> Fewer tokens per bin means less fee per swap, but fewer rebalances.",
          "<b>Check the transaction's bin arrays.</b> BinArrayNotFound (6009) or an out-of-bound bin id (6038) means the instruction was built against a stale pool state."
        ]
      }
    ],
    faq: [
      { q: "What does 'out of range' mean on Meteora DLMM?", a: "The pool's active bin is outside the position's lower and upper bin ids. The liquidity is still there, but it has been converted to one token and earns no swap fees until the active bin comes back into the range or you rebalance." },
      { q: "Why do I get InvalidPosition when adding liquidity to Meteora?", a: "The transaction touched bins outside the position's stored lower and upper bin ids, or the position account does not match the pool. Re-read the position and pass its actual range, or rebalance the position to the new range first." },
      { q: "Does an out-of-range position lose money?", a: "It does not lose tokens directly, but it holds the token that fell in price (above the range) or the one that rose (below it), and it misses the fees it would have earned. That difference versus holding is the real cost." },
      { q: "How do I move a DLMM position back into range?", a: "Use the rebalance action, which withdraws the liquidity and re-adds it around the active bin in one transaction, or remove liquidity with claim-and-close and open a new position with a range around the current active bin." }
    ],
    links: [
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM, defined", d: "Bins, bin step and dynamic fees in plain language with what to check before adding liquidity." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity, defined", d: "How bin and tick ranges concentrate liquidity and why positions go out of range." },
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "Raydium CLMM out of range", d: "The tick-based version of the same out-of-range problem on Raydium." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "solana-meteora-dynamic-vault-withdraw",
    group: "solana",
    date: "2026-12-20",
    tag: "Meteora · Dynamic Vault",
    question: "Why does my Meteora Dynamic Vault withdrawal fail with ExceededSlippage or return less than expected?",
    shortQ: "A Dynamic Vault pays out of its unlocked balance and burns LP units for underlying tokens, so a withdrawal fails with ExceededSlippage (6001) when the output falls under your minimum or when locked profit has not finished unlocking",
    title: "Meteora Dynamic Vault Withdraw Fails: ExceededSlippage Fix | AutoCat",
    desc: "A Meteora Dynamic Vault withdrawal burns LP units for the unlocked underlying. ExceededSlippage (6001), locked profit still unlocking and passing tokens instead of LP units are the usual causes.",
    keywords: "meteora dynamic vault withdraw failed, vault error 6001, exceeded slippage meteora, meteora vault locked profit, meteora vault withdraw directly from strategy, invalid lp owner 6022, vault sdk withdraw",
    lede: "Meteora's Dynamic Vault holds a lending token such as SOL or USDC, puts it to work across lending strategies, and gives you an LP token that tracks your share. Withdrawing is not a 1:1 refund: the vault burns your LP units and pays out the current unlocked value of the vault, which is why the amount moves and why a slippage limit or a locked-profit schedule can make the transaction revert.",
    short: [
      { b: "The argument is LP units, not tokens.", t: "The withdraw instruction burns an unmint amount of vault LP tokens; the SDK calls the parameter baseTokenAmount, but the program treats it as LP units to burn." },
      { b: "Profit unlocks gradually.", t: "New yield is held in a locked-profit tracker and released over time; only the unlocked amount is withdrawable, so an immediate withdrawal can be less than the vault's total value per share." },
      { b: "Set a realistic minimum out.", t: "ExceededSlippage (6001) means the computed output was below your min_out_amount; refresh the vault state and quote before signing instead of retrying the same transaction." }
    ],
    blocks: [
      {
        h: "How the payout is calculated",
        p: [
          "A Dynamic Vault keeps a token vault reserve and one or more strategy accounts that lend into protocols. <code>total_amount</code> is the reserve plus strategy liquidity, and a locked-profit tracker holds part of recent gains back so a deposit cannot capture yield it did not earn. <code>getWithdrawableAmount()</code> returns the currently unlocked amount; your share of that is <code>unmint_amount / lp_supply</code>, with the LP supply read from <code>total_lp_supply</code> on v1 vaults.",
          "If the reserve cannot cover the withdrawal, the program pulls from strategies in order, or you call <code>withdraw_directly_from_strategy</code> with the strategy account so it takes liquidity from that strategy first. The withdrawal does not check whether the vault is enabled — a disabled vault can still be exited — so an error is almost always the slippage check or an account mismatch."
        ],
        code: {
          lines: [
            "// @meteora-ag/vault-sdk v2.4.0 (matches vault program 0.9.5)",
            "const vault = await VaultImpl.create(connection, tokenMint);",
            "await vault.refreshVaultState();",
            "const withdrawable = await vault.getWithdrawableAmount();",
            "",
            "// 1) the parameter is LP units to burn, not underlying tokens",
            "const userLp = await vault.getUserBalance(owner);",
            "const tx = await vault.withdraw(owner, userLp);  // burn all LP",
            "// for a partial exit convert the underlying you want to LP first",
            "",
            "// 2) if the vault's error is 6001 (0x1771) ExceededSlippage,",
            "//    refresh state and quote again before building the tx",
            "// 6007 ZeroLiquidity, 6022 InvalidLpOwner = wrong LP account"
          ]
        }
      },
      {
        h: "Dynamic Vault errors you can meet on withdraw",
        table: {
          head: ["Code", "Name", "What it means on a withdrawal"],
          rows: [
            ["6001", "ExceededSlippage", "Output below min_out_amount: refresh vault state, LP supply and unlocked amount, then re-quote"],
            ["6004", "MathOverflow", "Checked math failed during LP accounting; usually a stale or malformed amount input"],
            ["6007", "ZeroLiquidity", "Computed LP burn or output was zero — amount too small or wrong units"],
            ["6010", "InvalidUnmintAmount", "A direct strategy withdrawal asked for more LP than the strategy liquidity covers"],
            ["6019", "HaveMoneyInLending", "Admin cannot remove a strategy that still has funds lent out; not a user withdrawal error"],
            ["6022", "InvalidLpOwner", "The user_lp token account is not owned by the withdrawing wallet"]
          ]
        }
      },
      {
        h: "Why the number is less than the dashboard shows",
        p: [
          "The vault's dashboard value per LP includes locked profit that has not been released. Withdrawing immediately after a big yield event pays out the unlocked portion; the rest unlocks progressively according to the locked-profit degradation setting. That is a timing difference, not a fee, and it settles over time for anyone who leaves the LP in place.",
          "The other difference is where the liquidity sits. If the reserve is low and a lending strategy is fully utilised, the withdrawal has to unwind from the strategy, and the strategy may return slightly less than its booked value (a small loss). The vault reports that as a loss event and can adjust the amount; if a loss exceeds your tolerance, the transaction reverts instead of silently paying out less."
        ],
        ul: [
          "<b>Simulate before signing.</b> A simulation against fresh vault state shows the exact output the transaction will produce.",
          "<b>Check the LP token account.</b> The owner of user_lp must equal the signer; an ATA derived from another wallet gives InvalidLpOwner.",
          "<b>Do not re-send the same quote</b> after a 6001 error: the vault state moved, so the old min_out_amount is stale."
        ]
      }
    ],
    faq: [
      { q: "Why does my Meteora Dynamic Vault withdrawal say ExceededSlippage (6001)?", a: "The amount the vault computed for your LP units came out below your minimum out. Refresh the vault state, supply and unlocked amount to get a fresh quote, and sign with a realistic min_out_amount." },
      { q: "Why is the withdrawn amount lower than the vault's displayed value?", a: "Part of the vault's recent profit sits in a locked-profit tracker and unlocks over time. A withdrawal pays only the currently unlocked share, so an immediate exit after a yield event can be below the full value per share." },
      { q: "What is the withdraw argument in the Meteora Vault SDK?", a: "It is the number of vault LP units to burn, even though the SDK parameter is called baseTokenAmount. Pass your LP balance for a full exit or convert the desired underlying amount to LP units for a partial one." },
      { q: "Can I withdraw from a disabled Meteora vault?", a: "Yes. The withdraw instruction does not check the vault's enabled flag, so a disabled vault still allows exits through the reserve or through withdraw_directly_from_strategy." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What a vault's TVL counts and what it leaves out about locked profit." },
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth, defined", d: "Why a vault with funds lent out cannot pay every withdrawal instantly." },
      { h: "/qa/solana-kamino-vault-withdraw-paused.html", t: "Kamino vault withdraw paused", d: "The same liquidity-shortfall problem on a lending vault that pauses withdrawals." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "solana-phoenix-clob-limit-order-cancel",
    group: "solana",
    date: "2026-12-20",
    tag: "Phoenix · CLOB",
    question: "How do I cancel a limit order on Phoenix, and why does my cancel transaction fail?",
    shortQ: "Phoenix keeps every limit order as a resting order on its on-chain central limit order book; cancelling needs the market's authority to sign a cancel instruction for that exact order, and an order that already filled cannot be cancelled",
    title: "Phoenix CLOB Limit Order Cancel Fails: Why and How | AutoCat",
    desc: "Phoenix is a fully on-chain CLOB: a limit order rests until it fills or is cancelled. A cancel fails when the order already filled, the signer is not its authority, or the market or side is wrong.",
    keywords: "phoenix solana cancel order, phoenix clob limit order cancel, phoenix dex cancel failed, solana clob order book, phoenix market order, phoenix client cancelorder, solana limit order stuck, phoenix order id",
    lede: "Phoenix is a central limit order book written as a Solana program. Unlike an AMM, an order does not swap immediately unless it crosses the spread: it is written into the market's book and waits. That makes cancellation a real on-chain instruction against the book, and it can fail for reasons that have nothing to do with the network.",
    short: [
      { b: "Cancel targets one order.", t: "The cancel instruction names the market, the order's price and sequence (its order id) and the trader's authority; it removes that resting order from the book and frees the locked funds." },
      { b: "A filled order cannot be cancelled.", t: "If the order filled or was already cancelled, the cancel returns an error because the order is no longer on the book; check the book and your open-order list first." },
      { b: "The authority must sign.", t: "The wallet that placed the order — or its delegated authority — has to sign the cancel; a different wallet, even one funded from the same place, gets an authority error." }
    ],
    blocks: [
      {
        h: "How a Phoenix limit order lives on the book",
        p: [
          "Phoenix stores bids and asks as red-black trees in the market account. A limit order that does not cross is inserted with a sequence number, and its funds stay locked in the trader's market account until it fills or is cancelled. The order id combines the price and sequence so it can be looked up in the book; cancelling means sending <code>cancelOrder</code> with that order id for the right side and market.",
          "Because the book is on-chain, cancelling is subject to the same economics as any Solana transaction: it needs a recent blockhash, a signature from the authority and enough fee to land. A cancel that is built with a stale blockhash, the wrong market account or the wrong side never reaches the book."
        ],
        code: {
          lines: [
            "// Phoenix SDK (TypeScript), cancel one resting order",
            "await client.cancelOrder({",
            "  marketAddress: market,       // the market the order rests on",
            "  traderAuthority: owner,      // must be the authority that placed it",
            "  side: 'bid',                 // the side the order was placed on",
            "  price: orderPrice,           // integer price in ticks",
            "  orderSequenceNumber: seq,",
            "});",
            "",
            "// or cancel everything this authority has open on a market",
            "await client.cancelAllMarketOrders({ marketAddress: market, traderAuthority: owner });",
            "",
            "// if the order is gone: it filled, was cancelled, or the id is wrong",
            "const book = await client.getMarketOrderBook({ marketAddress: market });"
          ]
        }
      },
      {
        h: "Why a cancel transaction fails",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Error: order not found / invalid order id", "Order filled, was already cancelled, or sequence/price is wrong", "Read the open orders from the book instead of reusing a saved order id"],
            ["Authority error", "Cancelling wallet did not place the order", "Switch to the wallet that placed it or its delegated authority"],
            ["Cancel lands but order still shows", "Transaction confirmed on a stale blockhash or UI cached the book", "Reload the market; check the signature on an explorer"],
            ["Cancel never confirms", "Fee too low for current congestion or blockhash expired", "Re-sign with a fresh blockhash and a priority fee"],
            ["Funds still locked after cancel", "Cancel removes the order; settlement of the freed balance may need a separate step", "Check the market account's balance and withdraw what is available"]
          ]
        }
      },
      {
        h: "Cancel and withdraw are separate ideas",
        p: [
          "Cancelling an order only removes it from the book and releases the funds from being committed to that order; it does not send them to your wallet. The funds sit in the trader's market account balance. To get them out you withdraw from the market account after the cancel is confirmed (and after any unsettled fills have been reflected).",
          "If the order is still resting because you want to keep the exposure, you can also update the order's size or price through the Phoenix client, which cancels and re-places in one transaction. On a busy market a small limit order that is far from the price can sit for a long time; a marketable order crosses the spread and fills at the best available resting prices immediately."
        ],
        ul: [
          "<b>Keep the order id.</b> Price and sequence are what identify the order; a screenshot of the order book is not enough after the book has changed.",
          "<b>Watch the fee.</b> A cancel is a normal transaction and competes for block space like any other.",
          "<b>One market at a time.</b> Cancel on the market where the order rests; the same price on another market is a different order."
        ]
      }
    ],
    faq: [
      { q: "Why can't I cancel my Phoenix limit order?", a: "The order may already have filled or been cancelled, or the wallet trying to cancel is not the authority that placed it. Check the open orders on the book and sign with the original wallet." },
      { q: "Does cancelling a Phoenix order return my funds to my wallet?", a: "No. Cancelling removes the order from the book and releases the funds into your trader market-account balance; a separate withdraw takes them back to your wallet." },
      { q: "What is a Phoenix order id?", a: "It is the market, the side, the price in ticks and the order's sequence number, which together identify one resting order on the on-chain book. A cancel has to name exactly that order." },
      { q: "Do all Phoenix orders rest on the book?", a: "Only limit orders that do not cross the spread. A marketable limit order crosses and fills against resting orders immediately, like a market order with a price limit." }
    ],
    links: [
      { h: "/glossary/order-book-dex.html", t: "Order-book DEX, defined", d: "How an on-chain CLOB holds resting orders and differs from a liquidity pool." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "When an order rests on the book and when it fills immediately." },
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth, defined", d: "What the resting orders near the mid price say about how a market order will fill." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "solana-zeta-markets-margin-settlement",
    group: "solana",
    date: "2026-12-20",
    tag: "Zeta · Margin",
    question: "How does a Zeta Markets margin account settle, and why was my position liquidated or my margin locked?",
    shortQ: "Zeta marks every position in a cross-margined USDC account at its oracle price, liquidates when the account fails its maintenance margin check, and settles expired options in cash at the expiry oracle",
    title: "Zeta Markets Margin Settlement and Liquidation | AutoCat",
    desc: "Zeta Markets runs options and perps in one cross-margin USDC account. Margin is checked at the oracle mark, options settle in cash at expiry, and a shortfall below maintenance margin is liquidatable.",
    keywords: "zeta markets liquidation, zeta margin account, zeta options settlement, zeta perp margin, zeta markets cross margin, zeta settlement price, zeta liquidator, zeta margin locked",
    lede: "Zeta Markets is a Solana derivatives exchange whose margin account is a single USDC-collateralised portfolio. Options, perps and spot positions are marked together against the protocol's oracle, so a loss in one can be covered by collateral in another — and a loss that eats through maintenance margin opens the whole account to liquidation.",
    short: [
      { b: "One USDC margin account.", t: "Collateral, positions and orders sit in a margin account that is margined at the portfolio level, so unrealised profit in one position offsets a loss in another." },
      { b: "Options settle in cash at expiry.", t: "At expiry Zeta reads the underlying price from its oracle, values the option against the strike, and credits or debits the net result to the margin account in USDC; there is no physical delivery." },
      { b: "Liquidation is permissionless.", t: "When the account falls below maintenance margin, a liquidator can cancel open orders and close the positions at Zeta's mark price, taking a share of the maintenance margin as a reward." }
    ],
    blocks: [
      {
        h: "The margin check Zeta runs",
        p: [
          "Zeta's margin check asks whether the account balance plus unrealised profit, minus initial margin, plus the worse of zero and instantaneous execution PnL, stays above zero. Every position and order contributes to initial margin through the portfolio margin model, so a large option short or perp position reserves more collateral than its notional alone suggests.",
          "When that check fails, liquidation starts in two steps: a liquidator can cancel every open order on the account (the user cannot send new orders while that is happening), and if the account is still under maintenance margin after the cancels, the liquidator sends a liquidation instruction for a chosen market and size. The liquidator trades against the account at the mark price and earns a fixed share of the maintenance margin; the rest goes to the insurance fund."
        ],
        code: {
          lines: [
            "// simplified Zeta margin health read (docs formula)",
            "// margin check passes while:",
            "//   AB + UP - IM + min(0, IPnL) > 0",
            "// AB   = account balance (USDC)",
            "// UP   = unrealised PnL of open positions at the mark",
            "// IM   = initial margin required by the portfolio",
            "// IPnL = instantaneous PnL if an order executed now",
            "",
            "// shortfall vs maintenance margin => liquidatable",
            "// liquidator reward: 65% of maintenance margin",
            "//   30% to the liquidator, 35% to the insurance fund",
            "",
            "// expiry: each option is settled in cash at the oracle price",
            "// call payoff = max(0, settlement - strike) * size",
            "// put  payoff = max(0, strike - settlement) * size"
          ]
        }
      },
      {
        h: "Why margin looks locked or a withdrawal is refused",
        table: {
          head: ["What you see", "Why", "What to do"],
          rows: [
            ["Withdrawable USDC is less than balance", "Initial margin and open-order margin are reserved against positions", "Close or reduce positions or cancel orders to free margin"],
            ["'Insufficient margin' on a new order", "The order would push the portfolio below its initial margin", "Add USDC or size the order smaller"],
            ["Position closed at a price you did not choose", "Liquidation at Zeta's mark price after failing maintenance margin", "Keep a buffer above maintenance margin; use a stop before the edge"],
            ["Option disappeared at expiry with a small PnL", "It was cash-settled against the expiry oracle", "Read the settlement transaction in the margin account history"],
            ["Deposit not credited", "Deposit went to a different margin account or the transaction failed", "Check the margin account address and the signature on an explorer"]
          ]
        }
      },
      {
        h: "Settlement at expiry and the oracle",
        p: [
          "Zeta prices and marks positions from an oracle feed rather than from the last trade on its own book. At an option's expiry, the protocol takes the oracle price at the expiry time and computes the option's cash value; in-the-money calls and puts credit the account, out-of-the-money options expire worthless, and short positions are debited by the other side of the same calculation. Because it is cash-settled, there is no delivery of SOL or BTC and no exercise transaction for the holder to send.",
          "If the settlement looks wrong, compare the expiry price with the oracle's price at that slot rather than with a chart from a different venue. A wick on a single spot exchange does not set Zeta's settlement price. If you held a position through expiry, the settlement shows up as a transaction in the margin account history and changes the account balance on which margin is checked."
        ],
        ul: [
          "<b>Watch the mark, not the last trade.</b> A thin book print is not the price the margin engine uses.",
          "<b>Leave a buffer.</b> Maintenance margin is the cliff; liquidation usually happens before you expect it once the mark moves.",
          "<b>Withdraw after positions close.</b> Margin reserved for open positions is not available even if the USDC is in the account."
        ]
      }
    ],
    faq: [
      { q: "How does Zeta Markets decide to liquidate a margin account?", a: "When the account fails the margin check — account balance plus unrealised profit minus initial margin, with the worse of zero or instantaneous execution PnL — and cannot meet maintenance margin, a liquidator can cancel open orders and close positions at Zeta's mark price." },
      { q: "How are Zeta options settled at expiry?", a: "In cash in USDC. Zeta reads the underlying price from its oracle at expiry, values the option against its strike, and credits or debits the net result to the margin account; there is no physical delivery or exercise step for the holder." },
      { q: "Why can't I withdraw all my USDC from Zeta?", a: "Part of the balance is reserved as margin for open positions and orders. Reduce or close positions and cancel open orders to release the margin, then withdraw what is free." },
      { q: "Who gets the liquidated collateral on Zeta?", a: "The liquidator earns a fixed share of the maintenance margin as a reward (about 30% in the published model), the insurance fund takes the rest, and the account keeps whatever is left above what the liquidation consumed." }
    ],
    links: [
      { h: "/glossary/stop-loss.html", t: "Stop-loss, defined", d: "Why a stop is a plan and how it behaves near a liquidation price." },
      { h: "/qa/solana-drift-perp-margin-liquidation.html", t: "Drift perp margin liquidation", d: "How another Solana derivatives venue computes free collateral and liquidation." },
      { h: "/qa/solana-jupiter-perps-liquidation-price.html", t: "Jupiter Perps liquidation price", d: "Working out a liquidation price from collateral, fees and position size." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "solana-parcl-lp-30-day-lock",
    group: "solana",
    date: "2026-12-20",
    tag: "Parcl · Liquidity",
    question: "Why can't I withdraw my Parcl LP position before 30 days, and why is my USDC still pending?",
    shortQ: "Parcl liquidity providers commit USDC to the exchange's liquidity pool under a minimum 30-day lock-up, and after that every collateral withdrawal still passes a 24-hour settlement delay",
    title: "Parcl LP 30-Day Lock and 24-Hour Withdrawal Delay | AutoCat",
    desc: "Parcl v3 LP deposits are locked for a minimum of 30 days, and LP and margin withdrawals then face a 24-hour settlement delay. Pending USDC cannot open new positions until the delay clears.",
    keywords: "parcl lp lock 30 days, parcl withdraw usdc pending, parcl liquidity provider lockup, parcl 24 hour settlement delay, parcl lp withdrawal, parcl v3 liquidity pool, parcl usdc stuck",
    lede: "Parcl's trading exchange is backed by a liquidity pool that liquidity providers fund with USDC. That pool is also the counterparty that absorbs net trader profit and loss, so Parcl puts a minimum lock on LP deposits and a settlement delay on collateral withdrawals to keep the pool from being drained by a fast exit.",
    short: [
      { b: "The LP lock is at least 30 days.", t: "Once USDC is deposited into the liquidity pool it cannot be withdrawn during a minimum 30-day lock-up period, counted from the deposit." },
      { b: "Withdrawals settle after 24 hours.", t: "After the lock, LP withdrawals and margin-account collateral withdrawals enter a 24-hour settlement delay before the USDC can leave the exchange." },
      { b: "Pending USDC is not usable.", t: "USDC that is pending transfer during that settlement window cannot be used to open new trades or LP positions until the delay has cleared." }
    ],
    blocks: [
      {
        h: "The two clocks on a Parcl withdrawal",
        p: [
          "Parcl v3 separates the <b>lock-up</b> from the <b>settlement delay</b>. The lock-up is a minimum 30 days from the moment funds enter the liquidity pool; it prevents a depositor from parking USDC for a single trade and leaving. The settlement delay is a 24-hour window applied to collateral withdrawals from the exchange, including LP withdrawals and margin account withdrawals, as a security feature.",
          "Both clocks have to pass. A request made on day 29 is not a withdrawal yet; a request made on day 31 starts the 24-hour settlement timer. That is why the balance can show as deposited and still be unavailable, and why the pending amount is marked separately from withdrawable USDC."
        ],
        code: {
          lines: [
            "LP deposit  ->  lock-up: minimum 30 days",
            "                  |",
            "                  v  (day 30+)",
            "withdraw request  ->  settlement delay: 24 hours",
            "                         |",
            "                         v",
            "                   USDC available to send",
            "",
            "while pending:",
            "  - cannot open new trading or LP positions with the pending USDC",
            "  - shows as pending/pending transfer, not as free collateral",
            "",
            "margin account collateral withdrawals follow the same 24h delay"
          ]
        }
      },
      {
        h: "Why a withdrawal is rejected or stuck",
        table: {
          head: ["What you see", "Cause", "What to do"],
          rows: [
            ["Withdraw button disabled on LP", "The 30-day minimum lock has not elapsed", "Wait for the lock to expire; check the position's deposit date"],
            ["USDC shows pending after request", "The 24-hour settlement delay is running", "Wait for the window to close; pending funds cannot trade"],
            ["Balance reduced but no USDC", "The withdrawal is in settlement or the destination transaction has not been confirmed", "Check the transaction on Solana, then the Parcl activity page"],
            ["Cannot use pending USDC for a new LP", "Pending transfer is excluded from new positions until settlement clears", "Wait for settlement or deposit fresh USDC"],
            ["Deposit lost", "USDC sent on the wrong network or to the wrong program account", "Parcl runs on Solana; use the deposit flow's address, not a generic transfer"]
          ]
        }
      },
      {
        h: "Planning around the lock",
        p: [
          "Because the lock is measured from each deposit, the way to keep liquidity available is to think about when you will need the USDC, not only the yield. A deposit you might need in three weeks is not liquid on Parcl. Splitting deposits across different dates staggers the lock expiry, at the cost of more transactions and a smaller position per deposit for any points or rewards.",
          "LP returns on Parcl come from trading fees and are shared against net trader PnL: the pool takes the other side of trader profits and losses, so an LP can earn fees in a quiet month and lose principal in a trending one. The 30-day lock means you cannot exit in the middle of a bad run; size the deposit accordingly."
        ],
        ul: [
          "<b>Note the deposit date.</b> The lock runs from the deposit, not from the first trade or the reward claim.",
          "<b>Expect the extra day.</b> The 24-hour settlement delay applies after the lock, so plan for at least 31 days.",
          "<b>Check the network.</b> Parcl USDC deposits are on Solana; an Ethereum or Arbitrum transfer does not arrive."
        ]
      }
    ],
    faq: [
      { q: "What is the Parcl LP lock-up period?", a: "A minimum of 30 days from the deposit into the Parcl v3 liquidity pool. Funds deposited as a liquidity provider cannot be withdrawn until that lock has elapsed." },
      { q: "Why is my Parcl USDC still pending after I withdraw?", a: "Collateral withdrawals from Parcl, including LP and margin account withdrawals, pass a 24-hour settlement delay before they can leave the exchange. Pending USDC also cannot be used to open new positions." },
      { q: "Can I trade with USDC that is pending settlement on Parcl?", a: "No. USDC pending transfer during the 24-hour settlement window is excluded from new trading and LP positions until the delay has cleared." },
      { q: "Does the 30-day lock reset if I add more USDC?", a: "The lock applies to each deposit from when it is made, so new USDC added later has its own 30-day period even if an earlier deposit has already unlocked." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What the TVL of a liquidity pool measures and what it hides about exits." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool, defined", d: "How a pool that takes the other side of trader PnL differs from an AMM pool." },
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss, defined", d: "The loss a liquidity provider takes when the pool's inventory moves against them." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "solana-tensor-cnft-compressed-transfer",
    group: "solana",
    date: "2026-12-20",
    tag: "Tensor · Compressed NFT",
    question: "Why does my Tensor compressed NFT (cNFT) transfer fail, and why doesn't it show in my wallet?",
    shortQ: "A compressed NFT is a leaf in a Merkle tree, not a token account, so a transfer needs a fresh Merkle proof, the current tree root and the Bubblegum program; a stale proof from a cached page fails and most wallets do not list cNFTs as normal NFTs",
    title: "Tensor cNFT Transfer Failed or Not Showing: Why | AutoCat",
    desc: "A compressed NFT lives in a Merkle tree: a transfer needs a fresh proof and root through Bubblegum. A stale proof, an active listing or a wallet that does not index cNFTs explains a failed cNFT.",
    keywords: "tensor cnft transfer failed, compressed nft transfer error, solana cnft not showing, bubblegum merkle proof, tensor compressed nft, cnft stolen proof, merkle tree root changed, solana cnft wallet",
    lede: "Compressed NFTs cut the cost of minting thousands of NFTs by storing only a Merkle tree root on chain and keeping the leaf data in the transaction log. A cNFT is not a token account in your wallet; it is a leaf inside a tree. That changes how it is transferred, how it is displayed, and why an operation built a few seconds earlier can fail.",
    short: [
      { b: "A transfer is a proof.", t: "To move a cNFT the transaction supplies the Merkle root, the leaf's data and creator hashes and the proof path through the tree to the Bubblegum program; the program verifies all of it before changing the leaf's owner." },
      { b: "The proof goes stale fast.", t: "Every change to any leaf in the same tree rewrites the root. A proof fetched before someone else's mint, transfer or burn is now invalid and the transaction fails with a proof or root error." },
      { b: "Wallets need an indexer.", t: "A cNFT has no SPL token account, so a wallet shows it only if it queries a DAS indexer for the tree. Phantom, Backpack and Tensor each index differently, which is why it can show on Tensor and not in the wallet's collectibles tab." }
    ],
    blocks: [
      {
        h: "What a cNFT transfer actually sends",
        p: [
          "The cNFT's leaf carries the owner, delegate, nonce, data hash and creator hash; the tree account on chain stores the current root and its history buffer. A transfer fetches the asset and its proof from a DAS-enabled RPC, reads the tree account for the current root and canopy depth, and builds a Bubblegum <code>transfer</code> instruction with the leaf owner (or leaf delegate) as signer. The proof accounts are attached as remaining accounts after the canopy nodes already cached on chain.",
          "If anything moved in the tree between the proof fetch and the transaction landing, the root no longer matches and the program rejects the proof. Tensor's marketplace does the same fetch, then adds its own listing or escrow accounts; a failed transfer there can be a stale proof as easily as a listing that is still active."
        ],
        code: {
          lines: [
            "import { getAssetWithProof, transfer } from '@metaplex-foundation/mpl-bubblegum';",
            "",
            "const asset = await getAssetWithProof(umi, assetId);",
            "// asset.proof, asset.root, asset.leafId are read fresh from a DAS RPC",
            "await transfer(umi, {",
            "  ...asset,",
            "  leafOwner: currentOwner,",
            "  newLeafOwner: newOwner,",
            "}).sendAndConfirm(umi);",
            "",
            "// transfer is proved by:",
            "//   root + proof path + data_hash + creator_hash + leaf index",
            "// any leaf change in the same tree invalidates the proof",
            "// => re-fetch the asset proof and retry, never reuse a cached one"
          ]
        }
      },
      {
        h: "Common errors on Tensor and in wallets",
        table: {
          head: ["Error or symptom", "Cause", "Fix"],
          rows: [
            ["Proof verification failed / root mismatch", "Tree changed after the proof was fetched", "Reload the asset and retry; getAssetWithProof each time"],
            ["Asset not found", "The RPC does not support DAS or the tree is not indexed", "Use a DAS-enabled RPC; Tensor or Helius index cNFTs for that tree"],
            ["Transfer blocked / listed", "The cNFT is still listed or in an escrow on Tensor", "Cancel the listing first, then transfer"],
            ["Not showing in Phantom", "The wallet does not index that tree or has not refreshed", "Check the wallet's cNFT support and refresh; the asset is still on chain"],
            ["Transfer succeeded but receiver sees nothing", "The asset moved, the receiver's wallet or indexer is behind", "Look up the asset ID on Tensor or a DAS explorer"]
          ]
        }
      },
      {
        h: "Why cNFTs are shown on Tensor but not in the wallet",
        p: [
          "Wallets display cNFTs through a DAS indexer that maps your address to every asset in the trees it knows. Tensor runs an index for the collections it trades, so a cNFT can be perfectly visible there while the wallet's generic collectibles tab does not include it. That is a display gap, not a missing asset: a DAS <code>getAssetsByOwner</code> call returns the same asset the marketplace shows.",
          "A cNFT also costs far less rent than a normal NFT, which makes collections of tens of thousands practical; the trade-off is that every operation depends on the indexer and on the tree's current state. Keep the asset ID, not a screenshot, and treat the marketplace's listing flow as the safest transfer path because it re-fetches the proof immediately before building the transaction."
        ],
        ul: [
          "<b>Retry, do not reuse.</b> If a transfer fails with a proof error, refresh the asset and build a new transaction.",
          "<b>Use the asset ID.</b> The tree address alone does not identify your leaf; the asset ID does.",
          "<b>Do not accept 'send it to this address' offers</b> for a cNFT: a transfer is signed by the owner, no third party can move it for you."
        ]
      }
    ],
    faq: [
      { q: "Why did my Tensor cNFT transfer fail with a proof error?", a: "The Merkle proof was fetched before another change landed in the same tree, so the root no longer matches. Reload the asset and build the transfer with a fresh getAssetWithProof; the proof cannot be reused." },
      { q: "Why is my compressed NFT not showing in Phantom or Backpack?", a: "A cNFT has no token account; the wallet shows it only if its indexer covers that Merkle tree. It can appear on Tensor and still be missing from a wallet's collectibles list until the wallet indexes or refreshes the tree." },
      { q: "Is a compressed NFT safe to leave on Tensor?", a: "The asset stays in the tree and is owned by your wallet until someone with your signature moves it. Tensor is a marketplace and indexer on top, so the cNFT exists whether or not it is listed there." },
      { q: "Can someone transfer a compressed NFT out of my wallet without my signature?", a: "No. A transfer requires the leaf owner or an approved leaf delegate to sign, and the proof is checked on chain by the Bubblegum program. Losing the asset means leaking that signature authority." }
    ],
    links: [
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Compressed NFT not showing", d: "More on why cNFTs are invisible in wallets and how a DAS lookup finds them." },
      { h: "/qa/solana-helius-das-api-asset-not-found.html", t: "Helius DAS asset not found", d: "What an asset-not-found response from a DAS API means for a compressed NFT." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority", d: "Who can change a cNFT's metadata and why the leaf hashes must stay consistent." }
    ]
  }
];
