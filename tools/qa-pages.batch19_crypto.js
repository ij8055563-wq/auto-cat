#!/usr/bin/env node
/* =====================================================================
   Batch 19c (2026-12-20): fifteen more crypto answers — Bitcoin Taproot
   deposits, Lightning force close, Electrum servers, Sparrow multisig
   PSBTs, EIP-4844 blob fees, Arbitrum Stylus reverts, Base smart-wallet
   gas sponsorship, Morpho Blue caps, Compound v3 collateral factors,
   Yearn v3 withdrawals, Lido wstETH unwrapping, Rocket Pool rETH mint
   capacity, Frax sfrxETH redemption, Wormhole NTT and deBridge DLN.
   Together with batch19_crypto_2.js this is the thirty crypto pages
   from 370 to 400.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 21 */
  {
    slug: "crypto-bitcoin-taproot-bc1p-exchange-unsupported",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · Taproot",
    question: "Why does my exchange reject a bc1p Taproot address, and how do I send Bitcoin to it?",
    shortQ: "A bc1p address is a Taproot (SegWit version 1, bech32m) address, and an exchange that has not enabled Taproot deposits will reject it as an invalid address; use a bc1q native SegWit address or a wallet that supports sending to bc1p",
    title: "Bitcoin Taproot bc1p Address Rejected by Exchange: Why | AutoCat",
    desc: "A bc1p address is Taproot (SegWit v1, bech32m). Exchanges that do not support Taproot deposits reject it as invalid; use a bc1q SegWit address for the exchange, or a wallet that can pay bc1p.",
    keywords: "bc1p address invalid exchange, taproot address not supported, bc1p vs bc1q, bitcoin taproot deposit exchange, bech32m address, segwit v1 address, exchange reject taproot",
    lede: "Bitcoin has three address families in common use: legacy <code>1...</code>, native SegWit <code>bc1q...</code> and Taproot <code>bc1p...</code>. They are all valid Bitcoin addresses, but an exchange can only credit a deposit to an address format its own wallet software understands. When an exchange says a <code>bc1p</code> address is invalid, it usually means its deposit support stops at SegWit v1.",
    short: [
      { b: "bc1p is Taproot.", t: "The <code>bc1p</code> prefix is a SegWit version 1 address encoded with bech32m (BIP-350), the format introduced with the Taproot upgrade (BIP-341)." },
      { b: "Not every exchange supports it.", t: "An exchange that has not enabled Taproot deposits validates the address against older formats and rejects bc1p as invalid; its withdrawal page may still send to one." },
      { b: "Use bc1q for the exchange.", t: "A native SegWit bc1q address is accepted by essentially every exchange; give the exchange that address, or use a Taproot-capable wallet to send to a bc1p cold wallet yourself." }
    ],
    blocks: [
      {
        h: "The three address types at a glance",
        table: {
          head: ["Prefix", "Format", "Script type", "Where it works"],
          rows: [
            ["1...", "Base58Check", "P2PKH (legacy)", "Every wallet and exchange, but highest fees"],
            ["3...", "Base58Check", "P2SH (often wrapped SegWit)", "Most wallets and exchanges"],
            ["bc1q...", "Bech32 (BIP-173)", "P2WPKH / P2WSH (SegWit v0)", "Almost every current wallet and exchange; low fees"],
            ["bc1p...", "Bech32m (BIP-350)", "P2TR (Taproot, SegWit v1)", "Taproot-aware wallets; some exchanges do not accept deposits"]
          ]
        },
        code: {
          lines: [
            "# a Taproot address has a 32-byte witness program (bc1p + 62 chars)",
            "bc1p5cyxnuxmeuwuvkwfem96lqzszd02n6xdcjrs20cac6yqjjwudpxqkedrcr",
            "",
            "# an address's bech32m checksum can be checked with any Bitcoin tool;",
            "# phantomp: a typo is caught by the checksum, but a valid bc1p is still",
            "# only spendable to a Taproot-aware recipient",
            "",
            "# in a wallet, choose the receive address type:",
            "#   Native SegWit (bc1q...)   <- give this one to exchanges",
            "#   Taproot (bc1p...)         <- keep for wallets that support sending to it",
            "",
            "# an exchange that rejects bc1p says: 'Invalid address' / 'Invalid format'",
            "# it is not a network error; the format is simply not enabled for deposits"
          ]
        }
      },
      {
        h: "Why the exchange rejects it while the address is valid",
        p: [
          "Every exchange runs a deposit-address validator. If it predates Taproot or has Taproot deposits disabled, the validator only accepts Base58 (<code>1</code>, <code>3</code>) and bech32 (<code>bc1q</code>) and rejects the bech32m <code>bc1p</code> string. The message is usually 'invalid address' or 'address format not supported', even though the checksum is correct and the address is a perfectly valid Bitcoin destination.",
          "The reverse is usually not true: many exchanges can send withdrawals to a bc1p address even when they cannot receive from one. If you want Taproot most for receiving into your own wallet, the exchange is the bottleneck — withdraw to a bc1q address you control and consolidate inside your own wallet if you want to move to a Taproot output."
        ]
      },
      {
        h: "How to deposit to a Taproot wallet anyway",
        p: [
          "If your goal is to hold in a Taproot address, keep the Taproot address for transfers between wallets you control and give exchanges a SegWit <code>bc1q</code> address in the same wallet. Most Taproot-capable wallets derive both a bc1q and a bc1p receive address from the same seed, so the funds land in the same wallet and you can do a self-transfer to the Taproot address later.",
          "Send a small test amount first. If an exchange has already sent an amount to a bc1p address it does not support, the coins are not lost on Bitcoin; the transaction is valid. The problem is accounting at the exchange — open a support ticket with the txid and the address so it can credit the deposit manually."
        ],
        ul: [
          "<b>Never send to an exchange's bc1p if its deposit page does not show it.</b> The page lists the networks the exchange credits.",
          "<b>Use a wallet that shows both formats.</b> The same seed can hold SegWit v0 and Taproot addresses.",
          "<b>Test first.</b> A small transfer confirms both the format and the exchange's crediting before a larger one."
        ]
      }
    ],
    faq: [
      { q: "Why is my bc1p address rejected as invalid?", a: "bc1p is a Taproot (bech32m, SegWit v1) address. An exchange that has not enabled Taproot deposits only accepts older formats, so its validator rejects the address even though it is a valid Bitcoin address." },
      { q: "What is the difference between bc1q and bc1p?", a: "bc1q is SegWit v0 encoded with bech32, supported almost everywhere. bc1p is SegWit v1 (Taproot) encoded with bech32m, supported by Taproot-aware wallets and a growing but smaller set of exchanges." },
      { q: "Can I convert a bc1p address to a bc1q address?", a: "No. They are different script types with different outputs. But a wallet whose seed supports Taproot usually derives both formats, so you can give an exchange a bc1q address from the same wallet and self-transfer to the bc1p address later." },
      { q: "If I already sent Bitcoin from an exchange to a bc1p address, did I lose it?", a: "The transaction is valid on Bitcoin and the funds reach the bc1p address. If the exchange did not credit the deposit because it does not support Taproot, contact its support with the txid and destination address to have it credited manually." }
    ],
    links: [
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "What to do when a Bitcoin transfer is not confirming, whether the address is Taproot or not." },
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to bump the fee on a stuck transaction once it is on the network." },
      { h: "/qa/crypto-exodus-wallet-high-btc-fee.html", t: "Exodus wallet high BTC fee", d: "Why a wallet quotes a higher fee and how fee rate and address type interact." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "crypto-lightning-network-channel-force-close",
    group: "crypto",
    date: "2026-12-20",
    tag: "Lightning · Channels",
    question: "What happens when a Lightning channel force closes, and when will my funds be available?",
    shortQ: "A force close broadcasts your last commitment transaction instead of asking the peer to cooperate; your balance is held by a CSV timelock before it can be swept, pending HTLCs must settle or time out, and a watchtower is needed if you are offline",
    title: "Lightning Channel Force Close: Timelock and Funds | AutoCat",
    desc: "A Lightning force close broadcasts a commitment transaction and waits: the to_self_delay timelock plus any pending HTLCs decide when your balance is swept back. A cooperative close avoids the wait.",
    keywords: "lightning network force close, lightning channel force close time, lightning close channel pending, to_self_delay csv, lightning htlc timeout, lightning watchtower, lnd force close, cln close channel",
    lede: "A Lightning channel is a shared on-chain output that two peers update off-chain. A cooperative close spends it with both signatures and pays you immediately; a force close spends it with one signature using the last commitment transaction you both signed. The second path is always available — it is the safety net — but it is deliberately slow for the party who broadcasts it.",
    short: [
      { b: "Force close is a unilateral exit.", t: "You broadcast your latest commitment transaction. The channel is closed, but the output paying you is encumbered by a relative timelock (CSV) that the channel negotiated when it opened." },
      { b: "The timelock is the wait.", t: "Your own balance cannot be swept until <code>to_self_delay</code> blocks pass (commonly 144 blocks, about a day, set by the peer's channel policy). The other side can sweep its own output right away." },
      { b: "Pending HTLCs add another wait.", t: "Any payment still in flight inside the channel must resolve — the preimage revealed or the HTLC timed out — before the channel is fully settled." }
    ],
    blocks: [
      {
        h: "What a force close transaction contains",
        p: [
          "A commitment transaction has two outputs: one to each peer. The broadcaster's output is a <code>to_local</code> output with an OP_CHECKSEQUENCEVERIFY (CSV) delay equal to the channel's <code>to_self_delay</code>, which stops the broadcaster from immediately spending it. The peer's output is a <code>to_remote</code> output, often directly spendable by the peer. HTLCs in flight appear as additional outputs with their own preimage or timeout paths.",
          "After the force close confirms, the broadcaster's wallet has to wait for the CSV delay and then sweep the <code>to_local</code> output, and the peer sweeps its own. If you were offline when the channel timed out, a watchtower can broadcast the latest state and the penalty transaction for you if the other side tries to cheat."
        ],
        code: {
          lines: [
            "# LND: close a channel cooperatively vs force",
            "lncli closechannel --funding_txid <txid> --output_index <n>            # cooperative",
            "lncli closechannel --funding_txid <txid> --output_index <n> --force    # force close",
            "",
            "# CLN",
            "lightning-cli close <peer_id>             # cooperative",
            "lightning-cli close <peer_id> 1           # unilateral / force",
            "",
            "# what to watch after a force close:",
            "#  - closing tx confirms",
            "#  - CSV delay: to_self_delay blocks (144 = ~1 day at 10 min blocks)",
            "#  - pending HTLC outputs resolve (preimage or timeout)",
            "#  - your node sweeps the to_local output back to the on-chain wallet",
            "# check: lncli pendingchannels / lightning-cli listfunds"
          ]
        }
      },
      {
        h: "Timelines and what each party gets",
        table: {
          head: ["Path", "Who broadcasts", "Your funds available", "Notes"],
          rows: [
            ["Cooperative close", "Both peers sign", "Immediately after the closing tx confirms", "No CSV wait; fees split or paid by one side"],
            ["Force close (you broadcast)", "You", "After to_self_delay blocks + sweep tx", "You pay the closing fee; the delay protects against cheating"],
            ["Force close (peer broadcasts)", "Peer", "Your to_remote output is spendable right away", "The peer waits its own delay"],
            ["HTLC in flight at close", "Either", "After HTLC resolution (preimage or CSV timeout)", "Onion failure or success determines the path"],
            ["Offline when peer cheats", "Watchtower", "Watchtower penalty tx recovers the channel", "Without a watchtower you can lose the balance"]
          ]
        }
      },
      {
        h: "Why a force close was used, and how to avoid it",
        p: [
          "Nodes force close when the peer is offline, when the channel policy is too restrictive, when HTLCs are stuck, when the fee market spikes and the node thinks it must exit, or when software is out of sync. On Lightning the safer moment to close is usually cooperative: the peer is online, both sides agree on the closing fee, and funds are available after one confirmation.",
          "If you run a node, enable a watchtower (LND's <code>wtclient</code>, or an external watchtower service) and keep your on-chain wallet funded so the sweep transaction can pay its fee. When a force close is pending, do not delete the channel database or reinstall the node before the sweep completes — the commitment transaction's keys are in the channel state and are what lets you recover the delayed output."
        ],
        ul: [
          "<b>Wait for the CSV and the sweep.</b> 'Pending' after a force close is normal; it is not lost.",
          "<b>Fund the on-chain wallet</b> so the node can pay the sweep transaction fee.",
          "<b>Use a watchtower</b> if the node is not online 24/7; a penalty transaction must land within the delay."
        ]
      }
    ],
    faq: [
      { q: "How long does a Lightning force close take?", a: "At least the channel's to_self_delay in blocks (commonly 144 blocks, about a day) before your own output can be swept, plus any pending HTLC resolution and the sweep transaction's confirmation. A cooperative close has no such delay." },
      { q: "Why is my Lightning channel balance pending after a force close?", a: "The commitment transaction that pays you includes a CSV timelock on your output, and in-flight HTLCs may still need to settle. Once the delay and HTLCs clear, your node sweeps the balance to its on-chain wallet." },
      { q: "What does to_self_delay mean?", a: "It is the number of blocks a force-closing peer must wait before spending its own output in the commitment transaction. It gives the other peer time to publish a penalty transaction if the broadcaster used an old state." },
      { q: "Do I need a watchtower for Lightning?", a: "If your node is not online continuously, yes. A watchtower monitors the chain and can broadcast a penalty transaction if your peer tries to close with a revoked state while you are offline." }
    ],
    links: [
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to replace a stuck on-chain transaction that is holding up a channel close or sweep." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "Fee and mempool reasons a closing or sweep transaction is not confirming." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How Lightning's off-chain channel model compares with on-chain bridging." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "crypto-electrum-wallet-server-not-connected",
    group: "crypto",
    date: "2026-12-20",
    tag: "Electrum · Server",
    question: "Why does Electrum say it is not connected to a server, and how do I fix it?",
    shortQ: "Electrum is a thin wallet that reads the chain from an Electrum server; 'not connected' means its configured server is down, blocked by the network or Tor, or the wallet is in offline mode, so pick a reachable server or run your own",
    title: "Electrum Not Connected to Server: Fix and Server List | AutoCat",
    desc: "Electrum needs an Electrum server for balances and broadcasts. A red status means the server is unreachable, the port is filtered, offline mode is on, or the Tor proxy is misconfigured.",
    keywords: "electrum not connected, electrum server not connected, electrum network status red, electrum server list, electrum tor proxy, electrum offline mode, electrum cannot connect to server, electrum status",
    lede: "Electrum is a lightweight Bitcoin wallet: it holds your keys locally but reads balances, history and the mempool from an Electrum server (or a personal server). The status dot in the bottom-right corner is just whether that server connection is alive. When it is red, the keys are fine and the funds are on chain — the wallet simply has no view of them until it reaches a server.",
    short: [
      { b: "Electrum needs a server.", t: "The wallet asks one server for the addresses and history it watches. If that server is down or unreachable from your computer, Electrum shows 'not connected' and stale balances." },
      { b: "Try the server list.", t: "Open Tools → Network → Server and pick a different server, or let Electrum auto-connect; a single dead server is the most common cause." },
      { b: "Check offline mode and the proxy.", t: "If 'Offline' appears in the status bar, the wallet is in offline mode; if Tor is enabled without a working Tor proxy, every connection fails." }
    ],
    blocks: [
      {
        h: "What the status dot is telling you",
        p: [
          "Electrum's status indicator has three states: green (connected and the server's height matches), blue (connected but synchronizing blocks), and red (not connected). Red means the TCP or SSL connection to the configured server did not open. The wallet may still show the last cached balance, which can be out of date and misleading.",
          "A custom server that used to work can disappear without notice — public Electrum servers come and go. Switching to 'Auto connect' lets Electrum pick from its built-in list; Tools → Network → Server also lets you test a server's latency before saving it. For privacy-focused users the same screen has the option to run a personal Electrum server (Electrs, Fulcrum or ElectrumX)."
        ],
        code: {
          lines: [
            "Electrum → Tools → Network → Server",
            "  [x] Auto connect        (or pick a server from the list)",
            "  Server: e.g. electrum.blockstream.info  Port: 50002 (SSL) / 50001 (TCP)",
            "  [ ] Use Tor proxy at 127.0.0.1:9050   (leave off unless Tor is running)",
            "  [ ] Offline mode                       (must be unchecked)",
            "",
            "# test from a terminal",
            "openssl s_client -connect electrum.blockstream.info:50002 -servername electrum.blockstream.info",
            "",
            "# or run your own server (Electrs / Fulcrum) and point Electrum at",
            "localhost:50001 / localhost:50002 — then no third party sees your addresses"
          ]
        }
      },
      {
        h: "Why the connection fails",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["Red dot, 'not connected'", "Chosen server is down or moved", "Switch to Auto connect or another server from the list"],
            ["Works without Tor only", "Tor proxy not running or port wrong", "Start Tor or uncheck the Tor proxy in Network settings"],
            ["Connects then drops repeatedly", "Unstable network or server overloaded", "Pick a nearby server with lower latency"],
            ["'Offline' in the status bar", "Offline mode was enabled", "Tools → Network → uncheck Offline mode"],
            ["All servers fail on a corporate/campus network", "Outbound ports 50001/50002 blocked", "Use SSL over 443 if offered, or a VPN/Tor"],
            ["Height stays at 0% / never syncs", "Server is reachable but behind or pruning mismatch", "Choose another server; a full node-backed server works best"]
          ]
        }
      },
      {
        h: "Wallet safety while disconnected",
        p: [
          "While Electrum is disconnected you should not trust the balance it shows and should not sign a transaction you have not verified recently, because the wallet may not know about an incoming or outgoing transaction. Your seeds and keys are safe offline; a red dot is not a sign that funds were moved.",
          "If you are restoring a seed phrase and Electrum appears empty, wait until the status is green and the blockchain height reaches the current tip — a restored wallet has to scan the address gap before it shows history. For large holdings, running your own Electrum server or connecting to your own node removes the dependency on public servers and the privacy leak of telling a third party your addresses."
        ],
        ul: [
          "<b>Never enter a seed phrase on a site that claims to fix Electrum.</b> The wallet's own network settings are the fix.",
          "<b>Verify the server certificate.</b> On SSL connections Electrum checks the certificate; do not disable verification to make a red dot go away.",
          "<b>Keep a backup</b> of the wallet file or seed before changing servers or reinstalling."
        ]
      }
    ],
    faq: [
      { q: "Why can't Electrum connect to a server?", a: "The configured Electrum server is unreachable — it may be down, your network may block the port, Tor may be misconfigured, or offline mode is enabled. Try Auto connect or another server in Tools → Network → Server." },
      { q: "Is my Bitcoin safe if Electrum says not connected?", a: "Yes. Electrum is a self-custody wallet; the keys and the coins are on chain. The red dot only means the wallet cannot read the chain from its server right now, so the displayed balance may be stale." },
      { q: "How do I use Electrum with my own node?", a: "Run an Electrum server such as Electrs or Fulcrum against your Bitcoin node and set Tools → Network → Server to localhost:50001 or 50002. That removes the third-party server and keeps your addresses private." },
      { q: "Why does Electrum stay at 0% after restoring a wallet?", a: "A restored wallet scans the address gap for history before it can show balances. Wait for a green status and a fully synced height; a slow or stuck scan can also mean the chosen server is behind." }
    ],
    links: [
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "What to check on chain when a transaction is not confirming while the wallet reconnects." },
      { h: "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html", t: "Taproot bc1p address rejected", d: "Another wallet-side issue that looks like a network problem but is an address format mismatch." },
      { h: "/cheatsheets/openssl-x509-cheatsheet.html", t: "OpenSSL x509 cheat sheet", d: "Check a server's TLS certificate from the command line when a connection fails." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "crypto-sparrow-wallet-psbt-multisig-error",
    group: "crypto",
    date: "2026-12-20",
    tag: "Sparrow · Multisig PSBT",
    question: "Why does Sparrow Wallet reject my multisig PSBT, or say it is missing a signature?",
    shortQ: "A multisig PSBT has to be built from the same descriptor, with the same xpubs and derivation paths, as the wallet that holds it; Sparrow rejects a PSBT when its key fingerprints, script type or signature count do not match the wallet's policy",
    title: "Sparrow Wallet PSBT Multisig Error and Missing Signatures | AutoCat",
    desc: "A Sparrow multisig PSBT must match the wallet's descriptor: the same cosigner xpubs, script type, derivation paths and threshold. A wrong fingerprint or m-of-n mismatch explains most errors.",
    keywords: "sparrow wallet psbt error, sparrow multisig psbt, sparrow missing signature, psbt not valid, sparrow wallet multisig, hardware wallet psbt cosigner, psbt combine sparrow, multisig xpub fingerprint",
    lede: "Sparrow is a desktop Bitcoin wallet built around PSBTs (Partially Signed Bitcoin Transactions) and descriptors. With multisig, no single device can sign alone; one wallet creates the PSBT, each cosigner signs it, and Sparrow combines and broadcasts the result. Every step has to agree on the same script and the same cosigners, or Sparrow refuses the file.",
    short: [
      { b: "The descriptor is the contract.", t: "A multisig wallet in Sparrow is defined by a descriptor listing each cosigner's xpub, key fingerprint and derivation path plus the threshold; a PSBT is only valid for the descriptor that produced it." },
      { b: "One PSBT per cosigner.", t: "Each cosigner signs the same PSBT on their own device and returns it; Sparrow combines the files until it holds the required number of signatures for the m-of-n policy." },
      { b: "Mismatch means rejection.", t: "A PSBT built from a different xpub order, a legacy vs native-SegWit script type or a different derivation path will not match the wallet's descriptor and fails verification or shows 'missing signature'." }
    ],
    blocks: [
      {
        h: "How a multisig PSBT moves between cosigners",
        p: [
          "Sparrow creates a PSBT for a spend from the multisig wallet. The PSBT contains the inputs (previous transactions), the outputs and, for each input, the witness script or redeem script and whatever signatures have been added. You save the PSBT and pass it to a cosigner (often via a file or a QR), who signs it with their hardware or software key and returns it. Sparrow's 'Open Transaction → Combine' merges the returned files; once enough signatures are present it can finalize and broadcast.",
          "Because the PSBT is bound to the wallet's descriptor, signing it in a wallet with a different script type (for example a wrapped-SegWit cosigner in a native-SegWit multisig) or with the wrong derivation path produces a signature that the multisig script cannot use. That is the usual root cause of 'PSBT is missing signatures' even after every cosigner has signed."
        ],
        code: {
          lines: [
            "// a native-SegWit 2-of-3 multisig descriptor (wsh-sortedmulti):",
            "wsh(sortedmulti(2,",
            "  [a1b2c3d4/48h/0h/0h/2h]xpub6...A/0/*,",
            "  [e5f60718/48h/0h/0h/2h]xpub6...B/0/*,",
            "  [9a8b7c6d/48h/0h/0h/2h]xpub6...C/0/*))",
            "",
            "// each field matters:",
            "//   [fingerprint/derivation]  key origin — must match the cosigner device",
            "//   xpub                      the cosigner's public key at that path",
            "//   sortedmulti(2, ...)       threshold 2 of 3, keys sorted by xpub",
            "//   wsh(...)                  native SegWit script (vs sh(wsh(...)))",
            "",
            "// Sparrow: Create Transaction -> Save PSBT",
            "//   -> each cosigner signs the same PSBT on their device",
            "//   -> Open Transaction -> Combine the returned PSBT files",
            "//   -> Finalize -> Broadcast"
          ]
        }
      },
      {
        h: "Errors and what they point to",
        table: {
          head: ["Sparrow message", "Likely cause", "Fix"],
          rows: [
            ["PSBT is not valid / cannot parse", "File was edited or is a transaction, not a PSBT", "Export the PSBT again from Sparrow; do not paste text by hand"],
            ["Missing signature after all signed", "Cosigner signed with wrong path or script type", "Check the key origin and script type in the cosigner's device"],
            ["Signing failed on device", "Device's wallet policy does not match the PSBT's descriptor", "Register the multisig wallet policy on the device with the same descriptor"],
            ["Multisig wallet not recognized", "Cosigner xpub order or threshold differs from the original wallet", "Re-import the exact descriptor; keep the cosigner order identical"],
            ["Combine says duplicate signature", "The same cosigner's PSBT was opened twice", "Combine one PSBT from each different cosigner"],
            ["Finalize fails", "Fewer signatures than the threshold, or a legacy vs nested script mismatch", "Count signatures against the m-of-n and check the script type"]
          ]
        }
      },
      {
        h: "Making the multisig setup reproducible",
        p: [
          "Save the wallet descriptor (Sparrow's Settings → Export) and keep a copy with the backups. Every cosigner device should have the same wallet policy registered using that descriptor; a hardware wallet that only knows single-signature keys will produce an unusable signature for a multisig input. When adding a cosigner or changing the threshold, you are creating a new wallet — the old deposits remain under the old descriptor.",
          "For small test spends, do one transaction with a small amount before moving serious funds. It proves the full round trip: create the PSBT, sign on each device, combine, finalize and broadcast. Keep the signed PSBT files until the transaction confirms; a dropped or stuck multisig transaction is difficult to replace without all cosigners."
        ],
        ul: [
          "<b>Same descriptor everywhere.</b> Do not re-type xpubs; import the descriptor or QR from the original wallet.",
          "<b>Do not change the script type mid-way.</b> Native SegWit versus nested SegWit is a different address format and a different wallet.",
          "<b>Keep the cosigner order.</b> A sortedmulti descriptor orders keys by xpub, but a non-sorted multisig depends on the exact order."
        ]
      }
    ],
    faq: [
      { q: "Why does Sparrow say my multisig PSBT is missing a signature?", a: "One of the cosigners signed with a key or derivation path that does not match the multisig descriptor, or fewer than the required number of different cosigners signed. Verify the key origin, script type and signature count against the wallet policy." },
      { q: "Can Sparrow sign a multisig PSBT with a hardware wallet?", a: "Yes, but the hardware wallet has to know the same multisig wallet policy (descriptor). If it only knows a single-sig key or a different multisig policy, it refuses or returns a signature that the script cannot use." },
      { q: "What is the difference between sortedmulti and multi in a Sparrow descriptor?", a: "sortedmulti sorts the cosigner keys by their xpub and builds the script from that order, so any cosigner can reconstruct it. multi keeps the order you list, so every wallet must list the keys in exactly the same order." },
      { q: "Can I recover a multisig wallet in another piece of software?", a: "Yes, if you have the full descriptor (all xpubs with their derivation paths and the threshold) or all the seed phrases and know the exact derivation paths and script type. Without the descriptor the funds are very hard to recover." }
    ],
    links: [
      { h: "/qa/crypto-safe-multisig-threshold-not-met.html", t: "Safe multisig threshold not met", d: "The EVM multisig version of the same not-enough-signatures problem." },
      { h: "/glossary/blind-signing.html", t: "Blind signing, defined", d: "What a hardware wallet shows you about a multisig PSBT before it signs." },
      { h: "/guides/verify-a-checksum-before-you-run-a-file.html", t: "Verify a checksum", d: "Check the wallet software's download before trusting it with a multisig key." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "crypto-ethereum-blob-fee-eip-4844-spike",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · EIP-4844",
    question: "Why is my L2 transaction failing with 'max fee per blob gas too low' during a blob fee spike?",
    shortQ: "EIP-4844 gives rollups a separate blob gas market whose base fee moves independently of normal gas; when L2s are busy the blob base fee can spike, and a type-3 transaction whose maxFeePerBlobGas is below it is rejected",
    title: "Ethereum Blob Fee (EIP-4844) Spike: Why L2 Tx Fails | AutoCat",
    desc: "EIP-4844 created a separate blob gas market for rollups. Blob base fee can spike when many L2s post batches, so a transaction whose max fee per blob gas is too low is rejected or waits.",
    keywords: "eip-4844 blob fee, max fee per blob gas too low, blob base fee spike, type 3 transaction, ethereum blob gas, l2 posting cost, blobs fee market, eip-4844 transaction failed",
    lede: "Ethereum's Dencun upgrade added blobs — large data packets attached to a block for a short time — and with them a second fee market. Rollups post their batches as blobs, paying a <b>blob base fee</b> that rises and falls with blob demand, separately from the execution gas everyone else pays. A spike in that market does not show up in your wallet's normal gas estimate.",
    short: [
      { b: "Blobs have their own fee.", t: "A type-3 transaction pays execution gas plus blob gas: <code>blob gas used × blob base fee</code>. The blob base fee is set by protocol from the excess blob gas in recent blocks and changes on its own." },
      { b: "The spike is demand for data.", t: "When many rollups post batches at once, blocks fill their blob target and the blob base fee climbs exponentially, then decays back down over a few blocks once demand eases." },
      { b: "Your cap must cover it.", t: "A transaction sets <code>maxFeePerBlobGas</code> as a ceiling. If the next block's blob base fee is above that ceiling, the transaction is rejected with 'max fee per blob gas too low' and has to be re-sent with a higher cap." }
    ],
    blocks: [
      {
        h: "The two fee markets of a type-3 transaction",
        table: {
          head: ["Fee", "Paid for", "Set by", "Who cares"],
          rows: [
            ["Execution gas (gasUsed × base fee + priority)", "Compute and calldata in the block", "EIP-1559 base fee + tip", "Every Ethereum transaction"],
            ["Blob gas (blob gas used × blob base fee)", "Posting blob data for ~18 days", "EIP-4844 excess blob gas (target and max per block)", "Type-3 transactions, mostly rollup batches"],
            ["Blob gas used", "Each blob = 131,072 gas; a type-3 tx can carry up to the block's max blobs", "Protocol", "Rollups choosing how many blobs to post"],
            ["Blob fee cap", "The maximum blob base fee you accept", "You set maxFeePerBlobGas", "Wallets and RPC builders"]
          ]
        },
        code: {
          lines: [
            "// a type-3 transaction carries both fee caps",
            "const tx = {",
            "  type: 3,",
            "  to: batchInbox,",
            "  data: blobData,",
            "  maxFeePerGas: ...,",
            "  maxPriorityFeePerGas: ...,",
            "  maxFeePerBlobGas: ethers.parseUnits('0.0001', 'gwei'), // cap",
            "  blobs: [{ data: blob }],",
            "  kzgCommitments: [...],",
            "  kzgProofs: [...],",
            "};",
            "",
            "// the network charges: blobGasUsed * blobBaseFee",
            "// if blobBaseFee(next block) > maxFeePerBlobGas, the tx is rejected:",
            "//   'max fee per blob gas too low' / 'blob base fee too high'",
            "",
            "// inspect the blob market: blobscan.com or an Ethereum explorer's Blob tab",
            "// eth_blobBaseFee RPC (or the latest block's excessBlobGas)"
          ]
        }
      },
      {
        h: "Why the fee spikes and how long it lasts",
        p: [
          "EIP-4844 sets a target number of blobs per block and a maximum. If a block uses more than the target, the excess blob gas rises and the blob base fee goes up in the next block; below the target it falls. Because the adjustment is exponential in the excess, a busy few minutes — several big rollups posting at the same time, an inscription-style blob spam wave, or a burst of new L2 batches — can multiply the blob fee quickly.",
          "The spike is usually short-lived: with demand back under the target the error decays over blocks. Rollups respond by posting fewer blobs, waiting for a cheaper block, or using calldata instead of blobs for a batch. A user transaction on an L2 is not paying the blob fee directly — the rollup sequencer is — but a completely full blob market can delay how fast the rollup posts its next batch and therefore how quickly an L2 withdrawal or a cross-chain message settles."
        ]
      },
      {
        h: "What to do if your type-3 transaction fails",
        ul: [
          "<b>Re-estimate the blob fee cap.</b> Use the node's <code>eth_blobBaseFee</code> or the latest block's excess blob gas to set <code>maxFeePerBlobGas</code> above the current fee, then re-sign.",
          "<b>Wait for the decay.</b> If the spike is an isolated burst, a few quiet blocks bring the base fee back down.",
          "<b>Post fewer blobs.</b> A rollup or builder can split a batch across blocks or drop to calldata when blob fees are high.",
          "<b>Do not just raise normal gas.</b> Increasing <code>maxFeePerGas</code> does nothing for a transaction rejected on <code>maxFeePerBlobGas</code>."
        ]
      }
    ],
    faq: [
      { q: "What is maxFeePerBlobGas?", a: "The maximum blob base fee a type-3 EIP-4844 transaction is willing to pay. If the network's blob base fee for the block is above that cap, the transaction cannot be included and is rejected." },
      { q: "Why did the Ethereum blob fee spike?", a: "Blob base fee rises when blocks use more than their target number of blobs. A burst of rollup batches or blob-heavy activity pushes the excess blob gas up and multiplies the fee for a few blocks until demand drops." },
      { q: "Does a normal Ethereum transaction pay blob fees?", a: "No. Only type-3 transactions that carry blobs pay blob gas. A normal transfer or contract call pays execution gas, which has its own EIP-1559 base fee and is not affected by the blob base fee except through general block space." },
      { q: "How do I fix a 'max fee per blob gas too low' error?", a: "Re-quote the blob base fee from the latest block or eth_blobBaseFee and rebuild the type-3 transaction with a higher maxFeePerBlobGas. Raising the execution gas fee alone does not fix it." }
    ],
    links: [
      { h: "/qa/crypto-eip-1559-max-fee-below-base-fee.html", t: "EIP-1559 max fee below base fee", d: "The execution-gas version of a fee cap that is below the network's current base fee." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "Why cheap blob space matters for the cost of using rollups." },
      { h: "/qa/crypto-arbitrum-stylus-contract-revert.html", t: "Arbitrum Stylus contract revert", d: "Another L2-side error that happens after the rollup has posted its batch." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "crypto-arbitrum-stylus-contract-revert",
    group: "crypto",
    date: "2026-12-20",
    tag: "Arbitrum · Stylus",
    question: "Why does my Arbitrum Stylus (Rust/WASM) contract revert even though simulation passes?",
    shortQ: "A Stylus contract runs compiled WASM on Arbitrum's Stylus VM, so a revert is a panic, an out-of-ink condition, an unactivated program or an ABI mismatch rather than the EVM opcode error a Solidity tool expects",
    title: "Arbitrum Stylus Contract Revert: Causes and Debugging | AutoCat",
    desc: "Stylus contracts run Rust/C++ WASM on Arbitrum's VM. Reverts come from a Rust panic, ink or gas exhaustion, an unactivated program or an ABI mismatch; the Stylus trace says more.",
    keywords: "arbitrum stylus revert, stylus contract failed, stylus vmerror, arbitrum stylus panic, stylus program not activated, stylus ink out, cargo stylus trace, stylus wasm revert",
    lede: "Arbitrum Stylus lets a contract be written in Rust or C++ and compiled to WASM, then run on Arbitrum One or Nova beside ordinary Solidity contracts. The call looks like any EVM contract from the outside, but the failure modes inside are the VM's: a Rust <code>panic!</code>, running out of ink, a program that was never activated, or calldata that does not match the ABI the WASM expects.",
    short: [
      { b: "A revert is a panic or a VM error.", t: "In Rust, <code>unwrap()</code>, <code>expect()</code>, arithmetic overflow in debug builds and explicit <code>revert</code> become a panic that the Stylus VM turns into a revert with limited data." },
      { b: "Ink is the gas of the VM.", t: "Stylus meters computation in ink, bought from the gas the caller supplied. Heavy loops, big allocations or an underestimated gas limit fail as an out-of-ink revert rather than a clean out-of-gas." },
      { b: "The program must be activated.", t: "A newly deployed Stylus program has to be activated (and its WASM compiled to native code) on the chain; calling it before activation or on a chain where it is not active fails." }
    ],
    blocks: [
      {
        h: "What an error from a Stylus call looks like",
        p: [
          "From Solidity's point of view the call reverts like any other contract, and a generic wallet shows 'execution reverted'. The Stylus VM records a richer reason in the transaction trace: a Rust panic message, an <code>OutOfInk</code>-style error, <code>ProgramNotActivated</code>, or an invalid function selector. Tools built for EVM debugging decode Solidity revert reasons from opcodes; for a Stylus frame you need the Stylus trace (the <code>cargo stylus</code> tooling or an explorer that understands Stylus).",
          "A call made by a Solidity contract into a Stylus contract crosses the EVM/WASM boundary. A revert in the Stylus frame bubbles back as a revert of the whole call, and the EVM caller sees its own error only if it catches the result. The failure is still in the WASM; the Solidity caller is just the messenger."
        ],
        code: {
          lines: [
            "// Rust Stylus contract: the common panic sources",
            "#[entrypoint]",
            "pub fn my_entrypoint(input: Vec<u8>) -> Result<Vec<u8>, Vec<u8>> {",
            "    let amount = U256::from_be_slice(&input[..32]);",
            "    // unwrap() on a None or Err becomes a panic -> revert",
            "    let value = storage::get::<U256>(&slot).unwrap_or_default();",
            "    // checked math in release; overflow panics in debug",
            "    let next = value.checked_add(amount).expect(\"overflow\");",
            "    storage::set(&slot, &next);",
            "    Ok(next.to_be_bytes::<32>().to_vec())",
            "}",
            "",
            "// debugging: cargo stylus trace --replay <txhash>  (or Stylus explorer)",
            "// activation: cargo stylus activate --contract <address> --rpc <url>"
          ]
        }
      },
      {
        h: "Common Stylus revert causes",
        table: {
          head: ["Cause", "What happens", "Fix"],
          rows: [
            ["Rust panic (unwrap / index)", "VM catches panic and reverts with little or no data", "Return Result<_, Vec<u8>> and map errors instead of unwrapping"],
            ["Out of ink", "Heavy loop or allocation exhausts ink before gas runs out", "Raise gas limit, reduce iterations or storage reads, benchmark with cargo stylus"],
            ["Program not activated", "The WASM program is deployed but not activated on the chain", "Activate the program (cargo stylus activate) and wait for it to be confirmed"],
            ["ABI / selector mismatch", "Calldata is decoded with the wrong layout or function selector", "Match the interface used by the EVM caller; use the Stylus ABI generator"],
            ["Cross-contract call failure", "A nested call reverts and is not caught", "Check with try/catch on the Solidity side and trace the inner frame"],
            ["Deployed to wrong chain", "Program exists on Arbitrum One but the call goes to a different chain", "Verify the contract address on the chain you are calling"]
          ]
        }
      },
      {
        h: "Writing a Stylus contract that fails cleanly",
        p: [
          "Keep the entrypoint returning <code>Result&lt;Vec&lt;u8&gt;, Vec&lt;u8&gt;&gt;</code> and put the error text in the <code>Err</code> bytes; the Stylus VM includes those bytes as revert data, so a decode on the caller side shows the reason. Avoid panics on user input: checked arithmetic, explicit bounds checks and <code>unwrap_or_default</code> instead of <code>unwrap()</code>. Underestimating ink is the other classic: the VM's gas model prices WASM operations differently from EVM opcodes, so a gas estimate taken from an EVM contract of similar size can be far too low.",
          "Activation is easy to forget because deployment and activation are separate steps. The program is uploaded as WASM through the Stylus manager, compiled and cached on-chain, and only then callable. On a local Nitro devnode or a newly reset chain, re-activate after the reset; a call before activation fails with a program-not-activated error that looks like a generic revert in a wallet."
        ],
        ul: [
          "<b>Trace, do not guess.</b> The Stylus trace distinguishes a panic, an ink failure and an ABI error; a wallet's 'execution reverted' does not.",
          "<b>Test with the same gas limit</b> your production callers use; the ink price is the difference.",
          "<b>Check activation</b> after every deploy and every chain reset."
        ]
      }
    ],
    faq: [
      { q: "Why does my Stylus contract revert with no reason?", a: "A Rust panic (unwrap, index out of bounds, slice panic) produces a revert with little revert data. Return a Result with an error Vec from the entrypoint, or check the transaction's Stylus trace to see the panic message." },
      { q: "What does it mean when a Stylus contract is not activated?", a: "Deploying a Stylus program uploads its WASM, but the program also has to be activated on the chain before it can run. A call before activation reverts; activate it and wait for confirmation before calling." },
      { q: "Why does my Stylus call run out of ink?", a: "Stylus charges computation in ink bought from the gas you supply, with its own price for WASM work and memory. A loop, a large allocation or a gas limit estimated like a Solidity contract can exhaust ink; raise the gas limit or reduce the work." },
      { q: "How do I debug a Stylus revert on Arbitrum?", a: "Use the Stylus trace for the transaction (cargo stylus trace --replay, or an explorer with Stylus support) instead of a Solidity-only trace. It reports the Rust panic, the ink failure or the ABI mismatch in the WASM frame." }
    ],
    links: [
      { h: "/qa/crypto-metamask-execution-reverted.html", t: "MetaMask execution reverted", d: "How a generic EVM revert is diagnosed and when the revert data is worth decoding." },
      { h: "/glossary/compute-units.html", t: "Compute units, defined", d: "The Solana equivalent of a gas budget, useful for thinking about ink and gas together." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "Another Arbitrum-family L2 timing rule that surprises users after a transaction succeeds." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "crypto-base-smart-wallet-gas-sponsorship",
    group: "crypto",
    date: "2026-12-20",
    tag: "Base · Smart Wallet",
    question: "Why did gas sponsorship fail on my Base smart wallet, and when do I need ETH?",
    shortQ: "A Base smart wallet (ERC-4337) can have its gas paid by an app's paymaster, but only when the app enables the paymaster capability for that call and the sponsorship policy allows your account and operation; otherwise the wallet needs ETH on Base",
    title: "Base Smart Wallet Gas Sponsorship Failed: Why and Fix | AutoCat",
    desc: "A Base smart wallet is an ERC-4337 account whose gas can be paid by an app's paymaster. Sponsorship fails when the app did not request it, the policy excludes the call, or the paymaster lacks funds.",
    keywords: "base smart wallet gas, base account gas sponsorship, paymaster failed base, coinbase smart wallet gasless, erc-4337 paymaster base, base network no eth for gas, smart wallet transaction failed gas",
    lede: "A Base smart wallet — Coinbase's smart wallet, now Base Account — is a smart contract account that sends ERC-4337 user operations rather than ordinary transactions. Because a contract cannot pay its own gas, gas for a user operation can come from the account's own ETH on Base or from a paymaster that sponsors it. Whether a transaction is gasless is decided by the app and the paymaster, not by the wallet alone.",
    short: [
      { b: "Gas is either yours or sponsored.", t: "The smart wallet can pay gas in ETH on Base, or an app can attach a paymaster that pays it for you. The wallet cannot create gas from nothing." },
      { b: "The app must ask for sponsorship.", t: "A gasless transaction only works when the app requests the paymaster in the user operation's capabilities and its paymaster policy allows this account and call; a plain transfer from the wallet is usually not sponsored." },
      { b: "ETH on Base is the fallback.", t: "If sponsorship is unavailable, the user operation needs ETH on the Base network — ETH held on Ethereum mainnet or another chain cannot pay for it." }
    ],
    blocks: [
      {
        h: "How a sponsored user operation is built",
        p: [
          "An ERC-4337 user operation has fields like <code>sender</code>, <code>callData</code>, <code>callGasLimit</code>, <code>verificationGasLimit</code>, <code>maxFeePerGas</code> and <code>paymasterAndData</code>. When the app's bundler client is configured with a <code>paymasterService</code> capability (a URL to its paymaster), the bundler fills <code>paymasterAndData</code> so the paymaster pays the EntryPoint. If the capability is missing or the paymaster refuses, the operation either fails or has to be paid from the wallet's balance.",
          "The paymaster is a policy service: it checks the account address, the target contract and function, the gas limits and its own balance. A wallet with no ETH on Base can still transact if the policy approves; the same wallet trying a call the policy does not cover will see an error like 'paymaster refused' or 'insufficient funds for gas'."
        ],
        code: {
          lines: [
            "// viem: a sponsored user operation on Base needs the paymaster capability",
            "const client = createSmartWalletClient({",
            "  chain: base,",
            "  signer: passkeySigner,",
            "  transport: http(),",
            "});",
            "",
            "const hash = await client.sendUserOperation({",
            "  calls: [{ to: contractAddress, data: encodedCall }],",
            "  capabilities: {",
            "    paymasterService: {",
            "      url: 'https://your-paymaster.example/api',   // policy service",
            "    },",
            "  },",
            "});",
            "",
            "// no paymaster capability + no ETH on Base => failure:",
            "//   'insufficient funds for gas' / 'paymaster rejected operation'",
            "// sponsorship is decided per app, per account and per call"
          ]
        }
      },
      {
        h: "Why sponsorship is refused",
        table: {
          head: ["Symptom", "Cause", "Fix"],
          rows: [
            ["'Insufficient funds for gas'", "No ETH on Base and no paymaster attached", "Use the app's sponsored action or send ETH on Base to the smart wallet"],
            ["'Paymaster refused' / policy error", "Account or contract not in the paymaster policy", "Use the app's supported flow; check whether the app sponsors this function"],
            ["Gasless worked in one app but not another", "Only that app runs a paymaster", "Other apps need ETH on Base for gas"],
            ["Sponsorship stopped suddenly", "The app's sponsor budget or paymaster deposit ran out", "Wait for the app to top up or add a little ETH on Base"],
            ["Sent ETH on Ethereum, still no gas", "ETH is on the wrong chain", "Bridge ETH to Base (low fee) or withdraw ETH on Base from an exchange"]
          ]
        }
      },
      {
        h: "Funding a Base smart wallet",
        p: [
          "If you need to pay your own gas, send ETH on the Base network to the smart wallet address. Base is an Ethereum L2, so ETH there is a separate balance from ETH on Ethereum mainnet; a bridge or an exchange withdrawal to the Base network moves it across cheaply. The token you are swapping is not gas: holding USDC on Base does not pay the fee unless the app specifically supports paying gas in USDC through a paymaster.",
          "A smart wallet address is a contract account, so some older tools and exchanges that only send to externally owned accounts need a check before withdrawing to it. Coinbase's Base Account app and popular dApps on Base display the smart wallet address in the same 0x format; verify the network is Base before sending anything. For small actions, keep a few dollars of ETH on Base as a buffer so a failed sponsorship never leaves you stuck."
        ],
        ul: [
          "<b>Sponsorship is an app feature, not a wallet setting.</b> The same wallet is gasless only inside apps that pay for it.",
          "<b>Gas token is ETH on Base.</b> Not SOL, not ETH on mainnet, not USDC (unless the app's paymaster accepts it).",
          "<b>Keep a small ETH buffer</b> on Base for the calls a sponsor does not cover."
        ]
      }
    ],
    faq: [
      { q: "Why does my Base smart wallet need ETH if gas is supposed to be sponsored?", a: "Sponsorship only applies to operations an app's paymaster covers. When the app does not request a paymaster or the policy rejects the call, the smart wallet has to pay gas from its own ETH balance on the Base network." },
      { q: "How do I make a transaction gasless on Base?", a: "Use the app's own flow that attaches a paymaster to the user operation. A plain token transfer from the wallet is not sponsored unless the app or wallet specifically supports it." },
      { q: "Can I pay Base gas with USDC?", a: "Only if the app's paymaster explicitly accepts USDC or a gasless swap feature covers it. By default the gas token on Base is ETH on the Base network." },
      { q: "Is Base Account the same as Coinbase Smart Wallet?", a: "Base Account is the current name for Coinbase's smart wallet on Base. The account is an ERC-4337 contract wallet accessed with a passkey, and the same gas rules apply." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html", t: "Coinbase smart wallet passkey", d: "How the passkey-secured smart wallet is set up and recovered." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "Base network ETH not showing", d: "Why ETH on Ethereum mainnet and ETH on Base are different balances." },
      { h: "/qa/crypto-rabby-wallet-simulation-mismatch.html", t: "Rabby simulation mismatch", d: "What a wallet simulation shows before a contract call and why the real one can differ." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "crypto-morpho-blue-vault-supply-cap",
    group: "crypto",
    date: "2026-12-20",
    tag: "Morpho · Supply cap",
    question: "Why does my Morpho Blue vault deposit fail with SupplyCapExceeded or AllCapsReached?",
    shortQ: "Morpho Blue markets and the curated vaults on top of them have supply caps; a deposit that would push a market or a vault's allocation past its cap reverts with SupplyCapExceeded or AllCapsReached until the curator raises the cap or another supplier exits",
    title: "Morpho Blue Vault Supply Cap Reached: AllCapsReached | AutoCat",
    desc: "A Morpho Blue market has a supply cap, and a MetaMorpho vault allocates deposits only up to per-market caps. A deposit that would cross either cap reverts with SupplyCapExceeded or AllCapsReached.",
    keywords: "morpho blue supply cap, morpho allcapsreached, metamormo supply exceeded, morpho vault deposit failed, morpho supplycap, morpho blue market cap, morpho curator cap, morpho deposit error",
    lede: "Morpho Blue is a minimal lending primitive: anyone can create a market for a loan token and a collateral token, with its own LLTV and oracle. Supply caps sit one level above the market — the Blue market itself has a <code>supplyCap</code>, and curated MetaMorpho vaults layer per-market caps and a supply queue on top. Deposits are how a supplier gets liquidity to borrowers, so when the caps are full the deposit has nowhere to go and the transaction reverts.",
    short: [
      { b: "Blue has a market supply cap.", t: "Each Morpho Blue market stores <code>supplyCap</code>; the <code>supply</code> call reverts with <code>SupplyCapExceeded</code> if the market's total supply assets would pass it." },
      { b: "Vaults cap each market too.", t: "A MetaMorpho vault supplies your loan token into a supply queue of markets, each with a cap set by the curator; if every market in the queue is at its cap, <code>_supplyMorpho</code> reverts with <code>AllCapsReached</code>." },
      { b: "The cap changes, not your balance.", t: "The caps are curator or governance parameters. A deposit that failed did not take your funds; try again after the curator raises a cap, or choose another vault with room." }
    ],
    blocks: [
      {
        h: "Where the cap is enforced",
        p: [
          "At the Blue level a market's <code>totalSupplyAssets</code> is compared with <code>supplyCap</code> on every supply, and the transaction reverts if it would exceed it. A vault (MetaMorpho V1 or the newer Vault V2 adapter model) does not have one simple maxDeposit: it iterates its supply queue and allocates as much as each market's remaining cap allows. If the queue runs out of room before the deposit is placed, the vault reverts and the whole deposit is undone.",
          "Vault V2's <code>maxDeposit</code> may return zero by design, so a wallet's 'Max' button cannot rely on it. The SDK's <code>getData()</code> returns a capacity limit with a reason such as <code>Cap</code>, <code>VaultV2_AbsoluteCap</code> or <code>VaultV2_RelativeCap</code>; reading that is how you know which cap is in the way."
        ],
        code: {
          lines: [
            "// Morpho Blue: the market check reverts with SupplyCapExceeded()",
            "//   if market.totalSupplyAssets + assets > market.supplyCap",
            "// MetaMorpho vault: iterates the supply queue;",
            "//   if all markets at cap -> revert AllCapsReached()",
            "",
            "// vault V2 SDK: ask what is limiting the deposit",
            "const { caps } = await vault.getData();",
            "// caps.deposit.limiter: 'Cap' | 'VaultV2_AbsoluteCap' | 'VaultV2_RelativeCap'",
            "// caps.deposit.value:    how much can still be deposited now",
            "",
            "// read a Blue market before supplying directly",
            "const market = await morpho.market(marketId);",
            "// market.totalSupplyAssets vs market.supplyCap (params.supplyCap)",
            "// if remaining is 0, wait for the curator to submit + timelock a new cap"
          ]
        }
      },
      {
        h: "Errors and what they mean",
        table: {
          head: ["Error / message", "Layer", "What it means"],
          rows: [
            ["SupplyCapExceeded", "Morpho Blue market", "The market's total supply would exceed its supplyCap"],
            ["AllCapsReached", "MetaMorpho vault", "Every market in the vault's supply queue is at its cap"],
            ["UnauthorizedMarket", "MetaMorpho vault", "The market is not in the vault's supply queue (cap is zero)"],
            ["InconsistentAsset", "MetaMorpho vault", "The market's loan token does not match the vault's asset"],
            ["Insufficient liquidity / maxWithdraw 0", "Withdrawal, not deposit", "Vault liquidity is in adapters that cannot serve a plain withdrawal"],
            ["Transaction reverts with no message", "Wallet simulation", "The wallet did not decode the custom error; check the trace for the selector"]
          ]
        }
      },
      {
        h: "Waiting for a cap or choosing another vault",
        p: [
          "A curator raising a cap is not instant: in MetaMorpho a cap increase is submitted and sits through a timelock before it takes effect, while a decrease applies immediately. That delay is a security feature so suppliers can exit before a vault takes on a new, riskier market. If a vault is full, the curator may queue a new market, raise the cap after the timelock, or leave it full until borrowers repay.",
          "Alternatively choose a vault with the same loan token and a different curator that still has capacity, or supply to a Morpho Blue market directly if you are comfortable managing the market's LLTV and oracle risk yourself. Check the vault's fee, curator, timelock and which markets it allocates to — a deposit at the cap is a signal that the vault is popular, which is not the same as safe."
        ],
        ul: [
          "<b>A failed deposit is not lost.</b> The transaction reverted; only network gas was spent.",
          "<b>Watch the timelock.</b> A pending cap increase appears in the vault's pending state before it is usable.",
          "<b>Compare vaults on risk, not only APY.</b> A full vault cannot take more funds, but the one with room may hold different collateral."
        ]
      }
    ],
    faq: [
      { q: "What does AllCapsReached mean on a Morpho vault?", a: "The vault tried to place your deposit across the markets in its supply queue, but every market is already at the supply cap its curator set. The deposit reverts and nothing is taken; wait for a cap increase or use another vault." },
      { q: "Why does Morpho Blue revert with SupplyCapExceeded?", a: "The market's total supply assets would pass its supplyCap after your deposit. The cap is a risk parameter set when the market is created or updated; the supply call cannot exceed it." },
      { q: "How long until a Morpho vault cap increases?", a: "In MetaMorpho a cap increase is submitted by the curator and then waits through the vault's timelock before taking effect. A cap decrease is immediate. The pending cap is visible in the vault state during the wait." },
      { q: "Did my deposit fail or was my money taken?", a: "A SupplyCapExceeded or AllCapsReached error reverts the whole transaction, so no deposit is made and no funds leave your wallet beyond the network fee. Try again once a cap opens or pick another vault." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How a vault's TVL relates to its caps and available capacity." },
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "The lending risk side of supplying and borrowing, on the largest lending market." },
      { h: "/qa/crypto-yearn-v3-vault-withdrawal-slippage.html", t: "Yearn v3 withdrawal slippage", d: "The exit-side error on another vault standard when liquidity or loss limits the withdrawal." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "crypto-compound-v3-comet-collateral-factor",
    group: "crypto",
    date: "2026-12-20",
    tag: "Compound v3 · Comet",
    question: "Why can't I borrow on Compound v3 (Comet) with my collateral, or why is my supply capped?",
    shortQ: "Compound v3 (Comet) lends one base asset against several collateral assets, each with a borrow collateral factor; borrowing power is collateral value times that factor, a supply cap limits collateral, and there is a minimum borrow size",
    title: "Compound v3 Comet Collateral Factor and Supply Cap | AutoCat",
    desc: "Compound v3 Comet lends one base asset against collateral with a borrow factor. Borrowing fails when the factor leaves too little power, the collateral hits its cap or the borrow is under the minimum.",
    keywords: "compound v3 collateral factor, cometsupplycap, compound iii borrow not collateralized, compound v3 supply cap exceeded, comet borrow collateral factor, compound v3 borrow too small, compound iii liquidation factor",
    lede: "Compound III — Comet — is a different design from Compound II. Each deployment lends a single base asset (USDC, WETH and so on) and accepts several collateral assets that are not lent out. Your borrowing power comes from the collateral's value multiplied by its <b>borrow collateral factor</b>, and each collateral asset has its own supply cap and liquidation factor.",
    short: [
      { b: "The borrow factor sets your power.", t: "If WBTC has an 85% borrow collateral factor, $10,000 of WBTC gives $8,500 of borrowing power in the base asset; the factor is per collateral asset and can differ from its liquidation factor." },
      { b: "Collateral supply is capped.", t: "Supplying a collateral asset reverts with <code>SupplyCapExceeded</code> when the market's total collateral for that asset would exceed its supply cap." },
      { b: "There is a minimum borrow.", t: "A borrow smaller than the market's <code>baseBorrowMin</code> reverts with <code>BorrowTooSmall</code>; borrowing needs enough power to stay collateralised after the borrow." }
    ],
    blocks: [
      {
        h: "The Comet numbers that decide a borrow",
        p: [
          "Comet tracks each user's collateral as an <code>assetsIn</code> bitmask and per-asset balances for the collaterals they chose, plus one signed <code>principal</code> for the base asset (positive = supplied, negative = borrowed). The borrow check adds the base principal value and each collateral's value times its <code>borrowCollateralFactor</code>; the account can borrow while that liquidity stays non-negative. Liquidation uses a different, higher <code>liquidateCollateralFactor</code>, so there is a gap between 'cannot borrow more' and 'can be liquidated'.",
          "Supplying collateral checks <code>totalSupplyAsset + amount &lt;= supplyCap</code> for that asset and reverts with <code>SupplyCapExceeded</code> if not. The base asset can be supplied freely (that is the lending side); it is the collateral assets that are capped so the market cannot accumulate too much of one risk."
        ],
        code: {
          lines: [
            "// read a collateral asset's factors from Comet (ethers v6)",
            "const info = await comet.getAssetInfoByAddress(wbtc);",
            "// info.borrowCollateralFactor  (e.g. 0.85e18 = 85%)",
            "// info.liquidateCollateralFactor (e.g. 0.90e18 = 90%)",
            "// info.supplyCap",
            "",
            "// user liquidity: base value (negative if borrowed)",
            "//   + sum(collateral value * borrowCollateralFactor)",
            "// can borrow while view >= 0; isBorrowCollateralized(account) == true",
            "",
            "// a collateral supply is checked against supplyCap:",
            "//   if (totalsCollateral[asset].totalSupplyAsset > supplyCap)",
            "//     revert SupplyCapExceeded();",
            "// a borrow below baseBorrowMin() reverts BorrowTooSmall();"
          ]
        }
      },
      {
        h: "Why the borrow or supply fails",
        table: {
          head: ["Error / symptom", "Cause", "Fix"],
          rows: [
            ["NotCollateralized / liquidity negative", "Collateral value × borrow factor is below the borrow", "Add collateral or repay part of the borrow"],
            ["SupplyCapExceeded", "That collateral asset's total supply is at its cap", "Wait for borrowers to withdraw or use another collateral asset"],
            ["BorrowTooSmall", "Borrow is below the market's baseBorrowMin", "Borrow more than the minimum or do not borrow"],
            ["Withdraw reverts / cannot withdraw collateral", "Collateral is supporting an open borrow", "Repay the borrow or add other collateral first"],
            ["Account liquidatable while still 'collateralised'", "The liquidation factor is lower than the borrow factor; the gap is the buffer", "Repay or add collateral before reaching the liquidation threshold"]
          ]
        }
      },
      {
        h: "Borrow factor versus liquidation factor",
        p: [
          "The borrow collateral factor is what caps new borrowing; the liquidation collateral factor is what determines whether an existing account can be liquidated. Because the liquidation factor is higher, a position can fail the borrow check (no more borrowing) and still not be liquidatable, and a position can pass the borrow check but be liquidated if the price drops. The gap between the two is the protocol's buffer against price moves between a liquidation trigger and the liquidation transaction.",
          "Base-asset supply and borrow rates follow utilisation, and the Comet contract can have a reserve rate and borrow minimum as governance parameters. The collateral factors and supply caps are set by Compound governance per market and can change; read them from the Comet contract for the market you are using rather than from an old dashboard screenshot."
        ],
        ul: [
          "<b>Keep a buffer above the borrow limit.</b> A collateral price move can flip a fully borrowed account from 'at limit' to liquidatable.",
          "<b>Check which asset is the base.</b> In a USDC market, borrowing means borrowing USDC; your collateral is not lent out.",
          "<b>One Comet market at a time.</b> Each deployment has its own factors, caps and base asset."
        ]
      }
    ],
    faq: [
      { q: "What is the collateral factor on Compound v3?", a: "Each collateral asset has a borrow collateral factor that multiplies its USD value to give borrowing power, and a higher liquidate collateral factor used for liquidation. For example, an 85% borrow factor lets $10,000 of that collateral back $8,500 of base-asset borrowing." },
      { q: "Why does supplying collateral on Compound v3 fail with SupplyCapExceeded?", a: "Compound v3 caps how much of each collateral asset the market can hold. If total collateral for that asset plus your deposit would exceed the cap, supplyCollateral reverts and the deposit is not made." },
      { q: "Why can't I withdraw my collateral from Comet?", a: "If your account has an open base-asset borrow, the collateral is supporting it. Withdrawing enough to break the borrow check reverts; repay the borrow or supply other collateral first." },
      { q: "What is BorrowTooSmall on Compound v3?", a: "The market enforces a minimum borrow size, baseBorrowMin. A borrow that would leave the account borrowing less than that reverts with BorrowTooSmall." }
    ],
    links: [
      { h: "/qa/crypto-aave-health-factor-liquidation-threshold.html", t: "Aave health factor and liquidation", d: "The equivalent borrow-power and liquidation check on Aave V3." },
      { h: "/qa/crypto-morpho-blue-vault-supply-cap.html", t: "Morpho Blue vault supply cap", d: "Another lending market whose supply caps reject deposits with a custom error." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What the market's supplied and borrowed balances add up to." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "crypto-yearn-v3-vault-withdrawal-slippage",
    group: "crypto",
    date: "2026-12-20",
    tag: "Yearn v3 · Withdraw",
    question: "Why does my Yearn v3 vault withdrawal revert with too much loss or insufficient assets?",
    shortQ: "A Yearn v3 withdraw defaults to max_loss 0 and reverts if any strategy loss would be realised, while redeem defaults to accepting up to 100%; insufficient idle liquidity or a paused vault also makes the withdrawal revert",
    title: "Yearn v3 Vault Withdraw Reverts: max_loss and Liquidity | AutoCat",
    desc: "Yearn v3 withdraw(assets, receiver, owner, max_loss) reverts by default if a strategy realises any loss, and it needs enough idle or withdrawable liquidity. Redeem accepts losses up to max_loss.",
    keywords: "yearn v3 withdraw too much loss, yearn v3 max_loss, yearn vault insufficient assets in vault, yearn v3 redeem vs withdraw, yearn v3 withdrawal revert, yearn v3 paused vault, yearn v3 strategy loss withdraw",
    lede: "Yearn v3 vaults are ERC-4626 vaults with a twist: withdrawals can realise a loss when a strategy has to unwind at less than its book value. To protect depositors the vault gives <code>withdraw</code> a <code>max_loss</code> parameter that defaults to zero — meaning 'revert rather than pay out less' — while <code>redeem</code> defaults to accepting any loss. That default is the single most common reason a Yearn v3 withdrawal reverts.",
    short: [
      { b: "withdraw defaults to no loss.", t: "Calling <code>withdraw(assets, receiver, owner)</code> without <code>max_loss</code> sets it to 0, so if the strategy withdrawal would realise any loss the transaction reverts with 'too much loss'." },
      { b: "redeem accepts loss by default.", t: "<code>redeem(shares, receiver, owner, max_loss)</code> burns shares for assets and defaults <code>max_loss</code> to 10,000 bps (100%), because the caller asked for shares out rather than an exact asset amount." },
      { b: "Liquidity and pause also matter.", t: "A withdrawal needs idle assets plus strategy liquidity the vault can redeem; a paused vault returns zero withdrawable, and 'insufficient assets in vault' means the queue could not free the amount." }
    ],
    blocks: [
      {
        h: "How the max_loss check works",
        p: [
          "The vault pulls the requested assets from its idle balance first, then walks the withdraw queue (the caller's list or the default queue) and takes what each strategy can redeem. If a strategy has unrealised losses, the share of those losses attributed to your withdrawal is deducted from what you receive. After the loop, if you asked for <code>assets</code> and received less, the shortfall is compared with <code>assets × max_loss / 10000</code>; if it is larger, the transaction reverts with the loss error instead of paying less.",
          "Setting <code>max_loss</code> to a small nonzero value lets the withdrawal complete while accepting a known haircut. Setting it to 10,000 is the same as redeem's default and accepts any loss. The vault's share price does not drop for other depositors because you take the loss that would otherwise be realised; a <code>ReportLoss</code> may be emitted for the strategy."
        ],
        code: {
          lines: [
            "// Yearn v3 VaultV3.vy signatures",
            "//   withdraw(assets, receiver, owner, max_loss=0, strategies=[])",
            "//   redeem(shares, receiver, owner, max_loss=10_000, strategies=[])",
            "",
            "// withdraw 10,000 USDC, accept at most 0.5% loss (50 bps)",
            "await vault.write.withdraw([",
            "  10_000n * 10n ** 6n,       // assets",
            "  user,                      // receiver",
            "  user,                      // owner of the shares",
            "  50n,                       // max_loss in bps",
            "  [],                        // default withdraw queue",
            "]);",
            "",
            "// redeem shares instead: max_loss default 10_000 (accept any loss)",
            "await vault.write.redeem([shares, user, user, 10_000n, []]);",
            "",
            "// before calling: vault.total_idle, vault.asset, vault.paused",
            "// and each strategy's maxRedeem -> how much can be pulled"
          ]
        }
      },
      {
        h: "Why the withdrawal reverts",
        table: {
          head: ["Error", "Cause", "Fix"],
          rows: [
            ["too much loss", "max_loss is 0 (the withdraw default) and a strategy realised a loss", "Use redeem or set a max_loss in bps you accept after checking the loss"],
            ["insufficient assets in vault", "Idle + strategy liquidity cannot cover the request", "Try a smaller amount or pass the strategies with liquidity to withdraw from"],
            ["paused", "The vault is paused; withdraw/redeem revert", "Wait for unpause; the share price stays intact"],
            ["exceed withdraw limit", "A withdraw hook limits how much this account can take at once", "Reduce the amount or follow the hook's limit"],
            ["Zero assets / no shares to redeem", "Amount or share balance rounds to zero", "Check decimals and the exact share balance"],
            ["Loss larger than max_loss", "Loss was higher than the tolerance you set", "Compare the vault's report loss with your tolerance before retrying"]
          ]
        }
      },
      {
        h: "Choosing max_loss without giving away value",
        p: [
          "0.5% is not a magic number: it is a tolerance you have to decide from the vault's state. Before withdrawing, read the strategies' unrealised losses and the vault's latest report. A vault that reports no loss should withdraw with <code>max_loss = 0</code> cleanly; a vault whose strategy is in a lossy position will need you to accept a haircut to exit, and forcing withdraw with 0 only retries the same revert forever.",
          "Alternatively redeem shares with a chosen <code>max_loss</code>; you get the asset value of your shares less any realised loss. If you want to leave a lossy vault, accepting a small loss early is often better than waiting while the loss deepens. Passing the strategies array explicitly is an advanced option: it changes the order the vault unwinds from the default queue, and an incorrectly ordered list can make the result worse."
        ],
        ul: [
          "<b>Prefer redeem when the exact asset amount does not matter.</b> It will not revert on a small loss.",
          "<b>Check paused and idle first.</b> A paused vault or an empty idle balance explains the revert before any slippage.",
          "<b>Read the loss before setting tolerance.</b> Set max_loss just above the reported loss, not at 100% out of habit."
        ]
      }
    ],
    faq: [
      { q: "Why does my Yearn v3 withdrawal revert with too much loss?", a: "withdraw() defaults max_loss to 0, so if a strategy would realise any loss when the vault frees your assets, the transaction reverts. Use redeem() or pass a max_loss in basis points you are willing to accept." },
      { q: "What is the difference between withdraw and redeem in Yearn v3?", a: "withdraw takes an exact amount of assets and burns the needed shares (max_loss defaults to 0); redeem takes shares and returns their asset value (max_loss defaults to 10,000 bps, accepting any loss)." },
      { q: "What does insufficient assets in vault mean on Yearn?", a: "The vault's idle assets plus what it can redeem from the strategies in the queue could not cover your request. Try a smaller amount or pass the strategies that hold liquidity." },
      { q: "What happens when a Yearn v3 vault is paused?", a: "Withdraw and redeem revert until the vault is unpaused. Deposits are usually blocked too, but the shares keep their claim on the vault's assets." }
    ],
    links: [
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "Loss tolerance in a trade versus a withdrawal haircut in a vault." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "Where a vault's assets sit while they are lent to strategies." },
      { h: "/qa/crypto-morpho-blue-vault-supply-cap.html", t: "Morpho Blue vault supply cap", d: "The deposit-side cap error on another vault standard." }
    ]
  },

  /* ------------------------------------------------------------------ 31 */
  {
    slug: "crypto-lido-wsteth-unwrapping-rate",
    group: "crypto",
    date: "2026-12-20",
    tag: "Lido · wstETH",
    question: "Why does unwrapping wstETH give me more than 1 stETH, and how do I turn it into ETH?",
    shortQ: "wstETH is a non-rebasing wrapper around stETH: unwrapping returns stETH at the vault's growing rate (getStETHByWstETH), so 1 wstETH is more than 1 stETH, and that stETH is still not ETH until it goes through Lido's withdrawal queue or a swap",
    title: "Lido wstETH Unwrapping Rate and stETH to ETH | AutoCat",
    desc: "wstETH unwraps to stETH at Lido's current rate, not 1:1: 1 wstETH is more than 1 stETH as staking rewards accrue. stETH is not ETH, so cashing out needs Lido's withdrawal queue or a DEX swap.",
    keywords: "wsteth unwrap rate, lido wsteth to steth, wsteth getstethbywsteth, lido steth withdrawal queue, wsteth not 1 to 1, lido unwrap wsteth eth, lido withdrawal nft claim, wsteth exchange rate",
    lede: "Lido issues stETH, a rebasing token whose balance grows daily as staking rewards arrive, and wstETH, a wrapped version whose balance stays fixed while its price in stETH rises. That is why a wstETH balance and a stETH balance for the same stake are never the same number, and why unwrapping is a rate calculation rather than a 1:1 swap.",
    short: [
      { b: "wstETH unwraps at the rate.", t: "<code>wstETH.unwrap(amount)</code> burns wstETH and returns stETH equal to <code>amount × getStETHByWstETH(1e18) / 1e18</code>; the rate only goes up as rewards accrue." },
      { b: "stETH is not ETH.", t: "stETH is a staking receipt, not native ETH. To get ETH you queue a withdrawal with Lido (a request NFT that finalizes when validators exit) or swap stETH on a DEX." },
      { b: "The rate is not your profit.", t: "The rate rises because stETH rebases; the stETH you receive after unwrapping is worth the same stake you had before, not a bonus." }
    ],
    blocks: [
      {
        h: "The rate and the unwrap call",
        p: [
          "wstETH is an ERC-20 wrapper with <code>wrap</code> and <code>unwrap</code>. Its <code>getStETHByWstETH(wstETHAmount)</code> returns the stETH amount at the current rate, and <code>getWstETHByStETH(stETHAmount)</code> goes the other way. On Ethereum mainnet the rate is updated by Lido's oracle report (roughly daily), so it steps up after each report; on L2s the wstETH is a bridged token whose rate is read from the mainnet Lido contract via an oracle.",
          "A common complaint — 'I unwrapped 1 wstETH and got 1.19 stETH, why?' — is simply the rate. The other direction, expecting 1 wstETH for 1 stETH, fails because the protocol quotes the same rate. Neither transaction charges a fee beyond gas; the rate is the conversion."
        ],
        code: {
          lines: [
            "// wstETH on Ethereum mainnet (solidity interface, simplified)",
            "uint256 stETH = wstETH.getStETHByWstETH(1 ether);",
            "// e.g. 1.19e18 stETH for 1 wstETH at that day's rate",
            "",
            "// unwrap: burn wstETH, receive stETH at the rate",
            "wstETH.unwrap(wstBalance);",
            "",
            "// stETH -> ETH is a separate step:",
            "// 1) Lido withdrawal queue:",
            "//    withdrawalQueue.requestWithdrawals([amount], owner)",
            "//    -> NFT ticket; after finalization, claimWithdrawal(requestId)",
            "// 2) or swap stETH -> ETH on a DEX (price may differ from 1:1)",
            "",
            "// stETH is rebasing (balance grows); wstETH is not (rate grows)"
          ]
        }
      },
      {
        h: "Why the amount looks different at each step",
        table: {
          head: ["Step", "What you hold", "How the amount changes"],
          rows: [
            ["Stake ETH in Lido", "stETH (rebasing)", "Daily oracle report raises your stETH balance"],
            ["Wrap stETH → wstETH", "wstETH (fixed balance)", "Rate per wstETH rises as rewards accrue; balance stays constant"],
            ["Unwrap wstETH → stETH", "stETH", "Amount = wstETH × rate, so more than 1 stETH per 1 wstETH"],
            ["Request Lido withdrawal", "stETH burned, withdrawal NFT", "Amount fixed at request; waits for validator exits and finalization"],
            ["Claim withdrawal", "ETH", "1 stETH = 1 ETH in the queue, no slippage, plus the wait"],
            ["Swap stETH on a DEX", "ETH or WETH", "Market price around 0.99–1.00, immediate"]
          ]
        }
      },
      {
        h: "Getting ETH quickly versus exactly 1:1",
        p: [
          "Lido's withdrawal queue pays 1 stETH for 1 ETH but it is not instant: you request a withdrawal, receive an NFT ticket, and after the protocol finalizes the requests (validators exit and the oracle reports) you claim the ETH. The wait depends on the validator exit queue and Lido's buffer. The advantage is no market price risk — the payout is exactly the stETH amount requested, 1:1 in ETH.",
          "A DEX swap is instant but the price can be slightly below 1 ETH when the market is nervous, and large swaps move the pool. If you only need ETH for a day, swapping and buying back costs the spread twice; if you are exiting a stake, the withdrawal queue avoids the discount at the price of waiting. Bridged wstETH on an L2 has to be bridged back or unwrapped according to that chain's Lido deployment before the mainnet withdrawal path applies."
        ],
        ul: [
          "<b>Unwrap is not the exit.</b> It only changes wstETH into stETH; plan the stETH → ETH step too.",
          "<b>Read the rate on chain.</b> <code>getStETHByWstETH</code> is the only number that matters, not a cached dashboard figure.",
          "<b>Check the chain.</b> wstETH on Arbitrum or Optimism is bridged; the withdrawal queue lives on Ethereum mainnet."
        ]
      }
    ],
    faq: [
      { q: "Why does 1 wstETH unwrap to more than 1 stETH?", a: "wstETH is a non-rebasing wrapper whose exchange rate rises as staking rewards accrue. Unwrapping returns wstETH amount times getStETHByWstETH(1e18), which is more than 1 stETH per wstETH over time." },
      { q: "How do I convert wstETH to ETH?", a: "First unwrap wstETH to stETH at the current rate. Then either request a withdrawal through Lido's withdrawal queue (1 stETH for 1 ETH after finalization) or swap stETH for ETH on a DEX (near 1:1 but subject to market price)." },
      { q: "Is unwrapping wstETH a taxable event or a fee?", a: "The contract charges no fee for unwrapping; the rate simply converts the amount. Whether a wrap/unwrap is a taxable event depends on your jurisdiction — this page is not tax advice." },
      { q: "How long does the Lido withdrawal queue take?", a: "It depends on the Ethereum validator exit queue and when Lido finalizes withdrawal requests. The request is made as an NFT ticket and can be claimed once finalized; unlike a DEX swap it pays exactly 1:1 in ETH." }
    ],
    links: [
      { h: "/qa/crypto-lido-steth-withdrawal-queue-time.html", t: "Lido stETH withdrawal queue time", d: "How the withdrawal queue and finalization work when you redeem stETH for ETH." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "What Lido's staked ETH and the wstETH rate represent." },
      { h: "/qa/crypto-wrapped-eth-weth-unwrap-gas.html", t: "Wrapped ETH (WETH) unwrap", d: "Another wrapped-to-native unwrap, where the rate is always exactly 1:1." }
    ]
  },

  /* ------------------------------------------------------------------ 32 */
  {
    slug: "crypto-rocketpool-reth-mint-pool-full",
    group: "crypto",
    date: "2026-12-20",
    tag: "Rocket Pool · rETH",
    question: "Why does Rocket Pool say the deposit pool is full when I try to mint rETH?",
    shortQ: "Rocket Pool mints rETH from ETH sent to its deposit pool only while the pool is under its cap; when the pool is full the deposit reverts with 'deposit pool size exceeds the maximum size' and you mint or buy rETH through the CoW Swap route instead",
    title: "Rocket Pool rETH Mint: Deposit Pool Full Error | AutoCat",
    desc: "Rocket Pool's protocol mint reverts when the deposit pool is at its cap: the ETH would exceed the maximum deposit pool size plus validator capacity. Use the CoW Swap route or wait for minipools.",
    keywords: "rocket pool deposit pool full, rocket pool reth mint failed, deposit pool size exceeds maximum size, rocket pool rETH mint, rocket pool cow swap rETH, reth deposit fee 0.05, rocket pool minimum deposit 0.01 eth",
    lede: "Rocket Pool's rETH is minted by sending ETH to the deposit pool contract, which matches that ETH to node operators' minipools. The pool is not an unlimited mint: a protocol setting caps how much ETH it can hold ahead of validator capacity. When that capacity is full, the protocol mint reverts and the Rocket Pool interface routes the stake through a CoW Swap order instead.",
    short: [
      { b: "The pool has a cap.", t: "The deposit pool can hold at most the maximum deposit pool size plus the effective capacity of the minipool queue; a deposit that exceeds it reverts with 'The deposit pool size after depositing exceeds the maximum size'." },
      { b: "The protocol mint is 1:1 minus fee.", t: "When the pool has room, the protocol route mints rETH at the protocol exchange rate with a 0.05% deposit fee, no slippage, and a minimum deposit of 0.01 ETH." },
      { b: "The CoW Swap route fills the gap.", t: "The interface falls back to CoW Swap (or a DEX) when the pool is full so you can still get rETH at the market rate; the trade is executed against existing rETH sellers." }
    ],
    blocks: [
      {
        h: "How the protocol mint decides",
        p: [
          "Rocket Pool's deposit function reverts in a few specific cases, and the revert strings name them: deposits disabled, the amount below the minimum deposit size, and the capacity check. The capacity needed is the deposit pool's current balance plus your ETH; the maximum is the maximum deposit pool size plus the minipool queue's effective capacity (when assignment is enabled). On a quiet day the pool holds little and a deposit mints instantly; when node operators have not opened enough new minipools, the pool fills and the protocol route closes.",
          "The deposit fee (0.05% at the time of writing) is deducted before minting: the rETH minted is for <code>msg.value − fee</code>. The rETH exchange rate is set by the protocol oracle and rises with staking rewards; ordinary minting and burning use that rate and do not have AMM slippage."
        ],
        code: {
          lines: [
            "// RocketDepositPool.deposit() reverts with:",
            "//  'Deposits into Rocket Pool are currently disabled'",
            "//  'The deposited amount is less than the minimum deposit size'   (0.01 ETH)",
            "//  'The deposit pool size after depositing exceeds the maximum size'",
            "",
            "// read the room before sending ETH (ethers v6)",
            "const pool = new Contract(depositPoolAddress, abi, provider);",
            "const maxDeposit = await pool.getMaximumDepositAmount(); // wei",
            "const depositFee = await pool.getDepositFee();            // 0.05% default",
            "if (amount > maxDeposit) {",
            "  // protocol route is full; use the interface's CoW Swap route",
            "  // or buy rETH on the secondary market, or wait for new minipools",
            "}",
            "",
            "// minimum deposit: getMinimumDeposit() ~ 0.01 ETH"
          ]
        }
      },
      {
        h: "What to do when the pool is full",
        table: {
          head: ["Route", "Rate", "Slippage", "When to use"],
          rows: [
            ["Protocol deposit pool", "Oracle rate minus 0.05% fee", "None", "When getMaximumDepositAmount() covers your amount"],
            ["CoW Swap route (interface default)", "Market rate", "Possible, MEV-protected", "Pool full; get rETH from existing sellers"],
            ["DEX (Uniswap/Curve rETH-ETH)", "Market rate", "Yes, depth-dependent", "Fallback if CoW Swap has no fill"],
            ["Wait for node operators", "Protocol rate", "None", "When you are not in a hurry and the queue is being filled"],
            ["Burn rETH for ETH", "Protocol rate", "None, but liquidity-gated", "When exiting; deposit pool needs ETH liquidity"]
          ]
        }
      },
      {
        h: "Minting and burning are both capacity-gated",
        p: [
          "The same deposit pool is where rETH burns get their ETH. When the pool is empty of ETH, the interface says 'insufficient liquidity' for a burn and again routes through CoW Swap so you can sell rETH instead. That means the protocol route can be closed in either direction at different times: full pool blocks minting, empty pool blocks burning.",
          "The pool's cap is a pDAO-settable parameter and has changed over Rocket Pool's life (much larger after the Saturn upgrade), but it is always worth reading <code>getMaximumDepositAmount()</code> rather than assuming. If you are staking a large amount, split it into what the pool can take and use the market route for the rest; the two routes give slightly different amounts of rETH per ETH, so compare the quoted output before confirming."
        ],
        ul: [
          "<b>Read the revert string.</b> 'exceeds the maximum size' is capacity, not a wallet or gas error.",
          "<b>Compare the quote.</b> The CoW Swap route and the protocol rate can differ by more than the 0.05% fee on a busy day.",
          "<b>Check the minimum.</b> A deposit under 0.01 ETH reverts even when the pool has room."
        ]
      }
    ],
    faq: [
      { q: "Why does Rocket Pool say the deposit pool is full?", a: "The ETH sent would push the deposit pool past its maximum size plus the capacity of the minipool queue. The protocol cannot mint rETH until node operators open more minipools or the pool cap is raised; the interface falls back to the CoW Swap route." },
      { q: "What is the Rocket Pool deposit fee?", a: "The protocol deposit fee is 0.05% on a protocol-route mint, and it is deducted from the ETH before rETH is minted. The market route through CoW Swap has its own execution price instead." },
      { q: "Can I still buy rETH when the deposit pool is full?", a: "Yes. The interface routes the stake through CoW Swap against existing rETH sellers, or you can buy rETH on a DEX. The rate is the market rate and may include slippage, unlike the protocol mint." },
      { q: "Why can't I burn rETH for ETH sometimes?", a: "Burning rETH through the protocol needs ETH liquidity in the deposit pool. When the pool is short of ETH, the interface reports insufficient liquidity and offers the CoW Swap route to sell rETH instead." }
    ],
    links: [
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How staked ETH sits between the deposit pool and node operators' minipools." },
      { h: "/qa/crypto-lido-steth-withdrawal-queue-time.html", t: "Lido stETH withdrawal queue time", d: "The other major liquid-staking token and its own queue when exiting to ETH." },
      { h: "/qa/crypto-frax-sfrxeth-cooldown-withdraw.html", t: "Frax sfrxETH cooldown withdraw", d: "Another staked-ETH wrapper whose exit path waits on a redemption queue." }
    ]
  },

  /* ------------------------------------------------------------------ 33 */
  {
    slug: "crypto-frax-sfrxeth-cooldown-withdraw",
    group: "crypto",
    date: "2026-12-20",
    tag: "Frax · sfrxETH",
    question: "Why does withdrawing sfrxETH take a cooldown, and how do I get ETH back from sfrxETH?",
    shortQ: "sfrxETH is an ERC-4626 vault over frxETH: redeeming shares for frxETH is immediate, but frxETH becomes ETH only through Frax's redemption queue (a ticket NFT that waits for the validator queue) or by selling frxETH on a DEX",
    title: "Frax sfrxETH Withdraw Cooldown and Redemption Queue | AutoCat",
    desc: "sfrxETH redeems to frxETH at the vault rate with no cooldown. Turning frxETH into ETH goes through the Frax redemption queue, a ticket NFT that waits for the validator queue, or a DEX swap.",
    keywords: "sfrxeth withdraw cooldown, frax redemption queue, sfrxeth to eth, frxeth redeem waiting period, frax ether redemption queue, sfrxeth erc4626 redeem, frxeth redemption nft, frax early cancellation fee",
    lede: "Frax Ether has two tokens: frxETH, the ETH-pegged asset, and sfrxETH, a staked ERC-4626 vault token that earns staking rewards. The cooldown people meet is not in the sfrxETH vault itself — redeeming sfrxETH for frxETH is immediate — it is in the path from frxETH to actual ETH, which is a queue that waits for validators to exit.",
    short: [
      { b: "sfrxETH redeems immediately.", t: "<code>redeem</code> or <code>withdraw</code> on the sfrxETH ERC-4626 vault returns frxETH at the vault's current exchange rate, subject to the reward cycle sync." },
      { b: "frxETH → ETH is queued.", t: "The Frax Ether redemption queue gives you an NFT ticket; the wait is roughly the sum of the Ethereum entry and exit queues plus a delta, because the protocol ejects a validator to pay you 1:1." },
      { b: "A DEX is the instant route.", t: "Selling frxETH or sfrxETH on Curve or another DEX is immediate but at the market price, which can be slightly under 1 ETH; the queue pays exactly 1:1 after the wait." }
    ],
    blocks: [
      {
        h: "The three steps from sfrxETH to ETH",
        p: [
          "The sfrxETH vault's share price grows as staking rewards are added; rewards are released linearly over a rewards cycle (about seven days on mainnet), which is why the exchange rate rises gradually rather than jumping. Redeeming shares gives frxETH at the current rate. The vault's own <code>withdraw</code>/<code>redeem</code> calls sync the cycle when due, so a redemption after a cycle end sees the newly released rewards.",
          "frxETH itself is then redeemed for ETH through the FraxEtherRedemptionQueue: you send frxETH (or enter via sfrxETH) and receive a redemption ticket NFT with a maturity timestamp. The waiting time is calculated from the Ethereum Beacon chain entry queue plus exit queue and a governance-set delta factor, so it moves with the network — historically around 11 days, and the app has shown waits near 29 days during busy periods. Once mature, burning the ticket pays ETH 1:1."
        ],
        code: {
          lines: [
            "// 1) sfrxETH -> frxETH (ERC-4626, immediate at the vault rate)",
            "await sfrxETH.redeem(shares, receiver, owner);",
            "// or withdraw(assets, receiver, owner) for an exact frxETH amount",
            "",
            "// 2) frxETH -> ETH through the Frax Ether Redemption Queue",
            "//    enterRedemptionQueueViaSfrxEth(...)  (deposit straight from sfrxETH)",
            "//    -> you receive a FrxETHRedemptionTicket NFT",
            "//    waiting time = beacon entry queue + exit queue + delta",
            "//    once mature: burnRedemptionTicketNft(ticketId, recipient)",
            "",
            "// 3) or the instant route: swap frxETH / sfrxETH on a DEX",
            "//    instant, but at the market price (often slightly below 1 ETH)",
            "",
            "// early exit: V1 queue had an early-cancellation fee (0.5%);",
            "// the V2 queue removed early exit — wait for maturity or use a DEX"
          ]
        }
      },
      {
        h: "Why the wait changes and when it is worth it",
        table: {
          head: ["Route", "Wait", "Rate", "Best when"],
          rows: [
            ["sfrxETH → frxETH (vault redeem)", "Immediate", "Vault exchange rate", "You want frxETH or will swap it"],
            ["frxETH → ETH via redemption queue", "Days to weeks (validator queues)", "Exactly 1:1, no slippage", "You are exiting a stake and can wait"],
            ["Sell frxETH/sfrxETH on a DEX", "Immediate", "Market price (may be < 1 ETH)", "You need ETH now and accept the discount"],
            ["Early cancellation (V1 queue)", "Immediate with fee", "Penalty (0.5% in V1)", "Only in the older queue; V2 has no early exit"]
          ]
        }
      },
      {
        h: "Why the ticket and not a simple withdraw",
        p: [
          "The queue exists to avoid a bank run on staked ETH: the protocol's ETH is in validators, and validators can only exit at a limited rate. A ticket NFT records your place in line and a timestamp, and is transferable; the queue pays earlier tickets first if ETH is temporarily short. That is why the wait is not a fixed number and why the app shows a 'waiting period' that tracks the beacon chain queues.",
          "If your sfrxETH sits on an L2 or in another protocol, the redemption queue still lives on Ethereum mainnet. Bridging or unwrapping from a lending market is a separate step with its own gas and delay. Before choosing, compare the queue wait with the current DEX discount: if frxETH trades at 0.997 ETH, selling now costs 0.3% and waits a minute; the queue pays 0.3% more for a wait measured in days."
        ],
        ul: [
          "<b>The vault has no cooldown; the queue does.</b> sfrxETH redeems to frxETH right away.",
          "<b>Rewards unlock over a cycle.</b> A redemption during a cycle gets the rate as of that moment.",
          "<b>Keep the ticket NFT safe.</b> It is the claim on the queued ETH; losing it loses the claim."
        ]
      }
    ],
    faq: [
      { q: "Is there a cooldown to withdraw sfrxETH?", a: "Not in the sfrxETH vault itself — redeeming shares returns frxETH immediately at the vault rate. The cooldown is in converting frxETH to ETH through Frax's redemption queue, which waits for the Ethereum validator exit queue." },
      { q: "How long does the Frax frxETH redemption queue take?", a: "It varies with the Ethereum Beacon chain entry and exit queues plus a governance delta factor. The Frax app shows the current waiting period; it has been around 11 days in quiet periods and near a month when the queues are busy." },
      { q: "Can I get ETH from frxETH immediately?", a: "Only by selling frxETH or sfrxETH on a DEX at the market price. The redemption queue is the 1:1 route and pays after the waiting period once the ticket NFT matures." },
      { q: "Is there an early exit fee from the Frax redemption queue?", a: "The older V1 queue allowed early cancellation for a 0.5% fee. The V2 queue removed early exit; you wait for maturity or use a DEX instead." }
    ],
    links: [
      { h: "/qa/crypto-lido-steth-withdrawal-queue-time.html", t: "Lido stETH withdrawal queue time", d: "The same validator-exit queue dynamics for Lido's stETH withdrawal." },
      { h: "/qa/crypto-rocketpool-reth-mint-pool-full.html", t: "Rocket Pool rETH mint pool full", d: "Another liquid-staking protocol whose exit path depends on the deposit pool." },
      { h: "/glossary/total-value-locked.html", t: "Total value locked, defined", d: "How staked ETH protocols account for ETH that is still in validators." }
    ]
  },

  /* ------------------------------------------------------------------ 34 */
  {
    slug: "crypto-solana-wormhole-ntt-transfer-stuck",
    group: "crypto",
    date: "2026-12-20",
    tag: "Wormhole · NTT",
    question: "Why is my Wormhole NTT token transfer stuck, and how do I release it from the queue?",
    shortQ: "Wormhole Native Token Transfers move a token through an NTT Manager with per-chain rate limits and a transceiver threshold; a transfer can wait in an outbound or inbound queue, need more attestations, or lack a relayer, and is released with completeOutboundQueuedTransfer or completeInboundQueuedTransfer after the rate-limit window",
    title: "Wormhole NTT Transfer Stuck: Queue, Rate Limit, Relayer | AutoCat",
    desc: "Wormhole NTT transfers are rate-limited per chain and need transceiver attestations. A stuck transfer is usually queued, below the threshold or waiting for a relayer, and completes after the window.",
    keywords: "wormhole ntt stuck, wormhole native token transfer pending, ntt rate limit queue, completeinboundqueuedtransfer, completeoutboundqueuedtransfer, wormholescan ntt, solana ntt transfer, transceiver attestation",
    lede: "Wormhole Native Token Transfers (NTT) is a framework for moving a token between chains without a wrapped pool. A source chain's NTT Manager burns or locks the token, transceivers attest to the message, and the destination NTT Manager mints or unlocks it after the threshold and its own inbound rate limit are satisfied. Any one of those stages can hold a transfer, and 'stuck' usually means a queue rather than a lost transfer.",
    short: [
      { b: "Rate limits queue transfers.", t: "Each chain's NTT Manager has an outbound and an inbound limit over a configurable window (24 hours by default). A transfer over the limit is queued if <code>shouldQueue</code> was set, and can be completed after the window expires." },
      { b: "A threshold of transceivers must attest.", t: "The destination manager waits for at least the configured threshold of transceivers to attest; a missing or unknown transceiver can leave a message below the threshold." },
      { b: "Completion is a separate call.", t: "Queued transfers are released with <code>completeInboundQueuedTransfer</code> (anyone can call) or <code>completeOutboundQueuedTransfer</code> (the sender), and an outbound queued transfer can be cancelled before release." }
    ],
    blocks: [
      {
        h: "The NTT stages a transfer passes",
        p: [
          "On the source chain the NTT Manager locks (if the token is native there) or burns the token. It checks the outbound rate limit: inside the capacity it proceeds, over capacity it queues when <code>shouldQueue</code> is true and otherwise reverts with <code>OutboundTransferRateLimited</code>. The message goes to every enabled transceiver; each wraps it in its own message format (the Wormhole transceiver publishes a VAA, custom transceivers use their own validators).",
          "On the destination the transceivers verify and deliver attestations to the NTT Manager, which waits for the threshold. Then the inbound rate limit is checked; a transfer over the inbound capacity is queued and emits <code>InboundTransferQueued</code>. Only after it is released does the manager mint or unlock and emit <code>TransferRedeemed</code>."
        ],
        code: {
          lines: [
            "// every NTT transfer that actually lands ends with an event:",
            "//   TransferSent (source) -> ... attestations ... -> TransferRedeemed (destination)",
            "// queued examples:",
            "//   OutboundTransferQueued  -> completeOutboundQueuedTransfer() after window",
            "//                              or cancelOutboundQueuedTransfer() to get tokens back",
            "//   InboundTransferQueued   -> completeInboundQueuedTransfer() after window",
            "//   InboundTransferStillQueued / OutboundQueuedTransferStillQueued: too early",
            "",
            "// EVM NTT Manager (ethers v6, simplified)",
            "await manager.completeInboundQueuedTransfer(digest);",
            "await manager.completeOutboundQueuedTransfer(queuedTransfer.transferSequence);",
            "",
            "// Solana NTT: release instructions are separate from ReceiveMessage;",
            "// revert_on_delay=false can leave a successful tx without mint/unlock",
            "// until ReleaseInboundMint / ReleaseInboundUnlock runs",
            "",
            "// check the operation on wormholescan.io by tx hash or emitter/sequence"
          ]
        }
      },
      {
        h: "Why a transfer is stuck",
        table: {
          head: ["Where it is stuck", "What to look for", "How to move it"],
          rows: [
            ["Source chain queued (outbound)", "OutboundTransferQueued event; rate-limit window running", "Wait for rateLimitDuration, then completeOutboundQueuedTransfer (or cancel to refund)"],
            ["Destination queued (inbound)", "InboundTransferQueued on the destination manager", "After the window anyone can call completeInboundQueuedTransfer"],
            ["No attestation yet", "Wormholescan shows the message but no VAA / transceiver attestations", "Wait for the guardian/transceiver network; check the transceiver is healthy"],
            ["Below threshold", "Some transceivers attested, fewer than the threshold", "Wait for the remaining transceiver; a misconfigured transceiver must be fixed by the NTT owner"],
            ["Relayer did not deliver", "VAA exists, destination tx never sent", "Submit the message manually to the destination transceiver (relay the VAA)"],
            ["Solana tx succeeded but no tokens", "ReceiveMessage ran, but release instruction did not (revert_on_delay=false)", "Call ReleaseInboundMint / ReleaseInboundUnlock for that message"]
          ]
        }
      },
      {
        h: "Checking the actual state before doing anything",
        p: [
          "Open Wormholescan and look up the transaction; NTT operations are identified by the NTT manager's emitter address and the message sequence, not just by the source tx hash. Confirm the source event (<code>TransferSent</code> or <code>OutboundTransferQueued</code>), whether a VAA exists and whether the destination has a <code>TransferRedeemed</code> or an <code>InboundTransferQueued</code> log. A target-chain transaction that succeeded is not proof of delivery if it only received the message and left the release for later.",
          "If the transfer is queued, the window is fixed by the manager's configuration and cannot be shortened; calling complete too early reverts with the StillQueued error. If it is waiting on a relayer, the message is already signed and safe — anyone can pay the destination gas to deliver it. A Solana transfer with <code>revert_on_delay=false</code> is the one case where the transaction is marked successful while the mint or unlock still needs a second instruction."
        ],
        ul: [
          "<b>Do not resend the transfer</b> while the first is queued or waiting for a relayer; you would burn or lock a second amount.",
          "<b>Anyone can complete an inbound queued transfer.</b> The sender does not need to be the destination caller.",
          "<b>An outbound queued transfer can be cancelled</b> before completion to get the locked or burned tokens back on the source chain."
        ]
      }
    ],
    faq: [
      { q: "Why is my Wormhole NTT transfer taking so long?", a: "NTT rate-limits transfers per chain. Over an outbound or inbound capacity the transfer is queued for the rate-limit window, and it also has to wait for the transceiver threshold and a relayer. A queued transfer is released with the complete instruction after the window." },
      { q: "How do I release an inbound queued NTT transfer?", a: "Once the rate-limit window expires, call completeInboundQueuedTransfer on the destination NTT Manager with the transfer's digest; anyone can call it, not only the recipient. Calling before the window reverts with InboundTransferStillQueued." },
      { q: "My Solana NTT transaction succeeded but no tokens arrived — why?", a: "On Solana the ReceiveMessage instruction can succeed while the mint or unlock is a separate release instruction (for example with revert_on_delay=false). Check for a later ReleaseInboundMint or ReleaseInboundUnlock, and run it if it is missing." },
      { q: "Can I cancel a queued NTT transfer?", a: "An outbound queued transfer can be cancelled by the sender, which returns the locked or burned tokens on the source chain. An inbound queued transfer cannot be cancelled; it can only be completed after the window." }
    ],
    links: [
      { h: "/qa/crypto-wormhole-vaa-redeem-not-found.html", t: "Wormhole VAA redeem not found", d: "The classic Wormhole bridge side of a missing VAA and a redemption that does not show." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "Lock-and-mint, burn-and-mint and native token transfers compared." },
      { h: "/qa/crypto-solana-to-base-usdc-cctp.html", t: "Solana to Base USDC via CCTP", d: "Another cross-chain token path with its own attestation and release steps." }
    ]
  },

  /* ------------------------------------------------------------------ 35 */
  {
    slug: "crypto-debridge-dln-order-cancel-refund",
    group: "crypto",
    date: "2026-12-20",
    tag: "deBridge · DLN",
    question: "How do I cancel an unfilled deBridge DLN order and get my refund?",
    shortQ: "A deBridge DLN order that no solver fills is cancelled on the destination chain by the order's destination authority; a cross-chain message then unlocks the source-chain funds back to the source authority in full, including fees",
    title: "deBridge DLN Order Cancel and Refund: How It Works | AutoCat",
    desc: "An unfilled deBridge DLN order is cancelled on the destination chain by the destination authority; a cross-chain message then unlocks the source-chain funds back to the source authority in full.",
    keywords: "debridge dln cancel order, debridge order stuck refund, debridge order cancelled claim, dln order id cancel-tx, debridge limit order unfilled, debridge sentordercancel, claimedordercancel, debridge refund time",
    lede: "deBridge's DLN is an intent-based bridge: your order locks the input token on the source chain and specifies an output token and recipient on the destination chain. A solver fills the output on the destination and later claims the locked input. If no solver fills the order — common with a limit order waiting on price — the order is cancelled on the destination chain, and the cancellation travels back across deBridge's messaging protocol to unlock your funds.",
    short: [
      { b: "Cancelling starts on the destination chain.", t: "Only the order's <code>dstChainOrderAuthorityAddress</code> can initiate cancellation, by sending a transaction on the destination chain (the chain in the order's <code>dstChainId</code>)." },
      { b: "The refund is unlocked on the source chain.", t: "The cancellation sends a cross-chain message; the source-chain contract unlocks the input amount to the <code>srcChainOrderAuthorityAddress</code> in full, including affiliate and protocol fees." },
      { b: "The cancel transaction costs a fee.", t: "The destination cancel transaction carries a deBridge message fee plus a small source-chain gas prepayment for the keeper; you need a little native token on the destination chain to send it." }
    ],
    blocks: [
      {
        h: "The order states from creation to refund",
        p: [
          "A DLN order moves through Created → Fulfilled → SentUnlock → ClaimedUnlock when a solver fills it. When nobody fills it, the other path is Created → OrderCancelled → SentOrderCancel → ClaimedOrderCancel. <code>OrderCancelled</code> is set on the destination chain by the destination order authority; <code>SentOrderCancel</code> means the cross-chain message is on its way to the source; <code>ClaimedOrderCancel</code> is the source chain paying the input back.",
          "The deBridge API gives you the exact transaction to send: <code>GET /v1.0/dln/order/:id/cancel-tx</code> returns <code>chainId</code>, <code>to</code>, <code>data</code>, <code>value</code>, <code>from</code> and <code>cancelBeneficiary</code>. The transaction must be sent to <code>chainId</code> (the destination chain) from the <code>from</code> address, and the refund goes to <code>cancelBeneficiary</code> on the source chain."
        ],
        code: {
          lines: [
            "// 1) fetch the cancel transaction for your order id",
            "GET https://dln.debridge.finance/v1.0/dln/order/<ORDER_ID>/cancel-tx",
            "// response:",
            "//   { chainId, to, data, value, from, cancelBeneficiary }",
            "",
            "// 2) on the DESTINATION chain, from the dstChainOrderAuthorityAddress:",
            "const tx = await signer.sendTransaction({",
            "  to: resp.to, data: resp.data, value: BigInt(resp.value),",
            "});",
            "await tx.wait();",
            "",
            "// 3) the message travels to the source chain; the locked input",
            "//    unlocks to cancelBeneficiary (= srcChainOrderAuthorityAddress)",
            "// states: OrderCancelled -> SentOrderCancel -> ClaimedOrderCancel",
            "// track: https://app.debridge.finance/ (order id) or the DLN API order status"
          ]
        }
      },
      {
        h: "Why an order can sit unfilled or a cancel fails",
        table: {
          head: ["Situation", "Why", "What to do"],
          rows: [
            ["Limit order not filled", "Market never reached the limit price; solvers make no profit", "Cancel on the destination chain and wait for the source unlock"],
            ["Cancel tx rejected from this wallet", "Sender is not the dstChainOrderAuthorityAddress", "Use the authority address chosen when the order was created"],
            ["Cancel tx sent on the wrong chain", "Transaction is for dstChainId, not the source chain", "Switch the wallet to the destination chain and resend"],
            ["Refund not yet on source chain", "The SentOrderCancel message is still in flight or waiting for a keeper", "Wait and check the order state; the message needs the source-chain gas prepayment"],
            ["Value too low", "The cancel transaction includes the deBridge fee and source gas prepayment", "Keep a little native token on the destination chain to cover it"],
            ["Order already Fulfilled", "A solver filled it while you were cancelling", "The cancel cannot proceed; the output is at the recipient"]
          ]
        }
      },
      {
        h: "Timing, fees and what comes back",
        p: [
          "The source amount returned is the full locked input, including the affiliate fee and protocol fee that were reserved when the order was created. The destination-chain cancel transaction costs gas on that chain plus the deBridge message fee and the source-chain gas prepayment included in <code>value</code>; those are costs of cancelling, not a haircut on your refund.",
          "The refund is not instant: after the destination transaction confirms, the cross-chain message has to be delivered to the source chain, and then the source contract releases the input to the beneficiary. If you created the order from the deBridge app, the app uses your connected address as both authorities and typically offers a cancel button that builds this transaction for you. For orders created programmatically, save the <code>orderId</code>, the two authority addresses and the source/destination chain ids — without the destination authority no one can cancel on your behalf."
        ],
        ul: [
          "<b>Cancel on the destination chain</b>, not the source chain.",
          "<b>Refund goes to the source authority address</b> set at creation; if that is a contract, it must be able to receive the token.",
          "<b>Check the order state</b> before retrying: OrderCancelled is not the same as ClaimedOrderCancel."
        ]
      }
    ],
    faq: [
      { q: "How do I cancel a deBridge DLN order?", a: "Call the deBridge API's cancel-tx endpoint for the order id, then send the returned transaction on the destination chain from the order's destination order authority address. A cross-chain message then unlocks the source funds." },
      { q: "How long does a deBridge cancel refund take?", a: "After the destination cancel transaction confirms, the cancellation message has to reach the source chain and release the funds. That usually takes minutes but depends on the message being delivered; check the order state for ClaimedOrderCancel." },
      { q: "Do I lose fees when a deBridge order is cancelled?", a: "No. The locked input on the source chain is returned in full, including the affiliate and protocol fees reserved at creation. You do pay the destination-chain gas and the cancel message fee to send the cancellation." },
      { q: "Who can cancel a deBridge DLN order?", a: "Only the dstChainOrderAuthorityAddress named when the order was created, sending the cancel transaction on the destination chain. A programmatic order must store that address, or the order cannot be cancelled." }
    ],
    links: [
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How intent-based bridges like DLN differ from lock-and-mint bridges." },
      { h: "/qa/crypto-jumper-lifi-bridge-route-failed.html", t: "Jumper / LI.FI bridge route failed", d: "The aggregator-side counterpart when a cross-chain route fails before an order is created." },
      { h: "/qa/crypto-across-bridge-relayer-fill-delay.html", t: "Across bridge relayer delay", d: "Another intent-style bridge where a relayer fills the destination and the source settlement waits." }
    ]
  }
];
