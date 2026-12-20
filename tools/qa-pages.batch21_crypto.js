#!/usr/bin/env node
/* =====================================================================
   Batch 21c (2026-12-20): fifteen crypto answers — Bitcoin Runes,
   Ordinals inscriptions and BRC-20 transfers; TON storage fees; Sui
   staking epochs; opBNB and Base bridge withdrawals; Arbitrum fee
   underpricing; Ethereum slashing and withdrawal credentials; ERC-4626
   inflation; Uniswap v4 pools and hooks; EIP-55 checksums; EIP-2612
   permits; and the Cosmos unbonding period.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 21 */
  {
    slug: "crypto-bitcoin-runes-etching-premine-mint-ended",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · Runes",
    question: "Why can't I mint this Rune, and what do etching, premine and 'mint ended' mean?",
    shortQ: "A Rune is a fungible token etched into a Bitcoin transaction with a Runestone; the etch names it and can reserve a premine for the creator and open a public mint with a per-mint amount, a cap and a block range, so a mint fails when the cap is reached, the end block has passed or the etch never opened one",
    title: "Bitcoin Runes: Etching, Premine and 'Mint Ended' Explained | AutoCat",
    desc: "A Rune is etched into a Bitcoin transaction with a Runestone. Its terms set an optional premine and a public mint cap and block range, so minting ends when the cap or block is reached.",
    keywords: "bitcoin runes mint ended, runes etching premine, what is a rune bitcoin, rune mint cap reached, runes mint terms, runestone bitcoin, runes ordinals difference",
    lede: "Runes is a fungible-token protocol for Bitcoin, introduced at the 2024 halving. A Rune is created by an etching: a Bitcoin transaction carries a Runestone in an OP_RETURN output that names the rune, its divisibility and symbol, optionally reserves an initial amount for the etcher (the premine), and optionally opens a public mint with an amount per mint, a maximum number of mints, and start and end block heights. Nothing about a rune lives in a separate contract — it lives in the Bitcoin transaction that etched it and in the UTXOs that hold it.",
    short: [
      { b: "Etching creates the rune.", t: "The etch transaction writes the rune's name, properties and terms into a Runestone; the rune's ID is the block and transaction index where the etch landed." },
      { b: "Premine is the creator's allocation.", t: "An etch can assign an amount to the etcher up front. A premine of zero means every coin has to come from the public mint." },
      { b: "Mint terms decide when minting ends.", t: "Each mint takes a fixed amount until the cap of mints is reached or the end block passes; a rune with no mint terms, or one already at its cap, cannot be minted by anyone." }
    ],
    blocks: [
      {
        h: "Reading a rune's terms before minting",
        p: [
          "Every launchpad or rune explorer shows the same fields on the rune's page: the Rune ID (block:tx), the symbol and divisibility, the premine, the amount per mint, the cap (how many mints are allowed) and the mint start and end block heights. A mint transaction is only valid if the current block is inside the range, the cap has not been reached and the mint amount matches the terms exactly.",
          "A 'mint ended' message can mean three different things: every allowed mint has been taken (cap reached), the end block height has passed, or the rune was etched without an open mint. All three are final; there is no way to reopen a rune whose terms have expired or been filled."
        ],
        table: {
          head: ["What you see", "What it means", "What to do"],
          rows: [
            ["'Mint ended'", "The cap of mints is reached or the end block has passed", "Mint on another rune; this one can only be bought from holders"],
            ["'No mint terms'", "The rune was etched as a closed or premine-only token", "You cannot mint it; look for a holder market"],
            ["Mint transaction fails in the wallet", "Fee too low, mempool full, or the wallet does not build a Runestone", "Use a runes-aware wallet or launchpad and raise the fee"],
            ["Rune not showing after a mint", "The indexer has not caught up with the block yet", "Wait a block or refresh the explorer; check the tx is confirmed"],
            ["Name already taken", "Rune names are unique; the etch will fail or get a different name", "Pick another name before paying an etch fee"]
          ]
        }
      },
      {
        h: "How an etch and a mint look on chain",
        p: [
          "An etch is a transaction whose OP_RETURN output holds the Runestone (the protocol tag and message body), usually with an input that pays the etch fee and an output that receives the premine. A mint is a transaction whose Runestone carries a mint tag with the Rune ID and a pointer to the output that receives the minted coins. Wallets and launchpads build these transactions for you; sending BTC to an address without the Runestone does not mint anything.",
          "Because runes live on Bitcoin, every mint competes for block space. During a busy period a mint transaction with a low fee can wait in the mempool past the mint's end block and become invalid. The fee has to be set for the block you need it in, not the fee that was normal an hour earlier."
        ],
        code: {
          lines: [
            "# fields that define a rune (shown on a runes explorer):",
            "#   Rune ID            block:tx",
            "#   Premine            amount reserved for the etcher",
            "#   Amount per mint    coins a single mint transaction receives",
            "#   Cap                maximum number of mints",
            "#   Start block        earliest block a mint is valid in",
            "#   End block          latest block a mint is valid in",
            "",
            "# a mint is valid only while:",
            "#   start <= current block <= end",
            "#   mints taken < cap",
            "#   the transaction carries a Runestone with the mint tag",
            "",
            "# waiting past the end block makes the mint invalid;",
            "# a fee too low can leave it stuck until then"
          ]
        }
      },
      {
        h: "Runes and Ordinals are not the same thing",
        p: [
          "Ordinals inscribe arbitrary content (an image, text or JSON) into individual satoshis; a BRC-20 token is a meta-protocol on top of a particular JSON inscription. Runes are a separate, simpler protocol for fungible tokens that does not use inscriptions at all — its data is a Runestone in an OP_RETURN. A wallet or explorer that only supports inscriptions can show your BRC-20 tokens and know nothing about Runes, and the reverse is also true.",
          "There is no Solana-style token account for a rune: balances are tracked per UTXO and per output by runes indexers. Moving runes means spending the UTXO that holds them with a Runestone specifying the transfer; sending just the BTC by sending that UTXO to a normal address can move the rune balance with it, or burn it if the output is not runes-aware."
        ],
        ul: [
          "<b>Check the cap and the block range.</b> Mint terms are public and final.",
          "<b>Use a runes-aware wallet.</b> An ordinary Bitcoin send does not carry a Runestone.",
          "<b>Set the fee for the block you need.</b> A mint that lands after the end block is invalid.",
          "<b>Do not confuse runes with inscriptions or BRC-20.</b> They are different protocols with different indexers."
        ],
        warn: "Anyone can etch a rune with the same ticker as a popular one. The Rune ID (block:tx) is the identity, not the name or symbol; verify the ID before buying or minting."
      }
    ],
    faq: [
      { q: "What does etching mean for Bitcoin Runes?", a: "Etching is the transaction that creates a rune. Its Runestone sets the rune's name, symbol, divisibility, optional premine and optional public mint terms, and the rune's ID is the block and transaction index of the etch." },
      { q: "What is a premine on a Rune?", a: "The amount a rune's etcher reserves for themselves at creation. A premine above zero means the creator already holds that share; a premine of zero means the supply comes only from the public mint." },
      { q: "Why does it say mint ended on this Rune?", a: "Either the cap of allowed mints has been fully taken, or the mint's end block height has passed, or the rune was etched without mint terms. In all three cases no further mint is possible." },
      { q: "Can I mint a rune with a normal Bitcoin wallet?", a: "Only if the wallet or launchpad builds a Runestone in the transaction. A plain BTC send to an address does not carry rune data and will not mint." }
    ],
    links: [
      { h: "/qa/crypto-btc-ordinals-brc20-dust-utxo.html", t: "Ordinals and BRC-20 dust UTXOs", d: "How inscription UTXOs differ from ordinary Bitcoin outputs." },
      { h: "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html", t: "Bitcoin insufficient funds with a balance", d: "Why unconfirmed or reserved UTXOs cannot be spent yet." },
      { h: "/qa/crypto-exodus-wallet-high-btc-fee.html", t: "Why a Bitcoin fee is quoted so high", d: "How fee rate and transaction size decide the fee of a mint." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "crypto-ordinals-inscription-not-showing-wallet",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · Ordinals",
    question: "Why isn't my Ordinals inscription showing in my Bitcoin wallet?",
    shortQ: "An Ordinals inscription is content attached to a single satoshi inside a Taproot UTXO, so an ordinary Bitcoin wallet shows only the BTC balance and hides the inscription; check an ordinals explorer by inscription ID or satpoint, use an ordinals-aware wallet, and do not spend the UTXO that holds the inscription",
    title: "Ordinals Inscription Not Showing in Wallet: Causes and Fix | AutoCat",
    desc: "An Ordinals inscription lives in a satoshi inside a Taproot UTXO. Ordinary Bitcoin wallets show only BTC; use an ordinals explorer and an ordinals-aware wallet, and do not spend the UTXO.",
    keywords: "ordinals inscription not showing, bitcoin inscription not in wallet, ordinals wallet not showing nft, how to find ordinals inscription, inscription utxo spent, ordinals satpoint, taproot inscription missing",
    lede: "An Ordinals inscription is not a token in an account. It is data written into a Bitcoin transaction that is attached to one satoshi, and that satoshi sits inside a specific UTXO on a Taproot (bc1p) address. A normal Bitcoin wallet is built to show how much BTC an address holds and to spend UTXOs to pay people; it has no idea that one of those UTXOs also carries an inscription, so the inscription is invisible there and can even be destroyed by spending.",
    short: [
      { b: "An inscription is a satoshi, not a balance.", t: "The inscription travels with the exact UTXO it was inscribed into; it appears only where an indexer tracks satoshis." },
      { b: "Use an ordinals explorer and wallet.", t: "Look it up by inscription ID or satpoint on an ordinals explorer, and hold or transfer it from an ordinals-aware wallet." },
      { b: "Do not spend the inscription UTXO.", t: "Sending the BTC from an ordinals address can spend the satoshi that carries the inscription, sending it to a fee or exchange and effectively burning it." }
    ],
    blocks: [
      {
        h: "How an inscription is located",
        p: [
          "When an inscription is created, the content is committed in a reveal transaction to a specific satoshi. The indexer records an inscription ID (the reveal transaction followed by the index) and a satpoint (the outpoint of the UTXO and the offset of the satoshi inside it). The content type (image, text, HTML and so on) is stored with it. Wallets that do not run an ordinals indexer only see the BTC on that outpoint.",
          "So an inscription can exist and be perfectly valid while a standard wallet shows '0 BTC' or just the dust value. Conversely, a wallet or marketplace that is reading a different indexer may take a few blocks to show a fresh inscription after its reveal transaction confirms."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["Wallet shows BTC only, no inscription", "Standard Bitcoin wallet has no ordinals indexer", "Open an ordinals explorer or an ordinals-aware wallet"],
            ["Explorer finds it, wallet does not", "Same as above", "Import the address into an ordinals-aware wallet (watch-only if needed)"],
            ["Not on the explorer yet", "Reveal transaction still unconfirmed or indexer lag", "Wait for a confirmation and refresh the explorer"],
            ["Content shows blank", "The content type is not rendered by that viewer", "Check the inscription's content type and open the raw content"],
            ["Inscription gone after a send", "The UTXO carrying the satoshi was spent", "Check the explorer for the new satpoint; if it went to a fee or an exchange it may be lost"]
          ]
        }
      },
      {
        h: "Finding the inscription by ID or satpoint",
        p: [
          "If you inscribed through a service, the reveal transaction and inscription ID were shown when it completed — check the service's history and your email. If you inscribed yourself, the reveal transaction is in your wallet's transaction list; its txid is the first part of the inscription ID. Paste either the inscription ID or the address into an ordinals explorer to see the current satpoint and owner.",
          "Before moving anything, check that the address holding the inscription is controlled by you and that you know which UTXO carries it. An ordinals-aware wallet shows the inscription separately and sends it deliberately; a plain BTC send must not touch that outpoint."
        ],
        code: {
          lines: [
            "# where to look (read-only, no wallet connection needed):",
            "#   ordinals explorer:  https://ordinals.com/inscription/<INSCRIPTION_ID>",
            "#   or by address:      https://ordinals.com/address/<BC1P_ADDRESS>",
            "#   satpoint format:    <txid>:<vout>:<offset>",
            "",
            "# your reveal transaction's txid is the first part of the ID;",
            "# the inscription ID is <reveal_txid>i0 (or i1, i2 ... for a batch)",
            "",
            "# in an ordinals-aware wallet:",
            "#   - keep the inscription UTXO separate from BTC you want to spend",
            "#   - transfer the inscription itself, not the whole address balance",
            "#   - never send it to an exchange deposit address as ordinary BTC"
          ]
        }
      },
      {
        h: "Protecting the inscription UTXO",
        p: [
          "The most common way an inscription is lost is an ordinary wallet spend. If an address holds both the inscription UTXO and change, a normal 'send BTC' can select the inscription UTXO as an input; the satoshi then moves to whatever output or fee the wallet chose, and the inscription is burned or sent to a stranger. For that reason, ordinals collectors keep a dedicated Taproot address for inscriptions and never use it for normal BTC payments.",
          "If you received the inscription from a marketplace or a friend, it is sometimes still held in an escrow or in the sender's wallet until the transfer transaction confirms. Check the satpoint's current address on the explorer: if it is not yours, the transfer has not completed. If it is an exchange deposit, the exchange may not support ordinals at all — contact them before sending anything else."
        ],
        ul: [
          "<b>Keep inscriptions on a dedicated address.</b> Never mix them with BTC you intend to spend normally.",
          "<b>Use an ordinals-aware wallet.</b> It shows the inscription and sends the satpoint deliberately.",
          "<b>Check the satpoint before and after.</b> An explorer shows the current owning address.",
          "<b>Do not send inscriptions to an exchange deposit address.</b> Most exchanges treat them as ordinary BTC or refuse them."
        ],
        warn: "Sending BTC from the same address as an inscription can spend the inscription's UTXO and lose it. Treat the inscription satoshi as a separate object, not as part of the balance."
      }
    ],
    faq: [
      { q: "Why doesn't my Bitcoin wallet show my Ordinals inscription?", a: "An inscription is attached to a single satoshi in a Taproot UTXO. Ordinary Bitcoin wallets only track BTC balances and do not run an ordinals indexer, so they do not display the inscription." },
      { q: "How do I find an Ordinals inscription?", a: "Look it up by inscription ID or address on an ordinals explorer, or open the address in an ordinals-aware wallet. The inscription ID starts with the reveal transaction's txid." },
      { q: "Will sending BTC from the same address burn my inscription?", a: "It can. If the wallet selects the inscription's UTXO as an input for a normal send, the inscribed satoshi moves to an output or the fee and the inscription is lost or sent to someone else. Use a dedicated address." },
      { q: "Can I send an Ordinals inscription to a Binance or Coinbase deposit address?", a: "You should not. Most exchange deposit addresses are not designed for ordinals and the inscription may be treated as ordinary BTC or become unrecoverable. Check whether the exchange explicitly supports ordinals deposits first." }
    ],
    links: [
      { h: "/qa/crypto-btc-ordinals-brc20-dust-utxo.html", t: "Ordinals and BRC-20 dust UTXOs", d: "Why inscription outputs are small and how they are spent." },
      { h: "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html", t: "Taproot bc1p deposit unsupported", d: "Why some exchanges reject bc1p addresses and how to move the funds." },
      { h: "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html", t: "Bitcoin insufficient funds with a balance", d: "How UTXOs and confirmations decide what a wallet can spend." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "crypto-brc20-transfer-not-credited-exchange",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · BRC-20",
    question: "Why hasn't my BRC-20 token transfer arrived at the exchange?",
    shortQ: "A BRC-20 transfer is a two-step move: inscribe a transfer inscription for the amount, then send that inscription to the recipient in a second transaction; inscribing without the send, sending plain BTC, or depositing to a venue that does not support BRC-20 means the exchange has nothing it recognises to credit",
    title: "BRC-20 Transfer Not Credited at Exchange: Inscribe vs Send | AutoCat",
    desc: "A BRC-20 transfer needs a transfer inscription and then a separate send of that inscription to the recipient. Merely inscribing, sending BTC, or using an unsupported exchange leaves it uncredited.",
    keywords: "brc20 transfer not credited, brc20 deposit exchange missing, brc20 transfer inscription send, brc20 transfer to exchange, brc20 two step transfer, brc20 token not arrived, unisat brc20 transfer",
    lede: "BRC-20 is not a token standard with a smart contract. It is a convention that reads JSON inscriptions on Bitcoin: a deploy inscription defines a token, a mint inscription creates a balance, and a transfer inscription authorises a move. Moving a BRC-20 balance to someone else — an exchange included — takes two Bitcoin transactions: first you inscribe a transfer inscription for the amount, then you send that inscription to the recipient's address. The exchange credits the deposit only when its indexer sees both halves.",
    short: [
      { b: "Inscribing alone moves nothing.", t: "A transfer inscription is a permit, not a payment. The tokens leave your balance only when that inscription is sent to the recipient's address." },
      { b: "Sending BTC is not sending BRC-20.", t: "A plain Bitcoin transfer to the exchange's BTC address carries no transfer inscription and is credited, if at all, as Bitcoin." },
      { b: "The exchange has to support BRC-20.", t: "Many exchanges do not accept BRC-20 deposits or only list some tokens; a venue that does not index BRC-20 has no way to credit the transfer." }
    ],
    blocks: [
      {
        h: "The two-step transfer, in order",
        p: [
          "Step one: your BRC-20 wallet inscribes a transfer inscription with the token ticker and the exact amount. At that point your spendable BRC-20 balance drops by the amount (the indexer reserves it to that inscription), but the recipient's balance has not changed. Step two: you send that transfer inscription to the recipient's address — in a BRC-20 aware wallet this is a 'send' action on the inscription, not a normal BTC send.",
          "Only after the second transaction confirms does the recipient's indexer credit the amount. If the transfer inscription is still in your wallet, the tokens are in limbo: reserved from your balance and not yet with the recipient. Most wallets let you cancel or reclaim such an inscription before it is sent."
        ],
        table: {
          head: ["What you did", "Recipient's view", "What to do"],
          rows: [
            ["Inscribed a transfer but did not send it", "No credit; tokens reserved in your wallet", "Send the transfer inscription to the exchange address"],
            ["Sent the inscription; deposit still pending", "Waiting for confirmation or indexer sync", "Check the inscription's transfer state on an explorer; wait for confirmations"],
            ["Sent plain BTC to the exchange", "Credited as BTC, not as BRC-20", "The BRC-20 tokens did not move; contact support with the txid"],
            ["Exchange does not list or accept the token", "No BRC-20 deposit path", "Check the exchange's supported assets before depositing"],
            ["Amount mismatch between inscription and intended deposit", "Partial credit or rejection", "The transfer amount is fixed in the inscription; contact support"]
          ]
        }
      },
      {
        h: "Checking the transfer on an ordinals indexer",
        p: [
          "An ordinals explorer shows the transfer inscription's content and its transfer state. If the inscription is still in your address, it has not been sent; if it is at the exchange's address, the second step is done and the remaining question is whether the exchange's indexer supports that ticker and has caught up with the block.",
          "Keep the transfer inscription's ID and both transaction IDs (the inscribe and the send) ready for support. Exchanges that support BRC-20 will ask for them to find the deposit; without the send transaction there is nothing for them to credit."
        ],
        code: {
          lines: [
            "# the transfer inscription's JSON content carries the amount:",
            "#   { \"p\": \"brc-20\", \"op\": \"transfer\", \"tick\": \"<TICK>\", \"amt\": \"<AMOUNT>\" }",
            "",
            "# on an ordinals explorer look up the inscription ID:",
            "#   https://ordinals.com/inscription/<INSCRIPTION_ID>",
            "#   - current address  -> your wallet: not sent yet",
            "#   - exchange address -> sent; wait for confirmation and credit",
            "",
            "# then the send transaction (second tx) is the one the exchange",
            "# needs to see; keep both txids and the inscription ID"
          ]
        }
      },
      {
        h: "Why a deposit can still be refused",
        p: [
          "If the exchange's deposit page does not name BRC-20 or the specific ticker, it is not set up to credit it. Some exchanges support only BRC-20 tokens on their own list, some require a memo-free standard Bitcoin deposit address and index the inscription automatically, and some do not accept ordinals at all. Sending a transfer inscription to a deposit address that is not monitored for inscriptions is a common way to lose access to the tokens.",
          "Also check confirmations: a BRC-20 credit usually waits for several Bitcoin confirmations, and the indexer itself may lag behind the chain after a busy block. If the send transaction is confirmed and the exchange lists the token, give it the exchange's normal confirmation time before opening a ticket."
        ],
        ul: [
          "<b>Confirm the second step happened.</b> The transfer inscription has to be sent to the exchange's address.",
          "<b>Keep the inscription ID and both txids.</b> Support needs them to trace a deposit.",
          "<b>Check the exchange lists BRC-20.</b> A deposit address that is not monitored for inscriptions cannot credit them.",
          "<b>Do not try to cancel after sending.</b> Once the inscription is at the exchange address it is out of your control."
        ],
        warn: "Never share your seed phrase or wallet private key with anyone on support chat. A BRC-20 deposit is traced by transaction and inscription IDs, not by access to your wallet."
      }
    ],
    faq: [
      { q: "Why didn't my BRC-20 transfer reach the exchange?", a: "A BRC-20 transfer has two steps: inscribe a transfer inscription, then send that inscription to the exchange address. If only the inscription exists, or you sent plain BTC, the exchange has no transfer to credit." },
      { q: "Did I lose my BRC-20 tokens when I inscribed but didn't send?", a: "No. The amount is reserved to the transfer inscription inside your wallet. A BRC-20-aware wallet lets you send the inscription to the recipient or cancel/reclaim it back into your balance." },
      { q: "How long does a BRC-20 deposit take to credit?", a: "After the send transaction confirms, the exchange's indexer must pick it up. That usually takes a few Bitcoin confirmations plus indexer time. If the token is not on the exchange's supported list, it will not be credited at all." },
      { q: "Can I recover BRC-20 sent to an exchange that doesn't support it?", a: "It depends on the exchange. If the inscription arrived at an address the exchange controls, support may be able to return it, but there is no guarantee and a fee may apply. Always check support before depositing." }
    ],
    links: [
      { h: "/qa/crypto-btc-ordinals-brc20-dust-utxo.html", t: "Ordinals and BRC-20 dust UTXOs", d: "How tiny inscription outputs work and why they need careful fee handling." },
      { h: "/qa/crypto-exchange-deposit-memo-tag-missing.html", t: "Exchange deposit memo or tag missing", d: "Another deposit that arrives without the reference an exchange needs." },
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to the wrong address", d: "What can and cannot be recovered after a transfer goes astray." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "crypto-ton-storage-fee-wallet-frozen",
    group: "crypto",
    date: "2026-12-20",
    tag: "TON · Storage",
    question: "Why is my TON wallet frozen or inactive, and how do I unfreeze it with storage fees?",
    shortQ: "Every TON account pays a storage fee from its own balance; if the balance runs too low to cover it the account becomes frozen, and sending TON to the address with a small transfer is what pays the debt and reactivates it — an uninitialized wallet that has never sent a transaction is a separate 'inactive' state that a first incoming transfer fixes",
    title: "TON Wallet Frozen or Inactive: Storage Fee and How to Unfreeze | AutoCat",
    desc: "TON accounts pay storage fees from their own balance and freeze when it runs out. Sending TON to the address pays the debt and unfreezes it; an uninitialized wallet activates on first transfer.",
    keywords: "ton wallet frozen, ton storage fee, ton wallet inactive, ton unfreeze wallet, tonviewer account frozen, tonkeeper wallet frozen, ton wallet balance zero, ton storage rent",
    lede: "On TON the blockchain is a set of smart contracts, and a wallet is one of them. Every contract has to pay storage rent for the data it keeps, deducted from its own TON balance on a schedule. A wallet that is left with too little TON for long enough freezes; its address still exists but it cannot send until the storage debt is paid. A wallet that has been created but never used is 'uninitialized' — a different state that looks empty in some apps.",
    short: [
      { b: "Storage fees come out of the balance.", t: "Each TON account pays for its own storage over time. A wallet left with a tiny balance slowly drains and eventually cannot cover the fee." },
      { b: "Frozen is recoverable by sending TON.", t: "A transfer of TON to the frozen address pays the outstanding storage debt and the account becomes active again; the remaining balance is available." },
      { b: "Inactive means uninitialized.", t: "An address that has received TON but never sent a transaction is uninitialized; its first outgoing transaction activates it, or the first incoming transfer can initialise it." }
    ],
    blocks: [
      {
        h: "The three TON account states",
        p: [
          "A TON account is active, uninitialized or frozen. An active wallet can send and receive. An uninitialized account has a balance at an address whose code has never been deployed — common for a newly generated wallet shown after the first incoming transfer — and it becomes active when it sends its first transaction. A frozen account missed storage payments; its data is kept, but it cannot send and its balance is applied to the debt until it is topped up.",
          "You can read the state on a TON explorer such as tonviewer: the account page shows Active, Uninitialized or Frozen along with the balance and the account's code. In Tonkeeper or another wallet, the same state appears as an inactive or frozen wallet notice."
        ],
        table: {
          head: ["State", "What it means", "How to fix it"],
          rows: [
            ["Active", "The wallet contract is deployed and paying storage", "Normal use; keep some TON for storage and fees"],
            ["Uninitialized / inactive", "Address has a balance but has never sent a transaction", "Receive or send TON; the first outgoing transaction initialises it"],
            ["Frozen", "Storage fee could not be paid from the balance", "Send enough TON to cover the debt and storage; the account unfreezes"],
            ["Balance 0 but active", "Storage fee is draining it; it will freeze soon", "Top up; an empty active account freezes after a while"],
            ["Jetton wallet not deployed", "A token account for a jetton needs deployment", "Receive a small TON transfer that triggers jetton wallet deployment"]
          ]
        }
      },
      {
        h: "How to unfreeze a TON wallet",
        p: [
          "Unfreezing is not a button in the app that reverses the state; it is a transaction that sends TON to the frozen address. Exchanges and wallets usually refuse to send to an address they can tell is frozen, so send from a wallet or another service that allows it. The incoming transfer pays the accumulated storage debt, then the account returns to active with the leftover balance minus the fee for the transfer itself.",
          "Send a little more than the debt so the account does not immediately drift back toward freezing. After the transfer confirms, check the account on tonviewer: the state should change to active and the wallet should show the balance again. If the wallet app still shows frozen, refresh its data from the explorer."
        ],
        code: {
          lines: [
            "# inspect a TON address on a public explorer:",
            "#   https://tonviewer.com/<ADDRESS>",
            "#   state: Active | Uninitialized | Frozen, plus balance",
            "",
            "# unfreeze: send TON to the frozen address from another wallet",
            "#   -> the incoming transfer pays the storage debt",
            "#   -> the account becomes Active with the remaining balance",
            "#   -> send a little extra so it does not freeze again",
            "",
            "# jetton (token) wallets are separate contracts at a derived",
            "# address and also need TON for storage and forward fees"
          ]
        }
      },
      {
        h: "Keeping a TON wallet from freezing again",
        p: [
          "The storage fee is small per period, but a wallet holding only a few cents of TON will not last long. Keep a working amount of TON in any wallet that holds jettons or important data: the wallet contract itself charges storage, and the jetton wallet contracts inside it charge their own storage and forward fees when tokens arrive or move. A jetton balance that looks healthy while its TON is zero will stop moving soon.",
          "If the wallet is only a throwaway address holding no value, letting it freeze does not cost money — the address can still receive TON later and be recovered the same way. Do not delete it or tell anyone the seed phrase; a frozen address that still appears abandoned can be emptied by anyone who has its keys."
        ],
        ul: [
          "<b>Keep a working TON balance.</b> Storage is deducted from the account itself, not from a separate fee payer.",
          "<b>Unfreeze with an incoming transfer.</b> Send enough to cover the debt plus a buffer.",
          "<b>Jettons need TON too.</b> Token accounts pay their own storage and forward fees.",
          "<b>Check the state on tonviewer.</b> Active, uninitialized and frozen are different situations."
        ],
        warn: "A wallet showing a balance in one app but frozen on the explorer is reading stale cache. Check the account state on chain before sending anything, and never share the seed phrase to have someone 'unfreeze' it for you."
      }
    ],
    faq: [
      { q: "Why is my TON wallet frozen?", a: "Every TON account pays storage fees from its own TON balance. If the balance could not cover the storage payments for a period, the account is frozen and cannot send until the debt is paid." },
      { q: "How do I unfreeze my TON wallet?", a: "Send TON to the frozen address from another wallet or service that allows it. The incoming transfer pays the storage debt and the account becomes active again with the leftover balance." },
      { q: "What does an inactive TON wallet mean?", a: "An inactive (uninitialized) account has a balance but its wallet code has never been deployed because it has not sent a transaction yet. Its first outgoing transaction activates it; receiving TON also initializes it." },
      { q: "Why did my TON balance go down without any transaction?", a: "Storage fees. A TON account pays for the data it stores over time, and the fee is taken from its own balance. Leaving a wallet with very little TON lets the fee drain it to freezing." }
    ],
    links: [
      { h: "/qa/crypto-ton-jetton-wallet-not-deployed.html", t: "TON jetton wallet not deployed", d: "Why a token balance needs a deployed jetton wallet and TON for fees." },
      { h: "/qa/crypto-ton-tonkeeper-comment-missing.html", t: "Tonkeeper comment missing", d: "Why a transfer needs the right comment to be credited by a service." },
      { h: "/qa/crypto-sui-gas-object-locked.html", t: "Sui gas object locked", d: "Another chain where the account's own asset pays for the network." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "crypto-sui-staking-unstake-epoch-rewards",
    group: "crypto",
    date: "2026-12-20",
    tag: "Sui · Staking",
    question: "Why aren't my Sui staking rewards showing, or why can't I withdraw unstaked SUI?",
    shortQ: "Sui staking works in epochs of about a day: rewards are calculated and added at each epoch boundary, and an unstake request only takes effect when the current epoch ends, so a pending unstake is not withdrawable until the epoch rolls over and rewards may lag by one epoch",
    title: "Sui Staking Rewards Missing or Unstake Pending: Epoch Timing | AutoCat",
    desc: "Sui staking settles at epoch boundaries of about a day. Rewards appear per epoch and an unstake request completes only when the epoch ends, so a pending withdrawal is a matter of timing, not a bug.",
    keywords: "sui staking rewards not showing, sui unstake pending, sui staking epoch, sui unstake withdraw when, sui staking rewards missing, sui validator commission, sui stake minimum",
    lede: "Sui's staking model is epoch-based. A stake is delegated to a validator for a number of epochs; each epoch lasts about 24 hours on mainnet, and the validator set, rewards and stake changes are all settled at the epoch boundary. Depositing, rewarding and unstaking are not instant transactions on the staked balance — they are recorded now and applied when the epoch changes.",
    short: [
      { b: "Rewards arrive at the epoch boundary.", t: "Rewards for an epoch are calculated from the validator's performance and distributed at the end of that epoch, adding to the staked balance." },
      { b: "Unstaking takes effect at the epoch end.", t: "An unstake request stops earning and becomes withdrawable only after the current epoch closes, so the SUI shows pending in the meantime." },
      { b: "Check the validator's commission.", t: "A validator takes a commission before rewards reach stakers; a high commission or an inactive validator explains a small or missing reward." }
    ],
    blocks: [
      {
        h: "How Sui staking settles",
        p: [
          "When you stake SUI you pick a validator and the amount is locked in a stake object. At the end of each epoch the system settles rewards for the epoch: the validator's commission is taken first, and the rest is added to the staked SUI of its delegators. There is no separate reward token to claim — the staked balance grows.",
          "When you request an unstake, the stake object is marked to stop earning and the principal plus any pending reward becomes withdrawable at the end of the current epoch. If you unstake just after an epoch boundary, you wait almost a full day; if you unstake just before it, you wait only a short time."
        ],
        table: {
          head: ["What you see", "Why", "What to expect"],
          rows: [
            ["Staked, no rewards yet", "First epoch is still in progress", "Rewards add at the end of the epoch"],
            ["Rewards smaller than the advertised APY", "Validator commission comes off first", "Check the validator's commission and performance"],
            ["Unstake shows pending", "Unstake takes effect at the end of the current epoch", "Wait for the epoch boundary, then withdraw"],
            ["Unstaked SUI not in wallet", "The unstake was requested but the epoch has not ended", "Withdraw after the epoch closes"],
            ["Stake on an inactive validator", "Validator was removed or is at risk", "Move to an active validator; rewards stop while inactive"]
          ]
        }
      },
      {
        h: "Timing an unstake around the epoch",
        p: [
          "The wallet usually shows the epoch number and the time left in it. An unstake requested during epoch N settles when epoch N ends; the SUI then becomes available in the wallet (or as a withdrawable stake object that you send a withdraw transaction for, depending on the wallet). There is no way to skip the epoch wait in the protocol: it is how Sui keeps the validator set consistent.",
          "The same boundary rule applies to changing validators: you unstake from one and stake with another, and the new stake starts earning from the next epoch. A wallet that shows rewards 'not found' may simply be reading before the boundary."
        ],
        code: {
          lines: [
            "# Sui staking timeline (epoch ~ 24 hours):",
            "#   stake in epoch N        -> earns from the next epoch boundary",
            "#   rewards                 -> added at the end of each epoch",
            "#   unstake in epoch N      -> stops earning; withdrawable after epoch N ends",
            "#   change validator        -> unstake, wait for the epoch, then stake again",
            "",
            "# in the wallet:",
            "#   - epoch number and time remaining are shown on the staking page",
            "#   - validator commission is on the validator's details",
            "#   - pending rewards are shown separately until settled",
            "",
            "# minimum stake is typically 1 SUI; the exact rule is shown in the wallet"
          ]
        }
      },
      {
        h: "Why rewards can still be missing after the epoch",
        p: [
          "If the epoch has rolled over and no reward was added, check which validator the stake is on. Sui can mark a validator at risk or remove it from the active set; a stake delegated to a validator that is not active for the epoch earns no reward. Commission matters too: a validator with a high commission takes most of the reward, leaving a small amount on a small stake.",
          "Also check that you are looking at the stake object rather than your liquid wallet balance. Staked SUI is held in a stake object, and rewards increase that object; the wallet's available balance does not change until you unstake and withdraw."
        ],
        ul: [
          "<b>Wait for the epoch boundary.</b> Rewards and unstakes settle there.",
          "<b>Check the validator's status.</b> An inactive validator earns nothing.",
          "<b>Read the commission.</b> It is taken before rewards reach stakers.",
          "<b>Look at the stake object.</b> Rewards grow the stake, not the available balance."
        ],
        warn: "Advertising an APY is not a promise. Sui staking rewards depend on the validator's performance and the epoch's total stake; a validator that goes inactive stops paying until it returns."
      }
    ],
    faq: [
      { q: "When do Sui staking rewards appear?", a: "At the end of each epoch, about once a day. Rewards for an epoch are calculated from the validator's performance, minus its commission, and added to the staked balance at the boundary." },
      { q: "Why can't I withdraw my unstaked SUI yet?", a: "An unstake request only takes effect when the current epoch ends. The SUI is pending until then; once the epoch rolls over, the wallet lets you withdraw it." },
      { q: "How long is a Sui epoch?", a: "About 24 hours on mainnet. The wallet shows the current epoch number and the time remaining, which is the countdown for an unstake to settle." },
      { q: "Why is my Sui staking reward zero?", a: "The validator may be inactive or at risk, its commission may be high, or your stake may have just been delegated and not yet had a full epoch. Check the validator's status and commission on the staking page." }
    ],
    links: [
      { h: "/qa/crypto-sui-gas-object-locked.html", t: "Sui gas object locked", d: "Why a Sui transaction needs a separate gas coin object and fails when it is locked." },
      { h: "/qa/solana-staking-unstake-deactivation-epoch.html", t: "Solana unstake deactivation epoch", d: "The same epoch-boundary idea on Solana staking." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What staked value counts toward TVL and what it does not guarantee." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "crypto-bnb-opbnb-withdrawal-challenge-period",
    group: "crypto",
    date: "2026-12-20",
    tag: "opBNB · Bridge",
    question: "Why is my opBNB withdrawal to BNB Chain taking 7 days, and how do I claim it?",
    shortQ: "opBNB is an Optimism-style rollup, so moving assets from opBNB back to BNB Chain goes through the rollup's challenge window of about seven days before the withdrawal can be proved and claimed on BNB Chain; a third-party bridge can be faster only because it fronts its own liquidity",
    title: "opBNB Withdrawal to BNB Chain Taking 7 Days: Claim and Prove | AutoCat",
    desc: "opBNB withdrawals to BNB Chain wait for the rollup challenge period of about seven days, then need a prove and claim transaction on BNB Chain. Fast bridges front liquidity instead.",
    keywords: "opbnb withdrawal 7 days, opbnb bridge claim, opbnb withdrawal pending, opbnb to bnb chain withdraw, opbnb prove withdrawal, opbnb challenge period, opbnb bridge stuck",
    lede: "opBNB is a Layer 2 built on the OP Stack that settles to BNB Chain. Like other optimistic rollups it assumes withdrawals are honest unless challenged: after you initiate a withdrawal on opBNB, the rollup submits a state root to BNB Chain and a challenge window (about seven days) has to pass before the withdrawal can be finalised on the L1. Only then does the claim transaction release the funds on BNB Chain.",
    short: [
      { b: "The wait is the challenge window.", t: "An opBNB withdrawal cannot be claimed on BNB Chain until the rollup's output is final after about seven days; this is built into the rollup's security model." },
      { b: "Claiming is a second transaction.", t: "After the window, the withdrawal needs a prove and claim step on BNB Chain from the official bridge; the claim transaction costs BNB for gas." },
      { b: "Fast bridges are a different product.", t: "A third-party bridge may pay you on BNB Chain immediately because it takes the wait itself and charges a fee; it is not the official rollup exit." }
    ],
    blocks: [
      {
        h: "The official withdrawal path",
        p: [
          "In the official opBNB bridge you start the withdrawal on opBNB. The bridge burns or locks the asset on L2 and records the withdrawal in the L2 state. The rollup periodically proposes its state root to the L1 contract on BNB Chain; the withdrawal becomes provable once the root that includes it is posted, and final after the challenge period. The official bridge then lets you send the claim transaction on BNB Chain.",
          "If you closed the bridge tab, the withdrawal is still tracked by your address: reopen the official bridge, connect the same wallet and look at the withdrawal history. Do not start a second withdrawal of the same funds; the first one is already on its way."
        ],
        table: {
          head: ["Stage", "Where it happens", "What you see"],
          rows: [
            ["Withdrawal initiated", "opBNB (L2)", "Transaction confirmed on opBNB; funds left the L2 balance"],
            ["State root posted", "BNB Chain (L1)", "Withdrawal is provable but not yet final"],
            ["Challenge period passes", "BNB Chain (L1)", "About seven days; the withdrawal becomes claimable"],
            ["Claim transaction", "BNB Chain (L1)", "Funds arrive at your BNB Chain address; needs BNB for gas"],
            ["Third-party fast bridge", "A bridge service", "Paid quickly from the bridge's own liquidity, for a fee"]
          ]
        }
      },
      {
        h: "What you need for the claim",
        p: [
          "The claim is a transaction on BNB Chain, so the claiming address needs some BNB for gas. If you withdrew to a fresh address with no BNB, send a little BNB to it first or use a relayer option if the bridge offers one. The same wallet that started the withdrawal should be the one that claims, or the withdrawal recipient address must match.",
          "The official bridge shows a status per withdrawal and enables the claim button when the withdrawal is ready. If the status has been stuck on 'waiting' well past seven days, check the L1 state root posting or ask the bridge's support with the L2 withdrawal transaction hash; do not send more funds to 'unlock' it."
        ],
        code: {
          lines: [
            "# official path:",
            "#   1) initiate withdrawal on opBNB (L2 transaction)",
            "#   2) wait for the state root to be posted to BNB Chain (L1)",
            "#   3) wait out the ~7-day challenge period",
            "#   4) send the claim (prove/finalise) transaction on BNB Chain",
            "",
            "# keep the L2 withdrawal transaction hash; the bridge's history",
            "# page matches it to the L1 claim",
            "",
            "# the claiming address needs BNB on BNB Chain for gas",
            "# a fast bridge that pays instantly is a separate service with its own fee"
          ]
        }
      },
      {
        h: "Deposits are fast, withdrawals are not",
        p: [
          "Going the other way, from BNB Chain to opBNB, is normally quick: the L1 transaction is observed by the sequencer and credited on L2 in seconds to minutes. The asymmetry confuses people who deposited in under a minute and then expect the withdrawal back to be just as fast. The delay exists so that anyone can challenge a fraudulent state root before funds leave the L1.",
          "If you need the liquidity on BNB Chain sooner, the options are a third-party bridge with its own liquidity and fee, or selling the asset on opBNB for a stablecoin that has a liquid bridge. Both have their own risks and costs; the official rollup exit always includes the seven-day wait."
        ],
        ul: [
          "<b>Use the withdrawal history.</b> The bridge tracks a withdrawal by your address and its L2 transaction hash.",
          "<b>Keep BNB on the destination for gas.</b> The claim is an L1 transaction.",
          "<b>Do not withdraw twice.</b> A pending withdrawal is already in the rollup's queue.",
          "<b>Know what a fast bridge is.</b> Instant payout comes from the bridge's liquidity, not from skipping the challenge period."
        ],
        warn: "A message saying your opBNB withdrawal is blocked and needs a payment to release it is a scam. The only step after the challenge period is the claim transaction on BNB Chain, paid in BNB gas through the official bridge."
      }
    ],
    faq: [
      { q: "Why does an opBNB withdrawal take 7 days?", a: "opBNB is an optimistic rollup that settles to BNB Chain. Withdrawals wait out the rollup's challenge period, about seven days, so a fraudulent state root could be challenged before funds leave the L1." },
      { q: "How do I claim my opBNB withdrawal?", a: "After the challenge period, open the official opBNB bridge with the wallet that started the withdrawal, find it in the withdrawal history and send the claim transaction on BNB Chain. The claiming address needs a little BNB for gas." },
      { q: "Can I make an opBNB withdrawal faster?", a: "Not through the official bridge; the challenge period is part of the rollup. A third-party bridge can pay you on BNB Chain immediately from its own liquidity, for a fee and with its own risks." },
      { q: "Why is a deposit from BNB Chain to opBNB fast while the withdrawal is slow?", a: "A deposit only needs the L1 transaction to be observed and credited on L2. A withdrawal moves funds out of the rollup, so it waits for the state root and the challenge period on BNB Chain." }
    ],
    links: [
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "The same challenge-period mechanism on Optimism, the OP Stack reference chain." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum withdrawal challenge period", d: "How Arbitrum's challenge period and claim work on Ethereum." },
      { h: "/qa/crypto-base-bridge-withdrawal-prove-7-days.html", t: "Base bridge withdrawal 7 days", d: "Another OP Stack rollup with the same prove-and-claim wait." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "crypto-base-bridge-withdrawal-prove-7-days",
    group: "crypto",
    date: "2026-12-20",
    tag: "Base · Bridge",
    question: "How do I withdraw ETH or USDC from Base to Ethereum, and why does it take 7 days?",
    shortQ: "Base is an OP Stack rollup: the official bridge sends a withdrawal message to Ethereum, a state root covering it is proposed, and after the roughly seven-day challenge window the withdrawal is proved and finalised on Ethereum; ETH for L1 gas is needed to claim, and third-party bridges offer faster fills for a fee",
    title: "Base to Ethereum Withdrawal: Why 7 Days and How to Claim | AutoCat",
    desc: "Withdrawing from Base to Ethereum via the official bridge waits about seven days for the rollup challenge period, then needs a prove and finalise transaction on Ethereum. Faster routes charge a fee.",
    keywords: "base bridge withdrawal 7 days, base to ethereum withdraw, base bridge claim, base bridge prove withdrawal, base eth withdrawal pending, base usdc withdraw ethereum, bridge.base.org withdrawal",
    lede: "Base is an optimistic rollup built on the OP Stack and settles to Ethereum. Moving assets from Base back to Ethereum through the official bridge is a rollup exit: the L2 transaction is included in an output root proposed to Ethereum, a challenge window of about seven days runs, and only then can the withdrawal be proved and finalised on Ethereum. It is slower than a centralized exchange withdrawal because the rollup has to give Ethereum time to challenge a bad state.",
    short: [
      { b: "The wait is the rollup's challenge window.", t: "An official Base withdrawal becomes claimable on Ethereum after the output root is proposed and about seven days pass; there is no way to shorten it through the official bridge." },
      { b: "Claiming needs Ethereum gas.", t: "After the window, you (or a relayer) send a prove and finalise transaction on Ethereum; the claiming address must hold ETH for that gas." },
      { b: "Fast bridges are a different trade.", t: "Bridges like Across, Stargate or Hop can pay on Ethereum quickly from their own liquidity, for a fee and with their own contract risk." }
    ],
    blocks: [
      {
        h: "What the official Bridge does",
        p: [
          "On bridge.base.org you approve the token (for an ERC-20) and send the withdrawal transaction on Base. The bridge burns or locks the asset on Base and emits a withdrawal message. The rollup periodically posts its state root to the L1 contract. Once the root that covers your withdrawal is posted and the challenge window passes, the bridge can prove the withdrawal and finalise it on Ethereum, releasing ETH or the token to your Ethereum address.",
          "The bridge UI tracks each withdrawal with a status and offers the claim button when it is ready. If you closed the tab, reconnect the same wallet and open the withdrawal history; the withdrawal is tied to your address and its Base transaction."
        ],
        table: {
          head: ["Stage", "Where", "What to do"],
          rows: [
            ["Withdrawal sent on Base", "Base (L2)", "Wait; keep the Base transaction hash"],
            ["Output root proposed", "Ethereum (L1)", "Wait for the challenge window"],
            ["Ready to prove/finalise", "Ethereum (L1)", "Use the bridge's claim button; pay ETH gas"],
            ["Funds arrive", "Ethereum (L1)", "Claimed ETH or ERC-20 in your Ethereum wallet"],
            ["Fast bridge route", "Third-party bridge", "Used instead of the official bridge; paid quickly minus a fee"]
          ]
        }
      },
      {
        h: "Checklist before you withdraw",
        p: [
          "First check you are on the official bridge: the domain is bridge.base.org and the contract addresses match the ones Base publishes. Many phishing sites copy the bridge UI. Second, keep enough ETH on Ethereum in the claiming address for gas — a withdrawal that becomes ready while the address holds zero ETH stays pending until you fund it. Third, for an ERC-20 the approval and the bridge transaction are two separate transactions on Base.",
          "If you deposited to Base from Coinbase's own app, that route may be an internal transfer rather than a rollup deposit; check the Coinbase withdrawal options for moving back to Ethereum, because a centralized withdrawal has its own fee and timeline and does not use the seven-day bridge."
        ],
        code: {
          lines: [
            "# official bridge exit (bridge.base.org):",
            "#   1) ERC-20: approve the bridge to spend the token on Base",
            "#   2) send the bridge transaction on Base (L2)",
            "#   3) wait ~7 days for the challenge period to pass",
            "#   4) claim: prove and finalise on Ethereum (L1, pays ETH gas)",
            "",
            "# keep the Base transaction hash to find the withdrawal later",
            "# make sure the Ethereum claiming address holds ETH for gas",
            "",
            "# other routes: a centralized exchange withdrawal from Base",
            "# or a third-party fast bridge, each with its own fee and risk"
          ]
        }
      },
      {
        h: "Why a withdrawal can stay pending",
        p: [
          "A withdrawal waiting a few days is normal; seven days is the window. If the bridge status has been on 'waiting' beyond that, check whether the claiming address has ETH for gas (the claim transaction may be waiting on funds), whether the withdrawal was on a different network, or whether the bridge UI needs the transaction re-submitted. The withdrawal itself stays on chain; a failed claim does not cancel it, it just means the finalise transaction did not confirm.",
          "Remember that a faster route is a different contract with a different trust model. A fast bridge paying you instantly on Ethereum takes the seven-day wait on its own balance sheet and charges a fee for it; if that bridge has an issue, your faster route is the one affected."
        ],
        ul: [
          "<b>Use the official bridge domain.</b> Bookmark bridge.base.org rather than following a link.",
          "<b>Hold ETH on Ethereum.</b> The claim is an L1 transaction with its own gas.",
          "<b>Track the Base transaction hash.</b> It is the key to finding the withdrawal.",
          "<b>Understand the fast bridge trade.</b> Faster payout means a third-party contract and a fee."
        ],
        warn: "A seven-day official withdrawal cannot be unlocked early by paying a fee to anyone. Any message claiming your Base bridge withdrawal is stuck and needs a payment or a seed phrase is a scam."
      }
    ],
    faq: [
      { q: "Why does it take 7 days to withdraw from Base to Ethereum?", a: "Base is an optimistic rollup. An official withdrawal waits for its output root to be proposed to Ethereum and for the roughly seven-day challenge window to pass before it can be proved and finalised." },
      { q: "How do I claim my Base bridge withdrawal on Ethereum?", a: "After the challenge window, open bridge.base.org with the same wallet, find the withdrawal in the history and send the prove/finalise transaction on Ethereum. The claiming address needs ETH for gas." },
      { q: "Is there a faster way to move from Base to Ethereum?", a: "Third-party bridges can pay you on Ethereum quickly from their own liquidity for a fee, and a centralized exchange withdrawal has its own timeline. The official rollup bridge always includes the seven-day wait." },
      { q: "My Base withdrawal is ready but the claim fails. Why?", a: "The usual reason is that the claiming Ethereum address has no ETH for the finalise transaction. Fund it with a little ETH and try the claim again; the withdrawal remains valid." }
    ],
    links: [
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "How the OP Stack challenge period works on Optimism." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "Base network ETH not showing", d: "Why ETH sent to Base may not appear in a wallet until the network is added." },
      { h: "/qa/crypto-optimism-cross-domain-deposit-not-credited.html", t: "OP Stack deposit not credited", d: "The deposit side of the same bridge and why it can lag." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "crypto-arbitrum-transaction-stuck-pending-fee",
    group: "crypto",
    date: "2026-12-20",
    tag: "Arbitrum · Fees",
    question: "Why is my Arbitrum transaction stuck pending or failing with 'max fee per gas' too low?",
    shortQ: "An Arbitrum transaction pays an L2 base fee plus an L1 data fee for its calldata, so a maxFeePerGas copied from Ethereum or an old estimate can be too low for both; the fix is to speed up or replace the transaction with a higher maxFeePerGas at the same nonce, or let the wallet re-estimate",
    title: "Arbitrum Transaction Stuck Pending or Underpriced: Fee Fix | AutoCat",
    desc: "Arbitrum fees combine an L2 base fee with an L1 data fee. An under-priced transaction sits or fails; replace it at the same nonce with a higher maxFeePerGas or let the wallet re-estimate.",
    keywords: "arbitrum transaction stuck pending, arbitrum max fee per gas too low, arbitrum transaction underpriced, arbitrum gas fee l1 data fee, arbitrum speed up transaction, arbitrum cancel stuck tx, arbitrum fee estimation",
    lede: "Arbitrum One is a Nitro rollup: its sequencer ordering is fast, but every transaction also pays to post its data to Ethereum. The fee you see is the sum of an L2 execution fee and an L1 data fee (a function of the transaction's size and Ethereum gas). If a wallet fills in maxFeePerGas from a stale estimate or from Ethereum's numbers, the L2 base fee or the data component can leave the transaction under-priced, and it sits in the sequencer queue until the fee catches up or you replace it.",
    short: [
      { b: "Two fees make one total.", t: "The L2 base fee pays for execution; the L1 data fee pays for calldata posted to Ethereum. maxFeePerGas has to cover both." },
      { b: "Underpriced transactions wait.", t: "A transaction below the current fee stays pending in the sequencer's queue; it is not lost, and it can be sped up or cancelled with a replacement at the same nonce." },
      { b: "Replace, don't resend from scratch.", t: "Sending a new transaction with the same nonce and a higher maxFeePerGas (a speed-up) replaces the pending one; a fresh nonce would leave both in flight." }
    ],
    blocks: [
      {
        h: "Why Arbitrum fees can surprise a wallet",
        p: [
          "On Ethereum the fee is base fee plus priority tip. On Arbitrum the L2 base fee is small and variable, and the L1 data fee depends on how many bytes your transaction (calldata) posts to Ethereum and on Ethereum's gas price at the time. A complex swap or a contract call with a lot of calldata costs more L1 data fee than a simple transfer. Wallets that estimate with an old L1 gas price or a fixed buffer can under-shoot.",
          "The error text to look for is a fee-related one: 'max fee per gas less than block base fee', 'replacement transaction underpriced', or 'insufficient funds for gas * price + value'. The last one often means the wallet has enough for the value but not for the fee at the estimated price — the L1 data fee is part of that"
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["Pending for a long time", "maxFeePerGas below the current L2 base fee plus L1 data fee", "Speed up with the same nonce and a higher fee"],
            ["'max fee per gas less than block base fee'", "Wallet's fee estimate was stale or set too low manually", "Let the wallet re-estimate or raise the fee 20-30%"],
            ["'insufficient funds for gas * price + value'", "Balance covers the value but not value plus the fee", "Add a little ETH to the Arbitrum address"],
            ["Transaction dropped from the wallet", "It was replaced or timed out of the wallet's list", "Check Arbiscan by hash; resend with the same nonce if not mined"],
            ["Retryable ticket not executed", "The L1->L2 message did not have enough gas on L2", "Redeem the retryable ticket manually with more L2 gas"]
          ]
        }
      },
      {
        h: "Speeding up or cancelling a pending Arbitrum transaction",
        p: [
          "Most wallets offer a speed-up action on a pending transaction: it sends a new transaction with the same nonce and a higher fee, so the sequencer replaces the old one. A cancel does the same with a zero-value transfer to yourself. If the wallet does not offer it, you can send the replacement manually with the same nonce. Never send the original action again with a new nonce while the first is pending — you can end up doing it twice.",
          "If the transaction already reverted (status failed), it is mined and no speed-up is possible; the fee was spent and you simply send a new transaction after fixing the cause. Check Arbiscan for the hash before replacing anything."
        ],
        code: {
          lines: [
            "# 1. look up the transaction hash on Arbiscan:",
            "#    pending -> not mined yet; safe to replace at the same nonce",
            "#    failed  -> mined and reverted; nothing to replace, send anew",
            "#",
            "# 2. speed up: same nonce, same recipient/data, higher maxFeePerGas",
            "#    (wallets show this as Speed up; cancel is a 0-value self send)",
            "#",
            "# 3. fee components on Arbitrum:",
            "#    L2 execution fee  = gasUsed * L2 base fee",
            "#    L1 data fee       = calldata bytes * L1 gas price ~",
            "#    total             = both, paid in ETH on Arbitrum",
            "",
            "# let the wallet estimate right before signing; do not reuse an",
            "# estimate from an old transaction"
          ]
        }
      },
      {
        h: "The retryable ticket case",
        p: [
          "If the stuck transaction is a deposit or a cross-chain message from Ethereum to Arbitrum, it is a retryable ticket: the L1 side succeeded and the L2 execution is a separate step that needs L2 gas. If the ticket did not carry enough L2 gas, it stays unexecuted and can be redeemed by anyone within its lifetime with additional gas. That is a different fix from speeding up a normal Arbitrum transaction, and the L1 transaction is not refunded by the cancel.",
          "For ordinary transactions the pattern is the same every time: confirm the status on an explorer, replace with the same nonce at a higher fee if pending, or add ETH if the fee at the current estimate is larger than the balance."
        ],
        ul: [
          "<b>Check Arbiscan first.</b> Pending, failed and dropped need different fixes.",
          "<b>Replace at the same nonce.</b> A new nonce sends the action a second time.",
          "<b>Fee is L2 plus L1 data.</b> A transaction with more calldata costs more.",
          "<b>Retryable tickets are separate.</b> Cross-chain messages need L2 gas to execute."
        ],
        warn: "Raising maxFeePerGas raises the maximum you might pay, not the actual fee necessarily, but a replacement transaction still costs gas. Do not keep replacing in a loop without checking Arbiscan between attempts."
      }
    ],
    faq: [
      { q: "Why is my Arbitrum transaction stuck pending?", a: "The transaction's maxFeePerGas is probably below the current L2 base fee plus the L1 data fee for its calldata. Arbitrum transactions wait in the sequencer queue when under-priced. Speed it up with the same nonce and a higher fee." },
      { q: "Why does Arbitrum say max fee per gas is too low?", a: "The wallet's fee estimate was stale or set too low. Arbitrum's total fee includes an L1 data fee that varies with Ethereum gas and the size of your calldata, so an estimate from earlier or from Ethereum alone can be too low." },
      { q: "How do I cancel a pending Arbitrum transaction?", a: "Send a replacement transaction with the same nonce and a higher fee. A zero-value transfer to your own address is a common cancel; your wallet's cancel button does this for you." },
      { q: "Why does Arbitrum say insufficient funds when I have ETH?", a: "The balance may cover the value but not the value plus the fee at the current estimate, including the L1 data fee. Add a small amount of ETH to the Arbitrum address and retry." }
    ],
    links: [
      { h: "/qa/crypto-arbitrum-retryable-ticket-expired.html", t: "Arbitrum retryable ticket expired", d: "Why a cross-chain message can stay unexecuted and how to redeem it." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum withdrawal challenge period", d: "How the L2 to L1 withdrawal and its seven-day window work." },
      { h: "/qa/crypto-eip-1559-max-fee-below-base-fee.html", t: "Max fee below base fee", d: "What the EIP-1559 fee fields mean when a transaction is rejected." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "crypto-ethereum-validator-slashing-penalty",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Staking",
    question: "Can an Ethereum validator be slashed, and what happens to staked ETH?",
    shortQ: "A validator is slashed for a provable consensus fault such as double-signing or a surround vote; it loses an immediate penalty of about 1/32 of its balance, may lose more through a correlation penalty if others were slashed at the same time, is ejected from the validator set and waits through the exit queue before its ETH can be withdrawn",
    title: "Ethereum Validator Slashing: Penalty and What Happens | AutoCat",
    desc: "An Ethereum validator is slashed for double-signing or a surround vote: an initial penalty of about 1/32 of its balance, a possible correlation penalty, forced exit and a long withdrawal wait.",
    keywords: "ethereum validator slashing, validator slashing penalty, eth slashing correlation penalty, staking slashing ethereum, validator double sign, ethereum staking slash, exit queue slashed validator",
    lede: "Ethereum's proof-of-stake penalises honest downtime lightly through missed rewards and inactivity leaks, but it punishes provable faults with slashing. A slashed validator is treated as an attacker rather than a forgetful operator: it loses part of its stake immediately, is removed from the active set, and its remaining balance is locked through the exit and withdrawal queue. Slashing is rare, but it is the main tail risk of staking.",
    short: [
      { b: "Slashing needs a provable fault.", t: "Double-proposing a block, double-voting for the same slot, or a surround vote that contradicts an earlier one are the slashable offences; a missed attestation is not." },
      { b: "The penalty has two parts.", t: "An immediate penalty of about 1/32 of the validator's balance (roughly 1 ETH on a 32 ETH validator) plus a correlation penalty that grows with how many other validators were slashed in the same window." },
      { b: "The validator is ejected.", t: "A slashed validator is removed from the active set and exits; its remaining ETH is withdrawable only after the exit queue and withdrawal delay." }
    ],
    blocks: [
      {
        h: "What a slashing costs",
        p: [
          "The consensus layer records the slashable message as evidence, which anyone can submit. The validator's balance is penalised immediately by an amount equal to about 1/32 of its effective balance — on a full 32 ETH validator that is roughly 1 ETH — and it is placed in the exit queue. If only one validator was slashed, the correlation penalty is small; if a larger group was slashed in the same window (for example a shared configuration that double-signed at once), the correlation penalty scales toward the full effective balance.",
          "On top of the slashing penalty, a slashed validator stops earning rewards, and while it waits in the exit and withdrawal queues its balance does not grow. The remaining stake is returned to the withdrawal address, not to the validator signing key."
        ],
        table: {
          head: ["Event", "Consequence", "Approximate cost"],
          rows: [
            ["Missed attestation / offline", "Small inactivity penalty, no slashing", "Dust per epoch; recovers when back online"],
            ["Double proposal or double vote", "Slashable offence", "Initial ~1/32 penalty + correlation + forced exit"],
            ["Surround vote", "Slashable offence", "Same as above"],
            ["Mass slashing event", "Correlation penalty applies", "Can approach the validator's whole effective balance"],
            ["Exit queue", "Withdrawal delayed", "Time, not a fee; varies with queue size"]
          ]
        }
      },
      {
        h: "How a slashed validator exits",
        p: [
          "Being slashed forces an exit: the validator is no longer active, its remaining balance sits until the exit queue reaches it and the withdrawal address receives it. The validator signing key cannot withdraw; the withdrawal credentials on the validator decide where the ETH goes. That is why withdrawal credentials must point to an execution address you control — a validator deposited with BLS (0x00) credentials has a separate step before its ETH can be withdrawn.",
          "For stakers who use a liquid staking protocol or a staking service, the loss is usually socialised across the pool (for example, Lido's stETH or Rocket Pool's rETH reflects slashing in its exchange rate) rather than taken only from one user. Solo stakers and direct staking services bear the loss of their own validator."
        ],
        code: {
          lines: [
            "# slow (honest) leak: a validator that is merely offline loses small",
            "# inactivity penalties and resumes earning when it comes back online",
            "",
            "# slashing: provable fault (double vote, double proposal, surround vote)",
            "#   - immediate penalty ~ 1/32 of the validator's effective balance",
            "#   - correlation penalty if others were slashed at the same time",
            "#   - validator is forced to exit and stops earning",
            "#   - remaining ETH withdraws to the withdrawal credential address",
            "#     only after the exit queue and the withdrawal delay",
            "",
            "# with a liquid staking token, the effect is in the exchange rate",
            "# (stETH, rETH) rather than in a single validator's balance"
          ]
        }
      },
      {
        h: "How to avoid the slashing risks",
        p: [
          "Most slashing happens through operator mistakes, not protocol attacks: running the same validator keys on two machines at once (for example after a migration or a backup that was supposed to be cold), using a misconfigured high-availability setup, or leaking a remote-signer configuration. If you migrate a validator, stop and confirm the old machine is not still running before starting the new one. Use a slashing-protection database and a signer that enforces it.",
          "Staking through a reputable protocol spreads the risk over many validators and handles key management, but it adds smart-contract and governance risk and a fee. For a solo staker, the simplest protection is one live instance per key, a slashing-protection database, and careful monitoring of missed attestations."
        ],
        ul: [
          "<b>One live instance per validator key.</b> Never copy keys to a second running node.",
          "<b>Keep the slashing-protection database.</b> It stops a node from signing conflicting messages.",
          "<b>Set withdrawal credentials to your own address.</b> A 0x00 validator needs an extra step to withdraw.",
          "<b>Liquid staking socialises slashing.</b> It also adds contract and fee risk."
        ],
        warn: "An offline validator is not slashed; it only loses inactivity penalties. The severe penalty comes from signing conflicting consensus messages, usually from duplicate keys or a misconfigured failover."
      }
    ],
    faq: [
      { q: "What happens if an Ethereum validator is slashed?", a: "It loses an immediate penalty of about 1/32 of its effective balance, may pay a correlation penalty if others were slashed at the same time, is forced out of the active validator set and waits in the exit queue before its remaining ETH can be withdrawn." },
      { q: "What triggers slashing?", a: "Provable consensus faults: proposing two blocks for the same slot, casting two conflicting votes, or a surround vote. Being offline or missing an attestation is not slashable; it only incurs small inactivity penalties." },
      { q: "Does liquid staking protect me from slashing?", a: "It spreads the loss across the pool rather than sparing it: a slashed validator lowers the protocol's exchange rate for all holders (for example stETH or rETH). It also adds smart-contract and fee risk." },
      { q: "How long does a slashed validator keep its ETH locked?", a: "It is put through the exit queue and the withdrawal delay like an ordinary exit, sometimes longer depending on the queue. The remaining balance is sent to the withdrawal credential address, not the signing key." }
    ],
    links: [
      { h: "/qa/crypto-eth-validator-exit-queue-days.html", t: "Ethereum validator exit queue", d: "How long the exit queue takes and what decides the wait." },
      { h: "/qa/crypto-lido-steth-withdrawal-queue-time.html", t: "Lido stETH withdrawal queue", d: "How a liquid staking withdrawal works and where the queue shows up." },
      { h: "/qa/crypto-rocketpool-reth-mint-pool-full.html", t: "Rocket Pool rETH mint pool full", d: "How Rocket Pool's exchange rate and deposit pool interact with slashing." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "crypto-ethereum-withdrawal-credentials-mismatch",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Validators",
    question: "How do I change Ethereum validator withdrawal credentials from 0x00 to 0x01 or 0x02?",
    shortQ: "A validator deposited with 0x00 BLS withdrawal credentials cannot withdraw until its credentials are changed to a 0x01 execution address, which is done with a BLS-to-execution-change message signed by the validator signing key and submitted to the beacon chain; newer 0x02 credentials add compounding and are set through the client tooling, and the change cannot be undone",
    title: "Ethereum Withdrawal Credentials: Change 0x00 to 0x01/0x02 | AutoCat",
    desc: "A 0x00 BLS withdrawal credential blocks withdrawals. A BLS-to-execution-change message signed by the validator key sets a 0x01 execution address; it is one-way and needs the keystore.",
    keywords: "ethereum withdrawal credentials change, 0x00 to 0x01 withdrawal credentials, bls to execution change, validator withdrawal address, eth validator withdraw 0x00, 0x02 compounding credentials, withdrawal credentials mismatch",
    lede: "Each Ethereum validator records withdrawal credentials when it is deposited. The older default was 0x00 with a BLS public key: the validator can attest and propose, but it has no execution address to send ETH to, so it cannot withdraw. Since the Shapella upgrade the network accepts a BLS-to-execution-change message that moves the validator from 0x00 to 0x01 with an Ethereum address you control. A newer 0x02 type adds compounding for larger stakes. The change is one-way: once a credential is set to an execution address, it cannot go back.",
    short: [
      { b: "0x00 cannot withdraw.", t: "A 0x00 validator has a BLS withdrawal credential and no execution address; its ETH is stuck until the credentials are changed or the validator exits under the old rules." },
      { b: "The change is signed by the validator key.", t: "A BLS-to-execution-change message, signed with the validator's signing key (from the keystore and its password), sets the execution address to withdraw to." },
      { b: "0x01 vs 0x02.", t: "0x01 sends withdrawals to an execution address and auto-compounds only after a full exit; 0x02 (Pectra) allows a higher effective balance and compounding in place. The switch is one-way." }
    ],
    blocks: [
      {
        h: "The three withdrawal credential types",
        p: [
          "A 0x00 credential is a BLS public key: the validator has no execution-layer address, so partial and full withdrawals cannot be directed anywhere. A 0x01 credential is an execution address: rewards above 32 ETH are swept to that address and a full exit withdraws the whole balance there. A 0x02 credential (introduced with Pectra) is also an execution address, but it allows a validator's effective balance to exceed 32 ETH up to the protocol cap and lets rewards compound inside the validator without an exit.",
          "The credentials are part of the validator's consensus record. The withdrawal address is not the signing key and cannot sign attestations; it only receives withdrawals. If the address is wrong, the funds are gone to that address — there is no support desk to reverse it."
        ],
        table: {
          head: ["Credential", "Withdrawal address", "Compounding", "Withdrawable"],
          rows: [
            ["0x00 BLS", "None (BLS pubkey)", "No", "No, until changed to an execution address"],
            ["0x01 execution", "Your Ethereum address", "Only after a full exit", "Yes, partial sweeps above 32 ETH"],
            ["0x02 compounding", "Your Ethereum address", "Yes, up to the effective-balance cap", "Yes, with the new partial-withdrawal rules"],
            ["Wrong address set", "Someone else's address", "n/a", "Irreversible; the address receives the ETH"]
          ]
        }
      },
      {
        h: "Changing 0x00 to 0x01",
        p: [
          "You need the validator's signing keystore and its password (or the validator signing key in another form) to sign the BLS-to-execution-change message. The message includes the validator index, the old BLS credential, the new execution address and the signature. It can be submitted to a beacon node via its API or through tooling such as the staking launchpad's change-credentials tool, ethdo, or the client's own command. Once included on chain, the validator's credentials become 0x01 and rewards above 32 ETH begin sweeping to the address.",
          "If the validator was created by a staking service or a pool, the service usually holds the signing key and has its own process for setting or changing credentials; you cannot change them yourself without the key. Verify the address carefully: type it or scan it, compare the first and last characters, and test the path before committing. The operation cannot be reversed."
        ],
        code: {
          lines: [
            "# 0x00 -> 0x01 needs:",
            "#   1) the validator signing keystore + its password",
            "#   2) the validator index (from the beacon chain explorer)",
            "#   3) the execution address you control (double-check it)",
            "",
            "# tools that build and sign a BLS-to-execution-change message:",
            "#   - staking launchpad change-credentials flow",
            "#   - ethdo validator exit / change-withdrawal-credentials",
            "#   - your client's own tooling, submitted to the beacon node API",
            "",
            "# after inclusion the validator record shows:",
            "#   withdrawal_credentials: 0x01 <execution address>",
            "",
            "# this is one-way: 0x01 cannot be changed back to 0x00"
          ]
        }
      },
      {
        h: "What about 0x02 and the wrong-address mistake",
        p: [
          "Moving from 0x01 to 0x02 is a separate operation introduced with Pectra and is done through the client's request tooling signed by the withdrawal address. It makes sense for validators that want to compound beyond 32 ETH; a small solo validator that only wants to withdraw does not need it. Because both 0x01 and 0x02 point at an execution address, the address is the thing that matters most.",
          "If the credentials already point to an address you do not control (for example an old exchange or a contract), the ETH will be sent there on exit or sweep and there is no protocol-level override. In that case the only path is through whoever controls that address. This is why a validator should never be set up with an address you have not verified."
        ],
        ul: [
          "<b>Check your credential type first.</b> A 0x00 validator cannot withdraw until it is changed.",
          "<b>You need the signing keystore.</b> A staking service that holds the key has to act for you.",
          "<b>Verify the execution address.</b> The change is one-way and an address set wrong cannot be undone.",
          "<b>0x02 is optional.</b> It is for compounding above 32 ETH, not a requirement to withdraw."
        ],
        warn: "A site or message offering to 'fix' withdrawal credentials or 'recover' a validator with the wrong address is a scam. The credentials can only be changed with the validator signing key, and an already-set execution address cannot be redirected by anyone."
      }
    ],
    faq: [
      { q: "How do I change Ethereum withdrawal credentials from 0x00 to 0x01?", a: "Sign a BLS-to-execution-change message with the validator's signing key (keystore and password) naming the execution address you control, and submit it through the launchpad tool, ethdo or your client to the beacon node. Once included, the validator's credentials become 0x01." },
      { q: "Why can't my 0x00 validator withdraw?", a: "A 0x00 credential is a BLS public key with no execution address, so the protocol has nowhere to send the ETH. Changing it to a 0x01 execution address is what enables withdrawals." },
      { q: "What is the difference between 0x01 and 0x02 withdrawal credentials?", a: "Both point to an execution address. 0x01 auto-compounds only after a full exit and sweeps rewards above 32 ETH to the address; 0x02 adds compounding inside the validator up to the protocol's effective-balance cap." },
      { q: "Can I undo a withdrawal credential change?", a: "No. Once a validator points at an execution address it cannot be changed back or redirected. If the address is wrong, the ETH goes to that address on exit or sweep and the protocol has no override." }
    ],
    links: [
      { h: "/qa/crypto-eth-validator-exit-queue-days.html", t: "Ethereum validator exit queue", d: "How long an exit and withdrawal takes once the credentials are set." },
      { h: "/qa/crypto-ethereum-validator-slashing-penalty.html", t: "Ethereum validator slashing", d: "What happens to a slashed validator and where its remaining ETH goes." },
      { h: "/qa/crypto-lido-wsteth-unwrapping-rate.html", t: "wstETH unwrapping rate", d: "How liquid staking wraps a validator's balance and converts it back." }
    ]
  },

  /* ------------------------------------------------------------------ 31 */
  {
    slug: "crypto-erc4626-vault-share-price-donation-attack",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · ERC-4626",
    question: "Why does an ERC-4626 vault share price jump after a donation, and how does the inflation attack work?",
    shortQ: "ERC-4626 vaults price shares as assets divided by supply, so if the vault values its assets by its token balance, an attacker can deposit a tiny amount, donate assets straight to the vault to inflate the share price, and make the next depositor's shares round down to zero; virtual shares or a minimum deposit prevent it",
    title: "ERC-4626 Inflation Attack: Why Vault Share Price Jumps | AutoCat",
    desc: "If an ERC-4626 vault values assets by its token balance, an attacker can donate to inflate the share price and round a later depositor's shares to zero. Virtual shares or dead shares prevent it.",
    keywords: "erc4626 inflation attack, erc4626 donation attack, vault share price jump, erc4626 first depositor attack, vault convertToShares zero, erc4626 virtual shares, erc4626 rounding",
    lede: "ERC-4626 is the standard interface for tokenized vaults: deposit assets, receive shares, redeem shares for assets, with convertToShares and convertToAssets. The share price is total assets divided by total shares. Most vaults are honest about that arithmetic, but when a vault measures its assets by its own token balance, an attacker can change the price of a share without earning it — by donating tokens directly to the vault — and exploit the rounding of the very next deposit.",
    short: [
      { b: "Share price is assets / shares.", t: "ERC-4626 converts between assets and shares with rounding against the user. A large share price with almost no shares makes a small deposit round to zero shares." },
      { b: "Donations move the price.", t: "If totalAssets() is the vault's token balance, sending tokens straight to the vault raises totalAssets without minting shares, inflating the price of each share." },
      { b: "Virtual shares or dead shares fix it.", t: "Minting a small permanent 'dead' share amount on the first deposit, or using virtual shares/assets in the math, makes the inflation expensive instead of profitable." }
    ],
    blocks: [
      {
        h: "The inflation (first-depositor) attack, step by step",
        p: [
          "The attacker deposits a tiny amount, say 1 wei of the asset, and receives 1 share. The attacker then donates a large amount of the asset directly to the vault contract (a plain transfer, not a deposit call). If the vault's totalAssets() is just its token balance, the assets per share jump to the donation amount. A victim now deposits a normal amount: convertToShares rounds down, and if the deposit is smaller than the inflated price of one share, the victim receives zero shares and the donation stays with the attacker's share.",
          "The attacker can then redeem their single share for the donation plus the victim's deposit. The size of the donation has to be large enough to make the victim's shares round to zero, which is why the attack targets small first deposits and vaults with no mitigation; the attacker also risks losing the donation if someone deposits enough to round up."
        ],
        table: {
          head: ["Vault design", "Vulnerable?", "Why"],
          rows: [
            ["totalAssets = token.balanceOf(vault)", "Yes, without safeguards", "A direct transfer raises the asset total without minting shares"],
            ["totalAssets tracked in an internal variable", "No (for this attack)", "Donations are not counted as assets, so the share price does not move"],
            ["Virtual shares/assets in the math", "Mitigated", "The offset keeps the share price from being inflated cheaply"],
            ["Dead shares minted on first deposit", "Mitigated", "The attacker cannot own 100% of the supply with 1 wei"],
            ["Minimum first deposit / deposit cap", "Mitigated", "Raises the cost of the donation above the profit"]
          ]
        }
      },
      {
        h: "Reading the vault before depositing",
        p: [
          "Check how the vault computes totalAssets and whether it has an offset. Open-source vaults such as OpenZeppelin's ERC4626 implementation added virtual shares and assets specifically to blunt this attack; a vault that reports a sensible share price and has real deposits behind it is far less exposed than a brand-new empty one. For a user, the practical warning is a vault with almost no shares and a very high price per share, or a melt of tiny deposits that mint zero shares.",
          "Look at the share balance in the deposit preview. If a deposit of a normal size previews zero shares or a suspiciously small number, do not deposit; that preview is the attack working in front of you."
        ],
        code: {
          lines: [
            "// vulnerable vault (conceptual):",
            "function totalAssets() public view returns (uint256) {",
            "  return asset.balanceOf(address(this)); // donation raises this",
            "}",
            "function convertToShares(uint256 assets) public view returns (uint256) {",
            "  return assets * totalSupply() / totalAssets(); // rounds down to 0",
            "}",
            "",
            "// mitigations:",
            "//   - track assets internally (do not count direct transfers)",
            "//   - OpenZeppelin ERC4626 virtual shares/assets offset",
            "//   - mint dead shares on the first deposit",
            "//   - enforce a minimum initial deposit",
            "",
            "// before depositing: preview the shares for your amount;",
            "// zero or near-zero shares for a normal deposit is a red flag"
          ]
        }
      },
      {
        h: "What it means for vault users",
        p: [
          "The attack does not break the standard itself; it exploits vaults that implemented the arithmetic carelessly. A well-built vault has a share price that moves only with real yield and losses, and an empty vault is usually seeded by the protocol with a small dead deposit before it is opened. If you are a vault developer, use a mature library, add an offset or dead shares from day one, and test the first-deposit case.",
          "As a depositor, prefer vaults with a track record, audited code and a visible total supply, and treat an empty or brand-new vault offering a high yield as a place where the first few deposits are the experiment. Withdrawing from a healthy vault should return assets close to the preview; a preview that swings wildly on a tiny deposit is a sign of thin shares or an odd accounting method."
        ],
        ul: [
          "<b>Preview shares before depositing.</b> A normal deposit that previews zero shares is the attack in action.",
          "<b>Check how totalAssets is calculated.</b> Balance-based vaults need a protection such as virtual shares.",
          "<b>Be wary of empty new vaults.</b> The inflation attack only works when the share supply is tiny.",
          "<b>Prefer audited libraries.</b> OpenZeppelin's ERC4626 has the virtual-offset protection built in."
        ],
        warn: "A high APY on a vault with almost no total supply is a warning, not an opportunity. The share price of an empty vault can be manipulated by a single donation."
      }
    ],
    faq: [
      { q: "What is the ERC-4626 inflation attack?", a: "An attacker deposits a tiny amount, donates assets directly to the vault to inflate the share price, and then a victim's deposit rounds down to zero shares. The attacker redeems their one share for the donation plus the victim's deposit." },
      { q: "Why does a direct donation change the vault share price?", a: "If the vault's totalAssets() is its token balance, a direct transfer raises the assets without minting shares, so each existing share is worth more. Vaults that track assets internally or use virtual shares are not affected the same way." },
      { q: "How do vaults prevent the inflation attack?", a: "By using virtual shares and assets in the conversion math (as OpenZeppelin's ERC4626 does), by minting dead shares on the first deposit, by enforcing a minimum initial deposit, or by tracking assets in an internal variable that ignores direct transfers." },
      { q: "How can I tell if a vault is safe from this?", a: "Check the share supply and the deposit preview: an empty vault with a very high share price is the risky case. Prefer audited vaults with real deposits and a preview that gives a sensible share amount for your deposit." }
    ],
    links: [
      { h: "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html", t: "Yearn v3 vault withdrawal slippage", d: "Why a vault withdrawal can return less than expected and how max loss works." },
      { h: "/qa/crypto-morpho-blue-vault-supply-cap.html", t: "Morpho Blue vault supply cap", d: "How a vault cap limits deposits and why a supply can fail." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What a vault's TVL counts and why a high number is not a safety claim." }
    ]
  },

  /* ------------------------------------------------------------------ 32 */
  {
    slug: "crypto-uniswap-v4-pool-not-found-hooks",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Uniswap v4",
    question: "Why can't I find or swap a Uniswap v4 pool, and what are hooks and the PoolManager?",
    shortQ: "Uniswap v4 keeps every pool inside one PoolManager contract and identifies a pool by its PoolKey (two currencies, fee, tick spacing and hooks address), not by a separate pool contract, so a v4 pool only appears in interfaces that know its exact key and has liquidity only after someone initialises and funds it",
    title: "Uniswap v4 Pool Not Found: PoolManager, PoolKey and Hooks | AutoCat",
    desc: "Uniswap v4 pools live in one PoolManager and are identified by a PoolKey of two currencies, fee, tick spacing and hooks. A pool with no liquidity or an unusual key may not show in a UI.",
    keywords: "uniswap v4 pool not found, uniswap v4 poolkey, uniswap v4 hooks, uniswap poolmanager, uniswap v4 no liquidity, uniswap v4 add liquidity position manager, uniswap v4 swap failed",
    lede: "Uniswap v4 changed how pools exist. In v2 and v3 each pool was its own contract address. In v4 a single PoolManager contract holds all pools, and a pool is just an entry keyed by a PoolKey: currency0, currency1, fee, tickSpacing and hooks. Tokens must be sorted (currency0 < currency1 by address), and the pool has a fee and a tick spacing that both match the pool configuration. A correctly created v4 pool is a real market even though there is no separate pool address to look up, and an interface that only knows v3 pools will not find it.",
    short: [
      { b: "A v4 pool is a key, not an address.", t: "The PoolManager stores all pools; the pool is identified by its PoolKey. Two pools for the same pair with different fees, tick spacing or hooks are different markets." },
      { b: "Pool created is not pool liquid.", t: "Initialising a pool sets its starting price; swaps need someone to add liquidity through the v4 PositionManager or a routing app first." },
      { b: "Hooks change behaviour.", t: "The hooks address in the key can attach custom logic (dynamic fees, limits and more). A hooks-enabled pool can behave differently from a plain v4 pool and may not be supported by every aggregator." }
    ],
    blocks: [
      {
        h: "The PoolKey explains 'not found'",
        p: [
          "To find a pool in v4, an interface needs all five fields of the PoolKey: the two currencies in sorted order (the zero address stands for native ETH), the fee in hundredths of a basis point, the tick spacing, and the hooks contract address (the zero address for no hooks). If the interface looks for a different fee or tick spacing than the pool was created with, it will show it as not existing even though the pool is on chain.",
          "v4 also allows multiple pools for the same pair — for example a 0.05% pool and a dynamic-fee hooks pool. An aggregator may route through one and not another. If you are looking for a pool you just created, copy the exact parameters you used and add the pool through the v4 position manager; do not rely on a token-pair search to find it."
        ],
        table: {
          head: ["Why the pool is not found", "What is happening", "What to do"],
          rows: [
            ["Created with a different fee or tick spacing", "The interface queries another PoolKey", "Use the exact fee and tick spacing from creation"],
            ["Hooks address set", "A hooks-enabled pool is outside the standard search", "Use the app that created it or the v4 subgraph/explorer"],
            ["Pool initialised but no liquidity", "Swaps revert or quote nothing", "Add liquidity through the PositionManager or a liquidity app"],
            ["Token order wrong", "currency0 must be the lower address", "Use the standard token-sorting helper, not the order you typed"],
            ["Interface only supports v3", "It cannot see PoolManager pools", "Use a v4-aware interface or the PoolManager explorer"]
          ]
        }
      },
      {
        h: "Creating, initialising and funding a pool",
        p: [
          "In v4 the steps are separate: initialise the pool in the PoolManager with a starting price (the sqrtPriceX96), then mint a position through the PositionManager that adds liquidity to that PoolKey. Until the position exists the pool is initialised but has no liquidity, and a swap has nothing to trade against. Fees in v4 are set when the pool is initialised; a dynamic-fee pool gets its fee from the hooks contract instead of a fixed value.",
          "If you are using the SDK, the pool key and the actions are separate. A failure to swap on a pool you created is often just an uninitialised pool or a pool with zero liquidity, or a quote that ignored the hooks fee."
        ],
        code: {
          lines: [
            "// Uniswap v4 (pseudocode of the identifiers)",
            "PoolKey = {",
            "  currency0: tokenA < tokenB ? tokenA : tokenB,",
            "  currency1: tokenA < tokenB ? tokenB : tokenA,",
            "  fee: 3000,          // 0.30%, or a dynamic flag for hooks pools",
            "  tickSpacing: 60,",
            "  hooks: 0x0000000000000000000000000000000000000000",
            "}",
            "",
            "// 1. PoolManager.initialize(poolKey, sqrtPriceX96)",
            "// 2. PositionManager mint a position with liquidity",
            "// 3. only then does a swap against the pool have liquidity",
            "",
            "// a different fee, tickSpacing or hooks address is a different pool"
          ]
        }
      },
      {
        h: "Hooks and aggregators",
        p: [
          "Hooks are contracts called before or after pool actions such as swaps or liquidity changes. They can implement dynamic fees, on-chain limit orders, volatility oracles and other behaviour. A pool whose key has a non-zero hooks address may charge a fee that changes with market conditions, or may restrict who can trade. That is by design, but it means an aggregator that only knows standard pools may skip it or quote a route that fails.",
          "If you swap through a hooks pool, read any warnings in the interface and check the hook contract address. If a swap fails with a custom error from a hook, it is the hook's rule, not the PoolManager; a plain v4 pool with the zero hooks address does not add that logic."
        ],
        ul: [
          "<b>Match the full PoolKey.</b> Fee, tick spacing, hooks and sorted currencies all identify the pool.",
          "<b>Initialise then add liquidity.</b> A pool with no position has no swap liquidity.",
          "<b>Hooks pools are a different market.</b> They can change fees and behaviour and may not be indexed everywhere.",
          "<b>Use v4-aware tools.</b> An interface built for v3 cannot see the PoolManager pools."
        ],
        warn: "A token pair can have several v4 pools with different keys. A bad route can pick a thin pool or a hooks pool with an unexpected fee; check the quote and the fee before swapping."
      }
    ],
    faq: [
      { q: "How are Uniswap v4 pools identified?", a: "By their PoolKey: currency0, currency1 (in sorted address order), the fee, the tick spacing and the hooks contract address. All pools live in the single PoolManager contract, so there is no separate pool contract address per pool." },
      { q: "Why can't I find my newly created Uniswap v4 pool?", a: "The interface may be looking for a different fee, tick spacing or hooks address, or the pool has not had liquidity added through the PositionManager yet. Use the exact PoolKey from creation and add liquidity before swapping." },
      { q: "What are Uniswap v4 hooks?", a: "Hooks are contracts referenced in the PoolKey that run before or after pool actions such as swaps. They enable features like dynamic fees and custom logic, and a pool with hooks can behave differently from a plain pool." },
      { q: "Why does a v4 swap fail even though the pool exists?", a: "A pool can be initialised without liquidity. Check that a position has been minted, that your route uses the pool you mean, and that any hooks fee or rule is satisfied." }
    ],
    links: [
      { h: "/qa/crypto-uniswap-insufficient-liquidity-route.html", t: "Uniswap insufficient liquidity for this trade", d: "Why a Uniswap route quotes no liquidity even when a pool exists." },
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Uniswap Permit2 signature error", d: "How the Permit2 approval used by Universal Router and v4 can fail." },
      { h: "/qa/crypto-uniswap-v3-stf-transfer-from-failed.html", t: "Uniswap V3 STF transfer failed", d: "The classic approval error when a Uniswap swap reverts on transferFrom." }
    ]
  },

  /* ------------------------------------------------------------------ 33 */
  {
    slug: "crypto-ethereum-address-bad-checksum-invalid",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Address",
    question: "Why does my wallet say 'invalid address' or 'bad checksum' for an Ethereum address?",
    shortQ: "Ethereum addresses mix upper and lower case using the EIP-55 checksum, a Keccak-256 hash of the address, so a single letter copied in the wrong case makes the checksum fail and a wallet rejects it; the checksum catches typos but it does not prove the address belongs to the recipient, so always verify the first and last characters",
    title: "Ethereum Address Invalid or Bad Checksum: Why and How to Fix | AutoCat",
    desc: "Ethereum addresses use the EIP-55 mixed-case checksum. One wrong capital letter fails it and a wallet rejects the address; all-lowercase is accepted but skips the typo check.",
    keywords: "ethereum bad address checksum, invalid address metamask, eip-55 checksum, ethereum address mixed case, address checksum failed, eth address invalid, ethereum address typo",
    lede: "An Ethereum address is 20 bytes, normally written as 40 hex characters with a 0x prefix. To catch copying mistakes, EIP-55 defines a mixed-case checksum: the case of each letter is derived from a Keccak-256 hash of the lowercase address, so a correct address has a specific pattern of capitals. A wallet that receives an address with mixed case checks that pattern; if one character was copied in the wrong case or the address was mistyped, the checksum fails and the wallet refuses it.",
    short: [
      { b: "Mixed case carries a checksum.", t: "The capitals in an EIP-55 address are not random: they encode a hash of the address. Any change to a letter's case breaks the checksum." },
      { b: "All lowercase skips the check.", t: "An all-lowercase (or all-uppercase) address is accepted by most wallets because it has no checksum, which is why a typo in a lowercase address can slip through." },
      { b: "A checksum is not ownership.", t: "A valid checksum only means the address was typed consistently; it does not prove the recipient is who you think. Verify first and last characters before sending." }
    ],
    blocks: [
      {
        h: "Why the wallet rejects a checksum",
        p: [
          "When you paste a mixed-case address into MetaMask, Rabby, a hardware wallet or an exchange withdrawal form, the wallet computes the EIP-55 checksum and compares it with the case pattern. If the case pattern does not match, the address is almost certainly a copy error — a missing or extra character, a transposed pair, or a letter silently lowercased by a chat app or a spreadsheet. Rejecting it is the wallet protecting you from sending to an address that does not exist or, worse, one that does.",
          "Common sources of corrupted casing: passing an address through a tool that normalises case, copying only part of a line, a font that makes 0 and O or 1 and l hard to tell apart, and truncated addresses from a chat. Copy the full address from a trusted source, not from a screenshot."
        ],
        table: {
          head: ["What you see", "Likely cause", "What to do"],
          rows: [
            ["'Bad checksum' / invalid address", "Case pattern does not match EIP-55", "Re-copy the full address from the source; check each character"],
            ["Address accepted but nothing arrives", "Typo in an all-lowercase address, or wrong chain", "Compare with the recipient's own copy and confirm the network"],
            ["ENS name does not resolve", "Wrong name, expired or wrong chain", "Check the name on the ENS app and the network"],
            ["Address from an exchange has no checksum", "Exchanges often show lowercase", "Verify it in the recipient's wallet; checksum will not help here"],
            ["Chat shortened the middle (0x1234…abcd)", "Truncated display", "Never paste a truncated address; open the full value"]
          ]
        }
      },
      {
        h: "The same address on every EVM chain",
        p: [
          "An Ethereum address is derived from a public key and works identically on Ethereum, Base, Arbitrum, Optimism, Polygon, BNB Chain and other EVM networks — the same private key controls the same 0x address everywhere. So a checksum-valid address is valid on all of them, and the checksum does not tell you which chain the recipient expects. Sending a token on the wrong network is a separate problem from a bad checksum.",
          "A checksum can be verified offline without a wallet by computing the EIP-55 casing; a small code snippet or a block explorer's address page shows the canonical checksummed form. If two sources show the same address with different casing, one of them is a typo or was normalised; compare the lowercase strings first."
        ],
        code: {
          lines: [
            "# an EIP-55 address is 0x plus 40 hex characters, mixed case:",
            "#   0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed",
            "",
            "# compare two copies by lowercasing both:",
            "a = \"0x5aAeb6053F3E94C9b9A09f33669435E7Ef1BeAed\".lower()",
            "b = \"0x5aaeb6053f3e94c9b9a09f33669435e7ef1beaed\"",
            "# if the lowercase strings differ, the address itself is wrong",
            "# if only the case differs, the checksum tells which spelling is canonical",
            "",
            "# before a large send, verify the first 4 and last 4 characters",
            "# against the recipient's own message or QR, not against a screenshot"
          ]
        }
      },
      {
        h: "When the address is valid but still wrong",
        p: [
          "A passing checksum only says the 40 hex characters are self-consistent. It cannot tell you whether the address belongs to the person you are paying, whether it is a contract or an externally owned account, or whether it is on the chain you mean. Address poisoning and lookalike addresses exploit exactly this: an attacker generates an address with the same first and last few characters as one you have used before, and your clipboard or history might serve the wrong one.",
          "Before a large transfer, check the recipient's address against an independent source (a QR code they showed you, a signed message, a prior transaction in your records), send a small test amount first, and confirm it arrived before sending the rest. A transaction to a wrong but valid address cannot be recalled."
        ],
        ul: [
          "<b>Re-copy the full address.</b> Do not repair a checksum by guessing the case.",
          "<b>Lowercase-compare two copies.</b> If they differ, one of them is the wrong address entirely.",
          "<b>Send a small test first.</b> For a new recipient, confirm the network and address with a tiny amount.",
          "<b>Do not trust a matching prefix and suffix.</b> That is the pattern address poisoning copies."
        ],
        warn: "A checksum-valid address can still be a scammer's address. The checksum only catches typos; it is not proof of identity. Verify the recipient through a second channel before sending a large amount."
      }
    ],
    faq: [
      { q: "Why does MetaMask say invalid address or bad checksum?", a: "The address's mixed-case letters do not match the EIP-55 checksum, which usually means a character was mistyped or its case was changed in copy-paste. Re-copy the full address from the original source." },
      { q: "Is an all-lowercase Ethereum address valid?", a: "Most wallets accept an all-lowercase address because it carries no checksum, and an all-uppercase one too. That means a typo in a lowercase address will not be caught by the checksum, so compare it character by character." },
      { q: "Why does the same address work on Ethereum and Base?", a: "EVM chains use the same address format and the same key derivation, so one address is valid on every EVM network. The checksum is identical everywhere; the network choice is separate." },
      { q: "Can a bad checksum cause funds to be lost?", a: "No, a wallet rejects a bad checksum before sending. The loss risk is a valid address that belongs to someone else or to the wrong network — verify the recipient and send a small test first." }
    ],
    links: [
      { h: "/qa/crypto-sent-wrong-address-recovery.html", t: "Crypto sent to the wrong address", d: "What can and cannot be recovered after a transfer goes to a valid but wrong address." },
      { h: "/qa/crypto-dusting-attack-unknown-token-wallet.html", t: "Dusting attack on a wallet", d: "How unknown tokens and tiny transfers get noticed and what to do." },
      { h: "/qa/crypto-ens-domain-resolver-not-set.html", t: "ENS domain resolver not set", d: "Why an ENS name may not resolve to the address you expect." }
    ]
  },

  /* ------------------------------------------------------------------ 34 */
  {
    slug: "crypto-eip-2612-permit-deadline-expired",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Permit",
    question: "Why does my EIP-2612 permit signature fail with 'expired deadline' or 'invalid signature'?",
    shortQ: "An EIP-2612 permit signs a spender, amount, nonce and a unix timestamp deadline against the token's EIP-712 domain (name, version, chain ID and contract address); the call reverts if the deadline has passed, the nonce is already used, the domain does not match, or the token does not implement EIP-2612 at all",
    title: "EIP-2612 Permit Expired Deadline or Invalid Signature: Fix | AutoCat",
    desc: "An EIP-2612 permit reverts when its deadline passed, its nonce was already used, the EIP-712 domain is wrong, or the token does not implement permit. USDT is one that does not.",
    keywords: "eip-2612 permit expired deadline, permit invalid signature, eip2612 nonce used, permit deadline timestamp, token permit not supported, usdt permit not supported, eip-712 permit domain",
    lede: "EIP-2612 lets a token holder approve a spender with a signature instead of an on-chain approve transaction: the holder signs a permit with spender, value, nonce and deadline, and anyone can submit it to the token contract. Because the signature is checked against the token's own domain and nonce, a permit can fail for a handful of specific reasons — and some tokens, famously USDT on Ethereum, do not implement it at all.",
    short: [
      { b: "The deadline is a unix timestamp.", t: "The permit is valid only while block.timestamp is at or before the deadline; a signature prepared with a short deadline and submitted later reverts as expired." },
      { b: "Each nonce is used once.", t: "The token's nonces(owner) value is part of the signed message and increments on use; a copied or replayed permit fails because the nonce moved on." },
      { b: "The domain must match the token.", t: "The EIP-712 domain includes the token's name, version, chain ID and verifying contract. A wallet on a different chain or a frontend using the wrong name produces an invalid signature." }
    ],
    blocks: [
      {
        h: "What the permit call checks",
        p: [
          "A typical permit call is <code>permit(owner, spender, value, deadline, v, r, s)</code>. The contract rebuilds the EIP-712 digest from the token's domain separator, the four values, the owner's current nonce and the deadline, then recovers the signer from v, r and s. It reverts if the recovered signer is not owner, if the nonce does not match, if the deadline is in the past, or if the token has no permit function.",
          "A single failed permit in a bundle (for example a route from a DEX that calls permit then transferFrom in one transaction) reverts the whole transaction. The error you see may be 'permit expired', 'invalid signature', 'ERC20Permit: expired deadline' or a generic custom error depending on the token."
        ],
        table: {
          head: ["Error", "Cause", "Fix"],
          rows: [
            ["Expired deadline", "block.timestamp passed the deadline", "Prepare a new signature with a later deadline and submit promptly"],
            ["Invalid signature / bad signer", "Wrong domain, wrong value, or wrong v/r/s encoding", "Check chain ID, token address, name and version in the domain"],
            ["Nonce mismatch", "The nonce was already used by a previous permit", "Read nonces(owner) fresh and sign again"],
            ["Function does not exist", "The token does not implement EIP-2612 (e.g. USDT)", "Use approve() and transferFrom instead"],
            ["Permit2 signature error", "That is Permit2, which uses different structure and domain", "Use the Permit2 signature flow, not token permit"]
          ]
        }
      },
      {
        h: "Checking the domain and nonce on chain",
        p: [
          "The domain is <code>{ name, version, chainId, verifyingContract }</code>. The token's name is what the contract returns from <code>name()</code>, which can differ from its ticker, and version is often '1' but is set by the contract. Chain ID must be the chain the permit will be submitted on; a signature made on a fork or testnet has the wrong chain ID for mainnet. The nonce is public: <code>nonces(owner)</code> on the token contract.",
          "If a frontend builds the typed data itself, it has to use the same values. A common bug is using a hard-coded '1' for version when the token uses '2', or using the token symbol instead of its name. Wallets show an EIP-712 signature request; check the domain shown matches the token's contract address."
        ],
        code: {
          lines: [
            "// EIP-712 domain used by an EIP-2612 permit",
            "const domain = {",
            "  name: await token.name(),          // not the ticker",
            "  version: '1',                      // read from the token if it differs",
            "  chainId: await ethers.provider.getNetwork().then(n => n.chainId),",
            "  verifyingContract: await token.getAddress()",
            "};",
            "",
            "const types = {",
            "  Permit: [",
            "    { name: 'owner', type: 'address' },",
            "    { name: 'spender', type: 'address' },",
            "    { name: 'value', type: 'uint256' },",
            "    { name: 'nonce', type: 'uint256' },",
            "    { name: 'deadline', type: 'uint256' }",
            "  ]",
            "};",
            "",
            "const nonce = await token.nonces(owner);",
            "const deadline = Math.floor(Date.now() / 1000) + 3600; // seconds, not ms",
            "// sign with the owner wallet, then submit permit(...) promptly"
          ]
        }
      },
      {
        h: "Tokens without permit and Permit2",
        p: [
          "Not every ERC-20 supports EIP-2612. USDT on Ethereum is the best-known example: its <code>approve</code> has to be called on chain (and changing a non-zero allowance requires resetting it to zero first). A frontend that tries to call permit on such a token will revert with a missing-function or fallback error. The fix is to use a standard approve transaction, or a router that supports tokens without permit.",
          "Permit2 is Uniswap's separate signature-approval contract; it has its own domain and message structure and is not EIP-2612 on the token. A Permit2 signature is submitted to the Permit2 contract, which then spends allowances the user granted to Permit2, not to the token's permit function. Mixing the two flows gives the 'invalid signature' confusion."
        ],
        ul: [
          "<b>Sign and submit promptly.</b> A deadline in seconds, not milliseconds; leave enough room for confirmation.",
          "<b>Fetch the nonce fresh.</b> A previous permit consumes it.",
          "<b>Check the EIP-712 domain.</b> Token name, version, chain ID and contract address all matter.",
          "<b>Know the token.</b> USDT does not support EIP-2612; Permit2 is a different contract."
        ],
        warn: "An off-chain permit signature authorises a spender to move your tokens; it is as powerful as an approve. Sign only for a spender and amount you intend, and check the wallet's EIP-712 screen shows the right token and spender."
      }
    ],
    faq: [
      { q: "Why does my EIP-2612 permit say expired deadline?", a: "The deadline is a unix timestamp in seconds. If the block in which the permit is submitted has a timestamp after that deadline, the token reverts. Sign with a fresh deadline and submit within it." },
      { q: "Why is my permit signature invalid?", a: "The EIP-712 domain or the signed values do not match the token. Check the token's name(), version, chain ID and contract address, and make sure the owner's nonce is current. A signature made on another chain or with a hard-coded version will not verify." },
      { q: "Does USDT support EIP-2612 permit?", a: "No. USDT on Ethereum does not implement EIP-2612, so a permit call fails. Use approve (resetting a non-zero allowance to zero before changing it) or a router that handles USDT." },
      { q: "Is Permit2 the same as EIP-2612?", a: "No. Permit2 is a separate Uniswap contract with its own EIP-712 domain and signature structure. It lets a user sign approvals to Permit2 once and reuse them; the token's own permit function is a different mechanism." }
    ],
    links: [
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Uniswap Permit2 signature error", d: "Why the Permit2 flow fails and how its domain differs from token permit." },
      { h: "/qa/crypto-eip-712-typed-data-domain-mismatch.html", t: "EIP-712 typed data domain mismatch", d: "How a wrong domain separator breaks any typed-data signature." },
      { h: "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", t: "ERC-20 transferFrom exceeds allowance", d: "What the allowance error means when a swap cannot pull your tokens." }
    ]
  },

  /* ------------------------------------------------------------------ 35 */
  {
    slug: "crypto-cosmos-staking-unbonding-21-days",
    group: "crypto",
    date: "2026-12-20",
    tag: "Cosmos · Staking",
    question: "Why can't I withdraw staked ATOM or Cosmos tokens for 21 days after unbonding?",
    shortQ: "Cosmos SDK chains like the Cosmos Hub set an unbonding period, 21 days for ATOM, during which a validator's stake is still locked and earns no rewards after you unbond; redelegating to another validator also starts a 21-day lock before those tokens can move again, so a liquid staking token is the usual way around the wait",
    title: "Cosmos Unbonding Period: Why Staked ATOM Takes 21 Days | AutoCat",
    desc: "Cosmos SDK chains lock unbonding stake for a set period, 21 days for ATOM. The tokens earn nothing during the wait, and redelegating also takes 21 days before they can move again.",
    keywords: "cosmos unbonding period, atom unbonding 21 days, why can't I withdraw staked atom, cosmos staking lock, redelegate cosmos 21 days, keplr unbonding pending, cosmos sdk unbonding time",
    lede: "Cosmos chains are built on the Cosmos SDK, whose staking module keeps a validator's stake bonded for a fixed unbonding period after you undelegate. The period is a chain parameter — 21 days on the Cosmos Hub for ATOM, different on other chains. It exists so the chain can resolve any evidence of misbehaviour (the Cosmos equivalent of slashing) before the tokens leave. While the unbonding entry is pending, the tokens are neither in your wallet nor earning rewards.",
    short: [
      { b: "The wait is a chain parameter.", t: "The Cosmos Hub's unbonding period is 21 days. During that time an unbonding delegation is locked and cannot be spent or restaked." },
      { b: "Rewards stop when you unbond.", t: "Once you initiate undelegation, the tokens stop earning staking rewards even though they are locked for the rest of the period." },
      { b: "Redelegation has its own lock.", t: "Moving a delegation to another validator starts a 21-day unbonding for the redelegated tokens; you cannot redelegate those same tokens again until it finishes." }
    ],
    blocks: [
      {
        h: "What happens after you hit unbond",
        p: [
          "In Keplr, Leap or the Cosmos Hub's own interface, undelegating records an unbonding delegation entry with a completion time 21 days out. The stake is removed from the validator's voting power over the following blocks, but the tokens stay locked in the staking module until the completion time. After that they are returned to your wallet and can be transferred, delegated or sold.",
          "If the validator was jailed or its stake was slashed, the returned amount can be less than the original delegation; the unbonding entry shows the amount that will be released. Commission and rewards already accrued are settled separately when you undelegate."
        ],
        table: {
          head: ["Action", "What happens", "When you get the tokens"],
          rows: [
            ["Delegate", "Tokens bonded to the validator", "Immediately earning after the next block"],
            ["Undelegate", "21-day unbonding entry", "After the unbonding period ends"],
            ["Redelegate to another validator", "Tokens move, new 21-day lock on those tokens", "Earning on the new validator, but cannot move for 21 days"],
            ["Delegated to a jailed validator", "No rewards; may be slashed", "Undelegate and wait out the period"],
            ["Liquid staking (e.g. stATOM)", "You hold a token instead of a delegation", "Sell or redeem the token; no unbonding wait for the token itself"]
          ]
        }
      },
      {
        h: "Reading and tracking an unbonding entry",
        p: [
          "The staking dashboard and Keplr show the unbonding entries with a countdown per entry. Each delegation has its own rings; unbonding does not pause because the validator changes status or because the token price moves. The 21 days is measured in chain time and is fixed by the chain's parameters, not by the validator you chose.",
          "When the completion time passes, the tokens appear in the wallet's available balance automatically. If they are not visible, refresh the wallet's chain data or check the address on a Cosmos explorer; the entry completes on chain and the wallet interface is only displaying it."
        ],
        code: {
          lines: [
            "# Cosmos SDK staking parameters (Cosmos Hub example):",
            "#   unbonding_time  = 21 days (504 hours)",
            "#   max_validators  = set by governance",
            "#   each chain sets its own value; check the chain's staking params",
            "",
            "# an unbonding delegation entry has:",
            "#   delegator_address, validator_address,",
            "#   creation_height, completion_time, initial_balance, balance",
            "#   -> balance is what will be returned (can be less after slashing)",
            "",
            "# redelegation entry: same 21-day timeline on the moved tokens;",
            "# while it is pending those tokens cannot be redelegated again"
          ]
        }
      },
      {
        h: "How to avoid the wait when you need liquidity",
        p: [
          "The common way around the unbonding period is a liquid staking token: protocols such as Stride issue stATOM, which represents staked ATOM and can be sold or used in DeFi immediately, while the underlying stake stays bonded. The trade-off is that stATOM can trade at a slight discount to ATOM and adds the protocol's smart-contract and validator risk.",
          "Other routes are to sell the liquid ATOM you already hold rather than unbonding, or to plan ahead and start an undelegation before you need the funds. Do not try to skip the wait by sending the delegation itself to someone else — delegated tokens cannot be transferred; only the liquid tokens in your wallet can."
        ],
        ul: [
          "<b>Start early.</b> The 21 days begin when you undelegate, and rewards stop then.",
          "<b>Redelegation is not instant.</b> The moved tokens stay locked for 21 days after the move.",
          "<b>Liquid staking trades the wait for market risk.</b> stATOM can be sold at a discount and carries protocol risk.",
          "<b>Check the chain's own unbonding time.</b> Not every Cosmos chain uses 21 days."
        ],
        warn: "A validator being jailed or slashed can reduce the amount returned from an unbonding entry. Spreading a large delegation across reputable validators lowers the impact of any single operator's failure."
      }
    ],
    faq: [
      { q: "Why does unbonding ATOM take 21 days?", a: "The Cosmos Hub's staking module has a 21-day unbonding period, set as a chain parameter. The lock gives the chain time to resolve evidence of validator misbehaviour before the stake leaves." },
      { q: "Do unbonded ATOM earn rewards during the 21 days?", a: "No. Rewards stop when you initiate undelegation. The tokens are locked in the staking module until the completion time and then return to your wallet." },
      { q: "Can I redelegate to another validator without waiting?", a: "Redelegation moves the tokens immediately to the new validator so they keep earning, but those tokens are locked for the 21-day redelegation period and cannot be moved again until it ends." },
      { q: "How can I get liquidity without waiting 21 days?", a: "Use a liquid staking token such as stATOM, which can be sold immediately, or sell ATOM you already hold in your wallet. The liquid token may trade at a small discount and carries the staking protocol's risk." }
    ],
    links: [
      { h: "/qa/crypto-cosmos-ibc-timeout-refund.html", t: "Cosmos IBC timeout refund", d: "How an IBC transfer that times out returns the tokens to the sender." },
      { h: "/qa/crypto-eth-validator-exit-queue-days.html", t: "Ethereum validator exit queue", d: "Another staking lock: how long Ethereum validators wait to exit." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What staked and locked value counts toward TVL." }
    ]
  }
];
