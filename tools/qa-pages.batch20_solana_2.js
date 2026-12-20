#!/usr/bin/env node
/* =====================================================================
   Batch 20b (2026-12-20): ten more Solana answers — stake account rent,
   Mobile Wallet Adapter discovery, address lookup table close, token
   account program ownership, CLI genesis hash, Anchor deploy program
   IDs, Token Metadata updates, Helius webhooks, priority fee estimate
   APIs and a closed validator vote account.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 11 */
  {
    slug: "solana-stake-account-rent-unstake-withdraw",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Native staking",
    question: "Why is my unstaked SOL less than I staked, and how do I get the rent back from a stake account?",
    shortQ: "A native stake account carries a rent-exempt deposit on top of the staked SOL, and a partial withdrawal leaves that deposit behind; to recover everything you deactivate the stake, wait for the epoch boundary, withdraw the full balance and close the account",
    title: "Solana Unstaked SOL Less Than Staked: Stake Rent | AutoCat",
    desc: "A Solana stake account reserves about 0.00228 SOL for rent. A partial withdraw leaves that reserve behind; withdraw the full balance after deactivation to close the account and recover it all.",
    keywords: "solana unstake less sol, solana stake account rent, solana stake account withdraw all, solana deactivate stake epoch, solana close stake account, solana minimum stake rent 2282880, solana staking withdrawal less than staked",
    lede: "Native staking on Solana puts your SOL into a separate stake account rather than an ordinary wallet. That account must hold enough lamports to be rent-exempt, so it starts with a small deposit on top of the amount you delegate. The deposit is yours, but it only comes back when the account is closed.",
    short: [
      { b: "The stake account has rent inside it.", t: "A StakeStateV2 account is rent-exempt with about 0.00228288 SOL (2,282,880 lamports) sitting in it; that is part of the balance you funded, not a fee." },
      { b: "Partial withdraws leave the rent behind.", t: "Withdrawing less than the full balance returns the staked SOL but keeps the account open and rent-exempt, so the amount you receive looks a little smaller than what you staked." },
      { b: "Withdraw all after deactivation to close it.", t: "Once the stake is deactivated at the epoch boundary, a withdraw of the full remaining balance empties the account and returns the rent too." }
    ],
    blocks: [
      {
        h: "The timeline from delegated to withdrawn",
        table: {
          head: ["Step", "What happens", "When it completes"],
          rows: [
            ["Delegate", "SOL moves into a stake account and warms up", "One epoch (about 2 days at 432,000 slots)"],
            ["Deactivate", "The stake stops earning; a deactivation is queued", "At the end of the current epoch"],
            ["Withdraw", "SOL moves from the stake account to a wallet", "Immediately after deactivation completes"],
            ["Withdraw all", "Account balance reaches zero and the account is closed", "In the same withdraw transaction"],
            ["Split / merge", "Move part of one stake account to another", "Immediate, if both are active or both inactive"]
          ]
        }
      },
      {
        h: "Doing the withdraw from the CLI",
        p: [
          "The Solana CLI treats the stake account as its own address, separate from your wallet. The epoch boundary is the wait that usually surprises people: a deactivation sent today completes at the end of the current epoch, and only then can the balance be withdrawn."
        ],
        code: {
          lines: [
            "# see your stake accounts and their state",
            "solana stakes <WALLET> --url mainnet-beta",
            "",
            "# deactivate (takes effect at the end of the current epoch)",
            "solana deactivate-stake <STAKE_ACCOUNT> --url mainnet-beta",
            "",
            "# after the epoch boundary, withdraw the full balance",
            "# (withdrawing all lamports closes the stake account)",
            "solana withdraw-stake <STAKE_ACCOUNT> <WALLET> ALL --url mainnet-beta",
            "",
            "# a partial amount instead:",
            "solana withdraw-stake <STAKE_ACCOUNT> <WALLET> 1.5 --url mainnet-beta"
          ]
        }
      },
      {
        h: "Why the numbers do not match",
        p: [
          "A stake account that was funded with 10 SOL and later withdrawn partially shows a balance that includes the rent reserve. The interface may display the 'stake' amount and the 'rent' amount separately or as one total. When you withdraw everything, the wallet receives the full balance — staked SOL plus rent — and the stake account disappears.",
          "If a wallet or exchange created the stake account for you, it may show the rent as a fee in its history. On chain it is a deposit in the stake account; the explorer's account page shows the same lamports while the account exists and a zero balance once it is closed."
        ],
        ul: [
          "<b>Wait for the epoch boundary.</b> A withdraw before deactivation completes fails or pays only the rent portion.",
          "<b>Withdraw ALL to close.</b> Any partial amount leaves the rent reserve in the account.",
          "<b>Keep one stake account per goal.</b> Splitting and merging accounts is possible, but each open account holds its own rent deposit."
        ],
        note: "The rent figure quoted here is the rent-exempt minimum for a 200-byte stake account as reported by the cluster's getMinimumBalanceForRentExemption; a different account size or cluster can use a different number."
      }
    ],
    faq: [
      { q: "Why did I get less SOL than I staked when I unstaked?", a: "A native stake account holds a rent-exempt deposit of about 0.00228288 SOL on top of the delegated amount. A partial withdrawal leaves that deposit in the account, so the amount paid out looks smaller than the original stake." },
      { q: "How do I get the last 0.00228 SOL out of my stake account?", a: "Deactivate the stake, wait for the epoch boundary, then withdraw the full balance with the ALL option (or the wallet's withdraw all action). That empties the account and returns the rent reserve." },
      { q: "How long does it take to unstake SOL?", a: "Deactivation takes effect at the end of the current epoch, which is about two days because an epoch is 432,000 slots. A stake that was just delegated also has to finish warming up first." },
      { q: "Does closing a stake account cost a fee?", a: "The withdraw transaction pays the normal network fee of about 5,000 lamports per signature. The rent deposit itself is returned to your wallet, not charged." }
    ],
    links: [
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "How epochs and the warmup and cooldown periods set the staking timeline." },
      { h: "/dev/lamports-rent.html", t: "Lamports and rent calculator", d: "Convert lamports to SOL and compute the rent-exempt deposit for an account size." },
      { h: "/glossary/token-account-rent.html", t: "Token account rent, defined", d: "The same rent-exempt rule for SPL token accounts and how closing returns it." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "solana-mobile-wallet-adapter-not-found",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana Mobile · MWA",
    question: "Why does an Android app say 'No wallet found' or fail to connect over Solana Mobile Wallet Adapter?",
    shortQ: "Solana Mobile Wallet Adapter hands a signing request to a wallet app through an Android intent; if no installed wallet handles that intent, the app lacks the Android 11 package-visibility declaration, or the wallet app is outdated, the adapter reports no wallet found or times out",
    title: "Solana Mobile Wallet Adapter: No Wallet Found on Android | AutoCat",
    desc: "Mobile Wallet Adapter is an Android intent to a wallet app. No wallet found means no MWA wallet is installed, the app is missing package visibility queries, or the association handshake failed.",
    keywords: "solana mobile wallet adapter no wallet found, mwa android intent not found, solana dapp android wallet connect failed, mobile wallet adapter association, android package visibility queries solana, phantom android dapp connect",
    lede: "On Android, a dApp does not embed a wallet or inject a provider the way a browser extension does. Solana Mobile Wallet Adapter lets the app send a structured request to any wallet installed on the phone, which shows its own approval screen and returns a signed result. The adapter therefore depends on the operating system being able to see and launch a wallet app.",
    short: [
      { b: "There must be an MWA wallet installed.", t: "An emulator, a fresh phone or a device with only an exchange app has nothing that handles the Mobile Wallet Adapter intent, so the request finds no wallet." },
      { b: "Android 11 hides unlisted packages.", t: "An app targeting Android 11 must declare a package-visibility query for the Solana wallet intent; without it the installed wallet is invisible to the adapter." },
      { b: "The wallet must support the protocol.", t: "An old wallet build or a different Solana wallet that never implemented MWA will not respond to the association handshake, even though it is installed." }
    ],
    blocks: [
      {
        h: "What the adapter does on the phone",
        p: [
          "The adapter sends an association URI and a request over an Android intent to a wallet package. The wallet opens its own approval screen, signs with the user's approval, and returns the result through the same channel. The dApp never sees the seed or the key; it only receives the public key and the signature.",
          "Because the handshake crosses app boundaries, every failure looks similar from the dApp's side — a timeout or a 'no wallet found' error. The device log and the wallet's own version are what separate a missing wallet from a visibility or protocol problem."
        ],
        code: {
          lines: [
            "<!-- AndroidManifest.xml: let Android 11+ see Solana wallets -->",
            "<queries>",
            "  <intent>",
            "    <action android:name=\"com.solana.mobilewalletadapter.v1.action.AUTHORIZE\" />",
            "    <category android:name=\"android.intent.category.DEFAULT\" />",
            "    <data android:scheme=\"solana-wallet\" />",
            "  </intent>",
            "</queries>",
            "",
            "// dApp side (outline): catch the adapter's errors",
            "try {",
            "  const { accounts } = await transact(authorize);",
            "} catch (e) {",
            "  // 'No wallet found' -> install/update a MWA-capable wallet",
            "  // timeout            -> wallet opened but did not answer",
            "}"
          ]
        }
      },
      {
        h: "Troubleshooting table",
        table: {
          head: ["Symptom", "Likely cause", "Fix"],
          rows: [
            ["No wallet found", "No MWA wallet installed, or package visibility not declared", "Install Phantom, Solflare or Backpack; check the manifest queries block"],
            ["Association handshake failed", "Wallet opened but rejected the association", "Update the wallet app; retry from a clean app launch"],
            ["Request timed out", "Wallet switched away before approving, or never received it", "Keep the wallet in the foreground until the prompt appears"],
            ["Works in the browser, not in the app", "The app uses a WebView without MWA bridge", "Use the Mobile Wallet Adapter SDK in the app rather than a plain WebView"],
            ["Works on a real phone, not an emulator", "Emulator has no wallet app installed", "Install a wallet APK on the emulator or test on a device"]
          ]
        }
      },
      {
        h: "Checking the wallet version",
        p: [
          "Phantom, Solflare and Backpack on Android implement Mobile Wallet Adapter, but only in recent versions. A wallet installed years ago, or a clone of a wallet from an unofficial APK, may not expose the intent at all. Updating from the official store listing is the first step.",
          "If the dApp works through WalletConnect instead, the failure may be on that path rather than in MWA. WalletConnect opens a QR or deep link and does not depend on Android intent visibility in the same way."
        ],
        ul: [
          "<b>Install a supported wallet.</b> Phantom, Solflare or Backpack from the official Play Store listing.",
          "<b>Declare the intent query.</b> Without it Android 11+ hides the installed wallet from the adapter.",
          "<b>Update both sides.</b> A new dApp with an old wallet can fail the same way as the reverse."
        ],
        note: "A 'no wallet found' message on an emulator is expected unless a wallet app is installed in that emulator image."
      }
    ],
    faq: [
      { q: "What is Solana Mobile Wallet Adapter?", a: "It is a protocol for Android that lets a dApp send a signing request to a wallet app through an Android intent. The wallet shows its own approval screen and returns the signed result, so the dApp never touches the key." },
      { q: "Why does my app say no wallet found on Android?", a: "Either no Mobile Wallet Adapter capable wallet is installed on the device, or the app does not declare the Android 11 package visibility query for the wallet intent. Install Phantom or Solflare and check the manifest queries block." },
      { q: "Which wallets support Mobile Wallet Adapter?", a: "Phantom, Solflare and Backpack are the common Android wallets that implement it. Use the official store listing and a current version; an outdated or side-loaded clone may not respond." },
      { q: "Why did the adapter time out instead of saying no wallet?", a: "A wallet was found and opened, but it did not return a result before the timeout. Keep the wallet in the foreground, approve the association, and try again from a clean launch." }
    ],
    links: [
      { h: "/qa/solana-phantom-mobile-inapp-browser-connect.html", t: "Phantom mobile in-app browser", d: "How Phantom's own in-app browser provides a provider without the Mobile Wallet Adapter." },
      { h: "/qa/solana-walletconnect-session-expired-qr.html", t: "WalletConnect session expired", d: "The other mobile connection path and how its sessions expire." },
      { h: "/qa/solana-mobile-saga-seeker-seed-vault.html", t: "Solana Seeker Seed Vault", d: "How the Seed Vault stores a seed on a Solana Mobile device and how wallets use it." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "solana-address-lookup-table-deactivate-close-rent",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Lookup tables",
    question: "How do I deactivate a Solana address lookup table and reclaim its rent?",
    shortQ: "An address lookup table cannot be closed in the slot it was last used to extend; you deactivate it, wait one slot after the deactivation is recorded, then close it with the CloseLookupTable instruction to recover its rent-exempt deposit",
    title: "Solana Address Lookup Table: Deactivate and Close for Rent | AutoCat",
    desc: "To reclaim a Solana address lookup table's rent, deactivate it first, wait a slot, then close it. A table keeps resolving addresses in existing transactions until the close transaction confirms.",
    keywords: "solana address lookup table close, deactivate lookup table rent, solana alt close instruction, close lookup table one slot, solana address lookup table rent reclaim, deactivate lookup table cli",
    lede: "An address lookup table stores up to 256 addresses so a version-0 transaction can reference them with one byte instead of 32. The table is an on-chain account and therefore holds a rent-exempt deposit. When a table is no longer needed, the deposit comes back only after the table is deactivated and then closed.",
    short: [
      { b: "Deactivate first, close later.", t: "The Address Lookup Table program requires a deactivation step, then a one-slot wait, before the close instruction is accepted; closing a just-extended table in the same slot fails." },
      { b: "A deactivated table still resolves.", t: "Deactivating stops new addresses being added, but existing transactions can still use the table until the close transaction lands." },
      { b: "Closing returns the rent.", t: "The CloseLookupTable instruction sends the table account's lamports back to its authority; the CLI prints the amount recovered." }
    ],
    blocks: [
      {
        h: "The three states of a lookup table",
        table: {
          head: ["State", "Can add addresses", "Can be used by transactions", "Can close"],
          rows: [
            ["Active", "Yes, until 256 entries", "Yes", "No, deactivate first"],
            ["Deactivated", "No", "Yes, until closed", "Yes, after the required slot"],
            ["Closed", "No", "No", "Account no longer exists; rent returned"]
          ]
        }
      },
      {
        h: "Commands from the Solana CLI",
        p: [
          "The CLI wraps the three instructions. Run them with the same authority that created the table, or with a signer it authorised."
        ],
        code: {
          lines: [
            "# look at a table and its authority",
            "solana address-lookup-table show <TABLE_ADDRESS> --url mainnet-beta",
            "",
            "# stop new addresses being added (one slot must pass after the last extend)",
            "solana address-lookup-table deactivate <TABLE_ADDRESS> --url mainnet-beta",
            "",
            "# after at least one slot, close it and recover the rent",
            "solana address-lookup-table close <TABLE_ADDRESS> --url mainnet-beta",
            "",
            "# creating one, for reference:",
            "# solana address-lookup-table create --url mainnet-beta"
          ]
        }
      },
      {
        h: "Why closing right after extending fails",
        p: [
          "The lookup table program tracks the slot in which the table was last extended. Deactivation is only allowed after that slot, and closing is only allowed one slot after the deactivation slot. A script that creates, extends, deactivates and closes in one run therefore needs a slot to pass between the last two steps.",
          "A table can still be used by a transaction that was already built with its address while deactivated. Closing removes the account, so any transaction still referencing it fails after the close confirms — wait until nothing is using the table."
        ],
        ul: [
          "<b>Check the authority.</b> Only the table's authority or an authorised signer can deactivate or close it.",
          "<b>Wait one slot.</b> Sleep a couple of seconds between deactivate and close, or read the table's state and branch on it.",
          "<b>Reclaim rent per table.</b> Each table holds its own deposit; closing unused ones returns all of it."
        ],
        note: "The rent returned is the table account's own balance, the same lamports shown by the explorer under the table address. It is not a fee refund; it was your deposit all along."
      }
    ],
    faq: [
      { q: "Can I close an address lookup table without deactivating it first?", a: "No. The Address Lookup Table program accepts CloseLookupTable only after the table has been deactivated, and only once at least one slot has passed after the deactivation slot." },
      { q: "Why does closing a lookup table fail right after I extended it?", a: "Deactivation cannot happen in the same slot as the last extension, and closing cannot happen in the same slot as deactivation. Wait a slot between the steps." },
      { q: "Can transactions still use a deactivated lookup table?", a: "Yes, until the table is closed. Deactivation only stops new addresses being added; the table remains resolvable while the account exists." },
      { q: "How much rent does a lookup table hold?", a: "The rent-exempt deposit for the table account, which grows with the number of addresses stored up to 256. The CLI shows the exact amount when the table is closed." }
    ],
    links: [
      { h: "/qa/solana-alt-lookup-table-not-found.html", t: "Lookup table not found", d: "Why a transaction fails with AddressLookupTableNotFound when a table is missing or closed." },
      { h: "/qa/solana-v0-loaded-addresses-index-mapping.html", t: "v0 loaded addresses", d: "How a version-0 message indexes the addresses a lookup table supplies." },
      { h: "/dev/lamports-rent.html", t: "Lamports and rent calculator", d: "Work out the rent-exempt deposit for an account and convert lamports to SOL." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "solana-token-account-owner-wrong-program",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Token programs",
    question: "Why does selling a Token-2022 token fail with 'owner does not match' or pick the wrong token account?",
    shortQ: "An SPL token account is owned by the token program that manages its mint, not by the wallet; if the mint is Token-2022 and the dApp sends a legacy SPL Token instruction, or the wallet holds a legacy account for the same token, the program rejects it because the account owner does not match",
    title: "Token-2022 Owner Does Not Match or Wrong Token Account | AutoCat",
    desc: "A token account's owner field is its token program. A Token-2022 mint needs Token-2022 instructions and a Token-2022 account; a dApp using the legacy program gets an owner mismatch.",
    keywords: "token-2022 owner does not match, solana wrong token account owner, token-error 0x4 owner mismatch, solana token-2022 vs spl token account, token program owner mismatch, solana sell token-2022 fails",
    lede: "Solana has two token programs running side by side: the original SPL Token program and Token-2022, which adds extensions such as transfer fees and permanent delegates. Each mint belongs to one of them, and every token account is owned by the same program as its mint. A transaction that passes the wrong program's account fails its owner check.",
    short: [
      { b: "The account owner is the token program.", t: "On chain a token account's owner field is the Tokenkeg... or TokenzQd... program ID, so a program will only operate on accounts it owns." },
      { b: "Token-2022 mints need Token-2022 instructions.", t: "A dApp that only knows the legacy SPL Token program builds an instruction the Token-2022 mint does not accept, or looks up an account under the wrong program ID." },
      { b: "Both programs can hold accounts for one wallet.", t: "A wallet can have a legacy account and a Token-2022 account for different tokens, so the balance you see in one is not the account the swap instruction asks for." }
    ],
    blocks: [
      {
        h: "How to tell which program a mint uses",
        table: {
          head: ["Program ID", "Name", "What the mint's owner field says"],
          rows: [
            ["TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA", "SPL Token (legacy)", "Owner is the legacy program"],
            ["TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb", "Token-2022", "Owner is Token-2022; extensions may be enabled"],
            ["Any other program", "Not a token mint", "The address is not an SPL mint at all"]
          ]
        }
      },
      {
        h: "Reading the mint and the token account",
        p: [
          "The mint account's owner is the program that governs it. The associated token account is derived from the wallet and the mint under a specific program ID, so the same wallet and mint produce a different address for each token program. A swap interface must derive the account with the mint's own program."
        ],
        code: {
          lines: [
            "# read the mint's owner program",
            "solana account <MINT> --url mainnet-beta | grep -m1 Owner",
            "#   Tokenkeg...  -> legacy SPL Token",
            "#   TokenzQd...  -> Token-2022",
            "",
            "# read a token account's owner field (the token program) and its wallet owner",
            "solana account <TOKEN_ACCOUNT> --url mainnet-beta | head -12",
            "",
            "// JS: derive the associated token account for the right program",
            "// legacy:  getAssociatedTokenAddressSync(mint, wallet, false, TOKEN_PROGRAM_ID)",
            "// token-22: getAssociatedTokenAddressSync(mint, wallet, false, TOKEN_2022_PROGRAM_ID)"
          ]
        }
      },
      {
        h: "The error words to look for",
        p: [
          "The legacy program reports <code>TokenError::OwnerMismatch</code> (custom error 0x4) when the account it was handed is owned by another program. A Token-2022 instruction given a legacy account reports a similar owner check. Both mean the same thing: the program ID in the instruction does not own the account it was given.",
          "A wallet can also show a balance for the token while the dApp reads zero. That happens when the wallet displays the legacy account and the dApp derives the Token-2022 ATA, which does not exist yet. Creating the correct account, or letting the dApp create it, brings the balance into view."
        ],
        ul: [
          "<b>Check the mint's owner.</b> It decides which token program and which ATA derivation are correct.",
          "<b>Use a wallet or dApp that lists Token-2022 tokens.</b> Older swap pages that only know the legacy program will fail on these mints.",
          "<b>Do not create a second account by hand.</b> The swap's create-ATA instruction, if needed, uses the right program automatically."
        ],
        note: "Token-2022 extensions such as a transfer fee or a transfer hook change the amount the recipient receives or add accounts to the transfer; a plain legacy swap may fail even once the program ID is right."
      }
    ],
    faq: [
      { q: "What does 'owner does not match' mean on a Solana token account?", a: "The token account is owned by a token program other than the one the instruction was sent to. A Token-2022 mint needs Token-2022 instructions; legacy SPL Token instructions reject its accounts with an owner mismatch." },
      { q: "How do I know if my token is Token-2022 or SPL Token?", a: "Read the mint account's owner field on an explorer or with solana account. TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA is the legacy program and TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb is Token-2022." },
      { q: "Why does my wallet show a balance that the dApp says is zero?", a: "The wallet may be showing a legacy token account while the dApp derives the Token-2022 associated token account, which is a different address. Check which program the mint uses and let the dApp create the matching account." },
      { q: "Can one wallet hold both SPL Token and Token-2022 accounts?", a: "Yes. Each token has its own mint and its own associated token account derived under the mint's program, and the wallet can hold accounts from both programs at the same time." }
    ],
    links: [
      { h: "/errors/token-error-0x4-owner-mismatch.html", t: "Token error 0x4 owner mismatch", d: "The custom token error for an account owned by the wrong token program." },
      { h: "/qa/solana-two-calls-token-accounts-both-programs.html", t: "Two calls for both token programs", d: "Why reading a wallet's token balances takes two RPC calls, one per token program." },
      { h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html", t: "Token-2022 swap fails", d: "How a Token-2022 extension such as a transfer fee makes a swap fail after the account is found." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "solana-cli-genesis-hash-mismatch-cluster",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana CLI · Clusters",
    question: "Why does Solana CLI fail with a genesis hash mismatch or talk to the wrong cluster?",
    shortQ: "Every Solana cluster has a different genesis hash, and the CLI checks it before it signs or sends; a config pointed at mainnet instead of devnet (or a redirected RPC URL) makes airdrops, balances and deployments land on the wrong network or fail the genesis check",
    title: "Solana CLI Genesis Hash Mismatch or Wrong Cluster | AutoCat",
    desc: "Mainnet, devnet and testnet each have a fixed genesis hash. If the CLI config points at the wrong RPC, commands fail the genesis check or airdrops and deployments go to another cluster.",
    keywords: "solana genesis hash mismatch, solana cli wrong cluster, solana config get url devnet, solana genesis-hash mainnet, solana airdrop wrong network, solana cli config set url, solana devnet genesis hash",
    lede: "A Solana wallet address is the same on every cluster, but the chain behind it is not. The CLI identifies a cluster by its genesis hash, the hash of the first block of that chain. When the configured RPC URL serves a cluster whose genesis hash differs from what the command expects, the CLI refuses to continue or sends the transaction to what is, for your purpose, the wrong network.",
    short: [
      { b: "Each cluster has one genesis hash.", t: "Mainnet, devnet and testnet each start from a different genesis block, so their hashes differ and cannot be confused by a check." },
      { b: "Check the configured URL.", t: "solana config get shows the RPC URL and commitment the CLI will use; solana genesis-hash prints the hash the URL actually serves." },
      { b: "Match the cluster to the task.", t: "A devnet airdrop on a mainnet config fails or is irrelevant; a deploy aimed at devnet but sent to mainnet spends real SOL and creates the program on the wrong chain." }
    ],
    blocks: [
      {
        h: "The three public clusters",
        table: {
          head: ["Cluster", "RPC URL", "Genesis hash"],
          rows: [
            ["Mainnet Beta", "https://api.mainnet-beta.solana.com", "5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d"],
            ["Devnet", "https://api.devnet.solana.com", "EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG"],
            ["Testnet", "https://api.testnet.solana.com", "4uhcVJyU9pJkvQyS88uRDiswHXSCkY3zQawwpjk2NsNY"]
          ]
        }
      },
      {
        h: "Reading and switching the CLI config",
        p: [
          "The CLI keeps its settings in a config file (usually <code>~/.config/solana/cli/config.yml</code>). The active URL can also be overridden per command with <code>--url</code>, so a shell alias or a script can be talking to a different cluster than the one you think."
        ],
        code: {
          lines: [
            "# what the CLI is using right now",
            "solana config get",
            "",
            "# what genesis hash that URL really serves",
            "solana genesis-hash --url mainnet-beta",
            "solana genesis-hash --url devnet",
            "",
            "# switch the default cluster",
            "solana config set --url devnet",
            "solana config set --url mainnet-beta",
            "",
            "# override for one command only",
            "solana airdrop 1 --url devnet",
            "solana program deploy target/deploy/my_program.so --url devnet"
          ]
        }
      },
      {
        h: "Why an airdrop or deploy goes wrong",
        p: [
          "A devnet airdrop only makes sense on devnet: the faucet limit is per cluster and mainnet has no faucet at all. If the CLI is pointed at mainnet, the <code>airdrop</code> command fails or hits a rate limit that looks like a faucet problem when the real issue is the cluster.",
          "Deploying a program is the dangerous case. The program address is derived from your program keypair and is the same on every cluster, so a deployment sent to mainnet while you meant devnet succeeds, spends real SOL for rent, and leaves the program live on mainnet. Confirm the URL and genesis hash before every deploy."
        ],
        ul: [
          "<b>Run solana config get before you send.</b> Check the URL and the commitment together.",
          "<b>Hash-check a custom RPC.</b> A provider URL that redirects can serve a different cluster than its name suggests.",
          "<b>Keep devnet and mainnet keypairs separate.</b> A wallet used for mainnet should not be the keypair a devnet script picks up by default."
        ],
        warn: "A program deployment is irreversible and costs real SOL on mainnet. Set the cluster explicitly with --url on the deploy command instead of relying on a default that may have changed."
      }
    ],
    faq: [
      { q: "What is the Solana mainnet genesis hash?", a: "Mainnet Beta's genesis hash is 5eykt4UsFv8P8NJdTREpY1vzqKqZKvdpKuc147dw2N9d. Devnet is EtWTRABZaYq6iMfeYKouRu166VU2xqa1wcaWoxPkrZBG and testnet is 4uhcVJyU9pJkvQyS88uRDiswHXSCkY3zQawwpjk2NsNY." },
      { q: "How do I switch the Solana CLI to devnet?", a: "Run solana config set --url devnet, or add --url devnet to a single command. Then check with solana config get and solana genesis-hash that the CLI sees the devnet genesis hash." },
      { q: "Why does solana airdrop fail with a rate limit?", a: "On devnet the faucet limits requests per IP and per wallet. On mainnet there is no faucet at all, so a rate-limit error there usually means the CLI is pointed at mainnet by mistake." },
      { q: "Does switching clusters change my wallet address?", a: "No. A keypair produces the same address on every cluster, which is exactly why a deployment sent to the wrong cluster is so easy to miss. Only the chain behind the address changes." }
    ],
    links: [
      { h: "/qa/solana-devnet-airdrop-faucet-410.html", t: "Devnet airdrop faucet 410", d: "The devnet faucet's HTTP 410 and how the airdrop limits work." },
      { h: "/qa/solana-solana-cli-airdrop-rate-limit.html", t: "Solana CLI airdrop rate limit", d: "Why the devnet airdrop rate limit triggers and how to get test SOL." },
      { h: "/qa/solana-keypair-json-permission-denied.html", t: "Keypair JSON permission denied", d: "The other CLI error that stops a command before it reaches the cluster." }
    ]
  },

  /* ------------------------------------------------------------------ 16 */
  {
    slug: "solana-anchor-deploy-program-id-mismatch",
    group: "solana",
    date: "2026-12-20",
    tag: "Anchor · Deploy",
    question: "Why does anchor deploy change my program ID or fail with 'program already in use'?",
    shortQ: "Anchor derives the program ID from the keypair in target/deploy and writes it into declare_id! and Anchor.toml; deploying with a different keypair, an old ID, or an ID already owned by another program either changes the address or fails, so run anchor keys sync and keep the program keypair",
    title: "Anchor Deploy Program ID Mismatch or Already in Use | AutoCat",
    desc: "Anchor takes the program ID from the keypair in target/deploy. A different keypair or a stale declare_id! changes the address; deploying over an existing program needs its upgrade authority.",
    keywords: "anchor deploy program id mismatch, anchor keys sync, anchor program already in use, solana program deploy wrong id, anchor declare_id, anchor deploy program keypair, anchor program id changed",
    lede: "In Anchor, a program's address is the public key of the keypair at <code>target/deploy/&lt;program&gt;-keypair.json</code>. That address is written into the program's <code>declare_id!</code> macro, into <code>Anchor.toml</code> and into the client's IDL. If any of those disagree with the keypair used at deploy time, Anchor either deploys to a different address than your client expects or refuses because the address is already taken.",
    short: [
      { b: "The keypair decides the address.", t: "Anchor reads the program keypair from target/deploy and deploys to its public key; delete or regenerate that file and the program gets a new address." },
      { b: "Three places must agree.", t: "declare_id! in the program, the [programs.<cluster>] entry in Anchor.toml and the keypair in target/deploy must all name the same program ID." },
      { b: "'Program already in use' means someone owns the address.", t: "An account at that address belongs to another program or is not a program account; only the existing program's upgrade authority can replace its code." }
    ],
    blocks: [
      {
        h: "Keeping the ID in sync",
        p: [
          "After cloning a project, switching machines or regenerating a keypair, the checked-in <code>declare_id!</code> may not match the local keypair. <code>anchor keys sync</code> updates the <code>declare_id!</code> and the IDL to the keypair's public key; run it before building, then deploy."
        ],
        code: {
          lines: [
            "# show the IDs Anchor knows about",
            "anchor keys list",
            "",
            "# write the local keypair's public key into declare_id! and the IDL",
            "anchor keys sync",
            "",
            "# build, then deploy to the configured cluster",
            "anchor build",
            "anchor deploy --provider.cluster devnet",
            "",
            "# explicit check: the keypair public key",
            "solana address -k target/deploy/my_program-keypair.json",
            "",
            "# is something already at that address?",
            "solana account <PROGRAM_ID> --url devnet | head -8"
          ]
        }
      },
      {
        h: "Common deploy errors",
        table: {
          head: ["Error", "What it means", "Fix"],
          rows: [
            ["Program ID changed after deploy", "A different keypair was in target/deploy than the one declare_id! named", "Restore the original keypair, run anchor keys sync, rebuild and redeploy"],
            ["Program already in use", "The address is owned by another program or a non-program account", "Use the original keypair and its upgrade authority, or generate a new program ID"],
            ["Insufficient funds", "Program account rent is roughly a few SOL depending on binary size", "Fund the deployer wallet; check with solana balance"],
            ["Upgrade authority mismatch", "The deployer is not the program's upgrade authority", "Deploy with the authority keypair, or use --program-id with the right authority"],
            ["IDL account not found", "The IDL was not written on chain by this deploy", "Run anchor idl init or deploy with the IDL step enabled"]
          ]
        }
      },
      {
        h: "How a program address works on Solana",
        p: [
          "A program account is a normal account whose owner is the BPF Loader or BPF Loader Upgradeable. For an upgradable program the address is a program-derived address (PDA) of the program keypair's public key — which is why the keypair's address appears as the program ID — and the program data sits in a separate account. A deploy creates both accounts and pays rent for the data account's size.",
          "Because the address is derived from the keypair, losing the program keypair does not lose the program's funds, but it does make the address impossible to deploy to again unless the program's upgrade authority can act. Keep <code>target/deploy/*-keypair.json</code> safe and out of public repositories."
        ],
        ul: [
          "<b>Never commit the program keypair.</b> Anyone with it can deploy code to your program address if they also have the upgrade authority.",
          "<b>Run anchor keys sync after any keypair change.</b> It prevents the client from calling an address that was never deployed.",
          "<b>Use a separate keypair per cluster.</b> A devnet program and a mainnet program should not share an address by accident."
        ],
        warn: "A program deployed to mainnet costs real SOL in rent and its code is public. Deploy to devnet first and check the URL and program ID before the mainnet deploy."
      }
    ],
    faq: [
      { q: "Why did my Anchor program's ID change after I deployed?", a: "Anchor takes the program ID from the keypair in target/deploy. If that keypair was regenerated or swapped, the deploy uses a new address. Restore the original keypair and run anchor keys sync." },
      { q: "What does 'program already in use' mean on Solana?", a: "An account already exists at the program address and is owned by another program or by a non-program owner. Only the program's upgrade authority can upgrade it; otherwise deploy to a new program ID." },
      { q: "How do I fix a declare_id! mismatch in Anchor?", a: "Run anchor keys list to see the expected ID and the local keypair's key, then anchor keys sync to write the keypair's public key into declare_id! and the IDL. Rebuild after syncing." },
      { q: "How much SOL does deploying an Anchor program cost?", a: "The program data account pays rent based on its size, usually a few SOL for a typical program, plus the transaction fee. Check the exact rent for your binary size before a mainnet deploy." }
    ],
    links: [
      { h: "/qa/solana-anchor-account-discriminator-mismatch.html", t: "Anchor discriminator mismatch", d: "Why an account can be found but fail the eight-byte Anchor discriminator check." },
      { h: "/qa/solana-anchor-idl-account-not-found.html", t: "Anchor IDL account not found", d: "What the IDL account is and why a client says it cannot find one." },
      { h: "/qa/solana-program-failed-to-complete-out-of-compute.html", t: "Program failed to complete", d: "The runtime error a deployed program returns when it runs out of compute units." }
    ]
  },

  /* ------------------------------------------------------------------ 17 */
  {
    slug: "solana-metaplex-token-metadata-mismatch-error",
    group: "solana",
    date: "2026-12-20",
    tag: "Metaplex · Token Metadata",
    question: "Why does Metaplex Token Metadata say 'metadata does not match' or refuse to update my NFT?",
    shortQ: "The Token Metadata program accepts an update only if the signer is the metadata's update authority, the metadata account is mutable and the mint's metadata PDA matches; a wrong update authority, an immutable metadata account, a frozen mint or a mismatched mint account makes the instruction fail",
    title: "Metaplex Token Metadata Update Fails or Mismatched Mint | AutoCat",
    desc: "A Token Metadata update needs the update authority, the correct PDA for the mint and a mutable metadata account. A wrong signer, immutable flag or frozen mint is rejected before any field changes.",
    keywords: "metaplex metadata does not match, token metadata update authority failed, metaplex update nft metadata error, metaplex metadata immutable, metadata pda mismatch solana, spl token metadata update error",
    lede: "An NFT's name, symbol, image and attributes live in a metadata account created by the Metaplex Token Metadata program. The account's address is a program-derived address of the mint, and it stores an update authority. Updating any field means proving you are that authority and that the metadata is still allowed to change.",
    short: [
      { b: "Only the update authority can change it.", t: "The update instruction requires a signature from the address stored as the metadata's update authority, not the token's current holder." },
      { b: "Immutable metadata refuses changes.", t: "If is_mutable was set to false, or the update authority was revoked, the program rejects every update no matter who signs." },
      { b: "The PDA must match the mint.", t: "The metadata account is derived from the mint under the Token Metadata program; a wrong mint or a wrong metadata address produces a mismatch or derived-key error." }
    ],
    blocks: [
      {
        h: "What the program checks on an update",
        table: {
          head: ["Check", "Fails when", "How to confirm"],
          rows: [
            ["Update authority signer", "The signer is not the stored update authority", "Read the metadata account and compare its update authority with the wallet"],
            ["Mutable flag", "The metadata is immutable or the authority was revoked", "Read the is_mutable and update authority fields; immutable cannot be undone"],
            ["Metadata PDA", "The metadata address is not derived from the mint", "Derive [\"metadata\", METAPLEX_PROGRAM, mint] and compare"],
            ["Mint ownership", "The mint is not owned by the Token Metadata program's expected token program", "Check the mint's owner and that token_standard is set"],
            ["Frozen token", "The token account is frozen by the freeze authority", "The update does not need the token account, but a freeze can block related operations"]
          ]
        }
      },
      {
        h: "Reading the metadata account before updating",
        p: [
          "The metadata account begins with a discriminator and an update authority public key, then the mint, name, symbol and URI. The update authority field is what you compare against your wallet; if it is a different address, you cannot update the NFT without that address signing."
        ],
        code: {
          lines: [
            "// @metaplex-foundation/mpl-token-metadata + umi (outline)",
            "import { fetchMetadataFromSeeds } from '@metaplex-foundation/mpl-token-metadata';",
            "",
            "const metadata = await fetchMetadataFromSeeds(umi, { mint }).run();",
            "console.log('update authority', metadata.updateAuthority);",
            "console.log('is mutable      ', metadata.isMutable);",
            "console.log('name            ', metadata.name);",
            "",
            "if (!metadata.isMutable) {",
            "  console.log('immutable: the program will reject every update');",
            "}",
            "",
            "// update (requires the update authority to sign)",
            "await updateV1(umi, { mint, data: { name: 'New name' } }).sendAndConfirm(umi);"
          ]
        }
      },
      {
        h: "Why a wallet says 'metadata does not match'",
        p: [
          "The phrase usually comes from client-side validation rather than the on-chain program: a wallet or marketplace fetched a metadata account, derived its expected fields from the mint, and found a difference in the address, the update authority or the mint in the record. That can happen after a token was migrated, after metadata was duplicated under another program, or when the UI is reading a cached record for a different mint.",
          "On chain the program itself reports errors such as an invalid update authority, a derived key error or a failed deserialization if the account data is not a valid metadata record. Reading the account in an explorer is the quickest way to see which of those applies."
        ],
        ul: [
          "<b>Check the update authority in an explorer.</b> The NFT's holder is not necessarily the update authority.",
          "<b>An immutable NFT stays immutable.</b> Setting is_mutable to false cannot be reversed by the update authority.",
          "<b>Verify the mint address.</b> A similar-looking mint or a counterfeit collection copy has its own metadata account."
        ],
        note: "Changing a token's metadata after launch is limited to the update authority; for a Mainnet NFT with a revoked authority, marketplaces may still show the on-chain record but no one can change it."
      }
    ],
    faq: [
      { q: "Who can update a Metaplex NFT's metadata?", a: "Only the address recorded as the metadata account's update authority, and only while the metadata is mutable. The current holder of the NFT cannot update it unless they are also the update authority." },
      { q: "Why is my Metaplex metadata immutable?", a: "The update authority set the is_mutable flag to false, or the authority was revoked so no signer can satisfy the update check. Once immutable, no wallet or marketplace can change the metadata." },
      { q: "What is a metadata PDA and why does it matter?", a: "The metadata account's address is derived from the mint address under the Token Metadata program. Updating with a different mint or metadata address produces a derivation mismatch and the instruction fails." },
      { q: "Why does a wallet say metadata does not match for my token?", a: "The wallet compared the metadata record it fetched with the mint it is displaying and found a difference in address, authority or mint. Check the account in an explorer; on-chain failures are usually an authority or mutable-flag issue." }
    ],
    links: [
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority, defined", d: "Who the update authority is and what it can change on a token or NFT." },
      { h: "/qa/solana-spl-token-metadata-update-authority.html", t: "SPL token metadata update authority", d: "The same authority question for an SPL token's name, symbol and logo." },
      { h: "/qa/solana-metaplex-core-nft-freeze.html", t: "Metaplex Core NFT freeze", d: "How the newer Metaplex Core standard handles freezes and metadata differently." }
    ]
  },

  /* ------------------------------------------------------------------ 18 */
  {
    slug: "solana-helius-webhook-not-firing",
    group: "solana",
    date: "2026-12-20",
    tag: "Helius · Webhooks",
    question: "Why is my Helius webhook not firing, and how do I verify its auth header?",
    shortQ: "A Helius webhook fires only for transactions that involve an address on its account list and match its configured transaction types; a paused webhook, a wrong address list, an endpoint that does not return 200 quickly, or an authHeader the receiver never checks makes it look silent",
    title: "Helius Webhook Not Firing: Address List, Types and Auth | AutoCat",
    desc: "A Helius webhook delivers only matching transactions to your URL. Check the account addresses, the transaction types, the webhook status and whether your endpoint verifies the authHeader.",
    keywords: "helius webhook not firing, helius webhook auth header, helius webhook test, helius webhook account addresses, helius webhook transaction types, solana webhook not receiving, helius webhook 401",
    lede: "A Helius webhook is a push notification: Helius watches transactions that touch the addresses or programs you list and sends an HTTP POST to your endpoint for each match. It is not a stream of every transaction on Solana. When nothing arrives, the list of reasons is short — no matching transaction yet, a filter that excludes it, or an endpoint that rejects the delivery.",
    short: [
      { b: "The address list decides what matches.", t: "A webhook receives a transaction only when one of its accountAddresses appears in that transaction; an empty list or the wrong wallet address receives nothing." },
      { b: "Transaction types filter further.", t: "The webhook's transactionTypes setting limits delivery to the kinds you selected (transfers, swaps, NFT sales and so on); a transaction outside the selection is skipped." },
      { b: "Your endpoint must accept and verify the POST.", t: "Helius sends the authHeader you configured; an endpoint that rejects it with 401 or times out will stop receiving deliveries, so verify the header and return 200 fast." }
    ],
    blocks: [
      {
        h: "What a webhook configuration contains",
        table: {
          head: ["Field", "Effect", "Common mistake"],
          rows: [
            ["webhookURL", "Where Helius POSTs each matching transaction", "URL returns 401, 404 or times out"],
            ["accountAddresses", "Addresses or programs whose transactions trigger a delivery", "Typed a wallet you do not use, or a token mint instead of holder"],
            ["transactionTypes", "Filter by type: TRANSFER, SWAP, NFT_SALE and others", "Left empty or too narrow for the activity you expect"],
            ["authHeader", "Sent as the Authorization header on every POST", "Receiver does not check it, or checks the wrong value"],
            ["webhookType", "Enhanced or raw transaction JSON", "Receiver expects one shape and gets the other"],
            ["paused", "Stops delivery until resumed", "Left paused after testing"]
          ]
        }
      },
      {
        h: "Testing delivery and the auth header",
        p: [
          "Helius provides a test button and an API to trigger a webhook, so you can confirm your endpoint receives and answers it without waiting for a real transaction. In the handler, compare the Authorization header with the exact value configured, then acknowledge immediately and process asynchronously.",
          "A slow handler is treated as a failed delivery. Return <code>200</code> first, push the payload onto a queue or process it after responding, and let Helius consider the delivery done."
        ],
        code: {
          lines: [
            "// minimal receiver (Node, express)",
            "import express from 'express';",
            "const app = express();",
            "app.post('/helius', express.json(), (req, res) => {",
            "  if (req.headers.authorization !== process.env.HELIUS_WEBHOOK_SECRET) {",
            "    return res.status(401).end();",
            "  }",
            "  res.status(200).end();          // acknowledge before work",
            "  handleTransaction(req.body);    // process asynchronously",
            "});",
            "",
            "# create and inspect webhooks through the Helius API",
            "curl -s 'https://api.helius.xyz/v0/webhooks?api-key=<KEY>'",
            "curl -s -X PUT 'https://api.helius.xyz/v0/webhooks/<ID>?api-key=<KEY>' \\",
            "  -H 'content-type: application/json' -d '{ \"webhookURL\": \"https://example.com/helius\", ... }'"
          ]
        }
      },
      {
        h: "When the webhook is configured right but still silent",
        p: [
          "Wait for a transaction that actually touches a listed address. A webhook on a wallet fires when that wallet is a signer or a fee payer in a delivered transaction; a plain incoming token transfer that does not include the wallet in the account keys may not match depending on the transaction type selected.",
          "For program-level monitoring, list the program ID itself and select raw transactions if you need every instruction. For a token, list the token mint only if you understand that this streams every transaction touching the mint, which can be very large."
        ],
        ul: [
          "<b>Check the auth header value.</b> The receiver must compare it with the exact string set in the Helius dashboard.",
          "<b>Return 200 quickly.</b> Queue the work after responding, or deliveries will time out.",
          "<b>List the right addresses.</b> A wallet address and its token accounts are different addresses unless the transaction names the wallet."
        ],
        note: "A webhook is an at-least-once delivery, not an exact-once queue. De-duplicate by transaction signature in your handler."
      }
    ],
    faq: [
      { q: "Why is my Helius webhook not receiving anything?", a: "Check that the account address list actually appears in the transactions you expect, that the transaction types include them, that the webhook is not paused, and that your endpoint answers 200 to the test delivery." },
      { q: "How does Helius authenticate a webhook?", a: "The webhook configuration has an authHeader string that Helius sends as the Authorization header on each POST. Your receiver compares it with the expected value and returns 401 for anything else." },
      { q: "What transaction types can a Helius webhook filter?", a: "Helius classifies transactions into types such as TRANSFER, SWAP, NFT_SALE and others. A webhook delivers only the selected types; choosing raw transactions sends every matching transaction without classification." },
      { q: "Does a Helius webhook send each transaction once?", a: "Delivery is at least once, so a retry or an overlap can produce the same transaction twice. De-duplicate by the transaction signature before processing." }
    ],
    links: [
      { h: "/qa/solana-quicknode-add-on-rate-limit.html", t: "QuickNode add-on rate limit", d: "The other RPC provider limit people hit when streaming Solana data." },
      { h: "/qa/solana-websocket-subscription-dropped.html", t: "WebSocket subscription dropped", d: "Why a live subscription stops delivering updates and how to reconnect." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate limit", d: "How to back off when the RPC provider throttles your polling." }
    ]
  },

  /* ------------------------------------------------------------------ 19 */
  {
    slug: "solana-priority-fee-api-no-estimate",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Priority fees",
    question: "Why does the Solana priority fee API return nothing or an absurdly high number?",
    shortQ: "A priority fee estimate is built from recent prioritization-fee samples for the writable accounts a transaction touches; an account with no recent samples returns zeros or an empty list, and a single spike in one slot can push a naive maximum to an absurd figure, so take a percentile over enough slots and cap it",
    title: "Solana Priority Fee Estimate Missing or Absurdly High | AutoCat",
    desc: "Priority fee APIs average recent samples for a transaction's writable accounts. No samples returns zero or an empty list; one spike makes the maximum huge. Use a percentile and a cap.",
    keywords: "solana priority fee estimate zero, getPriorityFeeEstimate huge, helius priority fee estimate, getRecentPrioritizationFees empty, solana priority fee percentile, priority fee api no data, solana fee estimate absurd",
    lede: "Solana charges a base fee of 5,000 lamports per signature plus a priority fee set by the transaction's compute-unit price. To suggest a price, an RPC provider looks at the prioritization fees that recent transactions paid on the accounts your transaction will write. That sample is noisy: quiet accounts have no samples, and a single competitive transaction can skew an average or a maximum.",
    short: [
      { b: "No samples means no estimate.", t: "getRecentPrioritizationFees returns one entry per slot with a sample, or an empty list when none of the accounts appeared in a recent fee-paying transaction; a zero is 'no data', not 'fee is free'." },
      { b: "One spike can distort the maximum.", t: "A single high-fee transaction in one slot lifts the maximum or average far above the norm; an API that reports the maximum can suggest a fee hundreds of times the usual one." },
      { b: "Use a percentile and a cap.", t: "Take the median or a high percentile (for example p75 or p90) over enough slots, add a small buffer, and cap it at the most you are willing to pay per compute unit." }
    ],
    blocks: [
      {
        h: "What the RPC actually returns",
        p: [
          "The JSON-RPC method <code>getRecentPrioritizationFees</code> accepts the writable accounts a transaction will lock and returns up to one entry per recent slot: the slot number and the fee paid in micro-lamports per compute unit. An empty array means none of those accounts had a fee-paying transaction in the window. Providers such as Helius and Triton wrap this in a higher-level estimate with a chosen priority level."
        ],
        code: {
          lines: [
            "curl -s https://api.mainnet-beta.solana.com -X POST -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getRecentPrioritizationFees\",",
            "       \"params\":[[\"<WRITABLE_ACCOUNT_1>\",\"<WRITABLE_ACCOUNT_2>\"]]}'",
            "",
            "// response shape:",
            "// { \"result\": [ { \"slot\": 345678901, \"prioritizationFee\": 12345 }, ... ] }",
            "// []  -> no samples for these accounts in the window",
            "// 0   -> samples exist but none paid a priority fee"
          ]
        }
      },
      {
        h: "Turning samples into a sensible fee",
        p: [
          "The sample window is short — on the order of the last 150 slots — so a quiet account can easily return an empty list while the network as a whole is busy. Pulling a wider window with a provider API, sorting the fees and taking a percentile gives a stable number. A cap protects against the outlier case."
        ],
        table: {
          head: ["Statistic", "What it tells you", "Risk"],
          rows: [
            ["median / p50", "Typical fee paid on these accounts", "Can be too low if the account is suddenly contested"],
            ["p75 / p90", "Fee that most recent transactions exceeded", "A reasonable default with a small buffer"],
            ["max", "The single highest sample", "One spike makes it wildly too high"],
            ["empty list", "No recent fee-paying transactions", "Not zero demand; the accounts may simply be quiet"]
          ]
        }
      },
      {
        h: "Why an API estimate is sometimes huge or empty",
        p: [
          "A huge estimate comes from a small sample dominated by one transaction — for example a competitive mint or a liquidation where someone paid a very high price to land first. The provider's 'high' or 'max' priority level can return that outlier directly.",
          "An empty or zero estimate comes from an account with no history, a brand-new token mint, or a window where the account was not written. In that case fall back to a network-wide estimate or a modest fixed price rather than leaving the fee at zero and expecting the transaction to land during congestion."
        ],
        ul: [
          "<b>Pass only writable accounts.</b> Read-only accounts do not have fees attributed to their lock and dilute or empty the sample.",
          "<b>Take a percentile over enough slots.</b> One slot is noise; a window of samples sorted and reduced is a signal.",
          "<b>Cap the result.</b> Compute units multiplied by price sets the worst-case fee you can spend on one transaction."
        ],
        note: "The priority fee is separate from the base fee of 5,000 lamports per signature. It is charged on the compute-unit price the transaction sets and can be limited with a SetComputeUnitLimit instruction."
      }
    ],
    faq: [
      { q: "Why does getRecentPrioritizationFees return an empty array?", a: "None of the accounts you passed appears in a recent fee-paying transaction within the sample window. That does not mean the network is free; it means those particular accounts have no recent samples to average." },
      { q: "Why does my priority fee API return an enormous number?", a: "A single high-fee transaction in the sample window can dominate the maximum. Use a median or a high percentile instead of the maximum, and cap the fee per compute unit." },
      { q: "Which accounts should I pass to the priority fee request?", a: "The writable accounts your transaction will lock, such as the accounts it changes or uses as a fee account. Read-only accounts have no prioritization fee attributed to them and can dilute the sample." },
      { q: "Is a zero priority fee enough for a Solana transaction?", a: "A transaction with only the base fee can land when the network is quiet, but it has no advantage during congestion. A small priority fee from a percentile of recent samples makes landing much more likely." }
    ],
    links: [
      { h: "/dev/priority-fee.html", t: "Priority fee and compute-unit calculator", d: "Multiply compute units by the price to see the fee in SOL and convert lamports." },
      { h: "/qa/solana-getrecentprioritizationfees-zero-median.html", t: "Zero median prioritization fee", d: "Why the median of the raw samples can be zero even on an active network." },
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "Priority fee and CU limit explained", d: "How the compute-unit limit sets the most the priority fee can charge." }
    ]
  },

  /* ------------------------------------------------------------------ 20 */
  {
    slug: "solana-validator-vote-account-closed-stake",
    group: "solana",
    date: "2026-12-20",
    tag: "Solana · Validators",
    question: "Why did my delegated stake get deactivated after a validator closed its vote account?",
    shortQ: "A delegate is tied to a validator's vote account; when that vote account is withdrawn or closed, the stake no longer earns rewards and can be deactivated, though the SOL stays yours, and after the cooldown you withdraw it or redelegate to another validator",
    title: "Stake Deactivated After Validator Closed Vote Account | AutoCat",
    desc: "Stake is delegated to a validator's vote account. If the validator withdraws or closes that vote account, rewards stop and the stake is deactivated; your SOL remains yours to withdraw or redelegate.",
    keywords: "solana validator vote account closed, solana stake deactivated validator closed, solana vote account withdrawn stake, solana redelegate stake, solana validators delinquent stake, solana stake closed validator",
    lede: "Stake on Solana is provisioned to a vote account, which is the validator's on-chain identity. The stake account holds the SOL; the vote account holds the validator's votes and commission. A validator that shuts down can withdraw the lamports from its vote account and close it, which leaves every stake account that was provisioned to it without a vote account to credit.",
    short: [
      { b: "Delegation names a vote account.", t: "A stake account records the vote account it is delegated to, not a validator's website name; when that vote account is withdrawn or closed, the stake loses its target." },
      { b: "The stake is deactivated, not lost.", t: "Once the vote account is gone the stake can no longer earn rewards; the system deactivates or the holder does, and after the cooldown the SOL is withdrawable to the wallet." },
      { b: "Withdraw it or redelegate.", t: "After deactivation completes at the epoch boundary, withdraw the stake to a wallet and, if you want, create or delegate a new stake account to another validator." }
    ],
    blocks: [
      {
        h: "What a closed vote account does to your stake",
        table: {
          head: ["State", "Rewards", "Can you withdraw", "What to do"],
          rows: [
            ["Vote account active", "Yes, every epoch", "No, the stake is active", "Nothing"],
            ["Validator delinquent but vote account open", "None while delinquent", "No, the stake is active", "Wait or redelegate by deactivating first"],
            ["Vote account withdrawn or closed", "None", "After deactivation completes at the epoch boundary", "Withdraw to the wallet, then redelegate if desired"],
            ["Stake deactivated by the system", "None", "After the epoch boundary", "Withdraw the full balance, including rent"]
          ]
        }
      },
      {
        h: "Checking which vote account your stake points at",
        p: [
          "The stake account's data records the voter public key. Compare it with the validator's current vote account on the cluster: <code>solana validators</code> lists vote accounts that still exist. If the stake's voter is not in that list, the vote account was closed or never existed on this cluster."
        ],
        code: {
          lines: [
            "# see your stake accounts and their delegated voter",
            "solana stakes <WALLET> --url mainnet-beta",
            "",
            "# list live vote accounts (a closed one is absent)",
            "solana validators --url mainnet-beta | grep <VOTE_ACCOUNT>",
            "",
            "# deactivate, then after the epoch boundary withdraw all",
            "solana deactivate-stake <STAKE_ACCOUNT> --url mainnet-beta",
            "solana withdraw-stake <STAKE_ACCOUNT> <WALLET> ALL --url mainnet-beta",
            "",
            "# redelegate: withdraw, create a new stake account, delegate to a live validator",
            "solana create-stake-account <NEW_STAKE> <AMOUNT> --url mainnet-beta",
            "solana delegate-stake <NEW_STAKE> <NEW_VOTE_ACCOUNT> --url mainnet-beta"
          ]
        }
      },
      {
        h: "Why it is your call, not a loss",
        p: [
          "Closing a vote account does not give the validator access to your stake. The lamports in a stake account belong to the stake account's authorised withdrawer — your wallet — and only that authority can move them. A closed vote account only stops the delegation from earning.",
          "The usual timeline is the same as any unstake: deactivate the stake account, wait until the end of the epoch, then withdraw the balance to the wallet. The rent deposit held by the stake account returns when the account is emptied and closed."
        ],
        ul: [
          "<b>Check the vote account before delegating.</b> A validator whose vote account is soon to close is not a stable host for a long stake.",
          "<b>Keep the withdraw authority in your own wallet.</b> A stake account whose withdrawer is someone else can only be withdrawn with that key.",
          "<b>Withdraw the full balance.</b> A partial withdraw leaves the stake account open and holds its rent."
        ],
        note: "A validator can also change commission or go delinquent without closing its vote account. Those are different problems: the stake keeps earning nothing while delinquent, and the fix is usually to redelegate."
      }
    ],
    faq: [
      { q: "Did I lose my SOL when the validator closed its vote account?", a: "No. The stake account's lamports belong to its withdraw authority, which is your wallet. The closed vote account only stops rewards; after deactivation you withdraw the full balance to yourself." },
      { q: "How do I redelegate stake from a validator that closed?", a: "Deactivate the stake account, wait for the epoch boundary, withdraw the balance to your wallet, then create a new stake account and delegate it to a validator with an active vote account." },
      { q: "Why was my stake deactivated automatically?", a: "A stake provisioned to a vote account that is withdrawn or closed has no validator left to credit, so it can no longer remain active. The system or the holder deactivates it, and the withdrawal path opens after the epoch boundary." },
      { q: "Can a validator take my stake if it shuts down?", a: "No. The validator has no authority over the stake account. Only the withdrawer recorded on your stake account can move the SOL, and that should be a wallet only you control." }
    ],
    links: [
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Stake deactivation epoch", d: "How the epoch boundary and the warmup and cooldown periods govern stake." },
      { h: "/qa/solana-stake-pool-withdraw-delay.html", t: "Stake pool withdraw delay", d: "How a stake pool, rather than a single validator, delays withdrawal through its own rules." },
      { h: "/glossary/authority-renounced.html", t: "Authority renounced, defined", d: "What it means when an account's authority is set to none, and why it matters here." }
    ]
  }
];
