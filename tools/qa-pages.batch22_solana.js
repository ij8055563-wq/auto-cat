#!/usr/bin/env node
/* =====================================================================
   Batch 22 (2026-12-21): 100 Solana practical, wallet, DEX and DeFi answers
   — wallet import/export, fees, SPL tokens, Jupiter/Raydium/Orca/Meteora,
   launchpads, staking, lending, multisig and developer questions.
   Wired into qa-pages.data.js (500 -> 600). Schema identical to
   tools/qa-pages.batch21_solana.js.
   ===================================================================== */
"use strict";

module.exports = [
  {
    slug: "solana-phantom-export-private-key-json",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Export",
    question: "How do I export my private key from Phantom, and what is the JSON file it gives me?",
    shortQ: "Phantom exports a wallet as a JSON array of 64 numbers — the 32-byte seed followed by the 32-byte public key — which is exactly the keypair format the Solana CLI reads, and anyone who holds that array owns the wallet",
    title: "Phantom: Export Private Key and What the JSON File Means | AutoCat",
    desc: "Phantom's private key export is a JSON array of 64 numbers: the 32-byte seed plus the public key. It is the Solana CLI keypair format, and anyone holding it controls the wallet.",
    keywords: "phantom export private key, phantom private key json, phantom export secret key, phantom keypair json 64 numbers, phantom private key format, import phantom key into solana cli, phantom show private key",
    lede: "Phantom stores each wallet as an Ed25519 keypair. When you choose to export a private key, the wallet hands you that keypair as a JSON array of 64 byte values — the first 32 are the secret seed and the last 32 are the public key that goes with it. The same file is what <code>solana-keygen</code> and the Solana CLI expect, so it can be used to restore the wallet in a terminal tool. It is also a complete, unencrypted copy of the wallet.",
    short: [
      { b: "The export is the whole key.", t: "The 64-number array contains the seed, so anyone who sees it can sign every transaction the wallet can sign. There is no password protecting the exported text itself." },
      { b: "Same format as the Solana CLI.", t: "Saving the array unchanged as a .json file gives a valid Solana keypair file; the CLI reads the 64 numbers and derives the same address." },
      { b: "Export only to your own device.", t: "Never paste the array into a website, a bot, a chat or a support form. Legitimate wallets and dApps never ask for it." }
    ],
    blocks: [
      {
        h: "What the 64 numbers are",
        p: [
          "An Ed25519 keypair is a 32-byte private seed and a 32-byte public key. Phantom serialises both into one array, seed first. The address you see in the wallet is the Base58 encoding of the public key — the last 32 bytes.",
          "The array is not encrypted when Phantom shows it. The wallet password protects the app's local store, not the text you copy out."
        ],
        table: {
          head: ["Export type", "What you get", "What it restores"],
          rows: [
            ["Private key (JSON array)", "64 byte values: seed + public key", "This single wallet"],
            ["Secret recovery phrase", "12 or 24 words", "Every wallet derived from that phrase"],
            ["Public address", "Base58 string only", "Nothing — read-only, safe to share"]
          ]
        }
      },
      {
        h: "Exporting from Phantom",
        p: [
          "Open Phantom, unlock it, and go to Settings → Accounts (on desktop: click the account name → Manage accounts). Select the wallet, choose Export Private Key, and confirm with your wallet password or biometrics. The key is displayed as the JSON array; copy or save it directly to an encrypted file."
        ],
        code: {
          lines: [
            "# save the copied array as a keypair file",
            "[1,2,3,...64 numbers...]  >  /secure/my-wallet.json",
            "",
            "# the CLI reads the file and should print the same address as Phantom",
            "solana-keygen pubkey /secure/my-wallet.json",
            "",
            "# restrict the file so other users on the machine cannot read it",
            "chmod 600 /secure/my-wallet.json"
          ]
        }
      },
      {
        h: "After the export: handling the key safely",
        p: [
          "An exported private key turns any backup you make of it into a spendable copy of the wallet. Keep it offline or in an encrypted vault, delete downloads copies after moving them, and never leave it in a browser download folder.",
          "If the key may have been seen by someone else — a phishing site, a fake support agent, a shared screen — treat the wallet as drained and move the funds to a new wallet with a fresh seed phrase. You cannot change the private key for the same address."
        ],
        warn: "A dApp, airdrop page or 'wallet validation' form that asks you to paste your private key JSON is stealing the wallet. Phantom only asks for your password inside its own extension or app."
      }
    ],
    faq: [
      { q: "Is the Phantom private key the same as the seed phrase?", a: "No. The seed phrase derives every wallet in the account and can be used in any BIP-39 wallet. The exported private key is one 64-byte keypair for one wallet only." },
      { q: "What format does Phantom's exported private key use?", a: "A JSON array of 64 integers: 32 bytes of secret seed followed by the matching 32-byte public key. That is the standard Solana keypair file format." },
      { q: "Can I import the Phantom JSON file into solana-keygen or the Solana CLI?", a: "Yes. Save the array unchanged as a .json file and pass it to solana-keygen pubkey or solana transfer with --keypair; the CLI derives the same public address." },
      { q: "Can I change my Phantom private key without changing the address?", a: "No. The address is derived from the public key, which is tied to the private seed. To get a new key you create a new wallet and send the funds there." }
    ],
    links: [
      { h: "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", t: "Why the keypair JSON has 64 numbers", d: "What the 64 bytes contain and why the seed is only half of it." },
      { h: "/qa/solana-phantom-forgot-password-reset.html", t: "Phantom password reset", d: "What the wallet password protects and what happens when it is lost." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Solana wallet drainer signatures", d: "How malicious dApps empty a wallet without your private key." }
    ]
  },
  {
    slug: "solana-phantom-manage-multiple-wallets",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Accounts",
    question: "How do I add, rename or switch between several wallets in Phantom?",
    shortQ: "Phantom keeps several independent wallets inside one app profile; each has its own address and seed phrase, and switching wallets only changes which address the app shows to sites — it never moves funds between them",
    title: "Phantom Multiple Wallets: Add, Rename and Switch Accounts | AutoCat",
    desc: "Each Phantom wallet has its own address and seed phrase. Add, rename or switch wallets in Settings; switching changes the address a site sees, but does not merge balances or move funds.",
    keywords: "phantom multiple wallets, phantom add wallet, phantom switch account, phantom rename wallet, phantom manage accounts, phantom two seed phrases, phantom new wallet address",
    lede: "A Phantom profile can hold more than one wallet. Each wallet is a separate keypair with its own address, its own seed phrase and its own token balances. Traders often keep a main wallet and a separate 'burner' or trading wallet inside one Phantom install. The important part is that Phantom does not pool them: a site connected to one wallet cannot see the other until you switch and approve it.",
    short: [
      { b: "Each wallet is its own key.", t: "Adding a wallet creates a new seed phrase and address. Funds in the first wallet stay there until you send them yourself." },
      { b: "Switching changes what dApps see.", t: "The connected site receives the newly selected address only after you approve the connection again; the old address stays connected to the site until it is disconnected." },
      { b: "Backup is per wallet.", t: "Your first wallet's secret recovery phrase does not restore a wallet that was added later. Each added wallet has its own recovery phrase to write down." }
    ],
    blocks: [
      {
        h: "Wallet, account and connection",
        p: [
          "Phantom's settings call each entry a wallet. People often say 'account' for the same thing. A connected website, however, remembers the address it was approved for — so before paying from a different wallet, check which address the site's connect button shows."
        ],
        table: {
          head: ["Action", "What changes", "What stays the same"],
          rows: [
            ["Add a new wallet", "A new address and seed phrase exist", "Existing wallets and balances"],
            ["Rename a wallet", "Only the label in Phantom", "Address, keys and connections"],
            ["Switch active wallet", "Popup and dApp show the new address", "Balances of each wallet stay separate"],
            ["Remove a wallet", "It disappears from this device", "The address still exists on chain; keep its seed phrase"]
          ]
        }
      },
      {
        h: "Adding, renaming and switching",
        p: [
          "On desktop, open Phantom and click the account name at the top, then choose Add / Connect wallet → Create a new wallet (or Import a wallet if you have a seed phrase). On mobile the same options live under Settings → Accounts. Rename with the pencil or the wallet's menu, and switch by clicking the wallet in the account list."
        ],
        code: {
          lines: [
            "# desktop: account menu -> add or switch wallets",
            "Phantom -> account name -> Manage accounts -> Add wallet",
            "",
            "# mobile: Settings -> Accounts -> + -> Create new wallet / Import",
            "",
            "# after switching, reconnect a dApp from its own UI if it still shows the old address"
          ]
        }
      },
      {
        h: "Keeping the wallets straight",
        p: [
          "Write down the recovery phrase for every wallet you add — the original phrase does not include wallets created later. Give each wallet a clear label such as 'main' and 'trading', and check the shortened address at the top of the popup before signing a transaction.",
          "Removing a wallet from Phantom does not close the address on Solana. If you later want it back you will need that wallet's seed phrase or private key."
        ],
        warn: "Never import a seed phrase a 'trading bot' or a stranger gave you, and do not store all of your wallets' seed phrases in one online note. A single leak would expose every wallet in the profile."
      }
    ],
    faq: [
      { q: "Does switching wallets in Phantom move my tokens?", a: "No. Wallets are separate addresses. Switching only changes which address Phantom shows to you and to dApps; to move funds you must send a transaction." },
      { q: "Will one Phantom seed phrase recover all my Phantom wallets?", a: "No. Each wallet added to Phantom has its own seed phrase. Write down the recovery phrase of every wallet you create or import." },
      { q: "Why does a website still show my old Phantom address after switching?", a: "The site keeps the address it was approved for. Disconnect the site in Phantom's Connected Apps or reconnect from the site to make it request the new wallet." },
      { q: "What happens if I remove a wallet from Phantom?", a: "It is removed from this device only. The address and its funds remain on Solana; restore access with that wallet's seed phrase or private key." }
    ],
    links: [
      { h: "/qa/solana-phantom-balance-not-updating.html", t: "Phantom balance not updating", d: "Why a wallet can show a stale balance after switching or receiving funds." },
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why one phrase can open different addresses in different wallets." },
      { h: "/qa/solana-phantom-export-private-key-json.html", t: "Export a Phantom private key", d: "What the 64-number JSON export is and how to handle it safely." }
    ]
  },
  {
    slug: "solana-phantom-change-network-devnet",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Network",
    question: "How do I switch Phantom between mainnet and devnet, and why do my balances disappear?",
    shortQ: "Settings → Developer Settings → Change Network switches Phantom to Solana devnet or testnet; those are separate chains, so the same wallet shows zero on devnet and test SOL cannot be sent back to mainnet",
    title: "Phantom: Switch Between Mainnet, Devnet and Testnet | AutoCat",
    desc: "Phantom's Developer Settings switch the wallet to devnet or testnet. Those are separate Solana chains, so balances show zero there and test SOL never arrives on mainnet.",
    keywords: "phantom devnet switch, phantom change network, phantom testnet, phantom developer settings network, phantom devnet balance zero, phantom test sol faucet, phantom mainnet devnet",
    lede: "Phantom talks to one Solana cluster at a time: mainnet-beta in normal use, or devnet, testnet or localnet when a developer turns on Developer Settings. The same wallet address exists on every cluster, but the balances are stored on separate chains. That is why switching to devnet looks like every token vanished — you are looking at a different ledger.",
    short: [
      { b: "Devnet is a different chain.", t: "Coins and tokens you hold on mainnet do not exist on devnet, so Phantom shows zero until you request test SOL there." },
      { b: "Test SOL stays on devnet.", t: "Devnet SOL is free from a faucet and has no value; a transfer on devnet never reaches a mainnet wallet or exchange." },
      { b: "Switch back before real transactions.", t: "Check the network label in Phantom before signing. Signing a real deposit while Phantom is on devnet will not send funds to mainnet." }
    ],
    blocks: [
      {
        h: "The clusters Phantom can use",
        table: {
          head: ["Cluster", "Purpose", "Where SOL comes from"],
          rows: [
            ["Mainnet-beta", "Real funds and real dApps", "Exchange, another wallet or purchase"],
            ["Devnet", "Testing apps and tokens", "Free faucet, rate limited"],
            ["Testnet", "Validator and stake testing", "Faucet, often empty"],
            ["Localnet", "Your own validator", "solana-test-validator local airdrop"]
          ]
        }
      },
      {
        h: "Turning Developer Settings on and switching",
        p: [
          "Open Phantom → Settings → Developer Settings → toggle Testnet Mode on, then Change Network and pick Devnet or Testnet. To return to real funds, switch back to Mainnet-beta and turn Testnet Mode off."
        ],
        code: {
          lines: [
            "# Phantom settings path (desktop and mobile)",
            "Settings -> Developer Settings -> Testnet Mode -> Change Network -> Devnet",
            "",
            "# devnet test SOL from the CLI, if you use one",
            "solana airdrop 1 --url devnet",
            "",
            "# point the CLI at the same cluster Phantom is using",
            "solana config set --url devnet"
          ]
        }
      },
      {
        h: "Why balances read zero and how to get test SOL",
        p: [
          "A wallet address is just a public key; it exists on every cluster. Phantom reads the balance from whichever cluster is selected, so devnet shows zero until funds are on devnet. Request devnet SOL from a faucet, then confirm the network label in Phantom before testing.",
          "If a devnet transaction fails or the faucet refuses, the public faucet is rate-limited and sometimes closes; a wallet request can fail for the same reason."
        ],
        warn: "Never send real SOL to an exchange or a dApp while Phantom is on devnet or testnet. The transaction is valid only on that test cluster and cannot be reversed."
      }
    ],
    faq: [
      { q: "Where do I find the network switch in Phantom?", a: "Settings → Developer Settings. Turn on Testnet Mode, then open Change Network and choose Mainnet-beta, Devnet, Testnet or a custom RPC." },
      { q: "Why does Phantom show a zero balance on devnet?", a: "Devnet is a separate chain. Your mainnet SOL and tokens do not exist there; you need to request test SOL from a devnet faucet." },
      { q: "Can I send devnet SOL to my mainnet wallet?", a: "No. Devnet and mainnet are different networks; a devnet transfer only moves devnet SOL between devnet addresses." },
      { q: "Does switching networks change my wallet address?", a: "No. The same address is used on every Solana cluster; only the on-chain state behind it differs." }
    ],
    links: [
      { h: "/qa/solana-devnet-airdrop-faucet-410.html", t: "Devnet airdrop HTTP 410", d: "Why the devnet faucet refuses requests and where else to get test SOL." },
      { h: "/qa/solana-solana-cli-airdrop-rate-limit.html", t: "solana airdrop rate limit", d: "How the devnet faucet limits requests from one IP or wallet." },
      { h: "/qa/solana-cli-genesis-hash-mismatch-cluster.html", t: "Genesis hash mismatch", d: "What happens when the CLI and wallet talk to different clusters." }
    ]
  },
  {
    slug: "solana-phantom-add-custom-rpc",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · RPC",
    question: "How do I add a custom RPC endpoint in Phantom, and should I?",
    shortQ: "Phantom accepts a custom RPC under Settings → Developer Settings → Change Network → Add Custom RPC; use it only with a provider you trust, because that server sees the addresses you view and every transaction Phantom sends through it",
    title: "Phantom Custom RPC: How to Add One and When to Use It | AutoCat",
    desc: "Phantom's Developer Settings let you add a custom Solana RPC URL. A dedicated endpoint can fix slow loads and rate limits, but the RPC operator sees your wallet activity.",
    keywords: "phantom custom rpc, phantom add rpc endpoint, phantom change rpc, phantom helius rpc, phantom rpc url, phantom rpc 403, phantom custom network solana",
    lede: "By default Phantom uses its own Solana RPC infrastructure. A custom RPC replaces that with an endpoint you choose — usually a paid or free-tier provider account such as Helius, QuickNode or Triton, or your own node. This can make balances load faster and avoid rate limits when Phantom's shared endpoint is busy, but every request Phantom makes goes to the operator of that URL.",
    short: [
      { b: "The RPC sees your activity.", t: "A custom endpoint receives the addresses Phantom reads and the transactions it sends. Only use a provider you trust, and do not paste a stranger's URL." },
      { b: "The URL usually carries a key.", t: "Provider endpoints include your API key in the path or query. Anyone with the URL can use your quota, so keep it private." },
      { b: "One bad endpoint breaks the wallet.", t: "If the custom RPC is down or returns errors, balances look empty and sends fail. Switching back to the default network is the fastest way to check." }
    ],
    blocks: [
      {
        h: "Adding the endpoint in Phantom",
        p: [
          "Open Phantom → Settings → Developer Settings → Change Network → Add Custom RPC. Give it a name, paste the HTTPS URL and confirm. Phantom switches to it immediately and shows the name in the network menu."
        ],
        code: {
          lines: [
            "# typical provider endpoint shapes",
            "https://mainnet.helius-rpc.com/?api-key=YOUR_KEY",
            "https://solana-mainnet.g.alchemy.com/v2/YOUR_KEY",
            "https://YOUR-ENDPOINT.quiknode.pro/YOUR_KEY/",
            "",
            "# it must speak Solana JSON-RPC and accept HTTPS POST",
            "curl -s https://YOUR_URL -X POST -H 'Content-Type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getHealth\"}'"
          ]
        }
      },
      {
        h: "When a custom RPC actually helps",
        table: {
          head: ["Symptom", "Custom RPC helps?", "Better first step"],
          rows: [
            ["Balances slow to load", "Often", "Try a different provider or a paid tier"],
            ["429 or rate limit errors", "Yes, a dedicated key", "Avoid a shared free key; watch your quota"],
            ["403 or forbidden", "Only if the key allows your use", "Check the key, its domain rules and the URL"],
            ["Failed to fetch / no response", "No", "The endpoint is down or blocked; go back to default"],
            ["Wallet shows old balance", "Maybe", "Refresh; a lagging node can serve stale data"]
          ]
        }
      },
      {
        h: "Removing it or going back",
        p: [
          "Change Network → Mainnet-beta returns to Phantom's default. Remove the custom entry from the same menu if you will not use it. If a provider rotates your key, update the URL here as well — Phantom does not read the key from anywhere else.",
          "A custom RPC only changes how Phantom reads and sends; it never changes your keys or seed phrase."
        ],
        warn: "Do not use an RPC URL someone sent you in a chat or posted in a video. A malicious RPC can feed false balances or route transactions you sign. Prefer a provider you signed up with yourself."
      }
    ],
    faq: [
      { q: "Where is the custom RPC setting in Phantom?", a: "Settings → Developer Settings → Change Network → Add Custom RPC. Enter a name and an HTTPS Solana JSON-RPC URL." },
      { q: "Does a custom RPC give my seed phrase to the provider?", a: "No — the RPC never sees your private key or seed phrase. It does see the addresses you read and the transactions Phantom broadcasts through it." },
      { q: "Why does Phantom say 'Failed to fetch' after I added a custom RPC?", a: "The endpoint is unreachable, requires a key you did not include, or rejects the browser origin. Check the URL with curl and switch back to the default network to confirm the wallet itself is fine." },
      { q: "Is a free RPC endpoint good enough for trading?", a: "Free tiers rate-limit aggressively and are shared with many users. For active trading, a paid tier or a provider key with its own quota behaves more predictably." }
    ],
    links: [
      { h: "/qa/solana-solflare-failed-to-fetch-rpc.html", t: "Wallet shows Failed to fetch RPC", d: "Why a wallet reports an RPC fetch error and how to tell it from a network problem." },
      { h: "/qa/solana-rpc-429-rate-limit-backoff.html", t: "Solana RPC 429 rate limits", d: "How rate limiting appears and how to back off or switch endpoints." },
      { h: "/errors/rpc-403-forbidden.html", t: "RPC 403 forbidden", d: "What an HTTP 403 from a Solana RPC endpoint means and where it comes from." }
    ]
  },
  {
    slug: "solana-phantom-disconnect-connected-apps",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Security",
    question: "How do I disconnect a website or revoke an app's access in Phantom?",
    shortQ: "Phantom lists every site you approved under Settings → Connected Apps, and disconnecting there stops future connection requests — but any token approval or delegation already signed on-chain must be revoked separately",
    title: "Phantom: Disconnect Connected Apps and Revoke Access | AutoCat",
    desc: "Disconnecting a site in Phantom's Connected Apps stops future prompts but does not undo an on-chain token approval. Revoke delegations separately with a revoke tool or transaction.",
    keywords: "phantom disconnect app, phantom connected apps, phantom revoke access, phantom disconnect dapp, phantom revoke token approval, solana revoke delegate phantom, phantom connected sites",
    lede: "When you connect a wallet to a website, Phantom remembers that approval so the site can ask for signatures without a fresh connection each time. That memory is local to the wallet: disconnecting deletes it. It does not cancel anything the site already caused on chain — for example an SPL token delegate approval or an NFT listing. Those live in the Solana accounts until they are revoked.",
    short: [
      { b: "Disconnect stops future requests.", t: "Removing a site from Connected Apps means it can no longer see your address or ask Phantom to sign until you connect again." },
      { b: "Approvals live on chain.", t: "A token delegate approval signed earlier stays active after you disconnect. Revoke it with a tool or by sending a revoke instruction." },
      { b: "Check before you disconnect.", t: "If the site may have transferred an NFT or set an approval, revoke that approval too; disconnecting alone does not undo it." }
    ],
    blocks: [
      {
        h: "What disconnecting does and does not do",
        table: {
          head: ["What you signed", "Disconnect in Phantom", "Revoke on chain"],
          rows: [
            ["Wallet connection", "Removes it", "Nothing to revoke"],
            ["Token delegate approval", "No effect", "Required: Approve with zero / Revoke"],
            ["NFT listing or escrow", "No effect", "Cancel the listing on the marketplace"],
            ["Transaction already confirmed", "No effect", "Cannot be undone"],
            ["Sign-in message", "No effect", "Nothing stored on chain"]
          ]
        }
      },
      {
        h: "Disconnecting a site in Phantom",
        p: [
          "Open Phantom → Settings → Connected Apps. Each entry shows the site and the wallet it was connected to. Choose Disconnect (or remove) next to the site. On a desktop browser the connected-sites icon at the bottom of the popup opens the same list."
        ],
        code: {
          lines: [
            "# desktop shortcut",
            "Phantom popup -> connected apps icon -> select site -> Disconnect",
            "",
            "# mobile",
            "Settings -> Connected Apps (or Security) -> select site -> Disconnect",
            "",
            "# then hard-refresh the site so its cached wallet state is cleared"
          ]
        }
      },
      {
        h: "Revoking an approval that was already signed",
        p: [
          "SPL token delegate approvals are stored in the token account and can be checked and revoked with a revoke tool that builds an Approve (amount 0) instruction. Some wallets ask you to sign the revoke transaction; it costs a small network fee.",
          "Marketplace listings can be cancelled from the marketplace's own page. If you suspect a malicious signature was signed, move remaining funds to a fresh wallet before cleaning up."
        ],
        warn: "A site that asks you to sign a transaction to 'disconnect' may be hiding an approval inside it. Disconnecting in Phantom never needs a transaction signature."
      }
    ],
    faq: [
      { q: "Where do I see connected apps in Phantom?", a: "Settings → Connected Apps lists every site approved for each wallet. The popup's connected-apps icon opens the same list." },
      { q: "Does disconnecting in Phantom revoke a token approval?", a: "No. Token approvals are stored on chain; send a revoke transaction (Approve with 0 or Revoke) to clear them." },
      { q: "Why can a site still see my address after I disconnect?", a: "Public addresses are visible on chain to anyone. Disconnecting only stops the site from receiving new prompts from Phantom." },
      { q: "Will I need to approve again after reconnecting?", a: "Yes. Once disconnected, a site must ask Phantom for the connection again before it can request signatures." }
    ],
    links: [
      { h: "/guides/how-to-revoke-solana-token-approvals.html", t: "Revoke Solana token approvals", d: "How to find and clear a delegate approval on SPL token accounts." },
      { h: "/qa/solana-setauthority-drainer-signature-check.html", t: "One SetAuthority signature drains a wallet", d: "Why a signed authority change can hand over a token account." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Wallet drainer signatures", d: "The signatures a malicious dApp asks for and how to recognise them." }
    ]
  },

  {
    slug: "solana-phantom-buy-sol-with-card",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Buy SOL",
    question: "How do I buy SOL in Phantom with a card or Apple Pay, and where does the SOL come from?",
    shortQ: "Phantom's Buy button hands the purchase to a licensed third-party provider that takes your card or bank payment and sends SOL to your address; you pay a spread and card fee on top of the market price, so compare the quote before confirming",
    title: "Phantom: Buy SOL With a Card or Apple Pay — How It Works | AutoCat",
    desc: "Phantom's Buy tab uses a third-party payment provider. You pay card fees and a spread, the provider sends SOL to your address, and the first purchase may require identity verification.",
    keywords: "phantom buy sol card, phantom buy sol apple pay, phantom buy crypto fees, phantom add sol card, buy solana phantom wallet, phantom moonpay, phantom buy sol spread",
    lede: "Phantom does not sell SOL itself. Its Buy flow is an on-ramp: Phantom shows a quote from a payment provider, and once you approve it the provider charges your card or bank and transfers SOL to your Phantom address. That means the price you pay is set by the provider, not by the exchange rate, and the first purchase usually needs a quick identity check.",
    short: [
      { b: "It is a third-party on-ramp.", t: "Phantom passes the order to a regulated payment provider that handles the card charge, KYC and paying SOL to your wallet address." },
      { b: "You pay more than the spot price.", t: "A card fee and a provider spread are added to the SOL price. For a small purchase the difference can be several percent, so look at the final amount of SOL you receive." },
      { b: "SOL arrives as a normal transfer.", t: "The provider sends SOL from its own wallet to yours on chain, so the coins are yours immediately once the transfer confirms." }
    ],
    blocks: [
      {
        h: "What happens when you press Buy",
        p: [
          "Phantom asks how much you want, shows a quote with the amount of SOL you will receive and the fee, and opens the provider's own screens for payment. The provider checks your identity for a first purchase, charges the card or bank account, and sends SOL to the wallet address Phantom supplied.",
          "The address is shown to you before payment. If the payment or verification is cancelled, no SOL is sent and the card is not charged."
        ],
        table: {
          head: ["Cost component", "Who charges it", "Typical effect"],
          rows: [
            ["SOL price", "Provider quote", "Close to spot, moving with the market"],
            ["Provider spread", "Payment provider", "Built into the quoted SOL amount"],
            ["Card fee", "Card network and provider", "A few percent of the purchase"],
            ["Network fee", "Solana", "Paid from the sent SOL, tiny"],
            ["Bank transfer", "Provider or bank", "Usually cheaper than a card, slower"]
          ]
        }
      },
      {
        h: "Doing it in Phantom",
        p: [
          "Open Phantom, tap Buy (or the + / Buy SOL option), choose an amount, pick the provider and payment method, complete the provider's verification and confirm. Wait for the transaction to appear in the wallet's activity before treating the SOL as available."
        ],
        code: {
          lines: [
            "# flow overview",
            "Phantom -> Buy -> amount -> provider quote -> payment (card / Apple Pay / bank)",
            "-> provider KYC (first time) -> SOL sent to your Phantom address",
            "",
            "# check the arrival in Phantom activity or on a block explorer",
            "# (balance can take a few seconds after the transfer confirms)"
          ]
        }
      },
      {
        h: "Before you confirm an on-ramp purchase",
        p: [
          "Compare the quoted SOL amount against a spot price and against buying on an exchange and withdrawing. For large amounts an exchange with a withdrawal to Solana is usually much cheaper per coin. For a quick top-up of a trading wallet, the card fee is the price of speed.",
          "Check which network the provider is sending on. If it offers a choice, it must be Solana. A purchase sent on another network will not appear in Phantom unless that network is added."
        ],
        warn: "A real card purchase never asks for your seed phrase or private key. Anyone who calls or messages you claiming to help 'fix' a Phantom purchase and asking for a seed phrase is a scammer."
      }
    ],
    faq: [
      { q: "Why do I get less SOL than the market price suggests?", a: "The quote includes the provider's spread and a card processing fee. Compare the quoted SOL amount, not the dollar total, against the current price." },
      { q: "Does Phantom require ID verification to buy SOL?", a: "The third-party provider usually requires identity verification on a first purchase. Phantom itself does not see your identity documents." },
      { q: "How long does SOL bought in Phantom take to arrive?", a: "Once the provider sends the Solana transfer it usually confirms in seconds. Card verification or bank payment checks can add delay before the send." },
      { q: "Can I buy SOL with Apple Pay in Phantom?", a: "Where the payment provider supports it, Apple Pay or Google Pay can be shown as a payment method on the provider's payment screen. Availability depends on your region and provider." }
    ],
    links: [
      { h: "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html", t: "Why you can't send the full SOL balance", d: "The rent-exempt amount that stays behind when you try to send everything." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Account does not exist on a new wallet", d: "Why an empty Solana wallet has no account until it receives its first SOL." },
      { h: "/qa/solana-phantom-balance-not-updating.html", t: "Phantom balance not updating", d: "Why a fresh transfer may not show in the wallet immediately." }
    ]
  },
  {
    slug: "solana-solflare-import-phantom-seed",
    group: "solana",
    date: "2026-12-21",
    tag: "Solflare · Import",
    question: "How do I import my Phantom wallet into Solflare?",
    shortQ: "Open Solflare, choose Import wallet, paste Phantom's 12- or 24-word secret recovery phrase, and the same addresses should appear; if the first address differs, add the next derived account until it matches — the seed phrase is the same wallet in both apps",
    title: "Import a Phantom Wallet Into Solflare: Seed Phrase Steps | AutoCat",
    desc: "Solflare can import Phantom's secret recovery phrase directly. The same words derive the same Solana addresses; if addresses differ, switch to the next derived account index until the balance appears.",
    keywords: "import phantom to solflare, solflare import seed phrase, solflare import phantom wallet, move phantom wallet to solflare, solflare recovery phrase different address, phantom same seed phrase solflare",
    lede: "Phantom and Solflare both use the standard Solana derivation path for a BIP-39 seed phrase, so importing Phantom's phrase into Solflare opens the same wallets. Nothing is transferred between apps: the phrase just lets Solflare derive the same private keys locally on your device. Your Phantom wallet keeps working too, and both apps will show the same on-chain balances.",
    short: [
      { b: "Same phrase, same keys.", t: "Both wallets derive Solana accounts from the BIP-39 seed along the standard Solana paths. The first account from Phantom's phrase is normally the same address in Solflare." },
      { b: "Balance is on chain, not in the app.", t: "You are not moving funds. Once Solflare derives the same address it reads the same SOL and tokens from Solana." },
      { b: "If the address looks different, check the account index.", t: "Wallets can show a different derived account first. Look for 'Add account' or the account list and check each address until you find the one holding your funds." }
    ],
    blocks: [
      {
        h: "Importing step by step",
        p: [
          "On solflare.com or in the Solflare extension and app, choose Import wallet and pick Secret Recovery Phrase (or Seed phrase). Type or paste Phantom's phrase in order, confirm, then check that the first Solana account address matches the one in Phantom."
        ],
        code: {
          lines: [
            "# what to compare before and after importing",
            "Phantom   -> account name -> copy address",
            "Solflare  -> account list -> copy address",
            "",
            "# they should match character for character (Base58 is case-sensitive)",
            "",
            "# if they differ, open Solflare's account list / 'add account'",
            "# and check the next derived accounts for the address that holds your balance"
          ]
        }
      },
      {
        h: "Why the first Solflare address can differ",
        table: {
          head: ["Cause", "What you see", "Fix"],
          rows: [
            ["Wallets list a different account index first", "Different address, funds not shown", "Add/scan the next derived Solana accounts until the address matches"],
            ["Phrase typed in the wrong order or one word wrong", "A valid-looking but empty wallet", "Re-check every word against your written backup; a typo gives a different wallet"],
            ["Extra passphrase (BIP-39 13th word)", "Different set of addresses", "Enter the passphrase in the advanced import field"],
            ["Wrong chain selected on import", "Ethereum or another network address", "Choose Solana as the network"]
          ]
        }
      },
      {
        h: "After the import",
        p: [
          "Once the matching address is visible, your balances are there. Consider disconnecting the old app from sites you no longer use, and do not delete Phantom until you have confirmed the Solflare import works. Both apps holding the same key is normal but doubles where the phrase is stored, so keep both devices secure.",
          "Never type the phrase into a page you reached from an ad or a chat link. Use the official Solflare site or app."
        ],
        warn: "A seed phrase restores the wallet for anyone who types it. Import only on your own device and never share a screenshot of the words."
      }
    ],
    faq: [
      { q: "Will importing into Solflare move anything out of Phantom?", a: "No. The phrase lets Solflare read the same on-chain address. Both wallets show the same funds because the funds are on Solana." },
      { q: "Why does Solflare show a different address from Phantom with the same phrase?", a: "It is usually showing a different derived account index. Add the next accounts in Solflare until the address matches Phantom, or check for a BIP-39 passphrase." },
      { q: "Does importing my Phantom phrase into Solflare expose it to Solflare?", a: "The phrase is processed on your device to derive keys. Still, use only the official Solflare app or site, and be aware that more copies of the phrase mean more places to protect." },
      { q: "Can I use Phantom and Solflare at the same time?", a: "Yes. Both can access the same address; only one browser extension should handle a given connection at a time, and you should not have both popups trying to sign the same transaction." }
    ],
    links: [
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why the same words can open different addresses in different wallets." },
      { h: "/qa/solana-solflare-forgot-password-reset.html", t: "Solflare password reset", d: "What to do when the Solflare wallet password is forgotten." },
      { h: "/qa/solana-phantom-export-private-key-json.html", t: "Export a Phantom private key", d: "The alternative when you want to import one key as a JSON keypair." }
    ]
  },
  {
    slug: "solana-solflare-connect-ledger",
    group: "solana",
    date: "2026-12-21",
    tag: "Solflare · Ledger",
    question: "How do I connect a Ledger to Solflare, and why does it show a different address?",
    shortQ: "Install the Solana app on the Ledger, plug it in, open Solflare and choose Access via Ledger (USB or Bluetooth depending on model), then pick the account index; if Solflare shows a different address from Ledger Live, it is a different derivation path or account index",
    title: "Solflare and Ledger: Connect Steps and Address Mismatch | AutoCat",
    desc: "Connect a Ledger to Solflare via the Ledger Solana app over USB or Bluetooth. Address differences come from the derivation path or account index selected, not from a lost wallet.",
    keywords: "solflare ledger connect, solflare ledger address different, ledger solana solflare derivation path, solflare access via ledger, ledger live solana account missing, solflare ledger usb bluetooth",
    lede: "Solflare can use a Ledger as the signer: the keys never leave the device, and Solflare only sends transactions to it for approval. Connecting works through Ledger's Solana app over USB (or Bluetooth on Ledger Nano X / Stax / Flex). The address Solflare shows is derived from the Ledger's seed phrase and the derivation path and account index you choose — which is the usual reason it does not match what Ledger Live displays.",
    short: [
      { b: "Install the Solana app first.", t: "Ledger must have the Solana app installed and open. Solflare cannot talk to the device while a different app is in the foreground." },
      { b: "Choose 'Access via Ledger'.", t: "In Solflare's import/access screen pick Ledger as the signer, allow the browser or app to connect, then unlock the Ledger and open Solana." },
      { b: "Address mismatch is index or path.", t: "Ledger Live and third-party wallets can list different account indices or derivation paths. Step through the accounts in Solflare until the address you expect appears." }
    ],
    blocks: [
      {
        h: "Before you connect",
        p: [
          "Update Ledger firmware and the Solana app to current versions. On Chrome desktop, Solflare talks to the device through WebHID, so no bridge app is needed; Safari and Firefox have limited USB support and are not reliable for this.",
          "Blind signing is optional for Solana: the Ledger Solana app can display and approve ordinary Solana transactions without global blind signing, but some complex instructions may still prompt for it."
        ],
        table: {
          head: ["Step", "Where", "What you should see"],
          rows: [
            ["Open Solana app", "Ledger device", "Solana app screen on the device"],
            ["Access via Ledger", "Solflare welcome / add account", "Browser or app pairing prompt"],
            ["Approve connection", "Ledger device", "Device asks to allow the site"],
            ["Pick account", "Solflare", "List of derived addresses with balances"],
            ["Sign a test", "Ledger device", "Transaction details and Approve"]
          ]
        }
      },
      {
        h: "Why the address differs from Ledger Live",
        p: [
          "A Ledger seed phrase derives a tree of accounts. The first Solana account usually matches, but if you selected a different account index in Ledger Live, or Solflare is using a different derivation path for the 'Ledger' option, the address will differ. Solflare lets you add more accounts from the same device; check each one's address until it matches the wallet holding the funds."
        ],
        code: {
          lines: [
            "# standard Solana derivation path for account index 0",
            "m/44'/501'/0'/0'",
            "",
            "# account index 1",
            "m/44'/501'/1'/0'",
            "",
            "# in Solflare: add account -> Access via Ledger -> choose the next index",
            "# compare the address with Ledger Live before sending funds"
          ]
        }
      },
      {
        h: "If the connection keeps failing",
        p: [
          "Close other tabs or apps that use the Ledger, use a direct USB port instead of a hub, and try a different cable. On macOS make sure the browser has permission to access HID devices. If Solflare reports a transport error, the device was locked, a different app was open, or the cable does not carry data.",
          "Never enter the Ledger recovery phrase into Solflare or any website as a way to 'fix' the connection. The phrase only ever goes into the Ledger device itself."
        ],
        warn: "A Ledger connection only needs your device PIN and on-device approval. Any prompt asking for your 24-word phrase is phishing."
      }
    ],
    faq: [
      { q: "Does Solflare need Ledger Live to use a Ledger?", a: "No. Solflare connects to the Ledger directly via WebHID (or Bluetooth on supported models) as long as the Solana app is installed and open on the device." },
      { q: "Why does Solflare show a different address than Ledger Live for the same Ledger?", a: "The account index or derivation path differs. Add the next Ledger accounts in Solflare and compare each address with the one in Ledger Live." },
      { q: "Why does Solflare say it cannot find my Ledger?", a: "The device is locked, the Solana app is not open, another app or tab holds the USB connection, or the browser lacks HID permission. Use a data-capable cable and Chrome on desktop." },
      { q: "Does Solflare show my Ledger seed phrase?", a: "No. The key stays on the Ledger; Solflare only receives public addresses and sends transactions for on-device approval." }
    ],
    links: [
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError", d: "Why the wallet cannot find the Ledger device and what to check." },
      { h: "/qa/solana-ledger-blind-signing-required.html", t: "Ledger blind signing on Solana", d: "When the Solana app asks for blind signing and whether it is needed." },
      { h: "/qa/solana-ledger-live-solana-account-missing.html", t: "Ledger Live Solana account missing", d: "Why a Solana account does not show in Ledger Live and how to find it." }
    ]
  },
  {
    slug: "solana-backpack-import-recovery-phrase",
    group: "solana",
    date: "2026-12-21",
    tag: "Backpack · Import",
    question: "How do I import or restore a wallet in Backpack using a secret recovery phrase?",
    shortQ: "In Backpack choose Import wallet and enter the 12- or 24-word phrase; Backpack derives Solana and EVM addresses from it, so compare the Solana address with your old wallet and add the next account if the first one does not match",
    title: "Backpack: Import a Wallet With a Secret Recovery Phrase | AutoCat",
    desc: "Backpack accepts a 12- or 24-word BIP-39 phrase and derives Solana and Ethereum addresses from it. If the first Solana account does not match your old wallet, add the next derived account.",
    keywords: "backpack import wallet, backpack recovery phrase, backpack restore wallet, backpack import phantom seed phrase, backpack secret recovery phrase, backpack solana address different, backpack xNFT wallet import",
    lede: "Backpack is a multi-chain wallet with its own app and browser extension. Importing an existing wallet means giving it the same secret recovery phrase (or private key) that another wallet uses; Backpack derives the Solana and EVM accounts from those words on your device. The wallet does not move funds — it simply gains signing access to the same on-chain addresses.",
    short: [
      { b: "The phrase is the wallet.", t: "Enter the 12- or 24-word BIP-39 phrase in Backpack's Import flow and it derives the same addresses your old wallet uses." },
      { b: "Check the Solana address first.", t: "Compare the imported Solana address with the old wallet. If they differ, Backpack is showing another derived account; add or select the one that matches." },
      { b: "One phrase, several chains.", t: "Backpack derives a Solana account and an Ethereum account from the same phrase. Funds on each chain stay on that chain." }
    ],
    blocks: [
      {
        h: "Importing step by step",
        p: [
          "Open Backpack (app or extension), choose Import wallet / Import secret recovery phrase, and enter the words in order. Set a local password, then open the wallet and confirm the Solana address. To bring in a single private key instead, choose Import private key and paste the base58 key or keypair JSON."
        ],
        code: {
          lines: [
            "# import flow",
            "Backpack -> Import wallet -> Secret recovery phrase",
            "-> 12 or 24 words in order -> local password -> open wallet",
            "",
            "# compare",
            "old wallet: Solana address",
            "Backpack: Solana address (same Base58, case-sensitive)",
            "",
            "# if different: add the next derived account in Backpack and compare again"
          ]
        }
      },
      {
        h: "If the imported address is not the one you expected",
        table: {
          head: ["Symptom", "Likely cause", "What to do"],
          rows: [
            ["Different Solana address", "Different account index shown", "Add or switch accounts until the old address appears"],
            ["Balance zero everywhere", "Phrase typed wrong or wrong wallet phrase", "Re-type from your written backup; one wrong word derives a different wallet"],
            ["Solana address correct, EVM empty", "Funds are on a different chain", "Switch to the matching network; each address exists per chain"],
            ["Import rejected", "Word not in BIP-39 list or wrong count", "Check spelling and word order; 12, 15, 18, 21 or 24 words"]
          ]
        }
      },
      {
        h: "After importing into Backpack",
        p: [
          "Keep the original wallet until you have signed and sent a small test transaction from Backpack. Two wallets with the same seed phrase is normal while you migrate; when you stop using one, remove it there so fewer devices hold the phrase.",
          "Backpack also stores xNFTs and connected dApp sessions per wallet. Check Connections in its settings to see which sites are attached to the imported account."
        ],
        warn: "Backpack will never ask for your recovery phrase in a support chat or on a website. Import only through the official app or extension and only on a device you control."
      }
    ],
    faq: [
      { q: "Can Backpack import a Phantom wallet?", a: "Yes. Use the same Phantom secret recovery phrase in Backpack's Import wallet flow; the Solana address derived should match Phantom's, and you can add accounts if it shows another index first." },
      { q: "Does importing in Backpack copy my tokens?", a: "No. Backpack only derives the same addresses. The tokens stay on chain and appear because Backpack reads the same accounts." },
      { q: "Why is my Backpack Solana address different from my old wallet?", a: "Backpack may be showing another derived account. Add the next account in Backpack and compare addresses until it matches; also check you entered the exact same phrase." },
      { q: "Can I import a single private key instead of a seed phrase?", a: "Yes. Backpack's import screen accepts a private key as well. A seed phrase is usually better because it covers every account derived from it." }
    ],
    links: [
      { h: "/qa/solana-backpack-xft-session-error.html", t: "Backpack xNFT session error", d: "Why xNFT apps fail to sign in or keep a session in Backpack." },
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why the same phrase can open different addresses in different wallets." },
      { h: "/qa/solana-backpack-mad-lads-staking.html", t: "Backpack Mad Lads staking", d: "Where staked Mad Lads and their rewards appear in Backpack." }
    ]
  },
  {
    slug: "solana-trust-wallet-solana-staking",
    group: "solana",
    date: "2026-12-21",
    tag: "Trust Wallet · Staking",
    question: "How do I stake SOL in Trust Wallet, and when do the rewards and unstaked SOL arrive?",
    shortQ: "Trust Wallet stakes through its in-app staking list or a staked-SOL token; native staking delegates to a validator and rewards accrue every epoch, while unstaking takes effect at an epoch boundary — about two days",
    title: "Trust Wallet SOL Staking: Rewards, Unstaking and Delays | AutoCat",
    desc: "Trust Wallet stakes SOL through its staking tab, delegating to a validator for per-epoch rewards. Unstaking deactivates at the epoch boundary, so SOL returns after roughly two days.",
    keywords: "trust wallet solana staking, trust wallet stake sol rewards, trust wallet unstake sol time, trust wallet sol staking apy, trust wallet staking epoch, trust wallet sol not showing stake",
    lede: "Trust Wallet offers Solana staking directly inside the app: you choose a validator from the staking list and delegate SOL. On Solana, delegated stake starts earning at an epoch boundary, rewards are credited each epoch, and an unstake request deactivates at the end of the current epoch — so the wait is measured in epochs, not a fixed number of hours.",
    short: [
      { b: "Rewards arrive per epoch.", t: "Solana pays staking rewards once per epoch (about two days) automatically to the stake account. The wallet updates the reward figure after the epoch ends." },
      { b: "Unstaking waits for the epoch.", t: "When you unstake, the stake deactivates at the next epoch boundary and the SOL becomes withdrawable afterwards, typically within about two days." },
      { b: "Validator matters.", t: "Commission and performance differ by validator. Check the validator's commission and uptime before delegating; switching validators means unstaking first." }
    ],
    blocks: [
      {
        h: "Staking and unstaking in Trust Wallet",
        p: [
          "Open Trust Wallet, select Solana, tap Stake (or the staking tab), pick a validator, enter an amount and confirm. To get the SOL back, tap the staked position and choose Unstake; after the epoch boundary a Withdraw option appears."
        ],
        code: {
          lines: [
            "# flow",
            "Trust Wallet -> Solana asset -> Stake -> choose validator -> amount -> confirm",
            "",
            "# unstake",
            "staked SOL position -> Unstake -> wait for epoch end -> Withdraw",
            "",
            "# one epoch is 432,000 slots, roughly 2 days on mainnet",
            "solana epoch-info   # shows the current epoch and time remaining"
          ]
        }
      },
      {
        h: "What happens on chain",
        table: {
          head: ["Stage", "When it applies", "What you see"],
          rows: [
            ["Delegation", "Activates at the next epoch boundary", "Stake shows as activating / inactive until then"],
            ["Rewards", "Credited each epoch", "Staked SOL balance grows slowly"],
            ["Unstake request", "Takes effect at the epoch boundary", "Status shows deactivating"],
            ["Withdrawable", "After deactivation completes", "Withdraw moves SOL back to the available balance"]
          ]
        }
      },
      {
        h: "Why rewards can look smaller than the quoted APY",
        p: [
          "The APY shown in the wallet is an estimate based on recent network inflation and the validator's commission. A partial first epoch or a validator with downtime reduces the actual amount. Rewards also compound only if the stake account is large enough that the reward stays above rent and the account's delegation is updated.",
          "If no rewards appear after several epochs, check that the stake is active and that the validator is voting. A validator that falls out of the active set earns little or nothing."
        ],
        warn: "Trust Wallet's staking tab never asks for your secret phrase. Ignore any 'staking support' message that asks you to validate your wallet."
      }
    ],
    faq: [
      { q: "How long does unstaking SOL in Trust Wallet take?", a: "Stake deactivates at an epoch boundary, and one Solana epoch is about two days. The exact wait is the time left in the current epoch plus processing, then you withdraw." },
      { q: "When do Solana staking rewards show up in Trust Wallet?", a: "Solana credits rewards once per epoch. The wallet's displayed reward usually updates after the epoch ends, not continuously." },
      { q: "Why is my staked SOL still inactive after delegating?", a: "New stake activates only at the next epoch boundary. Until then it shows as activating or inactive and does not earn." },
      { q: "Can I change validators without unstaking?", a: "No. To move stake to a different validator you deactivate the stake account, wait for the epoch boundary, withdraw and delegate again." }
    ],
    links: [
      { h: "/qa/solana-staking-activation-epoch-not-showing.html", t: "Staking not active yet", d: "Why new stake shows inactive until the next epoch boundary." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Unstake deactivation epoch", d: "Why unstaked SOL stays deactivating and when it can be withdrawn." },
      { h: "/qa/solana-stake-account-rent-unstake-withdraw.html", t: "Stake account rent", d: "Why the withdrawn amount is slightly less than staked and how the rent returns." }
    ]
  },

  {
    slug: "solana-coinbase-wallet-solana-network",
    group: "solana",
    date: "2026-12-21",
    tag: "Coinbase · Solana",
    question: "Why is my SOL not showing in Coinbase Wallet or after a Coinbase withdrawal?",
    shortQ: "Coinbase Wallet only shows SOL when the Solana network is enabled and you are looking at the right account; a Coinbase exchange withdrawal needs the Solana network selected, and a transfer on another network will not appear",
    title: "Coinbase Wallet SOL Missing: Network and Withdrawal Checks | AutoCat",
    desc: "SOL can be missing in Coinbase Wallet because the Solana network is hidden, you are on a different account, or the exchange withdrawal was sent on another network. Check the tx on chain.",
    keywords: "coinbase wallet solana not showing, coinbase withdraw sol network, coinbase wallet add solana network, coinbase sol missing, coinbase wallet solana balance zero, coinbase sol withdrawal pending",
    lede: "Coinbase uses the same name for two different products: the Coinbase exchange account and the self-custody Coinbase Wallet app. SOL can look missing in either for simple reasons — an unsupported network, a hidden asset, a different account, or a withdrawal still moving. Because every Solana transfer is public, the first step is always the same: find the transaction on a block explorer.",
    short: [
      { b: "Check the withdrawal network first.", t: "On the exchange, SOL must be withdrawn on the Solana network to a Solana address. A withdrawal sent on another chain cannot arrive in a Solana-only wallet." },
      { b: "Enable Solana in Coinbase Wallet.", t: "The self-custody app manages several networks; if Solana is not enabled or you selected an EVM account, the SOL balance will not be visible." },
      { b: "Find the transaction on chain.", t: "If the explorer shows the transfer confirmed to your address, the funds are there and the wallet display is the issue; if not, check the exchange's withdrawal status." }
    ],
    blocks: [
      {
        h: "Exchange withdrawal versus Coinbase Wallet app",
        table: {
          head: ["Where the SOL is", "What to check", "Where to look"],
          rows: [
            ["Coinbase exchange account", "Withdrawal status: pending, completed, or on hold", "Exchange transaction history"],
            ["Self-custody Coinbase Wallet", "Solana network enabled, correct account selected", "Wallet home → network selector"],
            ["Sent to an exchange deposit address", "Deposit network must be Solana", "Exchange deposit history"],
            ["Withdrawal sent on another network", "Not recoverable by the Solana wallet", "Exchange support for recovery options"]
          ]
        }
      },
      {
        h: "Tracing the transfer on Solana",
        p: [
          "Copy the transaction signature from the exchange's withdrawal details or from Coinbase Wallet's activity, and open it in a Solana explorer. The explorer shows the destination address and amount regardless of which app you use."
        ],
        code: {
          lines: [
            "# open a transaction signature on a Solana explorer",
            "https://solscan.io/tx/<SIGNATURE>",
            "https://explorer.solana.com/tx/<SIGNATURE>",
            "",
            "# check the address balance directly over RPC",
            "solana balance <YOUR_SOLANA_ADDRESS> --url mainnet-beta"
          ]
        }
      },
      {
        h: "Showing SOL in Coinbase Wallet",
        p: [
          "In Coinbase Wallet, open the network or account selector and add/enable Solana. Then select the Solana account that holds the address you sent to. Assets hidden from the home screen can be found with the search or the Manage assets screen. If the app was restored from a seed phrase, confirm the Solana address matches the one you sent to — a different account index shows a different address and no balance.",
          "For a transaction that has not shown in the exchange history at all, check whether the exchange marks the withdrawal as pending, on hold or cancelled before assuming the funds left."
        ],
        warn: "Never send SOL to an exchange deposit address on a network the exchange does not support for that asset. Recovery is at the exchange's discretion and usually costs a fee."
      }
    ],
    faq: [
      { q: "Why did my Coinbase SOL withdrawal not arrive in Coinbase Wallet?", a: "Check the withdrawal record: it may still be pending, or it may have been sent to a different address or network than the wallet expects. Viewing the signature on a Solana explorer shows the actual destination." },
      { q: "How do I enable Solana in Coinbase Wallet?", a: "Use the network selector on the wallet home screen and add or enable Solana, then open the Solana account." },
      { q: "Can Coinbase Wallet hold SOL?", a: "Yes. Coinbase Wallet is multi-chain and supports Solana accounts once the Solana network is enabled in the app." },
      { q: "The transaction is confirmed on Solana but the wallet shows zero. What now?", a: "The address probably differs from the one that received the funds, or the wallet is on another network or account. Compare the receiving address in the explorer with the address displayed in the wallet." }
    ],
    links: [
      { h: "/qa/solana-usdc-usdt-official-mint-address.html", t: "Official USDC and USDT mint addresses", d: "Which token mints are the real ones on Solana when a wallet shows a different USDC." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Account does not exist on a new wallet", d: "Why an empty address has no account until its first SOL arrives." },
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal pending", d: "Why a Coinbase withdrawal stays pending and when it is actually sent." }
    ]
  },
  {
    slug: "solana-metamask-solana-import-phantom",
    group: "solana",
    date: "2026-12-21",
    tag: "MetaMask · Solana",
    question: "Can MetaMask hold SOL, and how do I import my Phantom wallet into MetaMask?",
    shortQ: "MetaMask now has Solana accounts, but a Phantom recovery phrase imported into MetaMask can open a different Solana address depending on the derived account; check the address before moving funds, or keep Phantom for Solana and use MetaMask for EVM chains",
    title: "MetaMask Solana: Import a Phantom Wallet and Address Checks | AutoCat",
    desc: "MetaMask can create Solana accounts and import a secret recovery phrase. A Phantom phrase may derive a different Solana address first, so compare addresses before moving any SOL.",
    keywords: "metamask solana wallet, metamask import phantom seed phrase, metamask solana address different, metamask add solana network, metamask hold sol, phantom to metamask, metamask solana account",
    lede: "MetaMask was built for Ethereum and EVM chains. Newer versions add Solana accounts alongside them, so one MetaMask install can show both an EVM account and a Solana account derived from the same secret recovery phrase. That does not mean every Solana address from another wallet appears automatically: different wallets can derive Solana accounts along different paths or show a different account first.",
    short: [
      { b: "Solana in MetaMask is a separate account.", t: "MetaMask derives a Solana key from the same 12-word phrase along the Solana path. It is a different address from the Ethereum address in the same wallet." },
      { b: "Phantom's phrase may derive another address.", t: "Wallets differ in which Solana account they show first. Before sending anything, compare the Solana address MetaMask displays with the Phantom address that holds your funds." },
      { b: "Importing is not a transfer.", t: "If the address matches, MetaMask reads the same on-chain funds. If it does not, nothing was moved and you should keep using Phantom or find the matching account." }
    ],
    blocks: [
      {
        h: "What MetaMask's Solana support does",
        table: {
          head: ["Item", "MetaMask", "Phantom"],
          rows: [
            ["Same seed phrase", "Derives EVM and Solana accounts", "Derives Solana accounts"],
            ["First Solana address", "May differ from Phantom's", "Phantom's account list"],
            ["Tokens (SPL)", "Shown in the Solana account", "Shown in the wallet"],
            ["dApp connection", "Supported on sites that detect MetaMask Solana", "Wide Solana dApp support"]
          ]
        }
      },
      {
        h: "Checking the address before you rely on it",
        p: [
          "In MetaMask open the account menu and the Solana account it derived from your phrase. Copy its address and compare it to the address in Phantom that holds your SOL. Both are base58 public keys; they must match character for character.",
          "Do not delete Phantom or move funds based on a balance that has not appeared. If the MetaMask Solana address is empty while Phantom's has funds, MetaMask is not holding the wallet you expected — they are two different addresses derived from the same words."
        ],
        code: {
          lines: [
            "# compare the two addresses side by side",
            "Phantom   -> your Solana address",
            "MetaMask  -> Solana account address",
            "",
            "# verify a balance independently",
            "solana balance <SOLANA_ADDRESS> --url mainnet-beta",
            "",
            "# never paste a seed phrase into an unverified MetaMask popup or extension"
          ]
        }
      },
      {
        h: "Practical choice for most people",
        p: [
          "Keeping Phantom or Solflare for Solana and MetaMask for Ethereum and L2s avoids address-mismatch confusion and gives each tool one job. A single seed phrase in two wallets also doubles where it is stored; if you do import, make sure both apps sit on devices you control and are updated from official stores.",
          "If you only want to receive SOL to an Ethereum address, you cannot: SOL and ETH live on different chains and need a bridge to cross between them."
        ],
        warn: "MetaMask never needs your Phantom password. Any page asking for a seed phrase or private key to 'connect Phantom to MetaMask' is a drainer."
      }
    ],
    faq: [
      { q: "Does MetaMask support Solana?", a: "MetaMask's newer versions include Solana accounts derived from the wallet's secret recovery phrase. Support for Solana-specific features and dApps still varies." },
      { q: "Why is my Phantom address different in MetaMask after importing the same phrase?", a: "The wallets derive Solana accounts along possibly different paths or show a different account index first. Compare the addresses and keep using the wallet that shows the address holding your funds." },
      { q: "Will importing into MetaMask move my SOL from Phantom?", a: "No. Importing only derives keys. Nothing moves on chain; funds appear under an address if and only if MetaMask derives the same address." },
      { q: "Can I send SOL from MetaMask to Phantom?", a: "Yes. Send SOL from the MetaMask Solana account to your Phantom Solana address; both are on the Solana network." }
    ],
    links: [
      { h: "/qa/solana-seed-phrase-restores-different-address.html", t: "Seed phrase restores a different address", d: "Why one phrase opens different addresses in different wallets." },
      { h: "/qa/solana-keypair-json-64-bytes-vs-32-seed.html", t: "Keypair JSON has 64 numbers", d: "What the exported Phantom key file contains if you import one key instead of the phrase." },
      { h: "/qa/crypto-phantom-multichain-eth-polygon-gas.html", t: "Phantom multichain ETH and Polygon gas", d: "Why an EVM send inside Phantom needs ETH or POL for gas." }
    ]
  },
  {
    slug: "solana-watch-only-wallet-address",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Watch-only",
    question: "How do I watch a Solana wallet or track an address without holding its private key?",
    shortQ: "A Solana address is public, so you can add it read-only to a wallet, a portfolio tracker or an explorer — watching never gives signing access, and it is the safe way to monitor a cold wallet or another trader's address",
    title: "Watch a Solana Wallet Read-Only Without Its Private Key | AutoCat",
    desc: "Any Solana address can be watched read-only in a wallet, explorer or tracker. Watching gives no signing power and cannot move funds, which makes it safe for monitoring cold wallets or traders.",
    keywords: "solana watch only wallet, track solana address without private key, watch solana wallet, solana read only wallet, add solana address to track, monitor solana wallet portfolio",
    lede: "Solana is a public ledger: every address, token balance and transaction is visible to anyone with the address. That is why watching a wallet needs nothing secret. A watch-only entry simply tells a wallet or tracker to display that address's balances and activity. It has no private key, so it cannot sign or send anything.",
    short: [
      { b: "An address is enough to watch.", t: "No seed phrase or key is needed. Adding an address read-only lets a wallet or tracker show its balances and history." },
      { b: "Watching cannot spend.", t: "A watch-only entry holds no key and can never sign a transaction, so monitoring a cold wallet or someone else's address is safe." },
      { b: "For others' wallets, track, don't copy blindly.", t: "You can follow any public address, but a tracker sees only what happens on chain — not the owner's intent, off-chain trades or private keys." }
    ],
    blocks: [
      {
        h: "Ways to watch an address",
        table: {
          head: ["Tool", "How to add", "Best for"],
          rows: [
            ["Phantom / Solflare", "Add wallet → Watch address / Watch-only", "Seeing a cold wallet beside your hot wallets"],
            ["Solana explorer", "Paste the address in the search box", "Checking balances and history quickly"],
            ["Portfolio tracker", "Add address (no key)", "Combined view across many wallets"],
            ["RPC / CLI", "solana account <ADDRESS>", "Scripted monitoring"]
          ]
        }
      },
      {
        h: "Adding a watch-only wallet",
        p: [
          "In Phantom choose Add wallet → Watch a wallet, then paste the public address. Solflare offers a watch-only option when adding an account. Nothing is signed and no key is stored."
        ],
        code: {
          lines: [
            "# read an address over RPC without a key",
            "solana balance <ADDRESS> --url mainnet-beta",
            "solana account <ADDRESS> --url mainnet-beta",
            "",
            "# list recent signatures (needs no key)",
            "solana transaction-history <ADDRESS> --url mainnet-beta"
          ]
        }
      },
      {
        h: "What a watch-only view cannot tell you",
        p: [
          "It shows the on-chain result, not the plan. A wallet that moves SOL to an exchange may be selling or withdrawing; a new token may be an airdrop, a scam or a legit buy. For a cold wallet, check the receive address against your records before moving funds — address poisoning inserts lookalike addresses in history, so copy from your own record, not from a transaction list.",
          "Also remember that watch-only wallets do not hold keys: losing the device loses nothing, and the same address can be watched on many devices."
        ],
        warn: "Never add someone else's seed phrase to 'watch' a wallet. Watching only ever needs the public address; a phrase gives full control and puts funds at risk."
      }
    ],
    faq: [
      { q: "Can I track a Solana wallet with just its address?", a: "Yes. Solana is a public chain; paste the address into an explorer, a wallet's watch-only option or a portfolio tracker." },
      { q: "Does a watch-only wallet give access to funds?", a: "No. It stores no private key and cannot sign transactions, so it cannot send or approve anything." },
      { q: "Is it safe to watch my cold wallet in Phantom?", a: "Yes. Watch-only entries contain only the public address; your cold wallet's seed phrase stays offline." },
      { q: "Will a watch-only wallet show token balances and NFTs?", a: "Most show SOL and SPL tokens, and many show NFTs too, depending on the tracker's indexing. An explorer is the reliable fallback." }
    ],
    links: [
      { h: "/guides/solana-whale-wallet-tracking-free.html", t: "Track Solana whale wallets for free", d: "How to follow large wallets with free tools and public data." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Account does not exist on a new wallet", d: "Why an address with no activity has no on-chain account yet." },
      { h: "/guides/solana-scam-patterns-address-poisoning-airdrops.html", t: "Address poisoning and fake airdrops", d: "How lookalike addresses and airdrops target wallet history." }
    ]
  },
  {
    slug: "solana-wallet-saved-address-address-poisoning",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Address book",
    question: "How do I save an address in Phantom or Solflare so I don't fall for address poisoning?",
    shortQ: "Save the real address as a contact or address-book entry and always pick it from that list instead of copying from transaction history, where an attacker plants a lookalike address with matching first and last characters",
    title: "Solana Address Book: Save Contacts to Beat Address Poisoning | AutoCat",
    desc: "Address poisoning relies on you copying a lookalike address from transaction history. Saving the real address as a contact in Phantom or Solflare and picking it from the list prevents the mistake.",
    keywords: "solana address poisoning, phantom address book, solflare address book saved address, phantom saved contacts, solana lookalike address scam, solana copy address from history, phantom address book add",
    lede: "Address poisoning on Solana works because Solana addresses are long base58 strings and people often check only the first and last few characters. An attacker sends a tiny transfer from an address that shares those characters with someone you pay, so their address appears in your recent history. If you copy from history next time, the money goes to the attacker. The defence is a saved contact list and picking from it.",
    short: [
      { b: "Never copy from history.", t: "Transaction history can show a lookalike address the attacker generated to share your real recipient's first and last characters. Copying from there is how the funds are lost." },
      { b: "Save the address as a contact.", t: "Phantom and Solflare both let you store an address under a name. Picking the saved contact removes any chance of typing or copying the wrong string." },
      { b: "Check more than the ends.", t: "If you must verify by eye, compare a chunk from the middle of the address as well, not just the first 4 and last 4 characters." }
    ],
    blocks: [
      {
        h: "How address poisoning looks",
        p: [
          "An attacker watches the chain, finds a wallet you interact with, and creates a fresh address with first and last characters matching it (for example, the same four at the start and four at the end). They send a tiny amount of SOL or a zero-value token transfer from that address to you so it shows up in your wallet's history with the same look.",
          "Nothing is wrong with your wallet or the recipient. The attack only succeeds if you copy the wrong line from history when making a payment."
        ],
        table: {
          head: ["What you see", "What is really happening"],
          rows: [
            ["A new address in history matching first/last characters", "Attacker's lookalike address, not your contact"],
            ["A tiny or zero-value deposit from an unknown address", "The poisoning transfer planted to appear in your history"],
            ["A saved contact with a different middle", "Do not use; compare the full address against your own record"]
          ]
        }
      },
      {
        h: "Saving a contact in Phantom and Solflare",
        p: [
          "In Phantom, open the recipient's address page or the send screen's address field and choose Save to address book (or add it from Settings → Address book). In Solflare, book a saved address from the account or transfer screen. Give it a clear name and store it before you ever need to send."
        ],
        code: {
          lines: [
            "# Phantom: send screen -> address field -> Save address / Address book",
            "# Solflare: Portfolio -> Saved addresses -> Add address",
            "",
            "# verify the full address against your own record, e.g. a message from the exchange",
            "# first 4 ... middle 4 ... last 4",
            "7xKX...9qF2...4sTb"
          ]
        }
      },
      {
        h: "When sending to a new address",
        p: [
          "Send a small test amount first, confirm the receiver got it, then send the rest. For exchange deposits, copy the address from the exchange's own deposit page and paste it into your wallet's send field — never take the address from your wallet history.",
          "Check the network as well: an ERC-20 address or a Tron address is not a Solana address, and a token with a similar name on another chain is not the same asset."
        ],
        warn: "An airdrop NFT or token in your wallet that says 'claim reward here' or shows a website is almost always a scam trying to get you to sign a draining transaction."
      }
    ],
    faq: [
      { q: "Can someone steal my SOL just by sending me a lookalike address?", a: "No. The poison transfer is harmless by itself. It only works if you later copy the attacker's address from history instead of your saved recipient." },
      { q: "Does Phantom have an address book?", a: "Yes. Phantom lets you save addresses as contacts and pick them when sending. Solflare has a Saved addresses section with the same purpose." },
      { q: "Should I send a test amount first?", a: "Yes, for a new recipient or a large amount. A small test transfer confirms the full address and network before the rest is sent." },
      { q: "What do I do if I already sent funds to a poison address?", a: "The transaction cannot be reversed. The attacker controls that address; report it to the platform where you saw it and treat it as lost." }
    ],
    links: [
      { h: "/guides/solana-scam-patterns-address-poisoning-airdrops.html", t: "Address poisoning and fake airdrops", d: "The patterns attackers use and how to spot them before signing." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning glossary entry", d: "A short definition of the attack and its usual warning signs." },
      { h: "/qa/solana-base58-no-checksum-pitfalls.html", t: "Base58 addresses have no checksum", d: "Why one wrong character in a Solana address creates a different valid address." }
    ]
  },
  {
    slug: "solana-wallet-qr-code-receive-sol",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Receive",
    question: "How do I show my Solana address as a QR code to receive SOL, and why won't it scan?",
    shortQ: "Press Receive in Phantom or Solflare to show a QR code of your base58 Solana address; the QR is just the address text, so it does not expire — a scanner that fails is reading a payment-request QR with an amount or a different chain, not your receive address",
    title: "Solana Receive QR Code: How to Show It and Fix Scanning | AutoCat",
    desc: "A Solana receive QR code simply encodes your base58 address. It does not expire. Scanning problems usually come from payment-request QRs, screen glare or a scanner expecting an Ethereum-style link.",
    keywords: "solana qr code receive, phantom receive qr code not scanning, solana address qr code, solflare receive qr, solana pay qr request, receive sol qr code, solana qr code scanner",
    lede: "Every Solana wallet has a Receive screen that shows your public address as text and as a QR code. That QR code contains only the address, so it can be printed and reused. A QR that fails or says expired is usually a different thing — a payment request that includes an amount and a one-time transaction — or a scanner that expects a link format.",
    short: [
      { b: "The receive QR never expires.", t: "Phantom and Solflare's Receive QR encodes your base58 address. Your address does not change, so the code stays valid." },
      { b: "Payment requests are different.", t: "A Solana Pay request QR includes an amount and a reference, and the transaction behind it can expire. That is the QR that says 'transaction expired'." },
      { b: "Scanners can fail for simple reasons.", t: "Low brightness, glare, a camera too close or a scanner that only accepts a sol: URI. Try another wallet's scanner or copy the address text." }
    ],
    blocks: [
      {
        h: "Receive address QR versus payment request QR",
        table: {
          head: ["QR type", "Contains", "Expires"],
          rows: [
            ["Wallet receive QR", "Your public address", "No"],
            ["Solana Pay transfer request", "Address, amount, reference", "The transaction it builds can expire"],
            ["Solana Pay transaction request", "A link to a server that builds the tx", "Yes, the server's transaction expires"]
          ]
        }
      },
      {
        h: "Showing and scanning it",
        p: [
          "In Phantom tap Receive; in Solflare open Receive on the account. Raise the screen brightness before the other person scans. If they scan with a generic camera app they will see the address text, which they can copy into their wallet."
        ],
        code: {
          lines: [
            "# the QR is just the address string, e.g.",
            "7xKXtg2CW87d97TXJSDpbD5jBkheTqA83TZRuJosgAsU",
            "",
            "# a wallet scanner accepts the address or a sol: URI;",
            "# generic camera apps show the text to copy",
            "",
            "# compare the address shown after scanning with the one on the Receive screen"
          ]
        }
      },
      {
        h: "When it will not scan",
        p: [
          "Clean the camera lens and avoid reflections on the screen. Zoom out slightly so the whole code is inside the frame. If the other wallet only accepts a link or QR from certain wallets, paste the address text instead — that always works for a plain SOL transfer.",
          "If a scanned QR opens a web page asking you to connect a wallet to 'claim' or 'receive' funds, close it. Receiving SOL never requires connecting or signing anything."
        ],
        warn: "Never scan a QR code from an unknown source and approve a transaction on the page it opens. Scanning a stranger's QR is a common way to sign a wallet-draining transaction."
      }
    ],
    faq: [
      { q: "Does a Solana receive QR code expire?", a: "No. Phantom and Solflare's receive QR encodes only your address, which does not change." },
      { q: "Why does my QR code say transaction expired?", a: "That is a Solana Pay payment request, not a plain receive address. The transaction the request builds has a blockhash that expires; ask the sender to generate a new request." },
      { q: "Can I receive SOL with just my address text?", a: "Yes. The QR is only a convenient way to display the address. Copy and send the address text if scanning fails." },
      { q: "Why does my camera show text instead of opening a wallet?", a: "Generic camera apps read the QR content, which is the address. Open it with your wallet's scanner or copy the text into the wallet's send field." }
    ],
    links: [
      { h: "/qa/solana-solana-pay-qr-expired-message.html", t: "Solana Pay QR transaction expired", d: "Why a Solana Pay payment request expires and how to regenerate it." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Account does not exist on a new wallet", d: "Why a brand-new address shows no account until it receives its first SOL." },
      { h: "/guides/solana-scam-patterns-address-poisoning-airdrops.html", t: "Scam patterns: QR and address tricks", d: "How QR codes and lookalike addresses are used to mislead wallet users." }
    ]
  },

  {
    slug: "solana-wallet-export-transaction-history-csv",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · History",
    question: "How do I export my Solana wallet's transaction history to CSV for taxes or records?",
    shortQ: "Wallets do not store your full history — they read it from the chain — so an export means paging every signature and transaction for the address through an explorer, a portfolio tool or your own RPC script, then converting to CSV",
    title: "Export Solana Transaction History to CSV: Explorers and Scripts | AutoCat",
    desc: "Exporting Solana history means fetching every signature for the address and its token accounts, then turning them into CSV rows. Wallets show only a recent slice; a script or tax tool gets it all.",
    keywords: "solana transaction history csv, export solana transactions, phantom export history, solana tax csv, solana wallet export, solscan csv export, solana transaction download",
    lede: "A Solana wallet is a key, not a database. The history screen in Phantom or Solflare is a recent view fetched from an RPC or an indexer. To get a complete record for tax or accounting you need to walk all of an address's signatures — including its token accounts, since an SPL token transfer is a transaction on the token account owned by the wallet — and decode what each one did.",
    short: [
      { b: "Wallets show a recent slice.", t: "The activity tab is a few dozen to a few hundred transactions loaded from the network. A complete export has to page through the address's entire signature history." },
      { b: "Token accounts count too.", t: "SPL token transfers touch the token account derived from the wallet, not just the wallet address. A complete history includes signatures for the associated token accounts as well." },
      { b: "CSV tools want amounts and prices.", t: "Cost basis needs the value in fiat at the time of each trade. A raw chain export has token amounts and signatures; a portfolio or tax tool adds the prices." }
    ],
    blocks: [
      {
        h: "What a complete Solana history needs",
        p: [
          "For each wallet address, collect the list of signatures with <code>getSignaturesForAddress</code>, paging with the <code>before</code> cursor until there are no more. Then fetch each transaction with <code>getTransaction</code>, decode the instructions and token balance changes, and write one row per movement: time, signature, counterparty, asset, amount and fee.",
          "If you only need a record for one year or for a few tokens, a staking or swap export from a portfolio tracker is often enough."
        ],
        table: {
          head: ["Method", "Completeness", "Effort"],
          rows: [
            ["Explorer's CSV button", "Limited / partial, often per page", "Low"],
            ["Portfolio / tax tool (address import)", "Full history, priced", "Low, may cost money"],
            ["Your own RPC script", "Full and exact", "Needs code and an RPC key"],
            ["Wallet activity screen", "Recent only", "None, not an export"]
          ]
        }
      },
      {
        h: "Getting the data through RPC",
        p: [
          "The two calls are pagination and decode. With JSON-RPC, ask for the signatures first, then request transaction details in batches, using a provider key because the public endpoint rate-limits."
        ],
        code: {
          lines: [
            "# page every signature for an address (max 1000 per call)",
            "curl -s https://YOUR_RPC -X POST -H 'Content-Type: application/json' -d '",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getSignaturesForAddress\",",
            " \"params\":[\"<ADDRESS>\",{\"limit\":1000}]}'",
            "",
            "# fetch one transaction with balance changes",
            "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"getTransaction\",",
            " \"params\":[\"<SIGNATURE>\",{\"encoding\":\"jsonParsed\",\"maxSupportedTransactionVersion\":0}]}",
            "",
            "# repeat with \"before\": \"<last signature>\" until the page is empty"
          ]
        }
      },
      {
        h: "Before you file the numbers",
        p: [
          "Check that swaps show both the token out and the token in — a swap is one transaction with two movements. Include fees, bounties and failed transactions separately: a failed transaction still cost a fee but moved no tokens. Read the decimals from the token mint, not the raw integer amount.",
          "Keep the original export and the timestamped prices you used. If you move cost basis to another tax year, the record should make clear which price source was used."
        ],
        note: "A raw CSV from an explorer is a starting point, not a tax report. Rows need deduplication and pricing before they match a filing."
      }
    ],
    faq: [
      { q: "Can I export my full Phantom transaction history to CSV?", a: "Not from Phantom's activity screen, which only shows a recent slice. Use an explorer's export for a page, a portfolio tool that imports the address, or your own script over an RPC." },
      { q: "Why are some of my token trades missing from an address-only export?", a: "SPL token transfers are recorded on the token accounts owned by the wallet. Include the associated token accounts' signatures as well as the wallet address." },
      { q: "Do I need an RPC API key for a full export?", a: "For more than a few hundred transactions, yes. Public endpoints rate-limit quickly; a provider key gives a stable quota." },
      { q: "Are failed Solana transactions included in history exports?", a: "They appear on chain and cost a fee, but they move no tokens. Keep them for fee accounting and exclude them from asset cost basis." }
    ],
    links: [
      { h: "/qa/crypto-crypto-tax-fifo-cost-basis-error.html", t: "Crypto tax FIFO cost basis errors", d: "Where cost basis calculations usually go wrong and how to check them." },
      { h: "/qa/crypto-koinly-api-sync-missing-tx.html", t: "Koinly sync missing transactions", d: "Why a tax importer can miss trades and how to fill the gaps." },
      { h: "/qa/solana-getsignaturesforaddress-before-until.html", t: "Page getSignaturesForAddress with before", d: "How to walk every signature without skipping rows." }
    ]
  },
  {
    slug: "solana-phantom-activity-pending-stuck",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Activity",
    question: "Why is my Phantom activity stuck on 'pending', and did my transaction go through?",
    shortQ: "A pending entry in Phantom means the wallet is still waiting for a confirmation or the signature has not landed before the blockhash expires; look up the signature on a Solana explorer — if it is confirmed there, the money moved and Phantom's display is lagging, if it is absent and the blockhash expired it will never land",
    title: "Phantom Activity Stuck Pending: Did the Transaction Go Through? | AutoCat",
    desc: "Phantom shows a transaction as pending until it is confirmed or until its blockhash expires. An explorer lookup settles whether the funds moved; a missing transaction can be ignored or resent.",
    keywords: "phantom pending transaction, phantom activity pending, phantom transaction stuck, phantom pending too long, solana transaction pending phantom, phantom did my transaction go through, phantom pending disappeared",
    lede: "Phantom adds an activity entry the moment you sign and send a transaction. It marks it pending while it waits for the network to confirm it. Solana transactions carry a recent blockhash that is valid for roughly one to two minutes; if the transaction has not landed by then, it expires and can never land. Phantom's pending label is just a local view of that state, so the explorer is the source of truth.",
    short: [
      { b: "Check the signature on an explorer.", t: "Copy the transaction signature from Phantom and open it on Solscan or Solana Explorer. Confirmed there means it landed; no result means it did not." },
      { b: "Pending usually ends within a minute.", t: "A valid Solana transaction confirms in seconds. If it is still pending after a couple of minutes the blockhash has most likely expired and the transaction will not land." },
      { b: "Expired means safe to decide.", t: "A transaction that never landed did not move funds or charge a priority fee. You can retry or cancel; resending the same signed transaction is safe only before it expires." }
    ],
    blocks: [
      {
        h: "What the pending state means",
        p: [
          "When you sign, Phantom computes a recent blockhash and builds the transaction. The signature is the transaction's ID. Phantom submits it to an RPC and listens for that signature. Until the network includes it in a confirmed block or the blockhash expires, Phantom shows it as pending.",
          "Phantom's own history is not the ledger. It can take a few seconds to refresh after a confirmation, and a wallet restored from a seed phrase has no history of its own at all until it re-reads the chain."
        ],
        table: {
          head: ["Explorer result", "What it means", "What to do"],
          rows: [
            ["Found, success", "Funds moved", "Nothing; if Phantom still says pending, refresh or restart the app"],
            ["Found, failed", "Transaction landed but reverted; fee paid", "Read the error; fix the cause before retrying"],
            ["Not found, under 2 minutes", "Still in flight", "Wait a little; do not send a second payment yet"],
            ["Not found, blockhash expired", "Never landed; no funds moved", "Retry with a fresh transaction or drop it"]
          ]
        }
      },
      {
        h: "Checking from the wallet or the command line",
        p: [
          "In Phantom tap the pending entry to see the signature and open it in the explorer. In a terminal, ask an RPC whether the signature exists and what its status is."
        ],
        code: {
          lines: [
            "# is the transaction confirmed?",
            "solana confirm -v <SIGNATURE> --url mainnet-beta",
            "",
            "# status of a signature over JSON-RPC",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getSignatureStatuses\",",
            " \"params\":[[\"<SIGNATURE>\"],{\"searchTransactionHistory\":true}]}",
            "",
            "# the blockhash of the transaction is valid for ~150 blocks (~60-90 s)"
          ]
        }
      },
      {
        h: "Retrying without paying twice",
        p: [
          "If the explorer shows the transaction succeeded, do not send it again. If it is not found and you are past the blockhash lifetime, the transaction cannot land — build a new one. Before the expiry you can also resend the exact same signed transaction; the same transaction can only succeed once.",
          "For a large transfer, wait for the explorer confirmation rather than trusting the pending row. If Phantom continues to show a stale pending entry after the chain says otherwise, clear the app's cache or reinstall it; the history will be re-read from the chain."
        ],
        warn: "Don't press send again on a payment that is still within its blockhash window. If the first copy lands after the second, the recipient gets both."
      }
    ],
    faq: [
      { q: "How long should a Phantom transaction stay pending?", a: "Seconds normally. A transaction that has not been confirmed after about 1–2 minutes has usually expired with its blockhash and will never land." },
      { q: "If a transaction expired, was my SOL taken?", a: "No. An expired transaction that never landed moves no funds. A failed transaction that did land pays its fee but reverts the transfer." },
      { q: "Why does Phantom still show pending after the explorer says confirmed?", a: "The wallet's local activity view lags. Refresh the wallet or restart the app; the chain state is final." },
      { q: "Can I cancel a pending Solana transaction?", a: "You cannot remove a submitted transaction, but you can wait for its blockhash to expire. Some wallets offer to replace it with a zero-value self transfer using the same blockhash to overwrite it." }
    ],
    links: [
      { h: "/qa/solana-phantom-transaction-dropped-unconfirmed.html", t: "Phantom dropped transaction warning", d: "What Phantom means when it says a transaction may have been dropped." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "BlockhashNotFound after a minute", d: "Why a transaction fails once its blockhash expires and how to rebuild it." },
      { h: "/qa/solana-solscan-transaction-not-found.html", t: "Transaction not on Solscan yet", d: "Why a just-sent transaction can be missing from an explorer." }
    ]
  },
  {
    slug: "solana-ledger-live-solana-account-missing",
    group: "solana",
    date: "2026-12-21",
    tag: "Ledger Live · Solana",
    question: "Why doesn't my Ledger Live app show my Solana account or balance?",
    shortQ: "Ledger Live needs the Solana app installed on the device and the Solana account added under Accounts; if the address exists but shows zero, the account index differs or Ledger Live's chain sync is behind — check the address on a Solana explorer",
    title: "Ledger Live Solana Account Missing or Zero: Fixes and Checks | AutoCat",
    desc: "If Ledger Live shows no Solana account, install the Solana app, add the account in Ledger Live, and check the address on an explorer. Different account indexes explain zero balances.",
    keywords: "ledger live solana not showing, ledger live solana account missing, ledger live sol add account, ledger solana balance zero, ledger live solana sync, ledger solana app install",
    lede: "Ledger Live only shows accounts you have added to it, and it reads their balances from its own chain indexers. A Solana account can be missing for two different reasons: it was never added, or the Ledger device is deriving a different account index than the one holding the funds. A Solana explorer tells you which address actually holds the money, regardless of what Ledger Live displays.",
    short: [
      { b: "Add the Solana account in Ledger Live.", t: "Install the Solana app on the Ledger, then in Ledger Live choose Add account → Solana and approve on the device. Accounts are not added automatically." },
      { b: "Account index may differ.", t: "Ledger Live can derive several Solana accounts from one seed. If the first one is empty, add the next account index; the address with funds is the one you want." },
      { b: "Check the address on an explorer.", t: "Paste the address Ledger Live shows into Solscan or Solana Explorer. If the balance is there, the account is fine and Ledger Live's display or sync is the issue." }
    ],
    blocks: [
      {
        h: "Installing the app and adding the account",
        p: [
          "Connect and unlock the Ledger, open Ledger Live → My Ledger and install or update the Solana app. Then go to Accounts → Add account → Solana, connect the device, and approve the account derivation on the device screen. Give the account a name and let Ledger Live sync."
        ],
        code: {
          lines: [
            "# Ledger Live flow",
            "My Ledger -> install/update Solana app",
            "Accounts -> Add account -> Solana -> approve on device",
            "",
            "# if the first account is empty, add another account (next index)",
            "Add account -> Solana -> choose the next account",
            "",
            "# verify any displayed address on chain",
            "https://solscan.io/account/<ADDRESS>"
          ]
        }
      },
      {
        h: "Why the balance can show zero",
        table: {
          head: ["Cause", "How to confirm", "Fix"],
          rows: [
            ["Wrong account index", "Compare Ledger Live address with the address that received the funds", "Add the next Solana account until the address matches"],
            ["Solana app outdated", "Ledger Live → My Ledger shows an update", "Update the Solana app and firmware"],
            ["Sync lag on Ledger Live's indexer", "Explorer shows the balance but Ledger Live does not", "Refresh or resync the account; wait and retry"],
            ["Funds were on a different wallet", "The address with funds is not derived from this Ledger", "Use the wallet that owns that address"]
          ]
        }
      },
      {
        h: "Using Solflare or Phantom with the Ledger instead",
        p: [
          "Ledger Live's Solana support is limited for staking and SPL tokens. Many holders connect the Ledger to Solflare or Phantom (Access via Ledger) where the same device keys can sign swaps, staking and token transfers. The Ledger must have the Solana app open while the third-party wallet is connected.",
          "Whichever app is used, the device screen shows each transaction for approval. Never type the recovery phrase into any software wallet, including a desktop app pretending to be Ledger Live."
        ],
        warn: "Download Ledger Live only from ledger.com. Fake Ledger Live installers and popups asking for your 24 words are a common way to drain a Ledger wallet."
      }
    ],
    faq: [
      { q: "Why does Ledger Live not list Solana after I installed the app?", a: "Installing the app on the device is not enough: you must add a Solana account in Ledger Live (Accounts → Add account → Solana) and approve it on the device." },
      { q: "My Ledger Live Solana account shows zero but I sent SOL there. What happened?", a: "Check the receiving address on a Solana explorer. If the balance is there, Ledger Live is showing a different account index or its sync is behind; add the next account or resync." },
      { q: "Does Ledger Live support SPL tokens and staking on Solana?", a: "Ledger Live has limited Solana features. For SPL tokens, swaps or staking, connect the same Ledger to Solflare or Phantom with the Solana app open." },
      { q: "Can I restore my Ledger Solana account in Phantom by seed phrase?", a: "You could, but that defeats the hardware wallet. Connect the Ledger to Phantom or Solflare instead so the key stays on the device." }
    ],
    links: [
      { h: "/qa/solana-ledger-solana-app-update-required.html", t: "Ledger Solana app update required", d: "Why a wallet asks for the Ledger Solana app to be updated before signing." },
      { h: "/qa/solana-ledger-transport-error-device-not-found.html", t: "Ledger TransportError", d: "Why a Ledger is not found by the browser or app and how to fix it." },
      { h: "/qa/solana-solflare-connect-ledger.html", t: "Connect a Ledger to Solflare", d: "How to access Ledger accounts in Solflare and match the account index." }
    ]
  },
  {
    slug: "solana-wallet-address-case-sensitive",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Addresses",
    question: "Are Solana addresses case-sensitive, and what happens if I change the capitalisation?",
    shortQ: "Yes — a Solana address is base58 and every character is case-sensitive; changing one letter's case produces a different address or an invalid one, so always copy and paste the address exactly as shown",
    title: "Are Solana Addresses Case-Sensitive? Base58 Rules Explained | AutoCat",
    desc: "Solana addresses use base58, so upper and lower case are different characters. Changing the case of one letter gives a different address or an invalid string, and funds sent there may be lost.",
    keywords: "solana address case sensitive, solana address lowercase, solana base58 uppercase lowercase, solana address uppercase, is solana address case sensitive, solana address invalid characters, solana address format",
    lede: "Solana public keys are 32 bytes shown in base58, an encoding that uses digits and both upper- and lower-case letters. In base58, 'a' and 'A' are two different symbols. So the capitalisation of a Solana address is part of the address, not a styling choice — unlike Ethereum hex addresses, which are case-insensitive.",
    short: [
      { b: "Case is part of the address.", t: "Base58 maps upper and lower case to different values. Changing a lowercase 'k' to 'K' changes what the string decodes to." },
      { b: "It is not a hex address.", t: "Ethereum addresses are hex and case-insensitive; Solana addresses are base58 and case-sensitive. Do not apply the Ethereum habit here." },
      { b: "Wrong case fails or goes elsewhere.", t: "Usually a case change makes the string invalid base58 for a 32-byte key and wallets reject it. Sometimes it decodes to a different valid address — and that address belongs to nobody you know." }
    ],
    blocks: [
      {
        h: "Base58 at a glance",
        p: [
          "Base58 is the Bitcoin alphabet of 58 characters: digits 1–9 and letters except 0, O, I and l, with upper and lower case distinct. A 32-byte value becomes a string of about 43 to 44 characters.",
          "The Solana runtime only accepts a 32-byte public key. A string with one character's case flipped can fail the length or alphabet check, or decode to a different 32-byte key."
        ],
        table: {
          head: ["Address style", "Case", "Length", "Checksum"],
          rows: [
            ["Solana (base58)", "Case-sensitive", "32–44 chars", "None in the string"],
            ["Ethereum (hex)", "Case-insensitive (EIP-55 mixed case for display)", "0x + 40 chars", "EIP-55 optional"],
            ["Bitcoin bech32", "Case-insensitive, lower preferred", "variable", "Yes"]
          ]
        }
      },
      {
        h: "Checking a Solana address",
        p: [
          "Paste the full address and compare it character by character, or better, send a small test amount first. A wallet holding a valid address shows the shortened form with the same middle characters as well as the ends."
        ],
        code: {
          lines: [
            "# length and character check with a one-liner (Python)",
            "python3 -c \"import base58,sys; b=base58.b58decode(sys.argv[1]); print(len(b), 'bytes')\" <ADDRESS>",
            "",
            "# valid base58 decodes to 32 bytes; anything else is not a Solana address",
            "# note: a 32-byte result is not proof you have the right person's address"
          ]
        }
      },
      {
        h: "Practice that avoids the problem",
        p: [
          "Always copy from the source that owns the address — the exchange deposit page, the recipient's own message, a saved contact. Do not retype an address from a screenshot or a chat by hand. And remember that changing case in a URL is harmless for web pages (domains are case-insensitive) but not for Solana addresses (the path after solscan.io/account/ is case-sensitive)."
        ],
        warn: "Some exchanges block deposits to uppercase or lowercase-only Solana addresses as part of travel-rule checks. If an exchange says an address format is invalid, re-copy the original address instead of editing it."
      }
    ],
    faq: [
      { q: "Does the case of a Solana address matter?", a: "Yes. Solana addresses are base58, where upper and lower case are different characters. Changing case changes the address or makes it invalid." },
      { q: "Is Solana case-sensitive like Ethereum?", a: "No. Ethereum addresses are hexadecimal and case-insensitive (mixed case is only a display checksum). Solana uses base58 and is case-sensitive." },
      { q: "What if I changed one letter's case by accident?", a: "The wallet will normally reject the string as an invalid address. If it accepts it, it is a different 32-byte address and not your intended recipient." },
      { q: "Does a Solana address have a checksum?", a: "The address string itself has none. The 32-byte key format and the base58 alphabet reject many typos, but a typo that still decodes is a different valid address." }
    ],
    links: [
      { h: "/qa/solana-base58-no-checksum-pitfalls.html", t: "Base58 has no checksum pitfalls", d: "Why a one-character typo can still produce a valid-looking Solana address." },
      { h: "/errors/base58-non-base58-character.html", t: "Non-base58 character error", d: "What the error means when an address contains 0, O, I or l." },
      { h: "/qa/solana-wallet-saved-address-address-poisoning.html", t: "Save addresses as contacts", d: "How a saved address list prevents lookalike-address mistakes." }
    ]
  },
  {
    slug: "solana-send-sol-between-wallets-steps",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Send",
    question: "How do I send SOL from one wallet to another, and what do I need to check before confirming?",
    shortQ: "Open the sending wallet, choose Send, paste the recipient's Solana address, enter the amount, review the fee and network, and confirm; the sender needs enough SOL left over for the rent-exempt minimum and the network fee",
    title: "How to Send SOL Between Wallets: Steps and Checks | AutoCat",
    desc: "Sending SOL takes a recipient address, an amount, and a small network fee. Leave the rent-exempt minimum in the sender wallet, confirm the network is mainnet, and test with a small amount first.",
    keywords: "how to send sol, send sol phantom to phantom, solana send sol steps, send sol fee, solana transfer sol wallet, phantom send sol, solflare send sol",
    lede: "A SOL transfer is one of the simplest transactions on Solana: it moves lamports from your account to another address for a fee of 5,000 lamports (0.000005 SOL) plus any priority fee. Most failed or misdirected sends come from a wrong address, a wrong network, or trying to send the entire balance when the wallet needs to keep a rent-exempt deposit.",
    short: [
      { b: "Address, amount, confirm.", t: "Paste the recipient's Solana address (base58, case-sensitive), type the amount, check the fee and confirm in the wallet. The transfer lands in seconds." },
      { b: "Keep the rent-exempt minimum.", t: "An account cannot go below the rent-exempt amount while it still exists. Sending 'max' leaves about 0.00089 SOL behind, plus the fee." },
      { b: "Send on Solana, not another network.", t: "Both wallets must be on the Solana network. Check the recipient address format and the network selector before signing." }
    ],
    blocks: [
      {
        h: "Step by step",
        p: [
          "In Phantom tap Send, choose SOL, paste the recipient address into the address field (the wallet shows a shortened preview to check), enter the amount, review the network fee and recipient, then confirm. In Solflare the same flow is under Send."
        ],
        code: {
          lines: [
            "# from the Solana CLI, for reference",
            "solana transfer <RECIPIENT_ADDRESS> 0.5 --url mainnet-beta \\",
            "  --keypair /path/to/sender-keypair.json",
            "",
            "# check the fee before sending",
            "solana fees --url mainnet-beta",
            "",
            "# what arrives is exactly the lamports you send; the fee is paid on top"
          ]
        }
      },
      {
        h: "Checks before you confirm",
        table: {
          head: ["Check", "Why it matters"],
          rows: [
            ["Recipient address, full string", "Base58 is case-sensitive and has no checksum"],
            ["Network selector = Mainnet", "Devnet/testnet sends do not reach a real wallet"],
            ["Amount + fee vs balance", "‘Max’ leaves the rent-exempt minimum behind"],
            ["First time recipient", "Send a small test amount first"],
            ["Token vs SOL", "USDC/USDT need the token mint; sending SOL is not sending USDC"]
          ]
        }
      },
      {
        h: "How long it takes and what it costs",
        p: [
          "A normal SOL transfer confirms in a few seconds. The base fee is 5,000 lamports per signature; if the network is busy the wallet may add a priority fee of a few thousand lamports. A transfer to a brand-new address also creates that account and funds its rent-exempt deposit out of the amount sent.",
          "The recipient's wallet will show the incoming transaction in its activity tab as soon as the RPC it uses sees the block."
        ],
        note: "If a transfer has not confirmed after a minute or two, check the signature on an explorer before sending again."
      }
    ],
    faq: [
      { q: "How much does it cost to send SOL?", a: "The base fee is 5,000 lamports (0.000005 SOL) per signature, plus any optional priority fee. It is paid by the sender on top of the amount sent." },
      { q: "Why can't I send my entire SOL balance?", a: "The sender account must keep the rent-exempt minimum (about 0.00089 SOL) and the fee. Use the wallet's Max option, which subtracts them." },
      { q: "How long does a SOL transfer take?", a: "Usually a few seconds once confirmed by the network. A busy period can add some delay or require a priority fee." },
      { q: "Do I need to create the recipient's account first?", a: "No. A system transfer to a new address creates the account automatically and charges its rent-exempt deposit from the transferred amount." }
    ],
    links: [
      { h: "/qa/solana-cannot-send-full-sol-balance-rent-exempt.html", t: "Why you can't send the full SOL balance", d: "The rent-exempt minimum that has to stay in the sender account." },
      { h: "/qa/solana-transaction-fee-how-much.html", t: "How much a Solana transaction costs", d: "Base fee, priority fee and what a typical transfer or swap costs." },
      { h: "/qa/solana-sent-sol-wrong-address-recovery.html", t: "SOL sent to the wrong address", d: "What can and cannot be recovered after a transfer to a wrong address." }
    ]
  },

  {
    slug: "solana-sent-sol-wrong-address-recovery",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Recovery",
    question: "I sent SOL to the wrong address — can I get it back?",
    shortQ: "A confirmed Solana transfer cannot be reversed; if the wrong address is a wallet you control, import that wallet and send it back, and if it is an address with no owner (a mistyped or non-existent key) it is usually lost — but a token account address you own can be recovered by closing it",
    title: "SOL Sent to the Wrong Address: What Can Be Recovered | AutoCat",
    desc: "Solana transfers are irreversible. Funds sent to a wallet you own can be recovered; funds sent to a mistyped or unknown address usually cannot. A token-account address you own is an exception.",
    keywords: "sent sol wrong address, solana transfer wrong address recover, solana sent to wrong wallet, recover sol sent wrong, solana transaction irreversible, solana typo address recovery",
    lede: "A Solana transaction is final once confirmed: there is no support desk or admin who can undo it. What you can do depends on who holds the key to the address you sent to. If it is another wallet of yours, or an exchange deposit that missed a memo, there may be a path back. If the address was mistyped or belongs to a stranger, the SOL belongs to whoever can sign for it — usually nobody you can reach.",
    short: [
      { b: "Confirmed transfers cannot be reversed.", t: "Solana has no chargeback. A block producer cannot edit a confirmed transaction, and no wallet can pull funds back from another address." },
      { b: "It depends on who owns the address.", t: "Your own second wallet or an exchange account can return funds. An address that exists but belongs to someone else will not." },
      { b: "Act quickly and keep the evidence.", t: "Save the signature and tell the exchange immediately if the address was theirs. For truly ownerless addresses, a small recovery path exists only when the address is a token account you own." }
    ],
    blocks: [
      {
        h: "Cases and what is possible",
        table: {
          head: ["Where the SOL went", "Recoverable?", "What to do"],
          rows: [
            ["Your own other wallet or a wallet you can restore", "Yes", "Import that wallet, send it back"],
            ["An exchange deposit address (no memo/tag)", "Sometimes", "Contact exchange support with the signature immediately"],
            ["A random typed or pasted address", "No", "The key holder is unknown; treat as lost"],
            ["A token account (ATA) that belongs to your wallet", "Usually yes", "Close the token account to reclaim its lamports"],
            ["An address that never existed (typo that still decodes)", "No", "No one holds the key; funds are stuck"],
            ["A contract or program address", "Rarely", "Only if the program has a withdrawal instruction"]
          ]
        }
      },
      {
        h: "How to find out where it went",
        p: [
          "Open the transaction signature in a Solana explorer and read the transfer destination. Then ask: do I hold a wallet for that address? Is it a token account derived from my wallet? Is it an exchange address? The answer decides the path."
        ],
        code: {
          lines: [
            "# inspect the destination of a transaction",
            "solana confirm -v <SIGNATURE> --url mainnet-beta",
            "https://solscan.io/tx/<SIGNATURE>",
            "",
            "# check whether an address is a token account (owner + mint)",
            "spl-token account-info <ADDRESS> --url mainnet-beta",
            "",
            "# check whether it is your own associated token account",
            "spl-token address --owner <YOUR_WALLET> --token <MINT> --verbose"
          ]
        }
      },
      {
        h: "The token-account exception",
        p: [
          "If the address you sent SOL to is an associated token account (ATA) that belongs to your wallet — the kind of address phantom or a DEX shows for a token — the SOL was added to that token account's lamport balance rather than lost. Empty the token balance, then close the token account; closing returns its lamports, including the extra SOL, to its owner (you).",
          "If the ATA did not exist yet, a plain SOL transfer creates a system-owned account at that address. Initializing the token account for that mint (creating the account in your wallet) turns it into your token account, after which closing it returns the lamports. Do this with care and confirm each transaction on an explorer."
        ],
        warn: "Anyone who contacts you claiming they can recover funds to a random address for an upfront fee is a scammer. Only the holder of the private key can sign a transaction from an address."
      }
    ],
    faq: [
      { q: "Can Solana validators or wallet support reverse a transaction?", a: "No. Confirmed transfers are final. Wallet support can only help you understand what happened, not move funds back." },
      { q: "I sent SOL to my own token account address by mistake. Can I get it back?", a: "Usually yes. The SOL sits in that token account's lamports. Close the token account (with a zero token balance) and its lamports return to your wallet." },
      { q: "I sent SOL to an exchange address without a memo. What now?", a: "Contact the exchange support right away with the transaction signature. Some exchanges can credit the deposit manually for a fee; others will not." },
      { q: "What if the address was a typo that still looks valid?", a: "Base58 has no checksum, so a typo can decode to another valid 32-byte address. Unless you hold its key, the SOL is unspendable by you." }
    ],
    links: [
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to the wrong address", d: "General recovery paths across chains and why most fail." },
      { h: "/qa/solana-sent-sol-to-token-account-recovery.html", t: "SOL sent to a token account", d: "How a token account holds lamports and how closing it recovers them." },
      { h: "/qa/solana-base58-no-checksum-pitfalls.html", t: "Base58 addresses have no checksum", d: "Why a mistyped address can still be a valid different address." }
    ]
  },
  {
    slug: "solana-sent-usdc-wrong-wallet-recovery",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Tokens",
    question: "I sent USDC or another token to the wrong Solana wallet — can I get it back?",
    shortQ: "An SPL token transfer is as final as SOL, but the funds are recoverable if the receiving address is a wallet you control — import it or add the token by mint; if it went to a stranger or to a token account for the wrong mint, it is usually stuck",
    title: "USDC Sent to the Wrong Solana Wallet: Recovery and Limits | AutoCat",
    desc: "SPL token transfers are irreversible. Funds sent to a wallet you own can be moved back; funds sent to a stranger or to an address for a different mint are usually unrecoverable.",
    keywords: "sent usdc wrong solana wallet, solana token wrong address, recover spl token sent wrong, usdc solana wrong wallet, solana spl transfer wrong mint, phantom sent token wrong",
    lede: "SPL tokens live in token accounts that belong to a wallet. Sending USDC to the wrong Solana wallet moves the tokens into a token account owned by whoever owns that wallet. If that wallet is yours, the tokens are yours and easy to move back. If it is not, the transaction is final — except for a few cases where the receiving account belongs to you under a different mint or owner.",
    short: [
      { b: "Your own wallet: easy to recover.", t: "Import the receiving wallet (or add it) and add the token by its mint address to see the balance, then send it back." },
      { b: "Stranger's wallet: unrecoverable.", t: "The tokens belong to whoever holds that wallet's key. No wallet, exchange or support team can move them back." },
      { b: "Check the mint before assuming.", t: "A token only shows when the token account's mint is the real USDC mint. A fake USDC or a different mint sent to your account is a different asset." }
    ],
    blocks: [
      {
        h: "Where the tokens landed",
        p: [
          "A token transfer moves an amount of one mint from your token account to the recipient's associated token account for that same mint. The recipient wallet's owner controls that token account. To see what arrived, open the recipient address on a Solana explorer and look at its token accounts.",
          "If you sent USDC on Solana to an Ethereum address or a Solana address copied from another chain, the transfer either fails or goes to an address on Solana that has nothing to do with the intended recipient."
        ],
        table: {
          head: ["Destination", "Status", "Action"],
          rows: [
            ["Your own Solana wallet", "Yours", "Add token by mint, then send back or swap"],
            ["A stranger's Solana wallet", "Lost to you", "None: transfer is final"],
            ["An exchange Solana deposit address", "Exchange holds it", "Contact support with signature and mint"],
            ["Wrong mint or fake token", "Different asset", "It is not USDC; verify the mint address"],
            ["Ethereum-style 0x address", "Not a Solana address", "Transfer would have failed or gone nowhere"]
          ]
        }
      },
      {
        h: "Recovering to your own wallet",
        p: [
          "Add the receiving wallet to Phantom or Solflare (import its seed phrase or key), then add the token by mint address — USDC on Solana is <code>EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v</code>, USDT is <code>Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB</code>. Once the balance shows, send it to the intended address."
        ],
        code: {
          lines: [
            "# list a wallet's token accounts with amounts (RPC jsonParsed)",
            "solana account <WALLET_ADDRESS> --url mainnet-beta   # SOL only",
            "spl-token accounts --owner <WALLET_ADDRESS> --url mainnet-beta",
            "",
            "# the real USDC and USDT mints on Solana",
            "USDC  EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v",
            "USDT  Es9vMFrzaCERmJfrF4H2FYD4KCoNkY11McCe8BenwNYB"
          ]
        }
      },
      {
        h: "If the recipient is an exchange",
        p: [
          "If the funds went to an exchange's Solana deposit address, the exchange can see them and may credit your account or return them after verification. Open a ticket immediately with the transaction signature, the mint address, the amount and your account ID. Recovery, if offered, usually carries a fee and takes days.",
          "If the address was a stranger's, do not pay anyone who claims they can recover it. Only the owner of the destination wallet can sign a transfer back."
        ],
        warn: "A fake 'USDC' airdropped to your wallet is not real USDC. Check the token's mint address in the wallet or explorer before trusting any balance."
      }
    ],
    faq: [
      { q: "Can I reverse a USDC transfer on Solana?", a: "No. Confirmed SPL token transfers are final. The only path back is the cooperation of the wallet's owner — which is you if the address is yours." },
      { q: "Can I send USDC from Solana to an Ethereum address?", a: "No. USDC on Solana is an SPL token on the Solana network. Moving between chains requires a bridge or a centralized exchange." },
      { q: "Why doesn't the USDC show in my wallet after receiving it?", a: "The token may need to be added by mint address, or the wallet is showing a token account that was not indexed yet. Check the address on an explorer." },
      { q: "Someone offered to recover my lost USDC for a fee. Is that real?", a: "It is almost certainly a scam. Recovery from a stranger's wallet is impossible without their key; a fee request is a second loss." }
    ],
    links: [
      { h: "/qa/solana-usdc-usdt-official-mint-address.html", t: "Official USDC and USDT mint addresses", d: "The real Solana mint addresses for USDC and USDT and why fakes exist." },
      { h: "/qa/solana-sent-sol-to-token-account-recovery.html", t: "SOL sent to a token account", d: "How SOL inside a token account can be recovered by closing it." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent on the wrong network", d: "Why network mismatches are not recoverable and the exchange path." }
    ]
  },
  {
    slug: "solana-sent-sol-to-token-account-recovery",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Recovery",
    question: "I sent SOL to a token account address by mistake — is that SOL lost?",
    shortQ: "No — a token account is a normal Solana account that can hold lamports, so SOL sent to your own token account sits in its balance and comes back to the owner when the token account is closed after its token balance is zero",
    title: "SOL Sent to a Token Account: How to Get It Back | AutoCat",
    desc: "SOL sent to your own SPL token account is not lost. It adds to the account's lamports, and closing the token account after emptying its tokens returns all of them to the owner.",
    keywords: "sent sol to token account, solana sol stuck token account, recover sol sent to ata, close token account rent sol, solana token account lamports, spl-token close account sol",
    lede: "Each SPL token you hold lives in its own token account, and that account is a regular Solana account with a lamport balance. Its minimum balance is the rent-exempt deposit. If you send SOL to the token account's address instead of your wallet address, the lamports simply join that account's balance. The owner of the token account — which is your wallet — can recover them by closing the account once it holds no tokens.",
    short: [
      { b: "Token accounts hold lamports.", t: "An SPL token account stores its SOL deposit as lamports like any account. SOL sent there is not missing; it is in the account balance." },
      { b: "Closing returns the lamports.", t: "When a token account has zero tokens, closing it sends its full lamport balance — rent deposit plus any extra SOL sent — to its owner." },
      { b: "Act carefully if it still holds tokens.", t: "A token account with a non-zero balance cannot be closed. Sell, transfer or burn the token first, or use the wallet's account tools that handle this." }
    ],
    blocks: [
      {
        h: "How to confirm where your SOL is",
        p: [
          "Open the destination address in a Solana explorer. If it is a token account, the page shows its owner, its mint and its token amount, and its SOL balance includes both the rent deposit and anything sent to it.",
          "If the destination address does not exist yet (an associated token account that was never created), a system transfer from your wallet creates a plain system-owned account there. In that case you can initialize the token account for that mint through your wallet, after which closing it returns the SOL."
        ],
        table: {
          head: ["Token account state", "SOL sent to it", "How to recover"],
          rows: [
            ["Exists, tokens held", "Added to its lamport balance", "Empty the tokens, then close the account"],
            ["Exists, zero tokens", "Added to its lamport balance", "Close it from wallet or spl-token"],
            ["Does not exist yet", "Creates a system account at the PDA address", "Initialize the token account, then close it"]
          ]
        }
      },
      {
        h: "Closing a token account from the CLI",
        p: [
          "With the Solana CLI and the owner wallet, the <code>spl-token close</code> command closes the account and sends its lamports to the destination wallet. Use the same mint that the token account belongs to."
        ],
        code: {
          lines: [
            "# find the token account address for a mint in your wallet",
            "spl-token accounts --owner <YOUR_WALLET> --url mainnet-beta",
            "",
            "# close it (requires token balance to be zero) and send lamports to your wallet",
            "spl-token close <TOKEN_ACCOUNT_ADDRESS> --url mainnet-beta \\",
            "  --owner <YOUR_KEYPAIR> --recipient <YOUR_WALLET>",
            "",
            "# or from Phantom: token menu -> Close account / Manage assets -> close"
          ]
        }
      },
      {
        h: "If the wallet does not offer a close button",
        p: [
          "Some wallets hide the close option for tokens they do not recognise. In that case the spl-token CLI is the reliable route, or a reputable token-account tool that shows the exact account and the destination before signing. Check the destination is your own wallet address and the token account address matches the one that got the transfer.",
          "After closing, the rent deposit and the extra SOL arrive in the destination wallet in one transaction. Nothing is charged except the network fee for the close."
        ],
        warn: "Do not use 'burn and earn' sites that promise rewards for closing accounts. Closing a token account only returns your own lamports; any reward offer is a scam."
      }
    ],
    faq: [
      { q: "Is SOL sent to a token account lost?", a: "No, if the token account belongs to you. The SOL is part of that account's balance and is returned when the account is closed." },
      { q: "Why does closing a token account fail?", a: "The account still has a non-zero token balance, or you are not the owner, or the account was already closed. Empty the tokens first." },
      { q: "What if the token account did not exist when I sent SOL?", a: "The transfer created a system-owned account at that address. Initialize the token account for that mint in your wallet, then close it to recover the lamports." },
      { q: "Will the SOL come back automatically?", a: "No. It stays in the token account until you close the account. Closing sends the entire balance to the owner's destination wallet." }
    ],
    links: [
      { h: "/qa/solana-associated-token-account-derivation.html", t: "How an associated token account is derived", d: "Why a token account address is predictable from your wallet and the mint." },
      { h: "/qa/solana-spl-token-burn-close-account-rent.html", t: "Burn tokens and close the account", d: "How to burn an SPL token balance and reclaim the account rent." },
      { h: "/guides/solana-token-account-rent-and-closing.html", t: "Token account rent and closing", d: "How much rent a token account holds and when closing returns it." }
    ]
  },
  {
    slug: "solana-transaction-fee-how-much",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Fees",
    question: "How much does a Solana transaction cost in 2026?",
    shortQ: "Every Solana transaction pays a base fee of 5,000 lamports (0.000005 SOL) per signature plus an optional priority fee set in micro-lamports per compute unit; a simple transfer costs about 0.000005 SOL, while a busy swap often pays a few thousand to a few tens of thousands of lamports in priority fees",
    title: "How Much Does a Solana Transaction Cost? Base and Priority Fees | AutoCat",
    desc: "Solana charges 5,000 lamports per signature plus an optional priority fee. A transfer costs about 0.000005 SOL; swaps add priority fees that rise when the network is busy.",
    keywords: "solana transaction fee, solana fee per transaction, solana priority fee cost, how much is a solana transaction fee, solana base fee 5000 lamports, solana swap fee cost, solana compute unit price",
    lede: "Solana fees have two parts. The base fee is fixed by the protocol: 5,000 lamports per signature, about $0.001 at a $200 SOL. On top of that, a sender can attach a priority fee to be processed ahead of other transactions. Priority fees are priced per compute unit, so the limit you set and the price you bid decide the extra cost — a swap can cost from a fraction of a cent to a few cents when the network is busy.",
    short: [
      { b: "Base fee is 5,000 lamports per signature.", t: "One signature means 0.000005 SOL. A standard transfer has one signature; a multisig transaction has more." },
      { b: "Priority fee = compute unit limit × price per unit.", t: "The wallet sets a compute unit limit (up to 1.4 million per transaction) and a price in micro-lamports per CU. Only the units used are charged, up to the limit." },
      { b: "Rent is separate from fees.", t: "New accounts need a refundable rent-exempt deposit (for example a token account). It is not a fee: you get it back when the account is closed." }
    ],
    blocks: [
      {
        h: "The fee formula",
        p: [
          "Protocol fee = 5,000 lamports × number of signatures. Priority fee = ceil(compute unit limit × compute unit price / 1,000,000) lamports. Compute unit price is given in micro-lamports (millionths of a lamport) per compute unit.",
          "If you set a limit of 200,000 CU and a price of 10,000 micro-lamports per CU, the maximum priority fee is 2,000 lamports. Set 1,000,000 micro-lamports on the same limit and it becomes 200,000 lamports (0.0002 SOL)."
        ],
        table: {
          head: ["Transaction", "Signatures", "Typical total cost"],
          rows: [
            ["SOL transfer", "1", "5,000 lamports + tiny priority fee"],
            ["SPL token transfer", "1", "5,000 + priority fee; first time also a refundable token-account deposit"],
            ["Swap on a DEX", "1", "5,000 + priority fee (often thousands of lamports when busy)"],
            ["Multisig (2-of-3)", "2 or more", "5,000 × signers + priority fee"]
          ]
        }
      },
      {
        h: "Reading a fee from a transaction",
        p: [
          "Explorers show the fee in lamports and in SOL. The RPC returns the fee per transaction and the compute units consumed in the meta."
        ],
        code: {
          lines: [
            "# fee reported by the RPC for a confirmed transaction",
            "meta.fee            # lamports, includes signatures and priority fee",
            "meta.computeUnitsConsumed",
            "",
            "# convert lamports to SOL",
            "1 SOL = 1,000,000,000 lamports",
            "5,000 lamports = 0.000005 SOL",
            "",
            "# current base fee",
            "solana fees --url mainnet-beta"
          ]
        }
      },
      {
        h: "What makes fees go up",
        p: [
          "Priority fees are a market: when many transactions compete for a block's compute budget, validators pick the highest bidders. Memecoin launches and airdrops spike the suggested fee. Wallets estimate the price from recent fees and let you override it.",
          "Paying a very high limit with a low price is not expensive by itself, because you only pay for the units used, but the limit is what the wallet reserves in the fee preview. Setting the limit close to what a transaction needs keeps the estimate honest."
        ],
        note: "Rent-exempt deposits, account creation and Jito tips are not protocol fees. A Jito tip goes to validators through a bundle and is optional."
      }
    ],
    faq: [
      { q: "What is the minimum fee for a Solana transaction?", a: "5,000 lamports per signature — 0.000005 SOL — regardless of how much SOL or tokens the transaction moves." },
      { q: "Why is my swap fee higher than a transfer?", a: "Swaps use more compute and usually carry a priority fee bid to land during busy periods. The base fee stays 5,000 lamports; the priority fee is the variable part." },
      { q: "Do I get rent back?", a: "Rent-exempt deposits on accounts like token accounts are refundable when the account is closed. Network fees are not refundable." },
      { q: "Is a Jito tip part of the Solana fee?", a: "No. A Jito tip is a separate optional payment to validators for bundle inclusion. It is not charged by the protocol." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "Priority fee and compute unit limit", d: "How the compute unit limit and price combine into the priority fee." },
      { h: "/qa/solana-base-fee-5000-lamports-signature.html", t: "Why fees are a multiple of 5,000 lamports", d: "The per-signature base fee and what it covers." },
      { h: "/qa/solana-priority-fee-to-validator-simd-0096.html", t: "Who receives the priority fee", d: "How SIMD-0096 changed where priority fees go." }
    ]
  },
  {
    slug: "solana-phantom-set-priority-fee-lower",
    group: "solana",
    date: "2026-12-21",
    tag: "Phantom · Fees",
    question: "How do I change the priority fee in Phantom, and why is my transaction paying too much SOL?",
    shortQ: "Phantom's transaction settings let you set the priority fee to Low, Medium, High or a custom amount before signing; a swap that suddenly costs thousands of lamports is usually Phantom's 'High' or auto estimate reacting to network congestion, not a fee the protocol charges",
    title: "Phantom Priority Fee: Change It and Stop Overpaying SOL | AutoCat",
    desc: "Phantom lets you choose Low, Medium, High or a custom priority fee per transaction. If swaps cost too much SOL, the fee setting or network congestion is raising the estimate, not the base fee.",
    keywords: "phantom priority fee setting, phantom reduce priority fee, phantom transaction fee too high, phantom custom priority fee, phantom swap paying too much sol, phantom fee setting low medium high",
    lede: "Phantom adds a priority fee to every transaction so it lands during congestion. The setting lives in Phantom's transaction or fee preferences, and it can be changed per transaction on the confirmation screen. Because the priority fee is what the wallet bids, not a protocol charge, lowering it saves SOL — at the cost of a slower or dropped transaction when the network is busy.",
    short: [
      { b: "Priority fee is a setting you control.", t: "Phantom offers Low, Medium, High or a custom value. It is added on top of the fixed 5,000-lamport base fee and paid only in full if the transaction lands." },
      { b: "High fees follow congestion.", t: "When blocks are full Phantom's automatic estimate rises sharply. On a quiet network the same swap costs a fraction of that." },
      { b: "Too low means it may not land.", t: "Underpaying during a memecoin rush can leave the transaction pending until its blockhash expires. Pick a fee that matches the moment." }
    ],
    blocks: [
      {
        h: "Where the setting is",
        p: [
          "Open Phantom → Settings → Transaction Settings (or Preferences → Priority Fee). Choose Low, Medium, High or Custom. On the transaction confirmation screen a fee row shows the estimated fee; tapping it opens the same choice for that transaction only."
        ],
        code: {
          lines: [
            "# Phantom desktop/mobile path",
            "Settings -> Transaction Settings / Preferences -> Priority Fee -> Low | Medium | High | Custom",
            "",
            "# per-transaction",
            "confirmation screen -> network fee row -> change",
            "",
            "# remember: base fee is always 5,000 lamports per signature"
          ]
        }
      },
      {
        h: "What the options mean",
        table: {
          head: ["Setting", "When it lands", "Cost"],
          rows: [
            ["Low", "Quiet network, non-urgent transfers", "Smallest priority fee; may wait when busy"],
            ["Medium", "Normal use", "Moderate; the usual default"],
            ["High", "Congestion, urgent swap", "Highest automatic bid; can be a few cents"],
            ["Custom", "You know the current market", "You set the number; wallet uses exactly that"]
          ]
        }
      },
      {
        h: "Why a swap can cost thousands of lamports",
        p: [
          "A swap uses more compute units than a transfer, and the priority fee formula multiplies units by price. Phantom also re-estimates the price just before sending, so in a busy moment the fee preview can be much higher than yesterday's. The fee is deducted only if the transaction is processed; an expired transaction does not charge the priority fee.",
          "If you set a custom fee and transactions keep failing to land, raise it a little rather than jumping straight to the top. Check recent fees on a block explorer or a fee dashboard to see the current range."
        ],
        warn: "A wallet asking you to approve a fee larger than the value of the transfer is telling you the network is congested. Consider waiting instead of confirming."
      }
    ],
    faq: [
      { q: "How do I lower the priority fee in Phantom?", a: "Settings → Transaction Settings → Priority Fee, choose Low or Custom. You can also change it from the fee row on the confirmation screen for one transaction." },
      { q: "Why is Phantom's fee estimate so high?", a: "Phantom estimates the priority fee from recent network fees, which spike during congestion. The base fee is still 5,000 lamports; the estimate is the optional bid." },
      { q: "Do I pay the priority fee if the transaction fails to land?", a: "No. If the transaction expires or is dropped, no fee is charged. A transaction that lands and then fails on chain does pay the fee." },
      { q: "What happens if I set the priority fee too low?", a: "The transaction may not be included before its blockhash expires. You can raise the fee and send again after it expires." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-cu-limit-explained.html", t: "How the priority fee is calculated", d: "Compute unit limit times unit price and why a high limit overpays." },
      { h: "/qa/solana-priority-fee-too-low.html", t: "Priority fee too low", d: "Why a transaction fails to land even with a priority fee attached." },
      { h: "/qa/solana-transaction-fee-how-much.html", t: "What a Solana transaction costs", d: "The base fee, the priority fee and typical totals." }
    ]
  },

  {
    slug: "solana-cancel-pending-transaction-replace",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Transactions",
    question: "Can I cancel or speed up a pending Solana transaction?",
    shortQ: "Solana has no mempool to edit, so a pending transaction can only be outrun: wait for its blockhash to expire (about a minute), or send a replacement transaction signed by the same fee payer with the same blockhash and a higher priority fee so it lands first",
    title: "Cancel or Speed Up a Pending Solana Transaction: What Works | AutoCat",
    desc: "You cannot delete a submitted Solana transaction. You can wait for its blockhash to expire or send a higher-fee transaction using the same blockhash so the original is rejected.",
    keywords: "cancel solana transaction, solana transaction pending cancel, speed up solana transaction, solana replace transaction blockhash, phantom cancel transaction, solana stuck transaction",
    lede: "Solana does not keep a mempool of waiting transactions the way Ethereum does. A signed transaction either lands in a block before its recent blockhash expires, or it becomes invalid and can never land. That gives two options for a pending payment: wait roughly a minute for expiry, or race it with a replacement that uses the same blockhash and fee payer and pays more, so the network accepts only one.",
    short: [
      { b: "Nothing can delete a signed transaction.", t: "Once submitted, the signature is public. You cannot revoke it; you can only make it expire or beat it to the block." },
      { b: "Wait for the blockhash to expire.", t: "A Solana blockhash is valid for about 150 blocks (60–90 seconds). After that the transaction is invalid and will never land." },
      { b: "A replacement can win the race.", t: "A second transaction from the same fee payer with the same blockhash and a higher priority fee can land first; the original then fails with an expired blockhash." }
    ],
    blocks: [
      {
        h: "What a wallet's cancel or speed-up does",
        p: [
          "When Phantom or another wallet offers Speed up or Cancel, it builds a new transaction with the same recent blockhash and the same fee payer (your wallet), paying a higher priority fee. If the new transaction lands first, the network marks the blockhash used for that payer and the original can no longer land.",
          "This is a race, not a recall. If the original lands first, the replacement fails and the original payment went through. The method matters most when the original was low-fee and the network is busy."
        ],
        table: {
          head: ["Goal", "Method", "Success"],
          rows: [
            ["Cancel before it lands", "Zero-amount self transfer, same blockhash, higher fee", "Usually if the original was stuck"],
            ["Speed up", "Re-send the same transfer with a higher fee", "Usually if the original was stuck"],
            ["Guaranteed cancel", "Wait for blockhash expiry", "Always — it can no longer land"],
            ["Undo a confirmed payment", "None", "Impossible"]
          ]
        }
      },
      {
        h: "Doing it manually",
        p: [
          "If the wallet does not offer it, the same effect can be built with a tool or script: take the recent blockhash from the pending transaction, build a small transaction from the same fee payer with that blockhash, set a priority fee above the original, sign and send. Both transactions compete and the higher fee usually wins."
        ],
        code: {
          lines: [
            "# inspect the pending transaction's blockhash and fee payer",
            "https://solscan.io/tx/<SIGNATURE>",
            "",
            "# if the wallet does not have a cancel button, simply wait:",
            "# blockhash lifetime is ~150 blocks (~60-90 seconds)",
            "",
            "# after expiry, the transaction can never land and",
            "# no priority fee is charged for it"
          ]
        }
      },
      {
        h: "When to just wait",
        p: [
          "For most payments, waiting a minute is safer than racing. If the transaction has already expired, nothing more is needed. Check the explorer before sending again; if the original somehow lands after you sent a replacement, you will have paid twice.",
          "A confirmed transaction cannot be cancelled, speed-up or reversed. If it is already in a block, the funds moved and the only path is the recipient sending them back."
        ],
        warn: "Never enter your seed phrase into a 'transaction cancel' website. Cancelling is a transaction you can build yourself or wait out; no site needs your keys."
      }
    ],
    faq: [
      { q: "How long does a pending Solana transaction stay valid?", a: "Until its recent blockhash expires, roughly 150 blocks or 60–90 seconds. After that it can never land." },
      { q: "How do I cancel a transaction in Phantom?", a: "Use the wallet's Cancel option if shown, which sends a competing transaction with the same blockhash and a higher fee, or simply wait for the blockhash to expire." },
      { q: "Can a Solana transaction be reversed once confirmed?", a: "No. Confirmed transactions are final; only the recipient can send the funds back." },
      { q: "If I speed up a transaction, do I pay both fees?", a: "Only the transaction that lands pays its fee. The one that fails with an expired blockhash charges nothing." }
    ],
    links: [
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "BlockhashNotFound after a minute", d: "Why transactions expire and how the 150-block window works." },
      { h: "/qa/solana-phantom-activity-pending-stuck.html", t: "Phantom activity stuck pending", d: "How to tell whether a pending transaction actually landed." },
      { h: "/qa/solana-resend-transaction-duplicate-risk.html", t: "Resending a Solana transaction", d: "When resending the same signed transaction is safe and when it can double-pay." }
    ]
  },
  {
    slug: "solana-exchange-sol-withdrawal-not-arrived",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Exchange",
    question: "The exchange says my SOL withdrawal is complete, but it hasn't arrived in my wallet. Why?",
    shortQ: "Find the withdrawal's transaction signature in the exchange history and open it on a Solana explorer; if it shows the transfer to your address confirmed, the wallet display or RPC is lagging — if it shows a different address or is missing, the exchange sent it elsewhere or has not broadcast it yet",
    title: "Exchange SOL Withdrawal Not Arrived: Trace It On Chain | AutoCat",
    desc: "An exchange SOL withdrawal can be traced by its signature on a Solana explorer. Confirmed to your address means the wallet is lagging; another destination is an exchange issue.",
    keywords: "solana withdrawal not arrived, exchange sol withdrawal missing, binance sol withdrawal not showing, upbit sol withdrawal delayed, bybit sol withdrawal not arrived, solana deposit not credited, withdrawal complete but not in wallet",
    lede: "Exchanges mark a withdrawal 'completed' when they broadcast a transaction, or sometimes when they queue it in a batch. The on-chain transfer is public: the exchange's history gives you a transaction signature or ID, and a Solana explorer shows where the SOL went and how many confirmations it has. Comparing that to your wallet address settles whether the problem is the exchange, the network or the wallet display.",
    short: [
      { b: "Get the transaction signature.", t: "Open the exchange's withdrawal history and copy the txid/signature for the withdrawal. Every Solana transfer has one." },
      { b: "Check the destination on an explorer.", t: "If the signature shows SOL arriving at your address and is confirmed, the funds are yours; the wallet is slow or looking at the wrong address or network." },
      { b: "If the destination differs, it's the exchange.", t: "A wrong address, a different Solana address or no transaction at all must be raised with exchange support, with the signature and your deposit details." }
    ],
    blocks: [
      {
        h: "What the explorer tells you",
        table: {
          head: ["What you see on the explorer", "Meaning", "Next step"],
          rows: [
            ["Confirmed transfer to your address", "Funds arrived", "Refresh wallet or add the token by mint; check you're on the right account"],
            ["Pending / not found yet", "Exchange broadcast or queued it late", "Wait a few minutes; check exchange status"],
            ["Transfer to a different address", "Wrong address was entered or tagged", "Contact exchange support immediately with the signature"],
            ["No signature shown in exchange history", "Withdrawal queued, on hold or rejected", "Check exchange withdrawal status and any verification holds"]
          ]
        }
      },
      {
        h: "Tracing it",
        p: [
          "Paste the signature into Solscan or Solana Explorer. The transaction page shows the sender, the destination address, the amount in SOL and the confirmation status. Compare the destination with the address you copied from your wallet — check the case and the middle characters."
        ],
        code: {
          lines: [
            "# open the transaction",
            "https://solscan.io/tx/<SIGNATURE>",
            "https://explorer.solana.com/tx/<SIGNATURE>",
            "",
            "# check the balance of the destination address",
            "solana balance <YOUR_ADDRESS> --url mainnet-beta",
            "",
            "# confirmed signature status through RPC",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getSignatureStatuses\",",
            " \"params\":[[\"<SIGNATURE>\"],{\"searchTransactionHistory\":true}]}"
          ]
        }
      },
      {
        h: "When the SOL is confirmed to your address but the wallet shows zero",
        p: [
          "If the explorer shows the SOL at your address, the chain is fine. Common causes on the wallet side: the wallet is on devnet or a custom RPC, it is showing another account in Phantom's multi-wallet list, or its RPC is lagging. Switch back to the default RPC, select the right account, and refresh. You can also import the address read-only in an explorer to see the balance.",
          "If the withdrawal was USDC or USDT rather than SOL, the token needs to be the official mint and visible in the wallet; an exchange withdrawal of a non-native token is a token transfer, not a SOL deposit."
        ],
        warn: "Exchange support will never ask for your seed phrase or wallet password. They need the transaction signature, not your keys."
      }
    ],
    faq: [
      { q: "How long does a Solana withdrawal from an exchange take?", a: "Once broadcast, a Solana transfer confirms in seconds. Exchanges can delay the broadcast for review, batching or withdrawals holds, which can take minutes to hours." },
      { q: "The exchange says completed but the explorer shows nothing. What now?", a: "The exchange has probably not broadcast yet or sent it on another network. Contact support with the withdrawal ID and ask for the transaction signature." },
      { q: "The explorer shows the SOL at my address but my wallet shows zero. Why?", a: "The wallet is likely on another account, network or a lagging RPC. Switch to the default mainnet RPC, select the right account and refresh." },
      { q: "Can exchange support recover a withdrawal sent to the wrong Solana address?", a: "Only if the address is one of the exchange's own. For an external wrong address, the transfer is final." }
    ],
    links: [
      { h: "/qa/solana-solscan-transaction-not-found.html", t: "Transaction not on Solscan yet", d: "Why a recent withdrawal is not visible on an explorer and when it will be." },
      { h: "/qa/solana-phantom-balance-not-updating.html", t: "Wallet balance not updating", d: "Why a received transfer can take time to appear in a wallet." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Deposit not credited by exchange", d: "Why an exchange may not credit a deposit and what support needs." }
    ]
  },
  {
    slug: "solana-network-congestion-priority-fee",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Congestion",
    question: "Solana is congested and my transaction keeps failing — how much priority fee should I add?",
    shortQ: "During congestion, raise the priority fee to the current suggested range for a few minutes rather than blindly to the maximum; check the recent fee percentile, keep the compute unit limit tight, and retry with a fresh blockhash instead of resending an expired transaction",
    title: "Solana Congestion: How Much Priority Fee to Add When Busy | AutoCat",
    desc: "When Solana is congested, add a priority fee based on recent fee data, not a guess. Keep compute unit limits tight, use a fresh blockhash and retry; extreme fees usually just mean waiting.",
    keywords: "solana network congestion priority fee, solana transaction failing congestion, solana priority fee how much, solana fees spike, solana transaction not landing busy, solana congestion 2026",
    lede: "Solana blocks have a fixed compute budget. When demand exceeds it, validators order transactions by priority fee and drop the rest until the blockhash expires. During a busy period — a big memecoin launch, an airdrop claim wave — the recommended fee jumps. The right response is to read what the network is currently charging, bid within that range, and keep transactions small.",
    short: [
      { b: "Read the current fee, don't guess.", t: "Recent prioritization fees show the range being paid. Targeting the middle-to-upper range lands most transactions without overpaying." },
      { b: "Smaller transactions land more often.", t: "Lower compute usage and fewer accounts make a transaction cheaper to include and less likely to fail or be dropped." },
      { b: "Retry with a fresh blockhash.", t: "An expired transaction can never land. Build a new one each retry; resending an old signature does nothing." }
    ],
    blocks: [
      {
        h: "How the network decides what lands",
        p: [
          "Each block's compute is allocated to the transactions willing to pay the most per compute unit. A transaction whose fee is below the market waits until it expires or is dropped. When the spike passes, fees fall back quickly — often within minutes.",
          "Validators also consider account write locks: transactions touching the same popular account (a mint, a hot pool) conflict and serialize, so even a high fee may wait its turn."
        ],
        table: {
          head: ["Symptom", "Likely cause", "Response"],
          rows: [
            ["Transaction not landing for a minute", "Priority fee below current range", "Check recent fees and raise slightly"],
            ["Transaction fails with blockhash expired", "It waited out its lifetime", "Rebuild with fresh blockhash and fee"],
            ["ComputeBudgetExceeded", "Compute limit too low for the instruction", "Raise CU limit, not price, or simplify"],
            ["Simulation fails before send", "Account state changed", "Refresh quote/state and rebuild"]
          ]
        }
      },
      {
        h: "Reading the fee market",
        p: [
          "Wallets show a Low/Medium/High estimate. For your own transaction, an RPC call gives the recent priority fees per writable account; use a recent percentile as your price."
        ],
        code: {
          lines: [
            "# recent prioritization fees (micro-lamports per CU)",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getRecentPrioritizationFees\",",
            " \"params\":[[\"<ACCOUNT_YOU_WRITE>\"]]}",
            "",
            "# fee = ceil(cu_limit * cu_price / 1e6) lamports",
            "# e.g. 200,000 CU * 50,000 micro-lamports/CU = 10,000 lamports",
            "",
            "# keep the compute unit limit close to the actual usage"
          ]
        }
      },
      {
        h: "Practical steps during a spike",
        p: [
          "1) Wait a minute and check whether fees are returning to normal. 2) If you must act now, set a priority fee in the recent upper range and a tight compute limit. 3) Use a fresh blockhash for each attempt. 4) Avoid bundling several actions into one huge transaction when the network is full. 5) For trading tools, Jito bundles with a tip are an alternative when ordinary transactions are being dropped.",
          "Do not raise the fee to an extreme number out of frustration: you pay for the bid when it lands, and the spike will pass."
        ],
        warn: "An RPC endpoint of your own or a paid provider matters during congestion — a rate-limited public endpoint may be dropping your sends before they reach the validator."
      }
    ],
    faq: [
      { q: "How much priority fee should I pay on Solana when it's busy?", a: "Match the recent fee range returned by the network or the wallet's High setting. Check current fees rather than a fixed number; they fall quickly after the spike." },
      { q: "Why does my transaction keep expiring?", a: "It is not being included before its blockhash lifetime ends, usually because its priority fee is below what blocks are paying. Rebuild with a higher fee and a fresh blockhash." },
      { q: "Does a higher compute unit limit get my transaction in faster?", a: "No. It raises the maximum fee the transaction can pay and reserves more block space. Only the price per compute unit affects ordering, and lower CU usage lands more easily." },
      { q: "When will Solana fees go back to normal?", a: "Congestion spikes from launches and airdrops usually clear within minutes to hours. The recent-fee API shows the current level." }
    ],
    links: [
      { h: "/qa/solana-priority-fee-too-low.html", t: "Priority fee too low", d: "How a low fee leaves a transaction waiting until it expires." },
      { h: "/qa/solana-jito-tip-vs-priority-fee.html", t: "Jito tip vs priority fee", d: "When a bundle tip is a better path than an ordinary fee during congestion." },
      { h: "/qa/solana-transaction-fee-how-much.html", t: "Solana transaction fees", d: "The base fee, priority fee formula and typical totals." }
    ]
  },
  {
    slug: "solana-resend-transaction-duplicate-risk",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Transactions",
    question: "Is it safe to resend the same Solana transaction when it seems stuck?",
    shortQ: "Resending the exact same signed transaction is safe because a signature can only land once, but building and signing a brand-new payment to the same recipient can pay twice if the first one later confirms — always check the explorer first",
    title: "Resending a Stuck Solana Transaction: Duplicate Risk Check | AutoCat",
    desc: "Resending the identical signed transaction is safe: Solana accepts a signature only once. Signing a new payment to the same recipient is not, because both can land and double-pay.",
    keywords: "resend solana transaction, solana transaction duplicate, solana double send, resend same transaction solana, solana stuck transaction resend safe, same signature twice solana, already processed solana",
    lede: "Solana identifies a transaction by its signature. If you broadcast the identical signed bytes again, the network either processes it or refuses it as already processed — it can never execute twice. The danger starts when a wallet builds a new transaction for the same payment: that has a new signature and is a second, independent transfer that can also land.",
    short: [
      { b: "Same signature, one execution.", t: "Resending the identical signed transaction can only succeed once. Older copies are rejected as already processed." },
      { b: "A new signature is a second payment.", t: "If you rebuild the transfer from scratch, sign a new transaction and the first also lands, the recipient gets both amounts." },
      { b: "Check before you re-sign.", t: "Look up the signature on an explorer. Confirmed means done; not found and expired means safe to send a fresh transaction." }
    ],
    blocks: [
      {
        h: "Same transaction versus new transaction",
        table: {
          head: ["Action", "Signature", "Can both land?"],
          rows: [
            ["Resend identical signed bytes", "Unchanged", "No — second copy rejected as AlreadyProcessed"],
            ["Retry with the same blockhash and different fee", "Different", "Only one lands; they compete"],
            ["Re-sign a fresh transfer after expiry", "Different", "Yes — but the old one is expired, so only the new lands"],
            ["Re-sign while the old one is still valid", "Different", "Yes — both can land and double-pay"]
          ]
        }
      },
      {
        h: "Checking whether the first one landed",
        p: [
          "Open the signature in an explorer or call <code>getSignatureStatuses</code>. A confirmed success means the payment arrived. A failed transaction that landed still used its signature and moved nothing (fee paid). A signature that is not found after the blockhash window means it never landed."
        ],
        code: {
          lines: [
            "# check status by signature",
            "solana confirm -v <SIGNATURE> --url mainnet-beta",
            "",
            "# RPC form",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getSignatureStatuses\",",
            " \"params\":[[\"<SIGNATURE>\"],{\"searchTransactionHistory\":true}]}",
            "",
            "# \"err\": null and confirmationStatus confirmed/finalized = landed"
          ]
        }
      },
      {
        h: "What to do if you already double-sent",
        p: [
          "If both transactions landed, the recipient received two payments. Contact them with both signatures and ask for a refund of the extra one. There is no way to pull funds back yourself.",
          "For the future: wait for expiry before rebuilding a transfer, or use the wallet's Speed up option, which deliberately reuses the same blockhash so only one of the pair can land."
        ],
        warn: "Don't press Send repeatedly while a transaction says pending. If the wallet is unsure, the explorer is the answer."
      }
    ],
    faq: [
      { q: "Can I send the same Solana transaction twice?", a: "Broadcasting the identical signed transaction again is safe; the network rejects the duplicate signature. It is building a new payment that risks double-paying." },
      { q: "What does AlreadyProcessed mean?", a: "The network has already seen that exact signature and will not execute it again. The original may have succeeded or failed on chain." },
      { q: "My wallet shows pending and I sent again with a new transaction. Did I pay twice?", a: "Possibly. Check both signatures on an explorer. If both confirmed, ask the recipient to return the duplicate." },
      { q: "When is it safe to create a new transaction for the same payment?", a: "After the first transaction's blockhash has expired (about 60–90 seconds) and the explorer shows it never landed." }
    ],
    links: [
      { h: "/qa/solana-phantom-activity-pending-stuck.html", t: "Pending in Phantom activity", d: "How to find out whether a pending transaction actually landed." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "Blockhash expiry", d: "Why an old transaction cannot land after about 150 blocks." },
      { h: "/qa/solana-cancel-pending-transaction-replace.html", t: "Cancel or replace a pending transaction", d: "How a same-blockhash replacement avoids a double payment." }
    ]
  },
  {
    slug: "solana-balance-drop-more-than-fee",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Balance",
    question: "Why did my SOL balance drop by more than the amount I sent?",
    shortQ: "The sender pays the network fee (5,000 lamports plus any priority fee) on top of the amount sent, and the first time you interact with a token or account you also pay a refundable rent-exempt deposit — check the transaction breakdown to see each part",
    title: "Why My SOL Balance Dropped More Than the Amount Sent | AutoCat",
    desc: "SOL leaves the sender's wallet for three reasons: the amount sent, the network fee, and one-time account rent deposits for new token accounts. The rent comes back when the account is closed.",
    keywords: "solana balance drop more than fee, solana fee charged sender, solana rent deposit first swap, why did solana balance decrease, solana transaction breakdown, phantom balance lower than sent",
    lede: "Every Solana transaction charges the fee payer — usually the wallet that signs. So sending 1 SOL costs 1 SOL plus 5,000 lamports (about 0.000005 SOL) and any priority fee. A second, larger deduction shows up when a transaction creates new accounts, such as a token account for a new SPL token: the protocol requires a rent-exempt deposit in that account, which is refundable when the account is closed.",
    short: [
      { b: "The sender pays the fee.", t: "The fee is deducted on top of the amount sent. It is 5,000 lamports per signature plus the optional priority fee." },
      { b: "New accounts need a deposit.", t: "A swap or transfer that creates a token account or other account pays its rent-exempt deposit out of your SOL. It is not a fee and returns when you close the account." },
      { b: "The transaction shows each part.", t: "An explorer's balance-change list shows the amount sent, the fee and any account created in the same transaction." }
    ],
    blocks: [
      {
        h: "Where the difference comes from",
        table: {
          head: ["Deduction", "Typical amount", "Refundable?"],
          rows: [
            ["Amount sent", "What you typed", "No"],
            ["Base fee", "5,000 lamports per signature", "No"],
            ["Priority fee", "Set by the wallet / network", "No"],
            ["Token account rent", "About 0.00075–0.002 SOL per new account (varies with protocol changes)", "Yes — on close"],
            ["Account creation for recipient", "Rent-exempt deposit for a brand-new address", "No (it becomes the recipient's deposit)"]
          ]
        }
      },
      {
        h: "Reading the transaction breakdown",
        p: [
          "Open the transaction on Solscan or Solana Explorer and look at the SOL balance changes: the fee line, your balance change, the recipient's change and any account created. The RPC returns the same data in the post/pre balances and the meta."
        ],
        code: {
          lines: [
            "# in the transaction meta",
            "meta.fee                    # fee paid by the fee payer",
            "meta.preBalances[]          # before",
            "meta.postBalances[]         # after",
            "meta.innerInstructions      # token transfers and account creation",
            "",
            "# if a new token account was created, its rent shows as a",
            "# drop in your SOL and an increase in the new account's lamports"
          ]
        }
      },
      {
        h: "Getting the rent back",
        p: [
          "Token account deposits return to the owner when the account is closed, which requires a zero token balance. Wallets and the <code>spl-token close</code> command can close empty token accounts. A stake account's rent returns when the stake is withdrawn and the account is closed.",
          "If a large unexpected drop appears with no matching transaction, check for another wallet in the app (different account), a pending transaction you forgot, or a malicious approval you should revoke."
        ],
        warn: "An unexplained SOL drop with a transaction you don't recognise that calls SetAuthority or Approve can mean a drainer. Revoke approvals and move the rest to a new wallet."
      }
    ],
    faq: [
      { q: "Why is my SOL balance lower than the amount I sent?", a: "Because the sender pays the fee on top of the amount. A transfer of 1 SOL costs 1 SOL plus 5,000 lamports and any priority fee." },
      { q: "Why did my first swap cost so much more SOL than later ones?", a: "The first swap with a new token creates a token account and pays its rent-exempt deposit. Later swaps reuse that account; closing it returns the deposit." },
      { q: "Do I get the rent deposit back?", a: "Yes, when the account is closed. A token account must have a zero token balance to close." },
      { q: "What if SOL disappeared with no transaction I recognise?", a: "Check other wallets in the same app, then review recent approvals on a revoke tool. If you find an unknown approval or authority change, move remaining funds to a fresh wallet." }
    ],
    links: [
      { h: "/qa/solana-rent-2575-lamports-simd-0437.html", t: "Token account rent and SIMD-0437", d: "Why the token account rent figure differs between guides and today." },
      { h: "/qa/solana-transaction-fee-how-much.html", t: "Solana transaction fees", d: "Base fee, priority fee and what a typical transaction costs." },
      { h: "/guides/solana-token-account-rent-and-closing.html", t: "Token account rent and closing", d: "How much rent token accounts hold and how to reclaim it." }
    ]
  },

  {
    slug: "solana-create-spl-token-cli",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Create",
    question: "How do I create an SPL token on Solana with the spl-token CLI?",
    shortQ: "Install the Solana CLI and spl-token, fund a wallet with a little SOL for fees and rent, then run spl-token create-token, create the token account with spl-token create-account and mint the supply with spl-token mint — the mint address is the token's identity",
    title: "Create an SPL Token on Solana: spl-token CLI Steps | AutoCat",
    desc: "Create an SPL token with spl-token create-token, make a token account, and mint supply. You need a funded wallet, a few SOL for fees and rent, and the mint address to identify the token.",
    keywords: "create spl token, spl-token create-token, how to create solana token, solana token cli, spl-token mint, create token account solana, solana new token supply",
    lede: "An SPL token is a mint account plus token accounts that hold balances. The mint stores total supply and decimals and who may mint more; a wallet holds its balance in a token account for that mint. The Solana CLI's <code>spl-token</code> tool bundles the instructions so you can create and mint from a terminal. A devnet dry run is free and worth doing before mainnet.",
    short: [
      { b: "A mint and a token account.", t: "The mint account defines the token (decimals, supply, authorities). Each holder's balance lives in a token account belonging to that holder and the mint." },
      { b: "You need a little SOL.", t: "Creating the mint and a token account each require a rent-exempt deposit (a fraction of a SOL) and transaction fees. Minting itself only needs the fee." },
      { b: "The mint address is the token.", t: "Names and symbols come later and are not unique. Exchanges, wallets and DEXs identify the token by its mint address." }
    ],
    blocks: [
      {
        h: "Step by step on devnet first",
        p: [
          "Set the CLI to devnet, request test SOL, then create the mint and a token account, and mint an initial supply. Print the mint address and supply to confirm."
        ],
        code: {
          lines: [
            "solana config set --url devnet",
            "solana airdrop 2 --url devnet",
            "",
            "# 1. create the mint (decimals default to 9)",
            "spl-token create-token --decimals 9",
            "#   Creating token <MINT_ADDRESS>",
            "",
            "# 2. create a token account for the mint in this wallet",
            "spl-token create-account <MINT_ADDRESS>",
            "",
            "# 3. mint supply (the amount is in whole tokens)",
            "spl-token mint <MINT_ADDRESS> 1000000000",
            "",
            "# 4. check",
            "spl-token supply <MINT_ADDRESS>",
            "spl-token accounts"
          ]
        }
      },
      {
        h: "What each account holds",
        table: {
          head: ["Account", "What it stores", "Who pays for it"],
          rows: [
            ["Mint", "Decimals, supply, mint authority, freeze authority", "Creator (rent-exempt deposit)"],
            ["Token account (ATA)", "Owner, mint, balance", "The holder (rent-exempt deposit)"],
            ["Metadata account (optional)", "Name, symbol, logo URI", "Creator or update authority"]
          ]
        }
      },
      {
        h: "Then make it real",
        p: [
          "On mainnet the steps are identical with <code>--url mainnet-beta</code> and real SOL. Keep the mint authority key safe — anyone with it can mint more supply. When you have minted the final supply, revoke the mint authority so buyers can verify the supply is fixed, and consider revoking the freeze authority too.",
          "Wallets will show the token as Unknown until it has metadata. Add a name, symbol and logo to the mint's metadata, or use the Token-2022 metadata extension from the start."
        ],
        warn: "Never share the keypair file of the mint authority. If it leaks, the holder can mint unlimited supply and sell it into your market."
      }
    ],
    faq: [
      { q: "What command creates an SPL token?", a: "spl-token create-token creates the mint. Then spl-token create-account <MINT> creates a token account and spl-token mint <MINT> <AMOUNT> mints supply." },
      { q: "How much SOL does creating a token cost?", a: "The transaction fee (5,000 lamports) plus the rent-exempt deposits for the mint account and the token account — a small fraction of a SOL, refundable for the token account when closed." },
      { q: "Can I test the process for free?", a: "Yes. Switch to devnet with solana config set --url devnet and use solana airdrop for free test SOL." },
      { q: "Why does my token show as Unknown in Phantom?", a: "The mint has no metadata yet. Add name, symbol and logo through Metaplex Token Metadata or a Token-2022 metadata extension." }
    ],
    links: [
      { h: "/qa/solana-add-token-name-symbol-logo-metadata.html", t: "Add name, symbol and logo to a token", d: "How metadata makes a token show a name and icon in wallets." },
      { h: "/qa/solana-revoke-mint-authority-steps.html", t: "Revoke mint authority", d: "How to fix the supply by disabling the mint authority." },
      { h: "/qa/solana-mint-account-82-byte-layout.html", t: "The 82-byte mint layout", d: "Where supply, decimals and authorities live inside a mint account." }
    ]
  },
  {
    slug: "solana-add-token-name-symbol-logo-metadata",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Metadata",
    question: "How do I add a name, symbol and logo to my SPL token so wallets stop showing it as Unknown?",
    shortQ: "An SPL mint has no name or logo by itself — attach metadata through Metaplex Token Metadata (name, symbol and a URI pointing to a JSON file with the image) or a Token-2022 metadata extension, then wallets and explorers will display it",
    title: "Add Name, Symbol and Logo to an SPL Token (Metadata Guide) | AutoCat",
    desc: "SPL mints carry no name or icon. Add metadata with Metaplex Token Metadata — name, symbol and a URI to a JSON file holding the logo — or use a Token-2022 metadata extension.",
    keywords: "spl token metadata, solana token name symbol logo, token shows unknown phantom, metaplex token metadata, token uri json, add logo to solana token, token-2022 metadata extension",
    lede: "A raw SPL mint only stores numbers: supply, decimals and authorities. The name, ticker and logo that wallets show come from a separate metadata account. On Solana that is usually a Metaplex Token Metadata account that points its URI at a JSON file holding the token's image link, or, for Token-2022 mints, metadata stored inside the mint itself. Without metadata, Phantom and explorers show the mint address and 'Unknown'.",
    short: [
      { b: "Metadata is a separate account.", t: "Metaplex Token Metadata stores name, symbol, a URI and authorities in a PDA of the mint. The mint itself stays unchanged." },
      { b: "The URI matters as much as the name.", t: "The logo lives in a JSON file at a public HTTPS URL; wallets read the name and symbol from the metadata and the image from that file." },
      { b: "Token-2022 can carry its own metadata.", t: "A Token-2022 mint with the metadata extension stores name, symbol and URI on the mint, readable without a separate Metaplex account." }
    ],
    blocks: [
      {
        h: "What a metadata record contains",
        table: {
          head: ["Field", "Example", "Notes"],
          rows: [
            ["name", "Example Coin", "Shown as the token name"],
            ["symbol", "EXMP", "Ticker, not unique"],
            ["uri", "https://.../token.json", "JSON file with name, symbol, description, image"],
            ["updateAuthority", "your wallet or none", "Who can change the metadata later"],
            ["isMutable", "true / false", "False locks the metadata permanently"]
          ]
        }
      },
      {
        h: "Adding metadata with Metaplex",
        p: [
          "The Metaplex Token Metadata program (via the Metaplex Umi SDK) creates a metadata account for the mint. You sign as the mint authority and update authority and pay a small rent deposit. Most token-launch tools wrap this same instruction."
        ],
        code: {
          lines: [
            "// npm i @metaplex-foundation/umi @metaplex-foundation/umi-bundle-defaults \\",
            "//        @metaplex-foundation/mpl-token-metadata",
            "import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';",
            "import { keypairIdentity } from '@metaplex-foundation/umi';",
            "import { mplTokenMetadata, createMetadataAccountV3 } from",
            "  '@metaplex-foundation/mpl-token-metadata';",
            "",
            "const umi = createUmi('https://YOUR_RPC').use(mplTokenMetadata());",
            "umi.use(keypairIdentity(myKeypair));",
            "",
            "await createMetadataAccountV3(umi, {",
            "  mint: publicKey('<MINT_ADDRESS>'),",
            "  mintAuthority: umi.identity,",
            "  payer: umi.identity,",
            "  updateAuthority: umi.identity,",
            "  data: { name: 'Example Coin', symbol: 'EXMP',",
            "          uri: 'https://example.com/token.json',",
            "          sellerFeeBasisPoints: 0, creators: null,",
            "          collection: null, uses: null },",
            "  isMutable: true, collectionDetails: null",
            "}).sendAndConfirm(umi);"
          ]
        }
      },
      {
        h: "The JSON file and logo",
        p: [
          "Host a small JSON file at a stable HTTPS address and point the URI at it. The standard shape has name, symbol, description and image (the logo URL). A logo that is square, small (e.g. 256×256 or 512×512 PNG) and publicly reachable loads fastest in wallets.",
          "If you use a Token-2022 mint with the metadata extension, the spl-token CLI can initialise metadata directly: <code>spl-token initialize-metadata &lt;MINT&gt; &lt;NAME&gt; &lt;SYMBOL&gt; &lt;URI&gt;</code>."
        ],
        code: {
          lines: [
            "{\"name\":\"Example Coin\",\"symbol\":\"EXMP\",",
            " \"description\":\"A short description\",",
            " \"image\":\"https://example.com/logo.png\"}",
            "",
            "# Token-2022 mints with the metadata extension",
            "spl-token initialize-metadata <MINT> \"Example Coin\" EXMP https://example.com/token.json"
          ]
        }
      }
    ],
    faq: [
      { q: "Why does my token show as Unknown in Phantom?", a: "The mint has no metadata account, or the URI is unreachable. Name, symbol and logo are not stored in the mint itself for a standard SPL token." },
      { q: "Can I change the name or logo after creating it?", a: "Only if isMutable is true and you control the update authority of the metadata account. If it was made immutable, the metadata is locked." },
      { q: "Does adding metadata change the mint address?", a: "No. Metadata is a separate account linked to the mint. The mint address stays the same." },
      { q: "What is the difference between Metaplex metadata and Token-2022 metadata?", a: "Metaplex Token Metadata works with any SPL mint through a separate account. Token-2022's metadata extension stores name, symbol and URI inside the mint account." }
    ],
    links: [
      { h: "/qa/solana-token-metadata-missing-phantom-metaplex.html", t: "Token shows Unknown in Phantom", d: "Why a token without metadata is displayed by its mint address." },
      { h: "/qa/solana-spl-token-metadata-update-authority.html", t: "Metadata update authority", d: "Who can change a token's name, symbol or logo and how to check." },
      { h: "/glossary/metadata-update-authority.html", t: "Metadata update authority glossary", d: "Definition and why it matters to buyers." }
    ]
  },
  {
    slug: "solana-increase-token-supply-mint-more",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Mint",
    question: "How do I mint more supply of my SPL token, and why does the mint fail?",
    shortQ: "The mint authority signs a MintTo instruction (spl-token mint) that increases supply and sends the new tokens to a token account; if you revoked the mint authority, supply is fixed forever, and if you no longer control it nobody can mint more",
    title: "Mint More SPL Token Supply: How and Why It Fails | AutoCat",
    desc: "Minting more supply needs the mint authority to sign a MintTo instruction via spl-token mint. Once the authority is revoked or moved, the supply is fixed and the mint fails.",
    keywords: "mint more spl token, increase solana token supply, spl-token mint fails, mint authority spl token, mintTo solana, solana token supply fixed, revoke mint authority undo",
    lede: "A token's supply is the sum of all token accounts and can only grow through a MintTo instruction signed by the mint authority. When you created the token, your wallet was that authority. If you still hold it, <code>spl-token mint</code> increases supply. If it was revoked or transferred, there is no back door — the supply is whatever is in circulation.",
    short: [
      { b: "The mint authority is the only key.", t: "MintTo must be signed by the mint's current mint authority. Holding the token itself gives no right to mint." },
      { b: "New tokens go to a token account.", t: "The mint instruction credits an existing token account for the mint (often your own), so create or have one first." },
      { b: "Revoking is permanent.", t: "A disabled mint authority cannot be restored by anyone. If supply must stay flexible, keep the authority in a secure wallet or a multisig." }
    ],
    blocks: [
      {
        h: "Minting with the CLI",
        p: [
          "Use a wallet that is the current mint authority. The amount is in whole tokens; check the decimals of the mint first, since 100 with 9 decimals means 100 tokens, not 100 base units."
        ],
        code: {
          lines: [
            "# who is the current mint authority?",
            "spl-token display <MINT_ADDRESS>",
            "",
            "# mint 500 more whole tokens into your token account",
            "spl-token mint <MINT_ADDRESS> 500",
            "",
            "# send them to a different owner's token account",
            "spl-token mint <MINT_ADDRESS> 500 <TOKEN_ACCOUNT_ADDRESS>",
            "",
            "# check",
            "spl-token supply <MINT_ADDRESS>"
          ]
        }
      },
      {
        h: "Why minting fails",
        table: {
          head: ["Error", "Cause", "Fix"],
          rows: [
            ["owner does not match / missing signature", "The signer is not the mint authority", "Sign with the wallet that holds the authority"],
            ["Account not found", "No token account for the mint", "Create one with spl-token create-account"],
            ["Mint authority disabled", "Authority was revoked", "Supply is fixed; create a new token if more is needed"],
            ["Not enough SOL", "Fee or rent unpaid", "Fund the signer wallet"]
          ]
        }
      },
      {
        h: "Mint authority as a decision",
        p: [
          "If you mint more after launch, holders see it on chain and may treat it as dilution. Many projects lock or burn the mint authority so buyers can check on RugCheck or an explorer that the supply cannot change. If you need a controlled process (vesting, bonds), keep the authority in a multisig rather than a hot wallet.",
          "A Token-2022 mint can also be created so that supply never changes from the start, or with extensions that restrict minting."
        ],
        warn: "Never import the mint authority key into a website or bot. It is the key to unlimited inflation of the token."
      }
    ],
    faq: [
      { q: "Can I mint more tokens after I revoked the mint authority?", a: "No. Revoking sets the authority to none and it cannot be restored. The supply is fixed forever." },
      { q: "How do I check who can mint more of a token?", a: "Open the mint on Solscan or run spl-token display <MINT>. If mint authority is none, no one can mint." },
      { q: "Why does spl-token mint say the owner does not match?", a: "The wallet you are signing with is not the current mint authority. Switch to the authority wallet or the multisig." },
      { q: "Where do newly minted tokens go?", a: "To the token account you name. By default your own associated token account for that mint." }
    ],
    links: [
      { h: "/qa/solana-mint-authority-revoked-check.html", t: "Check whether mint authority is revoked", d: "How to read the mint authority from public data without a wallet." },
      { h: "/qa/solana-revoke-mint-authority-steps.html", t: "Revoke mint authority", d: "The command and what changes when the authority is disabled." },
      { h: "/glossary/mint-authority.html", t: "Mint authority glossary", d: "What the mint authority controls and why people check it." }
    ]
  },
  {
    slug: "solana-revoke-mint-authority-steps",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Authority",
    question: "How do I revoke the mint authority on my SPL token?",
    shortQ: "Sign an instruction with the current mint authority that sets it to none — spl-token authorize <MINT> mint --disable — after which no one can ever mint more tokens and buyers can verify the supply is fixed on an explorer",
    title: "Revoke SPL Token Mint Authority: Command and Checklist | AutoCat",
    desc: "Revoke an SPL token's mint authority with spl-token authorize <MINT> mint --disable. The mint authority becomes none, supply is fixed, and holders can verify it on chain.",
    keywords: "revoke mint authority spl token, disable mint authority solana, spl-token authorize mint disable, fixed supply token solana, renounce mint authority, solana token mint authority none",
    lede: "Revoking the mint authority is a single instruction signed by the authority wallet. It sets the mint's authority field to none. From that moment the supply is fixed: nobody — including you — can mint more. Tokens that do this usually advertise a 'fixed supply', and buyers can confirm it on RugCheck or an explorer by seeing that the mint authority is null.",
    short: [
      { b: "One command, signed by the authority.", t: "spl-token authorize <MINT> mint --disable sets the mint authority to none. It must be signed by the wallet currently holding the authority." },
      { b: "It cannot be undone.", t: "Once disabled, there is no reinstatement. If you may need to mint later, transfer the authority to a multisig instead." },
      { b: "Buyers can verify it.", t: "Explorers and safety tools show the mint authority field; a null authority is a checkable fact, unlike a promise." }
    ],
    blocks: [
      {
        h: "Running the revoke",
        p: [
          "Make sure you have minted all the supply you will ever need first. Then sign with the authority wallet. On the new CLI the flag is <code>--disable</code>; older versions accept <code>None</code> in the new-authority position."
        ],
        code: {
          lines: [
            "# check current authority",
            "spl-token display <MINT_ADDRESS>",
            "",
            "# revoke mint authority (newer CLI)",
            "spl-token authorize <MINT_ADDRESS> mint --disable",
            "",
            "# older CLI syntax",
            "spl-token authorize <MINT_ADDRESS> mint None",
            "",
            "# confirm: mint authority should read none",
            "spl-token display <MINT_ADDRESS>"
          ]
        }
      },
      {
        h: "Revoke or transfer: which do you want?",
        table: {
          head: ["Choice", "Effect", "Use when"],
          rows: [
            ["Revoke (--disable)", "Authority becomes none forever", "Supply is final and you want buyers to see that"],
            ["Transfer to another wallet", "New authority controls minting", "Moving authority to a cold wallet"],
            ["Transfer to a multisig", "Several signatures must approve future mint", "Team treasury or vesting controls"]
          ]
        }
      },
      {
        h: "After revoking",
        p: [
          "Confirm the change on the mint page in an explorer. Safety checkers will now show the mint authority as revoked. If you also created a freeze authority, decide separately whether to revoke that too — a freeze authority can still stop transfers between accounts, so many buyers treat an active freeze authority as a warning.",
          "If you want to burn your own tokens or reduce supply, use <code>spl-token burn</code>, not minting changes. Burning is a separate instruction."
        ],
        note: "Revoking the mint authority does not affect holders, trading or liquidity. It only removes the ability to create more tokens."
      }
    ],
    faq: [
      { q: "Can I undo revoking the mint authority?", a: "No. Setting the mint authority to none is permanent; no one can mint more of that token." },
      { q: "What does spl-token authorize --disable do?", a: "It sets the mint's authority field to none. The mint account stays the same; its supply becomes fixed." },
      { q: "Does revoking mint authority make my token safe?", a: "It removes one risk (future inflation) but not others: freeze authority, holder concentration, liquidity and contract behaviour still matter." },
      { q: "Do I need to revoke the freeze authority too?", a: "It is a separate decision. An active freeze authority lets its holder freeze token accounts, and many buyers see that as a honeypot risk." }
    ],
    links: [
      { h: "/qa/solana-revoke-freeze-authority-steps.html", t: "Revoke freeze authority", d: "How to disable the freeze authority and why buyers check it." },
      { h: "/qa/solana-mint-authority-revoked-check.html", t: "Check mint authority without a wallet", d: "How to read the mint authority field from public chain data." },
      { h: "/guides/solana-token-check-before-buying.html", t: "Token check before buying", d: "The authority and holder checks to run before buying a new token." }
    ]
  },
  {
    slug: "solana-revoke-freeze-authority-steps",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Authority",
    question: "How do I revoke the freeze authority on my SPL token?",
    shortQ: "Sign with the current freeze authority: spl-token authorize <MINT> freeze --disable sets the freeze authority to none so nobody can freeze a holder's token account — buyers and safety tools look for this before trusting a token",
    title: "Revoke SPL Token Freeze Authority: Command and Why | AutoCat",
    desc: "Run spl-token authorize <MINT> freeze --disable to set a token's freeze authority to none. Without it, no one can freeze holder accounts, removing a common honeypot warning.",
    keywords: "revoke freeze authority spl token, disable freeze authority solana, spl-token authorize freeze disable, solana freeze authority none, honeypot freeze authority, freeze authority token risk",
    lede: "The freeze authority can freeze any token account for its mint, which stops that holder from sending or selling. Legitimate projects sometimes keep it for compliance, but on anonymous Solana tokens an active freeze authority is a classic honeypot flag: the issuer can let you buy and then freeze your account. Revoking it is one instruction signed by the current authority.",
    short: [
      { b: "One command removes it.", t: "spl-token authorize <MINT> freeze --disable sets the freeze authority to none. It needs the current freeze authority's signature." },
      { b: "Irreversible.", t: "Once revoked, nobody can freeze token accounts for that mint again. Decide before mainnet trading begins." },
      { b: "Buyers check for it.", t: "RugCheck, explorers and many trading tools flag an active freeze authority. Revoking it is the clearest signal of a fair token." }
    ],
    blocks: [
      {
        h: "Revoking the freeze authority",
        p: [
          "If your wallet is the freeze authority, sign with it. The command mirrors the mint authority revoke. Confirm afterwards that the mint's freeze authority field reads none."
        ],
        code: {
          lines: [
            "# inspect the mint",
            "spl-token display <MINT_ADDRESS>",
            "",
            "# revoke the freeze authority (newer CLI)",
            "spl-token authorize <MINT_ADDRESS> freeze --disable",
            "",
            "# older CLI",
            "spl-token authorize <MINT_ADDRESS> freeze None",
            "",
            "# verify: freeze authority should be none"
          ]
        }
      },
      {
        h: "What the freeze authority can do while active",
        table: {
          head: ["Action", "With freeze authority", "After revoke"],
          rows: [
            ["Freeze a holder's token account", "Yes, any account for the mint", "No"],
            ["Thaw (unfreeze) an account", "Yes", "Not needed"],
            ["Stop a holder selling", "Yes — honeypot risk", "No"],
            ["Affect SOL or other tokens", "No — only this mint", "No"]
          ]
        }
      },
      {
        h: "If you are not the authority",
        p: [
          "Only the current freeze authority can revoke it. If a token you are buying has an active freeze authority held by someone else, you cannot change it — treat the token as higher risk and check who holds the authority and whether the community has reason to trust them.",
          "A token account that is already frozen can be thawed only by the freeze authority before it is revoked. If holders are frozen and the authority is revoked, they stay frozen."
        ],
        warn: "An active freeze authority is not proof of a scam, but in anonymous memecoins it is one of the strongest honeypot signals. Check it before buying."
      }
    ],
    faq: [
      { q: "What does the freeze authority do on Solana?", a: "It can freeze any token account for its mint, preventing that account from sending or receiving tokens. It only affects that one token, not the holder's SOL." },
      { q: "How do I revoke the freeze authority?", a: "Sign spl-token authorize <MINT> freeze --disable with the current freeze authority. The field becomes none permanently." },
      { q: "Can I revoke it after holders are frozen?", a: "You can revoke the authority, but accounts already frozen stay frozen. Thaw them first if any exist." },
      { q: "Is a token with a freeze authority always a scam?", a: "No — regulated tokens sometimes keep one. But for unregulated memecoins it lets the issuer stop holders selling, so tools flag it." }
    ],
    links: [
      { h: "/qa/solana-token-freeze-authority-warning.html", t: "Freeze authority warning", d: "What the active freeze authority warning means when buying a token." },
      { h: "/qa/solana-revoke-mint-authority-steps.html", t: "Revoke mint authority", d: "The companion step that fixes the token's supply." },
      { h: "/guides/token-2022-freeze-authority-risks.html", t: "Token-2022 freeze authority risks", d: "How the freeze authority works on Token-2022 and why it matters." }
    ]
  },

  {
    slug: "solana-airdrop-token-many-wallets-batch",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Airdrop",
    question: "How do I airdrop an SPL token to hundreds or thousands of Solana wallets?",
    shortQ: "Build one transaction per batch with many TransferChecked instructions (roughly 20–30 recipients per transaction to stay under the 1,232-byte limit), or use a batch-transfer tool that creates missing associated token accounts and signs with your Airdrop wallet — never use a public 'multisender' with your seed phrase",
    title: "Airdrop an SPL Token to Many Solana Wallets: Batch Steps | AutoCat",
    desc: "Batch an SPL token airdrop by packing TransferChecked instructions under the 1,232-byte limit, or use a trusted tool. Each new recipient token account costs a small rent deposit.",
    keywords: "solana token airdrop, spl token batch transfer, solana airdrop many wallets, solana multisender, send token to multiple wallets solana, spl airdrop script, solana bulk transfer token",
    lede: "Solana has no single 'airdrop to N addresses' instruction. An airdrop is just many SPL token transfers, packed as efficiently as possible. A transaction is capped at 1,232 bytes, so each transaction can carry a limited number of instructions — around twenty to thirty token transfers depending on the accounts involved. Done from a script with your own keypair, or from a batch tool you trust, it scales to thousands of recipients in minutes.",
    short: [
      { b: "Pack transfers into transactions.", t: "Each SPL TransferChecked instruction is small; a transaction fits roughly 20–30 of them. A script loops over the recipient list in chunks and signs with the airdrop wallet." },
      { b: "New token accounts need rent.", t: "A recipient with no token account for the mint needs an associated token account created first — a small rent-exempt deposit (about 0.00075 SOL or similar) paid by the sender." },
      { b: "Verify the list before sending.", t: "A wrong address or a duplicate in the CSV sends tokens to the wrong place or twice. Check every address is a valid Solana base58 key and dedupe." }
    ],
    blocks: [
      {
        h: "How a batch airdrop is built",
        p: [
          "For each recipient, the transfer needs the recipient's associated token account (create it if missing) and a TransferChecked instruction. The script builds a transaction, adds as many instructions as fit under the size limit, signs once and sends, then waits for confirmation before the next batch.",
          "For very large lists, a service such as a reputable batch-transfer tool or a streaming/vesting platform handles the account creation and chunking for you. Whatever the tool, it needs signing permission — prefer a dedicated airdrop wallet funded with only the tokens being sent."
        ],
        code: {
          lines: [
            "# pseudocode for a batch airdrop with @solana/spl-token",
            "for (let i = 0; i < recipients.length; i += BATCH) {",
            "  const chunk = recipients.slice(i, i + BATCH);",
            "  const tx = new Transaction();",
            "  for (const r of chunk) {",
            "    const ata = await getOrCreateAssociatedTokenAccount(",
            "      connection, payer, mint, r);",
            "    tx.add(createTransferCheckedInstruction(",
            "      ata.address, source, mint, owner, amount, decimals));",
            "  }",
            "  await sendAndConfirmTransaction(connection, tx, [payer]);",
            "}"
          ]
        }
      },
      {
        h: "Costs and limits to expect",
        table: {
          head: ["Item", "Per recipient", "Note"],
          rows: [
            ["Transfer fee", "shared per transaction", "5,000 lamports per transaction split across the batch"],
            ["New token account rent", "~0.00075 SOL if no ATA exists", "Paid by the sender; refundable to the recipient when closed"],
            ["Transaction size limit", "about 20–30 recipients", "1,232 bytes per transaction"],
            ["Priority fee", "higher during congestion", "Many transactions need to land; fee market applies"]
          ]
        }
      },
      {
        h: "Before the first batch",
        p: [
          "Send one transaction with a handful of recipients (including yourself) and verify the amounts arrive. Check the CSV for duplicates and for addresses that look like exchange deposit addresses. Keep a log of signature per batch so you can resume if one fails.",
          "If you collected addresses through a task or giveaway, remember they may be sybil or bot wallets — see the sybil check guide before rewarding them."
        ],
        warn: "Do not paste your main wallet's seed phrase into any website calling itself a 'Solana airdrop tool'. Use a fresh airdrop wallet that only holds the airdrop tokens and the SOL for fees."
      }
    ],
    faq: [
      { q: "How many addresses can one Solana airdrop transaction hold?", a: "Roughly 20–30 SPL token transfers, limited by the 1,232-byte transaction size. A script splits a larger list into many transactions." },
      { q: "Do recipients need a token account before the airdrop?", a: "Yes for SPL tokens. If the recipient has no associated token account for the mint, the sender creates it, paying a small rent-exempt deposit." },
      { q: "Is there an official Solana airdrop tool?", a: "No single official one. You can build batches with @solana/spl-token or use a reputable batch-transfer service with a dedicated airdrop wallet." },
      { q: "How much SOL do I need for 1,000 airdrop recipients?", a: "Fees per transaction plus roughly 0.00075 SOL for each recipient without a token account, plus a little extra for priority fees. Estimate from a test batch." }
    ],
    links: [
      { h: "/guides/airdrop-list-csv-checks-before-sending.html", t: "Airdrop CSV checks before sending", d: "How to validate an address list and avoid duplicates before a batch send." },
      { h: "/guides/check-solana-wallet-sybil-cluster.html", t: "Check a wallet sybil cluster", d: "How to spot linked wallets before rewarding an airdrop list." },
      { h: "/qa/solana-token-holder-list-snapshot.html", t: "List token holders for a snapshot", d: "How to collect holder addresses for an airdrop or snapshot." }
    ]
  },
  {
    slug: "solana-token-holder-list-snapshot",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Holders",
    question: "How do I list the holders of an SPL token to take a snapshot or check distribution?",
    shortQ: "Every holder is a token account for the mint: pull them with getProgramAccounts filtered on the token program and mint (or a DAS/explorer holders endpoint), read the owner and amount fields, and filter out zero balances, pool accounts and burn addresses",
    title: "List SPL Token Holders and Take a Snapshot | AutoCat",
    desc: "An SPL token's holders are token accounts for its mint. List them with getProgramAccounts, a holder endpoint or an explorer, read owner and amount, and filter zero balances and pool accounts.",
    keywords: "solana token holders list, spl token snapshot, get token holders solana, solana token holder distribution, getProgramAccounts token accounts mint, solana holder snapshot csv",
    lede: "SPL tokens do not keep a holder list on the mint. Ownership is spread across token accounts: each account names an owner wallet, a mint and an amount. A snapshot is therefore a query over all token accounts for the mint — read each account's owner and amount, then clean the list so liquidity pools, burn addresses and zero balances do not count as holders.",
    short: [
      { b: "Token accounts are the holder list.", t: "For the mint, every token account has an owner and a balance. The owner wallet is the holder; several accounts can share one owner." },
      { b: "Use the right query.", t: "getProgramAccounts on the SPL Token program filtered by mint is the direct route; many RPCs disable it in favour of a holder endpoint or DAS API." },
      { b: "Clean before you count.", t: "Remove zero balances, aggregate accounts by owner, and tag known liquidity pools, exchange wallets and burn addresses so the distribution is honest." }
    ],
    blocks: [
      {
        h: "Getting the accounts",
        p: [
          "Token accounts are 165 bytes (without extensions): the mint is at offset 0 and the amount is at offset 64. A <code>getProgramAccounts</code> call on the SPL Token program with a memcmp filter on the mint returns every account for that token. Some public RPCs block this call because it is heavy; a provider with an indexer (for example a Helius or Solscan holders endpoint) returns the same list quickly."
        ],
        code: {
          lines: [
            "# every token account for a mint (offset 0 = mint, 165 bytes)",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"getProgramAccounts\",",
            " \"params\":[\"TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA\",",
            "   {\"encoding\":\"jsonParsed\",\"filters\":[",
            "     {\"dataSize\":165},",
            "     {\"memcmp\":{\"offset\":0,\"bytes\":\"<MINT_ADDRESS>\"}}]}]}",
            "",
            "# decoded account: info.owner (wallet), info.tokenAmount.uiAmount",
            "# Token-2022 mints use the Token-2022 program id and larger sizes"
          ]
        }
      },
      {
        h: "Turning accounts into holders",
        p: [
          "Group by owner wallet, sum amounts, drop any owner whose total is zero, and set aside known addresses: the pool vaults for your DEX pairs, exchange hot wallets, the burn address (often the system program or an all-zeros address), and the token's own accounts. What remains is the real distribution.",
          "For a larger token, an explorer's Holders tab and RugCheck already do this aggregation; for a programmatic snapshot, do the same grouping in a spreadsheet or script."
        ],
        table: {
          head: ["Field", "Where it is", "Use"],
          rows: [
            ["mint", "Token account offset 0", "Filter by the token"],
            ["owner", "Token account offset 32", "The holder wallet to aggregate by"],
            ["amount", "Token account offset 64 (u64)", "Balance; divide by 10^decimals for UI amount"],
            ["delegate / state", "Token account offsets 72, 108", "Flag delegated or frozen accounts"]
          ]
        }
      },
      {
        h: "Using the snapshot",
        p: [
          "For an airdrop, save the cleaned list as CSV (owner address, amount, share). For a distribution check, compute the top 10 and top 20 accounts as a percentage of supply after removing the pool and burn addresses — a single wallet holding most of the supply is a common rug risk.",
          "Take the snapshot at a specific slot when fairness matters. Record the slot so anyone can verify the same state later."
        ],
        note: "Snapshotting at a slot means reading the accounts at that slot, which usually needs an archive-capable RPC or an indexer's historical endpoint."
      }
    ],
    faq: [
      { q: "How do I get a list of SPL token holders?", a: "Query token accounts for the mint with getProgramAccounts (filter on the mint at offset 0), use a holder endpoint or an explorer's Holders tab, then group the accounts by owner." },
      { q: "Why does getProgramAccounts fail on some RPCs?", a: "It is a heavy call and many public RPCs disable it. Use a provider with an indexer, the DAS API, or an explorer export." },
      { q: "Should liquidity pools count as holders?", a: "No. Pool vaults and burn addresses hold tokens mechanically. Tag them separately so holder concentration reflects real owners." },
      { q: "What token account fields do I need for a snapshot?", a: "The mint, the owner wallet and the amount. The amount is a u64 at offset 64; divide by 10^decimals for the token amount." }
    ],
    links: [
      { h: "/guides/read-solana-token-holder-distribution.html", t: "Read token holder distribution", d: "How to interpret top-holder percentages and spot concentration risks." },
      { h: "/qa/solana-getprogramaccounts-dataslice-memcmp.html", t: "getProgramAccounts with memcmp", d: "How filters and dataSlice keep this heavy call small." },
      { h: "/qa/solana-rpc-getprogramaccounts-disabled.html", t: "getProgramAccounts is disabled", d: "What to use when an RPC endpoint blocks the call." }
    ]
  },
  {
    slug: "solana-token-approve-delegate-revoke",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Approvals",
    question: "How do I approve or revoke a delegate on an SPL token account?",
    shortQ: "An SPL token approval names a delegate and an amount that the delegate can transfer from your token account — spl-token approve sets it, spl-token revoke clears it — and on Solana the right place to check and revoke old approvals is a revoke tool or the CLI",
    title: "Approve and Revoke SPL Token Delegates on Solana | AutoCat",
    desc: "An SPL token delegate can spend up to an approved amount from your token account. Approve with spl-token approve, and revoke old approvals with spl-token revoke or a revoke tool.",
    keywords: "spl token approve delegate, revoke token approval solana, solana token delegate, spl-token revoke, solana approve amount, revoke.cash solana, token approval revoke solana",
    lede: "In Solana's SPL Token program, a delegate is another address allowed to transfer up to an approved amount from your token account. DEXs and apps may ask for an approval to move a token on your behalf. The approval is stored in your token account; it stays until it is used, the amount is dropped to zero, or you revoke it. Revoking is a small transaction signed by the token account's owner.",
    short: [
      { b: "An approval is a cap, not a transfer.", t: "Setting a delegate with an amount lets that address move up to that amount from your token account until you revoke it." },
      { b: "Revoking sets it to zero.", t: "spl-token revoke (or Approve with amount 0) removes the delegate. It costs a normal 5,000-lamport fee." },
      { b: "Check after using apps.", t: "A malicious dApp's approval can drain that token later. Periodic revoke checks on a revoke tool close unused approvals." }
    ],
    blocks: [
      {
        h: "Approving and revoking from the CLI",
        p: [
          "Approvals are per token account and mint. The owner signs; the delegate is an address, and the amount is in whole tokens."
        ],
        code: {
          lines: [
            "# approve a delegate for 100 tokens",
            "spl-token approve <TOKEN_ACCOUNT> 100 <DELEGATE_ADDRESS>",
            "",
            "# check the current delegate",
            "spl-token account-info --address <TOKEN_ACCOUNT>",
            "",
            "# revoke it",
            "spl-token revoke <TOKEN_ACCOUNT>",
            "",
            "# list token accounts to find the address",
            "spl-token accounts"
          ]
        }
      },
      {
        h: "What an approval lets the delegate do",
        table: {
          head: ["Delegate field", "Meaning", "Risk"],
          rows: [
            ["Delegate address", "Who may transfer from your account", "A malicious delegate can take up to the approved amount"],
            ["Delegated amount", "Maximum it can move", "Set high, it can drain that balance"],
            ["Token account owner", "You — only you can change or revoke", "If a drainer gets your signature, it can move tokens directly"],
            ["Freeze state", "Whether the account is frozen", "Set by the freeze authority, not by a delegate"]
          ]
        }
      },
      {
        h: "Revoking safely",
        p: [
          "Use a revoke tool that lists your token accounts and their delegates, or the CLI above. Sign the revoke transaction from a wallet you trust; read what the transaction does. After revoking, the delegate field should read none.",
          "If you suspect a drainer has already signed an approval, revoke it and then move remaining balances to a fresh wallet. Revoking does not recover tokens already transferred."
        ],
        warn: "A 'revoke approval' website that asks for your seed phrase or asks you to sign a transaction whose details you cannot read is itself a drainer. Revoke transactions only need your normal wallet signature."
      }
    ],
    faq: [
      { q: "What is an SPL token delegate on Solana?", a: "An address you allow to transfer up to an approved amount from your token account. The approval is stored in your token account until used or revoked." },
      { q: "How do I revoke a token approval on Solana?", a: "Sign spl-token revoke <TOKEN_ACCOUNT> with the owner wallet, or use a revoke tool that lists delegates and sends the revoke transaction." },
      { q: "Do Solana approvals work like Ethereum allowances?", a: "The idea is the same: your token account records a spender and an amount. On Solana the approval lives per token account and is changed with SPL Token program instructions." },
      { q: "Does revoking cost SOL?", a: "Yes, the normal network fee of 5,000 lamports per signature plus any priority fee." }
    ],
    links: [
      { h: "/guides/how-to-revoke-solana-token-approvals.html", t: "Revoke Solana token approvals", d: "How to find delegates on your token accounts and clear them." },
      { h: "/glossary/token-approval.html", t: "Token approval glossary", d: "What a token approval is and how it differs from a transfer." },
      { h: "/qa/solana-setauthority-drainer-signature-check.html", t: "SetAuthority drainer signature", d: "How a signed authority change hands over a token account." }
    ]
  },
  {
    slug: "solana-token-2022-interest-bearing-explained",
    group: "solana",
    date: "2026-12-21",
    tag: "Token-2022 · Extensions",
    question: "What is Token-2022's interest-bearing extension, and why does my token balance keep growing?",
    shortQ: "Token-2022 interest-bearing mints store an interest rate and a start timestamp; wallets that support the extension show a scaled uiAmount that grows over time while the raw token balance never changes",
    title: "Token-2022 Interest-Bearing Tokens: Why the Balance Grows | AutoCat",
    desc: "The Token-2022 interest-bearing extension stores a rate and timestamp. Supporting wallets show a growing uiAmount from the scaled formula, while the raw token amount stays the same.",
    keywords: "token-2022 interest bearing, solana token balance growing, token-2022 interest bearing mint, spl token ui amount interest, token-2022 extensions list, solana interest bearing token",
    lede: "Token-2022 lets a mint carry optional extensions. One of them is an interest-bearing configuration: the mint stores an annual rate and the timestamp it started. The token amount in every account stays fixed; what changes is how the balance is displayed. A wallet that understands the extension applies the rate from the start time and shows a scaled UI amount that increases over time. A wallet that ignores the extension shows the raw, unscaled amount.",
    short: [
      { b: "The raw amount never changes.", t: "Token accounts store the same integer amount throughout. Interest is not minted into the account." },
      { b: "The display grows.", t: "Wallets that support the extension compute uiAmount from the rate, the timestamp and the raw amount, so a fixed balance looks like it earns interest." },
      { b: "Rate changes are recorded on chain.", t: "The rate authority can update the rate; the mint stores an initialization timestamp so the calculation has a known start." }
    ],
    blocks: [
      {
        h: "How the extension is stored",
        p: [
          "The InterestBearingConfig extension lives in the mint account. It holds the rate authority, the current rate in basis points and an initialization timestamp. The formula the Token-2022 program uses scales the raw amount by the elapsed time since initialization at the configured rate, so the UI amount reflects accrued interest.",
          "Because it is a display calculation, the scaled amount exists only where the software applies the extension. Exchanges and simpler wallets may show the raw balance."
        ],
        table: {
          head: ["What you see", "Raw amount", "Scaled UI amount"],
          rows: [
            ["Supporting wallet", "Unchanged", "Grows with the configured rate"],
            ["Wallet without extension support", "Unchanged", "Shows raw amount"],
            ["On-chain transfer", "Moves raw amount", "Not affected by the scaled display"]
          ]
        }
      },
      {
        h: "Checking an interest-bearing mint",
        p: [
          "An explorer that decodes Token-2022 extensions shows the InterestBearingConfig on the mint page. The program ID is Token-2022 (<code>TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb</code>), and the mint account is larger than the classic 82 bytes."
        ],
        code: {
          lines: [
            "# Token-2022 program id",
            "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
            "",
            "# CLI: list extensions on a Token-2022 mint",
            "spl-token display <MINT_ADDRESS>",
            "",
            "# look for: InterestBearingConfig { rateAuthority, initializationTimestamp, preUpdateAverageRate, ... }"
          ]
        }
      },
      {
        h: "What it means for holders and traders",
        p: [
          "An interest-bearing token is not a staking product by itself: there is no reward distribution or claim. Whether the scaled amount can be redeemed at that value depends on the issuer accepting it. When swapping, the DEX sees the raw token amount; the scaled display does not add tokens to your account.",
          "If the displayed balance of a token keeps rising without transactions, this extension is the usual reason. Check the mint in an explorer before assuming a reward or a bug."
        ],
        note: "A token-2022 mint can have several extensions at once; check all of them (transfer fee, permanent delegate, default account state) when judging risk."
      }
    ],
    faq: [
      { q: "Why is my Token-2022 balance increasing on its own?", a: "The mint likely has the interest-bearing extension. Wallets that support it show a scaled UI amount based on a configured rate; the raw token amount in the account is unchanged." },
      { q: "Do interest-bearing tokens pay me more tokens on chain?", a: "No. Interest is calculated for display, not minted. A transfer or swap moves the raw token amount." },
      { q: "How can I tell if a mint uses the interest-bearing extension?", a: "Open the mint in an explorer that decodes Token-2022 extensions, or run spl-token display <MINT>; look for InterestBearingConfig." },
      { q: "Are interest-bearing tokens riskier?", a: "The extension itself is a calculation. Risk comes from other extensions and authorities on the same mint — check for transfer fees, permanent delegates and freeze authorities." }
    ],
    links: [
      { h: "/qa/solana-token-2022-permanent-delegate-risk.html", t: "Token-2022 permanent delegate risk", d: "Why a permanent delegate can move a holder's tokens at any time." },
      { h: "/qa/solana-token-2022-account-type-byte-165.html", t: "Token-2022 account type byte", d: "Why Token-2022 accounts are larger than the classic 165-byte layout." },
      { h: "/glossary/token-2022.html", t: "Token-2022 glossary", d: "What Token-2022 is and why extensions change behaviour." }
    ]
  },
  {
    slug: "solana-token-2022-default-account-state-frozen",
    group: "solana",
    date: "2026-12-21",
    tag: "Token-2022 · Extensions",
    question: "What is Token-2022's default account state, and why is my new token account frozen?",
    shortQ: "Token-2022 can be created with a default account state of frozen, so every new holder's token account starts frozen until the freeze authority thaws it — a token like that cannot be sold unless the issuer unfreezes your account",
    title: "Token-2022 Default Account State: Frozen New Accounts Explained | AutoCat",
    desc: "A Token-2022 mint with a default frozen account state makes every new holder's token account frozen until the freeze authority thaws it. Buyers can be stuck holding a token they cannot sell.",
    keywords: "token-2022 default account state, token-2022 account frozen, default frozen token account, token-2022 honeypot, solana new token account frozen, token-2022 thaw account, defaultaccountstate extension",
    lede: "The Token-2022 DefaultAccountState extension lets a mint choose what state every new token account starts in. Set to initialized, accounts work normally. Set to frozen, every fresh token account for that mint is born frozen: it can receive tokens but cannot send or sell them until the mint's freeze authority thaws the account. For a buyer of an anonymous token, that is a built-in honeypot — you can buy, but you cannot exit unless the issuer lets you.",
    short: [
      { b: "New accounts start frozen.", t: "With DefaultAccountState = frozen, a new holder's token account is frozen as soon as it is created. Tokens can arrive, but transfers out fail." },
      { b: "Only the freeze authority can thaw.", t: "The issuer's freeze authority wallet must sign a thaw for each account. If it chooses not to, the holder cannot sell." },
      { b: "Check the mint before buying.", t: "Explorers decode Token-2022 extensions. A DefaultAccountState set to frozen on a token you are about to buy is a red flag." }
    ],
    blocks: [
      {
        h: "How the extension behaves",
        p: [
          "The extension is set on the mint. When a token account for that mint is created, the Token-2022 program initializes it in the mint's default state. In the frozen default, the holder's token account has the frozen flag set, which blocks outgoing transfers until the freeze authority thaws the account.",
          "The mint can also have no freeze authority at all, in which case accounts created frozen could never be thawed — check both fields together."
        ],
        table: {
          head: ["DefaultAccountState", "New account state", "Can the holder sell straight away?"],
          rows: [
            ["Initialized", "Normal", "Yes"],
            ["Frozen", "Frozen", "No — until the freeze authority thaws it"]
          ]
        }
      },
      {
        h: "Recognising it",
        p: [
          "The mint account is Token-2022 and larger than 82 bytes. An explorer that decodes extensions lists DefaultAccountState. A holder's token account state field reads frozen, and a transfer attempt fails with an account-frozen error."
        ],
        code: {
          lines: [
            "# Token-2022 program id",
            "TokenzQdBNbLqP5VEhdkAS6EPFLC1PHnBqCXEpPxuEb",
            "",
            "# explorer: mint page -> extensions -> DefaultAccountState: Frozen",
            "# token account page -> state: Frozen",
            "",
            "# CLI",
            "spl-token display <MINT_ADDRESS>",
            "spl-token account-info --address <TOKEN_ACCOUNT>"
          ]
        }
      },
      {
        h: "What to do as a holder or issuer",
        p: [
          "As a holder, if your token account is frozen on a Token-2022 token, only the mint's freeze authority can thaw it. Contact the issuer if you trust them; otherwise treat the position as locked. Do not buy more.",
          "As an issuer, the frozen default is meant for compliance-style tokens that approve each holder before trading. If you want an open token, leave the default state initialized (or omit the extension) so holders never see a frozen account."
        ],
        warn: "A token with DefaultAccountState = frozen and an active freeze authority is a textbook honeypot pattern on memecoins: buys succeed, sells fail."
      }
    ],
    faq: [
      { q: "Why can I buy a token but not sell it?", a: "If it is a Token-2022 mint with a frozen default account state, your newly created token account is frozen. The freeze authority has to thaw it before you can transfer or sell." },
      { q: "Can I unfreeze my own Token-2022 token account?", a: "No. Only the mint's freeze authority can thaw it. If the authority is a stranger, you depend on them." },
      { q: "How do I check whether a Token-2022 token has a frozen default state?", a: "Open the mint in an explorer that decodes Token-2022 extensions and look for DefaultAccountState, or run spl-token display on the mint." },
      { q: "Is a frozen token account the same as a frozen wallet?", a: "No. It only freezes that one token account. Your SOL and other tokens are unaffected." }
    ],
    links: [
      { h: "/glossary/freeze-authority.html", t: "Freeze authority glossary", d: "What the freeze authority can do and how to check who holds it." },
      { h: "/qa/solana-token-account-frozen-usdc-blacklist.html", t: "Frozen USDC token account", d: "Why a regulated stablecoin account can be frozen and who can thaw it." },
      { h: "/qa/solana-token-2022-vs-spl-token-swap-fails.html", t: "Token-2022 token fails to swap", d: "Why Token-2022 tokens behave differently in wallets and DEXs." }
    ]
  },

  {
    slug: "solana-token-change-decimals-possible",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Decimals",
    question: "Can I change my SPL token's decimals after it was created?",
    shortQ: "No — the decimals field is fixed in the mint account when the token is created and no SPL Token or Token-2022 instruction changes it; if the decimals are wrong you have to create a new mint and migrate holders",
    title: "Can You Change SPL Token Decimals After Creation? | AutoCat",
    desc: "A Solana token's decimals cannot be changed after the mint is created. Both SPL Token and Token-2022 fix the field at creation, so a wrong value means a new mint and migration.",
    keywords: "change spl token decimals, solana token decimals change, spl-token decimals fixed, token decimals wrong solana, change decimals token-2022, solana mint decimals immutable",
    lede: "Decimals are stored in the mint account, at byte 44 of the 82-byte layout (and in the same place for Token-2022's base layout). The SPL Token program has no instruction that modifies them — you can change authorities, mint, burn and freeze, but not decimals. This matters most when a token is created with too few decimals: a price like $0.000001 cannot be expressed and amounts round to whole units.",
    short: [
      { b: "Decimals are fixed at creation.", t: "spl-token create-token --decimals sets the value once. No instruction in SPL Token or Token-2022 updates the field afterwards." },
      { b: "Too few decimals limits price precision.", t: "With 0 decimals the smallest unit is one whole token. A token priced in fractions of a cent cannot be traded or airdropped accurately." },
      { b: "The only fix is a new mint.", t: "Create a token-2022 or SPL mint with the right decimals, then airdrop or swap the old tokens for the new ones." }
    ],
    blocks: [
      {
        h: "Where decimals live and why it matters",
        p: [
          "Decimals define how many base units make one whole token. A balance of 1500000000 with 9 decimals displays as 1.5. With 2 decimals the same integer displays as 15,000,000 tokens. Wallets, DEXs and explorers all divide by 10^decimals.",
          "Because the field is part of the mint's account data and immutable, every price, listing and holder's balance is tied to the original choice."
        ],
        table: {
          head: ["Decimals", "Smallest unit", "Typical use"],
          rows: [
            ["0", "1 whole token", "NFT-like or supply-count tokens; no fractional trading"],
            ["2", "0.01", "Some gaming tokens"],
            ["6", "0.000001", "Stablecoins (USDC uses 6)"],
            ["9", "0.000000001", "SOL and most memecoins"]
          ]
        }
      },
      {
        h: "Checking the decimals of a mint",
        p: [
          "Explorers show the decimals on the mint page. The CLI prints them with the supply and authorities."
        ],
        code: {
          lines: [
            "spl-token display <MINT_ADDRESS>",
            "",
            "# raw layout (82-byte classic SPL mint)",
            "# offset 0   mint_authority option (4 + 32)",
            "# offset 36  supply u64",
            "# offset 44  decimals u8",
            "# offset 45  is_initialized bool",
            "# offset 46  freeze_authority option (4 + 32)"
          ]
        }
      },
      {
        h: "If the decimals are wrong",
        p: [
          "Create a new mint with the correct decimals and move the community over. Options: a one-to-one swap contract or a manual exchange (send old tokens to a burn address and receive new), an airdrop snapshot to holders, and updating liquidity pools and listings to the new mint.",
          "There is no way to edit the old mint. Keep the old token visible and explain the migration so holders are not caught by fake copies using the same name."
        ],
        warn: "Before creating a token, decide decimals with trading in mind: 6 or 9 are standard. Fixing a mistake later costs a migration and a new community."
      }
    ],
    faq: [
      { q: "Can decimals be changed on an SPL token?", a: "No. The decimals field is set when the mint is created and no SPL Token instruction changes it." },
      { q: "Can Token-2022 change decimals later?", a: "No. Token-2022's base mint keeps the same fixed decimals field; its extensions add other features, not mutable decimals." },
      { q: "What happens if I create a token with 0 decimals?", a: "All amounts are whole tokens. Any price below one token per unit or any fractional amount cannot be represented; trading is impractical for low-priced tokens." },
      { q: "How do I migrate holders to a new mint?", a: "Create the new mint, take a holder snapshot of the old token, airdrop or swap one-to-one, and move liquidity and listings to the new mint." }
    ],
    links: [
      { h: "/qa/solana-mint-account-82-byte-layout.html", t: "The 82-byte mint layout", d: "Where supply, decimals and authorities sit inside the mint account." },
      { h: "/qa/solana-token-amount-decimals-uiamount.html", t: "Raw amount vs uiAmount", d: "Why a token balance comes back as a huge integer without decimals applied." },
      { h: "/qa/solana-create-spl-token-cli.html", t: "Create an SPL token", d: "The command that sets decimals when the mint is made." }
    ]
  },
  {
    slug: "solana-freeze-token-account-owner-steps",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Token · Freeze",
    question: "How do I freeze or unfreeze a token account for my own SPL token?",
    shortQ: "The mint's freeze authority signs FreezeAccount or ThawAccount (spl-token freeze / thaw <TOKEN_ACCOUNT>); it only affects accounts for that mint, and if the freeze authority was revoked nobody can freeze or thaw anymore",
    title: "Freeze and Thaw an SPL Token Account: Commands and Limits | AutoCat",
    desc: "A token's freeze authority can freeze or thaw any token account for that mint with spl-token freeze and thaw. It cannot touch SOL or other tokens, and revoking the authority ends the power.",
    keywords: "spl-token freeze account, thaw token account, solana freeze authority command, freeze spl token account, unfreeze token account solana, spl-token thaw, token account frozen owner",
    lede: "Freezing is a mint-level power: the mint's freeze authority can mark any token account for that mint as frozen, which halts transfers in and out of that account. It is used by regulated tokens and issuers that need to pause a specific holder. It is also the mechanism behind honeypots when the issuer freezes sellers. Unfreezing is the same authority signing ThawAccount.",
    short: [
      { b: "Only the freeze authority can do it.", t: "The mint stores one freeze authority address. That wallet signs freeze and thaw instructions; no token-account owner can freeze or unfreeze themselves." },
      { b: "It affects only that mint.", t: "Freezing a token account stops transfers of that one token. The holder's SOL and other tokens are untouched." },
      { b: "Revoked means never.", t: "If the freeze authority is none, no account can be frozen — and no frozen account can be thawed either." }
    ],
    blocks: [
      {
        h: "Freezing and thawing from the CLI",
        p: [
          "The commands take the token account address (not the wallet address) and are signed by the freeze authority wallet. Check the account first with <code>spl-token account-info</code>."
        ],
        code: {
          lines: [
            "# who is the freeze authority?",
            "spl-token display <MINT_ADDRESS>",
            "",
            "# find a holder's token account",
            "spl-token accounts --owner <HOLDER_WALLET>",
            "",
            "# freeze / unfreeze",
            "spl-token freeze <TOKEN_ACCOUNT>",
            "spl-token thaw <TOKEN_ACCOUNT>"
          ]
        }
      },
      {
        h: "What changes for the holder",
        table: {
          head: ["Action", "Holder can receive?", "Holder can send or sell?", "Who can undo"],
          rows: [
            ["Account frozen", "Depends on the program and UI; transfers out fail", "No", "Freeze authority"],
            ["Account thawed", "Yes", "Yes", "—"],
            ["Freeze authority revoked", "Yes (normal)", "Yes (for unfrozen accounts)", "No one"]
          ]
        }
      },
      {
        h: "When to use it",
        p: [
          "Legitimate uses include pausing a compromised account, compliance for a regulated stablecoin, or a migration where old accounts are frozen after a snapshot. For an open community token, keeping or using a freeze authority is widely seen as a risk: a holder can be stopped from selling at any moment. If you plan to revoke it, thaw any accounts that are frozen before you disable the authority.",
          "A frozen account's tokens stay in the account. Freezing is not a burn and does not transfer funds."
        ],
        warn: "If you are a holder and a token you bought is frozen, only the issuer's freeze authority can thaw it. That is why an active freeze authority is a risk factor when buying."
      }
    ],
    faq: [
      { q: "Can a wallet owner unfreeze their own token account?", a: "No. Only the mint's freeze authority can thaw a frozen token account." },
      { q: "What does freezing a token account do?", a: "It blocks transfers from that account for that mint until the freeze authority thaws it. The holder keeps the tokens but cannot move them." },
      { q: "Can I freeze SOL in someone's wallet?", a: "No. Freezing applies only to a token account for a mint with a freeze authority. Native SOL cannot be frozen." },
      { q: "Are frozen tokens burned?", a: "No. The balance stays in the account; freezing only prevents transfers." }
    ],
    links: [
      { h: "/qa/solana-token-freeze-authority-warning.html", t: "Freeze authority warning", d: "Why safety tools warn when a token keeps its freeze authority." },
      { h: "/qa/solana-revoke-freeze-authority-steps.html", t: "Revoke freeze authority", d: "How to disable the freeze authority permanently." },
      { h: "/glossary/freeze-authority.html", t: "Freeze authority glossary", d: "What the field is and how to check it on a mint." }
    ]
  },
  {
    slug: "solana-mint-vs-token-account-address-difference",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Tokens",
    question: "What is the difference between a token's mint address and my token account address?",
    shortQ: "The mint address identifies the token itself — supply, decimals, authorities — while a token account is the address that actually holds your balance of that token; wallets derive your associated token account (ATA) from your wallet and the mint, so the same token has a different holding address for every wallet",
    title: "Mint Address vs Token Account Address: What Is the Difference? | AutoCat",
    desc: "The mint address identifies a token and is shared by all holders. A token account is the address holding your balance, derived from your wallet and the mint as an associated token account.",
    keywords: "solana mint address vs token account, spl token account address, associated token account vs mint, what is a token account solana, token mint address, solana ata address difference",
    lede: "Newcomers often send a token to the mint address or wonder why their wallet shows an address that is not their public key. Two different addresses are involved for every SPL token. The mint is the token's definition: one account, shared by everyone, holding the total supply and the authorities. The token account is a separate account that holds one holder's balance of that mint. On Solana the standard token account for a wallet is the associated token account (ATA), a program-derived address computed from the wallet address and the mint.",
    short: [
      { b: "Mint = the token.", t: "Every holder of USDC on Solana interacts with the same USDC mint. It stores supply, decimals, mint authority and freeze authority — not anyone's balance." },
      { b: "Token account = your balance.", t: "Your USDC is stored in a token account owned by your wallet. Each token has its own token account, and its address differs from your wallet address." },
      { b: "ATA is predictable.", t: "The associated token account address is derived from your wallet address and the mint by the ATA program. You do not need to create it if a wallet or DEX creates it for you." }
    ],
    blocks: [
      {
        h: "Side by side",
        table: {
          head: ["Thing", "What it is", "How many per token", "Example use"],
          rows: [
            ["Mint address", "Defines the token: supply, decimals, authorities", "One for all holders", "Token address on DEXs, exchanges, explorers"],
            ["Token account", "Holds one owner's balance of one mint", "One per holder (or several)", "Where your actual tokens sit"],
            ["Associated token account (ATA)", "The standard token account derived from owner + mint", "One per owner per mint", "What wallets and DEXs show and create"]
          ]
        }
      },
      {
        h: "Finding your token account",
        p: [
          "A wallet's token list shows tokens; the token account appears as a derived address inside the wallet. A DEX swap, an exchange deposit or an explorer link all point at the mint. A Solana explorer's token tab shows the token accounts owned by a wallet and their addresses.",
          "The CLI can derive the ATA from the owner and mint without creating it."
        ],
        code: {
          lines: [
            "# derive the associated token account (does not create it)",
            "spl-token address --owner <WALLET_ADDRESS> --token <MINT_ADDRESS>",
            "",
            "# list token accounts and balances",
            "spl-token accounts --owner <WALLET_ADDRESS>",
            "",
            "# example: USDC on Solana",
            "# mint: EPjFWdd5AufqSSqeM2qN1xzybapC8G4wEGGkZwyTDt1v"
          ]
        }
      },
      {
        h: "Why mixing them up causes problems",
        p: [
          "Sending tokens to a mint address does not credit anyone: the mint is a program account, not a holder. Sending SOL to your own token account is recoverable (the account holds lamports), but sending SOL to a token account you do not own is not.",
          "When an exchange asks for a Solana deposit address, it means your wallet address (or a deposit address it assigned you), not a token's mint. When a DEX asks you to paste a token address, it means the mint."
        ],
        warn: "Always check which of the two an app is asking for: 'token address' in a DEX is the mint; 'your address' for a deposit is a wallet."
      }
    ],
    faq: [
      { q: "Is the token account address the same as my wallet address?", a: "No. A token account is a separate account owned by your wallet. The associated token account is derived from your wallet and the token's mint." },
      { q: "Why does a token have one mint address but many token accounts?", a: "The mint is the shared definition of the token. Each holder's balance is stored in that holder's own token account for the mint." },
      { q: "Can I send tokens to a mint address?", a: "No. The mint is not a holder account. Tokens sent there are not credited to any wallet." },
      { q: "Do I need to create a token account before receiving a token?", a: "A wallet or DEX usually creates the associated token account automatically when you receive or buy a token. The sender may pay a small rent deposit for it." }
    ],
    links: [
      { h: "/qa/solana-associated-token-account-derivation.html", t: "How an associated token account is derived", d: "The seeds and program used to compute an ATA address." },
      { h: "/qa/solana-token-account-165-byte-layout.html", t: "The 165-byte token account layout", d: "Where owner, mint and amount are stored inside a token account." },
      { h: "/qa/solana-sent-sol-to-token-account-recovery.html", t: "SOL sent to a token account", d: "What happens when SOL is sent to a token account by mistake." }
    ]
  },
  {
    slug: "solana-nft-burn-reclaim-rent-metaplex",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · NFTs",
    question: "How do I burn a Solana NFT and reclaim its rent?",
    shortQ: "Burn the NFT with Metaplex's burn instruction (or the wallet's burn button) and then close the empty token account — burning closes the token account and the Metaplex metadata and edition accounts and sends their rent-exempt deposits back to the owner",
    title: "Burn a Solana NFT and Reclaim Its Rent: How It Works | AutoCat",
    desc: "Burning a Solana NFT through Metaplex destroys the token and closes its accounts, returning the SOL rent from the token account, metadata and master edition to the owner.",
    keywords: "burn solana nft, solana nft reclaim rent, metaplex burn nft, close nft token account, solana nft burn rent sol, reclaim sol from nft, burn nft phantom",
    lede: "A Solana NFT is a token with supply 1 plus a Metaplex metadata account (and an edition account for most NFTs). Each of those accounts holds a rent-exempt SOL deposit. Burning the NFT through the Metaplex burn instruction destroys the token and closes those accounts, returning their deposits to the owner. A raw SPL burn without closing leaves an empty token account whose rent you can claim separately.",
    short: [
      { b: "Burn through Metaplex, not just the token.", t: "Metaplex's burn instruction burns the token and closes the metadata and edition accounts in one transaction, returning all the rent to the owner." },
      { b: "Burning is permanent.", t: "The NFT cannot be restored. The art or metadata may still exist on a storage network, but the on-chain token is gone." },
      { b: "Rent goes back as SOL.", t: "The deposits from the token account, metadata and edition accounts return to your wallet minus the small transaction fee." }
    ],
    blocks: [
      {
        h: "What burning closes",
        table: {
          head: ["Account", "Rent held", "Closed by Metaplex burn?"],
          rows: [
            ["Token account", "Rent-exempt deposit", "Yes"],
            ["Metadata account (PDA)", "Rent-exempt deposit", "Yes, if no remaining supply"],
            ["Master edition account", "Rent-exempt deposit", "Yes"],
            ["Mint account", "Rent-exempt deposit", "Kept (the mint is left closed/empty depending on implementation)"]
          ]
        }
      },
      {
        h: "Burning from a wallet or the CLI",
        p: [
          "Phantom and Solflare show a Burn option on an NFT's details screen; it sends the burn transaction signed by the owner. For scripts, the Metaplex Token Metadata SDK's <code>burnNft</code> (or <code>burnV1</code> for the newer API) does the same, and the wallet pays only a fee.",
          "If you only need to burn an ordinary SPL token (not Metaplex), use <code>spl-token burn</code> and then <code>spl-token close</code>."
        ],
        code: {
          lines: [
            "# ordinary SPL token (not an NFT with metadata)",
            "spl-token burn <TOKEN_ACCOUNT> 1",
            "spl-token close <TOKEN_ACCOUNT>",
            "",
            "# Metaplex NFTs: use the wallet UI or the Metaplex SDK",
            "// await burnNft(umi, { mint, owner: umi.identity,",
            "//   tokenAccount, editionAccount, masterEditionAccount",
            "// }).sendAndConfirm(umi);",
            "",
            "# check the token account is gone and the SOL came back"
          ]
        }
      },
      {
        h: "Be careful with 'burn to earn' offers",
        p: [
          "Any site that promises a reward, a new token or a mystery box for burning NFTs is a known scam pattern. Burning an NFT only returns its own rent deposit; nothing else is owed to you. Use the wallet's own burn button for NFTs you simply want to remove.",
          "Before burning, check whether the NFT is listed on a marketplace or deposited in an escrow or staking program. A listed or escrowed NFT cannot be burned by you until it is withdrawn."
        ],
        warn: "A burn transaction you did not build yourself can contain other instructions — such as an approval or a transfer of your valuable NFTs. Read what the site asks you to sign."
      }
    ],
    faq: [
      { q: "How much SOL do I get back from burning an NFT?", a: "The rent-exempt deposits of the token account, metadata and edition accounts, minus the small transaction fee. The exact amount depends on the account sizes." },
      { q: "Can I recover a burned NFT?", a: "No. Burning destroys the token on chain permanently, so the NFT cannot be restored at its old address." },
      { q: "Why can't I burn my NFT?", a: "It may be listed or deposited in escrow, or you may not be the current owner. Withdraw it from the marketplace or staking program first." },
      { q: "Does burning an NFT return the mint account rent too?", a: "The token account and metadata accounts are closed by the Metaplex burn. Closing a mint account requires additional authority and is not part of the standard burn." }
    ],
    links: [
      { h: "/qa/solana-spl-token-burn-close-account-rent.html", t: "Burn SPL tokens and close accounts", d: "How burning and closing an empty token account returns the rent." },
      { h: "/qa/solana-sol-incinerator-burn-scam-nft.html", t: "The sol-incinerator burn scam", d: "Why a burn-with-reward site is a scam and how it gets your signature." },
      { h: "/guides/solana-token-account-rent-and-closing.html", t: "Token account rent and closing", d: "How much rent accounts hold and how closing returns it." }
    ]
  },
  {
    slug: "solana-metaplex-core-create-collection",
    group: "solana",
    date: "2026-12-21",
    tag: "Metaplex Core · Collections",
    question: "How do I create an NFT collection with Metaplex Core?",
    shortQ: "Metaplex Core stores each asset in one account, so a collection is a Core collection account (created with createCollection) plus assets created with the collection field set to it, and collection-level rules live in the collection's plugins",
    title: "Create an NFT Collection With Metaplex Core: Steps | AutoCat",
    desc: "A Metaplex Core collection is a collection account created with createCollection, then assets created with that collection address. Core uses one account per asset, cheaper than Token Metadata.",
    keywords: "metaplex core collection, create nft collection solana, metaplex core createCollection, core asset collection field, solana nft collection mint, metaplex core plugins, core vs token metadata",
    lede: "Metaplex Core is the newer NFT standard on Solana. Instead of a mint, a token account and a metadata account per NFT, a Core asset is a single account that holds ownership, name, URI and plugins. A collection is another single account; assets point at it with their collection field, and the collection can carry plugins that apply to every asset in it.",
    short: [
      { b: "One account per asset.", t: "A Core asset is one account, which makes minting and transfers cheaper and simpler than the older Token Metadata standard." },
      { b: "A collection is its own account.", t: "Create the collection first with createCollection, then set each asset's collection field to the collection address when you mint." },
      { b: "Plugins carry rules.", t: "Royalties, attributes, freeze and other behaviour are plugins on the asset or the collection, not fields in a separate metadata account." }
    ],
    blocks: [
      {
        h: "Collection then assets",
        p: [
          "Using the Metaplex Umi SDK with the mpl-core plugin, create the collection account (it has a name and a metadata URI pointing at a JSON file). Then create each asset with the same URI pattern and the collection address set, so marketplaces group the items as one collection. The collection's update authority can be a wallet or a multisig."
        ],
        code: {
          lines: [
            "// npm i @metaplex-foundation/umi @metaplex-foundation/umi-bundle-defaults @metaplex-foundation/mpl-core",
            "import { createUmi } from '@metaplex-foundation/umi-bundle-defaults';",
            "import { generateSigner, keypairIdentity } from '@metaplex-foundation/umi';",
            "import { mplCore, createCollection, create } from '@metaplex-foundation/mpl-core';",
            "",
            "const umi = createUmi('https://YOUR_RPC').use(mplCore());",
            "umi.use(keypairIdentity(myKeypair));",
            "",
            "const collection = generateSigner(umi);",
            "await createCollection(umi, {",
            "  collection,",
            "  name: 'My Collection',",
            "  uri: 'https://example.com/collection.json',",
            "}).sendAndConfirm(umi);",
            "",
            "const asset = generateSigner(umi);",
            "await create(umi, {",
            "  asset,",
            "  collection: collection.publicKey,",
            "  name: 'Item #1',",
            "  uri: 'https://example.com/1.json',",
            "}).sendAndConfirm(umi);"
          ]
        }
      },
      {
        h: "Core compared with Token Metadata",
        table: {
          head: ["Feature", "Metaplex Core", "Token Metadata"],
          rows: [
            ["Accounts per NFT", "1 asset account", "Mint + token account + metadata (+ edition)"],
            ["Collection", "Collection account, asset references it", "Collection NFT + verified flag"],
            ["Rules and royalties", "Plugins (royalty, attributes, freeze, …)", "Fields and update authority"],
            ["Cost to mint", "Lower", "Higher"]
          ]
        }
      },
      {
        h: "Practical points",
        p: [
          "The metadata URI should return a JSON file with name, description and image. Marketplaces read the URI from the asset or collection; a broken link shows an empty item. Keep the update authority key secure — it can change the metadata and plugins.",
          "A wallet or marketplace must support Core to display the asset. Phantom, Solflare and Tensor and Magic Eden support Core; older tools may not show Core items until they add support."
        ],
        warn: "Whoever holds the collection's update authority can change collection details and add authority-controlled plugins. If a collection is meant to be immutable, update authority should be revoked after minting."
      }
    ],
    faq: [
      { q: "What is the difference between Metaplex Core and Token Metadata?", a: "Core uses a single account per asset and plugins for rules, so minting is cheaper. Token Metadata uses separate mint, token, metadata and edition accounts." },
      { q: "How do I add NFTs to a Core collection?", a: "Create the collection with createCollection, then create each asset with the collection field set to the collection address." },
      { q: "Do marketplaces support Metaplex Core collections?", a: "Major Solana marketplaces and wallets support Core. Some older tools may not display Core assets yet." },
      { q: "Can I add royalties to a Core collection?", a: "Yes. Add the royalty plugin on the asset or on the collection; marketplaces that honour the plugin apply the fee on sales." }
    ],
    links: [
      { h: "/qa/solana-metaplex-core-nft-freeze.html", t: "Metaplex Core NFT freeze", d: "How the freeze plugin on a Core asset works and why an NFT can stop transferring." },
      { h: "/qa/solana-tensor-cnft-compressed-transfer.html", t: "Compressed NFT transfers", d: "How compressed NFTs differ from Core and Token Metadata assets." },
      { h: "/qa/solana-metaplex-token-metadata-mismatch-error.html", t: "Token Metadata mismatch error", d: "Why the older Token Metadata program rejects some metadata updates." }
    ]
  },

  {
    slug: "solana-jupiter-slippage-setting-memecoin",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Slippage",
    question: "What slippage should I set in Jupiter when swapping a new Solana memecoin?",
    shortQ: "Slippage is the maximum price move you accept between quote and execution: stable pairs use 0.1–0.5%, large caps 0.5–1%, and thin memecoins often need 1–5% — higher settings get the swap through but expose you to sandwich attacks and worse fills",
    title: "Jupiter Slippage for Memecoins: How to Pick the Right Number | AutoCat",
    desc: "Jupiter slippage caps how much the price can move before your swap fails. Thin memecoins may need 1–5%, but higher slippage invites sandwich attacks and bad fills. Match the pool depth.",
    keywords: "jupiter slippage setting, jupiter slippage memecoin, solana swap slippage how much, jupiter slippage too low, jupiter dynamic slippage, slippage tolerance solana dex, jupiter swap failed slippage",
    lede: "Slippage tolerance in Jupiter is the largest difference between the quoted price and the executed price you are willing to accept. Too tight and the swap reverts because the price moved while the transaction was in flight. Too loose and your trade can be filled at a far worse price — by normal price movement or by a sandwich bot. The right number depends on how deep the pool is, which for a new memecoin can be very thin.",
    short: [
      { b: "Thin pools need more slippage.", t: "A new memecoin with a few thousand dollars of liquidity moves on small trades. If slippage is tighter than the pool's normal price movement the swap fails." },
      { b: "High slippage is a risk, not a setting.", t: "Every percent of slippage is room for a sandwich attack to buy ahead of you and sell behind you at your limit." },
      { b: "Use dynamic slippage when unsure.", t: "Jupiter's dynamic slippage estimates a tolerance from the route's depth and your trade size; it is a safer default than a fixed high number." }
    ],
    blocks: [
      {
        h: "Starting points by asset type",
        table: {
          head: ["Pair type", "Typical slippage", "Why"],
          rows: [
            ["SOL / USDC, USDT", "0.1–0.5%", "Deep pools, tiny price impact"],
            ["Major tokens (JUP, JTO, BONK)", "0.5–1%", "Deep liquidity with some movement"],
            ["Established memecoin", "1–2%", "Thinner pool, volatile"],
            ["Brand-new memecoin on a curve or new pool", "2–5%+ or dynamic", "Very thin pool; large price impact per SOL"],
            ["Selling into a dropping token", "Dynamic, small size", "Price can collapse between quote and execution"]
          ]
        }
      },
      {
        h: "Slippage, price impact and fees are different",
        p: [
          "Price impact is the change your own trade causes in the pool price immediately — a function of the pool's reserves and your size. Slippage is the extra room you allow for other people's trades in between. A large price impact on a thin pool cannot be fixed by slippage; you need a smaller size or a better route.",
          "Jupiter's swap settings show both: a route price impact percentage and the max slippage field. A swap with 8% price impact means you are already paying 8% to the pool even with 0.5% slippage."
        ]
      },
      {
        h: "Failing versus memory",
        p: [
          "If swaps fail with a slippage error, check whether price impact is high (reduce size) and then raise slippage a little at a time. If a token is moving fast, a quote from ten seconds ago is stale; get a fresh quote and confirm quickly.",
          "Wallets and bots (Photon, BullX, BONKbot, Trojan) have their own slippage settings that apply before the swap reaches Jupiter. Check the bot's setting as well as the Jupiter page."
        ],
        code: {
          lines: [
            "# Jupiter quote API accepts a slippageBps value (basis points)",
            "slippageBps=50     # 0.5%",
            "slippageBps=100    # 1%",
            "slippageBps=500    # 5%",
            "",
            "# dynamic slippage is a swap parameter in the API",
            "# and a toggle in the Jupiter web interface"
          ]
        }
      }
    ],
    faq: [
      { q: "Why does Jupiter say slippage exceeded?", a: "The price moved more than your tolerance between quote and execution. The swap reverted rather than fill at a worse price. Get a new quote or raise slippage if the pool justifies it." },
      { q: "What slippage should I use for a brand-new memecoin?", a: "If the pool is thin, start at 1–2% and watch price impact; small trades may fit at 2–3%. Use dynamic slippage or smaller amounts before going higher." },
      { q: "Is higher slippage bad?", a: "Yes, above what the pool needs. It allows a sandwich bot to fill you at the worst end of your tolerance and can mean a much worse price." },
      { q: "What is the difference between slippage and price impact?", a: "Price impact is caused by your own trade size against the pool. Slippage is the tolerance for price changes by others before your transaction executes." }
    ],
    links: [
      { h: "/qa/solana-jupiter-price-impact-too-high.html", t: "Jupiter price impact too high", d: "Why price impact means the pool is thin for your size and what to do." },
      { h: "/qa/solana-jupiter-swap-quote-expired-retry.html", t: "Jupiter quote expired", d: "Why a quote goes stale and how to get a fresh one before signing." },
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "What slippage tolerance means in a swap." }
    ]
  },
  {
    slug: "solana-jupiter-price-impact-too-high",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Price impact",
    question: "What does 'price impact too high' mean in Jupiter, and should I still swap?",
    shortQ: "Price impact is how much your own order moves the pool price: a big number means the pool is too thin for your trade size, so you are buying above the market or selling below it — reduce the amount, split the trade or wait for deeper liquidity rather than raising slippage",
    title: "Jupiter Price Impact Too High: Meaning and What to Do | AutoCat",
    desc: "Price impact is the price move your own swap causes in the pool. A high figure means thin liquidity for your size and a worse average fill; splitting or reducing the trade helps, slippage does not.",
    keywords: "jupiter price impact too high, solana price impact meaning, jupiter swap price impact high, high price impact solana token, price impact vs slippage, jupiter warning price impact",
    lede: "Jupiter routes a swap across one or more pools. Each pool follows a constant-product or concentrated curve, so buying a large share of the pool pushes the price up as it fills. Price impact is the difference between the market price and the average price your trade achieves. A high price impact is a warning that the liquidity is small relative to your order — not a setting you can accept away.",
    short: [
      { b: "It is set by pool depth and your size.", t: "The smaller the pool and the larger your order, the more your fill moves the price. Price impact is a property of the trade, not of the wallet." },
      { b: "Slippage does not fix it.", t: "Raising slippage only lets the bad fill go through. The average price you receive is still determined by the pool." },
      { b: "Split or reduce to lower it.", t: "Smaller orders, multiple transactions over time, or a route through deeper pools reduce impact. Check the output amount you actually receive." }
    ],
    blocks: [
      {
        h: "Reading the numbers",
        p: [
          "Jupiter's confirmation screen shows the route, the price impact and the expected output. A 1–2% impact on a memecoin trade is common; double-digit impact usually means the order is a significant fraction of the pool. Compare the output amount with what you would expect at the displayed price."
        ],
        table: {
          head: ["Price impact", "What it means", "Action"],
          rows: [
            ["< 1%", "Deep pool for this size", "Normal"],
            ["1–3%", "Some impact, thin-ish pool", "Consider splitting the order"],
            ["3–10%", "Large relative to liquidity", "Reduce size or wait"],
            ["> 10%", "You are moving the price", "Split into much smaller trades or skip"]
          ]
        }
      },
      {
        h: "Why a thin pool hurts both ways",
        p: [
          "When you buy with 10% impact the price you pay lifts the token, and anyone who sells right after your fill can capture that move. On the way out, a big sell pushes the price down and you receive less. New memecoins on pump.fun curves or freshly migrated pools often have only a few SOL of liquidity, so even 1 SOL is a large trade.",
          "Liquidity can change quickly: as a token grows its pools get deeper and the same order has less impact. Check the pool's liquidity on a chart rather than the token's market cap alone."
        ],
        code: {
          lines: [
            "# Jupiter quote response fields to compare",
            "inputAmount / outputAmount      # what you pay and receive",
            "priceImpactPct                 # percent impact of this route",
            "routePlan[].swapInfo.feeAmount  # pool and platform fees",
            "",
            "# compare outputAmount against a small test quote:",
            "# if 1x trade pays much worse per token than 0.1x, the pool is thin"
          ]
        }
      },
      {
        h: "Better ways to enter a thin token",
        p: [
          "Scale in: several smaller buys spread over time average the impact and reduce the chance of a single bad fill. Use a limit order if the interface supports it so you do not chase. If you are in a bot or fast wallet, lower the trade size rather than raising slippage.",
          "Watch for a gap between the quote and the chart price — that is usually price impact plus fees plus a stale chart."
        ],
        warn: "A 'high price impact' warning followed by a swap that goes through at a terrible rate is exactly how new traders lose most of their SOL in one click."
      }
    ],
    faq: [
      { q: "What is price impact on Jupiter?", a: "The change in the pool price caused by your own swap. It grows with the size of your trade relative to the pool's liquidity." },
      { q: "Does raising slippage reduce price impact?", a: "No. Slippage tolerance only allows the swap to execute if the price moves within that limit. Price impact is set by the pool." },
      { q: "How do I lower price impact?", a: "Trade smaller amounts, split the trade into several orders, route through deeper pools, or wait for the token's liquidity to grow." },
      { q: "Is high price impact always bad?", a: "It means your average fill is worse than the quoted market price. For tiny test trades on memecoins it is normal; for large trades it is a significant loss." }
    ],
    links: [
      { h: "/qa/solana-jupiter-slippage-setting-memecoin.html", t: "Jupiter slippage settings", d: "How slippage tolerance differs from price impact and what to set." },
      { h: "/glossary/price-impact.html", t: "Price impact glossary", d: "Definition and how it is calculated from pool reserves." },
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth glossary", d: "What pool depth means for how much a trade moves the price." }
    ]
  },
  {
    slug: "solana-jupiter-swap-quote-expired-retry",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Quote",
    question: "Why does Jupiter say my swap quote expired, and what should I do?",
    shortQ: "A Jupiter quote is a snapshot of routes and prices that goes stale within seconds, and the transaction built from it carries a recent blockhash that expires in about a minute — get a fresh quote and sign promptly instead of retrying the old transaction",
    title: "Jupiter Quote Expired: Why It Happens and How to Retry | AutoCat",
    desc: "Jupiter quotes expire because routes and prices move every block. A swap built from an old quote also carries an old blockhash. Request a new quote, review the new amount, then sign right away.",
    keywords: "jupiter quote expired, jupiter swap expired, jupiter transaction expired, solana swap quote stale, jupiter refresh quote, jupiter swap fails expired blockhash, jupiter slippage quote expired",
    lede: "Jupiter's quote API builds a route across pools at a point in time: the pools, the price, the fees and the output amount. Prices change every block, so the quote is only useful for a short window. When the wallet builds the swap transaction from that quote it also embeds a recent blockhash, which stays valid for roughly a minute. If you wait too long or the price moves beyond your slippage, the swap fails as expired or slippage exceeded.",
    short: [
      { b: "Quotes are snapshots.", t: "The quote describes the best route right now. If pools move, the same quote may no longer be the best route or may exceed your slippage." },
      { b: "The blockhash expires too.", t: "The signed transaction is only valid for about 150 blocks (60–90 seconds). An old transaction cannot land after that." },
      { b: "Re-quote, don't resend.", t: "Request a fresh quote, check the new output amount and price impact, and sign that transaction. Resending the old signature does nothing." }
    ],
    blocks: [
      {
        h: "Why the quote goes stale",
        p: [
          "Every swap against an AMM changes the pool reserves, and other traders do it constantly. On a thin memecoin pool the price can move several percent in the seconds between viewing the quote and confirming in your wallet. Jupiter's route can also change when a deeper pool appears.",
          "The quote response includes the route plan and the expected output. The swap transaction is built from that response and signed by your wallet with a fresh blockhash at build time."
        ],
        table: {
          head: ["Message you see", "Cause", "Fix"],
          rows: [
            ["Quote expired / refresh quote", "Quote is older than its validity window", "Request a new quote and confirm"],
            ["Blockhash not found / transaction expired", "Transaction waited out its ~60–90s lifetime", "Build a new transaction from a fresh quote"],
            ["Slippage tolerance exceeded", "Price moved past your slippage", "Re-quote; if thin pool, adjust size or slippage"],
            ["Route not found", "Liquidity or route changed", "Wait, change size, or use a different aggregator"]
          ]
        }
      },
      {
        h: "Using the quote and swap API",
        p: [
          "When you integrate Jupiter yourself, fetch <code>/quote</code> then immediately <code>/swap</code> for the transaction, sign and send it. Don't cache the quote across user prompts or retries."
        ],
        code: {
          lines: [
            "# quote then swap, no delay between them",
            "GET https://quote-api.jup.ag/v6/quote?inputMint=<IN>&outputMint=<OUT>",
            "    &amount=<BASE_UNITS>&slippageBps=100",
            "",
            "POST https://quote-api.jup.ag/v6/swap",
            "    { \"quoteResponse\": <quote response>, \"userPublicKey\": \"<WALLET>\" }",
            "",
            "# sign and send the returned transaction immediately"
          ]
        }
      },
      {
        h: "When the quote keeps expiring",
        p: [
          "If every attempt fails, the token is moving fast or the pool is too thin for the slippage setting. Try a smaller amount, slightly higher slippage only if the pool justifies it, or wait a moment for volatility to calm. A swap of a token in freefall may fail repeatedly because the price is dropping between quote and confirmation.",
          "In a trading bot or fast wallet, set the confirmation flow so the transaction is signed automatically right after the quote, rather than waiting for a manual click."
        ],
        warn: "If your wallet shows a dramatically different output amount than the quote you saw, do not approve. Re-quote and compare."
      }
    ],
    faq: [
      { q: "How long is a Jupiter quote valid?", a: "Seconds in practice, because pool prices change every block. The transaction built from it is valid only for its blockhash lifetime, about 60–90 seconds." },
      { q: "Why does my Jupiter swap keep saying expired?", a: "The transaction is waiting too long before landing or the quote is stale. Get a fresh quote, sign quickly, and check the network fee if congestion is delaying inclusion." },
      { q: "Should I resend the same transaction when the quote expires?", a: "No. Once expired it can never land. Fetch a new quote and build a new transaction." },
      { q: "Why does the price change between quote and confirmation?", a: "The pool price moves with other trades. Slippage is how much of that move you allow; a quote that expired is simply out of date." }
    ],
    links: [
      { h: "/qa/solana-jupiter-slippage-setting-memecoin.html", t: "Jupiter slippage settings", d: "How much price movement to allow and how it relates to expiry." },
      { h: "/qa/solana-blockhash-not-found-150-blocks.html", t: "BlockhashNotFound after a minute", d: "Why a transaction expires roughly a minute after it was built." },
      { h: "/errors/jupiter-no-route-found.html", t: "Jupiter no route found", d: "What it means when Jupiter cannot find a route between two tokens." }
    ]
  },
  {
    slug: "solana-jupiter-ultra-gasless-swap-sol",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Ultra",
    question: "What is Jupiter Ultra, and why does it say my swap is gasless?",
    shortQ: "Jupiter Ultra routes a swap through market makers and bundles the network fee into the quote, so you do not pay SOL gas separately; you still sign the transaction in your wallet and receive slightly less of the output token to cover the fee",
    title: "Jupiter Ultra Gasless Swaps: Why No SOL Fee Is Needed | AutoCat",
    desc: "Jupiter Ultra includes the network fee in the quoted price so no separate SOL gas is needed for the swap. You sign in your wallet and the output token covers the fee.",
    keywords: "jupiter ultra gasless, jupiter swap no sol gas, jupiter ultra fee, jupiter ultra vs swap, solana gasless swap, jupiter rfq, jupiter ultra how it works",
    lede: "Jupiter's standard swap API builds an on-chain transaction you send yourself with a priority fee paid in SOL. Ultra changes that: it requests an order from a router that combines on-chain pools and market makers, and returns a transaction whose network fee is paid as part of the trade — taken from the output token rather than your SOL balance. That is the 'gasless' label: you do not need extra SOL for gas to complete the swap, though you still sign with your wallet.",
    short: [
      { b: "The fee is taken from the output.", t: "There is no free lunch: Ultra's network and platform fee is embedded in the quote as a slightly smaller output amount, instead of a separate SOL gas charge." },
      { b: "You still sign every swap.", t: "Ultra returns a transaction for your wallet to approve. It cannot move funds without your signature." },
      { b: "Standard Swap and Ultra are two routes.", t: "Standard Swap quotes AMM pools and charges SOL gas; Ultra may include market-maker prices and folds the fee into the output. Compare the final output amount." }
    ],
    blocks: [
      {
        h: "How Ultra's order flow differs",
        p: [
          "With standard Jupiter Swap, the quote comes from on-chain routing and your wallet pays the base fee plus a priority fee in SOL to land the transaction. With Ultra, Jupiter asks a router that can combine on-chain liquidity and off-chain market makers for an order, then returns a transaction already designed to settle it; the network fee is paid from the trade proceeds.",
          "Because the fee is taken from the output, a wallet with zero SOL can still complete a swap of tokens it already holds — the reason it is called gasless."
        ],
        table: {
          head: ["Item", "Standard Swap", "Jupiter Ultra"],
          rows: [
            ["Fee paid in", "SOL (base + priority)", "Output token (embedded in quote)"],
            ["Need SOL for gas", "Yes", "No for the swap itself"],
            ["Pricing source", "On-chain AMM pools", "Router: pools and market makers"],
            ["Slippage", "Set by user", "Quote-based order; wallet shows final amount"],
            ["Signing", "You sign in wallet", "You sign in wallet"]
          ]
        }
      },
      {
        h: "When gasless does not cover everything",
        p: [
          "Ultra pays for the swap transaction, but a first-time token account for the token you are buying may still require a small SOL deposit (rent). Some wallets also create the account as part of the order. If you have zero SOL and the swap fails on account creation, a tiny SOL top-up solves it."
        ],
        code: {
          lines: [
            "# Ultra uses an order endpoint, then execute",
            "GET  https://lite-api.jup.ag/ultra/v1/order",
            "     ?inputMint=<IN>&outputMint=<OUT>&amount=<UNITS>&taker=<WALLET>",
            "",
            "POST https://lite-api.jup.ag/ultra/v1/execute",
            "     { \"signedTransaction\": \"<base64>\", \"requestId\": \"<ID>\" }",
            "",
            "# the returned transaction is signed by your wallet, then executed"
          ]
        }
      },
      {
        h: "Comparing prices",
        p: [
          "Because Ultra includes fees and market-maker pricing in its quote, compare the final output amount in both interfaces for your size before choosing. For small swaps either route is fine; for large or thin-pool swaps the difference in price impact matters more than the few cents of gas.",
          "Ultra is still non-custodial: the price you see before signing is the price the transaction encodes. If a quote looks far off the chart, refresh before confirming."
        ],
        note: "Both routes settle on Solana, so the risk checks for tokens (freeze authority, scam flags) apply exactly the same way."
      }
    ],
    faq: [
      { q: "Is Jupiter Ultra really gasless?", a: "The network fee is included in the quote and taken from the output token instead of SOL, so you do not need SOL for gas. You still pay the fee indirectly through a slightly lower output." },
      { q: "Do I still sign the transaction in Ultra?", a: "Yes. Ultra returns a transaction for your wallet to sign and approve; nothing moves without your signature." },
      { q: "Why does Ultra ask for a little SOL sometimes?", a: "Creating a token account for a token you do not hold yet needs a small rent-exempt deposit paid in SOL. That is separate from the swap fee." },
      { q: "Is standard Swap or Ultra cheaper?", a: "Compare the final output amount for your trade size. Ultra folds fees into the quote; standard Swap charges SOL gas separately. On thin tokens, price impact dominates both." }
    ],
    links: [
      { h: "/qa/solana-jupiter-swap-quote-expired-retry.html", t: "Jupiter quote expired", d: "Why quotes and the transactions built from them go stale quickly." },
      { h: "/qa/solana-jupiter-swap-insufficient-sol-rent.html", t: "Jupiter swap insufficient SOL rent", d: "Why a swap can fail on SOL even when you hold enough to trade." },
      { h: "/qa/solana-jupiter-referral-fee-integration.html", t: "Jupiter referral fee integration", d: "How integrators add a platform fee to Jupiter swaps." }
    ]
  },
  {
    slug: "solana-jupiter-referral-fee-integration",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Referral",
    question: "How do I add a referral or platform fee to Jupiter swaps as an integrator?",
    shortQ: "Pass a fee account and a platform fee in basis points to the Jupiter swap API (platformFeeBps and feeAccount, or referralAccount and referralFee in Ultra) — the fee is deducted from the output token and sent to your fee account on each swap",
    title: "Jupiter Referral Fee: Add a Platform Fee to Swaps | AutoCat",
    desc: "Jupiter integrators earn a swap fee by passing a platform fee in basis points and a fee account, or a referral account in Ultra. The fee is taken from the output token on each swap.",
    keywords: "jupiter referral fee, jupiter platform fee api, jupiter feeAccount platformFeeBps, jupiter ultra referralAccount, jupiter integrator fee, jupiter swap fee account, jupiter referral program",
    lede: "Jupiter lets a project or bot that routes swaps through its API add its own fee. The fee is expressed in basis points of the input or output amount and must be sent to a token account you control. In the classic Swap API the parameters are a platform fee percentage and a fee account; Ultra uses a referral account and a referral fee. The fee is deducted from the output token during the swap and credited to the fee account in the same transaction.",
    short: [
      { b: "Fee is in basis points.", t: "100 bps = 1%. The platform fee is capped by Jupiter and taken from the output of the swap, so the user receives less of the output token." },
      { b: "You need a fee account.", t: "The fee is transferred to a token account you own for the output mint (referral accounts in Ultra derive one per mint). The account must exist for the token." },
      { b: "Disclose it to your users.", t: "Your interface should show the fee in the quote. An unseen fee looks like a bad price and breaks user trust." }
    ],
    blocks: [
      {
        h: "Parameters by API",
        table: {
          head: ["API", "Fee parameter", "Fee destination", "Notes"],
          rows: [
            ["Swap v6 /quote + /swap", "platformFeeBps", "feeAccount (token account for the output mint)", "Classic flow; fee account must exist"],
            ["Ultra /order", "referralFee (bps)", "referralAccount", "Referral account derives token accounts per mint"],
            ["Referral program", "referral fee", "referral account owner", "Set up an account, then share the referral key"]
          ]
        }
      },
      {
        h: "Adding the fee to a quote",
        p: [
          "Include the platform fee and fee account in the quote request so the route accounts for it, then pass the quote response to the swap request. The fee account must be a token account of the output mint owned by you."
        ],
        code: {
          lines: [
            "# quote with a 0.5% platform fee (50 bps)",
            "GET https://quote-api.jup.ag/v6/quote",
            "  ?inputMint=So11111111111111111111111111111111111111112",
            "  &outputMint=<OUT_MINT>&amount=<UNITS>&slippageBps=100",
            "  &platformFeeBps=50",
            "",
            "# swap request carries the fee account",
            "POST https://quote-api.jup.ag/v6/swap",
            "  { \"quoteResponse\": <QUOTE>, \"userPublicKey\": \"<WALLET>\",",
            "    \"feeAccount\": \"<YOUR_TOKEN_ACCOUNT_FOR_OUT_MINT>\" }"
          ]
        }
      },
      {
        h: "Things that trip up integrators",
        p: [
          "The fee account must be for the output token (or input, depending on the API and parameter); a wrong mint fails the transaction. If your interface lets users pick any output mint, create the fee token account for that mint programmatically (an associated token account owned by your fee wallet works).",
          "Fees add to the effective price the user pays. Keep them small (0.1–1%) unless you are providing real service value, and show the fee line in your UI."
        ],
        warn: "Routes that sneak a platform fee into a quote without showing it are seen by users as a scam. Display the fee and the final output amount."
      }
    ],
    faq: [
      { q: "How much referral fee can I charge on Jupiter?", a: "Jupiter caps the platform fee in basis points (commonly up to a small percentage of the trade). Most integrators use 0.1–1% (10–100 bps)." },
      { q: "Where does the Jupiter platform fee go?", a: "To the fee account you pass with the swap — a token account you own for the output mint. It is transferred during the same swap transaction." },
      { q: "Do I need a referral account for Ultra?", a: "Yes. Ultra uses a referral account and referral fee; token accounts for each mint are derived from it." },
      { q: "Why did my swap with a platform fee fail?", a: "Usually the fee account is missing, closed, or for the wrong mint. Create the associated token account for the output mint and pass it as the fee account." }
    ],
    links: [
      { h: "/qa/solana-jupiter-quote-swap-api-integration.html", t: "Jupiter quote and swap API", d: "How to request a quote and build, sign and send a swap transaction." },
      { h: "/qa/solana-jupiter-ultra-gasless-swap-sol.html", t: "Jupiter Ultra gasless swaps", d: "How Ultra orders differ from the classic swap API." },
      { h: "/qa/solana-jupiter-slippage-setting-memecoin.html", t: "Jupiter slippage settings", d: "Setting slippage tolerance alongside the platform fee." }
    ]
  },

  {
    slug: "solana-jupiter-limit-order-place-steps",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · Limit order",
    question: "How do I place a Jupiter limit order, and how do I set the price and expiry?",
    shortQ: "On Jupiter choose Limit Order, connect your wallet, pick whether you are buying or selling, enter the trigger price and amount, optionally set an expiry, then sign one transaction that locks the input tokens in an on-chain order account until a keeper fills it or you cancel",
    title: "How to Place a Jupiter Limit Order: Price, Expiry, Cancel | AutoCat",
    desc: "Jupiter limit orders lock your input tokens in an on-chain order account with a trigger price. A keeper fills it when the oracle price matches, or you cancel to get the tokens back.",
    keywords: "jupiter limit order how to, place jupiter limit order, jupiter limit order expiry, jupiter limit order buy sell price, jupiter limit order cancelled refund, solana limit order jupiter steps",
    lede: "A Jupiter limit order is an on-chain instruction, not a resting order on a central book. You choose the token to sell (or the token to buy with), the price at which the trade should trigger and the amount, and sign a transaction that deposits your input tokens into a dedicated order account. A keeper network watches an on-chain price feed and calls the fill instruction when your price is reached. Until then the input stays locked in the order and can be returned by cancelling.",
    short: [
      { b: "Input tokens are locked while the order is open.", t: "Placing the order moves your input token into the order's token account. You cannot spend that balance elsewhere until the order is filled or cancelled." },
      { b: "The trigger price is compared with an oracle.", t: "A sell order fills when the market price reaches or exceeds your target; a buy order fills when it falls to your target. A target far from the market simply waits." },
      { b: "You can cancel at any time.", t: "Cancelling closes the order and returns the remaining input tokens to your wallet, minus the transaction fee." }
    ],
    blocks: [
      {
        h: "Placing the order step by step",
        p: [
          "On Jupiter's swap page switch to Limit Order. Choose Sell or Buy, select the tokens and the amount, enter the price in the quote token (or use the percentage buttons to sell a share of your balance), and set an expiry if the interface offers one. Review the order summary — price, amount, any fee — and approve the single transaction in your wallet."
        ],
        code: {
          lines: [
            "# Jupiter web flow",
            "jup.ag -> Limit Order -> connect wallet",
            "Sell: token + amount + target price",
            "Buy:  pay token + amount + target price",
            "Optional: expiry -> review -> approve transaction",
            "",
            "# the order appears under Open Orders with a cancel button"
          ]
        }
      },
      {
        h: "How the price and fill work",
        table: {
          head: ["Field", "What it controls", "Tip"],
          rows: [
            ["Direction (Sell/Buy)", "Which token is locked and which you receive", "Sell locks the token you hold"],
            ["Target price", "Price at which the order becomes fillable", "Compare with the live chart price; a sell above market waits"],
            ["Amount", "How much input is locked", "Percentage buttons use your balance"],
            ["Expiry", "Date when an unfilled order stops being fillable", "Optional; longer expiry keeps the order alive"],
            ["Slippage / max fee", "Limits the keeper's fill", "Very tight limits can stop a fill"]
          ]
        }
      },
      {
        h: "After placing: fills, expiry and cancel",
        p: [
          "If the price reaches your target, a keeper fills the order and the output arrives in your wallet; the order disappears from Open Orders. If the order expires unfilled, the input tokens become withdrawable by cancelling or via the claim option the interface shows.",
          "To cancel before that, open Open Orders and choose Cancel. One transaction closes the order and returns the input tokens. Cancelling costs only the network fee."
        ],
        note: "The order is not a market maker promise: on a very thin token a keeper may not find a route at your price even after it is crossed, so the order can stay open."
      }
    ],
    faq: [
      { q: "How do I place a limit order on Jupiter?", a: "Open jup.ag → Limit Order, connect a wallet, pick Sell or Buy, set the token, amount and target price, then sign the transaction that creates the on-chain order." },
      { q: "Are my tokens locked while a Jupiter limit order is open?", a: "Yes. The input amount sits in the order account until the order fills, expires or you cancel." },
      { q: "What happens when a Jupiter limit order expires?", a: "It can no longer fill. Cancel or withdraw the order to return the input tokens to your wallet." },
      { q: "Can I cancel a Jupiter limit order?", a: "Yes, from Open Orders at any time. The transaction closes the order and refunds the remaining input tokens minus the network fee." }
    ],
    links: [
      { h: "/qa/solana-jupiter-limit-order-not-filling.html", t: "Why a limit order isn't filling", d: "Price not touched, wrong side, unfunded order or small size." },
      { h: "/qa/solana-jupiter-limit-order-cancel-refund.html", t: "Cancel a limit order and refund", d: "How to cancel and why you may get less than you expected back." },
      { h: "/glossary/limit-order-vs-market.html", t: "Limit order vs market order", d: "The difference between naming a price and taking the current one." }
    ]
  },
  {
    slug: "solana-jupiter-dca-setup-frequency",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · DCA",
    question: "How do I set up a Jupiter DCA order, and how do I choose the amount and frequency?",
    shortQ: "On Jupiter's Recurring (DCA) page choose the input and output tokens, the total amount, the number of cycles and the interval between them — from minutes to weeks — then sign one transaction that creates the DCA order; a keeper swaps the per-cycle amount on schedule while the tokens stay in your wallet",
    title: "Jupiter DCA Setup: Amount, Frequency and How Cycles Run | AutoCat",
    desc: "Set up a Jupiter DCA by choosing tokens, total amount, number of orders and interval, then signing once. A keeper swaps each cycle on schedule; tokens stay in your wallet until then.",
    keywords: "jupiter dca setup, jupiter recurring order, jupiter dca how to, jupiter dca frequency, jupiter dca minimum amount, solana dollar cost averaging jupiter, jupiter dca interval",
    lede: "Jupiter's DCA (recurring) product spreads a purchase or sale over many small swaps. You define the total input, how many cycles it is split into and how far apart they run, and sign one transaction to create the order account. Jupiter's keepers execute each cycle when it comes due, pulling the cycle's input from your wallet and sending the output back. Unlike a limit order, the input is not locked in advance.",
    short: [
      { b: "Three numbers define the schedule.", t: "Total amount, number of cycles and interval. Total ÷ cycles is the amount per swap; the interval sets how often the keeper tries." },
      { b: "Tokens stay in your wallet until each cycle.", t: "The order does not lock the full input. Keep at least one cycle's amount available when a cycle is due or that cycle is skipped." },
      { b: "You can cancel and withdraw anytime.", t: "Cancelling closes the order and returns any unspent input (it was never locked) — the cycles already filled are final." }
    ],
    blocks: [
      {
        h: "Setting the schedule",
        p: [
          "Open Jupiter → Recurring. Select the token you are spending and the token you want. Enter the total amount, the number of orders and the interval (the interface allows anything from very short intervals of minutes up to days or weeks, depending on the version). Check the summary: per-cycle amount, estimated number of swaps and any price limits, then sign the transaction that creates the order."
        ],
        table: {
          head: ["Field", "Effect", "Example"],
          rows: [
            ["Total amount", "What will be spent over the whole DCA", "10 SOL"],
            ["Number of orders", "How many swaps split the total", "20"],
            ["Interval", "Time between cycle attempts", "12 hours"],
            ["Per-cycle amount", "Total ÷ orders", "0.5 SOL"],
            ["Duration", "Orders × interval", "10 days"]
          ]
        }
      },
      {
        h: "How a cycle executes",
        p: [
          "When a cycle is due, a keeper asks Jupiter's router for a swap of the per-cycle amount and, if the route and your balance pass, submits it from your wallet's token account. The output goes to your wallet. You do not need to be online; the keeper pays the transaction fee out of the trade.",
          "Each attempt is visible on the order page with the transaction link. A skipped cycle simply means the conditions failed at that moment; the next cycle runs as scheduled."
        ],
        code: {
          lines: [
            "# example order in numbers",
            "spend: 10 SOL over 20 orders, every 12 hours",
            "per cycle: 0.5 SOL",
            "keep >= 0.5 SOL + fee available in the wallet",
            "",
            "# on the order page: next execution time, filled cycles, skipped cycles"
          ]
        }
      },
      {
        h: "Choosing frequency and limits",
        p: [
          "Shorter intervals mean more transactions and more fees, but smoother average price. Longer intervals mean fewer swaps and lower cost, but less averaging. For a volatile memecoin, frequent small cycles help avoid one bad entry; for a large established token, daily or weekly cycles are usually enough.",
          "Optional price limits let a cycle skip when the market is outside a range you set — useful to avoid buying into a spike. The trade-off is that skipped cycles mean less of your total gets deployed within the planned window."
        ],
        warn: "A DCA order does not guarantee a price or that cycles fill. If the wallet balance is spent elsewhere, the cycle is skipped — and a token that collapses will still be bought on schedule unless you cancel."
      }
    ],
    faq: [
      { q: "How do I set up a Jupiter DCA?", a: "Go to Jupiter → Recurring, choose tokens, total amount, number of cycles and interval, review, and sign once to create the order." },
      { q: "What is the minimum DCA interval on Jupiter?", a: "The interface allows short intervals from minutes up to long ones of days or weeks. Each cycle is a separate swap and carries its own fee." },
      { q: "Are my tokens locked in a Jupiter DCA?", a: "No. The input stays in your wallet; the keeper can only take the per-cycle amount at execution time. Keep enough balance for upcoming cycles." },
      { q: "How do I stop a Jupiter DCA?", a: "Open the order under Recurring and cancel it. Cycles already filled cannot be reversed." }
    ],
    links: [
      { h: "/qa/solana-jupiter-dca-order-skipped.html", t: "Why a DCA cycle was skipped", d: "Balance, price band, route and slippage reasons a keeper skips a cycle." },
      { h: "/qa/solana-jupiter-dca-cancel-refund-sol.html", t: "Cancel a DCA and get SOL back", d: "How cancelling works and where the unspent tokens go." },
      { h: "/glossary/dollar-cost-averaging.html", t: "Dollar cost averaging glossary", d: "What DCA means and why spacing buys smooths the price." }
    ]
  },
  {
    slug: "solana-jupiter-perps-open-position-fees",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter Perps · Fees",
    question: "What fees does Jupiter Perps charge to open and close a leveraged position?",
    shortQ: "Jupiter Perps charges a trading fee on the position size when you open and again when you close (about 0.06% each way at the time of writing — check the confirmation screen), plus an hourly borrow fee while the position is open and the swap fee for the collateral token",
    title: "Jupiter Perps Fees: Open, Close, Borrow and Swap Costs | AutoCat",
    desc: "Opening a Jupiter Perps position costs a trading fee on size (about 0.06%) plus an hourly borrow fee while open; closing charges the trading fee again. Leverage multiplies the size the fee applies to.",
    keywords: "jupiter perps fees, jupiter perps open fee, jupiter perps borrow fee, jupiter perpetual trading fee, jupiter perps close position cost, solana perps fees comparison",
    lede: "Jupiter Perps is a pool-based perpetual exchange: traders take the other side of a liquidity pool. Every position pays a trading fee on its notional size when it opens and when it closes, and an ongoing borrow fee while it is open. With leverage, the notional size is several times your collateral, so the fee is charged on the larger number — a 10x position of 1 SOL collateral is 10 SOL of notional and pays fees on 10 SOL.",
    short: [
      { b: "Fee is on position size, not collateral.", t: "A 0.06% fee on a 10x position of 1 SOL collateral is charged on 10 SOL of notional, about 0.006 SOL each way." },
      { b: "Borrow fee accrues hourly.", t: "While the position is open it pays an hourly borrow fee to the pool, which varies by asset and pool utilisation." },
      { b: "Check the confirmation screen.", t: "The order preview shows the entry price, fees and liquidation price after fees. Fee percentages can change, so the preview is the source." }
    ],
    blocks: [
      {
        h: "The fee parts",
        table: {
          head: ["Fee", "When charged", "Based on"],
          rows: [
            ["Trading fee (open)", "Opening a position", "Position size (collateral × leverage)"],
            ["Trading fee (close)", "Closing or being liquidated", "Position size at close"],
            ["Borrow fee", "Hourly while open", "Position size and asset; paid to the pool"],
            ["Swap fee", "If collateral or PnL is swapped", "Jupiter swap fee on the conversion"],
            ["Price impact", "Opening/closing size vs pool", "Larger trades pay more"]
          ]
        }
      },
      {
        h: "A worked example",
        p: [
          "You open a 10x long SOL position with 1 SOL collateral. Position size is 10 SOL. At 0.06% the opening fee is about 0.006 SOL, and the closing fee is roughly the same on the size at close. If you hold for 24 hours, add the hourly borrow fee for that asset on the 10 SOL size. The collateral must cover all fees; the liquidation price is calculated after them."
        ],
        code: {
          lines: [
            "# rough arithmetic (percentages are examples: read the UI)",
            "collateral 1 SOL, leverage 10x -> size 10 SOL",
            "open fee  10 * 0.0006 = 0.006 SOL",
            "close fee 10 * 0.0006 = 0.006 SOL",
            "borrow fee = hourly rate * size * hours held",
            "",
            "# margin left after fees is what the liquidation math uses"
          ]
        }
      },
      {
        h: "Keeping costs down",
        p: [
          "Higher leverage does not lower the fee — it raises the notional and so the fee in absolute terms. Opening with a limit-like tight entry and holding for hours rather than days reduces borrow cost. Check whether your collateral token needs a swap (USDC vs SOL) which adds a swap fee.",
          "A liquidation charges the close fee and any penalty from the pool mechanics; the preview shows the liquidation price after fees so a position is not closed before it moves as far as you think."
        ],
        warn: "Leverage magnifies both price moves and fees. At 10x a 10% adverse move wipes the collateral; with fees, less than 10% is needed."
      }
    ],
    faq: [
      { q: "What is the trading fee on Jupiter Perps?", a: "A percentage of position size charged when opening and again when closing — around 0.06% at the time of writing. The order preview shows the current rate and the amount." },
      { q: "Is there a funding rate or borrow fee on Jupiter Perps?", a: "Positions pay an hourly borrow fee to the pool while open, which depends on the asset and pool utilisation. It is shown in the position details." },
      { q: "Do leverage and fees multiply?", a: "Fees apply to the notional size, which is collateral times leverage. So yes, a 10x position pays about ten times the fee of a 1x position with the same collateral." },
      { q: "Why is my liquidation price different from what I calculated?", a: "Fees, borrow cost and price impact are included in the position's entry price and margin. The preview's liquidation price accounts for them." }
    ],
    links: [
      { h: "/qa/solana-jupiter-perps-liquidation-price.html", t: "Jupiter Perps liquidation price", d: "How the liquidation price is calculated and how to keep a position safe." },
      { h: "/qa/solana-jupiter-perps-borrow-fee-funding.html", t: "Jupiter Perps borrow fee", d: "How the hourly borrow fee accrues and how it varies by asset." },
      { h: "/qa/solana-jupiter-perps-collateral-request-pending.html", t: "Perps deposit request pending", d: "Why a collateral deposit or withdrawal can stay pending." }
    ]
  },
  {
    slug: "solana-jupiter-perps-borrow-fee-funding",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter Perps · Borrow fee",
    question: "How does the Jupiter Perps borrow fee (funding) work, and why is my position losing value while the price is flat?",
    shortQ: "Jupiter Perps charges an hourly borrow fee on the position's notional size, paid to the liquidity pool; even when the price does not move, this fee slowly reduces your collateral and pushes the liquidation price closer, which is why a flat position still loses a little",
    title: "Jupiter Perps Borrow Fee: Why a Flat Position Loses Value | AutoCat",
    desc: "Jupiter Perps charges an hourly borrow fee on position size paid to the LP pool. A flat market still costs money as the fee accrues, slowly reducing collateral and moving liquidation closer.",
    keywords: "jupiter perps borrow fee, jupiter perps funding rate, jupiter perps position losing flat, solana perp borrow fee hourly, jupiter perps hold cost, jupiter perps fee accrues",
    lede: "Perpetual futures usually balance longs and shorts with a funding rate. Jupiter Perps instead works like a borrow from a liquidity pool: the pool takes the other side of your trade, and every open position pays it an hourly borrow fee based on the position's size. The rate is set per asset from pool utilisation and can change over time. Because the fee accrues continuously, a leveraged position costs money even in a perfectly flat market.",
    short: [
      { b: "The fee is on position size.", t: "Borrow fee = hourly rate × notional size × hours held. A 10x position pays on ten times the collateral." },
      { b: "It goes to the pool, not to other traders.", t: "Unlike exchange funding rates, this fee is paid to the liquidity providers whose pool is the counterparty." },
      { b: "Rates move with utilisation.", t: "When one side of the pool is heavily used, the rate for that asset changes. It is shown in the position details and the pool page." }
    ],
    blocks: [
      {
        h: "Where the fee shows up",
        p: [
          "Each position card shows the borrow fee rate, the accrued fee and the updated liquidation price. The fee is deducted from your collateral over time, so your equity shrinks and the price needed to liquidate moves closer. The pools page publishes the current borrow rates and utilisation for SOL, ETH and BTC positions.",
          "The fee is not charged as a separate transaction; it is realised when the position closes, but the position's health and liquidation price account for it continuously."
        ],
        table: {
          head: ["Position", "Notional", "What accrues each hour"],
          rows: [
            ["1 SOL collateral, 2x", "2 SOL", "rate × 2 SOL"],
            ["1 SOL collateral, 10x", "10 SOL", "rate × 10 SOL"],
            ["10 USDC collateral, 5x", "50 USDC", "rate × 50 USDC"],
            ["Flat price, any leverage", "unchanged", "Small steady loss from the borrow fee"]
          ]
        }
      },
      {
        h: "An estimate over a day",
        p: [
          "If the quoted annualised borrow rate for a long SOL position is, say, 10% a year, that is roughly 0.027% a day of notional — on a 10 SOL position about 0.0027 SOL per day. At 10x leverage with 1 SOL collateral that is a meaningful fraction of equity over a week. The UI shows the live rate; the arithmetic is the same."
        ],
        code: {
          lines: [
            "# borrow fee = rate * notional * hours open",
            "annual rate 10%  -> hourly = 10% / 8760 ~ 0.00114% per hour",
            "10 SOL notional  -> ~0.000114 SOL per hour (~0.0027 SOL/day)",
            "",
            "# at 10x leverage, 1 SOL collateral:",
            "# this fee is ~0.27% of collateral per day while price is flat"
          ]
        }
      },
      {
        h: "How traders manage it",
        p: [
          "Short holding periods keep borrow fees small; swing trades of several days should include the fee in the break-even price. Compare the liquidation price now with the entry liquidation price to see how far the fee has pushed it.",
          "If the borrow rate is high for an asset because the pool is skewed, opening a position on the crowded side costs more. Waiting for utilisation to normalise or choosing the less crowded direction can lower the accrual."
        ],
        warn: "A position that is flat in price but close to liquidation is usually being eaten by the borrow fee and fees. Check the liquidation price in the position card, not the entry price."
      }
    ],
    faq: [
      { q: "Does Jupiter Perps have a funding rate?", a: "It uses a borrow fee rather than an exchange-style funding rate. The fee is charged hourly on position size and paid to the liquidity pool that is the counterparty." },
      { q: "Why is my PnL negative when the price hasn't moved?", a: "The hourly borrow fee accrues on the notional size. Even a flat market reduces collateral slowly by that fee." },
      { q: "How is the borrow fee calculated?", a: "Hourly rate for the asset × position size × time open. The rate depends on pool utilisation and is displayed in the position details and pool page." },
      { q: "Can I avoid the borrow fee by using lower leverage?", a: "Lower leverage means smaller notional for the same collateral, so the fee in absolute terms is smaller, and the fee as a share of collateral is also lower." }
    ],
    links: [
      { h: "/qa/solana-jupiter-perps-open-position-fees.html", t: "Jupiter Perps open and close fees", d: "The trading fee on position size charged on entry and exit." },
      { h: "/qa/solana-jupiter-perps-liquidation-price.html", t: "Jupiter Perps liquidation price", d: "How the liquidation price is computed after fees." },
      { h: "/qa/solana-drift-funding-rate-payments.html", t: "Drift funding rate payments", d: "How another Solana perps venue handles funding and borrow costs." }
    ]
  },
  {
    slug: "solana-raydium-swap-slippage-error-fix",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · Swap",
    question: "Why does my Raydium swap fail with a slippage error, and how do I fix it?",
    shortQ: "Raydium rejects a swap when the pool price moves beyond your slippage tolerance before the transaction lands (AmountOutLessThanMin or slippage exceeded); refresh the quote, reduce the trade size on thin pools, and raise slippage only as far as the pool's depth and volatility justify",
    title: "Raydium Swap Slippage Error: Causes and Fixes | AutoCat",
    desc: "A Raydium swap failing on slippage means the price moved past your tolerance before execution. Refresh the quote, check pool depth, and raise slippage only when the pool justifies it.",
    keywords: "raydium slippage error, raydium swap failed slippage, raydium slippage exceeded, amountOutLessThanMin raydium, raydium swap not going through, raydium slippage setting, raydium transaction failed",
    lede: "Raydium is an AMM and the swap transaction states a minimum output amount computed from your slippage tolerance. If the pool price moves so that the swap would deliver less than that minimum, the program rejects the transaction and your fee is not charged (the transaction fails). On a volatile memecoin or a thin pool this happens often — usually because the quote was a few seconds old or the trade is large for the pool.",
    short: [
      { b: "The minimum output is set when you confirm.", t: "Raydium computes the minimum you will accept from the quote and your slippage percentage. A move past it makes the swap revert." },
      { b: "Refresh before signing.", t: "Pool prices change every block. Get a fresh quote, confirm quickly, and don't reuse a transaction built minutes ago." },
      { b: "Check size and pool type.", t: "A large trade in a small pool moves the price itself. CLMM pools also have ranges that can run out of liquidity at the edge." }
    ],
    blocks: [
      {
        h: "Common error messages and causes",
        table: {
          head: ["Message / code", "Cause", "Fix"],
          rows: [
            ["Slippage exceeded / AmountOutLessThanMin", "Price moved past tolerance", "Refresh quote; raise slippage if pool is volatile"],
            ["Price impact warning", "Trade size vs pool depth", "Reduce amount or split"],
            ["Transaction expired / blockhash", "Waited too long to land", "Rebuild with a fresh quote"],
            ["Insufficient liquidity / no route", "Pool too thin or wrong pair", "Check pool exists for that token pair; smaller size"],
            ["CLMM out of range", "Concentrated pool has no liquidity in range", "Use another pool or the aggregator route"]
          ]
        }
      },
      {
        h: "Fixing it in the Raydium interface",
        p: [
          "In Raydium's swap settings there is a slippage tolerance field (gear icon) with a default of around 0.5–1%. For a thin memecoin pool, raise it in small steps from 1% to 2–3% only if the price impact is acceptable. Reducing the trade size lowers both the impact and the chance of a revert. Confirm the transaction in your wallet promptly after the quote appears."
        ],
        code: {
          lines: [
            "# Raydium swap settings",
            "gear icon -> Slippage Tolerance -> 0.5% | 1% | custom",
            "",
            "# what the transaction encodes",
            "otherAmountThreshold = quotedOut * (1 - slippage)",
            "# if the pool would give less than this, the instruction fails"
          ]
        }
      },
      {
        h: "When it is not actually slippage",
        p: [
          "A swap can also fail because a token account is missing for a new token, because the wallet is not on the right network, or because the token has an active freeze authority or transfer fee. Look at the error in the wallet or on the transaction page: a program error code points to the actual instruction, not always slippage.",
          "On Token-2022 tokens with a transfer fee, the received amount is lower than the pool quote; the slippage calculation may need to allow for the fee or the swap may need a compatible route."
        ],
        warn: "Do not set slippage to 10–50% to 'make it work'. On a thin pool that is how a sandwich bot takes the difference."
      }
    ],
    faq: [
      { q: "What slippage should I set on Raydium?", a: "Start at 0.5–1% for major pairs; for volatile memecoins 1–3% may be needed. Raise it only as far as the pool's depth and volatility justify." },
      { q: "Why does Raydium swap fail with AmountOutLessThanMin?", a: "The pool price moved so the swap would deliver less than your slippage-protected minimum output. Refresh the quote and confirm promptly, or adjust slippage/size." },
      { q: "Do I pay a fee when a Raydium swap fails?", a: "A transaction that is rejected before landing usually charges nothing. A transaction that lands and then fails on chain charges its network fee." },
      { q: "Why does a swap keep failing even at higher slippage?", a: "Check the actual error: missing token account, freeze authority, transfer fee token, wrong network, or a pool with no liquidity in range." }
    ],
    links: [
      { h: "/qa/solana-raydium-amm-v4-vs-cpmm-vs-clmm.html", t: "Raydium AMM, CPMM and CLMM", d: "How the three Raydium pool types differ and when one fails." },
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "Raydium CLMM out of range", d: "Why a concentrated liquidity pool may fail to fill a swap at the current range." },
      { h: "/glossary/slippage.html", t: "Slippage glossary", d: "What slippage tolerance means and how it protects a swap." }
    ]
  },

  {
    slug: "solana-raydium-amm-v4-vs-cpmm-vs-clmm",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · Pools",
    question: "Raydium AMM v4, CPMM and CLMM — what is the difference and which pool should I use?",
    shortQ: "Raydium's AMM v4 pools are the original constant-product pools tied to an OpenBook order book, CPMM pools are simpler constant-product pools without the order book (often used for token launches and new pairs), and CLMM pools are concentrated liquidity where you choose a price range — use whichever pool holds the liquidity for your pair",
    title: "Raydium AMM v4 vs CPMM vs CLMM: Which Pool to Use | AutoCat",
    desc: "Raydium has three pool types: AMM v4 (constant product with OpenBook), CPMM (simple constant product, no order book) and CLMM (concentrated ranges). Pick the one where your pair's liquidity sits.",
    keywords: "raydium amm v4 vs cpmm, raydium clmm vs amm, raydium pool types, raydium cpmm pool, raydium concentrated liquidity, raydium v4 liquidity, which raydium pool to use",
    lede: "Raydium grew over several generations. The original AMM v4 pools are constant-product pools that also placed liquidity on an OpenBook order book, giving swaps a familiar AMM price. CPMM pools are a later, simpler constant-product design without the order book, widely used for new token pairs and launches. CLMM pools are concentrated-liquidity pools (like Uniswap v3) where LPs pick a price range and earn fees only inside it. All three trade on Solana and are often routed together by aggregators.",
    short: [
      { b: "AMM v4 = the classic pool.", t: "Constant product (x×y=k) with a linked OpenBook market. Older pairs and long-standing liquidity mostly live here." },
      { b: "CPMM = simple and launch-friendly.", t: "Constant product without an order book; cheaper and simpler to create, commonly used by launchpads and new pairs." },
      { b: "CLMM = concentrated liquidity.", t: "LPs choose a price range; capital is more efficient inside the range and idle outside it. Swaps can run out of liquidity at the range edge." }
    ],
    blocks: [
      {
        h: "Side by side",
        table: {
          head: ["Feature", "AMM v4", "CPMM", "CLMM"],
          rows: [
            ["Pricing curve", "Constant product", "Constant product", "Concentrated ranges"],
            ["OpenBook market", "Yes, required", "No", "No"],
            ["LP position", "Fungible LP tokens", "Fungible LP tokens", "NFT-like position with a range"],
            ["Fee earning", "Share of pool fees", "Share of pool fees", "Only when price is inside your range"],
            ["Best for LPs", "Set and forget", "Set and forget", "Active range management"],
            ["Pool creation", "Needs an OpenBook market", "Simple", "Choose fee tier and range"]
          ]
        }
      },
      {
        h: "Choosing for a swap",
        p: [
          "You rarely need to pick manually: Jupiter and Raydium's own router choose the best route across pool types. If you are trading directly on Raydium, check which pool has the liquidity for your pair (the pool list shows TVL and 24h volume) and use that pool. A new token may only have a CPMM pool; a major pair may be split across v4 and CLMM.",
          "Slippage and price impact behave the same way in each — thin liquidity means large impact. In a CLMM, part of the liquidity can be out of range, so the effective depth can be smaller than the TVL number suggests."
        ]
      },
      {
        h: "Choosing for liquidity provision",
        p: [
          "For passive LPs, AMM v4 and CPMM pools take one position and earn fees from all trades. CLMM earns more per dollar inside the range but stops earning when the price leaves it, and you may end up holding mostly one side of the pair.",
          "Creating a pool: a CPMM pool needs a fee tier and initial deposits; an AMM v4 pool needs an OpenBook market ID first; a CLMM pool needs a fee tier and a starting price range."
        ],
        warn: "High APY on a thin pool is usually paid in a volatile token. Check the pool's TVL, volume and whether the pair includes a token you would be happy to hold if the price drops."
      }
    ],
    faq: [
      { q: "What is the difference between Raydium AMM v4 and CPMM?", a: "AMM v4 is the original constant-product pool with a linked OpenBook order book. CPMM is a simpler constant-product pool without the order book and is commonly used for new pairs." },
      { q: "What is Raydium CLMM?", a: "A concentrated-liquidity pool where LPs choose a price range. Capital earns more fees inside the range and none outside; swaps can fail if the price leaves the available liquidity." },
      { q: "Which Raydium pool should I swap through?", a: "The one with the liquidity for your pair. The router picks the best route across pool types; for a direct swap, check TVL and volume on the pool list." },
      { q: "Do I need an OpenBook market to create a Raydium pool?", a: "For AMM v4 yes. CPMM and CLMM pools do not need an OpenBook market." }
    ],
    links: [
      { h: "/qa/solana-raydium-openbook-market-not-found.html", t: "Raydium invalid market", d: "Why AMM v4 pool creation needs a valid OpenBook market ID first." },
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "CLMM position out of range", d: "What it means when a concentrated position leaves its price range." },
      { h: "/glossary/raydium-cpmm.html", t: "Raydium CPMM glossary", d: "The CPMM pool design and how it differs from v4." }
    ]
  },
  {
    slug: "solana-raydium-clmm-collect-fees-position",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · CLMM",
    question: "How do I collect fees from my Raydium CLMM liquidity position?",
    shortQ: "Each CLMM position is an NFT-like account that accrues fees while the price is in range; open the position in Raydium's portfolio, choose Collect Fees (and Collect & Withdraw if closing), and sign the transaction — fees only accrue when the price is inside your chosen range",
    title: "Raydium CLMM: How to Collect Fees From a Liquidity Position | AutoCat",
    desc: "Raydium CLMM positions accrue fees only while the price is inside your range. Collect fees from the position page or portfolio; closing the position withdraws liquidity and fees together.",
    keywords: "raydium clmm collect fees, raydium clmm position fees, raydium clmm withdraw, raydium concentrated liquidity claim, raydium clmm position nft, raydium clmm out of range fees",
    lede: "In a Raydium CLMM pool, your liquidity is a position with a lower and upper price bound, represented by an NFT-like position account. Trading fees accrue to the position in the two tokens of the pair while the market price is inside its range. When the price is outside the range the position accrues no fees and may be entirely in one token. Collecting fees is a transaction you sign; withdrawing liquidity and collecting fees can be done in one step.",
    short: [
      { b: "Fees accrue only in range.", t: "Trades inside your lower–upper range pay fees to your position. Out of range, the position sits idle and earns nothing until the price returns." },
      { b: "Collect, or collect and withdraw.", t: "Collect Fees sends the accrued fees to your wallet. Close/Withdraw removes the liquidity and collects the fees in one transaction." },
      { b: "The position is transferable.", t: "The position is an NFT-like token owned by your wallet. Keep the wallet safe — whoever holds it can withdraw the position." }
    ],
    blocks: [
      {
        h: "Collecting fees step by step",
        p: [
          "Open Raydium → Portfolio (or Liquidity → Your positions), select the CLMM position and choose Collect Fees. The transaction transfers the accrued fees of both tokens to your wallet's token accounts. To exit, choose Withdraw/Close, which removes the liquidity, collects fees and closes the position."
        ],
        code: {
          lines: [
            "# web flow",
            "Raydium -> Portfolio -> CLMM positions -> select position",
            "Collect Fees           # fees only",
            "Withdraw / Close       # liquidity + fees, position closed",
            "",
            "# check the position range and whether the price is inside it"
          ]
        }
      },
      {
        h: "Why a position shows no fees",
        table: {
          head: ["Situation", "Fees accruing?", "What to do"],
          rows: [
            ["Price inside your range", "Yes", "Collect whenever fees are meaningful"],
            ["Price outside your range", "No", "Wait for price to return, adjust range, or withdraw"],
            ["Just created position", "Small", "Fees build with volume"],
            ["Position closed but not collected", "Claimable", "Withdrawing the closed position collects remaining fees"]
          ]
        }
      },
      {
        h: "Range management tips",
        p: [
          "A wide range earns less per dollar but stays in range longer. A narrow range earns more while the price sits in it and goes idle quickly. If the price leaves your range, you can close and reopen a new position around the current price or wait.",
          "Keep the position's fee collections to times when the network fee is low; collecting is a normal transaction with a 5,000-lamport fee and optional priority fee."
        ],
        note: "A very small position may have accrued fees worth less than the transaction fee. Check the amount before collecting."
      }
    ],
    faq: [
      { q: "How do I collect fees on Raydium CLMM?", a: "Open the position under Portfolio/Liquidity in Raydium, choose Collect Fees and sign the transaction. Withdrawing the position collects fees and liquidity together." },
      { q: "Why is my Raydium CLMM position not earning fees?", a: "Fees only accrue while the market price is inside your chosen range. If the price is outside, the position is idle and holds mostly one token." },
      { q: "Can I lose money providing liquidity on Raydium CLMM?", a: "Yes. Impermanent loss and range effects can leave you with less value than holding, especially if the price moves far in one direction." },
      { q: "Is a Raydium CLMM position an NFT?", a: "It is an NFT-like position account owned by your wallet. Transferring it transfers the liquidity and any uncollected fees." }
    ],
    links: [
      { h: "/qa/solana-raydium-clmm-position-out-of-range.html", t: "CLMM position out of range", d: "What happens to fees and liquidity when the price leaves the range." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How concentrated liquidity positions differ from full-range pools." },
      { h: "/glossary/impermanent-loss.html", t: "Impermanent loss glossary", d: "Why an LP can underperform simply holding the two tokens." }
    ]
  },
  {
    slug: "solana-orca-swap-slippage-failed",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Swap",
    question: "Why does my Orca swap fail with slippage exceeded, and how do I fix it?",
    shortQ: "Orca swaps revert when the Whirlpool price moves past your slippage tolerance before the transaction lands; refresh the quote, reduce size on thin pools, and adjust slippage modestly — Orca is concentrated liquidity, so depth can also depend on the price range",
    title: "Orca Swap Slippage Exceeded: Causes and Fixes | AutoCat",
    desc: "An Orca swap fails on slippage when the Whirlpool price moves past your tolerance before execution. Refresh the quote, reduce size, and check that liquidity covers your price range.",
    keywords: "orca slippage exceeded, orca swap failed slippage, orca whirlpool swap error, orca swap not working, orca slippage setting, solana orca transaction failed",
    lede: "Orca runs on Whirlpools, which are concentrated-liquidity pools. A swap quote is good for the moment it is requested; the transaction includes a minimum output based on your slippage tolerance. If the pool price moves past that floor before the transaction executes, the swap fails. There is also a second reason on Orca: because liquidity is concentrated in ranges, the depth available at the current tick can be much smaller than the pool's total TVL.",
    short: [
      { b: "Slippage floor rejects the swap.", t: "Orca sets a minimum output from your slippage tolerance. If execution would deliver less, the transaction reverts." },
      { b: "Liquidity is range-based.", t: "Concentrated liquidity means the pool only has depth where LPs placed ranges. Near the edge of a range a trade can move price sharply." },
      { b: "Refresh and right-size.", t: "Get a fresh quote and confirm promptly; use smaller trades on thin pools and modest slippage rather than very high settings." }
    ],
    blocks: [
      {
        h: "Diagnosing the failure",
        table: {
          head: ["What you see", "Cause", "Fix"],
          rows: [
            ["Slippage exceeded / output below minimum", "Price moved past tolerance", "Re-quote, confirm quickly, small slippage increase if justified"],
            ["Price impact high", "Size vs range depth", "Reduce size or split into trades"],
            ["Tick array / range error", "Swap crossed into a tick range without liquidity", "Try a smaller size or an aggregator route"],
            ["Transaction expired", "Took too long to land", "Rebuild with a fresh quote"],
            ["Token account missing", "First time holding the token", "Wallet creates it; keep a little SOL for rent"]
          ]
        }
      },
      {
        h: "Fixing it in the Orca interface",
        p: [
          "Orca's swap settings include a slippage tolerance (often 0.5% default, with warnings for higher values). For a volatile or thin token, try 1–2% after checking the price impact shown; for major pairs keep it low. Trade sizes that are large relative to the current range will fail or fill poorly no matter what the slippage is set to.",
          "If Orca keeps failing while a route through Jupiter succeeds, let the aggregator split the trade across pools — that is normal for larger orders."
        ],
        code: {
          lines: [
            "# Orca swap settings",
            "swap panel -> gear -> slippage tolerance",
            "",
            "# remember what the transaction checks:",
            "min output = quoted out * (1 - slippage)",
            "",
            "# if the pool is concentrated and thin in the current range,",
            "# a smaller trade or an aggregator route changes the result"
          ]
        }
      },
      {
        h: "After the swap fails",
        p: [
          "A failed transaction that never landed charges no fee. A transaction that lands and reverts on chain pays its network fee but moves no tokens. Check the signature or the error message in your wallet for the specific instruction error before changing settings.",
          "If the token you are buying is a Token-2022 with a transfer fee, the received amount differs from the quote — the route may need to account for it and the swap can fail."
        ],
        warn: "Raising slippage above 5% on a thin memecoin exposes the trade to sandwiching. Reduce size before raising slippage."
      }
    ],
    faq: [
      { q: "What causes 'slippage exceeded' on Orca?", a: "The pool price moved more than your slippage tolerance between quote and execution. The swap reverted instead of filling at a worse price." },
      { q: "What slippage should I set on Orca?", a: "0.1–0.5% for major pairs; 1–2% for volatile or thinner tokens after checking price impact. Avoid high values on thin pools." },
      { q: "Why does Orca fail when Jupiter succeeds?", a: "Jupiter's router can split the trade across multiple pools and pool types, while a direct Orca swap relies on one Whirlpool's depth in the current price range." },
      { q: "Do failed Orca swaps cost a fee?", a: "If the transaction never landed, no fee. If it landed and reverted on chain, the network fee is charged but no tokens move." }
    ],
    links: [
      { h: "/qa/solana-orca-whirlpool-tick-array-error.html", t: "Orca Whirlpool tick array error", d: "Why a swap can fail when it crosses an empty tick range." },
      { h: "/qa/solana-orca-whirlpool-choose-price-range.html", t: "Choosing an Orca price range", d: "How range width affects fee earning and out-of-range risk." },
      { h: "/glossary/orca-whirlpool.html", t: "Orca Whirlpool glossary", d: "What a Whirlpool is and how its concentrated liquidity works." }
    ]
  },
  {
    slug: "solana-orca-whirlpool-choose-price-range",
    group: "solana",
    date: "2026-12-21",
    tag: "Orca · Ranges",
    question: "How do I choose a price range for an Orca Whirlpool liquidity position?",
    shortQ: "Pick a lower and upper price where you expect the pair to trade: a narrow range earns more fees per dollar but goes idle quickly, a wide range earns less but lasts longer — leave the current price comfortably inside the range and check the pool's fee tier and volume",
    title: "Orca Whirlpool Price Range: How to Choose Narrow or Wide | AutoCat",
    desc: "A narrow Orca range earns more fees per dollar but exits fast; a wide one lasts longer and earns less. Set the range around where you expect the price to stay and keep it inside.",
    keywords: "orca whirlpool price range, orca liquidity range how to choose, orca concentrated liquidity strategy, orca narrow vs wide range, orca lp range risk, orca whirlpool out of range",
    lede: "An Orca Whirlpool position only earns fees while the market price is between your lower and upper bounds. The narrower the range, the more of the pool's liquidity your capital represents and the larger your share of fees — but a narrow range leaves quickly when the price moves. The wider the range, the longer it stays active and the smaller the fee share. Choosing a range is a trade-off between fee rate and how long you expect the pair to trade in that band.",
    short: [
      { b: "Range = the prices you are willing to be an LP in.", t: "Below the lower bound the position becomes 100% of the quote token; above the upper bound it becomes 100% of the base token." },
      { b: "Narrow = more fees, more management.", t: "A tight range around the current price earns a high fee share while in range, but needs rebalancing whenever the price leaves." },
      { b: "Wide = fewer fees, less attention.", t: "A wide range stays active through swings, earns a smaller share, and behaves closer to holding the two tokens." }
    ],
    blocks: [
      {
        h: "What happens at each bound",
        table: {
          head: ["Price position", "Your position holds", "Fees"],
          rows: [
            ["Below lower bound", "100% quote token (e.g. USDC)", "None"],
            ["Inside range", "A mix of both tokens", "Yes — your share of pool fees"],
            ["Above upper bound", "100% base token (e.g. SOL)", "None"]
          ]
        }
      },
      {
        h: "Choosing a range",
        p: [
          "Look at the pair's recent price range on a chart (for example the last 7 to 30 days) and place the bounds around where most of the trading happened. Leave some margin on both sides so small moves do not take the position out of range. On a volatile memecoin, ranges quickly become stale; on a major pair like SOL/USDC, a range of several percent either side can last days.",
          "Orca's interface shows the fee tier (for example 0.05%, 0.30%, 1%) and an estimate of fee income at current volume. Higher fee tiers often suit volatile pairs; lower tiers suit stable pairs with high volume."
        ],
        code: {
          lines: [
            "# before opening a position",
            "1. fee tier: 0.05% / 0.30% / 1.00% (check pool volume)",
            "2. look at the recent high/low on the chart",
            "3. set lower < current price < upper with margin",
            "4. compare estimated APY with the range risk",
            "",
            "# after opening: watch whether the price stays inside"
          ]
        }
      },
      {
        h: "Managing the range",
        p: [
          "When the price leaves your range, you can close the position and open a new one around the new price (rebalancing), or wait for the price to come back. Rebalancing costs fees and realises impermanent loss; sometimes waiting is better.",
          "A position out of range is not lost — the liquidity is still yours and comes back into range if the price returns. You can withdraw at any time."
        ],
        warn: "High advertised APY for a narrow range assumes the price stays inside. If it leaves, the realised return can be far lower — or negative in token terms against simply holding."
      }
    ],
    faq: [
      { q: "How wide should an Orca Whirlpool range be?", a: "Wide enough that normal price swings keep the price inside. For major pairs several percent either side; for volatile tokens much wider or expect to rebalance often." },
      { q: "What happens if the Orca price goes out of range?", a: "The position stops earning fees and is held entirely in one token. The liquidity is not lost; you can wait for the price to return or withdraw and rebalance." },
      { q: "Do narrower Orca ranges earn more?", a: "Yes per dollar while in range, because your capital represents a larger share of active liquidity. The trade-off is needing to manage the position when the price moves." },
      { q: "Which fee tier should I choose on Orca?", a: "Higher fee tiers (0.30%, 1%) usually suit volatile pairs; lower tiers (0.05%) suit high-volume major or stable pairs. Check pool volume and fee APR." }
    ],
    links: [
      { h: "/qa/solana-orca-whirlpool-tick-array-error.html", t: "Orca tick array error", d: "Why swaps crossing into a new tick range can fail." },
      { h: "/qa/solana-orca-whirlpool-harvest-rewards-fail.html", t: "Orca rewards not harvesting", d: "Why a rewards harvest can show nothing or fail." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity glossary", d: "How range-based liquidity amplifies fees and risk." }
    ]
  },
  {
    slug: "solana-raydium-pool-apr-fees-calculation",
    group: "solana",
    date: "2026-12-21",
    tag: "Raydium · LP APR",
    question: "How is a Raydium pool's APR calculated, and why is my LP earning much less?",
    shortQ: "Pool APR is the 24-hour trading fees times the fee rate, annualised and divided by the pool's TVL (plus any reward token emissions) — it drops when volume falls or TVL rises, and for CLMM positions only the fees earned while the price is inside your range count",
    title: "Raydium Pool APR Explained: Why Your LP Earns Less | AutoCat",
    desc: "Raydium pool APR annualises the daily fees (volume × fee tier) against pool TVL, plus rewards. Your own LP earns less if volume fell, TVL rose, or your CLMM range left the price.",
    keywords: "raydium apr calculation, raydium lp fee earning, why is my raydium lp earning less, raydium pool apr explained, raydium clmm fees apr, raydium liquidity provider fees",
    lede: "The APR shown on a Raydium pool is an estimate: the fees the pool collected over the last day at its fee tier, multiplied out to a year and divided by the pool's total value locked, sometimes plus emissions paid in a reward token. It is not a promise and it is not your personal return. When volume falls, when new deposits raise TVL, or when a CLMM position leaves its range, the realised fee income drops below the headline number.",
    short: [
      { b: "APR = fees ÷ TVL, annualised.", t: "Daily volume × fee rate ÷ pool TVL × 365 gives the fee APR. Rewards add a second component priced at the reward token's current value." },
      { b: "Your share is your share of the pool.", t: "In an AMM or CPMM pool your share is your LP tokens over total LP supply. In a CLMM, your share only exists inside your range." },
      { b: "The headline changes constantly.", t: "Volume and TVL move hourly. An APR shown when you entered can be half a day later; check actual collected fees rather than relying on the number." }
    ],
    blocks: [
      {
        h: "The arithmetic",
        p: [
          "Take a pool with $1,000,000 daily volume, a 0.25% fee tier and $5,000,000 TVL. Daily fees are $2,500, which is 0.05% of TVL a day, or about 18.25% a year. If the pool also pays rewards whose daily value is $500, add their annualised value the same way. Your personal earning is proportional to your liquidity share (and, for CLMM, to the liquidity in your range while the price is inside it)."
        ],
        code: {
          lines: [
            "# fee APR estimate",
            "dailyFees = dailyVolume * feeRate",
            "feeApr = (dailyFees * 365) / tvl * 100",
            "",
            "# example",
            "1,000,000 * 0.0025 = 2,500 per day",
            "(2,500 * 365) / 5,000,000 = 18.25%",
            "",
            "# plus reward APR = reward value per day * 365 / tvl"
          ]
        }
      },
      {
        h: "Why your realised return is lower",
        table: {
          head: ["Reason", "What changed", "How to see it"],
          rows: [
            ["Volume dropped", "Fewer trades → fewer fees", "Pool 24h volume on Raydium"],
            ["TVL grew", "Your share of each fee got smaller", "Pool liquidity chart"],
            ["CLMM out of range", "Earns only when price is inside range", "Position status and range"],
            ["Reward token fell", "Rewards worth less in dollars", "Reward token price and claim history"],
            ["Impermanent loss", "Token ratio shifted; portfolio underperforms holding", "Compare LP value vs initial holdings"]
          ]
        }
      },
      {
        h: "Checking what you actually earned",
        p: [
          "Instead of trusting the APR, look at the fees you have collected and the value of your position over a week or two. In CLMM, collect fees and compare with the value the same tokens would have had if you had simply held them. If the pool's fee tier is high but volume is low, the fees can be tiny despite a flashy APR from reward emissions.",
          "For very small pools, the APR can be inflated by a single big trade in the last 24 hours — check volume over several days."
        ],
        warn: "An APR paid mostly in a new reward token with little liquidity is not worth its headline value. Price the reward token before counting it."
      }
    ],
    faq: [
      { q: "How is Raydium's pool APR calculated?", a: "Daily trading fees (24h volume × fee rate) annualised and divided by the pool's TVL, plus any reward emissions valued at current prices." },
      { q: "Why is my Raydium LP earning less than the shown APR?", a: "Volume may have dropped, TVL risen, the reward token fallen, or your CLMM range left the current price. The headline is an estimate, not a fixed yield." },
      { q: "Is Raydium CLMM fee APR the same as the pool APR?", a: "No. A CLMM position earns only from trades inside its range; the pool APR averages across all active ranges." },
      { q: "What is impermanent loss on Raydium?", a: "The difference between the value of your LP position and the value of simply holding the tokens. A large price move in one direction increases it." }
    ],
    links: [
      { h: "/qa/solana-raydium-clmm-collect-fees-position.html", t: "Collect Raydium CLMM fees", d: "How fees accrue to a CLMM position and how to collect them." },
      { h: "/qa/solana-raydium-amm-v4-vs-cpmm-vs-clmm.html", t: "Raydium pool types", d: "How AMM v4, CPMM and CLMM pools differ for LPs." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked glossary", d: "What TVL measures and why a rising TVL dilutes APR." }
    ]
  },

  {
    slug: "solana-meteora-dlmm-dynamic-fee-explained",
    group: "solana",
    date: "2026-12-21",
    tag: "Meteora · DLMM",
    question: "How does Meteora DLMM's dynamic fee work, and why does my LP fee income change so much?",
    shortQ: "Meteora DLMM pools charge a base fee plus a variable (dynamic) fee that rises when the pool price is volatile and falls when it is calm — so your LP fee income swings with trading volatility, and most of the fee goes to LPs whose liquidity sits in the active bins",
    title: "Meteora DLMM Dynamic Fee Explained (Base + Variable Fee) | AutoCat",
    desc: "Meteora DLMM charges a base fee plus a variable fee that grows with price volatility. LP fee income changes with volatility and how close your liquidity is to the active bin.",
    keywords: "meteora dlmm fee, meteora dynamic fee, dlmm base fee variable fee, meteora lp fee earning, meteora dlmm bin liquidity, meteora dlmm fees explained, meteora dlmm swap fee",
    lede: "Meteora's DLMM (Dynamic Liquidity Market Maker) divides the price range into discrete bins. Liquidity is placed in bins, and a swap moves the price from bin to bin. The fee on each swap has a base component set by the pool creator plus a variable component that the program adjusts based on recent price volatility. When the price jumps between bins a lot, the variable fee rises; when the market is quiet it settles toward the base fee.",
    short: [
      { b: "Base fee plus variable fee.", t: "The pool has a fixed base fee and a variable fee that scales with how much the price moved recently. Total fee can be several times the base during volatility." },
      { b: "Fees go to active bins.", t: "Traders crossing bins pay fees to the liquidity in the bins they cross. LPs whose liquidity is near the current price earn more; distant bins earn little." },
      { b: "Volatility cuts both ways.", t: "High volatility raises the fee rate but also moves the price out of your bins, leaving you with one token and fewer fees." }
    ],
    blocks: [
      {
        h: "Where the fee comes from",
        table: {
          head: ["Component", "Set by", "Behaviour"],
          rows: [
            ["Base fee", "Pool creator at creation (bps)", "Fixed floor on every swap"],
            ["Variable fee", "Program (volatility-adjusted)", "Rises when recent price moves are large"],
            ["Protocol fee", "Program share", "A share of the fee to the protocol"],
            ["Your LP share", "Liquidity in the bins crossed", "Proportional to active liquidity"]
          ]
        }
      },
      {
        h: "Why your income changes",
        p: [
          "If the price stays in a narrow set of bins, swaps keep crossing your bins and you earn the current fee rate. If the price moves away, your bins sit idle. High volatility periods can show big fee rates and big fee income for LPs positioned where the action is — and sharp losses in token terms for those left behind on the wrong side.",
          "Compare the pool's fee rate now with its 24h volume and your position's range. A high fee rate on low volume produces little; a moderate fee rate on high volume in your bins produces more."
        ],
        code: {
          lines: [
            "# check a Meteora DLMM pool",
            "pool page -> fee rate (base + current variable)",
            "-> 24h volume, TVL, fee/TVL ratio",
            "",
            "# your position",
            "-> active bin vs your bin range",
            "-> unclaimed fees"
          ]
        }
      },
      {
        h: "Positioning in bins",
        p: [
          "Bins close to the current price are where most swaps happen; deeper bins act like a limit order that converts one token into the other. A narrow range around the active bin maximises fee density while in range; a wider range spreads liquidity thinner but lasts longer. Meteora lets you pick strategies (Spot, Curve, Bid-Ask) that shape how liquidity is distributed across your bins.",
          "Withdraw or claim fees when the network is quiet to keep transaction costs small; many LPs claim weekly or when the amount is meaningful."
        ],
        warn: "IL on a fast-moving memecoin in DLMM can be large: the position may end up fully in the falling token while the fees collected are small. Check the fee/TVL ratio, not only the fee rate."
      }
    ],
    faq: [
      { q: "What is the dynamic fee on Meteora DLMM?", a: "A variable fee the program adjusts based on recent price volatility, added to the pool's base fee. It rises during volatile periods and falls when the price is calm." },
      { q: "Why is my Meteora DLMM fee income lower than the pool fee rate suggests?", a: "Fees go only to liquidity in the bins swaps actually cross. If the price moved away from your bins, or volume fell, your income drops." },
      { q: "What are bins in Meteora DLMM?", a: "Discrete price levels that hold liquidity. Swaps move the price through bins and pay fees to the liquidity in the bins they cross." },
      { q: "Which Meteora DLMM strategy should I use?", a: "Spot spreads liquidity evenly across your range, Curve concentrates it near the current price, Bid-Ask shapes it like a ladder of limit orders. The right one depends on how much management you want." }
    ],
    links: [
      { h: "/qa/solana-meteora-dlmm-bin-out-of-range.html", t: "Meteora DLMM bin out of range", d: "What happens when the price leaves your bins and why adding liquidity can fail." },
      { h: "/qa/solana-meteora-dlmm-swap-slippage-exceeded.html", t: "Meteora DLMM slippage exceeded", d: "Why a swap through DLMM bins can fail on slippage." },
      { h: "/glossary/meteora-dlmm.html", t: "Meteora DLMM glossary", d: "What DLMM is and how bin-based liquidity works." }
    ]
  },
  {
    slug: "solana-pumpfun-create-token-cost-fees",
    group: "solana",
    date: "2026-12-21",
    tag: "pump.fun · Launch",
    question: "How much does it cost to create a token on pump.fun, and what fees will I pay?",
    shortQ: "Creating a coin on pump.fun is free of any platform creation fee at the time of writing — you pay only Solana network fees and the account rent for the new mint — while every buy and sell on the bonding curve carries a trading fee of about 1%",
    title: "pump.fun Token Creation Cost and Trading Fees Explained | AutoCat",
    desc: "Launching a token on pump.fun has no platform creation fee; you pay Solana network fees and account rent. Trading on the bonding curve costs about 1% per buy or sell.",
    keywords: "pump.fun create token cost, pump.fun launch fee, how much to create pump.fun token, pumpfun trading fee, pump.fun fee percent, pump.fun create coin free, pumpfun launch cost sol",
    lede: "pump.fun is a Solana launchpad with a bonding curve. Launching a coin means filling in a name, ticker, image and socials and signing a transaction that creates the mint and the curve. The platform does not charge a creation fee at the time of writing; the cost is the Solana network fee plus the rent-exempt deposit for the accounts created. The platform earns from the trading fee charged on every buy and sell.",
    short: [
      { b: "No creation fee (at the time of writing).", t: "Launching a coin on pump.fun's own site does not charge a platform fee. You pay a network fee and the rent for the mint and curve accounts." },
      { b: "Trading fee is about 1%.", t: "Every buy and sell on the bonding curve pays a fee of roughly 1% of the trade, shared between the protocol, the creator and — after graduation — liquidity providers." },
      { b: "Starting market cap is fixed.", t: "A pump.fun coin starts from the same virtual curve and supply regardless of what you put in; the first buy is what sets the initial price." }
    ],
    blocks: [
      {
        h: "What you pay to launch",
        table: {
          head: ["Cost", "Approximate amount", "Paid to"],
          rows: [
            ["Platform creation fee", "0 (at the time of writing)", "—"],
            ["Network fee", "0.000005 SOL + priority fee per transaction", "Validators"],
            ["Mint and account rent", "A small fraction of a SOL, refundable on close", "Solana rent"],
            ["Optional initial buy", "Your choice", "The bonding curve"],
            ["Trading fee", "About 1% per buy/sell", "Protocol, creator, LPs"]
          ]
        }
      },
      {
        h: "How the launch works",
        p: [
          "Fill in the coin's name, ticker, description, image and social links, then sign the creation transaction. The coin appears immediately on the curve and can be bought and sold. You can optionally make the first buy yourself; without it the price sits at the curve's starting level until someone trades.",
          "The creator address is the wallet that signed the creation; that is the wallet that later receives any creator fee share."
        ],
        code: {
          lines: [
            "# launch flow",
            "pump.fun -> Create coin -> name, ticker, image, description, socials",
            "-> optional initial buy -> sign transaction",
            "",
            "# after launch: coin page shows curve progress, market cap, holders",
            "# creator fee dashboard is tied to the creating wallet"
          ]
        }
      },
      {
        h: "Watch for third-party launch tools",
        p: [
          "Many bots and 'no-code' sites let you launch through pump.fun and add a fee of their own, sometimes 0.02–0.1 SOL or more. Check what the tool charges before signing — the pump.fun fee itself is only in the trade.",
          "Anyone can create a coin with the same name and ticker as yours. The mint address is the identity; share the mint from your own launch page, not a screenshot of the name."
        ],
        warn: "Never share your creator wallet's seed phrase with a 'launch service'. It only needs the public wallet to send from or a transaction to sign by you."
      }
    ],
    faq: [
      { q: "How much does it cost to create a token on pump.fun?", a: "There is no platform creation fee at the time of writing. You pay Solana network fees and the small rent-exempt deposit for the accounts created." },
      { q: "What is the pump.fun trading fee?", a: "About 1% of each buy or sell on the bonding curve, split between the protocol, the creator and other parties depending on the stage of the coin." },
      { q: "Do I need SOL to launch on pump.fun?", a: "Yes, a small amount for network fees and account rent (and any initial buy you choose to make)." },
      { q: "Does the creator earn fees on pump.fun?", a: "The creator address receives a share of the trading fee. It is tied to the wallet that signed the creation; check the creator dashboard with that wallet." }
    ],
    links: [
      { h: "/qa/solana-pumpfun-creator-fee-not-showing.html", t: "pump.fun creator fee not showing", d: "Why a creator fee is credited to the creating wallet only." },
      { h: "/qa/solana-pumpfun-king-of-the-hill-threshold.html", t: "King of the Hill and graduation", d: "How the curve fills and when a pump.fun coin migrates." },
      { h: "/qa/solana-pumpfun-buy-sell-fee-percent.html", t: "pump.fun buy and sell fees", d: "What the trading fee includes on the curve and after graduation." }
    ]
  },
  {
    slug: "solana-pumpfun-buy-sell-fee-percent",
    group: "solana",
    date: "2026-12-21",
    tag: "pump.fun · Fees",
    question: "What fee does pump.fun take on every buy and sell, and who gets it?",
    shortQ: "pump.fun charges about 1% of each trade on the bonding curve, split between the protocol and the coin creator, and a similar trading fee on PumpSwap pools after graduation where liquidity providers also earn — the fee is taken from the trade either way, so round-trip costs about 2% plus price impact",
    title: "pump.fun Buy and Sell Fee: Percent, Split and Round Trip | AutoCat",
    desc: "pump.fun takes about 1% per trade on the bonding curve, split between protocol and creator, and a trading fee on PumpSwap after graduation. A round trip costs about 2% plus price impact.",
    keywords: "pumpfun fee percent, pump.fun buy fee, pump.fun sell fee, pumpfun trading fee split, pumpfun creator fee share, pump.fun fees after migration, pumpfun round trip cost",
    lede: "Every pump.fun trade pays a fee taken from the SOL or tokens involved. On the bonding curve the fee is roughly 1% of the trade and is divided between the pump.fun protocol and the coin's creator. After a coin graduates to a PumpSwap AMM pool, trades pay the AMM trading fee, which is shared between the protocol and liquidity providers. On top of the fee there is the price impact of moving the bonding curve or pool.",
    short: [
      { b: "About 1% per buy and sell.", t: "The trading fee is applied to the trade amount on the bonding curve. Buying and then selling a 1 SOL position costs roughly 2% in fees plus price movement." },
      { b: "Split between protocol and creator.", t: "A share of the fee goes to pump.fun and a share to the coin's creator address set at launch." },
      { b: "After graduation the fee goes to the pool.", t: "On PumpSwap, the trading fee goes to the protocol and liquidity providers; the creator may still earn a share depending on the pool setup." }
    ],
    blocks: [
      {
        h: "Fee split by stage",
        table: {
          head: ["Stage", "Trade fee", "Who receives it"],
          rows: [
            ["Bonding curve", "~1%", "Protocol + coin creator"],
            ["PumpSwap after graduation", "AMM fee (varies by pool)", "Protocol + liquidity providers (+ creator share)"],
            ["Buy to sell round trip", "~2% in fees", "Both legs pay the fee"],
            ["Additional", "Price impact + network fee", "Pool reserves and validators"]
          ]
        }
      },
      {
        h: "What a round trip costs",
        p: [
          "Buy 1 SOL of a coin on the curve and immediately sell it: you pay the fee on the buy, the fee on the sell, the price impact of both, and the network fee. On a thin curve that total is often several percent — before the price has moved in your favour.",
          "On graduated coins the pool's fee tier and liquidity depth decide the cost. A larger pool means less price impact for the same size."
        ],
        code: {
          lines: [
            "# rough round-trip cost",
            "buy fee   1 SOL * 1%   = 0.01 SOL",
            "sell fee  ~1 SOL * 1%  = ~0.01 SOL",
            "price impact on the curve (both legs)",
            "network fees + priority fees",
            "",
            "# a coin must rise by about this much just to break even"
          ]
        }
      },
      {
        h: "Fee changes and creator fees",
        p: [
          "pump.fun has adjusted its fee split over time, including adding creator fees and changing protocol shares. The live fee is shown on the coin page and the pump.fun documentation; the trading screen previews the amount you receive after fees.",
          "A creator's fee share accrues to the creator address written at launch. If a coin was created by a different wallet than the one you are checking, the creator fee goes to that wallet."
        ],
        warn: "Fees are charged on both legs of a trade. Memecoin gains that look like a few percent on a chart can be wiped out by fees and impact on a quick round trip."
      }
    ],
    faq: [
      { q: "What is the pump.fun trading fee?", a: "About 1% of each buy or sell on the bonding curve, split between the pump.fun protocol and the coin creator. After graduation, the PumpSwap pool's trading fee applies." },
      { q: "How much does it cost to buy and sell in a round trip?", a: "About 2% in trading fees (fee on both legs) plus price impact and network fees. The coin has to rise by that much to break even." },
      { q: "Do creators earn pump.fun fees?", a: "Yes. A share of the trading fee is credited to the creator address chosen when the coin was created." },
      { q: "Do fees change after a coin migrates to PumpSwap?", a: "Yes. After graduation the trade goes through a PumpSwap AMM pool with its own fee tier shared with liquidity providers, rather than the bonding curve fee." }
    ],
    links: [
      { h: "/qa/solana-pumpfun-create-token-cost-fees.html", t: "pump.fun token creation cost", d: "What it costs to launch a coin and the fees involved." },
      { h: "/qa/solana-pumpswap-migration-after-pumpfun.html", t: "PumpSwap migration", d: "What happens to a coin and its fees after the curve fills." },
      { h: "/qa/solana-pumpfun-creator-fee-not-showing.html", t: "Creator fee not showing", d: "Which wallet a creator fee is paid to and why it can show zero." }
    ]
  },
  {
    slug: "solana-pumpswap-migration-after-pumpfun",
    group: "solana",
    date: "2026-12-21",
    tag: "pump.fun · PumpSwap",
    question: "What is PumpSwap, and what happens to a pump.fun coin after it graduates?",
    shortQ: "When a pump.fun bonding curve fills (about 85 SOL of real reserves), the remaining SOL and tokens are moved into a PumpSwap AMM pool instead of Raydium — the token stays in your wallet, its price continues across the migration, and trading then pays the pool's fee and price impact",
    title: "PumpSwap Migration: What Happens After a pump.fun Coin Graduates | AutoCat",
    desc: "When a pump.fun curve fills, liquidity moves to a PumpSwap AMM pool. Your tokens stay put, the price continues from the last curve price, and trading pays pool fees and price impact.",
    keywords: "pumpswap migration, pump.fun graduation pumpswap, pumpfun migrated to pumpswap, pumpswap amm, pump.fun coin graduated, pumpswap pool fee, pumpfun migration what happens",
    lede: "pump.fun launches coins on a bonding curve. When the curve reaches its full point — around 85 SOL of real reserves, with 30 SOL virtual seed, at which the coin holds roughly 115 SOL total — the coin graduates. pump.fun moved the post-graduation market to its own AMM, PumpSwap, replacing the older Raydium migration. The tokens you hold do not move; what changes is the venue that prices them and the fee that applies.",
    short: [
      { b: "Your tokens stay in your wallet.", t: "Graduation is a market move, not a token claim. The same mint remains in the same token account." },
      { b: "The price carries over.", t: "The remaining SOL and tokens become the initial PumpSwap pool so the price continues from the last curve trade instead of jumping." },
      { b: "Trading then uses the AMM.", t: "Swaps after graduation go through the PumpSwap pool with its fee tier and price impact instead of the bonding curve." }
    ],
    blocks: [
      {
        h: "Curve to pool",
        table: {
          head: ["Phase", "Pricing", "Fee", "Where you trade"],
          rows: [
            ["Bonding curve", "Virtual constant-product curve", "~1% pump.fun fee", "pump.fun coin page or bots"],
            ["At graduation", "Remaining SOL + tokens seed the pool", "Migration is a program step", "Automatic"],
            ["PumpSwap AMM", "Constant-product pool reserves", "Pool fee shared with LPs", "PumpSwap or aggregators"]
          ]
        }
      },
      {
        h: "What the numbers look like",
        p: [
          "A pump.fun coin starts with a virtual reserve seeded on its curve and roughly 793 million tokens on the real side. As buyers push the real SOL reserve up, the curve approaches the graduation point at about 85 SOL of real reserves (115 SOL including the virtual seed). At that point the program seeds the PumpSwap pool with the remaining SOL and tokens, keeping the price continuous.",
          "Earlier guides mention Raydium because that was the destination before PumpSwap launched. The threshold mechanics did not change; the venue did."
        ],
        code: {
          lines: [
            "# graduation point (as of the PumpSwap era)",
            "real SOL reserve       ~85 SOL",
            "virtual seed           ~30 SOL",
            "total at graduation    ~115 SOL",
            "pool seeded with       remaining SOL + ~206.9M tokens",
            "",
            "# after migration, look up the pool on PumpSwap / DexScreener by mint"
          ]
        }
      },
      {
        h: "After the migration",
        p: [
          "Wallets and DEX aggregators route trades through the PumpSwap pool. If you want to sell a graduated coin, use its mint address on a DEX or aggregator — the pool exists there even if the pump.fun coin page changes to a 'graduated' view.",
          "Liquidity providers can add to the PumpSwap pool and earn the trading fee. Check the pool's liquidity depth before trading large amounts; a fresh pool can still be thin."
        ],
        note: "A graduated coin is not automatically safer. Check the top holders, the LP and the token authorities the same way as any Solana token."
      }
    ],
    faq: [
      { q: "What happens to my pump.fun tokens when the coin graduates?", a: "Nothing happens to your tokens. They stay in your wallet; the market moves from the bonding curve to a PumpSwap AMM pool and the price continues from the last curve price." },
      { q: "Does pump.fun migrate to Raydium or PumpSwap?", a: "The current graduation venue is PumpSwap, pump.fun's own AMM. Older documentation and guides mention Raydium, which was used before PumpSwap existed." },
      { q: "How do I sell a graduated pump.fun coin?", a: "Search the token's mint on PumpSwap, a DEX aggregator or a chart. The PumpSwap pool holds the liquidity after graduation." },
      { q: "What is the graduation threshold on pump.fun?", a: "About 85 SOL of real SOL reserves on the curve, or roughly 115 SOL including the 30 SOL virtual seed. At that point the coin migrates." }
    ],
    links: [
      { h: "/qa/solana-pumpfun-king-of-the-hill-threshold.html", t: "King of the Hill and graduation", d: "How the bonding curve fills and the graduation threshold." },
      { h: "/qa/solana-pumpfun-buy-sell-fee-percent.html", t: "pump.fun trading fees", d: "The fee on the curve and the pool fee after graduation." },
      { h: "/qa/pumpfun-bonding-curve-migration-paused.html", t: "Bonding curve migration paused", d: "Why a migration can be delayed or stuck at the graduation point." }
    ]
  },
  {
    slug: "solana-moonshot-create-token-cost",
    group: "solana",
    date: "2026-12-21",
    tag: "Moonshot · Launch",
    question: "How much does it cost to launch a token on Moonshot, and what happens after it graduates?",
    shortQ: "Creating a token on Moonshot has no platform creation fee at the time of writing — you pay Solana network fees and a small account rent — while every trade on the bonding curve carries a trading fee, and a graduated coin migrates to a Raydium pool",
    title: "Moonshot Token Launch Cost and Fees: What to Expect | AutoCat",
    desc: "Launching on Moonshot costs network fees and small rent, with no platform creation fee at the time of writing. Trading on the curve pays a fee, and graduated coins move to Raydium.",
    keywords: "moonshot create token cost, moonshot launch fee, how much to create moonshot token, moonshot trading fee, moonshot migration raydium, moonshot bonding curve fee, moonshot coin launch",
    lede: "Moonshot is a Solana token launchpad with a bonding curve. Launching a coin means uploading the details and signing a transaction that creates the mint and the curve. At the time of writing Moonshot does not charge a platform fee to create a coin; the cost is the Solana network fee and the small rent-exempt deposit for the accounts. Moonshot earns from the fee on each trade, and once the curve fills the coin migrates to a Raydium pool.",
    short: [
      { b: "Creation is free of platform fees.", t: "You pay the Solana network fee and account rent, plus any initial buy you choose. No separate launch fee is charged by Moonshot itself at the time of writing." },
      { b: "Trading carries a fee.", t: "Each buy and sell on the Moonshot curve pays a trading fee of about 1% of the trade; the app previews the amount you receive." },
      { b: "Graduation moves the market to Raydium.", t: "When the curve reaches its threshold the liquidity moves to a Raydium pool and the token trades there with Raydium pool fees." }
    ],
    blocks: [
      {
        h: "Costs at launch",
        table: {
          head: ["Cost", "Approximate", "Note"],
          rows: [
            ["Moonshot creation fee", "0 (at the time of writing)", "Check the launch screen for any change"],
            ["Network fee", "0.000005 SOL + priority fee", "Per transaction"],
            ["Mint / account rent", "Small fraction of SOL", "Refundable when accounts close"],
            ["Initial buy", "Optional, your choice", "Sets your position from the start"],
            ["Trading fee", "~1% per trade", "On the curve; Raydium fee after migration"]
          ]
        }
      },
      {
        h: "Launching and what follows",
        p: [
          "Fill in name, ticker, image and links, optionally make an initial buy, then sign. The coin trades on the curve right away. As buyers add SOL, the curve advances toward the migration threshold; at that point the remaining liquidity and supply move to a Raydium pool and the token becomes a normal Raydium-traded SPL token.",
          "Some third-party launch bots add their own fee to launch through Moonshot. Check the SOL amount the transaction asks for before signing."
        ],
        code: {
          lines: [
            "# launch flow",
            "Moonshot -> Create coin -> details -> optional initial buy -> sign",
            "",
            "# after launch",
            "curve progress bar -> migration to a Raydium pool",
            "sell after migration by mint address on a DEX or aggregator"
          ]
        }
      },
      {
        h: "Before you launch",
        p: [
          "Decide how much supply you want to hold at launch and whether an initial buy is worth the price impact. Remember the trading fee on every sell, and that the token's value depends on buyers on the curve.",
          "If you plan to lock liquidity or revoke authorities after migration, check how that works for a Moonshot-migrated Raydium pool — the LP position is created by the migration, and its handling varies by platform."
        ],
        warn: "Anyone can copy your token's name and ticker. Share the mint address from your own launch page as the identity, and don't buy a lookalike."
      }
    ],
    faq: [
      { q: "How much does it cost to create a Moonshot token?", a: "At the time of writing there is no platform creation fee. You pay the Solana network fee and a small account rent, plus an optional initial buy." },
      { q: "What is the Moonshot trading fee?", a: "About 1% of each buy or sell on the bonding curve. After migration to Raydium, the Raydium pool's fee applies." },
      { q: "What happens when a Moonshot coin graduates?", a: "The remaining liquidity and supply move to a Raydium pool. The coin keeps the same mint and your tokens stay in your wallet; the market is now on Raydium." },
      { q: "Why does my token show no price after migration?", a: "Traders and wallets need the mint's new pool. Open the mint on a DEX or chart; the Raydium pool is the market now." }
    ],
    links: [
      { h: "/qa/solana-moonshot-token-migrated-raydium-sell.html", t: "Moonshot token migrated to Raydium", d: "Where a migrated token went and how to sell it." },
      { h: "/qa/solana-pumpfun-create-token-cost-fees.html", t: "pump.fun launch cost", d: "The comparable launch costs and fees on pump.fun." },
      { h: "/glossary/bonding-curve.html", t: "Bonding curve glossary", d: "What a bonding curve is and how launchpad pricing uses it." }
    ]
  },

  {
    slug: "solana-dex-add-liquidity-initial-price",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquidity",
    question: "How do I add liquidity to a Solana DEX pool and set the starting price for my token?",
    shortQ: "The first liquidity deposit sets the price: in a constant-product pool the ratio of the amounts you deposit is the price, so depositing 10 SOL against 1,000,000 tokens prices the token at 0.00001 SOL — a wrong ratio is instantly arbitraged by bots",
    title: "Add Liquidity to a Solana DEX: Set the Initial Price Correctly | AutoCat",
    desc: "The first deposit into a new Solana pool sets the price by the token-to-SOL ratio. Miscalculate it and arbitrage bots buy your tokens instantly. Check the ratio before signing.",
    keywords: "solana add liquidity initial price, raydium set token price liquidity, how to set token price solana, dex pool ratio price, raydium cpmm initial liquidity, orca create pool price, add liquidity solana dex",
    lede: "On an AMM, the pool price is simply the ratio of the two reserves. When you open the first position in a new pool you deposit some base token (your coin) and some quote token (SOL or USDC). That ratio becomes the market price. Every later trade follows the pool formula from that starting point. This is the step where new token launches most often lose everything: a decimal error or a wrong ratio means bots immediately buy the underpriced side.",
    short: [
      { b: "Ratio = price.", t: "Deposit 1 SOL with 1,000,000 tokens and the pool prices 1 token at 0.000001 SOL. Any ratio you deposit becomes the trading price." },
      { b: "The pool must hold both sides.", t: "You cannot add only your token. The quote side (SOL or USDC) is the real value behind the price; without it a coin has no market." },
      { b: "Bots watch new pools in seconds.", t: "If the initial price is below what the market will pay, an arbitrageur buys the cheap side and leaves you with the wrong token mix." }
    ],
    blocks: [
      {
        h: "Working out the ratio",
        p: [
          "Decide the price you want per whole token in quote units, then choose how much quote to deposit. Tokens to deposit = quote amount ÷ desired price per token. Remember token amounts are in whole tokens (apply decimals when entering raw units) and composition fees apply if the pool already holds liquidity.",
          "For example, to launch at a fully diluted value of 100 SOL with a 1 billion token supply, the price is 0.0000001 SOL per token. Depositing 10 SOL means depositing 100,000,000 tokens to keep that price."
        ],
        code: {
          lines: [
            "# price per whole token = quote deposited / tokens deposited",
            "10 SOL / 100,000,000 tokens = 0.0000001 SOL per token",
            "",
            "# implied FDV = price * total supply",
            "0.0000001 * 1,000,000,000 = 100 SOL",
            "",
            "# raw units = whole tokens * 10^decimals",
            "# 100,000,000 tokens at 9 decimals = 100000000000000000"
          ]
        }
      },
      {
        h: "On the DEX interfaces",
        p: [
          "Raydium: Liquidity → Create Pool, choose the pool type (CPMM is common for new tokens), select the pair, set the fee tier, enter one side and the interface computes the other from the ratio you want; the first deposit sets the price. Orca: Create a Whirlpool (concentrated) and set the initial price and range. Meteora DLMM: create a pool with an initial price and bins.",
          "The wallet will ask you to approve the token and SOL amounts and to sign the pool creation. Creating a pool costs network fees and the rent of the pool accounts, plus a small protocol fee on some pool types."
        ],
        table: {
          head: ["Pool type", "First deposit sets", "Note"],
          rows: [
            ["Raydium CPMM", "Price by deposit ratio", "Simple; no OpenBook market needed"],
            ["Raydium AMM v4", "Price by deposit ratio", "Needs an OpenBook market first"],
            ["Orca Whirlpool", "Initial price you enter + range", "Concentrated liquidity"],
            ["Meteora DLMM", "Initial price + bin step", "Bin-based liquidity"]
          ]
        }
      },
      {
        h: "Avoiding the classic mistakes",
        p: [
          "Double-check the number of zeros in the token amount. A deposit with ten times too many tokens prices the coin ten times lower and bots buy it down to your quote side. Compare your intended FDV with similar launches and sanity-check the pool page after creation.",
          "Add enough quote liquidity that normal trades do not move the price wildly. A pool with 1 SOL has enormous price impact. Lock or burn the LP tokens afterwards if you want to show the liquidity cannot be pulled — and remember LP lock alone does not protect against a bad price."
        ],
        warn: "Creating a pool and then adding price to the chart via a paid DexScreener update does not change the price. Only the pool ratio does."
      }
    ],
    faq: [
      { q: "How is the initial price of a new Solana token set?", a: "By the ratio of the first liquidity deposit. The quote amount divided by the token amount becomes the price per token in the pool." },
      { q: "What happens if I set the initial price wrong?", a: "Arbitrage bots trade against the mispriced pool, buying the cheap side and leaving you holding the other. The price corrects to the market within seconds." },
      { q: "Can I add liquidity to a pool without SOL or USDC?", a: "No. A pool needs both sides. The quote side is the value that backs the price." },
      { q: "How much liquidity should I add?", a: "Enough that ordinary trades do not cause huge price impact — the larger the quote reserve, the deeper the pool. Check price impact for a typical trade size after creating it." }
    ],
    links: [
      { h: "/qa/solana-raydium-cpmm-pool-create-fee.html", t: "Raydium CPMM pool creation fee", d: "What creating a CPMM pool costs and why creation can fail." },
      { h: "/qa/solana-liquidity-locked-burn-check.html", t: "Locked or burned LP check", d: "What burning LP tokens proves and what it does not." },
      { h: "/glossary/liquidity-pool.html", t: "Liquidity pool glossary", d: "What a liquidity pool is and how its reserves set the price." }
    ]
  },
  {
    slug: "solana-liquidity-locked-burn-check",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Rug check",
    question: "Does locked or burned liquidity prove a Solana token is safe from a rug pull?",
    shortQ: "Burned or locked LP tokens mean the pool's liquidity cannot be withdrawn by the creator, but they do not stop a dev from selling their own token holdings, using a mint or freeze authority, or a top holder dumping — check holders, authorities and supply together",
    title: "Locked or Burned LP on Solana: What It Proves and What It Doesn't | AutoCat",
    desc: "Burned or locked LP tokens prove the pool's liquidity cannot be pulled. They do not prevent the dev selling a large token bag, minting more, or freezing accounts. Check all of it.",
    keywords: "solana lp burned check, lp locked solana, burned liquidity rug pull, raydium lp burn, solana rug pull check, lp lock vs rug, solana liquidity locked safe",
    lede: "A rug pull on a Solana token usually means the creator takes the SOL out of the liquidity pool, leaving holders with tokens they cannot sell. To stop that, launches burn the LP tokens (send them to an unrecoverable address) or lock them in a program for a period. That is a real protection for the pool's liquidity — but it is only one of several ways a creator can still take value from buyers.",
    short: [
      { b: "Burned LP removes the exit.", t: "If the LP tokens are burned, nobody holds them, so the pool's liquidity cannot be withdrawn by the creator. That prevents the classic liquidity pull." },
      { b: "Locked LP is temporary.", t: "Locked LP can be unlocked when the lock expires or by the locker's authority. Check the unlock date and who holds the lock." },
      { b: "Other rug paths remain.", t: "The creator may still hold most of the token supply, keep the mint or freeze authority, or use Token-2022 extensions. Burned LP does not stop those." }
    ],
    blocks: [
      {
        h: "What to check beyond the LP",
        table: {
          head: ["Check", "Safe sign", "Risk sign"],
          rows: [
            ["LP tokens", "Burned (sent to a dead address) or locked with a clear unlock date", "Held by the creator wallet"],
            ["Mint authority", "Revoked (none)", "Active — more supply can be minted"],
            ["Freeze authority", "Revoked (none)", "Active — holders can be frozen"],
            ["Top holders", "No single wallet holds most of supply outside pools", "Creator wallet holds a large share"],
            ["Token-2022 extensions", "None or standard", "Permanent delegate, default frozen state, transfer hook"],
            ["Pool age and volume", "Days of steady trading", "Minutes old, one-sided volume"]
          ]
        }
      },
      {
        h: "How to verify the LP state",
        p: [
          "A pool account is owned by the DEX program and holds the liquidity. Its LP tokens (or position NFT) are sent at creation to whoever deposited. Burned means the LP tokens were sent to a burn address or the supply was burned; locked means they sit in a locker program. Safety tools such as RugCheck show the LP burned/locked percentage; you can confirm by looking at the LP mint's largest accounts on an explorer.",
          "A 'lock' held by a wallet the creator controls is not a lock. Check whether the lock is in a program (for example a known locker) and its unlock schedule."
        ],
        code: {
          lines: [
            "# check LP supply and largest LP holders on an explorer",
            "explorer -> pool address -> LP mint -> holders",
            "",
            "# burned: LP supply held by a burn address / supply burned",
            "# locked: LP held by a locker program with an unlock date",
            "",
            "# tools: RugCheck LP burned %, DexScreener pool info"
          ]
        }
      },
      {
        h: "The realistic view",
        p: [
          "Burned LP is a good baseline for a new token because it removes the most common instant rug. But if the creator holds 40% of supply in a wallet, they can still sell into every buyer, which moves the price like a rug. If the mint authority is still active, they can mint more and sell. Check the creator's wallet, the top holders and the authorities before buying.",
          "Concentration in the pool is normal: the pool vault is a top holder of the token and that is not a risk by itself — look at the other large holders."
        ],
        warn: "A token can have burned LP, revoked authorities and still be a slow dump from a wallet that holds a third of the supply. There is no single green check."
      }
    ],
    faq: [
      { q: "Is burned LP enough to make a token safe?", a: "No. It prevents the creator from pulling the pool liquidity, but the creator may still hold a large token bag, a live mint authority or a freeze authority." },
      { q: "What is the difference between burned and locked LP?", a: "Burned LP tokens are destroyed and can never be withdrawn. Locked LP tokens are held in a locker and can be withdrawn when the lock expires or by its authority." },
      { q: "How do I check if a Solana pool's LP is burned?", a: "Look at the LP mint's supply and largest holders on an explorer, or read the LP burned percentage on RugCheck. Burned supply sits at a burn address." },
      { q: "Can a dev rug a token with burned LP by selling?", a: "They can sell tokens they hold, which pushes the price down for everyone. That is a dump rather than a liquidity pull, and top-holder concentration is the warning sign." }
    ],
    links: [
      { h: "/guides/solana-lp-burn-vs-lock-check.html", t: "LP burn vs lock check", d: "How to tell burned from locked LP and what each proves." },
      { h: "/qa/solana-rugcheck-danger-top-holders-pct.html", t: "RugCheck top holders percentage", d: "What the top-holders warning measures and why concentration matters." },
      { h: "/guides/solana-rugpull-check.html", t: "Solana rug pull check", d: "The full checklist of authorities, holders and liquidity to review." }
    ]
  },
  {
    slug: "solana-price-different-jupiter-raydium-photon",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Pricing",
    question: "Why does the same token show different prices on Jupiter, Raydium and Photon?",
    shortQ: "Each venue quotes a different pool or route: Jupiter aggregates several pools, Raydium shows one pool's reserves, and Photon or a bot adds its own fee and slippage — small differences are fees and price impact, while a large gap usually means a thin pool, a stale chart or a timing difference between blocks",
    title: "Why Token Prices Differ on Jupiter, Raydium and Photon | AutoCat",
    desc: "Jupiter, Raydium and Photon read different pools and routes and add different fees. Small gaps are fees and price impact; big gaps mean thin liquidity, stale quotes or a fake pool.",
    keywords: "jupiter vs raydium price different, solana token price different on dex, photon price vs jupiter, why is price different on dexscreener, solana aggregator price discrepancy, raydium price different chart",
    lede: "On Solana, a token does not have one price — it has a price in each liquidity pool. Jupiter's quote aggregates the best route across pools and aggregators; Raydium's swap page quotes pools on Raydium; Photon, BullX and other bots take a Jupiter or direct route and add their own fee and priority settings. A chart (DexScreener, Birdeye) shows trades that happened, not a live quote. All of these can differ by a little at the same moment, and by a lot when liquidity is thin.",
    short: [
      { b: "They read different pools.", t: "A token may have several pools: Raydium, Orca, Meteora, PumpSwap. Each pool has its own reserves, fee tier and depth, so each quotes a slightly different price." },
      { b: "Each tool adds its own costs.", t: "A bot's platform fee, priority fee and slippage setting change the effective price you pay even when the underlying quote is the same." },
      { b: "Thin pools and timing widen the gap.", t: "On a new memecoin, a single trade moves the price several percent; quotes from different blocks or seconds apart disagree as a result." }
    ],
    blocks: [
      {
        h: "Where the difference comes from",
        table: {
          head: ["Source of gap", "Typical size", "How to check"],
          rows: [
            ["Different pools / routes", "0.1–2%", "Compare pool prices on the chart or Jupiter route details"],
            ["Bot platform fee", "0.5–1% or a fixed fee", "Bot's fee schedule and swap preview"],
            ["Price impact of your size", "Grows with size/pool depth", "Quote a tiny amount vs your amount"],
            ["Stale chart or cache", "Seconds to minutes", "Refresh the chart and compare a live quote"],
            ["Fake token with the same name", "Can be huge", "Compare the mint address on every screen"],
            ["Transfer fee (Token-2022)", "Set by the token", "Check the mint's extensions"]
          ]
        }
      },
      {
        h: "Comparing quotes properly",
        p: [
          "Compare the same thing: quote the same amount, the same direction and the same slippage. A sell quote and a buy quote are different prices because of the spread and fees. For a like-for-like check, quote 0.1 SOL in Jupiter and on the DEX page."
        ],
        code: {
          lines: [
            "# same trade, three views",
            "Jupiter  -> quote 0.1 SOL -> note output token amount",
            "Raydium  -> swap 0.1 SOL   -> note output token amount",
            "Photon   -> preview 0.1 SOL -> note output + fee",
            "",
            "# convert each to price per token and compare",
            "# check the mint address is identical on all three"
          ]
        }
      },
      {
        h: "When the gap is a warning",
        p: [
          "A very large gap (several tens of percent) on a token you are about to buy usually means one of: the pool is extremely thin and your trade is moving it; you are looking at a different token with the same ticker; or one screen is showing a stale price from an old pool after a migration. Check the mint and the pool's liquidity.",
          "If a bot shows a much better price than Jupiter, check whether it includes its fee and whether its quote is older. A price that is 'too good' is often a quote built before the last block."
        ],
        warn: "Always compare mint addresses across tools. Lookalike tokens with the same name and ticker are created constantly and can show wildly different prices."
      }
    ],
    faq: [
      { q: "Why is the price on Photon different from Jupiter?", a: "Photon uses a route (often Jupiter or its own) and adds its platform fee, priority fee and slippage setting. The underlying pool prices can also differ slightly." },
      { q: "Is Jupiter's price the real price?", a: "Jupiter quotes the best route across pools at that moment. It is as real as the pools it routes through; on a thin token the price moves with each trade." },
      { q: "Why is the DexScreener chart price different from my swap quote?", a: "The chart shows the last trades, often on one pool. Your quote includes fees, price impact and possibly a better route across pools at a later time." },
      { q: "What if one tool shows a much higher price for the token?", a: "Check the mint address and that tool's fee and quote time. A huge gap is usually a different token, a stale quote or a very thin pool." }
    ],
    links: [
      { h: "/qa/solana-jupiter-price-impact-too-high.html", t: "Jupiter price impact too high", d: "Why a large trade on a thin pool gets a much worse average price." },
      { h: "/qa/solana-dexscreener-token-info-update-paid.html", t: "DexScreener token info update", d: "What a paid DexScreener update changes and what it does not." },
      { h: "/glossary/dex-aggregator.html", t: "DEX aggregator glossary", d: "How an aggregator chooses the route and why quotes differ." }
    ]
  },
  {
    slug: "solana-birdeye-api-key-token-price",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Data API",
    question: "How do I get a Birdeye API key and fetch a Solana token's price with it?",
    shortQ: "Create a free Birdeye account, open the API dashboard to generate a key, then call the Birdeye API with the X-API-KEY header and x-chain: solana — the price endpoint takes the token mint address and returns price, liquidity and volume data, rate-limited by plan",
    title: "Birdeye API Key: Get One and Fetch Solana Token Price | AutoCat",
    desc: "Sign up at Birdeye, generate an API key in the dashboard, then call the price endpoint with the token mint and an X-API-KEY header. Free plans have tight rate limits.",
    keywords: "birdeye api key, birdeye api solana price, birdeye token price endpoint, how to get birdeye api, birdeye api rate limit, birdeye x-api-key header, solana token price api",
    lede: "Birdeye indexes Solana tokens and pools and exposes the data through an API. A free account gives you a key with a limited request budget per minute and per month; paid plans raise the limit. With the key you can query a token's price, liquidity, volume and history by its mint address, which is useful for bots, dashboards and spreadsheets.",
    short: [
      { b: "Key comes from your Birdeye dashboard.", t: "Register on birdeye.so, open the API section in your account and generate a key. Treat it like a password: anyone with it spends your quota." },
      { b: "Send it in the X-API-KEY header.", t: "Calls also need x-chain: solana (or the chain you want). The token endpoint takes the mint address." },
      { b: "Free plans are rate-limited.", t: "Expect a low requests-per-minute and monthly compute-unit cap. Cache results and back off on 429 responses." }
    ],
    blocks: [
      {
        h: "Getting the key",
        p: [
          "Sign up at birdeye.so, go to the API dashboard under your account, and create a key. On the free plan the dashboard shows your rate limits and usage. Keep the key in an environment variable or a server-side config; never ship it in a browser front-end."
        ],
        code: {
          lines: [
            "# typical call: token overview by mint address",
            "curl -s 'https://public-api.birdeye.so/defi/token_overview?address=<MINT>' \\",
            "  -H 'X-API-KEY: <YOUR_KEY>' \\",
            "  -H 'x-chain: solana'",
            "",
            "# price only",
            "curl -s 'https://public-api.birdeye.so/defi/price?address=<MINT>' \\",
            "  -H 'X-API-KEY: <YOUR_KEY>' -H 'x-chain: solana'"
          ]
        }
      },
      {
        h: "Reading the response",
        table: {
          head: ["Field (typical)", "Meaning"],
          rows: [
            ["value / price", "Current price in USD"],
            ["liquidity", "Total pool liquidity for the token"],
            ["v24hUSD", "24-hour trading volume"],
            ["mc / fdv", "Market cap or fully diluted valuation"],
            ["priceChange24hPercent", "24-hour price change"]
          ]
        }
      },
      {
        h: "Using it reliably",
        p: [
          "Check the response for <code>success: true</code> and a data object; errors come back as JSON with a message. Handle HTTP 429 by sleeping and retrying with backoff, and cache prices for a few seconds to a minute — polling a token price several times a second burns your quota for no benefit.",
          "The API base URL, endpoint paths and header names change occasionally; check the current Birdeye API docs from your dashboard before building against them. For historical OHLCV there are separate endpoints."
        ],
        warn: "Do not put a Birdeye API key in front-end code or a public repo. A leaked key can be used until you rotate it in the dashboard."
      }
    ],
    faq: [
      { q: "How do I get a Birdeye API key?", a: "Create an account on birdeye.so, open the API dashboard, and generate a key. The free tier gives a limited request quota." },
      { q: "What endpoint returns a Solana token price on Birdeye?", a: "The price or token overview endpoint with the mint address as the address parameter, using the X-API-KEY header and x-chain: solana." },
      { q: "What are Birdeye's free API limits?", a: "Free plans have low requests-per-minute and monthly compute-unit caps shown in your dashboard. Cache data and handle 429 with backoff." },
      { q: "Why does my Birdeye request return an error?", a: "Common causes are a missing or wrong API key, a missing x-chain header, an invalid mint address, or a rate limit (HTTP 429)." }
    ],
    links: [
      { h: "/qa/solana-price-different-jupiter-raydium-photon.html", t: "Why prices differ across venues", d: "How pool quotes, fees and timing make the same token cost different amounts." },
      { h: "/qa/solana-dexscreener-new-pair-not-showing.html", t: "New pair not on DexScreener", d: "Why a brand-new pool can be missing from trackers like Birdeye and DexScreener." },
      { h: "/qa/solana-helius-das-api-asset-not-found.html", t: "Helius DAS asset not found", d: "Another Solana data API and why an asset lookup can come back empty." }
    ]
  },
  {
    slug: "solana-copy-trade-follow-wallet-realtime",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Copy trading",
    question: "How do I follow or copy-trade a Solana wallet in real time?",
    shortQ: "Add the wallet address to a copy-trading feature in a bot or tracker, or watch its transactions with an explorer, a tracker or a websocket/RPC subscription; copying means your own wallet signs a mirrored swap, and you carry the latency, slippage and the risk that the wallet you copied was never that good",
    title: "Copy Trading a Solana Wallet: Tools, Latency and Risks | AutoCat",
    desc: "You can follow any Solana wallet through its public address and copy its trades with a bot's copy-trade feature. Copying carries latency, slippage and the risk that the wallet is a dev or a trap.",
    keywords: "copy trade solana wallet, follow solana wallet trades, solana copy trading bot, track solana wallet real time, copytrader solana, solana wallet alerts, copy trade phantom wallet",
    lede: "Solana is fully transparent, so any wallet's trades are public the moment they confirm. Copy trading means setting up a bot or tool that sees a buy from the watched wallet and sends a similar buy from your own wallet. The tools do the listening and signing; the risk is in what you copy and how fast. A wallet that made money may be the token's creator, an insider, or simply early — and by the time your copied transaction lands, the price has moved.",
    short: [
      { b: "Watching needs only the public address.", t: "A tracker, explorer or bot watches any address without permission. Your own wallet signs the copied trades." },
      { b: "Latency is your biggest cost.", t: "A copy arrives one or more blocks after the original. On a thin memecoin that delay can be several percent of price." },
      { b: "Not every good wallet is copyable.", t: "A wallet's edge may be private information, being the dev, or trading tokens too small for your size. Past profit does not mean the next trade wins." }
    ],
    blocks: [
      {
        h: "Ways to follow a wallet",
        table: {
          head: ["Method", "How it works", "Best for"],
          rows: [
            ["Bot copy-trade feature", "Paste the wallet address into the bot; it mirrors buys/sells with your settings", "Fast copying with automatic signing"],
            ["Wallet tracker / alerts", "Tracker pushes a notification on each trade", "Manual decisions after seeing the trade"],
            ["Explorer / portfolio page", "Look at the address's history by hand", "Research before copying"],
            ["RPC / websocket monitoring", "Subscribe to logs or poll signatures for the address", "Custom bots and dashboards"]
          ]
        }
      },
      {
        h: "What to research before copying",
        p: [
          "Look at the wallet's trade history over weeks, not days. Check whether it is the creator or an early buyer of most tokens it trades, whether it sells into strength or holds through dumps, and whether its wins come from a few outsized trades. A wallet that bought a token at launch is often the dev or an insider — copying its later buys is not the same as riding the launch.",
          "Also check how much size it trades. If it buys 0.5 SOL and you copy with 5 SOL, your price impact will be far worse on a thin token.",
          "Never copy a wallet you cannot see: a leaderboard wallet whose trades are hidden or delayed is not actionable."
        ],
        code: {
          lines: [
            "# monitor a wallet with RPC (no key needed for public reads)",
            "getSignaturesForAddress(wallet, { limit: 20 })",
            "",
            "# or subscribe to logs mentioning the wallet via websocket",
            "logsSubscribe({ mentions: [wallet] })",
            "",
            "# in a bot: connect your wallet, set copy amount, slippage,",
            "# max positions, and a stop loss before enabling copying"
          ]
        }
      },
      {
        h: "Limits and safety",
        p: [
          "Copy trading in a bot usually means giving the bot a wallet key (often a dedicated burner wallet). Fund that wallet with only what you are willing to trade; never use your main wallet. Bot fees, priority fees, slippage and price impact all reduce the copied result compared with the wallet you follow.",
          "A copy bot may also copy the wallet's exits into a crashed token, or copy a buy into a token the wallet is about to dump. Automated stop-loss and position limits matter as much as the copy itself."
        ],
        warn: "Copy-trading 'signal' groups often use wallets they control to precede their own buys, or simply sell their picks to followers. Check any wallet's history yourself."
      }
    ],
    faq: [
      { q: "Can I copy trade a Solana wallet with Phantom?", a: "Phantom itself is a wallet, not a copy-trading bot. You can watch any address in a tracker or a bot's copy-trade feature, while your own wallet signs the copied trades." },
      { q: "How do I track a Solana wallet in real time?", a: "Use a tracker's alerts, a bot's copy-trade feature, or an RPC/websocket subscription to the address's signatures or logs." },
      { q: "Is copy trading on Solana profitable?", a: "It can lose money even copying a profitable wallet because of latency, slippage, size and the wallet's own edge. Research the wallet's history and trade smaller than it does." },
      { q: "Can a copy bot steal my wallet?", a: "A bot that signs for you may hold a key. Use a dedicated wallet funded only with the amount you trade and check the bot's reputation." }
    ],
    links: [
      { h: "/guides/solana-whale-wallet-tracking-free.html", t: "Track Solana whale wallets for free", d: "Free tools for following large wallets and their trades." },
      { h: "/qa/solana-watch-only-wallet-address.html", t: "Watch a wallet read-only", d: "Following an address needs only the public key." },
      { h: "/glossary/copy-trading.html", t: "Copy trading glossary", d: "What copy trading is and the risks it carries." }
    ]
  },

  {
    slug: "solana-wallet-pnl-cost-basis-calculation",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · PnL",
    question: "How do I calculate my Solana wallet's real profit and loss, and where do trackers get it wrong?",
    shortQ: "Real PnL is what you put in minus what you took out, valued in a stable unit: track every SOL deposit and withdrawal, convert each trade at the price when it happened, and include fees, failed transactions and token rent — trackers that only read on-chain swaps miss deposits, transfers and priced history",
    title: "Solana Wallet PnL and Cost Basis: How to Calculate It Right | AutoCat",
    desc: "True Solana PnL is deposits minus withdrawals plus current value, priced at trade time. Trackers miss transfers, fees and old priced history, so verify their numbers against your own ledger.",
    keywords: "solana wallet pnl, solana profit loss calculate, cost basis solana trades, phantom pnl tracker accuracy, solana trading pnl, solana portfolio tracker wrong, crypto cost basis fifo solana",
    lede: "A Solana wallet's balance does not tell you profit. You might have deposited 10 SOL, made 40 trades and now hold 12 SOL — that is +2 SOL plus whatever you withdrew. Turning that into PnL means tracking every deposit and withdrawal from outside, pricing every trade at the time it happened and including fees and rent. Portfolio trackers estimate this automatically, but they commonly get a few things wrong.",
    short: [
      { b: "Start with net deposits.", t: "PnL = (current value + everything withdrawn) − (everything deposited). A wallet that received only from another wallet of yours is not profit." },
      { b: "Price trades at the time.", t: "A swap of SOL for a token needs the SOL value at that moment. FIFO or average cost basis both need the priced history, not today's price." },
      { b: "Fees, rent and failed txs count.", t: "Network fees, priority fees, bot fees and refundable rent are part of the ledger. Failed transactions that landed also cost fees." }
    ],
    blocks: [
      {
        h: "A practical ledger",
        p: [
          "Export every transaction for the wallet and all its token accounts (including closed ones) with the time, the SOL and token movements and the fee. Classify each event: external deposit, external withdrawal, swap, transfer between your own wallets, fee, airdrop or rent. Then value each movement in SOL or USDC at the time of the event and compute cost basis per token.",
          "A simple total: value of current holdings + value withdrawn − value deposited = net PnL. For per-token PnL, use FIFO or average cost on each token's buys and sells."
        ],
        table: {
          head: ["Event", "Effect on PnL", "Common tracking mistake"],
          rows: [
            ["Deposit from exchange", "Adds cost basis", "Counted as profit when received"],
            ["Transfer between own wallets", "Neutral", "Counted as income or a sale"],
            ["Swap SOL → token", "Opens a token position", "Priced at today's price"],
            ["Token → SOL", "Realises gain/loss", "Ignored fees"],
            ["Airdrop / fee claim", "Income at market value", "Left out or valued at zero"],
            ["Rent deposit / close", "Neutral over time", "Treated as a loss or gain"]
          ]
        }
      },
      {
        h: "Where trackers go wrong",
        p: [
          "Trackers read swaps on DEXs well but often miss: transfers in and out from exchanges (so a deposit looks like a profitable buy at zero cost), wallet-to-wallet moves (double counted as trades), old transactions before their indexed history, Token-2022 transfers, and closed token accounts. They may also use the price at the time of indexing rather than the trade time for new or illiquid tokens.",
          "Cross-check any tracker against a few known trades: your deposits, a big swap and your current balance. If the tracker's deposit total differs from your exchange withdrawal history, its PnL is off by that amount."
        ],
        code: {
          lines: [
            "# minimal PnL check from on-chain data",
            "netPnl = currentValue + withdrawnValue - depositedValue",
            "",
            "# currentValue: SOL balance + token balances at current prices",
            "# depositedValue / withdrawnValue: external transfers only",
            "# (exclude transfers between your own wallets)",
            "",
            "# fees: sum meta.fee for transactions where your wallet paid"
          ]
        }
      },
      {
        h: "For tax vs for trading decisions",
        p: [
          "For tax, different jurisdictions treat swaps, staking rewards and airdrops differently and want FIFO, LIFO or average cost with documentation. Use a tax tool or an accountant and keep the raw export and price source. For your own trading, a simple net-deposit PnL in SOL and USDC is enough to see whether you are actually up.",
          "Measure in a stable unit as well as SOL: if SOL itself doubled, holding SOL would have been better than trading, and a SOL-denominated PnL can hide that."
        ],
        note: "Keep a record of every deposit and withdrawal you initiated. Those off-chain entries are the ones trackers miss most often."
      }
    ],
    faq: [
      { q: "How is PnL calculated for a Solana wallet?", a: "Current holdings value plus everything withdrawn, minus everything deposited from outside, all valued at the time of each event. Per-token PnL uses cost basis from priced buys and sells." },
      { q: "Why does a portfolio tracker show a different PnL from mine?", a: "Trackers often miss deposits and withdrawals, wallet-to-wallet transfers, old history or fees, and may price trades at indexing time instead of trade time." },
      { q: "Do failed Solana transactions affect PnL?", a: "A failed transaction that landed still pays its network fee, so it reduces your balance. An expired transaction that never landed costs nothing." },
      { q: "Should I measure PnL in SOL or in dollars?", a: "Both. A dollar PnL shows your wealth change; a SOL PnL shows whether trading beat simply holding SOL." }
    ],
    links: [
      { h: "/qa/solana-wallet-export-transaction-history-csv.html", t: "Export transaction history to CSV", d: "How to pull every signature and token account for a complete ledger." },
      { h: "/qa/crypto-crypto-tax-fifo-cost-basis-error.html", t: "Crypto tax FIFO cost basis errors", d: "Where cost basis calculations usually go wrong." },
      { h: "/qa/solana-balance-drop-more-than-fee.html", t: "Why balance drops more than the fee", d: "How fees and rent deposits show up in the SOL balance." }
    ]
  },
  {
    slug: "solana-mev-sandwich-protection-setting",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · MEV",
    question: "How do I protect my Solana swaps from MEV sandwich attacks?",
    shortQ: "Lower slippage tolerance, trade smaller amounts, and send swaps privately through a protected route or a Jito bundle instead of the public transaction flow — a sandwich bot only profits when your slippage tolerance is wide enough to buy ahead of you and sell behind you within it",
    title: "Solana MEV Sandwich Protection: Slip, RPC and Jito Settings | AutoCat",
    desc: "A sandwich attack profits from wide slippage. Lower your tolerance, split large trades, and use private or protected routes such as Jito bundles or MEV-protected bots to avoid being front-run.",
    keywords: "solana mev protection, sandwich attack solana, jito mev protect, reduce slippage sandwich, solana swap frontrun, private transaction solana, mev protect bot setting",
    lede: "A sandwich on Solana works like this: a bot sees your swap in flight, buys the same token just ahead of you (pushing the price up), lets your swap execute at your slippage limit, then sells back and keeps the difference. It is profitable only when your slippage tolerance is wider than the price move it creates. The defences are the same idea in three parts: limit the room, hide the transaction, or route it away from bots.",
    short: [
      { b: "Your slippage is the bot's profit cap.", t: "If you allow 10% slippage on a thin pool, a sandwich can take up to close to that. Bringing slippage down to what the pool needs removes the incentive." },
      { b: "Private routes hide the pending swap.", t: "Sending the transaction through a protected RPC, an MEV-protected bot setting or a Jito bundle means bots do not see it in the public stream before it lands." },
      { b: "Smaller trades are harder to sandwich.", t: "A trade whose price move is tiny gives the bot little to take. Splitting a big order reduces both impact and the sandwich opportunity." }
    ],
    blocks: [
      {
        h: "The defences compared",
        table: {
          head: ["Defence", "How it works", "Limits"],
          rows: [
            ["Lower slippage", "Reduces the worst price a bot can get", "Too low and your swap fails on a volatile pool"],
            ["Private RPC / protected send", "Transaction is not broadcast to the public stream", "Depends on the provider and wallet support"],
            ["Jito bundle + tip", "Transaction goes directly to validators with a tip", "Extra cost; needs a wallet/bot that supports it"],
            ["Bot 'MEV Protect' setting", "Routes the bot's swaps privately", "May be slower; check what it actually does"],
            ["Split trades", "Smaller swaps give less to extract", "More transactions and fees"]
          ]
        }
      },
      {
        h: "Setting it in practice",
        p: [
          "On Jupiter and DEX pages, set slippage to the pool's normal movement (often 0.5–2% for liquid tokens) rather than a high number. Use Jupiter's built-in MEV-protected flow where offered, or a wallet such as Phantom with its transaction protection setting. On bots, look for a 'MEV Protect' toggle; it slows execution because the transaction takes a different route.",
          "For large trades, split across several transactions and minutes. For trades on very thin memecoins, accept that slippage must be a little higher and trade smaller rather than paying a high tolerance."
        ],
        code: {
          lines: [
            "# practical checklist",
            "1. slippage matched to the pool, not higher",
            "2. trade size: price impact under ~1-2% if possible",
            "3. enable MEV protection in the bot/wallet if it has one",
            "4. for large swaps: Jito bundle with a modest tip",
            "5. on new launches: expect more bots and lower size"
          ]
        }
      },
      {
        h: "Reading a sandwich after the fact",
        p: [
          "If you suspect a sandwich, look at the transactions around yours in the same slot: often a buy of the same token just before your swap and a sell just after, from the same or linked addresses. The price you received compared with the quote at the start of the slot shows how much was taken.",
          "Seeing a sandwich is a prompt to lower slippage and use a private route next time, not a reason to chase the bot."
        ],
        warn: "A 'MEV protection' service that asks for your seed phrase or a wide approval to work is not a protection service. Check that it is a wallet/bot setting, not a third-party website."
      }
    ],
    faq: [
      { q: "What is a sandwich attack on Solana?", a: "A bot places a buy just before your swap and a sell just after, moving the price so your swap fills at your slippage limit and the bot keeps the difference." },
      { q: "Does lowering slippage prevent sandwiches?", a: "It limits how much a bot can take and removes the incentive when slippage is near the pool's normal price movement. Very low slippage can make swaps fail on volatile tokens." },
      { q: "What does MEV Protect do on a trading bot?", a: "It routes the swap through a private or protected path instead of the public transaction stream, so bots don't see it before it lands. It can make fills slower." },
      { q: "Is a Jito bundle better than a priority fee?", a: "A Jito bundle sends the transaction directly to validators with a tip, which can avoid the public stream. It costs a tip and is optional; ordinary transactions with a low priority fee work for most trades." }
    ],
    links: [
      { h: "/guides/solana-jito-mev-protection-guide.html", t: "Jito MEV protection guide", d: "How Jito bundles and tips protect a transaction from the public stream." },
      { h: "/qa/solana-trojan-bot-mev-protect-slow.html", t: "Trojan Bot MEV Protect is slow", d: "Why enabling MEV protection in a bot can make trades slower." },
      { h: "/glossary/mev-sandwich.html", t: "MEV sandwich glossary", d: "What a sandwich attack is and how bots profit from slippage." }
    ]
  },
  {
    slug: "solana-cant-sell-token-no-liquidity",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Selling",
    question: "Why can't I sell a Solana token even though the chart shows a price?",
    shortQ: "A chart price is the last trade, not a promise of a buyer: a token can be unsellable because the pool has almost no liquidity, the mint has a freeze authority or a Token-2022 honeypot, the token is a fake copy, or your size is far bigger than the pool — check the pool reserves and token authorities",
    title: "Can't Sell a Solana Token: Liquidity, Honeypot and Wallet Causes | AutoCat",
    desc: "A chart price does not mean a token can be sold. Thin liquidity, a freeze authority, Token-2022 restrictions, a fake mint or a tiny pool can block or ruin a sale.",
    keywords: "can't sell solana token, solana token no buyers, honeypot solana token, can't sell memecoin solana, token won't sell phantom, solana liquidity zero, why can't i sell my token",
    lede: "Selling a token requires a buyer on the other side of a pool. The chart prints a price from the last trade even if the pool now holds $50, or if the only trades were wash trades by the creator. On Solana there are also token-level reasons: a freeze authority that freezes sellers, Token-2022 extensions that block transfers, or a fake token whose real pool does not exist. The cause is visible on chain if you know where to look.",
    short: [
      { b: "The pool may be empty.", t: "Check the pool's liquidity, not the market cap. A pool with a few dollars cannot buy back a meaningful position at any price." },
      { b: "Authorities and extensions can block you.", t: "An active freeze authority can freeze your token account, and Token-2022 extensions (default frozen state, transfer hook, permanent delegate) can stop transfers." },
      { b: "Check it is the right token.", t: "Lookalike tokens share the name and ticker. If you bought a copy with no real pool, the real token's chart is not yours." }
    ],
    blocks: [
      {
        h: "Diagnosing why a sell fails",
        table: {
          head: ["Symptom", "Likely cause", "What to check"],
          rows: [
            ["Quote returns zero or no route", "Pool has no liquidity or you hold wrong mint", "DexScreener pool liquidity, mint address"],
            ["Transaction fails with account frozen", "Freeze authority or Token-2022 default frozen state", "Mint authorities and extensions"],
            ["Transfer blocked by program", "Token-2022 transfer hook or permanent delegate", "Token extensions"],
            ["Slippage error on every sell", "Pool very thin vs your size", "Pool reserves; try a tiny sell"],
            ["Wallet says token has no price", "No pool for this mint", "Search the exact mint on a DEX"],
            ["Chart dropped to zero", "Liquidity pulled / rug", "Pool reserves and LP burn status"]
          ]
        }
      },
      {
        h: "Checking the pool and the mint",
        p: [
          "Open the exact mint on a DEX or chart and look at liquidity, not market cap. A healthy pool for a memecoin has tens of SOL; under a few SOL, any sell moves the price hugely. Look at the token's mint authority, freeze authority and Token-2022 extensions on an explorer or RugCheck.",
          "Then try a tiny sell (for example 10% of your tokens) with a reasonable slippage. If a tiny sell fails too, the problem is the token or your account state, not size."
        ],
        code: {
          lines: [
            "# quickly read the mint's authorities",
            "spl-token display <MINT_ADDRESS>",
            "",
            "# check your token account state (frozen?)",
            "spl-token account-info --address <TOKEN_ACCOUNT>",
            "",
            "# explorers / safety tools: mint page, extensions, RugCheck"
          ]
        }
      },
      {
        h: "If the token is a scam or the liquidity is gone",
        p: [
          "When the pool's liquidity is zero and the creator pulled it, there is nothing to sell into. Do not pay anyone promising to 'recover' the funds, and do not sign anything a 'recovery' site asks for. Write it off and report the token if you want.",
          "When the cause is a frozen account with a live freeze authority, only the issuer can thaw it. When it is your own wallet trouble (wrong mint, missing token account, RPC issue), importing the wallet or switching RPC solves it."
        ],
        warn: "A token with a live freeze authority and most of its supply in a few wallets is a classic honeypot: buys succeed, sells fail. Check that before buying, not after."
      }
    ],
    faq: [
      { q: "Why does my Solana token show a price but I can't sell it?", a: "A chart shows the last trade. Selling needs liquidity in the pool. If the pool is empty, the mint is frozen, or you hold a fake copy, no sale can go through." },
      { q: "How can I tell if a Solana token is a honeypot?", a: "Check whether the freeze authority is active and whether holders can sell. A test sell with a small amount is the fastest direct check; tools like RugCheck also flag it." },
      { q: "Can a Token-2022 token be unsellable?", a: "Yes. Extensions like a frozen default account state, a permanent delegate, or a transfer hook can block transfers or take the proceeds." },
      { q: "What if the liquidity was pulled?", a: "There is nothing to sell into. The funds are gone; report the token and avoid any 'recovery' offer that asks for a fee or your seed phrase." }
    ],
    links: [
      { h: "/qa/solana-freeze-authority-honeypot-risk.html", t: "Freeze authority honeypot risk", d: "What happens when a token keeps its freeze authority enabled." },
      { h: "/guides/how-to-check-solana-token-honeypot.html", t: "How to check a token honeypot", d: "The on-chain checks that reveal a token you cannot sell." },
      { h: "/qa/solana-phantom-cant-send-or-sell-token.html", t: "Phantom can't send or sell a token", d: "Wallet-side reasons a token cannot be sent, from hidden tokens to account state." }
    ]
  },
  {
    slug: "solana-native-staking-choose-validator",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Staking",
    question: "How do I choose a Solana validator to stake with, and what should I check?",
    shortQ: "Pick an active validator with low commission (often 0–10%), strong uptime and vote participation, and reasonable stake size — not the top few with huge stake — and stake with native stake accounts or a liquid staking token if you want to be able to exit quickly",
    title: "How to Choose a Solana Validator to Stake With | AutoCat",
    desc: "Choose a Solana validator by commission, uptime, vote participation and stake size. Low commission and reliable uptime matter more than chasing the top validators, which are already over-staked.",
    keywords: "choose solana validator, best solana validator to stake, solana staking commission, solana validator uptime, how to pick solana validator, solana stake delegation, stake sol validator",
    lede: "Native Solana staking delegates SOL to a validator. Rewards come from inflation plus priority fees shared with the stake, minus the validator's commission. The validator you choose does not change the token — it is still SOL — but it decides how reliably you earn, how much commission is taken and, if the validator is ever kicked out of the active set for poor performance, whether your stake earns at all.",
    short: [
      { b: "Commission decides your cut.", t: "A validator with 0–10% commission keeps that share of the rewards. 100% commission means you earn nothing from that stake." },
      { b: "Uptime and vote credits matter.", t: "Validators that miss votes or fall out of the active set earn less. Check recent vote credits, skip rate and uptime." },
      { b: "Avoid over-concentration.", t: "The largest validators already hold enormous stake. Choosing a smaller, reliable validator improves the network and does not reduce your rewards." }
    ],
    blocks: [
      {
        h: "What to check",
        table: {
          head: ["Metric", "Where to see it", "What good looks like"],
          rows: [
            ["Commission", "Stakewiz, explorer, validator list in wallet", "0–10% (check it is not a promotional rate about to rise)"],
            ["Vote credits / uptime", "Stakewiz, explorer", "Recent epochs near full credits, low skip rate"],
            ["Active stake", "Explorer", "Enough to be in the active set, not one of the top few giants"],
            ["Validator identity / reputation", "Website, socials, Stakewiz", "Known operator, clear contact"],
            ["Stake size you delegate", "Wallet", "Any amount above rent; larger stakes smooth rewards"]
          ]
        }
      },
      {
        h: "Delegating",
        p: [
          "In a wallet choose Solana → Stake, pick the validator, enter the amount and confirm. Or with the CLI create a stake account and delegate it. New stake activates at the next epoch boundary; rewards are credited each epoch."
        ],
        code: {
          lines: [
            "# CLI: create a stake account and delegate",
            "solana create-stake-account <STAKE_ACCOUNT_KEYPAIR> 1 \\",
            "  --stake-authority <WALLET> --withdraw-authority <WALLET>",
            "solana delegate-stake <STAKE_ACCOUNT> <VALIDATOR_VOTE_ACCOUNT>",
            "",
            "# check the stake",
            "solana stake-account <STAKE_ACCOUNT_ADDRESS>",
            "solana validators | grep <VALIDATOR>"
          ]
        }
      },
      {
        h: "Native staking versus liquid staking",
        p: [
          "Native staking ties SOL up for an epoch on each unstake and pays rewards in SOL to the stake account. Liquid staking (JitoSOL, mSOL, bSOL) gives you a token that represents the staked SOL; you can trade it any time, but you take the LST's market price and its protocol risk.",
          "For long-term holding, native staking with a good validator is simple. For funds you may want to move quickly, liquid staking or keeping some SOL liquid is more flexible."
        ],
        warn: "A validator that promises extra returns outside inflation and fees is offering something else — or a scam. Native staking rewards are protocol-set, not a yield a validator can guarantee."
      }
    ],
    faq: [
      { q: "Which Solana validator should I stake with?", a: "One with low commission, high recent uptime and vote credits, and not among the largest over-staked validators. Check the metrics on Stakewiz or the wallet's validator list." },
      { q: "Does choosing a different validator change my rewards much?", a: "Commission and uptime do: a 0% commission reliable validator gives you the full protocol reward; a 100% commission one gives none." },
      { q: "How much SOL do I need to stake on Solana?", a: "Any amount above the stake account's rent-exempt deposit. Small stakes earn proportionally smaller rewards each epoch." },
      { q: "Can I change validators without unstaking?", a: "No. You deactivate (unstake) at the epoch boundary, withdraw and delegate again to the new validator." }
    ],
    links: [
      { h: "/qa/solana-staking-activation-epoch-not-showing.html", t: "Staking not active yet", d: "Why newly delegated stake activates at the next epoch boundary." },
      { h: "/qa/solana-staking-apy-rewards-payout.html", t: "Solana staking APY and payouts", d: "How staking rewards are calculated and when they arrive." },
      { h: "/qa/solana-validator-vote-account-closed-stake.html", t: "Validator vote account closed", d: "What happens to delegated stake when a validator closes its vote account." }
    ]
  },
  {
    slug: "solana-staking-apy-rewards-payout",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Staking",
    question: "How is Solana staking APY calculated, and when are rewards paid out?",
    shortQ: "Staking rewards come from Solana's inflation plus a share of transaction priority fees, earned once per epoch (about two days) and credited automatically to the stake account; the APY is the annualised inflation rate minus the validator's commission, adjusted for how much SOL is staked",
    title: "Solana Staking APY and When Rewards Are Paid Out | AutoCat",
    desc: "Solana pays staking rewards once per epoch, roughly every two days, from inflation plus priority fees minus validator commission. APY is the annualised rate after commission.",
    keywords: "solana staking apy, solana staking rewards payout, when are solana staking rewards paid, solana inflation rate staking, solana staking reward per epoch, solana staking commission apy",
    lede: "Solana's staking rewards are part of the protocol, not a yield paid by a company. Each epoch — 432,000 slots, about two days — the network mints new SOL as inflation and distributes a share of transaction fees to stake accounts proportional to their stake. Your validator takes its commission first. The APY you see quoted is that annualised rate after commission, and it moves slowly with the inflation schedule and the amount of SOL staked network-wide.",
    short: [
      { b: "Rewards arrive once per epoch.", t: "At the end of each epoch the reward is credited to the stake account automatically. There is no claim transaction for native stake." },
      { b: "APY = inflation + fees, minus commission.", t: "Staking rewards come from new SOL issuance plus priority fees. The validator's commission is taken from that before you receive it." },
      { b: "The rate is network-wide.", t: "Most healthy validators earn a similar base rate; the difference is commission and uptime. Nobody can pay far above the protocol rate from staking alone." }
    ],
    blocks: [
      {
        h: "What makes up the reward",
        table: {
          head: ["Source", "Where it comes from", "Share"],
          rows: [
            ["Inflation", "New SOL issued each epoch per the inflation schedule", "Most of the reward"],
            ["Priority fees", "A portion of transaction priority fees", "Smaller, grows with network activity"],
            ["Commission", "Taken by the validator before the delegator share", "Set by the validator (0–100%)"],
            ["Your reward", "Proportional to your stake and active stake", "Credited at epoch end"]
          ]
        }
      },
      {
        h: "Checking real rewards",
        p: [
          "In a wallet, the stake account shows the reward per epoch. With the CLI, <code>solana stake-account</code> prints the reward history. Compare the actual reward with the staking APY shown by the validator or a dashboard — they should match within normal epoch variation."
        ],
        code: {
          lines: [
            "# stake account details including rewards per epoch",
            "solana stake-account <STAKE_ACCOUNT_ADDRESS>",
            "",
            "# network epoch info: epoch number, slots remaining",
            "solana epoch-info",
            "",
            "# roughly: 432,000 slots per epoch ~ 2 days"
          ]
        }
      },
      {
        h: "Why the number on screen changes",
        p: [
          "The quoted staking APY moves as the inflation schedule declines toward its long-run rate and as the total SOL staked changes. A validator that misses votes earns less, and a validator with a promotional 0% commission may raise it later. Rewards compound only if the stake account's delegation is updated or the rewards add to the active stake, which the network handles for stake accounts above the minimum threshold.",
          "Liquid staking tokens quote a slightly different APY: their exchange rate grows with staking rewards minus the protocol fee, and you can also trade them."
        ],
        note: "Rewards are taxable income in many countries at the time they are credited. Keep the epoch reward figures if you track taxes."
      }
    ],
    faq: [
      { q: "When are Solana staking rewards paid?", a: "Once per epoch, credited automatically at the epoch boundary — about every two days. Native stake accounts do not need a claim transaction." },
      { q: "What is the current Solana staking APY?", a: "It follows the protocol's inflation schedule plus priority fee share, minus the validator's commission. Check the current rate in your wallet or a staking dashboard; it changes with network conditions." },
      { q: "Why is my staking reward lower than the quoted APY?", a: "A partial first epoch, validator commission, missed votes or downtime reduce the actual reward. Compare over several full epochs." },
      { q: "Do staking rewards compound automatically?", a: "Rewards are added to the stake account and earn in following epochs when the delegation is updated automatically by the network, subject to the account being above the minimum delegation." }
    ],
    links: [
      { h: "/qa/solana-native-staking-choose-validator.html", t: "Choose a Solana validator", d: "Commission, uptime and stake size to check before delegating." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Unstake deactivation epoch", d: "Why unstaked SOL stays deactivating until the epoch boundary." },
      { h: "/qa/solana-solflare-staking-reward-not-showing.html", t: "Staking rewards not showing", d: "Why a wallet may not display staking rewards that are on chain." }
    ]
  },

  {
    slug: "solana-liquid-staking-jitosol-msol-bsol-compare",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Liquid staking",
    question: "JitoSOL, mSOL and bSOL — what is the difference between Solana's liquid staking tokens?",
    shortQ: "All three represent staked SOL and grow in SOL value as rewards accrue, but they differ in operator, fee, DeFi integrations and risk: JitoSOL is Jito's stake pool with MEV rewards, mSOL is Marinade's and bSOL is BlazeStake/SolBlaze's — check the exchange rate, fee and where each token is accepted",
    title: "JitoSOL vs mSOL vs bSOL: Liquid Staking Tokens Compared | AutoCat",
    desc: "JitoSOL, mSOL and bSOL are liquid staking tokens, each backed by a stake pool and growing in SOL value with rewards. They differ in operator, fees, MEV rewards and DeFi use.",
    keywords: "jitosol vs msol vs bsol, solana liquid staking comparison, best solana lst, jito sol stake pool, marinade msol, blazestake bsol, liquid staking solana apy",
    lede: "A liquid staking token (LST) lets you stake SOL and keep a tradable token that represents it. You deposit SOL into a stake pool, the pool delegates it to validators, and you receive the LST at the pool's exchange rate. The token's price in SOL rises as staking rewards accumulate. On Solana the largest are JitoSOL, mSOL and bSOL. They all give you staking exposure plus liquidity, but the operator, fee and extra features differ.",
    short: [
      { b: "The exchange rate grows, not the token amount.", t: "You hold the same number of JitoSOL or mSOL; each one becomes worth more SOL over time as rewards accrue." },
      { b: "Operator and rewards differ.", t: "JitoSOL includes Jito's MEV tips in rewards; mSOL is Marinade's stake pool; bSOL is SolBlaze's. Each takes its own fee from rewards." },
      { b: "Liquidity and DeFi use differ.", t: "Each LST has its own DEX liquidity and lending markets. A less liquid LST is harder to sell without price impact." }
    ],
    blocks: [
      {
        h: "What they have in common",
        table: {
          head: ["Feature", "JitoSOL", "mSOL", "bSOL"],
          rows: [
            ["Type", "Stake pool token", "Stake pool token", "Stake pool token"],
            ["Rewards", "Staking + MEV tips", "Staking rewards", "Staking rewards"],
            ["Value in SOL", "Grows via exchange rate", "Grows via exchange rate", "Grows via exchange rate"],
            ["Unstake", "Instant if liquidity, otherwise delayed ticket", "Instant swap/buffer or delayed", "Pool unstake / DEX"],
            ["Extra", "Widely used in DeFi and as collateral", "Long-running, broad integrations", "Blaze/ecosystem rewards"]
          ]
        }
      },
      {
        h: "Choosing between them",
        p: [
          "For most holders the decision is: how much DeFi use you need (lending, LP, collateral), how deep its DEX liquidity is, the fee, and which operator/risks you accept. Look at the current APR on the stake pool page and the price of the LST in SOL on a DEX — a small discount to its exchange rate is a market price, not a loss unless you sell there.",
          "Never assume one is 'safer' just because it is bigger. Each pool has smart-contract, operator and validator risks. Splitting between two LSTs or keeping some native stake spreads the risk."
        ],
        code: {
          lines: [
            "# compare before choosing",
            "stake pool page: fee %, current APR, TVL, validators",
            "DEX: LST/SOL price vs exchange rate (premium or discount)",
            "lending markets: is the LST accepted as collateral?",
            "unstake terms: instant buffer size vs delayed ticket"
          ]
        }
      },
      {
        h: "Rewards and unstaking",
        p: [
          "Rewards accrue into the exchange rate each epoch, so your LST balance stays the same while its SOL value rises. When you unstake, the pool either pays from its SOL reserve (instant, sometimes with a small fee) or deactivates stake accounts and gives you a ticket that becomes claimable after the epoch boundary — about two days.",
          "You can also simply sell the LST on a DEX for SOL at the market rate, which is usually the fastest exit if the pool is deep."
        ],
        warn: "If an LST trades far below its exchange rate, the market is pricing in a problem or liquidity is thin. Check before buying the 'discount'."
      }
    ],
    faq: [
      { q: "What is the difference between JitoSOL, mSOL and bSOL?", a: "They are liquid staking tokens from different stake pools (Jito, Marinade, SolBlaze). Each tracks staked SOL with its own fee, rewards and DeFi integrations; JitoSOL also earns MEV tips." },
      { q: "Why does 1 JitoSOL cost more than 1 SOL?", a: "Its exchange rate grows as staking rewards accrue. Each LST is worth its exchange rate in SOL, not one-to-one." },
      { q: "Which liquid staking token is safest?", a: "None is risk-free: each has smart-contract, operator and validator risk. Bigger pools have more liquidity and integrations, but diversification across LSTs or native stake spreads risk." },
      { q: "Can I unstake an LST instantly?", a: "Often yes, if the pool's SOL reserve or a DEX pool has enough liquidity. Otherwise a delayed unstake ticket waits for the epoch boundary, roughly two days." }
    ],
    links: [
      { h: "/qa/solana-lst-sol-rate-redeem-unstake.html", t: "LST exchange rate and redemption", d: "Why an LST is worth more than 1 SOL and how to redeem at that rate." },
      { h: "/qa/solana-jito-sol-unstake-delayed-ticket.html", t: "Jito SOL unstake delayed", d: "Why a Jito SOL unstake can wait for an epoch boundary." },
      { h: "/qa/solana-marinade-msol-delayed-unstake.html", t: "Marinade mSOL delayed unstake", d: "Instant versus delayed unstake for mSOL and where the SOL waits." }
    ]
  },
  {
    slug: "solana-lst-sol-rate-redeem-unstake",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · LST",
    question: "Why is 1 JitoSOL or mSOL worth more than 1 SOL, and how do I redeem at that rate?",
    shortQ: "A liquid staking token's exchange rate rises as staking rewards accrue, so 1 LST redeems for more than 1 SOL over time — redeem through the pool's unstake (instant buffer or delayed ticket) or sell on a DEX at the market price, which can be slightly above or below the exchange rate",
    title: "Why 1 JitoSOL or mSOL Is Worth More Than 1 SOL | AutoCat",
    desc: "An LST's exchange rate grows with staking rewards, so one token is worth more than one SOL. Redeem through the pool at the exchange rate or sell on a DEX at the market price.",
    keywords: "jitosol worth more than sol, msol exchange rate, lst exchange rate solana, why is 1 jitosol more than 1 sol, redeem lst exchange rate, solana lst price vs exchange rate, unstake liquid staking token",
    lede: "When you stake SOL through a liquid staking pool, the pool records your deposit at that moment's exchange rate and gives you LST tokens. As validators earn rewards, the pool's total staked SOL grows while the number of LST tokens stays the same — so each token is backed by more SOL. That is why the exchange rate, and the token's fair value, rises over time. A DEX price close to this rate is normal; a difference is a small premium or discount.",
    short: [
      { b: "You hold the same amount, it is worth more.", t: "Rewards increase the SOL behind each token. 1 LST started at 1.000 SOL and grows toward 1.1, 1.2 SOL over years." },
      { b: "Redeem at the exchange rate via the pool.", t: "The pool's unstake gives SOL at the exchange rate, instantly from its reserve or after an epoch from a delayed ticket." },
      { b: "Selling on a DEX uses the market price.", t: "A DEX trade is immediate but pays the market price, which can sit slightly above or below the exchange rate depending on supply and demand." }
    ],
    blocks: [
      {
        h: "Exchange rate vs market price",
        table: {
          head: ["Route", "Rate you get", "Speed"],
          rows: [
            ["Pool instant unstake", "Exchange rate minus any instant fee", "Seconds, if reserve covers it"],
            ["Pool delayed unstake", "Exchange rate", "Epoch boundary, about 2 days"],
            ["DEX swap to SOL", "Market price (premium or discount)", "Seconds"],
            ["Use as collateral / LP", "Exchange rate protects value; market risk in the position", "While open"]
          ]
        }
      },
      {
        h: "Checking the exchange rate",
        p: [
          "Each pool publishes its exchange rate and your LST balance's SOL value. On Solana, tools and explorers show the rate for JitoSOL, mSOL, bSOL. The price in SOL on a DEX can be compared with that rate: for example, if 1 LST = 1.15 SOL at the pool and the DEX shows 1.147, that is a 0.3% discount."
        ],
        code: {
          lines: [
            "# on a stake pool page or wallet",
            "1 LST = X SOL (exchange rate)",
            "yourBalance * X = your SOL-equivalent",
            "",
            "# on a DEX",
            "LST/SOL market price, compare with X",
            "",
            "# unstake: pool page -> Unstake -> instant or delayed ticket"
          ]
        }
      },
      {
        h: "What to watch for",
        p: [
          "A large discount to the exchange rate (several percent) usually means thin liquidity or stress in that pool. Check the pool's status before buying the 'cheap' LST. A premium means demand is pushing the DEX price higher than the redemption value.",
          "Remember that delayed unstake pays at the exchange rate at the time of unstaking/processing — check the pool's rules. Rewards accrue each epoch during the wait for delayed tickets only if the pool includes them."
        ],
        note: "Your cost basis for tax is usually the SOL value at the time you received or sold the LST, not the exchange rate today."
      }
    ],
    faq: [
      { q: "Why is 1 JitoSOL more than 1 SOL?", a: "Staking rewards increase the amount of SOL backing each token. The exchange rate rises over time while the number of tokens you hold stays the same." },
      { q: "Should I unstake my LST at the pool or sell it on a DEX?", a: "Compare the DEX price with the pool's exchange rate. Selling is faster; pool unstake pays the exchange rate minus any fee but may be delayed or require liquidity." },
      { q: "What does a discount on an LST mean?", a: "The market is pricing the LST below its exchange rate, usually due to thin liquidity or concern about the pool. Check pool health before buying." },
      { q: "Do rewards continue while a delayed unstake is pending?", a: "Check the pool's rules. Some pools stop accruing rewards once the delayed unstake is queued; others settle at the rate at processing." }
    ],
    links: [
      { h: "/qa/solana-liquid-staking-jitosol-msol-bsol-compare.html", t: "JitoSOL vs mSOL vs bSOL", d: "How the major Solana liquid staking tokens differ." },
      { h: "/qa/solana-sanctum-lst-price-depeg.html", t: "Sanctum LST price depeg", d: "Why a smaller LST can trade below SOL value and what it means." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked glossary", d: "How staked value and TVL are measured for stake pools." }
    ]
  },
  {
    slug: "solana-kamino-multiply-leverage-liquidation",
    group: "solana",
    date: "2026-12-21",
    tag: "Kamino · Multiply",
    question: "How does Kamino Multiply work, and how do I avoid liquidation on a leveraged position?",
    shortQ: "Kamino Multiply loops a supply deposit and a borrow of the same asset on Kamino Lend to create a leveraged position (for example 2x–5x on SOL or an LST); it is liquidated when the position's health factor falls below 1, usually after a price drop in the collateral against the debt or a rise in the borrowed asset",
    title: "Kamino Multiply: How Leverage Works and Liquidation Risk | AutoCat",
    desc: "Kamino Multiply loops supplying and borrowing the same asset for leverage. The position is liquidated when its health factor drops below 1 after a price move. Keep a buffer.",
    keywords: "kamino multiply, kamino leverage liquidation, kamino multiply health factor, kamino multiply how it works, kamino loop leverage, solana kamino liquidation price, kamino multiply apy",
    lede: "Kamino Multiply is a leveraged looping strategy built on Kamino Lend. The vault supplies an asset (say jitoSOL or SOL) as collateral and borrows the same or a related asset, then supplies the borrowed amount again — repeating to reach a chosen leverage multiple. You earn the supply yield on the full leveraged amount and pay the borrow rate on the debt. If the collateral value falls or the debt grows so that the health factor drops below 1, the position is liquidated.",
    short: [
      { b: "Leverage = looped supply and borrow.", t: "At 2x, half your value is equity and half is borrowed; at 5x, one fifth is equity. The loop multiplies both the yield and the risk." },
      { b: "Health factor below 1 means liquidation.", t: "Health factor is the collateral's liquidation value divided by the debt. A price drop or a higher borrow rate pushes it toward 1." },
      { b: "Choose leverage with a buffer.", t: "Lower leverage survives bigger drops. Check the position's liquidation price and keep it well away from the current price." }
    ],
    blocks: [
      {
        h: "How the loop is built",
        p: [
          "A Multiply vault takes your initial deposit, supplies it to Kamino Lend, borrows against it (up to the collateral's loan-to-value), supplies the borrowed tokens again, and repeats until the target leverage is reached. Each iteration adds supply yield and borrow cost. The net APY is the leveraged supply APY minus the borrow cost on the debt.",
          "The vault keeps a small buffer and the position shows collateral value, debt, health factor and liquidation price. On LST loops, the collateral's SOL exchange rate also moves with staking rewards."
        ],
        code: {
          lines: [
            "# simplified leverage math",
            "leverage = total supplied / equity",
            "equity = total supplied - debt",
            "",
            "# 2x: supply 100, borrow 100, supply again -> 200 supplied, 100 debt",
            "# net value moves ~2x the collateral price (minus borrow cost)",
            "",
            "# liquidation when health factor = collateralValue * liqThreshold / debt < 1"
          ]
        }
      },
      {
        h: "What moves the health factor",
        table: {
          head: ["Event", "Effect on health", "Typical trigger"],
          rows: [
            ["Collateral price falls", "Worse", "SOL or LST drops against the borrowed asset"],
            ["Borrowed asset rises", "Worse on LST/stable loops", "Borrow cost or price changes"],
            ["Borrow rate rises", "Net APY falls; health slowly worse", "High utilisation in the lending market"],
            ["Rewards accrue (LST)", "Slightly better", "Exchange rate grows each epoch"],
            ["Repay / add collateral", "Better", "Manual action in the vault"]
          ]
        }
      },
      {
        h: "Keeping safe",
        p: [
          "Pick a leverage whose liquidation price is far below the current price — for example, a liquidation price 30–40% below spot on a 2x position gives room for normal volatility. Watch the vault's health factor and add collateral or repay if it starts to fall. On volatile LSTs and small caps, lower leverage is safer.",
          "A liquidation usually has a penalty on top of closing the position. Use the vault's simulate/close option to see what you would get back at current prices before you need it."
        ],
        warn: "Looped leverage can be liquidated in a sharp wick even if the price recovers minutes later. The liquidation price is what matters, not the daily close."
      }
    ],
    faq: [
      { q: "How does Kamino Multiply work?", a: "It loops supplying collateral and borrowing against it in Kamino Lend to reach a leverage multiple, earning supply yield on the whole loop and paying borrow interest on the debt." },
      { q: "When is a Kamino Multiply position liquidated?", a: "When its health factor falls below 1, usually because the collateral's price dropped relative to the debt. The liquidation price is shown on the position card." },
      { q: "What leverage should I use on Kamino Multiply?", a: "Whatever keeps the liquidation price far from the current price. Lower leverage (1.5–2x) survives larger drops; higher leverage is liquidated quickly." },
      { q: "Does Multiply still earn if the price is flat?", a: "It earns the leveraged supply APY minus the borrow cost. If the borrow rate is higher than the supply yield, the net APY can be negative." }
    ],
    links: [
      { h: "/qa/solana-kamino-lend-apy-utilization-change.html", t: "Why Kamino Lend APY changes", d: "How utilisation and borrow rates move the supply APY." },
      { h: "/qa/solana-kamino-lend-withdraw-liquidity-error.html", t: "Kamino withdraw liquidity error", d: "Why a withdrawal can fail when the market is fully utilised." },
      { h: "/qa/solana-kamino-lend-borrow-capacity-exceeded.html", t: "Kamino borrow capacity exceeded", d: "Why borrowing can be blocked even with enough collateral." }
    ]
  },
  {
    slug: "solana-kamino-lend-apy-utilization-change",
    group: "solana",
    date: "2026-12-21",
    tag: "Kamino · Lend",
    question: "Why does my Kamino Lend supply APY change every hour?",
    shortQ: "Kamino Lend's supply APY is driven by borrowers' interest and the market's utilisation: when more of the liquidity is borrowed, the borrow rate and your supply APY rise; when borrowers repay, both fall — the APY you see is the current rate, not a fixed yield",
    title: "Why Kamino Lend Supply APY Keeps Changing | AutoCat",
    desc: "Kamino Lend's supply APY moves with utilisation and borrow demand. High utilisation raises rates; repayments lower them. The displayed APY is the current rate applied to your deposit.",
    keywords: "kamino lend apy changing, kamino supply apy, kamino utilization rate, why is kamino apy dropping, kamino lend interest rate, solana lending apy explained, kamino borrow rate",
    lede: "Kamino Lend is a money market: depositors supply tokens to a reserve and borrowers pay interest to borrow them. The rate is set by a curve based on utilisation — the share of the reserve that is borrowed. As utilisation rises toward 100%, the borrow rate climbs steeply to attract deposits and encourage repayment; as borrowers leave, the rate falls. Your supply APY is the borrow rate times utilisation, minus the protocol fee, so it tracks utilisation in real time.",
    short: [
      { b: "APY follows utilisation.", t: "Supply APY = borrow rate × utilisation × (1 − protocol fee). More borrowing means higher rates for lenders." },
      { b: "The rate is variable.", t: "What you see is the current annualised rate, applied continuously as it changes. It can fall or rise within hours." },
      { b: "High APY means high demand.", t: "A very high supply APY usually reflects a market where borrowing is in demand or liquidity is near full, which also means withdrawals may be limited." }
    ],
    blocks: [
      {
        h: "How a reserve sets rates",
        table: {
          head: ["Utilisation", "Borrow rate", "Supply APY", "What it means"],
          rows: [
            ["Low (20%)", "Low", "Low", "Plenty of liquidity, little borrowing demand"],
            ["Mid (60–80%)", "Moderate", "Moderate", "Healthy balance"],
            ["High (90–98%)", "High", "High", "Borrowing near the cap; withdrawals may wait"],
            ["At cap (100%)", "Very high", "High, illiquid", "Almost nothing left to withdraw"]
          ]
        }
      },
      {
        h: "Checking a reserve's numbers",
        p: [
          "On Kamino Lend's market page each reserve shows total supplied, total borrowed, utilisation, the borrow APY and the supply APY. Compare the supply APY against the utilisation — if it jumped, look at whether borrowers came in or the reserve thinned out.",
          "Your deposit earns the supply APY as it changes; there is no lock. The APY you saw when depositing is not guaranteed for tomorrow."
        ],
        code: {
          lines: [
            "# reserve page fields to read",
            "totalSupply / totalBorrowed -> utilization = borrowed / supplied",
            "borrowAPY, supplyAPY, protocolFee",
            "",
            "# supplyAPY ~ borrowAPY * utilization * (1 - protocolFee)",
            "# rewards, if any, are shown as a separate APR"
          ]
        }
      },
      {
        h: "Strategy implications",
        p: [
          "Chasing the highest supply APY across markets means moving into reserves near full utilisation — where withdrawing can fail until borrowers repay. Keep some liquidity elsewhere or in a lower-utilisation reserve if you may need the funds soon.",
          "For long-term deposits, a moderate-utilisation reserve with steady demand and decent rewards often gives a more predictable return than a spiking one."
        ],
        warn: "An APY above market norms for a long time may signal borrowers taking risk or a reward token payment whose price can fall. Check where the yield comes from."
      }
    ],
    faq: [
      { q: "Why does Kamino Lend APY change?", a: "The rate is based on real-time utilisation of each reserve. When borrowing demand rises or liquidity falls, the borrow and supply rates rise; when borrowers repay, they fall." },
      { q: "Is my Kamino supply APY fixed?", a: "No. You earn the current supply rate while your deposit is in the market; it changes with utilisation and is not locked in." },
      { q: "Why is my Kamino APY lower than yesterday?", a: "Probably utilisation fell — borrowers repaid or new deposits came in — or a reward emissions program changed. Check the reserve's utilisation and reward rows." },
      { q: "Can I withdraw from Kamino Lend at any time?", a: "Usually yes, up to the liquidity available in the reserve. If utilisation is very high, a withdrawal larger than the idle liquidity can fail until borrowers repay." }
    ],
    links: [
      { h: "/qa/solana-kamino-lend-withdraw-liquidity-error.html", t: "Kamino withdraw liquidity error", d: "Why a withdrawal fails when a reserve is nearly fully borrowed." },
      { h: "/qa/solana-kamino-lend-borrow-capacity-exceeded.html", t: "Kamino borrow cap exceeded", d: "Why borrowing can hit a cap even with sufficient collateral." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor", d: "How another Solana lending protocol measures health and borrow limits." }
    ]
  },
  {
    slug: "solana-kamino-points-rewards-check",
    group: "solana",
    date: "2026-12-21",
    tag: "Kamino · Rewards",
    question: "How do Kamino points work, and where can I see or claim them?",
    shortQ: "Kamino points are off-chain accounting attached to your wallet's activity in Kamino (supplying, borrowing, Multiply, liquidity), shown in the Kamino app's points dashboard and converted to airdrops or season rewards at Kamino's discretion — they are not tokens you can transfer, and claiming happens only when Kamino announces a distribution",
    title: "Kamino Points: How They Are Earned and Where to Check | AutoCat",
    desc: "Kamino points track wallet activity in Kamino and appear in the app's points dashboard. They are off-chain, not transferable, and only become rewards when Kamino announces a distribution.",
    keywords: "kamino points check, kamino points how to earn, kamino airdrop season, kamino points dashboard, kamino season rewards claim, kamino points value, solana kamino rewards",
    lede: "Many Solana DeFi protocols run points programs to reward usage ahead of token distributions or seasons. Kamino's points are recorded off chain against your wallet based on activity in its lending markets, vaults and Multiply: deposits, borrows, LP and sometimes specific assets earn at different multipliers. They are not a token, have no guaranteed value, and are converted only when Kamino announces a season or airdrop.",
    short: [
      { b: "Points are tied to your wallet.", t: "Kamino credits points to the wallet address that used the product — supplying, borrowing, Multiply, vaults. Using a different wallet splits the points." },
      { b: "They are not a tradable token.", t: "Points cannot be transferred or sold. Their value depends on Kamino's later distribution decisions." },
      { b: "Check the official dashboard only.", t: "See your points inside the Kamino app's points or season page for the connected wallet. Claims, when offered, happen there." }
    ],
    blocks: [
      {
        h: "What typically earns points",
        table: {
          head: ["Activity", "Usually earns", "Notes"],
          rows: [
            ["Supply to Lend", "Points per value per time", "Different reserves may have multipliers"],
            ["Borrow", "Points on borrow", "Borrowers often earn to balance lenders"],
            ["Multiply vaults", "Points on position", "Leveraged positions may earn more"],
            ["Liquidity vaults", "Points on deposit", "Some vaults have boost programs"],
            ["Specific assets", "Boosts", "Campaigns can change which assets qualify"]
          ]
        }
      },
      {
        h: "Checking and claiming",
        p: [
          "Connect the wallet you used in the Kamino app and open its Points / Seasons page. It shows points by product or campaign. When a distribution happens, Kamino announces eligibility and a claim page inside the app; you sign a transaction to claim tokens to that wallet.",
          "Points snapshots can exclude wallets that farmed with wash activity; using the product normally is the safest way to keep eligibility."
        ],
        code: {
          lines: [
            "# check",
            "app.kamino.finance -> connect wallet -> Points / Seasons",
            "",
            "# claim (only if Kamino announces a distribution)",
            "claim page -> check eligible wallet -> sign claim transaction",
            "",
            "# claiming costs only a network fee; no need to send seed phrase anywhere"
          ]
        }
      },
      {
        h: "Safety",
        p: [
          "Points programs attract phishing sites. Use the official Kamino domain and check the URL before connecting. A 'claim Kamino points' site reached from an ad, DM or search ad is often a drainer that asks for a signature or approval.",
          "Points speculation is not a reason to take excessive leverage: losing collateral on Multiply to earn points costs more than the points may be worth."
        ],
        warn: "No Kamino claim ever needs your seed phrase or a blanket approval. A claim is a simple transaction from your wallet."
      }
    ],
    faq: [
      { q: "How do I check my Kamino points?", a: "Open the official Kamino app, connect the wallet you used, and view the Points or Seasons page. Points are tied to that wallet's activity." },
      { q: "Are Kamino points a token I can sell?", a: "No. They are off-chain accounting that may convert to rewards at a future distribution. They cannot be transferred or sold today." },
      { q: "How do I claim Kamino season rewards?", a: "Only when Kamino announces a distribution. Open the claim page inside the official app, check the eligible wallet, and sign the claim transaction." },
      { q: "Do points expire or reset?", a: "Kamino's campaigns define seasons and snapshots. Check the current season page for the active period and eligibility rules." }
    ],
    links: [
      { h: "/qa/solana-kamino-multiply-leverage-liquidation.html", t: "Kamino Multiply liquidation", d: "The leverage risk you take when farming points on Multiply." },
      { h: "/qa/solana-kamino-vault-withdraw-paused.html", t: "Kamino vault withdraw paused", d: "Why a Kamino vault withdrawal can wait or pause." },
      { h: "/qa/solana-marginfi-points-rewards-claim.html", t: "MarginFi points and rewards", d: "How another Solana lender's points and claim process works." }
    ]
  },

  {
    slug: "solana-solend-save-rebrand-withdraw",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Lending",
    question: "Solend is now Save — how do I withdraw my deposit from the old Solend app?",
    shortQ: "Solend rebranded to Save but the on-chain lending program and its pools are the same accounts; open the official Save app (save.finance or the domain Save uses), connect the wallet that made the deposit, find the pool, and withdraw — the old Solend domain may redirect or be a phishing risk, so check the URL carefully",
    title: "Solend Rebranded to Save: How to Withdraw Your Deposit | AutoCat",
    desc: "Solend is now Save, with the same on-chain program and pools. Connect the original wallet in the official Save app, open the pool and withdraw; check the domain carefully.",
    keywords: "solend now save, solend rebrand save withdraw, solend withdraw deposit, save finance solana lending, solend old site withdraw, solana solend pool withdraw, solend migrated save",
    lede: "Solend changed its name to Save, but a rebrand does not move your money: the lending program and its pools live on Solana and are still controlled by the same program. Your deposit is in the reserve you supplied to, in the pool you chose. To withdraw you connect the wallet that made the deposit to the official Save app, pick the same pool and reserve, and withdraw — subject to the reserve's available liquidity.",
    short: [
      { b: "The deposit is on chain, not in the app.", t: "A rebrand changes the website. Your tokens sit in the Solend/Save program accounts in the pool you supplied to." },
      { b: "Use the official Save app.", t: "Open the official Save domain or its verified app link, connect the original wallet, find the pool and choose Withdraw." },
      { b: "Withdrawals need idle liquidity.", t: "If borrowers have taken most of the reserve, a large withdrawal may wait until liquidity returns — the same rule as before." }
    ],
    blocks: [
      {
        h: "Finding your deposit",
        p: [
          "Connect the wallet that supplied the tokens. Save's dashboard lists your supply positions across pools (Main Pool, Turbo or isolated pools as they exist). If you supplied to an isolated pool, select that pool first — the reserves and liquidity are per pool.",
          "If a position does not show, check that you are connected with the same wallet, and whether the position is in a pool the new app lists under a different tab."
        ],
        table: {
          head: ["Where to look", "What you see", "Action"],
          rows: [
            ["Main pool dashboard", "Your supply balance", "Withdraw from the reserve"],
            ["Isolated / other pools", "Position inside that pool", "Switch pool, then withdraw"],
            ["Nothing showing", "Wrong wallet or wrong pool", "Reconnect the original wallet; check each pool"],
            ["Withdraw disabled", "Reserve utilisation high", "Withdraw what is idle or wait for repayment"]
          ]
        }
      },
      {
        h: "Withdrawing",
        p: [
          "Choose the reserve, click Withdraw, enter the amount (or Max) and sign the transaction. The tokens arrive in your wallet's token account; the cToken/obligation position reduces. A full withdrawal closes your supply position in that reserve."
        ],
        code: {
          lines: [
            "# flow",
            "official Save app -> connect wallet -> select pool",
            "-> reserve -> Withdraw -> amount -> approve transaction",
            "",
            "# verify the wallet has the tokens after the transaction confirms",
            "# (the deposit was always on chain; the app only reads it)"
          ]
        }
      },
      {
        h: "Staying safe after a rebrand",
        p: [
          "Rebrands are a phishing opportunity: fake 'Solend migration' or 'Save claim' sites appear in search ads and messages. Type the official domain yourself or use a bookmark; never connect from a link someone sent you claiming you must migrate or lose funds.",
          "There is no need to 'migrate' a Solend deposit to Save. The underlying program holds it; any site asking for a seed phrase or a new approval to migrate is a scam."
        ],
        warn: "A site that says 'Solend is shutting down, migrate now' and asks for a wallet signature or seed phrase is a drainer. Your deposit stays on chain and withdrawable from the official app."
      }
    ],
    faq: [
      { q: "Is my Solend deposit safe after the Save rebrand?", a: "Yes — the deposit is on chain in the same lending program and pools. The rebrand only changed the name and the app." },
      { q: "How do I withdraw from Solend now that it's Save?", a: "Open the official Save app, connect the wallet that made the deposit, choose the pool and reserve, and use Withdraw. It is the same on-chain position." },
      { q: "Do I need to migrate my Solend position to Save?", a: "No. There is no migration step needed for deposits; any site demanding one is likely a scam." },
      { q: "Why can't I withdraw my full deposit?", a: "The reserve may be highly utilised. Withdraw what is idle or wait for borrowers to repay." }
    ],
    links: [
      { h: "/qa/solana-kamino-lend-withdraw-liquidity-error.html", t: "Lending withdraw liquidity error", d: "Why a large withdrawal can fail when a reserve is fully borrowed." },
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor", d: "How another Solana lender computes borrow limits and health." },
      { h: "/guides/how-to-revoke-solana-token-approvals.html", t: "Revoke old approvals", d: "Clear approvals left on apps you no longer use after a migration." }
    ]
  },
  {
    slug: "solana-drift-funding-rate-payments",
    group: "solana",
    date: "2026-12-21",
    tag: "Drift · Funding",
    question: "How do Drift's funding rate payments work, and who pays whom?",
    shortQ: "On Drift, when the perpetual price trades above the spot index, longs pay shorts a funding payment (and shorts pay longs when it trades below), settled periodically — usually hourly — so the perp price stays near the index; your position's funding is shown in the position panel",
    title: "Drift Funding Rate: Who Pays Whom and When | AutoCat",
    desc: "Drift funding keeps perp prices near spot: when the perp is above index, longs pay shorts; when below, shorts pay longs. Payments settle periodically, typically hourly, on open positions.",
    keywords: "drift funding rate, drift protocol funding payment, drift perp funding hourly, solana perp funding rate, who pays funding drift, drift trade funding explained, drift index price",
    lede: "A perpetual futures contract has no expiry, so the exchange uses funding payments to keep its price near the underlying spot price. On Drift, the market price comes from a vAMM (virtual AMM) and is compared with an oracle index price. When the vAMM price is above the index, longs pay shorts; when below, shorts pay longs. Drift settles funding periodically — the rate is computed from the price difference and applied to the notional value of open positions.",
    short: [
      { b: "Longs pay when perp > spot.", t: "If the perp trades above the index price, longs pay shorts to pull the price down toward spot. Below index, the direction reverses." },
      { b: "Funding is on notional, not margin.", t: "The payment is a rate times the position's size. With leverage the notional is large, so funding scales with the position size." },
      { b: "Check the position panel.", t: "Drift shows the current funding rate, the next funding time and your accrued funding in the position details." }
    ],
    blocks: [
      {
        h: "The mechanism",
        table: {
          head: ["Perp price vs index", "Who pays", "Effect"],
          rows: [
            ["Perp above index", "Longs pay shorts", "Discourages longs, pulls perp down"],
            ["Perp below index", "Shorts pay longs", "Discourages shorts, pulls perp up"],
            ["Perp at index", "Little or no funding", "Market balanced"]
          ]
        }
      },
      {
        h: "How much it costs",
        p: [
          "Funding payment = funding rate × position notional. A rate of 0.01% per hour on a 10 SOL position is 0.001 SOL per hour to the paying side. Over a day that adds up; on a crowded side the rate can be much higher. The rate is derived from the premium of the vAMM price over the index (a percentage of the difference, capped) and updates on Drift's schedule.",
          "Drift's funding is part of the position's PnL: a long in a crowded market loses funding while the price is flat, just like a borrow fee on a pooled perp venue."
        ],
        code: {
          lines: [
            "# approximate funding cost",
            "funding = rate * notional * periods",
            "# 10 SOL notional, 0.01% per hour -> 0.001 SOL/hour",
            "",
            "# check the live rate and next funding time in the Drift position panel",
            "# funding stops accruing when the position is closed"
          ]
        }
      },
      {
        h: "Trading with funding in mind",
        p: [
          "If you plan to hold a position for days, include expected funding in your break-even. A crowded long side (positive funding) makes holding longs expensive; being on the receiving side of funding can offset some cost but means you are trading against the crowd.",
          "Funding changes with the market. Check it in the position details, especially before holding through a volatile period when one side gets crowded."
        ],
        warn: "High positive funding on a long is a signal that many traders are positioned the same way. It also costs you every hour while the price is flat."
      }
    ],
    faq: [
      { q: "Who pays funding on Drift?", a: "When the perp price trades above the oracle index, longs pay shorts. When it trades below the index, shorts pay longs." },
      { q: "How often is funding paid on Drift?", a: "Drift computes and settles funding on a periodic schedule (typically hourly). The next funding time and current rate are shown in the position panel." },
      { q: "Is funding charged on my margin or on the position size?", a: "On the position's notional size. With leverage, the notional is several times your margin, so funding is charged on the larger amount." },
      { q: "Does funding stop when I close the position?", a: "Yes. Funding accrues only while the position is open, so closing the position ends further funding payments." }
    ],
    links: [
      { h: "/qa/solana-drift-subaccount-transfer-collateral.html", t: "Drift subaccounts", d: "How Drift subaccounts hold collateral and positions and how to move funds." },
      { h: "/qa/solana-jupiter-perps-borrow-fee-funding.html", t: "Jupiter Perps borrow fee", d: "How the pooled perp venue charges an hourly borrow fee instead of funding." },
      { h: "/qa/solana-drift-perp-margin-liquidation.html", t: "Drift liquidation and margin", d: "How Drift calculates margin and liquidates positions." }
    ]
  },
  {
    slug: "solana-drift-subaccount-transfer-collateral",
    group: "solana",
    date: "2026-12-21",
    tag: "Drift · Subaccounts",
    question: "How do I create a Drift subaccount and move collateral between mine?",
    shortQ: "Drift keeps each trading account — called a subaccount — separate, holding its own collateral and positions; in the Drift app create a new subaccount, deposit into it, or use the transfer function to move collateral between subaccounts of the same wallet — each subaccount is isolated for margin and liquidation",
    title: "Drift Subaccounts: Create, Deposit and Move Collateral | AutoCat",
    desc: "A Drift subaccount is an isolated trading account with its own collateral and positions. Create one in the Drift app and transfer collateral between subaccounts that share the same authority wallet.",
    keywords: "drift subaccount, drift protocol subaccounts, drift transfer collateral, how to create drift account, drift subaccount isolated margin, solana drift subaccounts explained, drift deposit wrong account",
    lede: "Drift uses accounts (subaccounts) to separate trading. Each subaccount has its own collateral, positions and margin, and is identified by a number under your authority wallet. That isolation is useful: a risky trade in one subaccount cannot liquidate a conservative position in another. Creating one and moving collateral are separate actions in the app, and you must be on the right subaccount when you trade or withdraw.",
    short: [
      { b: "One wallet, several trading accounts.", t: "Your wallet authority can own multiple Drift subaccounts (numbered). Each has its own balance, positions and PnL." },
      { b: "Subaccounts are isolated for margin.", t: "Liquidation is calculated per subaccount. Losses in one do not draw on collateral in another." },
      { b: "Transfers move collateral between them.", t: "Drift's transfer function moves collateral from one subaccount to another without leaving the protocol." }
    ],
    blocks: [
      {
        h: "Creating and using subaccounts",
        p: [
          "In the Drift app, open the account selector and choose New Subaccount; confirm the transaction and the new subaccount appears. Switch to it before depositing or trading. Deposit USDC (Drift's main collateral) into the subaccount you want to trade from.",
          "If you deposited into the wrong subaccount, open the transfer option: choose the source and destination subaccounts, the amount, and sign. The funds move within Drift; no withdrawal to your wallet is needed."
        ],
        table: {
          head: ["Action", "Where", "What it does"],
          rows: [
            ["New subaccount", "Account selector → New", "Creates an empty isolated trading account"],
            ["Deposit", "Deposit button on active subaccount", "Adds collateral to the active subaccount"],
            ["Transfer between subaccounts", "Transfer option", "Moves collateral between your subaccounts"],
            ["Withdraw", "Withdraw button on active subaccount", "Sends collateral back to your wallet"],
            ["Switch", "Account selector", "Changes which subaccount the app shows"]
          ]
        }
      },
      {
        h: "Why a trade or withdrawal looks wrong",
        p: [
          "The most common mistake is being on a different subaccount than the one holding the funds. A zero balance or no position usually means the active subaccount is empty rather than the deposit having failed. Switch subaccounts and look again.",
          "Liquidation is per subaccount, so a large gain or loss in one does not show in another's equity. Use the account selector to check each one."
        ],
        code: {
          lines: [
            "# checklist when balance seems missing",
            "1. which subaccount is selected?  (selector at top)",
            "2. switch through subaccounts and check balances",
            "3. was the deposit sent to another wallet's Drift account?",
            "4. use Transfer to move funds between your own subaccounts"
          ]
        }
      },
      {
        h: "Good practice",
        p: [
          "Use separate subaccounts for different strategies (for example a hedge and a directional trade) so margin is isolated. Keep track of subaccount numbers — the app shows them, and each has its own position history.",
          "A subaccount cannot move funds to another wallet's Drift account through the internal transfer; that requires a withdrawal and a deposit."
        ],
        warn: "If you deposited to a Drift account that is not yours (wrong wallet connected), only that account's owner can withdraw. Check the active wallet before depositing."
      }
    ],
    faq: [
      { q: "What is a Drift subaccount?", a: "An isolated trading account under your wallet, with its own collateral, positions and margin. A wallet can own several." },
      { q: "How do I move collateral between Drift subaccounts?", a: "Use the app's Transfer function, select the source and destination subaccounts and the amount, and sign the transaction." },
      { q: "Why is my Drift balance zero?", a: "Often the app is showing a different subaccount. Switch through your subaccounts to find the one holding the collateral." },
      { q: "Does a loss in one Drift subaccount affect another?", a: "No. Margin and liquidation are calculated per subaccount; collateral in another subaccount is isolated." }
    ],
    links: [
      { h: "/qa/solana-drift-deposit-not-credited-account.html", t: "Drift deposit not credited", d: "Why a deposit may not show until the account is initialised or you are on the right subaccount." },
      { h: "/qa/solana-drift-funding-rate-payments.html", t: "Drift funding rate payments", d: "Who pays funding and how it accrues on open positions." },
      { h: "/qa/solana-drift-perp-margin-liquidation.html", t: "Drift margin and liquidation", d: "How Drift calculates margin and liquidates a perp position." }
    ]
  },
  {
    slug: "solana-marginfi-points-rewards-claim",
    group: "solana",
    date: "2026-12-21",
    tag: "MarginFi · Rewards",
    question: "How do I check and claim MarginFi points or rewards?",
    shortQ: "MarginFi (now Project 0) credits points and rewards to the wallet that supplied or borrowed in the app; check them on the official points/portfolio page for the connected wallet and claim any available rewards from the official app — never from a link in a message or an ad",
    title: "MarginFi (Project 0) Points: Check and Claim Rewards | AutoCat",
    desc: "MarginFi points are tied to the wallet that used the protocol. Check them on the official app's points page, and claim any distribution inside the app by signing a transaction.",
    keywords: "marginfi points claim, marginfi rewards check, project 0 marginfi points, marginfi points dashboard, solana marginfi airdrop, marginfi points how to earn, marginfi claim reward",
    lede: "MarginFi — which has rebranded as Project 0 — runs a points and rewards program for lending and borrowing activity. Points are recorded off chain against your wallet and shown in the app's points page; when the protocol distributes a reward, a claim becomes available inside the official app for eligible wallets. Points are not a transferable token and their value depends on the distribution.",
    short: [
      { b: "Points follow the wallet.", t: "MarginFi credits points to the wallet that supplied or borrowed. Multiple wallets split the points." },
      { b: "Check in the official app.", t: "Connect your wallet on the official MarginFi / Project 0 domain and open the points or rewards page to see your balance." },
      { b: "Claims happen only when announced.", t: "When a distribution is live, a claim button appears in the app; the claim is a transaction you sign." }
    ],
    blocks: [
      {
        h: "What usually earns points",
        table: {
          head: ["Activity", "Earns points", "Notes"],
          rows: [
            ["Supply collateral", "Yes, per value per time", "Different assets may have multipliers"],
            ["Borrow", "Yes", "Borrowing earns to balance the market"],
            ["Liquidity / vaults", "Often", "Depends on the campaign"],
            ["Referrals", "Sometimes", "Campaign-specific; read the official rules"]
          ]
        }
      },
      {
        h: "Checking and claiming",
        p: [
          "Open MarginFi's official app, connect the wallet you used, and find the Points or Rewards tab. If a claim is live, the app shows the amount and a Claim button; sign the transaction and the tokens arrive in your wallet. Confirm the transaction on an explorer."
        ],
        code: {
          lines: [
            "# check",
            "official MarginFi / Project 0 app -> connect wallet -> Points / Rewards",
            "",
            "# claim",
            "Claim -> sign transaction -> verify tokens in wallet / explorer",
            "",
            "# points are off-chain until a distribution is announced"
          ]
        }
      },
      {
        h: "Safety first",
        p: [
          "Phishing pages imitating points claims are common. Reach the app from a bookmark or a link you verified, not from a DM, Telegram message or search ad. A real claim never asks for your seed phrase or a broad token approval.",
          "If you see an 'approve' or 'set authority' request when claiming, stop — a claim should only transfer reward tokens to you."
        ],
        warn: "Any site offering to 'migrate your MarginFi points' for a fee or a signature is a scam. Points are tied to your wallet and claimed only in the official app."
      }
    ],
    faq: [
      { q: "How do I check my MarginFi points?", a: "Open the official MarginFi (Project 0) app, connect the wallet you used, and look at the Points or Rewards page." },
      { q: "Are MarginFi points a token I can sell?", a: "No. They are off-chain accounting that may convert to rewards when the protocol announces a distribution." },
      { q: "How do I claim MarginFi rewards?", a: "When a distribution is live, open the official app with the eligible wallet and sign the claim transaction shown." },
      { q: "Why did I get fewer points than expected?", a: "Points depend on the assets you used, their multipliers and the time held; campaigns and snapshots also change. Check the current campaign rules in the app." }
    ],
    links: [
      { h: "/qa/solana-marginfi-health-factor-borrow-limit.html", t: "MarginFi health factor", d: "How MarginFi measures health and limits borrowing." },
      { h: "/qa/solana-marginfi-withdraw-collateral-health.html", t: "MarginFi withdraw collateral", d: "Why withdrawing collateral fails when a borrow is open." },
      { h: "/qa/solana-kamino-points-rewards-check.html", t: "Kamino points and rewards", d: "How another Solana lender's points program works." }
    ]
  },
  {
    slug: "solana-jito-restaking-vrt-explained",
    group: "solana",
    date: "2026-12-21",
    tag: "Jito · Restaking",
    question: "What is Jito Restaking and a VRT token, and how do I get my restaked SOL back?",
    shortQ: "Jito Restaking lets you deposit staked assets (like JitoSOL or SOL) into vaults operated by Jito and operators, and you receive a Vault Receipt Token (VRT) representing your share; withdrawing means burning the VRT and deactivating, which has a cooldown before the assets are released",
    title: "Jito Restaking and VRT Tokens: How Restaking and Withdrawal Work | AutoCat",
    desc: "Jito Restaking deposits staked assets into vaults and returns a Vault Receipt Token (VRT) for your share. Withdrawing burns the VRT and deactivates stake, which has a cooldown.",
    keywords: "jito restaking vrt, jito restaking explained, vault receipt token, jito restaking withdraw cooldown, solana restaking, jito vault receipt token, how to unstake jito restaking",
    lede: "Restaking means putting staked assets to work securing additional services (on Solana, NCNs or node consensus networks) through operators, while still earning the underlying staking reward. Jito Restaking organises this with vaults: you deposit an asset such as JitoSOL or staked SOL, the vault holds it and delegates to operators selected by the vault, and you receive a Vault Receipt Token (VRT) that represents your share of the vault. The VRT's value grows with rewards and can be held, transferred or used in DeFi depending on the vault.",
    short: [
      { b: "You deposit an asset and receive a VRT.", t: "The VRT is a receipt for your share of the vault. Its exchange rate reflects the assets and rewards in that vault." },
      { b: "Operators and NCNs earn the extra rewards.", t: "The vault delegates the assets to operators that secure additional services; extra rewards come with extra risk (slashing or operator performance)." },
      { b: "Withdrawing has a cooldown.", t: "To exit you burn or redeem the VRT and the vault deactivates the underlying stake, which takes time to be released." }
    ],
    blocks: [
      {
        h: "The parts of a restaking position",
        table: {
          head: ["Term", "What it is", "What it means for you"],
          rows: [
            ["Vault", "A program holding your deposited assets and delegating them", "Your assets sit in the vault, not in your wallet"],
            ["VRT (Vault Receipt Token)", "A token representing your share of the vault", "Held in your wallet; value grows with vault rewards"],
            ["Operator", "Runs the restaked services for the vault", "Operator performance affects rewards and risk"],
            ["NCN", "The additional service being secured", "Extra rewards come with slashing or downtime risk"],
            ["Cooldown", "The wait after requesting withdrawal", "Stake deactivates before assets are released"]
          ]
        }
      },
      {
        h: "Depositing and exiting",
        p: [
          "In the Jito Restaking app, pick a vault, review its asset, operator set, fee and reward profile, and deposit. You receive the VRT in your wallet. To exit, use the withdrawal flow: the VRT is burned or escrowed and the vault deactivates the corresponding stake; when the cooldown completes, the assets are claimable.",
          "While the withdrawal is pending, check whether rewards still accrue for the activating period. The app shows the ticket and the expected completion epoch."
        ],
        code: {
          lines: [
            "# flow",
            "restaking app -> choose vault -> deposit asset -> receive VRT",
            "",
            "# exit",
            "vault -> withdraw -> burn/redeem VRT -> cooldown (stake deactivation)",
            "-> claim assets after the cooldown completes",
            "",
            "# check the vault page for the current cooldown and fees"
          ]
        }
      },
      {
        h: "Risks to understand",
        p: [
          "Restaking adds risks on top of staking: operator slashing if the extra services penalise misbehaviour, smart-contract risk in the vault program, and liquidity risk during the cooldown. Extra rewards are compensation for those risks.",
          "A VRT can be traded on a DEX if a market exists, sometimes at a discount to its vault value when holders want out faster than the cooldown. That price is the market's view of the wait and the risk."
        ],
        warn: "Do not assume a VRT is redeemable instantly. The cooldown is real; if you might need the SOL quickly, keep enough outside restaking."
      }
    ],
    faq: [
      { q: "What is a VRT in Jito Restaking?", a: "A Vault Receipt Token — a token representing your share of a restaking vault. You receive it when you deposit and redeem it when you exit." },
      { q: "Why can't I withdraw my restaked assets immediately?", a: "The vault has to deactivate the underlying stake, which takes a cooldown before the assets are released. The app shows a pending ticket until then." },
      { q: "Is Jito Restaking the same as JitoSOL?", a: "No. JitoSOL is a liquid staking token for ordinary staking. Restaking puts staked assets into vaults that secure additional services through operators and pays extra rewards with extra risk." },
      { q: "Can I sell my VRT instead of waiting?", a: "If a DEX market exists for that VRT, yes — usually at a price that reflects the cooldown and risk. Otherwise you wait for the withdrawal to complete." }
    ],
    links: [
      { h: "/qa/solana-jito-restaking-vault-withdraw-delay.html", t: "Jito Restaking vault withdrawal delay", d: "Why a vault withdrawal cannot be claimed right away and what the cooldown means." },
      { h: "/qa/solana-jito-sol-unstake-delayed-ticket.html", t: "Jito SOL unstake ticket", d: "How an epoch-boundary unstake works for JitoSOL itself." },
      { h: "/qa/solana-liquid-staking-jitosol-msol-bsol-compare.html", t: "JitoSOL, mSOL and bSOL compared", d: "How the liquid staking tokens differ from restaking vaults." }
    ]
  },

  {
    slug: "solana-sanctum-infinity-lst-explained",
    group: "solana",
    date: "2026-12-21",
    tag: "Sanctum · Infinity",
    question: "What is Sanctum Infinity (INF), and how does it hold many Solana LSTs in one token?",
    shortQ: "Sanctum Infinity is a liquidity pool token that holds a basket of Solana liquid staking tokens; you deposit any supported LST (or SOL) and receive INF, which represents a share of the whole basket and can be swapped or redeemed for an LST at the pool price",
    title: "Sanctum Infinity (INF) Explained: The LST Basket Token | AutoCat",
    desc: "Sanctum Infinity (INF) is a pool token backed by a basket of Solana liquid staking tokens. Deposit any supported LST or SOL to mint INF; redeem or swap out for an LST at the pool rate.",
    keywords: "sanctum infinity, sanctum inf token, sanctum lst basket, sanctum infinity explained, how to mint inf sanctum, sanctum infinity redeem, solana lst liquidity pool",
    lede: "Solana has dozens of liquid staking tokens, most with thin markets. Sanctum's Infinity pool gathers many of them into one liquidity pool and issues INF, a token representing a share of that basket. You can deposit any supported LST (or SOL, which becomes an LST) and mint INF at the pool's rate, or redeem INF for one of the LSTs in the basket. INF's value in SOL is the weighted value of all the LSTs it holds.",
    short: [
      { b: "INF is a share of an LST basket.", t: "The Infinity pool holds many LSTs. INF is the pool's own token; its price in SOL reflects the combined value of the basket." },
      { b: "Deposit an LST or SOL, get INF.", t: "Sanctum mints INF at the pool's exchange rate. You can also redeem INF for one of the LSTs held, within the pool's liquidity." },
      { b: "It gives small LSTs liquidity.", t: "A long-tail LST can be swapped through Infinity without waiting for a direct market, at a small fee and price impact." }
    ],
    blocks: [
      {
        h: "How Infinity is built",
        table: {
          head: ["Thing", "What it is", "How it moves"],
          rows: [
            ["Infinity pool", "A pool holding many LSTs and SOL", "Rebalanced as users deposit and redeem"],
            ["INF token", "Receipt for a share of the pool", "Value in SOL follows the basket"],
            ["Deposit", "Any supported LST or SOL", "Mints INF at the pool rate"],
            ["Redeem / swap", "INF to a chosen LST or SOL", "Paid from pool liquidity; has fees and impact"],
            ["Router", "Sanctum's swap router for LSTs", "Routes through Infinity and other pools"]
          ]
        }
      },
      {
        h: "Using it",
        p: [
          "In Sanctum's app, choose Infinity, select the LST you want to deposit (or SOL) and the amount, and review the INF you will receive. To exit, swap INF to the LST or SOL you want. The IF (Infinity) pool charges a small fee; large swaps can have price impact if a particular LST in the basket is thin.",
          "Some DeFi protocols accept INF as collateral or in pools. Check the liquidity of INF itself before relying on a fast exit."
        ],
        code: {
          lines: [
            "# flow (Sanctum app)",
            "Infinity -> deposit LST or SOL -> receive INF",
            "swap INF -> choose output LST / SOL -> review rate and fee",
            "",
            "# INF value in SOL ~ value of the LST basket it represents",
            "# compare with the exchange rates of the underlying LSTs"
          ]
        }
      },
      {
        h: "Risks",
        p: [
          "INF carries the risks of every LST in its basket — each has its own stake-pool operator and smart-contract risk — plus the Sanctum pool's own contract risk. A problem with one large LST in the basket affects INF's value.",
          "A discount of INF to its basket value means the market is pricing risk or liquidity, not free money. Check the pool composition and the LST exchange rates."
        ],
        note: "INF's price in the market is set by traders; its redemption value is the basket. The gap between them is usually small on deep pools and wider on thin ones."
      }
    ],
    faq: [
      { q: "What is Sanctum Infinity?", a: "A liquidity pool that holds a basket of Solana liquid staking tokens and issues INF, a token representing a share of that basket." },
      { q: "How do I get INF?", a: "Deposit a supported LST or SOL into the Infinity pool in the Sanctum app and you receive INF at the pool's rate." },
      { q: "Can I redeem INF for SOL or a specific LST?", a: "Yes. In the app you can swap INF to an LST or SOL at the pool rate, subject to liquidity, fees and price impact." },
      { q: "Is INF safer than a single LST?", a: "It diversifies operator and pool risk across many LSTs but adds the Sanctum pool's own smart-contract risk. It is not risk-free." }
    ],
    links: [
      { h: "/qa/solana-sanctum-lst-infinity-swap.html", t: "Sanctum Infinity swap delay", d: "Why an Infinity swap or withdrawal can take longer than expected." },
      { h: "/qa/solana-sanctum-lst-price-depeg.html", t: "Sanctum LST price depeg", d: "Why a small LST can trade below its SOL value." },
      { h: "/qa/solana-liquid-staking-jitosol-msol-bsol-compare.html", t: "JitoSOL, mSOL and bSOL compared", d: "How major liquid staking tokens differ from a basket token like INF." }
    ]
  },
  {
    slug: "solana-marinade-native-staking-auction",
    group: "solana",
    date: "2026-12-21",
    tag: "Marinade · Native",
    question: "What is Marinade Native staking, and why is it described as an auction?",
    shortQ: "Marinade Native delegates your SOL directly to a set of validators chosen by Marinade's stake auction, which allocates stake to validators that bid the best terms; you keep native staked SOL (no liquid token) and unstake through a delayed process at the epoch boundary",
    title: "Marinade Native Staking: How the Stake Auction Works | AutoCat",
    desc: "Marinade Native stakes your SOL natively with validators picked by Marinade's auction, which favours validators offering the best terms. You get native stake, not mSOL, with epoch-based unstaking.",
    keywords: "marinade native staking, marinade stake auction, marinade native vs msol, marinade native unstake, solana stake auction, marinade native how it works, marinade validator selection",
    lede: "Marinade offers two products: mSOL, a liquid staking token, and Marinade Native, which stakes your SOL directly through Marinade's validator set and stake auction. The auction is Marinade's mechanism for distributing stake among validators: validators bid to receive stake, and Marinade directs delegation toward those offering the best terms for stakers. With Native you keep a native stake position rather than a tradable token, so you stay in plain SOL.",
    short: [
      { b: "Native means real stake, not a token.", t: "Your SOL is delegated to validators in Marinade's set. You do not receive mSOL; your position is a stake account managed by Marinade's program." },
      { b: "The auction picks validators.", t: "Validators compete to receive stake by offering terms. Marinade's auction allocates delegation to the best, spreading stake across many validators." },
      { b: "Unstaking waits for the epoch.", t: "Exiting deactivates stake, which takes effect at the epoch boundary — typically up to about two days — then the SOL is withdrawable." }
    ],
    blocks: [
      {
        h: "How the auction allocates stake",
        p: [
          "Marinade runs a periodic auction where validators bid (for example by sharing a portion of rewards or commission terms). The winning validators receive delegation from the pool. Because stake is spread across many validators, no single operator controls the stake and the staker gets the native staking rewards minus Marinade's fee.",
          "For you the process is invisible: you deposit SOL into Marinade Native and the program handles the delegation, rebalancing and validator selection."
        ],
        table: {
          head: ["Feature", "Marinade Native", "mSOL"],
          rows: [
            ["What you hold", "Native staked SOL position", "mSOL liquid token"],
            ["Tradable", "No (unstake to exit)", "Yes, on DEXs"],
            ["Validator selection", "Marinade auction", "Marinade stake pool"],
            ["Unstake time", "Epoch boundary", "Instant buffer or delayed"],
            ["DeFi use", "Limited", "Broad"]
          ]
        }
      },
      {
        h: "Depositing and unstaking",
        p: [
          "In Marinade's app choose Native stake, enter the SOL amount and confirm. Rewards accrue into your stake position each epoch. To exit, request an unstake; the program deactivates the stake accounts and the SOL becomes withdrawable after the epoch boundary."
        ],
        code: {
          lines: [
            "# flow (Marinade app)",
            "Marinade -> Native stake -> deposit SOL -> position created",
            "",
            "# exit",
            "Native stake -> unstake -> wait for epoch boundary -> withdraw SOL",
            "",
            "# rewards are credited each epoch to the stake position"
          ]
        }
      },
      {
        h: "Native or mSOL?",
        p: [
          "Choose Native if you want plain native staking without a price-tracked token and do not need to trade the position. Choose mSOL if you want liquidity and DeFi use. Both share Marinade's validator set and fee structure, but mSOL adds market price risk and DeFi opportunities.",
          "Check Marinade's current fees and the auction's recent results on its site before committing large amounts."
        ],
        warn: "Native stake still carries validator performance risk: if the chosen validators underperform, rewards are lower. It is diversified across many validators, not guaranteed."
      }
    ],
    faq: [
      { q: "What is Marinade Native staking?", a: "Marinade's native staking product that delegates your SOL directly to validators chosen by Marinade's stake auction. You hold a native stake position, not mSOL." },
      { q: "What is a stake auction in Marinade?", a: "A process where validators bid to receive stake from Marinade by offering terms. Marinade allocates delegation to the best bids, spreading stake across many validators." },
      { q: "How long does Marinade Native unstaking take?", a: "Stake deactivation takes effect at the epoch boundary, about two days, after which the SOL can be withdrawn." },
      { q: "Should I use Marinade Native or mSOL?", a: "Native for plain staking with no need to trade the position; mSOL for liquidity and DeFi use with a market price." }
    ],
    links: [
      { h: "/qa/solana-marinade-msol-delayed-unstake.html", t: "Marinade mSOL delayed unstake", d: "Why mSOL unstaking can take days and where the SOL waits." },
      { h: "/qa/solana-native-staking-choose-validator.html", t: "Choose a Solana validator", d: "What to check when staking natively with a validator directly." },
      { h: "/qa/solana-liquid-staking-jitosol-msol-bsol-compare.html", t: "LST comparison", d: "How mSOL and other liquid staking tokens compare." }
    ]
  },
  {
    slug: "solana-squads-create-multisig-treasury",
    group: "solana",
    date: "2026-12-21",
    tag: "Squads · Multisig",
    question: "How do I create a multisig wallet on Squads for a team treasury?",
    shortQ: "In Squads Protocol's app choose Create Multisig, add the member wallets, set the threshold (for example 2 of 3) and sign the creation transaction — the multisig gets its own address that holds the treasury, and every outgoing transaction needs the threshold of member approvals",
    title: "Create a Squads Multisig Treasury: Members and Threshold | AutoCat",
    desc: "Create a Squads multisig by naming member wallets, setting a threshold such as 2-of-3, and signing creation. The multisig address holds funds and needs threshold approvals to spend.",
    keywords: "squads multisig create, squads multisig treasury, solana multisig wallet, squads threshold 2 of 3, squads create multisig steps, solana team treasury multisig, squads multisig tutorial",
    lede: "A multisig wallet removes single points of failure: no one person can move the treasury alone. Squads Protocol is the standard multisig program on Solana. You create a multisig account, list the member wallets, set how many approvals a transaction needs (the threshold), and from then on the multisig address is the treasury. Incoming funds go to that address; outgoing transactions are proposals that collect approvals.",
    short: [
      { b: "Members and threshold define control.", t: "A 2-of-3 multisig needs any two of three member wallets to approve every outgoing transaction. One compromised key cannot move funds." },
      { b: "The multisig has its own address.", t: "The treasury address is not any member's wallet. Deposits go to the multisig address; members only sign." },
      { b: "Spending is a proposal.", t: "Creating a transfer creates a proposal; members approve it; once the threshold is reached, it can be executed." }
    ],
    blocks: [
      {
        h: "Creating the multisig",
        p: [
          "Open Squads' official app, connect a member wallet and choose Create Multisig. Add each member's wallet address, set the threshold (must be at least 2 to be a real multisig), name the treasury, and sign the creation transaction with the required creator approvals. The multisig address appears in the dashboard — use it for all treasury deposits."
        ],
        code: {
          lines: [
            "# steps in the Squads app",
            "Create Multisig -> name",
            "-> add member wallets (addresses)",
            "-> threshold: e.g. 2 of 3, 3 of 5",
            "-> creator signs -> multisig address created",
            "",
            "# send treasury funds to the MULTISIG ADDRESS, not a member wallet"
          ]
        }
      },
      {
        h: "Choosing members and threshold",
        table: {
          head: ["Setup", "Security", "Trade-off"],
          rows: [
            ["1-of-1", "Not a multisig", "Single key risk"],
            ["2-of-3", "Standard for small teams", "One key can be lost without locking funds"],
            ["3-of-5", "Larger teams", "More coordination per transaction"],
            ["Members on hardware wallets", "Best practice", "Each approval needs the device"],
            ["Cold backup member", "Recovery if someone leaves", "Keep the key secure and documented"]
          ]
        }
      },
      {
        h: "Running the treasury",
        p: [
          "To spend, a member creates a proposal in the Squads app (for example a SOL or SPL token transfer, or an arbitrary instruction), other members approve it, and once the threshold is reached any member executes it. Proposals can have an expiry and can be cancelled before execution.",
          "Use hardware wallets for member keys, keep a written record of who is a member, and test with a small transaction first. Keep some SOL in the multisig for transaction fees when it needs to pay rent or send tokens."
        ],
        warn: "Losing access to more than the allowed member keys locks the treasury. Keep at least one backup member key offline and documented, and never share a member's seed phrase."
      }
    ],
    faq: [
      { q: "How do I create a multisig on Solana with Squads?", a: "Open the official Squads app, choose Create Multisig, add member wallets, set the threshold, and sign the creation with the creator wallets." },
      { q: "What threshold should a Squads multisig use?", a: "At least 2. A 2-of-3 is common for small teams; larger teams use 3-of-5. Use hardware wallets for member keys." },
      { q: "Where do I send funds to a Squads multisig?", a: "To the multisig's own address shown in the Squads dashboard — not to any member's wallet." },
      { q: "Can a member spend alone if the threshold is 2 of 3?", a: "No. A transaction needs approvals from the threshold number of members before it can execute." }
    ],
    links: [
      { h: "/qa/solana-squads-multisig-threshold-execute.html", t: "Squads threshold but can't execute", d: "Why a proposal with enough approvals may still fail to execute." },
      { h: "/qa/solana-squads-add-remove-member.html", t: "Add or remove a Squads member", d: "How changing the member list works through a multisig proposal." },
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Multisig threshold not met", d: "How multisig thresholds work on EVM Safe for comparison." }
    ]
  },
  {
    slug: "solana-squads-add-remove-member",
    group: "solana",
    date: "2026-12-21",
    tag: "Squads · Members",
    question: "How do I add or remove a member on a Squads multisig, and why does it need a proposal?",
    shortQ: "Changing the member list is itself a multisig transaction: a member creates a proposal in Squads that adds or removes a wallet (or changes the threshold), the other members approve until the current threshold is met, and then it executes to update the multisig account",
    title: "Add or Remove a Member on a Squads Multisig | AutoCat",
    desc: "Adding or removing a Squads member requires a proposal approved by the current threshold, then executed. That prevents any single member from changing control of the treasury.",
    keywords: "squads add member, squads remove member, squads change threshold, squads multisig member change, squads config transaction, solana multisig remove signer, squads update members",
    lede: "A multisig's security depends on its member list and threshold, so changing them is protected like any other treasury transaction. On Squads there is no admin who can edit the member list directly. A current member creates a configuration proposal — adding or removing a member, changing the threshold — the current threshold of members approves it, and executing it updates the multisig account.",
    short: [
      { b: "Config changes are proposals.", t: "Adding a member, removing one or changing the threshold is a config transaction in Squads that needs the current threshold's approvals." },
      { b: "The current threshold applies.", t: "The proposal must be approved by enough current members to meet the threshold that exists before the change." },
      { b: "Execute, then check the member list.", t: "After execution the multisig shows the new members and threshold. Removing a member does not require their approval." }
    ],
    blocks: [
      {
        h: "Adding a member",
        p: [
          "Open the multisig in the Squads app → Configuration (or Members) → Add member, enter the wallet address (and the permissions the program supports), create the proposal, gather approvals from the current threshold, then execute. The new member appears in the list and can approve future proposals."
        ],
        code: {
          lines: [
            "# add member",
            "Squads app -> multisig -> Configuration -> Add member -> address",
            "-> create proposal -> current members approve -> execute",
            "",
            "# remove member",
            "same flow -> select member -> Remove -> approve by current threshold -> execute",
            "",
            "# threshold change",
            "Configuration -> threshold -> 2 -> 3 -> approve -> execute"
          ]
        }
      },
      {
        h: "What to think about before changing members",
        table: {
          head: ["Change", "Risk", "Tip"],
          rows: [
            ["Remove a member who left", "They may still hold a key that must not control funds", "Remove promptly, verify new threshold"],
            ["Add a member", "New member's key security matters", "Use a hardware wallet; test with one small transaction"],
            ["Raise threshold", "More members must be available", "Avoid a threshold that can't be met quickly in an emergency"],
            ["Lower threshold", "Fewer keys to compromise", "Only if speed matters more than security"],
            ["Replace a lost key (add first, then remove)", "Avoid losing the threshold", "Add the new key and execute it before removing the old one"]
          ]
        }
      },
      {
        h: "If a member refuses or is gone",
        p: [
          "If the remaining members meet the threshold without the missing member, they can remove that member by proposal. If the remaining members do NOT meet the threshold, the treasury is locked until the missing member cooperates — which is why a 2-of-3 with a cold backup member is a common setup.",
          "Squads also supports spending limits and sub-proposals in some versions; the exact config options depend on the program version and app. Check what your multisig shows before relying on a feature."
        ],
        warn: "Test a member change or a small transfer right after any configuration change to confirm the new setup works before moving large funds."
      }
    ],
    faq: [
      { q: "How do I add a member to a Squads multisig?", a: "Create a configuration proposal in the Squads app to add the wallet, get approvals from the current threshold of members, then execute it." },
      { q: "Can I remove a Squads member without their approval?", a: "Yes, if the remaining members meet the current threshold. Removing a member only needs the threshold's approvals, not the removed member's." },
      { q: "What happens if I remove a member and the threshold can no longer be met?", a: "The multisig can get locked if fewer than the threshold of members can approve. Add/replace keys carefully and keep a backup member." },
      { q: "How do I change the threshold on Squads?", a: "It is a configuration proposal in the app, approved by the current threshold and executed like other multisig transactions." }
    ],
    links: [
      { h: "/qa/solana-squads-create-multisig-treasury.html", t: "Create a Squads multisig", d: "How to set up members and threshold for a treasury." },
      { h: "/qa/solana-squads-multisig-threshold-execute.html", t: "Squads proposal won't execute", d: "Why an approved proposal can still fail when executed." },
      { h: "/qa/solana-squads-multisig-cancel-proposal-expired.html", t: "Cancel an expired Squads proposal", d: "How to close proposals that expired or were rejected." }
    ]
  },
  {
    slug: "solana-spl-governance-create-dao-proposal",
    group: "solana",
    date: "2026-12-21",
    tag: "SPL Governance · DAO",
    question: "How do I create a DAO and a proposal with SPL Governance?",
    shortQ: "SPL Governance needs a realm (named after the DAO), a community token mint with a deposit or governing-token configuration, and then a governance account that holds the DAO's treasury; create a proposal, vote with token weight, and execute it after the vote passes and any timelock ends",
    title: "Create a DAO and Proposal With SPL Governance on Solana | AutoCat",
    desc: "An SPL Governance DAO has a realm, a community token mint and a governance account that owns the treasury. Create proposals, vote with token weight, and execute after the vote and timelock.",
    keywords: "spl governance create dao, solana dao create, spl governance proposal, real dao governance, spl governance realm, solana token voting dao, spl governance tutorial",
    lede: "SPL Governance (the Realms program) is the standard on-chain DAO toolkit on Solana. A DAO is built from a few accounts: a realm named after the DAO, a community token mint whose holders vote, and a governance account that owns the DAO's treasury and executes proposals. Proposals are voted on with token weight; if they pass and any hold-up or timelock period passes, the proposal can be executed.",
    short: [
      { b: "Realm → governance → proposals.", t: "Create the realm with the DAO's community token, then a governance account that controls the treasury; proposals live under the governance." },
      { b: "Vote weight comes from tokens.", t: "Voting power is based on the community token deposited in the governance's token owner record; some DAOs add council tokens or NFT checks." },
      { b: "Passing is not executing.", t: "After a proposal passes, a timelock or hold-up period may apply before anyone can execute it." }
    ],
    blocks: [
      {
        h: "The pieces of an SPL Governance DAO",
        table: {
          head: ["Account", "What it is", "Created by"],
          rows: [
            ["Realm", "Names the DAO and holds governance config", "DAO creator, in Realms app or CLI"],
            ["Community token mint", "The voting token", "DAO creator (or an existing mint)"],
            ["Governance", "Holds the DAO's treasury and runs proposals", "Realm config step"],
            ["Token owner record", "A voter's deposited tokens and vote weight", "Voter on first vote"],
            ["Proposal", "One decision with instructions to execute", "Any qualifying voter, or per config"]
          ]
        }
      },
      {
        h: "Creating the realm and a proposal",
        p: [
          "In the Realms app choose Create DAO, name the realm, select or create the community token mint, set community vote thresholds and voting time, and optionally add a council. Then create a governance whose treasury will hold SOL and tokens — send DAO funds to that governance account. To make a decision, create a proposal with the instructions to run, let holders deposit tokens and vote, and execute after it passes and the timelock clears."
        ],
        code: {
          lines: [
            "# flow in the Realms app",
            "Create DAO -> realm name -> community token mint -> voting settings",
            "-> create governance -> treasury address",
            "",
            "# proposal",
            "governance -> New proposal -> add instructions (transfer, mint, program call)",
            "-> vote (deposit community tokens) -> passes -> timelock -> execute"
          ]
        }
      },
      {
        h: "Configuration that trips people up",
        p: [
          "Voting weight is calculated from tokens deposited with the governance; holding tokens in a wallet is not enough until they are deposited into the token owner record. Proposals also need the right community or council vote thresholds to reach. A timelock or hold-up period delays execution after the vote closes, and a proposal can expire if not executed in time.",
          "Proposal instructions must be exact: a wrong account or amount means the execute transaction fails even after the vote passes. Simulate or test on devnet first."
        ],
        warn: "Whoever controls the governance's proposal permissions and the realm's authority can propose treasury changes. Define who can create proposals and keep the authority keys in a multisig."
      }
    ],
    faq: [
      { q: "How do I create a DAO on Solana with SPL Governance?", a: "Use the Realms app: create a realm with a community token mint, configure voting settings, then create a governance account that holds the treasury." },
      { q: "How does voting work in SPL Governance?", a: "Voters deposit the community token into the governance and vote with weight proportional to the deposited amount. Thresholds and durations are set in the realm config." },
      { q: "Why can't I execute my passed proposal?", a: "A timelock or hold-up period may still be running, the proposal may have expired, or the instructions/accounts are wrong. Check the proposal state and simulation." },
      { q: "Do I need a new token to start a DAO?", a: "No. You can use an existing SPL token as the community mint, or create a new one specifically for the DAO." }
    ],
    links: [
      { h: "/qa/solana-spl-governance-realm-vote-weight.html", t: "SPL Governance vote weight", d: "How voting weight is counted and why your vote may not have counted." },
      { h: "/qa/solana-spl-governance-proposal-execute-failed.html", t: "SPL Governance execute failed", d: "Why a passed proposal fails to execute and how to read the error." },
      { h: "/qa/solana-squads-create-multisig-treasury.html", t: "Squads multisig treasury", d: "An alternative for a team treasury that needs threshold approvals rather than token votes." }
    ]
  },

  {
    slug: "solana-streamflow-token-vesting-lock",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Vesting",
    question: "How do I lock or stream team tokens with Streamflow on Solana?",
    shortQ: "Streamflow creates an on-chain vesting contract: you deposit SPL tokens into a stream with a start time, cliff, end time and recipient, and the recipient can claim the unlocked portion over time while the rest stays locked in the contract — a verifiable token lock for investors and teams",
    title: "Streamflow Token Vesting and Locks on Solana: How It Works | AutoCat",
    desc: "A Streamflow stream locks SPL tokens in an on-chain contract with a cliff and end date. Recipients claim as tokens unlock, giving investors a verifiable team-token lock.",
    keywords: "streamflow token vesting, solana token lock, streamflow lock tokens, vesting schedule solana, team token lock, token unlock cliff, streamflow how to create",
    lede: "Token locks let a team prove the tokens committed to investors and the team will not be sold early. Streamflow is a Solana protocol for vesting and token streaming: a creator deposits tokens into a stream contract with a schedule (start, optional cliff, end) and a recipient. The contract releases the unlocked part over time; the recipient claims it from the same contract. Anyone can check the stream on chain, so the lock is verifiable rather than a promise.",
    short: [
      { b: "Tokens sit in an on-chain contract.", t: "The creator deposits the full amount into the stream. They leave the creator's wallet and cannot be withdrawn early by the creator." },
      { b: "The schedule sets what unlocks when.", t: "Start time, cliff (a wait before any unlock) and end time decide how much is claimable at any moment. Linear or other curves are available." },
      { b: "Recipients claim, then it is theirs.", t: "The recipient claims unlocked tokens to their wallet at any time. Claimed tokens are not locked." }
    ],
    blocks: [
      {
        h: "Creating a stream",
        p: [
          "In the Streamflow app connect the creator wallet, choose the token mint, the recipient's wallet, the total amount and the vesting schedule (start, cliff, end, optionally transferable or cancellable). Approve the token and sign the transaction that creates the stream and deposits the tokens. The stream appears in the recipient's dashboard and on an explorer."
        ],
        code: {
          lines: [
            "# flow (Streamflow app)",
            "Create stream -> token mint -> recipient wallet -> amount",
            "-> start date, cliff (optional), end date",
            "-> optional: cancellable, transferable",
            "-> deposit tokens and sign",
            "",
            "# recipient: dashboard -> claim unlocked amount anytime"
          ]
        }
      },
      {
        h: "Schedule settings explained",
        table: {
          head: ["Setting", "What it does", "Typical choice"],
          rows: [
            ["Start", "When vesting begins", "Launch day or a future date"],
            ["Cliff", "No tokens unlock before this date", "A common 3–12 month cliff"],
            ["End", "When 100% is unlocked", "12–48 months"],
            ["Cancellable", "Creator can stop the stream; unlocked part still goes to recipient", "Team streams may be cancellable by DAO vote"],
            ["Transferable", "Recipient can transfer the stream position", "Usually off unless needed"]
          ]
        }
      },
      {
        h: "What a lock proves and what it does not",
        p: [
          "A Streamflow stream shows investors that the locked tokens are in a contract with a schedule. It does not cover tokens the team holds outside the stream, so a token lock should be checked together with holder distribution and wallet balances. Some projects lock their team allocation and burn the mint or liquidity separately.",
          "If the stream is cancellable, the creator can cancel it — the recipient keeps what has already unlocked, and the rest returns to the creator. Check the cancellable flag and who holds the cancel authority."
        ],
        warn: "A 'token lock' announced only on a website without an on-chain contract address proves nothing. Ask for the stream link and verify it on an explorer."
      }
    ],
    faq: [
      { q: "What is Streamflow on Solana?", a: "A token vesting and streaming protocol. Tokens are deposited into an on-chain contract that unlocks them to a recipient over a schedule." },
      { q: "Can the creator get locked tokens back from Streamflow?", a: "Only if the stream is set as cancellable: cancelling returns the still-locked part to the creator. The recipient keeps tokens already unlocked." },
      { q: "How do I check a Streamflow lock?", a: "Open the stream address on a Solana explorer or the Streamflow dashboard. It shows the amount, recipient, schedule and remaining locked balance." },
      { q: "Are claimed Streamflow tokens still locked?", a: "No. Once claimed to the recipient's wallet, those tokens are unlocked and can be transferred or sold." }
    ],
    links: [
      { h: "/guides/read-solana-token-holder-distribution.html", t: "Read token holder distribution", d: "Check whether the team's tokens are really locked or held in wallets." },
      { h: "/qa/solana-token-holder-list-snapshot.html", t: "Token holder snapshot", d: "How to list holders and check who holds a large share of supply." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked glossary", d: "What TVL and locked-value figures measure." }
    ]
  },
  {
    slug: "solana-usdc-lending-yield-where",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Yield",
    question: "Where can I earn yield on USDC on Solana, and which option is safest?",
    shortQ: "On Solana USDC yield comes from lending it in money markets (Kamino, MarginFi, Save/Solend), providing liquidity in stable pairs, or structured vaults — every extra percent is paid for with risk: contract risk, borrower risk, utilisation and, in vaults, strategy risk",
    title: "Where to Earn USDC Yield on Solana: Options and Risks | AutoCat",
    desc: "USDC yield on Solana comes from lending markets like Kamino, MarginFi and Save, or stable liquidity pools and vaults. Higher APY means more risk; understand what pays it.",
    keywords: "usdc yield solana, earn usdc solana, best usdc apy solana, kamino usdc supply, marginfi usdc lending, save solend usdc, solana stablecoin yield",
    lede: "USDC itself does not earn anything by sitting in a wallet. On Solana you can lend it to borrowers through a money market, provide it as liquidity in a DEX pool, or deposit it into a curated vault that does one of those for you. The yield comes from borrowers paying interest (lending) or traders paying fees (liquidity). Each route has a different risk profile, and the highest APY almost always carries the highest risk.",
    short: [
      { b: "Lending is the simplest yield.", t: "Deposit USDC into a lending market and earn the supply rate from borrowers. It moves with utilisation and is never fixed." },
      { b: "Higher APY means more risk.", t: "A rate far above the market average usually comes from a new token reward, a thin pool or a strategy with leverage or counterparty risk." },
      { b: "Withdrawals can be slow at high utilisation.", t: "If nearly all USDC in a market is borrowed, a withdrawal can fail or wait until borrowers repay." }
    ],
    blocks: [
      {
        h: "The main routes",
        table: {
          head: ["Route", "Yield source", "Main risks"],
          rows: [
            ["USDC lending (Kamino, MarginFi, Save)", "Borrowers' interest", "Contract risk, high utilisation, protocol risk"],
            ["Stable pairs in DEX pools", "Trading fees", "Impermanent loss (small between stables), contract risk, thin pools"],
            ["Curated vaults", "Lending or LP strategy, sometimes levered", "Strategy risk, protocol dependency, fees"],
            ["Reward programs", "Token emissions", "Reward token price may fall; eligibility rules"],
            ["Off-chain / CeFi (exchange earn)", "Exchange lending", "Counterparty risk — not self-custody"]
          ]
        }
      },
      {
        h: "Checking a lending option",
        p: [
          "For a lending market, look at the reserve's supply APY, utilisation, total liquidity and the protocol's track record. A 5–10% supply APY is common in normal conditions; a much higher number means utilisation is near full (withdrawal risk) or a reward token is paying the difference. Check whether any rewards are in tokens whose price can drop.",
          "Split a large amount across two protocols or keep part available in a wallet. Withdrawing in pieces from a reserve with idle liquidity is easier than all at once."
        ],
        code: {
          lines: [
            "# what to look at for a USDC lending reserve",
            "supply APY, borrow APY, utilization",
            "available liquidity vs total supplied",
            "reward APR and reward token price",
            "protocol audit / TVL history"
          ]
        }
      },
      {
        h: "Comparing the headline number",
        p: [
          "Compare the APY after any protocol fee and after accounting for reward token value. A vault paying 20% mostly in a volatile reward token is not the same as 8% in USDC. On pools, subtract expected impermanent loss between stablecoins (usually small, but a depeg changes that).",
          "Remember the tax question too: interest and reward tokens are usually taxable income when received, even if you do not withdraw."
        ],
        warn: "Any site promising a fixed high USDC APY with no explanation of who pays it is offering your principal to a Ponzi structure. Know the borrower or trader paying you."
      }
    ],
    faq: [
      { q: "What is the safest way to earn yield on USDC on Solana?", a: "Keeping USDC in a wallet is safest but earns nothing. Next is lending in a large, established money market with moderate utilisation; all on-chain yield carries smart-contract risk." },
      { q: "Why is Kamino's USDC APY higher than a bank?", a: "It is paid by crypto borrowers and sometimes boosted by reward tokens. High utilisation or volatile rewards mean the rate can change quickly and carries risk." },
      { q: "Is USDC lending on Solana risk-free?", a: "No. It carries smart-contract risk, protocol risk and liquidity risk if borrowers take most of the reserve. USDC itself can also depeg." },
      { q: "Can I lose USDC by lending it?", a: "Usually the balance is safe unless the protocol is exploited or the reserve's borrowers default on undercollateralised loans. Exploits and bad debt are the main ways lenders lose." }
    ],
    links: [
      { h: "/qa/solana-kamino-lend-apy-utilization-change.html", t: "Why Kamino Lend APY changes", d: "How utilisation sets the supply APY in a lending market." },
      { h: "/qa/solana-kamino-lend-withdraw-liquidity-error.html", t: "Withdraw liquidity error", d: "Why a withdrawal can fail when a reserve is fully borrowed." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked glossary", d: "How to read TVL as a rough measure of protocol size." }
    ]
  },
  {
    slug: "solana-perp-dex-fees-compare-jupiter-drift",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Perps",
    question: "Jupiter Perps vs Drift vs Zeta: how do their fees and funding compare?",
    shortQ: "Jupiter Perps is pool-based and charges a trading fee on size plus an hourly borrow fee; Drift's vAMM charges a trading fee plus periodic funding between longs and shorts; Zeta charges taker/maker fees plus funding — compare trading fee, holding cost, liquidity and settlement, not just the headline fee",
    title: "Jupiter Perps vs Drift vs Zeta: Fee and Funding Comparison | AutoCat",
    desc: "Jupiter Perps charges trading fees plus a borrow fee to its pool, Drift charges trading fees plus periodic funding, and Zeta uses taker/maker fees plus funding. Compare holding costs too.",
    keywords: "jupiter perps vs drift, drift vs zeta fees, solana perp dex comparison, solana perpetual exchange fees, jupiter perps fee, drift funding fee, zeta markets fees",
    lede: "Solana has several perpetual futures venues. They differ in how the other side of your trade is provided — a shared liquidity pool (Jupiter Perps), a vAMM with funding (Drift), or an order-book/AMM model (Zeta) — and that design decides what you pay. A trading fee is charged when opening and closing; the holding cost (borrow fee or funding) is charged while the position stays open. For short-term trades the fee dominates; for multi-day holds the holding cost does.",
    short: [
      { b: "Trading fee on size, both ways.", t: "Every perp venue charges a fee on the notional when you open and again when you close. With 10x leverage the notional is ten times your margin." },
      { b: "Holding cost differs in name.", t: "Jupiter Perps charges an hourly borrow fee to its pool. Drift uses funding between longs and shorts. Zeta uses funding too. All depend on the market balance." },
      { b: "Check fees in the preview.", t: "Rates change; the order confirmation shows the current trading fee, borrow/funding rate and estimated liquidation price." }
    ],
    blocks: [
      {
        h: "Fee structure at a glance",
        table: {
          head: ["Venue", "Open/close trading fee", "Holding cost", "Liquidity model"],
          rows: [
            ["Jupiter Perps", "~0.06% of size each way (check UI)", "Hourly borrow fee to the pool (asset-dependent)", "Shared liquidity pool (JLP)"],
            ["Drift", "Taker/maker fee on size (varies by tier)", "Periodic funding between longs and shorts", "vAMM with oracle index price"],
            ["Zeta", "Taker/maker fee on size", "Funding payments", "Order-book-style / AMM (check current product)"]
          ]
        }
      },
      {
        h: "How to compare a real trade",
        p: [
          "Take the same trade on each venue — say a 2 SOL long on SOL at 5x for 24 hours — and add: opening fee, closing fee, 24 hours of borrow or funding at the current rate, and estimated price impact. That total is what the position must overcome to break even. For a 5x position of 0.4 SOL collateral, the notional is 2 SOL, so every fee is calculated on 2 SOL.",
          "Also compare liquidity and liquidation mechanics: a venue with deeper liquidity and tighter spreads may cost less in price impact even if the fee schedule is similar."
        ],
        code: {
          lines: [
            "# break-even cost estimate",
            "size = collateral * leverage",
            "cost = size * openFee + size * closeFee + size * holdRate * hours",
            "",
            "# example: 2 SOL size, 0.06% each way, 0.001% per hour",
            "= 0.0024 + 0.0024 + 0.00048 = 0.00528 SOL for 24h",
            "# ~0.26% of size before price movement"
          ]
        }
      },
      {
        h: "What else changes the cost",
        p: [
          "Collateral token: on some venues depositing SOL or an LST requires a swap; USDC avoids swap fee. Liquidation penalties differ. Drift's vAMM price follows an oracle and can differ from spot slightly; Jupiter Perps trades against a pool that takes the other side.",
          "Funding and borrow rates are set by market forces and can swing. A crowded side costs more to hold. Check the live rate in the venue before holding a position for days."
        ],
        warn: "A low trading fee does not make a leveraged position cheap. At 10x, holding costs and price moves are magnified on the same notional."
      }
    ],
    faq: [
      { q: "Which Solana perp DEX has the lowest fees?", a: "Compare the current trading fee and holding rate for your size and hold time in each app's preview. Jupiter Perps, Drift and Zeta are close; holding cost and liquidity often matter more than the headline fee." },
      { q: "What is the difference between Jupiter Perps and Drift?", a: "Jupiter Perps is pool-based with an hourly borrow fee paid to liquidity providers. Drift is a vAMM with funding payments between longs and shorts and isolated subaccounts." },
      { q: "Is funding the same as a borrow fee?", a: "Both are holding costs. Funding is paid between longs and shorts depending on the market premium; a borrow fee is paid to the liquidity pool. Both accrue over time on the position's size." },
      { q: "How much does leverage cost on Solana perps?", a: "Fees are charged on notional size, which is collateral times leverage. A 10x position pays roughly ten times the fee of a 1x position with the same collateral." }
    ],
    links: [
      { h: "/qa/solana-jupiter-perps-open-position-fees.html", t: "Jupiter Perps fees", d: "The trading and borrow fees Jupiter Perps charges." },
      { h: "/qa/solana-drift-funding-rate-payments.html", t: "Drift funding payments", d: "Who pays whom in Drift funding and how it accrues." },
      { h: "/qa/solana-zeta-markets-margin-settlement.html", t: "Zeta margin settlement", d: "How Zeta Markets handles margin and settlement." }
    ]
  },
  {
    slug: "solana-trading-bot-private-key-security",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Security",
    question: "How do I keep my Solana trading bot's private key safe if I run it myself?",
    shortQ: "Give the bot a dedicated hot wallet holding only the trading float, keep its key in an environment variable or an encrypted file readable only by the bot's user (not in code or git), restrict what the key can do by keeping the main treasury in a separate wallet or multisig, and rotate the wallet if it ever leaks",
    title: "Solana Trading Bot Key Security: Isolate and Limit the Damage | AutoCat",
    desc: "Run a Solana trading bot with a dedicated wallet funded only with its trading float. Keep the key in an env var or restricted file, never in code or git, and keep the treasury elsewhere.",
    keywords: "solana trading bot private key security, keep bot wallet safe, solana keypair env var, bot wallet hot wallet, solana bot key leak, solana trading bot wallet, protect solana private key",
    lede: "A self-hosted Solana trading bot has to sign transactions, so it must be able to read a private key. That makes the key a target: a leaked bot key can be emptied in seconds by a sweeper bot watching the address. The practical defence is not to protect an unlimited wallet perfectly, but to limit what the bot's wallet contains and remove the key from places it can leak — source code, logs, git history and shared servers.",
    short: [
      { b: "Use a dedicated hot wallet.", t: "The bot gets its own wallet with only the SOL and tokens it trades. Your treasury stays in a separate wallet or a multisig that the bot never touches." },
      { b: "Key in env or a restricted file.", t: "Load the keypair from an environment variable or a file with 600 permissions outside the repo. Never commit it, never print it in logs." },
      { b: "Assume leaks happen and rotate.", t: "If a key appears in a log, screenshot, or repository, move the funds out and create a new bot wallet immediately." }
    ],
    blocks: [
      {
        h: "Where bot keys leak",
        table: {
          head: ["Leak", "How it happens", "Prevention"],
          rows: [
            ["Source code / git", "Keypair JSON committed to GitHub", "Load from env; .gitignore; scan history"],
            ["Logs", "Error dumps printing the keypair array", "Never log key variables; redact errors"],
            ["Shared server", "Other users can read the file", "chmod 600, dedicated user, separate container"],
            ["Screenshots / chat", "Sharing a terminal or config", "Use env vars and hide values"],
            ["Malicious dependency", "A package reads the keypair", "Pin dependencies, review installs, keep the wallet small"]
          ]
        }
      },
      {
        h: "A sensible setup",
        p: [
          "Create a new wallet for the bot only. Put its keypair JSON in a file owned by the bot's user, mode 600, or export the array to an environment variable. Fund it with only what the strategy needs, top it up from the treasury wallet, and withdraw profits to the treasury regularly. Use a paid RPC key with limits so the bot does not waste quota.",
          "Keep the treasury wallet (and the mint authority or admin keys for any token) offline or in a multisig. A bot compromise then costs only the trading float."
        ],
        code: {
          lines: [
            "# create a bot-only keypair",
            "solana-keygen new -o /home/bot/.keys/bot-wallet.json",
            "chmod 600 /home/bot/.keys/bot-wallet.json",
            "",
            "# load it in Node without printing it",
            "const keypair = (await import('node:fs')).readFileSync(process.env.BOT_KEYPAIR_PATH);",
            "",
            "# .gitignore",
            ".env",
            "*.json   # or at least the keys folder",
            "",
            "# scan a repo for accidentally committed keys",
            "git log -p | grep -n '\\[.*,.*,.*,.*,.*,'"
          ]
        }
      },
      {
        h: "If a key is exposed",
        p: [
          "Move the remaining balance to a fresh wallet right away — sweeper bots monitor addresses whose keys have appeared in public repos and drain them within minutes. Revoke any token approvals the old wallet made, and treat anything signed by the old key as potentially compromised.",
          "After rotation, audit how the leak happened before putting new funds in a bot wallet."
        ],
        warn: "A 'free' public server or a shared VPS with other users is not a safe place for a wallet key. Anyone with root on the machine can read the bot's files."
      }
    ],
    faq: [
      { q: "Where should a trading bot store its Solana private key?", a: "In an environment variable or a restricted file (chmod 600) owned by the bot's user, outside the code repository. Better still, limit the wallet's balance." },
      { q: "How much SOL should a trading bot wallet hold?", a: "Only the trading float the strategy needs plus fees. Keep the rest in a separate treasury wallet or multisig and transfer profits out regularly." },
      { q: "What happens if my bot's private key leaks?", a: "Sweeper bots can drain the wallet within minutes. Move the funds to a new wallet immediately and rotate the key." },
      { q: "Can a bot use a hardware wallet?", a: "Not automatically for high-frequency signing. Hardware wallets require on-device approval per transaction, so bots use hot wallets with small balances." }
    ],
    links: [
      { h: "/qa/solana-keypair-json-permission-denied.html", t: "Keypair permission denied", d: "Why the CLI or bot cannot read its keypair file and how permissions cause it." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Wallet drainer signatures", d: "How a leaked key or a malicious signature empties a wallet." },
      { h: "/qa/solana-squads-create-multisig-treasury.html", t: "Squads multisig treasury", d: "Keep the main treasury behind a multisig so a bot compromise costs only the float." }
    ]
  },
  {
    slug: "solana-bonkbot-import-wallet-seed-risk",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Telegram bots",
    question: "BONKbot or Trojan Bot asks to import my wallet — is giving a trading bot my seed phrase safe?",
    shortQ: "No — a Telegram trading bot that asks for a seed phrase holds your full key, so any bug, hack or fake bot drains the whole wallet; if you use one, generate a fresh wallet inside the bot (or import a dedicated low-balance wallet) and never import your main wallet's seed phrase",
    title: "Trading Bot Seed Phrase Risk: BONKbot, Trojan and Fake Bots | AutoCat",
    desc: "A Telegram trading bot that imports your seed phrase controls the whole wallet. Use a fresh burner wallet created inside the bot with a small balance, and verify the bot handle before funding it.",
    keywords: "bonkbot import wallet safe, trojan bot seed phrase, solana telegram bot wallet safety, bonkbot seed phrase risk, fake bonkbot, telegram trading bot hacked, burner wallet trading bot",
    lede: "Telegram trading bots on Solana make memecoin sniping fast, and many users import an existing wallet's seed phrase to start. That hands the bot full control of that wallet: its servers store or process the key, and anyone who compromises the bot — or a fake copy of it — can drain everything. The safe pattern most experienced users follow is a fresh, dedicated wallet created inside the bot and funded only with a small trading amount.",
    short: [
      { b: "Seed phrase import = full wallet control.", t: "A bot with your seed phrase can sign any transaction from every account derived from it. One compromise empties everything in that wallet." },
      { b: "Fake bots copy names and links.", t: "Search results, sponsored ads and messages point to lookalike bots with almost the same handle. Check the official handle from the project's verified channel." },
      { b: "Use a burner wallet.", t: "Create a wallet in the bot or import a dedicated wallet with only the trading float. Send profits out to a separate safe wallet." }
    ],
    blocks: [
      {
        h: "Safe versus unsafe use",
        table: {
          head: ["Practice", "Risk", "Better"],
          rows: [
            ["Import main wallet seed phrase", "Whole net worth at risk", "Never do this"],
            ["Import a dedicated wallet", "Only that wallet's balance", "Low float, top up for each trade"],
            ["Create a new wallet in the bot", "Bot holds the key", "Use for small trades; withdraw winnings"],
            ["Click a bot link from an ad or DM", "Could be a copycat drainer", "Open from the project's official verified link"],
            ["Leave large balances in the bot wallet", "Sweeper/hack exposure", "Transfer out after trading"]
          ]
        }
      },
      {
        h: "Using a bot with less risk",
        p: [
          "Open the bot only from the official link on the project's verified X account or website. In the bot, create a new wallet or import a dedicated one, write down its seed phrase offline, and fund it with only what you plan to trade plus a little SOL for fees. After trading, send profits to your main wallet — never the other way around except to top up.",
          "Bots also set slippage, priority fees and MEV protection; these affect your costs on every trade. Check them as you would in any wallet."
        ],
        code: {
          lines: [
            "# safe bot workflow",
            "1. verify official handle (from verified X / site, not search ads)",
            "2. create new wallet in the bot OR import a dedicated burner wallet",
            "3. fund with small SOL amount only",
            "4. trade with modest slippage and check fees",
            "5. send profits out to your safe wallet regularly"
          ]
        }
      },
      {
        h: "If you already imported your main wallet",
        p: [
          "Move the bulk of the funds to a fresh wallet whose seed phrase was never entered anywhere. The old wallet's key is now known to a third party; treat it as compromised even if the bot is honest. Generate the new wallet in a hardware wallet or a clean official wallet app.",
          "Check for any approvals or authority changes made from the imported wallet and revoke them. Watch the old address for sweeper activity."
        ],
        warn: "A bot that has a 'withdraw all' or 'export key' flow may be legitimate, but a copycat bot uses the same words to steal. Verify the handle before typing a seed phrase anywhere in Telegram."
      }
    ],
    faq: [
      { q: "Is it safe to import my Phantom seed phrase into BONKbot or Trojan?", a: "No. Importing a seed phrase gives the bot control of that whole wallet. Use a dedicated burner wallet with a small balance, or a wallet created inside the bot." },
      { q: "How do I know a Telegram trading bot is the real one?", a: "Open it from the official verified X account or website of the project, never from search ads, DMs or forwarded links, and check the exact bot username." },
      { q: "Can I withdraw my funds from a trading bot?", a: "Reputable bots let you send funds to another wallet. Copy profits to your main wallet regularly rather than leaving large balances in the bot." },
      { q: "What if the bot is hacked?", a: "Any wallet whose key the bot holds is at risk. That is why the bot wallet should only ever hold the small amount you are trading." }
    ],
    links: [
      { h: "/qa/solana-bonkbot-buy-failed-slippage.html", t: "BONKbot buy failed on slippage", d: "How the bot's slippage setting affects buys and why it can fail." },
      { h: "/qa/solana-trojan-bot-mev-protect-slow.html", t: "Trojan Bot MEV Protect slow", d: "Why MEV Protect makes Trojan Bot trades slower." },
      { h: "/guides/solana-wallet-drainer-signatures.html", t: "Wallet drainer signatures", d: "How a compromised key or malicious signature drains a wallet." }
    ]
  },

  {
    slug: "solana-jupiter-quote-swap-api-integration",
    group: "solana",
    date: "2026-12-21",
    tag: "Jupiter · API",
    question: "How do I call the Jupiter quote and swap API to build a swap in my own app?",
    shortQ: "GET /quote with inputMint, outputMint, amount (base units) and slippageBps, then POST /swap with the quoteResponse and the user's public key to receive a base64 transaction — deserialize it, have the wallet sign it, send it through your RPC and wait for confirmation",
    title: "Jupiter Quote and Swap API: Build, Sign and Send a Swap | AutoCat",
    desc: "Call Jupiter's quote endpoint with mints, amount and slippage, then its swap endpoint to get a base64 transaction. Deserialize, sign with the user's wallet, send and confirm via RPC.",
    keywords: "jupiter swap api, jupiter quote api, jupiter api integration, jupiter v6 quote swap, solana swap api code, jupiter swapTransaction base64, jupiter api example",
    lede: "Jupiter's API lets an app or bot get a swap route and a ready-to-sign transaction for it. The flow is two requests and a wallet signature: a quote describes the route and expected output, and a swap request returns a serialized transaction that moves the tokens. Your app never holds the user's key; the wallet signs the returned transaction. Between quote and send the price can move, so the transaction includes your slippage limit and a blockhash that expires.",
    short: [
      { b: "Amounts are in base units.", t: "1 SOL is 1,000,000,000 lamports; 1 USDC is 1,000,000 (6 decimals). Passing whole tokens gives a tiny trade." },
      { b: "Quote then swap, no delay.", t: "A quote goes stale in seconds. Request the swap transaction from the same quote immediately and sign." },
      { b: "The user signs; your RPC sends.", t: "The swap endpoint returns a base64 VersionedTransaction. Deserialize it, sign with the wallet (browser adapter or keypair), send and confirm." }
    ],
    blocks: [
      {
        h: "The two requests",
        p: [
          "The quote endpoint takes the input and output mint addresses, the amount in base units and the slippage in basis points. The swap endpoint takes that quote response object plus the user's public key and returns a serialized transaction."
        ],
        code: {
          lines: [
            "# 1. quote",
            "GET https://quote-api.jup.ag/v6/quote",
            "  ?inputMint=So11111111111111111111111111111111111111112",
            "  &outputMint=<OUTPUT_MINT>",
            "  &amount=1000000000            # 1 SOL in lamports",
            "  &slippageBps=100              # 1%",
            "",
            "# 2. swap",
            "POST https://quote-api.jup.ag/v6/swap",
            "Content-Type: application/json",
            "{ \"quoteResponse\": <THE QUOTE JSON>,",
            "  \"userPublicKey\": \"<WALLET_PUBLIC_KEY>\",",
            "  \"wrapAndUnwrapSol\": true }",
            "",
            "# response: { \"swapTransaction\": \"<base64>\", ... }"
          ]
        }
      },
      {
        h: "Signing and sending in JavaScript",
        p: [
          "Deserialize the base64 transaction as a VersionedTransaction, sign it with the user's signer, send the raw transaction through your RPC and confirm it. In a browser the signer is the wallet adapter; in a server bot it is a keypair."
        ],
        code: {
          lines: [
            "import { VersionedTransaction, Connection } from '@solana/web3.js';",
            "",
            "const swapResp = await fetch('https://quote-api.jup.ag/v6/swap', {",
            "  method: 'POST', headers: { 'Content-Type': 'application/json' },",
            "  body: JSON.stringify({ quoteResponse, userPublicKey, wrapAndUnwrapSol: true })",
            "}).then(r => r.json());",
            "",
            "const tx = VersionedTransaction.deserialize(",
            "  Buffer.from(swapResp.swapTransaction, 'base64'));",
            "",
            "const signed = await wallet.signTransaction(tx);   // wallet adapter",
            "const connection = new Connection(YOUR_RPC);",
            "const sig = await connection.sendRawTransaction(signed.serialize());",
            "await connection.confirmTransaction(sig, 'confirmed');"
          ]
        }
      },
      {
        h: "Things that make a swap fail",
        p: [
          "Slippage too low for the pool (price moved), a quote older than a few seconds, a missing token account for a new token (keep a little SOL for its rent), or a user with no SOL for fees unless using a gasless route like Ultra. Always re-quote on failure rather than resending the same transaction.",
          "For platform fees pass platformFeeBps and feeAccount (see the referral guide). Handle errors from both endpoints: the quote may return no route, and the swap may fail if the quote expired."
        ],
        warn: "Never send a user's private key to your server or to Jupiter. The API only needs the public key; the signature happens in the user's wallet."
      }
    ],
    faq: [
      { q: "How do I get a swap quote from Jupiter?", a: "GET the quote endpoint with inputMint, outputMint, amount in base units and slippageBps. The response describes the route and the expected output amount." },
      { q: "What does the Jupiter swap endpoint return?", a: "A base64-encoded VersionedTransaction built for the user's public key, which the wallet signs and your RPC sends." },
      { q: "Why does my Jupiter API swap fail?", a: "Common causes are a stale quote, slippage below the price move, missing SOL for token account rent or fees, or an expired blockhash. Re-quote and retry." },
      { q: "Do I need an API key for Jupiter?", a: "The public quote and swap endpoints work without a key with rate limits. Check Jupiter's current developer docs for limits and newer endpoints such as Ultra." }
    ],
    links: [
      { h: "/qa/solana-jupiter-referral-fee-integration.html", t: "Jupiter referral fee", d: "Adding a platform fee to swaps through the API." },
      { h: "/qa/solana-jupiter-swap-quote-expired-retry.html", t: "Jupiter quote expired", d: "Why quotes go stale and how to retry with a fresh one." },
      { h: "/qa/solana-jupiter-ultra-gasless-swap-sol.html", t: "Jupiter Ultra gasless swaps", d: "The Ultra order and execute endpoints as an alternative flow." }
    ]
  },
  {
    slug: "solana-helius-das-getassetsbyowner-nfts",
    group: "solana",
    date: "2026-12-21",
    tag: "Helius · DAS",
    question: "How do I list a Solana wallet's NFTs with Helius DAS getAssetsByOwner?",
    shortQ: "Call getAssetsByOwner on a Helius RPC endpoint with the ownerAddress, page and limit; the Digital Asset Standard response lists every asset — NFTs, compressed NFTs, tokens — with id, content metadata and grouping, and you can filter by token interface or showFungible to include or exclude tokens",
    title: "Helius DAS getAssetsByOwner: List a Wallet's NFTs | AutoCat",
    desc: "Call getAssetsByOwner on a Helius DAS endpoint with ownerAddress, page and limit. The response returns NFTs, compressed NFTs and tokens with metadata; filter by interface to keep NFTs only.",
    keywords: "helius das getAssetsByOwner, get assets by owner solana, helius nft api, solana list wallet nfts, das api example, helius digital asset standard, getAssetsByOwner limit page",
    lede: "The Digital Asset Standard (DAS) API from Helius indexes NFTs, compressed NFTs and tokens across Solana's token standards, so one call returns a wallet's assets with their metadata. It is a JSON-RPC method on a Helius endpoint: you send <code>getAssetsByOwner</code> with the wallet address, a page and a limit, and receive items whose content includes the name, symbol, image URI, interface and grouping.",
    short: [
      { b: "One call, many standards.", t: "DAS covers Token Metadata NFTs, Core assets, compressed NFTs and fungible tokens. Each item has an id and a content metadata block." },
      { b: "Page through the results.", t: "Use page and limit (often 100 or 1,000 per page) and keep requesting until the returned items are fewer than the limit." },
      { b: "Filter to NFTs.", t: "Check the interface field (for example V1_NFT, MplCoreAsset, ProgrammableNFT) or use displayOptions to exclude fungibles when you only want NFTs." }
    ],
    blocks: [
      {
        h: "The request",
        p: [
          "Send the JSON-RPC call to your Helius mainnet endpoint. The owner address is the wallet; page starts at 1. The optional displayOptions control whether fungible tokens appear."
        ],
        code: {
          lines: [
            "POST https://mainnet.helius-rpc.com/?api-key=<YOUR_KEY>",
            "Content-Type: application/json",
            "",
            "{ \"jsonrpc\": \"2.0\", \"id\": \"1\", \"method\": \"getAssetsByOwner\",",
            "  \"params\": {",
            "    \"ownerAddress\": \"<WALLET_ADDRESS>\",",
            "    \"page\": 1,",
            "    \"limit\": 100,",
            "    \"displayOptions\": { \"showFungible\": false }",
            "  } }"
          ]
        }
      },
      {
        h: "Reading the response",
        table: {
          head: ["Field", "What it holds", "Use"],
          rows: [
            ["id", "The asset's address (mint or Core asset)", "Link, transfer, dedupe"],
            ["content.metadata", "name, symbol, description", "Display names"],
            ["content.links.image", "Image URL", "Thumbnails"],
            ["interface", "V1_NFT, MplCoreAsset, ProgrammableNFT, FungibleToken, …", "Filter NFTs vs tokens"],
            ["grouping", "Collections the asset belongs to", "Group by collection"],
            ["token_info", "Balance, decimals, mint", "Token amounts"]
          ]
        }
      },
      {
        h: "Practical notes",
        p: [
          "Paginate with page 2, 3, … until fewer than limit items come back; a wallet with many NFTs needs several calls. Compressed NFTs appear as assets with their own id and can be read the same way, but transferring them is different from transferring a normal NFT.",
          "Helius free plans have monthly request credits; cache results and avoid calling on every page render. If an asset returns not found, the indexer may lag or the asset may have been burned — check after a few seconds on an explorer."
        ],
        code: {
          lines: [
            "// continue paging",
            "let page = 1, items = [];",
            "while (true) {",
            "  const res = await rpc('getAssetsByOwner', { ownerAddress, page, limit: 100 });",
            "  items.push(...res.items);",
            "  if (res.items.length < 100) break;",
            "  page++;",
            "}"
          ]
        }
      }
    ],
    faq: [
      { q: "What does Helius DAS getAssetsByOwner return?", a: "A paginated list of the wallet's assets — NFTs, compressed NFTs and (optionally) fungible tokens — each with id, metadata, interface and grouping." },
      { q: "How many assets can one getAssetsByOwner call return?", a: "Up to the limit you set (commonly 100–1,000). Page through with the page parameter until a page returns fewer than the limit." },
      { q: "How do I list only NFTs from a wallet?", a: "Filter by the interface field (V1_NFT, MplCoreAsset, ProgrammableNFT) or set displayOptions.showFungible to false to exclude fungible tokens." },
      { q: "Why is an asset I own not in the response?", a: "The DAS indexer may lag a few seconds after a mint or transfer. Re-query or check the address on an explorer." }
    ],
    links: [
      { h: "/qa/solana-helius-das-api-asset-not-found.html", t: "Helius DAS asset not found", d: "Why an asset lookup can return not found and how to retry." },
      { h: "/qa/solana-helius-webhook-not-firing.html", t: "Helius webhook not firing", d: "How Helius webhooks deliver events and why one may not fire." },
      { h: "/qa/solana-nft-compressed-cnft-not-showing.html", t: "Compressed NFT not showing", d: "Why compressed NFTs need DAS-aware tools to be visible." }
    ]
  },
  {
    slug: "solana-wallet-adapter-react-connect-phantom",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · dApp",
    question: "How do I add a Phantom connect button to a React dApp with Solana wallet adapter?",
    shortQ: "Install @solana/wallet-adapter-react and its UI package, wrap the app in ConnectionProvider and WalletProvider with PhantomWalletAdapter (and wallet-standard wallets), add the WalletModalProvider and WalletMultiButton, then read publicKey and call sendTransaction from useWallet",
    title: "Add a Phantom Connect Button to a React dApp (Wallet Adapter) | AutoCat",
    desc: "Wrap a React app in ConnectionProvider and WalletProvider with PhantomWalletAdapter, drop in WalletMultiButton, then use useWallet for publicKey and sendTransaction to sign swaps.",
    keywords: "solana wallet adapter react, phantom connect button react, @solana/wallet-adapter-react setup, wallet adapter phantom example, solana dapp connect wallet, walletmultibutton react, useWallet publicKey",
    lede: "Solana's wallet adapter libraries give a React app one interface to many wallets, Phantom included. The provider components hold the RPC connection and the list of wallets; the UI components render a connect button and modal; hooks expose the connected public key and a function to send a transaction for the user to sign. Phantom also supports the wallet-standard protocol, which the adapter picks up automatically alongside its explicit adapter.",
    short: [
      { b: "Providers at the top of the app.", t: "ConnectionProvider supplies the RPC endpoint; WalletProvider supplies the wallets and connection state. Both go around your app." },
      { b: "One button opens the wallet modal.", t: "WalletModalProvider plus WalletMultiButton renders a connect button that lists installed wallets, including Phantom." },
      { b: "Signing happens in the wallet.", t: "useWallet gives publicKey and sendTransaction; the user approves in Phantom and your app never sees a private key." }
    ],
    blocks: [
      {
        h: "Install and wrap the app",
        p: [
          "Install the core packages and the Phantom adapter. Wrap the app in ConnectionProvider and WalletProvider; connect to mainnet or your chosen endpoint."
        ],
        code: {
          lines: [
            "npm i @solana/web3.js @solana/wallet-adapter-base \\",
            "  @solana/wallet-adapter-react @solana/wallet-adapter-react-ui \\",
            "  @solana/wallet-adapter-wallets",
            "",
            "import { ConnectionProvider, WalletProvider } from '@solana/wallet-adapter-react';",
            "import { WalletModalProvider, WalletMultiButton } from '@solana/wallet-adapter-react-ui';",
            "import { PhantomWalletAdapter } from '@solana/wallet-adapter-wallets';",
            "import '@solana/wallet-adapter-react-ui/styles.css';",
            "",
            "const wallets = [new PhantomWalletAdapter()];",
            "",
            "<ConnectionProvider endpoint={RPC_URL}>",
            "  <WalletProvider wallets={wallets} autoConnect>",
            "    <WalletModalProvider>",
            "      <WalletMultiButton />",
            "      <YourApp />",
            "    </WalletModalProvider>",
            "  </WalletProvider>",
            "</ConnectionProvider>"
          ]
        }
      },
      {
        h: "Using the connection",
        p: [
          "Inside your components call useWallet to get publicKey, connected, connect and sendTransaction. To sign a message or a prepared transaction, pass it to the wallet through the adapter; the wallet shows its approval popup."
        ],
        code: {
          lines: [
            "import { useWallet, useConnection } from '@solana/wallet-adapter-react';",
            "",
            "function BuyButton() {",
            "  const { publicKey, sendTransaction, connected } = useWallet();",
            "  const { connection } = useConnection();",
            "",
            "  async function onClick() {",
            "    if (!publicKey) return;",
            "    const tx = buildSwapTransaction(publicKey);  // from Jupiter or your program",
            "    const sig = await sendTransaction(tx, connection);",
            "    await connection.confirmTransaction(sig, 'confirmed');",
            "  }",
            "",
            "  return <button disabled={!connected} onClick={onClick}>Buy</button>;",
            "}"
          ]
        }
      },
      {
        h: "Common problems",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Phantom not listed", "Extension not installed or hidden", "Install/unhide; the modal shows 'detected' wallets"],
            ["User rejected the request", "Closed the Phantom popup", "Wrap sendTransaction in try/catch and show a message"],
            ["Transaction simulation failed", "Bad accounts/blockhash or slippage", "Simulate first; refresh blockhash or quote"],
            ["Connected but no publicKey yet", "Connection in progress", "Read connected/publicKey reactively; don't cache null"],
            ["Works on localhost, fails in production", "RPC CORS or domain restriction", "Use an RPC that allows your origin or a backend proxy"]
          ]
        }
      }
    ],
    faq: [
      { q: "How do I connect Phantom in a React app?", a: "Use @solana/wallet-adapter-react with PhantomWalletAdapter inside WalletProvider, render WalletMultiButton, and read publicKey from useWallet after the user connects." },
      { q: "Do I still need PhantomWalletAdapter if Phantom supports wallet standard?", a: "Phantom supports wallet-standard auto-detection, but including PhantomWalletAdapter is harmless and keeps compatibility with older adapter versions." },
      { q: "How do I send a transaction from my React dApp?", a: "Build the transaction (for example from Jupiter's swap API), call sendTransaction(tx, connection) from useWallet, and confirm the returned signature." },
      { q: "Why does Phantom say 'User rejected the request'?", a: "The user closed or cancelled the Phantom approval popup. Catch the error and show a friendly message instead of treating it as a crash." }
    ],
    links: [
      { h: "/qa/solana-sign-in-with-solana-siws-domain-mismatch.html", t: "Sign in with Solana domain mismatch", d: "Why SIWS verification fails when the domain does not match the site." },
      { h: "/qa/solana-verify-wallet-signature-backend.html", t: "Verify a wallet signature on your server", d: "How the backend verifies the signature the wallet produces." },
      { h: "/qa/solana-rpc-cors-403-browser-dapp.html", t: "Solana RPC CORS 403 in browser", d: "Why a browser dApp gets CORS or 403 errors from an RPC endpoint." }
    ]
  },
  {
    slug: "solana-verify-wallet-signature-backend",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Auth",
    question: "How do I verify a Solana wallet signature on my backend to sign a user in?",
    shortQ: "Send the user a random challenge message, have the wallet signMessage it, send back the public key, the message and the signature bytes, then verify the Ed25519 signature against that public key on the server and check the message matches the challenge and has not expired — do not verify a transaction signature alone",
    title: "Verify a Solana Wallet Signature on the Backend (Ed25519) | AutoCat",
    desc: "Sign-in with a Solana wallet: issue a random challenge, get it signed with signMessage, then verify the Ed25519 signature against the public key on your server and check the challenge and expiry.",
    keywords: "verify solana wallet signature, solana sign message backend, sign in with solana verify, ed25519 verify solana, wallet signature authentication, nacl sign detached verify, solana auth message",
    lede: "A Solana wallet can sign an arbitrary message with <code>signMessage</code>. The backend can then verify that the signature was made by the private key for that public key, which proves the user controls the wallet. The signing must be over a server-issued challenge (a nonce with a domain and an expiry), not over a user-supplied string, or a replay attack can sign someone else in.",
    short: [
      { b: "Server issues the challenge.", t: "The backend generates a random nonce, a message with your domain and an expiry, stores it for the session and sends it to the wallet." },
      { b: "Wallet signs the bytes.", t: "Phantom's signMessage returns a signature over the exact UTF-8 bytes of the message. The client sends back publicKey, message and signature (base58 or bytes)." },
      { b: "Server verifies Ed25519.", t: "Verify the signature against the public key with an Ed25519 library, check the message equals the stored challenge and is not expired, then mark the nonce used." }
    ],
    blocks: [
      {
        h: "The flow",
        table: {
          head: ["Step", "Who", "What"],
          rows: [
            ["1", "Server", "Create nonce + message: domain, wallet, nonce, issuedAt, expiry; store in session/db"],
            ["2", "Client wallet", "signMessage(encode(message)) → signature"],
            ["3", "Client", "Send publicKey, message, signature to server"],
            ["4", "Server", "Decode publicKey and signature; Ed25519 verify; compare message; check expiry and nonce unused"],
            ["5", "Server", "Create session/JWT for that wallet, mark nonce used"]
          ]
        }
      },
      {
        h: "Verifying in Node",
        p: [
          "Using tweetnacl (the same Ed25519 implementation Solana uses for transaction signatures), <code>nacl.sign.detached.verify</code> takes the message bytes, the 64-byte signature and the 32-byte public key. Phantom also returns the public key as base58; decode it with bs58."
        ],
        code: {
          lines: [
            "import nacl from 'tweetnacl';",
            "import bs58 from 'bs58';",
            "",
            "function verifySolanaSignature({ publicKey, message, signature }) {",
            "  const pubkeyBytes = bs58.decode(publicKey);        // 32 bytes",
            "  const sigBytes = bs58.decode(signature);            // 64 bytes",
            "  const msgBytes = new TextEncoder().encode(message);",
            "  return nacl.sign.detached.verify(msgBytes, sigBytes, pubkeyBytes);",
            "}",
            "",
            "// then: message === storedChallenge.message",
            "//   && storedChallenge.expiresAt > Date.now()",
            "//   && !storedChallenge.used"
          ]
        }
      },
      {
        h: "Browser side",
        p: [
          "With the wallet adapter, signMessage is available from useWallet or the wallet's own API; with Phantom's provider directly it is <code>window.phantom.solana.signMessage(uint8Array, 'utf8')</code> which returns { signature }."
        ],
        code: {
          lines: [
            "const encoded = new TextEncoder().encode(challengeMessage);",
            "const { signature } = await window.phantom.solana.signMessage(encoded, 'utf8');",
            "await fetch('/api/login', {",
            "  method: 'POST', headers: { 'Content-Type': 'application/json' },",
            "  body: JSON.stringify({",
            "    publicKey: window.phantom.solana.publicKey.toString(),",
            "    message: challengeMessage,",
            "    signature: bs58.encode(signature)",
            "  })",
            "});"
          ]
        }
      }
    ],
    faq: [
      { q: "How do I verify that a user owns a Solana wallet?", a: "Issue a random challenge, have the wallet sign it with signMessage, and verify the Ed25519 signature against the public key on your server. Check the message content and expiry." },
      { q: "Why not just verify a transaction signature?", a: "A transaction signature proves a transaction was signed, not that the user intended to log in. A dedicated message challenge with a nonce prevents replay." },
      { q: "How do I prevent replay attacks on wallet sign-in?", a: "Use a server-generated random nonce with a short expiry, bind it to the domain and the session, store it server-side, and mark it used after successful verification." },
      { q: "Is Sign in with Solana (SIWS) different?", a: "SIWS is a standard message format for this flow. You can implement the raw challenge-sign-verify yourself or follow the SIWS message structure; the verification is the same Ed25519 check." }
    ],
    links: [
      { h: "/qa/solana-sign-in-with-solana-siws-domain-mismatch.html", t: "Sign in with Solana domain mismatch", d: "Why a SIWS signature fails verification when the domain is wrong." },
      { h: "/qa/solana-wallet-adapter-react-connect-phantom.html", t: "Connect Phantom in React", d: "Setting up wallet adapter so a dApp can request a signature." },
      { h: "/qa/solana-signature-verification-failed.html", t: "Signature verification failed", d: "What the error means on a transaction and how it differs from message signing." }
    ]
  },
  {
    slug: "solana-program-deploy-cost-upgrade-authority",
    group: "solana",
    date: "2026-12-21",
    tag: "Solana · Programs",
    question: "How much does it cost to deploy a Solana program, and who can upgrade it later?",
    shortQ: "Deploying a program costs a rent-exempt deposit proportional to the program's byte size — several SOL per megabyte, locked while the program exists and reclaimable when it is closed — plus small deploy transaction fees; the deployer becomes the upgrade authority unless you specify another, and you can hand it over or finalise the program as immutable",
    title: "Solana Program Deploy Cost and Upgrade Authority Explained | AutoCat",
    desc: "Deploying a Solana program requires a rent-exempt deposit scaled to its size (several SOL per MB) plus fees. The deployer is the upgrade authority unless changed or the program is finalised.",
    keywords: "solana program deploy cost, anchor deploy cost sol, solana program rent byte, solana upgrade authority, solana program immutable finalize, solana deploy program size limit, solana program close reclaim rent",
    lede: "A Solana program is an on-chain account holding compiled BPF bytecode. Like any account it must stay rent-exempt, so its deposit scales with its size: larger programs cost more SOL locked up. On top of that, deploying takes transactions whose fees are small. The deployer is recorded as the upgrade authority, which is a powerful key: whoever holds it can replace the program's code at any time, unless the authority is moved to a multisig or the program is finalised as immutable.",
    short: [
      { b: "Cost scales with program size.", t: "The program account must hold a rent-exempt deposit for every byte of bytecode — several SOL per megabyte — plus a small deploy fee. Closing the program returns the deposit." },
      { b: "Deployer = upgrade authority.", t: "The wallet that deploys can upgrade the code unless another authority is passed. Move it to a multisig for production or finalise to lock the program." },
      { b: "Program ID must match.", t: "The program keypair's public key is the program ID. Keep that keypair; it is used during upgrades to sign as the program account." }
    ],
    blocks: [
      {
        h: "What you pay",
        table: {
          head: ["Cost", "Approximate", "Refundable"],
          rows: [
            ["Program account rent", "Proportional to bytecode size — several SOL per MB (about half of the older ~13 SOL/MB rate after the 2025 rent adjustment)", "Yes, on program close"],
            ["Program data account (upgradeable loader)", "Rent for the stored bytecode buffer", "Yes, on close"],
            ["Deploy transactions", "Small network fees per upload chunk", "No"],
            ["Buffer account during deploy", "Temporary rent for the written buffer", "Closed after deploy"]
          ]
        }
      },
      {
        h: "Deploying and setting authority",
        p: [
          "Anchor builds a BPF .so and deploys with <code>anchor deploy</code>; the Solana CLI uses <code>solana program deploy</code>. By default the deployer keypair is the upgrade authority. You can pass a different upgrade authority at deploy time, change it later, or make the program immutable."
        ],
        code: {
          lines: [
            "# build and deploy with Anchor",
            "anchor build",
            "anchor keys sync            # keep program id in sync with declare_id!",
            "anchor deploy",
            "",
            "# deploy with the CLI and a chosen upgrade authority",
            "solana program deploy target/deploy/my_program.so \\",
            "  --program-id target/deploy/my_program-keypair.json \\",
            "  --upgrade-authority <AUTHORITY_PUBKEY>",
            "",
            "# hand over or lock the authority afterwards",
            "solana program set-upgrade-authority <PROGRAM_ID> --new-upgrade-authority <NEW>",
            "solana program deploy --final           # makes it immutable"
          ]
        }
      },
      {
        h: "Upgrade authority as a security decision",
        p: [
          "If the upgrade authority is a single hot wallet, whoever steals that key can change the program and drain user funds. Mature programs move the authority to a multisig (for example Squads) or finalise the program so it can never change. Finalising is irreversible — a bug can no longer be fixed.",
          "A program can be closed to reclaim its rent only if it is no longer needed and the authority allows it; users' accounts holding data under the program are separate accounts.",
          "Chaos/budget: if a deploy fails with 'program too large' or account-space errors, the bytecode itself exceeds deploy limits or the program account has the old size; use a fresh program ID or upgrade with a buffer that matches."
        ],
        warn: "Keep the program's keypair file safe for upgrades, and do not leave a live upgrade authority in a hot wallet for a program that holds user funds."
      }
    ],
    faq: [
      { q: "How much SOL does it cost to deploy a Solana program?", a: "A rent-exempt deposit proportional to the compiled program size — on the order of several SOL per megabyte — plus small transaction fees. The deposit is returned when the program is closed." },
      { q: "Who can upgrade a Solana program after deployment?", a: "The upgrade authority recorded on the program's loader account. The deployer is the default unless another authority is set or the program is finalised as immutable." },
      { q: "Can I make my Solana program immutable?", a: "Yes. Finalising the program removes the upgrade authority permanently, so the code can never be changed." },
      { q: "Why does anchor deploy fail with a program size or program ID error?", a: "The program ID in the keypair, declare_id! and Anchor.toml must match (anchor keys sync fixes this), and the bytecode must fit the deploy limits. Use a fresh deploy or matching buffer for the size." }
    ],
    links: [
      { h: "/qa/solana-anchor-deploy-program-id-mismatch.html", t: "Anchor deploy program ID mismatch", d: "Why anchor deploy changes the program ID or says the program is already in use." },
      { h: "/qa/solana-anchor-idl-account-not-found.html", t: "Anchor IDL account not found", d: "Why Anchor cannot load the IDL for a program." },
      { h: "/qa/solana-squads-create-multisig-treasury.html", t: "Squads multisig treasury", d: "Using a multisig as a program's upgrade authority." }
    ]
  }

];
