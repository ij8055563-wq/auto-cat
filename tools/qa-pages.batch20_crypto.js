#!/usr/bin/env node
/* =====================================================================
   Batch 20c (2026-12-20): fifteen crypto answers — Bitcoin min relay
   fee, unconfirmed UTXOs, Bitcoin Core wallet loading, the 546-sat dust
   limit, USDT's zero-approval rule, Uniswap STF, insufficient liquidity,
   fee-on-transfer tokens, ERC-4337 AA21 prefund, nonce too high, source
   verification, Arbitrum retryable tickets, OP Stack deposits, Polygon
   PoS withdrawal checkpoints and Binance exchange filters.
   ===================================================================== */
"use strict";

module.exports = [
  /* ------------------------------------------------------------------ 21 */
  {
    slug: "crypto-bitcoin-min-relay-fee-not-met",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · Fees",
    question: "Why does my Bitcoin transaction fail with 'min relay fee not met'?",
    shortQ: "Bitcoin nodes refuse to relay a transaction whose fee rate is below their minimum relay fee, usually 1 sat/vB on the default node but higher on many nodes; raise the fee rate, or if the transaction was already broadcast, bump it with RBF or CPFP",
    title: "Bitcoin min relay fee not met: Why and How to Fix | AutoCat",
    desc: "A Bitcoin node rejects a transaction whose fee rate sits under its minimum relay fee. Raise the fee rate, or if it was already broadcast, bump it with RBF or CPFP.",
    keywords: "min relay fee not met bitcoin, bitcoin transaction min relay fee, bitcoin fee rate rejected, bitcoin mempool minimum fee, rbf bump fee, cpfp bitcoin stuck, bitcoin node rejects transaction fee",
    lede: "A Bitcoin node will not relay a transaction that pays too little per virtual byte. The rule is called the minimum relay fee, and it is a policy of the node, not a consensus rule: the default is 1 satoshi per virtual byte, but a node under load, or the sender's own node with a higher setting, can demand more. When the wallet's proposed transaction does not clear that bar, the node returns 'min relay fee not met' and nothing reaches the mempool.",
    short: [
      { b: "The fee rate is below the node's floor.", t: "The error compares the transaction's fee rate in satoshis per virtual byte with the node's minimum relay fee and rejects anything lower." },
      { b: "The floor is not the same everywhere.", t: "Bitcoin Core's default is 1 sat/vB, but a mempool that is full raises the effective minimum, and many nodes run higher settings." },
      { b: "If it is already out, bump it.", t: "A transaction already in the mempool can be replaced by a higher-fee version with RBF, or a child transaction can pay for it with CPFP." }
    ],
    blocks: [
      {
        h: "What the error line actually says",
        p: [
          "A Bitcoin Core node prints the required and offered fee rates side by side, in satoshis per 1,000 virtual bytes: for example <code>min relay fee not met, 141 < 141</code> is a boundary case while <code>min relay fee not met, 120 < 141</code> is clearly under. A wallet that talks to its own node can hit the floor even with the default 1 sat/vB when the node's mempool minimum fee has risen above it."
        ],
        code: {
          lines: [
            "# ask a node what it considers a sensible fee rate right now",
            "bitcoin-cli estimatesmartfee 2",
            "bitcoin-cli getmempoolinfo | grep -E 'mempoolminfee|minrelaytxfee'",
            "",
            "# a raw transaction's fee rate is its fee divided by its vsize:",
            "#   fee = sum(inputs) - sum(outputs)",
            "#   rate = fee / vsize   (sat/vB)",
            "",
            "# when the mempool minimum is above 1 sat/vB, the default floor is not enough"
          ]
        }
      },
      {
        h: "Fixing a transaction that has not been broadcast",
        p: [
          "If the transaction never reached a mempool, the fix is to rebuild it with a higher fee rate. Most wallets have a fee-rate slider or a priority setting; set it at or above the node's mempool minimum. A transaction that came from a service or an exchange may need to be replaced there rather than in a wallet.",
          "The fee is not a fixed amount: a transaction with more inputs is larger and needs more satoshis to reach the same rate. A wallet that uses a fixed fee in satoshis rather than a rate can produce a transaction that is below the floor when the input count grows."
        ],
        table: {
          head: ["Situation", "What works", "What does not"],
          rows: [
            ["Not yet broadcast", "Rebuild at a higher fee rate in the wallet", "Retrying the same raw transaction"],
            ["Asked an exchange to send", "Exchange's own fee setting or support", "A local wallet bump, because you do not have the key"],
            ["Already in the mempool", "RBF replace with a higher fee or CPFP child", "Waiting, if the transaction is below the mempool minimum"],
            ["Fee fixed in satoshis", "Convert to a rate and account for the vsize", "Assuming 1 sat/vB is always accepted"]
          ]
        }
      },
      {
        h: "Bumping a transaction that is already out there",
        p: [
          "If your transaction is already in a mempool but moving slowly, Bitcoin Core's wallet can replace it with a higher-fee version using <code>bumpfee</code>, which relies on opt-in replace-by-fee. If the transaction did not signal RBF, a child transaction that spends its change output with a large fee (child-pays-for-parent) can push a miner to include both."
        ],
        ul: [
          "<b>Check the mempool minimum, not just the default.</b> getmempoolinfo shows the fee a node will relay right now.",
          "<b>Think in sat/vB.</b> A fee that clears the floor for a small transaction may not clear it for a larger one.",
          "<b>Use RBF or CPFP for a stuck one.</b> A transaction already below the relay floor needs a replacement, not more waiting."
        ],
        warn: "RBF only works when the original transaction signalled replaceability or when the replacement pays the required fee increase. A transaction sent by an exchange often cannot be bumped from your wallet."
      }
    ],
    faq: [
      { q: "What is the Bitcoin minimum relay fee?", a: "It is the fee rate a node requires before it will relay a transaction, measured in satoshis per virtual byte. Bitcoin Core's default is 1 sat/vB, but a node or mempool configuration can require more." },
      { q: "Why does it say min relay fee not met when I set 1 sat/vB?", a: "The node's effective minimum is above 1 sat/vB, often because its mempool is near full. Check getmempoolinfo for mempoolminfee and resend at a higher fee rate." },
      { q: "Can I fix a min relay fee error on a transaction already sent?", a: "If it reached a mempool it can be replaced with RBF by a higher-fee version, or sped up with a CPFP child transaction. If it was never broadcast, rebuild it at a higher fee rate." },
      { q: "Does a higher fee always get relayed?", a: "It has to clear the node's minimum relay fee for its size and then compete with other transactions in the mempool. Above the floor, the fee rate decides how quickly a miner includes it." }
    ],
    links: [
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to replace a stuck transaction with a higher-fee version that signals RBF." },
      { h: "/qa/crypto-exodus-wallet-high-btc-fee.html", t: "Exodus wallet and the BTC fee", d: "Why a wallet quotes a higher fee and how fee rate and transaction size interact." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "What to do when a transaction has been broadcast but no block includes it." }
    ]
  },

  /* ------------------------------------------------------------------ 22 */
  {
    slug: "crypto-bitcoin-insufficient-funds-unconfirmed-utxo",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · UTXOs",
    question: "Why does my Bitcoin wallet say 'Insufficient funds' when I have enough balance?",
    shortQ: "A Bitcoin wallet can only spend UTXOs that are confirmed and not already reserved; coins from an unconfirmed incoming transaction, change from a pending spend, or UTXOs locked by another pending transaction are not spendable yet, and the fee can push a near-total send over the line",
    title: "Bitcoin Insufficient Funds Despite Balance: Unconfirmed UTXOs | AutoCat",
    desc: "A Bitcoin balance includes unconfirmed coins and coins committed to pending transactions. Those UTXOs cannot be spent again, so a send fails with insufficient funds until they confirm or unlock.",
    keywords: "bitcoin insufficient funds despite balance, bitcoin unconfirmed utxo, bitcoin wallet insufficient funds, bitcoin pending change spendable, bitcoin coin selection insufficient funds, bitcoin balance but cannot send",
    lede: "A Bitcoin wallet does not hold an account balance the way a bank does. It holds a set of unspent transaction outputs, UTXOs, each with a confirmation count and a status. The number on the wallet's home screen may add up every UTXO, including ones that have arrived but have not confirmed, change from a transaction still in the mempool, or coins already committed to another pending send.",
    short: [
      { b: "Balance is not spendable balance.", t: "A wallet total can include unconfirmed incoming coins and change from pending transactions, none of which can be selected for a new send." },
      { b: "Pending change is reserved.", t: "When you send BTC, the change output is part of the same pending transaction; until it confirms or the transaction is replaced, the wallet will not spend it again." },
      { b: "The fee is part of the shortfall.", t: "Sending the whole displayed balance fails because the network fee has to come out of the same UTXOs; use a send-max or subtract-fee option." }
    ],
    blocks: [
      {
        h: "Why the wallet shows a balance it will not spend",
        table: {
          head: ["Coin state", "Counted in the total", "Can be spent now", "How to fix"],
          rows: [
            ["Confirmed UTXO", "Yes", "Yes", "Nothing"],
            ["Unconfirmed incoming", "Yes", "Usually no", "Wait for a confirmation, or ask the sender to bump the fee"],
            ["Change from a pending transaction", "Yes, in the pending row", "No", "Wait for the transaction to confirm"],
            ["UTXO reserved by another pending send", "Yes", "No", "Cancel or replace the earlier transaction"],
            ["Dust output", "Maybe", "No, uneconomical", "Add it to the fee or leave it"],
            ["All of the balance without room for the fee", "Yes", "Not all of it", "Use send-max or lower the amount by the fee"]
          ]
        }
      },
      {
        h: "Checking the UTXOs from Bitcoin Core or a wallet",
        p: [
          "A full node shows each UTXO and its confirmations directly. A wallet's own coin list does the same in its interface; what matters is the sum of confirmed and unlocked UTXOs, not the headline balance."
        ],
        code: {
          lines: [
            "# every unspent output with confirmations",
            "bitcoin-cli listunspent 0 | jq '.[] | {address, amount, confirmations, spendable}'",
            "",
            "# what is confirmed and available in the wallet",
            "bitcoin-cli getbalances | jq '.mine'",
            "",
            "# transactions still in the mempool and the change they hold",
            "bitcoin-cli listtransactions '*' 10 | jq '.[] | {txid, confirmations, category, amount}'"
          ]
        }
      },
      {
        h: "How to send when the balance is mostly unconfirmed",
        p: [
          "If the incoming coins are unconfirmed but appear in your wallet, wait for the next block or two, or ask the sender to bump the fee. A transaction that pays a reasonable fee confirms in the next block in normal conditions.",
          "If you need to send everything, choose the wallet's send-max or 'subtract fee from amount' option. Otherwise the wallet will try to send the whole balance and then fail because the fee is left unpaid. With coin control, you can also choose which UTXOs to spend and avoid the locked ones."
        ],
        ul: [
          "<b>Look at confirmations.</b> A zero-confirmation balance is real but not yet spendable in most wallets.",
          "<b>Use send max for a sweep.</b> The fee has to come from somewhere in the same UTXO set.",
          "<b>Do not double-spend change.</b> A pending change output is spent only by the transaction that created it."
        ],
        note: "An exchange's 'available' balance is usually what it will let you withdraw; your on-chain wallet's balance is not the same as that number."
      }
    ],
    faq: [
      { q: "Why does my Bitcoin wallet say insufficient funds when I see a balance?", a: "The displayed balance includes coins that are not spendable now: unconfirmed incoming transactions, change from pending sends, and UTXOs already reserved by another pending transaction. Only confirmed, unlocked UTXOs can be selected." },
      { q: "Can I spend an unconfirmed Bitcoin transaction?", a: "Some wallets allow spending an unconfirmed output, but most wait for at least one confirmation. A miner may also refuse to include a chain of unconfirmed parents if fees are low." },
      { q: "Why can't I send my whole balance?", a: "The network fee must be paid from the same UTXOs, so the amount sent plus the fee can exceed the balance. Use a send-max option that subtracts the fee from the amount." },
      { q: "How long until my balance becomes spendable?", a: "Until the incoming transaction is included in a block. In normal conditions that is the next block or two, but a low-fee transaction can wait in the mempool for longer." }
    ],
    links: [
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck unconfirmed", d: "Why a transaction stays unconfirmed and how to get it mined." },
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to replace a pending outgoing transaction to free its reserved UTXOs." },
      { h: "/qa/crypto-exodus-wallet-high-btc-fee.html", t: "Exodus wallet and the BTC fee", d: "How wallet fee settings interact with the fee paid and the balance left." }
    ]
  },

  /* ------------------------------------------------------------------ 23 */
  {
    slug: "crypto-bitcoin-core-wallet-not-loaded-rescan",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin Core · Wallets",
    question: "Why does Bitcoin Core say 'Wallet file not found', or need a rescan or reindex?",
    shortQ: "Bitcoin Core loads wallets explicitly since version 0.21, so a wallet directory moved or not listed is invisible until you load it; a wallet restored from backup needs rescanblockchain or a full reindex to show transactions from before the restore",
    title: "Bitcoin Core Wallet File Not Found, Rescan and Reindex | AutoCat",
    desc: "Bitcoin Core loads wallets by name, not automatically. A moved or unlisted wallet file gives Wallet file not found, and a restored wallet needs rescanblockchain or a reindex to recover its history.",
    keywords: "bitcoin core wallet file not found, bitcoin core loadwallet, bitcoin core rescanblockchain, bitcoin core reindex, bitcoin wallet.dat restore, bitcoin core wallet not loaded, bitcoin core listwalletdir",
    lede: "Bitcoin Core's wallet is a separate file, wallet.dat, stored in a wallet directory. Since version 0.21 the node does not load every wallet it finds; it loads only the wallet names you tell it to. A backup restored into the directory, a node started with a different datadir, or an upgrade from an older layout therefore looks like a missing wallet even when the file is sitting right there.",
    short: [
      { b: "Wallets are loaded by name.", t: "Use listwalletdir to see the wallet files the node knows and loadwallet to load one; a file in the directory that is not loaded does not appear in listwallets." },
      { b: "A restored wallet needs a rescan.", t: "After restoring wallet.dat, the wallet knows its keys but not the transactions that used them; rescanblockchain walks the chain and fills in the history." },
      { b: "A broken index needs a reindex.", t: "If the node cannot start or says the block index is corrupt, reindex rebuilds the chain state from the blocks already on disk." }
    ],
    blocks: [
      {
        h: "Finding and loading a wallet",
        p: [
          "The node looks in <code>~/.bitcoin/wallets</code> by default (or the datadir set with <code>-datadir</code>). The wallet may sit as a directory named after the wallet or as a <code>wallet.dat</code> inside it. <code>listwalletdir</code> lists what the node sees."
        ],
        code: {
          lines: [
            "# what wallet files does this node see?",
            "bitcoin-cli listwalletdir",
            "",
            "# load one by name",
            "bitcoin-cli loadwallet \"my-wallet\"",
            "",
            "# what is loaded right now",
            "bitcoin-cli listwallets",
            "",
            "# stop the node cleanly before copying or restoring wallet.dat",
            "bitcoin-cli stop"
          ]
        }
      },
      {
        h: "Rescan or reindex: which one you need",
        table: {
          head: ["Problem", "Command", "What it does", "How long"],
          rows: [
            ["Restored wallet shows no history", "rescanblockchain", "Walks the block chain and rebuilds the wallet's transaction list", "Minutes to hours, depending on chain size and start height"],
            ["Wallet restored from an old backup", "rescanblockchain start_height", "Starts scanning from the block before the first transaction", "Shorter than a full rescan"],
            ["Node will not start, block index corrupt", "bitcoind -reindex", "Rebuilds the block index and chain state from blocks on disk", "Hours on a full node"],
            ["Old wallet.dat from pre-0.13", "upgradewallet", "Converts the old wallet format to the current one", "Seconds"]
          ]
        }
      },
      {
        h: "What the error message can mean",
        p: [
          "<code>Wallet file not found</code> is usually a name or datadir mismatch: the node was started with a different data directory, or the wallet directory was moved. Check <code>bitcoin-cli getblockchaininfo | grep datadir</code> or the node's config file before assuming the file is lost.",
          "If the node was interrupted while writing, the wallet directory may contain a <code>wallet.dat.bak</code> or a <code>database</code> folder in a bad state. Stop the node and restore the last good backup before starting again; do not delete the directory until a copy is safe."
        ],
        ul: [
          "<b>Back up wallet.dat and the keypool.</b> A backup made before many addresses were generated may not include later keys.",
          "<b>Stop the node before copying the wallet.</b> Copying a live wallet can produce a corrupt database.",
          "<b>Use rescanblockchain, not reindex, for a restored wallet.</b> Reindex rebuilds the node's chain state; it is not what recovers wallet history."
        ],
        warn: "A wallet.dat backup is only as good as its encryption. If you set a passphrase, the backup is useless without it; keep the passphrase somewhere separate and offline."
      }
    ],
    faq: [
      { q: "Why does Bitcoin Core say wallet file not found when wallet.dat exists?", a: "Bitcoin Core loads wallets by name from its configured wallet directory, not every wallet it finds. Check listwalletdir, load the wallet with loadwallet, and confirm the node uses the datadir where the file sits." },
      { q: "How do I restore a Bitcoin Core wallet from a backup?", a: "Stop the node, put the backup wallet.dat in the wallet directory (or restore the wallet folder), start the node, load the wallet, and run rescanblockchain to rebuild its transaction history." },
      { q: "What is the difference between rescanblockchain and reindex?", a: "rescanblockchain rebuilds a single wallet's transaction history by walking the chain. reindex rebuilds the node's block index and chain state; it is for a corrupt node database, not for a restored wallet." },
      { q: "How long does a Bitcoin Core rescan take?", a: "It depends on the chain height and the start height you give. Scanning from the wallet's first transaction is much faster than scanning from genesis, which can take hours on a full node." }
    ],
    links: [
      { h: "/qa/crypto-electrum-wallet-server-not-connected.html", t: "Electrum server not connected", d: "The lightweight wallet alternative when a full Bitcoin Core node is too heavy." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck", d: "What a restored or reindexed wallet should show for a transaction still pending." },
      { h: "/qa/crypto-exodus-wallet-high-btc-fee.html", t: "Exodus wallet and the BTC fee", d: "How wallet fee behaviour differs between desktop wallets and a full node." }
    ]
  },

  /* ------------------------------------------------------------------ 24 */
  {
    slug: "crypto-btc-dust-limit-546-sat",
    group: "crypto",
    date: "2026-12-20",
    tag: "Bitcoin · Dust",
    question: "Why does Bitcoin reject or refuse to send an output below the 546-satoshi dust limit?",
    shortQ: "An output so small that spending it would cost more than it is worth is dust; standard Bitcoin Core policy rejects dust outputs, and while 546 satoshis is the classic threshold for a P2PKH output, SegWit and Taproot outputs have lower limits and wallets fold the leftover into the fee",
    title: "Bitcoin Dust Limit 546 Satoshis: Why Outputs Are Rejected | AutoCat",
    desc: "A Bitcoin output below the dust limit costs more to spend than it is worth. Standard policy rejects it, with 546 sats for P2PKH and lower thresholds for SegWit and Taproot outputs.",
    keywords: "bitcoin dust limit 546, bitcoin dust output rejected, bitcoin 546 satoshis, bitcoin dust threshold segwit taproot, bitcoin transaction dust error, bitcoin small output fee, bitcoin dust policy",
    lede: "Every Bitcoin output creates a future input, and spending that input costs a fee. If an output is worth less than the fee to spend it, it is 'dust' — a coin nobody will rationally spend. Bitcoin nodes therefore apply a dust policy: an output below the threshold for its script type is not relayed as a standard transaction, and the wallet has to either raise the amount or leave that value to the miner as fee.",
    short: [
      { b: "Dust is an output not worth spending.", t: "The dust limit is the value below which an output's future spend fee would exceed the output itself; standard nodes refuse to relay such an output." },
      { b: "The number depends on the output type.", t: "The classic 546 satoshis is for a P2PKH (legacy) output; a native SegWit P2WPKH output has a lower limit around 294 satoshis, and Taproot around 330." },
      { b: "Wallets fold it into the fee.", t: "When change would be dust, a wallet drops the change output and adds the amount to the fee instead of creating an unspendable coin." }
    ],
    blocks: [
      {
        h: "Dust thresholds by output type",
        table: {
          head: ["Output script", "Address form", "Typical dust limit", "Why it differs"],
          rows: [
            ["P2PKH", "1...", "546 satoshis", "Legacy input is large, so the future spend costs more"],
            ["P2SH", "3...", "540 satoshis", "Wrapped SegWit input size"],
            ["P2WPKH", "bc1q... (SegWit v0)", "294 satoshis", "Smaller signature and witness discount"],
            ["P2WSH", "bc1q... (script hash)", "330 satoshis", "Witness script spending path"],
            ["P2TR", "bc1p... (Taproot)", "330 satoshis", "Schnorr key-path spend"]
          ]
        }
      },
      {
        h: "How the limit is computed",
        p: [
          "Bitcoin Core computes dust as the cost of the input needed to spend the output plus the output itself, at a default dust relay fee of 3 satoshis per virtual byte. A P2PKH output is larger and its input is about 148 vbytes, so the arithmetic lands on 546 satoshis; a P2WPKH output has a smaller input (about 68 vbytes) and lands near 294."
        ],
        code: {
          lines: [
            "# what a node will accept is governed by its dust policy",
            "bitcoin-cli getmempoolinfo | grep -E 'dust|minrelay'",
            "",
            "# in a raw transaction, a change output below dust is usually dropped:",
            "#   inputs     1.00000000 BTC",
            "#   payment    0.99990000 BTC",
            "#   fee        0.00010000 BTC",
            "#   leftover   0.00000100 BTC  (100 sat) -> dust, goes into the fee",
            "",
            "# an explicit OP_RETURN output is exempt from the dust limit",
            "# because it is provably unspendable and never creates a UTXO"
          ]
        }
      },
      {
        h: "Where dust shows up in practice",
        p: [
          "Sending a 'test' amount of a few hundred satoshis to a legacy address, sweeping many tiny UTXOs, or a service that pays small amounts to a bc1p address can each produce a dust error. The fix on a send is to increase the amount, or to use an address type with a lower threshold; the fix on a sweep is to consolidate the small UTXOs into one output and accept that some value goes to fees.",
          "A wallet that tries to send 'the rest' after subtracting a fee often finds that the remainder is below the threshold for the destination's script type. Instead of creating a dust output, it adds the remainder to the miner fee, which is why the fee shown can be slightly higher than expected."
        ],
        ul: [
          "<b>Never force a dust output.</b> Standard nodes will not relay it, and a miner that does include it creates a coin nobody can afford to spend.",
          "<b>Consolidate small UTXOs when fees are low.</b> One larger output is cheaper to spend later than many tiny ones.",
          "<b>OP_RETURN is not a payment.</b> It carries data and burns the amount, which is why it is exempt from the dust rule."
        ],
        note: "The thresholds above are Bitcoin Core's standard-policy values. A non-standard miner could include a smaller output in a block, but ordinary wallets and nodes will not relay it."
      }
    ],
    faq: [
      { q: "What is the Bitcoin dust limit?", a: "It is the value below which an output costs more to spend than it is worth, so standard nodes will not relay it. Bitcoin Core's default threshold is 546 satoshis for a P2PKH output and lower for SegWit and Taproot outputs." },
      { q: "Why is the dust limit 546 satoshis?", a: "Bitcoin Core adds the size of the output and the input that will spend it, priced at its default dust relay fee of 3 sat/vB. For a legacy P2PKH output and input that arithmetic gives 546 satoshis." },
      { q: "Why did my wallet increase the fee instead of giving me change?", a: "The change would have been below the dust limit for its output type. Rather than create an unspendable output, the wallet drops it and adds the amount to the transaction fee." },
      { q: "Can I still spend a dust UTXO?", a: "You can include it in a transaction, but the input fee is usually larger than the value, so it makes sense only when consolidating many UTXOs or when fees are very low. Most wallets simply skip dust outputs." }
    ],
    links: [
      { h: "/qa/crypto-btc-ordinals-brc20-dust-utxo.html", t: "Ordinals and dust UTXOs", d: "How ordinal inscriptions create small UTXOs and why they get stuck." },
      { h: "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html", t: "Bitcoin transaction stuck", d: "What happens to a transaction with too small a fee and how to bump it." },
      { h: "/qa/crypto-btc-rbf-replace-by-fee-stuck.html", t: "Bitcoin RBF replace-by-fee", d: "How to replace a pending transaction that paid too little." }
    ]
  },

  /* ------------------------------------------------------------------ 25 */
  {
    slug: "crypto-ethereum-usdt-approve-zero-first",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · USDT approvals",
    question: "Why does USDT on Ethereum require resetting approval to 0 before changing it?",
    shortQ: "The original Tether USD contract reverts approve(spender, amount) when the existing allowance is not zero, a guard against the approve race; you must approve 0 first and then approve the new amount, while newer tokens such as USDC allow a direct overwrite",
    title: "Why USDT approve() Requires Resetting to Zero First | AutoCat",
    desc: "Tether's original Ethereum contract reverts approve(spender, amount) when the current allowance is non-zero. Approve 0 first, then the new amount; newer tokens like USDC allow a direct overwrite.",
    keywords: "usdt approve zero first, tether approve reset to 0, erc20 approve race condition, usdt approve not working, usdt change allowance, usdc approve overwrite, erc20 increaseAllowance usdt",
    lede: "Most ERC-20 tokens let you call <code>approve(spender, amount)</code> at any time and simply overwrite the old allowance. Tether's original USDT contract on Ethereum does not. Its <code>approve</code> function checks that the current allowance is zero before it will set a new value, so changing an allowance from 100 to 200 requires two transactions: approve 0, then approve 200.",
    short: [
      { b: "USDT's approve has a zero guard.", t: "The Tether USD contract reverts when approve is called with a non-zero new value while the existing allowance is also non-zero." },
      { b: "Approve 0 first, then the amount.", t: "An approve of 0 clears the allowance and is allowed from any value; after it confirms, the approve of the new amount passes the check." },
      { b: "USDC and newer tokens do not need it.", t: "Most newer ERC-20 contracts allow a direct overwrite and some offer increaseAllowance and decreaseAllowance for safer adjustments." }
    ],
    blocks: [
      {
        h: "The line in the Tether contract",
        p: [
          "The original USDT token code is a fork of an early ERC-20 implementation. Its <code>approve</code> begins with a check that rejects a change from one non-zero value to another non-zero value, then emits an <code>Approval</code> event. The check is there to close a known race: if a spender can spend the old allowance before the new one lands, they can spend both."
        ],
        code: {
          lines: [
            "// the guard in the original Tether USD contract (paraphrased)",
            "function approve(address _spender, uint _value) public {",
            "  // the important line:",
            "  require(!((_value != 0) && (allowed[msg.sender][_spender] != 0)));",
            "  allowed[msg.sender][_spender] = _value;",
            "  Approval(msg.sender, _spender, _value);",
            "  return true;",
            "}",
            "",
            "// so this sequence works:",
            "// 1. usdt.approve(spender, 0)",
            "// 2. usdt.approve(spender, newAmount)",
            "",
            "// and this reverts when the old allowance is not zero:",
            "// usdt.approve(spender, newAmount)"
          ]
        }
      },
      {
        h: "Checking the current allowance before approving",
        p: [
          "Read <code>allowance(owner, spender)</code> on the USDT contract first. If it is zero, a single approve of the new amount works. If it is already the exact amount you want, no transaction is needed. Anything else needs the two-step reset."
        ],
        table: {
          head: ["Token", "Direct overwrite", "Increase / decrease helpers", "What to do"],
          rows: [
            ["USDT (original Ethereum contract)", "No", "increaseApproval / decreaseApproval exist on some versions", "approve 0, then approve new amount"],
            ["USDC", "Yes", "Yes", "Approve the new amount in one transaction"],
            ["DAI", "Yes, when the old allowance is zero or the new amount is exact", "No, DAI uses approve with a zero check too in some versions", "Check the contract; DAI's approve allows reset to 0 or the same value"],
            ["Newer ERC-20 tokens", "Usually", "Often", "Read the contract or try the direct approve"]
          ]
        }
      },
      {
        h: "Why a wallet shows two approval prompts",
        p: [
          "When a dApp detects a non-zero USDT allowance and the user asks to change it, a well-built interface sends two transactions: approve 0 and approve the new amount. Some still send only the direct approve, which reverts with no useful message because the contract's <code>require</code> has none.",
          "The safest pattern for a large spender is to approve only the amount needed for the current transaction, or to revoke when finished. Unlimited approval to a contract that is later exploited gives an attacker the whole balance."
        ],
        ul: [
          "<b>Check allowance first.</b> A read of allowance costs nothing and tells you whether the reset is needed.",
          "<b>Wait for approve 0 to confirm.</b> Both transactions sent at once can be mined out of order and the second still fails.",
          "<b>Revoke when done.</b> Approvals you no longer need can be set back to zero."
        ],
        warn: "An unlimited USDT approval to a contract is a standing claim on your balance. Only approve contracts you trust and revoke approvals you no longer use."
      }
    ],
    faq: [
      { q: "Why does USDT approve fail with a revert?", a: "The original Tether contract reverts when approve is called with a non-zero amount while the existing allowance is also non-zero. Approve 0 first, wait for it to confirm, then approve the new amount." },
      { q: "Do I need to approve 0 for USDC too?", a: "No. USDC and most newer ERC-20 contracts allow a direct overwrite of the allowance, so a single approve of the new amount works. Only tokens with the old guard need the reset." },
      { q: "Can I use increaseAllowance on USDT?", a: "Some builds of the Tether token expose increaseApproval and decreaseApproval, which avoid the zero check. If the contract has them, they adjust the allowance in one transaction; otherwise use approve 0 then approve the new amount." },
      { q: "Is approving the maximum amount safe?", a: "It is convenient but risky: if the spender contract is later exploited, it can take the full allowance. Approve the amount you need or revoke the approval after the transaction." }
    ],
    links: [
      { h: "/qa/crypto-approve-unlimited-token-allowance-revoke.html", t: "Unlimited token allowance and revoke", d: "How an unlimited approval becomes a risk and how to revoke it." },
      { h: "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", t: "ERC-20 transferFrom allowance", d: "What the allowance error means when a spender tries to move more than approved." },
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "What an ERC-20 approval actually grants and who can use it." }
    ]
  },

  /* ------------------------------------------------------------------ 26 */
  {
    slug: "crypto-uniswap-v3-stf-transfer-from-failed",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Uniswap V3",
    question: "Why does a Uniswap V3 swap revert with 'TransferHelper: TRANSFER_FROM_FAILED' or 'STF'?",
    shortQ: "STF means the router's safe transfer from failed, so the router could not pull the input token from your wallet: the allowance is too small or expired, the balance is short, the approval went to a different router, or the token is non-standard or blacklisted",
    title: "Uniswap V3 STF TransferHelper TRANSFER_FROM_FAILED | AutoCat",
    desc: "STF is Uniswap's short revert when the router cannot pull your input tokens. Check the allowance and its spender, the balance, the Permit2 expiry and whether the token is standard.",
    keywords: "uniswap stf error, transferhelper transfer_from_failed, uniswap v3 stf revert, swaprouter02 stf, uniswap allowance expired, permit2 allowance expired, uniswap swap failed transfer from",
    lede: "Uniswap V3's router moves your input token with a helper called <code>TransferHelper.safeTransferFrom</code>. That helper calls the token's <code>transferFrom</code> and checks that it succeeded, reverting with the short string <code>STF</code> when it did not. On the newer SwapRouter02 the same failure can appear as <code>AllowanceExpired</code> from Permit2. The message is terse because it is meant to save gas, so the cause has to be read from the wallet and the token contract.",
    short: [
      { b: "STF means the pull failed.", t: "The router asked the token contract to move your tokens into the pool and the token refused or returned false." },
      { b: "The usual causes are allowance and balance.", t: "An allowance smaller than the swap, an expired Permit2 signature, or a balance lower than the amount are the most common reasons." },
      { b: "Check which contract you approved.", t: "Each Uniswap router version has its own address; an approval given to one router does not cover another, and Permit2 uses a separate allowance." }
    ],
    blocks: [
      {
        h: "Where the error comes from",
        p: [
          "In Uniswap V3's <code>SwapRouter</code>, the exact-input path calls <code>TransferHelper.safeTransferFrom(tokenIn, msg.sender, pool, amountIn)</code>. The helper treats a revert or a <code>false</code> return from the token as failure and reverts with <code>STF</code>. The exact-output path uses the same helper and the same string. SwapRouter02 routes transfers through Permit2, which raises its own errors such as <code>AllowanceExpired</code> or <code>InsufficientAllowance</code>."
        ],
        code: {
          lines: [
            "// Uniswap V3 SwapRouter (simplified)",
            "function exactInputSingle(params) external payable returns (uint256 amountOut) {",
            "  // pulls the input token from the caller:",
            "  TransferHelper.safeTransferFrom(",
            "    params.tokenIn, msg.sender, pool, params.amountIn",
            "  );",
            "  // TransferHelper reverts with 'STF' if transferFrom fails",
            "}",
            "",
            "// what to check before sending:",
            "// 1. token.allowance(owner, routerOrPermit2) >= amountIn",
            "// 2. token.balanceOf(owner) >= amountIn",
            "// 3. Token is a normal ERC-20 (not fee-on-transfer, not blacklisted)",
            "// 4. You approved the router the interface is actually using"
          ]
        }
      },
      {
        h: "Causes in order of likelihood",
        table: {
          head: ["Cause", "How to confirm", "Fix"],
          rows: [
            ["Allowance too small", "allowance(owner, spender) is less than the amount", "Approve the router for the amount needed"],
            ["Approval to a different router", "Allowance to the current router is zero", "Approve the router address the interface shows"],
            ["Permit2 signature expired", "Router02 and Permit2, signature deadline passed", "Sign a new permit or approve through Permit2"],
            ["Balance too low", "balanceOf is less than the swap amount", "Reduce the amount or fund the wallet"],
            ["Token blacklisted or paused", "Token's transfer reverts for your address", "Contact the token issuer; the router cannot override it"],
            ["Fee-on-transfer or rebasing token", "Pool accepts less than amountIn", "Use a router that supports such tokens"]
          ]
        }
      },
      {
        h: "Approving safely and retrying",
        p: [
          "Approve the exact router contract or the Permit2 contract the interface uses, wait for the approval to confirm, and retry the swap. Do not approve an address copied from a chat message or a random webpage; the spender address is the thing an attacker wants you to get wrong.",
          "If the token is USDT, an existing non-zero allowance needs the approve-to-zero step before a new amount; if the token is a fee-on-transfer token, even an exact allowance will not make the classic V3 router work, because the pool receives less than the router sends."
        ],
        ul: [
          "<b>Read the spender in the approval prompt.</b> Compare it with the router address shown in the interface's help.",
          "<b>Revoke old approvals.</b> An allowance to an old router is also an allowance an attacker could use if that router is exploited.",
          "<b>Use a small test swap.</b> A tiny swap confirms the route and the allowance before a large one."
        ],
        warn: "STF is often the last line of a larger failure. If the token itself blocks transfers for your address, no approval or retry will make the swap work."
      }
    ],
    faq: [
      { q: "What does STF mean on Uniswap?", a: "STF is the revert string from Uniswap's TransferHelper.safeTransferFrom. It means the router could not pull the input token from your wallet, usually because the allowance is too small or missing, the balance is short, or the token's transfer failed." },
      { q: "Why does Uniswap say TRANSFER_FROM_FAILED after I approved the token?", a: "Check which spender you approved. Uniswap V3 has several router versions and the newer SwapRouter02 uses Permit2, so an approval to one contract may not cover the router the interface is calling." },
      { q: "What is Permit2 AllowanceExpired?", a: "A Permit2 allowance is signed with a deadline. If the deadline has passed, the transfer fails with AllowanceExpired and you need to sign a new permit or approve through Permit2 again." },
      { q: "Can a fee-on-transfer token fail with STF on Uniswap?", a: "A fee-on-transfer token takes a cut on the transfer, so the pool receives less than the router promised and the swap fails or the price check reverts. Standard Uniswap V3 does not support such tokens." }
    ],
    links: [
      { h: "/qa/crypto-erc20-transfer-from-exceeds-allowance.html", t: "ERC-20 transferFrom allowance", d: "How an allowance is checked and what the exceeds-allowance error means." },
      { h: "/qa/crypto-uniswap-permit2-signature-error.html", t: "Uniswap Permit2 signature error", d: "How a Permit2 signature is built and why it is rejected." },
      { h: "/glossary/token-approval.html", t: "Token approval, defined", d: "What an allowance grants to a spender and how to revoke it." }
    ]
  },

  /* ------------------------------------------------------------------ 27 */
  {
    slug: "crypto-uniswap-insufficient-liquidity-route",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Uniswap routing",
    question: "Why does Uniswap say 'Insufficient liquidity for this trade'?",
    shortQ: "Uniswap routes only through pools that exist for the token pair and fee tier; a thin pool, a single-sided range or a swap too large for the available depth makes the route unable to fill the order, so the interface reports insufficient liquidity instead of a price nobody should take",
    title: "Uniswap 'Insufficient Liquidity for This Trade' Explained | AutoCat",
    desc: "Uniswap V3 pools only hold liquidity inside chosen price ranges. A token with a thin pool or an out-of-range position cannot fill a large swap, so the router reports insufficient liquidity.",
    keywords: "uniswap insufficient liquidity for this trade, uniswap v3 no liquidity, uniswap swap too large price impact, uniswap v3 concentrated liquidity out of range, uniswap route not found, uniswap thin pool swap fails",
    lede: "In Uniswap V3, liquidity is not spread evenly across all prices. Each liquidity provider chooses a price range, so a pool can have plenty of liquidity at one price and almost none at the price a large trade would reach. When a swap would have to push through empty space in the curve, the interface stops and says there is insufficient liquidity.",
    short: [
      { b: "V3 liquidity lives in ranges.", t: "A concentrated-liquidity pool only has depth inside the ranges providers chose; outside those ranges the price moves with very little liquidity." },
      { b: "The trade is too large for the pool.", t: "A swap that would exhaust the liquidity in range at an acceptable price is refused rather than filled at a wildly worse rate." },
      { b: "Try a smaller amount or another route.", t: "A smaller swap, a different fee tier, or a route through a deeper intermediate token such as WETH or USDC can find liquidity when the direct pool cannot." }
    ],
    blocks: [
      {
        h: "Why a pool can have TVL and still no liquidity for your trade",
        p: [
          "Pool TVL counts the value locked across every position in the pool, including positions whose range is nowhere near the current price. Those positions are not active: the current price is not inside them, so they do not provide depth for a trade at today's price.",
          "The pool's <code>liquidity</code> value in the slot 0 data is the active liquidity at the current tick. A pool can show millions in TVL and a small active liquidity number, and only the active figure matters for the first part of a swap."
        ],
        table: {
          head: ["What you see", "Cause", "What to try"],
          rows: [
            ["Insufficient liquidity for a large trade", "Active liquidity runs out before the amount is filled", "Reduce the amount, split it, or route through another token"],
            ["Pool exists but warning about price impact", "Concentrated liquidity is thin near the current price", "Use a smaller size; the quote shows the impact before you sign"],
            ["No route found at all", "No pool for the pair or a fee tier the interface checks", "Try another fee tier, another aggregator, or a multi-hop route"],
            ["A new token cannot be sold", "The pool has almost no liquidity or a one-sided range", "Check the pool on an explorer; a pool with no depth cannot pay out"]
          ]
        }
      },
      {
        h: "Reading the pool before you trade",
        p: [
          "The Uniswap V3 factory can list the pools for a pair and the fee tiers. The pool's slot 0 gives the current tick and active liquidity, and the Quoter contract returns the amount out for a given input without sending a transaction, which is the honest quote for the size you are considering."
        ],
        code: {
          lines: [
            "// Uniswap V3 QuoterV2: quote without a transaction (read-only call)",
            "const quoter = new Contract(QUOTER_V2, QUOTER_ABI, provider);",
            "const { amountOut } = await quoter.callStatic.quoteExactInputSingle({",
            "  tokenIn, tokenOut, fee, amountIn, sqrtPriceLimitX96: 0",
            "});",
            "console.log('out', amountOut.toString());",
            "",
            "// compare quotes across fee tiers (500, 3000, 10000) and token pairs;",
            "// a quote that reverts with 'SPL' is the Quoter saying no liquidity",
            "// in range for that size."
          ]
        }
      },
      {
        h: "How to get a large order filled",
        p: [
          "Split the trade into smaller swaps across time or across routes. Use a router or aggregator that checks several pools and multi-hop paths; a token can have liquidity against WETH that it does not have against USDC, and the router can use that.",
          "If you are the token issuer and the pool has no depth, the limitation is the pool, not the interface. Seeding liquidity inside a sensible price range is what makes a market tradeable; a pool with liquidity placed far from the current price is effectively empty."
        ],
        ul: [
          "<b>Check active liquidity, not TVL.</b> Positions out of range do not fill trades at the current price.",
          "<b>Use a quote.</b> The Quoter's answer tells you how much a size will actually return before you sign.",
          "<b>Split large orders.</b> Several smaller swaps usually fill at a better average price than one oversized swap."
        ],
        note: "A price-impact warning is the interface's estimate. The on-chain swap protects you with the minimum output you sign; if the pool moves before your transaction lands, it reverts instead of filling at a worse price."
      }
    ],
    faq: [
      { q: "Why does Uniswap say insufficient liquidity when the pool has millions in TVL?", a: "Uniswap V3 liquidity sits in price ranges chosen by providers. TVL counts all ranges, including inactive ones, while the trade can only use the active liquidity around the current price." },
      { q: "How do I swap a token with very thin Uniswap liquidity?", a: "Reduce the size, split the order, or use an aggregator that can route through other tokens and pools. If the pool has almost no active liquidity, even a small swap can move the price sharply." },
      { q: "What does SPL mean from the Uniswap Quoter?", a: "It is the Quoter's revert when a swap cannot be filled within the price limit. Usually it means the pool does not have enough active liquidity to fill the amount at any price above the limit." },
      { q: "Does adding liquidity fix the insufficient liquidity message?", a: "For that pool, yes, if the liquidity is added in a range that includes the current price. Liquidity placed outside the current range does not help trades at today's price." }
    ],
    links: [
      { h: "/dev/slippage-calculator.html", t: "Slippage and price impact calculator", d: "Work out what a swap costs in price impact from pool depth before signing." },
      { h: "/glossary/liquidity-depth.html", t: "Liquidity depth, defined", d: "What depth means for a pool and how it decides the price of a large trade." },
      { h: "/glossary/concentrated-liquidity.html", t: "Concentrated liquidity, defined", d: "How Uniswap V3 ranges concentrate capital and why liquidity can be out of range." }
    ]
  },

  /* ------------------------------------------------------------------ 28 */
  {
    slug: "crypto-erc20-fee-on-transfer-swap-fails",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Fee-on-transfer tokens",
    question: "Why do fee-on-transfer tokens fail when swapping on a DEX?",
    shortQ: "A fee-on-transfer token takes a cut on every transfer, so the pool receives less than the amount the router promised; standard constant-product routers check the balance and revert on the invariant or the minimum output, and only routers built for such tokens can swap them",
    title: "Fee-on-Transfer Token DEX Swap Fails: Why and Fix | AutoCat",
    desc: "A fee-on-transfer token delivers less to the pool than the router sent, so a standard AMM's balance or minimum-output check reverts. Use a router that supports the fee or a venue that does.",
    keywords: "fee on transfer token swap failed, erc20 transfer tax dex swap revert, uniswap fee on transfer, pancakeswap fee on transfer, insufficient output amount fee token, token with tax cannot sell, k invariant fee on transfer",
    lede: "Some ERC-20 tokens are built with a transfer tax: every <code>transfer</code> and <code>transferFrom</code> sends a percentage to a treasury or burns it, so the recipient gets less than the sender sent. A standard AMM router assumes the pool receives exactly the amount it asked the token to transfer. When the pool gets less, the math does not add up and the swap reverts or pays out less than the minimum you signed.",
    short: [
      { b: "The pool receives less than sent.", t: "A 5% transfer tax means a router that sends 100 tokens puts 95 in the pool, while its internal accounting still expects 100." },
      { b: "Standard routers check the invariant.", t: "Constant-product pools verify the balance change; the shortfall makes the reserve check fail, or the output falls below the minimum and reverts with insufficient output." },
      { b: "Use a router that expects the fee.", t: "Some AMMs support fee-on-transfer tokens by measuring the actual balance received, or you can sell through an aggregator or DEX that lists the token with the fee." }
    ],
    blocks: [
      {
        h: "Why the swap reverts",
        p: [
          "A constant-product swap with a fee of 0.25% or 0.3% computes the fee on the amount in, then <code>transferFrom</code>s the input to the pool and <code>transfer</code>s the output to the user. The pool's invariant check compares the balance it actually holds with the reserve it recorded. If the token took a tax on the way in, the balance is lower than the router expected and the transaction reverts.",
          "With Uniswap V3's TransferHelper there is no balance check on the input, so the swap can sometimes succeed but return an amount lower than the quote; with a minimum-output check, the transaction reverts with 'Too little received'. Either way, the standard router was not built for the tax."
        ],
        table: {
          head: ["Router / pool", "What happens with a fee token", "Reason"],
          rows: [
            ["Uniswap V2 style", "Reverts on the invariant or K check", "Reserves do not match the transfer received"],
            ["Uniswap V3", "Reverts with too little received, or delivers less than quoted", "No balance check, but the quote assumed the full amount"],
            ["PancakeSwap V2 with support enabled", "Swap can succeed", "Router measures the balance before and after the transfer"],
            ["Aggregator with fee-token support", "Routes to a supporting venue", "It classifies the token and picks a compatible pool"]
          ]
        }
      },
      {
        h: "Estimating what a swap will actually deliver",
        p: [
          "Read the token's transfer tax before trying to trade it. A contract that takes a fee on every transfer usually exposes it in the code or in its documentation; on a DEX page, a warning badge is the same information. Then account for the fee on both the buy and the sell side."
        ],
        code: {
          lines: [
            "// measure the real fee by reading balances around a transfer (testnet or fork)",
            "const before = await token.balanceOf(recipient);",
            "await token.transferFrom(sender, recipient, 1000n);",
            "const after = await token.balanceOf(recipient);",
            "const received = after - before;",
            "console.log('sent 1000, received', received.toString());",
            "",
            "// a router that supports the fee measures the same difference itself",
            "// before calling swap and uses the actual amount received for its math"
          ]
        }
      },
      {
        h: "What to do if you hold a fee token",
        p: [
          "Use a venue that supports the token. Some DEXs detect transfer-tax tokens automatically and adjust for them; others list a token with a warning and simply cannot trade it. An aggregator that checks multiple venues is the quickest way to find one that works.",
          "Expect a worse round trip than the quoted price. A 5% tax on each transfer costs about 10% to buy and sell, before the pool fee and slippage. A token that also has a max-transaction limit or a blacklist can make a sale fail even on a supporting venue."
        ],
        ul: [
          "<b>Check for a transfer tax first.</b> A fee token will fail on most standard routers by design.",
          "<b>Use a supporting router or a different venue.</b> Do not raise your slippage to force a fee-token swap through a router that cannot handle it.",
          "<b>Add up both fees.</b> The tax applies when you buy and again when you sell, so the effective spread is larger than the headline tax."
        ],
        warn: "Raising the slippage tolerance does not fix a fee-on-transfer revert on a constant-product pool. The failing check is the reserve balance, not the price limit."
      }
    ],
    faq: [
      { q: "Why does my token have a fee on every transfer?", a: "The token contract is programmed with a transfer tax, a percentage of each transfer sent to a treasury, burned or redistributed. The code is part of the token and applies to every wallet and DEX." },
      { q: "Why does a standard DEX revert when swapping a fee-on-transfer token?", a: "The router transfers the input amount and expects the pool's reserve to rise by that full amount. The tax means the pool receives less, so the pool's balance check or the minimum-output check fails and the transaction reverts." },
      { q: "Can I sell a fee-on-transfer token on Uniswap?", a: "On a standard Uniswap pool it usually fails or pays less than the quote. Use a router or venue that supports fee-on-transfer tokens, or an aggregator that routes to one that does." },
      { q: "Does increasing slippage help a fee-on-transfer token swap?", a: "No, when the failure is the pool's balance or invariant check. Higher slippage only helps when the swap is failing purely on the minimum output; a transfer tax that breaks the reserve math still reverts." }
    ],
    links: [
      { h: "/qa/crypto-pancakeswap-insufficient-output-amount.html", t: "PancakeSwap insufficient output", d: "The minimum-output revert and how slippage tolerance sets it." },
      { h: "/glossary/slippage.html", t: "Slippage, defined", d: "The difference between expected and executed price and how it is protected." },
      { h: "/qa/solana-token-2022-transfer-fee-extension.html", t: "Token-2022 transfer fee", d: "The same transfer-tax idea built into a Solana Token-2022 mint." }
    ]
  },

  /* ------------------------------------------------------------------ 29 */
  {
    slug: "crypto-erc4337-aa21-didnt-pay-prefund",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · ERC-4337",
    question: "Why does an ERC-4337 smart-account transaction fail with AA21 'didn't pay prefund'?",
    shortQ: "AA21 means the EntryPoint asked the smart account to pay the maximum gas cost up front and the account could not cover it; fund the smart account with ETH, lower the gas limits in the user operation, or check that a paymaster's sponsorship covers the chain and the call",
    title: "ERC-4337 AA21 didn't pay prefund: Smart Account Gas | AutoCat",
    desc: "AA21 in ERC-4337 means the EntryPoint could not collect the gas prefund from the smart account. Fund it with ETH, lower the user operation's gas limits, or fix the paymaster sponsorship.",
    keywords: "erc-4337 aa21 didnt pay prefund, aa21 smart account gas, entrypoint aa21 error, account abstraction prefund, paymaster aa21, useroperation gas prefund, coinbase smart wallet aa21",
    lede: "In ERC-4337 a smart account does not pay for its own transaction directly. It sends a UserOperation to the EntryPoint contract, which first collects a prefund from the account — the maximum gas the operation might use multiplied by the gas price — and refunds the unused part afterwards. AA21 is the EntryPoint saying that prefund could not be collected.",
    short: [
      { b: "AA21 is a prefund shortfall.", t: "The EntryPoint tried to pull the maximum gas cost from the smart account before executing the operation and the account did not have enough ETH." },
      { b: "A paymaster changes who pays.", t: "If a paymaster sponsors the operation, its deposit pays the prefund; an unfunded or invalid paymaster leaves the account to pay, which then fails with AA21." },
      { b: "Gas limits set the prefund.", t: "The operation's verificationGasLimit, callGasLimit and maxFeePerGas decide the prefund; lowering them or funding the account fixes the error." }
    ],
    blocks: [
      {
        h: "How the EntryPoint charges gas",
        p: [
          "Before executing a UserOperation the EntryPoint calls <code>_validatePrepayment</code>, which asks the account to pay <code>maxFeePerGas × (preVerificationGas + verificationGasLimit + callGasLimit)</code>. That amount stays in the EntryPoint until execution ends, then the actual gas used is charged and the rest is refunded. If the account's ETH balance is below the prefund, the EntryPoint reverts with error AA21.",
          "With a paymaster, the paymaster's deposit in the EntryPoint covers the prefund instead. If the paymaster rejects the operation or its deposit is too low, the EntryPoint falls back to the account's own balance, and an empty account produces AA21 rather than a paymaster error."
        ],
        table: {
          head: ["Error code", "Meaning", "First thing to check"],
          rows: [
            ["AA21 didn't pay prefund", "Account could not cover the maximum gas cost", "Account ETH balance and the operation's gas limits"],
            ["AA13 initCode failed", "The account factory call failed during validation", "Factory address, initCode and salt"],
            ["AA24 signature error", "The account rejected the user operation signature", "Signer, chain ID and domain"],
            ["AA25 invalid account nonce", "The nonce does not match the account's sequence", "Read the nonce from the EntryPoint"],
            ["AA31 paymaster deposit too low", "The paymaster has not deposited enough in the EntryPoint", "Paymaster deposit and sponsorship policy"],
            ["AA33 paymaster reverted", "The paymaster's validation call reverted", "Sponsorship rules, allowed calls and chain"]
          ]
        }
      },
      {
        h: "Fixing it in the user operation",
        p: [
          "Read the smart account's balance on the chain the operation targets and compare it with the prefund the bundler estimates. If a paymaster is supposed to sponsor it, check that the sponsorship policy allows this contract call and this chain, and that the paymaster has a deposit in the EntryPoint. If the account itself pays, fund it with ETH or lower the gas limits to what the call really needs."
        ],
        code: {
          lines: [
            "// prefund the EntryPoint will try to collect (estimate, not exact):",
            "const prefund = maxFeePerGas * (preVerificationGas + verificationGasLimit + callGasLimit);",
            "const balance = await provider.getBalance(smartAccountAddress);",
            "if (balance < prefund) {",
            "  // fund the smart account, or use a paymaster that covers this call",
            "}",
            "",
            "// a sponsor / paymaster in the user operation (pseudo-SDK):",
            "// userOp.paymasterAndData = await paymaster.getPaymasterData(userOp);",
            "",
            "// the bundler's error will name the EntryPoint revert reason:",
            "// { code: -32507, message: 'AA21 didn\\'t pay prefund' }"
          ]
        }
      },
      {
        h: "Why a wallet that worked before now fails",
        p: [
          "Gas prices rise and the prefund rises with them. An account with a few dollars of ETH that covered an operation last week can fail after a base-fee spike. A new chain, a chain switch or a change of bundler can also change the paymaster's policy, leaving the account to pay.",
          "A paymaster that sponsors only certain methods or contracts will reject a call it does not recognise. That shows up as AA33 or AA21 depending on whether the paymaster reverts or simply declines; the fix is to add the call to the sponsorship policy or send the operation from an account with its own ETH."
        ],
        ul: [
          "<b>Fund the smart account, not just the signer.</b> The ETH has to sit at the smart account address the EntryPoint charges.",
          "<b>Right-size the gas limits.</b> An oversized callGasLimit raises the prefund for no reason.",
          "<b>Check the paymaster's chain and policy.</b> A sponsorship valid on one chain does not cover another."
        ],
        note: "AA21 is a validation error: the operation was not executed and no state changed. The only cost is the bundler's simulation, which is free."
      }
    ],
    faq: [
      { q: "What does AA21 didn't pay prefund mean?", a: "The ERC-4337 EntryPoint asked the smart account for the maximum gas cost of the user operation before executing it, and the account did not have enough ETH to cover that amount." },
      { q: "How do I fix AA21 on a smart wallet?", a: "Send ETH to the smart account address, reduce the user operation's gas limits so the prefund is smaller, or use a paymaster whose sponsorship covers the chain and the call you are making." },
      { q: "Why does AA21 appear when I have a paymaster?", a: "Either the paymaster declined the operation, its deposit is too low, or its sponsorship policy does not cover this chain or contract. The EntryPoint then falls back to the account's own balance, which may be empty." },
      { q: "Does a failed AA21 operation cost gas?", a: "No. Validation fails before execution, so no state changes and no account balance is spent. The only cost is the bundler's local simulation." }
    ],
    links: [
      { h: "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html", t: "Coinbase smart wallet passkey", d: "How a passkey smart wallet signs a user operation and what makes it fail." },
      { h: "/qa/crypto-base-smart-wallet-gas-sponsorship.html", t: "Base smart-wallet gas sponsorship", d: "When Base sponsors gas on a smart wallet and when the account pays itself." },
      { h: "/qa/crypto-metamask-insufficient-funds-for-gas.html", t: "Insufficient funds for gas", d: "The same gas balance shortfall on a regular EOA wallet." }
    ]
  },

  /* ------------------------------------------------------------------ 30 */
  {
    slug: "crypto-ethereum-nonce-too-high-reset",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Nonces",
    question: "Why does MetaMask or Rabby say 'Nonce too high' and how do I reset the account?",
    shortQ: "The nonce must be the next number the chain expects for the address; a wallet that cached a higher nonce after switching RPCs, restoring a phrase mid-transaction or using another device rejects every send until its activity data is cleared or the chain state catches up",
    title: "Ethereum Nonce Too High: Reset MetaMask or Rabby Activity | AutoCat",
    desc: "Nonce too high means the wallet used a number above the chain's next nonce for the address. Clear the wallet's activity data, check pending transactions on another device or RPC, then resend.",
    keywords: "nonce too high metamask, metamask reset account nonce, rabby nonce too high, ethereum nonce too high fix, metamask clear activity tab data, nonce too low vs too high, ethereum pending transaction another device",
    lede: "Every Ethereum transaction from an address carries a nonce, a counter starting at zero that increases by one with each transaction mined from that address. A node accepts a transaction only if its nonce is the next expected value or a gap-filler that the mempool can queue. A wallet that believes the nonce is higher than the chain does — after a restore, a cancelled transaction or an RPC switch — builds a transaction every node refuses as 'nonce too high'.",
    short: [
      { b: "The chain has one next nonce.", t: "The node's view of the address's next nonce is what matters; a transaction with a number above it is rejected unless the intervening nonces are also pending." },
      { b: "The wallet's local record can drift.", t: "Resetting a wallet or switching RPC endpoints can leave MetaMask or Rabby believing transactions were sent that the chain never saw." },
      { b: "Clear activity data to resync.", t: "MetaMask's Clear activity tab data (and Rabby's reset) discards the local record; the wallet then reads the nonce from the chain on the next send." }
    ],
    blocks: [
      {
        h: "Nonce too high against nonce too low",
        table: {
          head: ["Error", "What it means", "Common cause", "Fix"],
          rows: [
            ["nonce too high", "The transaction's nonce is above the next expected number", "Wallet cached a nonce the chain never used, or a pending tx on another device/RPC", "Clear activity data; check pending txs elsewhere"],
            ["nonce too low", "A transaction with this nonce is already mined or pending", "The wallet resent an already-used nonce", "Refresh; the earlier transaction may have succeeded"],
            ["replacement transaction underpriced", "A pending transaction with the same nonce needs a higher fee", "Cancelling or speeding up with too small a gas bump", "Raise maxFeePerGas or priority fee by at least 10 percent"],
            ["pending", "Accepted into the mempool, waiting for a validator", "Network busy or fee too low", "Wait, speed up, or cancel with a replacement nonce"]
          ]
        }
      },
      {
        h: "Reading the nonce the chain actually expects",
        p: [
          "The node returns the count of transactions sent from the address with <code>eth_getTransactionCount</code>. The <code>latest</code> tag counts mined transactions; <code>pending</code> includes transactions in the mempool. The next nonce for a new transaction is the pending count."
        ],
        code: {
          lines: [
            "curl -s https://eth.llamarpc.com -X POST -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_getTransactionCount\",",
            "       \"params\":[\"0xYOUR_ADDRESS\",\"pending\"]}'",
            "",
            "// compare 'latest' and 'pending':",
            "// latest  = mined count",
            "// pending = mined count + queued transactions from this address",
            "// the next transaction uses the pending value"
          ]
        }
      },
      {
        h: "Resetting the wallet's activity record",
        p: [
          "In MetaMask, open Settings → Advanced → Clear activity tab data. This resets the local transaction history for the account, not the funds or the keys, and makes the wallet reread the nonce from the chain. Rabby has an equivalent account reset in Advanced settings. After clearing, reload the page and send again.",
          "Before resetting, check whether a transaction is genuinely pending. If another device or a dApp sent a transaction from the same address with a higher nonce, the fix is to wait for it to mine or to cancel it with a replacement at that nonce. Clearing activity data while a real transaction is pending can make the wallet try to reuse the nonce and hit 'nonce too low' instead."
        ],
        ul: [
          "<b>Check pending transactions on an explorer.</b> Blockscout and Etherscan list pending transactions for an address.",
          "<b>Clear activity data does not touch funds.</b> It only discards the wallet's local record of what it sent.",
          "<b>One wallet per address at a time.</b> Two devices or a wallet and a dApp using the same key can both allocate the same nonce."
        ],
        note: "A transaction sent with a future nonce stays queued in the mempool, not mined, until the earlier nonces arrive. If the gap is never filled, the queued transaction can eventually be dropped."
      }
    ],
    faq: [
      { q: "Why does MetaMask say nonce too high?", a: "MetaMask's local transaction record has moved ahead of the chain's actual next nonce for the address. Clearing the activity tab data makes it reread the nonce from the network and send again." },
      { q: "What is the difference between nonce too low and nonce too high?", a: "A nonce too low has already been used or is pending, so the node rejects a duplicate. A nonce too high is above the next expected number and the chain has no matching earlier transaction queued." },
      { q: "How do I reset the account nonce in MetaMask?", a: "Open Settings, go to Advanced and choose Clear activity tab data. It resets the local activity record for the account without changing your funds or recovery phrase." },
      { q: "Will resetting the activity data lose my funds?", a: "No. It only clears the wallet's local list of transactions. Your keys, balances and on-chain funds are untouched, and the wallet rereads the nonce from the chain." }
    ],
    links: [
      { h: "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html", t: "MetaMask nonce too low", d: "The other nonce error and how a stuck transaction leaves it behind." },
      { h: "/qa/crypto-metamask-pending-transaction-cancel-nonce.html", t: "Cancel a pending transaction", d: "How a 0 ETH self-send with the same nonce cancels a pending transaction." },
      { h: "/qa/crypto-ethereum-transaction-out-of-gas.html", t: "Ethereum transaction out of gas", d: "Another reason a transaction fails before it can be mined." }
    ]
  },

  /* ------------------------------------------------------------------ 31 */
  {
    slug: "crypto-etherscan-bytecode-verification-mismatch",
    group: "crypto",
    date: "2026-12-20",
    tag: "Ethereum · Contract verification",
    question: "Why does Etherscan say the bytecode does not match when I verify a contract?",
    shortQ: "Verification recompiles the source with the exact compiler version, optimizer runs, EVM version, viaIR setting and constructor arguments used at deployment; one difference in any of them or a missing linked library address changes the bytecode and Etherscan reports a mismatch",
    title: "Etherscan Bytecode Verification Mismatch: Why and Fix | AutoCat",
    desc: "An Etherscan mismatch means the recompiled bytecode differs from the deployed code. Match the exact compiler version, optimizer settings, EVM version, constructor arguments and linked libraries.",
    keywords: "etherscan bytecode does not match, contract verification failed bytecode mismatch, etherscan verify constructor arguments, solidity compiler settings verification, hardhat verify mismatch, evm version verification, metadata bytecode hash",
    lede: "Verifying a contract on Etherscan is not just uploading a file. Etherscan takes your source, compiles it with the settings you state, and compares the result byte for byte with the code deployed on chain. The creation bytecode has to match exactly — including the metadata hash — and the runtime bytecode after the constructor has to match too. Any difference in the build settings produces a different hash.",
    short: [
      { b: "Every build setting is part of the hash.", t: "Compiler version, optimizer, optimizer runs, viaIR, EVM version and metadata settings all change the bytecode; one mismatch fails verification." },
      { b: "Constructor arguments must be encoded.", t: "Arguments passed to the constructor at deployment are appended to the bytecode; omitting them or giving them in the wrong order or types produces a mismatch." },
      { b: "Linked libraries leave address placeholders.", t: "If the contract uses an external library, the deployed bytecode contains the library address; verification must be given the same address." }
    ],
    blocks: [
      {
        h: "Settings that must match the deployment",
        table: {
          head: ["Setting", "Where it comes from", "Mismatch symptom"],
          rows: [
            ["Compiler version", "The exact solc release, including commit suffix", "Different metadata and opcodes"],
            ["Optimizer enabled and runs", "deploy config; e.g. enabled, runs 200", "Different bytecode length"],
            ["viaIR", "true/false", "Totally different code generation"],
            ["EVM version", "e.g. paris, shanghai, cancun", "Different opcodes and metadata"],
            ["metadata bytecodeHash", "full, none or ipfs", "Different metadata suffix"],
            ["Constructor arguments", "ABI-encoded values passed at deploy", "Runtime matches but creation does not"],
            ["Linked library addresses", "Library deployment addresses", "Placeholder not replaced in the source"]
          ]
        }
      },
      {
        h: "Using the verification tooling",
        p: [
          "Framework plugins replay the build settings from the project's config, which is why <code>hardhat verify</code> and Foundry's <code>forge verify-contract</code> succeed where a manual paste fails. Give the plugin the deployed address, the network and the constructor arguments in the same order as the constructor."
        ],
        code: {
          lines: [
            "# Hardhat",
            "npx hardhat verify --network mainnet <DEPLOYED_ADDRESS> \\",
            "  \"constructor arg 1\" \"constructor arg 2\"",
            "",
            "# Foundry",
            "forge verify-contract <DEPLOYED_ADDRESS> src/MyContract.sol:MyContract \\",
            "  --chain mainnet --constructor-args script/args.js",
            "",
            "# if the contract uses libraries:",
            "npx hardhat verify --network mainnet --libraries \\",
            "  'Libraries.sol:MathLib=0x...' <DEPLOYED_ADDRESS>",
            "",
            "# check what the constructor arguments should be:",
            "cast constructor-args \"constructor(address,uint256)\" 0x... 42"
          ]
        }
      },
      {
        h: "Why manual verification often fails",
        p: [
          "A manual paste misses a setting that the deploy script applied. The most common is optimizer runs: the default is 200, but a production deploy often sets 1,000,000 or disables the optimizer. The second is a compiler version with a different commit hash than the one selected in the dropdown.",
          "If the contract was deployed by another tool, such as a factory or a service, its constructor may have been called with arguments the deployer does not have in plain text. The transaction's input data contains them; the last part of the input after the creation bytecode is the ABI-encoded constructor arguments."
        ],
        ul: [
          "<b>Copy the build settings from the deployment artifact.</b> The JSON artifact contains the compiler version and optimizer settings.",
          "<b>Use the verifier plugin.</b> It reads the same config that produced the deployment.",
          "<b>If no source exists, use bytecode-only verification.</b> Etherscan can verify the bytecode, though it cannot decompile the source."
        ],
        warn: "A contract verified under a different source than the deployed code is worse than an unverified one. If the bytecode does not match, do not publish the source as verified; find the actual build settings first."
      }
    ],
    faq: [
      { q: "Why does Etherscan say the bytecode does not match?", a: "The source recompiled under the settings you gave produced bytecode different from the deployed code. The compiler version, optimizer runs, EVM version, viaIR setting, constructor arguments or linked library addresses do not match the deployment." },
      { q: "How do I verify a contract with constructor arguments on Etherscan?", a: "Pass the ABI-encoded constructor arguments in the order the constructor declares them. Hardhat and Foundry verifiers encode them for you from the values given; a manual verification needs the encoded hex string." },
      { q: "What if the contract uses external libraries?", a: "The deployed bytecode contains the addresses of the linked libraries. Verification must be given the same library addresses as the deployment, usually through the --libraries option of the verifier plugin." },
      { q: "What is the metadata bytecodeHash setting?", a: "The compiler appends a small metadata hash to the bytecode by default. Setting bytecodeHash to none or ipfs changes that suffix and the resulting hash; verification has to use the same setting the deployment used." }
    ],
    links: [
      { h: "/qa/crypto-solidity-arithmetic-overflow-panic-0x11.html", t: "Solidity panic 0x11 overflow", d: "What a checked arithmetic revert looks like once a contract is verified." },
      { h: "/qa/crypto-metamask-execution-reverted.html", t: "MetaMask execution reverted", d: "How to read a revert reason from a failed contract call." },
      { h: "/glossary/program-derived-address.html", t: "Program-derived address", d: "The PDA concept, including the factory-deployed contract addresses that make manual verification harder." }
    ]
  },

  /* ------------------------------------------------------------------ 32 */
  {
    slug: "crypto-arbitrum-retryable-ticket-expired",
    group: "crypto",
    date: "2026-12-20",
    tag: "Arbitrum · Retryable tickets",
    question: "Why did my Arbitrum retryable ticket expire, and how do I redeem it manually?",
    shortQ: "An L1-to-L2 message on Arbitrum becomes a retryable ticket that is auto-redeemed on the destination chain; if the L2 call reverts or runs out of gas the ticket stays unredeemed until its deadline, and a manual redeem before the deadline or a refund of the ticket's call value after it needs the ticket's exact parameters",
    title: "Arbitrum Retryable Ticket Expired or Not Redeemed | AutoCat",
    desc: "A failed L1-to-L2 Arbitrum deposit sits as an unredeemed retryable ticket with an expiry. Redeem again with more gas before the deadline; after expiry, recover its call value through the refund path.",
    keywords: "arbitrum retryable ticket expired, arbitrum retryable redeem failed, arbitrum deposit not credited l2, arbitrum retryable ticket refund, arbitrum auto redeem failed, arbitrum l1 to l2 message stuck, arbiscan retryable dashboard",
    lede: "When you deposit ETH or a token from Ethereum to Arbitrum, the bridge does not simply credit your L2 account. The L1 transaction creates a retryable ticket on the L2, a record of the L2 call that should credit you. The sequencer usually auto-redeems it within minutes. If the L2 call fails — the gas limit was too low, the destination contract reverted, or the chain was busy — the ticket stays open until its deadline, and you can redeem it again yourself.",
    short: [
      { b: "A deposit is a ticket on L2.", t: "The L1 deposit transaction creates a retryable ticket with an L2 call, a gas limit and a deadline; auto-redeem runs that call for you on the destination chain." },
      { b: "Auto-redeem can fail.", t: "If the L2 call runs out of gas or reverts, the deposit has left L1 but the ticket is not redeemed; Arbiscan shows it as an unredeemed or failed retryable." },
      { b: "Redeem before the deadline.", t: "A manual redeem with the same ticket and enough gas executes the call while the ticket is valid; after the deadline the call can no longer run and only the ticket's call value remains recoverable." }
    ],
    blocks: [
      {
        h: "Ticket states and what they mean",
        table: {
          head: ["Status", "What happened", "What to do"],
          rows: [
            ["Auto-redeemed", "The sequencer executed the L2 call", "Nothing; the funds are on L2"],
            ["Unredeemed / waiting", "Auto-redeem has not run yet", "Wait a few minutes or redeem manually"],
            ["Redeemed (failed)", "The L2 call reverted or ran out of gas", "Redeem again with more gas before the deadline"],
            ["Expired", "The deadline passed without a successful redeem", "Recover the ticket's call value through the refund path; the original L2 call can no longer execute"]
          ]
        }
      },
      {
        h: "Finding the ticket parameters",
        p: [
          "The L1 deposit transaction's logs contain the retryable ticket creation: the ticket ID, the sender, the destination address, the call value, the gas limit, the gas price and the deadline. The Arbitrum bridge interface and the Retryable Dashboard on Arbiscan show the same ticket in a readable form with a redeem button.",
          "For a manual redemption from code, the Arbitrum SDK looks the ticket up from the L1 transaction hash and builds the redeem transaction with the destination chain's inbox contract."
        ],
        code: {
          lines: [
            "// @arbitrum/sdk (outline): find and redeem a ticket",
            "const l1Tx = await l1Provider.getTransaction(l1TxHash);",
            "const receipt = await l1Tx.wait();",
            "const l2Receipt = await new ChildTransactionReceipt(receipt);",
            "const tickets = await l2Receipt.getRetryableTicketCreations();",
            "",
            "const ticket = tickets[0];",
            "console.log('ticket id', ticket.ticketId, 'deadline', ticket.deadline);",
            "",
            "// while still valid, redeem again with more gas:",
            "const redeemTx = await ticket.redeem({ gasLimit: 2_000_000n });",
            "await redeemTx.wait();",
            "",
            "// after expiry, the ticket refund path returns the call value"
          ]
        }
      },
      {
        h: "Why the deposit was not credited directly",
        p: [
          "The L1 deposit is fast but not atomic across chains. The L1 side escrows or burns the asset and the L2 side must execute a separate transaction. If the destination is a contract that is paused, or the L2 gas limit is smaller than the deposit needs, the call reverts and the ticket waits.",
          "A retryable ticket's deadline is measured in L2 blocks from creation, not a fixed wall-clock time. A ticket created during a quiet period expires after a fairly long window, typically about a week of L2 blocks; the exact deadline is in the ticket. Once expired, the ticket cannot execute the call, and the call value is returned on L2 to the ticket's owner through the refund path rather than sitting in the destination."
        ],
        ul: [
          "<b>Check Arbiscan's retryable dashboard.</b> It lists the ticket status and offers a redeem button with the right parameters.",
          "<b>Redeem with more gas.</b> The usual failure is a gas limit that was too low for the destination call.",
          "<b>Contact the receiving contract's team if the call itself reverts.</b> A paused or broken destination can reject every redeem until it is fixed."
        ],
        warn: "A retryable ticket is not a reversible bridge deposit. After the deadline the original L2 call cannot run, so if you need the deposit to land in a specific contract, redeem before the expiry."
      }
    ],
    faq: [
      { q: "What is an Arbitrum retryable ticket?", a: "It is the L2 record created by an L1-to-L2 message on Arbitrum. It holds the L2 call, its gas limit, value and deadline, and is auto-redeemed by the sequencer or manually by the user." },
      { q: "Why was my Arbitrum deposit not credited on L2?", a: "The retryable ticket was created on L2 but its auto-redeem failed, usually because the L2 gas limit was too low or the destination call reverted. Check the ticket status and redeem it manually with more gas while it is valid." },
      { q: "What happens when a retryable ticket expires?", a: "The L2 call can no longer be executed. The ticket's call value is recoverable on L2 through the refund path, but the original deposit to a contract does not complete automatically." },
      { q: "How long is an Arbitrum retryable ticket valid?", a: "Its deadline is set in L2 blocks when the ticket is created and is shown in the ticket data. It is typically on the order of a week of L2 blocks, not a fixed wall-clock duration." }
    ],
    links: [
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum 7-day challenge period", d: "The other direction: an Arbitrum to Ethereum withdrawal waits for the challenge window." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a bridge escrows, mints and messages across chains and where delays come from." },
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "The same challenge-period rule on Optimism and other OP Stack chains." }
    ]
  },

  /* ------------------------------------------------------------------ 33 */
  {
    slug: "crypto-optimism-cross-domain-deposit-not-credited",
    group: "crypto",
    date: "2026-12-20",
    tag: "Optimism · Deposits",
    question: "Why has my Optimism (OP Stack) deposit not shown up on L2 yet?",
    shortQ: "An L1-to-L2 deposit on an OP Stack chain is a cross-domain message that must be included in an L2 block after the L1 transaction is final; delays come from an L1 reorg, a failed deposit transaction that has to be replayed on L2, an unsupported token, or a wallet watching the wrong chain",
    title: "Optimism Deposit Not Showing on L2: Why and How to Check | AutoCat",
    desc: "An OP Stack deposit is a cross-domain message included in a later L2 block. Most arrive in minutes. A reorg, a failed deposit transaction that needs replay, or the wrong chain ID delays it.",
    keywords: "optimism deposit not showing, op stack deposit not credited, optimism bridge deposit stuck, base deposit missing, op mainnet deposit pending, optimism portal depositTransaction, l1 to l2 message failed",
    lede: "On Optimism and every chain built on the OP Stack — Base, Unichain, World Chain and others — a deposit from Ethereum is an L1 transaction to the OptimismPortal contract that emits a deposit event. The rollup's sequencer reads that event and includes a matching deposit transaction in a later L2 block. The two transactions are linked by a hash, and most deposits appear in a minute or two.",
    short: [
      { b: "The deposit is two transactions.", t: "The L1 portal transaction records the deposit; the L2 deposit transaction credits the recipient. Until the L2 transaction is included, the balance does not change." },
      { b: "Most delays are minutes.", t: "The sequencer batches deposits into L2 blocks quickly, but a busy chain, an L1 reorg or a temporary sequencer issue can hold one longer." },
      { b: "A failed deposit can be replayed.", t: "If the L2 deposit transaction failed (for example out of gas or a reverting recipient), a FailedDeposit record appears and the deposit can be replayed on L2." }
    ],
    blocks: [
      {
        h: "Checking the two sides of a deposit",
        p: [
          "The L1 deposit transaction hash and the L2 deposit transaction hash are not the same hash, but the deposit's L2 transaction hash can be derived from the L1 transaction. The Optimism bridge interface and the block explorer's deposit page look up the status for you; if the wallet's history is empty, check the address and chain on both explorers.",
          "The L2 deposit is always a <code>DepositTransaction</code> type transaction from the L1 sender address to the recipient. A wallet that is connected to the wrong chain ID — for example checking an OP Mainnet address on Base or on Ethereum — will show no balance even though the deposit arrived on the right chain."
        ],
        code: {
          lines: [
            "// the L1 deposit transaction (ethers, outline)",
            "const portal = new Contract(OPTIMISM_PORTAL, PORTAL_ABI, l1Provider);",
            "const tx = await portal.depositTransaction(",
            "  to, value, gasLimit, isCreation, data",
            ");",
            "",
            "// the L2 hash is derived from the L1 tx; the L2 deposit transaction",
            "// appears in a later L2 block and credits the recipient.",
            "",
            "// check the deposit on the bridge:",
            "//   https://app.optimism.io/bridge/deposit  (or the chain's own bridge)",
            "//   paste the L1 tx hash and read the status",
            "",
            "// check the chain ID of the wallet you are looking at:",
            "//   OP Mainnet 10 · Base 8453 · Unichain 130 · World Chain 480"
          ]
        }
      },
      {
        h: "Reasons a deposit is slow or missing",
        table: {
          head: ["What you see", "Cause", "What to do"],
          rows: [
            ["L1 tx confirmed, no L2 balance after minutes", "Sequencer delay or an L1 reorg", "Check the bridge status by L1 tx hash; wait a little longer"],
            ["Deposit transaction failed on L2", "Gas limit too low or the recipient contract reverted", "Replay the failed deposit on L2 with the FailedDeposit tool"],
            ["Balance on the wrong chain", "Wallet is looking at another OP Stack chain", "Switch to the chain's ID and check again"],
            ["Token not credited", "Token is not the OP Stack standard bridge mapping for that asset", "Use the official bridge for that token; some tokens are only supported by a specific route"],
            ["Pending for a long time with no status", "L1 transaction replaced or dropped", "Find the replacement transaction; a dropped L1 tx never creates a deposit"]
          ]
        }
      },
      {
        h: "What to check before opening a support ticket",
        p: [
          "Confirm the L1 transaction is confirmed and not replaced. An L1 transaction that was sped up has a different hash, and the original never created a deposit. Then check the bridge's status page for the L1 hash; it will show whether the L2 deposit is included or whether a failed deposit record exists.",
          "If it is a failed deposit, the L2 FailedDeposit tool lets the original sender or recipient replay the deposit transaction with more gas. A deposit that is merely waiting needs no action; the sequencer will include it."
        ],
        ul: [
          "<b>Keep the L1 transaction hash.</b> It is the key to the deposit status on the bridge.",
          "<b>Check the chain ID.</b> An OP Stack deposit is credited on the specific chain you chose, not on every chain sharing the stack.",
          "<b>Use the official bridge for the chain</b> when the asset is listed; third-party bridges add their own delays and routes."
        ],
        note: "Deposits to an OP Stack chain are fast by design; the seven-day wait applies to withdrawals from L2 to L1, not to deposits."
      }
    ],
    faq: [
      { q: "How long does an Optimism deposit take?", a: "Usually a minute or two: the L1 portal transaction emits a deposit event and the sequencer includes the matching L2 deposit transaction in a later block. A reorg or a busy chain can delay it." },
      { q: "Why is my Optimism deposit not showing on L2?", a: "Check the L1 transaction on the bridge's deposit status page. It may be waiting for the L2 deposit transaction, it may have failed on L2 and need a replay, or the wallet may be looking at a different OP Stack chain." },
      { q: "What is a failed deposit on OP Stack?", a: "The L2 deposit transaction was included but reverted, usually because the gas limit was too low or the recipient contract failed. A FailedDeposit record is created and the deposit can be replayed on L2 with more gas." },
      { q: "Does an Optimism deposit wait seven days?", a: "No. Seven days is the withdrawal challenge period from L2 back to Ethereum. Deposits from Ethereum to L2 are credited within minutes in normal conditions." }
    ],
    links: [
      { h: "/qa/crypto-optimism-withdrawal-7-days.html", t: "Optimism withdrawal 7 days", d: "Why a withdrawal to L1 waits for the challenge period and how to prove it." },
      { h: "/qa/crypto-base-network-eth-not-showing.html", t: "Base ETH not showing", d: "The same deposit question on Base, another OP Stack chain." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How a bridge moves assets between chains and why the two sides are separate transactions." }
    ]
  },

  /* ------------------------------------------------------------------ 34 */
  {
    slug: "crypto-polygon-pos-withdrawal-checkpoint-claim",
    group: "crypto",
    date: "2026-12-20",
    tag: "Polygon PoS · Withdrawals",
    question: "Why is my Polygon PoS withdrawal waiting for a checkpoint, and how do I claim it on Ethereum?",
    shortQ: "A Polygon PoS withdrawal burns the tokens on Polygon and has to wait for a checkpoint that commits Polygon's state to Ethereum; once the checkpoint is finalised you submit the exit proof on Ethereum to claim the tokens, and until then the withdrawal is pending rather than lost",
    title: "Polygon PoS Withdrawal Waiting for Checkpoint: Claim Steps | AutoCat",
    desc: "A Polygon PoS withdrawal is burned on Polygon, waits for a checkpoint to be submitted to Ethereum, then needs an exit proof claim on Ethereum. The wait is usually under an hour but can be longer.",
    keywords: "polygon pos withdrawal checkpoint, polygon bridge withdrawal pending, polygon withdraw claim ethereum, polygon pos exit proof, polygon checkpoint delay, polygon bridge claim tokens, matic pos bridge withdraw stuck",
    lede: "Polygon PoS uses a two-way bridge between Ethereum and the Polygon chain. Moving assets from Ethereum to Polygon is a state sync that arrives quickly. Moving them the other way is slower: the tokens are burned on Polygon, and Ethereum only learns that the burn happened when a checkpoint of Polygon's state is submitted and finalised. Only then can a proof of the burn be sent to the root chain and the tokens claimed on Ethereum.",
    short: [
      { b: "Withdrawals burn first, claim later.", t: "The withdraw transaction on Polygon burns or locks the tokens and emits an event; that event is what the claim on Ethereum will prove." },
      { b: "Ethereum waits for a checkpoint.", t: "A checkpoint commits a batch of Polygon blocks to Ethereum. The withdrawal can be claimed only after a checkpoint that includes its burn is finalised." },
      { b: "Claim with the exit proof.", t: "After the checkpoint, submit the burn proof to the Polygon root chain manager on Ethereum to receive the tokens; the bridge page does this for you with a claim button." }
    ],
    blocks: [
      {
        h: "The withdrawal timeline",
        table: {
          head: ["Stage", "Where it happens", "Typical time", "What you do"],
          rows: [
            ["Burn / withdraw", "Polygon", "Seconds", "Sign the withdraw transaction on Polygon"],
            ["Checkpoint submission", "Ethereum", "Tens of minutes, can be longer", "Wait; the bridge shows the checkpoint status"],
            ["Checkpoint finalised", "Ethereum", "After the checkpoint block confirms", "Check for the claim button to appear"],
            ["Exit proof / claim", "Ethereum", "One transaction plus gas", "Sign the claim on Ethereum"],
            ["Tokens arrive", "Ethereum", "When the claim confirms", "Nothing; the ERC-20 balance updates"]
          ]
        }
      },
      {
        h: "Checking the withdrawal status",
        p: [
          "The Polygon Portal or the bridge interface tracks a withdrawal by the burn transaction hash. It shows whether the burn is included in a checkpoint, whether that checkpoint is finalised, and whether the claim is ready. If you moved from the old PoS bridge to the new portal, the old withdrawal may still need claiming on the old bridge.",
          "For a native MATIC/POL withdrawal, the same flow applies; the token migration from MATIC to POL changed the contract address on Ethereum, so an old withdrawal has to be claimed on the contract that matches the burn."
        ],
        code: {
          lines: [
            "// the withdrawal is a burn on Polygon; keep its transaction hash",
            "// status on the Polygon Portal: paste the burn tx hash",
            "",
            "// on Ethereum, the claim is a call to the root chain manager:",
            "//   exit(bytes calldata exitProof)",
            "// built from the burn receipt, the checkpoint block and the proof",
            "// the official bridge builds the proof for you from the burn tx hash",
            "",
            "// do not send a manual transaction to the root chain manager",
            "// unless you have the exact proof payload from the bridge tool"
          ]
        }
      },
      {
        h: "Why the wait can be longer than an hour",
        p: [
          "Checkpoints are submitted periodically and finalised after the Ethereum block that contains them is confirmed. If the checkpoint proposer is slow, the Ethereum gas price is high, or the checkpoint interval grows, a withdrawal can wait longer. None of that means the funds are lost: the burn is final on Polygon and the proof stays valid.",
          "A common mistake is trying to claim before the checkpoint that includes the burn is finalised. The claim transaction then reverts because the proof does not match the root chain's recorded state. Wait for the bridge to show the claim as ready rather than guessing from the elapsed time."
        ],
        ul: [
          "<b>Save the burn transaction hash.</b> The claim needs the event data from that transaction.",
          "<b>Claim on the same bridge version.</b> An old bridge withdrawal may not appear on the new portal.",
          "<b>Keep ETH for the claim.</b> The exit proof is an Ethereum transaction and needs gas."
        ],
        warn: "Never pay a third party to 'speed up' a Polygon checkpoint or to claim a withdrawal for you. The official bridge claim is free apart from Ethereum gas."
      }
    ],
    faq: [
      { q: "How long does a Polygon PoS withdrawal take?", a: "It burns on Polygon in seconds, then waits for a checkpoint to be submitted and finalised on Ethereum, which is usually under an hour but can be longer. After that a claim transaction on Ethereum completes it." },
      { q: "Why is my Polygon withdrawal stuck waiting for a checkpoint?", a: "The burn is final on Polygon, but the checkpoint that commits it to Ethereum has not been finalised yet. Check the bridge status page for the burn transaction; when the checkpoint is finalised the claim button appears." },
      { q: "How do I claim a Polygon PoS withdrawal on Ethereum?", a: "Open the Polygon bridge portal, paste the burn transaction hash, and press claim when the status is ready. It builds the exit proof and sends the Ethereum transaction; you only need ETH for gas." },
      { q: "Can the checkpoint delay lose my funds?", a: "No. The burn is recorded on Polygon and the proof remains valid. Wait for the checkpoint to finalise and then claim on Ethereum from the same bridge version." }
    ],
    links: [
      { h: "/qa/crypto-polygon-matic-pol-migration-stuck.html", t: "Polygon MATIC to POL migration", d: "How the MATIC to POL token migration changed the contract and what it means for a stuck transfer." },
      { h: "/glossary/cross-chain-bridge.html", t: "Cross-chain bridge, defined", d: "How bridge checkpoints and proofs work in general." },
      { h: "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html", t: "Arbitrum 7-day challenge period", d: "The other major L2 withdrawal wait and how it compares." }
    ]
  },

  /* ------------------------------------------------------------------ 35 */
  {
    slug: "crypto-binance-filter-failure-min-notional",
    group: "crypto",
    date: "2026-12-20",
    tag: "Binance · Order filters",
    question: "Why does Binance reject my order with 'Filter failure: MIN_NOTIONAL' or LOT_SIZE?",
    shortQ: "Every Binance spot pair carries exchange filters that set the price tick, quantity step, minimum quantity, minimum order value and maximum order size; an order that breaks any filter is rejected before it reaches the book, so the numbers have to come from the pair's exchangeInfo and be rounded to its step",
    title: "Binance Filter Failure MIN_NOTIONAL LOT_SIZE: Fix | AutoCat",
    desc: "Binance rejects an order that breaks a pair's filters: MIN_NOTIONAL order value, LOT_SIZE quantity step, PRICE_FILTER tick or max quantity. Read them from exchangeInfo and round to the step.",
    keywords: "binance filter failure min_notional, binance lot_size error, binance price filter tick size, binance min notional 10 usdt, binance exchangeinfo filters, binance order rejected filter failure, binance quantity precision error",
    lede: "Binance lets thousands of trading pairs share one exchange, and each pair has its own rules about what counts as a valid order. Those rules are called filters and they are published in the spot <code>exchangeInfo</code> response. A limit order with a price of 0.0000001 when the tick is 0.00000001, or a market order worth $9 when the minimum is $10, is rejected with a message naming the filter that failed.",
    short: [
      { b: "Filters are per symbol.", t: "Each pair has its own tick size, quantity step and minimums, published in exchangeInfo; the rules for BTCUSDT do not apply to a small altcoin pair." },
      { b: "MIN_NOTIONAL is the order value floor.", t: "Price multiplied by quantity must reach the pair's minimum notional, commonly around 5 to 10 USDT; a tiny order fails even if the quantity is above zero." },
      { b: "Round to the step, do not truncate blindly.", t: "LOT_SIZE gives a stepSize and minQty, PRICE_FILTER a tickSize; the quantity and price must be multiples of those steps, not just formatted to the right number of decimals." }
    ],
    blocks: [
      {
        h: "The filters you will meet",
        table: {
          head: ["Filter", "Field", "What it enforces", "Typical failure text"],
          rows: [
            ["PRICE_FILTER", "minPrice, maxPrice, tickSize", "Limit price is a multiple of tickSize within bounds", "Filter failure: PRICE_FILTER"],
            ["LOT_SIZE", "minQty, maxQty, stepSize", "Quantity is a multiple of stepSize between min and max", "Filter failure: LOT_SIZE"],
            ["MARKET_LOT_SIZE", "minQty, maxQty, stepSize", "Same for market orders", "Filter failure: MARKET_LOT_SIZE"],
            ["MIN_NOTIONAL", "minNotional, applyToMarket", "Price times quantity at or above the minimum value", "Filter failure: MIN_NOTIONAL"],
            ["NOTIONAL", "minNotional, maxNotional", "Order value bounds for some pairs and order types", "Filter failure: NOTIONAL"],
            ["PERCENT_PRICE_BY_SIDE", "multiplier bounds", "Price not too far from the mark", "Filter failure: PERCENT_PRICE_BY_SIDE"]
          ]
        }
      },
      {
        h: "Reading exchangeInfo and rounding correctly",
        p: [
          "The step values are decimals such as <code>0.00010000</code>. Formatting a quantity to four decimals is not the same as rounding it to the step: a step of 0.001 means 0.0015 must become 0.001, not 0.002. Divide the raw amount by the step, round down, and multiply back, then strip trailing zeros."
        ],
        code: {
          lines: [
            "// fetch the filters for a spot symbol (public, no key needed)",
            "const info = await fetch('https://api.binance.com/api/v3/exchangeInfo?symbol=SOLUSDT')",
            "  .then(r => r.json());",
            "const sym = info.symbols[0];",
            "const f = Object.fromEntries(sym.filters.map(x => [x.filterType, x]));",
            "console.log('tick', f.PRICE_FILTER.tickSize);",
            "console.log('step', f.LOT_SIZE.stepSize, 'minQty', f.LOT_SIZE.minQty);",
            "console.log('minNotional', f.MIN_NOTIONAL?.minNotional);",
            "",
            "// round a quantity down to the step (never up: that could spend more)",
            "const step = Number(f.LOT_SIZE.stepSize);",
            "const qty = Math.floor(rawQty / step) * step;",
            "const price = Math.floor(rawPrice / Number(f.PRICE_FILTER.tickSize)) * Number(f.PRICE_FILTER.tickSize);",
            "if (qty * price < Number(f.MIN_NOTIONAL.minNotional)) {",
            "  // raise the quantity or the price before sending",
            "}"
          ]
        }
      },
      {
        h: "Why an order that looks fine still fails",
        p: [
          "Floating-point arithmetic in JavaScript is the usual culprit. <code>0.1 + 0.2</code> is not exactly 0.3, and a quantity computed as 0.30000000000000004 sent as a string is rejected by the step filter. Convert to the exchange's integer units or format with a fixed number of decimals derived from the step.",
          "A market order has its own filter, MARKET_LOT_SIZE, and a maxQty that is often lower than a limit order's. A market buy for the full quote balance can also break MIN_NOTIONAL or the maxNotional check at the current price. Sending a limit order at the best price with the intended quantity is usually the way to see which filter fails."
        ],
        ul: [
          "<b>Read the filters for that symbol.</b> Do not reuse a step or a minimum from another pair.",
          "<b>Round quantities down.</b> Rounding up can exceed your balance or a max quantity.",
          "<b>Check the order value.</b> Multiply price by quantity and compare with minNotional before sending."
        ],
        note: "Filters can change when Binance updates a pair. Read exchangeInfo at start-up or before an order rather than caching the values for weeks."
      }
    ],
    faq: [
      { q: "What does Filter failure: MIN_NOTIONAL mean on Binance?", a: "The order's total value, price times quantity, is below the pair's minimum notional. Raise the quantity or the price until the order value reaches the minimum, which is published in exchangeInfo for that symbol." },
      { q: "How do I fix LOT_SIZE on Binance?", a: "Round the quantity to a multiple of the symbol's LOT_SIZE stepSize, not just to a number of decimals, and keep it between minQty and maxQty. Read the filter values from exchangeInfo for that symbol." },
      { q: "What is Binance's tick size?", a: "It comes from the PRICE_FILTER of the pair: tickSize is the smallest price increment and minPrice and maxPrice set the bounds. A limit price that is not a multiple of tickSize is rejected." },
      { q: "Why does a market order fail with MARKET_LOT_SIZE?", a: "Market orders use their own quantity filter, MARKET_LOT_SIZE, which has its own minQty, maxQty and stepSize. A market order larger than its maxQty is rejected even when the limit order filter would allow it." }
    ],
    links: [
      { h: "/qa/crypto-binance-withdrawal-network-congestion.html", t: "Binance withdrawal congestion", d: "The withdrawal side of Binance and why a transfer can be paused or delayed." },
      { h: "/qa/crypto-bybit-unified-trading-margin-liq.html", t: "Bybit unified trading margin", d: "How another exchange's trading account computes margin and liquidation." },
      { h: "/qa/crypto-okx-unified-account-margin-ratio.html", t: "OKX unified account margin ratio", d: "The equivalent OKX account rule and what a 100 percent margin ratio means." }
    ]
  }
];
