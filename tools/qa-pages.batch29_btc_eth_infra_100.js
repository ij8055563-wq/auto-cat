#!/usr/bin/env node
/* =====================================================================
   Batch 29 (staged 2026-12-21): one hundred crypto answers — Bitcoin
   UTXO / RBF / CPFP / mempool / Taproot / Ordinals / Runes / Lightning,
   Ethereum EIP-1559 gas / blobs / nonce gap / revert reasons, and EVM /
   Solana RPC errors (429, blockhash expiry, JSON-RPC codes, InstructionError
   and Anchor error decoding). Staged outside the site build: the
   autocat-gh qa/*.html, sitemap.xml and tests are left untouched.

   Slugs use three prefixes crypto-btc-*, crypto-eth-* and crypto-rpc-*,
   disjoint from the main 500 and the sibling staged batches. Schema
   matches tools/qa-pages.batch21_crypto_2.js, batch23 and batch24.
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-btc-full-rbf-opt-in-bip125",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · RBF",
    "question": "Why can a Bitcoin transaction that never signaled RBF still be replaced?",
    "shortQ": "Replace-by-fee was originally opt-in: a transaction signaled it by setting an input's nSequence below 0xfffffffe, and nodes refused conflicting replacements otherwise. Bitcoin Core 28.0 changed the default to full RBF (mempoolfullrbf=1), so nodes accept a conflicting transaction that pays a higher fee even when the original never signaled, and many miners already mine replacements.",
    "title": "Bitcoin Full RBF vs Opt-In RBF (BIP125) Explained | AutoCat",
    "desc": "Bitcoin Core 28 made full RBF the default, so a transaction that never signaled BIP125 replaceability can still be replaced by a higher-fee conflict. Here is how that works.",
    "keywords": "bitcoin full rbf, opt-in rbf, bip125 signaling, mempoolfullrbf, replace by fee no signal, nsequence 0xfffffffd, bitcoin core 28 rbf",
    "lede": "For years the rule of thumb was simple: a Bitcoin transaction is replaceable only if its sender opted in with the BIP125 signal, a sequence number below 0xfffffffe. That rule described node policy, not consensus. Since Bitcoin Core 28.0 set mempoolfullrbf=1 as the default, a node relays a conflicting transaction that pays a higher fee whether or not the original signaled, and a growing share of miners already accept such replacements. If a payment sits at a low fee rate, a higher-fee version can still take its place.",
    "short": [
      {
        "b": "RBF is node policy, not a consensus rule.",
        "t": "Bitcoin's consensus never required the sequence-number signal; nodes and miners chose whether to accept a conflicting transaction, and modern nodes choose to accept higher-fee ones."
      },
      {
        "b": "Full RBF ignores the signal.",
        "t": "With mempoolfullrbf=1, a node accepts a replacement that conflicts with any unconfirmed transaction as long as it beats the original on fee and feerate."
      },
      {
        "b": "Miners make the final call.",
        "t": "A replacement only confirms if a miner includes it; wallets still check the signal and may refuse to build the replacement for you even when the network would accept it."
      }
    ],
    "blocks": [
      {
        "h": "What the BIP125 signal actually said",
        "p": [
          "BIP125, opt-in replace-by-fee, defined a signal in the <code>nSequence</code> field of an input. A sequence number of <code>0xffffffff</code> means final, and Bitcoin Core treats anything below <code>0xfffffffe</code> as replaceable. Wallets that wanted to keep the option set <code>0xfffffffd</code> and told the recipient there was a fee-bump path.",
          "The signal was never a consensus rule. A node could not be forced to reject a conflicting transaction, and a miner could always choose whichever transaction paid more. Over time most large mining pools and a large share of public nodes began accepting any replacement that pays a higher fee, which is what full RBF means."
        ],
        "table": {
          "head": [
            "Policy",
            "Original signals RBF",
            "Original does not signal"
          ],
          "rows": [
            [
              "Opt-in RBF (BIP125, old default)",
              "Replacement accepted if it follows the rules",
              "Conflicting transaction rejected"
            ],
            [
              "Full RBF (Bitcoin Core 28 default)",
              "Replacement accepted if it follows the rules",
              "Replacement accepted if it follows the rules"
            ],
            [
              "Bitcoin consensus",
              "Both transactions are valid; the first one mined wins",
              "Both transactions are valid; the first one mined wins"
            ]
          ]
        }
      },
      {
        "h": "The rules a replacement still has to pass",
        "p": [
          "Full RBF does not mean anyone can swap a transaction for free. A node applies the replacement rules before relaying the conflict. The replacement must pay a higher absolute fee than every transaction it conflicts with, its feerate must be higher than the feerates of those transactions, and it must not spend new unconfirmed inputs that the originals did not already depend on.",
          "A replacement also has to pay the incremental relay fee on top of the fees it replaces. Bitcoin Core's default incremental relay fee is 1 sat/vB of the replacement's virtual size, so pushing out a large low-fee transaction costs more than pushing out a tiny one. If the replacement fails those checks the node answers with errors such as <code>insufficient fee</code> or <code>replacement keeps adding</code>."
        ],
        "ul": [
          "<b>Higher absolute fee.</b> The new transaction's total fee must exceed the sum of the fees of every transaction it replaces.",
          "<b>Higher feerate.</b> Miners order by fee per virtual byte, so a replacement with a lower feerate is not attractive even if its total fee is larger.",
          "<b>No new unconfirmed inputs.</b> The replacement may only spend confirmed outputs or outputs the replaced package already spends.",
          "<b>Incremental relay fee.</b> The extra fee must cover the node's minimum relay rate on the replacement's size."
        ],
        "note": "The wallet on your phone may still say the transaction cannot be bumped, because it checks the original's sequence signal. That is a wallet limitation, not proof the network will refuse a replacement built elsewhere."
      },
      {
        "h": "Who can actually replace a transaction",
        "p": [
          "To replace a transaction you need to sign a new transaction that spends at least one of the same inputs. That means you need the private keys for an input of the original. If you sent the transaction from your own wallet you can build the conflict; if an exchange sent funds to you, the inputs belong to the exchange and you cannot replace it, even though the output sits in your wallet.",
          "When the sender cannot replace, the recipient can still accelerate the payment with child-pays-for-parent by spending the unconfirmed output the stuck transaction created. CPFP does not conflict with the original at all; it makes the original more profitable for a miner to include."
        ],
        "warn": "Never hand your seed phrase or private key to an accelerator or a stranger who offers to replace a transaction for you. To sign a conflicting transaction you must sign it yourself in your own wallet; nobody else can do it without your keys."
      }
    ],
    "faq": [
      {
        "q": "Is a full RBF replacement a double spend?",
        "a": "Technically it is a conflicting spend of the same input. Miners only see one of the two in a block. The difference is intent and policy: a replacement pays a higher fee and is relayed by full RBF nodes, while a malicious double spend tries to spend the same coins twice to two different recipients."
      },
      {
        "q": "Does full RBF mean zero-confirmation payments are unsafe?",
        "a": "Zero-confirmation payments were never final. A merchant who accepts an unconfirmed transaction always takes the risk that a higher-fee conflict confirms first, and that risk existed whenever the sender signaled RBF. Full RBF simply removes the sender's need to signal, so a merchant should wait for at least one confirmation for anything valuable."
      },
      {
        "q": "Can I replace a transaction that an exchange broadcast for me?",
        "a": "No, not directly. Replacing it needs a signature over one of its inputs, and those inputs belong to the exchange's wallet. You can only wait for it to confirm or ask the recipient to use child-pays-for-parent on the output they received."
      },
      {
        "q": "How do I turn full RBF off on my own node?",
        "a": "Run the node with -mempoolfullrbf=0 to return to opt-in behavior for relaying. Your node will still see replacements made by other nodes when they reach a miner, because consensus accepts whichever valid transaction confirms first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Replace-by-fee for a stuck transaction",
        "d": "How to bump a fee when your own wallet signals RBF."
      },
      {
        "h": "/qa/crypto-btc-v3-truc-package-relay-cpfp.html",
        "t": "CPFP and v3 package relay",
        "d": "The child-pays-for-parent alternative and how package relay helps."
      },
      {
        "h": "/qa/crypto-btc-stale-block-orphan-explorer-reorg.html",
        "t": "Stale blocks, orphans and reorgs",
        "d": "Why one confirmation is not final and blocks can be replaced."
      }
    ]
  },
  {
    "slug": "crypto-btc-rbf-insufficient-fee-incremental-relay",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · RBF",
    "question": "Why does my Bitcoin RBF replacement get rejected with 'insufficient fee'?",
    "shortQ": "A replacement must pay more than the total fee of every transaction it replaces, not just more than each one separately, plus the node's incremental relay fee on the replacement's virtual size. If you bump a transaction that paid 5,000 sat by adding only 1,000 sat, the node answers 'insufficient fee' because the replacement is not enough of an upgrade to evict the original.",
    "title": "Bitcoin RBF 'insufficient fee': Replacement Rules | AutoCat",
    "desc": "Bitcoin nodes reject a too-small fee bump with 'insufficient fee'. Learn the absolute-fee, feerate and incremental-relay-fee rules that a replacement must pass.",
    "keywords": "bitcoin rbf insufficient fee, replacement transaction underpriced, incremental relay fee, bitcoin fee bump rejected, rbf rules, sendrawtransaction insufficient fee",
    "lede": "You built a replacement transaction and the node refused it with <code>insufficient fee</code>. That message does not mean the fee is below the network minimum; it means the replacement is not enough of an improvement over what it is trying to replace. Bitcoin nodes compare a replacement with all the transactions it conflicts with and require a strictly higher absolute fee, a strictly higher fee rate and enough extra to cover the incremental relay fee on the new transaction's size.",
    "short": [
      {
        "b": "The replacement must beat the sum.",
        "t": "Its total fee has to exceed the combined fee of every conflicting transaction, not just the one with the highest fee."
      },
      {
        "b": "It must also beat feerates.",
        "t": "The new fee divided by its virtual size must be higher than the fee rate of each transaction it replaces, or miners have no reason to switch."
      },
      {
        "b": "Add the incremental relay fee.",
        "t": "On top of the old fees, pay the node's incremental relay fee (default 1 sat/vB) on the replacement's virtual size, or the node still calls it insufficient."
      }
    ],
    "blocks": [
      {
        "h": "What 'insufficient fee' is really comparing",
        "p": [
          "A node keeps the original transaction in its mempool until something better arrives. When a conflicting transaction shows up, the node checks the BIP125 rules. The first rule is that the replacement must pay a higher absolute fee than the sum of the fees of all transactions it directly conflicts with. The second is that the replacement's fee rate must be higher than the fee rate of each of those transactions.",
          "The message <code>insufficient fee</code> comes from the third check: the replacement must add a fee large enough to cover the incremental relay fee on its own virtual size. Bitcoin Core's default incremental relay fee is 1 sat/vB, so a 200 vB replacement needs at least 200 sat on top of the replaced fees just to pay for the right to evict them. Small bumps of a few hundred sat are the usual reason this error appears."
        ],
        "table": {
          "head": [
            "Check",
            "What the replacement must satisfy",
            "Error if it fails"
          ],
          "rows": [
            [
              "Absolute fee",
              "New total fee > sum of fees of all replaced transactions",
              "insufficient fee"
            ],
            [
              "Feerate",
              "New fee / new vsize > feerate of each replaced transaction",
              "insufficient fee or replacement transaction underpriced"
            ],
            [
              "Incremental relay fee",
              "Extra fee >= incremental relay fee x new vsize (default 1 sat/vB)",
              "insufficient fee"
            ],
            [
              "Unconfirmed inputs",
              "No new unconfirmed inputs the originals did not spend",
              "replacement-adds-unconfirmed"
            ],
            [
              "Count limit",
              "Conflicts with no more than 100 transactions",
              "too many potential replacements"
            ]
          ]
        }
      },
      {
        "h": "A worked fee bump that passes",
        "p": [
          "Suppose the stuck transaction is 180 vB and paid 900 sat, which is 5 sat/vB. The mempool is clearing at 15 sat/vB. You build a replacement of 180 vB. To pass every rule it needs a fee above 900 sat, a feerate above 5 sat/vB and at least 180 sat of incremental fee on top of the 900 sat. Setting the replacement at 2,700 sat (15 sat/vB) satisfies all three comfortably.",
          "If the original was spent alongside another transaction you are also replacing — a parent and child, for example — the replacement has to beat the sum of both fees. That is where many bumpers go wrong: they look at one txid and forget the other transaction their replacement evicts."
        ],
        "code": {
          "lines": [
            "# Replacement fee check for one replaced tx (Bitcoin Core defaults)",
            "old_fee    = 900      # sat, original transaction fee",
            "old_vsize  = 180      # vbytes",
            "new_vsize  = 180      # vbytes",
            "incr_rate  = 1        # sat/vB, incremental relay fee default",
            "",
            "min_fee = old_fee + incr_rate * new_vsize   # 1,080 sat",
            "target_fee = 15 * new_vsize                 # 2,700 sat at 15 sat/vB",
            "",
            "assert target_fee > old_fee                  # absolute fee rule",
            "assert target_fee / new_vsize > old_fee / old_vsize  # feerate rule",
            "assert target_fee >= min_fee                 # incremental relay fee",
            "",
            "# bitcoin-cli testmempoolaccept '[\"<raw hex>\"]' checks all rules",
            "# before you broadcast the replacement"
          ]
        }
      },
      {
        "h": "Other messages that come from the same rules",
        "p": [
          "Nodes word the same rejection differently. <code>replacement transaction underpriced</code> usually means the feerate rule failed or the node requires a larger bump than the wallet offered. <code>insufficient fee</code> points to the absolute-fee or incremental-fee rule. <code>replacement-adds-unconfirmed</code> means the replacement spends a fresh unconfirmed output. <code>too many potential replacements</code> means the conflict touches more than 100 transactions.",
          "Use <code>testmempoolaccept</code> before broadcasting. It returns the same decision a node would make without putting the replacement on the network, so you can adjust the fee once instead of trying several broadcasts. Remember that a passing check only means nodes will relay the replacement; a miner still has to include it."
        ],
        "note": "If your wallet refuses to build the replacement at all, it may be checking the original's RBF signal. Taproot, SegWit and legacy inputs all follow the same node rules once a valid conflicting transaction exists."
      }
    ],
    "faq": [
      {
        "q": "How much should I add for a replacement fee bump?",
        "a": "Work backwards from the target fee rate. Multiply the target sat/vB by the replacement's virtual size, then make sure the result is above the sum of the replaced fees plus the incremental relay fee. A common starting point is to double the original fee or set the new rate at what mempool.space shows for the next block."
      },
      {
        "q": "Why is 'insufficient fee' different from 'min relay fee not met'?",
        "a": "'Min relay fee not met' means the transaction's fee rate is below the node's minimum relay rate, so the node will not accept it on its own. 'Insufficient fee' means the replacement is valid as a transaction but not enough of an upgrade to evict the transaction it conflicts with."
      },
      {
        "q": "Does every node use the same incremental relay fee?",
        "a": "No. The default is 1 sat/vB of the replacement's virtual size, but an operator can raise it, and a node can set a higher minimum relay fee. If one node rejects your replacement for insufficient fee, a different node or a mining service may still accept it, so check the error text and raise the fee."
      },
      {
        "q": "Can I replace a transaction that has been in the mempool for a long time?",
        "a": "Yes. Age does not disqualify a replacement, although a transaction approaching the mempool expiry window of two weeks is likely close to being dropped anyway. Either way the same fee rules apply until the transaction confirms."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-full-rbf-opt-in-bip125.html",
        "t": "Full RBF vs opt-in RBF",
        "d": "Why a transaction without the BIP125 signal can still be replaced."
      },
      {
        "h": "/qa/crypto-btc-mempool-expiry-rebroadcast-raw-tx.html",
        "t": "Mempool expiry and rebroadcast",
        "d": "What happens if a stuck transaction never gets replaced."
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Min relay fee not met",
        "d": "The other fee rejection message and how it differs."
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-expiry-rebroadcast-raw-tx",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Mempool",
    "question": "My Bitcoin transaction vanished from the mempool — did it fail, and can I rebroadcast it?",
    "shortQ": "A transaction that disappears from mempool explorers has usually not been invalidated: it sat below the fee floor until Bitcoin Core's default two-week mempool expiry dropped it. The signed raw transaction is still valid while its inputs remain unspent, so you can rebroadcast the same bytes, bump the fee with RBF if it signals, or use CPFP.",
    "title": "Bitcoin Transaction Dropped From Mempool: Re-broadcast | AutoCat",
    "desc": "A vanished Bitcoin transaction is not necessarily invalid. Mempool expiry is 336 hours by default. Here is how to check, rebroadcast the same raw transaction and recover.",
    "keywords": "bitcoin transaction dropped from mempool, mempool expiry 336 hours, bitcoin transaction disappeared, rebroadcast bitcoin transaction, sendrawtransaction, bitcoin stuck not in mempool",
    "lede": "You sent a Bitcoin transaction, watched it sit unconfirmed for days, and then its txid disappeared from mempool.space and from your node. Nothing about the transaction became invalid. Bitcoin Core removes transactions from its mempool after 336 hours (two weeks) by default, and nodes also drop transactions when their fee rate falls below the dynamic mempool minimum. The signed transaction still exists, and while the coins it spends have not moved, the same raw bytes can be sent again.",
    "short": [
      {
        "b": "Dropped from mempool is not failed.",
        "t": "Expiry removes a transaction from a node's memory, not from the blockchain; nothing is confirmed and the coins are still yours."
      },
      {
        "b": "The signed raw transaction can be sent again.",
        "t": "Rebroadcasting the exact same bytes keeps the same txid and remains valid until an input is spent in a confirmed block."
      },
      {
        "b": "Raise the fee before you resend.",
        "t": "If the mempool is still busy, resending at the old low fee will only get dropped again; bump with RBF or spend the change with CPFP."
      }
    ],
    "blocks": [
      {
        "h": "Why a transaction leaves the mempool",
        "p": [
          "Bitcoin nodes keep an in-memory pool of unconfirmed transactions, and that pool is not permanent storage. Bitcoin Core's default <code>mempoolexpiry</code> is 336 hours, so a transaction that has not confirmed within two weeks is evicted. Nodes also trim transactions whose fee rate is below the minimum fee the node currently requires to keep the mempool under its size limit, and a long backlog can push that floor above the transaction's fee rate.",
          "Wallet rebroadcast behavior matters too. Some wallets broadcasting through a node or a block explorer stop retrying after a few hours, and the explorer forgets the txid when its mempool view is pruned. That makes the transaction look gone even though it was never invalid."
        ],
        "table": {
          "head": [
            "State",
            "In mempool",
            "Still valid to broadcast",
            "What to do"
          ],
          "rows": [
            [
              "Confirmed",
              "No",
              "No need",
              "Done; check the txid in a block"
            ],
            [
              "Evicted by mempool expiry",
              "No",
              "Yes, while inputs are unspent",
              "Rebroadcast the raw tx or bump the fee"
            ],
            [
              "Evicted because below minimum fee",
              "No",
              "Yes",
              "Rebroadcast at a fee above the current floor"
            ],
            [
              "Input spent by another confirmed tx",
              "No",
              "No",
              "The conflict won; the wallet balance shows the new tx"
            ],
            [
              "Input spent by a conflicting unconfirmed tx",
              "Maybe",
              "Replacement may win",
              "Treat it as an RBF race and fee-bump if you can"
            ]
          ]
        }
      },
      {
        "h": "Finding and rebroadcasting the same transaction",
        "p": [
          "You need the raw transaction hex. Your wallet may keep it under the transaction details, and Bitcoin Core can often rebuild it from its wallet with <code>gettransaction</code> when the wallet still lists the transaction. If you saved the raw hex or the wallet can show it, send those exact bytes again with <code>sendrawtransaction</code> or a block explorer's broadcast box.",
          "Before you broadcast, check whether the txid still exists. If a different transaction has already spent one of its inputs, the node will reject the rebroadcast as a conflict and the wallet balance will explain what happened. If the node rejects it with <code>min relay fee not met</code> or <code>mempool min fee not met</code>, the fee is now below what the network will keep, so rebuild at a higher fee instead of resending."
        ],
        "code": {
          "lines": [
            "# Check the raw transaction in your own node",
            "bitcoin-cli gettransaction <txid> true   # includes hex if known to wallet",
            "",
            "# Does it pass node policy right now?",
            "bitcoin-cli testmempoolaccept '[\"<raw_hex>\"]'",
            "",
            "# Broadcast the original signed bytes again",
            "bitcoin-cli sendrawtransaction \"<raw_hex>\"",
            "",
            "# If rejected for low fee, bump first (RBF) or build a CPFP child",
            "# - RBF: rebuild spending the same inputs with a higher fee",
            "# - CPFP: spend one of the unconfirmed outputs with a high fee"
          ]
        }
      },
      {
        "h": "Choosing the recovery path",
        "p": [
          "If the transaction signals RBF, rebuilding it with a higher fee is the cleanest fix. Full-RBF nodes also accept a replacement even without the signal, but your wallet has to let you create one. If you cannot replace it, or the recipient needs the payment to land and owns the output, CPFP lets a new child transaction pay for the pair.",
          "There is no harm in waiting longer if the amount is small. An unconfirmed transaction does not expire on the blockchain; its outputs are simply unavailable to you until it confirms or its input is spent elsewhere. Just avoid creating new transactions that spend the same coins while you decide."
        ],
        "warn": "Do not send a second payment to the same recipient unless you understand the conflict. If the original transaction later confirms too, you will have paid twice, and if you use the same inputs the node will treat the second payment as a replacement only if it pays more fee."
      }
    ],
    "faq": [
      {
        "q": "How long does Bitcoin keep an unconfirmed transaction?",
        "a": "Bitcoin Core's default mempool expiry is 336 hours, or 14 days, after which the transaction is removed from that node's mempool. Other nodes and mining pools have their own policies, so a transaction can disappear from one explorer while still sitting in another node's mempool."
      },
      {
        "q": "Will rebroadcasting create a new transaction ID?",
        "a": "No. Rebroadcasting the same raw transaction bytes gives exactly the same txid, because the txid is a hash of the transaction data. Only rebuilding the transaction with different inputs, outputs or fee produces a new txid."
      },
      {
        "q": "Can I get my money back if it was dropped?",
        "a": "Nothing was taken: the coins are still sitting on the inputs the transaction tried to spend. You can rebuild a new transaction spending those coins to any address, including your own wallet, at a fee that will confirm."
      },
      {
        "q": "My wallet shows the transaction as pending forever. What now?",
        "a": "The wallet is probably still tracking the original txid while the network has already evicted it. Check the txid on a mempool explorer. If it is gone, use the wallet's speed-up or cancel option, or rebuild the transaction manually at a higher fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck",
        "d": "Fee rate, mempool backlog and confirmation targets."
      },
      {
        "h": "/qa/crypto-btc-rbf-insufficient-fee-incremental-relay.html",
        "t": "Why an RBF bump says insufficient fee",
        "d": "The fee rules a replacement must satisfy."
      },
      {
        "h": "/qa/crypto-btc-estimatesmartfee-vs-explorer-estimate.html",
        "t": "Wallet fee estimate vs mempool.space",
        "d": "How to pick a sat/vB rate that will confirm."
      }
    ]
  },
  {
    "slug": "crypto-btc-virtual-size-weight-units-segwit-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "Why does a SegWit Bitcoin transaction pay by vbytes instead of its raw size?",
    "shortQ": "SegWit gives witness data a 75% discount, so Bitcoin measures transactions in weight units: non-witness bytes count 4 weight units each and witness bytes count 1. Virtual size is weight divided by 4, and the fee is quoted per virtual byte. That is why a transaction that is 200 bytes on the wire can be billed as roughly 110 to 140 vbytes.",
    "title": "Bitcoin vbytes vs Weight Units: How SegWit Fees Work | AutoCat",
    "desc": "Bitcoin fees are quoted in sat/vB, where vbytes are weight divided by four. SegWit and Taproot witness bytes cost one weight unit each, cutting the billed size by up to 75%.",
    "keywords": "bitcoin vbytes vs bytes, weight units bitcoin, segwit fee discount, virtual size calculation, witness discount, sat per vbyte, taproot transaction size",
    "lede": "When a wallet quotes a Bitcoin fee as 12 sat/vB, the vB does not mean the number of bytes your transaction occupies on the wire. After SegWit, Bitcoin measures transaction size in weight units. Each byte of the non-witness part of a transaction costs 4 weight units, while each byte of witness data costs 1. Virtual size is the weight divided by four, so the signature data that SegWit moved into the witness is billed at a quarter of the rate.",
    "short": [
      {
        "b": "Weight counts base bytes four times.",
        "t": "Non-witness bytes cost 4 weight units each; witness bytes cost 1, so witness data is 75% cheaper."
      },
      {
        "b": "Virtual size is weight divided by four.",
        "t": "A transaction's billed size is its weight in weight units divided by 4, rounded up to a whole vbyte."
      },
      {
        "b": "Fee equals sat/vB times virtual size.",
        "t": "The same fee rate on a smaller vsize means a lower fee than a pre-SegWit transaction of the same raw bytes would pay."
      }
    ],
    "blocks": [
      {
        "h": "The weight formula",
        "p": [
          "Bitcoin's block weight limit is 4,000,000 weight units. A transaction's weight is the base size (everything outside the witness) multiplied by three, plus the total size including witness data. Equivalently, base bytes count four and witness bytes count one. Virtual size is <code>ceil(weight / 4)</code>, and wallets and mempool explorers quote fee rates as satoshis per virtual byte.",
          "Before SegWit, size and virtual size were the same number of bytes, and the infamous 1 MB block limit applied directly. SegWit raised the effective block capacity to 4 million weight units while keeping old nodes compatible, and the witness discount gave a reason to put signatures where they no longer count four times."
        ],
        "table": {
          "head": [
            "Transaction shape",
            "Approx raw bytes",
            "Approx weight units",
            "Approx vbytes"
          ],
          "rows": [
            [
              "Legacy P2PKH, 1 input, 2 outputs",
              "226",
              "904",
              "226"
            ],
            [
              "SegWit P2WPKH, 1 input, 2 outputs",
              "222",
              "563",
              "141"
            ],
            [
              "Taproot P2TR, 1 input, 2 outputs",
              "195",
              "448",
              "112"
            ],
            [
              "SegWit P2WPKH, 2 inputs, 2 outputs",
              "342",
              "865",
              "217"
            ]
          ]
        }
      },
      {
        "h": "Calculating the fee from weight units",
        "p": [
          "To reproduce the number your wallet displays, split the transaction into base bytes and witness bytes. Multiply base bytes by 4, add the witness bytes, divide by 4 and round up. Multiply that virtual size by the fee rate in sat/vB. The result is the minimum fee that will pay that rate.",
          "For a Taproot input the signature sits in the witness and is a single Schnorr signature plus the pubkey or script data, so the billed size is smaller again. Mixing input types in one transaction adds the weight of each input and output; the discount applies only to the witness portion."
        ],
        "code": {
          "lines": [
            "# Virtual size from a decoded transaction",
            "base_bytes    = 110     # everything except witness data",
            "witness_bytes = 107     # witness part only",
            "",
            "weight = base_bytes * 3 + (base_bytes + witness_bytes)",
            "# same as: base_bytes * 4 + witness_bytes",
            "vsize = (weight + 3) // 4          # ceil(weight / 4)",
            "",
            "fee_rate = 12                       # sat/vB",
            "fee_sat  = vsize * fee_rate",
            "# fee_sat = 141 * 12 = 1,692 sat for the example P2WPKH tx"
          ]
        }
      },
      {
        "h": "Why wallets can quote a different byte count",
        "p": [
          "A block explorer may show the raw size in bytes and the virtual size separately. If you compare the explorer's byte count to your wallet's fee, you may think the wallet overcharged. Check which number the wallet used; if it multiplied by virtual size, the numbers agree. Some wallets report the fee rate in sat/vB and the size in vbytes, while others report both raw bytes and weight.",
          "Fee estimators also differ. The fee you pay is the fee rate you chose multiplied by the transaction's virtual size. A transaction with many inputs has a larger virtual size and therefore costs more at the same rate, which is why consolidating many small UTXOs during a quiet period can save money later."
        ],
        "ul": [
          "<b>sat/vB is per virtual byte.</b> Not per byte on the wire; the witness discount is already baked into the number.",
          "<b>More inputs means larger vsize.</b> Each new input adds roughly 57 to 68 vbytes depending on type.",
          "<b>Change output adds about 31 to 43 vbytes.</b> That cost is part of why wallets avoid creating tiny change outputs.",
          "<b>Schnorr signatures save weight.</b> Taproot key-path spends are smaller than separate ECDSA signature and pubkey witnesses."
        ]
      }
    ],
    "faq": [
      {
        "q": "Is weight the same as virtual size?",
        "a": "No. Weight is measured in weight units and is always about four times the virtual size. Virtual size is weight divided by four and rounded up. Fee rates on mempool explorers are quoted per virtual byte."
      },
      {
        "q": "Why is my SegWit transaction bigger than 1 MB in raw weight terms?",
        "a": "It is not bigger than a block: the block limit is 4 million weight units, not 1 million bytes. A transaction can be around 100 vbytes and still only use about 400 weight units. Old nodes that do not understand SegWit see the transaction without witness data and count it at the old rate."
      },
      {
        "q": "Does a legacy address pay more than a SegWit address for the same transfer?",
        "a": "For the same number of inputs and outputs, a legacy P2PKH transaction has a larger virtual size because its signature and pubkey count at full weight. Sending from a native SegWit bc1q or Taproot bc1p address therefore costs less at the same sat/vB rate."
      },
      {
        "q": "How do I convert a fee in satoshis to sat/vB?",
        "a": "Divide the fee in satoshis by the transaction's virtual size. For example, 2,000 sat paid on a 141 vbyte transaction is about 14.2 sat/vB. If the result is far below the fee you set, check whether you were looking at raw bytes instead of vbytes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Taproot bc1p addresses and exchanges",
        "d": "Why bc1p addresses differ and some services still reject them."
      },
      {
        "h": "/qa/crypto-btc-estimatesmartfee-vs-explorer-estimate.html",
        "t": "Wallet fee estimate vs mempool.space",
        "d": "What sat/vB targets mean for confirmation."
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Min relay fee not met",
        "d": "Why a low sat/vB fee can be rejected before broadcast."
      }
    ]
  },
  {
    "slug": "crypto-btc-coin-selection-change-output-branch-bound",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · UTXO",
    "question": "Why did my Bitcoin wallet create a change output, and how does coin selection pick UTXOs?",
    "shortQ": "A Bitcoin wallet chooses which UTXOs to spend and how much change to return. Bitcoin Core uses Branch-and-Bound to look for an exact match with no change, falls back to a knapsack or largest-first search, and adds a change output when the leftover is above the dust threshold. A change output costs extra vbytes now and creates another coin to spend later.",
    "title": "Bitcoin Coin Selection and Why You Get Change Outputs | AutoCat",
    "desc": "Bitcoin coin selection decides which UTXOs a transaction spends. Branch-and-Bound prefers a changeless match; otherwise the wallet adds change and pays for its extra vbytes.",
    "keywords": "bitcoin coin selection, branch and bound bitcoin, change output bitcoin, utxo selection, coin control, bitcoin change address, bitcoin fee change output",
    "lede": "A Bitcoin wallet holds a pile of unspent transaction outputs, not a balance in an account. When you send money, the wallet picks some of those UTXOs as inputs, adds up their value, pays the recipient and sends whatever is left back to a change address of its own. The selection algorithm decides how many inputs you need, whether you get a change output, and how much the transaction costs in fees now and in the future.",
    "short": [
      {
        "b": "Wallets spend whole UTXOs.",
        "t": "There is no partial spend of a coin: the wallet selects inputs whose total covers the amount plus fee, and the excess comes back as change."
      },
      {
        "b": "Branch-and-Bound tries to avoid change.",
        "t": "Bitcoin Core's default tries to find a combination of inputs that lands within the fee range of the target with no change output at all."
      },
      {
        "b": "Change is not free.",
        "t": "A change output adds about 31 to 43 vbytes to this transaction and leaves a new UTXO that will cost vbytes again when you spend it."
      }
    ],
    "blocks": [
      {
        "h": "How the common selection algorithms differ",
        "p": [
          "Bitcoin Core's wallet uses Branch-and-Bound first. It searches combinations of available UTXOs for a total that covers the amount plus the fee with a tiny leftover that can be dropped into the fee, producing a transaction with no change. If no combination is close enough, the wallet falls back to a change-making search that often picks the smallest set of inputs that covers the target, or a knapsack-style algorithm for many small coins.",
          "Other wallets use simpler strategies. Largest-first grabs the biggest UTXOs until the target is covered. Random selection and privacy-focused wallets try to avoid linking coins that belong to the same cluster. Whatever the method, the wallet never tells a miner which UTXO to spend; it builds a specific input list and you pay by the virtual size of that list."
        ],
        "table": {
          "head": [
            "Algorithm",
            "Goal",
            "Change output",
            "When it wins"
          ],
          "rows": [
            [
              "Branch-and-Bound",
              "Exact match with no change",
              "Usually none",
              "You have coins that fit the amount closely"
            ],
            [
              "Knapsack / change-making",
              "Smallest covering set",
              "Usually one",
              "You need to pay an amount that falls between coin sizes"
            ],
            [
              "Largest-first",
              "Fewest inputs",
              "Often one",
              "Mempool fees are high and fewer inputs save vbytes"
            ],
            [
              "Privacy / random",
              "Avoid linking UTXOs",
              "Often one",
              "You care more about privacy than a few hundred satoshis"
            ]
          ]
        }
      },
      {
        "h": "A change output's real cost",
        "p": [
          "Suppose you send 100,000 sat from a 300,000 sat UTXO. The wallet has to spend the whole UTXO, pay the recipient, and send roughly 199,000 sat back to a change address. That change output adds about 31 vbytes for a P2WPKH output or 43 vbytes for a P2PKH output. At 20 sat/vB that is 620 to 860 extra satoshis on this transaction alone.",
          "The change then becomes a new UTXO that will be an input later, adding around 68 vbytes to a future transaction. Over time, a wallet with hundreds of tiny change outputs pays more in fees than one with a handful of larger coins. Consolidating small UTXOs when the mempool is quiet is the usual way to keep future fees down."
        ],
        "code": {
          "lines": [
            "# Change output cost at 20 sat/vB",
            "change_output_vbytes = 31          # P2WPKH output",
            "cost_now = change_output_vbytes * 20   # 620 sat extra this tx",
            "",
            "future_input_vbytes = 68           # P2WPKH input when spent",
            "cost_later = future_input_vbytes * 20  # 1,360 sat if fees stay at 20",
            "",
            "# Dropping a dust-sized change into the fee avoids both costs",
            "dust_threshold_p2wpkh = 294        # sat, below this change is not created",
            "if leftover < dust_threshold_p2wpkh: add_to_fee()"
          ]
        }
      },
      {
        "h": "Using coin control to control the choice",
        "p": [
          "Most desktop wallets offer coin control: a list of your UTXOs with checkboxes. Select the ones you want to spend and the wallet will build the transaction from those. This is useful for spending a small UTXO to keep the input count down, for avoiding an inscribed UTXO, and for keeping certain coins apart for privacy.",
          "A change output is not a mistake or a sign of double spending. It is how the UTXO model returns the unused value to you. The change address belongs to your wallet, and the amount minus the fee is exactly what you did not send. Look at the transaction inputs and outputs in a block explorer: inputs sum to outputs plus fee, and the change output goes to an address your wallet controls."
        ],
        "ul": [
          "<b>Fewer inputs, smaller tx.</b> Choosing one large UTXO over five small ones can save hundreds of vbytes.",
          "<b>Leave inscribed UTXOs out.</b> Coin control lets you avoid spending an Ordinals or Runes UTXO by accident.",
          "<b>Do not consolidate near a busy mempool.</b> Consolidating at high fees can cost more than the future savings.",
          "<b>Expect a change address you have not seen.</b> Most wallets derive a fresh change address for privacy."
        ]
      }
    ],
    "faq": [
      {
        "q": "Does the change go back to my wallet?",
        "a": "Yes. The change output is sent to an address derived from your own wallet, usually a fresh change address. Your wallet balance after the transaction equals what you did not send minus the network fee."
      },
      {
        "q": "Why did the wallet make no change output?",
        "a": "The leftover after paying the recipient and fee was below the dust threshold, so the wallet added it to the fee instead of creating an output that would be uneconomical to spend later. This is normal and is not a lost coin."
      },
      {
        "q": "Should I consolidate my Bitcoin UTXOs?",
        "a": "Only when the mempool is quiet and the UTXOs are not tied to inscriptions or other assets. Combining small coins into fewer larger ones makes future transactions smaller and cheaper, but doing it during a fee spike can cost more than you save."
      },
      {
        "q": "What is coin control?",
        "a": "Coin control is a wallet feature that shows your individual UTXOs and lets you choose which ones the transaction spends. It is useful for keeping inputs small, avoiding particular UTXOs and improving privacy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Unconfirmed UTXOs and insufficient funds",
        "d": "Why unconfirmed outputs are locked in the wallet until they confirm."
      },
      {
        "h": "/qa/crypto-btc-no-change-output-dust-into-fee.html",
        "t": "Why a change output disappeared",
        "d": "Dust leftover added to the fee instead of a change output."
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "The 546 satoshi dust limit",
        "d": "Why tiny outputs are refused or dropped."
      }
    ]
  },
  {
    "slug": "crypto-btc-gap-limit-restored-wallet-missing-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Wallets",
    "question": "Why does my restored Bitcoin wallet show a zero or missing balance?",
    "shortQ": "Bitcoin wallets derive addresses in order and stop scanning after a convention called the gap limit, 20 consecutive unused addresses in BIP-44. If you used an address beyond that gap without using the addresses before it, restoring from the seed will not search far enough and the coins look missing. Raise the gap limit or rescan the wallet to find them.",
    "title": "Bitcoin Wallet Gap Limit: Restored Balance Missing | AutoCat",
    "desc": "A restored Bitcoin wallet can show zero because it only scans 20 unused addresses ahead. How the BIP-44 gap limit works and how to raise it in Electrum or Sparrow.",
    "keywords": "bitcoin gap limit, restored wallet zero balance, bitcoin balance missing after restore, bip44 gap limit 20, electrum gap limit, sparrow gap limit, rescan bitcoin wallet",
    "lede": "You restore a wallet from its seed phrase and the balance comes back as zero, even though you know there is Bitcoin at those addresses. In most cases the coins are still there: wallets only scan a limited number of unused addresses ahead of the last one they used, and that convention is the gap limit. Any address created past the gap, without using the ones in between, sits beyond what a default restore will search.",
    "short": [
      {
        "b": "The gap limit is 20 unused addresses.",
        "t": "BIP-44 recommends that a wallet stop generating addresses after 20 consecutive addresses that have never received a transaction."
      },
      {
        "b": "Wallets derive addresses in order.",
        "t": "The seed deterministically produces address 0, 1, 2 and so on, and the restore scans that sequence until it hits the gap."
      },
      {
        "b": "Raising the limit finds the missing address.",
        "t": "Electrum and Sparrow let you set a larger gap limit or rescan, which walks further along the derivation path and picks up the balance."
      }
    ],
    "blocks": [
      {
        "h": "What the gap limit is and why wallets use it",
        "p": [
          "A wallet cannot scan addresses forever. BIP-44 set a practical convention: wallets generate addresses in sequence and, after 20 consecutive addresses with no transaction history, assume no earlier-derived address will be used again. That lets a restore stop in reasonable time while still finding every address a normal wallet would have handed out.",
          "The convention breaks when a wallet skips ahead. Some services or manual workflows generate address number 40 without ever using addresses 20 to 39, perhaps to keep invoices apart. A standard restore scans to 20 unused addresses, sees an empty gap, and stops before reaching 40. The coins are on chain, but the restored wallet never looked at that address."
        ],
        "table": {
          "head": [
            "Wallet",
            "Default gap limit",
            "How to search further"
          ],
          "rows": [
            [
              "Electrum",
              "20",
              "Wallet menu, Preferences, Gap limit; raise it and rescan"
            ],
            [
              "Sparrow",
              "20",
              "Settings, Server, Gap limit, then rescan the wallet"
            ],
            [
              "Bitcoin Core descriptor wallet",
              "Keypool and lookahead set by the descriptor range",
              "Import a descriptor with a higher /0/* range and rescan"
            ],
            [
              "Most mobile wallets",
              "20",
              "Usually no setting; restore the seed in a desktop wallet to recover"
            ]
          ]
        }
      },
      {
        "h": "Checking whether this is your problem",
        "p": [
          "Find a public address from the missing coins. If you never noted one, check where the balance came from: a prior wallet, an exchange withdrawal or an old transaction list. Paste that address into a block explorer. If it still holds the coins or shows the transaction history, the money is on chain and the restore simply is not scanning that address.",
          "Then check the derivation path. Addresses that start with <code>bc1q</code> or <code>1</code> or <code>3</code> map to different paths: native SegWit is usually <code>m/84'/0'/0'</code>, legacy <code>m/44'/0'/0'</code> and nested SegWit <code>m/49'/0'/0'</code>. Restoring the wrong script type can show zero even with the correct gap limit, so set the address type to the one the missing address uses."
        ],
        "code": {
          "lines": [
            "# Typical Bitcoin derivation paths by address type",
            "m/44'/0'/0'/0/i    legacy P2PKH        addresses starting with 1",
            "m/49'/0'/0'/0/i    nested SegWit        addresses starting with 3",
            "m/84'/0'/0'/0/i    native SegWit        addresses starting with bc1q",
            "m/86'/0'/0'/0/i    Taproot              addresses starting with bc1p",
            "",
            "# If you used address index i = 40 and never used 20..39,",
            "# a gap limit of 20 stops scanning at index 20 and misses it."
          ]
        }
      },
      {
        "h": "Recovering the balance",
        "p": [
          "In Electrum, open Preferences, find the gap limit option, raise it to a value past the highest address index you used, and restart the wallet so it rescans. In Sparrow, raise the gap limit in the server settings and rescan from the beginning. In Bitcoin Core, import descriptors that cover a wider index range and rescan the chain.",
          "If the wallet does not expose a gap limit setting, restore the seed in a desktop wallet that does rather than moving the coins blindly. You can also import the specific private key or descriptor for the missing address if you know its derivation path. Once the balance appears, sweep the funds to a fresh address within the normal range so future restores find them."
        ],
        "warn": "Never type your seed phrase into a website that claims to check a gap limit or find missing Bitcoin. A legitimate wallet app runs locally; any site asking for the 12 or 24 words can take every coin that the phrase controls."
      }
    ],
    "faq": [
      {
        "q": "Where are my coins if the address is past the gap limit?",
        "a": "They are still on the Bitcoin blockchain at that address. A gap limit is only a wallet scanning rule; it does not affect ownership. Raising the gap limit and rescanning, or importing the key for that address directly, brings them back into the wallet."
      },
      {
        "q": "Why did my wallet use an address past the gap limit in the first place?",
        "a": "Some wallets and payment services create addresses in batches or skip indexes to keep different customers apart. If you imported a watch-only wallet or used an air-gapped workflow that generated several addresses ahead, the sequence can have unused addresses in the middle."
      },
      {
        "q": "Could a zero balance after restore be a different problem?",
        "a": "Yes. It can also come from the wrong derivation path, the wrong script type, a passphrase (BIP-39 extension word) that was omitted, or restoring a different seed. Check the address that should hold the coins on an explorer first to confirm the funds exist on chain."
      },
      {
        "q": "Does every wallet have the same gap limit?",
        "a": "Most follow the BIP-44 convention of 20, but the number is an implementation choice. Some privacy-focused wallets use a larger gap, and some exchanges generate addresses with a different scheme, which is why a desktop wallet with a configurable limit is the usual recovery tool."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html",
        "t": "BIP-39 mnemonic checksum invalid",
        "d": "Another reason a restored wallet shows zero: a misread or invalid seed."
      },
      {
        "h": "/qa/crypto-btc-descriptor-checksum-invalid-import.html",
        "t": "Bitcoin descriptor checksum errors",
        "d": "Importing a range descriptor to scan more addresses."
      },
      {
        "h": "/qa/crypto-electrum-wallet-server-not-connected.html",
        "t": "Electrum not connected to a server",
        "d": "Fix the connection before a rescan can finish."
      }
    ]
  },
  {
    "slug": "crypto-btc-descriptor-checksum-invalid-import",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Wallets",
    "question": "Why does my Bitcoin wallet reject a descriptor with an invalid checksum?",
    "shortQ": "Bitcoin output descriptors carry an 8-character checksum after a # sign, defined in BIP-380. If any character in the descriptor is wrong, missing or reformatted, the checksum does not match and the wallet refuses to import it. Recompute the checksum with Bitcoin Core's getdescriptorinfo or copy the exact descriptor your wallet generated.",
    "title": "Bitcoin Descriptor Checksum Invalid: How to Fix Import | AutoCat",
    "desc": "A Bitcoin descriptor ends with #checksum. One wrong character or a stripped wildcard makes it invalid. How the BIP-380 checksum works and how to recompute it.",
    "keywords": "bitcoin descriptor checksum invalid, getdescriptorinfo, bip380 descriptor checksum, importdescriptors invalid checksum, bitcoin core descriptor import, xpub descriptor checksum",
    "lede": "Bitcoin Core and modern wallets describe accounts with output descriptors: a compact expression such as <code>wpkh(xpub.../0/*)</code> that says exactly how to derive addresses. BIP-380 added an 8-character checksum to catch typos, printed after a <code>#</code>. If the checksum does not match the text, the wallet rejects the descriptor with an invalid-checksum error, which usually means something was changed in transit, a character was dropped or the descriptor was edited without recomputing the checksum.",
    "short": [
      {
        "b": "The checksum is part of the descriptor.",
        "t": "BIP-380 appends an 8-character checksum after # so a single typo can be detected before keys or ranges are imported."
      },
      {
        "b": "Editing the text breaks the match.",
        "t": "Changing a key, a derivation path, a wildcard or even a space invalidates the checksum until it is recomputed."
      },
      {
        "b": "Recompute with getdescriptorinfo.",
        "t": "Bitcoin Core's getdescriptorinfo takes an unchecksummed descriptor and returns the full form with the correct checksum."
      }
    ],
    "blocks": [
      {
        "h": "Reading a descriptor piece by piece",
        "p": [
          "A descriptor starts with a function that names the output type, such as <code>wpkh()</code> for native SegWit, <code>pkh()</code> for legacy, <code>tr()</code> for Taproot or <code>sh()</code> for script hash. Inside are keys or xpubs and derivation steps. The <code>/0/*</code> suffix is the external chain and the wildcard range for addresses, and the <code>#</code> followed by eight characters is the checksum.",
          "A common failure is copying a descriptor from a chat or a web page where a line break was inserted or a character was changed. Another is stripping the <code>#checksum</code> because it looks like noise: some imports accept an unchecksummed descriptor and compute it themselves, but a wallet that requires a checksum will reject the wrong or missing one."
        ],
        "table": {
          "head": [
            "Part",
            "Example",
            "Mistake that breaks import"
          ],
          "rows": [
            [
              "Output type",
              "wpkh( ... )",
              "Using pkh() for a bc1q key changes the addresses and the checksum"
            ],
            [
              "Key or xpub",
              "xpub6C...",
              "A truncated or case-changed key; xpub vs xprv"
            ],
            [
              "Derivation path",
              "/0/*",
              "Losing the wildcard or hardened marker '"
            ],
            [
              "Checksum",
              "#8fgh3abc",
              "Dropped, edited or carried over after changing the descriptor"
            ],
            [
              "Range",
              "range=[0,1000]",
              "Editing the range without recomputing the checksum"
            ]
          ]
        }
      },
      {
        "h": "Recomputing the checksum",
        "p": [
          "The simplest repair is to remove the <code>#...</code> part, pass the rest to <code>getdescriptorinfo</code> in Bitcoin Core, and copy the <code>descriptor</code> field from the result. That field contains the same expression with the correct 8-character checksum. If the descriptor has an error beyond the checksum, such as an invalid key or a missing wildcard, getdescriptorinfo will report that instead.",
          "When you paste the result into an import command such as <code>importdescriptors</code>, keep the quotes intact and include the timestamp or active flag the wallet expects. A descriptor for a watch-only wallet should use the public xpub and a wildcard range; a spending wallet uses the private key or xprv in the same format."
        ],
        "code": {
          "lines": [
            "# Pass the descriptor without its checksum to Bitcoin Core",
            "bitcoin-cli getdescriptorinfo \"wpkh(xpub6C.../0/*)\"",
            "",
            "# The reply includes the descriptor with the correct checksum:",
            "# { \"descriptor\": \"wpkh(xpub6C.../0/*)#8fgh3abc\", ... }",
            "",
            "# Import the full descriptor (with checksum) and rescan",
            "bitcoin-cli importdescriptors '[{\"desc\":\"wpkh(xpub6C.../0/*)#8fgh3abc\",\"timestamp\":\"now\",\"active\":true}]'"
          ]
        }
      },
      {
        "h": "After the checksum passes",
        "p": [
          "A valid checksum only proves the text is what the author intended; it does not prove the xpub belongs to your wallet. Check the first few derived addresses against the addresses you know before you trust a watch-only import. If the addresses match, the descriptor is right and any missing balance is a scanning issue such as a gap limit.",
          "Keep the checksummed descriptor somewhere safe. For a watch-only wallet it is fine to share with people who need to see your addresses, because an xpub cannot spend. For a spending descriptor that contains an xprv or private key, treat it like the seed phrase and never paste it into a website."
        ],
        "warn": "A descriptor containing an xprv or private key is as sensitive as the seed phrase itself. Only import it into your own wallet software, never into a web page."
      }
    ],
    "faq": [
      {
        "q": "What is the Bitcoin descriptor checksum for?",
        "a": "BIP-380 defines an 8-character checksum printed after a # at the end of a descriptor. It is designed to catch typos and copy errors, especially in long xpubs and derivation paths, before a wallet imports the wrong keys or range."
      },
      {
        "q": "Can I import a descriptor without the checksum?",
        "a": "Some tools accept a descriptor without the checksum and compute it internally, while others require the full checksummed form. If your wallet rejects the unchecksummed version, run getdescriptorinfo to produce the checksum and paste the full result."
      },
      {
        "q": "Why does my descriptor work for one address but fail after a wildcard?",
        "a": "The wildcard is part of the checksummed text. If you remove or alter the * or change the range brackets, the checksum no longer matches, and some wallets also reject ranges that are too large. Recompute the checksum after every change."
      },
      {
        "q": "My checksum is valid but the balance is zero. What now?",
        "a": "Check the derivation path and the address type. A descriptor for the wrong script type derives different addresses from the same key. Compare the first derived address with one you know from the wallet and confirm you are using the same xpub and chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html",
        "t": "BIP-39 mnemonic checksum invalid",
        "d": "Another seed or path reason a descriptor derives the wrong addresses."
      },
      {
        "h": "/qa/crypto-btc-gap-limit-restored-wallet-missing-balance.html",
        "t": "Gap limit and missing balances",
        "d": "Why a valid descriptor can still show zero balance."
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Bitcoin Core wallet and rescan errors",
        "d": "What to do when a descriptor wallet is not found or needs a rescan."
      }
    ]
  },
  {
    "slug": "crypto-btc-inscription-utxo-burned-as-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Ordinals",
    "question": "How do I stop my wallet from spending an Ordinals inscription UTXO as a fee?",
    "shortQ": "An inscription lives on a specific satoshi inside a specific UTXO. A wallet that does not read Ordinals data sees that UTXO as ordinary money and may spend it as an input, sending the inscribed satoshi to a miner or a recipient. Keep inscription UTXOs in an Ordinals-aware wallet, freeze or coin-control them, and never consolidate them with plain Bitcoin.",
    "title": "How to Keep Ordinals Inscriptions From Being Burned as Fees | AutoCat",
    "desc": "A non-Ordinals Bitcoin wallet can spend your inscribed UTXO like any coin and the inscription is lost to a miner. How to freeze, separate and send inscription UTXOs safely.",
    "keywords": "ordinals inscription burned as fee, protect inscription utxo, ordinals aware wallet, bitcoin inscription utxo spent, sparrow freeze utxo, ordinal satoshi lost fee",
    "lede": "An Ordinals inscription is not a separate token on a side chain; it is data attached to a particular satoshi in a particular UTXO. Bitcoin's base layer does not know what an inscription is. A wallet that treats that UTXO as ordinary Bitcoin can select it to pay a fee or make a payment, and the inscribed satoshi goes wherever the transaction sends it, often to a miner as fee. Keeping inscriptions safe is about controlling which UTXOs a wallet is allowed to spend.",
    "short": [
      {
        "b": "An inscription is a satoshi in a UTXO.",
        "t": "The data lives in the witness of the transaction that created the UTXO, and the satoshi itself is an ordinary sat that wallets can spend."
      },
      {
        "b": "Unaware wallets spend it normally.",
        "t": "Bitcoin Core and most ordinary wallets do not parse Ordinals data, so the UTXO appears as a normal coin in coin selection."
      },
      {
        "b": "Separate and freeze the UTXO.",
        "t": "Use an Ordinals-aware wallet, keep inscription UTXOs apart from spending coins, and freeze or coin-control them so they are never inputs to a payment."
      }
    ],
    "blocks": [
      {
        "h": "Why inscriptions get burned by accident",
        "p": [
          "When you inscribe, the inscription satoshi usually sits in a small UTXO, often 10,000 satoshis or 546 satoshis of postage. If that UTXO later lands in a wallet that does not understand Ordinals, the wallet sees an available input. A consolidation, a fee payment or a large send can pick it up, and because the inscription data only rides with the satoshi, the inscription moves with the transaction to whichever output or fee the wallet chose.",
          "If the inscribed satoshi is spent as part of the fee, it goes to a miner and is effectively gone from your control. If it is sent to a recipient or an exchange, they may not value it and the inscription can be lost. None of this is a bug in Bitcoin; it is the result of spending a UTXO you meant to keep."
        ],
        "table": {
          "head": [
            "Wallet behavior",
            "Sees inscription?",
            "Risk"
          ],
          "rows": [
            [
              "Ordinals-aware wallet (Xverse, UniSat, Ordinals Wallet)",
              "Yes, shows inscription UTXOs separately",
              "Low if you use its send-inscription flow"
            ],
            [
              "Sparrow with coin control and UTXO freeze",
              "No, but you can lock specific UTXOs",
              "Low if you freeze every inscription UTXO"
            ],
            [
              "Bitcoin Core descriptor wallet",
              "No",
              "High: coin selection may spend it"
            ],
            [
              "Exchange or custodial wallet",
              "No",
              "Very high: sending an inscription to an exchange can lose it"
            ]
          ]
        }
      },
      {
        "h": "Protecting an inscription step by step",
        "p": [
          "First, move inscription UTXOs into a wallet that is dedicated to Ordinals or into a dedicated account you never use for ordinary spending. Do not mix plain BTC and inscribed UTXOs in the same wallet if you can avoid it. For an air-gapped or watch-only setup, keep the inscription funds in a separate descriptor or account.",
          "Second, freeze or lock the UTXO in your wallet. Sparrow lets you right-click a UTXO and lock it so coin selection ignores it; Ordinals wallets keep inscription UTXOs out of normal sends by default. Third, when you do want to move the inscription, use the wallet's send-inscription function rather than a normal send, so the satoshi lands in the right output and you keep the data intact."
        ],
        "ul": [
          "<b>Dedicated wallet or account.</b> Keep Ordinals and plain Bitcoin separate from the start.",
          "<b>Freeze the UTXO.</b> Lock it so normal coin selection cannot touch it.",
          "<b>Use the inscription send flow.</b> It builds the transaction so the inscribed satoshi stays in a known output.",
          "<b>Avoid consolidation.</b> Never sweep a wallet that holds inscriptions with a normal consolidate function."
        ]
      },
      {
        "h": "Checking before you spend",
        "p": [
          "Before any large Bitcoin transaction from a wallet that has ever received an inscription, review the selected inputs. In a wallet with coin control, expand the inputs list and check that no small postage-sized UTXO is included. On a block explorer, you can see the outputs of the transaction that created an inscription; keep a note of the UTXO outpoint so you recognise it.",
          "If you have already spent an inscription UTXO by accident, the transaction is final once confirmed. The satoshi's location can be traced from the transaction outputs, but whoever received it now controls it. Prevention is the only reliable protection, because nothing on the base chain will stop a wallet from spending a UTXO it does not know is special."
        ],
        "warn": "Never send an inscribed UTXO to a cryptocurrency exchange. Exchanges do not credit ordinals and may sweep the satoshi into a hot wallet. If you must sell an inscription, use an Ordinals marketplace that handles inscriptions explicitly."
      }
    ],
    "faq": [
      {
        "q": "What happens to an inscription if its UTXO is used as a fee?",
        "a": "The inscribed satoshi is consumed by the transaction and paid to a miner as part of the fee. Full nodes still have the inscription data in the transaction record, but nobody controls that satoshi anymore in a normal wallet, so the inscription is effectively lost."
      },
      {
        "q": "Does Bitcoin Core know about inscriptions?",
        "a": "No. Bitcoin Core validates transactions and tracks UTXOs; it does not interpret Ordinals data. A descriptor wallet in Core can still spend an inscription UTXO like any other coin, which is why Ordinals users rely on coin control or dedicated wallets."
      },
      {
        "q": "Can I move an inscription without losing it?",
        "a": "Yes. Use an Ordinals-aware wallet's send-inscription action, which sends the inscribed satoshi to a new address while keeping the inscription intact. Do not use a normal send or consolidation, which may split the satoshi or attach it to a change output."
      },
      {
        "q": "How do I know which UTXO holds an inscription?",
        "a": "Your Ordinals-aware wallet shows it. You can also look at the transaction that inscribed it on an Ordinals explorer and note the output that holds the inscribed satoshi. Keep that outpoint on a list and never select it as a normal input."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "Ordinals dust UTXOs and BRC-20",
        "d": "Why Ordinals and BRC-20 transactions need small postage outputs."
      },
      {
        "h": "/qa/crypto-ordinals-inscription-not-showing-wallet.html",
        "t": "Inscription not showing in a wallet",
        "d": "Why a normal wallet does not display an inscription."
      },
      {
        "h": "/qa/crypto-btc-brc20-commit-reveal-two-transactions.html",
        "t": "BRC-20 commit and reveal",
        "d": "How inscription transactions are built in two steps."
      }
    ]
  },
  {
    "slug": "crypto-btc-runes-runestone-op-return-utxo",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Runes",
    "question": "How does a Runes transfer attach to a Bitcoin UTXO, and what is a runestone?",
    "shortQ": "A Runes transfer encodes its instructions in a runestone placed in an OP_RETURN output. The runestone lists edicts that assign rune balances to output indexes, and a pointer chooses the default output for any unallocated balance. The runes end up on the UTXO at the chosen output, usually a small postage output, so the recipient must keep that UTXO intact.",
    "title": "Bitcoin Runes Runestone: How a Rune Transfer Binds to a UTXO | AutoCat",
    "desc": "A Runes transfer puts a runestone in an OP_RETURN output. Edicts and a pointer assign rune balances to output UTXOs. Here is how to read and protect them.",
    "keywords": "bitcoin runes runestone, op_return runestone, runes edicts pointer, rune transfer utxo, runes protocol bitcoin, rune balance output index, runes op_return op_13",
    "lede": "Runes is a Bitcoin token protocol that keeps its state in ordinary Bitcoin outputs instead of a separate chain or an inscription on every transfer. A Runes transaction carries a runestone in an <code>OP_RETURN</code> output. The runestone names the rune, gives edicts that send amounts to particular output indexes, and can set a pointer for the remainder. The rune balances then live on the UTXOs those outputs created, which is why a Runes wallet has to track outputs as carefully as an Ordinals wallet tracks sats.",
    "short": [
      {
        "b": "The runestone is an OP_RETURN output.",
        "t": "It is a zero-value output whose script starts with OP_RETURN and a runestone marker, carrying the transfer instructions in a compact binary format."
      },
      {
        "b": "Edicts map rune amounts to output indexes.",
        "t": "Each edict names a rune, an amount and an output index, and the balance is assigned to the UTXO at that output position."
      },
      {
        "b": "The UTXO at that output holds the runes.",
        "t": "To move or receive runes you must keep the output UTXO intact; spending it in an ordinary wallet transfers the runes with the coins."
      }
    ],
    "blocks": [
      {
        "h": "What a runestone contains",
        "p": [
          "A Runes transaction adds an <code>OP_RETURN</code> output carrying the runestone. An etching runestone creates a new rune and sets its properties such as divisibility, symbol and premine. A transfer runestone contains edicts: each edict says which rune, how much of it, and which output index should hold it. A pointer field names the output that receives any input runes not assigned by edicts, and a default pointer applies when the field is absent.",
          "Input runes come from the UTXOs the transaction spends. The protocol takes the rune balances from those inputs, applies the edicts and pointer to allocate them across the transaction's outputs, and leaves the unallocated remainder on the default output. That is why the output ordering matters: the output index is counted in the exact order of the transaction's outputs, starting from zero."
        ],
        "table": {
          "head": [
            "Runestone field",
            "Purpose",
            "Note"
          ],
          "rows": [
            [
              "Etching",
              "Creates a new rune with supply and divisibility",
              "Used once per rune; premine can be assigned at etching"
            ],
            [
              "Edicts",
              "Assigns a rune amount to an output index",
              "Amount 0 means the entire remaining balance of that rune"
            ],
            [
              "Pointer",
              "Output index for unallocated rune balance",
              "Defaults to the first non-OP_RETURN output if omitted"
            ],
            [
              "Mint",
              "Claims an open mint for a rune",
              "Requires an open mint term set at etching"
            ],
            [
              "Cenotaph",
              "Marks an invalid or burned runestone",
              "Runes in a cenotaph transaction are burned"
            ]
          ]
        }
      },
      {
        "h": "Where the runes actually live",
        "p": [
          "After the transaction confirms, the rune balance is associated with the UTXO created at the output index named in the edict or pointer. That output usually carries a small postage amount, commonly 546 satoshis, so it is economical to create but big enough to be a valid UTXO. A normal Bitcoin wallet shows that output as 546 satoshis of Bitcoin and has no idea it holds a rune.",
          "If you spend that UTXO in an ordinary wallet, the rune moves with the transaction according to the rune protocol rules and the runestone the wallet did not create. Usually the wallet's change output picks up the rune or it is burned. A Runes-aware wallet knows which UTXOs hold runes, shows the balance separately from BTC, and builds a proper runestone when you transfer."
        ],
        "code": {
          "lines": [
            "# A simplified Runes transfer transaction (conceptual)",
            "inputs:",
            "  - UTXO holding 1,000 RUNE (plus 546 sat postage)",
            "outputs:",
            "  [0] OP_RETURN  runestone: edicts=[{rune: RUNE, amount: 400, output: 2}]",
            "  [1] recipient address   546 sat   (no rune assigned here)",
            "  [2] recipient address   546 sat   <- 400 RUNE assigned by edict",
            "  [3] change address      546 sat   <- 600 RUNE remainder (pointer default)",
            "",
            "# Output indexes in the edict count from 0 over all outputs,",
            "# including the OP_RETURN output; the rune lands on UTXO [2]."
          ]
        }
      },
      {
        "h": "Receiving and sending runes safely",
        "p": [
          "To receive runes, give the sender a Bitcoin address from a Runes-aware wallet. The sender's runestone chooses which output index gets the rune; your wallet scans for runestone transactions tied to your address. Do not accept runes into an exchange deposit address or an ordinary wallet unless you understand how that wallet treats the UTXO.",
          "To send runes, use the wallet's Runes transfer function so it builds the runestone with the right edicts and pointer. Keep the postage UTXO that holds your rune balance intact; consolidating it with normal Bitcoin can burn or move the rune. As with inscriptions, the safest setup is a wallet or account reserved for Runes."
        ],
        "warn": "A cenotaph is a runestone that the protocol treats as invalid or burned. If you build a malformed transfer or send to an incompatible address, the runes can be destroyed. Always preview the runestone and the output indexes in a Runes-aware wallet before broadcasting."
      }
    ],
    "faq": [
      {
        "q": "Is a rune the same as an Ordinals inscription?",
        "a": "No. Ordinals inscribe data on an individual satoshi, while Runes assigns a fungible token balance to a Bitcoin UTXO through a runestone in an OP_RETURN output. Both live on Bitcoin and both require protocol-aware wallets, but their mechanics and data models are different."
      },
      {
        "q": "Why is my rune balance tied to a specific UTXO?",
        "a": "The Runes protocol defines balances per outpoint. A runestone assigns rune amounts to output indexes, and the resulting UTXOs carry those balances. Wallet software tracks the association off chain by parsing runestone transactions."
      },
      {
        "q": "What happens if I spend a rune UTXO in a normal wallet?",
        "a": "The wallet does not attach a runestone, so the rune protocol's rules decide what happens. The rune may follow a default output or be burned if the transaction is malformed. Use a Runes-aware wallet for any UTXO that holds runes."
      },
      {
        "q": "What is the pointer in a runestone?",
        "a": "The pointer is an optional field that names which output index receives the rune balance left unassigned by the edicts. If the pointer is absent, the protocol uses the first non-OP_RETURN output as the default."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-runes-etching-premine-mint-ended.html",
        "t": "Runes etching, premine and mint ended",
        "d": "What the etching fields mean when a rune is created."
      },
      {
        "h": "/qa/crypto-btc-inscription-utxo-burned-as-fee.html",
        "t": "Protecting inscription UTXOs",
        "d": "How ordinary wallets accidentally spend special UTXOs."
      },
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "Postage and dust UTXOs",
        "d": "Why Runes and Ordinals outputs use small amounts like 546 sat."
      }
    ]
  },
  {
    "slug": "crypto-btc-sighash-single-anyonecanpay-warning",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Signing",
    "question": "Why does my Bitcoin wallet warn about SIGHASH_SINGLE or ANYONECANPAY?",
    "shortQ": "SIGHASH flags decide which parts of a transaction a signature commits to. SIGHASH_ALL, the default, signs every input and output so nothing can change. SIGHASH_NONE, SINGLE and ANYONECANPAY leave parts unsigned, allowing later edits to inputs or outputs, which is why a hardware wallet shows a warning when a PSBT asks for them.",
    "title": "Bitcoin SIGHASH Types: Why Wallets Warn About SINGLE | AutoCat",
    "desc": "Bitcoin signature hash flags change what a signature commits to. SINGLE, NONE and ANYONECANPAY let other parties alter the transaction, so wallets warn before signing.",
    "keywords": "bitcoin sighash_single, sighash anyonecanpay, sighash_all, bitcoin sighash flags, hardware wallet sighash warning, psbt sighash, sighash none",
    "lede": "Every Bitcoin signature covers a hash of the transaction data, and the sighash flag in the signature picks which data is included. With SIGHASH_ALL, the usual choice, the signature commits to every input and every output, so nobody can change the transaction after you sign. The other flags leave some fields out of the hash on purpose for use cases such as payment channels, and that flexibility is exactly why a wallet warns when a signature request asks for anything other than SIGHASH_ALL.",
    "short": [
      {
        "b": "SIGHASH_ALL signs everything.",
        "t": "The default commits to all inputs and all outputs, so the signed transaction cannot be modified without invalidating the signature."
      },
      {
        "b": "SINGLE and NONE leave outputs unsigned.",
        "t": "SIGHASH_NONE signs no outputs and SIGHASH_SINGLE signs only the output matching the input's index, so a counterparty can alter other amounts."
      },
      {
        "b": "ANYONECANPAY leaves other inputs open.",
        "t": "It signs only the input being signed, allowing anyone to add more inputs and change the fee or the effective payment."
      }
    ],
    "blocks": [
      {
        "h": "What each sighash flag commits to",
        "p": [
          "The sighash flag is the last byte of a DER signature (or included in the signature hash rules for Taproot). SIGHASH_ALL is byte 0x01 and is what almost every ordinary payment uses. SIGHASH_NONE (0x02) indicates no outputs are signed. SIGHASH_SINGLE (0x03) signs only the output at the same index as the input being signed, which is the historical building block for some security protocols. Bit 0x80 is ANYONECANPAY, which can be combined with any of the three base flags.",
          "Under SegWit and Taproot, the signature hash includes more context than the legacy algorithm did, but the flags keep the same meaning. Taproot also has SIGHASH_DEFAULT (0x00), which behaves like SIGHASH_ALL without putting an explicit flag byte in the witness, and still fixes every input and output."
        ],
        "table": {
          "head": [
            "Flag",
            "Byte",
            "Inputs signed",
            "Outputs signed",
            "Who can change the tx"
          ],
          "rows": [
            [
              "SIGHASH_ALL",
              "0x01",
              "All",
              "All",
              "Nobody (without invalidating the signature)"
            ],
            [
              "SIGHASH_NONE",
              "0x02",
              "All",
              "None",
              "Anyone can rewrite outputs"
            ],
            [
              "SIGHASH_SINGLE",
              "0x03",
              "All",
              "Only the matching output index",
              "Other outputs can be altered"
            ],
            [
              "SIGHASH_ALL|ANYONECANPAY",
              "0x81",
              "Only this input",
              "All",
              "Anyone can add inputs"
            ],
            [
              "SIGHASH_SINGLE|ANYONECANPAY",
              "0x83",
              "Only this input",
              "Only the matching output",
              "Many parts can be altered"
            ]
          ]
        }
      },
      {
        "h": "Why a hardware wallet shows the warning",
        "p": [
          "A hardware wallet's rule is simple: sign what you can see and verify. With SIGHASH_ALL the device can show you the total amount and fee and know they cannot change. With SINGLE or ANYONECANPAY it cannot promise that, because another person can attach inputs or modify outputs after the signature is created. The warning is the device telling you the signature is more powerful and more conditional than a normal payment.",
          "Legitimate uses exist. Lightning channel funding and commitment transactions use SIGHASH_SINGLE and ANYONECANPAY to let both parties add inputs and settle amounts. Some custody and payment protocols use a SINGLE signature to bind one specific output. But those are protocols that assemble the transaction deliberately, not an ordinary transfer."
        ],
        "ul": [
          "<b>Default SIGHASH_ALL.</b> For any normal send or sweep, expect the wallet to use SIGHASH_ALL and show no warning.",
          "<b>Check the PSBT source.</b> A sighash flag arrives inside a PSBT; if you did not build it, do not sign it.",
          "<b>Match the flag to the protocol.</b> Only sign SINGLE or ANYONECANPAY when you are deliberately participating in a protocol that requires it.",
          "<b>Read the preimage in the device.</b> Hardware wallets show the sighash type before you confirm."
        ]
      },
      {
        "h": "The old SIGHASH_SINGLE bug and Taproot",
        "p": [
          "In legacy Bitcoin, if SIGHASH_SINGLE is used on an input whose index has no matching output, the historical signature hash returned the constant 1. That bug meant such a signature could be replayed by anyone. Modern wallet software refuses to create that case, and Taproot's signature hash rules removed the quirk. It is still one reason protocols that use SIGHASH_SINGLE are careful to build transactions with matching outputs.",
          "For Taproot, the sighash flag is carried in the witness and there is no 0x01 default byte in the signature; SIGHASH_DEFAULT is 0x00. The same warning logic applies: a Taproot signature that is not default is unusual and worth inspecting before you approve it."
        ],
        "warn": "If a website or a person asks you to sign a PSBT or transaction whose sighash is SIGHASH_NONE or ANYONECANPAY without a clear protocol reason, stop. A signature that does not commit to outputs can be used to send your coins to an address you never saw."
      }
    ],
    "faq": [
      {
        "q": "What sighash does a normal Bitcoin transaction use?",
        "a": "Almost every ordinary payment uses SIGHASH_ALL, which commits to all inputs and outputs. A hardware wallet shows no warning for it because the signed transaction cannot be changed afterwards."
      },
      {
        "q": "Is SIGHASH_SINGLE dangerous?",
        "a": "By itself it only signs one output, so other outputs can be changed after you sign. It is safe when you are part of a protocol that deliberately uses it, such as a channel or a contract, but it is not appropriate for a normal payment."
      },
      {
        "q": "What does ANYONECANPAY allow?",
        "a": "ANYONECANPAY leaves the other inputs unsigned, so anyone can add more inputs to the transaction. That changes the total fee and can change the effective value of the transaction, which is why wallets warn about it."
      },
      {
        "q": "Why does Taproot show SIGHASH_DEFAULT instead of SIGHASH_ALL?",
        "a": "Taproot uses 0x00 as the default sighash, which means the same as signing every input and output. It saves a byte in the witness and does not leave anything unsigned."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Sparrow PSBT multisig error",
        "d": "Why a PSBT can be missing a signature or rejected."
      },
      {
        "h": "/qa/crypto-btc-taproot-script-tree-merkle-mast.html",
        "t": "Taproot script trees",
        "d": "How Taproot spends commit to scripts."
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "bc1p Taproot addresses and exchanges",
        "d": "Which address type uses which signature rules."
      }
    ]
  },
  {
    "slug": "crypto-btc-v3-truc-package-relay-cpfp",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Mempool",
    "question": "What is a v3 (TRUC) Bitcoin transaction, and how does package relay change CPFP?",
    "shortQ": "Version 3 transactions, also called TRUC, are a network policy in Bitcoin Core that caps an unconfirmed transaction and its descendants at a small size, such as 10,000 vbytes, and allows one sibling to be evicted. Package relay lets a node evaluate a parent and child as a unit, so a child paying for a parent works even when the parent is too low-fee to enter the mempool alone.",
    "title": "Bitcoin v3 Transactions (TRUC) and Package Relay Explained | AutoCat",
    "desc": "Bitcoin v3 transactions cap unconfirmed chains and let siblings be evicted, while package relay evaluates parent and child together. How this makes CPFP more reliable.",
    "keywords": "bitcoin v3 transaction, truc bitcoin, package relay bitcoin, topologically restricted until confirmation, v3 policy cpfp, bitcoin package mempool, sibling eviction",
    "lede": "Child-pays-for-parent has always worked better in theory than in practice, because a node will not relay a child if its parent is below the minimum fee and never entered the mempool. Bitcoin Core's v3 transaction policy and package relay close that gap. A v3 transaction marks the whole unconfirmed chain as topologically restricted until confirmation, keeps that chain small, and lets a node accept a package of parent and child together even when neither was relayable on its own.",
    "short": [
      {
        "b": "v3 caps unconfirmed chains.",
        "t": "A version 3 transaction and its unconfirmed descendants are limited to a small size, 10,000 vbytes by default, and a maximum count, keeping fee-bumping predictable."
      },
      {
        "b": "Sibling eviction replaces the old pinning.",
        "t": "A v3 child can evict a sibling that spends the same parent output by paying a higher fee rate, so a cheap conflicting spend cannot pin the slot."
      },
      {
        "b": "Package relay treats parent and child together.",
        "t": "A node can validate and accept the pair as one package, so a child can pull in a parent that would never have been accepted alone."
      }
    ],
    "blocks": [
      {
        "h": "What v3 (TRUC) changes",
        "p": [
          "Standard transactions default to version 2 for their nVersion field. A transaction built with version 3 announces that it follows the topologically restricted until confirmation policy, commonly shortened to TRUC. Once a v3 transaction is in a node's mempool, its unconfirmed descendants must also be v3 and the whole chain is capped at 10,000 virtual bytes and a handful of transactions.",
          "The cap matters because unrestricted ancestor chains were a denial-of-service risk and a pinning vector. An attacker could attach many low-fee descendants to a transaction so that CPFP became expensive or impossible. With v3, the policy makes the chain small enough that a wallet can always fee-bump within a known budget, and a v3 parent can only have one unconfirmed child at a time."
        ],
        "table": {
          "head": [
            "Rule",
            "v2 transaction (default)",
            "v3 (TRUC) transaction"
          ],
          "rows": [
            [
              "Unconfirmed chain size",
              "Up to 25 ancestors, 101 kvB",
              "Chain capped at 10,000 vbytes"
            ],
            [
              "Unconfirmed descendant count",
              "Up to 25",
              "One unconfirmed child per v3 parent"
            ],
            [
              "Fee bump conflict",
              "Sibling eviction limited",
              "A higher-feerate sibling can evict the previous child"
            ],
            [
              "CPFP with low-fee parent",
              "Parent must enter the mempool first",
              "Package relay can accept parent and child together"
            ],
            [
              "Mixing versions",
              "Any standard version",
              "Unconfirmed descendants must also be v3"
            ]
          ]
        }
      },
      {
        "h": "Package relay and how a child pulls in a parent",
        "p": [
          "Package relay is the second half. Normally a node receives transactions one at a time and rejects the child because its parent is missing or below the fee floor. Package relay lets a sender submit a parent and child together as a package; the node evaluates the package's combined fee and feerate, accepts it if the package beats the mempool floor, and only then puts both transactions in its mempool. Miners can then include both as a package.",
          "In practice the package has to pass the same kinds of rules as a single transaction, including the feerate comparison for replacements and limits on package size. A wallet that supports package relay can recover a stuck low-fee parent by building a high-fee v3 child and submitting the pair, without the parent ever being relayable on its own."
        ],
        "code": {
          "lines": [
            "# Package relay in shape (conceptual)",
            "package = [parent_tx, child_tx]",
            "",
            "parent: 100 vB, fee 50 sat   -> 0.5 sat/vB (below mempool floor)",
            "child : 110 vB, fee 5,000 sat -> 45.5 sat/vB",
            "",
            "package vsize = 210 vB",
            "package fee   = 5,050 sat",
            "package rate  = 5,050 / 210 = 24.0 sat/vB  <- above floor, accepted",
            "",
            "# v3 policy: parent chain must stay within 10,000 vB and",
            "# child must spend the parent output (CPFP), not a sibling."
          ]
        }
      },
      {
        "h": "What it means for your wallet",
        "p": [
          "Not every wallet builds v3 transactions or submits packages yet. Bitcoin Core's mempool accepts v3 and package relay, and wallet software has to opt in when creating transactions. If your wallet offers a version 3 or TRUC option for fee-sensitive transactions, it makes future bumping more reliable; for an existing plain transaction, ordinary CPFP and RBF still apply.",
          "Package relay also helps Lightning channel opens, where a funding transaction and commitment transactions are created together, and any protocol where a parent may start with a low fee. The common thread is that a child can pay for a parent without the parent having to qualify for the mempool alone."
        ],
        "note": "Version 3 is a node policy, not a consensus change. v3 transactions are valid Bitcoin transactions; a miner that does not follow v3 policy can still mine them like any other transaction."
      }
    ],
    "faq": [
      {
        "q": "Is v3 a new transaction type in consensus?",
        "a": "No. It uses the existing nVersion field and is a mempool policy, not a consensus rule. Miners can include v3 transactions in blocks exactly like other transactions; the version only changes how nodes relay and fee-bump them while unconfirmed."
      },
      {
        "q": "Why cap the unconfirmed chain at 10,000 vbytes?",
        "a": "The cap keeps a v3 chain small enough that CPFP is always affordable and bounds the work a node does for an unconfirmed package. It also closes pinning tricks that relied on attaching a long chain of low-fee descendants."
      },
      {
        "q": "Do I need to use v3 for CPFP?",
        "a": "No. Ordinary CPFP still works for a standard transaction that is already in the mempool. v3 helps when the parent is too low-fee to be accepted alone and you want package relay to bring both in together."
      },
      {
        "q": "What is sibling eviction?",
        "a": "A v3 parent may have only one unconfirmed child. If a second child spends the same parent output and pays a higher fee rate, it can evict the first child. This prevents one low-fee child from blocking a fee bump."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck",
        "d": "Fee rate and mempool backlog behind a stuck parent."
      },
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "RBF for a stuck transaction",
        "d": "Replacing rather than adding a child transaction."
      },
      {
        "h": "/qa/crypto-btc-estimatesmartfee-vs-explorer-estimate.html",
        "t": "Wallet fee estimate vs mempool.space",
        "d": "How packages and feerates decide what confirms next."
      }
    ]
  },
  {
    "slug": "crypto-btc-lightning-no-route-found",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "Why does a Lightning payment fail with 'no route found'?",
    "shortQ": "A Lightning payment is onion-routed through channels that must each have enough capacity in the right direction and working peers. If no combination of channels can carry the amount, the node answers no route found. Common reasons are too little outbound liquidity on your side, no path with enough capacity, a peer that is offline or has disabled the channel, or a single path limit when multi-path payments are unavailable.",
    "title": "Lightning 'No Route Found': Why a Payment Cannot Route | AutoCat",
    "desc": "Lightning 'no route found' means no channel path can carry the amount. Outbound liquidity, channel capacity, offline peers and MPP are the usual causes and fixes.",
    "keywords": "lightning no route found, lightning unable to find route, lightning payment failed no route, lightning channel liquidity, inbound outbound liquidity lightning, lightning mpp, ln no route",
    "lede": "On Lightning there is no single balance to send from. A payment travels hop by hop through channels, and each hop must have enough balance on its side of the channel at the moment of the payment. When a node cannot find any path that satisfies capacity, fees and peer availability, it fails before sending anything with an error such as <code>no route found</code>. Figuring out which constraint failed tells you whether to add liquidity, rebalance or just retry.",
    "short": [
      {
        "b": "Every hop needs capacity in one direction.",
        "t": "A channel has a local balance and a remote balance, and only the balance on the sending side of each hop can be forwarded."
      },
      {
        "b": "You need outbound liquidity to pay.",
        "t": "If all your channels are filled from your side, you can receive but cannot send until you acquire outbound balance."
      },
      {
        "b": "Peers and channel state must be usable.",
        "t": "An offline peer, a disabled channel or a max HTLC limit can remove a path even when its balance looks sufficient."
      }
    ],
    "blocks": [
      {
        "h": "What the route search checks",
        "p": [
          "A Lightning node builds a graph of public channels and searches for a path from you to the destination. Each edge must have enough capacity to forward the amount in the direction of travel, respect the peer's maximum HTLC size and fee policy, and the peer must be online and advertising the channel. The sender also adds its own outbound liquidity as the first hop.",
          "If multi-path payments are supported, the node can split the amount across several paths that each carry a part. Without MPP, the whole amount has to fit through one path, which makes <code>no route found</code> much more common for larger payments. Private channels are not advertised to the network, so the destination has to include routing hints in its invoice for you to reach them."
        ],
        "table": {
          "head": [
            "Cause",
            "What the node sees",
            "Typical fix"
          ],
          "rows": [
            [
              "No outbound liquidity",
              "Your local channel balance is too low",
              "Open a channel, swap outbound, or receive first"
            ],
            [
              "Path capacity too small",
              "Each path can carry less than the amount",
              "Split with MPP or find a larger route"
            ],
            [
              "Peer offline or channel disabled",
              "Edge unusable in the graph",
              "Wait for the peer or choose another route"
            ],
            [
              "Destination private with no hint",
              "Destination not reachable in the graph",
              "Use an invoice that includes a route hint"
            ],
            [
              "Invoice on the wrong network",
              "No nodes on the graph match",
              "Check mainnet vs testnet and the invoice prefix"
            ]
          ]
        }
      },
      {
        "h": "Checking your own liquidity first",
        "p": [
          "Most consumer wallets hide channel balances, so the first check is whether you have ever received or opened a channel with enough balance on your side. A fresh node that only opened one channel with a small amount can send up to that local balance minus reserve and fees, not more. If the wallet shows a spendable Lightning balance that is smaller than the payment, the route is not the issue.",
          "On a self-hosted node, <code>listchannels</code> or <code>listfunds</code> shows local and remote balances per channel. A channel with a large remote balance but no local balance is great for receiving and useless for paying. Inbound liquidity that you received in the same channel increases the remote balance, which is why a wallet that only received payments often cannot send anything back until you swap or open a new channel."
        ],
        "code": {
          "lines": [
            "# LND: see local vs remote balance per channel",
            "lncli listchannels | jq '.channels[] | {chan_id, local_balance, remote_balance, active}'",
            "",
            "# CLN: list funds and balances",
            "lightning-cli listfunds",
            "",
            "# Try a payment with a route probe before sending value",
            "lncli queryroutes --pubkey <dest_pubkey> --amt 100000   # msat"
          ]
        }
      },
      {
        "h": "When the route exists but the payment still fails",
        "p": [
          "A payment can also fail during forwarding when a hop learns at the last moment that its balance is insufficient or the channel is stale. Lightning nodes return an encrypted failure, so the error you see may simply be the final <code>no route found</code> after a few attempts. On a mobile wallet, closing and reopening the app can refresh the channel graph, because a mobile node is often offline and its graph is out of date.",
          "If a peer has set a small maximum HTLC size, large single payments fail even though the total channel capacity is large. Splitting the payment into several parts, or using a wallet that supports MPP, works around that. If the destination runs a hold invoice or is online only intermittently, the route might exist while the recipient is not accepting new payments yet."
        ],
        "note": "Nothing is lost when a route is not found: the payment was never sent. An HTLC only locks funds once the payment is actually in flight, and a failed attempt returns to your balance."
      }
    ],
    "faq": [
      {
        "q": "Why can I receive Lightning payments but not send any?",
        "a": "Receiving increases the balance on the other side of your channel and reduces your local balance. Most wallets put the capacity you opened on your side, and paying spends that side. Once you have received more than you can send, you need to open another channel, swap, or rebalance before sending."
      },
      {
        "q": "What is the difference between 'no route found' and a 'temporary channel failure'?",
        "a": "'No route found' means the sender could not construct any path that fits the graph and your liquidity. A temporary channel failure means a route was attempted, but a hop could not forward because its balance or state changed at that moment. Both can succeed on a retry after the network or channel state settles."
      },
      {
        "q": "Do Lightning payments fail if an intermediate node is offline?",
        "a": "Yes. If a peer on the chosen path is offline or has disabled the channel, that path is removed from the search. If no alternate path exists, the payment fails with no route. That is why well-connected nodes with several peers route more reliably than a node with one channel."
      },
      {
        "q": "Can a private channel cause 'no route found'?",
        "a": "A private channel is not announced to the public graph, so the sender cannot see it. The receiver must include a route hint in the invoice that tells the sender how to reach the private peer. Without that hint, the destination is unreachable from the public network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What a Lightning force close does",
        "d": "How closed channels change the route graph."
      },
      {
        "h": "/qa/crypto-btc-lightning-channel-open-push-private.html",
        "t": "Opening a Lightning channel",
        "d": "How local balance, push_msat and private channels work."
      },
      {
        "h": "/qa/crypto-btc-lightning-payment-hash-preimage-proof.html",
        "t": "Payment hash and preimage",
        "d": "What proves a Lightning payment completed."
      }
    ]
  },
  {
    "slug": "crypto-btc-lightning-htlc-in-flight-pending",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "My Lightning payment has been pending for minutes — what is an in-flight HTLC?",
    "shortQ": "When a Lightning payment is being forwarded, each hop locks the amount in a hash time-locked contract (HTLC) until the recipient claims it with the preimage. While those HTLCs are in flight the sender sees the payment as pending. A slow peer or a stuck hop can hold it for minutes; if it fails, the HTLCs are removed and the funds return, and if it never resolves the timeout returns them automatically.",
    "title": "Lightning Payment Pending: In-Flight HTLC Explained | AutoCat",
    "desc": "A pending Lightning payment is an HTLC locked along the route. How in-flight HTLCs work, how long they can stay pending, and what happens if a hop fails or times out.",
    "keywords": "lightning payment pending, htlc in flight, lightning stuck payment, hash time locked contract lightning, lightning payment timeout, ln payment in flight, mpp pending",
    "lede": "A Lightning payment is not a single transaction on Bitcoin. It is a chain of conditional transfers held by each hop on the route: a hash time-locked contract that the next hop can claim only by revealing a secret preimage, and that expires after a block height if nobody claims it. Between the moment the sender locks the first HTLC and the moment the receiver settles, the payment is in flight and wallets show it as pending. Normally that takes a second or two; sometimes it takes minutes.",
    "short": [
      {
        "b": "An in-flight payment is locked in HTLCs.",
        "t": "Each hop on the route holds an HTLC for the amount until the next hop claims it with the payment preimage."
      },
      {
        "b": "Pending is normal while the route settles.",
        "t": "Wallets show the payment as pending until the final hop claims or the route returns a failure."
      },
      {
        "b": "A failure returns the funds automatically.",
        "t": "If a hop cannot forward, the HTLC is failed back along the route and the balance is restored; no action is needed."
      }
    ],
    "blocks": [
      {
        "h": "How an HTLC moves along the route",
        "p": [
          "The sender picks a payment hash, the hash of a random preimage, and puts that hash in the invoice. Each hop passed the payment forward creates an HTLC with the same hash that pays the next hop only if it learns the preimage before the expiry time. The final recipient already knows the preimage because it generated it, so it claims the last HTLC, which reveals the preimage to the previous hop, and the claim propagates back along the route.",
          "While this chain of locks is live, the sender's channels have their balance reduced by the HTLC amount but not yet settled. Most wallets display that as a pending payment and may not let you spend the locked amount until the payment completes or fails. On a multi-path payment, several smaller HTLCs are in flight at once, and the payment completes only when every part is claimed."
        ],
        "table": {
          "head": [
            "State",
            "What is happening",
            "What you see"
          ],
          "rows": [
            [
              "In flight",
              "HTLCs are locked from hop to hop, waiting for the preimage",
              "Payment pending; locked amount unavailable"
            ],
            [
              "Succeeded",
              "Recipient claimed the final HTLC and the preimage returned",
              "Payment completed; balance debited"
            ],
            [
              "Failed",
              "A hop returned a failure; HTLCs removed",
              "Payment failed; balance restored"
            ],
            [
              "Timed out",
              "No claim or failure before the HTLC expiry block",
              "HTLC removed at the timeout; balance restored"
            ]
          ]
        }
      },
      {
        "h": "Why it can hang for minutes",
        "p": [
          "The most common cause is an offline or slow hop in the middle of the route. If a node goes offline while holding an HTLC, the payment stays pending until that node comes back or the HTLC expires. A mobile node that is asleep, an unstable connection, or a peer whose channel is being rebalanced can all produce a hold-up.",
          "A hold invoice at the destination is another cause: the recipient deliberately waits before claiming, for example while checking a payment off chain, and the payment stays pending during the hold. The expiry is the safety net. When the HTLC reaches its timeout block, the channel peer can remove it on chain if necessary, returning the funds to the sender. Do not force-close a channel just because a payment is pending; closing can itself trigger on-chain fees and wait times."
        ],
        "ul": [
          "<b>Wait for the expiry.</b> A hold-up cannot last forever; the timelock returns the funds if the payment never settles.",
          "<b>Check the peer that last forwarded.</b> On a self-hosted node, list pending HTLCs and look at the next hop's online status.",
          "<b>Do not retry blindly.</b> A second payment while the first is in flight can end up paying twice if the first later succeeds.",
          "<b>Avoid force-closing mid-payment.</b> Force close in flight creates on-chain resolution work and fees."
        ]
      },
      {
        "h": "Checking a stuck payment on your node",
        "p": [
          "On LND, <code>lncli listchannels</code> shows HTLCs in flight per channel and <code>lncli listpayments</code> shows the payment status. On CLN, <code>lightning-cli listpays</code> reports pending payments and <code>listhtlcs</code> shows the live HTLCs. If you are using a custodial or mobile wallet you usually cannot see the route, so the only useful check is the transaction history and the invoice expiry.",
          "If the payment has failed in the logs, the wallet should clear the pending line; if it still shows pending after a long time, the wallet may be out of date with the channel state. Do not delete the wallet or reinstall the app while a payment is in flight, and do not open a new channel with the same peer until the old HTLC resolves."
        ],
        "code": {
          "lines": [
            "# LND: inspect in-flight HTLCs and pending payments",
            "lncli listchannels | jq '.channels[] | {chan_id, pending_htlcs}'",
            "lncli listpayments | jq '.payments[] | select(.status != \"SUCCEEDED\")'",
            "",
            "# CLN: payments and live HTLCs",
            "lightning-cli listpays",
            "lightning-cli listhtlcs"
          ]
        }
      }
    ],
    "faq": [
      {
        "q": "How long can a Lightning payment stay pending?",
        "a": "Usually a second or two. The upper bound is the HTLC expiry, typically around 80 blocks from the first hop, which is roughly 13 hours at 10-minute blocks. In practice most pending payments resolve in a few minutes or fail as soon as an offline hop reconnects."
      },
      {
        "q": "Will my money be stuck forever if a hop never comes back?",
        "a": "No. The HTLC has a block height timeout. If the payment is never claimed, the channel peer can reclaim the amount after the timeout, on chain if the channel has to close. You may wait hours for the timeout, but the funds are not permanently locked."
      },
      {
        "q": "My wallet shows the payment as pending — can I send another payment?",
        "a": "You can, but you risk paying twice if the first payment later succeeds. Check the payment hash in a block explorer or an explorer-visible invoice status if you have it, and wait for the pending state to clear before retrying."
      },
      {
        "q": "What is a hold invoice?",
        "a": "A hold invoice lets the recipient delay claiming the payment after the payer sends it. The HTLC stays locked while the recipient checks something off chain and then either claims it or cancels it. If the recipient never decides, the HTLC returns at expiry."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-lightning-no-route-found.html",
        "t": "Lightning no route found",
        "d": "Why a payment fails before an HTLC is locked."
      },
      {
        "h": "/qa/crypto-btc-lightning-payment-hash-preimage-proof.html",
        "t": "Payment hash and preimage",
        "d": "The secret that lets a hop claim an HTLC."
      },
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What a Lightning force close does",
        "d": "Why you should not force close while a payment is pending."
      }
    ]
  },
  {
    "slug": "crypto-btc-lightning-channel-open-push-private",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "What happens when a Lightning channel opens — push_msat, confirmations and private channels?",
    "shortQ": "Opening a channel is an on-chain funding transaction that locks Bitcoin into a 2-of-2 multisig and sets the starting balances. push_msat gives some of the first balance to the remote peer at no fee, a private or unannounced channel keeps the channel out of the public graph, and most implementations wait a few confirmations before the channel can route.",
    "title": "Lightning Channel Open: push_msat, Confirmations, Private | AutoCat",
    "desc": "How a Lightning channel opens: the funding transaction, what push_msat does, how many confirmations are needed, and what a private unannounced channel changes.",
    "keywords": "lightning channel open, push_msat lightning, lightning channel confirmations, private lightning channel, announce_channel false, lightning funding transaction, lnd openchannel",
    "lede": "A Lightning channel starts as a Bitcoin transaction. You and a peer each contribute to a 2-of-2 multisig funding output, and the channel's opening balances are set in the same negotiation. Once the funding transaction confirms, the channel can move funds off chain. The details that confuse people most are <code>push_msat</code>, which hands balance to the other side, how many confirmations a wallet waits for, and the difference between an announced public channel and a private one.",
    "short": [
      {
        "b": "The funding transaction locks the Bitcoin.",
        "t": "Both peers sign a funding transaction that creates a 2-of-2 multisig output; the channel balances are agreed at the same time."
      },
      {
        "b": "push_msat is a gift to the peer.",
        "t": "It assigns part of the channel's starting balance to the remote peer, useful for giving them outbound or inbound capacity at open time, and cannot be taken back."
      },
      {
        "b": "Private channels are not advertised.",
        "t": "A private channel is left out of the public gossip graph; the peer can still route through it if the invoice carries a route hint."
      }
    ],
    "blocks": [
      {
        "h": "The funding flow in order",
        "p": [
          "The opener sends an open-channel request with the amount and flags. Both sides exchange commitment transactions and sign the funding transaction. The opener broadcasts the funding transaction to Bitcoin. When it confirms and both sides see it, the channel becomes active and the peers can exchange HTLCs. Until it confirms, the channel is in a pending state and cannot route payments.",
          "The amount you contribute is your local balance, and the peer's contribution is their local balance. If you also set <code>push_msat</code>, that amount is subtracted from your side and added to theirs. You cannot later reclaim a push without the peer sending it back through the channel, which is why it is used only when you trust the peer or are buying inbound liquidity from a service."
        ],
        "table": {
          "head": [
            "Parameter",
            "Meaning",
            "Effect"
          ],
          "rows": [
            [
              "Local amount",
              "What you put into the funding output",
              "Your starting balance minus push_msat"
            ],
            [
              "push_msat",
              "Balance handed to the remote peer at open",
              "Gives the peer outbound capacity; you cannot reclaim it unilaterally"
            ],
            [
              "Private / unannounced",
              "Channel not announced in gossip",
              "Only usable with invoices that include a route hint"
            ],
            [
              "Min depth / confirmations",
              "How many blocks before the channel is active",
              "Typically 3 confirmations; some wallets wait more"
            ],
            [
              "Channel reserve",
              "Minimum balance each side must keep",
              "Part of your balance is not spendable over Lightning"
            ]
          ]
        }
      },
      {
        "h": "Confirmations and zero-conf channels",
        "p": [
          "Most node software waits a small number of confirmations before treating the channel as usable, commonly three, to reduce the risk of a funding transaction being reorganized out. Wallets and node operators can configure the number. Lightning Labs and some providers offer zero-confirmation channels, where the channel can be used as soon as both peers see the unconfirmed funding transaction, trusting the opener not to double spend. That trust is a policy choice, not a guarantee.",
          "If your channel is stuck pending, check the funding transaction on a block explorer. It may be unconfirmed because of the fee rate, in which case the channel will activate when it confirms. You can also speed it up with RBF if the funding transaction signals it, which is one reason node software sometimes sets a fee-boost path for channel opens."
        ],
        "code": {
          "lines": [
            "# LND: open a public channel with 500,000 sat and a 10,000 sat push",
            "lncli openchannel --node_key <pubkey> --local_amt 500000 --push_amt 10000",
            "",
            "# Open a private channel (announce_channel false)",
            "lncli openchannel --node_key <pubkey> --local_amt 500000 --private",
            "",
            "# CLN: fundchannel with a push to the peer",
            "lightning-cli fundchannel <peer_id> 500000sat 10000sat"
          ]
        }
      },
      {
        "h": "Public vs private channels",
        "p": [
          "A public channel is announced to the gossip network, so other nodes learn about it and can route payments through it. That helps the network and lets you earn routing fees. A private channel is not announced; it is useful when you do not want to reveal your on-chain node identity or when the peer is a mobile wallet that goes offline often.",
          "The catch with private channels is discovery: a sender who does not see your channel in the graph cannot route to it. The peer must give you an invoice that includes a route hint naming the private channel, so you can still reach them. If you want to pay a public merchant from a private channel, you may still be able to route out through the public network from that channel as long as you know the peer's public entry point."
        ],
        "note": "Opening a channel has an on-chain fee cost, and closing it later has another. For small Lightning payments, a channel open plus a close can cost more than the amount you are trying to move."
      }
    ],
    "faq": [
      {
        "q": "Do I have to give the peer push_msat to open a channel?",
        "a": "No, push_msat is optional and defaults to zero. Most channels between wallets open with the full balance on your side. It is used when you want the peer to have outbound capacity immediately, for example when buying inbound liquidity or setting up a channel to route through."
      },
      {
        "q": "How many confirmations do Lightning channels need?",
        "a": "Most implementations default to 3 confirmations before a channel is usable, though the value is configurable. Some services offer zero-confirmation channels that rely on trusting the opener. A slower funding transaction fee simply delays the channel becoming active."
      },
      {
        "q": "Can I open a private channel and still receive payments?",
        "a": "Yes. The peer sends you an invoice that includes a route hint describing the private channel, so senders can reach you. Without that hint, the channel is invisible to the public graph and other nodes cannot route to it."
      },
      {
        "q": "What happens to the funding transaction if it is never confirmed?",
        "a": "The channel never becomes active. The on-chain funds stay locked until the funding transaction confirms or is replaced. If the transaction is stuck, see whether it signals RBF or use the node's fee-boost tools, or open the channel again with a higher fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-lightning-no-route-found.html",
        "t": "Lightning no route found",
        "d": "Why an open channel may still not provide a route."
      },
      {
        "h": "/qa/crypto-btc-lightning-payment-hash-preimage-proof.html",
        "t": "Payment hash and preimage",
        "d": "What proves a Lightning payment completed once a channel is open."
      },
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "Lightning force close",
        "d": "What happens on chain when a channel closes."
      }
    ]
  },
  {
    "slug": "crypto-btc-assumeutxo-snapshot-initial-sync",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Node",
    "question": "What is assumeutxo, and how does a Bitcoin Core snapshot speed up sync?",
    "shortQ": "assumeutxo lets a Bitcoin Core node load a UTXO set snapshot at a known block height and start using the wallet right away, while a background thread validates the full chain from genesis. The snapshot is trusted based on its hash being hardcoded in the client, so the node becomes usable in minutes instead of waiting for a full initial sync, then verifies itself in the background.",
    "title": "Bitcoin Core assumeutxo: Faster Initial Sync Explained | AutoCat",
    "desc": "Bitcoin Core's assumeutxo loads a UTXO snapshot for a fast usable node, then verifies the whole chain in the background. How it works, the trust assumption and loadtxoutset.",
    "keywords": "bitcoin assumeutxo, bitcoin core snapshot sync, loadtxoutset, utxo snapshot bitcoin, bitcoin core fast sync, assumeutxo background validation",
    "lede": "A new Bitcoin Core node normally downloads every block and checks every signature from the genesis block before it can report your balance. That can take a day or more. assumeutxo changes the order: the node loads a snapshot of the unspent transaction outputs at a recent block height, starts answering wallet and RPC calls almost immediately, and then validates the historical chain in the background. The snapshot's integrity rests on a hardcoded hash that ships with the client.",
    "short": [
      {
        "b": "A snapshot is a UTXO set at a fixed height.",
        "t": "It records every unspent output as of a specific block, with its amount and script, and is identified by a hash hardcoded in the client."
      },
      {
        "b": "The node is usable immediately.",
        "t": "After loading the snapshot it can sync the remaining blocks and serve wallet and RPC requests while background validation runs."
      },
      {
        "b": "Background validation proves the chain.",
        "t": "In the meantime a background thread validates all blocks from genesis, and when it catches up the snapshot is fully verified."
      }
    ],
    "blocks": [
      {
        "h": "How assumeutxo differs from a normal sync",
        "p": [
          "In a normal initial block download, the node checks proof of work and every transaction, building the UTXO set as it goes from block zero. That is the safest but slowest path. With assumeutxo, the node loads a snapshot file that represents the UTXO set at a chosen height. The snapshot's hash must match a value compiled into Bitcoin Core, so the node assumes the snapshot is correct while it validates the chain in the background.",
          "The node then syncs the blocks after the snapshot height so it has a current chain tip. Once the background validation from genesis reaches the snapshot height, the node's own verification has confirmed the snapshot's contents, and the snapshot can be discarded. If the background validation finds a problem, the node falls back to the header chain and the snapshot is not trusted."
        ],
        "table": {
          "head": [
            "Step",
            "Normal IBD",
            "assumeutxo snapshot"
          ],
          "rows": [
            [
              "Start usable",
              "After all blocks are validated",
              "After loading the snapshot and syncing a few blocks"
            ],
            [
              "UTXO set",
              "Built from genesis",
              "Loaded from a file matching a hardcoded hash"
            ],
            [
              "Historical check",
              "Done while syncing",
              "Background validation from genesis"
            ],
            [
              "Trust assumption",
              "None beyond consensus rules",
              "Snapshot hash shipped with the client"
            ],
            [
              "Wallet balance",
              "Appears at the end",
              "Appears immediately after snapshot load"
            ]
          ]
        }
      },
      {
        "h": "Loading a snapshot",
        "p": [
          "Bitcoin Core 28 and later ship with support for <code>loadtxoutset</code>. The node downloads or receives a snapshot file for the height hardcoded in that release, then loads it while running. While a snapshot is loaded and background validation is incomplete, some RPC calls that need fully validated history may not be available, and the node reports its status.",
          "Snapshots are large; they contain the UTXO set, which is on the order of several gigabytes depending on chain state. The file must be the one matching the exact block hash and height in the client's built-in list. A mismatched file is rejected, which protects you from loading an unrelated or altered UTXO set."
        ],
        "code": {
          "lines": [
            "# Load a UTXO snapshot into a running Bitcoin Core node",
            "bitcoin-cli loadtxoutset /path/to/utxo-880000.dat",
            "",
            "# Check sync and snapshot status",
            "bitcoin-cli getchainstates",
            "bitcoin-cli getblockchaininfo | jq '.blocks, .headers'",
            "",
            "# Background validation progress appears in the node log;",
            "# once it reaches the snapshot height, the snapshot is verified."
          ]
        }
      },
      {
        "h": "Should you use it, and what is the risk",
        "p": [
          "For a new node that wants a wallet quickly, assumeutxo is a large time saver. The risk is the trust assumption: you rely on the snapshot hash being correct for that release and on the client's background validation completing. A bug in the snapshot code or a compromised client would be more serious than with a from-genesis sync, which is why the feature only accepts snapshots whose hashes are compiled in.",
          "If you are running a node for maximum verification, a normal from-genesis sync remains the gold standard. Many operators use a snapshot to become operational and leave the background validation running until it completes, at which point both chains have been fully verified"
        ],
        "note": "assumeutxo is different from assumevalid. assumevalid skips signature checks for old blocks during a normal sync; assumeutxo loads a UTXO snapshot and validates the chain separately in the background."
      }
    ],
    "faq": [
      {
        "q": "Is assumeutxo safe for a node holding Bitcoin?",
        "a": "It relies on a snapshot hash compiled into Bitcoin Core and on background validation that checks every block from genesis. If that validation completes, the node has verified the snapshot like a full sync. While it is still running, you are trusting that the hardcoded snapshot corresponds to the real chain."
      },
      {
        "q": "Can I use assumeutxo on any Bitcoin Core version?",
        "a": "It became available as a supported feature in Bitcoin Core 28. Older versions do not have loadtxoutset. The snapshot must also match a height and hash the specific release recognizes."
      },
      {
        "q": "How much time does assumeutxo save?",
        "a": "A from-genesis sync can take anywhere from several hours to a few days depending on hardware and bandwidth, while a snapshot can make the node usable in minutes and leaves the historical verification running in the background. The background validation still takes the same real time."
      },
      {
        "q": "What happens if background validation fails?",
        "a": "The node logs the failure and does not treat the snapshot as verified. Because the snapshot hash had to match a compiled-in value, failure suggests a software or data problem; you can re-download the snapshot and retry, or fall back to a normal sync from genesis."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-assumevalid-minimumchainwork-sync.html",
        "t": "assumevalid and minimumchainwork",
        "d": "How a normal sync skips old signature checks safely."
      },
      {
        "h": "/qa/crypto-btc-getrawtransaction-txindex-required.html",
        "t": "Why getrawtransaction needs txindex",
        "d": "What a node does and does not index after syncing."
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Bitcoin Core wallet and rescan",
        "d": "Fixing wallet loading and rescan problems."
      }
    ]
  },
  {
    "slug": "crypto-btc-getrawtransaction-txindex-required",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Node",
    "question": "Why can't my Bitcoin node find a transaction with getrawtransaction?",
    "shortQ": "Without the transaction index, Bitcoin Core only finds transactions it can locate from a block it is given, from its mempool, or from the wallet. getrawtransaction on an old confirmed txid returns an error unless you run with txindex=1 or pass the block hash as a second argument. Enabling txindex later requires reindexing the node.",
    "title": "Why getrawtransaction Needs txindex (or a Block Hash) | AutoCat",
    "desc": "Bitcoin Core does not index every transaction by default. Why getrawtransaction fails without txindex, how to pass the block hash instead, and what enabling txindex costs.",
    "keywords": "bitcoin getrawtransaction not found, bitcoin core txindex, txindex=1 reindex, getrawtransaction blockhash, bitcoin rpc no such mempool or blockchain transaction",
    "lede": "You ask Bitcoin Core for a transaction by txid and it answers with <code>No such mempool or blockchain transaction</code>, even though you can see the transaction in a block explorer. The node is not lying: by default it keeps the block index and the UTXO set, but not a lookup table from every transaction ID to its block. <code>getrawtransaction</code> can only answer for transactions it can find, and without the transaction index its search is limited.",
    "short": [
      {
        "b": "txindex is off by default.",
        "t": "Without it, the node can look up transactions in its mempool, in blocks it can compute the ID for, and in its wallet, but has no global txid index."
      },
      {
        "b": "Pass the block hash to find old transactions.",
        "t": "getrawtransaction with a block hash as the second argument reads that block and finds the transaction without an index."
      },
      {
        "b": "Enabling txindex needs a reindex.",
        "t": "Set txindex=1 in bitcoin.conf and restart with -reindex so the node can build the index across existing blocks."
      }
    ],
    "blocks": [
      {
        "h": "What the node can find without txindex",
        "p": [
          "Bitcoin Core indexes blocks by hash and stores the UTXO set, but a transaction ID is a hash of the transaction itself. To find a txid in a block without an index, the node would have to read every block. That is why <code>getrawtransaction</code> without txindex only works for transactions in the mempool, transactions belonging to a loaded wallet, or when you supply the block hash along with the txid.",
          "Block explorers build their own index of every transaction, so they can show any txid. Your node is not broken when it cannot. A full node also prunes old block data if you run it in pruned mode, and then even a block hash will not help if the block has been pruned away."
        ],
        "table": {
          "head": [
            "Setup",
            "getrawtransaction by txid",
            "getrawtransaction with blockhash",
            "Old blocks available"
          ],
          "rows": [
            [
              "Default full node, txindex off",
              "Only mempool or wallet tx",
              "Yes, if block data is on disk",
              "Yes, unpruned"
            ],
            [
              "Full node, txindex=1",
              "Any unpruned transaction",
              "Yes",
              "Yes"
            ],
            [
              "Pruned node",
              "Only mempool or wallet tx",
              "Only if the block is still retained",
              "Only recent blocks"
            ],
            [
              "Node with wallet",
              "Wallet transactions found by wallet lookup",
              "Yes",
              "Yes"
            ]
          ]
        }
      },
      {
        "h": "The two ways to get the raw transaction",
        "p": [
          "If you know the block hash, pass it. The RPC signature is <code>getrawtransaction txid verbose blockhash</code>. Supply the block hash from the explorer or from <code>getblockhash</code> at the transaction's height. The node reads that block, finds the transaction and returns its raw hex or decoded JSON. This works on an unpruned node with the default configuration.",
          "If you need to look up arbitrary txids all the time, enable <code>txindex=1</code> in <code>bitcoin.conf</code> and restart the node with <code>-reindex</code>. The reindex scans every block and builds the index, which costs time and disk space. A pruned node cannot run txindex, because pruning and the full transaction index are incompatible."
        ],
        "code": {
          "lines": [
            "# Get the block hash at a height, then find the transaction in it",
            "bitcoin-cli getblockhash 880000",
            "bitcoin-cli getrawtransaction <txid> true <blockhash>",
            "",
            "# Enable the full transaction index in bitcoin.conf",
            "txindex=1",
            "# then restart with a reindex so existing blocks are indexed",
            "bitcoind -reindex",
            "",
            "# After the reindex, a plain lookup works:",
            "bitcoin-cli getrawtransaction <txid> true"
          ]
        }
      },
      {
        "h": "Still not found: missing inputs and pruned data",
        "p": [
          "If the node knows the block but not the transaction, double-check the txid for typos and confirm the transaction actually confirmed in that block. A transaction that was replaced by RBF or dropped from the mempool will not exist in any block, so getrawtransaction will fail even with txindex. In that case, look for the replacement transaction or check the wallet's history.",
          "On a pruned node, a transaction in an old block may be unavailable because the block file was deleted. You can still query recent blocks, and the wallet can rescan from its own keys, but you cannot reconstruct old raw transactions locally. An external archive or explorer is then the practical way to see the bytes."
        ],
        "note": "Using getrawtransaction on a transaction that is still unconfirmed returns it from the mempool, with no blockhash needed. The error appears mainly for older confirmed transactions."
      }
    ],
    "faq": [
      {
        "q": "Why does my node say 'No such mempool or blockchain transaction'?",
        "a": "The node has no record of that txid in its mempool, its wallet, or any block it can search. The most common reason is that txindex is disabled and you did not provide the block hash for an old confirmed transaction. Another possibility is a typo, or a transaction that was replaced or never confirmed."
      },
      {
        "q": "How do I turn on txindex?",
        "a": "Add txindex=1 to bitcoin.conf, stop the node, and restart with -reindex so the index can be built from existing blocks. The reindex re-reads the whole chain and takes time. A pruned node cannot enable txindex."
      },
      {
        "q": "Can a pruned node look up an old transaction?",
        "a": "Only if the block containing it is still retained on disk. Pruning removes old block files to save space, so old raw transactions are not available locally. You can still run a wallet and verify balances against the UTXO set, but you cannot retrieve every old transaction's raw data."
      },
      {
        "q": "Does txindex change how my node validates Bitcoin?",
        "a": "No. The transaction index is only a lookup table for RPC queries. Consensus validation, block confirmation and wallet balance checks behave the same with or without it. It adds disk usage and index build time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-mempool-propagation-explorer-not-found.html",
        "t": "Why an explorer misses a new transaction",
        "d": "Explorers index every txid; a full node does not unless txindex is on."
      },
      {
        "h": "/qa/crypto-btc-assumeutxo-snapshot-initial-sync.html",
        "t": "Bitcoin Core assumeutxo snapshots",
        "d": "Another way to get a usable node faster, with background validation."
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Bitcoin Core wallet loading and rescan",
        "d": "Wallet lookup problems and rescanning the chain."
      }
    ]
  },
  {
    "slug": "crypto-btc-stale-block-orphan-explorer-reorg",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Blocks",
    "question": "Why did a block shown on a Bitcoin explorer later disappear?",
    "shortQ": "Sometimes two miners find valid blocks at the same height almost at once. Nodes follow the first one they see, and the other becomes a stale block. When one chain gets the next block first, the other is reorganized out and its transactions return to the mempool. An explorer that showed the losing block updates to the winning chain.",
    "title": "Bitcoin Stale and Orphan Blocks: Why a Block Vanishes | AutoCat",
    "desc": "Two valid blocks at the same height can compete. The losing block becomes stale after a reorg, its coinbase reward disappears and its transactions go back to the mempool.",
    "keywords": "bitcoin stale block, orphan block bitcoin, bitcoin reorg, block disappeared from explorer, competing bitcoin blocks, bitcoin block removed, bitcoin 1 confirmation reorg",
    "lede": "Bitcoin does not elect a single leader for each height; miners race to find the next valid block, and occasionally two are broadcast at nearly the same moment. Nodes temporarily disagree about which one is the tip. As soon as another block is mined on one of the two, the other chain is abandoned and its block becomes stale. A block explorer that briefly displayed the losing block then corrects itself, which looks alarming but is a normal part of how Bitcoin settles.",
    "short": [
      {
        "b": "Software resolves ties by most work.",
        "t": "Nodes follow the valid chain with the most cumulative proof of work; a brief tie is broken as soon as the next block arrives."
      },
      {
        "b": "A stale block's reward vanishes.",
        "t": "The miner of the losing block does not get the coinbase reward, and its transactions return to the mempool to be included again."
      },
      {
        "b": "Explorers show the winning chain.",
        "t": "When the reorg happens, an explorer re-renders that height with the surviving block, so a block you saw earlier can disappear."
      }
    ],
    "blocks": [
      {
        "h": "Stale, orphan and reorg are different words",
        "p": [
          "A stale block is a valid block that was not built upon, because a competing block at the same height won the race. An orphan block in common speech is a block whose parent is unknown; it is temporarily held until the parent arrives. A reorg is the switch from one chain to another, which is how a stale block is removed from the active chain. In all three cases the blocks and transactions remain valid data; they are just not on the chain the network is following.",
          "Deep reorgs are rare on Bitcoin. A one-block reorg can happen naturally when two miners find blocks close together. Two or three blocks happen much less often, and deeper reorgs would require a large amount of new mining work. That is why exchanges and merchants ask for several confirmations before treating a Bitcoin deposit as final."
        ],
        "table": {
          "head": [
            "Term",
            "What it means",
            "What happens to the miner"
          ],
          "rows": [
            [
              "Stale block",
              "Valid block not on the most-work chain",
              "Loses the block reward and fees"
            ],
            [
              "Orphan block",
              "Block received before its parent",
              "Temporarily held; becomes valid or discarded once the parent arrives"
            ],
            [
              "Reorg",
              "Node switches to a competing chain with more work",
              "Transactions in the replaced blocks return to the mempool"
            ],
            [
              "Reorg depth",
              "Number of blocks replaced",
              "1 to 2 blocks normally; deep reorgs are very rare"
            ]
          ]
        }
      },
      {
        "h": "What happens to transactions in a stale block",
        "p": [
          "The non-coinbase transactions in a stale block are not invalid. Most of them were in the mempool before the block was mined, so they return to the mempool and are usually included in the next block on the winning chain. A transaction that was only in the stale block, or that conflicts with a transaction in the winning chain, may need to be rebroadcast.",
          "The coinbase transaction is different: it creates the block reward and can only be spent after 100 confirmations, and it exists only on the block that survives. If the block becomes stale, the reward disappears. This is why a miner does not consider a reward earned until the block has a few confirmations on top of it."
        ],
        "code": {
          "lines": [
            "# A reorg in three steps (height 880000)",
            "1. Miner A finds block 880000A, Miner B finds 880000B at nearly the same time",
            "   -> some nodes follow A, some follow B",
            "2. Miner B finds 880001B on top of 880000B",
            "   -> nodes following A reorg to B because B's chain has more work",
            "3. Block 880000A becomes stale; its transactions return to the mempool",
            "",
            "# Check tip and confirmations after a reorg",
            "bitcoin-cli getblockchaininfo | jq '.blocks, .bestblockhash'"
          ]
        }
      },
      {
        "h": "Why deposits wait for confirmations",
        "p": [
          "A one-confirmation deposit can be reorganized away in the rare case of a competing block. Each additional block makes a reorg exponentially less likely because an attacker would have to produce more proof of work than the honest network has produced since. Six confirmations is the common convention for large payments; small payments often use one to three.",
          "If you see a block disappear from an explorer, wait for the next blocks before worrying. If the transaction you care about is not in the winning chain, it should return to the mempool. If it does not appear after a few blocks, rebroadcast the raw transaction or check whether a conflicting transaction replaced it."
        ],
        "note": "A stale block is not a double spend attack or a failure of Bitcoin. It is what happens when two miners find a valid block at the same height; the network converges on one chain within minutes."
      }
    ],
    "faq": [
      {
        "q": "How often do Bitcoin reorgs happen?",
        "a": "One-block reorgs happen whenever two miners find competing blocks at the same height and one finds the next block first. Deeper reorgs of two or three blocks are rare, and reorgs deep enough to reverse final settlement are considered infeasible without a large majority of mining power."
      },
      {
        "q": "Are transactions in a stale block lost?",
        "a": "No. Transactions other than the coinbase are still valid and return to the mempool, where they are usually included again in the next block. Only the stale block's coinbase reward disappears because that block is no longer part of the chain."
      },
      {
        "q": "Why did an explorer show a block that does not exist now?",
        "a": "The explorer displayed the block when it was the tip. When a competing chain overtook it, the explorer reorganized and showed the winning block at that height. Stale blocks remain visible in some explorers as side-chain blocks, but they are no longer on the active chain."
      },
      {
        "q": "Does a reorg change my wallet balance?",
        "a": "Temporarily it can. If a transaction to you was in the stale block, it becomes unconfirmed again until it is re-mined. Your balance returns to what it was before the block, then updates when the transaction confirms in the winning chain."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a transaction is still unconfirmed",
        "d": "How confirmations and the mempool behave after a block is replaced."
      },
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Replace-by-fee and stuck transactions",
        "d": "Why an unconfirmed payment can be replaced before it is mined."
      },
      {
        "h": "/qa/crypto-btc-mempool-expiry-rebroadcast-raw-tx.html",
        "t": "Rebroadcasting a dropped transaction",
        "d": "What to do when a transaction needs to be sent again."
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-propagation-explorer-not-found",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Mempool",
    "question": "My Bitcoin transaction is broadcast but no explorer shows it — how does propagation work?",
    "shortQ": "After a wallet broadcasts a transaction, it spreads peer to peer: each node validates it, announces it to a random set of peers with a small delay, and they do the same. Mempool explorers only see transactions that reached their own nodes, so a transaction can be valid yet missing from an explorer for seconds or minutes, especially if your node has few peers or the transaction is non-standard or very low fee.",
    "title": "Bitcoin Transaction Not Showing on Explorer: Propagation Delay | AutoCat",
    "desc": "A valid Bitcoin transaction can take seconds or minutes to reach an explorer's node through peer-to-peer gossip. Why it can look missing and when to rebroadcast.",
    "keywords": "bitcoin transaction not showing on explorer, bitcoin transaction propagation, bitcoin p2p gossip, mempool explorer not found, bitcoin tx not propagating, bitcoin rebroadcast",
    "lede": "Bitcoin nodes do not send transactions to a central server. When your node accepts a transaction, it announces it to a handful of peers, each of which checks it and passes it on, with random delays so the network is not flooded. An explorer is just a website running its own nodes and indexer, so it sees your transaction only after the announcement reaches one of those nodes. A gap of a few seconds is normal, and a gap of several minutes is usually a connectivity or policy problem.",
    "short": [
      {
        "b": "Propagation is gossip, not a broadcast.",
        "t": "Each node tells a random subset of its peers about a new transaction, and they relay it onward with small random delays."
      },
      {
        "b": "Explorers see only their own nodes.",
        "t": "A mempool explorer shows what its own nodes have received, which can lag behind the rest of the network."
      },
      {
        "b": "Low fee or non-standard tx can stall.",
        "t": "Nodes drop transactions below their relay floor or outside standard rules, so they never reach the explorer."
      }
    ],
    "blocks": [
      {
        "h": "The path a transaction takes",
        "p": [
          "Your wallet hands the signed transaction to a node, either your own node or a public RPC endpoint run by a wallet provider. The node checks that the transaction is valid and standard, adds it to its mempool, and sends an inventory message to peers. Each peer that does not already have it requests the transaction, validates it and relays it to its own peers. Random delays on the order of seconds reduce collisions and make tracking harder.",
          "Because the explorer's node is only one participant, its view depends on where it sits in the peer graph. A transaction relayed only to your own node, which has few connections, may take a while to reach the well-connected nodes behind an explorer. A transaction sent through a wallet's central endpoint usually reaches the network quickly because that endpoint has many peers."
        ],
        "table": {
          "head": [
            "Symptom",
            "Likely cause",
            "What to check"
          ],
          "rows": [
            [
              "Explorer shows nothing for 10 seconds",
              "Normal propagation delay",
              "Wait and refresh; check your own node's mempool"
            ],
            [
              "Explorer shows nothing for many minutes",
              "Your node has few peers or the tx never left it",
              "Check getmempoolentry and peer count on your node"
            ],
            [
              "Node rejects with min relay fee",
              "Fee below the node's relay floor",
              "Raise the fee and rebroadcast"
            ],
            [
              "Node rejects as non-standard",
              "Script or output outside standardness rules",
              "Use a standard wallet; some nodes do not relay it"
            ],
            [
              "One explorer lacks it, another has it",
              "Different explorers have different node views",
              "Check your own node's mempool entry as the source of truth"
            ]
          ]
        }
      },
      {
        "h": "Checking from your own node",
        "p": [
          "If you run the node that broadcast the transaction, <code>getmempoolentry txid</code> tells you the node accepted it, along with its fee, size and ancestor state. A missing entry means the node does not hold the transaction, which is why the explorer cannot see it either. In that case look at the broadcast response and the node log for a rejection reason.",
          "If you used a third-party wallet's broadcast endpoint, you do not control the node. Wait a minute and check the txid on several explorers. If none show it, the endpoint may not have relayed it. Export the raw signed transaction if the wallet allows it, and broadcast it from your own node or another explorer's broadcast page."
        ],
        "code": {
          "lines": [
            "# On your own node after broadcasting",
            "bitcoin-cli getmempoolentry <txid>",
            "bitcoin-cli getconnectioncount",
            "bitcoin-cli getnetworkinfo | jq '.connections'",
            "",
            "# Is the transaction valid if a node sees it right now?",
            "bitcoin-cli testmempoolaccept '[\"<raw_hex>\"]'",
            "",
            "# If it is missing, rebroadcast the same signed bytes",
            "bitcoin-cli sendrawtransaction \"<raw_hex>\""
          ]
        }
      },
      {
        "h": "When to rebroadcast or rebuild",
        "p": [
          "If the transaction is valid but has not reached an explorer after a few minutes, rebroadcasting the same raw bytes is harmless. The txid does not change, and a node that already has it simply responds with an error saying it is already known. If the node rejects it for fee or standardness, the transaction was never relayable and you need to rebuild it with a higher fee or a different output shape.",
          "Do not create a second payment to the recipient as a workaround. If the original transaction is still in another node's mempool it can still confirm later, leaving you with two payments. Instead, check whether the original can be replaced or speed it up with a child transaction."
        ],
        "warn": "If a block explorer wallet or website says your transaction is 'not found', it may simply be looking at a node that has not received it yet. Paste the txid into a second explorer and check your node's mempool before sending a replacement."
      }
    ],
    "faq": [
      {
        "q": "How long does it take for a Bitcoin transaction to reach an explorer?",
        "a": "Usually a few seconds once it is accepted by a well-connected node. Propagation delays can stretch to a minute or more under load or on poorly connected nodes, and an explorer only shows the transaction after one of its own nodes receives it."
      },
      {
        "q": "Why does my node show the transaction but the explorer does not?",
        "a": "Your node may be poorly connected or running behind, so its peer connections have not announced the transaction to the nodes the explorer uses. Check getconnectioncount and the node's sync state, then wait or rebroadcast from a different node."
      },
      {
        "q": "Can a transaction be valid but never propagate?",
        "a": "Yes. A node will not relay a transaction that is below its minimum relay fee, is non-standard, or conflicts with a transaction it already holds. In that case the transaction never enters the network, and no explorer will see it no matter how long you wait."
      },
      {
        "q": "Does rebroadcasting the same transaction create a double spend?",
        "a": "No. Rebroadcasting the same signed bytes produces the same txid. A node that already has it ignores the duplicate, and the network sees one transaction, not two."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-mempool-expiry-rebroadcast-raw-tx.html",
        "t": "Rebroadcasting a dropped transaction",
        "d": "What a mempool expiry means and how to send the same bytes again."
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck",
        "d": "Fee rates, backlog and confirmation targets."
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Min relay fee not met",
        "d": "Why a node refuses a low-fee transaction outright."
      }
    ]
  },
  {
    "slug": "crypto-btc-transaction-already-in-blockchain",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Mempool",
    "question": "Why does rebroadcasting a Bitcoin transaction say 'already in block chain'?",
    "shortQ": "Bitcoin Core answers 'Transaction already in block chain' (RPC error -27) when the txid you are broadcasting is already confirmed in a block. It is not a failure: the transaction succeeded and the node is refusing to add a duplicate. A related message, txn-already-known, means the transaction is already sitting in the node's mempool waiting to confirm.",
    "title": "Bitcoin 'Transaction Already in Block Chain' Error Explained | AutoCat",
    "desc": "Bitcoin Core's 'Transaction already in block chain' error means the txid is already mined. Here is what each duplicate and conflict message from sendrawtransaction means.",
    "keywords": "transaction already in block chain, bitcoin txn-already-known, sendrawtransaction already in block chain, bitcoin rpc error -27, bitcoin already known transaction, broadcast duplicate bitcoin",
    "lede": "You try to rebroadcast a transaction and the node replies with an error containing <code>Transaction already in block chain</code>. Nothing went wrong: the node looked up the txid, found it in a confirmed block, and refused to accept a duplicate. Bitcoin Core has several messages for this situation, and they mean different things — already mined, already in the mempool, missing inputs, or conflicts with a spend that already exists. Knowing which one you got tells you whether to wait or to act.",
    "short": [
      {
        "b": "'Already in block chain' means confirmed.",
        "t": "RPC error -27 from sendrawtransaction says the transaction is already included in a block; there is nothing left to broadcast."
      },
      {
        "b": "'txn-already-known' means in the mempool.",
        "t": "The node already holds the transaction unconfirmed, so the duplicate is ignored and you simply wait for it to confirm."
      },
      {
        "b": "Other errors are real problems.",
        "t": "Messages such as missing inputs or bad-txns-inputs-missingorspent mean the transaction conflicts with confirmed spends or spends coins that no longer exist."
      }
    ],
    "blocks": [
      {
        "h": "The duplicate and conflict messages compared",
        "p": [
          "Bitcoin Core's <code>sendrawtransaction</code> validates the transaction before adding it to the mempool. If the txid is already in a block, it returns the error <code>Transaction already in block chain</code>, code -27. If the same transaction is already in the mempool, the message is <code>txn-already-known</code> and the node ignores the duplicate. Both mean your original broadcast worked.",
          "A conflict message is different. <code>missing inputs</code> or <code>bad-txns-inputs-missingorspent</code> means the node cannot find an output the transaction spends, usually because another confirmed transaction already spent it. That is what you see when a replacement or a double spend lost the race, or when the wallet is looking at stale state."
        ],
        "table": {
          "head": [
            "Message",
            "RPC code",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "Transaction already in block chain",
              "-27",
              "Txid is already confirmed in a block",
              "Done; check confirmations"
            ],
            [
              "txn-already-known",
              "None / -27 variant",
              "Txid is already in the mempool",
              "Wait for confirmation"
            ],
            [
              "bad-txns-inputs-missingorspent",
              "-25",
              "An input was spent by another confirmed transaction",
              "Check wallet history; the conflict won"
            ],
            [
              "txn-mempool-conflict",
              "-26",
              "Conflicts with a transaction in the mempool",
              "Fee-bump the replacement or wait"
            ],
            [
              "min relay fee not met",
              "-26",
              "Fee rate below the node minimum",
              "Rebuild with a higher fee"
            ]
          ]
        }
      },
      {
        "h": "How to confirm the transaction really is mined",
        "p": [
          "Take the txid to a block explorer, or on your own node run <code>getrawtransaction txid true</code> or <code>gettransaction txid</code> and look for a block hash. If the node is synced and shows the transaction in a block, the payment is confirmed. If the transaction was sent from a different wallet, you may only have the txid; an explorer is enough to see its block height and confirmations.",
          "If you got <code>already in block chain</code> from a node that is far behind the network, double-check on a second explorer. A stale node can misreport if it is re-syncing or on a side chain. Once the node is on the winning chain with several confirmations, the result is reliable."
        ],
        "code": {
          "lines": [
            "# Confirm the transaction is mined on your node",
            "bitcoin-cli getrawtransaction <txid> true",
            "# look for \"blockhash\" and \"confirmations\" in the output",
            "",
            "# Or check the wallet's view",
            "bitcoin-cli gettransaction <txid> | jq '.confirmations, .blockhash'",
            "",
            "# A node that answers 'already in block chain' is telling you",
            "# the broadcast succeeded earlier; no further broadcast is needed."
          ]
        }
      },
      {
        "h": "When you got the error by mistake",
        "p": [
          "If you see 'already in block chain' but the explorer shows no such transaction, check that the txid you broadcast is the one you meant to. A wallet that already rebound the transaction with a new fee produces a different txid, and the old raw bytes may be the ones you are pasting. It is also possible the transaction was mined on a fork or a test network different from the one your explorer shows.",
          "If the explorer shows the transaction was replaced by another one, the original will never confirm. In that case the right step is to look at the replacement or ask the wallet to show its current pending transaction. Rebroadcasting the old bytes will keep returning a conflict or duplicate error until you stop."
        ],
        "note": "Seeing 'already in block chain' is good news: the transaction you were trying to send is already confirmed. It usually appears when a wallet or script retries a broadcast after the first attempt already succeeded."
      }
    ],
    "faq": [
      {
        "q": "Is 'Transaction already in block chain' an error I need to fix?",
        "a": "No. It is RPC error -27 and means the transaction is already mined. The broadcast was successful earlier; the node refuses only because it will not store a duplicate. Check the transaction's confirmations and you are done."
      },
      {
        "q": "What is the difference between txn-already-known and already in block chain?",
        "a": "txn-already-known means the node already has the transaction in its mempool, still unconfirmed. Already in block chain means it has been included in a block. The first tells you to wait; the second tells you it is done."
      },
      {
        "q": "Why does my wallet keep trying to broadcast after it confirmed?",
        "a": "Some wallets retry until they receive a confirmation event from their node or explorer. If the node is slow to report the block, the wallet may retry and get the duplicate message. Refreshing the wallet or waiting for it to sync usually stops the retries."
      },
      {
        "q": "What does bad-txns-inputs-missingorspent mean?",
        "a": "It means the node cannot find one of the outputs the transaction spends, usually because another confirmed transaction already spent it. That points to a conflicting transaction winning the race, not a duplicate broadcast."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-mempool-propagation-explorer-not-found.html",
        "t": "Why an explorer misses a new transaction",
        "d": "Propagation delay and how to check your node's mempool."
      },
      {
        "h": "/qa/crypto-btc-mempool-expiry-rebroadcast-raw-tx.html",
        "t": "Mempool expiry and rebroadcast",
        "d": "What to do when a transaction really did disappear."
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Stuck unconfirmed Bitcoin transactions",
        "d": "The fee and mempool reasons a transaction waits."
      }
    ]
  },
  {
    "slug": "crypto-btc-no-change-output-dust-into-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "Why is there no change output on my Bitcoin transaction, and where did the leftover go?",
    "shortQ": "When the leftover after paying the recipient and the fee is below the dust threshold for the change address type, the wallet does not create a change output and adds the remainder to the fee. That is deliberate: an output below dust would cost more to spend than it is worth. The leftover went to the miner, not to the recipient or the wallet.",
    "title": "Why a Bitcoin Change Output Disappears Into the Fee | AutoCat",
    "desc": "A Bitcoin wallet drops a change output when the leftover is below dust and adds it to the miner fee. Dust thresholds by address type and how to avoid the surprise.",
    "keywords": "bitcoin no change output, bitcoin change added to fee, bitcoin dust threshold change, leftover bitcoin fee, why no change bitcoin transaction, bitcoin dust limit p2wpkh",
    "lede": "You send most of a UTXO to someone and expect the difference back as change, but the transaction has only one output and the fee looks larger than you expected. The leftover was below the dust threshold, the minimum economical output size. Wallets such as Bitcoin Core and Sparrow check the change amount against the dust limit for the address type and, if it is too small, drop the change output and add the amount to the fee rather than create a coin that would cost more to spend later.",
    "short": [
      {
        "b": "Dust is an output too small to spend.",
        "t": "The threshold depends on address type: 546 sat for legacy P2PKH, 294 sat for native SegWit P2WPKH, 330 sat for Taproot."
      },
      {
        "b": "Dropping the change is deliberate.",
        "t": "If the leftover is under the threshold, the wallet omits the change output and adds the leftover to the miner fee."
      },
      {
        "b": "The money goes to the miner.",
        "t": "The fee equals the inputs minus the outputs, so the miner collects the leftover; the recipient gets only the amount you sent."
      }
    ],
    "blocks": [
      {
        "h": "Dust thresholds by address type",
        "p": [
          "Dust is not one universal number. Bitcoin Core computes a dust threshold from the cost of creating a typical input for that output type at the minimum relay fee. A legacy P2PKH output has a larger spending input, so its threshold is higher; native SegWit and Taproot outputs are smaller and have lower thresholds.",
          "When a wallet decides whether to add change, it compares the leftover to the dust limit of the change address it would use. If the leftover is below the limit, the wallet does not create the output. Some wallets let you override this with an explicit amount, but that produces a UTXO that may be uneconomical to spend when fees rise."
        ],
        "table": {
          "head": [
            "Address / output type",
            "Typical dust threshold",
            "Why"
          ],
          "rows": [
            [
              "P2PKH (legacy, starts with 1)",
              "546 sat",
              "Larger spending input at minimum relay fee"
            ],
            [
              "P2SH (nested SegWit, starts with 3)",
              "540 sat",
              "Script hash output with larger redemption"
            ],
            [
              "P2WPKH (bc1q)",
              "294 sat",
              "Witness discount reduces the spend cost"
            ],
            [
              "P2WSH (bc1q, script)",
              "330 sat",
              "Script witness output"
            ],
            [
              "P2TR (Taproot, bc1p)",
              "330 sat",
              "Schnorr key-path input cost at min relay fee"
            ]
          ]
        }
      },
      {
        "h": "Doing the arithmetic yourself",
        "p": [
          "The transaction's fee is always the sum of input values minus the sum of output values. If you see one output of 100,000 sat and an input of 100,600 sat, the fee is 600 sat whether or not there is a change output. When the wallet drops change, it is simply choosing to let the fee absorb the leftover rather than create a tiny output.",
          "Suppose you have a 100,500 sat UTXO and want to send 100,000 sat at a fee rate that would require 900 sat. You cannot cover 100,000 plus 900, so the wallet would either add another input or lower the amount. A different case: you send 99,000 sat, pay 800 sat fee, and 700 sat is left. If the change address is P2WPKH, 700 sat is above 294 sat and the wallet creates change. If only 250 sat is left, it is below dust and goes to the fee."
        ],
        "code": {
          "lines": [
            "# A dropped change output",
            "input_value  = 100000 sat",
            "send_value   =  99500 sat",
            "fee_needed   =    400 sat   (network fee at current rate)",
            "leftover     = 100000 - 99500 - 400 = 100 sat",
            "dust_p2wpkh  =    294 sat",
            "",
            "leftover < dust_p2wpkh  ->  no change output created",
            "fee_paid = input_value - send_value = 500 sat  (400 + 100 leftover)",
            "",
            "# The recipient still gets 99,500 sat; the miner gets 500 sat."
          ]
        }
      },
      {
        "h": "Keeping the leftover yourself",
        "p": [
          "If you want to avoid losing small amounts to dust, spend from a UTXO that leaves a comfortable margin or use a wallet that lets you set the fee rate and change amount. Sending the maximum means the recipient's amount is reduced by the fee, usually leaving no change at all. Sending less than the maximum leaves change when it is above dust.",
          "Some users deliberately consolidate small UTXOs when fees are low so they do not accumulate sub-dust outputs later. If your wallet shows a notification that change was added to the fee, it is usually a few hundred satoshis, not a large sum. Read the fee line in the confirmation screen before you sign if you want to check."
        ],
        "note": "A change output below dust is not a wallet bug; it is the wallet protecting you from creating an output that would cost more in fees to spend than its value. If you need the exact leftover, send slightly less or adjust the fee rate."
      }
    ],
    "faq": [
      {
        "q": "Did my wallet lose my change?",
        "a": "The leftover went to the miner as part of the transaction fee. The wallet chose not to create a change output because the amount was below the dust threshold. You can confirm it by checking that inputs minus outputs equals the fee shown in the explorer."
      },
      {
        "q": "What is the Bitcoin dust limit?",
        "a": "It is the smallest output value that is economical to create at the minimum relay fee. Bitcoin Core uses about 546 sat for legacy P2PKH, 294 sat for native SegWit P2WPKH and 330 sat for Taproot. Below that, a wallet will usually drop the change."
      },
      {
        "q": "Why did the fee suddenly look higher than the fee rate?",
        "a": "The fee shown is the actual fee, which includes the dust leftover added to the rate-based fee. Divide the fee by the transaction's virtual size to see the effective fee rate; it will be a little above the rate you set."
      },
      {
        "q": "Can I force a tiny change output?",
        "a": "Some advanced wallets allow it, but the resulting UTXO may be uneconomical to spend later. Nodes will also reject outputs below the relay dust limit as non-standard, so very small change cannot be broadcast at all."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "The 546 satoshi dust limit",
        "d": "Why tiny outputs are refused or dropped."
      },
      {
        "h": "/qa/crypto-btc-coin-selection-change-output-branch-bound.html",
        "t": "Coin selection and change outputs",
        "d": "How wallets choose inputs and when they create change."
      },
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Unconfirmed UTXOs and insufficient funds",
        "d": "Why unconfirmed outputs are locked in the wallet until they confirm."
      }
    ]
  },
  {
    "slug": "crypto-btc-estimatesmartfee-vs-explorer-estimate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "Why does my Bitcoin wallet's fee estimate differ from mempool.space?",
    "shortQ": "Bitcoin Core's estimatesmartfee is a smoothed estimate from recent block confirmation data, while mempool.space shows a live snapshot of the current mempool and the fee needed to enter the next block. They answer different questions with different time windows, so the wallet's quote can be lower or higher. Both are estimates; a transaction confirms when a miner includes it.",
    "title": "Bitcoin Fee Estimate: Wallet vs mempool.space Explained | AutoCat",
    "desc": "Wallet fee estimates come from estimatesmartfee and look at recent confirmation history, while mempool.space reads the live mempool. Why the two numbers differ.",
    "keywords": "bitcoin fee estimate difference, estimatesmartfee vs mempool.space, bitcoin core fee estimation, mempool.space next block fee, bitcoin wallet fee higher, bitcoin fee target blocks",
    "lede": "Your wallet says the fastest Bitcoin fee is 8 sat/vB and mempool.space says the next block needs 15 sat/vB. Neither number is wrong. Bitcoin Core's <code>estimatesmartfee</code> studies how transactions confirmed in recent blocks and produces a conservative rate for a target number of blocks, while mempool.space shows the current pile of unconfirmed transactions and the rate that would put you in the next block. Understanding the difference stops you from overpaying or underpaying.",
    "short": [
      {
        "b": "Wallets use estimatesmartfee.",
        "t": "Bitcoin Core's estimator looks at how transactions confirmed over recent blocks and returns a smoothed rate for a confirmation target."
      },
      {
        "b": "Explorers show the live mempool.",
        "t": "mempool.space and similar sites read the current unconfirmed transactions and show what rate would be mined next."
      },
      {
        "b": "A snapshot is faster to change.",
        "t": "A mempool spike can raise the next-block rate within minutes, while the estimator lags behind until blocks confirm at the new rate."
      }
    ],
    "blocks": [
      {
        "h": "How estimatesmartfee works",
        "p": [
          "Bitcoin Core's fee estimator records how long transactions with various fee rates took to confirm. When you ask for a target of, say, 6 blocks, it looks for fee rates that have historically confirmed within that many blocks and returns a conservative value. The estimator needs a few blocks of data at the current fee level before it moves, so it lags during sudden spikes and drops.",
          "The RPC call is <code>estimatesmartfee conf_target</code>. It returns a <code>feerate</code> in BTC per kilobyte of virtual size and a <code>blocks</code> value. A wallet multiplies that rate by the transaction's virtual size and usually adds a small margin. If the node is new or has not seen enough data, <code>estimatesmartfee</code> may return an error and the wallet falls back to a default."
        ],
        "table": {
          "head": [
            "Source",
            "What it reads",
            "Time behavior",
            "Best for"
          ],
          "rows": [
            [
              "estimatesmartfee (wallet)",
              "Recent confirmed blocks",
              "Smoothed, lags spikes",
              "Conservative confirmation targets"
            ],
            [
              "mempool.space",
              "Live mempool snapshot",
              "Immediate",
              "Seeing what the next blocks need right now"
            ],
            [
              "Miner mempool templates",
              "The transactions a specific pool selects",
              "Live",
              "The ultimate decider of inclusion"
            ]
          ]
        }
      },
      {
        "h": "Reading mempool.space correctly",
        "p": [
          "mempool.space shows a color scale of fee rates and the number of vbytes waiting at each level. The 'next block' rate is the fee needed to be near the top of the current queue; the 'hour' and 'day' rates are lower because they assume the backlog clears over more blocks. Those numbers are a snapshot, and a spike of inscriptions or a block found early changes them within minutes.",
          "A wallet's estimate is for a target like 2, 6 or 24 blocks, not necessarily the next block. Compare like with like: if your wallet targets 6 blocks and mempool.space's fast rate is for 10 minutes, the numbers are expected to differ. Look at the wallet's confirmation target before deciding the estimate is wrong."
        ],
        "code": {
          "lines": [
            "# Ask your own node for a fee estimate by target",
            "bitcoin-cli estimatesmartfee 1",
            "bitcoin-cli estimatesmartfee 6",
            "bitcoin-cli estimatesmartfee 144",
            "",
            "# The mempool view is a different question:",
            "# what are people paying right now to get into the next block?",
            "# A 1-block estimate should be compared to a 1-block wallet target."
          ]
        }
      },
      {
        "h": "Choosing a fee rate that will confirm",
        "p": [
          "If you need the next block, use the higher of the two and add a margin, because the mempool can fill faster than you sign. If you can wait a few hours, a lower rate from your wallet or the explorer's hour target is reasonable. If the transaction is not urgent, setting a low rate and using RBF to bump later gives you flexibility.",
          "Watch out for wallets that round the estimate up or add a big safety buffer, which can make a 2 sat/vB estimate become 10 sat/vB after fees. Check the actual sat/vB and vsize on the confirmation screen. Also remember that the fee is per virtual byte, so a transaction with more inputs costs more at the same rate."
        ],
        "note": "No estimate guarantees confirmation. A fee rate is a bid on block space; a sudden backlog or a miner with different selection policy can leave a transaction waiting even at the 'next block' rate."
      }
    ],
    "faq": [
      {
        "q": "Why does my wallet quote a higher fee than mempool.space?",
        "a": "Your wallet may add a safety margin, round up the estimate, or target a faster confirmation than the explorer's slider. Some wallets also set a minimum fee rate. Check the wallet's confirmation target and the actual sat/vB it will pay before sending."
      },
      {
        "q": "Why does my wallet quote a lower fee than mempool.space?",
        "a": "The wallet's estimatesmartfee result is smoothed over recent blocks and can lag a sudden mempool surge. Mempool.space reads the live queue, so during a spike it shows the higher rate needed to get in now."
      },
      {
        "q": "Is estimatesmartfee reliable?",
        "a": "It is a conservative estimator that does well in normal conditions and lags during abrupt changes. If the mempool has been calm for several blocks, it is close to reality. During a surge, trust the live mempool view or set a fee that you are willing to bump later with RBF."
      },
      {
        "q": "Why does estimatesmartfee return an error?",
        "a": "A newly started node or one that has not observed enough blocks at the current fee levels may not have enough data. Some nodes return an error rather than a guess. After syncing and processing some blocks, the estimator has data to answer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Exodus wallet high Bitcoin fee",
        "d": "Why a wallet quotes a higher fee estimate than you expect."
      },
      {
        "h": "/qa/crypto-btc-virtual-size-weight-units-segwit-fee.html",
        "t": "vbytes and weight units",
        "d": "Why the same sat/vB gives different fees for different transactions."
      },
      {
        "h": "/qa/crypto-btc-paid-accelerator-viabtc-mara-risk.html",
        "t": "Do paid accelerators work?",
        "d": "Options when the estimate you paid turned out too low."
      }
    ]
  },
  {
    "slug": "crypto-btc-paid-accelerator-viabtc-mara-risk",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "Do paid Bitcoin transaction accelerators work, and what is the risk?",
    "shortQ": "A legitimate accelerator is a mining pool's promise to prioritize a specific txid in its next blocks, either as a free service or paid directly to the pool. It works only if that pool finds a block and follows through, so it is never guaranteed. Anyone asking for your private key, seed phrase or a payment to an arbitrary wallet is a scam; a real accelerator only needs the txid.",
    "title": "Do Bitcoin Transaction Accelerators Work? Risks Explained | AutoCat",
    "desc": "Bitcoin accelerators ask a mining pool to prioritize a txid. How free and paid accelerators work, what success depends on, and how to spot accelerator scams.",
    "keywords": "bitcoin transaction accelerator, viabtc accelerator, mara slipstream, bitcoin accelerate stuck transaction, paid bitcoin accelerator scam, bitcoin tx accelerator legit",
    "lede": "Your Bitcoin transaction is stuck at a low fee rate and someone offers to 'accelerate' it. Legitimate accelerators exist, but they are not magic. They work by asking a mining pool to include a particular txid in the next block it mines, sometimes for free and sometimes for a direct payment to the pool. Whether your transaction confirms depends on that pool finding a block and choosing to honor the request, and some offers are outright scams.",
    "short": [
      {
        "b": "Accelerators are pool-side prioritization.",
        "t": "A pool that mines the next block can choose which transactions to include; an accelerator is that pool agreeing to pick yours."
      },
      {
        "b": "They are not guaranteed.",
        "t": "If the pool does not find the next block, or skips the request, the transaction stays stuck and the fee may be wasted."
      },
      {
        "b": "A real accelerator only needs a txid.",
        "t": "Never give a private key, seed phrase or wallet access; paying an unknown site or person in advance is the common scam."
      }
    ],
    "blocks": [
      {
        "h": "How pool accelerators work",
        "p": [
          "Miners build block templates from the mempool, usually picking the highest fee rate transactions first. An accelerator service has a relationship with one or more pools: you submit a txid, and the pool adds that transaction to its template ahead of others. Free accelerators, such as the long-running ViaBTC service, typically accept a limited number of requests per hour and may require a minimum fee. Paid services include pool-run portals and private arrangements with mining pools.",
          "The request only helps when the cooperating pool finds the block. Bitcoin blocks are found roughly every ten minutes by the whole network, and any single pool has only a share of the hashrate. A service that works with a large pool raises the chance your transaction is included sooner, but nothing makes it certain. If the transaction stays in the mempool, a later block from any pool could still include it on its own."
        ],
        "table": {
          "head": [
            "Method",
            "How it works",
            "Guarantee",
            "What it needs from you"
          ],
          "rows": [
            [
              "Free pool accelerator",
              "Pool prioritizes the txid in its template",
              "None; depends on that pool mining a block",
              "Txid only, sometimes a minimum fee"
            ],
            [
              "Paid pool service",
              "You pay the pool directly for priority",
              "None; pool still has to find the block",
              "Txid and payment to the pool"
            ],
            [
              "RBF fee bump",
              "You replace the tx with a higher-fee version",
              "You control the fees; miners decide inclusion",
              "Access to the inputs' keys"
            ],
            [
              "CPFP",
              "A child transaction pays for the parent",
              "The higher package fee attracts miners",
              "An unconfirmed output you control"
            ]
          ]
        }
      },
      {
        "h": "The risks and the scams",
        "p": [
          "The obvious risk is paying for a service that does not deliver. A paid accelerator that charges an upfront fee to a random Bitcoin address has no obligation to include your transaction, and many such sites simply disappear. A pool-run service is more accountable, but even then there is no refund if the pool does not mine the next block or the mempool clears before its template is used.",
          "The dangerous scam is the one that asks for more than a txid. If an 'accelerator' asks you to import your wallet into a site, share your seed phrase, install remote software or sign a 'verification' transaction, it is not an accelerator. With a txid alone, nobody can move your coins, so a legitimate service never needs anything else. Some scammers also promise to 'release' a transaction by asking you to pay a fee in a separate transaction; that payment is just theft."
        ],
        "ul": [
          "<b>Check who runs it.</b> Pool-run portals and well-known services are the only ones with any incentive to honor requests.",
          "<b>Never share keys or seed.</b> A txid is public; your keys are not needed for any acceleration.",
          "<b>Do not send a payment from the stuck wallet.</b> Pay only on the pool's official site, never to an address someone posted in a chat.",
          "<b>Use RBF or CPFP first.</b> If you can replace or add a child, you keep control and pay the network directly."
        ]
      },
      {
        "h": "Alternatives that do not rely on a third party",
        "p": [
          "If the transaction signals RBF, or the network accepts full RBF replacements, rebuild it with a fee rate high enough for the next block. Your wallet pays the extra fee to the miner directly and you do not depend on a pool's special relationship. If you cannot replace it, a child-pays-for-parent transaction spending an unconfirmed output accomplishes much the same without asking anyone's permission.",
          "You can also just wait. An unconfirmed transaction remains valid for as long as its inputs are unspent, and mempool backlogs usually clear within hours or days. The main exception is a transaction that has been dropped from the mempool, which may need to be rebroadcast at a higher fee."
        ],
        "note": "A transaction accelerator is not a protocol feature. It is a commercial or goodwill arrangement with a mining pool; the Bitcoin network itself knows nothing about it."
      }
    ],
    "faq": [
      {
        "q": "Do free Bitcoin accelerators really work?",
        "a": "They can work when the cooperating pool mines a block and chooses to prioritize your txid. They do not guarantee confirmation, and free services often have limits on how many requests they accept or a minimum fee requirement. Think of them as a chance at earlier inclusion, not a fix."
      },
      {
        "q": "Is it safe to give an accelerator my txid?",
        "a": "Yes. A txid is public information and is already visible in the mempool. Giving it out cannot move your funds. What is not safe is giving a private key, seed phrase, wallet access or remote control of your computer."
      },
      {
        "q": "If I pay an accelerator, will my transaction confirm in the next block?",
        "a": "No. The accelerator can only ask a pool to include the transaction. If that pool does not find the block, or its template is built without your transaction, nothing happens. There is no way to buy a guarantee from outside the miner that mines the block."
      },
      {
        "q": "What should I do if I already paid a scam accelerator?",
        "a": "Treat the payment as lost and check whether the scammer has access to any keys you shared. If you gave a seed phrase or private key, move your funds to a new wallet immediately. Do not pay a second 'release fee' or 'verification' charge; that is part of the same scam."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-v3-truc-package-relay-cpfp.html",
        "t": "CPFP and v3 package relay",
        "d": "A fee bump that does not depend on an accelerator."
      },
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Replace-by-fee for a stuck transaction",
        "d": "Bump the fee yourself when your transaction signals RBF."
      },
      {
        "h": "/qa/crypto-btc-estimatesmartfee-vs-explorer-estimate.html",
        "t": "Wallet fee estimate vs mempool.space",
        "d": "Why the original fee may have been too low."
      }
    ]
  },
  {
    "slug": "crypto-btc-coinbase-maturity-100-blocks",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Mining",
    "question": "Why is a mined Bitcoin payout unspendable for 100 blocks?",
    "shortQ": "Bitcoin's consensus rules require coinbase outputs to mature for 100 blocks before they can be spent. A block reward exists only if the block stays on the main chain, so the protocol forces a long wait before the newly minted coins can move. Bitcoin Core shows the amount as immature balance until the 100 blocks have passed.",
    "title": "Bitcoin Coinbase Maturity: 100 Blocks Before Spending | AutoCat",
    "desc": "Bitcoin coinbase outputs cannot be spent until 100 confirmations. Why the protocol enforces coinbase maturity, how it appears in a wallet, and how pool payouts differ.",
    "keywords": "bitcoin coinbase maturity, 100 blocks bitcoin, immature balance bitcoin core, bitcoin mined payout spendable, coinbase transaction maturity, solo mining payout 100 blocks",
    "lede": "You mined a block, or a solo-mining payout landed in your wallet, and the balance shows up as immature or not spendable. The coins exist on chain, but Bitcoin's consensus rules lock the coinbase output for 100 blocks. The reason is finality: a block reward is only real if the block stays in the main chain, and a shorter lockup would let a miner spend coins from a block that a small reorg could later erase.",
    "short": [
      {
        "b": "Coinbase outputs need 100 confirmations.",
        "t": "The consensus rule COINBASE_MATURITY requires a coinbase output to wait 100 blocks before any transaction can spend it."
      },
      {
        "b": "The reward is only valid on the main chain.",
        "t": "If a block is reorganized out, its coinbase transaction disappears; the wait gives the chain time to settle before the miner spends it."
      },
      {
        "b": "Wallets call it immature balance.",
        "t": "Bitcoin Core lists it separately in getwalletinfo until the maturity height passes, then it becomes spendable."
      }
    ],
    "blocks": [
      {
        "h": "How coinbase maturity works",
        "p": [
          "Every block has one coinbase transaction that creates the block subsidy and collects the fees. The coinbase output is special because it comes from nothing; it is how new bitcoin enters circulation. Consensus rules mark it unspendable until 100 blocks have been added on top of the block that created it. In Bitcoin Core the maturity constant is 100 blocks.",
          "A solo miner or a mining pool that credits blocks directly to the miner sees the reward as immature for about 16 to 17 hours at the usual ten-minute block interval. After that the wallet can spend it like any other UTXO. Most large mining pools instead keep the coinbase reward in a pool wallet and send miners regular transactions, which have no maturity restriction. That is why a pool payout is spendable right away while a solo-mined coinbase is not."
        ],
        "table": {
          "head": [
            "Payout type",
            "Source",
            "Maturity wait",
            "Spendable immediately?"
          ],
          "rows": [
            [
              "Solo mining block reward",
              "Coinbase output",
              "100 confirmations",
              "No, shown as immature"
            ],
            [
              "Pool payout to your address",
              "Ordinary transaction from pool wallet",
              "None beyond normal confirmation",
              "Yes, after 1 confirmation"
            ],
            [
              "Mining pool internal balance",
              "Pool accounting, withdrawn later",
              "Pool policy",
              "Depends on pool threshold and confirmations"
            ],
            [
              "Reused coinbase after reorg",
              "Block no longer on main chain",
              "Reward disappears",
              "No reward to spend"
            ]
          ]
        }
      },
      {
        "h": "Seeing immature balance in your wallet",
        "p": [
          "In Bitcoin Core, <code>getwalletinfo</code> returns both <code>balance</code> and <code>immature_balance</code>. The immature amount is the sum of coinbase outputs that have not reached 100 confirmations. When the chain advances past the maturity height, the wallet automatically moves the amount into the spendable balance. If you use a watch-only wallet or an explorer, the transaction is visible from the day of the block, but wallets will still refuse to spend it before maturity.",
          "If you are mining through a pool, the pool's dashboard may show a pending or unconfirmed balance separately from your withdrawable balance. A pool typically waits until its own coinbase matures before paying miners, so the 100-block delay is hidden inside the pool's accounting rather than shown as mature in your wallet."
        ],
        "code": {
          "lines": [
            "# Bitcoin Core: check spendable vs immature balance",
            "bitcoin-cli getwalletinfo | jq '.balance, .immature_balance'",
            "",
            "# Consensus constant",
            "# COINBASE_MATURITY = 100 blocks",
            "# A coinbase output from height H can be spent in a tx mined at height H+100.",
            "",
            "# Example: block at height 880000 -> spendable when block 880100 is mined"
          ]
        }
      },
      {
        "h": "Why the rule exists",
        "p": [
          "Bitcoin's chain can reorganize when a competing chain has more proof of work. A miner who finds a block and immediately spends the reward could have those coins invalidated if the block is later replaced, and anyone who accepted them would be caught in the reorg. A 100-block wait makes a reorg of that depth practically impossible without a majority of the network's mining power.",
          "The rule also protects the money supply accounting. Newly minted coins should only be spendable once the block that created them is settled. It is the same reason exchanges ask for confirmations on deposits: the longer the wait, the lower the chance that the transaction disappears."
        ],
        "note": "Coinbase maturity is a consensus rule, not a wallet setting. No configuration can make a coinbase output spendable earlier; a node that accepted such a transaction would reject the block."
      }
    ],
    "faq": [
      {
        "q": "How many blocks until a Bitcoin block reward is spendable?",
        "a": "100 blocks on top of the block that created the coinbase transaction. In time that is about 16 to 17 hours at ten-minute blocks, though block intervals vary."
      },
      {
        "q": "Why did my mining pool payout arrive without a 100-block wait?",
        "a": "Pool payouts are ordinary transactions from the pool's wallet, funded by coinbase outputs the pool already matured. Only the original coinbase output carries the 100-block maturity rule; a normal transaction that pays you has no such restriction."
      },
      {
        "q": "What does immature balance mean in Bitcoin Core?",
        "a": "It is the portion of your wallet balance that comes from coinbase outputs with fewer than 100 confirmations. You can see the transaction and its confirmations, but the wallet will not let you spend those coins until the maturity height is reached."
      },
      {
        "q": "Can a coinbase reward be lost after maturity?",
        "a": "Once the block is deep enough that it is final, the reward stays yours. It can only disappear if the block itself is reorganized out of the main chain before maturity, which is exceedingly unlikely at any meaningful depth."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a transaction is still unconfirmed",
        "d": "How confirmations work before a block settles."
      },
      {
        "h": "/qa/crypto-btc-stale-block-orphan-explorer-reorg.html",
        "t": "Stale blocks and reorgs",
        "d": "What happens to the reward when a block is replaced."
      },
      {
        "h": "/qa/crypto-btc-coin-selection-change-output-branch-bound.html",
        "t": "Coin selection and UTXOs",
        "d": "How wallet coins are picked once they are spendable."
      }
    ]
  },
  {
    "slug": "crypto-btc-brc20-commit-reveal-two-transactions",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · BRC-20",
    "question": "Why does a BRC-20 transfer need two Bitcoin transactions (commit and reveal)?",
    "shortQ": "BRC-20 is not a separate token layer; its balances are created by Ordinals inscriptions whose content is a small JSON document. Inscribing that data requires a commit transaction that funds a temporary taproot address and a reveal transaction that spends it and puts the JSON in the witness. A transfer also then sends the transfer inscription to the recipient, which is where the two-step commit and reveal comes from.",
    "title": "BRC-20 Transfers: Why Commit and Reveal Need Two Txs | AutoCat",
    "desc": "A BRC-20 deploy, mint or transfer is an Ordinals inscription. The data is committed in one Bitcoin transaction and revealed in a second, which is why balances need indexers.",
    "keywords": "brc20 transfer commit reveal, brc20 two transactions, ordinals inscription commit reveal, brc20 how it works, brc20 inscription json, bitcoin brc20 indexer",
    "lede": "A BRC-20 token is not a token contract on Bitcoin; it is a convention built on Ordinals inscriptions. The token's deploy, mint and transfer operations are small JSON payloads inscribed on individual satoshis. Creating any inscription takes two Bitcoin transactions — a commit that sets up the funding and a reveal that actually writes the inscription data into the witness. BRC-20 indexers read those inscriptions in block order and reconstruct balances.",
    "short": [
      {
        "b": "BRC-20 lives in Ordinals inscriptions.",
        "t": "Deploy, mint and transfer are JSON documents inscribed on satoshis; indexers parse them and track who holds what."
      },
      {
        "b": "Inscribing takes commit and reveal.",
        "t": "The commit transaction funds a temporary taproot output; the reveal spends it and embeds the JSON in the witness as an inscription."
      },
      {
        "b": "A transfer is then sent to the recipient.",
        "t": "After the transfer inscription exists, its inscribed satoshi is sent to the recipient's address, and the indexer credits the new owner."
      }
    ],
    "blocks": [
      {
        "h": "Why an inscription needs two transactions",
        "p": [
          "Ordinals inscriptions embed data in the witness of a Bitcoin transaction that spends a taproot output. To make that output spendable with a script that contains the inscription, the wallet first needs a UTXO at a commit address derived from the inscription content. The commit transaction creates that UTXO with the required amount. The reveal transaction then spends the commit output using the script path, placing the inscription envelope and payload in the witness.",
          "This two-step structure is a security feature. If the wallet tried to create the output and reveal in one step, miners or nodes could see the inscription content before the funding was locked and race to steal it. Commit and reveal bind the inscription to a specific commit output. The reveal is the transaction that actually records the inscription on a satoshi."
        ],
        "table": {
          "head": [
            "Step",
            "Transaction",
            "What it does",
            "Result"
          ],
          "rows": [
            [
              "Commit",
              "First Bitcoin tx",
              "Creates a temporary taproot output tied to the inscription script",
              "The funding is locked to the inscription"
            ],
            [
              "Reveal",
              "Second Bitcoin tx",
              "Spends the commit output and puts the JSON inscription in the witness",
              "The inscription is on a satoshi"
            ],
            [
              "Transfer send",
              "Third Bitcoin tx (for a transfer)",
              "Sends the inscribed satoshi to the recipient",
              "The recipient's balance is updated by indexers"
            ],
            [
              "Deploy / mint",
              "Commit + reveal",
              "Writes the operation JSON onto a satoshi",
              "Indexers record the token or mint"
            ]
          ]
        }
      },
      {
        "h": "What the BRC-20 JSON contains",
        "p": [
          "A BRC-20 operation is a JSON object with fields such as <code>p</code> for the protocol name, <code>op</code> for the operation, <code>tick</code> for the token ticker and numbers for amounts or limits. Deploy creates a token with a supply and a mint limit. Mint claims an amount up to the limit. Transfer creates a transfer inscription that can then be sent to a recipient, who receives the balance.",
          "Because the protocol is enforced only by indexers, two things matter. First, the operation has to follow the convention exactly; a typo or a non-UTF-8 payload is ignored. Second, ordering matters: indexers process inscriptions in the order they were confirmed in blocks and the order of the transfers. That is why the same data inscribed in a different order can lead to a different balance."
        ],
        "code": {
          "lines": [
            "// A BRC-20 deploy inscription payload (plain text JSON in the witness)",
            "{ \"p\":\"brc-20\", \"op\":\"deploy\", \"tick\":\"ordi\", \"max\":\"21000000\", \"lim\":\"1000\" }",
            "",
            "// Mint",
            "{ \"p\":\"brc-20\", \"op\":\"mint\", \"tick\":\"ordi\", \"amt\":\"1000\" }",
            "",
            "// Transfer inscription (later sent to the recipient)",
            "{ \"p\":\"brc-20\", \"op\":\"transfer\", \"tick\":\"ordi\", \"amt\":\"1000\" }"
          ]
        }
      },
      {
        "h": "Risks and exchange support",
        "p": [
          "The user experience is heavy: each deploy, mint or transfer costs a commit fee, a reveal fee and, for a transfer, another send fee. Fees rise quickly when many people mint at once. Because all the logic is in off-chain indexers, an exchange or wallet that does not run a BRC-20 indexer will not see your balance and may treat the inscribed satoshi as an ordinary UTXO.",
          "Never send a BRC-20 transfer inscription to a centralized exchange unless the exchange explicitly supports BRC-20 deposits and gives you the right deposit address. Most exchanges do not credit BRC-20 inscriptions and may spend the UTXO or ignore the transfer. Use a BRC-20-aware wallet or marketplace, and keep a small balance of Bitcoin for the commit, reveal and send fees."
        ],
        "warn": "If you send the transfer inscription to the wrong address, the satoshi moves with it and the recipient can claim the balance. There is no admin function to reverse it; the transaction is just a Bitcoin spend."
      }
    ],
    "faq": [
      {
        "q": "Is BRC-20 a real Bitcoin token standard?",
        "a": "It is a convention enforced by indexers and wallets, not by Bitcoin consensus. Bitcoin nodes see Ordinals inscriptions as ordinary taproot transactions; the BRC-20 balances only exist in software that follows the convention."
      },
      {
        "q": "Why did my BRC-20 transfer fail even though an inscription confirmed?",
        "a": "The inscription may not have followed the exact JSON format or ordering the indexers expect, or the transfer inscription may not have been sent to the recipient yet. BRC-20 transfer requires the transfer inscription to exist and then be sent; one confirmed reveal alone is not the end of a transfer."
      },
      {
        "q": "How much does a BRC-20 transfer cost?",
        "a": "You pay for a commit transaction, a reveal transaction and a send transaction. The cost depends on the Bitcoin fee rate and on the size of the inscription, and fee spikes during popular mints make it much higher. Include a margin when estimating."
      },
      {
        "q": "Can I see my BRC-20 balance in a normal Bitcoin wallet?",
        "a": "No. A normal wallet shows the inscribed satoshi as a small Bitcoin UTXO and does not parse the BRC-20 JSON. Use a BRC-20-aware wallet or a marketplace indexer to see the token balance."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-ordinals-brc20-dust-utxo.html",
        "t": "Ordinals and BRC-20 dust UTXOs",
        "d": "Why BRC-20 transactions use small postage outputs."
      },
      {
        "h": "/qa/crypto-brc20-transfer-not-credited-exchange.html",
        "t": "BRC-20 not credited by an exchange",
        "d": "Why exchanges miss BRC-20 deposits."
      },
      {
        "h": "/qa/crypto-btc-inscription-utxo-burned-as-fee.html",
        "t": "Protecting inscription UTXOs",
        "d": "How a normal wallet can spend an inscribed satoshi by mistake."
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-script-tree-merkle-mast",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Taproot",
    "question": "How does a Taproot script tree hide the spending paths a transaction never uses?",
    "shortQ": "A Taproot output commits to a tree of spending scripts through a single tweaked public key. The output key is the internal key tweaked by the hash of the merkle root of the script tree, so a key-path spend reveals no script at all. A script-path spend reveals only the one leaf script it uses plus a short merkle proof, leaving every other branch hidden.",
    "title": "Taproot Script Trees (MAST): Hidden Spending Paths | AutoCat",
    "desc": "Taproot commits to many spending scripts through one public key. A key-path spend reveals nothing, and a script-path spend shows only the one script it uses.",
    "keywords": "taproot script tree, mast bitcoin, taproot merkle tree, bip341 taproot, taproot control block, taproot key path script path, taproot tweak",
    "lede": "Before Taproot, putting several conditions on a Bitcoin output meant putting all of them in a script hash, and spending the output revealed all the conditions. Taproot changed that by hashing each condition as a leaf in a merkle tree and committing to the tree's root through one public key. A spender who uses the cooperative key path reveals no script, and a spender who uses one script reveals only that script plus a short proof connecting it to the root.",
    "short": [
      {
        "b": "Scripts are leaves of a merkle tree.",
        "t": "Each spending condition is a script hashed into a leaf; pairs of leaves hash up into branches until a single merkle root remains."
      },
      {
        "b": "The root is tweaked into one key.",
        "t": "The output key is the internal public key plus a tweak derived from the merkle root, so the output looks like an ordinary single key."
      },
      {
        "b": "Only the used script is revealed.",
        "t": "A script-path spend includes the leaf script and a control block proving it belongs to the committed root; the other branches stay hidden."
      }
    ],
    "blocks": [
      {
        "h": "The Taproot commitment",
        "p": [
          "A Taproot output starts with an internal public key chosen by the receiver, often a key-path spend key. The receiver builds a tree of alternative scripts, for example a time-locked recovery path and a multi-key path. Each leaf is hashed into a tapleaf hash and pairs of leaves are hashed into branch hashes until one root remains. The output key is the internal key tweaked by a hash of the internal key and that root.",
          "Anyone looking at the blockchain sees only the tweaked output key, which looks like a normal Schnorr public key. The spending conditions are hidden in the tree unless someone chooses to use one of them. This is why a Taproot output can be spent cheaply and privately in the common case while still supporting complex fallback scripts."
        ],
        "table": {
          "head": [
            "Part",
            "What it is",
            "Revealed on key path",
            "Revealed on script path"
          ],
          "rows": [
            [
              "Internal key",
              "The receiver's untweaked public key",
              "Only through the signature; no key data in script",
              "Used in the control block to verify the tweak"
            ],
            [
              "Tapleaf",
              "Hash of one script leaf",
              "No",
              "Only the leaf being executed"
            ],
            [
              "Merkle path",
              "Sibling hashes up to the root",
              "No",
              "Short proof included in the control block"
            ],
            [
              "Output key",
              "Internal key tweaked by the root hash",
              "Yes, as the spent output",
              "Yes"
            ],
            [
              "Control block",
              "Leaf version, parity and merkle path",
              "No",
              "Yes, in the witness"
            ]
          ]
        }
      },
      {
        "h": "Key-path spend versus script-path spend",
        "p": [
          "In a key-path spend the spender produces a Schnorr signature with the tweaked private key. The witness contains only the signature, which is the smallest and cheapest Taproot spend. On chain it looks like a single-key spend, and no one can tell whether the output had a script tree at all.",
          "In a script-path spend the spender supplies the leaf script, its inputs and a control block that contains the internal key, the parity bit and the merkle path. The node computes the leaf hash, walks the merkle path to the root, applies the tweak and verifies that the result equals the output key. Only the used script needs to be large; the unused conditions never appear on chain."
        ],
        "code": {
          "lines": [
            "# Simplified Taproot commitment (BIP-341)",
            "leaf_A = tapleaf_hash(script = \"<locktime> CHECKLOCKTIMEVERIFY DROP <key> CHECKSIG\")",
            "leaf_B = tapleaf_hash(script = \"<key1> CHECKSIG <key2> CHECKSIGADD 2 EQUAL\")",
            "",
            "root = tapbranch_hash(leaf_A, leaf_B)          # sort and hash pair",
            "tweak = tagged_hash(\"TapTweak\", internal_key || root)",
            "output_key = internal_key + tweak * G",
            "",
            "# Revealing leaf_A does not reveal leaf_B: the witness carries",
            "# leaf_A, the script, and a control block with the sibling hash."
          ]
        }
      },
      {
        "h": "Why parties use Taproot trees",
        "p": [
          "The common case is a cooperative key path that two parties can sign with a MuSig2 aggregate key, cheap and private, with a script tree as a backup for cases where one party is unavailable. The tree can also hold time locks, multisig policies or hash locks that are only revealed if needed.",
          "Privacy improves because observers cannot tell which policy a spent output used, and cost improves because unused scripts do not have to be included in the transaction. The trade-off is complexity: building the tree, computing the tweak and producing control blocks requires a Taproot-aware wallet, and losing the tree or the internal key can make the fallback paths unusable."
        ],
        "note": "A Taproot output with a script tree is indistinguishable from a plain key output until someone spends a script path. The tree is not stored on chain at creation time; only the tweaked key is."
      }
    ],
    "faq": [
      {
        "q": "Does a Taproot spend reveal how many scripts were in the tree?",
        "a": "No. A key-path spend reveals nothing about the tree, and a script-path spend reveals only the leaf used and its merkle path. Observers cannot count the branches or see the unrelated scripts."
      },
      {
        "q": "What is a control block?",
        "a": "It is the witness element in a script-path spend that proves the leaf belongs to the committed tree. It contains the leaf version, the parity bit, the internal key and the merkle path to the root, so a node can recompute the tweak and check the output key."
      },
      {
        "q": "What if I lose the script tree?",
        "a": "If you still have the internal key you can spend through the key path, assuming the internal key is allowed to sign. If you only have a leaf script and lost the rest of the tree, you can still spend that leaf by supplying its control block; without the pending scripts, you may not be able to use the other branches. Wallets usually back up the full tree with the wallet."
      },
      {
        "q": "Is Taproot cheaper than SegWit?",
        "a": "For a simple key-path spend, the witness is smaller because it holds one Schnorr signature and no separate ECDSA public key, which can lower the virtual size. Script-path spends add the leaf script, inputs and control block, so they can be larger depending on the script."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-sighash-single-anyonecanpay-warning.html",
        "t": "Taproot signature hash flags",
        "d": "How Taproot spends choose what the signature commits to."
      },
      {
        "h": "/qa/crypto-btc-virtual-size-weight-units-segwit-fee.html",
        "t": "vbytes and weight units",
        "d": "How bc1p Taproot addresses compare to bc1q in size."
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Exchanges and bc1p addresses",
        "d": "Why some services still reject Taproot addresses."
      }
    ]
  },
  {
    "slug": "crypto-btc-lightning-payment-hash-preimage-proof",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "How does a Lightning payment prove it reached the destination (payment hash and preimage)?",
    "shortQ": "The recipient generates a random preimage and hashes it to create the payment hash in the invoice. Each hop on the route locks an HTLC that can be claimed only by revealing a value that hashes to that payment hash. When the recipient claims, it reveals the preimage and any observer can check that SHA256(preimage) equals the payment hash, which proves payment.",
    "title": "Lightning Payment Hash and Preimage: Proof of Payment | AutoCat",
    "desc": "A Lightning invoice carries a payment hash, the hash of a secret preimage. Revealing the preimage when claiming the HTLC proves the payment was delivered.",
    "keywords": "lightning payment hash preimage, lightning proof of payment, htlc preimage, sha256 preimage lightning, lightning invoice payment hash, lightning payment secret",
    "lede": "Lightning payments are secured by a simple hash puzzle. The recipient picks a secret 32-byte value called the preimage and puts its hash in the invoice as the payment hash. The sender locks money in HTLCs along the route that can only be claimed by revealing a preimage matching that hash. When the recipient spends the final HTLC it exposes the preimage, which propagates back along the route as proof and pays each hop.",
    "short": [
      {
        "b": "The invoice holds a payment hash.",
        "t": "It is the SHA-256 hash of a random preimage the recipient keeps secret until it claims the payment."
      },
      {
        "b": "HTLCs pay whoever reveals the preimage.",
        "t": "Each hop holds a time-locked contract that forwards the amount when the next hop supplies a valid preimage."
      },
      {
        "b": "The preimage is the proof of payment.",
        "t": "Checking SHA256(preimage) equals the payment hash proves the recipient claimed the payment, without trusting the wallet's display."
      }
    ],
    "blocks": [
      {
        "h": "How the hash and preimage fit together",
        "p": [
          "The recipient generates 32 random bytes, the preimage, and computes <code>payment_hash = SHA256(preimage)</code>. The invoice includes the payment hash. The sender builds the onion route with that hash and each hop creates an HTLC conditioned on it. Only the recipient knows the preimage, so only the recipient can claim the final HTLC; claiming reveals the preimage to the previous hop, which can then claim its own HTLC, all the way back to the sender.",
          "Do not confuse the preimage with the <code>payment_secret</code> also found in modern invoices. The payment secret is part of the route and invoice encoding requirements, not the secret that unlocks the HTLC. The hash puzzle itself is the payment hash and preimage pair."
        ],
        "table": {
          "head": [
            "Term",
            "Length",
            "Who knows it",
            "Purpose"
          ],
          "rows": [
            [
              "Preimage",
              "32 bytes",
              "Recipient until it claims",
              "The secret that unlocks the HTLC chain"
            ],
            [
              "Payment hash",
              "32 bytes",
              "Everyone, in the invoice",
              "SHA-256 of the preimage, locks the HTLCs"
            ],
            [
              "Payment secret",
              "32 bytes",
              "Sender and recipient",
              "Invoice feature for route and multi-part binding"
            ],
            [
              "HTLC",
              "Contract on a channel",
              "Each hop pair",
              "Pays the next hop when it reveals the preimage"
            ]
          ]
        }
      },
      {
        "h": "Verifying a payment with the preimage",
        "p": [
          "If you have the preimage and the payment hash, checking the payment is a single hash comparison. A wallet or service that shows you a preimage after a payment is giving you something anyone can verify: the preimage hashes to the invoice's payment hash. Some wallets show the preimage in the payment details or export it under the payment hash field.",
          "For a payment you received, you created the preimage, so you know it by definition. For a payment you sent, the sender learns the preimage when the recipient claims the final HTLC, and the node's payment status or wallet history may expose it. If a merchant claims you did not pay but you have a preimage that matches their invoice, that preimage is evidence the payment settled."
        ],
        "code": {
          "lines": [
            "# Verifying a Lightning proof of payment",
            "payment_hash = \"<64 hex chars from the invoice>\"",
            "preimage     = \"<64 hex chars shown on the payment receipt>\"",
            "",
            "sha256(bytes.fromhex(preimage)).hexdigest() == payment_hash.lower()",
            "",
            "# Example with command-line sha256sum (text is not hex-decoded here):",
            "# echo -n <preimage hex> | xxd -r -p | sha256sum",
            "# Compare the output to the invoice's payment_hash."
          ]
        }
      },
      {
        "h": "What the hash puzzle does not prove",
        "p": [
          "A valid preimage proves that the HTLC was claimed. It does not prove that your wallet received the goods or that the amount matched a fiat price. It also does not tell you which payment a preimage belongs to unless the payment hash matches the invoice you are checking. Reusing a payment hash across invoices would make the proof ambiguous, which is why normal wallets generate a fresh preimage for every invoice.",
          "If a payment fails before the recipient claims the final HTLC, no preimage is revealed and no proof exists. That is consistent with the payment not being delivered. A pending payment whose HTLC is still in flight has no preimage yet; the sender learns it only when the last hop completes."
        ],
        "note": "The payment hash appears in the invoice before payment and is unchanged by it. The preimage appears only after the recipient settles, which is why it works as a proof of delivery."
      }
    ],
    "faq": [
      {
        "q": "What is a Lightning preimage?",
        "a": "A 32-byte secret generated by the recipient. Its SHA-256 hash is the payment hash placed in the invoice. Revealing the preimage lets the sender's HTLC chain settle and gives anyone a verifiable proof that the recipient claimed the payment."
      },
      {
        "q": "How do I check a Lightning proof of payment?",
        "a": "Take the preimage shown on the payment receipt, hash it with SHA-256 and compare the result to the payment hash in the invoice. If they match, the payment settled. No wallet or node trust is needed for that check."
      },
      {
        "q": "Does a successful Lightning wallet status mean the recipient got the money?",
        "a": "A wallet marks a payment succeeded when it learns the preimage and its HTLCs are settled. That means the final recipient claimed the payment, because only the owner of the preimage could do that. If you want independent evidence, check the preimage against the invoice's payment hash."
      },
      {
        "q": "Is the payment secret the same as the preimage?",
        "a": "No. The payment secret is a separate field used in modern invoices for binding a payment to the route and multi-part shares. The preimage is the secret whose hash is the payment hash and which unlocks the HTLC."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-lightning-htlc-in-flight-pending.html",
        "t": "In-flight HTLCs and pending payments",
        "d": "What happens while a payment is waiting to settle."
      },
      {
        "h": "/qa/crypto-btc-lightning-no-route-found.html",
        "t": "Lightning 'no route found'",
        "d": "Why a payment never enters the HTLC stage."
      },
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "What a Lightning force close does",
        "d": "How a force close resolves HTLCs on chain."
      }
    ]
  },
  {
    "slug": "crypto-btc-assumevalid-minimumchainwork-sync",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Node",
    "question": "What do assumevalid and minimumchainwork do during Bitcoin Core initial sync?",
    "shortQ": "assumevalid is a hardcoded block hash that Bitcoin Core trusts as having valid signatures, so the initial sync can skip expensive script checks for blocks up to that height. minimumchainwork sets a floor on the cumulative proof of work a chain must have before the node considers it, protecting against low-work forks. Both are performance and safety defaults, not consensus rules.",
    "title": "Bitcoin Core assumevalid and minimumchainwork Explained | AutoCat",
    "desc": "How Bitcoin Core uses a hardcoded assumevalid block hash to skip old signature checks and minimumchainwork to reject low-work chains during initial sync.",
    "keywords": "bitcoin assumevalid, minimumchainwork bitcoin, bitcoin core initial sync, assumevalid default block, bitcoin core skip script verification, bitcoin chainwork",
    "lede": "Syncing Bitcoin from scratch means checking every block and every signature since 2009. Bitcoin Core ships with an <code>assumevalid</code> block hash from a recent release: for blocks at or before that height it skips the script and signature checks, because the project has already validated that chain. A second default, <code>minimumchainwork</code>, sets a minimum cumulative proof of work a chain must have before the node will use it. Together they cut sync time and guard against low-work alternative chains without changing Bitcoin's rules.",
    "short": [
      {
        "b": "assumevalid skips old signature checks.",
        "t": "Blocks at or before the hardcoded assumevalid hash are assumed to have valid scripts, so the node does not re-run every signature check during initial sync."
      },
      {
        "b": "minimumchainwork rejects weak chains.",
        "t": "A node only considers a chain with at least the hardcoded amount of cumulative proof of work, blocking an attacker from feeding a short low-work fork."
      },
      {
        "b": "Neither changes consensus.",
        "t": "They are local defaults for sync and chain selection; a node can override them, and full validation happens from the assumevalid height onward."
      }
    ],
    "blocks": [
      {
        "h": "How assumevalid saves time",
        "p": [
          "Validating a signature on every input of every block from genesis is expensive. Bitcoin Core's default <code>assumevalid</code> is a block hash from a release that the developers have already checked. During initial block download, when the node reaches that block, it trusts that the transactions up to that point are valid and skips script verification for them. It still checks proof of work, block structure and the UTXO rules.",
          "If the node later sees a block that conflicts with the assumevalid block, it drops the assumed state and re-validates the competing chain from the fork point. You can disable the shortcut entirely with <code>-assumevalid=0</code> to verify every signature yourself, which is slower but gives you full local verification from genesis."
        ],
        "table": {
          "head": [
            "Default",
            "What it affects",
            "How to override",
            "Risk"
          ],
          "rows": [
            [
              "assumevalid",
              "Skips script checks for blocks before a hardcoded hash",
              "-assumevalid=0",
              "Trusts the Bitcoin Core release's assumed-valid block until a conflict forces re-validation"
            ],
            [
              "minimumchainwork",
              "Minimum cumulative work for a chain to be accepted",
              "-minimumchainwork=&lt;hex&gt;",
              "None for normal use; protects against low-work forks"
            ],
            [
              "assumeutxo",
              "Loads a UTXO snapshot and validates the chain in the background",
              "Snapshot matching a compiled-in hash",
              "Trusts snapshot hash while background validation runs"
            ]
          ]
        }
      },
      {
        "h": "How minimumchainwork protects the node",
        "p": [
          "The chain with the most cumulative proof of work is the valid one, but a node that has just started has no way to know how much work the real network has done. An attacker could offer a short chain with little work and try to get the node to follow it. Bitcoin Core's hardcoded <code>minimumchainwork</code> is a lower bound based on the release's knowledge; a chain below that bound is not considered active.",
          "The value is updated in each release and is not a consensus rule. It only tells the node not to accept an obviously weak chain while it syncs. Once the node has headers from the network, the most-work rule takes over and peers with less work are ignored."
        ],
        "code": {
          "lines": [
            "# Inspect chain state and work on your own node",
            "bitcoin-cli getblockchaininfo | jq '.chainwork, .blocks, .headers'",
            "",
            "# Run a full validation from genesis (slow, no assumevalid shortcut)",
            "bitcoind -assumevalid=0",
            "",
            "# Set an explicit minimum chainwork (default comes from chainparams)",
            "bitcoind -minimumchainwork=<hex value>"
          ]
        }
      },
      {
        "h": "assumevalid versus assumeutxo",
        "p": [
          "assumevalid works within a normal initial block download. The node still downloads and processes every block header and transaction, just without re-running script checks for the old ones. It is a speed optimization.",
          "assumeutxo is a newer approach that loads a snapshot of the UTXO set at a specific height, so the node can be usable before it has processed the whole chain, and validates the historical blocks in the background. They are complementary: a snapshot gets you a working node faster, and the background validation uses normal full validation."
        ],
        "note": "If you are running a node for maximum verification, use -assumevalid=0 and skip snapshot loading. For everyday wallet use, the defaults are safe and are what most node operators run."
      }
    ],
    "faq": [
      {
        "q": "Does assumevalid skip block verification?",
        "a": "It skips script and signature verification for blocks at or before the hardcoded hash during initial sync. The node still checks proof of work, block structure, and transactions after that height. If a competing chain forks before the assumevalid block, the node re-validates from the fork."
      },
      {
        "q": "Is assumevalid a consensus rule?",
        "a": "No. It is a Bitcoin Core default for faster sync. Other node implementations do not have to use it, and a user can turn it off with -assumevalid=0. Consensus rules are the same for every node."
      },
      {
        "q": "What does minimumchainwork do?",
        "a": "It sets the minimum cumulative proof of work a chain must have before your node considers it the active chain. It prevents an attacker from presenting a short low-work fork to a node that is still syncing. It is a local safety default, not a rule miners follow."
      },
      {
        "q": "Should I disable assumevalid?",
        "a": "Only if you want the node to verify every signature from genesis, which costs you much more sync time. For a wallet or RPC node, the default is widely used and safe. You can always re-sync with -assumevalid=0 later."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-assumeutxo-snapshot-initial-sync.html",
        "t": "Bitcoin Core assumeutxo snapshots",
        "d": "Loading a UTXO snapshot for a fast usable node."
      },
      {
        "h": "/qa/crypto-btc-getrawtransaction-txindex-required.html",
        "t": "Why getrawtransaction needs txindex",
        "d": "What the node indexes after syncing."
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Bitcoin Core wallet and rescan",
        "d": "Other Bitcoin Core sync and wallet loading issues."
      }
    ]
  },
  {
    "slug": "crypto-eth-base-fee-formula-block-adjustment",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "How is Ethereum's base fee calculated from one block to the next?",
    "shortQ": "Each Ethereum block has a target size of half its gas limit. If the parent block used exactly the target, the base fee stays the same; if it used more, the base fee rises in proportion to the excess, up to 12.5% per block; if less, it falls proportionally, up to 12.5%. Since Fusaka the default block gas limit is 60,000,000, so the target is 30,000,000 gas.",
    "title": "How Ethereum's EIP-1559 Base Fee Is Calculated Per Block | AutoCat",
    "desc": "Ethereum's base fee adjusts by up to 12.5% per block from the parent block's gas usage against a target of half the gas limit. The exact formula and worked examples.",
    "keywords": "ethereum base fee formula, eip-1559 base fee calculation, base fee increase 12.5 percent, block gas target 30 million, base fee per gas next block, ethereum gas limit 60m",
    "lede": "Ethereum's base fee is not set by an auction or by validators. It is computed deterministically from the previous block. Under EIP-1559 every block has a gas target of half its gas limit, and the base fee for the next block moves toward whatever level makes blocks average out at that target. The move is linear in how far the previous block was from the target, and it is capped at 12.5% up or down in one block.",
    "short": [
      {
        "b": "Target is half the gas limit.",
        "t": "With the default 60,000,000 gas block limit since Fusaka, the target is 30,000,000 gas; usage at the target leaves the base fee unchanged."
      },
      {
        "b": "The change is proportional to the gap.",
        "t": "The base fee moves by the fraction (gas used minus target) divided by target, then divided by 8, so a full block raises it 12.5%."
      },
      {
        "b": "The base fee is burned.",
        "t": "The base fee per gas is removed from supply; the validator also receives the priority fee the sender sets as a tip."
      }
    ],
    "blocks": [
      {
        "h": "The EIP-1559 formula",
        "p": [
          "Let the parent block's base fee be <code>B</code>, its gas limit be <code>L</code> and its gas used be <code>U</code>. The target is <code>T = L / 2</code>. If <code>U = T</code>, the next base fee equals <code>B</code>. If <code>U &gt; T</code>, the increase is <code>B * (U - T) / T / 8</code>, with a minimum increase of 1 wei. If <code>U &lt; T</code>, the decrease is <code>B * (T - U) / T / 8</code>, and the result cannot fall below the protocol floor of 7 wei.",
          "Because <code>U</code> cannot exceed <code>L = 2T</code>, the maximum increase is <code>B * T / T / 8 = B / 8 = 12.5%</code>, reached when the parent block is completely full. An empty block gives the maximum decrease of 12.5%. A block limit can change slowly: validators can move it by about 1/1024 per block, and the protocol's transaction gas cap (16,777,216 gas per transaction since Fusaka) does not change the target formula."
        ],
        "table": {
          "head": [
            "Parent gas used (limit 60M, target 30M)",
            "Change to next base fee",
            "Example base fee 20 gwei becomes"
          ],
          "rows": [
            [
              "60,000,000 (full)",
              "+12.5%",
              "22.5 gwei"
            ],
            [
              "45,000,000 (75% full)",
              "+6.25%",
              "21.25 gwei"
            ],
            [
              "30,000,000 (at target)",
              "0%",
              "20 gwei"
            ],
            [
              "15,000,000 (25% full)",
              "about -6.25%",
              "18.75 gwei"
            ],
            [
              "0 (empty)",
              "-12.5%",
              "17.5 gwei"
            ]
          ]
        }
      },
      {
        "h": "A worked calculation",
        "p": [
          "Suppose the parent block has a gas limit of 60,000,000, used 45,000,000 gas and had a base fee of 20 gwei. The target is 30,000,000, the excess is 15,000,000, and the ratio is 15,000,000 / 30,000,000 = 0.5. Dividing by 8 gives 0.0625, so the base fee rises by 6.25% to 21.25 gwei.",
          "The next block then uses that new value as its starting point. A run of full blocks compounds the increase at 12.5% per block, which is why congestion spikes grow quickly: after five full blocks the base fee is about 1.8 times its starting value. An empty block reduces it by 12.5% with the same compounding in reverse."
        ],
        "code": {
          "lines": [
            "# EIP-1559 next base fee (integer arithmetic in wei)",
            "parent_gas_limit = 60_000_000",
            "target = parent_gas_limit // 2            # 30_000_000",
            "parent_base_fee = 20_000_000_000        # 20 gwei in wei",
            "parent_gas_used = 45_000_000",
            "",
            "if parent_gas_used == target:",
            "    next_base_fee = parent_base_fee",
            "elif parent_gas_used > target:",
            "    delta = parent_gas_used - target",
            "    inc = max(parent_base_fee * delta // target // 8, 1)",
            "    next_base_fee = parent_base_fee + inc",
            "else:",
            "    delta = target - parent_gas_used",
            "    dec = parent_base_fee * delta // target // 8",
            "    next_base_fee = max(parent_base_fee - dec, 7)  # floor 7 wei",
            "# 45M used -> 21.25 gwei"
          ]
        }
      },
      {
        "h": "Why it is deterministic and what it does not include",
        "p": [
          "Because the formula uses only the parent block's fields, every client computes the same base fee for the next block and checks it in the block header. There is no bidding mechanism inside the protocol beyond the priority fee. A transaction's <code>maxFeePerGas</code> must be at least the block's base fee or the transaction is invalid for that block.",
          "The base fee does not include the blob fee used by EIP-4844 blob transactions. Blobs have their own separate gas market and base fee, calculated with a different exponential formula and paid on top of the execution gas fee. The base fee is burned; the priority fee goes to the validator."
        ],
        "note": "You can always read the current base fee and the next block's expected value from a node: eth_getBlockByNumber('latest') returns baseFeePerGas for the block, and the next block's value follows from the formula above."
      }
    ],
    "faq": [
      {
        "q": "Why did the gas price change when I did nothing?",
        "a": "The base fee is recalculated every block from the parent block's gas usage. If recent blocks used more than half of their gas limit, the base fee rose; if they used less, it fell. Your wallet's gas estimate reacts to that moving base fee."
      },
      {
        "q": "What is the maximum the base fee can rise in one block?",
        "a": "12.5% per block, reached when the parent block was completely full. Over several full blocks the increases compound, so fees can climb steeply during a congestion spike and fall equally quickly when blocks empty out."
      },
      {
        "q": "Why is the Ethereum block gas limit 60 million now?",
        "a": "The Fusaka upgrade in December 2025 set the default block gas limit to 60,000,000 through EIP-7935 and capped a single transaction at 16,777,216 gas through EIP-7825. Validators can still adjust the limit gradually by about 1/1024 per block. The base fee target is always half the current limit."
      },
      {
        "q": "Where does the base fee go?",
        "a": "It is burned: the protocol removes baseFeePerGas times gasUsed from the ETH supply. Only the priority fee (tip) above the base fee goes to the validator that produces the block."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Max fee below base fee error",
        "d": "What happens when your max fee is under the current base fee."
      },
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "maxFeePerGas vs maxPriorityFeePerGas",
        "d": "How the fee fields cap what you actually pay."
      },
      {
        "h": "/qa/crypto-eth-base-fee-floor-7-wei-zero.html",
        "t": "Why the base fee never reaches zero",
        "d": "The 7 wei protocol floor on an empty chain."
      }
    ]
  },
  {
    "slug": "crypto-eth-max-fee-vs-max-priority-fee-effective-price",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does my wallet show a max fee much higher than the gas price I pay?",
    "shortQ": "An EIP-1559 transaction sets two ceilings: maxFeePerGas, the most you will pay per gas, and maxPriorityFeePerGas, the tip to the validator. The price you actually pay is min(maxFeePerGas, baseFee + maxPriorityFeePerGas). Wallets set maxFeePerGas above the current base fee — often about twice it — so the transaction still confirms if the base fee rises a few blocks before it is included.",
    "title": "Ethereum maxFeePerGas vs maxPriorityFeePerGas Explained | AutoCat",
    "desc": "EIP-1559 transactions carry a max fee and a priority fee. The effective gas price is the base fee plus the tip, capped by the max fee, so the displayed maximum is rarely what you pay.",
    "keywords": "maxFeePerGas vs maxPriorityFeePerGas, eip-1559 effective gas price, ethereum max fee explained, base fee plus priority fee, metamask max fee, gas fee refund ethereum",
    "lede": "Since EIP-1559, an Ethereum transaction does not set one gas price. It sets a ceiling on the total price per gas, <code>maxFeePerGas</code>, and a tip to the validator, <code>maxPriorityFeePerGas</code>. The block's base fee is added to your tip to get the effective price, but never more than the ceiling. The gap between the ceiling and what you actually pay is refunded, which is why your wallet can show a large maximum while the final fee is much smaller.",
    "short": [
      {
        "b": "Effective price is base fee plus tip.",
        "t": "You pay the block's base fee plus your priority fee per gas, up to your maxFeePerGas ceiling."
      },
      {
        "b": "The max fee is a safety cap.",
        "t": "If the base fee rises before your transaction is included, the cap lets it stay valid; if the base fee falls, you pay less."
      },
      {
        "b": "Unused allowance is refunded.",
        "t": "The node checks the refundable upfront balance, but the fee actually charged is gasUsed times the effective price."
      }
    ],
    "blocks": [
      {
        "h": "How the three numbers combine",
        "p": [
          "For a type 2 (EIP-1559) transaction, the protocol reads the block's base fee and computes <code>effectiveGasPrice = min(maxFeePerGas, baseFee + maxPriorityFeePerGas)</code>. The sender pays <code>gasUsed * effectiveGasPrice</code>. The validator receives <code>gasUsed * (effectiveGasPrice - baseFee)</code> as the tip and the base fee part is burned.",
          "If <code>baseFee + maxPriorityFeePerGas</code> is below <code>maxFeePerGas</code>, the effective price is the sum and your full tip is paid. If the base fee rises so much that the sum would exceed <code>maxFeePerGas</code>, the effective price is capped at <code>maxFeePerGas</code> and the tip shrinks. If the base fee rises above <code>maxFeePerGas</code>, the transaction is no longer valid for that block and waits."
        ],
        "table": {
          "head": [
            "baseFee",
            "maxPriorityFee",
            "maxFeePerGas",
            "Effective price",
            "Your tip per gas"
          ],
          "rows": [
            [
              "20 gwei",
              "2 gwei",
              "50 gwei",
              "22 gwei",
              "2 gwei"
            ],
            [
              "40 gwei",
              "2 gwei",
              "50 gwei",
              "42 gwei",
              "2 gwei"
            ],
            [
              "49 gwei",
              "2 gwei",
              "50 gwei",
              "50 gwei (capped)",
              "1 gwei"
            ],
            [
              "51 gwei",
              "2 gwei",
              "50 gwei",
              "transaction not includable",
              "wait or replace"
            ]
          ]
        }
      },
      {
        "h": "Why wallets set maxFeePerGas high",
        "p": [
          "A transaction can sit in the mempool for several blocks. The base fee can rise up to 12.5% per block while it waits, and a wallet does not want the transaction to become invalid after one congested block. A common wallet rule is <code>maxFeePerGas = 2 * baseFee + priorityFee</code>, which gives room for several full blocks of increases.",
          "The higher cap does not cost you more when the base fee stays flat. If the base fee is 20 gwei and your tip is 2 gwei, you pay about 22 gwei even though the max fee line shows 50 gwei. The difference is only charged if the base fee actually climbs toward it. You can lower the max fee manually, but you risk the transaction becoming unconfirmable in a fee spike."
        ],
        "code": {
          "lines": [
            "# Get the current base fee and simulate the effective price",
            "block = eth_getBlockByNumber('latest')",
            "base_fee = int(block.baseFeePerGas, 16)      # wei per gas",
            "max_fee = 2 * base_fee + 2_000_000_000       # 2 gwei tip",
            "priority = 2_000_000_000",
            "",
            "effective = min(max_fee, base_fee + priority)",
            "fee_wei = gas_used * effective",
            "fee_eth = fee_wei / 1e18",
            "",
            "# Example: 21,000 gas at base 20 gwei + 2 gwei tip =",
            "# 21000 * 22e9 = 462,000,000,000,000 wei = 0.000462 ETH"
          ]
        }
      },
      {
        "h": "Reading the receipt and the max fee line",
        "p": [
          "A transaction receipt includes <code>effectiveGasPrice</code>, which is what you actually paid per gas. Multiply it by <code>gasUsed</code> and you have the real fee. The max fee and default gas limit shown before sending are limits, not charges. If your wallet shows a total that equals gasLimit times maxFeePerGas, that is the upfront balance check, not the fee you will be billed.",
          "Legacy transactions (type 0) set one <code>gasPrice</code> and have no split. They still pay the block base fee and the remainder goes to the validator, but their price is fixed and cannot exceed their gas price. Type 2 transactions are the default on Ethereum and most L2s."
        ],
        "note": "If your transaction is stuck because the base fee rose above your maxFeePerGas, replace it with the same nonce and a higher maxFeePerGas rather than waiting for the base fee to fall."
      }
    ],
    "faq": [
      {
        "q": "Is my max fee what I actually pay?",
        "a": "No. You pay the block's base fee plus your priority fee, capped by maxFeePerGas. When the base fee is lower than your cap, the difference stays in your wallet. The max fee is a ceiling that keeps the transaction valid if fees rise while it waits."
      },
      {
        "q": "Why does MetaMask show a max fee of twice the base fee?",
        "a": "The wallet adds a buffer because the base fee can rise up to 12.5% per block while your transaction waits. A higher cap keeps the transaction includable for several blocks without costing more unless the base fee actually rises."
      },
      {
        "q": "What happens if the base fee drops after I send?",
        "a": "You pay less. The effective price is baseFee plus tip, with the base fee at the block where you were included. If the base fee falls from 20 gwei to 15 gwei, your effective price falls by 5 gwei per gas as long as your max fee does not bind."
      },
      {
        "q": "Should I lower my max fee to save money?",
        "a": "Lowering the max fee does not change what you pay if the base fee stays stable; it only cuts the buffer. If you set it too close to the current base fee and the network gets busier, the transaction can become temporarily invalid. Raise the priority fee instead if you want faster inclusion."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-base-fee-formula-block-adjustment.html",
        "t": "How the base fee is calculated",
        "d": "Why the base fee moves up to 12.5% per block."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Max fee below base fee error",
        "d": "What happens when your cap is below the current base fee."
      },
      {
        "h": "/qa/crypto-eth-upfront-balance-check-pending-lock.html",
        "t": "Why a pending tx locks more ETH",
        "d": "The upfront check and the final charge are different numbers."
      }
    ]
  },
  {
    "slug": "crypto-eth-upfront-balance-check-pending-lock",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does a pending Ethereum transaction lock more ETH than its final fee?",
    "shortQ": "Before running a transaction, the node checks that the sender's balance covers the value plus gasLimit multiplied by maxFeePerGas, the worst-case cost. While the transaction is pending, wallet interfaces often show that reserved amount as unavailable. After inclusion you are charged only gasUsed times the effective gas price, and the unused gas allowance is released.",
    "title": "Why a Pending Ethereum Tx Locks More ETH Than Its Fee | AutoCat",
    "desc": "Ethereum checks balance against gasLimit times maxFeePerGas upfront. The real charge is gasUsed times the effective price, so a pending transaction looks like it locks too much ETH.",
    "keywords": "ethereum pending transaction balance locked, gas limit max fee upfront balance, ethereum insufficient funds gas, unused gas refund, metamask pending balance, gasLimit times maxFeePerGas",
    "lede": "You send a transaction, and your wallet's spendable balance drops by far more than the fee you expected. That is because Ethereum must ensure you can pay for the worst case before it lets a transaction into a block. The node checks that your balance covers the amount you are sending plus the gas limit multiplied by the maximum fee per gas. While the transaction is pending, wallets reserve that worst-case amount, even though the final charge is usually much smaller.",
    "short": [
      {
        "b": "The upfront check uses the ceilings.",
        "t": "A node requires balance >= value + gasLimit x maxFeePerGas before it will execute or relay the transaction."
      },
      {
        "b": "The final charge uses actual gas.",
        "t": "You pay gasUsed times the effective gas price; unused gas and any fee below the max are not charged."
      },
      {
        "b": "The reservation clears after inclusion.",
        "t": "Once the transaction is mined or dropped, the difference between the reserved amount and the real fee becomes available again."
      }
    ],
    "blocks": [
      {
        "h": "The two numbers a wallet can show",
        "p": [
          "The upfront check is <code>value + gasLimit * maxFeePerGas</code>. For a 21,000 gas ETH transfer at a max fee of 50 gwei, the node reserves 21,000 × 50 gwei = 0.00105 ETH on top of the value sent. A contract call with a 200,000 gas limit at the same max fee reserves 0.01 ETH. That temporary lock can make a wallet look like it has less spendable ETH than you expect.",
          "The actual fee is <code>gasUsed * effectiveGasPrice</code>. If the transfer uses exactly 21,000 gas and the effective price is 22 gwei, the fee is 21,000 × 22 gwei = 0.000462 ETH. The unused portion of the upfront check is not taken. A contract call may set a limit of 200,000 gas but use only 120,000, so only 120,000 gas is billed."
        ],
        "table": {
          "head": [
            "Example transaction",
            "gasLimit",
            "gasUsed",
            "maxFeePerGas",
            "Upfront reserve",
            "Actual fee"
          ],
          "rows": [
            [
              "ETH transfer at 22 gwei effective",
              "21,000",
              "21,000",
              "50 gwei",
              "0.00105 ETH",
              "0.000462 ETH"
            ],
            [
              "ERC-20 transfer",
              "100,000",
              "48,000",
              "50 gwei",
              "0.005 ETH",
              "about 0.0011 ETH"
            ],
            [
              "Swap",
              "250,000",
              "180,000",
              "60 gwei",
              "0.015 ETH",
              "about 0.0066 ETH"
            ],
            [
              "Simple call that reverts",
              "100,000",
              "30,000",
              "50 gwei",
              "0.005 ETH",
              "about 0.00066 ETH"
            ]
          ]
        }
      },
      {
        "h": "Why the check is so strict",
        "p": [
          "A block producer cannot know exactly how much gas a transaction will consume before executing it. If the sender only had enough to pay the actual usage, they could not be sure of collecting the fee. By requiring the sender's balance to cover the declared gas limit at the maximum fee, the protocol guarantees payment even if the transaction uses all its gas or the base fee rises to the cap.",
          "This is also why you can get <code>insufficient funds for gas * price + value</code> even when your intended fee looks affordable. The wallet has to check against the worst case at the gas limit it proposes. Lowering the gas limit to a realistic estimate, or lowering maxFeePerGas within a safe buffer, reduces the reserve required."
        ],
        "code": {
          "lines": [
            "# Upfront check vs actual charge",
            "gas_limit = 100000",
            "max_fee_per_gas = 50 * 10**9       # 50 gwei in wei",
            "effective_gas_price = 22 * 10**9   # base 20 + tip 2 gwei",
            "gas_used = 48000",
            "value = 0",
            "",
            "upfront_required = value + gas_limit * max_fee_per_gas",
            "actual_fee = gas_used * effective_gas_price",
            "",
            "# upfront_required = 0.005 ETH",
            "# actual_fee       = 0.001056 ETH",
            "# The 0.003944 ETH difference is released after inclusion."
          ]
        }
      },
      {
        "h": "What this looks like in wallets and explorers",
        "p": [
          "Wallets handle the reservation differently. Some subtract the upfront cost from the displayed available balance while the transaction is pending and restore the difference once it confirms. Others show a pending outgoing line equal to the max cost. If you send a second transaction while the first is pending, the wallet will usually refuse because the reserved amount leaves too little to cover the new gas.",
          "If you cancel or speed up a pending transaction, you replace it with the same nonce. The original and replacement compete, and only the one that is mined is charged. The upfront reserve for the old transaction is released when it is replaced or dropped. A stayed-pending transaction does not lose the reserved ETH; it simply is not usable for other transactions until the nonce resolves."
        ],
        "note": "If a wallet refuses a transaction with an insufficient-funds message, compare the value you are sending with the reserve at the full gas limit, not with the expected fee."
      }
    ],
    "faq": [
      {
        "q": "Do I lose the reserved ETH?",
        "a": "No. The reserve is a check, not a charge. After the transaction is included, you are charged only the gas actually used at the effective price, and the rest stays in your balance."
      },
      {
        "q": "Why does MetaMask say I don't have enough ETH when I do?",
        "a": "It is checking balance against the maximum possible cost: value plus the gas limit multiplied by the max fee per gas. If your balance is between the expected fee and that worst case, the transaction is blocked until you lower the gas limit or max fee, or add ETH."
      },
      {
        "q": "What happens to the unused gas?",
        "a": "Unused gas is not billed. A transaction with a 200,000 gas limit that uses 120,000 gas charges only for 120,000. The limit only determines how much must be available upfront and the maximum the transaction may consume."
      },
      {
        "q": "Does a pending transaction lock my nonce too?",
        "a": "Yes. Each transaction has a nonce, and later transactions from the same account wait behind it. The nonce and the reserved balance are both tied up until the pending transaction confirms, is replaced, or is dropped."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "Max fee vs priority fee",
        "d": "How the ceiling and tip decide the effective price."
      },
      {
        "h": "/qa/crypto-eth-failed-reverted-transaction-still-pays-gas.html",
        "t": "Why a reverted transaction still costs gas",
        "d": "The fee charged when execution fails partway."
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "Insufficient funds for gas * price + value",
        "d": "Fixing the MetaMask balance error."
      }
    ]
  },
  {
    "slug": "crypto-eth-intrinsic-gas-21000-erc20-transfer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does a plain ETH transfer cost 21,000 gas while an ERC-20 transfer costs more?",
    "shortQ": "Every Ethereum transaction pays an intrinsic cost before any code runs: 21,000 gas for a basic transaction plus calldata costs, access list entries or authorization costs. A plain ETH transfer does nothing else, so it uses exactly 21,000. An ERC-20 transfer calls a contract that reads and writes storage, emits logs and moves tokens, so its execution adds roughly 30,000 to 50,000 gas on top.",
    "title": "Ethereum Intrinsic Gas: 21,000 and Why ERC-20 Costs More | AutoCat",
    "desc": "21,000 gas is Ethereum's base transaction cost. Calldata, storage reads and writes in an ERC-20 transfer add to it, which is why token transfers cost more than sending ETH.",
    "keywords": "ethereum 21000 gas, intrinsic gas ethereum, why erc20 costs more gas, erc20 transfer gas cost, ethereum base transaction cost, gas cost of eth transfer, calldata gas",
    "lede": "A simple Ethereum transaction that sends ETH to an address costs 21,000 gas, no matter the amount. That number is not the cost of moving value; it is the protocol's minimum charge for validating and including a transaction at all. An ERC-20 transfer is also a transaction, so it starts with the same 21,000, then pays for every storage slot read, every slot changed, every log emitted and every byte of calldata inside the token contract.",
    "short": [
      {
        "b": "21,000 is the base transaction fee.",
        "t": "Every transaction starts with an intrinsic charge of 21,000 gas; for a plain ETH transfer that is the entire execution."
      },
      {
        "b": "Calldata adds to the intrinsic cost.",
        "t": "Each zero byte of calldata costs 4 gas and each non-zero byte costs 16 gas before the transaction even begins."
      },
      {
        "b": "ERC-20 transfers do storage work.",
        "t": "A call to a token contract reads balances and allowances, writes new balances and emits a Transfer log, adding tens of thousands of gas."
      }
    ],
    "blocks": [
      {
        "h": "What the 21,000 covers",
        "p": [
          "Ethereum's intrinsic gas is the cost of accepting and processing a transaction before contract code executes. The base is 21,000 gas. Any transaction that creates a contract adds a creation cost (historically 32,000 more, for 53,000 total). Calldata adds 4 gas per zero byte and 16 gas per non-zero byte. An EIP-2930 access list adds 2,400 gas per address and 1,900 gas per storage key; an EIP-7702 authorization adds 25,000 gas per tuple.",
          "A plain ETH transfer has an empty data field and no contract execution, so the intrinsic cost is the whole fee: 21,000 gas times the gas price. The amount of ETH moved does not affect gas. Sending 0.001 ETH or 100 ETH costs the same 21,000 gas."
        ],
        "table": {
          "head": [
            "Component",
            "Gas",
            "When it applies"
          ],
          "rows": [
            [
              "Base transaction",
              "21,000",
              "Every transaction"
            ],
            [
              "Contract creation",
              "+32,000",
              "Transaction that deploys a contract"
            ],
            [
              "Calldata, zero byte",
              "4 per byte",
              "Every data byte equal to 0x00"
            ],
            [
              "Calldata, non-zero byte",
              "16 per byte",
              "Every other data byte"
            ],
            [
              "Access list address / key",
              "2,400 / 1,900",
              "EIP-2930 transactions that list access"
            ],
            [
              "EIP-7702 authorization",
              "25,000 per tuple",
              "Type 4 set-code transactions"
            ],
            [
              "Initcode word (EIP-3860)",
              "2 per 32 bytes",
              "Contract creation transactions"
            ]
          ]
        }
      },
      {
        "h": "Where an ERC-20 transfer's extra gas goes",
        "p": [
          "Calling <code>transfer(address,uint256)</code> runs the token contract. The contract loads the sender's balance and the recipient's balance and the decimals or total supply as needed, then updates two balance slots and emits a Transfer event. Reading a cold storage slot costs 2,100 gas and a warm read 100; writing a zero slot to a non-zero value costs 20,000, while changing an existing non-zero value costs 5,000. Logs cost 375 gas plus 375 per topic and 8 gas per data byte.",
          "All of that is in addition to the 21,000 intrinsic cost and the 16 gas per non-zero calldata byte. Whether the recipient's balance slot is empty (a first-time holder) matters: creating a new non-zero storage slot costs the most. That is why a first transfer to a fresh address can cost more than a later transfer to the same address."
        ],
        "code": {
          "lines": [
            "# Rough breakdown of a typical ERC-20 transfer (numbers vary by token)",
            "intrinsic       = 21,000",
            "calldata        ~  16 * 68 bytes  ≈ 1,000+",
            "transfer() call  ~ 2,100 cold function selector / context",
            "balance reads    ~ 2 x 2,100 (cold slots)",
            "balance writes   ~ 2 x 5,000 (non-zero to non-zero),",
            "                   20,000 if the recipient slot is new",
            "Transfer log     ~ 1,700-2,000",
            "--------------------------------------------",
            "total            ≈ 45,000 - 65,000 gas for a typical transfer"
          ]
        }
      },
      {
        "h": "Why a swap costs far more again",
        "p": [
          "A DEX swap touches several contracts and many storage slots. The router parses the path, pulls your token in through a transfer, checks allowances, consults pool reserves or ticks, updates pool state, mints or burns liquidity positions and emits multiple events. Every pool read and write is billed at the same rates, and a cold slot touched for the first time in the transaction pays the cold access cost. That is why a simple token swap can use 150,000 gas or more compared with 21,000 for an ETH send.",
          "Gas optimizations in contracts aim at these costs: packing variables into one storage slot so one write covers several values, avoiding unnecessary writes to zero, and reading storage into memory so repeated reads stay warm. For users, the practical takeaway is that gas estimates depend on what a transaction actually does, not just on the amount being moved."
        ],
        "note": "An ERC-20 transfer to a brand-new address often costs more than to an existing holder because writing a new non-zero balance slot costs 20,000 gas versus 5,000 for changing an existing one."
      }
    ],
    "faq": [
      {
        "q": "Why is a plain ETH transfer always 21,000 gas?",
        "a": "Because it only pays the intrinsic transaction cost and executes no contract code. 21,000 is Ethereum's base charge for including any transaction. The value sent does not change it."
      },
      {
        "q": "Why does my ERC-20 transfer show a gas estimate like 65,000?",
        "a": "The token contract reads and writes storage slots and emits a log. The cold storage reads and the balance writes add tens of thousands of gas to the 21,000 base. The exact figure depends on the token's code and whether the recipient's balance slot already exists."
      },
      {
        "q": "Does the amount of tokens I send affect gas?",
        "a": "Not the amount itself, but whether the recipient has held the token before can matter. Writing a new non-zero balance slot costs 20,000 gas while changing an existing balance costs 5,000. Some tokens also move extra storage such as rewards or fees."
      },
      {
        "q": "What is calldata gas?",
        "a": "Every byte of transaction data costs 4 gas if it is zero and 16 gas if it is non-zero. A token transfer carries the 4-byte function selector plus the recipient address and amount, so calldata adds about 1,000 gas before the contract even runs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-upfront-balance-check-pending-lock.html",
        "t": "Why a pending tx locks more ETH",
        "d": "The upfront gas check versus the gas actually used."
      },
      {
        "h": "/qa/crypto-eth-erc20-approve-swap-gas-difference.html",
        "t": "ERC-20 approve vs swap gas costs",
        "d": "Why a swap costs far more than an approval."
      },
      {
        "h": "/qa/crypto-eth-wei-gwei-gas-fee-conversion.html",
        "t": "Convert gwei to the fee in ETH",
        "d": "Turn gas used and gas price into an actual ETH amount."
      }
    ]
  },
  {
    "slug": "crypto-eth-blob-gas-price-excess-blob-gas-formula",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Blobs",
    "question": "How is the EIP-4844 blob gas price calculated, and why does it step up exponentially?",
    "shortQ": "Blob transactions pay a separate blob gas price, computed from the block's excess_blob_gas. Each block adds the blob gas used above the target to the excess; the price is one wei times e raised to excess_blob_gas divided by an update fraction. Because the exponent grows with every over-target block, the blob base fee rises in accelerating steps, and it falls back toward one wei when usage is below target.",
    "title": "Ethereum Blob Gas Price: excess_blob_gas Formula Explained | AutoCat",
    "desc": "EIP-4844 blob gas has its own market: blob_base_fee = 1 wei x e^(excess_blob_gas / update_fraction). Why it is exponential and how BPO forks change the fraction.",
    "keywords": "ethereum blob gas price, eip-4844 blob base fee, excess_blob_gas, blob fee formula, blob base fee update fraction, maxFeePerBlobGas, blob fee exponential",
    "lede": "Regular Ethereum gas and blob gas are two separate markets. A blob transaction pays the normal execution gas for its call and a separate blob fee for the data it carries. That blob fee is not set by a linear adjustment like the EIP-1559 base fee. It comes from an exponential function of <code>excess_blob_gas</code>, a counter that each block increases when blobs exceed the target and decreases when they are below it. The result is a price that stays near one wei when blobs are cheap and climbs steeply when the network is over target.",
    "short": [
      {
        "b": "Blob gas is counted in 131,072-gas blobs.",
        "t": "Every blob uses 131,072 blob gas units, and a block's target is a fixed number of blobs times that amount."
      },
      {
        "b": "Excess accumulates above the target.",
        "t": "If a block uses more blob gas than the target, the excess carries into the next block; below target, the excess shrinks toward zero."
      },
      {
        "b": "The price is exponential in the excess.",
        "t": "blob_base_fee equals one wei times e to the power excess_blob_gas divided by the update fraction, so a rising excess accelerates the price."
      }
    ],
    "blocks": [
      {
        "h": "The blob fee formula",
        "p": [
          "The protocol defines <code>GAS_PER_BLOB = 131,072</code> and <code>MIN_BASE_FEE_PER_BLOB_GAS = 1 wei</code>. For each block it computes <code>excess_blob_gas = max(0, parent_excess + parent_blob_gas_used - target_blob_gas)</code>, where the target is the blob target count multiplied by 131,072. The blob base fee is then approximately <code>1 wei * e^(excess_blob_gas / BLOB_BASE_FEE_UPDATE_FRACTION)</code>, computed in integer arithmetic with a Taylor series.",
          "A sender sets <code>maxFeePerBlobGas</code> as a ceiling. If the block's blob base fee is at or below that ceiling, the transaction is valid and pays the actual blob base fee; the difference between the ceiling and the actual price is not charged. If the base fee exceeds the ceiling, the transaction waits until the price falls or you replace it with a higher ceiling."
        ],
        "table": {
          "head": [
            "Fork / BPO",
            "Blob target",
            "Blob max",
            "Base fee update fraction"
          ],
          "rows": [
            [
              "Cancun (Dencun, Mar 2024)",
              "3",
              "6",
              "3,338,477"
            ],
            [
              "Pectra / Prague (May 2025)",
              "6",
              "9",
              "5,007,716"
            ],
            [
              "Fusaka / Osaka with PeerDAS (Dec 3 2025)",
              "6",
              "9",
              "5,007,716"
            ],
            [
              "BPO1 (Dec 9 2025)",
              "10",
              "15",
              "8,346,193"
            ],
            [
              "BPO2 (Jan 7 2026)",
              "14",
              "21",
              "11,684,671"
            ]
          ]
        }
      },
      {
        "h": "Why it moves in exponential steps",
        "p": [
          "A single blob is about 128 KiB of data. When blocks use more blobs than the target, the excess grows by one blob's gas for every extra blob, and the price multiplies by roughly <code>e^(131,072 / update_fraction)</code> per extra blob in that block. With the BPO2 fraction 11,684,671, one blob of excess in a block multiplies the fee by about 1.011, and repeated over-target blocks compound. That is what makes the blob market self-correcting but abrupt: long runs of full blob blocks can push the price from 1 wei to tens of wei and far higher.",
          "When usage drops below target, the excess decreases. The price decays exponentially back toward the one-wei floor, but only after as many under-target blocks as over-target blocks built it up. This is similar in spirit to EIP-1559, but the price level is not bounded by a percentage-per-block cap the way the base fee is; the exponential shape is the damping mechanism."
        ],
        "code": {
          "lines": [
            "# EIP-4844 blob fee in outline",
            "GAS_PER_BLOB = 131_072",
            "MIN_BASE_FEE_PER_BLOB_GAS = 1          # wei",
            "target_blobs = 14                      # after BPO2 (Jan 2026)",
            "max_blobs    = 21",
            "update_fraction = 11_684_671           # BPO2",
            "",
            "target_blob_gas = target_blobs * GAS_PER_BLOB",
            "blob_gas_used   = blobs_in_block * GAS_PER_BLOB",
            "",
            "excess = max(0, parent_excess + parent_blob_gas_used - target_blob_gas)",
            "blob_base_fee_wei = MIN_BASE_FEE_PER_BLOB_GAS * exp(excess / update_fraction)",
            "",
            "blob_fee_wei = blob_base_fee_wei * GAS_PER_BLOB   # cost of one blob",
            "# paid = min(maxFeePerBlobGas, blob_base_fee_wei) * GAS_PER_BLOB"
          ]
        }
      },
      {
        "h": "EIP-7918 and the reserve price",
        "p": [
          "Fusaka added EIP-7918, which bounds the blob base fee below by a portion of execution cost. Without it, when execution gas was very expensive relative to blob gas, the blob fee auction could spiral down to 1 wei and stop acting as a price signal. The reserve price keeps the blob fee meaningful next to the execution fee a block pays for the blob's verification.",
          "For a user or an L2 operator, the practical effect is the same: check the current blob base fee with the RPC method <code>eth_blobBaseFee</code> or read the latest block's <code>blobGasUsed</code> and <code>excessBlobGas</code>, and set <code>maxFeePerBlobGas</code> with headroom if the transaction is not urgent. Ordinary ETH transfers and contract calls do not pay blob fees; only type 3 blob transactions do."
        ],
        "note": "The blob base fee is burned like the execution base fee. A type 3 transaction's receipt shows blobGasUsed and blobGasPrice separately from the execution gas fields."
      }
    ],
    "faq": [
      {
        "q": "Do normal Ethereum transactions pay blob gas?",
        "a": "No. Blob gas is paid only by type 3 blob transactions, which are mostly used by L2 rollups to post data. A normal ETH transfer or ERC-20 swap pays execution gas only."
      },
      {
        "q": "Why is my L2 transaction failing with max fee per blob gas too low?",
        "a": "The L2's batch transaction tried to post blobs at a time when the blob base fee rose above the ceiling it set. The L2 has to retry or replace the blob transaction with a higher maxFeePerBlobGas. As an end user you do not set the blob fee directly; the rollup operator does."
      },
      {
        "q": "How much is one blob worth of gas?",
        "a": "Each blob uses 131,072 blob gas units. The cost of a blob is the current blob base fee per blob gas multiplied by 131,072 wei. At the minimum fee of 1 wei per blob gas, a blob costs about 0.000000000000131072 ETH."
      },
      {
        "q": "What changed with BPO2?",
        "a": "BPO2, activated on 7 January 2026, raised the blob target to 14 and the maximum to 21 per block and set the base fee update fraction to 11,684,671. It followed BPO1 (10/15) and the PeerDAS upgrade in Fusaka."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-blob-target-max-bpo-schedule.html",
        "t": "Blob target and max after BPO2",
        "d": "How many blobs each block can carry and the fork schedule."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Blob fee spike on L2 transactions",
        "d": "Why an L2 batch fails when the blob fee rises."
      },
      {
        "h": "/qa/crypto-eth-blob-base-fee-rpc-eth-blobbasefee.html",
        "t": "Reading blob base fee from the RPC",
        "d": "How to query the current blob price from a node."
      }
    ]
  },
  {
    "slug": "crypto-eth-blob-target-max-bpo-schedule",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Blobs",
    "question": "How many blobs per block does Ethereum allow now, and what changed with BPO forks?",
    "shortQ": "After BPO2 on 7 January 2026, Ethereum targets 14 blobs per block and allows a maximum of 21. Dencun started at 3 and 6, Pectra raised it to 6 and 9, and the Blob Parameter Only forks after Fusaka moved it to 10 and 15 (BPO1) and then 14 and 21 (BPO2), raising the base fee update fraction alongside.",
    "title": "Ethereum Blob Target and Max After BPO2: 14 and 21 | AutoCat",
    "desc": "Ethereum's blob capacity grew from 3/6 at Dencun to 6/9 at Pectra and 10/15 and 14/21 through the BPO1 and BPO2 blob-parameter-only forks.",
    "keywords": "ethereum blob target max, bpo1 bpo2 blob parameters, eip-7691 blob target 6, eip-7892 blob parameter only, fusaka peerDAS blobs, 14 blobs 21 blobs 2026",
    "lede": "Ethereum's blob capacity is counted in blobs per block. Each blob carries 128 KiB of rollup data, and the protocol sets a target number of blobs per block and a maximum. Dencun began at a 3-blob target and 6-blob maximum; Pectra doubled it; and the Fusaka upgrade introduced Blob Parameter Only forks that can change just the blob numbers between named hard forks. As of the BPO2 activation in January 2026, the mainnet schedule is 14 target and 21 maximum.",
    "short": [
      {
        "b": "The target is the fee-neutral level.",
        "t": "Blocks averaging the target number of blobs keep the blob base fee stable; more blobs raise it and fewer lower it."
      },
      {
        "b": "The maximum is the hard cap.",
        "t": "A block cannot carry more than the maximum blob count under consensus, regardless of how much it is willing to pay."
      },
      {
        "b": "BPO forks scale capacity separately.",
        "t": "Blob Parameter Only forks change the target, maximum and update fraction without bundling other protocol changes."
      }
    ],
    "blocks": [
      {
        "h": "The blob schedule from Dencun to BPO2",
        "p": [
          "Dencun, the March 2024 upgrade that introduced EIP-4844, set a target of 3 blobs and a maximum of 6 per block. Pectra in May 2025 implemented EIP-7691 and raised the numbers to a target of 6 and a maximum of 9. Fusaka, activated on 3 December 2025, added PeerDAS (EIP-7594) and, with it, a way to raise blob capacity through small config-only BPO forks rather than another full hard fork.",
          "The first BPO fork, BPO1, ran on 9 December 2025 and raised the target and maximum to 10 and 15 with a base fee update fraction of 8,346,193. BPO2, on 7 January 2026, raised them again to 14 and 21 and set the update fraction to 11,684,671. The schedule is kept in the clients' chain configuration as a list of fork times and blob parameters, so further BPO forks can adjust it the same way."
        ],
        "table": {
          "head": [
            "Upgrade",
            "Activation (mainnet)",
            "Blob target",
            "Blob max",
            "Fee update fraction"
          ],
          "rows": [
            [
              "Cancun (Dencun)",
              "March 2024",
              "3",
              "6",
              "3,338,477"
            ],
            [
              "Pectra (EIP-7691)",
              "May 2025",
              "6",
              "9",
              "5,007,716"
            ],
            [
              "Fusaka (EIP-7594 PeerDAS)",
              "3 Dec 2025",
              "6",
              "9",
              "5,007,716"
            ],
            [
              "BPO1",
              "9 Dec 2025",
              "10",
              "15",
              "8,346,193"
            ],
            [
              "BPO2",
              "7 Jan 2026",
              "14",
              "21",
              "11,684,671"
            ]
          ]
        }
      },
      {
        "h": "Why the target is lower than the maximum",
        "p": [
          "The blob fee moves based on how many blobs the previous block used relative to the target. If blocks use more than the target, excess blob gas accumulates and the price rises exponentially; below target, the price falls. The maximum exists so a single block can absorb a burst, but the protocol makes sustained use above the target progressively more expensive.",
          "The target and maximum are consensus values, not validator-chosen ones like the gas limit. A block that includes more blobs than the maximum is invalid. Any future change has to come through a client release and a scheduled fork or BPO activation, which is why the schedule is published in advance."
        ],
        "code": {
          "lines": [
            "# Reading blob usage from the latest block",
            "block = eth_getBlockByNumber('latest', true)",
            "blob_count      = len(block.blobGasUsed) / 131072   # or decode field",
            "blob_gas_used   = int(block.blobGasUsed, 16)",
            "excess_blob_gas = int(block.excessBlobGas, 16)",
            "base_fee        = eth_blobBaseFee()",
            "",
            "# blobs in this block = blobGasUsed / 131072",
            "# with BPO2: target 14, max 21"
          ]
        }
      },
      {
        "h": "What higher blob capacity means for users",
        "p": [
          "More blobs per block give rollups more data space on L1, which lowers the share of the blob market that each L2 has to bid for. In practice, L2 transaction fees fall when blob capacity grows and the blob fee stays near its floor. The trade-off is that each node's bandwidth and storage load grow, which is why PeerDAS was introduced first to let nodes sample blob data instead of downloading all of it.",
          "The blob count is separate from the execution gas limit. Even with 21 blobs allowed, a block can also include execution transactions up to its gas limit (60 million by default since Fusaka). Blob transactions themselves use a small amount of execution gas for the transaction call and much more blob gas for the data."
        ],
        "warn": "Blob parameters can change with future BPO forks. If you are building an L2 or a tool that hardcodes a target or maximum, read the current blob schedule from your node's chain configuration or an RPC rather than assuming the BPO2 values stay forever."
      }
    ],
    "faq": [
      {
        "q": "How many blobs per block does Ethereum allow right now?",
        "a": "After BPO2 on 7 January 2026 the mainnet schedule targets 14 blobs per block and allows a maximum of 21. Blocks can use fewer or up to the maximum; sustained use above the target raises the blob fee."
      },
      {
        "q": "What was EIP-7691?",
        "a": "It was the Pectra change that raised the blob target and maximum from 3/6 to 6/9 and set the base fee update fraction to 5,007,716. It increased L2 data capacity without a new blob fee mechanism."
      },
      {
        "q": "What is a BPO fork?",
        "a": "Blob Parameter Only fork. Introduced by EIP-7892, it is a lightweight scheduled change that adjusts only the blob target, maximum and fee update fraction. BPO1 ran on 9 December 2025 and BPO2 on 7 January 2026."
      },
      {
        "q": "Do more blobs make Ethereum transactions cheaper?",
        "a": "They mainly reduce L2 costs because rollups can post more data for less. L1 execution gas is governed by the execution fee market and the 60M block gas limit, not by the blob count, though the two markets interact through the block's overall resource limits."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-blob-gas-price-excess-blob-gas-formula.html",
        "t": "How the blob gas price is calculated",
        "d": "The excess_blob_gas exponential formula and update fraction."
      },
      {
        "h": "/qa/crypto-eth-peer-das-eip-7594-data-availability.html",
        "t": "PeerDAS and data availability",
        "d": "The sampling upgrade that made more blobs possible."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Blob fee spike on L2 transactions",
        "d": "How blob costs show up in an L2 transaction fee."
      }
    ]
  },
  {
    "slug": "crypto-eth-nonce-gap-queued-pending-transaction",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Nonce",
    "question": "Why is my Ethereum transaction stuck in 'queued' while a higher nonce confirms?",
    "shortQ": "Ethereum processes each account's transactions in strict nonce order. A transaction with nonce N+1 cannot be included until nonce N is mined, so if the nonce N transaction is missing or stuck, later ones wait in the queued pool even while other transactions with higher nonces from the same account cannot pass them. Fill the missing nonce with a 0 ETH self-transfer or replace the stuck transaction at nonce N.",
    "title": "Ethereum Nonce Gap: Why a Transaction Stays Queued | AutoCat",
    "desc": "Ethereum requires consecutive nonces per sender. A missing nonce leaves later transactions queued. How to see the gap with eth_getTransactionCount and how to fill it.",
    "keywords": "ethereum nonce gap, transaction stuck queued, ethereum queued pending transaction, nonce too high, fill nonce gap, eth_getTransactionCount pending, metamask queued transaction",
    "lede": "Every Ethereum account has a nonce, a counter that increases by one with each transaction it sends. The protocol only includes a transaction if its nonce is exactly the next expected value, so transactions from one account are processed in order. When a transaction with nonce N is not in the mempool — it failed to broadcast, was dropped, or is stuck at a low fee — transactions N+1 and higher sit in the node's queued pool and cannot be mined. That is a nonce gap.",
    "short": [
      {
        "b": "Nonces must be consecutive.",
        "t": "A block can only include an account's transaction with the next nonce; nonce N+1 waits until nonce N has been mined."
      },
      {
        "b": "A missing nonce stalls all later ones.",
        "t": "If the transaction at nonce N was dropped or never reached the network, every higher nonce stays queued behind it."
      },
      {
        "b": "Fill the gap to release them.",
        "t": "Send a 0 ETH transaction to yourself at the missing nonce, or replace the stuck transaction at that nonce with a faster one."
      }
    ],
    "blocks": [
      {
        "h": "Pending, queued and the nonce counter",
        "p": [
          "A node splits its mempool view by account. Transactions that are executable now, meaning their nonce equals the account's current nonce, are pending. Transactions with a higher nonce that cannot run yet are queued. Etherscan shows a similar split. The node's <code>eth_getTransactionCount(address, 'pending')</code> estimates the next nonce by counting contiguous executable transactions; <code>'latest'</code> returns the nonce already used on chain.",
          "If you send nonce 10 and then nonce 12 without a nonce 11 ever reaching the node, transaction 12 stays queued. A wallet that tracks pending transactions locally may show it as 'pending' even though the network cannot execute it. The transaction at nonce 10 is mined normally the next time a block includes it."
        ],
        "table": {
          "head": [
            "State",
            "What it means",
            "Can it be mined now?"
          ],
          "rows": [
            [
              "Nonce already used on chain",
              "Transaction confirmed or replaced at that nonce",
              "No, done"
            ],
            [
              "Pending",
              "Nonce equals account's next nonce",
              "Yes, waiting for a block"
            ],
            [
              "Queued (future nonce)",
              "There is a gap before this nonce",
              "No, waits for the gap to fill"
            ],
            [
              "Replaced",
              "Another transaction with the same nonce was mined",
              "No, this one is invalid"
            ]
          ]
        }
      },
      {
        "h": "Finding and filling the gap",
        "p": [
          "Compare the latest nonce from the node with the pending nonce and the nonces of transactions you have sent. If the latest nonce is 10 and the pending nonce is 10 but you have a queued transaction with nonce 12, nonce 11 is missing. Send a transaction with nonce 11. A zero-value transfer to your own address costs the normal 21,000 gas and fills the gap without moving funds.",
          "If nonce 10 itself is stuck rather than missing, replace it with the same nonce at a higher fee. The replacement can be a speed-up of the original or a cancel transaction (0 ETH to yourself at the same nonce). Once nonce 10 confirms, nonce 11 and 12 become executable in order. Your wallet may need you to turn on custom nonce or use an advanced send screen to specify the exact nonce."
        ],
        "code": {
          "lines": [
            "# Compare chain nonce with pending nonce",
            "eth_getTransactionCount(address, 'latest')   # e.g. 10",
            "eth_getTransactionCount(address, 'pending')  # e.g. 10 -> no pending tx",
            "",
            "# A queued tx with nonce 12 needs a tx at nonce 11:",
            "# send 0 ETH to your own address with nonce 11",
            "",
            "# If the tx at nonce 10 is stuck, replace it with the same nonce:",
            "#   to: yourself, value: 0, nonce: 10, higher maxFeePerGas"
          ]
        }
      },
      {
        "h": "Why this happens and how to avoid it",
        "p": [
          "Gaps usually come from a transaction that was dropped from the mempool (for example, the fee became too low), a wallet that lost track after a crash, or a tool that let you set a higher nonce manually. They also happen when an account is used from two devices at once: one device sends nonce 11 while the other sends nonce 12 before the first is relayed.",
          "To avoid it, use one wallet per account at a time and let the wallet choose the nonce unless you are deliberately replacing. Custom nonce features are useful for cancelling or replacing, but manually jumping ahead creates a queued transaction that will not move until the missing nonce is filled. If you are using a tool that signs raw transactions, always query the pending nonce from the node before each send."
        ],
        "note": "Nonce gaps affect only that one account. Other accounts and other people's transactions continue to confirm normally while your queued transactions wait."
      }
    ],
    "faq": [
      {
        "q": "My transaction has a nonce higher than the next one — can the network just skip it?",
        "a": "No. Ethereum requires an account's nonces to be processed in order. A transaction with a higher nonce cannot be included until every lower nonce from that account has been used. The queued transaction is valid but not executable yet."
      },
      {
        "q": "What does eth_getTransactionCount return with pending vs latest?",
        "a": "'latest' returns the nonce already used in the latest block. 'pending' adds the contiguous executable transactions in the mempool, giving the next nonce a new transaction should use. A gap of queued transactions beyond the gap is not counted."
      },
      {
        "q": "How do I cancel a queued transaction?",
        "a": "You cannot cancel a future-nonce transaction directly. Fill the gap first, or replace the lower nonce it is waiting on with a cancel transaction (0 ETH to yourself at the same nonce and a higher fee). Once the lower nonce is mined, the queued transaction either becomes executable or is replaced by a same-nonce cancel."
      },
      {
        "q": "Can a nonce gap fix itself?",
        "a": "Only if the missing transaction is still in another node's mempool and eventually gets mined. If it was truly dropped, the gap stays until you send a transaction at the missing nonce or a higher-fee replacement gets included."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "MetaMask nonce too low error",
        "d": "What happens when a replacement uses an already-used nonce."
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "Cancel or speed up a pending transaction",
        "d": "How to replace a stuck transaction at the same nonce."
      },
      {
        "h": "/qa/crypto-ethereum-nonce-too-high-reset.html",
        "t": "Nonce too high and wallet reset",
        "d": "Fixing a wallet that is tracking the wrong nonce."
      }
    ]
  },
  {
    "slug": "crypto-eth-revert-custom-error-selector-decode",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Revert",
    "question": "How do I decode a Solidity custom error from 'execution reverted' data?",
    "shortQ": "Revert data starts with a 4-byte selector. The first 4 bytes of keccak256('Error(string)') are 0x08c379a0 and of 'Panic(uint256)' are 0x4e487b71. A custom error uses the first 4 bytes of keccak256 of its signature, such as InsufficientBalance(uint256) — match that selector against the contract's ABI and ABI-decode the remaining data to get the arguments.",
    "title": "Decode Solidity Custom Errors From Revert Data | AutoCat",
    "desc": "Execution reverted data starts with a 4-byte selector. How to tell Error(string), Panic(uint256) and a Solidity custom error apart and decode the arguments from the ABI.",
    "keywords": "solidity custom error decode, execution reverted data decode, 0x08c379a0, 0x4e487b71, 4byte selector revert, ethers parseError, decode custom error ethereum",
    "lede": "When an Ethereum call reverts, the node returns the revert data as hex, and wallets show only a generic 'execution reverted'. That data is not random. It begins with a 4-byte function selector that names the error type, followed by ABI-encoded arguments. The two built-in Solidity errors have fixed selectors, and a contract's custom errors are declared in its ABI. Once you identify the selector you can decode the arguments and see exactly why the call failed.",
    "short": [
      {
        "b": "The first 4 bytes are a selector.",
        "t": "They are the first four bytes of keccak256 of the error signature, for example InsufficientBalance(uint256)."
      },
      {
        "b": "Two built-in errors have known selectors.",
        "t": "0x08c379a0 is Error(string) from require and revert with a message; 0x4e487b71 is Panic(uint256) from checked arithmetic and other compiler panics."
      },
      {
        "b": "Match the selector to the ABI.",
        "t": "Look up the selector in the contract's ABI, then ABI-decode the data after the selector to get the error arguments."
      }
    ],
    "blocks": [
      {
        "h": "Reading the first bytes",
        "p": [
          "Revert data is returned from a failed call without a transaction fee if you used <code>eth_call</code>, or in the transaction's trace if it was mined. The data is a hex string. The first 4 bytes identify the error. For <code>require(condition, 'message')</code>, Solidity returns <code>0x08c379a0</code> followed by an ABI-encoded string. For checked arithmetic, array bounds and similar panics, it returns <code>0x4e487b71</code> followed by the panic code as a uint256.",
          "Custom errors, introduced in Solidity 0.8.4, use the first 4 bytes of the keccak256 hash of the error signature. A declaration such as <code>error InsufficientBalance(uint256 available, uint256 required)</code> has a signature you can hash. Contracts that use custom errors are usually cheaper and more specific than string reverts, but the selector can only be interpreted if you know the ABI or look it up."
        ],
        "table": {
          "head": [
            "First 4 bytes",
            "Error type",
            "What follows",
            "Source"
          ],
          "rows": [
            [
              "0x08c379a0",
              "Error(string)",
              "ABI-encoded revert reason string",
              "require / revert with a string"
            ],
            [
              "0x4e487b71",
              "Panic(uint256)",
              "ABI-encoded panic code",
              "Compiler-inserted checks"
            ],
            [
              "Other 4 bytes",
              "Custom error selector",
              "ABI-encoded custom arguments",
              "error Declaration in the contract"
            ],
            [
              "Empty data",
              "No revert data",
              "Nothing",
              "revert without message or low-level call that bubbles no data"
            ]
          ]
        }
      },
      {
        "h": "Decoding with common tools",
        "p": [
          "With ethers v6, pass the revert data to <code>interface.parseError(data)</code> using the contract's ABI interface. It returns the error name, signature and decoded arguments. With viem, <code>decodeErrorResult({ abi, data })</code> does the same. Foundry's <code>cast 4byte &lt;selector&gt;</code> looks up the selector in a public signature database, which helps when you do not have the ABI.",
          "If you only have the selector, search the 4byte directory or the contract's verified source on Etherscan. If the selector is custom and not public, the contract source may still declare the error. For a mined transaction, a debug trace such as <code>debug_traceTransaction</code> shows the revert at the exact call depth and returns the same data."
        ],
        "code": {
          "lines": [
            "// ethers v6: decode revert data using the contract ABI",
            "const iface = new ethers.Interface(contractAbi);",
            "try {",
            "  await contract.connect(signer).someFunction(args);",
            "} catch (err) {",
            "  const data = err.data ?? err.info?.error?.data;",
            "  const parsed = iface.parseError(data);",
            "  // parsed.name = 'InsufficientBalance'",
            "  // parsed.args = [available, required]",
            "}",
            "",
            "// cast command line lookup for an unknown selector",
            "// cast 4byte 0x<8 hex chars>",
            "",
            "// Solidity declaration that creates the selector",
            "error InsufficientBalance(uint256 available, uint256 required);",
            "// selector = first 4 bytes of keccak256(\"InsufficientBalance(uint256,uint256)\")"
          ]
        }
      },
      {
        "h": "When data is empty or looks like garbage",
        "p": [
          "Some reverts return no data: an explicit <code>revert()</code>, a failed <code>require</code> without a message, an out-of-gas condition, or an invalid opcode. A low-level call that fails and is then bubbled by a <code>require(success)</code> without copying the return data also produces an empty revert in the outer frame. In those cases the reason has to come from the trace, not from the returndata.",
          "If the first 4 bytes match a selector but the decoded arguments look wrong, check that you are using the right ABI version. Proxies often forward the revert from the implementation contract, so the selector belongs to the implementation's ABI, not the proxy's. A contract upgrade can also change custom error definitions between versions."
        ],
        "note": "A transaction that reverts still consumes gas for the work it did before the revert, and it is included in a block with status 0. The revert data is visible in the transaction's traces even though the state changes are rolled back."
      }
    ],
    "faq": [
      {
        "q": "What is selector 0x08c379a0?",
        "a": "It is the first 4 bytes of keccak256('Error(string)'), the Solidity built-in error returned by require with a message or revert('message'). The rest of the data is the ABI-encoded string."
      },
      {
        "q": "What is selector 0x4e487b71?",
        "a": "It is the selector for Panic(uint256), Solidity's built-in error for checked arithmetic overflow, division by zero, out-of-bounds array access and similar compiler-inserted checks. The argument is the panic code."
      },
      {
        "q": "How do I decode a custom error without the ABI?",
        "a": "Take the 4-byte selector, look it up in a public 4byte signature directory or search the contract's verified source on Etherscan for an error declaration whose signature hashes to it. Once you know the signature, ABI-decode the remaining bytes with that type list."
      },
      {
        "q": "Why does MetaMask only say 'execution reverted' with no reason?",
        "a": "MetaMask often shows the generic message even when revert data is present. Use the transaction's traces in an explorer, or simulate the call with the contract ABI and a tool like ethers or cast that parses the error data."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-execution-reverted.html",
        "t": "MetaMask 'execution reverted'",
        "d": "What the generic wallet message means and what to check."
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Why a transaction runs out of gas",
        "d": "Another reason a transaction fails without a reason string."
      },
      {
        "h": "/qa/crypto-eth-panic-codes-0x11-0x12-0x32.html",
        "t": "Solidity Panic codes",
        "d": "What the numbers after 0x4e487b71 mean."
      }
    ]
  },
  {
    "slug": "crypto-eth-panic-codes-0x11-0x12-0x32",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Revert",
    "question": "What do Solidity Panic codes 0x01, 0x11, 0x12, 0x32 and 0x4e mean?",
    "shortQ": "Solidity's Panic(uint256) error uses a small set of codes: 0x01 is a failed assert, 0x11 arithmetic overflow or underflow, 0x12 division by zero, 0x21 enum conversion out of range, 0x22 invalid storage byte array, 0x31 pop on an empty array, 0x32 array index out of bounds, 0x41 out of memory and 0x51 a zero-initialized internal function. 0x4e is the Error selector, not a panic code.",
    "title": "Solidity Panic Codes: 0x11, 0x12, 0x32 and More | AutoCat",
    "desc": "Panic(uint256) codes from Solidity's checked runtime: 0x01 assert, 0x11 overflow, 0x12 division by zero, 0x32 array bounds, 0x41 memory and more, with decoding steps.",
    "keywords": "solidity panic codes, panic 0x11, panic 0x12, panic 0x32, solidity panic(uint256), 0x4e487b71, solidity arithmetic overflow revert, solidity panic 0x41",
    "lede": "Solidity 0.8 changed arithmetic and array access to revert with a structured <code>Panic(uint256)</code> error instead of wrapping silently. The error starts with selector <code>0x4e487b71</code> and carries a code that names the failed check. Recognising the codes tells you in one look whether the contract hit an overflow, divided by zero, indexed an array past its end or failed an assertion.",
    "short": [
      {
        "b": "Panic(uint256) is one error type.",
        "t": "Selector 0x4e487b71 followed by a 32-byte code identifies the check Solidity inserted, not a custom contract message."
      },
      {
        "b": "0x11 and 0x12 are arithmetic.",
        "t": "0x11 is overflow or underflow and 0x12 is division by zero; Solidity's checked math raises them instead of wrapping."
      },
      {
        "b": "0x32 is an array index out of bounds.",
        "t": "Reading or writing an array element past its length triggers 0x32; 0x31 is calling pop() on an empty array."
      }
    ],
    "blocks": [
      {
        "h": "The Panic code table",
        "p": [
          "Solidity documents the Panic codes as part of its ABI. They are stable integer constants, and each one maps to a specific runtime check the compiler inserts. A custom error with a contract-defined name is a different thing; it will not use the <code>0x4e487b71</code> selector unless the contract explicitly emits it.",
          "The code 0x4e itself is not a Panic code. It is the first two hex characters of the Panic selector <code>0x4e487b71</code>, and people sometimes shorten the selector to 0x4e when talking about it. Inside the 32-byte argument, the values that matter are the full 256-bit codes below."
        ],
        "table": {
          "head": [
            "Code",
            "Meaning",
            "Typical expression"
          ],
          "rows": [
            [
              "0x00",
              "Generic compiler-inserted panic",
              "Rare internal compiler check"
            ],
            [
              "0x01",
              "assert() failed",
              "assert(condition) evaluated to false"
            ],
            [
              "0x11",
              "Arithmetic overflow or underflow",
              "Checked +, -, * on integers, or unary minus"
            ],
            [
              "0x12",
              "Division or modulo by zero",
              "x / y or x % y with y == 0"
            ],
            [
              "0x21",
              "Enum conversion out of range",
              "Converting an integer larger than the enum's range"
            ],
            [
              "0x22",
              "Invalid storage byte array encoding",
              "Accessing a corrupted storage string or bytes value"
            ],
            [
              "0x31",
              "pop() on an empty array",
              "array.pop() when array.length == 0"
            ],
            [
              "0x32",
              "Array index out of bounds",
              "array[i] with i >= array.length or negative index"
            ],
            [
              "0x41",
              "Out of memory",
              "Memory allocation larger than the allowed range"
            ],
            [
              "0x51",
              "Zero-initialized internal function",
              "Calling a function pointer variable that was never set"
            ]
          ]
        }
      },
      {
        "h": "Decoding the panic in a transaction",
        "p": [
          "The full revert data is 36 bytes for a Panic: 4 bytes of selector and 32 bytes of the code. For example, <code>0x4e487b710000000000000000000000000000000000000000000000000000000000000011</code> ends in <code>0x11</code>, an overflow. If you see a revert that starts with 0x4e487b71 and then a number not in the table, the contract is using an unrecognized code or the data was truncated; check the trace.",
          "In Solidity source, 0x11 usually comes from arithmetic on an amount, a supply or a fee without a prior check. 0x32 usually comes from an index computed from user input. 0x01 comes from an <code>assert</code>, which is for invariants that should never fail; if it fails, the contract has an internal logic bug or an unanticipated state."
        ],
        "code": {
          "lines": [
            "# A Panic revert: selector + 32-byte code",
            "0x4e487b71                                                       # Panic(uint256)",
            "0x0000000000000000000000000000000000000000000000000000000000000011  # code 0x11",
            "",
            "# Decode with ethers v6 via the ABI or by slicing:",
            "selector = data.slice(0, 10)        # 0x4e487b71",
            "code = BigInt('0x' + data.slice(-64))  # 17 -> 0x11 overflow",
            "",
            "# Solidity patterns that raise it:",
            "// uint256 total = a + b;   // checked -> Panic 0x11 on overflow",
            "// uint256 v = arr[i];     // checked -> Panic 0x32 when i >= arr.length",
            "// assert(total >= a);      // -> Panic 0x01 when false"
          ]
        }
      },
      {
        "h": "Fixing the underlying conditions",
        "p": [
          "For 0x11, check the operands. Token amounts are often multiplied before division and can exceed uint256; reorder to divide before multiply or use a wider type where appropriate. For 0x12, guard the denominator with a require, or handle the zero case explicitly. For 0x32, verify the index against the array length before access; do not assume the data provider returned a valid index.",
          "For 0x31, check the length before pop. For 0x21, validate the integer before casting to an enum. For 0x01, treat it as a bug report: the assertion encodes an invariant the developer believed could never fail. For 0x41, the transaction is trying to allocate too much memory, usually a loop that grows an array from untrusted input."
        ],
        "note": "Panic codes come from compiler-inserted checks and can change meaning only if Solidity changes its ABI; a contract's custom error codes are entirely separate and live in its own ABI."
      }
    ],
    "faq": [
      {
        "q": "What is Solidity Panic 0x11?",
        "a": "It is arithmetic overflow or underflow from a checked operation. Since Solidity 0.8, adding or multiplying integers past their type range reverts with Panic(0x11) rather than wrapping around silently."
      },
      {
        "q": "What is Solidity Panic 0x32?",
        "a": "An array index out of bounds. Reading or writing an element with an index at or past the array length, including negative indices in some cases, triggers Panic(0x32)."
      },
      {
        "q": "What does the selector 0x4e487b71 mean?",
        "a": "It is the four-byte selector for Panic(uint256). The 0x4e at the start is part of that selector; the panic code itself is the 32-byte value that follows it."
      },
      {
        "q": "Is Panic the same as a custom error?",
        "a": "No. Panic is a built-in Solidity error type with fixed codes and selector 0x4e487b71. A contract's custom error has its own name and selector derived from its signature."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-revert-custom-error-selector-decode.html",
        "t": "Decode custom errors from revert data",
        "d": "How selectors and ABI decoding work for any error."
      },
      {
        "h": "/qa/crypto-eth-eip-150-63-64-gas-forwarding.html",
        "t": "The 63/64 gas forwarding rule",
        "d": "Another reason an inner call can fail with a generic error."
      },
      {
        "h": "/qa/crypto-metamask-execution-reverted.html",
        "t": "MetaMask execution reverted",
        "d": "The generic wallet message for a reverted call."
      }
    ]
  },
  {
    "slug": "crypto-eth-sstore-clear-refund-4800-eip-3529",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does clearing a storage slot only refund 4,800 gas instead of 15,000?",
    "shortQ": "EIP-3529, part of the London upgrade, cut the SSTORE clear refund from 15,000 to 4,800 gas and capped total refunds at one-fifth of the gas used instead of one-half. It also removed the SELFDESTRUCT refund. The change closed the GasToken-style tricks that stored gas in empty storage slots and made refunds a smaller share of a transaction's cost.",
    "title": "Why an SSTORE Clear Refunds 4,800 Gas, Not 15,000 | AutoCat",
    "desc": "EIP-3529 cut Solidity storage refunds to 4,800 gas, capped refunds at gasUsed / 5 and removed SELFDESTRUCT refunds. Why the change happened and what it means for gas.",
    "keywords": "sstore refund 4800, eip-3529 gas refund, ethereum storage clear refund, gas token removal, sstore clears schedule, selldestruct refund removed, ethereum refund cap 1/5",
    "lede": "Before London, a contract could release a storage slot by setting it to zero and receive a 15,000 gas refund at the end of the transaction. That made storage a kind of gas battery: protocols filled storage when fees were cheap and cleared it when fees were high. EIP-3529 reduced the clearing refund to 4,800 gas, capped all refunds at one-fifth of the gas used and removed the selfdestruct refund, ending the economics of gas tokens.",
    "short": [
      {
        "b": "The refund is now 4,800 gas.",
        "t": "SSTORE_CLEARS_SCHEDULE changed to 4,800 gas, which is the reset cost plus the access list storage key cost, rather than 15,000."
      },
      {
        "b": "Refunds are capped at one-fifth.",
        "t": "The maximum gas refunded is gasUsed / 5, down from gasUsed / 2, so clearing storage cannot dominate a transaction's gas accounting."
      },
      {
        "b": "SELFDESTRUCT has no refund.",
        "t": "EIP-3529 removed the refund for deleting a contract, and later EIP-6780 restricted when SELFDESTRUCT deletes code at all."
      }
    ],
    "blocks": [
      {
        "h": "What changed at London",
        "p": [
          "Ethereum's gas refund mechanism returns part of the gas charged for a transaction after execution, rewarding state cleanup. EIP-2200 set refunds for clearing a storage slot at 15,000 gas and for other cases at a few thousand. The problem was that the refund could be used to create gas tokens: store a value at 20,000 gas when fees are low, clear it later for a 15,000 refund when fees are high, and profit from the difference.",
          "EIP-3529 changed <code>SSTORE_CLEARS_SCHEDULE</code> to <code>SSTORE_RESET_GAS + ACCESS_LIST_STORAGE_KEY_COST</code>, which is 2,900 plus 1,900 = 4,800 gas under the Berlin pricing. It set the refund cap to <code>gasUsed // 5</code> and removed the <code>SELFDESTRUCT</code> refund."
        ],
        "table": {
          "head": [
            "Item",
            "Before EIP-3529",
            "After EIP-3529"
          ],
          "rows": [
            [
              "SSTORE clear refund",
              "15,000 gas",
              "4,800 gas"
            ],
            [
              "Maximum refund",
              "gasUsed / 2 (50%)",
              "gasUsed / 5 (20%)"
            ],
            [
              "SELFDESTRUCT refund",
              "24,000 gas",
              "None"
            ],
            [
              "GasToken style arbitrage",
              "Profitable",
              "No longer viable"
            ]
          ]
        }
      },
      {
        "h": "Working through a clear-slot transaction",
        "p": [
          "Suppose a transaction clears one non-zero storage slot. Writing zero to a warm non-zero slot costs the SSTORE reset price and adds a 4,800 gas refund to the refund counter. If the slot is cold, the first access adds 2,100 gas. Suppose the transaction's total gas used before the refund is 30,000. The 4,800 refund is capped at 30,000 / 5 = 6,000, so the full 4,800 comes back and the effective cost is 25,200 gas.",
          "If the transaction also clears many other slots, the total refund cannot exceed 20% of the gas used. In a 100,000 gas transaction, at most 20,000 gas can be refunded even if the slots would refund more. The refund is applied when the transaction finishes successfully; a reverted transaction gets no refund."
        ],
        "code": {
          "lines": [
            "# English description of the current SSTORE accounting (EIP-2200 + EIP-2929 + EIP-3529)",
            "SSTORE_SET_GAS        = 20_000   # 0 -> non-zero",
            "SSTORE_RESET_GAS      = 2_900    # non-zero -> non-zero, warm",
            "COLD_SLOAD_COST       = 2_100    # first access to a cold slot",
            "SSTORE_CLEARS_SCHEDULE = 4_800   # refund for non-zero -> zero",
            "MAX_REFUND_QUOTIENT   = 5        # refund <= gasUsed / 5",
            "",
            "gas_used = 30_000",
            "refund_counter = 4_800",
            "refund_applied = min(refund_counter, gas_used // MAX_REFUND_QUOTIENT)",
            "effective_gas = gas_used - refund_applied   # 25_200"
          ]
        }
      },
      {
        "h": "What this means for developers and users",
        "p": [
          "Contracts still get a small incentive to clear storage, but not enough to build a gas-token business. Protocols that used storage or selfdestruct refunds as a gas savings trick had to change their designs. For ordinary users, the visible effect is that a transaction that cleans up state does not get the large discount it once did; the gas estimate shown before sending does not include the refund.",
          "The refund counter only applies at the end of a successful transaction. If the transaction reverts, all state changes and refunds are discarded, though the gas consumed up to that point is still charged. EIP-6780 later restricted SELFDESTRUCT so that it only deletes an account created in the same transaction, removing the old pattern of using selfdestruct to clear storage for refunds."
        ],
        "ul": [
          "<b>Do not build around refunds.</b> The 20% cap and 4,800 refund make refunds a small discount, not an economic strategy.",
          "<b>Estimates ignore refunds.</b> Wallets estimate the pre-refund gas and usually set a gas limit slightly above it.",
          "<b>Reverts get no refund.</b> A failed transaction pays for all the gas used up to the revert.",
          "<b>EIP-6780 changed selfdestruct.</b> A contract can only be deleted by SELFDESTRUCT if it was created in the same transaction."
        ]
      }
    ],
    "faq": [
      {
        "q": "Why was the storage clear refund reduced?",
        "a": "The 15,000 gas refund enabled GasToken, a mechanism that stored a value in a storage slot when gas was cheap and cleared it when gas was expensive to get a refund. It fragmented block gas usage and created a gas storage market. EIP-3529 lowered the refund and capped total refunds to close that loophole."
      },
      {
        "q": "How much can a transaction refund now?",
        "a": "At most one-fifth of the gas used (gasUsed / 5). A single cleared slot adds 4,800 gas to the refund counter, and the final refund is the smaller of the counter and the 20% cap."
      },
      {
        "q": "Do I get a gas discount if my transaction clears storage?",
        "a": "A small one, applied after execution if the transaction succeeds. The wallet's gas estimate does not show the refund, so the final effective cost can be slightly lower than the estimate suggests, but only by up to 20%."
      },
      {
        "q": "Does SELFDESTRUCT still give a refund?",
        "a": "No. EIP-3529 removed the SELFDESTRUCT refund, and EIP-6780 later restricted SELFDESTRUCT itself so that it only deletes a contract created in the same transaction. Deleting a long-lived contract no longer clears its storage or pays a refund."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-revoke-cash-gas-estimation-high.html",
        "t": "Revoke.cash gas estimation high",
        "d": "How gas estimates account for storage changes and refunds."
      },
      {
        "h": "/qa/crypto-eth-sstore-20000-new-slot-cold-warm.html",
        "t": "SSTORE cost of a new slot",
        "d": "Why writing a new storage slot costs 20,000 gas."
      },
      {
        "h": "/qa/crypto-eth-failed-reverted-transaction-still-pays-gas.html",
        "t": "Why reverted transactions pay gas",
        "d": "Reverted transactions receive no refund."
      }
    ]
  },
  {
    "slug": "crypto-eth-failed-reverted-transaction-still-pays-gas",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why do I still pay gas when my Ethereum transaction fails or reverts?",
    "shortQ": "Transactions are included in a block and executed by validators, and the validator is paid for the gas used up to the point of failure. A revert rolls back state changes but not the gas consumed, and an out-of-gas failure consumes the whole gas limit. The receipt shows status 0 and the fee, and the nonce is consumed like any other transaction.",
    "title": "Why a Reverted Ethereum Transaction Still Costs Gas | AutoCat",
    "desc": "A failed Ethereum transaction pays for every unit of gas it used before reverting. How out-of-gas and revert fees work, why the nonce is used, and how to estimate safely.",
    "keywords": "ethereum failed transaction gas fee, why do i pay gas on failed transaction, reverted transaction cost, out of gas fee, ethereum status 0 receipt, revert gas refund",
    "lede": "You send a transaction, it fails with 'execution reverted' or runs out of gas, and your ETH balance drops anyway. That is by design. Validators do work to include and execute the transaction, and the network charges for every unit of gas consumed until the failure. Reverting undoes state changes, but it does not undo the computation already performed. Only unused gas above the amount actually consumed is returned.",
    "short": [
      {
        "b": "Gas is charged for work done.",
        "t": "A revert stops execution at that point, but the gas used up to it is still charged and paid to the validator."
      },
      {
        "b": "Out-of-gas consumes everything.",
        "t": "If the transaction uses its entire gas limit before finishing, all of that gas is charged and the transaction fails."
      },
      {
        "b": "State rolls back, the nonce does not.",
        "t": "The failed transaction has status 0; its state changes are discarded, but the account nonce increments and the fee is spent."
      }
    ],
    "blocks": [
      {
        "h": "What a revert does and does not undo",
        "p": [
          "When a transaction reverts, the EVM unwinds every state change made in that transaction: storage writes, balance transfers, contract creations and logs are discarded. It does not rewind the gas meter. The gas used to reach the failing instruction has already been spent by the validators processing the block, so the sender pays for it at the block's effective gas price.",
          "A transaction that runs out of gas is similar but harsher: the EVM consumes the entire gas limit because it cannot know in advance how much of the remaining computation was necessary. That is why setting a gas limit far above what is needed is risky on failure: a revert near the end can cost nearly the whole limit, and an out-of-gas can cost all of it."
        ],
        "table": {
          "head": [
            "Outcome",
            "Gas charged",
            "State changes",
            "Nonce",
            "Receipt status"
          ],
          "rows": [
            [
              "Success",
              "Gas actually used",
              "Applied",
              "Incremented",
              "1"
            ],
            [
              "Revert",
              "Gas used up to revert",
              "Rolled back",
              "Incremented",
              "0"
            ],
            [
              "Out of gas",
              "Full gas limit",
              "Rolled back",
              "Incremented",
              "0"
            ],
            [
              "Invalid opcode",
              "Gas used up to the opcode (or all gas)",
              "Rolled back",
              "Incremented",
              "0"
            ],
            [
              "Transaction rejected before inclusion",
              "None",
              "None",
              "Not incremented",
              "No receipt"
            ]
          ]
        }
      },
      {
        "h": "How the fee appears in the receipt",
        "p": [
          "A mined failed transaction has a receipt with <code>status: 0</code> and a <code>gasUsed</code> value. If you saw an 'execution reverted' error from a wallet before sending, the transaction may not have been sent at all, in which case no gas was charged. The charge only happens when the transaction is included in a block, even if its status is 0.",
          "Wallet gas estimation tries to avoid failed sends by running the transaction before broadcasting. If the estimate fails, the wallet usually stops and shows the revert reason, so you pay nothing. A transaction that fails on chain often passed estimation and then encountered a different state: another transaction changed a price, a deadline expired, or a gas estimate was too tight for the actual path."
        ],
        "code": {
          "lines": [
            "# A failed transaction looks like this in a receipt",
            "{",
            "  \"status\": \"0x0\",",
            "  \"gasUsed\": \"0x1a2b3\",",
            "  \"effectiveGasPrice\": \"0x4e3b2920\",   // 21 gwei",
            "  \"blockNumber\": \"0x...\"",
            "}",
            "# fee paid = gasUsed * effectiveGasPrice",
            "# The state changes were rolled back, the fee was not."
          ]
        }
      },
      {
        "h": "Reducing the cost of failures",
        "p": [
          "The best protection is to set a realistic gas limit. Wallets estimate the gas a transaction needs and add a buffer; keeping the limit near the estimate means a revert costs only the gas actually used instead of a huge limit. For complex calls, simulation tools and slippage or deadline parameters help the transaction succeed instead of reverting after using most of its gas.",
          "If a transaction fails because of slippage, a common DeFi revert, the fee is usually small compared with the swap. Repeated failed attempts at a high gas price add up quickly, so check the revert reason before retrying. For a transaction that hasn't been mined, cancelling or replacing it with a 0 ETH transfer at the same nonce still costs gas once mined, but stops a worse outcome from being included."
        ],
        "note": "A reverted transaction does not receive a gas refund for storage it had cleared before reverting, because the revert discards the refund counter as well as the state changes."
      }
    ],
    "faq": [
      {
        "q": "Do I pay gas if a transaction fails before being mined?",
        "a": "No. If your wallet rejects the transaction during a pre-flight check or the node refuses to broadcast it, nothing is included in a block and no gas is charged. Fees apply only to transactions that are included, whether they succeed or fail."
      },
      {
        "q": "Why did an out-of-gas transaction cost more than a revert?",
        "a": "An out-of-gas failure consumes the entire gas limit, while a revert stops when the code reverts and charges only the gas used up to that point. A wallet's gas estimate usually includes a buffer above the expected usage, which is charged in full on out-of-gas."
      },
      {
        "q": "Does a failed transaction use up my nonce?",
        "a": "Yes. Once included in a block, a failed transaction increments the sender's nonce just like a successful one. That is why you cannot simply resend the same transaction at the same nonce without replacing it."
      },
      {
        "q": "Can I get a gas refund for a failed transaction?",
        "a": "No. The refund counter applies only when a transaction completes successfully. A reverting transaction discards its state changes, logs and refund counter, and you pay for all gas used up to the failure."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum out-of-gas error",
        "d": "Why a transaction ran out of gas and how to set the limit."
      },
      {
        "h": "/qa/crypto-eth-upfront-balance-check-pending-lock.html",
        "t": "Why a pending tx locks more ETH",
        "d": "The difference between the upfront check and the actual fee charged."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "MetaMask gas estimation failed",
        "d": "Catching a revert before it costs anything."
      }
    ]
  },
  {
    "slug": "crypto-eth-eip-150-63-64-gas-forwarding",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does an inner call run out of gas when the outer transaction has plenty?",
    "shortQ": "Since EIP-150, a call can forward at most 63/64 of the gas remaining at the moment of the call; the caller keeps 1/64 for its own post-call work. Every nested call applies the rule again, so a deep chain of calls sees the available gas shrink by about 1/64 at each level. That is why an inner call can fail with out-of-gas even while the top-level transaction still has gas left.",
    "title": "Ethereum's 63/64 Gas Forwarding Rule (EIP-150) Explained | AutoCat",
    "desc": "EIP-150 limits CALL and CREATE to forwarding 63/64 of remaining gas. How the 1/64 reserve works, why inner calls run out of gas, and what it means for estimates.",
    "keywords": "eip-150 63/64 rule, ethereum 1/64 gas, gas forwarding evm call, inner call out of gas, 63/64 rule explained, call gas stipend evm, nested call gas",
    "lede": "When an Ethereum contract makes a CALL, it does not get to pass all of its remaining gas. Since EIP-150 (the Tangerine Whistle fork), a call can forward at most 63/64 of the gas available at that point. The caller keeps one sixty-fourth so it can handle the result, clean up and return. In a nested chain of calls the reserve compounds, which is the root of many 'out of gas' errors that look impossible when the top-level transaction still has plenty of gas.",
    "short": [
      {
        "b": "A call forwards at most 63/64.",
        "t": "The EVM withholds 1/64 of the caller's remaining gas and gives the callee no more than the rest, even if the caller asks for all gas."
      },
      {
        "b": "Nesting compounds the reserve.",
        "t": "Each call level keeps another 1/64, so a deep call chain has noticeably less usable gas than the top-level limit suggests."
      },
      {
        "b": "The reserve lets the caller react.",
        "t": "After the callee fails or runs out of gas, the caller still has 1/64 to handle the failure or revert cleanly."
      }
    ],
    "blocks": [
      {
        "h": "The exact rule",
        "p": [
          "Before EIP-150, a caller could forward whatever gas it asked for and could run out of gas after the callee returned. The change capped the forwarded amount at <code>63/64</code> of the gas remaining before the call: <code>max_forwarded = gas_left - gas_left / 64</code>. If the caller requests more than that, the EVM silently lowers it to the cap. The 1/64 reserve stays with the caller.",
          "The rule applies to CALL, CALLCODE, DELEGATECALL and STATICCALL and to contract creation through CREATE and CREATE2. For a value transfer to a contract with no data, the callee also receives the 2,300 gas stipend on top, which is a separate allowance for simple receive functions. The stipend applies after the 63/64 calculation."
        ],
        "table": {
          "head": [
            "Call depth",
            "Gas at the frame",
            "Max forwarded to next frame",
            "Effective share of original"
          ],
          "rows": [
            [
              "Top-level transaction",
              "1,000,000",
              "—",
              "100%"
            ],
            [
              "Depth 1 call",
              "1,000,000",
              "984,375 (63/64)",
              "98.4%"
            ],
            [
              "Depth 2 call",
              "984,375",
              "968,994",
              "96.9%"
            ],
            [
              "Depth 3 call",
              "968,994",
              "953,855",
              "95.4%"
            ],
            [
              "Depth 10 call",
              "about 854,000",
              "—",
              "about 85.4%"
            ]
          ]
        }
      },
      {
        "h": "A worked example",
        "p": [
          "Suppose the transaction has 100,000 gas left when the top-level contract makes a call that will itself make another call. The first call can forward at most 98,437 gas, keeping 1,563. Inside, the callee has 98,437 gas; when it makes the next call, it forwards at most 96,899 and keeps 1,538. If the inner work needs 97,000 gas, the second callee runs out even though the top-level frame started with 100,000.",
          "This is why gas estimates sometimes need a buffer for nested calls and why an inner call can revert with an out-of-gas while the outer transaction still has gas to catch the failure. A contract that does not check the return value of a low-level call can continue after the inner call ran out, masking the cause until a later step fails."
        ],
        "code": {
          "lines": [
            "gas_left = 100_000",
            "forwarded = gas_left - gas_left // 64     # 98_437",
            "kept     = gas_left // 64                 # 1_563",
            "",
            "# next depth",
            "gas_left2 = forwarded",
            "forwarded2 = gas_left2 - gas_left2 // 64  # 96_899",
            "",
            "# CALL with value also adds a 2,300 gas stipend to the callee",
            "# (on top of the forwarded gas) for simple receive logic."
          ]
        }
      },
      {
        "h": "What this means for contracts and users",
        "p": [
          "Contracts that make several nested calls should pass an explicit gas limit where appropriate and check the success flag. If they ask for all remaining gas, the EVM will cap it at 63/64 anyway. The reserve is useful: even when the callee runs out of gas, the caller keeps 1/64 to catch the false return value, emit an event or revert with a clear reason instead of failing mid-way.",
          "For users, the practical point is that a wallet's gas estimate may be tight for transactions with deep call trees because estimate tools simulate the call and add a buffer. If you see an out-of-gas revert inside a protocol while your gas limit looked generous, increasing the gas limit modestly or splitting the action into smaller steps can help. A pure revert from 63/64 arithmetic does not depend on the block's base fee or the gas price."
        ],
        "warn": "Do not lower a gas limit to the exact estimate for complex DeFi calls. A small change in the path or a deeper nested call can push the inner frame past its 63/64 share and revert the whole transaction."
      }
    ],
    "faq": [
      {
        "q": "What is the 63/64 rule?",
        "a": "EIP-150 caps how much gas a call can forward: at most 63/64 of the gas remaining before the call, with the caller keeping 1/64. It applies to all EVM call types and to CREATE and CREATE2."
      },
      {
        "q": "Why does the EVM keep 1/64 back?",
        "a": "So the caller still has gas to handle the result after the callee finishes or fails. Without the reserve, a callee consuming everything could leave the caller unable to catch the failure or clean up, causing the whole transaction to fail in a less controlled way."
      },
      {
        "q": "Does the 2,300 gas stipend still exist?",
        "a": "Yes. A value-transferring CALL to a contract gives it a 2,300 gas stipend for simple receive logic, in addition to any forwarded gas. Solidity's transfer() is built around this stipend, which is why it can still fail if the receive function writes to storage."
      },
      {
        "q": "Why did my inner call run out of gas with enough gas left?",
        "a": "Each call level can forward only 63/64 of what it has. The gas actually available inside a nested call is smaller than the top-level gas limit, and the inner work may need more than that share even though the outer frame still has gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-transfer-2300-stipend-receive-reverts.html",
        "t": "Why transfer() sends only 2,300 gas",
        "d": "The stipend rule and its pitfalls in Solidity."
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum out-of-gas error",
        "d": "What happens when a transaction runs out of gas."
      },
      {
        "h": "/qa/crypto-eth-failed-reverted-transaction-still-pays-gas.html",
        "t": "Why a failed transaction still pays gas",
        "d": "The fee charged for a reverted nested call."
      }
    ]
  },
  {
    "slug": "crypto-eth-transfer-2300-stipend-receive-reverts",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does Solidity's transfer() fail when receive() writes to storage?",
    "shortQ": "Solidity's transfer() and send() forward only 2,300 gas to the recipient. That is enough to log an event or update a simple value, but not enough to write a new storage slot (20,000 gas) or change one (5,000 gas). A receive() or fallback() function that writes state runs out of gas, transfer() reverts, and the usual fix is to replace transfer() with a low-level call that forwards gas.",
    "title": "Why transfer() Sends Only 2,300 Gas and Fails | AutoCat",
    "desc": "Solidity transfer() forwards a 2,300 gas stipend. A receive function that writes storage needs far more, so transfer() reverts. Why it happens and the call{value:} fix.",
    "keywords": "solidity transfer 2300 gas, receiver revert transfer failed, solidity call value empty, receive function gas stipend, solidity send 2300, transfer vs call{value}",
    "lede": "For years Solidity's recommended way to send ETH was <code>otherAddress.transfer(amount)</code>. That function forwards a fixed 2,300 gas stipend to the recipient. It was meant to let simple contracts receive ETH while limiting reentrancy risk. After the Berlin repricing, storage reads and writes cost far more than 2,300 gas, so any contract whose <code>receive()</code> or <code>fallback()</code> touches storage will fail when paid with transfer(). The recommended replacement is <code>call{value: amount}(\"\")</code> with proper reentrancy protection.",
    "short": [
      {
        "b": "transfer() forwards only 2,300 gas.",
        "t": "The recipient's receive or fallback function gets a fixed stipend of 2,300 gas no matter how much gas the sender has."
      },
      {
        "b": "Storage writes need far more.",
        "t": "Changing a storage value costs 5,000 gas and creating a new slot costs 20,000, so any storage write in receive() runs out of gas."
      },
      {
        "b": "Use call{value:} instead.",
        "t": "A low-level call forwards the remaining gas; check the return value and guard against reentrancy with a mutex or checks-effects-interactions."
      }
    ],
    "blocks": [
      {
        "h": "Where the 2,300 comes from",
        "p": [
          "The 2,300 gas stipend dates from early Ethereum and was designed to let a contract event or a tiny amount of logic run when it receives ETH. Solidity's <code>transfer()</code> wraps a CALL with that fixed gas and reverts if the call fails. It also reverts if the recipient is a contract without a payable fallback or receive function.",
          "Over time, gas costs changed. EIP-1884 raised the cost of SLOAD, and EIP-2929 made cold storage access 2,100 gas or more. A receive function that reads a storage variable and writes it can no longer fit in 2,300 gas. The stipend itself did not increase, so the failure is more common now than when transfer() was written."
        ],
        "table": {
          "head": [
            "Operation in receive()",
            "Gas needed",
            "Fits in 2,300?"
          ],
          "rows": [
            [
              "Emit an event with no storage",
              "about 1,000-2,000 (plus logs)",
              "Often yes, barely"
            ],
            [
              "Change an existing storage slot",
              "5,000",
              "No"
            ],
            [
              "Create a new storage slot",
              "20,000",
              "No"
            ],
            [
              "Cold SLOAD or external call",
              "2,100+/2,600+",
              "No"
            ],
            [
              "Plain receive with no code",
              "almost none",
              "Yes"
            ]
          ]
        }
      },
      {
        "h": "Safe transfer patterns in Solidity",
        "p": [
          "The modern pattern is <code>(bool ok, ) = receiver.call{value: amount}(\"\"); require(ok, \"ETH transfer failed\");</code>. The call forwards the remaining gas, so the recipient can run storage-heavy receive logic. Because it forwards gas, it also opens the door to reentrancy if the recipient is malicious. Apply checks-effects-interactions: update your contract's balances before the call, and use a reentrancy guard where needed.",
          "If you want to accept ETH without running code, the recipient can be paid to an address that is not a contract. Only contracts with a receive or fallback function can reject or react to a plain ETH transfer. An EOA always accepts it."
        ],
        "code": {
          "lines": [
            "// Old pattern: reverts if receive() needs more than 2,300 gas",
            "payable(to).transfer(amount);",
            "",
            "// Current pattern: forwards gas, check success, guard reentrancy",
            "function withdraw() external {",
            "    uint256 amount = balances[msg.sender];",
            "    balances[msg.sender] = 0;                  // effects first",
            "    (bool ok, ) = payable(msg.sender).call{value: amount}(\"\");",
            "    require(ok, \"ETH transfer failed\");",
            "}",
            "",
            "// A contract receiving ETH may write storage if paid with call",
            "receive() external payable { totalReceived += msg.value; }"
          ]
        }
      },
      {
        "h": "When transfer() still fails for other reasons",
        "p": [
          "A transfer() to a contract that has no receive() or payable fallback will revert regardless of gas. A contract that has a receive function but uses more than 2,300 gas will revert with out-of-gas inside the call. If the sender is trying to send ETH to an address that is not payable, the compiler rejects it or the call fails.",
          "A failed transfer creates no risk of losing the ETH: the revert undoes the transfer. But it can break a contract that assumes a plain ETH send always succeeds, such as an airdrop or a reward distribution contract. Using call with a success check and handling false lets the contract continue or record the failure."
        ],
        "note": "The 2,300 gas is a stipend included with the CALL, in addition to gas forwarded by the EIP-150 63/64 rule. Solidity's transfer() and send() deliberately set the forwarded gas to zero so the recipient only gets the stipend."
      }
    ],
    "faq": [
      {
        "q": "Why does transfer() fail in Solidity now?",
        "a": "Because it forwards only the 2,300 gas stipend. A receive function that reads or writes storage needs 2,100 gas for a cold read, 5,000 for a storage reset or 20,000 for a new slot, so it runs out of gas and transfer() reverts."
      },
      {
        "q": "What should I use instead of transfer()?",
        "a": "Use call{value: amount}(\"\"), check the returned bool and apply a reentrancy guard and checks-effects-interactions. That forwards the remaining gas so the recipient's receive function can run its logic."
      },
      {
        "q": "Is send() different from transfer()?",
        "a": "Both forward the same 2,300 gas. transfer() reverts on failure, while send() returns false so the caller can decide what to do. Both have the same gas limitation."
      },
      {
        "q": "Does the 2,300 gas stipend apply to all calls?",
        "a": "No. It applies only to a CALL that sends value to a contract when the caller does not specify gas. If the caller uses transfer() or send(), the forwarded gas is zero and the stipend is all the recipient gets. A call with an explicit gas limit forwards the 63/64 share plus the stipend."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-eip-150-63-64-gas-forwarding.html",
        "t": "The 63/64 gas forwarding rule",
        "d": "How much gas a call can forward."
      },
      {
        "h": "/qa/crypto-eth-intrinsic-gas-21000-erc20-transfer.html",
        "t": "Ethereum intrinsic gas",
        "d": "What a transaction pays before code runs."
      },
      {
        "h": "/qa/crypto-eth-failed-reverted-transaction-still-pays-gas.html",
        "t": "Why a failed transaction pays gas",
        "d": "What the sender pays when transfer() reverts."
      }
    ]
  },
  {
    "slug": "crypto-eth-sstore-20000-new-slot-cold-warm",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does writing a new Ethereum storage slot cost 20,000 gas?",
    "shortQ": "SSTORE pricing reflects the cost of storing data on every node. Setting a zero storage slot to a non-zero value costs 20,000 gas (SSTORE_SET_GAS), changing one non-zero value to another costs 5,000 (SSTORE_RESET_GAS), and the first access to a cold slot adds 2,100 gas under EIP-2929. The high set price pays for permanent state growth.",
    "title": "Ethereum SSTORE Costs: 20,000 for a New Slot Explained | AutoCat",
    "desc": "Ethereum charges 20,000 gas to set a new storage slot, 5,000 to change one and adds cold access costs. How SSTORE pricing, warm slots and EIP-2929 work.",
    "keywords": "sstore gas cost 20000, ethereum storage slot gas, sstore_set_gas, sstore_reset_gas, cold slot 2100 gas, eip-2929 warm cold storage, solidity storage cost",
    "lede": "Storage is Ethereum's most expensive resource because every full node has to keep the state forever. Writing a non-zero value into an empty storage slot increases the state size, so the protocol charges 20,000 gas for it. Changing an existing value is cheaper at 5,000 gas because it does not grow state. Since Berlin, accessing a slot also depends on whether it is warm or cold in the current transaction: the first touch adds a cold access cost.",
    "short": [
      {
        "b": "Zero to non-zero costs 20,000.",
        "t": "SSTORE_SET_GAS is 20,000 gas because the validator must store a new key-value pair in the global state trie."
      },
      {
        "b": "Non-zero to non-zero costs 5,000.",
        "t": "SSTORE_RESET_GAS changes an existing value without growing the state tree, so it is billed at 2,900 plus cold access costs."
      },
      {
        "b": "Cold access adds 2,100.",
        "t": "EIP-2929 charges 2,100 gas for the first access to a slot in a transaction and 100 for later warm accesses."
      }
    ],
    "blocks": [
      {
        "h": "The SSTORE pricing table",
        "p": [
          "Solidity storage writes map to the EVM's SSTORE instruction. The gas depends on the old value, the new value and whether the slot has been accessed already in the same transaction. EIP-2929 (Berlin) split access into cold and warm: the first access to an address or storage slot pays the cold cost, and later accesses in the same transaction pay the lower warm cost.",
          "On top of the base write cost, a cold slot adds 2,100 gas the first time. A zero-to-non-zero write on a cold slot therefore costs 22,100 gas rather than 20,000. A non-zero-to-non-zero write on a cold slot costs 2,900 plus 2,100 = 5,000 gas. A non-zero-to-zero write also costs 5,000 gas and adds 4,800 to the refund counter, capped later at one-fifth of the transaction's gas."
        ],
        "table": {
          "head": [
            "Operation",
            "Warm slot cost",
            "Cold slot cost",
            "Refund"
          ],
          "rows": [
            [
              "0 to non-zero",
              "20,000",
              "22,100",
              "None"
            ],
            [
              "non-zero to non-zero",
              "2,900 (plus warm access)",
              "5,000",
              "None"
            ],
            [
              "non-zero to zero",
              "2,900",
              "5,000",
              "4,800 gas (capped at gasUsed/5)"
            ],
            [
              "0 to 0",
              "100",
              "2,200",
              "None"
            ],
            [
              "SLOAD read",
              "100",
              "2,100",
              "None"
            ]
          ]
        }
      },
      {
        "h": "Why a new slot is so expensive",
        "p": [
          "Ethereum's state is a Merkle Patricia trie that every archive node and full node stores. Adding a new storage key increases the number of trie nodes across clients and persists forever. Setting the price at 20,000 gas makes creating storage an economic decision: a contract that writes a new slot per user or per trade pays a meaningful amount, discouraging state bloat.",
          "The price is low enough for normal contract operations such as recording a balance for a new holder, but high enough that loops over many users are costly. This is why protocols pack multiple variables into one 32-byte slot, use mappings instead of arrays where possible, and avoid writing zero values into many slots at once."
        ],
        "code": {
          "lines": [
            "// Solidity: each struct field can share a storage slot if it fits",
            "struct Packed {",
            "    uint128 a;   // bytes 0-15",
            "    uint128 b;   // bytes 16-31",
            "}",
            "// Writing both fields touches ONE 32-byte slot (20,000 gas once),",
            "// not two slots (40,000 gas).",
            "",
            "// A mapping adds a new slot per key on first write:",
            "mapping(address => uint256) balances;",
            "balances[newUser] = 1e18;   // 0 -> non-zero: 20,000 gas (+ cold 2,100)",
            "balances[existingUser] = 2e18; // non-zero -> non-zero: 5,000 gas cold"
          ]
        }
      },
      {
        "h": "Warm and cold access in practice",
        "p": [
          "Within one transaction, the first time an address or storage slot is touched it is cold; after that it is warm. A contract that reads the same slot several times pays 2,100 the first time and 100 each time after. This is why caching a storage variable in memory inside a loop is cheaper than reading it in every iteration.",
          "The access list added by EIP-2930 lets a transaction declare addresses and storage keys upfront so they are warm from the start, but the transaction pays 2,400 gas per address and 1,900 per key for the privilege. For a slot that would be touched anyway, that is not cheaper than warming it naturally; for a slot touched by a failed path it can be wasteful."
        ],
        "note": "The exact SSTORE cost also depends on whether the slot was already modified earlier in the same transaction. Solidity's gas estimator and the EVM's rules track the original value, the current value and the new value to decide the charge."
      }
    ],
    "faq": [
      {
        "q": "Why is SSTORE 20,000 gas for a new slot?",
        "a": "Creating a new storage key adds data to Ethereum's global state trie that every node must keep permanently. The 20,000 gas price is designed to make state growth expensive enough that contracts avoid unnecessary new slots."
      },
      {
        "q": "What is a cold slot in EIP-2929?",
        "a": "A storage slot not yet accessed in the current transaction. The first access costs 2,100 gas (cold) and marks it warm; later accesses in the same transaction cost 100 gas."
      },
      {
        "q": "How can I reduce storage gas in my contract?",
        "a": "Pack small variables into the same 32-byte slot, avoid writing zeros unnecessarily, cache storage values in memory inside loops, and avoid initializing many new mappings in a single transaction."
      },
      {
        "q": "Does clearing a slot get a refund?",
        "a": "Clearing a non-zero slot adds 4,800 to the refund counter under EIP-3529, and the final refund is capped at one-fifth of the gas used. The refund is applied only if the transaction succeeds."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-sstore-clear-refund-4800-eip-3529.html",
        "t": "Why clearing storage refunds 4,800",
        "d": "EIP-3529, the refund cap and gas tokens."
      },
      {
        "h": "/qa/crypto-eth-eip-150-63-64-gas-forwarding.html",
        "t": "Ethereum 63/64 gas rule",
        "d": "How gas is shared between nested calls."
      },
      {
        "h": "/qa/crypto-eth-erc20-approve-swap-gas-difference.html",
        "t": "Approval vs swap gas costs",
        "d": "How storage writes dominate ERC-20 gas usage."
      }
    ]
  },
  {
    "slug": "crypto-eth-intrinsic-gas-too-low-error",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does my Ethereum transaction fail with 'intrinsic gas too low'?",
    "shortQ": "The RPC error 'intrinsic gas too low' means the gas limit you set is below the transaction's intrinsic cost: 21,000 gas for a basic transaction, plus 4 or 16 gas per calldata byte, plus 32,000 for contract creation, plus access list, initcode and authorization costs. The transaction is rejected before any code runs. Raise the gas limit to at least the intrinsic cost, usually by letting the wallet estimate it.",
    "title": "Ethereum 'Intrinsic Gas Too Low' Error: Cause and Fix | AutoCat",
    "desc": "Ethereum rejects a transaction whose gas limit is below its intrinsic cost. How to calculate intrinsic gas for transfers, calldata and contract creation and fix the error.",
    "keywords": "intrinsic gas too low, ethereum gas limit too low, intrinsic gas calculation, 21000 gas limit error, ethereum calldata gas limit, contract creation 53000 gas",
    "lede": "Before a transaction can execute, Ethereum charges an intrinsic gas cost for accepting it. If the gas limit you set is lower than that amount, the node rejects the transaction outright with <code>intrinsic gas too low</code>. Nothing is mined and no fee is charged. The fix is to understand what the intrinsic cost includes and set a gas limit above it, which most wallets do automatically unless you edit the gas field by hand.",
    "short": [
      {
        "b": "Intrinsic gas is the minimum to exist.",
        "t": "21,000 for a basic transaction, plus calldata bytes, contract creation, access list entries or authorization tuples."
      },
      {
        "b": "Low gas limit means rejection.",
        "t": "The node checks gasLimit against intrinsic gas before execution; if the limit is smaller, the transaction is invalid."
      },
      {
        "b": "Raise the gas limit.",
        "t": "Set the limit above the intrinsic cost, usually by using the wallet's estimate or adding a buffer for contract calls."
      }
    ],
    "blocks": [
      {
        "h": "What intrinsic gas includes",
        "p": [
          "Intrinsic gas is the cost of taking a transaction into a block before the EVM executes anything. Every transaction starts with 21,000 gas. Contract creation transactions add 32,000 gas for the creation itself, for a 53,000 base. Calldata adds 4 gas for each zero byte and 16 gas for each non-zero byte. An EIP-2930 access list adds 2,400 gas per address and 1,900 per storage key. An EIP-7702 authorization adds 25,000 gas per tuple, and contract creation after EIP-3860 adds 2 gas per 32-byte word of initcode.",
          "Since EIP-7623, calldata-heavy transactions also face a floor: the gas charged cannot be less than 21,000 plus a floor cost per token of calldata. That floor does not change the intrinsic validity check directly, but it raises the minimum gas a mostly-calldata transaction will actually pay."
        ],
        "table": {
          "head": [
            "Transaction",
            "Intrinsic gas estimate",
            "Why"
          ],
          "rows": [
            [
              "Plain ETH transfer",
              "21,000",
              "No calldata, no contract code"
            ],
            [
              "ERC-20 transfer",
              "21,000 + calldata (about 1,000) + execution",
              "4-byte selector, address and amount"
            ],
            [
              "Contract creation with small initcode",
              "21,000 + 32,000 + initcode",
              "Base creation cost plus calldata and EIP-3860 words"
            ],
            [
              "Transaction with access list",
              "21,000 + 2,400 per address + 1,900 per key",
              "EIP-2930 warm access pre-payment"
            ],
            [
              "Type 4 set-code transaction",
              "Intrinsic + 25,000 per authorization",
              "EIP-7702 authorization list"
            ]
          ]
        }
      },
      {
        "h": "When the error appears",
        "p": [
          "A lower-level tool or script that sets a hardcoded gas of 20,000 or 21,000 for a token transfer will hit this error because the calldata and creation costs push the intrinsic requirement above the limit. It also appears when a wallet caps gas too low after a network upgrade or on a chain with different intrinsic costs, or when a contract deployment transaction's initcode grows beyond what the gas limit covers.",
          "The message comes from the node's validation, not from contract execution. If the transaction were submitted to a block, it would be invalid, so it never reaches the mempool. The transaction's nonce is not consumed and no gas is spent when the node rejects it."
        ],
        "code": {
          "lines": [
            "# Compute intrinsic gas for a transfer with data",
            "base = 21_000",
            "data = bytes.fromhex(\"a9059cbb\" + \"00\"*31 + \"01\"*32)",
            "zero_bytes = data.count(0)",
            "nonzero_bytes = len(data) - zero_bytes",
            "intrinsic = base + zero_bytes * 4 + nonzero_bytes * 16",
            "",
            "# Contract creation adds 32,000 plus 2 gas per 32-byte initcode word",
            "creation_intrinsic = 21_000 + 32_000 + (len(initcode)+31)//32 * 2 + data_cost",
            "",
            "# Set gasLimit >= intrinsic (wallets estimate the full execution cost too)"
          ]
        }
      },
      {
        "h": "Fixing it and avoiding a repeat",
        "p": [
          "Use the wallet's suggested gas limit or an estimation call. If you set a custom gas limit, make it at least the intrinsic calculation above and add the execution gas the contract needs. For simple ETH transfers, 21,000 is exact and standard; do not go below it. For token transfers, 65,000 to 100,000 is a common limit, though the estimate is safer.",
          "If you are deploying a large contract, check the initcode size and the EIP-3860 cost. Splitting deployment into a factory or smaller contracts can bring the gas limit under the per-transaction cap. On chains other than Ethereum mainnet, the base fees and costs can differ; check the chain's documentation if the error persists with a normal gas limit."
        ],
        "warn": "Do not keep increasing the gas limit blindly if the node rejects the transaction for other reasons. 'Intrinsic gas too low' is specifically about the limit being below the pre-execution cost; read the full RPC error to confirm."
      }
    ],
    "faq": [
      {
        "q": "What is the minimum gas limit for an Ethereum transaction?",
        "a": "21,000 gas for a simple transfer with no data. Any calldata, contract creation, access list or authorization adds to that, so the minimum for a token transfer or contract deployment is higher."
      },
      {
        "q": "Why does my token transfer fail with intrinsic gas too low at 21,000 gas?",
        "a": "Because the transaction carries calldata and calls a contract. The 4-byte function selector, the address and the amount each add calldata gas, and the contract call needs execution gas on top of the 21,000 base. Set a limit around 65,000 to 100,000 or use the wallet estimate."
      },
      {
        "q": "Does 'intrinsic gas too low' cost me any fee?",
        "a": "No. The node rejects the transaction during validation, before it is included in a block. No gas is charged and the nonce is not used. You can simply resubmit with a higher gas limit."
      },
      {
        "q": "What is EIP-7623's floor?",
        "a": "A minimum charge for calldata-heavy transactions introduced to keep large data transactions from being too cheap. It raises the effective gas cost of transactions dominated by calldata; the practical advice is still to use a realistic gas limit or the wallet's estimate."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-intrinsic-gas-21000-erc20-transfer.html",
        "t": "21,000 gas and ERC-20 transfers",
        "d": "What the intrinsic cost covers and why tokens cost more."
      },
      {
        "h": "/qa/crypto-eth-eip-3860-initcode-49152-limit.html",
        "t": "EIP-3860 initcode limit",
        "d": "The extra cost and limit for contract creation data."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "MetaMask gas estimation failed",
        "d": "When the wallet cannot estimate because the call reverts."
      }
    ]
  },
  {
    "slug": "crypto-eth-eip-3860-initcode-49152-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does deploying a large contract fail with 'max initcode size exceeded'?",
    "shortQ": "EIP-3860, activated in Shanghai, limits contract creation initcode to 49,152 bytes (twice the 24,576-byte deployed code limit) and charges 2 gas per 32-byte word of initcode. A contract creation transaction whose initcode is larger is invalid, and a CREATE or CREATE2 with too much initcode aborts. Split the deployment or shrink the constructor and code.",
    "title": "EIP-3860: The 49,152-Byte Initcode Limit and Its Gas | AutoCat",
    "desc": "Ethereum caps contract creation initcode at 49,152 bytes since EIP-3860 and charges 2 gas per 32-byte word. Why large deployments fail and how to split them.",
    "keywords": "eip-3860 initcode limit, max initcode size exceeded, 49152 initcode, contract deployment too large ethereum, initcode word gas 2, max code size 24576, eip-170 code size",
    "lede": "When a contract is created, the transaction carries its initcode: the constructor code plus the runtime bytecode that will be returned. Before Shanghai, initcode had no explicit size limit and the EVM did not charge for scanning it for jump destinations. EIP-3860 introduced a maximum initcode size of 49,152 bytes and a cost of 2 gas per 32-byte word. Deployments that were larger now fail, and even valid deployments pay a small extra cost.",
    "short": [
      {
        "b": "Initcode is capped at 49,152 bytes.",
        "t": "It is twice EIP-170's 24,576-byte deployed code limit, leaving room for constructor code around the runtime bytecode."
      },
      {
        "b": "Each 32-byte word costs 2 gas.",
        "t": "The extra charge covers the node's jump-destination analysis of the initcode before execution."
      },
      {
        "b": "CREATE and CREATE2 are capped too.",
        "t": "A factory contract creating another contract with oversized initcode aborts the creation the same way."
      }
    ],
    "blocks": [
      {
        "h": "The limits that apply to deployment",
        "p": [
          "Two limits interact when you deploy a contract. EIP-170 caps the deployed runtime bytecode at 24,576 bytes. EIP-3860 caps the initcode — the code sent in the creation transaction or CREATE call — at 49,152 bytes, which is twice the runtime limit and allows constructor logic plus the runtime code to fit. Exceeding the initcode limit makes a creation transaction invalid, so the node refuses it before it can be mined.",
          "The initcode word charge is <code>2 * ceil(len(initcode) / 32)</code> gas. It applies to creation transactions and to the CREATE and CREATE2 opcodes. The charge is deducted from the gas available for creation and is charged before the resulting address is computed. A large initcode therefore also reduces the gas available to run the constructor."
        ],
        "table": {
          "head": [
            "Limit",
            "Value",
            "Applies to",
            "Rule"
          ],
          "rows": [
            [
              "EIP-170 deployed code",
              "24,576 bytes",
              "Runtime bytecode stored on chain",
              "Contract creation fails if returned code is larger"
            ],
            [
              "EIP-3860 initcode",
              "49,152 bytes",
              "Creation transaction and CREATE/CREATE2",
              "Invalid or aborted if larger"
            ],
            [
              "EIP-3860 word gas",
              "2 gas per 32 bytes",
              "Initcode size",
              "Added to intrinsic or CREATE gas"
            ],
            [
              "Transaction gas cap",
              "16,777,216 gas",
              "A single transaction",
              "Added by EIP-7825 in Fusaka"
            ]
          ]
        }
      },
      {
        "h": "How to check your deployment size",
        "p": [
          "Compilers report the deployed bytecode size when you build. If the runtime bytecode is close to or over 24,576 bytes, the deployment will fail even if the initcode is under 49,152 bytes. If the constructor plus bytecode exceeds 49,152 bytes, the creation transaction is rejected outright. Check the size before deploying and reduce it if necessary.",
          "Common reasons for large contracts are many functions compiled into one, large default values, long revert strings and embedded data. Turning on the Solidity optimizer or reducing runs can shrink bytecode. Libraries and external contracts can move logic out of the main contract, and a proxy pattern lets you upgrade logic by deploying new implementations separately."
        ],
        "code": {
          "lines": [
            "# Size checks from a compiler artifact",
            "deployedBytecodeSize = (artifact.deployedBytecode.length - 2) / 2   # bytes",
            "initcodeSize = (artifact.bytecode.length - 2) / 2                    # bytes",
            "",
            "require(deployedBytecodeSize <= 24_576, \"runtime code too large\")",
            "require(initcodeSize <= 49_152, \"initcode too large\")",
            "",
            "# EIP-3860 gas for the initcode",
            "initcodeWordGas = 2 * Math.ceil(initcodeSize / 32)"
          ]
        }
      },
      {
        "h": "Fixing a failed large deployment",
        "p": [
          "If the constructor and runtime code exceed the initcode limit, split the contract. A factory can deploy a small contract that delegates to libraries or separate logic contracts. If the runtime code alone is over 24,576 bytes, you need to reduce it: remove unused functions, move logic into libraries or use a proxy with multiple implementation contracts. Simply paying more gas will not overcome either limit because both are consensus caps.",
          "If you are deploying through a factory that takes a bytes blob, remember that the factory's own transaction gas limit and the EIP-3860 charge matter too. A very large initcode passed to CREATE2 is still subject to the 49,152-byte cap and the per-word gas charge. Splitting into multiple smaller contracts is usually the only reliable path."
        ],
        "note": "EIP-3860 is a consensus rule activated in the Shanghai upgrade. A node that accepts a creation transaction with oversized initcode would reject the block; raising the gas limit does not work around it."
      }
    ],
    "faq": [
      {
        "q": "What is the maximum contract size on Ethereum?",
        "a": "The deployed runtime bytecode is limited to 24,576 bytes by EIP-170. The initcode used to create the contract is limited to 49,152 bytes by EIP-3860, which gives room for constructor code around the runtime code."
      },
      {
        "q": "Why is initcode limited to twice the contract size?",
        "a": "EIP-3860 set the initcode limit at 2 times MAX_CODE_SIZE so a normal deployment can carry constructor code plus the runtime code. It also bounds the cost of the jump-destination analysis the node must perform on the initcode."
      },
      {
        "q": "What error does exceeding the limit produce?",
        "a": "A creation transaction with initcode over 49,152 bytes is invalid and the node rejects it with a max initcode size error. CREATE or CREATE2 with oversized initcode aborts that creation call. The transaction may still be mined for other operations but the deployment fails."
      },
      {
        "q": "Does the initcode limit add gas cost?",
        "a": "Yes, 2 gas per 32-byte word of initcode. For a 49,152-byte initcode that is about 3,072 gas, on top of the calldata cost of the creation transaction. It also reduces the gas left for the constructor."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum out-of-gas error",
        "d": "What happens when a deployment or call runs out of gas."
      },
      {
        "h": "/qa/crypto-eth-intrinsic-gas-21000-erc20-transfer.html",
        "t": "Intrinsic gas costs",
        "d": "The 21,000 base and 32,000 creation cost explained."
      },
      {
        "h": "/qa/crypto-eth-block-gas-limit-exceeded-tx.html",
        "t": "Exceeding the block gas limit",
        "d": "The other deployment limit in a single transaction."
      }
    ]
  },
  {
    "slug": "crypto-eth-private-mempool-flashbots-protect",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Mempool",
    "question": "Why doesn't my Ethereum transaction appear in the public mempool?",
    "shortQ": "Many wallets and RPCs send transactions through private order flow such as Flashbots Protect, MEV Blocker or a block builder's private endpoint. Those transactions go directly to builders and validators instead of the public mempool, so block explorers and mempool viewers will not show them until they are included in a block. It is a privacy and MEV-protection feature, not a lost transaction.",
    "title": "Why Your Ethereum Tx Is Not in the Public Mempool | AutoCat",
    "desc": "Private order flow sends Ethereum transactions straight to builders instead of the public mempool. Why they stay invisible until mined and how to check on them.",
    "keywords": "ethereum transaction not in mempool, flashbots protect, private transaction ethereum, mev blocker, ethereum transaction invisible pending, private rpc ethereum, mev sandwich protection",
    "lede": "A public Ethereum transaction sits in a public mempool where anyone can see it before it is mined. Bots watch that mempool for profitable trades to sandwich or front-run, and MEV is the value they extract. Private transaction services route your transaction straight to block builders or validators, bypassing the public mempool. That keeps the transaction invisible to searchers until it is included, which is also why your usual block explorer shows nothing while it is pending.",
    "short": [
      {
        "b": "Private order flow bypasses the public mempool.",
        "t": "Services like Flashbots Protect and MEV Blocker send transactions directly to builders, not to the public gossip network."
      },
      {
        "b": "Invisibility is the feature.",
        "t": "Keeping the transaction away from searchers stops front-running, sandwiching and copy-trading before it confirms."
      },
      {
        "b": "It appears once mined.",
        "t": "Explorers show the transaction when a block includes it; before that, you track it by hash on the private RPC or bundler."
      }
    ],
    "blocks": [
      {
        "h": "How private transactions are routed",
        "p": [
          "Normally a wallet submits a signed transaction to an RPC node, which broadcasts it to peers and it enters the public mempool. A private RPC such as Flashbots Protect receives the signed transaction, simulates it, and forwards it directly to a network of block builders who include it in blocks without ever gossiping it publicly. Some services add a small priority fee or bundle the transaction with a backrun protection.",
          "Other forms of private order flow include MEV Blocker, bloXroute, and wallet-embedded private channels. The common thread is that the transaction is not visible on public mempool.etherscan or a node's public mempool until a builder includes it in a block. On chain, the transaction looks exactly like any other transaction; nothing marks it as private."
        ],
        "table": {
          "head": [
            "Route",
            "Visible in public mempool?",
            "Protected from sandwich?",
            "Where to track it"
          ],
          "rows": [
            [
              "Default wallet RPC",
              "Yes",
              "No",
              "Block explorer pending list"
            ],
            [
              "Flashbots Protect RPC",
              "No, until mined",
              "Yes",
              "Protect dashboard / tx hash status"
            ],
            [
              "MEV Blocker",
              "No or delayed",
              "Yes",
              "Blocker dashboard"
            ],
            [
              "Bundle with a builder",
              "No",
              "Yes, within the bundle",
              "Builder API or explorer after inclusion"
            ]
          ]
        }
      },
      {
        "h": "Checking on a private transaction",
        "p": [
          "The transaction hash is still valid and you can look it up on the private service's status endpoint or dashboard. It will not show in the public pending pool because it never went there. If the private relay includes it in a block, the explorer will show it as a confirmed transaction with the block number and fee. If it has not been included after a while, it may have been dropped by the builder or still waiting.",
          "Private services often only work when you use their RPC endpoint from the beginning. If you signed the transaction and sent it to a normal public RPC, it was broadcast publicly and cannot be un-broadcast. Switching to a private endpoint means setting the wallet's custom RPC to the service before sending, not after."
        ],
        "code": {
          "lines": [
            "# Example: point a wallet or script at a protected RPC",
            "// Instead of https://mainnet.infura.io/v3/<key>",
            "// use a private RPC such as Flashbots Protect:",
            "// https://rpc.flashbots.net",
            "",
            "# Then send the transaction normally; the wallet signs locally",
            "# and submits the raw transaction to that endpoint.",
            "",
            "# Verify inclusion by hash on an explorer once mined:",
            "# eth_getTransactionReceipt(txhash) -> non-null when included"
          ]
        }
      },
      {
        "h": "Trade-offs and pitfalls",
        "p": [
          "Private transactions can take longer to be included if the builder network is not the one producing the next block. Some services have a timeout and fall back to public broadcast, which exposes the transaction to searchers after the timeout. Others refuse transactions that do not pay enough or that revert in simulation. If you see 'transaction not found' while using a private RPC, check the service's status page and give it time.",
          "Private routing protects against front-running but does not make a transaction free or guaranteed. You still pay gas and priority fees, and a private transaction can still revert on chain. For ordinary transfers like ETH sends, private routing matters less; for swaps, NFT mints and anything with slippage, it is the main defense against being sandwiched."
        ],
        "warn": "A private RPC cannot undo a transaction you already broadcast publicly. If you are about to make a trade where MEV matters, switch to the protected endpoint before the transaction is signed and sent."
      }
    ],
    "faq": [
      {
        "q": "Is my private transaction lost if it does not appear on Etherscan?",
        "a": "Not necessarily. Private transactions are not in the public mempool, so Etherscan's pending view cannot show them. Check the private service's dashboard with the tx hash, and look for the transaction on an explorer once it is included in a block."
      },
      {
        "q": "How do I use Flashbots Protect?",
        "a": "Set your wallet's custom RPC for the relevant network to the Flashbots Protect endpoint, or submit the signed raw transaction to that endpoint from your code. The wallet still signs locally; the endpoint only receives the signed transaction and routes it privately."
      },
      {
        "q": "Does a private transaction cost more?",
        "a": "The gas fee is the same market price; the service may add a small fee or require a priority fee. The main benefit is avoiding sandwich and front-running losses, which can be much larger than the small routing cost."
      },
      {
        "q": "Can someone see my transaction before it is mined if I use a private RPC?",
        "a": "Public searchers and the public mempool cannot. The block builders and validators that receive the private transaction can see it, and they are trusted not to leak or front-run it. That trust is why the service's reputation matters."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-mev-sandwich-slippage.html",
        "t": "MEV sandwich attacks",
        "d": "How public mempool exposure lets bots sandwich swaps."
      },
      {
        "h": "/qa/crypto-eth-already-known-raw-transaction.html",
        "t": "eth_sendRawTransaction already known",
        "d": "What the node says when it already has your transaction."
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "Speed up or cancel a pending transaction",
        "d": "What to do when a private transaction is not included in time."
      }
    ]
  },
  {
    "slug": "crypto-eth-already-known-raw-transaction",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · RPC",
    "question": "Why does eth_sendRawTransaction return 'already known'?",
    "shortQ": "'Already known' from eth_sendRawTransaction means the node already has this exact signed transaction in its mempool, so the duplicate is ignored. It is not an error in the transaction; the first broadcast worked. Check eth_getTransactionByHash and wait for a receipt. Related messages like 'nonce too low' and 'replacement transaction underpriced' mean something different, usually that the transaction was already mined or a replacement fee is too low.",
    "title": "eth_sendRawTransaction 'Already Known': What It Means | AutoCat",
    "desc": "Ethereum nodes return 'already known' when a raw transaction is already in the mempool. How it differs from nonce too low and replacement underpriced, and what to do next.",
    "keywords": "already known eth_sendRawTransaction, ethereum already known error, raw transaction duplicate, nonce too low, replacement transaction underpriced, eth_sendrawtransaction error list",
    "lede": "You submit a signed transaction with eth_sendRawTransaction and the node answers 'already known'. The transaction is not broken. The node recognizes the hash and already has the transaction in its mempool, so it ignores the duplicate. The same message is common when a script retries a broadcast or a user clicks send twice. Knowing the handful of eth_sendRawTransaction errors tells you when to wait and when to replace.",
    "short": [
      {
        "b": "'Already known' means in the mempool.",
        "t": "The node has this exact transaction and will not add a duplicate; the first submission is still in progress toward a block."
      },
      {
        "b": "'Nonce too low' means already used.",
        "t": "A transaction with that nonce has already been mined or replaced, so the new bytes are invalid for that account."
      },
      {
        "b": "'Replacement underpriced' means pay more.",
        "t": "A conflicting transaction with the same nonce is pending and your replacement fee is not high enough to replace it."
      }
    ],
    "blocks": [
      {
        "h": "The common eth_sendRawTransaction responses",
        "p": [
          "Nodes validate a raw transaction before adding it to the mempool. A duplicate of a transaction already present returns 'already known' or 'known transaction'. A transaction whose nonce matches one already mined returns 'nonce too low'. A conflicting transaction with the same nonce as a pending one, but a fee too low to replace it, returns 'replacement transaction underpriced'. Other failures include 'insufficient funds for gas * price + value', 'intrinsic gas too low', 'max fee per gas less than block base fee' and 'exceeds block gas limit'.",
          "Each message points to the next action. Already known: wait and monitor. Nonce too low: check the receipt for that nonce, the old transaction is probably mined or was replaced by another. Replacement underpriced: raise the fee by the node's required bump and resend. Insufficient funds: check balance against gasLimit times maxFeePerGas plus value."
        ],
        "table": {
          "head": [
            "Error",
            "Meaning",
            "What to do"
          ],
          "rows": [
            [
              "already known",
              "Transaction is already in this node's mempool",
              "Wait; do not resubmit repeatedly"
            ],
            [
              "nonce too low",
              "A transaction with this nonce is already mined",
              "Check the receipt; the tx likely confirmed or was replaced"
            ],
            [
              "replacement transaction underpriced",
              "Same nonce pending and replacement fee is too low",
              "Increase the fee enough to replace"
            ],
            [
              "max fee per gas less than block base fee",
              "Max fee is below the current base fee",
              "Raise maxFeePerGas"
            ],
            [
              "insufficient funds for gas * price + value",
              "Balance cannot cover worst-case upfront cost",
              "Add ETH or lower gas limit/max fee"
            ]
          ]
        }
      },
      {
        "h": "Confirming the transaction is alive",
        "p": [
          "Call <code>eth_getTransactionByHash(txhash)</code>. If the node returns a transaction object with a pending block number or null block number, the transaction is in the mempool. If it returns null, the node you queried does not know about it, possibly because you submitted to a different node or the transaction was dropped. Once mined, <code>eth_getTransactionReceipt(txhash)</code> returns a receipt with status and the block number.",
          "If the node says 'already known' but the transaction stays pending too long, it may be waiting for a fee to rise or for a nonce ahead of it. Check the sender's nonce and any lower-nonce transactions. The chain where you submitted may also be different from the chain you are checking; verify the chain ID."
        ],
        "code": {
          "lines": [
            "# Monitor a transaction after 'already known'",
            "eth_getTransactionByHash(txhash)     # non-null while pending",
            "eth_getTransactionReceipt(txhash)    # null until mined",
            "eth_getTransactionCount(sender, 'latest')  # compare with tx nonce",
            "",
            "# If it was replaced by a same-nonce tx:",
            "eth_getTransactionCount(sender, 'pending') # next nonce to use"
          ]
        }
      },
      {
        "h": "Why a broadcast can return a duplicate",
        "p": [
          "Wallets and scripts often retry submission when they do not see a receipt quickly, and a retry of the same signed bytes naturally returns already known. A load balancer in front of several RPC nodes can also route the same transaction to a node that already has it. Some tools sign and send a transaction, then send it again through a fallback RPC as a safety measure.",
          "Do not panic and create a new transaction with the same nonce just because of already known. If the original eventually confirms, the replacement competes only if it gets the same nonce; a different nonce could leave you with two transactions. Only replace when you are deliberately speeding up or cancelling, and use the exact same nonce with a higher fee."
        ],
        "note": "Already known is a normal idempotent response, not a consensus error. The transaction hash is deterministic from the signed bytes, so re-sending identical bytes can never create a second payment."
      }
    ],
    "faq": [
      {
        "q": "Is 'already known' an error I need to fix?",
        "a": "No. It means the node already has the transaction in its mempool. Your first submission succeeded. Wait for a receipt and avoid creating a second transaction unless you deliberately want to replace it."
      },
      {
        "q": "What is the difference between 'already known' and 'nonce too low'?",
        "a": "'Already known' means the same transaction is pending in the mempool. 'Nonce too low' means a transaction with that nonce has already been mined or replaced, so the account's next nonce is higher. The first means wait; the second means the old transaction is settled."
      },
      {
        "q": "Why does it say 'replacement transaction underpriced'?",
        "a": "A different transaction with the same nonce is already pending, and the new one pays too little extra fee to replace it. Increase the gas fee (usually the priority fee) above the node's replacement threshold and resend with the same nonce."
      },
      {
        "q": "Can I send the same raw transaction to two different RPCs?",
        "a": "Yes, and it is often wise. The transaction hash is the same, and each node either accepts it or says already known. It cannot be mined twice because it has the same nonce."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-nonce-too-low-already-known-underpriced.html",
        "t": "nonce too low vs already known vs underpriced",
        "d": "The three raw-transaction responses side by side."
      },
      {
        "h": "/qa/crypto-eth-private-mempool-flashbots-protect.html",
        "t": "Why a tx is not in the public mempool",
        "d": "Private order flow and how to track a hidden transaction."
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "MetaMask nonce too low",
        "d": "The wallet-side version of the same problem."
      }
    ]
  },
  {
    "slug": "crypto-eth-max-priority-fee-higher-than-max-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does MetaMask say max priority fee per gas is higher than max fee per gas?",
    "shortQ": "An EIP-1559 transaction requires maxFeePerGas to be at least maxPriorityFeePerGas, because the tip is part of the total fee cap. If you raise the priority fee above the max fee, or set the max fee first and then increase the tip, MetaMask rejects the transaction. Set maxFeePerGas to at least baseFee plus the priority fee, or reset to the wallet's suggested values.",
    "title": "Max Priority Fee Higher Than Max Fee: MetaMask Error Fix | AutoCat",
    "desc": "EIP-1559 requires maxFeePerGas to be greater than or equal to maxPriorityFeePerGas. Why MetaMask throws this error when you edit gas and how to set valid values.",
    "keywords": "max priority fee higher than max fee, metamask gas error, maxPriorityFeePerGas greater than maxFeePerGas, eip-1559 invalid gas values, metamask advanced gas, priority fee max fee difference",
    "lede": "In an EIP-1559 transaction, maxFeePerGas is the ceiling on what you will pay per gas in total, and maxPriorityFeePerGas is the tip inside that ceiling. The protocol treats the tip as part of the max fee, so a tip larger than the ceiling is invalid. MetaMask's advanced gas screen sometimes shows this error when a user edits one field without updating the other, or when a preset or a custom RPC reports a stale base fee.",
    "short": [
      {
        "b": "The tip must fit inside the cap.",
        "t": "An EIP-1559 transaction is invalid if maxPriorityFeePerGas is higher than maxFeePerGas."
      },
      {
        "b": "The cap must also cover the base fee.",
        "t": "For the transaction to be included, maxFeePerGas must be at least the current base fee plus some room for the tip."
      },
      {
        "b": "Fix it by raising max fee or lowering tip.",
        "t": "Set maxFeePerGas to at least 2 x base fee + priority, or press reset to MetaMask's suggested values."
      }
    ],
    "blocks": [
      {
        "h": "Why the protocol requires it",
        "p": [
          "For a type 2 transaction, the effective price is <code>min(maxFeePerGas, baseFee + maxPriorityFeePerGas)</code>. The max fee is the ceiling on the total per-gas payment, and the priority fee is how much of that goes to the validator. If the priority fee exceeded the cap, the validator would have to be paid more than the sender allowed, so the transaction is rejected as malformed.",
          "Wallets also check that maxFeePerGas is at least the current base fee. If the base fee rose after the wallet fetched it, a max fee that was valid a moment ago can be below the new base fee, producing a separate error: max fee per gas less than block base fee."
        ],
        "table": {
          "head": [
            "Field",
            "Role",
            "Constraint"
          ],
          "rows": [
            [
              "maxPriorityFeePerGas",
              "Tip per gas to the validator",
              "Must be <= maxFeePerGas"
            ],
            [
              "maxFeePerGas",
              "Ceiling on total price per gas",
              "Must be >= maxPriorityFeePerGas and >= current base fee"
            ],
            [
              "baseFeePerGas",
              "Protocol-set, burned",
              "Changes every block by up to 12.5%"
            ],
            [
              "effectiveGasPrice",
              "What you actually pay",
              "min(maxFee, baseFee + priority)"
            ]
          ]
        }
      },
      {
        "h": "Fixing the values in MetaMask",
        "p": [
          "Open the advanced gas settings and look at the two numbers. If the priority fee is higher than the max fee, either lower the priority fee or raise the max fee. A simple rule is <code>maxFeePerGas = 2 * currentBaseFee + priorityFee</code>. MetaMask's suggested values already follow this pattern; pressing the reset button to the suggested low, market or aggressive setting clears the error.",
          "If you are trying to cancel or speed up a pending transaction, the wallet prefills the fields from the original. Raising the priority fee to speed it up without raising the max fee can trigger this error. Raise both, or use the wallet's speed-up button so it recalculates the pair together."
        ],
        "code": {
          "lines": [
            "# Reading the current base fee and building a valid pair",
            "base_fee = int(eth_getBlockByNumber('latest').baseFeePerGas, 16)",
            "priority = 2_000_000_000             # 2 gwei tip",
            "max_fee  = base_fee * 2 + priority  # ceiling above base + tip",
            "",
            "# Valid because max_fee >= priority and max_fee >= base_fee:",
            "assert max_fee >= priority",
            "assert max_fee >= base_fee",
            "",
            "# For legacy chains use a type 0 transaction with a single gasPrice"
          ]
        }
      },
      {
        "h": "Other documents and wallets",
        "p": [
          "The same rule applies in every EIP-1559 wallet, though the message wording differs: some say 'max fee per gas cannot be less than max priority fee per gas', others say 'invalid gas values'. Hardware wallets may reject the transaction during signing if the fields violate the rule. A custom RPC or a chain that has not adopted EIP-1559 can also cause errors if the wallet tries to build a type 2 transaction there.",
          "If the error repeats with the wallet's suggested values, check the network. On a chain that does not support EIP-1559, switch the wallet to legacy gas pricing. On a chain with a very low base fee, the minimum priority fee may be higher than the base fee; that is fine as long as maxFeePerGas is set to cover both."
        ],
        "note": "A valid EIP-1559 transaction only needs maxFeePerGas >= maxPriorityFeePerGas and maxFeePerGas >= baseFeePerGas of the block it is included in. Setting max fee higher than needed does not increase your fee unless the base fee rises."
      }
    ],
    "faq": [
      {
        "q": "What should my max fee be relative to the priority fee?",
        "a": "At minimum maxFeePerGas must equal or exceed maxPriorityFeePerGas, and it must also cover the current base fee. A common setting is twice the base fee plus the priority fee to leave room for base fee increases over the next several blocks."
      },
      {
        "q": "Why did this error appear when I used suggested gas?",
        "a": "It can happen if the base fee moved between fetching the suggestion and submitting, or if a custom RPC returned inconsistent values. Press reset to recalculate from the latest block, or refresh the network and try again."
      },
      {
        "q": "Does a higher max fee mean I pay more?",
        "a": "No, unless the base fee rises close to it. You pay the base fee plus your priority fee, capped by the max fee. The max fee is a ceiling that keeps the transaction valid while it waits."
      },
      {
        "q": "How do I fix a stuck transaction with these fields?",
        "a": "Use the wallet's speed-up action, which rebuilds the same transaction with a higher priority fee and a max fee that covers it, or edit both values together with the same nonce. Never set the priority fee above the max fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "maxFeePerGas vs maxPriorityFeePerGas",
        "d": "How the two fields combine into the effective price."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "Max fee below base fee error",
        "d": "What happens when the ceiling is under the current base fee."
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "Cancel or speed up a pending tx",
        "d": "Replacing a transaction with the same nonce."
      }
    ]
  },
  {
    "slug": "crypto-eth-type-2-not-supported-legacy-fallback",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · RPC",
    "question": "Why does my Ethereum transaction fail with 'transaction type not supported'?",
    "shortQ": "The error means the node or chain does not recognize the transaction type you sent. A type 2 (EIP-1559) transaction requires the node to support EIP-1559; older clients or some private chains only accept legacy type 0 transactions with a gasPrice. Either upgrade the node, or switch the wallet to legacy gas pricing and send a type 0 transaction.",
    "title": "'Transaction Type Not Supported': EIP-1559 Fallback Fix | AutoCat",
    "desc": "A node answers 'transaction type not supported' when it cannot process EIP-1559 type 2 or blob type 3 bytes. How to fall back to a legacy transaction and when to upgrade.",
    "keywords": "transaction type not supported, eip-1559 not supported, legacy transaction gasPrice, type 2 transaction rejected, ethereum transaction type 0, chain does not support eip-1559",
    "lede": "Ethereum transactions carry a type byte: type 0 is the original legacy transaction with a single gasPrice, type 2 is the EIP-1559 transaction with max fee and priority fee, type 3 is a blob transaction, and type 4 is a set-code transaction. A node that only understands older types, or a chain that never activated EIP-1559, will reject a newer type immediately. The message 'transaction type not supported' is usually a version or compatibility mismatch rather than a problem with the transaction's contents.",
    "short": [
      {
        "b": "Transaction types are versioned.",
        "t": "Type 0 legacy, type 2 EIP-1559, type 3 blobs and type 4 set-code each require the receiving node to support that type."
      },
      {
        "b": "Older nodes only know type 0.",
        "t": "A pre-London client or a private chain without EIP-1559 will reject a type 2 transaction even if the fees are valid."
      },
      {
        "b": "Fall back to legacy gasPrice.",
        "t": "In the wallet, choose legacy gas pricing so it builds a type 0 transaction, or upgrade the node to a client that supports EIP-1559."
      }
    ],
    "blocks": [
      {
        "h": "Which type each tool needs",
        "p": [
          "Ethereum mainnet and the major EVM chains support type 2 since EIP-1559 activated in London in 2021, and blob type 3 since Dencun in 2024. Private chains, older testnets, custom RPC forks and very old client versions may not. Some hardware wallets and older signing libraries also cannot sign type 2 or later transactions. The error usually comes from the node at eth_sendRawTransaction, not from the wallet.",
          "Blob transactions add another requirement: the node must support EIP-4844 and the network must be a blob-capable chain. Sending a type 3 transaction to a node that does not know type 3 gives the same 'transaction type not supported' error. End users rarely create blob transactions directly; L2 operators do."
        ],
        "table": {
          "head": [
            "Type",
            "Feature",
            "Nodes need",
            "Send when"
          ],
          "rows": [
            [
              "0x0",
              "Legacy gasPrice",
              "Any Ethereum node",
              "Old nodes, private chains, legacy wallets"
            ],
            [
              "0x1",
              "EIP-2930 access list",
              "Berlin fork",
              "Rare; access lists"
            ],
            [
              "0x2",
              "EIP-1559 max fee + priority fee",
              "London fork",
              "Current Ethereum mainnet and major L2s"
            ],
            [
              "0x3",
              "Blobs (EIP-4844)",
              "Dencun fork and blob support",
              "L2 batch posting, specialized tools"
            ],
            [
              "0x4",
              "Set-code EIP-7702",
              "Pectra fork",
              "EIP-7702 delegation transactions"
            ]
          ]
        }
      },
      {
        "h": "Falling back to a legacy transaction",
        "p": [
          "Most wallets have a gas setting or a network-level option for legacy transactions. In MetaMask's advanced gas screen you can switch between EIP-1559 and legacy; choosing legacy produces a type 0 transaction with a single gasPrice. For a script, use the legacy transaction fields instead of maxFeePerGas and maxPriorityFeePerGas. A type 0 transaction is accepted by every Ethereum-compatible node, including ones that predate London.",
          "For a chain that does support EIP-1559, falling back should be a last resort because type 2 is more predictable under fee volatility. For a private or test chain that does not support it, legacy is the only option. Also check the chain ID: a wrong chain ID on a legacy transaction gives an invalid sender or wrong-network error rather than a type error."
        ],
        "code": {
          "lines": [
            "# Legacy (type 0) transaction fields",
            "tx = {",
            "  nonce: await provider.getTransactionCount(sender),",
            "  gasPrice: await provider.getGasPrice(),   // single price",
            "  gasLimit: 21000,",
            "  to: recipient,",
            "  value: amount,",
            "  chainId: 1,",
            "  type: 0",
            "}",
            "",
            "# EIP-1559 (type 2) transaction fields for comparison:",
            "tx2 = { nonce, maxFeePerGas, maxPriorityFeePerGas, gasLimit, to, value, chainId: 1, type: 2 }"
          ]
        }
      },
      {
        "h": "When the problem is not the transaction type",
        "p": [
          "A node that is behind the network or not synced may not know the latest transaction types and return confusing errors. Check that the node is synced and updated. If you are using a public RPC endpoint, try another provider; some endpoints temporarily serve an older client during maintenance. For a self-hosted node, update the client to a version from the relevant fork.",
          "If the error appears on a chain that should support EIP-1559, compare the chain ID and network settings in your wallet. A wallet pointed at the wrong chain, or a custom RPC with an older client, can produce the same message for a perfectly valid transaction."
        ],
        "note": "The type byte is part of the signed transaction. You cannot take the same signature and resubmit it as a different type; switching to legacy means rebuilding and re-signing the transaction with the legacy fields."
      }
    ],
    "faq": [
      {
        "q": "Why does my transaction say type not supported on a testnet?",
        "a": "The testnet client may be older or not have activated the fork that supports the transaction type. Fall back to a legacy type 0 transaction with a gasPrice, or use a testnet that supports the latest forks."
      },
      {
        "q": "Can I resubmit the same signed transaction as legacy?",
        "a": "No. The type byte is part of the signed payload, and a legacy transaction has a different field layout. You have to build and sign a new transaction with the legacy fields."
      },
      {
        "q": "What does the transaction type byte mean?",
        "a": "Type 0 is the original format with gasPrice. Type 1 added access lists. Type 2 is EIP-1559 with max fee and priority fee. Type 3 carries blobs. Type 4 is EIP-7702 set-code. Each type was introduced by a different upgrade, so a node must support that upgrade to accept it."
      },
      {
        "q": "Is a legacy transaction more expensive?",
        "a": "It can behave less predictably during fee spikes because the gasPrice is fixed, and it may overpay or become stuck. On a chain that supports EIP-1559, a type 2 transaction is generally better. Legacy is the compatibility fallback."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-invalid-sender-chain-id-eip155.html",
        "t": "Invalid sender and EIP-155",
        "d": "How legacy and typed transactions encode the chain ID."
      },
      {
        "h": "/qa/crypto-eth-already-known-raw-transaction.html",
        "t": "eth_sendRawTransaction responses",
        "d": "What the node's other broadcast errors mean."
      },
      {
        "h": "/qa/crypto-rpc-chain-id-mismatch-wrong-network.html",
        "t": "RPC chain ID mismatch",
        "d": "How to confirm you are on the network you think you are."
      }
    ]
  },
  {
    "slug": "crypto-eth-invalid-sender-chain-id-eip155",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Signing",
    "question": "Why does a signed Ethereum transaction fail with 'invalid sender' on another chain?",
    "shortQ": "EIP-155 put the chain ID into the signature so a transaction signed for one chain cannot be replayed on another. If the transaction's chain ID does not match the node's chain, or the signature fields v, r and s are malformed, the node cannot recover the sender and answers 'invalid sender'. Sign the transaction for the correct chain ID and check that r and s are in valid low-s form.",
    "title": "Ethereum 'Invalid Sender': Chain ID and EIP-155 Replay | AutoCat",
    "desc": "Ethereum's 'invalid sender' error comes from a bad signature or a chain ID mismatch. How EIP-155 replay protection binds a signature to one chain and how to fix it.",
    "keywords": "ethereum invalid sender, eip-155 chain id, invalid sender error raw transaction, transaction replay another chain, v r s invalid sender, ethereum chain id signing",
    "lede": "An Ethereum transaction carries a signature that lets any node recover the sender's address. If the recovered address comes out as garbage or the signature was made under a different chain ID than the network you sent it to, the node rejects the transaction with 'invalid sender'. EIP-155 added the chain ID to the signed data so that a transaction signed for mainnet is not valid on Arbitrum, Polygon or any other chain. This is replay protection working as intended.",
    "short": [
      {
        "b": "The node recovers the sender from the signature.",
        "t": "A valid signature recovers the address that signed; if recovery yields an invalid address or none, the node returns 'invalid sender'."
      },
      {
        "b": "EIP-155 binds a transaction to one chain.",
        "t": "The chain ID is part of the signed payload, so a transaction signed for chain 1 is invalid on chain 137 or 8453."
      },
      {
        "b": "Fix the chain ID or signature.",
        "t": "Sign with the target network's chain ID, use the correct transaction type fields, and ensure the signature has a valid low s value."
      }
    ],
    "blocks": [
      {
        "h": "How the chain ID enters the signature",
        "p": [
          "For a legacy transaction, EIP-155 changes the <code>v</code> value to <code>chainId * 2 + 35 + yParity</code>. The node reads <code>chainId</code> back from <code>v</code> and includes it in the hash that the signature covers. If <code>v</code> encodes a different chain ID than the node's own, the signature no longer matches and recovery fails or gives a different address.",
          "Typed transactions (type 2 and later) carry a separate <code>chain_id</code> field in the payload. The signature covers that field. Sending a correctly signed transaction from one chain to another node yields the same error, because the chain ID in the transaction does not match the receiving network. Some tools let you set a chain ID explicitly, and using the wrong one is a common cause."
        ],
        "table": {
          "head": [
            "Cause",
            "What the node sees",
            "Fix"
          ],
          "rows": [
            [
              "Chain ID does not match the node",
              "Signature was for a different chain",
              "Sign with the target chain ID"
            ],
            [
              "Wrong transaction type fields",
              "Fields do not form a valid payload",
              "Use the correct encoder for the type"
            ],
            [
              "Malformed r/s or high s",
              "Signature not valid under EIP-2",
              "Re-sign with a compliant signer"
            ],
            [
              "v value wrong for legacy",
              "chainId recovered from v is wrong",
              "Set v = chainId*2 + 35 + yParity"
            ],
            [
              "Sending a mainnet-signed tx to an L2",
              "Chain ID mismatch",
              "Rebuild and sign for the L2 chain ID"
            ]
          ]
        }
      },
      {
        "h": "Common chain IDs",
        "p": [
          "Each EVM network has its own chain ID. Mainnet is 1, Arbitrum One is 42161, Optimism is 10, Base is 8453, Polygon is 137 and BNB Smart Chain is 56. A transaction signed for chain 1 will not be accepted on any of the others, and signing for a testnet chain ID is a frequent mistake when switching between testnets and mainnet.",
          "Wallets normally read the chain ID from the connected RPC and show the current network. Scripts and signing libraries must pass the chain ID explicitly. If you are building raw transactions by hand, confirm the chain ID from <code>eth_chainId</code> before signing; the wrong value produces invalid sender rather than a clear chain mismatch message."
        ],
        "code": {
          "lines": [
            "# Read the chain ID from the RPC before signing",
            "chain_id = int(eth_chainId(), 16)      # e.g. 1, 10, 137, 42161, 8453",
            "",
            "# Legacy EIP-155 v value",
            "v = chain_id * 2 + 35 + y_parity",
            "",
            "# Type 2 transaction payload includes chain_id directly:",
            "0x02 || rlp([chain_id, nonce, max_priority_fee_per_gas, max_fee_per_gas,",
            "              gas_limit, to, value, data, access_list, y_parity, r, s])"
          ]
        }
      },
      {
        "h": "Replay protection and cross-chain bridges",
        "p": [
          "EIP-155's chain ID in the signature is what stops someone from taking a transaction you signed on one chain and replaying it on another where the same account has a balance. Without chain binding, a transaction that sent ETH on a forked chain could be replayed on the original chain or vice versa. Typed transactions keep the same protection with an explicit chain ID field.",
          "Cross-chain bridges do not replay your signed transaction on the destination chain. They lock or burn tokens on the source and the bridge protocol mints or releases on the destination, with its own validation. So you never need to sign the same nonce on two chains for a bridge; you send one transaction to the bridge contract on the source chain."
        ],
        "note": "If you use a hardware wallet or a signing tool, check the network on the device before confirming. The device signs the chain ID the request gave it, and a mismatched network is only caught when the node rejects the transaction."
      }
    ],
    "faq": [
      {
        "q": "How do I fix an 'invalid sender' error?",
        "a": "Confirm the chain ID with eth_chainId on the RPC you are submitting to and sign the transaction with that value. Check that you are using the right transaction type encoder and that the signature has a valid low-s value. Rebuild and re-sign; editing a signed transaction is not possible."
      },
      {
        "q": "Can I use the same signed transaction on another EVM chain?",
        "a": "No. EIP-155 and the chain ID field in typed transactions bind the signature to one chain. A mainnet-signed transaction is invalid on Base, Arbitrum or Polygon, and attempting it produces invalid sender or a chain mismatch."
      },
      {
        "q": "What is the EIP-155 v value?",
        "a": "For legacy transactions, v is computed as chainId * 2 + 35 + yParity. It encodes both the chain ID and the parity bit of the signature, replacing the pre-EIP-155 v values of 27 and 28."
      },
      {
        "q": "Does a bridge send my signed transaction to another chain?",
        "a": "No. A bridge takes a transaction on the source chain that locks or burns tokens, and its own validators or contracts handle the destination side. You sign on the source chain only, with the source chain ID."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-type-2-not-supported-legacy-fallback.html",
        "t": "Transaction type not supported",
        "d": "When the node does not understand the transaction type you sent."
      },
      {
        "h": "/qa/crypto-rpc-chain-id-mismatch-wrong-network.html",
        "t": "RPC chain ID mismatch",
        "d": "How to check the network your RPC is serving."
      },
      {
        "h": "/qa/crypto-ethereum-address-bad-checksum-invalid.html",
        "t": "Invalid Ethereum address or checksum",
        "d": "Another signing input the node checks before accepting a transaction."
      }
    ]
  },
  {
    "slug": "crypto-eth-estimate-gas-vs-eth-call-revert",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · RPC",
    "question": "Why does eth_estimateGas fail with 'execution reverted' when my transaction would succeed?",
    "shortQ": "eth_estimateGas simulates the transaction and binary-searches for the smallest gas limit that succeeds, using default fields if you leave them out. If the transaction needs a different sender or msg.value, the block state changed, or the estimate is run against 'latest' instead of 'pending', the simulation can revert even though your real transaction would pass. Send the same from, value, data and block as the real transaction, or set an explicit gas limit and simulate with eth_call.",
    "title": "Why eth_estimateGas Reverts When eth_call Succeeds | AutoCat",
    "desc": "eth_estimateGas runs a binary search over gas limits with defaults that can differ from your transaction. Why it fails while eth_call passes and how to make the estimate match.",
    "keywords": "eth_estimateGas execution reverted, estimateGas fails but call succeeds, eth_estimateGas vs eth_call, gas estimation revert, metamask gas estimation failed, estimateGas from value",
    "lede": "eth_estimateGas looks like a simple simulation, but it does more. It runs the transaction and searches for a gas limit that makes it succeed, and it fills in defaults for any field you omit — often <code>from</code> becomes a zero or random address, <code>value</code> becomes zero and the block defaults to latest. If the real transaction depends on a sender balance, an approval done in an earlier transaction, a particular block or a value, the estimate can revert even though the actual transaction would work.",
    "short": [
      {
        "b": "estimateGas fills in defaults.",
        "t": "Omitted from, value or gas price are replaced with defaults, which can make a payable or access-controlled call revert."
      },
      {
        "b": "It binary-searches for a gas limit.",
        "t": "The node simulates with different gas limits; a transaction that needs more gas than the search upper bound fails the estimate."
      },
      {
        "b": "Block state and timing differ.",
        "t": "An estimate on 'latest' sees a different state than the block where your transaction lands, especially when another transaction is pending."
      }
    ],
    "blocks": [
      {
        "h": "How estimateGas differs from eth_call",
        "p": [
          "eth_call executes the call and returns its return value or revert data, using the gas limit you provide or a default. eth_estimateGas executes the call repeatedly to find the lowest gas limit that succeeds, and it returns that number. When you omit a field, the node chooses a default: eth_call commonly uses the zero address as sender and zero value, while estimateGas may use the same or a different default. Either way, a contract that checks <code>msg.sender</code>, <code>msg.value</code> or a balance can behave differently from your real transaction.",
          "The block tag matters too. By default both calls run against <code>latest</code>. If another transaction in the mempool would change the state first, the estimate may run against the old state. Some wallets pass <code>pending</code> or set the from and value fields to match your transaction to avoid this. An estimate can also fail if the transaction needs more gas than the binary search's upper bound, though the node usually allows up to the block gas limit."
        ],
        "table": {
          "head": [
            "Field",
            "Default if omitted",
            "How it changes the result"
          ],
          "rows": [
            [
              "from",
              "Often the zero address",
              "Contracts checking msg.sender or allowance revert"
            ],
            [
              "value",
              "0",
              "Payable checks requiring ETH fail"
            ],
            [
              "data",
              "0x",
              "Calls the fallback instead of your function"
            ],
            [
              "block",
              "latest",
              "State may not include a pending transaction"
            ],
            [
              "gas",
              "Node's search range",
              "Very expensive calls can exceed the search cap"
            ]
          ]
        }
      },
      {
        "h": "Making the estimate match the transaction",
        "p": [
          "Pass the exact fields your transaction will carry: <code>from</code>, <code>to</code>, <code>value</code>, <code>data</code> and, if relevant, the block tag. That gives the simulation the same sender, value and state. If the transaction depends on approval set in a previous transaction, run the estimate after the approval is mined or simulate both calls against the same block.",
          "When the estimate still fails but you believe the transaction is valid, simulate it with eth_call against a higher gas limit to see whether it executes successfully and what gas it uses. Some tools report the gas used by an eth_call if you set a high gas limit. You can then set a manual gas limit with a buffer above that usage. For a wallet error like MetaMask's gas estimation failure, this is the standard debugging path."
        ],
        "code": {
          "lines": [
            "# Estimate with the same fields as the real transaction",
            "eth_estimateGas({",
            "  from: sender,",
            "  to: contract,",
            "  value: \"0x0\",",
            "  data: encodedCalldata,",
            "  // optional: block: 'pending'",
            "})",
            "",
            "# If it reverts, simulate with eth_call and a high gas limit",
            "eth_call({ from: sender, to: contract, value: \"0x0\", data: encodedCalldata },",
            "         \"latest\", { gas: \"0x1e8480\" })   # 2,000,000 gas",
            "",
            "# If eth_call succeeds, set gasLimit = estimated gas * 1.2 or more"
          ]
        }
      },
      {
        "h": "When the estimate really means a revert",
        "p": [
          "If eth_call with the same fields also reverts, the transaction is likely to fail on chain too. Decode the revert data to find the reason: a slippage check, an expired deadline, an approval missing, a zero balance or an arithmetic panic. Fix the underlying condition rather than raising the gas limit.",
          "A transaction that is valid in the current state can still fail by the time it is mined if the state changes, which is why DeFi apps set a <code>deadline</code> and a slippage tolerance. The estimate is based on a snapshot; the node that includes the transaction sees the state at that block. That gap is not an estimate bug, it is the nature of a system where other transactions run first."
        ],
        "note": "eth_estimateGas returns the gas needed for the call to succeed, not always the gas it will use. Wallets add a buffer, commonly 10 to 30 percent, and the unused gas is not charged."
      }
    ],
    "faq": [
      {
        "q": "Why does estimateGas revert while eth_call succeeds?",
        "a": "They use different defaults and gas handling. eth_call executes with a gas limit you supply and returns the revert data or result, while estimateGas binary-searches for a working gas limit and may use different defaults for from and value. If the missing fields cause a revert in one simulation but not the other, the estimate looks wrong."
      },
      {
        "q": "What does MetaMask's 'gas estimation failed' mean?",
        "a": "MetaMask simulated the transaction and the call reverted or could not be estimated. It usually shows the revert reason in the details. Check the decoded error with the contract ABI, or simulate the call yourself with eth_call to find the failing condition."
      },
      {
        "q": "Should I set the gas limit manually?",
        "a": "Only if you have simulated the transaction successfully and know the gas it needs. Set it above the simulated usage with a buffer. A limit that is too low can cause an out-of-gas failure and cost the full limit; a limit that is high enough only reserves more upfront."
      },
      {
        "q": "Does the block tag matter for estimateGas?",
        "a": "Yes. Estimating against latest ignores pending transactions, which matters when an approval or another state change is still in the mempool. Wallets sometimes estimate against pending or after the prior transaction confirms to get an accurate result."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "MetaMask gas estimation failed",
        "d": "What the wallet error means and how to find the revert."
      },
      {
        "h": "/qa/crypto-eth-revert-custom-error-selector-decode.html",
        "t": "Decode revert data",
        "d": "Turn the revert hex into a readable custom error."
      },
      {
        "h": "/qa/crypto-rpc-evm-eth-call-succeeds-tx-fails.html",
        "t": "eth_call passes but the transaction fails",
        "d": "Why a simulation can differ from the real transaction."
      }
    ]
  },
  {
    "slug": "crypto-eth-block-gas-limit-exceeded-tx",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does my transaction fail with 'exceeds block gas limit'?",
    "shortQ": "A block can only contain transactions whose gas limit fits within the block's gas limit and within the per-transaction cap. Since Fusaka the default block limit is 60,000,000 gas and a single transaction's gas limit cannot exceed 16,777,216 gas (EIP-7825). If your deployment or call sets a gas limit above that, the node rejects it with 'exceeds block gas limit'. Split the work into multiple transactions or reduce the gas it needs.",
    "title": "Ethereum 'Exceeds Block Gas Limit' Error Explained | AutoCat",
    "desc": "Ethereum rejects a transaction whose gas limit is above the block limit or the 16,777,216 per-transaction cap. Why it happens and how to split large deployments.",
    "keywords": "exceeds block gas limit, ethereum block gas limit 60 million, eip-7825 transaction gas limit cap, transaction gas limit too high, contract deployment gas limit error, block gas limit exceeded",
    "lede": "Ethereum's block gas limit is the total amount of gas a single block can execute. A transaction's gas limit cannot exceed that number, and since Fusaka a separate protocol rule caps any one transaction at 16,777,216 gas. If you set a gas limit above either ceiling, the node refuses the transaction before it reaches a block. The error most often appears when deploying a large contract or when a dApp sets a very generous gas limit.",
    "short": [
      {
        "b": "The block limit is shared by all transactions.",
        "t": "A block can hold at most its gas limit worth of work, which is 60,000,000 gas by default after Fusaka."
      },
      {
        "b": "A single transaction is capped at 16,777,216.",
        "t": "EIP-7825 caps one transaction's declared gas limit at 2^24 gas, even if the block limit is higher."
      },
      {
        "b": "Split large work into several transactions.",
        "t": "Deploy contracts in smaller pieces, batch operations, or use a factory and smaller contracts to stay under the caps."
      }
    ],
    "blocks": [
      {
        "h": "The two ceilings on a transaction",
        "p": [
          "Before Fusaka, the rule was simple: a transaction's gas limit could not exceed the block gas limit, which was 30 million for a long time. Fusaka raised the default block gas limit to 60,000,000 and added EIP-7825, which makes a transaction with a declared gas limit above 16,777,216 gas invalid. The smaller of the two ceilings applies to any single transaction, and the block can still hold multiple transactions up to their own limits.",
          "The block gas limit is not fixed forever. Validators can adjust it by roughly 1/1024 per block and client defaults change at forks. The transaction cap is a protocol constant. A transaction that declares a gas limit above the current block limit or the per-transaction cap is rejected immediately with 'exceeds block gas limit' or a similar invalid-transaction message."
        ],
        "table": {
          "head": [
            "Limit",
            "Value",
            "Scope",
            "Changed by"
          ],
          "rows": [
            [
              "Block gas limit",
              "60,000,000 gas default since Fusaka",
              "Total gas used by all txs in a block",
              "Validators and client defaults"
            ],
            [
              "Transaction gas cap",
              "16,777,216 gas (2^24)",
              "One transaction's declared gas limit",
              "EIP-7825 protocol constant"
            ],
            [
              "Intrinsic gas",
              "21,000+ per transaction",
              "Minimum for a transaction to be valid",
              "Protocol rules"
            ],
            [
              "Contract runtime size",
              "24,576 bytes",
              "Deployed code",
              "EIP-170"
            ]
          ]
        }
      },
      {
        "h": "What to do about a large deployment or call",
        "p": [
          "If deployment needs more gas than the cap, split the contract. Use libraries for shared logic, deploy multiple smaller contracts and call them from a coordinator, or use a proxy whose implementation can be upgraded separately. A contract constructor with loops over many items should be refactored into multiple initialization transactions. Even with 60 million block gas, a single transaction cannot go above 16.8 million gas.",
          "For a transaction that calls an existing contract with a large batch, reduce the batch size or split it across transactions. A wallet or tool that suggests a huge gas limit above the cap is likely mis-estimating because the simulation failed; check the actual gas used by a smaller successful call and scale from there. If the transaction is already rejected, no gas is charged and the nonce is unchanged."
        ],
        "code": {
          "lines": [
            "# Check the current block limit and a recent transaction's usage",
            "block = eth_getBlockByNumber('latest', false)",
            "block_gas_limit = int(block.gasLimit, 16)   # e.g. 60,000,000",
            "",
            "# A valid single transaction must satisfy:",
            "tx.gasLimit <= min(block_gas_limit, 16_777_216)",
            "",
            "# A simple ETH transfer uses exactly 21,000; a contract call",
            "# should use a realistic estimate with a small buffer, not the cap."
          ]
        }
      },
      {
        "h": "Why setting a huge gas limit does not help",
        "p": [
          "A high gas limit does not make a transaction succeed if the underlying work exceeds what one transaction can do; it only declares how much the sender is willing to pay. The protocol caps the declaration. Some users try to set the limit to the block limit to avoid out-of-gas errors, but the node rejects any value above the per-transaction cap and may also reject a value above the current block limit.",
          "A sensible gas limit is the estimate plus a modest buffer. That protects against unexpected changes in the execution path while staying far below any cap. If a call uses most of the cap, it is a sign the operation should be split into smaller pieces, not a reason to raise the limit further."
        ],
        "warn": "A transaction rejected for exceeding the gas limit never enters a block, so no fee is charged. If you are not sure why it failed, read the full RPC error rather than repeatedly resubmitting with a larger limit."
      }
    ],
    "faq": [
      {
        "q": "What is the Ethereum block gas limit now?",
        "a": "The Fusaka upgrade set the default block gas limit to 60,000,000 gas. Validators can still adjust it gradually, so read the latest block's gasLimit to know the current value."
      },
      {
        "q": "Why is a transaction capped separately from the block?",
        "a": "EIP-7825 caps a single transaction at 16,777,216 gas (2^24) to bound the worst-case work any one transaction can demand and protect against denial-of-service as block limits rise. Multiple transactions can share the rest of the block."
      },
      {
        "q": "How do I deploy a contract that needs more gas than the cap?",
        "a": "Split it. Move logic into libraries or separate contracts, deploy smaller pieces, and initialize them over multiple transactions. A factory can deploy a contract through CREATE2 in its own transaction. You cannot raise the per-transaction cap by paying more gas."
      },
      {
        "q": "Why did my wallet suggest a gas limit above 16 million?",
        "a": "The wallet probably failed to estimate the gas accurately and set a high fallback number. That transaction will be rejected. Find the actual gas usage from a smaller call or explorer data and set a realistic limit with a buffer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-eip-3860-initcode-49152-limit.html",
        "t": "EIP-3860 initcode limit",
        "d": "The separate 49,152-byte cap on contract creation code."
      },
      {
        "h": "/qa/crypto-eth-base-fee-formula-block-adjustment.html",
        "t": "How the base fee uses the gas limit",
        "d": "The target is half the block gas limit."
      },
      {
        "h": "/qa/crypto-eth-intrinsic-gas-too-low-error.html",
        "t": "Intrinsic gas too low",
        "d": "The opposite error: a gas limit below the minimum."
      }
    ]
  },
  {
    "slug": "crypto-eth-erc20-approve-swap-gas-difference",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why do an ERC-20 approval and a swap cost such different amounts of gas?",
    "shortQ": "An ERC-20 approval usually changes a single allowance storage slot and emits an Approval event, so it costs roughly 45,000 to 50,000 gas. A swap calls a router and one or more pools, moves tokens through transfer, updates reserves or ticks, mints or burns liquidity and emits several events, so it can use 120,000 to 300,000 gas or more. Gas follows the number of storage reads and writes a call performs.",
    "title": "ERC-20 Approve vs Swap Gas Costs Explained | AutoCat",
    "desc": "Why an ERC-20 approve costs around 46,000 gas while a swap costs six figures: storage writes, token transfers, pool math and event logs.",
    "keywords": "erc20 approve gas cost, swap gas cost ethereum, why is approve 46000 gas, erc20 approval gas limit, uniswap swap gas, approve gas vs swap gas, ethereum token approval gas",
    "lede": "A token approval and a token swap both look like one button, but they do very different work on the EVM. Approving a spender writes one allowance value in a storage slot and emits one event. Swapping reads pool state, executes token transfers, updates reserves or concentrated-liquidity ticks, sometimes collects fees and emits multiple logs. Every storage access and every call adds gas, which is why the estimates differ by a factor of three or more.",
    "short": [
      {
        "b": "Approval changes one allowance slot.",
        "t": "An ERC-20 approve writes the allowance mapping and emits an Approval event, plus a token call and calldata."
      },
      {
        "b": "A swap touches pools and tokens.",
        "t": "The router transfers your tokens in, updates one or more pools, sends the output token to you and emits several events."
      },
      {
        "b": "Gas follows storage and calls.",
        "t": "Cold reads, non-zero storage writes and external calls are the expensive parts; a swap does many more of them than an approval."
      }
    ],
    "blocks": [
      {
        "h": "Where an approval's gas goes",
        "p": [
          "An <code>approve(spender, amount)</code> call carries a 4-byte selector plus the spender address and amount in calldata, then runs the token contract. The contract reads the owner's allowance slot for the spender and writes the new value. If the old allowance is zero, writing a new non-zero value costs 20,000 gas; if it is already non-zero, changing it costs 5,000. Reading a cold slot adds 2,100 gas, and emitting the Approval event adds log gas.",
          "That adds up to a typical range of 45,000 to 50,000 gas for the first approval to a new spender. Approving an amount over an existing non-zero allowance is cheaper because the slot is already warm and non-zero. Some tokens require the allowance to be reset to zero before setting a new value (USDT on Ethereum is the well-known case), which is why a second approval can cost two transactions."
        ],
        "table": {
          "head": [
            "Part of approval",
            "Approx gas",
            "Note"
          ],
          "rows": [
            [
              "Intrinsic transaction cost",
              "21,000",
              "Base for any transaction"
            ],
            [
              "Calldata",
              "about 1,000",
              "Selector, spender and amount"
            ],
            [
              "Cold storage read",
              "2,100",
              "First touch of the allowance slot"
            ],
            [
              "Storage write",
              "20,000 first time / 5,000 update",
              "Zero to non-zero is more expensive"
            ],
            [
              "Approval log",
              "about 1,500-2,000",
              "Event with topics and data"
            ],
            [
              "Typical total",
              "46,000-50,000",
              "Varies by token implementation"
            ]
          ]
        }
      },
      {
        "h": "Where a swap's gas goes",
        "p": [
          "A swap typically starts at a router contract. The router calls <code>transferFrom</code> on the input token to pull your tokens into the pool, then calls the pool, which needs to determine the amount out, transfer the output token to you and update its own state. In a constant-product pool, the reserve storage slots are updated; in a concentrated-liquidity pool, the swap crosses tick ranges, updates a tick and position state and can touch many more storage slots. Each token transfer is another contract call with its own storage reads and writes.",
          "On top of that, the swap emits events: pool Swap, token Transfer events for both tokens, and router events. If the swap wraps or unwraps ETH, a deposit or withdrawal call is added. That is why a simple swap estimate is often around 120,000 to 200,000 gas and a multi-hop or concentrated-liquidity swap can exceed 300,000. The more tokens and pools involved, the higher the cost."
        ],
        "ul": [
          "<b>Token transfer in.</b> transferFrom reads allowance and balances and writes two balances.",
          "<b>Pool math and state.</b> Reserves or ticks are read and written; concentrated liquidity can touch several ticks.",
          "<b>Token transfer out.</b> Another balance read and write and a Transfer event.",
          "<b>Events.</b> Pool Swap plus token Transfer logs add gas but are usually a small share."
        ]
      },
      {
        "h": "Keeping approval and swap costs down",
        "p": [
          "Approvals can be reused: an approval with an unlimited amount or a large amount avoids a new approval transaction for each trade, at the cost of trusting the spender with that allowance. Limit approvals to the amount you need if you prefer. Tokens that support EIP-2612 permit let you combine the approval into a signature attached to the swap, saving a whole transaction and its 21,000 base gas.",
          "For swaps, using a router that supports multi-hop in one transaction saves base gas versus doing several swaps. Setting a realistic gas limit from the estimate avoids paying for an out-of-gas failure, and avoiding tiny swaps when fees are high prevents gas from eating the value. A failed swap still costs its gas, so check the slippage and deadline settings before submitting."
        ],
        "note": "An approval to a spender you have used before costs less than the first approval to that spender because the storage slot is already non-zero. The savings come from the non-zero to non-zero write being 5,000 instead of 20,000 gas."
      }
    ],
    "faq": [
      {
        "q": "Why does an ERC-20 approval cost about 46,000 gas?",
        "a": "It pays the 21,000 intrinsic cost, about 1,000 for calldata, a cold storage read of the allowance slot and a storage write of 20,000 if the allowance was zero, plus the Approval event. The exact total depends on the token contract and whether the slot was already non-zero."
      },
      {
        "q": "Why is a swap so much more expensive than an approval?",
        "a": "A swap performs multiple token transfers, updates pool reserves or ticks, and emits several events. Each of those reads and writes storage, and the pool math can touch many slots in a concentrated-liquidity pool. Gas is charged for all of that work."
      },
      {
        "q": "Can I avoid the approval transaction?",
        "a": "Some tokens support EIP-2612 permit, which lets you sign an approval off chain and include it in the swap transaction. Aggregators may also use Permit2 or other signature-based approvals. The swap still costs gas, but you save the separate approval transaction."
      },
      {
        "q": "Why do I need to reset USDT approval to zero first?",
        "a": "USDT on Ethereum is an older token implementation that reverts when changing an allowance from one non-zero value to another non-zero value. Setting it to zero first and then to the new amount avoids the revert. Newer tokens usually allow direct changes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "Why USDT needs a zero approval first",
        "d": "The allowance behavior that requires two transactions."
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "EIP-2612 permit signatures",
        "d": "Approving with a signature instead of a separate transaction."
      },
      {
        "h": "/qa/crypto-eth-sstore-20000-new-slot-cold-warm.html",
        "t": "Why a new storage slot costs 20,000 gas",
        "d": "The storage pricing behind approval and swap gas."
      }
    ]
  },
  {
    "slug": "crypto-eth-base-fee-floor-7-wei-zero",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Can Ethereum's base fee drop to zero when the network is empty?",
    "shortQ": "No. EIP-1559 sets a protocol minimum base fee of 7 wei. When blocks are below the gas target, the base fee falls by up to 12.5% per block but is clamped at 7 wei, so an empty network cannot make the base fee zero. It can still get far cheaper than a gwei: starting from 1 gwei, roughly 155 consecutive empty blocks bring it down to the floor.",
    "title": "Ethereum Base Fee Floor: Why It Never Reaches Zero | AutoCat",
    "desc": "Ethereum's EIP-1559 base fee bottoms out at 7 wei, not zero. How the floor works, how fast an empty chain decays toward it, and why the protocol sets it.",
    "keywords": "ethereum base fee zero, base fee minimum 7 wei, eip-1559 base fee floor, min base fee ethereum, empty block base fee, base fee decay 12.5",
    "lede": "The EIP-1559 formula lets the base fee fall when blocks are below their gas target. It falls by 12.5% per block at most, compounding downward. A reasonable guess would be that an idle network eventually reaches zero and transactions become free. The protocol does not allow that: the base fee is clamped at a minimum of 7 wei per gas, so even an empty chain keeps a tiny reserve price on block space.",
    "short": [
      {
        "b": "The minimum base fee is 7 wei.",
        "t": "When the downward adjustment would push the base fee below 7 wei, the protocol stops at 7 wei per gas."
      },
      {
        "b": "Empty blocks lower it 12.5% each.",
        "t": "A completely empty block reduces the next base fee by one-eighth; from 1 gwei it takes about 155 blocks to reach the floor."
      },
      {
        "b": "The floor is tiny in ETH terms.",
        "t": "At 7 wei per gas, a 21,000-gas transfer costs 147,000 wei, a fraction of a billionth of an ETH."
      }
    ],
    "blocks": [
      {
        "h": "Why a floor exists",
        "p": [
          "A zero base fee would let anyone fill blocks with free transactions, creating a cheap denial-of-service vector and allowing state growth at no cost. A small positive floor keeps the base fee meaningful as a minimum price while making ordinary transactions extremely cheap when the network is idle. The value 7 wei is defined in EIP-1559 and implemented in clients such as geth as a protocol constant.",
          "The floor also keeps the fee market well-defined: if the base fee could be zero, the effective price would depend only on priority fees and the update formula would need special handling at zero. Clamping at 7 wei keeps the multiplicative update stable."
        ],
        "table": {
          "head": [
            "Starting base fee",
            "Empty blocks to reach 7 wei",
            "Approximate time at 12 s blocks"
          ],
          "rows": [
            [
              "100 gwei",
              "about 190 blocks",
              "about 38 minutes"
            ],
            [
              "1 gwei",
              "about 155 blocks",
              "about 31 minutes"
            ],
            [
              "0.1 gwei",
              "about 132 blocks",
              "about 26 minutes"
            ],
            [
              "100 wei",
              "about 23 blocks",
              "about 5 minutes"
            ]
          ]
        }
      },
      {
        "h": "The floor in practice",
        "p": [
          "On Ethereum mainnet the base fee rarely approaches 7 wei because blocks usually carry some transactions, but on L2s with EIP-1559-style fee markets and low demand it can sit near its minimum for long periods. The L2 may also use a different minimum base fee, so read the chain's own parameters. On mainnet, a base fee of 0.01 gwei or lower means block space is essentially free apart from the priority fee a validator wants.",
          "Even at the floor, a transaction still needs a valid maxFeePerGas of at least the base fee and a priority fee to be attractive. Wallets usually set a small tip of 0.1 to 1 gwei, which at that point dominates the fee. A transaction with a zero priority fee can technically be included but risks waiting behind any other transaction that pays a tip."
        ],
        "code": {
          "lines": [
            "# Downward clamp of the EIP-1559 base fee",
            "MIN_BASE_FEE = 7          # wei (EIP-1559 constant)",
            "decrease = base_fee * delta // target // 8",
            "next_base_fee = max(base_fee - decrease, MIN_BASE_FEE)",
            "",
            "# Example: an empty block at 100 wei",
            "base_fee = 100",
            "decrease = 100 * 1 // 8          # 12",
            "next_base_fee = max(100 - 12, 7) # 88 wei"
          ]
        }
      },
      {
        "h": "Base fee versus priority fee when it is tiny",
        "p": [
          "When the base fee is near its floor, the priority fee is most of what you pay. A 21,000 gas transfer with a 0.001 gwei tip costs about 21,000 gwei, or 0.000021 ETH, almost all of it tip. Users who set both max fee and priority fee very low can find their transaction delayed even in an empty network because validators prefer transactions with a positive tip.",
          "The 7 wei floor is not a price target; it is a minimum. On days of high demand the base fee can be thousands of times higher. The floor only matters when blocks are under the target for many consecutive blocks, and its practical effect is to keep the fee formula from collapsing to zero."
        ],
        "note": "Post-Fusaka, blob gas has its own minimum fee of 1 wei per blob gas and its own market. The 7 wei floor described here applies to the execution base fee."
      }
    ],
    "faq": [
      {
        "q": "What is the minimum Ethereum base fee?",
        "a": "7 wei per gas under EIP-1559. The downward adjustment of the base fee is clamped at this value, so it never reaches zero even on an empty chain."
      },
      {
        "q": "How long does an empty chain take to lower the base fee?",
        "a": "Each block lowers it by at most 12.5%, compounding. From 1 gwei, roughly 155 consecutive empty blocks, about half an hour of blocks, bring it down to the 7 wei floor."
      },
      {
        "q": "Is gas free if the base fee is 7 wei?",
        "a": "Almost. A 21,000 gas transfer pays 147,000 wei of base fee, a negligible amount of ETH. The priority fee you set is then the bigger cost if you want fast inclusion."
      },
      {
        "q": "What about the blob base fee floor?",
        "a": "Blob gas has a separate minimum of 1 wei per blob gas. It is also affected by EIP-7918, which bounds the blob base fee relative to execution cost. It is a different market from the execution base fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-base-fee-formula-block-adjustment.html",
        "t": "How the base fee is calculated",
        "d": "The EIP-1559 formula and the 12.5% per-block limit."
      },
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "Max fee vs priority fee",
        "d": "Why the tip dominates when the base fee is tiny."
      },
      {
        "h": "/qa/crypto-eth-blob-gas-price-excess-blob-gas-formula.html",
        "t": "Ethereum blob gas price formula",
        "d": "The separate blob fee market and its 1 wei minimum."
      }
    ]
  },
  {
    "slug": "crypto-eth-wei-gwei-gas-fee-conversion",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "How do I convert a gas price in gwei into the actual fee in ETH?",
    "shortQ": "Multiply the gas used by the price per gas in wei, then divide by 10^18 to get ETH. One gwei is 10^9 wei, so a 21,000 gas transfer at 20 gwei costs 21,000 x 20 gwei = 420,000 gwei = 0.00042 ETH. For EIP-1559 transactions the price per gas is the base fee plus priority fee, capped by maxFeePerGas.",
    "title": "Gwei to ETH Fee Calculation: gasUsed x Gas Price | AutoCat",
    "desc": "Convert gas used and a gwei gas price into an ETH fee: wei, gwei and ETH units, a worked transfer example, and how to use the receipt's effectiveGasPrice.",
    "keywords": "gwei to eth calculator, gas fee formula, gas used times gas price, convert gwei to eth, ethereum fee calculation, wei gwei eth units, effective gas price receipt",
    "lede": "Ethereum prices gas in wei, the smallest unit of ETH, while wallets and explorers show gas prices in gwei for readability. The fee you pay is the gas used multiplied by the price per gas. Converting between the units is simple arithmetic, but the field names in a wallet and a receipt can be confusing: gas limit is not gas used, and max fee is not what you pay. The receipt's gasUsed and effectiveGasPrice give the exact charge.",
    "short": [
      {
        "b": "1 gwei equals 10^9 wei.",
        "t": "1 ETH is 10^18 wei, so 1 gwei is 0.000000001 ETH; a gas price in gwei is a billion wei."
      },
      {
        "b": "Fee = gas used x price per gas.",
        "t": "Multiply the gas used by the base fee plus priority fee (in wei), then divide by 10^18 to get ETH."
      },
      {
        "b": "Use the receipt for the real number.",
        "t": "A receipt's gasUsed multiplied by effectiveGasPrice is exactly what was charged; the pre-send estimate may differ."
      }
    ],
    "blocks": [
      {
        "h": "The units",
        "p": [
          "Ethereum amounts are stored as wei, and 1 ETH equals 1,000,000,000,000,000,000 wei (10^18). A gwei is 10^9 wei, or one-billionth of an ETH. Gas prices are usually quoted in gwei because wei numbers would be long, and the base fee is often a few gwei to tens of gwei on mainnet. Gas limits and gas used are plain integers, not currency units.",
          "The fee formula is <code>gasUsed * effectiveGasPrice</code> in wei. For an EIP-1559 transaction, the effective gas price is <code>min(maxFeePerGas, baseFeePerGas + maxPriorityFeePerGas)</code>. A legacy transaction uses its single gasPrice. The gas limit only caps how much gas the transaction may use and how much is reserved upfront; it is not the amount charged."
        ],
        "table": {
          "head": [
            "Unit",
            "Value in wei",
            "Typical use"
          ],
          "rows": [
            [
              "wei",
              "1",
              "Protocol accounting, base fee at the floor"
            ],
            [
              "gwei",
              "10^9",
              "Gas prices and base fee shown in wallets"
            ],
            [
              "ETH",
              "10^18",
              "Balances and transaction fees"
            ],
            [
              "gas",
              "not a currency",
              "Work units; gasUsed x price = wei"
            ],
            [
              "blob gas",
              "separate unit",
              "131,072 blob gas per blob at blobBaseFee"
            ]
          ]
        }
      },
      {
        "h": "Worked examples",
        "p": [
          "A plain ETH transfer uses 21,000 gas. If the block's base fee is 18 gwei and your priority fee is 2 gwei, the effective price is 20 gwei. The fee is 21,000 × 20 gwei = 420,000 gwei = 0.00042 ETH. If the transfer was sent with a maxFeePerGas of 50 gwei, that ceiling did not matter because the base fee plus tip was only 20 gwei.",
          "An ERC-20 transfer using 48,000 gas at the same 20 gwei costs 960,000 gwei = 0.00096 ETH. A swap using 180,000 gas at 25 gwei costs 4,500,000 gwei = 0.0045 ETH. A blob transaction adds blob gas: for example 1 blob × 131,072 blob gas × a 2 wei blob base fee, which is tiny next to execution gas."
        ],
        "code": {
          "lines": [
            "gas_used = 21000",
            "base_fee_gwei = 18",
            "priority_gwei = 2",
            "",
            "effective_wei = (base_fee_gwei + priority_gwei) * 10**9   # 20 gwei",
            "fee_wei = gas_used * effective_wei                          # 420,000 gwei",
            "fee_eth = fee_wei / 10**18                                  # 0.00042 ETH",
            "",
            "# From a receipt (hex quantities):",
            "gasUsed = int(receipt['gasUsed'], 16)",
            "effGasPrice = int(receipt['effectiveGasPrice'], 16)",
            "exact_fee_eth = gasUsed * effGasPrice / 10**18",
            "",
            "# Blob part:",
            "blob_fee_wei = int(receipt['blobGasUsed'], 16) * int(receipt['blobGasPrice'], 16)"
          ]
        }
      },
      {
        "h": "Common conversion mistakes",
        "p": [
          "Multiplying the gas limit by the max fee gives the upfront balance requirement, not the fee. At 100,000 gas limit and 50 gwei max fee, that is 0.005 ETH reserved; if the transaction used 48,000 gas at 20 gwei effective, the actual fee is 0.00096 ETH. Comparing the two and concluding the wallet overcharged is a common confusion.",
          "Another mistake is mixing units: using a gwei gas price with wei math without multiplying by 10^9, or dividing by 10^9 instead of 10^18. In a script, keep all amounts in wei as big integers and convert to gwei or ETH only for display. JavaScript numbers lose precision for large wei values, so use BigInt or a decimal library."
        ],
        "note": "Explorers usually show the fee in ETH and also give the gas price in gwei and the gas used. You can verify the displayed fee by multiplying those two numbers and converting."
      }
    ],
    "faq": [
      {
        "q": "How much is 1 gwei in ETH?",
        "a": "1 gwei is 10^9 wei, which is 0.000000001 ETH. If the gas price is 20 gwei, that is 0.00000002 ETH per gas."
      },
      {
        "q": "How do I calculate the fee from gas used and gas price?",
        "a": "Multiply gas used by the price per gas in wei. For example 21,000 gas at 20 gwei: 21,000 x 20,000,000,000 wei = 420,000,000,000,000 wei = 0.00042 ETH."
      },
      {
        "q": "Why does my wallet show a fee based on the gas limit?",
        "a": "Wallets show a maximum or upfront cost based on gasLimit x maxFeePerGas before sending. The actual charge uses gasUsed x effectiveGasPrice, which is usually much lower. Check the receipt for the real number."
      },
      {
        "q": "How do blob fees convert?",
        "a": "Blob fees use blobGasUsed and blobGasPrice rather than the execution gas fields. Multiply blobGasUsed by blobGasPrice in wei and divide by 10^18 for ETH, then add it to the execution fee from the same receipt."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-intrinsic-gas-21000-erc20-transfer.html",
        "t": "Why a transfer costs 21,000 gas",
        "d": "Where each gas unit in a transaction goes."
      },
      {
        "h": "/qa/crypto-eth-upfront-balance-check-pending-lock.html",
        "t": "Why a pending tx locks more ETH",
        "d": "The difference between the upfront reserve and the real fee."
      },
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "Effective gas price explained",
        "d": "How base fee, tip and max fee combine before the conversion."
      }
    ]
  },
  {
    "slug": "crypto-eth-blob-sidecar-missing-rejected",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Blobs",
    "question": "Why does a blob transaction fail with 'blob sidecar not found' or get rejected?",
    "shortQ": "A type 3 blob transaction is not just the execution payload; it needs its blob sidecar — the blob data, KZG commitments and proofs — to be gossiped and made available to the network. If a client receives the transaction without the matching sidecar, or the sidecar's commitments do not match the transaction's blob versioned hashes, it is rejected. Blob transactions are normally built by L2 batchers, not by end users.",
    "title": "Ethereum Blob Sidecar Missing: Why a Blob Tx Is Rejected | AutoCat",
    "desc": "Blob transactions carry data outside the execution payload. A missing or mismatched blob sidecar, wrong commitments or an unsupported node causes a blob transaction to be rejected.",
    "keywords": "blob sidecar not found, ethereum blob transaction rejected, eip-4844 blob sidecar, kzg commitment blob proof, type 3 transaction rejected, blob versioned hash, blob transaction validation",
    "lede": "EIP-4844 split a blob transaction into two parts. The execution transaction in the block carries only references called blob versioned hashes. The actual blob data, together with KZG commitments and proofs, travels beside it as a blob sidecar. A node validates that the sidecar matches the versioned hashes in the transaction and that the blobs are available. If the sidecar is missing or malformed, the transaction cannot be accepted or a block carrying it is invalid.",
    "short": [
      {
        "b": "The blob data is not inside the transaction.",
        "t": "The execution payload contains versioned hashes; the blob data, KZG commitments and proofs arrive in a separate sidecar."
      },
      {
        "b": "The sidecar must match exactly.",
        "t": "Each commitment hashes to one of the versioned hashes in the transaction, and the proofs must verify for the blob data."
      },
      {
        "b": "Normal wallets do not send blob txs.",
        "t": "Blob transactions are used by rollup operators to post data. If your tool creates one, it must support the sidecar format and a node that supports EIP-4844."
      }
    ],
    "blocks": [
      {
        "h": "What a blob transaction includes",
        "p": [
          "A type 3 transaction has the usual fields plus a <code>maxFeePerBlobGas</code> and a list of <code>blobVersionedHashes</code>. The hashes are <code>0x01</code> followed by the last 31 bytes of the SHA-256 hash of a KZG commitment. On its own the transaction does not contain the data. The sender also publishes blob sidecars containing the blob data, the KZG commitments and the KZG proofs for each blob.",
          "When a node receives the transaction, it checks that the number of sidecars matches the number of versioned hashes and that each commitment hashes to its versioned hash, and it validates the KZG proofs against the blob. Consensus clients verify that the blob data is available and gossip the columns or sidecars. If any part is missing or mismatched, the node rejects the transaction or block."
        ],
        "table": {
          "head": [
            "Part",
            "Size",
            "Where it lives",
            "Validation"
          ],
          "rows": [
            [
              "Blob data",
              "4096 field elements (128 KiB)",
              "Sidecar / data column",
              "Must match KZG commitment and proof"
            ],
            [
              "KZG commitment",
              "48 bytes",
              "Transaction versioned hash reference + sidecar",
              "SHA-256 gives the versioned hash"
            ],
            [
              "KZG proof",
              "48 bytes",
              "Sidecar",
              "Verifies the blob opens to the commitment"
            ],
            [
              "Versioned hash",
              "32 bytes",
              "Inside the type 3 transaction",
              "Must match commitment hash"
            ],
            [
              "Blob gas",
              "131,072 per blob",
              "Transaction accounting",
              "Paid at blobBaseFee"
            ]
          ]
        }
      },
      {
        "h": "Common rejection reasons",
        "p": [
          "A 'blob sidecar not found' or 'blob transaction missing sidecar' error means the node received the transaction but not the data. This can happen with a custom tool that broadcasts only the raw execution payload or an RPC that does not support the sidecar wrapper. Another rejection is a mismatch: a versioned hash does not correspond to any commitment, or the proof fails. That usually points to a bug in the blob builder.",
          "A node that has not implemented EIP-4844 rejects type 3 transactions as an unsupported type. After Fusaka, EIP-7594 also limits a single blob transaction to 6 blobs and changes data availability to columns; a client or tool built for the older sidecar-only format may need updating. On mainnet, end users almost never create blob transactions themselves; they see blob fees through the L2's own batch transactions."
        ],
        "ul": [
          "<b>Use a blob-aware library.</b> Send the transaction with its sidecars, not just the execution payload.",
          "<b>Check the versioned hashes.</b> Each one must be the 0x01 versioned hash of a KZG commitment in the sidecar.",
          "<b>Check node support.</b> The RPC or beacon node must run a version that supports EIP-4844 and the current fork.",
          "<b>Stay under the per-transaction blob limit.</b> EIP-7594 caps one blob transaction at 6 blobs."
        ]
      },
      {
        "h": "What happens to blobs after inclusion",
        "p": [
          "Blob data is temporary. Consensus clients keep blobs for a retention period of about 18 days (4096 epochs) and then prune them. The execution layer only stores the versioned hashes in the block and the receipt, so an L2 that loses its blob data after the retention window cannot recover it from Ethereum. That is why rollups rely on the data during the window and why the blob fee market and availability checks matter.",
          "Blob gas is charged separately from execution gas in the receipt: <code>blobGasUsed</code> and <code>blobGasPrice</code>. A blob transaction that fails execution still pays its blob fee if it is included in a block with the blobs attached; the blobs are part of the block's data, not conditional on the call's success."
        ],
        "note": "For an end user, a failed L2 transaction with a blob fee message is a rollup batch problem. The rollup operator must rebuild and resubmit the batch with valid sidecars or a higher maxFeePerBlobGas."
      }
    ],
    "faq": [
      {
        "q": "What is a blob sidecar?",
        "a": "The bundle containing the blob data, its KZG commitments and the KZG proofs that accompanies a blob transaction. The execution transaction only carries the versioned hashes; the sidecar makes the data available to the network."
      },
      {
        "q": "Do normal Ethereum transactions have blob sidecars?",
        "a": "No. Only type 3 blob transactions use sidecars. A normal ETH transfer or ERC-20 swap has no blobs and pays no blob gas."
      },
      {
        "q": "Why does my L2 transaction say blob not found or blob fee too low?",
        "a": "Your L2 transaction is bundled by the rollup operator into a blob transaction on L1. If the blob fee rises above the batch's max fee or the batch's blob data has a problem, the L2 may retry or delay. You cannot fix the blob sidecar yourself; wait for the operator to resubmit."
      },
      {
        "q": "How long are blobs stored?",
        "a": "About 18 days, or 4096 epochs, on Ethereum consensus clients. After that the blob data is pruned and only the versioned hashes remain in the execution layer. Rollups must ensure their data is available within that window."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-blob-gas-price-excess-blob-gas-formula.html",
        "t": "How blob gas price is calculated",
        "d": "The exponential fee formula that prices blob space."
      },
      {
        "h": "/qa/crypto-eth-blob-target-max-bpo-schedule.html",
        "t": "Blob target and max per block",
        "d": "How many blobs a block can carry after BPO2."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Blob fee spike on L2 transactions",
        "d": "Why an L2 batch fails when blob fees jump."
      }
    ]
  },
  {
    "slug": "crypto-eth-peer-das-eip-7594-data-availability",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Blobs",
    "question": "What is PeerDAS (EIP-7594), and how does it change Ethereum blob data availability?",
    "shortQ": "PeerDAS, activated in Fusaka on 3 December 2025, extends each blob with 1D erasure coding and splits the data into 128 columns that are gossiped on separate subnets. Each node custodies a small set of columns, at least 4 and at least 8 with validators, and samples at least 8 columns per slot to check availability. A node with any 64 columns can reconstruct the whole data matrix, so nodes no longer download every blob.",
    "title": "PeerDAS (EIP-7594): Data Availability Sampling Explained | AutoCat",
    "desc": "PeerDAS splits blobs into 128 erasure-coded columns. Nodes custody a few columns, sample 8 per slot and can reconstruct data from any 64, enabling more blobs per block.",
    "keywords": "peerDAS eip-7594, ethereum data availability sampling, fusaka peerdas, blob columns 128, custody requirement 4, samples per slot 8, peer das explained",
    "lede": "Before PeerDAS, every Ethereum consensus node had to download and store every blob to know the data was available. That put a hard ceiling on how many blobs a block could carry. PeerDAS changes the network's data layer: each blob is erasure-coded and split into 128 columns, nodes subscribe to a deterministic subset of column subnets, and each node samples a handful of columns per slot to verify availability. Because any half of the columns can rebuild the data, the network gets availability guarantees without every node downloading everything.",
    "short": [
      {
        "b": "Blobs are split into 128 columns.",
        "t": "Each blob is extended with erasure coding and divided into 128 cells per column across all blobs in a block."
      },
      {
        "b": "Nodes custody and sample a subset.",
        "t": "A node custodies at least 4 columns (at least 8 with validators) and samples at least 8 columns each slot to check data availability."
      },
      {
        "b": "Any 64 columns reconstruct the data.",
        "t": "If a node holds at least half of the 128 columns, it can rebuild the full data matrix and re-gossip missing columns."
      }
    ],
    "blocks": [
      {
        "h": "How the column network works",
        "p": [
          "PeerDAS extends the blob with one-dimensional erasure coding and divides it into <code>CELLS_PER_EXT_BLOB = 128</code> columns. Each column is gossiped on its own subnet. A node's node ID determines a random-looking set of custody groups, so different nodes keep different columns and the whole network holds all 128 among them. A node samples at least 8 columns per slot, requesting them from peers if they do not arrive on the subscribed subnets.",
          "If all sampled columns arrive and their KZG proofs verify, the node concludes the data is available. If a node holds at least 64 of the 128 columns, it can reconstruct the entire matrix and serve the columns it reconstructed. Supernodes, which must custody all 128 columns, continually heal gaps in the network."
        ],
        "table": {
          "head": [
            "Parameter",
            "Value",
            "Meaning"
          ],
          "rows": [
            [
              "NUMBER_OF_COLUMNS",
              "128",
              "Erasure-coded columns per extended blob matrix"
            ],
            [
              "SAMPLES_PER_SLOT",
              "8",
              "Minimum columns sampled each slot for availability"
            ],
            [
              "CUSTODY_REQUIREMENT",
              "4",
              "Minimum custody groups a plain node keeps"
            ],
            [
              "With validators",
              "at least 8, one per 32 ETH",
              "More validators mean more custody"
            ],
            [
              "Supernode threshold",
              "4,096 ETH combined balance",
              "Must custody all 128 columns"
            ],
            [
              "Reconstruction threshold",
              "64 columns (50%)",
              "Enough to rebuild the full data matrix"
            ]
          ]
        }
      },
      {
        "h": "Why PeerDAS made more blobs possible",
        "p": [
          "Without PeerDAS, every node's bandwidth grew with every blob. PeerDAS lets a regular node download only a fraction of the data (roughly 1/8 of each block's extended data at the initial parameters) while still being able to verify availability probabilistically. Because the columns are spread by node ID across the network, the chance that all data exists somewhere is extremely high even though no single node downloads all of it.",
          "That reduced bandwidth per node is what allowed the blob target and maximum to increase after Fusaka: BPO1 moved the schedule to 10/15 and BPO2 to 14/21. PeerDAS also added a limit of 6 blobs per single blob transaction, enforced by clients, so one transaction cannot monopolize a block's blob space."
        ],
        "code": {
          "lines": [
            "# PeerDAS in one slot (simplified)",
            "extended blobs -> 128 columns (each column has a cell per blob)",
            "node_id -> custody_groups (at least 4, or at least 8 with validators)",
            "samples = get_custody_groups(node_id, max(8, custody_group_count))",
            "",
            "if all sampled columns arrive and KZG proofs verify:",
            "    data_available = True",
            "if columns_held >= 64:",
            "    reconstruct_full_matrix()   # rebuild missing columns",
            "    gossip_reconstructed_columns()"
          ]
        }
      },
      {
        "h": "What PeerDAS does and does not change for users",
        "p": [
          "For an end user on Ethereum or an L2, the visible effect is more blob capacity and lower L2 data costs, with no change to how you send a transaction. For node operators, disk and bandwidth behavior changed: consensus clients now store and serve only the columns in their custody groups, and validator nodes custody more columns in proportion to their validators' balance.",
          "PeerDAS does not remove the need for data availability checks. Blob data is still pruned after about 18 days, and rollups still need to ensure their data is retrievable within the window. The erasure coding trades per-node data for a probabilistic availability check that becomes exponentially more certain with each sampled column."
        ],
        "note": "PeerDAS is a consensus-layer networking change from EIP-7594, activated on 3 December 2025 in Fusaka. It works with the execution-layer blob fee market from EIP-4844 and the EIP-7918 reserve price."
      }
    ],
    "faq": [
      {
        "q": "When did PeerDAS go live?",
        "a": "It activated with the Fusaka upgrade on Ethereum mainnet on 3 December 2025. The first blob-parameter-only fork, BPO1, followed on 9 December 2025, and BPO2 on 7 January 2026."
      },
      {
        "q": "Does PeerDAS make blob data unavailable to regular nodes?",
        "a": "No, it makes availability verifiable by sampling. A node samples at least 8 columns per slot and checks KZG proofs, and the full data is held across the network by the custody groups. Any node with half the columns can reconstruct everything."
      },
      {
        "q": "What is a supernode in PeerDAS?",
        "a": "A node whose validators hold a combined balance of at least 4,096 ETH. Supernodes must subscribe to all 128 column subnets and custody all columns, and they repeatedly reconstruct and re-gossip data to heal gaps."
      },
      {
        "q": "Why limit a blob transaction to 6 blobs?",
        "a": "EIP-7594 introduced a limit of 6 blobs per transaction so a single transaction cannot take up all the blob space of a block, preserving room for other transactions and for predictable block construction."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-blob-target-max-bpo-schedule.html",
        "t": "Blob target and max after BPO2",
        "d": "The blob schedule enabled by PeerDAS."
      },
      {
        "h": "/qa/crypto-eth-blob-gas-price-excess-blob-gas-formula.html",
        "t": "Blob gas price formula",
        "d": "The fee market that prices the new blob capacity."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Blob fee spike on L2 transactions",
        "d": "How blob capacity shows up in L2 fees."
      }
    ]
  },
  {
    "slug": "crypto-eth-erc4337-userop-gas-fields",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "What do verificationGasLimit, callGasLimit and preVerificationGas mean in ERC-4337?",
    "shortQ": "An ERC-4337 UserOperation has three main gas limits. verificationGasLimit covers the account's validateUserOp, optionally the factory that deploys the account and the paymaster's validation. callGasLimit covers the execution of your callData. preVerificationGas compensates the bundler for calldata and fixed overhead before execution. Plus maxFeePerGas and maxPriorityFeePerGas price the gas.",
    "title": "ERC-4337 UserOperation Gas Fields Explained | AutoCat",
    "desc": "verificationGasLimit, callGasLimit, preVerificationGas, paymasterPostOpGasLimit and fee fields in an ERC-4337 UserOperation, with a worked example.",
    "keywords": "erc-4337 useroperation gas fields, verificationGasLimit, callGasLimit, preVerificationGas, paymasterPostOpGasLimit, entrypoint v0.7 gas, account abstraction gas estimate",
    "lede": "In ERC-4337, a smart account's transaction is a UserOperation processed by an EntryPoint contract and a bundler. Because the bundler pays the gas upfront and is reimbursed by the account's deposit, the UserOperation has to declare enough gas for each phase. The three key limits are verificationGasLimit for validation, callGasLimit for execution and preVerificationGas for the calldata and bundler overhead. EntryPoint v0.7 adds paymasterPostOpGasLimit for paymaster execution after the call.",
    "short": [
      {
        "b": "verificationGasLimit pays for validation.",
        "t": "It covers validateUserOp on the smart account, account deployment through the factory if needed, and paymaster validation."
      },
      {
        "b": "callGasLimit pays for execution.",
        "t": "It covers the account's callData — the actual transfer, swap or contract call — after validation succeeds."
      },
      {
        "b": "preVerificationGas pays the bundler's overhead.",
        "t": "It compensates for calldata size, fixed EntryPoint overhead and bundler transaction costs that fall outside EVM gas limits."
      }
    ],
    "blocks": [
      {
        "h": "The gas fields in a UserOperation",
        "p": [
          "A UserOperation has two fee fields, <code>maxFeePerGas</code> and <code>maxPriorityFeePerGas</code>, like an EIP-1559 transaction, plus per-phase gas limits. <code>verificationGasLimit</code> is the gas available for the validation phase: the smart account's signature verification, any factory deployment for a new account and the paymaster's stake and signature checks. <code>callGasLimit</code> is the gas available for the execution phase after validation.",
          "EntryPoint v0.7 splits paymaster gas into <code>paymasterVerificationGasLimit</code> and <code>paymasterPostOpGasLimit</code>. The first covers the paymaster's validation in the verification phase; the second covers its postOp execution after the user's call. <code>preVerificationGas</code> is not an EVM call limit but a reimbursement for the calldata bytes, the EntryPoint fixed overhead and the bundler's own transaction cost."
        ],
        "table": {
          "head": [
            "Field",
            "Phase",
            "What it covers",
            "Typical mistake"
          ],
          "rows": [
            [
              "verificationGasLimit",
              "Validation",
              "validateUserOp, factory deploy, paymaster validation",
              "Too low for first transaction with account deployment"
            ],
            [
              "callGasLimit",
              "Execution",
              "The user's callData on the smart account",
              "Too low for a swap or multi-call"
            ],
            [
              "preVerificationGas",
              "Bundler overhead",
              "Calldata, fixed EntryPoint cost, bundler transaction",
              "Too low and the bundler rejects the UserOperation"
            ],
            [
              "paymasterVerificationGasLimit",
              "Validation (v0.7)",
              "Paymaster validation logic",
              "Omitted when using a paymaster"
            ],
            [
              "paymasterPostOpGasLimit",
              "Post-execution (v0.7)",
              "Paymaster postOp logic",
              "Omitted with a paymaster"
            ],
            [
              "maxFeePerGas / maxPriorityFeePerGas",
              "Fee price",
              "EIP-1559 style fee ceilings",
              "Too low during base fee spikes"
            ]
          ]
        }
      },
      {
        "h": "How the phases consume gas",
        "p": [
          "The EntryPoint runs the validation phase first: it calls validateUserOp on the smart account, deploys the account via the factory if the initCode is present, and validates the paymaster if one is used. If the gas used in this phase exceeds verificationGasLimit or the paymaster limits, the UserOperation fails during validation. That is common on the very first transaction of a new account, where deployment gas is included in verificationGasLimit.",
          "After validation, the execution phase runs the smart account's call to the target. The gas available is callGasLimit. If the execution runs out of gas, the transaction fails and the account still pays for the validation and the execution gas used up to the failure, just like a reverted Ethereum transaction. The EntryPoint reimburses the bundler from the account's prefund and refunds any unused deposit."
        ],
        "code": {
          "lines": [
            "// A UserOperation (EntryPoint v0.7) gas fields in outline",
            "{",
            "  sender: smartAccount,",
            "  nonce,",
            "  callData: encodedCall,",
            "  callGasLimit: 200_000n,",
            "  verificationGasLimit: 150_000n,",
            "  preVerificationGas: 60_000n,",
            "  maxFeePerGas: 40_000_000_000n,",
            "  maxPriorityFeePerGas: 2_000_000_000n,",
            "  paymaster: paymasterAddress,               // optional",
            "  paymasterVerificationGasLimit: 80_000n,     // v0.7 with paymaster",
            "  paymasterPostOpGasLimit: 60_000n,           // v0.7 with paymaster",
            "  signature",
            "}"
          ]
        }
      },
      {
        "h": "Estimating and fixing failures",
        "p": [
          "Bundlers and SDKs estimate the three limits by simulating the UserOperation. If a UserOperation is rejected with a gas error, compare the reported gas used for each phase with the limit you set. First-time account deployment is the most common cause of a verification gas failure: add the factory deployment gas to verificationGasLimit, or send a no-op first transaction so the account exists.",
          "For an execution failure, raise callGasLimit based on the inner call's estimate. For 'preVerificationGas too low' errors, raise preVerificationGas or let the bundler's helper compute it from the operation size. Overpaying limits is not charged in full; unused gas is refunded, but the account must have a deposit large enough to cover the maximum prefund for the bundler to accept the operation."
        ],
        "note": "ERC-4337 gas accounting is done by the EntryPoint contract, not by an ordinary Ethereum transaction. The bundler wraps one or more UserOperations in a regular transaction and pays the L1 gas upfront, then is reimbursed from the EntryPoint deposit."
      }
    ],
    "faq": [
      {
        "q": "What is verificationGasLimit in ERC-4337?",
        "a": "The gas limit for the validation phase of a UserOperation: the smart account's validateUserOp, any factory deployment of the account, and paymaster validation. If validation uses more than this limit, the operation fails."
      },
      {
        "q": "What is callGasLimit?",
        "a": "The gas limit for the execution phase after validation. It covers the smart account's callData, such as a token transfer or a swap. It is separate from the verification gas because the EntryPoint needs to know how much gas validation can take before execution starts."
      },
      {
        "q": "What is preVerificationGas?",
        "a": "A reimbursement to the bundler for costs outside the EVM gas limits: the calldata of the operation, fixed EntryPoint overhead and the bundler's own transaction costs. If it is set too low, the bundler refuses the UserOperation as unprofitable."
      },
      {
        "q": "Why does my first UserOperation fail with a verification gas error?",
        "a": "A new account needs to be deployed by its factory during validation, and that deployment consumes gas inside verificationGasLimit. Add the deployment gas to the limit or have the SDK estimate it with the initCode included."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-erc4337-aa21-didnt-pay-prefund.html",
        "t": "ERC-4337 AA21 didn't pay prefund",
        "d": "What the EntryPoint's prefund check means and how to fix it."
      },
      {
        "h": "/qa/crypto-eth-intrinsic-gas-21000-erc20-transfer.html",
        "t": "Ethereum intrinsic gas",
        "d": "The regular transaction gas model for comparison."
      },
      {
        "h": "/qa/crypto-eth-eip-7702-authorization-gas-cost.html",
        "t": "EIP-7702 authorization gas",
        "d": "The other account-abstraction path that gives EOAs code."
      }
    ]
  },
  {
    "slug": "crypto-eth-eip-7702-authorization-gas-cost",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "What does an EIP-7702 authorization cost in gas?",
    "shortQ": "A type 4 set-code transaction adds 25,000 gas per authorization tuple (PER_EMPTY_ACCOUNT_COST) to its intrinsic gas, charged for every tuple whether it is valid or duplicated. Processing a tuple refunds 12,500 gas (PER_EMPTY_ACCOUNT_COST minus PER_AUTH_BASE_COST) when the authority account already exists, and resolving a delegation to a cold account costs 2,600 gas.",
    "title": "EIP-7702 Authorization Gas: 25,000 per Tuple Explained | AutoCat",
    "desc": "EIP-7702 type 4 transactions charge 25,000 gas per authorization tuple, refund 12,500 for existing accounts, and add cold delegation access costs of 2,600 gas.",
    "keywords": "eip-7702 gas cost, 25000 authorization tuple, PER_EMPTY_ACCOUNT_COST, PER_AUTH_BASE_COST, set code transaction gas, type 4 transaction gas, 7702 delegation cost",
    "lede": "EIP-7702 lets an externally owned account delegate its code to a contract by attaching an authorization list to a type 4 transaction. Every authorization tuple carries a signature from the authority, and the transaction pays for each tuple upfront. The gas schedule charges 25,000 gas per tuple in intrinsic gas, refunds part of it when the account already exists, and bills delegated code access like any other account access. The rules are in the EIP's gas cost section and apply from Pectra onward.",
    "short": [
      {
        "b": "25,000 gas per authorization.",
        "t": "Each tuple in the authorization list adds PER_EMPTY_ACCOUNT_COST, 25,000 gas, to the intrinsic cost of the transaction."
      },
      {
        "b": "Existing accounts are partly refunded.",
        "t": "If the authority account is not empty, processing the tuple refunds 25,000 minus the 12,500 base auth cost."
      },
      {
        "b": "Delegation access costs like an account read.",
        "t": "Accessing a cold account during delegated code resolution adds 2,600 gas; a warm access is 100 gas."
      }
    ],
    "blocks": [
      {
        "h": "The EIP-7702 gas constants",
        "p": [
          "The type 4 transaction inherits the EIP-2930 intrinsic gas: 21,000 base plus calldata costs of 4 or 16 gas per byte and access list costs of 2,400 per address and 1,900 per storage key. On top of that it adds <code>PER_EMPTY_ACCOUNT_COST * len(authorization_list)</code>, where <code>PER_EMPTY_ACCOUNT_COST</code> is 25,000. The sender pays for all tuples regardless of whether they are valid or duplicated.",
          "During processing, a tuple whose authority account already exists adds a refund of <code>PER_EMPTY_ACCOUNT_COST - PER_AUTH_BASE_COST</code> = 12,500 gas to the refund counter. The base cost of processing an authorization is 12,500 gas. Accessing a cold account during delegation resolution costs the EIP-2929 cold account read cost of 2,600 gas, while a warm access costs 100 gas. These are subject to the normal refund cap from EIP-3529."
        ],
        "table": {
          "head": [
            "Item",
            "Gas",
            "When"
          ],
          "rows": [
            [
              "Type 4 base + calldata",
              "21,000 + calldata + access list",
              "Every set-code transaction"
            ],
            [
              "Authorization tuple (upfront)",
              "25,000 each",
              "Each tuple in authorization_list"
            ],
            [
              "Auth base cost",
              "12,500",
              "Cost of processing a tuple"
            ],
            [
              "Refund for existing authority",
              "12,500 (25,000 - 12,500)",
              "Authority account already has balance or nonce"
            ],
            [
              "Cold delegation account access",
              "2,600",
              "First access to a delegated account target"
            ],
            [
              "Warm delegation account access",
              "100",
              "Subsequent access in the same transaction"
            ]
          ]
        }
      },
      {
        "h": "A worked example",
        "p": [
          "Suppose a type 4 transaction carries one authorization tuple and calls the delegated account. The intrinsic cost starts at 21,000 plus calldata plus 25,000 for the tuple. If the authority account already exists, processing the tuple adds 12,500 to the refund counter. When the call accesses a cold delegated account, add 2,600 gas for the cold read; further accesses are 100 gas.",
          "If the authority account is empty, there is no refund and it costs the full 25,000 gas to create the delegation. Because a sender pays for every tuple even if it fails validation, a transaction with many invalid tuples wastes their full 25,000 each. Clients and wallets should verify each authorization signature and nonce before including it."
        ],
        "code": {
          "lines": [
            "# EIP-7702 intrinsic gas for one authorization",
            "base = 21_000",
            "calldata_cost = 4 * zero_bytes + 16 * nonzero_bytes",
            "access_list_cost = 2400 * addresses + 1900 * storage_keys",
            "auth_count = len(authorization_list)",
            "",
            "intrinsic = base + calldata_cost + access_list_cost + 25_000 * auth_count",
            "",
            "# Refund when the authority account is not empty",
            "refund = 12_500 if authority_exists else 0",
            "",
            "# Delegated account access in execution",
            "cold_access = 2_600   # first access to delegated target",
            "warm_access = 100     # later accesses"
          ]
        }
      },
      {
        "h": "Why the tuple is charged upfront",
        "p": [
          "Charging the full 25,000 upfront lets the protocol compute the intrinsic cost without looking up each authority's state first. During execution of the authorization list, the client can issue the partial refund when it finds the account already exists. This avoids a state lookup for every authorization during the upfront check and keeps the transaction validity calculation simple.",
          "EIP-7702 transactions require at least one authorization tuple and a non-null destination. An authorization with chain_id 0 is valid on any chain, which is normally used for cross-chain delegation; a chain-specific authorization only works on that chain. If a tuple fails any check, the client skips it and continues with the next; the gas for the failed tuple is not refunded."
        ],
        "note": "A common use is an EOA delegating to a smart-account implementation for batch calls or gas sponsorship. The authorization gas is paid by the transaction sender; the authority whose code is set does not pay for the tuple separately."
      }
    ],
    "faq": [
      {
        "q": "How much gas does one EIP-7702 authorization cost?",
        "a": "The transaction is charged 25,000 gas per authorization tuple in its intrinsic cost. If the authorized account already exists, 12,500 gas is added to the refund counter. The tuple also has a 12,500 base processing cost."
      },
      {
        "q": "Why is an authorization charged 25,000 if the account already exists?",
        "a": "The protocol charges the maximum PER_EMPTY_ACCOUNT_COST upfront for every tuple so it can compute validity without state lookups. When processing finds the account exists, it refunds the difference of 12,500 gas."
      },
      {
        "q": "What is the extra cost of calling a delegated account?",
        "a": "Resolving a delegation to a cold account adds 2,600 gas for the first access in the transaction, like a cold account read under EIP-2929. Later accesses cost 100 gas."
      },
      {
        "q": "Can an EIP-7702 transaction target any chain?",
        "a": "Each authorization tuple includes a chain ID. A value of 0 is valid on every chain; any other value is only valid on that chain. The transaction is still sent to one chain and pays the gas there."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "EIP-7702 delegation sweep phishing",
        "d": "How a malicious delegation can drain an account."
      },
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "maxFeePerGas vs maxPriorityFeePerGas",
        "d": "How the fee fields of a type 4 transaction are priced."
      },
      {
        "h": "/qa/crypto-eth-erc4337-userop-gas-fields.html",
        "t": "ERC-4337 UserOperation gas fields",
        "d": "The other account-abstraction gas model."
      }
    ]
  },
  {
    "slug": "crypto-eth-low-priority-fee-stuck-pending",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why is my Ethereum transaction stuck pending with a low priority fee?",
    "shortQ": "Ethereum's base fee goes to the burn and the priority fee is the validator's tip. When blocks are full or builders receive many transactions, they pick the highest effective tips first, so a transaction with a 0.01 gwei priority fee can sit in the mempool even though its maxFeePerGas is above the base fee. Raise the priority fee and the max fee by replacing the transaction with the same nonce.",
    "title": "Low Priority Fee and a Stuck Ethereum Transaction | AutoCat",
    "desc": "A low priority fee leaves your Ethereum transaction at the back of the queue even when the base fee is fine. Why tips matter and how to bump the fee with the same nonce.",
    "keywords": "ethereum transaction stuck pending low priority fee, priority fee too low, ethereum stuck transaction, replace transaction same nonce, bump priority fee, ethereum mempool priority tip",
    "lede": "Since EIP-1559, a transaction pays the block's base fee and a priority fee, the tip that goes to the validator. The base fee is burned and is the same for everyone; the tip is what makes your transaction attractive when there is more demand than block space. A transaction with a very low tip is still valid and will be included eventually, but while blocks are busy it can wait behind higher-tipping transactions for a long time.",
    "short": [
      {
        "b": "The tip is the validator's reward.",
        "t": "Base fee is burned; the priority fee is paid to the validator that includes the transaction."
      },
      {
        "b": "Full blocks rank by effective tip.",
        "t": "When there are more transactions than fit, builders and validators choose the highest-paying ones first."
      },
      {
        "b": "Replace with the same nonce at a higher fee.",
        "t": "Send a replacement with the same nonce and a higher priority fee and max fee, or use the wallet's speed-up action."
      }
    ],
    "blocks": [
      {
        "h": "How priority fees decide inclusion",
        "p": [
          "A validator building a block maximizes the fees it collects. In an EIP-1559 block, the base fee is burned, so the validator's revenue from a transaction is the priority fee per gas times the gas used. When the block is not full, even a tiny tip can be included in the next block. When blocks are full, the validators and builders sort by effective tip and fill the block from the top.",
          "A transaction with a maxFeePerGas that covers the base fee plus a small tip is therefore valid but not competitive during congestion. Its effective tip is also capped by maxFeePerGas minus the base fee: if the base fee rises close to the max fee, the tip shrinks even if the priority fee field is higher. That is why a transaction can look stuck while its priority fee setting looks reasonable."
        ],
        "table": {
          "head": [
            "Situation",
            "Effective tip",
            "Likely inclusion"
          ],
          "rows": [
            [
              "Empty blocks, tip 0.1 gwei",
              "0.1 gwei",
              "Next block"
            ],
            [
              "Busy block, tip 0.1 gwei",
              "0.1 gwei",
              "May wait a long time"
            ],
            [
              "Busy block, tip 3 gwei",
              "3 gwei",
              "Competitive, likely soon"
            ],
            [
              "Base fee close to maxFee",
              "Near zero (tip capped)",
              "Stuck until base fee falls or replaced"
            ],
            [
              "Max fee below current base fee",
              "Invalid for this block",
              "Waits until base fee drops"
            ]
          ]
        }
      },
      {
        "h": "Replacing the transaction",
        "p": [
          "To speed up a stuck transaction, replace it with a transaction using the same nonce and the same action but a higher fee. Wallets call this speed up or accelerate: they keep the nonce and raise maxPriorityFeePerGas and maxFeePerGas. Nodes accept a replacement only if the new fee meets their replacement threshold, commonly an increase of at least 10% on the max fee and priority fee, and the new fee covers the current base fee.",
          "If you want to cancel instead, replace it with a 0 ETH transfer to your own address at the same nonce with the higher fee. Cancelling still costs gas, but it stops the original action from executing. Check the gas tracker for the current next-block tip; during calm periods 1 to 2 gwei is usually enough, during busy periods it can be much higher."
        ],
        "code": {
          "lines": [
            "# Construct a replacement transaction with the same nonce",
            "nonce = original.nonce",
            "max_priority = old_priority * 1.5      # bump tip",
            "max_fee = current_base_fee * 2 + max_priority",
            "",
            "# Send replacement with the same nonce and same target/data,",
            "# but new maxFeePerGas and maxPriorityFeePerGas.",
            "# The node accepts if the fee bump exceeds its replacement threshold.",
            "",
            "# Cancel instead: 0 ETH to yourself, same nonce, higher fee."
          ]
        }
      },
      {
        "h": "Why it can be stuck even with a 'normal' fee",
        "p": [
          "Wallet suggestions are estimates and can be stale by the time you sign. A tip that was competitive at 12 gwei base fee may be low if a spike raises the base fee and the block is full of high-tip transactions. Some wallets also default to a very low priority fee to save users money; that default is fine in quiet times but can leave transactions pending for hours when the network is busy.",
          "If the transaction has been pending for a long time and replacements keep failing, check that the sender has enough ETH to cover the higher max fee and gas limit. A replacement still has to pass the upfront balance check. Also check whether a lower-nonce transaction from the same account is pending; a nonce gap blocks everything behind it."
        ],
        "note": "A pending transaction keeps consuming the sender's balance reservation and nonce even though it pays nothing extra while it waits. Replacing it does not add a second fee; only the transaction that is mined is charged."
      }
    ],
    "faq": [
      {
        "q": "How much priority fee do I need?",
        "a": "Enough to be competitive for the next block, which varies with demand. During quiet periods 0.5 to 2 gwei is often enough on mainnet; during busy periods the next-block tip can be much higher. Check a gas tracker or your wallet's market-preset value before replacing."
      },
      {
        "q": "Why is my transaction stuck if my max fee is above the base fee?",
        "a": "Being above the base fee makes it valid, not guaranteed. When blocks are full, the inclusion depends on the effective tip. A low tip leaves it behind higher-tipping transactions. If the base fee rises close to the max fee, the tip shrinks further."
      },
      {
        "q": "Does replacing with the same nonce cost me twice?",
        "a": "No. Only the transaction that is included in a block is charged. The original is dropped when a higher-fee replacement with the same nonce is mined. If the original confirms before the replacement, the replacement becomes invalid."
      },
      {
        "q": "Can I cancel a pending transaction without paying gas?",
        "a": "No. Cancelling means sending a 0 ETH transfer to yourself at the same nonce with a higher fee, and that replacement is mined and charged like any transaction. If you simply wait, the original may still confirm."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-max-fee-vs-max-priority-fee-effective-price.html",
        "t": "maxFeePerGas vs maxPriorityFeePerGas",
        "d": "How the tip is capped by the max fee."
      },
      {
        "h": "/qa/crypto-metamask-pending-transaction-cancel-nonce.html",
        "t": "Cancel or speed up a pending transaction",
        "d": "Replacing a transaction with the same nonce in MetaMask."
      },
      {
        "h": "/qa/crypto-eth-nonce-gap-queued-pending-transaction.html",
        "t": "Nonce gap and queued transactions",
        "d": "Why a lower-nonce transaction can block everything behind it."
      }
    ]
  },
  {
    "slug": "crypto-eth-blob-base-fee-rpc-eth-blobbasefee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Blobs",
    "question": "How do I read the current blob base fee from the Ethereum RPC?",
    "shortQ": "Call eth_blobBaseFee to get the current blob base fee per blob gas in wei as a hex quantity. You can also read the latest block's blobGasUsed and excessBlobGas fields and apply the EIP-4844 formula, or read blobGasUsed and blobGasPrice from a blob transaction's receipt. The blob base fee is separate from the execution base fee in baseFeePerGas.",
    "title": "eth_blobBaseFee: Read the Current Blob Base Fee | AutoCat",
    "desc": "How to query Ethereum blob gas price: eth_blobBaseFee, the latest block's blobGasUsed and excessBlobGas, and a receipt's blobGasUsed and blobGasPrice.",
    "keywords": "eth_blobBaseFee, ethereum blob base fee rpc, blobGasUsed excessBlobGas, blobGasPrice receipt, read blob fee json-rpc, eip-4844 rpc blob fee",
    "lede": "The blob fee market has its own base fee, separate from the execution base fee every transaction pays. To price a blob transaction or monitor L2 costs, you need that blob base fee per blob gas. Ethereum's JSON-RPC exposes it directly with <code>eth_blobBaseFee</code>, and it is also implied by the latest block's <code>blobGasUsed</code> and <code>excessBlobGas</code>. A blob transaction's receipt records the charged blob gas and price.",
    "short": [
      {
        "b": "eth_blobBaseFee returns the current price.",
        "t": "It gives the blob base fee per blob gas in wei as a hex string, analogous to eth_gasPrice for execution gas."
      },
      {
        "b": "The latest block shows the state.",
        "t": "blobGasUsed and excessBlobGas on the latest block determine the next block's blob base fee through the EIP-4844 formula."
      },
      {
        "b": "Receipts show what was charged.",
        "t": "A type 3 transaction's receipt includes blobGasUsed and blobGasPrice, so the exact blob fee is blobGasUsed x blobGasPrice."
      }
    ],
    "blocks": [
      {
        "h": "The RPC methods and block fields",
        "p": [
          "Execution clients that support EIP-4844 expose <code>eth_blobBaseFee</code>, a JSON-RPC method with no parameters that returns the blob base fee in wei. It is a quantity encoded as a hex string, the same convention as other Ethereum RPC numbers. Not every older client or provider supports it; if your node returns method not found, read the block fields instead.",
          "The latest block header includes <code>blobGasUsed</code> (total blob gas used by the block, in units of 131,072 per blob) and <code>excessBlobGas</code> (the accumulated excess that drives the price). The next block's blob base fee is derived from the parent's excess and the update fraction in the current blob schedule. A blob transaction's receipt has <code>blobGasUsed</code> and <code>blobGasPrice</code> fields for the exact charge."
        ],
        "table": {
          "head": [
            "Source",
            "Field / method",
            "Value"
          ],
          "rows": [
            [
              "RPC method",
              "eth_blobBaseFee",
              "Current blob base fee per blob gas, in wei (hex)"
            ],
            [
              "Block header",
              "blobGasUsed",
              "Blob gas used by the block (131,072 per blob)"
            ],
            [
              "Block header",
              "excessBlobGas",
              "Accumulated excess blob gas for the next price"
            ],
            [
              "Transaction receipt",
              "blobGasUsed",
              "Blob gas the transaction used"
            ],
            [
              "Transaction receipt",
              "blobGasPrice",
              "Blob base fee paid per blob gas"
            ],
            [
              "Blob transaction field",
              "maxFeePerBlobGas",
              "Your ceiling; actual is min(maxFee, blobBaseFee)"
            ]
          ]
        }
      },
      {
        "h": "Reading it from a node",
        "p": [
          "The simplest call is <code>eth_blobBaseFee</code> with no arguments. To cross-check or if the method is unavailable, fetch the latest block and compute the fee from <code>excessBlobGas</code> with the current update fraction (11,684,671 after BPO2). The formula is one wei times e to the power excess divided by the fraction, computed with the protocol's integer approximation.",
          "For a historical transaction, use its receipt. A type 3 receipt includes <code>blobGasUsed</code> and <code>blobGasPrice</code>, and the blob fee paid is their product. Add it to the execution fee, <code>gasUsed * effectiveGasPrice</code>, to get the transaction's total cost."
        ],
        "code": {
          "lines": [
            "# 1) Direct method",
            "eth_blobBaseFee()",
            "// result: \"0x3\" (hex wei per blob gas)",
            "",
            "# 2) From the latest block (JSON-RPC curl equivalent)",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_getBlockByNumber\",\"params\":[\"latest\",false]}",
            "// block.excessBlobGas, block.blobGasUsed",
            "",
            "# 3) Receipt of a blob transaction",
            "{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"eth_getTransactionReceipt\",\"params\":[\"0x...\"]}",
            "// receipt.blobGasUsed, receipt.blobGasPrice"
          ]
        }
      },
      {
        "h": "What the numbers mean for a blob transaction",
        "p": [
          "The cost of one blob is <code>131,072 * blobBaseFee</code> wei. At a blob base fee of 1 wei, a blob costs 131,072 wei, an almost negligible amount of ETH. When the blob market is congested, the base fee can rise to many wei and beyond, and the cost of a batch of blobs becomes significant. The fee ceiling <code>maxFeePerBlobGas</code> works like maxFeePerGas: if the current blob base fee exceeds it, the transaction is not includable.",
          "Blob base fee is not affected by your transaction's gas limit and does not depend on the execution base fee directly, except that EIP-7918 bounds it relative to execution cost in blocks where execution gas is expensive. For an L2 user, the relevant number is how much the rollup pays to post data, which the rollup translates into L2 fees."
        ],
        "note": "eth_blobBaseFee is an execution-layer RPC method. Some providers and older clients do not expose it. If you get method not found, derive the price from excessBlobGas on the latest block instead."
      }
    ],
    "faq": [
      {
        "q": "Is eth_blobBaseFee the same as the blob gas price I pay?",
        "a": "It is the current blob base fee per blob gas. For a mined blob transaction, the receipt's blobGasPrice is the price actually paid and blobGasUsed x blobGasPrice is the blob fee. They should match for transactions in the current block unless the price moved."
      },
      {
        "q": "How much is a blob in ETH?",
        "a": "Multiply 131,072 blob gas by the blob base fee in wei and divide by 10^18. At 1 wei per blob gas, a blob costs about 0.000000000000131 ETH; at higher blob fees the cost rises proportionally."
      },
      {
        "q": "Why does eth_blobBaseFee return a very small number?",
        "a": "The blob market targets a set number of blobs per block and prices them exponentially from a 1 wei minimum. When L2 demand is below the target, the blob base fee often stays near 1 wei and only rises when blocks use more blobs than the target."
      },
      {
        "q": "Does a normal transaction pay blob gas?",
        "a": "No. Only type 3 blob transactions pay blob gas. A normal transfer or contract call pays execution gas through baseFeePerGas and the priority fee and has no blob fields."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-blob-gas-price-excess-blob-gas-formula.html",
        "t": "Blob gas price formula",
        "d": "How excess_blob_gas drives the blob base fee."
      },
      {
        "h": "/qa/crypto-eth-blob-target-max-bpo-schedule.html",
        "t": "Blob target and max schedule",
        "d": "The blob counts and update fraction after BPO2."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Blob fee spike on L2s",
        "d": "Why blob fee spikes break L2 batch transactions."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-429-rate-limit-compute-units",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Rate Limit",
    "question": "Why does my Ethereum RPC return 429 Too Many Requests, and what is a compute unit?",
    "shortQ": "EVM RPC providers limit how many requests and how much work an account can make per second and per month. Methods are weighted in credits or compute units: eth_chainId and eth_blockNumber are cheap, while eth_getLogs, eth_call and debug calls are expensive. When the bucket empties, the provider returns HTTP 429. Back off, cache cheap calls, batch where allowed and upgrade the plan if you need sustained throughput.",
    "title": "EVM RPC 429: Rate Limits and Compute Units Explained | AutoCat",
    "desc": "Why an Ethereum RPC returns 429 Too Many Requests: per-second request limits, weighted compute units by method, and the backoff, caching and batching fixes.",
    "keywords": "ethereum rpc 429, alchemy compute units, infura 429 rate limit, evm rpc compute unit cost, rpc backoff retry after, eth_getLogs compute units, quicknode credits 429",
    "lede": "A 429 from an Ethereum RPC provider is not an error from the Ethereum network. It means your account hit a limit set by the provider: a requests-per-second cap, a compute-unit or credits-per-second cap, or a monthly quota. Different JSON-RPC methods cost different amounts of compute units, so a small script calling eth_getLogs in a loop can exhaust a bucket much faster than the request count suggests. The fix starts with knowing which calls are expensive.",
    "short": [
      {
        "b": "429 is the provider's limit, not the chain's.",
        "t": "The node is telling you the account has used too much of its request or compute-unit allowance in the current window."
      },
      {
        "b": "Methods have different weights.",
        "t": "Providers charge credits or compute units per method; eth_getLogs and debug/trace calls cost far more than eth_chainId or eth_blockNumber."
      },
      {
        "b": "Back off and cache.",
        "t": "Honor Retry-After, retry with exponential backoff and jitter, cache chain constants and static data, and batch independent calls."
      }
    ],
    "blocks": [
      {
        "h": "How EVM RPC providers meter usage",
        "p": [
          "A typical provider meters usage in two dimensions: requests per second (or per 10 seconds) and a weighted compute-unit allowance. Each JSON-RPC method has a compute-unit cost. Cheap calls like eth_chainId, eth_blockNumber and eth_getBlockByNumber are low; eth_call, eth_estimateGas and eth_getLogs are higher; debug_traceTransaction and trace_ calls are the most expensive. The provider deducts from a bucket, and when the bucket is empty it returns HTTP 429, sometimes with a Retry-After header.",
          "Plans also have monthly quotas measured in compute units or credits. Different providers use different names and numbers, so the exact cost table is in your provider's documentation. The pattern is the same: a script that polls a heavy method every second can burn through a free tier in minutes, while a WebSocket subscription or a cached poll might cost much less."
        ],
        "table": {
          "head": [
            "Call type",
            "Relative cost",
            "How to reduce"
          ],
          "rows": [
            [
              "eth_chainId / net_version",
              "Very low",
              "Fetch once at startup and cache; it never changes"
            ],
            [
              "eth_blockNumber / eth_gasPrice",
              "Low",
              "Poll on a timer or subscribe to newHeads"
            ],
            [
              "eth_getBalance / eth_call",
              "Medium",
              "Batch multiple calls; cache for static data"
            ],
            [
              "eth_getLogs",
              "High",
              "Use small block ranges and tight address/topic filters"
            ],
            [
              "debug_traceTransaction / trace_*",
              "Very high",
              "Trace only the specific failed transaction you need"
            ],
            [
              "WebSocket eth_subscribe",
              "Low per event",
              "Use for new heads and logs instead of frequent polling"
            ]
          ]
        }
      },
      {
        "h": "Handling 429 correctly",
        "p": [
          "When a 429 arrives, stop and wait. If the response includes a <code>Retry-After</code> header, honor it. Otherwise use exponential backoff with jitter: wait a short time, double it on repeated failures up to a cap, and add randomization so parallel workers do not hammer the endpoint in sync. Retrying immediately in a tight loop makes the rate limit worse and can get the API key temporarily blocked.",
          "Reduce the request volume before raising the plan. Fetch chain ID and token decimals once, cache static data, and use batch requests only where the provider allows them, remembering that a batch still counts each method's compute units even though it is one HTTP request. For event indexing, use a subgraph or an indexer API instead of repeated eth_getLogs calls over large ranges."
        ],
        "code": {
          "lines": [
            "async function rpcWithBackoff(call, maxRetries = 5) {",
            "  let delay = 500; // ms",
            "  for (let i = 0; i <= maxRetries; i++) {",
            "    const res = await fetch(RPC_URL, {",
            "      method: 'POST', headers: { 'content-type': 'application/json' },",
            "      body: JSON.stringify(call)",
            "    });",
            "    if (res.status !== 429 && res.status < 500) return res.json();",
            "    const retryAfter = res.headers.get('retry-after');",
            "    const wait = retryAfter ? Number(retryAfter) * 1000 : delay;",
            "    await new Promise(r => setTimeout(r, wait + Math.random() * 200));",
            "    delay = Math.min(delay * 2, 16000);",
            "  }",
            "  throw new Error('RPC rate limited after retries');",
            "}"
          ]
        }
      },
      {
        "h": "429 versus 403 and other errors",
        "p": [
          "A 403 Forbidden usually means an authentication, domain or permission problem (wrong key, domain not allowed, network not enabled for the key), not throttling. A 401 means missing or invalid credentials. A 5xx like 502 or 504 can happen during provider maintenance or when a request times out. Treating all of them as rate limits and retrying can waste time; read the status and message before deciding.",
          "If you are hitting 429s in production despite backoff, consider a provider plan with a higher compute-unit limit, a dedicated node, or spreading calls across two providers with failover. For reads that do not need the latest block, caching with a short TTL removes most of the repetitive load."
        ],
        "note": "JSON-RPC batch requests reduce HTTP overhead, not compute-unit cost. Providers charge each batched method separately and may also cap batch size, so batching heavy calls does not bypass the 429."
      }
    ],
    "faq": [
      {
        "q": "What is a compute unit in an EVM RPC provider?",
        "a": "It is a weighted cost assigned to each method. Cheap methods like eth_chainId cost a few units, while eth_getLogs and trace calls cost much more. Your plan has a per-second and per-month compute-unit allowance, and exceeding it returns 429."
      },
      {
        "q": "Why do I get 429 when I only send a few requests?",
        "a": "The requests may be expensive methods such as eth_getLogs or debug_traceTransaction over large ranges, or your plan may have a low per-second limit. Check the method cost in your provider's documentation and reduce range sizes or switch to cheaper calls."
      },
      {
        "q": "Should I retry a 429 immediately?",
        "a": "No. Immediate retries make the limit worse. Use the Retry-After header if present; otherwise back off exponentially with jitter, and cache or consolidate calls so you send fewer requests after the retry succeeds."
      },
      {
        "q": "Does batching avoid rate limits?",
        "a": "It reduces the number of HTTP requests, but providers still count each method in the batch against compute units and may limit batch size. Batching helps with latency and connection overhead, not with a compute-unit quota."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "Batching Solana reads without 429",
        "d": "The Solana counterpart to RPC rate limiting."
      },
      {
        "h": "/qa/crypto-rpc-etherscan-api-rate-limit-5-per-second.html",
        "t": "Etherscan API rate limit",
        "d": "The explorer API's separate 5 calls per second limit."
      },
      {
        "h": "/qa/crypto-rpc-json-rpc-batch-requests-order-limit.html",
        "t": "JSON-RPC batching explained",
        "d": "How batch requests are ordered and counted."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-getlogs-result-limit-block-range",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · eth_getLogs",
    "question": "Why does eth_getLogs fail with 'query returned more than 10000 results'?",
    "shortQ": "RPC providers cap how much data one eth_getLogs query can return and how wide a block range it can scan. Exceed the result count or the range, and the node returns an error instead of the full list. Split the scan into smaller block ranges, filter by contract address and indexed topics, and use a block range that fits under the provider's cap.",
    "title": "eth_getLogs Limits: Result Caps and Block Range Errors | AutoCat",
    "desc": "eth_getLogs has result-count and block-range caps that differ by RPC provider. Why the query fails with too many results and how chunked scanning with filters fixes it.",
    "keywords": "eth_getLogs more than 10000 results, eth_getLogs block range limit, query returned more than 10000 results, infura getLogs limit, alchemy getLogs limit, chunk eth_getLogs, ethereum logs query error",
    "lede": "eth_getLogs is the standard way to fetch contract events by block range and topics. It is also one of the most expensive RPC calls, so providers cap it: a maximum number of log entries returned and a maximum block range scanned per request. When a query crosses either limit, the provider returns an error rather than a partial list. The fix is to break the scan into chunks and narrow it with address and topic filters.",
    "short": [
      {
        "b": "Providers cap results per query.",
        "t": "A common error is a limit around 10,000 log entries; the provider refuses a query that would return more."
      },
      {
        "b": "Block ranges are also capped.",
        "t": "Many providers limit how many blocks one eth_getLogs call can span, often a few thousand blocks depending on the plan."
      },
      {
        "b": "Chunk and filter.",
        "t": "Scan in small block ranges, pass the contract address and indexed topic filters, and handle each chunk's response separately."
      }
    ],
    "blocks": [
      {
        "h": "Why eth_getLogs has limits",
        "p": [
          "A node answering eth_getLogs has to read every block in the requested range, scan receipts and filter logs. A query over millions of blocks or for a very common event topic can return hundreds of thousands of entries and take a long time, using memory and compute on the shared RPC node. Providers enforce limits to keep the node responsive for all users. The exact limits and error messages vary by provider and plan.",
          "Typical errors include 'query returned more than 10000 results', 'log response size exceeded', 'block range too large' or a 413 payload error. Some providers return a specific error code and a suggestion to narrow the range. A request that times out may give no output at all, so scanning code should handle timeouts and errors per chunk."
        ],
        "table": {
          "head": [
            "Cap",
            "Typical value",
            "How to work around it"
          ],
          "rows": [
            [
              "Maximum log results",
              "about 10,000 per query on shared plans",
              "Smaller block range or narrower topic filter"
            ],
            [
              "Maximum block range",
              "often 1,000 to 10,000 blocks depending on plan",
              "Loop chunks and combine results"
            ],
            [
              "Response size",
              "limited by payload size and provider",
              "Filter by address and topics"
            ],
            [
              "Rate",
              "compute units per eth_getLogs call",
              "Pace requests and back off on 429"
            ]
          ]
        }
      },
      {
        "h": "Chunked scanning pattern",
        "p": [
          "Scan the range in fixed-size chunks that stay under the provider's block-range cap. For each chunk, pass the contract address and topics you care about, not just the range. If a chunk still returns the too-many-results error, halve its size and retry; if it returns fewer than the cap, you can try a slightly larger size on the next run. Deduplicate by transaction hash and log index if chunks overlap.",
          "For an indexer, store the last processed block and resume from there. Add a confirmation buffer, for example processing only blocks that are several confirmations deep, so a reorg does not leave stale logs in your database. When a reorg does happen, re-query the affected range and reconcile by block hash."
        ],
        "code": {
          "lines": [
            "// Chunked eth_getLogs with narrowing on result cap",
            "async function scanLogs(fromBlock, toBlock, address, topics) {",
            "  const results = [];",
            "  let start = fromBlock;",
            "  const step = 2000; // blocks per request (adjust to provider limit)",
            "  while (start <= toBlock) {",
            "    const end = Math.min(start + step - 1, toBlock);",
            "    try {",
            "      const logs = await rpc('eth_getLogs', [{",
            "        fromBlock: '0x' + start.toString(16),",
            "        toBlock:   '0x' + end.toString(16),",
            "        address, topics",
            "      }]);",
            "      results.push(...logs);",
            "      start = end + 1;",
            "    } catch (e) {",
            "      if (String(e.message).includes('more than') && step > 50) {",
            "        step = Math.floor(step / 2); // narrow the chunk",
            "      } else throw e;",
            "    }",
            "  }",
            "  return results;",
            "}"
          ]
        }
      },
      {
        "h": "Filtering to avoid hitting the cap",
        "p": [
          "The <code>address</code> field restricts results to logs emitted by one contract or a list of contracts. The <code>topics</code> array matches indexed event parameters in order: the first topic is usually the event signature hash, the second the indexed sender or key. Filtering by the exact event signature can cut the result count by orders of magnitude compared with asking for all logs in a range.",
          "If you need logs across many contracts or all events, consider a purpose-built indexer, a subgraph or an event API rather than repeatedly scanning with eth_getLogs. For one-off analysis, a larger provider plan or an archive node you run yourself removes the shared caps but still requires careful query design."
        ],
        "note": "eth_getLogs reads logs from block receipts. It does not return state changes or traces; for internal transfers or reverted calls you need trace methods or a dedicated indexer."
      }
    ],
    "faq": [
      {
        "q": "What does 'query returned more than 10000 results' mean?",
        "a": "The eth_getLogs query matched more log entries than the provider allows in a single response. It is a provider limit to protect the shared node. Split the block range or add address and topic filters so each query returns fewer logs."
      },
      {
        "q": "Why does eth_getLogs fail on a large block range?",
        "a": "Many providers cap the number of blocks a single eth_getLogs query can span, often a few thousand depending on the plan. Scan in smaller chunks and combine the results in your code."
      },
      {
        "q": "Do all providers have the same eth_getLogs limits?",
        "a": "No. The caps on results, block range and response size differ by provider and plan, and so do the error messages. Check your provider's documentation and make the chunk size and retry logic configurable."
      },
      {
        "q": "How do I stop missing logs after a reorg?",
        "a": "Only index blocks that are several confirmations deep, store block hashes with each log, and re-scan the affected range when a reorg is detected. Compare stored block hashes with canonical ones to find the fork point."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-error-codes-32000-32003-3.html",
        "t": "Ethereum JSON-RPC error codes",
        "d": "What the RPC error code alongside a failed log query means."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-reorg-disappear-indexer.html",
        "t": "Logs disappearing after a reorg",
        "d": "Why indexers must handle reorgs and finality."
      },
      {
        "h": "/qa/crypto-rpc-evm-429-rate-limit-compute-units.html",
        "t": "EVM RPC 429 rate limits",
        "d": "How eth_getLogs counts against compute units."
      }
    ]
  },
  {
    "slug": "crypto-rpc-etherscan-api-rate-limit-5-per-second",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Etherscan",
    "question": "Why is the Etherscan API returning 'Max rate limit reached', and how do I stay under it?",
    "shortQ": "Etherscan's free API plan allows about 5 calls per second and 100,000 calls per day per API key. Exceeding the per-second window returns a NOTOK response with 'Max rate limit reached', and exceeding the daily quota returns 'Max daily rate limit reached'. Space requests to under 5 per second, use an API key, cache results and handle NOTOK status responses by waiting before retrying.",
    "title": "Etherscan API Rate Limit: 5 Calls per Second and Backoff | AutoCat",
    "desc": "Etherscan's free API tier allows about 5 requests per second and a daily cap. How to read NOTOK rate-limit responses, pace calls and avoid burning the quota.",
    "keywords": "etherscan api rate limit reached, etherscan api 5 calls per second, etherscan NOTOK rate limit, etherscan api key, etherscan daily limit 100000, etherscan api backoff, etherscan blast api",
    "lede": "Etherscan's public API returns JSON with a <code>status</code> field of <code>1</code> or <code>0</code>. A rate limit is reported as <code>status: \"0\"</code>, <code>message: \"NOTOK\"</code> and a <code>result</code> that says 'Max rate limit reached'. It is an application-level limit, not an HTTP 429, so code that only checks HTTP status will miss it. The fix is to rate-limit your own calls and treat NOTOK rate-limit responses as retryable after a short wait.",
    "short": [
      {
        "b": "The free tier allows about 5 calls per second.",
        "t": "Exceeding the per-second window returns a NOTOK response saying the rate limit was reached, and the daily cap is 100,000 calls per key."
      },
      {
        "b": "Limits arrive inside the JSON.",
        "t": "Etherscan returns HTTP 200 with status 0 and message NOTOK; parse the JSON fields rather than relying on the HTTP code."
      },
      {
        "b": "Pace, cache and back off.",
        "t": "Keep requests under 5 per second, cache static data, and wait before retrying a rate-limited call."
      }
    ],
    "blocks": [
      {
        "h": "How the limits are reported",
        "p": [
          "Etherscan's API returns a JSON envelope for both successes and errors. A successful call has <code>status: \"1\"</code> and a <code>result</code> array or object. A rate-limited call has <code>status: \"0\"</code>, <code>message: \"NOTOK\"</code> and <code>result</code> containing a description such as 'Max rate limit reached' or 'Max daily rate limit reached'. The HTTP status is normally 200, so retry logic must inspect the body.",
          "The per-second limit is a sliding window. Sending five calls in one millisecond can still trip the limiter if the previous second's requests are still in the window. A small queue with a fixed spacing, around 210 to 250 milliseconds between calls, keeps you safely under 5 per second. The daily limit resets at midnight UTC and is counted per API key."
        ],
        "table": {
          "head": [
            "Response",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "status 0, NOTOK, Max rate limit reached",
              "Per-second limit exceeded",
              "Wait a second and retry with spacing"
            ],
            [
              "status 0, NOTOK, Max daily rate limit reached",
              "Daily quota exhausted",
              "Stop until UTC reset or upgrade the plan"
            ],
            [
              "status 0, NOTOK, Invalid API Key",
              "Missing or wrong key",
              "Add the apikey parameter from the Etherscan dashboard"
            ],
            [
              "HTTP 429 or 503",
              "Edge or gateway throttle",
              "Back off with jitter and retry"
            ]
          ]
        }
      },
      {
        "h": "A paced request queue",
        "p": [
          "The simplest protection is a serial queue: one request at a time, at least 250 milliseconds apart. That caps throughput at 4 per second, leaving margin under the limit. If you need more, request an API plan with a higher rate or use a chain RPC for data that does not need Etherscan's index, such as current balances and logs.",
          "Cache what does not change. Contract ABIs, token decimals, verified source listings and historic transaction details are static; storing them locally removes repeated calls. For bulk data such as a holder list or transfer history, use the endpoint's pagination and store the last processed page so an interrupted run does not restart from page one."
        ],
        "code": {
          "lines": [
            "const sleep = ms => new Promise(r => setTimeout(r, ms));",
            "",
            "async function etherscanGet(params) {",
            "  const url = new URL('https://api.etherscan.io/api');",
            "  for (const [k, v] of Object.entries({ ...params, apikey: API_KEY })) url.searchParams.set(k, v);",
            "",
            "  for (let attempt = 0; attempt < 5; attempt++) {",
            "    await sleep(250); // keep under 5 calls per second",
            "    const body = await (await fetch(url)).json();",
            "    if (body.status === '1') return body.result;",
            "    if (body.status === '0' && /rate limit/i.test(body.result || '')) {",
            "      await sleep(1000 * (attempt + 1));",
            "      continue;",
            "    }",
            "    throw new Error(body.message + ': ' + body.result);",
            "  }",
            "  throw new Error('Etherscan rate limited after retries');",
            "}"
          ]
        }
      },
      {
        "h": "Alternatives when the limit is too tight",
        "p": [
          "For real-time data like balances, transaction receipts and logs, a normal Ethereum RPC is usually better and has its own rate limits. Etherscan is valuable for indexed data: verified source code, contract creation info, transaction lists by address and ABI. Those can often be cached aggressively or fetched once per contract.",
          "Etherscan also runs separate APIs for other chains, such as Base, Arbitrum and BscScan-family sites, each with its own key and limits. Calling the wrong chain's endpoint for an address gives empty results, not a rate-limit message. Check the base URL for the chain you actually need."
        ],
        "note": "The free plan's numbers can change. Check the Etherscan API documentation or your account plan page for the current per-second, per-day and burst limits before relying on a fixed number."
      }
    ],
    "faq": [
      {
        "q": "What does 'Max rate limit reached' from Etherscan mean?",
        "a": "Your API key sent more calls in the current second than the plan allows, about 5 per second on the free plan. Wait a short time before retrying and space future requests out. If the message says 'Max daily rate limit reached', you have hit the daily quota instead."
      },
      {
        "q": "Why did my code not catch the rate limit?",
        "a": "Etherscan returns the error inside a JSON body with HTTP status 200 and status 0, not as an HTTP 429. Code that only checks the HTTP status or assumes a 200 is a success will treat the error as data. Check body.status and body.message."
      },
      {
        "q": "Does using an API key raise the limit?",
        "a": "An API key is required for the rate-limited free tier and identifies your account. The per-second and daily limits apply per key, and paid plans raise them. Without a key, the shared public endpoint is more restricted."
      },
      {
        "q": "What should I do when I hit the daily limit?",
        "a": "Stop making calls until the next UTC day and use cached data in the meantime. To avoid exhausting the quota, cache static results, batch or paginate efficiently and move real-time reads such as balance checks to an Ethereum RPC."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-429-rate-limit-compute-units.html",
        "t": "EVM RPC 429 rate limits",
        "d": "Rate limits and compute units on an Ethereum RPC."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-result-limit-block-range.html",
        "t": "eth_getLogs result and range limits",
        "d": "Fetching contract events from a node instead of the explorer API."
      },
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Etherscan bytecode verification mismatch",
        "d": "Other Etherscan API and data issues for verified contracts."
      }
    ]
  },
  {
    "slug": "crypto-rpc-infura-alchemy-403-project-id-not-allowed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Providers",
    "question": "Why does my RPC endpoint return 403 'project ID not allowed'?",
    "shortQ": "A 403 from Infura or Alchemy usually means the request failed an access check: the API key is wrong or missing, the network is not enabled for that project, or a domain or origin allowlist blocks the request origin. Infura's 'project ID not allowed' message is classic for a key used with a disabled network or a restricted origin. Check the key, enable the network and review the allowlist in the provider dashboard.",
    "title": "Infura/Alchemy 403: Project ID, Domain and Network Scope | AutoCat",
    "desc": "Why an Infura or Alchemy RPC endpoint returns 403: project ID or API key problems, disabled networks, origin allowlists and the difference from 429 throttling.",
    "keywords": "infura project id not allowed, alchemy 403 forbidden, infura 403 error, rpc 403 forbidden, infura network not enabled, api key allowlist, infura project id does not have access",
    "lede": "HTTP 403 means the RPC provider understood the request and refused it. Unlike 429, which is about volume, a 403 is about identity or permission. With Infura and Alchemy the usual causes are a mistyped or old project ID or API key, a request to a network that is not enabled in the project, or an allowlist that restricts which domains or IP addresses may use the key. Each provider's error body or dashboard points to which check failed.",
    "short": [
      {
        "b": "403 is permission, not rate limit.",
        "t": "The provider recognized the endpoint but says this key or origin is not allowed to make this call; a 429 means you sent too much."
      },
      {
        "b": "Check the key and network.",
        "t": "Verify the project ID or API key and make sure the network you are calling is enabled for that project."
      },
      {
        "b": "Review origin or IP allowlists.",
        "t": "If the key has domain, origin or IP restrictions, requests from other places are returned as 403."
      }
    ],
    "blocks": [
      {
        "h": "The common meanings behind a 403",
        "p": [
          "Infura endpoints use a project ID in the URL, for example <code>https://mainnet.infura.io/v3/&lt;PROJECT_ID&gt;</code>. Using a key from another account, a removed key, or a URL with the wrong network subdomain can produce 'project ID is not allowed' or 'does not have access to this network'. The project dashboard has a list of networks and keys; the one you are calling must be present.",
          "Alchemy uses an API key in the path as well, for example <code>https://eth-mainnet.g.alchemy.com/v2/&lt;KEY&gt;</code>. A 403 or 'Must be authenticated' message can come from a missing key, an app that has been disabled, or a key used for a different chain's subdomain. A free-tier app may also be denied access to a network not included in its plan."
        ],
        "table": {
          "head": [
            "Message or cause",
            "What it means",
            "Fix"
          ],
          "rows": [
            [
              "project ID not allowed",
              "Project ID invalid or removed",
              "Copy the current key from the provider dashboard"
            ],
            [
              "Project does not have access to this network",
              "Network not enabled for the project",
              "Enable the network in the dashboard or use another key"
            ],
            [
              "Forbidden / 403 on a browser dApp",
              "Origin or domain allowlist",
              "Add the dApp domain to the allowlist or call from an allowed origin"
            ],
            [
              "Must be authenticated / API key not found",
              "Key missing or wrong URL subdomain",
              "Check the Alchemy app URL for the chain you need"
            ],
            [
              "429 Too Many Requests",
              "Rate or compute-unit limit",
              "Back off or upgrade; not a permission problem"
            ]
          ]
        }
      },
      {
        "h": "Testing and fixing the endpoint",
        "p": [
          "Call a trivial method like <code>eth_chainId</code> with curl against the exact URL you configured. If it returns 403, the problem is the key, network or origin before any of your app logic runs. Compare the URL character by character with the dashboard, including the network subdomain; mainnet, Sepolia and L2s use different hostnames.",
          "If you call the endpoint from a browser dApp, check the provider's origin restriction. With an allowlist enabled, requests from localhost, a preview domain or a newly deployed site get 403 until that origin is added. Server-side requests have their own IP allowlist if enabled. A key exposed in front-end code should have tight restrictions, which is exactly why the allowlist matters."
        ],
        "code": {
          "lines": [
            "# Minimal check of an Infura endpoint",
            "curl -X POST https://mainnet.infura.io/v3/<PROJECT_ID> \\",
            "  -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_chainId\",\"params\":[]}'",
            "",
            "# Minimal check of an Alchemy endpoint",
            "curl -X POST https://eth-mainnet.g.alchemy.com/v2/<API_KEY> \\",
            "  -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_chainId\",\"params\":[]}'",
            "",
            "# A 403 with a valid key usually means network not enabled or origin/IP restricted"
          ]
        }
      },
      {
        "h": "Distinguishing 403 from other failures",
        "p": [
          "A 401 or 'invalid API key' usually points to a malformed or missing credential. A 403 points to a restricted credential or resource. A 429 is throttling and should be retried with backoff. A 403 should not be retried in a loop; it needs a configuration change or another key. Retrying a 403 wastes time and may look suspicious to the provider.",
          "Public RPC endpoints sometimes return 403 to browser requests due to CORS or Cloudflare rules, which is a different layer. If a curl call from a server works but a browser call fails with a CORS message, the endpoint probably does not send permissive CORS headers or blocks that origin; use a server-side proxy or a CORS-friendly provider."
        ],
        "note": "Keep RPC API keys out of public repositories. If a key was exposed, rotate it in the dashboard and tighten its origin or IP restrictions, then update your app configuration."
      }
    ],
    "faq": [
      {
        "q": "What does Infura 'project ID not allowed' mean?",
        "a": "The project ID in the URL is not recognized for that request. It can be a wrong or deleted project ID, a key used on a network the project has not enabled, or a request from an origin not approved for the key. Verify the key and network in the Infura dashboard."
      },
      {
        "q": "Why does my Alchemy key return 403 in the browser but work in curl?",
        "a": "The app may have an origin or domain allowlist that does not include the browser's origin, or the browser request is blocked by CORS. Add the origin in the Alchemy dashboard or call the RPC from your backend."
      },
      {
        "q": "Is a 403 the same as being rate limited?",
        "a": "No. 429 is a rate limit and should be retried after a backoff. 403 is a permission or access denial and will keep failing until you fix the key, network or allowlist. Retrying a 403 does not help."
      },
      {
        "q": "Why did my RPC suddenly start returning 403?",
        "a": "Common causes are a rotated or revoked key, a network removed from the project, an allowlist change by the key owner, or a plan change. Check the provider dashboard's recent activity and key settings."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-429-rate-limit-compute-units.html",
        "t": "EVM RPC 429 rate limits",
        "d": "How rate limiting differs from a 403 permission error."
      },
      {
        "h": "/errors/rpc-403-forbidden.html",
        "t": "RPC 403 Forbidden",
        "d": "The general 403 error page for RPC endpoints."
      },
      {
        "h": "/qa/crypto-rpc-chain-id-mismatch-wrong-network.html",
        "t": "Chain ID mismatch on an RPC",
        "d": "Confirm the endpoint is serving the network you expect."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-credit-cost-by-method",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "What is a Solana RPC credit, and why do some methods cost more?",
    "shortQ": "Solana RPC providers such as Helius, QuickNode and Triton sell plans priced in credits, where each method consumes a different number of credits based on how much node work it takes. Cheap methods like getSlot or getBalance cost a little; getProgramAccounts, getTokenLargestAccounts, large getTransaction calls and simulation cost far more. Your plan has a credits-per-second and monthly allowance, and heavy calls can exhaust it quickly.",
    "title": "Solana RPC Credits: Which Methods Cost More and Why | AutoCat",
    "desc": "Solana RPC plans meter usage in credits with different weights per method. Why getProgramAccounts and simulations cost more and how to spend fewer credits on reads.",
    "keywords": "solana rpc credits, helius credits per method, quicknode credits solana, solana rpc cost getprogramaccounts, solana rpc credits per second, solana rpc plan usage, solana rpc method weights",
    "lede": "Solana's public RPC is rate-limited and shared, so production apps use a provider plan priced in credits. A credit is a unit of provider capacity, and each JSON-RPC method has a weight: reading a single account is cheap, while scanning all accounts owned by a program or fetching a full transaction with logs is expensive. Understanding the weights lets you keep a plan's credits-per-second and monthly quota under control without changing what your app does.",
    "short": [
      {
        "b": "Credits are the provider's usage unit.",
        "t": "Each RPC method deducts a number of credits from a per-second bucket and a monthly total, set by the provider's plan."
      },
      {
        "b": "Heavy methods cost many credits.",
        "t": "getProgramAccounts, getTokenLargestAccounts, big getTransaction responses and simulation consume far more credits than a balance read."
      },
      {
        "b": "Cache and batch to spend less.",
        "t": "Store repeated reads, use getMultipleAccounts instead of many getAccountInfo calls, and avoid polling getProgramAccounts."
      }
    ],
    "blocks": [
      {
        "h": "Why method weights differ",
        "p": [
          "The cost of a Solana RPC call depends on how much work the node does and how much data it returns. <code>getSlot</code> or <code>getBalance</code> is a small lookup. <code>getAccountInfo</code> is also light. <code>getTransaction</code> with JSON parsed logs is heavier, especially for a transaction with many inner instructions. <code>getProgramAccounts</code> may scan the entire account index for a program, and providers often cap it or charge a high weight.",
          "Providers publish a credit table in their documentation, with different names (credits, compute units, API credits) and different numbers. The pattern is consistent: account scans and large historical responses are the expensive end, while slot and block height reads are the cheap end. A free tier might allow a few credits per second, while a paid plan raises both the rate and the monthly pool."
        ],
        "table": {
          "head": [
            "Method",
            "Relative weight",
            "Why"
          ],
          "rows": [
            [
              "getSlot, getBlockHeight, getVersion",
              "Very low",
              "Tiny node state reads"
            ],
            [
              "getBalance, getAccountInfo",
              "Low",
              "Single account lookup"
            ],
            [
              "getMultipleAccounts (up to 100 keys)",
              "Low per account",
              "One call for many accounts, cheaper than 100 calls"
            ],
            [
              "getTokenAccountsByOwner",
              "Medium",
              "Scans token accounts by owner or mint"
            ],
            [
              "getTransaction (jsonParsed, with logs)",
              "Medium to high",
              "Loads full transaction and metadata"
            ],
            [
              "getProgramAccounts",
              "High or capped",
              "Program-wide account scan"
            ],
            [
              "simulateTransaction with accounts",
              "Medium to high",
              "Runs transaction and returns accounts"
            ]
          ]
        }
      },
      {
        "h": "Reducing credit usage",
        "p": [
          "Use <code>getMultipleAccounts</code> to fetch up to 100 accounts in one call instead of looping <code>getAccountInfo</code>. Cache values that change slowly, such as token metadata or mint decimals, and subscribe to WebSocket account or slot updates instead of polling every second. For transactions, request only the fields you need: parsed logs are useful for debugging but expensive if you only need the status.",
          "Avoid calling <code>getProgramAccounts</code> on every page load. Use a targeted query such as <code>getTokenAccountsByOwner</code> or <code>getTokenLargestAccounts</code>, or an indexer service designed for that query. If you must list program accounts, do it once and cache the result, or use a provider plan that includes a dedicated index. Priority fee estimation can use <code>getRecentPrioritizationFees</code> on a sample of writable accounts instead of polling all the time."
        ],
        "code": {
          "lines": [
            "// Instead of 50 separate getAccountInfo calls:",
            "getMultipleAccounts([pubkey1, pubkey2, ...], { commitment: 'confirmed' })",
            "",
            "// Instead of polling every second, use a WebSocket subscription:",
            "connection.onAccountChange(pubkey, (info) => { /* update UI */ })",
            "",
            "// For status only, avoid jsonParsed logs when you do not need them:",
            "getSignatureStatuses([sig], { searchTransactionHistory: false })",
            "",
            "// Kill switch: count credits in your client so one screen",
            "// cannot silently burn a day's plan on refresh."
          ]
        }
      },
      {
        "h": "Credits, rate limits and 429",
        "p": [
          "Exceeding the credits-per-second limit usually produces HTTP 429 or a provider-specific rate limit response. Exceeding the monthly pool may stop the service until the next cycle or require an upgrade. Because the two limits are separate, a plan with a large monthly pool can still throttle a burst of <code>getProgramAccounts</code> calls, and a high per-second limit does not help if the monthly quota is gone.",
          "If you are consistently near the limit, measure which calls consume the most credits by logging method names and response sizes. Often a single polling loop or an accidental debug page accounts for most of the usage. Moving that one call to a subscription or a cached value usually brings usage back under the plan."
        ],
        "note": "Credit weights are set by each provider and change over time. Check your provider's current pricing page or dashboard for the exact credits per method and the per-second and monthly limits on your plan."
      }
    ],
    "faq": [
      {
        "q": "How many credits does a Solana RPC call cost?",
        "a": "It depends on the method and the provider. Simple reads like getSlot or getBalance are cheap, getTransaction with parsed logs is heavier, and getProgramAccounts or full simulations cost much more. Your provider publishes the exact credit table."
      },
      {
        "q": "Why does getProgramAccounts cost so much?",
        "a": "It scans the node's account index for all accounts owned by a program, which can return a large amount of data and use significant memory and CPU. Many providers cap the number of accounts returned or disable the method on shared plans."
      },
      {
        "q": "What happens when I exceed my Solana RPC credits?",
        "a": "You may get HTTP 429 or a rate-limit error for the per-second limit, while exhausting the monthly pool can pause service until the billing cycle resets or you upgrade. Both are reported by your provider's dashboard."
      },
      {
        "q": "How can I use fewer credits without changing my app?",
        "a": "Batch account reads with getMultipleAccounts, cache static data, subscribe to WebSocket updates instead of polling, request fewer transaction fields and stop calling getProgramAccounts on every page view."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "Batching Solana reads without 429",
        "d": "Reducing request volume to stay under rate limits."
      },
      {
        "h": "/qa/solana-rpc-getprogramaccounts-disabled.html",
        "t": "getProgramAccounts disabled",
        "d": "Why providers restrict program-wide account scans."
      },
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "getMultipleAccounts 100-key limit",
        "d": "How to fetch many accounts in one RPC call."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-lastvalidblockheight-vs-slot",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "What is lastValidBlockHeight, and why isn't it just slot + 150?",
    "shortQ": "getLatestBlockhash returns both a blockhash and a lastValidBlockHeight, the block height after which the blockhash expires. Slots advance every 400 ms even when no block is produced, while block height counts only produced blocks, so 150 slots do not equal 150 block-height units. A blockhash lasts about 150 blocks, roughly 60 to 90 seconds, and you compare the current block height with lastValidBlockHeight.",
    "title": "Solana lastValidBlockHeight vs Slot: Blockhash Expiry | AutoCat",
    "desc": "lastValidBlockHeight is the block height at which a Solana blockhash expires. Why block height differs from slot, and how to use it to know when to rebuild a transaction.",
    "keywords": "solana lastValidBlockHeight, blockhash valid 150 blocks, solana block height vs slot, getLatestBlockhash lastValidBlockHeight, solana transaction expiry blockheight, solana blockhash expiration slot",
    "lede": "Every Solana transaction includes a recent blockhash and is valid only while that blockhash is recent. <code>getLatestBlockhash</code> returns the blockhash together with <code>lastValidBlockHeight</code>, the block height at which the transaction stops being processed. It is tempting to compute it as the current slot plus 150, but slots and block heights are different counters: slots are scheduled every 400 ms whether or not a block is produced, and block height only advances when a block is actually produced.",
    "short": [
      {
        "b": "lastValidBlockHeight is a block height.",
        "t": "It is compared with getBlockHeight (produced blocks), not getSlot (the 400 ms slot counter)."
      },
      {
        "b": "150 slots is not 150 heights.",
        "t": "Skipped slots advance the slot number but not the block height, so the expiry is defined in blocks to match blockhash age limits."
      },
      {
        "b": "Use it to time a rebuild.",
        "t": "Resend the same signed transaction while block height is below lastValidBlockHeight; once the height passes it, rebuild with a fresh blockhash."
      }
    ],
    "blocks": [
      {
        "h": "Slot versus block height",
        "p": [
          "A Solana slot is a 400-millisecond time window assigned to a leader who may produce a block. If the leader fails or is offline, the slot can be skipped and no block is produced. The slot number still advances. Block height counts only blocks that were actually produced and committed, so after a run of skipped slots the block height falls behind the slot number.",
          "The blockhash validity rule is defined in blocks: a blockhash is valid for about 150 blocks after it was created. <code>getLatestBlockhash</code> returns <code>lastValidBlockHeight</code> so you do not have to compute that yourself. Adding 150 to the current slot would overestimate the lifetime whenever slots are skipped and could make you resend a transaction that is already expired, or give up too early when blocks are produced every slot."
        ],
        "table": {
          "head": [
            "Field",
            "What it counts",
            "How it changes"
          ],
          "rows": [
            [
              "Slot",
              "400 ms time windows",
              "Every slot, even if skipped"
            ],
            [
              "Block height",
              "Produced and committed blocks",
              "Only when a block is produced"
            ],
            [
              "lastValidBlockHeight",
              "Block height when the blockhash expires",
              "Returned by getLatestBlockhash"
            ],
            [
              "Blockhash age",
              "About 150 blocks",
              "Measured in block height, not slot"
            ],
            [
              "Wall-clock lifetime",
              "Roughly 60 to 90 seconds",
              "Depends on how many slots produce blocks"
            ]
          ]
        }
      },
      {
        "h": "Using lastValidBlockHeight in a send loop",
        "p": [
          "Fetch the latest blockhash before signing and keep the lastValidBlockHeight. After broadcasting, poll the signature status and the current block height. While the block height is below lastValidBlockHeight and the signature is not confirmed or finalized, resending the same signed bytes is safe and can help it reach a leader. If the height passes lastValidBlockHeight, the transaction will no longer be processed; rebuild it with a new blockhash and sign again.",
          "Do not rebuild too early. A transaction with an old but still valid blockhash can still land. Rebuilding creates a new signature and risks both versions landing if the old one was already accepted by a leader. The standard pattern is to resend the same transaction until the block height passes the limit, then create a new one if it is still unconfirmed."
        ],
        "code": {
          "lines": [
            "// Get a blockhash with its expiry height",
            "const latest = await connection.getLatestBlockhash('confirmed');",
            "// latest.blockhash, latest.lastValidBlockHeight",
            "",
            "// Send the same signed transaction while it is valid",
            "const raw = tx.serialize();",
            "const sig = await connection.sendRawTransaction(raw, { skipPreflight: true });",
            "",
            "// Confirm loop",
            "while (true) {",
            "  const height = await connection.getBlockHeight('confirmed');",
            "  const status = (await connection.getSignatureStatuses([sig])).value[0];",
            "  if (status?.confirmationStatus === 'confirmed' || status?.confirmationStatus === 'finalized') break;",
            "  if (height > latest.lastValidBlockHeight) throw new Error('blockhash expired; rebuild');",
            "  await connection.sendRawTransaction(raw, { skipPreflight: true }); // resend same bytes",
            "  await new Promise(r => setTimeout(r, 2000));",
            "}"
          ]
        }
      },
      {
        "h": "Where the number 150 comes from",
        "p": [
          "Solana's runtime keeps a blockhash valid for a processing age of 150 blocks. A transaction referencing a blockhash older than that is rejected with 'Blockhash not found' or an expired blockhash error. The exact wall-clock lifetime depends on how many slots are skipped: if every slot produces a block, 150 blocks is about 60 seconds; with skips it can stretch toward 90 seconds or more.",
          "This is why a transaction can fail with BlockhashNotFound even when you just created it: if it sat in a wallet or script for longer than the blockhash lifetime before broadcast, or the RPC's latest blockhash was stale because the node was behind. Always fetch the blockhash from a healthy node right before signing and check the node's slot against the cluster."
        ],
        "note": "A durable nonce replaces the recent blockhash for transactions that must remain valid for long periods. The expiry rules for durable nonces are different: the nonce stays valid until it is used, not for 150 blocks."
      }
    ],
    "faq": [
      {
        "q": "How long is a Solana blockhash valid?",
        "a": "About 150 blocks, which is roughly 60 to 90 seconds of wall-clock time depending on how many slots are skipped. getLatestBlockhash returns lastValidBlockHeight so you can check expiry against the current block height."
      },
      {
        "q": "Why isn't lastValidBlockHeight slot + 150?",
        "a": "Slots and block heights are different counters. Slots advance every 400 ms even when no block is produced, while block height counts produced blocks. The blockhash age limit is defined in blocks, so the expiry is expressed as a block height."
      },
      {
        "q": "What happens if I send a transaction after lastValidBlockHeight?",
        "a": "The blockhash is too old and the transaction is rejected with Blockhash not found or an expired blockhash error. You need to rebuild the transaction with a fresh blockhash and sign it again."
      },
      {
        "q": "Should I rebuild and resend as soon as the transaction is slow?",
        "a": "No. While the block height is below lastValidBlockHeight, resend the same signed transaction bytes. Rebuilding early creates a new signature and risks duplicate execution if the original is also processed."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-blockhash-not-found-150-blocks.html",
        "t": "BlockhashNotFound after a minute",
        "d": "Why a Solana transaction fails when its blockhash expires."
      },
      {
        "h": "/qa/solana-durable-nonce-first-instruction.html",
        "t": "Durable nonce first instruction",
        "d": "A blockhash alternative for long-lived transactions."
      },
      {
        "h": "/qa/crypto-rpc-solana-transactionexpiredblockheightexceeded.html",
        "t": "TransactionExpiredBlockheightExceededError",
        "d": "The web3.js error thrown when the block height passes the limit."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-transactionexpiredblockheightexceeded",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "What does TransactionExpiredBlockheightExceededError mean in @solana/web3.js?",
    "shortQ": "It is the error @solana/web3.js throws when it is waiting for a transaction to confirm and the cluster's block height passes the blockhash's lastValidBlockHeight before confirmation. The transaction's blockhash is now expired and cannot be processed. Fetch a new blockhash, rebuild and re-sign the transaction, and resend it as a new signature.",
    "title": "TransactionExpiredBlockheightExceededError: Meaning and Fix | AutoCat",
    "desc": "Why @solana/web3.js throws TransactionExpiredBlockheightExceededError: the blockhash expired before confirmation, and the rebuild-and-resend fix.",
    "keywords": "TransactionExpiredBlockheightExceededError, solana web3.js transaction expired, blockheight exceeded solana, solana transaction timeout error, rebuild transaction new blockhash, TransactionExpiredTimeoutError",
    "lede": "When you use @solana/web3.js helpers such as sendAndConfirmTransaction or confirmTransaction, the library watches the block height while waiting for a signature to confirm. If the block height moves past the transaction's lastValidBlockHeight before it confirms, the library throws TransactionExpiredBlockheightExceededError. It is not a fee problem or a program error; it simply means the transaction's blockhash expired before any leader confirmed it. The fix is to rebuild with a fresh blockhash and send again.",
    "short": [
      {
        "b": "The blockhash expired unconfirmed.",
        "t": "The cluster's block height passed lastValidBlockHeight while web3.js was waiting, so the transaction can no longer be processed."
      },
      {
        "b": "Rebuild with a new blockhash.",
        "t": "Fetch getLatestBlockhash again, set it on the transaction, sign it and send it as a new transaction with a new signature."
      },
      {
        "b": "Do not wait forever on one signature.",
        "t": "A dropped transaction keeps the old signature from landing; check status, rebuild only after expiry and avoid duplicate sends of the old one."
      }
    ],
    "blocks": [
      {
        "h": "Where the error comes from",
        "p": [
          "In @solana/web3.js, <code>sendAndConfirmTransaction</code> and the internal confirmation loop track the transaction's blockhash expiry. The latest blockhash response includes a <code>lastValidBlockHeight</code>. If the current block height exceeds it and the signature has not reached the desired commitment, the loop stops and throws <code>TransactionExpiredBlockheightExceededError</code>.",
          "A related error is <code>TransactionExpiredTimeoutError</code>, thrown when a timeout is reached before confirmation without checking block height. Both mean the transaction did not confirm within the allowed window. The transaction may still have reached the chain later if the blockhash is somehow still valid, but once the block height has passed lastValidBlockHeight, processors will reject it as expired."
        ],
        "table": {
          "head": [
            "web3.js error",
            "Meaning",
            "Next step"
          ],
          "rows": [
            [
              "TransactionExpiredBlockheightExceededError",
              "Block height passed lastValidBlockHeight before confirmation",
              "Fetch new blockhash, rebuild, re-sign, resend"
            ],
            [
              "TransactionExpiredTimeoutError",
              "Confirmation timed out",
              "Check signature status before rebuilding"
            ],
            [
              "SendTransactionError",
              "RPC rejected the transaction or simulation failed",
              "Read the logs property for the program error"
            ],
            [
              "TransactionError",
              "The transaction was processed but failed on chain",
              "Decode meta.err and inspect logs"
            ]
          ]
        }
      },
      {
        "h": "Rebuilding and resending correctly",
        "p": [
          "Fetch a fresh blockhash with <code>getLatestBlockhash</code>, set it on the transaction message, re-sign with all required signers and send the new signed bytes. The new transaction has a new signature. Before rebuilding, check the original signature with <code>getSignatureStatuses</code> and search the transaction history; if the original was confirmed, rebuilding would risk executing the action twice for operations that are not idempotent.",
          "A better pattern than sendAndConfirmTransaction is to send with <code>sendRawTransaction</code> and run your own loop. Use <code>skipPreflight</code> if preflight is slowing you down, resend the same signed bytes every couple of seconds until confirmed or expired, and inspect <code>getSignatureStatuses</code> for the confirmation status. Handle expiry explicitly by rebuilding with a new blockhash."
        ],
        "code": {
          "lines": [
            "// Rebuild after TransactionExpiredBlockheightExceededError",
            "const latest = await connection.getLatestBlockhash('confirmed');",
            "transaction.recentBlockhash = latest.blockhash;",
            "transaction.lastValidBlockHeight = latest.lastValidBlockHeight; // if using helpers",
            "transaction.sign(...signers);",
            "const signature = await connection.sendRawTransaction(transaction.serialize(), {",
            "  skipPreflight: true,",
            "  maxRetries: 0",
            "});",
            "// then confirm with your own loop against getSignatureStatuses"
          ]
        }
      },
      {
        "h": "Why transactions expire without confirming",
        "p": [
          "The most common reasons are congestion: the transaction never reached a leader with enough priority fee, a compute unit limit that was too low, or a blockhash that was already old when signed. A transaction sent with a blockhash from a stale RPC node expires early because the node's latest blockhash is older than the cluster's. Fetch the blockhash from a healthy node and check the node's slot.",
          "Program errors do not usually surface as this error; the transaction lands in a block with an error status and web3.js reports a TransactionError or SendTransactionError. If you see expiry repeatedly, look at the transaction's priority fee, compute budget and recent blockhash age. Increasing the priority fee and resending the same signed transaction until expiry is the standard way to improve landing odds."
        ],
        "warn": "If the original transaction has a side effect such as a swap or transfer, check its signature status before rebuilding. Rebuilding and resending while the original might still land can execute the action twice."
      }
    ],
    "faq": [
      {
        "q": "What does TransactionExpiredBlockheightExceededError mean?",
        "a": "The block height passed the transaction's lastValidBlockHeight before the transaction confirmed, so its blockhash is now expired. The transaction can no longer be processed by the cluster and must be rebuilt with a new blockhash and signature."
      },
      {
        "q": "Will my transaction still land if I see this error?",
        "a": "Once the block height is past lastValidBlockHeight, validators reject the transaction as expired, so it will not land with that blockhash. Check the signature status to be sure it did not confirm just before the expiry, then rebuild."
      },
      {
        "q": "How do I avoid this error?",
        "a": "Fetch a fresh blockhash from a healthy node right before signing, set a priority fee and compute unit limit that will land, use skipPreflight and resend the same signed bytes until confirmed or expired, and rebuild only when the expiry passes."
      },
      {
        "q": "What is the difference from TransactionExpiredTimeoutError?",
        "a": "TransactionExpiredTimeoutError is thrown when a confirmation timeout elapses without checking the block height. TransactionExpiredBlockheightExceededError is specifically when the block height has passed the blockhash expiry. In both cases check the signature status before rebuilding."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-lastvalidblockheight-vs-slot.html",
        "t": "lastValidBlockHeight vs slot",
        "d": "How blockhash expiry is measured on Solana."
      },
      {
        "h": "/qa/crypto-rpc-solana-skip-preflight-max-retries.html",
        "t": "skipPreflight and maxRetries",
        "d": "Why web3.js confirmation can fail while the transaction is still resending."
      },
      {
        "h": "/qa/crypto-rpc-solana-getsignaturestatuses-confirm-loop.html",
        "t": "Solana confirmation loop",
        "d": "A reliable getSignatureStatuses confirmation pattern."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-replace-recent-blockhash-simulate",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Simulation",
    "question": "Why does simulating a Solana transaction fail with 'Blockhash not found', and what does replaceRecentBlockhash do?",
    "shortQ": "simulateTransaction runs the transaction against real cluster state, so if the blockhash is expired or unknown to the node, the simulation fails with BlockhashNotFound. Passing replaceRecentBlockhash: true asks the RPC to substitute a recent valid blockhash before simulating, so you can test the instructions without first fetching a fresh blockhash. It only affects the simulation, not a real send.",
    "title": "Solana simulateTransaction 'Blockhash Not Found' Fix | AutoCat",
    "desc": "simulateTransaction fails on an expired blockhash. replaceRecentBlockhash swaps in a valid one for the simulation only, letting you test instructions without sending a transaction.",
    "keywords": "solana simulateTransaction blockhash not found, replaceRecentBlockhash, simulateTransaction config, solana simulation blockhash expired, sigVerify false, simulateTransaction accounts, solana rpc simulate error",
    "lede": "Solana's <code>simulateTransaction</code> executes the transaction against the node's current state and returns logs, error, compute units used and account states. Because it is a real execution, the transaction's recent blockhash must be valid in the node's ledger. If you are testing instructions built earlier, or a blockhash from another node, the simulation may fail with BlockhashNotFound before it even reaches your program logic. The <code>replaceRecentBlockhash</code> option exists for exactly this case.",
    "short": [
      {
        "b": "Simulation checks the blockhash.",
        "t": "simulateTransaction validates the transaction like a real one, so an expired or unknown blockhash fails the simulation before your instructions run."
      },
      {
        "b": "replaceRecentBlockhash swaps in a valid hash.",
        "t": "With replaceRecentBlockhash: true, the RPC substitutes a recent blockhash for the simulation only so the instructions can be tested."
      },
      {
        "b": "It does not affect a real send.",
        "t": "The option changes only the simulated copy; the transaction you actually sign and send still needs its own fresh blockhash."
      }
    ],
    "blocks": [
      {
        "h": "The simulateTransaction config options",
        "p": [
          "simulateTransaction takes the transaction and a config object. <code>sigVerify: false</code> skips signature verification, which is useful when simulating an unsigned or partially built transaction. <code>replaceRecentBlockhash: true</code> replaces the transaction's blockhash with a recent valid one before simulation. <code>commitment</code> selects which bank to simulate against, and <code>accounts</code> requests the post-simulation state of specific accounts with an encoding such as base64.",
          "The reply includes <code>err</code> (the TransactionError or null), <code>logs</code>, <code>unitsConsumed</code>, <code>returnData</code>, <code>innerInstructions</code> and <code>accounts</code>. If the blockhash is the problem, the error arrives without your program having run and the logs show a blockhash failure or the error field is BlockhashNotFound. Setting replaceRecentBlockhash lets the rest of the simulation proceed."
        ],
        "table": {
          "head": [
            "Config option",
            "Default",
            "Effect"
          ],
          "rows": [
            [
              "sigVerify",
              "false",
              "Skip signature checks; useful for simulation"
            ],
            [
              "replaceRecentBlockhash",
              "false",
              "Swap the transaction blockhash for a recent valid one"
            ],
            [
              "commitment",
              "processed/finalized depending on client",
              "Which bank state to simulate against"
            ],
            [
              "accounts",
              "none",
              "Return post-simulation account data with encoding"
            ],
            [
              "minContextSlot",
              "none",
              "Require the node to be at least this slot"
            ]
          ]
        }
      },
      {
        "h": "Building a simulation call",
        "p": [
          "Construct the transaction, serialize it as base64 and send it in <code>simulateTransaction</code> with the config. If you have not built a full signed transaction, use <code>sigVerify: false</code> so the node does not reject the missing or dummy signature. Set <code>replaceRecentBlockhash: true</code> if the blockhash may be stale. Pass the addresses you want to inspect in <code>accounts</code>.",
          "Read the result carefully: a null <code>err</code> means the simulation would succeed, and <code>logs</code> show what the program did. A non-null <code>err</code> uses the same TransactionError shape as a real transaction, including InstructionError and Custom codes. The <code>unitsConsumed</code> tells you how much compute the transaction used so you can set the compute budget."
        ],
        "code": {
          "lines": [
            "const sim = await connection.simulateTransaction(transaction, {",
            "  sigVerify: false,",
            "  replaceRecentBlockhash: true,",
            "  commitment: 'confirmed',",
            "  accounts: {",
            "    encoding: 'base64',",
            "    addresses: [userAta.toBase58()]",
            "  }",
            "});",
            "",
            "console.log(sim.value.err);            // null or TransactionError JSON",
            "console.log(sim.value.logs);           // program logs",
            "console.log(sim.value.unitsConsumed);  // compute units used",
            "console.log(sim.value.accounts);       // post-sim account states"
          ]
        }
      },
      {
        "h": "Limits of simulation",
        "p": [
          "A simulation runs against one node's view of the bank at a chosen commitment. If state changes between simulation and the real send, the real transaction can fail even though the simulation passed. A simulated transaction also does not consume a blockhash or a signature, so a successful simulation is not a promise of landing.",
          "If you need to simulate as if sent by a specific account with signatures verified, build and sign the transaction with a fresh blockhash from the same node and pass <code>sigVerify: true</code>. That gives the most accurate check and also confirms the signer set is correct before broadcasting."
        ],
        "note": "replaceRecentBlockhash changes only the simulation copy of the transaction. The transaction you sign and send must carry its own valid blockhash from getLatestBlockhash."
      }
    ],
    "faq": [
      {
        "q": "Why does simulateTransaction fail with Blockhash not found?",
        "a": "The transaction's recent blockhash is expired or not known to the node being queried. The simulation validates the transaction before running instructions, so it fails before reaching your program. Fetch a fresh blockhash or pass replaceRecentBlockhash: true."
      },
      {
        "q": "What does replaceRecentBlockhash do in simulateTransaction?",
        "a": "It substitutes a recent valid blockhash for the transaction's blockhash in the simulated copy only. This lets the simulation proceed even if your blockhash is stale. It does not change the transaction you will actually send."
      },
      {
        "q": "Should sigVerify be false when simulating?",
        "a": "For a quick simulation of unsigned or partially built instructions, yes. For a final check before sending, sign the transaction with a fresh blockhash and use sigVerify: true so the simulation matches the real send more closely."
      },
      {
        "q": "Why did a simulation pass but the real transaction fail?",
        "a": "The simulation ran against a snapshot of the state. Between simulation and inclusion, other transactions can change account state, a blockhash can expire or a price can move. Simulation cannot guarantee the real transaction will have the same result."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Simulation passes but fails on chain",
        "d": "Why a simulated success can still fail when really sent."
      },
      {
        "h": "/qa/crypto-rpc-solana-simulation-inner-instructions-err.html",
        "t": "Reading simulation logs and err",
        "d": "How to decode the logs, inner instructions and error fields."
      },
      {
        "h": "/qa/crypto-rpc-solana-lastvalidblockheight-vs-slot.html",
        "t": "Blockhash expiry and block height",
        "d": "Why a blockhash goes stale and how long it lasts."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-skip-preflight-max-retries",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "What do skipPreflight and maxRetries actually do in Solana sendTransaction?",
    "shortQ": "By default sendTransaction runs a preflight simulation and rejects the transaction if it would fail. skipPreflight: true skips that simulation and submits the raw transaction directly, saving time but surfacing errors only on chain. maxRetries tells the RPC node how many times to try forwarding the transaction to a leader; it does not keep resending until the blockhash expires, so your app should resend the same signed bytes until confirmed or expired.",
    "title": "Solana sendTransaction: skipPreflight and maxRetries Explained | AutoCat",
    "desc": "What skipPreflight and maxRetries control in Solana sendTransaction, and why you need your own resend loop until the blockhash's lastValidBlockHeight.",
    "keywords": "solana skipPreflight, maxRetries sendTransaction, solana sendTransaction options, preflightCommitment, solana transaction landing, sendRawTransaction maxRetries, solana transaction not landing",
    "lede": "Solana's <code>sendTransaction</code> and <code>sendRawTransaction</code> take a few options that are easy to misread. Preflight is a simulation the RPC runs before forwarding the transaction; skipping it makes sending faster but removes the upfront error check. The <code>maxRetries</code> option is often misunderstood as a client-side retry loop. In most RPC nodes it controls forwarding attempts by the node, not repeated confirmation attempts, so a transaction can still be dropped before confirming even with retries set.",
    "short": [
      {
        "b": "Preflight is a simulation before forwarding.",
        "t": "With skipPreflight false, the node simulates the transaction and rejects it with an error and logs if it would fail."
      },
      {
        "b": "skipPreflight sends the raw bytes directly.",
        "t": "The node forwards the transaction to a leader without simulating; errors show up only when a leader processes it."
      },
      {
        "b": "maxRetries is node-side forwarding.",
        "t": "It is a limited number of retries by the RPC node, not a loop until confirmation; your app should resend the same signed transaction itself."
      }
    ],
    "blocks": [
      {
        "h": "The sendTransaction options",
        "p": [
          "The options object includes <code>skipPreflight</code>, <code>preflightCommitment</code>, <code>maxRetries</code> and <code>minContextSlot</code>. With <code>skipPreflight</code> false (the default), the RPC simulates the transaction against its bank and returns an error if the simulation fails, so you see program errors before sending. With <code>skipPreflight</code> true, the node does not simulate; the transaction is forwarded as-is, which is faster but returns only a signature if the node accepts it.",
          "<code>preflightCommitment</code> chooses the bank used for the simulation, often <code>finalized</code> or <code>confirmed</code>. <code>maxRetries</code> sets how many times the RPC node should forward the transaction to the leader. When it is zero or omitted on some RPCs, the node forwards once and forgets. Even when the node retries, it will not keep doing so for the whole blockhash lifetime; after it stops, the transaction is on its own unless another node has it."
        ],
        "table": {
          "head": [
            "Option",
            "Default",
            "What it does",
            "Trade-off"
          ],
          "rows": [
            [
              "skipPreflight",
              "false",
              "Simulate before forwarding",
              "Skipping is faster but errors appear only on chain"
            ],
            [
              "preflightCommitment",
              "finalized (varies)",
              "Bank used for the preflight simulation",
              "Later commitment gives more current state"
            ],
            [
              "maxRetries",
              "0 or RPC default",
              "Times the RPC node forwards to a leader",
              "Not a confirmation loop; short window"
            ],
            [
              "minContextSlot",
              "none",
              "Node must be at least this slot",
              "Prevents using a stale node"
            ]
          ]
        }
      },
      {
        "h": "A reliable landing loop",
        "p": [
          "The standard pattern for landing a transaction is: fetch a fresh blockhash and lastValidBlockHeight, sign once, then send the same signed bytes repeatedly until the signature status is confirmed or the block height passes lastValidBlockHeight. On each loop check <code>getSignatureStatuses</code>. Resending identical bytes does not create a new transaction or change the signature, so it is safe to repeat.",
          "Set <code>skipPreflight: true</code> in the resend loop to avoid paying the simulation cost every time and to avoid a stale preflight rejecting a transaction that would now succeed. Keep one initial send with preflight in development so you catch mistakes early. On Jito or other bundle services, the flow differs because the bundle is submitted to a block engine rather than the normal sendTransaction path."
        ],
        "code": {
          "lines": [
            "const latest = await connection.getLatestBlockhash('confirmed');",
            "const raw = transaction.serialize();",
            "const sig = await connection.sendRawTransaction(raw, {",
            "  skipPreflight: true,",
            "  maxRetries: 0,",
            "  preflightCommitment: 'confirmed'",
            "});",
            "",
            "let confirmed = false;",
            "while (!confirmed) {",
            "  const res = await connection.getSignatureStatuses([sig], { searchTransactionHistory: true });",
            "  const st = res.value[0];",
            "  if (st && (st.confirmationStatus === 'confirmed' || st.confirmationStatus === 'finalized')) {",
            "    if (st.err) throw new Error('transaction failed: ' + JSON.stringify(st.err));",
            "    confirmed = true; break;",
            "  }",
            "  const height = await connection.getBlockHeight('confirmed');",
            "  if (height > latest.lastValidBlockHeight) throw new Error('blockhash expired');",
            "  await connection.sendRawTransaction(raw, { skipPreflight: true, maxRetries: 0 });",
            "  await new Promise(r => setTimeout(r, 2000));",
            "}"
          ]
        }
      },
      {
        "h": "Why a transaction still does not land",
        "p": [
          "A low priority fee or compute unit price can leave a transaction at the back of the leader's queue. A compute unit limit that is too low causes it to fail on chain with a compute budget error. An old blockhash causes an immediate rejection. If the RPC node you use is not connected to the current leader well, other nodes may never see the transaction, which is why resending across multiple healthy RPCs helps.",
          "Skipping preflight hides errors that would have been caught before landing. If you skip preflight and your transaction fails on chain, inspect the signature status error and <code>getTransaction</code> logs, not the sendTransaction return value. The sendTransaction call returning a signature only means a node accepted the bytes for forwarding; it does not mean the transaction succeeded or even landed."
        ],
        "note": "sendTransaction returning a signature is not confirmation. Always check getSignatureStatuses for the confirmation status and err before treating the operation as done."
      }
    ],
    "faq": [
      {
        "q": "Is skipPreflight safe to use?",
        "a": "Yes for a resend loop after you have already verified the transaction. Skipping preflight saves time and avoids a stale simulation rejecting a valid transaction. The risk is that program errors only appear on chain after a leader processes it, so keep preflight on during development or use simulateTransaction separately."
      },
      {
        "q": "Does maxRetries keep retrying until the transaction lands?",
        "a": "No. maxRetries controls how many times the RPC node forwards the transaction to a leader, which is a short window. Your app should resend the same signed transaction until it is confirmed or the blockhash expires."
      },
      {
        "q": "Why does sendTransaction return a signature but the transaction never confirms?",
        "a": "The signature only shows the node accepted the transaction for forwarding. If no leader includes it before the blockhash expires, it is dropped. Low priority fee, low compute budget or poor connectivity to leaders are usual causes. Resend until lastValidBlockHeight and check the status."
      },
      {
        "q": "Should I rebuild the transaction if it is not landing?",
        "a": "Only after the blockhash has expired (block height past lastValidBlockHeight). While the blockhash is valid, resend the same signed bytes. Rebuilding early creates a new signature and risks both landing if the first is also processed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-getsignaturestatuses-confirm-loop.html",
        "t": "Solana confirmation loop",
        "d": "How to confirm a signature with getSignatureStatuses."
      },
      {
        "h": "/qa/crypto-rpc-solana-signature-returned-not-landed.html",
        "t": "Signature returned but not landed",
        "d": "Why a sendTransaction signature is not a confirmation."
      },
      {
        "h": "/qa/crypto-rpc-solana-transactionexpiredblockheightexceeded.html",
        "t": "TransactionExpiredBlockheightExceededError",
        "d": "What happens when the blockhash expires before landing."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-getsignaturestatuses-confirm-loop",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "How do I reliably confirm a Solana transaction with getSignatureStatuses?",
    "shortQ": "After sending, poll getSignatureStatuses with the signature array (up to 256), passing searchTransactionHistory: true if the transaction may be older than the node's recent cache. The returned status has confirmationStatus (processed, confirmed or finalized), slot and optional err. Loop until the desired commitment is reached or the block height passes lastValidBlockHeight, then rebuild if it expired.",
    "title": "Confirm a Solana Transaction: getSignatureStatuses Loop | AutoCat",
    "desc": "A reliable Solana confirmation loop: getSignatureStatuses, searchTransactionHistory, commitment levels, error checks and block hash expiry, with a code example.",
    "keywords": "getSignatureStatuses solana, confirm solana transaction, solana transaction confirmation code, searchTransactionHistory, solana confirmTransaction deprecated, solana tx status polling, confirmationStatus finalized",
    "lede": "On Solana, a signature returned by sendTransaction does not mean the transaction confirmed. Confirmation is checked by polling <code>getSignatureStatuses</code> for the signature and reading the <code>confirmationStatus</code> and <code>err</code> fields. A well-written loop knows which commitment level it needs, uses searchTransactionHistory for older signatures, stops on an error, and knows when the blockhash has expired so it can rebuild instead of waiting forever.",
    "short": [
      {
        "b": "Poll getSignatureStatuses with the signature.",
        "t": "Pass an array of up to 256 signatures; each returned status has confirmationStatus, slot and an optional err."
      },
      {
        "b": "Match the commitment you need.",
        "t": "processed is not yet voted on, confirmed has supermajority votes and finalized is irreversible. Stop at the level your action requires."
      },
      {
        "b": "Handle null and expiry.",
        "t": "A null status means the node has not seen it; if the block height passes lastValidBlockHeight, rebuild with a new blockhash."
      }
    ],
    "blocks": [
      {
        "h": "Reading a getSignatureStatuses response",
        "p": [
          "The response has a <code>context</code> with the slot the node answered at and a <code>value</code> array aligned with the signatures you passed. Each element is either null or an object with <code>slot</code>, <code>confirmations</code> (may be null for a rooted transaction), <code>err</code> and <code>confirmationStatus</code>. <code>confirmationStatus</code> is one of processed, confirmed or finalized, and the commitment you asked for determines the minimum status returned.",
          "By default the node only tracks recent signatures in a cache. For a signature that may be older, pass <code>searchTransactionHistory: true</code> so the node looks it up in its transaction history. A null element means the node has not seen that signature; it might be in flight, dropped, or seen by another node. Keep polling within the blockhash validity window."
        ],
        "table": {
          "head": [
            "Response field",
            "Meaning",
            "What to check"
          ],
          "rows": [
            [
              "value[i] is null",
              "Node has not seen the signature",
              "Keep polling; try another RPC if it persists"
            ],
            [
              "confirmationStatus: processed",
              "Seen in a block, not yet voted",
              "Not enough for most actions"
            ],
            [
              "confirmationStatus: confirmed",
              "Supermajority voted",
              "Common target for user-facing actions"
            ],
            [
              "confirmationStatus: finalized",
              "Rooted, irreversible",
              "Best for withdrawals and accounting"
            ],
            [
              "err",
              "Transaction failed on chain",
              "Decode with getTransaction logs; do not retry blindly"
            ],
            [
              "confirmations: null",
              "Rooted; no specific confirmation count",
              "Treat as finalized"
            ]
          ]
        }
      },
      {
        "h": "A confirmation loop you can copy",
        "p": [
          "Send the transaction with a fresh blockhash and keep <code>lastValidBlockHeight</code>. Loop: read block height, get statuses with searchTransactionHistory true, and break if the status meets your commitment. If the status has an error, fetch the transaction with logs to see why. If the block height passes the expiry and there is still no status, rebuild with a new blockhash and resend, unless the signature might have confirmed just before expiry, in which case check once more with history search.",
          "Sleep between polls, around one to two seconds, so you do not exhaust RPC rate limits. If you use a WebSocket, <code>signatureSubscribe</code> can push the confirmation, but the HTTP polling loop remains a simple fallback and avoids reliance on a single persistent connection."
        ],
        "code": {
          "lines": [
            "async function confirmSignature(connection, sig, lastValidBlockHeight, target = 'confirmed') {",
            "  const rank = { processed: 0, confirmed: 1, finalized: 2 };",
            "  while (true) {",
            "    const { value } = await connection.getSignatureStatuses([sig], {",
            "      searchTransactionHistory: true",
            "    });",
            "    const st = value[0];",
            "    if (st) {",
            "      if (st.err) throw new Error('on-chain error: ' + JSON.stringify(st.err));",
            "      if (st.confirmations === null ||",
            "          rank[st.confirmationStatus] >= rank[target]) return st;",
            "    }",
            "    const height = await connection.getBlockHeight('confirmed');",
            "    if (height > lastValidBlockHeight) throw new Error('expired');",
            "    await new Promise(r => setTimeout(r, 1500));",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Mistakes to avoid",
        "p": [
          "Do not treat a single null status as final. A transaction can take a few seconds to propagate and be confirmed; only after the blockhash expiry should you conclude it did not land. Do not loop forever without checking the block height, or a dropped transaction stalls your script indefinitely.",
          "Do not ignore <code>err</code>. A status object with a confirmationStatus and a non-null err means the transaction was processed and failed; it is confirmed as a failure. Fetch <code>getTransaction</code> with <code>maxSupportedTransactionVersion</code> and inspect the logs. Also be careful with commitment: querying status at processed may return a state that a fork later drops; use confirmed or finalized for decisions."
        ],
        "warn": "If you rebuild after expiry and send a new transaction, you create a new signature. Check the old signature status one last time with searchTransactionHistory before treating the action as failed, so a transaction that landed just before expiry is not executed twice."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between processed, confirmed and finalized on Solana?",
        "a": "Processed means the transaction is in a block but not yet voted on. Confirmed means a supermajority of stake voted on it. Finalized means it is rooted and cannot be reverted. Most user actions wait for confirmed; withdrawals and accounting often wait for finalized."
      },
      {
        "q": "Why does getSignatureStatuses return null?",
        "a": "The node has not seen that signature. The transaction may still be in flight, may have been dropped, or may have been processed by nodes you are not querying. Poll until the blockhash expires and try another RPC if needed."
      },
      {
        "q": "What is searchTransactionHistory for?",
        "a": "Without it, the node only checks a recent signature cache. With searchTransactionHistory: true, it also searches its transaction history, which finds older signatures that are no longer in the cache."
      },
      {
        "q": "Is confirmTransaction deprecated?",
        "a": "web3.js's confirmTransaction helper still exists in many versions but the recommended approach is your own loop with getSignatureStatuses and lastValidBlockHeight. A custom loop gives you control over commitment, timeouts, error handling and retries across RPCs."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Solana commitment levels",
        "d": "What processed, confirmed and finalized mean."
      },
      {
        "h": "/qa/crypto-rpc-solana-signature-returned-not-landed.html",
        "t": "Signature returned but not landed",
        "d": "Why sendTransaction returning a signature is not confirmation."
      },
      {
        "h": "/qa/crypto-rpc-solana-transactionexpiredblockheightexceeded.html",
        "t": "TransactionExpiredBlockheightExceededError",
        "d": "The web3.js expiry error this loop avoids."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-json-rpc-error-codes-32001-32016",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Errors",
    "question": "What do Solana JSON-RPC error codes -32001 to -32016 mean?",
    "shortQ": "Solana uses the JSON-RPC server-reserved range for its own errors. -32001 is BlockCleanedUp, -32002 SendTransactionPreflightFailure, -32003 signature verification failure, -32004 BlockNotAvailable, -32005 NodeUnhealthy, -32006 precompile failure, -32007 SlotSkipped, -32008 NoSnapshot, -32009 long-term storage slot skipped, -32010 KeyExcludedFromSecondaryIndex, -32011 TransactionHistoryNotAvailable, -32012 ScanError, -32013 signature length mismatch, -32014 BlockStatusNotAvailableYet, -32015 UnsupportedTransactionVersion and -32016 MinContextSlotNotReached.",
    "title": "Solana JSON-RPC Error Codes -32001 to -32016 Explained | AutoCat",
    "desc": "Solana's JSON-RPC server error codes from -32001 to -32016: what each means, the typical message and the retry or fix for each one.",
    "keywords": "solana json-rpc error codes, -32002 sendTransaction error, -32005 node is unhealthy, -32004 block not available, -32015 unsupported transaction version, -32016 min context slot, solana rpc error list",
    "lede": "When a Solana JSON-RPC call fails, the <code>error.code</code> is often a negative number between -32001 and -32016. These are node-defined server errors in the JSON-RPC reserved range. Some are transient node conditions such as NodeUnhealthy or BlockNotAvailable, some are request problems such as UnsupportedTransactionVersion, and some are transaction failures such as SendTransactionPreflightFailure. Matching the code to the right action avoids blind retries that never fix the cause.",
    "short": [
      {
        "b": "They are node-defined JSON-RPC codes.",
        "t": "Solana assigns -32001 to -32016 to its own RPC conditions, alongside standard codes like -32602 for invalid params."
      },
      {
        "b": "Some are retryable, some are fixes.",
        "t": "NodeUnhealthy and BlockNotAvailable are wait-and-retry; UnsupportedTransactionVersion and signature errors need a code change."
      },
      {
        "b": "Preflight errors carry the logs.",
        "t": "-32002 includes the simulation error and logs in data, which is where the real program error lives."
      }
    ],
    "blocks": [
      {
        "h": "The Solana server error codes",
        "p": [
          "Solana nodes return these codes in the JSON-RPC error object, usually with a message. Some include extra <code>data</code>: for example -32002 carries the simulation result and logs, and -32005 may report how many slots behind the node is. The list comes from the validator's RPC error definitions and expands as new releases add codes, so check your node version for codes newer than -32016.",
          "Standard JSON-RPC errors also appear: -32600 invalid request, -32601 method not found, -32602 invalid params and -32603 internal error. A -32602 on getBlock or getTransaction often comes from a wrong <code>maxSupportedTransactionVersion</code> type or an unsupported encoding for a versioned transaction."
        ],
        "table": {
          "head": [
            "Code",
            "Name",
            "Meaning",
            "Action"
          ],
          "rows": [
            [
              "-32001",
              "BlockCleanedUp",
              "Block is older than the node's retention",
              "Use an archive endpoint; use the first available block in the message"
            ],
            [
              "-32002",
              "SendTransactionPreflightFailure",
              "Preflight simulation failed",
              "Read data.logs and the simulation err; fix and resend"
            ],
            [
              "-32003",
              "TransactionSignatureVerificationFailure",
              "A signature does not verify",
              "Check signers and signing order; sign after finalizing the message"
            ],
            [
              "-32004",
              "BlockNotAvailable",
              "Block for slot not available yet",
              "Retry after a short delay"
            ],
            [
              "-32005",
              "NodeUnhealthy",
              "Node is behind or unhealthy",
              "Fail over or retry with backoff"
            ],
            [
              "-32006",
              "TransactionPrecompileVerificationFailure",
              "Precompile instruction failed",
              "Check the precompile data and signature"
            ],
            [
              "-32007",
              "SlotSkipped",
              "No block was produced for this slot",
              "Normal; move to the next slot"
            ],
            [
              "-32008",
              "NoSnapshot",
              "Node has no snapshot to serve",
              "Try another node"
            ],
            [
              "-32009",
              "LongTermStorageSlotSkipped",
              "Slot missing in long-term storage",
              "Treat as skipped"
            ],
            [
              "-32010",
              "KeyExcludedFromSecondaryIndex",
              "Key not in the node's secondary index",
              "Query another way or use a node with the index"
            ],
            [
              "-32011",
              "TransactionHistoryNotAvailable",
              "Node does not serve transaction history",
              "Use a different provider or archive node"
            ],
            [
              "-32012",
              "ScanError",
              "Account scan failed or was aborted",
              "Narrow filters or retry on a node with more capacity"
            ],
            [
              "-32013",
              "TransactionSignatureLenMismatch",
              "Signature count does not match message",
              "Rebuild the transaction with the correct signers"
            ],
            [
              "-32014",
              "BlockStatusNotAvailableYet",
              "Block status not known yet",
              "Retry after a short delay"
            ],
            [
              "-32015",
              "UnsupportedTransactionVersion",
              "Client did not declare support for the version",
              "Set maxSupportedTransactionVersion to the version in the message"
            ],
            [
              "-32016",
              "MinContextSlotNotReached",
              "Node has not reached minContextSlot",
              "Retry or route to a node that is ahead"
            ]
          ]
        }
      },
      {
        "h": "Handling them in code",
        "p": [
          "Classify the error code before deciding what to do. Transient node codes (-32004, -32005, -32008, -32014, -32016) are worth retrying with backoff or failing over to another RPC. Request codes (-32015, -32013, -32003) need a change to the request or the signing code. Transaction-level codes (-32002) need you to read the simulation logs and fix the transaction itself.",
          "For -32002, the <code>data</code> field is the most useful part: it contains the simulation result with the transaction error, logs and units consumed. Do not simply retry the same transaction; decode the InstructionError or custom program error and correct the instruction, account list or compute budget."
        ],
        "code": {
          "lines": [
            "try {",
            "  await connection.sendRawTransaction(raw);",
            "} catch (e) {",
            "  const code = e.code ?? e.error?.code;",
            "  if (code === -32002) {",
            "    console.error('Preflight failed:', e.data?.logs ?? e.message);",
            "  } else if (code === -32015) {",
            "    // message names the version; use maxSupportedTransactionVersion",
            "  } else if ([-32004, -32005, -32014, -32016].includes(code)) {",
            "    // transient: back off or switch RPC",
            "  } else {",
            "    throw e;",
            "  }",
            "}"
          ]
        }
      },
      {
        "h": "Versioned transaction errors",
        "p": [
          "Versioned transactions (v0 and later) require the caller to declare the maximum version it can decode when requesting blocks or transactions. Omitting it produces -32015 with a message telling you which version the node found. Passing the value as a string instead of a number produces -32602 invalid params, which is easy to miss because the message may not name the field.",
          "For getBlock and getTransaction, set <code>maxSupportedTransactionVersion: 0</code> or the version your client supports as a JSON number. If your client cannot parse a newer version, decode the transaction manually or upgrade the SDK. Newer mainnet blocks can carry version 1 transactions, so an outdated option can fail on recent slots while older blocks work."
        ],
        "note": "Error codes from -32001 upward come from the node software and can expand with new releases. Check the validator release notes or the RPC error source if you see a code not in this table."
      }
    ],
    "faq": [
      {
        "q": "What does Solana error -32002 mean?",
        "a": "SendTransactionPreflightFailure: the node simulated the transaction before sending it and the simulation failed. The data field contains the simulation error and logs. Read the logs, fix the transaction and resend; do not just retry the same bytes."
      },
      {
        "q": "What does -32005 NodeUnhealthy mean?",
        "a": "The RPC node is behind the cluster or unhealthy. Its message often states how many slots behind it is. Retry with backoff or fail over to another healthy RPC endpoint."
      },
      {
        "q": "How do I fix -32015 UnsupportedTransactionVersion?",
        "a": "Pass maxSupportedTransactionVersion as a JSON number set to the version named in the error (often 0, or 1 for newer transactions) in your getBlock, getTransaction or blockSubscribe request."
      },
      {
        "q": "Which Solana RPC errors should I retry?",
        "a": "Transient node conditions such as BlockNotAvailable (-32004), NodeUnhealthy (-32005), NoSnapshot (-32008), BlockStatusNotAvailableYet (-32014) and MinContextSlotNotReached (-32016) can be retried with backoff. Request and transaction errors need a fix."
      }
    ],
    "links": [
      {
        "h": "/errors/rpc-429-rate-limit.html",
        "t": "Solana RPC 429 rate limit",
        "d": "HTTP rate limiting and free endpoint limits."
      },
      {
        "h": "/qa/crypto-rpc-solana-minimum-context-slot-32016.html",
        "t": "Solana -32016 MinContextSlotNotReached",
        "d": "Why a node has not reached the minContextSlot yet."
      },
      {
        "h": "/errors/blockhash-not-found-expired.html",
        "t": "Blockhash not found or transaction expired",
        "d": "The most common Solana sendTransacton error."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-simulation-inner-instructions-err",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Simulation",
    "question": "How do I read innerInstructions and err from a Solana simulateTransaction result?",
    "shortQ": "simulateTransaction returns a value with err, logs, unitsConsumed and innerInstructions. innerInstructions is an array of {index, instructions} groups where index is the outer instruction that triggered the CPI, and each inner instruction has programIdIndex, accounts and data. err uses the same TransactionError shape as a real failure, so an InstructionError [i, ...] points to the outer instruction index i.",
    "title": "Reading Solana Simulation Logs, Inner Instructions and Err | AutoCat",
    "desc": "How to decode a Solana simulateTransaction response: err structure, logs, unitsConsumed and innerInstructions with their outer instruction index and program IDs.",
    "keywords": "solana simulateTransaction result, innerInstructions solana, solana simulation err, unitsConsumed simulateTransaction, solana transaction error json, solana program logs decode, solana simulation accounts",
    "lede": "Solana's <code>simulateTransaction</code> response is a compact record of what would happen if the transaction ran: whether it errored, the program logs, the compute units used, the post-state of accounts you asked for and the inner instructions created by cross-program invocations. Reading it methodically — first <code>err</code>, then <code>logs</code>, then <code>innerInstructions</code> — tells you which instruction failed and which program inside a CPI returned the error.",
    "short": [
      {
        "b": "err is a TransactionError object.",
        "t": "It mirrors a real failed transaction: InstructionError with an index and either a string variant or a Custom code, possibly nested for CPI."
      },
      {
        "b": "innerInstructions lists CPI calls.",
        "t": "Each group has an index for the outer instruction that invoked it and a list of inner instructions with programIdIndex, accounts and data."
      },
      {
        "b": "logs and unitsConsumed explain the rest.",
        "t": "Program logs show invoke and error messages; unitsConsumed tells you what compute budget to set."
      }
    ],
    "blocks": [
      {
        "h": "The simulation response fields",
        "p": [
          "The <code>value</code> object returned by simulateTransaction contains <code>err</code>, <code>logs</code>, <code>accounts</code>, <code>unitsConsumed</code>, <code>returnData</code>, <code>innerInstructions</code> (when requested) and <code>replacementBlockhash</code> if replaceRecentBlockhash was used. <code>err</code> is null when the simulation succeeded. <code>logs</code> contains the runtime's lines such as 'Program &lt;id&gt; invoke [1]', 'Program log: ...' and 'Program &lt;id&gt; failed: custom program error: 0x1'.",
          "<code>innerInstructions</code> appears when the simulation trace includes them (request it in the config with innerInstructions: true if the client exposes the option). Each group has an <code>index</code>, the zero-based outer instruction that made the CPI, and an array of <code>instructions</code>. Each inner instruction identifies its program by <code>programIdIndex</code>, which indexes the combined account keys list (including loaded addresses for versioned transactions), and carries its <code>accounts</code> and <code>data</code>."
        ],
        "table": {
          "head": [
            "Field",
            "Type",
            "Use"
          ],
          "rows": [
            [
              "err",
              "TransactionError or null",
              "Whether it failed and why; InstructionError index is the outer instruction"
            ],
            [
              "logs",
              "string array",
              "Program invoke, log and error lines"
            ],
            [
              "innerInstructions",
              "array of {index, instructions}",
              "CPIs emitted by each outer instruction"
            ],
            [
              "unitsConsumed",
              "number",
              "Compute units used; informs setComputeUnitLimit"
            ],
            [
              "accounts",
              "array or null",
              "Post-simulation account states if requested"
            ],
            [
              "returnData",
              "{programId, data} or null",
              "Data returned by the program"
            ]
          ]
        }
      },
      {
        "h": "Finding the failing instruction and program",
        "p": [
          "An <code>err</code> of the form <code>{\"InstructionError\":[2,{\"Custom\":6001}]}</code> means outer instruction index 2 failed with custom error 6001. Get the outer instruction at index 2 from your transaction message; its program id is the program that returned the error. If the error is nested, such as <code>{\"InstructionError\":[2,{\"InstructionError\":[0,{\"Custom\":1}]}]}</code>, outer instruction 2 made a CPI and the inner instruction at index 0 failed.",
          "To map the inner instruction to a program, use its <code>programIdIndex</code> against the message's account keys. For versioned transactions, append the loaded addresses from the message's address table lookups. The logs also show 'Program &lt;id&gt; invoke [depth]' and 'Program &lt;id&gt; failed' lines in order, which can confirm which program failed."
        ],
        "code": {
          "lines": [
            "const sim = await connection.simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true });",
            "const v = sim.value;",
            "",
            "if (v.err) {",
            "  console.log('err:', JSON.stringify(v.err));",
            "  // example: { InstructionError: [ 2, { Custom: 6001 } ] }",
            "  // outer instruction index = v.err.InstructionError[0]",
            "  // inner error = v.err.InstructionError[1]",
            "}",
            "console.log(v.unitsConsumed);",
            "for (const group of v.innerInstructions ?? []) {",
            "  for (const ix of group.instructions) {",
            "    console.log('outer', group.index, 'inner programIdIndex', ix.programIdIndex, 'data', ix.data);",
            "  }",
            "}",
            "console.log(v.logs.join('\\n'));"
          ]
        }
      },
      {
        "h": "Reading logs and unitsConsumed",
        "p": [
          "The logs are the runtime's execution trace. 'Program log:' lines are what the program printed; 'Program data:' lines carry return data; 'Program &lt;id&gt; invoke [1]' shows the entry point and 'Program &lt;id&gt; consumed &lt;n&gt; of &lt;m&gt; compute units' shows per-program usage. A failure line names the program and the error, which is a good cross-check against the structured err.",
          "<code>unitsConsumed</code> is the compute used for the transaction in the simulation. Add a margin when setting the ComputeBudget instruction's compute unit limit, commonly 10 to 20 percent, because real execution can consume slightly more than simulation. A compute limit that is too low produces a compute budget error on chain even when the simulation looked close to fitting."
        ],
        "note": "For versioned transactions, programIdIndex in innerInstructions indexes the combined list of static account keys plus loaded addresses from lookup tables. Account for the lookup table keys before mapping an index to an address."
      }
    ],
    "faq": [
      {
        "q": "What does InstructionError [2, { Custom: 6001 }] mean in a simulation result?",
        "a": "Outer instruction number 2 (zero-based) failed with a program custom error code 6001. If that program is an Anchor program, 6001 maps to an Anchor error in the 6000 range; check the program's IDL or error list."
      },
      {
        "q": "How do I link an inner instruction's programIdIndex to an address?",
        "a": "Index the transaction message's account keys array with programIdIndex. For a versioned transaction, concatenate the static account keys with the loaded addresses from the address lookup tables before indexing."
      },
      {
        "q": "Why is innerInstructions missing from simulateTransaction?",
        "a": "Inner instructions may not be returned by default depending on the client and config. Request them in the simulation config if the client supports it, or read the invoke lines in logs to follow the CPI tree."
      },
      {
        "q": "Should I set the compute unit limit to the exact unitsConsumed?",
        "a": "No. Add a small margin, typically 10 to 20 percent, because actual execution can differ from simulation. A limit that is too low fails the transaction with a compute budget error on chain."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "InstructionError index explained",
        "d": "Which instruction failed in the InstructionError array."
      },
      {
        "h": "/qa/crypto-rpc-solana-replace-recent-blockhash-simulate.html",
        "t": "simulateTransaction blockhash errors",
        "d": "Fix BlockhashNotFound in simulation with replaceRecentBlockhash."
      },
      {
        "h": "/qa/solana-simulate-transaction-passes-onchain-fails.html",
        "t": "Simulation passes but fails on chain",
        "d": "Why a successful simulation does not guarantee success."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-minimum-context-slot-32016",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "What does 'Minimum context slot has not been reached' mean on Solana?",
    "shortQ": "Solana RPC requests can include a minContextSlot parameter, asking the node not to answer from a bank older than that slot. If the node has not yet reached the slot, it returns JSON-RPC error -32016 MinContextSlotNotReached with data showing the node's current context slot. Retry after a moment, route to a node that is further ahead, or omit minContextSlot.",
    "title": "Solana -32016: Minimum Context Slot Not Reached | AutoCat",
    "desc": "Solana error -32016 MinContextSlotNotReached: what minContextSlot does, why a node has not reached it, and how to retry or fail over correctly.",
    "keywords": "minContextSlot solana, -32016 solana, minimum context slot not reached, minContextSlotNotReached, solana rpc context slot, solana stale rpc read, solana read your writes",
    "lede": "Solana nodes answer reads from a specific bank, identified by a slot. If you send a request to several RPC nodes, one may be a little behind and return state from an older slot even though another node has already processed your transaction. The <code>minContextSlot</code> parameter prevents that: the node must have reached at least that slot or it returns error -32016. It is common right after a transaction is sent, when you immediately read an account at the slot where the transaction landed.",
    "short": [
      {
        "b": "minContextSlot sets a freshness floor.",
        "t": "The node will only answer if its current bank slot is at least the minContextSlot you passed."
      },
      {
        "b": "-32016 means the node is behind.",
        "t": "The node has not reached the requested slot yet; the error data includes its current contextSlot so you can see how far behind it is."
      },
      {
        "b": "Retry or route elsewhere.",
        "t": "Wait briefly and retry, send the request to a node that is further ahead, or omit minContextSlot if stale reads are acceptable."
      }
    ],
    "blocks": [
      {
        "h": "When to use minContextSlot",
        "p": [
          "After sending a transaction you often want to read the resulting account state, such as a token balance or a pool reserve. If your RPC provider load-balances requests across several nodes, the write confirmation may have come from node A at slot 300,000,000 while the next read goes to node B still at slot 299,999,990. Without a floor, you read stale state and think the transaction did not change anything.",
          "Passing <code>minContextSlot</code> equal to the slot of the transaction's confirmation forces the node to answer only if it is at least that current. If it is behind, it returns -32016 and you can retry or choose another node. The response's <code>context.slot</code> tells you which slot actually answered, so you can also verify freshness without minContextSlot."
        ],
        "table": {
          "head": [
            "Situation",
            "What you get",
            "What to do"
          ],
          "rows": [
            [
              "Node at or after minContextSlot",
              "Normal result with context.slot",
              "Use the result; check context.slot if freshness matters"
            ],
            [
              "Node behind minContextSlot",
              "-32016 MinContextSlotNotReached",
              "Retry after a short delay or fail over"
            ],
            [
              "Node unhealthy or behind",
              "-32005 NodeUnhealthy",
              "Fail over to a healthy node"
            ],
            [
              "Read after own transaction at slot S",
              "Use minContextSlot = S",
              "Ensures you see at least the post-transaction state"
            ]
          ]
        }
      },
      {
        "h": "Handling -32016 in code",
        "p": [
          "Catch the error code and treat it like a transient lag. A retry after 200 to 500 milliseconds usually succeeds if the node catches up. If you use multiple RPC endpoints, pick one whose <code>getSlot</code> is at least the minContextSlot before sending the read. Avoid tight retry loops, which add load without making the node catch up faster.",
          "If a request is not tied to a recent write, omit minContextSlot. Most general reads can tolerate a slot or two of staleness. The parameter is most valuable for read-after-write consistency, especially when the user's next action depends on the result of the previous transaction."
        ],
        "code": {
          "lines": [
            "async function readFresh(connection, pubkey, minSlot) {",
            "  for (let i = 0; i < 5; i++) {",
            "    try {",
            "      return await connection.getAccountInfo(pubkey, {",
            "        commitment: 'confirmed',",
            "        minContextSlot: minSlot",
            "      });",
            "    } catch (e) {",
            "      if (e.code === -32016) {",
            "        await new Promise(r => setTimeout(r, 300));",
            "        continue;",
            "      }",
            "      throw e;",
            "    }",
            "  }",
            "  throw new Error('node has not reached slot ' + minSlot);",
            "}"
          ]
        }
      },
      {
        "h": "Why the node lags behind",
        "p": [
          "A load-balanced RPC provider runs many nodes. Some may be a little behind the cluster tip or serving a different commitment level: a node answering at processed may still be catching up to confirmed. A single node also processes requests in parallel and may schedule a read against a bank from just before a new block. These gaps are tiny but visible when you compare context slots.",
          "A node that is consistently far behind returns -32005 NodeUnhealthy or sends its leader-slots-behind count. If you see -32016 repeatedly with the same node, it is not keeping up; switch providers or ask your provider to route the region to a healthy endpoint."
        ],
        "note": "minContextSlot is a request parameter on many Solana RPC methods such as getAccountInfo, getBalance, getTokenAccountBalance and getLatestBlockhash. Not every method supports it; check the method's parameters in the RPC docs."
      }
    ],
    "faq": [
      {
        "q": "What does Solana error -32016 mean?",
        "a": "MinContextSlotNotReached: the RPC node's current slot is below the minContextSlot you requested. Retry after a short delay or use a node that is further ahead; the error's data includes the node's current context slot."
      },
      {
        "q": "Why did minContextSlot cause an error instead of returning old data?",
        "a": "The whole point of minContextSlot is to refuse stale data. If the node cannot satisfy the freshness floor, it returns -32016 rather than answering from an older bank. That is correct behavior for read-after-write consistency."
      },
      {
        "q": "Does minContextSlot affect the commitment level?",
        "a": "No. commitment picks processed, confirmed or finalized; minContextSlot adds a minimum slot the node's underlying state must have reached. You can combine both, for example commitment confirmed with minContextSlot equal to the slot where your transaction confirmed."
      },
      {
        "q": "How do I avoid -32016?",
        "a": "Use a provider with healthy nodes close to the tip, retry on the error with a short delay, or omit minContextSlot for reads that do not depend on the very latest state."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-json-rpc-error-codes-32001-32016.html",
        "t": "Solana JSON-RPC error codes",
        "d": "All of -32001 to -32016 and their actions."
      },
      {
        "h": "/qa/solana-commitment-processed-confirmed-finalized.html",
        "t": "Solana commitment levels",
        "d": "How processed, confirmed and finalized differ."
      },
      {
        "h": "/qa/solana-rpc-node-behind-slots.html",
        "t": "Node is behind or stale slot",
        "d": "What a lagging RPC endpoint means for your reads."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-signature-returned-not-landed",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Solana",
    "question": "My Solana sendTransaction returned a signature — does that mean it landed?",
    "shortQ": "No. The signature is the transaction ID, returned as soon as an RPC node accepts the bytes for forwarding. It does not mean a leader included the transaction. The transaction can still be dropped if its priority fee is too low, its compute limit is too small or its blockhash expires. Confirm it with getSignatureStatuses and resend the same signed bytes until confirmed or expired.",
    "title": "Solana sendTransaction Signature Returned but Not Landed | AutoCat",
    "desc": "A Solana signature from sendTransaction is a transaction ID, not a confirmation. Why transactions fail to land after sending and how to resend and confirm.",
    "keywords": "solana sendTransaction returns signature, solana transaction not landing, solana signature not confirmed, solana dropped transaction, sendRawTransaction signature, solana transaction status null",
    "lede": "On Solana, <code>sendTransaction</code> and <code>sendRawTransaction</code> resolve with a base58 signature when a node accepts the transaction for forwarding. That signature is the transaction's ID, derived from the signed bytes. Returning it only means the node is willing to relay the bytes; it can still be dropped by leaders, expire with its blockhash or fail on chain. Treating the signature as success is the most common reason apps show a completed action that never happened.",
    "short": [
      {
        "b": "The signature is the transaction ID.",
        "t": "It is computed from the signed transaction and returned when the RPC accepts it for forwarding, before any block includes it."
      },
      {
        "b": "It can still be dropped.",
        "t": "A low priority fee, tight compute limit or expired blockhash can keep the transaction out of any block."
      },
      {
        "b": "Confirm with getSignatureStatuses.",
        "t": "Poll the signature until its status is confirmed or finalized and err is null, or until the blockhash expires."
      }
    ],
    "blocks": [
      {
        "h": "What the signature does and does not prove",
        "p": [
          "A Solana signature is 64 bytes encoded in base58, computed over the transaction's message and the fee payer's signature. Any node can derive the same signature from the same signed bytes. When you receive it from sendTransaction, the node has accepted the transaction into its forwarding path. If the node skipped preflight, this does not even mean the transaction would simulate successfully.",
          "The signature does not prove that a leader received it, that it executed, or that its instructions succeeded. The <code>getSignatureStatuses</code> response is the source of truth. A status of null means the node has not seen it; processed, confirmed and finalized mean it was included at that commitment; an <code>err</code> field means it executed and failed."
        ],
        "table": {
          "head": [
            "Observation",
            "Means",
            "Next step"
          ],
          "rows": [
            [
              "sendTransaction resolves with signature",
              "Node accepted for forwarding",
              "Start confirming; do not show success yet"
            ],
            [
              "getSignatureStatuses value null",
              "Node has not seen it",
              "Resend the same signed bytes while blockhash is valid"
            ],
            [
              "confirmationStatus processed/confirmed/finalized",
              "Included in a block at that commitment",
              "Check err; treat as done at required commitment"
            ],
            [
              "err is non-null",
              "Transaction executed and failed",
              "Get logs with getTransaction and fix the cause"
            ],
            [
              "block height > lastValidBlockHeight and still null",
              "Expired without landing",
              "Rebuild with new blockhash and resend"
            ]
          ]
        }
      },
      {
        "h": "Why a transaction can fail to land",
        "p": [
          "Solana leaders schedule transactions by priority fee and compute unit price. A transaction with a low or zero priority fee can wait at the back of the queue and expire. A compute unit limit that is too low causes a failure on chain instead of a drop, which the status will show with an error. An old blockhash is rejected immediately. If the RPC node is not well connected to current leaders, the transaction may never reach one.",
          "Sending the same signed bytes again to the same or another RPC is safe: identical bytes produce the same signature and the network deduplicates by signature. Rebuild the transaction only after the blockhash has expired, and check the old signature one last time first to avoid executing the action twice."
        ],
        "code": {
          "lines": [
            "const sig = await connection.sendRawTransaction(raw, { skipPreflight: true });",
            "// sig is only a transaction ID. Confirm it:",
            "",
            "const res = await connection.getSignatureStatuses([sig], { searchTransactionHistory: true });",
            "const st = res.value[0];",
            "",
            "if (!st) {",
            "  // not seen yet: resend the same raw bytes and wait",
            "} else if (st.err) {",
            "  // included and failed: fetch logs",
            "  const tx = await connection.getTransaction(sig, { maxSupportedTransactionVersion: 1 });",
            "  console.error(tx.meta.logs);",
            "} else {",
            "  // included: check confirmationStatus for commitment",
            "}"
          ]
        }
      },
      {
        "h": "Improving landing odds",
        "p": [
          "Add a priority fee with the ComputeBudget program's setComputeUnitPrice instruction, and set a compute limit based on simulation with a buffer. Fetch the blockhash from a healthy node right before signing. Resend the transaction every couple of seconds until confirmed or until the block height passes <code>lastValidBlockHeight</code>, and consider sending to more than one healthy RPC or through a Jito bundle for time-sensitive transactions.",
          "Check the transaction's error after it lands. A status with an error is a real result: for example a program custom error or a compute budget exceeded error. That is different from a transaction that never landed, which stays null until expiry and consumes no fees on chain."
        ],
        "warn": "Never treat the signature from sendTransaction as proof that a swap or transfer completed. Confirm the signature status and check err before updating balances or telling the user the action is done."
      }
    ],
    "faq": [
      {
        "q": "Does a Solana signature mean the transaction succeeded?",
        "a": "No. The signature means a node accepted the transaction for forwarding. It may never land, may land with an error, or may land later. Success is shown by getSignatureStatuses with a confirmed status and a null err."
      },
      {
        "q": "Is it safe to send the same signed transaction again?",
        "a": "Yes. The signature is derived from the signed bytes, so resending identical bytes keeps the same transaction ID and the network deduplicates it. It cannot be executed twice with the same signature."
      },
      {
        "q": "Why does getSignatureStatuses return null after sendTransaction?",
        "a": "The node that accepted the transaction forwarded it, but the node you are querying has not seen it in a block yet. It may be in flight or dropped. Resend the same bytes and poll until the blockhash expires; use searchTransactionHistory true for older signatures."
      },
      {
        "q": "When should I rebuild the Solana transaction?",
        "a": "Only after the current block height passes the transaction's lastValidBlockHeight without confirmation. While the blockhash is valid, resend the same signed bytes. Rebuilding early creates a new signature and risks duplicate execution."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-skip-preflight-max-retries.html",
        "t": "skipPreflight and maxRetries",
        "d": "What the send options control and why resending is up to your app."
      },
      {
        "h": "/qa/crypto-rpc-solana-getsignaturestatuses-confirm-loop.html",
        "t": "Solana confirmation loop",
        "d": "How to confirm a signature with getSignatureStatuses."
      },
      {
        "h": "/qa/crypto-rpc-solana-transactionexpiredblockheightexceeded.html",
        "t": "TransactionExpiredBlockheightExceededError",
        "d": "What happens when a transaction never lands before expiry."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-nonce-too-low-already-known-underpriced",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Ethereum",
    "question": "What is the difference between 'nonce too low', 'already known' and 'replacement transaction underpriced'?",
    "shortQ": "'Already known' means this exact transaction is already in the node's mempool. 'Nonce too low' means a transaction with this nonce has already been mined or replaced, so the account's next nonce is higher. 'Replacement transaction underpriced' means a conflicting transaction with the same nonce is pending and your bump fee is not high enough to replace it. Each points to a different next action.",
    "title": "Ethereum RPC: nonce too low vs already known vs underpriced | AutoCat",
    "desc": "Three eth_sendRawTransaction errors that look similar but mean different things: already known (in mempool), nonce too low (already mined) and replacement underpriced (fee bump too small).",
    "keywords": "nonce too low, already known, replacement transaction underpriced, eth_sendRawTransaction errors, ethereum transaction underpriced, replacement fee bump 10 percent, geth txpool errors",
    "lede": "When you broadcast a raw transaction, the node checks it against the mempool and the account's nonce. Three responses sound like variations of a duplicate error but mean different things. Knowing which one you got tells you whether to wait, stop, or raise the fee. The node is not being arbitrary: each message reflects a specific validation rule in the transaction pool.",
    "short": [
      {
        "b": "'Already known' — it is in the mempool.",
        "t": "The exact same signed transaction is already queued for inclusion; a duplicate submission is ignored."
      },
      {
        "b": "'Nonce too low' — that nonce is used.",
        "t": "A transaction with this nonce already confirmed or was replaced, so the account's current nonce is higher than yours."
      },
      {
        "b": "'Replacement underpriced' — bump the fee.",
        "t": "A conflicting transaction with the same nonce is pending, and your new fee does not exceed the node's replacement threshold."
      }
    ],
    "blocks": [
      {
        "h": "What each message means",
        "p": [
          "The transaction pool checks the sender's nonce and existing transactions. If the account's confirmed nonce is already at or above the transaction's nonce, it returns 'nonce too low' — this covers both a transaction that already confirmed and one that was replaced by another transaction with the same nonce. If the exact same transaction hash is already in the pool, it returns 'already known'.",
          "If a different pending transaction with the same nonce exists, the new one is treated as a replacement. The node requires the replacement to raise the fee by a minimum percentage over the old one (geth's default price bump is 10 percent for the fee fields). If the new fee does not clear that threshold, it returns 'replacement transaction underpriced'."
        ],
        "table": {
          "head": [
            "Error",
            "What exists",
            "Next action"
          ],
          "rows": [
            [
              "already known",
              "Same tx hash in mempool",
              "Wait; no action; the first send is in progress"
            ],
            [
              "nonce too low",
              "Nonce already used on chain",
              "Check receipt; tx confirmed or replaced; use the next nonce"
            ],
            [
              "replacement transaction underpriced",
              "Same nonce tx pending with a higher fee",
              "Raise maxFeePerGas and maxPriorityFeePerGas above the bump threshold"
            ],
            [
              "transaction underpriced",
              "Gas price below the node's minimum",
              "Raise the gas price; typical on private/low-fee chains"
            ],
            [
              "intrinsic gas too low",
              "Gas limit below intrinsic cost",
              "Raise the gas limit"
            ],
            [
              "insufficient funds for gas * price + value",
              "Balance below worst-case cost",
              "Add ETH or lower gas limit / max fee"
            ]
          ]
        }
      },
      {
        "h": "Fixing each case",
        "p": [
          "For 'nonce too low', fetch <code>eth_getTransactionCount(sender, 'latest')</code>. If it equals your transaction's nonce plus one, the transaction confirmed or was replaced. Check <code>eth_getTransactionReceipt</code> for the original hash. To send the action again, use the new pending nonce. If you were trying to replace a transaction, the fact that the nonce is already used means another transaction won.",
          "For 'replacement transaction underpriced', rebuild the replacement with the same nonce and raise both the max fee and the priority fee enough to exceed the node's threshold. If the original was a legacy transaction, raise gasPrice; for an EIP-1559 transaction, raise maxFeePerGas and maxPriorityFeePerGas. Also make sure the new max fee covers the current base fee."
        ],
        "code": {
          "lines": [
            "# Diagnose a rejected raw transaction",
            "nonce_confirmed = eth_getTransactionCount(sender, 'latest')",
            "nonce_pending   = eth_getTransactionCount(sender, 'pending')",
            "",
            "# nonce too low            -> tx.nonce < nonce_confirmed",
            "# already known            -> eth_getTransactionByHash(txhash) is non-null",
            "# replacement underpriced  -> same nonce pending and fee bump too small",
            "",
            "# Replacement fee rule (geth default bump ~10%):",
            "new_max_fee      = old_max_fee      * 110 // 100",
            "new_max_priority = old_max_priority * 110 // 100"
          ]
        }
      },
      {
        "h": "Why duplicate errors are common",
        "p": [
          "Retries and multiple RPC endpoints cause 'already known' responses even when the first broadcast worked. Wallets that poll pending transactions and retry submission trigger the same message. The fix is to check the transaction hash with getTransactionByHash before assuming a failure: if a node returns the transaction object, it is in the mempool or already mined.",
          "A cancelled transaction can also produce 'nonce too low' when you later try to resend the original: the cancel transaction used the same nonce and confirmed first. Only one transaction per nonce can be mined, so the nonce is permanently consumed."
        ],
        "note": "These messages come from the node's transaction pool, not from consensus. The same raw transaction might be rejected by one node and accepted by another if their mempools or fee policies differ, so retrying on another healthy node can help with underpriced or fee-floor errors."
      }
    ],
    "faq": [
      {
        "q": "Why can a resend return either 'already known' or 'nonce too low'?",
        "a": "'Already known' means the exact same transaction is already in the mempool waiting to be mined. 'Nonce too low' means a transaction with that nonce is already confirmed or replaced, so this transaction can never be included. One means wait; the other means the transaction is final or lost."
      },
      {
        "q": "Why does a replacement say 'replacement transaction underpriced'?",
        "a": "A different transaction with the same nonce is pending, and your new fee does not raise the fee enough above the old one. Geth's default requires roughly a 10 percent bump on the fee fields. Raise both the max fee and priority fee, and ensure the max fee covers the current base fee."
      },
      {
        "q": "How much do I need to bump a replacement fee?",
        "a": "At least the node's price bump threshold, commonly 10 percent higher on maxFeePerGas and maxPriorityFeePerGas than the transaction being replaced, and the new fee must be enough for the current base fee. Wallets use the threshold automatically when you press speed up."
      },
      {
        "q": "What does plain 'transaction underpriced' mean without 'replacement'?",
        "a": "It usually means the gas price is below the node's minimum accepted price, often seen on private chains or nodes with a higher minimum gas price. Raise the gas price to the node's minimum and resend."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-already-known-raw-transaction.html",
        "t": "eth_sendRawTransaction already known",
        "d": "What the duplicate broadcast response means in detail."
      },
      {
        "h": "/qa/crypto-eth-nonce-gap-queued-pending-transaction.html",
        "t": "Ethereum nonce gap",
        "d": "Why a transaction can be stuck queued behind a missing nonce."
      },
      {
        "h": "/qa/crypto-metamask-nonce-too-low-stuck-transaction.html",
        "t": "MetaMask nonce too low",
        "d": "How the wallet shows and fixes the same nonce problem."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-eth-call-succeeds-tx-fails",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Simulation",
    "question": "Why did my eth_call simulation pass but the real Ethereum transaction fail?",
    "shortQ": "eth_call runs against a snapshot of state with whatever fields you pass, and defaults for from, value and block can differ from your real transaction. The state can change between the simulation and the block your transaction lands in: other transactions swap the price, use up a limit or change an allowance, or the base fee or gas limit differs. A simulation is a prediction, not a guarantee.",
    "title": "Why eth_call Succeeds and the Real Transaction Fails | AutoCat",
    "desc": "eth_call simulates against a block snapshot. State changes, default sender/value, block tags and gas differences can make the real Ethereum transaction revert even after a passing call.",
    "keywords": "eth_call succeeds transaction fails, eth_call simulation different result, ethereum transaction reverted after eth_call, eth_call default from, state change between simulation and mined, eth_call vs real transaction",
    "lede": "Before sending a transaction, wallets and dApps often call <code>eth_call</code> to check the result. It executes the call against the state of a chosen block and returns the output or revert data without mining anything. A pass is a good sign, but it is not a promise: the call may have used a different sender, value or block than the real transaction, and the blockchain state can change before your transaction is included. Understanding those gaps explains most 'simulation passed, transaction failed' cases.",
    "short": [
      {
        "b": "eth_call uses defaults for missing fields.",
        "t": "If you omit from or value, the call may run as the zero address with zero ETH, so msg.sender and msg.value differ from the real transaction."
      },
      {
        "b": "The state moves after simulation.",
        "t": "Prices, balances and limits change while the transaction waits; a slippage or deadline check can then fail in the block where it lands."
      },
      {
        "b": "Simulate at the right block and fields.",
        "t": "Pass the same from, to, value, data, gas and block tag, and simulate against pending when other transactions are waiting."
      }
    ],
    "blocks": [
      {
        "h": "Inputs that differ between eth_call and the real transaction",
        "p": [
          "An <code>eth_call</code> object can include <code>from</code>, <code>to</code>, <code>gas</code>, <code>gasPrice</code>, <code>value</code>, <code>data</code> and a block tag. If the caller does not specify <code>from</code>, the node often uses the zero address, and <code>value</code> defaults to zero. A contract that checks the caller's balance, allowance or <code>msg.value</code> will behave differently than in your real transaction. A <code>gas</code> limit too low can make a borderline call fail, while an unlimited one can let it pass.",
          "The block tag also matters. Calling against <code>latest</code> uses the latest mined block and ignores transactions already pending in the mempool. If your real transaction depends on a pending approval or another swap, the simulation can see a different allowance or pool state. Some clients let you call against <code>pending</code> to include mempool transactions or use state overrides."
        ],
        "table": {
          "head": [
            "Difference",
            "Effect on simulation",
            "Fix"
          ],
          "rows": [
            [
              "from omitted",
              "msg.sender is not your account",
              "Pass the real from address"
            ],
            [
              "value omitted",
              "msg.value is 0",
              "Pass the real value"
            ],
            [
              "block tag latest",
              "Pending state changes ignored",
              "Simulate against pending or after prior txs confirm"
            ],
            [
              "Gas limit differs",
              "Borderline calls pass or fail differently",
              "Use the gas limit the transaction will have"
            ],
            [
              "State changed before mining",
              "Slippage, deadline or balance check fails",
              "Set realistic slippage and deadline; size trades reasonably"
            ]
          ]
        }
      },
      {
        "h": "Why state can change after a passing simulation",
        "p": [
          "Between your simulation and the block that includes your transaction, other transactions can consume the same liquidity, move the price or use up an allowance. A swap that passed with 1 percent slippage can revert if someone else trades first and the price moves more than that. A mint that passed can revert if the supply cap is reached. A deadline check can fail if your transaction waits in the mempool past the deadline you set.",
          "Gas conditions also change. A simulation may pass with a gas limit that is just enough at the simulated state, but if the real state causes a different code path the transaction can run out of gas. Wallets usually add a buffer to the estimate; a manual limit below that buffer increases the chance of an out-of-gas failure."
        ],
        "code": {
          "lines": [
            "// A simulation that matches the real transaction",
            "const call = {",
            "  from: userAddress,",
            "  to: routerAddress,",
            "  value: '0x0',",
            "  data: router.interface.encodeFunctionData('swapExactTokensForTokens', args),",
            "  gas: '0x30d40'  // 200,000 gas, same as the transaction will use",
            "};",
            "const result = await provider.call({ ...call, blockTag: 'pending' });",
            "",
            "// If it reverts, decode the revert data with the ABI.",
            "// If it passes, still set a deadline and slippage on the swap"
          ]
        }
      },
      {
        "h": "How to make simulations more trustworthy",
        "p": [
          "Pass every field your transaction will use. For a swap, simulate with the exact router function, the same amount and the same deadline and slippage parameters. Simulate at <code>pending</code> if another transaction needs to run first, or wait for the approval transaction to confirm before simulating the swap. On chains or providers that support state overrides, you can test hypothetical balances, but that is for analysis rather than for the real send.",
          "Read the revert data when the transaction fails. A slippage error, deadline error, insufficient allowance or insufficient balance tells you exactly what changed. Tune the parameters accordingly: a slightly higher slippage tolerance, a longer deadline, or splitting a large trade into smaller pieces. A simulation that passes is not a commitment; the chain state at your block decides."
        ],
        "note": "eth_call returns revert data without charging a fee. It is the right tool to test a call before spending gas, but it runs against a snapshot and cannot account for transactions that will run before yours."
      }
    ],
    "faq": [
      {
        "q": "Why does eth_call pass but the transaction revert?",
        "a": "The simulation ran against a different state or with different fields. It may have used a different from or value, a latest block that ignored pending transactions, or a state that changed before your transaction landed. A slippage, deadline or balance check can fail later."
      },
      {
        "q": "Does eth_call use my wallet address as msg.sender?",
        "a": "Only if you pass it in the from field. If from is omitted, the node may use the zero address, so any contract logic checking msg.sender sees a different caller. Always include from for an accurate simulation."
      },
      {
        "q": "Should I simulate against latest or pending?",
        "a": "Use latest for a view of the last confirmed state and pending when you want to include transactions already in the mempool. If your transaction depends on an approval or another pending action, wait for it to confirm or simulate against pending."
      },
      {
        "q": "Can I rely on simulation to avoid failed transactions?",
        "a": "Simulation catches many mistakes before you pay gas, but it cannot predict how the state will change before your transaction is included. Use realistic slippage and deadline settings and a gas limit with a buffer to reduce the chance of an on-chain revert."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-estimate-gas-vs-eth-call-revert.html",
        "t": "eth_estimateGas vs eth_call",
        "d": "Why estimateGas can fail when eth_call succeeds."
      },
      {
        "h": "/qa/crypto-rabby-wallet-simulation-mismatch.html",
        "t": "Why wallet simulation differs from on chain",
        "d": "How wallet simulators can show a different outcome."
      },
      {
        "h": "/qa/crypto-eth-failed-reverted-transaction-still-pays-gas.html",
        "t": "Why a reverted transaction costs gas",
        "d": "The fee charged when the real transaction fails."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-eth-sendtransaction-method-not-found",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Ethereum",
    "question": "Why does eth_sendTransaction fail while eth_sendRawTransaction works?",
    "shortQ": "eth_sendTransaction asks the node to sign and send from an account it manages, so it only works on a node that holds unlocked private keys, like a local development node. Hosted RPC providers such as Infura and Alchemy do not hold your keys and answer with method not found or an error. Sign the transaction locally and submit the signed bytes with eth_sendRawTransaction instead.",
    "title": "eth_sendTransaction Method Not Found: Sign Locally Instead | AutoCat",
    "desc": "Why hosted Ethereum RPCs reject eth_sendTransaction: they do not hold private keys. Sign the transaction in your wallet or library and send it with eth_sendRawTransaction.",
    "keywords": "eth_sendTransaction method not found, eth_sendTransaction vs eth_sendRawTransaction, infura eth_sendTransaction, ethereum rpc sign transaction, hosted node send raw transaction, web3 sendTransaction error",
    "lede": "Ethereum's JSON-RPC has two methods for sending a transaction. <code>eth_sendTransaction</code> takes an unsigned transaction object and asks the node to sign it with an account the node controls. <code>eth_sendRawTransaction</code> takes a transaction that is already signed and broadcasts its bytes. A hosted RPC provider never has your private keys, so the first method is disabled there. You sign locally with a wallet, library or hardware device and use the second.",
    "short": [
      {
        "b": "eth_sendTransaction needs the node to hold keys.",
        "t": "The node signs with an account in its keystore, so it only works on local dev nodes or nodes you configure with unlocked accounts."
      },
      {
        "b": "Hosted RPCs do not hold your keys.",
        "t": "Infura, Alchemy and similar providers answer eth_sendTransaction with an error such as method not found for security reasons."
      },
      {
        "b": "Sign locally and send raw bytes.",
        "t": "Use a wallet, ethers/viem with a signer or a hardware wallet to sign, then call eth_sendRawTransaction with the serialized transaction."
      }
    ],
    "blocks": [
      {
        "h": "The two methods compared",
        "p": [
          "In <code>eth_sendTransaction</code>, the parameters are a transaction object with <code>from</code> and no signature. The node looks up the account's private key in its keystore, signs the transaction and broadcasts it. That requires the node to hold keys; geth exposes unlocked accounts only when started with a keystore and an unlock command, and development tools like Hardhat and Anvil pre-fund test accounts for this purpose.",
          "<code>eth_sendRawTransaction</code> takes a hex string of a signed transaction. The node verifies the signature recovers a valid sender and checks the nonce, balance and fees, then broadcasts. The private key never leaves your wallet or signing library. All production wallets and applications use this path."
        ],
        "table": {
          "head": [
            "Method",
            "Input",
            "Who signs",
            "Works on hosted RPC"
          ],
          "rows": [
            [
              "eth_sendTransaction",
              "Unsigned tx object",
              "The node's keystore",
              "No"
            ],
            [
              "eth_sendRawTransaction",
              "Signed raw bytes",
              "Your wallet or library",
              "Yes"
            ],
            [
              "wallet_sendTransaction",
              "Tx request",
              "The browser wallet",
              "Yes (through the wallet's provider)"
            ],
            [
              "Local dev node (Hardhat/Anvil)",
              "Unsigned tx object",
              "Test accounts",
              "Yes, local only"
            ]
          ]
        }
      },
      {
        "h": "Signing locally with a library",
        "p": [
          "With ethers or viem, connect a Wallet or local account to a provider and call the contract or send a transaction; the library signs it and sends the raw bytes through the provider. In the browser, a wallet provider injects an EIP-1193 interface where the wallet signs with the user's approval. In both cases the RPC endpoint only receives signed bytes.",
          "If you have a private key for a server-side script, keep it in an environment variable or a secret manager, never in source control. For higher security, use a hardware wallet or an external signer service so the key is not on the server at all."
        ],
        "code": {
          "lines": [
            "// ethers v6: sign locally, send raw through a hosted provider",
            "const wallet = new ethers.Wallet(process.env.PRIVATE_KEY, provider);",
            "const tx = await wallet.sendTransaction({ to, value, gasLimit: 21000n });",
            "await tx.wait();",
            "",
            "// Low-level equivalent:",
            "const signed = await wallet.signTransaction({ to, value, gasLimit: 21000n, nonce, chainId });",
            "await provider.send('eth_sendRawTransaction', [signed]);"
          ]
        }
      },
      {
        "h": "When eth_sendTransaction is actually available",
        "p": [
          "A local geth node started with unlocked accounts, an Anvil or Hardhat node, or a private node for your own test accounts can accept <code>eth_sendTransaction</code>. Some node providers for dedicated infrastructure may allow accounts you configure. But on any shared or hosted endpoint, expecting <code>eth_sendTransaction</code> to work is a sign that the library is using the wrong provider mode.",
          "If a dApp fails with 'method not found' on a write but reads work, check whether it is sending an unsigned transaction to the RPC. Switching from a JSON-RPC provider alone to a browser wallet provider or creating a local signer fixes it. The read methods like eth_call and eth_getBalance work on any node because they do not need keys."
        ],
        "warn": "Never share a private key or seed phrase with an RPC provider or a website to make eth_sendTransaction work. The provider does not need and should not have your keys; sign locally and send raw bytes."
      }
    ],
    "faq": [
      {
        "q": "Why does Infura say eth_sendTransaction is not supported?",
        "a": "Infura does not hold private keys, so it cannot sign a transaction on your behalf. It disables eth_sendTransaction for security. Sign the transaction locally or in a wallet and submit the signed bytes with eth_sendRawTransaction."
      },
      {
        "q": "What is the difference between eth_sendTransaction and eth_sendRawTransaction?",
        "a": "eth_sendTransaction passes an unsigned object and asks the node to sign with an account it manages. eth_sendRawTransaction passes an already signed transaction. Only a node that controls the keys can do the first; every node can relay the second."
      },
      {
        "q": "Why does my local Hardhat node accept eth_sendTransaction?",
        "a": "A local development node holds pre-funded test accounts with known keys and leaves them unlocked so tools can send transactions from them. This is for testing only; never use these keys on mainnet."
      },
      {
        "q": "Do I need to change my code to use eth_sendRawTransaction?",
        "a": "If you use a wallet library with a connected signer, it already signs and sends raw transactions. Only code that builds an unsigned object and calls eth_sendTransaction directly on a hosted RPC needs to add a signer step."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-invalid-sender-chain-id-eip155.html",
        "t": "Invalid sender after signing",
        "d": "What the node checks on a signed raw transaction."
      },
      {
        "h": "/qa/crypto-eth-already-known-raw-transaction.html",
        "t": "Already known raw transaction",
        "d": "What the node returns for a duplicate raw broadcast."
      },
      {
        "h": "/qa/crypto-eth-revert-custom-error-selector-decode.html",
        "t": "Decode revert errors",
        "d": "Why eth_call works while the write fails."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-getlogs-reorg-disappear-indexer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · eth_getLogs",
    "question": "Why did logs disappear from my Ethereum indexer after a reorg?",
    "shortQ": "Logs come from blocks in a particular chain. If a reorg replaces those blocks with a competing chain, the logs from the replaced blocks are no longer canonical and disappear from eth_getLogs queries against the new chain. An indexer should wait for a confirmation depth or the finalized block before treating logs as permanent, and should store block hashes to detect and re-process reorged ranges.",
    "title": "Ethereum Logs and Reorgs: Why Indexers Must Wait for Finality | AutoCat",
    "desc": "An Ethereum reorg replaces blocks, so logs from the old blocks vanish from the canonical chain. How to index logs safely with confirmation depth, block hashes and re-scans.",
    "keywords": "ethereum getLogs reorg, logs disappeared after reorg, indexer reorg handling ethereum, finalized block logs, eth_getLogs confirmation depth, ethereum reorg indexer, block hash reorg detect",
    "lede": "An Ethereum block is not permanent the moment it is mined. A competing chain with more work can replace the last block or two, and occasionally deeper runs. When a reorg happens, the transactions from the replaced blocks either return to the mempool or disappear, and the logs they emitted are gone from the canonical chain. An indexer that stored those logs without checking for reorgs ends up with entries that no longer match the chain.",
    "short": [
      {
        "b": "Logs belong to a block on a chain.",
        "t": "If the block is reorged out, its logs are no longer returned for the canonical chain and should be removed from your index."
      },
      {
        "b": "Wait for confirmations or finalized.",
        "t": "Process logs only after a few confirmations, or use the finalized block tag for irreversible data."
      },
      {
        "b": "Store block hashes and re-scan.",
        "t": "Keep the block hash with each log; when a reorg changes a hash, re-query that range and reconcile."
      }
    ],
    "blocks": [
      {
        "h": "What a reorg does to logs",
        "p": [
          "A reorg happens when a competing chain with more total proof of work replaces blocks that a node had accepted. Shallow one-block reorgs happen naturally when two validators propose blocks for the same slot or nearby slots. The transactions in the replaced block that are still valid usually get included in the next block on the winning chain, emitting their logs again, but at a different block number and possibly in a different order.",
          "For an indexer, the effect is that previously fetched logs for the affected block numbers are no longer on the canonical chain. Querying eth_getLogs for those block numbers again returns the winning chain's logs, not the old ones. You must remove the old entries and insert the new ones based on block hash, log index and transaction hash."
        ],
        "table": {
          "head": [
            "Strategy",
            "Depth",
            "How it handles reorgs"
          ],
          "rows": [
            [
              "Index at latest",
              "0 conf",
              "Sees logs that may disappear; highest reorg risk"
            ],
            [
              "Confirmation buffer",
              "e.g. 12 blocks",
              "Re-query only blocks that are unlikely to reorg"
            ],
            [
              "Finalized tag",
              "Ethereum finality (~2 epochs)",
              "Logs are irreversible but delayed"
            ],
            [
              "Block hash tracking",
              "Any depth",
              "Detect mismatches and re-scan the affected range"
            ]
          ]
        }
      },
      {
        "h": "A reorg-safe indexing pattern",
        "p": [
          "Process blocks in chunks and store the block number, block hash and log index for each entry. Before advancing your cursor, compare the block hashes you stored with the current canonical hashes from the RPC. If a hash changed, walk back to the last matching block, delete everything from the changed range, and re-query logs for the new canonical range.",
          "Wait a small confirmation buffer before committing a block's logs, and consider using the <code>finalized</code> block tag for balances or settlement data that must never be rolled back. For near-real-time dashboards, a buffer of a few blocks is usually enough; for accounting, finalized is safer."
        ],
        "code": {
          "lines": [
            "// Simplified reorg-aware log indexing loop",
            "const cursor = await db.getLastIndexedBlock();",
            "const safeHead = (await provider.getBlockNumber()) - CONFIRMATIONS;",
            "",
            "// 1) verify the last stored block hash is still canonical",
            "const storedHash = await db.getBlockHash(cursor);",
            "const canonicalHash = (await provider.getBlock(cursor))?.hash;",
            "if (storedHash && storedHash !== canonicalHash) {",
            "  // find the fork point and roll back",
            "  await db.rollbackToMatchingHash(provider);",
            "  continue;",
            "}",
            "",
            "// 2) process up to safeHead in chunks",
            "const logs = await provider.getLogs({ fromBlock: cursor + 1, toBlock: safeHead, address, topics });",
            "await db.insertLogsWithBlockHashes(logs);",
            "await db.setLastIndexedBlock(safeHead);"
          ]
        }
      },
      {
        "h": "What about log subscriptions",
        "p": [
          "WebSocket <code>eth_subscribe</code> log subscriptions deliver logs as blocks arrive, which makes them fast but also exposes them to reorgs. Some clients include a <code>removed: true</code> flag when a log is no longer canonical, so a subscriber can delete the matching entry. Not every client or provider sends removal notifications reliably, and a dropped WebSocket can miss events altogether.",
          "A robust indexer usually polls eth_getLogs in chunks or combines subscriptions with a periodic reconciliation pass that re-checks the last N blocks by block hash. The reconciliation catches both missed logs and reorged-out logs."
        ],
        "note": "A reorged-out transaction that returns to the mempool may be included again with the same hash if it does not conflict with a transaction in the winning chain. Its logs will reappear at a new block number, so deduplicate by transaction hash and log index, not block number alone."
      }
    ],
    "faq": [
      {
        "q": "Why did logs I indexed earlier disappear from eth_getLogs?",
        "a": "The blocks that contained them were reorganized out of the canonical chain. eth_getLogs against the new canonical chain returns the winning blocks' logs, so your stored entries from the old blocks are stale and should be rolled back."
      },
      {
        "q": "How many confirmations before logs are safe?",
        "a": "Ethereum finality is about two epochs (roughly 12 to 15 minutes) and blocks at finalized are irreversible under honest assumptions. Many indexers use a smaller buffer of a few blocks for dashboards and finalized for accounting or settlement data."
      },
      {
        "q": "Does eth_subscribe tell me when a log is removed?",
        "a": "Some clients send a log notification with a removed: true flag when a log is no longer canonical. Support varies by client and provider, so do not rely on it alone; periodically reconcile recent block hashes."
      },
      {
        "q": "Can the same transaction appear twice after a reorg?",
        "a": "The transaction hash is stable, but it can be included at a different block number after a reorg. Deduplicate by transaction hash and log index rather than by block number, and replace the stored block details when it reappears."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-websocket-disconnect-resubscribe.html",
        "t": "EVM WebSocket disconnects and resubscribes",
        "d": "Backfilling missed logs after a websocket reconnect."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-result-limit-block-range.html",
        "t": "eth_getLogs result and range limits",
        "d": "Why a large log query fails and how to chunk it."
      },
      {
        "h": "/qa/crypto-rpc-evm-getblock-latest-stale-load-balancer.html",
        "t": "Stale latest block from a load-balanced RPC",
        "d": "Why block hashes can differ between RPC calls."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-getblock-latest-stale-load-balancer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Nodes",
    "question": "Why does eth_getBlockByNumber('latest') return a stale block or null from a load-balanced RPC?",
    "shortQ": "A hosted RPC endpoint is often a load balancer in front of many nodes that can be a few blocks apart or still syncing. Each request may land on a different node, so 'latest' can return an older block, a null block, or a nonce/receipt that seems behind the previous call. Pin the block number explicitly, check that the returned block number is fresh, or use a single sticky node or provider endpoint.",
    "title": "Why a Load-Balanced RPC Returns a Stale 'latest' Block | AutoCat",
    "desc": "Load-balanced Ethereum RPCs route requests to nodes at different heights. Why latest, nonce and receipt reads can disagree and how to get consistent answers.",
    "keywords": "eth_getBlockByNumber latest stale, load balanced rpc inconsistent, rpc returns null block, ethereum rpc node behind, block number lag rpc, rpc load balancer latest block, eth_blockNumber behind",
    "lede": "When you call a hosted Ethereum RPC, your request does not go to one fixed node. The provider runs a pool of nodes behind a load balancer and spreads requests across them for capacity and redundancy. Nodes are not perfectly synchronized: one may be at block N, another at N-1, and one may be catching up after a restart. A sequence of calls can therefore see different block heights, which explains weird results like a balance or receipt that appears to go backward.",
    "short": [
      {
        "b": "Load-balanced calls hit different nodes.",
        "t": "Each request can be served by a different backend node at a slightly different height."
      },
      {
        "b": "'latest' means the node's latest.",
        "t": "It is the latest block known to the node that answered, not necessarily the cluster tip."
      },
      {
        "b": "Pin a block or verify the height.",
        "t": "Use an explicit block number or hash, check the returned number, and retry if it is older than expected."
      }
    ],
    "blocks": [
      {
        "h": "How inconsistency shows up",
        "p": [
          "The <code>eth_blockNumber</code> and <code>eth_getBlockByNumber('latest')</code> calls return whatever node handles the request. If node A is one block ahead of node B, two consecutive calls can go from height 20,000,001 to 20,000,000. A transaction receipt may appear null on one call and present on the next, and a pending nonce or log query may jump backward, because it hit a node that has not yet processed the latest block.",
          "A node that is restarting or catching up can return null for a block by number or fail calls entirely. Some providers route to the nearest region, and a failover event can switch you to a node behind the others. These behaviors are normal for shared infrastructure and seldom last more than a few seconds."
        ],
        "table": {
          "head": [
            "Symptom",
            "Cause",
            "Mitigation"
          ],
          "rows": [
            [
              "Block number goes backward between calls",
              "Different backend nodes at different heights",
              "Pin a block number or use a provider with a consistent node"
            ],
            [
              "Receipt null then non-null",
              "Request hit a lagging node",
              "Retry with the tx hash and check block number"
            ],
            [
              "getBlockByNumber returns null",
              "Node syncing or block not present",
              "Retry or another RPC; check block range"
            ],
            [
              "Log query misses latest block",
              "Node behind or reorg",
              "Wait a confirmation buffer and re-query"
            ],
            [
              "Nonce appears lower than before",
              "Lagging node answered",
              "Use pending nonce after a fresh block or pin a block"
            ]
          ]
        }
      },
      {
        "h": "Getting consistent reads",
        "p": [
          "For anything that must be consistent, pass an explicit block number or block hash instead of 'latest'. For example, read <code>eth_blockNumber</code> once, then call <code>eth_getBalance(address, blockNumber)</code> and <code>eth_getLogs</code> over a range anchored to that number. Every call then targets the same canonical chain state even if it lands on a different node (as long as all nodes have that block).",
          "Use <code>eth_getBlockByHash</code> when you need a specific block, such as the block where a transaction confirmed. For real-time updates, a WebSocket subscription to <code>newHeads</code> gives you a sequence from one connection, which is more consistent than repeated 'latest' polls across a load balancer. Some providers offer a dedicated node or archive endpoint with fewer hops for consistent backend behavior."
        ],
        "code": {
          "lines": [
            "# Pin a block number across multiple calls",
            "bn = eth_blockNumber()                     # hex string",
            "block = eth_getBlockByNumber(bn, false)",
            "balance = eth_getBalance(address, bn)     # same block",
            "logs = eth_getLogs({ fromBlock: bn, toBlock: bn, address })",
            "",
            "# Verify a node is not stale",
            "bn1 = int(eth_blockNumber(), 16)",
            "bn2 = int(eth_blockNumber(), 16)",
            "# large jumps or decreases hint at node sync issues or failover"
          ]
        }
      },
      {
        "h": "When the provider itself is lagging",
        "p": [
          "If the latest block from your RPC is consistently behind a public explorer's height by more than a few seconds, the endpoint is lagging or throttling the chain head. Check a second provider or a block explorer, report the issue to your provider, and configure your app with failover to another endpoint if you need timely data.",
          "For deposits and accounting, wait for the <code>finalized</code> block tag rather than trusting a single node's latest. A finalized block is agreed by the network and will not be reorged; a lagging node will simply answer that it has not reached it yet, which is safer than acting on an unconfirmed head."
        ],
        "note": "A single RPC request is answered by one node. There is no distributed snapshot across nodes; pinning a block number or using one connection is how you get consistent reads."
      }
    ],
    "faq": [
      {
        "q": "Why does eth_getBlockByNumber('latest') return an older block number than before?",
        "a": "The request was routed to a different backend node in the provider's load balancer that is slightly behind. Latest is the latest block known to the node that answered, not a global guarantee across all nodes."
      },
      {
        "q": "How do I get consistent Ethereum RPC reads?",
        "a": "Read eth_blockNumber once and pass that block number to every subsequent call, or use a block hash and eth_getBlockByHash. For real-time streaming, use one WebSocket connection with newHeads instead of repeated latest polls."
      },
      {
        "q": "Why does eth_getBlockByNumber return null for a recent block?",
        "a": "A node may be syncing or not have processed that block yet. Retry after a short delay, use another RPC endpoint, or query a block number confidently below the chain head."
      },
      {
        "q": "Does the finalized block tag help with consistency?",
        "a": "Yes for irreversible data. Finalized blocks are agreed by the network and will not be reorged. A lagging node will tell you it has not reached the finalized block yet rather than returning a wrong one."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-error-codes-32000-32003-3.html",
        "t": "Ethereum JSON-RPC error codes",
        "d": "What node-side errors alongside a stale read mean."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-reorg-disappear-indexer.html",
        "t": "Logs disappearing after a reorg",
        "d": "Why an indexer needs consistent blocks and reorg handling."
      },
      {
        "h": "/qa/crypto-rpc-evm-429-rate-limit-compute-units.html",
        "t": "EVM RPC rate limits",
        "d": "When the RPC is throttling rather than lagging."
      }
    ]
  },
  {
    "slug": "crypto-rpc-missing-trie-node-archive-required",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Nodes",
    "question": "Why does eth_getBalance at an old block fail with 'missing trie node'?",
    "shortQ": "A standard full Ethereum node keeps recent state and discards older state to save disk. Asking for a balance, storage slot or eth_call at an old block needs that historical state, which the node no longer has, so it returns 'missing trie node' or 'state not available'. Use an archive node or an archive-capable RPC provider for historical queries, or query a recent block.",
    "title": "Ethereum 'Missing Trie Node': Why You Need an Archive Node | AutoCat",
    "desc": "A full Ethereum node prunes old state, so historical eth_getBalance and eth_call fail with missing trie node. What an archive node stores and how to query old state.",
    "keywords": "missing trie node, ethereum archive node, eth_getBalance historical block, state not available, geth missing trie node error, ethereum full node vs archive node, historical eth_call ethereum",
    "lede": "Ethereum's state is a Merkle Patricia trie, and every block has its own root. A full node stores the current state and recent history but prunes state that is old enough, because keeping every historical state would require hundreds of gigabytes and growing. If you call <code>eth_getBalance</code>, <code>eth_getStorageAt</code> or <code>eth_call</code> at a block number from long ago, the node may answer that a trie node is missing. That does not mean the query is invalid; the node simply does not keep that history.",
    "short": [
      {
        "b": "Full nodes prune old state.",
        "t": "A standard geth or Nethermind node keeps recent state and drops old trie nodes to save disk."
      },
      {
        "b": "Historical queries need an archive node.",
        "t": "An archive node keeps all historical state, so eth_getBalance at an old block can be answered."
      },
      {
        "b": "Query recent blocks or use archive RPC.",
        "t": "For old data use an archive endpoint; for current data use latest or recent blocks on a normal node."
      }
    ],
    "blocks": [
      {
        "h": "Full node versus archive node",
        "p": [
          "A full node validates the chain and keeps the state needed to process new blocks. To limit disk use it prunes old state, often keeping only state from recent blocks (geth's default in-memory state and path-based storage). An archive node keeps every historical state root and its trie nodes, so any past block's balances, storage and contract calls can be served. Archive nodes require far more disk and sync time.",
          "When a full node cannot find the trie nodes for a historical block, it returns errors such as 'missing trie node', 'state not available', 'ancient state not found' or 'the node is not an archive node'. These messages come from the node, not from the Ethereum protocol. The block exists and the state root is valid; the local database just does not have the data."
        ],
        "table": {
          "head": [
            "Node type",
            "Current state",
            "Recent history",
            "Old historical state",
            "Use for"
          ],
          "rows": [
            [
              "Full node (pruned)",
              "Yes",
              "Yes, recent blocks",
              "No",
              "Wallets, current reads, validating blocks"
            ],
            [
              "Archive node",
              "Yes",
              "Yes",
              "Yes",
              "Historical balances, traces, analytics"
            ],
            [
              "Light client",
              "No full state",
              "Limited",
              "No",
              "Low-resource validation"
            ],
            [
              "Hosted RPC (standard)",
              "Yes",
              "Recent",
              "Usually no",
              "Normal dApp reads"
            ],
            [
              "Hosted RPC (archive)",
              "Yes",
              "Yes",
              "Yes",
              "Historical queries and tracing"
            ]
          ]
        }
      },
      {
        "h": "Which calls need historical state",
        "p": [
          "Calls that take a block parameter need the state at that block. Examples are <code>eth_getBalance(address, blockNumber)</code>, <code>eth_getStorageAt</code>, <code>eth_getCode</code>, <code>eth_call</code> at a block and <code>eth_getProof</code>. Debug and trace methods like <code>debug_traceTransaction</code> also need historical state to replay a transaction; on a pruned node they can fail with a missing state error for old transactions.",
          "Calls about blocks and transactions rather than state, such as <code>eth_getBlockByNumber</code>, <code>eth_getTransactionByHash</code> and receipts for recent blocks, work on a full node within its retained block data. A pruned node that has removed old block bodies may also fail queries for old blocks without an archive."
        ],
        "code": {
          "lines": [
            "# Historical state query needs archive state",
            "eth_getBalance(address, '0x' + (12_000_000).toString(16))",
            "",
            "# On a pruned node: error -32000 missing trie node ...",
            "# On an archive node or archive provider: returns the balance",
            "",
            "# Current state always works on a full node:",
            "eth_getBalance(address, 'latest')"
          ]
        }
      },
      {
        "h": "How to handle it",
        "p": [
          "If you are calling a public RPC for a historical query, use an archive endpoint or a provider plan that includes archive access. Self-hosting an archive node is disk-heavy but removes per-query limits. For debugging an old transaction, an archive provider's trace API or an explorer's trace view is usually the practical route.",
          "If the historical query is not truly necessary, query a recent block. For example, if you need a balance around a date, use the block closest to that date that is within your node's retention, or fetch the balance from an indexer. A common mistake is passing a block tag from a long-running script that was captured days ago; recompute a recent block number."
        ],
        "warn": "A 'missing trie node' error is not a sign of corruption. Do not delete and resync the node to fix it unless you actually intend to run an archive node with much more disk."
      }
    ],
    "faq": [
      {
        "q": "What does 'missing trie node' mean on Ethereum?",
        "a": "The node does not have the historical state trie data needed to answer your query at that block. A standard full node prunes old state, so only an archive node or an archive RPC can serve it."
      },
      {
        "q": "How far back can a full node answer state queries?",
        "a": "Retention depends on the client and configuration. Geth keeps recent state and prunes older state; some clients keep the last 128 blocks by default. For older blocks you need an archive node."
      },
      {
        "q": "Do all RPC providers offer archive access?",
        "a": "Many providers offer archive access on higher-priced plans or as a separate archive endpoint. Standard free tiers usually serve recent state only and return a missing state error for old blocks."
      },
      {
        "q": "Why does debug_traceTransaction fail on old transactions?",
        "a": "Tracing replays a transaction to see every internal call and state change, which needs the historical state and block data. On a pruned full node, old state is missing. Use an archive node or a provider with trace support."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-getblock-latest-stale-load-balancer.html",
        "t": "Stale latest block from a load-balanced RPC",
        "d": "Why node state and recent block reads can differ."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-reorg-disappear-indexer.html",
        "t": "Logs and reorgs in an indexer",
        "d": "Reading logs without needing historical state."
      },
      {
        "h": "/qa/crypto-rpc-header-not-found-l2-rpc.html",
        "t": "L2 RPC header not found",
        "d": "A similar node-state error on L2 endpoints."
      }
    ]
  },
  {
    "slug": "crypto-rpc-header-not-found-l2-rpc",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · L2",
    "question": "Why does my L2 RPC return 'header not found' or a block not found error?",
    "shortQ": "'Header not found' on an Arbitrum, Optimism, Base or other L2 RPC usually means the node has not synced to the block you asked for or is temporarily behind, or that the RPC URL points to a different chain than the one your app expects. Retry, check the endpoint's chain ID and block height, or switch to another provider; a misconfigured chain or a rate-limited endpoint shows the same message.",
    "title": "L2 RPC 'Header Not Found': Wrong Chain or Behind Node | AutoCat",
    "desc": "Arbitrum, Optimism, Base and other L2 RPCs return header not found when a node is behind, the chain is wrong or the endpoint is throttled. How to diagnose and fix it.",
    "keywords": "header not found arbitrum rpc, header not found optimism, base rpc header not found, l2 rpc block not found, ethers header not found, arbitrum rpc not synced, l2 chain id mismatch",
    "lede": "L2 RPCs such as Arbitrum One, Optimism, Base and zkSync Era use the same JSON-RPC methods as Ethereum, but their nodes have their own syncing and indexing behavior. A message like 'header not found' from ethers or a similar layer usually comes from a request for a block or transaction that the node cannot find at that height. It is the L2's version of a node that is behind, misconfigured for the wrong chain or temporarily unreachable.",
    "short": [
      {
        "b": "The node may be behind.",
        "t": "An L2 node that has not synced to the latest block cannot find headers or blocks near the tip."
      },
      {
        "b": "The endpoint may be the wrong chain.",
        "t": "An L2 RPC URL for a different network or a chain ID mismatch in the wallet can produce block-not-found errors."
      },
      {
        "b": "Retry, verify or switch.",
        "t": "Check eth_chainId and eth_blockNumber, retry with backoff and switch to another RPC provider if the node stays behind."
      }
    ],
    "blocks": [
      {
        "h": "Why L2 RPCs return header not found",
        "p": [
          "L2 nodes are often built on op-stack or nitro components and have their own sequencer and sync paths. A freshly started or overloaded node can lag the sequencer, so a request for the latest block or a recent receipt returns a header-not-found style error instead of a block. Public L2 RPC endpoints are also heavily used during airdrops and NFT mints, and a rate-limited or overloaded endpoint can drop the request.",
          "A wrong RPC URL is another common cause. Pointing an Arbitrum app at an Optimism endpoint, or a Sepolia L2 endpoint at mainnet, makes the chain ID and block heights mismatch. The wallet or ethers.js may report a generic block or header error before you notice the network is wrong. Always confirm with eth_chainId against the chain you intend."
        ],
        "table": {
          "head": [
            "Cause",
            "Check",
            "Fix"
          ],
          "rows": [
            [
              "Node behind",
              "eth_blockNumber vs explorer height",
              "Retry or switch RPC provider"
            ],
            [
              "Wrong chain endpoint",
              "eth_chainId matches the expected chain",
              "Use the correct RPC URL for the network"
            ],
            [
              "Rate limited or overloaded",
              "Response codes and provider dashboard",
              "Back off or use another endpoint"
            ],
            [
              "Block out of range",
              "Requested block greater than current head",
              "Wait for the block or request a safe block number"
            ],
            [
              "Reorged or pending block",
              "Block hash not yet canonical",
              "Query a block a few confirmations deep"
            ]
          ]
        }
      },
      {
        "h": "Diagnosing the endpoint",
        "p": [
          "Start with two calls: <code>eth_chainId</code> and <code>eth_blockNumber</code>. Compare the chain ID with the network your app expects, and compare the block number with a public explorer for that L2. If the block number lags by more than a few blocks or the chain ID is different, the endpoint is the problem, not your transaction or contract call.",
          "If the endpoint is correct and synced, check the parameters you are sending. Requesting a block number far above the head, or a block hash that does not exist on this chain, returns a not-found error. An L2 may also have different confirmation timing: a block from one second ago might not yet be indexed for eth_getBlockByNumber on all providers."
        ],
        "code": {
          "lines": [
            "curl -X POST <L2_RPC_URL> -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_chainId\",\"params\":[]}'",
            "curl -X POST <L2_RPC_URL> -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":2,\"method\":\"eth_blockNumber\",\"params\":[]}'",
            "",
            "# Expected chain IDs: Optimism 10, Arbitrum One 42161, Base 8453,",
            "# ZKsync Era 324, Linea 59144, Scroll 534352, Blast 81457"
          ]
        }
      },
      {
        "h": "What to do when it keeps happening",
        "p": [
          "Add retry with backoff and a fallback RPC URL to your L2 configuration. A single public endpoint is a single point of failure, especially during high-traffic events. For wallets, pick a reliable custom RPC from the chain's official documentation or a provider you already use for Ethereum mainnet.",
          "If the error appears only for one contract call or one block range, it may be a data problem: a block that was reorged out, an address that does not exist on this chain or a block tag that is not supported. Test with a known block number and a known account to separate endpoint issues from request issues."
        ],
        "note": "Some L2 RPC errors use slightly different wording per client, such as 'block not found', 'header not found' or 'failed to get block'. The diagnosis is the same: confirm the chain ID, the endpoint's height and the block you requested."
      }
    ],
    "faq": [
      {
        "q": "Why does Arbitrum or Base RPC say 'header not found'?",
        "a": "The node could not find the block header for the height or hash you requested. It may be lagging the sequencer, be the wrong chain's endpoint or be overloaded. Check eth_chainId and eth_blockNumber and retry or switch providers."
      },
      {
        "q": "Is 'header not found' caused by my transaction?",
        "a": "Usually not. It is a read-side node issue rather than a transaction error. If you were sending a transaction through the same endpoint, it may still be fine; check the transaction hash on the L2 explorer."
      },
      {
        "q": "How do I fix a misconfigured L2 network in my wallet?",
        "a": "Compare eth_chainId from the configured RPC with the chain ID your app expects and the explorer URL. Remove the wrong network or replace the RPC URL with the chain's official endpoint, then reconnect."
      },
      {
        "q": "Should I retry when the L2 RPC returns header not found?",
        "a": "Yes, a short retry with backoff is reasonable for a transient node lag. If it persists across retries and endpoints, check the chain ID and block number you are requesting."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-getblock-latest-stale-load-balancer.html",
        "t": "Stale latest block from a load-balanced RPC",
        "d": "Another symptom of a lagging or load-balanced node."
      },
      {
        "h": "/qa/crypto-rpc-chain-id-mismatch-wrong-network.html",
        "t": "RPC chain ID mismatch",
        "d": "How to verify an RPC serves the chain you expect."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Arbitrum transaction stuck pending",
        "d": "What an L2 fee issue looks like on Arbitrum."
      }
    ]
  },
  {
    "slug": "crypto-rpc-chain-id-mismatch-wrong-network",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Ethereum",
    "question": "Why does my RPC say the chain ID does not match, or my tx go to the wrong chain?",
    "shortQ": "Every EVM network has a distinct chain ID, and a wallet or RPC must agree on it. A custom RPC configured with the wrong chain ID, or an app talking to an RPC for a different chain, causes chain ID mismatch errors or sends signed transactions to the wrong network where they either fail or move funds unexpectedly. Check eth_chainId for the RPC and compare it with the wallet's network and the token's real chain.",
    "title": "RPC Chain ID Mismatch: How to Check the Right Network | AutoCat",
    "desc": "Chain ID mismatch errors happen when a wallet, custom RPC or app points at the wrong EVM network. Common chain IDs and how to verify an endpoint before sending funds.",
    "keywords": "chain id mismatch, ethereum rpc wrong chain, metamask chain id mismatch, evm chain id list, eth_chainId check, custom rpc wrong network, send transaction wrong chain",
    "lede": "An EVM address looks the same on Ethereum, Arbitrum, Polygon and dozens of other chains, so a wallet cannot tell from the address alone which network a transfer is meant for. The chain ID is the identifier that binds a transaction to one network. If the RPC endpoint, the wallet's selected network and the token's actual chain do not all agree, a transaction can be signed for the wrong chain, rejected by the node or sent somewhere you did not intend.",
    "short": [
      {
        "b": "Every EVM chain has a chain ID.",
        "t": "Mainnet is 1, Optimism 10, BNB Smart Chain 56, Polygon 137, Base 8453, Arbitrum One 42161 and so on."
      },
      {
        "b": "The wallet and RPC must agree.",
        "t": "A custom RPC whose eth_chainId differs from the wallet's network produces a mismatch error or a wrong-chain send."
      },
      {
        "b": "Verify before you send.",
        "t": "Call eth_chainId, check the explorer URL and confirm the token contract on that chain before signing."
      }
    ],
    "blocks": [
      {
        "h": "What a chain ID mismatch looks like",
        "p": [
          "Wallets verify that the chain ID reported by the RPC matches the network the wallet thinks it is on. If they disagree, the wallet shows an error like 'Chain ID mismatch' or 'Wrong network' and refuses to send. This protects you from a misconfigured custom RPC that is actually pointing at a different chain. The mismatch can come from a typo in the chain ID field when adding a custom network, an old RPC URL that now serves a fork, or a provider endpoint for the wrong network.",
          "An app that talks to the RPC directly may not have that protection. If it signs a transaction with a chain ID from the wallet but submits it to an RPC for another chain, the node rejects it with invalid sender. If it signs with the RPC's chain ID and the user expected a different chain, the transaction executes on the wrong network, where the recipient or contract may not be what the user expected."
        ],
        "table": {
          "head": [
            "Chain",
            "Chain ID",
            "Native gas token"
          ],
          "rows": [
            [
              "Ethereum mainnet",
              "1",
              "ETH"
            ],
            [
              "Optimism",
              "10",
              "ETH"
            ],
            [
              "BNB Smart Chain",
              "56",
              "BNB"
            ],
            [
              "Polygon",
              "137",
              "POL"
            ],
            [
              "Base",
              "8453",
              "ETH"
            ],
            [
              "Arbitrum One",
              "42161",
              "ETH"
            ],
            [
              "zkSync Era",
              "324",
              "ETH"
            ],
            [
              "Linea",
              "59144",
              "ETH"
            ],
            [
              "Scroll",
              "534352",
              "ETH"
            ],
            [
              "Sepolia testnet",
              "11155111",
              "Sepolia ETH"
            ]
          ]
        }
      },
      {
        "h": "Verifying the endpoint",
        "p": [
          "Call <code>eth_chainId</code> against the RPC URL and convert the hex result to decimal. Compare it with the chain ID in your wallet and the chain the token contract actually lives on. A USDC balance on Ethereum mainnet is a different contract from USDC on Base or Arbitrum; sending the wrong token or expecting a balance on the wrong chain is a common mistake when switching RPCs.",
          "In a browser wallet, open the network settings and confirm the RPC URL and chain ID for the selected network. If you added a custom network, re-check the values against the chain's official documentation. Many public RPC lists are outdated or copy chain IDs incorrectly; use the chain's docs or a provider you trust."
        ],
        "code": {
          "lines": [
            "curl -X POST https://mainnet.infura.io/v3/<KEY> -H 'content-type: application/json' \\",
            "  -d '{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_chainId\",\"params\":[]}'",
            "",
            "# Response result \"0x1\" -> parseInt(result, 16) === 1 (Ethereum mainnet)",
            "# \"0x2105\" -> 8453 (Base), \"0xa4b1\" -> 42161 (Arbitrum One)",
            "# \"0x89\" -> 137 (Polygon), \"0xa\" -> 10 (Optimism), \"0x38\" -> 56 (BNB)"
          ]
        }
      },
      {
        "h": "Avoiding a wrong-chain send",
        "p": [
          "Before confirming a transaction, look at the network name in your wallet, not just the address. When an airdrop, bridge or payment link tells you to switch networks, verify the chain ID in the wallet prompt. If a dApp connects to a chain you did not expect, its network switch request is the moment to check.",
          "If you already sent to the wrong chain, the result depends on whether the address exists there. Sending ETH on Arbitrum to an address you meant for mainnet puts the ETH on Arbitrum at that address, where you can recover it by switching to Arbitrum if you control the address. Sending a token to a contract address that exists on the wrong chain may not be recoverable. Always double-check the network before signing."
        ],
        "warn": "Do not click 'Add network' from a random link or a token site without checking the chain ID and RPC URL against the chain's official documentation. A malicious custom network can point your wallet at a fork or a node that shows fake balances."
      }
    ],
    "faq": [
      {
        "q": "What is an EVM chain ID?",
        "a": "A number that identifies a specific EVM network, used in EIP-155 and in typed transactions to bind a transaction to that chain. Ethereum mainnet is 1, Arbitrum One is 42161, Base is 8453, and so on."
      },
      {
        "q": "Why does MetaMask say 'Chain ID mismatch'?",
        "a": "The chain ID reported by the RPC endpoint does not match the chain ID configured for that network in the wallet. It usually means a custom RPC URL is wrong or points at a different chain. Correct the network settings or use the official RPC."
      },
      {
        "q": "What happens if I send a transaction to the wrong chain?",
        "a": "A transaction signed for one chain ID is rejected by nodes on another chain, so it usually fails rather than sending. If the wallet signed for the wrong chain, the transaction executes there; funds can sometimes be recovered by switching to that chain, but tokens sent to wrong contracts may be lost."
      },
      {
        "q": "Do all EVM chains share the same address?",
        "a": "The same private key produces the same address on every EVM chain. The address alone does not say which chain the funds are on; the chain ID and the account's balance on that chain determine where the funds are."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-getblock-latest-stale-load-balancer.html",
        "t": "Stale latest block from a load-balanced RPC",
        "d": "Confirm the RPC is serving the chain you expect."
      },
      {
        "h": "/qa/crypto-eth-invalid-sender-chain-id-eip155.html",
        "t": "Invalid sender and EIP-155",
        "d": "How the chain ID is bound into the signature."
      },
      {
        "h": "/qa/crypto-rpc-header-not-found-l2-rpc.html",
        "t": "L2 RPC header not found",
        "d": "Another symptom of a wrong or lagging L2 endpoint."
      }
    ]
  },
  {
    "slug": "crypto-rpc-eth-gettransactionreceipt-null-pending",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Ethereum",
    "question": "Why does eth_getTransactionReceipt return null after I send a transaction?",
    "shortQ": "eth_getTransactionReceipt returns a receipt only after the transaction is included in a block. While it is pending, dropped or replaced, the receipt is null. Poll for it with the transaction hash, and if it stays null, check eth_getTransactionByHash for mempool presence and the sender's nonce to see whether the transaction was mined under another hash or replaced.",
    "title": "eth_getTransactionReceipt Returns Null: Pending vs Mined | AutoCat",
    "desc": "A null receipt means the Ethereum transaction is not yet mined. How to poll for a receipt, tell pending from dropped or replaced, and read the receipt fields.",
    "keywords": "eth_getTransactionReceipt null, ethereum transaction receipt null, receipt pending eth, getTransactionReceipt returns null, ethereum transaction not mined, getTransactionByHash pending, receipt status 0",
    "lede": "After you broadcast a transaction you get a transaction hash, and the next step is to wait for its receipt. <code>eth_getTransactionReceipt</code> returns null until the transaction has been included in a block. That is normal for the first few seconds to minutes. If it stays null for a long time, the transaction may be pending in a mempool, dropped, or replaced by another transaction with the same nonce. Checking the transaction itself and the sender's nonce tells you which.",
    "short": [
      {
        "b": "A receipt exists only after inclusion.",
        "t": "The receipt records status, gas used, logs and block number once the transaction is in a block; before that the RPC returns null."
      },
      {
        "b": "Poll by transaction hash.",
        "t": "Call eth_getTransactionReceipt every few seconds until it returns an object, using the hash from eth_sendRawTransaction."
      },
      {
        "b": "Null for long means pending or gone.",
        "t": "Check eth_getTransactionByHash for mempool presence and compare nonces to see if another transaction replaced it."
      }
    ],
    "blocks": [
      {
        "h": "What a receipt contains",
        "p": [
          "A receipt is created when a transaction is executed in a block. It contains <code>transactionHash</code>, <code>blockNumber</code>, <code>blockHash</code>, <code>from</code>, <code>to</code>, <code>status</code> (1 success, 0 failed), <code>gasUsed</code>, <code>effectiveGasPrice</code>, <code>logs</code> and the contract address if a contract was created. For blob transactions it also has <code>blobGasUsed</code> and <code>blobGasPrice</code>.",
          "A receipt is final for that block, but a reorg can move a transaction to a different block and a new receipt with a different block number and block hash. If you need certainty, wait for a few confirmations or the finalized block before treating the receipt as permanent."
        ],
        "table": {
          "head": [
            "eth_getTransactionReceipt result",
            "Meaning",
            "Next step"
          ],
          "rows": [
            [
              "null",
              "Not yet included in a block",
              "Wait and poll; check pending tx and nonce"
            ],
            [
              "object with status 1",
              "Executed successfully",
              "Read logs and use the result"
            ],
            [
              "object with status 0",
              "Included but reverted",
              "Read logs and trace; fee was charged"
            ],
            [
              "null and eth_getTransactionByHash null",
              "Node does not know the transaction",
              "Check another RPC; it may be dropped"
            ],
            [
              "null and nonce already used",
              "Replaced or mined at another hash",
              "Look up the replacement transaction"
            ]
          ]
        }
      },
      {
        "h": "Polling and checking alternatives",
        "p": [
          "A simple polling loop calls <code>eth_getTransactionReceipt(hash)</code> every one to three seconds and stops when it returns a receipt or a timeout is reached. Use <code>eth_getTransactionByHash(hash)</code> to see whether the transaction is still in the mempool: a transaction object with a null block number means pending, while a null object means the node does not have it. Wallets and libraries like ethers.js wrap this in <code>provider.waitForTransaction</code>.",
          "If the receipt stays null but the transaction is not in the mempool, compare the sender's nonce with the transaction's nonce. If the account's nonce is already higher, a different transaction with the same nonce was mined, perhaps a replacement or a speed-up. Look up the new transaction by checking the account's transaction history or the wallet's replacement record."
        ],
        "code": {
          "lines": [
            "async function waitForReceipt(provider, hash, timeoutMs = 120000) {",
            "  const start = Date.now();",
            "  while (Date.now() - start < timeoutMs) {",
            "    const receipt = await provider.send('eth_getTransactionReceipt', [hash]);",
            "    if (receipt) return receipt;",
            "    const tx = await provider.send('eth_getTransactionByHash', [hash]);",
            "    if (!tx) console.warn('not in mempool on this node');",
            "    await new Promise(r => setTimeout(r, 2000));",
            "  }",
            "  throw new Error('timed out waiting for receipt');",
            "}"
          ]
        }
      },
      {
        "h": "Why a receipt can be delayed or absent",
        "p": [
          "The most common reason is normal pending time: the transaction is waiting in the mempool for inclusion. A low fee rate can stretch that to hours. A second reason is propagation: if you submitted to one node and query a different node that has not seen the transaction, the receipt is null until the transaction reaches that node. Query the same RPC or a well-connected one.",
          "A dropped or replaced transaction never produces a receipt under the old hash. If the mempool evicted it, resending the same raw bytes works while the nonce is unused; if it was replaced, the old hash is permanently dead. On L2s, receipt timing depends on the sequencer and batch posting; a delayed L2 receipt can also be a sign of an L2 issue rather than your transaction."
        ],
        "note": "A null receipt does not mean the transaction failed. A failed transaction still has a receipt with status 0. Null means the transaction was not included at all at the time you queried."
      }
    ],
    "faq": [
      {
        "q": "How long should I wait for an Ethereum transaction receipt?",
        "a": "Normal inclusion takes a few seconds to a couple of minutes depending on the fee and network congestion. If there is still no receipt after several minutes, check whether the transaction is pending in the mempool and whether the sender's nonce has moved on."
      },
      {
        "q": "Why is my receipt null even though the explorer shows the transaction?",
        "a": "You may be querying a different RPC node that has not received or indexed the transaction yet, or the explorer is showing a pending transaction from its own mempool view. Query the node you submitted to or wait for it to propagate."
      },
      {
        "q": "What does a receipt with status 0 mean?",
        "a": "The transaction was included in a block and executed, but it reverted or ran out of gas. The fee was still charged. Read the transaction's logs and trace to find the reason."
      },
      {
        "q": "Can a receipt disappear after it was returned?",
        "a": "A reorg can move the transaction to another block and change its receipt, or drop it back to pending if the block is replaced. Wait for a few confirmations or the finalized block before treating a receipt as permanent."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-already-known-raw-transaction.html",
        "t": "Already known raw transaction",
        "d": "What a duplicate broadcast means for the transaction in the mempool."
      },
      {
        "h": "/qa/crypto-eth-failed-reverted-transaction-still-pays-gas.html",
        "t": "Why a failed transaction costs gas",
        "d": "What a status 0 receipt means for your fee."
      },
      {
        "h": "/qa/crypto-rpc-evm-getblock-latest-stale-load-balancer.html",
        "t": "Stale latest block from a load-balanced RPC",
        "d": "Why two RPC calls can see different chain heights."
      }
    ]
  },
  {
    "slug": "crypto-rpc-json-rpc-batch-requests-order-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · JSON-RPC",
    "question": "How do JSON-RPC batch requests count toward rate limits, and why are results unordered?",
    "shortQ": "A JSON-RPC batch is an array of call objects sent in one HTTP request. The server may process them in parallel and returns an array of responses in any order, so you must match each response to its request by the id field. Most providers count every call in the batch against compute units or credits and also cap the batch size, so batching reduces HTTP overhead and latency but is not a way around a compute-unit limit.",
    "title": "JSON-RPC Batching: Ordering, IDs and Rate Limits | AutoCat",
    "desc": "JSON-RPC batch requests return responses out of order and must be matched by id. How batching affects rate limits and compute units at EVM and Solana RPC providers.",
    "keywords": "json-rpc batch request, batch eth_call, json-rpc batch order id, batch request rate limit compute units, ethereum batch rpc, solana batch json rpc, batch size limit",
    "lede": "Sending one HTTP request carrying an array of JSON-RPC calls is supported by the JSON-RPC 2.0 specification and by most EVM and Solana RPCs. It reduces connection and header overhead and lets a client fetch many accounts or calls in a single round trip. Two properties surprise people: the responses can come back in a different order than the requests, and the provider usually still charges each call against its compute-unit budget. Matching by <code>id</code> and respecting batch limits are required for correct behavior.",
    "short": [
      {
        "b": "Responses can be out of order.",
        "t": "The server may execute batch items concurrently and return them in completion order; match each response to its request by the id field."
      },
      {
        "b": "Batching still counts per call.",
        "t": "Providers deduct compute units or credits per method even in a batch, and many impose a maximum number of items per batch."
      },
      {
        "b": "Errors are per object.",
        "t": "One invalid call in the batch gets its own error object; the other calls in the batch can still succeed."
      }
    ],
    "blocks": [
      {
        "h": "The batch format and ordering",
        "p": [
          "A batch request is a JSON array of request objects, each with <code>jsonrpc: \"2.0\"</code>, a unique <code>id</code>, <code>method</code> and <code>params</code>. The response is a JSON array with one response object per request, each carrying the same <code>id</code>. According to JSON-RPC 2.0 the server may return responses in any order and may process them in parallel, so the client must map by id rather than by array index.",
          "If one request in the batch has an error, its response object contains an <code>error</code> member instead of a result; the others still return normally. A malformed batch may produce a single error response. Some providers also reject batches entirely or return an error if the batch size exceeds a limit, so the client should be ready to split a large batch into smaller ones."
        ],
        "table": {
          "head": [
            "Aspect",
            "Behavior",
            "Client rule"
          ],
          "rows": [
            [
              "Result order",
              "Any order, parallel processing allowed",
              "Map responses by id, never by index"
            ],
            [
              "Rate limit accounting",
              "Per method compute units or credits, plus per-request limits",
              "Batching is not a quota bypass"
            ],
            [
              "Batch size",
              "Provider-defined maximum",
              "Chunk large batches to the provider's limit"
            ],
            [
              "Errors",
              "Per-item error objects",
              "Check each item's error field"
            ],
            [
              "Notifications (no id)",
              "No response for that item",
              "Use an id for every call you need a reply to"
            ]
          ]
        }
      },
      {
        "h": "A batch call with id matching",
        "p": [
          "Give each call a distinct id, for example an incrementing integer or a string tied to the account address. After the response arrives, build a map from id to response and pull the results you need. Do not assume the response array matches the request array's indices, even if it usually does with a particular provider.",
          "If a batch fails entirely with a parse error or a 413 payload too large, split it and retry the parts. For calls that depend on each other, such as a transaction send followed by a receipt, do not batch them together; run them in sequence so the second call sees the effect of the first."
        ],
        "code": {
          "lines": [
            "const batch = [",
            "  { jsonrpc: '2.0', id: 1, method: 'eth_getBalance', params: [addrA, 'latest'] },",
            "  { jsonrpc: '2.0', id: 2, method: 'eth_getBalance', params: [addrB, 'latest'] },",
            "  { jsonrpc: '2.0', id: 3, method: 'eth_blockNumber', params: [] }",
            "];",
            "const res = await fetch(RPC_URL, {",
            "  method: 'POST', headers: { 'content-type': 'application/json' },",
            "  body: JSON.stringify(batch)",
            "});",
            "const replies = await res.json();             // may be any order",
            "const byId = Object.fromEntries(replies.map(r => [r.id, r]));",
            "const balA = byId[1].result;",
            "const balB = byId[2].result;",
            "const blockNumber = byId[3].result;"
          ]
        }
      },
      {
        "h": "Batching on Solana and rate-limits",
        "p": [
          "Solana RPC supports batch arrays too, including a batch of <code>getAccountInfo</code>, <code>getBalance</code> or <code>getSlot</code> calls. Some providers limit batch size or disallow certain heavy methods in a batch. As with EVM RPCs, each method's credits are deducted individually, and the batch counts as one HTTP request for connection-level limits only.",
          "If you are hitting a per-second rate limit, reduce the number of methods, not just the number of HTTP requests. Use larger individual calls where available, such as <code>getMultipleAccounts</code> for up to 100 accounts, cache static values and use WebSocket subscriptions for updates. Batching many heavy calls into one HTTP request can still trip the rate limit for compute units."
        ],
        "note": "A batch with duplicate ids makes responses ambiguous. Always give each request its own id and map the reply by that id."
      }
    ],
    "faq": [
      {
        "q": "Are JSON-RPC batch responses in the same order as requests?",
        "a": "Not guaranteed. The server may process batch items in parallel and return them in any order. Each response carries the id of its request, so match by id."
      },
      {
        "q": "Does batching bypass RPC rate limits?",
        "a": "No. Providers count each method in the batch against compute units or credits, and many also cap batch size. Batching reduces HTTP overhead and latency but does not give you more compute-unit allowance."
      },
      {
        "q": "What happens if one call in a batch fails?",
        "a": "That call gets an error object in its own response, while the other calls still return results. The HTTP status is typically 200; check each item's error field."
      },
      {
        "q": "Is there a maximum batch size?",
        "a": "Providers set their own limits, often 100 or a few hundred calls, and some disallow batching of heavy methods. Check your provider's documentation and split large batches when needed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-evm-429-rate-limit-compute-units.html",
        "t": "EVM RPC 429 and compute units",
        "d": "How batching counts against compute-unit limits."
      },
      {
        "h": "/qa/solana-rpc-429-rate-limit-backoff.html",
        "t": "Solana batching and 429 backoff",
        "d": "Reducing request volume to avoid rate limits."
      },
      {
        "h": "/qa/solana-getmultipleaccounts-100-limit.html",
        "t": "getMultipleAccounts 100-key limit",
        "d": "Fetching many accounts in one call instead of many batches."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-websocket-disconnect-resubscribe",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · WebSocket",
    "question": "Why does my Ethereum WebSocket subscription disconnect or miss events?",
    "shortQ": "Hosted WebSocket RPCs are long-lived connections that providers often close after an idle period or a maximum lifetime, and networks drop connections too. When the socket closes, all eth_subscribe subscriptions on it are lost. Reconnect with exponential backoff, resubscribe to newHeads or logs, and fill the gap with an eth_getLogs query from the last seen block to avoid missing events.",
    "title": "EVM WebSocket Disconnects: Reconnect and Resubscribe | AutoCat",
    "desc": "Why Ethereum WebSocket eth_subscribe streams drop and how to reconnect, resubscribe and backfill missed blocks with eth_getLogs without losing events.",
    "keywords": "ethereum websocket disconnect, eth_subscribe reconnect, wss rpc disconnect idle timeout, resubscribe newHeads, ethereum websocket missed events, websocket eth_subscribe logs, rpc ws keepalive ping",
    "lede": "WebSocket subscriptions are the usual way to get real-time Ethereum events: <code>eth_subscribe</code> to <code>newHeads</code> for blocks or <code>logs</code> for contract events. Unlike an HTTP call, a WebSocket is a stateful connection that has to stay open. Hosted providers impose idle timeouts and connection lifetime limits, and mobile or flaky networks drop sockets. When the connection ends, every subscription on it disappears silently unless your client reconnects and resubscribes.",
    "short": [
      {
        "b": "Subscriptions live on the socket.",
        "t": "When the WebSocket closes, all eth_subscribe subscriptions created on it are gone; the server does not remember them for you."
      },
      {
        "b": "Providers enforce timeouts.",
        "t": "Many hosted endpoints drop idle or long-lived connections, so a reconnect loop is part of normal operation."
      },
      {
        "b": "Backfill after reconnect.",
        "t": "On reconnect, resubscribe and query eth_getLogs for the blocks between the last received and the current head."
      }
    ],
    "blocks": [
      {
        "h": "Why connections drop",
        "p": [
          "A WebSocket goes through load balancers, proxies and the provider's servers. Any of them can close the connection: an idle timeout when no messages flow, a maximum connection duration, a provider restart or a network change on the client. The client receives a close event or a ping timeout and should treat it as normal, not as an error in the subscription logic.",
          "Some providers also cap the number of subscriptions per connection or per account. If you open many log subscriptions, subscribe to a broad filter or a single connection and demultiplex in your code. Sending periodic pings keeps idle connections alive where the provider supports it, but it does not remove lifetime limits."
        ],
        "table": {
          "head": [
            "Event",
            "What happens",
            "Client action"
          ],
          "rows": [
            [
              "close event",
              "Socket closed by provider or network",
              "Reconnect with exp backoff, resubscribe"
            ],
            [
              "ping timeout",
              "No pong within interval",
              "Treat as dead; close and reconnect"
            ],
            [
              "Subscription id lost",
              "Server has no record after reconnect",
              "Call eth_subscribe again after open"
            ],
            [
              "Missed blocks during downtime",
              "newHeads gap",
              "Backfill logs from last seen block to head"
            ],
            [
              "Too many subscriptions",
              "Server closes or rejects",
              "Consolidate filters on fewer subscriptions"
            ]
          ]
        }
      },
      {
        "h": "A reconnect and backfill pattern",
        "p": [
          "Track the last block number you processed. On connection open, subscribe to <code>newHeads</code> or <code>logs</code>, and after resubscribing query <code>eth_getLogs</code> for the range from the last processed block plus one to the current head. Process the backfill and the live messages in block order, deduplicating by block hash and log index.",
          "Use exponential backoff with jitter for reconnects so a provider outage does not turn into a reconnect storm. Give each subscription its own handler and store the subscription id so you can unsubscribe cleanly on a deliberate close. For the subscription request, some providers return the subscription id in the JSON response; keep it for eth_unsubscribe."
        ],
        "code": {
          "lines": [
            "let lastBlock = await provider.getBlockNumber();",
            "",
            "async function connect() {",
            "  const ws = new WebSocket(WS_URL);",
            "  ws.onopen = async () => {",
            "    await rpc(ws, 'eth_subscribe', ['logs', { address: CONTRACT }]);",
            "    // backfill blocks missed while disconnected",
            "    const head = await provider.getBlockNumber();",
            "    if (head > lastBlock) {",
            "      const logs = await provider.getLogs({ fromBlock: lastBlock + 1, toBlock: head, address: CONTRACT });",
            "      for (const log of logs) handleLog(log);",
            "      lastBlock = head;",
            "    }",
            "  };",
            "  ws.onmessage = (ev) => {",
            "    const msg = JSON.parse(ev.data);",
            "    if (msg.method === 'eth_subscription') {",
            "      handleLog(msg.params.result);",
            "      lastBlock = Math.max(lastBlock, parseInt(msg.params.result.blockNumber, 16));",
            "    }",
            "  };",
            "  ws.onclose = () => setTimeout(connect, backoffWithJitter());",
            "}"
          ]
        }
      },
      {
        "h": "When to use WebSocket versus polling",
        "p": [
          "WebSocket is efficient for live dashboards, trading bots and wallets that need new blocks or logs immediately. For batch jobs, indexers and anything that runs occasionally, polling <code>eth_getLogs</code> in chunks with a confirmation buffer is simpler and resilient to disconnects by design. A hybrid: WebSocket for low latency and a periodic polling reconciliation to catch gaps.",
          "Remember that WebSocket subscriptions are not a confirmation layer. A <code>newHeads</code> message can come from a block that is later reorganized out. Apply the same confirmation depth and reorg handling you would use with polling before treating data as final."
        ],
        "note": "Some providers rate-limit WebSocket messages or require an API key on the WebSocket URL. If you see immediate closes after connecting, check authentication and the provider's connection limits."
      }
    ],
    "faq": [
      {
        "q": "Why does my eth_subscribe WebSocket keep disconnecting?",
        "a": "Hosted WebSocket endpoints often enforce idle timeouts or maximum connection lifetimes, and networks can drop long-lived sockets. Reconnect with backoff and resubscribe; this is expected behavior for long-running subscriptions."
      },
      {
        "q": "Do I need to resubscribe after reconnecting?",
        "a": "Yes. Subscriptions exist only on the connection that created them. After the socket closes, call eth_subscribe again on the new connection to receive new events."
      },
      {
        "q": "How do I avoid missing events while disconnected?",
        "a": "Remember the last block you processed. After reconnecting, query eth_getLogs from that block plus one to the current head to backfill, then continue with live subscription messages and deduplicate by block hash and log index."
      },
      {
        "q": "Is WebSocket better than polling eth_getLogs?",
        "a": "WebSocket gives lower latency and fewer requests for live updates. Polling is simpler for batch jobs and resilient to disconnects. Many production indexers combine a live subscription with periodic polling to catch gaps."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-websocket-subscription-dropped.html",
        "t": "Solana WebSocket subscription dropped",
        "d": "The Solana version of subscription loss and resubscribe."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-reorg-disappear-indexer.html",
        "t": "Logs and reorgs in an indexer",
        "d": "Why live logs must also handle reorgs."
      },
      {
        "h": "/qa/crypto-rpc-evm-getlogs-result-limit-block-range.html",
        "t": "eth_getLogs result limits",
        "d": "Chunking the backfill query within provider caps."
      }
    ]
  },
  {
    "slug": "crypto-rpc-evm-error-codes-32000-32003-3",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "RPC · Errors",
    "question": "What do Ethereum JSON-RPC error codes like 3, -32000 and -32003 mean?",
    "shortQ": "Ethereum nodes use JSON-RPC 2.0 codes plus client-specific server errors. Code 3 (EIP-1474) means the call was executed and reverted. -32000 often means invalid input, insufficient funds or an execution error depending on the client. -32003 means transaction rejected, -32004 method not supported, -32005 limit exceeded or method not found, -32601 method not found, -32602 invalid params and -32603 internal error. Libraries like ethers map these to their own error names.",
    "title": "Ethereum JSON-RPC Error Codes: 3, -32000, -32003 | AutoCat",
    "desc": "A practical table of Ethereum JSON-RPC error codes: 3 execution reverted, -32000 server error, -32003 transaction rejected, -32602 invalid params and ethers error names.",
    "keywords": "ethereum json-rpc error codes, -32000 error ethereum, -32003 transaction rejected, error code 3 execution reverted, json rpc -32602, ethers call exception code, geth error codes",
    "lede": "When an Ethereum node refuses or fails a request, it returns a JSON-RPC error object with a numeric <code>code</code> and a message. Some codes come from the JSON-RPC 2.0 standard, some from EIP-1474's list of common codes, and some are server-defined values in the -32000 to -32099 range that clients use differently. Knowing the handful of common codes and how high-level libraries wrap them saves you from guessing whether to retry, fix the request or fix the transaction.",
    "short": [
      {
        "b": "Code 3 means execution reverted.",
        "t": "EIP-1474 defines code 3 for a call that was executed but reverted; the data field carries the revert bytes if any."
      },
      {
        "b": "-32000 is a catch-all server error.",
        "t": "Clients use it for invalid input, insufficient funds at the node, execution errors and other conditions; the message and data matter."
      },
      {
        "b": "-32003 means transaction rejected.",
        "t": "The node refused the transaction, often for fee, nonce or simulation reasons; check the message for the specific rule."
      }
    ],
    "blocks": [
      {
        "h": "The common Ethereum RPC error codes",
        "p": [
          "JSON-RPC 2.0 reserves -32700 to -32600 for protocol errors: parse error, invalid request, method not found, invalid params and internal error. EIP-1474 adds a list of common Ethereum codes, including 3 for execution reverted, 1 for unauthorized, 2 for action not allowed and the -32000 to -32099 server error range. Geth and other clients fill the server range with their own specific errors, which is why the same number can mean slightly different things across clients and providers.",
          "High-level libraries translate many of these into named errors. Ethers.js uses codes such as <code>CALL_EXCEPTION</code>, <code>INSUFFICIENT_FUNDS</code>, <code>NONCE_EXPIRED</code>, <code>REPLACEMENT_UNDERPRICED</code>, <code>UNPREDICTABLE_GAS_LIMIT</code> and <code>UNSUPPORTED_OPERATION</code>, and attaches the original JSON-RPC error in the error's info. When you see a library error name, check its inner error for the RPC code and revert data."
        ],
        "table": {
          "head": [
            "Code",
            "Standard name or common use",
            "What to do"
          ],
          "rows": [
            [
              "3",
              "Execution reverted (EIP-1474)",
              "Decode the revert data; the call reached the contract and failed"
            ],
            [
              "1",
              "Unauthorized",
              "Check authorization or API key"
            ],
            [
              "2",
              "Action not allowed",
              "Operation disabled on this node"
            ],
            [
              "-32000",
              "Server error / invalid input / insufficient funds",
              "Read the message; could be fee, balance or execution"
            ],
            [
              "-32003",
              "Transaction rejected",
              "Check fee, nonce or validation rules in the message"
            ],
            [
              "-32004",
              "Method not supported",
              "The node does not support this method"
            ],
            [
              "-32005",
              "Limit exceeded",
              "Rate or result limit; reduce scope or back off"
            ],
            [
              "-32601",
              "Method not found",
              "Wrong method name or disabled on this node"
            ],
            [
              "-32602",
              "Invalid params",
              "Fix the parameter types, count or format"
            ],
            [
              "-32603",
              "Internal error",
              "Node-side failure; retry or try another node"
            ],
            [
              "-32700",
              "Parse error",
              "The request body was not valid JSON"
            ]
          ]
        }
      },
      {
        "h": "Reading the error object",
        "p": [
          "A JSON-RPC error response has <code>code</code>, <code>message</code> and optionally <code>data</code>. For a revert, <code>data</code> is often the hex revert data (the selector and arguments), or an object with the revert data and reason. Many wallets and libraries display only the message 'execution reverted' and lose the data; log the full error object during development so you can decode it with the contract ABI.",
          "For transaction send errors, the message usually names the rule: 'nonce too low', 'already known', 'replacement transaction underpriced', 'intrinsic gas too low', 'max fee per gas less than block base fee', 'exceeds block gas limit' or 'insufficient funds for gas * price + value'. Each has a different fix, so match on the message text or the library's error code rather than only the numeric code."
        ],
        "code": {
          "lines": [
            "// Example JSON-RPC error object for a reverted call",
            "{",
            "  \"jsonrpc\": \"2.0\",",
            "  \"id\": 1,",
            "  \"error\": {",
            "    \"code\": 3,",
            "    \"message\": \"execution reverted: Insufficient liquidity\",",
            "    \"data\": \"0x08c379a0...\"",
            "  }",
            "}",
            "",
            "// ethers v6 catch block",
            "try { await contract.foo(); } catch (e) {",
            "  console.log(e.code);            // e.g. CALL_EXCEPTION",
            "  console.log(e.info?.error);     // original RPC error with code and data",
            "  console.log(e.data);            // revert data",
            "}"
          ]
        }
      },
      {
        "h": "Retry versus fix",
        "p": [
          "Errors about the request or transaction (invalid params, nonce too low, intrinsic gas too low, max fee below base fee) need a change to the request, not a retry. Errors about the node (internal error -32603, limit exceeded -32005, transient connection failures) are candidates for retry with backoff or failover to another RPC endpoint. Execution reverted (3) means the transaction itself would fail; fix the contract call or its parameters.",
          "If you get an error code you do not recognize, log the full object including message and data, check the client's source or documentation, and compare against a second provider or node. A different client can return a slightly different code for the same condition."
        ],
        "note": "The numeric code alone is often not enough. The error message and data are what tell you whether a retry makes sense, and for reverts the data is where the real reason lives."
      }
    ],
    "faq": [
      {
        "q": "What does Ethereum JSON-RPC error code 3 mean?",
        "a": "EIP-1474 defines code 3 as execution reverted: the request was executed by the EVM and the contract or call reverted. The data field carries the revert data (such as an Error(string) or a custom error) that you can decode with the contract ABI."
      },
      {
        "q": "What does -32000 mean from an Ethereum RPC?",
        "a": "It is a server-defined error in the -32000 to -32099 range. Geth and other clients use -32000 for invalid input, insufficient funds, execution errors and more. The message and data are needed to know the exact cause."
      },
      {
        "q": "What does -32003 Transaction rejected mean?",
        "a": "The node refused to accept the transaction, often because of a fee, nonce or validation rule. The message names the specific reason, such as fee too low or a conflicting transaction. Fix the transaction and resend."
      },
      {
        "q": "Why does ethers throw CALL_EXCEPTION instead of code 3?",
        "a": "Ethers wraps the JSON-RPC error in its own error objects with named codes. CALL_EXCEPTION means the call reverted on chain; the original RPC error and revert data are available in the error's info and data fields."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-revert-custom-error-selector-decode.html",
        "t": "Decode custom error revert data",
        "d": "How to turn the data field of a code 3 error into a readable error."
      },
      {
        "h": "/qa/crypto-rpc-evm-nonce-too-low-already-known-underpriced.html",
        "t": "nonce too low vs already known vs underpriced",
        "d": "The messages behind -32003 transaction rejections."
      },
      {
        "h": "/qa/crypto-rpc-solana-json-rpc-error-codes-32001-32016.html",
        "t": "Solana JSON-RPC error codes",
        "d": "The Solana equivalents in the -32000 range."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-instruction-error-variants-list",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "What do the Solana InstructionError names like AccountNotExecutable and ArithmeticOverflow mean?",
    "shortQ": "InstructionError is the runtime's report for a failed instruction. It has 55 variants, from GenericError, InvalidArgument and InvalidInstructionData through account, privilege and program failures such as UnbalancedInstruction, AccountNotExecutable, PrivilegeEscalation, ProgramFailedToComplete, AccountNotRentExempt and ArithmeticOverflow, plus Custom(u32) for program-defined codes. The JSON error carries the name and the failing instruction index.",
    "title": "Solana InstructionError Variants: Full Reference Table | AutoCat",
    "desc": "Reference table of Solana InstructionError variants with meanings: account errors, privilege errors, compute, CPI depth, program failures and Custom(u32) codes.",
    "keywords": "solana instructionerror list, InstructionError variants, AccountNotExecutable, UnbalancedInstruction, PrivilegeEscalation solana, ProgramFailedToComplete, AccountNotRentExempt, Custom u32 solana",
    "lede": "When a Solana instruction fails, the transaction metadata reports <code>InstructionError: [index, error]</code>. The error is either a string naming a runtime <code>InstructionError</code> variant or <code>{ Custom: n }</code> for a program-specific code. The runtime variants cover transaction structure, account ownership and privilege rules, compute limits and cross-program invocation depth. Knowing what each name means narrows the cause quickly, before you dive into program logs.",
    "short": [
      {
        "b": "InstructionError names are runtime-level.",
        "t": "They come from the Solana runtime, not from your program's own error enum, except for the Custom(u32) variant."
      },
      {
        "b": "The index is the failing instruction.",
        "t": "The first number is the outer instruction index; in a CPI failure the error may nest another InstructionError array."
      },
      {
        "b": "Custom carries the program's code.",
        "t": "Custom(u32) is the program's own error code, such as an Anchor code in the 6000 range or an SPL Token code like 0x1."
      }
    ],
    "blocks": [
      {
        "h": "The InstructionError variants and their meanings",
        "p": [
          "The table lists the variants in the order they appear in the runtime's InstructionError enum. The JSON representation uses the variant name as a string, so you will normally see names rather than numbers; the number is only used for <code>Custom(u32)</code>, which carries a program-defined u32 inside the JSON object. New variants can be added in future releases, so an unknown name may come from a newer runtime.",
          "Some variants are legacy or rarely returned directly. For example, GenericError is deprecated and the runtime uses Custom errors instead, and NotEnoughAccountKeys is marked deprecated in favor of MissingAccount. Others, like UnbalancedInstruction or ExternalAccountLamportSpend, point to a program breaking the runtime's accounting rules."
        ],
        "table": {
          "head": [
            "Index",
            "Variant",
            "Meaning"
          ],
          "rows": [
            [
              "0",
              "GenericError",
              "Deprecated generic instruction error"
            ],
            [
              "1",
              "InvalidArgument",
              "Program was given an invalid argument"
            ],
            [
              "2",
              "InvalidInstructionData",
              "Instruction data could not be decoded or is invalid"
            ],
            [
              "3",
              "InvalidAccountData",
              "An account's data contents were invalid"
            ],
            [
              "4",
              "AccountDataTooSmall",
              "Account data is smaller than required"
            ],
            [
              "5",
              "InsufficientFunds",
              "Account lacks lamports or tokens for the operation"
            ],
            [
              "6",
              "IncorrectProgramId",
              "Account does not belong to the expected program"
            ],
            [
              "7",
              "MissingRequiredSignature",
              "A required signer did not sign"
            ],
            [
              "8",
              "AccountAlreadyInitialized",
              "Account is already initialized"
            ],
            [
              "9",
              "UninitializedAccount",
              "Account has not been initialized"
            ],
            [
              "10",
              "UnbalancedInstruction",
              "Lamport or token balances do not sum correctly after the instruction"
            ],
            [
              "11",
              "ModifiedProgramId",
              "Program changed an account's program id"
            ],
            [
              "12",
              "ExternalAccountLamportSpend",
              "Program spent lamports from an account it does not own"
            ],
            [
              "13",
              "ExternalAccountDataModified",
              "Program modified data of an account it does not own"
            ],
            [
              "14",
              "ReadonlyLamportChange",
              "Program changed lamports of a read-only account"
            ],
            [
              "15",
              "ReadonlyDataModified",
              "Program modified data of a read-only account"
            ],
            [
              "16",
              "DuplicateAccountIndex",
              "An account was passed more than once in a single instruction"
            ],
            [
              "17",
              "ExecutableModified",
              "Program changed the executable flag of an account"
            ],
            [
              "18",
              "RentEpochModified",
              "Program changed an account's rent epoch"
            ],
            [
              "19",
              "NotEnoughAccountKeys",
              "Deprecated: instruction expected more accounts (use MissingAccount)"
            ],
            [
              "20",
              "AccountDataSizeChanged",
              "Non-owner program changed account data size"
            ],
            [
              "21",
              "AccountNotExecutable",
              "Instruction expected an executable account"
            ],
            [
              "22",
              "AccountBorrowFailed",
              "Account data was already borrowed"
            ],
            [
              "23",
              "AccountBorrowOutstanding",
              "A borrow was still outstanding after execution"
            ],
            [
              "24",
              "DuplicateAccountOutOfSync",
              "Duplicate account instances were modified differently"
            ],
            [
              "25",
              "Custom(u32)",
              "Program-defined error code carried by the instruction"
            ],
            [
              "26",
              "InvalidError",
              "Program returned an invalid error value"
            ],
            [
              "27",
              "ExecutableDataModified",
              "Executable account data was modified"
            ],
            [
              "28",
              "ExecutableLamportChange",
              "Executable account lamports were changed"
            ],
            [
              "29",
              "ExecutableAccountNotRentExempt",
              "Executable account is not rent exempt"
            ],
            [
              "30",
              "UnsupportedProgramId",
              "Program id is not supported here"
            ],
            [
              "31",
              "CallDepth",
              "CPI call depth exceeded (max 4)"
            ],
            [
              "32",
              "MissingAccount",
              "Instruction expected an account that was not provided"
            ],
            [
              "33",
              "ReentrancyNotAllowed",
              "Program was re-entered while still running"
            ],
            [
              "34",
              "MaxSeedLengthExceeded",
              "PDA seed exceeded the 32-byte limit"
            ],
            [
              "35",
              "InvalidSeeds",
              "PDA seeds are invalid (e.g. caller-provided bump passed extra)"
            ],
            [
              "36",
              "InvalidRealloc",
              "Account data realloc is invalid or exceeds limits"
            ],
            [
              "37",
              "ComputationalBudgetExceeded",
              "Instruction ran out of compute units"
            ],
            [
              "38",
              "PrivilegeEscalation",
              "Instruction asked for more privileges than the caller had"
            ],
            [
              "39",
              "ProgramEnvironmentSetupFailure",
              "Failed to set up the program environment"
            ],
            [
              "40",
              "ProgramFailedToComplete",
              "Program failed, often a panic or out-of-compute"
            ],
            [
              "41",
              "ProgramFailedToCompile",
              "Program failed to compile (e.g. BPF verifier)"
            ],
            [
              "42",
              "Immutable",
              "Account is immutable and cannot be changed"
            ],
            [
              "43",
              "IncorrectAuthority",
              "Wrong authority provided"
            ],
            [
              "44",
              "BorshIoError",
              "Serialization or deserialization failed"
            ],
            [
              "45",
              "AccountNotRentExempt",
              "Account lacks the rent-exempt lamport balance"
            ],
            [
              "46",
              "InvalidAccountOwner",
              "Account owner is invalid for this operation"
            ],
            [
              "47",
              "ArithmeticOverflow",
              "Arithmetic operation overflowed its type"
            ],
            [
              "48",
              "UnsupportedSysvar",
              "Sysvar is not supported"
            ],
            [
              "49",
              "IllegalOwner",
              "Account owner is not allowed"
            ],
            [
              "50",
              "MaxAccountsDataAllocationsExceeded",
              "Too many account data allocations"
            ],
            [
              "51",
              "MaxAccountsExceeded",
              "Too many accounts in the transaction"
            ],
            [
              "52",
              "MaxInstructionTraceLengthExceeded",
              "Instruction trace exceeded the maximum length"
            ],
            [
              "53",
              "BuiltinProgramsMustConsumeComputeUnits",
              "Builtin program did not consume compute units as required"
            ],
            [
              "54",
              "BailOut",
              "Program bailed out (internal)"
            ]
          ]
        }
      },
      {
        "h": "Reading InstructionError in a JSON response",
        "p": [
          "In a transaction's <code>meta.err</code> or a simulation result, the error looks like <code>{\"InstructionError\": [2, \"InvalidAccountData\"]}</code> or <code>{\"InstructionError\": [1, {\"Custom\": 6001}]}</code>. The first element is the instruction index and the second is either a string variant name or an object for Custom or nested InstructionError. The instruction index is zero-based in the message's instruction array.",
          "If the error is a string variant, look it up in the table and check the logs around it for the program id that was executing. Many variants map to a specific cause: <code>AccountNotExecutable</code> means a CPI target account has no program code, <code>PrivilegeEscalation</code> means a program tried to mark an account writable or signer without authority, and <code>UnbalancedInstruction</code> means lamports created or vanished inside the instruction."
        ],
        "code": {
          "lines": [
            "// Typical JSON error shapes",
            "{ \"InstructionError\": [ 0, \"InvalidArgument\" ] }",
            "{ \"InstructionError\": [ 3, { \"Custom\": 6001 } ] }",
            "{ \"InstructionError\": [ 2, \"ArithmeticOverflow\" ] }",
            "{ \"InstructionError\": [ 2, { \"InstructionError\": [ 0, { \"Custom\": 1 } ] } ] }  // nested CPI",
            "",
            "// Decode in JavaScript",
            "function describe(err) {",
            "  const [ix, inner] = err.InstructionError;",
            "  if (typeof inner === 'string') return `instruction ${ix}: ${inner}`;",
            "  if (inner.Custom !== undefined) return `instruction ${ix}: custom ${inner.Custom}`;",
            "  if (inner.InstructionError) return `instruction ${ix} CPI -> ${describe(inner)}`;",
            "  return JSON.stringify(err);",
            "}"
          ]
        }
      },
      {
        "h": "Where to look next",
        "p": [
          "For a runtime variant, the instruction index and the program id at that index narrow it down. Check the program's accounts: a missing signer or a wrong owner often explains MissingRequiredSignature, IncorrectProgramId or InvalidAccountData. For a Custom code, use the program's IDL or error enum. If the variant is ProgramFailedToComplete or ComputationalBudgetExceeded, look at the compute units consumed and whether the program panicked.",
          "The transaction logs include the invoke stack, which shows each program and the depth. If the error is nested, follow the InstructionError arrays down to the innermost one; it points to the specific CPI that failed. The failing program is the one whose log line shows the failure or custom error."
        ],
        "note": "InstructionError variant numbers can shift with Solana SDK releases as new variants are added. The JSON uses names, so match on the name from the response rather than relying on a hardcoded number."
      }
    ],
    "faq": [
      {
        "q": "What does InstructionError mean in Solana?",
        "a": "It is the runtime's error report for a failed instruction in a transaction or simulation. It contains the zero-based instruction index and an error: either a runtime variant name such as AccountNotExecutable or a Custom code from the program."
      },
      {
        "q": "What does { Custom: 1 } mean in InstructionError?",
        "a": "The program at the failing instruction returned its own error code 1. For SPL Token, 1 is InsufficientFunds; for Anchor programs custom errors start at 6000. The meaning depends on the program id of that instruction."
      },
      {
        "q": "What causes UnbalancedInstruction?",
        "a": "The program changed lamports or token balances in a way that does not balance at the end of the instruction: lamports were created or vanished, or a write exceeded the account's available lamports. Check the program's lamport transfers and rent calculations."
      },
      {
        "q": "What is PrivilegeEscalation?",
        "a": "A program tried to require a privilege it does not have, such as marking a non-signer account as a signer or making a read-only account writable during a CPI. The caller can only pass on privileges it already holds."
      }
    ],
    "links": [
      {
        "h": "/errors/instruction-error-account-not-executable.html",
        "t": "Account not executable",
        "d": "What an AccountNotExecutable error means for a CPI target."
      },
      {
        "h": "/errors/instruction-error-arithmetic-overflow.html",
        "t": "ArithmeticOverflow explained",
        "d": "Runtime overflow versus Anchor custom error."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-nested-cpi.html",
        "t": "Nested InstructionError for CPI failures",
        "d": "How to decode an InstructionError inside an InstructionError."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-instruction-error-nested-cpi",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "Why is there a second InstructionError array nested inside the first?",
    "shortQ": "When an instruction fails inside a cross-program invocation, the runtime reports the outer instruction index and, as its error, another InstructionError for the inner CPI instruction. The nested array gives the inner instruction's index and its error, which may nest again for deeper CPIs. Follow the nested arrays to the innermost error to find the program that actually failed.",
    "title": "Solana Nested InstructionError: Decoding CPI Failures | AutoCat",
    "desc": "How to read a nested InstructionError from a Solana CPI failure: outer index, inner index, program logs and finding the program that actually returned the error.",
    "keywords": "solana nested InstructionError, instructionerror inside instructionerror, solana cpi error, instructionerror nested array, solana inner instruction error, solana cpi failed decode, program error nested",
    "lede": "Solana programs call other programs through cross-program invocation, or CPI. When a CPI target fails, the error bubbles back up to the outer instruction. The runtime keeps the location by nesting an InstructionError inside the outer InstructionError: the outer array names the top-level instruction that failed, and its second element is another InstructionError naming the inner instruction. In a deep chain the arrays can go several levels down.",
    "short": [
      {
        "b": "Nesting records the CPI path.",
        "t": "Each InstructionError array is an instruction index and an error; when that error is another InstructionError, the failure happened inside a CPI."
      },
      {
        "b": "The innermost error is the cause.",
        "t": "The deepest array carries the actual error name or Custom code returned by the program that failed."
      },
      {
        "b": "Match the logs for the program id.",
        "t": "The logs show which program was invoked at each depth; the failing one is the last program whose invoke line has no matching success."
      }
    ],
    "blocks": [
      {
        "h": "How the nesting is structured",
        "p": [
          "A simple failure is <code>{\"InstructionError\":[2,\"InvalidAccountData\"]}</code>: outer instruction 2 failed. If instruction 2 invoked program B and program B's first instruction failed with a custom error, the report becomes <code>{\"InstructionError\":[2,{\"InstructionError\":[0,{\"Custom\":6001}]}]}</code>. The outer index 2 identifies the top-level instruction in your transaction; the inner index 0 identifies the CPI instruction within that invocation.",
          "For a chain A calls B calls C, the structure nests once per level. The <code>index</code> at each level is relative to that program's instruction context, not a global index across the whole transaction. To map it back to a program, follow the logs' invoke and program-id lines in order, since the JSON nesting alone does not include the program id."
        ],
        "table": {
          "head": [
            "Level",
            "Where the index points",
            "Example"
          ],
          "rows": [
            [
              "Outer",
              "Zero-based instruction index in your transaction message",
              "Instruction 2 in your tx"
            ],
            [
              "Nested level 1",
              "Instruction index within the program invoked by the outer instruction",
              "CPI instruction 0 of program B"
            ],
            [
              "Nested level 2",
              "Instruction index within the next CPI context",
              "CPI instruction 1 of program C"
            ],
            [
              "Innermost error",
              "Runtime variant name or { Custom: code }",
              "Custom 6001 or InvalidSeeds"
            ]
          ]
        }
      },
      {
        "h": "Finding the failing program",
        "p": [
          "Read the logs from top to bottom. Lines like <code>Program A invoke [1]</code>, <code>Program B invoke [2]</code> show the call stack; the depth in brackets increases with each CPI. The failing program is the deepest one on the stack at the point where the error is reported, and its failure line often reads <code>Program B failed: custom program error: 0x1771</code> or names the runtime error.",
          "Map the innermost Custom code to the failing program's error definitions. For Anchor, 6001 is a user error code; built-in Anchor errors like 2001 or 2012 appear directly in the 2000 range. For SPL Token, 0x1 is InsufficientFunds and 0x4 is OwnerMismatch. If the failing program is a system program, its error is usually the runtime variant itself rather than a custom code."
        ],
        "code": {
          "lines": [
            "// Example nested error JSON",
            "const err = {",
            "  InstructionError: [",
            "    2,",
            "    { InstructionError: [ 0, { Custom: 6001 } ] }",
            "  ]",
            "};",
            "",
            "// Walk to the innermost error",
            "function innermost(e) {",
            "  let cur = e;",
            "  while (cur && cur.InstructionError) cur = cur.InstructionError[1];",
            "  return cur;   // { Custom: 6001 } or a string variant",
            "}",
            "",
            "// Logs show which program was on the stack at that depth:",
            "// Program <A> invoke [1]",
            "// Program <B> invoke [2]",
            "// Program <B> failed: custom program error: 0x1771"
          ]
        }
      },
      {
        "h": "Fixing CPI failures",
        "p": [
          "Once you know which program failed and its code, check the accounts and data passed in that CPI. Common causes are a PDA that does not match the seeds, a token account for the wrong mint, a missing signer or an account with the wrong owner. If the inner error is InvalidArgument or InvalidInstructionData, the CPI data was encoded incorrectly for the called program.",
          "If the inner error is ProgramFailedToComplete or ComputationalBudgetExceeded, the inner program ran out of compute or panicked. Increase the compute unit limit on the transaction or check the inner program's logic. If it is PrivilegeEscalation, the outer program tried to pass a signer or writable account that it did not itself have."
        ],
        "note": "A nested InstructionError does not necessarily mean the top-level program has a bug: it may be correctly propagating an error from a token or system program it called. Fix the underlying account or parameter, not just the caller."
      }
    ],
    "faq": [
      {
        "q": "What does a nested InstructionError mean on Solana?",
        "a": "A cross-program invocation failed. The outer InstructionError names the transaction instruction that invoked another program, and the inner InstructionError names the failing instruction inside that CPI and the actual error."
      },
      {
        "q": "How do I know which program returned a nested Custom error?",
        "a": "Read the transaction logs. The invoke lines show the call stack by depth, and the failing program's line shows its program id and the custom error. Match the innermost error to that program's error definitions."
      },
      {
        "q": "Are the inner instruction indexes global in the transaction?",
        "a": "No. Each nested InstructionError index is relative to the instruction context at that level, not a global index in your original transaction message. The outer index is the one in your top-level message."
      },
      {
        "q": "What causes a nested PrivilegeEscalation error?",
        "a": "The outer program tried to pass more privileges to a CPI than it holds, such as a signer flag on an account that did not sign or a writable flag on an account it only has read access to."
      }
    ],
    "links": [
      {
        "h": "/qa/solana-instruction-error-index.html",
        "t": "InstructionError index explained",
        "d": "How the outer instruction index maps to your transaction."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variant list",
        "d": "Meaning of every runtime error name."
      },
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor custom error 6000+ mapping",
        "d": "How to map a Custom code in the 6000 range to an Anchor error."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-custom-error-6000-idl",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "InstructionError: [3, { Custom: 6001 }] — how do I map a 6000+ code to an Anchor error?",
    "shortQ": "Anchor's built-in error codes occupy ranges like 100, 2000, 3000 and 4100, and user-defined errors start at ERROR_CODE_OFFSET 6000. A Custom code of 6001 is the Anchor error whose code in the program's IDL is 6001 (the second user error). Open the program's IDL errors array or the Rust #[error_code] enum to match the number to a name and message.",
    "title": "Anchor Error 6001: Mapping 6000+ Codes to the IDL | AutoCat",
    "desc": "Anchor user-defined errors start at 6000. How to map a Custom 6000+ code from Solana InstructionError to the Anchor IDL error name and message.",
    "keywords": "anchor custom error 6001, anchor error code 6000, anchor IDL errors, solana custom program error 0x1771, anchor error offset, anchor error_code enum, decode anchor error solana",
    "lede": "Anchor programs return errors in a compact numeric space. Framework errors such as ConstraintMut live in the 2000 range, account errors in the 3000 range and misc errors at 4100. Anything a developer defines with the <code>#[error_code]</code> attribute starts at 6000, which corresponds to <code>ERROR_CODE_OFFSET</code>. When a transaction fails with <code>InstructionError: [3, { Custom: 6001 }]</code>, you are looking at the first or second user-defined Anchor error, and the IDL or source tells you which.",
    "short": [
      {
        "b": "User errors start at 6000.",
        "t": "Anchor's ERROR_CODE_OFFSET is 6000, so your first custom error is 6000, the next 6001, and so on."
      },
      {
        "b": "The IDL lists every code.",
        "t": "The program's IDL JSON has an errors array with code, name and msg for each Anchor error, including the 6000 block."
      },
      {
        "b": "Match code to the error enum.",
        "t": "In the Rust source, the order of variants in #[error_code] enum matches the codes starting at 6000."
      }
    ],
    "blocks": [
      {
        "h": "Anchor's error code ranges",
        "p": [
          "Anchor's built-in error enum uses distinct thousands: 100-199 for instruction errors like InstructionFallbackNotFound (101), 1000s for IDL errors, 2000s for constraints like ConstraintMut (2000) and ConstraintSeeds (2006), 2500s for require errors, 3000s for account errors like AccountNotInitialized (3012), 4100s for misc errors like DeclaredProgramIdMismatch (4100), and 5000 for a deprecated error. User-defined errors begin at 6000.",
          "When the runtime reports a program's own error, it serializes it as <code>{ Custom: code }</code>. For Anchor that means the code is the full Anchor error code, not an offset to subtract. A 6001 is a 6001 in the IDL. Only if you are reading a raw hex value like <code>0x1771</code> do you convert it to decimal 6001 first."
        ],
        "table": {
          "head": [
            "Range",
            "Anchor error type",
            "Examples"
          ],
          "rows": [
            [
              "100-199",
              "Instruction errors",
              "InstructionFallbackNotFound = 101"
            ],
            [
              "1000s",
              "IDL errors",
              "IdlInstructionStub = 1000"
            ],
            [
              "2000-2044",
              "Constraint errors",
              "ConstraintMut = 2000, ConstraintSeeds = 2006, ConstraintSpace = 2019"
            ],
            [
              "2500-2506",
              "Require errors",
              "RequireViolated = 2500"
            ],
            [
              "3000-3017",
              "Account errors",
              "AccountDiscriminatorAlreadySet = 3000, AccountNotInitialized = 3012"
            ],
            [
              "4100-4102",
              "Misc errors",
              "DeclaredProgramIdMismatch = 4100"
            ],
            [
              "6000+",
              "User-defined errors",
              "First #[error_code] variant = 6000"
            ]
          ]
        }
      },
      {
        "h": "Mapping a Custom code to the error",
        "p": [
          "Find the program's IDL JSON. Its <code>errors</code> array contains entries with a numeric <code>code</code>, a <code>name</code> and a <code>msg</code>. Look for the code from the InstructionError (6001 in the example). The matching entry gives you the human-readable message and the name you can search for in the program source. The IDL is often published on the program's docs, GitHub or an explorer that supports IDL display.",
          "If you have the Rust source, look for the <code>#[error_code]</code> enum. Variants are assigned codes starting at 6000 in declaration order unless a variant is given an explicit number. If you see 0x1771 in a log line, convert it: 0x1771 = 6001. Anchor logs may also print a readable line like 'Error Code: ConstraintHasOne. Error Number: 2001. Error Message: A has one constraint was violated.' before the failure."
        ],
        "code": {
          "lines": [
            "// IDL error entry example",
            "{",
            "  \"errors\": [",
            "    { \"code\": 6000, \"name\": \"InsufficientLiquidity\", \"msg\": \"Not enough liquidity in the pool\" },",
            "    { \"code\": 6001, \"name\": \"SlippageExceeded\", \"msg\": \"Price moved beyond slippage\" }",
            "  ]",
            "}",
            "",
            "// Matching a Custom code",
            "const code = 6001;",
            "const err = idl.errors.find(e => e.code === code);",
            "console.log(err?.name, err?.msg);",
            "",
            "// 0x1771 hex equals 6001 decimal"
          ]
        }
      },
      {
        "h": "Common 6000 codes and what to check",
        "p": [
          "The meaning of a 6000-range code is entirely up to the program. A slippage error means the price moved past the allowed tolerance; an insufficient-liquidity error means the pool cannot fill the amount; a math-overflow code means an amount or multiplication exceeded its type. Because these are user-defined, two programs can use the same number for different errors; always resolve the code against the failing program's IDL, not a generic table.",
          "If the failing program is a token program rather than Anchor, a small custom code like 0x1 is an SPL Token error (InsufficientFunds), not an Anchor 6000 code. Identify the failing program from the instruction index and the logs first, then choose the right error table."
        ],
        "note": "Anchor's user error codes start at 6000 and are not offset twice. A Custom 6001 maps directly to the IDL entry with code 6001; only hex logs such as 0x1771 need conversion to decimal."
      }
    ],
    "faq": [
      {
        "q": "What does custom program error 0x1771 mean on Solana?",
        "a": "0x1771 is 6001 in decimal, which is an Anchor user-defined error code. Look up code 6001 in the failing program's Anchor IDL errors array or its #[error_code] enum to get the name and message."
      },
      {
        "q": "How do I find the IDL for an Anchor program?",
        "a": "The IDL is usually published with the project's source, on its documentation or on explorers that support Anchor IDL display. If you have the source, the #[error_code] enum lists the variants in code order starting at 6000."
      },
      {
        "q": "Do Anchor custom errors start at 6000 or 6001?",
        "a": "ERROR_CODE_OFFSET is 6000, so the first user-defined error variant is 6000 and the next is 6001. The built-in framework errors keep their own ranges such as 2000 and 3000."
      },
      {
        "q": "Why is my error 0x1 instead of 6000+?",
        "a": "A code like 0x1 usually comes from a non-Anchor program, such as SPL Token where 0x1 is InsufficientFunds. Check the failing program id from the instruction index and logs; an Anchor program reports its user errors in the 6000 range."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-nested-cpi.html",
        "t": "Nested InstructionError in CPI",
        "d": "How to find which CPI returned the Custom code."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variants list",
        "d": "Runtime error names that are not Custom codes."
      },
      {
        "h": "/errors/custom-program-error-0x1770.html",
        "t": "Custom program error 0x1770",
        "d": "The 6000 code and which program said no."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-constraint-hasone-2001",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 2001 ConstraintHasOne mean?",
    "shortQ": "AnchorError 2001 ConstraintHasOne means a #[account(has_one = ...)] check failed. Anchor compared the field named in the constraint on one account with the key of another account passed to the instruction, and they did not match — typically because the caller passed the wrong authority or token account, or the stored field points to a different key. Pass the account whose key matches the field.",
    "title": "AnchorError 2001 ConstraintHasOne: The has_one Check Failed | AutoCat",
    "desc": "AnchorError 2001 ConstraintHasOne: how the has_one account constraint works, why the keys mismatch and how to fix the accounts you pass.",
    "keywords": "anchorerror 2001, constrainthasone, has_one anchor constraint, anchor error 2001 fix, solana anchor has_one, anchor account constraint failed",
    "lede": "Anchor's <code>has_one</code> constraint links an account field to another account passed in the instruction. On a struct field declared with <code>pub authority: Pubkey</code>, the attribute <code>#[account(has_one = authority)]</code> tells Anchor to load the <code>authority</code> account from the remaining accounts and check that its key equals the stored <code>authority</code> field. If they differ, the instruction fails with AnchorError 2001, ConstraintHasOne.",
    "short": [
      {
        "b": "has_one compares two keys.",
        "t": "Anchor requires the account named in the constraint to have a key equal to the matching field stored on the annotated account."
      },
      {
        "b": "2001 means the keys differ.",
        "t": "The account you passed as the authority or related account does not match the value saved in the struct."
      },
      {
        "b": "Pass the right account or fix the stored field.",
        "t": "Either pass the account whose key matches the stored field, or check how the field was initialized or updated."
      }
    ],
    "blocks": [
      {
        "h": "How the has_one constraint is checked",
        "p": [
          "Given <code>#[derive(Accounts)] struct Withdraw<'info> { #[account(has_one = authority)] pub vault: Account<'info, Vault>, pub authority: Signer<'info> }</code>, Anchor reads the <code>authority</code> field inside the deserialized Vault account and compares it to the <code>authority</code> account passed in the instruction. A mismatch returns ErrorCode::ConstraintHasOne, code 2001.",
          "The constraint is a relationship check, not a signature check by itself. The <code>Signer<'info></code> type enforces the signature separately. If you mark the second account as <code>UncheckedAccount</code> or a plain <code>AccountInfo</code>, the has_one check still compares keys, but signature enforcement depends on your type or on another constraint like <code>signer</code>."
        ],
        "table": {
          "head": [
            "What to check",
            "Likely problem",
            "Fix"
          ],
          "rows": [
            [
              "The passed authority account",
              "Wrong wallet or key",
              "Pass the pubkey stored in the account's field"
            ],
            [
              "The stored field",
              "Initialized with a different key or updated wrongly",
              "Check the init/update instruction that sets the field"
            ],
            [
              "Account order or naming",
              "Wrong account passed for the constraint name",
              "Match the client's account list to the IDL order"
            ],
            [
              "PDA derivation",
              "The PDA derived with different seeds or program id",
              "Use the same seeds and program id as the account creation"
            ]
          ]
        }
      },
      {
        "h": "Example error and decoding",
        "p": [
          "In the logs Anchor prints a readable block before returning the custom error: 'AnchorError caused by account: vault. Error Code: ConstraintHasOne. Error Number: 2001. Error Message: A has one constraint was violated.' The transaction then shows <code>InstructionError: [index, { Custom: 2001 }]</code>. Note 2001 is returned directly, not offset by 6000, because it is a built-in Anchor error.",
          "To decode it in a client, compare the accounts you passed with the IDL's account list. The account named in the log ('vault') is the one carrying the has_one constraint; the related account is the one named in the constraint, here 'authority'. Check the stored field on vault against the authority key you provided by reading the account data with getAccountInfo and the Anchor IDL coder."
        ],
        "code": {
          "lines": [
            "// Anchor account definition",
            "#[account]",
            "pub struct Vault {",
            "    pub authority: Pubkey,",
            "    pub bump: u8,",
            "}",
            "",
            "#[derive(Accounts)]",
            "pub struct Withdraw<'info> {",
            "    #[account(has_one = authority)]",
            "    pub vault: Account<'info, Vault>,",
            "    pub authority: Signer<'info>,",
            "}",
            "",
            "// Error: InstructionError: [0, { Custom: 2001 }]",
            "// Log: AnchorError ... Error Number: 2001. Error Message: A has one constraint was violated."
          ]
        }
      },
      {
        "h": "Common causes in practice",
        "p": [
          "The most common cause is passing a different wallet as authority than the one that created the account. A user switches accounts in the wallet or a script signs with a different keypair, and the stored authority still points at the original. A second cause is an account created with a placeholder or zero key as authority and never updated, so no real signer can satisfy the has_one check.",
          "A third cause is passing the right authority but the wrong related account: for example, a pool account where the <code>has_one = mint</code> field expects the pool's mint account, and the client passes a different token mint. Compare the stored fields on the account with the accounts in your instruction, and check the IDL account order after any program upgrade."
        ],
        "warn": "Do not remove a has_one constraint just to make an error go away. The constraint is often the access control that stops one user from withdrawing another user's funds. Fix the accounts or the stored field instead."
      }
    ],
    "faq": [
      {
        "q": "What is AnchorError 2001?",
        "a": "ConstraintHasOne: a has_one account constraint was violated. Anchor compared the field on the annotated account with the key of the related account you passed and found a mismatch."
      },
      {
        "q": "How do I fix ConstraintHasOne?",
        "a": "Pass the account whose public key equals the field stored in the annotated account (often the authority that created it). If the stored field is wrong, check the init or update instruction that set it."
      },
      {
        "q": "Does has_one also require a signature?",
        "a": "No. has_one checks only that two keys match. The signature requirement comes from the account type (for example Signer<'info>) or a separate signer constraint."
      },
      {
        "q": "Is the error code 2001 or 8001 in the IDL?",
        "a": "The Anchor error is 2001 and the runtime reports Custom: 2001. Anchor's built-in errors keep their direct codes; only user-defined #[error_code] variants start at 6000."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor 6000+ custom errors",
        "d": "How user-defined Anchor error codes map to the IDL."
      },
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "AnchorError 2006 ConstraintSeeds",
        "d": "The related PDA seeds constraint and its mismatch."
      },
      {
        "h": "/errors/anchor-constraint-signer-2002.html",
        "t": "AnchorError 2002 ConstraintSigner",
        "d": "When the account did not sign."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-constraint-owner-2004",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 2004 ConstraintOwner mean?",
    "shortQ": "AnchorError 2004 ConstraintOwner means an #[account(owner = ...)] constraint failed: the account's owner program does not match the program or address the constraint requires. It is different from AccountOwnedByWrongProgram (3007), which is an Anchor account type check. Fix by passing an account owned by the expected program, or check which program initialized the account.",
    "title": "AnchorError 2004 ConstraintOwner: Account Owner Mismatch | AutoCat",
    "desc": "AnchorError 2004 ConstraintOwner explained: what the owner account constraint checks, how it differs from AccountOwnedByWrongProgram 3007, and how to fix the mismatch.",
    "keywords": "anchorerror 2004, constraintowner anchor, anchor owner constraint violated, account owner mismatch anchor, anchor error 2004 fix, anchor 3007 vs 2004",
    "lede": "In Anchor, the <code>owner</code> constraint on an account checks that the account's owner program is the expected one. It is useful for accounts that are not deserialized into an Anchor <code>Account&lt;T&gt;</code> type, such as a program-owned PDA or a token account whose owner program should be the SPL Token program. When the owner does not match the constraint, Anchor returns AnchorError 2004, ConstraintOwner.",
    "short": [
      {
        "b": "2004 checks the account's owner program.",
        "t": "The owner field of the account must equal the program id or address given in the owner constraint."
      },
      {
        "b": "It is different from 3007.",
        "t": "AccountOwnedByWrongProgram (3007) comes from deserializing an Anchor account whose owner is not the current program; 2004 comes from an explicit owner constraint."
      },
      {
        "b": "Pass an account with the right owner.",
        "t": "Use an account initialized by the expected program, or address the init flow that should have set the owner."
      }
    ],
    "blocks": [
      {
        "h": "How the owner constraint works",
        "p": [
          "A declaration such as <code>#[account(owner = token::ID)] pub token_account: UncheckedAccount<'info></code> tells Anchor to verify that <code>token_account.owner == token::ID</code>. If the passed account is owned by a different program, Anchor returns ConstraintOwner. This is common when an account meant to be an SPL Token account is actually a Token-2022 account or a system account, or when a PDA is expected to be owned by a specific program.",
          "Anchor's account type wrappers also check ownership without an explicit constraint. An <code>Account<'info, T></code> checks that the account owner is the current program and that the discriminator matches. That failure uses the 3000 range, such as AccountOwnedByWrongProgram (3007) or AccountDiscriminatorMismatch (3002), not 2004."
        ],
        "table": {
          "head": [
            "Error",
            "Code",
            "What failed"
          ],
          "rows": [
            [
              "ConstraintOwner",
              "2004",
              "Explicit owner = ... constraint did not match the account's owner program"
            ],
            [
              "AccountOwnedByWrongProgram",
              "3007",
              "Account&lt;T&gt; deserialization found the account is owned by another program"
            ],
            [
              "AccountDiscriminatorMismatch",
              "3002",
              "Account is owned by the right program but has a different account type"
            ],
            [
              "InvalidProgramId",
              "3008",
              "Program account id was not the expected program id"
            ]
          ]
        }
      },
      {
        "h": "Typical fixes",
        "p": [
          "Check which program owns the account on chain. <code>getAccountInfo</code> returns the owner program id. Compare it with the expected owner in the constraint. If the account was created by a different program or as a system account, it cannot satisfy the constraint; use the correct account or initialize it through the right program first.",
          "If the account should be a token account, verify whether it is an SPL Token account or a Token-2022 account. Both look like token accounts but have different program owners, and a constraint expecting <code>token::ID</code> rejects a Token-2022 account. In Anchor programs that support both, the constraint may need to accept either program or the client must pass the matching account."
        ],
        "code": {
          "lines": [
            "// Explicit owner constraint",
            "#[derive(Accounts)]",
            "pub struct CheckToken<'info> {",
            "    #[account(owner = token::ID)]",
            "    pub token_account: UncheckedAccount<'info>,",
            "}",
            "",
            "// Inspect the account owner on chain",
            "const info = await connection.getAccountInfo(accountPubkey);",
            "console.log(info.owner.toBase58()); // compare to the expected program id"
          ]
        }
      },
      {
        "h": "When the owner is right but the error persists",
        "p": [
          "If the account owner matches the expected program and you still see ConstraintOwner, check that the constraint's expected address is the one you think it is. A program can use a different constant for token program or a custom program id, and an upgrade can change it. Also verify the account you passed in the right position; account order in the instruction data and the IDL must match.",
          "For PDAs, the owner is set when the account is created with <code>init</code> and a program id. If the PDA was created by a different program or with different seeds, its owner and address will not match the constraint. Recheck the seeds and the program id used at creation."
        ],
        "note": "Owner checks in Anchor happen before your instruction handler runs, so no state changes are made when 2004 is returned. The transaction's compute was still consumed and the fee was still charged."
      }
    ],
    "faq": [
      {
        "q": "What is AnchorError 2004?",
        "a": "ConstraintOwner: an explicit owner constraint failed because the account's owner program does not match the expected owner address. It is returned before your instruction logic runs."
      },
      {
        "q": "What is the difference between 2004 and 3007?",
        "a": "2004 is a failed owner = constraint you wrote on an account. 3007 AccountOwnedByWrongProgram comes from an Account&lt;T&gt; wrapper that found the account is owned by a different program than the current program during deserialization."
      },
      {
        "q": "Why does my token account fail with ConstraintOwner?",
        "a": "The constraint probably expects the SPL Token program, but the account is a Token-2022 account owned by the Token-2022 program, or the account is not a token account at all. Check the account's owner with getAccountInfo."
      },
      {
        "q": "How do I see which program owns an account?",
        "a": "Call getAccountInfo and read the owner field of the returned object. It is the program id that owns the account's data."
      }
    ],
    "links": [
      {
        "h": "/errors/account-owned-by-wrong-program.html",
        "t": "AccountOwnedByWrongProgram 3007",
        "d": "Token vs Token-2022 and the related Anchor ownership error."
      },
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "AnchorError 3002 discriminator mismatch",
        "d": "Right owner but a different Anchor account type."
      },
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor error code ranges",
        "d": "How 2000, 3000 and 6000 range errors differ."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-constraint-address-2012",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 2012 ConstraintAddress mean?",
    "shortQ": "AnchorError 2012 ConstraintAddress means an #[account(address = ...)] constraint failed: the account's public key does not equal the address the program requires. It is commonly used to pin a well-known account such as the token program, a system program, a treasury address or a specific PDA. Pass the exact expected account or fix the address the instruction is computing.",
    "title": "AnchorError 2012 ConstraintAddress: Expected Address Mismatch | AutoCat",
    "desc": "AnchorError 2012 ConstraintAddress: how the address account constraint works, typical causes like wrong PDA derivation or wrong program id, and how to fix it.",
    "keywords": "anchorerror 2012, constraintaddress anchor, anchor address constraint violated, anchor error 2012 fix, solana anchor address =, anchor expected address",
    "lede": "Anchor offers an <code>address</code> constraint that compares an account's public key with a fixed address or an expression. It is a guard against passing the wrong well-known account: the SPL Token program id, a treasury wallet, a sysvar or a PDA derived from known seeds. When the key does not match, the instruction fails before your logic runs with AnchorError 2012, ConstraintAddress.",
    "short": [
      {
        "b": "address = pins a public key.",
        "t": "Anchor requires the account key to equal the address given in the constraint, such as a program id or a treasury address."
      },
      {
        "b": "2012 means the keys differ.",
        "t": "The account you passed is not the exact account the constraint expects."
      },
      {
        "b": "Find the expected address.",
        "t": "Check the program source for the pinned address, or the PDA seeds if the constraint uses a derived address, and pass that account."
      }
    ],
    "blocks": [
      {
        "h": "How the address constraint is written",
        "p": [
          "A constraint can be static, such as <code>#[account(address = token::ID)]</code>, or dynamic, such as <code>#[account(address = expected_treasury.key())]</code> where the expected key comes from another account or from a PDA derivation. For a PDA, a common pattern is <code>#[account(seeds = [...], bump, address = pda_derived)]</code> or simply using the <code>seeds</code> constraint, which already enforces the address. The address constraint is checked at account validation time before the handler.",
          "A mismatch usually means the client computed or passed a different account. For a program id constraint, the client may have passed Token-2022 instead of the SPL Token program, or a fake program id. For a treasury or authority constraint, the client may hold an old address after the program changed its treasury in an upgrade."
        ],
        "table": {
          "head": [
            "Constraint type",
            "Failure cause",
            "Fix"
          ],
          "rows": [
            [
              "Static program id (token::ID)",
              "Wrong token program passed (Token vs Token-2022)",
              "Pass the exact program id the constraint names"
            ],
            [
              "Static treasury address",
              "Old or wrong treasury key",
              "Use the address from the program source or config"
            ],
            [
              "PDA address",
              "Different seeds, bump or program id",
              "Derive with the same seeds and bump the program uses"
            ],
            [
              "Dynamic expected key",
              "Wrong related account supplied",
              "Pass the account whose key matches the expected source"
            ],
            [
              "Sysvar address",
              "Wrong sysvar account",
              "Use the exact sysvar account the program expects"
            ]
          ]
        }
      },
      {
        "h": "Finding the expected address",
        "p": [
          "For a static address, check the program's source or IDL for the constant. For a PDA, the IDL or source shows the seeds and the program id; derive the address off chain with those seeds and the bump the program uses. For a dynamic constraint, look at which account or field provides the expected address and pass the matching account.",
          "Anchor logs the failing account and constraint before returning the error, for example 'AnchorError caused by account: token_program. Error Code: ConstraintAddress. Error Number: 2012.' That tells you which account in your list did not match. On the client, the account name in the IDL corresponds to the account you pass in the same position."
        ],
        "code": {
          "lines": [
            "// Static program id constraint",
            "#[derive(Accounts)]",
            "pub struct Transfer<'info> {",
            "    #[account(address = token::ID)]",
            "    pub token_program: Program<'info, Token>,",
            "}",
            "",
            "// PDA derivation off chain (matches a seeds constraint)",
            "const [pda, bump] = await PublicKey.findProgramAddressSync(",
            "  [Buffer.from('vault'), user.toBuffer()],",
            "  program.programId",
            ");",
            "console.log(pda.toBase58()); // pass this account"
          ]
        }
      },
      {
        "h": "Common mistakes",
        "p": [
          "Passing the wrong token program is a frequent cause of 2012 on token instructions: the constraint expects the classic SPL Token program id, but the client passes the Token-2022 program id or vice versa. Another common case is a treasury address that changed in a program upgrade while the client still has the old one cached.",
          "For PDAs, using the wrong bump seed or a different seed string (a typo, wrong endianness for a number) produces a different address and triggers 2012 with the seeds constraint. Compare the derived address with the account's address using a small offline script before sending the transaction."
        ],
        "note": "The address constraint compares the account key with the expected address; it does not check ownership or data. An account can have the right address but fail a different constraint such as owner or discriminator."
      }
    ],
    "faq": [
      {
        "q": "What is AnchorError 2012?",
        "a": "ConstraintAddress: an address account constraint failed. The public key of the account you passed does not equal the address the program requires in the #[account(address = ...)] constraint."
      },
      {
        "q": "How do I fix ConstraintAddress on a token program?",
        "a": "Pass the exact token program id the constraint expects. SPL Token and Token-2022 are different programs with different ids; using the wrong one fails the address constraint."
      },
      {
        "q": "What is the difference between ConstraintAddress 2012 and ConstraintSeeds 2006?",
        "a": "ConstraintAddress compares the account key to an address expression or constant. ConstraintSeeds re-derives a PDA from seeds and compares the derived address to the account. Both check the key; seeds also verifies the derivation."
      },
      {
        "q": "Where is the expected address in an Anchor program?",
        "a": "In the source declaration next to the account field with #[account(address = ...)], or in the IDL's account constraints for newer Anchor versions. For PDAs, the seeds and program id are in the source or IDL."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-anchor-constraint-hasone-2001.html",
        "t": "AnchorError 2001 ConstraintHasOne",
        "d": "Another account relationship constraint and its fix."
      },
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "AnchorError 2006 ConstraintSeeds",
        "d": "PDA seed derivation mismatch."
      },
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor error code ranges",
        "d": "How 2000-range errors relate to 6000 user errors."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-constraint-token-mint-2014",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 2014 ConstraintTokenMint mean?",
    "shortQ": "AnchorError 2014 ConstraintTokenMint means a token account constraint failed: the token account's mint field does not equal the mint account the program requires, typically from a #[account(token::mint = ...)] constraint. The client passed a token account for a different mint, or the program expects a specific mint address. Pass the token account whose mint matches the constraint.",
    "title": "AnchorError 2014 ConstraintTokenMint: Wrong Token Mint | AutoCat",
    "desc": "AnchorError 2014 ConstraintTokenMint: the token account's mint does not match the expected mint in the Anchor token constraint. Causes and how to pass the right account.",
    "keywords": "anchorerror 2014, constrainttokenmint, anchor token mint constraint, anchor error 2014 fix, token::mint anchor, spl token account wrong mint, anchor constraint token owner 2015",
    "lede": "Anchor's SPL Token helper constraints validate a token account's fields against accounts you pass. <code>token::mint = mint</code> requires the token account's mint to equal the supplied mint account, and if it does not Anchor returns ErrorCode::ConstraintTokenMint, code 2014. It protects instructions from operating on a token account that holds a different token. A related code 2015 ConstraintTokenOwner checks the token account's authority.",
    "short": [
      {
        "b": "2014 checks the token account's mint.",
        "t": "Anchor compares the mint stored in the token account with the mint account passed in the instruction; a mismatch fails with 2014."
      },
      {
        "b": "The client sent the wrong token account.",
        "t": "Often the user's token account is for another mint, or the instruction was given a mint account and a token account that do not belong together."
      },
      {
        "b": "Pass the matching token account and mint.",
        "t": "Use the associated token address for the expected mint and authority, and pass the same mint account the constraint names."
      }
    ],
    "blocks": [
      {
        "h": "How the token constraints work",
        "p": [
          "In Anchor, a token account field can be constrained with a set of <code>token::</code> checks. For example, <code>#[account(token::mint = mint, token::authority = authority)]</code> verifies that the token account's mint equals the <code>mint</code> account passed and its owner/authority equals the <code>authority</code> key. If the mint differs, Anchor returns ConstraintTokenMint (2014); if the authority differs, ConstraintTokenOwner (2015).",
          "These constraints belong to the Anchor SPL Token helper types and are different from the runtime's TokenError MintMismatch (custom code 3). The runtime checks that a token instruction's mint account matches the token account; the Anchor constraint checks the accounts before your program code runs. Both can appear in the same transaction, depending on where the mismatch was caught."
        ],
        "table": {
          "head": [
            "Error",
            "Code",
            "Failed check"
          ],
          "rows": [
            [
              "ConstraintTokenMint",
              "2014",
              "Token account's mint != expected mint account"
            ],
            [
              "ConstraintTokenOwner",
              "2015",
              "Token account's authority != expected authority"
            ],
            [
              "MintMismatch",
              "SPL Token custom 3",
              "Token program instruction mint did not match the token account"
            ],
            [
              "AccountNotInitialized",
              "3012",
              "Token account does not exist yet"
            ],
            [
              "ConstraintTokenTokenProgram",
              "2021",
              "Token account not owned by the expected token program"
            ]
          ]
        }
      },
      {
        "h": "Typical causes and fixes",
        "p": [
          "The most common cause is passing a token account that holds a different token than the instruction expects. For example, a vault expects a USDC token account but the client passes the account for another stablecoin, or the user has multiple token accounts for the same mint and passes the wrong one. Use the associated token account for the expected mint and authority, or query the user's token accounts by mint with getTokenAccountsByOwner.",
          "Another cause is passing the wrong mint account itself. If the program derives the mint from a pool or config account, and the client passes a different mint account, the constraint comparing the token account's mint with the passed mint fails. Check the pool's stored mint and pass the matching mint account and token account pair."
        ],
        "code": {
          "lines": [
            "// Anchor token constraint example",
            "#[derive(Accounts)]",
            "pub struct Deposit<'info> {",
            "    #[account(token::mint = mint, token::authority = user)]",
            "    pub user_token: Account<'info, token::TokenAccount>,",
            "    pub mint: Account<'info, token::Mint>,",
            "    pub user: Signer<'info>,",
            "}",
            "",
            "// Client: find the user's token account for the expected mint",
            "const accounts = await connection.getParsedTokenAccountsByOwner(user, { mint });",
            "// pass accounts.value[0].pubkey as user_token"
          ]
        }
      },
      {
        "h": "Related token errors and debugging",
        "p": [
          "Read the Anchor log line before the custom error: it names the account that failed the constraint. That tells you whether it was the token account field or the mint field. Compare the token account's mint by fetching its parsed account data: the <code>data.parsed.info.mint</code> field shows the mint it actually holds.",
          "If the constraint fails only for some users, the user may have a stale or multiple token accounts. Use the associated token account derived from the user and the mint, and create it with the associated token program if it does not exist. Do not ask the user to send tokens to a different account just to satisfy the constraint; fix the account list."
        ],
        "note": "For Token-2022 accounts, the mint and owner fields look the same in parsed data, but the program owner differs. If you see ConstraintTokenTokenProgram (2021) instead of 2014, the token account is for the wrong token program."
      }
    ],
    "faq": [
      {
        "q": "What is AnchorError 2014?",
        "a": "ConstraintTokenMint: an Anchor token constraint found that the token account's mint does not match the mint account the program requires. Pass the token account whose mint matches the constraint or the correct mint account."
      },
      {
        "q": "What is the difference between 2014 and 2015?",
        "a": "2014 is ConstraintTokenMint: the token account's mint differs from the expected mint. 2015 is ConstraintTokenOwner: the token account's authority/owner differs from the expected authority key."
      },
      {
        "q": "Why does my token account have the wrong mint?",
        "a": "You may have passed the wrong token account from a user with several token accounts, or the pool expects a different mint. Query the token accounts by the expected mint and pass the matching one."
      },
      {
        "q": "Does an associated token account always satisfy the mint constraint?",
        "a": "The associated token account's mint is derived from the mint you used to compute the address. If the constraint expects that mint and authority, the ATA matches. If the program expects a different mint or authority, the ATA will fail the constraint."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor error code ranges",
        "d": "How the 2000-range constraints fit with 6000 user errors."
      },
      {
        "h": "/qa/crypto-rpc-solana-anchor-constraint-owner-2004.html",
        "t": "AnchorError 2004 ConstraintOwner",
        "d": "The account owner constraint and account type checks."
      },
      {
        "h": "/errors/token-mint-mismatch.html",
        "t": "Token mint mismatch",
        "d": "The SPL Token program's own mint mismatch error."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-account-not-signer-3010",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 3010 AccountNotSigner mean?",
    "shortQ": "AnchorError 3010 AccountNotSigner means an account that the program requires to sign did not sign the transaction. Anchor's Signer<'info> type checks the account's is_signer flag; it was false. The client passed the right address but omitted it from the signer list, or signed with a different key. Add the account as a signer when building the transaction.",
    "title": "AnchorError 3010 AccountNotSigner: A Missing Signature | AutoCat",
    "desc": "AnchorError 3010 AccountNotSigner: the account was expected to sign but the transaction does not carry its signature. How it differs from ConstraintSigner 2002 and how to fix it.",
    "keywords": "anchorerror 3010, accountnotsigner, anchor account did not sign, solana anchor signer missing, anchor signer constraint, accountnotsigner fix, anchor 3010 vs 2002",
    "lede": "Solana transactions carry a list of signers, and each account has a flag telling programs whether it signed. Anchor's <code>Signer<'info></code> wrapper checks that flag. If an instruction expects a signer and the account did not sign, Anchor's account validation returns AccountNotSigner, code 3010. This is different from a missing signature on the transaction itself, which would fail earlier at the runtime level with MissingRequiredSignature.",
    "short": [
      {
        "b": "3010 is a program-level signer check.",
        "t": "Anchor's Signer type or an is_signer check finds the account's is_signer flag is false during account validation."
      },
      {
        "b": "The client did not mark it as a signer.",
        "t": "The account is in the transaction as a regular account but not in the signer list, or a different key signed."
      },
      {
        "b": "Add the signer to the transaction.",
        "t": "Build the instruction with that account as a signer and have its keypair sign before sending."
      }
    ],
    "blocks": [
      {
        "h": "AccountNotSigner versus ConstraintSigner",
        "p": [
          "Anchor has two ways a signer requirement can fail. The <code>Signer<'info></code> account type fails with AccountNotSigner (3010) when the account's <code>is_signer</code> flag is false. The <code>#[account(signer)]</code> constraint fails with ConstraintSigner (2002). Both mean the same thing to the user: the account did not sign the transaction. The code differs depending on which declaration the program uses.",
          "A runtime-level signature requirement differs too. If a program instruction marks an account as a signer in the message header and the transaction does not include a signature for it, the transaction fails before any program runs, often with MissingRequiredSignature (InstructionError 7) or a sanitization error. AccountNotSigner 3010 happens inside Anchor's validation of an account that is present but flagged as not having signed."
        ],
        "table": {
          "head": [
            "Error",
            "Code",
            "Where it comes from"
          ],
          "rows": [
            [
              "AccountNotSigner",
              "Anchor 3010",
              "Signer<'info> account type validation"
            ],
            [
              "ConstraintSigner",
              "Anchor 2002",
              "#[account(signer)] constraint"
            ],
            [
              "MissingRequiredSignature",
              "InstructionError 7",
              "Runtime requires a signature for a signer-flagged account"
            ],
            [
              "unknown signer",
              "Runtime error",
              "Fee payer or account list references a signer not in the signer keys"
            ]
          ]
        }
      },
      {
        "h": "Fixing it in a client",
        "p": [
          "When you build a transaction in JavaScript, mark each signer account with <code>isSigner: true</code> in the instruction's account meta list. Then sign the transaction with the corresponding keypair. In a wallet-connected dApp, the wallet signs with the connected account; if the instruction expects a second signer, such as a multisig member or a delegate, that signer must also be included in the transaction's signers.",
          "If the account is a PDA, it cannot sign as a normal keypair; it signs implicitly through <code>invoke_signed</code> when the program uses its seeds. An Anchor program passing a PDA to a Signer type is usually a program design issue; the PDA should be checked with seeds rather than a Signer type. For client-built instructions, confirm the account is a real signer in the message header."
        ],
        "code": {
          "lines": [
            "// Building an instruction with a signer account",
            "await program.methods.deposit(amount)",
            "  .accounts({",
            "    user: user.publicKey,",
            "    vault: vaultPda,",
            "    systemProgram: SystemProgram.programId",
            "  })",
            "  .signers([user])           // the keypair that must sign",
            "  .rpc();",
            "",
            "// If user is a wallet publicKey, the wallet signs via wallet.signTransaction",
            "// If the program expects a second signer, add its keypair to signers too"
          ]
        }
      },
      {
        "h": "Cases that look like a signer problem but are not",
        "p": [
          "A transaction where the signer is correct but the program checks <code>is_signer</code> on a different account, such as a mint authority or a delegate, can fail 3010 until that specific account is included as a signer. Read the Anchor log: it names the account that failed validation. That account is the one that must sign.",
          "If the account is a program-derived address used as a vault authority, it should be signed for by the vault PDA via seeds, not by a user keypair. If a client is passing its own wallet where a PDA is expected, the account key is wrong before the signer check even matters. Check both the account key and the signer flag."
        ],
        "note": "Always verify the Anchor log's 'AnchorError caused by account: &lt;name&gt;' line. It tells you exactly which account failed the 3010 signer check among possibly several accounts."
      }
    ],
    "faq": [
      {
        "q": "What is AnchorError 3010?",
        "a": "AccountNotSigner: an account declared with Anchor's Signer type did not sign the transaction (its is_signer flag is false). Add that account to the transaction's signers and sign with its keypair."
      },
      {
        "q": "What is the difference between 3010 and 2002?",
        "a": "3010 AccountNotSigner comes from the Signer<'info> account type; 2002 ConstraintSigner comes from the #[account(signer)] constraint. Both fail when the account did not sign, but the code depends on how the program declared it."
      },
      {
        "q": "Why did my transaction fail with AccountNotSigner when my wallet signed?",
        "a": "A different account than the wallet you connected is the signer Anchor expects — for example a delegate, mint authority or second signer. Check the Anchor log for the failing account name and include that signer."
      },
      {
        "q": "Can a PDA be a Signer in Anchor?",
        "a": "A PDA cannot supply a keypair signature. When a program passes a PDA into a CPI it signs via invoke_signed with its seeds. A PDA should be validated with seeds/bump constraints rather than an Anchor Signer type."
      }
    ],
    "links": [
      {
        "h": "/errors/missing-required-signature.html",
        "t": "MissingRequiredSignature",
        "d": "The runtime-level signature error and how it differs."
      },
      {
        "h": "/errors/anchor-constraint-signer-2002.html",
        "t": "AnchorError 2002 ConstraintSigner",
        "d": "The #[account(signer)] constraint error."
      },
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor error code ranges",
        "d": "Where 3010 sits among Anchor's account errors."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-declared-program-id-mismatch-4100",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 4100 DeclaredProgramIdMismatch mean?",
    "shortQ": "AnchorError 4100 means the program was invoked at a different address than the one in its declare_id! macro. Anchor's generated entrypoint compares the runtime program id with the declared constant and returns 4100 when they differ. Rebuild and deploy with the matching program id, update declare_id! and run anchor keys sync, or call the program at its declared address.",
    "title": "AnchorError 4100 DeclaredProgramIdMismatch Explained | AutoCat",
    "desc": "AnchorError 4100 DeclaredProgramIdMismatch: the deployed program address does not match declare_id!. Why it happens and how to sync keys and redeploy.",
    "keywords": "anchorerror 4100, declaredprogramidmismatch, anchor declare_id mismatch, solana anchor program id error, anchor keys sync, anchor 4100 fix, program id mismatch anchor",
    "lede": "An Anchor program embeds its program id in the compiled binary through the <code>declare_id!</code> macro. At runtime, Anchor's generated entrypoint sees the program id that invoked it and compares it with that declared constant. If you deploy the binary to a different address than the one declared, every instruction fails immediately with AnchorError 4100, DeclaredProgramIdMismatch. It is a deployment or configuration mismatch, not a bug in your instruction logic.",
    "short": [
      {
        "b": "The deployed address must equal declare_id!.",
        "t": "Anchor's entrypoint checks the runtime program id against the constant in declare_id! and rejects the call with 4100 if they differ."
      },
      {
        "b": "It usually means a stale build.",
        "t": "The program was built for one keypair or cluster address and deployed to another, or the declare_id! was never updated after generating a new keypair."
      },
      {
        "b": "Sync keys and redeploy.",
        "t": "Update declare_id! to the deployed address, run anchor keys sync, rebuild and redeploy; or invoke the program at the address it declares."
      }
    ],
    "blocks": [
      {
        "h": "Why Anchor checks the program id",
        "p": [
          "Anchor programs refer to their own id for things like PDA derivation and account ownership checks. To make sure the program running is the one it was built for, the generated entrypoint compares the program id supplied by the runtime with the <code>declare_id!</code> value. If they differ, the program returns <code>DeclaredProgramIdMismatch</code> (4100) before running the instruction.",
          "This protects against accidentally deploying a program under a different address, which would derive different PDAs and own different accounts. It is common on local test validators and devnet, where every deployment to a new keypair or after <code>anchor keys list</code> produces a new address. On mainnet, it typically appears when someone deploys a build from a different environment."
        ],
        "table": {
          "head": [
            "Situation",
            "Cause",
            "Fix"
          ],
          "rows": [
            [
              "Deployed to new keypair address",
              "declare_id! still has old address",
              "Update declare_id! and rebuild, or deploy to the declared address"
            ],
            [
              "Localnet validator restarted",
              "Program address changed",
              "Update declare_id!, run anchor keys sync, redeploy"
            ],
            [
              "Devnet vs mainnet build",
              "Different program ids",
              "Build with the right cluster and declare_id!"
            ],
            [
              "Calling the wrong program id",
              "Client sends to old address",
              "Use the program id from the IDL and the deployed address"
            ],
            [
              "Upgrade to a new program",
              "New id not synced in source",
              "Update the id in Anchor.toml, lib.rs and client config"
            ]
          ]
        }
      },
      {
        "h": "Fixing it step by step",
        "p": [
          "In the Anchor project, run <code>anchor keys list</code> to see the program id for your current keypair and compare it with <code>declare_id!</code> in <code>programs/&lt;name&gt;/src/lib.rs</code>. Run <code>anchor keys sync</code> to update the declared id across the project, then rebuild and redeploy. For a local ledger that resets, either use the same program keypair across runs or re-sync and redeploy each time.",
          "If you must keep a specific deployed address, make sure the keypair used for deployment and the declared id both match that address. Changing the program id of an existing deployed program is not possible in place; you deploy a new program at a new address and migrate state or use a program that can update its authority, depending on your design. For client code, read the program id from the IDL rather than hardcoding an old address."
        ],
        "code": {
          "lines": [
            "# See the program id for your current keypair",
            "anchor keys list",
            "",
            "# Sync declare_id! with the program keypair in Anchor.toml",
            "anchor keys sync",
            "",
            "# Build and deploy",
            "anchor build",
            "anchor deploy",
            "",
            "# lib.rs after sync",
            "declare_id!(\"<your deployed program id>\");"
          ]
        }
      },
      {
        "h": "Checking the deployed program on chain",
        "p": [
          "Use <code>solana program show &lt;program-id&gt;</code> to see the program account's authority, data size and deployment slot. Confirm that the address you are calling is executable and matches the id in your IDL. A client that uses a stale IDL can send instructions to a program id that exists but is a different deployment, producing 4100 if the binary's declared id differs.",
          "If you upgraded a program, the program id stays the same and the binary is replaced. A 4100 after an upgrade usually means the new binary was built with a different declare_id!. Rebuild with the original id, not just the new keypair. Keep the program keypair backed up; losing it means you cannot upgrade the program at its address."
        ],
        "note": "4100 comes from Anchor's entrypoint, so it fails on the very first instruction before any account validation or handler logic. If you see it, no state changes occurred and the fee was only the transaction base cost."
      }
    ],
    "faq": [
      {
        "q": "What is AnchorError 4100?",
        "a": "DeclaredProgramIdMismatch: the program id that invoked the program differs from the id in its declare_id! macro. The program was built with a different id than the address it is deployed at."
      },
      {
        "q": "How do I fix DeclaredProgramIdMismatch?",
        "a": "Run anchor keys list to get the program id for your keypair, run anchor keys sync to update declare_id!, rebuild and redeploy. Or deploy the build to the address it declares."
      },
      {
        "q": "Why did it work on localnet and fail on devnet?",
        "a": "Each cluster has a different program keypair or address. The build for localnet declares the localnet address, which does not match the devnet deployment. Build with the devnet program id and deploy to the matching address."
      },
      {
        "q": "Does 4100 mean my program is broken?",
        "a": "No. It means the deployed binary and the declared program id do not match. The instruction logic did not run at all. Fix the deployment id or the build configuration."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor error code ranges",
        "d": "Where 4100 sits among Anchor's built-in errors."
      },
      {
        "h": "/errors/incorrect-program-id.html",
        "t": "IncorrectProgramId",
        "d": "An account belongs to a different program than expected."
      },
      {
        "h": "/errors/program-does-not-exist.html",
        "t": "Program does not exist",
        "d": "Why calling a non-existent program id fails."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-anchor-discriminator-set-3000",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Anchor",
    "question": "What does AnchorError 3000 AccountDiscriminatorAlreadySet mean?",
    "shortQ": "AnchorError 3000 means an instruction tried to initialize an account with Anchor's init, but the account already has the 8-byte Anchor discriminator set, so it is already initialized. Common causes are calling init twice on the same PDA or reusing an account that already has data. Use init_if_needed where appropriate, or check that the PDA is not already initialized and design the instruction to update instead of init.",
    "title": "AnchorError 3000: AccountDiscriminatorAlreadySet Fix | AutoCat",
    "desc": "AnchorError 3000 AccountDiscriminatorAlreadySet: Anchor init found an account that is already initialized. Why it happens and how to handle already-created accounts safely.",
    "keywords": "anchorerror 3000, accountdiscriminatorsalreadySet, anchor account already initialized, anchor init twice, init_if_needed anchor, anchor 3000 fix, solana anchor initialize existing account",
    "lede": "Anchor accounts start with an 8-byte discriminator derived from the account type name. The <code>init</code> constraint creates the account and writes the discriminator; it requires the account to be empty or uninitialized. If the account already carries a discriminator, Anchor returns AccountDiscriminatorAlreadySet, code 3000. It prevents overwriting an existing account's data through an initialization path.",
    "short": [
      {
        "b": "3000 means the account is already initialized.",
        "t": "Anchor's init found the 8-byte discriminator already written, so it refuses to initialize the account again."
      },
      {
        "b": "Common when init runs twice.",
        "t": "Retrying an init transaction that already succeeded, or a PDA reused for a second user or second item with the same seeds."
      },
      {
        "b": "Check state or use init_if_needed.",
        "t": "Initialize only if the account does not exist, or use the init_if_needed constraint and handle reinitialization risks explicitly."
      }
    ],
    "blocks": [
      {
        "h": "How init and discriminators work",
        "p": [
          "Anchor prepends an 8-byte discriminator to every account created with <code>#[account]</code>. The discriminator is the first 8 bytes of the SHA-256 hash of <code>\"account:&lt;AccountName&gt;\"</code>. On <code>init</code>, Anchor creates the account (system program create account or allocate), sets the owner, writes the discriminator and serializes the initial data. The init fails with 3000 if the account already exists with its discriminator set, or with 3012 or 3001 if the data is not the expected shape.",
          "The check prevents initializing over an account that already holds state, which would wipe the previous data. It is a safety feature. When your program intends to create an account only once per seed combination, seeing 3000 often means the account was already created by an earlier transaction or by another instruction with the same PDA seeds."
        ],
        "table": {
          "head": [
            "Error",
            "Code",
            "Meaning"
          ],
          "rows": [
            [
              "AccountDiscriminatorAlreadySet",
              "3000",
              "Account already has an Anchor discriminator; init would overwrite it"
            ],
            [
              "AccountDiscriminatorNotFound",
              "3001",
              "Account has no discriminator but one was expected"
            ],
            [
              "AccountDiscriminatorMismatch",
              "3002",
              "Account has a discriminator for a different account type"
            ],
            [
              "AccountNotInitialized",
              "3012",
              "Account is expected to be initialized but is not"
            ],
            [
              "AccountAlreadyInitialized",
              "InstructionError 8",
              "Runtime-level account already initialized"
            ]
          ]
        }
      },
      {
        "h": "Fixing either side",
        "p": [
          "On the client, if the account may already exist, check it before sending: derive the PDA or read the account and skip the initialization instruction if it is initialized. Often the correct program flow is to have separate initialize and update instructions; retrying initialize when the account already exists should return a clear error or be skipped by the UI.",
          "On the program side, if the account should be initialized lazily on first use, use <code>#[account(init_if_needed, ...)]</code>. That constraint skips initialization if the discriminator is already set. It is disabled by default in newer Anchor versions and needs the <code>init-if-needed</code> feature because it can be dangerous: an attacker may be able to pre-initialize a PDA with malicious values. Always validate the existing account's fields when you use it."
        ],
        "code": {
          "lines": [
            "// Program-side: initialize once, then update in a separate instruction",
            "#[derive(Accounts)]",
            "pub struct Initialize<'info> {",
            "    #[account(init, payer = payer, space = 8 + Vault::INIT_SPACE, seeds = [b\"vault\", user.key().as_ref()], bump)]",
            "    pub vault: Account<'info, Vault>,",
            "    #[account(mut)] pub payer: Signer<'info>,",
            "    pub user: SystemAccount<'info>,",
            "    pub system_program: Program<'info, System>,",
            "}",
            "",
            "// Client: check before initializing",
            "const info = await connection.getAccountInfo(vaultPda);",
            "if (!info) await initVault();   // otherwise it is already initialized"
          ]
        }
      },
      {
        "h": "Be careful with init_if_needed",
        "p": [
          "With <code>init_if_needed</code>, a caller who can find the PDA can create the account first with their own values before the legitimate user does. If the instruction then trusts fields such as an authority or a fee recipient from the existing account, that can be an exploit. Validate every field on the existing account and restrict who may initialize it, or keep initialization separate from the action that trusts the account.",
          "If the 3000 error appeared on a retry of a transaction where the client was not sure whether the first send landed, check the account's state. It may mean the earlier transaction succeeded and the account is already correctly initialized. In that case the retry is unnecessary and the user should proceed to the next step."
        ],
        "warn": "AccountDiscriminatorAlreadySet is not corruption. It means the account exists and is initialized. Do not close and recreate accounts to work around it without checking who owns the account and whether its state is valid."
      }
    ],
    "faq": [
      {
        "q": "What does AnchorError 3000 mean?",
        "a": "AccountDiscriminatorAlreadySet: an anchor init instruction found the 8-byte discriminator already set, so the account is already initialized. It refuses to overwrite existing account data."
      },
      {
        "q": "Why did init fail the second time I ran it?",
        "a": "The first transaction already initialized the account. An Anchor account cannot be initialized twice; the second init finds the discriminator set and returns 3000. Check whether the account exists and skip the init."
      },
      {
        "q": "What is init_if_needed in Anchor?",
        "a": "A constraint that initializes the account only if it is not already initialized. It must be enabled with a feature and used with care, because an attacker could pre-initialize a PDA with malicious data if the fields are not validated."
      },
      {
        "q": "How is 3000 different from 3012?",
        "a": "3000 means the account is already initialized while init expected it not to be. 3012 AccountNotInitialized means the program expected an existing initialized account, but the account has no discriminator yet."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-account-discriminator-mismatch-3002.html",
        "t": "AnchorError 3002 discriminator mismatch",
        "d": "Right discriminator type but wrong account type."
      },
      {
        "h": "/errors/account-already-in-use.html",
        "t": "Account already in use",
        "d": "The runtime-level error when an address already exists."
      },
      {
        "h": "/qa/crypto-rpc-solana-anchor-custom-error-6000-idl.html",
        "t": "Anchor error code ranges",
        "d": "How 3000-range account errors fit in Anchor."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-readonly-lamport-change-14",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "What is ReadonlyLamportChange (InstructionError 14) or ExternalAccountLamportSpend (12)?",
    "shortQ": "ReadonlyLamportChange means the instruction changed the lamport balance of an account that was marked read-only in the transaction. ExternalAccountLamportSpend means the program debited lamports from an account it does not own. Both are runtime accounting rules: to move lamports, the account must be writable and the program must own it or use the System Program's transfer instruction.",
    "title": "ReadonlyLamportChange and ExternalAccountLamportSpend | AutoCat",
    "desc": "Solana InstructionError 14 ReadonlyLamportChange and 12 ExternalAccountLamportSpend: why a program cannot debit arbitrary accounts and how to mark accounts writable.",
    "keywords": "readonlylamportchange, externalaccountlamportspend, solana instructionerror 14, solana instructionerror 12, solana lamport change readonly, program debited account not owned, solana account writable",
    "lede": "Solana's runtime enforces strict accounting on lamports. Every instruction's accounts are marked writable or read-only, and only the program that owns an account may debit its lamports. A program that directly changes an account's lamports outside those rules causes the transaction to fail with UnbalancedInstruction, ReadonlyLamportChange or ExternalAccountLamportSpend. The fix is to pass the right writability or to move lamports through the System Program's transfer.",
    "short": [
      {
        "b": "ReadonlyLamportChange (14).",
        "t": "The program changed the lamport balance of an account that the transaction marked read-only."
      },
      {
        "b": "ExternalAccountLamportSpend (12).",
        "t": "The program debited lamports from an account it does not own; only the owner program may debit lamports directly."
      },
      {
        "b": "Mark writable or use System transfer.",
        "t": "Pass the account as writable in the instruction, and use system_program::transfer for lamports from system-owned accounts."
      }
    ],
    "blocks": [
      {
        "h": "What the runtime checks",
        "p": [
          "At the end of an instruction, the runtime compares each account's lamports before and after. If an account marked read-only had its lamports changed, the runtime returns ReadonlyLamportChange (14). If a program changed lamports of an account it does not own, for example a system-owned wallet in a custom program, the runtime returns ExternalAccountLamportSpend (12) or ExternalAccountDataModified (13) for data changes.",
          "Related variants cover similar violations: ReadonlyDataModified (15) for changing read-only account data, ExecutableLamportChange (28) for changing a program account's lamports, and UnbalancedInstruction (10) when lamports appear or vanish without a matching debit. These checks protect users: a program cannot drain or alter accounts the transaction did not authorize as writable."
        ],
        "table": {
          "head": [
            "Error",
            "Code",
            "Violation",
            "Fix"
          ],
          "rows": [
            [
              "ReadonlyLamportChange",
              "14",
              "Lamports of a read-only account changed",
              "Mark account writable or stop changing it"
            ],
            [
              "ExternalAccountLamportSpend",
              "12",
              "Debited an account the program does not own",
              "Use SystemProgram transfer or an account the program owns"
            ],
            [
              "ReadonlyDataModified",
              "15",
              "Data of a read-only account changed",
              "Mark writable; only owner may change data"
            ],
            [
              "ExternalAccountDataModified",
              "13",
              "Changed data of an account owned by another program",
              "Use the owner program or CPI"
            ],
            [
              "UnbalancedInstruction",
              "10",
              "Lamports created or vanished",
              "Ensure debit and credit match"
            ]
          ]
        }
      },
      {
        "h": "How to move lamports correctly",
        "p": [
          "For native SOL transfers between system-owned accounts, invoke the System Program's transfer instruction via CPI from your program, or include a system transfer instruction in the transaction from the client. Directly adjusting lamports in account data is not allowed unless the program owns the account and the source is that account.",
          "If your program owns a vault account and wants to send SOL out, it can debit the vault because it owns it, but the destination must be writable, and the total lamports must balance (no creation or destruction). The destination's writability comes from the instruction's account meta list; in Anchor, mark the account with <code>#[account(mut)]</code> so the client marks it writable."
        ],
        "code": {
          "lines": [
            "// Moving lamports from a system-owned payer: use system_program CPI",
            "pub fn pay(ctx: Context<Pay>, amount: u64) -> Result<()> {",
            "    let cpi = CpiContext::new(",
            "        ctx.accounts.system_program.to_account_info(),",
            "        system_program::Transfer { from: ctx.accounts.payer.to_account_info(), to: ctx.accounts.recipient.to_account_info() },",
            "    );",
            "    system_program::transfer(cpi, amount)?;",
            "    Ok(())",
            "}",
            "",
            "// Anchor account flags",
            "#[account(mut)] pub recipient: SystemAccount<'info>,",
            "// #[account(mut)] makes the client mark recipient writable"
          ]
        }
      },
      {
        "h": "Debugging a lamport change error",
        "p": [
          "The instruction index in the InstructionError tells you which instruction failed, and the logs show which program was executing. Check whether the account at issue was supposed to be writable. In JavaScript, the account meta list passed to the instruction marks each account's writable and signer flags; a program cannot make an account writable at runtime if the transaction did not mark it.",
          "If the program legitimately needs to debit an account it does not own, it must CPI into the owning program, usually the System Program for SOL or a token program for tokens. Attempting direct lamport manipulation is a common mistake when porting logic from another chain or from Ethereum, where balance accounting is handled differently."
        ],
        "note": "The runtime rejects the transaction only after the instruction finishes, and the failed instruction's state changes are rolled back. The fee is still charged."
      }
    ],
    "faq": [
      {
        "q": "What is ReadonlyLamportChange?",
        "a": "Solana InstructionError 14: an instruction changed the lamport balance of an account that was marked read-only in the transaction. The account must be writable for its balance to change."
      },
      {
        "q": "What is ExternalAccountLamportSpend?",
        "a": "Solana InstructionError 12: a program spent lamports from an account it does not own. Only the program that owns an account may debit its lamports, except through the System Program's transfer instruction."
      },
      {
        "q": "How do I make an account writable?",
        "a": "Mark it writable in the instruction's account meta list (isWritable: true). In Anchor, add #[account(mut)] to the account field so the generated client does that for you."
      },
      {
        "q": "Why can't my program send SOL from a user wallet directly?",
        "a": "The wallet is owned by the System Program, not your program. To move SOL from it, invoke the System Program's transfer instruction, with the wallet signing the transaction."
      }
    ],
    "links": [
      {
        "h": "/errors/unbalanced-instruction.html",
        "t": "UnbalancedInstruction",
        "d": "Lamports that appeared or vanished during an instruction."
      },
      {
        "h": "/errors/external-account-data-modified.html",
        "t": "ExternalAccountDataModified",
        "d": "Modifying data of an account owned by another program."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variants list",
        "d": "All runtime error names and meanings in one table."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-invalid-realloc-36-10240-limit",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "What is InvalidRealloc (InstructionError 36) and the 10 KiB realloc limit?",
    "shortQ": "InvalidRealloc (InstructionError 36) means an instruction tried to resize an account's data in an invalid way: growing it by more than the runtime's per-instruction limit of 10,240 bytes, shrinking or growing in a way that violates owner or rent rules, or a size that does not match the new layout. Split large growth across multiple instructions or allocate the account at its final size up front.",
    "title": "Solana InvalidRealloc: The 10 KiB Realloc Limit Explained | AutoCat",
    "desc": "Solana InstructionError 36 InvalidRealloc: the 10,240-byte per-instruction growth limit, rent exemption and owner rules, and how to allocate account data in chunks.",
    "keywords": "solana invalidrealloc, instructionerror 36, solana realloc 10240, max_permitted_data_increase, solana account resize limit, invalidrealloc fix, solana realloc rent exempt",
    "lede": "Solana accounts have a data length set when they are created. A program can resize an account it owns with the runtime's realloc mechanism, but the runtime limits how much an account can grow in a single instruction: 10,240 bytes, or 10 KiB. Attempting a larger increase, reallocating incorrectly, or violating the rent-exemption and ownership rules triggers InvalidRealloc, InstructionError 36.",
    "short": [
      {
        "b": "Growth is capped at 10,240 bytes per instruction.",
        "t": "MAX_PERMITTED_DATA_INCREASE is 10 KiB; an instruction cannot grow an account's data by more than that amount."
      },
      {
        "b": "The account must stay rent exempt.",
        "t": "After realloc the account needs enough lamports for its new size, or the runtime rejects the change."
      },
      {
        "b": "Only the owner program may realloc.",
        "t": "A program cannot resize data of an account owned by another program, and the account must be writable."
      }
    ],
    "blocks": [
      {
        "h": "What triggers InvalidRealloc",
        "p": [
          "The runtime checks the new data length against the old length. Growth above 10,240 bytes in one instruction fails. Shrinking is allowed to zero in some cases, but re-growing from zero in the same instruction has specific rules (the account's data may be zeroed and then regrown within the limit). A program that calls realloc with a length that does not fit its own allocated buffer or layout can also fail.",
          "Rent exemption is checked too. A larger account needs more lamports to remain rent exempt. If the program grows the data without transferring enough lamports to cover the new rent-exempt minimum, the runtime rejects it with an insufficient funds or rent-related error, or the realloc fails. The program must transfer lamports (usually from the payer or from the account's own balance) before or alongside the realloc."
        ],
        "table": {
          "head": [
            "Constraint",
            "Value or rule",
            "What happens if violated"
          ],
          "rows": [
            [
              "Max increase per instruction",
              "10,240 bytes (10 KiB)",
              "InvalidRealloc (36)"
            ],
            [
              "Owner",
              "Program must own the account",
              "InvalidAccountData or ownership error"
            ],
            [
              "Writable",
              "Account must be writable",
              "ReadonlyDataModified or error"
            ],
            [
              "Rent exemption",
              "Lamports >= rent for new size",
              "Realloc fails or rent error"
            ],
            [
              "Shrink",
              "Allowed; can grow back within limit",
              "InvalidRealloc if misused"
            ]
          ]
        }
      },
      {
        "h": "Growing an account correctly",
        "p": [
          "For an account that may need to grow, the simplest approach is to allocate the maximum size up front when creating it (for example with Anchor's <code>space</code> parameter) so no realloc is needed. If the size depends on user data, grow in steps across multiple instructions, each adding at most 10,240 bytes and transferring the additional rent-exempt lamports.",
          "In Anchor, the <code>realloc</code> constraint on an account handles resizing and can update the payer. If your account grows beyond the limit, split the operation into multiple instructions or use a dedicated resize instruction. Always check the account's owner and signer before resizing; user-triggered resize operations can be abused if the cost is paid by the program without limits."
        ],
        "code": {
          "lines": [
            "// Rust: grow account data within the per-instruction limit",
            "const MAX: usize = 10_240;",
            "let new_len = (old_len + chunk).min(target_len);",
            "require!(new_len - old_len <= MAX, MyError::TooBig);",
            "",
            "let rent = Rent::get()?;",
            "let new_min = rent.minimum_balance(new_len);",
            "let need = new_min.saturating_sub(account.lamports());",
            "if need > 0 { /* transfer lamports from payer */ }",
            "account.realloc(new_len, false)?;",
            "",
            "// Anchor constraint form:",
            "// #[account(mut, realloc = new_space, realloc::payer = payer, realloc::zero = false)]"
          ]
        }
      },
      {
        "h": "Why the limit exists",
        "p": [
          "Growing an account by a large amount in one instruction would force validators to allocate and copy much more memory in a single step, making resource usage unpredictable. The 10 KiB per-instruction limit keeps the worst case bounded. It also encourages programs to plan account sizes and use explicit resize paths with rent payments.",
          "If you see InvalidRealloc on an Anchor program, check the new <code>space</code> against the old size. An Anchor account struct change can increase the required space; if the account was created with the old size and an instruction tries to grow it by more than 10 KiB in one go, it fails. Either create new accounts at the larger size or add a resize instruction that grows in chunks."
        ],
        "note": "MAX_PERMITTED_DATA_INCREASE is 10,240 bytes. An account can grow more than that over multiple instructions, but never in a single instruction, and each step must satisfy the rent-exemption requirement."
      }
    ],
    "faq": [
      {
        "q": "What is Solana InstructionError 36 InvalidRealloc?",
        "a": "An instruction attempted to resize an account's data in a way the runtime does not allow: growing by more than 10,240 bytes in one instruction, violating ownership or writability, or failing the rent-exemption check."
      },
      {
        "q": "What is the maximum an account can grow in one instruction?",
        "a": "10,240 bytes, the runtime constant MAX_PERMITTED_DATA_INCREASE. Larger growth must be split across multiple instructions."
      },
      {
        "q": "Does realloc require more lamports?",
        "a": "Yes. A larger account needs a higher rent-exempt minimum balance. If the account does not have enough lamports for the new size, the program must transfer the difference before or during the resize."
      },
      {
        "q": "Can a program realloc an account it does not own?",
        "a": "No. Only the program that owns the account can change its data size, and the account must be writable in the instruction."
      }
    ],
    "links": [
      {
        "h": "/errors/anchor-error-account-space-2019.html",
        "t": "AnchorError 2019 ConstraintSpace",
        "d": "Account space declared versus allocated size mismatch."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variants list",
        "d": "Where InvalidRealloc sits among runtime errors."
      },
      {
        "h": "/errors/anchor-account-did-not-deserialize-3003.html",
        "t": "AnchorError 3003 did not deserialize",
        "d": "When the account data no longer fits its struct."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-max-seed-length-exceeded-34",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "Why does a PDA derivation fail with MaxSeedLengthExceeded (34)?",
    "shortQ": "Each seed passed to Pubkey::create_program_address or findProgramAddress must be at most 32 bytes long. A seed longer than 32 bytes, such as an unbounded user string or a serialized struct, triggers InstructionError 34 MaxSeedLengthExceeded. Hash the long value (for example with SHA-256 or Keccak) into a 32-byte seed, or store the value in an account and use its key as the seed.",
    "title": "Solana MaxSeedLengthExceeded: PDA Seeds Over 32 Bytes | AutoCat",
    "desc": "InstructionError 34 MaxSeedLengthExceeded: each Solana PDA seed is limited to 32 bytes. How to fix long seeds with hashing or by using an account key as the seed.",
    "keywords": "maxseedlengthexceeded, solana pda seed too long, seed must be 32 bytes, create_program_address seed length, solana instructionerror 34, pda findProgramAddress seed limit, hash seed pda solana",
    "lede": "Program-derived addresses on Solana are derived from a program id and a list of seeds. Each individual seed has a hard limit of 32 bytes. The runtime also adds a bump seed derived from the program id. If any seed is longer than 32 bytes, the derivation fails with MaxSeedLengthExceeded, InstructionError 34. This is easy to hit when using a user name, a URL or an arbitrary-length string as a seed.",
    "short": [
      {
        "b": "Each seed is capped at 32 bytes.",
        "t": "The runtime checks each seed's length individually; a seed of 33 bytes or more fails with MaxSeedLengthExceeded (34)."
      },
      {
        "b": "Long strings are the usual cause.",
        "t": "Using a username, title or serialized data directly as a seed can exceed 32 bytes; dynamics strings are not valid seeds."
      },
      {
        "b": "Hash it or use an account key.",
        "t": "Replace the long seed with a 32-byte hash (e.g. SHA-256) or create the account first and use its public key as the seed."
      }
    ],
    "blocks": [
      {
        "h": "The seed rules",
        "p": [
          "A PDA is derived with <code>find_program_address(seeds, program_id)</code>. Each seed in the list must be 32 bytes or fewer, and the total number of seeds is limited by the transaction's account meta size rather than a separate tiny count. The runtime takes the provided seeds, tries bump values from 255 downwards, and returns the first derived address that is off the ed25519 curve. The bump is the last seed in the derivation.",
          "There is another seed error, InvalidSeeds (35), which covers cases such as passing a bump that does not produce a valid PDA or more general seed rule violations. MaxSeedLengthExceeded (34) specifically means at least one seed was longer than 32 bytes. In Rust, the error is <code>PubkeyError::MaxSeedLengthExceeded</code>, converted to ProgramError / InstructionError."
        ],
        "table": {
          "head": [
            "Seed",
            "Length",
            "Valid?"
          ],
          "rows": [
            [
              "User ID u64 little-endian",
              "8 bytes",
              "Yes"
            ],
            [
              "A pubkey",
              "32 bytes",
              "Yes, exactly the limit"
            ],
            [
              "A 20-character ASCII name",
              "20 bytes",
              "Yes"
            ],
            [
              "A 40-character URL or title",
              "40 bytes",
              "No, over 32"
            ],
            [
              "A UTF-8 emoji repeated",
              "Many bytes",
              "No, count bytes not characters"
            ],
            [
              "SHA-256 of a long value",
              "32 bytes",
              "Yes"
            ]
          ]
        }
      },
      {
        "h": "Fixing long seeds",
        "p": [
          "If the seed is a variable-length string, hash it into 32 bytes before using it as a seed. Both the program and the client must use the same hashing method and seed order. A common pattern is <code>seed = sha256(value)</code> or a truncated hash, with the original string stored inside the account data if the program needs to display it.",
          "Another pattern is to create an account first with an arbitrary public key and use that account's key or a numeric counter as the seed for the PDA. This avoids hashing and keeps the derivation simple. If you need uniqueness per user, the user's pubkey (32 bytes) is already a valid seed."
        ],
        "code": {
          "lines": [
            "// Program: hash a long string into a 32-byte seed",
            "use solana_program::hash::hash;",
            "let long_value = b\"https://example.com/some/very/long/identifier\";",
            "let seed: [u8; 32] = hash(long_value).to_bytes();",
            "let (pda, bump) = Pubkey::find_program_address(&[b\"item\", &seed], ctx.program_id);",
            "",
            "// Client: derive the same way",
            "const seed = crypto.createHash('sha256').update(longValue).digest();",
            "const [pda, bump] = PublicKey.findProgramAddressSync(",
            "  [Buffer.from('item'), seed], programId",
            ");"
          ]
        }
      },
      {
        "h": "Bytes versus characters",
        "p": [
          "The 32-byte limit counts bytes, not characters. A 16-character Korean string is 48 bytes in UTF-8 and fails, while a 16-character English string is 16 bytes and passes. If your seed comes from user input in any language, validate the byte length or hash it rather than relying on character count.",
          "The same limit applies to the account's seeds when Anchor's <code>seeds</code> constraint re-derives a PDA. An Anchor program with a String seed longer than 32 bytes fails the same way. Anchor's common practice is to use fixed-size byte arrays, numeric IDs or hashed values for seeds and store long text in the account's data."
        ],
        "note": "Each seed is checked on its own. A 20-byte seed plus an 8-byte seed is fine because neither exceeds 32 bytes; the limit is not on the total length of all seeds combined."
      }
    ],
    "faq": [
      {
        "q": "What is InstructionError 34 MaxSeedLengthExceeded?",
        "a": "A PDA derivation was given a seed longer than 32 bytes. Each individual seed has a maximum length of 32 bytes. Hash the long value into 32 bytes or use a public key or numeric ID as the seed."
      },
      {
        "q": "What is the maximum length of a Solana PDA seed?",
        "a": "32 bytes per seed. The limit applies to each seed individually, not to the sum of the seed lengths."
      },
      {
        "q": "How do I use a long string as a PDA seed?",
        "a": "Hash it with a 32-byte hash such as SHA-256 on both the program and the client side, and use the hash bytes as the seed. Store the original string in the account data if you need to refer to it."
      },
      {
        "q": "What is the difference between MaxSeedLengthExceeded and InvalidSeeds?",
        "a": "MaxSeedLengthExceeded (34) means a seed is over 32 bytes. InvalidSeeds (35) is a broader seed error, for example passing a bump that does not produce a valid PDA or invalid seed construction."
      }
    ],
    "links": [
      {
        "h": "/errors/invalid-seeds.html",
        "t": "InvalidSeeds error",
        "d": "Other seed errors in PDA derivation."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variants list",
        "d": "How MaxSeedLengthExceeded fits among runtime errors."
      },
      {
        "h": "/errors/anchor-constraint-seeds-2006.html",
        "t": "AnchorError 2006 ConstraintSeeds",
        "d": "PDA seeds mismatch in Anchor programs."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-spl-token-error-codes-list",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Token",
    "question": "What do SPL Token 'custom program error' codes like 0x1, 0x4 and 0x11 mean?",
    "shortQ": "The SPL Token program returns TokenError codes as custom program errors: 0x0 NotRentExempt, 0x1 InsufficientFunds, 0x2 InvalidMint, 0x3 MintMismatch, 0x4 OwnerMismatch, 0x5 FixedSupply, 0x6 AlreadyInUse, 0x9 UninitializedState, 0x11 AccountFrozen, 0x12 MintDecimalsMismatch and more through 0x13. Token-2022 keeps the same base codes and adds extension codes from 0x14 onward.",
    "title": "SPL Token Error Codes: 0x0 to 0x13 Decoded | AutoCat",
    "desc": "SPL Token custom program error codes 0x0 to 0x13: insufficient funds, owner mismatch, frozen account, decimals mismatch and the Token-2022 extension codes beyond them.",
    "keywords": "spl token error codes, solana custom program error 0x1, custom program error 0x4, spl token owner mismatch, token error 0x11 frozen, spl token error 0x12, token-2022 error codes",
    "lede": "When the SPL Token program rejects an instruction, the runtime reports an InstructionError whose inner error is <code>{ Custom: n }</code>. The number is the TokenError enum value in the token program. The base token program uses codes from 0 to 19; Token-2022 extends the same enum with extension-related codes from 20 upward. Looking up the code tells you whether the problem is the amount, the account owner, the mint, a frozen account or a Token-2022 extension.",
    "short": [
      {
        "b": "TokenError codes are small integers.",
        "t": "The SPL Token program returns Custom with its TokenError value: 0 is NotRentExempt, 1 InsufficientFunds, 4 OwnerMismatch and so on."
      },
      {
        "b": "0x11 is AccountFrozen.",
        "t": "If a mint freezes a token account, every operation on it fails with code 17 (0x11) until the freeze authority thaws it."
      },
      {
        "b": "Token-2022 adds extension codes.",
        "t": "Codes from 20 onward cover Token-2022 features such as extensions, transfer fees, non-transferable accounts and paused mints."
      }
    ],
    "blocks": [
      {
        "h": "The SPL Token base error codes",
        "p": [
          "The classic SPL Token program's TokenError enum defines the codes below. A transaction log line usually reads 'Program TokenkegQfeZyiNwAJbNbGKPFXCWuBvf9Ss623VQ5DA failed: custom program error: 0x4' and the meta.err shows <code>InstructionError: [index, { Custom: 4 }]</code>. The program id in the log tells you it is the token program rather than another program with its own error 4.",
          "The most common ones in user transactions are 0x1 InsufficientFunds (amount exceeds balance), 0x4 OwnerMismatch (the owner or authority passed does not match the token account), 0x3 MintMismatch (token account holds a different mint than the instruction expects), 0x11 AccountFrozen (the mint froze the account) and 0x0 NotRentExempt."
        ],
        "table": {
          "head": [
            "Hex",
            "Dec",
            "Name",
            "Meaning"
          ],
          "rows": [
            [
              "0x0",
              "0",
              "NotRentExempt",
              "Lamports below the rent-exempt threshold"
            ],
            [
              "0x1",
              "1",
              "InsufficientFunds",
              "Amount exceeds the token account balance"
            ],
            [
              "0x2",
              "2",
              "InvalidMint",
              "Mint account is invalid"
            ],
            [
              "0x3",
              "3",
              "MintMismatch",
              "Token account is for a different mint"
            ],
            [
              "0x4",
              "4",
              "OwnerMismatch",
              "Owner or authority does not match the token account"
            ],
            [
              "0x5",
              "5",
              "FixedSupply",
              "Mint supply is fixed; cannot mint more"
            ],
            [
              "0x6",
              "6",
              "AlreadyInUse",
              "Account is already initialized"
            ],
            [
              "0x7",
              "7",
              "InvalidNumberOfProvidedSigners",
              "Multisig signer count mismatch"
            ],
            [
              "0x8",
              "8",
              "InvalidNumberOfRequiredSigners",
              "Multisig required signers mismatch"
            ],
            [
              "0x9",
              "9",
              "UninitializedState",
              "Account or state is not initialized"
            ],
            [
              "0xA",
              "10",
              "NativeNotSupported",
              "Instruction does not support native SOL tokens"
            ],
            [
              "0xB",
              "11",
              "NonNativeHasBalance",
              "Non-native account can only be closed if balance is zero"
            ],
            [
              "0xC",
              "12",
              "InvalidInstruction",
              "Instruction is not valid for this state"
            ],
            [
              "0xD",
              "13",
              "InvalidState",
              "State is invalid for the operation"
            ],
            [
              "0xE",
              "14",
              "Overflow",
              "Arithmetic overflow"
            ],
            [
              "0xF",
              "15",
              "AuthorityTypeNotSupported",
              "Authority type not supported for this account"
            ],
            [
              "0x10",
              "16",
              "MintCannotFreeze",
              "Mint has no freeze authority"
            ],
            [
              "0x11",
              "17",
              "AccountFrozen",
              "Token account is frozen"
            ],
            [
              "0x12",
              "18",
              "MintDecimalsMismatch",
              "Provided decimals differ from the mint's decimals"
            ],
            [
              "0x13",
              "19",
              "NonNativeNotSupported",
              "Instruction does not support non-native tokens"
            ]
          ]
        }
      },
      {
        "h": "Token-2022 extension errors",
        "p": [
          "Token-2022 uses the same enum with more variants. Codes 20 to 22 cover extension type mismatch, base mismatch and an extension already initialized. Codes 23 to 28 cover confidential transfers and mint supply. Codes 30 to 38 cover transfer fees, mint required for transfers, fee mismatches, immutable owner, withheld fees, a missing memo, and non-transferable accounts. Later codes cover pending balances, CPI guard and more.",
          "A few Token-2022 codes that appear in normal transfers are worth knowing: 0x14 (20) ExtensionTypeMismatch, 0x1D (29) NoAuthorityExists, 0x1E (30) TransferFeeExceedsMaximum, 0x24 (36) NoMemo, 0x25 (37) NonTransferable, 0x43 (67) MintPaused and 0x44 (68) PendingBalanceNonZero."
        ],
        "code": {
          "lines": [
            "// Decode a token custom error in a transaction",
            "const tokenError = {",
            "  0: 'NotRentExempt', 1: 'InsufficientFunds', 2: 'InvalidMint', 3: 'MintMismatch',",
            "  4: 'OwnerMismatch', 5: 'FixedSupply', 6: 'AlreadyInUse', 9: 'UninitializedState',",
            "  17: 'AccountFrozen', 18: 'MintDecimalsMismatch', 20: 'ExtensionTypeMismatch',",
            "  30: 'TransferFeeExceedsMaximum', 36: 'NoMemo', 37: 'NonTransferable', 67: 'MintPaused'",
            "};",
            "const err = { InstructionError: [ 0, { Custom: 0x11 } ] };",
            "console.log(tokenError[0x11]);   // AccountFrozen"
          ]
        }
      },
      {
        "h": "Diagnosing the common ones",
        "p": [
          "0x1 InsufficientFunds: the token account balance is less than the amount in the instruction. Decimal conversion mistakes are common, such as sending 1 token when the mint has 9 decimals and the instruction amount is raw units. 0x4 OwnerMismatch: the authority passed did not sign or does not equal the token account's owner; for a delegate, check the delegated amount and the delegate key.",
          "0x3 MintMismatch: the token account belongs to another mint. 0x11 AccountFrozen: the mint's freeze authority froze the account; only the freeze authority can thaw it. 0x12 MintDecimalsMismatch: a UI amount's decimals did not match the mint; use the mint's decimals from getAccountInfo or getTokenSupply. For Token-2022, check extensions and whether the token has a transfer hook or paused state."
        ],
        "note": "Always confirm which program returned the custom code from the logs. A Custom: 4 from the Tokenkeg... program is OwnerMismatch; the same 4 from another program means something else entirely."
      }
    ],
    "faq": [
      {
        "q": "What is SPL Token custom program error 0x1?",
        "a": "InsufficientFunds from the SPL Token program: the requested amount is greater than the token account's balance. Check the raw amount and the mint's decimals."
      },
      {
        "q": "What does custom program error 0x4 mean on Solana?",
        "a": "From the SPL Token program, 0x4 is OwnerMismatch: the owner or authority account passed does not match the token account's owner. Sign with the token account owner or the correct delegate."
      },
      {
        "q": "What is token error 0x11?",
        "a": "AccountFrozen: the mint's freeze authority has frozen this token account. All operations on it fail until the freeze authority thaws it."
      },
      {
        "q": "Are Token-2022 error codes the same as SPL Token?",
        "a": "Token-2022 keeps the same base codes 0 to 19 as SPL Token and adds extension codes from 20 onward, such as ExtensionTypeMismatch (20), NoMemo (36), NonTransferable (37) and MintPaused (67)."
      }
    ],
    "links": [
      {
        "h": "/errors/custom-program-error-0x1.html",
        "t": "Custom program error 0x1",
        "d": "Insufficient funds from the token program."
      },
      {
        "h": "/errors/account-frozen-error.html",
        "t": "Account is frozen",
        "d": "Freeze authority and how to handle a frozen account."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variants list",
        "d": "Runtime errors versus a program's Custom code."
      }
    ]
  },
  {
    "slug": "crypto-rpc-solana-sendtransactionerror-logs-decode",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Solana · Errors",
    "question": "How do I get a readable error from a Solana SendTransactionError?",
    "shortQ": "A SendTransactionError from @solana/web3.js wraps a failed preflight or send. Its message often contains the simulation logs, and its logs property may hold them if the RPC returned them. For a transaction that landed and failed, fetch getTransaction with maxSupportedTransactionVersion and read meta.err and meta.logs. Decode the InstructionError index and custom code against the program that failed.",
    "title": "Solana SendTransactionError: How to Read Its Logs | AutoCat",
    "desc": "How to decode a Solana SendTransactionError: read its logs, simulate the transaction, fetch meta.err from getTransaction and map InstructionError and custom codes.",
    "keywords": "SendTransactionError solana logs, solana sendTransaction error decode, SendTransactionError getLogs, solana transaction simulation failed, meta.err logs decode, web3.js SendTransactionError message",
    "lede": "When a Solana transaction fails during preflight or on chain, @solana/web3.js throws a SendTransactionError. Its message is often a long string that begins with 'Transaction simulation failed' or 'failed to send transaction' and includes the program logs. That message is dense but readable if you know its structure: program invoke lines, program log lines, the failing program and the custom or runtime error. For transactions that were already sent, the same data is in the transaction's meta.",
    "short": [
      {
        "b": "Read the logs in the error message.",
        "t": "SendTransactionError messages include the simulation logs, the failing program and the error code; its logs property may also have the array."
      },
      {
        "b": "Resimulate for a clean trace.",
        "t": "Call simulateTransaction on the same transaction with sigVerify false to get err, logs and innerInstructions directly."
      },
      {
        "b": "For mined failures use getTransaction.",
        "t": "Fetch getTransaction with maxSupportedTransactionVersion and read meta.err and meta.logs for the on-chain result."
      }
    ],
    "blocks": [
      {
        "h": "Where the information lives",
        "p": [
          "A preflight failure happens before the transaction is sent: the RPC simulates the transaction and returns an error if the simulation fails. web3.js wraps this in SendTransactionError and includes the logs in the message; depending on the version it may also expose them as <code>error.logs</code>. The logs contain the invoke stack, program log lines and the final failure line with the error number or custom program error.",
          "A transaction that passes preflight is sent and may still fail on chain. Its signature then appears in a block with a receipt-like result accessible through <code>getTransaction</code>, where <code>meta.err</code> has the InstructionError and <code>meta.logs</code> has the logs. The sendTransaction call itself returns a signature; the failure is discovered when you confirm and check the status or fetch the transaction."
        ],
        "table": {
          "head": [
            "Failure point",
            "Error",
            "Where to read"
          ],
          "rows": [
            [
              "Preflight simulation",
              "SendTransactionError (-32002)",
              "Error message/logs, or simulateTransaction"
            ],
            [
              "Signature verification",
              "SendTransactionError or RPC error",
              "Check signers and the message"
            ],
            [
              "On-chain program error",
              "getSignatureStatuses err, getTransaction meta.err",
              "meta.err + meta.logs"
            ],
            [
              "Expired blockhash",
              "TransactionExpiredBlockheightExceededError",
              "Rebuild with a new blockhash"
            ],
            [
              "Compute budget exceeded",
              "InstructionError ComputationalBudgetExceeded",
              "Increase compute unit limit"
            ]
          ]
        }
      },
      {
        "h": "Decoding the logs",
        "p": [
          "Logs follow a nested format: 'Program &lt;id&gt; invoke [1]', 'Program log: ...', 'Program &lt;id&gt; consumed &lt;n&gt; of &lt;m&gt; compute units', 'Program &lt;id&gt; success'. A failure ends with 'Program &lt;id&gt; failed: custom program error: 0x...' or an error name. The depth in brackets increases with cross-program invocations, so the last program invoked is usually the one that failed.",
          "Decode the custom code with the failing program's error definitions. For an Anchor program, 6000+ codes map to the IDL. For SPL Token, 0x1 is InsufficientFunds, 0x4 OwnerMismatch and 0x11 AccountFrozen. The InstructionError index in the structured error tells you which outer instruction failed; combine that with the logs to identify the program id of that instruction."
        ],
        "code": {
          "lines": [
            "// 1) Preflight: simulate to get structured logs and err",
            "const sim = await connection.simulateTransaction(tx, { sigVerify: false, replaceRecentBlockhash: true });",
            "if (sim.value.err) {",
            "  console.log(JSON.stringify(sim.value.err));",
            "  console.log(sim.value.logs.join('\\n'));",
            "}",
            "",
            "// 2) On-chain failure: fetch the mined transaction",
            "const txInfo = await connection.getTransaction(signature, {",
            "  maxSupportedTransactionVersion: 1",
            "});",
            "console.log(txInfo.meta.err);",
            "console.log(txInfo.meta.logs.join('\\n'));",
            "",
            "// 3) From the thrown error object",
            "try { await connection.sendRawTransaction(raw); }",
            "catch (e) {",
            "  console.log(e.message);        // includes logs in most versions",
            "  console.log(e.logs);           // array if present",
            "}"
          ]
        }
      },
      {
        "h": "Common causes seen in SendTransactionError",
        "p": [
          "Insufficient funds for rent or fee: the fee payer does not have enough SOL for the transaction fee or a new account's rent. Account not found or not initialized: a token account or PDA that the instruction expects has not been created. Slippage or custom program error: a swap exceeded its slippage limit or a pool returned its own code. Compute budget exceeded: the compute unit limit is too low for the instructions.",
          "Fix the cause named by the logs rather than retrying blindly. If the failure is a missing associated token account, create it first. If it is slippage, adjust the slippage tolerance or split the trade. If it is compute, simulate to see unitsConsumed and set a compute limit with a margin. After fixing, resimulate before sending again."
        ],
        "note": "A SendTransactionError during preflight means the transaction was not sent and no fee was charged. A failure discovered in getTransaction or getSignatureStatuses means the transaction was mined and failed, and the fee was charged."
      }
    ],
    "faq": [
      {
        "q": "How do I see the logs from a Solana SendTransactionError?",
        "a": "The error message usually includes the simulation logs, and newer web3.js versions expose them in the error's logs property. You can also resimulate the transaction with simulateTransaction and read value.logs and value.err directly."
      },
      {
        "q": "Where is the error for a transaction that was already mined?",
        "a": "Fetch getTransaction with maxSupportedTransactionVersion and read meta.err and meta.logs. getSignatureStatuses also returns the err field if the transaction failed on chain."
      },
      {
        "q": "What does 'Transaction simulation failed' mean?",
        "a": "The RPC preflight simulated the transaction and it failed before being sent. The logs show which program failed and the error. No fee is charged for a preflight failure; fix the instruction and resend."
      },
      {
        "q": "Why does my SendTransactionError message look truncated?",
        "a": "The message wraps the RPC error and may be shortened by the RPC provider. Use simulateTransaction or getTransaction to retrieve the full logs and the structured error, which includes the InstructionError and custom codes."
      }
    ],
    "links": [
      {
        "h": "/errors/send-transaction-error.html",
        "t": "SendTransactionError explained",
        "d": "What the SendTransactionError in web3.js contains and where the logs live."
      },
      {
        "h": "/qa/crypto-rpc-solana-simulation-inner-instructions-err.html",
        "t": "Reading simulation results",
        "d": "How to use simulateTransaction logs, err and inner instructions."
      },
      {
        "h": "/qa/crypto-rpc-solana-instruction-error-variants-list.html",
        "t": "InstructionError variants list",
        "d": "Decode the runtime error names in the logs."
      }
    ]
  }
];
