#!/usr/bin/env node
/* =====================================================================
   Batch 21d (2026-12-20): fifteen more crypto answers — Aptos account
   and coin store creation, Axelar bridge transfers, Upbit KRW account
   names, KuCoin and MEXC deposits, Coinbase ID verification, Kraken
   withdrawal tiers, HTX address whitelists, OKX's 24-hour security
   hold, and the warning signs of pig-butchering, money-mule job,
   fake support, search-ad wallet phishing, tainted-USDT freezes and
   fake staking withdrawal fees.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 36 */
  {
    slug: "crypto-aptos-coin-store-not-found-register",
    group: "crypto",
    date: "2026-12-20",
    tag: "Aptos · Accounts",
    question: "Why does Aptos say my account does not exist or the coin store is not found?",
    shortQ: "An Aptos address exists on chain only after a transaction creates it, so a newly generated address shows as not found until it receives APT from a wallet or exchange; legacy coins also need a coin store registered before they can be received, while newer fungible assets create their primary store automatically",
    title: "Aptos Account Does Not Exist or Coin Store Not Found | AutoCat",
    desc: "A new Aptos address is not on chain until APT is sent to it. Legacy coins need a registered coin store, while fungible assets auto-create a primary store on first receipt.",
    keywords: "aptos account does not exist, aptos coin store not found, aptos register coin, aptos account not found exchange, aptos first deposit, aptos ecoin store not published, aptos fungible asset store",
    lede: "Aptos is an account-based chain where an address has no state until some transaction touches it. A wallet can generate a keypair offline and show a 0x address, but the network does not know that address until APT is sent to it or it sends a transaction. For non-native coins, the older coin standard also required the recipient to have an on-chain coin store for that specific type before a transfer could land.",
    short: [
      { b: "New addresses need a first APT transfer.", t: "An Aptos account is created when it receives APT; before that, explorers and RPC calls report the account as not found even though the wallet has the key." },
      { b: "Legacy coins need a coin store.", t: "A coin built on the older 0x1::coin module can only be received if the recipient has registered a CoinStore for that coin type." },
      { b: "Fungible assets create their store.", t: "Coins issued as Aptos fungible assets use a primary store that is created automatically the first time the asset is received." }
    ],
    blocks: [
      {
        h: "Creating an Aptos account",
        p: [
          "The simplest way to bring a new Aptos address on chain is to send it APT. Exchanges and wallets that support Aptos use the account transfer function, which creates the recipient account if it does not exist yet. Once the APT arrives, the address exists, can pay gas and can receive other assets.",
          "If an exchange withdrawal form says the address is invalid or the deposit later does not show, check the network first: Aptos mainnet addresses start with 0x and look like other hex addresses, but the same key has a different address format on other chains. A testnet address will not exist on mainnet."
        ],
        table: {
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["Account not found on an explorer", "No transaction has touched this address yet", "Send APT from a wallet or exchange that supports Aptos account creation"],
            ["Deposit of a non-APT coin is stuck", "Recipient has no coin store for that legacy coin", "Register the coin store in the wallet, then have the sender retry"],
            ["First deposit from an exchange is delayed", "Exchange batches withdrawals or waits for confirmations", "Check the withdrawal status on the exchange; wait for the batch"],
            ["Balance shows in wallet but explorer says not found", "Wallet is showing a cached or wrong-network view", "Confirm the network is mainnet and refresh the address on an explorer"],
            ["Fungible asset arrives without registering", "Primary stores auto-create on receipt", "Nothing; the asset should appear once the transaction confirms"]
          ]
        }
      },
      {
        h: "Coin store vs primary fungible store",
        p: [
          "Aptos has two token models. The legacy Coin standard wraps each coin type in a <code>CoinStore</code> resource at the recipient address; a transfer to an address without that resource fails with an <code>ECOIN_STORE_NOT_PUBLISHED</code>-style error. The sender's or recipient's wallet usually offers a register action. The newer Fungible Asset standard manages a primary store derived from the owner address, created automatically when the asset is first received, which removes the manual registration step for newer tokens.",
          "If you are moving a legacy coin to a fresh Aptos account, the order matters: first create the account with APT, then register the coin store (or use a wallet that does it as part of the transfer), then send the coin. Sending the coin first will fail or bounce back."
        ],
        code: {
          lines: [
            "# the order for a fresh Aptos account with a legacy coin:",
            "#   1) send a little APT to the new address  -> creates the account",
            "#   2) register the coin store for that coin type (wallet action)",
            "#   3) send the coin",
            "",
            "# legacy coin store: 0x1::coin::CoinStore<T> at the recipient address",
            "# fungible asset:    primary store at a derived address (auto-created)",
            "",
            "# check the network: mainnet vs testnet vs devnet",
            "# an address generated for one network has no state on another"
          ]
        }
      },
      {
        h: "Why a first deposit from an exchange can look lost",
        p: [
          "Exchanges sometimes need the account to exist before they credit, or they batch Aptos withdrawals and wait for confirmations. If the withdrawal shows as completed on the exchange, copy the transaction hash into an Aptos explorer; that is the ground truth. If the hash is not found, the exchange has not broadcast it yet. If it is found and successful, the account exists and the balance is there even if the wallet has not refreshed.",
          "A wallet that shows 'Account not found' when you first import a new seed is normal for an address that has never transacted; it is not an error and does not mean the key is wrong. Receive APT and the warning goes away."
        ],
        ul: [
          "<b>Send APT first.</b> It creates a new Aptos account and pays the gas for later moves.",
          "<b>Register legacy coin stores before receiving those coins.</b> Newer fungible assets do it automatically.",
          "<b>Confirm the network.</b> Mainnet, testnet and devnet have separate state.",
          "<b>Use the transaction hash.</b> An explorer shows whether the deposit really landed."
        ],
        warn: "Anyone can send an unknown asset to your Aptos address. An unexpected token or NFT is not proof of anything and may be spam; do not interact with links attached to it."
      }
    ],
    faq: [
      { q: "Why does my new Aptos address say account not found?", a: "An Aptos address has no on-chain state until a transaction touches it. A freshly generated address is unknown to the network until it receives APT or sends a transaction. Send it a little APT to create the account." },
      { q: "What is an Aptos coin store?", a: "The legacy Coin standard stores a balance in a CoinStore resource at the recipient address for each coin type. A recipient must have that resource registered before a legacy coin transfer can land." },
      { q: "Does every Aptos token need registration?", a: "Not the newer fungible assets, which use a primary store that is created automatically on first receipt. Legacy coins still need a coin store registered by the recipient's wallet." },
      { q: "My Aptos deposit from an exchange is not showing. What should I check?", a: "Check the withdrawal status and transaction hash on the exchange, look the hash up on an Aptos explorer to confirm the network and success, and refresh the wallet. A batched withdrawal or confirmations can delay the credit." }
    ],
    links: [
      { h: "/qa/crypto-aptos-sequence-number-too-old.html", t: "Aptos sequence number too old", d: "Why a transaction fails after another one from the same account has already landed." },
      { h: "/qa/crypto-sui-gas-object-locked.html", t: "Sui gas object locked", d: "How a move-based chain handles accounts and the asset used for gas." },
      { h: "/qa/solana-account-does-not-exist-new-wallet.html", t: "Solana account does not exist", d: "The same 'new wallet not on chain' idea on Solana and how to fund it." }
    ]
  },

  /* ------------------------------------------------------------------ 37 */
  {
    slug: "crypto-axelar-bridge-transfer-stuck",
    group: "crypto",
    date: "2026-12-20",
    tag: "Axelar · Bridge",
    question: "Why is my Axelar bridge transfer stuck, and how do I track or recover it?",
    shortQ: "An Axelar transfer has three steps — lock or burn on the source chain, approval by the Axelar network, and execution on the destination — and it can sit waiting for destination gas, fail execution on the destination contract, or wait for approvals; track the source transaction on Axelarscan and use its execute or recovery action for the step that stalled",
    title: "Axelar Bridge Transfer Stuck: Track, Execute or Recover | AutoCat",
    desc: "Axelar transfers move through source confirm, network approval and destination execution. A stuck transfer is usually waiting for destination gas or a failed execution; track it on Axelarscan.",
    keywords: "axelar bridge stuck, axelarscan transfer pending, axelar transfer not arrived, axelar execute destination, axelar gateway recovery, axelar gas insufficient, axelar bridge failed",
    lede: "Axelar is a cross-chain messaging network. A token transfer through an Axelar-powered bridge locks or burns the asset on the source chain, the Axelar validators approve the message, and a relayer executes it on the destination chain. Each step is a separate transaction on a separate chain, so a transfer that looks stuck is usually sitting at one of those boundaries — often simply because the destination transaction needs gas on the destination chain.",
    short: [
      { b: "Three steps, three chains.", t: "Source confirmation, Axelar approval and destination execution each happen separately; a delay at any step shows up as pending." },
      { b: "Destination execution needs gas.", t: "The relayer has to pay gas on the destination chain. If the bridge did not collect enough for that gas, execution fails or waits until someone tops it up." },
      { b: "Axelarscan shows the stage.", t: "Search the source transaction hash on Axelarscan; it names the step that is pending or failed and offers the execute or recover action when one is available." }
    ],
    blocks: [
      {
        h: "Following an Axelar transfer by its source hash",
        p: [
          "Every cross-chain transfer begins with a transaction on the source chain. That hash is the key to everything: paste it into Axelarscan (axelarscan.io) and the page shows the route, the destination chain, the amount and the current status. If the source transaction is still unconfirmed, wait; if Axelar has approved the message but the destination execution has not happened, the transfer is waiting on the destination side.",
          "A destination execution can fail for reasons unrelated to Axelar: the destination contract reverted, the recipient address was a contract that rejects the token, or the gas paid was too low for the destination at that moment. A failed execution is not a lost transfer; it can usually be retried from Axelarscan."
        ],
        table: {
          head: ["Status on Axelarscan", "What it means", "What to do"],
          rows: [
            ["Source confirming", "The source transaction needs more confirmations", "Wait; check the source chain explorer"],
            ["Approved / executing on destination", "Axelar approved; relayer is paying destination gas", "Wait a few minutes; refresh the page"],
            ["Insufficient gas / execution failed", "The destination call reverted or ran out of gas", "Use the execute action on Axelarscan; check you have the destination gas token"],
            ["Waiting for approval", "Validators have not yet approved the message", "Wait; very large or unusual messages take longer"],
            ["Completed", "Funds are at the destination address", "Check the destination chain balance and token contract"]
          ]
        }
      },
      {
        h: "Executing or recovering a stuck transfer",
        p: [
          "When a transfer has been approved but not executed, Axelarscan shows an Execute button that sends the destination transaction from your wallet; you need the destination chain's native token for gas (for example ETH, AVAX, BNB or MATIC/POL depending on where the token is going). Some bridges also offer a 'recover' or 'refund' flow through the Axelar Gateway contract for transfers that cannot be delivered, returning the asset to the source address.",
          "If the destination token is an Axelar-wrapped asset (an 'axl' token), check that the destination wallet has been set up for that chain and that the token contract is the correct wrapped asset. A transfer of a different asset to the same address is a normal transfer; the destination asset type is determined by the bridge route you chose."
        ],
        code: {
          lines: [
            "# 1. open Axelarscan and search the source transaction hash:",
            "#      https://axelarscan.io/",
            "#    the page lists: source chain, destination chain, amount, status",
            "",
            "# 2. if execution failed or gas is short:",
            "#      click Execute on the transfer page and sign on the destination",
            "#      the wallet needs the destination chain's gas token",
            "",
            "# 3. if the transfer cannot be delivered:",
            "#      the Gateway contract's recovery flow returns the asset to the",
            "#      source address (check the transfer page for the option)",
            "",
            "# keep the source tx hash and the destination address ready for support"
          ]
        }
      },
      {
        h: "Why waiting longer is sometimes the answer",
        p: [
          "Normal Axelar transfers usually complete in minutes. Longer delays happen with very large amounts that need more approvals, with a congested destination chain, or when the destination chain settles slowly. If Axelarscan shows the message as approved and the destination transaction pending, the system is working on it and there is nothing to fix on the source side.",
          "The one thing not to do is start a second bridge transfer of the same funds to the same destination. If the first one later executes, you will receive twice and be confused about where the extra came from, or you will have spent funds you did not intend to move. If you are unsure, wait for the first transfer to reach a final state on Axelarscan."
        ],
        ul: [
          "<b>Search the source hash on Axelarscan.</b> It is the one place that shows the real stage.",
          "<b>Keep destination gas available.</b> The execute step is paid on the destination chain.",
          "<b>Use the transfer page's Execute or recovery action.</b> Do not send funds to 'unlock' a transfer.",
          "<b>Do not duplicate the transfer.</b> A pending transfer may still complete."
        ],
        warn: "A message from 'Axelar support' asking you to send funds to a wallet or connect to a recovery site is a scam. Recovery happens through the Gateway contract on the transfer's own page, never through a private wallet transfer."
      }
    ],
    faq: [
      { q: "How do I track an Axelar bridge transfer?", a: "Find the source chain transaction hash and search it on Axelarscan. The page shows the source confirmation, Axelar approval and destination execution, and flags the step that is pending or failed." },
      { q: "Why did my Axelar transfer fail on the destination?", a: "The destination execution can run out of gas, revert in the destination contract, or hit a recipient that rejects the token. The transfer can usually be executed again from its Axelarscan page with destination gas available." },
      { q: "What can I do if an Axelar transfer cannot be delivered?", a: "Use the Gateway recovery flow linked from the transfer page to return the asset to the source address. Keep the source transaction hash and destination address for the bridge's support." },
      { q: "How long does an Axelar transfer take?", a: "Usually a few minutes. Large amounts, congested destination chains or delayed approvals can take longer. Check Axelarscan for the actual stage rather than waiting blindly." }
    ],
    links: [
      { h: "/qa/crypto-layerzero-lz-scan-inflight-stuck.html", t: "LayerZero inflight transfer stuck", d: "Another interoperability network and how to track a message in flight." },
      { h: "/qa/crypto-chainlink-ccip-message-execution-failed.html", t: "Chainlink CCIP execution failed", d: "Why a cross-chain message can fail on the destination and how to retry." },
      { h: "/qa/crypto-stargate-bridge-dst-gas-low.html", t: "Stargate destination gas low", d: "The same destination-gas problem on a Stargate bridge transfer." }
    ]
  },

  /* ------------------------------------------------------------------ 38 */
  {
    slug: "crypto-upbit-krw-deposit-account-name-mismatch",
    group: "crypto",
    date: "2026-12-20",
    tag: "Upbit · KRW",
    question: "Why can't I deposit or withdraw KRW on Upbit because of the bank account name?",
    shortQ: "Upbit's KRW deposits and withdrawals only work through the single virtual bank account issued to you in your verified legal name, so a transfer from a different bank account, a corporate or third-party account, or an account under another name is rejected or returned; a name change needs the bank record updated and the verification redone",
    title: "Upbit KRW Deposit Blocked: Bank Account Name Mismatch Fix | AutoCat",
    desc: "Upbit KRW deposits and withdrawals must use the virtual account issued in your own verified name. A third-party account, a different bank account or a name mismatch is rejected or returned.",
    keywords: "upbit krw deposit failed, upbit bank account name mismatch, upbit virtual account, upbit 입출금 계정, upbit krw withdrawal blocked, upbit real name account, upbit deposit returned",
    lede: "Korean crypto exchanges operate under a real-name verification system. Upbit KRW deposits and withdrawals are tied to a single virtual bank account issued to the user after identity verification with a partner bank. The account is in the user's own legal name, and only transfers that start from (or go to) that verified account are accepted. This is why a deposit from a different bank account, a company account, or a family member's account does not arrive.",
    short: [
      { b: "One verified account in your name.", t: "KRW moves between Upbit and the virtual account issued to you; the account holder name must match your verified Upbit identity." },
      { b: "Third-party transfers bounce back.", t: "A deposit sent from another bank account or a name that is not yours is rejected or returned by the bank, often with a fee." },
      { b: "Name changes need a redo.", t: "After a legal name change or a change of verified bank account, the bank record and Upbit's verification have to be updated before transfers work again." }
    ],
    blocks: [
      {
        h: "How the real-name account works",
        p: [
          "When you complete verification with Upbit, the partner bank opens a virtual account in your name and Upbit links it to your account. Deposits are only credited when they come from that exact account; withdrawals can only go to it. The bank and the exchange compare the sender's name with the verified name on the account, and a mismatch stops the transfer at the bank before it ever reaches Upbit.",
          "This also means you cannot route KRW deposit through a friend's account or a corporate account even if that account sends to your virtual account number. The sender name on the bank transfer is what the bank checks, not the destination."
        ],
        table: {
          head: ["Situation", "What happens", "What to do"],
          rows: [
            ["Deposit from a different bank account in your name", "May be rejected if it is not the linked virtual account", "Use the exact account shown on Upbit's KRW deposit page"],
            ["Deposit from a family member or a company account", "Rejected or returned by the bank", "Send the KRW back to the sender's own account; only the verified account may deposit"],
            ["Name changed (marriage, spelling)", "Sending or receiving name no longer matches", "Update the name with the bank and complete Upbit's reverification"],
            ["Withdrawal to another bank account", "Blocked; Upbit only pays the verified account", "Withdraw to the linked account, then transfer from the bank if needed"],
            ["Bank says account is suspended", "Bank-side issue with the virtual account", "Contact the partner bank and Upbit's official support"]
          ]
        }
      },
      {
        h: "Where to find the exact account",
        p: [
          "The KRW deposit page in the Upbit app or web shows the virtual account number and the account holder (your name). Copy it from there rather than from an old screenshot; the account number is the one the bank and Upbit match. The deposit amount and sender name must match the account holder.",
          "If you are transferring from a different bank where you also have an account in your own name, the bank's name check is on the sender name; whether a different bank account is allowed depends on the bank's linkage. In practice the reliable method is to use the virtual account exactly as displayed."
        ],
        code: {
          lines: [
            "# the only KRW accounts that work:",
            "#   deposit  <- your Upbit virtual account (shown on the KRW deposit page)",
            "#   withdraw -> the same virtual account, to your verified name",
            "",
            "# the bank checks:",
            "#   sender name on the transfer == verified account holder name",
            "#   and the account number matches the linked virtual account",
            "",
            "# if your legal name changed:",
            "#   1) update the name with the bank",
            "#   2) complete Upbit's re-verification",
            "#   3) only then try a deposit or withdrawal again"
          ]
        }
      },
      {
        h: "What to do when a deposit was returned",
        p: [
          "A returned deposit usually goes back to the sending bank account, sometimes minus a bank fee, and can take a business day or two. Check the sending bank's statement and contact Upbit's official support with the transfer receipt if it has not come back. Do not send another deposit until the sending account and name are confirmed to match.",
          "Support will never ask for your password, one-time code or a transfer to a 'safe account' to unfreeze funds. If someone contacts you claiming to be from Upbit or the bank and asks for money or codes, end the call and use the numbers on the official app or bank card."
        ],
        ul: [
          "<b>Use the account shown on the Upbit KRW page.</b> It is the verified virtual account in your name.",
          "<b>Third-party transfers are rejected.</b> The bank checks the sender name, not just the destination number.",
          "<b>Name change first, then verification.</b> Both the bank and Upbit must reflect the new legal name.",
          "<b>Never share codes or send money to unfreeze.</b> Official support does not ask for that."
        ],
        warn: "A 'virtual account' number a stranger gives you for a P2P trade is not your verified Upbit account. Sending KRW there is a private transfer with no exchange protection and can be part of a scam or money-laundering scheme."
      }
    ],
    faq: [
      { q: "Why was my KRW deposit to Upbit rejected?", a: "KRW deposits must come from the virtual bank account issued to you in your verified name. A transfer from a different account, a company account or another person's name fails the bank's name check and is returned." },
      { q: "Can I withdraw KRW from Upbit to any bank account in my name?", a: "No. Upbit withdraws KRW only to the verified virtual account linked to your account. From that bank account you can transfer to another account yourself if your bank allows it." },
      { q: "I changed my legal name. What do I need to do?", a: "Update your name with the partner bank and complete Upbit's re-verification so the account holder name matches. Until both are updated, deposits and withdrawals can be blocked." },
      { q: "How long does a returned KRW deposit take?", a: "Usually a business day or two, and possibly less than the original amount due to a bank fee. Check your sending bank's statement and contact Upbit's official support with the transfer receipt if it does not arrive." }
    ],
    links: [
      { h: "/qa/crypto-upbit-withdraw-limit-24h-first-deposit.html", t: "Upbit 24-hour first deposit withdrawal limit", d: "Why a freshly deposited asset cannot be withdrawn for 24 hours." },
      { h: "/qa/crypto-krw-exchange-memo-missing.html", t: "KRW exchange memo missing", d: "Why Korean exchange transfers can need a memo or tag to be credited." },
      { h: "/qa/crypto-coinone-kakao-bank-limit-krw.html", t: "Coinone KakaoBank KRW limit", d: "How another Korean exchange's bank limit works." }
    ]
  },

  /* ------------------------------------------------------------------ 39 */
  {
    slug: "crypto-kucoin-deposit-not-credited",
    group: "crypto",
    date: "2026-12-20",
    tag: "KuCoin · Deposits",
    question: "Why hasn't my deposit arrived on KuCoin yet?",
    shortQ: "A KuCoin deposit is credited only when the transaction matches the coin, network, memo or tag and minimum, and reaches the required confirmations; a wrong network, a missing memo, a contract address the exchange does not accept or a deposit below the minimum will not be credited automatically",
    title: "KuCoin Deposit Not Credited: Network, Memo, Confirmations | AutoCat",
    desc: "A KuCoin deposit needs the right coin, network, memo and minimum, plus the required confirmations. A wrong network or missing tag is not credited automatically and needs a recovery request.",
    keywords: "kucoin deposit not credited, kucoin deposit missing, kucoin wrong network deposit, kucoin memo missing, kucoin deposit pending, kucoin deposit recovery, kucoin confirmations",
    lede: "A centralized exchange deposit is an accounting event: the exchange watches its deposit addresses on each network and credits your account when a matching transaction reaches its confirmation count. KuCoin supports many coins across many networks, and each coin's deposit page specifies the network, the memo or tag (if needed), the minimum amount and the confirmations. A deposit that does not satisfy all of those is not credited automatically, even though the transaction is on chain.",
    short: [
      { b: "Match coin, network and memo.", t: "Sending the right coin on the wrong network, or omitting a memo or tag, does not credit the account and may make recovery a manual process." },
      { b: "Confirmations and minimums apply.", t: "KuCoin credits only after its required number of confirmations and ignores deposits below the coin's stated minimum." },
      { b: "Recovery is a ticket, not a button.", t: "For a wrong-network or missing-memo deposit, the exchange may offer a recovery service with a fee and a review; it is not instant and not guaranteed." }
    ],
    blocks: [
      {
        h: "Check the deposit record against the coin's rules",
        p: [
          "Open KuCoin's deposit history for the coin and look at the status: pending confirmations, completed, or no record at all. If there is no record, the transaction did not match the coin's deposit rules — usually the wrong network or a contract transfer the exchange does not watch. Then compare the transaction on a block explorer with the deposit page's instructions: the exact network name, the address, the memo or tag, the minimum amount and the required confirmations.",
          "A deposit to a network that differs from the one selected on the KuCoin page (for example USDT TRC-20 sent to an ERC-20 address) is the most common reason a transaction appears on chain and never in the account. Some exchanges watch the same address on several networks; the memo or tag identifies the user when they do."
        ],
        table: {
          head: ["What happened", "Will it credit automatically?", "Next step"],
          rows: [
            ["Right coin, network, memo", "Yes, after the confirmations", "Wait; check the deposit record status"],
            ["Right network, memo or tag missing", "No", "Open a support ticket; recovery may be possible with a fee"],
            ["Wrong network or wrong coin", "No", "Ticket with the tx hash; recovery is at the exchange's discretion"],
            ["Deposit below the minimum", "No", "The amount is usually not recoverable"],
            ["Sent to a token contract address", "Usually no", "Ticket; contract deposits are often lost"],
            ["Network under maintenance", "Paused until it resumes", "Wait for the coin's deposit status to return to normal"]
          ]
        }
      },
      {
        h: "What to gather before opening a ticket",
        p: [
          "Support can only trace a deposit with the transaction hash and the exact deposit details. Copy the tx hash from the sending wallet, the coin, the network, the amount, the KuCoin deposit address you used and the screenshot of the KuCoin deposit page (showing the network and memo). If you sent from an exchange, also keep the withdrawal record.",
          "Do not send a test deposit to 'activate' anything and do not send funds to any address a chat agent gives you. KuCoin's official support works through the ticket system in the app or website; a Telegram or WhatsApp 'KuCoin support' account is an impersonator."
        ],
        code: {
          lines: [
            "# before opening a ticket, collect:",
            "#   - transaction hash (txid) from the sending wallet/exchange",
            "#   - coin and network you sent",
            "#   - amount and destination address",
            "#   - KuCoin deposit page screenshot (network, memo/tag, minimum)",
            "#   - sending wallet/exchange withdrawal record",
            "",
            "# check the transaction on the matching explorer:",
            "#   confirmations, token contract, memo field if any",
            "",
            "# a missing memo or wrong network recovery is a manual review",
            "# with a fee at the exchange's discretion, not a guaranteed return"
          ]
        }
      },
      {
        h: "Preventing the next one",
        p: [
          "Always copy the deposit address from KuCoin's own deposit page and check the network name there; do not reuse a saved address from another coin or another exchange. If the page shows a memo or tag, include it exactly. If you are moving a token for the first time, send a small test amount and confirm it credits before sending the rest.",
          "For coins with several networks (USDT, USDC and many others), the ticker alone is not enough: the network is part of the deposit. A withdrawal from another exchange asks you to pick a network; the two selections must match."
        ],
        ul: [
          "<b>Copy the address and network from KuCoin each time.</b> Saved addresses from another coin do not carry the memo or network.",
          "<b>Include the memo or tag exactly.</b> It identifies your account on shared addresses.",
          "<b>Send a small test first.</b> Especially for a coin or network you have not used before.",
          "<b>Use official support only.</b> Open a ticket in the KuCoin app or website."
        ],
        warn: "A wrong-network or missing-memo deposit is not automatically recoverable and may carry a recovery fee. Treat the network and memo as part of the address before you send."
      }
    ],
    faq: [
      { q: "Why hasn't my KuCoin deposit shown up?", a: "Check the deposit record: it may be waiting for confirmations, or missing because the coin, network or memo did not match KuCoin's deposit instructions. A wrong network or missing memo is not credited automatically." },
      { q: "Can KuCoin recover a deposit sent on the wrong network?", a: "Sometimes, through a manual recovery request with a fee and a review. It is not guaranteed and depends on whether the exchange controls the keys for the destination. Open a ticket with the transaction hash." },
      { q: "I forgot the memo or tag on a KuCoin deposit. What now?", a: "The funds arrive at the exchange's shared address but are not attributed to your account. Open a support ticket with the tx hash and proof of ownership; the exchange may credit it after a manual check and a fee." },
      { q: "How many confirmations does KuCoin require?", a: "It varies by coin and network and is shown on each coin's deposit page. The deposit record will say how many confirmations are still pending." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo or tag missing", d: "Why a shared deposit address needs the memo to identify your account." },
      { h: "/qa/crypto-exchange-minimum-deposit-not-credited.html", t: "Exchange minimum deposit not credited", d: "Why a deposit below the exchange's minimum is not credited." },
      { h: "/qa/crypto-kucoin-trading-password-reset.html", t: "KuCoin trading password reset", d: "How the separate KuCoin trading password is recovered." }
    ]
  },

  /* ------------------------------------------------------------------ 40 */
  {
    slug: "crypto-coinbase-id-verification-failed-retry",
    group: "crypto",
    date: "2026-12-20",
    tag: "Coinbase · KYC",
    question: "Why does Coinbase keep asking me to re-verify my identity or fail my ID upload?",
    shortQ: "Coinbase's identity check fails on poor document photos (glare, crop, expiry), a name that does not exactly match the account, a failed liveness selfie, or a location or VPN mismatch; repeated attempts move the account to manual review, which can limit deposits and withdrawals until an agent clears it",
    title: "Coinbase ID Verification Failed or Re-Verification Loop | AutoCat",
    desc: "Coinbase ID checks fail on blurry or expired documents, a name mismatch, a failed selfie or a VPN. Repeated attempts trigger manual review, which can limit withdrawals until cleared.",
    keywords: "coinbase id verification failed, coinbase verify identity loop, coinbase re-verification, coinbase kyc failed, coinbase account under review, coinbase selfie verification, coinbase id upload rejected",
    lede: "Coinbase is a regulated exchange, so it has to know who its customers are and re-check them when something changes. An identity check can fail for ordinary reasons — a photo that is blurry or cropped, a document that has expired, a name that differs from the bank or legal name, a selfie that did not pass the liveness check, or an IP address that suggests a different country — and each failed attempt adds to the record that pushes the account into manual review.",
    short: [
      { b: "Document quality is the usual failure.", t: "A driver's licence or passport photo has to show all four corners, no glare, not expired and the exact legal name on the account." },
      { b: "Name and address must match.", t: "A nickname, a shortened name, or a different address from the bank or utility record fails the automated match even when the document is genuine." },
      { b: "Location and VPN flags.", t: "Opening Coinbase through a VPN or from a country the account is not registered in looks like fraud and triggers a re-verification or review." }
    ],
    blocks: [
      {
        h: "What the verification is checking",
        p: [
          "Coinbase's KYC compares the document's name, date of birth and photo with the account details you entered, then checks the document's security features and whether the selfie matches the document photo. It also looks at the country and network the session comes from. Any mismatch — a middle name omitted, a hyphenated surname entered without the hyphen, an address from a different country — makes the automated check fail.",
          "After several failed attempts the account often goes to 'under review'. During that time trading or withdrawals may be limited and the only way forward is for a human reviewer to look at the documents. Sending more attempts can make the queue longer, not shorter."
        ],
        table: {
          head: ["Symptom", "Likely cause", "What to do"],
          rows: [
            ["Photo rejected immediately", "Glare, blur, cropped corners or expired document", "Retake in even light on a flat surface, full document, unexpired"],
            ["Name mismatch", "Nickname or different legal name than the document", "Use the exact legal name on the document; update with support if needed"],
            ["Selfie loop", "Liveness check failing because of lighting or glasses", "Face the camera directly, no hat or sunglasses, good front light"],
            ["Account under review", "Too many attempts or a risk flag", "Stop retrying; wait for Coinbase support to review and reply"],
            ["Verification asked again after months", "Periodic re-verification or an account change", "Re-submit the same clean document and selfie"],
            ["Region not supported", "Country or VPN mismatch", "Turn off the VPN and use the account in its registered country"]
          ]
        }
      },
      {
        h: "Getting through a re-verification cleanly",
        p: [
          "Before uploading, check the account's legal name, date of birth and address in settings — they must match the document exactly. Take the document photo with a phone camera in daylight, laid flat, all four corners inside the frame, no reflection or shadow. For a selfie, look straight at the camera in a well-lit room without a hat or dark glasses. Do it in one session from your usual network and without a VPN.",
          "If the app has been looping, stop. Open the official Coinbase app or website, find the support/verification message and follow the appeal or contact path there. Do not use a third-party 'KYC fix' service and do not send ID photos or a selfie video to anyone in a chat."
        ],
        code: {
          lines: [
            "# a clean Coinbase verification submission:",
            "#   - legal name, date of birth and address exactly as on the ID",
            "#   - unexpired government ID, all four corners, no glare",
            "#   - a front-facing selfie in good light, face unobstructed",
            "#   - no VPN; the usual home network",
            "#   - one submission; stop after two failures and contact support",
            "",
            "# check the account's review status in the official app:",
            "#   Account -> Settings -> Identity verification",
            "#",
            "# Coinbase support only communicates through its official app/site;",
            "# it never asks for a password, a 2FA code, or a seed phrase."
          ]
        }
      },
      {
        h: "Why 'under review' can take a while",
        p: [
          "Manual review is a queue staffed by humans and, in busy periods, can take days. The account is usually not closed; it is restricted until the reviewer is satisfied. During the review, do not open a second Coinbase account or try to move funds through another person's account — that looks like evasion and can turn a review into a freeze.",
          "If the review rejects the documents, the message usually says what was unreadable or mismatched. Fix that specific item and resubmit once. If the account is registered in a country Coinbase does not serve, no document will pass; the honest path is to withdraw to your own wallet or bank and use a service available in your location."
        ],
        ul: [
          "<b>Match your legal name exactly.</b> The document and the account details have to agree.",
          "<b>Photograph the whole document.</b> Corners, no glare, not expired.",
          "<b>Stop after repeated failures.</b> More attempts lengthen the review queue.",
          "<b>Use only official support.</b> No third-party KYC service or chat agent."
        ],
        warn: "A message claiming to be Coinbase support and asking for an ID photo, selfie video, password or 2FA code in a chat is a phishing attempt. Verification happens only inside the official app or website."
      }
    ],
    faq: [
      { q: "Why does Coinbase keep failing my ID verification?", a: "The most common reasons are a blurry, cropped, glared or expired document; a name that does not exactly match the account's legal name; a failed selfie liveness check; or a VPN or location mismatch. Fix the specific item and submit once." },
      { q: "What does 'account under review' mean on Coinbase?", a: "The automated check was not satisfied and a human reviewer has to look at the account. Withdrawals or trading can be limited during the review; opening more accounts or sending more attempts usually delays it." },
      { q: "Can I speed up Coinbase identity review?", a: "Not really. Make sure the account details and documents are consistent, do not keep retrying, and reply to any official request for information in the app. A second account or a third-party service makes it worse." },
      { q: "Coinbase says my region is not supported. What can I do?", a: "If the account is registered in a country Coinbase does not serve, identity verification will not pass. Withdraw your funds to your own wallet or bank and use an exchange available in your country." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-account-under-review-hold.html", t: "Coinbase account under review hold", d: "What the review hold restricts and how long it can last." },
      { h: "/qa/crypto-coinbase-withdrawal-pending.html", t: "Coinbase withdrawal pending", d: "Why a Coinbase withdrawal can stay pending after approval." },
      { h: "/qa/crypto-coinbase-ach-insufficient-funds-reversal.html", t: "Coinbase ACH reversal", d: "Why an ACH buy can be reversed when the bank transfer fails." }
    ]
  },

  /* ------------------------------------------------------------------ 41 */
  {
    slug: "crypto-kraken-withdrawal-limit-tier-verification",
    group: "crypto",
    date: "2026-12-20",
    tag: "Kraken · Limits",
    question: "Why is my Kraken withdrawal limit lower than expected, and how do I raise it?",
    shortQ: "Kraken sets daily and monthly withdrawal limits by verification tier, asset and payment method, and a recent password or 2FA change, a new device or an unsettled fiat deposit adds a temporary hold; raise the limit by completing the next verification tier and check the account's security holds before assuming a bug",
    title: "Kraken Withdrawal Limit Lower Than Expected: Tiers and Holds | AutoCat",
    desc: "Kraken withdrawal limits depend on verification tier, asset and method, and new security changes or unsettled deposits add temporary holds. Complete the next tier to raise the limit.",
    keywords: "kraken withdrawal limit, kraken verification tier limits, kraken withdrawal hold, kraken raise withdrawal limit, kraken 24 hour hold 2fa, kraken intermediate verification, kraken funding limit",
    lede: "Kraken's withdrawal limits are not one number. They depend on your account's verification tier (Starter, Intermediate or Pro), the asset and the withdrawal method (crypto network, bank transfer, etc.), and they reset over daily or monthly windows. On top of the limits, Kraken places temporary holds on withdrawals after certain security events and while a fiat deposit has not settled.",
    short: [
      { b: "Limits follow the verification tier.", t: "A Starter account has low limits, Intermediate raises them, and Pro verification raises them further; each tier unlocks more assets and methods." },
      { b: "Security changes add a hold.", t: "Changing the password or 2FA, disabling 2FA, or logging in from a new device or location can pause withdrawals for a period as protection." },
      { b: "Unsettled deposits are not withdrawable.", t: "A fiat deposit (ACH, bank transfer) or a crypto deposit still waiting for confirmations is not yet available to withdraw." }
    ],
    blocks: [
      {
        h: "Finding which limit or hold applies",
        p: [
          "Kraken's account page shows the current verification tier and the withdrawal limits for your asset; the withdrawal screen shows the amount available now. If the limit looks lower than the tier's published figure, check the transaction history for security changes and recent deposits. A password or 2FA reset, a new API key with withdrawal permission, or a login from a new device can trigger a temporary withdrawal lock; a fiat deposit that has not cleared holds its own value.",
          "Different assets also have different limits: a bank withdrawal limit is not a crypto limit, and some assets have network-specific minimums or limits. Compare the limit on the exact asset and method you are trying to use, not a general number from a help page."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["Limit lower than the tier table", "Daily or monthly window already partly used", "Check the used/remaining amount for the period"],
            ["Withdrawals paused completely", "Recent password/2FA change or new device", "Wait for the hold to expire; check the email notice"],
            ["Fiat not available to withdraw", "Deposit still settling (ACH or bank transfer)", "Wait for settlement; the ledger shows pending"],
            ["Crypto deposit not counted", "Confirmations not reached", "Wait for confirmations; check the deposit status"],
            ["Tier is still Starter", "Identity verification not completed to Intermediate/Pro", "Complete the next tier in the verification section"]
          ]
        }
      },
      {
        h: "Raising the limit",
        p: [
          "The only way to raise the limit is to complete the next verification tier: supply the documents and address proof Kraken asks for, then wait for approval. There is no legitimate outside service that raises a Kraken limit. For a one-off need, splitting the withdrawal across the limit period or using a different supported asset and network may help, but the per-period caps still apply.",
          "For API users, check the API key's permissions and IP allowlist: a key without withdrawal permission or from a non-allowlisted IP returns a permission error regardless of the account limit. And remember that a master key with withdrawal enabled is far riskier than a trading-only key."
        ],
        code: {
          lines: [
            "# where to check on Kraken:",
            "#   Settings -> Verification        -> tier and limits",
            "#   Balances / Withdraw             -> available now for the asset",
            "#   History                         -> recent security changes and deposits",
            "",
            "# typical temporary holds:",
            "#   - password or 2FA change / 2FA disabled",
            "#   - login from a new device or country",
            "#   - ACH or bank deposit not yet settled",
            "",
            "# API keys: a withdrawal-permission key must be IP allowlisted;",
            "# a trading-only key will never withdraw no matter the account limit"
          ]
        }
      },
      {
        h: "Why a withdrawal fails even under the limit",
        p: [
          "Even below the limit, a withdrawal can be rejected for a wrong network, an address that is not in the allowed format, a 2FA code that expired, or a security hold. Check the exact error text: a limit message names the limit, a hold message names the security event, and a validation message points at the address or method.",
          "If a withdrawal is marked pending rather than rejected, it may be queued for risk review or the network may be congested. Do not send a second withdrawal of the same amount; wait for the first to resolve or cancel it from the history if Kraken offers a cancel."
        ],
        ul: [
          "<b>Check the tier and the period window.</b> The limit is per asset and per method.",
          "<b>Look for security holds.</b> A recent password or 2FA change can pause withdrawals.",
          "<b>Wait for deposits to settle.</b> Unsettled fiat is not withdrawable value.",
          "<b>Verify the address and network.</b> A validation error is not a limit problem."
        ],
        warn: "Kraken support will never ask you to send funds to a wallet to 'verify' or 'unlock' a withdrawal, or to share a 2FA code. Any such request is a scam."
      }
    ],
    faq: [
      { q: "Why is my Kraken withdrawal limit so low?", a: "Kraken's limits depend on your verification tier, the asset and the withdrawal method, and on how much of the daily or monthly window is already used. Complete the next verification tier to raise them." },
      { q: "Why can't I withdraw right after changing my password or 2FA?", a: "Kraken puts a temporary security hold on withdrawals after a password or 2FA change, a new device or a suspicious login. The hold expires on its own; check the email notice and the account history." },
      { q: "How do I raise my Kraken verification tier?", a: "Complete the next tier in Kraken's verification section with the documents and address proof it requests and wait for approval. No outside service can raise the limit." },
      { q: "Why does my Kraken API withdrawal fail even with a high limit?", a: "Check the API key's permissions and IP allowlist. A trading-only key cannot withdraw, and a key used from an IP outside its allowlist is rejected regardless of the account's limits." }
    ],
    links: [
      { h: "/qa/crypto-kraken-ach-withdrawal-7-day-hold.html", t: "Kraken ACH withdrawal 7-day hold", d: "Why a deposit or withdrawal connected to ACH can be held for seven days." },
      { h: "/qa/crypto-kraken-pro-api-invalid-nonce.html", t: "Kraken API invalid nonce", d: "The nonce error that Kraken's API returns when requests arrive out of order." },
      { h: "/qa/crypto-gemini-active-trader-withdrawal-hold.html", t: "Gemini withdrawal hold", d: "Another exchange's withdrawal hold and how it is released." }
    ]
  },

  /* ------------------------------------------------------------------ 42 */
  {
    slug: "crypto-mexc-deposit-not-credited-memo",
    group: "crypto",
    date: "2026-12-20",
    tag: "MEXC · Deposits",
    question: "My MEXC deposit hasn't shown up — is it the memo, network, or confirmations?",
    shortQ: "MEXC credits a deposit only when the coin, the exact network, any memo or tag and the minimum all match, and it reaches the required confirmations; the most common misses are choosing the wrong network for a multi-network coin, omitting a memo on a shared address, or sending below the minimum",
    title: "MEXC Deposit Not Credited: Memo, Network or Confirmations | AutoCat",
    desc: "MEXC requires the exact coin network, memo or tag and minimum, plus confirmations. A wrong network or missing memo is not credited automatically and needs a manual recovery request.",
    keywords: "mexc deposit not credited, mexc deposit missing, mexc wrong network, mexc memo missing, mexc deposit pending, mexc deposit recovery, mexc confirmations",
    lede: "MEXC lists many coins, often with several networks for the same ticker. Each coin's deposit page states the network, the deposit address, an optional memo or tag, the minimum deposit and the confirmations needed. The exchange's deposit watcher credits your account only for a transaction that matches those fields. If the deposit record is empty and the transaction is confirmed on chain, one of those fields did not match.",
    short: [
      { b: "The network is part of the deposit.", t: "USDT, USDC and many tokens exist on several chains; sending on a different chain than the one selected in MEXC is not credited." },
      { b: "Memo or tag identifies you.", t: "On a shared deposit address, the memo or tag tells MEXC which account the deposit belongs to; without it the credit waits for a manual claim." },
      { b: "Minimum and confirmations are checked.", t: "A deposit below the stated minimum or still short of the required confirmations has not met the exchange's credit rule yet." }
    ],
    blocks: [
      {
        h: "Comparing your transaction with MEXC's deposit page",
        p: [
          "Open MEXC's deposit history for the coin and note whether there is a record at all. Then open the exact transaction on the explorer for the network you used and check the recipient address, the token contract (for a token), the memo field and the amount. If the address or contract belongs to another network, MEXC's watcher never saw the transaction. If the address matches but the memo is missing on a memo coin, the funds arrived at MEXC's shared address without identifying the account.",
          "MEXC also shows the deposit status as confirming until the required number of confirmations is reached. A recent transaction that the explorer marks as confirmed can still be a few blocks short of the exchange's threshold, especially on networks with long finality."
        ],
        table: {
          head: ["Cause", "Deposit record", "What to do"],
          rows: [
            ["Still confirming", "Pending with confirmation count", "Wait for the required confirmations"],
            ["Wrong network", "No record", "Open a recovery request with the tx hash; possible only if MEXC supports that chain"],
            ["Missing memo or tag", "No record or unmatched", "Support ticket with the tx hash and proof of sending"],
            ["Below minimum", "No record", "Not recoverable; the minimum is shown on the deposit page"],
            ["Sent to a token contract", "No record", "Usually lost; contact support with the tx hash"],
            ["Network maintenance", "Deposit paused notice", "Wait until the coin's deposit status is back to normal"]
          ]
        }
      },
      {
        h: "Filing a recovery request",
        p: [
          "For a wrong-network or missing-memo deposit MEXC may have a recovery process, often in the support center, with a review and a fee. Prepare the transaction hash, the coin and network you actually sent, the amount, the sending address or exchange withdrawal record, and the MEXC deposit address. Do not send additional funds as a 'verification'; no legitimate recovery asks for that.",
          "Recovery is not guaranteed: if MEXC does not control the key where the funds landed (for example a token contract or an address on a chain it does not support), there is nothing to credit. The outcome depends on the case, and the fee is deducted from the recovered amount."
        ],
        code: {
          lines: [
            "# gather for the MEXC ticket:",
            "#   - tx hash from the sending wallet / exchange",
            "#   - coin and the network actually used",
            "#   - amount, sender address, MEXC deposit address",
            "#   - screenshot of the MEXC deposit page (network, memo, minimum)",
            "",
            "# verify on the explorer:",
            "#   - token contract matches the MEXC network's contract",
            "#   - memo/tag present if the coin requires one",
            "#   - confirmations >= MEXC's required number",
            "",
            "# recovery is a manual review with a fee, not an instant credit;",
            "# a deposit below the minimum is not recoverable"
          ]
        }
      },
      {
        h: "Avoiding the mistake next time",
        p: [
          "Copy the deposit address from MEXC's own page every time and check the network name on the same screen. When withdrawing from another exchange or wallet, select the identical network; a USDT withdrawal from an exchange asks you to pick a chain, and that chain must match MEXC's deposit network. If the deposit page shows a memo or tag, put it in the memo field exactly.",
          "For a new coin or network, send a small test amount first. And check the deposit page for maintenance: a coin in maintenance can have deposits paused even though the address is shown."
        ],
        ul: [
          "<b>Match the chain on both sides.</b> The same ticker on another network is a different asset.",
          "<b>Include the memo or tag.</b> Shared addresses need it to attribute the deposit.",
          "<b>Check the minimum and confirmations.</b> Both are on the deposit page.",
          "<b>Test with a small amount first.</b> Confirm the credit before sending the rest."
        ],
        warn: "Never send funds to a wallet address given by someone on Telegram or in a chat claiming to be MEXC support. Recovery requests go through the official support ticket only."
      }
    ],
    faq: [
      { q: "Why hasn't my MEXC deposit arrived?", a: "Check the deposit history: it may be confirming, or missing because the coin, network, memo or minimum did not match MEXC's deposit page. A wrong network or missing memo does not credit automatically." },
      { q: "Can MEXC recover a deposit sent on the wrong network?", a: "Sometimes, if MEXC controls the keys for the address on that network and the coin is supported there. It is a manual recovery request with a fee and no guarantee. Open a ticket with the transaction hash." },
      { q: "I forgot the memo on an MEXC deposit. What happens?", a: "The funds land at MEXC's shared address without identifying your account. Contact support with the tx hash, sending address and screenshot of the deposit; a manual check may credit it for a fee." },
      { q: "What is the minimum deposit on MEXC?", a: "Each coin has its own minimum, shown on the deposit page. A deposit below that minimum is not credited and is generally not recoverable, so check it before sending." }
    ],
    links: [
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo or tag missing", d: "Why a shared deposit address needs a memo or tag to identify the account." },
      { h: "/qa/crypto-usdt-sent-wrong-network-recovery.html", t: "USDT sent to the wrong network", d: "What recovery is possible when a stablecoin goes to the wrong chain." },
      { h: "/qa/crypto-mexc-assessment-zone-delist.html", t: "MEXC assessment zone and delisting", d: "What the assessment zone means for a token and its trading." }
    ]
  },

  /* ------------------------------------------------------------------ 43 */
  {
    slug: "crypto-htx-withdrawal-address-whitelist-2fa",
    group: "crypto",
    date: "2026-12-20",
    tag: "HTX · Security",
    question: "Why can't I withdraw from HTX to a new address, or why does it ask for extra verification?",
    shortQ: "HTX protects withdrawals with a per-account security layer: new withdrawal addresses can sit in a whitelist or hold period before they are usable, 2FA (an authenticator code plus email or SMS) is required, and a new login device or a recent security change can pause withdrawals; KYC level and risk review add their own limits",
    title: "HTX Withdrawal to New Address Blocked: Whitelist and 2FA | AutoCat",
    desc: "HTX can hold new withdrawal addresses for a period, requires 2FA codes, and pauses withdrawals after a new device login or security change. KYC level and risk review add further limits.",
    keywords: "htx withdrawal blocked, htx new address whitelist, htx withdrawal 2fa, htx withdrawal verification, htx address book 24 hours, htx withdrawal limited, htx security verification",
    lede: "HTX (formerly Huobi) treats a withdrawal as the most sensitive action on the account, so it layers checks around it: an address book or whitelist with a waiting period for new addresses, two-factor authentication for every withdrawal, a hold after a new device or security setting change, and KYC-level limits. A withdrawal blocked or asking for extra verification is usually one of these protections working rather than a fault.",
    short: [
      { b: "New addresses can be held.", t: "An address added to the withdrawal list may not be usable until a waiting period passes, and some accounts can enable a strict whitelist that blocks every unlisted address." },
      { b: "2FA is required every time.", t: "HTX asks for an authenticator code and often an email or SMS code for withdrawals; a code that expired or a device whose clock is off fails the check." },
      { b: "Security changes pause withdrawals.", t: "Changing the password, resetting 2FA or logging in from a new device usually starts a temporary withdrawal hold as protection." }
    ],
    blocks: [
      {
        h: "The layers that can block a withdrawal",
        p: [
          "The address list: when you add a new withdrawal address, HTX may keep it pending for a period (commonly 24 hours) before it becomes active. If address whitelist mode is enabled, any address not on the list is refused outright. Some accounts enable this through the security center; it can be changed there but the new address still waits.",
          "The authentication layer: a withdrawal needs the authenticator code (TOTP) and often an email or SMS confirmation. A phone whose clock drifts more than about a minute produces codes the server rejects; resync the time in the authenticator app. If you lost the 2FA device, the reset is a separate verification flow with its own wait.",
          "The account layer: a KYC level sets daily withdrawal limits, a withdrawal address may need to match the account's verified name for fiat, and a risk-control review can freeze a withdrawal that looks unusual until documents are provided."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["New address shows as pending", "Address-book waiting period", "Wait for the hold to end; do not add a duplicate"],
            ["'Address not on whitelist'", "Whitelist mode is enabled", "Add the address in the address book or disable whitelist after the wait"],
            ["2FA code invalid", "Wrong code, expired code, or device clock drift", "Resync time, enter the fresh code, use the backup codes"],
            ["Withdrawal paused after login", "New device or location hold", "Wait for the hold; confirm the email notice from HTX"],
            ["Withdrawal over the limit", "KYC level limit for the day", "Check the level and limit; complete higher verification if needed"]
          ]
        }
      },
      {
        h: "Fixing the specific block",
        p: [
          "Work through the layers in order. First check whether the wallet address is in HTX's address book and whether it is still pending; a second address with the same name does not speed up the first. Then check the security center for whitelist mode. Then look at the authentication: use a fresh code from a synced authenticator and complete the email confirmation within its window.",
          "If the block is a device or security hold, the notice is in HTX's messages or email and it names the waiting period. Do not try to bypass it by using a VPN or another account; that is the kind of behaviour the hold is designed to catch and can extend it."
        ],
        code: {
          lines: [
            "# HTX withdrawal checklist:",
            "#   1. address in the address book and active (new addresses can wait)",
            "#   2. whitelist mode allows this address (if enabled)",
            "#   3. authenticator code fresh and the phone clock synced",
            "#   4. email/SMS confirmation completed in its time window",
            "#   5. no recent password/2FA change or new device hold",
            "#   6. amount within the day's KYC-level limit",
            "#   7. the coin's network is not under maintenance",
            "",
            "# if 2FA is lost: use the official security reset flow,",
            "# which has its own verification and waiting period"
          ]
        }
      },
      {
        h: "Keeping an address whitelist without locking yourself out",
        p: [
          "If you enable a withdrawal whitelist, keep a backup of the addresses you actually use and leave one address you control. A whitelist is strong protection against a drained account, but it also means a new address is unavailable for the waiting period when you are in a hurry. Plan a transfer to a new address accordingly.",
          "Keep the backup codes for 2FA offline. Losing the phone and the backup codes at the same time turns a 2FA reset into a long identity-verification process, and during a market move that delay is the real cost."
        ],
        ul: [
          "<b>Wait out the new-address hold.</b> Adding the same address twice does not skip it.",
          "<b>Sync the authenticator clock.</b> A device a minute off gets codes rejected.",
          "<b>Check whitelist mode.</b> It blocks every address not on the list.",
          "<b>Keep 2FA backup codes offline.</b> A lost phone should not mean a lost account."
        ],
        warn: "HTX support will never ask for your password or authenticator code, or tell you to move funds to a 'safe account' to release a withdrawal. A message asking for any of those is a phishing attempt."
      }
    ],
    faq: [
      { q: "Why can't I withdraw from HTX to a new address?", a: "HTX can put a waiting period on a newly added withdrawal address and can block every address not on a whitelist if whitelist mode is on. Check the address book status and the security center." },
      { q: "Why does HTX say my 2FA code is invalid?", a: "The code may be expired, entered for the wrong operation, or generated by an authenticator whose clock has drifted. Sync the time in the app and enter a fresh code; use your offline backup codes if the device is lost." },
      { q: "HTX paused withdrawals after I logged in on a new phone. Why?", a: "A login from a new device or location starts a temporary security hold on withdrawals. The hold expires after the period named in HTX's notice; using a VPN or another account can extend it." },
      { q: "How do I raise my HTX withdrawal limit?", a: "The daily limit follows your KYC verification level. Complete the next level in HTX's verification center, and check whether the asset or network itself has a separate limit or maintenance window." }
    ],
    links: [
      { h: "/qa/crypto-htx-kyc-level-withdraw-limit.html", t: "HTX KYC level withdrawal limit", d: "How the verification level sets the daily withdrawal limit." },
      { h: "/qa/crypto-crypto-com-withdrawal-whitelist-24h.html", t: "Crypto.com 24-hour withdrawal whitelist", d: "Another exchange's waiting period for a new withdrawal address." },
      { h: "/qa/crypto-bithumb-external-wallet-whitelist.html", t: "Bithumb external wallet whitelist", d: "How a Korean exchange registers and holds external wallet addresses." }
    ]
  },

  /* ------------------------------------------------------------------ 44 */
  {
    slug: "crypto-pig-butchering-romance-investment-scam",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safety · Pig Butchering",
    question: "What is a pig-butchering crypto scam, and what are the warning signs?",
    shortQ: "Pig butchering is a long-running investment scam: a stranger builds trust over dating apps, social media or a wrong-number text, introduces a trading or staking platform showing large fake profits, and lets a small withdrawal work before demanding more money for fees or taxes; the platform is fake and the withdrawals stop",
    title: "Pig-Butchering Crypto Scam: Warning Signs and What to Do | AutoCat",
    desc: "A pig-butchering scam builds trust over weeks, then steers the victim to a fake trading platform showing fake profits. Withdrawals stop and more fees are demanded.",
    keywords: "pig butchering scam, crypto romance scam, fake trading platform crypto, sha zhu pan, crypto investment scam warning signs, fake exchange profits, crypto scam withdrawal fee",
    lede: "Pig butchering (often called a romance or investment scam) is a long con run by organized groups. Someone starts a friendly or romantic conversation — a dating app match, a social media message, a wrong-number text, a 'mentor' in a trading group — and over days or weeks moves the conversation toward crypto investment. They introduce a platform that shows impressive profits, let a small withdrawal succeed, and then the account is locked behind invented fees until the victim stops paying.",
    short: [
      { b: "Trust first, investment second.", t: "The relationship is the product: weeks of friendly or romantic messages before crypto is mentioned, then a 'mentor' or a special platform that is hard to find elsewhere." },
      { b: "The profits are a dashboard.", t: "The trading or staking site shows gains because the numbers are written by the scammers; there is no real market behind it and the money is sent to their wallet." },
      { b: "Withdrawals need a new payment.", t: "A small withdrawal works early to build confidence; later, a 'tax', 'verification fee' or 'margin top-up' is demanded before the rest can leave — and paying it just raises the next demand." }
    ],
    blocks: [
      {
        h: "How the con is organised",
        p: [
          "The person in the chat is often using a script and photos taken from elsewhere; they may claim to live nearby, run a business, or have learned trading from a relative. The conversation avoids video calls or keeps them short. Once the platform is introduced, the victim is usually guided step by step: download this app, deposit here, tell me what support says. When withdrawals are blocked, the same 'friend' claims they have the same problem and advise paying another fee.",
          "The platform is typically a fake exchange or staking site controlled by the group. Deposits go to a crypto address the scammer provides, not to a licensed exchange. The dashboard numbers are unbacked. Some versions move the victim from a small 'withdrawal success' to a much larger deposit with savings, loans or family money."
        ],
        table: {
          head: ["Warning sign", "Why it matters", "What it looks like"],
          rows: [
            ["Meeting online then talking investment", "A classic setup", "Dating app, Instagram, WhatsApp, wrong-number text"],
            ["A platform that cannot be found independently", "Fake site or app", "No listing on a known exchange, unlicensed, strange domain"],
            ["Guaranteed or unusually steady profits", "Markets do not guarantee returns", "Dashboard up every day, even on red days"],
            ["Small withdrawal works, then fees appear", "Confidence step and then the trap", "'Pay 20% tax to unlock your balance'"],
            ["Urgency and secrecy", "Pressure to stop you checking", "'Don't tell the bank', 'act before the window closes'"],
            ["Requests for gifts, payments or loans", "Funding the scam", "Pay in USDT from a friend's account, take a loan, sell the car"]
          ]
        }
      },
      {
        h: "What to do if you are in one",
        p: [
          "Stop sending money now. Do not pay a 'tax', 'release fee', 'gas fee' or 'verification deposit' — the withdrawal prompt is part of the scam, and paying it only tells the group you will keep paying. Save everything: the chat, the web addresses, the wallet addresses you sent to, and every transaction hash. Those are what banks, police and exchange fraud teams use.",
          "Report to your local police and financial regulator, and to your bank if money came from a bank account or card. If you sent crypto from a registered exchange, contact that exchange's fraud team immediately with the destination address and tx hash; a quick report can sometimes freeze funds at a regulated exchange. In Korea, the police (112) and the Financial Supervisory Service's fraud line take these reports; every country has an equivalent.",
          "Beware of a second wave: recovery agents who contact you promising to get the money back for an upfront fee are usually connected to the same scam or running a new one. Never pay a recovery fee in advance and never give a recovery agent your seed phrase."
        ],
        code: {
          lines: [
            "# what to save before anything else:",
            "#   - chat screenshots and the contact's handles",
            "#   - platform URL and app name",
            "#   - every wallet address you sent to (with chain)",
            "#   - transaction hashes for each transfer",
            "#   - bank or card statements for fiat payments",
            "",
            "# report to:",
            "#   - your bank / card issuer (chargeback or fraud team)",
            "#   - the exchange you sent from (fraud team, with tx hashes)",
            "#   - local police and financial regulator",
            "",
            "# block the contact; paying one more 'fee' does not unlock anything"
          ]
        }
      },
      {
        h: "Talking to someone who is in it",
        p: [
          "Shame keeps victims from telling family, which is what the scammers rely on. If a friend or relative is involved, avoid arguing about whether the relationship is real; focus on facts that can be checked: is the platform regulated, can a small withdrawal actually complete, does the profit dashboard match a public wallet. The promise of a fee-to-unlock is the clearest proof of fraud.",
          "Recovery is rare once funds leave to a scammer's wallet, so the most valuable moment is before the next transfer. Time matters: if a bank transfer or card payment was recent, the bank may still be able to reverse or block it."
        ],
        ul: [
          "<b>Stop paying.</b> A fee to unlock a withdrawal is the scam continuing.",
          "<b>Save the evidence.</b> Chats, URLs, wallet addresses and tx hashes.",
          "<b>Report quickly.</b> Bank, exchange fraud team, police and regulator.",
          "<b>Ignore recovery agents.</b> They are the scam's second act."
        ],
        warn: "No legitimate platform ever asks you to pay a tax or deposit to release your own balance. If a withdrawal requires sending more money first, you are not withdrawing — you are being defrauded."
      }
    ],
    faq: [
      { q: "What is a pig-butchering scam?", a: "A long-term investment fraud where a stranger builds trust over weeks, introduces a fake trading or staking platform showing large profits, lets a small withdrawal work, and then blocks the rest behind invented fees until the victim stops paying." },
      { q: "Should I pay the tax or fee to unlock my withdrawal?", a: "No. The fee is part of the scam; there is no real balance to release. Paying it only invites the next demand. Stop sending funds and keep the evidence." },
      { q: "Can I get my crypto back from a pig-butchering scam?", a: "Recovery is rare once the funds reach the scammer's wallet. Report immediately to your bank, the exchange you sent from and the police with transaction hashes; a quick report to a regulated exchange or bank has the best chance of a freeze." },
      { q: "Are recovery agents legitimate?", a: "People who contact you promising to recover funds for an upfront fee are usually connected to the original fraud or running a new one. Never pay in advance and never share your seed phrase or private key." }
    ],
    links: [
      { h: "/qa/crypto-fixer-recovery-agent-scam.html", t: "Crypto recovery agent scam", d: "Why anyone promising to recover stolen crypto for a fee is a red flag." },
      { h: "/qa/crypto-fake-staking-platform-withdrawal-fee.html", t: "Fake staking platform withdrawal fee", d: "The staking-platform version of the same fee-to-withdraw scam." },
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed phrase phishing site", d: "How a fake wallet site turns a typed seed phrase into a theft." }
    ]
  },

  /* ------------------------------------------------------------------ 45 */
  {
    slug: "crypto-job-offer-scam-receive-transfer-crypto",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safety · Job Scams",
    question: "Is a remote job that asks me to receive money or crypto and transfer it a scam?",
    shortQ: "Yes, a 'job' that asks you to receive payments or crypto into your own bank account or wallet and forward them is a money-mule scam: the money comes from fraud victims, you keep a small commission, and when it is reported your account is frozen and you are left responsible — legitimate employers never use a personal account to move funds",
    title: "Remote Job Asking You to Receive and Transfer Crypto: Scam Signs | AutoCat",
    desc: "A job that asks you to receive money or crypto in your own account and forward it is a money-mule scam. The funds are stolen, your account gets frozen, and you are liable.",
    keywords: "remote job receive payments scam, crypto money mule, job offer transfer money scam, payment processor job scam, receive crypto forward scam, telegram remote job scam, crypto transfer job",
    lede: "One of the most common fake-job offers promises easy money for a simple task: receive payments or crypto into your own bank account or wallet, keep a commission and forward the rest to 'clients' or 'the company'. This is money muling. The payments come from fraud, and the receiving account is in your name, so when a victim reports it the bank or exchange freezes your account and the authorities come to you.",
    short: [
      { b: "Your account is the product.", t: "The scammers cannot use their own names, so they rent yours; the incoming money is stolen and the trail ends at you." },
      { b: "The sign is 'receive and forward'.", t: "A real employer pays you; it does not ask you to receive money from strangers into your personal account and pass it on." },
      { b: "The cost lands on you.", t: "Frozen bank and exchange accounts, lost funds, and possible criminal liability for money laundering — and the 'commission' is often taken back when the transfer is reversed." }
    ],
    blocks: [
      {
        h: "How the fake job looks",
        p: [
          "The offer usually arrives by Telegram, WhatsApp, a dating app or a social DM. It promises high pay for simple work — 'process payments', 'transfer funds for clients', 'crypto payment agent', 'remote assistant for our e-commerce team'. The interview is light or none, the contact is only through a chat app, and the first task is to receive a payment in your bank account or crypto wallet and send it on, keeping a percentage.",
          "The payments come from other frauds, such as a victim paying a fake invoice or a pig-butchering transfer. The scammer may even let you keep a small amount at first so you trust it. When the victim or their bank reports the transaction, your account is the one with the evidence, and it is your account that is frozen."
        ],
        table: {
          head: ["What the job asks", "Why it is a red flag", "What to do"],
          rows: [
            ["Receive money in your bank account and forward it", "Money muling", "Do not accept any payment; stop contact and report"],
            ["Receive crypto in your wallet and send it on", "Laundering stolen funds through your address", "Do not do it; your wallet can be frozen or flagged"],
            ["Keep a commission from each transfer", "Paying you with the proceeds", "The commission is reversed; you are still liable"],
            ["Use your ID or company registration to open accounts", "Identity theft", "Never open accounts for a 'job'"],
            ["No interview, high pay for simple tasks", "Too good to be true", "Legitimate employers interview and pay you, not the reverse"]
          ]
        }
      },
      {
        h: "What to do if you already started",
        p: [
          "Stop forwarding funds immediately. Do not use your own money to 'cover' a transfer or a shortage the employer invents; that is another part of the scam. Keep every message, the account numbers, wallet addresses and transaction hashes. Contact your bank's fraud line as soon as possible; an incoming transfer that is still recent may be returned or frozen. If crypto went to an exchange address, alert that exchange's fraud team with the hash.",
          "If you accepted money or sent it on, tell your bank and the police what happened, and keep the records. Being an unwitting middle in a fraud is still investigated, and early cooperation with your bank and police is the best way to limit the consequences. Do not take advice from the 'employer' about what to tell the bank."
        ],
        code: {
          lines: [
            "# red flags in one line each:",
            "#   - someone pays you to receive and forward money",
            "#   - you must use a personal bank account or wallet",
            "#   - the hiring is chat-only, with no real interview",
            "#   - you are told not to discuss it with the bank",
            "#   - an upfront 'training fee' or equipment deposit",
            "",
            "# if you already did a transfer:",
            "#   - stop; keep chats, account numbers, tx hashes",
            "#   - call the bank's fraud line and the police",
            "#   - report the receiving exchange/wallet with the tx hash",
            "#   - do not return a 'shortage' out of your own money"
          ]
        }
      },
      {
        h: "Real remote work looks different",
        p: [
          "A legitimate remote job pays you on a schedule from a registered company through a payroll or business account, gives you a contract, interviews you, and never asks you to move money from strangers through your personal account. If a job requires holding client funds, it operates under a licence as a payment or remittance business and uses a corporate account, not an applicant's bank account.",
          "Be careful with job offers that ask for upfront payment for equipment, training or 'security deposits', too. That is an advance-fee scam: there is no job, and the deposit is the target. Check the company independently through its official website and a business registry, not through the link the recruiter sent."
        ],
        ul: [
          "<b>'Receive and forward' is the tell.</b> No real job uses your personal account as a payment pipe.",
          "<b>Do not open accounts for a job.</b> Accounts opened in your name are your liability.",
          "<b>Stop and report early.</b> The bank and the police can still act if you tell them quickly.",
          "<b>Check the company independently.</b> Use the official site and registry, not the recruiter's link."
        ],
        warn: "A person who asks you to receive and forward money is not an employer. Even if you did not know the money was stolen, your account will be treated as part of a money-laundering chain and can be frozen."
      }
    ],
    faq: [
      { q: "Is a remote job that asks me to receive and transfer money a scam?", a: "Yes. It is a money-mule scheme: the incoming funds are proceeds of fraud and your personal account is used to launder them. Real employers never ask you to receive and forward money for clients." },
      { q: "What happens if I already forwarded money for such a job?", a: "Your bank or exchange account can be frozen when a victim reports the transfer, and you may be investigated for money laundering. Stop immediately, keep the records and contact your bank's fraud line and the police." },
      { q: "What about a crypto job that asks me to use my wallet to receive and send?", a: "The same scheme on-chain. Your wallet address becomes tied to stolen funds and can be flagged or frozen at exchanges. Do not do it, and report any wallet address the 'employer' gave you." },
      { q: "Are all remote crypto jobs scams?", a: "No. A legitimate one has a contract, an interview, a registered company and pays you from its own accounts. The scam signs are chat-only hiring, high pay for simple tasks, asking you to move other people's money, or asking you to pay upfront for equipment or training." }
    ],
    links: [
      { h: "/qa/crypto-fixer-recovery-agent-scam.html", t: "Crypto recovery agent scam", d: "How the second-wave 'recovery' offer targets victims of these schemes." },
      { h: "/qa/crypto-clipboard-hijacker-malware-address.html", t: "Clipboard hijacker address swap", d: "How malware installed by a fake job app swaps a copied wallet address." },
      { h: "/qa/crypto-sim-swap-sms-2fa-recovery-lock.html", t: "SIM swap and 2FA recovery lock", d: "What to do if a phone number takeover locks your exchange account." }
    ]
  },

  /* ------------------------------------------------------------------ 46 */
  {
    slug: "crypto-fake-exchange-support-telegram-dm",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safety · Impersonation",
    question: "Someone messaged me on Telegram claiming to be exchange support — what should I do?",
    shortQ: "Legitimate exchanges do not message you first on Telegram, Discord or WhatsApp, and their support never asks for a password, 2FA code, seed phrase or a transfer of funds; treat any first-contact 'support' message as an impersonator, do not click its links or share a screen, block and report it, and reach support only through the exchange's official app or website",
    title: "Fake Exchange Support on Telegram: How to Spot and What to Do | AutoCat",
    desc: "Real exchange support never DMs first and never asks for a password, 2FA code, seed phrase or fund transfer. Treat any first-contact support message as an impersonator and report it.",
    keywords: "fake exchange support telegram, binance support telegram scam, upbit support message, support dm crypto scam, exchange staff telegram dm, crypto customer support scam, telegram impersonation exchange",
    lede: "Impersonating exchange support is one of the easiest scams to run: copy the exchange's logo and a moderator's name, message people who posted a question in a public chat or who are listed in a leaked group, and ask them to 'verify' their account. The real exchange never initiates contact this way. Every step of the fake conversation — the link, the screen share, the 'safe wallet' — is designed to get your credentials or your funds.",
    short: [
      { b: "Real support does not DM first.", t: "Exchanges answer through tickets and their official app or website. A moderator in a Telegram group cannot see your account and cannot verify anything." },
      { b: "No legitimate support wants secrets.", t: "Passwords, 2FA codes, seed phrases and private keys are never requested by a real exchange support agent; asking for them is the whole point of the impersonation." },
      { b: "Never share your screen or install their app.", t: "A screen share lets them read codes and balances; a 'support app' is malware or a drainer. Both are the scam in progress." }
    ],
    blocks: [
      {
        h: "How the impersonation works",
        p: [
          "The scammer watches public channels for someone asking for help, or searches a group's member list. They message you privately using the exchange's logo and a display name like 'Support' or a real employee's name. Often they start with a problem you already have ('your withdrawal is stuck') and offer a special link to 'fix' it — a phishing site that asks you to log in or enter your seed phrase, or an 'official' app that installs a drainer.",
          "Other versions ask you to share your screen while you open the wallet or exchange. The scammer then reads the 2FA code, changes the password or withdraws. A third version says your account is compromised and you must transfer funds to a 'safe wallet' they control. All of them rely on you believing the badge, the logo or the confidence of the message."
        ],
        table: {
          head: ["What the 'support' asks", "What it really does", "Correct response"],
          rows: [
            ["Click a link to verify or log in", "Phishing site that steals the login or seed", "Close it; open the exchange via your bookmark or app"],
            ["Share your 2FA code or password", "Account takeover", "Never; no real support asks for this"],
            ["Install an app or extension to fix the issue", "Malware or a wallet drainer", "Never install software from a chat"],
            ["Share your screen", "Reads codes and balances live", "Never; hang up and open a real ticket"],
            ["Move funds to a 'safe wallet'", "Sends your funds to the scammer", "Stop; real support never moves customer funds"]
          ]
        }
      },
      {
        h: "Reaching real support instead",
        p: [
          "Close the chat. Open the exchange's official app or type its website address yourself, and go to the help or support section there. Submit a ticket from your logged-in account: that is how the exchange knows the request is from you. If you need to call, use the number published on the official site or card, not one from a message.",
          "If you already clicked a link and entered a password, change the password from a clean device immediately, reset 2FA, check the withdrawal addresses and any API keys, and contact the exchange's real support about the compromise. If you entered a seed phrase, consider that wallet compromised: create a fresh wallet on a clean device and move the funds out as soon as possible."
        ],
        code: {
          lines: [
            "# if you already interacted with a fake support chat:",
            "#   1. from a clean device, change the exchange password",
            "#   2. reset 2FA (and revoke sessions / API keys)",
            "#   3. check withdrawal address whitelists and recent activity",
            "#   4. if a seed phrase was typed: make a fresh wallet and move funds",
            "#   5. tell the real exchange support through the official app",
            "",
            "# never: click a support link from chat, share a screen,",
            "# install a 'support app', or send funds to a 'safe wallet'"
          ]
        }
      },
      {
        h: "Why the official group is not safe either",
        p: [
          "An official Telegram or Discord community has moderators, but a moderator cannot help with your account, and impersonators copy their names. Keep in mind that the group is a public room: anyone there can see your messages and DM you. Asking 'why is my withdrawal stuck' in the group can be the first step for a scammer to find you. Use the exchange's ticket system for anything account-specific.",
          "If the exchange's support has been slow, that is not a reason to trust a private message that offers to speed it up. Contact the official support again or wait; a scammer's urgency is a signal, not a solution."
        ],
        ul: [
          "<b>Real support does not initiate.</b> A first message on chat is an impersonator.",
          "<b>Never share secrets or screen.</b> No password, 2FA code, seed phrase or private key.",
          "<b>No 'safe wallet'.</b> No exchange asks you to move funds to a wallet it controls.",
          "<b>Use the official app or bookmark.</b> Open a ticket from inside your own account."
        ],
        warn: "A verified-looking badge, logo or moderator name in a chat is not proof of anything. Only the exchange's own logged-in app or website can confirm who you are talking to."
      }
    ],
    faq: [
      { q: "Do real exchanges message you on Telegram?", a: "No. Real exchange support does not initiate contact on Telegram, Discord or WhatsApp. They respond to tickets and in-app messages. A first-contact 'support' DM is an impersonator." },
      { q: "Someone claiming to be support asked for my 2FA code. Is that normal?", a: "Never. No legitimate support agent asks for your password, 2FA code, seed phrase or private key. The request itself proves it is a scam." },
      { q: "I clicked a fake support link and entered my password. What do I do?", a: "Change the password from a clean device, reset 2FA, check and remove unnecessary API keys and withdrawal addresses, and contact the exchange's official support. If you entered a seed phrase, move your funds to a fresh wallet on a clean device." },
      { q: "What if I already sent funds to a 'safe wallet' they gave me?", a: "That wallet belongs to the scammer. Contact the exchange's real support and the police with the transaction hashes immediately; the funds may still be at an exchange that can freeze them, but recovery is not guaranteed." }
    ],
    links: [
      { h: "/qa/crypto-seed-phrase-phishing-typed-on-site.html", t: "Seed phrase phishing site", d: "What happens when a fake support site gets your seed phrase." },
      { h: "/qa/crypto-telegram-fake-safeguard-bot-scam.html", t: "Telegram fake safeguard bot scam", d: "A bot in Telegram that claims to verify your wallet and is a scam." },
      { h: "/qa/crypto-discord-fake-collab-land-verify.html", t: "Discord fake collab verification", d: "The Discord version of the same impersonation trick." }
    ]
  },

  /* ------------------------------------------------------------------ 47 */
  {
    slug: "crypto-google-search-ad-fake-wallet-site",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safety · Phishing Ads",
    question: "I clicked a search ad for MetaMask or Ledger and landed on a fake site — how do I spot it?",
    shortQ: "Search ads and sponsored links can point to lookalike wallet websites with domains like metamask-wallet or ledger-live-download; the real download is only on the vendor's own domain or the official app store listing, and a site that asks for a seed phrase or installs a browser extension is stealing the wallet rather than updating it",
    title: "Fake MetaMask or Ledger Site From a Search Ad: How to Spot It | AutoCat",
    desc: "Search ads can point to lookalike wallet sites with slightly different domains. Only the vendor's own domain or verified app store listing is safe; a seed phrase prompt is theft, not support.",
    keywords: "fake metamask website ad, ledger live fake site, metamask google ad scam, fake wallet download, lookalike crypto wallet site, ledger live download phishing, wallet extension drainer",
    lede: "Malicious ads for popular wallets appear in search results and look close to the real thing: a display URL that seems right, a headline offering an update or a giveaway, and a landing page copied from the vendor. The domain is usually slightly off — a hyphen, a different ending, an extra word — and the page either installs a malicious extension or asks for the seed phrase to 'verify' or 'migrate' the wallet. The real wallet company never needs your seed phrase to give you software.",
    short: [
      { b: "The domain is the tell.", t: "A real wallet lives on its own short domain (metamask.io, ledger.com, phantom.app, trezor.io) and downloads from an app store listing verified by the vendor; ads can point anywhere." },
      { b: "No seed phrase for downloads.", t: "Installing, updating or migrating a wallet never requires typing the secret recovery phrase into a website. Any site that asks is harvesting wallets." },
      { b: "Extensions can be fake too.", t: "A lookalike browser extension can drain a wallet even on a real page; check the publisher, the listing, and the extension's history before installing." }
    ],
    blocks: [
      {
        h: "Spotting a fake wallet site",
        p: [
          "Search ads are bought by the scammer, so the ad label is not a sign of legitimacy. Read the actual domain in the address bar, character by character: extra words ('metamask-wallet', 'ledger-live-download'), a different top-level domain ('metamask.io' vs 'metamask.io.example'), or a typo are the classic tells. A page that appears right after clicking an ad and offers a 'critical update' or 'exclusive airdrop' is under pressure to get you to act before you check.",
          "The safe route is to type the vendor's known domain yourself or use a bookmark you made earlier. For phone apps, use the official App Store or Google Play listing linked from the vendor's own site, not a download button in a search ad. For browser extensions, open the vendor's site and follow its link to the extension store so you see the verified publisher."
        ],
        table: {
          head: ["What you see", "What it is", "Safe action"],
          rows: [
            ["A search ad with a similar domain", "Paid phishing redirect", "Close it; type the vendor domain or use your bookmark"],
            ["'Verify your wallet by entering the seed phrase'", "Seed phrase theft", "Never; no wallet asks for this outside its own recovery screen"],
            ["'Install this extension to update MetaMask'", "Drainer extension", "Only use the vendor's linked extension store listing"],
            ["A 'migration' or 'airdrop claim' pop-up", "Phishing or drainer", "Close; check the vendor's official announcements"],
            ["A phone APK download from a website", "Fake wallet app", "Use only the official app store listing"]
          ]
        }
      },
      {
        h: "What to do if you already installed or typed",
        p: [
          "If you downloaded an extension or app from a suspicious site, disconnect the device from the network (or turn off Wi-Fi), move funds from the affected wallet to a fresh wallet created on a clean device, and remove the extension or app. If you typed the seed phrase into a website, treat the wallet as fully compromised: anyone with the phrase can drain it at any time, so create a new wallet on a clean device and transfer assets before the attacker does.",
          "Report the ad to the search engine and the fake site to the wallet vendor's phishing reporting channel. Change any passwords you entered on the fake site, and check exchange accounts for new API keys or withdrawal addresses."
        ],
        code: {
          lines: [
            "# if you typed a seed phrase or installed a fake wallet:",
            "#   1. disconnect the device from the internet",
            "#   2. on a clean device, create a fresh wallet and write down its new seed",
            "#   3. move all assets from the affected wallet to the fresh one",
            "#   4. remove the fake extension or app",
            "#   5. check exchange API keys, whitelists and recent activity",
            "",
            "# if funds are already gone: gather wallet address and tx hashes,",
            "# report to the wallet vendor's phishing channel and the police;",
            "# do not pay a 'recovery' service in advance"
          ]
        }
      },
      {
        h: "Staying safe day to day",
        p: [
          "Bookmark the wallet's real site and the app store listing once, and use only those. Keep a hardware wallet for large amounts and verify any transaction on its screen. Treat ads as untrusted: even a legitimately placed ad can lead to a page that has been hijacked or a copycat domain bought by a scammer.",
          "Be skeptical of urgency — 'act now', 'your wallet will be limited', 'claim before it expires'. Scammers use time pressure because a moment of checking the domain would break the illusion. A real wallet vendor will not ask for the seed phrase or a transfer to unlock an update."
        ],
        ul: [
          "<b>Type or bookmark the real domain.</b> Ads are not a verification.",
          "<b>Never type a seed phrase into a website.</b> The wallet's own recovery screen is the only place.",
          "<b>Check the extension publisher and listing.</b> Fake extensions copy names and icons.",
          "<b>Move funds if exposed.</b> A leaked seed phrase is a key anyone can use at any time."
        ],
        warn: "No legitimate update, migration, airdrop or support process requires your secret recovery phrase. Treat any prompt for it as theft in progress."
      }
    ],
    faq: [
      { q: "How can I tell a fake MetaMask or Ledger site from the real one?", a: "Check the domain in the address bar against the vendor's known domain (metamask.io, ledger.com). Lookalikes add words, hyphens or different endings. Type the address yourself or use a bookmark rather than clicking an ad." },
      { q: "Can a search ad be a scam?", a: "Yes. Anyone can pay for an ad, and scammers buy ads that point to lookalike wallet sites. The ad label means the placement was paid for, not that the site is legitimate." },
      { q: "I entered my seed phrase on a site I reached from an ad. What now?", a: "Treat the wallet as compromised. Disconnect, create a fresh wallet on a clean device and move your assets there immediately. Then remove any extension you installed and check exchange accounts for changes." },
      { q: "Is a browser extension from the official store safe?", a: "Only if it is the one linked from the vendor's own website and the publisher shown in the store is the vendor. A lookalike extension can pass a casual look, so check the listing and its reviews carefully." }
    ],
    links: [
      { h: "/qa/crypto-fake-ledger-live-popup-seed.html", t: "Fake Ledger Live popup asking for seed", d: "How a fake Ledger Live prompt harvests a recovery phrase." },
      { h: "/qa/crypto-malicious-browser-extension-drain.html", t: "Malicious browser extension drain", d: "How an extension steals wallet funds and what to do after." },
      { h: "/qa/crypto-android-apk-fake-wallet-clone.html", t: "Fake wallet APK clone", d: "How a side-loaded wallet app clones a real one and drains funds." }
    ]
  },

  /* ------------------------------------------------------------------ 48 */
  {
    slug: "crypto-tainted-usdt-exchange-freeze",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safety · Tainted Funds",
    question: "Why did an exchange freeze my USDT deposit as 'tainted' or high-risk?",
    shortQ: "Exchanges and stablecoin issuers screen on-chain funds for links to hacks, scams, sanctions or darknet markets, and a deposit that touches a flagged address can be held pending a source-of-funds check; a small 'dust' transfer from a scammer can taint an otherwise clean wallet, so keep transaction records and buy from regulated venues",
    title: "Exchange Froze My USDT Deposit as Tainted: Why and What to Do | AutoCat",
    desc: "Exchanges screen USDT and other stablecoin deposits against on-chain risk data. A link to scam, hack or sanctioned funds triggers a hold and a source-of-funds request; records help resolve it.",
    keywords: "exchange froze my usdt, tainted usdt deposit, usdt high risk deposit frozen, source of funds request crypto, tether blacklist address, chainalysis tainted funds, usdt deposit under review",
    lede: "Stablecoin transfers are public, and a whole industry of blockchain analytics scores every address for exposure to hacks, ransomware, scams, sanctions and gambling. Exchanges and stablecoin issuers use those scores for compliance. When a deposit is associated with a high-risk address — even indirectly, through a counterparty or a small dust transfer — the exchange can hold it and ask you to prove where the funds came from.",
    short: [
      { b: "Deposits are screened before credit.", t: "Exchanges run compliance checks on incoming transactions and may hold or reject a deposit whose source has a risky exposure score." },
      { b: "Dust can taint a clean wallet.", t: "Receiving a tiny transfer from a flagged address or interacting with a scam token can link your address to that risk without your doing anything wrong." },
      { b: "Records are your best defence.", t: "Exchange withdrawal receipts, bank statements and purchase history showing how you acquired the funds are what a source-of-funds review asks for." }
    ],
    blocks: [
      {
        h: "Why a deposit gets flagged",
        p: [
          "Blockchain analytics tools trace where coins have been. If USDT you deposited was previously at an address linked to a hack, a sanctioned entity, a darknet market or a scam campaign, the exchange's compliance system sees that exposure and may pause the deposit. The screening can also flag a deposit that came from a mixer or a high-risk P2P counterparty, or from a chain jump through a bridge that obscures the source.",
          "Sometimes the taint comes from a dust transfer: a scammer sends a tiny amount to thousands of addresses, and those addresses now show a direct transaction with a flagged one. Address poisoning and spam tokens work the same way. The exchange usually distinguishes a direct deposit from dust, but the compliance review still takes time."
        ],
        table: {
          head: ["What the exchange does", "Why", "What you can provide"],
          rows: [
            ["Deposit on hold / under review", "Risk score above the exchange's threshold", "Source-of-funds documents and the sending wallet's history"],
            ["Deposit rejected and returned", "Exposure too high or sanctioned origin", "Refund to the sending address; there may be a fee"],
            ["Account restricted", "Repeated flagged deposits or KYC concerns", "Identity and source-of-funds verification"],
            ["Address blacklisted by issuer", "Tether/Circle blacklist for law enforcement", "Contact the issuer; blacklisting is a legal process, not a customer service choice"],
            ["False positive from dust", "A spam transfer linked the address", "Explain the dust with the explorer record; it shows the amount was tiny"]
          ]
        }
      },
      {
        h: "Building a source-of-funds file",
        p: [
          "If a deposit is frozen, respond through the exchange's official support with a clear trail: where the USDT came from (an exchange withdrawal receipt with tx hash, a salary payment, a sale of goods with invoices), bank statements for the fiat purchases, and your wallet's transaction history showing no suspicious counterparties. Keep the file honest and complete; a vague answer extends the review.",
          "For regular trading, keep withdrawal confirmations from the exchange you bought or received USDT on. If you use P2P, choose reputable merchants and keep the chat and payment receipt; a P2P counterparty who sends tainted USDT can make your wallet look risky even though you did nothing. Avoid informal OTC networks offering 'clean' USDT at a discount — that is almost always tainted."
        ],
        code: {
          lines: [
            "# a source-of-funds file for an exchange review:",
            "#   - the deposit transaction hash and the sending address",
            "#   - withdrawal receipts from the exchange where you got the USDT",
            "#   - bank statements for the fiat used to buy it",
            "#   - invoice or contract if it was payment for a sale",
            "#   - the wallet's full history, not a screenshot of one tx",
            "",
            "# do not:",
            "#   - send more funds to 'clear' a review",
            "#   - use a mixing or 'USDT cleaning' service (illegal and a scam)",
            "#   - deal with a private 'compliance agent' who contacts you"
          ]
        }
      },
      {
        h: "Why you cannot simply 'clean' USDT",
        p: [
          "There is no legitimate way to launder a risk score. Services promising to 'clean' or 'mix' USDT are themselves high-risk, and using them can turn an explainable false positive into a real compliance problem. If a deposit is flagged because of a scammer's dust transfer, the explorer shows the dust's tiny amount and no outgoing spending of it; that is the evidence to give the exchange.",
          "If the issuer itself blacklisted the address (Tether and Circle can freeze addresses under legal orders), the issuer's action is not something a customer support ticket reverses. The owner of the address must deal with the issuer and, if they are a victim, the law enforcement case."
        ],
        ul: [
          "<b>Keep exchange withdrawal receipts.</b> They are the simplest source-of-funds proof.",
          "<b>Avoid unknown P2P and discount OTC.</b> Cheap 'clean' USDT is usually tainted.",
          "<b>Explain dust with the explorer record.</b> A tiny spam transfer is not your transaction.",
          "<b>Never use a cleaning service.</b> It makes the compliance problem worse."
        ],
        warn: "A person who contacts you offering to 'unfreeze' a held deposit for a fee, or asking for your exchange login or ID documents, is a scammer. Reviews happen only inside the exchange's official support."
      }
    ],
    faq: [
      { q: "Why did an exchange freeze my USDT deposit?", a: "Deposits are screened against on-chain risk data. If the coins came from an address linked to a hack, scam, sanctions or other high-risk activity, the exchange can hold the deposit and ask for proof of where the funds came from." },
      { q: "Can a tiny transfer from a scammer taint my wallet?", a: "It can lower your address's risk score, even though you did nothing. Exchanges usually look at the amount and the context; keeping the explorer record showing it was an unsolicited dust transfer helps resolve a review." },
      { q: "What documents do exchanges ask for in a source-of-funds review?", a: "Withdrawal receipts from the exchange where you acquired the funds, bank statements for fiat purchases, invoices or contracts for payments received, and your wallet's transaction history. Answer honestly and completely through official support." },
      { q: "Can I use a service to clean tainted USDT?", a: "No. So-called cleaning or mixing services are high-risk and often scams; using them can turn a false positive into a serious compliance problem. If the issuer blacklisted the address, only the issuer and law enforcement can address it." }
    ],
    links: [
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting attack on a wallet", d: "How unsolicited tiny transfers or tokens appear in a wallet and why not to touch them." },
      { h: "/glossary/address-poisoning.html", t: "Address poisoning, defined", d: "How lookalike addresses and zero-value transfers are used to mislead." },
      { h: "/qa/crypto-multisig-address-poisoning-zero-transfer.html", t: "Address poisoning on a multisig", d: "A zero-value transfer attack against a multisig wallet and how signers spot it." }
    ]
  },

  /* ------------------------------------------------------------------ 49 */
  {
    slug: "crypto-okx-2fa-reset-withdrawal-24h",
    group: "crypto",
    date: "2026-12-20",
    tag: "OKX · Security",
    question: "Why is my OKX withdrawal suspended for 24 hours after I changed security settings?",
    shortQ: "OKX places a 24-hour withdrawal suspension after sensitive security changes such as resetting the password or 2FA, changing the linked email or phone, or removing a withdrawal address; it is a deliberate account-protection hold that cannot be waived, and withdrawals resume automatically when the period ends",
    title: "OKX Withdrawal Suspended 24 Hours After 2FA or Password Reset | AutoCat",
    desc: "OKX freezes withdrawals for 24 hours after a password or 2FA reset, an email or phone change or removing a whitelisted address. The hold is automatic and ends on its own.",
    keywords: "okx withdrawal suspended 24 hours, okx 2fa reset withdrawal, okx withdrawal frozen after password change, okx cannot withdraw after security change, okx 24 hour hold, okx 2fa lost reset, okx withdrawal suspension",
    lede: "OKX treats a security setting change as a potential account takeover in progress. If someone had your password and reset your authenticator, the first thing they would do is withdraw. So OKX — like most large exchanges — imposes a temporary withdrawal suspension after a password reset, 2FA reset, email or phone change, or removing a withdrawal address. The hold is automatic and protects the account owner, including when the owner is the one who made the change.",
    short: [
      { b: "The hold follows a security change.", t: "Resetting the password or authenticator, changing the email or phone number, or deleting a whitelisted withdrawal address triggers a 24-hour withdrawal suspension." },
      { b: "It cannot be waived by support.", t: "The suspension is a rule on the account, not a manual decision; asking support to lift it early will not work, and anyone offering to do so is a scammer." },
      { b: "It ends on its own.", t: "When the 24 hours pass, withdrawals unlock automatically; check the security notice on the account for the exact end time." }
    ],
    blocks: [
      {
        h: "What triggers the hold and for how long",
        p: [
          "OKX's security center logs each sensitive change. The withdrawal suspension is typically 24 hours from the change, covering both crypto and fiat withdrawals; deposits, trading and some transfers may be limited too. Changing the authenticator after losing a phone, resetting a forgotten password, updating a bound phone number or email, or deleting a trusted withdrawal address are the usual triggers.",
          "The clock is in the account's security notice and in the confirmation email. If you made several changes in a row, the later change can be the one that sets the end time. Do not keep changing settings to try to shorten it; each new change can extend the hold."
        ],
        table: {
          head: ["Change", "Typical effect", "What to do"],
          rows: [
            ["Password reset", "24-hour withdrawal suspension", "Wait; the notice shows the end time"],
            ["2FA / authenticator reset", "24-hour suspension; withdrawal addresses may be cleared", "Wait, then re-add withdrawal addresses if needed"],
            ["Email or phone number change", "Suspension and extra verification", "Wait; confirm the change from the old contact if asked"],
            ["Removed withdrawal address", "Address whitelist hold", "Wait before using the new address"],
            ["Log in from a new device", "Additional verification; possible short hold", "Use the usual device and complete the verification"]
          ]
        }
      },
      {
        h: "Getting through a reset safely",
        p: [
          "If you lost the authenticator, start the reset from OKX's official website or app while logged in or through the account recovery flow. It will ask for identity verification and possibly a wait for the account to be cleared. Once 2FA is back, add a withdrawal address whitelist and keep the backup codes offline. During the 24-hour hold, do not accept help from anyone in a chat claiming they can speed it up.",
          "If the security change was not yours — you received a notice for a password reset you did not request — treat it as an attempted takeover. Change the password from a clean device, reset 2FA, revoke active sessions and API keys, and contact OKX support immediately through the official channel."
        ],
        code: {
          lines: [
            "# a legitimate 2FA-reset / password-reset hold:",
            "#   - the account shows a security notice with an end time",
            "#   - OKX sends a confirmation email",
            "#   - withdrawals unlock automatically after 24 hours",
            "",
            "# while waiting:",
            "#   - do not make further security changes (they can extend it)",
            "#   - do not use anyone who offers to lift it early",
            "#   - review API keys, withdrawal whitelist and sessions",
            "",
            "# if the change was not you: change the password from a clean",
            "# device, reset 2FA, revoke sessions and contact official support"
          ]
        }
      },
      {
        h: "Other reasons an OKX withdrawal can be blocked",
        p: [
          "The security hold is not the only pause. A withdrawal can also be blocked by KYC level limits, an address waiting in a whitelist period, a network under maintenance, a risk-control review of the account, or the recipient address not matching a memo requirement. Check the exact message on the withdrawal screen: it names the reason (security hold, limit, network maintenance, address verification) and points at the fix.",
          "If the message names a risk review, respond to the official request with the documents it asks for. And if a 'customer support' account messages you on Telegram offering to resolve it, that is an impersonator — OKX support never messages users first."
        ],
        ul: [
          "<b>Wait out a security hold.</b> It is automatic and protects the account from a takeover.",
          "<b>Do not stack security changes.</b> Each change can reset the 24-hour clock.",
          "<b>Read the exact error.</b> Security hold, limit, maintenance and address whitelist are different fixes.",
          "<b>Use official support only.</b> No chat account can lift a hold for you."
        ],
        warn: "Anyone offering to lift an OKX withdrawal suspension for a fee, or asking for your password, 2FA code or ID documents in a chat, is a scammer. The hold ends by itself after the stated period."
      }
    ],
    faq: [
      { q: "Why is my OKX withdrawal suspended for 24 hours?", a: "OKX puts a 24-hour withdrawal hold after sensitive security changes such as a password or 2FA reset, an email or phone change, or removing a whitelisted withdrawal address. It protects the account from a takeover." },
      { q: "Can OKX support remove the 24-hour hold?", a: "No. The hold is an automatic account rule, not a manual decision, and it cannot be waived. Anyone claiming to lift it for a fee or after asking for your codes is a scammer." },
      { q: "Will my funds be lost during the OKX withdrawal suspension?", a: "No. The funds stay in your account; only withdrawals are paused. When the period ends, withdrawals unlock automatically and you can withdraw to a verified address." },
      { q: "What if I did not make the security change on OKX?", a: "Treat it as an attempted account takeover: change your password from a clean device, reset 2FA, revoke sessions and API keys, and contact OKX's official support immediately." }
    ],
    links: [
      { h: "/qa/crypto-okx-withdrawal-suspended-maintenance.html", t: "OKX withdrawal suspended for maintenance", d: "How a network maintenance pause differs from a security hold." },
      { h: "/qa/crypto-bybit-2fa-lost-reset.html", t: "Bybit 2FA lost and reset", d: "What another exchange's authenticator reset requires." },
      { h: "/qa/crypto-okx-unified-account-margin-ratio.html", t: "OKX unified account margin ratio", d: "How OKX's unified trading account handles margin and withdrawals." }
    ]
  },

  /* ------------------------------------------------------------------ 50 */
  {
    slug: "crypto-fake-staking-platform-withdrawal-fee",
    group: "crypto",
    date: "2026-12-20",
    tag: "Safety · Fake Staking",
    question: "My staking platform says I must pay a fee or tax before withdrawing — is this a scam?",
    shortQ: "Yes. A real staking protocol pays yield from issuance or fees and never asks you to send more money to unlock your own balance; a platform that demands an activation, gas, tax or verification fee before withdrawal, lets a small withdrawal work first and then asks for more is a fake staking scam",
    title: "Staking Platform Asks for a Withdrawal Fee or Tax Before Payout | AutoCat",
    desc: "A real staking protocol never asks you to send more money to unlock your balance. Demands for activation, tax, gas or verification fees before withdrawal are the signature of a fake staking scam.",
    keywords: "staking platform withdrawal fee scam, crypto staking scam, pay tax to withdraw crypto, activation fee staking scam, fake staking platform, withdraw requires deposit, high apy staking scam",
    lede: "Fake staking platforms copy the look of real DeFi: an APY, a dashboard that grows every day, a referral program. The difference shows at withdrawal. A genuine staking protocol — an on-chain validator, a liquid staking token, a lending vault — sends your assets back according to its cooldown and its on-chain rules, with fees taken from the yield rather than demanded from your pocket. A platform that tells you to pay an activation fee, tax, gas top-up or verification deposit before your balance can leave is almost always a scam.",
    short: [
      { b: "Real staking does not charge to withdraw.", t: "Withdrawals from a genuine protocol cost at most a network fee and the protocol's stated exit fee, both taken from the staked balance, not a payment sent to a stranger." },
      { b: "The 'tax' or 'fee' is the scam.", t: "The demand is written on the dashboard to look official. Paying it does not unlock the balance; it just produces a larger demand or a block." },
      { b: "Small payouts are bait.", t: "A scam may let a tiny withdrawal succeed early to build trust, then lock the larger deposit behind the next invented fee." }
    ],
    blocks: [
      {
        h: "What genuine staking looks like",
        p: [
          "On a real staking platform — a Solana validator or stake pool, a Cosmos validator, an Ethereum liquid staking protocol, a lending vault — the staking and withdrawal rules are written in the protocol and visible on chain. Rewards come from the protocol's own economics: token issuance, transaction fees or borrower interest. A withdrawal follows a cooldown or epoch, and the fee is a protocol fee deducted from the balance, not a payment you send to an address before your own funds can move.",
          "A centralized yield product is different in structure, but it also does not ask you to pay a 'tax' or 'gas fee' to release your own money. If a platform says your withdrawal is blocked until you deposit more — for taxes, verification, mining fees, liquidity or 'margin' — that is a demand for another payment, not a process."
        ],
        table: {
          head: ["What the platform says", "Real protocol", "Scam platform"],
          rows: [
            ["Withdraw after cooldown/epoch", "Yes, on-chain rule", "No cooldown; only a fee demand appears"],
            ["Fee deducted from balance", "Yes, protocol fee", "Fee must be sent separately before payout"],
            ["APY source", "Issuance, fees or interest", "Unrealistic fixed APY, no on-chain proof"],
            ["Small early withdrawal", "Normal", "Allowed on purpose to build trust"],
            ["Contract address / proof", "Public, audited", "None, or a token that exists only on their site"],
            ["'Pay tax to unlock'", "Never", "The core of the scam"]
          ]
        }
      },
      {
        h: "What to do if you are being asked to pay",
        p: [
          "Stop. Do not send the fee. Save the platform's URL and app name, your deposit transactions, the wallet addresses you sent to, and the messages demanding the payment. Report to your bank or exchange if the deposit came from there, to the police, and to your country's financial regulator. If the deposit came from an exchange, contact its fraud team with the destination addresses and hashes immediately — a regulated exchange can sometimes freeze the receiving account if the funds have not moved.",
          "Do not believe a 'support agent' who says paying the fee is the only way; that is the same people. And do not pay a recovery agent who contacts you afterward — that is a second scam targeting the same victim."
        ],
        code: {
          lines: [
            "# the tells of a fake staking withdrawal demand:",
            "#   - a 'tax', 'activation', 'gas' or 'verification' payment",
            "#     required before your own balance can leave",
            "#   - payment must go to a personal wallet or a new bank account",
            "#   - a small withdrawal that worked early, then a bigger demand",
            "#   - no public contract, no explorer link, no audit",
            "#   - urgency and secrecy ('do not tell your bank')",
            "",
            "# save: platform URL, app name, deposit tx hashes, wallet",
            "# addresses, the fee-demand messages",
            "# report: bank / exchange fraud team, police, financial regulator",
            "# never: pay the fee; pay an upfront 'recovery' fee"
          ]
        }
      },
      {
        h: "Choosing where to stake safely",
        p: [
          "Start from the asset's own official channels or a well-known venue and verify the staking address. On Solana, native staking goes through the stake program or an audited stake pool; liquid staking tokens trade on public DEXs and have public contract addresses. On Ethereum, validators and liquid staking protocols are documented publicly. A dashboard that exists only on one domain, with no on-chain contract or explorer evidence, is not a staking protocol.",
          "Be wary of guaranteed returns and referral bonuses; real yields move with network activity and can be small. A high fixed APY with no explanation of where the yield comes from is a marketing number, not a return."
        ],
        ul: [
          "<b>No payment to unlock your own money.</b> A fee demanded before withdrawal is the scam.",
          "<b>Check for on-chain evidence.</b> A real protocol has public contracts and an explorer to inspect.",
          "<b>Ignore the early small withdrawal.</b> It is a confidence trick.",
          "<b>Report fast if funds left.</b> An exchange or bank may still freeze the receiving account."
        ],
        warn: "A platform that asks for a tax or fee before releasing your balance will keep asking after you pay. The balance on its dashboard is not backed by anything; stop sending money and report it."
      }
    ],
    faq: [
      { q: "Is it normal to pay a fee before withdrawing staked crypto?", a: "No. A genuine staking protocol deducts its fee from the balance or charges a network fee; it never asks you to send a separate payment to unlock your own funds. A demand for tax, activation or gas before withdrawal is a scam sign." },
      { q: "The platform let me withdraw a small amount earlier. Is it real?", a: "No. Allowing a small withdrawal early is a common confidence trick so you deposit more. The larger balance is then locked behind an invented fee." },
      { q: "How can I check whether a staking platform is real?", a: "Look for a public, audited contract and an explorer link where the staked assets actually sit. A real protocol's yield comes from issuance, fees or interest and moves with the network; a site with no on-chain evidence and a fixed high APY is not a real staking protocol." },
      { q: "What can I do after paying the fee?", a: "Stop paying further. Save the platform details, wallet addresses and transaction hashes, and report to your bank or exchange fraud team, the police and the financial regulator immediately. Do not pay a recovery agent who contacts you." }
    ],
    links: [
      { h: "/qa/crypto-fake-airdrop-nft-burn-scam.html", t: "Fake airdrop NFT burn scam", d: "The airdrop version of the same demand-for-payment trick." },
      { h: "/qa/crypto-pig-butchering-romance-investment-scam.html", t: "Pig-butchering investment scam", d: "How a long trust-building con leads to the same fake platform and fee demand." },
      { h: "/qa/crypto-fixer-recovery-agent-scam.html", t: "Crypto recovery agent scam", d: "Why the recovery offer that follows a scam is another scam." }
    ]
  }
];
