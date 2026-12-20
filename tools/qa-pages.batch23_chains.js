#!/usr/bin/env node
/* =====================================================================
   Batch 23 (2026-12-21): one hundred crypto Q&A answers — Bitcoin,
   Ethereum, L2 rollups, cross-chain bridges, staking and other chains.
   Wired into qa-pages.data.js (600 -> 700); schema identical to
   qa-pages.batch21_crypto.js.
   Slugs: crypto-btc-*, crypto-eth-*, crypto-l2-*, crypto-bridge-*,
          crypto-staking-*, crypto-chain-*
   ===================================================================== */
"use strict";

module.exports = [
  {
    "slug": "crypto-btc-cpfp-child-pays-for-parent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "My Bitcoin transaction is stuck and it does not signal RBF — how does CPFP work?",
    "shortQ": "CPFP pays for the stuck transaction by spending one of its unconfirmed outputs in a new child transaction with a high fee, so a miner that takes the child must also include the parent and earns the combined fee over the combined size of both transactions",
    "title": "Bitcoin CPFP: How a Child Transaction Unsticks a Parent | AutoCat",
    "desc": "Child-pays-for-parent spends an output of a stuck Bitcoin transaction in a new high-fee child. A miner that takes the child must include the parent, so the package confirms together.",
    "keywords": "bitcoin cpfp, child pays for parent, stuck bitcoin transaction no rbf, cpfp fee calculation, bitcoin accelerate transaction, ancestor feerate, unconfirmed parent spend",
    "lede": "When a Bitcoin transaction sits in the mempool and the sender never opted into replace-by-fee, you cannot replace it directly. CPFP is the way out: you spend an output that the stuck transaction itself created in a new child transaction, and you overpay the child so the miner's revenue for the parent and the child together beats mining neither. The miner includes the parent only because the child is worth it, and the pair confirms in the same block.",
    "short": [
      {
        "b": "CPFP spends the unconfirmed output.",
        "t": "The child transaction uses an output of the stuck parent as its input, so it can only be mined after the parent."
      },
      {
        "b": "You pay for both transactions in the child.",
        "t": "The child's fee must cover the parent's fee gap plus its own size, so the package fee rate beats the current mempool rate."
      },
      {
        "b": "Your wallet or a mining accelerator builds it.",
        "t": "Sparrow, Electrum and some explorers have a bump-fee or accelerate action; otherwise you create the child manually with coin control."
      }
    ],
    "blocks": [
      {
        "h": "What CPFP does and when it is the only option",
        "p": [
          "Replace-by-fee needs the parent transaction to signal that it can be replaced, which a wallet does by setting a sequence number below <code>0xfffffffe</code>. Many wallets and most exchange-sent transactions do not signal it, and a transaction that has already left the sender's wallet cannot be changed anyway. CPFP does not touch the parent: it creates a new transaction that spends one of the parent's outputs, carrying a fee large enough to drag both into a block.",
          "Miners order transactions by fee rate, and a package of parent plus child is judged by its ancestor fee rate. If the parent pays 2 sat/vB and the child pays 200 sat/vB, the pair is attractive as long as the combined fee divided by the combined virtual size is above the rate for the next block. The parent is never replaced and its txid does not change — the child simply pays for the pair."
        ],
        "table": {
          "head": [
            "Situation",
            "Can RBF fix it",
            "Can CPFP fix it"
          ],
          "rows": [
            [
              "Your own transaction signals RBF (sequence 0xfffffffd)",
              "Yes, replace it with a higher fee",
              "Yes, if you still own an output"
            ],
            [
              "Exchange or payment processor sent it, no RBF signal",
              "No, you cannot replace it",
              "Yes, if the recipient controls an output and agrees"
            ],
            [
              "The output you would spend is unconfirmed change",
              "No",
              "Sometimes, if the wallet allows spending unconfirmed change"
            ],
            [
              "Transaction already confirmed",
              "No need",
              "No need"
            ],
            [
              "Child fee too low for the pair rate",
              "No",
              "Still stuck; raise the child fee before broadcasting"
            ]
          ]
        }
      },
      {
        "h": "Calculating the child fee so the package confirms",
        "p": [
          "The number to beat is the fee rate target multiplied by the combined virtual size. A typical parent with one input and two outputs is about 140 vbytes; a child spending one parent output and paying to one address is about 110 to 140 vbytes depending on address type. If the target is 20 sat/vB and the parent already paid 2 sat/vB, the package needs roughly 20 x 250 = 5,000 sat total, so the child has to pay about 5,000 minus the parent's fee.",
          "Set the child fee rate above the target rather than exactly at it, because the mempool moves while you sign. Also check that the output you are spending really belongs to the stuck transaction and is large enough to cover the child fee plus the change dust limit."
        ],
        "code": {
          "lines": [
            "# CPFP fee arithmetic (sat/vB = satoshis per virtual byte)",
            "parent_vsize = 140          # vbytes, one input two outputs",
            "child_vsize  = 110          # vbytes, one input one output",
            "parent_fee   = 280          # 2 sat/vB x 140 vB",
            "target_rate  = 20           # sat/vB for the next block",
            "",
            "package_vsize = parent_vsize + child_vsize       # 250 vB",
            "package_fee_needed = target_rate * package_vsize # 5,000 sat",
            "child_fee_needed = package_fee_needed - parent_fee  # 4,720 sat",
            "child_rate = child_fee_needed / child_vsize       # ~43 sat/vB",
            "",
            "# sanity: the child fee cannot exceed the value of the output",
            "# it spends minus the dust limit of the change output (546 sat for P2PKH)"
          ]
        }
      },
      {
        "h": "Mistakes that make a CPFP attempt fail",
        "p": [
          "The most common failure is building the child from change that the wallet will not let you spend while unconfirmed. In Sparrow or Electrum, enable spending unconfirmed outputs and use coin control to pick the parent's output explicitly. If the parent paid to someone else, only that recipient can build the child, which is why exchanges do not accelerate customer withdrawals for you.",
          "A second trap is the ancestor limit: a parent with a long chain of unconfirmed ancestors can hit Bitcoin Core's default ancestor limit of 25 transactions, and no child will pull the package in until the chain clears. Check the transaction on a mempool explorer — if it shows a large ancestor count, wait for the backlog rather than paying more."
        ],
        "ul": [
          "<b>Identify the right output.</b> Spend an output created by the stuck parent, not an unrelated UTXO.",
          "<b>Turn on unconfirmed-input spending.</b> Wallets hide unconfirmed outputs by default.",
          "<b>Pay enough for the pair.</b> The package rate is what the miner sees, not the child's rate alone.",
          "<b>Do not double-spend the parent.</b> A second spend of the same UTXO competes with the child."
        ],
        "warn": "Never pay a third-party accelerator that asks for the private key or seed phrase. A legitimate accelerator only needs the txid and builds a child transaction that you sign yourself."
      }
    ],
    "faq": [
      {
        "q": "Does CPFP change the original transaction ID?",
        "a": "No. The parent transaction stays exactly as broadcast and keeps its txid. CPFP adds a new child transaction that spends one of the parent's outputs, and both are mined as a package."
      },
      {
        "q": "Can I use CPFP if the stuck transaction came from an exchange?",
        "a": "Only the owner of an output created by that transaction can spend it in a child. If the exchange sent the funds to you, you can CPFP your own output; if you are the sender and the exchange controls the change, you cannot."
      },
      {
        "q": "How much fee does CPFP cost?",
        "a": "The child must pay enough to bring the combined fee of parent and child up to the target rate for their combined size. In practice that means paying the parent's shortfall plus the child's own fee, so a deeply underpriced parent can make the child expensive."
      },
      {
        "q": "What if my wallet does not signal RBF? Can I still replace the transaction?",
        "a": "No. Without the replace-by-fee signal, nodes will not accept a conflicting replacement through the standard RBF rules. CPFP works regardless of the parent's sequence number as long as you control one of its outputs."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Bitcoin RBF for a stuck transaction",
        "d": "How replace-by-fee works when the transaction does signal it."
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck unconfirmed",
        "d": "Fee rate, mempool backlog and the confirmation targets to expect."
      },
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Bitcoin insufficient funds with a balance",
        "d": "Why unconfirmed outputs are locked in the wallet until they confirm."
      }
    ]
  },
  {
    "slug": "crypto-btc-batch-transaction-multiple-outputs",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "How does a Bitcoin batching transaction pay many recipients, and how much does it save?",
    "shortQ": "A batch is one Bitcoin transaction with many recipient outputs: the input and header cost is paid once instead of once per payment, so each extra native SegWit output adds about 31 vbytes instead of a full 110-140 vbyte transaction",
    "title": "Bitcoin Batching: Many Outputs in One Transaction | AutoCat",
    "desc": "A batching transaction pays many Bitcoin recipients in one transaction. It shares the input and header cost across every output, so each extra output costs about 31 vbytes on native SegWit.",
    "keywords": "bitcoin batching transaction, batch bitcoin withdrawals, bitcoin transaction multiple outputs, bitcoin vsize per output, bitcoin fee savings batching, p2wpkh output 31 bytes, bitcoin utxo output size",
    "lede": "Sending ten Bitcoin payments as ten separate transactions pays the input cost, the header and the change output ten times. Sending them as one transaction with ten recipient outputs pays those fixed costs once. Exchanges batch customer withdrawals for exactly this reason, and any wallet with multi-send or a script can do the same.",
    "short": [
      {
        "b": "The fixed cost is paid once.",
        "t": "Input and transaction header cost the same whether the transaction has one output or a hundred."
      },
      {
        "b": "Each extra output is about 31 vbytes.",
        "t": "A native SegWit P2WPKH output is 31 vbytes, a P2TR output 43, so a ten-recipient batch is far smaller than ten sends."
      },
      {
        "b": "Batching trades savings for shared fate.",
        "t": "If the one batch is underpriced or rejected, every payment in it waits together; and all recipients can see each other on chain."
      }
    ],
    "blocks": [
      {
        "h": "Why one transaction with many outputs is cheaper",
        "p": [
          "Bitcoin fees are charged per virtual byte, not per recipient. Every transaction pays a header of about 10.5 vbytes and at least one input of about 68 vbytes for a native SegWit key-path spend. An output is only 31 vbytes. Ten separate one-input, two-output transactions come to roughly 1,390 vbytes; one transaction with one input, ten recipient outputs and one change output comes to about 420 vbytes.",
          "The saving is smaller when the sender has to consolidate coins first or when the recipients use different address types. A P2TR output is 43 vbytes and a legacy P2PKH output is 34 vbytes, so a batch to mixed address types should be sized with the largest output type in mind."
        ],
        "table": {
          "head": [
            "Part of a transaction",
            "vbytes",
            "Paid per"
          ],
          "rows": [
            [
              "Header, version to locktime",
              "about 10.5",
              "Transaction"
            ],
            [
              "P2WPKH input (one signature)",
              "about 68",
              "Input"
            ],
            [
              "Taproot key-path input",
              "about 57.5",
              "Input"
            ],
            [
              "P2WPKH output (bc1q)",
              "31",
              "Recipient"
            ],
            [
              "P2TR output (bc1p)",
              "43",
              "Recipient"
            ],
            [
              "P2PKH output (legacy 1...)",
              "34",
              "Recipient"
            ],
            [
              "Ten sends separately vs one batch",
              "about 1,390 vs 420 vB",
              "About 70 percent saved"
            ]
          ]
        }
      },
      {
        "h": "How to estimate the size of a batch before sending",
        "p": [
          "Count the inputs you will spend and the outputs you will create, then multiply by the standard per-item sizes and add the header. Multiply the total by your fee rate to get the fee. A wallet's fee estimate for a batch is usually accurate because all inputs are already in the wallet and the outputs are fixed by your list.",
          "If the batch is a payout run, keep a change output unless the inputs match the payout total exactly. The change output is one more 31-vbyte output, and it is what returns the leftover sats to you."
        ],
        "code": {
          "lines": [
            "# batch size estimate for native SegWit (P2WPKH) inputs and outputs",
            "header_vb   = 10.5",
            "input_vb    = 68",
            "output_vb   = 31",
            "",
            "inputs  = 3      # UTXOs being spent",
            "outputs = 10     # recipients",
            "change  = 1      # change back to sender",
            "",
            "vsize = header_vb + inputs * input_vb + (outputs + change) * output_vb",
            "print(vsize)     # 10.5 + 204 + 341 = ~555.5 vbytes",
            "",
            "fee_rate = 15    # sat/vB",
            "print(vsize * fee_rate)  # ~8,333 sat",
            "",
            "# compare: 3 inputs spent across 10 separate one-output sends",
            "# 10 x (10.5 + 68 + 2 x 31) = 10 x 140.5 = 1,405 vbytes"
          ]
        }
      },
      {
        "h": "When batching is a bad idea",
        "p": [
          "Batching links every recipient together on chain: they can see the other payouts, the amounts and the fact that one entity paid all of them. For private transfers or anything where the recipient list is sensitive, separate transactions or a coinjoin are better.",
          "A batch also shares fate. If the chosen fee rate goes stale during a mempool spike, the whole batch waits; if one output is wrong, you may not be able to drop it without replacing the transaction before it confirms. Many wallets do not support RBF on multi-output sends, so double-check every address before broadcast."
        ],
        "ul": [
          "<b>Use it for payout runs.</b> Exchanges and payrolls batch withdrawals; a single user can batch a few withdrawals in one go.",
          "<b>Count the change output.</b> Leave room for the output that returns leftover sats.",
          "<b>Check address types.</b> Taproot and legacy outputs are larger than 31 vbytes.",
          "<b>Watch the fee rate.</b> A batch that is stuck wastes the saving for every recipient at once."
        ],
        "warn": "One wrong address in a batch cannot be edited after broadcast. Verify every output in the wallet's review screen before the transaction leaves the device."
      }
    ],
    "faq": [
      {
        "q": "Are all Bitcoin transactions with multiple outputs called batching?",
        "a": "Not necessarily. A normal payment has a recipient output and a change output. Batching specifically means the transaction has many recipient outputs that would otherwise have been sent as separate transactions."
      },
      {
        "q": "Does batching save fees when the recipients use Tron or Ethereum?",
        "a": "No. This is a Bitcoin fee model question: Bitcoin charges by virtual bytes, so one transaction with many outputs is cheaper. On account-based chains the calculation follows gas and calldata instead."
      },
      {
        "q": "How many outputs can one Bitcoin transaction have?",
        "a": "There is no small protocol limit. The transaction has to fit under the block weight limit, 4 million weight units, which is 1 million vbytes. A batch of hundreds of outputs fits comfortably; only the standard transaction size and relay rules of nodes constrain the extremes."
      },
      {
        "q": "Will a batching transaction confirm faster?",
        "a": "Its fee rate is set the same way as any other transaction. It confirms in the block that matches its sat/vB, but each recipient's payment needs only one confirmation, so a batch confirms all recipients at the same time."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Bitcoin dust limit of 546 sats",
        "d": "When an output is too small to be worth creating or spending."
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why a Bitcoin fee is quoted so high",
        "d": "How fee rate and transaction size add up to the fee you see."
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Bitcoin min relay fee not met",
        "d": "Why a low-fee batch can be rejected before it enters the mempool."
      }
    ]
  },
  {
    "slug": "crypto-btc-psbt-partially-signed-explained",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · PSBT",
    "question": "What is a PSBT in Bitcoin, and why does a transaction pass between wallets before it is signed?",
    "shortQ": "A Partially Signed Bitcoin Transaction (BIP-174) is a standard file that carries the unsigned transaction plus the UTXO, script and signature fields each signer needs, so a watch-only wallet, a hardware signer and a coordinator can build and sign one transaction in turn without any key leaving its device",
    "title": "Bitcoin PSBT Explained: Partially Signed Transactions | AutoCat",
    "desc": "A PSBT (BIP-174) is the standard Bitcoin format for an unsigned transaction plus the UTXO and script data each signer needs. It lets wallets coordinate multisig and hardware signing safely.",
    "keywords": "bitcoin psbt, partially signed bitcoin transaction, bip-174, psbt signer roles, bitcoin multisig psbt, watch only wallet psbt, psbt finalize extract",
    "lede": "Before SegWit and PSBT, passing an unsigned transaction to a signer meant not knowing exactly what the signer would see. BIP-174 fixed that by defining a container: the PSBT holds the unsigned transaction and a map of per-input and per-output information, from the full previous transaction to the redeem script and partial signatures. Each wallet fills in what it can and passes the file on until one party finalizes it and extracts a broadcastable transaction.",
    "short": [
      {
        "b": "A PSBT is a standard container.",
        "t": "It starts with the magic bytes 0x70 0x73 0x62 0x74 0xff and holds the unsigned transaction plus typed key-value maps."
      },
      {
        "b": "Each participant fills one role.",
        "t": "Creator, updater, signer, finalizer and extractor can be different wallets or devices."
      },
      {
        "b": "No private key leaves the signer.",
        "t": "The signer sees the full transaction and UTXO data, signs, and returns the PSBT with a partial signature attached."
      }
    ],
    "blocks": [
      {
        "h": "The five roles in a PSBT",
        "p": [
          "BIP-174 splits building and signing into roles so that no single device needs everything. A creator makes the unsigned transaction; an updater adds the UTXOs and scripts; a signer adds one or more signatures; a finalizer assembles the scriptSig or witness; and an extractor produces the final raw transaction. One wallet can play several roles, which is why a single-device wallet still uses the format internally.",
          "In a 2-of-3 multisig the flow is visible end to end: the coordinator builds the PSBT, the first hardware signer adds one signature and returns it, the second adds another, and the coordinator finalizes and broadcasts. The two signers never need to trust the coordinator with keys — they only need to check that the transaction they are signing matches what they intended."
        ],
        "table": {
          "head": [
            "Role",
            "What it adds",
            "Typical tool"
          ],
          "rows": [
            [
              "Creator",
              "The unsigned transaction",
              "Coordinator or watch-only wallet"
            ],
            [
              "Updater",
              "Previous transactions, redeem scripts, witness scripts, bip32 derivations",
              "Coordinator or watch-only wallet"
            ],
            [
              "Signer",
              "Partial signatures for the inputs it holds keys for",
              "Hardware wallet or air-gapped device"
            ],
            [
              "Finalizer",
              "Final scriptSig and witness for each input",
              "Coordinator"
            ],
            [
              "Extractor",
              "The raw transaction ready to broadcast",
              "Coordinator"
            ]
          ]
        }
      },
      {
        "h": "What a PSBT contains and why the signer can check it",
        "p": [
          "The container is a binary or Base64 file whose header is the ASCII bytes <code>psbt</code> followed by <code>0xff</code>. Inside are maps: a global map, one map per input and one per output. Keys are typed, so a previous transaction, a redeem script, a partial signature and a derivation path all sit in separate namespaces. The signer can therefore verify the amount being spent and the fee without trusting the coordinator's screen.",
          "Wallets commonly exchange PSBTs as Base64 text, which is why the wallet asks you to copy a long string or scan a QR code between an online coordinator and an offline device. Newer versions of the format (PSBT v2) even remove the need to embed the full unsigned transaction by encoding its fields directly."
        ],
        "code": {
          "lines": [
            "PSBT header:  0x70 0x73 0x62 0x74 0xff   ('psbt' + 0xff)",
            "",
            "structure:",
            "  global map    - unsigned tx (v0) or tx fields (v2), xpubs, version",
            "  input 0 map   - non-witness UTXO, witness UTXO, redeem script,",
            "                  bip32 derivation, partial sigs, sighash type",
            "  input 1 map   - ...",
            "  output 0 map  - redeem script, bip32 derivation",
            "  output 1 map  - ...",
            "",
            "tools:",
            "  bitcoin-cli createpsbt / walletprocesspsbt / finalizepsbt",
            "  Sparrow: File > Open Transaction -> PSBT",
            "",
            "finalize: assemble witness from partial sigs -> raw tx hex -> broadcast"
          ]
        }
      },
      {
        "h": "Common PSBT mistakes",
        "p": [
          "The most frequent mistake is signing a PSBT on the wrong network or against a mismatched UTXO set: a testnet PSBT signed with real keys is useless, and a PSBT that lacks the previous transaction for a legacy input cannot be safely signed. Hardware signers will refuse to sign when required data is missing, which is the right behaviour — do not look for a way to force it through.",
          "Another is losing track of who signed: if two signers sign copies of the same PSBT separately, the coordinator has to combine the partial signatures rather than pick one. Finally, a PSBT is only useful once it is finalized and extracted; an unsigned or partially signed file is not a transaction and cannot be broadcast."
        ],
        "ul": [
          "<b>Check the fee and the outputs on the device.</b> The PSBT lets the signer show the real amounts; read them.",
          "<b>Do not combine by overwriting.</b> Merge partial signatures from each signer into one PSBT.",
          "<b>Match the network.</b> A mainnet PSBT and a testnet PSBT are different transactions.",
          "<b>Extract before broadcasting.</b> Finalize, then take the raw hex out of the wallet."
        ],
        "warn": "A malicious coordinator can propose a transaction that pays them; PSBT does not make the payment safe by itself. Verify the destination address and amount on the signer's own screen."
      }
    ],
    "faq": [
      {
        "q": "Is a PSBT the same as a signed Bitcoin transaction?",
        "a": "No. A PSBT is a working container that may be unsigned, partly signed or fully signed. Only after finalization and extraction do you get the raw transaction that nodes accept."
      },
      {
        "q": "Why does my wallet show a PSBT as a long Base64 string?",
        "a": "The binary PSBT is encoded in Base64 so it can be copied as text or shown as a QR code between an online wallet and a hardware or air-gapped signer. The header decodes to the bytes psbt followed by 0xff."
      },
      {
        "q": "Can I sign a multisig transaction with PSBT?",
        "a": "Yes, that is its main use. Each cosigner signs its copy of the PSBT, the coordinator combines the partial signatures, finalizes the script and broadcasts the transaction once the threshold is reached."
      },
      {
        "q": "Does PSBT work with Taproot?",
        "a": "Yes. Taproot inputs carry taproot-specific fields such as the tapleaf script and control block, and a Taproot signer reads them from the PSBT the same way a legacy signer reads a redeem script."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Sparrow Wallet PSBT multisig error",
        "d": "Why a multisig PSBT fails to finalize or broadcast in Sparrow."
      },
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Bitcoin insufficient funds with a balance",
        "d": "Why an unconfirmed UTXO cannot be added to the PSBT yet."
      },
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing, defined",
        "d": "What a signer cannot read on the device and why PSBT data matters."
      }
    ]
  },
  {
    "slug": "crypto-btc-segwit-vs-taproot-address-types",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Addresses",
    "question": "Which Bitcoin address type should I use — legacy 1, P2SH 3, SegWit bc1q or Taproot bc1p?",
    "shortQ": "Native SegWit (bc1q...) costs the least for ordinary sends and is accepted almost everywhere, while Taproot (bc1p...) is the newest script type with smaller key-path spends but weaker exchange support; legacy 1... and wrapped SegWit 3... addresses are older, larger and more expensive to spend",
    "title": "Bitcoin Address Types: Legacy vs SegWit vs Taproot | AutoCat",
    "desc": "Legacy 1, wrapped SegWit 3, native SegWit bc1q and Taproot bc1p addresses differ in prefix, script and fee size. Native SegWit is the safe default; Taproot is cheaper for key-path spends.",
    "keywords": "bitcoin address types, bc1q vs bc1p, native segwit vs taproot, p2sh p2wpkh, legacy p2pkh address, bitcoin address prefix, bech32 bech32m",
    "lede": "The first character of a Bitcoin address tells you which script type and encoding it uses. That choice decides how big a transaction spending from it will be, which wallets and exchanges accept it, and what features it can carry. For most people receiving or sending Bitcoin, native SegWit is the default and Taproot is the newer option; legacy and wrapped SegWit remain for compatibility with old systems.",
    "short": [
      {
        "b": "1... is legacy P2PKH.",
        "t": "The oldest format, Base58Check encoded. A typical spend is about 148 vbytes, the largest of the four."
      },
      {
        "b": "3... is wrapped SegWit.",
        "t": "A SegWit script wrapped inside a P2SH address for older wallets. Spending costs about 91 vbytes."
      },
      {
        "b": "bc1q... is native SegWit and bc1p... is Taproot.",
        "t": "Native SegWit is the default at about 68 vbytes per spend; Taproot uses bech32m and costs about 57.5 vbytes for a key-path spend."
      }
    ],
    "blocks": [
      {
        "h": "Reading the prefix: what each address type commits to",
        "p": [
          "A legacy address begins with <code>1</code> and pays to a P2PKH script hash. A P2SH address begins with <code>3</code>; when used for SegWit it is a wrapped SegWit address, <code>P2SH-P2WPKH</code>. Native SegWit addresses begin with <code>bc1q</code> and use bech32 encoding, with all lowercase characters and no ambiguous letters. Taproot addresses begin with <code>bc1p</code> and use bech32m.",
          "The encodings differ on purpose. Bech32 was introduced for SegWit v0 and later found to have a subtle weakness for future witness versions, so bech32m was specified for Taproot and any later version. A wallet that does not know bech32m will reject a <code>bc1p</code> address rather than send to it."
        ],
        "table": {
          "head": [
            "Address prefix",
            "Script type",
            "Typical spend size",
            "Output size"
          ],
          "rows": [
            [
              "1...",
              "P2PKH (legacy)",
              "about 148 vB",
              "34 vB"
            ],
            [
              "3...",
              "P2SH-P2WPKH (wrapped SegWit)",
              "about 91 vB",
              "32 vB"
            ],
            [
              "bc1q...",
              "P2WPKH (native SegWit v0)",
              "about 68 vB",
              "31 vB"
            ],
            [
              "bc1p...",
              "P2TR (Taproot, key path)",
              "about 57.5 vB",
              "43 vB"
            ]
          ]
        }
      },
      {
        "h": "How the type changes transaction size and fees",
        "p": [
          "SegWit gave the witness (signatures) a 75 percent discount: witness bytes count one weight unit while base bytes count four, and a virtual byte is four weight units. That is why a native SegWit input is much smaller than a legacy one. Taproot's Schnorr signature is 64 bytes and a key-path spend reveals no script, so the input shrinks further, even though a Taproot output itself is larger at 43 vbytes because the key is 32 bytes instead of a 20-byte hash.",
          "For a typical wallet sending once a week, the difference is modest. For an exchange sending thousands of withdrawals, the input size decides how many transactions fit in a block. When you are choosing an address to receive to, native SegWit is the cheapest to spend later for the great majority of wallets."
        ],
        "code": {
          "lines": [
            "# rough virtual sizes, one-input key-path spend, one output + change",
            "# (values vary a few vbytes with signature and script details)",
            "",
            "P2PKH   input ~148 vB   output 34 vB   total ~226 vB",
            "P2SH    input ~ 91 vB   output 32 vB   total ~165 vB",
            "P2WPKH  input ~ 68 vB   output 31 vB   total ~140 vB",
            "P2TR    input ~ 57.5 vB output 43 vB   total ~145 vB",
            "",
            "# a Taproot OUTPUT is larger, a Taproot SPEND is smaller;",
            "# for batched payouts the 43 vB output cost can outweigh the input saving",
            "# bech32  = bc1q... (witness v0)",
            "# bech32m = bc1p... (witness v1, Taproot)"
          ]
        }
      },
      {
        "h": "Where support still breaks",
        "p": [
          "Some exchanges, old payment processors and older hardware wallets still do not accept <code>bc1p</code> addresses, and a few reject any <code>bc1</code> address. If a service refuses your Taproot address, use a native SegWit address from the same wallet rather than converting or wrapping anything.",
          "Taproot also mixes with Ordinals and Runes: inscriptions live on satoshis and are often held in Taproot outputs, and spending such a UTXO incorrectly can move or burn inscribed sats. Keep an inscription wallet separate from your everyday Bitcoin wallet."
        ],
        "ul": [
          "<b>Default to native SegWit.</b> Give a bc1q address unless you want Taproot's script features.",
          "<b>Use Taproot for cheap key-path spends and script features.</b> Check the sender supports bc1p first.",
          "<b>Avoid sending to wrapped SegWit unless needed.</b> It exists for compatibility with older wallets.",
          "<b>Do not reuse a legacy address for a new wallet.</b> Its spends are the most expensive."
        ],
        "warn": "An address type never changes what you own — the key behind it does. Anyone asking you to convert an address or import it into a website to upgrade it is running a scam."
      }
    ],
    "faq": [
      {
        "q": "Is Taproot better than native SegWit?",
        "a": "Taproot is newer and cheaper to spend from in a key-path spend, and it enables script-path features such as Schnorr signatures and MAST. But its outputs are larger and some services still do not accept bc1p addresses, so native SegWit remains the practical default."
      },
      {
        "q": "Why does my address start with bc1q or bc1p?",
        "a": "The bc1 prefix marks a bech32 or bech32m encoded SegWit address. The next character distinguishes the witness version: q is SegWit v0 (native SegWit) and p is SegWit v1 (Taproot)."
      },
      {
        "q": "Can I send from a legacy address to a Taproot address?",
        "a": "Yes. The sender's wallet needs to understand bech32m to parse the address. Most current wallets do, but very old software may refuse a bc1p address."
      },
      {
        "q": "Does address type affect confirmations?",
        "a": "No. Confirmation speed depends on the fee rate and the mempool, not on the address type. The type only changes the size and therefore the fee of the transaction that spends from it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Exchange rejects a bc1p Taproot address",
        "d": "Why a Taproot address is refused and what to use instead."
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Bitcoin dust limit of 546 sats",
        "d": "How output size and fee rate decide whether an output is dust."
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why a Bitcoin fee is quoted so high",
        "d": "How input and output sizes become the fee you pay."
      }
    ]
  },
  {
    "slug": "crypto-btc-utxo-consolidation-fee",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · UTXOs",
    "question": "When should I consolidate my Bitcoin UTXOs, and how do I calculate whether it saves fees?",
    "shortQ": "Consolidate when the fee rate is low and a UTXO is worth much more than the marginal cost of spending it later: merging several small UTXOs into one now costs about 68 vbytes per input plus one output, and removes that input's cost from every future send",
    "title": "Bitcoin UTXO Consolidation: When It Saves Fees | AutoCat",
    "desc": "Consolidating Bitcoin UTXOs spends many small coins into one output. Do it when fees are low and the coins are worth more than the input's future cost, or you will pay more now.",
    "keywords": "bitcoin utxo consolidation, consolidate utxos fee, bitcoin coin control, bitcoin dust utxo, bitcoin many small inputs, bitcoin consolidation transaction cost, bitcoin fee savings",
    "lede": "Every UTXO you own is an input waiting to happen. A wallet holding fifty small deposits will spend fifty inputs the next time it sends a large amount, and each input adds about 68 vbytes to the fee. Consolidation spends many small UTXOs into one larger one on purpose, ideally when blocks are empty, so future transactions are smaller.",
    "short": [
      {
        "b": "Consolidation trades a fee now for smaller fees later.",
        "t": "You pay one extra input per UTXO merged, plus one output, at today's rate instead of at a future, possibly higher, rate."
      },
      {
        "b": "Only consolidate UTXOs worth more than their future cost.",
        "t": "If a coin is worth less than the input cost at a normal fee rate, it is uneconomic and should not be merged at all."
      },
      {
        "b": "Consolidate when the mempool is quiet.",
        "t": "A consolidation is a non-urgent transaction, so it belongs in a 1 to 5 sat/vB block, not in a spike."
      }
    ],
    "blocks": [
      {
        "h": "The break-even calculation",
        "p": [
          "Compare the cost of consolidating now with the cost of spending the same inputs later. Each extra input adds about 68 vbytes at native SegWit, and one consolidation output adds 31. If you merge ten UTXOs at 5 sat/vB, the consolidation costs about (10 x 68 + 31) x 5 = 3,555 sats. Spending those same ten inputs later at 30 sat/vB would cost 10 x 68 x 30 = 20,400 sats; if you will later spend at least once, the consolidation pays for itself several times over.",
          "The subtle part is the coin's value. A UTXO of 1,000 sats is already uneconomic at 30 sat/vB because the input alone costs about 2,040 sats to spend. Merging it into a bigger coin does not recover that; it only turns dust into a slightly larger coin. Do not consolidate dust unless fees are near zero and you want the wallet cleaned up."
        ],
        "table": {
          "head": [
            "Item",
            "Approx vbytes",
            "At 5 sat/vB",
            "At 30 sat/vB"
          ],
          "rows": [
            [
              "Consolidation input (P2WPKH)",
              "68",
              "340 sat",
              "2,040 sat"
            ],
            [
              "One output for all inputs",
              "31",
              "155 sat",
              "930 sat"
            ],
            [
              "Ten-input consolidation",
              "711",
              "3,555 sat",
              "21,330 sat"
            ],
            [
              "Spending ten inputs later",
              "680",
              "3,400 sat",
              "20,400 sat"
            ],
            [
              "A UTXO worth 1,000 sats",
              "68 to spend",
              "costs 340",
              "uneconomic at 30 sat/vB"
            ]
          ]
        }
      },
      {
        "h": "Doing it with coin control in a wallet",
        "p": [
          "Most desktop wallets expose coin control: Sparrow has a UTXOs tab, Electrum shows coins under the Coins tab. Select the small UTXOs you want to merge, send the full amount to a fresh address of your own wallet, and set the fee rate yourself instead of using the wallet's fast estimate. The output goes back to you, so no coins leave your ownership.",
          "Hardware wallets differ in how many inputs they can sign comfortably in one transaction. If you are merging hundreds of UTXOs, split the job into batches so the device is not asked to display and sign a hundred inputs at once. Also confirm the wallet does not try to add change from an unselected UTXO — turn on coin control explicitly."
        ],
        "code": {
          "lines": [
            "# consolidation in bitcoin-cli (wallet with coin control):",
            "bitcoin-cli listunspent 0 9999999 '[\"bc1q...\"]'",
            "bitcoin-cli -named createrawtransaction \\",
            "  inputs='[{\"txid\":\"...\",\"vout\":0},{\"txid\":\"...\",\"vout\":1}]' \\",
            "  outputs='{\"bc1q-youraddress\":0.001234}'",
            "bitcoin-cli -named fundrawtransaction hexstring='...' \\",
            "  fee_rate=4 replaceable=true",
            "bitcoin-cli signrawtransactionwithwallet hexstring='...'",
            "bitcoin-cli sendrawtransaction hexstring='...'",
            "",
            "# rule of thumb:",
            "#   consolidate only if (utxo_sats / 68) > expected normal fee rate",
            "#   merge at a low sat/vB, never during a mempool spike"
          ]
        }
      },
      {
        "h": "Risks: privacy and timing",
        "p": [
          "Consolidating every UTXO into one address tells anyone watching the chain that all those coins belong to one wallet. That is a privacy loss, and it can be worse than the fee saving for people who received coins from different sources. Some wallets use separate accounts or coinjoin for privacy; a consolidation is the opposite of that.",
          "Consolidating at the wrong moment is the other risk: a consolidation built during a fee spike can cost more than the future savings, and because it is not urgent it has no reason to be there. Put a very low fee rate on it and check a mempool chart before you broadcast. If the mempool is half-empty, a 1 to 2 sat/vB consolidation may confirm within hours."
        ],
        "ul": [
          "<b>Wait for an empty mempool.</b> Consolidation is the classic low-fee transaction.",
          "<b>Use a fresh address.</b> Do not send the merged coin back to your main receiving address.",
          "<b>Leave dust alone.</b> UTXOs below the input cost are uneconomic; merging them does not fix it.",
          "<b>Do not merge everything.</b> Keep a few separate coins if you value privacy."
        ],
        "warn": "After consolidating, check the list of UTXOs again: if any output ended up below the dust limit or the fee rate was high, you may have paid more than the saving."
      }
    ],
    "faq": [
      {
        "q": "What does consolidating Bitcoin UTXOs do?",
        "a": "It creates a transaction that spends several of your UTXOs and sends the total to one address you own. The result is a single larger UTXO, so a later transaction needs fewer inputs and pays less fee."
      },
      {
        "q": "Is consolidating UTXOs bad for privacy?",
        "a": "It can be. Merging coins proves they share an owner, which links your past transactions. Consider separate accounts if privacy matters more than the fee saving."
      },
      {
        "q": "How low should the fee be for a consolidation?",
        "a": "As low as the current mempool allows, typically 1 to 5 sat/vB in quiet periods. The transaction is not urgent; if it does not confirm in a few days, you can wait or use RBF if you signalled it."
      },
      {
        "q": "Should I consolidate small UTXOs from an exchange?",
        "a": "Only if their value is well above the input cost at a normal fee rate. If a coin is worth less than about 68 vbytes times the future fee rate, it is uneconomic dust and merging it does not make it spendable."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Bitcoin dust limit of 546 sats",
        "d": "Which outputs are too small to spend economically."
      },
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why a Bitcoin fee is quoted so high",
        "d": "How input count and size drive the fee on a consolidation."
      },
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Bitcoin insufficient funds with a balance",
        "d": "Why a wallet cannot spend its unconfirmed or reserved coins yet."
      }
    ]
  },
  {
    "slug": "crypto-btc-txid-vs-wtxid-witness",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Transactions",
    "question": "Why is my Bitcoin transaction ID different from the wtxid in the block explorer?",
    "shortQ": "The txid hashes the transaction without its SegWit witness data, while the wtxid hashes the whole transaction including signatures; keeping the witness out of the txid is what makes the txid stable and fixed transaction malleability",
    "title": "Bitcoin txid vs wtxid and the Witness Merkle Root | AutoCat",
    "desc": "A Bitcoin txid hashes the legacy serialisation without witness data; the wtxid hashes the full transaction. The block commits to both, which is why SegWit stopped malleability.",
    "keywords": "bitcoin txid vs wtxid, witness transaction id, segwit malleability, witness merkle root, coinbase wtxid zero, btc wtxid explorer, txid hash witness excluded",
    "lede": "Since SegWit, a Bitcoin transaction has two identifiers. The txid is the familiar hash you paste into an explorer or give to an exchange; the wtxid is a second hash that covers the witness part, where the signatures live. A transaction that spends SegWit inputs has a different txid and wtxid, and that is by design.",
    "short": [
      {
        "b": "txid excludes the witness.",
        "t": "It is the double SHA-256 of the legacy serialisation: version, inputs and outputs without the witness stack."
      },
      {
        "b": "wtxid includes everything.",
        "t": "It hashes the full serialisation with every witness field, so any change to a signature changes the wtxid but not the txid."
      },
      {
        "b": "The block commits to both.",
        "t": "The coinbase transaction carries a witness commitment to the Merkle root of wtxids, while the block header's Merkle root still uses txids."
      }
    ],
    "blocks": [
      {
        "h": "Two hashes for one transaction",
        "p": [
          "Satoshi's original transaction id was the double SHA-256 of the whole transaction. SegWit split the transaction into a base part, which contains the inputs and outputs and can be parsed by old nodes, and a witness part, which carries signatures and other unlocking data. The txid was redefined as the hash of the base part only, so it does not change when a signature is rewritten. The wtxid is the hash of base and witness together.",
          "The block's Merkle root still commits to txids, which keeps old light clients working. A witness Merkle root, built from wtxids, is placed in an OP_RETURN output of the coinbase transaction as the witness commitment. A block with no SegWit transactions uses the all-zero wtxid for the coinbase."
        ],
        "table": {
          "head": [
            "Identifier",
            "Hashes",
            "Changes when a signature changes"
          ],
          "rows": [
            [
              "txid",
              "Legacy serialisation, no witness data",
              "No"
            ],
            [
              "wtxid",
              "Full serialisation including witness",
              "Yes"
            ],
            [
              "Block Merkle root",
              "txids in the block",
              "No"
            ],
            [
              "Witness commitment",
              "root of wtxid Merkle tree, in coinbase OP_RETURN",
              "Yes"
            ],
            [
              "Coinbase wtxid",
              "all zeros by specification",
              "n/a"
            ]
          ]
        }
      },
      {
        "h": "Why the split exists: transaction malleability",
        "p": [
          "Before SegWit an attacker could alter the DER-encoded signature in a transaction by a byte or two without invalidating it. The transaction stayed valid but its txid changed, which broke any system that used the txid to track a payment — famously, exchanges that chained unconfirmed withdrawals could be tricked. Because the txid now covers only the base part, a signature change no longer moves the txid; the wtxid moves instead.",
          "Malleability was not the only reason for SegWit — the witness discount also made spending cheaper and enabled script versions — but it is the one that explains why the two hashes exist. The witness commitment is what proves to a node that the witness data it received is the same witness the miner included."
        ],
        "code": {
          "lines": [
            "# legacy serialisation (what the txid hashes):",
            "#   version | input_count | inputs | output_count | outputs | locktime",
            "#",
            "# full serialisation (what the wtxid hashes):",
            "#   version | marker 0x00 | flag 0x01 | input_count | inputs |",
            "#   output_count | outputs | witness for each input | locktime",
            "#   (marker and flag are present only if at least one witness exists)",
            "",
            "# witness commitment in the coinbase OP_RETURN:",
            "#   aa21a9ed || sha256d(witness_merkle_root || witness_reserved_value)",
            "",
            "# block Merkle root = merkle(txid_1, txid_2, ...)  (coinbase first)",
            "# witness root       = merkle(wtxid_1, wtxid_2, ...)",
            "# coinbase wtxid is defined as 0x0000...0000"
          ]
        }
      },
      {
        "h": "Where you see it in practice",
        "p": [
          "An exchange or payment processor asks for the txid and looks it up with that hash, so a SegWit transaction that shows two different strings on an explorer is not a problem: the txid is the one without the witness, and the wtxid is the extra identifier that begins appearing on explorers such as mempool.space alongside it. Lightning force closes and CPFP children are ordinary transactions and follow the same rule.",
          "If you are writing a tool, use the txid for block and explorer lookups and the wtxid only for identifying the exact witness data. A transaction with no witness inputs has txid equal to wtxid."
        ],
        "ul": [
          "<b>Give the exchange the txid.</b> That is the identifier most systems track.",
          "<b>Use the wtxid to compare witness data.</b> It changes if any signature is altered.",
          "<b>Do not try to change a signature to speed up a transaction.</b> It changes the wtxid, not the fee.",
          "<b>Check the coinbase wtxid.</b> Its all-zero value is normal and not a missing hash."
        ],
        "warn": "A 'transaction accelerator' that says it can replace a signature without changing the txid is not describing how Bitcoin works. Fee bumps come from RBF or CPFP, not from witness edits."
      }
    ],
    "faq": [
      {
        "q": "Why does my Bitcoin transaction have two IDs?",
        "a": "SegWit separated the witness from the base transaction. The txid hashes the base part only and stays stable, while the wtxid hashes the full transaction including the witness and changes if any signature changes."
      },
      {
        "q": "Which ID should I give an exchange for an incoming Bitcoin deposit?",
        "a": "The txid, the identifier the explorer shows as Transaction ID. Exchanges index deposits by txid; the wtxid is a secondary identifier used for witness commitments."
      },
      {
        "q": "Do Taproot transactions also have a wtxid different from the txid?",
        "a": "Yes. Any transaction with witness data, including Taproot key-path and script-path spends, has a wtxid that differs from its txid because the witness is not part of the txid hash."
      },
      {
        "q": "Why is the coinbase transaction's wtxid all zeros?",
        "a": "The witness Merkle tree needs a placeholder for the coinbase, which has no real previous output and cannot be spent the ordinary way. BIP-141 defines the coinbase wtxid as all zeros, and the witness commitment sits in its OP_RETURN output."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Bitcoin RBF for a stuck transaction",
        "d": "How a replacement changes the txid legitimately."
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck unconfirmed",
        "d": "Fee rate, mempool and confirmation behaviour."
      },
      {
        "h": "/cheatsheets/checksums-sha256-cheatsheet.html",
        "t": "SHA-256 checksums cheat sheet",
        "d": "The double-hash primitive behind txids and Merkle roots."
      }
    ]
  },
  {
    "slug": "crypto-btc-nlocktime-sequence-anti-fee-sniping",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Transactions",
    "question": "What are nLockTime and nSequence in a Bitcoin transaction, and why is locktime set to a recent block?",
    "shortQ": "nLockTime is the earliest block height or timestamp a transaction may be mined, and nSequence is a per-input field that enables or disables that lock and signals replaceability; wallets set locktime to the current block height as anti-fee-sniping so a miner cannot quietly re-mine an old transaction",
    "title": "Bitcoin nLockTime and nSequence Explained | AutoCat",
    "desc": "nLockTime sets the earliest block or time a transaction can confirm and nSequence controls finality, relative locks and RBF. Anti-fee-sniping sets locktime to the current block height on purpose.",
    "keywords": "bitcoin nlocktime, bitcoin nsequence, anti fee sniping, bitcoin locktime block height, sequence 0xfffffffd rbf, bitcoin transaction finality, bip 68 sequence locks",
    "lede": "Every Bitcoin transaction ends with a four-byte locktime and carries a four-byte sequence number on each input. They look like leftovers from 2009, but they do real work: locktime sets the earliest time or block the transaction is valid in, sequence decides whether that lock is enforced and whether the transaction signals replace-by-fee, and modern wallets use locktime defensively against fee sniping.",
    "short": [
      {
        "b": "Locktime is the earliest block or time.",
        "t": "A value below 500,000,000 is a block height; a larger value is a Unix timestamp. The transaction cannot be mined before then."
      },
      {
        "b": "Sequence decides whether the lock applies and whether RBF is possible.",
        "t": "If every input has sequence 0xffffffff, locktime is ignored; a sequence below 0xfffffffe signals that the input can be replaced."
      },
      {
        "b": "Anti-fee-sniping sets locktime to the current tip.",
        "t": "It ensures a miner cannot re-mine an old transaction in a new block to collect the fees again, or replace it during an attack window."
      }
    ],
    "blocks": [
      {
        "h": "The two fields and what each one does",
        "p": [
          "nLockTime is a transaction-level field. If it is less than 500,000,000, Bitcoin reads it as a block height; if it is at or above that value, it is a Unix timestamp. The transaction is not valid for inclusion in a block until the chain reaches that height or the median time past passes that timestamp. This is an absolute lock, not a relative one.",
          "nSequence is per input and has three jobs accumulated over the years. Originally it let an input be updated before broadcast. BIP-68 redefined it for relative locktime, where a bit pattern encodes how many blocks or 512-second units must pass after the input's confirmation. BIP-125 uses the value 0xfffffffd and below as the signal for opt-in replace-by-fee. The value 0xffffffff disables locktime for the whole transaction if all inputs carry it; 0xfffffffe keeps locktime active but does not signal RBF."
        ],
        "table": {
          "head": [
            "Value",
            "Meaning"
          ],
          "rows": [
            [
              "nLockTime < 500,000,000",
              "Block height; valid from that block"
            ],
            [
              "nLockTime >= 500,000,000",
              "Unix timestamp; valid once median time past exceeds it"
            ],
            [
              "nSequence = 0xffffffff (all inputs)",
              "Final: locktime is disabled"
            ],
            [
              "nSequence = 0xfffffffe",
              "Locktime active, no RBF signal, no BIP-68 relative lock"
            ],
            [
              "nSequence <= 0xfffffffd",
              "Opt-in RBF signal (BIP-125)"
            ],
            [
              "nSequence with bit 31 clear",
              "BIP-68 relative lock value in blocks or 512-second units"
            ]
          ]
        }
      },
      {
        "h": "Anti-fee-sniping: why locktime is set to the tip",
        "p": [
          "A transaction with locktime 0 and final sequence can be included in any block, including one built from an old chain state. During a hypothetical reorg or a miner attack, a miner could take a transaction that was mined ten blocks ago and re-mine it in the new branch, collecting its fee a second time if the original sender is not watching. Setting locktime to the current block height means the transaction is valid only from that height onward, which narrows that window dramatically.",
          "Bitcoin Core, Electrum and Sparrow set locktime to the current block height by default for this reason. It costs nothing: the transaction is still mined in the next block. In a wallet's transaction details you will see a locktime equal to a height close to the time of sending and sequence values near 0xfffffffd."
        ],
        "code": {
          "lines": [
            "# decoded transaction fields (bitcoin-cli decoderawtransaction):",
            "#   \"locktime\": 872345,",
            "#   \"vin\": [ { \"sequence\": 4294967293, ... } ]",
            "#",
            "# 4294967293 in hex is 0xfffffffd:",
            "#   - locktime is active (not 0xffffffff)",
            "#   - opt-in RBF is signaled (< 0xfffffffe)",
            "#   - bit 31 is set, so no BIP-68 relative lock",
            "",
            "# nLockTime interpretation:",
            "#   value 872345 < 500000000  -> block height 872,345",
            "#   value 1700000000 >= 500000000 -> unix timestamp",
            "",
            "# locktime 0 + all sequence 0xffffffff -> final, immediately valid in any block"
          ]
        }
      },
      {
        "h": "Why RBF and timelocks both depend on nSequence",
        "p": [
          "If you want to be able to bump a transaction's fee later, leave at least one input's sequence at or below 0xfffffffd when the wallet builds it. Most wallets do this by default now. If a wallet sets every input to 0xffffffff, the transaction is final and cannot be replaced under BIP-125; the remaining route is CPFP.",
          "Relative timelocks are mostly used by contracts and Lightning, not ordinary sends. A wallet that combines BIP-68 with an absolute locktime can create transactions that only become valid after a specific delay. If you build transactions by hand with <code>createrawtransaction</code>, set locktime deliberately and remember that the default sequence in many libraries is 0xffffffff, which silently disables both locktime and RBF."
        ],
        "ul": [
          "<b>Leave sequence at 0xfffffffd for everyday sends.</b> It keeps RBF available.",
          "<b>Do not set locktime to zero by accident.</b> It removes the anti-fee-sniping protection.",
          "<b>Use 0xffffffff only when you mean final.</b> It disables locktime and RBF for the whole transaction.",
          "<b>Relative locks need bit 31 clear.</b> Contract code that sets them should use the BIP-68 format."
        ],
        "warn": "A transaction with locktime in the future is not invalid, it is simply not eligible yet. Do not confuse a pending timelock with a stuck transaction."
      }
    ],
    "faq": [
      {
        "q": "What happens if nLockTime is in the future?",
        "a": "The transaction is valid but miners will not include it until the chain reaches that block height or the network's median time past passes the timestamp. Until then it sits in mempools or is rejected as non-final."
      },
      {
        "q": "Why do wallets set locktime to the current block height?",
        "a": "It is anti-fee-sniping. A transaction that is only valid from the current height onward cannot be re-mined in a competing chain built from older blocks to steal its fee again."
      },
      {
        "q": "Does nSequence still allow replacing an unconfirmed input?",
        "a": "The original sequence-based update mechanism was never used for ordinary payments. Today it is the opt-in RBF signal (below 0xfffffffe) and the BIP-68 relative locktime, not a way to edit inputs in place."
      },
      {
        "q": "Is nLockTime the same as a transaction expiry?",
        "a": "No. Locktime is a lower bound, not an upper bound. Bitcoin has no protocol-level expiry; a transaction with a low fee can stay in the mempool indefinitely until it is mined, replaced or dropped by node policy."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Bitcoin RBF for a stuck transaction",
        "d": "How the nSequence RBF signal lets you replace a low-fee send."
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck unconfirmed",
        "d": "What happens to a low-fee transaction in the mempool."
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Bitcoin min relay fee not met",
        "d": "Why a transaction can be rejected before it is relayed."
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-inbound-liquidity-receive",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "Why can't I receive Lightning payments even though my node has channels open?",
    "shortQ": "Opening a channel gives you outbound capacity, not inbound: to receive, the remote peer must have put funds on your side of a channel, so you need someone to open a channel to you, a balanced channel partner, or inbound liquidity bought from a Lightning service provider",
    "title": "Lightning Inbound Liquidity: Why You Can't Receive | AutoCat",
    "desc": "Opening a Lightning channel gives you outbound capacity only. To receive you need inbound liquidity: a peer who opens a channel to you or a service that sells you inbound capacity.",
    "keywords": "lightning network inbound liquidity, can't receive lightning payment, lightning channel open only outbound, lightning inbound channel, lsps lightning liquidity, lightning receive capacity, bolt2 channel reserve",
    "lede": "A Lightning channel is a shared wallet with two balances. When you open the channel and fund it, the sats you deposit are on your side, which is outbound capacity — you can send them. To receive, the other side of the channel has to hold sats, so a fresh channel opened by you has zero inbound capacity until you spend some of it or someone rebalances it.",
    "short": [
      {
        "b": "Opening a channel is outbound only.",
        "t": "The opener funds their own side, so a new channel gives you capacity to send and nothing to receive."
      },
      {
        "b": "Receiving needs the peer's balance on your side.",
        "t": "A payment to you moves sats from the remote side of the channel to yours; if the remote side is empty, the route cannot complete."
      },
      {
        "b": "Get inbound by being opened to or buying it.",
        "t": "A peer can open a channel to you, a swap or dual-funded channel can balance one, or a Lightning service provider can sell you inbound liquidity."
      }
    ],
    "blocks": [
      {
        "h": "Why outbound is not inbound",
        "p": [
          "Each channel has two balances and the total equals the channel capacity in sats. If you open a 500,000-sat channel and deposit all 500,000, your side is full and the peer's side is zero. You can send up to your local balance minus the channel reserve and fees, but nobody can send you anything through that channel because the peer has nothing to move to your side. The network only routes a payment through channels where every hop has enough balance in the right direction.",
          "The channel reserve makes it slightly worse: BOLT-2 requires each side to keep a small reserve, usually about one percent of capacity, that cannot be spent. So even after you spend half the channel, the usable inbound amount is a little less than the half you moved."
        ],
        "table": {
          "head": [
            "Channel state",
            "Your local balance",
            "Inbound you can receive"
          ],
          "rows": [
            [
              "You opened 500k sats fully funded",
              "500,000",
              "0"
            ],
            [
              "After you send 200k sats",
              "300,000",
              "about 200,000 minus reserve"
            ],
            [
              "Peer opened a 500k channel to you",
              "0",
              "about 500,000 minus reserve"
            ],
            [
              "Single-funded on your side, peer side empty",
              "500,000",
              "0"
            ],
            [
              "Balanced channel (dual funded or swap)",
              "250,000",
              "about 250,000"
            ]
          ]
        }
      },
      {
        "h": "Ways to get inbound liquidity",
        "p": [
          "The direct way is to ask a peer to open a channel to you. Node operators on services such as Amboss or 1ML list their opening rules; a Lightning service provider (LSP) sells inbound capacity as a service, often as a channel open with the right amount on your side, sometimes using the LSPS specification that wallets such as Phoenix and Breez implement. You pay a fee for the capacity or for the channel open.",
          "Without third parties, a circular rebalance moves sats from one of your outgoing channels to another by finding a route that ends back at your node, which leaves the second channel with inbound capacity. It costs routing fees and requires enough well-connected peers. A submarine swap or reverse swap with a service like Boltz can also convert on-chain BTC into inbound Lightning capacity."
        ],
        "code": {
          "lines": [
            "# check local and remote balances with LND:",
            "lncli listchannels | jq '.channels[] | {",
            "  chan_id, capacity,",
            "  local_balance: .local_balance,",
            "  remote_balance: .remote_balance,   # this is your inbound",
            "  local_reserve: .local_chan_reserve_sat }'",
            "",
            "# Core Lightning:",
            "lightning-cli listpeerchannels",
            "",
            "# a channel opened by you, fully funded:",
            "#   local_balance ~ capacity, remote_balance = 0  -> cannot receive",
            "# a channel opened by the peer with funds pushed to you:",
            "#   remote_balance = capacity, local_balance = 0 -> can receive"
          ]
        }
      },
      {
        "h": "Checking your capacity before blaming the wallet",
        "p": [
          "When a payment to you fails, first look at the error. 'No route' or 'unable to find a path' from the sender usually means no inbound capacity on your side. If the sender gets 'insufficient inbound' at the last hop, it is the same cause. If your channel is balanced and the payment still fails, check that your node is online, that gossip is synced, and that the invoice amount is below your usable inbound balance.",
          "A wallet that holds your channels for you, such as a custodial wallet or a wallet using an LSP, manages inbound liquidity itself and usually charges a per-payment or opening fee. A self-hosted node does not — you have to arrange it. Opening more channels to more peers raises the chance that at least one route reaches you, but each new channel you open only adds outbound."
        ],
        "ul": [
          "<b>Read the channel list, not the total balance.</b> The remote balance is the number that matters for receiving.",
          "<b>Use a provider or a peer that opens to you.</b> Inbound is a service or a relationship.",
          "<b>Rebalance instead of opening another channel.</b> A circular rebalance moves capacity to the side that needs it.",
          "<b>Keep some outbound too.</b> A node with only inbound cannot pay routing fees or close the channel cheaply."
        ],
        "warn": "Never buy inbound liquidity through a DM or an unverified link. Use the liquidity feature built into your node or wallet or a known service listed by the wallet itself."
      }
    ],
    "faq": [
      {
        "q": "I opened a channel with 500,000 sats. Why can't I receive 10,000 sats?",
        "a": "Because all 500,000 sats are on your side of the channel. Receiving requires the remote side to hold the sats that will move to you. The inbound capacity of a channel you funded is zero until you spend from it or rebalance it."
      },
      {
        "q": "What is inbound liquidity in Lightning?",
        "a": "It is the total amount the other side of your channels can send to you. It is the sum of the remote balances across your open channels, minus each channel's reserve."
      },
      {
        "q": "How do I get inbound liquidity for a self-hosted node?",
        "a": "Ask another operator to open a channel to you, use a liquidity marketplace or an LSP, rebalance one of your outgoing channels circularly, or use a reverse swap service that converts on-chain BTC into a channel with inbound capacity."
      },
      {
        "q": "Does receiving a payment change my channel capacity?",
        "a": "Receiving moves sats from the remote side to your local side, so your outbound capacity rises by the amount received. The channel capacity stays the same; only the split changes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "Lightning channel force close",
        "d": "What happens when a channel is closed unilaterally on chain."
      },
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Lightning channel reserve",
        "d": "Why part of each channel balance cannot be spent or received."
      },
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "Lightning invoice expired",
        "d": "What an expiry does to an unpaid Lightning invoice."
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-invoice-expired-not-paid",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "My Lightning invoice expired before it was paid — what happens to the payment now?",
    "shortQ": "A BOLT-11 invoice carries an expiry time, one hour by default, after which the recipient node rejects a new payment; if the payment was already in flight before expiry it can still settle, otherwise nothing is deducted and the sender needs a fresh invoice",
    "title": "Lightning Invoice Expired: What Happens to the Payment | AutoCat",
    "desc": "A Lightning invoice expires after its BOLT-11 expiry window, one hour by default. After that the node refuses payment; an in-flight payment started before expiry may still settle.",
    "keywords": "lightning invoice expired, bolt11 expiry, lightning payment failed expired, lightning invoice timeout, ln invoice expiry 3600, lightning hold invoice, lightning payment pending",
    "lede": "A Lightning invoice is a one-time payment request signed by the recipient. It includes an expiry timestamp so an old request cannot be paid days later when the recipient may no longer expect it or the exchange rate has moved. When a wallet says the invoice expired, the first question is whether any payment was actually initiated before the deadline.",
    "short": [
      {
        "b": "Expiry is a field inside the invoice.",
        "t": "BOLT-11 encodes a creation time and default expiry of 3,600 seconds; wallets show a countdown."
      },
      {
        "b": "After expiry the recipient refuses new payments.",
        "t": "The recipient node will not release a new preimage for an expired invoice, so a payment started after the deadline fails."
      },
      {
        "b": "In-flight is different from unpaid.",
        "t": "A payment routed before expiry can still settle afterwards if the recipient node accepts it; check the payment status rather than the countdown."
      }
    ],
    "blocks": [
      {
        "h": "What expiry means in a BOLT-11 invoice",
        "p": [
          "A BOLT-11 invoice is a signed string that contains the amount, the payment hash, a description, the recipient's node and an optional expiry. The timestamp is part of the signed data, so it cannot be edited. The default expiry when none is specified is 3,600 seconds, one hour. Wallets usually show the remaining time and stop you from sending to an invoice that has expired.",
          "The recipient's node tracks every invoice until it is paid or cancelled. Once the expiry passes, the node marks it expired and will not accept a new HTLC for it. The sats never left the sender's wallet in that case: the HTLC was not completed and the payment fails back along the route."
        ],
        "table": {
          "head": [
            "State",
            "Sender's funds",
            "What happened"
          ],
          "rows": [
            [
              "Invoice expired, no payment started",
              "Untouched",
              "Wallet refuses to send; ask for a new invoice"
            ],
            [
              "Payment in flight when expiry passed",
              "Held in HTLC until settled or failed",
              "May still settle if the recipient accepts it; wait for the result"
            ],
            [
              "Payment attempted after expiry",
              "Returned",
              "Recipient node rejects it; the route fails"
            ],
            [
              "Invoice paid just before expiry",
              "Deducted",
              "Settled; the expiry no longer matters"
            ],
            [
              "Hold invoice past expiry",
              "Depends on the recipient's node",
              "A hold invoice stays pending until the recipient settles or cancels"
            ]
          ]
        }
      },
      {
        "h": "In-flight payments, hold invoices and multi-part payments",
        "p": [
          "Lightning payments are not instant at every hop. A multi-part payment can be split into many HTLCs that travel different routes and take seconds to arrive. If the invoice is on its last seconds, a payment that started while it was valid can still be settled after the expiry time because the recipient node already has the HTLCs in front of it. Wallets handle this differently: some show pending then success, others show a failure that is only the timeout of the wallet's own watch.",
          "Hold invoices are a special case used by swaps and marketplaces. A hold invoice lets the recipient receive the payment without immediately claiming it; the funds stay pending until the recipient decides to settle or cancel. Their expiry is a separate rule set by the issuer, and an expired hold invoice may still be cancelled or settled depending on the implementation."
        ],
        "code": {
          "lines": [
            "# fields inside a decoded BOLT-11 invoice (lncli decodepayreq):",
            "#   payment_hash   7f3a...",
            "#   expiry         3600      (seconds, default)",
            "#   timestamp      1734...    (unix seconds, creation time)",
            "#   expires_at     timestamp + expiry",
            "#",
            "# the expiry and timestamp are covered by the signature;",
            "# an edited copy of the invoice is invalid",
            "",
            "# check status in LND:",
            "lncli listpayments --include_incomplete | jq '.payments[] |",
            "  {payment_hash, status, creation_time, value_sat}'",
            "",
            "# status values: IN_FLIGHT, SUCCEEDED, FAILED",
            "# IN_FLIGHT means the HTLCs are out; wait rather than resending"
          ]
        }
      },
      {
        "h": "What sender and recipient should do",
        "p": [
          "If you are the sender and the invoice expired before you pressed pay, ask the recipient for a new invoice. Do not try to paste the old one into another wallet: the recipient node has already marked it expired and it will fail. If the payment was in flight, do not immediately pay again — a double payment can happen if the first one settles late. Check the payment hash in your wallet's activity list first.",
          "If you are the recipient, issue a new invoice rather than reusing the old string. If you use a dynamic invoice or an open-ended payment request such as LNURL-pay or a Bolt12 offer, your wallet generates a fresh invoice for each payment and the expiry problem disappears; the sender's wallet requests one at the moment of payment."
        ],
        "ul": [
          "<b>Never reuse an expired invoice.</b> The recipient node will reject it.",
          "<b>Check for an in-flight payment before resending.</b> Look for the same payment hash in your wallet history.",
          "<b>Use LNURL-pay or Bolt12 offers</b> to let the sender fetch a fresh invoice automatically.",
          "<b>Keep clocks accurate.</b> A device whose clock is far off can misjudge expiry on both sides."
        ],
        "warn": "A payment that shows 'pending' long after expiry is not necessarily lost; wait for the route to fail back. Do not pay a second invoice for the same order until the first shows FAILED."
      }
    ],
    "faq": [
      {
        "q": "What is the default expiry of a Lightning invoice?",
        "a": "One hour, 3,600 seconds, when the invoice does not specify another value. The expiry is encoded in the BOLT-11 invoice and covered by the recipient's signature, so it cannot be changed."
      },
      {
        "q": "Can an expired Lightning invoice still be paid?",
        "a": "Not as a new payment. The recipient node rejects HTLCs for an invoice past its expiry. A payment that was already in flight before the expiry may still settle if the recipient accepts it."
      },
      {
        "q": "Why did my payment fail after the countdown hit zero?",
        "a": "The sender's wallet waited for the invoice expiry or the route timed out, and the recipient node would not accept the HTLC. Nothing was deducted; get a fresh invoice and try again."
      },
      {
        "q": "Do LNURL-pay and Bolt12 offers expire?",
        "a": "The reusable link or offer itself does not expire in the same way as a BOLT-11 invoice. Each payment generates a fresh invoice under the hood, which is why wallets can just rescan the QR code or re-request payment."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "Lightning channel force close",
        "d": "What happens when a channel closes unilaterally on chain."
      },
      {
        "h": "/qa/crypto-btc-ln-inbound-liquidity-receive.html",
        "t": "Lightning inbound liquidity",
        "d": "Why a node with channels may still be unable to receive."
      },
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "Lightning watchtowers",
        "d": "How an old channel state is caught while your node is offline."
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-watchtower-justice-transaction",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "What is a Lightning watchtower, and what happens if my node is offline when a channel is closed?",
    "shortQ": "A watchtower watches the blockchain for old channel states on your behalf and, if your peer broadcasts a revoked commitment, submits a justice transaction that sweeps the channel's funds using the revocation key within the to_self_delay window before the peer can spend them",
    "title": "Lightning Watchtowers and the Justice Transaction | AutoCat",
    "desc": "A Lightning watchtower watches for a revoked channel state being broadcast while your node is offline and submits a justice transaction within the CSV delay to claim the peer's funds.",
    "keywords": "lightning watchtower, justice transaction lightning, revoked commitment transaction, to_self_delay csv, lnd watchtower, lightning channel breach, eye of satoshi",
    "lede": "In Lightning, a channel's latest state is just a pair of signatures on a commitment transaction. Either side can broadcast an old commitment the other party has already revoked. To make that unprofitable, the protocol gives the honest party a window to punish the cheater with a justice transaction; a watchtower is a third party that watches for the cheat while your node is offline.",
    "short": [
      {
        "b": "A revoked state is a trap for the cheater.",
        "t": "If a peer broadcasts an old commitment, you hold the revocation secret that lets you sweep all the channel funds after a delay."
      },
      {
        "b": "The delay is the to_self_delay CSV.",
        "t": "The cheater's output is locked for a number of blocks before it can be spent, which is your window to react."
      },
      {
        "b": "A watchtower watches and punishes for you.",
        "t": "It receives encrypted data about your channels and, if it sees an old state on chain, broadcasts the justice transaction."
      }
    ],
    "blocks": [
      {
        "h": "How a breach works",
        "p": [
          "Each time a channel payment changes the balance, the two nodes exchange new commitment signatures and reveal the revocation secret for the previous commitment. The old commitment becomes invalid to broadcast but stays valid to the Bitcoin network until the honest side uses the secret. If a dishonest peer broadcasts that old state, the honest side has a limited number of blocks — the CSV delay the honest node set when the channel opened, typically 140 to 1,000 blocks — to spend the cheater's output with the revocation key.",
          "If the honest node is offline for the whole delay, the cheater can wait out the timelock and spend the revoked state as if it were current. On-chain monitoring is therefore part of running a node; a watchtower is what lets you go offline without leaving that window open."
        ],
        "table": {
          "head": [
            "Event",
            "What goes on chain",
            "Who can spend what"
          ],
          "rows": [
            [
              "Cooperative close",
              "A single settlement transaction",
              "Each side gets its balance immediately"
            ],
            [
              "Honest unilateral close",
              "Current commitment",
              "Your balance after the CSV delay; peer's immediately"
            ],
            [
              "Revoked commitment broadcast",
              "Old commitment",
              "Peer waits out the delay; you can sweep everything with the revocation key"
            ],
            [
              "Justice transaction sent in time",
              "Penalty sweep",
              "You take the whole channel capacity, minus fees"
            ],
            [
              "No reaction during the delay",
              "Peer's time-locked spend",
              "Peer takes the revoked balance"
            ]
          ]
        }
      },
      {
        "h": "What the watchtower can and cannot do",
        "p": [
          "A watchtower stores encrypted channel data that you upload when a channel state changes. It cannot read your balances or keys; it can only detect a transaction matching a stored commitment and decrypt the data needed to build the penalty transaction if the revocation case arises. It does not need to be trusted with funds — the worst a lazy or offline tower can do is fail to act, and the worst a malicious one can do is learn that a channel closed on chain, not steal the funds.",
          "LND includes a watchtower client and server, and there are independent services such as Eye of Satoshi. If you run a watchtower, it needs a full Bitcoin node and an always-on connection; it cannot recover funds that were already spent before the justice transaction confirms."
        ],
        "code": {
          "lines": [
            "# LND watchtower client:",
            "lncli wtclient add <tower_pubkey>@<host>:<port>",
            "lncli wtclient towers",
            "lncli wtclient stats",
            "",
            "# what happens on a breach:",
            "#   1. tower sees a commitment tx matching a stored channel state",
            "#   2. checks the commitment is revoked (has a revocation secret)",
            "#   3. broadcasts a penalty tx spending the cheater's output",
            "#      with the revocation key inside the CSV window",
            "#   4. sweeps the full channel balance to your wallet address",
            "",
            "# the CSV delay is chosen by the honest party at channel open;",
            "# typical LND default: 144 blocks; CLN default: 144 blocks"
          ]
        }
      },
      {
        "h": "Protecting a self-hosted node without a watchtower",
        "p": [
          "If you do not use a watchtower, your node must be online and synced to the chain during every block in which a channel is at risk. A laptop that sleeps overnight is not enough for a channel with a meaningful balance. A small always-on device such as a Raspberry Pi or a VPS with a Bitcoin full node is the usual setup, and a watchtower is the backup for when that device fails.",
          "A second protection is to keep channels small relative to the amount you are willing to lose if your node is offline at the wrong moment. For a wallet used occasionally, a custodial or LSP-backed wallet that handles monitoring for you is simpler than self-hosting."
        ],
        "ul": [
          "<b>Register a watchtower before you go offline.</b> It only knows channel states uploaded to it.",
          "<b>Keep your node synced.</b> A watchtower is a backup, not a replacement for a working node.",
          "<b>Do not lower the CSV delay for convenience.</b> The delay is your reaction window.",
          "<b>Check wtclient stats after a channel close.</b> Confirm the tower did not report a failure."
        ],
        "warn": "A watchtower cannot stop a breach before it is broadcast; it only reacts to it. The safety of a Lightning channel always depends on someone watching the chain within the delay window."
      }
    ],
    "faq": [
      {
        "q": "What is a justice transaction in Lightning?",
        "a": "It is the penalty transaction that spends a cheating peer's revoked commitment output using the revocation secret during the CSV delay. If broadcast in time, it gives the honest party the whole channel balance."
      },
      {
        "q": "Can a watchtower steal my funds?",
        "a": "No. It holds encrypted channel data and only has the information needed to build the penalty transaction for a revoked state. It cannot spend your current channels or take funds from a normal close."
      },
      {
        "q": "What happens if my node is offline when my peer closes honestly with the current state?",
        "a": "Nothing is lost. The current commitment is valid, your balance is locked by the CSV delay and you can sweep it when you come back online, as long as you return before the delay ends."
      },
      {
        "q": "How long is the CSV delay on a Lightning channel?",
        "a": "It is chosen by the honest node when the channel opens and is enforced on the commitment transaction. LND and Core Lightning commonly default to 144 blocks, about a day, but the value can differ per peer and wallet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "Lightning channel force close",
        "d": "What happens to your balance when a channel is closed unilaterally."
      },
      {
        "h": "/qa/crypto-btc-ln-channel-reserve-balance.html",
        "t": "Lightning channel reserve",
        "d": "Why a reserve stays locked in every channel commitment."
      },
      {
        "h": "/qa/crypto-btc-ln-invoice-expired-not-paid.html",
        "t": "Lightning invoice expired",
        "d": "What an expiry does to an unpaid Lightning invoice."
      }
    ]
  },
  {
    "slug": "crypto-btc-mempool-fee-tiers-sat-vb",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Fees",
    "question": "How do I read Bitcoin mempool fee estimates in sat/vB and choose a confirmation target?",
    "shortQ": "Bitcoin fee estimators report satoshis per virtual byte for a confirmation target such as next block, half an hour, an hour or economy; pick the tier whose target matches when the payment must land, remembering that a block holds at most 1 million virtual bytes of transaction weight",
    "title": "Bitcoin Fee Rates: sat/vB and Confirmation Targets | AutoCat",
    "desc": "Bitcoin fee estimates are sat/vB for a confirmation target. A block holds up to 1 million vbytes; picking a faster tier pays more per vbyte and raises the chance of landing in the next block.",
    "keywords": "bitcoin fee estimate sat/vb, bitcoin mempool fee tiers, bitcoin next block fee, bitcoin fee estimator, sat vbyte, bitcoin block weight 4 million, bitcoin fee target",
    "lede": "Bitcoin has no fixed fee. The fee you pay is a rate in satoshis per virtual byte, and a miner chooses transactions by that rate. Fee estimators look at the mempool — the pool of unconfirmed transactions — and quote the rate that has been clearing each target, from the next block to a few hours out.",
    "short": [
      {
        "b": "sat/vB is a rate, not a total.",
        "t": "Your fee is the rate multiplied by the transaction's virtual size, which depends on how many inputs and outputs it has."
      },
      {
        "b": "A block holds about 1 million vbytes.",
        "t": "The block weight limit is 4 million weight units; a virtual byte is 4 weight units, so the block can fit roughly 1 million vbytes of transactions."
      },
      {
        "b": "Match the tier to the deadline.",
        "t": "Use the next-block tier for an urgent payment and the economy tier when the transaction can wait for a quiet block."
      }
    ],
    "blocks": [
      {
        "h": "What sat/vB means and how a block fills",
        "p": [
          "A virtual byte weights the legacy part of a transaction four times as much as the witness part. The fee rate in sat/vB is the number every explorer shows, and the fee equals rate times virtual size. A 140-vbyte native SegWit transaction at 10 sat/vB pays 1,400 sats. The same transaction at 30 sat/vB pays 4,200 sats.",
          "Miners fill a block with the highest fee-rate transactions first until the block is full. A mempool explorer lists the current block boundaries and the rate needed to enter each of the next several blocks. When the mempool is empty, the cheapest rate is bounded only by the node's minimum relay fee, usually 1 sat/vB."
        ],
        "table": {
          "head": [
            "Tier in a wallet",
            "Typical target",
            "When to choose it"
          ],
          "rows": [
            [
              "Fastest / next block",
              "1 block, about 10 minutes",
              "Time-sensitive payment; withdrawal deadline"
            ],
            [
              "Half hour",
              "2 to 3 blocks",
              "Normal payment that should land soon"
            ],
            [
              "Hour / economy",
              "about 6 blocks",
              "Non-urgent send, consolidation, small payment"
            ],
            [
              "Batch / low priority",
              "12 to 144 blocks",
              "No deadline; a quiet mempool day"
            ],
            [
              "Minimum relay",
              "1 sat/vB",
              "Only when the mempool is nearly empty"
            ]
          ]
        }
      },
      {
        "h": "Reading the mempool and the estimator",
        "p": [
          "Bitcoin Core's wallet uses <code>estimatesmartfee</code>, which samples recent blocks and returns a fee rate for a target block count. Wallets often pre-select one of a few tiers from it. Public explorers such as mempool.space show a live chart of the mempool in vbytes and the rate at the boundary of the next block, plus the fee projection for an hour or a day from current data.",
          "An estimate is a forecast, not a guarantee. A sudden spike — an inscription mint, a large exchange payout, a congested weekend — can raise the next-block rate while your transaction waits. If you need certainty, add a margin to the estimate, or use replace-by-fee so you can bump the fee later if it lags."
        ],
        "code": {
          "lines": [
            "# bitcoin-cli fee estimate in BTC per kilobyte:",
            "bitcoin-cli estimatesmartfee 6",
            "# { \"feerate\": 0.00010000, \"blocks\": 6 }",
            "# 0.00010000 BTC/kB = 10,000 sat / 1,000 vB = 10 sat/vB",
            "",
            "# mempool.space recommended fees (sat/vB):",
            "curl -s https://mempool.space/api/v1/fees/recommended | jq",
            "# {",
            "#   \"fastestFee\": 12,",
            "#   \"halfHourFee\": 8,",
            "#   \"hourFee\": 5,",
            "#   \"economyFee\": 3,",
            "#   \"minimumFee\": 1",
            "# }",
            "",
            "# total fee = rate x vsize (140 vB for a simple native SegWit send):",
            "#   12 sat/vB x 140 vB = 1,680 sat"
          ]
        }
      },
      {
        "h": "When to overpay, when to wait",
        "p": [
          "For an exchange withdrawal or a purchase with a deadline, paying the next-block rate avoids a stuck transaction and a support ticket. For a consolidation or a payment that can wait a day, a low rate is usually fine and much cheaper. Paying the fastest rate for something non-urgent wastes sats; paying the economy rate for an urgent payment can cost more in time than the fee you saved.",
          "Check whether the recipient's exchange requires a minimum number of confirmations before crediting. A deposit that arrives on a Saturday evening at a low fee may sit unconfirmed until Monday, and no amount of support messages will speed it up. A fee bump or CPFP after the fact costs the post-spike rate anyway, so the estimate up front is usually the cheapest choice."
        ],
        "ul": [
          "<b>Check the mempool chart first.</b> A fee tier is only meaningful against current blocks.",
          "<b>Add a small margin for urgent payments.</b> Estimates can move before your transaction reaches a miner.",
          "<b>Use RBF for anything you might bump.</b> Keep an input at sequence 0xfffffffd.",
          "<b>Do not send below 1 sat/vB.</b> Nodes will not relay it unless the mempool minimum falls below that."
        ],
        "warn": "A very high fee shown by a wallet is not automatically an error, but a very high fee on a small payment is usually a wallet using a leftover high rate or a transaction with many inputs. Check the vbytes before you confirm."
      }
    ],
    "faq": [
      {
        "q": "What is a normal Bitcoin fee rate in sat/vB?",
        "a": "It changes by the hour. On an empty mempool it sits at 1 to 2 sat/vB; in a busy week it can be tens of sat/vB for the next block. Always read the current estimate rather than a number from memory."
      },
      {
        "q": "How much is a 1 sat/vB fee in dollars?",
        "a": "Multiply the transaction's virtual size by 1 sat/vB to get the total sats, then convert with the current BTC price. A 140-vbyte send at 1 sat/vB costs 140 sats, a very small amount."
      },
      {
        "q": "Why is my transaction's fee higher than the rate times the size I expected?",
        "a": "The transaction probably has more inputs or larger outputs than a simple send. Each native SegWit input is about 68 vbytes; a transaction that spends ten UTXOs is about seven times the size of one that spends one."
      },
      {
        "q": "What happens if I send a transaction with a fee below the minimum relay fee?",
        "a": "Nodes on the network will not relay it, so it never enters the mempool and the wallet reports an error such as min relay fee not met. Raise the fee to at least the node's relay minimum, usually 1 sat/vB."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-exodus-wallet-high-btc-fee.html",
        "t": "Why a Bitcoin fee is quoted so high",
        "d": "How fee rate and transaction size combine into the fee shown."
      },
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck unconfirmed",
        "d": "What a low rate does when the mempool grows."
      },
      {
        "h": "/qa/crypto-bitcoin-min-relay-fee-not-met.html",
        "t": "Bitcoin min relay fee not met",
        "d": "Why a transaction below the relay minimum never leaves."
      }
    ]
  },
  {
    "slug": "crypto-btc-confirmations-reorg-depth",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Confirmations",
    "question": "How many Bitcoin confirmations are safe, and what happens to my deposit in a chain reorg?",
    "shortQ": "Six confirmations is the usual guidance for a large payment and one is common for small ones, but an exchange sets its own credit threshold; a reorg only replaces the newest blocks, so each confirmation buries a transaction deeper and makes reversal progressively harder",
    "title": "Bitcoin Confirmations, Reorgs and Finality Depth | AutoCat",
    "desc": "Six confirmations is the usual rule of thumb for a large Bitcoin payment and one for small ones, but exchanges set their own. A reorg reverses only the newest blocks, so depth is your finality.",
    "keywords": "bitcoin confirmations safe, bitcoin reorg, how many confirmations, bitcoin block reorg depth, bitcoin finality, coinbase maturity 100 blocks, bitcoin deposit pending confirmations",
    "lede": "Bitcoin has no finality gadget. A transaction is final when enough blocks have been built on top of it that reversing it costs more than anyone would gain. A chain reorg happens when nodes switch to a different branch with more accumulated work; only the most recent blocks are at real risk, and confirmations measure how deep your transaction sits.",
    "short": [
      {
        "b": "A confirmation is one block on top.",
        "t": "Included in block N is one confirmation; each later block adds one, and the transaction is buried deeper."
      },
      {
        "b": "A reorg replaces the newest blocks.",
        "t": "If two miners find a block at the same height, one wins and the other's block is replaced. Deep reorgs are possible but economically hard."
      },
      {
        "b": "Thresholds belong to the service.",
        "t": "Exchanges set their own confirmation counts — often 1 to 3 for Bitcoin and up to 6 or more for large sums — before they credit a deposit."
      }
    ],
    "blocks": [
      {
        "h": "Confirmations, depth and probability",
        "p": [
          "When a transaction is first mined in a block, it has one confirmation. If the next block is mined on top of it, it has two. A reorg of depth one replaces only the latest block; a reorg of depth two replaces the last two. The probability that a transaction will be reversed falls quickly with depth, which is why one confirmation is used for coffee-sized payments and six for a house.",
          "The coinbase transaction in a block is different: the subsidy and fees cannot be spent until 100 blocks have been mined on top of it. That is the protocol's coinbase maturity rule, separate from the confirmation count an exchange applies to a customer's deposit."
        ],
        "table": {
          "head": [
            "Payment size",
            "Typical confirmation wait",
            "Why"
          ],
          "rows": [
            [
              "Small retail purchase",
              "0 to 1 confirmation",
              "The fraud effort is not worth the amount"
            ],
            [
              "Exchange deposit small",
              "1 to 2 confirmations",
              "Exchange policy; reorg risk low"
            ],
            [
              "Exchange deposit large",
              "3 to 6 confirmations",
              "Higher value, more margin against a reorg"
            ],
            [
              "Settlement between institutions",
              "6 confirmations",
              "The long-standing rule of thumb"
            ],
            [
              "Coinbase reward",
              "100 blocks",
              "Protocol rule for minted coins"
            ]
          ]
        }
      },
      {
        "h": "What a reorg looks like on chain",
        "p": [
          "A reorg occurs when a competing chain has more accumulated proof of work and other nodes adopt it. Transactions from the abandoned blocks that are still in mempools are usually re-mined on the new branch in the next block or two, so a single-block reorg may barely delay a payment. A conflicting transaction can replace the old one if the sender signs it.",
          "A deep reorg of several blocks is rare on Bitcoin because it requires a competing chain with more work. Public nodes and explorers will show a transaction's block height change if it is re-mined. For most users the practical outcome is that a deposit takes a few more minutes, not that it disappears."
        ],
        "code": {
          "lines": [
            "# check confirmations of a transaction:",
            "bitcoin-cli gettransaction <txid> | jq '.confirmations, .blockheight'",
            "",
            "# block height the tx was mined in vs current tip:",
            "tip=$(bitcoin-cli getblockcount)",
            "confirmations = tip - blockheight + 1",
            "",
            "# example:",
            "#   tx mined in block 872,345",
            "#   current tip 872,350  ->  6 confirmations",
            "",
            "# coinbase maturity (subsidy / fees from mining):",
            "#   100 blocks before spendable"
          ]
        }
      },
      {
        "h": "Why coinbase outputs need 100 blocks",
        "p": [
          "A block's reward is created out of nothing by the miner. If the block is later orphaned by a reorg, the reward would be created twice or lose its backing. The rule that coinbase outputs cannot be spent until 100 confirmations gives the network time to settle which chain is canonical and keeps newly minted coins from being spent on a competing branch.",
          "This is only about miners spending their reward. A customer deposit credited by an exchange follows the exchange's threshold, and a wallet receiving Bitcoin can spend the unconfirmed UTXO immediately if the wallet allows it, at its own risk."
        ],
        "ul": [
          "<b>Wait for the confirmations your amount deserves.</b> Six for a large payment is still reasonable.",
          "<b>Read the exchange's stated requirement.</b> A deposit is credited when its threshold is met, not before.",
          "<b>Do not panic at one-block changes.</b> A re-mined transaction usually confirms again within minutes.",
          "<b>Coinbase rewards are special.</b> They are locked for 100 blocks by consensus."
        ],
        "warn": "A transaction with 0 confirmations can still be replaced or dropped. Treat a zero-confirmation payment as a promise, not as settled value."
      }
    ],
    "faq": [
      {
        "q": "How many Bitcoin confirmations are safe for a large payment?",
        "a": "Six confirmations is the widely cited rule of thumb for a settlement or a large payment, and many exchanges use three to six depending on the amount. The more value at stake, the more confirmations are worth waiting for."
      },
      {
        "q": "Can a confirmed Bitcoin transaction be reversed?",
        "a": "Only by a reorg that replaces the block it is in with a longer chain. One or two blocks have been reorged occasionally; deep reorgs are extremely rare on Bitcoin and become more expensive exponentially with depth."
      },
      {
        "q": "What happens to my transaction during a reorg?",
        "a": "If it was only in an orphaned block, it returns to the mempool and is usually mined again in the next block or two. Its txid stays the same unless the sender replaces it with a conflicting transaction."
      },
      {
        "q": "Why does my exchange require 100 confirmations for some coins?",
        "a": "For a normal Bitcoin deposit exchanges require far fewer. One hundred blocks is the Bitcoin protocol's coinbase maturity rule for newly minted coins, and some services apply long waits to unusual deposits or to mining payouts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck unconfirmed",
        "d": "What keeps a transaction from getting its first confirmation."
      },
      {
        "h": "/qa/crypto-bitcoin-insufficient-funds-unconfirmed-utxo.html",
        "t": "Bitcoin insufficient funds with a balance",
        "d": "Why an unconfirmed deposit cannot be spent right away."
      },
      {
        "h": "/qa/crypto-bitcoin-core-wallet-not-loaded-rescan.html",
        "t": "Bitcoin Core wallet not loaded or rescan",
        "d": "Why a node wallet can miss a confirmed transaction until rescanned."
      }
    ]
  },
  {
    "slug": "crypto-btc-multisig-2of3-recovery",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Multisig",
    "question": "How does a 2-of-3 Bitcoin multisig work, and how do I recover the funds if one key is lost?",
    "shortQ": "A 2-of-3 multisig address is a script that requires signatures from two of three keys to spend; each key can live on a separate device, and recovery needs two seeds plus the multisig descriptor or the three xpubs so a wallet can rebuild the same script and redeem the funds",
    "title": "Bitcoin 2-of-3 Multisig: Setup and Recovery | AutoCat",
    "desc": "A 2-of-3 Bitcoin multisig requires two of three keys to spend. Back up the descriptor and two seeds; without the descriptor a seed alone cannot rebuild the multisig address.",
    "keywords": "bitcoin 2 of 3 multisig, multisig seed recovery, bitcoin multisig descriptor backup, xpub multisig, p2wsh multisig address, sparrow multisig wallet, bitcoin multisig one key lost",
    "lede": "A 2-of-3 multisig replaces one private key with a policy: any two of three keys can spend, one key alone cannot. It removes the single point of failure of a seed phrase while adding a new one — the wallet configuration — because the address depends on all three public keys and the order they are listed in.",
    "short": [
      {
        "b": "Two keys out of three are required.",
        "t": "The address is a P2WSH script containing three public keys and a check that two valid signatures are supplied."
      },
      {
        "b": "Losing one key does not lose the funds.",
        "t": "Any two remaining keys can sign a spend and sweep the balance to a new wallet."
      },
      {
        "b": "The descriptor is part of the backup.",
        "t": "A seed alone cannot rebuild the multisig address; you also need the other xpubs and the order of the keys."
      }
    ],
    "blocks": [
      {
        "h": "How a 2-of-3 policy is built",
        "p": [
          "Each cosigner has its own seed and derives an extended public key (xpub or zpub) at a BIP-84, BIP-48 or BIP-86 path. A multisig wallet combines the three xpubs in a fixed order into a script: <code>OP_2 &lt;pubkey1&gt; &lt;pubkey2&gt; &lt;pubkey3&gt; OP_3 OP_CHECKMULTISIG</code>, or a miniscript policy with a descriptor. The address commits to that script, so changing a key or its position changes the address.",
          "The wallet also stores a descriptor that records the three xpubs and the derivation path. Hardware wallets, Sparrow, Nunchuk and Bitcoin Core all work with descriptors, and that descriptor is what makes recovery deterministic rather than a guess."
        ],
        "table": {
          "head": [
            "Item",
            "Why it matters",
            "Where it lives"
          ],
          "rows": [
            [
              "Seed phrase of each cosigner",
              "Recovers a cosigner's private key and xpub",
              "Each signer's own backup"
            ],
            [
              "Descriptor or xpubs",
              "Rebuilds the exact multisig script and address",
              "Every cosigner should keep a copy"
            ],
            [
              "Derivation path",
              "Tells the wallet which account branch the xpubs came from",
              "In the descriptor and wallet file"
            ],
            [
              "Wallet software",
              "Reads the descriptor and constructs transactions",
              "Any descriptor-capable wallet"
            ],
            [
              "One used address",
              "Lets you find the wallet on chain if you lost the descriptor",
              "Block explorer or paper record"
            ]
          ]
        }
      },
      {
        "h": "What you must back up to recover",
        "p": [
          "A common mistake is to back up only the three seeds. With two seeds in hand you still cannot derive the multisig address without the third xpub and the order of the keys. Back up the descriptor or, at minimum, all three xpubs plus the policy and derivation path, with each seed in a separate place.",
          "A descriptor looks like a <code>wsh(sortedmulti(2,...))</code> or an explicit multi script with xpub fragments. Storing it on paper with the seeds is fine because the descriptor contains only public keys and cannot spend anything. It does reveal your wallet's history, so keep it as carefully as the seeds."
        ],
        "code": {
          "lines": [
            "# a P2WSH 2-of-3 descriptor (conceptual form):",
            "wsh(multi(2,",
            "  [fingerprint1/84h/0h/0h]xpub6.../0/*,",
            "  [fingerprint2/84h/0h/0h]xpub6.../0/*,",
            "  [fingerprint3/84h/0h/0h]xpub6.../0/*",
            "))",
            "",
            "# recovery steps with two seeds and three xpubs:",
            "#  1. import the descriptor into Sparrow or Nunchuk",
            "#  2. restore the two seeds onto two signers",
            "#  3. the wallet re-derives the same addresses",
            "#  4. build a sweep transaction to a new single-sig wallet",
            "#  5. sign with signer one and signer two (PSBT)",
            "",
            "# one lost seed: the two remaining keys sign; the lost key",
            "# is not needed and no third key can spend alone"
          ]
        }
      },
      {
        "h": "Recovery walkthrough when a key is lost",
        "p": [
          "If one device or seed is lost, the two remaining signers can spend. Do not wait: the lost key might be found by someone else. Import the descriptor into a wallet that supports multisig, connect the two remaining signers, and send the entire balance to a fresh wallet — preferably a new multisig with a new key replacing the lost one.",
          "If a device is lost but the seed is backed up, you can restore the key on a replacement device instead of sweeping. Either way, confirm the restored wallet derives the same first address that received funds. If it does not, the descriptor, key order or derivation path is wrong; do not send funds to a best guess."
        ],
        "ul": [
          "<b>Back up the descriptor with every seed.</b> Any two seeds plus the descriptor can recover.",
          "<b>Test recovery before you fund it.</b> Sign a small test transaction with two signers first.",
          "<b>Keep keys in separate places.</b> Three keys in one drawer is one point of failure.",
          "<b>Replace a compromised key, do not just ignore it.</b> Sweep to a new policy."
        ],
        "warn": "A multisig wallet that only shows a normal seed backup screen may be hiding the descriptor. Before moving real funds, find where the wallet stores the descriptor and make sure you have it."
      }
    ],
    "faq": [
      {
        "q": "Can I recover a 2-of-3 multisig with only one seed?",
        "a": "No. One key cannot sign a 2-of-3 spend, and one seed alone cannot even recover the address without the descriptor. You need two seeds plus the descriptor or xpub list to rebuild the wallet."
      },
      {
        "q": "What happens if one hardware wallet is lost?",
        "a": "The funds are safe. The two remaining keys can sign a transaction that sweeps the balance to a new wallet, and you can replace the lost key in a new multisig configuration."
      },
      {
        "q": "Does the order of the keys in a multisig matter?",
        "a": "Yes. The address commits to the script, and the script lists the keys in a specific order. Recovery with the same keys in a different order produces a different address and looks empty."
      },
      {
        "q": "Is multisig available for Taproot?",
        "a": "Yes. A Taproot multisig can use script-path spends with a MuSig2 or script policy; descriptor-capable wallets can build those policies, though support is newer and the descriptor backup matters just as much."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sparrow-wallet-psbt-multisig-error.html",
        "t": "Sparrow Wallet PSBT multisig error",
        "d": "Why a multisig PSBT fails to finalize or broadcast."
      },
      {
        "h": "/qa/crypto-btc-psbt-partially-signed-explained.html",
        "t": "Bitcoin PSBT explained",
        "d": "How two or more signers pass one transaction between devices."
      },
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing, defined",
        "d": "What a hardware signer may not be able to display."
      }
    ]
  },
  {
    "slug": "crypto-btc-zero-conf-double-spend-risk",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Zero-conf",
    "question": "Why is accepting a zero-confirmation Bitcoin payment risky, and how does a double spend work?",
    "shortQ": "A zero-confirmation payment is only an unconfirmed transaction in the mempool: the sender can broadcast a conflicting transaction that pays themselves or pays a higher fee instead, so without a confirmation or a payment channel the merchant has no guarantee the money will not disappear",
    "title": "Bitcoin Zero-Conf Payments and Double-Spend Risk | AutoCat",
    "desc": "A zero-confirmation Bitcoin payment is not settled until it is mined. The sender can replace it with a conflicting transaction, which is why merchants cap zero-conf payments or require confirmations.",
    "keywords": "bitcoin zero confirmation, bitcoin double spend, 0 conf bitcoin payment, replace by fee double spend, bitcoin unconfirmed payment risk, bitcoin merchant confirmations, full rbf",
    "lede": "A merchant who hands over goods when a Bitcoin transaction appears in the mempool is trusting that it will confirm. Nothing in Bitcoin forces an unconfirmed transaction to be mined. The sender can spend the same UTXO again in a different transaction, and whichever one a miner includes first wins.",
    "short": [
      {
        "b": "Zero-conf is unconfirmed.",
        "t": "The transaction exists only in mempools until a miner includes it in a block."
      },
      {
        "b": "A double spend is a conflicting transaction.",
        "t": "The sender signs a second transaction spending the same UTXO, often to their own address, and broadcasts it."
      },
      {
        "b": "Miners decide which one counts.",
        "t": "The first valid transaction mined in a block wins; the other is rejected as a double spend. A higher fee or the sender's direct connection to miners can tilt it."
      }
    ],
    "blocks": [
      {
        "h": "What zero-conf actually means",
        "p": [
          "When you send Bitcoin, your wallet broadcasts a signed transaction that spends one or more UTXOs. Nodes check the signature and balance and keep it in the mempool. The recipient's wallet shows it immediately with zero confirmations. Until a miner puts it in a block, it can be replaced by another transaction that spends the same UTXO or dropped if the fee is too low.",
          "Most wallets signal replace-by-fee by default, which explicitly authorises a replacement. Even without the signal, a miner could include a conflicting transaction, and after Bitcoin Core's mempool policy changes, full RBF nodes will relay a replacement for any transaction. A merchant watching only their own node may never see the replacement come in first."
        ],
        "table": {
          "head": [
            "Stage",
            "Merchant sees",
            "Reversal risk"
          ],
          "rows": [
            [
              "0 confirmations (mempool)",
              "Transaction visible",
              "Real: double spend or replacement possible"
            ],
            [
              "1 confirmation",
              "Mined in one block",
              "Very low; a one-block reorg or competing chain is needed"
            ],
            [
              "3 confirmations",
              "Buried three blocks",
              "Rare"
            ],
            [
              "6 confirmations",
              "Buried six blocks",
              "Practical finality for most amounts"
            ],
            [
              "Lightning payment settled",
              "HTLC preimage released",
              "No on-chain reconfirmation needed"
            ]
          ]
        }
      },
      {
        "h": "How a double spend is attempted",
        "p": [
          "In the simplest attack, the sender broadcasts a payment to the merchant and a conflicting transaction paying themselves back to a different address, with a higher fee or a direct connection to a mining pool. If the self-paying transaction is mined first, the merchant's payment never confirms and the goods are gone. In a simpler still version, the sender pays with a replaceable transaction and simply replaces it before it confirms.",
          "A less common attack is a race directly against the merchant's node: the attacker wants the merchant's node to see the good transaction first long enough to release the goods, while the mining pools see only the bad one. Payment processors that monitor many nodes and mempool replacements make this harder, but only confirmations remove the risk."
        ],
        "code": {
          "lines": [
            "# two conflicting transactions spend the same UTXO:",
            "#",
            "# tx A (to merchant):   input  = txid_prev:0  ->  output merchant 0.010 BTC",
            "# tx B (double spend):  input  = txid_prev:0  ->  output attacker 0.0099 BTC",
            "#                       (same UTXO, both signed by the same key)",
            "#",
            "# a node accepts the first it sees; a miner accepts the one",
            "# that pays more fee into their block",
            "#",
            "# replace-by-fee replacement (BIP-125):",
            "#   input sequence < 0xfffffffe signals replacement allowed",
            "#   replacement must pay a higher fee rate and an absolute fee",
            "bitcoin-cli getmempoolentry <txid> | jq '.fees, .ancestorsize'"
          ]
        }
      },
      {
        "h": "How merchants reduce the risk",
        "p": [
          "Accept zero-conf only for small amounts where the fraud loss is less than the cost of asking for one confirmation. Many point-of-sale setups use Lightning or a custodial wallet that holds the invoice until settled, because Lightning settles in seconds and cannot be double-spent once the preimage is released.",
          "For larger amounts, wait for the exchange's usual confirmation count. Watch for replace-by-fee signals, and check that the transaction is not spending unconfirmed inputs that could themselves be replaced away. A wallet that shows only its own node's view is weaker than one that checks the public mempool too."
        ],
        "ul": [
          "<b>Set a zero-conf limit.</b> A small cap like a few dollars makes the attack unprofitable.",
          "<b>Prefer Lightning for in-person payments.</b> A settled HTLC is final.",
          "<b>Do not accept transactions with unconfirmed parents.</b> The whole chain can be pulled away.",
          "<b>Watch for RBF signals.</b> A sequence below 0xfffffffe is an open invitation to replace."
        ],
        "warn": "A screenshot, a transaction ID or a 'pending' status is not payment. The only evidence is a confirmed transaction or a settled Lightning payment."
      }
    ],
    "faq": [
      {
        "q": "Can a Bitcoin double spend happen after one confirmation?",
        "a": "Only if the block containing the transaction is reorged away. That is rare and gets harder with each additional block. A double spend is normally a zero-confirmation risk."
      },
      {
        "q": "Does replace-by-fee allow a sender to double spend?",
        "a": "RBF allows replacing an unconfirmed transaction with another that pays a higher fee, and the replacement can pay a different recipient. That is why a zero-conf RBF-signalling payment is easy to reverse."
      },
      {
        "q": "Is Lightning safe from double spends?",
        "a": "A settled Lightning payment releases the preimage so the recipient can claim the funds, and cannot be reversed by a mempool double spend. Closing channels on chain still has confirmation considerations for the final settlement."
      },
      {
        "q": "How long does one confirmation take?",
        "a": "On average about 10 minutes per block, but blocks vary and a low fee may wait several blocks. A merchant should base the wait on the fee rate and the current mempool, not on the average."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-transaction-stuck-unconfirmed.html",
        "t": "Why a Bitcoin transaction is stuck unconfirmed",
        "d": "What a mempool backlog does to confirmation time."
      },
      {
        "h": "/qa/crypto-btc-rbf-replace-by-fee-stuck.html",
        "t": "Bitcoin RBF for a stuck transaction",
        "d": "How replace-by-fee changes an unconfirmed transaction."
      },
      {
        "h": "/qa/crypto-btc-cpfp-child-pays-for-parent.html",
        "t": "Bitcoin CPFP explained",
        "d": "How a child transaction can push a stuck parent into a block."
      }
    ]
  },
  {
    "slug": "crypto-btc-bip32-derivation-path-wallets",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Wallets",
    "question": "What are the m/44', m/49', m/84' and m/86' derivation paths, and why does the path change my address?",
    "shortQ": "A BIP-32 derivation path is the route from a master seed to a specific key: 44' is legacy P2PKH, 49' is wrapped SegWit P2SH, 84' is native SegWit P2WPKH and 86' is Taproot; the same seed restored with a different path produces a completely different set of addresses",
    "title": "Bitcoin Derivation Paths: BIP-44, 49, 84 and 86 | AutoCat",
    "desc": "A derivation path tells a Bitcoin wallet which branch of a seed to use. m/44' is legacy, m/49' wrapped SegWit, m/84' native SegWit and m/86' Taproot; the wrong path restores an empty wallet.",
    "keywords": "bitcoin derivation path, bip44 bip49 bip84 bip86, bitcoin mnemonic different address, xpub derivation path, bitcoin wallet restore empty, account derivation coin type 0, hardened derivation",
    "lede": "One BIP-39 seed phrase can generate effectively unlimited keys. A derivation path is the instruction that says which of them are your wallet: the purpose code picks the address type, the coin type picks the network, the account picks a branch and the final indexes pick individual addresses. Restore a wallet with the wrong purpose code and you get a valid wallet with zero balance.",
    "short": [
      {
        "b": "The purpose field picks the address type.",
        "t": "44' is legacy P2PKH (1...), 49' is wrapped SegWit (3...), 84' is native SegWit (bc1q...) and 86' is Taproot (bc1p...)."
      },
      {
        "b": "Coin type 0 is Bitcoin mainnet.",
        "t": "The path normally looks like m/purpose'/0'/account'/change/index, with the coin type 0 for Bitcoin."
      },
      {
        "b": "The same seed on the wrong path looks empty.",
        "t": "Keys are deterministic; there is no way to know the right path from the seed alone, so restore the wallet type you originally used."
      }
    ],
    "blocks": [
      {
        "h": "What a derivation path selects",
        "p": [
          "BIP-32 defines hierarchical deterministic keys: one seed derives a master key, and each child is derived from a parent by a hash. A path like <code>m/84'/0'/0'/0/0</code> means: purpose 84 (native SegWit), coin type 0 (Bitcoin), account 0, external chain 0, first address. The apostrophe marks hardened derivation, which prevents a leaked child xpub from exposing the parent.",
          "The purpose numbers were defined by separate BIPs so that a restored wallet knows which script type to generate. BIP-44 is the legacy P2PKH path, BIP-49 wrapped SegWit, BIP-84 native SegWit and BIP-86 Taproot key-path addresses. A wallet that supports all four lets you choose the type and derives from the matching path."
        ],
        "table": {
          "head": [
            "Path",
            "BIP",
            "Address type",
            "Prefix"
          ],
          "rows": [
            [
              "m/44'/0'/0'",
              "BIP-44",
              "Legacy P2PKH",
              "1..."
            ],
            [
              "m/49'/0'/0'",
              "BIP-49",
              "Wrapped SegWit P2SH-P2WPKH",
              "3..."
            ],
            [
              "m/84'/0'/0'",
              "BIP-84",
              "Native SegWit P2WPKH",
              "bc1q..."
            ],
            [
              "m/86'/0'/0'",
              "BIP-86",
              "Taproot P2TR key path",
              "bc1p..."
            ]
          ]
        }
      },
      {
        "h": "Why the same seed gives different addresses in two wallets",
        "p": [
          "Electrum, Sparrow and a hardware wallet can all restore the same 12 or 24 words, but each asks which script type or which derivation path to use. If the original wallet was a legacy Electrum wallet with its own path convention, restoring it in a BIP-84 wallet shows an empty balance. The coins are still on chain under the old path; the new wallet is simply looking at different keys.",
          "Hardware wallets usually expose the account xpub at a path such as <code>m/84'/0'/0'</code>. Watch-only wallets and multisig setups import that xpub together with its path so they derive the same addresses. In a multisig descriptor, the path is written inside the key expression, which is why recovery without the descriptor is so error-prone."
        ],
        "code": {
          "lines": [
            "# BIP-32 path structure:",
            "#   m / purpose' / coin_type' / account' / change / address_index",
            "#",
            "#   purpose:   44 legacy, 49 wrapped segwit, 84 native segwit, 86 taproot",
            "#   coin_type: 0 bitcoin mainnet, 1 bitcoin testnet",
            "#   account:   starts at 0, one per wallet account",
            "#   change:    0 external receive addresses, 1 internal change",
            "#   index:     0, 1, 2 ...",
            "",
            "# examples:",
            "#   m/84'/0'/0'/0/0   first native segwit receive address",
            "#   m/84'/0'/0'/1/0   first native segwit change address",
            "#   m/86'/0'/0'/0/0   first taproot receive address",
            "",
            "# restoring an old wallet:",
            "#   check the wallet's origin type or scan common paths",
            "#   (44, 49, 84, 86) before concluding the seed is empty"
          ]
        }
      },
      {
        "h": "Restoring an old wallet correctly",
        "p": [
          "When a restore shows zero balance, try the script types in order: native SegWit, legacy, wrapped SegWit, Taproot. A gap-limit scan of twenty used or unused addresses finds older wallets that had a few transactions long ago. If the seed came from Electrum, restore it as an Electrum standard wallet using the seed extension and type that match the original.",
          "If the seed was backed up from a multisig wallet, a single-signature restore will always be empty; that wallet needs the descriptor and the other xpubs. And a seed phrase that is valid BIP-39 but has a typo in the checksum word will not restore at all, which is a different failure from the empty-wallet case."
        ],
        "ul": [
          "<b>Note the wallet type when you create it.</b> Write down the purpose and path, not only the seed.",
          "<b>Try the four purpose paths on a restore.</b> One of them owns your old addresses.",
          "<b>Do not panic-send coins to a new address.</b> Confirm the old address appears first.",
          "<b>Multisig needs its descriptor.</b> A single-sig restore will never find it."
        ],
        "warn": "Never type a seed phrase into a website that claims to recover wallets for you. Recovery is done only in offline or official wallet software with the seed staying on your device."
      }
    ],
    "faq": [
      {
        "q": "Why does my seed restore a different address in another wallet?",
        "a": "The wallet is using a different derivation path or script type. A seed generates keys on many paths; 44', 49', 84' and 86' each produce their own address type. Restore with the path the original wallet used."
      },
      {
        "q": "What does the apostrophe in m/84'/0'/0' mean?",
        "a": "It marks hardened derivation. Hardened child keys cannot be derived from a parent extended public key, which protects the parent and sibling keys if a child xpub leaks."
      },
      {
        "q": "Is m/86' the only path for Taproot?",
        "a": "BIP-86 defines m/86'/0'/0' for single-key Taproot wallets and is the common choice. Multisig and script-path Taproot policies use their own descriptors and paths, which is why the descriptor matters."
      },
      {
        "q": "Can a wallet scan all derivation paths automatically?",
        "a": "Some wallets can search several common paths when you restore, and many let you choose the script type manually. A full scan is slower and not every wallet does it, so restore with the right wallet type when you know it."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bip39-mnemonic-checksum-invalid-word.html",
        "t": "BIP-39 checksum invalid word",
        "d": "Why a seed phrase with one wrong word cannot be restored."
      },
      {
        "h": "/qa/crypto-hardware-wallet-fake-tampered-seed.html",
        "t": "Fake or tampered hardware wallet seed",
        "d": "Why a seed generated outside the device is not safe."
      },
      {
        "h": "/qa/crypto-btc-multisig-2of3-recovery.html",
        "t": "Bitcoin 2-of-3 multisig recovery",
        "d": "Why a seed alone cannot restore a multisig wallet."
      }
    ]
  },
  {
    "slug": "crypto-btc-decoderawtransaction-fields",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Scripts",
    "question": "How do I decode a raw Bitcoin transaction and read its inputs, outputs and witness?",
    "shortQ": "bitcoin-cli decoderawtransaction takes a raw transaction hex and prints its version, locktime, inputs with their prevout and sequence, outputs with value and scriptPubKey, and witness stacks, plus the computed txid, wtxid, weight and vsize",
    "title": "Decode a Raw Bitcoin Transaction Field by Field | AutoCat",
    "desc": "decoderawtransaction turns raw Bitcoin hex into version, locktime, vin, vout, witness and the computed txid, wtxid, weight and vsize, so you can verify what a wallet actually signed.",
    "keywords": "bitcoin decoderawtransaction, decode raw bitcoin transaction, bitcoin-cli decoderawtransaction, bitcoin transaction hex fields, bitcoin vsize weight, op_return output, bitcoin scriptsig witness",
    "lede": "A raw Bitcoin transaction is a hex string that wallets and signing devices exchange. Decoding it turns the bytes into the fields a person can check: who is being paid, how much, which previous outputs are spent, what fee is implied and whether any data is embedded. Bitcoin Core's <code>decoderawtransaction</code> does the parsing locally with no network access.",
    "short": [
      {
        "b": "Feed it the raw hex.",
        "t": "Get the hex from a wallet's transaction details, a block explorer's raw view or your own build script."
      },
      {
        "b": "Read vin, vout and witness.",
        "t": "Each input names a previous txid and output index plus its sequence; each output has a value in BTC and a scriptPubKey."
      },
      {
        "b": "Check the derived numbers.",
        "t": "The decoder computes txid, wtxid, weight, vsize and, with the previous outputs, the fee."
      }
    ],
    "blocks": [
      {
        "h": "The fields a decoder prints",
        "p": [
          "The decoded object starts with the txid, hash (wtxid), version, size, vsize and weight. Then <code>locktime</code> appears, and the arrays <code>vin</code> and <code>vout</code>. Each input carries the <code>txid</code> and <code>vout</code> it spends, a <code>scriptSig</code> (empty for native SegWit inputs), the <code>sequence</code> and, for SegWit inputs, a <code>txinwitness</code> array with the signature and public key.",
          "Each output carries a <code>value</code> in BTC and a <code>scriptPubKey</code> object with its <code>asm</code>, <code>hex</code>, <code>type</code> (witness_v0_keyhash for bc1q, witness_v1_taproot for bc1p, scripthash for 3..., pubkeyhash for 1...) and address. An OP_RETURN output has type <code>nulldata</code> and a zero value."
        ],
        "table": {
          "head": [
            "Field",
            "What it tells you"
          ],
          "rows": [
            [
              "txid / hash",
              "Transaction ID and witness transaction ID"
            ],
            [
              "version",
              "Transaction version; v2 enables some newer features"
            ],
            [
              "locktime",
              "Earliest block or time the transaction is valid"
            ],
            [
              "vin[].txid, vout, sequence",
              "Which UTXO is spent and whether RBF is signalled"
            ],
            [
              "vin[].txinwitness",
              "Signature and public key for SegWit inputs"
            ],
            [
              "vout[].value, scriptPubKey",
              "Amount and destination script/address"
            ],
            [
              "weight, vsize",
              "Size used for the fee rate (vsize = weight / 4)"
            ]
          ]
        }
      },
      {
        "h": "Decoding step by step",
        "p": [
          "You can call <code>decoderawtransaction</code> on any Bitcoin Core node without syncing, or use a wallet's own decoder. If you also want the fee, call <code>getrawtransaction</code> with verbose mode or use <code>decodepsbt</code> on an unsigned transaction, which includes the previous outputs needed to compute each input's value.",
          "For a transaction you are about to sign, decoding before signing is the simplest defence against a compromised coordinator or a wallet bug: check that every output address and amount is what you intended and that no unexpected OP_RETURN output or extra input is present."
        ],
        "code": {
          "lines": [
            "$ bitcoin-cli decoderawtransaction 0200000001... ",
            "{",
            "  \"txid\": \"...\",",
            "  \"hash\": \"...\",              // wtxid",
            "  \"version\": 2,",
            "  \"size\": 222,",
            "  \"vsize\": 141,",
            "  \"weight\": 561,",
            "  \"locktime\": 872345,",
            "  \"vin\": [ { \"txid\": \"...\", \"vout\": 0, \"sequence\": 4294967293,",
            "              \"txinwitness\": [\"30...\", \"02...\"] } ],",
            "  \"vout\": [",
            "    { \"value\": 0.01000000,",
            "      \"scriptPubKey\": { \"type\": \"witness_v0_keyhash\",",
            "                        \"address\": \"bc1q...\" } },",
            "    { \"value\": 0.00151234,",
            "      \"scriptPubKey\": { \"type\": \"witness_v0_keyhash\",",
            "                        \"address\": \"bc1q...\" } },",
            "    { \"value\": 0.00000000,",
            "      \"scriptPubKey\": { \"type\": \"nulldata\", \"asm\": \"OP_RETURN ...\" } }",
            "  ]",
            "}"
          ]
        }
      },
      {
        "h": "Checking a transaction before you rely on it",
        "p": [
          "Compare the sum of input values (from the previous outputs) with the sum of output values; the difference is the fee. A fee that is far above the current fee rate can cost you sats, and a fee of zero or below the relay minimum means the transaction will be rejected. The decoder itself does not know input values unless you use <code>getrawtransaction</code> on a node with the transaction index enabled or decode a PSBT.",
          "Check the locktime and sequence values against the defaults you expect, especially after a wallet upgrade. If the transaction spends more inputs than you expected, coin control or a different account may be included; verify the change output returns to your own address."
        ],
        "ul": [
          "<b>Decode before signing, not after.</b> A compromised coordinator can propose a different destination.",
          "<b>Look for unexpected OP_RETURN outputs.</b> They carry arbitrary data, not value.",
          "<b>Confirm the fee.</b> Inputs minus outputs equals the fee the miner receives.",
          "<b>Confirm the change address is yours.</b> Mark it as internal in your wallet when you can."
        ],
        "warn": "A transaction with an input whose value exceeds the outputs by a huge amount is not a windfall; it is a fee. If you see it before broadcast, do not sign."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between decoderawtransaction and getrawtransaction?",
        "a": "decoderawtransaction parses a hex string you already have and needs no node data. getrawtransaction with verbose true fetches the raw transaction by txid from the node and decodes it, which requires the transaction index for old transactions."
      },
      {
        "q": "Why does the decoder not show the fee?",
        "a": "The fee is inputs minus outputs, and the transaction itself does not carry input values. Use getrawtransaction verbose mode on a node that has the previous transactions or decode a PSBT to see input amounts and the fee."
      },
      {
        "q": "What does a nulldata output mean?",
        "a": "It is an OP_RETURN output, used to embed arbitrary data such as a witness commitment, Ordinals data or a Runes Runestone. It holds no spendable value."
      },
      {
        "q": "Why is vsize smaller than size?",
        "a": "SegWit gives witness bytes a discount: they count one weight unit instead of four. The virtual size is weight divided by four, so a transaction with large witness data has a vsize smaller than its byte size."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-btc-txid-vs-wtxid-witness.html",
        "t": "Bitcoin txid vs wtxid",
        "d": "Why the decoder prints both a txid and a wtxid."
      },
      {
        "h": "/qa/crypto-btc-nlocktime-sequence-anti-fee-sniping.html",
        "t": "Bitcoin nLockTime and nSequence",
        "d": "How to read the locktime and sequence fields in a decoded transaction."
      },
      {
        "h": "/cheatsheets/checksums-sha256-cheatsheet.html",
        "t": "SHA-256 checksums cheat sheet",
        "d": "The hash functions behind the decoded identifiers."
      }
    ]
  },
  {
    "slug": "crypto-btc-ln-channel-reserve-balance",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Lightning",
    "question": "Why can't I spend my whole Lightning channel balance, and what is a channel reserve?",
    "shortQ": "BOLT-2 requires each side of a channel to keep a reserve, normally about one percent of the channel capacity, that the other side can claim if you cheat; the reserve plus the commit fee and the dust limit is why spendable balance is always less than the number shown",
    "title": "Lightning Channel Reserve: Why Part of the Balance Is Locked | AutoCat",
    "desc": "A Lightning channel reserve keeps about one percent of capacity locked on each side as a penalty bond. The reserve, commit fee and dust limit explain why spendable balance is below the shown amount.",
    "keywords": "lightning channel reserve, bolt2 channel reserve satoshis, lightning can't spend full balance, lightning commit fee, lightning channel dust limit, lightning local reserve",
    "lede": "A Lightning channel shows a local balance, but the amount you can actually send is smaller. Part of it is a channel reserve the protocol forces each side to keep, part is the fee for closing the channel on chain, and part is the dust limit below which an output would be uneconomic. None of it is lost; it is the collateral that keeps the channel honest.",
    "short": [
      {
        "b": "The reserve is a good-faith bond.",
        "t": "Each side keeps roughly 1 percent of the channel capacity that the counterparty can take if the side broadcasts an old state."
      },
      {
        "b": "The commit fee is reserved for closing.",
        "t": "A commitment transaction must pay its own on-chain fee, and that fee comes out of the channel balance."
      },
      {
        "b": "Dust limits the smallest output.",
        "t": "An output below the dust limit cannot be spent economically, so wallets will not create one."
      }
    ],
    "blocks": [
      {
        "h": "Why a reserve exists",
        "p": [
          "A Lightning channel is a series of signed commitment transactions, each one a possible on-chain exit. If a party could empty its side completely and then broadcast an old commitment, it would have nothing at risk if the counterparty caught it. The channel reserve makes cheating cost something: the cheater forfeits the reserve plus the whole balance, which is what the justice transaction sweeps.",
          "The value is negotiated at channel open by the opener and the accepter. In BOLT-2 it scales with the channel capacity, about one percent, with a floor near the dust limit. The counterparty requires that your side never drops below the reserve, so a send that would leave less than the reserve is rejected before it is even routed."
        ],
        "table": {
          "head": [
            "Term",
            "Where it comes from",
            "Effect on spendable balance"
          ],
          "rows": [
            [
              "Channel reserve",
              "BOLT-2, about 1% of capacity per side",
              "A block of about 1,000 sats per 100,000 sats of capacity"
            ],
            [
              "Commit fee",
              "On-chain fee of the commitment transaction",
              "Reserved from the balance; changes with fee rates"
            ],
            [
              "Dust limit",
              "Smallest output the chain can spend",
              "A send that would leave dust below it is refused"
            ],
            [
              "Pending HTLCs",
              "Amounts in flight",
              "Locked until the payment settles or fails"
            ],
            [
              "Unconfirmed channel open",
              "Channel not yet mined",
              "Usable only if the peer allows zero-conf"
            ]
          ]
        }
      },
      {
        "h": "Reserve, commit fee and dust limit: three things that shrink spendable balance",
        "p": [
          "Take a 1,000,000-sat channel. The reserve is about 10,000 sats on your side. The commitment transaction reserves an on-chain fee, which at a high fee rate can be several thousand sats. A chunk set aside as pending HTLCs reduces the usable amount while payments are in flight. The number a wallet shows as spendable is the local balance minus these reservations.",
          "The exact formula is in the channel's commitment parameters. A wallet will report the local reserve and the commitment fee in its channel details; LND's <code>listchannels</code> and Core Lightning's <code>listpeerchannels</code> expose them. A discrepancy between the balance and the spendable amount is expected, not a bug."
        ],
        "code": {
          "lines": [
            "# a 1,000,000 sat channel on LND:",
            "#   capacity            1,000,000",
            "#   local_balance       600,000",
            "#   local_chan_reserve   10,000   (1% of capacity)",
            "#   commit_fee            ~1,500   (fee for the commitment tx)",
            "#   spendable ~ local_balance - reserve - commit_fee",
            "",
            "# lncli listchannels fields to check:",
            "lncli listchannels | jq '.channels[] | {",
            "  capacity, local_balance, remote_balance,",
            "  local_chan_reserve_sat, commit_fee }'",
            "",
            "# BOLT-2: channel_reserve_satoshis is the minimum",
            "# the counterparty requires you to keep on your side"
          ]
        }
      },
      {
        "h": "What happens when you try to spend too much",
        "p": [
          "A send that would push your balance below the reserve fails at the first hop with an error such as 'insufficient balance' or 'reserve not met'. The route does not complete and nothing is deducted. Closing the channel is the way to recover the full local balance, but a cooperative close also pays an on-chain fee from the channel and the funds go to your on-chain wallet after mining.",
          "If a channel is stuck at a balance near the reserve and you want it empty, the usual approaches are to spend the remainder as a routing fee or to close the channel cooperatively when on-chain fees are low. On a custodial or LSP wallet the operator manages this for you, which is why such wallets often show a single balance with no reserve."
        ],
        "ul": [
          "<b>Expect about 1 percent to be locked.</b> A reserve is normal on every channel.",
          "<b>Check the commit fee before blaming the wallet.</b> High on-chain fees raise the reservation.",
          "<b>Do not try to force a send below reserve.</b> The protocol rejects it at the peer.",
          "<b>Close the channel to get the full balance back.</b> You still pay an on-chain fee."
        ],
        "warn": "A node reporting 'insufficient balance' while your channel shows sats is usually describing the reserve and commit fee, not a bug or a loss."
      }
    ],
    "faq": [
      {
        "q": "What is a channel reserve in Lightning?",
        "a": "A minimum balance that BOLT-2 requires each side to keep on its side of a channel, normally about one percent of capacity. It is a bond the counterparty can claim if you broadcast a revoked commitment."
      },
      {
        "q": "Why can't I send my whole Lightning balance?",
        "a": "The local balance includes the channel reserve, the commitment transaction fee and any pending HTLCs. A send that would leave less than the reserve is rejected."
      },
      {
        "q": "Do I lose the reserve when I close the channel?",
        "a": "No. In a normal close the reserve is returned to you minus the on-chain fee for the settlement transaction. It is only forfeited if you cheat and the counterparty sweeps the channel."
      },
      {
        "q": "Does every Lightning wallet have a channel reserve?",
        "a": "Self-hosted channels do, as required by BOLT-2. Custodial and some LSP wallets hide the channel layer and show one balance, managing the reserve on their side."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lightning-network-channel-force-close.html",
        "t": "Lightning channel force close",
        "d": "What a unilateral close does to your channel balance."
      },
      {
        "h": "/qa/crypto-btc-ln-inbound-liquidity-receive.html",
        "t": "Lightning inbound liquidity",
        "d": "Why a funded channel still cannot receive payments."
      },
      {
        "h": "/qa/crypto-btc-ln-watchtower-justice-transaction.html",
        "t": "Lightning watchtowers",
        "d": "How the reserve becomes the cheater's penalty."
      }
    ]
  },
  {
    "slug": "crypto-btc-taproot-script-path-spend",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bitcoin · Taproot",
    "question": "What is the difference between a Taproot key-path spend and a script-path spend?",
    "shortQ": "A Taproot key-path spend reveals only one Schnorr signature for the output key and looks like any ordinary payment, while a script-path spend reveals one leaf script from the Taproot script tree plus a control block proving that leaf belongs to the output",
    "title": "Taproot Key Path vs Script Path Spend Explained | AutoCat",
    "desc": "A Taproot key-path spend uses one Schnorr signature and reveals nothing about the script. A script-path spend reveals one leaf script and a control block to satisfy a spending condition.",
    "keywords": "taproot key path spend, taproot script path spend, taproot control block, tapleaf hash, schnorr signature bitcoin, taproot annex, mast bitcoin",
    "lede": "A Taproot output commits to a single 32-byte public key. That key can be spent directly with a Schnorr signature — the key path — or it can commit to a tree of scripts, any one of which can be revealed later — the script path. The first is private and cheap; the second lets a contract enforce conditions without putting the contract on chain until it is used.",
    "short": [
      {
        "b": "Key path is the default.",
        "t": "The output key signs with one Schnorr signature; on chain it looks like any other Taproot payment and costs the least."
      },
      {
        "b": "Script path reveals one leaf.",
        "t": "A script-path spend publishes one script from the tree, the data needed to satisfy it and a control block with the Merkle proof."
      },
      {
        "b": "Both satisfy the same output.",
        "t": "The output key is the internal key tweaked by the root of the script tree, so either path can spend it."
      }
    ],
    "blocks": [
      {
        "h": "The two ways to spend a Taproot output",
        "p": [
          "In BIP-341, a Taproot output stores an output key <code>Q = P + hash(P || merkle_root) * G</code>, where P is the internal public key and the Merkle root commits to a tree of leaf scripts. A key-path spend simply signs with the secret for Q, and a verifier sees a normal key spend with no hint that scripts exist. If the internal key is from a multisig or a MuSig2 aggregate, the key path can satisfy a multi-party policy with one signature.",
          "A script-path spend instead provides the leaf script, its inputs and a control block. The control block contains the internal key P, a parity bit and the Merkle path from the leaf to the root, so the verifier can recompute the tweak and check that Q matches the output. Only the revealed leaf is published; the rest of the tree stays private."
        ],
        "table": {
          "head": [
            "Item",
            "Key-path spend",
            "Script-path spend"
          ],
          "rows": [
            [
              "On-chain data",
              "One Schnorr signature",
              "Leaf script, script inputs, control block"
            ],
            [
              "Size",
              "Smallest, about 57.5 vbytes for an input",
              "Larger; grows with the script and Merkle path"
            ],
            [
              "Privacy",
              "Looks like any Taproot payment",
              "Reveals the leaf that was used"
            ],
            [
              "Script conditions",
              "None, just a signature",
              "Timelocks, multisig, hashes, any Taproot script"
            ],
            [
              "Who can spend",
              "Holder of the output key",
              "Anyone satisfying the leaf script"
            ]
          ]
        }
      },
      {
        "h": "How the script tree and control block work",
        "p": [
          "Each leaf is a script tagged with BIP-342 rules; leaves are hashed with a tapleaf tag and combined pairwise up a binary Merkle tree to a root. The root tweaks the internal key to make the output key. A control block starts with the internal key and the parity byte, followed by one 32-byte hash per level of the Merkle path, so a spend at depth d carries 33 + 32d bytes of control data.",
          "Wallets that build Taproot contracts (timelocked vaults, multisig with a backup script, Lightning anchor outputs) generate the tree for you. The script is only revealed when the branch is exercised; a cooperative close or a standard signature uses the key path and never shows the script at all."
        ],
        "code": {
          "lines": [
            "# Taproot commit (BIP-341):",
            "#   leaf   = tapleaf_hash(version || script)",
            "#   branch = hash_tag('TapBranch', left || right)",
            "#   root   = Merkle root of the leaf tree",
            "#   Q      = P + hash_tag('TapTweak', P || root) * G",
            "",
            "# key-path witness:",
            "#   [ signature ]",
            "",
            "# script-path witness:",
            "#   [ script inputs..., leaf_script, control_block ]",
            "#   control_block = P (32 bytes) || parity (1 byte) || path (32*d bytes)",
            "",
            "# to verify: recompute Q from P, parity and path;",
            "# check the witness satisfies the leaf script",
            "# leaf version 0xc0 is BIP-342 TapScript"
          ]
        }
      },
      {
        "h": "Privacy and fee differences",
        "p": [
          "The key path is cheaper and more private, so well-built Taproot wallets prefer it whenever the participants cooperate. A script path is the fallback when a condition must be enforced — a timelock expiry, a recovery key, a hashlock — and its cost depends on the size of the leaf and how deep it sits in the tree.",
          "Because the script is not hashed into the key more than once, you cannot tell from the output key how many leaves the tree has. That is the privacy gain over legacy P2SH or P2WSH contracts: a vault with a complex recovery policy looks exactly like a single-key payment until it is used."
        ],
        "ul": [
          "<b>Prefer key path when you can cooperate.</b> It is the smallest and reveals the least.",
          "<b>Put the common case near the root.</b> Shallower leaves need shorter control blocks.",
          "<b>Keep the internal key safe.</b> Whoever controls it can spend by key path regardless of the scripts.",
          "<b>Test script-path spends on signet first.</b> A malformed control block makes the spend unspendable."
        ],
        "warn": "A Taproot output with a script-path fallback is only as safe as its internal key. If the key is lost and the scripts do not cover the case, the funds can become unspendable."
      }
    ],
    "faq": [
      {
        "q": "What is a Taproot key-path spend?",
        "a": "A spend that signs directly with the output key using a single Schnorr signature. It reveals no script and is the smallest and most private way to spend a Taproot output."
      },
      {
        "q": "What is the control block in a Taproot script-path spend?",
        "a": "It is 33 + 32d bytes holding the internal key, a parity bit and the Merkle path from the revealed leaf to the root. It lets a verifier prove the leaf belongs to the output key."
      },
      {
        "q": "Are Taproot script-path spends private?",
        "a": "More private than legacy script spends because only the used leaf is revealed, and the output looks like a simple key until spent. The leaf itself and the path length still become public when used."
      },
      {
        "q": "Can a Taproot output be spent by either path at any time?",
        "a": "Yes. Whoever holds the key for the output key can use the key path; anyone who can satisfy a leaf can use the script path. The output does not distinguish which one will be used until the spend."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Exchange rejects a bc1p Taproot address",
        "d": "Why some services still refuse Taproot addresses."
      },
      {
        "h": "/qa/crypto-btc-segwit-vs-taproot-address-types.html",
        "t": "Bitcoin address types compared",
        "d": "How bc1p addresses differ from bc1q and legacy formats."
      },
      {
        "h": "/qa/crypto-btc-psbt-partially-signed-explained.html",
        "t": "Bitcoin PSBT explained",
        "d": "How a Taproot script-path spend is carried through a signer."
      }
    ]
  },
  {
    "slug": "crypto-eth-base-fee-burn-vs-priority-tip",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "After EIP-1559, where does my Ethereum gas fee go — how much is burned and how much goes to the validator?",
    "shortQ": "Since EIP-1559 a transaction fee splits into a base fee that is burned and a priority fee, or tip, that goes to the block's validator or builder; you set a max fee and a max priority fee, and any unused gas and fee above the base fee is refunded",
    "title": "Ethereum Gas Fees: Base Fee Burn vs Priority Tip | AutoCat",
    "desc": "Since EIP-1559, Ethereum gas fees split into a burned base fee and a validator tip. The base fee moves up or down with each block's gas usage; you set a max fee and a priority fee.",
    "keywords": "eip-1559 base fee burn, ethereum priority fee tip, max fee per gas, base fee formula 12.5 percent, ethereum gas fee breakdown, who gets ethereum gas fee, ether burn",
    "lede": "Ethereum changed how it charges for gas in the London upgrade of August 2021. Instead of one auction price, every block has a protocol-set base fee that is destroyed, and the sender adds a tip to be included. The total you pay is gas used times the base fee plus the tip, and the base fee adjusts block by block to keep blocks near their target size.",
    "short": [
      {
        "b": "Base fee is burned.",
        "t": "Every transaction in the block pays the same base fee per gas, and that ETH is removed from supply."
      },
      {
        "b": "Priority fee goes to the validator.",
        "t": "The tip is paid to the proposer — or to the builder and validator in the MEV-Boost pipeline — in exchange for inclusion priority."
      },
      {
        "b": "Unused gas and overpayment are refunded.",
        "t": "Only gas actually used is charged; a max fee above base fee plus tip is not taken."
      }
    ],
    "blocks": [
      {
        "h": "The two parts of a type-2 transaction fee",
        "p": [
          "A type-2 transaction sets <code>maxFeePerGas</code> and <code>maxPriorityFeePerGas</code>. For a block with base fee B, the effective price per gas is <code>min(maxFeePerGas, B + maxPriorityFeePerGas)</code>. The base fee B is burned; anything above B up to the effective price is the tip paid to the validator. If maxFeePerGas is below B, the transaction is not includable in that block and waits.",
          "With a 21,000-gas ETH transfer at a 20 gwei base fee and a 2 gwei tip, the fee is 21,000 times 22 gwei = 462,000 gwei = 0.000462 ETH, of which 420,000 gwei (about 0.00042 ETH) is burned and 42,000 gwei is the tip. On a contract call that uses 150,000 gas the same arithmetic applies to the gas actually used."
        ],
        "table": {
          "head": [
            "Field",
            "Meaning",
            "Who receives it"
          ],
          "rows": [
            [
              "baseFeePerGas",
              "Protocol price per gas for the block",
              "Burned (destroyed)"
            ],
            [
              "maxPriorityFeePerGas",
              "Your tip limit per gas",
              "Validator or builder"
            ],
            [
              "maxFeePerGas",
              "Your total limit per gas",
              "Cap, not a charge"
            ],
            [
              "gasUsed",
              "Gas actually consumed",
              "Charged; unused gas is not"
            ],
            [
              "gasLimit",
              "Maximum gas you allow",
              "Refunded if unused, within rules"
            ]
          ]
        }
      },
      {
        "h": "How the base fee moves each block",
        "p": [
          "Each block has a gas target and a gas limit. If a block is above target, the next block's base fee rises by up to 12.5 percent; if it is below target, the base fee falls by up to 12.5 percent. The formula is deterministic from the parent block, so any wallet can compute the next base fee without asking a node.",
          "This makes fee estimation simpler than the old first-price auction: a wallet looks at the current base fee, predicts a small increase for the next block, adds a tip, and sets maxFeePerGas a bit higher as a ceiling. A busy period fills blocks above target, pushing the base fee up until demand falls."
        ],
        "code": {
          "lines": [
            "# EIP-1559 base fee update, deterministic from the parent block:",
            "#   target = gasLimit / 2",
            "#   if gasUsed == target: nextBaseFee = parentBaseFee",
            "#   if gasUsed > target:  increase up to +12.5% when full",
            "#   if gasUsed < target:  decrease up to -12.5% when empty",
            "",
            "# effective gas price for a type-2 transaction:",
            "eff = min(maxFeePerGas, baseFeePerGas + maxPriorityFeePerGas)",
            "burned = gasUsed * baseFeePerGas",
            "tip    = gasUsed * (eff - baseFeePerGas)",
            "fee    = gasUsed * eff",
            "",
            "# example: gasUsed = 21,000, base = 20 gwei, tip = 2 gwei",
            "#   burned = 0.000420 ETH",
            "#   tip    = 0.000042 ETH",
            "#   total  = 0.000462 ETH"
          ]
        }
      },
      {
        "h": "What the numbers look like on a receipt",
        "p": [
          "A transaction receipt reports <code>effectiveGasPrice</code> and <code>gasUsed</code>; explorers show the base fee and the priority fee split. Etherscan's fee breakdown labels the burned portion as burned and the rest as the block builder or validator reward. If you see 'burnt fee' in an explorer, that is the base fee, not a mistake.",
          "Because the base fee is burned, Ethereum's fee revenue to validators is only the tip plus block rewards. That is why validator income varies with network demand even when the base fee is high: the base fee does not go to the validator. A wallet that says 'network fee' is usually showing the whole burned plus tip amount."
        ],
        "ul": [
          "<b>Set maxFeePerGas around two to three times the base fee</b> plus your tip, or use the wallet's estimate.",
          "<b>Use a priority fee of 1 to 2 gwei in normal conditions</b>; raise it when blocks are full.",
          "<b>Do not expect the base fee back.</b> It is burned, not paid to a validator.",
          "<b>Check the receipt's effectiveGasPrice</b> to see what you actually paid."
        ],
        "warn": "A transaction with maxFeePerGas below the next base fee stays pending and will fail once the base fee rises above its cap until it is replaced or the base fee drops."
      }
    ],
    "faq": [
      {
        "q": "Who gets the Ethereum gas fee after EIP-1559?",
        "a": "The validator or block builder gets the priority fee (tip). The base fee is burned and removed from the ETH supply. In the MEV-Boost pipeline the builder pays the validator a bid that includes the tip."
      },
      {
        "q": "What is the difference between base fee and priority fee?",
        "a": "The base fee is a protocol-calculated price per gas for the whole block and is burned. The priority fee is an optional tip you pay on top to be included ahead of others, and it goes to the validator or builder."
      },
      {
        "q": "Why did my Ethereum transaction fail with max fee below base fee?",
        "a": "Your maxFeePerGas was lower than the block's base fee, so the transaction could not be included. Raise the max fee or wait for the base fee to fall."
      },
      {
        "q": "How much of my fee is unused and refunded?",
        "a": "Only gas actually used is charged. If your limit was higher than the gas used, the difference is refunded, and if maxFeePerGas was above the effective price, that difference is not charged either."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "EIP-1559 max fee below base fee",
        "d": "Why a transaction waits when its fee cap is too low."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Ethereum blob fee spike (EIP-4844)",
        "d": "How blob gas prices work alongside the regular base fee."
      },
      {
        "h": "/qa/crypto-metamask-insufficient-funds-for-gas.html",
        "t": "Insufficient funds for gas",
        "d": "Why a wallet needs ETH for the fee even when sending a token."
      }
    ]
  },
  {
    "slug": "crypto-eth-calldata-gas-zero-vs-nonzero-byte",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "Why does calldata cost so much gas, and how much is a zero byte versus a non-zero byte since EIP-7623?",
    "shortQ": "Transaction calldata has been priced per byte since EIP-2028 at 4 gas for a zero byte and 16 for a non-zero byte, and since EIP-7623 in Pectra a data-heavy transaction also pays a floor of 10 gas per token, where a zero byte is 1 token and a non-zero byte is 4, making the floor 10 and 40 gas per byte",
    "title": "Ethereum Calldata Gas: Zero vs Non-Zero Bytes and EIP-7623 | AutoCat",
    "desc": "Calldata costs 4 gas per zero byte and 16 per non-zero byte, and EIP-7623 adds a floor of 10 and 40 gas per byte for data-heavy transactions so rollups move to blobs.",
    "keywords": "ethereum calldata gas, eip-2028 16 gas non-zero byte, eip-7623 floor 40 gas, zero byte 4 gas, calldata token cost, intrinsic gas 21000, ethereum data availability cost",
    "lede": "Every Ethereum transaction pays an intrinsic gas cost before any contract code runs: 21,000 gas plus a charge for each byte of calldata. Those bytes are where contract arguments, batch calls and rollup data travel. The price is set by two EIPs — EIP-2028 cut the non-zero byte from 68 to 16 gas in 2019, and EIP-7623 in Pectra added a floor for transactions that are mostly data.",
    "short": [
      {
        "b": "Standard calldata cost is 4 and 16 gas.",
        "t": "A zero byte costs 4 gas and a non-zero byte costs 16 gas under EIP-2028."
      },
      {
        "b": "EIP-7623 adds a floor for data-heavy transactions.",
        "t": "A transaction pays at least 10 gas per calldata token, counting a zero byte as 1 token and a non-zero byte as 4, so the floor is 10 and 40 gas per byte."
      },
      {
        "b": "The floor only bites when execution gas is low.",
        "t": "Contracts that do real computation still pay the standard 4 and 16; the floor targets transactions that mostly carry bytes."
      }
    ],
    "blocks": [
      {
        "h": "How calldata is priced",
        "p": [
          "Intrinsic gas is 21,000 plus the calldata charge plus, for contract creation, 32,000 and a per-word init code cost. Under EIP-2028 the calldata charge is 4 gas per zero byte and 16 gas per non-zero byte. This is why calldata-heavy operations — posting data, large arguments, batch transactions — are expensive and why rollups moved their data into EIP-4844 blobs after Cancun.",
          "EIP-7623, activated with Pectra in May 2025, keeps those standard prices but adds a floor price for the transaction as a whole. It counts tokens as zero bytes times 1 plus non-zero bytes times 4, and requires the transaction to pay at least 10 gas per token. A zero byte therefore has a floor of 10 gas and a non-zero byte a floor of 40 gas when the transaction is data-heavy."
        ],
        "table": {
          "head": [
            "Byte",
            "Standard cost (EIP-2028)",
            "Tokens",
            "Floor cost (EIP-7623)"
          ],
          "rows": [
            [
              "Zero byte 0x00",
              "4 gas",
              "1 token",
              "10 gas"
            ],
            [
              "Non-zero byte",
              "16 gas",
              "4 tokens",
              "40 gas"
            ],
            [
              "Saving per zero byte",
              "12 gas",
              "-",
              "30 gas"
            ],
            [
              "Base transaction",
              "21,000 gas",
              "-",
              "21,000 gas included"
            ]
          ]
        }
      },
      {
        "h": "The EIP-7623 floor formula",
        "p": [
          "The spec compares the ordinary intrinsic plus execution gas with the floor. If execution dominates, the transaction pays the standard amount; if calldata dominates, it pays the floor instead. The gas limit must also cover the larger of the standard intrinsic cost and the floor, so a transaction can fail validation even if its execution would be cheap.",
          "The practical effect is a 2.5x price increase for transactions that post large amounts of data to calldata, pushing that data to blobs. Ordinary transfers, swaps and NFT mints spend far more gas on execution than on calldata, so their fee did not change."
        ],
        "code": {
          "lines": [
            "# EIP-7623 (Pectra, May 2025) gas used:",
            "tokens = zero_bytes_in_calldata + 4 * nonzero_bytes_in_calldata",
            "standard = 21000 + 4 * tokens + execution_gas",
            "floor    = 21000 + 10 * tokens",
            "tx.gasUsed = max(standard, floor)",
            "",
            "# example: 10,000 non-zero bytes, little execution",
            "#   tokens   = 40,000",
            "#   standard = 21000 + 160,000 = 181,000 gas",
            "#   floor    = 21000 + 400,000 = 421,000 gas",
            "#   charged  = 421,000 gas  (floor wins)",
            "",
            "# example: 100 non-zero bytes in a swap using 150,000 execution gas",
            "#   tokens   = 400",
            "#   standard = 21000 + 1,600 + 150,000 = 172,600",
            "#   floor    = 21000 + 4,000 = 25,000",
            "#   charged  = 172,600 gas  (standard wins)"
          ]
        }
      },
      {
        "h": "Why it matters: rollups and inscriptions",
        "p": [
          "Calldata was Ethereum's only data availability for rollups before blobs, and it was cheap enough for data-heavy payloads to occupy substantial block space. EIP-7623 caps the worst-case block size by making calldata pay more when it dominates. Since EIP-4844, rollups post compressed data as blobs, whose own fee market is separate.",
          "For application developers the rule is simple: keep calldata small, pack arguments, use zero bytes where a format allows, and prefer events or blobs for bulk data. For users, a transaction that is mostly data — some inscriptions or data-URI mints — now costs noticeably more than the same size of ordinary contract call."
        ],
        "ul": [
          "<b>Pack calldata.</b> Non-zero bytes cost four times a zero byte both before and after the floor.",
          "<b>Do not post bulk data in calldata.</b> Use blobs or another data availability layer.",
          "<b>Read gas reports after Pectra.</b> A data-heavy transaction may now be floor-priced.",
          "<b>Zero-padding helps.</b> A zero byte is 4 gas standard and 10 gas at the floor against 16 and 40."
        ],
        "warn": "A wallet that estimates gas with an old node may underestimate a data-heavy transaction after EIP-7623 and cause it to be rejected as out of gas. Update the node or wallet."
      }
    ],
    "faq": [
      {
        "q": "How much gas is a zero byte of calldata?",
        "a": "Four gas under the standard EIP-2028 schedule. Under the EIP-7623 floor a data-heavy transaction pays 10 gas per zero byte because a zero byte counts as one token at 10 gas per token."
      },
      {
        "q": "How much gas is a non-zero byte of calldata?",
        "a": "Sixteen gas under EIP-2028, and 40 gas under the EIP-7623 floor for transactions that are mostly calldata. Ordinary contract calls that spend most gas on execution still pay 16."
      },
      {
        "q": "Did EIP-7623 make every transaction more expensive?",
        "a": "No. It only adds a floor for transactions whose calldata dominates their gas use. Transfers, swaps, approvals and most contract calls spend far more on execution and are unaffected."
      },
      {
        "q": "Is calldata still used by rollups after EIP-4844?",
        "a": "Mostly not for data availability. Rollups post data as blobs since Cancun; calldata is used for small proofs or as a fallback when blob space is costly."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Ethereum blob fee spike (EIP-4844)",
        "d": "How blob gas is priced separately from calldata."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "EIP-1559 max fee below base fee",
        "d": "Why gas limits and fee caps must match the current block."
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum transaction out of gas",
        "d": "What happens when the gas limit is below the work required."
      }
    ]
  },
  {
    "slug": "crypto-eth-access-list-eip-2930-gas",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Gas",
    "question": "What is an EIP-2930 access list transaction, and does adding an access list save gas?",
    "shortQ": "An EIP-2930 type-1 transaction declares the addresses and storage slots it will touch up front at 2,400 gas per address and 1,900 per storage key; they become warm, costing 100 gas instead of 2,600, which can save gas for calls across many contracts but usually costs more on simple transfers",
    "title": "EIP-2930 Access Lists: Do They Save Gas? | AutoCat",
    "desc": "An EIP-2930 access list pays 2,400 gas per address and 1,900 per storage slot up front to make them warm. It can save gas on calls touching many contracts, but usually costs more on simple transfers.",
    "keywords": "eip-2930 access list, accesslist gas cost 2400 1900, cold warm access eip-2929, ethereum type 1 transaction, access list savings, eth_estimateGas accessList, storage slot warm",
    "lede": "EIP-2929 made the first touch of an account or storage slot expensive — a cold access costs 2,600 gas for an address and 2,100 for a slot — and later touches within the same transaction cheap. EIP-2930 lets a transaction pay part of that upfront price in an access list so the touched items are warm from the start. The question is whether the upfront charge is smaller than the cold-access charges it replaces.",
    "short": [
      {
        "b": "Cold costs more than warm.",
        "t": "Touching a cold address costs 2,600 gas; a warm one costs 100. A cold storage slot costs 2,100; a warm slot 100."
      },
      {
        "b": "An access list pays upfront to warm items.",
        "t": "It costs 2,400 gas per address and 1,900 gas per storage key, which is slightly less than the cold access it prepays."
      },
      {
        "b": "It rarely saves on simple transfers.",
        "t": "A plain ETH transfer touches almost nothing, so an access list only adds cost; multi-contract calls can benefit."
      }
    ],
    "blocks": [
      {
        "h": "Cold and warm access under EIP-2929",
        "p": [
          "EIP-2929 introduced access lists inside the EVM: an address or storage slot starts cold, the first access pays the full cold price, and later accesses in the same transaction pay the warm price. This was an anti-DoS measure and it made gas costs depend on whether another contract in the same transaction had already touched the same address or slot.",
          "A type-1 transaction (EIP-2930) carries an access list in its payload. The protocol charges 2,400 gas per listed address and 1,900 gas per listed storage key at intrinsic gas time, and marks them warm before execution. The saving per listed address is 2,600 minus 2,400 = 200 gas; per storage key it is 2,100 minus 1,900 = 200 gas, but only if the transaction would have touched that item cold."
        ],
        "table": {
          "head": [
            "Item",
            "Cold access",
            "Warm access",
            "Access list price",
            "Saving per item"
          ],
          "rows": [
            [
              "Address",
              "2,600 gas",
              "100 gas",
              "2,400 gas",
              "200 gas"
            ],
            [
              "Storage key",
              "2,100 gas",
              "100 gas",
              "1,900 gas",
              "200 gas"
            ],
            [
              "Simple ETH transfer",
              "touches almost nothing",
              "-",
              "adds cost",
              "usually negative"
            ],
            [
              "Multi-contract call",
              "many cold addresses",
              "warm after first",
              "prepay 2,400 each",
              "a few hundred gas each"
            ]
          ]
        }
      },
      {
        "h": "When an access list saves money",
        "p": [
          "The saving is only the difference between the cold-access charge and the access-list charge, so it is small per item — about 200 gas per address and per slot. A transaction that touches dozens of cold addresses and storage slots in one call can still save a few thousand gas overall, especially when it would otherwise hit the same items repeatedly inside nested calls. For a simple ETH transfer or a single ERC-20 transfer the list does nothing and costs extra.",
          "In practice the protocol has a second benefit: an access list makes the gas cost of a transaction predictable even if a contract's path touches different slots. Some wallets and relayers include an access list for this reason rather than for the saving."
        ],
        "code": {
          "lines": [
            "# rough access-list effect on a transaction touching N cold addresses:",
            "#   without list:  N * 2,600 gas",
            "#   with list:     N * 2,400 + N * 100 (warm exec) = N * 2,500",
            "#   saving:        N * 100 to N * 200 gas",
            "",
            "# type-1 transaction fields (EIP-2930):",
            "#   chainId, nonce, gasPrice, gasLimit, to, value, data,",
            "#   accessList: [ { address, storageKeys: [slot, ...] }, ... ],",
            "#   yParity, r, s",
            "",
            "# asking an RPC node to build an access list with eth_estimateGas:",
            "#   eth_estimateGas({ from, to, data }, \"pending\") -> returns gasUsed",
            "#   some clients return an accessList when requested"
          ]
        }
      },
      {
        "h": "How to create and use an access list",
        "p": [
          "Most users never build one by hand. A wallet that supports type-1 transactions can create an access list by simulating the transaction and recording every cold address and storage slot touched, then rebuilding the transaction with that list. Some libraries offer a helper that traces a call to produce the list. If the saving calculated from the simulation is negative, leave the list empty.",
          "Type-2 (EIP-1559) transactions also carry an optional access list; the list is not limited to type-1. The type number distinguishes the fee model, not the presence of an access list. On most chains today a wallet sends type-2 transactions and can add an access list if it wants one."
        ],
        "ul": [
          "<b>Estimate before adding a list.</b> Compare gas used with and without it.",
          "<b>Use it for multi-contract calls.</b> Simple transfers gain nothing.",
          "<b>Remember type-2 can carry a list too.</b> The type number is the fee model.",
          "<b>Do not confuse an access list with an allowlist.</b> It is a gas hint, not a permission."
        ],
        "warn": "An access list cannot make an unauthorized call succeed. It only changes gas accounting for addresses and slots the transaction touches anyway."
      }
    ],
    "faq": [
      {
        "q": "How much gas does an access list cost?",
        "a": "2,400 gas per address and 1,900 gas per storage key listed, charged as part of intrinsic gas. Each listed cold address or slot would otherwise cost 2,600 or 2,100 gas on first access, so the saving is about 200 gas per item."
      },
      {
        "q": "Do access lists save gas on a normal ERC-20 transfer?",
        "a": "Usually not. A transfer touches the token contract, two balances and maybe an allowance, so the list either adds cost or saves at most a few hundred gas. It is more useful for transactions that touch many cold addresses and slots."
      },
      {
        "q": "What is the difference between a type-1 and type-2 transaction?",
        "a": "Type-1 uses the legacy gasPrice model with an access list. Type-2 uses EIP-1559 maxFeePerGas and maxPriorityFeePerGas and can also carry an access list. Type-0 is the original legacy transaction without either."
      },
      {
        "q": "Why do cold and warm accesses exist?",
        "a": "EIP-2929 priced the first touch of an account or storage slot higher to prevent denial-of-service attacks that repeatedly touched many accounts. Later touches in the same transaction are cheaper because the data is already loaded."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-base-fee-burn-vs-priority-tip.html",
        "t": "Ethereum gas fee: base fee vs tip",
        "d": "How the fee model prices the gas an access list changes."
      },
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "USDT approve zero first",
        "d": "A token call whose storage slots dominate its gas cost."
      },
      {
        "h": "/qa/crypto-metamask-gas-estimation-failed.html",
        "t": "MetaMask gas estimation failed",
        "d": "Why a transaction's gas estimate can fail before it is sent."
      }
    ]
  },
  {
    "slug": "crypto-eth-finality-epochs-reorg",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Finality",
    "question": "How long does Ethereum take to finalize a transaction, and what is a reorg?",
    "shortQ": "Ethereum runs on 12-second slots grouped into 32-slot epochs; a block becomes justified after one epoch and finalized after two, about 12.8 minutes, after which it cannot be reverted without slashing at least a third of the staked ETH",
    "title": "Ethereum Finality: Slots, Epochs and Reorg Depth | AutoCat",
    "desc": "Ethereum finalizes a block after two 32-slot epochs, about 12.8 minutes. Before that a recent block can be reorged; after finalization reversing it would require slashing a third of staked ETH.",
    "keywords": "ethereum finality time, ethereum reorg, ethereum epoch 32 slots, ethereum slot 12 seconds, ethereum justified finalized, ethereum 12.8 minutes finality, ethereum confirmations safe finalized",
    "lede": "Since the Merge, Ethereum's consensus layer runs on slots and epochs with a finality gadget inherited from Casper FFG. A transaction is included quickly but is not final for roughly thirteen minutes. That gap matters to exchanges, bridges and anyone deciding how many confirmations to wait.",
    "short": [
      {
        "b": "Slots are 12 seconds, epochs are 32 slots.",
        "t": "One validator is chosen to propose each slot; an epoch is 32 slots, about 6.4 minutes."
      },
      {
        "b": "Finality arrives after two epochs.",
        "t": "A block is justified at the end of one epoch and finalized at the end of the next, about 12.8 minutes after inclusion."
      },
      {
        "b": "Reorgs happen before finality.",
        "t": "The chain can switch branches on a short reorg, usually one block; finalization makes a revert require slashing a third of validators."
      }
    ],
    "blocks": [
      {
        "h": "Slots, epochs, justification and finalization",
        "p": [
          "Time on Ethereum is divided into 12-second slots. In each slot one validator proposes a block and a committee of validators attests to the head of the chain. Every 32 slots is an epoch. At the end of an epoch validators' attestations decide whether the chain is justified; if a justified checkpoint has a supermajority of attestations, the previous justified checkpoint becomes finalized one epoch later.",
          "That is why a transaction included in a block is considered safe or justified after about 6.4 minutes and finalized after about 12.8 minutes. After finalization, two conflicting chains would each need a supermajority of staked ETH, which means at least a third of validators would have to equivocate and be slashed."
        ],
        "table": {
          "head": [
            "Stage",
            "Time after inclusion",
            "Reversibility"
          ],
          "rows": [
            [
              "Included in a block",
              "seconds (next slot)",
              "Can be reorged on a short fork"
            ],
            [
              "Safe / justified",
              "about 1 epoch, 6.4 minutes",
              "Very unlikely to revert"
            ],
            [
              "Finalized",
              "about 2 epochs, 12.8 minutes",
              "Requires slashing a third of stake to revert"
            ],
            [
              "Finality lost (no supermajority)",
              "until finality returns",
              "Chain keeps producing; no new finalized block"
            ]
          ]
        }
      },
      {
        "h": "Reorgs before finality",
        "p": [
          "A reorg occurs when a different branch of blocks becomes the head. On Ethereum after the Merge, most reorgs are one block deep and happen when two proposers publish competing blocks at the same height; the next proposer builds on one of them. Because the proposer schedule is fixed, such reorgs are rare and short.",
          "Longer reorgs before finality are possible if a large share of validators is offline or a client bug splits the network, which is why bridges and exchanges wait for finalized or at least a few confirmations rather than one. Once finalized, reverting would require an extraordinary amount of stake to be voluntarily slashed, which is economically self-destructive."
        ],
        "code": {
          "lines": [
            "# block tags in eth_getBlockByNumber / eth_call:",
            "#   latest    : the latest block the node knows",
            "#   safe      : the latest justified checkpoint block",
            "#   finalized : the latest finalized block",
            "",
            "# JSON-RPC:",
            "{\"jsonrpc\":\"2.0\",\"id\":1,\"method\":\"eth_getBlockByNumber\",",
            " \"params\":[\"finalized\", false]}",
            "",
            "# timing:",
            "#   slot  = 12 seconds",
            "#   epoch = 32 slots = 6.4 minutes",
            "#   finality ~ 2 epochs = 12.8 minutes",
            "",
            "# an exchange waiting for 6 confirmations (~72 s) is still before finality;",
            "# bridges and L2s often wait for finalized"
          ]
        }
      },
      {
        "h": "What builders and exchanges use",
        "p": [
          "Exchanges often credit Ethereum deposits after a fixed number of confirmations that is less than finality — for ETH many use around 6 to 12 blocks, which is about 72 to 144 seconds — accepting a small reorg risk in exchange for speed. Bridges that mint an asset on another chain usually wait for finality, because a reorg after minting would leave the bridge undercollateralized.",
          "For a user, the lesson is that a confirmed transaction on Ethereum is not final for about thirteen minutes. If you are selling an asset or releasing goods, wait for finality; if you are sending to an exchange, its confirmation policy tells you when the deposit is credited."
        ],
        "ul": [
          "<b>Do not treat one confirmation as final.</b> A one-block reorg is rare but possible.",
          "<b>Use the finalized tag for irreversibility.</b> eth_getBlockByNumber accepts it.",
          "<b>Watch for finality stalls.</b> A network partition can pause new finalized blocks; Ethereum keeps running on justified blocks.",
          "<b>Bridges wait longer for a reason.</b> A reorg after minting would be expensive for everyone."
        ],
        "warn": "A transaction that disappears after one or two confirmations is usually a short reorg, not theft. Check the tx hash on an explorer for its new block before resending."
      }
    ],
    "faq": [
      {
        "q": "How long does Ethereum finality take?",
        "a": "About two epochs, roughly 12.8 minutes after a block is included. Each epoch is 32 slots of 12 seconds, about 6.4 minutes."
      },
      {
        "q": "What is a reorg in Ethereum?",
        "a": "A reorg replaces one or more recent blocks with a different branch that has more attestation weight. Most are one block deep; finalization makes a deeper revert require slashing a third of staked ETH."
      },
      {
        "q": "What is the difference between safe and finalized blocks?",
        "a": "The safe block is the latest justified checkpoint, about one epoch behind. The finalized block is one epoch behind that and cannot be reverted without a catastrophic slashing event."
      },
      {
        "q": "How many confirmations should I wait for an Ethereum deposit?",
        "a": "Follow the receiving service's rule. Many exchanges use several blocks for small amounts and wait longer for large ones; for a settlement where reversibility matters, wait for finality at about 12.8 minutes."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "Ethereum validator exit queue",
        "d": "How long a validator waits to exit after requesting withdrawal."
      },
      {
        "h": "/qa/crypto-ethereum-validator-slashing-penalty.html",
        "t": "Ethereum validator slashing penalty",
        "d": "What slashing is and why finality depends on it."
      },
      {
        "h": "/qa/crypto-l2-confirmed-vs-finalized-l1.html",
        "t": "L2 confirmed vs safe vs finalized",
        "d": "How rollup confirmation levels relate to L1 finality."
      }
    ]
  },
  {
    "slug": "crypto-eth-validator-deposit-32-eth-activation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Staking",
    "question": "How do I deposit 32 ETH to become a validator, and how long is the activation queue?",
    "shortQ": "Generate validator keys with the staking deposit CLI, send 32 ETH per validator to the deposit contract with a 0x01 or 0x02 withdrawal address, and the validator joins an activation queue; after Pectra the protocol admits up to 256 ETH per epoch, so queue time depends on how much stake is waiting ahead",
    "title": "Ethereum Validator Deposit: 32 ETH and the Activation Queue | AutoCat",
    "desc": "A solo Ethereum validator needs 32 ETH deposited to the deposit contract with a withdrawal address. Activation depends on a protocol queue of up to 256 ETH entering per epoch after Pectra.",
    "keywords": "ethereum validator deposit 32 eth, beacon chain deposit contract, validator activation queue, staking deposit cli, withdrawal credentials 0x01, ethereum validator entry queue, 256 eth per epoch",
    "lede": "Running a solo Ethereum validator starts with a 32 ETH deposit to the Beacon Chain deposit contract. The deposit is a one-way transaction on the execution layer; the consensus layer then places the validator in a queue and activates it when its turn comes. The keys, the deposit data file and the withdrawal address are the three things to get right before sending anything.",
    "short": [
      {
        "b": "Generate keys and a deposit data file.",
        "t": "The staking deposit CLI creates validator keys, a mnemonic and a deposit_data JSON with the withdrawal address you choose."
      },
      {
        "b": "Send 32 ETH per validator to the deposit contract.",
        "t": "The deposit contract at 0x00000000219ab540356cBB839Cbe05303d7705Fa credits the validator's public key and withdrawal credentials."
      },
      {
        "b": "Activation waits in a queue.",
        "t": "After Pectra the churn limit is 256 ETH per epoch; a long queue means a wait of days to weeks."
      }
    ],
    "blocks": [
      {
        "h": "What you need before depositing",
        "p": [
          "You need 32 ETH for a full validator (or an 8 ETH amount is not enough — a solo validator is funded with 32 ETH; smaller stakes belong to a staking pool), a device or server to run the validator client and an execution client or a remote beacon node, and an execution-layer address you control for withdrawals. The withdrawal address is set in the deposit data; a mistake here can lock your funds, so check it twice.",
          "The deposit CLI generates a mnemonic for the validator signing keys and writes a <code>deposit_data-*.json</code> file. That file plus the 32 ETH is what the launchpad or the deposit contract call consumes. The signing keys stay on your validator machine; the mnemonic is the backup that lets you restore them or withdraw later."
        ],
        "table": {
          "head": [
            "Component",
            "What it is",
            "Where it goes"
          ],
          "rows": [
            [
              "Validator signing key",
              "BLS key that attests and proposes",
              "Validator client on your machine"
            ],
            [
              "Withdrawal address",
              "Execution address that receives withdrawals",
              "Encoded in the deposit data (0x01 or 0x02)"
            ],
            [
              "Deposit data JSON",
              "Public keys, signature, deposit message",
              "Used to submit the 32 ETH deposit"
            ],
            [
              "Deposit contract",
              "0x00000000219ab540356cBB839Cbe05303d7705Fa",
              "Mainnet, immutable since 2020"
            ],
            [
              "Withdrawal prefix",
              "0x01 or 0x02",
              "0x02 allows compounding up to 2,048 ETH"
            ]
          ]
        }
      },
      {
        "h": "The deposit transaction and the queue",
        "p": [
          "The deposit contract accepts 32 ETH per validator key. Its deposit function verifies the signature and the deposit data structure and logs a DepositEvent. The consensus layer processes those events from the execution layer and puts new validators in the activation queue. You can watch the queue and your position on the beacon chain explorer.",
          "After Pectra, activation and exit churn is measured in ETH rather than a count of validators: the protocol can activate up to 256 ETH per epoch (about 6.4 minutes). When the queue is empty a validator activates in minutes; when hundreds of thousands of ETH are waiting, the wait stretches. The deposit is irreversible once sent to the contract; the only way out is an exit after activation."
        ],
        "code": {
          "lines": [
            "# deposit CLI (from the ethereum/staking-deposit-cli release):",
            "./deposit new-mnemonic --num_validators 1 --chain mainnet \\",
            "  --execution_address 0xYourWithdrawalAddress",
            "",
            "# produces:",
            "#   validator_keys/deposit_data-<timestamp>.json",
            "#   validator_keys/keystore-m_12381_3600_0_0_0-<timestamp>.json",
            "#   mnemonic (write it down offline)",
            "",
            "# deposit contract on mainnet:",
            "#   0x00000000219ab540356cBB839Cbe05303d7705Fa",
            "#   32 ETH per validator, one deposit_data entry per validator",
            "",
            "# watch activation:",
            "#   beaconcha.in/validators/queue or the validator index page",
            "# churn after Pectra: up to 256 ETH entering per epoch"
          ]
        }
      },
      {
        "h": "Common deposit mistakes",
        "p": [
          "The classic mistake is a wrong withdrawal address or a withdrawal prefix that is not recognised. If the 0x01 prefix points to an address nobody controls, the ETH stays locked in the validator until a deposit credential change or an exit to that address — which requires the key. A typo in the deposit data JSON or a mismatched network (testnet data sent to mainnet) is rejected by the contract or the launchpad before you lose anything.",
          "Another mistake is depositing from an exchange hot wallet that cannot sign the transaction with the right calldata. Use a wallet that shows the deposit contract call and the calldata you expect. Finally, do not deposit before the validator machine is ready: a validator that misses attestations after activation loses a little ETH each epoch."
        ],
        "ul": [
          "<b>Triple-check the withdrawal address.</b> It is the address that owns the stake and rewards.",
          "<b>Use 0x02 credentials if you plan to compound.</b> 0x01 caps the effective balance at 32 ETH.",
          "<b>Keep the mnemonic offline.</b> It restores the signing keys and is the key to the funds.",
          "<b>Have the machine synced before activation.</b> Idle validators leak small penalties."
        ],
        "warn": "The deposit contract has never changed and accepts only deposits. Anyone asking you to send ETH to a newer deposit address or to verify your validator by sending funds is running a scam."
      }
    ],
    "faq": [
      {
        "q": "How much ETH does a solo Ethereum validator need?",
        "a": "32 ETH per validator at deposit. After Pectra a validator can grow its effective balance up to 2,048 ETH by compounding, but the deposit that activates it is 32 ETH."
      },
      {
        "q": "How long is the Ethereum validator activation queue?",
        "a": "The queue depends on how much ETH is waiting. The protocol activates up to 256 ETH per epoch after Pectra; an empty queue means minutes, a large queue can mean days or weeks."
      },
      {
        "q": "What happens if I send a deposit with the wrong withdrawal address?",
        "a": "The validator is still created with those credentials. If the address is one you do not control, you cannot withdraw the funds; if you catch the mistake before activation, the only recovery is through a withdrawal credentials change, which requires the validator key or the old withdrawal key."
      },
      {
        "q": "Can I cancel a deposit after sending it?",
        "a": "No. The deposit contract has no reversal. The funds leave your execution wallet and belong to the validator; you can only get them back by exiting the validator after it activates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-withdrawal-credentials-mismatch.html",
        "t": "Ethereum withdrawal credentials mismatch",
        "d": "Why a wrong withdrawal prefix or address blocks withdrawals."
      },
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "Ethereum validator exit queue",
        "d": "How long a validator waits to exit and withdraw."
      },
      {
        "h": "/qa/crypto-eth-compounding-credentials-0x02.html",
        "t": "Ethereum 0x02 compounding credentials",
        "d": "How 0x02 credentials allow a validator to hold more than 32 ETH."
      }
    ]
  },
  {
    "slug": "crypto-eth-validator-consolidation-eip-7251",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Staking",
    "question": "What is EIP-7251 validator consolidation and the 2048 ETH maximum effective balance?",
    "shortQ": "EIP-7251, part of Pectra, raises the maximum effective balance of an Ethereum validator from 32 ETH to 2,048 ETH and lets a validator consolidate several 32 ETH validators into one by sending a consolidation request to the predeploy contract, so fewer keys earn rewards on the same stake",
    "title": "EIP-7251 Validator Consolidation and 2048 ETH Max | AutoCat",
    "desc": "EIP-7251 raises the maximum effective balance of an Ethereum validator to 2,048 ETH and adds a consolidation request contract so several validators can merge into one key.",
    "keywords": "eip-7251 consolidation, 2048 eth max effective balance, ethereum validator consolidation request, pectra maxeb, consolidation request predeploy, 0x02 credentials, validator merge",
    "lede": "Before Pectra every Ethereum validator capped its effective balance at 32 ETH. A validator holding 64 ETH earned rewards on 32 and the rest sat idle. EIP-7251, the maxEB change, raised that ceiling to 2,048 ETH and added a way for a 0x01 or 0x02 validator to merge other validators into itself. The result is fewer validator keys for the same stake and a much smaller exit queue when validators leave.",
    "short": [
      {
        "b": "The effective balance cap is now 2,048 ETH.",
        "t": "A validator with 0x02 credentials can earn rewards on up to 2,048 ETH of effective balance."
      },
      {
        "b": "Consolidation merges validators into one.",
        "t": "A consolidation request moves the stake of source validators into a target validator and exits the sources."
      },
      {
        "b": "The request goes through a predeploy contract.",
        "t": "The consolidation request contract at 0x0000BBdDc7CE488642fb579F8B00f3a590007251 charges a fee that rises with demand."
      }
    ],
    "blocks": [
      {
        "h": "What changed with EIP-7251",
        "p": [
          "The old rule capped effective balance at 32 ETH so every validator had the same weight. EIP-7251 keeps the 32 ETH minimum but allows a validator's effective balance to grow up to 2,048 ETH in 1 ETH increments, provided its withdrawal credentials are 0x02 (compounding). A 0x01 validator is still capped at 32 ETH until it switches.",
          "Alongside it, the execution layer gained a consolidation request predeploy: a transaction sent to the contract with the source validator's public key and the target's. The consensus layer processes these requests each block, up to the churn limit, and merges the source into the target. Consolidation is how a node operator with many 32 ETH validators shrinks to one large one."
        ],
        "table": {
          "head": [
            "Setting",
            "Before Pectra",
            "After EIP-7251"
          ],
          "rows": [
            [
              "Max effective balance",
              "32 ETH",
              "2,048 ETH with 0x02 credentials"
            ],
            [
              "Credential type for compounding",
              "0x01 only, capped at 32",
              "0x02 compounding"
            ],
            [
              "Merge validators",
              "Not possible",
              "Consolidation request predeploy"
            ],
            [
              "Churn measured in",
              "Number of validators",
              "ETH per epoch (up to 256)"
            ],
            [
              "Exit queue for many validators",
              "Count-based",
              "ETH-based, faster for large operators"
            ]
          ]
        }
      },
      {
        "h": "How to consolidate validators",
        "p": [
          "The target validator must have 0x02 credentials (or be a 0x01 validator that will be converted by the consolidation), and the request must be submitted from the withdrawal address of the source. The request names the source public key and the target public key. If source and target are the same key, the request converts a 0x01 validator to 0x02 without merging; that is the standard way to switch.",
          "The predeploy charges a fee that adjusts with the number of requests in recent blocks, so a quiet period is cheaper. Once processed, the source validator moves its balance into the target and exits; the target's effective balance rises in steps. Clients and staking dashboards such as the launchpad or a validator manager expose buttons for this so you rarely need to craft the calldata by hand."
        ],
        "code": {
          "lines": [
            "# consolidation request predeploy (EIP-7251):",
            "#   0x0000BBdDc7CE488642fb579F8B00f3a590007251",
            "",
            "# calldata: 48-byte source pubkey || 48-byte target pubkey",
            "#   self-consolidation (0x01 -> 0x02): source == target",
            "#   merge: source validator pubkey, target validator pubkey",
            "",
            "# sent from the withdrawal address of the source validator",
            "# fee: read current fee from the contract; dynamic, rises with demand",
            "",
            "# request is included in a block as an execution-layer request (EIP-7685)",
            "# consensus layer processes up to 256 ETH of churn per epoch",
            "",
            "# withdrawal request contract (EIP-7002) for exits:",
            "#   0x00000961Ef480Eb55e80D19ad83579A64c007002"
          ]
        }
      },
      {
        "h": "Effect on rewards and exits",
        "p": [
          "A consolidated validator earns rewards proportional to its effective balance, so its income grows with its stake without additional keys to manage. The operator runs one validator client instead of many, which reduces overhead. The tradeoff is concentration: a single key now controls up to 2,048 ETH, so key management and slashing protection matter more.",
          "Exits are also measured in ETH per epoch after Pectra. A large operator exiting many validators can now leave in fewer epochs than the old count-based churn allowed, which shortens the queue for everyone. If you consolidate, check that your withdrawal address can still sign consolidation requests and that your backup covers the new configuration."
        ],
        "ul": [
          "<b>Switch 0x01 to 0x02 first if you want compounding.</b> A 0x01 validator is still capped at 32 ETH.",
          "<b>Submit the request from the withdrawal address.</b> It is the credential that authorises it.",
          "<b>Consolidate when the fee is low.</b> The predeploy fee rises with demand.",
          "<b>Plan the target size.</b> One 2,048 ETH validator is harder to exit partially than several small ones."
        ],
        "warn": "Consolidating is irreversible in the sense that the source validator exits. Verify the source and target public keys on your own screen before sending the request."
      }
    ],
    "faq": [
      {
        "q": "What is the maximum effective balance of an Ethereum validator after Pectra?",
        "a": "2,048 ETH, up from 32 ETH, provided the validator has 0x02 compounding withdrawal credentials. A 0x01 validator remains capped at 32 ETH until switched."
      },
      {
        "q": "How do I consolidate two Ethereum validators?",
        "a": "Send a consolidation request to the EIP-7251 predeploy contract from the source validator's withdrawal address, naming the source and target public keys. The consensus layer merges the source balance into the target and exits the source."
      },
      {
        "q": "Does consolidation require 0x02 credentials?",
        "a": "The target must have 0x02 credentials or be converted to them by the same request. Converting a 0x01 validator to 0x02 is done with a self-consolidation request where source and target are the same key."
      },
      {
        "q": "Is consolidation mandatory?",
        "a": "No. A 32 ETH validator can stay as it is. Consolidation is optional and mainly benefits operators who run many validators and want fewer keys and compounding rewards."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-compounding-credentials-0x02.html",
        "t": "Ethereum 0x02 compounding credentials",
        "d": "How to switch a 0x01 validator to compounding 0x02."
      },
      {
        "h": "/qa/crypto-eth-validator-deposit-32-eth-activation.html",
        "t": "Ethereum validator deposit and activation",
        "d": "How a new validator is funded and joins the queue."
      },
      {
        "h": "/qa/crypto-ethereum-withdrawal-credentials-mismatch.html",
        "t": "Ethereum withdrawal credentials mismatch",
        "d": "Why the withdrawal address and prefix decide who controls the stake."
      }
    ]
  },
  {
    "slug": "crypto-eth-compounding-credentials-0x02",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Staking",
    "question": "What are 0x02 compounding withdrawal credentials, and how do I switch a 0x01 validator to 0x02?",
    "shortQ": "0x02 is the Pectra withdrawal credential that lets an Ethereum validator compound rewards up to 2,048 ETH instead of capping effective balance at 32; a 0x01 validator switches by sending a self-consolidation request with its own pubkey as source and target from its withdrawal address",
    "title": "Ethereum 0x02 Compounding Withdrawal Credentials | AutoCat",
    "desc": "A 0x02 withdrawal credential lets an Ethereum validator compound rewards up to 2,048 ETH. An existing 0x01 validator switches by sending a self-consolidation request from its withdrawal address.",
    "keywords": "0x02 withdrawal credentials, compounding credentials ethereum, switch 0x01 to 0x02, validator effective balance 2048, consolidation request self, pectra withdrawal credentials, 0x02 vs 0x01 validator",
    "lede": "An Ethereum validator's withdrawal credential is a 32-byte value stored on the Beacon Chain. Its first byte tells the protocol who can withdraw: 0x00 is an old BLS key, 0x01 is an execution address, and since Pectra 0x02 is an execution address with compounding allowed. Moving from 0x01 to 0x02 is a small transaction with a meaningful reward effect for anyone staking more than 32 ETH in one validator.",
    "short": [
      {
        "b": "0x01 pays rewards out; 0x02 compounds them.",
        "t": "With 0x01, rewards above 32 ETH are swept to the withdrawal address. With 0x02 they stay in the validator and raise its effective balance."
      },
      {
        "b": "0x02 supports up to 2,048 ETH.",
        "t": "A 0x02 validator can earn on up to 2,048 ETH of effective balance in 1 ETH steps."
      },
      {
        "b": "Switch by self-consolidation.",
        "t": "Send a consolidation request from the withdrawal address naming the validator's pubkey as both source and target."
      }
    ],
    "blocks": [
      {
        "h": "0x00, 0x01 and 0x02 credentials",
        "p": [
          "Withdrawal credentials are set at deposit and cannot be changed to a different owner without the withdrawal key. The first byte classifies the credential: <code>0x00</code> is a legacy BLS withdrawal key hash, <code>0x01</code> is an execution address that receives rewards and exited balances as they are swept, and <code>0x02</code> is an execution address that also allows the validator's effective balance to grow beyond 32 ETH by compounding rewards.",
          "0x02 does not change who owns the funds. It points at the same execution address. What changes is how rewards are handled: an 0x01 validator's balance above 32 ETH is swept out automatically to the withdrawal address, while a 0x02 validator keeps the rewards and its effective balance rises in 1 ETH increments, earning more."
        ],
        "table": {
          "head": [
            "Prefix",
            "Withdrawal owner",
            "Reward handling",
            "Max effective balance"
          ],
          "rows": [
            [
              "0x00",
              "BLS withdrawal key hash",
              "Requires credential change to withdraw",
              "32 ETH"
            ],
            [
              "0x01",
              "Execution address",
              "Rewards above 32 ETH swept out",
              "32 ETH"
            ],
            [
              "0x02",
              "Execution address (compounding)",
              "Rewards stay and raise effective balance",
              "2,048 ETH"
            ]
          ]
        }
      },
      {
        "h": "Switching from 0x01 to 0x02",
        "p": [
          "Pectra added a consolidation request predeploy. To convert a 0x01 validator to 0x02 without merging it into another, submit a request with the validator's own public key as both the source and the target, sent from its withdrawal address. This is the self-consolidation path. The consensus layer processes it like a consolidation and changes the credential type.",
          "You can also do it as part of a real consolidation: if the target is another validator you are merging into, the source becomes part of the target. Tools such as the Ethereum Foundation staking launchpad, EthStaker's guides and validator manager dashboards call the predeploy contract for you and read the current fee before submitting."
        ],
        "code": {
          "lines": [
            "# EIP-7251 consolidation predeploy:",
            "#   0x0000BBdDc7CE488642fb579F8B00f3a590007251",
            "",
            "# calldata: source_pubkey (48 bytes) || target_pubkey (48 bytes)",
            "#   self: source_pubkey == target_pubkey  -> 0x01 becomes 0x02",
            "",
            "# requirements:",
            "#   - tx must come from the validator's withdrawal address",
            "#   - pay the contract's current fee (read it first)",
            "#   - the validator must be active or pending with 0x01 credentials",
            "",
            "# after the request is processed:",
            "#   credentials become 0x02; rewards stay in the validator",
            "#   up to 2,048 ETH effective balance (1 ETH increments)"
          ]
        }
      },
      {
        "h": "What you gain and what to check",
        "p": [
          "A single 32 ETH validator gains little from 0x02 beyond keeping its rewards inside the validator; the main benefit is for stake above 32 ETH, whether from consolidation or a deposit larger than 32 ETH. Rewards compound without an extra sweep transaction, and the validator can absorb consolidations from other keys.",
          "Check the current fee of the predeploy contract and confirm your validator is not in the process of exiting. If you are running a 0x01 validator and have not changed the withdrawal address, a previous partial withdrawal sweep may have removed the excess balance; the switch still works and future rewards will compound from the current effective balance."
        ],
        "ul": [
          "<b>Switch only from the withdrawal address.</b> That is the address that controls the credential.",
          "<b>Read the predeploy fee first.</b> It moves with demand across recent blocks.",
          "<b>One request per validator.</b> A request names one source and one target.",
          "<b>Keep the validator key safe.</b> 0x02 still needs the signing key to attest and exit."
        ],
        "warn": "0x02 does not allow you to withdraw without the withdrawal address, and it does not make a validator untouchable by slashing. It only changes how rewards compound."
      }
    ],
    "faq": [
      {
        "q": "What is a 0x02 withdrawal credential?",
        "a": "A Pectra-era withdrawal credential that points at an execution address and allows the validator's effective balance to grow up to 2,048 ETH by compounding rewards instead of sweeping them out at 32 ETH."
      },
      {
        "q": "How do I convert my 0x01 validator to 0x02?",
        "a": "Send a self-consolidation request to the EIP-7251 predeploy contract from the validator's withdrawal address, with the validator's own public key as both source and target."
      },
      {
        "q": "Will my rewards stop being paid out after I switch to 0x02?",
        "a": "Yes, in the sense that they stay inside the validator and raise its effective balance instead of being swept to your withdrawal address. You can still withdraw the accumulated balance through a withdrawal request."
      },
      {
        "q": "Can a 0x00 validator switch directly to 0x02?",
        "a": "A 0x00 validator first sets an execution address with a BLS-to-execution change message. Depending on the tooling and timing the credential becomes 0x01 or 0x02; from 0x01 the self-consolidation path converts it to 0x02."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-withdrawal-credentials-mismatch.html",
        "t": "Ethereum withdrawal credentials mismatch",
        "d": "What the credential prefixes mean and why a wrong one blocks withdrawal."
      },
      {
        "h": "/qa/crypto-eth-validator-consolidation-eip-7251.html",
        "t": "EIP-7251 validator consolidation",
        "d": "How consolidation merges several validators into one key."
      },
      {
        "h": "/qa/crypto-eth-validator-deposit-32-eth-activation.html",
        "t": "Ethereum validator deposit and activation",
        "d": "How a validator is funded and enters the activation queue."
      }
    ]
  },
  {
    "slug": "crypto-eth-missed-attestation-penalty",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Staking",
    "question": "How much does a validator lose for missing an attestation, and what triggers the inactivity leak?",
    "shortQ": "A missed attestation costs only the reward it would have earned that epoch, a small fraction of a percent of the 32 ETH stake per day, but if more than a third of the stake stops attesting and finality is lost for four epochs the inactivity leak begins and penalties grow quadratically until two-thirds attest again",
    "title": "Ethereum Missed Attestation Penalty and Inactivity Leak | AutoCat",
    "desc": "A missed Ethereum attestation loses only the reward for that epoch. If finality is lost for four epochs an inactivity leak starts and penalties grow quadratically until two-thirds attest again.",
    "keywords": "ethereum missed attestation penalty, ethereum inactivity leak, validator offline penalty, attestation reward weights, ethereum validator downtime cost, inactivity leak quadratic, finality loss ethereum",
    "lede": "An Ethereum validator that goes offline does not get slashed for downtime. It simply stops earning the attestation rewards for each epoch it misses, which is a modest loss. The protocol's real penalty for mass downtime is the inactivity leak, a mechanism that protects the chain when finality itself is at risk.",
    "short": [
      {
        "b": "Missing an attestation loses the reward.",
        "t": "Each epoch a validator misses the source, target and head attestation components; it earns nothing for them and loses no principal."
      },
      {
        "b": "Four epochs without finality starts the leak.",
        "t": "If finality is lost for four epochs, the inactivity leak begins and non-attesting validators are penalised at an increasing rate."
      },
      {
        "b": "The leak ends when two-thirds attest.",
        "t": "The leak is the protocol's way to restore finality by shrinking the stake of the inactive validators until the active share reaches two-thirds."
      }
    ],
    "blocks": [
      {
        "h": "The normal penalty: you lose the reward",
        "p": [
          "Each epoch a validator is assigned to attest: source, target and head votes in a committee. The reward for each component depends on the total active stake and the validator's effective balance, and is on the order of a few thousandths of an ETH per year per component. If the validator is offline for an epoch, it simply does not receive those rewards. Its effective balance does not fall below 32 ETH from a brief outage.",
          "Losing a few hours of rewards is therefore minor: a validator that misses a day of attestations loses roughly the income of that day, a fraction of a percent of its 32 ETH. The much larger penalty, slashing, is reserved for provable protocol violations such as double-signing or surrounding votes, not for being offline."
        ],
        "table": {
          "head": [
            "Event",
            "What it costs",
            "That is"
          ],
          "rows": [
            [
              "Miss one epoch of attestations",
              "The rewards for that epoch only",
              "A tiny fraction of 0.01 ETH"
            ],
            [
              "Offline for a day",
              "One day of rewards",
              "A small fraction of a percent of 32 ETH"
            ],
            [
              "Miss a block proposal",
              "The proposal reward and fees",
              "About 0.03 to 0.1 ETH depending on state"
            ],
            [
              "Slashing (double vote)",
              "Initial penalty plus correlated penalty",
              "Up to the full stake in a mass-slashing event"
            ],
            [
              "Inactivity leak while finality is lost",
              "Quadratic penalties growing each epoch",
              "Can consume a large share of the stake"
            ]
          ]
        }
      },
      {
        "h": "The inactivity leak",
        "p": [
          "Finality needs two-thirds of the staked ETH to attest. If more than a third goes offline at once — a client bug, a network partition, a cloud outage — no new checkpoints can be finalized. After four epochs without finality (about 25 minutes), the inactive validators start paying the inactivity leak penalty. Unlike the normal reward loss, the leak drains balances so the active share of the total stake rises toward two-thirds even if nobody comes back online.",
          "The leak penalty starts small and grows quadratically with the number of epochs finality has been missing. That makes it effective: an attacker cannot keep a large share offline cheaply, and the honest majority does not need an external decision to restart the chain. When two-thirds of the stake attests again and finality returns, the leak stops and validators return to normal rewards."
        ],
        "code": {
          "lines": [
            "# simplified consensus rules (Altair/Bellatrix style):",
            "#   MIN_EPOCHS_TO_INACTIVITY_PENALTY = 4",
            "#   finality needs >= 2/3 of active stake attesting",
            "",
            "# when finality is missing for more than 4 epochs:",
            "#   penalty ~ effective_balance * inactivity_score / INACTIVITY_PENALTY_QUOTIENT",
            "#   inactivity_score grows each epoch without finality",
            "#   (quadratic in the number of epochs missed)",
            "",
            "# result:",
            "#   inactive validators lose balance faster each epoch",
            "#   active stake share rises toward 2/3 -> finality restored",
            "",
            "# normal online validator:",
            "#   reward per epoch = base_reward * weight / 64",
            "#   offline validator: loses its share, no leak penalty until 4 epochs"
          ]
        }
      },
      {
        "h": "Keeping a validator healthy",
        "p": [
          "Most missed attestations come from client or network problems: a validator machine that lost power, a clock that drifted, a missing execution client, a disk full, or an ISP outage. Monitoring the validator's attestation effectiveness and the beacon node's peer count catches most of these early. A second beacon node or a failover validator setup with the same keys but slashing protection is the standard redundancy.",
          "Never run the same validator keys on two machines at once without proper slashing protection interchange; that is exactly how double-signing slashing happens. A backup machine should only take over after the first is confirmed offline and the slashing protection database is transferred."
        ],
        "ul": [
          "<b>Treat downtime as lost income, not slashing.</b> Being offline is cheap compared with double-signing.",
          "<b>Monitor clock and peers.</b> A bad clock causes missed attestations even while online.",
          "<b>Do not duplicate keys carelessly.</b> Two live copies of one validator is a slashable offence.",
          "<b>Watch for leak conditions.</b> A leak affects every offline validator's balance much faster."
        ],
        "warn": "A validator that is offline does not get slashed. A validator that signs two different blocks or attestations at the same height does, and the penalty can be far larger than the downtime income lost."
      }
    ],
    "faq": [
      {
        "q": "How much does an Ethereum validator lose when it goes offline?",
        "a": "It loses the attestation rewards for each epoch it misses, a small fraction of a percent of its 32 ETH per day, and it is not slashed. The loss is much larger during an inactivity leak."
      },
      {
        "q": "What triggers the Ethereum inactivity leak?",
        "a": "Finality being lost for more than four epochs. That happens when more than a third of the staked ETH is not attesting, so no supermajority checkpoint can be justified."
      },
      {
        "q": "How long does the inactivity leak last?",
        "a": "Until two-thirds of the stake attests again and finality returns. The penalties grow quadratically while it lasts, pushing the inactive validators' balance down until the active share reaches the threshold."
      },
      {
        "q": "Is a missed block proposal penalised more than a missed attestation?",
        "a": "A missed proposal costs the reward and priority fees that block would have earned, which is larger than a single attestation but still not slashing. It is lost income, not a penalty on the stake."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-validator-slashing-penalty.html",
        "t": "Ethereum validator slashing penalty",
        "d": "What slashing is and how it differs from downtime."
      },
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "Ethereum validator exit queue",
        "d": "The queue to leave the validator set after requesting an exit."
      },
      {
        "h": "/qa/crypto-eth-finality-epochs-reorg.html",
        "t": "Ethereum finality and reorgs",
        "d": "How slots, epochs and finality work together."
      }
    ]
  },
  {
    "slug": "crypto-eth-transaction-types-0x0-to-0x4",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Transactions",
    "question": "What are Ethereum transaction types 0x0, 0x1, 0x2, 0x3 and 0x4?",
    "shortQ": "Ethereum encodes a transaction type in its first byte: 0x0 is legacy with a single gas price, 0x1 is EIP-2930 with an access list, 0x2 is EIP-1559 with max fee and priority fee, 0x3 is EIP-4844 carrying blobs, and 0x4 is EIP-7702 setting an EOA's code to a delegation",
    "title": "Ethereum Transaction Types 0x0 to 0x4 Explained | AutoCat",
    "desc": "Ethereum transactions come in types: 0x0 legacy, 0x1 EIP-2930 access list, 0x2 EIP-1559 dynamic fee, 0x3 EIP-4844 blob transaction and 0x4 EIP-7702 set-code delegation.",
    "keywords": "ethereum transaction type 0x2, transaction type 0x3 blob, eip-7702 0x4, type 1 access list transaction, legacy transaction type 0, ethereum typed transaction envelope, eip-2718",
    "lede": "Before EIP-2718 a transaction was one fixed RLP structure. Since 2021 Ethereum transactions are typed envelopes: the first byte is the type, followed by the payload for that type. Each new type adds a feature — access lists, dynamic fees, blobs, delegated accounts — without breaking older transactions.",
    "short": [
      {
        "b": "0x0 is the original legacy transaction.",
        "t": "One gasPrice field, no type byte on the wire; still valid and still used by some wallets."
      },
      {
        "b": "0x1 and 0x2 changed fees and access.",
        "t": "0x1 adds an access list to the legacy model; 0x2 is EIP-1559 with maxFeePerGas and maxPriorityFeePerGas."
      },
      {
        "b": "0x3 and 0x4 add blobs and delegation.",
        "t": "0x3 (EIP-4844) carries blob sidecars for rollup data; 0x4 (EIP-7702) sets an EOA's code to a delegation pointer."
      }
    ],
    "blocks": [
      {
        "h": "Typed transaction envelopes (EIP-2718)",
        "p": [
          "EIP-2718 defines a transaction as either the legacy RLP list or a type byte followed by an opaque payload: <code>TransactionType || TransactionPayload</code>. The type byte is not an RLP field; it is the first byte of the raw transaction. A legacy transaction's first byte is a list prefix (0xc0 or above), so the two forms never collide.",
          "The type tells nodes, wallets and indexers how to parse the payload. Type 2 has been the default for ordinary transactions since London; type 3 is used by rollups posting blobs; type 4 arrived with Pectra and is used by wallets that delegate an EOA to smart account code."
        ],
        "table": {
          "head": [
            "Type",
            "EIP",
            "Fee model",
            "Main use"
          ],
          "rows": [
            [
              "0x0 legacy",
              "original",
              "gasPrice",
              "Old transactions, simple senders"
            ],
            [
              "0x1",
              "EIP-2930",
              "gasPrice + accessList",
              "Access list to warm addresses/slots"
            ],
            [
              "0x2",
              "EIP-1559",
              "maxFeePerGas, maxPriorityFeePerGas",
              "Default transaction type today"
            ],
            [
              "0x3",
              "EIP-4844",
              "type 2 fee + blobFeeCap",
              "Rollups posting blob data"
            ],
            [
              "0x4",
              "EIP-7702",
              "type 2 fee + authorization list",
              "EOA delegating to smart account code"
            ]
          ]
        }
      },
      {
        "h": "When each type is used",
        "p": [
          "A wallet sending ETH or calling a contract today builds a type-2 transaction: it sets a max fee, a priority fee, an optional access list and a chain ID. Type 1 remains available when a caller wants to prepay warm access for many addresses or slots, though type 2 can carry an access list too.",
          "Type 3 transactions are created by rollup sequencers and data-availability posters. They carry one or more blobs — large chunks of data committed to by a versioned hash in the transaction body — plus <code>maxFeePerBlobGas</code>. The blob data itself travels beside the transaction and is pruned after about 18 days. Type 4 transactions include an authorization list signed by an EOA; each entry lets the EOA's code become a delegation to a contract address, which is how a normal account can behave like a smart account."
        ],
        "code": {
          "lines": [
            "# first bytes of a raw signed transaction:",
            "#   legacy: 0xf8... (RLP list)  no type byte",
            "#   0x01  || rlp([chainId, nonce, gasPrice, gasLimit, to, value,",
            "#                 data, accessList, yParity, r, s])",
            "#   0x02  || rlp([chainId, nonce, maxPriorityFeePerGas,",
            "#                 maxFeePerGas, gasLimit, to, value, data,",
            "#                 accessList, yParity, r, s])",
            "#   0x03  || rlp([...same as 0x02..., maxFeePerBlobGas,",
            "#                 blobVersionedHashes, yParity, r, s])",
            "#   0x04  || rlp([...type 2 fields..., authorizationList, ...])",
            "",
            "# decode one with a library:",
            "ethers.Transaction.from(raw).type   // 0, 1, 2, 3 or 4"
          ]
        }
      },
      {
        "h": "What a wallet shows you",
        "p": [
          "When a wallet or explorer shows a transaction, the type decides which fee fields appear. A type-2 transaction shows base fee, max fee and priority fee; a type-0 transaction shows only gas price. An explorer that misreads the type byte shows a garbage gas price or a failed decode.",
          "If a contract or tool needs to accept a new type, it must be updated. Type-3 blob transactions are only valid with a versioned hash and a blob sidecar; type-4 transactions need the authorization list parsed and the delegate code checked. An unexpected type byte from a wallet usually means the wallet is newer than the tool."
        ],
        "ul": [
          "<b>Use type 2 by default.</b> It is accepted everywhere and supports EIP-1559 fees.",
          "<b>Do not craft type 3 by hand.</b> Blob transactions need a sidecar and a blob gas calculation.",
          "<b>Check type 4 authorizations.</b> A delegated EOA runs contract code — only delegate to code you trust.",
          "<b>An unknown type byte is not corruption.</b> The parser is just older than the transaction."
        ],
        "warn": "A type-4 authorization signed for a malicious delegate contract can drain the account. Approval fatigue is as dangerous as a token approval."
      }
    ],
    "faq": [
      {
        "q": "What is a type-2 Ethereum transaction?",
        "a": "An EIP-1559 transaction with maxFeePerGas and maxPriorityFeePerGas instead of a single gasPrice. It is the standard transaction type used by wallets for ordinary sends and contract calls today."
      },
      {
        "q": "What is a type-3 blob transaction?",
        "a": "An EIP-4844 transaction that carries one or more blobs, large data chunks committed to by versioned hashes, with a separate maxFeePerBlobGas. Rollups use it to post data to Ethereum cheaply."
      },
      {
        "q": "What is a type-4 transaction (EIP-7702)?",
        "a": "A Pectra transaction carrying an authorization list that sets an EOA's code to a delegation pointer to a smart contract. It lets a regular account execute smart-account code for that transaction or persistently."
      },
      {
        "q": "Is the legacy type-0 transaction still valid?",
        "a": "Yes. Legacy transactions remain valid and accepted; a wallet only stops producing them because type-2 fees are more predictable and are the default on every major network."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-7702-delegation-phishing-sweep.html",
        "t": "EIP-7702 delegation phishing sweep",
        "d": "How a malicious type-4 delegation can drain an account."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Ethereum blob fee spike (EIP-4844)",
        "d": "How type-3 blob transactions are priced."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "EIP-1559 max fee below base fee",
        "d": "Why a type-2 transaction can wait when its fee cap is too low."
      }
    ]
  },
  {
    "slug": "crypto-eth-selfdestruct-eip-6780",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · EVM",
    "question": "Why doesn't SELFDESTRUCT delete my contract anymore after EIP-6780?",
    "shortQ": "EIP-6780, activated with Dencun in March 2024, changed SELFDESTRUCT so a contract is only deleted when it was created in the same transaction; otherwise the opcode just sends its ETH balance to the target and the code and storage stay in place",
    "title": "SELFDESTRUCT After EIP-6780: What Actually Happens | AutoCat",
    "desc": "After EIP-6780 a SELFDESTRUCT call deletes a contract only if it was created in the same transaction. Otherwise it just transfers the contract's ETH and leaves the code and storage intact.",
    "keywords": "eip-6780 selfdestruct, selfdestruct not deleting contract, cancun selfdestruct change, solidity selfdestruct removed, contract code stays after selfdestruct, create2 redeploy same address, eip-6780 same transaction",
    "lede": "SELFDESTRUCT once deleted a contract's code and storage and sent its balance away. That power was hard to make safe in a stateless future: accounts that vanish complicate proofs and can break contracts that assume a fixed address. EIP-6780 narrowed the opcode to the one case that needed it — a contract that self-destructs during its own creation — and left the rest as a plain balance transfer.",
    "short": [
      {
        "b": "Same-transaction creation still deletes.",
        "t": "A contract created and destroyed within one transaction is removed as before."
      },
      {
        "b": "Everything else keeps its code.",
        "t": "A contract that destroys itself in a later transaction sends its ETH to the target but retains code and storage."
      },
      {
        "b": "The old patterns break.",
        "t": "Contracts that used destroy-and-redeploy with CREATE2 no longer free the address or reset state."
      }
    ],
    "blocks": [
      {
        "h": "What SELFDESTRUCT used to do and what it does now",
        "p": [
          "Before Dencun, <code>SELFDESTRUCT</code> marked the contract for deletion at the end of the transaction: its code and storage were removed, its nonce reset, and its balance sent to a beneficiary. A factory could deploy a child with CREATE2, use it, destroy it, and redeploy different code at the same address. That made the address's historical state ambiguous and made gas refunds and state proofs complicated.",
          "EIP-6780 keeps deletion only when the contract was created in the same transaction (the factory-child pattern inside one transaction). For any contract that existed in a previous block, SELFDESTRUCT now behaves like a send of its entire balance to the beneficiary; the code stays and can still be called, and the storage is untouched."
        ],
        "table": {
          "head": [
            "Case",
            "Code after call",
            "Storage after call",
            "Balance"
          ],
          "rows": [
            [
              "Contract created in the same transaction",
              "Deleted",
              "Cleared",
              "Sent to beneficiary"
            ],
            [
              "Contract from an earlier transaction",
              "Kept",
              "Kept",
              "Sent to beneficiary (contract becomes empty of ETH)"
            ],
            [
              "Factory child destroyed in the creation transaction",
              "Deleted",
              "Cleared",
              "Sent"
            ],
            [
              "CREATE2 redeploy at same address later",
              "Reverts if code exists",
              "Stale state remains",
              "N/A"
            ]
          ]
        }
      },
      {
        "h": "Detecting the change in code and traces",
        "p": [
          "On chain, a post-6780 SELFDESTRUCT shows as a value transfer from the contract to the beneficiary, with the contract account still present afterwards and its storage intact. If you redeploy a contract at the same address using CREATE2 after an old-style self-destruct was supposed to free it, the deployment reverts because code is already there.",
          "Tools that rely on selldestruct for refunds — the old gas refund for clearing storage was removed by EIP-3529 in London — or for deleting a contract should be rewritten. A common replacement is a destroy flag that makes every function revert once set, leaving the code in place but inert."
        ],
        "code": {
          "lines": [
            "// Solidity: SELFDESTRUCT still compiles and sends the balance",
            "function kill(address payable to) external onlyOwner {",
            "    selfdestruct(to);   // post-EIP-6780: only deletes if same-tx creation",
            "}",
            "",
            "// safe replacement: freeze the contract instead of deleting it",
            "bool public frozen;",
            "modifier notFrozen() { require(!frozen, \"frozen\"); _; }",
            "function freeze() external onlyOwner { frozen = true; }",
            "",
            "// same-transaction case: factory creates and destroys in one tx",
            "//   the code is still removed and the address can be reused",
            "",
            "// EIP-6780 checks:",
            "//   existed_before_tx = (contract nonce > 0 or code was non-empty)",
            "//   if it existed before -> keep code and storage"
          ]
        }
      },
      {
        "h": "Migrating contracts that relied on destroy-and-redeploy",
        "p": [
          "If a system used CREATE2 plus SELFDESTRUCT to release an address or upgrade logic, it is broken on post-Dencun networks. The standard upgrade pattern is a proxy with an implementation pointer (ERC-1967) or a beacon, which never deletes the proxy's address. A factory that mints ephemeral contracts in one transaction still works because deletion happens in the creating transaction.",
          "If you want to send trapped ETH out of a contract after EIP-6780, SELFDESTRUCT still works for that: the balance moves to the beneficiary. What you cannot do is make the code disappear so a different contract can take its place at the same address."
        ],
        "ul": [
          "<b>Assume code persists.</b> Design upgrades around proxies, not deletion.",
          "<b>Freeze instead of destroy.</b> A boolean flag makes functions revert without removing code.",
          "<b>Do not rely on address reuse.</b> A CREATE2 address with deployed code cannot be redeployed.",
          "<b>SELFDESTRUCT still moves ETH.</b> For balance recovery it remains usable."
        ],
        "warn": "Deleting a contract does not erase history. Previous state and logs stay on chain and indexers continue to see them; EIP-6780 only makes the current state match that reality."
      }
    ],
    "faq": [
      {
        "q": "Does SELFDESTRUCT delete a contract after EIP-6780?",
        "a": "Only if the contract was created in the same transaction. A contract deployed in an earlier block keeps its code and storage; SELFDESTRUCT just transfers its ETH balance to the beneficiary."
      },
      {
        "q": "When was EIP-6780 activated?",
        "a": "With the Dencun upgrade in March 2024, alongside EIP-4844 and EIP-1153. It affects all EVM chains that implemented Dencun or later."
      },
      {
        "q": "Can I still redeploy a contract at the same address with CREATE2?",
        "a": "Only if the previous contract was created and destroyed in the same transaction or never had code. After EIP-6780 a self-destructed old contract still occupies its address, so CREATE2 deployment reverts."
      },
      {
        "q": "Why did Ethereum change SELFDESTRUCT?",
        "a": "Deleting accounts that existed across transactions made state proofs and future stateless clients complex and made contract addresses ambiguous. EIP-6780 limits deletion to the creation transaction where the pattern is actually used."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-solidity-arithmetic-overflow-panic-0x11.html",
        "t": "Solidity arithmetic overflow panic 0x11",
        "d": "Another EVM behaviour change that trips contracts up."
      },
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Etherscan bytecode verification mismatch",
        "d": "Why code that changed after deployment will not match a source."
      },
      {
        "h": "/qa/crypto-eth-create-vs-create2-contract-address.html",
        "t": "CREATE vs CREATE2 contract addresses",
        "d": "How deterministic addresses work and why address reuse changed."
      }
    ]
  },
  {
    "slug": "crypto-eth-create-vs-create2-contract-address",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · EVM",
    "question": "How is an Ethereum contract address calculated with CREATE versus CREATE2?",
    "shortQ": "CREATE derives the address from the sender and its nonce as keccak256(rlp([sender, nonce]))[12:], while CREATE2 derives it from 0xff, the sender, a salt and keccak256(init_code), which makes the address predictable before deployment and independent of the deployer's nonce",
    "title": "CREATE vs CREATE2: How Contract Addresses Are Computed | AutoCat",
    "desc": "CREATE derives a contract address from the deployer and its nonce; CREATE2 uses a salt and the init code hash, so the address can be predicted before deployment and is the same across chains.",
    "keywords": "ethereum create2 address, create vs create2, contract address with salt, keccak256 rlp sender nonce, counterfactual contract address, create2 0xff formula, deterministic deployment proxy",
    "lede": "Ethereum contract addresses are not chosen; they are hashes. The oldest method, CREATE, hashes the deployer's address and nonce, so the address depends on how many contracts the deployer has already created. CREATE2, added in Constantinople, hashes a salt and the init code instead, so the address can be computed before the contract exists and is the same on every chain for the same inputs.",
    "short": [
      {
        "b": "CREATE uses sender and nonce.",
        "t": "address = keccak256(rlp([sender, nonce]))[12:]. Change the nonce and the address changes."
      },
      {
        "b": "CREATE2 uses salt and init code.",
        "t": "address = keccak256(0xff ++ sender ++ salt ++ keccak256(init_code))[12:]."
      },
      {
        "b": "CREATE2 is predictable across chains.",
        "t": "The same factory, salt and init code produce the same address on any EVM chain."
      }
    ],
    "blocks": [
      {
        "h": "The two formulas",
        "p": [
          "CREATE is an opcode and a transaction type since the beginning. The address is the last 20 bytes of the Keccak-256 of the RLP encoding of the deployer's address and its current nonce. Every deployed contract increases the deployer's nonce, so a factory produces a sequence of addresses that only it can predict if it tracks its own nonce.",
          "CREATE2 takes four inputs: a fixed 0xff byte, the deployer's address, a 32-byte salt chosen by the deployer, and the Keccak-256 of the init code (the deployment bytecode). The first 20 bytes of the Keccak-256 of their concatenation are the address. Because the nonce does not appear, anyone can compute the address before deployment as long as they know the factory address, the salt and the init code."
        ],
        "table": {
          "head": [
            "Aspect",
            "CREATE",
            "CREATE2"
          ],
          "rows": [
            [
              "Inputs",
              "sender, nonce",
              "0xff, sender, salt, keccak256(init_code)"
            ],
            [
              "Predictable before deployment",
              "Only by the deployer tracking nonce",
              "Yes, by anyone with the inputs"
            ],
            [
              "Same across chains",
              "Only if deployer address and nonce match",
              "Yes for the same factory, salt and init code"
            ],
            [
              "Redeploy at same address",
              "No",
              "Only if the old contract is gone (EIP-6780 limits this)"
            ],
            [
              "Used by",
              "Ordinary deployments, create()",
              "Factories, counterfactual wallets, deterministic deployers"
            ]
          ]
        }
      },
      {
        "h": "Computing both in code",
        "p": [
          "The formulas are simple enough to implement in Solidity, TypeScript or Python. A common pattern is a factory that mines a salt off chain until the resulting CREATE2 address has a desired prefix, then deploys with that salt. Counterfactual wallets use the same idea: the wallet address is computed from the factory, salt and implementation code before the wallet is deployed, and the first transaction both funds and deploys it.",
          "In Solidity, <code>create</code> and <code>create2</code> return the new address and revert on failure. Libraries such as OpenZeppelin's Clones and the Create2 helper wrap them with the offset trick used to hash the init code without copying it."
        ],
        "code": {
          "lines": [
            "// Solidity:",
            "address a1 = address(new Child());        // CREATE",
            "address a2 = address(new Child{salt: bytes32(salt)}()); // CREATE2",
            "",
            "// TypeScript (ethers v6):",
            "// CREATE",
            "const addr1 = ethers.getCreateAddress({ from: deployer, nonce: 0 });",
            "// CREATE2",
            "const addr2 = ethers.getCreate2Address(",
            "  factory, salt, ethers.keccak256(initCode)",
            ");",
            "",
            "// manual formula:",
            "// CREATE : keccak256(rlp([sender, nonce]))[12:]",
            "// CREATE2: keccak256(0xff || sender || salt || keccak256(init_code))[12:]"
          ]
        }
      },
      {
        "h": "Where CREATE2 is used and its gotchas",
        "p": [
          "CREATE2 is used by deterministic deployment proxies that put the same contract at the same address on every chain, by account-abstraction wallets whose address is the CREATE2 hash of the owner, by factories that mint many cheap clones, and by contracts that need to know the address of a not-yet-deployed contract.",
          "Two gotchas remain. First, EIP-6780 means an old self-destructed contract no longer frees its address, so a CREATE2 deployment reverts if code already exists there. Second, the init code hash includes compiler settings and constructor arguments; a one-character difference produces a completely different address."
        ],
        "ul": [
          "<b>Use CREATE2 for cross-chain consistency.</b> The same factory and salt give the same address everywhere.",
          "<b>Include constructor arguments in the init code hash.</b> They are part of the address.",
          "<b>Remember EIP-6780.</b> An old contract keeps its address even after self-destruct.",
          "<b>Verify the factory address.</b> The same salt at a different factory gives a different address."
        ],
        "warn": "An address computed with CREATE2 is only as good as its factory. If the factory is not deployed yet, or is at a different address on a chain, the predicted address will never hold code."
      }
    ],
    "faq": [
      {
        "q": "What is the formula for a CREATE contract address?",
        "a": "The last 20 bytes of keccak256(rlp([sender_address, nonce])). The sender is the deployer and the nonce is the deployer's transaction count at the moment of creation."
      },
      {
        "q": "What is the CREATE2 address formula?",
        "a": "The last 20 bytes of keccak256(0xff ++ sender_address ++ salt ++ keccak256(init_code)), where salt is a 32-byte value chosen by the deployer."
      },
      {
        "q": "Why is the CREATE2 address the same on different chains?",
        "a": "It depends only on the factory address, the salt and the init code hash, not on the block, nonce or chain ID. Deploying the same factory with the same salt and code produces the same address on every EVM chain."
      },
      {
        "q": "Can a contract be redeployed at the same CREATE2 address?",
        "a": "Only if the previous contract was removed. Before EIP-6780 a self-destructed contract freed its address; after EIP-6780 the code persists and a second CREATE2 deployment at that address reverts."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-address-bad-checksum-invalid.html",
        "t": "Ethereum address bad checksum invalid",
        "d": "How EIP-55 checksum encodes an address for display."
      },
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Etherscan bytecode verification mismatch",
        "d": "Why compiled init code and deployed bytecode must match the source."
      },
      {
        "h": "/qa/crypto-solidity-arithmetic-overflow-panic-0x11.html",
        "t": "Solidity arithmetic overflow panic 0x11",
        "d": "Another EVM rule that catches contracts out."
      }
    ]
  },
  {
    "slug": "crypto-eth-erc1967-proxy-storage-slot",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Proxies",
    "question": "How do ERC-1967 proxy contracts store the implementation address, and how do I read it?",
    "shortQ": "ERC-1967 stores the implementation address at a fixed storage slot, keccak256('eip1967.proxy.implementation') minus 1, so the proxy's own variables can never collide with it; read it with eth_getStorageAt at that slot or through the implementation() helper",
    "title": "ERC-1967 Proxy Storage Slots and Implementation Address | AutoCat",
    "desc": "ERC-1967 proxies keep the implementation address at keccak256('eip1967.proxy.implementation') - 1, a slot ordinary state cannot collide with. Read it with eth_getStorageAt.",
    "keywords": "erc1967 proxy slot, eip1967 implementation slot, proxy storage slot keccak, eth_getStorageAt implementation, transparent proxy vs uups, beacon proxy slot, contract upgrade storage collision",
    "lede": "Upgradeable contracts keep the state in a proxy and the logic in an implementation contract. The proxy needs to store a pointer to that implementation without colliding with the state variables of the logic it delegates to. ERC-1967 solves this by placing the pointer in a storage slot derived from a hash, far outside the range a compiler assigns to normal variables.",
    "short": [
      {
        "b": "The slot is a keccak hash minus one.",
        "t": "Implementation slot = keccak256('eip1967.proxy.implementation') - 1. Because the compiler would never assign such a slot by accident, it cannot collide with the proxy's storage."
      },
      {
        "b": "Read it with eth_getStorageAt.",
        "t": "The last 20 bytes of the 32-byte value at that slot are the implementation address."
      },
      {
        "b": "Beacon proxies store a beacon instead.",
        "t": "A beacon proxy points at a beacon contract that itself holds the implementation, at its own ERC-1967 beacon slot."
      }
    ],
    "blocks": [
      {
        "h": "Why a fixed slot instead of a normal variable",
        "p": [
          "In Solidity, state variables occupy storage slots starting at 0 and going up in declaration order. A proxy and its implementation share the same storage. If the proxy declared <code>address implementation</code> as its first variable, the implementation's own first variable would overwrite it. ERC-1967 avoids the collision by choosing a slot derived from a long hash string, so no compiler-assigned variable will ever land there.",
          "The standard defines three slots: the implementation slot, an admin slot for the proxy admin and a beacon slot for beacon proxies. Some proxies also use slots for rollback or other roles, but the three ERC-1967 base slots are what block explorers and tools look for."
        ],
        "table": {
          "head": [
            "Item",
            "Slot derivation",
            "Value"
          ],
          "rows": [
            [
              "Implementation",
              "keccak256('eip1967.proxy.implementation') - 1",
              "Implementation address in the last 20 bytes"
            ],
            [
              "Admin",
              "keccak256('eip1967.proxy.admin') - 1",
              "Proxy admin address"
            ],
            [
              "Beacon",
              "keccak256('eip1967.proxy.beacon') - 1",
              "Beacon contract address"
            ]
          ]
        }
      },
      {
        "h": "Reading the implementation slot",
        "p": [
          "Call <code>eth_getStorageAt</code> at the proxy address and the implementation slot; the result is a 32-byte value whose last 20 bytes are the implementation address. Explorers that support proxies do this automatically and show a 'Read as Proxy' tab. UUPS proxies also expose an <code>implementation()</code> view function, which reads the same slot; OpenZeppelin's ERC1967Utils provides the constants and helpers.",
          "The implementation slot value is a 160-bit address left-padded with zeros in the 32-byte word. If you read the admin slot on a transparent proxy, you will find the admin address; on a UUPS proxy, the admin slot holds the zero address because UUPS puts the upgrade logic in the implementation."
        ],
        "code": {
          "lines": [
            "# compute the implementation slot:",
            "cast keccak \"eip1967.proxy.implementation\"",
            "# then subtract 1:",
            "#   0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc",
            "",
            "# read it with cast (Foundry):",
            "cast storage 0xProxyAddress \\",
            "  0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc",
            "",
            "# or JSON-RPC eth_getStorageAt:",
            "#   params: [proxy, 0x3608...bbc, \"latest\"]",
            "#   result: 0x0000...0000<20-byte implementation address>",
            "",
            "# some proxies expose implementation() as a view function"
          ]
        }
      },
      {
        "h": "Transparent, UUPS and beacon proxies",
        "p": [
          "A transparent proxy (OpenZeppelin TransparentUpgradeableProxy) routes calls based on the caller: the admin can call admin functions and cannot fall through, while other callers are delegated to the implementation. It uses both the implementation and admin slots. A UUPS proxy (ERC-1822) delegates all calls including upgrades to the implementation, which contains the <code>upgradeToAndCall</code> function; it only uses the implementation slot.",
          "A beacon proxy delegates to a beacon contract that returns the implementation address, so many proxies can be upgraded together by changing one beacon. Each variant stores its pointers at the ERC-1967 slots, which is why tools can identify the implementation regardless of which pattern a project uses."
        ],
        "ul": [
          "<b>Look for the proxy marker.</b> Explorers with proxy support show it; otherwise read the slot.",
          "<b>Read both implementation and admin on transparent proxies.</b> The admin controls upgrades.",
          "<b>UUPS needs the implementation to have upgrade logic.</b> A transparent proxy does not.",
          "<b>Beacon upgrades affect every proxy that points at the beacon.</b> Check which pattern you are looking at."
        ],
        "warn": "The implementation address is not the address you call. Send transactions to the proxy, which holds the state and delegates the call; sending directly to the implementation usually does nothing or reverts."
      }
    ],
    "faq": [
      {
        "q": "What is the ERC-1967 implementation storage slot?",
        "a": "keccak256('eip1967.proxy.implementation') - 1, which equals 0x360894a13ba1a3210667c828492db98dca3e2076cc3735a920a3ca505d382bbc. It holds the implementation address in its last 20 bytes."
      },
      {
        "q": "How do I read a proxy's implementation address?",
        "a": "Call eth_getStorageAt on the proxy at the implementation slot and take the last 20 bytes, or call the implementation() view function if the proxy exposes it. Block explorers with proxy support show it directly."
      },
      {
        "q": "What is the difference between transparent and UUPS proxies?",
        "a": "A transparent proxy separates the admin role and uses an admin slot for upgrades. A UUPS proxy puts upgrade logic in the implementation and does not use an admin slot. Both store the implementation at the same ERC-1967 slot."
      },
      {
        "q": "Why is the slot a hash minus one?",
        "a": "The hash produces a 256-bit value unlikely to collide with compiler-assigned storage, and subtracting one avoids the zero slot and other special values. The convention lets every tool find the pointer without knowing the proxy's source code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-etherscan-bytecode-verification-mismatch.html",
        "t": "Etherscan bytecode verification mismatch",
        "d": "Why a proxy's implementation code may not match the source you expect."
      },
      {
        "h": "/qa/crypto-ethereum-address-bad-checksum-invalid.html",
        "t": "Ethereum address bad checksum invalid",
        "d": "How a 20-byte address is printed and verified."
      },
      {
        "h": "/qa/crypto-eth-create-vs-create2-contract-address.html",
        "t": "CREATE vs CREATE2 contract addresses",
        "d": "How the implementation and proxy addresses were derived."
      }
    ]
  },
  {
    "slug": "crypto-eth-erc721-vs-erc1155",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Tokens",
    "question": "What is the difference between ERC-721 and ERC-1155 NFTs?",
    "shortQ": "ERC-721 gives every token a unique ID with its own owner and one token per contract ID, while ERC-1155 is a multi-token standard where a contract holds many token IDs, fungible or not, with balances and batch transfers in one interface",
    "title": "ERC-721 vs ERC-1155: NFT Token Standards Compared | AutoCat",
    "desc": "ERC-721 is one unique token per ID with a single owner. ERC-1155 is a multi-token standard with per-ID balances, fungible or non-fungible, and batch transfers in one contract.",
    "keywords": "erc721 vs erc1155, erc1155 multi token standard, erc721 ownerOf, erc1155 balanceOf batch transfer, nft token standard difference, erc1155 metadata uri, safeTransferFrom",
    "lede": "Both standards can represent non-fungible tokens, but they model ownership differently. ERC-721 is built for collections where every token is unique and has one owner. ERC-1155 is a general multi-asset ledger: one contract can hold fungible currencies, game items with quantities and unique NFTs side by side, with batch operations that move many of them in one transaction.",
    "short": [
      {
        "b": "ERC-721: one owner per token ID.",
        "t": "Each token ID has exactly one owner and is always unique; transfers move ownership of a single ID."
      },
      {
        "b": "ERC-1155: balances per token ID.",
        "t": "The contract tracks how many copies of each ID each account holds, so one ID can be a stack of 1,000 gold coins or a single ticket."
      },
      {
        "b": "ERC-1155 batch operations.",
        "t": "safeBatchTransferFrom moves several IDs in one call, and the standard also covers approval and metadata for all IDs in a single contract."
      }
    ],
    "blocks": [
      {
        "h": "Two data models",
        "p": [
          "ERC-721 stores a mapping from token ID to owner plus a per-owner token list. Every ID is non-fungible by definition: there is exactly one. To check ownership you call <code>ownerOf(tokenId)</code>; to transfer you call <code>safeTransferFrom(from, to, tokenId)</code>. An ERC-721 contract is usually one collection with one metadata base URI.",
          "ERC-1155 stores balances: <code>balanceOf(account, id)</code>. An ID can have a supply of one (an NFT) or millions (a currency or a game resource). The same contract can hold many IDs and the metadata URI is per ID with the <code>{id}</code> placeholder. Approvals are simpler: setting an operator gives them control of all IDs, and batches move several IDs at once."
        ],
        "table": {
          "head": [
            "Feature",
            "ERC-721",
            "ERC-1155"
          ],
          "rows": [
            [
              "Ownership model",
              "tokenId -> owner",
              "account, tokenId -> balance"
            ],
            [
              "Fungible tokens in same contract",
              "No (one unique token per ID)",
              "Yes (any balance per ID)"
            ],
            [
              "Batch transfer",
              "No (one token per call)",
              "Yes (safeBatchTransferFrom)"
            ],
            [
              "Metadata",
              "tokenURI(tokenId)",
              "uri(id) with {id} placeholder"
            ],
            [
              "Approvals",
              "per token or setApprovalForAll",
              "operator per account (all IDs)"
            ],
            [
              "Typical use",
              "PFP collections, 1-of-1 art",
              "Games, tickets, editions, multi-asset"
            ]
          ]
        }
      },
      {
        "h": "Interfaces in practice",
        "p": [
          "A marketplace that lists ERC-721 and ERC-1155 has to call different functions. For 721 it asks <code>ownerOf</code> and transfers with one token; for 1155 it asks <code>balanceOf</code> and transfers an amount of an ID. Both standards support <code>setApprovalForAll</code>, which is the function a wallet drainer most often asks users to sign — an approval that covers every token in the collection.",
          "Decoding matters for indexers: an ERC-721 Transfer event has <code>from, to, tokenId</code> indexed, while an ERC-1155 TransferSingle event adds the operator and an amount, and TransferBatch adds arrays of IDs and values. An indexer that treats a 1155 transfer as a 721 transfer will record the wrong owner or amount."
        ],
        "code": {
          "lines": [
            "// ERC-721 core",
            "function ownerOf(uint256 tokenId) external view returns (address);",
            "function safeTransferFrom(address from, address to, uint256 tokenId) external;",
            "event Transfer(address indexed from, address indexed to, uint256 indexed tokenId);",
            "",
            "// ERC-1155 core",
            "function balanceOf(address account, uint256 id) external view returns (uint256);",
            "function safeTransferFrom(address from, address to, uint256 id, uint256 amount, bytes calldata data) external;",
            "function safeBatchTransferFrom(address from, address to, uint256[] calldata ids, uint256[] calldata amounts, bytes calldata data) external;",
            "event TransferSingle(address indexed operator, address indexed from, address indexed to, uint256 id, uint256 value);",
            "event TransferBatch(address indexed operator, address indexed from, address indexed to, uint256[] ids, uint256[] values);"
          ]
        }
      },
      {
        "h": "Which one to use and common confusions",
        "p": [
          "For a standard 10,000-piece avatar collection, ERC-721 is the expected standard and marketplaces list it natively. For a game with items, stackable resources, tickets with quantities or editions of a piece, ERC-1155 is more efficient: one batch transfer can send a whole inventory in a single transaction and one contract holds many asset types.",
          "The confusion usually comes from wallets and explorers showing an ERC-1155 balance as if it were a single NFT, or a tiny spam transfer of an unknown 1155 token appearing as a 'collectible'. Setting approval for all on an ERC-1155 contract grants access to every token ID in it, which is a larger exposure than approving one ERC-721 token ID."
        ],
        "ul": [
          "<b>ERC-721 for one-of-a-kind collections.</b> ERC-1155 for quantities and mixed assets.",
          "<b>Check the standard before approving.</b> setApprovalForAll covers every ID in ERC-1155.",
          "<b>Do not trust a displayed balance as ownership.</b> An ERC-1155 balance of 1 and a spam airdrop look the same in many wallets.",
          "<b>Use batch transfers for 1155 inventories.</b> One transaction instead of many."
        ],
        "warn": "A wallet prompt to set approval for all on an unknown ERC-1155 contract is a common drainer pattern. Revoke it as soon as you notice and never sign it from a link you did not open yourself."
      }
    ],
    "faq": [
      {
        "q": "Can ERC-1155 represent a unique NFT?",
        "a": "Yes. An ERC-1155 token ID with a total supply of one behaves as an NFT, and the contract can also hold fungible IDs with larger supplies in the same standard."
      },
      {
        "q": "Why do game items often use ERC-1155?",
        "a": "A game has many item types, quantities and batch transfers. ERC-1155 stores balances per ID in one contract and can move a whole inventory in one safeBatchTransferFrom call."
      },
      {
        "q": "Is ERC-721 more secure than ERC-1155?",
        "a": "Neither standard is inherently more secure. Both rely on approvals and safe-transfer callbacks. ERC-1155 approvals cover all IDs in the contract, so an operator approval is a broader permission."
      },
      {
        "q": "How do I know which standard a contract uses?",
        "a": "Check the contract on an explorer or call supportsInterface with the ERC-165 interface IDs: 0x80ac58cd for ERC-721 and 0xd9b67a26 for ERC-1155."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "setApprovalForAll NFT drainer",
        "d": "How the setApprovalForAll prompt is abused to drain a wallet."
      },
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval, defined",
        "d": "What an approval allows a contract to move."
      },
      {
        "h": "/glossary/metadata-update-authority.html",
        "t": "Metadata update authority, defined",
        "d": "Who can change the metadata an NFT points to."
      }
    ]
  },
  {
    "slug": "crypto-eth-erc1271-contract-signature",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Accounts",
    "question": "How does a smart contract wallet validate a signature with ERC-1271?",
    "shortQ": "ERC-1271 adds isValidSignature(bytes32 hash, bytes signature) to a contract, which returns the magic value 0x1626ba7e when the signature is valid for the contract's owner or policy, letting apps accept signatures from Safe and other smart accounts",
    "title": "ERC-1271: How Contracts Validate Signatures | AutoCat",
    "desc": "ERC-1271 lets a smart contract wallet prove a signature is valid through isValidSignature, returning the magic value 0x1626ba7e. Dapps use it to log in smart accounts without an ECDSA key.",
    "keywords": "erc1271 isValidSignature, 0x1626ba7e magic value, smart contract wallet signature, eip-1271 login, safe signature validation, sign in with ethereum contract, ecdsa vs contract signature",
    "lede": "An ordinary Ethereum account signs a message with its private key and anyone can verify it with ecrecover. A smart contract wallet has no private key: its control can be a multisig, a passkey, a session key or a social recovery policy. ERC-1271 gives dapps a standard question to ask such a wallet: is this signature valid for this hash?",
    "short": [
      {
        "b": "The wallet answers a question.",
        "t": "isValidSignature(hash, signature) is a view function the contract implements with its own policy."
      },
      {
        "b": "0x1626ba7e means yes.",
        "t": "The function returns the 4-byte magic value 0x1626ba7e for a valid signature, and anything else or a revert for an invalid one."
      },
      {
        "b": "Dapps use it to log in smart accounts.",
        "t": "When the signer address has code, a login flow calls ERC-1271 instead of ecrecover."
      }
    ],
    "blocks": [
      {
        "h": "Why EOAs and contracts need different checks",
        "p": [
          "For an EOA the check is mechanical: recover the public key from the signature and compare the address. That cannot work for a contract address, which has no key. A Safe account owned by three signers should accept a signature only when the configured threshold is met; a session-key wallet might accept a signature from a key valid for one hour. ERC-1271 lets each contract define its own valid-signature rule behind one interface.",
          "Without ERC-1271, a dapp would have to know every wallet implementation. With it, a login flow checks whether the claimed signer address has code; if it does, it calls isValidSignature and trusts the return value. The same interface is used for permit-like flows and off-chain order signing by smart accounts."
        ],
        "table": {
          "head": [
            "Signer",
            "Verification",
            "What proves ownership"
          ],
          "rows": [
            [
              "EOA (no code)",
              "ecrecover(hash, signature)",
              "Private key signature"
            ],
            [
              "Smart contract wallet",
              "isValidSignature(hash, sig) == 0x1626ba7e",
              "Contract policy result"
            ],
            [
              "Safe multisig",
              "ERC-1271 implemented by the Safe",
              "Threshold of owner signatures"
            ],
            [
              "Session key wallet",
              "ERC-1271 implemented by the wallet",
              "Delegated key within its scope"
            ]
          ]
        }
      },
      {
        "h": "The interface and the magic value",
        "p": [
          "The interface is tiny: <code>function isValidSignature(bytes32 hash, bytes memory signature) external view returns (bytes4)</code>. The contract decodes the signature according to its own policy — an ECDSA signature checked against the owner, several signatures checked against a threshold, a passkey assertion verified against a P-256 key — and returns <code>0x1626ba7e</code> if valid. The value is the first four bytes of keccak256('isValidSignature(bytes32,bytes)').",
          "An invalid signature should return any other value or revert. A caller must check both that the call did not revert and that the returned four bytes equal the magic value; a call that returns nothing, such as to an address with no code, must not be treated as valid."
        ],
        "code": {
          "lines": [
            "interface IERC1271 {",
            "    function isValidSignature(bytes32 hash, bytes memory signature)",
            "        external view returns (bytes4 magicValue);",
            "}",
            "",
            "// magic value = bytes4(keccak256(\"isValidSignature(bytes32,bytes)\"))",
            "//             = 0x1626ba7e",
            "",
            "// caller-side check in a dapp:",
            "bytes4 result = IERC1271(signer).isValidSignature(hash, signature);",
            "bool ok = (result == 0x1626ba7e);",
            "",
            "// Safe example: signatures are packed owner signatures;",
            "// the Safe checks they meet the threshold and return the magic value",
            "",
            "// note: for EIP-191/EIP-712 messages the hash passed in",
            "// is the digest the app hashed, not the raw message"
          ]
        }
      },
      {
        "h": "Where ERC-1271 shows up and how it fails",
        "p": [
          "Sign-in with Ethereum flows use ERC-1271 so a Safe can log in to a dapp without an EOA. NFT marketplaces use it to accept listings signed by a smart wallet. Permit-style functions and ERC-4337 account validation can also call it. The signature bytes are opaque to the dapp: the format belongs to the wallet, so a dapp cannot decode it and must not try.",
          "Failures look like a login that says 'invalid signature' for a wallet that clearly signed, usually because the dapp used ecrecover on a contract address, or because the digest it passed is not the one the wallet signed (a common EIP-191 vs EIP-712 mismatch). A newly deployed wallet that has no code yet — a counterfactual account — has no ERC-1271 to call, so the dapp must deploy it first or use a different flow."
        ],
        "ul": [
          "<b>Check the signer has code before calling.</b> An EOA uses ecrecover, not ERC-1271.",
          "<b>Compare exactly four bytes to the magic value.</b> Do not accept an empty return.",
          "<b>Pass the same digest the wallet signed.</b> EIP-191 and EIP-712 hashes differ.",
          "<b>Deploy counterfactual wallets first.</b> A contract that does not exist cannot answer."
        ],
        "warn": "A contract that returns the magic value unconditionally accepts any signature. Before trusting an unknown wallet contract, check its implementation or use a verified wallet such as Safe."
      }
    ],
    "faq": [
      {
        "q": "What is the ERC-1271 magic value?",
        "a": "0x1626ba7e, the first four bytes of the keccak256 hash of the string isValidSignature(bytes32,bytes). A valid signature returns exactly those four bytes."
      },
      {
        "q": "Why can't a dapp use ecrecover for a smart contract wallet?",
        "a": "A contract address has no private key, so there is no key signature to recover. The wallet itself must validate the signature according to its policy, and ERC-1271 is the interface that asks it."
      },
      {
        "q": "Is ERC-1271 the same as EIP-712?",
        "a": "No. EIP-712 is a way to hash typed data so a user sees a readable request. ERC-1271 is how a contract validates a signature on a hash. A smart wallet often signs an EIP-712 digest and validates it through ERC-1271."
      },
      {
        "q": "Which wallets implement ERC-1271?",
        "a": "Safe, Argent and most account-abstraction and passkey wallets implement it. An EOA does not, because it has no code; the verifier falls back to ecrecover when the signer address has no code."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html",
        "t": "EIP-712 typed data domain mismatch",
        "d": "Why a signed digest and the dapp's expected digest can disagree."
      },
      {
        "h": "/qa/crypto-coinbase-wallet-smart-wallet-passkey.html",
        "t": "Coinbase smart wallet passkey",
        "d": "How a smart wallet with a passkey verifies its owner."
      },
      {
        "h": "/qa/crypto-eth-eip-191-personal-sign-hash.html",
        "t": "EIP-191 personal_sign hash",
        "d": "What a wallet hashes when it signs a message."
      }
    ]
  },
  {
    "slug": "crypto-eth-eip-191-personal-sign-hash",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Signing",
    "question": "What exactly does personal_sign hash under EIP-191, and why doesn't it match a plain keccak256?",
    "shortQ": "personal_sign prefixes the message with the byte 0x19, the ASCII string 'Ethereum Signed Message:\\n' and the decimal length of the message, then keccak256-hashes the whole thing; the prefix separates wallet signatures from transaction hashes so a signed message can never be replayed as a transaction",
    "title": "EIP-191 personal_sign: What Gets Hashed | AutoCat",
    "desc": "personal_sign hashes 0x19 plus 'Ethereum Signed Message:\\n' plus the message length, then the message itself, with keccak256. The prefix prevents a signed message from being replayed as a transaction.",
    "keywords": "eip-191 personal sign, ethereum signed message prefix, personal_sign hash, ethers hashMessage, 0x19 ethereum signed message, why signature differs keccak256, eip-712 vs eip-191",
    "lede": "When a dapp asks a wallet to sign a message, the wallet does not sign the message itself. It wraps the message in a domain-specific prefix defined by EIP-191 and signs the keccak256 hash of the wrapped bytes. That is why hashing the message on your own with keccak256 gives a different number, and why a login signature cannot be replayed as a transaction.",
    "short": [
      {
        "b": "The signed bytes start with 0x19.",
        "t": "0x19 is chosen because no valid RLP transaction begins with it, so the signed data can never be confused with a transaction."
      },
      {
        "b": "personal is version 0x45 (E).",
        "t": "EIP-191 defines version bytes; the personal_sign format uses 0x45 followed by 'Ethereum Signed Message:\\n' and the decimal length."
      },
      {
        "b": "The hash is keccak256 of the whole prefixed string.",
        "t": "Wallets sign that hash, so verifying requires the same prefix and the same length encoding."
      }
    ],
    "blocks": [
      {
        "h": "What personal_sign actually signs",
        "p": [
          "EIP-191 defines how to structure signed data so different uses cannot collide. The version byte is the first byte after <code>0x19</code>. Version <code>0x45</code> (ASCII E) is the personal_sign format: <code>0x19 || 'Ethereum Signed Message:\\n' || len(message as decimal string) || message</code>. Version <code>0x01</code> is used by EIP-712 typed data and version <code>0x00</code> is for data with an intended validator.",
          "The message is arbitrary bytes: a human-readable sentence, a JSON string, a hex chunk. The dapp hashes the prefixed bytes with keccak256 and the wallet signs that digest with the account key. Verifying means reconstructing the same prefixed bytes and recovering the signer with ecrecover, or calling an ERC-1271 wallet."
        ],
        "table": {
          "head": [
            "Version byte",
            "Format",
            "Use"
          ],
          "rows": [
            [
              "0x00",
              "0x19 0x00 || validator || data",
              "Data with an intended validator address"
            ],
            [
              "0x01",
              "0x19 0x01 || EIP-712 domain + struct hashes",
              "EIP-712 typed data"
            ],
            [
              "0x45 (E)",
              "0x19 'Ethereum Signed Message:\\n' || len || message",
              "personal_sign message"
            ],
            [
              "plain keccak256",
              "keccak256(message)",
              "Not an EIP-191 hash; a different digest"
            ]
          ]
        }
      },
      {
        "h": "Reproducing the hash in code",
        "p": [
          "Libraries implement this for you: ethers' <code>hashMessage(message)</code>, viem's <code>hashMessage</code>, and in Solidity the <code>toEthSignedMessageHash</code> helper from OpenZeppelin ECDSA. The common bug is passing a string where the wallet treated the input as hex bytes, or forgetting the length prefix, which changes the digest completely.",
          "In Solidity recovery, use the OpenZeppelin helper rather than hashing the prefix by hand. It prepends the same bytes and handles both bytes and bytes32 messages. Then <code>ECDSA.recover(digest, signature)</code> gives the signer address, and the contract compares it to the expected owner."
        ],
        "code": {
          "lines": [
            "// ethers v6",
            "const digest = ethers.hashMessage(\"hello\");",
            "// = keccak256(toUtf8Bytes(\"\\x19Ethereum Signed Message:\\n5hello\"))",
            "const signer = ethers.verifyMessage(\"hello\", signature);",
            "",
            "// manual in JavaScript:",
            "const msg = Buffer.from(\"hello\");",
            "const prefixed = Buffer.concat([",
            "  Buffer.from(\"\\x19Ethereum Signed Message:\\n\" + msg.length, \"utf8\"),",
            "  msg]);",
            "const digest = ethers.keccak256(prefixed);",
            "",
            "// Solidity with OpenZeppelin:",
            "bytes32 digest = ECDSA.toEthSignedMessageHash(bytes(message));",
            "address signer = ECDSA.recover(digest, signature);",
            "",
            "// note: the length is decimal ASCII digits, not a binary number"
          ]
        }
      },
      {
        "h": "EIP-191 vs EIP-712 and common bugs",
        "p": [
          "EIP-191 personal_sign is for unstructured messages such as log-in nonces and 'I agree' statements. EIP-712 is for typed structured data with a domain separator, so a user sees fields and a dapp cannot reuse the signature in another contract. A dapp asking a wallet for a login should use personal_sign or a readable SIWE message; a contract call with a signature parameter usually uses EIP-712.",
          "The most common bug is verifying a personal_sign signature against a plain keccak256 of the message, which recovers a different address. Another is the 0x-prefixed hex message being interpreted as text instead of bytes. If a signature seems valid in one app and invalid in another, compare the exact digest both used before blaming the wallet."
        ],
        "ul": [
          "<b>Use the library helper.</b> hashMessage and toEthSignedMessageHash match the wallet byte for byte.",
          "<b>Remember the decimal length.</b> The prefix includes the message length as ASCII digits.",
          "<b>Use EIP-712 for structured data.</b> personal_sign has no domain or field layout.",
          "<b>Check hex vs text.</b> A hex string passed as text hashes different bytes."
        ],
        "warn": "A plain personal_sign request can show a jumble of hex or a message you do not recognise. Read what the wallet displays; a signature on a confusing message can authorise an asset transfer or permit."
      }
    ],
    "faq": [
      {
        "q": "What does personal_sign sign?",
        "a": "It signs the keccak256 hash of 0x19 followed by the text 'Ethereum Signed Message:\\n', the decimal length of the message and the message bytes. That is EIP-191 version 0x45."
      },
      {
        "q": "Why does hashing a message with keccak256 not match personal_sign?",
        "a": "Because personal_sign adds the EIP-191 prefix (0x19, a fixed string and a length) before hashing. A plain keccak256 of the message has no prefix, so the digests differ and signatures verify against different addresses."
      },
      {
        "q": "What is the difference between EIP-191 and EIP-712?",
        "a": "EIP-191 version 0x45 is for unstructured messages. EIP-712 hashes structured, typed data with a domain separator so a signature is bound to a contract and chain. Wallets show typed data with field names; personal_sign shows a raw message."
      },
      {
        "q": "Does a smart contract wallet sign personal_sign messages the same way?",
        "a": "The hash is the same EIP-191 digest. Verification differs: a smart wallet is checked through ERC-1271 isValidSignature rather than ecrecover, because it has no ECDSA key of its own."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eip-712-typed-data-domain-mismatch.html",
        "t": "EIP-712 typed data domain mismatch",
        "d": "How typed-data signatures differ from personal_sign."
      },
      {
        "h": "/qa/crypto-eth-erc1271-contract-signature.html",
        "t": "ERC-1271 contract signatures",
        "d": "How a smart wallet validates a message digest."
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "EIP-2612 permit deadline expired",
        "d": "A signature-based approval that depends on exact hashing."
      }
    ]
  },
  {
    "slug": "crypto-eth-debug-trace-transaction-revert",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · RPC",
    "question": "How do I trace a failed Ethereum transaction to find where and why it reverted?",
    "shortQ": "Call debug_traceTransaction with the transaction hash on a node that enables the debug namespace, using the callTracer for a call tree or the default struct logger for opcode-level steps; the trace shows each call, its target and input, and the revert reason or the last opcode that failed",
    "title": "Trace a Reverted Ethereum Transaction with debug_traceTransaction | AutoCat",
    "desc": "debug_traceTransaction replays a failed Ethereum transaction and shows every call and revert reason. Use callTracer for a quick tree; many public RPC providers disable debug methods.",
    "keywords": "debug_traceTransaction, trace ethereum transaction revert, callTracer, ethereum revert reason, trace transaction rpc, foundry cast run, etherscan transaction trace",
    "lede": "A transaction receipt tells you gas used and whether it succeeded, and sometimes a short revert string. It does not tell you which internal call failed. A trace replays the transaction against the state at its block and prints every call frame, so you can see the exact contract, function and reason that reverted.",
    "short": [
      {
        "b": "Receipts are not enough.",
        "t": "A receipt has status, gasUsed and logs, but not the call tree or the revert reason inside an internal call."
      },
      {
        "b": "debug_traceTransaction replays it.",
        "t": "The node re-executes the transaction at its block and returns every call or opcode step."
      },
      {
        "b": "Use callTracer for a call tree.",
        "t": "The callTracer option returns nested calls with type, from, to, input, gas and error fields, which is usually all you need for a revert."
      }
    ],
    "blocks": [
      {
        "h": "What a trace shows that a receipt does not",
        "p": [
          "A transaction calling a router may execute several contract calls in sequence. The receipt says the transaction failed and reports a top-level revert reason if the outer contract bubbled one up. If the failure happened in a token transfer inside the router, the receipt shows only the transaction's status. A trace shows the nested call to the token, its decoded revert reason and the exact gas remaining at that point.",
          "Tracers come in two flavours. The default struct logger returns every opcode step with stack, memory and gas, which is huge but complete. The <code>callTracer</code> returns one object per call frame, much smaller and easier to read. Other tracers such as prestateTracer show the state the transaction touched, useful for simulating a repair."
        ],
        "table": {
          "head": [
            "Tool",
            "What it returns",
            "Best for"
          ],
          "rows": [
            [
              "Transaction receipt",
              "Status, gasUsed, logs",
              "Whether it succeeded"
            ],
            [
              "debug_traceTransaction (default)",
              "Every opcode step with stack/memory",
              "Deep EVM debugging"
            ],
            [
              "debug_traceTransaction with callTracer",
              "Nested call frames with errors",
              "Finding the reverting call"
            ],
            [
              "prestateTracer",
              "State touched before and after",
              "Reproducing in a local test"
            ],
            [
              "Foundry cast run",
              "Local re-execution of a mined transaction",
              "Step debugging with traces"
            ]
          ]
        }
      },
      {
        "h": "Running a trace",
        "p": [
          "The JSON-RPC method is <code>debug_traceTransaction</code> with the transaction hash and an options object. Set <code>tracer</code> to <code>callTracer</code> for the compact tree; add <code>tracerConfig: { withLog: true }</code> to include logs. If the node has the transaction and its pre-state, the call returns immediately; an archive node is needed for old transactions.",
          "Foundry's <code>cast run</code> fetches and replays a transaction locally against a fork, printing the same call tree with decoded errors. Etherscan's transaction page has a 'State' or 'Trace' style view for some chains, and block explorers built on debugging nodes show internal transactions and revert reasons directly."
        ],
        "code": {
          "lines": [
            "# JSON-RPC with callTracer:",
            "curl -s -X POST https://your-rpc-url \\",
            "  -H 'Content-Type: application/json' \\",
            "  --data '{",
            "    \"jsonrpc\":\"2.0\",\"id\":1,",
            "    \"method\":\"debug_traceTransaction\",",
            "    \"params\":[\"0xtxhash\", {\"tracer\":\"callTracer\"}]",
            "  }' | jq",
            "",
            "# response (truncated):",
            "# { \"from\":\"0x...\", \"to\":\"0x...\", \"calls\": [",
            "#     { \"type\":\"CALL\", \"to\":\"0xtoken\", \"error\":\"execution reverted\",",
            "#       \"revertReason\":\"ERC20: transfer amount exceeds balance\", ... } ] }",
            "",
            "# Foundry:",
            "cast run 0xtxhash --rpc-url https://your-rpc-url"
          ]
        }
      },
      {
        "h": "If your provider disables debug",
        "p": [
          "Most free public RPC endpoints disable the debug and trace namespaces because replays are expensive. If you get 'method not found' or a 403 for debug_traceTransaction, use a dedicated node provider that enables tracing, run your own archive node, or use Foundry against an archive RPC. For recent transactions some providers expose <code>trace_transaction</code> (Parity/OpenEthereum style) as an alternative.",
          "When the trace shows the reverting frame, the next step depends on the reason. A custom error or require string tells you the condition; no reason at all usually means an out-of-gas or a call to a contract address with no code. Compare the gas left at the failing frame with its gas requirement to tell them apart."
        ],
        "ul": [
          "<b>Start with callTracer.</b> It answers most revert questions in one line.",
          "<b>Use cast run for local decoding.</b> It decodes custom errors with the ABI.",
          "<b>Check the provider's method permissions.</b> Public endpoints often block debug methods.",
          "<b>Read the gas at the failing frame.</b> An empty revert reason often means out of gas."
        ],
        "warn": "Tracing an old transaction needs the state at that block. A full node that pruned old state returns 'missing trie node'; use an archive node or a tracing provider."
      }
    ],
    "faq": [
      {
        "q": "What does debug_traceTransaction do?",
        "a": "It re-executes a transaction against the state of its block and returns a trace — every call frame with callTracer or every opcode step with the default tracer — so you can see which internal call failed and why."
      },
      {
        "q": "Why does my RPC return method not found for debug_traceTransaction?",
        "a": "The provider does not enable the debug namespace, which is common on free public endpoints. Use a provider with tracing support, an archive node of your own, or a tool like Foundry casting against an archive RPC."
      },
      {
        "q": "What is the difference between callTracer and the default tracer?",
        "a": "The callTracer returns one object per call frame with type, from, to, input, gas and error, which is compact. The default tracer returns every opcode with stack and memory, much larger but useful for deep EVM debugging."
      },
      {
        "q": "A revert has no reason string. Why?",
        "a": "The failing require may have no message, the call may have run out of gas, or the target may have no code. Check the trace's gas remaining at the failing frame and whether the target address has bytecode."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-execution-reverted.html",
        "t": "MetaMask execution reverted",
        "d": "Why a wallet estimates a revert before you send."
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum transaction out of gas",
        "d": "How a gas limit below the requirement makes a call revert."
      },
      {
        "h": "/qa/crypto-solidity-arithmetic-overflow-panic-0x11.html",
        "t": "Solidity arithmetic overflow panic 0x11",
        "d": "A common custom revert code seen in traces."
      }
    ]
  },
  {
    "slug": "crypto-eth-eth-getlogs-topics-events",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · RPC",
    "question": "How do eth_getLogs and topics work, and how do I decode a contract event?",
    "shortQ": "An Ethereum event logs an address, up to four topics and a data blob; topics[0] is the keccak256 hash of the event signature and the following topics are indexed parameters, so eth_getLogs filters a block range by address and topic hashes and the data is decoded with the event ABI",
    "title": "eth_getLogs, Topics and Event Decoding on Ethereum | AutoCat",
    "desc": "eth_getLogs returns event logs filtered by address and up to four topics. topics[0] is the keccak256 of the event signature, and indexed parameters fill the rest; decode data with the ABI.",
    "keywords": "eth_getLogs, ethereum event topics, topic0 event signature hash, decode event logs, eth_getLogs block range limit, solidity indexed event, logs bloom filter",
    "lede": "Contracts communicate with the outside world through events. An event emits a log entry that lives in the receipt and in the block, with an address, topic hashes and data. Indexers and wallets read them with eth_getLogs. Understanding the topic layout is what lets you filter a million blocks for one event type and decode the parameters correctly.",
    "short": [
      {
        "b": "topics[0] identifies the event.",
        "t": "It is keccak256 of the canonical signature, such as Transfer(address,address,uint256)."
      },
      {
        "b": "Indexed parameters become topics.",
        "t": "Each indexed parameter takes one topic slot; value types are stored as 32 bytes and dynamic types as their keccak256 hash."
      },
      {
        "b": "Non-indexed parameters are in data.",
        "t": "They are ABI-encoded in the log's data field and decoded with the event's ABI."
      }
    ],
    "blocks": [
      {
        "h": "How a log is built",
        "p": [
          "When a contract emits an event, the EVM records a log entry under the contract's address. The entry has up to four topics and a data field. The first topic is always the event signature hash; the other three are available for indexed parameters. The data field holds the non-indexed parameters, ABI-encoded in order.",
          "Each receipt also records block number, transaction hash, transaction index, log index and whether the log was removed by a reorg. The block header has a Bloom filter over the addresses and topics in the block, which is how a node answers a log query over many blocks quickly: it skips blocks whose Bloom cannot match."
        ],
        "table": {
          "head": [
            "Part of a log",
            "Contents",
            "Notes"
          ],
          "rows": [
            [
              "address",
              "Contract that emitted the event",
              "Filter by address to narrow"
            ],
            [
              "topics[0]",
              "keccak256 of the event signature",
              "Always present for Solidity events"
            ],
            [
              "topics[1..3]",
              "Indexed parameters, up to three",
              "Dynamic types stored as keccak256 hash"
            ],
            [
              "data",
              "ABI-encoded non-indexed parameters",
              "Decode with the event ABI"
            ],
            [
              "blockNumber, logIndex",
              "Position in the chain",
              "Use logIndex for ordering within a block"
            ]
          ]
        }
      },
      {
        "h": "Querying with eth_getLogs",
        "p": [
          "The filter object takes <code>fromBlock</code>, <code>toBlock</code>, <code>address</code> and <code>topics</code>. Each element of topics is either null (any) or a value or array of values (match any). The position is significant: topics[2] matches the first indexed parameter after the signature. To find all ERC-20 approvals for a specific spender that is indexed second, put the Approval signature hash in topics[0] and the padded spender address in topics[2].",
          "Decoding uses the event ABI: indexed parameters come from the topics and the rest from data. Libraries such as ethers and viem do this with <code>contract.filters</code> and <code>contract.queryFilter</code>. If a log's parameter is indexed and is a string or bytes type, the topic is its hash, not the value, so the value itself is not recoverable from the log; you must fetch it from the transaction or contract."
        ],
        "code": {
          "lines": [
            "# topic0 of two common events:",
            "#   keccak256(\"Transfer(address,address,uint256)\")",
            "#     = 0xddf252ad1be2c89b69c2b068fc378daa952ba7f163c4a11628f55a4df523b3ef",
            "#   keccak256(\"Approval(address,address,uint256)\")",
            "#     = 0x8c5be1e5ebec7d5bd14f71427d1e84f3dd0314c0f7b2291e5b200ac8c7c3b925",
            "",
            "# eth_getLogs filter:",
            "{",
            "  \"fromBlock\": \"0x1200000\",",
            "  \"toBlock\": \"0x1200500\",",
            "  \"address\": \"0xTokenAddress\",",
            "  \"topics\": [",
            "    \"0xddf252ad...b3ef\",",
            "    null,",
            "    \"0x000000000000000000000000<recipient-address>\"",
            "  ]",
            "}",
            "",
            "# viem:",
            "client.getLogs({ address, event: parseAbiItem('event Transfer(address indexed from, address indexed to, uint256 value)'), args: { to: '0x...' }, fromBlock })"
          ]
        }
      },
      {
        "h": "Limits and reorg handling",
        "p": [
          "Most RPC providers cap the block range of one eth_getLogs call — 2,000, 10,000 or 50,000 blocks depending on the provider — and reject wider queries or ones that return too many logs. Indexers walk the chain in chunks and retry smaller ranges when the response is too large. A topic filter also has to account for anonymous events where no signature is emitted, though those are rare.",
          "A reorg marks affected logs as <code>removed: true</code> in a later block. An indexer should track a confirmation depth and re-query the last few blocks when the chain reorganises. On an L2, logs behave the same way on the L2 chain; finalization depends on the rollup's own confirmation rules."
        ],
        "ul": [
          "<b>Compute topic0 from the exact signature.</b> Whitespace or argument names change the hash.",
          "<b>Use null placeholders in topics.</b> The index of a topic is its meaning.",
          "<b>Chunk block ranges.</b> Providers reject very wide eth_getLogs queries.",
          "<b>Handle removed logs.</b> Reorged logs are re-emitted as removed in the new canonical chain."
        ],
        "warn": "A log is only as trustworthy as its emitting contract. Anyone can deploy a token that emits Transfer events from arbitrary addresses; verify the contract address before treating a log as an asset movement."
      }
    ],
    "faq": [
      {
        "q": "What is topic 0 in an Ethereum event log?",
        "a": "The keccak256 hash of the event's canonical signature, for example Transfer(address,address,uint256). It identifies the event type and is always the first topic in a Solidity event."
      },
      {
        "q": "Why is an indexed string parameter not readable from the log?",
        "a": "EVM topics are 32 bytes. For dynamic types such as string and bytes, an indexed parameter stores the keccak256 hash of the value rather than the value, so the original text is not in the log."
      },
      {
        "q": "How many topics can a log have?",
        "a": "At most four: the signature hash plus up to three indexed parameters. That is why Solidity events have a limit of three indexed parameters outside anonymous events."
      },
      {
        "q": "What does removed: true mean on a log?",
        "a": "The block containing the log was reorganized away. Indexers should roll back the log and wait for a safer confirmation depth before treating events as final."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-usdt-approve-zero-first.html",
        "t": "USDT approve zero first",
        "d": "The Approval event emitted by an ERC-20 allowance change."
      },
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval, defined",
        "d": "What the Approval event records and what it permits."
      },
      {
        "h": "/qa/crypto-wallet-drainer-setapprovalforall-nft.html",
        "t": "setApprovalForAll NFT drainer",
        "d": "The ApprovalForAll event behind a blanket NFT approval."
      }
    ]
  },
  {
    "slug": "crypto-eth-eip-4788-beacon-block-root",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · EVM",
    "question": "What is EIP-4788 and the beacon block root available to Ethereum contracts?",
    "shortQ": "EIP-4788 writes the parent beacon block root into execution-layer state at a system contract each block, so smart contracts can prove consensus-layer facts such as a validator's balance or a withdrawal without a trusted oracle",
    "title": "EIP-4788: The Beacon Block Root in the EVM | AutoCat",
    "desc": "EIP-4788 stores the parent beacon block root in the Ethereum execution layer at a system contract each block. Contracts can use it to prove consensus-layer facts like validator balances.",
    "keywords": "eip-4788 beacon block root, beacon roots contract address, execution layer consensus access, restaking withdrawal oracle, parent beacon block root evm, dencun beacon root contract",
    "lede": "After the Merge the execution layer and the beacon chain were separate state machines. Contracts could see execution-layer state only, so a restaking protocol or a liquid staking token that wanted to prove a validator balance had to trust an oracle. EIP-4788 closed that gap by putting the latest beacon block root into a predeploy contract every block.",
    "short": [
      {
        "b": "The root is written every block.",
        "t": "At the start of each block the protocol calls a system contract and stores the parent beacon block root keyed by its timestamp."
      },
      {
        "b": "Contracts can prove consensus facts.",
        "t": "With the root and a Merkle proof from the beacon state, a contract can verify a validator balance or withdrawal against the consensus layer."
      },
      {
        "b": "No trusted oracle is needed.",
        "t": "Restaking withdrawals, liquid staking and bridges can verify the proof on chain instead of trusting a reporting service."
      }
    ],
    "blocks": [
      {
        "h": "Why the execution layer needed the beacon root",
        "p": [
          "The beacon block root is the hash of the consensus-layer block header. It commits to the entire beacon state through a Merkle tree, including every validator's balance, withdrawal credentials and status. An execution-layer contract that knows this root can verify any consensus-layer fact with a Merkle proof, without trusting whoever supplied the proof.",
          "EIP-4788 deployed a BeaconRoots predeploy at <code>0x000F3df6D732807Ef1319fB7B8bB8522d0Beac02</code>. Each block's system call stores the parent beacon block root and its timestamp in a ring buffer of 8,191 entries. A contract reads the root by calling the predeploy with the timestamp it wants."
        ],
        "table": {
          "head": [
            "Item",
            "Value or meaning"
          ],
          "rows": [
            [
              "BeaconRoots predeploy",
              "0x000F3df6D732807Ef1319fB7B8bB8522d0Beac02"
            ],
            [
              "History buffer",
              "8,191 entries, about 27 hours at 12-second slots"
            ],
            [
              "Written by",
              "System call at the start of each block (parent root)"
            ],
            [
              "Read by",
              "A call to the predeploy with the timestamp as calldata"
            ],
            [
              "Introduced",
              "Dencun upgrade, March 2024"
            ]
          ]
        }
      },
      {
        "h": "Reading it from a contract",
        "p": [
          "The predeploy is stateless from the caller's point of view: call it with a 32-byte timestamp and it returns the beacon block root recorded for that timestamp, or reverts if the timestamp is outside the buffer. The contract can then use a beacon-state proof library to check a validator against the root.",
          "A proof consists of a generalized index path through the beacon state tree and the validator record. The verifying contract recomputes the root from the leaf and the path and compares it with the root from the predeploy. Libraries that implement this are used by restaking protocols, liquid staking tokens and cross-chain bridges that need to prove a withdrawal happened on the beacon chain."
        ],
        "code": {
          "lines": [
            "// reading the beacon block root in Solidity:",
            "address constant BEACON_ROOTS =",
            "    0x000F3df6D732807Ef1319fB7B8bB8522d0Beac02;",
            "",
            "function beaconRoot(uint256 timestamp) internal view returns (bytes32) {",
            "    (bool ok, bytes memory ret) = BEACON_ROOTS.staticcall(abi.encode(timestamp));",
            "    require(ok, \"no root for timestamp\");",
            "    return abi.decode(ret, (bytes32));",
            "}",
            "",
            "// the system contract keeps a ring buffer:",
            "//   root[timestamp % 8191] and timestamp[timestamp % 8191]",
            "// call with a timestamp older than the buffer -> revert",
            "// the root is the PARENT beacon block root of the execution block"
          ]
        }
      },
      {
        "h": "What it enables and its limits",
        "p": [
          "The main use is trustless verification of consensus-layer state. EigenLayer's withdrawal proofs, Lido's validator accounting in some designs, and bridges that verify beacon-chain deposits or withdrawals all rely on it. Without EIP-4788 they would need a multisig or an optimistic oracle to report validator balances.",
          "The limit is that the proof must be computed off chain and supplied in the transaction; the predeploy only stores the root. The ring buffer is short — about 27 hours — so a proof for an older root is not verifiable on chain. And the system call is part of the protocol, not a user transaction: a block that omits it would be invalid."
        ],
        "ul": [
          "<b>Use a beacon proof library.</b> Do not reimplement the Merkle tree logic by hand.",
          "<b>Check the timestamp is within the buffer.</b> Older roots cannot be read.",
          "<b>Verify the parent root, not the current block.</b> The system call stores the parent beacon block root.",
          "<b>Remember the root proves state, not intent.</b> A proof of balance says nothing about a contract's accounting."
        ],
        "warn": "A contract that reads the root but does not verify the Merkle path is trusting the caller. The predeploy gives a root; the proof is the caller's job to supply and the contract's job to check."
      }
    ],
    "faq": [
      {
        "q": "What is the EIP-4788 beacon roots contract address?",
        "a": "0x000F3df6D732807Ef1319fB7B8bB8522d0Beac02 on Ethereum mainnet and on EVM chains that implemented EIP-4788, such as Optimism's BeaconBlockRoot predeploy at the same address."
      },
      {
        "q": "How long does the beacon root history last?",
        "a": "The ring buffer holds 8,191 entries, roughly 27 hours at 12-second slots. A timestamp older than the buffer reverts when queried."
      },
      {
        "q": "Which protocols use EIP-4788?",
        "a": "Restaking protocols that verify withdrawals, liquid staking systems and cross-chain bridges that need consensus-layer proofs. Any contract that wants to verify a validator balance trustlessly can read the root."
      },
      {
        "q": "Does EIP-4788 work on L2s?",
        "a": "OP Stack chains include a BeaconBlockRoot predeploy at the same address since Ecotone, exposing L1 beacon block roots to L2 contracts. Other rollups vary; check the chain's spec."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-withdrawal-credentials-mismatch.html",
        "t": "Ethereum withdrawal credentials mismatch",
        "d": "What a validator's withdrawal credential controls on the beacon chain."
      },
      {
        "h": "/qa/crypto-eth-eip-1153-transient-storage.html",
        "t": "EIP-1153 transient storage",
        "d": "Another Dencun EVM feature that changes how contracts hold state."
      },
      {
        "h": "/qa/crypto-eth-validator-consolidation-eip-7251.html",
        "t": "EIP-7251 validator consolidation",
        "d": "How validators merge and how proofs of their state are used."
      }
    ]
  },
  {
    "slug": "crypto-eth-eip-1153-transient-storage",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · EVM",
    "question": "What is EIP-1153 transient storage (TSTORE and TLOAD), and why does it cost 100 gas?",
    "shortQ": "EIP-1153 adds TSTORE (opcode 0x5d) and TLOAD (0x5c), storage that is readable and writable during one transaction at 100 gas each and is discarded when the transaction ends, which makes reentrancy locks and call-time bookkeeping cheap",
    "title": "EIP-1153 Transient Storage: TSTORE and TLOAD | AutoCat",
    "desc": "EIP-1153 adds TSTORE and TLOAD opcodes: transaction-scoped storage at 100 gas per access, cleared after the transaction, used for reentrancy locks and temporary state.",
    "keywords": "eip-1153 transient storage, tstore tload opcode, transient storage 100 gas, solidity transient keyword, reentrancy guard gas, cancun transient storage, transient storage cleared",
    "lede": "Contracts have always had an expensive memory and an expensive storage. Memory is per call frame and disappears; storage persists across transactions and costs thousands of gas to write. Between them was a missing place for data that must survive across internal calls in one transaction but need not persist. EIP-1153 added that place: transient storage.",
    "short": [
      {
        "b": "It lasts one transaction.",
        "t": "TSTORE writes and TLOAD reads; both cost 100 gas and the values are cleared after the transaction."
      },
      {
        "b": "It is shared across calls.",
        "t": "Every call in the transaction sees the same transient storage for an address, unlike memory which is per frame."
      },
      {
        "b": "It is made for locks and temporary state.",
        "t": "Reentrancy guards, callback flags and fee accounting for the transaction no longer need a costly permanent slot."
      }
    ],
    "blocks": [
      {
        "h": "What transient storage is",
        "p": [
          "Transient storage is a key-value map per contract address, like ordinary storage, but its lifetime is the transaction. At the start of a transaction it is empty; during the transaction any call can read and write it; at the end the EVM discards it. The opcodes are <code>TLOAD</code> (0x5c) and <code>TSTORE</code> (0x5d), each priced at 100 gas, with no refund and no cold/warm distinction.",
          "That is much cheaper than a normal storage read (2,100 gas cold, 100 warm) or write (20,000 gas for a new non-zero slot). Solidity exposes it with the <code>transient</code> state variable keyword and the compiler emits TLOAD and TSTORE; prior to that, assembly blocks called the opcodes directly."
        ],
        "table": {
          "head": [
            "Storage kind",
            "Lifetime",
            "Cost",
            "Scope"
          ],
          "rows": [
            [
              "Memory",
              "One call frame",
              "3 gas per word, quadratic growth",
              "Not shared with callees"
            ],
            [
              "Transient storage",
              "One transaction",
              "100 gas per TLOAD/TSTORE",
              "Shared across calls by address"
            ],
            [
              "Permanent storage",
              "Forever",
              "100 warm read, 20,000 write",
              "Persists across transactions"
            ],
            [
              "Calldata",
              "One transaction",
              "4 or 16 gas per byte",
              "Read-only input"
            ]
          ]
        }
      },
      {
        "h": "Writing a reentrancy guard with it",
        "p": [
          "The classic reentrancy guard uses a permanent storage slot and costs tens of thousands of gas to set and clear on a call. With transient storage the guard is two 100-gas operations. The value cannot persist beyond the transaction, which is exactly what a lock wants: it is released when the transaction ends even if a call reverts.",
          "Transient storage also lets a contract share a computed price, a callback flag or a flash-loan fee across several internal calls in one transaction without writing a permanent slot and cleaning it up. Indexers should not read it: after the transaction the value is gone and no storage proof can see it."
        ],
        "code": {
          "lines": [
            "// Solidity 0.8.28+ transient variable syntax:",
            "uint256 transient locked;",
            "",
            "modifier nonReentrant() {",
            "    require(locked == 0, \"reentrant\");",
            "    locked = 1;   // TSTORE, 100 gas",
            "    _;",
            "    locked = 0;   // TSTORE, 100 gas",
            "}",
            "",
            "// pre-0.8.28 assembly:",
            "assembly {",
            "    if tload(LOCK_SLOT) { revert(0, 0) }",
            "    tstore(LOCK_SLOT, 1)",
            "}",
            "",
            "// cleared automatically at the end of the transaction;",
            "// a revert also rolls it back with the rest of the call state"
          ]
        }
      },
      {
        "h": "Limits and compiler support",
        "p": [
          "Transient storage belongs to an address, so a delegatecall reads the caller's transient slots, just as it reads the caller's permanent storage. That is what makes a proxy's guard work across implementation calls. A contract cannot read another contract's transient storage directly; it must call a getter, and the getter sees its own slots.",
          "Tooling support arrived gradually: Solidity added the transient keyword in 0.8.28 (2025), Foundry and Hardhat added TLOAD/TSTORE to their EVM versions, and old EVM versions reject the opcodes as invalid. A contract compiled for Cancun or later will not run on a chain that has not activated EIP-1153."
        ],
        "ul": [
          "<b>Use it for transaction-scoped state.</b> Locks, flags and fee accumulators are the fit.",
          "<b>Do not expect it to persist.</b> After the transaction it is zero; an indexer cannot read it.",
          "<b>Compile for Cancun or later.</b> Older EVM targets do not know the opcodes.",
          "<b>Remember delegatecall shares the caller's slots.</b> That is how proxies work."
        ],
        "warn": "A lock that relies on transient storage is only held for one transaction. A design that needs protection across separate transactions still needs a permanent slot."
      }
    ],
    "faq": [
      {
        "q": "What are TSTORE and TLOAD?",
        "a": "EVM opcodes added by EIP-1153 for transient storage: TLOAD reads a 32-byte slot and TSTORE writes it. Both cost 100 gas and the storage is cleared at the end of the transaction."
      },
      {
        "q": "When was EIP-1153 activated?",
        "a": "With the Dencun upgrade in March 2024, together with EIP-4844 blobs and EIP-6780. Chains that follow Ethereum's upgrades have it too."
      },
      {
        "q": "Is transient storage cheaper than regular storage?",
        "a": "Yes. A warm storage read is 100 gas but a cold read is 2,100 and a new non-zero write is 20,000. TLOAD and TSTORE are 100 gas each with no warm/cold split, and they last only for the transaction."
      },
      {
        "q": "Can another contract read my transient storage?",
        "a": "Only by calling a function on your contract that returns it. Transient storage is keyed by the executing address, so an external caller reading its own slots sees its own data, not yours."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eth-eip-4788-beacon-block-root.html",
        "t": "EIP-4788 beacon block root",
        "d": "Another Dencun feature that changes what contracts can read."
      },
      {
        "h": "/qa/crypto-solidity-arithmetic-overflow-panic-0x11.html",
        "t": "Solidity arithmetic overflow panic 0x11",
        "d": "Why a failure in a call rolls state back, including transient storage."
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum transaction out of gas",
        "d": "What happens to state when a transaction runs out of gas."
      }
    ]
  },
  {
    "slug": "crypto-eth-send-eth-to-contract-no-receive",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Ethereum · Transactions",
    "question": "I sent ETH directly to a smart contract and it is stuck — how do I check whether the contract can receive ETH?",
    "shortQ": "A plain ETH transfer to a contract succeeds only when the contract has a payable receive or fallback function; if it accepted the ETH, the balance belongs to the contract's code and can leave only through a function that sends ETH out, while if it had no receive function the transfer would have reverted and the ETH never moved",
    "title": "ETH Sent to a Contract That Cannot Receive It | AutoCat",
    "desc": "A plain ETH transfer to a contract succeeds only if it has a payable receive or fallback function. Check the source on the explorer; if there is no exit function the ETH is stuck for good.",
    "keywords": "sent eth to contract address, contract cannot receive eth, receive fallback payable solidity, eth stuck in contract, eth sent to token contract, selfdestruct forced eth, erc20 contract eth stuck",
    "lede": "Sending ETH to a wallet address is always fine. Sending ETH to a contract address runs the contract's code, and a plain transfer with no data is handled only by a receive or fallback function. If the contract has none, the EVM reverts the transaction and the ETH never leaves your wallet. If the contract accepts ETH but has no way to send it out, the ETH is stuck in the contract's balance.",
    "short": [
      {
        "b": "No receive function means the send reverts.",
        "t": "A plain ETH transfer calls the contract with empty calldata; without a payable receive or fallback the call reverts and the ETH stays with you."
      },
      {
        "b": "Accepted ETH belongs to the contract.",
        "t": "Once the balance is in the contract, only a function in its code that sends ETH can move it."
      },
      {
        "b": "Check the contract's source before sending.",
        "t": "On the explorer look for receive() external payable or fallback() external payable and for a withdraw or sweep function."
      }
    ],
    "blocks": [
      {
        "h": "Why a contract can reject ETH",
        "p": [
          "When a transaction sends ETH with empty calldata, the EVM looks for a receive function. If none exists, it looks for a payable fallback. If neither is payable, the call reverts. That is why sending ETH to an ERC-20 token contract, a Uniswap pool or a random contract usually fails with 'execution reverted' and costs only the gas fee.",
          "If the transaction succeeded, the contract has a payable function and accepted the ETH. Now the balance is part of the contract's state. It can only be moved by a function the contract exposes: a withdraw, sweep, rescue or a payable function that forwards the balance. The token contract that holds your ETH has no such function, so the ETH sits there forever."
        ],
        "table": {
          "head": [
            "Contract kind",
            "Plain ETH transfer",
            "Can the ETH come back out?"
          ],
          "rows": [
            [
              "Wallet contract with receive() payable",
              "Succeeds",
              "Only if a withdrawal function exists"
            ],
            [
              "ERC-20 token contract",
              "Reverts (no receive/fallback)",
              "Never left your wallet"
            ],
            [
              "DEX pool / router",
              "Usually reverts",
              "Never left your wallet"
            ],
            [
              "Contract with fallback payable",
              "Succeeds",
              "Only via its own functions"
            ],
            [
              "Forced ETH via selfdestruct",
              "Balance appears without a call",
              "Only via the contract's own functions"
            ]
          ]
        }
      },
      {
        "h": "Checking the contract's receive and exit functions",
        "p": [
          "Open the contract on the explorer and read the verified source. Search for <code>receive() external payable</code>, <code>fallback() external payable</code>, and functions containing <code>call{value: ...}</code>, <code>transfer(</code> or <code>selfdestruct</code>. If the source is not verified, the bytecode may still be read by a decompiler, but most legitimate contracts are verified.",
          "If the transaction reverted, your wallet history shows a failed transaction with only gas spent. The ETH is still in your address. If the transaction succeeded and the contract has no exit function, the ETH is effectively locked; some teams add rescue functions or accept a governance proposal to return it, but there is no protocol mechanism to claw it back."
        ],
        "code": {
          "lines": [
            "// how a contract accepts a plain ETH transfer:",
            "receive() external payable { }        // called when calldata is empty",
            "fallback() external payable { }       // called when no function matches",
            "",
            "// a contract with neither is payable: plain ETH send reverts",
            "// even if it has functions that accept ETH with arguments",
            "",
            "// checking an address in Solidity:",
            "uint256 bal = address(contractAddr).balance;   // ETH held by contract",
            "",
            "// recovering requires the contract to expose something like:",
            "function rescueETH(address to) external onlyOwner {",
            "    (bool ok,) = to.call{value: address(this).balance}(\"\");",
            "    require(ok);",
            "}"
          ]
        }
      },
      {
        "h": "What can be recovered and what cannot",
        "p": [
          "A contract with a withdraw or owner-only rescue function can return the ETH if the owner or governance is willing to call it. A token or pool contract that has no such function cannot; its ETH is part of its own accounting or permanently stuck. There is no general transaction that pulls ETH out of a contract without its code agreeing.",
          "One odd case is forced ETH. A contract that self-destructed, or a coinbase payment, can put ETH into an address without running its receive function — EIP-6780 still allows the balance transfer. That ETH lands in the contract's balance without the contract's consent and may be stuck the same way."
        ],
        "ul": [
          "<b>Check the transaction status first.</b> Reverted means the ETH stayed with you.",
          "<b>Read the contract source.</b> Look for receive, fallback and a withdraw or rescue function.",
          "<b>Do not send ETH to a token address.</b> Token contracts do not accept it and usually revert.",
          "<b>Forced ETH is possible.</b> A selfdestruct can pay a contract even if it has no receive function."
        ],
        "warn": "Anyone offering to recover ETH from a contract for a fee is usually a scam; without the contract's own function or its owner's cooperation nothing can move the balance."
      }
    ],
    "faq": [
      {
        "q": "What happens if I send ETH to a contract address?",
        "a": "The contract's receive or payable fallback handles it. If the contract has neither, the transaction reverts and the ETH never leaves your wallet; if it accepts, the ETH becomes part of the contract's balance and can only leave through its own code."
      },
      {
        "q": "Why did sending ETH to a token contract fail?",
        "a": "ERC-20 token contracts do not define a payable receive or fallback function, so a plain ETH transfer with empty calldata reverts. You only pay the gas fee for the failed transaction."
      },
      {
        "q": "Can I get back ETH that is stuck in a contract?",
        "a": "Only if the contract has a withdrawal, rescue or sweep function that someone authorised can call. Without such a function the ether is inaccessible, and no external transaction can force it out."
      },
      {
        "q": "How do I check if a contract can receive ETH?",
        "a": "Read its verified source for receive() external payable or fallback() external payable, and look for a function that sends ETH out. If you are testing, send a tiny amount first."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "Crypto sent to the wrong address",
        "d": "What can and cannot be recovered after a mistaken transfer."
      },
      {
        "h": "/qa/crypto-ethereum-transaction-out-of-gas.html",
        "t": "Ethereum transaction out of gas",
        "d": "Why a call with too little gas reverts instead of completing."
      },
      {
        "h": "/qa/crypto-eth-selfdestruct-eip-6780.html",
        "t": "SELFDESTRUCT after EIP-6780",
        "d": "How force-sending ETH to a contract still works."
      }
    ]
  },
  {
    "slug": "crypto-l2-rollup-vs-validium-vs-zk",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Rollups",
    "question": "What is the difference between optimistic rollups, ZK rollups and validiums?",
    "shortQ": "Optimistic rollups assume transactions are valid and let anyone challenge them in a challenge window; ZK rollups post a validity proof that is verified on Ethereum; validiums keep data off Ethereum with a committee and are cheaper but trust more of the operator",
    "title": "Optimistic Rollups vs ZK Rollups vs Validiums | AutoCat",
    "desc": "Optimistic rollups rely on a 7-day fraud-proof window; ZK rollups post validity proofs. Validiums keep data off Ethereum with a committee and trade security for lower fees.",
    "keywords": "optimistic rollup vs zk rollup, validium vs rollup, layer 2 types compared, fraud proof vs validity proof, data availability committee, ethereum l2 architecture, rollup stage",
    "lede": "Ethereum layer 2s all execute transactions off the main chain and post something back to it, but they differ in what they post and how they decide a state is correct. The three families — optimistic rollups, ZK rollups and validiums — trade off finality time, cost and trust in ways that show up directly in how you move money in and out.",
    "short": [
      {
        "b": "Optimistic rollups assume correctness.",
        "t": "A state root is posted and anyone can dispute it in a fraud-proof window, usually seven days, before it is final."
      },
      {
        "b": "ZK rollups prove correctness.",
        "t": "A validity proof accompanies each batch and is verified on Ethereum, so state is final as soon as the proof is accepted."
      },
      {
        "b": "Validiums hold data off chain.",
        "t": "A validity proof can still secure execution, but the transaction data lives with a committee, not Ethereum, so leaving requires trusting that data is available."
      }
    ],
    "blocks": [
      {
        "h": "Three ways to inherit Ethereum security",
        "p": [
          "An optimistic rollup like Arbitrum One or an OP Stack chain runs an EVM off chain, posts transaction data to Ethereum and publishes state roots. It assumes the roots are correct; if they are not, anyone can submit a fraud proof during the challenge window. Withdrawals to Ethereum wait out that window because the root is not final until it passes.",
          "A ZK rollup like zkSync Era, Starknet, Scroll or Linea posts a zero-knowledge validity proof alongside its state updates. The proof is checked by a verifier contract on Ethereum; if it passes, the new state is final without a challenge window. A validium uses the same proof for execution but stores the data in an off-chain data availability committee instead of on Ethereum, which cuts fees but adds a trust assumption."
        ],
        "table": {
          "head": [
            "Type",
            "What is posted to L1",
            "Withdrawal time to L1",
            "Main trust assumption"
          ],
          "rows": [
            [
              "Optimistic rollup",
              "Transaction data + state roots",
              "7-day challenge window",
              "At least one honest watcher exists"
            ],
            [
              "ZK rollup",
              "Data + validity proof",
              "Minutes to hours after proof",
              "The proof system and verifier"
            ],
            [
              "Validium",
              "Validity proof, data off chain",
              "Proof time plus data availability",
              "Data availability committee"
            ],
            [
              "Plasma (historical)",
              "Roots only, exit games",
              "Challenge period",
              "Data availability at exit"
            ]
          ]
        }
      },
      {
        "h": "Fraud proofs vs validity proofs vs data committees",
        "p": [
          "A fraud proof re-executes a disputed transition on Ethereum and shows that the posted root is wrong. It only runs when there is a dispute, so the system is cheap until an attack; the catch is the challenge window and the requirement that someone is watching. Some optimistic systems are still in the process of making fraud proofs fully permissionless.",
          "A validity proof is a cryptographic proof that every transaction in the batch followed the rules. Verifying it on Ethereum costs a fixed amount of gas regardless of batch size. ZK rollups need no watchers, but the proving cost and the maturity of the proof system matter; recall that a Stage classification measures decentralization, not bug risk.",
          "A validium keeps data with a committee that attests it is available. If the committee colludes or the data is withheld, users may not be able to reconstruct their state and exit, even though the proof is valid. Validiums are favourites for games and trading where fees matter more than maximal security."
        ],
        "code": {
          "lines": [
            "# what a user's withdrawal needs on Ethereum:",
            "#",
            "# optimistic rollup (Arbitrum / OP Stack):",
            "#   1. L2 tx included in a batch",
            "#   2. state root proposed on L1",
            "#   3. wait 7-day challenge window (unless a fast bridge)",
            "#   4. prove withdrawal on L1 and claim",
            "#",
            "# ZK rollup (zkSync / Starknet / Scroll / Linea):",
            "#   1. batch executed and proof generated off chain",
            "#   2. proof verified by the L1 verifier contract",
            "#   3. claim on L1",
            "#",
            "# validium:",
            "#   proof verified on L1, but data kept by the committee"
          ]
        }
      },
      {
        "h": "Which L2s use which and what it means for you",
        "p": [
          "Arbitrum One, Arbitrum Nova (data committee), OP Mainnet, Base, Blast and most OP Stack chains are optimistic. zkSync Era, Starknet, Scroll, Linea and Polygon zkEVM are ZK rollups. A few chains offer a validium mode: zkSync has a validium option, Starknet has an appchain variant, and older StarkEx deployments such as dYdX v3 were validiums.",
          "For a user the practical differences are withdrawal time and fee structure. A standard withdrawal from an optimistic chain takes seven days; a fast bridge can front the money for a fee. A ZK withdrawal is usually final within hours. And remember that L2BEAT's Stage 0, 1 and 2 measure how decentralized a chain's governance and proofs are — a validium can be Stage 1 and still have a committee risk on data."
        ],
        "ul": [
          "<b>Check the chain type before expecting fast finality.</b> Optimistic exits wait 7 days.",
          "<b>Validium means data availability risk.</b> A valid proof does not guarantee you can reconstruct your state.",
          "<b>Stages measure decentralization, not bugs.</b> A Stage 2 chain can still have unaudited code.",
          "<b>Use the official bridge for large or long-term moves.</b> Fast bridges add their own risk."
        ],
        "warn": "A validium or data-committee chain can halt withdrawals if the committee disappears. Do not keep funds you must be able to exit immediately on a chain whose data availability you do not trust."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between an optimistic rollup and a ZK rollup?",
        "a": "An optimistic rollup assumes posted state is valid and allows fraud proofs during a challenge window, which is why withdrawals take about seven days. A ZK rollup posts a validity proof verified on Ethereum, so state is final without a challenge window."
      },
      {
        "q": "What is a validium?",
        "a": "A validium uses a validity proof like a ZK rollup but keeps transaction data off Ethereum with a data availability committee. Fees are lower but users must trust that the data remains available to reconstruct state and exit."
      },
      {
        "q": "Are all L2s rollups?",
        "a": "No. A rollup posts enough data to Ethereum to reconstruct its state. A validium or a data-committee chain does not; it is an L2 in the broad sense but not a rollup in the strict sense."
      },
      {
        "q": "Why do optimistic rollups have a 7-day withdrawal delay?",
        "a": "The posted state root is not final until the fraud-proof challenge window passes. Seven days is long enough for any watcher to challenge an invalid root before funds leave."
      }
    ],
    "links": [
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "How assets move between Ethereum and its L2s."
      },
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Arbitrum withdrawal 7-day challenge period",
        "d": "The optimistic challenge window in practice."
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-delay.html",
        "t": "zkSync Era withdrawal delay",
        "d": "How long a ZK rollup withdrawal takes to reach L1."
      }
    ]
  },
  {
    "slug": "crypto-l2-canonical-bridge-vs-third-party",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Bridges",
    "question": "Should I move funds with the official L2 bridge or a third-party bridge?",
    "shortQ": "The canonical bridge is operated by the L2 itself and mints or unlocks the network's native representation, taking seven days for optimistic withdrawals but relying on the rollup's own security; a third-party bridge can be faster and cheaper by using its own liquidity or messaging, but adds that bridge's contracts and validators as a risk",
    "title": "Canonical L2 Bridge vs Third-Party Bridge | AutoCat",
    "desc": "The canonical L2 bridge uses the rollup's own contracts and takes 7 days for optimistic withdrawals. Third-party bridges are faster but add their own contracts, liquidity and security assumptions.",
    "keywords": "canonical bridge vs third party bridge, official l2 bridge, arbitrum bridge withdrawal 7 days, third party bridge risk, bridge native vs wrapped, fast bridge exit, official l2 bridge contracts",
    "lede": "To get ETH or a token from Ethereum onto Arbitrum, Base or OP Mainnet you can use the L2's own bridge contract or one of the many third-party bridges that promise instant or cheaper transfers. They produce different assets, take different times, and carry different risks. Knowing which one you are using avoids the classic mistake of bridging twice for the same asset.",
    "short": [
      {
        "b": "The canonical bridge is the L2's own.",
        "t": "Its contracts live on Ethernet and the L2, and a deposit mints the network's canonical representation."
      },
      {
        "b": "Third-party bridges add a layer.",
        "t": "They use their own message protocols or liquidity pools, so their contracts, validators or solvency become a new risk."
      },
      {
        "b": "Speed differs most on withdrawals.",
        "t": "A canonical optimistic withdrawal takes seven days; a third-party bridge may pay you on the destination chain within minutes for a fee."
      }
    ],
    "blocks": [
      {
        "h": "How each bridge type works",
        "p": [
          "For an optimistic rollup, the canonical bridge is the inbox/outbox pair deployed by the L2 team. A deposit calls a contract on Ethereum that sends the message to the L2 and mints the asset there. A withdrawal is an L2-to-L1 message that must wait for the challenge window; after seven days (for Arbitrum, OP Stack, Base and other optimistic chains) the withdrawal can be proven and claimed on Ethereum.",
          "A third-party bridge either uses its own cross-chain message layer or provides liquidity on the destination chain. For example, a bridge may accept your WETH on Ethereum and immediately pay you WETH from its own pool on the L2, settling later through a canonical bridge or another route. The user sees a fast transfer; behind it is the bridge's own balance sheet and security model."
        ],
        "table": {
          "head": [
            "Aspect",
            "Canonical bridge",
            "Third-party bridge"
          ],
          "rows": [
            [
              "Operated by",
              "The L2 team / protocol",
              "An independent company or DAO"
            ],
            [
              "Deposit time",
              "Minutes",
              "Minutes"
            ],
            [
              "Withdrawal time",
              "7 days for optimistic; hours for ZK",
              "Minutes via liquidity"
            ],
            [
              "Asset received",
              "The canonical representation",
              "Often a wrapped version or the same token from the bridge's pool"
            ],
            [
              "Extra risk",
              "The rollup's own contracts",
              "Bridge contracts, validators, liquidity, solvency"
            ],
            [
              "Fee",
              "Gas only",
              "Gas + bridge fee / spread"
            ]
          ]
        }
      },
      {
        "h": "Speed, cost and what you receive",
        "p": [
          "The most important difference is the asset. On Arbitrum, an ERC-20 bridged through the canonical bridge becomes the official Arbitrum token for that asset; a bridge that wraps may issue a different token (for example a Wormhole-wrapped or a liquidity-provider receipt). Some bridges deliver native USDC through Circle CCTP, which is the same USDC as the canonical one; others deliver USDC.e, the older bridged version.",
          "For withdrawals, a third-party bridge can pay out immediately because it holds liquidity on the destination chain. That convenience is priced in a fee or spread and exposes you to the bridge. For large or long-term transfers, the canonical bridge is the trust-minimal route: the worst case is a rollup failure, not a bridge insolvency."
        ],
        "code": {
          "lines": [
            "# optimistic rollup withdrawal through the canonical bridge:",
            "#  1. initiate withdrawal on L2 (tx on L2)",
            "#  2. wait 7-day challenge window",
            "#  3. execute/claim on L1 (prove + finalize)",
            "#     Arbitrum: Outbox.executeTransaction after 7 days",
            "#     OP Stack: proveWithdrawalTransaction, then finalize after 7 days",
            "#",
            "# third-party bridge:",
            "#  1. approve token to bridge contract (or Permit)",
            "#  2. bridge tx on source chain; relayer pays out on destination",
            "#  3. fee is deducted in the quote; check the asset you receive",
            "#",
            "# compare the token contract address you receive with the official one"
          ]
        }
      },
      {
        "h": "How to choose",
        "p": [
          "Use the canonical bridge when moving assets you plan to hold, when the amount is large, or when you need the official representation of a token. Accept the seven-day delay for optimistic withdrawals or use the L2's own fast-withdrawal partner if it exists. For a small amount you want quickly, a third-party bridge is fine if you check that it is audited, has a long track record, and delivers the same token contract you expect.",
          "Whatever the bridge, check the destination token contract before you trust it. A common trap is receiving a wrapped version of USDC or ETH and then depositing it into a protocol that only accepts the native asset. And if a bridge asks you to approve an unlimited allowance, revoke the approval after the bridge transaction confirms."
        ],
        "ul": [
          "<b>Canonical for large or long-term moves.</b> It has the fewest added assumptions.",
          "<b>Third-party for speed and small amounts.</b> Read the fee and which token you receive.",
          "<b>Check the destination token.</b> USDC and USDC.e are not the same contract.",
          "<b>Revoke bridge approvals.</b> A bridge approval is as dangerous as any other unlimited approval."
        ],
        "warn": "A bridge website that appears in a search ad or a DM may be a phishing copy. Type the URL from the L2's official documentation, never from an ad."
      }
    ],
    "faq": [
      {
        "q": "Why does the official L2 bridge take seven days?",
        "a": "Optimistic rollups wait out the fraud-proof challenge window before an L2-to-L1 withdrawal can be finalized. Seven days is the standard window on Arbitrum, OP Mainnet and Base."
      },
      {
        "q": "Is a third-party bridge safe?",
        "a": "It depends on the bridge. A third-party bridge adds its own contracts, validators or liquidity to your risk. Check audits, track record and whether it delivers the canonical token contract; for large sums the official bridge is the simpler route."
      },
      {
        "q": "Will I get the same token through either bridge?",
        "a": "Not always. Some bridges deliver a wrapped or bridged version with a different contract address, such as USDC.e instead of native USDC. Always check the token contract you receive."
      },
      {
        "q": "Can I use the official bridge for both deposits and withdrawals?",
        "a": "Yes. The canonical bridge handles both directions: a deposit is a transaction on Ethereum, and a withdrawal is an L2 transaction followed by a claim on Ethereum after the challenge window."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Arbitrum withdrawal 7-day challenge period",
        "d": "Why the canonical Arbitrum bridge exit waits seven days."
      },
      {
        "h": "/qa/crypto-base-bridge-withdrawal-prove-7-days.html",
        "t": "Base bridge withdrawal prove 7 days",
        "d": "How the OP Stack prove and finalize steps work."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "The bridge types and terms compared."
      }
    ]
  },
  {
    "slug": "crypto-l2-sequencer-downtime-forced-inclusion",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Sequencer",
    "question": "What happens to my transaction when an L2 sequencer goes down, and can I force it through?",
    "shortQ": "A centralized sequencer orders L2 transactions, so when it halts new L2 transactions wait; you can still deposit directly on Ethereum, some rollups offer a forced-inclusion path on L1 after a delay — Arbitrum's delayed inbox is about 24 hours and OP Stack has a 12-hour forced-transaction window — and withdrawals can still be proved on L1 from the last posted state",
    "title": "L2 Sequencer Downtime and Forced Inclusion | AutoCat",
    "desc": "When an L2 sequencer halts, new L2 transactions wait. Deposits on L1 still work, Arbitrum has a delayed inbox after about 24 hours, and withdrawals can still be proved on L1.",
    "keywords": "l2 sequencer down, rollup sequencer outage, forced inclusion l2, arbitrum delayed inbox, op stack sequencer downtime, l2 transaction stuck, prove withdrawal without sequencer",
    "lede": "Every major L2 has a sequencer: the node that puts transactions in order and builds L2 blocks. Most rollups run a single sequencer operated by the team. When it is down or censoring, the L2 stops producing blocks, but the escape hatches on Ethereum — deposits and forced inclusion — keep working and are what make the rollup safer than a closed sidechain.",
    "short": [
      {
        "b": "The sequencer orders transactions.",
        "t": "Without it, no new L2 blocks are produced and transactions sit in the L2 mempool."
      },
      {
        "b": "L1 has escape hatches.",
        "t": "Deposits are sent on Ethereum and included when the sequencer returns; forced inclusion lets you bypass the sequencer after a delay."
      },
      {
        "b": "Withdrawals do not need a live sequencer.",
        "t": "A withdrawal is proved on Ethereum from an already-posted L2 state, so you can exit while the sequencer is down if your state was posted."
      }
    ],
    "blocks": [
      {
        "h": "What the sequencer does",
        "p": [
          "The sequencer receives L2 transactions, orders them, executes them and publishes blocks. On optimistic rollups it also batches those blocks and posts them to Ethereum. When it goes offline, L2 block production stops; wallets may show pending or fail to estimate gas. The last posted state is still safe because it is anchored on Ethereum.",
          "A sequencer outage is a liveness failure, not a loss of funds. The risk is censorship: a sequencer could refuse specific transactions. Forced inclusion on L1 is the protocol's answer — a user submits the transaction to an L1 contract, and after a delay the rollup must include it or the L1 contract can act on it."
        ],
        "table": {
          "head": [
            "Rollup",
            "Sequencer model",
            "Forced inclusion path",
            "Delay"
          ],
          "rows": [
            [
              "Arbitrum One",
              "Single sequencer",
              "Delayed inbox / force inclusion on L1",
              "about 24 hours"
            ],
            [
              "OP Stack (OP, Base)",
              "Single sequencer",
              "deposit from L1 always; forced tx via L1 contracts",
              "about 12 hours"
            ],
            [
              "zkSync Era",
              "Single sequencer",
              "Priority queue for L1 to L2",
              "next batches"
            ],
            [
              "Starknet",
              "Single sequencer",
              "L1 handler",
              "varies"
            ]
          ]
        }
      },
      {
        "h": "Forced inclusion and deposits on L1",
        "p": [
          "On OP Stack chains a transaction can always be sent as an L1 deposit: the L1 contract enqueues it and the sequencer includes it on L2 within the forced-transaction delay. On Arbitrum, the delayed inbox accepts L1 transactions and the sequencer must include them within the delay (about 24 hours on Arbitrum One) or the L1 contract can force it into the inbox. In both cases the transaction is signed by you and pays L1 gas plus the L2 execution cost.",
          "A withdrawal is the other direction: an L2-to-L1 message. It needs an L2 transaction to initiate, so you need the L2 to have produced that transaction already. Once initiated and the state is posted, you can prove it on L1 without the sequencer's cooperation. That is why sending funds out during an outage works only for transactions that already existed in the last L2 state."
        ],
        "code": {
          "lines": [
            "# OP Stack forced deposit (L1 -> L2) while the sequencer is down:",
            "#   call depositTransaction on the OptimismPortal on L1",
            "#   the sequencer includes it on L2; forced tx delay ~12 hours",
            "",
            "# Arbitrum delayed inbox:",
            "#   send the L2-format transaction to the Inbox contract on L1",
            "#   sequencer must include it within the delay (~24 hours)",
            "#   if not, a force-inclusion path on L1 can include it",
            "",
            "# withdrawal (L2 -> L1) needs no live sequencer once initiated:",
            "#   OP Stack: proveWithdrawalTransaction + finalize after 7 days",
            "#   Arbitrum: Outbox.executeTransaction after 7 days"
          ]
        }
      },
      {
        "h": "What you can do during an outage",
        "p": [
          "Check the L2 status page and the sequencer's block explorer: if the last L2 block is recent, the outage is brief and waiting is enough. If it lasts, you can still deposit L1 assets with the deposit contract (they will be credited when blocks resume) and, for a transfer you need included urgently, use the forced-inclusion path for that rollup.",
          "Do not resubmit the same L2 transaction repeatedly at rising fees; it will be included or fail once the sequencer returns. If you need to exit to Ethereum, remember that a withdrawal first requires an L2 transaction to burn or unlock, so if your funds are not already in a withdrawable state you may need to wait for the sequencer to come back."
        ],
        "ul": [
          "<b>Check the last L2 block time.</b> A stalled explorer shows an outage immediately.",
          "<b>Know the forced-inclusion contract.</b> Deposits and delayed inboxes live on L1.",
          "<b>Withdrawals work from posted state.</b> Initiate on L2 while it is alive.",
          "<b>Do not pay a sequencer to expedite.</b> No legitimate sequencer sells priority during an outage."
        ],
        "warn": "A sequencer outage is not a reason to move to an unofficial bridge in a hurry. Scams appear during outages offering 'instant rescue' transactions; use only the official contracts."
      }
    ],
    "faq": [
      {
        "q": "What happens when an L2 sequencer goes down?",
        "a": "New L2 transactions stop being included until the sequencer resumes. L1 deposits can still be queued, and withdrawals can be proved on L1 from already-posted state. No funds are lost by the outage itself."
      },
      {
        "q": "Can I force a transaction through on an L2 without the sequencer?",
        "a": "Most rollups have an L1 forced-inclusion mechanism. Arbitrum uses its delayed inbox with about a 24-hour delay; OP Stack accepts L1 deposits and has a forced-transaction path with about a 12-hour delay. The details depend on the chain."
      },
      {
        "q": "Is a sequencer outage a security risk?",
        "a": "It is a liveness risk. The sequencer cannot take user funds or change the rollup rules; it can only delay or censor transactions, which forced inclusion is designed to limit."
      },
      {
        "q": "Why does forced inclusion take 12 to 24 hours?",
        "a": "The delay gives the sequencer a fair chance to include the transaction normally and prevents L1 spam from overwhelming L2 block space. After the delay, the L1 contract can force inclusion without the sequencer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Arbitrum transaction stuck pending fee",
        "d": "Why an L2 transaction waits in a congested or stalled fee market."
      },
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Optimism cross-domain deposit not credited",
        "d": "What happens to an L1 deposit while the L2 is slow."
      },
      {
        "h": "/qa/crypto-l2-escape-hatch-forced-withdrawal.html",
        "t": "Rollup escape hatches",
        "d": "How to withdraw from an L2 without the sequencer's help."
      }
    ]
  },
  {
    "slug": "crypto-l2-l1-data-fee-vs-execution-gas",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Fees",
    "question": "Why is most of my L2 transaction fee an L1 data fee instead of execution gas?",
    "shortQ": "An L2 transaction pays two fees: L2 execution gas to the rollup's own fee market and an L1 data fee for posting its data to Ethereum; since EIP-4844 the data is posted in blobs but it is still usually the larger part of a simple transfer's fee and it moves with Ethereum's blob and base fee market",
    "title": "L2 Fees: L1 Data Fee vs L2 Execution Gas | AutoCat",
    "desc": "An L2 transaction pays L2 execution gas plus an L1 data fee for posting to Ethereum. The data fee moves with Ethereum's blob and base fee markets and usually dominates a simple transfer.",
    "keywords": "l2 l1 data fee, arbitrum l1 fee, op stack l1 data fee, eip-4844 blob fee l2, l2 gas fee breakdown, base fee l1 data cost, zksync l1 gas price",
    "lede": "On Ethereum a transaction pays for gas used by the EVM. On an L2 it also pays for the bytes the rollup has to post to Ethereum so anyone can reconstruct the L2 state. That second charge, the L1 data fee, follows Ethereum's data costs rather than the L2's own congestion, which is why a cheap transfer on an L2 can still cost cents when Ethereum is busy.",
    "short": [
      {
        "b": "L2 execution gas is the rollup's own.",
        "t": "A small amount paid to the sequencer in the L2 gas token for the computation performed on the L2."
      },
      {
        "b": "L1 data fee pays for posting data.",
        "t": "The transaction's compressed bytes are sent to Ethereum in calldata or blobs, and the fee for that is charged back to the sender."
      },
      {
        "b": "The data fee moves with Ethereum.",
        "t": "It tracks the L1 base fee and blob fee, not the L2's local congestion."
      }
    ],
    "blocks": [
      {
        "h": "The two components of an L2 fee",
        "p": [
          "On OP Stack chains and Arbitrum, a transaction receipt and the fee formula show an L2 execution component and an L1 data component. The L1 data fee is computed from the compressed size of the transaction, the current L1 base fee (and blob base fee for OP Stack after Ecotone) and a chain-specific overhead. On zkSync Era the split is an L2 execution fee and an L1 gas price component, and on Starknet the fee is paid in the chain's token with a similar data cost.",
          "For a simple ETH transfer the execution gas is around 21,000 L2 gas, which is tiny, while the data fee dominates. For a complex DeFi call the execution gas grows and can become the larger part. Both components are displayed separately by explorers on most chains."
        ],
        "table": {
          "head": [
            "Component",
            "Priced in",
            "Moves with",
            "Typical share for a transfer"
          ],
          "rows": [
            [
              "L2 execution gas",
              "L2 gas token (ETH or custom)",
              "L2 base fee and gas used",
              "Small"
            ],
            [
              "L1 data fee",
              "L2 gas token, converted from ETH cost",
              "Ethereum base fee and blob fee",
              "Usually most of the fee"
            ],
            [
              "L1 verification/proof cost",
              "Per batch, amortized",
              "Ethereum gas",
              "Small per tx"
            ],
            [
              "Priority fee",
              "L2 gas token",
              "L2 congestion",
              "Small"
            ]
          ]
        }
      },
      {
        "h": "Reading the components from a receipt",
        "p": [
          "On OP Stack the transaction receipt has <code>l1Fee</code>, <code>l1GasUsed</code> and <code>l1GasPrice</code> fields; tools such as the OP SDK or viem's <code>getL1Fee</code> estimate it. On Arbitrum the receipt has <code>gasUsedForL1</code> and the fee is part of the gas accounting; the Arbitrum SDK computes it. An explorer like Arbiscan or Basescan shows the L1 fee as a separate line.",
          "When you compare fees between L2s, compare the data fee on the same L1 conditions. A chain that posts calldata instead of blobs pays Ethereum's calldata price, which is higher than blob prices; a chain that compresses better or posts less data per transaction has a lower data fee."
        ],
        "code": {
          "lines": [
            "# OP Stack receipt fields:",
            "#   l1Fee, l1GasUsed, l1GasPrice, l1FeeScalar",
            "# viem: const l1Fee = await client.getL1Fee(serializedTx)",
            "",
            "# Arbitrum: gasUsedForL1 on the receipt and the L1 cost formula",
            "#   from the Arbitrum SDK:",
            "#   l1Fee = (gasUsedForL1 * l1BaseFee * 16) / 1e18",
            "#   (multiplier may change per ArbOS version)",
            "",
            "# total fee = L2 execution gas * L2 gas price + L1 data fee",
            "# after EIP-4844, blobs replace most calldata for data posting:",
            "#   blob fee = blob gas used * blob base fee",
            "#   blob base fee follows its own EIP-1559-style market"
          ]
        }
      },
      {
        "h": "Why the data fee moves with Ethereum",
        "p": [
          "Data posted to Ethereum competes for block space and blob space. When Ethereum's base fee or blob fee rises, the rollup's cost of posting a batch rises, and the formula charges a higher L1 data fee to each transaction. When Ethereum is quiet the data fee can drop to a fraction of a cent. L2 congestion does not directly raise the data fee, only the execution part.",
          "EIP-4844 (Cancun, 2024) gave rollups blobs with a separate fee market, which cut data costs by an order of magnitude and made L2 fees much lower. Later upgrades raised the blob count per block, and some rollups supplement blobs with calldata when blob space is expensive. That is why L2 fees are sensitive to Ethereum's blob market, not just to L2 traffic."
        ],
        "ul": [
          "<b>Check the L1 fee line.</b> It is the part you can predict from Ethereum activity.",
          "<b>Complex calls shift the share.</b> Execution gas matters more for DeFi than for transfers.",
          "<b>Quiet Ethereum means cheap L2 transfers.</b> Blob and base fee lows are the best time to batch.",
          "<b>Different chains post differently.</b> Blobs, calldata and compression all change the data fee."
        ],
        "warn": "A wallet that estimates an L2 transaction using only L2 gas price can display a fee much lower than what is actually charged. Check the L1 data fee estimate before confirming a large batch."
      }
    ],
    "faq": [
      {
        "q": "What is an L1 data fee on an L2?",
        "a": "It is the charge for posting the transaction's data to Ethereum so the L2 state can be reconstructed. Rollups pass this cost to the sender; it depends on the compressed size of the transaction and Ethereum's data prices."
      },
      {
        "q": "Why did L2 fees drop after EIP-4844?",
        "a": "EIP-4844 introduced blobs, a cheaper data space with its own fee market, and rollups moved most data posting from calldata to blobs. Smaller data costs meant a much smaller L1 data fee per transaction."
      },
      {
        "q": "Why is my L2 fee high when the L2 is not busy?",
        "a": "Because the L1 data fee follows Ethereum's base fee and blob fee, not L2 congestion. A busy Ethereum raises the cost of posting a batch and therefore your fee."
      },
      {
        "q": "How do I see how much of my L2 fee is L1 data?",
        "a": "Check the transaction on the L2 explorer: OP Stack receipts show l1Fee and l1GasUsed, Arbitrum shows gasUsedForL1. The rest of the fee is L2 execution gas and priority fee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Ethereum blob fee spike (EIP-4844)",
        "d": "How the blob fee market that sets L2 data costs works."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Arbitrum transaction stuck pending fee",
        "d": "What happens when the L2 fee market is congested."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "EIP-1559 max fee below base fee",
        "d": "How Ethereum base fee changes feed into L2 data costs."
      }
    ]
  },
  {
    "slug": "crypto-l2-preconfirmation-soft-confirmation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Confirmations",
    "question": "What does preconfirmed or soft confirmation mean on an L2, and is it final?",
    "shortQ": "A preconfirmation or soft confirmation is a sequencer's promise that your transaction will be included in an L2 block; it arrives in seconds and is usually reliable, but it is not final until the block is posted and settled on Ethereum — final when the proof is verified on a ZK rollup, after the challenge window on an optimistic one",
    "title": "L2 Preconfirmations and Soft Confirmations Explained | AutoCat",
    "desc": "A preconfirmation is a sequencer's promise to include an L2 transaction, faster than a block but not final. Real finality comes when the batch settles on Ethereum.",
    "keywords": "l2 preconfirmation, soft confirmation rollup, sequencer preconfirm, optimistic rollup unsafe block, based rollup preconf, l2 transaction finality, l2 unsafe safe finalized",
    "lede": "The gap between clicking send and seeing a rollup transaction confirmed keeps shrinking. Before a block is built, many L2 sequencers give a soft confirmation — a signed promise to include the transaction. It lets wallets show the result in under a second. It does not mean the transaction is final on Ethereum; the word final has a specific meaning on a rollup.",
    "short": [
      {
        "b": "Soft confirmation is a promise.",
        "t": "The sequencer commits to include the transaction; the promise is fast but depends on the sequencer's honesty and uptime."
      },
      {
        "b": "L2 block inclusion is the next step.",
        "t": "Once the block is produced on the L2, the transaction is confirmed on the L2 and can be spent there."
      },
      {
        "b": "Finality comes from Ethereum.",
        "t": "The block is settled on L1: by a validity proof on a ZK rollup, or after the challenge window on an optimistic rollup."
      }
    ],
    "blocks": [
      {
        "h": "Soft vs hard confirmations",
        "p": [
          "A preconfirmation is a sequencer-signed receipt saying the transaction is accepted for inclusion. It is useful for payments and games because the user does not wait for a block. The risk is that the sequencer fails, reorgs or goes down before the block is produced. A soft confirmation is a promise, not a state change.",
          "An L2 confirmation means the transaction is in an L2 block. On OP Stack chains the block tag 'unsafe' refers to the latest L2 block produced by the sequencer, which has not yet been derived from L1; 'safe' is derived from the L1 safe block and 'finalized' from L1 finalized. On optimistic rollups, a withdrawal to L1 additionally waits out the seven-day challenge window."
        ],
        "table": {
          "head": [
            "Stage",
            "Delay",
            "What could still reverse it"
          ],
          "rows": [
            [
              "Preconfirmation",
              "under a second",
              "Sequencer failure or a different block order"
            ],
            [
              "L2 block (unsafe)",
              "about 0.25 to 2 seconds",
              "L2 reorg or sequencer reorder"
            ],
            [
              "Safe (derived from L1)",
              "about 12 seconds to minutes",
              "L1 reorg before finality"
            ],
            [
              "Finalized on L1",
              "about 13 minutes",
              "Extraordinary slashing event"
            ],
            [
              "Withdrawable to L1 (optimistic)",
              "about 7 days",
              "Challenge window must pass first"
            ]
          ]
        }
      },
      {
        "h": "What the block tags show",
        "p": [
          "The 'safe' and 'finalized' tags are L1-derived. A block that has not yet been derived from an L1 block is 'unsafe' on OP Stack: it exists on the L2 but could in theory be reorged if the sequencer changes history. Posting batches and the derivation pipeline move blocks from unsafe to safe as L1 accepts the data.",
          "On zkSync Era and Starknet, a transaction's finality comes when its batch proof is verified on L1 and the batch is executed. Before that, the L2 block exists but the proof may still be in production. Wallets often show 'confirmed' locally and 'finalized' later."
        ],
        "code": {
          "lines": [
            "# OP Stack / Ethereum JSON-RPC block tags:",
            "{\"method\":\"eth_getBlockByNumber\",\"params\":[\"latest\", false]}",
            "{\"method\":\"eth_getBlockByNumber\",\"params\":[\"safe\", false]}",
            "{\"method\":\"eth_getBlockByNumber\",\"params\":[\"finalized\", false]}",
            "",
            "# on an OP Stack chain:",
            "#   latest / unsafe -> produced by the sequencer",
            "#   safe           -> derived from the L1 safe block",
            "#   finalized      -> derived from the L1 finalized block",
            "",
            "# preconfirmation:",
            "#   a sequencer-signed commitment; check the wallet or",
            "#   the sequencer's API, it is not a JSON-RPC block",
            "",
            "# zk rollup:",
            "#   final when the batch proof is verified by the L1 verifier"
          ]
        }
      },
      {
        "h": "Should you rely on a preconfirmation",
        "p": [
          "For a coffee-sized payment or a game action, a soft confirmation is fine: the risk is bounded by the amount and the sequencer's track record. For a trade that depends on state remaining unchanged, wait for an L2 block and, if you are pausing until the next Ethereum settlement, for safe or finalized.",
          "Bridges and exchanges should not credit a deposit on a preconfirmation. They typically wait for L2 blocks and, for L1 settlement, for L1 finality or a confirmation count. A preconfirmation that disappears is a sequencer failure, not a protocol fault, and there is no slashing for a broken promise unless the preconfirmation scheme has its own collateral."
        ],
        "ul": [
          "<b>Treat a preconfirmation as a receipt, not a settlement.</b> The sequencer can still fail.",
          "<b>Use L2 confirmation for on-chain actions on the L2.</b> Wait for the block.",
          "<b>Use finalized for irreversible L1 effects.</b> The block must settle on Ethereum.",
          "<b>Preconfirm risks are not slashed by the protocol.</b> They depend on the sequencer's reputation and collateral."
        ],
        "warn": "A wallet that shows 'done' after a preconfirmation may be showing a state that is not yet in an L2 block. If you need certainty, wait for the block or check the block tag."
      }
    ],
    "faq": [
      {
        "q": "What is a preconfirmation on an L2?",
        "a": "A signed commitment from the sequencer that it will include a transaction in an upcoming L2 block, used to give users fast feedback. It is not an L2 block and not final on Ethereum."
      },
      {
        "q": "How long does an L2 transaction take to be final?",
        "a": "An L2 block appears in seconds. Settlement on Ethereum takes about 13 minutes for finality, plus producing a validity proof on a ZK rollup or the seven-day challenge window for an optimistic rollout."
      },
      {
        "q": "What does the unsafe block tag mean?",
        "a": "On OP Stack chains, unsafe is the latest L2 block produced by the sequencer that has not yet been derived from an L1 block. Safe and finalized blocks follow from L1 blocks."
      },
      {
        "q": "Is a soft confirmation safe for a payment?",
        "a": "For small amounts it is a reasonable risk if the sequencer is reliable. For larger amounts or irreversible actions, wait for an L2 block and ideally for L1 finality."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Optimism cross-domain deposit not credited",
        "d": "Why an L1 deposit waits for the L2 sequencer to include it."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Arbitrum transaction stuck pending fee",
        "d": "Why an L2 transaction can sit before it is included in a block."
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-delay.html",
        "t": "zkSync Era withdrawal delay",
        "d": "How a ZK rollup settles a withdrawal on Ethereum."
      }
    ]
  },
  {
    "slug": "crypto-l2-custom-gas-token-opbnb",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Gas Tokens",
    "question": "Why do some L2s like opBNB use a different token for gas, and how does a custom gas token work?",
    "shortQ": "Some L2s set their native gas token to something other than ETH — opBNB uses BNB, Mantle uses MNT and Celo uses CELO — so fees are paid in that token, the chain's own base fee market sets its price, and users must hold the token to transact at all",
    "title": "Custom Gas Token L2s: opBNB, Mantle and Celo | AutoCat",
    "desc": "Some L2s use a custom gas token instead of ETH: opBNB charges BNB, Mantle MNT and Celo CELO. Users need the token to transact, and L1 data costs still settle in ETH on the rollup side.",
    "keywords": "opbnb gas token bnb, custom gas token l2, mantle mnt gas, celo gas token, l2 native token, op stack custom gas token, l2 fee token not eth",
    "lede": "Most rollups use ETH for gas because they settle on Ethereum. A few set a different native token: opBNB uses BNB, Mantle uses MNT and Celo uses CELO. The EVM still runs Solidity and the address format is the same, but the fee market, the balance you need for gas and the fee displays are denominated in that token.",
    "short": [
      {
        "b": "The native gas token is not ETH.",
        "t": "opBNB charges BNB, Mantle MNT and Celo CELO for L2 execution and for the L1 data fee."
      },
      {
        "b": "You need the token to do anything.",
        "t": "A wallet with only ETH on that chain cannot pay gas; bridge or buy the native token first."
      },
      {
        "b": "The L1 cost still exists.",
        "t": "The rollup pays Ethereum in ETH to post data and charges users in the native token at a converted price."
      }
    ],
    "blocks": [
      {
        "h": "What a custom gas token changes",
        "p": [
          "The EVM and the address format do not change: the same private key gives the same address, Solidity compiles the same. What changes is the currency for <code>msg.value</code>, balances, gas price and the fee you pay. A block explorer shows fees in the native token, and a wallet must add the network with that token's currency symbol.",
          "On an OP Stack chain with a custom gas token, the L1 data fee is still measured in ETH but converted and charged in the gas token. The chain's gas price is set by its own EIP-1559-style market in the native token. Some chains allow a wrapped ERC-20 as the gas token, which adds a conversion step."
        ],
        "table": {
          "head": [
            "Chain",
            "Gas token",
            "Settles on",
            "Notes"
          ],
          "rows": [
            [
              "opBNB",
              "BNB",
              "BNB Smart Chain / Ethereum ecosystem",
              "OP Stack-like L2, fees in BNB"
            ],
            [
              "Mantle",
              "MNT",
              "Ethereum",
              "Switched gas token to MNT in 2024"
            ],
            [
              "Celo",
              "CELO",
              "Ethereum",
              "Migrated to OP Stack as an L2 using CELO"
            ],
            [
              "Base, Arbitrum, OP Mainnet",
              "ETH",
              "Ethereum",
              "Standard ETH gas"
            ]
          ]
        }
      },
      {
        "h": "opBNB, Mantle and Celo",
        "p": [
          "opBNB is BNB Chain's optimistic L2. Its gas token is BNB, so a user bridges BNB from BNB Smart Chain or buys it through an on-ramp, adds the opBNB network and pays fees in BNB. Mantle moved its gas token from ETH to MNT after a governance vote in 2024; balances and fees on Mantle are in MNT. Celo migrated its mainnet to an OP Stack L2 that uses CELO as the native token.",
          "When you bridge ETH to one of these chains, you often receive wrapped ETH as a token rather than native ETH. That wrapped ETH pays no gas: you still need the native token in your wallet. Wallets that show only 'ETH' can be confusing until the network is added with the right currency symbol."
        ],
        "code": {
          "lines": [
            "# adding opBNB to a wallet:",
            "#   network name: opBNB Mainnet",
            "#   chain ID:     204",
            "#   currency:     BNB",
            "#   RPC:          https://opbnb-mainnet-rpc.bnbchain.org",
            "",
            "# Mantle:",
            "#   chain ID:     5000",
            "#   currency:     MNT",
            "#   RPC:          https://rpc.mantle.xyz",
            "",
            "# Celo:",
            "#   chain ID:     42220",
            "#   currency:     CELO",
            "#   RPC:          https://forno.celo.org",
            "",
            "# bridge ETH in -> wrapped ETH token; gas still needs the native token"
          ]
        }
      },
      {
        "h": "What to watch for with a custom gas token",
        "p": [
          "First, a wallet with zero native token cannot send a transaction even if it holds valuable wrapped tokens. Many users get stuck after bridging only ERC-20 tokens. Second, fee estimates are in the native token, so a '$0.01' estimate depends on that token's price. Third, a chain's gas token can change through governance — Mantle's switch was such an event — and a wallet still configured with the old symbol or a stale RPC may misread balances.",
          "For developers, the gas token address and decimals differ from ETH, and contracts that assume <code>msg.value</code> is ETH must account for the native token instead. A wrapped ETH token on the chain is a separate ERC-20 and is not the gas token."
        ],
        "ul": [
          "<b>Buy or bridge the native token too.</b> Without it you cannot pay gas on the chain.",
          "<b>Set the right currency symbol in the wallet.</b> Displayed fees depend on it.",
          "<b>Wrapped ETH is not gas.</b> It is an ERC-20 token with its own contract.",
          "<b>Check chain settings after a governance change.</b> A gas token migration can change balances' display."
        ],
        "warn": "A bridge that offers to pay gas in a wrapped token for you is taking a fee and trusting its own balance sheet. For a chain with a custom gas token, holding a small amount of the native token is simpler and safer."
      }
    ],
    "faq": [
      {
        "q": "What is a custom gas token L2?",
        "a": "An L2 whose native currency for gas and msg.value is a token other than ETH, such as BNB on opBNB, MNT on Mantle or CELO on Celo. The EVM and addresses are the same, but fees are denominated in that token."
      },
      {
        "q": "Why can't I send tokens on opBNB with only ETH?",
        "a": "Because gas on opBNB is paid in BNB. ETH bridged to opBNB is usually a wrapped ERC-20 token and does not cover transaction fees; you need a small BNB balance."
      },
      {
        "q": "Did Mantle change its gas token?",
        "a": "Yes. Mantle governance approved switching the gas token from ETH to its native MNT in 2024. Users and wallets must use MNT for gas on Mantle."
      },
      {
        "q": "Does a custom gas token make an L2 less secure?",
        "a": "No. The security model of the rollup is unchanged; the gas token only changes the currency of fees and balances. The token's price volatility is a practical consideration for fee planning."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-bnb-opbnb-withdrawal-challenge-period.html",
        "t": "opBNB withdrawal challenge period",
        "d": "How opBNB's optimistic withdrawal period works."
      },
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Base network ETH not showing",
        "d": "Why bridged funds can be on a network the wallet is not viewing."
      },
      {
        "h": "/qa/crypto-l2-chain-ids-rpc-urls-major-l2s.html",
        "t": "Chain IDs and RPC URLs for major L2s",
        "d": "Network settings including custom gas token chains."
      }
    ]
  },
  {
    "slug": "crypto-l2-address-same-on-all-evm-chains",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Wallets",
    "question": "Why is my address the same on Ethereum, Arbitrum and Base, and where do the funds live?",
    "shortQ": "Your address is derived from your private key or seed and the same key derives the same 20-byte address on every EVM chain; what differs is the chain state behind it — each network keeps its own balances, nonces and contracts, so a token sent on one chain is not visible on another until it is bridged",
    "title": "Same Address on Every EVM Chain: Where Funds Live | AutoCat",
    "desc": "One key gives the same address on Ethereum, Arbitrum, Base and every EVM chain. Balances live in each chain's own state, so funds sent on one network do not show up on another.",
    "keywords": "same address all evm chains, evm address derivation, funds on wrong network, nonce per chain, ethereum address vs network, base network eth not showing, wallet same address networks",
    "lede": "A wallet address is not tied to a network. It is the last 20 bytes of a hash of the public key derived from your key or seed. Ethereum, Arbitrum, Base, Polygon and every other EVM chain compute the same address from the same key. The confusion comes from the chain state: an address has a different balance and nonce on every chain.",
    "short": [
      {
        "b": "The address comes from the key.",
        "t": "The same private key or seed phrase produces the same address on every EVM-compatible chain."
      },
      {
        "b": "Balances are per chain.",
        "t": "Each chain has its own state, so ETH on Ethereum is a different balance from ETH on Arbitrum."
      },
      {
        "b": "Nonces are per chain too.",
        "t": "The transaction count that orders your sends is tracked separately by every network."
      }
    ],
    "blocks": [
      {
        "h": "One key, one address, many ledgers",
        "p": [
          "In the EVM the address is derived from the public key: the last 20 bytes of its keccak256 hash. A key held in MetaMask, Rabby, a hardware wallet or a seed phrase produces the same address on every chain that follows the EVM rules. That is why an exchange shows the same deposit address format and why the same address works on L2s.",
          "Each chain is an independent ledger. The balance of an address is a number in that chain's state, and a contract address is code in that chain's state. Sending ETH to your address on Base does not change your balance on Ethereum; the same address simply has a Base balance now. A nonce is also independent per chain, which is why a pending transaction on Ethereum does not block sends on Arbitrum."
        ],
        "table": {
          "head": [
            "Thing",
            "Same across EVM chains?",
            "Where it lives"
          ],
          "rows": [
            [
              "Address from private key",
              "Yes",
              "Derived from the key"
            ],
            [
              "Balance of ETH/token",
              "No",
              "Each chain's state"
            ],
            [
              "Nonce",
              "No",
              "Each chain's state"
            ],
            [
              "Contract code at an address",
              "No (a different chain may deploy at the same address)",
              "Each chain's state"
            ],
            [
              "Chain ID",
              "No",
              "Network configuration and signed into transactions"
            ]
          ]
        }
      },
      {
        "h": "Sending on the wrong network",
        "p": [
          "The most common cross-chain mistake is sending a token to a wallet while it is on another network. A user withdraws USDC from an exchange on Polygon to an address, then looks at Ethereum and sees nothing; the funds are on Polygon at the same address. Switching the wallet's network to Polygon shows the balance. It was never lost; it was on a different ledger.",
          "The opposite case is sending an asset to a contract address that exists only on one chain, or bridging a token that is native to another chain. Each chain has a list of deployed contracts, and an address that is a token on Ethereum might be an empty account on Arbitrum until someone deploys it there."
        ],
        "code": {
          "lines": [
            "# the same address on different chains holds different balances:",
            "#   address 0xABC...",
            "#   ethereum  : ETH 0.5, USDC 100",
            "#   arbitrum  : ETH 0.02, USDC 0",
            "#   base      : ETH 0, USDC 50",
            "",
            "# check a balance on a specific chain with a public RPC:",
            "cast balance 0xABC... --rpc-url https://eth.llamarpc.com",
            "cast balance 0xABC... --rpc-url https://arb1.arbitrum.io/rpc",
            "cast balance 0xABC... --rpc-url https://mainnet.base.org",
            "",
            "# nonce is tracked per chain:",
            "cast nonce 0xABC... --rpc-url https://mainnet.base.org"
          ]
        }
      },
      {
        "h": "Managing funds across chains",
        "p": [
          "A multi-chain wallet shows a separate balance per network and lets you switch. To move value from one chain to another you need a bridge or an exchange; changing the wallet's network only changes which ledger you are looking at. Keeping a small amount of the native gas token on each chain you use avoids getting stuck.",
          "For an exchange deposit, the network you choose must match the chain the exchange credits. Sending USDC on Polygon to an Ethereum deposit address at the exchange is the classic wrong-network case; some exchanges can recover it for a fee, many cannot. Always double-check the network selector, not just the address."
        ],
        "ul": [
          "<b>Switch networks to see balances.</b> Nothing is missing; the wallet is showing one chain.",
          "<b>Bridge to move value between chains.</b> The address alone does not move funds.",
          "<b>Keep gas tokens on each chain.</b> You cannot send a token without the chain's gas token.",
          "<b>Match the exchange network.</b> The deposit network and the address must belong together."
        ],
        "warn": "A wallet showing a zero balance on a chain you never used is normal. A wallet showing a huge token balance you never bought is a spam token from an airdrop; ignore it and never interact with its site."
      }
    ],
    "faq": [
      {
        "q": "Why is my address the same on Ethereum and Arbitrum?",
        "a": "Both chains are EVM-compatible and derive an address from the same public key the same way. One key always gives the same 20-byte address."
      },
      {
        "q": "I sent USDC on Polygon but it does not show on Ethereum. Where is it?",
        "a": "It is on Polygon at the same address. Switch the wallet to the Polygon network, or bridge it to Ethereum, to see or move it."
      },
      {
        "q": "Does sending a transaction on one L2 change my nonce on Ethereum?",
        "a": "No. Every EVM chain tracks the nonce independently. A pending transaction or a gap on one chain does not affect transactions on another."
      },
      {
        "q": "Can a contract have the same address on two chains?",
        "a": "Yes. If a deployer with the same address and nonce (or the same CREATE2 factory and salt) deploys on both chains, the contract can have the same address on both, but the code and state are independent unless the same code was deployed."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Base network ETH not showing",
        "d": "Why ETH bridged to Base can be hidden by the wallet's network view."
      },
      {
        "h": "/qa/crypto-metamask-unrecognized-chain-id.html",
        "t": "MetaMask unrecognized chain ID",
        "d": "How a wallet recognizes a chain and its network settings."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "How value actually moves between chains."
      }
    ]
  },
  {
    "slug": "crypto-l2-arbitrum-one-vs-nova",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Arbitrum",
    "question": "What is the difference between Arbitrum One and Arbitrum Nova?",
    "shortQ": "Arbitrum One is a full optimistic rollup that posts all transaction data to Ethereum and hosts general DeFi; Arbitrum Nova uses a Data Availability Committee to store transaction data off chain, which makes it much cheaper for social, gaming and high-frequency use but adds committee trust",
    "title": "Arbitrum One vs Arbitrum Nova: Rollup vs DAC | AutoCat",
    "desc": "Arbitrum One is a full optimistic rollup with data on Ethereum and a 0.1 gwei minimum base fee. Arbitrum Nova uses a data availability committee for cheaper social and gaming fees.",
    "keywords": "arbitrum one vs nova, arbitrum nova data availability committee, arbitrum one base fee 0.1 gwei, arbitrum nova cheap, rollup vs anytrust, arbitrum nova dac, arbitrum one nitro",
    "lede": "Arbitrum runs two production chains on the same Nitro technology. Arbitrum One is the main rollup where most DeFi lives. Arbitrum Nova was built for lower fees with a different data availability model: instead of putting all data on Ethereum, a committee stores it. That distinction changes both the fee and the trust assumptions.",
    "short": [
      {
        "b": "One posts data to Ethereum.",
        "t": "Arbitrum One is a rollup: every transaction's data is posted on Ethereum, so anyone can reconstruct L2 state from L1."
      },
      {
        "b": "Nova uses a data availability committee.",
        "t": "A committee of members stores the data and signs availability certificates, cutting fees at the cost of trusting the committee."
      },
      {
        "b": "Both are optimistic with a 7-day exit.",
        "t": "Both have a challenge period for withdrawals and both run the Nitro EVM, but they have separate bridge contracts and chain IDs."
      }
    ],
    "blocks": [
      {
        "h": "Two Arbitrum chains, two data models",
        "p": [
          "Arbitrum One has chain ID 42161 and its data is posted to Ethereum, so the full L2 state can be rebuilt from L1 data alone. That is what makes it a rollup. Arbitrum Nova has chain ID 42170 and uses the AnyTrust data availability model: a committee receives the transaction data and, if it fails to make it available, the chain falls back to posting data on chain. In normal operation the data lives with the committee, not on Ethereum.",
          "The security difference is a committee assumption. A rollup relies on Ethereum for data availability; Nova relies on the committee being honest and reachable. Nova is cheaper because data availability is the largest part of an L2 fee, and it was aimed at social apps, games and high-frequency transactions rather than DeFi liquidity."
        ],
        "table": {
          "head": [
            "Feature",
            "Arbitrum One",
            "Arbitrum Nova"
          ],
          "rows": [
            [
              "Chain ID",
              "42161",
              "42170"
            ],
            [
              "Data availability",
              "Ethereum (rollup)",
              "Data Availability Committee (AnyTrust)"
            ],
            [
              "Minimum L2 base fee",
              "0.1 gwei",
              "0.01 gwei"
            ],
            [
              "Withdrawal challenge period",
              "7 days",
              "7 days"
            ],
            [
              "Typical use",
              "General DeFi, assets",
              "Games, social, low-fee transfers"
            ],
            [
              "Trust assumption",
              "Ethereum data availability + honest watcher",
              "Committee availability + honest watcher"
            ]
          ]
        }
      },
      {
        "h": "Fees and minimum base fee",
        "p": [
          "Both chains charge an L2 base fee and an L1 data fee. Arbitrum One's minimum L2 base fee is 0.1 gwei, while Nova's is 0.01 gwei, and Nova's data fee is small because its data is not all posted on Ethereum. For a large batch of tiny transactions, Nova is substantially cheaper.",
          "The ArbOS upgrade that manages fees differs slightly between the two. Fee estimation and transaction builds are the same API — the Nitro node accepts the same JSON-RPC — which is why tools that support Arbitrum One often work on Nova after a network switch, but the bridge contracts and the inbox are separate addresses."
        ],
        "code": {
          "lines": [
            "# network settings:",
            "#   Arbitrum One",
            "#     chain ID 42161",
            "#     RPC      https://arb1.arbitrum.io/rpc",
            "#     explorer arbiscan.io",
            "#   Arbitrum Nova",
            "#     chain ID 42170",
            "#     RPC      https://nova.arbitrum.io/rpc",
            "#     explorer nova.arbiscan.io",
            "",
            "# bridge contracts are different on each chain;",
            "# the canonical Arbitrum bridge on Ethereum has separate inboxes",
            "# for One and Nova - check the official docs before bridging"
          ]
        }
      },
      {
        "h": "Which chain to use",
        "p": [
          "Use Arbitrum One for DeFi, lending, DEX liquidity and assets you want to hold long term, because it inherits data availability from Ethereum and has the deep liquidity. Use Arbitrum Nova for applications where many small transactions dominate cost and the funds at risk are small.",
          "Remember that a withdrawal from either chain waits seven days in the standard bridge because both are optimistic. A third-party fast bridge may accept your Nova or One asset and pay out on Ethereum quickly, but that adds the bridge's own risk. Sending an asset to the wrong Arbitrum chain is a common mistake: the same address exists on both, but a token on One is not visible on Nova."
        ],
        "ul": [
          "<b>One for DeFi and long-term holdings.</b> It is the rollup with Ethereum data availability.",
          "<b>Nova for cheap high-frequency use.</b> Its committee data model is cheaper but less trust-minimal.",
          "<b>Check the chain ID before sending.</b> 42161 is One, 42170 is Nova.",
          "<b>Bridges are not shared.</b> A One bridge contract does not move assets on Nova."
        ],
        "warn": "A token on Arbitrum One and the same ticker on Nova are different contracts. Bridge between them or check the contract address; do not assume a balance on one chain exists on the other."
      }
    ],
    "faq": [
      {
        "q": "Is Arbitrum Nova a rollup?",
        "a": "Not in the strict sense. It is an AnyTrust chain: in normal operation a data availability committee holds the transaction data rather than posting all of it to Ethereum. It falls back to on-chain data if the committee fails."
      },
      {
        "q": "Why is Arbitrum Nova cheaper than Arbitrum One?",
        "a": "Because the data availability cost is lower. Nova's minimum L2 base fee is 0.01 gwei against 0.1 gwei on One, and its data is stored with a committee instead of posted to Ethereum."
      },
      {
        "q": "Do Arbitrum One and Nova share a bridge?",
        "a": "No. Each has its own canonical bridge contracts and inboxes on Ethereum. You can bridge between One and Nova through a third-party bridge or by exiting and re-entering; check the official contracts."
      },
      {
        "q": "Which Arbitrum chain should I use for DeFi?",
        "a": "Arbitrum One. It has the DeFi liquidity, full rollup data availability, and is the chain most protocols deploy to. Nova is for applications where fee cost dominates."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Arbitrum withdrawal 7-day challenge period",
        "d": "Why both Arbitrum chains have an optimistic exit delay."
      },
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Arbitrum transaction stuck pending fee",
        "d": "How the Nitro fee market prices an L2 transaction."
      },
      {
        "h": "/qa/crypto-l2-canonical-bridge-vs-third-party.html",
        "t": "Canonical bridge vs third-party bridge",
        "d": "Which bridge to use for an Arbitrum deposit or withdrawal."
      }
    ]
  },
  {
    "slug": "crypto-l2-optimism-superchain-op-stack",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · OP Stack",
    "question": "What is the Superchain, and which chains run on the OP Stack?",
    "shortQ": "The OP Stack is Optimism's open-source rollup software and the Superchain is the group of chains built on it that share L1 security and governance — OP Mainnet, Base, Zora, World Chain, Unichain, Ink, Soneium and others — with shared upgrades and a common security council",
    "title": "The Superchain and OP Stack Chains Explained | AutoCat",
    "desc": "The OP Stack is Optimism's rollup software; the Superchain is the group of chains built on it, including OP Mainnet, Base, Zora, World Chain, Unichain, Ink and Soneium, sharing upgrades.",
    "keywords": "optimism superchain, op stack chains list, base op stack, superchain registry, op mainnet, op stack bedrock, superchain interop",
    "lede": "Optimism released its rollup code as the OP Stack and invited other teams to launch chains on it. The set of chains that agree to share its upgrades, security council and governance is called the Superchain. Base, Zora, World Chain and several others are members alongside OP Mainnet, which is why they feel similar to use.",
    "short": [
      {
        "b": "OP Stack is the software.",
        "t": "An open-source optimistic rollup stack with a sequencer, bridge contracts, fault proofs and predeploys."
      },
      {
        "b": "The Superchain is the shared club.",
        "t": "Chains built on the OP Stack that share the L1 bridge, upgrade schedule and the Superchain security council."
      },
      {
        "b": "Each chain has its own gas market and governance.",
        "t": "Members share code and security, but fees, treasury and app ecosystem belong to each chain."
      }
    ],
    "blocks": [
      {
        "h": "OP Stack and Superchain",
        "p": [
          "The OP Stack consists of an op-node (the rollup node that derives L2 state from L1), op-geth (the execution client), the OptimismPortal and bridge contracts on L1, and the fault-proof system. Anyone can run the stack to launch an L2. A chain joins the Superchain by adopting the shared protocol upgrades and the governance rules, including the Superchain security council that can act in emergencies.",
          "Each chain in the group keeps its own chain ID, gas token (mostly ETH), sequencer, treasury and governance. OP Mainnet was the first; Base is Coinbase's; Zora, World Chain, Unichain (by Uniswap Labs), Ink (by Kraken), Soneium (by Sony) and others followed. The Superchain Registry lists the official members and their contracts."
        ],
        "table": {
          "head": [
            "Chain",
            "Chain ID",
            "Operator",
            "Notes"
          ],
          "rows": [
            [
              "OP Mainnet",
              "10",
              "Optimism Collective",
              "The original OP Stack L2"
            ],
            [
              "Base",
              "8453",
              "Coinbase",
              "Largest Superchain member by activity"
            ],
            [
              "Zora",
              "7777777",
              "Zora",
              "Creator and NFT focused"
            ],
            [
              "World Chain",
              "480",
              "Worldcoin / Tools for Humanity",
              "Human-verified apps"
            ],
            [
              "Unichain",
              "130",
              "Uniswap Labs",
              "DeFi focused"
            ],
            [
              "Ink",
              "57073",
              "Kraken",
              "Exchange-backed chain"
            ],
            [
              "Soneium",
              "1868",
              "Sony Block Solutions",
              "Consumer and entertainment"
            ]
          ]
        }
      },
      {
        "h": "Shared security, shared upgrades",
        "p": [
          "Superchain members share the same L1 bridge and fault-proof contracts, so a security upgrade or a hard fork is applied across chains on a schedule governed by the Optimism Collective and the security council. This is why a bug fixed on OP Mainnet reaches Base, Unichain and the others together, and why the 'Superchain' name means more than a common codebase.",
          "The chains still have separate sequencers and separate sequencer revenue. A transaction on Base is ordered by Base's sequencer and pays Base's L2 fee plus a shared L1 data fee. Bridging between members currently goes through L1 or a third-party bridge; the OP Interop project aims to let Superchain chains pass messages directly to each other."
        ],
        "code": {
          "lines": [
            "# example wallet_addEthereumChain payload for Base:",
            "{",
            "  \"chainId\": \"0x2105\",            // 8453",
            "  \"chainName\": \"Base\",",
            "  \"nativeCurrency\": {\"name\":\"Ether\",\"symbol\":\"ETH\",\"decimals\":18},",
            "  \"rpcUrls\": [\"https://mainnet.base.org\"],",
            "  \"blockExplorerUrls\": [\"https://basescan.org\"]",
            "}",
            "",
            "# OP Mainnet: chainId 0xa (10)",
            "# Superchain Registry (github/com/ethereum-optimism/superchain-registry)",
            "# lists every official chain, its contracts and its rollup config"
          ]
        }
      },
      {
        "h": "Interoperability and what it means",
        "p": [
          "Today a token on Base cannot be sent natively to OP Mainnet; you bridge through L1 or a third-party bridge. Superchain interop, built on the shared message-passing layer, is meant to let chains exchange assets and calls with low latency. Until it is live on the chains you use, treat each member as a separate network with the same technology.",
          "Because so many chains share the OP Stack, tooling is portable: the same contracts, block explorer layout and SDK work across members. The risk is also shared: a bug in a shared contract or upgrade affects all members at once, which is why the security council and the upgrade process are central to the Superchain model."
        ],
        "ul": [
          "<b>Same stack, different chains.</b> Check the chain ID before sending an asset.",
          "<b>One security council, shared upgrades.</b> A protocol upgrade applies to every member.",
          "<b>Interop is not universal yet.</b> Bridge between members until it is live.",
          "<b>Community chains exist outside the Superchain.</b> Not every OP Stack chain is a member."
        ],
        "warn": "A chain calling itself an OP Stack chain is not automatically a Superchain member. Check the Superchain Registry before assuming it shares the security council and upgrade path."
      }
    ],
    "faq": [
      {
        "q": "What is the OP Stack?",
        "a": "Optimism's open-source software for building optimistic rollups, consisting of a rollup node, an execution client, L1 bridge contracts, predeploys and a fault-proof system."
      },
      {
        "q": "Which chains are in the Superchain?",
        "a": "The Superchain includes OP Mainnet, Base, Zora, World Chain, Unichain, Ink, Soneium and other chains that adopted the OP Stack and the shared governance. The Superchain Registry publishes the official list and contracts."
      },
      {
        "q": "Is Base part of the Superchain?",
        "a": "Yes. Base runs on the OP Stack and is a Superchain member, sharing the upgrade schedule and security council while operating its own sequencer and ecosystem."
      },
      {
        "q": "Can I send assets directly between Superchain chains?",
        "a": "Native low-latency interoperability is the goal of the OP Interop project. Until it is live on the chains you use, bridge through L1 or a third-party bridge and check the contract addresses."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-optimism-withdrawal-7-days.html",
        "t": "Optimism withdrawal 7 days",
        "d": "Why an OP Stack withdrawal to L1 waits for the challenge window."
      },
      {
        "h": "/qa/crypto-base-bridge-withdrawal-prove-7-days.html",
        "t": "Base bridge withdrawal prove 7 days",
        "d": "The prove and finalize steps on an OP Stack chain."
      },
      {
        "h": "/qa/crypto-optimism-cross-domain-deposit-not-credited.html",
        "t": "Optimism cross-domain deposit not credited",
        "d": "What happens to a deposit from L1 when the L2 is busy."
      }
    ]
  },
  {
    "slug": "crypto-l2-zk-rollup-withdrawal-finality-time",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Withdrawals",
    "question": "How long does a withdrawal from a ZK rollup like zkSync Era or Starknet take?",
    "shortQ": "A ZK rollup withdrawal waits for the batch containing it to be proven and the proof verified on Ethereum, which is typically hours rather than the seven days of an optimistic rollup; zkSync Era and Starknet each batch and prove on their own schedule, so the wait varies with batch size and proving time",
    "title": "ZK Rollup Withdrawal Time: zkSync, Starknet, Scroll | AutoCat",
    "desc": "A ZK rollup withdrawal takes hours, not seven days: it waits for the batch to be proven and verified on Ethereum. Timing depends on the rollup's batch and proving schedule.",
    "keywords": "zk rollup withdrawal time, zksync era withdrawal how long, starknet withdrawal time, scroll withdrawal finality, zk proof batch finality, layer 2 withdrawal without 7 days",
    "lede": "Optimistic rollups make you wait out a seven-day fraud-proof window before an exit is final. ZK rollups do not need that window because a validity proof shows the state is correct. A withdrawal still has to wait for the batch to be proven and the proof to be verified on Ethereum, which takes minutes to hours depending on the chain's batching and proving pipeline.",
    "short": [
      {
        "b": "No seven-day challenge window.",
        "t": "A validity proof replaces the fraud-proof period, so finality comes when the proof is verified on L1."
      },
      {
        "b": "Batching and proving take time.",
        "t": "The withdrawal must be included in an L2 batch, the proof for that batch generated, and the proof verified on Ethereum."
      },
      {
        "b": "Real waits run from minutes to hours.",
        "t": "zkSync Era, Starknet, Scroll and Linea each have their own batch cadence and proving time; congested proving can add hours."
      }
    ],
    "blocks": [
      {
        "h": "Why ZK withdrawals are faster",
        "p": [
          "On an optimistic rollup, an L2 state root is assumed correct until someone challenges it, so funds leaving the rollup wait seven days. On a ZK rollup, each batch comes with a proof that the state transition followed the rules. Once the L1 verifier contract accepts the proof, the state is final and a withdrawal can be claimed without a delay.",
          "The wait is still not zero. The L2 batches transactions every few minutes to hours, a prover generates the proof, and the proof is submitted and verified on L1. On Starknet proving runs in scheduled windows; on zkSync Era a batch is committed, proven and executed in stages; Scroll and Linea have similar pipelines. A user sees 'pending' until the batch is executed on L1."
        ],
        "table": {
          "head": [
            "Chain",
            "Proof system",
            "Typical withdrawal wait",
            "Note"
          ],
          "rows": [
            [
              "zkSync Era",
              "ZK proof (Boojum)",
              "Hours",
              "Batch proven then executed on L1"
            ],
            [
              "Starknet",
              "STARK (SHARP)",
              "Hours",
              "Proof generation batched on a schedule"
            ],
            [
              "Scroll",
              "zkEVM (halo2)",
              "Tens of minutes to hours",
              "Batch finalized after proof on L1"
            ],
            [
              "Linea",
              "zkEVM",
              "Hours",
              "Proof and finalization pipeline"
            ],
            [
              "Optimistic rollup",
              "Fraud proof",
              "About 7 days",
              "For comparison"
            ]
          ]
        }
      },
      {
        "h": "The batch, proof and finalize steps",
        "p": [
          "The life cycle of a withdrawal has three stages on most ZK rollups: the L2 transaction that initiates the withdrawal is included in a batch; the batch's proof is generated and submitted to the L1 verifier; the batch is finalized on L1 and the withdrawal claim becomes executable. A claim may still require a separate L1 transaction, which costs L1 gas.",
          "Tools and bridges show the stage (committed, proven, finalized). On zkSync Era you claim from the L1 bridge contract after the batch is executed. On Starknet the withdrawal is claimed on L1 after the state update is accepted. If you used a third-party bridge that has its own liquidity on L1, it may pay out before the canonical proof completes, but that is the bridge's risk, not the rollup's."
        ],
        "code": {
          "lines": [
            "# typical ZK rollup withdrawal flow:",
            "#  1. L2 tx: call withdraw on the L2 bridge contract",
            "#     (burns/unlocks the asset on L2)",
            "#  2. wait: batch containing the tx is proven",
            "#     status: committed -> proven -> executed",
            "#  3. L1 tx: claim on the L1 bridge contract",
            "#",
            "# zkSync Era:",
            "#   L2: withdraw() on 0x0000...800A (L2 bridge)",
            "#   L1: claimFailedDeposit / finalizeWithdrawal after proof",
            "#",
            "# Starknet:",
            "#   L2: withdraw on the Starknet core contract bridge",
            "#   L1: consume message after state update accepted"
          ]
        }
      },
      {
        "h": "What can still delay a withdrawal",
        "p": [
          "Proving is compute-heavy. When the network is busy, a batch's proof can take longer and a withdrawal waits for its batch to be included. The proof deadline is not a promise; a large batch may take hours. A proof system upgrade or a paused verifier can also delay finality across all withdrawals.",
          "Once the batch is finalized, the claim is an L1 transaction and needs L1 gas. Claiming during an Ethereum fee spike can cost more than expected, and a claim transaction with too low a fee simply waits. Check the claim deadline and the bridge's official claim page rather than a third-party link."
        ],
        "ul": [
          "<b>Expect hours, not days.</b> ZK rollups avoid the 7-day optimistic window.",
          "<b>Track the batch status.</b> Committed, proven and executed are separate stages.",
          "<b>Save L1 gas for the claim.</b> The final claim is an Ethereum transaction.",
          "<b>Use the official bridge's claim page.</b> A search-ad claim site can be phishing."
        ],
        "warn": "A 'withdrawal claim' link sent by email or chat is not from the bridge. Open the bridge URL from the chain's documentation and connect your wallet there."
      }
    ],
    "faq": [
      {
        "q": "How long does a zkSync Era withdrawal take?",
        "a": "Usually a few hours. The withdrawal waits for the batch containing it to be proven and executed on Ethereum; the exact time depends on the batch schedule and proving load."
      },
      {
        "q": "Why do ZK rollups not have a seven-day delay?",
        "a": "The seven-day delay on optimistic rollups is the fraud-proof challenge window. A ZK rollup posts a validity proof instead, and once the proof is verified on L1 the state is final."
      },
      {
        "q": "Do I need to claim a ZK rollup withdrawal manually?",
        "a": "Usually yes. After the batch is finalized on L1 you send an L1 transaction to claim the funds, which costs L1 gas. Some bridges automate the claim for a fee."
      },
      {
        "q": "Why is my ZK withdrawal still pending after a day?",
        "a": "The batch containing it may not have been proven yet, proving may be delayed, or the proof was submitted but the claim not made. Check the batch status on the bridge or explorer and then claim once it is finalized."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-zksync-era-withdrawal-delay.html",
        "t": "zkSync Era withdrawal delay",
        "d": "Why a zkSync Era withdrawal waits for proof and execution."
      },
      {
        "h": "/qa/crypto-zksync-fee-estimation-failed.html",
        "t": "zkSync fee estimation failed",
        "d": "Why a zkSync transaction can fail before it is sent."
      },
      {
        "h": "/qa/crypto-scroll-l2-bridge-claim-gas.html",
        "t": "Scroll bridge claim gas",
        "d": "Why a ZK rollup withdrawal claim still needs L1 gas."
      }
    ]
  },
  {
    "slug": "crypto-l2-chain-ids-rpc-urls-major-l2s",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Networks",
    "question": "What are the chain IDs and RPC URLs for the major Ethereum L2s?",
    "shortQ": "Major Ethereum L2 chain IDs include Arbitrum One 42161, Arbitrum Nova 42170, OP Mainnet 10, Base 8453, zkSync Era 324, Scroll 534352, Linea 59144, Blast 81457, Polygon PoS 137, Avalanche C-Chain 43114, BNB Smart Chain 56, opBNB 204, Mantle 5000, Celo 42220 and Gnosis 100",
    "title": "Chain IDs and RPC URLs for Major Ethereum L2s | AutoCat",
    "desc": "Chain IDs, native gas tokens and public RPC URLs for Arbitrum, OP Mainnet, Base, zkSync Era, Scroll, Linea, Blast, Polygon, opBNB, Mantle, Celo and more.",
    "keywords": "ethereum l2 chain id list, arbitrum chain id 42161, base chain id 8453, optimism chain id 10, zksync era 324, scroll 534352, linea 59144, rpc url l2",
    "lede": "Adding an L2 to a wallet needs four things: the chain ID, the native currency, an RPC endpoint and a block explorer. The chain ID is what a transaction is signed against, so a wrong ID either fails or sends the transaction on the wrong network. This is the reference table for the major EVM L2s and chains.",
    "short": [
      {
        "b": "Chain ID is signed into every transaction.",
        "t": "It prevents replay across networks; a wallet that does not know the chain ID cannot build a valid transaction."
      },
      {
        "b": "Use the official RPC if you can.",
        "t": "Public RPCs are rate-limited and see your IP; the chain's own endpoint or a reputable provider is safer for regular use."
      },
      {
        "b": "Some L2s use a custom gas token.",
        "t": "opBNB uses BNB, Mantle MNT and Celo CELO; the currency field must match or balances display wrongly."
      }
    ],
    "blocks": [
      {
        "h": "The table",
        "p": [
          "The table lists the chain ID, native gas token, a public RPC endpoint and explorer for the frequently used Ethereum L2s and adjacent EVM chains. Public endpoints can change; the official documentation of each chain is the authoritative source. zkSync Era and Starknet are listed separately because Starknet is not an EVM chain and does not use an EVM chain ID.",
          "For each chain, a wallet network entry needs <code>chainId</code> in hex or decimal, <code>chainName</code>, <code>nativeCurrency</code>, <code>rpcUrls</code> and optionally <code>blockExplorerUrls</code>. Some wallets accept a decimal chain ID, some hex; the JSON-RPC <code>wallet_addEthereumChain</code> method uses a hex string."
        ],
        "table": {
          "head": [
            "Network",
            "Chain ID",
            "Gas token",
            "Public RPC"
          ],
          "rows": [
            [
              "Arbitrum One",
              "42161",
              "ETH",
              "https://arb1.arbitrum.io/rpc"
            ],
            [
              "Arbitrum Nova",
              "42170",
              "ETH",
              "https://nova.arbitrum.io/rpc"
            ],
            [
              "OP Mainnet",
              "10",
              "ETH",
              "https://mainnet.optimism.io"
            ],
            [
              "Base",
              "8453",
              "ETH",
              "https://mainnet.base.org"
            ],
            [
              "zkSync Era",
              "324",
              "ETH",
              "https://mainnet.era.zksync.io"
            ],
            [
              "Scroll",
              "534352",
              "ETH",
              "https://rpc.scroll.io"
            ],
            [
              "Linea",
              "59144",
              "ETH",
              "https://rpc.linea.build"
            ],
            [
              "Blast",
              "81457",
              "ETH",
              "https://rpc.blast.io"
            ],
            [
              "Polygon PoS",
              "137",
              "POL",
              "https://polygon-rpc.com"
            ],
            [
              "BNB Smart Chain",
              "56",
              "BNB",
              "https://bsc-dataseed.bnbchain.org"
            ],
            [
              "opBNB",
              "204",
              "BNB",
              "https://opbnb-mainnet-rpc.bnbchain.org"
            ],
            [
              "Mantle",
              "5000",
              "MNT",
              "https://rpc.mantle.xyz"
            ],
            [
              "Celo",
              "42220",
              "CELO",
              "https://forno.celo.org"
            ],
            [
              "Avalanche C-Chain",
              "43114",
              "AVAX",
              "https://api.avax.network/ext/bc/C/rpc"
            ],
            [
              "Gnosis",
              "100",
              "xDAI",
              "https://rpc.gnosischain.com"
            ]
          ]
        }
      },
      {
        "h": "Adding a network to a wallet",
        "p": [
          "Most wallets let you add a network in settings or by approving a <code>wallet_addEthereumChain</code> request from a dapp. Copying the details from a block explorer's 'Add to MetaMask' button is convenient but the dapp could request a fake chain ID; verify the chain ID and RPC against the official documentation before approving.",
          "A wrong chain ID is the classic 'unrecognized chain ID' error in a wallet: the dapp requested a network the wallet has never seen. Adding it with the correct values fixes the error; never sign a transaction blindly to make the error go away."
        ],
        "code": {
          "lines": [
            "// wallet_addEthereumChain for Arbitrum One:",
            "await window.ethereum.request({",
            "  method: 'wallet_addEthereumChain',",
            "  params: [{",
            "    chainId: '0xa4b1',                 // 42161",
            "    chainName: 'Arbitrum One',",
            "    nativeCurrency: { name: 'Ether', symbol: 'ETH', decimals: 18 },",
            "    rpcUrls: ['https://arb1.arbitrum.io/rpc'],",
            "    blockExplorerUrls: ['https://arbiscan.io']",
            "  }]",
            "});",
            "",
            "// hex conversions:",
            "//   10 -> 0xa, 8453 -> 0x2105, 42161 -> 0xa4b1,",
            "//   324 -> 0x144, 534352 -> 0x82750, 59144 -> 0xe708"
          ]
        }
      },
      {
        "h": "Public RPC caution",
        "p": [
          "Public RPC endpoints are shared by many users, rate-limited and can log your IP and queries. For occasional checks they are fine; for a wallet or a bot that sends transactions regularly, use the chain's official endpoint with your own key or a reputable provider. A slow or out-of-sync RPC makes a wallet show stale balances or fail to estimate gas.",
          "Also check the chain ID returned by the RPC (<code>eth_chainId</code>) when you configure a custom endpoint. A malicious RPC could claim a different chain or censor your transactions; the chain ID in the signed transaction still protects replay, but the data it shows you can be wrong."
        ],
        "ul": [
          "<b>Verify the chain ID on the official docs.</b> Do not trust a dapp popup alone.",
          "<b>Match the gas token symbol.</b> A custom gas token chain needs its own currency.",
          "<b>Use a dedicated RPC for regular use.</b> Public endpoints are rate-limited and log your IP.",
          "<b>Check eth_chainId on a custom RPC.</b> Confirm it is the chain you think it is."
        ],
        "warn": "A public RPC that cannot be reached is not a reason to lower security. Check the chain status page and try another endpoint rather than approving a random network request."
      }
    ],
    "faq": [
      {
        "q": "What is the chain ID of Arbitrum One?",
        "a": "42161, written 0xa4b1 in hex. Arbitrum Nova is 42170 and Arbitrum Sepolia testnet is 421614."
      },
      {
        "q": "What is the chain ID of Base?",
        "a": "8453, or 0x2105 in hex. Its native gas token is ETH and its main public RPC is https://mainnet.base.org."
      },
      {
        "q": "What is the difference between a chain ID and a network ID?",
        "a": "The chain ID is signed into every transaction for replay protection (EIP-155). Older tools also had a network ID for the peer-to-peer network; wallets and dapps use the chain ID."
      },
      {
        "q": "Why does MetaMask say unrecognized chain ID?",
        "a": "The dapp asked for a chain the wallet has not configured. Add the network with its official chain ID, RPC and explorer, and verify the chain ID before approving."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-metamask-unrecognized-chain-id.html",
        "t": "MetaMask unrecognized chain ID",
        "d": "Why a wallet refuses a network and how to add it correctly."
      },
      {
        "h": "/qa/crypto-base-network-eth-not-showing.html",
        "t": "Base network ETH not showing",
        "d": "Why funds on a configured chain can still be hidden."
      },
      {
        "h": "/qa/crypto-l2-custom-gas-token-opbnb.html",
        "t": "Custom gas token L2s",
        "d": "Why opBNB, Mantle and Celo use a non-ETH gas token."
      }
    ]
  },
  {
    "slug": "crypto-l2-confirmed-vs-finalized-l1",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Confirmations",
    "question": "What is the difference between confirmed, safe and finalized on an L2 and on L1?",
    "shortQ": "On both L1 and L2, confirmed means included in a block, safe means justified by one epoch of Ethereum attestations, and finalized means two epochs and irreversible without mass slashing; on an L2 the safe and finalized tags usually refer to derivation from the corresponding L1 block, so L2 finality trails L1 by a few minutes",
    "title": "L2 Confirmed vs Safe vs Finalized, Explained | AutoCat",
    "desc": "Confirmed, safe and finalized follow Ethereum's slots and epochs. On an L2 the safe and finalized tags reflect the L1 block the L2 block derives from, so L2 finality trails L1 by a few minutes.",
    "keywords": "l2 confirmed safe finalized, ethereum finality tags, op stack block tags, safe finalized difference, l2 block finality, eth_getBlockByNumber finalized, unsafe safe finalized",
    "lede": "Wallets and APIs use several words for 'done'. On Ethereum they map to specific block tags: latest, safe and finalized. On an L2 the same words refer to the rollup's own derivation from Ethereum. The differences matter for exchanges crediting deposits, bridges minting assets and users deciding when a payment is truly irreversible.",
    "short": [
      {
        "b": "Confirmed means in a block.",
        "t": "The transaction is included in a block on the chain you are using; on L1 that is the latest block."
      },
      {
        "b": "Safe means justified on Ethereum.",
        "t": "The block is tied to an L1 checkpoint with a supermajority of attestations, about one epoch behind."
      },
      {
        "b": "Finalized means irreversible.",
        "t": "Two epochs of attestations and a revert would require slashing a third of the staked ETH."
      }
    ],
    "blocks": [
      {
        "h": "Three levels of certainty",
        "p": [
          "On Ethereum, a block is 'latest' when it is the head the node knows; 'safe' when it descends from the latest justified checkpoint, about one epoch behind; and 'finalized' when two epochs have passed and the block cannot be reverted without a slashing event that costs at least a third of the stake. An API that asks for the finalized block gets a block roughly 12.8 minutes behind the head.",
          "On an L2 the same terms describe where the L2 block comes from. The sequencer produces L2 blocks that are 'unsafe' until they are derived from an L1 block that carries their data. Once the L1 block is safe or finalized, the L2 block derived from it inherits that status. So an L2 block that is confirmed on the L2 can be minutes behind L1 finality before it is finalized on L1."
        ],
        "table": {
          "head": [
            "Level",
            "On Ethereum (L1)",
            "On an L2"
          ],
          "rows": [
            [
              "Latest / unsafe",
              "The head block",
              "Sequencer-produced L2 block, not yet derived from L1"
            ],
            [
              "Confirmed",
              "Included in a block",
              "Included in an L2 block; spendable on the L2"
            ],
            [
              "Safe",
              "Justified checkpoint, about 6.4 min",
              "Derived from the L1 safe block"
            ],
            [
              "Finalized",
              "Two epochs, about 12.8 min",
              "Derived from the L1 finalized block"
            ],
            [
              "Withdrawable to L1",
              "n/a",
              "ZK: after proof; optimistic: after 7 days"
            ]
          ]
        }
      },
      {
        "h": "How L2 tags follow L1",
        "p": [
          "OP Stack nodes expose 'unsafe', 'safe' and 'finalized' tags. Unsafe is the latest sequencer block, safe is derived from the L1 safe block and finalized from the L1 finalized block. Arbitrum has similar semantics through the L1 block a batch is posted in. zkSync Era finalizes an L2 block when its batch proof is executed on L1.",
          "For a user this means an L2 confirmation is fast and an L2 finality is about as fast as L1 finality plus proof or batch time. For a bridge, the withdrawal to L1 still needs its own proof or challenge window, which is longer than either tag on the L2."
        ],
        "code": {
          "lines": [
            "# JSON-RPC block tags on an OP Stack L2:",
            "eth_getBlockByNumber(\"latest\", false)      // unsafe head",
            "eth_getBlockByNumber(\"safe\", false)        // derived from L1 safe",
            "eth_getBlockByNumber(\"finalized\", false)   // derived from L1 finalized",
            "",
            "# on Ethereum:",
            "eth_getBlockByNumber(\"safe\", false)        // justified checkpoint",
            "eth_getBlockByNumber(\"finalized\", false)   // finalized checkpoint",
            "",
            "# a withdrawal to L1 is separate from L2 finality:",
            "#   optimistic: 7-day challenge window then claim",
            "#   ZK: batch proof verified then claim"
          ]
        }
      },
      {
        "h": "What to wait for",
        "p": [
          "For an action inside the L2 — a swap, a mint, an NFT purchase — an L2 confirmation is enough; the sequencer has included the transaction and the state is what other L2 contracts see. For crediting a cross-chain deposit that mints an asset on another chain, wait for the source chain's finality, because a reorg would leave the minted asset unbacked.",
          "For an exchange deposit, follow the exchange's confirmation count; for a settlement between parties, use L1 finality or the rollup's finalized tag. A common mistake is to treat an L2 'safe' block as final on Ethereum; safe is roughly one epoch behind and can still be reorged in rare conditions."
        ],
        "ul": [
          "<b>Use L2 confirmation for L2 actions.</b> It is fast and sufficient inside the rollup.",
          "<b>Use finalized for irreversible cross-chain effects.</b> Bridges and mints wait for it.",
          "<b>Know which chain the tag comes from.</b> An L2 safe block is not L1 finality.",
          "<b>Withdrawals are a separate wait.</b> Challenge window or proof, then claim on L1."
        ],
        "warn": "A deposit credited on another chain before the source is finalized can be lost if the source reorgs. Bridges choose their confirmation policy for exactly this reason."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between safe and finalized on Ethereum?",
        "a": "Safe is the latest justified checkpoint, about one epoch behind the head and very unlikely to revert. Finalized is one epoch further back and cannot be reverted without slashing at least a third of staked ETH."
      },
      {
        "q": "What does finalized mean on an L2?",
        "a": "On most OP Stack and optimistic chains it means the L2 block is derived from an L1 block that is finalized. On a ZK rollup it means the batch proof has been verified on L1."
      },
      {
        "q": "Is a confirmed L2 transaction final?",
        "a": "No. Confirmed means included in an L2 block; it can still be reorged before L1 finality or, for an optimistic rollup, before the challenge window passes for withdrawals."
      },
      {
        "q": "Why does an L2 finality tag lag L1 finality?",
        "a": "Because the L2 block has to be posted and derived from an L1 block that is itself safe or finalized. The L2 waits for the corresponding L1 block to reach that level."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-optimism-withdrawal-7-days.html",
        "t": "Optimism withdrawal 7 days",
        "d": "Why an L2-to-L1 withdrawal waits beyond L2 finality."
      },
      {
        "h": "/qa/crypto-zksync-era-withdrawal-delay.html",
        "t": "zkSync Era withdrawal delay",
        "d": "How a ZK rollup's proof affects finality."
      },
      {
        "h": "/qa/crypto-eth-finality-epochs-reorg.html",
        "t": "Ethereum finality and reorgs",
        "d": "How slots, epochs and finality work on L1."
      }
    ]
  },
  {
    "slug": "crypto-l2-min-base-fee-idle-network",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Fees",
    "question": "Why can't my L2 transaction cost zero gas even when the network is idle?",
    "shortQ": "Rollups set a protocol minimum L2 base fee and charge the L1 data fee on top, so an idle network still costs something: Arbitrum One has a minimum L2 base fee of 0.1 gwei and Nova 0.01 gwei, OP Stack chains have a gas floor, and every transaction pays to post its data to Ethereum",
    "title": "Why L2 Transactions Have a Minimum Base Fee | AutoCat",
    "desc": "An L2 transaction can never be free: the rollup sets a minimum L2 base fee and adds an L1 data fee. Arbitrum One's minimum L2 base fee is 0.1 gwei; idle networks still charge a floor.",
    "keywords": "l2 minimum base fee, arbitrum 0.1 gwei minimum, op stack min base fee, l2 zero gas fee, l2 idle fee floor, why l2 fee not zero, l2 l1 data fee floor",
    "lede": "On Ethereum, an idle network lets the base fee fall toward zero. On an L2 it does not, for two reasons. The rollup's fee formula has a minimum base fee parameter, and every transaction carries a data fee for posting to Ethereum that does not depend on L2 congestion. Together they set a floor under any L2 transaction.",
    "short": [
      {
        "b": "The L2 base fee has a minimum.",
        "t": "Arbitrum One never charges less than 0.1 gwei for L2 execution and Nova 0.01 gwei; OP Stack chains also have a minimum base fee parameter."
      },
      {
        "b": "The L1 data fee is separate.",
        "t": "Posting the transaction's bytes to Ethereum costs something even when Ethereum is quiet, and the rollup charges it to the sender."
      },
      {
        "b": "The floor is a spam deterrent.",
        "t": "Without a floor, an idle L2 could be flooded with zero-fee transactions and its state would grow without cost."
      }
    ],
    "blocks": [
      {
        "h": "Two floors: L2 base fee and L1 data fee",
        "p": [
          "An L2 transaction's fee is L2 execution gas times the L2 gas price plus the L1 data fee. The L2 base fee follows an EIP-1559-style market but is clamped at a minimum: Arbitrum's docs list 0.1 gwei as the minimum L2 base fee on Arbitrum One and 0.01 gwei on Arbitrum Nova. OP Stack chains have a minimum base fee parameter and, after Ecotone, an L1 data fee that uses the blob base fee plus a calldata component.",
          "Even if the L2 base fee were zero, the L1 data fee remains. A simple transfer's compressed data costs a few hundred bytes on Ethereum; at 0.01 gwei blob base fee that is fractions of a cent, but it is not zero. A transaction that carries more data, such as a contract deployment or a large calldata call, pays proportionally more."
        ],
        "table": {
          "head": [
            "Chain",
            "Minimum L2 base fee",
            "L1 data fee floor",
            "Result for an idle transfer"
          ],
          "rows": [
            [
              "Arbitrum One",
              "0.1 gwei",
              "L1 calldata cost",
              "Non-zero, dominated by 0.1 gwei L2 floor"
            ],
            [
              "Arbitrum Nova",
              "0.01 gwei",
              "Data committee, small",
              "Very small but not zero"
            ],
            [
              "OP Stack (OP, Base)",
              "Minimum base fee parameter",
              "Blob base fee + calldata",
              "Non-zero data fee"
            ],
            [
              "zkSync Era",
              "Minimum gas price",
              "L1 gas price component",
              "Non-zero"
            ],
            [
              "Ethereum L1",
              "Base fee can fall to near zero",
              "n/a",
              "Can approach zero when idle"
            ]
          ]
        }
      },
      {
        "h": "Where the floors are set",
        "p": [
          "On Arbitrum the minimum L2 base fee is an ArbOS parameter set by governance; the docs describe it as the floor of the exponential pricing mechanism. The base fee stays at the minimum when the gas backlog is low and rises exponentially when usage exceeds the speed limit. On OP Stack the minimum base fee and the L1 fee scalar are chain parameters configured by the chain operator and the Superchain protocol.",
          "Because the floor is a parameter, it can change with upgrades. A chain could raise its minimum to fund development or lower it to compete for activity. That is why comparing L2s by 'fee' requires checking the current parameters and the current L1 blob price rather than a single quoted number."
        ],
        "code": {
          "lines": [
            "# Arbitrum Nitro base fee rule (docs summary):",
            "#   backlog below tolerance -> base fee = minimum base fee",
            "#     Arbitrum One: 0.1 gwei",
            "#     Arbitrum Nova: 0.01 gwei",
            "#   backlog above tolerance -> base fee multiplies by exp(alpha * excess)",
            "#   no gas -> base fee decays toward the minimum",
            "",
            "# OP Stack fee formula (after Ecotone):",
            "#   total = execution_gas * l2_gas_price",
            "#         + l1_data_fee (blob + calldata components, scaled)",
            "#   l2_gas_price has a minimum base fee parameter",
            "",
            "# a simple ETH transfer still pays both components;",
            "# the floor is why '0 gwei' never appears on an L2"
          ]
        }
      },
      {
        "h": "What this means for batching and micro-transactions",
        "p": [
          "Micro-payments below the floor are uneconomic on any L2: if a transfer costs a fraction of a cent, sending a hundred of them costs more in fees than a batch. That is why games, social apps and payment processors batch transactions or use account abstraction with sponsored gas.",
          "The floor is also the reason an idle L2 is not free for spam. An attacker who wanted to bloat the rollup's state would still pay at least the floor per transaction. For a user, the practical advice is to batch, use a chain with a lower floor for many small actions, and check the current L1 data fee before a large batch."
        ],
        "ul": [
          "<b>There is always a floor.</b> Idle L2s still charge the minimum plus the L1 data fee.",
          "<b>Batch small actions.</b> The floor makes many tiny transactions expensive.",
          "<b>Check chain parameters.</b> Minimum base fees change with upgrades and governance.",
          "<b>Watch the L1 data fee.</b> It is the variable part even when the L2 is idle."
        ],
        "warn": "A dapp that promises zero-fee transactions on an L2 is either batching them, sponsoring the fee through a paymaster, or hiding the cost in another charge. The protocol fee is never truly zero."
      }
    ],
    "faq": [
      {
        "q": "What is Arbitrum's minimum base fee?",
        "a": "Arbitrum One's minimum L2 base fee is 0.1 gwei and Arbitrum Nova's is 0.01 gwei, per the Arbitrum documentation. When the chain is idle the base fee sits at that floor."
      },
      {
        "q": "Can an L2 transaction ever be free?",
        "a": "No. The L2 charges at least its minimum base fee and the L1 data fee for posting the transaction to Ethereum. A dapp can sponsor the fee through a paymaster, but someone pays it."
      },
      {
        "q": "Why does an L2 need a minimum base fee?",
        "a": "To prevent zero-cost spam that would grow the state and clog the sequencer. The floor keeps transaction costs above zero even when there is no demand."
      },
      {
        "q": "Why is the L1 data fee still charged when Ethereum is quiet?",
        "a": "Because posting the transaction's data still costs the rollup something in blob or calldata fees, and the rollup passes that cost to the sender. It is small when Ethereum is quiet but not zero."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-transaction-stuck-pending-fee.html",
        "t": "Arbitrum transaction stuck pending fee",
        "d": "How the Nitro fee market raises the base fee above the minimum."
      },
      {
        "h": "/qa/crypto-eip-1559-max-fee-below-base-fee.html",
        "t": "EIP-1559 max fee below base fee",
        "d": "How Ethereum's base fee mechanism works under an L2."
      },
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Ethereum blob fee spike (EIP-4844)",
        "d": "How the L1 data fee moves with blob gas prices."
      }
    ]
  },
  {
    "slug": "crypto-l2-evm-equivalence-vs-compatibility",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · EVM",
    "question": "What is EVM equivalence versus EVM compatibility on an L2?",
    "shortQ": "EVM equivalence means the chain behaves like Ethereum down to bytecode, gas and opcodes so ordinary Solidity works unchanged; EVM compatibility means it mostly works but differs in gas metering, precompiles or opcode behaviour, so contracts may need a different compiler or adjustments",
    "title": "EVM Equivalence vs EVM Compatibility on L2s | AutoCat",
    "desc": "EVM equivalence matches Ethereum's bytecode, gas and opcodes so standard Solidity runs unchanged. EVM compatibility is close but differs, often requiring a modified compiler or careful testing.",
    "keywords": "evm equivalence vs compatibility, optimistic rollup evm equivalent, zksync evm compatible, arbitrum nitro evm equivalence, solidity compiler l2, layer 2 opcode differences, gas metering differences l2",
    "lede": "Every L2 advertises that it runs Ethereum contracts, but the word 'EVM' hides a spectrum. Some chains run the same bytecode with the same gas rules as Ethereum; others transpile Solidity into a different instruction set or measure gas differently. The difference matters when you deploy a contract and its gas cost or behaviour changes.",
    "short": [
      {
        "b": "EVM equivalent means same bytecode and same gas.",
        "t": "Arbitrum Nitro and OP Stack's EVM aim for equivalence: a Solidity contract compiled for Ethereum runs with similar gas and opcodes."
      },
      {
        "b": "EVM compatible means close but different.",
        "t": "zkSync Era needs a custom compiler that transpiles to its own bytecode; gas metering and some opcodes differ."
      },
      {
        "b": "Differences show up in gas, precompiles and edge cases.",
        "t": "Even equivalent chains can differ in precompile costs, block environment values and fee mechanics."
      }
    ],
    "blocks": [
      {
        "h": "The two words and why they matter",
        "p": [
          "EVM equivalence, in the strict sense, means the chain's evm produces the same results for the same bytecode and charges the same gas per opcode. Contract verification works with the same compiler settings, tools like ethers and Foundry work without a special plugin, and a contract behaves as it does on Ethereum except for block context and fee pricing. Arbitrum Nitro and the OP Stack are usually described as EVM equivalent, with a short list of intentional differences.",
          "EVM compatibility is a looser promise: Solidity source can be compiled and deployed, but the bytecode, gas accounting or opcode set differ. zkSync Era compiles Solidity with a custom compiler (zksolc) that produces zkEVM bytecode; precompiles have different addresses and gas costs; some Ethereum opcodes behave differently. Starknet is not EVM compatible at all; it runs Cairo."
        ],
        "table": {
          "head": [
            "Chain family",
            "EVM status",
            "Compiler",
            "Notable differences"
          ],
          "rows": [
            [
              "Arbitrum Nitro",
              "EVM equivalent (with differences)",
              "Standard solc",
              "ArbOS gas costs, different precompile set, block env"
            ],
            [
              "OP Stack (OP, Base)",
              "EVM equivalent",
              "Standard solc",
              "Predeploy addresses 0x4200..., deposit tx type, fee fields"
            ],
            [
              "zkSync Era",
              "EVM compatible (zkEVM)",
              "zksolc custom compiler",
              "Different bytecode, precompile addresses, gas metering"
            ],
            [
              "Scroll",
              "EVM compatible (zkEVM)",
              "Standard solc via custom bytecode",
              "Bytecode and gas differences, verifier"
            ],
            [
              "Starknet",
              "Not EVM",
              "Cairo",
              "Different account and contract model"
            ]
          ]
        }
      },
      {
        "h": "Examples of differences in compatible chains",
        "p": [
          "On zkSync Era a contract is compiled with zksolc to zkEVM bytecode, and the deployed bytecode is not identical to solc's output. Verification on the explorer uses the zkSync compiler, and some EVM opcodes such as extcodehash or gas-price-dependent logic behave differently. Precompiles like ecrecover are at different addresses. A contract that hardcodes an Ethereum precompile address or depends on exact gas numbers needs review.",
          "On EVM-equivalent chains the differences are smaller but still real. OP Stack adds deposit transactions with a type 0x7e that do not exist on Ethereum, and predeploys live at 0x4200000000000000000000000000000000000000 and above. Arbitrum changes gas accounting for L1 data and some precompile prices. Block timestamps, base fee values and coinbase are L2 values, not Ethereum's."
        ],
        "code": {
          "lines": [
            "# things that can differ even on an EVM-equivalent chain:",
            "#   - block.basefee, block.coinbase, block.timestamp (L2 values)",
            "#   - precompile addresses and gas costs",
            "#   - L2-specific transaction types (e.g. OP deposit type 0x7e)",
            "#   - predeploy contracts at 0x4200... on OP Stack",
            "#   - gas metering for calldata / L1 data fee",
            "#",
            "# on a non-equivalent zkEVM:",
            "#   - bytecode produced by a custom compiler (zksolc)",
            "#   - opcode and precompile behaviour differences",
            "#   - verification uses a custom explorer pipeline",
            "#",
            "# check: deploy the same contract on testnet first,",
            "# compare gas used and behaviour against Ethereum"
          ]
        }
      },
      {
        "h": "What to check when porting a contract",
        "p": [
          "Run the contract on the L2 testnet before mainnet and compare gas usage and event output with Ethereum. Look for hardcoded gas limits that assume Ethereum costs, precompile calls, reliance on block.coinbase or block.basefee, and assumptions about transaction types. Use the chain's official verification tool and compiler settings.",
          "For an upgradeable contract, the proxy pattern and storage layout behave the same on EVM-equivalent chains, but on a zkEVM verify that the compiler preserves storage layout and that the proxy's admin checks work. The safest approach is to avoid clever gas golfing and non-standard opcodes until the contract is proven on the chain."
        ],
        "ul": [
          "<b>Read the chain's docs for its EVM differences.</b> Every chain lists a few.",
          "<b>Test on the L2 testnet.</b> Compare gas and behaviour with Ethereum.",
          "<b>Avoid hardcoded gas limits.</b> Gas costs can differ by chain.",
          "<b>Use the chain's compiler and verification flow.</b> A zkEVM may need a custom compiler."
        ],
        "warn": "A contract that verifies with the Ethereum compiler may not be the bytecode running on a zkEVM. If a chain requires a custom compiler, verify with its own tooling before trusting the deployment."
      }
    ],
    "faq": [
      {
        "q": "What does EVM equivalent mean?",
        "a": "The chain aims to execute the same bytecode with the same semantics and opcode gas costs as Ethereum, so a contract compiled with standard solc behaves the same apart from L2 block context and fee handling."
      },
      {
        "q": "Is zkSync Era EVM equivalent?",
        "a": "No. It is EVM compatible: Solidity is compiled with the zkSync compiler (zksolc) into zkEVM bytecode, and some opcodes, precompiles and gas costs differ from Ethereum."
      },
      {
        "q": "Is Arbitrum EVM equivalent?",
        "a": "Arbitrum Nitro aims for EVM equivalence at the bytecode level, with documented differences in gas accounting, precompiles, L1 data fees and block fields."
      },
      {
        "q": "Why does EVM equivalence matter for developers?",
        "a": "It lets standard tooling, analyzers and already-audited bytecode work without change and makes gas estimates close to Ethereum's. Compatibility still allows most Solidity to work but requires testing and sometimes a custom compiler."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-stylus-contract-revert.html",
        "t": "Arbitrum Stylus contract revert",
        "d": "How Arbitrum's alternative Rust/WASM VM differs from the EVM."
      },
      {
        "h": "/qa/crypto-zksync-fee-estimation-failed.html",
        "t": "zkSync fee estimation failed",
        "d": "Why a zkEVM fee estimate can fail where an EVM one would not."
      },
      {
        "h": "/qa/crypto-eth-erc1967-proxy-storage-slot.html",
        "t": "ERC-1967 proxy storage slots",
        "d": "Proxy patterns whose behaviour must be checked on each chain."
      }
    ]
  },
  {
    "slug": "crypto-l2-l2beat-stages-decentralization",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Decentralization",
    "question": "What do Stage 0, Stage 1 and Stage 2 mean on L2BEAT?",
    "shortQ": "L2BEAT's Stages measure a rollup's decentralization: Stage 0 is full training wheels with a centralized operator, Stage 1 requires an exit window of at least 7 days and a security council that needs at least 75 percent of its members to block, and Stage 2 requires a permissionless proof system, a 30-day exit window and a security council limited to on-chain bugs",
    "title": "L2BEAT Stages 0, 1 and 2 Explained | AutoCat",
    "desc": "L2BEAT Stages rate rollup decentralization: Stage 0 training wheels, Stage 1 a 7-day exit window and a 75-percent security council, Stage 2 permissionless proofs and a 30-day exit window.",
    "keywords": "l2beat stages, stage 0 stage 1 stage 2 rollup, rollup decentralization stages, exit window 7 days 30 days, security council 75 percent, rollup maturity, l2beat stage 1",
    "lede": "L2BEAT's Stages framework, proposed by Vitalik Buterin and formalised by L2BEAT, gives rollups a simple 0, 1 or 2 label for how decentralized they are. It is a yardstick for how much trust you are placing in a team's multisig versus the code. It is not a security audit, and it does not say a chain is bug-free.",
    "short": [
      {
        "b": "Stage 0 is training wheels.",
        "t": "The team controls upgrades and emergency actions, and a proof system may exist but is not yet the final word."
      },
      {
        "b": "Stage 1 limits the escape route.",
        "t": "An exit window of at least 7 days for upgrades and a security council where blocking requires 75 percent of members."
      },
      {
        "b": "Stage 2 is code-governed.",
        "t": "Permissionless proofs, a 30-day exit window, and a security council that can act only on provable on-chain bugs."
      }
    ],
    "blocks": [
      {
        "h": "The stages at a glance",
        "p": [
          "Stage 0 is the baseline: the chain self-identifies as a rollup, posts state roots and data availability on L1, has source-available code and a proof system, and at least five external actors can submit a fraud proof. In practice the team can still upgrade or pause the system with a multisig, which is why it is called training wheels.",
          "Stage 1 tightens the rules: the only way to indefinitely block an L2-to-L1 message or push an invalid one, other than bugs, is to compromise at least 75 percent of the security council. Upgrades initiated outside the security council need an exit window of at least 7 days. Stage 2 requires a permissionless proof system, at least 30 days for users to exit before an unwanted upgrade, and a security council that can only act on adjudicable on-chain bugs."
        ],
        "table": {
          "head": [
            "Stage",
            "Governance",
            "Exit window",
            "Proof system"
          ],
          "rows": [
            [
              "Stage 0",
              "Team multisig can upgrade or pause",
              "None required",
              "Proof system exists; at least 5 external fraud provers"
            ],
            [
              "Stage 1",
              "Security council: 75% needed to block or override",
              "At least 7 days for non-council upgrades",
              "Fraud proof or validity proof in place"
            ],
            [
              "Stage 2",
              "Security council only for provable on-chain bugs",
              "At least 30 days",
              "Permissionless proof system"
            ]
          ]
        }
      },
      {
        "h": "The requirements that change between stages",
        "p": [
          "The 75 percent rule at Stage 1 means a minority of the security council can block a malicious action. A council where any single member or a small group can act unilaterally fails the test. The 7-day exit window gives users time to withdraw if the team upgrades to something they do not want, and the 30-day window at Stage 2 does the same for upgrades initiated even by a DAO.",
          "L2BEAT also evaluates forced-transaction delays. For example, OP Stack and Orbit stack chains have a maximum forced-transaction delay of about 12 and 24 hours respectively, and a chain whose pause mechanism can block forced transactions too is judged more harshly. These details are what move a chain from one stage to the next."
        ],
        "code": {
          "lines": [
            "# Stage 1 checklist (simplified):",
            "#   - L2 -> L1 messages cannot be blocked indefinitely",
            "#     unless >= 75% of Security Council is compromised",
            "#   - non-council upgrades have >= 7 day exit window",
            "#   - proof system active",
            "#",
            "# Stage 2 checklist (simplified):",
            "#   - fraud proof system permissionless (or validity proof)",
            "#   - upgrades give >= 30 days to exit",
            "#   - Security Council restricted to on-chain bugs",
            "#",
            "# forced transaction delay reference:",
            "#   OP Stack   ~12 hours",
            "#   Orbit stack ~24 hours",
            "#",
            "# note: the framework measures decentralization, not bug risk"
          ]
        }
      },
      {
        "h": "What a stage does not tell you",
        "p": [
          "A Stage label is a measure of decentralization, not of code quality or audit status. A Stage 2 rollup can still have an unaudited or newly deployed proof system; a Stage 1 chain can be well audited. L2BEAT says as much: decentralization is a proxy for security against permissioned actors only when the team decides the risk from bugs is lower than the risk from those actors.",
          "Nor does the stage tell you the data availability model. A validium can be a Stage 1 or 2 system in governance terms while its data is held by a committee. Check both the Stage and the DA model, plus the chain's track record, when deciding how much to trust it with."
        ],
        "ul": [
          "<b>Use the Stage as a governance metric.</b> It is not a security guarantee.",
          "<b>Read the exit window.</b> Seven days at Stage 1, thirty at Stage 2.",
          "<b>Check DA separately.</b> A Stage 2 validium can still have data committee risk.",
          "<b>Look at forced-transaction delays.</b> They bound censorship, not just governance."
        ],
        "warn": "A chain advertising 'Stage 1' or 'Stage 2' can lose the rating after an upgrade that weakens its security council or exit window. Check the current L2BEAT entry, not an old blog post."
      }
    ],
    "faq": [
      {
        "q": "What is L2BEAT Stage 1?",
        "a": "A rollup with a proof system, an exit window of at least 7 days for upgrades outside the security council, and a security council where at least 75 percent of members must be compromised to block withdrawals or push invalid ones indefinitely."
      },
      {
        "q": "What is the difference between Stage 1 and Stage 2?",
        "a": "Stage 2 requires a permissionless proof system, a 30-day exit window, and a security council limited to intervening only for provable on-chain bugs. Stage 1 allows more council power with a 75 percent threshold and 7-day window."
      },
      {
        "q": "Does Stage 2 mean a rollup is safe?",
        "a": "It means its governance is highly decentralized. It says nothing about whether the code has bugs or has been audited; a Stage 2 system can still be breached by a flaw in its proof system."
      },
      {
        "q": "Who decides a rollup's Stage?",
        "a": "L2BEAT reviews the contracts and governance of each chain against the Stages framework and publishes a rating. Projects can request review and the criteria are public."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Arbitrum withdrawal 7-day challenge period",
        "d": "How the exit window works in practice."
      },
      {
        "h": "/qa/crypto-optimism-withdrawal-7-days.html",
        "t": "Optimism withdrawal 7 days",
        "d": "The optimistic challenge window and its exit delay."
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "Rollups vs validiums vs ZK",
        "d": "How data availability models differ from the Stages rating."
      }
    ]
  },
  {
    "slug": "crypto-l2-blob-expiry-18-days-eip-4844",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Data Availability",
    "question": "EIP-4844 blobs expire after about 18 days — what does that mean for L2 data availability?",
    "shortQ": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days, so a rollup that posts its data only in blobs must rely on its own archive or on another copy before the window closes; inside the window anyone can reconstruct the L2 state from the blobs, afterwards only nodes that kept the data can",
    "title": "EIP-4844 Blob Expiry and L2 Data Availability | AutoCat",
    "desc": "EIP-4844 blobs are pruned after 4,096 epochs, about 18 days. Rollups using blobs for data availability must archive the data themselves or post it elsewhere before the window closes.",
    "keywords": "eip-4844 blob expiry, blob 18 days prune, 4096 epochs blob, l2 data availability window, blob sidecar pruning, ethereum data availability, rollup archive data",
    "lede": "Blobs made rollup data cheap, but they are not permanent. Ethereum nodes keep the blob sidecar for a fixed number of epochs and then prune it, leaving only the versioned hash in the block. For a rollup that means its data availability guarantee on Ethereum has a time limit, and someone has to keep the data if it is to be reconstructed later.",
    "short": [
      {
        "b": "Blobs are pruned after 4,096 epochs.",
        "t": "That is about 18 days of epochs at 32 slots of 12 seconds each; the block keeps only the versioned hash."
      },
      {
        "b": "Inside the window anyone can rebuild state.",
        "t": "A node that syncs Ethereum during the window downloads the blobs and can reconstruct the L2's data."
      },
      {
        "b": "After the window the rollup must keep its own copy.",
        "t": "Rollups archive their data with their own nodes or another availability layer; if they do not, old state may be unrecoverable."
      }
    ],
    "blocks": [
      {
        "h": "What a blob is and how long it stays",
        "p": [
          "EIP-4844 (Dencun, March 2024) added blob-carrying transactions. A blob is a large chunk of data (a fixed size, 128 KiB of field elements) referenced by a versioned hash in the transaction and a KZG commitment. Rollups put their compressed transaction data in blobs. The consensus layer stores the blob sidecars for a retention period so nodes can sync and reconstruct the data, then prunes them.",
          "The retention period is specified as <code>MIN_EPOCHS_FOR_BLOB_SIDECARS_REQUESTS</code> = 4,096 epochs, about 18 days (4,096 epochs x 6.4 minutes is about 18.2 days). After that, a syncing node cannot download the blobs from peers; the execution block still contains the versioned hashes, which prove the data existed but do not contain it. Later upgrades raised the blob count per block and the retention design stayed epoch-based."
        ],
        "table": {
          "head": [
            "Item",
            "Value",
            "Meaning"
          ],
          "rows": [
            [
              "Blob retention",
              "4,096 epochs",
              "About 18 days of sidecar availability"
            ],
            [
              "Epoch length",
              "32 slots x 12 s",
              "6.4 minutes"
            ],
            [
              "What remains after pruning",
              "Versioned hash + KZG commitment",
              "Proof data existed, not the data"
            ],
            [
              "Who needs blobs",
              "Syncing nodes, rollup provers, indexers",
              "Must fetch within the window or rely on an archive"
            ],
            [
              "Permanent copy",
              "Rollup archive nodes / external DA",
              "The rollup's responsibility"
            ]
          ]
        }
      },
      {
        "h": "Who needs the data and when",
        "p": [
          "A full node syncing Ethereum needs the blobs only to serve peers during the retention window; after that it relies on checkpoints. A rollup node reconstructing its L2 state from L1 needs the blobs for the blocks it is syncing; if it is syncing from an old checkpoint beyond 18 days it must get the data from the rollup's own archive, a snapshot, or another data availability source.",
          "Provers for ZK rollups need the transaction data to generate proofs; they run inside the window or with the rollup's archive. Indexers and explorers keep their own copy. The risk is for anyone trying to verify the chain from Ethereum alone long after the fact: the versioned hash proves the data was committed, but not what it was."
        ],
        "code": {
          "lines": [
            "# blob retention constant (consensus spec):",
            "#   MIN_EPOCHS_FOR_BLOB_SIDECARS_REQUESTS = 4096",
            "#   epochs -> time: 4096 * 32 * 12 s = ~18.2 days",
            "#",
            "# a block header keeps:",
            "#   blob_gas_used, excess_blob_gas",
            "#   transaction blob_versioned_hashes (commitments)",
            "#   the blob sidecar itself is pruned after the window",
            "#",
            "# practical consequence:",
            "#   syncing an L2 from L1 after >18 days",
            "#   needs the L2's archive / snapshot, not Ethereum alone"
          ]
        }
      },
      {
        "h": "What it means for L2 users and operators",
        "p": [
          "For users, the 18-day window is invisible in normal use. A withdrawal proof uses the L2 bridge's state roots, not the raw blobs, so it still works long after the data is pruned. What changes is the ability to reconstruct the L2 from Ethereum alone; that becomes the rollup operator's job to archive.",
          "For operators and auditors, the window is a real design constraint: a chain that relies only on blobs must run an archive and document it, and a validium-style design with a committee must keep the committee's data available for longer. EIP-4844's successor proposals discuss longer retention or a history-friendly design, but as of the current spec the 18-day window is what the network guarantees."
        ],
        "ul": [
          "<b>Assume blobs are temporary.</b> Keep an archive of your rollup's data.",
          "<b>Check the versioned hash.</b> It proves a blob was committed even after pruning.",
          "<b>Withdrawals do not depend on blobs.</b> They use state roots and proofs.",
          "<b>Long-term verification needs an archive.</b> Ethereum alone cannot reconstruct old L2 data."
        ],
        "warn": "A rollup that claims full Ethereum data availability while posting only to blobs still relies on its archive after 18 days. Ask where the data lives before trusting a claim about long-term availability."
      }
    ],
    "faq": [
      {
        "q": "How long do EIP-4844 blobs stay available?",
        "a": "About 18 days: 4,096 epochs at 6.4 minutes each. After that the consensus layer prunes the sidecar and only the versioned hash in the block remains."
      },
      {
        "q": "Does blob pruning affect rollup withdrawals?",
        "a": "No. Rollup withdrawals use state roots and proofs on the L1 bridge contract, not the raw blob data, so they continue to work after the blobs are pruned."
      },
      {
        "q": "Why does Ethereum prune blobs?",
        "a": "Storing large data forever would grow every node's disk without bound. EIP-4844 makes blobs cheap by making them temporary; the data is meant to be used soon after posting, not kept on L1 forever."
      },
      {
        "q": "Who keeps the data after the window closes?",
        "a": "The rollup's own archive nodes, indexers and any external data availability layer the rollup chooses. If nobody keeps it, the historical L2 data cannot be reconstructed from Ethereum alone."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-blob-fee-eip-4844-spike.html",
        "t": "Ethereum blob fee spike (EIP-4844)",
        "d": "How blob gas is priced alongside the retention rules."
      },
      {
        "h": "/qa/crypto-l2-rollup-vs-validium-vs-zk.html",
        "t": "Rollups vs validiums vs ZK",
        "d": "How data availability models differ between L2 types."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "How rollup bridges rely on L1 state roots rather than blobs."
      }
    ]
  },
  {
    "slug": "crypto-l2-avalanche-subnet-l1",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Avalanche",
    "question": "What is an Avalanche L1 (formerly subnet), and how is it different from the C-Chain?",
    "shortQ": "An Avalanche L1 is a custom blockchain launched on the Avalanche network with its own validators, gas token and rules, while the C-Chain is the default EVM chain that shares Avalanche's main validator set; L1s give teams control and isolation but need their own validator stake and security",
    "title": "Avalanche L1s (Subnets) vs the C-Chain | AutoCat",
    "desc": "An Avalanche L1 (formerly subnet) is a custom chain with its own validators, gas token and rules. The C-Chain is the default EVM chain sharing Avalanche's main validator set.",
    "keywords": "avalanche l1 vs c-chain, avalanche subnet, avalanche etna upgrade, custom blockchain avalanche, avalanche validator manager, avalanche l1 gas token, avax c-chain evm",
    "lede": "Avalanche is a network of blockchains. The C-Chain is the EVM chain most users know, secured by the Avalanche primary network's validators. An Avalanche L1 — the name Avalanche gave subnets in its 2024 Etna upgrade — is a separate chain with its own validator set, gas token and rules, launched on Avalanche's infrastructure and secured by its own validators.",
    "short": [
      {
        "b": "The C-Chain is the default EVM chain.",
        "t": "It runs the EVM, uses AVAX for gas and is validated by the primary network validators who stake at least 2,000 AVAX."
      },
      {
        "b": "An L1 is a custom chain.",
        "t": "It can have its own gas token, consensus rules, permissioned or permissionless validators and virtual machine."
      },
      {
        "b": "L1 validators stake for their chain.",
        "t": "After Etna, L1s manage validators through a validator manager contract and stake their own token or AVAX."
      }
    ],
    "blocks": [
      {
        "h": "The C-Chain and L1s",
        "p": [
          "The Avalanche primary network has three chains: X-Chain for asset transfers, P-Chain for validators and staking, and C-Chain for EVM smart contracts. A primary network validator stakes at least 2,000 AVAX and validates all three chains. The C-Chain is where DeFi and tokens live and where an ordinary EVM wallet connects.",
          "An Avalanche L1 (subnet) is a separate blockchain that runs on its own set of validators. Those validators also join the primary network, but the L1 defines its own membership, gas token and rules. Before Etna, creating a subnet required staking 2,000 AVAX per validator; Etna introduced a simpler validator manager contract and allowed L1s to use their own token for validator stake, lowering the barrier."
        ],
        "table": {
          "head": [
            "Feature",
            "C-Chain",
            "Avalanche L1 (subnet)"
          ],
          "rows": [
            [
              "What it is",
              "Default EVM chain",
              "Custom blockchain on Avalanche"
            ],
            [
              "Gas token",
              "AVAX",
              "Custom (AVAX or the L1's own token)"
            ],
            [
              "Validators",
              "Primary network, 2,000 AVAX stake",
              "L1's own validator set via ValidatorManager"
            ],
            [
              "EVM",
              "Yes",
              "Optional (can run EVM or another VM)"
            ],
            [
              "Fee rules",
              "Standard Avalanche C-Chain fees",
              "Configurable by the L1"
            ]
          ]
        }
      },
      {
        "h": "How an L1 is launched and validated",
        "p": [
          "Launching an L1 means deploying a validator manager contract on the P-Chain or C-Chain, defining the genesis, choosing the virtual machine (usually an EVM such as Subnet-EVM), and recruiting validators. Validators stake the L1's token or AVAX through the manager. The L1's security is only as strong as the value staked by its validators and the honesty of its permissioned set if it is permissioned.",
          "Etna, activated in late 2024, decoupled L1 validation from the 2,000 AVAX requirement and added continuous fee mechanics for L1s. Some L1s are permissionless, some are run by a small set of known validators. For a user, connecting to an L1 means adding a different chain ID and often a different gas token to the wallet."
        ],
        "code": {
          "lines": [
            "# Avalanche primary network:",
            "#   X-Chain  asset transfers",
            "#   P-Chain  validators, staking, L1 management",
            "#   C-Chain  EVM, chain ID 43114, gas token AVAX",
            "",
            "# an Avalanche L1:",
            "#   own chain ID",
            "#   own gas token (AVAX or a custom token)",
            "#   ValidatorManager contract controls membership and stake",
            "#   Subnet-EVM or another VM runs the state machine",
            "",
            "# C-Chain RPC: https://api.avax.network/ext/bc/C/rpc"
          ]
        }
      },
      {
        "h": "What it means for users and developers",
        "p": [
          "For users, an L1 is a separate network: you bridge AVAX or stablecoins to it and hold its gas token to transact. Liquidity is much smaller than on the C-Chain, and exit routes depend on the bridge. For developers, an L1 gives dedicated blockspace, custom gas tokens and fee rules, and isolation from C-Chain congestion, at the cost of recruiting validators and building a bridge.",
          "An L1 does not inherit the C-Chain's security automatically. Its safety depends on its validator set and stake: a small permissioned L1 with low stake is closer to a sidechain than to a public L2. Check who validates an L1 and how its bridge works before trusting it with funds."
        ],
        "ul": [
          "<b>Different chain ID, different gas token.</b> An L1 is not the C-Chain.",
          "<b>Security depends on its validators.</b> Ask who validates and how much is staked.",
          "<b>Bridges are L1-specific.</b> Exit routes are often limited.",
          "<b>Etna lowered the barrier.</b> More L1s exist now; check each one's model."
        ],
        "warn": "A chain calling itself an Avalanche L1 with one or two validators is a permissioned chain in practice. Do not assume it inherits the C-Chain's decentralization."
      }
    ],
    "faq": [
      {
        "q": "What is an Avalanche L1?",
        "a": "A custom blockchain on Avalanche with its own validator set, gas token and rules, formerly called a subnet. It runs on Avalanche infrastructure but secures itself with its own stake and validator membership."
      },
      {
        "q": "Is the C-Chain an L1?",
        "a": "No. The C-Chain is the default EVM chain of the primary network, validated by the main Avalanche validator set with AVAX staking. An L1 is a separate chain with its own validators."
      },
      {
        "q": "How much AVAX does it take to validate an Avalanche L1?",
        "a": "After the Etna upgrade, L1s manage validator stake through a validator manager contract and can use their own token, so the 2,000 AVAX mainnet requirement applies to primary network validators rather than to every L1 validator."
      },
      {
        "q": "Do I need AVAX to use an Avalanche L1?",
        "a": "You need the L1's gas token for transaction fees, which may be AVAX or a custom token. Bridging to an L1 typically uses its own bridge, which may accept AVAX or stablecoins."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "Avalanche C-Chain vs X-Chain",
        "d": "The default EVM chain and the asset-transfer chain compared."
      },
      {
        "h": "/qa/crypto-chain-avalanche-validator-stake-2000-avax.html",
        "t": "Avalanche validator and delegator stake",
        "d": "How much AVAX primary network validation and delegation need."
      },
      {
        "h": "/qa/crypto-l2-optimism-superchain-op-stack.html",
        "t": "The Superchain and OP Stack",
        "d": "Another shared-club model for custom chains, compared to Avalanche L1s."
      }
    ]
  },
  {
    "slug": "crypto-l2-escape-hatch-forced-withdrawal",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "L2 · Safety",
    "question": "What is a rollup escape hatch, and can I withdraw without the sequencer?",
    "shortQ": "An escape hatch is the path that lets a user leave a rollup without the sequencer's cooperation: you initiate a withdrawal on the L2 while it is alive, then prove it on Ethereum from the posted state after the challenge window or proof, and forced-inclusion paths cover the case where the sequencer refuses your L2 transaction",
    "title": "Rollup Escape Hatches: Withdrawing Without the Sequencer | AutoCat",
    "desc": "A rollup escape hatch lets you exit without the sequencer: initiate on L2, then prove the withdrawal on Ethereum. Forced inclusion covers when the sequencer refuses your transaction.",
    "keywords": "rollup escape hatch, withdraw without sequencer, l2 forced withdrawal, prove withdrawal l1, optimistic rollup escape, l2 withdrawal no sequencer, rollup censure resistance",
    "lede": "The sequencer is the rollup's weakest link: usually one node ordered to include everyone's transactions. An escape hatch is the set of L1 contracts and delays that let a user act when the sequencer will not. It is what separates a rollup from a custodial sidechain, and knowing its limits tells you how much you can trust an L2.",
    "short": [
      {
        "b": "Withdrawals need L1, not the sequencer.",
        "t": "If your withdrawal transaction is already in an L2 block, you can prove and claim it on Ethereum even if the sequencer is offline."
      },
      {
        "b": "Forced inclusion covers a censored L2 transaction.",
        "t": "You can submit a transaction through the L1 contract; after the forced-transaction delay the rollup must include it."
      },
      {
        "b": "The hatch has limits.",
        "t": "You need an L2 transaction to exist first, and the proof or challenge window still has to pass on L1."
      }
    ],
    "blocks": [
      {
        "h": "What an escape hatch can and cannot do",
        "p": [
          "A rollup's state is anchored on Ethereum: each batch posts a state root and the data needed to prove what happened. A withdrawal is a message from the L2 state to L1; the bridge contract on L1 accepts it if the state root is already posted and the challenge window has passed (optimistic) or the proof is verified (ZK). The sequencer is not involved at that point, so an offline or hostile sequencer cannot block an already-initiated withdrawal.",
          "What the hatch cannot do is conjure an L2 transaction out of nothing. If the sequencer refuses to include your transaction, you need the forced-inclusion path: you submit the transaction to an L1 contract and, after a delay, the protocol requires it to be included. Before your funds are in the right state — for example if they sit in a contract that must be called first — even the escape hatch needs at least one L2 transaction to be included."
        ],
        "table": {
          "head": [
            "Situation",
            "Escape path",
            "Delay"
          ],
          "rows": [
            [
              "Withdrawal already initiated on L2",
              "Prove and claim on L1",
              "Challenge window (7 days) or proof time"
            ],
            [
              "Sequencer refuses an L2 transaction",
              "Forced inclusion through L1 contract",
              "~12 h OP Stack, ~24 h Arbitrum"
            ],
            [
              "Sequencer is offline, funds need a contract call",
              "Wait for sequencer or force inclusion",
              "Depends on the forced path"
            ],
            [
              "L1 deposit while L2 is down",
              "Deposit contract on L1; included when blocks resume",
              "Resumes with L2 blocks"
            ],
            [
              "Chain halted and L1 contract can force exit",
              "Force exit function if the rollup supports it",
              "Per-chain"
            ]
          ]
        }
      },
      {
        "h": "The steps of a sequencer-free exit",
        "p": [
          "The first step is to ensure your funds are in a withdrawable state on the L2 while the sequencer still includes transactions. That usually means calling the L2 bridge contract's withdraw function (which burns or locks the asset and emits a message). If the sequencer is already down and your funds are not withdrawable, you are stuck until it returns or until the forced-inclusion path processes a transaction.",
          "Once the withdrawal is included in an L2 block whose state is posted on L1, wait for the challenge window on an optimistic rollup or the proof on a ZK rollup, then submit the claim transaction on L1. That claim costs L1 gas and is permissionless: anyone with the withdrawal proof can submit it, so even if your wallet is offline a helper can claim it for you if you shared the proof."
        ],
        "code": {
          "lines": [
            "# optimistic rollup (e.g. OP Stack):",
            "#  L2: initiate withdrawal (burn/lock on L2 bridge)",
            "#  L1: proveWithdrawalTransaction(outputRoot, ...)",
            "#  wait challenge period (7 days)",
            "#  L1: finalizeWithdrawalTransaction(...)",
            "",
            "# Arbitrum:",
            "#  L2: ArbSys withdrawEth / token bridge withdraw",
            "#  after ~7 days: Outbox.executeTransaction(...)",
            "",
            "# forced inclusion (OP Stack):",
            "#  L1: OptimismPortal.depositTransaction(...) -> L2 inclusion after delay",
            "# Arbitrum: delayed inbox via Inbox contract on L1"
          ]
        }
      },
      {
        "h": "Weak points to know",
        "p": [
          "First, the sequencer controls ordering, so it can delay your transaction by refusing to include it until the forced-inclusion delay passes; the hatch bounds the delay but does not make it zero. Second, some rollups can pause the bridge with a security council for a bounded time — L2BEAT counts such pauses against the exit window — so a '7-day' hatch may be longer in practice if a pause is active.",
          "Third, the escape hatch proves the L2 state, not the L2's contracts. If the sequencer or a bug corrupted a contract's state before posting, the hatch lets you claim what the posted state says you own, which may not match what you expected. That is why Stage 1 and Stage 2 security councils and the 7-day window exist: to give users time to exit before bad upgrades or bugs take effect."
        ],
        "ul": [
          "<b>Keep funds withdrawable.</b> A withdrawal needs an L2 transaction first.",
          "<b>Know the forced-inclusion contract.</b> It is the path for a censored transaction.",
          "<b>Pauses extend the wait.</b> A security council can delay withdrawals during an emergency.",
          "<b>The hatch reads posted state.</b> It cannot fix a wrong state root, only exit from it."
        ],
        "warn": "A bridge that claims to let you withdraw without any delay while the official bridge takes 7 days is a third-party bridge with its own risk. Check its contracts and liquidity before trusting an instant exit."
      }
    ],
    "faq": [
      {
        "q": "Can I withdraw from an L2 if the sequencer is offline?",
        "a": "If your withdrawal was already initiated and included in an L2 block, yes: you can prove and claim it on L1 without the sequencer. If your funds still need an L2 transaction, you may have to wait or use the forced-inclusion path."
      },
      {
        "q": "What is forced inclusion on a rollup?",
        "a": "An L1 contract path that lets a user submit a transaction directly and requires the rollup to include it after a delay, bypassing a sequencer that refuses to include it."
      },
      {
        "q": "Why is the exit window 7 days?",
        "a": "An optimistic rollup gives watchers time to challenge an invalid state root. The 7-day window is the minimum for Stage 1 in L2BEAT's framework and is also the time before a withdrawal can be finalized."
      },
      {
        "q": "Does an escape hatch protect against a bug in the rollup?",
        "a": "It lets users exit from the posted state, which limits the damage of a governance attack. It does not fix incorrect state already anchored on L1, and a pause by a security council can delay the exit."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-arbitrum-withdrawal-7-days-challenge-period.html",
        "t": "Arbitrum withdrawal 7-day challenge period",
        "d": "The optimistic exit window and its claim step."
      },
      {
        "h": "/qa/crypto-base-bridge-withdrawal-prove-7-days.html",
        "t": "Base bridge withdrawal prove 7 days",
        "d": "The prove and finalize steps on an OP Stack chain."
      },
      {
        "h": "/qa/crypto-l2-sequencer-downtime-forced-inclusion.html",
        "t": "L2 sequencer downtime and forced inclusion",
        "d": "What happens to new transactions when the sequencer is down."
      }
    ]
  },
  {
    "slug": "crypto-bridge-stuck-transfer-how-to-trace",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Troubleshooting",
    "question": "My cross-chain bridge transfer has not arrived — how do I trace it?",
    "shortQ": "Find the source transaction hash, open the bridge's own explorer or status page for that hash, and check which stage it is in — source confirmed, message attested or signed, destination claim pending, or destination delivered; if the funds are waiting to be claimed on the destination chain, you must claim them yourself before the deadline",
    "title": "How to Trace a Stuck Cross-Chain Bridge Transfer | AutoCat",
    "desc": "Trace a bridge transfer with the source transaction hash on the bridge's explorer. Check whether it is awaiting attestation, a destination claim, or a manual retry before assuming the funds are lost.",
    "keywords": "bridge transfer stuck, cross chain transfer not arrived, trace bridge transaction, wormhole scan, layerzero scan, cctp attestation pending, bridge claim pending",
    "lede": "A bridge transfer is several steps across two chains. Most delays happen in a step that is waiting: the source transaction is not final yet, the message is waiting for signatures or an attestation, or the funds are sitting on the destination chain waiting for you to claim them. The source transaction hash is the key to seeing which step it is stuck in.",
    "short": [
      {
        "b": "Start with the source transaction hash.",
        "t": "Every bridge explorer takes the source hash and shows the transfer's status across both chains."
      },
      {
        "b": "Check the stage.",
        "t": "Source confirmed, message signed or attested, waiting for a destination claim, or delivered to the destination wallet."
      },
      {
        "b": "Many 'lost' transfers are unclaimed.",
        "t": "On several bridges and on CCTP you have to submit a claim or mint transaction on the destination chain yourself."
      }
    ],
    "blocks": [
      {
        "h": "Where a bridge transfer can be waiting",
        "p": [
          "A lock-and-mint bridge takes your tokens on the source chain, waits for source confirmations or finality, then emits a message that validators, a relayer or an oracle attest. Only then does a contract on the destination mint or release funds. Each hop adds a delay: source confirmation, attestation, relayer execution, and, for some bridges, a manual claim by the recipient.",
          "The most common 'lost' cases are simple. The transfer was sent on a testnet or a different bridge than you think. The destination wallet is not looking at the right network. Or the funds arrived as a claimable transfer that nobody has claimed yet. A genuine failure — a relayer out of gas, an expired message, a bridge paused — shows as an error on the bridge's status page."
        ],
        "table": {
          "head": [
            "Stage",
            "What it means",
            "Typical wait"
          ],
          "rows": [
            [
              "Source confirmed",
              "Transaction included on the source chain",
              "Seconds to minutes"
            ],
            [
              "Message attested or signed",
              "Validators or oracle sign the transfer",
              "Minutes to hours (finality dependent)"
            ],
            [
              "Destination claim pending",
              "Funds ready; recipient must claim or mint",
              "Your action needed"
            ],
            [
              "Destination delivered",
              "Tokens in the destination wallet",
              "Done"
            ],
            [
              "Failed / refunded",
              "Relayer failed or transfer refunded",
              "Follow bridge support"
            ]
          ]
        }
      },
      {
        "h": "Step-by-step trace with the source hash",
        "p": [
          "Several bridges share public scanners: LayerZero Scan for Stargate and LayerZero OFT transfers, Wormhole Scan for Wormhole and Portal transfers, the Circle CCTP attestation API for USDC burns, Axelarscan, debridge and Across explorers, and the chain's own explorer for the canonical bridge. Paste the source transaction hash and the scanner shows each hop and any error.",
          "For a canonical L2 bridge, the source transaction is on one chain and the claim is a separate transaction on the other. If the scanner shows no record, confirm the transaction succeeded on the source chain and was sent to the right bridge contract. A transaction that reverted on the source chain never started the bridge."
        ],
        "code": {
          "lines": [
            "# general steps:",
            "#  1. copy the source tx hash from the source chain explorer",
            "#  2. open the bridge's status / scanner page",
            "#     LayerZero:  layerzeroscan.com",
            "#     Wormhole:   wormholescan.io",
            "#     CCTP:       iris-api.circle.com (attestation by message hash)",
            "#     Across:     across.to (transaction lookup)",
            "#     canonical L2 bridge: the L2's official bridge page",
            "#  3. read the stage and any error message",
            "#",
            "# CCTP attestation check (after burn on source):",
            "#   GET https://iris-api.circle.com/v1/messages/<messageHash>",
            "#   status: pending_confirmations -> complete (with attestation)",
            "#   then submit receiveMessage on the destination domain"
          ]
        }
      },
      {
        "h": "What to do at each stage",
        "p": [
          "If the transfer is waiting for source finality or attestation, wait: most delays clear within minutes to a few hours. If the status is claim pending on the destination, connect the destination wallet to the bridge's claim page and submit the claim; that transaction needs destination gas. If the status shows failed or expired, use the bridge's official support channel with the hash and never a support account that messages you first.",
          "If the bridge is paused or the relayer is down, there is no shortcut: waiting is the only honest option. Do not send a second transfer to 'fix' it unless the bridge explicitly says the first was refunded. And if the scanner shows delivered, switch the destination wallet to the right network and import the token contract if the balance is not visible."
        ],
        "ul": [
          "<b>Keep the source hash.</b> It is the only identifier every bridge scanner needs.",
          "<b>Check the destination network and token contract.</b> A delivered token can be hidden.",
          "<b>Claim if the status says so.</b> Claiming needs destination gas.",
          "<b>Use only official support.</b> A DM offering to recover a bridge transfer is a scam."
        ],
        "warn": "No bridge recovery service can 'unstick' a transfer by asking for your seed phrase or a fee. The bridge's own status page and official support are the only legitimate channels."
      }
    ],
    "faq": [
      {
        "q": "How do I check a cross-chain bridge transaction?",
        "a": "Take the source transaction hash and enter it on the bridge's explorer or scanner, such as LayerZero Scan, Wormhole Scan or the bridge's own status page. It shows each stage from source confirmation to destination delivery."
      },
      {
        "q": "What does 'claim pending' mean on a bridge?",
        "a": "The bridge has completed its part and the funds are ready on the destination chain, but the final claim or mint transaction has not been submitted. Connect the destination wallet and claim; it needs destination gas."
      },
      {
        "q": "How long can a bridge transfer take?",
        "a": "Usually minutes to a couple of hours. Long waits come from source chain finality, attestation delays or relayer congestion; an optimistic rollup canonical exit takes seven days by design."
      },
      {
        "q": "What if my bridge transfer shows delivered but I see no tokens?",
        "a": "Check that the wallet is on the destination network and that the token contract is imported. Some bridges deliver a wrapped token with a different contract address, so the balance will not appear under the usual token symbol."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Across bridge relayer fill delay",
        "d": "Why a relayer can fill a transfer later than quoted."
      },
      {
        "h": "/qa/crypto-wormhole-vaa-redeem-not-found.html",
        "t": "Wormhole VAA redeem not found",
        "d": "Why a Wormhole transfer is waiting on a redeem."
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Circle CCTP attestation pending",
        "d": "What 'pending_confirmations' means for a USDC burn."
      }
    ]
  },
  {
    "slug": "crypto-bridge-approve-and-bridge-two-transactions",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Approvals",
    "question": "Why does bridging a token require two transactions — an approve and then the bridge?",
    "shortQ": "A bridge contract cannot pull an ERC-20 from your wallet without your permission, so you first send an approve transaction that sets an allowance for the bridge contract, then a second transaction that calls the bridge and transfers the tokens; some bridges combine the two using EIP-2612 permit or a router contract",
    "title": "Why Bridging Takes an Approve and a Bridge Transaction | AutoCat",
    "desc": "Bridging an ERC-20 takes an approve transaction to grant the bridge an allowance, then a bridge transaction that moves the tokens. Native assets like ETH need only one transaction.",
    "keywords": "bridge approve transaction, why approve before bridge, erc20 bridge allowance, bridge two transactions, approve bridge contract, permit bridge one transaction, eth bridge no approve",
    "lede": "On Ethereum, a contract cannot take an ERC-20 token out of your wallet unless you have given it an allowance. Every bridge that moves ERC-20 tokens therefore needs an approve transaction first. ETH and other native assets are sent directly with the call, so bridging ETH takes only one transaction.",
    "short": [
      {
        "b": "Approval is the ERC-20 rule.",
        "t": "transferFrom only works if the owner has called approve(spender, amount) or setApprovalForAll for that spender."
      },
      {
        "b": "The bridge then pulls the tokens.",
        "t": "The second transaction calls the bridge, which calls transferFrom on the token for your allowance."
      },
      {
        "b": "Native assets need no approve.",
        "t": "ETH is sent as value in the bridge call itself, so there is one transaction."
      }
    ],
    "blocks": [
      {
        "h": "The allowance model",
        "p": [
          "ERC-20 tokens keep an <code>allowance[owner][spender]</code> map. A spender can move up to that amount using <code>transferFrom</code>. A bridge contract is a spender: to move your USDC it needs an allowance from you. The approve transaction sets it; the bridge transaction consumes it. If the allowance is too small the bridge call reverts; if it is unlimited, the bridge can pull any amount until you revoke it.",
          "For a bridge that burns on the source chain, the contract calls burn or burnFrom which also requires the allowance. For a bridge that locks in a vault, the vault calls transferFrom. Either way the flow is approve-then-bridge. Some dapps bundle the two calls with a multicall contract, or ask you to sign an EIP-2612 permit message so the approve transaction is not needed."
        ],
        "table": {
          "head": [
            "Asset type",
            "Transactions needed",
            "Why"
          ],
          "rows": [
            [
              "ETH or native token",
              "1: bridge call with value",
              "No allowance for native currency"
            ],
            [
              "ERC-20 token",
              "2: approve + bridge",
              "transferFrom needs an allowance"
            ],
            [
              "ERC-20 with permit support",
              "1: permit signature + bridge or 2 calls",
              "Permit sets the allowance by signature"
            ],
            [
              "ERC-721/1155 NFT",
              "2: setApprovalForAll/approve + bridge",
              "Bridge needs operator permission"
            ],
            [
              "Second bridge of the same token",
              "1 if allowance remains",
              "Existing allowance can be reused"
            ]
          ]
        }
      },
      {
        "h": "How to set a safe allowance",
        "p": [
          "Set the allowance to the exact amount you are bridging rather than an unlimited amount. An exact approval costs the same gas and limits what a compromised bridge contract could take. After the bridge transaction confirms, the allowance is usually back to zero; an unlimited approval stays open until you revoke it.",
          "Check the spender address in the approve transaction is the bridge contract you intend. A phishing site can request an approval for a drainer contract that then moves your tokens. Wallets show the spender and sometimes a warning; read it. If you already gave an unlimited approval to a contract you no longer use, revoke it with a token approval tool."
        ],
        "code": {
          "lines": [
            "// exact approval before bridging USDC:",
            "token.approve(bridgeContract, amount);      // tx 1",
            "bridge.bridge(token, amount, dstChainId, to); // tx 2",
            "",
            "// the bridge's transferFrom inside the bridge call:",
            "//   IERC20(token).transferFrom(msg.sender, vault, amount)",
            "",
            "// EIP-2612 permit (one signature instead of approve tx):",
            "token.permit(owner, bridgeContract, amount, deadline, v, r, s);",
            "bridge.bridgeWithPermit(...);",
            "",
            "// revoke later:",
            "token.approve(bridgeContract, 0)"
          ]
        }
      },
      {
        "h": "Reducing the hassle and the risk",
        "p": [
          "Use the bridge's official app so you know its contract addresses. If the bridge asks for an unlimited approval, it is often because it reuses the allowance for future transfers; you can still set an exact amount manually if the UI allows. A permit signature is not an on-chain approval yet, but signing a permit for a malicious spender can give them the same access once they submit it.",
          "After bridging, check your token approval list for the spender and revoke anything you do not recognise. A bridge approval that remains unlimited after a transfer is a standing permission on your wallet."
        ],
        "ul": [
          "<b>Approve the exact amount.</b> It costs the same and limits exposure.",
          "<b>Read the spender address.</b> It should be the bridge contract, not an unknown address.",
          "<b>Native assets need one transaction.</b> No approve for ETH.",
          "<b>Revoke leftovers.</b> Unlimited approvals outlive the bridge transfer."
        ],
        "warn": "A phishing site that looks like a bridge will ask for an approval to a drainer contract. Verify the bridge URL from official docs or a bookmark before approving anything."
      }
    ],
    "faq": [
      {
        "q": "Why do I need two transactions to bridge a token?",
        "a": "ERC-20 tokens require the owner to approve a spender before the bridge can call transferFrom or burnFrom. The approve transaction sets the allowance; the bridge transaction moves the tokens."
      },
      {
        "q": "Why doesn't bridging ETH need an approval?",
        "a": "ETH is the native currency and is sent as the value of the bridge call itself. There is no ERC-20 allowance for the native currency."
      },
      {
        "q": "Is an unlimited bridge approval dangerous?",
        "a": "It lets the bridge contract move any amount of that token from your wallet until you revoke it. If the bridge is compromised or you used a phishing site, an unlimited approval enables a full drain of that token."
      },
      {
        "q": "What is a permit and why does it skip one transaction?",
        "a": "EIP-2612 lets you sign an off-chain message that authorises an allowance; the bridge submits the signature to the token contract, which sets the allowance and pulls the tokens in one transaction."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-approval.html",
        "t": "Token approval, defined",
        "d": "How ERC-20 allowances work and what they permit."
      },
      {
        "h": "/qa/crypto-approve-unlimited-token-allowance-revoke.html",
        "t": "Revoking an unlimited token allowance",
        "d": "How to check and remove leftover approvals."
      },
      {
        "h": "/qa/crypto-eip-2612-permit-deadline-expired.html",
        "t": "EIP-2612 permit deadline expired",
        "d": "Why a permit signature can fail when the deadline passes."
      }
    ]
  },
  {
    "slug": "crypto-bridge-wrapped-vs-native-asset",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Wrapped Tokens",
    "question": "What is the difference between a bridged wrapped token and a native token on the destination chain?",
    "shortQ": "A native token is issued on that chain by the project itself, like USDC from Circle or ETH on Ethereum, while a bridged wrapped token is a claim on a bridge that holds the original elsewhere, such as Wormhole-wrapped ETH or USDC.e; wrapped tokens can trade at a slight discount and depend on the bridge's solvency",
    "title": "Bridged Wrapped Tokens vs Native Tokens | AutoCat",
    "desc": "A native token is issued on that chain by the project; a bridged wrapped token is a claim on a bridge holding the original elsewhere. Wrapped versions can trade at a discount and depend on the bridge.",
    "keywords": "wrapped vs native token bridge, usdc.e vs usdc, bridged token vs native, wormhole wrapped eth, bridge wrapped asset risk, canonical bridged token, bridged usdc discount",
    "lede": "On a destination chain the same symbol can refer to two different contracts. One is the native token issued there by the project; the other is a wrapped token minted by a bridge when it locked the original on another chain. They trade near the same price but carry different risks and different exit routes.",
    "short": [
      {
        "b": "Native is issued on that chain.",
        "t": "Circle issues native USDC on Ethereum, Base, Arbitrum and other chains; it is the same asset with a canonical contract on each."
      },
      {
        "b": "Wrapped is a bridge claim.",
        "t": "A wrapped token is redeemable only through the bridge that minted it, which holds the original in a vault or a custodian."
      },
      {
        "b": "The contract address is the identity.",
        "t": "USDC and USDC.e have different addresses; the symbol is not enough to tell them apart."
      }
    ],
    "blocks": [
      {
        "h": "Two ways a token exists on a chain",
        "p": [
          "A native token is issued by the asset's own issuer on that chain: Circle mints native USDC on many chains, and each version is backed by Circle's reserves and redeemable at par. A wrapped token is issued by a bridge: Wormhole mints wormhole-wrapped ETH on Solana when ETH is locked on Ethereum; the older Arbitrum USDC.e is the bridged representation of Ethereum USDC, minted by the canonical Arbitrum bridge. The wrapped token is a claim on the bridge, not on the issuer.",
          "Some projects prefer a canonical wrapped token because the bridge is the rollup's own contract; others push native issuance for a single global liquidity pool. For users, the difference shows at redemption: native USDC can be redeemed with Circle or deposited to Circle's accounts; USDC.e must be bridged back to Ethereum first (though it is widely accepted in DeFi)."
        ],
        "table": {
          "head": [
            "Token",
            "Issued by",
            "Redeemable via",
            "Common contract"
          ],
          "rows": [
            [
              "Native USDC",
              "Circle",
              "Circle accounts, any chain",
              "0xA0b8... on Ethereum, native addresses elsewhere"
            ],
            [
              "USDC.e (bridged)",
              "Canonical bridge",
              "Bridge back to Ethereum",
              "Different address on each chain"
            ],
            [
              "Wormhole-wrapped ETH",
              "Wormhole token bridge",
              "Wormhole redeem to Ethereum",
              "Wrapped SOL/ETH token contract on destination"
            ],
            [
              "WETH",
              "WETH contract",
              "Unwrap to ETH",
              "One canonical contract per chain"
            ],
            [
              "Canonical bridged token",
              "The rollup's bridge",
              "Official bridge to Ethereum",
              "Different from a third-party wrapped token"
            ]
          ]
        }
      },
      {
        "h": "Spotting the difference by contract address",
        "p": [
          "Wallets and explorers should show the contract address, not just the ticker. If an airdrop sends you 'USDC' with a random contract address, it is a fake token. A legitimate bridged token has an address published by the bridge's documentation and listed on the chain's official bridge page.",
          "Many aggregators treat USDC and USDC.e as separate tokens with separate pools. A DEX may route through USDC.e even if you wanted native USDC. Check the token contract in the route preview or swap through a specific pool when it matters. Exchanges often accept one and not the other, so check the deposit page before sending."
        ],
        "code": {
          "lines": [
            "# check a token before trusting it:",
            "#  1. token symbol and name on the explorer",
            "#  2. contract address vs the official docs / issuer page",
            "#  3. total supply and holders page (is it newly created?)",
            "#",
            "# example: USDC on Arbitrum",
            "#   native USDC: issued by Circle, minted via CCTP",
            "#   USDC.e: bridged through the Arbitrum bridge",
            "#   two different contract addresses, similar symbol",
            "",
            "# viem: read the contract of the token in a wallet",
            "const token = getContract({ address: tokenAddr, abi: erc20Abi });",
            "await token.read.symbol();   // 'USDC' for both - check address"
          ]
        }
      },
      {
        "h": "Why it matters: liquidity, redemption and risk",
        "p": [
          "A wrapped token trades at a small discount when the bridge is under stress or redemption is slow; a native token tracks its issuer's peg. A bridge exploit can make its wrapped token worthless, while a native token is unaffected by a bridge failure. The 2022 Wormhole bridge exploit is the classic example: the wrapped assets depended on the bridge's collateral.",
          "Wrapped tokens are not bad; they are often the only way to use an asset on a chain. The point is to know what backs your balance and how you would exit. If you accept a wrapped token, know the bridge you would redeem it through and whether that route is open."
        ],
        "ul": [
          "<b>Compare the contract address.</b> The symbol alone does not identify the token.",
          "<b>Check the issuer and the bridge.</b> Who can mint and who holds the backing?",
          "<b>Know the redemption route.</b> Native goes to the issuer; wrapped goes through the bridge.",
          "<b>Watch for discounts.</b> A wrapped token trading below par signals bridge stress."
        ],
        "warn": "A token that appears in your wallet without a transaction is an airdrop; most such tokens are spam or drainer bait. Never visit a site linked from an unsolicited token's name."
      }
    ],
    "faq": [
      {
        "q": "What is a bridged wrapped token?",
        "a": "A token minted on a destination chain by a bridge that locks or burns the original on the source chain. It is a claim on the bridge, redeemable by bridging back, not a token issued by the original project."
      },
      {
        "q": "Is USDC.e the same as USDC?",
        "a": "Both track the US dollar, but USDC.e is a bridged representation held by the canonical bridge and native USDC is issued by Circle. They have different contract addresses and different redemption routes."
      },
      {
        "q": "Why does a wrapped token trade at a discount?",
        "a": "When the bridge is congested, paused or considered risky, holders may accept less to sell it rather than wait to redeem. A discount is a signal of bridge or liquidity stress."
      },
      {
        "q": "Can a wrapped token become worthless?",
        "a": "If the bridge loses or locks the underlying assets, or is exploited, its wrapped token may not be redeemable. That is the counterparty risk of holding a bridged asset."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "USDC.e vs native USDC",
        "d": "How bridged USDC differs from Circle-issued USDC on a chain."
      },
      {
        "h": "/qa/crypto-wormhole-vaa-redeem-not-found.html",
        "t": "Wormhole VAA redeem not found",
        "d": "Why a wrapped token can wait on a bridge redeem."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "How bridges lock, burn and mint wrapped assets."
      }
    ]
  },
  {
    "slug": "crypto-bridge-lock-and-mint-vs-burn-and-mint",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Mechanics",
    "question": "What is the difference between a lock-and-mint bridge and a burn-and-mint bridge?",
    "shortQ": "A lock-and-mint bridge holds the original asset in a vault on the source chain and issues a wrapped token on the destination; a burn-and-mint bridge destroys the asset on the source chain and mints the native asset on the destination, which is how Circle's CCTP moves USDC between chains",
    "title": "Lock-and-Mint vs Burn-and-Mint Bridges | AutoCat",
    "desc": "Lock-and-mint bridges hold the original asset in a vault and mint a wrapped token elsewhere. Burn-and-mint bridges destroy the source asset and mint the native token on the destination.",
    "keywords": "lock and mint bridge, burn and mint bridge, bridge mechanism, wrapped token bridge, cctp burn mint usdc, lock mint vault, bridge native mint",
    "lede": "Bridges move value between chains in a few standard ways. The two most common are lock-and-mint, which keeps the original in a vault and issues a claim token elsewhere, and burn-and-mint, which destroys the asset at the source and issues the native asset at the destination. The mechanism decides what you are holding and who can take it away.",
    "short": [
      {
        "b": "Lock-and-mint creates a wrapped token.",
        "t": "The original is locked in a vault contract or custodian and a wrapped token is minted on the destination chain."
      },
      {
        "b": "Burn-and-mint keeps one native asset.",
        "t": "The asset is burned on the source and the issuer mints the same native token on the destination, as CCTP does for USDC."
      },
      {
        "b": "The mechanism decides the risk.",
        "t": "Lock-and-mint depends on the vault and its keys; burn-and-mint depends on the issuer and the attestation it uses."
      }
    ],
    "blocks": [
      {
        "h": "The two mechanisms",
        "p": [
          "In a lock-and-mint bridge, the user sends the token to a vault contract on the source chain. The bridge's validators, relayer or light client observe the deposit and mint an equivalent wrapped token on the destination. To go back, the wrapped token is burned on the destination and the vault releases the original on the source. The wrapped token is only as good as the bridge's security and the vault's contents.",
          "In a burn-and-mint bridge, the asset itself is destroyed on the source chain and the issuer mints the native asset on the destination. Circle's CCTP is the canonical example: burn USDC on Ethereum, get an attestation from Circle's Iris service that the burn happened, then mint native USDC on Base. Because the issuer controls both the burn and the mint, there is no wrapped token and no vault of locked USDC."
        ],
        "table": {
          "head": [
            "Aspect",
            "Lock-and-mint",
            "Burn-and-mint"
          ],
          "rows": [
            [
              "Source action",
              "Lock in a vault",
              "Burn the asset"
            ],
            [
              "Destination action",
              "Mint a wrapped token",
              "Mint the native asset"
            ],
            [
              "What you hold",
              "A bridge's wrapped token",
              "The issuer's native token"
            ],
            [
              "Backing",
              "Vault deposits held by the bridge",
              "Issuer's authority to burn and mint"
            ],
            [
              "Example",
              "Wormhole wrapped ETH",
              "Circle CCTP USDC"
            ],
            [
              "Main risk",
              "Bridge exploit or vault compromise",
              "Issuer or attestation failure"
            ]
          ]
        }
      },
      {
        "h": "Following the supply on both chains",
        "p": [
          "For a lock-and-mint bridge, the sum of wrapped supply on all destination chains should not exceed what the vault holds on the source. An exploit that mints wrapped tokens without a deposit breaks that invariant. Anyone can check the vault balance and the wrapped token's total supply on the explorers.",
          "For a burn-and-mint bridge, the total supply across chains stays constant: a burn on the source reduces supply there and the mint increases it on the destination. Circle's attestation service publishes the message hash and the attestation so anyone can verify the burn before the mint. If the mint is not executed, the supply is lower and the user's funds are pending in the message rather than lost."
        ],
        "code": {
          "lines": [
            "# lock-and-mint invariant:",
            "#   vault balance on source >= sum(wrapped supply on destinations)",
            "#   lock: vault += amount, wrapped mint(amount) on destination",
            "#   unlock: wrapped burn(amount) on destination, vault -= amount on source",
            "#",
            "# burn-and-mint invariant (CCTP):",
            "#   burn on source domain -> message + attestation",
            "#   mint on destination domain -> same amount",
            "#   total supply across chains unchanged",
            "#   attestation: GET https://iris-api.circle.com/v1/messages/<hash>",
            "#",
            "# check totalSupply() on the token contract on each chain"
          ]
        }
      },
      {
        "h": "Which is safer",
        "p": [
          "Neither mechanism is inherently safer; each concentrates risk in a different place. A lock-and-mint bridge holds a large vault that an attacker can target, and its validators can mint unbacked tokens if compromised. A burn-and-mint bridge relies on the issuer's attestation, which is a centralization point, but it avoids holding a vault of the asset and gives you the native token.",
          "For a user, the practical test is: what does the bridge hold, who can mint, and how would I redeem? A bridge that mints a wrapped token with no clear vault or redemption path is the worst case. A burn-and-mint route from a major issuer is usually the cleanest way to move a stablecoin."
        ],
        "ul": [
          "<b>Check the total supply against the vault.</b> For a wrapped token it should not exceed deposits.",
          "<b>Prefer the native asset where possible.</b> Burn-and-mint gives you the issuer's token.",
          "<b>Know who can mint.</b> Validators, multisig keys or an issuer's attestation.",
          "<b>Keep the source transaction.</b> Both mechanisms need the source proof to redeem."
        ],
        "warn": "A locked vault is only as safe as the bridge contract. A large TVL in a bridge vault makes it a target; do not leave funds on a bridge longer than the transfer takes."
      }
    ],
    "faq": [
      {
        "q": "What is a lock-and-mint bridge?",
        "a": "A bridge that locks the original token in a vault on the source chain and mints a wrapped representation on the destination. Redeeming burns the wrapped token to release the original."
      },
      {
        "q": "What is a burn-and-mint bridge?",
        "a": "A bridge that burns the token on the source chain and mints the native token on the destination, usually through the issuer. Circle CCTP does this for USDC."
      },
      {
        "q": "Which is safer for a stablecoin?",
        "a": "Burn-and-mint through the issuer avoids holding a vault of the asset and gives you the native token, which reduces bridge risk. It still relies on the issuer's attestation being honest."
      },
      {
        "q": "How do I check a bridge is solvent?",
        "a": "For a wrapped token, compare the vault balance on the source chain with the wrapped token's total supply on the destination. The supply should not exceed the locked amount."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "USDC.e vs native USDC",
        "d": "The difference between a bridged USDC and Circle's native token."
      },
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Circle CCTP attestation pending",
        "d": "How a burn waits for Circle's attestation before minting."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "The main bridge designs and their terms."
      }
    ]
  },
  {
    "slug": "crypto-bridge-destination-gas-fee-relayer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Fees",
    "question": "Why does the bridge quote an extra fee for gas on the destination chain?",
    "shortQ": "A bridge that delivers funds or executes a message on another chain has to pay that chain's gas: a relayer or executor charges a fee upfront to cover destination gas and its service, and the quote includes a gas limit for the destination call",
    "title": "Bridge Fees: Destination Gas and Relayer Fees | AutoCat",
    "desc": "A bridge quote includes a destination gas fee because a relayer or executor pays to deliver funds or run a call on the other chain. The fee covers that gas plus the relayer's margin.",
    "keywords": "bridge destination gas fee, bridge relayer fee, cross chain gas, bridge quote fee, layerzero executor fee, stargate dst gas, bridge native fee",
    "lede": "When a bridge moves funds from chain A to chain B, someone has to send a transaction on chain B: to mint the wrapped token, release the funds or execute a contract call. That transaction costs chain B's gas. Bridges either ask you to pay it upfront in the source transaction or take it out of the amount, and the quote shows it as a destination gas or relayer fee.",
    "short": [
      {
        "b": "Someone must pay destination gas.",
        "t": "A relayer or executor submits the mint or call on chain B, and chain B charges its own gas token."
      },
      {
        "b": "The bridge charges it upfront.",
        "t": "The quote includes an estimated destination gas cost plus the relayer's fee, paid in the source token or deducted from the amount."
      },
      {
        "b": "The gas limit is part of the quote.",
        "t": "For a message or contract call, the quote sets a destination gas limit; a complex call needs a higher limit and a larger fee."
      }
    ],
    "blocks": [
      {
        "h": "Who pays destination gas",
        "p": [
          "For a simple token transfer, the destination transaction is a mint or release call costing tens of thousands of gas, often paid in the destination chain's native token by the bridge's relayer. The user pays the relayer back in the source transaction as part of the bridge fee. Some bridges instead leave the last step for the user to claim, in which case the user pays destination gas directly.",
          "For a message that calls a contract on the destination chain, the gas limit is configurable. LayerZero calls it the executor gas option, Stargate quotes a destination gas fee, and various bridges show a 'relayer fee'. If the destination call needs more gas than the limit, the message can fail or sit until someone retries it with more gas."
        ],
        "table": {
          "head": [
            "Bridge model",
            "Who pays destination gas",
            "When you pay"
          ],
          "rows": [
            [
              "Relayer-executed mint/release",
              "Relayer, reimbursed by you",
              "Upfront in the source transaction"
            ],
            [
              "User-claim model (CCTP, some canonical bridges)",
              "You on the destination chain",
              "At claim time, with destination gas"
            ],
            [
              "Message with contract call",
              "Executor or relayer within the gas limit",
              "Upfront, scaled with gas limit"
            ],
            [
              "Fast bridge with liquidity",
              "Bridge's own liquidity, fee in the quote",
              "Upfront as a bridge fee or spread"
            ]
          ]
        }
      },
      {
        "h": "Reading a bridge quote",
        "p": [
          "A quote typically lists the amount you send, the bridge fee, the estimated destination gas fee, the minimum amount received and the destination gas limit. Check the difference between what you send and what you receive; that is the total cost. For a message, check the gas limit field and whether it is enough for the destination call.",
          "If the destination chain is congested or its gas token is expensive, the destination fee can be a meaningful part of a small transfer. For tiny amounts, a bridge that uses the user-claim model can be cheaper because you pay destination gas directly only at claim time."
        ],
        "code": {
          "lines": [
            "# typical bridge quote fields:",
            "#   amountIn             what you send on source",
            "#   amountOut            what arrives on destination",
            "#   bridgeFee            protocol/relayer fee",
            "#   dstGasFee            estimated destination gas cost",
            "#   minAmountOut         slippage floor",
            "#   dstGasLimit          gas limit for the destination call",
            "",
            "# LayerZero v2 send options encode a gas limit for the executor:",
            "#   options = Options.newOptions().addExecutorLzReceiveOption(80000, 0)",
            "",
            "# total cost = bridgeFee + dstGasFee (in source or destination token)",
            "# a destination call that runs out of gas must be retried or refunded"
          ]
        }
      },
      {
        "h": "How to keep the fee reasonable",
        "p": [
          "For a simple transfer, use a bridge whose quote shows a clear destination fee and compare total cost against a few alternatives. For a message or contract call, set the destination gas limit from a simulation of the destination call, not a guess: too low fails, too high overpays. Many bridge SDKs offer a quote and a simulation step.",
          "During congestion on the destination chain, a large enough destination gas fee may be temporarily expensive. Waiting for gas to fall or using a route that delivers on a cheaper chain is often better than overriding the fee. Do not manually set the destination gas limit to zero unless you are willing to claim or retry yourself."
        ],
        "ul": [
          "<b>Look at the total, not just the bridge fee.</b> Destination gas is part of the cost.",
          "<b>Simulate contract calls before quoting.</b> Set the destination gas limit from the simulation.",
          "<b>Keep records of the source hash.</b> A failed destination call is retried by hash.",
          "<b>Do not zero out the gas limit.</b> It leaves the transfer unexecuted."
        ],
        "warn": "A bridge that quotes a zero destination fee for a message delivery probably expects you or a relayer to pay later. If nobody does, the message sits until it times out or is retried."
      }
    ],
    "faq": [
      {
        "q": "Why is there a destination gas fee on a bridge?",
        "a": "Someone has to pay the destination chain's gas to mint or release the funds or execute the message. The bridge collects that cost upfront from the sender, usually as part of the bridge fee, so a relayer can deliver the transfer."
      },
      {
        "q": "Do I pay destination gas twice?",
        "a": "If the bridge quotes a destination gas fee and executes the delivery for you, no: the fee you paid in the source transaction covers it. If the bridge uses a user-claim model, you pay destination gas at claim time instead."
      },
      {
        "q": "What happens if the destination gas limit is too low?",
        "a": "The destination call fails or runs out of gas. On message bridges the message can be retried with more gas by paying an additional fee; a token transfer may stay pending until a relayer retries."
      },
      {
        "q": "Why is the destination gas fee higher when the destination chain is busy?",
        "a": "Because destination gas prices rise with congestion. The bridge estimates that cost in the quote, so a busy destination chain makes the same transfer more expensive."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stargate-bridge-dst-gas-low.html",
        "t": "Stargate bridge dst gas low",
        "d": "What happens when a Stargate transfer cannot complete on the destination."
      },
      {
        "h": "/qa/crypto-layerzero-lz-scan-inflight-stuck.html",
        "t": "LayerZero LZ Scan inflight stuck",
        "d": "Why a LayerZero message waits for the executor on the destination."
      },
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Across bridge relayer fill delay",
        "d": "How a relayer's liquidity affects transfer timing."
      }
    ]
  },
  {
    "slug": "crypto-bridge-slippage-tolerance-cross-chain-swap",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Swaps",
    "question": "How should I set slippage tolerance on a cross-chain bridge swap?",
    "shortQ": "A bridge swap executes at the destination in a DEX pool or liquidity pool, so the quote includes a slippage tolerance; set it tight for liquid pairs and wider for small or volatile liquidity, and check the minimum received amount rather than trusting the displayed rate",
    "title": "Slippage Tolerance on Cross-Chain Bridge Swaps | AutoCat",
    "desc": "A bridge swap runs on the destination chain's liquidity, so its slippage tolerance controls the minimum output you accept. Tight tolerance protects you from bad fills but can revert in thin pools.",
    "keywords": "bridge slippage tolerance, cross chain swap slippage, bridge minimum received, bridge price impact, slippage too low bridge, bridge quote rate, dex aggregator bridge",
    "lede": "Many bridges do more than move a token: they swap it at the destination. The quote you see is an estimate from a liquidity source on the other chain. Slippage tolerance is the minimum output you are willing to accept, and it protects you from a price that moved between the quote and execution. Setting it badly either causes reverts or allows a bad fill.",
    "short": [
      {
        "b": "Slippage is your minimum output.",
        "t": "A tolerance of 0.5 percent means you accept at least 99.5 percent of the quoted output; below that the swap reverts."
      },
      {
        "b": "Bridge swaps use destination liquidity.",
        "t": "The swap happens in a pool on the destination chain, so pool depth and timing matter."
      },
      {
        "b": "Tight for liquid, wider for thin.",
        "t": "Use 0.1 to 0.5 percent for major pairs and more for small pools, but never so wide that a sandwich is profitable."
      }
    ],
    "blocks": [
      {
        "h": "What slippage means on a bridge",
        "p": [
          "A cross-chain swap quote has two parts: the bridge fee and the swap rate. The swap happens on the destination chain, often in a DEX pool several seconds after your source transaction. During that time the price can move. Slippage tolerance sets the minimum acceptable output; if the executed output is below it, the swap fails and you may receive a refund or have to claim a pending message.",
          "Price impact is different from slippage. Price impact is the change your own order causes in the pool because it is large relative to liquidity. For a large swap in a small pool, the impact can be several percent and no tolerance setting will avoid it; the quote shows it and you choose whether to proceed."
        ],
        "table": {
          "head": [
            "Setting",
            "When to use",
            "Risk"
          ],
          "rows": [
            [
              "0.1 to 0.5 percent",
              "Major stablecoin pairs, deep pools",
              "Revert if price moves slightly"
            ],
            [
              "0.5 to 1 percent",
              "Common pairs with moderate liquidity",
              "Small loss on a bad fill"
            ],
            [
              "1 to 3 percent",
              "Thin pools, volatile tokens",
              "Wider exposure to MEV/sandwich"
            ],
            [
              "5 percent or more",
              "Last resort on an illiquid token",
              "High chance of a bad fill or drainer"
            ]
          ]
        }
      },
      {
        "h": "Picking a tolerance",
        "p": [
          "For a stablecoin swap on a major chain, 0.1 to 0.5 percent is enough. For a volatile token in a deep pool, 0.5 to 1 percent. For a small pool or a token that trades rarely, you may need more, but consider splitting the trade or checking the pool's liquidity before accepting a wide tolerance. The minimum received amount in the quote is the number to verify.",
          "On the destination side a bridge often waits for an attestation or relay, so the elapsed time can be seconds to minutes. If the destination is an AMM, the price at execution can differ more than on a single-chain swap. Some bridges use an intent-based model with a solver who fills the trade at a committed rate; there the slippage is priced into the quote rather than left to execution."
        ],
        "code": {
          "lines": [
            "# minimum received = quoted output * (1 - slippage tolerance)",
            "# example: 1,000 USDC quoted, 0.5% tolerance",
            "#   min received = 1000 * 0.995 = 995 USDC",
            "",
            "# price impact check (constant-product rough):",
            "#   impact ~ amountIn / (reserveIn + amountIn)",
            "# if impact alone is 3%, a 1% slippage tolerance will revert",
            "# because the pool's own price move already exceeds it",
            "",
            "# single-chain swap UI comparison:",
            "#   see /dev/slippage-calculator for impact and min-received math"
          ]
        }
      },
      {
        "h": "What to do when a swap reverts",
        "p": [
          "A revert for slippage means the destination swap did not meet the minimum. The bridge may refund the source asset, leave a claimable message, or keep the funds pending until you retry with a higher limit. Check the bridge status page with the source hash to see which happened. If it was refunded, the only loss may be gas; if it is pending, you can usually retry the destination step.",
          "Do not react to a revert by setting a huge slippage tolerance. That invites a sandwich or a bad fill. Instead, refresh the quote, check the pool depth and the price impact, and split the trade if needed. If the bridge is consistently reverting for a pair, use a different route."
        ],
        "ul": [
          "<b>Use the minimum received number.</b> It is what slippage tolerance actually enforces.",
          "<b>Check price impact separately.</b> No tolerance fixes a trade too large for the pool.",
          "<b>Refresh the quote before confirming.</b> Stale quotes cause reverts.",
          "<b>Do not widen tolerance past 3 percent casually.</b> It is a sandwich invitation."
        ],
        "warn": "A bridge or dapp that suggests a very high slippage tolerance, or a custom token with an absurd quote, can be a trap for a bad fill or a fee-on-transfer token. Verify the token contract and the pool."
      }
    ],
    "faq": [
      {
        "q": "What is slippage tolerance on a bridge swap?",
        "a": "The minimum output you accept relative to the quoted amount. If the destination swap would return less, the transaction reverts instead of executing at a bad price."
      },
      {
        "q": "Why did my bridge swap revert with slippage too low?",
        "a": "The destination price moved between the quote and execution by more than your tolerance, or your trade's price impact exceeded it. Refresh the quote, check pool depth, or raise the tolerance slightly."
      },
      {
        "q": "Is 5 percent slippage too high?",
        "a": "For a liquid pair, yes. It lets a sandwich bot or a moving market take up to 5 percent of your trade. Use it only for genuinely illiquid tokens where a small trade moves the price, and consider splitting or avoiding the trade."
      },
      {
        "q": "What is the difference between slippage and price impact?",
        "a": "Price impact is the price change caused by your own order size relative to the pool's liquidity. Slippage tolerance is the amount of adverse price movement you are willing to accept between quote and execution."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-uniswap-insufficient-liquidity-route.html",
        "t": "Uniswap insufficient liquidity route",
        "d": "Why a swap fails when the route's liquidity is too thin."
      },
      {
        "h": "/qa/crypto-1inch-fusion-order-expired.html",
        "t": "1inch Fusion order expired",
        "d": "What happens when an intent-based swap expires unfilled."
      },
      {
        "h": "/dev/slippage-calculator.html",
        "t": "Slippage calculator",
        "d": "Work out minimum received and price impact for a swap."
      }
    ]
  },
  {
    "slug": "crypto-bridge-wrong-chain-wrong-address-recovery",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Recovery",
    "question": "I bridged to the wrong chain or the wrong address — can I recover the funds?",
    "shortQ": "If the destination address is one you control on the chain that received the funds, the funds are there and you can bridge them back or use that chain; if the address is someone else's, only they can claim it, and if the transfer was sent to a contract that cannot call the claim function the funds can be locked",
    "title": "Bridged to the Wrong Chain or Address: Recovery | AutoCat",
    "desc": "Bridged funds sent to your own address on the wrong chain are still yours there. Sent to another person's address or a contract that cannot claim, recovery is usually impossible without cooperation.",
    "keywords": "bridged to wrong chain, bridge wrong address recovery, cross chain wrong wallet, bridge funds stuck contract, bridge wrong network, recover bridged tokens, bridge claim wrong address",
    "lede": "A bridge transfer has a destination chain and a recipient address. Getting either wrong is the most common bridge mistake. The good news is that the same EVM address usually exists on every chain; the bad news is that a wrong address on the right chain, or a contract that cannot claim, has no undo button built into the bridge.",
    "short": [
      {
        "b": "Your address on the wrong chain is still yours.",
        "t": "If the bridge delivered to an address you control, switch to that chain and you will see the funds; bridge them back."
      },
      {
        "b": "Someone else's address is theirs.",
        "t": "Funds delivered to another person's address can only be moved with their key or with their cooperation."
      },
      {
        "b": "A contract address needs a claim function.",
        "t": "On a claim-based bridge, a contract that cannot call the claim leaves the transfer pending or locked."
      }
    ],
    "blocks": [
      {
        "h": "Four kinds of wrong",
        "p": [
          "The first case is the wrong chain, right address: you chose a destination chain different from what you intended. If the address is one you control on that chain, the funds are in your wallet there. The same EVM address is valid on every EVM chain, so switching networks in the wallet shows the balance. Bridging back to the chain you wanted costs a second transfer and fee.",
          "The second case is the right chain, wrong address: a typo or an address from another person. The funds belong to that address's key holder. A bridge has no way to reverse a completed mint; your only hope is that the recipient is cooperative or the address is a contract that exposes a rescue function. The third case is a contract address that cannot call the claim function, where a user-claim bridge may leave the transfer claimable forever by anyone who can call it — usually nobody. The fourth is sending to a token contract on the destination that does not correspond to a claimable asset, which is similar to sending ETH to a contract with no receive function."
        ],
        "table": {
          "head": [
            "Mistake",
            "Where the funds are",
            "Recoverable"
          ],
          "rows": [
            [
              "Wrong chain, your address",
              "In your wallet on that chain",
              "Yes, bridge back or use that chain"
            ],
            [
              "Wrong address, right chain",
              "At the other address",
              "Only with the recipient's cooperation"
            ],
            [
              "Contract cannot claim",
              "Pending or locked on the bridge",
              "Only if the contract has a claim function or the bridge can resend"
            ],
            [
              "Wrong token contract",
              "Possibly a stale or fake token",
              "Unlikely; verify the contract before trusting"
            ]
          ]
        }
      },
      {
        "h": "What you can do in each case",
        "p": [
          "Wrong chain, your address: add the destination network to the wallet if needed, import the token contract, and bridge back to the intended chain. If you bridged a USDC wrapper to a chain that has native USDC, check which token you received before moving it. The costs are the return bridge fee and gas.",
          "Wrong address: check the destination transaction on the explorer. If the recipient is an EOA (no code), the funds are controlled by whoever has the key; contact them only if you know them, and be careful with anyone who claims they can recover it for a fee. If the recipient is a contract, read its verified source for a function that sweeps tokens or the native token to an owner. If the transfer is still pending on a claim-based bridge, the claim might be callable by the intended recipient only; some bridges let the sender cancel or redirect before the claim."
        ],
        "code": {
          "lines": [
            "# step 1: look up the destination transaction on the bridge explorer",
            "#   does it say delivered / claim pending / refunded?",
            "#",
            "# step 2: is the recipient an EOA or a contract?",
            "#   eth_getCode(destinationRecipient) -> '0x' means EOA",
            "#   if code exists, read the contract's verified source",
            "#",
            "# step 3: on a claim-based bridge, check if the claim is",
            "#   restricted to the recipient address in the message",
            "#   (some bridges allow a different claimer after a timeout)",
            "#",
            "# step 4: never share the seed phrase with any recovery service",
            "#   official bridge support only asks for the tx hash"
          ]
        }
      },
      {
        "h": "Preventing it",
        "p": [
          "Before confirming a bridge transfer, read the destination chain name and the recipient address on the wallet's review screen. Use address book entries or a wallet's saved contacts for repeated recipients; a hardware wallet screen shows the address and the chain. On a bridge that supports it, check the destination address preview against the source.",
          "For an exchange deposit via a bridge, the destination address might be the exchange's deposit address on that chain, often with a memo. A bridge does not attach an exchange memo unless the bridge app includes it. Bridging directly to an exchange contract without a memo can miscredit the deposit; use the exchange's own deposit instructions instead."
        ],
        "ul": [
          "<b>Read the destination chain and address on the review screen.</b> Two fields, not a ticker.",
          "<b>Use saved addresses for regular transfers.</b> Typing an address is where typos happen.",
          "<b>Check whether the recipient is a contract.</b> It may not be able to claim.",
          "<b>Do not pay a 'recovery' service.</b> Scammers target wrong-address transfers."
        ],
        "warn": "Funds sent to an address controlled by someone else are theirs. Nobody can reverse a completed bridge mint, and anyone who claims otherwise is trying to get your seed phrase or your fee."
      }
    ],
    "faq": [
      {
        "q": "I bridged to the wrong chain. Are my funds lost?",
        "a": "Usually not. If the destination address is yours on the chain that received the funds, switch to that chain, add the token contract and bridge the funds back. You only pay a second bridge fee and gas."
      },
      {
        "q": "Can a bridge reverse a transfer sent to the wrong address?",
        "a": "Once the mint or release has executed on the destination, the funds belong to the recipient's address. A bridge cannot reverse it. Before the mint executes, some bridges allow a cancel or refund to the sender."
      },
      {
        "q": "I sent to a contract address by mistake. Can I recover it?",
        "a": "Only if the contract has a function allowing an owner or anyone to claim or sweep tokens. If it cannot call the bridge claim, the transfer may stay pending or locked; check the bridge's status and the contract's source."
      },
      {
        "q": "A service says it can recover my bridged funds for a fee. Should I trust it?",
        "a": "No. Anyone asking for a fee, your seed phrase or a remote session to recover a bridge transfer is almost certainly a scam. Use only the bridge's official support channel with your transaction hash."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-sent-wrong-address-recovery.html",
        "t": "Crypto sent to the wrong address",
        "d": "What can be recovered after a transfer to the wrong wallet."
      },
      {
        "h": "/qa/crypto-metamask-portfolio-bridge-pending.html",
        "t": "MetaMask portfolio bridge pending",
        "d": "Why a bridge transaction can sit pending in a wallet."
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "Trace a stuck bridge transfer",
        "d": "How to find out which stage a stuck transfer is in."
      }
    ]
  },
  {
    "slug": "crypto-bridge-cctp-v2-fast-transfer",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · CCTP",
    "question": "How does Circle CCTP V2 Fast Transfer work, and what does it cost to move USDC across chains?",
    "shortQ": "CCTP burns USDC on the source chain and mints native USDC on the destination after an attestation from Circle's Iris service; V2 Fast Transfer accepts a lower finality threshold so the attestation can arrive in seconds for a fee quoted by the fee API, while Standard Transfer waits for full finality and pays no fee",
    "title": "Circle CCTP V2 Fast Transfer Explained | AutoCat",
    "desc": "CCTP V2 burns USDC on the source and mints native USDC on the destination. Fast Transfer attests at a lower finality threshold for speed and charges a fee; Standard waits for finality.",
    "keywords": "circle cctp v2, cctp fast transfer fee, cctp domain ids, burn and mint usdc, iris attestation api, cctp standard vs fast, usdc cross chain",
    "lede": "Circle's Cross-Chain Transfer Protocol moves USDC by burning it on one chain and minting native USDC on another, with no wrapped token and no liquidity pool. Version 2 added a Fast Transfer mode that accepts a smaller finality threshold so the attestation can come in seconds, at the cost of a fee quoted per transfer.",
    "short": [
      {
        "b": "Burn, attest, mint.",
        "t": "You burn USDC on the source domain; Circle's Iris service returns an attestation; you submit it on the destination to mint native USDC."
      },
      {
        "b": "Fast Transfer is faster but costs a fee.",
        "t": "It uses a lower finality threshold to attest quickly and charges a fee from the Fee API; Standard waits for full finality and charges no fee."
      },
      {
        "b": "Domains are not chain IDs.",
        "t": "CCTP uses its own domain numbers: Ethereum 0, Avalanche 1, OP Mainnet 2, Arbitrum 3, Solana 5, Base 6, Polygon PoS 7, Sui 8, Aptos 9."
      }
    ],
    "blocks": [
      {
        "h": "Burn, attest, mint",
        "p": [
          "CCTP V2 has two contracts per chain: a TokenMessenger that burns your USDC with a destination domain and recipient, and a MessageTransmitter that mints on the destination when a valid attestation is presented. The burn emits a message; Circle's off-chain attestation service (Iris) observes it and signs an attestation once the source finality condition is met. Anyone can then submit the attestation to mint on the destination to the recipient address.",
          "Because it is burn-and-mint, the USDC you receive is native USDC issued by Circle, not a wrapped token. The total supply across chains stays constant. The destination mint is often left for you to submit unless you used a bridge UI that does it for you with destination gas."
        ],
        "table": {
          "head": [
            "Blockchain",
            "CCTP domain ID"
          ],
          "rows": [
            [
              "Ethereum",
              "0"
            ],
            [
              "Avalanche",
              "1"
            ],
            [
              "OP Mainnet",
              "2"
            ],
            [
              "Arbitrum",
              "3"
            ],
            [
              "Solana",
              "5"
            ],
            [
              "Base",
              "6"
            ],
            [
              "Polygon PoS",
              "7"
            ],
            [
              "Sui",
              "8"
            ],
            [
              "Aptos",
              "9"
            ]
          ]
        }
      },
      {
        "h": "Fast vs Standard",
        "p": [
          "Standard Transfer waits for full finality on the source chain before Circle attests. For Ethereum that is the 12.8-minute finality; for faster chains it can be seconds. There is no protocol fee for Standard, only source and destination gas. Fast Transfer sets a lower finality threshold (the minimum finality threshold parameter) so the attestation is issued much earlier — seconds on fast chains — and charges a fee quoted by the Fee API, which also depends on how much faster the transfer is.",
          "Fast Transfer is not available from every chain as a source; chains where standard attestation is already fast do not need it. The destination can receive a Fast Transfer from any Fast source. The transfer still has to be minted on the destination, which costs destination gas."
        ],
        "code": {
          "lines": [
            "# CCTP V2 burn (source chain):",
            "#   TokenMessengerV2.depositForBurn(",
            "#     amount, destinationDomain, mintRecipient, burnToken,",
            "#     destinationCaller, maxFee, minFinalityThreshold)",
            "#     minFinalityThreshold: 1000 = Fast, 2000 = Standard",
            "#",
            "# fetch attestation from Iris:",
            "#   GET https://iris-api.circle.com/v1/messages/<messageHash>",
            "#   { status: \"complete\", attestation: \"0x...\" }",
            "#",
            "# mint on destination (V2 MessageTransmitter):",
            "#   receiveMessage(message, attestation)",
            "#",
            "# Fast fee quote from the Fee API before sending"
          ]
        }
      },
      {
        "h": "What it costs and what to check",
        "p": [
          "Total cost is source gas + protocol fee (Fast only, in USDC) + destination gas for the mint. On Ethereum as source, Standard can take about 13 minutes and cost only gas; Fast costs a fee but lands much sooner. For a large amount the fee scales with the amount, so check the quote before choosing Fast.",
          "Common failures are an attestation that stays pending because the source transaction is not yet final, a mint transaction sent before the attestation is complete, or a mint to a recipient that is a contract unable to receive. Also check the domain ID — Ethereum is 0, not 1 — and that the recipient address format fits the destination chain (Solana uses a base58 address, not 0x)."
        ],
        "ul": [
          "<b>Check the domain ID, not the chain ID.</b> Ethereum is domain 0, OP Mainnet 2, Base 6.",
          "<b>Fast costs a fee proportional to the amount.</b> Compare with Standard before choosing.",
          "<b>Mint on the destination yourself if needed.</b> It needs destination gas.",
          "<b>Verify the recipient format per chain.</b> Solana and Sui addresses are not 0x."
        ],
        "warn": "Do not use a CCTP wrapper site you found in an ad. A phishing page can ask you to burn USDC to an address it controls. Use Circle's own or a reputable bridge UI."
      }
    ],
    "faq": [
      {
        "q": "What is Circle CCTP V2 Fast Transfer?",
        "a": "A mode of CCTP V2 that attests a burn at a lower finality threshold than Standard, letting the destination mint happen in seconds to minutes instead of waiting for full finality. It charges a fee quoted by Circle's Fee API."
      },
      {
        "q": "Does CCTP create a wrapped USDC?",
        "a": "No. CCTP burns USDC on the source chain and mints native USDC on the destination, so you receive Circle-issued USDC rather than a bridge-wrapped token."
      },
      {
        "q": "What are the CCTP domain IDs?",
        "a": "Ethereum 0, Avalanche 1, OP Mainnet 2, Arbitrum 3, Solana 5, Base 6, Polygon PoS 7, Sui 8, Aptos 9. More chains have been added; check Circle's supported chains page for the current list."
      },
      {
        "q": "Why is my CCTP transfer still pending?",
        "a": "The burn is not yet at the finality threshold for its mode, or the attestation has not been submitted on the destination. Check the message status on Circle's Iris API or the bridge's status page, then mint once the attestation is complete."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Circle CCTP attestation pending",
        "d": "What pending_confirmations means for a CCTP burn."
      },
      {
        "h": "/qa/crypto-solana-to-base-usdc-cctp.html",
        "t": "Solana to Base USDC via CCTP",
        "d": "How the domain IDs and addresses work on a Solana route."
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "USDC.e vs native USDC",
        "d": "Why CCTP mints native USDC instead of a bridged wrapper."
      }
    ]
  },
  {
    "slug": "crypto-bridge-wormhole-guardian-vaa-quorum",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Wormhole",
    "question": "How do Wormhole's Guardians sign a VAA, and how many signatures does a transfer need?",
    "shortQ": "Wormhole has a set of 19 Guardian nodes that observe the source chain and each sign a Verified Action Approval; when 13 of the 19 signatures are collected the VAA is valid and can be redeemed on the destination chain, where the token bridge contract verifies the guardian set and mints or releases the asset",
    "title": "Wormhole Guardians and the VAA Quorum | AutoCat",
    "desc": "Wormhole's 19 Guardians observe a source transaction and sign a VAA. With 13 signatures the VAA is valid and can be redeemed on the destination chain to mint the asset.",
    "keywords": "wormhole guardians, vaa quorum 13 of 19, wormhole verification, guardian set, wormhole token bridge redeem, vaa signed, wormholescan",
    "lede": "Wormhole is a message-passing bridge: contracts on a source chain emit a message, Guardians observe it, and a quorum of signed Guardians produces a Verified Action Approval (VAA) that a destination contract accepts. The security of a Wormhole transfer rests on the Guardian set and its 2/3 quorum, not on a light client on the destination chain.",
    "short": [
      {
        "b": "19 Guardians watch the chains.",
        "t": "Each Guardian is an independent node that observes the source chain and signs the message body and its digest."
      },
      {
        "b": "13 signatures make a VAA valid.",
        "t": "The quorum is two-thirds of the Guardian set; the destination contract checks the signatures against the current Guardian set."
      },
      {
        "b": "The token bridge redeems it.",
        "t": "The Wormhole token bridge on the destination verifies the VAA and mints a wrapped token or releases the asset."
      }
    ],
    "blocks": [
      {
        "h": "The guardian set and the VAA",
        "p": [
          "Wormhole's Guardians are a fixed set of 19 nodes run by independent infrastructure operators. They observe the blockchain networks Wormhole supports. When a core contract emits a Wormhole message, Guardians read it, wait for the configured consistency level (often finalized), sign the message with their ed25519 keys and gossip the observation. A relayer collects the signatures into a VAA, a binary structure containing the Guardian set index, the signatures, the message body and an expiration.",
          "The quorum is 13 of 19, two-thirds, which the core contract checks when validating the VAA. A Guardian set upgrade replaces the set through governance; messages are tied to the set index they were signed under, so a destination contract validates against the right set."
        ],
        "table": {
          "head": [
            "Item",
            "Value or meaning"
          ],
          "rows": [
            [
              "Guardian set size",
              "19 nodes"
            ],
            [
              "Quorum",
              "13 of 19 signatures"
            ],
            [
              "Consistency level",
              "Finalized (15) or a chain-specific level"
            ],
            [
              "VAA fields",
              "version, guardian set index, signatures, message body, expiry"
            ],
            [
              "Token bridge",
              "Lock/mint wrapper or burn/unlock on the destination"
            ],
            [
              "Explorer",
              "wormholescan.io shows the VAA and redeem status"
            ]
          ]
        }
      },
      {
        "h": "How a redemption verifies the signatures",
        "p": [
          "The destination core contract receives the VAA, checks that the signatures are from members of the Guardian set indicated by the index, and confirms the signatures count reaches the quorum. If valid, it marks the VAA as consumed so it cannot be replayed and calls the receiving contract — the token bridge — which mints the wrapped token or unlocks the asset.",
          "A redeem can be submitted by anyone: the user, a relayer or the bridge UI. The VAA is public on Wormhole Scan once the Guardians have signed it. If the redeem fails, the VAA is usually still valid until its expiry; the failure may be the destination contract's state, an already consumed VAA, or a missing token account on Solana."
        ],
        "code": {
          "lines": [
            "# Wormhole flow:",
            "#  1. source contract emits message -> core contract publishes it",
            "#  2. Guardians observe and sign the digest",
            "#  3. 13+ signatures form a VAA",
            "#  4. anyone submits receiveMessage on the destination core contract:",
            "#     parseAndVerifyVM(encodedVAA) checks:",
            "#       - guardian set index matches a quorum set",
            "#       - signatures >= quorum (13/19)",
            "#       - VAA not expired and not already consumed",
            "#  5. token bridge completes the transfer (mint or release)",
            "#",
            "# query: wormholescan.io or the guardian API for the VAA"
          ]
        }
      },
      {
        "h": "The trust assumption and common failures",
        "p": [
          "Wormhole's model trusts that no more than six Guardians are malicious or faulty at the same time. That is a multi-sig security assumption, not a light client; a Wormhole wormhole is not verified by Ethereum's consensus but by the Guardians' signatures. The 2022 exploit was a signature verification bug in the Solana program, not a Guardian quorum compromise, but it shows the bridge code itself is also a risk surface.",
          "Common failures for users: the source transaction is not yet at the consistency level so no VAA exists; the VAA is signed but the destination redeem was never submitted; the destination token account is missing or frozen; the VAA expired. Check Wormholescan for the VAA status and whether the destination redeem transaction exists."
        ],
        "ul": [
          "<b>Check Wormholescan with the source hash.</b> It shows whether a VAA exists and is redeemed.",
          "<b>Redeem is permissionless.</b> Anyone can submit it, including you or the bridge UI.",
          "<b>The quorum is a trust assumption.</b> 13 of 19 Guardians must be honest.",
          "<b>Watch the expiry.</b> An old VAA cannot be redeemed after its expiry time."
        ],
        "warn": "A Wormhole redeem site that asks for a signature that transfers assets other than the claim, or asks for a seed phrase, is not a redeem. Redeeming a VAA only submits the signed message; it never needs your key beyond a transaction signature."
      }
    ],
    "faq": [
      {
        "q": "How many Guardian signatures does a Wormhole VAA need?",
        "a": "13 of 19, which is two-thirds of the Guardian set. The destination core contract checks the guardian set index and verifies that at least the quorum signed."
      },
      {
        "q": "What is a VAA?",
        "a": "A Verified Action Approval: a signed message from the Wormhole Guardians saying that a source-chain event happened. It contains the Guardian set index, the signatures, the message body and an expiry, and it is what the destination contract verifies."
      },
      {
        "q": "Can anyone redeem a Wormhole VAA?",
        "a": "Yes. The VAA is public once signed and the destination contract accepts it from any sender as long as it is valid and not already consumed. Relayers often do it for you."
      },
      {
        "q": "Why did my Wormhole transfer not arrive?",
        "a": "The source may not have reached the consistency level so no VAA exists yet, or the VAA is signed but not redeemed on the destination. Check Wormholescan with the source transaction hash."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wormhole-vaa-redeem-not-found.html",
        "t": "Wormhole VAA redeem not found",
        "d": "Why a Wormhole transfer waits on a redeem step."
      },
      {
        "h": "/qa/crypto-solana-wormhole-ntt-transfer-stuck.html",
        "t": "Solana Wormhole NTT transfer stuck",
        "d": "How Wormhole's native token transfer model can stall on Solana."
      },
      {
        "h": "/qa/crypto-bridge-stuck-transfer-how-to-trace.html",
        "t": "Trace a stuck bridge transfer",
        "d": "How to check each stage of a cross-chain transfer."
      }
    ]
  },
  {
    "slug": "crypto-bridge-layerzero-oft-dvn-verification",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · LayerZero",
    "question": "What is a LayerZero OFT, and how do DVNs verify a cross-chain message?",
    "shortQ": "An Omnichain Fungible Token is a LayerZero standard where each chain runs a token contract and the LayerZero Endpoint carries a burn-and-mint or lock-unlock message; in LayerZero V2 the message is verified by configurable Decentralized Verifier Networks (DVNs) and executed on the destination by an Executor",
    "title": "LayerZero OFT and DVN Verification Explained | AutoCat",
    "desc": "A LayerZero OFT is a cross-chain token standard that burns or locks on the source and mints or unlocks on the destination. In V2, configurable DVNs verify the message before an executor delivers it.",
    "keywords": "layerzero oft, layerzero dvn, omnichain fungible token, lz endpoint v2, layerzero executor, cross chain token standard, layerzero security stack",
    "lede": "LayerZero is a messaging layer rather than a single bridge. Its Endpoint contracts on each chain send and receive arbitrary messages. An OFT uses that layer to represent one token across chains by burning on the source and minting on the destination. In V2 the security comes from the application's own choice of Decentralized Verifier Networks plus an Executor that runs the destination call.",
    "short": [
      {
        "b": "OFT burns and mints or locks and unlocks.",
        "t": "Each chain has the same token contract; sending an OFT burns the balance on the source and mints the amount on the destination."
      },
      {
        "b": "DVNs verify the message.",
        "t": "The sending app configures one or more DVNs that each observe the source and attest to the message before it can be delivered."
      },
      {
        "b": "The Executor runs the destination call.",
        "t": "An Executor submits the destination transaction using the gas options paid in the source transaction."
      }
    ],
    "blocks": [
      {
        "h": "OFT: one token, many chains",
        "p": [
          "An Omnichain Fungible Token deploys the same contract on every chain it supports. The token contract implements the OFT interface and relies on the LayerZero Endpoint to send and receive messages. To move tokens, the contract burns the sender's balance on the source chain and includes a message with the destination chain ID, recipient and amount; on the destination, the Endpoint delivers the message to the OFT contract, which mints the amount to the recipient. A 'lock and mint' variant locks in a vault on the canonical chain instead of burning.",
          "Because the token contract lives on each chain, there is no wrapped token with a separate brand: the destination contract is the same OFT addresses across the deployment, and assets are native to the OFT system. That is different from a third-party bridge that wraps an existing token."
        ],
        "table": {
          "head": [
            "Component",
            "Role in an OFT transfer"
          ],
          "rows": [
            [
              "OFT contract",
              "Burns on source, mints on destination, holds the token logic"
            ],
            [
              "LayerZero Endpoint",
              "Sends and receives messages, tracks nonces and verification"
            ],
            [
              "DVN (Decentralized Verifier Network)",
              "Observes source message and attests to it"
            ],
            [
              "Executor",
              "Submits the destination transaction with the gas limit"
            ],
            [
              "MessageLib",
              "The app's configuration of DVNs and block confirmations"
            ]
          ]
        }
      },
      {
        "h": "The V2 security stack: endpoint, DVN, executor",
        "p": [
          "In LayerZero V2 the Endpoint is the entry point for messages. The sending contract calls <code>endpoint.send()</code> with a message and an options blob that includes a destination gas limit. The Endpoint emits an event; DVNs observe it and verify the message's hash. The application chooses its DVN configuration, for example one or two third-party DVNs plus a block-confirmation count; when the required verifications are present, the Executor submits the message on the destination Endpoint, which executes the destination call.",
          "The application owns its security choices. A misconfigured app that sets one DVN and a zero confirmation can be less secure; a well-configured app requires independent DVNs. The Endpoint itself is a standard contract, but the verification threshold for a given OApp is set in its MessageLib configuration, visible on LayerZero Scan."
        ],
        "code": {
          "lines": [
            "// sending an OFT (simplified):",
            "//   contract calls endpoint.send(",
            "//     dstEid, receiver, message, options, refundAddress)",
            "//   options = Options.newOptions()",
            "//       .addExecutorLzReceiveOption(200000, 0)   // dst gas limit",
            "//",
            "// on the destination:",
            "//   endpoint.lzReceive(origin, guid, message, extraData, executor)",
            "//   calls OFT's _lzReceive which mints the tokens",
            "",
            "// what LayerZero Scan shows:",
            "//   source tx, destination tx, DVN verifications,",
            "//   status: inflight -> delivered -> failed/retry"
          ]
        }
      },
      {
        "h": "What the DVN configuration means for users",
        "p": [
          "When you send an OFT, the transfer is only as safe as the DVN set the token's owner configured. LayerZero Scan shows which DVNs verified a message and how many. A token that relies on one DVN has a single point of failure; a second DVN adds independence. The destination block confirmations also matter: a DVN that attests too early could verify a reorged source transaction.",
          "For a user, the practical signs of a stalled transfer are a message in 'inflight' status waiting on DVN verification, or a 'FAILED' destination execution that needs a retry with more gas. The Endpoint has a retry path; the source transaction hash is enough for LayerZero Scan to show the status and the next step."
        ],
        "ul": [
          "<b>Check the DVN set on LayerZero Scan.</b> More independent DVNs means more security.",
          "<b>Watch the destination gas limit.</b> A complex call needs more than a simple mint.",
          "<b>Retry failed messages on the endpoint.</b> The transfer is not lost if execution failed.",
          "<b>Confirmations matter.</b> Check the block confirmation setting of the token."
        ],
        "warn": "A token that calls itself an OFT is not automatically safe. Verify the OFT contract address on the official project site and check the LayerZero Scan record before sending a large amount."
      }
    ],
    "faq": [
      {
        "q": "What is a LayerZero OFT?",
        "a": "An Omnichain Fungible Token: a token deployed on several chains that uses the LayerZero Endpoint to burn on the source and mint on the destination, or lock and unlock on a canonical chain."
      },
      {
        "q": "What is a DVN in LayerZero?",
        "a": "A Decentralized Verifier Network: an independent set of verifier nodes that observe a cross-chain message and attest to it. The sending app configures which DVNs must verify its messages in V2."
      },
      {
        "q": "How long does an OFT transfer take?",
        "a": "Usually seconds to minutes. The source transaction must reach the block confirmations configured for the message, the DVNs must verify it, and the Executor must submit the destination transaction."
      },
      {
        "q": "Why is my LayerZero transfer inflight?",
        "a": "It is waiting for DVN verification or executor delivery on the destination. Check LayerZero Scan with the source hash; if the destination execution failed, it can be retried with more gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-layerzero-lz-scan-inflight-stuck.html",
        "t": "LayerZero LZ Scan inflight stuck",
        "d": "Why a LayerZero message stays inflight and how to retry it."
      },
      {
        "h": "/qa/crypto-stargate-bridge-dst-gas-low.html",
        "t": "Stargate bridge dst gas low",
        "d": "What happens when destination gas is short on an LZ-based bridge."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "How messaging bridges compare to lock-and-mint bridges."
      }
    ]
  },
  {
    "slug": "crypto-bridge-destination-message-out-of-gas",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Message Passing",
    "question": "Why did my cross-chain message run out of gas on the destination chain?",
    "shortQ": "A cross-chain message carries a destination gas limit that you pay for in the source transaction; if the destination call needs more gas than that limit, it reverts or the message stays pending, and you have to retry it with a higher limit or pay an extra fee for the executor",
    "title": "Cross-Chain Message Out of Gas on the Destination | AutoCat",
    "desc": "A cross-chain message includes a destination gas limit paid upfront. If the destination call needs more gas, it fails or waits for a retry with a higher limit; simulate and quote enough gas.",
    "keywords": "cross chain message out of gas, bridge dst gas limit, layerzero execution failed, wormhole destination gas, ccip gas limit, bridge message revert, executor out of gas",
    "lede": "When a bridge delivers more than tokens — a message that calls a contract on the destination chain — it must budget gas for that call. The budget is the destination gas limit you pay for on the source chain. A destination call that does more work than the limit allows will revert with an out-of-gas error, and the message may sit until it is retried with a bigger limit.",
    "short": [
      {
        "b": "The gas limit is set on the source.",
        "t": "The bridge quote includes a destination gas limit and charges you for it in the source transaction."
      },
      {
        "b": "Too little gas means a failed call.",
        "t": "The destination execution runs out of gas and reverts or is left pending for a retry."
      },
      {
        "b": "Retry needs a higher limit and sometimes a fee.",
        "t": "Message bridges let someone retry the failed message with more gas; the sender may have to pay the difference."
      }
    ],
    "blocks": [
      {
        "h": "The destination gas limit",
        "p": [
          "A token bridge's destination call is small: a mint or unlock uses a fixed amount of gas. A messaging bridge delivers an arbitrary payload, so the destination call could be any size. The source transaction specifies a gas limit for the execution — LayerZero's executor option, Chainlink CCIP's gasLimit, Wormhole's relayer gas, Axelar's gas payment — and the bridge charges for the gas bought.",
          "If the destination contract's execution needs more gas, the EVM reverts the call. On some bridges the message becomes 'failed' and can be retried; on others the execution is simply left unexecuted until a retry with a larger budget. The funds or the message are not lost, but the destination effect is not done."
        ],
        "table": {
          "head": [
            "Bridge",
            "Gas field",
            "Retry path"
          ],
          "rows": [
            [
              "LayerZero V2",
              "Executor lzReceiveOption gas",
              "lzReceive retry via endpoint, extra gas top-up"
            ],
            [
              "Chainlink CCIP",
              "gasLimit in extraArgs",
              "Manual execution with more gas"
            ],
            [
              "Wormhole Relayer",
              "receiverValue / gasLimit",
              "Relayer retry or manual delivery"
            ],
            [
              "Axelar GMP",
              "gas limit in the call",
              "Gas service top-up, retry"
            ],
            [
              "Token-only bridge",
              "Fixed destination gas",
              "Usually succeeds; not a variable call"
            ]
          ]
        }
      },
      {
        "h": "Debugging a failed destination execution",
        "p": [
          "Start with the source transaction on the bridge's explorer (LayerZero Scan, CCIP Explorer, Axelarscan, Wormholescan). The status will show whether the message was delivered, failed, or is still inflight. A failed execution usually includes a reason such as 'execution reverted' or 'out of gas'. If the bridge exposes a retry button in its UI or explorer, the retry transaction will be the place to supply more gas.",
          "To estimate the real gas need, simulate the destination call locally: fork the destination chain at the current block, call the receiving contract with the message payload, and measure gas used. Add a margin for storage cold slots and the bridge's own overhead. Paying for that limit on the source avoids a failed delivery and a second transaction."
        ],
        "code": {
          "lines": [
            "# LayerZero Scan status:",
            "#   source tx -> DVN verified -> destination tx (delivered / failed)",
            "#   failed reason: 'execution reverted' or out of gas",
            "#",
            "# retry from the destination Endpoint:",
            "#   lzReceive(orign, guid, message, extraData) with more gas",
            "#   or call the endpoint's retry and pay extra native value",
            "#",
            "# simulate the destination call (Foundry):",
            "#   cast call <receiver> \"<fn(bytes)>\" <payload> --gas-limit 1000000 \\",
            "#     --rpc-url <destination-rpc>",
            "#   gas estimation tells you the limit to buy on the source"
          ]
        }
      },
      {
        "h": "How to avoid it",
        "p": [
          "For known contract calls, use the bridge SDK's quote after a simulation. For deployments or unfamiliar calls, add a generous margin (50 percent or more) because the destination state may contain cold slots or newly deployed contracts. Buying a little extra gas is cheaper than a failed message and a retry.",
          "If the destination call itself is buggy and always reverts, more gas will not help; it will fail again. In that case the message may be stuck until the bridge's timeout or the sender's recovery path returns the funds. Test the destination contract on a testnet with the bridge's test route before sending real funds."
        ],
        "ul": [
          "<b>Simulate the destination call first.</b> Set the limit from the measured gas plus a margin.",
          "<b>Watch the explorer status.</b> Failed or inflight tells you what to do next.",
          "<b>Retry with more gas, not a new transfer.</b> The old message is still the valid one.",
          "<b>Test the destination contract.</b> A buggy call fails at any gas limit."
        ],
        "warn": "Sending a second message to 'replace' a failed one can execute twice if both eventually succeed. Retry the failed message instead."
      }
    ],
    "faq": [
      {
        "q": "Why did my bridge message fail on the destination?",
        "a": "Most often the destination gas limit was too low for the call. Check the bridge explorer's status and error; if it says out of gas or execution reverted, the message can usually be retried with a higher limit."
      },
      {
        "q": "Are my funds lost if the destination call fails?",
        "a": "Usually not. The message is recorded on the destination endpoint and can be retried. If it cannot succeed, some bridges allow a refund after a timeout. Check the bridge's documentation for its failed-message recovery path."
      },
      {
        "q": "How much destination gas should I buy?",
        "a": "Simulate the destination call and use the gas used plus a margin. For simple token mints 50,000 to 100,000 gas is common; for arbitrary contract calls it depends on the contract."
      },
      {
        "q": "What is the difference between a token bridge and a message bridge here?",
        "a": "A token bridge's destination call is fixed and small, so a gas limit issue is rare. A message bridge executes an arbitrary call whose gas need varies, so the limit is a real parameter you must set."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-stargate-bridge-dst-gas-low.html",
        "t": "Stargate bridge dst gas low",
        "d": "What low destination gas does to a Stargate transfer."
      },
      {
        "h": "/qa/crypto-chainlink-ccip-message-execution-failed.html",
        "t": "Chainlink CCIP message execution failed",
        "d": "Why a CCIP message fails on the destination and how to retry."
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Bridge destination gas fee",
        "d": "Why the bridge charges a destination gas fee upfront."
      }
    ]
  },
  {
    "slug": "crypto-bridge-official-bridged-token-contract",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Tokens",
    "question": "How do I find the official bridged token contract for a chain and avoid a fake one?",
    "shortQ": "Look up the contract address on the chain's official bridge page or the token issuer's documentation, compare it with the explorer's verified contract and the token's official site, and never trust a contract address from a wallet spam token, a search ad or a DM",
    "title": "Finding the Official Bridged Token Contract | AutoCat",
    "desc": "Find a bridged token's contract on the chain's official bridge docs or the issuer's site, verify it on the explorer and compare it with the token's official page. Ads and airdrops are not official.",
    "keywords": "official bridged token contract, verify token contract address, fake bridged token, bridge token address check, usdc contract address arbitrum, token contract explorer verify, honeypot fake token",
    "lede": "Every token on a chain is a contract with an address. Anyone can deploy a contract named USDC or ETH or a project's ticker. On an L2 the official bridged token address is different from the one on Ethereum, and an unofficial token with the same name can look identical in a wallet. The contract address is the only identity that matters.",
    "short": [
      {
        "b": "Official sources are the bridge and the issuer.",
        "t": "The chain's bridge documentation, the token issuer's docs and the project's official site publish the contract addresses."
      },
      {
        "b": "Verify on the explorer.",
        "t": "Check that the contract is verified, read its name and symbol, and compare with the address from the official source."
      },
      {
        "b": "Ignore unsolicited tokens.",
        "t": "A token that appears in your wallet without a transaction is spam; its address and website are not official."
      }
    ],
    "blocks": [
      {
        "h": "Where official addresses are published",
        "p": [
          "For an L2's canonical bridged tokens, the chain's bridge documentation and token lists publish the official contract addresses for each token. For stablecoins and major assets, the issuer's documentation lists its contract on each chain: Circle publishes USDC's contract addresses on every supported chain, Tether publishes USDT addresses, and Ethereum's WETH has a well-known address per chain. The project's own website or docs usually has a contracts page.",
          "Aggregators and explorers also maintain token lists from these sources. A verified token list on the explorer or a reputable wallet's built-in list is easier than memorising addresses, but confirm the list's source. On an L2, check whether the token you want is the native issue (for example Circle's native USDC) or the bridged representation (USDC.e); both may be legitimate, with different addresses and redemption paths."
        ],
        "table": {
          "head": [
            "Source",
            "Reliability",
            "Note"
          ],
          "rows": [
            [
              "Chain bridge docs / official bridge page",
              "High",
              "Canonical bridged token addresses"
            ],
            [
              "Token issuer's docs (Circle, Tether, project)",
              "High",
              "Native token addresses on each chain"
            ],
            [
              "Project's official contracts page",
              "High",
              "Verify the site URL from a known link"
            ],
            [
              "Block explorer verified token list",
              "Good",
              "Check the token's verified source"
            ],
            [
              "Wallet spam / airdrop token",
              "None",
              "Fake token; do not interact"
            ],
            [
              "Search ad or DM",
              "None",
              "Phishing risk"
            ]
          ]
        }
      },
      {
        "h": "Verifying a contract on the explorer",
        "p": [
          "Open the token address on the chain's explorer. A legitimate token is usually verified, shows the token name, symbol, decimals and total supply, and has a holder list and transfer history consistent with its age. The contract source should match the expected standard (ERC-20 or a bridged token with mint logic) and its owner or minter should be the bridge contract or the issuer, not a random wallet.",
          "Compare the address you found with the one the bridge UI put in your wallet. If the bridge sent you a token and the explorer shows a different contract from the official one, do not deposit it into a protocol until you understand why. A fake token can trade in a small pool to look real, and its contract can include a transfer block or a fee that drains you."
        ],
        "code": {
          "lines": [
            "# check a token contract on an explorer:",
            "#   - is the contract verified (source code visible)?",
            "#   - name, symbol, decimals, totalSupply",
            "#   - holders and transfer history (is it old/used?)",
            "#   - owner / mint authority: a bridge or the issuer?",
            "#",
            "# read it with a public RPC:",
            "cast call <token> \"symbol()(string)\" --rpc-url <chain-rpc>",
            "cast call <token> \"decimals()(uint8)\" --rpc-url <chain-rpc>",
            "cast call <token> \"totalSupply()(uint256)\" --rpc-url <chain-rpc>",
            "cast call <token> \"owner()(address)\" --rpc-url <chain-rpc>",
            "",
            "# compare the address character by character with the",
            "# official docs - do not rely on the symbol name"
          ]
        }
      },
      {
        "h": "Fake token red flags",
        "p": [
          "A token that appeared in your wallet without your action is almost always spam. Its name may impersonate a real project, and its website or X handle in the token metadata is a phishing link. Do not visit the site, approve it or swap it. Another red flag is a token address published only on a 'token list' site you never heard of, or a DEX pool with very little liquidity and a token that claims to be the official bridged asset.",
          "A honeypot token can be bought but not sold; a fee-on-transfer token advertises one amount and delivers less. On a bridge, a fake 'bridged' token may be a third-party wrapper that is not redeemable. Check the contract and the pool before trusting any bridged token."
        ],
        "ul": [
          "<b>Use the official source.</b> Bridge docs, issuer docs or the project's contracts page.",
          "<b>Compare all 42 characters.</b> A similar address is not the same address.",
          "<b>Never interact with spam tokens.</b> Do not approve, trade or visit their links.",
          "<b>Check the pool.</b> A token with no real liquidity is a warning sign."
        ],
        "warn": "An unsolicited token in your wallet can be a wagon for a drainer: the site it advertises asks you to sign an approval that takes everything. Ignore it and revoke any approval you do not recognise."
      }
    ],
    "faq": [
      {
        "q": "How do I verify a bridged token contract address?",
        "a": "Find the address on the chain's official bridge docs or the token issuer's documentation, open it on the chain's explorer, confirm the contract is verified and check the name, symbol, supply and owner against the official source."
      },
      {
        "q": "Why is the token address on an L2 different from Ethereum?",
        "a": "Each chain is a separate state. A bridged token is a different contract deployed on the L2 by the canonical bridge or the issuer, so it has its own address on each chain."
      },
      {
        "q": "What should I do with a token I did not buy that appears in my wallet?",
        "a": "Ignore it. Do not approve it, swap it, or visit any website in its name. It is spam or a drainer. Revoke any approval you have already given to an unknown contract."
      },
      {
        "q": "Is a token with the same name as a known project always legitimate?",
        "a": "No. Anyone can deploy a contract with any name and symbol. The contract address and its verified source are what identify a real token; a matching name is not proof."
      }
    ],
    "links": [
      {
        "h": "/glossary/honeypot.html",
        "t": "Honeypot, defined",
        "d": "How a token that can be bought but not sold traps holders."
      },
      {
        "h": "/qa/crypto-dusting-attack-unknown-token-wallet.html",
        "t": "Dusting attack with an unknown token",
        "d": "Why an unsolicited token appears in a wallet."
      },
      {
        "h": "/qa/crypto-fake-airdrop-nft-burn-scam.html",
        "t": "Fake airdrop NFT burn scam",
        "d": "How a fake airdrop leads to a wallet drain."
      }
    ]
  },
  {
    "slug": "crypto-bridge-ibc-channel-transfer-route",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Cosmos IBC",
    "question": "How does a Cosmos IBC transfer pick a channel, and what is an IBC denom?",
    "shortQ": "An IBC transfer sends tokens over a channel between two chains: you specify the destination chain and the source channel, or the wallet picks the canonical one, the packet is relayed by a relayer, and the receiving chain stores the token under an IBC denom derived from the path, such as ibc/<hash of transfer/channel-N/denom>",
    "title": "Cosmos IBC Channels and IBC Denoms Explained | AutoCat",
    "desc": "A Cosmos IBC transfer carries tokens over a channel between two chains. The receiver holds them under an IBC denom derived from the path, and the channel ID determines the route and the denom hash.",
    "keywords": "cosmos ibc transfer, ibc channel, ibc denom hash, ibc transfer channel-0, denom trace cosmos, relayer ibc, ibc packet timeout",
    "lede": "Cosmos blockchains are connected by the Inter-Blockchain Communication protocol. Unlike a bridge contract that mints a wrapped token, IBC sends packets between light clients: the source chain locks the token, the destination chain credits it under a denom derived from the path it travelled. The channel ID in the path is what makes the denom unique.",
    "short": [
      {
        "b": "A channel connects two chains.",
        "t": "IBC channels are identified by a channel ID on each side, like channel-0 on the source paired with channel-141 on the destination."
      },
      {
        "b": "The packet is relayed.",
        "t": "A relayer submits the packet proof to the destination chain, which verifies it against the source chain's light client."
      },
      {
        "b": "The receiver credits an IBC denom.",
        "t": "The token's denom becomes ibc/<sha256 hash of the path and base denom>, so a different path yields a different denom."
      }
    ],
    "blocks": [
      {
        "h": "Channels, packets and relayers",
        "p": [
          "An IBC connection between two chains carries channels, and each channel has a port and a channel ID. For a token transfer the port is <code>transfer</code> and a channel is like <code>channel-0</code> on the source paired with <code>channel-141</code> on the destination. The sending chain locks (or burns) the token and emits a packet with the sender, receiver, amount and denom; a relayer submits the packet and a proof to the destination chain, which verifies it against the light client of the source.",
          "Wallets typically show a list of destination chains and pick the canonical channel for you. That matters because the channel determines the denom you receive. If a wallet uses a different channel than the canonical one, the token arrives under a different IBC denom and is not the same asset in the destination's pools. Use the channel the destination chain's documentation or DEX lists."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "Channel",
              "A port + channel ID pair between two chains, e.g. transfer/channel-0"
            ],
            [
              "Packet",
              "The IBC message with sender, receiver, amount and denom"
            ],
            [
              "Relayer",
              "Off-chain process that submits packets and proofs to both chains"
            ],
            [
              "Light client",
              "On-chain verification of the counterparty chain's consensus state"
            ],
            [
              "IBC denom",
              "ibc/<hash> on the destination, derived from the path and base denom"
            ],
            [
              "Timeout",
              "A packet height/time after which the transfer is refunded on the source"
            ]
          ]
        }
      },
      {
        "h": "How an IBC denom is derived",
        "p": [
          "For a native token like ATOM, the IBC denom on the destination is <code>ibc/</code> followed by the SHA-256 of the path '<code>transfer/channel-N/</code>' plus the base denom, in uppercase hex. If the token already travelled through another chain, the path has more hops and the hash changes. That is why the same token arriving through two different routes is two different denoms.",
          "The denom trace can be looked up with <code>gaiad q ibc-transfer denom-traces</code> or a Cosmos explorer. Converting an IBC denom back to its base token requires sending it back over the same channel path; if a route is closed, the token can be stuck unless another route exists."
        ],
        "code": {
          "lines": [
            "# IBC denom derivation:",
            "#   base denom: uatom",
            "#   path: transfer/channel-0",
            "#   full path: transfer/channel-0/uatom",
            "#   denom = 'ibc/' + UPPER(SHA256('transfer/channel-0/uatom'))",
            "#",
            "# example: ATOM on Osmosis via channel-0",
            "#   ibc/27394FB092D2ECCD56123C74F36E4C1F926001CEADA9CA97EA622B25F41E5EB2",
            "#",
            "# lookup:",
            "gaiad q ibc-transfer denom-traces --limit 100",
            "# or on a Cosmos explorer: denom trace page"
          ]
        }
      },
      {
        "h": "Common IBC mistakes",
        "p": [
          "The most common mistake is sending over a non-canonical channel or to a chain that does not accept that channel, resulting in an IBC denom that is not the expected asset. Another is a wrong recipient address format: Cosmos chains share a bech32 prefix pattern but each chain has its own prefix (cosmos1, osmo1, noble1), and an address with the wrong prefix is rejected or lost. The wallet should convert the prefix when you select the destination.",
          "A packet that times out is refunded on the source chain after the timeout height or time passes and a relayer submits the timeout proof. If a relayer is down, a transfer can sit until someone relays it; a manual relayer or the bridge UI can complete it. An IBC transfer needs both chains alive and light clients not expired."
        ],
        "ul": [
          "<b>Use the canonical channel.</b> A different channel gives a different IBC denom.",
          "<b>Check the destination address prefix.</b> Each Cosmos chain has its own bech32 prefix.",
          "<b>A timeout refunds on the source.</b> Wait for the timeout proof and relayer.",
          "<b>Check the denom trace.</b> Know the base token before you trust an IBC denom."
        ],
        "warn": "An IBC denom with a long multi-hop path is not the same as the native token. Check the denom trace and the liquidity of its pool before trading or lending it."
      }
    ],
    "faq": [
      {
        "q": "What is an IBC channel?",
        "a": "A connection endpoint between two Cosmos chains identified by a port and channel ID on each side. IBC packets for a token transfer travel over a channel, and the channel determines the denom the destination credits."
      },
      {
        "q": "What is an IBC denom?",
        "a": "The representation of a token on a destination chain: ibc/ followed by the SHA-256 hash of the transfer path and the base denom, in uppercase hex. A token arriving via a different path gets a different IBC denom."
      },
      {
        "q": "Why is my IBC transfer pending?",
        "a": "The packet has not been relayed yet, or the relayer is waiting for a proof. Check the source and destination explorers for the packet status; if it times out, the funds refund on the source."
      },
      {
        "q": "Can I send an IBC token back to its original chain?",
        "a": "Yes, by sending it back over the same channel path. The destination chain releases the locked original when it verifies the return packet."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cosmos-ibc-timeout-refund.html",
        "t": "Cosmos IBC timeout refund",
        "d": "How a timed-out IBC transfer returns to the sender."
      },
      {
        "h": "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        "t": "dYdX v4 USDC IBC deposit",
        "d": "Why a USDC deposit over IBC needs the right channel and memo."
      },
      {
        "h": "/qa/crypto-chain-cosmos-ibc-denom-trace.html",
        "t": "Cosmos IBC denom traces",
        "d": "How to look up the path behind an IBC denom."
      }
    ]
  },
  {
    "slug": "crypto-bridge-arbitrary-message-passing-contract",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Message Passing",
    "question": "What is arbitrary cross-chain message passing, and how does a contract call another chain?",
    "shortQ": "Arbitrary message passing lets a contract on one chain send an arbitrary payload to a contract on another; the bridge's messaging layer (LayerZero, Wormhole, Axelar, CCIP) carries and verifies the message, and the destination contract implements a receive function that decodes it and executes the call",
    "title": "Arbitrary Cross-Chain Message Passing for Contracts | AutoCat",
    "desc": "Arbitrary message passing sends a contract payload from one chain to another through a bridge messaging layer. The destination contract must decode and execute it, and pay gas for the execution.",
    "keywords": "arbitrary message passing bridge, cross chain contract call, layerzero endpoint send, wormhole relayer, axelar gmp, chainlink ccip, cross chain payload",
    "lede": "A token bridge moves value; a message bridge moves instructions. Arbitrary message passing lets a contract on one chain send bytes to a contract on another, so the destination can mint, swap, vote or update state. Several protocols provide this as a service — LayerZero, Wormhole, Axelar GMP, Chainlink CCIP — each with its own verification model and fee.",
    "short": [
      {
        "b": "The sender calls a messaging contract.",
        "t": "The source contract packs a payload and calls the bridge's send function with a destination chain, receiver and gas options."
      },
      {
        "b": "The bridge verifies and delivers.",
        "t": "Verifiers or relayers attest the message, and the destination endpoint calls the receiver's receive function."
      },
      {
        "b": "The receiver must be designed for it.",
        "t": "Only the bridge's endpoint should be allowed to call the receive function; otherwise anyone can forge a message."
      }
    ],
    "blocks": [
      {
        "h": "Message passing vs token bridging",
        "p": [
          "A token bridge's destination action is fixed: mint or unlock a token. A message bridge carries an arbitrary payload: the sender defines what the destination contract should do. That flexibility enables cross-chain governance, cross-chain vaults, cross-chain lending and omnichain tokens. The payload is opaque to the bridge; the security is that the destination endpoint verifies the message really came from the configured sender on the source chain.",
          "The main protocols differ in who verifies the message. LayerZero uses configurable DVNs and an Executor; Wormhole uses 19 Guardians with a 13-of-19 quorum producing a VAA; Axelar uses a delegated proof-of-stake validator set; Chainlink CCIP uses a network of nodes and a Risk Management Network. The destination contract interfaces differ, but the shape is the same: send on the source, verified receive on the destination."
        ],
        "table": {
          "head": [
            "Protocol",
            "Verification",
            "Fee paid on source"
          ],
          "rows": [
            [
              "LayerZero V2",
              "DVNs + Executor",
              "Executor gas option + DVN fee"
            ],
            [
              "Wormhole",
              "19 Guardians, 13/19 VAA",
              "Guardian message fee + relayer gas"
            ],
            [
              "Axelar GMP",
              "Axelar validators",
              "Gas service fee in source token"
            ],
            [
              "Chainlink CCIP",
              "CCIP nodes + RMN",
              "Fee in LINK or native token"
            ],
            [
              "Hyperlane",
              "Interchain Security Modules (ISM)",
              "Gas + ISM fee"
            ]
          ]
        }
      },
      {
        "h": "The send and receive flow",
        "p": [
          "On the source, the application contract calls the bridge's send function with the destination chain, the receiver address, a payload and a gas limit or fee payment. The bridge emits a message. On the destination, after verification, the bridge's endpoint calls the receiver's entry function (LayerZero calls it lzReceive, CCIP ccipReceive, Axelar execute) with the sender and the payload. The receiver decodes the payload and executes.",
          "The receiver must check that the caller is the bridge endpoint and that the sender is the expected source contract. A receiver that lets anyone call it with an arbitrary payload is a public vulnerability: an attacker can forge a cross-chain message and make the destination contract do something the real sender never asked for."
        ],
        "code": {
          "lines": [
            "// LayerZero V2 receiver sketch:",
            "function lzReceive(uint32 srcEid, bytes32 sender, bytes calldata payload)",
            "    external {",
            "    require(msg.sender == address(endpoint), \"only endpoint\");",
            "    require(sender == trustedRemote[srcEid], \"only trusted sender\");",
            "    // decode and execute the action",
            "}",
            "",
            "// sending from the source:",
            "endpoint.send(dstEid, remoteReceiver, payload, options, refundAddr);",
            "",
            "// fee: pay the destination gas option and verifier fees",
            "// on the source transaction, usually in the source native token"
          ]
        }
      },
      {
        "h": "Risks and design choices",
        "p": [
          "The first risk is the verification model: a message bridge with a small or permissioned verifier set is only as secure as those verifiers. The second is the destination call itself: an arbitrary call can fail, run out of gas, be replayed (if the receiver does not track message IDs) or be exploited if the receiver does not check the sender. The third is the fee and gas limit; an underfunded message fails on the destination.",
          "A well-designed application restricts the receiver to the endpoint, records processed message IDs to prevent replay, and handles failure paths (retry, refund or timeout). On the source it validates the payload and limits what a message can do. For high-value cross-chain actions, use a protocol whose trust model you accept and keep the messages small and simple."
        ],
        "ul": [
          "<b>Check the caller and the sender.</b> Only the endpoint, only the trusted remote.",
          "<b>Prevent replay.</b> Track processed message IDs.",
          "<b>Fund the destination gas.</b> A complex call needs a larger limit.",
          "<b>Handle failures.</b> Have a retry or refund path for a failed destination call."
        ],
        "warn": "A cross-chain message is not an instruction from a user; it is an instruction from a contract. A receiver that trusts the payload without checking the sender is an open door for anyone with a message bridge."
      }
    ],
    "faq": [
      {
        "q": "What is arbitrary cross-chain message passing?",
        "a": "A bridge feature that carries an arbitrary payload from a contract on one chain to a contract on another. The destination contract decodes and executes it after the bridge verifies the message came from the trusted source."
      },
      {
        "q": "How does a contract call another chain?",
        "a": "It calls the message bridge's send function with the destination chain, receiver address and payload. The bridge verifies the message off chain and its endpoint calls the receiver's entry function on the destination."
      },
      {
        "q": "What are the main message-bridge protocols?",
        "a": "LayerZero V2 (DVNs and Executor), Wormhole (Guardian VAAs), Axelar GMP (validator set), Chainlink CCIP (node network plus Risk Management Network) and Hyperlane (interchain security modules)."
      },
      {
        "q": "Why must a receiver check the sender?",
        "a": "The destination endpoint calls the receiver with a sender identifier. If the receiver does not check that the sender is the expected contract on the expected chain, a forged message from another sender could trigger the receiver's logic."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-chainlink-ccip-message-execution-failed.html",
        "t": "Chainlink CCIP message execution failed",
        "d": "Why a CCIP message fails on the destination and how to retry."
      },
      {
        "h": "/qa/crypto-layerzero-lz-scan-inflight-stuck.html",
        "t": "LayerZero LZ Scan inflight stuck",
        "d": "Why a LayerZero message waits for verification."
      },
      {
        "h": "/qa/crypto-axelar-bridge-transfer-stuck.html",
        "t": "Axelar bridge transfer stuck",
        "d": "What a stuck Axelar transfer is waiting for."
      }
    ]
  },
  {
    "slug": "crypto-bridge-source-chain-confirmations",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Confirmations",
    "question": "How many confirmations does a bridge wait for on the source chain before it releases funds?",
    "shortQ": "Each bridge sets its own source-chain confirmation or finality rule: Wormhole Guardians wait for a consistency level that is usually finalized, CCTP Standard waits for full finality while Fast Transfer attests earlier, and message bridges often wait a few block confirmations; the destination mint only happens after the bridge's verification threshold is met",
    "title": "How Many Confirmations a Bridge Waits For | AutoCat",
    "desc": "A bridge waits for its own source-chain confirmation or finality rule before releasing funds: Wormhole uses finalized, CCTP Standard waits for finality, Fast Transfer attests earlier.",
    "keywords": "bridge source confirmations, bridge finality, wormhole consistency level finalized, cctp finality threshold, layerzero block confirmations, bridge how many confirmations, bridge confirmation time",
    "lede": "A bridge cannot release funds on the destination as soon as it sees a source transaction, because that transaction could still be reorged away. Each bridge therefore waits for a number of confirmations or for finality on the source chain. That wait is built into the bridge fee and helps explain why a transfer sometimes takes longer than the source explorer suggests.",
    "short": [
      {
        "b": "Bridges wait for source safety.",
        "t": "Before minting on the destination, a bridge waits for its own confirmation count or finality condition on the source."
      },
      {
        "b": "The rule differs by bridge.",
        "t": "Wormhole waits for finalized (consistency 15) by default; CCTP Standard waits for finality; Fast Transfer attests earlier."
      },
      {
        "b": "The destination effect is after the wait.",
        "t": "Once the threshold is met the bridge verifies and executes on the destination, which adds its own gas and relayer time."
      }
    ],
    "blocks": [
      {
        "h": "Why a bridge waits",
        "p": [
          "If a bridge credited a deposit after one confirmation on a proof-of-work chain, a miner reorg could remove the source transaction while the destination mint remains. The bridge would have issued an unbacked asset. Waiting for more confirmations or for finality makes that attack costly. Ethereum finality takes about 12.8 minutes; proof-of-work chains need several confirmations; fast L2s finalize in seconds.",
          "How long the wait is differs: Wormhole's Guardians sign a message at a consistency level, usually finalized; LayerZero applications configure block confirmations per message and DVN; CCTP Standard attests only when the source reaches full finality, while Fast Transfer uses a lower finality threshold for speed and charges a fee; Axelar and other bridges have their own finality rules."
        ],
        "table": {
          "head": [
            "Bridge",
            "Source rule",
            "Typical wait"
          ],
          "rows": [
            [
              "Wormhole",
              "Guardian consistency level, default finalized",
              "Until source finality (about 13 min on Ethereum)"
            ],
            [
              "CCTP Standard",
              "Full finality",
              "About 13 min from Ethereum"
            ],
            [
              "CCTP Fast",
              "Lower finality threshold",
              "Seconds, for a fee"
            ],
            [
              "LayerZero V2",
              "App-configured block confirmations per DVN",
              "Configured per token/app"
            ],
            [
              "Optimistic rollup bridge to L1",
              "L1 finality + challenge window",
              "About 7 days"
            ],
            [
              "ZK rollup bridge to L1",
              "Batch proof verified on L1",
              "Tens of minutes to hours"
            ]
          ]
        }
      },
      {
        "h": "Reading the rule for a bridge",
        "p": [
          "The bridge's documentation or its explorer shows the finality rule. On LayerZero Scan the message details include the destination transaction and the verifier status; the block confirmations are part of the app's MessageLib configuration. On Wormholescan the VAA appears only after the Guardians have signed at the consistency level, so the time between the source transaction and the VAA is the wait.",
          "For CCTP, the Iris API status is pending_confirmations until the source reaches the threshold for the chosen mode. You can read the status with the message hash; a pending status simply means the chain has not reached the threshold yet."
        ],
        "code": {
          "lines": [
            "# CCTP attestation status:",
            "curl -s https://iris-api.circle.com/v1/messages/<messageHash> | jq",
            "# { status: \"pending_confirmations\" }  -> source not final yet",
            "# { status: \"complete\", attestation: \"0x...\" } -> ready to mint",
            "",
            "# Wormhole: VAA appears on wormholescan.io after the",
            "#   guardians observe the source at the consistency level",
            "",
            "# LayerZero: check the app's DVN / block confirmation config",
            "#   on layerzeroscan.com (message -> verification)"
          ]
        }
      },
      {
        "h": "What the wait means for you",
        "p": [
          "A transfer from Ethereum takes about 13 minutes at finality plus relayer time on most bridges' standard path; a fast mode reduces that to seconds or a minute for a fee. From an L2 the source finality is faster (L2 finality follows L1 finality but an L2 block becomes safe sooner), so transfers between L2s can be quicker.",
          "Do not resend a transfer because the bridge is still waiting for finality. Check the explorer with the source hash; if it says pending finality, waiting is the answer. Sending a second transaction can double the amount sent once both complete."
        ],
        "ul": [
          "<b>Know the source rule.</b> Finality, block count or a consistency level differs by bridge.",
          "<b>Fast modes cost a fee.</b> They attest before finality and price that risk.",
          "<b>Do not resend while pending.</b> Check the explorer first; a second transfer can double-send.",
          "<b>Time the wait at source finality.</b> Add relayer and destination gas time on top."
        ],
        "warn": "A bridge quoting 'instant' finality from Ethereum is either using a fast mode with a fee or a liquidity pool. Confirm what backs the instant payout before relying on it for a large amount."
      }
    ],
    "faq": [
      {
        "q": "How many confirmations does a cross-chain bridge wait for?",
        "a": "It depends on the bridge. Wormhole defaults to finalized consistency, CCTP Standard waits for full finality, CCTP Fast uses a lower threshold, and LayerZero apps configure their own block confirmations."
      },
      {
        "q": "Why does a bridge wait for finality instead of one confirmation?",
        "a": "If the source transaction is reorged away after the destination mint, the bridge would have issued an unbacked asset. Finality or several confirmations make that attack impractical."
      },
      {
        "q": "How long does an Ethereum-to-L2 bridge transfer take?",
        "a": "About 13 minutes at finality plus the relayer's destination transaction, unless you use a fast bridge or Fast Transfer mode. Transfers from faster chains can take seconds to minutes."
      },
      {
        "q": "Why is my bridge transfer pending even though the source transaction confirmed?",
        "a": "The source transaction has one confirmation, not finality. The bridge is waiting for its own confirmation count or finality threshold; check the bridge explorer with the source hash."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-circle-cctp-attestation-pending.html",
        "t": "Circle CCTP attestation pending",
        "d": "What pending_confirmations means while a burn waits for finality."
      },
      {
        "h": "/qa/crypto-layerzero-lz-scan-inflight-stuck.html",
        "t": "LayerZero LZ Scan inflight stuck",
        "d": "Why a LayerZero message waits for verification and delivery."
      },
      {
        "h": "/qa/crypto-bridge-destination-gas-fee-relayer.html",
        "t": "Bridge destination gas fee",
        "d": "Why the bridge charges for gas on the destination chain."
      }
    ]
  },
  {
    "slug": "crypto-bridge-liquidity-intent-order-filler",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Intents",
    "question": "What is an intent-based bridge order and who is the filler?",
    "shortQ": "With an intent bridge, you sign an order saying what you want on the destination chain and a minimum output; a solver or filler with its own liquidity on that chain fills your order instantly and is repaid later from your funds on the source, so the transfer is fast but the filler carries timing and inventory risk",
    "title": "Intent-Based Bridges: Orders, Fillers and Solvers | AutoCat",
    "desc": "An intent bridge lets you sign an order for a minimum destination output. A filler pays you from its own liquidity on the destination and is repaid from your source funds later.",
    "keywords": "intent bridge, bridge filler solver, across relayer, cowswap cross chain, debridge dln, order minimum output, fast bridge liquidity",
    "lede": "Most bridges work by locking or burning on the source and waiting for verification before minting on the destination. An intent bridge flips the order. You sign an order that says 'give me at least this amount on chain B within this time', and a filler pays you on chain B from its own balance immediately. The filler later claims your funds on chain A as repayment.",
    "short": [
      {
        "b": "You sign an order, not a transfer.",
        "t": "The order states the source amount, the destination chain and token, a minimum output and a deadline."
      },
      {
        "b": "A filler pays you first.",
        "t": "A solver with inventory on the destination chain sends the output to you and later claims your source funds."
      },
      {
        "b": "Speed is bought with a spread.",
        "t": "The minimum output reflects the filler's fee and risk; the user gets faster settlement and no waiting for attestation."
      }
    ],
    "blocks": [
      {
        "h": "How an intent order works",
        "p": [
          "An intent order is a signed message (often an EIP-712 typed signature) specifying the user, the input token and amount, the destination chain and token, a minimum output, a destination recipient, a fill deadline and a claim deadline. The order can be submitted to a relayer network or an auction where fillers bid to fill it. The winner sends the output to the recipient on the destination chain and then submits the order plus the user's deposit proof to claim the input on the source chain.",
          "Because the filler pays from its own balance on the destination, the user receives funds without waiting for a bridge attestation. The filler is repaid from the source lock or deposit when the claim executes. This is the model behind Across, deBridge DLN, and cross-chain intents in aggregators such as CoW Swap and Li.FI."
        ],
        "table": {
          "head": [
            "Step",
            "Who acts",
            "What happens"
          ],
          "rows": [
            [
              "1. Order",
              "User",
              "Signs the order; approves or deposits the input token"
            ],
            [
              "2. Auction",
              "Relayer network",
              "Fillers quote and bid to fill the order"
            ],
            [
              "3. Fill",
              "Filler",
              "Sends the destination token to the recipient immediately"
            ],
            [
              "4. Claim",
              "Filler",
              "Proves the fill and claims the user's source funds"
            ],
            [
              "5. Settlement",
              "Filler",
              "Keeps the spread between input and output value"
            ]
          ]
        }
      },
      {
        "h": "The filler's risk and why the fee exists",
        "p": [
          "The filler takes on inventory risk: it pays out before it is repaid. If the source transaction takes longer than expected or the claim fails, the filler's capital is tied up. It also takes price risk between the quote and the fill, and a risk of competing fills. The spread in the quote compensates for that capital and risk.",
          "If the order expires unfilled, the user's deposit is refunded on the source chain by the contract after the deadline. The refund is not instant; it waits for the order's expiry. A user who needs speed wants a filled order, and a low minimum output is what attracts fillers."
        ],
        "code": {
          "lines": [
            "# intent order fields (typical):",
            "#   user, inputToken, inputAmount",
            "#   destinationChainId, outputToken, outputAmount (min)",
            "#   recipient, exclusiveRelayer, fillDeadline, exclusivityDeadline",
            "#   nonce, signature",
            "#",
            "# flow:",
            "#   1. user deposits/approves input on source",
            "#   2. relayer fills on destination (pays output to recipient)",
            "#   3. relayer claims input on source after proving fill",
            "#   4. if not filled by deadline -> user refunded"
          ]
        }
      },
      {
        "h": "What the user should check",
        "p": [
          "The minimum output is the number that matters. A high minimum gets filled by fewer solvers and may wait; a low minimum fills instantly but at a worse price. Compare the quote to the spot rate for the pair and check that the destination token is the one you expect. The recipient address must be on the destination chain you selected.",
          "An intent is a signed order, so treat it like a transaction: a malicious front end can ask you to sign an order with a bad recipient or an absurd minimum output. Read the fields your wallet shows. If the order is never filled, you must come back after the deadline to claim the refund, and that claim is a source-chain transaction."
        ],
        "ul": [
          "<b>Check the minimum output.</b> It is the price you accept for speed.",
          "<b>Verify the recipient and token.</b> A signed order can pay a different address.",
          "<b>Come back for a refund.</b> An unfilled order needs a source-chain claim after expiry.",
          "<b>Watch the deadline.</b> After it passes, a fill is impossible and only a refund remains."
        ],
        "warn": "A signed intent order cannot be edited. Check the destination chain, token and recipient in the wallet prompt before signing; a wrong field cannot be undone by the filler."
      }
    ],
    "faq": [
      {
        "q": "What is an intent-based bridge?",
        "a": "A bridge where the user signs an order for a minimum destination output and a filler pays the user from its own liquidity on the destination chain, then claims the user's funds on the source chain."
      },
      {
        "q": "Who is a filler or solver?",
        "a": "An operator or automated market maker that holds inventory on the destination chain, fills user orders, and gets repaid from the user's source-chain deposit plus a spread."
      },
      {
        "q": "What happens if an intent order is not filled?",
        "a": "After the fill deadline passes, the user can claim a refund of the source deposit from the order contract. The refund is a source-chain transaction and may need gas."
      },
      {
        "q": "Are intent bridges safer than lock-and-mint bridges?",
        "a": "They avoid minting a wrapped token and the user receives the output from a filler's liquidity, so there is no long-lived bridge vault exposure for the user. The risk shifts to the filler's solvency and the correctness of the signed order."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-across-bridge-relayer-fill-delay.html",
        "t": "Across bridge relayer fill delay",
        "d": "Why an Across fill can take longer than quoted."
      },
      {
        "h": "/qa/crypto-debridge-dln-order-cancel-refund.html",
        "t": "deBridge DLN order cancel refund",
        "d": "How an unfilled intent order is refunded."
      },
      {
        "h": "/qa/crypto-jumper-lifi-bridge-route-failed.html",
        "t": "Jumper/LiFi bridge route failed",
        "d": "Why an aggregator bridge route can fail before broadcast."
      }
    ]
  },
  {
    "slug": "crypto-bridge-wrapped-btc-wbtc-custodian",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Bitcoin",
    "question": "What is wrapped Bitcoin (WBTC), and who holds the BTC behind it?",
    "shortQ": "WBTC is an ERC-20 token on Ethereum and other EVM chains that represents one Bitcoin held in custody by a third-party custodian and a network of merchants; the BTC is not trustless, so holding WBTC means trusting the custodian, the mint and burn controls, and the redemption process",
    "title": "Wrapped Bitcoin (WBTC): Custody and Risks | AutoCat",
    "desc": "WBTC is an ERC-20 backed 1:1 by Bitcoin held by a custodian and merchant network. Holding it means trusting the custodian and its redemption process, not just the Bitcoin network.",
    "keywords": "wrapped bitcoin wbtc, wbtc custodian, wbtc bitgo, wbtc redeem, wbtc vs btc, wbtc risk, wrapped btc how it works",
    "lede": "Bitcoin cannot run an ERC-20 contract, so to use BTC in Ethereum DeFi it is wrapped. WBTC is the oldest and largest version: a custodian holds the actual bitcoin, and an ERC-20 token on Ethereum is minted and burned as merchants deposit and redeem. Unlike a trustless bridge, WBTC is a custodial representation of BTC.",
    "short": [
      {
        "b": "One WBTC is one BTC in custody.",
        "t": "The custodian holds the bitcoin; merchants deposit BTC to get WBTC minted and burn WBTC to redeem BTC."
      },
      {
        "b": "A custodian and a merchant network control it.",
        "t": "The custodian holds the keys and the minters are approved merchants; WBTC holders rely on them."
      },
      {
        "b": "WBTC is not a trustless bridge.",
        "t": "There is no light client proving BTC on Ethereum; redemption depends on the custodian's process and compliance checks."
      }
    ],
    "blocks": [
      {
        "h": "How WBTC is created and redeemed",
        "p": [
          "A merchant sends BTC to the custodian's address and, after the deposit is confirmed and compliance checks pass, the custodian authorises the WBTC contract to mint an equal amount of WBTC to the merchant. To redeem, a holder sends WBTC to the contract to burn it, and the custodian sends BTC from its reserves to the address the redeemer provides. The BTC is held in custody, not locked in a smart contract.",
          "WBTC lives on Ethereum as an ERC-20 and has been bridged to other EVM chains and L2s as a wrapped asset. On those chains the WBTC is a bridge representation of the Ethereum WBTC, adding another layer of trust. The WBTC contract's mint and burn powers are held by the custodian and the merchant governance."
        ],
        "table": {
          "head": [
            "Party",
            "Role"
          ],
          "rows": [
            [
              "Custodian",
              "Holds the BTC reserves, authorises mints and burns"
            ],
            [
              "Merchants",
              "Approved entities that deposit BTC for WBTC and redeem WBTC for BTC"
            ],
            [
              "WBTC contract",
              "ERC-20 token with mint/burn restricted to authorised roles"
            ],
            [
              "Governance multi-sig",
              "Controls upgrades and membership of merchants"
            ],
            [
              "Holder",
              "Holds a custodial IOU for BTC, not the BTC itself"
            ]
          ]
        }
      },
      {
        "h": "The custody model",
        "p": [
          "WBTC's security is the custodian's operational security and the governance around it. The BTC reserves are held in cold storage with the custodian, and minting requires the custodian's authorisation. Proof of reserves is published periodically by the custodian. A holder cannot redeem directly with the custodian if they are not an approved merchant; retail holders typically sell WBTC on a market or use a merchant service.",
          "Because the token is a custodial claim, the relevant questions are who the custodian is, where the keys are, what the reserve attestations show, and what happens if the custodian fails or freezes minting."
        ],
        "code": {
          "lines": [
            "# what to check for WBTC:",
            "#   - total supply on Ethereum: totalSupply() on the token",
            "#   - custodian's reserve attestation (published by the custodian)",
            "#   - minters / owners in the token contract (roles)",
            "#   - redemption process: merchant list and KYC requirements",
            "#",
            "# WBTC token on Ethereum (verify on the explorer):",
            "#   0x2260FAC5E5542a773Aa44fBCfeDf7C193bc2C599",
            "#   (this address is widely known - verify on the issuer's site)",
            "#",
            "# on another chain, WBTC is usually a bridged representation:",
            "#   check which bridge minted it before trusting it"
          ]
        }
      },
      {
        "h": "Risks to understand",
        "p": [
          "The main risk is counterparty risk: the custodian could be compromised, freeze redemptions or fail, and the token's value depends on the BTC actually being there. Governance risk is a second: the minters and upgrade keys are controlled by a group that could change the contract. Regulatory risk is a third: a custodian may be required to freeze or block addresses.",
          "WBTC is not the only wrapped BTC. Alternatives such as trustless or semi-trustless bridges and other custodial issuers exist, each with its own design and risks. Whichever you use, check what backs it and whether you can redeem it without an intermediary you do not trust."
        ],
        "ul": [
          "<b>WBTC is an IOU, not BTC.</b> The value depends on the custodian's reserves.",
          "<b>Redemption needs a merchant or a market.</b> Retail holders usually sell rather than redeem.",
          "<b>Check the token address and chain.</b> On L2s WBTC is a bridged version of the Ethereum token.",
          "<b>Compare alternatives.</b> Other wrapped BTC designs have different trust assumptions."
        ],
        "warn": "A token called WBTC on an unknown chain or contract may be a fake. Verify the address on the issuer's site and the chain's official bridge documentation."
      }
    ],
    "faq": [
      {
        "q": "Is WBTC the same as Bitcoin?",
        "a": "No. WBTC is an ERC-20 token on Ethereum and other EVM chains that is backed 1:1 by bitcoin held by a custodian. It tracks BTC's price but adds custodian and smart-contract risk."
      },
      {
        "q": "Who holds the Bitcoin behind WBTC?",
        "a": "A third-party custodian holds the BTC reserves, and an approved network of merchants handles deposits and redemptions. The custodian's keys and governance control minting and burning."
      },
      {
        "q": "Can I redeem WBTC for BTC directly?",
        "a": "Usually through an approved merchant with the custodian's KYC process. Retail holders typically sell WBTC on an exchange or DEX rather than redeeming with the custodian."
      },
      {
        "q": "Is WBTC trustless?",
        "a": "No. There is no cryptographic proof on Ethereum that the BTC reserves exist; holders rely on the custodian, reserve attestations and governance. That is the trade for using BTC in Ethereum DeFi."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-wrapped-eth-weth-unwrap-gas.html",
        "t": "Wrapped ETH (WETH) unwrap gas",
        "d": "How WETH differs from a custodial wrap like WBTC."
      },
      {
        "h": "/qa/crypto-bitcoin-taproot-bc1p-exchange-unsupported.html",
        "t": "Bitcoin Taproot address rejected",
        "d": "Another place where BTC wallets and exchanges differ."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "Trustless and custodial bridge designs compared."
      }
    ]
  },
  {
    "slug": "crypto-bridge-tron-usdt-to-ethereum-chain",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · Tron",
    "question": "How do I move USDT from Tron (TRC-20) to Ethereum (ERC-20) safely?",
    "shortQ": "You can send TRC-20 USDT through an exchange that supports both networks, or use a bridge that connects Tron to Ethereum; either way check the destination contract is the official ERC-20 USDT, the network selector matches, and the fee includes the Tron energy cost and the Ethereum gas for the receiving step",
    "title": "Moving USDT from Tron to Ethereum Safely | AutoCat",
    "desc": "Move TRC-20 USDT to Ethereum through a dual-network exchange or a Tron bridge. Check the official ERC-20 USDT contract, the network selector and both chains' fees before sending.",
    "keywords": "trc20 usdt to erc20, tron usdt to ethereum, move usdt trc20 to erc20, usdt bridge tron ethereum, tron usdt exchange deposit, usdt network conversion, trc20 to erc20 fee",
    "lede": "Tron carries a large share of stablecoin volume because TRC-20 transfers are cheap and fast. Moving that USDT to Ethereum is a network conversion, not a simple send: TRC-20 USDT and ERC-20 USDT are two contracts on two chains. You need an exchange that supports both networks or a bridge that connects them.",
    "short": [
      {
        "b": "TRC-20 and ERC-20 are different contracts.",
        "t": "Tron USDT is a TRC-20 token, Ethereum USDT is an ERC-20 token; sending one to the other network loses funds."
      },
      {
        "b": "Two routes: exchange or bridge.",
        "t": "An exchange with both networks converts via a deposit and withdrawal; a bridge locks or burns on Tron and mints or releases on Ethereum."
      },
      {
        "b": "Check fees on both chains.",
        "t": "Tron needs energy or burns TRX for the transfer; Ethereum needs ETH gas for the destination mint or claim."
      }
    ],
    "blocks": [
      {
        "h": "Two routes: exchange or bridge",
        "p": [
          "The exchange route is straightforward: deposit USDT into an exchange that supports Tron (TRC-20) and withdraw it on Ethereum (ERC-20) to your Ethereum address. You need a verified exchange account, the withdrawal fee is set by the exchange, and the exchange handles the conversion. It is the simplest method for most users, though it requires an account and KYC.",
          "The bridge route uses a cross-chain bridge that supports Tron and Ethereum. A bridge locks or burns your TRC-20 USDT on Tron and mints or releases it on Ethereum after verification. Tron's bridge routes often use a message layer (for example Wormhole or a liquidity bridge) and may deliver a wrapped USDT; check that the destination token is the official ERC-20 USDT, not a bridge wrapper. Fees include Tron energy plus the bridge fee plus destination gas."
        ],
        "table": {
          "head": [
            "Route",
            "Requirements",
            "Fee",
            "Speed"
          ],
          "rows": [
            [
              "Centralized exchange",
              "Verified account",
              "Withdrawal fee",
              "Minutes to hours"
            ],
            [
              "Bridge (lock/mint or liquidity)",
              "Wallet on both chains, gas tokens",
              "Tron energy + bridge fee + Ethereum gas",
              "Minutes to hours"
            ],
            [
              "Bridge delivering wrapped USDT",
              "Wallet",
              "Bridge fee + gas",
              "Check token contract"
            ],
            [
              "Swap service",
              "Wallet",
              "Spread + fees",
              "Minutes"
            ]
          ]
        }
      },
      {
        "h": "Step-by-step and checks",
        "p": [
          "If you use an exchange, copy your Ethereum deposit address, select the ERC-20 network on the withdrawal page, and confirm the network matches the address. On Tron, send USDT to the exchange's TRC-20 deposit address. On Ethereum, make sure you have ETH for gas if the exchange withdraws directly to your wallet; the exchange usually pays the withdrawal gas.",
          "If you use a bridge, connect the Tron wallet (TronLink and similar) for the source and an EVM wallet for the destination. Approve or sign the bridge transaction, pay the Tron energy for the transfer, and wait for verification. On the destination, claim or mint if the bridge uses a claim step, which costs Ethereum gas."
        ],
        "code": {
          "lines": [
            "# official USDT contracts (verify on issuer and explorer):",
            "#   Tron TRC-20: TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t",
            "#   Ethereum ERC-20: 0xdAC17F958D2ee523a2206206994597C13D831ec7",
            "",
            "# do not send to an address on the wrong network:",
            "#   Tron address starts with T... (base58check)",
            "#   Ethereum address starts with 0x... (hex)",
            "",
            "# exchange route:",
            "#   1. deposit USDT on Tron (TRC-20) to the exchange",
            "#   2. withdraw USDT on Ethereum (ERC-20) to 0x... address",
            "#",
            "# bridge route:",
            "#   1. approve the bridge on Tron, send USDT",
            "#   2. wait for verification, claim on Ethereum (ETH gas)"
          ]
        }
      },
      {
        "h": "Tron energy and fees",
        "p": [
          "A TRC-20 transfer on Tron costs energy. If an account has no energy, the network burns TRX from the balance to cover the transfer, which can be several to tens of TRX. You can stake TRX for energy or rent energy from a marketplace to reduce the cost. The bridge's Tron transaction may need more energy than a simple transfer because it calls a contract.",
          "On Ethereum the destination step (mint or release) costs ERC-20 gas, which varies with the network. Make sure your Ethereum wallet has ETH for that step. A bridge that quotes a fixed fee may cover it, but a claim-based bridge asks you to pay it yourself."
        ],
        "ul": [
          "<b>Match the network to the address.</b> TRC-20 addresses start with T, ERC-20 with 0x.",
          "<b>Verify the destination token.</b> Make sure it is the official ERC-20 USDT, not a wrapper.",
          "<b>Have energy or TRX on Tron.</b> Otherwise the transfer burns TRX from your balance.",
          "<b>Have ETH on Ethereum for the claim.</b> The destination mint is a separate transaction."
        ],
        "warn": "Sending TRC-20 USDT to an ERC-20 address (or the reverse) is the most common way to lose stablecoins in this route. The network selector on the exchange withdrawal page must match the address format."
      }
    ],
    "faq": [
      {
        "q": "Can I send TRC-20 USDT directly to an Ethereum address?",
        "a": "No. TRC-20 runs on Tron and ERC-20 runs on Ethereum; the address formats differ and sending across networks without a bridge or exchange loses the funds. Use a bridge or an exchange that supports both."
      },
      {
        "q": "What is the cheapest way to move USDT from Tron to Ethereum?",
        "a": "Compare the exchange withdrawal fee with the bridge fee plus Tron energy plus Ethereum gas. For a large amount an exchange is often simpler; for small amounts a bridge may cost less."
      },
      {
        "q": "Why does the Tron transfer burn TRX?",
        "a": "TRC-20 contract calls need energy. If the account lacks enough energy, Tron burns TRX from the balance to pay for the bandwidth and computation. Staking TRX or renting energy avoids the burn."
      },
      {
        "q": "What is the official USDT contract on each chain?",
        "a": "On Tron the TRC-20 USDT contract is TR7NHqjeKQxGTCi8q8ZY4pL8otSzgjLj6t; on Ethereum the ERC-20 USDT contract is 0xdAC17F958D2ee523a2206206994597C13D831ec7. Verify on the issuer's site and the explorer."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "TRC-20 USDT transfer out of energy",
        "d": "Why a Tron transfer burns TRX when energy is short."
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Tron TRC-20 bandwidth insufficient",
        "d": "How Tron bandwidth works and when it runs out."
      },
      {
        "h": "/qa/crypto-usdt-sent-wrong-network-recovery.html",
        "t": "USDT sent to the wrong network",
        "d": "What happens when stablecoins are sent across mismatched networks."
      }
    ]
  },
  {
    "slug": "crypto-bridge-chainlink-ccip-lane-token-pool",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Bridge · CCIP",
    "question": "What is a Chainlink CCIP lane and token pool, and how does a cross-chain token transfer work?",
    "shortQ": "In CCIP a lane is a pair of supported chains with a configured message path, and a token pool is the contract on each chain that locks or burns the token on the source and releases or mints it on the destination; the CCIP network verifies the message and the Risk Management Network checks it before execution",
    "title": "Chainlink CCIP Lanes and Token Pools Explained | AutoCat",
    "desc": "A CCIP lane is a path between two chains; a token pool locks or burns on the source and releases or mints on the destination. CCIP nodes and the Risk Management Network verify each message.",
    "keywords": "chainlink ccip lane, ccip token pool, ccip cross chain token transfer, ccip rm network, ccip supported chains, ccip burn mint pool, ccip lock release",
    "lede": "Chainlink CCIP is a cross-chain messaging and token transfer protocol. Its unit of connectivity is the lane — a pair of chains with a configured router and supported tokens. On each side a token pool handles the asset: lock or burn on the source, unlock or mint on the destination, depending on whether the token is native to that chain. Two independent networks verify each message before it executes.",
    "short": [
      {
        "b": "A lane is a chain pair.",
        "t": "CCIP lanes connect supported source and destination chains; a token must be configured on the lane's router and token pools."
      },
      {
        "b": "Token pools move the asset.",
        "t": "The source pool locks or burns; the destination pool unlocks or mints. Which one depends on the token's home chain."
      },
      {
        "b": "Two networks verify.",
        "t": "CCIP nodes commit and execute the message, and the Risk Management Network (RMN) independently verifies it for extra security."
      }
    ],
    "blocks": [
      {
        "h": "Lanes and token pools",
        "p": [
          "A CCIP lane is a specific chain pair plus the configuration that allows messages and tokens to travel between them. Each chain has a Router contract that sends messages, a TokenPool for each supported token, and an on-ramp/off-ramp that handles verification. A token is available on a lane only if its pool is deployed and configured on both chains.",
          "Token pools come in two types. A lock-and-release pool holds the token in a vault on the chain where it is native and releases it for transfers back. A burn-and-mint pool burns the token on one chain and mints it on another, used when the token is issued by CCIP or can be minted by the CCIP pool. For a stablecoin like USDC, Circle and Chainlink have deployed burner/mintable pools so the transfer delivers native USDC."
        ],
        "table": {
          "head": [
            "Component",
            "Role"
          ],
          "rows": [
            [
              "Router",
              "Entry point for sending messages and tokens"
            ],
            [
              "OnRamp / OffRamp",
              "Source and destination message handling"
            ],
            [
              "TokenPool",
              "Locks/burns on source, releases/mints on destination"
            ],
            [
              "Commit DON and Exec DON",
              "CCIP node networks that commit and execute messages"
            ],
            [
              "Risk Management Network (RMN)",
              "Independent network that verifies the message"
            ],
            [
              "Lane",
              "A configured source-destination chain pair"
            ]
          ]
        }
      },
      {
        "h": "How a CCIP transfer moves",
        "p": [
          "The sender calls the Router's <code>ccipSend</code> with the destination chain selector, a receiver address, the token transfer details, extra arguments with a gas limit and a fee token (LINK or native). The on-ramp emits a message and the CCIP commit network records it. The executing network then executes the message on the destination off-ramp after the Risk Management Network verifies it, which calls the token pool to unlock or mint and the receiver contract if there is data.",
          "The receiver can be an EOA or a contract. If it is a contract, it must implement <code>ccipReceive</code> and check the sender. If the destination execution fails, the message is marked failed and can be manually executed later with more gas."
        ],
        "code": {
          "lines": [
            "// sending from the source (simplified):",
            "router.ccipSend(destinationChainSelector, EVM2AnyMessage({",
            "  receiver: abi.encode(destReceiver),",
            "  data: abi.encode(action),",
            "  tokenAmounts: [ { token: tokenAddr, amount: amount } ],",
            "  extraArgs: Client._argsToBytes(",
            "    Client.EVMExtraArgsV2({ gasLimit: 200000, allowOutOfOrderExecution: true })),",
            "  feeToken: LINK_ADDRESS  // or address(0) for native",
            "}));",
            "",
            "// destination contract receives:",
            "//   s_receiver.ccipReceive(Any2EVMMessage message)",
            "//   check message.sourceChainSelector and sender"
          ]
        }
      },
      {
        "h": "Fees and failure handling",
        "p": [
          "The fee on the source covers the destination gas limit and the networks' work, paid in LINK or in the source chain's native token. The gas limit in extraArgs is the critical parameter for a contract receiver: too low and the destination call fails. After a failed execution, anyone can call manual execution on the off-ramp with more gas; the message stays pending until then.",
          "For a user, check which token pool the route uses, since a burn-and-mint pool delivers the native token while a lock-and-release pool may deliver a representation with a different contract on that chain. Verify the destination token and receiver address; a CCIP message sent to a contract without <code>ccipReceive</code> fails on the destination and must be retried."
        ],
        "ul": [
          "<b>Check the lane is configured for your token.</b> A token without both pools cannot cross.",
          "<b>Set a realistic gas limit.</b> Contract receivers need more than an EOA.",
          "<b>Verify the destination token.</b> Burn-mint delivers native; lock-release may be wrapped.",
          "<b>Manual execution is available.</b> A failed message can be retried with more gas."
        ],
        "warn": "A CCIP message to a receiver that does not implement ccipReceive will fail at the destination. Test with a small amount or verify the receiver contract's interface first."
      }
    ],
    "faq": [
      {
        "q": "What is a Chainlink CCIP lane?",
        "a": "A configured path between a source and a destination chain where CCIP messages and tokens can travel. Each lane has routers, on-ramps and off-ramps and the token pools for the supported tokens."
      },
      {
        "q": "What is a CCIP token pool?",
        "a": "A contract on each chain that moves the token for CCIP: a lock-and-release pool locks the native token on the source and releases it on the destination, or a burn-and-mint pool burns and mints the token."
      },
      {
        "q": "What is the Risk Management Network in CCIP?",
        "a": "A separate network that verifies cross-chain messages alongside the CCIP node network. Both must verify before a message can be executed."
      },
      {
        "q": "Why did my CCIP transfer fail on the destination?",
        "a": "Usually the gas limit was too low for the receiver contract, or the receiver does not implement ccipReceive. The message can be manually executed on the destination off-ramp with more gas."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-chainlink-ccip-message-execution-failed.html",
        "t": "Chainlink CCIP message execution failed",
        "d": "Why a CCIP message fails and how to retry it."
      },
      {
        "h": "/qa/crypto-usdc-erc20-vs-native-bridge.html",
        "t": "USDC.e vs native USDC",
        "d": "Why some CCIP pools deliver native tokens and others wrapped ones."
      },
      {
        "h": "/glossary/cross-chain-bridge.html",
        "t": "Cross-chain bridge, defined",
        "d": "How messaging bridges compare to token bridges."
      }
    ]
  },
  {
    "slug": "crypto-staking-eth-native-vs-liquid-staking",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Ethereum",
    "question": "Should I stake ETH natively with 32 ETH or use a liquid staking token?",
    "shortQ": "Native staking needs 32 ETH and a validator you run yourself, earns the full reward minus your own costs and carries slashing and uptime risk; a liquid staking token such as stETH or rETH accepts any amount, takes a protocol fee of about 10 percent of rewards, and gives a tradable token that can be used in DeFi",
    "title": "Native ETH Staking vs Liquid Staking Tokens | AutoCat",
    "desc": "Native staking needs 32 ETH and a validator you run, with no fee but slashing and uptime risk. A liquid staking token takes any amount, charges a protocol fee and gives a tradable token.",
    "keywords": "native eth staking vs liquid staking, 32 eth validator vs steth, lido fee 10 percent, rocket pool reth, liquid staking token risk, staking eth solo, proof of stake options",
    "lede": "There are two ways to earn Ethereum staking rewards. You can run your own validator with 32 ETH and keep everything, or buy a liquid staking token that pools ETH and issues a tradable receipt. The first is more work and more control; the second is simpler and composable but adds a protocol and smart-contract layer between you and the staking rewards.",
    "short": [
      {
        "b": "Native staking is self-run.",
        "t": "You deposit 32 ETH, run the validator, and receive the full reward minus your hardware and electricity cost."
      },
      {
        "b": "Liquid staking is pooled.",
        "t": "Any amount of ETH is pooled; you receive a token such as stETH or rETH that grows in value with rewards and can be traded or used in DeFi."
      },
      {
        "b": "The fee difference is small, the risk difference is not.",
        "t": "Liquid staking protocols take about 10 percent of rewards; native staking has no protocol fee but carries slashing and downtime risk on you."
      }
    ],
    "blocks": [
      {
        "h": "The two paths compared",
        "p": [
          "Native staking requires 32 ETH per validator, a machine or cloud server running the validator and consensus/execution clients, and careful key management. Rewards come from attestations, sync committees and block proposals; there is no protocol fee. The risks are operational: downtime costs the reward for missed epochs (not slashing), a double-signing mistake can be slashed, and a mistake with withdrawal credentials can lock funds.",
          "Liquid staking protocols such as Lido and Rocket Pool pool deposits from many users, run validators through a set of node operators, and issue a receipt token. You can stake any amount, there is no machine to run, and the token is liquid: stETH trades on DEXs and is accepted as collateral; rETH is an ERC-20 whose rate grows with rewards. The protocol takes a fee on rewards — Lido's is 10 percent; Rocket Pool's commission is set per minipool — and you take smart-contract, operator and token-depeg risk."
        ],
        "table": {
          "head": [
            "Aspect",
            "Native staking",
            "Liquid staking token"
          ],
          "rows": [
            [
              "Minimum",
              "32 ETH per validator",
              "Any amount"
            ],
            [
              "Operator",
              "You",
              "Protocol node operators"
            ],
            [
              "Fee",
              "None (hardware and power cost)",
              "About 10% of rewards (Lido)"
            ],
            [
              "Liquidity",
              "Locked until exit; queue",
              "Token is tradable; may trade at a discount"
            ],
            [
              "Slashing risk",
              "Yours directly",
              "Shared across the protocol, socialised"
            ],
            [
              "Use in DeFi",
              "None while staked",
              "Collateral, liquidity, restaking"
            ],
            [
              "Main risk",
              "Operational mistake, downtime",
              "Smart contract, operator, depeg"
            ]
          ]
        }
      },
      {
        "h": "Who should choose which",
        "p": [
          "Choose native staking if you have at least 32 ETH, can run a reliable always-on machine with a UPS and backups, and want to avoid protocol fees and counterparty contracts. It also suits holders who want their own withdrawal address in control and do not need liquidity.",
          "Choose a liquid staking token if you hold less than 32 ETH, want to stay liquid, plan to use the ETH in DeFi, or do not want to run infrastructure. The fee is a fraction of the reward and the token's composability is its main advantage. A compromise is a staking pool without a liquid token (for example a delegated staking service) for those who want no infrastructure and no token risk."
        ],
        "code": {
          "lines": [
            "# rough annual reward comparison (rate varies with total stake):",
            "#   native:  gross_reward - hardware/power ~ (gross - 0.1-0.3 ETH/yr)",
            "#   LST:     gross_reward * (1 - protocol_fee) - depeg/liquidity risk",
            "#            Lido fee 10% of rewards -> 90% of gross",
            "",
            "# example: gross 3% APR on 32 ETH = 0.96 ETH/yr",
            "#   native: 0.96 ETH - electricity/server (~0.05-0.2 ETH)",
            "#   stETH : 0.96 * 0.90 = 0.864 ETH, fully liquid",
            "",
            "# withdrawal paths:",
            "#   native: exit queue, then withdrawal to your address",
            "#   stETH : queue for ETH at par, or sell on a DEX at market"
          ]
        }
      },
      {
        "h": "Hidden risks",
        "p": [
          "For native staking the hidden risk is operational. A validator that misses attestations loses income, and using the same key on two machines can trigger slashing. A wrong withdrawal address or a lost mnemonic is unrecoverable. The 32 ETH minimum also concentrates risk: a mistake affects the whole deposit.",
          "For liquid staking the extra risks are smart-contract risk in the protocol and the receipt token, node operator risk (operators you do not control), governance risk, and token liquidity risk: stETH can trade below ETH if the withdrawal queue is long. Restaking a liquid token into another protocol adds another layer of slashing and contract risk."
        ],
        "ul": [
          "<b>32 ETH and infrastructure, go native.</b> No protocol fee, full control.",
          "<b>Less than 32 ETH or need liquidity, use a liquid token.</b> Accept the protocol and contract risk.",
          "<b>Do not run two validator machines with the same key.</b> That is slashing.",
          "<b>If you use the token in DeFi, know the added risks.</b> Depeg and liquidation are real."
        ],
        "warn": "A 'staking platform' that promises a fixed high APR and asks you to deposit to a website is not native or liquid staking. Check whether a real protocol issues a known liquid staking token or runs public validators."
      }
    ],
    "faq": [
      {
        "q": "How much ETH do I need for native staking?",
        "a": "32 ETH per validator. After Pectra a validator can compound up to 2,048 ETH, but the deposit that creates it is 32 ETH."
      },
      {
        "q": "What fee does a liquid staking protocol charge?",
        "a": "Lido charges 10 percent of staking rewards and Rocket Pool charges a commission set per minipool, historically 14 percent and 10 percent after Saturn 0. The fee is taken from rewards, not from your principal."
      },
      {
        "q": "Is liquid staking riskier than native staking?",
        "a": "It adds smart-contract, operator, governance and token-liquidity risk on top of Ethereum staking risk. In exchange it has no 32 ETH minimum and gives you liquidity and composability."
      },
      {
        "q": "Can I lose my staked ETH?",
        "a": "Native staking is at risk only from your own operational mistakes and slashing for protocol violations. Liquid staking adds the risk that the protocol's contracts or operators fail, and the token can trade below ETH."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Lido stETH withdrawal queue time",
        "d": "How long an stETH withdrawal takes through the queue."
      },
      {
        "h": "/qa/crypto-rocketpool-reth-mint-pool-full.html",
        "t": "Rocket Pool rETH mint pool full",
        "d": "Why rETH minting pauses when the deposit pool is full."
      },
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "stETH vs wstETH",
        "d": "How the rebasing and wrapped versions of Lido's token differ."
      }
    ]
  },
  {
    "slug": "crypto-staking-liquid-staking-token-depeg",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · LST",
    "question": "Why is stETH or another liquid staking token trading below ETH?",
    "shortQ": "A liquid staking token can trade below ETH when its redemption queue is slow or its liquidity is thin: sellers accept a discount to exit now instead of waiting for the withdrawal queue, and the discount widens when the protocol is under stress or the market is uncertain about withdrawals",
    "title": "Why Liquid Staking Tokens Trade Below ETH | AutoCat",
    "desc": "A liquid staking token trades at a discount when withdrawals are queued or liquidity is thin. Sellers accept less to exit now rather than wait for the protocol's withdrawal queue.",
    "keywords": "steth depeg, liquid staking token discount, steth below eth, lido withdrawal queue discount, lst depeg, staking token premium, eth staking liquidity",
    "lede": "A liquid staking token represents a claim on staked ETH plus rewards, but its market price is set by supply and demand, not by the protocol's exchange rate. When many holders want to exit quickly and withdrawals take time, the token can trade below the value of its underlying ETH — a depeg or discount.",
    "short": [
      {
        "b": "The redemption route has a queue.",
        "t": "ETH withdrawals from Lido or a validator exit queue take days, so immediate exit means selling the token on a DEX."
      },
      {
        "b": "A discount is the cost of speed.",
        "t": "Sellers who do not want to wait accept a lower price, and thin liquidity widens the gap."
      },
      {
        "b": "The exchange rate is unaffected.",
        "t": "stETH's balance or wstETH's rate still tracks staked ETH; the discount is a market price on top."
      }
    ],
    "blocks": [
      {
        "h": "Why an LST is not always 1:1",
        "p": [
          "A liquid staking token has an intrinsic value: for Lido, the amount of stETH per wstETH or the stETH balance is tied to staked ETH plus accumulated rewards. Its market price on a DEX or an exchange can differ from that value. When the market wants to exit faster than the withdrawal queue allows, the token trades at a discount; when demand for staking is high, it can trade at a small premium.",
          "After the Shanghai upgrade enabled withdrawals, Lido's withdrawal queue gave holders a par-value exit, but the queue is limited by the protocol's throughput. During a stress event — a market crash, a protocol issue, or a spike in withdrawal requests — many holders sell on DEXs at once and the discount can be several percent."
        ],
        "table": {
          "head": [
            "Factor",
            "Effect on the LST price"
          ],
          "rows": [
            [
              "Long withdrawal queue",
              "Discount widens; sellers pay for speed"
            ],
            [
              "Thin DEX liquidity",
              "Larger price impact and discount"
            ],
            [
              "Market stress",
              "More sellers; discount widens"
            ],
            [
              "Scarcity of staked ETH",
              "Premium can appear when demand is high"
            ],
            [
              "Protocol issue or exploit risk",
              "Discount widens sharply"
            ],
            [
              "Normal conditions",
              "Near peg, small swings"
            ]
          ]
        }
      },
      {
        "h": "Reading a discount",
        "p": [
          "The discount is the difference between the market price and the protocol's redemption value. On Lido, the redemption value is 1 stETH = 1 ETH at the protocol level (minus minor rounding) through the withdrawal queue, and wstETH's value is the stETH share rate times the exchange rate. The market price on a Curve pool, Uniswap or a CEX is what you compare it to.",
          "For wstETH the exchange rate grows with rewards, so the value in ETH is higher than the stETH amount. If wstETH trades below its ETH value in ETH terms, that is the discount. Compute it from the pool's marginal rate or from the protocol's <code>stEthPerToken()</code> view."
        ],
        "code": {
          "lines": [
            "# wstETH value in ETH:",
            "#   stEthPerToken()  = stETH per 1 wstETH (grows with rewards)",
            "#   value_ETH = 1 wstETH * stEthPerToken() * stETH_market_price",
            "#   discount = 1 - value_ETH / market_price_of_wstETH_in_ETH",
            "",
            "# stETH value:",
            "#   1 stETH is redeemable for ~1 ETH via Lido's withdrawal queue",
            "#   if stETH trades at 0.985 ETH, the discount is 1.5%",
            "",
            "# check live quotes: Curve stETH/ETH pool, chainlink feeds,",
            "# or the protocol's own oracle"
          ]
        }
      },
      {
        "h": "What to do if your LST is below ETH",
        "p": [
          "If you want ETH and can wait, request a withdrawal through the protocol's queue to redeem at par; the wait depends on queue length and validator exits. If you want to stay staked, the discount does not change your staking rewards — you still hold the same claim on the same ETH; you only see a lower market price.",
          "If you used the LST as collateral, a discount can lower your collateral value and move your health factor closer to liquidation. Check the lending market's price source and add collateral or repay debt if needed. A deep discount (double-digit percent) is a market signal to understand before buying: check whether it is a liquidity crunch or a protocol problem."
        ],
        "ul": [
          "<b>Wait for the queue to redeem at par.</b> The discount is the price of instant exit.",
          "<b>Staking rewards continue at the exchange rate.</b> A market discount does not lower your stETH balance.",
          "<b>Watch collateral health factors.</b> A discount lowers the collateral value in lending markets.",
          "<b>Investigate before buying a big discount.</b> It may reflect real protocol risk."
        ],
        "warn": "A stablecoin or staking token that trades far below par for days is not a free arbitrage unless you have checked the redemption path. If the queue or the protocol is blocked, the discount may never close."
      }
    ],
    "faq": [
      {
        "q": "Why did stETH trade below ETH in 2022?",
        "a": "Withdrawals were not yet enabled and market stress drove many holders to sell on DEXs while redemptions were impossible. The discount reflected the cost of exiting without a redemption route."
      },
      {
        "q": "Does a stETH discount mean Lido lost ETH?",
        "a": "No. The protocol's exchange rate still reflects the staked ETH and rewards. The discount is the market price of the token compared with the redemption value, driven by liquidity and demand."
      },
      {
        "q": "How do I redeem stETH for ETH at par?",
        "a": "Use Lido's withdrawal requests: you request a withdrawal of stETH, the protocol processes requests through validator exits and buffers, and you claim ETH after the queue. The wait varies."
      },
      {
        "q": "Is a discounted LST a good buy?",
        "a": "It can be if the redemption route is open and you can wait, because you buy a claim on ETH at a lower price. But check why the discount exists — liquidity, stress or a protocol issue — before treating it as free money."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Lido stETH withdrawal queue time",
        "d": "How the withdrawal queue and validator exits set the wait."
      },
      {
        "h": "/qa/crypto-lido-wsteth-unwrapping-rate.html",
        "t": "Lido wstETH unwrapping rate",
        "d": "How wstETH's exchange rate maps to stETH and ETH."
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Stablecoin depeg and Curve slippage",
        "d": "How a depeg and pool imbalance affect swaps."
      }
    ]
  },
  {
    "slug": "crypto-staking-steth-rebase-vs-wsteth",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Lido",
    "question": "What is the difference between stETH and wstETH, and why does one balance grow?",
    "shortQ": "stETH is a rebasing token: its balance in your wallet increases daily when Lido reports rewards through shares, while wstETH is the wrapped, non-rebasing version whose balance stays fixed and whose value in stETH grows as the share rate increases",
    "title": "stETH vs wstETH: Rebasing vs Wrapped stETH | AutoCat",
    "desc": "stETH is a rebasing token whose balance grows daily with staking rewards. wstETH is the wrapped version with a fixed balance whose exchange rate grows instead, which suits DeFi contracts.",
    "keywords": "steth vs wsteth, steth rebasing, wsteth exchange rate, lido wrapped steth, rebasing token defi, steth shares, steth daily rebase",
    "lede": "Both stETH and wstETH represent the same staked ETH in Lido. The difference is how the reward is applied. stETH changes your balance every day; wstETH keeps your token balance fixed and raises the amount of stETH each token is worth. That difference matters to wallets, DeFi protocols and tax records.",
    "short": [
      {
        "b": "stETH rebases daily.",
        "t": "Its balance grows by the day's reward after Lido's oracle report; each holder's balance changes automatically."
      },
      {
        "b": "wstETH does not rebase.",
        "t": "Its token balance stays the same and the stETH value per wstETH increases over time."
      },
      {
        "b": "The underlying is the same.",
        "t": "wstETH is stETH wrapped; you can wrap and unwrap at the protocol's rate."
      }
    ],
    "blocks": [
      {
        "h": "Rebasing and shares",
        "p": [
          "Lido's stETH contract tracks shares rather than balances. Your stETH balance is your shares multiplied by the total pooled ETH divided by total shares. When the Lido oracle reports a reward, the total pooled ETH rises while shares stay the same, so every stETH balance grows. When a penalty occurs, the balance shrinks. That is the daily rebase.",
          "wstETH wraps one unit of stETH at a time into a fixed-balance token. The contract holds the stETH and issues wstETH at a rate equal to the current stETH per share. As rewards accrue, the amount of stETH backing each wstETH rises, so wstETH's price in stETH grows. You can wrap stETH into wstETH and unwrap back at this rate."
        ],
        "table": {
          "head": [
            "Feature",
            "stETH",
            "wstETH"
          ],
          "rows": [
            [
              "Balance over time",
              "Grows with rewards (rebase)",
              "Fixed number of tokens"
            ],
            [
              "Value per token",
              "1 stETH tracks staked ETH",
              "Grows in stETH per wstETH"
            ],
            [
              "ERC-20 behaviour",
              "Balance changes outside transfers",
              "Normal fixed-balance ERC-20"
            ],
            [
              "Best for",
              "Holding, wallets that support rebasing",
              "DeFi contracts, liquidity, collateral"
            ],
            [
              "Unwrap",
              "Withdrawal queue",
              "Unwrap to stETH instantly, then queue"
            ]
          ]
        }
      },
      {
        "h": "Why wstETH exists for DeFi",
        "p": [
          "Many DeFi protocols, especially older AMMs and lending markets, were not designed for a token whose balance changes every day. A rebase breaks internal accounting that assumes <code>balanceOf</code> only changes on transfers. wstETH solves that: its balance is stable, so it works as collateral, in liquidity pools and in bridges without special handling. Its value is read from an exchange rate rather than a balance.",
          "If you hold stETH in a wallet, you see the balance grow daily; if you hold wstETH, you see the same number of tokens and the price in ETH terms rise. Tax and accounting tools may treat the daily rebase as income events; wstETH defers the gain to the value change, which some users prefer. Check your local rules."
        ],
        "code": {
          "lines": [
            "# Lido share mechanics:",
            "#   shares[account] = balanceOf(account) * totalShares / totalPooledEther",
            "#   when oracle reports reward: totalPooledEther grows, shares same",
            "#   -> every stETH balance increases (rebase)",
            "#",
            "# wstETH:",
            "#   wstETH.stEthPerToken() -> stETH value of 1 wstETH (grows)",
            "#   wstETH.getWstETHByStETH(amount) / getStETHByWstETH(amount)",
            "#   wrap(stETH) -> wstETH ; unwrap(wstETH) -> stETH",
            "",
            "# check rebase: Lido oracle reports once per frame (~24h)",
            "# oracle set: 9 members, quorum 5"
          ]
        }
      },
      {
        "h": "Which to hold and what to check",
        "p": [
          "Use stETH if you are holding in a wallet that handles rebasing and want to see rewards accrue in balance. Use wstETH if you plan to provide liquidity, use it as collateral, bridge it or hold it in a contract. Most Ether.fi-style restaking and many L2 deployments use wstETH because of its stable balance.",
          "When unwrapping wstETH to stETH and withdrawing to ETH, remember that the instant part is only the unwrap to stETH; the withdrawal to ETH goes through Lido's withdrawal queue. Also check whether your wstETH is on Ethereum or a bridged version on another chain before trusting its exchange rate."
        ],
        "ul": [
          "<b>wstETH for DeFi.</b> Fixed balance fits contracts and pools.",
          "<b>stETH for simple holding.</b> Rewards show as a growing balance.",
          "<b>Unwrapping is instant; withdrawing to ETH is queued.</b> Two different steps.",
          "<b>Bridged wstETH is a different contract.</b> Check the chain and the rate source."
        ],
        "warn": "A protocol that offers 'stETH' on another chain is using a bridged wrapper with its own contract risk. Verify the wstETH/stETH contract on the chain's official bridge documentation."
      }
    ],
    "faq": [
      {
        "q": "Why does my stETH balance increase every day?",
        "a": "stETH is a rebasing token. When Lido's oracle reports staking rewards, the total pooled ETH rises and every holder's balance grows proportionally through the share mechanism."
      },
      {
        "q": "Does wstETH also earn staking rewards?",
        "a": "Yes. wstETH's balance stays constant but its exchange rate in stETH grows as stETH rebases, so its value in ETH increases with the same rewards."
      },
      {
        "q": "Is 1 wstETH equal to 1 ETH?",
        "a": "No. 1 wstETH is worth more than 1 stETH as rewards accrue; the exchange rate is given by stEthPerToken(). Its ETH value is that rate times the value of stETH."
      },
      {
        "q": "How do I convert between stETH and wstETH?",
        "a": "Use Lido's wrap and unwrap functions at the current rate. Wrapping is instant; unwrapping gives stETH instantly, and turning stETH into ETH uses the withdrawal queue."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-wsteth-unwrapping-rate.html",
        "t": "Lido wstETH unwrapping rate",
        "d": "How the wstETH/stETH rate is used at unwrap time."
      },
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Lido stETH withdrawal queue time",
        "d": "How long stETH to ETH withdrawal takes."
      },
      {
        "h": "/qa/crypto-staking-liquid-staking-token-depeg.html",
        "t": "Why liquid staking tokens trade below ETH",
        "d": "How a market discount relates to the exchange rate."
      }
    ]
  },
  {
    "slug": "crypto-staking-rocketpool-minipool-8-eth",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Rocket Pool",
    "question": "How does a Rocket Pool minipool work with 8 ETH from the node operator?",
    "shortQ": "An 8-ETH bonded minipool pairs 8 ETH of the node operator's own ETH with 24 ETH from the Rocket Pool deposit pool to fund a 32 ETH validator; the node operator runs the validator and earns commission on the rETH holders' 24 ETH, with the protocol setting the commission and the RPL staking rules",
    "title": "Rocket Pool Minipools: 8 ETH Node Operator Bond | AutoCat",
    "desc": "A Rocket Pool 8-ETH minipool combines 8 ETH from the operator with 24 ETH from the deposit pool to run a 32 ETH validator. Commission started at 14% and changed with Saturn 0.",
    "keywords": "rocket pool minipool 8 eth, leb8 rocket pool, rocket pool commission 14 percent, rocket pool saturn 0, node operator bond 8 eth, rpl collateral, reth deposit pool",
    "lede": "Rocket Pool lets a node operator run an Ethereum validator with 8 ETH instead of 32. The protocol's deposit pool supplies the other 24 ETH, which is tokenised as rETH. The operator runs the validator, earns normal rewards on their own 8 ETH plus a commission on the rETH portion, and in return puts the bond at risk if the validator is slashed.",
    "short": [
      {
        "b": "8 ETH from the operator, 24 from the pool.",
        "t": "The minipool contract holds the 8 ETH bond and 24 ETH of rETH holders' funds, then deposits 32 ETH to the validator."
      },
      {
        "b": "The operator earns a commission.",
        "t": "The operator keeps rewards on its 8 ETH plus a commission on the rETH portion; the commission was 14% at Atlas and 10% plus a boost after Saturn 0."
      },
      {
        "b": "The bond is at risk.",
        "t": "If the validator is slashed, the operator's bond absorbs the loss before rETH holders."
      }
    ],
    "blocks": [
      {
        "h": "The 8-ETH minipool structure",
        "p": [
          "Rocket Pool's Atlas upgrade introduced the 8-ETH bonded minipool (LEB8). The node operator deposits 8 ETH, the deposit pool contributes 24 ETH, and the minipool contract deposits 32 ETH to the Beacon Chain deposit contract. The validator's withdrawal credentials point to the minipool contract, which distributes rewards between the operator and the rETH holders according to the protocol.",
          "Atlas set a fixed 14 percent commission on the rETH portion for new minipools and required RPL collateral of at least 10 percent of the borrowed ETH (2.4 ETH worth of RPL for an 8-ETH minipool). The later Saturn 0 upgrade changed the rules: new minipools no longer require RPL to launch, commission starts at 10 percent with an optional boost for RPL stakers, and the protocol added megapools for larger operators."
        ],
        "table": {
          "head": [
            "Item",
            "Atlas (2023)",
            "Saturn 0 (2025)"
          ],
          "rows": [
            [
              "Operator bond",
              "8 ETH (plus 16 ETH option)",
              "8 ETH minipool; megapools for more"
            ],
            [
              "rETH portion",
              "24 ETH",
              "24 ETH"
            ],
            [
              "Commission",
              "14% fixed",
              "10% base plus up to 4% boost for RPL stake"
            ],
            [
              "RPL collateral",
              "At least 10% of borrowed ETH",
              "Optional; RPL stake earns extra rewards"
            ],
            [
              "Validator withdrawal credentials",
              "Minipool contract",
              "Minipool contract"
            ]
          ]
        }
      },
      {
        "h": "Rewards math",
        "p": [
          "Rewards on the 32 ETH validator are split by ownership. The operator's 8 ETH keeps its rewards. On the 24 ETH from rETH holders, the operator earns the commission. At 14 percent, the operator's share of rewards from a minipool is 25 percent (8/32) plus 75 percent times 14 percent (10.5 percent) = 35.5 percent of the validator's rewards, while rETH holders get 64.5 percent.",
          "At Saturn 0's 10 percent base commission without RPL, the operator's share is 25 percent + 75 percent x 10 percent = 32.5 percent. The example shows why an 8-ETH minipool at 14 percent can out-earn two 16-ETH minipools at 20 percent for the same 16 ETH: more of the stake is provided by rETH holders, so the commission applies to more ETH."
        ],
        "code": {
          "lines": [
            "# rewards share for an 8-ETH minipool (commission on 24 rETH ETH):",
            "#   operator own share   = 8/32 = 25%",
            "#   rETH portion         = 24/32 = 75%",
            "#   operator commission  = 75% * commission_rate",
            "#",
            "# Atlas (14%):",
            "#   operator = 25% + 75% * 0.14 = 35.5% of validator rewards",
            "#   rETH     = 64.5%",
            "#",
            "# Saturn 0 (10% base, no RPL):",
            "#   operator = 25% + 75% * 0.10 = 32.5%",
            "#   + up to 4% boost if RPL staked",
            "",
            "# slash: operator's 8 ETH bond absorbs the loss first"
          ]
        }
      },
      {
        "h": "What changed with Saturn 0 and what to check",
        "p": [
          "Saturn 0 removed the mandatory RPL collateral for new minipools, which lowered the capital needed to start one, and introduced a dynamic commission between 10 and 14 percent depending on staked RPL. Existing minipools keep their old commission until migrated. Later Saturn upgrades introduced megapools, a larger bond per node, and changes to the smoothing pool.",
          "Before running a minipool, check the current Rocket Pool documentation for the live bond sizes, commission and RPL rules, and confirm your node has enough ETH credit and the right client versions. Also check the smoothing pool opt-in: joining it smooths proposal rewards across operators but is a choice."
        ],
        "ul": [
          "<b>8 ETH bond plus 24 ETH from the pool.</b> The validator is a normal 32 ETH validator.",
          "<b>Commission applies only to the rETH portion.</b> The 8 ETH bond keeps its full rewards.",
          "<b>Saturn 0 changed the rules.</b> Check current commission and RPL rules before depositing.",
          "<b>Your bond is the first loss.</b> Slashing hits the operator's 8 ETH before rETH holders."
        ],
        "warn": "Running a Rocket Pool node is an always-on operation. Downtime loses rewards and a misconfigured validator can be slashed; do not start a minipool on a machine you cannot keep online."
      }
    ],
    "faq": [
      {
        "q": "What is an 8-ETH Rocket Pool minipool?",
        "a": "A minipool where the node operator provides 8 ETH and the Rocket Pool deposit pool provides 24 ETH to fund a 32 ETH validator. The operator runs the validator and earns commission on the rETH portion."
      },
      {
        "q": "What is the Rocket Pool commission?",
        "a": "At Atlas it was a fixed 14 percent for new minipools. With Saturn 0 it became a 10 percent base commission with a dynamic boost of up to 4 percent for staked RPL, and RPL is no longer required to launch a new minipool."
      },
      {
        "q": "What happens if my Rocket Pool validator is slashed?",
        "a": "The operator's 8 ETH bond absorbs the loss before the rETH holders' 24 ETH. That is the purpose of the bond: it aligns the operator's risk with the pool's."
      },
      {
        "q": "Can I run a 16-ETH minipool instead?",
        "a": "The 16-ETH bond option existed before and continues to be supported, though new minipools default to 8 ETH. The newer protocol upgrades also add megapools for larger operators."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-rocketpool-reth-mint-pool-full.html",
        "t": "Rocket Pool rETH mint pool full",
        "d": "Why rETH minting pauses when the deposit pool has no capacity."
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Native staking vs liquid staking",
        "d": "Comparing running a validator with holding a liquid token."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How staked and locked value counts toward TVL."
      }
    ]
  },
  {
    "slug": "crypto-staking-eigenlayer-operator-delegation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Restaking",
    "question": "How does EigenLayer delegation to an operator work, and what can be slashed?",
    "shortQ": "In EigenLayer you deposit assets such as ETH or liquid staking tokens, then delegate them to an operator who runs Actively Validated Services; the operator can be slashed for a defined offence under an AVS's rules, which takes a portion of your delegated stake, so delegation is a trust choice in the operator's performance and security",
    "title": "EigenLayer Delegation and Operator Slashing | AutoCat",
    "desc": "EigenLayer lets you delegate restaked ETH or LSTs to an operator running AVSs. The operator can be slashed under the rules of each AVS, taking part of your delegated stake.",
    "keywords": "eigenlayer delegation, eigenlayer operator slashing, restaking avs, eigenlayer withdraw delay 7 days, delegated stake slashing, eigenlayer operator set, restaking risk",
    "lede": "Restaking lets staked ETH or liquid staking tokens secure additional services. In EigenLayer, the staker deposits assets, delegates them to an operator, and the operator opts those stakes into Actively Validated Services (AVSs). The rewards are extra yield; the price is that an operator can be slashed for misbehaving in an AVS, and your delegated stake shares that loss.",
    "short": [
      {
        "b": "You deposit and delegate.",
        "t": "You deposit restaked assets into EigenLayer and choose an operator to delegate them to."
      },
      {
        "b": "The operator opts into AVSs.",
        "t": "The operator runs the AVS software and opts your delegated stake into the services it supports."
      },
      {
        "b": "Slashing takes delegated stake.",
        "t": "An AVS defines offences; if the operator commits one, a portion of the stake delegated to it can be slashed."
      }
    ],
    "blocks": [
      {
        "h": "Deposit, delegate, restake",
        "p": [
          "A staker deposits an asset — native ETH, stETH, wstETH, rETH or other supported LSTs — into EigenLayer's StrategyManager or deposits via the DelegationManager. The deposited assets earn their normal staking rewards. To secure AVSs they must be delegated to an operator; if you self-delegate you are your own operator. The operator registers with AVSs, which create operator sets with specific slashing and reward rules.",
          "The operator earns commission on the rewards from AVSs it serves, and delegators earn the rest. Delegation is per operator; you can redelegate to a different operator but withdrawals have a delay. The assets remain yours, but the operator's performance decides whether the restaking rewards arrive and whether a slash occurs."
        ],
        "table": {
          "head": [
            "Role",
            "Who",
            "What they do"
          ],
          "rows": [
            [
              "Staker / delegator",
              "You",
              "Deposit assets, choose an operator, earn restaking rewards"
            ],
            [
              "Operator",
              "You (self-delegated) or a third party",
              "Runs AVS software, opts into AVSs, may be slashed"
            ],
            [
              "AVS",
              "A service built on EigenLayer",
              "Defines tasks, rewards and slashing conditions"
            ],
            [
              "Operator set",
              "AVS-specific group",
              "A set of operators with slashing rules for that AVS"
            ]
          ]
        }
      },
      {
        "h": "Slashing conditions and operator sets",
        "p": [
          "Slashing in EigenLayer is opt-in per AVS: the operator agrees to an AVS's rules, and only the stake the operator has allocated to that AVS's operator set is at risk for that AVS's offences. Example offences include signing conflicting states, failing to perform a task, or violating a cryptographic protocol. The AVS or a slashing committee can trigger a slash after an on-chain proof or vote.",
          "A slash reduces the delegated stake, so your share is reduced proportionally. Slashing may only take effect after the AVS's slashing is enabled. Until an AVS has slashing live and its stakes are in an operator set with rules, the risk may be limited, but the operator's other actions can still lose rewards."
        ],
        "code": {
          "lines": [
            "# EigenLayer (mainnet) flow:",
            "#  1. deposit asset into Strategy (or receive restaked token)",
            "#  2. delegate to an operator via DelegationManager",
            "#  3. operator registers for an AVS and allocates stake",
            "#  4. AVS rewards accrue to the operator and delegators",
            "#  5. if the operator breaks AVS rules -> slash a portion",
            "",
            "# withdrawal:",
            "#   undelegate -> 7-day withdrawal delay -> complete withdrawal",
            "#   (check current delay in EigenLayer docs)",
            "",
            "# before delegating: check the operator's AVSs, commission,",
            "#   whether slashing is live for those AVSs, and reputation"
          ]
        }
      },
      {
        "h": "What to check before delegating",
        "p": [
          "Check which AVSs the operator has opted into and whether those AVSs have slashing live. An operator that runs a buggy AVS client or a weak set of signing keys can be slashed. Prefer operators with a track record, independent infrastructure and clear slashing policies. Commission is a factor but not the only one; a zero-fee operator with poor operations is not worth the risk.",
          "Diversify: delegate across several operators or keep part of your stake undelegated. Remember the withdrawal delay after undelegating, and that your assets earn restaking rewards only while delegated and opted in. And remember that EigenLayer is still a young protocol with smart-contract risk on top of the AVS risk."
        ],
        "ul": [
          "<b>Check the AVSs and slashing status.</b> Some AVSs have slashing live; those are the risk.",
          "<b>Prefer operators with a track record.</b> Commission is not the only factor.",
          "<b>Diversify across operators.</b> One operator's slash does not hit all your stake.",
          "<b>Expect a withdrawal delay.</b> Undelegating is not instant."
        ],
        "warn": "Delegating your stake to an operator gives them the ability to get it slashed. Do not delegate to an operator you cannot verify or that asks for your keys; the operator never needs your private key."
      }
    ],
    "faq": [
      {
        "q": "How does EigenLayer delegation work?",
        "a": "You deposit assets and choose an operator; the operator runs AVS software and opts your delegated stake into the operator sets it serves. Rewards flow back to the delegator minus the operator's commission."
      },
      {
        "q": "Can my delegated stake be slashed?",
        "a": "Yes, for an offence defined by an AVS the operator has opted into. Only the stake allocated to that AVS's operator set is at risk for that AVS, and slashing is proportional to the delegated stake."
      },
      {
        "q": "What is an AVS in EigenLayer?",
        "a": "An Actively Validated Service: a protocol that uses EigenLayer's delegated stake to secure its tasks and pays rewards in return. Examples include data availability layers, oracles and bridge or sequencer services."
      },
      {
        "q": "How long does it take to withdraw from EigenLayer?",
        "a": "Withdrawing requires undelegating and waiting the protocol's withdrawal delay, which has been seven days on mainnet. Check the current documentation for the exact delay."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "EigenLayer restaking 7-day escrow",
        "d": "How the withdrawal delay works after undelegating."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How restaked value counts toward TVL."
      },
      {
        "h": "/qa/crypto-staking-avs-restaking-rewards.html",
        "t": "EigenLayer AVSs and rewards",
        "d": "Where restaking rewards come from and how AVSs pay."
      }
    ]
  },
  {
    "slug": "crypto-staking-avs-restaking-rewards",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Restaking",
    "question": "What is an AVS in EigenLayer restaking, and where do restaking rewards come from?",
    "shortQ": "An Actively Validated Service (AVS) is a protocol that uses EigenLayer's delegated stake to secure its operations; rewards come from the AVS — fees or token incentives it pays for the security it borrows — minus the operator's commission, separate from normal Ethereum staking rewards",
    "title": "EigenLayer AVSs and Where Restaking Rewards Come From | AutoCat",
    "desc": "An AVS is an Actively Validated Service secured by EigenLayer's delegated stake. Restaking rewards come from the AVS's fees or incentives, separate from normal Ethereum staking rewards.",
    "keywords": "eigenlayer avs, actively validated service, restaking rewards, eigen avs list, operator set rewards, restaking yield source, eigenlayer points",
    "lede": "Ethereum's staked ETH already secures the beacon chain. Restaking lets that same stake also secure other services by having validators run additional software and take on additional slashing rules. EigenLayer calls those services Actively Validated Services. Their fees and token incentives are where restaking rewards come from.",
    "short": [
      {
        "b": "An AVS is a service secured by restaked stake.",
        "t": "It defines tasks operators must perform, how it verifies them, and the slashing rules for failing them."
      },
      {
        "b": "Rewards come from the AVS.",
        "t": "Fees paid by users, or the AVS's own token incentives, go to the operator and delegators who secure it."
      },
      {
        "b": "These are on top of staking rewards.",
        "t": "The underlying ETH still earns its normal beacon chain rewards while it secures the AVS."
      }
    ],
    "blocks": [
      {
        "h": "What an AVS is",
        "p": [
          "An Actively Validated Service could be a data availability layer, an oracle network, a bridge, a keeper network or a rollup sequencer. It needs a set of operators who perform a task and can be penalised if they fail or misbehave. Instead of recruiting its own validators, an AVS registers operators on EigenLayer, creates an operator set, and uses the delegated stake behind those operators as economic security.",
          "The AVS defines its own software and slashing conditions. Operators opt into the AVS and allocate stake to its operator set. If an operator violates a rule the AVS can slash the stake allocated to it. In return the AVS pays rewards — either from fees its users pay or from its own token emissions — to the operator and its delegators."
        ],
        "table": {
          "head": [
            "AVS type",
            "Task",
            "Reward source"
          ],
          "rows": [
            [
              "Data availability layer",
              "Store and attest to data",
              "Fees from rollups or users"
            ],
            [
              "Oracle / price feed",
              "Report external data",
              "Subscription fees, token incentives"
            ],
            [
              "Bridge or messaging",
              "Verify cross-chain messages",
              "Bridge fees"
            ],
            [
              "Keeper / automation",
              "Execute scheduled tasks",
              "Task fees"
            ],
            [
              "Rollup sequencer or proposer",
              "Order or prove blocks",
              "Sequencer fees or token rewards"
            ]
          ]
        }
      },
      {
        "h": "How rewards flow",
        "p": [
          "Rewards are distributed per operator set. The AVS's reward contract or distributor allocates rewards to operators based on their stake and performance, and the operator's delegators receive their share minus the operator's commission. Some AVSs pay immediately in a token or in ETH; others distribute points that convert to a token later, which means the reward is uncertain until the token is live.",
          "The payment is not automatic. The AVS must fund the rewards, the operator must claim them, and the delegator share is credited through the DelegationManager. A delegator who wants to see real yield should check how much of the advertised reward is actually paid and in what token, rather than relying on points."
        ],
        "code": {
          "lines": [
            "# restaking reward layers:",
            "#   1. base staking reward: beacon chain, on the underlying ETH",
            "#   2. AVS reward: fees or token incentives from the AVS",
            "#      -> operator commission (e.g. 5-10%)",
            "#      -> delegator share",
            "#",
            "# check an AVS before delegating:",
            "#   - is the AVS live and paying rewards in a real token?",
            "#   - is slashing enabled, and for which offences?",
            "#   - what is the operator's track record on that AVS?",
            "#",
            "# reward tokens may be illiquid or vest over time"
          ]
        }
      },
      {
        "h": "Reading the risks",
        "p": [
          "Restaking rewards are compensation for added risk. Each AVS an operator joins adds its own slashing conditions; a bug in the AVS software or a validator misconfiguration can cost stake. The extra yield is often paid in a new token whose value may fall, so the real return can be much lower than the advertised APR. And the underlying ETH still carries staking risk.",
          "The AVS ecosystem is young and changing. An AVS can pause rewards, change slashing conditions, or shut down. Delegators should diversify across operators and AVSs, keep the portfolio small enough to tolerate a slash, and check that the AVS's rewards are actually claimable and liquid."
        ],
        "ul": [
          "<b>Rewards come from the AVS, not thin air.</b> If the AVS has no fees or incentives, there is no extra yield.",
          "<b>Points are not a token.</b> Until a reward is paid, treat it as uncertain.",
          "<b>Each AVS adds slashing risk.</b> Read its slashing conditions.",
          "<b>Diversify operators.</b> Do not put all delegated stake behind one AVS."
        ],
        "warn": "An APR quoted for restaking often adds a token incentive to the staking yield without subtracting slashing risk or token price risk. Compare the yield that is actually paid and liquid."
      }
    ],
    "faq": [
      {
        "q": "What is an AVS in EigenLayer?",
        "a": "An Actively Validated Service: a protocol that uses EigenLayer's delegated stake to secure its tasks, with its own operator set, rewards and slashing rules."
      },
      {
        "q": "Where do restaking rewards come from?",
        "a": "From the AVSs: the fees their users pay or the token incentives they issue for the delegated stake securing them. Delegators receive a share minus the operator's commission."
      },
      {
        "q": "Do I keep my normal Ethereum staking rewards while restaking?",
        "a": "Yes. The underlying ETH or liquid staking token continues to earn beacon chain rewards. Restaking rewards are additional and depend on the AVS."
      },
      {
        "q": "Are restaking rewards guaranteed?",
        "a": "No. They depend on the AVS paying them, their token's value and the operator not being slashed. Some advertised rewards are points with no guaranteed value."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "EigenLayer restaking 7-day escrow",
        "d": "Why restaked funds are locked for a delay when you undelegate."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How restaked value is counted in TVL figures."
      },
      {
        "h": "/qa/crypto-staking-eigenlayer-operator-delegation.html",
        "t": "EigenLayer operator delegation",
        "d": "How delegated stake can be slashed by an operator."
      }
    ]
  },
  {
    "slug": "crypto-staking-validator-rewards-attestation-weights",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Ethereum",
    "question": "How are Ethereum validator rewards split between attestations, sync committees and blocks?",
    "shortQ": "Ethereum validator rewards are weighted components of a base reward: attestations split into source (14/64), target (26/64) and head (14/64), sync committee duty is 2/64 and block proposal is 8/64; the base reward scales with the validator's effective balance and inversely with the square root of total staked ETH",
    "title": "Ethereum Validator Rewards: Attestation vs Block | AutoCat",
    "desc": "Ethereum validator rewards split into attestation components, sync committee duty and block proposals, weighted 14, 26, 14, 2 and 8 out of 64 of a base reward that falls as total stake rises.",
    "keywords": "ethereum validator rewards calculation, attestation reward weights 14 26 14, sync committee reward, block proposal reward, base reward formula, effective balance rewards, ethereum staking apr",
    "lede": "A validator's income is not a single payment. Every epoch it gets rewarded for attesting correctly, occasionally for participating in a sync committee, and rarely for proposing a block. Each is a fraction of a base reward calculated from the total ETH staked, so the same validator earns less per ETH when more ETH is staked.",
    "short": [
      {
        "b": "Attestations are the bulk of income.",
        "t": "Source, target and head votes are weighted 14, 26 and 14 out of 64 of the base reward."
      },
      {
        "b": "Sync committees and block proposals add more.",
        "t": "Sync duty is 2/64 per slot in the committee; a block proposal is 8/64 of the base reward plus priority fees and MEV."
      },
      {
        "b": "The base reward falls as stake rises.",
        "t": "Base reward scales with effective balance and inversely with the square root of total active stake."
      }
    ],
    "blocks": [
      {
        "h": "The reward components and weights",
        "p": [
          "The beacon chain defines a base reward per validator per epoch. Attestation rewards are split into three votes: the source vote (14/64), the target vote (26/64) and the head vote (14/64). A validator that attests correctly for the head and the finalized checkpoints receives the full attestation share. At the end of an epoch, the effective balance-weighted attestations determine whether source and target rewards are paid to the matching voters.",
          "Sync committee members — a rotating committee of 512 validators — receive a reward of 2/64 of the base reward per slot they sign correctly. Block proposers receive 8/64 of the base reward for each proposer slot, plus the priority fees (tips) from the block's transactions and any MEV paid through a builder."
        ],
        "table": {
          "head": [
            "Component",
            "Weight",
            "Frequency",
            "Notes"
          ],
          "rows": [
            [
              "Attestation source vote",
              "14/64",
              "Every epoch",
              "Rewards correct source checkpoint"
            ],
            [
              "Attestation target vote",
              "26/64",
              "Every epoch",
              "Largest single component"
            ],
            [
              "Attestation head vote",
              "14/64",
              "Every epoch",
              "Rewards correct head"
            ],
            [
              "Sync committee",
              "2/64",
              "While in the committee",
              "512 validators per period"
            ],
            [
              "Block proposal",
              "8/64",
              "When chosen as proposer",
              "Plus priority fees and MEV"
            ],
            [
              "Total weights",
              "64/64",
              "-",
              "Base reward is the unit"
            ]
          ]
        }
      },
      {
        "h": "The base reward formula",
        "p": [
          "The base reward is proportional to the validator's effective balance and a factor that depends on total active stake. With <code>EFFECTIVE_BALANCE_INCREMENT</code> of 1 ETH and a base reward factor of 64, a validator with 32 ETH effective balance receives 32 times the per-increment base reward. The total active stake enters as an inverse square root, so doubling the stake reduces each validator's base reward by about 29 percent.",
          "That is why staking APR falls when more ETH is staked: the total reward budget is fixed in ETH terms by the issuance curve, and it is spread across more validators. The priority fees and MEV from block proposals are outside the formula and depend on network activity."
        ],
        "code": {
          "lines": [
            "# beacon chain reward parameters (post-Altair):",
            "#   TIMELY_SOURCE_WEIGHT   = 14",
            "#   TIMELY_TARGET_WEIGHT   = 26",
            "#   TIMELY_HEAD_WEIGHT     = 14",
            "#   SYNC_REWARD_WEIGHT     = 2",
            "#   PROPOSER_WEIGHT        = 8",
            "#   WEIGHT_DENOMINATOR     = 64",
            "#",
            "# base reward per increment:",
            "#   base_reward = effective_balance * BASE_REWARD_FACTOR",
            "#                 / sqrt(total_active_stake) / EFFECTIVE_BALANCE_INCREMENT",
            "#   BASE_REWARD_FACTOR = 64, EFFECTIVE_BALANCE_INCREMENT = 1 ETH",
            "#",
            "# example (rough, depends on total stake):",
            "#   validator reward per epoch ~ base_reward * (14+26+14)/64"
          ]
        }
      },
      {
        "h": "Why APR falls as more ETH is staked",
        "p": [
          "The issuance curve was designed so total issuance grows with the square root of stake, which means the yield per ETH declines as stake grows. With 32 million ETH staked, the consensus-layer APR is around 2.5 to 3 percent before fees and MEV; with more stake it is lower. Commission on liquid staking and restaking is taken from this base.",
          "Block proposal rewards are unevenly distributed: a validator is chosen roughly once every few months, and a block's priority fees and MEV can dwarf a year of attestation rewards. Pools and offering services smooth this with a smoothing pool; solo validators see lumpy income. That is the main reason community pools exist."
        ],
        "ul": [
          "<b>Attestations are steady, proposals are lumpy.</b> Most income is small and frequent; proposals are rare and larger.",
          "<b>Check the weight split.</b> Target votes are worth the most (26/64).",
          "<b>APR declines with total stake.</b> More staked ETH lowers the per-validator base reward.",
          "<b>MEV is separate from consensus rewards.</b> It depends on the block and the builder market."
        ],
        "warn": "An advertised staking APR that includes MEV or a token incentive is not guaranteed. The consensus-layer base reward is the predictable part; MEV and incentives vary."
      }
    ],
    "faq": [
      {
        "q": "How much is an Ethereum attestation reward?",
        "a": "It is a share of the validator's base reward weighted 14, 26 and 14 out of 64 for source, target and head votes. In practice it is a few thousandths of an ETH per epoch, and the annual yield depends on total stake."
      },
      {
        "q": "How often does a validator propose a block?",
        "a": "Roughly once every few months on average, depending on the number of validators. The proposer reward includes 8/64 of the base reward plus all priority fees and MEV in the block."
      },
      {
        "q": "Why did my staking APR go down?",
        "a": "More ETH was staked across the network, which lowers the per-validator base reward through the inverse-square-root formula. Commission, MEV and incentives also change over time."
      },
      {
        "q": "What is a sync committee reward?",
        "a": "A rotating committee of 512 validators signs the sync committee messages for light clients. Each correct signature earns 2/64 of the base reward per slot while the validator is in the committee."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-validator-slashing-penalty.html",
        "t": "Ethereum validator slashing penalty",
        "d": "What slashing costs compared to normal reward loss."
      },
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "Ethereum validator exit queue",
        "d": "How long a validator waits to withdraw its stake."
      },
      {
        "h": "/qa/crypto-eth-missed-attestation-penalty.html",
        "t": "Missed attestation penalty",
        "d": "What a validator loses when it is offline."
      }
    ]
  },
  {
    "slug": "crypto-staking-pool-vs-solo-validator",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Ethereum",
    "question": "What is the difference between a staking pool and running a solo Ethereum validator?",
    "shortQ": "A solo validator deposits 32 ETH, runs its own validator software and keeps all rewards but carries uptime, slashing and key-management risk; a staking pool combines many depositors' ETH, runs the validators for you, charges a fee and gives you a claim on the pooled ETH and rewards",
    "title": "Staking Pool vs Solo Validator: Costs and Risks | AutoCat",
    "desc": "A solo validator needs 32 ETH and its own infrastructure, keeping all rewards. A staking pool accepts any amount, runs the validators and charges a fee, sharing operator and smart-contract risk.",
    "keywords": "solo staking vs staking pool, ethereum validator 32 eth, staking pool fee, delegated staking, coinbase staking, lido staking pool, staking service risk",
    "lede": "Ethereum staking comes in two shapes. A solo validator is a validator you run with your own 32 ETH; a staking pool takes deposits from many users, runs the validators itself, and gives depositors a share of the rewards. The pool is easier and smaller; the solo validator is more work and more direct.",
    "short": [
      {
        "b": "Solo needs 32 ETH and uptime.",
        "t": "You run the validator, manage keys and keep all rewards, but you bear downtime and slashing risk."
      },
      {
        "b": "A pool needs any amount.",
        "t": "The pool runs the validators, charges a fee and gives you a balance or liquid token."
      },
      {
        "b": "Risk follows the structure.",
        "t": "Solo risk is operational; pool risk is the operator, the pool's smart contracts and the fee."
      }
    ],
    "blocks": [
      {
        "h": "The trade-offs",
        "p": [
          "A solo validator gives you full control: the withdrawal address is yours, there is no protocol fee, and you receive all consensus rewards and block proposal income. The costs are capital (32 ETH per validator), infrastructure (an always-on machine with a reliable connection, UPS and monitoring) and the operational risk of a mistake. A missed attestation is a small reward loss; double-signing is a slashable offence.",
          "A staking pool runs the validators for you. You deposit ETH, receive a receipt — a pool balance, an exchange balance or a liquid staking token — and earn rewards minus a fee. Pools can offer instant liquidity in the form of a liquid token or impose a withdrawal queue. You trust the pool operator, its contracts and its slashing protection."
        ],
        "table": {
          "head": [
            "Aspect",
            "Solo validator",
            "Staking pool"
          ],
          "rows": [
            [
              "Minimum",
              "32 ETH",
              "Any amount"
            ],
            [
              "Control of withdrawal address",
              "Yours",
              "Pool contract / operator rules"
            ],
            [
              "Fee",
              "None",
              "Pool fee (0% to about 25% of rewards depending on the provider)"
            ],
            [
              "Liquidity",
              "Exit queue",
              "Liquid token or withdrawal queue"
            ],
            [
              "Uptime responsibility",
              "You",
              "Pool operator"
            ],
            [
              "Slashing risk",
              "You",
              "Shared or insured by the pool"
            ],
            [
              "Contract risk",
              "Minimal (deposit contract)",
              "Pool smart contracts"
            ]
          ]
        }
      },
      {
        "h": "Costs in numbers",
        "p": [
          "For a solo validator, the main cost is hardware or cloud hosting: a small server or mini-PC plus a UPS and a backup internet connection. The rewards are gross consensus rewards plus occasional block proposals. A typical home setup costs a few hundred dollars in hardware and a small electricity bill per year, which on 32 ETH staked is a modest share of the yield.",
          "For a pool, the cost is an explicit fee on rewards. A 10 percent fee on a 3 percent APR turns into a 2.7 percent net yield for you. A zero-fee pool may earn from other sources such as restaking or order flow; read the terms. A liquid staking token adds the option to sell for ETH, possibly at a slight discount, with a withdrawal queue for par redemption."
        ],
        "code": {
          "lines": [
            "# simple net yield comparison (gross APR 3%):",
            "#   solo:  3.0% - (hardware/power as % of 32 ETH)",
            "#            (e.g. $300/yr on ~$100k stake ~ 0.3%) -> ~2.7%",
            "#   pool:  3.0% * (1 - fee)",
            "#            fee 10% -> 2.7%",
            "#            fee 15% -> 2.55%",
            "#            fee 0%  -> 3.0% (check how the pool earns)",
            "#",
            "# plus: pools may add restaking/MEV revenue or extra risk"
          ]
        }
      },
      {
        "h": "What to check for a staking provider",
        "p": [
          "Check who runs the validators, how the fee is charged, and how withdrawals work. A liquid staking token's discount and redemption queue matter; an exchange staking product's terms may lock funds or have a service fee. For a decentralized pool, check the smart-contract audits, the governance and whether the pool's token is widely accepted.",
          "For solo staking, check the machine and the client setup before depositing: use a minority client, a properly configured firewall, and never run the same validator keys on two machines. Set the withdrawal address to a cold wallet you control, and test the setup on a testnet or with a small deposit first."
        ],
        "ul": [
          "<b>Solo is cheaper in fees, costlier in effort.</b> Pools trade fee for convenience and liquidity.",
          "<b>Read the pool's fee terms.</b> A zero fee can hide other fees or extra risk.",
          "<b>Check liquidity and exit rules.</b> A liquid token is not par until you redeem it.",
          "<b>Solo staking needs cold withdrawal keys.</b> The withdrawal address owns the stake."
        ],
        "warn": "A staking provider that promises a fixed high APR or asks you to send ETH to a personal address is not a legitimate pool. Use the protocol's own contract or a regulated exchange's staking product."
      }
    ],
    "faq": [
      {
        "q": "How much ETH do I need to run a solo Ethereum validator?",
        "a": "32 ETH per validator. You also need an always-on machine, a reliable internet connection and a withdrawal address you control."
      },
      {
        "q": "What fee does a staking pool charge?",
        "a": "It varies: liquid staking protocols like Lido charge about 10 percent of rewards; Rocket Pool's commission is set per minipool; some providers charge a flat percentage or a service fee. Read the pool's terms."
      },
      {
        "q": "Is solo staking riskier than a pool?",
        "a": "Solo staking risks operational mistakes and slashing from your own errors. A pool carries operator, smart-contract and governance risk. Neither is risk-free; the pool spreads the operational risk across professionals."
      },
      {
        "q": "Can I switch from a pool to solo staking?",
        "a": "Yes. Withdraw or sell your pool position, wait for the withdrawal queue to receive ETH, then deposit 32 ETH to your own validator. The two can coexist: you can run a solo validator and hold a liquid staking token."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Lido stETH withdrawal queue time",
        "d": "How long a liquid staking pool withdrawal takes to reach ETH."
      },
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "Ethereum validator exit queue",
        "d": "How long a solo validator waits to exit."
      },
      {
        "h": "/qa/crypto-staking-eth-native-vs-liquid-staking.html",
        "t": "Native staking vs liquid staking",
        "d": "The fee and liquidity trade-offs compared."
      }
    ]
  },
  {
    "slug": "crypto-staking-slashing-protection-interchange",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Ethereum",
    "question": "What is validator slashing protection, and why does a backup machine need it?",
    "shortQ": "Slashing protection is a database a validator client keeps to record every block and attestation it has signed, so it refuses to sign a conflicting message at the same height; when you migrate or restore a validator to another machine you must transfer the protection data in the interchange format or the new machine may double-sign",
    "title": "Validator Slashing Protection and the Interchange Format | AutoCat",
    "desc": "Slashing protection records what a validator has already signed so it refuses to sign a conflicting block or attestation. Moving a validator needs the interchange file to avoid double-signing.",
    "keywords": "slashing protection, slashing protection interchange format, validator double sign, validator migration slashing, ethereum slashing protection db, validator backup, beacon chain slashing",
    "lede": "A validator is slashed for provable protocol violations, and the most common of them is double-signing: signing two different blocks or attestations for the same slot, or two attestations that surround or are surrounded by another. Slashing protection is the local record that stops a validator client from ever doing that, even across restarts and migrations.",
    "short": [
      {
        "b": "Slashing is for equivocation.",
        "t": "Double voting, surrounding votes and double block proposals are slashable; being offline is not."
      },
      {
        "b": "Protection is a local database.",
        "t": "The client records every message it signs and refuses to sign a conflicting one for the same slot."
      },
      {
        "b": "Migrating requires the interchange file.",
        "t": "A new machine with an empty database does not know what the old one signed, so you must export and import the slashing protection data."
      }
    ],
    "blocks": [
      {
        "h": "What double-signing is and why it is slashed",
        "p": [
          "Each validator is assigned to one slot at a time. If it signs two different beacon blocks or two different attestations for the same target, the network can produce a proof of the offence and slash it. The penalty is an immediate removal of part of the stake and an exit from the validator set; if many validators are slashed together the penalty is larger (correlated slashing).",
          "An honest validator only double-signs by accident, usually when its keys are restored on a backup machine while the primary is still running, or when a backup was restored from an old snapshot. That is why validator clients keep a slashing protection database and why operators must transfer it carefully during migrations."
        ],
        "table": {
          "head": [
            "Offence",
            "What it means",
            "Result"
          ],
          "rows": [
            [
              "Double vote",
              "Two different attestations for the same target epoch",
              "Slashable"
            ],
            [
              "Surround vote",
              "An attestation that surrounds or is surrounded by another",
              "Slashable"
            ],
            [
              "Double block proposal",
              "Two different blocks proposed for the same slot",
              "Slashable"
            ],
            [
              "Missing attestation",
              "Offline for the slot",
              "Loses the reward, not slashed"
            ],
            [
              "Wrong withdrawal address",
              "A deposit with a credential you do not control",
              "Not slashed; funds may be stuck"
            ]
          ]
        }
      },
      {
        "h": "The slashing protection database and interchange",
        "p": [
          "Each validator client maintains a database of the minimum and maximum slots it has signed and the attestations it has produced. Before signing, it checks whether the new message would conflict. If the database is lost or empty, the client cannot know it has already signed at that slot, so it might sign a conflicting message.",
          "The standard interchange format (EIP-3076) is a JSON file that exports the signed blocks and attestations and the minimum/maximum source and target epochs per validator. All major clients support importing and exporting it. When moving a validator from one machine to another, you stop the old validator, export the interchange, import it into the new client, and only then start the new validator."
        ],
        "code": {
          "lines": [
            "# migration steps for a validator:",
            "#  1. stop the old validator client (and wait a full epoch)",
            "#  2. export slashing protection (EIP-3076 interchange JSON)",
            "#     lighthouse: lh account validator slashing-protection export",
            "#     teku/lodestar/prysm/nimbus: equivalent export commands",
            "#  3. copy the validator key and the interchange JSON to the new host",
            "#  4. import the interchange into the new validator client",
            "#  5. start the new validator; verify it attests",
            "#",
            "# never run both machines with the same key at the same time"
          ]
        }
      },
      {
        "h": "Safe migration checklist",
        "p": [
          "Before stopping the old machine, stop the validator client and wait at least one epoch so no in-flight attestation can be duplicated. Export the slashing protection data, copy it and the validator keys securely to the new machine, import the interchange into the new client and verify the import was accepted. Only then start the new validator.",
          "Do not restore a backup from days earlier and start it while the newer machine is running. A backup without the latest slashing protection records is dangerous. If the old machine is dead and you cannot export, check how long it has been offline and whether a new start can conflict with the last signatures the network may have seen; most clients support a safe start with a doppelganger or a waiting period."
        ],
        "ul": [
          "<b>Never run one key on two machines.</b> That is the usual cause of accidental slashing.",
          "<b>Export and import the interchange file.</b> The database is not optional on migration.",
          "<b>Wait an epoch after stopping the old client.</b> Let in-flight attestations finish.",
          "<b>Do not restore an old backup while the primary runs.</b> Its slashing data is stale."
        ],
        "warn": "A validator backup that includes keys but not slashing protection is not a complete backup. Restoring it carelessly can slash your 32 ETH."
      }
    ],
    "faq": [
      {
        "q": "What is slashing protection?",
        "a": "A local database a validator client keeps of the blocks and attestations it has signed, so it refuses to sign a conflicting message. It prevents accidental double-signing during restarts and migrations."
      },
      {
        "q": "What is the interchange format?",
        "a": "The EIP-3076 JSON format for exporting and importing slashing protection records between validator clients, used when moving a validator to another machine or switching clients."
      },
      {
        "q": "What happens if I restore a validator backup on a new machine?",
        "a": "If the backup lacks the latest slashing protection records and the old machine is still running, the new machine may sign a conflicting message and trigger slashing. Stop the old client, export the interchange, import it, and then start the new one."
      },
      {
        "q": "Does being offline cause slashing?",
        "a": "No. Being offline only loses the rewards for missed attestations. Slashing is for provable protocol violations like double votes, surrounding votes and double block proposals."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ethereum-validator-slashing-penalty.html",
        "t": "Ethereum validator slashing penalty",
        "d": "How big a slashing penalty is and why correlation matters."
      },
      {
        "h": "/qa/crypto-eth-missed-attestation-penalty.html",
        "t": "Missed attestation penalty",
        "d": "Why downtime is not slashing and what it costs."
      },
      {
        "h": "/qa/crypto-eth-validator-deposit-32-eth-activation.html",
        "t": "Ethereum validator deposit and activation",
        "d": "How a validator starts its lifecycle with deposit credentials."
      }
    ]
  },
  {
    "slug": "crypto-staking-curve-gauge-crv-boost",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Curve",
    "question": "How does Curve gauge voting work, and how does locking CRV boost LP rewards?",
    "shortQ": "Liquidity providers stake their Curve LP tokens in a gauge to earn CRV; the gauge's emission rate is set by gauge weight votes, and users who lock CRV as veCRV for up to four years get voting power plus a boost of up to 2.5x on their own LP rewards",
    "title": "Curve Gauges and CRV Vote Locking Boost | AutoCat",
    "desc": "Curve LPs stake LP tokens in gauges to earn CRV. Gauge weights are voted by veCRV holders, who lock CRV for up to four years and get up to a 2.5x boost on their LP rewards.",
    "keywords": "curve gauge voting, vecrv boost 2.5x, crv lock 4 years, curve liquidity gauge, crv emissions vote, curve lp boost, vote escrow crv",
    "lede": "Curve pays CRV emissions to liquidity providers through gauges. How much CRV a pool receives depends on votes from people who have locked CRV as veCRV. Locking also boosts the locker's own LP rewards, which is why the gauge system is a vote market as much as a staking system.",
    "short": [
      {
        "b": "LP tokens stake in a gauge for CRV.",
        "t": "Each Curve pool has a gauge; staking LP tokens there earns CRV and sometimes other incentives."
      },
      {
        "b": "veCRV holders vote on gauge weights.",
        "t": "Locking CRV for up to four years gives voting power; the gauge weight decides the pool's CRV emission."
      },
      {
        "b": "Locking boosts your own rewards.",
        "t": "A veCRV balance boosts an LP's CRV rewards up to 2.5x, depending on the veCRV share of the LP position."
      }
    ],
    "blocks": [
      {
        "h": "Gauges and veCRV",
        "p": [
          "Every eligible Curve pool has a liquidity gauge. You deposit your LP tokens into the gauge and it accrues CRV over time. The gauge's weight in the CRV emission schedule is set by weekly gauge votes: veCRV holders allocate their voting power across gauges, and the protocol updates weights based on the vote share.",
          "veCRV is the vote-escrowed form of CRV. You lock CRV for a chosen period up to four years; the longer the lock, the more veCRV you get per CRV. veCRV is non-transferable and decays linearly as time passes toward the unlock date. It gives voting power in Curve governance and the boost on LP rewards."
        ],
        "table": {
          "head": [
            "Term",
            "Meaning"
          ],
          "rows": [
            [
              "LP token",
              "Receipt from providing liquidity to a Curve pool"
            ],
            [
              "Gauge",
              "Contract where LP tokens are staked to earn CRV emissions"
            ],
            [
              "veCRV",
              "Vote-escrowed CRV from locking CRV up to 4 years"
            ],
            [
              "Gauge weight",
              "Share of CRV emissions a pool's gauge receives"
            ],
            [
              "Boost",
              "Up to 2.5x on an LP's CRV rewards based on veCRV"
            ],
            [
              "Gauge vote",
              "Weekly vote by veCRV holders to set weights"
            ]
          ]
        }
      },
      {
        "h": "The boost formula",
        "p": [
          "The boost on an LP's CRV rewards depends on how much veCRV the LP holds compared with the LP position. Without any veCRV the boost is 1x; the maximum is 2.5x when the veCRV balance is large relative to the LP position. The formula weighs the user's veCRV share against the total veCRV and the total gauge liquidity.",
          "In practice, a small LP can reach the maximum boost with a moderate veCRV lock, while a large LP needs a large veCRV position to get the full boost. Protocols have also built 'wrappers' or 'boost marketplaces' that lend voting power or wrap veCRV for users who do not want to lock CRV themselves."
        ],
        "code": {
          "lines": [
            "# simplified boost formula:",
            "#   boost = min(2.5, 1 + veCRV_user / (veCRV_total * LP_user / LP_total))",
            "#   no veCRV -> 1x ; enough veCRV -> 2.5x",
            "#",
            "# locking CRV:",
            "#   lock up to 4 years -> veCRV decays to 0 by unlock",
            "#   longer lock -> more veCRV per CRV at the start",
            "#",
            "# risk: lock is irreversible until the unlock date",
            "#   (CRV price can fall while locked)"
          ]
        }
      },
      {
        "h": "What changes over time",
        "p": [
          "Curve's emission schedule reduces CRV issuance over time, and the gauge system has been extended with bribe markets such as Convex and other vote platforms. Bribes let projects pay veCRV holders to vote for their gauge, which changes the effective yield of a pool beyond the base CRV emission.",
          "For an LP, the relevant numbers are the pool's base APR from trading fees, the CRV emission per gauge weight, and your boost. Locking CRV for boost is a bet on CRV's price and locks your capital; for many users a liquid wrapper or simply holding the LP without a boost is simpler."
        ],
        "ul": [
          "<b>Check the gauge's weight.</b> A pool with little vote gets little CRV.",
          "<b>Locking CRV is irreversible until the unlock.</b> Price risk is real.",
          "<b>Max boost is 2.5x.</b> It requires veCRV proportional to your LP position.",
          "<b>Bribes and wrappers change the yield.</b> Compare the total effective APR."
        ],
        "warn": "Locking CRV for four years during a price drop can leave you with a large loss and no liquidity. Lock only what you are willing to hold through a downturn."
      }
    ],
    "faq": [
      {
        "q": "What is a Curve gauge?",
        "a": "A contract where liquidity providers stake their Curve LP tokens to earn CRV emissions. The gauge's share of emissions is set by gauge weight votes from veCRV holders."
      },
      {
        "q": "How long do I lock CRV for veCRV?",
        "a": "You choose a lock period up to four years. Longer locks give more veCRV per CRV at the start, and veCRV decays linearly to zero by the unlock date."
      },
      {
        "q": "What is the maximum CRV boost?",
        "a": "2.5x on an LP's CRV rewards when the account holds enough veCRV relative to its LP position. Without veCRV the boost is 1x."
      },
      {
        "q": "Can I get the boost without locking CRV?",
        "a": "Not directly. Some protocols wrap veCRV or rent voting power, which lets users get a partial boost without a personal lock, usually for a fee or a share of the rewards."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-curve-3pool-imbalance-slippage.html",
        "t": "Curve 3pool imbalance slippage",
        "d": "How pool imbalance affects swaps and LP returns."
      },
      {
        "h": "/qa/crypto-stablecoin-depeg-curve-slippage.html",
        "t": "Stablecoin depeg and Curve slippage",
        "d": "What happens to a Curve pool when a stablecoin depegs."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How liquidity in Curve gauges counts toward TVL."
      }
    ]
  },
  {
    "slug": "crypto-staking-aave-safety-module-stkaave",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Aave",
    "question": "What is Aave's Safety Module, and can staked AAVE be slashed?",
    "shortQ": "The Safety Module is Aave's backstop for bad debt: users stake AAVE as stkAAVE or other approved assets and earn rewards, and if the protocol has a shortfall governance can slash up to a set percentage of the staked balance to cover it, with a cooldown before unstaking",
    "title": "Aave Safety Module and stkAAVE Slashing Risk | AutoCat",
    "desc": "Aave's Safety Module holds staked AAVE (stkAAVE) as a backstop for bad debt. Stakers earn rewards but can be slashed, up to 30 percent historically, if a shortfall is voted.",
    "keywords": "aave safety module, stkaave slashing, aave staking rewards, aave shortfall, stkgho, aave cooldown unstake, aave backstop",
    "lede": "Aave's lending pools can accumulate bad debt if a liquidation fails or an asset crashes faster than liquidators can act. The Safety Module is a pool of staked assets that stands behind the protocol: in exchange for staking rewards, stakers agree that a governance vote can slash a portion of their stake to cover a shortfall.",
    "short": [
      {
        "b": "It is a backstop, not just yield.",
        "t": "Staked AAVE (stkAAVE) and other approved assets are available to cover protocol shortfalls if governance votes to slash."
      },
      {
        "b": "Stakers earn rewards.",
        "t": "The Safety Module pays rewards — historically in AAVE and safety incentives — for locking assets in the module."
      },
      {
        "b": "Slashing is possible.",
        "t": "A shortfall event and governance vote can slash a percentage of the staked balance; a cooldown is required before unstaking."
      }
    ],
    "blocks": [
      {
        "h": "What the Safety Module is for",
        "p": [
          "Aave's Safety Module is a smart contract that holds staked assets, historically AAVE itself as stkAAVE and later GHO as stkGHO and other assets in umbrella-style designs. Stakers receive rewards from the protocol. If Aave suffers a shortfall — bad debt that the treasury does not cover — governance can propose to slash the module, selling or burning the staked assets to fill the gap.",
          "The module is part of Aave's risk framework: the DAO, the Risk Service Providers and the Umbrella system set caps, the slashing percentage and the cooldown period. Staking in the module is therefore a credit risk on Aave's lending pools, compensated by rewards."
        ],
        "table": {
          "head": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "Staked token",
              "stkAAVE (staked AAVE), plus stkGHO and umbrella assets in newer designs"
            ],
            [
              "Rewards",
              "Paid from protocol incentives; rate varies"
            ],
            [
              "Slashing",
              "Governance can slash a share of the staked balance on a shortfall"
            ],
            [
              "Cooldown",
              "Required before unstaking; then a redemption window to claim"
            ],
            [
              "Who decides",
              "Aave governance and risk providers"
            ]
          ]
        }
      },
      {
        "h": "Staking, rewards and the cooldown",
        "p": [
          "You stake AAVE by depositing it into the Safety Module contract and receive stkAAVE at a 1:1 rate. stkAAVE is non-transferable and earns rewards. To exit, you start a cooldown, wait for the cooldown period to end, then redeem stkAAVE for AAVE. The cooldown exists so that stakers cannot exit just before a slash is voted.",
          "If a slashing event occurs, the value of your stkAAVE claim falls by the slashed percentage. If no slash occurs, you redeem 1:1 after the cooldown. Some Aave deployments also have an Umbrella module with its own cooldown and slashing rules for stablecoins and other assets."
        ],
        "code": {
          "lines": [
            "# Aave Safety Module (v2/v3) flow:",
            "#   stake:   AAVE.approve(safetyModule, amount)",
            "#            safetyModule.stake(amount) -> receive stkAAVE",
            "#   cooldown: safetyModule.cooldown()",
            "#   wait:    COOLDOWN_SECONDS (e.g. 10 days)",
            "#   redeem:  safetyModule.redeem(amount) within REDEEM_WINDOW",
            "#",
            "# slashing:",
            "#   governance votes slash; stkAAVE value per token decreases",
            "#",
            "# check current parameters in Aave governance docs"
          ]
        }
      },
      {
        "h": "Slashing: when and how much",
        "p": [
          "Slashing requires a governance decision after a shortfall or a risk event. Historically the Aave DAO has set a maximum slashing percentage around 30 percent for the Safety Module. A slash reduces the amount of underlying AAVE each stkAAVE is worth rather than taking tokens directly from your wallet balance.",
          "Because the slashing decision is a vote, the risk is not automatic. But it is real: holders of stkAAVE should treat it as an asset with protocol risk, not a free yield. If you need liquidity, note that the cooldown delays your exit; a secondary market for stkAAVE is limited because the token is non-transferable."
        ],
        "ul": [
          "<b>Do not treat stkAAVE as cash.</b> The cooldown blocks a quick exit.",
          "<b>Slashing is a vote, not automatic.</b> It requires a governance decision after a shortfall.",
          "<b>Rewards compensate for risk.</b> Compare them with the protocol's lending risk.",
          "<b>Check the current design.</b> Aave's Umbrella changed the Safety Module rules and assets."
        ],
        "warn": "A high reward rate on a staked asset can be a sign that the market is pricing real risk. Read the slashing and cooldown terms before staking."
      }
    ],
    "faq": [
      {
        "q": "What is Aave's Safety Module?",
        "a": "A backstop pool where users stake AAVE or other approved assets and earn rewards. If Aave has a shortfall, governance can slash a share of the staked assets to cover it."
      },
      {
        "q": "Can stkAAVE be slashed?",
        "a": "Yes, by a governance vote after a shortfall. Historically the maximum slashing percentage was around 30 percent of the staked balance; the exact rules depend on the current module design."
      },
      {
        "q": "How do I unstake from Aave's Safety Module?",
        "a": "Start the cooldown, wait for the cooldown period to finish, then redeem stkAAVE for AAVE within the redemption window. The cooldown is typically around ten days."
      },
      {
        "q": "Why is stkAAVE non-transferable?",
        "a": "The Safety Module stakes are locked to the module so they can be slashed; making the receipt non-transferable prevents holders from selling the risk just before a slashing vote."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "Aave health factor and liquidation threshold",
        "d": "How Aave's lending pools create the bad-debt risk the module covers."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How staked assets in the Safety Module count toward TVL."
      },
      {
        "h": "/qa/crypto-staking-curve-gauge-crv-boost.html",
        "t": "Curve gauges and CRV boost",
        "d": "Another vote-escrowed staking design compared with Aave's module."
      }
    ]
  },
  {
    "slug": "crypto-staking-lido-oracle-quorum-reporting",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Lido",
    "question": "How does Lido's oracle quorum report validator balances to the stETH contract?",
    "shortQ": "Lido uses a committee of nine independent oracles that each report the consensus-layer balances of Lido's validators, execution-layer rewards and withdrawal requests once per frame; when five of the nine submit the same report hash, the report is applied, stETH rebases and node operator rewards are distributed",
    "title": "How Lido's Oracles Report Validator Balances | AutoCat",
    "desc": "Lido's nine oracles report validator balances once per frame. A quorum of five identical reports is applied: stETH rebases, rewards are distributed and withdrawals finalize.",
    "keywords": "lido oracle, lido accounting oracle, lido oracle quorum 5 of 9, steth rebase, lido oracle report, hash consensus, lido validator balance",
    "lede": "stETH's daily rebase is not a market price; it is an accounting report from the beacon chain. Lido cannot read Ethereum's consensus layer directly, so a committee of oracles reports the balances. To avoid trusting a single reporter, the protocol requires a quorum of identical reports before it changes any balances.",
    "short": [
      {
        "b": "Nine oracles report balances.",
        "t": "Independent oracle daemons run by node operators submit a report once per frame, normally about once a day (225 epochs)."
      },
      {
        "b": "Five of nine must agree.",
        "t": "Oracles first submit the hash of their report; when five identical hashes are in, one submits the full report."
      },
      {
        "b": "The report triggers the rebase.",
        "t": "The contract applies the report: stETH balances adjust, node operator rewards are minted or distributed, and withdrawal requests finalize."
      }
    ],
    "blocks": [
      {
        "h": "The oracle committee and the daily frame",
        "p": [
          "Lido's oracle committee consists of nine independent oracle members, each running a daemon hosted by an established node operator and selected by the DAO. Reporting is organised in frames: normally 225 Ethereum consensus epochs, about 24 hours, each starting around 12:00 UTC. The frame has a reference slot; oracles read the beacon chain state at that slot and compute the protocol's balances.",
          "The report includes the total consensus-layer balance of Lido's validators (active and pending), the execution-layer rewards held in the protocol's vaults, the number of exited validators and withdrawal requests, and the validator count for the deposit queue. It must pass sanity checks before it can be applied."
        ],
        "table": {
          "head": [
            "Item",
            "Value"
          ],
          "rows": [
            [
              "Oracle committee",
              "9 independent members"
            ],
            [
              "Quorum",
              "5 identical reports (more than half)"
            ],
            [
              "Frame",
              "225 epochs, about 24 hours, starting near 12:00 UTC"
            ],
            [
              "Report contents",
              "CL balances, EL rewards, exited validators, withdrawal requests"
            ],
            [
              "Sanity checks",
              "Max APR 27%, max staked ETH decrease 5%"
            ],
            [
              "Effect",
              "stETH rebase, node operator rewards, withdrawal finalization"
            ]
          ]
        }
      },
      {
        "h": "From reported hash to rebase",
        "p": [
          "The oracle flow has three stages. Each oracle computes the report and submits its hash to the HashConsensus contract. When five identical hashes are submitted, consensus is reached and one oracle chosen by rotation submits the full report to the AccountingOracle. The AccountingOracle applies it through the Lido contract: the total pooled ether is updated, stETH shares are revalued (the rebase), node operator rewards are distributed and withdrawal requests are finalized.",
          "A sanity check protects the protocol from a bad report: the reported APR cannot exceed 27 percent, and the total staked amount cannot drop by more than 5 percent in one report. If a report fails the sanity checks it cannot be finalized, and the oracles must investigate. Oracles only report finalized epochs; if the beacon chain is not finalizing, no report is possible."
        ],
        "code": {
          "lines": [
            "# Lido oracle flow (AccountingOracle):",
            "#  1. frame starts; reference slot fixed",
            "#  2. each oracle submits report hash -> HashConsensus",
            "#  3. when 5 of 9 hashes match -> consensus reached",
            "#  4. one oracle submits the full report -> AccountingOracle",
            "#  5. sanity checks: APR <= 27%, total staked drop <= 5%",
            "#  6. Lido contract applies: totalPooledEther updated,",
            "#     stETH rebase, node operator rewards, withdrawals finalized",
            "#",
            "# if no quorum: no rebase that frame; next report covers the gap"
          ]
        }
      },
      {
        "h": "What happens when oracles fail",
        "p": [
          "If the oracles do not reach quorum, the daily report is skipped and the rebase does not happen that frame. The next successful report covers the whole period since the last report, so balances catch up. A delayed report does not change past rewards; it only delays when they are reflected.",
          "A prolonged failure is rare but the protocol has a bunker mode: if a report shows a large drop or the protocol's conditions are breached, Lido can enter a restricted mode where new deposits are paused. The oracle quorum and sanity checks are the safety mechanism that keeps a single faulty or malicious oracle from moving stETH balances."
        ],
        "ul": [
          "<b>Rebase follows the oracle report, not the price.</b> A missed report delays the rebase.",
          "<b>Five of nine agree.</b> No single oracle can change balances.",
          "<b>Sanity checks bound the report.</b> APR and staked drop limits protect the pool.",
          "<b>No finality, no report.</b> If Ethereum is not finalizing, the rebase waits."
        ],
        "warn": "A sudden stETH balance drop with no market news is usually a pending oracle update, not a loss. Check the Lido status page and the oracle report before reacting."
      }
    ],
    "faq": [
      {
        "q": "How many oracles does Lido use?",
        "a": "Nine independent oracle members with a quorum of five. Each submits a report hash, and five matching hashes let one oracle submit the full report to the AccountingOracle."
      },
      {
        "q": "How often does Lido report validator balances?",
        "a": "Normally once per frame, about 24 hours (225 epochs), starting around 12:00 UTC. A missed frame delays the rebase until the next successful report."
      },
      {
        "q": "What is the Lido oracle sanity check?",
        "a": "The report cannot claim an APR above 27 percent or a total staked ETH decrease above 5 percent in one report. A report failing these checks cannot be finalized."
      },
      {
        "q": "Why does stETH rebase only when the oracle reports?",
        "a": "stETH balances are shares in the protocol's pooled ether. The oracle report updates the total pooled ether with new validator rewards or penalties, and the rebase applies the new share value to every holder."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-lido-steth-withdrawal-queue-time.html",
        "t": "Lido stETH withdrawal queue time",
        "d": "How withdrawal requests are processed and finalized."
      },
      {
        "h": "/qa/crypto-lido-wsteth-unwrapping-rate.html",
        "t": "Lido wstETH unwrapping rate",
        "d": "How the wstETH exchange rate follows the oracle reports."
      },
      {
        "h": "/qa/crypto-staking-steth-rebase-vs-wsteth.html",
        "t": "stETH vs wstETH",
        "d": "Why the rebase changes one balance and not the other."
      }
    ]
  },
  {
    "slug": "crypto-staking-lrt-leverage-loop-liquidation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Restaking",
    "question": "What is a liquid restaking token (LRT) leverage loop, and how does it get liquidated?",
    "shortQ": "A leverage loop deposits ETH into a liquid restaking token, uses the LRT as collateral to borrow more ETH, and repeats; the position multiplies yield but also multiplies the loss if the LRT trades below its redemption value or the lending market's collateral factor moves, which can trigger liquidation",
    "title": "LRT Leverage Loops and Liquidation Risk | AutoCat",
    "desc": "An LRT leverage loop borrows ETH against a liquid restaking token and restakes again. It magnifies yield and risk; an LRT depeg or a lower collateral factor can trigger liquidation.",
    "keywords": "lrt leverage loop, liquid restaking token loop, eigenlayer loop liquidation, restaking leverage, lrt depeg, eeth ezeth leverage, looping health factor",
    "lede": "A liquid restaking token (LRT) represents restaked ETH and trades as an ERC-20. Because lending markets accept it as collateral, a holder can borrow ETH against it and restake the borrowed ETH into more LRT — a leverage loop. It is a way to amplify restaking yield, and a way to amplify liquidation risk.",
    "short": [
      {
        "b": "The loop borrows against itself.",
        "t": "Deposit ETH, mint an LRT, supply it as collateral, borrow ETH, mint more LRT, repeat."
      },
      {
        "b": "Yield multiplies and so does risk.",
        "t": "Leverage raises the restaking and staking yield on your own capital but also the loss on a depeg or slash."
      },
      {
        "b": "Liquidation comes from price and parameters.",
        "t": "If the LRT's market price falls, its collateral value falls; an oracle update or a change in the collateral factor can also move the health factor."
      }
    ],
    "blocks": [
      {
        "h": "How the loop works",
        "p": [
          "The user starts with ETH, deposits it into an LRT protocol and receives an LRT such as weETH or ezETH. They supply the LRT to a lending market (Aave, Morpho, Compound-style markets), borrow ETH against it at a loan-to-value ratio, deposit the borrowed ETH into the LRT protocol again, and repeat. With a 80 percent LTV and a 90 percent liquidation threshold, a few loops can bring the total LRT exposure to several times the original ETH.",
          "The position earns staking and restaking yield on the whole leveraged LRT balance while paying borrow interest on the debt. The net yield spreads the difference between the LRT yield and the borrow rate over the leverage. The risk is that the collateral (the LRT) and the debt (ETH) are correlated but not identical."
        ],
        "table": {
          "head": [
            "Item",
            "Effect of one loop"
          ],
          "rows": [
            [
              "LRT held (collateral)",
              "Grows by the LTV ratio each loop"
            ],
            [
              "ETH debt",
              "Grows by the borrowed amount"
            ],
            [
              "Net yield",
              "Amplified by leverage"
            ],
            [
              "Liquidation triggers",
              "LRT price drop, collateral factor cut, borrow rate spike"
            ],
            [
              "Exit",
              "Unwind loops by repaying debt and selling or redeeming LRT"
            ]
          ]
        }
      },
      {
        "h": "A worked example of the risk",
        "p": [
          "Suppose you supply 1 ETH worth of an LRT at an 80 percent LTV and borrow 0.8 ETH; you convert that to more LRT, supply it, and borrow 0.64 ETH, and so on. After several loops your total LRT exposure is roughly five times your starting ETH and your total debt is about four times. Your health factor starts comfortable while the LRT trades at par with ETH.",
          "If the LRT trades 5 percent below ETH, the collateral value falls by 5 percent on the whole leveraged position while the debt stays at face value. With high leverage that can push the health factor near 1. If the lending market's oracle reads the market price, liquidation can happen when the pool is thin and the LRT is already trading at a discount, which is the worst time to be liquidated."
        ],
        "code": {
          "lines": [
            "# simplified leverage loop (LTV = 0.8):",
            "#   iteration 1: deposit 1 ETH -> LRT 1 -> borrow 0.8 ETH",
            "#   iteration 2: deposit 0.8 ETH worth of LRT -> borrow 0.64 ETH",
            "#   total LRT exposure after loops ~= 1 + 0.8 + 0.64 + ... = 5 ETH",
            "#   total debt ~= 0.8 + 0.64 + ... = 4 ETH",
            "#",
            "# health factor ~ (collateral * liq_threshold) / debt",
            "#   LRT depeg of 5% cuts collateral by 5% of the whole position",
            "#   a lower collateral factor or oracle update can do the same",
            "#",
            "# unwind: repay debt, withdraw LRT, redeem or sell to repay the rest"
          ]
        }
      },
      {
        "h": "What to watch",
        "p": [
          "Watch the LRT's market price against its redemption value, the lending market's collateral factor and oracle source, and your health factor. A lending market that values the LRT at its market price will mark it down quickly during a depeg; one that uses an exchange rate may lag and then adjust in a step. Restaking slashing or a withdrawal queue on the LRT can turn a discount into something worse.",
          "Keep a buffer of health factor and avoid maximum leverage. A common safer layout keeps leverage moderate (one or two loops) and keeps some unstaked ETH to repay debt if needed. If the borrow rate rises above the LRT yield, the loop becomes negative carry and should be unwound."
        ],
        "ul": [
          "<b>Keep a health buffer.</b> High leverage leaves no room for a small depeg.",
          "<b>Check the oracle source.</b> Market-price oracles fall faster than exchange-rate oracles.",
          "<b>Watch the borrow rate.</b> If it exceeds the LRT yield, the loop loses money.",
          "<b>Have a repay plan.</b> Keep ETH or a stablecoin to pay down debt in a stress event."
        ],
        "warn": "A liquid staking or restaking token that trades at a discount can be liquidated against a market-price oracle even if its redemption value is intact. Do not run a leveraged loop without a plan for a depeg."
      }
    ],
    "faq": [
      {
        "q": "What is an LRT leverage loop?",
        "a": "A strategy that deposits a liquid restaking token as collateral, borrows ETH, restakes it into more LRT, and repeats. It magnifies restaking yield and liquidation risk."
      },
      {
        "q": "How does an LRT loop get liquidated?",
        "a": "When the LRT's value falls relative to the debt — from a price depeg, a slash, an oracle update or a lower collateral factor — the health factor drops below one and the lending market liquidates the collateral."
      },
      {
        "q": "Is looping safe at low leverage?",
        "a": "Lower leverage has a larger health buffer and is safer, but it still depends on the LRT's price and the lending oracle. Even a moderate loop can be liquidated in a sharp depeg."
      },
      {
        "q": "How do I unwind an LRT loop?",
        "a": "Repay part of the ETH debt, withdraw the corresponding LRT, redeem or sell the LRT for ETH, and repeat until the debt is zero. Each step costs gas and may hit slippage."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-aave-health-factor-liquidation-threshold.html",
        "t": "Aave health factor and liquidation threshold",
        "d": "How the lending market decides when a loop is liquidated."
      },
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "EigenLayer restaking 7-day escrow",
        "d": "Why restaked funds are locked for a delay after undelegating."
      },
      {
        "h": "/qa/crypto-staking-liquid-staking-token-depeg.html",
        "t": "Why liquid staking tokens trade below ETH",
        "d": "How a market discount becomes a liquidation trigger."
      }
    ]
  },
  {
    "slug": "crypto-staking-unbonding-cooldown-why-locked",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Staking · Unbonding",
    "question": "Why does unstaking leave my tokens locked for a cooldown or unbonding period?",
    "shortQ": "Staking protocols lock unstaked tokens to protect the network or the protocol: Ethereum exits go through a churn-limited queue after the validator stops attesting, restaking has a withdrawal delay to allow slashing, Cosmos has a 21-day unbonding period and Aave's Safety Module has a cooldown, so a quick exit is possible only by selling the liquid token at market",
    "title": "Why Unstaking Has an Unbonding or Cooldown Period | AutoCat",
    "desc": "Unstaking is locked for a cooldown or unbonding period because the protocol needs to protect against slashing, exits and fraud. Liquid staking tokens are the main way to exit instantly at market.",
    "keywords": "staking unbonding period, why unstaking takes days, cosmos 21 days unbonding, ethereum validator exit queue, aave cooldown, staking lockup, unstake cooldown why",
    "lede": "Almost every staking system makes you wait after you ask to unstake. The wait is not a bug: it gives the protocol time to verify that the staker did not break the rules, to process a limited number of exits and to prevent a rush for the door. The length differs widely by chain and protocol.",
    "short": [
      {
        "b": "The lock protects the protocol.",
        "t": "If stakers could exit instantly after misbehaving, slashing would be impossible; a delay keeps stake available for penalties."
      },
      {
        "b": "Exits are rate-limited.",
        "t": "Ethereum's validator exit queue and Cosmos's 21-day unbonding spread exits over time to keep the network stable."
      },
      {
        "b": "Liquid tokens bypass the wait at a price.",
        "t": "Selling an LST on a market gives instant liquidity, but the price can be below the redemption value."
      }
    ],
    "blocks": [
      {
        "h": "Why the lock exists",
        "p": [
          "Staking is a commitment: the stake can be penalised if the validator misbehaves. If an operator could unstake and move the funds the moment before a slash or an attack, the penalty would be unenforceable. The unbonding or cooldown period is the window in which the protocol can still slash the stake or resolve a dispute before the funds leave.",
          "The lock also protects network stability. If a large share of validators could exit at once, the chain could lose finality. Ethereum limits how much stake can enter or leave per epoch; Cosmos unbonds over a fixed period; Aave's Safety Module needs time to evaluate a governance slash. Each design picks a delay that balances these risks."
        ],
        "table": {
          "head": [
            "Protocol",
            "Unstake delay",
            "Why"
          ],
          "rows": [
            [
              "Ethereum validator",
              "Exit queue (churn-limited); withdrawal then processed",
              "Slashing window and exit churn limit"
            ],
            [
              "EigenLayer restaking",
              "About 7-day withdrawal delay",
              "Slashing window for AVSs"
            ],
            [
              "Cosmos Hub",
              "21-day unbonding period",
              "Slashing and security"
            ],
            [
              "Aave Safety Module",
              "Cooldown around 10 days, then redeem window",
              "Prevent exit before a slash vote"
            ],
            [
              "Rocket Pool minipool",
              "Depends on validator exit queue and protocol rules",
              "Ethereum exit and minipool lifecycle"
            ],
            [
              "Liquid staking token",
              "Instant sale on market; par redemption via queue",
              "Liquidity provider and withdrawal queue"
            ]
          ]
        }
      },
      {
        "h": "What the numbers are",
        "p": [
          "Ethereum's staking exit is governed by the consensus layer's churn limit: after requesting an exit, the validator joins a queue that processes up to a capped amount of stake per epoch (256 ETH per epoch after Pectra). Once exited, the stake enters the withdrawal sweep and is sent to the withdrawal address. The total wait depends on how many validators are exiting.",
          "Cosmos chains use a fixed unbonding period set by governance, 21 days on the Cosmos Hub. During that time the tokens are locked and earn no rewards. EigenLayer's withdrawal delay is about seven days. Aave's cooldown is around ten days with a redemption window after it. These are protocol parameters that can change by governance."
        ],
        "code": {
          "lines": [
            "# common unstake delays (check current governance values):",
            "#   Ethereum validator exit: queued, churn up to 256 ETH/epoch",
            "#   EigenLayer withdrawal: ~7 days",
            "#   Cosmos Hub unbonding: 21 days",
            "#   Aave Safety Module cooldown: ~10 days + redeem window",
            "",
            "# why churn matters:",
            "#   if 1,000,000 ETH is exiting at 256 ETH/epoch,",
            "#   the queue is ~3,906 epochs ~= 17 days (6.4 min/epoch)",
            "#   plus the withdrawal sweep time",
            "",
            "# liquid token exit: sell on DEX at market price (may be < par)"
          ]
        }
      },
      {
        "h": "How to exit faster",
        "p": [
          "The main fast exit is a liquid staking token: stETH, rETH or an LRT can be sold on a DEX or an exchange immediately, though the price reflects the market's view of the redemption timeline. For native staking there is no fast exit; pre-signed exit messages can start the exit, but the queue still applies.",
          "Some services offer instant unstake or buy your staked position at a discount. Read the discount and the counterparty risk. And plan ahead: if you know you will need the funds, exit early rather than waiting until the last day, because the queue length is unpredictable."
        ],
        "ul": [
          "<b>The lock is a security feature.</b> It allows slashing and protects finality.",
          "<b>Exit queues can be long.</b> Request early if you need the funds.",
          "<b>Liquid tokens exit instantly at market.</b> The discount is the cost of speed.",
          "<b>Parameters change by governance.</b> Check the current unbonding period on the protocol's docs."
        ],
        "warn": "An 'instant unstake' service that offers to pay you now for a staked position is taking the queue risk and a fee. Check the discount and who the counterparty is before accepting."
      }
    ],
    "faq": [
      {
        "q": "Why can't I unstake immediately?",
        "a": "The protocol needs the stake to remain slashable for a period and to limit how much leaves at once. The cooldown or unbonding period enforces both. A liquid staking token lets you sell the position instead, at market price."
      },
      {
        "q": "How long is the Cosmos unbonding period?",
        "a": "21 days on the Cosmos Hub, set by governance. Tokens are locked during unbonding and earn no rewards."
      },
      {
        "q": "How long does an Ethereum validator exit take?",
        "a": "It depends on the exit queue. The consensus layer processes up to 256 ETH of exits per epoch after Pectra, so the wait grows when many validators exit, then the withdrawal sweep sends the ETH to the withdrawal address."
      },
      {
        "q": "Do I earn rewards while unbonding?",
        "a": "On most protocols, no. Cosmos unbonding tokens earn no rewards, and an exited Ethereum validator stops earning when it stops attesting. Restaking rewards also stop during the withdrawal delay."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cosmos-staking-unbonding-21-days.html",
        "t": "Cosmos staking unbonding 21 days",
        "d": "Why ATOM unstaking is locked for 21 days."
      },
      {
        "h": "/qa/crypto-eth-validator-exit-queue-days.html",
        "t": "Ethereum validator exit queue",
        "d": "How the exit queue length is calculated."
      },
      {
        "h": "/qa/crypto-eigenlayer-restaking-7-day-escrow.html",
        "t": "EigenLayer restaking 7-day escrow",
        "d": "Why restaked funds wait before withdrawal."
      }
    ]
  },
  {
    "slug": "crypto-chain-cosmos-ibc-denom-trace",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Cosmos · IBC",
    "question": "How do I find the right IBC denom for a token on Cosmos, and what is a denom trace?",
    "shortQ": "An IBC denom is the receiving chain's identifier for a token that arrived over IBC, formed as ibc/ plus the SHA-256 of the path like transfer/channel-0/uatom; a denom trace looks up that hash to show the base denom and every channel hop, so you can confirm a token is the asset you expect and which channel to send it back on",
    "title": "Cosmos IBC Denoms and Denom Traces Explained | AutoCat",
    "desc": "An IBC denom is ibc/ plus a hash of the token's path and base denom. A denom trace reveals the base token and channel hops, so you can verify an asset and send it back.",
    "keywords": "cosmos ibc denom, denom trace, ibc hash sha256, ibc denom trace lookup, cosmos token ibc denom, gaiad query denom-traces, ibc transfer denom",
    "lede": "On a Cosmos chain a foreign token does not have a symbol like ATOM or USDC; it has an IBC denom that starts with ibc/ and a hash. That hash encodes the path the token took, so the same asset arriving through two routes has two different denoms. A denom trace is the lookup that decodes the hash back into its base token and hops.",
    "short": [
      {
        "b": "The denom encodes the path.",
        "t": "An IBC denom is ibc/ followed by the uppercase hex SHA-256 of the port, channel and base denom path."
      },
      {
        "b": "A denom trace decodes it.",
        "t": "The trace shows the base denom and the channel path so you know which token it is and where it came from."
      },
      {
        "b": "Different routes, different denoms.",
        "t": "A multi-hop token has a different hash from the direct one, and may be a different asset for pools."
      }
    ],
    "blocks": [
      {
        "h": "Why an IBC token is called ibc/…",
        "p": [
          "When a token crosses an IBC channel, the destination chain records it as a voucher denom. For a native token from the source chain, the denom path is the port and channel, then the base denom, for example <code>transfer/channel-0/uatom</code>. The receiving chain hashes that string and prefixes it with <code>ibc/</code>. The hash is what you see in the wallet and in liquidity pools.",
          "If the token arrives via a chain that itself received it over IBC, the path has more than one hop: <code>transfer/channel-141/transfer/channel-0/uatom</code>. That multi-hop denom is a different hash from the direct one, even for the same base token. Pools and apps treat the two as separate assets until a route or conversion connects them."
        ],
        "table": {
          "head": [
            "Term",
            "Example",
            "Meaning"
          ],
          "rows": [
            [
              "Base denom",
              "uatom",
              "The token on its origin chain"
            ],
            [
              "Path",
              "transfer/channel-0/uatom",
              "Port, channel and base denom"
            ],
            [
              "IBC denom",
              "ibc/27394FB0…5EB2",
              "Hashed path on the receiving chain"
            ],
            [
              "Multi-hop",
              "transfer/channel-141/transfer/channel-0/uatom",
              "A token that passed through another chain"
            ],
            [
              "Denom trace",
              "query result",
              "Decodes an ibc/ hash back to base denom and path"
            ]
          ]
        }
      },
      {
        "h": "Looking up a denom trace",
        "p": [
          "On a Cosmos node you query the bank or IBC transfer module for the denom trace of an <code>ibc/</code> hash. Explorers show the same information: the base token, the path and the channel to use to send it back. The return path is the same channels in reverse order.",
          "If you are sending a token to another chain, the wallet should use the canonical channel for that pair. Using a different channel produces a different IBC denom on the destination, which may not be the asset the destination's pools accept. Check the destination app's documentation for the channel ID it expects."
        ],
        "code": {
          "lines": [
            "# derive an IBC denom hash:",
            "#   path = 'transfer/channel-0/uatom'",
            "#   denom = 'ibc/' + UPPER(hex(SHA256(path)))",
            "#",
            "# lookup with gaiad:",
            "gaiad q ibc-transfer denom-traces --limit 100",
            "gaiad q ibc-transfer denom-trace <hash-or-ibc-denom>",
            "",
            "# to send it back, use the reverse path:",
            "#   source: destination chain, port transfer, channel matching the path",
            "#   receiver: address on the original chain"
          ]
        }
      },
      {
        "h": "Multi-hop tokens and fake denoms",
        "p": [
          "A token with a long path may be illiquid or not the asset you think. Before buying or lending an IBC denom, check the denom trace and the pool's liquidity. A multi-hop denom from a route that is no longer active can be hard to redeem; the channel could be closed if the counterparty chain halted or the connection expired.",
          "Anyone can create a token with a name and symbol resembling a known asset on a Cosmos chain. The IBC denom or the native denom id is the identity, not the ticker. Verify the denom against the issuing chain's documentation or a well-known explorer before trusting a pool."
        ],
        "ul": [
          "<b>Check the denom trace.</b> It tells you the base token and the path.",
          "<b>Use the canonical channel.</b> A different channel gives a different denom.",
          "<b>Multi-hop denoms are separate assets.</b> Check liquidity and redemption routes.",
          "<b>Trust the denom, not the symbol.</b> Fake tokens can share a ticker."
        ],
        "warn": "An IBC denom whose channel is closed or whose trace goes through a chain you do not recognize can be trapped. Check the trace before you buy or accept a transfer."
      }
    ],
    "faq": [
      {
        "q": "What is an IBC denom?",
        "a": "The identifier of a token that travelled over IBC on the receiving chain: ibc/ followed by the SHA-256 hash of the transfer path and base denom. It is how the chain tracks the voucher."
      },
      {
        "q": "What is a denom trace?",
        "a": "The decoded form of an IBC denom: the base denom and the sequence of port and channel hops the token took. It tells you the token's origin and which channels to use to send it back."
      },
      {
        "q": "Why do I see two different ibc/ tokens for the same coin?",
        "a": "They arrived over different channel paths. Each path hashes to a different denom, so the chain treats them as different assets until a route connects them."
      },
      {
        "q": "How do I send an IBC token back to its original chain?",
        "a": "Use the reverse of its path: send it from the current chain over the channel listed in the denom trace to your address on the original chain. The destination unlocks the original token."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cosmos-ibc-timeout-refund.html",
        "t": "Cosmos IBC timeout refund",
        "d": "How a timed-out transfer returns the tokens."
      },
      {
        "h": "/qa/crypto-dydx-v4-usdc-ibc-deposit.html",
        "t": "dYdX v4 USDC IBC deposit",
        "d": "Why the channel and denom matter for a USDC deposit."
      },
      {
        "h": "/qa/crypto-bridge-ibc-channel-transfer-route.html",
        "t": "Cosmos IBC channels and transfers",
        "d": "How channels, relayers and packets move a token."
      }
    ]
  },
  {
    "slug": "crypto-chain-cosmos-redelegation-lock",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Cosmos · Staking",
    "question": "How does Cosmos redelegation work, and why are redelegated tokens locked?",
    "shortQ": "In Cosmos you can redelegate a delegation from one validator to another instantly and keep earning rewards, but the redelegated tokens are locked for the unbonding period, 21 days on the Cosmos Hub, and cannot be moved again until it ends, which prevents rapid validator hopping",
    "title": "Cosmos Redelegation and Its 21-Day Lock | AutoCat",
    "desc": "Cosmos redelegation moves a delegation to a new validator instantly while keeping rewards, but those tokens are locked for the unbonding period and cannot be redelegated again until it ends.",
    "keywords": "cosmos redelegation, redelegate atom, redelegation lock 21 days, cosmos staking validator change, unbonding period relock, cosmoshub redelegate, redelegate to same validator",
    "lede": "Changing validators in Cosmos does not have to mean unbonding and waiting. A redelegation moves the stake directly from one validator to another in one transaction and keeps the rewards flowing. The catch is a lock: the moved tokens cannot be redelegated again or unbonded until the original unbonding period has passed.",
    "short": [
      {
        "b": "Redelegation is instant and keeps rewards.",
        "t": "The delegation moves to a new validator in one transaction without an unbonding gap."
      },
      {
        "b": "The moved tokens are locked.",
        "t": "Redelegated tokens cannot be moved again for the unbonding period, 21 days on the Cosmos Hub."
      },
      {
        "b": "The lock prevents hopping.",
        "t": "Without it, delegators could chase short-term validator payouts or dodge slashing with no delay."
      }
    ],
    "blocks": [
      {
        "h": "Redelegate vs unbond and rebond",
        "p": [
          "The alternative to redelegation is unbonding and then bonding again to a different validator. Unbonding takes the full 21-day unbonding period during which the tokens earn no rewards; then you can bond to the new validator. Redelegation skips the gap: the stake is reassigned immediately and keeps earning.",
          "The redelegation is recorded as an entry with a completion time. While that entry is active, the redelegated amount is locked: you cannot redelegate it again or unbond it until the completion time passes. You can still redelegate other, older delegations to the same or another validator. After the lock expires, the stake is treated like any other delegation."
        ],
        "table": {
          "head": [
            "Action",
            "Rewards during move",
            "Lock after"
          ],
          "rows": [
            [
              "Redelegate to another validator",
              "Continue",
              "Unbonding period (21 days on Cosmos Hub)"
            ],
            [
              "Unbond then rebond",
              "Stop during unbonding",
              "21 days unbonding, then free"
            ],
            [
              "Redelegate again before lock ends",
              "Not allowed",
              "Locked until completion time"
            ],
            [
              "Redelegate to the original validator",
              "Not immediately allowed",
              "Restricted by the redelegation rules"
            ],
            [
              "Bond more to the same validator",
              "Continue",
              "New delegation is not locked by the redelegation"
            ]
          ]
        }
      },
      {
        "h": "The lock and its limits",
        "p": [
          "The unbonding period is a chain parameter set by governance, 21 days on the Cosmos Hub. The lock on a redelegation lasts exactly that period from the time of the redelegation, after which the tokens become free. If you redelegate small pieces at different times, each piece carries its own completion time.",
          "The Cosmos SDK also blocks a redelegation back to the validator you just left until the lock on that original redelegation expires, which prevents a loop of redelegations from bypassing the lock. For validator operators or large delegators, this means a change of validator is a real commitment for at least the unbonding period."
        ],
        "code": {
          "lines": [
            "# redelegation transaction (gaiad):",
            "gaiad tx staking redelegate <src_valoper> <dst_valoper> 1000000uatom \\",
            "  --from <delegator> --chain-id cosmoshub-4 --gas auto",
            "",
            "# check redelegations and completion times:",
            "gaiad q staking redelegations <delegator>",
            "# each entry shows creation_height and completion_time",
            "",
            "# unbonding period (Cosmos Hub): 21 days",
            "# redelegated amount locked until completion_time"
          ]
        }
      },
      {
        "h": "What to check before redelegating",
        "p": [
          "Check the new validator's commission, uptime and slashing history. A redelegation to a validator that is later slashed exposes the redelegated stake during the lock window, and you cannot move it out until the completion time. Some delegators keep delegations split across validators so that a portion of stake is always free to move.",
          "Also check that the validator is not jailed or inactive. A delegation to a jailed validator stops earning until it is unjailed. And remember that the tax and accounting treatment of staking rewards continues; redelegation itself is not a taxable disposal in most jurisdictions, but check local rules."
        ],
        "ul": [
          "<b>Redelegation keeps rewards, but locks the tokens.</b> The lock matches the unbonding period.",
          "<b>Do not move the locked amount again.</b> The chain rejects it until completion.",
          "<b>Check the validator's uptime and commission.</b> You cannot leave quickly after a slash.",
          "<b>Split delegations.</b> Keep some stake outside a lock so you can react to a validator issue."
        ],
        "warn": "A validator that promises an unusually high APR may be taking more risk (for example high commission change or slashing exposure). While your redelegated stake is locked you cannot move it if the validator misbehaves."
      }
    ],
    "faq": [
      {
        "q": "What is Cosmos redelegation?",
        "a": "Moving a staking delegation from one validator to another in one transaction without unbonding. Rewards continue during the move, but the moved amount is locked for the unbonding period."
      },
      {
        "q": "How long is redelegated stake locked?",
        "a": "For the unbonding period of the chain, which is 21 days on the Cosmos Hub. The lock starts at the redelegation and shows as a completion time in the staking query."
      },
      {
        "q": "Can I redelegate back to the same validator?",
        "a": "Not until the lock from the original redelegation expires. The Cosmos SDK blocks a redelegation to the validator you left while that entry is still active."
      },
      {
        "q": "Does redelegation cost a fee?",
        "a": "Yes, a standard transaction fee in the chain's native token. There is no unbonding gap, so the rewards lost are minimal compared with unbonding and rebonding."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-cosmos-staking-unbonding-21-days.html",
        "t": "Cosmos staking unbonding 21 days",
        "d": "Why unbonding ATOM takes 21 days and what it pays."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How delegated and locked stake is counted in TVL."
      },
      {
        "h": "/qa/crypto-staking-unbonding-cooldown-why-locked.html",
        "t": "Why unstaking has an unbonding period",
        "d": "The security reasons behind staking locks across chains."
      }
    ]
  },
  {
    "slug": "crypto-chain-polkadot-nominator-unbonding-28-days",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Polkadot · Staking",
    "question": "How does Polkadot nominator staking work, and why is the unbonding period 28 days?",
    "shortQ": "A Polkadot nominator bonds DOT and selects up to 16 validators to nominate; rewards are shared based on the validator's performance, and after unbonding the tokens stay locked for 28 days, a delay that protects the network against long-range attacks and gives slashing time to settle",
    "title": "Polkadot Nominator Staking and 28-Day Unbonding | AutoCat",
    "desc": "A Polkadot nominator bonds DOT, selects validators and earns rewards. Unbonding takes 28 days, and the minimum bond and active nomination set change with the election.",
    "keywords": "polkadot nominator staking, polkadot unbonding 28 days, dot staking reward, polkadot 16 nominators, polkadot nomination pool, minimum active stake polkadot, bond dot unbond",
    "lede": "Polkadot uses nominated proof of stake: DOT holders who do not run validators can nominate up to 16 validators and share the rewards of the ones that get elected. Staking is subject to a dynamic minimum and to slashing for validator misbehaviour, and unbonding carries a 28-day lock.",
    "short": [
      {
        "b": "Nominators back validators.",
        "t": "You bond DOT and nominate up to 16 validators; the ones elected to the active set share rewards with their nominators."
      },
      {
        "b": "The minimum is dynamic.",
        "t": "The minimum active stake and minimum bond adjust with the election and governance; nomination pools lower the entry amount."
      },
      {
        "b": "Unbonding takes 28 days.",
        "t": "After unbonding, DOT is locked for 28 days (28 eras) before it is transferable."
      }
    ],
    "blocks": [
      {
        "h": "Nominating and the validator set",
        "p": [
          "A nominator bonds DOT (the bond can be set as part of staking) and submits a list of up to 16 validators. Each era (about 24 hours) the network runs the election and chooses the active validator set that maximises total stake; nominators whose nominated validators are elected earn a share of those validators' rewards, minus the validators' commission.",
          "If a nominator's stake is below the minimum active stake threshold for the election, the nomination may not earn rewards. The threshold changes with total stake and the election. This is why many small holders use nomination pools, which pool DOT and let the pool operator nominate, lowering the practical minimum.",
          "Validators that misbehave can be slashed, and nominators backing them share the slash proportionally. A validator that is offline or equivocates is also chilled (removed from the active set), earning nothing while chilled."
        ],
        "table": {
          "head": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "Nominations per nominator",
              "Up to 16 validators"
            ],
            [
              "Era",
              "About 24 hours"
            ],
            [
              "Unbonding period",
              "28 days (28 eras)"
            ],
            [
              "Minimum bond",
              "Dynamic; lowered for nomination pools"
            ],
            [
              "Rewards",
              "From elected validators, minus commission"
            ],
            [
              "Slashing",
              "Shared proportional to stake for validator offences"
            ],
            [
              "Chilling",
              "Validator removed from active set; no rewards"
            ]
          ]
        }
      },
      {
        "h": "Unbonding and the 28-day lock",
        "p": [
          "To exit staking you unbond: the DOT enters an unbonding queue and is locked for 28 days. During that time it earns no staking rewards and cannot be transferred. After the period, the DOT is free. The lock exists so that slashing can be applied to offences discovered after the fact and to protect the network against long-range attacks where an old set of keys could rewrite history.",
          "The 28 days is not the only delay. If you are unbonding because a validator is slashed or chilled, the slash is applied at the time of the offence; unbonding later does not avoid it. If you move your nomination to a new validator, the next election includes the change, usually the next era."
        ],
        "code": {
          "lines": [
            "# polkadot-js / tx tools flow (conceptual):",
            "#   staking.bond(controller, value, payee)",
            "#   staking.nominate([validator stash addresses...])",
            "#   staking.unbond(value)",
            "#   staking.withdrawUnbonded(num_slashing_spans) after 28 days",
            "#",
            "# era ~= 24 hours on Polkadot",
            "# unbonding period = 28 eras = 28 days",
            "# epoch/era parameters can change by governance"
          ]
        }
      },
      {
        "h": "What changes and what to watch",
        "p": [
          "Polkadot staking has been reformed several times: the minimum active stake, the number of validators, the reward curve and the election algorithm change with governance. Nomination pools were introduced to make staking accessible with small amounts, and more recent changes adjusted pool minimums and the validator set. Check the current Polkadot staking documentation before bonding.",
          "Watch validator commission changes: a validator can raise its commission after you nominate it, reducing your rewards. Spread nominations across several validators with good uptime and reasonable commission. Remember that a validator in the active set but with low stake can still be elected and underperform."
        ],
        "ul": [
          "<b>Nominate several validators.</b> Up to 16; spread the risk of a chilled or slashed validator.",
          "<b>Check the minimum active stake.</b> Below it your nomination may not earn.",
          "<b>Unbonding is 28 days with no rewards.</b> Plan exits in advance.",
          "<b>Watch commission changes.</b> A validator can raise its cut after you nominate."
        ],
        "warn": "A validator or a 'staking service' that promises a fixed DOT return above the network rate is not describing nominated proof of stake. Rewards depend on the elected set and validator performance."
      }
    ],
    "faq": [
      {
        "q": "How many validators can a Polkadot nominator choose?",
        "a": "Up to 16 validators. The election selects the active set by total stake, and nominators whose validators are elected earn rewards from those validators."
      },
      {
        "q": "Why is Polkadot unbonding 28 days?",
        "a": "The 28-day lock (28 eras of about 24 hours) gives the network time to detect and slash offences and protects against long-range attacks. Unbonded DOT earns no rewards during the wait."
      },
      {
        "q": "What is the minimum DOT to stake on Polkadot?",
        "a": "The minimum bond and the minimum active stake change with the election and governance. Nomination pools let smaller holders participate with lower amounts; check the current values."
      },
      {
        "q": "Can my DOT be slashed as a nominator?",
        "a": "Yes, if a validator you nominate is slashed for a protocol offence, your stake backing it is slashed proportionally. Choose validators with a good track record and avoid putting all stake behind one validator."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How bonded and nomination pool stake count toward TVL."
      },
      {
        "h": "/qa/crypto-chain-polkadot-crowdloan-unlock-claim.html",
        "t": "Polkadot crowdloan unlock",
        "d": "How crowdloan participants claim DOT back after the lease."
      },
      {
        "h": "/qa/crypto-staking-unbonding-cooldown-why-locked.html",
        "t": "Why unstaking has an unbonding period",
        "d": "The security reasons behind staking locks."
      }
    ]
  },
  {
    "slug": "crypto-chain-polkadot-crowdloan-unlock-claim",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Polkadot · Crowdloans",
    "question": "How do I claim my DOT back from a Polkadot crowdloan after the lease ends?",
    "shortQ": "Polkadot parachain crowdloan contributions were locked for the parachain's lease, up to 96 weeks; when the lease ends and the crowdloan's retirement is processed, contributors claim their DOT back through the crowdloan pallet or a wallet that supports it, while project rewards are usually distributed separately",
    "title": "Claiming Polkadot Crowdloan Contributions After Unlock | AutoCat",
    "desc": "Polkadot crowdloan contributions were locked for the parachain lease, up to 96 weeks. After the lease ends, contributors claim their DOT through the crowdloan pallet or a supporting wallet.",
    "keywords": "polkadot crowdloan unlock, claim crowdloan dot, polkadot parachain lease end, crowdloan retirement, polkadot crowdloan refund, dot crowdloan claim, polkadot auctions",
    "lede": "Parachain slots on Polkadot were won through auctions where projects borrowed DOT from supporters as crowdloans. Supporters' DOT was locked for the lease period, up to 96 weeks. When the lease finishes, the crowdloan is retired and contributors can claim their DOT back — usually through the same wallet they contributed with.",
    "short": [
      {
        "b": "DOT was locked for the lease.",
        "t": "A crowdloan contribution was locked for the parachain's lease, which could be up to 96 weeks (two years)."
      },
      {
        "b": "Claim after the lease retires.",
        "t": "When the lease ends, the crowdloan can be retired and contributors claim their DOT back via the crowdloan pallet."
      },
      {
        "b": "Project rewards are separate.",
        "t": "Token or reward distributions from the parachain project were handled by the project, not by the crowdloan pallet."
      }
    ],
    "blocks": [
      {
        "h": "How crowdloans locked DOT",
        "p": [
          "In a Polkadot parachain auction a project needed DOT to bid for a slot. A crowdloan let supporters contribute DOT to the project's campaign; the contributed DOT was locked on Polkadot for the lease duration (in the first auctions, slots were leased for up to 96 weeks in two-year terms). The project did not take custody of the DOT; the relay chain locked it under the crowdloan pallet.",
          "If the project won the auction, the DOT stayed locked for the lease. If it did not win, the contributions were released and could be claimed after the campaign ended. When the lease expires, the crowdloan enters a retirement process and the contributions become claimable again."
        ],
        "table": {
          "head": [
            "Stage",
            "What happens to DOT"
          ],
          "rows": [
            [
              "Contribution",
              "DOT locked in the crowdloan pallet for the campaign"
            ],
            [
              "Campaign lost",
              "Contributions unlocked and claimable"
            ],
            [
              "Campaign won",
              "DOT locked for the lease (up to 96 weeks)"
            ],
            [
              "Lease ends",
              "Crowdloan retired; contributions claimable"
            ],
            [
              "Rewards",
              "Distributed separately by the project"
            ]
          ]
        }
      },
      {
        "h": "Claiming after the lease",
        "p": [
          "When the lease ends, the crowdloan's retirement removes the lock. Contributors claim from the crowdloans pallet: in Polkadot-JS the Crowdloan section shows the campaign, your contribution and a claim or refund button; wallets that supported crowdloan contributions, such as Talisman or SubWallet, also show a claimable balance. The claim transaction is free or costs a standard fee; the DOT is returned to the account you contributed from.",
          "If you contributed through a centralized exchange or a staking service, check that service's process — they contributed on your behalf and will handle the return. If you contributed from a hardware wallet or a Polkadot-JS account you no longer have access to, recovery needs the seed; without it the claim cannot be signed."
        ],
        "code": {
          "lines": [
            "# claim from the crowdloan pallet (Polkadot-JS examples):",
            "#   crowdloan.claim(para_id, [prev_contribution_index...])",
            "#   (indexes are the ones listed for your account in the crowdloan)",
            "#",
            "# find your campaigns:",
            "#   Polkadot-JS -> Network -> Crowdloans -> your account",
            "#   or Talisman / SubWallet -> Crowdloans",
            "#",
            "# the claimed DOT returns to the contributor's account",
            "# if you contributed via an exchange, follow that exchange's announcement"
          ]
        }
      },
      {
        "h": "Rewards and common problems",
        "p": [
          "Project rewards — parachain tokens or other incentives promised for contributing — are not part of the crowdloan pallet. Each project distributes them under its own terms, often through a claim site or a mapping of contributors. A project may change its distribution plan or delay it; the DOT refund is separate and comes from the relay chain.",
          "Common problems: the campaign is not yet retired (the lease is still active), the contributor now uses a different account, or the claim index array is incomplete. Polkadot-JS shows the indexes for the account; claiming one index does not always claim all, so check the list. If the project is not running or its parachain was deregistered, the relay-chain refund still applies once the lease ends."
        ],
        "ul": [
          "<b>Distinguish DOT refund from project rewards.</b> They come from different places.",
          "<b>Use the same account you contributed from.</b> The contribution is tied to that account.",
          "<b>Check the claim indexes.</b> Polkadot-JS lists all of them.",
          "<b>Exchange contributors follow the exchange.</b> You cannot claim directly if the exchange contributed."
        ],
        "warn": "A website asking you to sign a transaction or enter your seed phrase to claim a Polkadot crowdloan refund is phishing. Refunds are claimed in the crowdloan pallet or a wallet, never on a third-party site with your seed."
      }
    ],
    "faq": [
      {
        "q": "When can I claim my Polkadot crowdloan DOT back?",
        "a": "After the parachain lease ends and the crowdloan is retired. If your project lost the auction, contributions were claimable after the campaign ended."
      },
      {
        "q": "How long were Polkadot crowdloan contributions locked?",
        "a": "For the leased slot, which could be up to 96 weeks (two years) in the first Polkadot auctions. The lock is on the relay chain, not with the project."
      },
      {
        "q": "Do I also get project rewards when I claim the refund?",
        "a": "Not necessarily. Project rewards are distributed separately by the project, often through its own claim site. The crowdloan pallet refunds only the DOT contribution."
      },
      {
        "q": "Where do I claim the refund?",
        "a": "In the crowdloan pallet via Polkadot-JS, or in a wallet that supports Polkadot crowdloans such as Talisman or SubWallet. Your DOT returns to the contributing account."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How locked crowdloan DOT counts toward TVL."
      },
      {
        "h": "/qa/crypto-chain-polkadot-nominator-unbonding-28-days.html",
        "t": "Polkadot nominator staking",
        "d": "Normal nominator staking and its 28-day unbonding."
      },
      {
        "h": "/qa/crypto-staking-unbonding-cooldown-why-locked.html",
        "t": "Why unstaking has an unbonding period",
        "d": "Why staking protocols lock funds after an exit request."
      }
    ]
  },
  {
    "slug": "crypto-chain-cardano-staking-delegation",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Cardano · Staking",
    "question": "How does Cardano staking delegation work, and why does it take several epochs for rewards?",
    "shortQ": "Cardano holders delegate ADA to a stake pool without locking it: the ADA stays in the wallet and can be spent at any time, and rewards start after two epochs and are paid every epoch, about five days, based on the pool's performance and the stake snapshot",
    "title": "Cardano Staking Delegation and Epoch Rewards | AutoCat",
    "desc": "Cardano staking delegates ADA to a pool without locking the coins. Rewards begin after two five-day epochs and depend on the pool's blocks and the stake snapshot taken each epoch.",
    "keywords": "cardano staking delegation, cardano epoch 5 days, ada staking rewards delay, cardano stake pool, delegate ada wallet, cardano staking no lockup, cardano rewards 15-20 days",
    "lede": "Cardano's proof-of-stake is unusual in that staking does not lock your coins. You delegate the voting and block-production rights of your ADA to a stake pool; the ADA stays spendable. Rewards arrive every epoch, but there is a delay of a couple of epochs before a new delegation starts earning, because the network takes snapshots of the stake.",
    "short": [
      {
        "b": "Delegation does not lock ADA.",
        "t": "Your ADA stays in your wallet and can be moved or spent; the pool gets the rights attached to the stake."
      },
      {
        "b": "Rewards follow stake snapshots.",
        "t": "Each epoch snapshots the stake; a new delegation is reflected after about two epochs before it earns."
      },
      {
        "b": "Rewards are paid every epoch.",
        "t": "An epoch is about five days; rewards from blocks the pool produces are distributed based on stake and pool parameters."
      }
    ],
    "blocks": [
      {
        "h": "Delegation without lockup",
        "p": [
          "A Cardano wallet has a staking key and a payment key. Delegating registers the staking key as delegated to a pool's stake credential. Your ADA remains in your payment addresses and is spendable immediately; there is no unbonding period. If you spend the ADA, the delegation stays with the remaining balance and stake credential.",
          "The pool operator runs block-producing servers, sets a fixed fee and a margin, and pledges some of its own ADA. Rewards are shared with delegators proportional to stake after the fixed fee and margin. Delegators take no direct slashing risk on Cardano — there is no slashing for delegators — but a pool that produces few blocks earns little."
        ],
        "table": {
          "head": [
            "Item",
            "Cardano"
          ],
          "rows": [
            [
              "Lockup",
              "None: ADA stays spendable"
            ],
            [
              "Epoch length",
              "About 5 days"
            ],
            [
              "First reward delay",
              "About 2 epochs after delegation (15-20 days)"
            ],
            [
              "Reward frequency",
              "Every epoch after that"
            ],
            [
              "Pool fee",
              "Fixed fee + margin set by the operator"
            ],
            [
              "Slashing",
              "None for delegators"
            ],
            [
              "Minimum delegation",
              "No protocol minimum; the wallet needs enough for the staking key deposit (about 2 ADA)"
            ]
          ]
        }
      },
      {
        "h": "The two-epoch delay and stake snapshots",
        "p": [
          "At the start of each epoch the ledger takes a snapshot of the stake distribution. A delegation change made during epoch N is included in the snapshot for epoch N+1, and the pool's blocks in epoch N+1 are rewarded based on that snapshot; the rewards are then distributed at the start of epoch N+2 (or later depending on the ledger). In practice, a new delegation sees its first rewards after about two epochs, roughly 15 days.",
          "The same snapshot logic means that moving your delegation does not instantly change your rewards; it takes effect after the snapshots. Reward amounts depend on the pool's block production in the epoch, the total stake in the pool, the fixed fee and the margin. A small pool with low stake produces fewer blocks but can offer a higher margin."
        ],
        "code": {
          "lines": [
            "# epoch timeline (~5 days per epoch):",
            "#   epoch N:   delegate to pool P",
            "#   snapshot:  stake distribution for epoch N+1 includes your delegation",
            "#   epoch N+1: pool P produces blocks with that stake",
            "#   epoch N+2: rewards for epoch N+1 are calculated and distributed",
            "#",
            "# practical: first rewards ~15-20 days after delegation",
            "# staking key deposit: ~2 ADA refundable when you deregister",
            "# no unbonding period, ADA remains spendable"
          ]
        }
      },
      {
        "h": "Choosing a pool and what can go wrong",
        "p": [
          "Choose a pool with steady block production, a reasonable fixed fee and margin, and good uptime. A pool that becomes saturated (more than the saturation point, about 0.3 percent of total stake historically, now a parameter) earns reduced rewards for delegators, so very large pools are not always best. Multi-pool operators and single-pool operators both exist.",
          "Common problems: the wallet shows a delegation but rewards take longer than expected because of the epoch snapshots; the pool has low stake and produces blocks rarely, so rewards are lumpy; or the wallet's staking key deposit is not understood. If you move ADA out of the wallet, delegation remains attached to the stake credential in the wallet, not to individual addresses."
        ],
        "ul": [
          "<b>No lockup: ADA stays liquid.</b> You can spend it while delegated.",
          "<b>Expect 15-20 days for first rewards.</b> Snapshots and epochs cause the delay.",
          "<b>Check pool saturation and fees.</b> Oversaturated pools earn less per ADA.",
          "<b>Keep the staking key deposit in mind.</b> About 2 ADA is refundable on deregistration."
        ],
        "warn": "A 'Cardano staking' service that asks you to send ADA to an address or lock it is not Cardano delegation. Native delegation is done from your own wallet with your own keys and never requires sending ADA away."
      }
    ],
    "faq": [
      {
        "q": "Does Cardano staking lock my ADA?",
        "a": "No. Cardano delegation keeps your ADA in your wallet and spendable. There is no unbonding period; you can move or spend the ADA at any time while the stake credential stays delegated."
      },
      {
        "q": "Why are my Cardano staking rewards not showing yet?",
        "a": "Rewards start after the stake snapshot includes your delegation, about two epochs (15 to 20 days) after you delegate. After that, rewards are distributed each epoch."
      },
      {
        "q": "How long is a Cardano epoch?",
        "a": "About five days (currently 432,000 slots of one second each, roughly five days). Reward timing and snapshot delays are counted in epochs."
      },
      {
        "q": "Can my Cardano delegation be slashed?",
        "a": "No. Cardano does not slash delegators. A pool that performs poorly simply produces fewer blocks and earns lower rewards for its delegators."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How delegated ADA is counted in TVL."
      },
      {
        "h": "/qa/crypto-chain-cardano-min-ada-utxo.html",
        "t": "Cardano min-ADA UTXO rule",
        "d": "Why every Cardano output needs a minimum amount of ADA."
      },
      {
        "h": "/qa/crypto-staking-unbonding-cooldown-why-locked.html",
        "t": "Why unstaking has an unbonding period",
        "d": "How staking locks differ between chains."
      }
    ]
  },
  {
    "slug": "crypto-chain-cardano-min-ada-utxo",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Cardano · UTXOs",
    "question": "Why does every Cardano output need a minimum amount of ADA?",
    "shortQ": "Cardano's ledger requires every UTXO to carry enough ADA to cover the cost of storing it on chain; the minimum is roughly one ADA for a plain address and grows with the size of the output, so a transaction that would create a smaller output is rejected or the wallet adds ADA to it",
    "title": "Cardano Min-ADA UTXO Rule Explained | AutoCat",
    "desc": "Every Cardano UTXO must hold a minimum amount of ADA to cover storage cost, about one ADA for a plain output and more with tokens. Wallets enforce the min-ADA rule on every output.",
    "keywords": "cardano min ada, min utxo rule cardano, cardano minimum output ada, cardano native tokens min ada, cardano dust utxo, cardano wallet min ada, ledger min utxo",
    "lede": "On Bitcoin and Ethereum there is a dust limit or gas cost, but the ledger does not demand a balance in every output. Cardano does: each UTXO must carry enough ADA to pay for the bytes it occupies on chain. That is the min-ADA rule, and it affects every transfer, every token output and every consolidation.",
    "short": [
      {
        "b": "Each UTXO pays for its own storage.",
        "t": "The minimum is roughly one ADA for a plain address output, plus more for larger outputs or native tokens."
      },
      {
        "b": "Wallets enforce it on every output.",
        "t": "A transaction that would create an output below the minimum is rejected or adjusted by the wallet."
      },
      {
        "b": "It matters most with tokens.",
        "t": "Sending a small amount of a native token still requires the minimum ADA in that output, and multiple token UTXOs need it in each."
      }
    ],
    "blocks": [
      {
        "h": "Why Cardano needs a minimum",
        "p": [
          "In an account model, a balance lives in a contract's storage and the cost is shared. In Cardano's eUTxO model, each output is a separate UTXO stored in the ledger, and an attacker could fill the chain with tiny outputs if they were free. The min-ADA rule makes each output pay its own storage cost, in the spirit of Bitcoin's dust limit but as a protocol rule on the value.",
          "The minimum is computed from the size of the output in bytes and a ledger parameter. The current formula is roughly a constant plus a per-byte cost, which works out to about 1 ADA for a plain address output with no tokens and increases with tokens, scripts and metadata that add bytes. With the Conway ledger era the formula is the same concept with current parameters."
        ],
        "table": {
          "head": [
            "Output type",
            "Approximate minimum ADA",
            "Why"
          ],
          "rows": [
            [
              "Plain address output",
              "About 1 ADA",
              "Fixed cost plus per-byte cost for an empty output"
            ],
            [
              "Native token output",
              "More than 1 ADA (depends on token size)",
              "Token entries add bytes"
            ],
            [
              "Script-locked output",
              "More",
              "Script hash and datum add bytes"
            ],
            [
              "Datum-heavy output",
              "More",
              "Datum bytes increase the size"
            ],
            [
              "Change output",
              "Must also meet the minimum",
              "Wallets add ADA or drop small change"
            ]
          ]
        }
      },
      {
        "h": "How the minimum is computed",
        "p": [
          "The ledger formula in the Alonzo/Babbage era is often written as <code>minADA = coinPerUTxOWord * (160 + size_of_output_in_words)</code> or the equivalent per-byte formula. A plain address output is about 1 ADA; adding native assets, datums or scripts increases the byte size and therefore the minimum. The exact parameters depend on the current protocol parameters set by governance.",
          "Wallets calculate the minimum for each output they build. If you try to send a small amount of ADA that would leave a change output below the minimum, the wallet either adds it to the fee or to the recipient output, or refuses. When you send native tokens, the wallet attaches the required minimum ADA to the token output."
        ],
        "code": {
          "lines": [
            "# concept (parameters change by ledger era):",
            "#   minADA(output) ~= coinsPerUTxOByte * size_in_bytes(output)",
            "#   plain payment address output ~= 1 ADA",
            "#   native asset entry adds bytes -> higher min",
            "#   datum / script ref adds bytes -> higher min",
            "#",
            "# wallet behaviour:",
            "#   - you send 0.5 ADA -> rejected or adjusted if below min",
            "#   - you send 1 USDA token -> output carries token + >= min ADA",
            "#   - change below min is added to fee or dropped",
            "",
            "# cardano-cli computes min-ada for a transaction body"
          ]
        }
      },
      {
        "h": "Practical effects for tokens and consolidations",
        "p": [
          "If you have many small native-token UTXOs, each one must carry its own minimum ADA, so the ADA requirement scales with the number of token UTXOs. Consolidating them into one output frees the extra ADA that was locked as minimums, which is useful when ADA is needed elsewhere. A DEX swap often sends a token output to your wallet and a separate ADA change output, both meeting the minimum.",
          "Sending a native token to an exchange or another wallet must include enough ADA with it. If the receiving wallet is a script or a DApp, it may require a datum or a higher minimum; check the app's instructions. And when you send ADA out of a wallet, remember that you cannot empty it below the minimum needed for the change and fee."
        ],
        "ul": [
          "<b>Every output needs its own minimum ADA.</b> Including change and token outputs.",
          "<b>Token UTXOs lock extra ADA.</b> Consolidating them frees the minimum.",
          "<b>Wallets enforce the rule.</b> A below-minimum output is rejected or adjusted.",
          "<b>Check DApp requirements.</b> Scripts and datums can raise the minimum."
        ],
        "warn": "A wallet showing a smaller spendable ADA balance than you expected may be holding ADA as min-ADA in token UTXOs or as the ~2 ADA staking key deposit. Neither is lost; check the UTXO list."
      }
    ],
    "faq": [
      {
        "q": "What is the Cardano min-ADA rule?",
        "a": "A ledger rule that every UTXO must hold enough ADA to cover its storage cost. It is about 1 ADA for a plain output and rises with the output's byte size, for example when it holds native tokens."
      },
      {
        "q": "Why do my native tokens need ADA with them?",
        "a": "Each output holding native assets must include the minimum ADA for its size. That ADA is not a fee; it stays in the UTXO and becomes spendable again when you consolidate or spend the token output."
      },
      {
        "q": "What is the minimum ADA for a Cardano wallet?",
        "a": "There is no wallet-level minimum, but each output needs its minimum, and registering a staking key requires a refundable deposit of about 2 ADA."
      },
      {
        "q": "How do I recover the ADA locked in token UTXOs?",
        "a": "Consolidate the token UTXOs: send the tokens to a single output so only one minimum is locked, and the excess ADA returns as change to your wallet."
      }
    ],
    "links": [
      {
        "h": "/glossary/token-decimals.html",
        "t": "Token decimals, defined",
        "d": "How native token amounts and outputs are represented."
      },
      {
        "h": "/qa/crypto-chain-cardano-staking-delegation.html",
        "t": "Cardano staking delegation",
        "d": "How delegation works without locking ADA."
      },
      {
        "h": "/qa/crypto-btc-dust-limit-546-sat.html",
        "t": "Bitcoin dust limit of 546 sats",
        "d": "How Bitcoin's minimum output rule compares."
      }
    ]
  },
  {
    "slug": "crypto-chain-near-staking-named-account",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "NEAR · Accounts",
    "question": "How do NEAR named accounts and staking access keys work?",
    "shortQ": "NEAR accounts can have readable names like alice.near or 64-character implicit addresses; each account holds access keys with permissions, either full access or function-call only, and staking delegates NEAR to a validator through a staking pool contract that the key authorizes",
    "title": "NEAR Named Accounts, Access Keys and Staking | AutoCat",
    "desc": "NEAR accounts can have named IDs like alice.near or implicit 64-character addresses. Access keys with full or function-call permissions authorize staking and transfers.",
    "keywords": "near named account, near implicit account, near access keys, near staking pool, near function call key, near account id, near wallet staking",
    "lede": "NEAR uses human-readable account IDs instead of only hex addresses. A NEAR account can be a name like alice.near that someone registered, or an implicit account that is the hex form of a public key. Authorisation is not a single password: each account can have several access keys with different permissions, which is how staking and apps request limited authority.",
    "short": [
      {
        "b": "Named vs implicit accounts.",
        "t": "Named accounts are readable IDs like alice.near; implicit accounts are 64-character hex strings derived from a public key."
      },
      {
        "b": "Access keys carry permissions.",
        "t": "A full-access key can do anything for the account; a function-call key can only call specific methods on specific contracts."
      },
      {
        "b": "Staking goes through a pool contract.",
        "t": "Your account delegates NEAR to a staking pool contract by calling its stake and deposit methods."
      }
    ],
    "blocks": [
      {
        "h": "Named accounts vs implicit accounts",
        "p": [
          "NEAR account IDs are strings. A named account is registered through an account creation transaction and can be a short readable ID like alice.near or a sub-account of one. An implicit account is the 64-character hex encoding of an ed25519 public key; anyone can send funds to it and the holder of the matching private key can sign transactions from it without a registration step.",
          "Sub-accounts belong to the parent: the parent account can create and manage them (for example app.alice.near) through factory contracts. This makes NEAR usable with names and with web-style services, but it also means a parent account's full-access key controls its sub-accounts. The NEAR wallet and dapps show the account ID, not a 0x address."
        ],
        "table": {
          "head": [
            "Feature",
            "Named account",
            "Implicit account"
          ],
          "rows": [
            [
              "Example",
              "alice.near",
              "64-character hex public key"
            ],
            [
              "Creation",
              "Registration transaction",
              "Send funds to the key-derived ID or create via key"
            ],
            [
              "Readability",
              "Readable",
              "Hex string"
            ],
            [
              "Sub-accounts",
              "Can create and manage",
              "No"
            ],
            [
              "Control",
              "Access keys",
              "Key matching the account ID"
            ]
          ]
        }
      },
      {
        "h": "Access keys and their permissions",
        "p": [
          "NEAR authorises transactions with access keys stored on the account. A full-access key is the master credential: it can add or delete keys, transfer funds and call anything. A function-call key is limited to a set of contract IDs and method names, and optionally an allowance for gas and attached NEAR. Apps and staking use function-call keys so a key leak cannot move the whole balance.",
          "Each key has a nonce, used in transaction signing, and can be added and deleted by a full-access key. A transaction is signed by the key, so the signer's account is the one whose key was used. When you log in to a NEAR dapp with a wallet, the wallet often creates a function-call key for that app rather than handing over the full-access key."
        ],
        "code": {
          "lines": [
            "# NEAR account and key structure (conceptual):",
            "#   account:     alice.near",
            "#   keys:",
            "#     - full access key (recovery / master)",
            "#     - function-call key for app.near: { contract, methods, allowance }",
            "#",
            "# staking pool call from the wallet / CLI:",
            "#   near call <pool_id> deposit_and_stake '{}' --accountId alice.near --amount 10",
            "#   near call <pool_id> unstake '{\"amount\":\"1000000000000000000000000\"}' --accountId alice.near",
            "#   near call <pool_id> withdraw '{\"amount\":\"...\"}' --accountId alice.near",
            "",
            "# implicit account ID = 64-char hex of the ed25519 public key"
          ]
        }
      },
      {
        "h": "Staking through a pool contract",
        "p": [
          "NEAR staking is delegated: you send NEAR to a validator's staking pool contract, which stakes it with the validators. The pool tracks your staked balance and shares rewards according to the pool's fee. To exit you call unstake and then withdraw after the unbonding period, which is a few epochs (about two days).",
          "The validator set is chosen each epoch based on the stake of validators and their performance. A pool with low stake or poor uptime earns less. Check the pool's fee and track record. Also check the keys: a wallet or dapp may hold a function-call key for the pool, and the recovery full-access key should be kept offline or on a device you control."
        ],
        "ul": [
          "<b>Keep one full-access key safe.</b> It is the recovery credential for the whole account.",
          "<b>Function-call keys limit app access.</b> Review and revoke keys you no longer use.",
          "<b>Staking is via a pool contract.</b> Read the pool's fee and uptime.",
          "<b>Unstaking takes a few epochs.</b> Plan withdrawals around the unbonding period."
        ],
        "warn": "A dapp asking for your full-access key or a seed phrase is not a normal NEAR login. Standard dapps use function-call keys; never paste a seed phrase into a website."
      }
    ],
    "faq": [
      {
        "q": "What is a NEAR named account?",
        "a": "A readable NEAR account ID such as alice.near, registered on chain. NEAR also supports implicit accounts, which are 64-character hex IDs derived from an ed25519 public key."
      },
      {
        "q": "What is the difference between a full-access key and a function-call key?",
        "a": "A full-access key can perform any action on the account including adding and deleting keys. A function-call key is restricted to specific contracts and methods, optionally with a small allowance, which is what dapps usually request."
      },
      {
        "q": "How does NEAR staking work?",
        "a": "You delegate NEAR to a validator's staking pool contract by calling its deposit and stake methods. The pool stakes it, rewards are shared after the pool fee, and unstaking then withdrawing takes a few epochs."
      },
      {
        "q": "Why is my NEAR account ID a long hex string?",
        "a": "That is an implicit account derived from an ed25519 public key. It works without a registration and is fully valid; you can also register a named account and transfer funds to it."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How staked NEAR in pools counts toward TVL."
      },
      {
        "h": "/glossary/blind-signing.html",
        "t": "Blind signing, defined",
        "d": "Why function-call keys limit what an app can sign."
      },
      {
        "h": "/qa/crypto-staking-unbonding-cooldown-why-locked.html",
        "t": "Why unstaking has an unbonding period",
        "d": "Why staked funds are locked after an exit request."
      }
    ]
  },
  {
    "slug": "crypto-chain-tron-energy-staking-rent",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "TRON · Energy",
    "question": "How does staking TRX for energy and bandwidth work on TRON?",
    "shortQ": "TRON transaction costs are paid in bandwidth for bytes and energy for smart-contract computation; staking TRX through Stake 2.0 grants bandwidth and energy, and users without enough energy either burn TRX or rent energy from a marketplace to keep a TRC-20 transfer cheap",
    "title": "TRON Energy and Bandwidth: Staking TRX Explained | AutoCat",
    "desc": "TRON charges bandwidth for transaction bytes and energy for smart-contract calls. Staking TRX grants both; without energy a TRC-20 transfer burns TRX or you rent energy on a marketplace.",
    "keywords": "tron energy staking, tron bandwidth, trx stake 2.0, tron energy rent, tron transaction fee, trc20 energy cost, tron freeze trx",
    "lede": "TRON does not charge a simple gas fee. It charges two resources: bandwidth for the bytes of a transaction and energy for smart-contract computation. Every account gets a free bandwidth allowance each day; extra bandwidth and energy come from staking TRX. A USDT transfer is a contract call, so it needs energy, and accounts without it burn TRX from their balance.",
    "short": [
      {
        "b": "Bandwidth pays for bytes.",
        "t": "Every account receives some free bandwidth daily; after that, bandwidth is covered by staking TRX or by burning TRX."
      },
      {
        "b": "Energy pays for contract calls.",
        "t": "A TRC-20 transfer uses energy; without enough, the network burns TRX from the sender's balance to cover it."
      },
      {
        "b": "Stake TRX or rent energy.",
        "t": "Stake 2.0 lets you stake TRX for resources; marketplaces let you rent energy from other stakers."
      }
    ],
    "blocks": [
      {
        "h": "Bandwidth and energy",
        "p": [
          "Bandwidth is consumed by the size of a transaction in bytes. Each account gets a free daily bandwidth allowance (about 600 bandwidth); a simple TRX transfer uses a couple hundred bytes. If an account exceeds its free bandwidth, it can use bandwidth from staked TRX or burn TRX for the excess.",
          "Energy is consumed by smart-contract execution. A TRC-20 transfer calls the token contract, which costs tens of thousands of energy (more for a new recipient). Energy cannot be bought directly for a fee in the protocol; it comes from staking TRX or from a delegated energy provider. If an account has neither, the network burns TRX from its balance at the energy price, which can be expensive."
        ],
        "table": {
          "head": [
            "Resource",
            "Used by",
            "Source"
          ],
          "rows": [
            [
              "Bandwidth",
              "Transaction bytes",
              "Free daily allowance, staking TRX, or burning TRX"
            ],
            [
              "Energy",
              "Smart-contract calls (TRC-20 transfers)",
              "Staking TRX, rented/delegated energy, or burning TRX"
            ],
            [
              "Free bandwidth",
              "Every account, daily",
              "About 600 per day"
            ],
            [
              "Stake TRX (Stake 2.0)",
              "Lock TRX for resources",
              "Bandwidth or energy allocated by the staker"
            ],
            [
              "Energy marketplace",
              "Rent energy for a transfer",
              "Providers with staked TRX"
            ]
          ]
        }
      },
      {
        "h": "Staking TRX (Stake 2.0) and renting energy",
        "p": [
          "Stake 2.0 lets you freeze TRX for a chosen resource — bandwidth or energy — and receive a share of the network's resource pool proportional to your stake. You can undelegate after a waiting period (about 14 days) and your TRX becomes available again. Staking TRX for energy is useful if you make many TRC-20 transfers regularly.",
          "Renting energy from a marketplace is often cheaper for occasional users. A provider delegates energy to your address for a short period (minutes to days) for a fee in TRX or a stablecoin. You then make the transfer using that energy, and the provider's delegation expires. Many TRON wallets and dapps offer this as 'buy energy' at the transfer screen."
        ],
        "code": {
          "lines": [
            "# TRON resource model:",
            "#   bandwidth: free daily ~600; then staked bandwidth or burn TRX",
            "#   energy:    contract calls; from staked TRX or delegated energy",
            "#              otherwise TRX is burned from the sender balance",
            "#",
            "# Stake 2.0 actions (wallet / tronweb):",
            "#   freezeBalanceV2(amount, resource=1)   // 1 = ENERGY, 0 = BANDWIDTH",
            "#   unfreezeBalanceV2(resource)",
            "#   delegateResource / undelegateResource",
            "#",
            "# typical approach:",
            "#   - occasional user: rent energy for the transfer",
            "#   - frequent sender: stake TRX for energy"
          ]
        }
      },
      {
        "h": "When burning TRX makes sense",
        "p": [
          "If you make a single transfer and do not want to stake or rent, the network will burn TRX for the energy. The cost fluctuates with network energy prices and the transfer's recipient state. For a one-off transfer this can be simpler than renting, though often more expensive than renting energy for the same transfer.",
          "Check the energy estimate before sending: a transfer to a new address consumes more energy than to an existing holder. If your balance is close to zero and has no energy, the transfer can fail or burn more TRX than expected. Keep a small TRX balance for bandwidth and any shortfall."
        ],
        "ul": [
          "<b>TRC-20 transfers need energy.</b> Without it, TRX is burned.",
          "<b>Rent energy for occasional transfers.</b> Often cheaper than burning.",
          "<b>Stake TRX for energy if you send often.</b> Unstaking has a waiting period.",
          "<b>New recipients cost more energy.</b> Check the estimate before sending."
        ],
        "warn": "A service that promises 'zero-fee TRON transfers' by borrowing your key is a wallet drainer. Energy delegation never needs your private key; the provider delegates energy to your address."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between energy and bandwidth on TRON?",
        "a": "Bandwidth pays for the bytes of any transaction and each account gets a free daily allowance. Energy pays for smart-contract execution such as a TRC-20 transfer and must come from staked or delegated TRX."
      },
      {
        "q": "Why does my TRON transfer burn TRX?",
        "a": "Your account did not have enough energy or bandwidth for the transaction, so the protocol burned TRX from your balance to cover it. Staking TRX or renting energy avoids the burn."
      },
      {
        "q": "How do I stake TRX for energy?",
        "a": "Use Stake 2.0 in a TRON wallet: freeze TRX with the energy resource selected. The staked TRX gives you a share of energy; you can unfreeze it after the waiting period."
      },
      {
        "q": "Is renting energy safe?",
        "a": "Yes, when done through the delegation mechanism: the provider delegates energy to your address and never needs your key. The delegation expires after the rented period."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-trc20-usdt-transfer-out-of-energy.html",
        "t": "TRC-20 USDT transfer out of energy",
        "d": "Why a Tron transfer burns TRX when energy is short."
      },
      {
        "h": "/qa/crypto-tron-trc20-bandwidth-insufficient.html",
        "t": "Tron TRC-20 bandwidth insufficient",
        "d": "How bandwidth works and when an account runs out."
      },
      {
        "h": "/qa/crypto-bridge-tron-usdt-to-ethereum-chain.html",
        "t": "Moving USDT from Tron to Ethereum",
        "d": "How Tron energy and fees fit into a bridge transfer."
      }
    ]
  },
  {
    "slug": "crypto-chain-avalanche-validator-stake-2000-avax",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Avalanche · Staking",
    "question": "How much AVAX do I need to validate or delegate on Avalanche?",
    "shortQ": "An Avalanche primary network validator must stake at least 2,000 AVAX for a term between two weeks and one year; a delegator must stake at least 25 AVAX and pays the validator a delegation fee, and both receive staking rewards when the validator is in good standing",
    "title": "Avalanche Validator and Delegator Staking Requirements | AutoCat",
    "desc": "Avalanche validators stake at least 2,000 AVAX and delegators at least 25 AVAX for two weeks to a year. Delegators pay a fee to the validator and earn rewards with it.",
    "keywords": "avalanche validator stake 2000 avax, avalanche delegator 25 avax, avax staking requirements, avalanche staking duration, avalanche delegation fee, avax validator uptime, avalanche p-chain staking",
    "lede": "Avalanche's primary network is validated by nodes that stake AVAX on the P-Chain. Two roles exist: validators, which propose and validate blocks, and delegators, which point their AVAX at a validator. The amounts, durations and fees are protocol parameters, and they determine who can participate directly.",
    "short": [
      {
        "b": "A validator needs 2,000 AVAX.",
        "t": "The minimum stake for a primary network validator is 2,000 AVAX, for a term from two weeks to one year."
      },
      {
        "b": "A delegator needs 25 AVAX.",
        "t": "A delegator stakes at least 25 AVAX to a validator and pays the validator's delegation fee."
      },
      {
        "b": "Uptime matters.",
        "t": "Validators must maintain adequate uptime; rewards accrue while the validator is in good standing."
      }
    ],
    "blocks": [
      {
        "h": "Validator requirements",
        "p": [
          "To validate the primary network (X, P and C chains) a node must stake at least 2,000 AVAX on the P-Chain for a minimum staking duration of two weeks and a maximum of one year. Validators earn rewards from the protocol's reward rate and from transaction fees, and must keep their node online; availability below the required threshold reduces rewards.",
          "The validator sets a delegation fee, the percentage of the delegator's rewards it keeps, and can accept delegations up to its remaining capacity. Validators are also used to validate subnets (Avalanche L1s) depending on the L1's validator manager."
        ],
        "table": {
          "head": [
            "Role",
            "Minimum stake",
            "Duration",
            "Fee / rewards"
          ],
          "rows": [
            [
              "Primary network validator",
              "2,000 AVAX",
              "2 weeks to 1 year",
              "Protocol rewards + fees"
            ],
            [
              "Delegator",
              "25 AVAX",
              "2 weeks to 1 year",
              "Delegation fee to validator; receives share of rewards"
            ],
            [
              "L1 (subnet) validator",
              "Depends on the L1's validator manager",
              "As configured",
              "L1 rewards; Etna changed the AVAX requirement"
            ]
          ]
        }
      },
      {
        "h": "Delegating and rewards",
        "p": [
          "A delegator stakes AVAX on the P-Chain to a validator, choosing a duration within the validator's remaining term. The stake is locked for the duration; the delegator pays the validator's delegation fee on the rewards it earns. If the validator is not in good standing, the delegation may not earn rewards.",
          "Rewards are paid when the staking period ends (or at the end of the validator's term if shorter). The reward rate depends on the network's reward parameters and the duration. The minimum delegation of 25 AVAX is far lower than the validator's 2,000 AVAX, so most holders delegate."
        ],
        "code": {
          "lines": [
            "# P-Chain staking parameters (validate current values):",
            "#   validator min stake: 2,000 AVAX",
            "#   delegator min stake: 25 AVAX",
            "#   min duration: 2 weeks",
            "#   max duration: 1 year",
            "#",
            "# wallet / platform flows:",
            "#   - Avalanche Core wallet: Stake -> Validate or Delegate",
            "#   - choose validator, amount, duration",
            "#   - delegation fee is set by the validator",
            "#",
            "# locked stake is returned at the end of the term"
          ]
        }
      },
      {
        "h": "Uptime and lockup risks",
        "p": [
          "A validator that goes offline misses rewards and can damage its reputation; Avalanche does not slash the full stake for downtime, but the validator must stay in good standing. The staked AVAX is locked for the chosen duration, so you need to plan for the term. An early exit is not possible until the term ends.",
          "The reward rate is set by the protocol and changes over time; check the current staking parameters and rewards. A validator with a high delegation fee keeps more of your rewards; compare fees alongside uptime and capacity. Also check that you are staking on the primary network and not sending AVAX to an L1 contract you do not understand."
        ],
        "ul": [
          "<b>2,000 AVAX to validate, 25 AVAX to delegate.</b> Both lock for two weeks to a year.",
          "<b>Check the delegation fee.</b> It is set by the validator.",
          "<b>Lockup is the term.</b> Stake cannot be withdrawn early.",
          "<b>Pick a validator with good uptime.</b> Poor uptime cuts rewards."
        ],
        "warn": "A platform offering AVAX 'staking' with an advertised fixed return may be a lending product or a custody service, not native P-Chain staking. Check who holds the keys and how the stake is locked."
      }
    ],
    "faq": [
      {
        "q": "How much AVAX does an Avalanche validator need?",
        "a": "At least 2,000 AVAX staked on the P-Chain for a term between two weeks and one year."
      },
      {
        "q": "How much AVAX does an Avalanche delegator need?",
        "a": "At least 25 AVAX for a term between two weeks and one year. The delegator pays the validator's delegation fee on the rewards."
      },
      {
        "q": "Is there a slashing penalty on Avalanche?",
        "a": "Avalanche does not slash the full stake for downtime; validators that underperform lose rewards and may fall out of good standing. The staked AVAX is locked for the term."
      },
      {
        "q": "When are AVAX staking rewards paid?",
        "a": "Rewards are paid when the staking term ends, or at the end of the validator's term if shorter. The amount depends on the protocol reward rate and the duration."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-avalanche-c-chain-vs-x-chain.html",
        "t": "Avalanche C-Chain vs X-Chain",
        "d": "The chains in the primary network that validators secure."
      },
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How staked AVAX counts toward network TVL."
      },
      {
        "h": "/qa/crypto-l2-avalanche-subnet-l1.html",
        "t": "Avalanche L1s vs the C-Chain",
        "d": "How an L1's validator requirements differ from the primary network."
      }
    ]
  },
  {
    "slug": "crypto-chain-ton-bounceable-non-bounceable-address",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "TON · Addresses",
    "question": "Why do TON wallets show bounceable and non-bounceable addresses, and which one should I use?",
    "shortQ": "A TON address has a bounce flag: a bounceable address, usually starting with EQ, sends a failed transaction back to the sender if the destination rejects it, while a non-bounceable address, UQ, lets it be lost; use a bounceable address for wallets and contracts that can receive bounces, and a non-bounceable one when the destination cannot process a bounce",
    "title": "TON Bounceable vs Non-Bounceable Addresses | AutoCat",
    "desc": "TON addresses carry a bounce flag. A bounceable address returns a failed transfer to the sender; a non-bounceable one lets the transfer be lost. Exchanges often require a memo too.",
    "keywords": "ton bounceable address, ton non-bounceable, eq vs uq address, ton wallet memo, toncoin bounce flag, ton address format, tonkeeper bounceable",
    "lede": "A TON address is more than a location; it also contains a flag that tells the network what to do if the destination cannot accept the message. If the flag is set, a failed transfer bounces back to the sender. If it is not set, the transfer can be lost. That is why the same wallet can show two addresses, one starting with EQ and one with UQ.",
    "short": [
      {
        "b": "Bounceable addresses bounce failures back.",
        "t": "With the bounce flag set (usually EQ...), if the destination contract rejects the transfer, the amount returns to the sender minus fees."
      },
      {
        "b": "Non-bounceable addresses do not.",
        "t": "With the bounce flag clear (usually UQ...), a failed transfer is not returned and the value can be lost."
      },
      {
        "b": "Most wallets accept bounceable.",
        "t": "For a normal wallet address, a bounceable address is the safe default; some exchanges and newer wallets require a memo as well."
      }
    ],
    "blocks": [
      {
        "h": "What the bounce flag does",
        "p": [
          "TON addresses have a workchain ID and a hash, and the user-friendly form adds a flag byte that includes the bounceable bit, the test-only bit and the chain. A bounceable address starts with EQ in the common user-friendly encoding; a non-bounceable one starts with UQ. Both refer to the same account hash, only the flag differs.",
          "When you send TON to a bounceable address and the destination contract does not exist yet or rejects the message, the network sends the funds back to the sender as a bounce message, minus processing fees. When you send to a non-bounceable address, there is no bounce: if the destination cannot accept the funds, they remain at the address and are effectively lost unless someone can deploy a contract there."
        ],
        "table": {
          "head": [
            "Address form",
            "Prefix",
            "Bounce flag",
            "Failed transfer"
          ],
          "rows": [
            [
              "Bounceable",
              "EQ...",
              "Set",
              "Returned to the sender minus fees"
            ],
            [
              "Non-bounceable",
              "UQ...",
              "Clear",
              "Not returned; may be lost"
            ],
            [
              "Raw address",
              "0:hex",
              "No flag",
              "Workchain + hash, used by tools"
            ],
            [
              "Testnet",
              "kQ.../0Q...",
              "Test flag set",
              "Only valid on testnet"
            ]
          ]
        }
      },
      {
        "h": "Choosing the right address",
        "p": [
          "If the recipient is a wallet you control, the bounceable address is the safe choice: if something is wrong, the funds come back. New wallets that are not yet deployed (an address with no contract) cannot receive a non-bounceable transfer safely; a bounceable transfer to an undeployed wallet either bounces back or deploys the wallet if the message carries the state init.",
          "The non-bounceable form is used in some flows where the sender or receiver cannot handle a bounce (for example certain exchange or contract flows), but for ordinary transfers to a wallet the bounceable address is the standard. Exchange deposit pages often show one specific address plus a required comment or memo; follow exactly what the exchange shows."
        ],
        "code": {
          "lines": [
            "# TON user-friendly address flags:",
            "#   EQ...  bounceable mainnet",
            "#   UQ...  non-bounceable mainnet",
            "#   kQ...  0Q...  testnet variants",
            "#",
            "# wallet transfer fields:",
            "#   destination address (bounceable EQ...)",
            "#   amount in TON",
            "#   comment / memo (required by exchanges for deposits)",
            "#",
            "# never omit the memo for an exchange deposit"
          ]
        }
      },
      {
        "h": "Memos and exchange deposits",
        "p": [
          "Many TON exchanges and services use a shared deposit address and rely on a comment or memo to identify the user. Sending TON to the address without the memo credits the wrong account or gets stuck in support. If the exchange says a memo is required, it is required even if the transaction would otherwise succeed.",
          "A jetton (TON token) transfer can also require the recipient wallet to be deployed first; the token contract creates the jetton wallet for the recipient when it receives a transfer, which costs gas in TON. If the transfer fails, the bounce behaviour of the address can return the TON but the jetton transfer may need a retry."
        ],
        "ul": [
          "<b>Use EQ bounceable for ordinary wallets.</b> A failed transfer comes back.",
          "<b>Include the memo when an exchange asks.</b> The address alone is not enough.",
          "<b>Do not use a non-bounceable address for an empty wallet.</b> The transfer can be lost.",
          "<b>Keep some TON for fees.</b> Jetton transfers and wallet deployment need gas."
        ],
        "warn": "A TON deposit without the required comment can be stuck in the exchange's shared wallet. Check the deposit instructions before sending, and never send to a non-bounceable address unless the destination specifically asks for it."
      }
    ],
    "faq": [
      {
        "q": "What is the difference between EQ and UQ addresses on TON?",
        "a": "EQ is bounceable and UQ is non-bounceable; both encode the same account hash. With EQ, a transfer that cannot be delivered bounces back to the sender. With UQ, it does not, and the funds may be lost."
      },
      {
        "q": "Which TON address should I give someone to send me coins?",
        "a": "Give your bounceable address (EQ...). If the sender gets it wrong or the wallet cannot accept it, the transfer bounces back. Exchanges may show you a specific address plus a memo for deposits; use exactly what they show."
      },
      {
        "q": "Why did my TON transfer bounce back?",
        "a": "The sender used a bounceable address and the destination could not accept the transfer — for example, the wallet contract was not deployed or the transfer failed. The funds returned to the sender minus network fees."
      },
      {
        "q": "What happens if I forget the exchange memo?",
        "a": "The exchange receives your deposit but cannot attribute it to your account, so it may be stuck. Contact the exchange's support with the transaction hash; the memo requirement is there to prevent exactly this."
      }
    ],
    "links": [
      {
        "h": "/qa/crypto-ton-jetton-wallet-not-deployed.html",
        "t": "TON jetton wallet not deployed",
        "d": "Why a TON token transfer can fail before the wallet exists."
      },
      {
        "h": "/qa/crypto-ton-tonkeeper-comment-missing.html",
        "t": "TON Comment missing",
        "d": "What happens when the exchange memo is missing."
      },
      {
        "h": "/qa/crypto-ton-storage-fee-wallet-frozen.html",
        "t": "TON storage fee wallet frozen",
        "d": "Why an inactive TON wallet can freeze from storage fees."
      }
    ]
  },
  {
    "slug": "crypto-chain-algorand-governance-staking",
    "group": "crypto",
    "date": "2026-12-21",
    "tag": "Algorand · Governance",
    "question": "How does Algorand governance staking work, and why are my ALGO locked?",
    "shortQ": "In Algorand governance you commit ALGO to a governance period, vote on its measures and keep the committed balance in your wallet to stay eligible for rewards; the committed ALGO is locked for the period, and missing a vote or dropping below the commitment can forfeit the rewards",
    "title": "Algorand Governance Staking and Locked ALGO | AutoCat",
    "desc": "Algorand governance locks committed ALGO for a period while you vote on measures. Rewards depend on voting and maintaining the committed balance; missing a vote can forfeit rewards.",
    "keywords": "algorand governance staking, algo governance lockup, algorand governance rewards, algo voting period, algorand liquid governance, gAlgo Folks Finance, algo staking",
    "lede": "Algorand replaced its automatic staking rewards with governance. To earn rewards, an ALGO holder commits a balance to a governance period, votes on the measures put to governors, and keeps the committed balance in the wallet through the period. The commitment is locked and the rewards depend on voting and keeping the balance.",
    "short": [
      {
        "b": "Commit, vote, keep the balance.",
        "t": "You commit ALGO for a governance period, vote on each measure, and avoid dropping below the commitment."
      },
      {
        "b": "The commitment is locked.",
        "t": "Committed ALGO cannot be spent during the period without losing eligibility."
      },
      {
        "b": "Missing a vote can forfeit rewards.",
        "t": "If you do not vote on the measures or your balance falls below the commitment, the period pays nothing."
      }
    ],
    "blocks": [
      {
        "h": "Governance periods and commitments",
        "p": [
          "Algorand governance runs in periods. At the start of a period you commit a number of ALGO to an Algorand account; the wallet records the commitment on chain. During the period, governors vote on measures proposed by the Foundation and the community. At the end of the period, rewards are distributed to accounts that voted on every measure and kept at least the committed balance.",
          "Periods have historically run for three months, with the Foundation announcing the schedule and reward pool each time. The exact length and reward rate are governance parameters and have changed over time; check the current period in the wallet or the Foundation's page. Your committed balance is locked in the sense that spending it below the commitment disqualifies you."
        ],
        "table": {
          "head": [
            "Item",
            "Meaning"
          ],
          "rows": [
            [
              "Commitment",
              "ALGO declared at the start of the period"
            ],
            [
              "Voting",
              "Vote on each governance measure during the period"
            ],
            [
              "Balance rule",
              "Keep at least the committed ALGO through the period"
            ],
            [
              "Rewards",
              "Distributed at the end to eligible accounts"
            ],
            [
              "Lock",
              "Spending below the commitment forfeits eligibility"
            ],
            [
              "Period length",
              "Three months historically; check current schedule"
            ]
          ]
        }
      },
      {
        "h": "Voting, rewards and the lock",
        "p": [
          "Voting happens in the wallet or through a governance dashboard on the Algorand network; each measure is a choice, and your vote is recorded on chain. If you miss a vote, you usually lose eligibility for the period's rewards. You can vote on all measures early in the period rather than waiting.",
          "Your ALGO is not locked by a protocol time lock in the style of a validator bond; rather, the governance contract tracks your commitment and checks your balance at the end. If you spend or move ALGO below the commitment, you fail the balance check. Keeping the commitment untouched until the period ends is the safe path."
        ],
        "code": {
          "lines": [
            "# governance participation flow:",
            "#  1. period starts -> commit ALGO amount on chain",
            "#  2. vote on each measure before the voting deadline",
            "#  3. keep balance >= committed ALGO until the period ends",
            "#  4. rewards distributed after the period if eligible",
            "",
            "# liquid governance:",
            "#   deposit ALGO into a liquid governance protocol -> receive gALGO",
            "#   gALGO can be used in DeFi; the protocol votes on your behalf",
            "#   redeem gALGO for ALGO after the period (subject to protocol rules)"
          ]
        }
      },
      {
        "h": "Liquid governance and common problems",
        "p": [
          "Liquid governance protocols such as Folks Finance let you commit ALGO and receive a liquid token (gALGO) that you can use in DeFi while the protocol manages the governance vote. You give up direct control of your vote and take the protocol's smart-contract risk; in exchange you get liquidity during the lock.",
          "Common problems: committing ALGO and then moving some out, which breaks the balance requirement; missing a vote because it was not obvious in the wallet; or committing to a period before the vote dates are announced. Check the current period deadlines, commit an amount you will not need, and vote as soon as the measures are live."
        ],
        "ul": [
          "<b>Vote on every measure.</b> Missing a vote can forfeit the period's rewards.",
          "<b>Do not drop below the commitment.</b> The balance is checked at the end of the period.",
          "<b>Liquid governance gives liquidity for a fee and contract risk.</b> Read the protocol's terms.",
          "<b>Check the period schedule.</b> Lengths and reward pools have changed over time."
        ],
        "warn": "A website offering to 'stake ALGO for 20% fixed APR' is not Algorand governance. Governance rewards are variable and depend on participating in the official period; use the official wallet or a known liquid governance protocol."
      }
    ],
    "faq": [
      {
        "q": "How does Algorand governance staking work?",
        "a": "You commit ALGO to a governance period, vote on the measures, and keep the committed balance through the period. Eligible accounts receive the period's rewards after it ends."
      },
      {
        "q": "Why are my ALGO locked?",
        "a": "Governance checks that your balance stays at or above the amount you committed until the period ends. If you spend below it, you lose eligibility. There is no separate protocol time lock; it is the commitment rule."
      },
      {
        "q": "What happens if I miss a governance vote?",
        "a": "You generally lose eligibility for that period's rewards. Vote on all measures early in the period to avoid missing them."
      },
      {
        "q": "What is liquid governance (gALGO)?",
        "a": "A protocol such as Folks Finance takes your ALGO commitment, votes on your behalf, and gives you a liquid token (gALGO) you can use in DeFi. You take the protocol's contract risk and give up direct voting in exchange for liquidity."
      }
    ],
    "links": [
      {
        "h": "/glossary/total-value-locked.html",
        "t": "Total value locked, defined",
        "d": "How committed ALGO counts toward TVL."
      },
      {
        "h": "/qa/crypto-staking-unbonding-cooldown-why-locked.html",
        "t": "Why unstaking has an unbonding period",
        "d": "How staking locks across chains compare."
      },
      {
        "h": "/qa/crypto-chain-cardano-staking-delegation.html",
        "t": "Cardano staking delegation",
        "d": "Another account-model chain's staking rules compared."
      }
    ]
  }
];
