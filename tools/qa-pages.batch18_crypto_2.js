#!/usr/bin/env node
/* =====================================================================
   Batch 18d (2026-12-20): the final fifteen crypto answers — wallet and
   exchange friction and the security lures around them: Coinbase's
   smart-wallet passkey, Trust Wallet's BNB Beacon Chain migration,
   Exodus Bitcoin fees, Bitget risk control, MEXC's assessment zone,
   HTX KYC withdrawal limits, the Korbit and Coinone KRW rules, EIP-7702
   delegation sweeps, FIFO cost basis, Koinly API sync gaps, fake
   hardware-wallet seeds, clipboard hijackers and the Discord and
   Telegram verification scams. With batch 18c this is the thirty crypto
   pages from 320 to 350.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 1 */
  {
    slug: "crypto-coinbase-wallet-smart-wallet-passkey",
    group: "crypto",
    date: "2026-12-20",
    tag: "Coinbase Wallet · Passkey",
    question: "How does a Coinbase Wallet smart wallet passkey work, and why can't I sign in with it?",
    shortQ: "A Coinbase smart wallet is an ERC-4337 contract account signed by a passkey stored in your device's secure enclave; the passkey is bound to the domain and the device, so a new browser profile, a different device or a cleared credential needs another signer or recovery",
    title: "Coinbase Smart Wallet Passkey Sign-In Fails: Fix | AutoCat",
    desc: "Coinbase Wallet's smart wallet is a contract account signed by a passkey on your device. A missing passkey, another browser profile or a lost device blocks sign-in until you add a signer or recover.",
    keywords: "coinbase smart wallet passkey, coinbase wallet passkey not working, coinbase smart wallet sign in failed, passkey lost coinbase wallet, coinbase smart wallet recovery, erc-4337 coinbase wallet, coinbase passkey different device, coinbase smart wallet add signer",
    lede: "Coinbase Wallet's smart wallet is not a normal Ethereum account with a private key. It is a contract deployed for you (ERC-4337) whose owner is a <b>passkey</b> — the WebAuthn credential unlocked with Touch ID, Face ID, Windows Hello or a PIN — kept by your device or password manager. Signing a transaction means approving it with that passkey, and the passkey only exists where the platform stored it.",
    short: [
      { b: "The passkey is the signer.", t: "Unlike a seed phrase, a smart wallet's key is a passkey credential tied to the domain that created it (keys.coinbase.com); the browser offers it only when that site asks and the credential is on this device or synced." },
      { b: "Passkeys follow the platform.", t: "iCloud Keychain carries them between Apple devices signed into the same account, and Google Password Manager on Android and Chrome; a different browser profile, a different OS or a cleared credential does not see them." },
      { b: "The wallet can have more than one signer.", t: "A smart wallet can add a second passkey or another owner; losing one device is not losing the account as long as a second signer remains or recovery is set up." }
    ],
    blocks: [
      {
        h: "What the browser is doing when you sign in",
        p: [
          "A passkey is a WebAuthn credential: a public/private key pair where the private key stays in the device's secure enclave or password manager. The site's domain is part of what the credential is bound to (the relying party ID), so a passkey created at <code>keys.coinbase.com</code> is only offered on that origin. The wallet uses the passkey's public key to sign a WebAuthn assertion, which the smart contract validates as its owner's signature.",
          "Because the account is a contract, it has no seed phrase to write down. Recovery happens through the signers the contract knows: another passkey, a Coinbase Wallet app device, or an account recovery feature — not through a 12-word phrase."
        ],
        code: {
          lines: [
            "// what a smart-wallet sign-in request looks like (conceptually):",
            "// navigator.credentials.get({",
            "//   publicKey: {",
            "//     challenge: <hash of the user operation>,",
            "//     rpId: 'keys.coinbase.com',",
            "//     allowCredentials: [ { id: <passkey id>, type: 'public-key' } ],",
            "//     userVerification: 'preferred'",
            "//   }",
            "// })",
            "// -> returns a signature the smart account contract verifies",
            "",
            "// if the list of allowCredentials is empty on this device,",
            "// the browser has no matching passkey: wrong profile, device,",
            "// or the passkey was deleted from the password manager"
          ]
        }
      },
      {
        h: "Why the passkey is not being offered",
        table: {
          head: ["Where you are", "Why no passkey", "What to do"],
          rows: [
            ["A different browser profile", "The credential lives in another profile's keychain/password manager", "Switch to the profile/device that created it"],
            ["A different device", "Passkeys sync only within iCloud Keychain / Google Password Manager", "Sign in to the same Apple/Google account, or add a signer on a working device"],
            ["A new OS or browser", "Newer WebAuthn support needed", "Update the browser/OS; try Chrome or Safari"],
            ["Incognito or a site preview", "No stored passkey in that session", "Open the real site in a normal window"],
            ["Cleared credentials / switched password manager", "The passkey record is gone", "Use another passkey signer or the Coinbase Wallet recovery flow"],
            ["Wrong URL (a lookalike)", "The origin does not match the passkey's rpId", "Type the URL yourself; never use a link from a DM"]
          ]
        }
      },
      {
        h: "Protecting the wallet before you need recovery",
        ul: [
          "<b>Add a second passkey.</b> In the smart wallet settings, register a second device as a signer so one lost phone does not lock you out.",
          "<b>Keep the Coinbase Wallet app as a signer.</b> The mobile app can act as a backup signer on the same smart wallet; confirm yours is still enabled.",
          "<b>Back up the address, not a phrase.</b> A smart wallet has no seed phrase; write down its address and which passkeys/signers it has.",
          "<b>Treat any “passkey reset” message as a scam.</b> A site or DM asking you to re-enrol a passkey or type a seed phrase to “fix” the wallet is phishing."
        ]
      }
    ],
    faq: [
      { q: "Does a Coinbase smart wallet have a seed phrase?", a: "No. A Coinbase smart wallet is a contract account whose owner is a passkey (and optionally other signers). Recovery goes through the remaining signers or Coinbase Wallet's recovery, not a 12- or 24-word phrase." },
      { q: "Why doesn't my passkey show up on my new phone?", a: "Passkeys sync only through the platform's own keychain — iCloud Keychain for Apple devices or Google Password Manager for Android/Chrome — signed into the same account. A different platform or account does not see the credential; add a new signer from another signed-in device first." },
      { q: "Can I still use a Coinbase smart wallet without the phone that made it?", a: "Yes, if the smart wallet has a second signer (another passkey or the Coinbase Wallet app) you can still sign in. If it has only the lost passkey, recovery depends on the wallet's recovery options; set up a second signer before that happens." }
    ],
    links: [
      { h: "/qa/crypto-rabby-wallet-simulation-mismatch.html", t: "Rabby wallet simulation mismatch", d: "Another wallet's signing flow where what you see is not what runs." },
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Safe multisig threshold not met", d: "Contract accounts that need the right signer set to approve a transaction." },
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "What a smart account can be asked to approve and when to revoke it." },
      { h: "/errors/wallet-sign-transaction-error.html", t: "Wallet sign transaction error", d: "The generic signing error when the signer refuses or is unavailable." }
    ]
  },

  /* ------------------------------------------------------------------ 2 */
  {
    slug: "crypto-trust-wallet-bnb-beacon-migration",
    group: "crypto",
    date: "2026-12-20",
    tag: "Trust Wallet · BNB",
    question: "How do I migrate my BNB Beacon Chain tokens in Trust Wallet before the chain shuts down?",
    shortQ: "BNB Beacon Chain's BEP-2 tokens had to move to BNB Smart Chain as BEP-20 before the old chain stopped; Trust Wallet can swap BNB and supported tokens while the migration path is open, and after the halt a BEP-2 balance needs the official recovery process with the Beacon Chain address",
    title: "Trust Wallet BNB Beacon Chain Migration: How | AutoCat",
    desc: "BNB Beacon Chain's BEP-2 tokens moved to BNB Smart Chain's BEP-20 as the old chain wound down. Trust Wallet could swap BNB while the bridge was open; after the halt, use Binance's recovery process.",
    keywords: "trust wallet bnb beacon chain migration, bnb bep-2 to bep-20, beacon chain shutdown bnb, trust wallet bnb swap to bep20, bnb beacon chain token recovery, bep2 token migrate trust wallet, bsc bnb migration, bnb chain fusion",
    lede: "BNB Beacon Chain — the chain BNB started on, with <code>bnb1...</code> addresses and BEP-2 tokens — was retired as BNB Chain consolidated on BNB Smart Chain (BSC). Any BNB or token still on Beacon Chain after the halt cannot trade on BSC until it is migrated. Trust Wallet shows both chains in one app, so the first job is telling which one your balance is on.",
    short: [
      { b: "BEP-2 is Beacon Chain, BEP-20 is BSC.", t: "A bnb1... address and the yellow BEP-2 BNB badge are Beacon Chain; 0x... and the BEP-20 badge are BNB Smart Chain. Only BSC is the active chain." },
      { b: "Migrate while the path is open.", t: "Trust Wallet's BNB swap and Binance's migration tools moved BEP-2 BNB to BEP-20 while Beacon Chain was running; a BEP-2 token that has no bridge has to use Binance's recovery for supported tokens." },
      { b: "Keep the Beacon Chain address for recovery.", t: "If a BEP-2 balance is left after the halt, recovery asks for the Beacon Chain address and a BSC destination; without the bnb1 address the balance is hard to claim." }
    ],
    blocks: [
      {
        h: "Which BNB is which",
        table: {
          head: ["Badge", "Chain", "Address", "Status"],
          rows: [
            ["BNB BEP-2 (yellow)", "BNB Beacon Chain", "bnb1...", "Retired — migrate to BEP-20"],
            ["BNB BEP-20 (green)", "BNB Smart Chain (BSC)", "0x...", "Active"],
            ["BEP-2 token", "BNB Beacon Chain", "bnb1...", "Migrate or recover via Binance if supported"],
            ["BEP-20 token", "BNB Smart Chain", "0x...", "Active — check the contract address"]
          ]
        },
        code: {
          lines: [
            "// Trust Wallet: tell the two BNB balances apart",
            "// - open the wallet, search BNB",
            "// - BEP-2: yellow icon, address starts bnb1",
            "// - BEP-20: green icon, address starts 0x",
            "",
            "// while Beacon Chain was live:",
            "//   BNB -> Swap to BEP-20 via Trust Wallet's BNB swap",
            "//   or deposit to Binance -> withdraw on BSC (BEP-20)",
            "",
            "// after the halt, for supported tokens:",
            "//   Binance's BNB Beacon Chain token recovery process",
            "//   needs the bnb1 address + a BSC (0x) destination",
            "",
            "// never trust a 'migration site' from a DM or ad"
          ]
        }
      },
      {
        h: "Why a BEP-2 balance did not move",
        p: [
          "The migration is not automatic. A BEP-2 balance stays on Beacon Chain until someone moves it, and the move was a burn on Beacon Chain plus a mint on BSC through the bridge — not a change of label in the wallet. If you only look at the BEP-20 BNB row in Trust Wallet, the BEP-2 balance is a different asset on a different chain.",
          "For the native BNB coin the migration was the simplest: selling BEP-2 BNB and buying BEP-20 BNB, or the Trust Wallet swap, or the exchange route. For other BEP-2 tokens the bridge existed only for tokens that registered one, and the rest had to be recovered through Binance's process during the support window."
        ]
      },
      {
        h: "Before you trust any migration page",
        ul: [
          "<b>Use only the official path.</b> Trust Wallet's in-app swap, or Binance's published recovery page, is the only place that can move the balance; there is no third-party migration that pays you to move BNB.",
          "<b>Check the destination chain.</b> When an exchange withdrawal offers BNB, pick BEP-20 (BSC) — a BEP-2 deposit after the halt is not credited.",
          "<b>Do not share the bnb1 address's key.</b> Recovery needs the address and a signature from the wallet that owns it, never your recovery phrase sent to a support chat.",
          "<b>Beware airdropped “migration” tokens.</b> Scam tokens appear in the wallet claiming to be a BNB migration; ignore unknown tokens and do not approve them."
        ]
      }
    ],
    faq: [
      { q: "How do I tell if my BNB is BEP-2 or BEP-20?", a: "In Trust Wallet, a BEP-2 balance has the yellow BNB badge and a bnb1... address; a BEP-20 balance has the green badge and a 0x... address on BNB Smart Chain. They are two different chains and only BSC is active." },
      { q: "Can I still migrate BEP-2 tokens after the Beacon Chain halt?", a: "For the native coin the bridge path is closed; tokens the exchange supports can go through Binance's BNB Beacon Chain token recovery process, which asks for the Beacon Chain address and a BSC destination. Unsupported tokens may have no route left." },
      { q: "Does Trust Wallet convert BEP-2 to BEP-20 automatically?", a: "No. The swap was a transaction through the bridge or an exchange deposit; a BEP-2 balance stays on Beacon Chain until it is moved through an official path." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a burn on one chain and a mint on another moves a token." },
      { h: "/qa/crypto-polygon-matic-pol-migration-stuck.html", t: "Polygon MATIC to POL migration stuck", d: "Another chain-wide token migration and where it can stall." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "What happens when a token lands on a chain the receiver does not use." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo missing", d: "The other deposit detail that leaves funds uncredited." }
    ]
  },

  /* ------------------------------------------------------------------ 3 */
  {
    slug: "crypto-exodus-wallet-high-btc-fee",
    group: "crypto",
    date: "2026-12-20",
    tag: "Exodus · Bitcoin fee",
    question: "Why is Exodus quoting such a high Bitcoin network fee, and how do I lower it?",
    shortQ: "Bitcoin fees are set by the mempool and sized in sat/vB by the transaction's inputs and outputs; Exodus's fastest preset follows current block demand, so a busy hour overpays — a custom fee, fewer inputs and a slower confirmation target cut it",
    title: "Exodus High Bitcoin Fee: How to Lower It | AutoCat",
    desc: "Exodus sets its Bitcoin fee from live mempool estimates. In a busy hour the fast preset overpays, and a transaction with many small UTXOs costs more than one with a single input. Use a custom fee.",
    keywords: "exodus high bitcoin fee, exodus bitcoin fee too high, exodus custom fee bitcoin, bitcoin fee sat/vb, exodus btc transaction fee, lower bitcoin transaction fee, utxo consolidate fee, exodus fee slider",
    lede: "A Bitcoin transaction is not charged a dollar amount — it is charged a fee rate in satoshis per virtual byte (sat/vB) multiplied by the transaction's size. Exodus reads the current mempool and offers presets (a fast, normal and slow confirmation target, or a custom rate). A big quote in a busy hour is usually the fast preset plus a transaction with many inputs, not Exodus adding a fee of its own.",
    short: [
      { b: "Fee = rate × size.", t: "The wallet picks a sat/vB rate from the mempool; the transaction's virtual size depends on the number of inputs (UTXOs) it spends and outputs it creates. Many small UTXOs make a bigger, more expensive transaction." },
      { b: "The slider is a confirmation target.", t: "Exodus's fee setting maps to how many blocks you are willing to wait; the fast setting pays for the next block and costs more than a normal or slow one." },
      { b: "A custom fee overrides the preset.", t: "Exodus lets you set a custom sat/vB; a rate around the current mempool's low end still confirms in a few blocks most days and costs a fraction of the fast preset." }
    ],
    blocks: [
      {
        h: "Where the number comes from",
        p: [
          "Every Bitcoin node keeps a mempool of unconfirmed transactions. Miners pick the ones paying the highest fee rate, so the fee needed to confirm soon moves with how full the next blocks are. Wallets query mempool estimators and choose a rate for a target (next block, 3 blocks, 6 blocks, an hour).",
          "The second multiplier is the transaction's size. If you accumulated many small payments, each one is a UTXO that has to be spent as an input, and each input adds roughly 68 vB on a SegWit transaction. Spending five small UTXOs costs about four times more than spending one at the same fee rate."
        ],
        code: {
          lines: [
            "// fee = fee rate (sat/vB) x virtual size (vB)",
            "// 1 input, 2 outputs (SegWit): ~141 vB",
            "// 5 inputs, 2 outputs:         ~413 vB",
            "",
            "// at 20 sat/vB:",
            "141 * 20 = 2,820 sat = 0.0000282 BTC",
            "413 * 20 = 8,260 sat = 0.0000826 BTC",
            "",
            "// at 80 sat/vB:",
            "141 * 80 = 11,280 sat = 0.0001128 BTC",
            "413 * 80 = 33,040 sat = 0.0003304 BTC",
            "",
            "// consolidating small UTXOs in a quiet hour",
            "// makes future sends one input instead of five"
          ]
        }
      },
      {
        h: "How to lower the fee in Exodus",
        table: {
          head: ["Setting", "What it does", "When to use it"],
          rows: [
            ["Fast preset", "Targets the next block", "Only if you need confirmation in minutes"],
            ["Normal preset", "Targets a few blocks", "A good default for most sends"],
            ["Slow / economy", "Targets an hour or more", "Quiet hours; fine for non-urgent sends"],
            ["Custom sat/vB", "You type the rate", "Read the mempool first; a low rate can wait"],
            ["Fewer UTXOs", "Smaller transaction size", "Consolidate at a quiet time, or use a coin-control send"]
          ]
        }
      },
      {
        h: "If a transaction is already sent and stuck",
        p: [
          "A Bitcoin transaction that is not confirming can be sped up by Replace-by-Fee (RBF) if it was marked replaceable. In Exodus, a pending transaction that supports RBF shows a bump-fee option. If it was not replaceable, a child-pays-for-parent (CPFP) transaction from a wallet that supports it can pay a larger fee to pull the parent in.",
          "Never send a second transaction to the same address to “cancel” a pending one; the first can still confirm, and you pay twice. Bump the fee or wait for the mempool to clear."
        ],
        warn: "A “fee” request in a message, a fake Exodus support page or a site offering to “boost” your Bitcoin transaction for a payment is a scam. Fee changes happen only inside the wallet you already own."
      }
    ],
    faq: [
      { q: "Does Exodus charge its own Bitcoin fee?", a: "Exodus's wallet itself does not add a BTC network fee; the fee goes to Bitcoin miners and is your rate times the transaction size. Exodus shows the mempool estimate for the confirmation target you pick." },
      { q: "Why is my Bitcoin fee so high for one small payment?", a: "Because the transaction spends several UTXOs (inputs). At the same fee rate a transaction with five inputs is roughly three to four times the size of a one-input send, so it costs that much more." },
      { q: "What sat/vB should I use?", a: "Look at the current mempool's fee for the confirmation target you are happy with — normal or slow is plenty for most sends. A custom rate at the low end of the normal range still confirms within a few blocks on a normal day." }
    ],
    links: [
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "Why a low-fee transaction sits in the mempool and how long it can take." },
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to bump a stuck transaction's fee and when RBF is unavailable." },
      { h: "/qa/crypto-btc-ordinals-brc20-dust-utxo.html", t: "Bitcoin dust UTXO", d: "The other UTXO trap: too-small outputs that cost more to spend." },
      { h: "/qa/crypto-hardware-wallet-contract-data-disabled.html", t: "Hardware wallet contract data", d: "Sending from a paired hardware wallet when a setting blocks the transaction." }
    ]
  },

  /* ------------------------------------------------------------------ 4 */
  {
    slug: "crypto-bitget-withdrawal-risk-control",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitget · Withdrawal",
    question: "Why is my Bitget withdrawal frozen under risk control, and how do I release it?",
    shortQ: "Bitget's risk-control hold pauses a withdrawal when its system flags a new device, an unusual amount, a mismatched name or a Travel Rule gap; the release runs through identity and source-of-funds verification in the appeal flow",
    title: "Bitget Withdrawal Risk Control Hold: How to Fix | AutoCat",
    desc: "A Bitget withdrawal under risk control is paused by an automated compliance check, not a network failure. Submit the requested identity, address or source-of-funds documents and wait for the review.",
    keywords: "bitget withdrawal risk control, bitget withdrawal frozen, bitget risk control release, bitget withdrawal under review, bitget kyc verification withdrawal, bitget appeal withdrawal, bitget withdrawal pending too long, bitget travel rule",
    lede: "An exchange withdrawal can be stopped by the exchange itself before it ever reaches the blockchain. Bitget labels this a <b>risk control</b> hold: an automated check (or a compliance review) has paused the withdrawal pending proof that the account and destination fit its rules. The crypto is still on Bitget, and the way to release it is the verification request attached to the hold.",
    short: [
      { b: "The hold is on Bitget's side.", t: "No transaction has been broadcast when a Bitget risk-control hold appears; the balance is frozen in place until the exchange releases it." },
      { b: "Common triggers are changes.", t: "A new withdrawal address, a new device or IP, a password or 2FA change, an unusually large amount or a mismatch between the account name and the destination all raise the score." },
      { b: "The fix is the requested verification.", t: "Bitget attaches a list — identity document, selfie, address proof, source of funds, sometimes a video — to the review; submitting that in the app or the support ticket is what releases the hold." }
    ],
    blocks: [
      {
        h: "What raises a Bitget risk score",
        table: {
          head: ["Trigger", "Why it flags", "What releases it"],
          rows: [
            ["First withdrawal to a new address", "A fresh destination is the most common fraud path", "Address-book verification and the hold's identity check"],
            ["New device or country", "A login from an unusual place", "Confirm the login and complete 2FA/session review"],
            ["Large amount or many withdrawals", "Layering pattern", "Source-of-funds documents for the deposit"],
            ["Name mismatch with the destination", "Third-party transfer", "Withdraw to an address in the account owner's name"],
            ["Travel Rule / chain check", "Destination exchange or VASP not verified", "Use a verified address or a supported network"]
          ]
        },
        code: {
          lines: [
            "// what a risk-control request usually asks for:",
            "// - government photo ID (front/back)",
            "// - a selfie holding the ID and today's date",
            "// - proof of address (utility bill, bank statement)",
            "// - source of funds (exchange statement, payslip, contract)",
            "// - a video or screen recording for large amounts",
            "",
            "// before submitting:",
            "// - check the request comes from the official Bitget app or",
            "//   support ticket, not a DM or a Telegram 'support' account",
            "// - never send a password, 2FA code or wallet seed phrase",
            "// - keep the ticket number and the date of each reply"
          ]
        }
      },
      {
        h: "How long it takes and what to do meanwhile",
        p: [
          "A routine automated check can clear in minutes to a day; a compliance review with documents usually takes one to three business days, and a more serious case (mixed deposits, third-party funds) can take longer. Submitting the same document twice does not speed it up; reply once with everything the list names and keep the ticket.",
          "Do not open a second account or move the deposit while the review runs — it looks like an attempt to avoid the check and can extend the hold. If the money is needed elsewhere, ask support in the ticket whether a withdrawal to a verified address in your own name can be prioritised."
        ]
      },
      {
        h: "Avoiding the hold next time",
        ul: [
          "<b>Keep the account name and the destination the same.</b> Withdrawing to a friend's or a third party's exchange account is a standard trigger.",
          "<b>Save withdrawal addresses in the address book.</b> A previously approved address is far less likely to be held than a new one.",
          "<b>Finish KYC before you deposit.</b> A fully verified account has fewer limits and fewer questions when a large withdrawal is made.",
          "<b>Do not travel and trade on a new network.</b> A new country and device on the same day is the classic high-risk combination."
        ],
        warn: "Bitget support never asks for your password, your 2FA code or a wallet recovery phrase in a risk-control review. A “Bitget support” account in Telegram or a DM asking for those is an impersonator."
      }
    ],
    faq: [
      { q: "Is my crypto lost when Bitget puts a withdrawal under risk control?", a: "No. A risk-control hold stops the withdrawal before it is broadcast; the balance stays in your Bitget account pending the review. Submitting the requested documents is what releases it." },
      { q: "How long does Bitget risk control take?", a: "An automated check can clear in minutes to a day. A document review commonly takes one to three business days, depending on how completely you answer the request in one go." },
      { q: "Does withdrawing to a new address always trigger a hold?", a: "Not always, but a first withdrawal to a new address is the most common trigger, especially together with a new device or a large amount. Saved addresses with a matching account name move more smoothly." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-account-under-review-hold.html", t: "Coinbase account under review", d: "The same kind of compliance hold on another exchange and what it asks for." },
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost and reset", d: "When the account-security change itself triggers a withdrawal freeze." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange minimum deposit not credited", d: "A deposit-side reason an account looks unusual." },
      { h: "/qa/crypto-htx-kyc-level-withdraw-limit.html", t: "HTX KYC level withdrawal limit", d: "A withdrawal cap that is a verification tier, not risk control." }
    ]
  },

  /* ------------------------------------------------------------------ 5 */
  {
    slug: "crypto-mexc-assessment-zone-delist",
    group: "crypto",
    date: "2026-12-20",
    tag: "MEXC · Delisting",
    question: "What does it mean when MEXC puts a token in the “assessment zone” or announces a delisting?",
    shortQ: "MEXC's assessment zone flags a listed token whose liquidity, activity or compliance is under review; if the review fails the pair is delisted, trading stops at a published time and withdrawals stay open for a shorter window",
    title: "MEXC Assessment Zone & Delisting: What to Do | AutoCat",
    desc: "An MEXC assessment-zone notice means a token is under review and may be delisted. Trading stops at a published time while withdrawals stay open for a shorter window, so move the asset early.",
    keywords: "mexc assessment zone, mexc delisting, mexc delist token, mexc assessment zone meaning, mexc withdrawal after delisting, mexc delisting announcement, mexc hide token, mexc delist date",
    lede: "MEXC regularly reviews its listed tokens and publishes notices for ones that fail its listing standards: thin liquidity, little trading activity, a compliance or security issue. A token placed in the <b>assessment zone</b> is on notice — it may be removed if the problem is not fixed. If it is removed, the exchange gives a trading halt date and a separate (earlier) withdrawal deadline.",
    short: [
      { b: "Assessment zone is a warning, not a removal.", t: "The notice says MEXC is reviewing the token; some tokens leave the zone after improving, others are delisted after the review window." },
      { b: "Trading stops before withdrawals.", t: "The announcement gives a time when the pair stops trading and a later deadline for withdrawals; after that the token cannot be withdrawn through MEXC." },
      { b: "Your balance stays until the deadline.", t: "The tokens are still in your MEXC account during the notice; nothing moves automatically, so the deadline is yours to act on." }
    ],
    blocks: [
      {
        h: "What an assessment-zone notice contains",
        table: {
          head: ["Item in the notice", "What it means", "What you should do"],
          rows: [
            ["Assessment zone / monitoring tag", "The token is under review, trading continues", "Decide whether to sell, withdraw or wait"],
            ["Delisting date and time", "Trading of the pair stops", "Close the position before the halt"],
            ["Withdrawal deadline", "Last time to withdraw the token from MEXC", "Withdraw to a wallet or another exchange before this"],
            ["Reason", "Liquidity, activity, compliance or project request", "Check the project's own announcement for a migration path"],
            ["Trading pair removed", "Only that pair, not necessarily every pair", "Check whether another pair for the token still trades"]
          ]
        },
        code: {
          lines: [
            "// where to find it:",
            "// MEXC app / site -> Announcements -> Delisting / Assessment Zone",
            "// (the notice lists the token, trading halt time and withdrawal deadline)",
            "",
            "// to move the asset before the deadline:",
            "// 1. check the token's network is open for withdrawal on MEXC",
            "// 2. withdraw to a wallet that actually holds that token",
            "//    (not every wallet supports every network's token)",
            "// 3. confirm the withdrawal is processed, don't leave it pending",
            "",
            "// a token with no open network has no withdrawal route;",
            "// consider selling to USDT before the trading halt instead"
          ]
        }
      },
      {
        h: "Why tokens enter the assessment zone",
        ul: [
          "<b>Thin liquidity.</b> The pair's depth falls below what the exchange requires for a listed market.",
          "<b>Low activity.</b> Weeks of almost no trades make the listing a cost without a market.",
          "<b>Compliance or security.</b> A regulatory flag, a contract issue, a renamed or forked token.",
          "<b>Project request.</b> Some delistings are requested by the project itself, often ahead of a migration.",
          "<b>Supply or network change.</b> A chain migration or contract swap can make the old token untradeable."
        ]
      },
      {
        h: "What to do with an assessment-zone or delisted token",
        p: [
          "Read the announcement carefully for two different times: the trading halt and the withdrawal deadline. Selling before the halt is one route if the token has a buyer and the network is open; withdrawing to a self-custody wallet is the other. If the network listed on MEXC is closed for maintenance, the token cannot leave and selling before the halt is the only option.",
          "If the token is on a chain you do not use, check the withdrawal network before you send: an address on the wrong chain strands the tokens. For a small or illiquid token, the withdrawal fee can be larger than the remaining value, so compare the fee with what you are moving."
        ]
      }
    ],
    faq: [
      { q: "Does an MEXC assessment-zone notice mean the token is delisted?", a: "No. The assessment zone is a review notice: trading continues while MEXC monitors the token, and some tokens leave the zone. A delisting announcement is a separate notice with a halt time and a withdrawal deadline." },
      { q: "What happens to my tokens if MEXC delists the token?", a: "They stay in your MEXC account until the withdrawal deadline in the notice. Withdraw them to a wallet or another exchange before that deadline; after it the token cannot be withdrawn through MEXC." },
      { q: "Can I still withdraw a delisted token after trading stops?", a: "Usually yes, until the separate withdrawal deadline, as long as the token's network is open. Trading stops first; withdrawals stop later. Missing that second deadline is what strands the asset." }
    ],
    links: [
      { h: "/qa/crypto-gateio-startup-kyc-restricted.html", t: "Gate.io Startup KYC restricted", d: "Another exchange where a listing or account restriction blocks activity." },
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance network congestion", d: "When a withdrawal network is paused and a token cannot leave." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Recover crypto sent to a wrong address", d: "Why checking the network and address before withdrawing matters." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "What to know if the delisted token has to move to another chain." }
    ]
  },

  /* ------------------------------------------------------------------ 6 */
  {
    slug: "crypto-htx-kyc-level-withdraw-limit",
    group: "crypto",
    date: "2026-12-20",
    tag: "HTX · KYC",
    question: "Why does HTX limit my withdrawal because of my KYC verification level?",
    shortQ: "HTX sets daily withdrawal caps by verification tier: a basic or unverified account can withdraw only a small daily amount in crypto, and larger amounts or fiat need the advanced identity verification tier",
    title: "HTX KYC Level Withdrawal Limit: How to Raise It | AutoCat",
    desc: "HTX (Huobi) ties withdrawal limits to KYC levels. A basic level has a low 24-hour crypto cap and no fiat, while an advanced level unlocks larger limits; finish the level matching your amount.",
    keywords: "htx kyc level withdrawal limit, htx huobi withdrawal limit, htx verify identity withdrawal, htx kyc basic advanced, htx 24 hour withdrawal limit, htx increase withdrawal limit, htx fiat verification, huobi kyc level",
    lede: "HTX (formerly Huobi) limits how much an account can withdraw in a day based on how thoroughly it has verified its identity. A freshly registered or basic-level account has a small 24-hour crypto limit and no fiat access; the larger limits sit behind the advanced KYC tier. The limit is a tier setting, not a hold on your account.",
    short: [
      { b: "Limits follow the KYC tier.", t: "HTX's verification levels each carry a different daily withdrawal cap in BTC-equivalent terms; the cap is shared across assets, not per coin." },
      { b: "Basic has a low cap and no fiat.", t: "An unverified or basic account can withdraw only a small amount of crypto each day and cannot use fiat deposits or withdrawals." },
      { b: "Advanced unlocks higher limits.", t: "Submitting the advanced documents (government ID, selfie, address proof) raises the cap and enables fiat and larger transfers; some regions add further steps." }
    ],
    blocks: [
      {
        h: "How the HTX withdrawal cap is counted",
        p: [
          "HTX expresses the daily limit in a BTC-equivalent value across all assets. Withdrawing 1,000 USDT and 0.01 BTC on the same day counts both toward the same 24-hour cap. The cap resets on a rolling 24-hour basis or at a fixed time shown in the account's verification page, depending on the level.",
          "The verification level also decides whether fiat is available at all and how much. A basic account is intended for small amounts and demo use; the advanced tier is what unlocks everyday exchange use, and an institutional tier exists for businesses."
        ],
        code: {
          lines: [
            "// where to see your tier and cap:",
            "// HTX -> Account -> Verification / Security -> KYC level",
            "// the page prints the 24h withdrawal limit for your level",
            "",
            "// to raise it:",
            "// 1. complete the next verification tier (ID + selfie + address)",
            "// 2. wait for review (usually minutes to a business day)",
            "// 3. bind the security items the page lists (2FA, email, anti-phishing)",
            "",
            "// if you are under a temporary hold:",
            "// that is a risk review, not the KYC cap",
            "// (HTX labels it separately in the withdrawal screen)"
          ]
        }
      },
      {
        h: "Why a withdrawal is refused despite the tier",
        table: {
          head: ["Message", "Cause", "Fix"],
          rows: [
            ["Exceeds 24h withdrawal limit", "Tier cap reached across all assets", "Wait for the reset or raise the KYC tier"],
            ["Fiat withdrawal unavailable", "Basic tier has no fiat", "Complete the advanced tier"],
            ["Verification required to withdraw", "Account not yet at the level the amount needs", "Finish the KYC level shown"],
            ["Withdrawal under review", "Risk control, not KYC", "Answer the verification request in the ticket"],
            ["2FA required", "Security binding missing", "Enable Google Authenticator or the required factor"]
          ]
        }
      },
      {
        h: "Finishing the advanced tier smoothly",
        ul: [
          "<b>Match the name everywhere.</b> The ID, the bank or payment method and the account name must be the same; a mismatch sends the review back.",
          "<b>Use a clear photo.</b> The ID photo and selfie are rejected most often for glare, a cropped edge or a face partly covered.",
          "<b>Give a real address proof.</b> A bank statement or utility bill with the account holder's name and address, recent enough for the exchange's window.",
          "<b>Do the security bindings first.</b> 2FA, email and anti-phishing code are usually prerequisites before the advanced tier can be used for withdrawals."
        ]
      }
    ],
    faq: [
      { q: "What is the HTX withdrawal limit for an unverified account?", a: "HTX gives an unverified or basic account a small daily crypto cap and no fiat access. The exact figure is shown in your account's verification page, because HTX adjusts it by region and tier." },
      { q: "Does the HTX daily limit apply per coin?", a: "No. It is a combined cap in BTC-equivalent value across all assets; withdrawals of different coins on the same day add up against the same 24-hour limit." },
      { q: "How long does HTX KYC take?", a: "A standard identity review is often minutes to a few hours, and a document review can take up to a business day when the uploads need a second look. Submitting clear photos with a matching name avoids a resubmission." }
    ],
    links: [
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "A Korean exchange document rule that stops a deposit before it credits." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "An address registration rule that limits where funds can go." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange minimum deposit not credited", d: "A deposit that is under the exchange's minimum for the asset." },
      { h: "/qa/crypto-bitget-withdrawal-risk-control.html", t: "Bitget withdrawal risk control", d: "The other kind of withdrawal pause: a risk review rather than a cap." }
    ]
  },

  /* ------------------------------------------------------------------ 7 */
  {
    slug: "crypto-korbit-travel-rule-whitelist",
    group: "crypto",
    date: "2026-12-20",
    tag: "Korbit · Travel Rule",
    question: "Why can't I withdraw from Korbit to an external wallet without registering it first?",
    shortQ: "Korbit applies Korea's Travel Rule to every virtual-asset withdrawal: the destination address must be registered as a verified whitelist address or a same-name own wallet before funds can leave, and a new address takes time to approve",
    title: "Korbit Travel Rule Whitelist: Why Withdrawals Wait | AutoCat",
    desc: "Under Korea's Travel Rule, Korbit can send only to an address registered and verified as your own wallet or a whitelisted one. An unregistered address is blocked until the review completes.",
    keywords: "korbit travel rule, korbit whitelist address, korbit withdrawal blocked, korbit external wallet registration, korea travel rule crypto exchange, korbit withdraw to metamask, korbit address verification, korbit own wallet",
    lede: "Korea's Travel Rule requires a domestic virtual-asset exchange to know who is on both sides of a transfer: the sender and the recipient. For a Korbit withdrawal to a self-custody wallet that means the address has to be registered in your account and verified before it can receive funds. A fresh address that you have not registered is blocked at the withdrawal step.",
    short: [
      { b: "Every external withdrawal needs a registered address.", t: "Korbit blocks a withdrawal to an address that is not in your registered whitelist or not verified as your own wallet; adding it starts a review." },
      { b: "Own wallet verification is by proof.", t: "For a personal wallet the exchange proves ownership with a small deposit, a signature or a challenge; for an exchange wallet it checks that the destination is a Travel Rule-compatible VASP." },
      { b: "A new address is not instant.", t: "The review runs after you add the address, so withdrawing on the day you add it is the usual reason the transfer is refused." }
    ],
    blocks: [
      {
        h: "What Korbit checks before a withdrawal",
        table: {
          head: ["Destination", "What Korbit needs", "Typical wait"],
          rows: [
            ["Your own self-custody wallet", "Address registered and ownership proven (deposit or signature)", "Hours to about a day after the proof"],
            ["Another Korean exchange", "Destination is a domestic VASP with Travel Rule data", "Usually quick once the exchange is recognised"],
            ["An overseas exchange", "The exchange must be a verifiable Travel Rule counterparty", "May be unsupported or take longer"],
            ["An unregistered address", "Nothing — it is blocked", "Register it first"],
            ["A wallet you just added", "Review in progress", "Wait for approval before withdrawing"]
          ]
        },
        code: {
          lines: [
            "// registering an external wallet on Korbit:",
            "// 1. Account -> Withdrawal addresses -> Add address",
            "// 2. pick the coin and the network (wrong network = wrong address)",
            "// 3. paste the address; for your own wallet, follow the",
            "//    ownership proof step (small deposit or signed challenge)",
            "// 4. wait for the address to show 'verified' / 'registered'",
            "// 5. withdraw to the verified address only",
            "",
            "// if you send the wrong coin/network to that address anyway,",
            "// Korbit cannot recover funds sent on a mis-matched network"
          ]
        }
      },
      {
        h: "Why the address verification takes time",
        p: [
          "An exchange can compare two exchange wallets' data automatically. A self-custody wallet has no institution behind it, so the exchange needs evidence that you control the private key. That proof is either a tiny deposit from the wallet back to your exchange account or a signature over a message the exchange gives you; once matched, the address is marked as yours.",
          "A brand-new address added right before a withdrawal is almost always held. Add the address, complete the proof, and wait until the account marks it verified. If the destination is an overseas exchange or a service that does not participate in the Travel Rule, Korbit may not be able to accept it at all."
        ]
      },
      {
        h: "Sending to a friend or another person's wallet",
        p: [
          "A withdrawal to someone else's personal wallet is the hardest case: the exchange cannot verify that the owner matches your account, and the Travel Rule expects identity data on the beneficiary. Many Korean exchanges block third-party personal wallets outright, and Korbit is no exception.",
          "For ordinary trading, keep one or two verified wallets (your own cold or hot wallet, and an exchange in your own name) on the whitelist and withdraw to those. A new address for one transfer is where most blocked withdrawals come from."
        ]
      }
    ],
    faq: [
      { q: "Why does Korbit block my withdrawal to MetaMask?", a: "Because the MetaMask address is not registered and verified in your Korbit account. Under Korea's Travel Rule, an external withdrawal needs a registered address and, for a personal wallet, proof that you own it." },
      { q: "How do I verify ownership of a Korbit withdrawal address?", a: "Korbit gives you a proof step — typically a small deposit from the wallet back to your account or a signed message. Complete it after adding the address, then wait until the address is marked verified before withdrawing." },
      { q: "Can I withdraw to another exchange from Korbit?", a: "Yes if that exchange is a Travel Rule-compatible Korean or overseas VASP that Korbit recognises. Withdrawals to an overseas exchange that does not exchange Travel Rule data may not be supported." }
    ],
    links: [
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "The deposit-side rule on another Korean exchange and how to clear it." },
      { h: "/qa/crypto-bithumb-travel-rule-metamask-verify.html", t: "Bithumb Travel Rule MetaMask verify", d: "Verifying a self-custody wallet for a Travel Rule withdrawal on Bithumb." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "The registered-address model on a second Korean exchange." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange memo missing", d: "A missing tag or memo that leaves a deposit uncredited." }
    ]
  },

  /* ------------------------------------------------------------------ 8 */
  {
    slug: "crypto-coinone-kakao-bank-limit-krw",
    group: "crypto",
    date: "2026-12-20",
    tag: "Coinone · KRW",
    question: "Why is there a KakaoBank KRW deposit or withdrawal limit on Coinone, and how do I lift it?",
    shortQ: "Coinone partners with KakaoBank for real-name KRW accounts, and a new or lightly verified account has a daily deposit and withdrawal cap; raising it needs the exchange's extra identity checks and a linked real-name account",
    title: "Coinone KakaoBank KRW Limit: Why and How to Lift | AutoCat",
    desc: "Coinone's KRW deposits and withdrawals go through a KakaoBank real-name account tied to your verified identity. New or lower-tier accounts carry daily caps; extra checks raise the limit.",
    keywords: "coinone kakao bank limit, coinone krw deposit limit, coinone withdrawal limit krw, coinone kakao bank account, coinone real name account, coinone verification limit, coinone 1 million limit, korea exchange krw limit",
    lede: "Korean exchanges do not hold customer won in a generic account: each user has a real-name virtual account at a partner bank, and deposits and withdrawals move between that bank account and the exchange account under the same verified name. Coinone's partner is KakaoBank, and a new account or a lower verification tier has a daily cap that the exchange applies before the bank's own limit.",
    short: [
      { b: "The account is KakaoBank-backed.", t: "Coinone issues a real-name KRW virtual account through KakaoBank; only a bank account in the same verified name can send to or receive from it." },
      { b: "New accounts have a daily cap.", t: "A newly opened or partially verified account is limited in how much KRW it can deposit or withdraw per day; the cap is shown in Coinone's verification screen." },
      { b: "Extra verification raises it.", t: "Lifting the cap needs the exchange's additional checks — usually identity, occupation or source of funds, and a linked account in your own name." }
    ],
    blocks: [
      {
        h: "Why the KRW cap exists",
        p: [
          "Korea's real-name system makes the exchange and the bank jointly responsible for the account's identity. A new account is a higher risk until it has a transaction history and a completed verification, so exchanges start with a low daily limit and raise it as the account proves itself.",
          "The limit is per day and can apply separately to deposits and withdrawals. It is not a fee and not a network issue: a deposit over the cap is returned to the sending bank account, and a withdrawal over it is simply not available in the app."
        ],
        code: {
          lines: [
            "// what to check in the Coinone app:",
            "// 1. My page -> Verification / account status -> current tier",
            "//    and the daily KRW deposit / withdrawal limit",
            "// 2. the KakaoBank account number issued to your name",
            "// 3. whether 'additional verification' is pending",
            "",
            "// to raise the limit:",
            "// - complete the extra verification the app offers",
            "// - make sure the sending bank account name is the same",
            "// - after approval, the limit updates in the account screen",
            "",
            "// deposits over the cap are returned by the bank,",
            "// typically within a business day"
          ]
        }
      },
      {
        h: "Why a KRW deposit or withdrawal is refused",
        table: {
          head: ["What you see", "Cause", "Fix"],
          rows: [
            ["Deposit returned to sender", "Over the daily limit or a mismatched name", "Check the cap and use the same-name bank account"],
            ["Withdrawal button disabled", "Verification tier or limit reached", "Wait for the reset or complete the additional verification"],
            ["Bank says account not found", "Wrong KakaoBank virtual account", "Copy the account from the Coinone app, not an old note"],
            ["Name mismatch", "The bank account is not the account holder", "Only a same-name bank account can transfer"],
            ["Limit lowered recently", "A bank or exchange policy change", "Read the notice in the app; the new cap applies going forward"]
          ]
        }
      },
      {
        h: "Keeping the KRW account in good standing",
        ul: [
          "<b>Use the same name everywhere.</b> A bank account in a family member's name cannot fund your Coinone account.",
          "<b>Don't split deposits to dodge the cap.</b> Several transfers to the same virtual account on one day still add up to the daily limit and can trigger a review.",
          "<b>Keep the KakaoBank details current.</b> If the linked bank account changes, update it on Coinone before transferring.",
          "<b>Watch Korean policy notices.</b> Bank and exchange caps change by government guidance; the figure in the app is the one that applies."
        ]
      }
    ],
    faq: [
      { q: "Why is Coinone's KRW deposit limited to a small daily amount?", a: "A new or partially verified Coinone account starts with a daily cap tied to its verification tier and the KakaoBank real-name account. The cap rises after the exchange's additional identity checks are completed." },
      { q: "Can I use a different bank account to deposit to Coinone?", a: "Only a bank account in the same verified name can transfer to your Coinone KakaoBank virtual account. A third party's transfer is returned or held for review." },
      { q: "How do I raise my Coinone KRW withdrawal limit?", a: "Complete the additional verification Coinone offers in its account or verification screen (identity, occupation or source of funds as asked) and keep a linked bank account in your own name. The new limit appears in the account once approved." }
    ],
    links: [
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange memo missing", d: "A missing memo or tag that leaves a transfer uncredited on a Korean exchange." },
      { h: "/qa/crypto-upbit-travel-rule-deposit-blocked.html", t: "Upbit Travel Rule deposit blocked", d: "The deposit rule that stops a transfer before it credits." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange minimum deposit not credited", d: "Another deposit-side reason the balance does not appear." },
      { h: "/qa/crypto-korbit-travel-rule-whitelist.html", t: "Korbit Travel Rule whitelist", d: "The withdrawal-address registration rule on another Korean exchange." }
    ]
  },

  /* ------------------------------------------------------------------ 9 */
  {
    slug: "crypto-eip-7702-delegation-phishing-sweep",
    group: "crypto",
    date: "2026-12-20",
    tag: "EIP-7702 · Security",
    question: "What is an EIP-7702 delegation sweep, and how do I revoke a malicious delegation?",
    shortQ: "EIP-7702 lets an ordinary Ethereum account set code that points at a smart-contract implementation; a phishing signature can delegate your wallet to a drainer that sweeps every asset that arrives, until you sign a new authorization that clears the delegation",
    title: "EIP-7702 Delegation Phishing Sweep: How to Revoke | AutoCat",
    desc: "EIP-7702 lets an Ethereum account delegate its code to a contract. A malicious 7702 signature turns the victim's address into a drainer that sweeps incoming funds until the delegation is reset.",
    keywords: "eip-7702 scam, eip-7702 delegation phishing, eip 7702 sweep, eip7702 revoke delegation, metamask eip-7702, 7702 authorization signature, eip-7702 drainer, ethereum set code phishing",
    lede: "EIP-7702 (shipped with Pectra in 2025) lets an ordinary Ethereum account behave like a smart account: the owner signs an authorization that sets the account's code to point at a contract implementation. It is powerful and also easy to abuse — a phishing site that gets you to sign a 7702 authorization can point your address at a contract that drains every token or ETH that lands there.",
    short: [
      { b: "7702 is a signature, not a transaction.", t: "The attacker does not need your private key: a signed authorization tuple (chain id, contract address, nonce) lets anyone submit it and set your account's code to the chosen implementation." },
      { b: "A drainer implementation sweeps on arrival.", t: "Once your account delegates to a malicious contract, any ETH or token you send to it can be forwarded to the attacker automatically — including deposits meant to recover or pay gas." },
      { b: "Revoking is another 7702 authorization.", t: "Sign a new authorization with a higher nonce that delegates to a benign address (or the zero address, which clears the delegation); tools such as revoke.cash and some wallets can build it." }
    ],
    blocks: [
      {
        h: "How the delegation is stored and why it is dangerous",
        p: [
          "An EIP-7702 authorization is signed by the account's key and then applied by a type-4 transaction. Applying it writes a small delegation designator into the account's code: <code>0xef0100</code> followed by the 20-byte address of the implementation contract. From then on, calls to your address are executed by that contract's code.",
          "A benign implementation is a smart-account wallet with its own validation (your key must approve each call). A malicious one has no real validation: it forwards whatever is sent to it, or drains the account's existing balances, the moment the delegation is active. A victim who sends ETH to pay for a recovery transaction may just fund the attacker."
        ],
        code: {
          lines: [
            "// EIP-7702 delegation designator in the account's code:",
            "//   0xef0100 || <20-byte implementation address>",
            "",
            "// the signed authorization tuple:",
            "// [ chain_id, address, nonce, y_parity, r, s ]",
            "// - chain_id: 0 means valid on any chain",
            "// - address:  the implementation to delegate to",
            "// - nonce:    the account's nonce at signing",
            "",
            "// how to check your address:",
            "// - Etherscan / a block explorer: code tab of your address",
            "//   shows 0xef0100... if a delegation is active",
            "// - revoke.cash / wallet settings: 'Delegation' tab",
            "",
            "// to clear: sign a fresh authorization with nonce > last",
            "// and address = 0x0000000000000000000000000000000000000000",
            "// (or the delegator's own benign implementation)"
          ]
        }
      },
      {
        h: "What a malicious signature looked like",
        table: {
          head: ["Prompt you saw", "What it really was", "What to do"],
          rows: [
            ["“Verify wallet / claim airdrop”", "An authorization signing 7702", "Never sign an authorization from an unknown site"],
            ["“Enable smart wallet features”", "A 7702 delegation to their contract", "Close the site; check your code tab"],
            ["A signature with chain id 0", "An authorization valid on every chain", "Refuse it; a 7702 authorization is visible as a tuple, not a plain message"],
            ["“Upgrade your account” from a DM", "Social-engineering to a drainer site", "Use only your wallet's own upgrade flow"],
            ["Wallet warned “Set code” / “Authorization”", "The wallet is telling you it is a 7702 signature", "Read the contract address and refuse if unknown"]
          ]
        }
      },
      {
        h: "Revoking and recovering safely",
        ol: [
          "Move to a device you trust (not the one that visited the phishing site) and open a block explorer to check your address's code for a <code>0xef0100</code> delegation.",
          "Use a reputable revoke tool (for example revoke.cash) or your wallet's own 7702 screen to sign a fresh authorization with a higher nonce that clears the delegation (address zero or your own safe implementation).",
          "Do not send new ETH or tokens to the compromised address before the delegation is cleared — any deposit may be swept immediately.",
          "Once cleared, create a new wallet and move the remaining assets there; a wallet whose key signed a malicious authorization should be considered exposed.",
          "If the delegation cannot be cleared because the account has no ETH to pay gas, use a tool that can sponsor or bundle the clearance transaction rather than sending ETH to a drainer."
        ],
        warn: "Only the account's own key can clear a 7702 delegation; no support agent or “security team” can revoke it for you. Anyone asking for a fee or a seed phrase to remove a delegation is running the same scam again."
      }
    ],
    faq: [
      { q: "What is an EIP-7702 delegation in plain terms?", a: "It is permission for another contract's code to run at your Ethereum address. You sign an authorization setting an implementation address, and the network writes it into your account's code so your address behaves like a smart account." },
      { q: "How can I tell if my wallet has a 7702 delegation?", a: "Open your address on a block explorer and look at the Code tab: an active delegation begins with 0xef0100 followed by a 20-byte address. Revoke tools such as revoke.cash also list an EIP-7702 delegation section." },
      { q: "Can a 7702 delegation be revoked?", a: "Yes. Sign a new 7702 authorization with a nonce higher than the last one, pointing at the zero address (or your own benign implementation). It overwrites the delegation, and after that calls to your address are normal again." }
    ],
    links: [
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "Another wallet-drainer trick that relies on a lookalike address." },
      { h: "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", t: "setApprovalForAll NFT drainer", d: "How an NFT approval drains a wallet and how to revoke it." },
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Revoke an unlimited token approval", d: "The approval side of wallet hygiene after a drainer visit." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Solana wallet drainer signatures", d: "Reading a signature request before approving it, on Solana." }
    ]
  },

  /* ------------------------------------------------------------------ 10 */
  {
    slug: "crypto-crypto-tax-fifo-cost-basis-error",
    group: "crypto",
    date: "2026-12-20",
    tag: "Crypto tax · Cost basis",
    question: "Why is my crypto tax cost basis wrong when I use FIFO?",
    shortQ: "FIFO matches each sale to the oldest lots you still hold, including lots bought on another exchange or wallet; a missing transfer, a fee booked on the wrong side or a pooled average cost instead of per-lot dates turns the basis into the wrong number",
    title: "Crypto Tax FIFO Cost Basis Wrong: Common Errors | AutoCat",
    desc: "FIFO values a sale from the oldest coins you still hold. Software gets it wrong when wallet transfers are double-counted, fees are ignored, or pooled cost replaces per-lot dates and costs.",
    keywords: "crypto tax fifo cost basis, fifo cost basis wrong, crypto cost basis error, coin tracking fifo, crypto tax missing cost basis, crypto transfer double counted tax, swap fee cost basis, crypto tax software basis wrong",
    lede: "FIFO — first in, first out — is the default cost-basis method in most crypto tax rules: when you sell, the coins sold are the oldest ones you still hold, so the gain is the sale price minus what those oldest lots cost. Getting the right number depends on the software knowing every lot, every transfer and every fee; a single missing bridge or double-counted withdrawal shifts the whole chain of basis calculations.",
    short: [
      { b: "Transfers are not sales.", t: "Moving a coin between your own wallets or exchanges does not realise a gain, but the software has to link the sending and receiving records; if it treats them as two separate events the basis is lost or counted twice." },
      { b: "Fees change the basis.", t: "A fee paid in the asset you acquired adds to its cost basis; a fee paid in another asset is usually a disposal of that asset with its own gain. Booking it on the wrong side shifts every later lot." },
      { b: "Swap and staking entries need values.", t: "A crypto-to-crypto swap is two disposals (sell one, buy the other) at the market value on the date; a staking or airdrop reward is income at receipt value and becomes the basis of that coin." }
    ],
    blocks: [
      {
        h: "How FIFO walks your lots",
        p: [
          "Imagine three buys of 1 ETH at $1,000, $2,000 and $3,000, then a sale of 1.5 ETH at $4,000. FIFO sells the whole first lot ($1,000) and half of the second ($2,000), so the basis is $1,000 + $1,000 = $2,000 and the gain is $6,000 − $2,000 = $4,000. If one of those buys is missing from the import, the software takes a different lot and the gain changes.",
          "The same logic applies to tokens: a buy and a sell of the same ticker on two chains may be different contracts. A token called ABC on Ethereum and an ABC on BSC are separate lots, and a bridge that outputs a wrapped version is a new lot, not the same one."
        ],
        code: {
          lines: [
            "// FIFO lot ledger (buy lots in date order)",
            "lots = [",
            "  { date: '2026-01-10', qty: 1.0, cost: 1000 },",
            "  { date: '2026-02-10', qty: 1.0, cost: 2000 },",
            "  { date: '2026-03-10', qty: 1.0, cost: 3000 },",
            "]",
            "// sell 1.5 on 2026-06-01 at 4000:",
            "// take 1.0 from lot 1  -> basis 1000",
            "// take 0.5 from lot 2  -> basis 1000",
            "// proceeds 6000, basis 2000, gain 4000",
            "",
            "// the most common import mistakes:",
            "// - a wallet-to-wallet transfer entered as a sell + buy",
            "// - an exchange withdrawal with a fee not linked to the deposit",
            "// - a bridge or wrapped token treated as a taxable swap",
            "// - a missing CSV for the oldest year, so early lots vanish"
          ]
        }
      },
      {
        h: "The errors that move the basis most",
        table: {
          head: ["Error", "What it does to the number", "How to check"],
          rows: [
            ["Missing early history", "Oldest lots disappear; software uses too-new cost", "Import the earliest year's CSV; check lots before the first sale"],
            ["Double-counted transfer", "Withdrawal recorded as a sale and the deposit as a new buy", "Mark transfers between own wallets as transfers, not trades"],
            ["Fee on the wrong side", "Basis too low (or too high) and a phantom disposal", "Check one trade with a fee and follow it through to the gain"],
            ["Average cost mistaken for FIFO", "Every sale uses a pooled cost instead of the oldest lot", "Look at the method setting in the tax report; FIFO is per lot"],
            ["Staking / airdrop missing", "Income and its new basis are both missing", "Add reward income at receipt value and cost basis"],
            ["Wrapped or bridged token merged", "A bridge treated as a taxable swap or as the same lot", "Check the token contract and the bridge transaction"]
          ]
        }
      },
      {
        h: "A clean FIFO report in practice",
        ul: [
          "<b>Import every year from every venue.</b> Exchanges, wallets, DeFi positions and bridges — the oldest years matter most for FIFO.",
          "<b>Label own transfers.</b> Mark wallet-to-wallet and exchange-to-exchange moves as internal transfers so they do not create a sale and a new buy.",
          "<b>Use the exact date and time.</b> Lots acquired on the same day order by time; a date-only import can sort them differently from the actual trade order.",
          "<b>Keep the fee visible.</b> Make sure fees are either added to basis or recorded as a disposal of the asset they were paid in.",
          "<b>Reconcile the first sale.</b> Pick your first sale of the year and trace which lots FIFO consumed; if that one is right, the rest of the chain usually is too."
        ]
      }
    ],
    faq: [
      { q: "Does FIFO include coins I bought on another exchange?", a: "Yes. FIFO is over all the lots of that asset you still hold, wherever they are — an older buy on another exchange or wallet is consumed before a newer one. If the import is missing that venue, the report uses the wrong lots." },
      { q: "Are transfers between my own wallets taxable?", a: "Usually no. Moving the same asset between wallets you control is a transfer, not a disposal, but the cost basis travels with the coins. The software needs the withdrawal and the deposit linked as one transfer or it will create a false sale and a false buy." },
      { q: "How are fees treated under FIFO?", a: "A fee paid in the asset you are buying is normally added to its cost basis; a fee paid in a different asset is a disposal of that asset at market value. Either way the fee has to be recorded on the right side of the trade." }
    ],
    links: [
      { h: "/qa/crypto-koinly-api-sync-missing-tx.html", t: "Koinly API sync missing transactions", d: "Why a tax tool misses transactions and how to fill the gaps before FIFO runs." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo missing", d: "A deposit gap that leaves history incomplete for a tax import." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "A stuck transfer that shows up twice or not at all in a tax import." },
      { h: "/glossary/token-decimals.html", t: "Token decimals, defined", d: "Why the raw amount in an export is not the human amount a tax report needs." }
    ]
  },

  /* ------------------------------------------------------------------ 11 */
  {
    slug: "crypto-koinly-api-sync-missing-tx",
    group: "crypto",
    date: "2026-12-20",
    tag: "Koinly · API sync",
    question: "Why are transactions missing after Koinly's API sync, and how do I fix it?",
    shortQ: "Koinly's API sync reads only the rows the exchange or wallet connection exposes and up to the window the venue allows; an unlisted token, a chain not covered or a stale read-only key leaves transactions out, so a CSV import or a wallet address is needed",
    title: "Koinly API Sync Missing Transactions: Causes | AutoCat",
    desc: "Koinly pulls history from exchange APIs, wallet addresses and CSV uploads. Missing transactions usually mean an API history window, an unsupported chain or a venue that needs a manual export.",
    keywords: "koinly missing transactions, koinly api sync not working, koinly missing trades, koinly wallet sync missing, koinly csv import missing, koinly api key permissions, koinly tax report incomplete, koinly add missing transaction",
    lede: "Koinly builds your tax report from transactions it collects by three routes: an API key for an exchange, a public wallet address, and CSV files you upload. An API sync can only return what the exchange's API exposes — often a limited history window or not every product — and a wallet sync reads only the chains and tokens its indexer knows. Missing rows are almost always one of those limits.",
    short: [
      { b: "An exchange API shows a window.", t: "Many exchange keys return only a recent range of trades, and some products (savings, bots, futures P&L, card purchases) are separate endpoints; older history needs a CSV export." },
      { b: "Wallet sync reads a public index.", t: "An address sync works for the chains Koinly supports, but a contract, an unlisted token or an L2 it does not index will not appear from the address alone." },
      { b: "Duplicates hide gaps.", t: "A trade imported twice from two venues (exchange CSV plus a withdrawal) can look complete while a different transfer is missing; reconcile the totals." }
    ],
    blocks: [
      {
        h: "What an API sync can and cannot see",
        table: {
          head: ["Source", "What comes through the API", "What does not"],
          rows: [
            ["Exchange spot trades", "Recent trade history up to the API limit", "Trades older than the window, unless a CSV is imported"],
            ["Exchange futures / margin", "If the API supports it; often needs a separate import", "Funding fees, some realised P&L lines in older records"],
            ["Earn / savings / staking", "Sometimes a separate endpoint or not exposed", "Rewards that need manual entries"],
            ["Self-custody wallet", "Native coins and known tokens on supported chains", "Unlisted tokens, some L2s, contracts it does not index"],
            ["Card / P2P / fiat on-ramp", "Usually not fully exposed by the exchange API", "Card purchases, bank transfers and P2P history (CSV needed)"]
          ]
        },
        code: {
          lines: [
            "// Koinly: steps to close a gap",
            "// 1. Wallets -> open the wallet -> check sync status and last sync",
            "// 2. Exchanges -> open the API key -> see if read is 'success'",
            "//    and whether 'history from' is limited",
            "// 3. Transactions -> filter by date / wallet to find the gap",
            "// 4. Add missing CSV (from the exchange's full export)",
            "// 5. mark own-wallet transfers so they are not double counted",
            "",
            "// API key needs read-only permission; never give withdrawal",
            "// permission to a tax tool. If the key expired, re-connect."
          ]
        }
      },
      {
        h: "Why a specific transaction is missing",
        table: {
          head: ["Clue", "Likely cause", "Fix"],
          rows: [
            ["Older trades missing, recent ones present", "Exchange API history window", "Export the full trade CSV from the exchange and upload it"],
            ["A token is missing from a wallet", "Token or chain not indexed", "Add the transaction manually or upload a CSV/block explorer export"],
            ["A transfer shows as deposit only", "Withdrawal side not imported", "Import the sending exchange or link as a transfer"],
            ["Duplicate trade", "Same trade from API and CSV", "Delete one record; merge the transfer pair"],
            ["API key sync failed", "Key expired, IP whitelist or permissions", "Create a new read-only key and reconnect"],
            ["Rewards missing", "Staking endpoint not exposed", "Add the rewards manually from the exchange statement"]
          ]
        }
      },
      {
        h: "Before you trust the total",
        p: [
          "Reconcile the balances, not just the transactions. Pick two dates (for example 1 January and 31 December) and compare each wallet's and exchange's actual balance with Koinly's balance at that date. A missing transaction shows up as a balance difference even when the list looks plausible.",
          "Do not delete a cost-bearing transfer to make the numbers “match”; fix the missing side and mark own transfers. A tax report is only as good as the oldest lot it can see, so the gaps in early history matter most."
        ]
      }
    ],
    faq: [
      { q: "Why doesn't Koinly show all my exchange trades?", a: "Exchange APIs usually expose only a limited history window and not every product. Older trades, earn rewards, card purchases and some P2P activity need the exchange's full CSV export uploaded to Koinly." },
      { q: "Can Koinly sync a self-custody wallet?", a: "Yes, by public address on the chains it supports. Tokens or L2 networks its indexer does not cover will not appear automatically; those have to be added manually or imported as CSV." },
      { q: "How do I check if a transaction is missing from Koinly?", a: "Compare the wallet or exchange balance on a chosen date with Koinly's balance for the same date, and filter transactions around the gap. The difference points at the missing row; add it by CSV or manually." }
    ],
    links: [
      { h: "/qa/crypto-crypto-tax-fifo-cost-basis-error.html", t: "Crypto tax FIFO cost basis wrong", d: "Why a missing early lot changes every FIFO gain that follows." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo missing", d: "A deposit gap that can leave a transfer uncredited and unrecorded." },
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting attack unknown token", d: "Spam airdrops that show up in a wallet import and should not be counted as income." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to a wrong address", d: "A transfer that never arrives and thus never gets a cost basis." }
    ]
  },

  /* ------------------------------------------------------------------ 12 */
  {
    slug: "crypto-hardware-wallet-fake-tampered-seed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Hardware wallet · Security",
    question: "How do I spot a fake or tampered hardware wallet seed before the first withdrawal?",
    shortQ: "A genuine hardware wallet generates its seed on the device and never ships with a pre-written recovery phrase; a box with a scratch-off seed card, a tampered seal or a device that asks you to type an existing seed is a supply-chain scam",
    title: "Fake Hardware Wallet Seed: How to Spot Tampering | AutoCat",
    desc: "A hardware wallet's seed is generated on the device itself. A pre-printed recovery card, a broken seal or a device asking you to type a phrase you did not generate is a tampered-device scam.",
    keywords: "fake hardware wallet, tampered hardware wallet seed, ledger fake seed card, trezor tampered device, hardware wallet supply chain attack, scratch off seed phrase scam, pre printed seed phrase, hardware wallet second hand scam",
    lede: "The one guarantee a hardware wallet gives is that the private key and its recovery phrase are generated inside the device and never leave it. A counterfeit, a resealed return or a second-hand unit breaks that guarantee: someone else knows the seed. The attack is old — a scratch-off card in the box telling you to use a “pre-set” recovery phrase — and it still works because the phrase looks official.",
    short: [
      { b: "The seed is generated on the device.", t: "A new hardware wallet shows the words on its own screen for you to write on paper; no legitimate vendor prints, emails or seals a recovery phrase in the box." },
      { b: "Buy from the vendor, sealed.", t: "Order from the official store, check the holographic seal and packaging and the device's firmware on first connect; a second-hand or marketplace unit is the risk." },
      { b: "The device screen is the truth.", t: "Verify the receive address and any transaction on the hardware wallet's own screen, not on the computer's; a tampered device can show a different address." }
    ],
    blocks: [
      {
        h: "The classic tampered-device attacks",
        table: {
          head: ["What you find", "What it is", "What to do"],
          rows: [
            ["Scratch-off or printed recovery card in the box", "A phrase the attacker already knows", "Never use it; generate a new seed on the device"],
            ["Device asks to “restore” on first boot", "Pre-loaded seed", "Choose “new wallet”, or return the device"],
            ["Broken or re-stuck seal", "Resealed return", "Return it to the vendor; do not use it"],
            ["Cheap “Ledger / Trezor” from a marketplace", "Counterfeit or used unit", "Buy from the brand's official store"],
            ["Browser extension asks for the phrase", "Fake wallet app or extension", "Type the phrase only on the device screen; remove the extension"],
            ["A “setup wizard” on a website asks for words", "Phishing setup page", "Setup happens in the device and the official desktop app only"]
          ]
        },
        code: {
          lines: [
            "// a genuine hardware-wallet setup:",
            "// 1. buy sealed from the vendor's own store",
            "// 2. connect to the official app (Ledger Live / Trezor Suite)",
            "// 3. choose 'Set up as new' — the device generates the words",
            "// 4. write the words on paper from the DEVICE screen",
            "// 5. verify by re-entering them on the device",
            "// 6. the app never asks you to type the phrase on the computer",
            "",
            "// before the first deposit:",
            "// - install/update firmware from the official app only",
            "// - verify the receive address on the device screen",
            "// - send a small test amount first"
          ]
        }
      },
      {
        h: "If you already used a pre-set seed",
        p: [
          "If you restored a phrase that came with the box, the attacker has the same words and can sign anything from your address at any time. Treat that wallet as compromised: create a new wallet on a device with a seed it generated itself (or a different trusted device), and move the funds there before anything else.",
          "Do not reuse the phrase for the new wallet and do not send more funds to the old address. A “support” or “security” message that offers to help migrate or unlock the funds is a second scam aimed at the same wallet."
        ]
      },
      {
        h: "Habits that keep the seed safe",
        ul: [
          "<b>Never type the phrase into a computer or phone.</b> Not into an app, not a website, not a chat — only into the device itself when restoring.",
          "<b>Verify addresses on the device screen.</b> Compare the first and last characters with the computer display before approving a send.",
          "<b>Check the firmware at first use.</b> The official app verifies the device's signature; a counterfeit fails that check or reports a version that doesn't exist.",
          "<b>Keep the paper phrase offline.</b> A photo of the phrase in a phone, a cloud note or an email is the same as giving it away."
        ]
      }
    ],
    faq: [
      { q: "Can a hardware wallet ship with a recovery phrase already set up?", a: "No legitimate vendor does this. A genuine new device generates its seed on its own screen during setup. A scratch-off card or a pre-printed phrase in the box is the attacker's phrase and using it gives them your funds." },
      { q: "Is it safe to buy a used hardware wallet?", a: "No. A second-hand unit can have a known seed, tampered firmware or a resealed package. Buy sealed from the vendor's official store; the price difference is small next to losing the wallet." },
      { q: "I restored a pre-printed seed from the box — what now?", a: "Assume the wallet is compromised. Create a new wallet whose seed the device generates itself and move the funds to it immediately; do not send anything more to the old address or reuse that phrase." }
    ],
    links: [
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed phrase phishing typed on a site", d: "Why no legitimate site ever asks you to enter the recovery phrase." },
      { h: "/qa/crypto-trezor-passphrase-hidden-wallet.html", t: "Trezor passphrase hidden wallet", d: "The legitimate optional passphrase a device offers, and how it differs from a scam." },
      { h: "/qa/crypto-hardware-wallet-contract-data-disabled.html", t: "Hardware wallet contract data disabled", d: "A device setting that blocks a signature, and why it is not a phish." },
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why the same words can give a different address with a different derivation path." }
    ]
  },

  /* ------------------------------------------------------------------ 13 */
  {
    slug: "crypto-clipboard-hijacker-malware-address",
    group: "crypto",
    date: "2026-12-20",
    tag: "Malware · Clipboard",
    question: "Why did my crypto go to a different address than the one I copied?",
    shortQ: "A clipboard hijacker is malware that watches the clipboard and swaps any crypto address for the attacker's; the replacement is a valid address of the same format, so a pasted address must be checked against the source before sending",
    title: "Clipboard Hijacker Swapped My Crypto Address: Fix | AutoCat",
    desc: "Clipboard-hijacking malware replaces a copied wallet address with an attacker address of the same format. Compare the pasted address with the source and its first and last characters before sending.",
    keywords: "clipboard hijacker crypto, clipboard malware address swap, copied address changed, crypto address replaced clipboard, clipboard stealer wallet, address clipboard hijack, pasted address wrong, crypto malware address change",
    lede: "Clipboard hijacking is one of the oldest crypto malware tricks and still one of the most effective. A program running on your computer watches the clipboard; when you copy a wallet address it puts its own address in its place. The fake address is a valid address, often chosen to share the first and last few characters with the real one (a vanity address), so a quick glance does not catch the swap.",
    short: [
      { b: "The clipboard is the target.", t: "The malware does not need your key: it waits for a copied address, matches its format (0x…, base58, bc1…) and replaces it with one it controls." },
      { b: "Lookalike prefixes hide the swap.", t: "Attackers generate addresses that start and end with the same characters as a popular destination, so only the middle changes; the human eye checks the ends." },
      { b: "Verify on a second channel.", t: "Compare the pasted address with the wallet that owns it (its receive screen or QR), and check the full string or at least a middle block before sending." }
    ],
    blocks: [
      {
        h: "How the swap happens",
        p: [
          "You copy a destination address from an exchange, a chat or a wallet. Before you paste, the malware (often bundled with a cracked app, a fake game, a torrent or a browser extension) overwrites the clipboard with its own address. You paste what looks like an address, send, and the funds go to the attacker's wallet immediately. Many variants also monitor for large amounts or wait for a window in which the sender will not check.",
          "On a hardware wallet the attack is caught if you verify the address on the device screen: the device shows the real destination from the signed transaction, which no longer matches the address on the computer. On a software wallet the clipboard is often the only place the address was shown, so the swap is invisible."
        ],
        code: {
          lines: [
            "// before sending to a pasted address:",
            "// 1. paste it into a plain text editor and compare with the source",
            "// 2. check the first 6 and last 6 characters AND one middle block",
            "// 3. on a hardware wallet, confirm the address on the device screen",
            "// 4. send a small test amount first for a new destination",
            "// 5. for an exchange withdrawal, use the saved address book entry",
            "",
            "// after realizing the address was swapped:",
            "// - the transaction is confirmed on-chain: contact the",
            "//   exchange or the receiving service immediately; usually",
            "//   irreversible, but a CEX deposit can sometimes be frozen",
            "// - scan the computer for malware before using any wallet again"
          ]
        }
      },
      {
        h: "Signs your machine may be infected",
        table: {
          head: ["Symptom", "What it suggests", "What to do"],
          rows: [
            ["Pasted address differs from the copied one", "Active clipboard hijacker", "Disconnect, scan, reinstall if needed, move funds"],
            ["Ctrl+V pastes nothing or slows down", "A program is reading the clipboard", "Check running processes and browser extensions"],
            ["A new browser extension you don't remember", "Fake wallet or clipboard extension", "Remove it and change wallet passwords"],
            ["Address matches at both ends but not the middle", "Vanity-address swap", "Treat as compromised; compare the full string"],
            ["Two transfers went to the same wrong address", "The clipboard has been swapped for a while", "Stop sending; check earlier transactions"]
          ]
        }
      },
      {
        h: "Cleaning up and preventing the next swap",
        ul: [
          "<b>Assume the machine is compromised.</b> Run a full malware scan, check startup apps and browser extensions, and if anything is found, reinstall the OS rather than trust a clean scan.",
          "<b>Move the wallet to a clean device.</b> Create a new wallet on a device you trust (or a hardware wallet you verify on its screen) and move the funds; a software wallet's seed may have been exposed too.",
          "<b>Use the address book.</b> Exchanges and wallets keep a saved, verified destination; typing or pasting a fresh address each time is what the hijacker waits for.",
          "<b>Verify on two screens.</b> Compare the address on the laptop and the hardware wallet or phone, and read the middle block aloud rather than glancing at the ends."
        ],
        warn: "If a transfer just went to a swapped address, contact the exchange or service that owns the destination immediately with the transaction hash — a deposit to a custodial wallet can sometimes be held, but a self-custody address cannot be reversed."
      }
    ],
    faq: [
      { q: "Can a clipboard hijacker change the address on a hardware wallet?", a: "It can change what your computer shows, but the hardware wallet displays the actual destination from the transaction it is asked to sign. Checking the address on the device screen catches the swap." },
      { q: "How do I know if the address I pasted is wrong?", a: "Compare the pasted address with the source in a text editor and check the first and last characters plus a middle block. A clipboard hijacker often keeps the ends the same and changes the middle to a lookalike address." },
      { q: "Can I get funds back after a clipboard hijack?", a: "A confirmed transfer to a self-custody address cannot be reversed. If the destination was an exchange deposit address, contact that exchange immediately with the transaction hash; some custodial services can freeze a deposit that is still being processed." }
    ],
    links: [
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "Lookalike addresses planted in your history so a copy from the wrong row looks right." },
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting attack unknown token", d: "A related malware-free trick that puts a fake address into your wallet's history." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to a wrong address", d: "What can and cannot be recovered after a misdirected transfer." },
      { h: "/glossary/vanity-address.html", t: "Vanity address, defined", d: "How addresses with chosen prefixes are generated — including lookalike ones." }
    ]
  },

  /* ------------------------------------------------------------------ 14 */
  {
    slug: "crypto-discord-fake-collab-land-verify",
    group: "crypto",
    date: "2026-12-20",
    tag: "Discord · Phishing",
    question: "Is the “collab” or “land the role, verify here” message in a Discord server a scam?",
    shortQ: "Yes — a DM or channel post offering a collab airdrop that sends you to a verify or connect site is a wallet-drainer lure; the fake site asks you to sign or approve a transaction that hands over tokens, and real projects do not verify wallets through a random link",
    title: "Discord Fake Collab “Verify” Link: Scam Signs | AutoCat",
    desc: "Fake collab and whitelist posts on Discord link to cloned sites that ask you to connect a wallet. The signature or approval they request drains it; no real giveaway needs your seed phrase.",
    keywords: "discord fake collab scam, discord verify wallet scam, discord collab message scam, discord role verify phishing, discord crypto drainer link, fake whitelist discord, discord qr code login scam, discord crypto airdrop scam",
    lede: "Discord is a common hunting ground for wallet drainers. The script is familiar: a message from an account posing as a project, a partner or a “collab manager” offers a partnership, a whitelist spot or a role, and asks you to verify or connect your wallet on a link. The link is a clone of a real project's site and the “verification” is a transaction or signature that drains your wallet.",
    short: [
      { b: "Real collabs do not ask you to verify a wallet.", t: "A partnership, a role or a whitelist does not need your wallet connected to a random site; the ask to “verify” is the lure." },
      { b: "The lures reuse real brands.", t: "Scammers clone a project's website and its bot to look official, often in DMs from accounts with the same avatar and a near-identical name." },
      { b: "Two attacks: wallet drainer and QR login.", t: "The link either asks for a wallet signature/approval, or shows a Discord QR code to “verify your account” that gives the attacker your session." }
    ],
    blocks: [
      {
        h: "How the fake collab plays out",
        p: [
          "You get a DM from someone claiming to be a project's collab manager, or a mention in a server's general channel from an account whose display name copies an admin. The message is friendly and offers a “land” — a guaranteed allowlist spot, a role, a prize — then links to a verification page that looks like the project's own.",
          "On the page, connecting the wallet is fine; the problem is the next step. It asks you to sign a message or a transaction, or to approve the token. The signature is a permit or a setApprovalForAll that lets the attacker move your assets; the prompt may be described as “prove you're human” or “confirm your role” to make it feel harmless."
        ],
        code: {
          lines: [
            "// signs a Discord fake collab is a scam:",
            "// - the account DMed you first, with no shared server",
            "// - the display name impersonates an admin (unicode lookalikes)",
            "// - the link domain is a lookalike (discord-verify.xyz, project-airdrop.io)",
            "// - it asks you to connect a wallet to get a role or a spot",
            "// - the prompt asks for a signature or approval, not just an address",
            "",
            "// the QR-login variant:",
            "// a page shows a Discord login QR code and asks you to scan it",
            "// to 'verify'. Scanning it logs the attacker's session into YOUR",
            "// account -> they take over your servers and DMs."
          ]
        }
      },
      {
        h: "What to check before touching a link",
        table: {
          head: ["Signal", "Real project", "Scam"],
          rows: [
            ["Who messaged first", "You opened a ticket or they replied in a public channel", "A DM or a mention out of nowhere"],
            ["Domain", "The official domain in the project's pinned links", "A lookalike or a free subdomain"],
            ["What it asks", "Follow, submit a form, join a whitelist", "Connect a wallet, sign or approve a transaction"],
            ["Server verification", "Discord's own server settings", "A third-party site that wants a wallet signature"],
            ["QR code", "Only at discord.com login you typed", "A QR from a site or a “verify” page"]
          ]
        }
      },
      {
        h: "Safety habits in Discord",
        ul: [
          "<b>Turn off DMs from server members.</b> Almost every fake collab arrives through a DM; closing that door removes the attack.",
          "<b>Never scan a Discord QR code from a page you did not open.</b> The QR logs a session into your account; use discord.com directly.",
          "<b>Distrust a “role” or “airdrop” that needs a signature.</b> A wallet connection alone shares your address; a signature or approval can move funds.",
          "<b>Report and block.</b> Report the account to the server's mods and Discord; if you signed something, revoke the approval and move your assets."
        ]
      }
    ],
    faq: [
      { q: "Can a fake collab on Discord steal my wallet just by connecting?", a: "Connecting a wallet shares your public address, which is not enough to move funds. The theft happens on the next step — a signature that grants a permit, an approval or a transfer — so never sign what the verification page asks for." },
      { q: "What is the Discord QR code scam?", a: "A page tells you to scan a Discord QR code to “verify” your account. That QR is a login token for your Discord session; the attacker scans it too and takes over your account, then targets your servers and contacts with the same lure." },
      { q: "I already signed the verification — what should I do?", a: "Revoke the token approval or setApprovalForAll from a wallet tool or block explorer, move remaining assets to a new wallet, and check your Discord sessions under Settings → Devices to remove any you don't recognise." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How a fake reward is used to get a wallet to sign or approve." },
      { h: "/qa/crypto-fake-airdrop-nft-burn-scam.html", t: "Fake airdrop NFT burn scam", d: "The NFT version of the same verify-and-burn lure." },
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed phrase phishing typed on a site", d: "Why no legitimate verification ever asks for the recovery phrase." },
      { h: "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", t: "setApprovalForAll NFT drainer", d: "The approval a fake collab page is trying to get you to sign." }
    ]
  },

  /* ------------------------------------------------------------------ 15 */
  {
    slug: "crypto-telegram-fake-safeguard-bot-scam",
    group: "crypto",
    date: "2026-12-20",
    tag: "Telegram · Scam bots",
    question: "Is a Telegram “safeguard” or “security” bot asking me to verify my wallet a scam?",
    shortQ: "Yes — Telegram has no official bot that checks your wallet or freezes an account; a bot claiming to be a safeguard, support or validator that asks you to connect a wallet, enter a seed phrase or verify ownership is a scam",
    title: "Telegram “Safeguard” Bot Wallet Verification Scam | AutoCat",
    desc: "Scammers impersonate Telegram support or a safeguard bot, say your account is at risk and ask you to verify a wallet or type a recovery phrase. Telegram never asks for a seed phrase.",
    keywords: "telegram safeguard bot scam, telegram fake security bot, telegram wallet verification scam, telegram fake support bot, telegram safeguard verify, telegram crypto scam bot, telegram seed phrase scam, telegram account verification scam",
    lede: "A wave of Telegram scams uses a bot or an account named like an official security service — “Telegram Safeguard”, “Security Bot”, “Account Verification” — that messages you to say your account or wallet is at risk unless you verify. The message links to a site or bot that asks you to connect a wallet, enter a seed phrase or open a “verification” mini-app. Telegram does not run a wallet-verification service, and no real support interaction asks for those things.",
    short: [
      { b: "Telegram never DMs you to verify.", t: "Telegram sends service notices in the app, not a bot demanding a wallet connection; there is no official “Safeguard” bot that checks a wallet or freezes an account." },
      { b: "The ask is always the giveaway.", t: "Any request for a seed phrase, private key, wallet signature or an “ownership verification” through a link is designed to take control of your assets or account." },
      { b: "Fake bots can be reported and blocked.", t: "Report the bot or account to Telegram, block it, and check your active sessions and 2FA in Settings to make sure your own account is still safe." }
    ],
    blocks: [
      {
        h: "How the “safeguard” bot script works",
        p: [
          "You receive a message from a bot or an account with a name and avatar resembling Telegram's own. It says your account is scheduled for deactivation, has a security risk or has a pending reward, and gives a link to a “verification” page or a mini-app. On that page, the “verify” step asks you to connect a wallet, sometimes with a seed phrase or a signature.",
          "The page is a wallet drainer or a credential harvester. If it gets a seed phrase, your wallet is gone; if it gets a signature or approval, the drainer moves the assets; if it gets a Telegram login code or QR, the attacker takes over your account and uses it to run the same scam on your contacts."
        ],
        code: {
          lines: [
            "// signs of a fake Telegram security bot:",
            "// - it messaged you first; official Telegram does not DM",
            "// - the name is 'Safeguard', 'Security', 'Support Team', etc.",
            "// - it claims your account will be frozen / deleted unless you verify",
            "// - it asks to connect a wallet, enter a seed phrase, or sign",
            "// - the link is not t.me or telegram.org",
            "",
            "// what to do:",
            "// 1. do not click the link or open the mini-app",
            "// 2. report and block the bot/account",
            "// 3. Settings -> Devices: end any session you don't recognize",
            "// 4. Settings -> Privacy and Security: enable 2FA",
            "// 5. if a seed phrase was typed, move funds to a new wallet"
          ]
        }
      },
      {
        h: "What a real Telegram security action looks like",
        table: {
          head: ["Situation", "Real Telegram", "Scam bot"],
          rows: [
            ["Account risk notice", "Shown in the app / from the official service account", "A DM from a bot asking you to verify"],
            ["Login confirmation", "A code or confirmation inside your own Telegram app", "A link asking you to enter the code on a website"],
            ["Wallet check", "Telegram has no official wallet-verification bot", "“Connect your wallet to verify ownership”"],
            ["Support request", "You contact Telegram or open the official support chat", "Someone DMs you first after you post in a group"],
            ["Giveaway / reward", "Not announced by DM", "“You have a pending reward, claim here”"]
          ]
        }
      },
      {
        h: "If you already interacted with the bot",
        ul: [
          "<b>If you typed a seed phrase:</b> the wallet is compromised. Create a new wallet on a clean device and move funds immediately; never reuse the phrase.",
          "<b>If you signed a transaction or approval:</b> revoke the approval and move remaining assets to a new wallet.",
          "<b>If you entered a login code or scanned a QR:</b> go to Settings → Devices and terminate every session you do not recognise, then enable two-step verification.",
          "<b>If you installed a mini-app or extension:</b> remove it and check the wallet's connected apps; report the bot to Telegram with its username."
        ],
        warn: "Telegram's support never contacts you first in a DM to verify an account or a wallet. Treat any such message as an impersonator, even if the name and avatar look official."
      }
    ],
    faq: [
      { q: "Is there an official Telegram “Safeguard” bot?", a: "No. Telegram does not operate a safeguard or security bot that DMs users to verify a wallet or unblock an account. A bot with that name is an impersonator; report and block it." },
      { q: "What does a fake Telegram security bot want?", a: "Your wallet's seed phrase, a transaction signature or approval, a login code, or a QR scan — any of which gives the attacker control of your funds or your Telegram account." },
      { q: "I typed my seed phrase into a Telegram verification page — what now?", a: "Treat the wallet as stolen: create a fresh wallet on a device you trust, move any remaining funds to it, and stop using the old address. Do not trust a follow-up message offering to recover the funds; that is the same scam again." }
    ],
    links: [
      { h: "/glossary/fake-airdrop.html", t: "Fake airdrop, defined", d: "How a fake reward is used to push a wallet owner into signing." },
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed phrase phishing typed on a site", d: "Why no legitimate service ever asks for the recovery phrase." },
      { h: "/qa/crypto-discord-fake-collab-land-verify.html", t: "Discord fake collab verify link", d: "The same verification lure on Discord, including the QR-login theft." },
      { h: "/qa/crypto-wallet-drainer-setapprovalforall-nft.html", t: "setApprovalForAll NFT drainer", d: "The approval a fake verification page is trying to get you to sign." }
    ]
  }
];
